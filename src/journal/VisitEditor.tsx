// 就诊录入：诊断原话、逐条确认之前的指示（继续 / 改了 / 停了 / 没提到）、新处方与限制、其他医嘱。
// 什么都不是必填；可存为草稿（草稿中的处方和限制照常生效）。系统不从自由文本推断任何限制。
import { useEffect, useMemo, useState } from 'react';
import { clearPendingVisit, peekPendingVisit } from '../detailHandoff';
import { EXERCISES, EXERCISE_MAP } from '../data/exercises';
import { MUSCLE_MAP } from '../data/muscles';
import { REGION_MAP } from '../data/regions';
import { navigate } from '../route';
import { useJournal } from './JournalApp';
import { JOURNAL_UI as J, fmt } from './ui';
import { alive, itemsToReview, newBase, saveVisit, text } from './logic';
import { clinicianLabel, conflictQuestion, exerciseName, itemSummary } from './format';
import type { ClinicianRole, Condition, HandoffShown, Prescription, PreviousItemReview, Question, Restriction, ReviewDecision, StructuredDose, UserText, Visit } from './types';

const ROLES: ClinicianRole[] = ['orthopedics', 'rehabMedicine', 'physiotherapist', 'gp', 'sportsMedicine', 'other'];
const DECISIONS: ReviewDecision[] = ['keep', 'modify', 'stop', 'notMentioned'];
const SHOWN: HandoffShown[] = ['shown', 'notShown', 'notBrought', 'noHandoff'];

export function VisitEditor({ condition, visitId }: { condition: Condition; visitId?: string }) {
  const { data, today, t, lang, now, put, updateMeta } = useJournal();
  const existing = visitId ? alive(data.visits).find(v => v.id === visitId) : undefined;
  // 从精细地图核实清单的“就诊后记录”带入（只用于新建）；带入后清除，用户核对后自己保存
  const [prefill] = useState(() => (existing ? undefined : peekPendingVisit()));
  useEffect(() => { if (prefill) clearPendingVisit(); }, [prefill]);
  const [v, setV] = useState<Visit>(() =>
    existing
      ? structuredClone(existing)
      : {
          ...newBase(now()), conditionIds: [condition.id], date: today, clinician: {}, restrictions: [], prescriptions: [], draft: false,
          diagnoses: prefill?.diagnosis ? [{ text: text(prefill.diagnosis, prefill.lang), provenance: 'patientTranscribed' }] : [],
          otherAdvice: prefill?.otherAdvice ? text(prefill.otherAdvice, prefill.lang) : undefined,
        }
  );
  const [picking, setPicking] = useState(false);
  const ut = (s: string): UserText | undefined => (s.trim() ? text(s, lang) : undefined);

  // 需要确认的旧指示：本次之前（含同日更早录入）的就诊里仍有效的
  const toReview = useMemo(() => {
    const all = itemsToReview(data, condition.id, today, v.id);
    const before = <T extends { visit: Visit }>(e: T) => e.visit.date <= v.date;
    return [
      ...all.prescriptions.filter(before).map(e => ({ kind: 'prescription' as const, visit: e.visit, item: e.item as Prescription | Restriction })),
      ...all.restrictions.filter(before).map(e => ({ kind: 'restriction' as const, visit: e.visit, item: e.item as Prescription | Restriction })),
    ];
  }, [data, condition.id, today, v.id, v.date]);

  const reviewOf = (itemId: string) => v.reviewOfPrevious?.find(r => r.itemId === itemId);
  const hasEarlierVisit = alive(data.visits).some(x => x.id !== v.id && x.conditionIds.includes(condition.id) && x.date <= v.date);

  const setDecision = (entry: (typeof toReview)[number], decision: ReviewDecision) => {
    setV(cur => {
      const prev = cur.reviewOfPrevious?.find(r => r.itemId === entry.item.id);
      let prescriptions = cur.prescriptions;
      let restrictions = cur.restrictions;
      // 离开“改了”时撤掉之前自动复制的条目
      if (prev?.replacedBy) {
        prescriptions = prescriptions.filter(p => p.id !== prev.replacedBy);
        restrictions = restrictions.filter(r => r.id !== prev.replacedBy);
      }
      const same = prev?.decision === decision;
      let replacedBy: string | undefined;
      if (!same && decision === 'modify') {
        replacedBy = crypto.randomUUID();
        if (entry.kind === 'prescription') prescriptions = [...prescriptions, { ...structuredClone(entry.item as Prescription), id: replacedBy, status: { kind: 'active' } }];
        else restrictions = [...restrictions, { ...structuredClone(entry.item as Restriction), id: replacedBy, status: { kind: 'active' } }];
      }
      const others = (cur.reviewOfPrevious ?? []).filter(r => r.itemId !== entry.item.id);
      const review: PreviousItemReview[] = same ? others : [...others, { kind: entry.kind, visitId: entry.visit.id, itemId: entry.item.id, decision, replacedBy }];
      return { ...cur, prescriptions, restrictions, reviewOfPrevious: review };
    });
  };

  const updatePrescription = (id: string, change: Partial<Prescription>) =>
    setV(cur => ({ ...cur, prescriptions: cur.prescriptions.map(p => (p.id === id ? { ...p, ...change } : p)) }));
  const removePrescription = (id: string) =>
    setV(cur => ({
      ...cur,
      prescriptions: cur.prescriptions.filter(p => p.id !== id),
      reviewOfPrevious: cur.reviewOfPrevious?.filter(r => r.replacedBy !== id),
    }));
  const updateRestriction = (id: string, change: Partial<Restriction>) =>
    setV(cur => ({ ...cur, restrictions: cur.restrictions.map(r => (r.id === id ? { ...r, ...change } : r)) }));
  const removeRestriction = (id: string) =>
    setV(cur => ({
      ...cur,
      restrictions: cur.restrictions.filter(r => r.id !== id),
      reviewOfPrevious: cur.reviewOfPrevious?.filter(r => r.replacedBy !== id),
    }));

  const addPrescription = (pick: { exerciseId?: string; custom?: string }) => {
    const p: Prescription = {
      id: crypto.randomUUID(),
      exerciseId: pick.exerciseId,
      customExercise: pick.custom !== undefined ? { name: text(pick.custom, lang) } : undefined,
      dose: {},
      provenance: 'patientTranscribed',
      status: { kind: 'active' },
    };
    setV(cur => ({ ...cur, prescriptions: [...cur.prescriptions, p] }));
    setPicking(false);
  };
  const addRestriction = () =>
    setV(cur => ({ ...cur, restrictions: [...cur.restrictions, { id: crypto.randomUUID(), text: text('', lang), provenance: 'patientTranscribed', status: { kind: 'active' } }] }));

  const save = async (draft: boolean) => {
    const at = now();
    const cleaned: Visit = {
      ...v,
      draft,
      // 空白的限制 / 自定义动作不保存
      restrictions: v.restrictions.filter(r => r.text.text.trim()),
      prescriptions: v.prescriptions.filter(p => p.exerciseId || p.customExercise?.name.text.trim()),
    };
    const res = saveVisit(data, cleaned, at, (r, found) =>
      text(fmt(t(J.qNotMentioned), { date: found.visit.date, who: clinicianLabel(found.visit, t), item: itemSummary(r.kind, found.item, t) }), lang)
    );
    await put('visits', res.visits);
    const questions: Question[] = [...res.questions];
    if (res.conflicts.length) {
      const next = { ...data, visits: [...data.visits.filter(x => !res.visits.some(y => y.id === x.id)), ...res.visits] };
      await put('conflicts', res.conflicts);
      res.conflicts.forEach(c => questions.push({ ...newBase(at), conditionId: condition.id, origin: 'conflict', sourceId: c.id, text: text(conflictQuestion(next, c, t), lang) }));
    }
    if (questions.length) await put('questions', questions);
    if (draft && !existing?.draft) await updateMeta(m => ({ ...m, counters: { ...m.counters, visitsSavedAsDraft: m.counters.visitsSavedAsDraft + 1 } }));
    navigate('journal', 'case');
  };

  return (
    <section className="card visit-editor">
      <h2>{t(existing ? J.visitEdit : J.visitNew)}</h2>
      <p className="muted small">{t(J.transcribedNote)}</p>
      {prefill && <p className="note">{t(J.visitFromDetail)}</p>}

      <div className="grid2">
        <label className="field">
          <span>{t(J.visitDate)}</span>
          <input type="date" value={v.date} max={today} onChange={e => e.target.value && setV({ ...v, date: e.target.value })} />
        </label>
        <label className="field">
          <span>{t(J.clinicianRole)}</span>
          <select value={v.clinician.role ?? ''} onChange={e => setV({ ...v, clinician: { ...v.clinician, role: (e.target.value || undefined) as ClinicianRole | undefined } })}>
            <option value="">—</option>
            {ROLES.map(r => (
              <option key={r} value={r}>
                {t(J.roles[r])}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{t(J.clinicianName)}</span>
          <input value={v.clinician.name ?? ''} onChange={e => setV({ ...v, clinician: { ...v.clinician, name: e.target.value || undefined } })} />
        </label>
        <label className="field">
          <span>{t(J.facility)}</span>
          <input value={v.clinician.facility ?? ''} onChange={e => setV({ ...v, clinician: { ...v.clinician, facility: e.target.value || undefined } })} />
        </label>
      </div>
      <label className="field">
        <span>{t(J.diagnosis)}</span>
        <textarea
          rows={2}
          value={v.diagnoses[0]?.text.text ?? ''}
          onChange={e => setV({ ...v, diagnoses: e.target.value ? [{ text: text(e.target.value, lang), provenance: 'patientTranscribed' }] : [] })}
        />
      </label>

      {toReview.length > 0 && (
        <fieldset className="review">
          <legend>{t(J.reviewTitle)}</legend>
          <p className="muted small">{t(J.reviewHint)}</p>
          {toReview.map(entry => {
            const r = reviewOf(entry.item.id);
            return (
              <div key={entry.item.id} className="review-item">
                <p>
                  <span className="tag">{t(entry.kind === 'prescription' ? J.prescriptionsLabel : J.restrictionsLabel)}</span> {itemSummary(entry.kind, entry.item, t)}
                  <span className="muted small"> — {fmt(t(J.fromVisit), { who: clinicianLabel(entry.visit, t), date: entry.visit.date })}</span>
                </p>
                <div className="chips">
                  {DECISIONS.map(d => (
                    <button key={d} type="button" className={`chip ${r?.decision === d ? 'on' : ''}`} aria-pressed={r?.decision === d} onClick={() => setDecision(entry, d)}>
                      {t(J.decisions[d])}
                    </button>
                  ))}
                </div>
                {r?.decision === 'modify' && <p className="muted small">{t(J.modifiedHint)}</p>}
              </div>
            );
          })}
        </fieldset>
      )}

      <fieldset>
        <legend>{t(J.prescriptionsTitle)}</legend>
        {v.prescriptions.map(p => (
          <PrescriptionForm key={p.id} p={p} onChange={c => updatePrescription(p.id, c)} onRemove={() => removePrescription(p.id)} />
        ))}
        {picking ? (
          <ExercisePicker condition={condition} onPick={addPrescription} onCancel={() => setPicking(false)} />
        ) : (
          <button className="btn" onClick={() => setPicking(true)}>
            + {t(J.addExercise)}
          </button>
        )}
      </fieldset>

      <fieldset>
        <legend>{t(J.restrictionsTitle)}</legend>
        {v.restrictions.map(r => (
          <div key={r.id} className="restriction-form">
            <input value={r.text.text} placeholder={t(J.restrictionPh)} onChange={e => updateRestriction(r.id, { text: text(e.target.value, lang) })} />
            <label className="field inline">
              <span>{t(J.until)}</span>
              <input type="date" value={r.until ?? ''} onChange={e => updateRestriction(r.id, { until: e.target.value || undefined })} />
            </label>
            <button className="link-btn" onClick={() => removeRestriction(r.id)}>
              {t(J.remove)}
            </button>
          </div>
        ))}
        <button className="btn" onClick={addRestriction}>
          + {t(J.addRestriction)}
        </button>
      </fieldset>

      <label className="field">
        <span>{t(J.otherAdvice)}</span>
        <textarea rows={2} value={v.otherAdvice?.text ?? ''} onChange={e => setV({ ...v, otherAdvice: ut(e.target.value) && text(e.target.value, lang) })} />
      </label>
      <label className="field">
        <span>{t(J.nextVisit)}</span>
        <input type="date" value={v.nextVisit?.date ?? ''} onChange={e => setV({ ...v, nextVisit: e.target.value ? { ...v.nextVisit, date: e.target.value } : undefined })} />
      </label>

      {hasEarlierVisit && (
        <fieldset>
          <legend>{t(J.handoffShownQ)}</legend>
          <div className="chips">
            {SHOWN.map(s => (
              <button key={s} type="button" className={`chip ${v.handoffShown === s ? 'on' : ''}`} aria-pressed={v.handoffShown === s} onClick={() => setV({ ...v, handoffShown: v.handoffShown === s ? undefined : s })}>
                {t(J.handoffShownOpts[s])}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="row sticky-actions">
        <button className="btn primary" onClick={() => save(false)}>
          {t(J.save)}
        </button>
        <button className="btn" onClick={() => save(true)}>
          {t(J.saveDraft)}
        </button>
        <button className="btn" onClick={() => history.back()}>
          {t(J.cancel)}
        </button>
      </div>
    </section>
  );
}

const DOSE_FIELDS: [keyof StructuredDose, keyof typeof J, number][] = [
  ['sets', 'sets', 20],
  ['reps', 'reps', 200],
  ['holdSeconds', 'hold', 600],
  ['minutes', 'minutes', 300],
  ['timesPerDay', 'timesPerDay', 10],
  ['daysPerWeek', 'daysPerWeek', 7],
  ['painCeiling', 'painCeiling', 10],
];

function PrescriptionForm({ p, onChange, onRemove }: { p: Prescription; onChange: (c: Partial<Prescription>) => void; onRemove: () => void }) {
  const { t, lang } = useJournal();
  const setDose = (k: keyof StructuredDose, raw: string) => {
    const n = raw === '' ? undefined : Math.max(0, Math.round(Number(raw)));
    onChange({ dose: { ...p.dose, [k]: Number.isFinite(n) ? n : undefined } });
  };
  return (
    <div className="prescription-form">
      <div className="row space">
        {p.customExercise ? (
          <input
            className="grow"
            value={p.customExercise.name.text}
            placeholder={t(J.customName)}
            onChange={e => onChange({ customExercise: { ...p.customExercise, name: text(e.target.value, lang) } })}
          />
        ) : (
          <strong>{exerciseName(p, t)}</strong>
        )}
        <button className="link-btn" onClick={onRemove}>
          {t(J.remove)}
        </button>
      </div>
      {p.customExercise && (
        <textarea
          rows={2}
          placeholder={t(J.customDesc)}
          value={p.customExercise.description?.text ?? ''}
          onChange={e => onChange({ customExercise: { ...p.customExercise!, description: e.target.value ? text(e.target.value, lang) : undefined } })}
        />
      )}
      <p className="muted small">
        {t(J.doseTitle)} — {t(J.doseNoneHint)}
      </p>
      <div className="dose-grid">
        {DOSE_FIELDS.map(([k, label, max]) => (
          <label key={k} className="field">
            <span>{t(J[label] as { zh: string; en: string; ja: string })}</span>
            <input type="number" inputMode="numeric" min={0} max={max} value={(p.dose[k] as number | undefined) ?? ''} onChange={e => setDose(k, e.target.value)} />
          </label>
        ))}
      </div>
      <label className="field">
        <span>{t(J.doseFree)}</span>
        <input value={p.dose.freeText?.text ?? ''} onChange={e => onChange({ dose: { ...p.dose, freeText: e.target.value ? text(e.target.value, lang) : undefined } })} />
      </label>
      <label className="field">
        <span>{t(J.doctorWords)}</span>
        <input value={p.doctorWords?.text ?? ''} onChange={e => onChange({ doctorWords: e.target.value ? text(e.target.value, lang) : undefined })} />
      </label>
      <div className="field">
        <span>{t(J.side)}</span>
        <div className="chips">
          {(['left', 'right', 'both'] as const).map(s => (
            <button key={s} type="button" className={`chip ${p.side === s ? 'on' : ''}`} aria-pressed={p.side === s} onClick={() => onChange({ side: p.side === s ? undefined : s })}>
              {t(J.sides[s])}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** 与问题部位相关的动作（部位直接关联 + 候选肌肉的动作），保持库中顺序 */
function relatedExercises(regionIds: string[]): string[] {
  const ids = new Set<string>();
  for (const r of regionIds) {
    const region = REGION_MAP[r];
    if (!region) continue;
    region.exercises?.forEach(e => ids.add(e));
    region.muscles.forEach(m => MUSCLE_MAP[m.muscle]?.exercises.forEach(e => ids.add(e)));
  }
  return EXERCISES.filter(e => ids.has(e.id)).map(e => e.id);
}

function ExercisePicker({ condition, onPick, onCancel }: { condition: Condition; onPick: (p: { exerciseId?: string; custom?: string }) => void; onCancel: () => void }) {
  const { t } = useJournal();
  const related = useMemo(() => relatedExercises(condition.regionIds), [condition.regionIds]);
  const [q, setQ] = useState('');
  const [all, setAll] = useState(related.length === 0);
  const query = q.trim().toLowerCase();
  // 搜索时同时匹配三种语言的名称，方便用医生说的语言找
  const list = (query ? EXERCISES.map(e => e.id) : all ? EXERCISES.map(e => e.id) : related).filter(
    id => !query || Object.values(EXERCISE_MAP[id].name).some(n => n.toLowerCase().includes(query))
  );
  return (
    <div className="picker">
      <input autoFocus value={q} placeholder={t(J.pickSearch)} onChange={e => setQ(e.target.value)} />
      {!query && related.length > 0 && (
        <div className="chips">
          <button type="button" className={`chip ${!all ? 'on' : ''}`} onClick={() => setAll(false)}>
            {t(J.pickRelated)}
          </button>
          <button type="button" className={`chip ${all ? 'on' : ''}`} onClick={() => setAll(true)}>
            {t(J.pickAll)}
          </button>
        </div>
      )}
      <ul className="picker-list">
        {list.map(id => (
          <li key={id}>
            <button type="button" onClick={() => onPick({ exerciseId: id })}>
              {t(EXERCISE_MAP[id].name)}
            </button>
          </li>
        ))}
      </ul>
      <div className="row">
        <button className="btn" onClick={() => onPick({ custom: q.trim() })}>
          {t(J.pickCustom)}
        </button>
        <button className="btn" onClick={onCancel}>
          {t(J.cancel)}
        </button>
      </div>
    </div>
  );
}
