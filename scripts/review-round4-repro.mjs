// 第四轮审查 R4-01 / R4-02 的回归检查。
// 原为 Codex 编写的缺陷复现器（退出 0 = 复现成功）；修复后按 docs/audits/AUDIT_ROUND4.md 要求改为断言正确行为：
// 退出 0 表示两个问题均已修复。完整测试见 tests/offlineRepair.test.ts、tests/offlineMonitor.test.ts。
// 运行：node scripts/review-round4-repro.mjs
// 说明：与原脚本相同，使用 TypeScript 自带转译器加载当前生产模块；R4-01 使用真实 Request/Response、
// WebCrypto 与内存缓存；R4-02 使用明确控制事件顺序的模拟环境。不代表真实浏览器生命周期验收。
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

function loadTs(path, dependencies = {}) {
  const source = readFileSync(new URL(path, import.meta.url), 'utf8');
  const code = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS },
  }).outputText;
  const exports = {};
  new Function('require', 'exports', code)(name => {
    assert.ok(name in dependencies, `Unexpected dependency: ${name}`);
    return dependencies[name];
  }, exports);
  return exports;
}

const logic = loadTs('../src/sw/logic.ts');
const rules = loadTs('../src/offlineStatus.ts');
const monitorMod = loadTs('../src/offlineMonitor.ts', { './offlineStatus': rules });

// ===================== R4-01 =====================
const scope = 'https://example.test/pain-map/';
const index = scope + 'index.html';
const js = scope + 'assets/old.js';
const APP_HTML = '<!doctype html><html><script type="module" src="./assets/old.js"></script></html>';
const JS_BODY = 'console.log("app")';
const manifest = logic.precacheManifest(scope, {
  'index.html': await logic.sha256Hex(APP_HTML),
  'assets/old.js': await logic.sha256Hex(JS_BODY),
});
const cached = new Map([[js, new Response(JS_BODY)]]);
const cache = {
  async match(url) {
    return cached.get(typeof url === 'string' ? url : url.url)?.clone();
  },
  async put(url, response) {
    cached.set(typeof url === 'string' ? url : url.url, response.clone());
  },
};
const maintenance = '<!doctype html><html><body>Temporarily unavailable</body></html>';
let serverHtml = maintenance;
const fetchFn = async req => (req.url === index ? new Response(serverHtml, { headers: { 'Content-Type': 'text/html' } }) : new Response(JS_BODY));

const status = await logic.offlineStatus({ cache, manifest, version: 'v1', pageAssets: [js], online: true, fetch: fetchFn });
assert.equal(status.complete, false, '200 maintenance page must not be accepted as index.html');
assert.equal(rules.isOfflineReady({ hasActive: true, updating: false }, status), false);
assert.equal(await cache.match(index), undefined);
const offline = await logic.handleNavigation(new Request(scope), {
  cache,
  indexUrl: index,
  fetch: async () => {
    throw Error('offline');
  },
  waitUntil() {},
});
assert.notEqual(await offline.text(), maintenance);
console.log('R4-01 FIXED: a 200 maintenance page is rejected by the build-time digest; ready=false and offline never serves it.');

serverHtml = APP_HTML; // 服务器恢复正常
const recovered = await logic.offlineStatus({ cache, manifest, version: 'v1', pageAssets: [js], online: true, fetch: fetchFn });
assert.equal(recovered.complete, true);
assert.equal(rules.isOfflineReady({ hasActive: true, updating: false }, recovered), true);
console.log('R4-01 FIXED: after the server recovers, the retry stores the genuine index.html and ready=true.');

// ===================== R4-02 =====================
let ready = false;
const states = [];
const queries = [];
const timers = new Map();
let timerId = 0;
const controllerListeners = new Set();
const updateListeners = new Set();
const v1 = { name: 'v1' };
const v2 = { name: 'v2' };
const reg = {
  active: v1,
  installing: null,
  waiting: null,
  addEventListener: (_, cb) => updateListeners.add(cb),
  removeEventListener: (_, cb) => updateListeners.delete(cb),
};
const env = {
  ready: async () => reg,
  getRegistration: async () => reg,
  query: worker => new Promise(resolve => queries.push({ worker, resolve })),
  setTimeout: fn => (timers.set(++timerId, fn), timerId),
  clearTimeout: id => timers.delete(id),
  onControllerChange: cb => (controllerListeners.add(cb), () => controllerListeners.delete(cb)),
  onOnline: () => () => {},
  onVisible: () => () => {},
};
const monitor = monitorMod.createOfflineMonitor(env, v => {
  ready = v;
  states.push(v);
});
const flush = async () => {
  for (let i = 0; i < 20; i++) await Promise.resolve();
};
monitor.start();
await flush();
assert.equal(updateListeners.size, 1, 'updatefound listener bound before the first query');
assert.equal(queries[0].worker, v1);
// v1 查询进行中，v2 激活并接管页面
reg.active = v2;
controllerListeners.forEach(cb => cb());
await flush();
// v1 的旧回复晚到
queries[0].resolve({ version: 'v1', complete: true, missing: 0, pageCovered: true });
await flush();
assert.equal(ready, false, 'stale v1 reply must not set ready=true');
assert.ok(!states.includes(true));
assert.equal(queries.length, 2, 'the re-check requested during the query must run');
assert.equal(queries[1].worker, v2);
// v2 报告当前页面资源不属于它
queries[1].resolve({ version: 'v2', complete: true, missing: 0, pageCovered: false });
await flush();
assert.equal(ready, false);
assert.equal(timers.size, 1, 'a retry is scheduled');
monitor.stop();
assert.equal(updateListeners.size + controllerListeners.size, 0, 'listeners removed on cleanup');
console.log('R4-02 FIXED: controllerchange during a query invalidates it; the stale v1 reply is ignored, v2 is queried, and a retry is scheduled.');
