// 体表区域 → 候选肌肉 / 区域危险信号 / 非肌肉原因提示。
// 区域 id 与 src/model/bodyModel.ts 中多边形的 region 字段一一对应。
import type { Region } from './types';

export const REGIONS: Region[] = [
  // ============================ 正面 ============================
  {
    id: 'headFront',
    group: 'headNeck',
    label: { zh: '额头、太阳穴、面部', en: 'Forehead, temples, face', ja: '額・こめかみ・顔' },
    muscles: [
      { muscle: 'temporalis', kind: 'local' },
      { muscle: 'masseter', kind: 'local' },
      { muscle: 'upperTrapezius', kind: 'referred' },
      { muscle: 'suboccipitals', kind: 'referred' },
      { muscle: 'sternocleidomastoid', kind: 'referred' },
    ],
    redFlags: ['thunderclap', 'neckArtery', 'acuteGlaucoma', 'feverStiffNeck', 'headInjury', 'headInjuryBloodThinner', 'gca', 'preeclampsia', 'progressiveHeadache', 'shinglesEye', 'cardiacExertion'],
    notMuscle: {
      zh: '头面部疼痛也常见于偏头痛、鼻窦炎、牙齿问题、眼部问题，以及止痛药吃得过多（单一成分止痛药每月 15 天以上，或复方止痛药、含可待因的药、曲坦类每月 10 天以上，持续超过 3 个月）导致的“药物过度使用性头痛”。牙痛样疼痛请先看牙医。平常的高血压一般不会引起头痛，只有血压急剧、严重升高时才会（量到血压很高并伴头痛、视物模糊或胸痛时应立即就医）。',
      en: 'Head and face pain is also common with migraine, sinusitis, dental problems, eye problems, and "medication-overuse headache" from taking simple painkillers on 15 or more days a month, or combination painkillers, codeine-containing products or triptans on 10 or more days a month, for over 3 months. For toothache-like pain, see a dentist first. Everyday high blood pressure does not usually cause headaches — only a sudden, severe rise does (if your measured blood pressure is very high with headache, blurred vision or chest pain, seek care immediately).',
      ja: '頭や顔の痛みは、片頭痛、副鼻腔炎、歯の問題、目の問題、そして痛み止めの飲みすぎ（単一成分の痛み止めを月15日以上、または配合剤・コデイン入りの薬・トリプタン系を月10日以上、3か月を超えて使用）による「薬剤の使用過多による頭痛（薬物乱用頭痛）」でもよく起こります。歯痛のような痛みはまず歯科へ。普段の高血圧で頭痛が起こることは通常なく、血圧が急激・極端に上がったときに限られます（測った血圧がとても高く、頭痛・目のかすみ・胸痛などを伴う場合はすぐ受診）。',
    },
  },
  {
    id: 'neckFront',
    group: 'headNeck',
    label: { zh: '颈部前侧与两侧', en: 'Front and sides of the neck', ja: '首の前・横' },
    muscles: [
      { muscle: 'sternocleidomastoid', kind: 'local' },
      { muscle: 'scalenes', kind: 'local' },
      { muscle: 'upperTrapezius', kind: 'local' },
    ],
    redFlags: ['neckTrauma', 'neckArtery', 'neckInfection', 'feverStiffNeck', 'cardiacExertion'],
    notMuscle: {
      zh: '颈前疼痛也可能来自咽喉感染、淋巴结或甲状腺。颈部肿块超过 3 周不消，应就医。',
      en: 'Pain at the front of the neck can also come from throat infections, lymph nodes or the thyroid. A neck lump lasting more than 3 weeks should be checked by a doctor.',
      ja: '首の前の痛みは、のどの感染症、リンパ節、甲状腺から来ることもあります。首のしこりが3週間以上続く場合は受診してください。',
    },
  },
  {
    id: 'chest',
    group: 'chestAbdomen',
    label: { zh: '胸部', en: 'Chest', ja: '胸' },
    muscles: [
      { muscle: 'pectoralisMajor', kind: 'local' },
      { muscle: 'pectoralisMinor', kind: 'local' },
      { muscle: 'scalenes', kind: 'referred' },
    ],
    redFlags: ['cardiacExertion', 'aorta', 'shingles'],
    notMuscle: {
      zh: '胸痛常由心脏、肺、胃食管反流、肋软骨炎或带状疱疹引起。第一次出现、原因不明的胸痛，请先就医排除心肺疾病，再考虑肌肉原因。',
      en: 'Chest pain is often caused by the heart, lungs, acid reflux, inflammation of the rib cartilage, or shingles. For a first episode of unexplained chest pain, see a doctor to rule out heart and lung problems before considering a muscle cause.',
      ja: '胸の痛みは、心臓、肺、逆流性食道炎、肋軟骨炎、帯状疱疹などが原因のことがよくあります。初めての原因不明の胸痛は、筋肉を疑う前にまず受診して心臓や肺の病気を除外してください。',
    },
  },
  {
    id: 'shoulderFront',
    group: 'shoulderArm',
    label: { zh: '肩部前方', en: 'Front of the shoulder', ja: '肩の前' },
    muscles: [
      { muscle: 'rotatorCuff', kind: 'local' },
      { muscle: 'deltoid', kind: 'local' },
      { muscle: 'bicepsBrachii', kind: 'local' },
      { muscle: 'pectoralisMinor', kind: 'local' },
      { muscle: 'scalenes', kind: 'referred' },
    ],
    redFlags: ['cardiacExertion', 'aorta', 'shoulderInjury', 'shoulderWeakAfterInjury', 'bicepsRupture', 'pregnancy'],
    notMuscle: {
      zh: '如果肩膀在各个方向（尤其向外旋转）都越来越僵硬，可能是“冻结肩”（肩周炎），常见于 40–60 岁和糖尿病患者，需要就医。50 岁以上双肩（或双髋）同时疼痛、早上僵硬超过 45 分钟，可能是风湿性多肌痛，需要就医验血。肩痛（左右均可能）若与活动用力相关，要警惕心脏问题。',
      en: 'If the shoulder is getting stiffer in every direction (especially turning the arm outwards), it may be "frozen shoulder", common at ages 40–60 and in people with diabetes — see a doctor. Pain in both shoulders (or both hips) after age 50 with morning stiffness over 45 minutes may be polymyalgia rheumatica — see a doctor for blood tests. Shoulder pain (either side) linked to exertion can be a heart warning sign.',
      ja: '肩があらゆる方向（特に腕を外にひねる動き）でだんだん固くなる場合は「凍結肩（五十肩）」の可能性があり、40〜60歳や糖尿病の人に多いので受診してください。50歳以上で両肩（または両股関節）が同時に痛み、朝のこわばりが45分以上続く場合はリウマチ性多発筋痛症の可能性があり、受診して血液検査を。体を動かしたときに起こる肩の痛み（左右どちらでも）は心臓の病気のサインのことがあります。',
    },
  },
  {
    id: 'upperArmFront',
    group: 'shoulderArm',
    label: { zh: '上臂', en: 'Upper arm', ja: '上腕' },
    muscles: [
      { muscle: 'bicepsBrachii', kind: 'local' },
      { muscle: 'deltoid', kind: 'local' },
      { muscle: 'rotatorCuff', kind: 'referred' },
      { muscle: 'scalenes', kind: 'referred' },
    ],
    redFlags: ['cardiacExertion', 'shoulderInjury', 'bicepsRupture', 'coldLimb', 'shoulderWeakAfterInjury'],
    notMuscle: {
      zh: '手臂痛伴麻木、刺痛并向手指放射，常来自颈椎神经受压，而不是手臂肌肉本身。',
      en: 'Arm pain with numbness or tingling running into the fingers often comes from a pinched nerve in the neck rather than the arm muscles themselves.',
      ja: '指先まで広がるしびれやピリピリ感を伴う腕の痛みは、腕の筋肉そのものより、首の神経の圧迫から来ていることが多いです。',
    },
  },
  {
    id: 'forearmFront',
    group: 'elbowHand',
    label: { zh: '前臂掌侧与肘内侧', en: 'Forearm (palm side) and inner elbow', ja: '前腕（手のひら側）・ひじの内側' },
    muscles: [
      { muscle: 'wristFlexors', kind: 'local' },
      { muscle: 'bicepsBrachii', kind: 'local' },
    ],
    redFlags: ['bicepsRupture', 'compartment', 'coldLimb', 'handBite'],
    notMuscle: {
      zh: '前臂和手的麻木、无力可能是神经受压（腕管、肘管或颈椎）。',
      en: 'Numbness or weakness in the forearm and hand may be a trapped nerve (at the wrist, the elbow or in the neck).',
      ja: '前腕や手のしびれ・脱力は、神経の圧迫（手首、ひじ、首）の可能性があります。',
    },
  },
  {
    id: 'hand',
    group: 'elbowHand',
    label: { zh: '手腕与手', en: 'Wrist and hand', ja: '手首・手' },
    muscles: [
      { muscle: 'wristFlexors', kind: 'referred' },
      { muscle: 'wristExtensors', kind: 'referred' },
    ],
    redFlags: ['handInfection', 'scaphoid', 'compartment', 'coldLimb', 'handBite'],
    notMuscle: {
      zh: '手部疼痛多数不是肌肉问题：拇指、食指、中指麻木且夜间加重，常见于腕管综合征（夜间佩戴手腕中立位支具有帮助）；手腕拇指一侧疼痛可能是腱鞘炎；手指关节疼痛僵硬可能是关节炎；手指弯曲时卡住是“扳机指”。',
      en: 'Hand pain is usually not a muscle problem. Numbness in the thumb, index and middle fingers that is worse at night is typical of carpal tunnel syndrome (a wrist splint worn at night helps). Pain on the thumb side of the wrist may be tendon inflammation (De Quervain\'s). Painful, stiff finger joints may be arthritis, and a finger that catches when bending is "trigger finger".',
      ja: '手の痛みは筋肉の問題でないことが多いです。親指・人差し指・中指のしびれが夜に悪化するのは手根管症候群の典型（夜間の手首装具が有効）。手首の親指側の痛みは腱鞘炎（ドケルバン病）、指の関節の痛みやこわばりは関節炎、指を曲げると引っかかるのは「ばね指」のことがあります。',
    },
  },
  {
    id: 'abdomen',
    group: 'chestAbdomen',
    label: { zh: '腹部', en: 'Abdomen', ja: 'お腹' },
    muscles: [
      { muscle: 'rectusAbdominis', kind: 'local' },
      { muscle: 'obliques', kind: 'local' },
      { muscle: 'iliopsoas', kind: 'local' },
    ],
    redFlags: ['appendicitis', 'aorta', 'cardiacExertion', 'gallbladder', 'kidney', 'testicular', 'ovarianTorsion', 'pregnancy', 'preeclampsia', 'hernia'],
    notMuscle: {
      zh: '绝大多数腹痛来自内脏（胃、肠、阑尾、胆囊、泌尿系统、妇科等）。只有在明确由运动、咳嗽或外伤引起，且没有任何危险信号时，才考虑腹肌问题。',
      en: 'Most abdominal pain comes from internal organs (stomach, bowel, appendix, gallbladder, urinary tract, gynaecological organs, etc.). Only consider an abdominal muscle problem when it clearly started after exercise, coughing or an injury and there are no warning signs.',
      ja: '腹痛の大部分は内臓（胃、腸、虫垂、胆のう、泌尿器、婦人科臓器など）が原因です。運動、せき、けががきっかけであることが明らかで、危険なサインが一つもない場合にのみ腹筋の問題を考えます。',
    },
  },
  {
    id: 'flank',
    group: 'chestAbdomen',
    label: { zh: '侧腹部', en: 'Side of the abdomen (flank)', ja: 'わき腹' },
    muscles: [
      { muscle: 'obliques', kind: 'local' },
      { muscle: 'quadratusLumborum', kind: 'local' },
      { muscle: 'latissimusDorsi', kind: 'local' },
    ],
    redFlags: ['kidney', 'shingles', 'aorta', 'gallbladder'],
    notMuscle: {
      zh: '侧腹部疼痛也可能是肾结石、肾盂肾炎、带状疱疹或肋骨问题。',
      en: 'Flank pain may also be kidney stones, a kidney infection, shingles or a rib problem.',
      ja: 'わき腹の痛みは、尿路結石、腎盂腎炎、帯状疱疹、肋骨の問題のこともあります。',
    },
  },
  {
    id: 'groin',
    group: 'hipThigh',
    label: { zh: '腹股沟与大腿内侧', en: 'Groin and inner thigh', ja: '足の付け根・太ももの内側' },
    muscles: [
      { muscle: 'adductors', kind: 'local' },
      { muscle: 'iliopsoas', kind: 'local' },
    ],
    redFlags: ['hernia', 'testicular', 'ovarianTorsion', 'hipFracture', 'hipFractureWalk', 'childFeverLimp', 'childLimp', 'pregnancy', 'dvt', 'kidney'],
    notMuscle: {
      zh: '腹股沟痛也常来自髋关节（如 50 岁以上走路时腹股沟痛、晨僵，可能是髋关节骨关节炎）、疝气、淋巴结或泌尿生殖系统。运动员的腹股沟痛还可能来自耻骨或髋臼撞击；走路或转身时髋内“卡住”、弹响提示关节问题。',
      en: 'Groin pain also often comes from the hip joint (e.g. groin pain on walking and morning stiffness after age 50 may be hip osteoarthritis), a hernia, lymph nodes or the urinary/genital organs. In athletes it can also come from the pubic bone or hip impingement; a catching or clicking feeling deep in the hip when walking or turning suggests a joint problem.',
      ja: '足の付け根の痛みは、股関節（例：50歳以上で歩くと足の付け根が痛む、朝のこわばり→変形性股関節症の可能性）、鼠径ヘルニア、リンパ節、泌尿器・生殖器から来ることもよくあります。スポーツ選手では恥骨や股関節のインピンジメントが原因のことも。歩く・体をひねるときに股関節の奥が引っかかる、音が鳴る場合は関節の問題が考えられます。',
    },
  },
  {
    id: 'thighFront',
    group: 'hipThigh',
    label: { zh: '大腿前侧', en: 'Front of the thigh', ja: '太ももの前' },
    muscles: [
      { muscle: 'quadriceps', kind: 'local' },
      { muscle: 'iliopsoas', kind: 'referred' },
      { muscle: 'adductors', kind: 'local' },
    ],
    redFlags: ['hipFracture', 'hipFractureWalk', 'childFeverLimp', 'childLimp', 'dvt'],
    notMuscle: {
      zh: '大腿前侧也可能是髋关节问题或腰椎神经受压引起的牵涉痛；大腿外侧一片区域烧灼、麻木多为皮神经受压（感觉异常性股痛）。',
      en: 'Front-of-thigh pain may also be referred from the hip joint or a pinched nerve in the lower back; a burning or numb patch on the outer thigh is usually a compressed skin nerve (meralgia paresthetica).',
      ja: '太ももの前の痛みは、股関節や腰の神経の圧迫からの関連痛のこともあります。太もも外側の一部が焼けるように痛む・しびれるのは皮膚の神経の圧迫（外側大腿皮神経障害）のことが多いです。',
    },
  },
  {
    id: 'thighOuter',
    group: 'hipThigh',
    label: { zh: '大腿外侧与髋外侧', en: 'Outer thigh and side of the hip', ja: '太ももの外側・股関節の外側' },
    muscles: [
      { muscle: 'gluteusMediusMinimus', kind: 'local' },
      { muscle: 'tensorFasciaeLatae', kind: 'local' },
      { muscle: 'quadriceps', kind: 'local' },
    ],
    redFlags: ['hipFracture', 'hipFractureWalk', 'childLimp', 'childFeverLimp'],
    notMuscle: {
      zh: '大腿外侧一片皮肤烧灼、麻木，可能是股外侧皮神经受压（裤腰带过紧、体重增加时常见）。',
      en: 'A burning, numb patch of skin on the outer thigh may be a compressed nerve (meralgia paresthetica), often with tight belts or weight gain.',
      ja: '太もも外側の皮膚が焼けるように痛む・しびれるのは、外側大腿皮神経の圧迫のことがあります（きついベルトや体重増加で起こりやすい）。',
    },
  },
  {
    id: 'kneeFront',
    exercises: ['quadSet', 'seatedKneeExtension', 'miniSquat', 'clamshell', 'sideLegRaise', 'singleLegBalance', 'stationaryCycling'],
    group: 'knee',
    label: { zh: '膝盖前方', en: 'Front of the knee', ja: 'ひざの前' },
    muscles: [
      { muscle: 'quadriceps', kind: 'local' },
      { muscle: 'tensorFasciaeLatae', kind: 'local' },
      { muscle: 'adductors', kind: 'referred' },
    ],
    redFlags: ['kneeInjury', 'childFeverLimp', 'childLimp'],
    notMuscle: {
      zh: '膝痛也常来自膝关节本身：45 岁以上活动时痛、晨僵不超过 30 分钟，多为膝骨关节炎（运动和控制体重是核心治疗）；髌骨下方痛、跳跃时加重多为髌腱病（“跳跃膝”）；受伤后的卡住、打软腿可能是半月板或韧带损伤。',
      en: 'Knee pain also often comes from the joint itself. Pain with activity after age 45 and morning stiffness of 30 minutes or less suggests knee osteoarthritis (exercise and weight control are the core treatments). Pain just below the kneecap that is worse with jumping suggests patellar tendinopathy. Locking or giving way after an injury may mean a meniscus or ligament injury.',
      ja: 'ひざの痛みは関節そのものから来ることも多いです。45歳以上で動くと痛み、朝のこわばりが30分以内なら変形性膝関節症が考えられます（運動と体重管理が治療の中心）。膝のお皿のすぐ下が痛み、ジャンプで悪化するなら膝蓋腱炎（ジャンパー膝）、けが後の引っかかりや膝くずれは半月板や靭帯の損傷の可能性があります。',
    },
  },
  {
    id: 'shin',
    group: 'legFoot',
    label: { zh: '小腿前侧与外侧', en: 'Shin and outer lower leg', ja: 'すね・すねの外側' },
    muscles: [
      { muscle: 'tibialisAnterior', kind: 'local' },
      { muscle: 'fibularis', kind: 'local' },
      { muscle: 'soleus', kind: 'local' },
    ],
    redFlags: ['compartment', 'coldLimb', 'stressFracture', 'childLimp', 'childFeverLimp'],
    notMuscle: {
      zh: '跑步后胫骨内侧缘疼痛多为骨膜应力反应（胫骨应力综合征）；骨头上一个点的压痛要警惕疲劳性骨折；小腿外侧伴足背麻木可能来自腰椎神经。',
      en: 'Pain along the inner edge of the shinbone after running is usually a bone-stress reaction (medial tibial stress syndrome); tenderness on one spot of the bone may be a stress fracture; outer-leg pain with numbness on top of the foot may come from a nerve in the lower back.',
      ja: 'ランニング後のすねの骨の内側のふちの痛みは、多くは骨へのストレス反応（シンスプリント）です。骨の一点の圧痛は疲労骨折に注意。すねの外側の痛みに足の甲のしびれを伴う場合は腰の神経から来ていることがあります。',
    },
  },
  {
    id: 'footFront',
    group: 'legFoot',
    label: { zh: '脚踝与足部', en: 'Ankle and foot', ja: '足首・足' },
    muscles: [
      { muscle: 'tibialisAnterior', kind: 'local' },
      { muscle: 'fibularis', kind: 'local' },
      { muscle: 'plantarFascia', kind: 'local' },
    ],
    redFlags: ['ankleInjury', 'diabeticFoot', 'coldLimb', 'stressFracture', 'childLimp', 'childFeverLimp'],
    notMuscle: {
      zh: '踝关节扭伤主要伤的是韧带；大脚趾根部突然红肿热痛常是痛风；前脚掌（脚趾根部）疼痛、足趾间麻木可能是莫顿神经瘤；长时间走路后足背骨头痛要警惕疲劳性骨折。',
      en: 'Ankle sprains mainly injure ligaments. Sudden red, hot, swollen pain at the base of the big toe is often gout. Pain in the ball of the foot with numbness between the toes may be Morton\'s neuroma. Bone pain on top of the foot after a lot of walking may be a stress fracture.',
      ja: '足首の捻挫は主に靭帯のけがです。足の親指の付け根が急に赤く腫れて熱く痛むのは痛風のことが多く、足裏の前側（指の付け根あたり）の痛みと指の間のしびれはモートン病、長く歩いた後の足の甲の骨の痛みは疲労骨折に注意が必要です。',
    },
  },
  // ============================ 背面 ============================
  {
    id: 'headBack',
    group: 'headNeck',
    label: { zh: '后脑勺', en: 'Back of the head', ja: '後頭部' },
    muscles: [
      { muscle: 'suboccipitals', kind: 'local' },
      { muscle: 'upperTrapezius', kind: 'referred' },
      { muscle: 'sternocleidomastoid', kind: 'referred' },
    ],
    redFlags: ['thunderclap', 'neckArtery', 'feverStiffNeck', 'headInjury', 'headInjuryBloodThinner', 'gca', 'preeclampsia', 'progressiveHeadache'],
    notMuscle: {
      zh: '后脑勺痛也可能来自颈椎关节（颈源性头痛）或枕神经痛（电击样刺痛）。不能凭“后脑勺痛”判断是高血压引起的；只有血压急剧、严重升高时才会导致头痛。',
      en: 'Pain at the back of the head may also come from the neck joints (cervicogenic headache) or occipital neuralgia (electric, stabbing pain). Pain at the back of the head does not mean high blood pressure — only a sudden, severe rise in blood pressure causes headache.',
      ja: '後頭部の痛みは、首の関節（頸原性頭痛）や後頭神経痛（電気が走るような刺す痛み）から来ることもあります。後頭部が痛いからといって高血圧が原因とは判断できません。頭痛の原因になるのは血圧が急激・極端に上がったときだけです。',
    },
  },
  {
    id: 'neckBack',
    group: 'headNeck',
    label: { zh: '颈后与肩膀顶部', en: 'Back of the neck and top of the shoulders', ja: '首の後ろ・肩の上' },
    muscles: [
      { muscle: 'upperTrapezius', kind: 'local' },
      { muscle: 'levatorScapulae', kind: 'local' },
      { muscle: 'scalenes', kind: 'referred' },
      { muscle: 'rhomboidsMidTrap', kind: 'referred' },
    ],
    redFlags: ['neckTrauma', 'neckArtery', 'feverStiffNeck', 'cardiacExertion', 'spinalInfection', 'spinalMets'],
    notMuscle: {
      zh: '颈痛也常与颈椎关节、椎间盘有关。若疼痛沿手臂放射到手指、伴麻木或无力，可能是颈神经根受压，需要就医评估。',
      en: 'Neck pain is also often related to the neck joints and discs. If pain shoots down the arm into the fingers with numbness or weakness, a nerve root in the neck may be compressed and should be assessed by a doctor.',
      ja: '首の痛みは首の関節や椎間板とも関係していることがよくあります。腕から指先へ走る痛みにしびれや脱力を伴う場合は、首の神経根の圧迫の可能性があり、受診が必要です。',
    },
  },
  {
    id: 'shoulderBack',
    group: 'shoulderArm',
    label: { zh: '肩部后方', en: 'Back of the shoulder', ja: '肩の後ろ' },
    muscles: [
      { muscle: 'rotatorCuff', kind: 'local' },
      { muscle: 'deltoid', kind: 'local' },
      { muscle: 'tricepsBrachii', kind: 'local' },
      { muscle: 'latissimusDorsi', kind: 'local' },
    ],
    redFlags: ['shoulderInjury', 'shoulderWeakAfterInjury', 'cardiacExertion'],
    notMuscle: {
      zh: '肩后疼痛也可能来自颈椎神经根（伴手臂麻木刺痛时）、冻结肩或肩关节本身；50 岁以上双肩同时疼痛、晨僵超过 45 分钟可能是风湿性多肌痛；与活动用力相关的肩背痛要警惕心脏问题。',
      en: 'Pain at the back of the shoulder can also come from a nerve root in the neck (if there is arm numbness or tingling), a frozen shoulder or the joint itself. Pain in both shoulders after age 50 with morning stiffness over 45 minutes may be polymyalgia rheumatica. Shoulder or upper-back pain linked to exertion can be a heart warning sign.',
      ja: '肩の後ろの痛みは、首の神経根（腕のしびれやピリピリ感がある場合）、凍結肩、肩関節そのものから来ることもあります。50歳以上で両肩が同時に痛み、朝のこわばりが45分以上続く場合はリウマチ性多発筋痛症の可能性があります。体を動かすと起こる肩や背中の痛みは心臓の病気のサインのことがあります。',
    },
  },
  {
    id: 'shoulderBlade',
    group: 'back',
    label: { zh: '肩胛骨区域与上背部', en: 'Shoulder blade area and upper back', ja: '肩甲骨まわり・背中の上部' },
    muscles: [
      { muscle: 'rhomboidsMidTrap', kind: 'local' },
      { muscle: 'levatorScapulae', kind: 'local' },
      { muscle: 'rotatorCuff', kind: 'local' },
      { muscle: 'latissimusDorsi', kind: 'local' },
      { muscle: 'scalenes', kind: 'referred' },
    ],
    redFlags: ['cardiacExertion', 'aorta', 'gallbladder', 'shingles', 'fragility', 'spinalInfection', 'spinalMets'],
    notMuscle: {
      zh: '肩胛骨区域的疼痛常是颈椎的牵涉痛；也可能来自心脏、肺、胆囊（右侧）或带状疱疹。65 岁以上、长期服用激素或绝经后女性，轻微用力或咳嗽后突然背痛，可能是椎体压缩骨折。',
      en: 'Pain around the shoulder blade is often referred from the neck; it can also come from the heart, lungs, gallbladder (right side) or shingles. Sudden back pain after a minor strain or cough in someone over 65, on long-term steroids or after menopause may be a vertebral compression fracture.',
      ja: '肩甲骨まわりの痛みは首からの関連痛であることが多く、心臓、肺、胆のう（右側）、帯状疱疹から来ることもあります。65歳以上、ステロイドの長期使用、閉経後の女性で、軽い動作やせきの後に突然背中が痛む場合は圧迫骨折の可能性があります。',
    },
  },
  {
    id: 'upperArmBack',
    group: 'shoulderArm',
    label: { zh: '上臂后侧', en: 'Back of the upper arm', ja: '上腕の後ろ' },
    muscles: [
      { muscle: 'tricepsBrachii', kind: 'local' },
      { muscle: 'rotatorCuff', kind: 'referred' },
      { muscle: 'deltoid', kind: 'local' },
      { muscle: 'scalenes', kind: 'referred' },
    ],
    redFlags: ['shoulderInjury', 'shoulderWeakAfterInjury', 'cardiacExertion', 'coldLimb'],
    notMuscle: {
      zh: '上臂后侧痛伴麻木刺痛、沿手臂向下放射，可能来自颈神经根。',
      en: 'Back-of-arm pain with numbness or tingling running down the arm may come from a nerve root in the neck.',
      ja: '腕の下まで走るしびれやピリピリ感を伴う上腕の後ろの痛みは、首の神経根から来ていることがあります。',
    },
  },
  {
    id: 'forearmBack',
    group: 'elbowHand',
    label: { zh: '前臂手背侧与肘外侧', en: 'Forearm (back-of-hand side) and outer elbow', ja: '前腕（手の甲側）・ひじの外側' },
    muscles: [
      { muscle: 'wristExtensors', kind: 'local' },
      { muscle: 'tricepsBrachii', kind: 'local' },
    ],
    redFlags: ['compartment', 'coldLimb', 'handBite'],
    notMuscle: {
      zh: '肘尖处出现柔软的肿包多为鹰嘴滑囊炎；若红、热、痛明显，可能是感染，需要就医。',
      en: 'A soft swelling at the tip of the elbow is usually olecranon bursitis; if it is red, hot and very painful it may be infected and needs a doctor.',
      ja: 'ひじの先のやわらかい腫れは肘頭滑液包炎のことが多く、赤み・熱感・強い痛みがあれば感染の可能性があり受診が必要です。',
    },
  },
  {
    id: 'lowerBack',
    exercises: ['abdominalBrace', 'modifiedSidePlank'],
    group: 'back',
    label: { zh: '腰部', en: 'Lower back', ja: '腰' },
    muscles: [
      { muscle: 'erectorSpinae', kind: 'local' },
      { muscle: 'quadratusLumborum', kind: 'local' },
      { muscle: 'gluteusMediusMinimus', kind: 'referred' },
      { muscle: 'iliopsoas', kind: 'referred' },
    ],
    redFlags: ['aorta', 'kidney', 'fragility', 'shingles', 'pregnancy', 'spinalInfection', 'spinalMets'],
    notMuscle: {
      zh: '多数腰痛属于非特异性腰痛，无法也无需确定是哪一块组织。疼痛放射到膝盖以下并伴麻木，是坐骨神经痛（多来自腰椎）；45 岁以下、晨僵超过 30 分钟、活动后反而减轻的长期腰痛，可能是炎症性腰背痛（如强直性脊柱炎），应就医。',
      en: 'Most low back pain is non-specific — the exact tissue cannot (and need not) be identified. Pain spreading below the knee with numbness is sciatica (usually from the lower spine). Long-lasting back pain starting before 45, with morning stiffness over 30 minutes that improves with exercise, may be inflammatory back pain (such as ankylosing spondylitis) and should be seen by a doctor.',
      ja: '腰痛の多くは非特異的腰痛で、どの組織が原因かを特定することはできず、その必要もありません。ひざより下まで広がりしびれを伴う痛みは坐骨神経痛（多くは腰椎から）。45歳未満で始まり、30分以上の朝のこわばりがあり、動くとむしろ楽になる長引く腰痛は、炎症性腰背部痛（強直性脊椎炎など）の可能性があり受診が必要です。',
    },
  },
  {
    id: 'buttock',
    group: 'hipThigh',
    label: { zh: '臀部', en: 'Buttock', ja: 'お尻' },
    muscles: [
      { muscle: 'gluteusMediusMinimus', kind: 'local' },
      { muscle: 'gluteusMaximus', kind: 'local' },
      { muscle: 'piriformis', kind: 'local' },
      { muscle: 'quadratusLumborum', kind: 'referred' },
    ],
    redFlags: ['hipFracture', 'hipFractureWalk', 'spinalInfection', 'spinalMets'],
    notMuscle: {
      zh: '臀部痛也常来自腰椎（坐骨神经痛）、骶髂关节、髋关节或尾骨。',
      en: 'Buttock pain also often comes from the lower spine (sciatica), the sacroiliac joint, the hip joint or the tailbone.',
      ja: 'お尻の痛みは、腰椎（坐骨神経痛）、仙腸関節、股関節、尾骨から来ることもよくあります。',
    },
  },
  {
    id: 'innerThighBack',
    group: 'hipThigh',
    label: { zh: '大腿内后侧', en: 'Inner back of the thigh', ja: '太ももの内側の裏' },
    muscles: [
      { muscle: 'adductors', kind: 'local' },
      { muscle: 'hamstrings', kind: 'local' },
    ],
    redFlags: ['dvt'],
    notMuscle: {
      zh: '大腿内后侧的疼痛也可能来自髋关节或腰椎神经；腿部肿胀发热时要先排除静脉血栓。',
      en: 'Pain at the inner back of the thigh can also come from the hip joint or a nerve in the lower back; if the leg is swollen and warm, a blood clot must be ruled out first.',
      ja: '太もも内側の裏の痛みは、股関節や腰の神経から来ることもあります。脚が腫れて熱い場合は、まず血栓を除外する必要があります。',
    },
  },
  {
    id: 'thighBack',
    group: 'hipThigh',
    label: { zh: '大腿后侧', en: 'Back of the thigh', ja: '太ももの裏' },
    muscles: [
      { muscle: 'hamstrings', kind: 'local' },
      { muscle: 'gluteusMediusMinimus', kind: 'referred' },
      { muscle: 'piriformis', kind: 'referred' },
    ],
    redFlags: ['dvt'],
    notMuscle: {
      zh: '大腿后侧的放射痛、麻木常来自腰椎神经（坐骨神经痛），而非肌肉本身。',
      en: 'Shooting pain or numbness down the back of the thigh often comes from a nerve in the lower back (sciatica) rather than the muscle itself.',
      ja: '太ももの裏に走る痛みやしびれは、筋肉そのものより腰の神経（坐骨神経痛）から来ていることが多いです。',
    },
  },
  {
    id: 'kneeBack',
    exercises: ['hamstringCurl', 'singleLegBalance', 'stationaryCycling'],
    group: 'knee',
    label: { zh: '膝盖后方（腘窝）', en: 'Back of the knee', ja: 'ひざの裏' },
    muscles: [
      { muscle: 'gastrocnemius', kind: 'local' },
      { muscle: 'hamstrings', kind: 'local' },
    ],
    redFlags: ['dvt', 'kneeInjury', 'coldLimb'],
    notMuscle: {
      zh: '腘窝鼓包可能是腘窝囊肿（贝克囊肿），破裂时小腿肿痛，与下肢静脉血栓表现相似，需要就医区分。',
      en: 'A swelling behind the knee may be a Baker\'s cyst; if it bursts the calf becomes swollen and painful, which looks like a blood clot and needs a doctor to tell them apart.',
      ja: 'ひざの裏のふくらみはベーカー嚢腫のことがあり、破れるとふくらはぎが腫れて痛み、血栓と区別がつきにくいため受診が必要です。',
    },
  },
  {
    id: 'calf',
    group: 'legFoot',
    label: { zh: '小腿后侧', en: 'Calf', ja: 'ふくらはぎ' },
    muscles: [
      { muscle: 'gastrocnemius', kind: 'local' },
      { muscle: 'soleus', kind: 'local' },
    ],
    redFlags: ['dvt', 'compartment', 'coldLimb', 'achillesRupture'],
    notMuscle: {
      zh: '一侧小腿肿胀发热要先排除静脉血栓。走一段路就小腿痛、停下休息几分钟缓解（尤其吸烟或糖尿病患者）可能是下肢动脉供血不足，应就医。小腿后侧放射痛伴麻木也可能来自腰椎神经。',
      en: 'A swollen, warm calf on one side must first be checked for a blood clot. Calf pain that comes on after walking a certain distance and goes away after a few minutes\' rest (especially in smokers or people with diabetes) may be poor blood supply to the leg — see a doctor. Shooting calf pain with numbness may also come from a nerve in the lower back.',
      ja: '片方のふくらはぎの腫れや熱感は、まず血栓を除外する必要があります。ある程度歩くとふくらはぎが痛み、数分休むと治まる場合（特に喫煙者や糖尿病の人）は脚の動脈の血流不足の可能性があり受診が必要です。しびれを伴う走るような痛みは腰の神経から来ていることもあります。',
    },
  },
  {
    id: 'achilles',
    group: 'legFoot',
    label: { zh: '小腿下段与跟腱', en: 'Lower calf and Achilles tendon', ja: 'ふくらはぎの下部・アキレス腱' },
    muscles: [
      { muscle: 'soleus', kind: 'local' },
      { muscle: 'gastrocnemius', kind: 'local' },
    ],
    redFlags: ['achillesRupture'],
    notMuscle: {
      zh: '跟腱疼痛主要是肌腱问题（跟腱病），不是肌肉本身。部分抗生素（氟喹诺酮类，如左氧氟沙星、环丙沙星、莫西沙星）可能导致肌腱损伤甚至断裂：服用这类药物期间出现肌腱疼痛或肿胀，应停止服用该药，立即联系开药的医生，让患处休息、避免运动，由医生决定后续抗感染治疗（这条只针对氟喹诺酮类，不要自行停用其他抗生素）。',
      en: 'Achilles pain is mainly a tendon problem (Achilles tendinopathy), not the muscle itself. Some antibiotics (fluoroquinolones such as levofloxacin, ciprofloxacin and moxifloxacin) can damage or even rupture tendons: if tendon pain or swelling starts while taking one, stop that medicine, contact the prescriber straight away, rest the area and avoid exercise, and let the doctor decide how to continue treating the infection (this applies only to fluoroquinolones — do not stop other antibiotics on your own).',
      ja: 'アキレス腱の痛みは主に腱の問題（アキレス腱症）で、筋肉そのものではありません。一部の抗菌薬（レボフロキサシン、シプロフロキサシン、モキシフロキサシンなどのニューキノロン系）は腱を傷めたり断裂させたりすることがあります。服用中に腱の痛みや腫れが出たら、その薬の服用を中止し、すぐに処方した医師に連絡し、患部を休ませて運動を避け、感染症の治療をどう続けるかは医師に判断してもらってください（ニューキノロン系に限った話で、ほかの抗菌薬を自己判断でやめないでください）。',
    },
  },
  {
    id: 'heel',
    group: 'legFoot',
    label: { zh: '脚跟与足底', en: 'Heel and sole', ja: 'かかと・足裏' },
    muscles: [
      { muscle: 'plantarFascia', kind: 'local' },
      { muscle: 'soleus', kind: 'local' },
      { muscle: 'gastrocnemius', kind: 'local' },
    ],
    redFlags: ['stressFracture', 'diabeticFoot', 'achillesRupture'],
    notMuscle: {
      zh: '小腿肌肉紧张会增加足底筋膜的负担，所以小腿也列在这里。脚跟痛也可能是足跟脂肪垫问题、跟骨疲劳性骨折，或神经受压（足底烧灼、麻木）。',
      en: 'Tight calf muscles increase the load on the plantar fascia, which is why they are listed here. Heel pain can also be a heel fat-pad problem, a stress fracture of the heel bone, or a trapped nerve (burning or numbness in the sole).',
      ja: 'ふくらはぎの筋肉が硬いと足底腱膜への負担が増えるため、ここにも挙げています。かかとの痛みは、かかとの脂肪体の問題、踵骨の疲労骨折、神経の圧迫（足裏の焼けるような痛みやしびれ）のこともあります。',
    },
  },
];

export const REGION_MAP = Object.fromEntries(REGIONS.map(r => [r.id, r]));
