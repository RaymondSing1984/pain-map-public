// 危险信号（red flags）。
// emergency = 立即拨打急救电话 / 去急诊；sameDay = 当天就医；urgent = 尽快（数天内）就医。
// GLOBAL_RED_FLAGS 无论点哪个部位都会显示；区域特有的信号在 regions.ts 里按 id 引用。
// v0.2：根据多模型审核（docs/medical-review/SUMMARY.md）补充与分级。
import type { RedFlag } from './types';

export const RED_FLAGS: RedFlag[] = [
  // ---------- 全身通用：立即急救 ----------
  {
    id: 'chestPain',
    level: 'emergency',
    text: {
      zh: '胸口压迫感、紧缩感或剧痛，尤其伴有气短、出冷汗、恶心，或疼痛放射到手臂、下颌、背部；或胸部、上腹部（心窝）不适在休息时持续超过约 10–15 分钟。女性、老年人和糖尿病患者也可能只表现为气短、异常疲乏、恶心或上腹不适',
      en: 'Chest pressure, tightness or severe chest pain, especially with shortness of breath, cold sweat, nausea, or pain spreading to the arm, jaw or back; or chest or upper-belly discomfort lasting more than about 10–15 minutes at rest. Women, older people and people with diabetes may have only breathlessness, unusual tiredness, nausea or upper-belly discomfort',
      ja: '胸の圧迫感・締めつけ感・激しい痛み（特に息切れ、冷や汗、吐き気を伴う、または腕・あご・背中に広がる場合）、または安静にしていても胸やみぞおちの不快感が約10〜15分以上続く。女性・高齢者・糖尿病の人は、息切れ、異常なだるさ、吐き気、みぞおちの不快感だけのこともあります',
    },
  },
  {
    id: 'strokeSigns',
    level: 'emergency',
    text: {
      zh: '突然出现一侧脸部、手臂或腿无力或麻木，口角歪斜，说话含糊，一只眼或双眼突然看不见，意识混乱；或突然严重眩晕、站立行走不稳、看东西重影',
      en: 'Sudden weakness or numbness of the face, arm or leg on one side, facial droop, slurred speech, sudden loss of vision in one or both eyes, or confusion; or sudden severe dizziness, unsteadiness when standing or walking, or double vision',
      ja: '突然の片側の顔・腕・脚の脱力やしびれ、顔のゆがみ、ろれつが回らない、片目または両目が急に見えなくなる、意識の混乱。または突然の強いめまい、立つ・歩くときのふらつき、物が二重に見える',
    },
  },
  {
    id: 'thunderclap',
    level: 'emergency',
    text: {
      zh: '突然发生的剧烈头痛，几秒到一分钟内达到最痛（“一生中最严重的头痛”）',
      en: 'A sudden, severe headache that peaks within seconds to a minute ("the worst headache of my life")',
      ja: '数秒〜1分以内にピークに達する突然の激しい頭痛（「人生最悪の頭痛」）',
    },
  },
  {
    id: 'feverStiffNeck',
    level: 'emergency',
    text: {
      zh: '头痛或颈痛伴发热和脖子僵硬（低头困难），或出现按压不褪色的皮疹',
      en: 'Headache or neck pain with fever and a stiff neck (hard to bend the head forward), or a rash that does not fade when pressed',
      ja: '発熱と首のこわばり（頭を前に曲げにくい）を伴う頭痛・首の痛み、または押しても消えない発疹',
    },
  },
  {
    id: 'caudaEquina',
    level: 'emergency',
    text: {
      zh: '新出现的排尿困难、尿失禁或大便失禁；会阴、肛门周围或大腿内侧麻木（如擦拭时感觉变钝）；双腿同时出现放射痛或无力；或新出现的性功能障碍',
      en: 'New difficulty passing urine or loss of bladder or bowel control; numbness around the genitals, anus or inner thighs (e.g. it feels different when wiping); pain or weakness in both legs; or new sexual dysfunction',
      ja: '新たに出現した排尿困難・尿失禁・便失禁、陰部・肛門周囲・太もも内側のしびれ（拭いたときの感覚が鈍いなど）、両脚の痛みや脱力、または新たな性機能障害',
    },
  },
  {
    id: 'rapidWeakness',
    level: 'emergency',
    text: {
      zh: '手臂或腿的无力在数小时到几天内迅速加重，或双腿无力、走路越来越困难、无法站立（有癌症病史者尤其要警惕）',
      en: 'Weakness in an arm or leg getting rapidly worse over hours to a few days, or both legs weak with walking getting harder or being unable to stand (especially with a history of cancer)',
      ja: '腕や脚の脱力が数時間〜数日で急速に悪化している、または両脚が弱く歩くのがどんどん難しい・立てない（がんの既往がある人は特に注意）',
    },
  },
  {
    id: 'majorTrauma',
    level: 'emergency',
    text: {
      zh: '严重外伤后（高处坠落、交通事故、重物砸伤）出现疼痛，肢体明显变形，或完全不能活动',
      en: 'Pain after major trauma (fall from height, traffic accident, crush injury), an obviously deformed limb, or being unable to move it at all',
      ja: '大きな外傷（高所からの転落、交通事故、重い物の下敷き）の後の痛み、手足の明らかな変形、まったく動かせない',
    },
  },
  {
    id: 'pe',
    level: 'emergency',
    text: {
      zh: '突然呼吸困难、胸痛或咳血，尤其是同时有一侧小腿肿痛',
      en: 'Sudden shortness of breath, chest pain or coughing up blood, especially together with a swollen, painful calf',
      ja: '突然の息苦しさ・胸痛・せきと一緒に血が出る（喀血）（特に片方のふくらはぎの腫れや痛みを伴う場合）',
    },
  },
  {
    id: 'acuteAbdomen',
    level: 'emergency',
    text: {
      zh: '剧烈腹痛伴腹部发硬、呕血、黑便或便血、晕厥',
      en: 'Severe abdominal pain with a hard, rigid belly, vomiting blood, black or bloody stools, or fainting',
      ja: 'お腹が板のように硬くなる激しい腹痛、吐血、黒色便・血便、失神',
    },
  },
  {
    id: 'rhabdo',
    level: 'emergency',
    text: {
      zh: '剧烈或不习惯的运动、挤压伤或高温后，肌肉剧痛、肿胀、明显无力，并出现浓茶色或可乐色尿、尿量减少',
      en: 'Severe muscle pain, swelling or marked weakness after hard or unaccustomed exercise, a crush injury or heat exposure, with tea- or cola-coloured urine or passing little urine',
      ja: '激しい・慣れない運動、圧迫によるけが、暑さの後に、筋肉の激痛・腫れ・強い脱力があり、紅茶やコーラのような色の尿や尿量の減少を伴う',
    },
  },
  // ---------- 全身通用：当天 / 尽快就医 ----------
  {
    id: 'hotJoint',
    level: 'sameDay',
    text: {
      zh: '关节红、肿、发热，或关节剧痛到无法活动（可能是关节感染，需当天就医；伴发热或是人工关节时请去急诊）',
      en: 'A red, hot, swollen joint, or a joint too painful to move (possible joint infection — see a doctor the same day; go to the emergency department if you also have a fever or it is an artificial joint)',
      ja: '関節が赤く腫れて熱をもっている、または痛くて動かせない（関節の感染の可能性があり当日中に受診。発熱を伴う場合や人工関節の場合は救急外来へ）',
    },
  },
  {
    id: 'systemic',
    level: 'urgent',
    text: {
      zh: '发热、寒战、夜间盗汗或不明原因的体重下降（发热同时有剧烈背痛，或有静脉注射药物史时，请当天就医）',
      en: 'Fever, chills, night sweats or unexplained weight loss (if fever comes with severe back pain, or you inject drugs, see a doctor the same day)',
      ja: '発熱、悪寒、寝汗、原因不明の体重減少（発熱と強い背中の痛みがある、または薬物を静脈注射している場合は当日中に受診）',
    },
  },
  {
    id: 'cancerHistory',
    level: 'urgent',
    text: {
      zh: '有癌症病史，且出现新的、持续的疼痛',
      en: 'A history of cancer, with new pain that does not go away',
      ja: 'がんの既往があり、新しい痛みが続いている',
    },
  },
  {
    id: 'nightPain',
    level: 'urgent',
    text: {
      zh: '休息或夜间也持续疼痛，换任何姿势都不缓解，并且越来越重',
      en: 'Constant pain at rest or at night that no position relieves and that keeps getting worse',
      ja: '安静時や夜間も続き、どんな姿勢でも楽にならず、だんだん悪化する痛み',
    },
  },
  {
    id: 'neuroDeficit',
    level: 'urgent',
    text: {
      zh: '手臂或腿逐渐加重（数周内）的麻木、刺痛或无力，手变笨拙或走路不稳',
      en: 'Numbness, pins and needles or weakness in an arm or leg that has been getting worse over weeks, clumsy hands, or unsteady walking',
      ja: '数週間かけて悪化している腕や脚のしびれ・ピリピリ感・脱力、手先が不器用になった、歩行が不安定',
    },
  },
  {
    id: 'immune',
    level: 'urgent',
    text: {
      zh: '免疫力低下（长期服用激素、化疗、HIV、注射毒品）或已知骨质疏松，并出现新的疼痛',
      en: 'A weakened immune system (long-term steroids, chemotherapy, HIV, injecting recreational drugs) or known osteoporosis, with new pain',
      ja: '免疫力の低下（ステロイドの長期使用、化学療法、HIV、違法薬物の静脈注射）または骨粗しょう症があり、新しい痛みが出た',
    },
  },

  // ---------- 区域特有 ----------
  {
    id: 'headInjury',
    level: 'emergency',
    text: {
      zh: '头部受伤后头痛，伴呕吐、嗜睡、意识不清或抽搐；或正在服用抗凝药（如华法林、利伐沙班）的人头部受伤后出现任何头痛',
      en: 'Headache after a head injury with vomiting, drowsiness, confusion or a seizure; or any headache after a head injury in someone taking blood thinners (such as warfarin or rivaroxaban)',
      ja: '頭をぶつけた後の頭痛で、嘔吐・強い眠気・意識の混乱・けいれんを伴う、または抗凝固薬（ワルファリン、リバーロキサバンなど）を飲んでいる人が頭をぶつけた後の頭痛',
    },
  },
  {
    id: 'acuteGlaucoma',
    level: 'emergency',
    text: {
      zh: '一侧眼睛剧痛、发红，同时视力突然模糊、看灯光有彩色光圈，伴恶心或呕吐（可能是急性青光眼）',
      en: 'Sudden severe eye pain with a red eye, blurred vision, coloured halos around lights, nausea or vomiting (possible acute glaucoma)',
      ja: '片方の目の激しい痛みと充血に加え、急に視界がぼやける、光の周りに虹のような輪が見える、吐き気や嘔吐を伴う（急性緑内障発作の可能性）',
    },
  },
  {
    id: 'progressiveHeadache',
    level: 'urgent',
    text: {
      zh: '数周内越来越重的头痛，早上或躺下时加重并伴呕吐，咳嗽用力时加重，或伴性格改变、抽搐',
      en: 'A headache getting steadily worse over weeks, worse in the morning or lying down with vomiting, worse with coughing or straining, or with personality change or seizures',
      ja: '数週間でだんだん悪化する頭痛、朝や横になると悪化し嘔吐を伴う、せきやいきみで悪化する、性格の変化やけいれんを伴う',
    },
  },
  {
    id: 'gca',
    level: 'sameDay',
    text: {
      zh: '50 岁以上新出现的头痛，伴头皮或太阳穴触痛、咀嚼时下颌疼痛或视力变化（需当天就医；突然看不见请立即急诊）',
      en: 'New headache after age 50 with a tender scalp or temple, jaw pain when chewing, or vision changes (see a doctor the same day; sudden loss of vision needs emergency care now)',
      ja: '50歳以上で新たに始まった頭痛に、頭皮やこめかみの圧痛、噛むときのあごの痛み、視力の変化を伴う（当日中に受診。急に見えなくなった場合はすぐ救急へ）',
    },
  },
  {
    id: 'neckTrauma',
    level: 'emergency',
    text: {
      zh: '摔倒或事故后颈痛，同时手臂麻木无力，或年龄 65 岁以上，或头部受到了较大撞击',
      en: 'Neck pain after a fall or accident together with arm numbness or weakness, or in someone aged 65 or over, or after a significant blow to the head',
      ja: '転倒や事故の後の首の痛みで、腕のしびれや脱力がある、65歳以上である、または頭を強く打った',
    },
  },
  {
    id: 'neckArtery',
    level: 'emergency',
    text: {
      zh: '突然发生的剧烈颈痛或头痛，伴眩晕、看东西重影、说话或吞咽困难、一侧眼睑下垂，或一侧面部/肢体异常',
      en: 'Sudden severe neck pain or headache with dizziness, double vision, trouble speaking or swallowing, a drooping eyelid, or problems in one side of the face or body',
      ja: '突然の激しい首の痛みや頭痛に、めまい、物が二重に見える、話しにくい・飲み込みにくい、片側のまぶたが下がる、片側の顔や手足の異常を伴う',
    },
  },
  {
    id: 'neckInfection',
    level: 'emergency',
    text: {
      zh: '颈部前侧肿痛并发热，伴吞咽困难、流口水、声音含糊或呼吸费力',
      en: 'Painful swelling at the front of the neck with fever, plus trouble swallowing, drooling, a muffled voice or difficulty breathing',
      ja: '首の前の痛みと腫れに発熱を伴い、飲み込みにくい、よだれが出る、声がこもる、または息がしにくい',
    },
  },
  {
    id: 'cardiacExertion',
    level: 'emergency',
    text: {
      zh: '肩、手臂、颈部、下颌、上背或上腹部的疼痛在活动/用力时出现、休息后减轻，或伴气短、出汗',
      en: 'Shoulder, arm, neck, jaw, upper back or upper belly pain that comes on with exertion and eases with rest, or comes with breathlessness or sweating',
      ja: '肩・腕・首・あご・背中上部・みぞおちの痛みが体を動かすと起こり休むと軽くなる、または息切れや発汗を伴う',
    },
  },
  {
    id: 'aorta',
    level: 'emergency',
    text: {
      zh: '突然发生的剧烈撕裂样或刀割样疼痛，位于胸部、背部或腹部，可向背后或腰部移动，或伴晕厥；尤其是 50 岁以上、有高血压、已知主动脉瘤或主动脉疾病家族史者',
      en: 'Sudden, severe tearing or knife-like pain in the chest, back or abdomen, possibly moving to the back or loin, or with fainting — especially if over 50, with high blood pressure, a known aortic aneurysm, or a family history of aortic disease',
      ja: '胸・背中・お腹の突然の引き裂かれるような、または刃物で刺されるような激痛（背中や腰へ移動する、失神を伴うことも）。特に50歳以上、高血圧、大動脈瘤があると言われている、大動脈の病気の家族歴がある人',
    },
  },
  {
    id: 'shoulderInjury',
    level: 'urgent',
    text: {
      zh: '摔倒或受伤后手臂完全抬不起来，或肩部外形明显异常',
      en: 'After a fall or injury, you cannot lift the arm at all, or the shoulder looks deformed',
      ja: '転倒やけがの後、腕がまったく上がらない、または肩の形が明らかにおかしい',
    },
  },
  {
    id: 'bicepsRupture',
    level: 'urgent',
    text: {
      zh: '肩前或肘前突然“啪”一声剧痛，随后上臂出现鼓包或凹陷、淤青',
      en: 'A sudden "pop" with sharp pain at the front of the shoulder or elbow, followed by a bulge or dent in the upper arm and bruising',
      ja: '肩の前やひじの前で突然「ブチッ」と激痛が走り、その後上腕にこぶやへこみ、あざが出た',
    },
  },
  {
    id: 'scaphoid',
    level: 'urgent',
    text: {
      zh: '摔倒手撑地后，拇指根部的手腕处（“鼻烟窝”）压痛或肿胀（可能是手舟骨骨折，即使能活动也需要拍片）',
      en: 'After falling on an outstretched hand, tenderness or swelling at the base of the thumb on the wrist (possible scaphoid fracture — needs an X-ray even if you can move it)',
      ja: '手をついて転んだ後、手首の親指の付け根（嗅ぎたばこ窩）の圧痛や腫れ（舟状骨骨折の可能性。動かせてもレントゲンが必要）',
    },
  },
  {
    id: 'handInfection',
    level: 'emergency',
    text: {
      zh: '手指或手掌红肿、发热、剧痛，手指半弯着、伸直就剧痛，或被人/动物咬伤后',
      en: 'A red, hot, very painful, swollen finger or palm, a finger held bent that hurts to straighten, or any human or animal bite',
      ja: '指や手のひらの赤み・熱感・激痛・腫れ、指が曲がったまま伸ばすと激痛、または人や動物にかまれた後',
    },
  },
  {
    id: 'gallbladder',
    level: 'sameDay',
    text: {
      zh: '右上腹或右肩胛骨处剧痛（常在油腻饮食后出现）持续数小时，或伴发热、皮肤/眼白发黄（发热伴寒战、黄疸或精神差时请去急诊）',
      en: 'Severe pain in the upper right belly or right shoulder blade (often after fatty meals) lasting hours, or with fever or yellowing of the skin or eyes (go to the emergency department if there is fever with shivering, jaundice or you feel very unwell)',
      ja: '右上腹部や右肩甲骨の激しい痛み（脂っこい食事の後に起こりやすい）が数時間続く、または発熱・皮膚や白目の黄ばみを伴う（悪寒を伴う発熱、黄疸、ぐったりしている場合は救急へ）',
    },
  },
  {
    id: 'kidney',
    level: 'sameDay',
    text: {
      zh: '腰侧（肋骨下方）痛伴发热、尿痛、尿中带血，或阵发性剧烈绞痛（发热伴寒战或精神差时请去急诊）',
      en: 'Flank pain (below the ribs at the side of the back) with fever, painful urination, blood in the urine, or waves of severe cramping pain (go to the emergency department if there is fever with shivering or you feel very unwell)',
      ja: 'わき腹〜腰の横（肋骨の下）の痛みに、発熱・排尿痛・血尿を伴う、または波のように来る激痛（悪寒を伴う発熱、ぐったりしている場合は救急へ）',
    },
  },
  {
    id: 'shingles',
    level: 'urgent',
    text: {
      zh: '身体一侧呈带状分布的烧灼痛或刺痛，随后出现成簇水疱（带状疱疹：出疹后 72 小时内开始抗病毒药效果最好；长在额头、眼周或鼻尖时请当天就医）',
      en: 'Burning or stabbing pain in a band on one side of the body, followed by a blistering rash (shingles — antiviral treatment works best if started within 72 hours of the rash; if it is on the forehead, around the eye or the tip of the nose, see a doctor the same day)',
      ja: '体の片側に帯状に広がる焼けるような痛み・刺す痛みの後に、水ぶくれの発疹が出る（帯状疱疹：発疹から72時間以内に抗ウイルス薬を始めると効果的。額・目のまわり・鼻先に出た場合は当日中に受診）',
    },
  },
  {
    id: 'fragility',
    level: 'urgent',
    text: {
      zh: '65 岁以上、骨质疏松或长期服用激素者，在轻微用力、咳嗽或轻微摔倒后突然出现剧烈背痛',
      en: 'Sudden severe back pain after a minor strain, cough or small fall in someone over 65, or with osteoporosis or long-term steroid use',
      ja: '65歳以上、骨粗しょう症、ステロイド長期使用の人が、軽い動作・せき・軽い転倒の後に突然起こる激しい背中の痛み',
    },
  },
  {
    id: 'pregnancy',
    level: 'emergency',
    text: {
      zh: '怀孕或可能怀孕（月经推迟）时出现腹痛、阴道出血，或肩尖痛伴头晕、晕厥；或怀孕期间胎动明显减少',
      en: 'Abdominal pain, vaginal bleeding, or shoulder-tip pain with dizziness or fainting when you are or might be pregnant (late period); or the baby moving much less during pregnancy',
      ja: '妊娠中または妊娠の可能性（生理の遅れ）があるときの腹痛・性器出血、または肩先の痛みとめまい・失神。または妊娠中に胎動が明らかに減った',
    },
  },
  {
    id: 'preeclampsia',
    level: 'emergency',
    text: {
      zh: '怀孕 20 周后或产后出现剧烈头痛、视物模糊或眼前闪光、上腹或右上腹痛，或脸和手突然肿胀',
      en: 'From 20 weeks of pregnancy or after giving birth: severe headache, blurred vision or flashing lights, upper (right) abdominal pain, or sudden swelling of the face and hands',
      ja: '妊娠20週以降または産後の激しい頭痛、かすみ目・光がちらつく、みぞおち〜右上腹部の痛み、顔や手の急なむくみ',
    },
  },
  {
    id: 'appendicitis',
    level: 'emergency',
    text: {
      zh: '腹痛从肚脐周围开始并转移到右下腹，伴发热、食欲差或呕吐',
      en: 'Abdominal pain that starts around the belly button and moves to the lower right, with fever, loss of appetite or vomiting',
      ja: 'へその周りから始まり右下腹部へ移る腹痛で、発熱・食欲不振・嘔吐を伴う',
    },
  },
  {
    id: 'hernia',
    level: 'emergency',
    text: {
      zh: '腹股沟出现疼痛的肿块且推不回去，或伴呕吐',
      en: 'A painful lump in the groin that cannot be pushed back in, or that comes with vomiting',
      ja: '足の付け根に痛いふくらみがあり押しても戻らない、または嘔吐を伴う',
    },
  },
  {
    id: 'testicular',
    level: 'emergency',
    text: {
      zh: '突然发生的睾丸/阴囊剧痛或肿胀（男孩和青少年可能只说下腹痛并恶心呕吐，请检查阴囊）；睾丸扭转需在约 6 小时内处理',
      en: 'Sudden severe pain or swelling in a testicle or the scrotum (boys and teenagers may only complain of lower tummy pain with nausea or vomiting — check the scrotum). Torsion must be treated within about 6 hours',
      ja: '突然の精巣・陰のうの激痛や腫れ（男の子や10代は下腹部の痛みと吐き気しか訴えないことがあるので陰のうを確認）。精巣捻転は約6時間以内の処置が必要',
    },
  },
  {
    id: 'hipFracture',
    level: 'emergency',
    text: {
      zh: '老年人摔倒后髋部、臀部、大腿或腹股沟疼痛，无法站立或行走（即使还能走，但负重时疼痛，也应当天拍片）',
      en: 'An older person with hip, buttock, thigh or groin pain after a fall who cannot stand or walk (even if they can still walk but it hurts to bear weight, get an X-ray the same day)',
      ja: '高齢者が転倒後に股関節・お尻・太もも・足の付け根が痛み、立つことや歩くことができない（歩けても体重をかけると痛む場合は当日中にレントゲンを）',
    },
  },
  {
    id: 'childLimp',
    level: 'sameDay',
    text: {
      zh: '儿童或青少年跛行，或不明原因的髋、大腿、膝部疼痛（需当天就医；青少年髋部问题有时只表现为膝痛）',
      en: 'A child or teenager who is limping, or has unexplained hip, thigh or knee pain (see a doctor the same day; hip problems in teenagers sometimes show up only as knee pain)',
      ja: '子ども・10代が足を引きずる、または原因不明の股関節・太もも・ひざの痛みがある（当日中に受診。10代の股関節の病気はひざの痛みとしてだけ現れることがある）',
    },
  },
  {
    id: 'childFeverLimp',
    level: 'emergency',
    text: {
      zh: '儿童发热并跛行、拒绝走路或不让人碰某个关节',
      en: 'A child with fever who is limping, refuses to walk, or will not let a joint be touched',
      ja: '発熱があり、足を引きずる・歩こうとしない・関節を触らせない子ども',
    },
  },
  {
    id: 'dvt',
    level: 'sameDay',
    text: {
      zh: '一侧小腿（或整条腿）肿胀、发热、发红或压痛，尤其在长途旅行、手术、卧床、怀孕、服用避孕药后，或有癌症、既往血栓史者',
      en: 'One calf (or whole leg) swollen, warm, red or tender, especially after long travel, surgery, bed rest, pregnancy or taking the contraceptive pill, or with cancer or a previous clot',
      ja: '片方のふくらはぎ（または脚全体）の腫れ・熱感・赤み・圧痛（特に長時間の移動、手術、寝たきり、妊娠、低用量ピル（経口避妊薬）の服用の後、またはがんや血栓の既往がある場合）',
    },
  },
  {
    id: 'compartment',
    level: 'emergency',
    text: {
      zh: '受伤、骨折、打石膏/包扎或剧烈运动后，小腿或前臂越来越紧、越来越硬，剧痛且与伤情不相称，活动或轻轻扳动脚趾/手指时剧痛加重（不必等到出现麻木）',
      en: 'After an injury, fracture, cast/bandage or intense exercise, the lower leg or forearm becomes increasingly tight, hard and severely painful — more than the injury seems to explain — and moving or gently stretching the toes/fingers makes it much worse (do not wait for numbness)',
      ja: 'けが・骨折・ギプスや包帯の固定・激しい運動の後、すねやふくらはぎ・前腕がどんどん張って硬くなり、けがの程度に見合わない激痛があり、足や手の指を動かす・軽く伸ばすと強く痛む（しびれが出るまで待たない）',
    },
  },
  {
    id: 'coldLimb',
    level: 'emergency',
    text: {
      zh: '手臂或腿突然变得冰冷、苍白、麻木，伴剧痛',
      en: 'An arm or leg that suddenly becomes cold, pale and numb, with severe pain',
      ja: '腕や脚が突然冷たく青白くなり、しびれと激痛を伴う',
    },
  },
  {
    id: 'kneeInjury',
    level: 'urgent',
    text: {
      zh: '受伤后膝盖迅速肿起、卡住（伸不直）、打软腿，或无法负重行走',
      en: 'After an injury the knee swells quickly, locks (cannot straighten), gives way, or you cannot bear weight on it',
      ja: 'けがの後、ひざがすぐに腫れた、引っかかって伸ばせない、ガクッと崩れる、体重をかけられない',
    },
  },
  {
    id: 'ankleInjury',
    level: 'urgent',
    text: {
      zh: '扭伤后无法走 4 步，或踝骨/足部骨头上有明显压痛（可能骨折，需拍片）',
      en: 'After a twist you cannot take 4 steps, or the ankle or foot bones are tender to press (possible fracture — needs an X-ray)',
      ja: 'ひねった後に4歩歩けない、またはくるぶしや足の骨を押すと強く痛む（骨折の可能性：レントゲンが必要）',
    },
  },
  {
    id: 'achillesRupture',
    level: 'urgent',
    text: {
      zh: '脚跟后方突然“啪”一声或像被踢了一下，之后无法踮脚（请当天或次日就医，期间尽量不负重）',
      en: 'A sudden "pop" or feeling of being kicked at the back of the heel, then being unable to stand on tiptoe (see a doctor the same or next day and keep weight off it meanwhile)',
      ja: 'かかとの後ろで突然「バチッ」と音がした、または蹴られたような感覚があり、その後つま先立ちができない（当日か翌日に受診し、それまでできるだけ体重をかけない）',
    },
  },
  {
    id: 'stressFracture',
    level: 'urgent',
    text: {
      zh: '骨头上一个点的明显压痛，跑跳时加重，休息时也痛（可能是疲劳性骨折）',
      en: 'Sharp tenderness on one spot of the bone that worsens with running or jumping and also hurts at rest (possible stress fracture)',
      ja: '骨の一点を押すと強く痛み、走ったり跳んだりで悪化し、安静時も痛む（疲労骨折の可能性）',
    },
  },
  {
    id: 'diabeticFoot',
    level: 'sameDay',
    text: {
      zh: '糖尿病患者足部疼痛并伴有伤口、发红、肿胀或发热（伴发烧或精神差时请去急诊）',
      en: 'Foot pain in someone with diabetes, together with a wound, redness, swelling or warmth (go to the emergency department if there is also fever or you feel very unwell)',
      ja: '糖尿病のある人の足の痛みで、傷・赤み・腫れ・熱感を伴う（発熱がある、ぐったりしている場合は救急へ）',
    },
  },
];

export const GLOBAL_RED_FLAGS = [
  'chestPain',
  'strokeSigns',
  'thunderclap',
  'caudaEquina',
  'rapidWeakness',
  'majorTrauma',
  'pe',
  'acuteAbdomen',
  'rhabdo',
  'hotJoint',
  'systemic',
  'cancerHistory',
  'nightPain',
  'neuroDeficit',
  'immune',
];

export const RED_FLAG_MAP = Object.fromEntries(RED_FLAGS.map(f => [f.id, f]));
