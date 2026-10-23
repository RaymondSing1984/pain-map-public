# 精细地图待补来源：Codex 核对报告

核对日期：2026-10-23。任务依据：[任务书](codex-task-unsourced-items.md)。本次完成必做的来源报告，不实施可选的产品改动，不改变发布状态。工作区原有未提交修改全部保留。

## 阅读与验收口径

- 下文“可以上线”仅指所列的窄范围文字证据足够，仍按任务书交由 Claude 复核；不表示整个鉴别卡、图或练习已满足全部字段要求。
- `direct` 指摘录直接支持这句话；`partial` 指范围或用途有差异。没有把推测标成直接证据。
- [候选摘录清单](codex-source-candidates.json) 包含每条逐字摘录、URL、小节位置和稳定的报告 ID；文末附可读表。[核对结果](codex-source-verification.json) 记录本机 HTTP 状态与精确匹配结果。
- [复核脚本](verify-codex-sources.mjs) 直接读取 `scripts/verify-evidence.ts` 中的 `htmlToText`、`norm` 定义，使用相同的 PubMed 摘要 / Europe PMC 全文接口。不会把候选来源注入正式数据。运行：`node audits/detail-map-2026-10-22/verify-codex-sources.mjs`。
- 最终重跑结果：22 / 22 条摘录逐字匹配通过，0 失败、0 受阻。首次请求曾有网络受阻，重试已恢复；候选结论仍取决于证据范围是否完整。
- `ok` 是本机逐字匹配；`blocked` 是网络受阻，不算通过。检索工具打开正文不冒充本项目浏览器 DOM 核验，也没有伪造 browser-verification.json。小节名经人工阅读，不是自动验证的 HTML 锚点。
- 页面未明确展示更新日期的，记为“未见”，不使用搜索抓取日期代替更新时间。

## 1. L4 / L5 / S1 与 C5–C8 静态知识图

**结论：只能部分上线；已找到解剖/临床表格，不再适合笼统记为“没有公开来源”，但本报告未完成七个节段每个特征的逐条摘录矩阵，完整图暂不上线。**

| 来源与日期 | 已核实范围 | 限制 |
|---|---|---|
| AAPM&R，Cervical Radiculopathy，2024-03-27；[原文](https://now.aapmr.org/cervical-radiculopathy/) | Physical examination 列出 C5–C8 感觉、肌力及部分反射；明确个体分布变异 | C8 段未给出标准深腱反射，不能人为补一个；C5 反射描述与 MSD 表格不同，不宜未经审阅拼接 |
| MSD Manual，Nerve Root Disorders，更新日期未记录；[原文](https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/nerve-root-disorders) | Symptoms of Common Radiculopathies by Cord Level 表列 L4、L5、S1，也列 C5–C7 | L5 没有列标准深腱反射；不能把“未列出”写成“反射正常” |

已可采用的窄范围文字：L4 相关感觉异常可涉及小腿内侧和踝部（`root-l4`，direct）；神经根疼痛分布存在明显个体差异（`cervical-variability`，direct）。它们不足以单独支撑完整七节段图。

拟用 ID：尚不新增用户数据 ID，知识图作为独立固定内容。必须保留任务书要求的医生确认提示，不与用户选择联动。未核实的每个肌力、感觉区、反射仍需补齐短摘录；不能从参考图复制未获许可的插图。

## 2. 牵涉痛区别与小关节疼痛

### 2.1 躯体牵涉痛与神经根痛

来源：NeuPSIG 工作组原始共识，2023，Recommendations for terminology and the identification of neuropathic pain in people with spine-related leg pain；[公开全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10348639/)，Table 1。PMC 网页遇到验证，但项目所用 Europe PMC 全文接口可访问。

| 对应 | 拟上线文字 | 证据 | 支持 / 结论 |
|---|---|---|---|
| `sciatica`，臀部/大腿后侧说明 | 躯体牵涉痛可范围较广、难定位，不按皮节分布。 | `somatic-referral` | direct；可以上线固定科普文字 |
| 同上 | 神经根痛可呈电击样、烧灼样等性质。 | `radicular-quality` | direct；可以上线固定科普文字 |

**不能据此做二选一判断。** 原文描述的是相关腿痛类别，并非验证“只痛到臀部/大腿后侧”的诊断规则；如用于这一特定位置的鉴别解释，应标 partial，并注明“位置或疼痛性质单独不能区分”。更不能用没有麻木或无力来排除神经根痛。

### 2.2 小关节相关疼痛

来源：Cleveland Clinic，Facet Arthropathy，2025-11-18；[原文](https://my.clevelandclinic.org/health/diseases/facet-arthropathy)。

拟新增鉴别项名称宜为“小关节关节病相关疼痛”（候选 `facetArthropathy`，尚未落地），不把关节退变等同于全部小关节源性疼痛。

| 拟上线文字 | 位置 / 证据 | 支持 / 结论 |
|---|---|---|
| 小关节关节病的疼痛可在后伸、旋转时加重。 | Facet arthropathy symptoms；`facet-symptom` | direct；可以上线 |
| 医生需结合查体及检查判断。 | How doctors diagnose facet arthropathy；`facet-diagnosis` | direct；可以上线 |

已满足任务书要求的“表现 + 医生判断”两方面摘录。挂到腰部脊柱两旁属于产品分区映射，应另标 partial；本页不是特定体表分区验证研究。不根据勾选后伸/旋转痛对它排序。

## 3. 肩胛间痛、颈源性头痛与枕下肌

| 对应 | 拟上线文字 | 来源 / 日期 / 位置 | 证据与结论 |
|---|---|---|---|
| `neckInterscapular` → 既有 `cervicalRadiculopathy` | 颈神经根病的疼痛有时可涉及肩胛骨内侧缘。 | AAPM&R Cervical Radiculopathy，2024-03-27；Physical examination / C5 | `scapular-referral`；对原文为 direct，对整个“两肩胛之间”分区为 partial；只能部分上线，不能写成该处疼痛通常就是神经根病 |
| 枕下区域候选 `cervicogenicHeadache` | 颈源性头痛是源于颈椎问题的头痛。 | Cleveland Clinic，Cervicogenic Headache，2024-07-11；What is a cervicogenic headache?；[原文](https://my.clevelandclinic.org/health/diseases/cervicogenic-headache) | `cervicogenic-definition`；direct，可以上线 |
| 同上 | 转动颈部可能使头痛加重。 | 同页 What are the symptoms… | `cervicogenic-feature`；direct，可以上线 |

实施时保留 `neckInterscapular` 的心脏提醒、原有就医提示；新鉴别项在后。颈源性头痛独立于 `tensionHeadache`，不能仅改紧张型头痛名称。

**枕下肌群或菱形肌作为独立病因：未找到满足本次逐项出处标准的来源。** 查阅的 AAPM&R 页面支持神经根相关肩胛痛，不支持据位置归因为菱形肌；Cleveland Clinic 颈源性头痛页也不足以把枕下肌群单列为确诊来源。

## 4. 无外伤的卡住 / 打软腿

来源：NHS，Knee pain；[现行网址](https://www.nhs.uk/symptoms/knee-pain/)，页面更新时间未记录。位置：Urgent advice: Get advice from 111 now if；证据 `knee-locking`，direct。

**结论：维持现状，不新增更高级别的危险信号。** 原文要求现在联系 NHS 111，且此建议没有“必须有外伤”的前提。这正是现有膝部通用就医提示所据的页面，并未找到比其更高紧急程度的新证据。不能将其改写为常规随访，也不能据此把全部无外伤卡住升级为立即急诊。

## 5. 影像术语

以下均为候选术语，不修改现有存储 ID。“可以上线”限定为定义句；完整卡片的症状、分级、就医提示仍应分别配证据。

| 候选用语 / ID | 拟上线文字 | 机构、页面、日期、位置 | 支持程度 / 结论 |
|---|---|---|---|
| Modic 改变 / `modicChanges` | 指椎体终板及邻近骨髓的改变。 | AO Spine，Modic changes: updated insights…，2025-08-29；Introduction；[原文](https://www.aofoundation.org/spine/about-aospine/blog/2025/udby-modic-changes-in-spine-surgery)；`modic` | direct 的窄定义；只能部分上线：定义摘录已匹配，尚无逐项 MRI 分型摘录；该页为专家文章，不当作指南，不引申抗生素治疗 |
| 许莫氏结节 / `schmorlNode` | 椎间盘组织经终板进入椎体内。 | Walters 等，Magnetic resonance imaging of acute symptomatic…，1991；PubMed Abstract；[原文](https://pubmed.ncbi.nlm.nih.gov/1754491/)；`schmorl` | direct 定义，可以上线；研究讨论急性症状病例，不能由它推导一般人群患病率或所有结节会痛 |
| 骨髓水肿 / `boneMarrowEdema` | 骨髓内出现液体积聚。 | Cleveland Clinic，Bone Marrow Edema，2023-01-03；导语；[原文](https://my.clevelandclinic.org/health/diseases/24622-bone-marrow-edema)；`marrow-edema` | direct，可以上线患者教育定义；不把它等同于感染或癌症 |
| 关节积液 / `jointEffusion` | 关节周围组织的液体增多，可出现肿胀。 | Cleveland Clinic，Joint Effusion (Swollen Joint)，2021-10-12；What is joint effusion?；[原文](https://my.clevelandclinic.org/health/symptoms/21908-joint-effusion)；`effusion` | direct 对此患者教育措辞；只能部分上线：严格的影像“关节腔内积液”定义仍需更精确出处，该页描述不能混同滑囊积液 |
| 后交叉韧带损伤 / `pclInjury` | 后交叉韧带限制胫骨过度后移；撕裂可以是部分撕裂。 | AAOS，Posterior Cruciate Ligament Injuries，未见更新日期；Anatomy / Description；[原文](https://www.orthoinfo.org/diseases--conditions/posterior-cruciate-ligament-injuries)；`pcl`、`pcl-partial` | direct；正文及摘录已核对通过，可上线所列窄范围文字。不据此补不存在的严重程度数字 |
| 颈椎曲度变直 / `cervicalStraightening` | 颈椎前凸减少可表现为变直，甚至曲度反向。 | Lippa 等，Loss of cervical lordosis: What is the prognosis?，2017；PubMed Abstract；[原文](https://pubmed.ncbi.nlm.nih.gov/28250631/)；`lordosis` | direct 定义，可以上线；不直接归因肌肉痉挛，不单凭该词判定疼痛原因 |
| 可疑感染 / 暂不定 ID | 有脊柱感染症状时需要就医。 | AANS，Spinal Infections，未见更新日期；When & How to Seek Medical Care；[原文](https://www.aans.org/patients/conditions-treatments/spinal-infections/)；`infection-care` | direct 提示，但对“报告可疑感染”仅 partial；摘录已匹配，但术语含义、报告触发时限与新神经症状急诊条款尚未配齐摘录，暂不上线完整用语 |
| 可疑肿瘤 / 暂不定 ID | 脊髓受压是需要迅速处理的急症。 | Cancer Research UK，Spinal cord compression，2024-01-24 审阅；What is spinal cord compression?；[原文](https://www.cancerresearchuk.org/about-cancer/coping/physically/spinal-cord-compression)；`cancer-compression` | direct 对受压急症，不能推广为任何“可疑肿瘤”都是受压；摘录已匹配。可疑肿瘤术语与分级尚未满足验收，暂不上线 |

### 膨出 / 突出 / 脱出

**未找到本次已成功打开并完整逐字核对的定义组合；保留现状。** 已定位到正确原始共识：Fardon 等，2014，Lumbar disc nomenclature: version 2.0，[PubMed 24768732](https://pubmed.ncbi.nlm.nih.gov/24768732/)，以及 [期刊全文](https://www.thespinejournalonline.com/article/S1529-9430%252814%252900409-4/fulltext)。摘要只能确认共识的范围，不能替代正文里的几何定义。

还查阅 [华盛顿大学术语表](https://sites.uw.edu/eradsite/trauma-radiology-reference-resource/3-spine/nomenclature-for-intervertebral-disc-herniation/)，本次网页工具和本机均无法取回正文；没有把搜索摘要当验证通过。检索到的 AJNR A4108 / PMC7965177 是相关短文，不冒充完整共识定义。不得把三种形态写成必然递进的轻、中、重分级。

其他候选访问情况：PMC7452231（Modic review）与 PMC3481099（Schmorl review）在网页工具遇到验证、Europe PMC 全文接口 HTTP 500，因此未采用这些正文摘录；不是声称这些主题没有研究。

## 6. 子区域专属练习

**结论：有明确疾病对应来源，但未形成动作、完整剂量、注意事项三部分均核对通过的上线练习；维持原有部位练习关联。**

`kneeInfrapatellar` 已包含 `patellarTendinitis`。Leeds Community Healthcare NHS 的 [Patella tendinopathy](https://leedscommunityhealthcare.nhs.uk/our-services-a-z/musculoskeletal-msk/knee-problems/known-diagnosed-knee-problems/patella-tendonopathy/)（未见更新日期）在 Recommended exercises / Isometric wall sit 70 degrees 明确列靠墙静蹲。`patellar-exercise` 支持动作，`patellar-dose` 支持每次保持时间；两者 direct 且逐字匹配，但尚未形成完整处方，不能只取“保持 30–45 秒”就补出次数、频率。页面的疼痛阈值用于进阶动作，不能无区别套给所有阶段；图片标为 AI 生成，不复用为动作正确性的证据。

额外查到但未完成逐句核对的来源：

- [AAOS IT Band Syndrome](https://www.orthoinfo.org/diseases--conditions/iliotibial-band-it-band-syndrome/)：对应 `kneeLateralUpper` / `itbSyndrome`，有疾病与拉伸、加强的关联；不能把另页通用 Hip Conditioning Program 剂量直接当该病处方。
- [AAOS Pes Anserine Bursitis](https://www.orthoinfo.org/diseases--conditions/pes-anserine-knee-tendon-bursitis)：对应 `kneeMedialBelow` / `pesAnserine`，提到物理治疗及针对性拉伸，未提供可直接使用的完整剂量。
- [NHS Borders Patellar Tendinopathy](https://www.rightdecisions.scot.nhs.uk/patient-information-leaflets/primary-community-services/physiotherapy/patellar-tendinopathy-a-guide-for-patients/)：网页访问 403，未采用。
- [AAHKS 鹅足练习](https://www.aahks.org/wp-content/uploads/2020/10/pes-bursitis-exercises.pdf)：找到学会 PDF，未完成本任务所要求的网页逐字核验，未采用。
- 腰部某一体表分区的统一专属练习：本次未找到可直接将体表位置当适应证的合格来源，不能用腰痛通用练习替代。

## 7. 自行查体可能加重损伤（可选项）

来源：Swansea Bay University Health Board，Knee Ligament Injuries，未见更新日期；[原文](https://swanseabay.nhs.wales/hospitals/a-z-services/physiotherapy/musculoskeletal-physiotherapy/knee-pain/knee-ligament-injuries/)。`self-exam` 位于 Injury management 之前。

它直接支持“请医疗人员评估，以准确诊断、避免延误处理”，不直接支持“急性损伤后自己做任何查体都会加重损伤”。**原句未找到足够支持，维持现有只写用途、不写步骤的说明。** 如改用该页提示，只能限于其膝韧带损伤背景，不能泛化到全部颈腰膝查体；摘录已逐字匹配。

## 交接结论

可供下一轮采用的主要增量是：小关节关节病的表现和医生评估要求、颈源性头痛定义与活动相关表现、躯体牵涉痛/神经根痛的固定文字区别，以及许莫氏结节、骨髓水肿、曲度变直的窄定义。肩胛间区可考虑引入既有颈神经根病项，但映射必须标部分支持。

完整神经节段图、完整练习处方、可疑肿瘤/感染术语分级、椎间盘三种形态定义仍未满足上线验收。报告没有修改正式数据，也没有增加需要冻结的用户数据 ID。未运行产品测试/构建：本次只有报告与独立证据核验文件，无产品代码改动。正式 `npm run verify:evidence` 只核对已注册证据，不能被用于声称本次候选已通过。

下面每条摘录均标注原文链接及所在小节。原文链接指向发布页面；“核验文本”仅在实际匹配使用另一公开接口时提供，便于复现。小节名称用于页内查找，未编造 HTML 锚点。

核验时间（UTC）：2026-10-23T03:03:06.784Z。

| 摘录 ID | 原文链接 | 逐字原文（每条少于 30 词） | 原文位置 | 核验 |
|---|---|---|---|---|
| root-l4 | [msdmanuals.com 原文](https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/nerve-root-disorders) | Pain, numbness, and paresthesias in the medial lower leg and ankle | Symptoms of Common Radiculopathies by Cord Level / L4 | 逐字匹配通过 |
| cervical-variability | [now.aapmr.org 原文](https://now.aapmr.org/cervical-radiculopathy/) | pain referral patterns are highly variable from person to person | Physical examination | 逐字匹配通过 |
| scapular-referral | [now.aapmr.org 原文](https://now.aapmr.org/cervical-radiculopathy/) | pain in the medial scapular border and lateral upper arm | Physical examination / C5 Radiculopathy | 逐字匹配通过 |
| somatic-referral | [pmc.ncbi.nlm.nih.gov 原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10348639/)；[核验文本](https://www.ebi.ac.uk/europepmc/webservices/rest/PMC10348639/fullTextXML) | Wide area, difficult to localise, and nondermatomal. | Table 1 / Somatic-referred pain | 逐字匹配通过 |
| radicular-quality | [pmc.ncbi.nlm.nih.gov 原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10348639/)；[核验文本](https://www.ebi.ac.uk/europepmc/webservices/rest/PMC10348639/fullTextXML) | Lancinating, shocking, electric, burning | Table 1 / Radicular pain | 逐字匹配通过 |
| facet-symptom | [my.clevelandclinic.org 原文](https://my.clevelandclinic.org/health/diseases/facet-arthropathy) | Pain that gets worse with extension and rotation | Facet arthropathy symptoms | 逐字匹配通过 |
| facet-diagnosis | [my.clevelandclinic.org 原文](https://my.clevelandclinic.org/health/diseases/facet-arthropathy) | A healthcare provider diagnoses facet arthropathy with a physical exam and tests. | How doctors diagnose facet arthropathy | 逐字匹配通过 |
| cervicogenic-definition | [my.clevelandclinic.org 原文](https://my.clevelandclinic.org/health/diseases/cervicogenic-headache) | A cervicogenic headache is head pain caused by a cervical spine (neck) issue. | What is a cervicogenic headache? | 逐字匹配通过 |
| cervicogenic-feature | [my.clevelandclinic.org 原文](https://my.clevelandclinic.org/health/diseases/cervicogenic-headache) | Your headache may get worse with neck movement. | What are the symptoms of a cervicogenic headache? | 逐字匹配通过 |
| knee-locking | [nhs.uk 原文](https://www.nhs.uk/symptoms/knee-pain/) | your knee locks, gives way or painfully clicks | Urgent advice: Get advice from 111 now if: | 逐字匹配通过 |
| modic | [aofoundation.org 原文](https://www.aofoundation.org/spine/about-aospine/blog/2025/udby-modic-changes-in-spine-surgery) | Modic changes (MC) denote a clinically meaningful vertebral endplate–marrow phenotype | Introduction | 逐字匹配通过 |
| schmorl | [pubmed.ncbi.nlm.nih.gov 原文](https://pubmed.ncbi.nlm.nih.gov/1754491/)；[核验文本](https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=1754491&rettype=abstract&retmode=text) | The intraspongious herniation of intervertebral disk material into the endplate of a vertebral body | Abstract | 逐字匹配通过 |
| marrow-edema | [my.clevelandclinic.org 原文](https://my.clevelandclinic.org/health/diseases/24622-bone-marrow-edema) | Bone marrow edema (BME) occurs when fluid builds up in your bone marrow. | Overview | 逐字匹配通过 |
| effusion | [my.clevelandclinic.org 原文](https://my.clevelandclinic.org/health/symptoms/21908-joint-effusion) | Joint effusion (a swollen joint) happens when extra fluids flood the tissues around your joint. | What is joint effusion? | 逐字匹配通过 |
| pcl | [orthoinfo.org 原文](https://www.orthoinfo.org/diseases--conditions/posterior-cruciate-ligament-injuries) | The posterior cruciate ligament keeps the shinbone from moving backward too far. | Anatomy | 逐字匹配通过 |
| pcl-partial | [orthoinfo.org 原文](https://www.orthoinfo.org/diseases--conditions/posterior-cruciate-ligament-injuries) | Many posterior cruciate ligament tears are partial tears | Description | 逐字匹配通过 |
| lordosis | [pubmed.ncbi.nlm.nih.gov 原文](https://pubmed.ncbi.nlm.nih.gov/28250631/)；[核验文本](https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=28250631&rettype=abstract&retmode=text) | loss of cervical lordosis either under the form of a simple straightening of the spine or even an inversion of the normal curvature | Abstract | 逐字匹配通过 |
| infection-care | [aans.org 原文](https://www.aans.org/patients/conditions-treatments/spinal-infections/) | Seek medical care if symptoms of a spinal infection are present. | When & How to Seek Medical Care | 逐字匹配通过 |
| cancer-compression | [cancerresearchuk.org 原文](https://www.cancerresearchuk.org/about-cancer/coping/physically/spinal-cord-compression) | Spinal cord compression is an emergency and needs to be treated quickly. | What is spinal cord compression? | 逐字匹配通过 |
| patellar-exercise | [leedscommunityhealthcare.nhs.uk 原文](https://leedscommunityhealthcare.nhs.uk/our-services-a-z/musculoskeletal-msk/knee-problems/known-diagnosed-knee-problems/patella-tendonopathy/) | Squat down against a wall, stopping the motion when your knees are bent 70 degrees. | Recommended exercises / Isometric wall sit 70 degrees | 逐字匹配通过 |
| patellar-dose | [leedscommunityhealthcare.nhs.uk 原文](https://leedscommunityhealthcare.nhs.uk/our-services-a-z/musculoskeletal-msk/knee-problems/known-diagnosed-knee-problems/patella-tendonopathy/) | Hold: 30 to 45 seconds. | Recommended exercises / Isometric wall sit 70 degrees | 逐字匹配通过 |
| self-exam | [swanseabay.nhs.wales 原文](https://swanseabay.nhs.wales/hospitals/a-z-services/physiotherapy/musculoskeletal-physiotherapy/knee-pain/knee-ligament-injuries/) | Please seek a medical assessment to ensure accurate diagnosis and prevent delays in appropriate management. | Knee Ligament Injuries / before Injury management | 逐字匹配通过 |
