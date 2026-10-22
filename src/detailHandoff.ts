// 精细地图结果 → “我的康复”的交接（阶段 4）。
// 精细地图不直接写 IndexedDB：康复模块有自己的内存状态，直接写会被它覆盖。
// 这里只在内存中暂存一份待保存的结果，跳到 #/journal/detail-import，由康复模块确认后用自己的存储写入。
// 用户数据只存 id 引用（子区域、选项、报告用语 id 都已冻结），交接单按输出语言重新生成文字。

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
