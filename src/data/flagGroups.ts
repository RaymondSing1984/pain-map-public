// 危险信号的分类与一行短标题（只用于界面浏览）。
// 完整描述仍以 redFlags.ts 为准：短标题旁有“详情”可展开原文，结果页与 AI 提示词也使用原文。
// 每个危险信号必须恰好属于一个分类、并有短标题（由 tests/data.test.ts 校验）。
import type { L } from './types';

export type FlagGroupId = 'trauma' | 'heart' | 'neuro' | 'infection' | 'abdomen' | 'pregnancy' | 'children' | 'history';

export interface FlagGroup {
  id: FlagGroupId;
  title: L;
  flags: string[];
}

export const FLAG_GROUPS: FlagGroup[] = [
  {
    id: 'heart',
    title: { zh: '胸痛、呼吸与血管', en: 'Chest pain, breathing and blood vessels', ja: '胸痛・呼吸・血管' },
    flags: ['chestPain', 'pe', 'heartAttackSigns', 'cardiacExertion', 'aorta', 'coldLimb', 'dvt'],
  },
  {
    id: 'neuro',
    title: { zh: '头痛、神经与视力', en: 'Headache, nerves and vision', ja: '頭痛・神経・視力' },
    flags: ['strokeSigns', 'thunderclap', 'neckArtery', 'caudaEquina', 'rapidWeakness', 'acuteGlaucoma', 'progressiveHeadache', 'gca', 'neuroDeficit'],
  },
  {
    id: 'trauma',
    title: { zh: '受伤、摔倒或剧烈运动后', en: 'After an injury, fall or hard exercise', ja: 'けが・転倒・激しい運動の後' },
    flags: [
      'headInjury',
      'headInjuryBloodThinner',
      'majorTrauma',
      'neckTrauma',
      'shoulderInjury',
      'hipFracture',
      'compartment',
      'rhabdo',
      'hipFractureWalk',
      'kneeInjury',
      'ankleInjury',
      'achillesRupture',
      'handBite',
      'shoulderWeakAfterInjury',
      'bicepsRupture',
      'scaphoid',
      'stressFracture',
      'fragility',
    ],
  },
  {
    id: 'infection',
    title: { zh: '发热、红肿与感染', en: 'Fever, redness and infection', ja: '発熱・赤み・感染' },
    flags: ['feverStiffNeck', 'softTissueInfection', 'neckInfection', 'handInfection', 'hotJoint', 'spinalInfection', 'shinglesEye', 'diabeticFoot', 'shingles'],
  },
  {
    id: 'abdomen',
    title: { zh: '腹部、泌尿与生殖器', en: 'Belly, urinary and genitals', ja: 'お腹・泌尿器・生殖器' },
    flags: ['acuteAbdomen', 'appendicitis', 'hernia', 'testicular', 'ovarianTorsion', 'gallbladder', 'kidney'],
  },
  {
    id: 'pregnancy',
    title: { zh: '怀孕或产后', en: 'Pregnancy or after giving birth', ja: '妊娠中・産後' },
    flags: ['pregnancy', 'preeclampsia'],
  },
  {
    id: 'children',
    title: { zh: '儿童与青少年', en: 'Children and teenagers', ja: '子ども・10代' },
    flags: ['childFeverLimp', 'childLimp'],
  },
  {
    id: 'history',
    title: { zh: '全身症状与病史', en: 'Whole-body symptoms and medical history', ja: '全身の症状・既往歴' },
    flags: ['spinalMets', 'systemic', 'cancerHistory', 'nightPain', 'immune'],
  },
];

export const FLAG_SHORT: Record<string, L> = {
  // 胸痛、呼吸与血管
  chestPain: {
    zh: '胸口压迫、紧缩或疼痛，或休息也不缓解的胸部/上腹不适',
    en: 'Chest pressure, tightness or pain, or chest/upper-belly discomfort that does not settle with rest',
    ja: '胸の圧迫感・締めつけ・痛み、または安静にしても治まらない胸やみぞおちの不快感',
  },
  pe: {
    zh: '突然呼吸困难、胸痛或咳血',
    en: 'Sudden shortness of breath, chest pain or coughing up blood',
    ja: '突然の息苦しさ・胸痛・喀血',
  },
  heartAttackSigns: {
    zh: '肩、臂、颈、下颌、上背或上腹痛伴出汗、气短，或休息后不缓解',
    en: 'Shoulder, arm, neck, jaw, upper back or upper belly pain with sweating or breathlessness, or not stopping with rest',
    ja: '汗や息切れを伴う、または休んでも治まらない肩・腕・首・あご・背中上部・みぞおちの痛み',
  },
  cardiacExertion: {
    zh: '反复在活动时出现、休息几分钟后缓解的肩、臂、颈、下颌、上背或上腹痛',
    en: 'Shoulder, arm, neck, jaw, upper back or upper belly pain that keeps coming on with exertion and stops with rest',
    ja: '体を動かすと繰り返し起こり、数分休むと治まる肩・腕・首・あご・背中上部・みぞおちの痛み',
  },
  aorta: {
    zh: '突然发生的撕裂样或刀割样胸、背、腹部剧痛',
    en: 'Sudden tearing or knife-like pain in the chest, back or belly',
    ja: '胸・背中・お腹の突然の引き裂かれるような激痛',
  },
  coldLimb: {
    zh: '手臂或腿突然冰冷、苍白、麻木，伴剧痛',
    en: 'An arm or leg suddenly cold, pale and numb, with severe pain',
    ja: '腕や脚が突然冷たく青白くなり、しびれと激痛',
  },
  dvt: {
    zh: '一侧小腿或整条腿肿胀、发热、发红或压痛',
    en: 'One calf or leg swollen, warm, red or tender',
    ja: '片方のふくらはぎや脚の腫れ・熱感・赤み・圧痛',
  },
  // 头痛、神经与视力
  strokeSigns: {
    zh: '突然一侧无力或麻木、口角歪斜、说话含糊、视力丧失或严重眩晕',
    en: 'Sudden one-sided weakness or numbness, facial droop, slurred speech, vision loss or severe dizziness',
    ja: '突然の片側の脱力やしびれ、顔のゆがみ、ろれつが回らない、視力の消失、強いめまい',
  },
  thunderclap: {
    zh: '突然发生、几分钟内达到最痛的剧烈头痛（不要等待）',
    en: 'A sudden severe headache reaching its peak within minutes — do not wait',
    ja: '数分以内にピークに達する突然の激しい頭痛（待たずに対応）',
  },
  neckArtery: {
    zh: '突发剧烈颈痛或头痛，伴眩晕、重影、说话或吞咽困难',
    en: 'Sudden severe neck pain or headache with dizziness, double vision, or trouble speaking or swallowing',
    ja: '突然の激しい首の痛みや頭痛に、めまい・物が二重に見える・話しにくい・飲み込みにくい',
  },
  caudaEquina: {
    zh: '新出现的排尿排便异常、会阴或大腿内侧麻木，或双腿疼痛无力',
    en: 'New bladder or bowel problems, numbness around the genitals or inner thighs, or pain or weakness in both legs',
    ja: '新たな排尿・排便の異常、陰部や太もも内側のしびれ、両脚の痛みや脱力',
  },
  rapidWeakness: {
    zh: '手臂或腿的无力在数小时到几天内迅速加重，或站不起来',
    en: 'Arm or leg weakness getting rapidly worse over hours to days, or being unable to stand',
    ja: '腕や脚の脱力が数時間〜数日で急速に悪化する、または立てない',
  },
  acuteGlaucoma: {
    zh: '一侧眼睛剧痛发红，视力模糊、看灯有彩色光圈',
    en: 'Severe pain and redness in one eye with blurred vision or coloured halos',
    ja: '片目の激しい痛みと充血、かすみ目、光の周りの虹の輪',
  },
  progressiveHeadache: {
    zh: '数周内越来越重的头痛（早上或躺下加重、伴呕吐等）',
    en: 'A headache getting steadily worse over weeks (worse in the morning or lying down, with vomiting, etc.)',
    ja: '数週間でだんだん悪化する頭痛（朝や横になると悪化、嘔吐を伴うなど）',
  },
  gca: {
    zh: '50 岁以上新出现的头痛，伴太阳穴触痛、咀嚼时下颌痛或视力变化',
    en: 'New headache after 50 with a tender temple, jaw pain on chewing or vision changes',
    ja: '50歳以上の新しい頭痛に、こめかみの圧痛・噛むときのあごの痛み・視力の変化',
  },
  neuroDeficit: {
    zh: '数周内逐渐加重的手脚麻木、无力、手笨拙或走路不稳',
    en: 'Numbness, weakness, clumsy hands or unsteady walking getting worse over weeks',
    ja: '数週間で悪化する手足のしびれ・脱力・手先の不器用さ・歩行の不安定',
  },
  // 受伤、摔倒或剧烈运动后
  headInjury: {
    zh: '头部受伤后呕吐、嗜睡、意识或记忆异常、抽搐或持续头痛',
    en: 'After a head injury: vomiting, drowsiness, confusion, memory loss, a seizure or persistent headache',
    ja: '頭のけがの後の嘔吐・強い眠気・意識や記憶の異常・けいれん・続く頭痛',
  },
  headInjuryBloodThinner: {
    zh: '正在服用抗凝药或抗血小板药时头部受伤（即使没有不适）',
    en: 'A head injury while taking a blood thinner or antiplatelet drug (even with no symptoms)',
    ja: '抗凝固薬・抗血小板薬の服用中に頭をぶつけた（症状がなくても）',
  },
  majorTrauma: {
    zh: '严重外伤后疼痛、肢体明显变形或完全不能活动',
    en: 'Pain after major trauma, a deformed limb, or being unable to move it at all',
    ja: '大きな外傷の後の痛み、手足の変形、まったく動かせない',
  },
  neckTrauma: {
    zh: '摔倒或事故后颈痛，伴手臂麻木无力、65 岁以上或头部受到较大撞击',
    en: 'Neck pain after a fall or accident with arm numbness or weakness, age 65+, or a significant blow to the head',
    ja: '転倒・事故後の首の痛みで、腕のしびれや脱力、65歳以上、または頭を強く打った',
  },
  shoulderInjury: {
    zh: '受伤后肩部外形明显异常，或完全不能活动',
    en: 'After an injury the shoulder looks deformed or cannot move at all',
    ja: 'けがの後に肩の形が明らかにおかしい、またはまったく動かせない',
  },
  hipFracture: {
    zh: '老年人摔倒后髋部、大腿或腹股沟疼痛，不能站立或行走',
    en: 'An older person with hip, thigh or groin pain after a fall who cannot stand or walk',
    ja: '高齢者が転倒後に股関節・太もも・足の付け根が痛み、立てない・歩けない',
  },
  compartment: {
    zh: '受伤、打石膏或剧烈运动后，小腿或前臂越来越紧、越来越硬、剧痛',
    en: 'After an injury, cast or hard exercise, the lower leg or forearm gets tighter, harder and very painful',
    ja: 'けが・ギプス・激しい運動の後、すねや前腕がどんどん張って硬くなり激痛',
  },
  rhabdo: {
    zh: '剧烈运动、高温或挤压伤后，严重肌肉痛或肿胀、明显无力或深色尿',
    en: 'After hard exercise, heat or a crush injury: severe muscle pain or swelling, marked weakness, or dark urine',
    ja: '激しい運動・暑さ・圧迫によるけがの後の強い筋肉痛や腫れ、明らかな脱力、濃い色の尿',
  },
  hipFractureWalk: {
    zh: '老年人摔倒后还能走，但负重时髋部、腹股沟或大腿痛',
    en: 'An older person who can walk after a fall but has hip, groin or thigh pain on bearing weight',
    ja: '高齢者が転倒後に歩けるが、体重をかけると股関節・足の付け根・太ももが痛む',
  },
  kneeInjury: {
    zh: '受伤后膝盖迅速肿起、卡住伸不直、打软腿或不能负重',
    en: 'After an injury the knee swells quickly, locks, gives way or cannot bear weight',
    ja: 'けがの後、ひざがすぐ腫れる・引っかかって伸ばせない・崩れる・体重をかけられない',
  },
  ankleInjury: {
    zh: '脚踝或足部受伤后不能负重、走不了 4 步，或骨头有压痛',
    en: 'After an ankle or foot injury: cannot bear weight, cannot take 4 steps, or bone tenderness',
    ja: '足首や足のけがの後、体重をかけられない・4歩歩けない・骨の圧痛がある',
  },
  achillesRupture: {
    zh: '脚跟后方突然“啪”一声，之后无法踮脚',
    en: 'A sudden "pop" at the back of the heel, then being unable to stand on tiptoe',
    ja: 'かかとの後ろで突然「バチッ」と音がし、その後つま先立ちができない',
  },
  handBite: {
    zh: '被人或动物咬伤、抓伤，或拳头撞到别人牙齿',
    en: 'A human or animal bite or scratch, or a punch injury against someone\'s teeth',
    ja: '人や動物にかまれた・ひっかかれた、またはこぶしが相手の歯に当たった',
  },
  shoulderWeakAfterInjury: {
    zh: '受伤后肩部能活动，但明显无力、抬臂困难',
    en: 'After an injury the shoulder can move but is clearly weak or hard to lift',
    ja: 'けがの後、肩は動くが明らかに力が入らない・腕を上げにくい',
  },
  bicepsRupture: {
    zh: '肩前或肘前“啪”一声剧痛后，上臂出现鼓包或凹陷',
    en: 'A "pop" with sharp pain at the front of the shoulder or elbow, then a bulge or dent in the upper arm',
    ja: '肩やひじの前で「ブチッ」と激痛の後、上腕にこぶやへこみ',
  },
  scaphoid: {
    zh: '手撑地摔倒后，拇指根部的手腕处压痛或肿胀',
    en: 'After falling on an outstretched hand, tenderness or swelling at the base of the thumb on the wrist',
    ja: '手をついて転んだ後、手首の親指の付け根の圧痛や腫れ',
  },
  stressFracture: {
    zh: '骨头上一个点持续压痛，跑跳或负重时痛',
    en: 'Persistent tenderness on one spot of a bone, painful when running, jumping or bearing weight',
    ja: '骨の一点の続く圧痛、走る・跳ぶ・体重をかけると痛む',
  },
  fragility: {
    zh: '65 岁以上、骨质疏松或长期用激素者，轻微用力或摔倒后突发剧烈背痛',
    en: 'Sudden severe back pain after a minor strain or fall, if over 65, with osteoporosis or on long-term steroids',
    ja: '65歳以上・骨粗しょう症・ステロイド長期使用の人が、軽い動作や転倒の後に急な激しい背中の痛み',
  },
  // 发热、红肿与感染
  feverStiffNeck: {
    zh: '头痛或颈痛伴发热和脖子僵硬，或按压不褪色的皮疹',
    en: 'Headache or neck pain with fever and a stiff neck, or a rash that does not fade when pressed',
    ja: '発熱と首のこわばりを伴う頭痛・首の痛み、または押しても消えない発疹',
  },
  softTissueInfection: {
    zh: '皮肤红肿迅速扩散，或疼痛远超外表看起来的程度',
    en: 'Red, swollen skin spreading fast, or pain far worse than the skin looks',
    ja: '皮膚の赤み・腫れが急速に広がる、または見た目よりはるかに強い痛み',
  },
  neckInfection: {
    zh: '颈部前侧肿痛并发热，伴吞咽困难、流口水或呼吸费力',
    en: 'Painful swelling at the front of the neck with fever and trouble swallowing, drooling or difficulty breathing',
    ja: '首の前の痛みと腫れに発熱、飲み込みにくい・よだれ・息がしにくい',
  },
  handInfection: {
    zh: '手指或手掌红肿、发烫、疼痛（可能是感染）',
    en: 'A red, hot, swollen and painful finger or palm (possible infection)',
    ja: '指や手のひらの赤み・熱感・腫れ・痛み（感染の可能性）',
  },
  hotJoint: {
    zh: '关节红、肿、发热，或痛到无法活动',
    en: 'A red, hot, swollen joint, or a joint too painful to move',
    ja: '関節が赤く腫れて熱をもつ、または痛くて動かせない',
  },
  spinalInfection: {
    zh: '发热（或近期感染、脊柱手术/注射）伴持续加重的背痛或颈痛',
    en: 'Fever (or recent infection or spinal surgery/injection) with worsening back or neck pain',
    ja: '発熱（または最近の感染・背骨の手術や注射）と悪化する背中や首の痛み',
  },
  shinglesEye: {
    zh: '额头、眼周或鼻尖一侧疼痛起水疱，或眼睛红痛、视物模糊',
    en: 'Pain and blisters on the forehead, around the eye or nose tip, or a red, painful eye or blurred vision',
    ja: '額・目のまわり・鼻先の痛みと水ぶくれ、または目の充血・痛み・見えにくさ',
  },
  diabeticFoot: {
    zh: '糖尿病患者足部新出现伤口、红肿、发热、变色或变形（无论痛不痛）',
    en: 'In someone with diabetes: a new foot wound, redness, swelling, warmth, colour change or deformity (painful or not)',
    ja: '糖尿病の人の足の新しい傷・赤み・腫れ・熱感・色の変化・変形（痛みの有無にかかわらず）',
  },
  shingles: {
    zh: '身体一侧带状烧灼痛或刺痛，随后出现成簇水疱',
    en: 'Burning or stabbing pain in a band on one side of the body, followed by blisters',
    ja: '体の片側の帯状の焼けるような・刺す痛みの後に水ぶくれ',
  },
  // 腹部、泌尿与生殖器
  acuteAbdomen: {
    zh: '剧烈腹痛伴腹部发硬、呕血、黑便或晕厥；或腹胀、反复呕吐、不排气排便',
    en: 'Severe belly pain with a rigid belly, vomiting blood, black stools or fainting; or bloating, repeated vomiting and no wind or stools',
    ja: 'お腹が硬い激しい腹痛・吐血・黒色便・失神、またはお腹の張り・繰り返す嘔吐・おならや便が出ない',
  },
  appendicitis: {
    zh: '腹痛从肚脐周围转移到右下腹，伴发热、食欲差或呕吐',
    en: 'Belly pain moving from the belly button to the lower right, with fever, poor appetite or vomiting',
    ja: 'へその周りから右下腹部へ移る腹痛で、発熱・食欲不振・嘔吐を伴う',
  },
  hernia: {
    zh: '腹股沟疼痛的肿块推不回去，或伴呕吐',
    en: 'A painful groin lump that cannot be pushed back, or with vomiting',
    ja: '足の付け根の痛いふくらみが戻らない、または嘔吐を伴う',
  },
  testicular: {
    zh: '突然发生的睾丸/阴囊剧痛或肿胀',
    en: 'Sudden severe pain or swelling in a testicle or the scrotum',
    ja: '突然の精巣・陰のうの激痛や腫れ',
  },
  ovarianTorsion: {
    zh: '女性（包括女孩）突然一侧下腹剧痛，常伴恶心呕吐',
    en: 'In a woman or girl: sudden severe pain on one side of the lower belly, often with nausea or vomiting',
    ja: '女性（女の子を含む）の突然の片側の下腹部の激痛、吐き気や嘔吐を伴うことが多い',
  },
  gallbladder: {
    zh: '右上腹或右肩胛骨处剧痛，持续数小时不缓解',
    en: 'Severe pain in the upper right belly or right shoulder blade lasting hours',
    ja: '右上腹部や右肩甲骨の激しい痛みが数時間続く',
  },
  kidney: {
    zh: '腰侧或下腹痛伴发热、尿痛、血尿，或阵发性剧烈绞痛',
    en: 'Flank or lower tummy pain with fever, painful urination, blood in the urine, or waves of severe cramping pain',
    ja: 'わき腹や下腹部の痛みに発熱・排尿痛・血尿を伴う、または波のように来る激痛',
  },
  // 怀孕或产后
  pregnancy: {
    zh: '怀孕或可能怀孕时腹痛、阴道出血、肩尖痛伴头晕晕厥；或胎动明显减少',
    en: 'Pregnant or might be: belly pain, vaginal bleeding, or shoulder-tip pain with dizziness or fainting; or the baby moving much less',
    ja: '妊娠中・妊娠の可能性があるときの腹痛・性器出血、肩先の痛みとめまい・失神、または胎動の明らかな減少',
  },
  preeclampsia: {
    zh: '怀孕期间或产后数周出现上腹痛、剧烈头痛、视物模糊，或脸和手突然肿胀',
    en: 'During pregnancy or the weeks after birth: upper belly pain, severe headache, blurred vision, or sudden swelling of face and hands',
    ja: '妊娠中・産後数週間のみぞおちの痛み、激しい頭痛、かすみ目、顔や手の急なむくみ',
  },
  // 儿童与青少年
  childFeverLimp: {
    zh: '儿童发热并跛行、拒绝走路或不让人碰某个关节',
    en: 'A child with fever who limps, refuses to walk or will not let a joint be touched',
    ja: '発熱があり、足を引きずる・歩こうとしない・関節を触らせない子ども',
  },
  childLimp: {
    zh: '儿童或青少年跛行，或不明原因的髋、大腿、膝部疼痛',
    en: 'A child or teenager who is limping, or has unexplained hip, thigh or knee pain',
    ja: '子ども・10代が足を引きずる、または原因不明の股関節・太もも・ひざの痛み',
  },
  // 全身症状与病史
  spinalMets: {
    zh: '现在或过去患过癌症，出现新的或加重的背痛、颈痛或夜间背痛',
    en: 'Current or past cancer with new or worsening back or neck pain, or back pain at night',
    ja: '現在または過去にがんがあり、新たな・悪化する背中や首の痛み、夜間の背中の痛み',
  },
  systemic: {
    zh: '发热、寒战、夜间盗汗或不明原因的体重下降',
    en: 'Fever, chills, night sweats or unexplained weight loss',
    ja: '発熱、悪寒、寝汗、原因不明の体重減少',
  },
  cancerHistory: {
    zh: '有癌症病史，且出现新的、持续的疼痛',
    en: 'A history of cancer, with new pain that does not go away',
    ja: 'がんの既往があり、新しい痛みが続いている',
  },
  nightPain: {
    zh: '休息或夜间也持续疼痛，换姿势不缓解且越来越重',
    en: 'Constant pain at rest or at night that no position relieves and that keeps getting worse',
    ja: '安静時や夜間も続き、姿勢を変えても楽にならず悪化する痛み',
  },
  immune: {
    zh: '免疫力低下或已知骨质疏松，并出现新的疼痛',
    en: 'A weakened immune system or known osteoporosis, with new pain',
    ja: '免疫力の低下または骨粗しょう症があり、新しい痛みが出た',
  },
};

export const FLAG_GROUP_OF: Record<string, FlagGroupId> = Object.fromEntries(
  FLAG_GROUPS.flatMap(g => g.flags.map(f => [f, g.id]))
);
