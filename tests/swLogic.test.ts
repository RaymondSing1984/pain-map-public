// Service Worker 逻辑测试（对应 CLAUDE_FIX_HANDOFF.md P2：离线、缓存隔离、错误响应回退）
// 使用 Node 内置的真实 Request / Response；缓存用内存实现。
import { describe, expect, it } from 'vitest';
import {
  cacheName,
  cachePrefix,
  cachesToDelete,
  handleAsset,
  handleNavigation,
  offlineResponse,
  precacheUrls,
  type CacheLike,
  type Deps,
} from '../src/sw/logic';

const SCOPE = 'https://example.com/pain-map/';
const INDEX = SCOPE + 'index.html';

class MemoryCache implements CacheLike {
  store = new Map<string, Response>();
  async match(req: RequestInfo | URL) {
    const key = typeof req === 'string' ? req : req instanceof URL ? req.href : req.url;
    return this.store.get(key)?.clone();
  }
  async put(req: RequestInfo | URL, res: Response) {
    const key = typeof req === 'string' ? req : req instanceof URL ? req.href : req.url;
    this.store.set(key, res);
  }
}

function deps(cache: MemoryCache, fetchImpl: Deps['fetch']) {
  const pending: Promise<unknown>[] = [];
  return {
    d: { fetch: fetchImpl, cache, indexUrl: INDEX, waitUntil: (p: Promise<unknown>) => void pending.push(p) } as Deps,
    settle: () => Promise.all(pending),
  };
}

const html = (body: string, status = 200) => new Response(body, { status, headers: { 'Content-Type': 'text/html' } });
const nav = () => new Request(SCOPE);

describe('缓存命名与清理（隔离）', () => {
  const current = cacheName(SCOPE, 'v2');
  const keys = [
    'some-other-app-cache', // 同域无关应用
    'painmap-v1', // 早期开发版名称（无法确认归属，不删除）
    cacheName('https://example.com/other-path/', 'v1'), // 同域另一路径的 Pain Map 实例
    cacheName(SCOPE, 'v1'), // 本实例旧版本
    current,
  ];

  it('只删除本实例命名空间下的旧版本', () => {
    expect(cachesToDelete(keys, SCOPE, current)).toEqual([cacheName(SCOPE, 'v1')]);
  });

  it('不同部署路径的命名空间不同', () => {
    expect(cachePrefix(SCOPE)).not.toBe(cachePrefix('https://example.com/other-path/'));
    expect(cachePrefix('https://example.com/')).not.toBe(cachePrefix(SCOPE));
  });

  it('预缓存地址按 scope 解析（支持子路径部署）', () => {
    expect(precacheUrls(SCOPE, ['index.html', 'assets/a.js'])).toEqual([INDEX, SCOPE + 'assets/a.js']);
    expect(precacheUrls('https://example.com/', ['index.html'])).toEqual(['https://example.com/index.html']);
  });
});

describe('页面导航', () => {
  it('网络正常 → 返回网络页面，且不改写预缓存的 index.html', async () => {
    const cache = new MemoryCache();
    await cache.put(INDEX, html('OLD-GOOD'));
    const { d, settle } = deps(cache, async () => html('NEW'));
    const res = await handleNavigation(nav(), d);
    await settle();
    expect(await res.text()).toBe('NEW');
    expect(await (await cache.match(INDEX))!.text()).toBe('OLD-GOOD');
  });

  for (const status of [404, 500]) {
    it(`HTTP ${status} → 回退到已缓存页面，缓存不被污染`, async () => {
      const cache = new MemoryCache();
      await cache.put(INDEX, html('OLD-GOOD'));
      const { d, settle } = deps(cache, async () => html('ERROR', status));
      const res = await handleNavigation(nav(), d);
      await settle();
      expect(res.status).toBe(200);
      expect(await res.text()).toBe('OLD-GOOD');
      expect(await (await cache.match(INDEX))!.text()).toBe('OLD-GOOD');
    });
  }

  it('网络拒绝（离线）→ 返回已缓存页面', async () => {
    const cache = new MemoryCache();
    await cache.put(INDEX, html('OLD-GOOD'));
    const { d } = deps(cache, async () => {
      throw new TypeError('Failed to fetch');
    });
    expect(await (await handleNavigation(nav(), d)).text()).toBe('OLD-GOOD');
  });

  it('无缓存 + 网络拒绝 → 返回可读的离线提示页（不会是 undefined）', async () => {
    const { d } = deps(new MemoryCache(), async () => {
      throw new TypeError('Failed to fetch');
    });
    const res = await handleNavigation(nav(), d);
    expect(res).toBeInstanceOf(Response);
    expect(res.status).toBe(503);
    expect(await res.text()).toContain('Pain Map');
  });

  it('无缓存 + HTTP 500 → 原样返回服务器错误响应', async () => {
    const { d } = deps(new MemoryCache(), async () => html('ERROR', 500));
    const res = await handleNavigation(nav(), d);
    expect(res.status).toBe(500);
  });
});

describe('静态资源', () => {
  const asset = () => new Request(SCOPE + 'assets/index-abc.js');

  it('缓存命中 → 不访问网络', async () => {
    const cache = new MemoryCache();
    await cache.put(asset(), new Response('CACHED'));
    let called = false;
    const { d } = deps(cache, async () => {
      called = true;
      return new Response('NET');
    });
    expect(await (await handleAsset(asset(), d)).text()).toBe('CACHED');
    expect(called).toBe(false);
  });

  it('未命中 → 网络成功的响应写入缓存（纳入 waitUntil）', async () => {
    const cache = new MemoryCache();
    const { d, settle } = deps(cache, async () => new Response('NET'));
    expect(await (await handleAsset(asset(), d)).text()).toBe('NET');
    await settle();
    expect(await (await cache.match(asset()))!.text()).toBe('NET');
  });

  it('未命中 + 网络错误响应 → 不写入缓存', async () => {
    const cache = new MemoryCache();
    const { d, settle } = deps(cache, async () => new Response('NOPE', { status: 404 }));
    expect((await handleAsset(asset(), d)).status).toBe(404);
    await settle();
    expect(await cache.match(asset())).toBeUndefined();
  });

  it('未命中 + 离线 → 返回 504 响应而不是抛错', async () => {
    const { d } = deps(new MemoryCache(), async () => {
      throw new TypeError('Failed to fetch');
    });
    expect((await handleAsset(asset(), d)).status).toBe(504);
  });
});

describe('离线提示页', () => {
  it('三语都有', async () => {
    const text = await offlineResponse().text();
    expect(text).toContain('离线');
    expect(text).toContain('offline');
    expect(text).toContain('オフライン');
  });
});
