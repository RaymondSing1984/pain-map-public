/// <reference lib="webworker" />
// Service Worker 入口。由 vite.config.ts 中的 painMapServiceWorker 插件在构建时打包为 dist/sw.js，
// 并注入 __PRECACHE__（本次构建的全部文件：相对路径 → 内容 SHA-256）与 __VERSION__（全部摘要的哈希）。
// 开发环境不注册 Service Worker。核心逻辑见 ./logic.ts。
import {
  cacheName,
  cachesToDelete,
  handleAsset,
  handleNavigation,
  installPrecache,
  offlineStatus,
  precacheManifest,
  repairPrecache,
} from './logic';
import { OFFLINE_STATUS_REQUEST, type OfflineStatusRequest } from '../offlineStatus';

declare const __PRECACHE__: Record<string, string>;
declare const __VERSION__: string;
declare const self: ServiceWorkerGlobalScope;

const scope = self.registration.scope;
const CURRENT = cacheName(scope, __VERSION__);
const indexUrl = new URL('index.html', scope).href;
const manifest = precacheManifest(scope, __PRECACHE__);
const fetchFn = (r: Request) => fetch(r);

/** 补齐缺失或内容不符的预缓存文件（失败时保持不完整，下次导航或状态查询再试） */
async function repair(): Promise<string[]> {
  return repairPrecache(await caches.open(CURRENT), manifest, fetchFn);
}

self.addEventListener('install', event => {
  event.waitUntil(
    (async () => {
      // 全部文件下载并通过摘要校验后才写入；任何失败都会让安装失败，浏览器会在下次访问时重试
      await installPrecache(await caches.open(CURRENT), manifest, fetchFn);
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(cachesToDelete(keys, scope, CURRENT).map(k => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !request.url.startsWith(scope)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CURRENT);
      const deps = { fetch: fetchFn, cache, indexUrl, waitUntil: (p: Promise<unknown>) => event.waitUntil(p), repair, manifest };
      return request.mode === 'navigate' ? handleNavigation(request, deps) : handleAsset(request, deps);
    })()
  );
});

// 页面查询离线状态：先尝试补齐（在线时），再如实报告本版本缓存是否完整
self.addEventListener('message', event => {
  const data = event.data as OfflineStatusRequest | undefined;
  if (!data || data.type !== OFFLINE_STATUS_REQUEST) return;
  const port = event.ports[0];
  if (!port) return;
  event.waitUntil(
    (async () => {
      const status = await offlineStatus({
        cache: await caches.open(CURRENT),
        manifest,
        version: __VERSION__,
        pageAssets: data.pageAssets,
        online: self.navigator.onLine !== false,
        fetch: fetchFn,
      });
      port.postMessage(status);
    })()
  );
});
