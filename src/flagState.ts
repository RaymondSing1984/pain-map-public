// 危险信号自查的作答状态（纯函数，便于测试）。
//
// 四种状态显式区分，避免用空数组隐式表达多种含义：
//   unanswered —— 尚未作答
//   none       —— 用户主动确认“以上都没有”
//   some       —— 用户勾选了若干危险信号
//   recheck    —— 部位变化使之前的回答不再适用，必须由用户重新确认
//                 （保留仍可见的已勾选项，供用户在界面上继续操作）
//
// 安全原则：程序永远不会替用户把“有危险信号”变成“以上都没有”。
import { GLOBAL_RED_FLAGS, RED_FLAG_MAP } from './data/redFlags';
import { REGION_MAP } from './data/regions';
import { FLAG_GROUPS, type FlagGroup } from './data/flagGroups';
import type { RedFlagLevel } from './data/types';

export type FlagAnswer =
  | { kind: 'unanswered' }
  | { kind: 'none' }
  | { kind: 'some'; ids: string[] }
  | { kind: 'recheck'; ids: string[] };

export const UNANSWERED: FlagAnswer = { kind: 'unanswered' };

const LEVEL_ORDER: Record<RedFlagLevel, number> = { emergency: 0, sameDay: 1, urgent: 2 };

/** 所选区域特有的危险信号（去重，排除全局项，按 立即急救 → 当天 → 尽快 稳定排序） */
export function regionFlagsFor(regionIds: string[]): string[] {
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
  return out.sort((a, b) => LEVEL_ORDER[RED_FLAG_MAP[a].level] - LEVEL_ORDER[RED_FLAG_MAP[b].level]);
}

/** 当前界面上可见的全部危险信号 */
export function visibleFlagsFor(regionIds: string[]): Set<string> {
  return new Set([...GLOBAL_RED_FLAGS, ...regionFlagsFor(regionIds)]);
}

export interface FlagGroupView {
  group: FlagGroup;
  /** 本组中当前可见的信号（与所选部位相关的在前，各自按紧急程度排序） */
  items: { id: string; regional: boolean }[];
}

/**
 * 把当前可见的危险信号按分类分组，供界面浏览。
 * 含部位相关信号的分类排在前面；不含可见信号的分类不返回。
 */
export function groupedFlagsFor(regionIds: string[]): FlagGroupView[] {
  const regional = new Set(regionFlagsFor(regionIds));
  const visible = visibleFlagsFor(regionIds);
  const byLevel = (a: string, b: string) => LEVEL_ORDER[RED_FLAG_MAP[a].level] - LEVEL_ORDER[RED_FLAG_MAP[b].level];
  const views = FLAG_GROUPS.map(group => {
    const ids = group.flags.filter(id => visible.has(id));
    const reg = ids.filter(id => regional.has(id)).sort(byLevel);
    const glob = ids.filter(id => !regional.has(id)).sort(byLevel);
    return { group, items: [...reg.map(id => ({ id, regional: true })), ...glob.map(id => ({ id, regional: false }))] };
  }).filter(v => v.items.length > 0);
  const rank = (v: FlagGroupView) => (v.items.some(i => i.regional) ? 0 : 1);
  return views.sort((a, b) => rank(a) - rank(b));
}

/** 部位变化后新出现（作答时没见过）的危险信号 */
export function newlyVisibleFlags(prevRegionIds: string[], nextRegionIds: string[]): string[] {
  const before = visibleFlagsFor(prevRegionIds);
  return [...visibleFlagsFor(nextRegionIds)].filter(id => !before.has(id));
}

/** 当前勾选的危险信号 id（recheck 状态下也返回保留的项，用于界面显示与警示） */
export function checkedIds(a: FlagAnswer): string[] {
  return a.kind === 'some' || a.kind === 'recheck' ? a.ids : [];
}

/** 是否已完成、可以查看结果 */
export function isConfirmed(a: FlagAnswer): boolean {
  return a.kind === 'none' || a.kind === 'some';
}

/**
 * 部位变化后调整作答状态。
 * - 出现了作答时没见过的区域信号 → 需要重新确认；
 * - 已勾选的信号因部位移除而不可见 → 需要重新确认（不会变成“以上都没有”）；
 * - 只是移除了部位、且没有勾选项受影响 → 原回答仍有效（“以上都没有”对子集依然成立）。
 */
export function reconcile(answer: FlagAnswer, prevRegionIds: string[], nextRegionIds: string[]): FlagAnswer {
  if (answer.kind === 'unanswered') return answer;
  const before = visibleFlagsFor(prevRegionIds);
  const after = visibleFlagsFor(nextRegionIds);
  const hasNew = [...after].some(id => !before.has(id));
  const ids = checkedIds(answer);
  const kept = ids.filter(id => after.has(id));
  const lostChecked = kept.length !== ids.length;

  if (answer.kind === 'recheck') return { kind: 'recheck', ids: kept };
  if (hasNew || lostChecked) return { kind: 'recheck', ids: kept };
  return answer;
}

/**
 * 用户勾选/取消某个危险信号。
 * recheck 状态下仍保持 recheck，直到用户点“确认”或“以上都没有”——
 * 只动一个勾选框不代表已经看过新出现的全部信号。
 */
export function toggle(answer: FlagAnswer, id: string): FlagAnswer {
  const ids = checkedIds(answer);
  const next = ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
  if (answer.kind === 'recheck') return { kind: 'recheck', ids: next };
  // 取消最后一项不等于确认“以上都没有”，回到未作答
  return next.length ? { kind: 'some', ids: next } : UNANSWERED;
}

/** recheck 状态下，用户确认当前勾选项（至少要有一项；否则应选择“以上都没有”） */
export function confirmChecked(answer: FlagAnswer): FlagAnswer {
  if (answer.kind === 'recheck' && answer.ids.length) return { kind: 'some', ids: answer.ids };
  return answer;
}

/** 用户主动点击“以上都没有” */
export function confirmNone(): FlagAnswer {
  return { kind: 'none' };
}

/** 勾选了“立即急救”或“当天就医”项时，自我处理资料默认折叠（F-01） */
export function gatesGeneralInfo(ids: string[]): boolean {
  return ids.some(id => RED_FLAG_MAP[id].level === 'emergency' || RED_FLAG_MAP[id].level === 'sameDay');
}

/** “以上都没有”复选框：再次点击撤回确认，回到未作答（F-03） */
export function toggleNone(answer: FlagAnswer): FlagAnswer {
  return answer.kind === 'none' ? UNANSWERED : confirmNone();
}
