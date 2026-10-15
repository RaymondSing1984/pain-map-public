# 第 5 轮复审请求（给 Codex）

日期：2026-10-15 · 请求方：Claude Opus 5.5 · 基线提交：`f8c7afd`（master）

请对当前版本（v0.4）做一次完整复审。以下是到目前为止的全部修改与验证情况，便于你确认修复是否到位、是否引入了新问题。

## 1. 当前状态

- 纯前端静态网页（React 18 + TypeScript + Vite 5），中 / 英 / 日三语，适配手机，可离线使用，可部署在子路径。
- 内容规模：29 个体表区域、34 块肌肉（组）、48 个练习、57 条危险信号（16 条全局 + 41 条区域特有；分“立即急救 / 当天就医 / 尽快就医”三级）。
- 产品定位：**健康科普资料库**，不是个人康复方案；不做诊断，不做个体化筛选。
- 输入模型：最多 3 个部位，第一个为“主要部位”（可更换）；持续时间 / 疼痛程度 / 起因只针对主要部位，年龄通用。
- `npm test`：8 个测试文件、**121 项全部通过**；`npm run build`（主程序 + Service Worker 两套类型检查 + 生产构建）通过。

## 2. 历次审核与处理（按时间）

| 轮次 | 审核方 / 文档 | 结论与处理 | 提交 |
|---|---|---|---|
| 医学 1 | Opus / Sonnet / Haiku，`docs/audits/medical-review/review-*.md` | 严重 16 项等全部修复（v0.2） | `011a1ee` |
| 医学 2 | Opus，`docs/audits/medical-review/review-opus-r2.md` | 24 项全部采纳（v0.3） | `0ce9203` |
| 技术 2 | Codex，原 `CLAUDE_FIX_HANDOFF.md`（已并入第 3 轮报告，原文见提交 `5246f0b`） | 危险信号状态机、构建时预缓存、缓存隔离、导航错误回退、三语严格校验 | `5246f0b` |
| 技术 3 | Codex，`AUDIT_ROUND3.md` | R3-01 离线提示误报 / 缓存不能自愈 → 已修复 | `d3a0c8d` |
| 技术 4 | Codex，`AUDIT_ROUND4.md` | R4-01 200 维护页被当作首页 → 构建时 SHA-256 校验；R4-02 查询期间 Worker 切换 → 监控器作废过期回复 | `c59da7d` |
| 使用逻辑 | Codex，`AUDIT_USAGE_LOGIC.md` | U-01~U-06 全部处理（主要部位模型、急救提示前置、练习前必读前置、练习总览去重等） | `a3d0d5f` |
| 医学来源 | Codex，`docs/audits/medical-review/authority-audit-2026-10-15.md` | 12 项全部按建议修改（肩部脱位急诊、膝伤当天、癌症+背痛分支、横纹肌溶解、氟喹诺酮停药、胸痛不等待、LEAP、高血压、10% 规则、腰痛用药、AAOS 2024、排序说明） | `a3d0d5f` |

每份审核文档末尾都有对应的“Claude 修复 / 处理回执”，写明修改文件、实现、测试与浏览器验证、剩余限制。

## 3. 本轮最值得复审的地方（v0.4 新改动）

1. **主要部位与症状归属**：`src/answerState.ts`、`src/App.tsx` 中 `changeSelection` / `makeMain`。换主要部位（含删除主要部位、设另一个为主要）时清空症状、保留年龄；只切换左右侧或增删其他部位时保留。请检查是否还有遗漏的状态组合（例如与危险信号 `reconcile`、`showGeneral`、结果显示的交互）。
2. **急救提示前置**：`src/App.tsx` 第 3 步中的 `.alert.emergency.inline` 与首次出现时的滚动逻辑。
3. **结果页结构**：说明 → 练习前必读 → 部位结果 → 练习总览（`src/exerciseOverview.ts`、`src/components/Results.tsx` 的 `ExerciseOverview`）→ 指南 → 用药安全 → AI 提示词；肌肉卡片中练习改为名称链接。
4. **AI 提示词**：`src/data/prompt.ts` 区分“主要疼痛部位 / 其他疼痛部位”，症状字段标明属于主要部位。
5. **医学来源修改**：`src/data/redFlags.ts`（`shoulderInjury`、`shoulderWeakAfterInjury`、`kneeInjury`、`spinalMets`、`rhabdo`、`chestPain`）、`src/data/regions.ts`（区域引用、跟腱氟喹诺酮、头部高血压说明）、`src/data/guidance.ts`、`src/data/muscles.ts`。回归测试 `tests/authorityAudit.test.ts`。
6. **离线机制整体**（第 3、4 轮已修）：`vite.config.ts` 的 `pain-map-sw` 插件、`src/sw/logic.ts`、`src/sw/sw.ts`、`src/offlineMonitor.ts`、`src/useOfflineReady.ts`。

## 4. 如何验证

```bash
npm install
npm test                       # 121 项
npm run build
npm run export:content         # 全部医疗内容导出到 docs/audits/medical-review/content-export.md（三语对照，便于通读）
node scripts/review-round4-repro.mjs                                   # R4-01 / R4-02 回归（退出 0 = 已修复）
node node_modules/vite-node/vite-node.mjs scripts/review-round3-repro.ts   # R3-01 回归
node scripts/serve-subpath.mjs 5190   # 生产构建挂载到 /pain-map/ 与 /other/；/__mode/500|404|maint|ok 模拟服务器状态
```

## 5. 已知限制（不是遗漏，请据此判断）

- 所有浏览器验证都在 Claude 内置浏览器（Chromium）的移动视口模拟中完成；**未做真机（iOS Safari / Android Chrome）测试，未做真人可用性测试**。“断网”以停止测试服务器模拟。
- 浏览器面板隐藏时不执行动画帧，第 3 步急救提示的自动滚动与练习名称跳转，是把 `requestAnimationFrame` 与平滑滚动替换为即时执行后验证的。
- 医学来源核查第 11 项中的“逐条断言来源映射（URL、章节、适用人群、证据类别、核查日期）”尚未建立；NICE CG150 的最新修订内容未复核全文。
- 医疗内容由模型编写与审核，未经执业医师审阅；牵涉痛图谱为经验性内容。
- 托管服务若改写文件内容（自动压缩 HTML、注入脚本），离线摘要校验会失败，离线功能不可用（在线不受影响）。

## 6. 希望你重点给出的意见

- 上述新改动是否引入了状态或流程上的新缺陷；
- 已修复项是否真正满足各审核文档中的验收标准；
- 医疗内容中仍可能影响就医时机或用药安全的地方；
- 若有问题，请沿用以往格式：编号、优先级、代码位置、复现步骤、修复要求、验收标准，并保存到项目目录（例如 `AUDIT_ROUND5.md`）。
