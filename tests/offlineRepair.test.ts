// 预缓存完整性与自我修复（对应 AUDIT_ROUND3.md R3-01）
// 使用 Node 内置真实 Request / Response；缓存为内存实现。真实浏览器生命周期另见浏览器验收记录。
import { describe, expect, it } from 'vitest';
import {
  handleNavigation,
  missingEntries,
  offlineStatus,
  precacheUrls,
  referencedAssets,
  repairPrecache,
  type CacheLike,
  type Deps,
} from '../src/sw/logic';
import { isOfflineReady, retryDelay } from '../src/offlineStatus';

const SCOPE = 'https://example.test/pain-map/';
const FILES = ['assets/index-abc.js', 'assets/index-abc.css', 'icon.svg', 'index.html', 'manifest.webmanifest'];
const URLS = precacheUrls(SCOPE, FILES);
const INDEX = SCOPE + 'index.html';
const JS = SCOPE + 'assets/index-abc.js';
const CSS = SCOPE + 'assets/index-abc.css';
const GOOD_HTML = '<html><script type="module" src="./assets/index-abc.js"></script><link rel="stylesheet" href="./assets/index-abc.css"></html>';
const NEW_HTML = '<html><script type="module" src="./assets/index-NEW.js"></script><link rel="stylesheet" href="./assets/index-NEW.css"></html>';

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

/** 模拟服务器：返回本版本文件；可切换为离线或“已发布新版本” */
function server(opts: { online?: boolean; html?: string } = {}) {
  const state = { online: opts.online ?? true, html: opts.html ?? GOOD_HTML, calls: 0 };
  const fetchFn = async (req: Request) => {
    state.calls++;
    if (!state.online) throw new TypeError('Failed to fetch');
    if (req.url === INDEX || req.url === SCOPE) return new Response(state.html, { headers: { 'Content-Type': 'text/html' } });
    if (URLS.includes(req.url)) return new Response('file:' + req.url);
    return new Response('not found', { status: 404 });
  };
  return { state, fetchFn };
}

async function fullCache() {
  const cache = new MemoryCache();
  const { fetchFn } = server();
  for (const u of URLS) await cache.put(u, await fetchFn(new Request(u)));
  return cache;
}

describe('完整性检查', () => {
  it('完整缓存 → 无缺失', async () => {
    expect(await missingEntries(await fullCache(), URLS)).toEqual([]);
  });
  it('缓存全部丢失 → 全部缺失', async () => {
    expect(await missingEntries(new MemoryCache(), URLS)).toEqual(URLS);
  });
});

describe('补齐缺失文件', () => {
  it('仅 HTML 缺失 → 在线补齐', async () => {
    const cache = await fullCache();
    cache.store.delete(INDEX);
    expect(await repairPrecache(cache, URLS, server().fetchFn)).toEqual([]);
    expect(await (await cache.match(INDEX))!.text()).toBe(GOOD_HTML);
  });

  it('仅 JS/CSS 缺失 → 在线补齐', async () => {
    const cache = await fullCache();
    cache.store.delete(JS);
    cache.store.delete(CSS);
    expect(await repairPrecache(cache, URLS, server().fetchFn)).toEqual([]);
    expect(await cache.match(JS)).toBeDefined();
    expect(await cache.match(CSS)).toBeDefined();
  });

  it('缓存全部丢失 → 在线全部补齐', async () => {
    const cache = new MemoryCache();
    expect(await repairPrecache(cache, URLS, server().fetchFn)).toEqual([]);
    expect(await missingEntries(cache, URLS)).toEqual([]);
  });

  it('补齐失败（离线）→ 报告缺失；恢复联网后重试成功', async () => {
    const cache = new MemoryCache();
    const srv = server({ online: false });
    expect(await repairPrecache(cache, URLS, srv.fetchFn)).toEqual(URLS);
    srv.state.online = true;
    expect(await repairPrecache(cache, URLS, srv.fetchFn)).toEqual([]);
  });

  it('补齐失败（HTTP 错误）→ 不保存错误响应', async () => {
    const cache = new MemoryCache();
    const failing = async () => new Response('err', { status: 500 });
    expect(await repairPrecache(cache, URLS, failing)).toEqual(URLS);
    expect(cache.store.size).toBe(0);
  });

  it('服务器已发布新版本 → 不把新 HTML 存进旧版本缓存（防止新 HTML + 旧资源错配）', async () => {
    const cache = await fullCache();
    cache.store.delete(INDEX);
    const missing = await repairPrecache(cache, URLS, server({ html: NEW_HTML }).fetchFn);
    expect(missing).toEqual([INDEX]);
    expect(await cache.match(INDEX)).toBeUndefined();
  });

  it('完整时不发任何网络请求', async () => {
    const srv = server();
    await repairPrecache(await fullCache(), URLS, srv.fetchFn);
    expect(srv.state.calls).toBe(0);
  });

  it('referencedAssets 只提取本目录 assets/ 下的资源', () => {
    expect(referencedAssets(GOOD_HTML, INDEX).sort()).toEqual([CSS, JS].sort());
    expect(referencedAssets('<link href="https://cdn.example/x.css"><a href="./other.html">', INDEX)).toEqual([]);
  });
});

describe('在线导航触发后台补齐（Codex 复现场景的回归测试）', () => {
  it('缓存被清空后在线访问一次 → 首页缓存恢复 → 随后断网可打开应用', async () => {
    const cache = new MemoryCache();
    const srv = server();
    const pending: Promise<unknown>[] = [];
    const deps: Deps = {
      cache,
      indexUrl: INDEX,
      fetch: srv.fetchFn,
      waitUntil: p => void pending.push(p),
      repair: () => repairPrecache(cache, URLS, srv.fetchFn),
    };
    const online = await handleNavigation(new Request(SCOPE), deps);
    expect(online.status).toBe(200);
    await Promise.all(pending);
    expect(await missingEntries(cache, URLS)).toEqual([]);

    srv.state.online = false;
    const offline = await handleNavigation(new Request(SCOPE), deps);
    expect(offline.status).toBe(200);
    expect(await offline.text()).toBe(GOOD_HTML);
  });
});

describe('离线状态报告', () => {
  const page = [JS, CSS];

  it('完整 + 页面同版本 → complete & pageCovered', async () => {
    const s = await offlineStatus({ cache: await fullCache(), urls: URLS, version: 'v1', pageAssets: page, online: false, fetch: server().fetchFn });
    expect(s).toEqual({ version: 'v1', complete: true, missing: 0, pageCovered: true });
  });

  it('缓存丢失 + 离线 → 不完整（不会误报）', async () => {
    const s = await offlineStatus({ cache: new MemoryCache(), urls: URLS, version: 'v1', pageAssets: page, online: false, fetch: server().fetchFn });
    expect(s.complete).toBe(false);
    expect(s.missing).toBe(URLS.length);
  });

  it('缓存丢失 + 在线 → 先补齐再报告完整', async () => {
    const s = await offlineStatus({ cache: new MemoryCache(), urls: URLS, version: 'v1', pageAssets: page, online: true, fetch: server().fetchFn });
    expect(s.complete).toBe(true);
  });

  it('页面比 Worker 新（页面资源不在本版本清单中）→ pageCovered=false', async () => {
    const s = await offlineStatus({ cache: await fullCache(), urls: URLS, version: 'v1', pageAssets: [SCOPE + 'assets/index-NEW.js'], online: false, fetch: server().fetchFn });
    expect(s.pageCovered).toBe(false);
  });
});

describe('页面端判断', () => {
  const ok = { version: 'v1', complete: true, missing: 0, pageCovered: true };
  it('一切正常 → 显示', () => {
    expect(isOfflineReady({ hasActive: true, updating: false }, ok)).toBe(true);
  });
  it('没有激活的 Worker / 新版本正在安装或等待 → 不显示（不把旧版本 ready 当成新版本已保存）', () => {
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
