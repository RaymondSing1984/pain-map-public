# 精细地图 · 出处与核对记录（2026-10-22，阶段 1 膝部、阶段 2 腰部、阶段 3 颈部）

设计见 [docs/detail-map-design.md](../../docs/detail-map-design.md)。本记录覆盖膝部（`#/detail/knee`）、腰部（`#/detail/lowBack`）和颈部（`#/detail/neck`）精细地图的医学文字。**内容尚未经执业医师或康复治疗师审阅**；按产品方决定 D3，审阅是公开发布前的门槛，审阅前只在朋友家人范围内试用。

## 阶段 1：膝部

| 项目 | 数量 |
|---|---:|
| 子区域 | 8（含“整个膝盖 / 说不清”） |
| 鉴别项 | 11 |
| 必须有出处的条目（`detailCitationKeys`） | 73 |
| 出处（逐条摘录） | 102 |
| 新增来源 | 4：AAOS Collateral Ligament Injuries、Pes Anserine Bursitis、IT Band Syndrome、Arthritis of the Knee |

复用的已有来源：NHS Knee pain、NHS Baker's cyst、NHS Bursitis、NHS 跑步损伤、AAOS Meniscus Tears、AAOS Patellofemoral Pain Syndrome、AAOS Patellar Tendon Tear、NICE NG226。

## 阶段 2：腰部

| 项目 | 数量 |
|---|---:|
| 子区域 | 6（正中、脊柱两旁、侧腰、骶髂区、臀部、说不清） |
| 鉴别项 | 7：非特异性腰痛、坐骨神经痛、腰椎管狭窄、中轴型脊柱关节炎、骶髂关节疼痛、腰椎滑脱、椎体压缩性骨折 |
| 必须有出处的条目 | 60 |
| 出处 | 96 |
| 新增来源 | 6：AAOS Herniated Disk in the Lower Back、Lumbar Spinal Stenosis；NHS Slipped disc、Spondylolisthesis、Ankylosing spondylitis – Symptoms；MedlinePlus Sacroiliac joint pain |

复用的已有来源：NHS Back pain、Sciatica、Ankylosing spondylitis、Kidney stones、Kidney infection，AAOS Low Back Pain，NICE NG59。

- 必答危险信号 13 条，马尾综合征（`caudaEquina`）不论选哪个子区域都排第一（`orderFlags()`，测试覆盖）；选子区域“腰的侧面”时肾脏相关信号紧随其后，选子区域“腰部正中”时骨质疏松骨折信号紧随其后。
- “侧腰”显示“也可能不是这里的问题”：肾结石、肾脏感染。
- “疼痛往下延伸到哪里”配腿部示意图，只表示延伸范围，不对应神经节段。

## 阶段 3：颈部

| 项目 | 数量 |
|---|---:|
| 子区域 | 6（后脑勺下缘、颈后正中、颈后两侧到肩上、两肩胛骨之间、颈前和侧面、说不清），背面和侧面两个视角 |
| 鉴别项 | 6：姿势性 / 劳损性颈痛、颈椎病、颈神经根病、脊髓型颈椎病、挥鞭样损伤、紧张型头痛 |
| 必须有出处的条目 | 47 |
| 出处 | 77 |
| 新增来源 | 2：AAOS Cervical Spondylotic Myelopathy、NHS Whiplash |

复用的已有来源：NHS Neck pain、Cervical spondylosis、Tension headaches、Swollen glands、Goitre、Chest pain，AAOS Cervical Radiculopathy。

- 必答危险信号 11 条；颈部外伤排第一，神经功能受损（`neuroDeficit`：手笨拙、走路不稳等）对每个子区域都在前四条（测试覆盖）。选“两块肩胛骨之间”时，运动相关的心脏信号紧随第一条。
- “两块肩胛骨之间”暂无已核对出处的鉴别项，页面如实说明，只给出就医提示（NHS：伴两肩胛骨之间疼痛需尽快就医）和“也可能不是这里的问题”（胸痛放射到背部可能是心脏问题）。
- “颈前和侧面”显示“也可能不是这里的问题”：淋巴结肿大、甲状腺肿。
- “疼痛往手臂延伸到哪里”配手臂示意图，只表示延伸范围，不对应神经节段。

## 核对结果

- 联网核对：`npm run verify:evidence -- --only detail/ --out audits/detail-map-2026-10-22/verification.json --browser-results audits/detail-map-2026-10-22/browser-verification.json`
- 2026-10-22 03:36 UTC（膝部 + 腰部 + 颈部）：275 条全部匹配，0 失败、0 受阻、0 跳过。其中 271 条由脚本逐字匹配；NICE 页面对脚本返回 HTTP 403，4 条摘录及锚点在内置浏览器中核对：NG226 1.1.1 两条、1.1.2 一条（02:48），NG59 1.1.4 一条（03:11）（[browser-verification.json](browser-verification.json)，按脚本规则 24 小时内有效）。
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
| 腰部：L4 / L5 / S1 典型分布知识图（设计稿 3.2） | 未上线 | 仍无可直接打开的已核对来源；放射范围只用示意图，不对应节段 |
| 腰部：坐骨神经痛只在臀部 / 大腿后侧时与牵涉痛的区别要点 | 未上线 | 仍无来源 |
| 腰部：小关节源性疼痛作为单独鉴别项 | 未上线 | 只有 AAOS 一句提及，暂不单列 |
| 颈部：C5–C8 典型分布知识图（设计稿 3.3） | 未上线 | 仍无已核对来源；放射范围只用示意图 |
| 颈部：“两块肩胛骨之间”的鉴别项（如颈椎牵涉痛、菱形肌） | 未上线 | 仍无来源；只保留就医提示和心脏提醒 |
| 颈部：枕下肌群 / 颈源性头痛作为单独鉴别项 | 未上线 | 仍无来源；“后脑勺下缘”列紧张型头痛和颈椎病（NHS：头痛常从颈后开始） |

## 需要临床审阅时重点看的地方

1. 子区域划分与图上位置（自绘图，`src/model/detailShapes.ts`），尤其是外侧偏上（髂胫束）和内侧关节缝下方（鹅足）的范围。
2. 每个子区域列出的鉴别项是否有明显遗漏（例如内侧关节缝未列软骨损伤，外侧关节缝未列骨关节炎）。
3. 支持特征与描述问题的对应（`matches`），以及“与你的描述相同”标记是否会被误读。
4. 核实问题的措辞是否合适。
5. 腰部：各子区域的鉴别项是否完整（例如“脊柱两旁”是否应列出腰椎管狭窄，“臀部”是否应列出梨状肌等）；“正中”的椎体骨折与危险信号 `fragility` 是否重复。
6. 颈部：“两块肩胛骨之间”是否应补充鉴别项；脊髓型颈椎病列在“颈后正中”是否合适；神经功能受损信号的排序。
