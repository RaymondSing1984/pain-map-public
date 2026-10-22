// 精细地图结果 → “我的康复”的交接（阶段 4）。
// 精细地图不直接写 IndexedDB：康复模块有自己的内存状态，直接写会被它覆盖。
// 这里只在内存中暂存一份待保存的结果，跳到 #/journal/detail-import，由康复模块确认后用自己的存储写入。
// 用户数据只存 id 引用（子区域、选项、报告用语 id 都已冻结），交接单按输出语言重新生成文字。
import type { Lang } from './data/types';

export interface DetailSnapshot {
  id: string;
  at: string;
  /** detailMaps.ts 的地图 id */
  map: string;
  side?: string;
  /** 子区域 id，第一个为主要位置 */
  zoneIds: string[];
  /** 描述问题的回答：问题 id → 选项 id（多选为数组） */
  answers: Record<string, string | string[]>;
  /** 勾选的影像报告用语 */
  imaging?: { id: string; side?: 'left' | 'right' | 'both'; level?: string }[];
}

let pending: DetailSnapshot | undefined;

export function setPendingDetail(s: DetailSnapshot): void {
  pending = s;
}

export function peekPendingDetail(): DetailSnapshot | undefined {
  return pending;
}

export function clearPendingDetail(): void {
  pending = undefined;
}

// 核实清单的“就诊后记录” → 新建一次就诊（设计文档 4.3 第 6 项）。同样只在内存中暂存，由就诊录入页带入后清除；
// 用户在录入页核对、修改后自己保存。

export interface VisitPrefill {
  /** 医生的判断（用户原话） */
  diagnosis?: string;
  /** 做了哪些检查、给的方案（用户原话，带小标题） */
  otherAdvice?: string;
  /** 书写时的界面语言 */
  lang: Lang;
}

let pendingVisit: VisitPrefill | undefined;

export function setPendingVisit(p: VisitPrefill): void {
  pendingVisit = p;
}

export function peekPendingVisit(): VisitPrefill | undefined {
  return pendingVisit;
}

export function clearPendingVisit(): void {
  pendingVisit = undefined;
}
