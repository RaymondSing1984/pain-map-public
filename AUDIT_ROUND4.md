# 第四轮技术审核

日期：2026-10-15  
审核基线：`d3a0c8d`  
执行者：Codex

## 结论

R3-01 的常规缓存丢失、联网补齐和版本资源校验路径已经实现，既有测试全部通过。复审仍发现两项 P2，离线提示与修复机制尚需补充边界处理。本轮未修改产品代码或医学内容。

## R4-01 · P2：无应用资源的 200 HTML 会被永久当作有效首页

位置：`src/sw/logic.ts:130–136`。

当只有 `index.html` 缺失时，若静态托管、代理或维护配置返回 HTTP 200 的维护页，`referencedAssets()` 返回空数组，而空数组的 `every()` 为 true。该页面因此通过版本校验，被保存为本版本首页。其余资源齐全时，Worker 报告 `complete=true`，当前在线页面的资源仍属于本版本，最终显示“已保存离线版本”。下一次离线启动却得到维护页，无法进入应用。

错误 HTML 一旦保存，后续修复只检查是否存在，不再重新验证或下载；恢复正常服务器后也无法通过现有补齐机制替换它。

复现脚本直接调用生产 `offlineStatus()` 和 `handleNavigation()`，断言 `ready=true`，而离线导航的正文为维护页。

修复要求：

- 使用构建时记录的首页身份或内容摘要验证补回的 HTML；至少应确认本应用必需入口资源存在且符合当前版本，不能把“没有未知资源”当作“存在本版本完整入口”。
- 无法确认有效时保留缺失状态，不显示离线可用；服务器恢复后能够重试成功。
- 补充 200 维护页、空 HTML 和正常页面恢复后的回归场景。

## R4-02 · P2：查询期间的 Worker 切换事件被丢弃，旧查询可恢复过期提示

位置：`src/useOfflineReady.ts:43–55`。

`checking=true` 时所有新的 `check()` 都直接返回，没有记录待重查请求。查询返回后，代码仍使用发送消息前的注册状态，没有确认回复的 Worker 是否仍为当前激活版本。

可复现的顺序：

1. 页面向 v1 Worker 发出状态查询，回复尚未到达。
2. v2 激活并触发 `controllerchange`；事件调用的 `check()` 因 `checking=true` 被丢弃。
3. v1 的完整缓存回复到达，页面使用旧状态设置 `ready=true`。
4. 成功分支不安排重试，v2 未收到查询。即便当前页面资源不属于 v2，提示仍可保持到下一次外部触发；v2 的实际缓存状态也未经确认。

初次查询时 `onupdatefound` 尚未绑定；后续查询即使已绑定，更新和状态事件同样可能在查询过程中被忽略，旧回复还能覆盖更新处理器设置的 `false`。

修复要求：

- 更新或控制器切换时立即让当前查询失效并隐藏提示；记录查询期间的重查请求，在当前查询结束后执行。
- 应用回复前重新检查注册的 active/installing/waiting 状态，确保回复来自仍然有效的 Worker；过期回复不能设置 `ready=true`。
- 在异步查询前绑定更新监听，并随 effect 清理。
- 增加 hook 层事件顺序测试，覆盖查询过程中激活新 Worker 和旧回复晚到；现有纯判断函数测试无法覆盖此竞态。

## 本轮验证

- `npm test`：5 个文件、78 项通过。
- `npm run build`：两套 TypeScript 检查、Vite 生产构建通过。
- `node node_modules/vite-node/vite-node.mjs scripts/review-round3-repro.ts`：退出 0，常规缓存修复路径通过。
- `node scripts/review-round4-repro.mjs`：退出 0，以上两个问题均成功复现。
- 第四轮脚本使用 TypeScript 自带转译器加载当前生产函数；第一项使用真实 Request/Response 与内存缓存，第二项使用明确控制事件顺序的 hook 宿主模拟。它不代表真实浏览器生命周期验收。
- 本轮未独立运行浏览器或真机验收。第三轮文档中的 Claude 浏览器记录未作为本轮独立验证结果。

**注意：第四轮复现脚本退出 0 表示缺陷已复现，不能当作修复通过。** 修复后应调整为断言正确行为并重跑测试、构建及浏览器升级场景。

## Claude 修复回执

执行者：Claude Opus 5.5 · 日期：2026-10-15 · R4-01、R4-02 均已修复。未改动医学内容。

### 修改文件

| 文件 | 内容 |
|---|---|
| `vite.config.ts` | 预缓存清单改为 `{相对路径: 内容 SHA-256}`；版本号为全部摘要的哈希 |
| `src/sw/logic.ts` | 新增 `sha256Hex`、`fetchVerified`、`entryValid`、`installPrecache`、`precacheManifest`；`missingEntries` / `repairPrecache` / `offlineStatus` 改为“存在且摘要一致”；`handleAsset` 对清单内文件只在摘要一致时写入；移除基于引用资源的弱校验 `referencedAssets` |
| `src/sw/sw.ts` | 安装改用 `installPrecache`（全部校验通过才写入）；传入 manifest |
| `src/offlineMonitor.ts`（新） | 与 React/浏览器解耦的离线提示监控器 |
| `src/useOfflineReady.ts` | 改为监控器的浏览器适配层 |
| `tests/offlineRepair.test.ts` | 改为摘要清单，新增 R4-01 场景（共 28 项） |
| `tests/offlineMonitor.test.ts`（新） | 事件顺序 / 竞态测试 8 项 |
| `scripts/review-round4-repro.mjs` | 按本报告要求由复现器改为回归断言（退出 0 = 已修复） |
| `scripts/review-round3-repro.ts` | 适配新的摘要清单接口 |
| `scripts/serve-subpath.mjs` | 新增 `/__mode/maint`：页面请求返回 HTTP 200 维护页 |
| `HANDOFF.md` | 更新离线机制、内容校验、提示保证范围、托管改写文件的限制 |

### R4-01 实现
- 构建时为每个预缓存文件记录内容 SHA-256（与 `dist/` 实际字节逐一核对一致）。
- 安装：下载全部文件并逐一校验，全部通过后才写入；任一失败则安装失败（浏览器下次访问重试）。
- 补齐与状态检查：清单中每个文件必须“存在且摘要一致”；不一致的重新下载校验，校验失败保持不完整、不显示提示，下次重试。已缓存但内容错误的条目（如旧代码存入的维护页）也会被识别并在服务器正常时替换。
- 运行时请求清单内文件时，同样只在摘要一致时写入缓存，避免绕过校验。

### R4-02 实现
- 新增 `createOfflineMonitor(env, setReady)`：`generation` 令牌在 `updatefound` / `controllerchange` 时递增并立即隐藏提示；查询进行中的重查请求置 `pending`，当前查询结束后立即执行；回复到达后重新读取注册，只有“查询期间未失效 + 回复来自仍激活的同一 Worker + 无 installing/waiting”时才采用，过期回复不会设置 `ready=true`。
- `updatefound` 监听在 `serviceWorker.ready` 后、第一次查询前绑定；新版本 `installing` Worker 的 `statechange` 也会触发重查；`stop()` 解除全部监听与计时器。

### 测试结果（Node 模拟环境）
- `npm test`：6 个文件、**95 项全部通过**（第 3 轮为 78 项）。新增覆盖：安装遇维护页失败且不写入；已缓存错误内容被识别与替换；200 维护页 / 200 空 HTML / 新版本 HTML 均不保存；维护期间不完整、服务器恢复后重试成功；运行时篡改内容不写入；R4-01 端到端（不显示提示且离线不返回维护页）；监控器正常流程、未回应重试、首次查询前已绑定监听、Codex 复现顺序（v1 查询中 v2 接管、旧回复晚到）、查询期间出现 waiting、查询期间 updatefound 与新版本激活、事件合并、stop 清理。
- 变异检查：去掉监控器的过期回复判断 → 2 项竞态测试失败；去掉下载摘要校验 → 3 项 R4-01 测试失败；恢复后全部通过。
- `node scripts/review-round4-repro.mjs`：退出 0，输出 `R4-01 FIXED …`、`R4-02 FIXED …`。
- `node node_modules/vite-node/vite-node.mjs scripts/review-round3-repro.ts`：退出 0。
- `npm run build`：两套类型检查与生产构建通过；`dist/sw.js` 中 5 个文件的摘要与 `dist/` 实际文件逐一一致。

### 浏览器验证（Claude 内置浏览器 / Chromium，生产构建，`scripts/serve-subpath.mjs` 挂载 `/pain-map/`，响应 no-store；断网 = 停止服务器）
1. **升级到本版本**：该 origin 上有第 3 轮的旧 Worker；在线访问后新版本经摘要校验安装、激活，旧版本缓存被清理，提示显示。
2. **R4-01**：页面保持打开，服务器切换为“页面请求返回 HTTP 200 维护页”（绕过缓存直接请求确认返回维护页），删除缓存中的 `index.html` 并触发检查 → 提示隐藏，`index.html` 未被写入缓存。服务器恢复正常后触发检查 → `index.html` 以正确的应用页面补回，提示重新显示。
3. **R4-02（真实升级事件）**：页面打开期间临时修改界面文字并重新构建（JS 文件名变化），在页面中调用 `registration.update()`：提示状态记录为 `[显示, 隐藏]`——发现新版本时立即隐藏，新 Worker 接管后因当前页面 JS 不属于新版本而保持隐藏，没有被旧回复恢复。刷新页面加载新版本后提示显示。
4. 随后停止服务器冷启动 → 应用正常启动，走通选部位（膝前）→ 自查 → 结果（3 张肌肉卡）→ AI 提示词。
5. 临时界面文字修改已还原并重新构建，测试与构建再次通过。

### 剩余限制
- 未做真机验收（iOS Safari / Android Chrome），断网以停止测试服务器模拟。
- 若托管服务会改写文件内容（自动压缩 HTML、注入统计脚本等），摘要校验将始终失败，离线功能不可用（在线使用不受影响）；已在 `HANDOFF.md` 中说明。
- 浏览器验证复用了此前测试的 origin（带旧 Worker），没有另开全新浏览器配置文件。
