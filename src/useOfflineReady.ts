import { useEffect, useState } from 'react';
import { OFFLINE_STATUS_REQUEST, isOfflineReady, retryDelay, type OfflineStatusRequest } from './offlineStatus';
import type { OfflineStatus } from './sw/logic';

const QUERY_TIMEOUT = 15_000;

/** 当前页面加载的 JS/CSS（绝对地址） */
function pageAssets(): string[] {
  const scripts = [...document.querySelectorAll<HTMLScriptElement>('script[src]')].map(s => s.src);
  const styles = [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][href]')].map(l => l.href);
  return [...scripts, ...styles].map(u => new URL(u, location.href).href);
}

/** 向激活的 Worker 查询离线状态（Worker 会先尝试补齐缺失文件）；超时或失败返回 null */
function queryWorker(worker: ServiceWorker): Promise<OfflineStatus | null> {
  return new Promise(resolve => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve(null), QUERY_TIMEOUT);
    channel.port1.onmessage = e => {
      clearTimeout(timer);
      resolve(e.data as OfflineStatus);
    };
    const msg: OfflineStatusRequest = { type: OFFLINE_STATUS_REQUEST, pageAssets: pageAssets() };
    worker.postMessage(msg, [channel.port2]);
  });
}

/**
 * 是否显示“已保存离线版本”。规则见 offlineStatus.ts：
 * 不只看 serviceWorker.ready，而是向 Worker 确认本版本文件完整、且与当前页面同版本。
 * 未就绪时按退避间隔重试；联网、页面重新可见、Worker 更换或发现新版本时重新检查。
 */
export function useOfflineReady(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
    let alive = true;
    let attempt = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let checking = false;

    const check = async () => {
      if (!alive || checking) return;
      checking = true;
      clearTimeout(timer);
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        const state = { hasActive: !!reg?.active, updating: !!(reg?.installing || reg?.waiting) };
        const status = reg?.active && !state.updating ? await queryWorker(reg.active) : null;
        const ok = isOfflineReady(state, status);
        if (!alive) return;
        setReady(ok);
        if (ok) attempt = 0;
        else timer = setTimeout(check, retryDelay(attempt++));
        if (reg && !reg.onupdatefound) {
          reg.onupdatefound = () => {
            setReady(false);
            const w = reg.installing;
            w?.addEventListener('statechange', () => check());
          };
        }
      } finally {
        checking = false;
      }
    };

    const onVisible = () => document.visibilityState === 'visible' && check();
    navigator.serviceWorker.ready.then(check).catch(() => undefined);
    navigator.serviceWorker.addEventListener('controllerchange', check);
    window.addEventListener('online', check);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      alive = false;
      clearTimeout(timer);
      navigator.serviceWorker.removeEventListener('controllerchange', check);
      window.removeEventListener('online', check);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  return ready;
}
