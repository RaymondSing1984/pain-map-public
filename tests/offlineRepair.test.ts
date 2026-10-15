// 预缓存完整性、摘要校验与自我修复（对应 docs/audits/AUDIT_ROUND3.md R3-01、docs/audits/AUDIT_ROUND4.md R4-01）
// 使用 Node 内置真实 Request / Response 与 WebCrypto；缓存为内存实现。真实浏览器生命周期另见浏览器验收记录。
import { describe, expect, it } from 'vitest';
import {
  entryValid,
  handleAsset,
  handleNavigation,
  installPrecache,
  missingEntries,
  offlineStatus,
  precacheManifest,
  repairPrecache,
  sha256Hex,
  type CacheLike,
  type Deps,
  type Manifest,
} from '../src/sw/logic';
import { isOfflineReady, retryDelay } from '../src/offlineStatus';

const SCOPE = 'https://example.test/pain-map/';
const INDEX = SCOPE + 'index.html';
const JS = SCOPE + 'assets/index-abc.js';
const CSS = SCOPE + 'assets/index-abc.css';
const GOOD_HTML = '<html><script type="module" src="./assets/index-abc.js"></script><link rel="stylesheet" href="./assets/index-abc.css"></html>';
const NEW_HTML = '<html><script type="module" src="./assets/index-NEW.js"></script></html>';
const MAINTENANCE = '<!doctype html><html><body>Temporarily unavailable</body></html>';

/** 本版本的文件内容（相对路径 → 内容） */
const CONTENT: Record<string, string> = {
  'index.html': GOOD_HTML,
  'assets/index-abc.js': 'console.log("app")',
  'assets/index-abc.css': 'body{}',
  'icon.svg': '<svg/>',
  'manifest.webmanifest': '{}',
};

async function buildManifest(): Promise<Manifest> {
  const rel: Record<string, string> = {};
  for (const [f, c] of Object.entries(CONTENT)) rel[f] = await sha256Hex(c);
  return precacheManifest(SCOPE, rel);
}
const MANIFEST = await buildManifest();
const URLS = Object.keys(MANIFEST);

class MemoryCache implements CacheLike {
  store = new Map<string, Response>();
  private key(r: RequestInfo | URL) {
    return typeof r === 'string' ? r : r instanceof URL ? r.href : r.url;
  }
  async match(r: RequestInfo | URL) {
    return this.store.get(this.key(r))?.clone();
  }
  async put(r: RequestInfo | URL, res: Response) {
    this.store.set(this.key(r), res.clone());
  }
}

/** 模拟服务器：默认返回本版本文件；可切换为离线、HTTP 错误或对首页返回其他内容（维护页、空页、新版本） */
function server(opts: { online?: boolean; html?: string; status?: number } = {}) {
  const state = { online: opts.online ?? true, html: opts.html ?? GOOD_HTML, status: opts.status ?? 200, calls: 0 };
  const fetchFn = async (req: Request) => {
    state.calls++;
    if (!state.online) throw new TypeError('Failed to fetch');
    if (state.status !== 200) return new Response('error', { status: state.status });
    if (req.url === INDEX || req.url === SCOPE) return new Response(state.html, { headers: { 'Content-Type': 'text/html' } });
    const rel = req.url.slice(SCOPE.length);
    if (rel in CONTENT) return new Response(CONTENT[rel]);
    return new Response('not found', { status: 404 });
  };
  return { state, fetchFn };
}

async function fullCache() {
  const cache = new MemoryCache();
  await installPrecache(cache, MANIFEST, server().fetchFn);
  return cache;
}

describe('安装（摘要校验）', () => {
  it('正常服务器 → 全部写入且校验通过', async () => {
    const cache = await fullCache();
    expect(await missingEntries(cache, MANIFEST)).toEqual([]);
  });
  it('首页返回 200 维护页 → 安装失败，什么都不写入', async () => {
    const cache = new MemoryCache();
    await expect(installPrecache(cache, MANIFEST, server({ html: MAINTENANCE }).fetchFn)).rejects.toThrow(/index\.html/);
    expect(cache.store.size).toBe(0);
  });
});

describe('完整性检查', () => {
  it('完整缓存 → 无缺失', async () => {
    expect(await missingEntries(await fullCache(), MANIFEST)).toEqual([]);
  });
  it('缓存全部丢失 → 全部缺失', async () => {
    expect(await missingEntries(new MemoryCache(), MANIFEST)).toEqual(URLS);
  });
  it('已缓存但内容不符（例如旧代码存入的维护页）→ 视为缺失', async () => {
    const cache = await fullCache();
    await cache.put(INDEX, new Response(MAINTENANCE));
    expect(await entryValid(cache, INDEX, MANIFEST[INDEX])).toBe(false);
    expect(await missingEntries(cache, MANIFEST)).toEqual([INDEX]);
  });
});

describe('补齐（只保存与构建摘要一致的内容）', () => {
  it('仅 HTML 缺失 → 在线补齐', async () => {
    const cache = await fullCache();
    cache.store.delete(INDEX);
    expect(await repairPrecache(cache, MANIFEST, server().fetchFn)).toEqual([]);
    expect(await (await cache.match(INDEX))!.text()).toBe(GOOD_HTML);
  });

  it('仅 JS/CSS 缺失 → 在线补齐', async () => {
    const cache = await fullCache();
    cache.store.delete(JS);
    cache.store.delete(CSS);
    expect(await repairPrecache(cache, MANIFEST, server().fetchFn)).toEqual([]);
  });

  it('缓存全部丢失 → 在线全部补齐', async () => {
    const cache = new MemoryCache();
    expect(await repairPrecache(cache, MANIFEST, server().fetchFn)).toEqual([]);
  });

  it('补齐失败（离线）→ 报告缺失；恢复联网后重试成功', async () => {
    const cache = new MemoryCache();
    const srv = server({ online: false });
    expect(await repairPrecache(cache, MANIFEST, srv.fetchFn)).toEqual(URLS);
    srv.state.online = true;
    expect(await repairPrecache(cache, MANIFEST, srv.fetchFn)).toEqual([]);
  });

  it('补齐失败（HTTP 500）→ 不保存错误响应', async () => {
    const cache = new MemoryCache();
    expect(await repairPrecache(cache, MANIFEST, server({ status: 500 }).fetchFn)).toEqual(URLS);
    expect(cache.store.size).toBe(0);
  });

  // —— R4-01 ——
  it('R4-01：首页返回 HTTP 200 维护页 → 不保存，保持缺失', async () => {
    const cache = await fullCache();
    cache.store.delete(INDEX);
    expect(await repairPrecache(cache, MANIFEST, server({ html: MAINTENANCE }).fetchFn)).toEqual([INDEX]);
    expect(await cache.match(INDEX)).toBeUndefined();
  });

  it('R4-01：首页返回 HTTP 200 空 HTML → 不保存', async () => {
    const cache = await fullCache();
    cache.store.delete(INDEX);
    expect(await repairPrecache(cache, MANIFEST, server({ html: '' }).fetchFn)).toEqual([INDEX]);
  });

  it('服务器已发布新版本 → 不把新 HTML 存进旧版本缓存', async () => {
    const cache = await fullCache();
    cache.store.delete(INDEX);
    expect(await repairPrecache(cache, MANIFEST, server({ html: NEW_HTML }).fetchFn)).toEqual([INDEX]);
  });

  it('R4-01：维护页期间不完整 → 服务器恢复正常后重试成功', async () => {
    const cache = await fullCache();
    cache.store.delete(INDEX);
    const srv = server({ html: MAINTENANCE });
    expect(await repairPrecache(cache, MANIFEST, srv.fetchFn)).toEqual([INDEX]);
    srv.state.html = GOOD_HTML;
    expect(await repairPrecache(cache, MANIFEST, srv.fetchFn)).toEqual([]);
    expect(await (await cache.match(INDEX))!.text()).toBe(GOOD_HTML);
  });

  it('已存入的错误首页 → 服务器正常时被替换为正确内容', async () => {
    const cache = await fullCache();
    await cache.put(INDEX, new Response(MAINTENANCE));
    expect(await repairPrecache(cache, MANIFEST, server().fetchFn)).toEqual([]);
    expect(await (await cache.match(INDEX))!.text()).toBe(GOOD_HTML);
  });

  it('完整时不发任何网络请求', async () => {
    const srv = server();
    await repairPrecache(await fullCache(), MANIFEST, srv.fetchFn);
    expect(srv.state.calls).toBe(0);
  });
});

describe('运行时资源请求不会绕过校验', () => {
  it('清单内文件：网络返回内容不符时不写入缓存（仍把响应交给页面）', async () => {
    const cache = new MemoryCache();
    const pending: Promise<unknown>[] = [];
    const deps: Deps = {
      cache,
      indexUrl: INDEX,
      manifest: MANIFEST,
      waitUntil: p => void pending.push(p),
      fetch: async () => new Response('tampered'),
    };
    expect(await (await handleAsset(new Request(JS), deps)).text()).toBe('tampered');
    await Promise.all(pending);
    expect(await cache.match(JS)).toBeUndefined();
  });
  it('清单内文件：内容一致时写入', async () => {
    const cache = new MemoryCache();
    const pending: Promise<unknown>[] = [];
    const deps: Deps = { cache, indexUrl: INDEX, manifest: MANIFEST, waitUntil: p => void pending.push(p), fetch: server().fetchFn };
    await handleAsset(new Request(JS), deps);
    await Promise.all(pending);
    expect(await entryValid(cache, JS, MANIFEST[JS])).toBe(true);
  });
});

describe('在线导航触发后台补齐（R3-01 回归）', () => {
  it('缓存被清空后在线访问一次 → 首页缓存恢复 → 随后断网可打开应用', async () => {
    const cache = new MemoryCache();
    const srv = server();
    const pending: Promise<unknown>[] = [];
    const deps: Deps = {
      cache,
      indexUrl: INDEX,
      fetch: srv.fetchFn,
      waitUntil: p => void pending.push(p),
      repair: () => repairPrecache(cache, MANIFEST, srv.fetchFn),
    };
    expect((await handleNavigation(new Request(SCOPE), deps)).status).toBe(200);
    await Promise.all(pending);
    expect(await missingEntries(cache, MANIFEST)).toEqual([]);
    srv.state.online = false;
    const offline = await handleNavigation(new Request(SCOPE), deps);
    expect(offline.status).toBe(200);
    expect(await offline.text()).toBe(GOOD_HTML);
  });
});

describe('离线状态报告', () => {
  const page = [JS, CSS];
  const status = (cache: CacheLike, online: boolean, fetchFn = server().fetchFn, pageAssets = page) =>
    offlineStatus({ cache, manifest: MANIFEST, version: 'v1', pageAssets, online, fetch: fetchFn });

  it('完整 + 页面同版本 → complete & pageCovered', async () => {
    expect(await status(await fullCache(), false)).toEqual({ version: 'v1', complete: true, missing: 0, pageCovered: true });
  });
  it('缓存丢失 + 离线 → 不完整（不会误报）', async () => {
    const s = await status(new MemoryCache(), false);
    expect(s.complete).toBe(false);
    expect(s.missing).toBe(URLS.length);
  });
  it('缓存丢失 + 在线 → 先补齐再报告完整', async () => {
    expect((await status(new MemoryCache(), true)).complete).toBe(true);
  });
  it('R4-01：首页缺失 + 服务器返回 200 维护页 → 不完整、不显示提示，离线不会得到维护页', async () => {
    const cache = await fullCache();
    cache.store.delete(INDEX);
    const s = await status(cache, true, server({ html: MAINTENANCE }).fetchFn);
    expect(s.complete).toBe(false);
    expect(isOfflineReady({ hasActive: true, updating: false }, s)).toBe(false);
    const offline = await handleNavigation(new Request(SCOPE), {
      cache,
      indexUrl: INDEX,
      fetch: async () => {
        throw new TypeError('offline');
      },
      waitUntil: () => undefined,
    });
    expect(await offline.text()).not.toBe(MAINTENANCE);
  });
  it('页面比 Worker 新 → pageCovered=false', async () => {
    expect((await status(await fullCache(), false, server().fetchFn, [SCOPE + 'assets/index-NEW.js'])).pageCovered).toBe(false);
  });
});

describe('页面端判断', () => {
  const ok = { version: 'v1', complete: true, missing: 0, pageCovered: true };
  it('一切正常 → 显示', () => {
    expect(isOfflineReady({ hasActive: true, updating: false }, ok)).toBe(true);
  });
  it('没有激活的 Worker / 新版本正在安装或等待 → 不显示', () => {
    expect(isOfflineReady({ hasActive: false, updating: false }, ok)).toBe(false);
    expect(isOfflineReady({ hasActive: true, updating: true }, ok)).toBe(false);
  });
  it('Worker 未回应 / 缓存不完整 / 页面版本不符 → 不显示', () => {
    expect(isOfflineReady({ hasActive: true, updating: false }, null)).toBe(false);
    expect(isOfflineReady({ hasActive: true, updating: false }, { ...ok, complete: false, missing: 2 })).toBe(false);
    expect(isOfflineReady({ hasActive: true, updating: false }, { ...ok, pageCovered: false })).toBe(false);
  });
  it('重试间隔逐步拉长并封顶', () => {
    expect([0, 1, 2, 3, 4, 10].map(retryDelay)).toEqual([3000, 10000, 30000, 60000, 300000, 300000]);
  });
});
