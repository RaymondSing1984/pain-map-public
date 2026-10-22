# 膝部精细地图 · 出处与核对记录（2026-10-22，阶段 1）

设计见 [docs/detail-map-design.md](../../docs/detail-map-design.md)。本记录只覆盖膝部精细地图（`#/detail/knee`）的医学文字。**内容尚未经执业医师或康复治疗师审阅**；按产品方决定 D3，审阅是公开发布前的门槛，审阅前只在朋友家人范围内试用。

## 范围

| 项目 | 数量 |
|---|---:|
| 子区域 | 8（含“整个膝盖 / 说不清”） |
| 鉴别项 | 11 |
| 必须有出处的条目（`detailCitationKeys`） | 73 |
| 出处（逐条摘录） | 102 |
| 新增来源 | 4：AAOS Collateral Ligament Injuries、Pes Anserine Bursitis、IT Band Syndrome、Arthritis of the Knee |

复用的已有来源：NHS Knee pain、NHS Baker's cyst、NHS Bursitis、NHS 跑步损伤、AAOS Meniscus Tears、AAOS Patellofemoral Pain Syndrome、AAOS Patellar Tendon Tear、NICE NG226。

## 核对结果

- 联网核对：`npm run verify:evidence -- --only detail/ --out audits/detail-map-2026-10-22/verification.json --browser-results audits/detail-map-2026-10-22/browser-verification.json`
- 2026-10-22 02:49 UTC：102 条全部匹配，0 失败、0 受阻、0 跳过。其中 99 条由脚本逐字匹配；NICE 页面对脚本返回 HTTP 403，3 条 NG226 摘录及锚点（1.1.1 两条、1.1.2 一条）在内置浏览器中核对（[browser-verification.json](browser-verification.json)，按脚本规则 24 小时内有效）。
- 原始结果：[verification.json](verification.json)。

## 支持程度说明

- 鉴别项的名称、支持特征、检查、影像全部有原文摘录；没有 `support: none` 的条目（测试强制）。
- 标为“部分支持”的情况及原因：
  - 子区域位置说明借用描述某一情况部位的句子（来源未验证本项目的分区）。
  - 把一种情况的表现放在另一种情况的“不支持 / 需要警惕”下（如受伤后打软腿放在髌股疼痛下）。
  - NHS 建议联系 NHS 111 的情况，本项目统一列为就医提示。
  - NICE NG226 1.1.1 的年龄、晨僵条件只能合在一起用于临床诊断，单独一项不能说明问题。
  - Osgood-Schlatter 病的中文、日文名称为通用译名。
  - 髌腱完全撕裂“当天就医”的时限沿用现有危险信号 `kneeInjury`。

## 设计稿中未上线的内容

| 设计稿条目 | 处理 | 原因 |
|---|---|---|
| 子区域“膝盖骨正上方”（股四头肌腱） | 未上线 | AAOS Quadriceps Tendon Tear 页面核对时返回 Cloudflare 520，暂无其他已核对来源 |
| “卡住 / 打软腿”无外伤时单独成条的危险信号 | 未新增 | 仍无来源；无外伤的卡住、打软腿已列入 NHS 的就医提示（膝部通用“什么时候该看医生”） |
| “髋部问题也可引起膝痛” | 未上线 | 仍待补来源 |
| 子区域层面的专属练习 | 未上线 | 无直接出处；练习沿用部位 `kneeFront` / `kneeBack` 已有出处的关联 |

## 需要临床审阅时重点看的地方

1. 子区域划分与图上位置（自绘图，`src/model/detailShapes.ts`），尤其是外侧偏上（髂胫束）和内侧关节缝下方（鹅足）的范围。
2. 每个子区域列出的鉴别项是否有明显遗漏（例如内侧关节缝未列软骨损伤，外侧关节缝未列骨关节炎）。
3. 支持特征与描述问题的对应（`matches`），以及“与你的描述相同”标记是否会被误读。
4. 核实问题的措辞是否合适。
