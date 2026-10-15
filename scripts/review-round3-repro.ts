/**
 * 第三轮审查 R3-01 的回归检查（原为 Codex 编写的历史缺陷复现器，修复后按其要求改为回归断言）。
 * 从项目根目录运行：node node_modules/vite-node/vite-node.mjs scripts/review-round3-repro.ts
 * 退出 0 表示：缓存被清空后，一次在线导航即可在后台恢复首页缓存，随后断网仍能打开应用（缺陷已修复）。
 * 使用生产核心函数和真实 Request/Response；内存缓存不代表真实浏览器生命周期（浏览器验收见 docs/audits/AUDIT_ROUND3.md 回执）。
 * 完整的单元测试见 tests/offlineRepair.test.ts。
 */
import assert from 'node:assert/strict';
import { handleNavigation, precacheManifest, repairPrecache, sha256Hex, type CacheLike, type Deps } from '../src/sw/logic';

const scope = 'https://example.test/pain-map/';
const indexUrl = new URL('index.html', scope).href;
const APP_HTML = '<html>ONLINE APP</html>';
// 构建时清单：首页内容摘要（R4-01 之后补齐会校验摘要）
const manifest = precacheManifest(scope, { 'index.html': await sha256Hex(APP_HTML) });
const entries = new Map<string, Response>();
const key = (r: RequestInfo | URL) => (typeof r === 'string' ? r : r instanceof URL ? r.href : r.url);
const cache: CacheLike = {
  async match(r) {
    return entries.get(key(r))?.clone();
  },
  async put(r, response) {
    entries.set(key(r), response.clone());
  },
};
let online = false;
const fetchFn = async () => {
  if (!online) throw new TypeError('Simulated network failure');
  return new Response(APP_HTML, { headers: { 'Content-Type': 'text/html' } });
};
const background: Promise<unknown>[] = [];
const deps: Deps = {
  cache,
  indexUrl,
  fetch: fetchFn,
  waitUntil: p => void background.push(p),
  repair: () => repairPrecache(cache, manifest, fetchFn),
};

await cache.put(indexUrl, new Response('<html>CACHED APP</html>'));
const baseline = await handleNavigation(new Request(scope), deps);
assert.equal(baseline.status, 200);
assert.equal(await baseline.text(), '<html>CACHED APP</html>');
console.log('CONTROL: existing cached homepage works offline (200).');

// 模拟已安装后缓存被删除；不重新安装、不注销注册。
entries.clear();
online = true;
const revisit = await handleNavigation(new Request(scope), deps);
assert.equal(revisit.status, 200);
await Promise.all(background);
assert.ok(await cache.match(indexUrl), 'online navigation should restore the missing homepage cache');
console.log('FIXED: online navigation restores the missing homepage cache in the background.');

online = false;
const offline = await handleNavigation(new Request(scope), deps);
assert.equal(offline.status, 200);
assert.equal(await offline.text(), '<html>ONLINE APP</html>');
console.log('FIXED: next offline navigation returns the application (200).');
console.log('LIMIT: UI ready-state and real Service Worker lifecycle are verified separately in the browser.');
