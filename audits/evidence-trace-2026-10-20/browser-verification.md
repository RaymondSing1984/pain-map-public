# 脚本 HTTP 403 的浏览器补核（2026-10-21）

用户确认正常浏览器可打开 NICE、NHS inform。随后在正常浏览器中实测，两站可读取原文，无需更换来源、绕过验证或修改网站配置。脚本访问仍可能被拒绝；具体触发规则未知，不能认定是请求过多、地区限制或 IP 封禁。

> 下述 130 条是初次补核范围。医疗正文修订后，03:18 UTC 最新报告实际复用 120 条，完整结果为 825 通过、0 失败、0 受阻待核对、59 跳过；见 [当前修订](../medical-content-revision-2026-10-21.md)。

> 2026-10-22 复核：120 条受阻引用（15 页、69 组摘录 / 锚点）重新在浏览器中核对，全部匹配；当前 `browser-verification.json` 为该次结果。详见 [全站出处复核](../verification-recheck-2026-10-22.md)。核对脚本现在也包含精细地图的出处，全站报告需加 `--skip detail/`。

## 初次补核方法

先由 `npm run verify:evidence -- --browser-queue` 从上次受阻报告生成去重待办。本轮 130 条受影响引用来自 16 页，去重后为 78 组完整摘录 / 锚点。逐页正常导航，在页面 DOM 段落和列表中匹配完整摘录，仅规范空白和英文弯引号；NICE 同时检查具体推荐条款的元素 ID。NHS inform 视频配套文字可能默认隐藏，也纳入页面 DOM 的段落/列表检查；不通过视频画面或页面标题推断原句存在。

78 组均匹配通过，覆盖全部 130 条引用。结果见 [browser-verification.json](browser-verification.json)。只保存内容指纹、来源 URL、实际核对时间、摘录和锚点匹配布尔值，不保存整页原文、cookies 或其他凭据。

## 后续怎么运行

```bash
# 常规联网核对：访问受阻单列 blocked，仍以非零退出，不算通过
npm run verify:evidence

# 根据上次报告生成临时浏览器待办（不重新请求网站、不改写报告）
npm run verify:evidence -- --browser-queue

# 由正常浏览器逐条核对 browser-queue.json 中的 quote / anchor，
# 将实测结果保存为 BrowserPageResult[] 格式，再显式导入
npm run verify:evidence -- --browser-results audits/evidence-trace-2026-10-20/browser-verification.json
```

浏览器检查是单独的一步，npm 脚本不会自动启动或控制浏览器。待办内每条 `id` 是来源 URL、完整摘录、锚点的 SHA-256 指纹，导入时必须原样带回。结果格式由 [browser-evidence.ts](../../scripts/browser-evidence.ts) 的 `BrowserPageResult` 定义：每页包含 `source`、实际 `url`、ISO `checkedAt` 及逐条 `checks: { id, quoteFound, anchorFound }[]`。只有在实际完成 DOM 检查后才能填写布尔值。

浏览器结果仅在同一来源页面、同一内容指纹且 24 小时内有效，必须显式通过参数导入；过期或数据改动后需重新核对。导入只用于 HTTP 401/403/429 或网络错误的补核，不能覆盖已成功取回页面上的摘录/锚点不匹配。浏览器返回不匹配仍记 `fail`，没有可用结果则记 `blocked`；两者均使脚本非零退出。

最终报告中 `method: browser`、`browserCheckedAt` 与原脚本 HTTP 状态均保留，因此不把浏览器成功误报为脚本网络访问已恢复。原有 `none` 和有机器人验证的指南页仍跳过，不因这次补核提升支持程度。
