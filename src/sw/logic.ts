// Service Worker 的核心逻辑（与运行环境解耦，可在 Node 测试中用真实 Response 验证）。
//
// 策略：
//  - 安装时把构建清单中的全部文件预缓存到“本实例 + 本版本”的缓存里（cache.addAll 原子操作，
//    任何一个文件失败则安装失败，下次访问自动重试）；
//  - 页面导航：网络优先。网络成功且为 2xx 时直接返回（不写缓存，离线页面始终来自与其资源同版本的预缓存）；
//    HTTP 错误或网络失败时回退到预缓存的 index.html；都没有时返回可读的离线提示页；
//  - 其他同源 GET：缓存优先，未命中再走网络（成功的响应写入当前版本缓存，写入纳入 waitUntil）。
//  - 激活时只清理“本应用、本部署路径”的旧版本缓存，不触碰同域其他应用或其他路径实例的缓存。

export interface CacheLike {
  match(request: RequestInfo | URL): Promise<Response | undefined>;
  put(request: RequestInfo | URL, response: Response): Promise<void>;
}

export interface Deps {
  fetch: (request: Request) => Promise<Response>;
  cache: CacheLike;
  /** 预缓存中 index.html 的绝对地址 */
  indexUrl: string;
  waitUntil: (p: Promise<unknown>) => void;
}

const APP_ID = 'painmap';

/** 缓存命名空间：应用 id + 部署 scope（例如 https://example.com/pain-map/），保证不同路径实例互不影响 */
export function cachePrefix(scope: string): string {
  return `${APP_ID}|${scope}|`;
}

export function cacheName(scope: string, version: string): string {
  return cachePrefix(scope) + version;
}

/** 需要删除的旧缓存：仅限本实例命名空间下、非当前版本的缓存 */
export function cachesToDelete(keys: string[], scope: string, current: string): string[] {
  const prefix = cachePrefix(scope);
  return keys.filter(k => k.startsWith(prefix) && k !== current);
}

/** 把构建清单中的相对路径解析为本 scope 下的绝对地址 */
export function precacheUrls(scope: string, files: string[]): string[] {
  return files.map(f => new URL(f, scope).href);
}

const OFFLINE_HTML = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pain Map</title></head>
<body style="font-family:system-ui,sans-serif;padding:24px;line-height:1.6">
<h1>Pain Map · 疼痛地图 · 痛みマップ</h1>
<p>目前无法连接网络，且本设备尚未保存离线版本。请联网后再打开一次。</p>
<p>You are offline and no offline copy has been saved on this device yet. Please open the page once while online.</p>
<p>オフラインのため表示できません。端末にまだオフライン用のデータが保存されていません。一度オンラインで開いてください。</p>
<p><strong>如有急症请拨打急救电话 / In an emergency call your local emergency number / 緊急時は119へ</strong></p>
</body></html>`;

export function offlineResponse(): Response {
  return new Response(OFFLINE_HTML, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

export async function handleNavigation(request: Request, deps: Deps): Promise<Response> {
  let network: Response | undefined;
  try {
    network = await deps.fetch(request);
  } catch {
    network = undefined;
  }
  if (network && network.ok) return network;
  const cached = await deps.cache.match(deps.indexUrl);
  if (cached) return cached;
  return network ?? offlineResponse();
}

export async function handleAsset(request: Request, deps: Deps): Promise<Response> {
  const cached = await deps.cache.match(request);
  if (cached) return cached;
  let res: Response;
  try {
    res = await deps.fetch(request);
  } catch {
    return new Response('', { status: 504, statusText: 'Offline' });
  }
  if (res.ok && res.type !== 'opaque') {
    deps.waitUntil(deps.cache.put(request, res.clone()).catch(() => undefined));
  }
  return res;
}
