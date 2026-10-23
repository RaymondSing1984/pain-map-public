# 全项目医疗数据溯源审计报告

> **存档快照，内容已过时。** 本报告由 Codex 于 2026-10-23 03:30 UTC 生成，之后精细地图新增 5 项、出处说明与危险信号多处修正，数量和“发现”表中的状态都已变化。各项发现的最新处理情况见 [claude-review.md](claude-review.md)；当前数量见 [HANDOFF.md](../../HANDOFF.md) 第 1 节。不要直接重跑 `scripts/audit-provenance.cjs` 覆盖本文件：脚本把结论段的数字写死在模板里，重跑会得到前后矛盾的报告。


审计日期：2026-10-23（日本时间）。对象：当前本地工作区，包含尚未提交的修改。只新增审计文件和只读盘点脚本，未修改医疗数据。

## 结论

项目**已有较完整的逐条溯源体系，但不能表述为“全部医疗内容均获原文直接支持”**。当前登记 206 个网页来源、793 个证据分组、1,342 条引用记录。其中 direct 881、partial 401、guideline 3、none 57。这些是项目自行标记的支持级别，本次没有对全部原文与医学语义重新审评。

已检查的活动数据包括：29 个身体区域、34 张肌肉卡、48 个动作、59 条红旗、27 个细分地图考虑方向、19 个影像术语。细分地图包含膝、腰、颈。机器检查未发现活动肌肉/动作/红旗对象缺少对应证据对象，未发现非 none 引用指向未登记的来源；按现有 detailCitationKeys/imagingCitationKeys 规则检查，未发现必需键缺失。

这不等于全项目每句话都有出处：问卷结构、区域与考虑方向的关联、就诊提问模板、部分日志触发规则，以及历史退役数据不完全落在上述覆盖口径中。

## 范围与计数口径

检查 src/data 的实体和全部 Evidence 模块，src/detail/logic.ts 的证据键生成规则，引用展示组件，日志与 AI 提示词，现有审计及导出文件。静态人体图形仅检查其医学映射，不评价绘图解剖精度；患者录入内容不应被当作项目医学事实。历史 Markdown/JSON 是复核材料，不能替代当前源数据。

“证据分组”通常是一项字段或列表项；急救号码按现有数组合并为一组，因此不是等权医学论断数。重复使用同一来源仍计为多条引用，不能当作独立研究数量。中文、英文、日文共享引用，不重复计数；本次未完成三语逐句医学翻译审校。none 是透明记录“没有直接出处”，不是证据支持。

## 分模块结果

|模块|证据分组|引用条数|直接支持|部分支持|仅指南登记|无直接来源|
|---|---:|---:|---:|---:|---:|---:|
|通用指导|39|92|64|25|3|0|
|用药安全|5|8|5|2|0|1|
|红旗警示|59|167|115|52|0|0|
|动作（分动作/剂量/注意）|126|223|138|45|0|40|
|肌肉卡片|199|235|120|102|0|13|
|练习规则|7|13|4|8|0|1|
|急救号码（合并一组）|1|11|11|0|0|0|
|界面说明|7|12|5|5|0|2|
|区域非肌肉提示|29|80|42|38|0|0|
|区域→肌肉|62|71|0|71|0|0|
|区域→动作|10|10|0|10|0|0|
|细分地图及影像|249|420|377|43|0|0|

57 条 none 中，40 条是动作 dose 字段的“不提供统一次数、组数或频率”范围声明；12 条是肌肉 pain 字段的范围声明；其余为肌肉原因中的项目补充、用药安全范围、练习规则范围及儿童/老年人范围提示。不能把这些一概报告为“57 条无依据治疗建议”。有 56 个分组完全无 source；另 1 条 none 与有来源引用共处同一分组。

## 发现及处理优先级

|优先级|发现|证据位置|建议|
|---|---|---|---|
|P1|当前 14 条引用未与既有核验记录匹配|redFlagEvidence.ts；下节列清单|本次已在线抽查两页原文，对应摘录可定位；仍应写入正式核验 JSON，并绑定本次数据版本|
|P1|3 条 guideline 仅登记指南，未提供可核实原文摘录|通用指导 headNeck/1、legFoot/1、legFoot/2（下标从 0 起）|补充合法可访问的指南正文、定位与核验记录；未完成前保留降级标记|
|P1|胸锁乳突肌原因包含明确无直接来源的项目补充|muscleEvidence.ts：sternocleidomastoid/causes/1|其中“长期咳嗽”为项目补充；应给该因果表述补原始依据，或缩减为已被来源支持的内容|
|P2|区域→肌肉 71 条、区域→动作 10 条全部是 partial|regionMappingEvidence.ts|保留解剖参考/编排性质说明，不应声称位置即可确定疼痛来源或个体治疗适用性|
|P2|部分医学相关字段未纳入逐条必需键|detailMaps.ts、detailImaging.ts、detail/logic.ts|为 zone.considerations、supporting.matches、问题选项、verifyQuestions、sideNote 等明确区分“原文事实”和“项目编排”，必要时补引用键|
|P2|康复日志的连续恶化触发阈值属于项目规则|journal/logic.ts：NEXT_DAY_WORSE_STREAK = 2；journal/ui.ts|现有文案已注明“本应用设置的提醒规则，非指南”。继续保持；提醒正文复用练习规则依据，但不能把 2 次阈值归因于指南|
|P2|退役动作仍可通过 EXERCISE_MAP 解析|retiredExercises.ts、exercises.ts|其目的为兼容历史 ID；活动动作测试不覆盖全部退役文本，建议明确占位状态，避免旧日志将旧内容当作新处方|
|P2|来源维护元数据不齐|evidence.ts、types.ts|206 个来源仅 24 个记录 date，182 个未记录。date 混合出版/复审信息；建议拆分 publishedAt、reviewedAt、checkedAt、最终 URL、内容哈希及审阅人|
|P2|导出副本可能滞后|content-export.md、medical-review.json|两者修改时间为 2026-10-22；当前存在未提交医疗修改。时间差本身不是错误证明，发布前应重新导出并做内容差异检查|
|P3|AI 提示词要求引用公开来源，不代表后续回答已经溯源|data/prompt.ts、detail/prompt.ts|项目只负责静态提示模板；AI 输出应另行保留来源、时间与审阅状态|

## 历史核验与本次抽查

已有主站核验记录：2026-10-22，909 条，849 ok、60 skipped、0 fail、0 blocked。已有细分地图记录：同日 420 条，420 ok。上述是历史运行结果，不是本次全量在线验证。当前共有 1,342 条，不能直接套用历史 1,329 条的合计结果。

以“source + support + 生成的原文定位链接”对照旧 JSON，14 条非 none 引用未找到相同记录。该方法只验证引用身份，**不能证明应用文案、翻译、就诊级别或解释 note 自历史核验以来未改变**。未匹配清单：

- redFlags/chestPain → medlineplus-heart-attack
- redFlags/heartAttackSigns → medlineplus-heart-attack
- redFlags/heartAttackSigns → nhs-angina
- redFlags/cardiacExertion → nhs-angina
- redFlags/cardiacExertion → medlineplus-heart-attack

本次实际打开项目登记的 [MedlinePlus 心肌梗死百科](https://medlineplus.gov/ency/article/000195.htm) 和 [NHS 心绞痛](https://www.nhs.uk/conditions/angina/)，上述 14 条记录对应摘录均可在 Symptoms 或紧急/就诊建议段落中定位；重复摘录按记录数分别计算。仅认定来源与摘录可定位，不代表重新验证整个警示的逻辑组合或三语译文。此结果记录于本报告，尚未回填旧核验 JSON。

另抽查 [NHS 颈痛](https://www.nhs.uk/conditions/neck-pain/)，旧地址仍可访问并重定向至 /symptoms/neck-pain-and-stiff-neck/；建议保存最终 URL。[NICE NG59](https://www.nice.org.uk/guidance/ng59/chapter/recommendations) 本次返回 403，属于访问受限，不能据此认定该指南不存在或内容错误。

## 溯源实现与限制

types.ts 定义 Citation.support/source/locator/anchor/quote/note；evidence.ts 提供来源标题、发布者、URL；各 Evidence 模块将字段连至来源。evidenceLink.ts 生成锚点/文本片段链接，components/Evidence.tsx 展示支持等级、原文定位、短摘录及限制说明。FlagCheck 和 DetailApp 已接入引用展示；journal/Today 通过 CitedList 复用练习规则。数据存在引用与每个界面即时显示引用是不同检查项；本次没有做全站浏览器点击验收。

直接摘录匹配不能自动证明医学适用性、因果、诊断效能、就诊时限本地化或翻译正确。partial 401 条尤其需要保留限制说明并作人工语义审查。206 个来源中含患者教育网页和研究/指南，不能统一称为 206 项高等级临床证据。

## 验证执行情况

已执行 node scripts/audit-provenance.cjs：成功；通过 TypeScript 内存转译读取当前数据，生成 inventory.json。它检查来源引用解析、活动实体证据对象存在和细分地图必需键，不等同于完整测试套件。

尝试 npm test -- --reporter=dot：Vitest 启动失败，esbuild 报 Cannot read directory ../..: Access is denied 并无法加载 vite.config.ts。没有测试用例实际执行，不能报告“测试全部通过”。没有申请扩大权限或更改项目测试配置。

建议验收顺序：补齐并持久化 14 条新增核验；处理 3 条仅指南登记和 1 项项目补充因果；把未纳入覆盖的医学相关字段加入清单；再在可运行环境执行完整测试及全量来源核验，按数据哈希绑定结果。

## 附录 A：全部无直接来源记录

以下按记录列出，不省略范围声明。

|字段|项目自身说明|
|---|---|
|medSafety/4|这是本工具的适用范围说明，不是关于所有药物均不得停用的医学结论。|
|exercises/quadSet/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/seatedKneeExtension/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/miniSquat/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/hamstringCurl/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/abdominalBrace/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/modifiedSidePlank/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/levatorStretch/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/chinTuck/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/jawRelax/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/scapularSqueeze/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/pendulum/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/externalRotation/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/crossBody/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/wallSlide/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/thoracicExtension/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/latStretch/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/wristFlexorStretch/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/wristExtensionStrength/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/wristFlexionStrength/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/catCow/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/kneeToChest/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/pelvicTilt/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/birdDog/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/sideBend/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/bridge/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/clamshell/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/sideLegRaise/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/figure4/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/hipFlexorStretch/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/tflStretch/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/quadStretch/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/hamstringStretch/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/butterflyStretch/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/adductorSqueeze/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/straightLegRaise/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/sitToStand/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/calfStretchStraight/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/calfStretchBent/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/toeRaise/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exercises/bandEversion/dose|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/sternocleidomastoid/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/sternocleidomastoid/causes/1|“长期咳嗽”是本项目的补充，所引来源没有写到；咳嗽超过 3 周请按卡片上的提示就医。|
|muscles/suboccipitals/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/pectoralisMinor/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/deltoid/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/bicepsBrachii/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/tricepsBrachii/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/latissimusDorsi/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/quadratusLumborum/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/obliques/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/gluteusMaximus/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/tensorFasciaeLatae/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|muscles/fibularis/pain|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|exerciseRules/3|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|uiNotes/childNote|这是本页的功能和适用范围说明，不是训练量或诊断结论。|
|uiNotes/olderNote|这是本页的功能和适用范围说明，不是训练量或诊断结论。|

## 附录 B：来源总目录（206 个原文链接）

链接来自当前来源表，除上文说明的抽查外，本次未逐一重新联网确认。

|来源 ID|原文链接|已记录日期|
|---|---|---|
|nhs-neck|[NHS — Neck pain](https://www.nhs.uk/conditions/neck-pain/)|reviewed 27 April 2023|
|nhs-tth|[NHS — Tension headaches](https://www.nhs.uk/conditions/tension-headaches/)|未记录|
|nhs-shoulder|[NHS — Shoulder pain](https://www.nhs.uk/conditions/shoulder-pain/)|reviewed 22 May 2023|
|nhs-tennis|[NHS — Tennis elbow](https://www.nhs.uk/conditions/tennis-elbow/)|reviewed 31 May 2024|
|nhs-cts|[NHS — Carpal tunnel syndrome](https://www.nhs.uk/conditions/carpal-tunnel-syndrome/)|reviewed 17 April 2024|
|nhs-chest|[NHS — Chest pain](https://www.nhs.uk/conditions/chest-pain/)|reviewed 8 August 2023|
|nhs-stomach|[NHS — Stomach ache](https://www.nhs.uk/conditions/stomach-ache/)|reviewed 26 May 2023|
|nhs-sprains|[NHS — Sprains and strains](https://www.nhs.uk/conditions/sprains-and-strains/)|reviewed 23 April 2024|
|nhs-back|[NHS — Back pain](https://www.nhs.uk/conditions/back-pain/)|reviewed 5 March 2026|
|nhs-hip|[NHS — Hip pain in adults](https://www.nhs.uk/conditions/hip-pain/)|reviewed 20 November 2025|
|nhs-hamstring|[NHS — Hamstring injury](https://www.nhs.uk/conditions/hamstring-injury/)|reviewed 28 July 2025|
|nhs-knee|[NHS — Knee pain](https://www.nhs.uk/conditions/knee-pain/)|reviewed 21 December 2023|
|nhs-oa-treatment|[NHS — Osteoarthritis – Treatment](https://www.nhs.uk/conditions/osteoarthritis/treatment/)|未记录|
|nhs-plantar|[NHS — Plantar fasciitis](https://www.nhs.uk/conditions/plantar-fasciitis/)|reviewed 14 February 2025|
|nhs-shin|[NHS — Shin splints](https://www.nhs.uk/conditions/shin-splints/)|reviewed 9 February 2023|
|nhs-pad|[NHS — Peripheral arterial disease (PAD)](https://www.nhs.uk/conditions/peripheral-arterial-disease-pad/)|reviewed 10 April 2026|
|nhs-ibuprofen|[NHS — Ibuprofen for adults](https://www.nhs.uk/medicines/ibuprofen-for-adults/)|未记录|
|nhs-paracetamol|[NHS — Paracetamol for adults](https://www.nhs.uk/medicines/paracetamol-for-adults/)|未记录|
|nhsinform-nsaids|[NHS inform (Scotland) — Non-steroidal anti-inflammatory drugs (NSAIDs)](https://www.nhsinform.scot/tests-and-treatments/medicines-and-medical-aids/types-of-medicine/nsaids/)|未记录|
|nice-cg150|[NICE — Headaches in over 12s: diagnosis and management (CG150) – Recommendations](https://www.nice.org.uk/guidance/cg150/chapter/recommendations)|未记录|
|nice-ng59|[NICE — Low back pain and sciatica in over 16s (NG59) – Recommendations](https://www.nice.org.uk/guidance/ng59/chapter/recommendations)|未记录|
|nice-ng226|[NICE — Osteoarthritis in over 16s (NG226) – Recommendations](https://www.nice.org.uk/guidance/ng226/chapter/recommendations)|未记录|
|mhra-fq|[MHRA Drug Safety Update — Fluoroquinolone antibiotics: must now only be prescribed when other commonly recommended antibiotics are inappropriate](https://www.gov.uk/drug-safety-update/fluoroquinolone-antibiotics-must-now-only-be-prescribed-when-other-commonly-recommended-antibiotics-are-inappropriate)|2024|
|fda-nsaid-pregnancy|[U.S. FDA — FDA recommends avoiding use of NSAIDs in pregnancy at 20 weeks or later because they can result in low amniotic fluid](https://www.fda.gov/drugs/drug-safety-and-availability/fda-recommends-avoiding-use-nsaids-pregnancy-20-weeks-or-later-because-they-can-result-low-amniotic)|15 October 2020|
|aaos-plantar|[AAOS OrthoInfo — Plantar Fasciitis and Bone Spurs](https://orthoinfo.aaos.org/en/diseases--conditions/plantar-fasciitis-and-bone-spurs/)|未记录|
|aaos-ankle|[AAOS OrthoInfo — Sprained Ankle](https://orthoinfo.aaos.org/en/diseases--conditions/sprained-ankle/)|未记录|
|aaos-shin|[AAOS OrthoInfo — Shin Splints](https://orthoinfo.aaos.org/en/diseases--conditions/shin-splints/)|未记录|
|acp-lbp-2017|[PubMed — Qaseem A et al. Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians. Ann Intern Med 2017;166:514-30](https://pubmed.ncbi.nlm.nih.gov/28192789/)|未记录|
|efns-tth-2010|[PubMed — Bendtsen L et al. EFNS guideline on the treatment of tension-type headache. Eur J Neurol 2010;17:1318-25](https://pubmed.ncbi.nlm.nih.gov/20482606/)|未记录|
|lewis-2016|[PubMed — Lewis J. Rotator cuff related shoulder pain: Assessment, management and uncertainties. Man Ther 2016;23:57-68](https://pubmed.ncbi.nlm.nih.gov/27083390/)|未记录|
|coombes-2013|[PubMed — Coombes BK et al. Effect of corticosteroid injection, physiotherapy, or both on clinical outcomes in patients with unilateral lateral epicondylalgia: a randomized controlled trial. JAMA 2013;309:461-9](https://pubmed.ncbi.nlm.nih.gov/23385272/)|未记录|
|leap-2018|[PubMed — Mellor R et al. Education plus exercise versus corticosteroid injection use versus a wait and see approach on global outcome and pain from gluteal tendinopathy (LEAP). BMJ 2018;361:k1662](https://pubmed.ncbi.nlm.nih.gov/29720374/)|未记录|
|holmich-1999|[PubMed — Hölmich P et al. Effectiveness of active physical training as treatment for long-standing adductor-related groin pain in athletes: randomised trial. Lancet 1999;353:439-43](https://pubmed.ncbi.nlm.nih.gov/9989713/)|未记录|
|pfp-consensus-2016|[PubMed Central (full text) — Crossley KM et al. 2016 Patellofemoral pain consensus statement, part 2: recommended physical interventions. Br J Sports Med 2016;50:844-52](https://pmc.ncbi.nlm.nih.gov/articles/PMC4975825/)|未记录|
|jospt-pfp-2019|[PubMed — Willy RW et al. Patellofemoral Pain: Clinical Practice Guidelines (JOSPT 2019;49(9):CPG1-CPG95)](https://pubmed.ncbi.nlm.nih.gov/31475628/)|未记录|
|alfredson-1998|[PubMed — Alfredson H et al. Heavy-load eccentric calf muscle training for the treatment of chronic Achilles tendinosis. Am J Sports Med 1998;26:360-6](https://pubmed.ncbi.nlm.nih.gov/9617396/)|未记录|
|jospt-neck-2017|[JOSPT — Blanpied PR et al. Neck Pain: Revision 2017 (JOSPT CPG)](https://www.jospt.org/doi/10.2519/jospt.2017.0302)|未记录|
|jospt-achilles-2024|[JOSPT — Chimenti RL et al. Midportion Achilles Tendinopathy Revision 2024 (JOSPT CPG)](https://www.jospt.org/doi/10.2519/jospt.2024.0302)|未记录|
|jospt-ankle-2021|[JOSPT — Martin RL et al. Lateral Ankle Ligament Sprains Revision 2021 (JOSPT CPG)](https://www.jospt.org/doi/10.2519/jospt.2021.0302)|未记录|
|nhs-stroke|[NHS — Stroke – Symptoms](https://www.nhs.uk/conditions/stroke/symptoms/)|未记录|
|nhs-sah|[NHS — Subarachnoid haemorrhage](https://www.nhs.uk/conditions/subarachnoid-haemorrhage/)|未记录|
|nhs-meningitis|[NHS — Meningitis](https://www.nhs.uk/conditions/meningitis/)|未记录|
|nhs-pe|[NHS — Pulmonary embolism](https://www.nhs.uk/conditions/pulmonary-embolism/)|未记录|
|nhs-nf|[NHS — Necrotising fasciitis](https://www.nhs.uk/conditions/necrotising-fasciitis/)|未记录|
|nhs-cellulitis|[NHS — Cellulitis](https://www.nhs.uk/conditions/cellulitis/)|未记录|
|nhs-septic|[NHS — Septic arthritis](https://www.nhs.uk/conditions/septic-arthritis/)|未记录|
|nhs-head-injury|[NHS — Head injury and concussion](https://www.nhs.uk/conditions/head-injury-and-concussion/)|reviewed 29 May 2025|
|nhs-glaucoma|[NHS — Glaucoma](https://www.nhs.uk/conditions/glaucoma/)|未记录|
|nhs-gca|[NHS — Temporal arteritis](https://www.nhs.uk/conditions/temporal-arteritis/)|未记录|
|nhs-epiglottitis|[NHS — Epiglottitis](https://www.nhs.uk/conditions/epiglottitis/)|未记录|
|nhs-tonsillitis|[NHS — Tonsillitis (including quinsy)](https://www.nhs.uk/conditions/tonsillitis/)|未记录|
|nhs-angina|[NHS — Angina](https://www.nhs.uk/conditions/angina/)|未记录|
|nhs-aaa|[NHS — Abdominal aortic aneurysm](https://www.nhs.uk/conditions/abdominal-aortic-aneurysm/)|未记录|
|nhs-dislocated-shoulder|[NHS — Dislocated shoulder](https://www.nhs.uk/conditions/dislocated-shoulder/)|未记录|
|nhs-broken-wrist|[NHS — Broken arm or wrist](https://www.nhs.uk/conditions/broken-arm-or-wrist/)|未记录|
|nhs-broken-ankle|[NHS — Broken ankle](https://www.nhs.uk/conditions/broken-ankle/)|未记录|
|nhs-broken-hip|[NHS — Broken hip](https://www.nhs.uk/conditions/broken-hip/)|未记录|
|nhs-bites|[NHS — Animal and human bites](https://www.nhs.uk/conditions/animal-and-human-bites/)|未记录|
|nhs-gallstones|[NHS — Gallstones](https://www.nhs.uk/conditions/gallstones/)|未记录|
|nhs-kidney-infection|[NHS — Kidney infection](https://www.nhs.uk/conditions/kidney-infection/)|未记录|
|nhs-kidney-stones|[NHS — Kidney stones](https://www.nhs.uk/conditions/kidney-stones/)|未记录|
|nhs-shingles|[NHS — Shingles](https://www.nhs.uk/conditions/shingles/)|未记录|
|nhs-ectopic|[NHS — Ectopic pregnancy](https://www.nhs.uk/conditions/ectopic-pregnancy/)|未记录|
|nhs-baby-movements|[NHS — Your baby’s movements](https://www.nhs.uk/pregnancy/keeping-well/your-babys-movements/)|未记录|
|nhs-preeclampsia|[NHS — Pre-eclampsia](https://www.nhs.uk/conditions/pre-eclampsia/)|未记录|
|nhs-appendicitis|[NHS — Appendicitis](https://www.nhs.uk/conditions/appendicitis/)|未记录|
|nhs-hernia|[NHS — Hernia](https://www.nhs.uk/conditions/hernia/)|未记录|
|nhs-testicle-pain|[NHS — Testicle pain](https://www.nhs.uk/symptoms/testicle-pain/)|未记录|
|nhs-ovarian-cyst|[NHS — Ovarian cyst](https://www.nhs.uk/conditions/ovarian-cyst/)|未记录|
|nhs-dvt|[NHS — DVT (deep vein thrombosis)](https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/)|未记录|
|nhs-compartment|[NHS — Compartment syndrome](https://www.nhs.uk/conditions/compartment-syndrome/)|未记录|
|nice-ng232|[NICE — Head injury: assessment and early management (NG232) – Recommendations](https://www.nice.org.uk/guidance/ng232/chapter/Recommendations)|未记录|
|nice-ng234|[NICE — Spinal metastases and metastatic spinal cord compression (NG234) – Recommendations](https://www.nice.org.uk/guidance/ng234/chapter/Recommendations)|未记录|
|nice-ng19|[NICE — Diabetic foot problems: prevention and management (NG19) – Recommendations](https://www.nice.org.uk/guidance/ng19/chapter/Recommendations)|未记录|
|medlineplus-rhabdo|[MedlinePlus (U.S. National Library of Medicine) — Rhabdomyolysis](https://medlineplus.gov/ency/article/000473.htm)|未记录|
|medlineplus-dissection|[MedlinePlus (U.S. National Library of Medicine) — Aortic dissection](https://medlineplus.gov/ency/article/000181.htm)|未记录|
|medlineplus-torsion|[MedlinePlus (U.S. National Library of Medicine) — Testicular torsion](https://medlineplus.gov/ency/article/000517.htm)|未记录|
|aaos-rotator-cuff|[AAOS OrthoInfo — Rotator Cuff Tears](https://www.orthoinfo.org/diseases--conditions/rotator-cuff-tears/)|未记录|
|aaos-biceps-elbow|[AAOS OrthoInfo — Biceps Tendon Tear at the Elbow](https://www.orthoinfo.org/diseases--conditions/biceps-tendon-tear-at-the-elbow/)|未记录|
|aaos-scaphoid|[AAOS OrthoInfo — Scaphoid Fracture of the Wrist](https://www.orthoinfo.org/diseases--conditions/scaphoid-fracture-of-the-wrist/)|未记录|
|aaos-scfe|[AAOS OrthoInfo — Slipped Capital Femoral Epiphysis (SCFE)](https://www.orthoinfo.org/diseases--conditions/slipped-capital-femoral-epiphysis-scfe/)|未记录|
|aaos-compartment|[AAOS OrthoInfo — Compartment Syndrome](https://www.orthoinfo.org/diseases--conditions/compartment-syndrome/)|未记录|
|aaos-achilles|[AAOS OrthoInfo — Achilles Tendon Rupture (Tear)](https://www.orthoinfo.org/diseases--conditions/achilles-tendon-rupture-tear/)|未记录|
|aaos-stress|[AAOS OrthoInfo — Stress Fractures](https://www.orthoinfo.org/diseases--conditions/stress-fractures/)|未记录|
|nhsinform-ex-neck|[NHS inform (Scotland) — Exercises for neck problems](https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-neck-problems/)|未记录|
|nhsinform-ex-back|[NHS inform (Scotland) — Exercises to help with back pain](https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-back-pain/)|未记录|
|nhsinform-ex-shoulder|[NHS inform (Scotland) — Exercises for shoulder problems](https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/arm-shoulder-and-hand-problems-and-conditions/exercises-for-shoulder-problems/)|未记录|
|nhsinform-ex-tennis|[NHS inform (Scotland) — Exercises to help with tennis elbow](https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/arm-shoulder-and-hand-problems-and-conditions/exercises-for-tennis-elbow)|未记录|
|nhsinform-ex-golfers|[NHS inform (Scotland) — Exercises to help with golfers elbow](https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/arm-shoulder-and-hand-problems-and-conditions/exercises-for-golfers-elbow)|未记录|
|nhsinform-ex-hip|[NHS inform (Scotland) — Exercises for hip problems](https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-hip-problems/)|未记录|
|nhsinform-ex-knee|[NHS inform (Scotland) — Exercises for knee problems](https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-knee-problems/)|未记录|
|nhs-ex-flexibility|[NHS — Flexibility exercises](https://www.nhs.uk/live-well/exercise/flexibility-exercises/)|reviewed 20 November 2023|
|nhs-ex-strength|[NHS — Strength exercises](https://www.nhs.uk/live-well/exercise/strength-exercises/)|reviewed 28 February 2024|
|nhs-ex-balance|[NHS — Balance exercises](https://www.nhs.uk/live-well/exercise/balance-exercises/)|reviewed 7 November 2023|
|nhs-ex-cooldown|[NHS — How to stretch after exercising](https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising/)|reviewed 16 March 2026|
|nhs-walking|[NHS — Walking for health](https://www.nhs.uk/live-well/exercise/walking-for-health/)|未记录|
|nhs-activity-adults|[NHS — Physical activity guidelines for adults aged 19 to 64](https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/)|未记录|
|nhs-tmd|[NHS — Temporomandibular disorder (TMD)](https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/)|reviewed 20 June 2023|
|nhs-knee-replacement-alt|[NHS — Knee replacement – Alternatives](https://www.nhs.uk/tests-and-treatments/knee-replacement/alternatives/)|未记录|
|aaos-prog-shoulder|[AAOS OrthoInfo — Rotator Cuff and Shoulder Conditioning Program](https://www.orthoinfo.org/recovery/rotator-cuff-and-shoulder-conditioning-program/)|未记录|
|aaos-prog-knee|[AAOS OrthoInfo — Knee Conditioning Program](https://www.orthoinfo.org/recovery/knee-conditioning-program/)|未记录|
|aaos-prog-hip|[AAOS OrthoInfo — Hip Conditioning Program](https://www.orthoinfo.org/recovery/hip-conditioning-program/)|未记录|
|aaos-prog-foot|[AAOS OrthoInfo — Foot and Ankle Conditioning Program](https://www.orthoinfo.org/recovery/foot-and-ankle-conditioning-program/)|未记录|
|aaos-prog-spine|[AAOS OrthoInfo — Spine Conditioning Program](https://www.orthoinfo.org/recovery/spine-conditioning-program)|未记录|
|aaos-achilles-tendinitis|[AAOS OrthoInfo — Achilles Tendinitis](https://www.orthoinfo.org/diseases--conditions/achilles-tendinitis/)|未记录|
|cuh-neck|[Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy) — Neck exercises and advice](https://www.cuh.nhs.uk/patient-information/neck-exercises-and-advice/)|未记录|
|cuh-thoracic|[Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy) — Thoracic spine exercises](https://www.cuh.nhs.uk/patient-information/thoracic-spine-exercises/)|approved 16 July 2024|
|cuh-back-mobility|[Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy) — Back mobility exercises](https://www.cuh.nhs.uk/patient-information/back-mobility-exercises/)|未记录|
|cuh-shoulder-strength|[Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy) — Shoulder strengthening exercises](https://www.cuh.nhs.uk/patient-information/shoulder-strengthening-exercises/)|未记录|
|cuh-hip-stretches|[Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy) — Stretches for the hip](https://www.cuh.nhs.uk/patient-information/stretches-for-the-hip/)|未记录|
|cuh-hip-strength|[Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy) — Hip strengthening exercises](https://www.cuh.nhs.uk/patient-information/hip-strengthening-exercises/)|未记录|
|cuh-pfp|[Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy) — Patello femoral syndrome (anterior knee pain or chondromalacia patella)](https://www.cuh.nhs.uk/patient-information/patello-femoral-syndrome-anterior-knee-pain-or-chondromalacia-patella/)|未记录|
|cuh-ankle-injury|[Cambridge University Hospitals NHS FT — Caring for your ankle injury](https://www.cuh.nhs.uk/patient-information/caring-for-your-ankle-injury/)|未记录|
|cuh-early-knee|[Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy) — Early knee exercises videos (with transcripts)](https://www.cuh.nhs.uk/our-services/physiotherapy-outpatients/outpatient-physio-resources/resources/knee/early-knee-exercises/)|未记录|
|hse-dse-posture|[UK Health and Safety Executive (HSE) — Good posture when using display screen equipment](https://www.hse.gov.uk/msd/dse/good-posture.htm)|未记录|
|hse-dse-breaks|[UK Health and Safety Executive (HSE) — Work routine and breaks (display screen equipment)](https://www.hse.gov.uk/msd/dse/work-routine.htm)|未记录|
|hse-handling|[UK Health and Safety Executive (HSE) — Good handling technique](https://www.hse.gov.uk/msd/manual-handling/good-handling-technique.htm)|未记录|
|nhs-teeth-grinding|[NHS — Teeth grinding (bruxism)](https://www.nhs.uk/conditions/teeth-grinding/)|reviewed 8 April 2026|
|nhs-cough|[NHS — Cough](https://www.nhs.uk/symptoms/cough/)|未记录|
|nhs-headaches|[NHS — Headaches](https://www.nhs.uk/conditions/headaches/)|未记录|
|nhs-leg-cramps|[NHS — Leg cramps](https://www.nhs.uk/conditions/leg-cramps/)|未记录|
|nhs-running-injuries|[NHS — Knee pain and other running injuries](https://www.nhs.uk/live-well/exercise/running-and-aerobic-exercises/knee-pain-and-other-running-injuries/)|未记录|
|aaos-impingement|[AAOS OrthoInfo — Shoulder Impingement/Rotator Cuff Tendinitis](https://orthoinfo.aaos.org/en/diseases--conditions/shoulder-impingementrotator-cuff-tendinitis/)|未记录|
|aaos-tennis|[AAOS OrthoInfo — Tennis Elbow (Lateral Epicondylitis)](https://orthoinfo.aaos.org/en/diseases--conditions/tennis-elbow-lateral-epicondylitis/)|未记录|
|aaos-soft-tissue|[AAOS OrthoInfo — Sprains, Strains, and Other Soft-Tissue Injuries](https://orthoinfo.aaos.org/en/diseases--conditions/sprains-strains-and-other-soft-tissue-injuries/)|未记录|
|aaos-low-back|[AAOS OrthoInfo — Low Back Pain](https://orthoinfo.aaos.org/en/diseases--conditions/low-back-pain/)|未记录|
|aaos-hip-bursitis|[AAOS OrthoInfo — Hip Bursitis](https://orthoinfo.aaos.org/en/diseases--conditions/hip-bursitis/)|未记录|
|aaos-pfp|[AAOS OrthoInfo — Patellofemoral Pain Syndrome](https://orthoinfo.aaos.org/en/diseases--conditions/patellofemoral-pain-syndrome/)|未记录|
|aaos-hamstring|[AAOS OrthoInfo — Hamstring Muscle Injuries](https://orthoinfo.aaos.org/en/diseases--conditions/hamstring-muscle-injuries/)|未记录|
|aaos-thigh-strain|[AAOS OrthoInfo — Muscle Strains in the Thigh](https://orthoinfo.aaos.org/en/diseases--conditions/muscle-strains-in-the-thigh/)|未记录|
|aaos-cervical-radiculopathy|[AAOS OrthoInfo — Cervical Radiculopathy (Pinched Nerve)](https://orthoinfo.aaos.org/en/diseases--conditions/cervical-radiculopathy-pinched-nerve/)|未记录|
|aaos-dequervain|[AAOS OrthoInfo — De Quervain's Tendinosis](https://orthoinfo.aaos.org/en/diseases--conditions/de-quervains-tendinosis/)|未记录|
|aaos-fai|[AAOS OrthoInfo — Femoroacetabular Impingement](https://orthoinfo.aaos.org/en/diseases--conditions/femoroacetabular-impingement/)|未记录|
|aaos-meniscus|[AAOS OrthoInfo — Meniscus Tears](https://orthoinfo.aaos.org/en/diseases--conditions/meniscus-tears/)|未记录|
|aaos-patellar|[AAOS OrthoInfo — Patellar Tendon Tear](https://orthoinfo.aaos.org/en/diseases--conditions/patellar-tendon-tear/)|未记录|
|aaos-collateral|[AAOS OrthoInfo — Collateral Ligament Injuries](https://orthoinfo.aaos.org/en/diseases--conditions/collateral-ligament-injuries/)|未记录|
|aaos-pes-anserine|[AAOS OrthoInfo — Pes Anserine (Knee Tendon) Bursitis](https://orthoinfo.aaos.org/en/diseases--conditions/pes-anserine-knee-tendon-bursitis/)|未记录|
|aaos-itb|[AAOS OrthoInfo — Iliotibial Band (IT Band) Syndrome](https://orthoinfo.aaos.org/en/diseases--conditions/iliotibial-band-it-band-syndrome/)|未记录|
|aaos-quad|[AAOS OrthoInfo — Quadriceps Tendon Tear](https://orthoinfo.aaos.org/en/diseases--conditions/quadriceps-tendon-tear/)|未记录|
|aaos-acl|[AAOS OrthoInfo — Anterior Cruciate Ligament (ACL) Injuries](https://orthoinfo.aaos.org/en/diseases--conditions/anterior-cruciate-ligament-acl-injuries/)|未记录|
|pubmed-brinjikji-2015|[PubMed — Brinjikji W, et al. Systematic literature review of imaging features of spinal degeneration in asymptomatic populations. AJNR Am J Neuroradiol. 2015;36(4):811-6](https://pubmed.ncbi.nlm.nih.gov/25430861/)|未记录|
|aaos-hip-oa|[AAOS OrthoInfo — Osteoarthritis of the Hip](https://orthoinfo.aaos.org/en/diseases--conditions/osteoarthritis-of-the-hip/)|未记录|
|aaos-cervical-myelopathy|[AAOS OrthoInfo — Cervical Spondylotic Myelopathy: Spinal Cord Compression](https://orthoinfo.aaos.org/en/diseases--conditions/cervical-spondylotic-myelopathy-spinal-cord-compression/)|未记录|
|nhs-whiplash|[NHS — Whiplash](https://www.nhs.uk/conditions/whiplash/)|未记录|
|aaos-hnp-low-back|[AAOS OrthoInfo — Herniated Disk in the Lower Back](https://orthoinfo.aaos.org/en/diseases--conditions/herniated-disk-in-the-lower-back/)|未记录|
|aaos-lumbar-stenosis|[AAOS OrthoInfo — Lumbar Spinal Stenosis](https://orthoinfo.aaos.org/en/diseases--conditions/lumbar-spinal-stenosis/)|未记录|
|nhs-slipped-disc|[NHS — Slipped disc](https://www.nhs.uk/conditions/slipped-disc/)|未记录|
|nhs-spondylolisthesis|[NHS — Spondylolisthesis](https://www.nhs.uk/conditions/spondylolisthesis/)|未记录|
|nhs-as-symptoms|[NHS — Ankylosing spondylitis – Symptoms](https://www.nhs.uk/conditions/ankylosing-spondylitis/symptoms/)|未记录|
|medline-sij|[MedlinePlus (U.S. National Library of Medicine) — Sacroiliac joint pain - aftercare](https://medlineplus.gov/ency/patientinstructions/000610.htm)|未记录|
|aaos-knee-arthritis|[AAOS OrthoInfo — Arthritis of the Knee](https://orthoinfo.aaos.org/en/diseases--conditions/arthritis-of-the-knee/)|未记录|
|aaos-stress-foot|[AAOS OrthoInfo — Stress Fractures of the Foot and Ankle](https://orthoinfo.aaos.org/en/diseases--conditions/stress-fractures-of-the-foot-and-ankle/)|未记录|
|ec-112|[European Commission — 112 – the EU’s emergency phone number](https://digital-strategy.ec.europa.eu/en/policies/112)|未记录|
|govuk-australia-help|[GOV.UK (Foreign, Commonwealth & Development Office) — Australia travel advice – Getting help](https://www.gov.uk/foreign-travel-advice/australia/getting-help)|未记录|
|govuk-canada-help|[GOV.UK (Foreign, Commonwealth & Development Office) — Canada travel advice – Getting help](https://www.gov.uk/foreign-travel-advice/canada/getting-help)|未记录|
|govuk-china-help|[GOV.UK (Foreign, Commonwealth & Development Office) — China travel advice – Getting help](https://www.gov.uk/foreign-travel-advice/china/getting-help)|未记录|
|govuk-hongkong-help|[GOV.UK (Foreign, Commonwealth & Development Office) — Hong Kong travel advice – Getting help](https://www.gov.uk/foreign-travel-advice/hong-kong/getting-help)|未记录|
|govuk-india-help|[GOV.UK (Foreign, Commonwealth & Development Office) — India travel advice – Getting help](https://www.gov.uk/foreign-travel-advice/india/getting-help)|未记录|
|govuk-japan-help|[GOV.UK (Foreign, Commonwealth & Development Office) — Japan travel advice – Getting help](https://www.gov.uk/foreign-travel-advice/japan/getting-help)|未记录|
|govuk-macao-help|[GOV.UK (Foreign, Commonwealth & Development Office) — Macao travel advice – Getting help](https://www.gov.uk/foreign-travel-advice/macao/getting-help)|未记录|
|govuk-taiwan-help|[GOV.UK (Foreign, Commonwealth & Development Office) — Taiwan travel advice – Getting help](https://www.gov.uk/foreign-travel-advice/taiwan/getting-help)|未记录|
|govuk-usa-help|[GOV.UK (Foreign, Commonwealth & Development Office) — USA travel advice – Getting help](https://www.gov.uk/foreign-travel-advice/usa/getting-help)|未记录|
|nhs-999|[NHS — When to call 999](https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-call-999/)|未记录|
|nhs-ae|[NHS — When to go to A&E](https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-go-to-ae/)|未记录|
|nhs-arthritis|[NHS — Arthritis](https://www.nhs.uk/conditions/arthritis/)|未记录|
|nhs-as|[NHS — Ankylosing spondylitis](https://www.nhs.uk/conditions/ankylosing-spondylitis/)|未记录|
|nhs-bakers|[NHS — Baker's cyst](https://www.nhs.uk/conditions/bakers-cyst/)|未记录|
|nhs-bursitis|[NHS — Bursitis](https://www.nhs.uk/conditions/bursitis/)|未记录|
|nhs-chronic-pain|[NHS — Ways to manage chronic pain](https://www.nhs.uk/live-well/pain/ways-to-manage-chronic-pain/)|未记录|
|nhs-costochondritis|[NHS — Costochondritis](https://www.nhs.uk/conditions/costochondritis/)|未记录|
|nhs-frozen-shoulder|[NHS — Frozen shoulder](https://www.nhs.uk/conditions/frozen-shoulder/)|未记录|
|nhs-goitre|[NHS — Goitre](https://www.nhs.uk/conditions/goitre/)|未记录|
|nhs-gout|[NHS — Gout](https://www.nhs.uk/conditions/gout/)|未记录|
|nhs-heel|[NHS — Heel pain](https://www.nhs.uk/conditions/heel-pain/)|未记录|
|nhs-lumps|[NHS — Lumps](https://www.nhs.uk/conditions/lumps/)|未记录|
|nhs-migraine|[NHS — Migraine](https://www.nhs.uk/conditions/migraine/)|未记录|
|nhs-mortons|[NHS — Morton's neuroma](https://www.nhs.uk/conditions/mortons-neuroma/)|未记录|
|nhs-pmr|[NHS — Polymyalgia rheumatica](https://www.nhs.uk/conditions/polymyalgia-rheumatica/)|未记录|
|nhs-pregnancy-exercise|[NHS — Exercise in pregnancy](https://www.nhs.uk/pregnancy/keeping-well/exercise/)|未记录|
|nhs-sciatica|[NHS — Sciatica](https://www.nhs.uk/conditions/sciatica/)|未记录|
|nhs-sinusitis|[NHS — Sinusitis (sinus infection)](https://www.nhs.uk/conditions/sinusitis-sinus-infection/)|未记录|
|nhs-swollen-glands|[NHS — Swollen glands](https://www.nhs.uk/conditions/swollen-glands/)|未记录|
|nhs-tailbone|[NHS — Tailbone (coccyx) pain](https://www.nhs.uk/conditions/tailbone-coccyx-pain/)|未记录|
|nhs-trigger-finger|[NHS — Trigger finger](https://www.nhs.uk/conditions/trigger-finger/)|未记录|
|nice-ng193|[NICE — Chronic pain (primary and secondary) in over 16s (NG193) – Recommendations](https://www.nice.org.uk/guidance/ng193/chapter/Recommendations)|未记录|
|ostax-head-neck|[OpenStax (Rice University, open textbook) — Anatomy and Physiology 2e, 11.3 Axial Muscles of the Head, Neck, and Back](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-3-axial-muscles-of-the-head-neck-and-back)|未记录|
|ostax-trunk|[OpenStax (Rice University, open textbook) — Anatomy and Physiology 2e, 11.4 Axial Muscles of the Abdominal Wall and Thorax](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-4-axial-muscles-of-the-abdominal-wall-and-thorax)|未记录|
|ostax-upper-limb|[OpenStax (Rice University, open textbook) — Anatomy and Physiology 2e, 11.5 Muscles of the Pectoral Girdle and Upper Limbs](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs)|未记录|
|ostax-lower-limb|[OpenStax (Rice University, open textbook) — Anatomy and Physiology 2e, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs)|未记录|
|doha-2015|[PubMed Central (full text) — Weir A et al. Doha agreement meeting on terminology and definitions in groin pain in athletes. Br J Sports Med 2015;49:768-74](https://pmc.ncbi.nlm.nih.gov/articles/PMC4484366/)|未记录|
|nhs-cervical-spondylosis|[NHS — Cervical spondylosis](https://www.nhs.uk/conditions/cervical-spondylosis/)|未记录|
|nhs-osteomyelitis|[NHS — Osteomyelitis](https://www.nhs.uk/conditions/osteomyelitis/)|未记录|
|nhs-osteoporosis|[NHS — Osteoporosis](https://www.nhs.uk/conditions/osteoporosis/)|未记录|
|pmc-vad-2023|[PubMed Central (full text) — Symptoms of Patients With Vertebral Artery Dissection Presenting to Chiropractors: A Systematic Review and Meta-Analysis. Cureus 2023;15:e51297](https://pmc.ncbi.nlm.nih.gov/articles/PMC10822691/)|未记录|
|roh-golfers|[Royal Orthopaedic Hospital NHS Foundation Trust — Golfer’s Elbow/Medial Epicondylitis](https://roh.nhs.uk/services-information/therapy/golfers-elbow)|未记录|
|cc-neck-anatomy|[Cleveland Clinic — Neck Muscles](https://my.clevelandclinic.org/health/body/21670-neck-muscles)|未记录|
|kenhub-levator|[Kenhub — Levator scapulae muscle](https://www.kenhub.com/en/library/anatomy/levator-scapulae-muscle)|未记录|
|kenhub-deltoid|[Kenhub — Deltoid muscle](https://www.kenhub.com/en/library/anatomy/the-deltoid-muscle)|未记录|
|kenhub-triceps|[Kenhub — Triceps brachii muscle](https://www.kenhub.com/en/library/anatomy/triceps-brachii-muscle)|未记录|
|kenhub-latissimus|[Kenhub — Latissimus dorsi muscle](https://www.kenhub.com/en/library/anatomy/latissimus-dorsi-muscle)|未记录|
|kenhub-gastrocnemius|[Kenhub — Gastrocnemius muscle](https://www.kenhub.com/en/library/anatomy/gastrocnemius-muscle)|未记录|
|kenhub-fibularis|[Kenhub — Fibularis (peroneus) longus muscle](https://www.kenhub.com/en/library/anatomy/peroneus-longus-muscle)|未记录|
|medlineplus-heart-attack|[MedlinePlus (U.S. National Library of Medicine) — Heart attack](https://medlineplus.gov/ency/article/000195.htm)|未记录|
|ros-exercise-safely|[Royal Osteoporosis Society — How to exercise safely for bones](https://theros.org.uk/information-and-support/exercise/how-to-exercise-safely-for-bones/)|未记录|
|glos-fight-bite|[Gloucestershire Hospitals NHS Foundation Trust — Fight Bite Injury](https://www.gloshospitals.nhs.uk/our-services/services-we-offer/trauma-orthopaedics/hand-clinic/hand-trauma/the-fight-bite-injury/)|未记录|
|lincs-achilles|[Lincolnshire NHS physiotherapy — Achilles tendon pain](https://www.lincsphysio.nhs.uk/self-care/specific-conditions/achilles-tendon-pain)|未记录|

## 附录 C：复现材料

- inventory.json：完整分组、来源表、支持等级、无直接来源说明及历史未匹配引用。
- ../../scripts/audit-provenance.cjs：只读盘点脚本。根目录执行 node scripts/audit-provenance.cjs 可重新生成本报告及清单。
- ../evidence-trace-2026-10-20/verification.json、../detail-map-2026-10-22/verification.json：历史核验依据。
