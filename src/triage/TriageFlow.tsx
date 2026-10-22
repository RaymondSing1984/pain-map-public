import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../i18n';
import { UI } from '../data/ui';
import type { GuidanceGroupId, L, Lang, RedFlag, View } from '../data/types';
import { REGION_MAP } from '../data/regions';
import { GLOBAL_RED_FLAGS, RED_FLAG_MAP } from '../data/redFlags';
import { GUIDANCE_MAP, MED_SAFETY_SOURCES } from '../data/guidance';
import { SourceItem } from '../components/SourceItem';
import { CiteMarks, CitedList, CitedParagraph, EvidenceList, numberCitations, useEvidencePanel } from '../components/Evidence';
import { loadEvidence, useEvidence } from '../evidenceStore';
import { buildPrompt } from '../data/prompt';
import {
  UNANSWERED,
  checkedIds,
  confirmChecked,
  confirmNone,
  gatesGeneralInfo,
  groupedFlagsFor,
  isConfirmed,
  newlyVisibleFlags,
  reconcile,
  toggle,
  visibleFlagsFor,
  type FlagAnswer,
} from '../flagState';
import { FLAG_SHORT } from '../data/flagGroups';
import { FlagCheck } from '../components/FlagCheck';
import { BodyMap, type Selection, type Side } from '../components/BodyMap';
import { ExerciseOverview, MuscleCard, exerciseAnchor, muscleOf } from '../components/Results';
import { mainRegion, reconcileAnswers, withMain, type Answers } from '../answerState';
import { exerciseOverview } from '../exerciseOverview';
import { PromptPanel } from '../components/PromptPanel';
import { FlagAlert, topLevel } from '../components/FlagAlert';
import { DETAIL_ENTRY_REGIONS, DETAIL_UI } from '../detail/ui';
import { routeHash } from '../route';

const MAX_REGIONS = 3;
const AGREED_KEY = 'painmap.agreed';
const LEVEL_LABEL = { emergency: UI.levelEmergency, sameDay: UI.levelSameDay, urgent: UI.levelUrgent } as const;
// 开场页只列全身通用的“立即急救”项（短标题，可展开完整描述）
const introEmergency = GLOBAL_RED_FLAGS.map(id => RED_FLAG_MAP[id]).filter(f => f.level === 'emergency');

function readAgreed(): boolean {
  try {
    return sessionStorage.getItem(AGREED_KEY) === '1';
  } catch {
    return false;
  }
}

/** 分诊流程：免责声明 → 选部位 → 问题 → 危险信号自查 → 结果。外壳（顶栏、页脚）在 App.tsx */
export function TriageFlow() {
  const { t, tl, lang } = useLang();
  const [agreed, setAgreed] = useState(readAgreed);
  // 出处数据单独分包：进入分诊即预取，用户看到危险信号详情或结果前通常已加载完
  useEffect(() => { loadEvidence().catch(() => undefined); }, []);
  const [view, setView] = useState<View>('front');
  const [selection, setSelection] = useState<Selection>({});
  const [answers, setAnswers] = useState<Answers>({});
  const [flagAnswer, setFlagAnswer] = useState<FlagAnswer>(UNANSWERED);
  const [showResults, setShowResults] = useState(false);
  const [notice, setNotice] = useState<L | null>(null);
  const [showGeneral, setShowGeneral] = useState(false);
  /** 主要部位改变、旧症状回答已被清空（U-03） */
  const [answersCleared, setAnswersCleared] = useState(false);
  /** 练习总览中展开的练习 */
  const [openExercises, setOpenExercises] = useState<Set<string>>(new Set());
  /** 危险信号自查弹窗是否打开 */
  const [flagDialog, setFlagDialog] = useState(false);
  /** 部位变化后新出现、尚待确认的危险信号（弹窗中标记“新增”） */
  const [newFlagIds, setNewFlagIds] = useState<Set<string>>(new Set());
  const emergencyBoxRef = useRef<HTMLElement>(null);
  const dialogAlertRef = useRef<HTMLElement>(null);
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

  /**
   * 修改所选部位，并同步调整危险信号作答状态（见 flagState.ts）。
   * fromMap：在人体图上点选新部位且自查尚未完成时，弹出危险信号自查。
   */
  const changeSelection = (next: Selection, fromMap = false) => {
    const before = Object.keys(selection);
    const after = Object.keys(next);
    setSelection(next);
    setShowResults(false);
    // 症状回答只属于主要部位：主要部位换了就清空（保留年龄），只切换左右侧或增删其他部位时保留
    const prevMain = mainRegion(before);
    const nextMain = mainRegion(after);
    if (prevMain !== nextMain) {
      const { answers: kept, cleared } = reconcileAnswers(answers, prevMain, nextMain);
      setAnswers(kept);
      setAnswersCleared(cleared && nextMain !== null);
    }
    if (before.join('|') === after.join('|')) return; // 只切换左右侧，不影响危险信号
    // 部位变了，之前“已安排就医、仍想查看”的许可不再适用
    setShowGeneral(false);
    const reconciled = reconcile(flagAnswer, before, after);
    setFlagAnswer(reconciled);
    setNotice(reconciled.kind === 'recheck' ? UI.flagsChanged : null);
    if (flagAnswer.kind !== 'unanswered') {
      const added = newlyVisibleFlags(before, after);
      const visible = visibleFlagsFor(after);
      setNewFlagIds(prev => new Set([...prev, ...added].filter(id => visible.has(id))));
    }
    const addedRegion = after.some(id => !before.includes(id));
    if (fromMap && addedRegion && !isConfirmed(reconciled)) setFlagDialog(true);
    if (after.length === 0) setFlagDialog(false);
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
    changeSelection(next, true);
  };

  const makeMain = (region: string) => changeSelection(withMain(selection, region));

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

  // 当前可见的危险信号，按分类分组（与所选部位相关的分类在前）
  const flagGroups = useMemo(() => groupedFlagsFor(regionIds), [regionIds.join('|')]);

  const toggleFlag = (id: string) => {
    setShowResults(false);
    setShowGeneral(false);
    setFlagAnswer(a => toggle(a, id));
  };
  const noneApply = () => {
    setShowResults(false);
    setShowGeneral(false);
    if (notice === UI.flagsChanged || notice === UI.mustAnswerFlags) setNotice(null);
    setFlagAnswer(confirmNone());
    setNewFlagIds(new Set());
    setFlagDialog(false);
  };
  const confirmRecheck = () => {
    if (notice === UI.flagsChanged || notice === UI.mustAnswerFlags) setNotice(null);
    setFlagAnswer(a => confirmChecked(a));
    setNewFlagIds(new Set());
    setFlagDialog(false);
  };
  const flagsAnswered = isConfirmed(flagAnswer);
  const needsRecheck = flagAnswer.kind === 'recheck';

  const checkedFlags: RedFlag[] = checkedIds(flagAnswer).map(id => RED_FLAG_MAP[id]);
  const hasEmergency = checkedFlags.some(f => f.level === 'emergency');
  const hasSameDay = checkedFlags.some(f => f.level === 'sameDay');
  // 勾选“立即急救”项后，自我处理内容默认折叠，需用户确认已安排就医才展开
  // 勾选“当天就医”项同样默认折叠（F-01）：否则患者可能越过就医提醒，直接照散步等练习步骤执行，
  // 与所选条目里的行动限制（如“尽量不负重”）冲突
  const gated = gatesGeneralInfo(checkedIds(flagAnswer)) && !showGeneral;

  // U-04：一旦勾选急救项，立即在自查区域显示完整行动提示，并滚动到它（只在从无到有时滚动一次）
  const prevEmergency = useRef(false);
  useEffect(() => {
    if (hasEmergency && !prevEmergency.current) {
      requestAnimationFrame(() =>
        (dialogAlertRef.current ?? emergencyBoxRef.current)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      );
    }
    prevEmergency.current = hasEmergency;
  }, [hasEmergency]);

  // U-06：所选部位相关练习去重总览
  const overview = useMemo(() => exerciseOverview(regionIds), [regionIds.join('|')]);
  const setExerciseOpen = (id: string, open: boolean) =>
    setOpenExercises(prev => {
      if (prev.has(id) === open) return prev;
      const next = new Set(prev);
      if (open) next.add(id);
      else next.delete(id);
      return next;
    });
  const openExercise = (id: string) => {
    setExerciseOpen(id, true);
    requestAnimationFrame(() => document.getElementById(exerciseAnchor(id))?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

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
    sameDay: hasSameDay,
    urgent: checkedFlags.some(f => f.level === 'urgent'),
    muscles: muscleNames,
  });

  const seeResults = () => {
    if (!flagsAnswered) {
      setNotice(needsRecheck ? UI.flagsChanged : UI.mustAnswerFlags);
      setFlagDialog(true);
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
    setFlagDialog(false);
    setNewFlagIds(new Set());
    setAnswersCleared(false);
    setOpenExercises(new Set());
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
              setAnswersCleared(false);
              setAnswers(a => ({ ...a, [k]: a[k] === i ? undefined : i }));
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );

  // 勾选急救 / 当天就医项后立即显示的行动提示（自查卡片与弹窗中都会显示）
  const flagLevel = topLevel(checkedFlags.map(f => f.level));

  return (
    <>
      <p className="tagline">{t(UI.tagline)}</p>

      {!agreed ? (
        <section className="card intro">
          <h2>{t(UI.disclaimerTitle)}</h2>
          {tl(UI.disclaimer).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <ul className="emergency-list">
            {introEmergency.map(f => (
              <li key={f.id}>{t(FLAG_SHORT[f.id])}</li>
            ))}
          </ul>
          <details className="emergency-more">
            <summary>{t(UI.emergencyListMore)}</summary>
            <ul>
              {introEmergency.map(f => (
                <li key={f.id}>{t(f.text)}</li>
              ))}
            </ul>
          </details>
          <CitedParagraph className="emergency-numbers" text={t(UI.emergencyNumbers)} pick={ev => ev.EMERGENCY_NUMBER_EVIDENCE} prefix="ev-numbers-intro" />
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
                    {regionIds.map((id, i) => (
                      <li key={id} className={i === 0 ? 'main' : undefined}>
                        <span>
                          {i === 0 && <span className="badge main-badge">{t(UI.mainBadge)}</span>} {areaText(id)}
                        </span>
                        <span className="row-actions">
                          {i > 0 && (
                            <button className="link-btn" onClick={() => makeMain(id)} aria-label={`${t(UI.setMain)} ${areaText(id)}`}>
                              {t(UI.setMain)}
                            </button>
                          )}
                          <button className="link-btn" onClick={() => removeRegion(id)} aria-label={`${t(UI.remove)} ${areaText(id)}`}>
                            {t(UI.remove)}
                          </button>
                        </span>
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
                    <p className="muted small">{t(UI.step2Hint)}</p>
                    <p className="questions-for">
                      {t(UI.questionsFor)}
                      <strong>{areaText(regionIds[0])}</strong>
                    </p>
                    {answersCleared && (
                      <p className="notice" role="status">
                        {t(UI.answersCleared)}
                      </p>
                    )}
                    {renderQuestion('duration', UI.qDuration, UI.durations)}
                    {renderQuestion('severity', UI.qSeverity, UI.severities)}
                    {renderQuestion('onset', UI.qOnset, UI.onsets)}
                    {renderQuestion('age', UI.qAge, UI.ages)}
                  </section>

                  <section className="card">
                    <h3>{t(UI.step3)}</h3>
                    {flagAnswer.kind === 'unanswered' && <p className="muted">{t(UI.flagStatusUnanswered)}</p>}
                    {flagAnswer.kind === 'none' && <p className="flag-status ok">{t(UI.flagStatusNone)}</p>}
                    {checkedFlags.length > 0 && (
                      <>
                        <p className="flag-status">{t(UI.flagStatusSome)}</p>
                        <ul className="checked-flags short">
                          {checkedFlags.map(f => (
                            <li key={f.id} className={f.level}>
                              <span className="flag-level">{t(LEVEL_LABEL[f.level])}</span> {t(FLAG_SHORT[f.id])}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    {needsRecheck && (
                      <p className="notice" role="status">
                        {t(UI.flagsChanged)}
                      </p>
                    )}
                    <FlagAlert level={flagLevel} inline ref={emergencyBoxRef} />
                    <button className={`btn big ${flagsAnswered ? '' : 'attention'}`} onClick={() => setFlagDialog(true)}>
                      {t(flagAnswer.kind === 'unanswered' ? UI.flagStart : needsRecheck ? UI.flagRecheck : UI.flagReview)}
                    </button>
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

              <FlagAlert level={flagLevel} />
              {checkedFlags.length > 0 && <CheckedFlagsEvidence flags={checkedFlags} />}
              {gated && (
                <div className="row center">
                  <button className="btn" onClick={() => setShowGeneral(true)}>
                    {t(UI.showGeneralInfo)}
                  </button>
                </div>
              )}
              {!gated && (
              <>
              {(hasEmergency || hasSameDay) && <p className="note results-note">{t(hasEmergency ? UI.gatedActionNoteEmergency : UI.gatedActionNote)}</p>}
              <p className="note results-note">{t(UI.resultsNote)}</p>
              {answers.severity === 2 && <CitedParagraph className="note" text={t(UI.severeNote)} pick={ev => ev.NOTE_EVIDENCE.severeNote} prefix="ev-note-severe" />}
              {answers.onset === 2 && <CitedParagraph className="note" text={t(UI.injuryNote)} pick={ev => ev.NOTE_EVIDENCE.injuryNote} prefix="ev-note-injury" />}
              {answers.duration === 3 && <CitedParagraph className="note" text={t(UI.chronicNote)} pick={ev => ev.NOTE_EVIDENCE.chronicNote} prefix="ev-note-chronic" />}
              {answers.age === 0 && <CitedParagraph className="note" text={t(UI.childNote)} pick={ev => ev.NOTE_EVIDENCE.childNote} prefix="ev-note-child" />}
              {(answers.age === 2 || answers.age === 3) && <CitedParagraph className="note" text={t(UI.olderNote)} pick={ev => ev.NOTE_EVIDENCE.olderNote} prefix="ev-note-older" />}

              <section className="card rules">
                <h3>{t(UI.exerciseRulesTitle)}</h3>
                <CitedList items={tl(UI.exerciseRules)} pick={ev => ev.EXERCISE_RULES_EVIDENCE} prefix="ev-rules" />
              </section>

              {regionIds.map(id => {
                const r = REGION_MAP[id];
                // 胸腹部疼痛常来自内脏：把“也可能不是肌肉”放在肌肉列表之前
                const organFirst = r.group === 'chestAbdomen';
                const notMuscle = r.notMuscle && (
                  <aside className={`not-muscle ${organFirst ? 'first' : ''}`}>
                    <h4>{t(UI.notMuscleTitle)}</h4>
                    <CitedParagraph text={t(r.notMuscle)} pick={ev => ev.REGION_EVIDENCE[id]} prefix={`ev-region-${id}`} />
                  </aside>
                );
                return (
                  <section key={id} className="card region-result">
                    <h3>{areaText(id)}</h3>
                    {organFirst && notMuscle}
                    {r.muscles.length > 0 ? <>
                      <h4>{t(UI.possibleMuscles)}</h4>
                      <p className="muted small">{t(UI.musclesNote)}</p>
                    </> : r.muscleMappingNote && <p className="muted">{t(r.muscleMappingNote)}</p>}
                    <div className="muscle-list">
                      {r.muscles.map(rm => (
                        <MuscleCard key={rm.muscle} region={id} rm={rm} muscle={muscleOf(rm.muscle)} onOpenExercise={openExercise} />
                      ))}
                    </div>
                    {!organFirst && notMuscle}
                    {DETAIL_ENTRY_REGIONS[id] && (
                      <p className="detail-entry">
                        <a className="btn" href={routeHash('detail', DETAIL_ENTRY_REGIONS[id])}>{t(DETAIL_UI.entryFromTriage[DETAIL_ENTRY_REGIONS[id]])}</a>
                      </p>
                    )}
                  </section>
                );
              })}

              <ExerciseOverview items={overview} openIds={openExercises} setOpen={setExerciseOpen} areaText={areaText} />

              {guidanceIds.map(g => <GuidanceCard key={g} id={g} />)}

              <MedSafetyCard />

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

    {agreed && regionIds.length > 0 && (
      <FlagCheck
        open={flagDialog}
        areas={regionIds.map(areaText).join(lang === 'en' ? ', ' : '、')}
        groups={flagGroups}
        checked={checkedIds(flagAnswer)}
        newIds={newFlagIds}
        isNone={flagAnswer.kind === 'none'}
        needsRecheck={needsRecheck}
        onToggle={toggleFlag}
        onNone={noneApply}
        onConfirm={confirmRecheck}
        onClose={() => setFlagDialog(false)}
        alert={flagDialog ? <FlagAlert level={flagLevel} inline ref={dialogAlertRef} /> : null}
      />
    )}
    </>
  );
}

/** 结果页已勾选的危险信号：完整描述 + 逐条出处（同一清单内连续编号） */
function CheckedFlagsEvidence({ flags }: { flags: RedFlag[] }) {
  const { t } = useLang();
  const ev = useEvidence();
  const { cites, marks } = numberCitations(ev ? flags.map(f => ev.RED_FLAG_EVIDENCE[f.id]) : []);
  const panel = useEvidencePanel();
  const prefix = 'ev-flags';
  return (
    <>
      <ul className="checked-flags">
        {flags.map((f, i) => (
          <li key={f.id} className={f.level}>
            {t(f.text)}
            {ev && <CiteMarks nums={marks[i]} prefix={prefix} onJump={panel.jump} />}
          </li>
        ))}
      </ul>
      {ev && <EvidenceList cites={cites} prefix={prefix} title={t(UI.evidenceTitle)} panel={panel} />}
    </>
  );
}

export function GuidanceCard({ id }: { id: GuidanceGroupId }) {
  const { t, tl } = useLang();
  const gd = GUIDANCE_MAP[id];
  const ev = useEvidence();
  const { cites, marks } = numberCitations(ev ? ev.GUIDANCE_EVIDENCE[id] : []);
  const panel = useEvidencePanel();
  const prefix = `ev-${id}`;
  return (
    <section className="card guidance">
      <h3>{t(gd.title)}</h3>
      <ul>
        {tl(gd.advice).map((a, i) => (
          <li key={i}>
            {a}
            {ev && <CiteMarks nums={marks[i]} prefix={prefix} onJump={panel.jump} />}
          </li>
        ))}
      </ul>
      {ev && <EvidenceList cites={cites} prefix={prefix} title={t(UI.evidenceTitle)} panel={panel} />}
      <details className="sources">
        <summary>{t(UI.guidanceSources)}</summary>
        <ul>
          {gd.sources.map(s => (
            <SourceItem key={s} source={s} openLabel={t(UI.sourceOpenLabel)} />
          ))}
        </ul>
      </details>
    </section>
  );
}

function MedSafetyCard() {
  const { t } = useLang();
  const ev = useEvidence();
  const { cites, marks } = numberCitations(ev ? ev.MED_SAFETY_EVIDENCE.map(c => c.cites) : []);
  const panel = useEvidencePanel();
  const prefix = 'ev-medSafety';
  return (
    <section className="card med-safety">
      <h3>{t(UI.medSafetyTitle)}</h3>
      <p>{t(UI.medSafety)}</p>
      {ev && (
        <>
          <h4 className="evidence-claims-title">{t(UI.medSafetyEvidence)}</h4>
          <ul className="evidence-claims">
            {ev.MED_SAFETY_EVIDENCE.map((c, i) => (
              <li key={i}>
                {t(c.claim)}
                <CiteMarks nums={marks[i]} prefix={prefix} onJump={panel.jump} />
              </li>
            ))}
          </ul>
          <EvidenceList cites={cites} prefix={prefix} title={t(UI.evidenceTitle)} panel={panel} />
        </>
      )}
      <details className="sources">
        <summary>{t(UI.guidanceSources)}</summary>
        <ul>
          {MED_SAFETY_SOURCES.map(s => (
            <SourceItem key={s} source={s} openLabel={t(UI.sourceOpenLabel)} />
          ))}
        </ul>
      </details>
    </section>
  );
}
