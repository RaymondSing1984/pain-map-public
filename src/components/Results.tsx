import { useState } from 'react';
import { useLang } from '../i18n';
import { UI } from '../data/ui';
import { MUSCLE_MAP } from '../data/muscles';
import { EXERCISE_MAP } from '../data/exercises';
import { useEvidence } from '../evidenceStore';
import type { Exercise, Muscle, RegionMuscle } from '../data/types';
import type { OverviewItem } from '../exerciseOverview';
import { BodyMap, viewsOf } from './BodyMap';
import { Pictogram } from './Pictogram';
import { CiteMarks, EvidenceList, numberCitations, useEvidencePanel } from './Evidence';

/** 练习总览中某个练习条目的 DOM id（肌肉卡片里的练习名称链接到这里） */
export const exerciseAnchor = (id: string) => `exercise-${id}`;

export function ExerciseItem({
  ex,
  open,
  onToggle,
  related,
  relatedMuscles,
  doseOverride,
}: {
  ex: Exercise;
  open: boolean;
  onToggle: (open: boolean) => void;
  related?: string;
  /** 总览入口：相关肌肉（已按 id 去重），其“避免”事项随条目展示，不必先展开肌肉卡片（R5-01） */
  relatedMuscles?: Muscle[];
  /** 康复模块：医生剂量优先显示，库剂量改标为“通用参考” */
  doseOverride?: { label: string; text: string; libraryLabel: string };
}) {
  const { t, tl } = useLang();
  const ev = useEvidence()?.EXERCISE_EVIDENCE[ex.id];
  const panel = useEvidencePanel();
  // 动作 / 剂量 / 注意 三组出处在同一张卡片内连续编号
  const { cites, marks } = numberCitations(ev ? [ev.movement, ev.dose, ev.caution ?? []] : []);
  const prefix = `ev-ex-${ex.id}`;
  const cite = (k: number) => ev && marks[k].length > 0 && <CiteMarks nums={marks[k]} prefix={prefix} onJump={panel.jump} />;
  const steps = tl(ex.steps);
  return (
    <details className="exercise" id={exerciseAnchor(ex.id)} open={open} onToggle={e => onToggle((e.currentTarget as HTMLDetailsElement).open)}>
      <summary>
        <span className={`kind kind-${ex.kind}`}>{t(UI.kinds[ex.kind])}</span>
        <span className="exercise-name">{t(ex.name)}</span>
      </summary>
      <div className="exercise-body">
        {ex.pose && <Pictogram pose={ex.pose} label={t(ex.name)} />}
        <div>
          {related && (
            <p className="related small muted">
              {t(UI.relatedTo)}
              {t(UI.colon)}
              {related}
            </p>
          )}
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={i}>
                {s}
                {i === steps.length - 1 && cite(0)}
              </li>
            ))}
          </ol>
          {doseOverride && (
            <p className="dose doctor-dose">
              <strong>
                {doseOverride.label}
                {t(UI.colon)}
              </strong>
              {doseOverride.text}
            </p>
          )}
          <p className="dose">
            <strong>
              {doseOverride ? doseOverride.libraryLabel : t(UI.dose)}
              {t(UI.colon)}
            </strong>
            {t(ex.dose)}
            {cite(1)}
          </p>
          {ex.caution && (
            <p className="caution">
              <strong>
                {t(UI.caution)}
                {t(UI.colon)}
              </strong>
              {t(ex.caution)}
              {cite(2)}
            </p>
          )}
          {relatedMuscles && relatedMuscles.length > 0 && (
            <div className="related-avoid">
              <h5>{t(UI.relatedAvoidTitle)}</h5>
              <p className="small muted">{t(UI.relatedAvoidNote)}</p>
              {relatedMuscles.map(m => (
                <div key={m.id}>
                  <p className="small">
                    <strong>{t(m.name)}</strong>
                  </p>
                  <ul className="avoid-list">
                    {tl(m.avoid).map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {ev && <EvidenceList cites={cites} prefix={prefix} title={t(UI.evidenceTitle)} panel={panel} />}
        </div>
      </div>
    </details>
  );
}

/**
 * 肌肉卡片。展开后的顺序：常见诱因 → 简单自查 → 避免 → 日常建议 → 相关练习（只列名称，
 * 点击跳到下方“练习总览”中的完整说明，避免同一动作在多张卡片里重复出现，U-05 / U-06）。
 */
export function MuscleCard({ rm, muscle, onOpenExercise }: { rm: RegionMuscle; muscle: Muscle; onOpenExercise: (id: string) => void }) {
  const { t, tl } = useLang();
  const [open, setOpen] = useState(false);
  const views = viewsOf(muscle.showOn);
  const ev = useEvidence()?.MUSCLE_EVIDENCE[muscle.id];
  const panel = useEvidencePanel();
  const prefix = `ev-muscle-${muscle.id}`;
  // 按页面显示顺序连续编号：位置、疼痛、诱因、自查、避免、建议
  const groups = ev ? [ev.where, ev.pain, ...ev.causes, ev.check ?? [], ...ev.avoid, ...ev.tips] : [];
  const { cites, marks } = numberCitations(groups);
  const at = { where: 0, pain: 1, causes: 2, check: 2 + muscle.causes.zh.length, avoid: 3 + muscle.causes.zh.length, tips: 3 + muscle.causes.zh.length + muscle.avoid.zh.length };
  const cite = (k: number) => ev && marks[k]?.length > 0 && <CiteMarks nums={marks[k]} prefix={prefix} onJump={id => { setOpen(true); panel.jump(id); }} />;
  return (
    <article className="muscle-card">
      <header className="muscle-head">
        <div className="muscle-maps" aria-label={t(UI.muscleOn)}>
          {views.map(v => (
            <BodyMap key={v} view={v} highlight={muscle.showOn} className="mini" label={t(UI.muscleOn)} />
          ))}
        </div>
        <div className="muscle-title">
          <span className={`badge ${rm.kind}`}>{t(rm.kind === 'local' ? UI.kindLocal : UI.kindReferred)}</span>
          <h4>{t(muscle.name)}</h4>
          <p className="latin">{muscle.latin}</p>
        </div>
      </header>
      <dl className="muscle-facts">
        <dt>{t(UI.where)}</dt>
        <dd>{t(muscle.where)}{cite(at.where)}</dd>
        <dt>{t(UI.painPattern)}</dt>
        <dd>{t(muscle.pain)}{cite(at.pain)}</dd>
      </dl>
      <button className="link-btn" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {t(open ? UI.showLess : UI.showMore)}
      </button>
      {open && (
        <div className="muscle-more">
          <h5>{t(UI.causes)}</h5>
          <ul>
            {tl(muscle.causes).map((c, i) => (
              <li key={i}>{c}{cite(at.causes + i)}</li>
            ))}
          </ul>
          {muscle.check && (
            <>
              <h5>{t(UI.selfCheck)}</h5>
              <p>{t(muscle.check)}{cite(at.check)}</p>
            </>
          )}
          <h5>{t(UI.avoid)}</h5>
          <ul className="avoid-list">
            {tl(muscle.avoid).map((c, i) => (
              <li key={i}>{c}{cite(at.avoid + i)}</li>
            ))}
          </ul>
          <h5>{t(UI.tips)}</h5>
          <ul>
            {tl(muscle.tips).map((c, i) => (
              <li key={i}>{c}{cite(at.tips + i)}</li>
            ))}
          </ul>
          <h5>{t(UI.exercises)}</h5>
          <p className="small muted">{t(UI.exercisesInOverview)}</p>
          <div className="exercise-chips">
            {muscle.exercises.map(id => (
              <a
                key={id}
                className="chip"
                href={`#${exerciseAnchor(id)}`}
                onClick={e => {
                  e.preventDefault();
                  onOpenExercise(id);
                }}
              >
                {t(EXERCISE_MAP[id].name)}
              </a>
            ))}
          </div>
        </div>
      )}
      {ev && <EvidenceList cites={cites} prefix={prefix} title={t(UI.evidenceTitle)} panel={panel} />}
    </article>
  );
}

/** 去重后的练习总览（U-06） */
export function ExerciseOverview({
  items,
  openIds,
  setOpen,
  areaText,
}: {
  items: OverviewItem[];
  openIds: Set<string>;
  setOpen: (id: string, open: boolean) => void;
  areaText: (region: string) => string;
}) {
  const { t } = useLang();
  return (
    <section className="card exercise-overview" id="exercise-overview">
      <h3>{t(UI.overviewTitle)}</h3>
      <p className="muted">{t(UI.overviewIntro)}</p>
      <div className="exercise-list">
        {items.map(item => {
          const related = [
            ...item.refs.map(r => `${areaText(r.region)} · ${t(MUSCLE_MAP[r.muscle].name)}`),
            ...(item.regionRefs ?? []).filter(region => !item.refs.some(r => r.region === region)).map(areaText),
          ].join(t(UI.listSep));
          return (
            <ExerciseItem
              key={item.exercise}
              ex={EXERCISE_MAP[item.exercise]}
              open={openIds.has(item.exercise)}
              onToggle={o => setOpen(item.exercise, o)}
              related={related}
              relatedMuscles={[...new Set(item.refs.map(r => r.muscle))].map(id => MUSCLE_MAP[id])}
            />
          );
        })}
      </div>
    </section>
  );
}

export function muscleOf(id: string): Muscle {
  return MUSCLE_MAP[id];
}

