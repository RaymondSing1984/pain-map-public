# 疼痛地图（Pain-Web-V2）医学内容独立审阅

- 审阅模型：Claude Sonnet 5.5（角色：资深物理治疗师 + 急诊医师 + 医学翻译）
- 日期：2026-10-15
- 范围：src/data 下 redFlags / regions / muscles / exercises / guidance / ui / prompt 全文；另读了 src/App.tsx 的结果页渲染逻辑（只为确认危险信号触发后的界面行为）。未修改任何源文件。

## 总体结论

内容整体质量明显高于同类科普应用：多数文案克制，反复强调“不一定是肌肉”，指南引用基本真实可查，三语剂量数字没有发现不一致。主要风险不在“写错了什么”，而在“没写什么”和“触发后怎么处理”：

1. 勾选“立即急救”项后，结果页仍完整展示肌肉卡片、练习和 AI 提示词（App.tsx 316–397 行），只在顶部多一个红框，对没有医疗途径的人容易“先做练习看看”。
2. 部分危险信号的分级与覆盖有缺口：主动脉夹层（胸部区域缺失）、化脓性关节炎/发热儿童跛行（只有“尽快”而无“当天”）、睾丸扭转（腹部区域缺失、无“6 小时”时间窗）、急性进展性神经缺损、上肢急性缺血/骨筋膜室综合征、老年脆性骨折等。
3. 牵涉痛（Travell & Simons 图谱）在 muscles.ts 中大量以陈述事实的语气出现，并被 regions.ts 反复使用（尤其斜角肌挂在几乎所有上肢区域），有过度归因风险。
4. 药物建议（NICE 对乙酰氨基酚表述）、冷热敷与所引 PEACE & LOVE 之间有轻度矛盾。
5. 个别区域的肌肉排序/类型不合理（髋外侧、头面部、小腿前侧），“胫骨应力综合征”被归到胫骨前肌下。

引用核查：guidance.ts 的 sources 我认为都真实存在，未发现伪造；个别年份/版本需人工核对（见 S-18 与“值得确认”）。

统计：严重 6、中等 17、轻微 12（共 35 条）。

---

## 一、严重

### S-1 严重｜App.tsx 结果页（hasEmergency）+ ui.ts › alertEmergency
问题：用户勾选任一“立即急救”项后，仍显示全部肌肉卡片、练习、指导和 AI 提示词；alertEmergency 说“不要依靠下面的自我练习”，但下面内容并未被折叠或弱化。对“没有可靠医疗途径”的人群，这是最容易导致延误的设计。AI 提示词也会把急症项带进去，让用户继续在聊天机器人里“分析”。
建议（逻辑层面，非文案）：hasEmergency 时只渲染红色警示 + 已勾选项 + 急救电话，其余内容默认折叠在“我仍想查看一般信息”按钮之后；PromptPanel 在 hasEmergency 时不显示，或在提示词开头硬编码一句：
- zh：「我已经勾选了需要急救的症状，请不要给自我处理方案，先告诉我如何立刻获得急救。」
- en: "I ticked symptoms that need emergency care. Do not give a self-care plan; first tell me how to get emergency help right now."
- ja：「緊急受診が必要な症状にチェックしました。セルフケアは示さず、まず今すぐ救急を受ける方法を教えてください。」
另外 alertUrgent 里“如果暂时无法就医，可以先阅读下面的信息”建议补一句：“若症状加重或出现任何急救项，按急救处理；无法到医院时可先电话/线上咨询社区医生或急救热线。”

### S-2 严重｜regions.ts › chest.redFlags；redFlags.ts › aorta.text
问题：胸部区域没有 aorta（主动脉夹层）。夹层最典型是突发撕裂样胸/背痛，而 aorta 文案只写“腹痛或腰背痛”。胸部区域只有 cardiacExertion 与 shingles（pe/chestPain 来自全局），夹层漏掉后用户可能被“胸大肌/胸小肌”卡片误导。shoulderBlade 有 aorta，但 chest、neckFront（颈前撕裂痛）没有。
建议：chest、shoulderFront 加入 'aorta'；aorta 文案改为：
- zh：「突然发生的剧烈撕裂样或刀割样疼痛，位于胸部、背部或腹部，可向背后或腰部移动；尤其是 50 岁以上、高血压或有马方综合征等家族史者」
- en: "Sudden, severe tearing or knife-like pain in the chest, back or abdomen, possibly moving to the back or loin — especially if over 50, with high blood pressure, or with a family history of aortic disease"
- ja：「胸・背中・お腹の突然の引き裂かれるような、または刃物で刺されるような激痛（背中や腰へ移動することも）。特に50歳以上、高血圧、大動脈疾患の家族歴がある人」

### S-3 严重｜redFlags.ts › hotJoint、childLimp、systemic（level: 'urgent'）
问题：化脓性关节炎、儿童/青少年发热+跛行（化脓性髋关节炎、骨髓炎）、发热合并剧烈背痛（脊柱感染）属于“当天处理”的情形，但 hotJoint、childLimp 只标 urgent 且无“当天”字样；ui.ts 的 alertUrgent 只对标了“当天”的条目强调当天。热敷练习（heat）步骤还对“红肿热的部位”给出“用冷敷”的自我处理建议，没有指向就医，容易拖延。
建议：
- hotJoint 末尾加“（发烧或关节无法活动时需当天就医）／(same day if fever or the joint cannot be moved)／（発熱がある・関節が動かせない場合は当日中に受診）”。
- childLimp 改为：zh「儿童或青少年跛行或不愿负重，伴髋、大腿或膝痛；若同时发热，请当天就医」；en "A child or teenager who limps or refuses to put weight on a leg, with hip, thigh or knee pain; same day if there is also a fever"；ja「子ども・10代が足を引きずる・足をつきたがらず、股関節・太もも・ひざが痛い。発熱を伴う場合は当日中に受診」。
- systemic 增加“伴剧烈腰背痛或有静脉注射药物史时当天就医”。
- 建议数据结构上增加 level: 'sameDay'（或在 urgent 内加 flag），UI 区分“当天”。

### S-4 严重｜regions.ts › abdomen.redFlags / groin；redFlags.ts › testicular
问题：睾丸扭转在青少年男性常表现为下腹痛、恶心呕吐而非阴囊痛；abdomen 区域不含 testicular，且文案没有“6 小时内”的时间窗，也没有“儿童/青少年”提示。abdomen 同时缺 gallbladder、kidney（右上腹/侧腹痛是常见就诊原因）、cardiacExertion（下壁心梗常表现为上腹痛/恶心）。
建议：abdomen.redFlags 加 'testicular'、'gallbladder'、'kidney'、'cardiacExertion'；testicular 文案改为：
- zh：「突然发生的睾丸/阴囊剧痛或肿胀（青少年也可能只表现为下腹痛伴恶心呕吐）；扭转需在约 6 小时内处理，请立即就医」
- en: "Sudden severe pain or swelling in a testicle or the scrotum (in teenagers it may show up only as lower belly pain with nausea or vomiting). Torsion must be treated within about 6 hours — go now"
- ja：「突然の精巣・陰のうの激痛や腫れ（10代では下腹部痛と吐き気だけのこともあります）。精巣捻転は約6時間以内の処置が必要なため、すぐに受診」

### S-5 严重｜redFlags.ts › neuroDeficit（urgent）；strokeSigns
问题：
(a) neuroDeficit 把“进行性加重的肢体无力/步态不稳/手笨拙”统一为 urgent；但数小时到数日内迅速加重的无力、双腿无力、新出现的步态不稳（脊髓压迫、GBS）应按急症处理。
(b) strokeSigns 缺少后循环卒中的常见表现：突发严重眩晕、走路不稳、复视、吞咽困难（目前只在 neckTrauma 里零星出现），颈痛+眩晕的人很可能只勾“颈部外伤”那一项，其余区域看不到。
建议：
- 新增 emergency 项 rapidWeakness：zh「手臂或腿的无力在数小时到几天内迅速加重，或双腿无力/无法站立」；en "Weakness in an arm or leg that is getting worse over hours to a few days, or weakness in both legs / unable to stand"；ja「腕や脚の脱力が数時間〜数日で急速に悪化している、両脚に力が入らない・立てない」，放入 GLOBAL。
- strokeSigns 末尾补：zh「，或突然严重眩晕、站立行走不稳、看东西重影」；en ", or sudden severe dizziness, unsteadiness when standing or walking, or double vision"；ja「、または突然の強いめまい、立つ・歩くときのふらつき、物が二重に見える」。

### S-6 严重｜regions.ts › forearmFront/forearmBack/upperArm*/hand；redFlags.ts › compartment、coldLimb
问题：compartment 文案只写“小腿”，且只挂在 shin/calf；前臂骨折/严重挤压后的前臂骨筋膜室综合征（小儿肱骨髁上骨折尤甚）无覆盖。coldLimb 仅在 hand、下肢区域，upperArm、forearm 没有；forearmBack 的 redFlags 甚至为空。急性肢体缺血/骨筋膜室综合征漏判属延误致残类。
建议：upperArmFront/Back、forearmFront/Back 加 'coldLimb'；将 compartment 文案泛化并挂到 forearm：
- zh：「受伤（尤其骨折或石膏/绷带包扎后）或剧烈运动后，小腿或前臂剧痛、发紧发硬，持续加重，被动牵拉手指/脚趾时痛得更厉害，伴麻木」
- en: "Severe, tight, hard pain in the lower leg or forearm after an injury (especially a fracture or after a cast/bandage) or intense exercise, getting steadily worse, much worse when the fingers or toes are gently stretched, with numbness"
- ja：「けがの後（特に骨折やギプス・包帯後）または激しい運動の後、すねやふくらはぎ、前腕がパンパンに張って激痛が続き悪化する。指やつま先を軽く伸ばすと痛みが強くなり、しびれを伴う」

---

## 二、中等

### S-7 中等｜redFlags.ts › chestPain、cardiacExertion
问题：缺“静息时持续 >10–15 分钟”这一最常用的拨打急救的阈值，也未提示女性、老年、糖尿病患者常以气短、乏力、恶心、上腹不适等“不典型”表现出现。cardiacExertion 里“休息后减轻”是稳定型心绞痛特征，首次出现仍需当天就医，文案目前统一 emergency，没有解释何时拨 120/119；左肩例子在 regions.shoulderFront.notMuscle 只写“左肩”，右肩/双侧同样可能。
建议：chestPain 追加 zh「疼痛在休息时持续超过约 10–15 分钟；女性、老年人和糖尿病患者也可能只表现为气短、异常疲乏、恶心或上腹不适」；en "pain that lasts more than about 10–15 minutes at rest; women, older people and people with diabetes may have only breathlessness, unusual tiredness, nausea or upper-belly discomfort"；ja「安静時に約10〜15分以上続く痛み。女性・高齢者・糖尿病の人は、息切れ、異常なだるさ、吐き気、みぞおちの不快感だけのこともあります」。shoulderFront.notMuscle 中“左肩”改为“肩（左右どちらでも）”。

### S-8 中等｜redFlags.ts › gca（urgent）
问题：巨细胞动脉炎有视力丧失/复视时有数小时内致盲风险；文案“当天就医”但归在 urgent，视力症状应升为 emergency 或至少 sameDay。
建议：把“突然一侧视力模糊/丧失”拆为 emergency（并入 strokeSigns 已有“视力丧失”，注明“一只眼突然看不见”），gca 保持 sameDay。

### S-9 中等｜redFlags.ts › neckTrauma（emergency）
问题：将“摔倒后任何颈痛”与“颈痛+眩晕/复视/吞咽困难”（颈动脉/椎动脉夹层）混为一条且全部 emergency。前者对轻微滑倒会过度分诊，用户可能因“总是红色”而脱敏；后者在缺少“突发剧烈颈痛/头痛”描述时可能被忽略。
建议：拆两条：neckTrauma（major mechanism、≥65 岁、手臂麻木，emergency）+ neckArtery（突发剧烈颈痛伴眩晕/复视/说话吞咽困难/一侧脸或肢体异常，emergency），轻微跌倒后颈痛归入 urgent（去拍片评估）。

### S-10 中等｜redFlags.ts › kidney；pregnancy；dvt；pe
- kidney（urgent）：“腰侧痛+发热”是肾盂肾炎/梗阻感染，应 sameDay；建议文案末加“发热者当天就医”。
- pregnancy：只有腹痛/出血；建议补“或严重头痛伴视物模糊/手脚明显肿胀、胎动明显减少”（子痫前期、胎动）。
- dvt：只在 thighFront/Back、innerThighBack、kneeBack、calf 区域；groin、foot 无。建议 groin、footFront 也加（腹股沟/整腿肿胀为髂股静脉血栓）。
- pe：zh“咳血”en“coughing up blood”ja“喀血”一致，OK。

### S-11 中等｜regions.ts › lowerBack、buttock、thighBack、shoulderBlade（缺脊柱区域级危险信号）
问题：lowerBack 只有 aorta、kidney，缺：脆性骨折（≥65 岁或有骨质疏松/长期激素，轻微用力/咳嗽后突发背痛）、脊柱感染、shingles、cauda equina 的“区域级”提醒（全局已有 caudaEquina，但没在腰部显眼）。buttock、thighBack 无区域级 red flag。
建议：lowerBack/buttock/thighBack 加 'caudaEquina'（置顶）、'shingles'、新增 'fragility'：zh「65 岁以上、骨质疏松或长期服激素者，在轻微用力、咳嗽或轻微摔倒后突然出现的剧烈背痛」；en "Sudden severe back pain after a minor strain, cough or small fall in someone over 65, or with osteoporosis or long-term steroid use"；ja「65歳以上、骨粗しょう症、ステロイド長期使用の人が、軽い動作・せき・軽い転倒の後に突然起こる激しい背中の痛み」，level urgent。

### S-12 中等｜guidance.ts › back（药物条）
问题：“NICE 不推荐单独使用对乙酰氨基酚治疗腰痛”如果孤立地读，会让不能用 NSAIDs 的人（胃溃疡、肾病、孕妇）觉得没有安全选项；且没有最大剂量、疗程和老年人提醒。ja 版“アセトアミノフェン”是日本常用药，更需要平衡表述。NSAIDs 的禁忌也缺哮喘（阿司匹林过敏）、≥65 岁、同时服用 ACEI/利尿剂。
建议：
- zh：「如考虑用药，请先咨询药师或医生。非甾体抗炎药（如布洛芬）可在最低有效剂量下短期使用，但有胃溃疡/出血史、肾病、心脏病、哮喘、怀孕或服用抗凝药、降压药者不宜自行使用。英国 NICE 指出对乙酰氨基酚单独使用对腰痛效果有限，但在不能用抗炎药时仍是相对安全的选择，务必不超过说明书的每日最大量。」
- en: "If you are thinking of taking medicine, ask a pharmacist or doctor first. NSAIDs such as ibuprofen can be used short-term at the lowest effective dose, but not on your own if you have had stomach ulcers or bleeding, kidney disease, heart disease, asthma, are pregnant, or take blood thinners or blood-pressure tablets. NICE notes that paracetamol alone helps little for low back pain, but it is still a relatively safe option when NSAIDs cannot be used — never exceed the maximum daily dose on the leaflet."
- ja：「薬を使う場合は先に薬剤師か医師に相談を。イブプロフェンなどのNSAIDsは最小有効量で短期間なら使えますが、胃潰瘍・消化管出血の既往、腎臓病、心臓病、ぜんそく、妊娠中、抗凝固薬や降圧薬を服用中の人は自己判断で使わないでください。NICEはアセトアミノフェン単独は腰痛への効果が乏しいとしていますが、NSAIDsが使えない人には比較的安全な選択肢です。添付文書の1日最大量は必ず守ってください。」
另：knee/hip 的 OA 部分缺外用 NSAIDs（NICE NG226 对膝 OA 的一线），可补一条。

### S-13 中等｜exercises.ts › heat（步骤 3）与 guidance.ts › knee 的 PEACE & LOVE
问题：heat 步骤要求新鲜扭伤前 48 小时冷敷；guidance.knee 引用的 PEACE & LOVE（Dubois 2020）恰恰不推荐冰敷/抗炎药（冰对愈合无益、可能干扰炎症修复）。文案内部矛盾。同时“红肿热的部位”用冷敷是自行处理，未提示可能是感染/痛风/化脓。
建议 heat 第 3 条改为：
- zh：「新鲜扭伤或明显红肿发热的部位不要热敷。冷敷最多只能暂时缓解不适，对愈合没有帮助（每次不超过 10–15 分钟，隔着毛巾）。关节红肿发热伴发烧时请尽快就医。」
- en: "Do not use heat on a fresh sprain or on a red, hot, swollen area. Cold may ease discomfort for a while but does not speed healing (10–15 minutes at most, wrapped in a towel). A red, hot, swollen joint with fever needs a doctor promptly."
- ja：「新しい捻挫や、赤く腫れて熱をもった部分には温熱を使わないでください。冷やすのは一時的に楽にするだけで治りを早める根拠はありません（タオルで包み10〜15分まで）。関節が赤く腫れて熱く、発熱がある場合は早めに受診してください。」

### S-14 中等｜ui.ts › exerciseRules；exercises.ts（通用禁忌）
问题：缺少通用禁忌：已知/疑似骨折、术后、骨质疏松（屈曲类动作：kneeToChest、catCow、bridge）、孕中晚期（≥约 20 周平躺动作：bridge、pelvicTilt、kneeToChest、suboccipitalRelease）、心血管疾病（力量训练屏气）、老年人跌倒风险（pendulum、sitToStand、quadStretch 单脚站）。目前仅 3 个动作有零散 caution。
建议在 exerciseRules 增加一条：
- zh：「怀孕（尤其 20 周后避免长时间平躺）、骨质疏松或已知骨折、近期手术、严重心肺疾病，以及容易摔倒的老年人，开始练习前请先咨询医生或物理治疗师。」
- en: "If you are pregnant (avoid lying flat for long after about 20 weeks), have osteoporosis or a known fracture, recent surgery, serious heart or lung disease, or are an older person at risk of falls, check with a doctor or physiotherapist before starting."
- ja：「妊娠中（妊娠20週以降は長く仰向けにならない）、骨粗しょう症や骨折の診断がある、手術後まもない、重い心肺疾患がある、転倒しやすい高齢者は、始める前に医師か理学療法士に相談してください。」

### S-15 中等｜exercises.ts › ballRelease
问题：未覆盖：臀部深处按压坐骨神经（piriformis/glute 都推荐了此动作）、腋下（背阔肌）淋巴结/神经、服抗凝药或皮肤脆弱/骨质疏松者、一侧小腿肿胀（疑 DVT）。强度“约 5/10”与 exerciseRules 的 3/10 和“拉伸不应疼痛”的数字并列，易混淆。
建议 caution 追加：zh「臀部只压在肌肉厚的外上方，不要压坐骨神经走行区（出现腿麻/放射痛立即移开）；腋下不要压；服抗凝药、骨质疏松、皮肤脆弱，或一侧小腿肿胀发热时不要使用。此处‘约 5/10’只指按压的酸胀感，不是疼痛。」en/ja 同义（"Do not press the sciatic nerve area deep in the buttock; stop if you get leg numbness or shooting pain; avoid the armpit; do not use if on blood thinners, with osteoporosis, fragile skin or a swollen warm calf. The ‘about 5/10’ describes pressure discomfort, not pain." / 「お尻は筋肉の厚い外上方だけに当て、坐骨神経の走る奥は避ける（脚のしびれや走る痛みが出たらすぐ外す）。脇の下は押さない。抗凝固薬服用中、骨粗しょう症、皮膚が弱い、片側のふくらはぎが腫れて熱い場合は使わない。『5くらい』は圧迫による張りの強さで、痛みではありません」）。

### S-16 中等｜muscles.ts › tibialisAnterior.pain；regions.ts › shin、footFront
问题：1）MTSS（胫骨内侧应力综合征，“shin splints”）病变在胫骨后内侧缘，主要涉及胫骨后肌/趾长屈肌/比目鱼肌的附着，并非胫骨前肌；该条把它归到胫骨前肌下，与 regions.shin.notMuscle（“内侧缘…骨膜应力反应”）也有轻微不一致。2）“大脚趾疼痛”是 TrP 图谱的牵涉区，presented as fact。3）shin 区域缺胫骨后肌这一重要候选。
建议 pain 改为：
- zh：「小腿前侧、踝前方疼痛，勾脚时加重；跑量突增后出现的小腿内侧缘疼痛（胫骨内侧应力综合征，俗称‘shin splints’）主要涉及胫骨后内侧的肌肉附着处，不一定是这块肌肉。」
- en: "Pain at the front of the shin and ankle, worse when pulling the foot up. Pain along the inner edge of the shinbone after a jump in running (medial tibial stress syndrome, ‘shin splints’) mainly involves muscle attachments on the back-inner shin, not necessarily this muscle."
- ja：「すねの前や足首の前の痛みで、つま先を上げると悪化します。ランニング量を急に増やした後のすねの内側のふちの痛み（脛骨過労性骨膜炎＝シンスプリント）は、主にすねの後内側の筋肉の付着部が関係し、この筋肉とは限りません。」
并在 shin 区域增加候选“胫骨后肌/趾长屈肌”（可新增 muscle 或在 soleus 的 where/pain 中说明）。

### S-17 中等｜regions.ts › thighOuter、tflStretch（exercises.ts）
问题：髋外侧/大转子区域最常见原因是臀中小肌肌腱病（GTPS），但 thighOuter 把 TFL 排第一、gluteusMediusMinimus 标为 referred 并排第二；而 TFL 的练习 tflStretch（腿交叉后撑墙推髋）正是臀肌腱病要避免的“髋内收位牵伸”，muscles.gluteusMediusMinimus.avoid 里自己也写了这一点——数据内部矛盾，用户从 thighOuter 进入会先点到 TFL 并被推荐 tflStretch。
建议：thighOuter 改为 gluteusMediusMinimus（local）→ tensorFasciaeLatae（local）→ quadriceps（local）；tflStretch 加 caution：zh「髋外侧（大转子）按压痛、侧卧压着疼时不要做此动作，会压迫肌腱」；en "Skip this if the bony point on the side of the hip is tender or hurts when lying on that side — it compresses the tendon."；ja「股関節の外側の骨の出っぱりを押すと痛い、その側を下にして寝ると痛い場合は行わないでください（腱を圧迫します）」。

### S-18 中等｜guidance.ts › sources（核对结果）
逐条核对（凭我所知，无法联网复核）：
- 真实且标注基本准确：JOSPT Neck Pain 2017（Blanpied et al.）；NICE CKS Neck pain – non-specific；NICE CG150（2012，2021 更新）；EFNS TTH 2010（Bendtsen）；NICE CKS Shoulder pain；Lewis J, Man Ther 2016；JOSPT Lateral Elbow Pain 2022（Lucado）；Coombes JAMA 2013；NICE CKS Tennis elbow；2021 AHA/ACC chest pain（全名为 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline，建议补全）；NICE CKS Chest pain；NICE NG59（2016，2020 更新）；ACP 2017；WHO 2023 chronic primary LBP；Lancet LBP series 2018；Doha agreement（BJSM 2015）；LEAP trial BMJ 2018；NICE NG226（2022）；JOSPT PFP 2019（Willy）；Crossley 2016 consensus；Dubois & Esculier BJSM 2020；JOSPT Heel pain 2023（Koc）；JOSPT Achilles 2018（Martin）；JOSPT Lateral ankle 2021（Martin）；Ottawa Ankle Rules（Stiell）。
- 需人工核对：(1) “BESS/BOA Patient Care Pathway: Subacromial shoulder pain (2021)”——我确定存在 BESS/BOA 肩峰下疼痛路径，但原版是 2015，2021 年份我不确定；(2) “AAOS CTS (2016; updated 2024)”——2016 版确定存在，2024 更新版请核对标题与日期；(3) guidance.headNeck 中“热敷可帮助缓解”并非来自所列 JOSPT/NICE，建议改述为“可短期缓解不适”或补来源；(4) 药物过度使用性头痛阈值：ICHD-3 为单纯镇痛药≥15 天/月、复方/阿片/曲坦类≥10 天/月，文案“约 10 天”偏保守但可接受，建议改成“多数止痛药每月 10–15 天以上”；(5) 中日用户缺本地来源，可补《腰痛診療ガイドライン2019》（日本整形外科学会）及中国相关专家共识，增强可信度。
- 未发现编造或明显错题的引用。

### S-19 中等｜regions.ts › scalenes 在 11 个区域标 'referred'（chest、shoulderFront、upperArmFront、forearmFront、hand、shoulderBack、shoulderBlade、upperArmBack、forearmBack、neckBack…）
问题：斜角肌牵涉痛到前臂/手来自 Travell & Simons 触发点图谱，证据弱；在前臂、手腕、手区域出现，容易让有手麻/无力的用户（更可能是颈神经根、腕管、尺神经）把原因归于一块肌肉并去按压颈侧（muscles 里有警告，但区域页没有）。
建议：scalenes 只保留在 neckFront/neckBack/chest/shoulderFront/shoulderBlade/upperArm*；从 forearmFront/Back、hand、shoulderBack 移除；muscles.scalenes.pain 句首加限定：zh「据临床经验报告，痛感可能投射到…」；en "Clinical experience reports that pain may be referred to …"；ja「臨床経験では、…に痛みが広がることがあるとされています」。同类措辞建议统一用于 SCM、suboccipitals、temporalis（牙痛）、gluteusMedMin（“甚至到小腿”）等。

### S-20 中等｜regions.ts › calf.muscles（gluteusMediusMinimus referred）；heel.muscles（soleus/gastrocnemius referred）
问题：臀小肌牵涉痛到小腿是 TrP 图谱内容，且 muscles 里还说“容易被误认为坐骨神经痛”，这会让真正的腰椎神经根痛被解释为“臀肌问题”；小腿后侧放射痛+麻木应优先考虑腰骶神经根。heel 区域把 soleus/gastrocnemius 标 referred，实际是“小腿紧张影响足底筋膜”的力学关系，不是牵涉痛。
建议：calf 去掉 gluteusMediusMinimus；heel 的 soleus/gastrocnemius 改 local 并在 notMuscle 说明“小腿紧会增加足底筋膜负担”。muscles.gluteusMediusMinimus.pain 把“甚至到小腿”删除，并保留“出现麻木无力请就医”。

### S-21 中等｜regions.ts › headFront.muscles 顺序；ui.ts › musclesNote
问题：headFront 把 upperTrapezius（referred）排第一，太阳穴/咬肌/颞肌（local）靠后；ui.musclesNote 声称“按常见程度排序”，但 thighOuter、shin 等也不严格按此。多数前额/太阳穴头痛是紧张型头痛，肌肉并非“局部原因”，过于具体可能误导。
建议：headFront 排序改为 temporalis, masseter, upperTrapezius(referred), suboccipitals(referred), sternocleidomastoid(referred)；musclesNote 改“大致按常见程度排序（仅供参考）”。

### S-22 中等｜muscles.ts › rectusAbdominis.check
问题：“抬头绷腹肌后疼痛加重→腹壁肌肉；减轻→内脏，应就医”（Carnett 征）对外行有较高假阴性/假阳性：阑尾炎、腹膜刺激、疝也会在绷腹时加重。把它写成“更可能来自腹壁肌肉”会让腹壁以外的急腹症被低估。
建议：保留“减轻→看医生”，把“加重”一句改为：zh「如果加重，可能与腹壁有关，但也不能因此排除腹腔疾病；发热、呕吐、持续加重、腹部发硬或不能走动时仍需就医。」en "If it gets worse, the abdominal wall may be involved, but this does not rule out an abdominal-organ problem; with fever, vomiting, worsening pain, a hard belly or being unable to walk, still see a doctor." ja「強くなる場合は腹壁が関係している可能性がありますが、腹部の臓器の病気を否定できません。発熱、嘔吐、痛みの悪化、お腹の硬さ、歩けないときは受診してください。」

### S-23 中等｜muscles.ts › hamstrings.check；exercises.ts › hamstringStretch；muscles.ts › adductors / butterflyStretch
问题：hamstrings.check 只在“走路困难”时建议就医；“啪”声+大片淤青+坐骨结节处撕脱（近端完全断裂/撕脱）需要早期评估（几天内），而不是靠自己继续练。坐骨结节处痛（近端腘绳肌肌腱病）做 hamstringStretch 会加重。adductors 的练习含 butterflyStretch，对急性腹股沟拉伤/股骨髋臼撞击/疝气相关腹股沟痛是不合适的。
建议：hamstrings.check 末句改为：zh「…属于拉伤。如果有明显的‘啪’声、大片淤青、坐骨处剧痛、无法正常走路或抬腿，请在几天内就医评估是否撕裂。」；hamstringStretch.caution 追加“坐骨结节（坐骨）处痛或急性拉伤的头几天不要做”；butterflyStretch 加 caution：zh「急性拉伤、腹股沟疼痛伴髋关节卡顿或有疝气时不要做，只在无痛范围轻柔进行。」en "Skip it with an acute groin strain, hip catching or a hernia; keep it gentle and pain-free." ja「急性の肉離れ、股関節の引っかかり、ヘルニアがあるときは行わず、痛みのない範囲でやさしく行うこと」。

---

## 三、轻微

### S-24 轻微｜redFlags.ts › immune.text（ja/en 歧义）
ja「薬物注射」可被理解为“任何注射药物”（如胰岛素），与 zh「注射毒品」不对等，可能误导糖尿病患者。en "injecting drugs" 同样有歧义。
建议：ja「ステロイドの長期使用、化学療法、HIV、違法薬物の静脈注射」；en "long-term steroids, chemotherapy, HIV, injecting recreational drugs"。

### S-25 轻微｜regions.ts › footFront.notMuscle.ja
「足の前の裏の痛み」不自然。改为「足の裏の前方（指の付け根あたり）の痛みと指の間のしびれはモートン病」。

### S-26 轻微｜muscles.ts › bicepsBrachii.where.zh
“小老鼠”不是通用说法（部分方言区才用），en/ja 是“bulges / 力こぶ”。建议 zh 改为「上臂前侧，屈肘时鼓起的‘肱二头肌’」或「屈肘时鼓起的‘肌肉疙瘩’」。

### S-27 轻微｜exercises.ts › latStretch.name.ja
ja 标题“四つ這いで横に伸ばす”与步骤（跪坐、臀部坐向脚跟、手向前伸）不符（实为“子供のポーズ”）。改为「ひざ立ち（正座に近い姿勢）で横に伸ばす」；zh“跪姿侧伸”可保留。

### S-28 轻微｜exercises.ts › heelRaise；soleus.exercises
Achilles 止点型（足跟后方骨性隆起处）肌腱病做“踩台阶边缘脚跟低于台阶”会加重；JOSPT 指南的 12 周方案针对 midportion。建议步骤 4 增加：zh「疼痛在脚跟骨头附着处（而不是跟腱中段）时，不要让脚跟低于台阶，也先不要做小腿拉伸」；en "If the pain is right at the heel bone rather than mid-tendon, do not drop the heel below the step and hold off on calf stretching."；ja「痛みがアキレス腱の中ほどではなく、かかとの骨のつけ根にある場合は、かかとを段差より下げず、ふくらはぎのストレッチも控えてください」。regions.achilles.notMuscle 对氟喹诺酮类可补：「若正在服用，请告知医生并考虑停药/换药，不要自行继续运动」。

### S-29 轻微｜regions.ts › groin.notMuscle
可加：zh「运动员腹股沟痛还可能来自耻骨炎、腹股沟疝（运动性耻骨痛）、髋臼撞击；走路或转身时髋内‘卡住’或弹响提示关节问题。」en/ja 同义。

### S-30 轻微｜regions.ts › shoulderBack、innerThighBack 缺 notMuscle；forearmBack.redFlags 为空
shoulderBack 应提示颈神经根、肩袖撕裂、盂肱关节脱位后疼痛、心脏（左肩背）；innerThighBack 应提示髋、腰神经及 DVT。forearmBack 见 S-6。

### S-31 轻微｜muscles.ts › tricepsBrachii.showOn 含 'upperArmFront'；regions.ts › upperArmFront.muscles
三头肌位于上臂后侧，把它作为 upperArmFront 的 local 肌肉不准确。upperArmFront 改为 biceps(local)、deltoid(local)、brachialis（可新增）、rotatorCuff(referred)，去掉 triceps。

### S-32 轻微｜redFlags.ts › appendicitis、kidney、gallbladder 的分级
appendicitis emergency 合理；gallbladder 文案“右肩胛骨处疼痛…”挂在 flank/shoulderBlade 为 urgent，但“持续 >6 小时的剧烈右上腹痛+发热/黄疸”是胆囊炎/胆管炎（需当天）；与 S-3 一并改 sameDay。

### S-33 轻微｜ui.ts › emergencyNumbers
缺英国 999、澳大利亚 000、新加坡 995、韩国 119 等英文用户常见地区；日本用户可补 #7119（救急安心センター，部分地区）作为“要不要叫救护车”的咨询入口。建议 en 加 "UK 999 · Australia 000"，ja 加「救急車を呼ぶか迷ったら #7119（対応地域のみ）」。

### S-34 轻微｜prompt.ts › T.intro、ANSWER_RULES
- 角色设定“经验丰富的骨科与康复医学顾问”会诱导 AI 以医师口吻给出确定性判断；建议改为“你不是我的医生，请以谨慎的健康信息助手身份回答”。
- 缺少：若我勾选了急症项，请先指导急救；若年龄<18 或怀孕，请按儿科/孕期保守处理；不要给具体药物剂量，只给“与药师确认”；请用我的语言回答。可追加规则 8：zh「如果我的信息显示可能是急症，请把‘立刻就医’放在回答最前面，不要先给练习。」
- 数据隐私提示已有，OK。

### S-35 轻微｜muscles.ts › 通用可读性与动作歧义
- 术语需解释：疼痛弧、肩袖、胸廓出口、髌股疼痛、大转子疼痛综合征、神经根（建议括号加一句白话）。
- doorwayStretch 步骤 3“手肘位置抬高一些”未说明会改变牵拉到哪块肌肉，建议“手肘抬到略高于肩，感觉胸上部靠近锁骨处牵拉”。
- scaleneStretch 步骤 3 方向（“看向右侧天花板”）对外行容易做成颈部伸展+旋转的大幅动作，建议加“下巴只抬一点点，不要后仰”。
- tflStretch 步骤 2 “向墙的方向推出”没有说明墙应在要拉伸腿的哪一侧，用户易做反。
- chinTuck 仰卧抬头 1–2cm 进阶对外行难以判断，建议注明“只在做得很轻松、颈前不发抖时尝试”。
- ballRelease 强度“5/10”与全局 3/10 并存（见 S-15）。

---

## 四、翻译与剂量核对

- 剂量数字：STRETCH_DOSE、各 dose 的 zh/en/ja 逐条对比，未发现数字不一致；exerciseRules 与 guidance 中的 3/10、6–12 周、4–6 周、12 周、30–45 分钟、10% 均三语一致。
- 术语：zh“肩袖/髌股疼痛/腘绳肌”、ja“回旋筋腱板/膝蓋大腿関節痛/ハムストリング/殿筋腱障害”均正确自然；ja“有痛弧”“凍結肩（五十肩）”恰当；zh“肱骨外上髁痛”可并列常用名“肱骨外上髁炎”。
- 需改动处：S-24（immune ja）、S-25（footFront ja）、S-26（biceps zh）、S-27（latStretch ja）。
- ja「当日中に受診」与 zh「当天就医」对应一致；gca、dvt 三语都有“当天”，hotJoint/childLimp 三语都没有（见 S-3）。

## 五、未发现问题但值得确认的点

1. 勾选 emergency 后 UI 是否有意保留全部内容（见 S-1）？如为产品决策（避免用户因恐慌而弃用），至少应折叠。
2. hasUrgent 与 sameDay 的区分仅靠文案中的“当天”，没有结构化字段；alertUrgent 只能泛泛提示。
3. chest 区域 UI 的肌肉卡片（胸大肌/胸小肌）排在 notMuscle 之前，首屏可能先给出“肌肉原因”印象；notMuscle 已写得很好，建议在 chest/abdomen 区域把它置于肌肉列表之前。
4. 年龄“18 岁以下”只触发 childNote；是否应对 <18 岁隐藏 ballRelease、力量加重量类动作（externalRotation 带负重）并强调家长陪同？
5. 50–64/65+ 年龄组没有联动到具体 red flag（如 gca、hipFracture 只靠区域显示）；可考虑按年龄自动勾选提示。
6. guidance.hipThigh 中“LEAP：教育+运动长期优于激素注射”——LEAP 短期（6–8 周）注射更好、52 周运动教育更好，写“长期”是准确的；但建议加“短期疼痛缓解不如注射”以避免过度宣传。
7. muscles.rotatorCuff.pain“这是肩痛最常见的原因”：指南共识为 RCRSP，但非特异性，可改“最常见的原因之一”。
8. MODELS：DeepSeek 在海外同样可用（region:'cn' 仅影响排序）；Qwen 官方入口近年域名有调整（tongyi.aliyun.com / tongyi.com / qianwen.com），Kimi 为 kimi.com，请上线前人工访问核对；“免费”“可直接使用”随时可能变化；国内外聊天机器人的隐私条款不同，modelsNote 已提示勿输入身份证号，建议补“不要上传带姓名的病历/影像”。
9. exercises.wristExtensorStretch 在网球肘急性期可能加重肌腱压迫（JOSPT 2022 并不推荐拉伸作为核心），而 muscles.wristExtensors 已强调力量训练，建议将拉伸标注为“可选，疼痛时跳过”。
10. 本次未发现任何动作要求屏息大负荷、颈部快速旋转或弹振式拉伸；未发现 NSAIDs 以外的具体药物剂量。

---

## 优先修复顺序（建议）

1. S-1（结果页折叠 + AI 提示词在急症时的处理）
2. S-2、S-3、S-4、S-5、S-6（红旗补全与分级，约 1 天内可完成）
3. S-7～S-14（红旗措辞、药物、热敷冲突、通用禁忌）
4. S-16～S-23（映射与措辞修正）
5. 其余轻微项与翻译修正
