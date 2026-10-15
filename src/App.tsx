import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from './i18n';
import { UI } from './data/ui';
import { LANGS, type L, type Lang, type RedFlag, type View } from './data/types';
import { REGION_MAP } from './data/regions';
import { GLOBAL_RED_FLAGS, RED_FLAG_MAP } from './data/redFlags';
import { GUIDANCE_MAP } from './data/guidance';
import { buildPrompt } from './data/prompt';
import {
  UNANSWERED,
  checkedIds,
  confirmChecked,
  confirmNone,
  isConfirmed,
  reconcile,
  regionFlagsFor,
  toggle,
  type FlagAnswer,
} from './flagState';
import { BodyMap, type Selection, type Side } from './components/BodyMap';
import { MuscleCard, muscleOf } from './components/Results';
import { PromptPanel } from './components/PromptPanel';

const MAX_REGIONS = 3;
const AGREED_KEY = 'painmap.agreed';
const LEVEL_LABEL = { emergency: UI.levelEmergency, sameDay: UI.levelSameDay, urgent: UI.levelUrgent } as const;
const LANG_NAMES: Record<Lang, string> = { zh: '中文', en: 'English', ja: '日本語' };

interface Answers {
  duration?: number;
  severity?: number;
  onset?: number;
  age?: number;
}

function readAgreed(): boolean {
  try {
    return sessionStorage.getItem(AGREED_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Service Worker 安装成功（全部构建文件已预缓存）后为 true。
 * navigator.serviceWorker.ready 只在有激活的 worker 时 resolve，而安装阶段的 cache.addAll 失败会使安装失败，
 * 因此 ready 即表示离线资源已完整缓存。
 */
function useOfflineReady(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
    let alive = true;
    navigator.serviceWorker.ready.then(() => alive && setReady(true)).catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);
  return ready;
}

export default function App() {
  const { t, tl, lang, setLang } = useLang();
  const [agreed, setAgreed] = useState(readAgreed);
  const [view, setView] = useState<View>('front');
  const [selection, setSelection] = useState<Selection>({});
  const [answers, setAnswers] = useState<Answers>({});
  const [flagAnswer, setFlagAnswer] = useState<FlagAnswer>(UNANSWERED);
  const [showResults, setShowResults] = useState(false);
  const [notice, setNotice] = useState<L | null>(null);
  const [showGeneral, setShowGeneral] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLElement>(null);
  const offlineReady = useOfflineReady();

  const regionIds = Object.keys(selection);

  const agree = () => {
    setAgreed(true);
    try {
      sessionStorage.setItem(AGREED_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  /** 修改所选部位，并同步调整危险信号作答状态（见 flagState.ts） */
  const changeSelection = (next: Selection) => {
    const before = Object.keys(selection);
    const after = Object.keys(next);
    setSelection(next);
    setShowResults(false);
    if (before.join('|') === after.join('|')) return; // 只切换左右侧，不影响危险信号
    // 部位变了，之前“已安排就医、仍想查看”的许可不再适用
    setShowGeneral(false);
    const reconciled = reconcile(flagAnswer, before, after);
    setFlagAnswer(reconciled);
    setNotice(reconciled.kind === 'recheck' ? UI.flagsChanged : null);
  };

  const pick = (region: string, side: Side) => {
    if (!selection[region] && Object.keys(selection).length >= MAX_REGIONS) {
      setNotice(UI.maxReached);
      return;
    }
    if (notice === UI.maxReached) setNotice(null);
    const sides = selection[region];
    const next = { ...selection };
    if (!sides) next[region] = [side];
    else {
      const nextSides = sides.includes(side) ? sides.filter(s => s !== side) : [...sides, side];
      if (nextSides.length) next[region] = nextSides;
      else delete next[region];
    }
    changeSelection(next);
  };

  const removeRegion = (region: string) => {
    const next = { ...selection };
    delete next[region];
    changeSelection(next);
  };

  const sideLabel = (sides: Side[]): string => {
    if (sides.includes('center') || sides.length === 0) return '';
    if (sides.length === 2) return t(UI.bothSides);
    return t(sides[0] === 'left' ? UI.left : UI.right);
  };

  const areaText = (id: string) => {
    const s = sideLabel(selection[id]);
    const label = t(REGION_MAP[id].label);
    if (!s) return label;
    return lang === 'en' ? `${label} (${s})` : `${label}（${s}）`;
  };

  // 区域特有的危险信号（已按紧急程度排序）
  const regionFlagIds = useMemo(() => regionFlagsFor(regionIds), [regionIds.join('|')]);

  const toggleFlag = (id: string) => {
    setShowResults(false);
    setShowGeneral(false);
    setFlagAnswer(a => toggle(a, id));
  };
  const noneApply = () => {
    setShowResults(false);
    setShowGeneral(false);
    if (notice === UI.flagsChanged) setNotice(null);
    setFlagAnswer(confirmNone());
  };
  const confirmRecheck = () => {
    if (notice === UI.flagsChanged) setNotice(null);
    setFlagAnswer(a => confirmChecked(a));
  };
  const flagsAnswered = isConfirmed(flagAnswer);
  const needsRecheck = flagAnswer.kind === 'recheck';

  const checkedFlags: RedFlag[] = checkedIds(flagAnswer).map(id => RED_FLAG_MAP[id]);
  const hasEmergency = checkedFlags.some(f => f.level === 'emergency');
  const hasSameDay = checkedFlags.some(f => f.level === 'sameDay');
  const hasUrgent = checkedFlags.some(f => f.level === 'urgent');
  // 勾选“立即急救”项后，自我处理内容默认折叠，需用户确认已安排就医才展开
  const gated = hasEmergency && !showGeneral;

  const guidanceIds = Array.from(new Set(regionIds.map(id => REGION_MAP[id].group)));
  const muscleNames = Array.from(
    new Set(regionIds.flatMap(id => REGION_MAP[id].muscles.map(m => t(muscleOf(m.muscle).name))))
  );

  const optionText = (list: Record<Lang, string[]>, idx?: number) => (idx === undefined ? undefined : list[lang][idx]);

  const prompt = buildPrompt({
    lang,
    areas: regionIds.map(areaText),
    duration: optionText(UI.durations, answers.duration),
    severity: optionText(UI.severities, answers.severity),
    onset: optionText(UI.onsets, answers.onset),
    age: optionText(UI.ages, answers.age),
    flags: flagAnswer.kind === 'unanswered' ? null : checkedFlags.map(f => t(f.text)),
    emergency: hasEmergency,
    muscles: muscleNames,
  });

  const seeResults = () => {
    if (!flagsAnswered) {
      setNotice(needsRecheck ? UI.flagsChanged : UI.mustAnswerFlags);
      return;
    }
    setNotice(null);
    setShowResults(true);
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const restart = () => {
    setSelection({});
    setAnswers({});
    setFlagAnswer(UNANSWERED);
    setShowGeneral(false);
    setShowResults(false);
    setNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderQuestion = (k: keyof Answers, title: L, options: Record<Lang, string[]>) => (
    <fieldset className="question" key={k}>
      <legend>{t(title)}</legend>
      <div className="chips">
        {options[lang].map((o, i) => (
          <button
            key={i}
            type="button"
            className={`chip ${answers[k] === i ? 'on' : ''}`}
            aria-pressed={answers[k] === i}
            onClick={() => {
              setShowResults(false);
              setAnswers(a => ({ ...a, [k]: a[k] === i ? undefined : i }));
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );

  const renderFlag = (id: string) => {
    const f = RED_FLAG_MAP[id];
    const on = checkedIds(flagAnswer).includes(id);
    return (
      <label key={id} className={`flag ${f.level} ${on ? 'on' : ''}`}>
        <input type="checkbox" checked={on} onChange={() => toggleFlag(id)} />
        <span className="flag-level">{t(LEVEL_LABEL[f.level])}</span>
        <span className="flag-text">{t(f.text)}</span>
      </label>
    );
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo" aria-hidden />
          <span>{t(UI.appName)}</span>
        </div>
        <div className="lang-switch" role="group" aria-label={t(UI.language)}>
          {LANGS.map(l => (
            <button key={l} className={l === lang ? 'on' : ''} aria-pressed={l === lang} onClick={() => setLang(l)}>
              {LANG_NAMES[l]}
            </button>
          ))}
        </div>
      </header>

      <main>
        <p className="tagline">{t(UI.tagline)}</p>

        {!agreed ? (
          <section className="card intro">
            <h2>{t(UI.disclaimerTitle)}</h2>
            {tl(UI.disclaimer).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <ul className="emergency-list">
              {GLOBAL_RED_FLAGS.map(id => RED_FLAG_MAP[id])
                .filter(f => f.level === 'emergency')
                .map(f => (
                  <li key={f.id}>{t(f.text)}</li>
                ))}
            </ul>
            <p className="emergency-numbers">{t(UI.emergencyNumbers)}</p>
            <button className="btn primary big" onClick={agree}>
              {t(UI.agree)}
            </button>
          </section>
        ) : (
          <>
            <div className="layout">
              <section className="card map-card">
                <h2>{t(UI.step1)}</h2>
                <p className="muted">{t(UI.step1Hint)}</p>
                <div className="view-toggle" role="tablist">
                  {(['front', 'back'] as View[]).map(v => (
                    <button key={v} role="tab" aria-selected={view === v} className={view === v ? 'on' : ''} onClick={() => setView(v)}>
                      {t(v === 'front' ? UI.front : UI.back)}
                    </button>
                  ))}
                </div>
                <div className="map-wrap">
                  <BodyMap view={view} selection={selection} onPick={pick} label={t(UI.step1)} />
                </div>
                <p className="view-note">{t(view === 'front' ? UI.viewNoteFront : UI.viewNoteBack)}</p>
                {regionIds.length > 0 && (
                  // 手机上问题在人体图下方较远处，提供跳转按钮（桌面双栏布局时隐藏）
                  <button className="btn primary next-step" onClick={() => step2Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
                    {t(UI.nextStep)}
                  </button>
                )}
              </section>

              <div className="side-col">
                <section className="card">
                  <h3>{t(UI.selected)}</h3>
                  {regionIds.length === 0 ? (
                    <p className="muted">{t(UI.noneSelected)}</p>
                  ) : (
                    <ul className="selected-list">
                      {regionIds.map(id => (
                        <li key={id}>
                          <span>{areaText(id)}</span>
                          <button className="link-btn" onClick={() => removeRegion(id)} aria-label={`${t(UI.remove)} ${areaText(id)}`}>
                            {t(UI.remove)}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {notice === UI.maxReached && <p className="notice" role="alert">{t(notice)}</p>}
                </section>

                {regionIds.length > 0 && (
                  <>
                    <section className="card step2" ref={step2Ref}>
                      <h3>{t(UI.step2)}</h3>
                      {renderQuestion('duration', UI.qDuration, UI.durations)}
                      {renderQuestion('severity', UI.qSeverity, UI.severities)}
                      {renderQuestion('onset', UI.qOnset, UI.onsets)}
                      {renderQuestion('age', UI.qAge, UI.ages)}
                    </section>

                    <section className="card">
                      <h3>{t(UI.step3)}</h3>
                      <p className="muted">{t(UI.step3Hint)}</p>
                      {regionFlagIds.length > 0 && (
                        <>
                          <h4 className="flag-group">{t(UI.regionFlags)}</h4>
                          {regionFlagIds.map(renderFlag)}
                        </>
                      )}
                      <h4 className="flag-group">{t(UI.generalFlags)}</h4>
                      {GLOBAL_RED_FLAGS.map(renderFlag)}
                      <label className={`flag none ${flagAnswer.kind === 'none' ? 'on' : ''}`}>
                        <input type="checkbox" checked={flagAnswer.kind === 'none'} onChange={noneApply} />
                        <span className="flag-text">{t(UI.noneApply)}</span>
                      </label>
                      {needsRecheck && checkedIds(flagAnswer).length > 0 && (
                        <button className="btn big" onClick={confirmRecheck}>
                          {t(UI.confirmChecked)}
                        </button>
                      )}
                      <button className="btn primary big" onClick={seeResults}>
                        {t(UI.seeResults)}
                      </button>
                      {(notice === UI.mustAnswerFlags || notice === UI.flagsChanged) && (
                        <p className="notice" role="alert">
                          {t(notice)}
                        </p>
                      )}
                    </section>
                  </>
                )}
              </div>
            </div>

            {showResults && regionIds.length > 0 && (
              <div className="results" ref={resultsRef}>
                <h2>{t(UI.results)}</h2>

                {hasEmergency && (
                  <section className="alert emergency" role="alert">
                    <h3>{t(UI.alertEmergencyTitle)}</h3>
                    <p>{t(UI.alertEmergency)}</p>
                    <p className="emergency-numbers">{t(UI.emergencyNumbersAlert)}</p>
                    <p>{t(UI.noAmbulance)}</p>
                  </section>
                )}
                {!hasEmergency && hasSameDay && (
                  <section className="alert sameDay" role="alert">
                    <h3>{t(UI.alertSameDayTitle)}</h3>
                    <p>{t(UI.alertSameDay)}</p>
                    <p>{t(UI.cannotReachDoctor)}</p>
                  </section>
                )}
                {!hasEmergency && !hasSameDay && hasUrgent && (
                  <section className="alert urgent" role="alert">
                    <h3>{t(UI.alertUrgentTitle)}</h3>
                    <p>{t(UI.alertUrgent)}</p>
                    <p>{t(UI.cannotReachDoctor)}</p>
                  </section>
                )}
                {checkedFlags.length > 0 && (
                  <ul className="checked-flags">
                    {checkedFlags.map(f => (
                      <li key={f.id} className={f.level}>
                        {t(f.text)}
                      </li>
                    ))}
                  </ul>
                )}
                {gated && (
                  <div className="row center">
                    <button className="btn" onClick={() => setShowGeneral(true)}>
                      {t(UI.showGeneralInfo)}
                    </button>
                  </div>
                )}
                {!gated && (
                <>
                {answers.severity === 2 && <p className="note">{t(UI.severeNote)}</p>}
                {answers.onset === 2 && <p className="note">{t(UI.injuryNote)}</p>}
                {answers.duration === 3 && <p className="note">{t(UI.chronicNote)}</p>}
                {answers.age === 0 && <p className="note">{t(UI.childNote)}</p>}
                {(answers.age === 2 || answers.age === 3) && <p className="note">{t(UI.olderNote)}</p>}

                {regionIds.map(id => {
                  const r = REGION_MAP[id];
                  // 胸腹部疼痛常来自内脏：把“也可能不是肌肉”放在肌肉列表之前
                  const organFirst = r.group === 'chestAbdomen';
                  const notMuscle = r.notMuscle && (
                    <aside className={`not-muscle ${organFirst ? 'first' : ''}`}>
                      <h4>{t(UI.notMuscleTitle)}</h4>
                      <p>{t(r.notMuscle)}</p>
                    </aside>
                  );
                  return (
                    <section key={id} className="card region-result">
                      <h3>{areaText(id)}</h3>
                      {organFirst && notMuscle}
                      <h4>{t(UI.possibleMuscles)}</h4>
                      <p className="muted small">{t(UI.musclesNote)}</p>
                      <div className="muscle-list">
                        {r.muscles.map(rm => (
                          <MuscleCard key={rm.muscle} rm={rm} muscle={muscleOf(rm.muscle)} />
                        ))}
                      </div>
                      {!organFirst && notMuscle}
                    </section>
                  );
                })}

                {guidanceIds.map(g => {
                  const gd = GUIDANCE_MAP[g];
                  return (
                    <section key={g} className="card guidance">
                      <h3>{t(gd.title)}</h3>
                      <ul>
                        {tl(gd.advice).map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ul>
                      <details className="sources">
                        <summary>{t(UI.guidanceSources)}</summary>
                        <ul>
                          {gd.sources.map(s => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      </details>
                    </section>
                  );
                })}

                <section className="card rules">
                  <h3>{t(UI.exerciseRulesTitle)}</h3>
                  <ul>
                    {tl(UI.exerciseRules).map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </section>

                <section className="card med-safety">
                  <h3>{t(UI.medSafetyTitle)}</h3>
                  <p>{t(UI.medSafety)}</p>
                </section>

                <PromptPanel prompt={prompt} />
                </>
                )}

                <div className="row center">
                  <button className="btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    {t(UI.backToMap)}
                  </button>
                  <button className="btn" onClick={restart}>
                    {t(UI.restart)}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        {offlineReady && <p className="offline-ready">✓ {t(UI.offlineReady)}</p>}
        {t(UI.footer)}
      </footer>
    </div>
  );
}
