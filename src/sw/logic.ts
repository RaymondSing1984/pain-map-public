// Service Worker 的核心逻辑（与运行环境解耦，可在 Node 测试中用真实 Request / Response 验证）。
//
// 策略：
//  - 预缓存清单在构建时生成，并记录每个文件内容的 SHA-256（Manifest）。安装、补齐时下载的每个文件
//    都必须与构建时摘要一致才会保存——HTTP 200 的维护页、空页面、服务器已发布的新版本文件都会被拒绝。
//    安装时全部校验通过才写入缓存，任何一个失败则安装失败，下次访问自动重试。
//  - 页面导航：网络优先。网络成功且为 2xx 时直接返回（不写缓存，离线页面始终来自与其资源同版本的预缓存）；
//    HTTP 错误或网络失败时回退到预缓存的 index.html；都没有时返回可读的离线提示页。
//  - 其他同源 GET：缓存优先，未命中再走网络。属于预缓存清单的文件只有摘要一致才写入缓存；
//    其他成功响应直接写入当前版本缓存。写入都纳入 waitUntil。
//  - 激活时只清理“本应用、本部署路径”的旧版本缓存，不触碰同域其他应用或其他路径实例的缓存。
//  - 自我修复：预缓存可能在安装后被浏览器或用户清除（Service Worker 注册仍在，不会重新安装）。
//    每次在线导航以及页面查询离线状态时，检查清单中每个文件“存在且摘要一致”，不符合的从网络重新下载校验。
//  - 离线状态：页面通过消息向 Worker 查询（见 offlineStatus），只有本版本文件全部存在且摘要一致、
//    且当前页面使用的 JS/CSS 属于本版本时，才显示“已保存离线版本”。

export interface CacheLike {
  match(request: RequestInfo | URL): Promise<Response | undefined>;
  put(request: RequestInfo | URL, response: Response): Promise<void>;
}

/** 预缓存清单：绝对地址 → 构建时内容的 SHA-256（小写十六进制） */
export type Manifest = Record<string, string>;

export type FetchFn = (request: Request) => Promise<Response>;

export interface Deps {
  fetch: FetchFn;
  cache: CacheLike;
  /** 预缓存中 index.html 的绝对地址 */
  indexUrl: string;
  waitUntil: (p: Promise<unknown>) => void;
  /** 在线导航成功后在后台补齐缺失的预缓存（可选） */
  repair?: () => Promise<unknown>;
  /** 预缓存清单；提供时，属于清单的资源只有摘要一致才写入缓存 */
  manifest?: Manifest;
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

/** 把构建时的 { 相对路径: 摘要 } 解析为本 scope 下的 Manifest */
export function precacheManifest(scope: string, files: Record<string, string>): Manifest {
  const out: Manifest = {};
  for (const [file, hash] of Object.entries(files)) out[new URL(file, scope).href] = hash;
  return out;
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

// ===================== 内容摘要 =====================

/** SHA-256（小写十六进制）。构建脚本用 Node crypto 计算同样的摘要。 */
export async function sha256Hex(data: ArrayBuffer | Uint8Array | string): Promise<string> {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

/** 下载并校验：2xx 且内容摘要与 expected 一致时返回可缓存的响应，否则返回 null */
export async function fetchVerified(url: string, expected: string, fetchFn: FetchFn): Promise<Response | null> {
  let res: Response;
  try {
    res = await fetchFn(new Request(url, { cache: 'reload' }));
  } catch {
    return null;
  }
  if (!res.ok) return null;
  const body = await res.arrayBuffer();
  if ((await sha256Hex(body)) !== expected) return null;
  return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
}

/** 缓存中该地址是否存在且内容摘要一致 */
export async function entryValid(cache: CacheLike, url: string, expected: string): Promise<boolean> {
  const hit = await cache.match(url);
  if (!hit) return false;
  return (await sha256Hex(await hit.arrayBuffer())) === expected;
}

// ===================== 请求处理 =====================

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
    const expected = deps.manifest?.[request.url];
    const copy = res.clone();
    deps.waitUntil(
      (async () => {
        if (expected) {
          // 预缓存清单中的文件：只有与构建时摘要一致才写入
          const body = await copy.arrayBuffer();
          if ((await sha256Hex(body)) !== expected) return;
          await deps.cache.put(request, new Response(body, { status: copy.status, statusText: copy.statusText, headers: copy.headers }));
        } else {
          await deps.cache.put(request, copy);
        }
      })().catch(() => undefined)
    );
  }
  return res;
}

// ===================== 预缓存安装、完整性与自我修复 =====================

/**
 * 安装：下载清单中全部文件并逐一校验摘要；全部通过后才写入缓存。
 * 任何文件失败都会抛错，使 Service Worker 安装失败（浏览器下次访问时重试）。
 */
export async function installPrecache(cache: CacheLike, manifest: Manifest, fetchFn: FetchFn): Promise<void> {
  const verified: [string, Response][] = [];
  for (const [url, hash] of Object.entries(manifest)) {
    const res = await fetchVerified(url, hash, fetchFn);
    if (!res) throw new Error(`precache verification failed: ${url}`);
    verified.push([url, res]);
  }
  for (const [url, res] of verified) await cache.put(url, res);
}

/** 缺失或内容不符的地址（空数组表示完整） */
export async function missingEntries(cache: CacheLike, manifest: Manifest): Promise<string[]> {
  const out: string[] = [];
  for (const [url, hash] of Object.entries(manifest)) if (!(await entryValid(cache, url, hash))) out.push(url);
  return out;
}

/**
 * 补齐缺失或内容不符的预缓存文件，返回补齐后仍不符合的地址（空数组表示完整）。
 * 只保存摘要一致的响应；网络失败、HTTP 错误、维护页、新版本文件都不会被保存，下次再试。
 */
export async function repairPrecache(cache: CacheLike, manifest: Manifest, fetchFn: FetchFn): Promise<string[]> {
  for (const url of await missingEntries(cache, manifest)) {
    const res = await fetchVerified(url, manifest[url], fetchFn);
    if (res) await cache.put(url, res);
  }
  return missingEntries(cache, manifest);
}

export interface OfflineStatus {
  /** 本 Worker 的版本 */
  version: string;
  /** 本版本清单中的文件是否全部存在且摘要一致 */
  complete: boolean;
  /** 缺失或不符的文件数 */
  missing: number;
  /** 页面当前使用的 JS/CSS 是否全部属于本版本（否则说明页面比 Worker 新，更新尚未完成） */
  pageCovered: boolean;
}

/** 查询离线状态；online 为 true 时先尝试补齐 */
export async function offlineStatus(opts: {
  cache: CacheLike;
  manifest: Manifest;
  version: string;
  pageAssets: string[];
  online: boolean;
  fetch: FetchFn;
}): Promise<OfflineStatus> {
  const missing = opts.online
    ? await repairPrecache(opts.cache, opts.manifest, opts.fetch)
    : await missingEntries(opts.cache, opts.manifest);
  return {
    version: opts.version,
    complete: missing.length === 0,
    missing: missing.length,
    pageCovered: opts.pageAssets.every(a => a in opts.manifest),
  };
}
