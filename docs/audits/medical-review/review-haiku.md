# 医学内容审核报告（Haiku 5.5）

- 审核模型：Haiku 5.5（claude-haiku-5-5）
- 审核日期：2026-10-15
- 审核范围：`src/data/redFlags.ts`、`regions.ts`、`muscles.ts`、`exercises.ts`、`guidance.ts`、`ui.ts`、`prompt.ts`（全文阅读）
- 说明：本次未修改任何源文件。引文未逐条在线核对原文，相关项见末尾“值得确认”。

## 总体结论

本应用的正文内容整体上是保守、可读、以主流指南为方向的，危险信号的覆盖面大部分合理，练习动作中未发现会直接造成伤害的动作，三语在医学术语和剂量数字上基本一致。主要问题集中在三类：(1) 分诊层面的缺口，包括腹部缺少胆囊类危险信号、眼部急症（急性青光眼）完全缺失、感染性关节炎和发热合并肾盂肾炎的时间要求不明确；(2) 少数解剖定位错误（比目鱼肌被列为胫骨前侧、三头肌列在上臂前侧）和一处禁忌冲突（髋外侧肌腱痛时仍推荐交叉腿拉伸）；(3) 给 AI 的提示词开场白可能弱化就医建议。建议先修复 3 个“严重”项后再上线，其余按优先级处理。

## 发现的问题

### H-1 严重：红色危险信号 hotJoint 缺少“当天就医”的时间要求

- 文件/条目：`src/data/redFlags.ts` → `hotJoint`（全局信号，每个部位都会显示，level: `urgent`）
- 问题：化脓性关节炎（感染性关节炎）需要当天处理，关节红热肿合并发热时可能已有全身感染。当前文本只写“尽快”，用户可能拖延数天。同文件的 `dvt`、`gca` 已采用“当天就医”的写法，此处不一致。
- 当前原文：
  - zh：`'关节红、肿、发热，尤其伴有发烧'`
  - en：`'A red, hot, swollen joint, especially with fever'`
  - ja：`'関節が赤く腫れて熱をもっている（特に発熱を伴う場合）'`
- 建议替换（保持 level: `urgent`）：
  - zh：`'关节红、肿、发热；若同时发烧，请当天就医（不舒服或症状加重时去急诊）'`
  - en：`'A red, hot, swollen joint. With fever, see a doctor the same day (go to emergency if you feel unwell)'`
  - ja：`'関節が赤く腫れて熱をもっている。発熱を伴う場合は当日中に受診（具合が悪ければ救急へ）'`

### H-2 严重：腹部区域缺少胆囊类危险信号

- 文件/条目：`src/data/regions.ts` → `abdomen`（`redFlags`）
- 问题：右上腹痛是腹部最常见的疼痛位置之一。`gallbladder` 信号只挂在 `flank` 和 `shoulderBlade` 上，用户点“腹部”时看不到该信号。
- 当前原文：`redFlags: ['appendicitis', 'aorta', 'pregnancy', 'hernia'],`
- 建议替换：`redFlags: ['appendicitis', 'gallbladder', 'aorta', 'pregnancy', 'hernia'],`（`gallbladder` 文本已写明“右上腹”，无需改文本。）

### H-3 严重：缺少急性闭角型青光眼的紧急信号

- 文件/条目：`src/data/redFlags.ts`（新增）；`src/data/regions.ts` → `headFront`（`redFlags`）
- 问题：额头/太阳穴的剧痛可能是急性青光眼发作，属于数小时内可致失明的急诊。当前只在 `headFront.notMuscle` 里提到“眼部问题”，没有任何红色信号。
- 当前原文（headFront）：`redFlags: ['thunderclap', 'feverStiffNeck', 'headInjury', 'gca', 'cardiacExertion'],`
- 建议新增到 `RED_FLAGS`：

```
{
  id: 'acuteGlaucoma',
  level: 'emergency',
  text: {
    zh: '一侧眼睛剧痛、发红，同时视力突然模糊、看灯光有彩色光圈，伴恶心或呕吐（可能是急性青光眼，需立即去急诊）',
    en: 'Sudden severe eye pain with a red eye, blurred vision, coloured halos around lights, nausea or vomiting (possible acute angle-closure glaucoma — go to emergency now)',
    ja: '片方の目の激しい痛みと充血に加え、急に視界がぼやける、光の周りに虹のような輪が見える、吐き気や嘔吐を伴う（急性緑内障発作の可能性。今すぐ救急へ）',
  },
},
```

- 并把 `headFront.redFlags` 改为：`redFlags: ['thunderclap', 'feverStiffNeck', 'headInjury', 'gca', 'cardiacExertion', 'acuteGlaucoma'],`

### H-4 中等：GCA 伴视力变化的时间要求偏弱

- 文件/条目：`src/data/redFlags.ts` → `gca`（`headFront`、`headBack` 共用）
- 问题：巨细胞动脉炎伴视力下降是紧急情况（可能数天内永久失明）。当前仅写“需当天就医”，未区分突然视力丧失。
- 当前原文：
  - zh：`'50 岁以上新出现的头痛，伴头皮触痛、咀嚼时下颌疼痛或视力变化（需当天就医）'`
  - en：`'New headache after age 50 with a tender scalp, jaw pain when chewing, or vision changes (see a doctor the same day)'`
  - ja：`'50歳以上で新たに始まった頭痛に、頭皮の圧痛、噛むときのあごの痛み、視力の変化を伴う（当日中に受診）'`
- 建议替换：
  - zh：`'50 岁以上新出现的头痛，伴头皮触痛、咀嚼时下颌疼痛或视力变化（需当天就医；突然看不清或失明请立即去急诊）'`
  - en：`'New headache after age 50 with a tender scalp, jaw pain when chewing, or vision changes (see a doctor the same day; sudden vision loss needs emergency care now)'`
  - ja：`'50歳以上で新たに始まった頭痛に、頭皮の圧痛、噛むときのあごの痛み、視力の変化を伴う（当日中に受診。急に見えなくなった場合はすぐ救急へ）'`

### H-5 中等：腰痛伴发热（肾盂肾炎）未标注当天就医

- 文件/条目：`src/data/redFlags.ts` → `kidney`（level: `urgent`）
- 问题：腰侧痛合并发热提示上尿路感染，可能进展为败血症，应当天就医。当前与“无发热的结石样绞痛”同级、未给出时限。
- 当前原文（zh）：`'腰侧（肋骨下方）痛伴发热、尿痛、尿中带血，或阵发性绞痛'`
- 建议替换：
  - zh：`'腰侧（肋骨下方）痛伴发热（请当天就医）、尿痛、尿中带血，或阵发性剧烈绞痛'`
  - en：`'Flank pain (below the ribs at the side of the back) with fever (see a doctor the same day), painful urination, blood in the urine, or waves of severe cramping pain'`
  - ja：`'わき腹〜腰の横（肋骨の下）の痛みに、発熱（当日中に受診）・排尿痛・血尿を伴う、または波のように来る激痛'`

### H-6 中等：髋部骨折信号只出现在腹股沟区域

- 文件/条目：`src/data/regions.ts` → `buttock`、`thighOuter`、`thighFront`（`redFlags`）
- 问题：老年人股骨颈/粗隆间骨折常表现为臀部、大腿外侧或大腿前侧痛，并不一定在腹股沟。`hipFracture` 只挂在 `groin`，用户点臀部或大腿外侧时看不到。
- 当前原文：
  - buttock：`redFlags: [],`
  - thighOuter：`redFlags: ['childLimp'],`
  - thighFront：`redFlags: ['childLimp', 'dvt'],`
- 建议替换：
  - buttock：`redFlags: ['hipFracture'],`
  - thighOuter：`redFlags: ['childLimp', 'hipFracture'],`
  - thighFront：`redFlags: ['childLimp', 'dvt', 'hipFracture'],`
- 注：`hipFracture` 文本中“股関節や足の付け根”等表述可在三语中补充“臀部或大腿”，例如 zh：`'老年人摔倒后髋部、臀部、大腿或腹股沟疼痛，无法站立或行走'`。

### H-7 中等：颈前肿痛伴发热或吞咽/呼吸困难缺少紧急信号

- 文件/条目：`src/data/regions.ts` → `neckFront`（`redFlags`）；`src/data/redFlags.ts`（新增）
- 问题：颈前痛伴发热、吞咽困难、流涎、声音含糊或呼吸费力，可能是咽喉周围或颈深部感染导致气道受压，需立即急诊。`neckFront.notMuscle` 只提到“咽喉感染”，没有红色信号。
- 当前原文：`redFlags: ['neckTrauma', 'feverStiffNeck', 'cardiacExertion'],`
- 建议新增到 `RED_FLAGS`：

```
{
  id: 'neckInfection',
  level: 'emergency',
  text: {
    zh: '颈部前侧肿痛并发热，伴吞咽困难、流口水、声音含糊或呼吸费力（可能是颈部深部感染，需立即去急诊）',
    en: 'Painful swelling at the front of the neck with fever, plus trouble swallowing, drooling, a muffled voice or difficulty breathing (possible deep neck infection — go to emergency now)',
    ja: '首の前の痛みと腫れに発熱を伴い、飲み込みにくい、よだれが出る、声がこもる、または息がしにくい（首の深部の感染の可能性。今すぐ救急へ）',
  },
},
```

- 并把 `neckFront.redFlags` 改为：`redFlags: ['neckTrauma', 'feverStiffNeck', 'cardiacExertion', 'neckInfection'],`

### H-8 中等：AI 提示词的开场白可能弱化就医建议

- 文件/条目：`src/data/prompt.ts` → `T.intro`
- 问题：开场白写“我没有医学背景，暂时无法方便地看医生”。这句话会让聊天 AI 倾向于用自我处理代替就医建议，与产品目标（危险信号优先）相冲突。第 5 条规则虽然要求说明何时就医，但开场白的语气会削弱它。
- 当前原文：
  - zh：`'…我没有医学背景，暂时无法方便地看医生，希望你帮我分析疼痛原因，并给出安全、以主流临床指南为依据的自我处理建议。'`
  - en：`'…I have no medical background and cannot easily see a doctor at the moment…'`
  - ja：`'…私は医学の知識がなく、今はすぐに医師にかかることが難しい状況です…'`
- 建议在每段末尾追加一句（或在 `ANSWER_RULES` 第 5 条前加入）：
  - zh：`'请不要因为我看医生不方便而降低就医建议的标准：如果需要就医或急诊，请直接、明确地告诉我。'`
  - en：`'Please do not lower your advice on seeing a doctor because it is hard for me to get care. If I need a doctor or emergency care, say so clearly.'`
  - ja：`'私が医師にかかりにくい事情があっても、受診の助言の基準は下げないでください。受診や救急が必要な場合は、はっきり伝えてください。'`

### H-9 中等：胫骨前侧区域错误地包含比目鱼肌

- 文件/条目：`src/data/regions.ts` → `shin`（`muscles`）
- 问题：比目鱼肌位于小腿后侧深层（与腓肠肌一起形成跟腱），不在小腿前侧与外侧。`muscles.ts` 中 `soleus.showOn` 也没有 `shin`，两处不一致。用户在“小腿前侧”会看到比目鱼肌及其跟腱相关练习，定位错误。
- 当前原文（regions.ts 第 227 行）：`{ muscle: 'soleus', kind: 'local' },`
- 建议：删除该行。若需保留一个深层相关项，可改为把 `shin` 的牵涉痛候选留空，不必替换。

### H-10 中等：髋外侧肌腱痛时仍推荐交叉腿拉伸（与 gluteusMediusMinimus 禁忌冲突）

- 文件/条目：`src/data/exercises.ts` → `tflStretch`（无 `caution`）；关联 `src/data/muscles.ts` → `gluteusMediusMinimus.avoid`
- 问题：`gluteusMediusMinimus.avoid` 明确写“髋外侧肌腱痛时做把腿交叉拉向对侧的拉伸（会压迫肌腱、可能加重）”。但 `tensorFasciaeLatae` 与 `thighOuter` 推荐的 `tflStretch` 同样是“要拉伸的腿在后方交叉”，且没有任何禁忌提示。两个页面的说法互相矛盾。
- 当前原文（tflStretch 步骤，zh）：`'站在墙边，要拉伸的腿在后方交叉到另一条腿后面。'`
- 建议在 `tflStretch` 中增加 `caution`：
  - zh：`'髋外侧肌腱疼痛（臀肌腱病）时不做此动作，改做侧卧抬腿。'`
  - en：`'Skip this if you have outer-hip tendon pain (gluteal tendinopathy); do side-lying leg raises instead.'`
  - ja：`'股関節外側の腱の痛み（殿筋腱障害）がある場合は行わず、横向きの脚上げに代えます。'`

### H-11 轻微：上臂前侧错误地列出肱三头肌

- 文件/条目：`src/data/regions.ts` → `upperArmFront`（`muscles`）；`src/data/muscles.ts` → `tricepsBrachii.showOn`
- 问题：肱三头肌位于上臂后侧，前侧只有外缘极少部分可触及。`upperArmFront` 将其列为“局部”。
- 当前原文：
  - regions.ts：`{ muscle: 'tricepsBrachii', kind: 'local' },`（第 83 行，位于 upperArmFront）
  - muscles.ts：`showOn: ['upperArmBack', 'upperArmFront'],`
- 建议：删除 regions.ts 中 upperArmFront 的该行，并把 muscles.ts 的 `showOn` 改为 `['upperArmBack'],`。

### H-12 轻微：颈后区域的菱形肌定位为“局部”

- 文件/条目：`src/data/regions.ts` → `neckBack`（`muscles`）
- 问题：菱形肌附着于肩胛骨内缘，不在颈后或肩顶。“颈后与肩膀顶部”列为局部不准确，建议改为牵涉痛或删除。
- 当前原文：`{ muscle: 'rhomboidsMidTrap', kind: 'local' },`
- 建议：改为 `{ muscle: 'rhomboidsMidTrap', kind: 'referred' },`，或删除。

### H-13 轻微：练习须知中“肌腱问题常需 3 个月”与各肌肉页不一致

- 文件/条目：`src/data/ui.ts` → `exerciseRules`（第 3 条）
- 问题：肌肉页写肩袖 6–12 周、跟腱约 12 周、足底筋膜 6–12 个月、网球肘“一年内”。统一写成 3 个月会让用户过早放弃，或对慢性肌腱问题过于乐观。
- 当前原文：
  - zh：`'大多数肌肉问题需要坚持 2–6 周才明显改善，肌腱问题常需 3 个月。'`
  - en：`'Most muscle problems need 2–6 weeks of regular practice to clearly improve; tendon problems often need 3 months.'`
  - ja：`'筋肉の問題の多くは2〜6週間続けてはっきり改善し、腱の問題は3か月ほどかかることがよくあります。'`
- 建议替换：
  - zh：`'大多数肌肉问题需要坚持 2–6 周才明显改善；肌腱问题（如肩袖、跟腱）常需 6–12 周，足底筋膜、网球肘等可能需要数月。'`
  - en：`'Most muscle problems need 2–6 weeks of regular practice to clearly improve. Tendon problems (such as the rotator cuff or Achilles) often take 6–12 weeks, and some (plantar fascia, tennis elbow) can take months.'`
  - ja：`'筋肉の問題の多くは2〜6週間続けるとはっきり改善します。腱の問題（肩の腱板、アキレス腱など）は6〜12週間かかることが多く、足底腱膜や肘の腱の問題は数か月かかることもあります。'`

### H-14 轻微：“局部”一词在中文口语中有歧义

- 文件/条目：`src/data/ui.ts` → `kindLocal`
- 问题：“局部”在中文口语中常指私处，在此界面表示“就在痛处”，容易引起误解。
- 当前原文：`kindLocal: { zh: '局部', en: 'At the spot', ja: '局所' },`
- 建议：`kindLocal: { zh: '就在痛处', en: 'At the spot', ja: '局所' },`

### H-15 轻微：带状疱疹的用药时限未写明

- 文件/条目：`src/data/redFlags.ts` → `shingles`（level: `urgent`）
- 问题：抗病毒药物在皮疹出现后 72 小时内开始效果最好。当前“早用药效果好”不够具体，用户可能拖到皮疹出现数天后才就医。
- 当前原文（zh）：`'身体一侧呈带状分布的烧灼痛或刺痛，随后出现成簇水疱（带状疱疹，早用药效果好）'`
- 建议替换：
  - zh：`'身体一侧呈带状分布的烧灼痛或刺痛，随后出现成簇水疱（带状疱疹：出疹后 72 小时内开始抗病毒药效果最好）'`
  - en：`'Burning or stabbing pain in a band on one side of the body, followed by a blistering rash (shingles — antiviral treatment works best if started within 72 hours of the rash)'`
  - ja：`'体の片側に帯状に広がる焼けるような痛み・刺す痛みの後に、水ぶくれの発疹が出る（帯状疱疹：発疹から72時間以内に抗ウイルス薬を始めると効果的）'`

### H-16 轻微：药物过度使用性头痛的天数阈值过于简化

- 文件/条目：`src/data/regions.ts` → `headFront.notMuscle`；`src/data/guidance.ts` → `headNeck.advice`（三语，共 3 处）
- 问题：ICHD-3 的阈值因药物种类而异：单纯止痛药为每月 ≥15 天，曲坦类、阿片类或复方止痛药为每月 ≥10 天。统一写成“约 10 天”对单纯止痛药偏保守，不算错误，但会误导一部分用户。
- 当前原文（guidance zh）：`'止痛药请按说明书或药师建议短期使用；每月服用止痛药超过约 10 天反而可能导致头痛加重（药物过度使用性头痛）。'`
- 建议替换（guidance zh）：`'止痛药请按说明书或药师建议短期使用；每月服用止痛药超过约 15 天（单纯止痛药）或约 10 天（曲坦类或复方止痛药），反而可能导致头痛加重（药物过度使用性头痛）。'`
- 其余两语的同类句子需同步修改（en：`'Taking painkillers on more than about 15 days a month (simple painkillers) or about 10 days (triptans or combination painkillers) can itself make headaches worse (medication-overuse headache).'`；ja：`'単純な鎮痛薬は月に約15日以上、トリプタン系や配合剤は月に約10日以上の服用で、かえって頭痛が悪化することがあります（薬剤の使用過多による頭痛）。'`）。regions.ts 的 headFront 三语文本同理修改。

### H-17 轻微：AI 模型列表中“免费”的说法可能过时

- 文件/条目：`src/data/prompt.ts` → `MODELS`（DeepSeek、通义千问、Kimi、豆包的 `note`）
- 问题：“免费”属于会变化的商业信息，写死在代码中可能误导用户。
- 当前原文（DeepSeek zh）：`'中国大陆可直接使用，免费，可开启“深度思考”'`
- 建议：`'中国大陆可直接使用，目前有免费版（以官网为准），可开启“深度思考”'`，其他三项同理加“以官网为准”。

### H-18 轻微：“按揉太阳穴”的动作缺少禁忌提示（巨细胞动脉炎）

- 文件/条目：`src/data/exercises.ts` → `jawRelax`（无 `caution`）
- 问题：步骤中写“再按揉太阳穴附近（颞肌）”。50 岁以上且有头皮或太阳穴压痛的人，可能是巨细胞动脉炎（应就医），此时不宜按压颞部。
- 当前原文（zh）：`'再按揉太阳穴附近（颞肌）。'`
- 建议在 `jawRelax` 增加 `caution`：
  - zh：`'如果按压太阳穴或头皮时有明显压痛（尤其 50 岁以上），请不要按揉，先就医。'`
  - en：`'If pressing the temple or scalp is clearly tender (especially over age 50), do not massage it — see a doctor first.'`
  - ja：`'こめかみや頭皮を押すと強く痛む場合（特に50歳以上）は、もみほぐさず先に受診してください。'`

## 未发现问题但值得确认的点

以下内容我阅读了原文，未判定为错误，但建议专家或后续版本确认：

1. **引文未在线核对**：`guidance.ts` 中 NICE CG150（2021 更新）、BESS/BOA Subacromial Shoulder Pain（2021）、JOSPT Lateral Elbow Pain（Lucado et al., 2022）、AAOS Carpal Tunnel（“2016; updated 2024”）的年份与作者需要对照原文核实。其余条目（Blanpied 2017、Coombes JAMA 2013、LEAP BMJ 2018、Dubois BJSM 2020、WHO 2023、NICE NG59/NG226 等）在我所知范围内无明显问题。
2. **妊娠期运动**：本工具没有针对孕妇的练习提示。`thoracicExtension`、`bridge`、`pelvicTilt`、`straightLegRaise` 等仰卧或俯卧练习在孕中晚期需要调整。建议在 `ui.ts` 的练习须知或 prompt 中加一句“怀孕期间请先咨询医生再做练习”。
3. **儿童**：`ui.childNote` 已提示 18 岁以下应由医生评估，但练习仍对所有人开放。建议在儿童模式（或年龄为“18 岁以下”时）隐藏练习，或仅保留提示。
4. **颈动脉/椎动脉夹层**：`neckTrauma` 覆盖了颈痛伴头晕、复视、吞咽困难，但未覆盖“颈痛 + 同侧面部或眼睑下垂、瞳孔缩小（Horner 征）”。建议确认是否纳入。
5. **颈椎脊髓病**：`neuroDeficit` 覆盖了“手变笨拙、走路不稳”，但颈部区域没有单独的说明。可考虑在 `neckBack` 的 notMuscle 中补充。
6. **女性盆腔急症**：下腹痛只挂 `pregnancy`，未覆盖卵巢扭转、异位妊娠（非孕期的表现）等。`acuteAbdomen` 也只覆盖“腹部发硬”。建议确认是否需要 `abdomen` 中补充“下腹剧痛伴阴道出血或晕厥”。
7. **胸膜性胸痛/气胸**：`chestPain` 写的是压迫感、紧缩感或剧痛，未覆盖“深呼吸时加重的胸痛”。这在多数情况下不致命，但可补充到 `chest` 的 notMuscle 中。
8. **肌肉覆盖**：34 块肌肉中未包含前锯肌（肩胛骨外侧痛时常见）、小圆肌（已在肩袖组中）、旋前圆肌（肘内侧）、股内侧肌（膝内侧）。不影响安全性，可作为后续扩展。
9. **`forearmBack` 的鹰嘴滑囊炎**：`notMuscle` 提到红热痛需就医，但该部位 `redFlags: []`。`hotJoint` 为全局信号，实际已覆盖，无需改动。
10. **`coldLimb`、`compartment` 与 `dvt`**：三者的位置和文本都合理，未发现遗漏。
11. **`hipFracture` 的文本**：目前的文本只写“老年人摔倒后”。如采纳 H-6，建议同步修改三语文本以包含臀部和大腿。
12. **紧急电话**：`emergencyNumbers` 中的号码（中国大陆 120、香港/澳门 999、台湾 119、日本 119、美国/加拿大 911、欧盟 112）均正确，但建议定期复核。
13. **`strokeSigns`、`thunderclap`、`feverStiffNeck`、`cauda equina`、`testicular`、`hernia`、`pe`、`aorta`**：三语文本均与主流表述一致，未发现问题。
