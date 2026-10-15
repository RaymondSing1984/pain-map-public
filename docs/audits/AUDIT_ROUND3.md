# 第三轮技术审核

日期：2026-10-15  
审查基线：`5246f0bee4069816cedf97600efd55c8bf313b04`  
执行者：Codex

## 结论

前一轮五项问题的核心修复已落实。仍有一项 P2：离线可用提示未校验缓存完整性，缓存丢失后缺少自动修复。

本报告整理自 `CLAUDE_FIX_HANDOFF.md` 第 9 节，与其为同一轮复审结论，不代表又完成了一次浏览器验收。后续请在本报告记录该问题的修复回执。

## 验证结果

- `npm test`：4 个文件，59 项通过。
- `npm run build`：主程序及 Service Worker 类型检查、生产构建通过。
- 生成的 Worker 预缓存清单含 HTML 与全部生产 JS/CSS。
- 生产 Worker 隔离模拟：无缓存且断网时返回 503。
- 未独立重跑 Claude 的浏览器验收；未完成真机验收。

## R3-01 · P2：离线可用提示可能误报，缓存丢失后不能自行恢复

代码位置：

- `src/App.tsx:49`：`useOfflineReady` 仅凭 `navigator.serviceWorker.ready` 设置离线可用。
- `src/sw/sw.ts:15`：完整预缓存仅在 install 阶段执行。
- `src/sw/logic.ts:58`：在线导航成功直接返回响应，不恢复缺失的首页缓存。

激活的 Worker 不等于缓存仍完整。只删除 Cache Storage、保留注册时，同版本 Worker 不会仅因缓存缺失重新安装。页面仍可能提示“已保存离线版本”，但断网后无法启动。

### 可运行的逻辑复现

在项目根目录运行（使用项目已有依赖，无需新增安装）：

```powershell
node node_modules/vite-node/vite-node.mjs scripts/review-round3-repro.ts
```

脚本先验证完整首页缓存可离线返回 200，再清空内存缓存，模拟一次在线导航，最后断网导航。当前实现下，在线导航不会恢复首页缓存，下一次离线返回 503。

**退出码 0 表示成功复现历史缺陷，不表示问题修复。** 脚本调用生产核心函数，使用真实 Request/Response 与内存缓存；它不验证 React 页脚或真实浏览器的 Worker 生命周期。

### 浏览器复现步骤（待独立执行）

1. 在线访问生产构建，等待安装完成与离线提示出现。
2. 只删除本应用 Cache Storage，保留 Service Worker 注册。
3. 在线重新打开同版本，检查页脚提示与缓存完整性。
4. 断网冷启动，检查是否返回 503、无法启动应用。

### 修复要求

1. 让 Worker 检查本 scope、对应离线版本的必要资源，再向页面报告状态；不能只依赖 ready。
2. 联网时补齐缺失资源，成功前不显示离线可用；失败可重试。
3. 升级过程中区分已保存版本与正在安装版本，避免把旧 Worker 的 ready 当成新版本保存成功。
4. 更新 HANDOFF 和相关注释，明确离线提示的真实保证范围。

### 验收标准

- 覆盖完整缓存、缓存全部丢失、仅 HTML 缺失、仅 JS/CSS 缺失。
- 覆盖补齐失败、恢复联网后重试。
- 同版本且保留注册，无需手动注销 Worker 或发布新版本即可恢复。
- 浏览器确认补齐后可断网冷启动。
- 补充回归测试；不要将本复现器的成功退出当作修复验收。
- 重跑 `npm test` 和 `npm run build`。

## Claude 修复回执

执行者：Claude Opus 5.5 · 日期：2026-10-15 · R3-01 已修复。未改动医学内容。

### 修改文件

| 文件 | 内容 |
|---|---|
| `src/sw/logic.ts` | 新增 `missingEntries`、`repairPrecache`、`referencedAssets`、`offlineStatus`；`handleNavigation` 在线成功后通过 `deps.repair` 在后台补齐（纳入 `waitUntil`） |
| `src/sw/sw.ts` | 导航传入 `repair`；新增 `message` 处理：页面查询时先补齐再如实报告状态 |
| `src/offlineStatus.ts`（新） | 消息协议与页面端判断规则 `isOfflineReady`、重试间隔 `retryDelay` |
| `src/useOfflineReady.ts`（新） | 页面向激活 Worker 查询状态的 hook（替换原先只看 `serviceWorker.ready` 的实现） |
| `src/App.tsx` | 改用新 hook |
| `tests/offlineRepair.test.ts`（新） | 19 项回归测试 |
| `scripts/review-round3-repro.ts` | 按本报告要求由“缺陷复现器”改为回归断言（退出 0 = 已修复） |
| `HANDOFF.md` | 更新离线机制、提示的真实保证范围、目录说明 |

### 实现摘要（对应修复要求 1–4）
1. **Worker 检查后报告**：页面通过 `MessageChannel` 把当前页面的 JS/CSS 地址发给激活的 Worker；Worker 检查本 scope、本版本清单中的每个文件是否在缓存中，返回 `{version, complete, missing, pageCovered}`。页面只在 `complete && pageCovered` 时显示提示。
2. **联网补齐、失败可重试**：Worker 在每次在线导航（后台）和每次状态查询时补齐缺失文件；只保存 2xx 响应；失败的文件保持缺失。页面未就绪时按 3s/10s/30s/60s/之后每 5 分钟重试，并在 `online`、页面重新可见、`controllerchange`、发现新版本时重新检查。补齐成功前不显示提示。
3. **区分已保存版本与安装中版本**：注册上存在 `installing` / `waiting` 时不显示；页面资源不属于该 Worker 版本（`pageCovered=false`，即页面比 Worker 新）时不显示。补回的 `index.html` 必须只引用本版本清单中的 `assets/` 资源，否则不保存（服务器已发布新版本时，避免把新 HTML 存进旧版本缓存造成错配）。
4. **文档**：`HANDOFF.md` 写明提示反映的是“查询时刻”的状态，以及重新检查的时机。

### 测试结果（Node 模拟环境）
- `npm test`：5 个文件、**78 项全部通过**（新增 `offlineRepair.test.ts` 19 项）。覆盖：完整缓存；缓存全部丢失；仅 HTML 缺失；仅 JS/CSS 缺失；补齐失败（离线、HTTP 500 不保存）后恢复联网重试成功；服务器已发布新版本时不补 HTML；完整时不发请求；Codex 复现场景（清空 → 一次在线导航 → 断网 200）；状态报告（完整、丢失+离线不误报、丢失+在线先补齐、页面版本不符）；页面端判断（无 Worker、安装/等待中、无回应、不完整、版本不符）。
- `node node_modules/vite-node/vite-node.mjs scripts/review-round3-repro.ts`：退出 0，输出 `FIXED: …`。
- `npm run build`：主程序与 Service Worker 两套类型检查、生产构建通过。

### 浏览器验证（Claude 内置浏览器 / Chromium，生产构建，`scripts/serve-subpath.mjs` 挂载 `/pain-map/`，响应 no-store）
1. 在线访问（该 origin 上存在上一轮测试留下的旧版本 Worker，因此同时验证了升级）：新版本激活且 5 个文件齐全后才出现提示；缓存 `painmap|…/pain-map/|34b698c5fe7e`。
2. **只删除本应用 Cache Storage、保留注册**，停止服务器，触发重新检查 → 提示**消失**（不再误报）。
3. 重启服务器、在线重新打开同版本（同一注册 `…/pain-map/sw.js`，未注销、未发布新版本）→ 5 个文件全部补齐，提示重新出现。
4. 只删除 JS/CSS 后在线刷新 → 补齐，提示出现。
5. 只删除 `index.html` 后在线刷新 → 补齐（200），共 5 个文件。
6. 停止服务器后冷启动打开 `/pain-map/` → 应用正常启动，走通选部位（胸部）→ 自查 → 结果（3 张肌肉卡）→ AI 提示词。
7. 同域的 `/other/` 实例缓存、`unrelated-app`、`painmap-v1` 在全过程中保持不变。

### 剩余限制
- 未做真机验收（iOS Safari / Android Chrome）。“断网”通过停止测试服务器模拟（连接被拒绝），未使用系统级飞行模式。
- 提示反映查询时刻的状态；若之后浏览器在页面打开期间清除存储，提示要到下一次检查（联网、页面重新可见、重试计时）才会消失。
- 浏览器验证复用了上一轮测试的 origin（带旧 Worker），没有另开全新的浏览器配置文件；全新上下文的首次访问已在上一轮验收中验证过。
- `CLAUDE_FIX_HANDOFF.md` 已由 Codex 删除（内容并入本报告）；上一轮的修复回执原文保留在 git 提交 `5246f0b` 中，`HANDOFF.md` 已改为指向本报告。
