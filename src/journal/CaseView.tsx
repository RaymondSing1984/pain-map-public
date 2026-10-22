// 档案：就诊时间线（被取代 / 停止的指示灰显）、标记矛盾、待澄清的矛盾（只并排展示、不判断）、复诊问题清单。
import { useState } from 'react';
import { UI } from '../data/ui';
import { routeHash, navigate } from '../route';
import { useJournal } from './JournalApp';
import { DetailSnapshots } from './DetailImport';
import { JOURNAL_UI as J, fmt } from './ui';
import { activePrescriptions, activeRestrictions, alive, findItem, liveConflicts, newBase, restrictionActive, text, visitsOf } from './logic';
import { clinicianLabel, conflictQuestion, formatDose, exerciseName, generatedQuestionText, itemSummary } from './format';
import type { Condition, Conflict, ItemRef, ItemStatus, Question, Restriction, Visit } from './types';

export function CaseView({ condition }: { condition: Condition }) {
  const { data, today, t, lang, now, put } = useJournal();
  const visits = visitsOf(data, condition.id).slice().reverse();
  const conflicts = liveConflicts(data, condition.id, today);
  const questions = alive(data.questions).filter(q => (!q.conditionId || q.conditionId === condition.id) && !q.answeredAt);
  const [marking, setMarking] = useState<ItemRef | null>(null);
  const [newQ, setNewQ] = useState('');

  const statusText = (s: ItemStatus) =>
    s.kind === 'stopped' ? fmt(t(J.statusStopped), { date: s.at }) : s.kind === 'superseded' ? fmt(t(J.statusSuperseded), { date: s.at }) : '';

  const finishMark = async (other: ItemRef) => {
    if (!marking) return;
    const at = now();
    const c: Conflict = { ...newBase(at), conditionId: condition.id, a: marking, b: other, origin: 'user' };
    await put('conflicts', [c]);
    const q: Question = { ...newBase(at), conditionId: condition.id, origin: 'conflict', sourceId: c.id, text: text(conflictQuestion(data, c, t), lang) };
    await put('questions', [q]);
    setMarking(null);
  };

  // 可以与正在标记的指示配对的其他有效指示
  const candidates: (ItemRef & { label: string })[] = marking
    ? [
        ...activePrescriptions(data, condition.id).map(e => ({ visitId: e.visit.id, itemId: e.item.id, kind: 'prescription' as const, label: itemSummary('prescription', e.item, t), visit: e.visit })),
        ...activeRestrictions(data, condition.id, today).map(e => ({ visitId: e.visit.id, itemId: e.item.id, kind: 'restriction' as const, label: itemSummary('restriction', e.item, t), visit: e.visit })),
      ]
        .filter(c => c.itemId !== marking.itemId)
        .map(c => ({ ...c, label: `${c.label} — ${fmt(t(J.fromVisit), { who: clinicianLabel(c.visit, t), date: c.visit.date })}` }))
    : [];

  const addQuestion = async () => {
    if (!newQ.trim()) return;
    await put('questions', [{ ...newBase(now()), conditionId: condition.id, origin: 'user', text: text(newQ.trim(), lang) }]);
    setNewQ('');
  };

  const deleteVisit = async (v: Visit) => {
    if (!window.confirm(t(J.deleteVisitConfirm))) return;
    await put('visits', [{ ...v, deletedAt: now(), updatedAt: now() }]);
  };

  const markButton = (ref: ItemRef) => (
    <button className="link-btn" onClick={() => setMarking(ref)}>
      {t(J.markConflict)}
    </button>
  );

  return (
    <div className="case-view">
      <h2>{condition.title.text}</h2>
      <DetailSnapshots condition={condition} />
      <div className="row">
        <a className="btn primary" href={routeHash('journal', 'visit', 'new')}>
          + {t(J.newVisit)}
        </a>
      </div>

      {marking && (
        <section className="card marking">
          <p>{fmt(t(J.markConflictPick), { item: (() => { const f = findItem(data, marking); return f ? itemSummary(marking.kind, f.item, t) : ''; })() })}</p>
          <ul className="picker-list">
            {candidates.map(c => (
              <li key={c.itemId}>
                <button type="button" onClick={() => finishMark({ visitId: c.visitId, itemId: c.itemId, kind: c.kind })}>
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
          <button className="btn" onClick={() => setMarking(null)}>
            {t(J.cancel)}
          </button>
        </section>
      )}

      {conflicts.length > 0 && (
        <section className="card conflicts">
          <h3>{t(J.conflictsTitle)}</h3>
          <p className="muted small">{t(J.conflictsHint)}</p>
          {conflicts.map(c => (
            <ConflictCard key={c.id} conflict={c} />
          ))}
        </section>
      )}

      <section className="card">
        <h3>{t(J.questionsTitle)}</h3>
        <ul className="questions">
          {questions.map(q => (
            <li key={q.id} className="row space">
              <span>{generatedQuestionText(data, q, t) ?? q.text.text}</span>
              <button className="link-btn" onClick={() => put('questions', [{ ...q, answeredAt: now(), updatedAt: now() }])}>
                {t(J.markAsked)}
              </button>
            </li>
          ))}
        </ul>
        <div className="row">
          <input className="grow" value={newQ} placeholder={t(J.questionPh)} onChange={e => setNewQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && addQuestion()} />
          <button className="btn" onClick={addQuestion} disabled={!newQ.trim()}>
            {t(J.addQuestion)}
          </button>
        </div>
      </section>

      <h3>{t(J.timeline)}</h3>
      {condition.safetyClearedAt && <p className="muted small">{fmt(t(J.safetyClearedNote), { date: condition.safetyClearedAt.slice(0, 10) })}</p>}
      {visits.length === 0 && <p className="muted">{t(J.noVisits)}</p>}
      <ol className="timeline">
        {visits.map(v => (
          <li key={v.id} className="card visit-card">
            <div className="row space">
              <strong>
                {v.date} · {clinicianLabel(v, t)}
                {v.clinician.facility && <span className="muted small"> · {v.clinician.facility}</span>}
              </strong>
              <span className="row">
                {v.draft && <span className="tag">{t(J.draftTag)}</span>}
                <button className="link-btn" onClick={() => navigate('journal', 'visit', v.id)}>
                  {t(J.edit)}
                </button>
              </span>
            </div>
            {v.diagnoses.map((d, i) => (
              <p key={i}>
                <span className="muted small">{t(J.diagnosisLabel)}{t(UI.colon)}</span>
                {d.text.text}
              </p>
            ))}
            {v.prescriptions.length > 0 && (
              <>
                <h4>{t(J.prescriptionsLabel)}</h4>
                <ul>
                  {v.prescriptions.map(p => (
                    <li key={p.id} className={p.status.kind !== 'active' ? 'inactive' : ''}>
                      {exerciseName(p, t)} — {formatDose(p.dose, t)}
                      {p.doctorWords && <span className="muted small"> “{p.doctorWords.text}”</span>}
                      {p.status.kind !== 'active' ? <span className="muted small"> · {statusText(p.status)}</span> : <> · {markButton({ visitId: v.id, itemId: p.id, kind: 'prescription' })}</>}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {v.restrictions.length > 0 && (
              <>
                <h4>{t(J.restrictionsLabel)}</h4>
                <ul>
                  {v.restrictions.map((r: Restriction) => {
                    const live = restrictionActive(r, today);
                    return (
                      <li key={r.id} className={live ? '' : 'inactive'}>
                        {r.text.text}
                        {r.until && <span className="muted small"> · {fmt(t(J.untilLabel), { date: r.until })}</span>}
                        {live ? (
                          <> · {markButton({ visitId: v.id, itemId: r.id, kind: 'restriction' })}</>
                        ) : (
                          <span className="muted small"> · {r.status.kind === 'active' ? t(J.statusExpired) : statusText(r.status)}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
            {v.otherAdvice && (
              <p>
                <span className="muted small">{t(J.otherAdviceLabel)}{t(UI.colon)}</span>
                {v.otherAdvice.text}
              </p>
            )}
            {v.nextVisit?.date && (
              <p className="muted small">
                {t(J.nextVisitLabel)}
                {t(UI.colon)}
                {v.nextVisit.date}
              </p>
            )}
            <button className="link-btn danger" onClick={() => deleteVisit(v)}>
              {t(J.deleteVisit)}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ConflictCard({ conflict: c }: { conflict: Conflict }) {
  const { data, t, lang, now, put } = useJournal();
  const [choice, setChoice] = useState<'a' | 'b' | 'pauseBoth' | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [note, setNote] = useState('');
  const [reopen, setReopen] = useState(false);
  const side = (r: ItemRef) => {
    const f = findItem(data, r);
    return f ? (
      <div className="conflict-side">
        <span className="muted small">{fmt(t(J.fromVisit), { who: clinicianLabel(f.visit, t), date: f.visit.date })}</span>
        <div>{itemSummary(r.kind, f.item, t)}</div>
      </div>
    ) : null;
  };
  const record = async () => {
    if (!choice) return;
    await put('conflicts', [
      { ...c, updatedAt: now(), resolution: { chosen: choice, confirmedByClinician: confirmed, note: note.trim() ? text(note.trim(), lang) : undefined, decidedAt: now() } },
    ]);
    setReopen(false);
  };
  const choiceLabel = (ch: 'a' | 'b' | 'pauseBoth') => {
    if (ch === 'pauseBoth') return t(J.pauseBoth);
    const f = findItem(data, ch === 'a' ? c.a : c.b);
    return f ? clinicianLabel(f.visit, t) + ' ' + f.visit.date : '';
  };

  return (
    <div className="conflict">
      {c.origin === 'sameExercise' && <p className="small muted">{t(J.conflictSameExercise)}</p>}
      <div className="conflict-pair">
        {side(c.a)}
        <span aria-hidden>↔</span>
        {side(c.b)}
      </div>
      {c.resolution && !reopen ? (
        <p className="small">
          {fmt(t(J.resolvedAs), { choice: choiceLabel(c.resolution.chosen), confirmed: t(c.resolution.confirmedByClinician ? J.confirmedYes : J.confirmedNo) })}
          {c.resolution.note && ` — ${c.resolution.note.text}`}{' '}
          <button className="link-btn" onClick={() => setReopen(true)}>
            {t(J.reopen)}
          </button>
        </p>
      ) : (
        <>
          <div className="chips">
            {(['a', 'b', 'pauseBoth'] as const).map(ch => (
              <button key={ch} type="button" className={`chip ${choice === ch ? 'on' : ''}`} onClick={() => setChoice(ch)}>
                {ch === 'pauseBoth' ? t(J.pauseBoth) : `${t(J.choose)}${t(UI.colon)}${choiceLabel(ch)}`}
              </button>
            ))}
          </div>
          <label className="check-row">
            <input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} />
            <span>{t(J.confirmedByClinician)}</span>
          </label>
          <input value={note} placeholder={t(J.resolutionNote)} onChange={e => setNote(e.target.value)} />
          <button className="btn" disabled={!choice} onClick={record}>
            {t(J.resolve)}
          </button>
        </>
      )}
    </div>
  );
}
