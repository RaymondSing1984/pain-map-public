// “我的康复”核心规则：全部为纯函数，界面只调用这里，不自行拼装规则（设计文档 5.1）。
// 优先级：停止 / 就医条件 > 当前有效的医生指示 > 待澄清的冲突（默认暂停）> 库通用内容。
// 系统不生成、不修改、不裁决方案：只记录用户转录的医生指示，并把矛盾摆出来。

import { RED_FLAG_MAP } from '../data/redFlags';
import { gatesGeneralInfo } from '../flagState';
import type {
  Base,
  Condition,
  Conflict,
  DailyLog,
  DailyLogItem,
  ISODateTime,
  ItemRef,
  JournalData,
  LocalDate,
  Meta,
  Prescription,
  PreviousItemReview,
  Question,
  Restriction,
  UserText,
  Visit,
  WeeklyRecheck,
} from './types';

// ===================== 日期 =====================

const pad = (n: number) => String(n).padStart(2, '0');

/** 本地日历日（不用 toISOString，避免时区把日期推到前一天 / 后一天） */
export function localDate(d: Date = new Date()): LocalDate {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function parseLocal(date: LocalDate): Date {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function addDays(date: LocalDate, n: number): LocalDate {
  const d = parseLocal(date);
  d.setUTCDate(d.getUTCDate() + n);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

export function daysBetween(from: LocalDate, to: LocalDate): number {
  return Math.round((parseLocal(to).getTime() - parseLocal(from).getTime()) / 86400000);
}

/** 所在周的周一 */
export function weekStart(date: LocalDate): LocalDate {
  const dow = parseLocal(date).getUTCDay(); // 0=周日
  return addDays(date, -((dow + 6) % 7));
}

export const isLocalDate = (s: unknown): s is LocalDate => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(parseLocal(s).getTime());

// ===================== 记录工具 =====================

export function newBase(now: ISODateTime, id: string = crypto.randomUUID()): Base {
  return { id, createdAt: now, updatedAt: now };
}

const last = <T>(xs: T[]): T | undefined => xs[xs.length - 1];

export const alive = <T extends { deletedAt?: string }>(xs: T[]): T[] => xs.filter(x => !x.deletedAt);

export const text = (s: string, writtenIn?: UserText['writtenIn']): UserText => (writtenIn ? { text: s, writtenIn } : { text: s });

/** 试用版界面只支持一个问题：取第一个未删除的 */
export function currentCondition(data: JournalData): Condition | undefined {
  return alive(data.conditions).sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0];
}

/** 某问题的就诊，按日期（同日按录入时间）升序 */
export function visitsOf(data: JournalData, conditionId: string): Visit[] {
  return alive(data.visits)
    .filter(v => v.conditionIds.includes(conditionId))
    .sort((a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt));
}

export interface PrescriptionEntry {
  visit: Visit;
  item: Prescription;
}
export interface RestrictionEntry {
  visit: Visit;
  item: Restriction;
}

export function restrictionActive(r: Restriction, today: LocalDate): boolean {
  return r.status.kind === 'active' && (!r.until || r.until >= today);
}

export function activePrescriptions(data: JournalData, conditionId: string): PrescriptionEntry[] {
  return visitsOf(data, conditionId).flatMap(visit => visit.prescriptions.filter(p => p.status.kind === 'active').map(item => ({ visit, item })));
}

export function activeRestrictions(data: JournalData, conditionId: string, today: LocalDate): RestrictionEntry[] {
  return visitsOf(data, conditionId).flatMap(visit => visit.restrictions.filter(r => restrictionActive(r, today)).map(item => ({ visit, item })));
}

export function findItem(data: JournalData, ref: ItemRef): { visit: Visit; item: Prescription | Restriction } | undefined {
  const visit = data.visits.find(v => v.id === ref.visitId);
  if (!visit) return undefined;
  const list: (Prescription | Restriction)[] = ref.kind === 'prescription' ? visit.prescriptions : visit.restrictions;
  const item = list.find(i => i.id === ref.itemId);
  return item ? { visit, item } : undefined;
}

const sameRef = (a: ItemRef, b: ItemRef) => a.visitId === b.visitId && a.itemId === b.itemId && a.kind === b.kind;

// ===================== 安全层 =====================

export type SafetyState =
  | { kind: 'none' }
  /** 每周复查勾选了急救 / 当天就医项：方案整体暂停，“今日”只显示警报 */
  | { kind: 'gated'; recheck: WeeklyRecheck; level: 'emergency' | 'sameDay' }
  /** 勾选了“尽快就医”项：显示横幅，不暂停 */
  | { kind: 'urgent'; recheck: WeeklyRecheck };

/**
 * 最近一次复查的勾选结果是否仍然有效：之后记录了新就诊，或用户确认“已就医，医生允许继续”，即解除。
 * 用录入时间比较（同一天先复查、后就诊也能解除）；补录的、就诊日期早于复查日的旧就诊不算。
 */
export function safetyState(data: JournalData, condition: Condition): SafetyState {
  const latest = last(
    alive(data.rechecks)
      .filter(r => r.conditionId === condition.id)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
  );
  if (!latest || latest.checkedFlagIds.length === 0) return { kind: 'none' };
  const lastVisit = last(visitsOf(data, condition.id).filter(v => v.date >= latest.date).map(v => v.createdAt).sort());
  const clearedAt = last([condition.safetyClearedAt, lastVisit].filter((x): x is string => !!x).sort());
  if (clearedAt && clearedAt > latest.createdAt) return { kind: 'none' };
  const ids = latest.checkedFlagIds.filter(id => RED_FLAG_MAP[id]);
  if (gatesGeneralInfo(ids)) {
    const level = ids.some(id => RED_FLAG_MAP[id].level === 'emergency') ? 'emergency' : 'sameDay';
    return { kind: 'gated', recheck: latest, level };
  }
  return ids.length ? { kind: 'urgent', recheck: latest } : { kind: 'none' };
}

export const RECHECK_INTERVAL_DAYS = 7;

/** 距上次复查满 7 天（或从未复查）即到期 */
export function recheckDue(data: JournalData, conditionId: string, today: LocalDate): boolean {
  const lastDate = last(alive(data.rechecks).filter(r => r.conditionId === conditionId).map(r => r.date).sort());
  return !lastDate || daysBetween(lastDate, today) >= RECHECK_INTERVAL_DAYS;
}

// ===================== 冲突 =====================

export function openConflicts(data: JournalData, conditionId: string): Conflict[] {
  return alive(data.conflicts).filter(c => c.conditionId === conditionId && !c.resolution);
}

/** 只有处方会因冲突暂停；限制从不因冲突被暂停（宁严勿松） */
export function pausedByConflicts(conflicts: Conflict[]): Set<string> {
  const paused = new Set<string>();
  const pause = (r: ItemRef) => r.kind === 'prescription' && paused.add(r.itemId);
  for (const c of alive(conflicts)) {
    const chosen = c.resolution?.chosen;
    if (!chosen || chosen === 'pauseBoth') {
      pause(c.a);
      pause(c.b);
    } else pause(chosen === 'a' ? c.b : c.a);
  }
  return paused;
}

/** 冲突两端都还有效时才算数；一端已停 / 被取代，冲突自然失效 */
export function liveConflicts(data: JournalData, conditionId: string, today: LocalDate): Conflict[] {
  const isLive = (r: ItemRef) => {
    const found = findItem(data, r);
    if (!found || found.visit.deletedAt) return false;
    return r.kind === 'prescription' ? found.item.status.kind === 'active' : restrictionActive(found.item as Restriction, today);
  };
  return alive(data.conflicts).filter(c => c.conditionId === conditionId && isLive(c.a) && isLive(c.b));
}

/**
 * 兜底检测：同一问题下同一动作同时有两条有效处方。
 * 正常走逐条确认不会出现，只在用户跳过确认、后来又补录时出现。返回尚未登记的新冲突。
 */
export function sameExerciseConflicts(data: JournalData, conditionId: string, now: ISODateTime, makeId?: () => string): Conflict[] {
  const entries = activePrescriptions(data, conditionId).filter(e => e.item.exerciseId);
  const existing = alive(data.conflicts);
  const out: Conflict[] = [];
  for (let i = 0; i < entries.length; i++)
    for (let j = i + 1; j < entries.length; j++) {
      const [x, y] = [entries[i], entries[j]];
      if (x.item.exerciseId !== y.item.exerciseId) continue;
      const a: ItemRef = { visitId: x.visit.id, itemId: x.item.id, kind: 'prescription' };
      const b: ItemRef = { visitId: y.visit.id, itemId: y.item.id, kind: 'prescription' };
      const known = [...existing, ...out].some(c => (sameRef(c.a, a) && sameRef(c.b, b)) || (sameRef(c.a, b) && sameRef(c.b, a)));
      if (!known) out.push({ ...newBase(now, makeId?.()), conditionId, a, b, origin: 'sameExercise' });
    }
  return out;
}

// ===================== 今日 =====================

export interface TodayItem extends PrescriptionEntry {
  /** 暂停原因：safety = 复查触发整体暂停；conflict = 待澄清 */
  paused?: 'safety' | 'conflict';
}

export interface TodayView {
  safety: SafetyState;
  restrictions: RestrictionEntry[];
  items: TodayItem[];
  conflicts: Conflict[];
  drafts: Visit[];
  recheckDue: boolean;
}

export function resolveToday(data: JournalData, condition: Condition, today: LocalDate): TodayView {
  const safety = safetyState(data, condition);
  const conflicts = liveConflicts(data, condition.id, today);
  const paused = pausedByConflicts(conflicts);
  const items: TodayItem[] = activePrescriptions(data, condition.id).map(e => ({
    ...e,
    paused: safety.kind === 'gated' ? 'safety' : paused.has(e.item.id) ? 'conflict' : undefined,
  }));
  return {
    safety,
    restrictions: activeRestrictions(data, condition.id, today),
    items,
    conflicts: conflicts.filter(c => !c.resolution),
    drafts: visitsOf(data, condition.id).filter(v => v.draft),
    recheckDue: recheckDue(data, condition.id, today),
  };
}

// ===================== 就诊保存 =====================

export interface VisitSaveResult {
  /** 需要写回的就诊（新就诊 + 状态被改动的旧就诊） */
  visits: Visit[];
  questions: Question[];
  conflicts: Conflict[];
}

/**
 * 保存一次就诊：按逐条确认的结果更新旧指示状态，“这次医生没提到”的生成复诊问题，
 * 并做同一动作两条有效处方的兜底检测。questionText 由界面按当前语言生成。
 */
export function saveVisit(
  data: JournalData,
  visit: Visit,
  now: ISODateTime,
  questionText: (r: PreviousItemReview, found: { visit: Visit; item: Prescription | Restriction }) => UserText,
  makeId?: () => string
): VisitSaveResult {
  const changed = new Map<string, Visit>();
  const getVisit = (id: string) => changed.get(id) ?? structuredClone(data.visits.find(v => v.id === id));
  const questions: Question[] = [];
  const existingQ = alive(data.questions);
  const conditionId = visit.conditionIds[0];

  for (const r of visit.reviewOfPrevious ?? []) {
    if (r.visitId === visit.id) continue;
    const old = getVisit(r.visitId);
    if (!old) continue;
    const list: (Prescription | Restriction)[] = r.kind === 'prescription' ? old.prescriptions : old.restrictions;
    const item = list.find(i => i.id === r.itemId);
    if (!item || item.status.kind !== 'active') continue;
    if (r.decision === 'stop') item.status = { kind: 'stopped', byVisitId: visit.id, at: visit.date };
    else if (r.decision === 'modify' && r.replacedBy) item.status = { kind: 'superseded', byVisitId: visit.id, byItemId: r.replacedBy, at: visit.date };
    else if (r.decision === 'notMentioned') {
      const dup = [...existingQ, ...questions].some(q => q.sourceId === item.id && !q.answeredAt);
      if (!dup) questions.push({ ...newBase(now, makeId?.()), conditionId, origin: 'notMentioned', sourceId: item.id, text: questionText(r, { visit: old, item }) });
      continue;
    } else continue;
    old.updatedAt = now;
    changed.set(old.id, old);
  }

  const saved: Visit = { ...visit, updatedAt: now };
  const visits = [saved, ...changed.values()];
  const next: JournalData = { ...data, visits: [...data.visits.filter(v => !visits.some(x => x.id === v.id)), ...visits] };
  const conflicts = conditionId ? sameExerciseConflicts(next, conditionId, now, makeId) : [];
  return { visits, questions, conflicts };
}

/** 新就诊需要逐条确认的旧指示：之前就诊中仍有效的处方与限制 */
export function itemsToReview(data: JournalData, conditionId: string, today: LocalDate, excludeVisitId?: string) {
  const notThis = <T extends { visit: Visit }>(e: T) => e.visit.id !== excludeVisitId;
  return {
    prescriptions: activePrescriptions(data, conditionId).filter(notThis),
    restrictions: activeRestrictions(data, conditionId, today).filter(notThis),
  };
}

// ===================== 每日记录 =====================

export function logOf(data: JournalData, conditionId: string, date: LocalDate): DailyLog | undefined {
  return alive(data.dailyLogs).find(l => l.conditionId === conditionId && l.date === date);
}

export type ItemDayStatus = 'done' | 'partial' | 'skipped' | 'none';

export function itemDayStatus(p: Prescription, item: DailyLogItem | undefined): ItemDayStatus {
  if (!item) return 'none';
  if (item.timesDone > 0) return item.timesDone >= (p.dose.timesPerDay ?? 1) ? 'done' : 'partial';
  return item.skipped ? 'skipped' : 'none';
}

/** 更新当天记录中的某个动作；没有当天记录时新建 */
export function updateLogItem(
  log: DailyLog | undefined,
  base: { conditionId: string; date: LocalDate; now: ISODateTime; id?: string },
  prescriptionId: string,
  change: (item: DailyLogItem) => DailyLogItem
): DailyLog {
  const current: DailyLog = log ? structuredClone(log) : { ...newBase(base.now, base.id), conditionId: base.conditionId, date: base.date, items: [] };
  const idx = current.items.findIndex(i => i.prescriptionId === prescriptionId);
  const before = idx >= 0 ? current.items[idx] : { prescriptionId, timesDone: 0 };
  const after = change(before);
  if (idx >= 0) current.items[idx] = after;
  else current.items.push(after);
  current.updatedAt = base.now;
  return current;
}

/** 昨天有练习、还没回答“今天感觉怎样”时返回昨天的记录 */
export function pendingNextDay(data: JournalData, conditionId: string, today: LocalDate): DailyLog | undefined {
  const y = logOf(data, conditionId, addDays(today, -1));
  return y && !y.nextDayResponse && y.items.some(i => i.timesDone > 0) ? y : undefined;
}

/**
 * 连续几次“次日更差”后提醒：产品约定（2026-10-23），没有来源给出次数，界面写明这一点。
 * 只提示、不暂停、不调整方案（设计文档 5.3）。
 */
export const NEXT_DAY_WORSE_STREAK = 2;

/** 按日期排列的已回答记录中，连续回答“更差”的段落（“更好 / 差不多”打断；没回答的日子不打断） */
export function nextDayWorseStreaks(data: JournalData, conditionId: string): DailyLog[][] {
  const answered = alive(data.dailyLogs)
    .filter(l => l.conditionId === conditionId && l.nextDayResponse)
    .sort((a, b) => a.date.localeCompare(b.date));
  const runs: DailyLog[][] = [];
  let run: DailyLog[] = [];
  for (const l of answered) {
    if (l.nextDayResponse === 'worse') run.push(l);
    else run = [];
    if (run.length === 1) runs.push(run);
  }
  return runs.filter(r => r.length >= NEXT_DAY_WORSE_STREAK);
}

/**
 * 今日页的趋势提醒：最近的回答构成连续“更差”时返回这一段的练习日期。
 * 之后回答“更好 / 差不多”，或在最后一次回答“更差”之后记录了新就诊，提醒消失。
 */
export function nextDayWorseTrend(data: JournalData, conditionId: string): LocalDate[] | undefined {
  const answered = alive(data.dailyLogs).filter(l => l.conditionId === conditionId && l.nextDayResponse);
  const latest = last(answered.sort((a, b) => a.date.localeCompare(b.date)));
  const run = last(nextDayWorseStreaks(data, conditionId));
  if (!run || !latest || last(run) !== latest) return undefined;
  const answeredAt = latest.updatedAt;
  if (visitsOf(data, conditionId).some(v => v.date >= latest.date && v.createdAt > answeredAt)) return undefined;
  return run.map(l => l.date);
}

// ===================== 交接单 =====================

export interface WeekAdherence {
  weekStart: LocalDate;
  planned: number;
  done: number;
  partial: number;
}
export interface WeekPain {
  weekStart: LocalDate;
  min?: number;
  max?: number;
  mean?: number;
  n: number;
}

export interface HandoffData {
  range: { from: LocalDate; to: LocalDate };
  visits: Visit[];
  prescriptions: PrescriptionEntry[];
  restrictions: RestrictionEntry[];
  adherence: WeekAdherence[];
  pain: WeekPain[];
  discomfort: { entry: PrescriptionEntry; mild: number; stopped: number }[];
  /** 练习日期：用户第二天回答“更差”的那些天（只列出，不判断趋势、不调整方案） */
  nextDayWorse: LocalDate[];
  /** 连续回答“更差”达到提醒次数的段落（练习日期），只列与范围有交集的 */
  nextDayWorseStreaks: LocalDate[][];
  rechecks: WeeklyRecheck[];
  conflicts: Conflict[];
  questions: Question[];
  coverage: { daysLogged: number; daysInRange: number };
}

/** 默认范围：上次就诊至今；没有就诊时为最近 28 天 */
export function defaultHandoffRange(data: JournalData, conditionId: string, today: LocalDate): { from: LocalDate; to: LocalDate } {
  const lastVisit = last(visitsOf(data, conditionId));
  return { from: lastVisit && lastVisit.date <= today ? lastVisit.date : addDays(today, -27), to: today };
}

/** 处方在某天是否有效：开具日起，到停止 / 被取代那天（不含）为止 */
function activeOn(e: PrescriptionEntry, day: LocalDate): boolean {
  if (e.visit.date > day) return false;
  return e.item.status.kind === 'active' || e.item.status.at > day;
}

export function computeHandoff(data: JournalData, condition: Condition, range: { from: LocalDate; to: LocalDate }, today: LocalDate): HandoffData {
  const { from, to } = range;
  const visits = visitsOf(data, condition.id);
  const allPrescriptions: PrescriptionEntry[] = visits.flatMap(visit => visit.prescriptions.map(item => ({ visit, item })));
  const logs = alive(data.dailyLogs).filter(l => l.conditionId === condition.id && l.date >= from && l.date <= to);
  const logByDate = new Map(logs.map(l => [l.date, l]));

  const weeks: LocalDate[] = [];
  for (let w = weekStart(from); w <= to; w = addDays(w, 7)) weeks.push(w);

  const adherence = weeks.map(ws => {
    const days = [0, 1, 2, 3, 4, 5, 6].map(i => addDays(ws, i)).filter(d => d >= from && d <= to);
    let planned = 0;
    let done = 0;
    let partial = 0;
    for (const e of allPrescriptions) {
      const activeDays = days.filter(d => activeOn(e, d));
      if (!activeDays.length) continue;
      planned += Math.min(activeDays.length, e.item.dose.daysPerWeek ?? activeDays.length);
      for (const d of activeDays) {
        const st = itemDayStatus(e.item, logByDate.get(d)?.items.find(i => i.prescriptionId === e.item.id));
        if (st === 'done') done++;
        else if (st === 'partial') partial++;
      }
    }
    return { weekStart: ws, planned, done, partial };
  });

  const pain = weeks.map(ws => {
    const vals = logs.filter(l => weekStart(l.date) === ws && typeof l.painNow === 'number').map(l => l.painNow as number);
    if (!vals.length) return { weekStart: ws, n: 0 };
    const mean = Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
    return { weekStart: ws, min: Math.min(...vals), max: Math.max(...vals), mean, n: vals.length };
  });

  const discomfort = allPrescriptions
    .map(entry => {
      const marks = logs.flatMap(l => l.items.filter(i => i.prescriptionId === entry.item.id && i.discomfort));
      return { entry, mild: marks.filter(m => m.discomfort?.level === 'mild').length, stopped: marks.filter(m => m.discomfort?.level === 'stopped').length };
    })
    .filter(d => d.mild + d.stopped > 0);

  return {
    range,
    visits,
    prescriptions: activePrescriptions(data, condition.id),
    restrictions: activeRestrictions(data, condition.id, today),
    adherence,
    pain,
    discomfort,
    nextDayWorse: logs.filter(l => l.nextDayResponse === 'worse').map(l => l.date).sort(),
    nextDayWorseStreaks: nextDayWorseStreaks(data, condition.id)
      .map(run => run.map(l => l.date))
      .filter(dates => dates[dates.length - 1] >= from && dates[0] <= to),
    rechecks: alive(data.rechecks).filter(r => r.conditionId === condition.id && r.date >= from && r.date <= to && r.checkedFlagIds.length > 0),
    conflicts: liveConflicts(data, condition.id, today),
    questions: alive(data.questions).filter(q => (!q.conditionId || q.conditionId === condition.id) && !q.answeredAt),
    coverage: { daysLogged: logs.length, daysInRange: daysBetween(from, to) + 1 },
  };
}

// ===================== 试用摘要 =====================

/**
 * 试用摘要：只含计数，不含任何健康内容（部位、诊断、动作、疼痛分数、自由文本都不出现）。
 * 由用户自己决定是否复制发送（设计文档 10.3）。
 */
export interface TrialSummary {
  daysSinceFirstUse: number;
  daysLogged: number;
  visits: number;
  handoffsGenerated: number;
  handoffShown: Record<'shown' | 'notShown' | 'notBrought' | 'noHandoff' | 'unanswered', number>;
  exports: number;
  daysSinceLastExport: number | null;
  conflictsOpen: number;
  conflictsResolved: number;
  visitsSavedAsDraft: number;
}

export function trialSummary(data: JournalData, meta: Meta, today: LocalDate): TrialSummary {
  const visits = alive(data.visits);
  const shown: TrialSummary['handoffShown'] = { shown: 0, notShown: 0, notBrought: 0, noHandoff: 0, unanswered: 0 };
  // 第一次就诊之前不可能有交接单，不计入“未回答”
  visits
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(1)
    .forEach(v => shown[v.handoffShown ?? 'unanswered']++);
  const conflicts = alive(data.conflicts);
  const days = (iso?: string) => (iso ? daysBetween(localDate(new Date(iso)), today) : null);
  return {
    daysSinceFirstUse: days(meta.firstUseAt) ?? 0,
    daysLogged: new Set(alive(data.dailyLogs).map(l => l.date)).size,
    visits: visits.length,
    handoffsGenerated: meta.counters.handoffsGenerated,
    handoffShown: shown,
    exports: meta.counters.exports,
    daysSinceLastExport: days(meta.lastExportAt),
    conflictsOpen: conflicts.filter(c => !c.resolution).length,
    conflictsResolved: conflicts.filter(c => c.resolution).length,
    visitsSavedAsDraft: meta.counters.visitsSavedAsDraft,
  };
}

/** 试用摘要文本：每行“标签：数字”，不含任何健康内容 */
export function trialSummaryText(s: TrialSummary, labels: string[], none: string): string {
  const v = [
    s.daysSinceFirstUse,
    s.daysLogged,
    s.visits,
    s.handoffsGenerated,
    [s.handoffShown.shown, s.handoffShown.notShown, s.handoffShown.notBrought, s.handoffShown.noHandoff, s.handoffShown.unanswered].join(' / '),
    s.exports,
    s.daysSinceLastExport ?? none,
    `${s.conflictsOpen} / ${s.conflictsResolved}`,
    s.visitsSavedAsDraft,
  ];
  return [labels[0], ...v.map((x, i) => `${labels[i + 1]}: ${x}`)].join('\n');
}

/** 距上次导出的天数；从未导出返回 null */
export function backupAgeDays(meta: Meta, today: LocalDate): number | null {
  return meta.lastExportAt ? daysBetween(localDate(new Date(meta.lastExportAt)), today) : null;
}
