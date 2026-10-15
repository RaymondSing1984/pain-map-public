// 页面侧的离线状态判断（与 Service Worker 通过消息通信）。
//
// “已保存离线版本”只在以下条件全部满足时显示：
//   1. 有激活的 Service Worker，且没有正在安装 / 等待中的新版本（升级过程中不把旧版本当成新版本已保存）；
//   2. Worker 报告本版本清单中的文件全部在缓存中（Worker 在报告前会尝试补齐缺失文件）；
//   3. 当前页面使用的 JS/CSS 属于该 Worker 的版本（页面比 Worker 新时说明更新尚未完成）。
// 任何一项不满足都不显示，并按退避间隔重试；联网、页面重新可见、Worker 更换时也会重新检查。
import type { OfflineStatus } from './sw/logic';

export const OFFLINE_STATUS_REQUEST = 'painmap:offline-status';

export interface OfflineStatusRequest {
  type: typeof OFFLINE_STATUS_REQUEST;
  /** 当前页面加载的 JS/CSS 绝对地址 */
  pageAssets: string[];
}

export interface RegistrationState {
  hasActive: boolean;
  /** 是否有正在安装或等待激活的新版本 */
  updating: boolean;
}

/** 根据注册状态和 Worker 报告判断能否显示“已保存离线版本” */
export function isOfflineReady(reg: RegistrationState, status: OfflineStatus | null): boolean {
  if (!reg.hasActive || reg.updating || !status) return false;
  return status.complete && status.pageCovered;
}

/** 未就绪时的重试间隔（毫秒）：3s、10s、30s、60s，之后每 5 分钟 */
export function retryDelay(attempt: number): number {
  const steps = [3_000, 10_000, 30_000, 60_000];
  return attempt < steps.length ? steps[attempt] : 300_000;
}
