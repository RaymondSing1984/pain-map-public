import { useState } from 'react';
import { useLang } from '../i18n';
import { UI } from '../data/ui';
import { MUSCLE_MAP } from '../data/muscles';
import { EXERCISE_MAP } from '../data/exercises';
import type { Exercise, Muscle, RegionMuscle } from '../data/types';
import { BodyMap, viewsOf } from './BodyMap';
import { Pictogram } from './Pictogram';

export function ExerciseItem({ ex }: { ex: Exercise }) {
  const { t, tl } = useLang();
  return (
    <details className="exercise">
      <summary>
        <span className={`kind kind-${ex.kind}`}>{t(UI.kinds[ex.kind])}</span>
        <span className="exercise-name">{t(ex.name)}</span>
      </summary>
      <div className="exercise-body">
        {ex.pose && <Pictogram pose={ex.pose} label={t(ex.name)} />}
        <div>
          <ol className="steps">
            {tl(ex.steps).map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <p className="dose">
            <strong>{t(UI.dose)}{t(UI.colon)}</strong>
            {t(ex.dose)}
          </p>
          {ex.caution && (
            <p className="caution">
              <strong>{t(UI.caution)}{t(UI.colon)}</strong>
              {t(ex.caution)}
            </p>
          )}
        </div>
      </div>
    </details>
  );
}

export function MuscleCard({ rm, muscle }: { rm: RegionMuscle; muscle: Muscle }) {
  const { t, tl } = useLang();
  const [open, setOpen] = useState(false);
  const views = viewsOf(muscle.showOn);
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
        <dd>{t(muscle.where)}</dd>
        <dt>{t(UI.painPattern)}</dt>
        <dd>{t(muscle.pain)}</dd>
      </dl>
      <button className="link-btn" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {t(open ? UI.showLess : UI.showMore)}
      </button>
      {open && (
        <div className="muscle-more">
          <h5>{t(UI.causes)}</h5>
          <ul>
            {tl(muscle.causes).map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
          {muscle.check && (
            <>
              <h5>{t(UI.selfCheck)}</h5>
              <p>{t(muscle.check)}</p>
            </>
          )}
          <h5>{t(UI.exercises)}</h5>
          <div className="exercise-list">
            {muscle.exercises.map(id => (
              <ExerciseItem key={id} ex={EXERCISE_MAP[id]} />
            ))}
          </div>
          <h5>{t(UI.tips)}</h5>
          <ul>
            {tl(muscle.tips).map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
          <h5>{t(UI.avoid)}</h5>
          <ul className="avoid-list">
            {tl(muscle.avoid).map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export function muscleOf(id: string): Muscle {
  return MUSCLE_MAP[id];
}
