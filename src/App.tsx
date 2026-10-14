import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from './i18n';
import { UI } from './data/ui';
import { LANGS, type L, type Lang, type RedFlag, type View } from './data/types';
import { REGION_MAP } from './data/regions';
import { GLOBAL_RED_FLAGS, RED_FLAG_MAP } from './data/redFlags';
import { GUIDANCE_MAP } from './data/guidance';
import { buildPrompt } from './data/prompt';
import { BodyMap, type Selection, type Side } from './components/BodyMap';
import { MuscleCard, muscleOf } from './components/Results';
import { PromptPanel } from './components/PromptPanel';

const MAX_REGIONS = 3;
const AGREED_KEY = 'painmap.agreed';
const LEVEL_ORDER = { emergency: 0, sameDay: 1, urgent: 2 } as const;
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

export default function App() {
  const { t, tl, lang, setLang } = useLang();
  const [agreed, setAgreed] = useState(readAgreed);
  const [view, setView] = useState<View>('front');
  const [selection, setSelection] = useState<Selection>({});
  const [answers, setAnswers] = useState<Answers>({});
  const [flags, setFlags] = useState<string[] | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [notice, setNotice] = useState<L | null>(null);
  const [showGeneral, setShowGeneral] = useState(false);
  /** 部位变化后出现了新的危险信号，需要用户重新确认 */
  const [flagsStale, setFlagsStale] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLElement>(null);

  const regionIds = Object.keys(selection);

  const agree = () => {
    setAgreed(true);
    try {
      sessionStorage.setItem(AGREED_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  const pick = (region: string, side: Side) => {
    setNotice(null);
    setShowResults(false);
    if (!selection[region] && Object.keys(selection).length >= MAX_REGIONS) {
      setNotice(UI.maxReached);
      return;
    }
    setSelection(prev => {
      const sides = prev[region];
      if (!sides) return { ...prev, [region]: [side] };
      const nextSides = sides.includes(side) ? sides.filter(s => s !== side) : [...sides, side];
      const next = { ...prev };
      if (nextSides.length) next[region] = nextSides;
      else delete next[region];
      return next;
    });
  };

  const removeRegion = (region: string) => {
    setShowResults(false);
    setSelection(prev => {
      const next = { ...prev };
      delete next[region];
      return next;
    });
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

  // 区域相关的危险信号（去重、保持顺序），排除已在全局列表中的
  const regionFlagIds = useMemo(() => {
    const seen = new Set<string>(GLOBAL_RED_FLAGS);
    const out: string[] = [];
    for (const id of regionIds) {
      for (const f of REGION_MAP[id].redFlags) {
        if (!seen.has(f)) {
          seen.add(f);
          out.push(f);
        }
      }
    }
    // 按紧急程度排序：立即急救 → 当天 → 尽快（稳定排序保持原有相对顺序）
    return out.sort((a, b) => LEVEL_ORDER[RED_FLAG_MAP[a].level] - LEVEL_ORDER[RED_FLAG_MAP[b].level]);
  }, [regionIds.join('|')]);

  // 部位变化后：去掉已不可见的勾选项；若出现了作答时没见过的新区域信号，要求重新确认
  const prevRegionFlags = useRef<string[]>(regionFlagIds);
  useEffect(() => {
    const before = new Set(prevRegionFlags.current);
    prevRegionFlags.current = regionFlagIds;
    const visible = new Set([...GLOBAL_RED_FLAGS, ...regionFlagIds]);
    const hasNew = regionFlagIds.some(id => !before.has(id));
    setFlags(prev => {
      if (prev === null) return null;
      const kept = prev.filter(id => visible.has(id));
      if (hasNew) {
        setFlagsStale(true);
        setNotice(UI.flagsChanged);
        return kept.length ? kept : null;
      }
      return kept;
    });
  }, [regionFlagIds]);

  const toggleFlag = (id: string) => {
    setShowResults(false);
    setFlagsStale(false);
    if (notice === UI.flagsChanged) setNotice(null);
    setShowGeneral(false);
    setFlags(prev => {
      const cur = prev ?? [];
      return cur.includes(id) ? cur.filter(f => f !== id) : [...cur, id];
    });
  };
  const noneApply = () => {
    setShowResults(false);
    setFlagsStale(false);
    if (notice === UI.flagsChanged) setNotice(null);
    setFlags([]);
  };
  const flagsAnswered = flags !== null && !flagsStale;

  const checkedFlags: RedFlag[] = (flags ?? []).map(id => RED_FLAG_MAP[id]);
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
    flags: flags === null ? null : checkedFlags.map(f => t(f.text)),
    emergency: hasEmergency,
    muscles: muscleNames,
  });

  const seeResults = () => {
    if (!flagsAnswered) {
      setNotice(flagsStale ? UI.flagsChanged : UI.mustAnswerFlags);
      return;
    }
    setNotice(null);
    setShowResults(true);
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const restart = () => {
    setSelection({});
    setAnswers({});
    setFlags(null);
    setFlagsStale(false);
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
    const on = flags?.includes(id) ?? false;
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
                      <label className={`flag none ${flags !== null && flags.length === 0 && !flagsStale ? 'on' : ''}`}>
                        <input type="checkbox" checked={flags !== null && flags.length === 0 && !flagsStale} onChange={noneApply} />
                        <span className="flag-text">{t(UI.noneApply)}</span>
                      </label>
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

      <footer className="footer">{t(UI.footer)}</footer>
    </div>
  );
}
