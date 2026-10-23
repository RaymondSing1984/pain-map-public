// “我的康复”核心规则回归测试（设计文档 docs/rehab-journal-design.md 第 5、10 节）。
// 规则全部是纯函数，界面不自行拼装；这里覆盖优先级、逐条确认、冲突、交接单汇总、备份与试用摘要。
import { describe, expect, it } from 'vitest';
import { JOURNAL_UI } from '../src/journal/ui';
import { validateI18n } from './i18nCheck';
import {
  addDays,
  computeHandoff,
  daysBetween,
  itemDayStatus,
  localDate,
  NEXT_DAY_WORSE_STREAK,
  nextDayWorseTrend,
  pendingNextDay,
  resolveToday,
  saveVisit,
  text,
  trialSummary,
  trialSummaryText,
  updateLogItem,
  weekStart,
} from '../src/journal/logic';
import { buildExport, parseImport } from '../src/journal/backup';
import { emptyData, emptyMeta } from '../src/journal/store';
import { handoffText } from '../src/journal/handoffText';
import { EXERCISE_MAP } from '../src/data/exercises';
import { RED_FLAG_MAP } from '../src/data/redFlags';
import type { Condition, Conflict, DailyLog, JournalData, Prescription, Restriction, Visit, WeeklyRecheck } from '../src/journal/types';

// ---------- 测试数据 ----------
let seq = 0;
const id = (p = 'id') => `${p}-${++seq}`;
const ts = (date: string, hh = '10') => `${date}T${hh}:00:00.000Z`;

const condition = (over: Partial<Condition> = {}): Condition => ({
  id: 'c1',
  createdAt: ts('2026-10-01'),
  updatedAt: ts('2026-10-01'),
  title: text('左膝疼', 'zh'),
  regionIds: ['kneeFront'],
  status: 'active',
  ...over,
});

const rx = (exerciseId: string, over: Partial<Prescription> = {}): Prescription => ({
  id: id('rx'),
  exerciseId,
  dose: { sets: 2, reps: 10 },
  provenance: 'patientTranscribed',
  status: { kind: 'active' },
  ...over,
});

const limit = (s: string, over: Partial<Restriction> = {}): Restriction => ({
  id: id('r'),
  text: text(s, 'zh'),
  provenance: 'patientTranscribed',
  status: { kind: 'active' },
  ...over,
});

const visit = (date: string, over: Partial<Visit> = {}): Visit => ({
  id: id('v'),
  createdAt: ts(date),
  updatedAt: ts(date),
  conditionIds: ['c1'],
  date,
  clinician: { role: 'rehabMedicine', name: 'A' },
  diagnoses: [],
  restrictions: [],
  prescriptions: [],
  draft: false,
  ...over,
});

const recheck = (date: string, flags: string[], hh = '12'): WeeklyRecheck => ({
  id: id('rc'),
  createdAt: ts(date, hh),
  updatedAt: ts(date, hh),
  conditionId: 'c1',
  date,
  checkedFlagIds: flags,
});

const dataWith = (over: Partial<JournalData>): JournalData => ({ ...emptyData(), conditions: [condition()], ...over });
const qText = () => text('q', 'zh');

// ---------- 三语 ----------
describe('三语完整性', () => {
  it('JOURNAL_UI', () => expect(validateI18n(JOURNAL_UI, 'journalUi')).toEqual([]));
});

// ---------- 日期 ----------
describe('本地日历日', () => {
  it('localDate 使用本地时区，不受 UTC 换日影响', () => {
    expect(localDate(new Date(2026, 0, 1, 0, 30))).toBe('2026-01-01');
    expect(localDate(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31');
  });
  it('跨月、跨年加减天数', () => {
    expect(addDays('2026-10-31', 1)).toBe('2026-11-01');
    expect(addDays('2026-01-01', -1)).toBe('2025-12-31');
    expect(daysBetween('2026-02-27', '2026-03-01')).toBe(2);
  });
  it('周从周一开始', () => {
    expect(weekStart('2026-10-20')).toBe('2026-10-19'); // 周二 → 周一
    expect(weekStart('2026-10-25')).toBe('2026-10-19'); // 周日 → 当周周一
    expect(weekStart('2026-10-19')).toBe('2026-10-19');
  });
});

// ---------- 今日：优先级 ----------
describe('resolveToday 优先级', () => {
  const today = '2026-10-20';

  it('有效处方出现；停止 / 被取代的不出现；限制置顶且到期后消失', () => {
    const a = rx('quadSet');
    const stopped = rx('miniSquat', { status: { kind: 'stopped', byVisitId: 'x', at: '2026-10-10' } });
    const expired = limit('一周内不跑步', { until: '2026-10-15' });
    const current = limit('暂不深蹲');
    const d = dataWith({ visits: [visit('2026-10-05', { prescriptions: [a, stopped], restrictions: [expired, current] })] });
    const v = resolveToday(d, condition(), today);
    expect(v.items.map(i => i.item.id)).toEqual([a.id]);
    expect(v.restrictions.map(r => r.item.id)).toEqual([current.id]);
  });

  it('未解决的冲突：两条处方都暂停；限制从不因冲突暂停', () => {
    const squat = rx('miniSquat');
    const noSquat = limit('暂不深蹲');
    const v1 = visit('2026-10-05', { prescriptions: [squat] });
    const v2 = visit('2026-10-12', { restrictions: [noSquat], clinician: { name: 'B' } });
    const c: Conflict = {
      id: 'cf',
      createdAt: ts(today),
      updatedAt: ts(today),
      conditionId: 'c1',
      origin: 'user',
      a: { visitId: v1.id, itemId: squat.id, kind: 'prescription' },
      b: { visitId: v2.id, itemId: noSquat.id, kind: 'restriction' },
    };
    const v = resolveToday(dataWith({ visits: [v1, v2], conflicts: [c] }), condition(), today);
    expect(v.items[0].paused).toBe('conflict');
    expect(v.restrictions.map(r => r.item.id)).toEqual([noSquat.id]);
    expect(v.conflicts).toHaveLength(1);
  });

  it('冲突选择：选 a 只暂停 b；两者都暂停；一端失效后冲突自然消失', () => {
    const x = rx('quadSet');
    const y = rx('quadSet', { dose: { sets: 3, reps: 15 } });
    const v1 = visit('2026-10-05', { prescriptions: [x] });
    const v2 = visit('2026-10-12', { prescriptions: [y] });
    const base: Conflict = {
      id: 'cf',
      createdAt: ts(today),
      updatedAt: ts(today),
      conditionId: 'c1',
      origin: 'sameExercise',
      a: { visitId: v1.id, itemId: x.id, kind: 'prescription' },
      b: { visitId: v2.id, itemId: y.id, kind: 'prescription' },
    };
    const resolved = (chosen: 'a' | 'b' | 'pauseBoth') => ({ ...base, resolution: { chosen, decidedAt: ts(today), confirmedByClinician: true } });
    const paused = (c: Conflict, visits = [v1, v2]) =>
      Object.fromEntries(resolveToday(dataWith({ visits, conflicts: [c] }), condition(), today).items.map(i => [i.item.id, i.paused ?? null]));
    expect(paused(resolved('a'))).toEqual({ [x.id]: null, [y.id]: 'conflict' });
    expect(paused(resolved('pauseBoth'))).toEqual({ [x.id]: 'conflict', [y.id]: 'conflict' });
    const v1Stopped = { ...v1, prescriptions: [{ ...x, status: { kind: 'stopped' as const, byVisitId: v2.id, at: '2026-10-12' } }] };
    expect(paused(base, [v1Stopped, v2])).toEqual({ [y.id]: null });
  });

  it('每周复查勾选急救 / 当天就医项：方案整体暂停，直到记录新就诊或确认医生允许继续', () => {
    const v1 = visit('2026-10-05', { prescriptions: [rx('quadSet')] });
    const gated = recheck('2026-10-18', ['caudaEquina']);
    expect(RED_FLAG_MAP.caudaEquina.level).toBe('emergency');
    let v = resolveToday(dataWith({ visits: [v1], rechecks: [gated] }), condition(), today);
    expect(v.safety.kind).toBe('gated');
    expect(v.items.every(i => i.paused === 'safety')).toBe(true);

    // 之后录入了新就诊 → 解除
    const v2 = visit('2026-10-19', { createdAt: ts('2026-10-19', '15') });
    v = resolveToday(dataWith({ visits: [v1, v2], rechecks: [gated] }), condition(), today);
    expect(v.safety.kind).toBe('none');

    // 复查之后才补录、但就诊日期早于复查日的旧就诊 → 不解除
    const backfilled = visit('2026-10-10', { createdAt: ts('2026-10-19', '15') });
    expect(resolveToday(dataWith({ visits: [v1, backfilled], rechecks: [gated] }), condition(), today).safety.kind).toBe('gated');

    // 用户确认“已就医，医生允许继续” → 解除；之后再次勾选 → 重新暂停
    const cleared = condition({ safetyClearedAt: ts('2026-10-19') });
    expect(resolveToday(dataWith({ visits: [v1], rechecks: [gated] }), cleared, today).safety.kind).toBe('none');
    const again = recheck('2026-10-20', ['spinalInfection']);
    expect(RED_FLAG_MAP.spinalInfection.level).toBe('sameDay');
    expect(resolveToday(dataWith({ visits: [v1], rechecks: [gated, again] }), cleared, today).safety.kind).toBe('gated');
  });

  it('“尽快就医”项只显示横幅，不暂停；“以上都没有”无提示', () => {
    const v1 = visit('2026-10-05', { prescriptions: [rx('quadSet')] });
    expect(RED_FLAG_MAP.nightPain.level).toBe('urgent');
    const v = resolveToday(dataWith({ visits: [v1], rechecks: [recheck('2026-10-18', ['nightPain'])] }), condition(), today);
    expect(v.safety.kind).toBe('urgent');
    expect(v.items[0].paused).toBeUndefined();
    expect(resolveToday(dataWith({ visits: [v1], rechecks: [recheck('2026-10-18', [])] }), condition(), today).safety.kind).toBe('none');
  });

  it('每周复查：从未做过或满 7 天到期', () => {
    const v1 = visit('2026-10-05');
    expect(resolveToday(dataWith({ visits: [v1] }), condition(), today).recheckDue).toBe(true);
    expect(resolveToday(dataWith({ visits: [v1], rechecks: [recheck('2026-10-14', [])] }), condition(), today).recheckDue).toBe(false);
    expect(resolveToday(dataWith({ visits: [v1], rechecks: [recheck('2026-10-13', [])] }), condition(), today).recheckDue).toBe(true);
  });

  it('草稿就诊的处方照常生效，并提示补全', () => {
    const a = rx('quadSet');
    const v = resolveToday(dataWith({ visits: [visit('2026-10-05', { draft: true, prescriptions: [a] })] }), condition(), today);
    expect(v.items.map(i => i.item.id)).toEqual([a.id]);
    expect(v.drafts).toHaveLength(1);
  });
});

// ---------- 就诊保存：逐条确认 ----------
describe('saveVisit 逐条确认', () => {
  const now = ts('2026-10-20');

  it('停了 → stopped；改了 → superseded 并指向新条目；没提到 → 保持有效并生成复诊问题（不重复）', () => {
    const a = rx('quadSet');
    const b = rx('straightLegRaise');
    const c = rx('miniSquat');
    const r = limit('上下楼用扶手');
    const old = visit('2026-10-05', { prescriptions: [a, b, c], restrictions: [r] });
    const replacement = { ...b, id: 'b2', dose: { sets: 3, reps: 10 } };
    const next = visit('2026-10-19', {
      prescriptions: [replacement],
      reviewOfPrevious: [
        { kind: 'prescription', visitId: old.id, itemId: a.id, decision: 'stop' },
        { kind: 'prescription', visitId: old.id, itemId: b.id, decision: 'modify', replacedBy: 'b2' },
        { kind: 'prescription', visitId: old.id, itemId: c.id, decision: 'notMentioned' },
        { kind: 'restriction', visitId: old.id, itemId: r.id, decision: 'keep' },
      ],
    });
    const data = dataWith({ visits: [old] });
    const res = saveVisit(data, next, now, qText);
    const savedOld = res.visits.find(v => v.id === old.id)!;
    expect(savedOld.prescriptions.find(p => p.id === a.id)!.status).toEqual({ kind: 'stopped', byVisitId: next.id, at: '2026-10-19' });
    expect(savedOld.prescriptions.find(p => p.id === b.id)!.status).toEqual({ kind: 'superseded', byVisitId: next.id, byItemId: 'b2', at: '2026-10-19' });
    expect(savedOld.prescriptions.find(p => p.id === c.id)!.status.kind).toBe('active');
    expect(savedOld.restrictions[0].status.kind).toBe('active');
    expect(res.questions).toHaveLength(1);
    expect(res.questions[0]).toMatchObject({ origin: 'notMentioned', sourceId: c.id });
    expect(res.conflicts).toEqual([]);
    // 原数据不被修改
    expect(data.visits[0].prescriptions[0].status.kind).toBe('active');

    // 同一条再次“没提到”，未回答的问题已存在 → 不重复生成
    const again = saveVisit({ ...data, visits: [savedOld, res.visits[0]], questions: res.questions }, visit('2026-10-25', {
      reviewOfPrevious: [{ kind: 'prescription', visitId: old.id, itemId: c.id, decision: 'notMentioned' }],
    }), now, qText);
    expect(again.questions).toEqual([]);
  });

  it('跳过逐条确认又补录同一动作 → 兜底生成“同一动作两条有效处方”冲突（只生成一次）', () => {
    const old = visit('2026-10-05', { prescriptions: [rx('quadSet')] });
    const next = visit('2026-10-19', { prescriptions: [rx('quadSet', { dose: { sets: 3, reps: 15 } })] });
    const res = saveVisit(dataWith({ visits: [old] }), next, now, qText);
    expect(res.conflicts).toHaveLength(1);
    expect(res.conflicts[0].origin).toBe('sameExercise');
    const again = saveVisit(dataWith({ visits: [old, next], conflicts: res.conflicts }), next, now, qText);
    expect(again.conflicts).toEqual([]);
  });
});

// ---------- 每日记录 ----------
describe('每日记录', () => {
  it('每天 N 次：完成次数达到 N 才算完成', () => {
    const p = rx('quadSet', { dose: { timesPerDay: 2 } });
    expect(itemDayStatus(p, undefined)).toBe('none');
    expect(itemDayStatus(p, { prescriptionId: p.id, timesDone: 1 })).toBe('partial');
    expect(itemDayStatus(p, { prescriptionId: p.id, timesDone: 2 })).toBe('done');
    expect(itemDayStatus(p, { prescriptionId: p.id, timesDone: 0, skipped: true })).toBe('skipped');
    expect(itemDayStatus(rx('quadSet', { dose: {} }), { prescriptionId: 'x', timesDone: 1 })).toBe('done');
  });

  it('updateLogItem 新建当天记录并累加，不修改原对象', () => {
    const base = { conditionId: 'c1', date: '2026-10-20', now: ts('2026-10-20'), id: 'log1' };
    const l1 = updateLogItem(undefined, base, 'p1', i => ({ ...i, timesDone: i.timesDone + 1 }));
    const l2 = updateLogItem(l1, base, 'p1', i => ({ ...i, timesDone: i.timesDone + 1 }));
    expect(l1.items[0].timesDone).toBe(1);
    expect(l2.items[0].timesDone).toBe(2);
    expect(l2.id).toBe('log1');
  });

  it('昨天练过且没回答次日感觉时才询问', () => {
    const log = (over: Partial<DailyLog>): DailyLog => ({ id: id('l'), createdAt: ts('2026-10-19'), updatedAt: ts('2026-10-19'), conditionId: 'c1', date: '2026-10-19', items: [{ prescriptionId: 'p', timesDone: 1 }], ...over });
    expect(pendingNextDay(dataWith({ dailyLogs: [log({})] }), 'c1', '2026-10-20')).toBeDefined();
    expect(pendingNextDay(dataWith({ dailyLogs: [log({ nextDayResponse: 'same' })] }), 'c1', '2026-10-20')).toBeUndefined();
    expect(pendingNextDay(dataWith({ dailyLogs: [log({ items: [{ prescriptionId: 'p', timesDone: 0, skipped: true }] })] }), 'c1', '2026-10-20')).toBeUndefined();
  });

  it('第二天“更差”的练习日期列入交接单，只列出、不判断', () => {
    const log = (date: string, nextDayResponse?: DailyLog['nextDayResponse']): DailyLog => ({ id: id('l'), createdAt: ts(date), updatedAt: ts(date), conditionId: 'c1', date, items: [{ prescriptionId: 'p', timesDone: 1 }], nextDayResponse });
    const data = dataWith({ visits: [visit('2026-10-05')], dailyLogs: [log('2026-10-18', 'worse'), log('2026-10-16', 'worse'), log('2026-10-17', 'better'), log('2026-10-01', 'worse')] });
    const h = computeHandoff(data, condition(), { from: '2026-10-12', to: '2026-10-20' }, '2026-10-20');
    expect(h.nextDayWorse).toEqual(['2026-10-16', '2026-10-18']);
    const zh = handoffText(h, condition(), data.profile, 'zh', '2026-10-20', data);
    expect(zh).toContain(`■ ${JOURNAL_UI.hNextDayWorse.zh}\n2026-10-16 · 2026-10-18`);
  });

  it('连续 2 次回答“更差”才提醒：“更好 / 差不多”打断，没回答的日子不打断，之后记录就诊解除', () => {
    expect(NEXT_DAY_WORSE_STREAK).toBe(2);
    const log = (date: string, nextDayResponse?: DailyLog['nextDayResponse']): DailyLog => ({ id: id('l'), createdAt: ts(date), updatedAt: ts(addDays(date, 1), '12'), conditionId: 'c1', date, items: [{ prescriptionId: 'p', timesDone: 1 }], nextDayResponse });
    const trend = (logs: DailyLog[], visits: Visit[] = []) => nextDayWorseTrend(dataWith({ dailyLogs: logs, visits }), 'c1');
    expect(trend([log('2026-10-18', 'worse')])).toBeUndefined();
    expect(trend([log('2026-10-16', 'worse'), log('2026-10-17', 'same'), log('2026-10-18', 'worse')])).toBeUndefined();
    // 中间一天没回答、隔了几天：仍算连续
    expect(trend([log('2026-10-12', 'worse'), log('2026-10-14'), log('2026-10-18', 'worse')])).toEqual(['2026-10-12', '2026-10-18']);
    // 之后答“更好”：提醒消失
    expect(trend([log('2026-10-16', 'worse'), log('2026-10-17', 'worse'), log('2026-10-18', 'better')])).toBeUndefined();
    // 其他病情的回答不计入
    expect(trend([log('2026-10-16', 'worse'), { ...log('2026-10-17', 'better'), conditionId: 'c2' }, log('2026-10-18', 'worse')])).toEqual(['2026-10-16', '2026-10-18']);
    // 最后一次回答（10-19 12:00）之后录入的就诊解除；之前录入的、补录的旧就诊不解除
    const two = [log('2026-10-17', 'worse'), log('2026-10-18', 'worse')];
    expect(trend(two, [visit('2026-10-19', { createdAt: ts('2026-10-19', '15') })])).toBeUndefined();
    expect(trend(two, [visit('2026-10-19', { createdAt: ts('2026-10-19', '09') })])).toEqual(['2026-10-17', '2026-10-18']);
    expect(trend(two, [visit('2026-10-10', { createdAt: ts('2026-10-20') })])).toEqual(['2026-10-17', '2026-10-18']);
    // 解除后再答一次“更差”：重新提醒
    expect(trend([...two, log('2026-10-20', 'worse')], [visit('2026-10-19', { createdAt: ts('2026-10-19', '15') })])).toEqual(['2026-10-17', '2026-10-18', '2026-10-20']);
  });

  it('交接单标出连续“更差”的段落，并写明是本应用的提醒条件', () => {
    const log = (date: string, nextDayResponse?: DailyLog['nextDayResponse']): DailyLog => ({ id: id('l'), createdAt: ts(date), updatedAt: ts(date), conditionId: 'c1', date, items: [{ prescriptionId: 'p', timesDone: 1 }], nextDayResponse });
    const data = dataWith({ visits: [visit('2026-10-05')], dailyLogs: [log('2026-10-01', 'worse'), log('2026-10-02', 'worse'), log('2026-10-13', 'worse'), log('2026-10-14', 'same'), log('2026-10-15', 'worse'), log('2026-10-16'), log('2026-10-18', 'worse')] });
    const h = computeHandoff(data, condition(), { from: '2026-10-12', to: '2026-10-20' }, '2026-10-20');
    // 跨过范围起点的段落整段列出；完全在范围外的不列
    expect(h.nextDayWorseStreaks).toEqual([['2026-10-01', '2026-10-02', '2026-10-13'], ['2026-10-15', '2026-10-18']]);
    const zh = handoffText(h, condition(), data.profile, 'zh', '2026-10-20', data);
    expect(zh).toContain('连续 2 次及以上回答“更差”（本应用设定的提醒条件，不是指南规定）：\n- 2026-10-01 · 2026-10-02 · 2026-10-13\n- 2026-10-15 · 2026-10-18');
    const later = computeHandoff(data, condition(), { from: '2026-10-14', to: '2026-10-20' }, '2026-10-20');
    expect(later.nextDayWorseStreaks).toEqual([['2026-10-15', '2026-10-18']]);
    const single = computeHandoff(dataWith({ dailyLogs: [log('2026-10-15', 'worse')] }), condition(), { from: '2026-10-12', to: '2026-10-20' }, '2026-10-20');
    expect(handoffText(single, condition(), undefined, 'en', '2026-10-20', data)).not.toContain('in a row');
  });
});

// ---------- 交接单 ----------
describe('交接单汇总', () => {
  const p = rx('quadSet', { dose: { sets: 2, reps: 10, daysPerWeek: 5 } });
  const v1 = visit('2026-10-12', { prescriptions: [p], diagnoses: [{ text: text('膝骨关节炎', 'zh'), provenance: 'patientTranscribed' }] });
  const logs: DailyLog[] = ['2026-10-13', '2026-10-14', '2026-10-20'].map((date, i) => ({
    id: `l${i}`,
    createdAt: ts(date),
    updatedAt: ts(date),
    conditionId: 'c1',
    date,
    painNow: [4, 2, 3][i],
    items: [{ prescriptionId: p.id, timesDone: 1, discomfort: i === 2 ? { level: 'mild' as const } : undefined }],
  }));
  const data = dataWith({ visits: [v1], dailyLogs: logs, profile: { id: 'pf', createdAt: ts('2026-10-01'), updatedAt: ts('2026-10-01'), handoffLang: 'en', displayName: 'Lee' } });
  const h = computeHandoff(data, condition(), { from: '2026-10-12', to: '2026-10-20' }, '2026-10-20');

  it('每周计划数受“每周几天”限制；完成数、覆盖天数如实统计', () => {
    expect(h.adherence).toEqual([
      { weekStart: '2026-10-12', planned: 5, done: 2, partial: 0 },
      { weekStart: '2026-10-19', planned: 2, done: 1, partial: 0 },
    ]);
    expect(h.coverage).toEqual({ daysLogged: 3, daysInRange: 9 });
  });

  it('每周疼痛最小 / 平均 / 最大，与不适次数', () => {
    expect(h.pain[0]).toEqual({ weekStart: '2026-10-12', min: 2, max: 4, mean: 3, n: 2 });
    expect(h.discomfort).toHaveLength(1);
    expect(h.discomfort[0]).toMatchObject({ mild: 1, stopped: 0 });
  });

  it('纯文本：三种输出语言都带免责抬头；用户原文不翻译并标注', () => {
    for (const lang of ['zh', 'en', 'ja'] as const) {
      const out = handoffText(h, condition(), data.profile, lang, '2026-10-20', data);
      expect(out.split('\n')[1]).toBe(JOURNAL_UI.hDisclaimer[lang]);
      expect(out).toContain(EXERCISE_MAP.quadSet.name[lang]);
      expect(out).toContain('膝骨关节炎');
    }
    const en = handoffText(h, condition(), data.profile, 'en', '2026-10-20', data);
    expect(en).toContain(`膝骨关节炎 (${JOURNAL_UI.hOriginal.en})`);
    expect(handoffText(h, condition(), data.profile, 'zh', '2026-10-20', data)).not.toContain(JOURNAL_UI.hOriginal.zh);
  });

  it('自动生成的复诊问题按输出语言重新生成，不标为患者原文；用户自己写的问题原样输出', () => {
    const q = (over: object) => ({ id: id('q'), createdAt: ts('2026-10-19'), updatedAt: ts('2026-10-19'), conditionId: 'c1', ...over });
    const withQ = {
      ...data,
      questions: [q({ origin: 'notMentioned', sourceId: p.id, text: text('旧语言的文字', 'zh') }), q({ origin: 'user', text: text('上楼痛要停吗', 'zh') })],
    } as JournalData;
    const hq = computeHandoff(withQ, condition(), { from: '2026-10-12', to: '2026-10-20' }, '2026-10-20');
    const en = handoffText(hq, condition(), withQ.profile, 'en', '2026-10-20', withQ);
    expect(en).not.toContain('旧语言的文字');
    expect(en).toContain(`Should I keep going with “${EXERCISE_MAP.quadSet.name.en}`);
    expect(en).toContain(`上楼痛要停吗 (${JOURNAL_UI.hOriginal.en})`);
  });
});

// ---------- 试用摘要 ----------
describe('试用摘要不含健康内容', () => {
  it('只含计数：不出现自由文本、动作、部位、疼痛分数', () => {
    const p = rx('quadSet', { doctorWords: text('慢慢做', 'zh') });
    const v1 = visit('2026-10-05', { prescriptions: [p], diagnoses: [{ text: text('髌骨软化', 'zh'), provenance: 'patientTranscribed' }] });
    const v2 = visit('2026-10-12', { handoffShown: 'shown' });
    const log: DailyLog = { id: 'l', createdAt: ts('2026-10-06'), updatedAt: ts('2026-10-06'), conditionId: 'c1', date: '2026-10-06', painNow: 7, items: [], note: text('上楼痛', 'zh') };
    const data = dataWith({ visits: [v1, v2], dailyLogs: [log] });
    const meta = { ...emptyMeta(), firstUseAt: ts('2026-10-01'), counters: { exports: 2, handoffsGenerated: 3, visitsSavedAsDraft: 1 } };
    const s = trialSummary(data, meta, '2026-10-20');
    expect(s).toMatchObject({ daysSinceFirstUse: 19, daysLogged: 1, visits: 2, handoffsGenerated: 3, exports: 2, daysSinceLastExport: null });
    expect(s.handoffShown).toEqual({ shown: 1, notShown: 0, notBrought: 0, noHandoff: 0, unanswered: 0 });
    for (const lang of ['zh', 'en', 'ja'] as const) {
      const out = trialSummaryText(s, JOURNAL_UI.trialLines[lang], JOURNAL_UI.notYet[lang]);
      for (const banned of ['左膝疼', '髌骨软化', '慢慢做', '上楼痛', 'quadSet', 'kneeFront', EXERCISE_MAP.quadSet.name[lang], '7/10']) expect(out).not.toContain(banned);
      expect(out.split('\n')).toHaveLength(JOURNAL_UI.trialLines[lang].length);
    }
  });
});

// ---------- 备份 ----------
describe('导出 / 导入', () => {
  const p = rx('quadSet');
  const data = dataWith({ visits: [visit('2026-10-05', { prescriptions: [p] })], rechecks: [recheck('2026-10-06', [])] });
  const meta = { ...emptyMeta(), firstUseAt: ts('2026-10-01'), counters: { exports: 1, handoffsGenerated: 0, visitsSavedAsDraft: 0 } };

  it('往返后数据逐字段一致', () => {
    const exp = buildExport(data, meta, ts('2026-10-20'), 'test');
    expect(exp.contentRefs.exerciseIds).toEqual(['quadSet']);
    const res = parseImport(JSON.stringify(exp));
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.data).toEqual(data);
    expect(res.meta.counters).toEqual(meta.counters);
    expect(res.preview.counts).toMatchObject({ conditions: 1, visits: 1, rechecks: 1, dailyLogs: 0 });
  });

  it('坏文件、别的格式、未来版本、字段缺失都拒绝导入', () => {
    const exp = buildExport(data, meta, ts('2026-10-20'), 'test');
    const err = (raw: string) => {
      const r = parseImport(raw);
      return r.ok ? null : r.errors[0];
    };
    expect(err('{not json')).toEqual({ code: 'notJson' });
    expect(err(JSON.stringify({ format: 'other' }))).toEqual({ code: 'wrongFormat' });
    expect(err(JSON.stringify({ ...exp, formatVersion: 99 }))).toEqual({ code: 'futureVersion', version: 99 });
    expect(err(JSON.stringify({ ...exp, data: { ...exp.data, visits: 'x' } }))).toEqual({ code: 'badField', path: 'data.visits' });
    expect(err(JSON.stringify({ ...exp, data: { ...exp.data, rechecks: [{ ...exp.data.rechecks[0], date: '2026/10/06' }] } }))).toEqual({ code: 'badField', path: 'data.rechecks[0].date' });
  });

  it('引用已下线的动作：保留记录并在预览中列出', () => {
    const d2 = dataWith({ visits: [visit('2026-10-05', { prescriptions: [rx('noSuchExercise')] })] });
    const res = parseImport(JSON.stringify(buildExport(d2, meta, ts('2026-10-20'), 'test')));
    expect(res.ok && res.preview.unknownExerciseIds).toEqual(['noSuchExercise']);
  });
});
