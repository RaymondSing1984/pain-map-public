# 膝部与腰部练习缺口清单（原始评估）

> 2026-10-20 已实施一批补充；实际完成项、替代方案与保留项见 [补充记录](medical-gap-fill-2026-10-20.md)。下文保留原始评估，不代表所有建议均已实施或均为必需。

日期：2026-10-20
依据文件：`src/data/exercises.ts`、`src/data/muscles.ts`、`src/data/guidance.ts`、`src/data/regions.ts`

所有文献都核对过：DOI 通过 Crossref API 查到对应标题、期刊和年份。JOSPT 2021 腰痛指南的推荐条目和等级，是从 Guideline Central 的指南摘要页（guidelinecentral.com/guideline/1317053）核对的。PMC 全文页面被验证码挡住，没能直接打开。凡是“具体选哪个动作”在文献里没有直接支持、只是从一般原则推出来的，都标为 **〔不确定〕**。本清单不构成医疗建议，正式加入应用前，请由康复专业人员审阅剂量、注意事项和三语文案。

---

## 现状小结

### 膝（regions：`kneeFront`、`kneeBack`）

- `kneeFront` 关联的肌肉：quadriceps（局部）、tensorFasciaeLatae（局部）、adductors（牵涉）。因此能显示的练习有：quadStretch、**straightLegRaise**、**sitToStand**、walking、sideLegRaise、clamshell、ballRelease、tflStretch、adductorSqueeze、butterflyStretch。
- `kneeBack` 关联的肌肉：gastrocnemius、hamstrings。能显示的练习有：calfStretchStraight、heelRaise、hamstringStretch、bridge、walking。
- guidance.ts 写着“髌股痛：髋 + 大腿联合力量训练证据最好”。但真正的膝部力量训练只有 straightLegRaise 和 sitToStand 两个；髋外展练习（clamshell、sideLegRaise）只是因为 TFL 才被间接带出来，而不是作为“膝痛的髋部训练”出现。
- 缺口：没有闭链浅蹲、上台阶、坐姿抗阻伸膝；没有有氧（骨关节炎核心治疗）的具体形式；没有髌腱病的负荷训练；`kneeBack` 没有腘绳肌力量训练。

### 腰（region：`lowerBack`）

- `lowerBack` 关联的肌肉：erectorSpinae、quadratusLumborum（局部）、gluteusMediusMinimus、iliopsoas（牵涉）。现有练习：walking、heat、catCow、kneeToChest、pelvicTilt、birdDog、bridge、sideBend、ballRelease，以及经牵涉肌肉带出的 clamshell、sideLegRaise、hipFlexorStretch。
- 缺口：没有伸展方向的练习（只有屈曲方向的 kneeToChest、catCow）；躯干力量 / 耐力训练只有 birdDog 和 pelvicTilt，缺少前侧和侧方的耐力训练（dead bug、侧桥）；没有身心类和团体运动的内容（瑜伽、太极、普拉提）；没有给坐骨神经痛人群的内容。
- 结构问题：rectusAbdominis 和 obliques 不在 `lowerBack` 的肌肉列表里，所以新加的腹部 / 躯干训练若只挂在这两块肌肉上，腰痛用户是看不到的。需要把它们同时挂到 erectorSpinae，或者给 region 增加一个“推荐练习”字段（见文末“结构建议”）。

---

## (a) 膝部缺口

| # | 名称（zh / en / ja） | 针对 | 证据要点 | 来源 | 建议挂载 |
|---|---|---|---|---|---|
| K1 | 靠墙浅蹲（0–45°）/ Mini squat (wall-supported, 0–45°) / 壁にもたれた浅いスクワット | 股四头肌、臀大肌（闭链） | JOSPT 髌股痛指南推荐髋 + 膝联合训练（A 级），膝部训练包括闭链练习，做的范围以疼痛可耐受为准。骨关节炎指南把以力量训练为主的陆上运动列为核心治疗。具体做到 0–45° 是常见的“低髌股负荷”做法 **〔角度为常规做法，不确定〕** | Willy RW et al. JOSPT 2019;49(9):CPG1–CPG95 https://doi.org/10.2519/jospt.2019.0302 ；Bannuru RR et al. (OARSI) Osteoarthritis Cartilage 2019;27(11):1578–1589 https://doi.org/10.1016/j.joca.2019.06.011 | kneeFront → quadriceps（并加到 gluteusMaximus） |
| K2 | 坐姿抗阻伸膝（90°→45°）/ Seated knee extension with band (90°–45°) / 座ってチューブ膝伸ばし | 股四头肌（开链） | 开链伸膝是 PFP 研究里常用的“膝部训练”；在 90–45° 范围内髌股关节应力较低。Cochrane 综述认为运动治疗能减轻 PFP 疼痛、改善功能（证据质量低到中等） **〔具体角度范围不确定〕** | Willy 2019（同上）；van der Heijden RA et al. Cochrane 2015, CD010387.pub2 https://doi.org/10.1002/14651858.CD010387.pub2 | kneeFront → quadriceps |
| K3 | 上台阶（前向 / 侧向）/ Step-up (forward / lateral) / ステップアップ（前・横） | 股四头肌、臀中肌 | 功能性闭链训练，属于 PFP 共识推荐的髋 + 膝联合训练；也是 GLA:D 神经肌肉训练的组成部分 | Crossley KM et al. BJSM 2016;50(14):844–852 https://doi.org/10.1136/bjsports-2016-096268 ；Skou ST, Roos EM. BMC Musculoskelet Disord 2017;18:72 https://doi.org/10.1186/s12891-017-1439-y | kneeFront → quadriceps、gluteusMediusMinimus |
| K4 | 把**现有的** clamshell、sideLegRaise（必要时再加站姿弹力带髋外展 / Standing band hip abduction / 立位チューブ股関節外転）直接挂到膝 | 臀中肌、髋外旋肌 | JOSPT 2019 和 Crossley 2016 都推荐髋 + 膝联合训练；这正是 guidance.ts 里“髋 + 大腿”那句话对应的内容，目前只能经 TFL 间接出现 | Willy 2019；Crossley 2016 | kneeFront（需要 region 级推荐练习，或把 gluteusMediusMinimus 加进 kneeFront 并标为“训练相关”而非“牵涉痛”） |
| K5 | 股四头肌静力收缩 + 短弧伸膝 / Quadriceps setting + short-arc quad / 大腿四頭筋のセッティング・短い弧の膝伸ばし | 股四头肌（低负荷入门） | 适合疼痛较重或骨关节炎急性加重、暂时不能做闭链训练的人，作为循序加量的起点。Cochrane 综述显示运动能改善膝骨关节炎的疼痛和功能（高质量证据），但没有专门比较这两个动作 **〔具体动作选择不确定，作为 K1–K3 的退阶〕** | Fransen M et al. Cochrane 2015, CD004376.pub3 https://doi.org/10.1002/14651858.CD004376.pub3 ；NICE NG226 (2022) https://www.nice.org.uk/guidance/ng226 | kneeFront → quadriceps |
| K6 | 固定自行车（低阻力）/ Stationary cycling / エアロバイク | 有氧、膝活动度 | 骨关节炎指南把有氧运动和力量训练一起列为核心：NICE NG226 写的是“治疗性运动，包括局部肌力训练和一般有氧运动”，OARSI 2019 也有类似表述。自行车对膝的冲击小 **〔“自行车优于其他有氧”不确定〕** | NICE NG226；Bannuru 2019 | kneeFront、kneeBack（kind: general） |
| K7 | 太极 / Tai chi / 太極拳 | 全身、平衡 | ACR/AF 2019 对膝骨关节炎强推荐太极。适合做成文字建议，不适合简笔画 | Kolasinski SL et al. Arthritis Care Res 2020;72(2):149–162 https://doi.org/10.1002/acr.24131 | guidance.ts → knee（文字） |
| K8 | 髌腱病负荷训练：靠墙静蹲等长保持 → 慢速大负荷训练 / Patellar tendinopathy loading: isometric wall sit → heavy slow resistance / 膝蓋腱障害の負荷トレーニング | 髌腱、股四头肌 | regions.ts 已经提到跳跃膝，但没有对应练习。一项 RCT 中，慢速大负荷训练 12 周的效果与离心下斜蹲相当，6 个月时更好。等长训练即刻止痛的证据只来自很小的样本（n=6），而且后续研究结果不一致 **〔等长止痛的部分不确定；大负荷部分超出“低风险居家”的定位，建议只做文字说明并建议就医或找康复师〕** | Kongsgaard M et al. Scand J Med Sci Sports 2009;19(6):790–802 https://doi.org/10.1111/j.1600-0838.2009.00949.x ；Rio E et al. BJSM 2015;49(19):1277–1283 https://doi.org/10.1136/bjsports-2014-094386 | kneeFront → quadriceps（文字或进阶说明） |
| K9 | 站姿腘绳肌弯举（弹力带）/ Standing hamstring curl with band / 立位チューブでひざ曲げ | 腘绳肌 | `kneeBack` 目前对腘绳肌只有拉伸和臀桥。这个补充来自骨关节炎指南“下肢力量训练”的一般原则，没有专门针对膝后痛的指南 **〔不确定〕** | Fransen 2015；Bannuru 2019 | kneeBack → hamstrings |
| K10 | 把**现有的** singleLegBalance 挂到膝（神经肌肉 / 平衡训练）| 本体感觉、髋膝控制 | GLA:D 方案以神经肌肉训练为核心；OARSI 2019 也把平衡训练归在核心运动里 | Skou 2017；Bannuru 2019 | kneeFront、kneeBack |

膝部的非练习内容缺口（只列出）：

- PFP 宣教：说明疼痛的机制，以及怎样调整负荷（暂时减少上下楼梯、深蹲、跑跳；guidance 已有一句，可以展开）。JOSPT 2019 和 Crossley 2016 也提到短期贴扎、短期足垫，可以写成“可选项，请咨询康复师”。
- region 覆盖：没有“膝内侧 / 膝外侧”区域，鹅足滑囊炎、髂胫束综合征这类常见痛点目前无处可选 **〔是否需要加区域，由产品决定〕**。

---

## (b) 腰部缺口

| # | 名称（zh / en / ja） | 针对 | 证据要点 | 来源 | 建议挂载 |
|---|---|---|---|---|---|
| L1 | 俯卧撑起（McKenzie 伸展：俯卧 → 肘撑 → 手撑）/ Prone press-up (McKenzie extension in lying) / うつ伏せ腕立て上体反らし（マッケンジー伸展） | 腰椎伸展方向的活动度 | 针对有“方向偏好”的人（反复后伸后疼痛减轻或向中心集中）。荟萃分析显示 MDT 对慢性腰痛的效果优于其他康复干预，但差异不大；对急性腰痛没有明确优势。剂量和停止标准要写清楚：腿部症状向远端扩散就停 **〔适用人群有限，需写明“只在后伸让症状减轻时使用”〕** | Lam OT et al. JOSPT 2018;48(6):476–490 https://doi.org/10.2519/jospt.2018.7562 | lowerBack → erectorSpinae；与 kneeToChest 并列，作为“伸展方向”的选项 |
| L2 | 死虫式 / Dead bug / デッドバグ | 腹直肌、腹斜肌、腹横肌（前侧耐力、腰盆控制） | JOSPT 2021 腰痛指南：慢性腰痛应做包含躯干肌力和耐力训练、特定躯干肌激活的运动（A 级）。Cochrane 综述认为运动控制训练有效，但不优于其他形式的运动 **〔dead bug 这一个动作没有专门的试验，按“躯干训练”这一类推荐〕** | George SZ et al. JOSPT 2021;51(11):CPG1–CPG60 https://doi.org/10.2519/jospt.2021.0304 ；Saragiotto BT et al. Cochrane 2016, CD012004 https://doi.org/10.1002/14651858.CD012004 | lowerBack → erectorSpinae（以及 rectusAbdominis、obliques） |
| L3 | 侧桥（先做屈膝版）/ Side plank (start with knees bent) / サイドプランク（ひざつきから） | 腰方肌、腹斜肌、臀中肌（侧方耐力） | 同 L2，属于 JOSPT 2021 的躯干耐力训练。它与 curl-up、bird dog 合称 McGill “三大练习”，主要依据是生物力学和肌电研究，专门的临床试验很少 **〔不确定〕**。Cochrane 2021：运动疗法对慢性腰痛有中等程度的效果，没有哪一种明显最好 | George 2021；Hayden JA et al. Cochrane 2021, CD009790.pub2 https://doi.org/10.1002/14651858.CD009790.pub2 | lowerBack → quadratusLumborum、erectorSpinae（以及 obliques、gluteusMediusMinimus） |
| L4 | 改良卷腹（McGill curl-up）/ Modified curl-up / 修正版カールアップ | 腹直肌（前侧耐力，脊柱屈曲很小） | 同 L2、L3 **〔不确定；与 L2 二选一即可，避免重复〕** | George 2021；Hayden 2021 | lowerBack → erectorSpinae（以及 rectusAbdominis） |
| L5 | 仰卧屈膝左右倒（腰椎旋转活动）/ Supine knee rocks (lumbar rotation) / 仰向けひざ左右倒し | 腰椎旋转活动度 | JOSPT 2021：慢性腰痛可以做躯干活动度训练（B 级）。这是温和、易做的选项 **〔具体动作不确定〕** | George 2021 | lowerBack → erectorSpinae、quadratusLumborum |
| L6 | 结构化步行计划（扩充**现有的** walking）/ Progressive walking programme / 段階的ウォーキング | 有氧、预防复发 | WalkBack RCT：个体化渐进步行加宣教，延长了腰痛复发前的无痛期。可以给现有 walking 加上“预防复发”说明和这条来源 | Pocovi NC et al. Lancet 2024;404(10448):134–144 https://doi.org/10.1016/S0140-6736(24)00755-4 | 现有 walking（只改文案和来源） |
| L7 | 瑜伽 / 太极 / 普拉提（团体或课程）/ Yoga / Tai chi / Pilates / ヨガ・太極拳・ピラティス | 全身、身心 | ACP 2017 对慢性腰痛建议首选非药物治疗，列出的选项包括运动、瑜伽、太极。NICE NG59 推荐团体运动方案（生物力学、有氧、身心类或混合）。Cochrane 认为瑜伽、普拉提有低到中等质量的证据，不优于其他运动。适合做成文字建议 | Qaseem A et al. Ann Intern Med 2017;166(7):514–530 https://doi.org/10.7326/M16-2367 ；NICE NG59 https://www.nice.org.uk/guidance/ng59 ；Wieland LS et al. Cochrane 2022, CD010671.pub3 https://doi.org/10.1002/14651858.CD010671.pub3 ；Yamato TP et al. Cochrane 2015, CD010265.pub2 https://doi.org/10.1002/14651858.CD010265.pub2 | guidance.ts → back（文字） |
| L8 | 坐骨神经滑动 / Sciatic nerve glide (slider) / 坐骨神経のグライディング | 伴腿痛的腰痛 | **〔证据弱且不一致，不确定〕** JOSPT 2021 对伴腿痛的急性腰痛推荐的是含躯干力量 / 耐力的运动（B 级），没有专门推荐神经滑动。若要加入，只能写成“可选，最好有康复师指导”。按“只加入证据充分的动作”的原则，**建议暂不加入** | George 2021（已核对的条目里没有神经滑动推荐） | 不挂载 |

腰部的非练习内容缺口（只列出）：

- 现有 heat 条目可以补充来源：Cochrane 认为热敷对急性 / 亚急性腰痛的短期疼痛缓解有中等质量证据。French SD et al. Cochrane 2006, CD004750.pub2 https://doi.org/10.1002/14651858.CD004750.pub2
- JOSPT 2021 的宣教部分建议优先选择主动治疗（瑜伽、拉伸、普拉提、力量训练），不要只做宣教。guidance 里“保持活动、痛不等于伤”的内容已经覆盖了大部分。

---

## 结构建议（与缺口直接相关，未实现）

1. 给 `Region` 增加一个可选字段 `exercises`（按区域推荐的练习），解决 K4、K10、L2–L4 的挂载问题：“治疗上相关但不是牵涉痛来源”的肌肉，不必硬塞进 `muscles`，以免误导“这块肌肉可能是痛源”。
2. 新增动作时，按 `tests/pictogramMotion.test.ts` 的约定：重复类动作（K1–K3、K5、K9、L1–L5）可以配 `MOTIONS` 动画；静态保持类动作不配。

## 优先级建议

- 膝：K4、K10（零新增动作，只调整挂载）> K1、K3 > K2、K6 > K5、K9 > K7、K8（文字）
- 腰：L6（只改文案）> L1 > L2、L3 > L5 > L7（文字）> L4；L8 暂不加入
