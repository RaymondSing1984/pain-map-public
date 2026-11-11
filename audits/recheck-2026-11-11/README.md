# 全站出处复核：AAOS 链接迁移与核对脚本调整（2026-11-11）

时间均为 UTC。本轮只核对“摘录和锚点是否仍在来源页面上”，没有重新评判医学结论。

## 结果

| 报告 | 总数 | 通过 | 失败 | 受阻 | 范围声明 | 其中浏览器补核 |
|---|---|---|---|---|---|---|
| 主站（[verification.json](../evidence-trace-2026-10-20/verification.json)，15:42:05） | 939 | 883 | 0 | 0 | 56 | 121 |
| 精细地图（[verification.json](../detail-map-2026-10-22/verification.json)，15:31:58） | 501 | 501 | 0 | 0 | 0 | 5 |

- **欧盟委员会 112 页面（`emergencyNumbers/10`）时好时坏**：当天前三轮脚本核对通过，15:07–15:31 的几轮脚本拿到的页面里没有原句，15:42 这一轮又通过。失败期间在内置浏览器和用户的 Chrome 里打开该页，原句
  “112 is the European emergency phone number, available everywhere in the EU, free of charge.” 仍在。
  与 [2026-10-22 复核](../verification-recheck-2026-10-22.md)记录的是同一个偶发问题。失败的那几轮没有保存脚本实际收到的页面，原因未查明；之后直接请求该页，返回的是含原句的正常正文。
- 当天共跑了多轮。这台机器到 HSE、Cleveland Clinic、Kenhub、AAPM&R、Europe PMC 的连接不稳定，
  个别轮次有页面连接失败；上表是最后一轮，没有失败和受阻项。

## 改动

1. **AAOS OrthoInfo 搬迁**：`orthoinfo.aaos.org/en/diseases--conditions/...` 现在跳转到 `www.orthoinfo.org`。
   [evidence.ts](../../src/data/evidence.ts) 的 27 个来源链接改为新地址。新地址逐个跟随旧链接跳转取得
   （25 页在 `/bodypart/<部位>/` 下，扭伤拉伤、髂胫束两页在 `/diseases--conditions/sports-injuries/` 下）。
   引用这些页面的 420 条摘录在新地址全部逐字匹配，摘录文字没有改动。
2. **StatPearls 改读镜像**：NCBI Bookshelf 原页面（NBK441828、NBK567762、NBK532279）对脚本和内置浏览器都返回 reCAPTCHA。
   [verify-evidence.ts](../../scripts/verify-evidence.ts) 对 `ncbi.nlm.nih.gov/books/NBK…` 改读 Europe PMC 的 `bookXML` 接口，
   6 条摘录全部匹配。镜像可能比原页面更新得慢，这 6 条本轮**没有**在 NCBI 原页面上核对。
3. **“跳过”改标为“范围声明”**：56 条 `support=none` 都不是医学结论，而是本工具的范围声明
   （练习剂量栏 40 条“本页不提供统一次数、组数或频率……”，肌肉卡片疼痛栏 12 条，用药安全、练习规则、儿童提示、老年提示各 1 条）。
   报告里单独计为 `scope`；`skipped` 只留给有机器人验证、无法自动核对的页面，目前为 0。历史记录里的“56 跳过”指的是同一批条目。
4. **删除 `scripts/collect-browser-evidence.mjs`**：它的 `/report-dom` 收到页面后不比对内容就把所有条目记为“找到”，
   `/refresh-all` 只刷新时间戳。用它产生的结果不能当作核对证据。本轮和 2026-11-05 一轮都没有用它。
   [2026-10-26 交接记录](../release-handover-2026-10-26.md)里指向该脚本的链接因此失效；那一轮用它导入的浏览器结果已被之后两轮独立复核覆盖。

## 浏览器补核

脚本被拦（NICE HTTP 403、NHS inform HTTP 403）或连接失败的 19 页、97 条摘录/锚点，在 Claude 内置浏览器中逐页打开，
对页面 DOM 全文查找完整摘录（只规范空白和英文弯引号），有锚点的检查元素 ID 是否存在。全部匹配，
结果见 [browser-verification.json](browser-verification.json)（格式见 [browser-evidence.ts](../../scripts/browser-evidence.ts)，24 小时内有效）。

| 来源 | 页数 | 条数 |
|---|---|---|
| NICE（CG150、NG19、NG59、NG193、NG226、NG232、NG234） | 7 | 38 |
| NHS inform（膝、颈、肩、背、髋、高尔夫球肘、网球肘练习页，NSAIDs） | 8 | 32 |
| Cleveland Clinic（颈源性头痛、骨髓水肿） | 2 | 21 |
| Leeds Community Healthcare（髌腱病） | 1 | 5 |
| Royal Osteoporosis Society | 1 | 1 |

## 原页面补核（用户本人的 Chrome，15:37–15:38）

内置浏览器被 NCBI 的 reCAPTCHA 拦住；改用 Claude in Chrome 扩展在用户本人的 Chrome 里打开，验证自动通过（没有人工或脚本去完成验证码）。
对页面 DOM 全文查找完整摘录，只规范空白和英文弯引号，7 条全部匹配：

| 页面 | 条数 | 结果 |
|---|---|---|
| NCBI Bookshelf NBK441828（Cervical Radiculopathy） | 2 | 匹配 |
| NCBI Bookshelf NBK567762（Suboccipital Muscles） | 1 | 匹配 |
| NCBI Bookshelf NBK532279（Knee Effusion） | 3 | 匹配 |
| 欧盟委员会 112 页面（`emergencyNumbers/10`，当时脚本报失败） | 1 | 匹配 |

这 7 条没有导入 `verification.json`：StatPearls 6 条脚本已经通过镜像判为通过；欧盟 112 那条在 15:42 的一轮里由脚本直接通过。
脚本只在“受阻”（HTTP 401/403/429、验证页、连接失败）时才采用浏览器结果，“未找到摘录”不会被浏览器结果覆盖。

## 剩余限制

- 欧盟 112 页面对脚本偶发返回非正文页，脚本报失败时需浏览器确认。
- 脚本今后对 StatPearls 只读 Europe PMC 镜像，镜像可能比 NCBI 原页面更新得慢。
- 医疗内容未经执业医师或物理治疗师审阅；标注出处不等于医学批准。

## 复现

```bash
npm run verify:evidence -- --skip detail/ --browser-results audits/recheck-2026-11-11/browser-verification.json
```

```bash
npm run verify:evidence -- --only detail/ --out audits/detail-map-2026-10-22/verification.json --browser-results audits/recheck-2026-11-11/browser-verification.json
```
