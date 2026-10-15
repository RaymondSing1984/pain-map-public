/// <reference lib="webworker" />
// Service Worker 入口。由 vite.config.ts 中的 painMapServiceWorker 插件在构建时打包为 dist/sw.js，
// 并注入 __PRECACHE__（本次构建的全部文件，相对路径）与 __VERSION__（由文件清单与全部文件内容计算的哈希）。
// 开发环境不注册 Service Worker。
import { cacheName, cachesToDelete, handleAsset, handleNavigation, precacheUrls } from './logic';

declare const __PRECACHE__: string[];
declare const __VERSION__: string;
declare const self: ServiceWorkerGlobalScope;

const scope = self.registration.scope;
const CURRENT = cacheName(scope, __VERSION__);
const indexUrl = new URL('index.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CURRENT);
      // 原子操作：任何文件失败都会让安装失败，浏览器会在下次访问时重试
      await cache.addAll(precacheUrls(scope, __PRECACHE__).map(url => new Request(url, { cache: 'reload' })));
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
      const deps = { fetch: (r: Request) => fetch(r), cache, indexUrl, waitUntil: (p: Promise<unknown>) => event.waitUntil(p) };
      return request.mode === 'navigate' ? handleNavigation(request, deps) : handleAsset(request, deps);
    })()
  );
});
