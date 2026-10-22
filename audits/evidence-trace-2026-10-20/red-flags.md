# 危险信号逐条出处（2026-10-20）

> 本文是早期溯源阶段的历史记录。2026-10-21 已实际修改正文；已处理差异、当前范围及未决限制以 [最新修订](../medical-content-revision-2026-10-21.md) 为准。书籍流程不再适用。


> **2026-10-21 更新**：项目已删除全部 NotebookLM 书籍来源，本文中涉及 Magee、ACSM 书籍出处的统计和说明是删除前的记录，现状见 [book-removal.md](book-removal.md)。

范围：[src/data/redFlags.ts](../../src/data/redFlags.ts) 的全部 59 条危险信号。每条都有出处。危险信号自查弹窗中点“详情”后，完整描述句末会显示编号角标，下方是可展开的出处清单。结果页已勾选的危险信号同样带角标和清单。**本次没有修改任何危险信号的医疗文案或分级**，只标注出处，并把与来源不一致的地方记录在每条的 note 和下文中，供临床专业人员审阅。

数据：[src/data/redFlagEvidence.ts](../../src/data/redFlagEvidence.ts)（来源登记在 [evidence.ts](../../src/data/evidence.ts) 的 `SOURCES`）；界面：[FlagCheck.tsx](../../src/components/FlagCheck.tsx)、[TriageFlow.tsx](../../src/triage/TriageFlow.tsx) 的 `CheckedFlagsEvidence`。

## 统计

178 条出处，覆盖 59 条危险信号：

| 支持程度 | 网页 | Magee 书籍 | 合计 |
|---|---:|---:|---:|
| 原文直接支持 | 97 | 21 | 118 |
| 部分支持（note 写明差异） | 37 | 18 | 55 |
| 未找到出处（note 写明原因） | — | — | 5 |

每条危险信号至少有一条直接或部分支持的出处（由 `tests/evidence.test.ts` 校验）。网页来源共 53 个（新增 45 个，复用 8 个），包括 NHS、NICE NG232/NG234/NG19/CG150、MedlinePlus 和 AAOS OrthoInfo，均可全球直接打开，未使用 cks.nice.org.uk。

## 核对方法与结果

- **网页**：`npm run verify:evidence` 联网逐句核对。134 条网页摘录全部逐字匹配，NICE 锚点均存在，失败 0。
- **书籍**：Magee DJ, Manske RC. *Orthopedic Physical Assessment*, 7th ed. Elsevier, 2021. ISBN 978-0-323-52299-1。文本用 `notebooklm source fulltext 0c0cde0f-… -n e067c3e0-… --json` 只读取出，存在会话临时目录，**未放入仓库**。verify 脚本新增可选参数，设置后会逐句比对书籍摘录：

  ```bash
npm run verify:evidence
```

  本次带该参数运行，39 条 Magee 摘录全部逐字匹配，结果见 [verification.json](verification.json)（共 277 条：成功 260，失败 0，跳过 17）。不设该参数时，书籍条目记为 skipped。
- 定位格式为 章 › 节 › 表格行/列 或段落。节名取自电子文本中该段之前最近的一级标题（Patient History、Special Tests 等），表名和行名照录原文。**不写页码**：电子文本里只有校样页眉数字，不是正式页码。

### Magee 电子文本的限制（重要）

1. **只到第 11 章（髋）中段**。缺少膝、小腿踝足、急救评估等章节，因此 kneeInjury、ankleInjury、achillesRupture 无法在书中核对（已标为“未找到”并说明），这几条只依据 NHS/AAOS。
2. 文本页眉写有“typesetter … proof copy”，是**出版前校样**。个别措辞可能与印刷版不同，引用到正式出版物前宜对照纸书。
3. 表格分栏被打乱，例如表 3.25 中各栏的条目混排在一起。涉及的条目按内容定位，并在 note 中说明。摘录保留电子文本原样，包括断字残留如 “pain- free”。

## 与来源不一致或未能证实之处（未改文案，待专业审阅）

**分级比来源更严（偏保守）**
- appendicitis、ovarianTorsion、hernia：NHS 为紧急就诊或 111，本项目列为急救。
- hotJoint：发热或人工关节时去急诊。NHS 化脓性关节炎页把人工关节列为危险因素，但不是去急诊的指征。
- headInjuryBloodThinner：NHS 患者页为“联系 111”，本项目按 NICE NG232 1.2.4（社区应转诊急诊）列为急救。
- pe：NHS 把单纯咳血列为紧急就诊或 111。
- preeclampsia：NHS 为“立即寻求紧急医疗帮助”（联系产科或 111）。
- diabeticFoot：NICE 对急性夏科足为 1 个工作日内转诊。
- kneeInjury：NHS 统一为“立即联系 111”，本项目把畸形或下肢冷白麻木列为急诊。

**来源给出的阈值与本项目不同**
- thunderclap：NICE CG150 为 5 分钟内达到最痛，本项目写“几秒到一分钟”。
- gca：“50 岁以后”在 NHS 页面无对应年龄界限。
- cardiacExertion：NHS 对时有时无的心绞痛样症状建议 111，本项目列为急救。

**本次核对的来源中未找到原文的具体表述**
- chestPain：最后一句“女性、老年人和糖尿病患者可能只表现为…”。
- handInfection：“手指屈曲位、伸直剧痛”（屈肌腱鞘炎体征）。
- handBite：拳击伤（对方牙齿）。
- bicepsRupture：“等几周手术修复更难”。
- hipFractureWalk：“能走但负重痛 → 当天拍片”。
- coldLimb：急性肢体缺血的“冷、白、麻、剧痛”逐字描述。
- ankleInjury：渥太华踝关节规则的具体部位和“4 步”。只找到 AAOS 的概括性表述，未找到可公开访问的规则原文页。
- 时限类：shoulderWeakAfterInjury 的“几天内”、achillesRupture 的“今天或最迟明天”、stressFracture 的“尽快检查”、rhabdo 的“尿色正常不能排除”、softTissueInfection 的“数小时内明显扩大”。

**书籍出处的使用范围**：Magee 的表格是临床检查者用的红旗或鉴别表，不是公众自查清单。note 已逐条说明这一点（如 strokeSigns、neckArtery、scaphoid），不应把它理解为对自查准确性的证明。

## 与上一轮候选摘录的关系

`audits/2026-10-19-round2/results.json` 中的 `flags/*` 候选（51 项）只作检索线索使用，没有直接沿用：每条书籍摘录都在完整电子文本中重新定位并逐字核对。上一轮引用的“Table 2.15 Type of Headache Pain”只说剧烈头痛可见于脑膜炎、动脉瘤，不能证明“几秒到一分钟达峰”，因此 thunderclap 改用 NHS 和 NICE 作为出处。
