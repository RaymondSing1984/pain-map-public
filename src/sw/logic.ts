// Service Worker 的核心逻辑（与运行环境解耦，可在 Node 测试中用真实 Response 验证）。
//
// 策略：
//  - 安装时把构建清单中的全部文件预缓存到“本实例 + 本版本”的缓存里（cache.addAll 原子操作，
//    任何一个文件失败则安装失败，下次访问自动重试）；
//  - 页面导航：网络优先。网络成功且为 2xx 时直接返回（不写缓存，离线页面始终来自与其资源同版本的预缓存）；
//    HTTP 错误或网络失败时回退到预缓存的 index.html；都没有时返回可读的离线提示页；
//  - 其他同源 GET：缓存优先，未命中再走网络（成功的响应写入当前版本缓存，写入纳入 waitUntil）。
//  - 激活时只清理“本应用、本部署路径”的旧版本缓存，不触碰同域其他应用或其他路径实例的缓存。
//  - 自我修复：预缓存可能在安装后被浏览器或用户清除（Service Worker 注册仍在，不会重新安装）。
//    每次在线导航以及页面查询离线状态时，检查本版本清单中的文件，缺失的从网络补齐；
//    为避免“新 HTML + 旧资源”错配，补齐的 index.html 必须只引用本版本清单中的资源。
//  - 离线状态：页面通过消息向 Worker 查询（见 offlineStatus），只有本版本文件全部在缓存中、
//    且当前页面使用的 JS/CSS 属于本版本时，才显示“已保存离线版本”。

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
  /** 在线导航成功后在后台补齐缺失的预缓存（可选） */
  repair?: () => Promise<unknown>;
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
  if (network && network.ok) {
    if (deps.repair) deps.waitUntil(deps.repair().catch(() => undefined));
    return network;
  }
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

// ===================== 预缓存完整性与自我修复 =====================

/** 预缓存中缺失的地址 */
export async function missingEntries(cache: CacheLike, urls: string[]): Promise<string[]> {
  const out: string[] = [];
  for (const url of urls) if (!(await cache.match(url))) out.push(url);
  return out;
}

/** HTML 中引用的同目录资源（assets/…），用于判断这份 HTML 是否属于本版本 */
export function referencedAssets(html: string, baseUrl: string): string[] {
  const out = new Set<string>();
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = new URL(m[1], baseUrl);
    if (url.href.startsWith(new URL('.', baseUrl).href) && /\/assets\//.test(url.pathname)) out.add(url.href);
  }
  return [...out];
}

/**
 * 补齐缺失的预缓存文件，返回补齐后仍缺失的地址（空数组表示完整）。
 * - 只保存 2xx 响应；网络失败的文件保持缺失，下次再试；
 * - index.html 只有在它引用的资源全部属于本版本清单时才保存（防止服务器已发布新版本时错配）。
 */
export async function repairPrecache(
  cache: CacheLike,
  urls: string[],
  fetchFn: (request: Request) => Promise<Response>
): Promise<string[]> {
  const missing = await missingEntries(cache, urls);
  const urlSet = new Set(urls);
  for (const url of missing) {
    try {
      const res = await fetchFn(new Request(url, { cache: 'reload' }));
      if (!res.ok) continue;
      if (url.endsWith('/index.html') || url.endsWith('.html')) {
        const text = await res.clone().text();
        if (!referencedAssets(text, url).every(a => urlSet.has(a))) continue;
      }
      await cache.put(url, res);
    } catch {
      /* 离线或网络错误：保持缺失 */
    }
  }
  return missingEntries(cache, urls);
}

export interface OfflineStatus {
  /** 本 Worker 的版本 */
  version: string;
  /** 本版本清单中的文件是否全部在缓存中 */
  complete: boolean;
  /** 缺失文件数 */
  missing: number;
  /** 页面当前使用的 JS/CSS 是否全部属于本版本（否则说明页面比 Worker 新，更新尚未完成） */
  pageCovered: boolean;
}

/** 查询离线状态；online 为 true 时先尝试补齐缺失文件 */
export async function offlineStatus(opts: {
  cache: CacheLike;
  urls: string[];
  version: string;
  pageAssets: string[];
  online: boolean;
  fetch: (request: Request) => Promise<Response>;
}): Promise<OfflineStatus> {
  const missing = opts.online ? await repairPrecache(opts.cache, opts.urls, opts.fetch) : await missingEntries(opts.cache, opts.urls);
  const urlSet = new Set(opts.urls);
  return {
    version: opts.version,
    complete: missing.length === 0,
    missing: missing.length,
    pageCovered: opts.pageAssets.every(a => urlSet.has(a)),
  };
}
