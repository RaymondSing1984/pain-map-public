# 全站出处复核（2026-10-22）

对全站主体内容（分诊、处理原则、用药安全、危险信号、练习、肌肉卡片、界面医学文字、部位关联）的 884 条出处重新联网核对。精细地图的出处另有记录，见 [detail-map-2026-10-22](detail-map-2026-10-22/README.md)，不计入本次 884 条。

## 结果

| 结果 | 数量 | 说明 |
|---|---:|---|
| 匹配 | 824 | 704 条脚本逐字核对；120 条脚本受阻（HTTP 403），在内置浏览器中补核 |
| 失败 | 1 | `emergencyNumbers/10`（欧盟委员会 112 页面），见下文 |
| 受阻待核对 | 0 | |
| 跳过 | 59 | 3 条仅指南（JOSPT 页面有机器人验证）、56 条无直接出处，与 10-21 相同，未计入通过 |

最终报告时间：2026-10-22 09:29:40 UTC。原始结果见 [verification.json](evidence-trace-2026-10-20/verification.json)。

与 10-21 的 825 条匹配相比少 1 条，原因只是下面这条欧盟委员会页面；没有发现任何来源原文被修改或删除。

## 浏览器补核

- 脚本受阻的 120 条来自 15 个页面（NICE CG150、NG19、NG59、NG193、NG226、NG232、NG234；NHS inform 的 NSAIDs 页和 7 个练习页），去重后 69 组摘录 / 锚点。
- 2026-10-22 09:13–09:28 UTC 在内置浏览器中逐页打开，在页面 DOM 文本中匹配完整摘录（只规范空白和英文弯引号），NICE 同时检查推荐条款的元素 ID。69 组全部匹配。
- 每条检查的 `id` 由浏览器按与脚本相同的规则计算（来源 URL、完整摘录、锚点的 SHA-256）。前 4 页逐条比对，与待办清单完全一致；其余页面按待办清单的 `id` 记录结果。
- 结果见 [browser-verification.json](evidence-trace-2026-10-20/browser-verification.json)，按脚本规则 24 小时内有效。

## 欧盟委员会 112 页面（1 条失败）

- 引用：急救电话说明中“112 is the European emergency phone number, available everywhere in the EU, free of charge.”（来源 `ec-112`，https://digital-strategy.ec.europa.eu/en/policies/112）。
- 脚本请求得到的是 HTTP 200 的“服务器暂时不可用”页面（Europe Drupal 多语言维护提示），两次重试结果相同，所以判为摘录未找到。
- 同一时间在内置浏览器中打开该页面（2026-10-22 09:13 UTC），原句完整存在，页面内容正常。
- 核对脚本的规则是：浏览器结果只能补核 HTTP 401/403/429 或网络错误，不能覆盖“页面已取回但摘录不匹配”的情况。为保持规则一致，这条在报告中仍记为失败，不改判。
- 处理建议：过一段时间重跑；如果脚本仍持续收到这个维护页，可以考虑让核对脚本把“HTTP 200 的维护页”识别为受阻，再用浏览器结果补核。急救电话内容本身没有变化，不需要改文案。

## 运行方式

```bash
# 全站报告（不含精细地图）
npm run verify:evidence -- --skip detail/
# 根据上面的报告生成浏览器待办
npm run verify:evidence -- --skip detail/ --browser-queue
# 导入浏览器结果后重跑
npm run verify:evidence -- --skip detail/ --browser-results audits/evidence-trace-2026-10-20/browser-verification.json
```

`--skip detail/` 是本次新增的参数：核对脚本现在也包含精细地图的出处，不加这个参数时全站报告会把精细地图一起算进去。

## 限制

摘录匹配只说明来源原文中有这句话，不代表疗效、诊断准确率或个人适用性。医疗内容仍未经执业医师或物理治疗师审阅。
