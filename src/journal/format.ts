// 显示用格式化：剂量、动作名、医生、指示摘要。t 为某一语言的取词函数（交接单可与界面语言不同）。
import { EXERCISE_MAP } from '../data/exercises';
import { UI } from '../data/ui';
import type { L } from '../data/types';
import { JOURNAL_UI as J, fmt } from './ui';
import { findItem } from './logic';
import type { Conflict, JournalData, Prescription, Question, Restriction, StructuredDose, Visit } from './types';

export type T = (x: L) => string;

export function hasDose(d: StructuredDose): boolean {
  return [d.sets, d.reps, d.holdSeconds, d.minutes, d.timesPerDay, d.daysPerWeek, d.painCeiling].some(v => typeof v === 'number') || !!d.freeText?.text.trim();
}

export function formatDose(d: StructuredDose, t: T): string {
  const parts: string[] = [];
  if (d.sets && d.reps) parts.push(fmt(t(J.fmtSetsReps), { sets: d.sets, reps: d.reps }));
  else if (d.reps) parts.push(fmt(t(J.fmtReps), { n: d.reps }));
  else if (d.sets) parts.push(fmt(t(J.fmtSets), { n: d.sets }));
  if (d.holdSeconds) parts.push(fmt(t(J.fmtHold), { n: d.holdSeconds }));
  if (d.minutes) parts.push(fmt(t(J.fmtMinutes), { n: d.minutes }));
  if (d.timesPerDay) parts.push(fmt(t(J.fmtPerDay), { n: d.timesPerDay }));
  if (d.daysPerWeek) parts.push(fmt(t(J.fmtPerWeek), { n: d.daysPerWeek }));
  if (typeof d.painCeiling === 'number') parts.push(fmt(t(J.fmtPain), { n: d.painCeiling }));
  if (d.freeText?.text.trim()) parts.push(d.freeText.text.trim());
  return parts.length ? parts.join(t(J.sep)) : t(J.doseUnspecified);
}

export function exerciseName(p: Prescription, t: T): string {
  if (p.exerciseId) {
    const ex = EXERCISE_MAP[p.exerciseId];
    return ex ? t(ex.name) : fmt(t(J.retiredExercise), { id: p.exerciseId });
  }
  return p.customExercise?.name.text || '—';
}

export function clinicianLabel(v: Visit, t: T): string {
  const role = v.clinician.role ? t(J.roles[v.clinician.role]) : '';
  const name = v.clinician.name?.trim() ?? '';
  return [name, role].filter(Boolean).join(' ') || t(J.aClinician);
}

export const restrictionText = (r: Restriction) => r.text.text;

/** 指示的一行摘要（用于冲突、复诊问题） */
export function itemSummary(kind: 'prescription' | 'restriction', item: Prescription | Restriction, t: T): string {
  if (kind === 'restriction') return restrictionText(item as Restriction);
  const p = item as Prescription;
  return fmt(t(J.fmtWithDose), { name: exerciseName(p, t), dose: formatDose(p.dose, t) });
}

/** 冲突自动生成的复诊问题文本 */
export function conflictQuestion(data: JournalData, c: Conflict, t: T): string {
  const side = (r: Conflict['a']) => {
    const f = findItem(data, r);
    return f ? `${clinicianLabel(f.visit, t)} ${f.visit.date}${t(UI.colon)}${itemSummary(r.kind, f.item, t)}` : '—';
  };
  return fmt(t(J.qConflict), { a: side(c.a), b: side(c.b) });
}

/**
 * 复诊问题的显示文本：自动生成的问题（冲突 / 没提到）按当前输出语言重新生成，
 * 不当作“患者原文”；找不到来源时退回保存时的文字。用户自己写的问题返回 null（由调用方按原文处理）。
 */
export function generatedQuestionText(data: JournalData, q: Question, t: T): string | null {
  if (q.origin === 'conflict') {
    const c = data.conflicts.find(x => x.id === q.sourceId);
    return c ? conflictQuestion(data, c, t) : q.text.text;
  }
  if (q.origin === 'notMentioned') {
    for (const v of data.visits)
      for (const kind of ['prescription', 'restriction'] as const) {
        const item = (kind === 'prescription' ? v.prescriptions : v.restrictions).find(i => i.id === q.sourceId);
        if (item) return fmt(t(J.qNotMentioned), { date: v.date, who: clinicianLabel(v, t), item: itemSummary(kind, item, t) });
      }
    return q.text.text;
  }
  return null;
}
