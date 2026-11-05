# 脚本访问受阻的引用：交给正常浏览器补核（2026-11-05）

`npm run verify:evidence`（含精细地图）共 1440 条：1236 通过、11 失败、137 受阻、56 跳过。
11 条失败来自 NHS PAD / 骨质疏松两页改版，已在本分支另行修正（不在本清单内）。

137 条受阻（NICE HTTP 403、NHS inform 403、StatPearls reCAPTCHA、Leeds 连接失败）
去重后为 **19 页、81 组摘录/锚点**，见 [browser-queue.json](browser-queue.json)。
完整脚本报告见 [verification.json](verification.json)。

## 给核对者（agy）

1. 在正常浏览器中逐页打开 `browser-queue.json` 的每个 `url`。不要绕过验证码或登录。
2. 对每条 `checks[]`：
   - 在页面 DOM 的段落/列表中查找完整 `quote`，只规范空白和英文弯引号。
   - 有 `anchor` 时检查该元素 ID 是否存在。
3. 把结果写成 `browser-verification.json`，格式为 `BrowserPageResult[]`（见 [scripts/browser-evidence.ts](../../scripts/browser-evidence.ts)）：

```json
[{ "source": "nice-cg150", "url": "<实际打开的网址>", "checkedAt": "<ISO 时间>",
   "checks": [{ "id": "<原样带回>", "quoteFound": true, "anchorFound": true }] }]
```

- `id` 必须原样带回；只有实际完成 DOM 检查后才能填写布尔值。
- 找不到就填 `false`，并另附该页现在的对应原文，方便改引用。
- 结果只在 24 小时内有效，核对完请尽快交回。

## 结果（2026-11-05）

- agy 交回 [browser-verification-agy.json](browser-verification-agy.json)：19 页、81 条全部填为找到，格式与 id 均与清单一致。
- Claude 在内置浏览器中逐页独立复核（页面 DOM 全文，只规范空白和弯引号，锚点查元素 ID）：
  - NICE、NHS inform、Leeds 共 16 页、75 条全部匹配，与 agy 一致。
  - StatPearls 3 页、6 条：内置浏览器被 reCAPTCHA 拦住；改在用户本人的 Chrome（Claude in Chrome）中打开，验证自动通过后复核，6 条全部匹配。
- 导入文件 [browser-verification.json](browser-verification.json) 为 Claude 复核的 19 页、81 条。
- 导入后：全站报告 883 通过、0 失败、0 受阻、56 跳过；精细地图 501 通过、0 失败、0 受阻。

## 导入

```bash
npm run verify:evidence -- --browser-results audits/browser-queue-2026-11-05/browser-verification.json
```
