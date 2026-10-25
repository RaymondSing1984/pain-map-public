// 影像报告术语（阶段 3.5，设计文档 4.4）。用户勾选报告里出现的词，页面给出解释、无症状人群中的常见程度
// 和“通常对应的症状 / 你的描述”并排对照；系统不判断两者是否一致，也不在应用内解读报告原文。
// 每条医学文字的出处在 detailEvidence.ts（键见 src/detail/logic.ts 的 imagingCitationKeys）。
import type { ImagingTerm } from './types';

export const IMAGING_TERMS: ImagingTerm[] = [
  // ================= 膝部 =================
  {
    id: 'kMeniscusTear',
    map: 'knee',
    modality: ['mri'],
    name: { zh: '半月板撕裂', en: 'Meniscus tear', ja: '半月板損傷（断裂）' },
    meaning: {
      zh: '半月板是股骨和胫骨之间两块楔形的纤维软骨垫，起减震作用；可因急性外伤撕裂，也可随时间退变撕裂',
      en: 'The menisci are two wedge-shaped pieces of fibrocartilage acting as shock absorbers between the femur and tibia; they can tear from acute trauma or from degenerative changes over time',
      ja: '半月板は太ももの骨とすねの骨の間にある 2 枚のくさび形の線維軟骨で、クッションの役割をする。急なけがでも、時間をかけた変性でも裂けることがある',
    },
    typical: {
      zh: '疼痛、僵硬肿胀、卡住或交锁、打软腿、活动范围受限',
      en: 'Pain, stiffness and swelling, catching or locking, the knee giving way, and limited range of motion',
      ja: '痛み、こわばりと腫れ、引っかかり・ロック、膝崩れ、動かせる範囲の制限',
    },
    grades: [
      {
        label: { zh: '外侧 1/3（“红区”）', en: 'Outer third ("red" zone)', ja: '外側 1/3（「赤い領域」）' },
        meaning: {
          zh: '血供丰富，撕裂可能自行愈合或常可手术修复',
          en: 'Rich blood supply; a tear here may heal on its own or can often be repaired',
          ja: '血流が豊富で、自然に治ることや手術で修復できることが多い',
        },
      },
      {
        label: { zh: '内侧 2/3（“白区”）', en: 'Inner two-thirds ("white" zone)', ja: '内側 2/3（「白い領域」）' },
        meaning: {
          zh: '血供少，撕裂无法自行愈合',
          en: 'Lacks a significant blood supply; tears here cannot heal on their own',
          ja: '血流が乏しく、裂けた部分は自然には治らない',
        },
      },
    ],
    typicalZones: ['kneeMedialLine', 'kneeLateralLine'],
    verifyQuestions: {
      zh: ['报告上{side}半月板的撕裂，和我现在的症状对得上吗？', '撕裂在红区还是白区？这会影响处理方式吗？'],
      en: ['Does the {side} meniscus tear on my report match my current symptoms?', 'Is the tear in the red or white zone, and does that change the treatment?'],
      ja: ['報告書の{side}半月板の損傷は、今の症状と合っていますか？', '損傷は赤い領域と白い領域のどちらですか？治療方針は変わりますか？'],
    },
  },
  {
    id: 'kCollateral',
    map: 'knee',
    modality: ['mri'],
    name: { zh: '侧副韧带损伤（MCL / LCL）', en: 'Collateral ligament injury (MCL / LCL)', ja: '側副靱帯損傷（MCL／LCL）' },
    meaning: {
      zh: '膝关节两侧的韧带被拉伸或撕裂：内侧副韧带（MCL）在内侧，外侧副韧带（LCL）在外侧',
      en: 'Stretching or tearing of the ligaments on the sides of the knee: the MCL on the inner side and the LCL on the outer side',
      ja: '膝の両側の靱帯が伸びたり裂けたりした状態。内側側副靱帯（MCL）は内側、外側側副靱帯（LCL）は外側',
    },
    grades: [
      {
        label: { zh: '1 级', en: 'Grade 1', ja: 'グレード 1' },
        meaning: { zh: '轻度损伤，韧带被轻微拉伸，仍能维持膝关节稳定', en: 'Mildly damaged and slightly stretched, but still helps keep the knee stable', ja: '軽い損傷で少し伸びているが、膝の安定は保たれている' },
      },
      {
        label: { zh: '2 级', en: 'Grade 2', ja: 'グレード 2' },
        meaning: { zh: '韧带被拉伸到松弛，常称为部分撕裂', en: 'Stretched to the point of becoming loose; often called a partial tear', ja: '緩むほど伸びた状態で、部分断裂と呼ばれることが多い' },
      },
      {
        label: { zh: '3 级', en: 'Grade 3', ja: 'グレード 3' },
        meaning: { zh: '完全撕裂，膝关节不稳定', en: 'A complete tear; the knee joint is unstable', ja: '完全断裂で、膝が不安定' },
      },
    ],
    typicalZones: ['kneeMedialLine', 'kneeLateralLine'],
    verifyQuestions: {
      zh: ['报告上{side}的侧副韧带损伤是几级？膝关节稳定吗？', '需要佩戴铰链式护具吗？'],
      en: ['What grade is the {side} collateral ligament injury, and is my knee stable?', 'Do I need a hinged knee brace?'],
      ja: ['報告書の{side}側副靱帯損傷はグレードいくつですか？膝は安定していますか？', 'ヒンジ付き装具は必要ですか？'],
    },
  },
  {
    id: 'kOsteoarthritis',
    map: 'knee',
    modality: ['xray'],
    name: { zh: '关节间隙变窄 / 骨刺（骨关节炎改变）', en: 'Joint space narrowing / bone spurs (osteoarthritis changes)', ja: '関節のすき間の狭まり・骨棘（変形性関節症の変化）' },
    meaning: {
      zh: '骨关节炎的 X 线可见关节间隙变窄、骨质改变和骨刺（骨赘）；NICE 指南不建议常规用影像诊断骨关节炎',
      en: 'X-rays of an arthritic knee may show joint space narrowing, bone changes and bone spurs (osteophytes); NICE advises against routinely using imaging to diagnose osteoarthritis',
      ja: '変形性関節症の X 線では、関節のすき間の狭まり・骨の変化・骨棘が見られることがある。NICE は変形性関節症の診断に画像をルーチンで使わないよう勧めている',
    },
    typical: {
      zh: '疼痛通常逐渐出现、随时间加重',
      en: 'The pain usually develops slowly and worsens over time',
      ja: '痛みはたいてい徐々に出て、時間とともに強くなる',
    },
    typicalZones: ['kneeMedialLine', 'kneeDiffuse'],
    verifyQuestions: {
      zh: ['片子上的骨关节炎改变，和我现在的疼痛有关吗？', '按我的情况，运动治疗和体重管理怎么安排？'],
      en: ['Are the osteoarthritis changes on my X-ray related to my current pain?', 'How should exercise and weight management be arranged for me?'],
      ja: ['X 線の変形性関節症の変化は、今の痛みと関係していますか？', '私の場合、運動療法と体重管理をどう進めればよいですか？'],
    },
  },
  {
    id: 'kBakersCyst',
    map: 'knee',
    modality: ['us', 'mri'],
    name: { zh: '腘窝囊肿（Baker 囊肿）', en: "Baker's cyst (popliteal cyst)", ja: 'ベーカー嚢腫（膝窩嚢腫）' },
    meaning: {
      zh: '膝盖后方的积液包块；成人多由其他膝关节问题（如损伤、骨关节炎）引起',
      en: 'A fluid-filled lump at the back of the knee; in adults it usually follows another condition that damages the knee, such as an injury or osteoarthritis',
      ja: '膝の裏の液体のたまったしこり。成人ではけがや変形性関節症など他の膝の病気に続いて起こることが多い',
    },
    typical: {
      zh: '膝后柔软包块，可伴膝痛、发紧、屈膝困难，走路后可能加重',
      en: 'A soft lump behind the knee, sometimes with knee pain, tightness and difficulty bending; symptoms may be worse after walking',
      ja: '膝の裏の柔らかいしこりで、膝の痛み・張り・曲げにくさを伴うことがあり、歩いた後に悪化することがある',
    },
    typicalZones: ['kneePopliteal'],
    verifyQuestions: {
      zh: ['引起囊肿的膝关节问题是什么？需要先处理它吗？'],
      en: ['What knee problem is causing the cyst, and should that be treated first?'],
      ja: ['嚢腫の原因となっている膝の問題は何ですか？先にそれを治療すべきですか？'],
    },
  },
  {
    id: 'kPatellarTendonTear',
    map: 'knee',
    modality: ['xray', 'mri'],
    name: { zh: '髌腱撕裂', en: 'Patellar tendon tear', ja: '膝蓋腱断裂' },
    meaning: {
      zh: '连接膝盖骨下缘和胫骨上端的髌腱撕裂',
      en: 'A tear of the patellar tendon, which attaches the bottom of the kneecap to the top of the shinbone',
      ja: 'お皿の下端とすねの骨の上端をつなぐ膝蓋腱の断裂',
    },
    grades: [
      {
        label: { zh: '部分撕裂', en: 'Partial tear', ja: '部分断裂' },
        meaning: { zh: '肌腱没有完全断开', en: 'The tendon is not completely disrupted', ja: '腱は完全には切れていない' },
      },
      {
        label: { zh: '完全撕裂', en: 'Complete tear', ja: '完全断裂' },
        meaning: { zh: '肌腱与膝盖骨分离，无法伸直膝盖', en: 'The tendon is separated from the kneecap and the knee cannot be straightened', ja: '腱がお皿から離れ、膝を伸ばせない' },
      },
    ],
    typicalZones: ['kneeInfrapatellar'],
    verifyQuestions: {
      zh: ['报告上是部分撕裂还是完全撕裂？需要手术吗，多快需要做？'],
      en: ['Is it a partial or complete tear, and if surgery is needed, how soon?'],
      ja: ['部分断裂ですか、完全断裂ですか？手術が必要なら、いつまでに行うべきですか？'],
    },
  },
  {
    id: 'kQuadTendonTear',
    map: 'knee',
    modality: ['xray', 'mri'],
    name: { zh: '股四头肌腱撕裂', en: 'Quadriceps tendon tear', ja: '大腿四頭筋腱断裂' },
    meaning: {
      zh: '连接大腿前侧股四头肌和膝盖骨上缘的肌腱撕裂',
      en: 'A tear of the tendon that connects the quadriceps muscle at the front of the thigh to the top of the kneecap',
      ja: '太ももの前の大腿四頭筋とお皿の上端をつなぐ腱の断裂',
    },
    grades: [
      {
        label: { zh: '部分撕裂', en: 'Partial tear', ja: '部分断裂' },
        meaning: { zh: '肌腱没有完全断开', en: 'The tendon is not completely disrupted', ja: '腱は完全には切れていない' },
      },
      {
        label: { zh: '完全撕裂', en: 'Complete tear', ja: '完全断裂' },
        meaning: { zh: '软组织断成两段，或肌腱完全从骨头上脱离', en: 'The soft tissue is split into two pieces, or the tendon completely separates from the bone', ja: '軟部組織が 2 つに分かれるか、腱が骨から完全に離れる' },
      },
    ],
    typicalZones: ['kneeSuprapatellar'],
    verifyQuestions: {
      zh: ['报告上是部分撕裂还是完全撕裂？需要手术吗，多快需要做？'],
      en: ['Is it a partial or complete tear, and if surgery is needed, how soon?'],
      ja: ['部分断裂ですか、完全断裂ですか？手術が必要なら、いつまでに行うべきですか？'],
    },
  },
  {
    id: 'kACL',
    map: 'knee',
    modality: ['mri'],
    name: { zh: '前交叉韧带损伤（ACL）', en: 'Anterior cruciate ligament (ACL) injury', ja: '前十字靱帯（ACL）損傷' },
    meaning: {
      zh: '前交叉韧带在膝关节中间斜行，防止胫骨相对股骨向前滑出，并提供旋转稳定',
      en: 'The ACL runs diagonally in the middle of the knee; it stops the shinbone sliding out in front of the thighbone and gives the knee rotational stability',
      ja: 'ACL は膝の中央を斜めに走り、すねの骨が太ももの骨より前にずれるのを防ぎ、回旋の安定を保つ',
    },
    typical: {
      zh: '受伤时可能听到“啪”的一声、感觉膝盖一软，24 小时内肿胀',
      en: 'A popping noise and the knee giving out at the time of injury, with swelling within 24 hours',
      ja: 'けがの時に「ポン」という音や膝がガクッと崩れる感じがあり、24 時間以内に腫れる',
    },
    grades: [
      {
        label: { zh: '1 级', en: 'Grade 1', ja: 'グレード 1' },
        meaning: { zh: '轻度损伤，韧带被轻微拉伸，仍能维持膝关节稳定', en: 'Mildly damaged and slightly stretched, but still helps keep the knee stable', ja: '軽い損傷で少し伸びているが、膝の安定は保たれている' },
      },
      {
        label: { zh: '2 级', en: 'Grade 2', ja: 'グレード 2' },
        meaning: { zh: '韧带被拉伸到松弛，常称为部分撕裂', en: 'Stretched to the point of becoming loose; often called a partial tear', ja: '緩むほど伸びた状態で、部分断裂と呼ばれることが多い' },
      },
      {
        label: { zh: '3 级', en: 'Grade 3', ja: 'グレード 3' },
        meaning: { zh: '完全撕裂：韧带断成两半或从骨头上拉脱，膝关节不稳定', en: 'A complete tear: the ligament is torn in half or pulled off the bone, and the knee is unstable', ja: '完全断裂：靱帯が 2 つに切れるか骨からはがれ、膝が不安定' },
      },
    ],
    typicalZones: ['kneeDiffuse'],
    verifyQuestions: {
      zh: ['报告上{side}的前交叉韧带损伤是几级？膝关节稳定吗？', '有没有合并半月板、软骨或侧副韧带损伤？'],
      en: ['What grade is the {side} ACL injury, and is my knee stable?', 'Is there related meniscus, cartilage or collateral ligament damage?'],
      ja: ['報告書の{side}ACL 損傷はグレードいくつですか？膝は安定していますか？', '半月板・軟骨・側副靱帯の損傷を合併していますか？'],
    },
  },

  {
    id: 'kPCL',
    map: 'knee',
    modality: ['mri', 'xray'],
    name: { zh: '后交叉韧带损伤（PCL）', en: 'Posterior cruciate ligament (PCL) injury', ja: '後十字靱帯（PCL）損傷' },
    meaning: {
      zh: '后交叉韧带在膝关节后部，防止胫骨过度向后移动；它比前交叉韧带更强壮，受伤也少得多',
      en: 'The PCL at the back of the knee keeps the shinbone from moving backward too far; it is stronger than the ACL and injured far less often',
      ja: 'PCL は膝の後ろ側にあり、すねの骨が後ろへずれすぎるのを防ぐ。ACL より強く、けがははるかに少ない',
    },
    typical: {
      zh: '受伤后很快出现疼痛和肿胀，膝盖僵硬、可能跛行、走路困难，感觉膝盖不稳',
      en: 'Pain and swelling coming on quickly after the injury, a stiff knee that may cause a limp, difficulty walking, and a feeling that the knee is unstable',
      ja: 'けがの後すぐに痛みと腫れが出て、膝がこわばり足を引きずることがあり、歩きにくく、膝が不安定に感じる',
    },
    typicalZones: ['kneeDiffuse'],
    verifyQuestions: {
      zh: ['报告上{side}的后交叉韧带是部分撕裂还是完全撕裂？膝关节稳定吗？', '有没有合并软骨、其他韧带或骨的损伤？'],
      en: ['Is the {side} PCL tear partial or complete, and is my knee stable?', 'Is there related cartilage, ligament or bone damage?'],
      ja: ['報告書の{side}PCL は部分断裂ですか、完全断裂ですか？膝は安定していますか？', '軟骨・ほかの靱帯・骨の損傷を合併していますか？'],
    },
  },
  {
    id: 'kBoneMarrowEdema',
    map: 'knee',
    modality: ['mri'],
    name: { zh: '骨髓水肿', en: 'Bone marrow edema', ja: '骨髄浮腫' },
    meaning: {
      zh: '骨头内部的软组织（骨髓）里积聚了液体；原因可以是骨关节炎、骨质疏松等疾病，也可以是损伤或感染',
      en: 'Fluid has built up in the soft tissue inside the bone (bone marrow); it can be caused by conditions such as osteoarthritis or osteoporosis, or by injury or infection',
      ja: '骨の内部の柔らかい組織（骨髄）に液体がたまった状態。変形性関節症や骨粗しょう症などの病気、けが、感染が原因になる',
    },
    asymptomatic: {
      zh: '是在 MRI 检查其他问题时最常见的发现之一；可以有症状，也可以没有症状',
      en: 'It is one of the most common findings when an MRI is done for another condition, and it can occur with or without symptoms',
      ja: 'ほかの病気を調べる MRI で最もよく見つかる所見の一つで、症状がある場合もない場合もある',
    },
    typical: {
      zh: '可能很痛，但通常会随时间消退',
      en: 'It may be very painful, but it usually goes away over time',
      ja: 'とても痛むことがあるが、たいてい時間とともに治まる',
    },
    verifyQuestions: {
      zh: ['报告上{side}的骨髓水肿可能是什么原因引起的？和我的症状有关吗？', '需要复查或进一步检查吗？'],
      en: ['What might be causing the {side} bone marrow edema, and is it related to my symptoms?', 'Do I need a follow-up scan or further tests?'],
      ja: ['報告書の{side}骨髄浮腫の原因は何が考えられますか？症状と関係がありますか？', '再検査や追加の検査は必要ですか？'],
    },
  },

  {
    id: 'kEffusion',
    map: 'knee',
    modality: ['xray', 'mri'],
    name: { zh: '关节积液', en: 'Joint effusion / knee effusion', ja: '関節水症・関節液貯留' },
    meaning: {
      zh: '膝关节腔或滑囊内液体异常积聚；原因可从急性外伤（如韧带或半月板撕裂、骨折）到慢性退行性改变（最常见为骨关节炎）或感染/炎症性疾病',
      en: 'An abnormal fluid accumulation within the knee joint or bursae; causes range from acute trauma (such as ligament or meniscal tears, or fractures) to chronic degenerative changes (most commonly osteoarthritis) or infection/inflammatory arthritis',
      ja: '膝関節腔や滑液包内に異常に液体がたまった状態。急性外傷（靭帯や半月板の断裂、骨折）から慢性の変形性変化（最も多いのは変形性膝関節症）、感染や炎症性疾患まで様々な原因で生じる',
    },
    typical: {
      zh: '表现为膝盖明显肿胀、酸胀饱满、活动受限或下蹲困难；若伴发热、剧痛发红，需立即排查化脓性关节炎',
      en: 'Presents as knee swelling, fullness, pain, and restricted motion or squatting; fever, severe warmth, or redness requires urgent evaluation to rule out septic arthritis',
      ja: '膝の腫れ、張り感、痛み、曲げ伸ばしやしゃがみ込みの制限が現れる。発熱や激痛、赤みを伴う場合は化膿性関節炎の緊急精査が必要',
    },
    typicalZones: ['kneeAntPatella', 'kneeSuprapatellar', 'kneePopliteal', 'kneeDiffuse'],
    verifyQuestions: {
      zh: ['报告上的关节积液量是多少？主要位于哪个部位（如髌上囊）？', '积液是由骨关节炎、运动劳损还是韧带半月板损伤引起的？需要穿刺抽液吗？'],
      en: ['How significant is the knee effusion on the scan, and where is it located (e.g. suprapatellar pouch)?', 'Is the fluid caused by osteoarthritis, overuse, or internal ligament/meniscal injury? Does it require joint aspiration?'],
      ja: ['報告書の関節水症の量はどの程度ですか？どの部位（膝蓋上嚢など）にたまっていますか？', '水がたまる原因は変形性膝関節症、使いすぎ、靭帯や半月板の損傷のどれですか？関節穿刺（水を抜く）は必要ですか？'],
    },
  },

  // ================= 腰部 =================
  {
    id: 'lbDiscHerniation',
    map: 'lowBack',
    modality: ['mri'],
    // 膨出（bulge）不属于突出，归在下面的“退变”用语里，附无症状人群中的比例
    name: { zh: '椎间盘突出 / 脱出', en: 'Disc herniation / protrusion / extrusion', ja: '椎間板ヘルニア・突出・脱出' },
    meaning: {
      zh: '椎间盘中央的胶状髓核突破外层纤维环；压迫神经时会引起疼痛。按命名标准，突出（herniation）指椎间盘组织局部移位，范围不超过椎间盘周长的 25%',
      en: 'The soft, jelly-like centre of the disc pushes through the tough outer ring; it is painful if it presses on nerves. In the standard terms, a herniation is a localised displacement of disc material involving 25% or less of the disc circumference',
      ja: '椎間板の中心のゼリー状の部分が外側の丈夫な輪を押し出す状態。神経を圧迫すると痛む。用語の基準では、ヘルニアは椎間板の周囲の 25% 以下に限られた椎間板組織の局所的なずれを指す',
    },
    grades: [
      {
        label: { zh: '突出（protrusion）', en: 'Protrusion', ja: '突出（プロトルージョン）' },
        meaning: {
          zh: '突出的椎间盘组织与椎间隙之间仍有较宽的连接',
          en: 'The herniated disc material still has a sizable connection to the disc space',
          ja: '飛び出した椎間板組織が、椎間板のすき間とまだ広くつながっている',
        },
      },
      {
        label: { zh: '脱出（extrusion）', en: 'Extrusion', ja: '脱出（エクストルージョン）' },
        meaning: {
          zh: '较多椎间盘组织超出椎间隙，只靠细窄的部分相连。突出和脱出描述的是形态，与疼痛或严重程度并不对应',
          en: 'A large amount of disc material has extended beyond the disc space, connected only by a thin stalk. Protrusion and extrusion describe shape and do not match pain or severity',
          ja: '多くの椎間板組織がすき間の外に出て、細い部分だけでつながっている。突出と脱出は形を表す言葉で、痛みや重症度とは対応しない',
        },
      },
    ],
    asymptomatic: {
      zh: '并非所有椎间盘突出都会引起症状，很多人一辈子都不知道自己有椎间盘突出。一篇系统综述估计，无症状人群中椎间盘突出（protrusion）的比例从 20 岁约 29% 升到 80 岁约 43%',
      en: 'Not all slipped discs cause symptoms; many people will never know they have slipped a disc. A systematic review estimated disc protrusion in people without symptoms rising from about 29% at age 20 to 43% at 80',
      ja: '椎間板ヘルニアがすべて症状を起こすわけではなく、気づかないまま過ごす人も多い。システマティックレビューでは、症状のない人の椎間板突出（protrusion）は 20 歳の約 29% から 80 歳の約 43% へ増えると推定されている',
    },
    typical: {
      zh: '坐骨神经痛：从臀部沿一侧腿后方往下的锐痛或放射痛；腿或脚麻木、刺痛、无力',
      en: 'Sciatica: a sharp, often shooting pain from the buttock down the back of one leg; numbness, tingling or weakness in the leg or foot',
      ja: '坐骨神経痛：お尻から片脚の裏側に走る鋭い痛み。脚や足のしびれ・ピリピリ感・脱力',
    },
    typicalZones: ['lbParaspinal', 'lbButtock'],
    typicalRadiation: ['thigh', 'belowKnee', 'foot'],
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上{level}{side}的椎间盘突出，和我的腿部症状对得上吗？', '这个突出需要处理吗，还是可能和症状无关？'],
      en: ['Does the {side} disc herniation at {level} match my leg symptoms?', 'Does this herniation need treatment, or might it be unrelated to my symptoms?'],
      ja: ['報告書の{level}{side}の椎間板ヘルニアは、脚の症状と合っていますか？', 'このヘルニアは治療が必要ですか、それとも症状と関係ない可能性がありますか？'],
    },
  },
  {
    id: 'lbDegeneration',
    map: 'lowBack',
    modality: ['xray', 'mri'],
    name: { zh: '退行性改变 / 椎间盘退变、膨出', en: 'Degenerative changes / disc degeneration or bulge', ja: '変性・椎間板の変性や膨隆' },
    meaning: {
      zh: '随年龄增长出现的脊柱退变，可从 30 多岁甚至更早开始。膨出（bulge）指椎间盘较大范围向外移位，范围达到或超过椎间盘周长的 25%，由正常的磨损引起；它不属于突出',
      en: 'Ageing causes degenerative changes in the spine, which can start in our 30s or even younger. A disc bulge is a generalised displacement of the disc involving 25% or more of its circumference, caused by normal wear and tear; it is not a herniation',
      ja: '加齢による背骨の変化で、30 代、あるいはもっと早くから始まることがある。膨隆（バルジ）は椎間板の周囲の 25% 以上にわたる広い範囲のずれで、普通のすり減りで起こり、ヘルニアには含まれない',
    },
    asymptomatic: {
      zh: '膨出常见于没有疼痛的正常人，虽然移位范围更大，但比突出更不容易引起疼痛。50 岁时多达 95% 的人脊柱有一定退变；这些改变并不妨碍大多数人正常、基本无痛地生活。一篇汇总无症状人群脊柱影像研究的系统综述估计：椎间盘退变从 20 岁约 37% 升到 80 岁约 96%，椎间盘膨出从 20 岁约 30% 升到 80 岁约 84%',
      en: 'Disc bulges are common in people with no pain and, although more of the disc is displaced, are less likely to be painful than herniations. By age 50, up to 95% of people have some wear and tear in the spine; these changes do not keep most people from leading productive, generally pain-free lives. A systematic review of spine imaging in people without symptoms estimated disc degeneration rising from about 37% at age 20 to 96% at 80, and disc bulge from about 30% at 20 to 84% at 80',
      ja: '膨隆は痛みのない人にもよく見られ、ずれの範囲は広くてもヘルニアより痛みを起こしにくい。50 歳までに最大 95% の人に背骨の加齢変化がある。多くの人はこの変化があっても、ほぼ痛みなく普通に生活している。症状のない人の背骨の画像研究をまとめたシステマティックレビューでは、椎間板の変性は 20 歳の約 37% から 80 歳の約 96% へ、椎間板の膨隆は 20 歳の約 30% から 80 歳の約 84% へ増えると推定されている',
    },
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上的退变改变和我现在的症状有关系吗，还是只是常见的老化？'],
      en: ['Are the degenerative changes on my report related to my current symptoms, or just common ageing?'],
      ja: ['報告書の変性は今の症状と関係していますか、それとも一般的な老化ですか？'],
    },
  },
  {
    id: 'lbAnnularTear',
    map: 'lowBack',
    modality: ['mri'],
    name: { zh: '纤维环撕裂（高信号区）', en: 'Annular tear (high-intensity zone)', ja: '線維輪断裂（高信号域）' },
    meaning: {
      zh: '椎间盘外层（纤维环）的小撕裂，有时随年龄出现',
      en: 'Small tears in the outer part of the disc (the annulus), which sometimes occur with ageing',
      ja: '椎間板の外側（線維輪）の小さな裂け目で、加齢とともに生じることがある',
    },
    asymptomatic: {
      zh: '有些人有纤维环撕裂却完全不痛，有些人则疼痛持续数周、数月甚至更久。一篇系统综述估计，无症状人群中纤维环撕裂的比例从 20 岁约 19% 升到 80 岁约 29%',
      en: 'Some people with disc tears have no pain at all; others have pain that lasts weeks, months or longer. A systematic review estimated annular fissures in people without symptoms rising from about 19% at age 20 to 29% at 80',
      ja: '線維輪断裂があってもまったく痛まない人もいれば、数週間〜数か月以上痛みが続く人もいる。システマティックレビューでは、症状のない人の線維輪断裂は 20 歳の約 19% から 80 歳の約 29% へ増えると推定されている',
    },
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上{level}的纤维环撕裂，和我的疼痛有关吗？'],
      en: ['Is the annular tear at {level} related to my pain?'],
      ja: ['報告書の{level}の線維輪断裂は、私の痛みと関係していますか？'],
    },
  },
  {
    id: 'lbFacetArthritis',
    map: 'lowBack',
    modality: ['xray', 'mri', 'ct'],
    name: { zh: '小关节退变 / 关节炎', en: 'Facet joint degeneration / arthritis', ja: '椎間関節の変性・関節炎' },
    meaning: {
      zh: '椎间盘磨损变薄后，脊柱后方各椎骨之间的小关节（关节突关节）相互摩擦，可引起疼痛和僵硬',
      en: 'As discs wear and shrink, the small facet joints between each vertebra at the back of the spine can rub against one another, causing pain and stiffness',
      ja: '椎間板がすり減って薄くなると、背骨の後ろ側で椎骨どうしをつなぐ小さな椎間関節がこすれ合い、痛みやこわばりが出ることがある',
    },
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上{level}的小关节退变，和我的疼痛位置对得上吗？'],
      en: ['Does the facet joint degeneration at {level} match where I feel pain?'],
      ja: ['報告書の{level}の椎間関節の変性は、痛む場所と合っていますか？'],
    },
  },
  {
    id: 'lbStenosis',
    map: 'lowBack',
    modality: ['mri', 'ct'],
    name: { zh: '椎管狭窄 / 侧隐窝狭窄 / 椎间孔狭窄', en: 'Spinal canal / lateral recess / foraminal stenosis', ja: '脊柱管狭窄・外側陥凹狭窄・椎間孔狭窄' },
    meaning: {
      zh: '脊柱磨损使椎管内空间变小，空间太紧时神经可能受压',
      en: 'Wear and tear can make the space inside the spinal canal smaller; when it gets too tight the nerves can be squeezed. Central canal stenosis more often causes bilateral leg heaviness or walking limits; foraminal stenosis pressing on a nerve root more often causes unilateral radiating leg pain',
      ja: '背骨のすり減りで脊柱管の中のすき間が狭くなり、狭くなりすぎると神経が圧迫されることがある',
    },
    typical: {
      zh: '前倾或坐下时好些，站直或走路时加重；臀部或腿部麻木、刺痛',
      en: 'Often better leaning forward or sitting, worse standing straight or walking; numbness or tingling in the buttocks or legs',
      ja: '前かがみや座ると楽になり、まっすぐ立つ・歩くと悪化する。お尻や脚のしびれ・ピリピリ感',
    },
    typicalZones: ['lbMidline', 'lbDiffuse'],
    typicalRadiation: ['buttock', 'thigh', 'belowKnee', 'foot'],
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上{level}的狭窄，和我走路时的腿部症状对得上吗？'],
      en: ['Does the stenosis at {level} match my leg symptoms when walking?'],
      ja: ['報告書の{level}の狭窄は、歩く時の脚の症状と合っていますか？'],
    },
  },
  {
    id: 'lbSpondylolisthesis',
    map: 'lowBack',
    modality: ['xray'],
    name: { zh: '腰椎滑脱', en: 'Spondylolisthesis', ja: '腰椎すべり症' },
    meaning: {
      zh: '一节椎骨向前滑移',
      en: 'One of the bones of the spine (a vertebra) slips forward',
      ja: '背骨の骨（椎骨）の 1 つが前にずれる',
    },
    asymptomatic: {
      zh: '腰椎滑脱不一定引起症状',
      en: 'Spondylolisthesis does not always cause symptoms',
      ja: '腰椎すべり症が必ず症状を起こすとは限らない',
    },
    typical: {
      zh: '下腰痛，站立或行走时常加重，坐下或前倾缓解；可扩散到臀部或大腿',
      en: 'Lower back pain, often worse standing or walking and relieved by sitting or bending forward; may spread to the bottom or thighs',
      ja: '腰の下の方の痛みで、立つ・歩くと悪化し、座る・前かがみで和らぐ。お尻や太ももに広がることがある',
    },
    typicalZones: ['lbMidline'],
    typicalRadiation: ['buttock', 'thigh'],
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上{level}的滑脱，和我的症状对得上吗？需要限制哪些活动？'],
      en: ['Does the slip at {level} match my symptoms, and which activities should I limit?'],
      ja: ['報告書の{level}のすべりは症状と合っていますか？どの活動を控えるべきですか？'],
    },
  },
  {
    id: 'lbCompressionFracture',
    map: 'lowBack',
    modality: ['xray', 'mri', 'ct'],
    name: { zh: '椎体压缩性骨折', en: 'Vertebral compression fracture', ja: '椎体圧迫骨折' },
    meaning: {
      zh: '老年人腰背痛的常见原因；骨质疏松时轻微外伤也可能导致',
      en: 'A common cause of back pain in older people; with osteoporosis, minor trauma can cause it',
      ja: '高齢者の腰背部痛のよくある原因。骨粗しょう症があると軽いけがでも起こりうる',
    },
    alertFlag: 'fragility',
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上{level}的骨折是新发的还是陈旧的？需要做骨密度检查吗？'],
      en: ['Is the fracture at {level} new or old, and should my bone density be checked?'],
      ja: ['報告書の{level}の骨折は新しいものですか、古いものですか？骨密度を調べる必要はありますか？'],
    },
  },
  {
    id: 'lbSchmorl',
    map: 'lowBack',
    modality: ['mri'],
    name: { zh: '许莫氏结节（Schmorl 结节）', en: "Schmorl's node", ja: 'シュモール結節' },
    meaning: {
      zh: '椎间盘组织突入椎体的终板；凡是使终板或其下方骨质变弱的情况，都可能促成它的形成',
      en: 'Disc material has pushed into the endplate of a vertebra; anything that weakens the endplate or the bone beneath it may make this more likely',
      ja: '椎間板の組織が椎体の終板に入り込んだ状態。終板やその下の骨を弱めるものは何でも、できやすくする可能性がある',
    },
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上{level}的许莫氏结节，和我现在的疼痛有关吗？'],
      en: ["Is the Schmorl's node at {level} related to my current pain?"],
      ja: ['報告書の{level}のシュモール結節は、今の痛みと関係がありますか？'],
    },
  },
  {
    id: 'lbModic',
    map: 'lowBack',
    modality: ['mri'],
    name: { zh: 'Modic 改变（椎体终板和骨髓改变）', en: 'Modic changes (vertebral endplate and marrow changes)', ja: 'モディック変化（椎体終板と骨髄の変化）' },
    meaning: {
      zh: 'MRI 上看到的、椎间盘相邻的椎体终板和其下方骨髓的退变性改变；它与正常的腰椎退变过程密切相关，年龄越大越常见',
      en: 'Degenerative changes in the vertebral endplate next to a disc and the bone marrow beneath it, seen on MRI; they are closely related to the normal degenerative process of the lumbar spine and become more common with age',
      ja: 'MRI で見られる、椎間板に接する椎体終板とその下の骨髄の変性による変化。腰椎の普通の変性の過程と深く関係し、年齢とともに多くなる',
    },
    asymptomatic: {
      zh: '在没有椎间盘退变的无症状人群中不常见。它与腰痛的关系目前仍不清楚，其意义仍有争议',
      en: 'Uncommon in people without symptoms who have no disc degeneration. How they relate to low back pain is still unclear, and their significance is debated',
      ja: '椎間板の変性がない症状のない人では少ない。腰痛との関係はまだはっきりせず、意味については議論が続いている',
    },
    grades: [
      {
        label: { zh: '1 型', en: 'Type 1', ja: '1 型' },
        meaning: { zh: '代表骨髓水肿和炎症', en: 'Represents bone marrow oedema and inflammation', ja: '骨髄の浮腫と炎症を表す' },
      },
      {
        label: { zh: '2 型', en: 'Type 2', ja: '2 型' },
        meaning: {
          zh: '正常的红骨髓转变为黄色脂肪骨髓，与骨髓缺血有关',
          en: 'Normal red marrow has turned into yellow fatty marrow, linked to reduced blood supply to the marrow',
          ja: '正常な赤い骨髄が黄色い脂肪の骨髄に変わった状態で、骨髄の血流不足と関係する',
        },
      },
      {
        label: { zh: '3 型', en: 'Type 3', ja: '3 型' },
        meaning: { zh: '被认为代表软骨下骨硬化', en: 'Thought to represent hardening (sclerosis) of the bone beneath the endplate', ja: '終板の下の骨の硬化を表すと考えられている' },
      },
      {
        label: { zh: '混合型', en: 'Mixed types', ja: '混合型' },
        meaning: {
          zh: '也有 1/2 型、2/3 型混合的报告，提示不同类型可以随时间相互转变',
          en: 'Mixed type 1/2 and 2/3 changes have been reported, suggesting the types can convert from one to another over time',
          ja: '1/2 型や 2/3 型の混合も報告されており、型が時間とともに移り変わりうることを示している',
        },
      },
    ],
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上{level}的 Modic 改变是哪一型？和我现在的腰痛有关吗？'],
      en: ['What type are the Modic changes at {level}, and are they related to my current back pain?'],
      ja: ['報告書の{level}のモディック変化は何型ですか？今の腰痛と関係がありますか？'],
    },
  },
  {
    id: 'lbCaudaCompression',
    map: 'lowBack',
    modality: ['mri'],
    name: { zh: '马尾受压', en: 'Cauda equina compression', ja: '馬尾の圧迫' },
    meaning: {
      zh: '急性马尾综合征少见，但属于需要立即治疗的急症：神经受压严重时，会出现会阴部麻木、大小便失控，腿部无力甚至不能走路；出现这些症状时可能需要急诊手术',
      en: 'Acute cauda equina syndrome is rare but is a medical emergency that needs prompt treatment: if the nerves are severely compressed, there can be numbness in the private area, loss of bladder or bowel control, and leg weakness or being unable to walk; these symptoms may need emergency surgery',
      ja: '急性の馬尾症候群はまれだが、すぐに治療が必要な緊急事態。神経の圧迫が強いと、陰部のしびれ、排尿・排便のコントロールの喪失、脚の脱力や歩けないことが起こり、これらの症状があれば緊急手術が必要になることがある',
    },
    alertFlag: 'caudaEquina',
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告提到马尾受压：我需要立即去急诊吗？'],
      en: ['My report mentions cauda equina compression: do I need to go to the emergency department now?'],
      ja: ['報告書に馬尾の圧迫とあります。すぐに救急を受診すべきですか？'],
    },
  },

  // ================= 颈部 =================
  {
    id: 'nDegeneration',
    map: 'neck',
    modality: ['xray', 'mri'],
    name: { zh: '颈椎退行性改变 / 骨赘 / 椎间盘膨出（颈椎退变，无症状时不等于临床颈椎病）', en: 'Cervical degenerative changes / bone spurs / disc bulge (spondylosis findings; asymptomatic findings do not equal clinical disease)', ja: '頸椎の変性・骨棘・椎間板の膨隆（画像上の変化、無症状なら臨床的頸椎症とは限らない）' },
    meaning: {
      zh: '随年龄增长，椎间盘高度降低并开始膨出；椎间盘的退行性改变常被称为关节炎或颈椎病，是正常老化的一部分',
      en: 'As discs age they lose height and begin to bulge; degenerative changes in the discs are often called arthritis or spondylosis, and are a normal part of ageing',
      ja: '椎間板は加齢とともに高さが減り、膨らみ始める。椎間板の変性は関節炎や頸椎症と呼ばれることが多く、加齢の一部',
    },
    asymptomatic: {
      zh: '很多人有颈椎退变却没有任何症状；中老年人近半数有椎间盘磨损和神经受压却不痛',
      en: 'Many people with spondylosis have no symptoms; nearly half of middle-aged and older people have worn discs and pinched nerves without pain',
      ja: '頸椎症があっても症状のない人は多い。中高年の約半数は椎間板のすり減りや神経の圧迫があっても痛まない',
    },
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上的颈椎退变和我的症状有关系吗，还是只是常见的老化？'],
      en: ['Are the degenerative changes on my report related to my symptoms, or just common ageing?'],
      ja: ['報告書の頸椎の変性は症状と関係していますか、それとも一般的な老化ですか？'],
    },
  },
  {
    id: 'nDiscHerniation',
    map: 'neck',
    modality: ['mri'],
    // 膨出归在上面的“退变”用语里
    name: { zh: '颈椎间盘突出', en: 'Cervical disc herniation', ja: '頸椎椎間板ヘルニア' },
    meaning: {
      zh: '突出的椎间盘向椎管方向膨出，压迫敏感的神经根，引起该神经支配区域的疼痛和无力',
      en: 'A herniated disc bulging towards the spinal canal presses on the sensitive nerve root, causing pain and weakness in the area the nerve supplies',
      ja: 'ヘルニアになった椎間板が脊柱管の方へ膨らみ、敏感な神経根を圧迫して、その神経が受け持つ範囲に痛みや脱力を起こす',
    },
    asymptomatic: {
      zh: '中老年人近半数有椎间盘磨损和神经受压却没有疼痛',
      en: 'Nearly half of middle-aged and older people have worn discs and pinched nerves that do not cause pain',
      ja: '中高年の約半数は椎間板のすり減りや神経の圧迫があっても痛みがない',
    },
    typical: {
      zh: '疼痛从颈部沿受损神经支配的区域往手臂下传；手指或手刺痛',
      en: 'Pain from the neck travelling down the arm in the area served by the affected nerve; tingling in the fingers or hand',
      ja: '首から、影響を受けた神経が受け持つ範囲に沿って腕に下りる痛み。指や手のピリピリ感',
    },
    typicalZones: ['neckUpperTrap'],
    typicalRadiation: ['upperArm', 'forearm', 'fingers'],
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上{level}{side}的椎间盘突出，和我手臂症状的范围对得上吗？'],
      en: ['Does the {side} disc herniation at {level} match where my arm symptoms are?'],
      ja: ['報告書の{level}{side}の椎間板ヘルニアは、腕の症状の範囲と合っていますか？'],
    },
  },
  {
    id: 'nForaminalStenosis',
    map: 'neck',
    modality: ['xray', 'ct', 'mri'],
    name: { zh: '椎间孔狭窄', en: 'Foraminal narrowing', ja: '椎間孔狭窄' },
    meaning: {
      zh: '神经根从脊髓分出后，经椎骨侧方的开口（椎间孔）穿出；骨赘增生或退行性改变导致椎间孔容积减少，压迫单侧神经根，可引起沿手臂单侧放射的疼痛、麻木或肌无力（根性痛），与中央椎管狭窄导致脊髓受压不同',
      en: 'Nerve roots branch out from the spinal cord through openings (foramen) in the sides of the vertebrae; arthritic change or osteophytes reduce foraminal volume, leading to direct root compression and dermatomal radiating pain, numbness, or weakness in the arm, distinct from central canal stenosis which compresses the spinal cord',
      ja: '神経根は脊髄から分かれ、椎骨の横の開口部（椎間孔）を通って出ます。骨棘や加齢性変化で椎間孔が狭くなると神経根が圧迫され、片側の腕に放散する痛みやしびれ、脱力（神経根症）を生じます。脊髄そのものが圧迫される中心性脊柱管狭窄とは異なります',
    },
    typicalRadiation: ['upperArm', 'forearm', 'fingers'],
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告上{level}{side}的椎间孔狭窄，和我手臂症状的一侧对得上吗？'],
      en: ['Does the {side} foraminal narrowing at {level} match the side of my arm symptoms?'],
      ja: ['報告書の{level}{side}の椎間孔狭窄は、腕の症状の側と合っていますか？'],
    },
  },
  {
    id: 'nStraightening',
    map: 'neck',
    modality: ['xray', 'mri'],
    name: { zh: '颈椎生理曲度变直（颈椎前凸减少）', en: 'Straightening of the neck curve (loss of cervical lordosis)', ja: '頸椎の生理的前弯の消失（ストレートネック）' },
    meaning: {
      zh: '颈椎正常向前的弧度变小，表现为颈椎变直，甚至弧度反向；这一表现在多大程度上与症状有关，目前还没有定论',
      en: 'The normal forward curve of the neck is reduced, so the neck looks straight or the curve is even reversed; how far this finding contributes to symptoms is still uncertain',
      ja: '首の骨の本来の前向きのカーブが小さくなり、まっすぐに見える、あるいはカーブが逆になっている状態。この所見が症状にどの程度関係するかは、まだはっきりしていない',
    },
    verifyQuestions: {
      zh: ['报告上的颈椎曲度变直，和我的症状有关吗？', '需要因为这一点做什么处理吗？'],
      en: ['Is the straightening of my neck curve related to my symptoms?', 'Does it need any treatment on its own?'],
      ja: ['報告書のストレートネックは、私の症状と関係がありますか？', 'これ自体に治療は必要ですか？'],
    },
  },
  {
    id: 'nCordCompression',
    map: 'neck',
    modality: ['mri'],
    name: { zh: '脊髓受压 / 脊髓信号改变', en: 'Spinal cord compression / cord signal change', ja: '脊髄の圧迫・脊髄の信号変化' },
    meaning: {
      zh: '颈部脊髓因退行性改变受压，称为脊髓型颈椎病；MRI 可显示脊髓受压',
      en: 'Compression of the spinal cord in the neck from wear-and-tear changes is called cervical spondylotic myelopathy; MRI can show cord compression',
      ja: '加齢変化で首の脊髄が圧迫される状態を頸椎症性脊髄症と呼ぶ。MRI で脊髄の圧迫がわかる',
    },
    alertFlag: 'neuroDeficit',
    hasLevel: true,
    verifyQuestions: {
      zh: ['报告提到{level}脊髓受压：需要多快见脊柱专科医生？', '我的手部和走路情况需要做哪些检查？'],
      en: ['My report mentions cord compression at {level}: how soon should I see a spine specialist?', 'What checks do my hands and walking need?'],
      ja: ['報告書に{level}の脊髄の圧迫とあります。どのくらい早く脊椎の専門医にかかるべきですか？', '手や歩き方についてどんな検査が必要ですか？'],
    },
  },
];

export const IMAGING_MAP = Object.fromEntries(IMAGING_TERMS.map(t => [t.id, t])) as Record<string, ImagingTerm>;
