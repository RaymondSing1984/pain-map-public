import { useEffect, useState } from 'react';
import { OFFLINE_STATUS_REQUEST, type OfflineStatusRequest } from './offlineStatus';
import { createOfflineMonitor, type MonitorEnv, type RegistrationLike } from './offlineMonitor';
import type { OfflineStatus } from './sw/logic';

const QUERY_TIMEOUT = 15_000;

/** 当前页面加载的 JS/CSS（绝对地址） */
function pageAssets(): string[] {
  const scripts = [...document.querySelectorAll<HTMLScriptElement>('script[src]')].map(s => s.src);
  const styles = [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][href]')].map(l => l.href);
  return [...scripts, ...styles].map(u => new URL(u, location.href).href);
}

/** 向 Worker 查询离线状态（Worker 会先尝试补齐缺失文件）；超时或失败返回 null */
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

function browserEnv(): MonitorEnv {
  const sw = navigator.serviceWorker;
  return {
    ready: () => sw.ready as unknown as Promise<RegistrationLike>,
    getRegistration: () => sw.getRegistration() as Promise<RegistrationLike | undefined>,
    query: worker => queryWorker(worker as ServiceWorker),
    setTimeout: (fn, ms) => window.setTimeout(fn, ms),
    clearTimeout: id => window.clearTimeout(id as number),
    onControllerChange: cb => {
      sw.addEventListener('controllerchange', cb);
      return () => sw.removeEventListener('controllerchange', cb);
    },
    onOnline: cb => {
      window.addEventListener('online', cb);
      return () => window.removeEventListener('online', cb);
    },
    onVisible: cb => {
      const handler = () => document.visibilityState === 'visible' && cb();
      document.addEventListener('visibilitychange', handler);
      return () => document.removeEventListener('visibilitychange', handler);
    },
  };
}

/**
 * 是否显示“已保存离线版本”。判断规则见 offlineStatus.ts，事件顺序与竞态处理见 offlineMonitor.ts。
 */
export function useOfflineReady(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
    const monitor = createOfflineMonitor(browserEnv(), setReady);
    monitor.start();
    return () => monitor.stop();
  }, []);
  return ready;
}
