// 危险信号（red flags）。
// emergency = 立即拨打急救电话 / 去急诊；urgent = 尽快（当天到数天内）就医。
// GLOBAL_RED_FLAGS 无论点哪个部位都会显示；区域特有的信号在 regions.ts 里按 id 引用。
import type { RedFlag } from './types';

export const RED_FLAGS: RedFlag[] = [
  // ---------- 全身通用：立即急救 ----------
  {
    id: 'chestPain',
    level: 'emergency',
    text: {
      zh: '胸口压迫感、紧缩感或剧痛，尤其伴有气短、出冷汗、恶心，或疼痛放射到手臂、下颌、背部',
      en: 'Chest pressure, tightness or severe chest pain, especially with shortness of breath, cold sweat, nausea, or pain spreading to the arm, jaw or back',
      ja: '胸の圧迫感・締めつけ感・激しい痛み（特に息切れ、冷や汗、吐き気を伴う、または腕・あご・背中に広がる場合）',
    },
  },
  {
    id: 'strokeSigns',
    level: 'emergency',
    text: {
      zh: '突然出现一侧脸部、手臂或腿无力或麻木，口角歪斜，说话含糊，视力丧失或意识混乱',
      en: 'Sudden weakness or numbness of the face, arm or leg on one side, facial droop, slurred speech, loss of vision, or confusion',
      ja: '突然の片側の顔・腕・脚の脱力やしびれ、顔のゆがみ、ろれつが回らない、視力の喪失、意識の混乱',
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
      zh: '新出现的排尿困难、尿失禁或大便失禁，或会阴/肛门周围/大腿内侧麻木',
      en: 'New difficulty passing urine, loss of bladder or bowel control, or numbness around the genitals, anus or inner thighs',
      ja: '新たに出現した排尿困難・尿失禁・便失禁、または陰部・肛門周囲・太ももの内側のしびれ',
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
      ja: '突然の息苦しさ・胸痛・喀血（特に片方のふくらはぎの腫れや痛みを伴う場合）',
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
  // ---------- 全身通用：尽快就医 ----------
  {
    id: 'systemic',
    level: 'urgent',
    text: {
      zh: '发热、寒战、夜间盗汗或不明原因的体重下降',
      en: 'Fever, chills, night sweats or unexplained weight loss',
      ja: '発熱、悪寒、寝汗、原因不明の体重減少',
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
      zh: '手臂或腿逐渐加重的麻木、刺痛或无力，手变笨拙或走路不稳',
      en: 'Numbness, pins and needles or weakness in an arm or leg that is getting worse, clumsy hands, or unsteady walking',
      ja: '腕や脚のしびれ・ピリピリ感・脱力が悪化している、手先が不器用になった、歩行が不安定',
    },
  },
  {
    id: 'hotJoint',
    level: 'urgent',
    text: {
      zh: '关节红、肿、发热，尤其伴有发烧',
      en: 'A red, hot, swollen joint, especially with fever',
      ja: '関節が赤く腫れて熱をもっている（特に発熱を伴う場合）',
    },
  },
  {
    id: 'immune',
    level: 'urgent',
    text: {
      zh: '免疫力低下（长期服用激素、化疗、HIV、注射毒品）或已知骨质疏松，并出现新的疼痛',
      en: 'A weakened immune system (long-term steroids, chemotherapy, HIV, injecting drugs) or known osteoporosis, with new pain',
      ja: '免疫力の低下（ステロイドの長期使用、化学療法、HIV、薬物注射）または骨粗しょう症があり、新しい痛みが出た',
    },
  },

  // ---------- 区域特有 ----------
  {
    id: 'headInjury',
    level: 'emergency',
    text: {
      zh: '头部受伤后头痛，伴呕吐、嗜睡、意识不清或抽搐',
      en: 'Headache after a head injury, with vomiting, drowsiness, confusion or a seizure',
      ja: '頭をぶつけた後の頭痛で、嘔吐・強い眠気・意識の混乱・けいれんを伴う',
    },
  },
  {
    id: 'gca',
    level: 'urgent',
    text: {
      zh: '50 岁以上新出现的头痛，伴头皮触痛、咀嚼时下颌疼痛或视力变化（需当天就医）',
      en: 'New headache after age 50 with a tender scalp, jaw pain when chewing, or vision changes (see a doctor the same day)',
      ja: '50歳以上で新たに始まった頭痛に、頭皮の圧痛、噛むときのあごの痛み、視力の変化を伴う（当日中に受診）',
    },
  },
  {
    id: 'neckTrauma',
    level: 'emergency',
    text: {
      zh: '摔倒或事故后颈痛；或颈痛伴头晕、复视、吞咽或说话困难',
      en: 'Neck pain after a fall or accident; or neck pain with dizziness, double vision, or trouble swallowing or speaking',
      ja: '転倒や事故の後の首の痛み、またはめまい・物が二重に見える・飲み込みや会話の困難を伴う首の痛み',
    },
  },
  {
    id: 'cardiacExertion',
    level: 'emergency',
    text: {
      zh: '肩、手臂、颈部、下颌或上背痛在活动/用力时出现、休息后减轻，或伴气短、出汗',
      en: 'Shoulder, arm, neck, jaw or upper back pain that comes on with exertion and eases with rest, or comes with breathlessness or sweating',
      ja: '肩・腕・首・あご・背中上部の痛みが体を動かすと起こり休むと軽くなる、または息切れや発汗を伴う',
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
    id: 'gallbladder',
    level: 'urgent',
    text: {
      zh: '右上腹或右肩胛骨处疼痛，常在油腻饮食后出现，或伴发热、皮肤/眼白发黄',
      en: 'Pain in the upper right belly or right shoulder blade, often after fatty meals, or with fever or yellowing of the skin or eyes',
      ja: '右上腹部や右肩甲骨の痛み（脂っこい食事の後に起こりやすい）、または発熱・皮膚や白目の黄ばみを伴う',
    },
  },
  {
    id: 'kidney',
    level: 'urgent',
    text: {
      zh: '腰侧（肋骨下方）痛伴发热、尿痛、尿中带血，或阵发性绞痛',
      en: 'Flank pain (below the ribs at the side of the back) with fever, painful urination, blood in the urine, or waves of severe cramping pain',
      ja: 'わき腹〜腰の横（肋骨の下）の痛みに、発熱・排尿痛・血尿を伴う、または波のように来る激痛',
    },
  },
  {
    id: 'shingles',
    level: 'urgent',
    text: {
      zh: '身体一侧呈带状分布的烧灼痛或刺痛，随后出现成簇水疱（带状疱疹，早用药效果好）',
      en: 'Burning or stabbing pain in a band on one side of the body, followed by a blistering rash (shingles — early treatment works best)',
      ja: '体の片側に帯状に広がる焼けるような痛み・刺す痛みの後に、水ぶくれの発疹が出る（帯状疱疹：早期治療が重要）',
    },
  },
  {
    id: 'pregnancy',
    level: 'emergency',
    text: {
      zh: '怀孕期间出现腹痛或阴道出血',
      en: 'Abdominal pain or vaginal bleeding during pregnancy',
      ja: '妊娠中の腹痛または性器出血',
    },
  },
  {
    id: 'aorta',
    level: 'emergency',
    text: {
      zh: '突然发生的剧烈腹痛或腰背痛，呈撕裂样，尤其是 50 岁以上或有高血压者',
      en: 'Sudden, severe, tearing abdominal or back pain, especially if over 50 or with high blood pressure',
      ja: '突然の引き裂かれるような激しい腹痛・背部痛（特に50歳以上や高血圧のある人）',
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
      zh: '突然发生的睾丸剧痛或肿胀',
      en: 'Sudden severe pain or swelling in a testicle',
      ja: '突然の精巣（睾丸）の激痛や腫れ',
    },
  },
  {
    id: 'hipFracture',
    level: 'emergency',
    text: {
      zh: '老年人摔倒后髋部或腹股沟疼痛，无法站立或行走',
      en: 'An older person with hip or groin pain after a fall who cannot stand or walk',
      ja: '高齢者が転倒後に股関節や足の付け根が痛み、立つことや歩くことができない',
    },
  },
  {
    id: 'childLimp',
    level: 'urgent',
    text: {
      zh: '儿童或青少年出现跛行，伴髋部、大腿或膝部疼痛',
      en: 'A child or teenager who is limping with hip, thigh or knee pain',
      ja: '子ども・10代が足を引きずり、股関節・太もも・ひざに痛みがある',
    },
  },
  {
    id: 'dvt',
    level: 'urgent',
    text: {
      zh: '一侧小腿（或整条腿）肿胀、发热、发红或压痛，尤其在长途旅行、手术、卧床、怀孕或服用避孕药后（需当天就医）',
      en: 'One calf (or whole leg) swollen, warm, red or tender, especially after long travel, surgery, bed rest, pregnancy or taking the pill (see a doctor the same day)',
      ja: '片方のふくらはぎ（または脚全体）の腫れ・熱感・赤み・圧痛（特に長時間の移動、手術、寝たきり、妊娠、ピル服用の後）（当日中に受診）',
    },
  },
  {
    id: 'compartment',
    level: 'emergency',
    text: {
      zh: '受伤或剧烈运动后小腿剧痛、发紧发硬，持续加重，伴麻木',
      en: 'Severe, tight, hard lower-leg pain after an injury or intense exercise that keeps getting worse, with numbness',
      ja: 'けがや激しい運動の後、すねやふくらはぎがパンパンに張って激しく痛み、どんどん悪化し、しびれを伴う',
    },
  },
  {
    id: 'coldLimb',
    level: 'emergency',
    text: {
      zh: '肢体突然变得冰冷、苍白、麻木，伴剧痛',
      en: 'A limb that suddenly becomes cold, pale and numb, with severe pain',
      ja: '手足が突然冷たく青白くなり、しびれと激痛を伴う',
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
      zh: '脚跟后方突然“啪”一声或像被踢了一下，之后无法踮脚',
      en: 'A sudden "pop" or feeling of being kicked at the back of the heel, then being unable to stand on tiptoe',
      ja: 'かかとの後ろで突然「バチッ」と音がした、または蹴られたような感覚があり、その後つま先立ちができない',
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
    level: 'urgent',
    text: {
      zh: '糖尿病患者足部疼痛并伴有伤口、发红、肿胀或发热',
      en: 'Foot pain in someone with diabetes, together with a wound, redness, swelling or warmth',
      ja: '糖尿病のある人の足の痛みで、傷・赤み・腫れ・熱感を伴う',
    },
  },
];

export const GLOBAL_RED_FLAGS = [
  'chestPain',
  'strokeSigns',
  'thunderclap',
  'caudaEquina',
  'majorTrauma',
  'pe',
  'acuteAbdomen',
  'systemic',
  'cancerHistory',
  'nightPain',
  'neuroDeficit',
  'hotJoint',
  'immune',
];

export const RED_FLAG_MAP = Object.fromEntries(RED_FLAGS.map(f => [f.id, f]));
