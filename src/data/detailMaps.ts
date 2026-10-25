// 精细地图内容（2026-10-22：阶段 1 膝部、阶段 2 腰部、阶段 3 颈部）。设计见 docs/detail-map-design.md。
// 每条医学文字的出处在 detailEvidence.ts，键由 detailCitationKeys() 生成，测试保证不遗漏。
// 鉴别项顺序固定（数据顺序），不表示可能性；页面不随用户回答排序、筛选或汇总。
import type { Consideration, DetailMap, L, RetiredDetailZone } from './types';

const KNEE_CONSIDERATIONS: Consideration[] = [
  {
    id: 'pfps',
    name: {
      zh: '髌股疼痛综合征（膝盖骨周围和后方的疼痛）',
      en: 'Patellofemoral pain syndrome (pain around and behind the kneecap)',
      ja: '膝蓋大腿疼痛症候群（膝のお皿のまわり・裏側の痛み）',
    },
    supporting: [
      {
        text: {
          zh: '膝前方钝痛，通常逐渐出现，常与活动有关',
          en: 'A dull, aching pain at the front of the knee that usually begins gradually and is often activity-related',
          ja: '膝の前の鈍い痛みで、たいてい徐々に始まり、活動と関係することが多い',
        },
        matches: ['onset:gradual'],
      },
      {
        text: {
          zh: '上下楼、跑、跳、下蹲等反复屈膝的活动时疼痛',
          en: 'Pain during activities that repeatedly bend the knee, such as climbing stairs, running, jumping or squatting',
          ja: '階段の昇り降り・走る・跳ぶ・しゃがむなど、膝を繰り返し曲げる動作で痛む',
        },
        matches: ['features:stairsSquat', 'features:runJump'],
      },
      {
        text: {
          zh: '屈膝久坐后（如看电影、坐车、坐飞机）膝前方疼痛',
          en: 'Pain at the front of the knee after sitting for a long time with the knees bent (cinema, car, plane)',
          ja: '膝を曲げて長く座った後（映画館・車・飛行機など）に膝の前が痛む',
        },
        matches: ['features:afterSitting'],
      },
    ],
    against: {
      zh: ['受伤后膝盖不稳、站起时打软腿、伸不直：需要考虑韧带、肌腱、半月板撕裂或软骨损伤'],
      en: ['Instability, giving way when standing or being unable to straighten the knee after an injury point towards a torn ligament, tendon or meniscus, or cartilage damage'],
      ja: ['けがの後に膝が不安定・立つとガクッとなる・伸ばせない場合は、靱帯・腱・半月板の断裂や軟骨の損傷を考える必要がある'],
    },
    clinicianTests: [
      {
        name: { zh: '膝前方和髌骨的按压检查', en: 'Pressing on the front of the knee and kneecap', ja: '膝の前とお皿の圧迫による診察' },
        purpose: {
          zh: '确定疼痛的确切位置；医生也可能观察下蹲、跳、弓步时的表现',
          en: 'Finds the exact location of the pain; the doctor may also watch you squat, jump or lunge',
          ja: '痛む正確な場所を確かめる。しゃがむ・跳ぶ・ランジの動作を見ることもある',
        },
      },
    ],
    verifyQuestions: {
      zh: ['我的疼痛是在膝盖骨周围，还是在关节缝或肌腱上？', '髋部和大腿前侧肌肉的力量需要评估吗？'],
      en: ['Is my pain around the kneecap, or on the joint line or a tendon?', 'Should the strength of my hip and front-thigh muscles be assessed?'],
      ja: ['痛みはお皿のまわりですか、それとも関節の境目や腱ですか？', '股関節や太もも前の筋力を評価する必要はありますか？'],
    },
  },
  {
    id: 'patellarTendinitis',
    name: {
      zh: '髌腱炎（“跳跃膝”，膝盖骨下方的肌腱）',
      en: "Patellar tendinitis (\"jumper's knee\", the tendon below the kneecap)",
      ja: '膝蓋腱炎（「ジャンパー膝」、お皿の下の腱）',
    },
    supporting: [
      {
        text: {
          zh: '膝盖骨和小腿骨之间疼痛，常由反复跑、跳引起',
          en: 'Pain between the kneecap and shin, often caused by repetitive running or jumping',
          ja: 'お皿とすねの骨の間の痛みで、走る・跳ぶの繰り返しで起こることが多い',
        },
        matches: ['features:runJump'],
      },
    ],
    against: {
      zh: ['受伤时有撕裂感或“啪”的一声，之后伸不直膝盖：需要考虑髌腱撕裂'],
      en: ['A tearing or popping sensation followed by being unable to straighten the knee points towards a patellar tendon tear'],
      ja: ['けがの時に裂ける感じや「ポン」という音があり、その後膝を伸ばせない場合は膝蓋腱断裂を考える必要がある'],
    },
    clinicianTests: [],
    verifyQuestions: {
      zh: ['我的情况是肌腱炎，还是需要排除肌腱撕裂？', '跑跳训练量需要怎样调整？'],
      en: ['Is this tendinitis, or does a tendon tear need to be ruled out?', 'How should my running and jumping load be adjusted?'],
      ja: ['腱炎ですか、それとも腱の断裂を除外する必要がありますか？', '走る・跳ぶ運動の量をどう調整すればよいですか？'],
    },
  },
  {
    id: 'osgood',
    name: {
      zh: '胫骨结节骨软骨炎（Osgood-Schlatter 病，青少年膝盖骨下方疼痛）',
      en: "Osgood-Schlatter's disease (pain below the kneecap in young people)",
      ja: 'オスグッド・シュラッター病（若年者のお皿の下の痛み）',
    },
    supporting: [
      {
        text: {
          zh: '青少年和年轻人，膝盖骨下方疼痛和肿胀',
          en: 'Teenagers and young adults with pain and swelling below the kneecap',
          ja: '10代〜若年成人で、お皿の下の痛みと腫れがある',
        },
        matches: ['age:under18'],
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [],
    verifyQuestions: {
      zh: ['在生长期，运动量需要怎样调整？'],
      en: ['How should sport be adjusted while still growing?'],
      ja: ['成長期の間、運動量をどう調整すればよいですか？'],
    },
  },
  {
    id: 'patellarTendonTear',
    name: {
      zh: '髌腱撕裂（部分或完全）',
      en: 'Patellar tendon tear (partial or complete)',
      ja: '膝蓋腱断裂（部分または完全）',
    },
    supporting: [
      {
        text: {
          zh: '撕裂时常有撕裂感或“啪”的一声，随后疼痛、肿胀，可能伸不直膝盖',
          en: 'A tearing or popping sensation, followed by pain and swelling; you may not be able to straighten the knee',
          ja: '断裂時に裂ける感じや「ポン」という感覚があり、その後痛みと腫れが出て、膝を伸ばせないことがある',
        },
        matches: ['onset:injury', 'features:pop'],
      },
      {
        text: {
          zh: '摔倒时膝前方受到直接撞击，或屈膝落地、起跳时',
          en: 'A direct blow to the front of the knee from a fall, or landing from or pushing off into a jump with the knee bent',
          ja: '転倒で膝の前を直接打った時や、膝を曲げて着地・踏み切りをした時',
        },
        matches: ['onset:injury'],
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [
      {
        name: { zh: '伸膝检查', en: 'Knee extension test', ja: '膝伸展テスト' },
        purpose: {
          zh: '检查能否主动伸直膝盖，用于判断髌腱是否撕裂',
          en: 'Checks whether you can straighten the knee, to help diagnose a patellar tendon tear',
          ja: '膝を自分で伸ばせるかを調べ、膝蓋腱断裂の診断に役立てる',
        },
      },
    ],
    imaging: {
      zh: '完全撕裂常可在侧位 X 线上看出（膝盖骨移位）；MRI 能显示撕裂的程度和位置',
      en: 'Complete tears can often be seen on a side-view X-ray (the kneecap moves out of place); MRI shows how much is torn and where',
      ja: '完全断裂は側面からの X 線でわかることが多い（お皿の位置がずれる）。MRI で断裂の程度と場所がわかる',
    },
    verifyQuestions: {
      zh: ['我需要拍 X 线或 MRI 来排除撕裂吗？', '如果需要手术，什么时候做比较好？'],
      en: ['Do I need an X-ray or MRI to rule out a tear?', 'If surgery is needed, how soon should it be done?'],
      ja: ['断裂を除外するために X 線や MRI が必要ですか？', '手術が必要な場合、いつ行うのがよいですか？'],
    },
  },
  {
    id: 'quadTendonTear',
    name: {
      zh: '股四头肌腱撕裂（膝盖骨上缘的肌腱部分或完全撕裂）',
      en: 'Quadriceps tendon tear (a partial or complete tear of the tendon at the top of the kneecap)',
      ja: '大腿四頭筋腱断裂（お皿の上端につながる腱の部分断裂または完全断裂）',
    },
    supporting: [
      {
        text: {
          zh: '撕裂时常有撕裂感或“啪”的一声，随后疼痛、肿胀，可能伸不直膝盖',
          en: 'A tearing or popping sensation, followed by pain and swelling; you may not be able to straighten the knee',
          ja: '断裂時に裂ける感じや「ポン」という感覚があり、その後痛みと腫れが出て、膝を伸ばせないことがある',
        },
        matches: ['onset:injury', 'features:pop'],
      },
      {
        text: {
          zh: '脚着地、膝半屈时腿部承受很大负荷（如跳起后落地不稳），或摔倒、膝前方受到直接撞击',
          en: 'A heavy load on the leg with the foot planted and the knee partly bent (such as an awkward landing from a jump), or a fall or direct blow to the front of the knee',
          ja: '足を着いて膝を少し曲げた状態で脚に大きな負荷がかかった時（ジャンプ後の着地の失敗など）、または転倒や膝の前への直接の衝撃',
        },
        matches: ['onset:injury'],
      },
      {
        text: {
          zh: '膝盖骨上缘出现凹陷，膝盖骨可能下垂',
          en: 'A dent at the top of the kneecap where the tendon tore; the kneecap may sag or droop',
          ja: '腱が切れたお皿の上端にくぼみができ、お皿が下がることがある',
        },
      },
      {
        text: {
          zh: '膝盖打软，走路困难',
          en: 'Difficulty walking because the knee buckles or gives way',
          ja: '膝がガクッと崩れて歩きにくい',
        },
        matches: ['features:givingWay'],
      },
      {
        text: {
          zh: '多见于参加跑步或跳跃运动的中年人',
          en: 'Most often in middle-aged people who play running or jumping sports',
          ja: '走る・跳ぶスポーツをする中年の人に多い',
        },
      },
      {
        text: {
          zh: '肌腱变弱的因素：股四头肌腱炎、使用糖皮质激素、氟喹诺酮类抗生素，以及慢性肾衰竭、痛风、类风湿关节炎、糖尿病等慢性病',
          en: 'Things that weaken the tendon: quadriceps tendinitis, corticosteroid use, fluoroquinolone antibiotics, and chronic diseases such as kidney failure, gout, rheumatoid arthritis and diabetes',
          ja: '腱を弱める要因：大腿四頭筋腱炎、副腎皮質ステロイドの使用、フルオロキノロン系抗菌薬、慢性腎不全・痛風・関節リウマチ・糖尿病などの慢性疾患',
        },
      },
    ],
    against: {
      zh: ['疼痛在膝盖骨下方（膝盖骨和小腿骨之间）时，更要考虑髌腱的问题'],
      en: ['Pain below the kneecap (between the kneecap and the shinbone) points more towards the patellar tendon'],
      ja: ['痛みがお皿の下（お皿とすねの骨の間）にある場合は、膝蓋腱の問題をより考える'],
    },
    clinicianTests: [
      {
        name: { zh: '伸膝检查', en: 'Knee extension test', ja: '膝伸展テスト' },
        purpose: {
          zh: '检查能否主动伸直膝盖，用于判断股四头肌腱是否撕裂',
          en: 'Checks whether you can straighten the knee, to help diagnose a quadriceps tendon tear',
          ja: '膝を自分で伸ばせるかを調べ、大腿四頭筋腱断裂の診断に役立てる',
        },
      },
    ],
    imaging: {
      zh: '撕裂后膝盖骨移位、位置变低，侧位 X 线常能看出，完全撕裂常凭 X 线即可发现；查体通常已能判断，MRI 一般不必做，需要时用来看撕裂范围，或区分部分与完全撕裂',
      en: 'After a tear the kneecap moves out of place and sits lower, which a side-view X-ray often shows; complete tears can often be identified on X-ray alone. The examination is usually telling, so MRI is not typically needed, but it can show how much is torn or tell a partial from a complete tear',
      ja: '断裂するとお皿の位置がずれて低くなり、側面からの X 線でわかることが多く、完全断裂は X 線だけでわかることが多い。診察でたいてい判断できるため MRI は通常不要だが、断裂の範囲や部分断裂か完全断裂かを見分けるのに使われる',
    },
    verifyQuestions: {
      zh: ['查体时我能自己把膝盖伸直吗？', '我需要拍侧位 X 线吗？什么情况下需要 MRI？', '如果是完全撕裂，多快需要手术？'],
      en: ['On examination, can I straighten my knee by myself?', 'Do I need a side-view X-ray, and when would MRI be needed?', 'If it is a complete tear, how soon is surgery needed?'],
      ja: ['診察で自分で膝を伸ばせていますか？', '側面からの X 線は必要ですか？どんな場合に MRI が必要ですか？', '完全断裂の場合、どのくらい早く手術が必要ですか？'],
    },
  },
  {
    id: 'quadTendinitis',
    name: {
      zh: '股四头肌腱炎（膝盖骨上缘肌腱的炎症；会使肌腱变弱，也可能引起小撕裂）',
      en: 'Quadriceps tendinitis (inflammation of the tendon at the top of the kneecap; it weakens the tendon and may cause small tears)',
      ja: '大腿四頭筋腱炎（お皿の上端の腱の炎症。腱を弱め、小さな断裂を起こすこともある）',
    },
    supporting: [
      {
        text: {
          zh: '多见于跑步和做跳跃运动的人',
          en: 'Most common in people who run and play sports that involve jumping',
          ja: '走る人やジャンプを伴うスポーツをする人に多い',
        },
        matches: ['features:runJump'],
      },
    ],
    against: {
      zh: ['受伤时有撕裂感或“啪”的一声，之后伸不直膝盖：需要考虑股四头肌腱撕裂'],
      en: ['A tearing or popping sensation followed by being unable to straighten the knee points towards a quadriceps tendon tear'],
      ja: ['けがの時に裂ける感じや「ポン」という音があり、その後膝を伸ばせない場合は大腿四頭筋腱断裂を考える必要がある'],
    },
    clinicianTests: [],
    verifyQuestions: {
      zh: ['我的疼痛是在膝盖骨上缘的肌腱上吗？需要排除肌腱撕裂吗？', '跑跳训练量需要怎样调整？'],
      en: ['Is my pain on the tendon at the top of the kneecap, and does a tear need to be ruled out?', 'How should my running and jumping load be adjusted?'],
      ja: ['痛みはお皿の上端の腱にありますか？腱の断裂を除外する必要がありますか？', '走る・跳ぶ運動の量をどう調整すればよいですか？'],
    },
  },
  {
    id: 'aclTear',
    name: {
      zh: '前交叉韧带损伤（膝关节内部斜行的韧带，防止小腿骨向前滑出）',
      en: 'Anterior cruciate ligament (ACL) injury (the ligament running diagonally inside the knee that stops the shinbone sliding forwards)',
      ja: '前十字靱帯（ACL）損傷（膝の中を斜めに走り、すねの骨が前にずれるのを防ぐ靱帯）',
    },
    supporting: [
      {
        text: {
          zh: '急转、急停、跳起后落地不当或碰撞时受伤；多数没有直接撞到膝盖',
          en: 'Injured when changing direction rapidly, stopping suddenly, landing from a jump incorrectly or in a collision; most happen without a direct blow to the knee',
          ja: '急な方向転換・急停止・ジャンプの着地の失敗・衝突でけがをする。多くは膝を直接打たずに起こる',
        },
        matches: ['onset:injury'],
      },
      {
        text: {
          zh: '受伤时可能听到“啪”的一声，感觉膝盖一软',
          en: 'You might hear a popping noise and feel the knee give out from under you',
          ja: 'けがの時に「ポン」という音がして、膝がガクッと崩れる感じがすることがある',
        },
        matches: ['features:pop', 'features:givingWay'],
      },
      {
        text: {
          zh: '24 小时内膝盖肿起来',
          en: 'The knee swells within 24 hours',
          ja: '24 時間以内に膝が腫れる',
        },
        matches: ['features:swelling'],
      },
      {
        text: {
          zh: '肿痛消退后恢复日常活动，常会觉得膝盖更不稳',
          en: 'Returning to normal activities after the pain and swelling settle often makes the knee feel more unstable',
          ja: '痛みと腫れが引いた後に普段の活動に戻ると、膝の不安定感が強くなることが多い',
        },
        matches: ['features:givingWay'],
      },
    ],
    against: {
      zh: ['需要警惕：前交叉韧带损伤常同时伤到内侧副韧带和内、外侧半月板'],
      en: ['Watch for: ACL injuries often come with damage to the MCL and the inner and outer menisci'],
      ja: ['注意：ACL 損傷は内側側副靱帯や内側・外側半月板の損傷を伴うことが多い'],
    },
    clinicianTests: [
      {
        name: { zh: '与健侧对比的膝关节查体', en: 'Knee examination compared with the other knee', ja: '健側と比べる膝の診察' },
        purpose: {
          zh: '检查受伤膝关节的各个结构，并与没受伤的一侧比较；常能据此判断损伤',
          en: 'Checks all the structures of the injured knee and compares them with the uninjured knee; this is often enough to diagnose the injury',
          ja: 'けがをした膝のすべての構造を調べ、けがのない側と比べる。これで診断できることが多い',
        },
      },
    ],
    imaging: {
      zh: 'X 线不能直接显示韧带，但能发现韧带从骨头上拉下的小块骨片（撕脱骨折）；MRI 不是诊断前交叉韧带撕裂所必需，但能查看半月板、软骨等合并损伤和损伤程度',
      en: 'X-rays do not show ligament injuries but can show a small piece of bone pulled away where the ligament attaches (an avulsion fracture); MRI is not required to diagnose an ACL tear, but shows related injuries such as to the meniscus or cartilage, and how severe the injury is',
      ja: 'X 線では靱帯の損傷は直接見えないが、靱帯の付着部で骨のかけらがはがれたもの（裂離骨折）は見える。MRI は ACL 断裂の診断に必須ではないが、半月板や軟骨など合併する損傷と損傷の程度がわかる',
    },
    verifyQuestions: {
      zh: ['查体时我的膝关节稳定吗？和没受伤的一侧比怎样？', '有没有合并半月板或侧副韧带损伤？需要 MRI 吗？', '按我的活动需求，非手术治疗和手术应该怎么选？'],
      en: ['On examination, is my knee stable compared with the other side?', 'Is there related meniscus or collateral ligament damage, and do I need an MRI?', 'Given what I want to get back to, how should I choose between non-surgical treatment and surgery?'],
      ja: ['診察で膝は安定していますか？けがのない側と比べてどうですか？', '半月板や側副靱帯の損傷を合併していますか？MRI は必要ですか？', '私の目標とする活動を考えると、手術しない治療と手術をどう選べばよいですか？'],
    },
  },
  {
    id: 'meniscusTear',
    name: {
      zh: '半月板撕裂（关节内的“软骨垫”）',
      en: 'Meniscus tear (the cartilage cushions inside the joint)',
      ja: '半月板損傷（関節内のクッション）',
    },
    supporting: [
      {
        text: {
          zh: '急性撕裂多发生在运动中的扭转或变向',
          en: 'Acute tears often happen in sport, for example with a pivoting or cutting movement',
          ja: '急性の損傷はスポーツ中のひねりや方向転換で起こることが多い',
        },
        matches: ['onset:injury'],
      },
      {
        text: {
          zh: '膝盖卡住或交锁',
          en: 'Catching or locking of the knee',
          ja: '膝が引っかかる、ロックする',
        },
        matches: ['features:locking'],
      },
      {
        text: { zh: '膝盖打软腿的感觉', en: 'A sensation of the knee giving way', ja: '膝がガクッと崩れる感じ' },
        matches: ['features:givingWay'],
      },
      {
        text: {
          zh: '僵硬和肿胀，通常在 2–3 天内逐渐加重',
          en: 'Stiffness and swelling, which often build up gradually over 2 to 3 days',
          ja: 'こわばりと腫れが 2〜3 日かけて徐々に強くなることが多い',
        },
        matches: ['features:swelling'],
      },
      {
        text: {
          zh: '年龄较大时可能是退变性撕裂，从椅子上起身时的一次别扭扭转就可能引起',
          en: 'With age, degenerative tears become more likely; an awkward twist when getting up from a chair may be enough',
          ja: '年齢とともに変性による損傷が増え、椅子から立つ時の不自然なひねりでも起こりうる',
        },
        matches: ['age:45plus'],
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [
      {
        name: { zh: '关节线压痛检查', en: 'Joint-line tenderness', ja: '関節裂隙の圧痛の確認' },
        purpose: {
          zh: '检查半月板所在的关节缝有没有压痛，压痛常提示撕裂',
          en: 'Checks for tenderness along the joint line where the meniscus sits, which often indicates a tear',
          ja: '半月板のある関節の境目に圧痛があるかを調べる。圧痛は損傷を示すことが多い',
        },
      },
      {
        name: { zh: 'McMurray 试验', en: 'McMurray test', ja: 'マクマレーテスト' },
        purpose: {
          zh: '给半月板施加张力；有撕裂时可能出现疼痛、弹响或“咔哒”感',
          en: 'Puts tension on the meniscus; with a tear it may cause pain, clicking or a clunk',
          ja: '半月板に張力をかける。損傷があると痛み・クリック音・ガクッとした感覚が出ることがある',
        },
      },
    ],
    imaging: {
      zh: 'X 线看不到半月板撕裂，但可用于排除骨关节炎等其他原因；MRI 是诊断急性半月板撕裂的首选',
      en: 'An X-ray does not show a meniscus tear but can look for other causes such as osteoarthritis; MRI is the preferred test for acute meniscus tears',
      ja: 'X 線では半月板損傷は写らないが、変形性関節症など他の原因を調べられる。急性の半月板損傷は MRI が第一選択',
    },
    verifyQuestions: {
      zh: ['查体时关节缝有压痛吗？McMurray 试验结果怎样？', '我的情况需要做 MRI 吗？', '有没有卡住或肿胀，需要尽快处理吗？'],
      en: ['Was the joint line tender on examination, and what did the McMurray test show?', 'Do I need an MRI?', 'With locking or swelling, does this need prompt treatment?'],
      ja: ['診察で関節の境目に圧痛はありましたか？マクマレーテストの結果は？', 'MRI は必要ですか？', 'ロックや腫れがある場合、早めの対応が必要ですか？'],
    },
  },
  {
    id: 'collateralLigament',
    name: {
      zh: '侧副韧带损伤（内侧 MCL / 外侧 LCL）',
      en: 'Collateral ligament injury (MCL on the inside / LCL on the outside)',
      ja: '側副靱帯損傷（内側 MCL／外側 LCL）',
    },
    supporting: [
      {
        text: {
          zh: '扭转过快，或膝盖侧面受到直接撞击',
          en: 'Twisting too quickly, or a direct impact to the side of the knee',
          ja: '急なひねり、または膝の横への直接の衝撃',
        },
        matches: ['onset:injury'],
      },
      {
        text: {
          zh: '受伤时听到或感到“啪”的一声，膝盖可能打软腿',
          en: 'Hearing or feeling a "pop" at the time of injury; the knee may give out',
          ja: 'けがの時に「ポン」という音や感覚があり、膝が崩れることがある',
        },
        matches: ['features:pop', 'features:givingWay'],
      },
      {
        text: {
          zh: '膝盖侧面疼痛：MCL 损伤在内侧，LCL 损伤在外侧',
          en: 'Pain on the side of the knee: inside with an MCL injury, outside with an LCL injury',
          ja: '膝の横の痛み：MCL 損傷なら内側、LCL 損傷なら外側',
        },
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [
      {
        name: { zh: '与健侧膝关节对比检查', en: 'Comparison with the uninjured knee', ja: '健側の膝との比較による診察' },
        purpose: {
          zh: '检查受伤膝关节的各个结构，并与没受伤的一侧对比；大多数韧带损伤可以通过详细查体诊断',
          en: 'Checks all the structures of the injured knee against the uninjured knee; most ligament injuries can be diagnosed with a thorough examination',
          ja: 'けがをした膝の各構造を、けがをしていない膝と比べて調べる。靱帯損傷の多くは丁寧な診察で診断できる',
        },
      },
    ],
    imaging: {
      zh: 'X 线看不到韧带本身，但能看出韧带是否连带撕下一小块骨；MRI 对韧带显示最好',
      en: 'X-rays do not show the ligament itself but can show whether it pulled off a piece of bone; MRI gives the best view of the ligaments',
      ja: 'X 線では靱帯そのものは写らないが、骨のかけらがはがれたかはわかる。靱帯は MRI が最もよく写る',
    },
    verifyQuestions: {
      zh: ['韧带损伤是几级？膝关节稳定吗？', '需要佩戴铰链式护具吗？', '半月板或交叉韧带有没有同时受伤？'],
      en: ['What grade is the ligament injury, and is the knee stable?', 'Do I need a hinged knee brace?', 'Is the meniscus or a cruciate ligament also injured?'],
      ja: ['靱帯損傷のグレードは？膝は安定していますか？', 'ヒンジ付きの装具は必要ですか？', '半月板や十字靱帯も同時に損傷していませんか？'],
    },
  },
  {
    id: 'kneeOA',
    name: {
      zh: '膝骨关节炎',
      en: 'Knee osteoarthritis',
      ja: '変形性膝関節症',
    },
    supporting: [
      {
        text: { zh: '45 岁及以上', en: 'Aged 45 or over', ja: '45 歳以上' },
        matches: ['age:45plus'],
      },
      {
        text: {
          zh: '与活动有关的关节痛，没有晨僵或晨僵不超过 30 分钟',
          en: 'Activity-related joint pain with no morning stiffness, or stiffness lasting no longer than 30 minutes',
          ja: '活動に関係する関節痛があり、朝のこわばりがないか、あっても 30 分以内',
        },
      },
      {
        text: {
          zh: '疼痛通常随时间逐渐出现和加重',
          en: 'The pain usually develops gradually and worsens over time',
          ja: '痛みはたいてい徐々に出て、時間とともに強くなる',
        },
        matches: ['onset:gradual'],
      },
    ],
    against: {
      zh: ['关节又热又红、突然剧痛：需要考虑痛风或化脓性关节炎，应尽快就医'],
      en: ['A hot, red joint with sudden attacks of very bad pain points towards gout or septic arthritis and needs prompt care'],
      ja: ['関節が熱く赤く、突然ひどく痛む場合は痛風や化膿性関節炎を考え、早めの受診が必要'],
    },
    clinicianTests: [
      {
        name: { zh: '膝关节查体', en: 'Knee examination', ja: '膝の診察' },
        purpose: {
          zh: '观察关节有无肿胀、发热、发红，以及负重时是否疼痛',
          en: 'Looks for joint swelling, warmth or redness, and pain when weight is placed on the knee',
          ja: '関節の腫れ・熱感・赤み、体重をかけた時の痛みを確認する',
        },
      },
    ],
    imaging: {
      zh: 'NICE 指南：除非有不典型表现或提示其他诊断的表现，不常规用影像诊断骨关节炎。X 线可见关节间隙变窄、骨质改变和骨刺',
      en: 'NICE: do not routinely use imaging to diagnose osteoarthritis unless there are atypical features or features suggesting another diagnosis. X-rays may show narrowing of the joint space, bone changes and bone spurs',
      ja: 'NICE：典型的でない特徴や別の診断を示す特徴がない限り、変形性関節症の診断に画像検査をルーチンで使わない。X 線では関節のすき間の狭まり・骨の変化・骨のとげが見られることがある',
    },
    verifyQuestions: {
      zh: ['我的情况是否符合骨关节炎的临床诊断？还需要拍片吗？', '针对我的情况，运动治疗和体重管理该怎么安排？'],
      en: ['Does my situation meet the clinical diagnosis of osteoarthritis, or do I still need an X-ray?', 'How should exercise and weight management be arranged for me?'],
      ja: ['私の状態は変形性関節症の臨床診断に当てはまりますか？それとも X 線が必要ですか？', '私の場合、運動療法と体重管理をどう進めればよいですか？'],
    },
  },
  {
    id: 'pesAnserine',
    name: {
      zh: '鹅足滑囊炎（膝内侧下方的滑囊发炎）',
      en: 'Pes anserine bursitis (an inflamed bursa below the inner knee)',
      ja: '鵞足滑液包炎（膝の内側下方の滑液包の炎症）',
    },
    supporting: [
      {
        text: {
          zh: '膝内侧、关节下方约 5–7.5 厘米处逐渐出现的疼痛',
          en: 'Pain slowly developing on the inner side of the knee, about 2 to 3 inches (5–7.5 cm) below the joint',
          ja: '膝の内側、関節の約 5〜7.5 cm 下に徐々に出てくる痛み',
        },
        matches: ['onset:gradual'],
      },
      {
        text: { zh: '运动或上楼时加重', en: 'Pain increasing with exercise or climbing stairs', ja: '運動や階段を上る時に強くなる' },
        matches: ['features:stairsSquat'],
      },
      {
        text: {
          zh: '屈膝久坐后僵硬或疼痛',
          en: 'Stiffness or pain after sitting with the knees bent for a long time',
          ja: '膝を曲げて長く座った後のこわばりや痛み',
        },
        matches: ['features:afterSitting'],
      },
    ],
    against: {
      zh: ['症状可能与应力性骨折、内侧半月板撕裂或内侧副韧带扭伤相似，需要医生区分'],
      en: ['Symptoms can mimic a stress fracture, a medial meniscus tear or a medial collateral ligament sprain; a doctor needs to tell them apart'],
      ja: ['疲労骨折・内側半月板損傷・内側側副靱帯の捻挫と症状が似ることがあり、医師による区別が必要'],
    },
    clinicianTests: [
      {
        name: { zh: '膝关节查体和问诊', en: 'Knee examination and history', ja: '膝の診察と問診' },
        purpose: {
          zh: '区分鹅足滑囊炎和其他相似的问题',
          en: 'Tells pes anserine bursitis apart from other conditions with similar symptoms',
          ja: '鵞足滑液包炎と、症状の似た他の病気を区別する',
        },
      },
    ],
    verifyQuestions: {
      zh: ['疼痛是在关节缝上，还是在关节缝下方？', '需要排除应力性骨折或半月板问题吗？'],
      en: ['Is the pain on the joint line or below it?', 'Does a stress fracture or meniscus problem need to be ruled out?'],
      ja: ['痛みは関節の境目ですか、それともその下ですか？', '疲労骨折や半月板の問題を除外する必要がありますか？'],
    },
  },
  {
    id: 'itbSyndrome',
    name: {
      zh: '髂胫束综合征（大腿外侧的筋膜带摩擦膝外侧）',
      en: 'IT band syndrome (the band along the outer thigh irritated at the outer knee)',
      ja: '腸脛靱帯炎（太もも外側の帯が膝の外側でこすれる）',
    },
    supporting: [
      {
        text: {
          zh: '多见于跑步、骑车等需要反复屈膝的运动者',
          en: 'Common in runners, cyclists and others whose activities repeatedly flex the knee',
          ja: 'ランナーやサイクリストなど、膝を繰り返し曲げる運動をする人に多い',
        },
        matches: ['features:runJump'],
      },
      {
        text: {
          zh: '与活动有关的膝痛，休息后好转；膝外侧僵硬、酸痛或烧灼感',
          en: 'Activity-related knee pain that gets better with rest; stiffness, aching and burning on the outside of the knee',
          ja: '活動に関係し、休むと楽になる膝の痛み。膝の外側のこわばり・うずき・焼ける感じ',
        },
      },
      {
        text: {
          zh: '训练量或强度突然增加',
          en: 'A sudden increase in training volume and intensity',
          ja: '練習量や強度の急な増加',
        },
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [
      {
        name: { zh: 'Ober 试验', en: 'Ober test', ja: 'オーバーテスト' },
        purpose: {
          zh: '判断髂胫束的紧张程度',
          en: 'Helps judge how tight the IT band is',
          ja: '腸脛靱帯の張りの程度を判断する',
        },
      },
    ],
    imaging: {
      zh: 'X 线可用于排除关节炎等相似原因；MRI 可帮助排除其他软组织问题',
      en: 'An X-ray can rule out other causes such as arthritis; MRI can help rule out other soft-tissue conditions',
      ja: 'X 線は関節炎など似た原因の除外に、MRI は他の軟部組織の問題の除外に役立つ',
    },
    verifyQuestions: {
      zh: ['我的训练计划需要怎样调整？', '需要评估髋部和臀部肌肉力量吗？'],
      en: ['How should my training plan be adjusted?', 'Should my hip and buttock muscle strength be assessed?'],
      ja: ['練習計画をどう調整すればよいですか？', '股関節やお尻の筋力を評価する必要はありますか？'],
    },
  },
  {
    id: 'bakersCyst',
    name: {
      zh: '腘窝囊肿（Baker 囊肿，膝后方的积液包块）',
      en: "Baker's cyst (a fluid-filled lump behind the knee)",
      ja: 'ベーカー嚢腫（膝の裏の液体のたまったしこり）',
    },
    supporting: [
      {
        text: {
          zh: '膝盖后方有柔软的包块，站立时更明显',
          en: 'A soft lump at the back of the knee, which may be more visible when standing',
          ja: '膝の裏の柔らかいしこりで、立つとよりはっきりすることがある',
        },
      },
      {
        text: {
          zh: '可伴有膝或腿痛、膝部发紧或僵硬、屈膝困难；走路后可能加重',
          en: 'There may be knee or leg pain, tightness or stiffness and difficulty bending the knee; symptoms may be worse after walking',
          ja: '膝や脚の痛み、張り・こわばり、膝を曲げにくいことがあり、歩いた後に悪化することがある',
        },
      },
      {
        text: {
          zh: '成人多由其他膝关节问题引起，如膝关节损伤、骨关节炎或类风湿关节炎、痛风',
          en: 'In adults it usually follows another condition that damages the knee, such as an injury, osteoarthritis or rheumatoid arthritis, or gout',
          ja: '成人では、けが・変形性関節症や関節リウマチ・痛風など、他の膝の病気に続いて起こることが多い',
        },
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [
      {
        name: { zh: '腿部查体', en: 'Leg examination', ja: '脚の診察' },
        purpose: {
          zh: '检查腿部，并查找可能引起囊肿的其他膝关节问题',
          en: 'Examines the leg and checks for other conditions that could be causing the cyst',
          ja: '脚を診察し、嚢腫の原因となる他の病気がないか調べる',
        },
      },
    ],
    imaging: {
      zh: '医生可能安排超声或 MRI 检查',
      en: 'The doctor may arrange an ultrasound or MRI scan',
      ja: '医師が超音波検査や MRI を手配することがある',
    },
    verifyQuestions: {
      zh: ['引起囊肿的膝关节问题是什么？需要先处理它吗？', '需要做超声排除血栓吗？'],
      en: ['What knee problem is causing the cyst, and should that be treated first?', 'Do I need an ultrasound to rule out a blood clot?'],
      ja: ['嚢腫の原因となっている膝の問題は何ですか？先にそれを治療すべきですか？', '血栓を除外するための超音波検査は必要ですか？'],
    },
  },
  {
    id: 'kneeBursitis',
    name: {
      zh: '滑囊炎（关节周围的滑囊发炎）',
      en: 'Bursitis (an inflamed fluid-filled sac near the joint)',
      ja: '滑液包炎（関節近くの滑液包の炎症）',
    },
    supporting: [
      {
        text: {
          zh: '局部发热发红，跪地或屈膝时疼痛和肿胀加重',
          en: 'Warm and red; kneeling or bending makes the pain and swelling worse',
          ja: '熱を持って赤く、ひざまずく・膝を曲げると痛みと腫れが強くなる',
        },
        matches: ['features:swelling'],
      },
    ],
    against: {
      zh: ['发热或发冷、寒战：可能是感染，需要就医'],
      en: ['A high temperature or feeling hot, cold or shivery can mean infection and needs a doctor'],
      ja: ['発熱や寒気・震えがある場合は感染の可能性があり、受診が必要'],
    },
    clinicianTests: [
      {
        name: { zh: '关节穿刺抽液', en: 'Fluid sample (aspiration)', ja: '関節穿刺（液の採取）' },
        purpose: {
          zh: '用针抽取关节液，化验有无感染或痛风等',
          en: 'A needle sample of fluid is tested for infection and conditions such as gout',
          ja: '針で液を採り、感染や痛風などがないか調べる',
        },
      },
    ],
    verifyQuestions: {
      zh: ['需要抽液化验排除感染或痛风吗？'],
      en: ['Should fluid be tested to rule out infection or gout?'],
      ja: ['感染や痛風を除外するため、液を調べる必要がありますか？'],
    },
  },
];

const LOW_BACK_CONSIDERATIONS: Consideration[] = [
  {
    id: 'nonspecificLBP',
    name: {
      zh: '非特异性腰痛（肌肉、韧带劳损等，常找不到单一明确原因）',
      en: 'Non-specific low back pain (muscle or ligament strain and similar; often no single clear cause)',
      ja: '非特異的腰痛（筋肉・靱帯の負担など。はっきりした単一の原因が見つからないことが多い）',
    },
    supporting: [
      {
        text: {
          zh: '有时在搬东西、弯腰等特定动作后出现',
          en: 'It sometimes starts after a specific movement such as lifting or bending',
          ja: '持ち上げる・かがむなど特定の動作の後に始まることがある',
        },
        matches: ['onset:injury'],
      },
      {
        text: {
          zh: '活动引起的肌肉酸痛；肌肉和韧带纤维可能被过度拉伸或损伤',
          en: 'Muscle soreness from activity; muscle and ligament fibres can be overstretched or injured',
          ja: '活動による筋肉痛。筋肉や靱帯の線維が伸ばされすぎたり傷ついたりすることがある',
        },
      },
      {
        text: {
          zh: '疼痛时好时坏；可从腰延伸到臀部或髋外侧，但不往下到腿',
          en: 'Pain that comes and goes, with good and bad days; it may extend into the buttock or outer hip but not down the leg',
          ja: '良い日と悪い日がある波のある痛み。お尻や股関節の外側まで広がることはあるが、脚には下りない',
        },
        matches: ['radiation:buttock'],
      },
      {
        text: {
          zh: '通常几周内好转，但有时持续更久或反复',
          en: 'It usually improves within a few weeks but can last longer or keep coming back',
          ja: 'たいてい数週間で良くなるが、長引いたり繰り返したりすることもある',
        },
        matches: ['duration:lt6w'],
      },
    ],
    against: {
      zh: [
        '疼痛沿腿往下，甚至伴有麻木、刺痛或无力到脚：需要考虑坐骨神经痛',
        '休息后不缓解或夜间加重，或不明原因体重下降：需要就医排查',
      ],
      en: [
        'Pain down the leg, even with numbness, tingling or weakness reaching the foot, points towards sciatica',
        'Pain that does not improve with rest or is worse at night, or unexplained weight loss, needs a doctor',
      ],
      ja: [
        '痛みが脚に下り、しびれ・ピリピリ感・脱力が足まで及ぶ場合は坐骨神経痛を考える必要がある',
        '休んでも良くならない・夜に悪化する、または原因不明の体重減少がある場合は受診が必要',
      ],
    },
    clinicianTests: [
      {
        name: { zh: '背部和神经检查', en: 'Back and nerve examination', ja: '背中と神経の診察' },
        purpose: {
          zh: '按压背部检查压痛，观察前屈、后伸、侧弯是否受限或疼痛，并检查膝和踝反射、肌力和感觉，判断神经是否明显受影响',
          en: 'Checks for tender areas and limited or painful bending, and tests knee and ankle reflexes, strength and sensation to see whether nerves are seriously affected',
          ja: '押して痛む場所や、前後左右に曲げた時の制限・痛みを確認し、膝と足首の反射・筋力・感覚で神経が強く影響されていないかを調べる',
        },
      },
    ],
    imaging: {
      zh: 'NICE 指南：非专科门诊不常规做影像。X 线能看到骨折、退变、侧弯或畸形，但看不到椎间盘、肌肉或神经；MRI 能显示软组织、椎间盘突出或感染',
      en: 'NICE: do not routinely offer imaging in a non-specialist setting. X-rays show broken bones, ageing changes, curves or deformities but not discs, muscles or nerves; MRI shows soft tissues, disc herniation or infection',
      ja: 'NICE：専門外来以外では画像検査をルーチンで行わない。X 線は骨折・加齢変化・弯曲・変形を写すが、椎間板・筋肉・神経は写らない。MRI は軟部組織や椎間板ヘルニア・感染を写す',
    },
    verifyQuestions: {
      zh: ['我的情况属于非特异性腰痛吗？现在需要拍片吗？', '针对我的情况，运动和日常活动怎么安排？'],
      en: ['Is this non-specific low back pain, and do I need imaging now?', 'How should exercise and daily activity be arranged for me?'],
      ja: ['私の状態は非特異的腰痛ですか？今、画像検査は必要ですか？', '私の場合、運動と日常の活動をどう進めればよいですか？'],
    },
  },
  {
    id: 'sciatica',
    name: {
      zh: '坐骨神经痛（腰骶神经根受压或受刺激，常见原因为椎间盘突出）',
      en: 'Sciatica (an irritated or compressed nerve from the lower back; disc herniation is a common cause)',
      ja: '坐骨神経痛（腰から出る神経の圧迫・刺激。椎間板ヘルニアがよくある原因）',
    },
    supporting: [
      {
        text: {
          zh: '通常影响臀部和一侧腿的后方，常到脚和脚趾',
          en: 'Usually affects the bottom and the back of one leg, often including the foot and toes',
          ja: 'たいていお尻と片脚の裏側に出て、足や足の指まで及ぶことが多い',
        },
        matches: ['radiation:thigh', 'radiation:belowKnee', 'radiation:foot'],
      },
      {
        text: {
          zh: '腿后侧锐痛或烧灼痛；腿或脚麻木、刺痛',
          en: 'A sharp, burning pain down the back of the leg; numbness or tingling in the leg or foot',
          ja: '脚の裏側の鋭い痛みや焼ける痛み。脚や足のしびれ・ピリピリ感',
        },
        matches: ['features:numbness'],
      },
      {
        text: {
          zh: '活动、打喷嚏或咳嗽时加重',
          en: 'Pain may be worse when moving, sneezing or coughing',
          ja: '動く・くしゃみ・せきで痛みが強くなることがある',
        },
        matches: ['features:cough'],
      },
      {
        text: {
          zh: '可能也有腰痛，但通常没有腿痛严重',
          en: 'There may be back pain too, but it is usually not as bad as the leg pain',
          ja: '腰痛もあることがあるが、たいてい脚の痛みほど強くない',
        },
      },
      {
        text: {
          zh: '椎间盘突出可在搬、拉、弯腰或扭转后出现',
          en: 'A herniated disc may occur after lifting, pulling, bending or twisting',
          ja: '椎間板ヘルニアは持ち上げる・引く・かがむ・ひねる動作の後に起こることがある',
        },
        matches: ['onset:injury'],
      },
    ],
    against: {
      zh: [
        '只有腰痛、没有腿部症状时，通常不是坐骨神经痛',
        '双侧坐骨神经痛、生殖器或肛门周围麻木、大小便控制异常：可能是严重的腰椎问题，需要立即急诊',
        '只痛到臀部或大腿时，也可能是躯体牵涉痛：来自椎间盘、小关节、肌肉等结构，多为钝痛、酸痛，范围较广、难以定位，不按神经分布；神经根痛则常为电击样、烧灼样或刺痛，向腿部放射。单凭位置或疼痛性质不能区分，需要医生检查',
      ],
      en: [
        'With back pain only and no leg symptoms, it is probably not sciatica',
        'Sciatica on both sides, numbness around the genitals or anus, or problems controlling the bladder or bowels may be a serious back problem needing emergency care',
        'Pain only in the buttock or thigh may also be somatic referred pain from structures such as discs, facet joints or muscles: usually dull and aching, spread over a wide area, hard to pinpoint and not following a nerve map. Nerve root pain is more often electric, burning or shooting and spreads down the leg. Location or type of pain alone cannot tell them apart; a doctor needs to examine you',
      ],
      ja: [
        '腰痛だけで脚の症状がなければ、たいてい坐骨神経痛ではない',
        '両側の坐骨神経痛、陰部や肛門のまわりのしびれ、排尿・排便のコントロールの異常は重い腰の病気の可能性があり、すぐに救急受診が必要',
        'お尻や太ももだけの痛みは、椎間板・椎間関節・筋肉などから来る体性関連痛のこともある。鈍い痛み・うずく痛みが多く、範囲が広く場所を特定しにくく、神経の分布に沿わない。神経根の痛みは電気が走る・焼ける・刺すような痛みが多く、脚に広がる。場所や痛みの性質だけでは区別できず、医師の診察が必要',
      ],
    },
    clinicianTests: [
      {
        name: { zh: '神经系统检查', en: 'Neurological examination', ja: '神経学的診察' },
        purpose: {
          zh: '检查有无肌力减弱或感觉减退，并检查膝、踝反射；神经根受压时反射可能消失',
          en: 'Looks for muscle weakness or loss of sensation and tests knee and ankle reflexes, which may be absent if a nerve root is compressed',
          ja: '筋力低下や感覚の低下がないかを調べ、膝と足首の反射を確認する。神経根が圧迫されていると反射が消えることがある',
        },
      },
      {
        name: { zh: '直腿抬高试验', en: 'Straight leg raise test', ja: '下肢伸展挙上テスト（SLR）' },
        purpose: {
          zh: '用于判断是否有椎间盘突出（尤其年轻患者）；腿痛延伸到膝以下是较强的提示',
          en: 'Helps predict a disc herniation, especially in younger patients; leg pain travelling below the knee is a strong sign',
          ja: '特に若い人で椎間板ヘルニアの有無を判断するのに役立つ。膝より下に響く脚の痛みは強い手がかりになる',
        },
      },
    ],
    imaging: {
      zh: 'MRI 可帮助确认诊断并了解哪条神经受影响；但并非所有椎间盘突出都会引起症状，影像结果需要与症状对照',
      en: 'MRI can help confirm the diagnosis and show which nerves are affected; but not all slipped discs cause symptoms, so scan findings need to be matched to symptoms',
      ja: 'MRI は診断の確認やどの神経が影響を受けているかを知るのに役立つ。ただし椎間板ヘルニアがすべて症状を起こすわけではなく、画像所見は症状と照らし合わせる必要がある',
    },
    verifyQuestions: {
      zh: ['神经检查和直腿抬高试验的结果怎样？', '我的情况需要做 MRI 吗？如果做了，结果和我的症状对得上吗？', '多久没有好转需要进一步处理？'],
      en: ['What did the nerve examination and straight leg raise show?', 'Do I need an MRI, and if I have one, do the findings match my symptoms?', 'How long before further treatment should be considered if it does not improve?'],
      ja: ['神経学的診察と SLR テストの結果はどうでしたか？', 'MRI は必要ですか？撮った場合、結果は私の症状と合っていますか？', 'どのくらい良くならなければ次の治療を考えますか？'],
    },
  },
  {
    id: 'spinalStenosis',
    name: {
      zh: '腰椎管狭窄',
      en: 'Lumbar spinal stenosis',
      ja: '腰部脊柱管狭窄症',
    },
    supporting: [
      {
        text: { zh: '多见于 60 岁以上', en: 'Most common in adults over 60', ja: '60 歳以上に多い' },
        matches: ['age:60plus'],
      },
      {
        text: {
          zh: '向前弯腰或坐下时感觉好些，站直或走路时通常加重',
          en: 'Often feels better when leaning forward or sitting down; standing up straight or walking usually makes the pain worse',
          ja: '前かがみや座ると楽になり、まっすぐ立つ・歩くと悪化することが多い',
        },
        matches: ['features:walkLeg'],
      },
      {
        text: {
          zh: '臀部或腿部麻木、刺痛，可伴烧灼痛',
          en: 'Numbness or tingling in the buttocks or legs, which may come with burning pain',
          ja: 'お尻や脚のしびれ・ピリピリ感があり、焼けるような痛みを伴うことがある',
        },
        matches: ['features:numbness'],
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [
      {
        name: { zh: '背部检查', en: 'Back examination', ja: '背中の診察' },
        purpose: {
          zh: '查看并按压背部检查压痛，观察前屈、后伸、侧弯时是否受限或疼痛',
          en: 'Looks at and presses on the back for tenderness, and checks bending forward, backward and to the sides for limitation or pain',
          ja: '背中を見て押し、痛む場所を確認する。前後左右に曲げた時の制限や痛みを調べる',
        },
      },
    ],
    imaging: {
      zh: '50 岁时多达 95% 的人脊柱有一定退变；X 线可见椎间隙变窄、骨刺等退变改变，MRI 可显示椎间盘、神经和脊髓',
      en: 'By age 50, up to 95% of people have some wear and tear in the spine. X-rays show ageing changes such as loss of disc height or bone spurs; MRI shows discs, nerves and the spinal cord',
      ja: '50 歳までに最大 95% の人に背骨の加齢変化がある。X 線では椎間板の高さの減少や骨のとげなどの変化が、MRI では椎間板・神経・脊髄が見える',
    },
    verifyQuestions: {
      zh: ['我的腿部症状和走路距离有关吗？需要做 MRI 吗？', '影像上的退变改变和我现在的症状有关系吗？'],
      en: ['Are my leg symptoms related to how far I walk, and do I need an MRI?', 'Are the wear-and-tear changes on imaging related to my current symptoms?'],
      ja: ['脚の症状は歩く距離と関係していますか？MRI は必要ですか？', '画像の加齢変化は今の症状と関係していますか？'],
    },
  },
  {
    id: 'axialSpA',
    name: {
      zh: '中轴型脊柱关节炎（包括强直性脊柱炎，炎症性背痛）',
      en: 'Axial spondyloarthritis (including ankylosing spondylitis; inflammatory back pain)',
      ja: '体軸性脊椎関節炎（強直性脊椎炎を含む。炎症性の腰痛）',
    },
    supporting: [
      {
        text: {
          zh: '多在青少年和年轻成人时开始',
          en: 'Tends to first develop in teenagers and young adults',
          ja: '10 代〜若年成人で始まることが多い',
        },
        matches: ['age:lt45'],
      },
      {
        text: {
          zh: '运动后好转，休息时不改善甚至加重',
          en: 'The pain gets better with exercise but does not improve, or gets worse, with rest',
          ja: '運動で痛みが軽くなり、休んでも良くならない、またはかえって悪化する',
        },
        matches: ['features:betterExercise'],
      },
      {
        text: {
          zh: '早上和夜间疼痛、僵硬更重，可能夜里反复痛醒',
          en: 'Pain and stiffness are worse in the morning and at night; you may wake regularly at night because of the pain',
          ja: '朝と夜に痛みとこわばりが強く、痛みで夜中に何度も目が覚めることがある',
        },
        matches: ['features:morningStiff'],
      },
      {
        text: { zh: '臀部周围疼痛', en: 'Pain around the buttocks', ja: 'お尻のまわりの痛み' },
        matches: ['radiation:buttock'],
      },
      {
        text: {
          zh: '症状逐渐出现，常经过数月或数年，可时好时坏',
          en: 'Symptoms develop gradually, usually over several months or years, and may come and go',
          ja: '症状は数か月〜数年かけて徐々に現れ、良くなったり悪くなったりすることがある',
        },
        matches: ['onset:gradual', 'duration:gt12w'],
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [
      {
        name: { zh: '风湿科评估', en: 'Rheumatology assessment', ja: 'リウマチ科での評価' },
        purpose: {
          zh: '全科医生怀疑时应转诊风湿科，进一步检查可包括血液和影像检查',
          en: 'If a GP suspects it, they should refer you to a rheumatologist; further tests may include blood tests and imaging',
          ja: 'かかりつけ医が疑った場合はリウマチ専門医へ紹介する。追加の検査には血液検査や画像検査が含まれることがある',
        },
      },
    ],
    imaging: {
      zh: 'X 线能看到脊柱改变时称为强直性脊柱炎；X 线看不到、但有时 MRI 能看到时，称为非放射学中轴型脊柱关节炎',
      en: 'When spinal changes can be seen on X-ray it is called ankylosing spondylitis; when they cannot be seen on X-ray but sometimes can on MRI, it is non-radiographic axial spondyloarthritis',
      ja: '背骨の変化が X 線で見える場合は強直性脊椎炎、X 線では見えず MRI で見えることがある場合は X 線基準を満たさない体軸性脊椎関節炎と呼ぶ',
    },
    verifyQuestions: {
      zh: ['我的背痛特点像炎症性背痛吗？需要转风湿科吗？', '需要查血或做 MRI 吗？'],
      en: ['Does my back pain fit an inflammatory pattern, and should I see a rheumatologist?', 'Do I need blood tests or an MRI?'],
      ja: ['私の腰痛は炎症性のパターンに当てはまりますか？リウマチ科を受診すべきですか？', '血液検査や MRI は必要ですか？'],
    },
  },
  {
    id: 'sijPain',
    name: {
      zh: '骶髂关节疼痛（脊柱底部骶骨与骨盆相接处）',
      en: 'Sacroiliac joint pain (where the base of the spine meets the pelvis)',
      ja: '仙腸関節痛（背骨の下端の仙骨と骨盤がつながる所）',
    },
    supporting: [
      {
        text: { zh: '下腰痛，通常只在一侧', en: 'Pain in the lower back, usually on one side only', ja: '腰の下の方の痛みで、たいてい片側だけ' },
      },
      {
        text: { zh: '髋部或更常见的臀部疼痛', en: 'Hip or, more commonly, buttock pain', ja: '股関節、より多くはお尻の痛み' },
        matches: ['radiation:buttock'],
      },
      {
        text: {
          zh: '弯腰或久坐后站起时不适；躺下时疼痛改善',
          en: 'Discomfort when bending over or standing after sitting for a long time; pain improves when lying down',
          ja: 'かがむ時や長く座った後に立つ時の不快感。横になると痛みが和らぐ',
        },
        matches: ['features:afterSitting'],
      },
      {
        text: {
          zh: '可由外伤引起，但更多是长期逐渐形成',
          en: 'It can follow an injury, but more often develops over a long period',
          ja: 'けがで起こることもあるが、長い期間をかけて生じることのほうが多い',
        },
        matches: ['onset:gradual'],
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [
      {
        name: { zh: '腿和髋的体位检查；骶髂关节注射', en: 'Moving the legs and hips; sacroiliac joint injection', ja: '脚と股関節を動かす診察・仙腸関節への注射' },
        purpose: {
          zh: '医生可能在不同体位活动你的腿和髋；也可能通过骶髂关节注射来准确定位疼痛来源',
          en: 'The doctor may move your legs and hips into different positions, and may use an injection into the joint to locate the pain accurately',
          ja: '医師が脚と股関節をさまざまな位置に動かして調べる。痛みの場所を正確に確かめるため関節に注射することもある',
        },
      },
    ],
    imaging: {
      zh: '可能需要拍 X 线或做 CT',
      en: 'You may need X-rays or a CT scan',
      ja: 'X 線や CT が必要になることがある',
    },
    verifyQuestions: {
      zh: ['疼痛来自骶髂关节还是腰椎？需要什么检查来区分？'],
      en: ['Is the pain coming from the sacroiliac joint or the lumbar spine, and what tests would tell them apart?'],
      ja: ['痛みは仙腸関節からですか、それとも腰椎からですか？区別するにはどんな検査が必要ですか？'],
    },
  },
  {
    id: 'spondylolisthesis',
    name: {
      zh: '腰椎滑脱（一节椎骨向前滑移）',
      en: 'Spondylolisthesis (a vertebra slipping forward)',
      ja: '腰椎すべり症（椎骨が前にずれる）',
    },
    supporting: [
      {
        text: {
          zh: '下腰痛，站立或行走时常加重，坐下或向前弯腰时缓解',
          en: 'Lower back pain, often worse when standing or walking and relieved when sitting or bending forward',
          ja: '腰の下の方の痛みで、立つ・歩くと悪化し、座る・前かがみで和らぐことが多い',
        },
        matches: ['features:walkLeg'],
      },
      {
        text: {
          zh: '疼痛扩散到臀部或大腿',
          en: 'Pain spreading to the bottom or thighs',
          ja: '痛みがお尻や太ももに広がる',
        },
        matches: ['radiation:buttock', 'radiation:thigh'],
      },
      {
        text: {
          zh: '大腿后侧肌肉（腘绳肌）紧张',
          en: 'Tight hamstrings (the muscles at the back of the thighs)',
          ja: '太もも裏の筋肉（ハムストリングス）の張り',
        },
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [
      {
        name: { zh: '背部检查和直腿抬高', en: 'Back examination and straight leg raise', ja: '背中の診察と下肢伸展挙上' },
        purpose: {
          zh: '检查背部；直腿抬高时，腘绳肌紧张或滑脱引起的坐骨神经痛会感到疼痛',
          en: 'Examines the back; raising the straight leg is painful with tight hamstrings or sciatica caused by spondylolisthesis',
          ja: '背中を診察する。脚を伸ばして上げると、ハムストリングスの張りやすべり症による坐骨神経痛がある場合に痛む',
        },
      },
    ],
    imaging: {
      zh: '可安排 X 线查看椎骨是否向前滑移；腿部疼痛、麻木或无力时可能做 MRI 等检查',
      en: 'An X-ray can show whether a vertebra has slipped forward; an MRI or other scans may be done if there is leg pain, numbness or weakness',
      ja: 'X 線で椎骨が前にずれているかを確認する。脚の痛み・しびれ・脱力がある場合は MRI などを行うことがある',
    },
    verifyQuestions: {
      zh: ['需要拍 X 线看椎骨有没有滑移吗？', '哪些活动需要暂时避免？'],
      en: ['Do I need an X-ray to check for a slipped vertebra?', 'Which activities should I avoid for now?'],
      ja: ['椎骨のずれを確認するために X 線は必要ですか？', '当面避けるべき活動はどれですか？'],
    },
  },
  {
    id: 'vertebralFracture',
    name: {
      zh: '椎体压缩性骨折（骨质疏松时）',
      en: 'Vertebral compression fracture (with osteoporosis)',
      ja: '椎体圧迫骨折（骨粗しょう症がある場合）',
    },
    supporting: [
      {
        text: {
          zh: '老年人腰背痛的常见原因',
          en: 'A common cause of back pain in older people',
          ja: '高齢者の腰背部痛のよくある原因',
        },
        matches: ['age:60plus'],
      },
      {
        text: {
          zh: '骨质疏松时，轻微外伤（如重重坐到硬椅子或马桶上、平地摔倒）就可能导致脊椎骨折',
          en: 'With osteoporosis, minor trauma such as sitting down hard on a chair or toilet, or a fall from standing, can break bones in the spine',
          ja: '骨粗しょう症があると、硬い椅子やトイレに強く座る・立った高さからの転倒などの軽いけがで背骨が折れることがある',
        },
        matches: ['onset:injury'],
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [],
    imaging: {
      zh: 'X 线可显示骨折、退变、侧弯或畸形',
      en: 'X-rays show broken bones, ageing changes, curves or deformities',
      ja: 'X 線で骨折・加齢変化・弯曲・変形がわかる',
    },
    verifyQuestions: {
      zh: ['需要拍 X 线排除骨折吗？', '需要检查骨密度吗？'],
      en: ['Do I need an X-ray to rule out a fracture?', 'Should my bone density be checked?'],
      ja: ['骨折を除外するために X 線は必要ですか？', '骨密度を調べる必要はありますか？'],
    },
  },
  {
    id: 'facetArthropathy',
    name: {
      zh: '小关节关节病（脊柱小关节的关节炎）',
      en: 'Facet arthropathy (arthritis in the small joints of the spine)',
      ja: '椎間関節症（背骨の小さな関節の関節炎）',
    },
    supporting: [
      {
        text: {
          zh: '主要症状是脊柱附近疼痛，通常在关节周围，也可扩散到附近部位',
          en: 'Pain near the spine is the main symptom; it usually affects the area around the joint but can spread nearby',
          ja: '主な症状は背骨の近くの痛みで、たいてい関節のまわりに出るが、近くに広がることもある',
        },
      },
      {
        text: {
          zh: '酸痛或锐痛，向后仰（后伸）和转身（旋转）时加重',
          en: 'Aching or sharp pain that gets worse with bending backwards (extension) and twisting (rotation)',
          ja: '鈍い痛みや鋭い痛みがあり、後ろに反る（伸展）・体をひねる（回旋）と悪化する',
        },
      },
      {
        text: {
          zh: '僵硬、活动受限，按压时有压痛',
          en: 'Stiffness, limited movement and tenderness when pressed',
          ja: 'こわばり、動かしにくさ、押すと痛む',
        },
      },
      {
        text: {
          zh: '常见原因包括年龄、外伤、关节过度使用、超重，以及反复后伸、扭转或搬抬姿势不当',
          en: 'Common reasons include age, injuries, joint overuse, excess weight, and repeated extension or twisting or poor lifting habits',
          ja: 'よくある原因は年齢、けが、関節の使いすぎ、体重過多、反る・ひねる動作の繰り返しや持ち上げ方の癖',
        },
      },
    ],
    against: {
      zh: ['少数情况下可引起脊髓受压或马尾综合征，表现可包括腿无力或大小便控制异常；出现时按上方危险信号处理'],
      en: ['In rare cases it can cause spinal cord compression or cauda equina syndrome, with signs such as leg weakness or problems controlling the bladder or bowels; if these appear, follow the warning signs above'],
      ja: ['まれに脊髄の圧迫や馬尾症候群を起こすことがあり、脚の脱力や排尿・排便のコントロールの異常が出ることがある。その場合は上の危険なサインに従う'],
    },
    clinicianTests: [
      {
        name: { zh: '查体：轻压脊柱', en: 'Examination: pressing gently on the spine', ja: '診察：背骨を軽く押す' },
        purpose: {
          zh: '询问症状和病史后，轻压脊柱寻找疼痛来源',
          en: 'After asking about symptoms and medical history, the doctor presses gently on the spine to find the source of pain',
          ja: '症状と病歴を聞いたあと、背骨を軽く押して痛みの出どころを探す',
        },
      },
      {
        name: { zh: '诊断性神经阻滞', en: 'Diagnostic nerve block', ja: '診断的神経ブロック' },
        purpose: {
          zh: '向支配该关节的神经注射麻醉药；药效期间疼痛减轻，说明疼痛来自小关节',
          en: 'A numbing medicine is injected near the nerves supplying the joint; if pain improves while it works, the facet joint is the cause',
          ja: 'その関節につながる神経に麻酔薬を注射する。効いている間に痛みが軽くなれば、椎間関節が原因と考えられる',
        },
      },
    ],
    imaging: {
      zh: 'CT 或 MRI 可以更清楚地显示小关节；不同医生使用的分级标准不同，不清楚报告含义时可以直接问',
      en: 'CT or MRI can show the joints more clearly; different doctors use different grading systems, so ask if you are not sure what the report means',
      ja: 'CT や MRI で関節をより詳しく見られる。医師によって使うグレード分類が違うので、報告書の意味がわからなければ直接聞く',
    },
    verifyQuestions: {
      zh: ['我的疼痛和小关节有关吗？是怎么判断的？', '向后仰、转身时更痛，和小关节有关吗？', '需要做影像检查或诊断性阻滞吗？'],
      en: ['Is my pain related to the facet joints, and how was that judged?', 'Is it related to the facet joints that bending back or twisting makes it worse?', 'Do I need imaging or a diagnostic block?'],
      ja: ['私の痛みは椎間関節と関係していますか？どのように判断しましたか？', '反る・ひねると痛みが強くなるのは椎間関節と関係がありますか？', '画像検査や診断的ブロックは必要ですか？'],
    },
  },
];

const NECK_CONSIDERATIONS: Consideration[] = [
  {
    id: 'nonspecificNeckPain',
    name: {
      zh: '常见的姿势性 / 劳损性颈痛（睡姿、伏案等）',
      en: 'Common postural or strain-related neck pain (sleeping position, desk work and similar)',
      ja: 'よくある姿勢・負担による首の痛み（寝姿勢・デスクワークなど）',
    },
    supporting: [
      {
        text: {
          zh: '睡觉时颈部卡在别扭的姿势',
          en: 'The neck becoming locked in an awkward position while sleeping',
          ja: '寝ている間に首が不自然な姿勢で固まる',
        },
        matches: ['onset:sleep'],
      },
      {
        text: {
          zh: '不良姿势，例如长时间坐在桌前',
          en: 'Bad posture, for example sitting at a desk for a long time',
          ja: '悪い姿勢、たとえば長時間机に向かっていること',
        },
        matches: ['features:desk'],
      },
      {
        text: {
          zh: '大多数颈痛只持续几周',
          en: 'Most neck pain only lasts a few weeks',
          ja: '首の痛みの多くは数週間でおさまる',
        },
        matches: ['duration:lt6w'],
      },
    ],
    against: {
      zh: ['伴有针刺感或手臂发凉等其他症状：可能是更严重的问题，需要就医'],
      en: ['Other symptoms such as pins and needles or a cold arm could mean something more serious and need a doctor'],
      ja: ['ピリピリ感や腕の冷えなど他の症状がある場合は、より重い問題の可能性があり受診が必要'],
    },
    clinicianTests: [],
    verifyQuestions: {
      zh: ['我的颈痛属于常见的姿势或劳损问题吗？', '针对我的情况，颈部活动练习和工作姿势怎么调整？'],
      en: ['Is my neck pain a common postural or strain problem?', 'How should neck exercises and my working posture be adjusted for me?'],
      ja: ['私の首の痛みはよくある姿勢や負担の問題ですか？', '私の場合、首の運動と仕事中の姿勢をどう調整すればよいですか？'],
    },
  },
  {
    id: 'cervicalSpondylosis',
    name: {
      zh: '颈椎病（颈椎退行性改变）',
      en: 'Cervical spondylosis (age-related changes in the neck)',
      ja: '頸椎症（首の骨の加齢による変化）',
    },
    supporting: [
      {
        text: { zh: '多见于 40 岁以上', en: 'Often in people over 40', ja: '40 歳以上に多い' },
        matches: ['age:40to59', 'age:60plus'],
      },
      {
        text: {
          zh: '颈肩痛或僵硬，时好时坏',
          en: 'Neck and shoulder pain or stiffness that can come and go',
          ja: '首と肩の痛みやこわばりで、良くなったり悪くなったりする',
        },
      },
      {
        text: {
          zh: '头痛常从颈后开始',
          en: 'Headaches that often start at the back of the neck',
          ja: '首の後ろから始まることが多い頭痛',
        },
        matches: ['features:headache'],
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [
      {
        name: { zh: '颈肩检查、反射和步态', en: 'Neck and shoulder examination, reflexes and walking', ja: '首と肩の診察・反射・歩き方' },
        purpose: {
          zh: '检查颈部和肩部，也可能检查反射并观察走路',
          en: 'Examines the neck and shoulders, and may test reflexes and watch you walk',
          ja: '首と肩を診察し、反射を調べたり歩き方を見たりすることもある',
        },
      },
    ],
    imaging: {
      zh: '可根据症状安排 X 线或其他检查。颈椎退变是正常老化的一部分，很多人没有症状；中老年人近半数有椎间盘磨损和神经受压却没有疼痛，影像改变需要与症状对照',
      en: 'X-rays or scans may be arranged depending on symptoms. Spondylosis is a normal part of ageing and many people have no symptoms; nearly half of middle-aged and older people have worn discs and pinched nerves without pain, so imaging changes need to be matched to symptoms',
      ja: '症状に応じて X 線などの検査を行うことがある。頸椎症は加齢の一部で、症状のない人も多い。中高年の約半数は椎間板のすり減りや神経の圧迫があっても痛みがなく、画像の変化は症状と照らし合わせる必要がある',
    },
    verifyQuestions: {
      zh: ['我的症状和颈椎退变有关吗？', '影像上的退变改变需要处理吗，还是只是常见的老化？'],
      en: ['Are my symptoms related to spondylosis?', 'Do the age-related changes on imaging need treatment, or are they just common ageing?'],
      ja: ['私の症状は頸椎症と関係していますか？', '画像の加齢変化は治療が必要ですか、それとも一般的な老化ですか？'],
    },
  },
  {
    id: 'cervicalRadiculopathy',
    name: {
      zh: '颈神经根病（颈部神经根受压或受刺激）',
      en: 'Cervical radiculopathy (a compressed or irritated nerve root in the neck)',
      ja: '頸部神経根症（首の神経根の圧迫・刺激）',
    },
    supporting: [
      {
        text: {
          zh: '疼痛从颈部开始，沿受损神经支配的区域往手臂下传，常为烧灼痛或锐痛',
          en: 'Pain starts at the neck and travels down the arm in the area served by the damaged nerve; it is usually burning or sharp',
          ja: '痛みは首から始まり、傷ついた神経が受け持つ範囲に沿って腕に下りる。焼けるような痛みや鋭い痛みが多い',
        },
        matches: ['radiation:upperArm', 'radiation:forearm', 'radiation:fingers'],
      },
      {
        text: {
          zh: '手指或手刺痛、针刺感',
          en: 'Tingling or pins and needles in the fingers or hand',
          ja: '指や手のピリピリ感・チクチク感',
        },
        matches: ['features:numbness'],
      },
      {
        text: {
          zh: '手臂、肩或手的肌肉无力；感觉减退或麻木',
          en: 'Weakness in the muscles of the arm, shoulder or hand; loss of sensation or numbness',
          ja: '腕・肩・手の筋力低下、感覚の低下やしびれ',
        },
        matches: ['features:weakness'],
      },
      {
        text: {
          zh: '颈部后仰、用力或转头时可能加重',
          en: 'Extending or straining the neck or turning the head may increase the pain',
          ja: '首を反らす・力む・頭を回すと痛みが強くなることがある',
        },
        matches: ['features:turnWorse'],
      },
      {
        text: {
          zh: '把手放在头顶时疼痛可能减轻',
          en: 'Some people find the pain eases when they place their hand on top of their head',
          ja: '手を頭の上に置くと痛みが和らぐ人もいる',
        },
        matches: ['features:handOnHead'],
      },
      {
        text: {
          zh: '疼痛也可出现在肩胛骨附近或肩胛骨内侧缘，常同时有手臂疼痛或麻木；疼痛分布因人而异',
          en: 'Pain can also be felt around the shoulder blade or along its inner edge, often with arm pain or numbness; where the pain goes varies from person to person',
          ja: '肩甲骨のまわりや肩甲骨の内側のふちに痛みが出ることもあり、腕の痛みやしびれを伴うことが多い。痛みの広がり方には個人差が大きい',
        },
      },
    ],
    against: { zh: [], en: [], ja: [] },
    clinicianTests: [
      {
        name: { zh: '颈、肩、手臂和手的检查', en: 'Examination of the neck, shoulder, arms and hands', ja: '首・肩・腕・手の診察' },
        purpose: {
          zh: '查找肌力减弱、感觉减退或反射变化；可能做一些颈部和手臂动作来诱发或缓解症状',
          en: 'Looks for muscle weakness, loss of sensation or reflex changes; certain neck and arm movements may be used to re-create or relieve symptoms',
          ja: '筋力低下・感覚の低下・反射の変化を調べる。首や腕の動きで症状を再現したり和らげたりすることがある',
        },
      },
      {
        name: { zh: '肌电图和神经传导检查', en: 'Electromyography and nerve conduction studies', ja: '筋電図・神経伝導検査' },
        purpose: {
          zh: '判断症状是否由脊神经根受压引起，并与肘、腕等处的神经受压等其他常见病区分',
          en: 'Helps determine whether symptoms come from pressure on spinal nerve roots, and distinguishes radiculopathy from other common conditions such as nerve compression at the elbow or wrist',
          ja: '症状が脊髄神経根の圧迫によるものかを判断し、肘や手首での神経の圧迫など他のよくある病気と区別する',
        },
      },
    ],
    imaging: {
      zh: 'MRI 可显示神经受压是否由椎间盘膨出或突出等软组织损伤引起；但中老年人近半数有椎间盘磨损和神经受压却没有疼痛，影像需与症状对照',
      en: 'MRI can show whether nerve compression is caused by soft-tissue damage such as a bulging or herniated disc; but nearly half of middle-aged and older people have worn discs and pinched nerves without pain, so imaging needs to be matched to symptoms',
      ja: 'MRI で神経の圧迫が椎間板の膨隆やヘルニアなど軟部組織の損傷によるものかがわかる。ただし中高年の約半数は椎間板のすり減りや神経の圧迫があっても痛みがなく、画像は症状と照らし合わせる必要がある',
    },
    verifyQuestions: {
      zh: ['检查发现哪条神经受影响？需要做 MRI 或肌电图吗？', '影像上的改变和我的手臂症状对得上吗？'],
      en: ['Which nerve seems to be affected, and do I need an MRI or nerve tests?', 'Do the imaging changes match my arm symptoms?'],
      ja: ['どの神経が影響を受けていると考えられますか？MRI や筋電図は必要ですか？', '画像の変化は腕の症状と合っていますか？'],
    },
  },
  {
    id: 'cervicalMyelopathy',
    name: {
      zh: '脊髓型颈椎病（颈部脊髓受压）',
      en: 'Cervical spondylotic myelopathy (compression of the spinal cord in the neck)',
      ja: '頸椎症性脊髄症（首の脊髄の圧迫）',
    },
    supporting: [
      {
        text: { zh: '多见于 40 岁以上', en: 'Commonly occurs over the age of 40', ja: '40 歳以上に多い' },
        matches: ['age:40to59', 'age:60plus'],
      },
      {
        text: {
          zh: '手臂、手指或手刺痛、麻木',
          en: 'Tingling or numbness in the arms, fingers or hands',
          ja: '腕・指・手のピリピリ感やしびれ',
        },
        matches: ['features:numbness'],
      },
      {
        text: {
          zh: '手部精细动作变差，如写字、扣扣子、吃饭困难',
          en: 'Trouble with precise hand movements such as handwriting, buttoning clothes or feeding yourself',
          ja: '字を書く・ボタンをとめる・食事をするなど、手の細かい動作が難しくなる',
        },
        matches: ['features:clumsy'],
      },
      {
        text: {
          zh: '走路困难或容易摔倒；不是天旋地转的眩晕',
          en: 'Trouble walking or falling; there is no spinning sensation or vertigo',
          ja: '歩きにくい、転びやすい。ぐるぐる回るめまいはない',
        },
        matches: ['features:unsteady'],
      },
    ],
    against: {
      zh: [
        '新出现走路困难、突然动作不协调（如扣扣子困难）或大小便失控：需要立即急救',
        '单纯颈后部或斜方肌负重相关酸痛，无手臂放射痛，步态完全正常且无手部笨拙等上运动神经元体征，更符合轴性肌筋膜劳损而非脊髓病',
      ],
      en: [
        'New problems walking, a sudden lack of co-ordination (such as buttoning a shirt) or loss of bladder or bowel control need emergency help',
        'Axial discomfort localized to the neck without arm radiation or upper motor neuron signs, with normal gait and fine hand coordination, points to axial neck pain rather than myelopathy',
      ],
      ja: [
        '新たな歩行の問題、急な協調運動の障害（ボタンをとめられないなど）、排尿・排便のコントロールの喪失は、すぐに救急が必要',
        '首の後ろに限局した負荷に伴う筋肉痛で、腕への放散痛がなく、歩行が正常で手指の巧緻運動障害がない場合は、脊髄症ではなく軸性頸部痛（筋膜性）に合致する',
      ],
    },
    clinicianTests: [
      {
        name: { zh: '神经系统查体', en: 'Neurological examination', ja: '神経学的診察' },
        purpose: {
          zh: '检查颈、肩、手臂、手和腿：反射有无亢进，手臂和手指有无麻木无力，走路、平衡和腿部力量',
          en: 'Examines the neck, shoulders, arms, hands and legs for overactive reflexes, numbness and weakness in the arms and hands, and trouble walking, balance or leg weakness',
          ja: '首・肩・腕・手・脚を診察し、反射の亢進、腕や手指のしびれ・脱力、歩行・バランス・脚の筋力を調べる',
        },
      },
    ],
    imaging: {
      zh: 'MRI 可显示脊髓受压，并判断是否由椎间盘膨出或突出等软组织损伤引起',
      en: 'MRI can show spinal cord compression and whether it is caused by soft-tissue damage such as a bulging or herniated disc',
      ja: 'MRI で脊髄の圧迫と、それが椎間板の膨隆やヘルニアなど軟部組織の損傷によるものかがわかる',
    },
    verifyQuestions: {
      zh: ['查体有没有反射亢进或步态异常？', '需要尽快做颈椎 MRI 吗？'],
      en: ['Did the examination show overactive reflexes or problems walking?', 'Do I need a neck MRI soon?'],
      ja: ['診察で反射の亢進や歩き方の異常はありましたか？', '早めに首の MRI を撮る必要がありますか？'],
    },
  },
  {
    id: 'whiplash',
    name: {
      zh: '挥鞭样损伤（头部突然甩动造成的颈部损伤）',
      en: 'Whiplash (a neck injury from sudden movement of the head)',
      ja: 'むち打ち損傷（頭が急に振られて起こる首のけが）',
    },
    supporting: [
      {
        text: {
          zh: '最常发生在交通事故或滑倒、摔倒之后',
          en: 'Most often happens after a traffic accident or a slip or fall',
          ja: '交通事故や滑って転んだ後に起こることが最も多い',
        },
        matches: ['onset:injury'],
      },
      {
        text: {
          zh: '颈部僵硬、转头困难；肩和手臂疼痛、肌肉痉挛',
          en: 'Neck stiffness and difficulty moving the head; pain and muscle spasms in the shoulders and arms',
          ja: '首のこわばりと頭の動かしにくさ。肩や腕の痛みと筋肉のけいれん',
        },
      },
      {
        text: {
          zh: '受伤后可能要几个小时才出现症状',
          en: 'It can take several hours for symptoms to start after the injury',
          ja: 'けがの後、症状が出るまで数時間かかることがある',
        },
      },
      {
        text: {
          zh: '通常 2–3 个月内好转，但有些人症状持续更久',
          en: 'It usually gets better within 2 to 3 months, but some people have symptoms for longer',
          ja: 'たいてい 2〜3 か月で良くなるが、症状が長引く人もいる',
        },
      },
    ],
    against: {
      zh: ['受伤后身体单侧或双侧刺痛、走路或坐直困难、手臂或腿无力：可能是颈部或背部神经受损，需要尽快就医'],
      en: ['After a neck injury, tingling on one or both sides of the body, problems walking or sitting upright, or weak hands, arms or legs could mean nerve damage and need urgent advice'],
      ja: ['首のけがの後に体の片側または両側のピリピリ感、歩く・まっすぐ座ることの困難、手・腕・脚の脱力がある場合は神経の損傷の可能性があり、早めの受診が必要'],
    },
    clinicianTests: [],
    verifyQuestions: {
      zh: ['复查时需要检查神经吗？', '症状多久没有好转需要转诊理疗？'],
      en: ['Should my nerves be checked at follow-up?', 'How long before I should be referred to physiotherapy if it does not improve?'],
      ja: ['再診で神経を調べる必要はありますか？', 'どのくらい良くならなければ理学療法に紹介されますか？'],
    },
  },
  {
    id: 'tensionHeadache',
    name: {
      zh: '紧张型头痛',
      en: 'Tension-type headache',
      ja: '緊張型頭痛',
    },
    supporting: [
      {
        text: {
          zh: '头、面部或颈部两侧疼痛',
          en: 'Pain on both sides of the head, face or neck',
          ja: '頭・顔・首の両側の痛み',
        },
      },
      {
        text: {
          zh: '感觉像有东西压在头上或箍紧',
          en: 'Feeling like something is pressing on the head or being tightened around it',
          ja: '頭が押さえつけられる、締めつけられるような感じ',
        },
        matches: ['features:headache'],
      },
      {
        text: {
          zh: '常见诱因包括压力、睡眠问题和咖啡因',
          en: 'Common causes include stress, sleep problems and caffeine',
          ja: 'よくある原因はストレス・睡眠の問題・カフェイン',
        },
      },
    ],
    against: {
      zh: ['止痛药吃得太频繁或太久也会引起头痛（药物过度使用性头痛）'],
      en: ['Taking painkillers for headaches too often or for a long time can itself cause headaches (medication overuse headache)'],
      ja: ['頭痛薬を頻繁に、または長く飲みすぎると、それ自体が頭痛の原因になる（薬物乱用頭痛）'],
    },
    clinicianTests: [],
    verifyQuestions: {
      zh: ['我的头痛和颈部有关吗？', '我现在的止痛药用法合适吗？'],
      en: ['Is my headache related to my neck?', 'Is the way I am using painkillers appropriate?'],
      ja: ['私の頭痛は首と関係していますか？', '今の痛み止めの使い方は適切ですか？'],
    },
  },
  {
    id: 'cervicogenicHeadache',
    name: {
      zh: '颈源性头痛（由颈椎问题引起的头痛）',
      en: 'Cervicogenic headache (head pain caused by a neck problem)',
      ja: '頸原性頭痛（首の骨の問題から起こる頭痛）',
    },
    supporting: [
      {
        text: {
          zh: '单侧头痛，可能从头的底部开始沿一侧向上放射，或从后脑勺放射到前额、眼后',
          en: 'One-sided head pain that may start at the bottom of the head and spread up one side, or start at the back of the head and spread to the front, behind the eyes',
          ja: '片側の頭痛。頭の付け根から片側を上に広がる、または後頭部から前のほう、目の奥へ広がることがある',
        },
        matches: ['features:headache'],
      },
      {
        text: {
          zh: '颈部活动范围受限；颈部活动时头痛可能加重',
          en: 'Limited movement in the neck; the headache may get worse with neck movement',
          ja: '首の動く範囲が狭くなる。首を動かすと頭痛が強くなることがある',
        },
        matches: ['features:turnWorse'],
      },
      {
        text: {
          zh: '可能同时有颈痛，也可能没有',
          en: 'There may or may not be neck pain at the same time',
          ja: '首の痛みを同時に伴うことも、伴わないこともある',
        },
      },
      {
        text: {
          zh: '可能与关节炎、骨折、神经受压、椎间盘突出、肌肉扭伤等颈部问题有关',
          en: 'It may be linked to neck problems such as arthritis, a fracture, a pinched nerve, a slipped disc or sprained muscles',
          ja: '関節炎、骨折、神経の圧迫、椎間板ヘルニア、筋肉の捻挫などの首の問題と関係することがある',
        },
      },
      {
        text: {
          zh: '枕下肌群（后脑勺深层肌肉）痉挛或劳损，可引起局部张力增加并牵涉硬膜，诱发特征性的颈源性头痛',
          en: 'Spasm or strain of the suboccipital muscles (deep muscles below the skull) can increase dural tension, precipitating characteristic cervicogenic headache pain',
          ja: '後頭下筋群（後頭部の深層筋）の攣縮や過緊張は、硬膜の緊張を高め、特徴的な頸原性頭痛を誘発することがある',
        },
      },
    ],
    against: {
      zh: ['症状容易和紧张型头痛、偏头痛混淆', '部分原因较严重，例如颈部外伤后的骨折；头痛加重或伴身体其他部位疼痛时，尽快告诉医生'],
      en: [
        'The symptoms are easily mistaken for other headaches such as tension-type headache or migraine',
        'Some causes are serious, such as a broken bone in the neck after an injury; tell a doctor right away if the headaches get worse or come with pain elsewhere in the body',
      ],
      ja: ['症状は緊張型頭痛や片頭痛と間違えやすい', '原因の中には首のけがによる骨折など重いものもある。頭痛が悪化する、または体のほかの場所の痛みを伴う場合はすぐ医師に伝える'],
    },
    clinicianTests: [
      {
        name: { zh: '颈部手法检查', en: 'Hands-on examination of the neck', ja: '首の徒手検査' },
        purpose: {
          zh: '评估颈部的功能、活动度和活动范围；影像只看结构，看不出这些',
          en: 'Assesses how the neck functions and moves and its range of movement, which scans showing only structure cannot assess',
          ja: '首の機能・動き・可動域を評価する。画像は構造しか見ないため、これらはわからない',
        },
      },
    ],
    imaging: {
      zh: 'X 光、CT 或 MRI 用于排除症状相似的其他情况；但影像没有异常，并不总能排除颈源性头痛',
      en: 'X-ray, CT or MRI are used to rule out conditions with similar symptoms; but a normal scan does not always rule out a cervicogenic headache',
      ja: 'X 線・CT・MRI は似た症状のほかの病気を除外するために使う。ただし画像に異常がなくても、頸原性頭痛を必ずしも否定できない',
    },
    verifyQuestions: {
      zh: ['我的头痛来自颈部吗？是怎么判断的？', '和紧张型头痛、偏头痛怎么区分？', '需要做影像检查吗？如果影像正常，说明什么？'],
      en: ['Is my headache coming from my neck, and how was that judged?', 'How is it told apart from tension-type headache or migraine?', 'Do I need imaging, and what would a normal scan mean?'],
      ja: ['私の頭痛は首から来ていますか？どのように判断しましたか？', '緊張型頭痛や片頭痛とはどう見分けますか？', '画像検査は必要ですか？画像が正常なら何を意味しますか？'],
    },
  },
];

export const CONSIDERATIONS: Consideration[] = [...KNEE_CONSIDERATIONS, ...LOW_BACK_CONSIDERATIONS, ...NECK_CONSIDERATIONS];

export const CONSIDERATION_MAP = Object.fromEntries(CONSIDERATIONS.map(c => [c.id, c])) as Record<string, Consideration>;

export const KNEE_MAP: DetailMap = {
  id: 'knee',
  title: { zh: '膝部精细地图', en: 'Knee detail map', ja: '膝の詳細マップ' },
  sideLabel: { zh: '1. 哪条腿？', en: '1. Which leg?', ja: '1. どちらの脚ですか？' },
  sides: [
    { id: 'left', label: { zh: '左', en: 'Left', ja: '左' }, place: { zh: '左膝', en: 'Left knee', ja: '左膝' } },
    { id: 'right', label: { zh: '右', en: 'Right', ja: '右' }, place: { zh: '右膝', en: 'Right knee', ja: '右膝' } },
    { id: 'both', label: { zh: '双侧', en: 'Both', ja: '両側' }, place: { zh: '双膝', en: 'Both knees', ja: '両膝' } },
  ],
  sideNote: {
    both: {
      zh: '双侧时按右腿显示图形，描述里会写明“双膝”。',
      en: 'For both legs the diagram shows the right leg; the description will say "both knees".',
      ja: '両側の場合、図は右脚で表示し、説明には「両膝」と書きます。',
    },
  },
  views: [
    { id: 'front', label: { zh: '正面', en: 'Front', ja: '正面' } },
    { id: 'medial', label: { zh: '内侧', en: 'Inner side', ja: '内側' } },
    { id: 'lateral', label: { zh: '外侧', en: 'Outer side', ja: '外側' } },
    { id: 'back', label: { zh: '后面', en: 'Back', ja: '後ろ' } },
  ],
  zones: [
    {
      id: 'kneeAntPatella',
      label: { zh: '膝盖骨周围 / 后方', en: 'Around or behind the kneecap', ja: 'お皿のまわり・裏側' },
      hint: {
        zh: '膝前方、膝盖骨（髌骨）周围',
        en: 'The front of the knee, around the kneecap (patella)',
        ja: '膝の前、お皿（膝蓋骨）のまわり',
      },
      parentRegions: ['kneeFront'],
      considerations: ['pfps', 'kneeBursitis'],
    },
    {
      id: 'kneeSuprapatellar',
      label: { zh: '膝盖骨正上方', en: 'Just above the kneecap', ja: 'お皿のすぐ上' },
      hint: {
        zh: '膝盖骨上缘，大腿前侧四块肌肉汇合成肌腱（股四头肌腱）的地方',
        en: 'Just above the kneecap, where the four thigh muscles at the front join to form a tendon (the quadriceps tendon)',
        ja: 'お皿のすぐ上、太ももの前の 4 つの筋肉が合わさって腱（大腿四頭筋腱）になるところ',
      },
      parentRegions: ['kneeFront'],
      considerations: ['quadTendonTear', 'quadTendinitis'],
      seeDoctor: {
        zh: ['受伤后伸不直膝盖：完全撕裂时股四头肌与膝盖骨失去连接，膝盖无法伸直，请当天就医'],
        en: ['Being unable to straighten the knee after an injury: with a complete tear the thigh muscle is no longer attached to the kneecap and the knee cannot be straightened. Seek care the same day'],
        ja: ['けがの後に膝を伸ばせない：完全断裂では太ももの筋肉がお皿とつながらなくなり、膝を伸ばせなくなる。当日中に受診してください'],
      },
    },
    {
      id: 'kneeInfrapatellar',
      label: { zh: '膝盖骨正下方', en: 'Just below the kneecap', ja: 'お皿のすぐ下' },
      hint: {
        zh: '膝盖骨下缘到小腿骨上端之间那条硬条（髌腱）',
        en: 'The firm band from the bottom of the kneecap to the top of the shinbone (the patellar tendon)',
        ja: 'お皿の下端からすねの骨の上端までの硬い帯（膝蓋腱）',
      },
      parentRegions: ['kneeFront'],
      considerations: ['patellarTendinitis', 'osgood', 'patellarTendonTear'],
      seeDoctor: {
        zh: ['受伤后伸不直膝盖：完全撕裂时髌腱与膝盖骨分离，膝盖无法伸直，请当天就医'],
        en: ['Being unable to straighten the knee after an injury: with a complete tear the tendon separates from the kneecap and the knee cannot be straightened. Seek care the same day'],
        ja: ['けがの後に膝を伸ばせない：完全断裂では腱がお皿から離れ、膝を伸ばせなくなる。当日中に受診してください'],
      },
    },
    {
      id: 'kneeMedialLine',
      label: { zh: '内侧关节缝', en: 'Inner joint line', ja: '内側の関節の境目' },
      hint: {
        zh: '膝内侧，大腿骨和小腿骨之间的缝隙（关节线）',
        en: 'The inner side of the knee, on the gap between the thighbone and shinbone (the joint line)',
        ja: '膝の内側、太ももの骨とすねの骨の境目（関節裂隙）',
      },
      parentRegions: ['kneeFront'],
      considerations: ['meniscusTear', 'collateralLigament', 'kneeOA'],
    },
    {
      id: 'kneeMedialBelow',
      label: { zh: '内侧关节缝下方', en: 'Below the inner joint line', ja: '内側の関節の境目の下' },
      hint: {
        zh: '膝内侧，关节缝下方约 5–7.5 厘米',
        en: 'The inner side of the knee, about 2 to 3 inches (5–7.5 cm) below the joint',
        ja: '膝の内側、関節の約 5〜7.5 cm 下',
      },
      parentRegions: ['kneeFront'],
      considerations: ['pesAnserine'],
    },
    {
      id: 'kneeLateralLine',
      label: { zh: '外侧关节缝', en: 'Outer joint line', ja: '外側の関節の境目' },
      hint: {
        zh: '膝外侧，大腿骨和小腿骨之间的缝隙（关节线）',
        en: 'The outer side of the knee, on the gap between the thighbone and shinbone (the joint line)',
        ja: '膝の外側、太ももの骨とすねの骨の境目（関節裂隙）',
      },
      parentRegions: ['kneeFront'],
      considerations: ['meniscusTear', 'collateralLigament'],
    },
    {
      id: 'kneeLateralUpper',
      label: { zh: '外侧偏上（大腿外侧下端）', en: 'Outer side, above the joint line', ja: '外側のやや上（太もも外側の下端）' },
      hint: {
        zh: '膝外侧、关节缝上方的骨性突起附近',
        en: 'The bony bump on the outside of the knee, above the joint line',
        ja: '膝の外側、関節の境目の上にある骨の出っ張りの付近',
      },
      parentRegions: ['kneeFront'],
      considerations: ['itbSyndrome'],
    },
    {
      id: 'kneePopliteal',
      label: { zh: '膝盖后窝', en: 'Back of the knee', ja: '膝の裏のくぼみ' },
      hint: {
        zh: '膝盖正后方的凹窝（腘窝）',
        en: 'The hollow directly behind the knee (the popliteal fossa)',
        ja: '膝の真後ろのくぼみ（膝窩）',
      },
      parentRegions: ['kneeBack'],
      considerations: ['bakersCyst'],
      pinnedFlags: ['dvt'],
      seeDoctor: {
        zh: ['腿部疼痛或肿胀突然加重，或出现肿胀、淤青、皮肤发热、发红或发暗：可能是囊肿破裂或下肢深静脉血栓，需要尽快就医；同时胸痛或气短时立即急诊'],
        en: ['Leg pain or swelling that suddenly gets worse, or swelling, bruising, warm, red or darkened skin: this could be a burst cyst or a blood clot (DVT) and needs urgent care. With chest pain or breathlessness, go to the emergency department now'],
        ja: ['脚の痛みや腫れが急に悪化する、または腫れ・あざ・皮膚の熱感・赤みや黒ずみ：嚢腫の破裂や深部静脈血栓症の可能性があり、早急な受診が必要。胸の痛みや息切れを伴う場合はすぐに救急へ'],
      },
    },
    {
      id: 'kneeDiffuse',
      label: { zh: '整个膝盖 / 说不清', en: 'The whole knee / not sure', ja: '膝全体・よくわからない' },
      parentRegions: ['kneeFront', 'kneeBack'],
      considerations: ['kneeOA', 'kneeBursitis', 'aclTear'],
      diffuse: true,
    },
  ],
  questions: [
    {
      id: 'onset',
      label: { zh: '怎么开始的？', en: 'How did it start?', ja: 'どのように始まりましたか？' },
      short: { zh: '起病', en: 'Onset', ja: '発症' },
      options: [
        { id: 'injury', label: { zh: '扭伤、撞击或跳落后', en: 'After a twist, blow or landing', ja: 'ひねり・打撲・着地の後' } },
        { id: 'gradual', label: { zh: '慢慢出现', en: 'Came on gradually', ja: '徐々に' } },
        { id: 'unsure', label: { zh: '说不清', en: 'Not sure', ja: 'わからない' } },
      ],
    },
    {
      id: 'duration',
      label: { zh: '多久了？', en: 'How long has it lasted?', ja: 'どのくらい続いていますか？' },
      short: { zh: '病程', en: 'Duration', ja: '期間' },
      options: [
        { id: 'lt2w', label: { zh: '不到 2 周', en: 'Under 2 weeks', ja: '2 週間未満' } },
        { id: '2to6w', label: { zh: '2–6 周', en: '2–6 weeks', ja: '2〜6 週間' } },
        { id: 'gt6w', label: { zh: '6 周以上', en: 'Over 6 weeks', ja: '6 週間以上' } },
      ],
    },
    {
      id: 'features',
      label: { zh: '有哪些表现？（可多选）', en: 'What do you notice? (choose any)', ja: 'どんな症状がありますか？（複数選択可）' },
      short: { zh: '表现', en: 'Features', ja: '症状' },
      multi: true,
      options: [
        { id: 'stairsSquat', label: { zh: '上下楼或蹲起时加重', en: 'Worse on stairs or squatting', ja: '階段やしゃがむ動作で悪化' } },
        { id: 'afterSitting', label: { zh: '屈膝久坐后加重', en: 'Worse after sitting with knees bent', ja: '膝を曲げて長く座った後に悪化' } },
        { id: 'runJump', label: { zh: '跑步或跳跃后加重', en: 'Worse after running or jumping', ja: '走る・跳ぶ運動の後に悪化' } },
        { id: 'locking', label: { zh: '卡住或交锁', en: 'Catching or locking', ja: '引っかかる・ロックする' } },
        { id: 'givingWay', label: { zh: '打软腿', en: 'Giving way', ja: 'ガクッと崩れる' } },
        { id: 'swelling', label: { zh: '肿胀', en: 'Swelling', ja: '腫れ' } },
        { id: 'pop', label: { zh: '受伤时有“啪”的一声', en: 'A "pop" when it happened', ja: 'けがの時に「ポン」という音' } },
      ],
    },
    {
      id: 'age',
      label: { zh: '年龄', en: 'Age', ja: '年齢' },
      short: { zh: '年龄', en: 'Age', ja: '年齢' },
      options: [
        { id: 'under18', label: { zh: '18 岁以下', en: 'Under 18', ja: '18 歳未満' } },
        { id: '18to44', label: { zh: '18–44 岁', en: '18–44', ja: '18〜44 歳' } },
        { id: '45plus', label: { zh: '45 岁及以上', en: '45 or over', ja: '45 歳以上' } },
      ],
    },
  ],
  flags: ['kneeInjury', 'hotJoint', 'dvt', 'coldLimb', 'childFeverLimp', 'childLimp'],
  seeDoctor: {
    zh: [
      '膝盖卡住、打软腿，或弹响时疼痛（不痛的弹响是正常的）',
      '膝盖不能活动或不能负重',
      '膝盖明显肿胀或形状改变',
      '膝痛几周内没有好转',
      '膝盖肿胀、发热或淤青，特别是正在服用抗凝药（血液稀释剂）时：可能是关节内出血，需要尽快就医',
    ],
    en: [
      'Your knee locks, gives way or painfully clicks (painless clicking is normal)',
      'You cannot move your knee or put any weight on it',
      'Your knee is badly swollen or has changed shape',
      'Knee pain does not improve within a few weeks',
      'Swelling, warmth or bruising, especially while taking anticoagulants (blood thinners): this could be bleeding in the joint and needs urgent medical assessment',
    ],
    ja: [
      '膝がロックする、ガクッと崩れる、または痛みを伴うクリック音がある（痛みのないクリック音は正常）',
      '膝を動かせない、または体重をかけられない',
      '膝がひどく腫れている、または形が変わった',
      '膝の痛みが数週間たっても良くならない',
      '膝の腫れ・熱感・あざ、特に抗凝固薬（血液をサラサラにする薬）を服用している場合：関節内出血の可能性があり、早急な受診が必要',
    ],
  },
  notHere: {
    zh: ['髋部问题也可能表现为膝痛：髋骨关节炎的疼痛常在腹股沟或大腿，可放射到臀部或膝部；同时有腹股沟痛、髋部僵硬时，请医生一并检查髋部'],
    en: ['Hip problems can show up as knee pain: hip osteoarthritis pain is felt in the groin or thigh and can spread to the buttocks or the knee. If you also have groin pain or a stiff hip, ask the doctor to check the hip too'],
    ja: ['股関節の問題が膝の痛みとして出ることもある：変形性股関節症の痛みは鼠径部や太ももに出て、お尻や膝に広がることがある。鼠径部の痛みや股関節のこわばりもある場合は、股関節も診てもらってください'],
  },
  guidance: 'knee',
};

export const LOW_BACK_MAP: DetailMap = {
  id: 'lowBack',
  title: { zh: '腰部精细地图', en: 'Low back detail map', ja: '腰の詳細マップ' },
  sideLabel: { zh: '1. 哪一侧？', en: '1. Which side?', ja: '1. どちら側ですか？' },
  sides: [
    { id: 'left', label: { zh: '左侧', en: 'Left', ja: '左' }, place: { zh: '腰部左侧', en: 'Lower back, left side', ja: '腰の左側' } },
    { id: 'right', label: { zh: '右侧', en: 'Right', ja: '右' }, place: { zh: '腰部右侧', en: 'Lower back, right side', ja: '腰の右側' } },
    { id: 'both', label: { zh: '两侧', en: 'Both sides', ja: '両側' }, place: { zh: '腰部两侧', en: 'Lower back, both sides', ja: '腰の両側' } },
    { id: 'center', label: { zh: '正中', en: 'Middle', ja: '中央' }, place: { zh: '腰部正中', en: 'Lower back, middle', ja: '腰の中央' } },
  ],
  views: [{ id: 'back', label: { zh: '背面', en: 'From behind', ja: '背面' } }],
  zones: [
    {
      id: 'lbMidline',
      label: { zh: '腰部正中（脊柱上）', en: 'Middle of the lower back (on the spine)', ja: '腰の中央（背骨の上）' },
      parentRegions: ['lowerBack'],
      considerations: ['nonspecificLBP', 'spondylolisthesis', 'spinalStenosis', 'vertebralFracture'],
      pinnedFlags: ['fragility'],
    },
    {
      id: 'lbParaspinal',
      label: { zh: '脊柱两旁', en: 'Either side of the spine', ja: '背骨の両わき' },
      parentRegions: ['lowerBack'],
      considerations: ['nonspecificLBP', 'sciatica', 'facetArthropathy'],
    },
    {
      id: 'lbSide',
      label: { zh: '腰的侧面、肋骨下方', en: 'Side of the lower back, below the ribs', ja: '腰の横、肋骨の下' },
      parentRegions: ['lowerBack'],
      considerations: ['nonspecificLBP'],
      pinnedFlags: ['kidney'],
      notHere: {
        zh: [
          '肾结石：疼痛常从腹部侧面或下背部开始，可放射到大腿根部（腹股沟）',
          '肾脏感染：可引起下背部或侧腰疼痛，常伴发热',
        ],
        en: [
          'Kidney stones: pain usually starts in the side of the tummy or lower back and may spread to the groin',
          'Kidney infection: can cause pain in the lower back or side, often with a high temperature',
        ],
        ja: [
          '腎結石：痛みはわき腹や腰から始まることが多く、足のつけ根（鼠径部）に広がることがある',
          '腎臓の感染症：腰やわき腹の痛みを起こし、発熱を伴うことが多い',
        ],
      },
    },
    {
      id: 'lbSacroiliac',
      label: { zh: '腰带下方两侧（骶髂关节区）', en: 'Just below the belt line on either side (sacroiliac area)', ja: 'ベルトの少し下の両側（仙腸関節のあたり）' },
      hint: {
        zh: '脊柱最下端的骶骨与两侧骨盆相接的地方',
        en: 'Where the sacrum at the base of the spine meets the pelvic bones on each side',
        ja: '背骨の下端にある仙骨と、両側の骨盤がつながる所',
      },
      parentRegions: ['lowerBack'],
      considerations: ['sijPain', 'axialSpA'],
    },
    {
      id: 'lbButtock',
      label: { zh: '臀部', en: 'Buttock', ja: 'お尻' },
      parentRegions: ['buttock'],
      considerations: ['sciatica', 'sijPain', 'nonspecificLBP', 'axialSpA'],
    },
    {
      id: 'lbDiffuse',
      label: { zh: '整片腰 / 说不清', en: 'The whole lower back / not sure', ja: '腰全体・よくわからない' },
      parentRegions: ['lowerBack'],
      considerations: ['nonspecificLBP', 'sciatica', 'spinalStenosis'],
      diffuse: true,
    },
  ],
  questions: [
    {
      id: 'onset',
      label: { zh: '怎么开始的？', en: 'How did it start?', ja: 'どのように始まりましたか？' },
      short: { zh: '起病', en: 'Onset', ja: '発症' },
      options: [
        { id: 'injury', label: { zh: '搬东西、弯腰、扭转或轻微摔倒后', en: 'After lifting, bending, twisting or a minor fall', ja: '持ち上げ・前かがみ・ひねり・軽い転倒の後' } },
        { id: 'gradual', label: { zh: '慢慢出现', en: 'Came on gradually', ja: '徐々に' } },
        { id: 'unsure', label: { zh: '说不清', en: 'Not sure', ja: 'わからない' } },
      ],
    },
    {
      id: 'duration',
      label: { zh: '多久了？', en: 'How long has it lasted?', ja: 'どのくらい続いていますか？' },
      short: { zh: '病程', en: 'Duration', ja: '期間' },
      options: [
        { id: 'lt6w', label: { zh: '不到 6 周', en: 'Under 6 weeks', ja: '6 週間未満' } },
        { id: '6to12w', label: { zh: '6–12 周', en: '6–12 weeks', ja: '6〜12 週間' } },
        { id: 'gt12w', label: { zh: '12 周以上', en: 'Over 12 weeks', ja: '12 週間以上' } },
      ],
    },
    {
      id: 'radiation',
      label: { zh: '疼痛往下延伸到哪里？', en: 'How far down does the pain go?', ja: '痛みはどこまで下に広がりますか？' },
      short: { zh: '放射', en: 'Spread', ja: '広がり' },
      figure: 'legRadiation',
      options: [
        { id: 'none', label: { zh: '不往下', en: 'Not down at all', ja: '広がらない' } },
        { id: 'buttock', label: { zh: '只到臀部', en: 'Buttock only', ja: 'お尻まで' } },
        { id: 'thigh', label: { zh: '到大腿后侧', en: 'Back of the thigh', ja: '太ももの裏まで' } },
        { id: 'belowKnee', label: { zh: '过了膝盖到小腿', en: 'Past the knee to the calf', ja: '膝を越えてふくらはぎまで' } },
        { id: 'foot', label: { zh: '到脚', en: 'To the foot', ja: '足まで' } },
      ],
    },
    {
      id: 'features',
      label: { zh: '有哪些表现？（可多选）', en: 'What do you notice? (choose any)', ja: 'どんな症状がありますか？（複数選択可）' },
      short: { zh: '表现', en: 'Features', ja: '症状' },
      multi: true,
      options: [
        { id: 'numbness', label: { zh: '腿或脚麻木、刺痛', en: 'Numbness or tingling in the leg or foot', ja: '脚や足のしびれ・ピリピリ感' } },
        { id: 'cough', label: { zh: '打喷嚏、咳嗽时加重', en: 'Worse when sneezing or coughing', ja: 'くしゃみ・せきで悪化' } },
        { id: 'walkLeg', label: { zh: '站立、走路加重，坐下或前倾缓解', en: 'Worse standing or walking, eased by sitting or leaning forward', ja: '立つ・歩くと悪化し、座る・前かがみで楽になる' } },
        { id: 'afterSitting', label: { zh: '久坐后起身时加重', en: 'Worse standing up after sitting a long time', ja: '長く座った後に立つと悪化' } },
        { id: 'betterExercise', label: { zh: '活动后好转，休息不缓解', en: 'Better with exercise, not eased by rest', ja: '動くと楽になり、休んでも良くならない' } },
        { id: 'morningStiff', label: { zh: '早上或夜间疼痛、僵硬更重', en: 'Pain and stiffness worse in the morning or at night', ja: '朝や夜に痛み・こわばりが強い' } },
      ],
    },
    {
      id: 'age',
      label: { zh: '年龄', en: 'Age', ja: '年齢' },
      short: { zh: '年龄', en: 'Age', ja: '年齢' },
      options: [
        { id: 'lt45', label: { zh: '45 岁以下', en: 'Under 45', ja: '45 歳未満' } },
        { id: '45to59', label: { zh: '45–59 岁', en: '45–59', ja: '45〜59 歳' } },
        { id: '60plus', label: { zh: '60 岁及以上', en: '60 or over', ja: '60 歳以上' } },
      ],
    },
  ],
  // 马尾综合征不论选哪个子区域都放在第一条（设计文档 3.2）
  flags: ['caudaEquina', 'rapidWeakness', 'neuroDeficit', 'aorta', 'kidney', 'fragility', 'spinalInfection', 'spinalMets', 'cancerHistory', 'nightPain', 'majorTrauma', 'pregnancy', 'shingles'],
  seeDoctor: {
    zh: [
      '在家处理几周后仍没有好转',
      '疼痛影响日常活动',
      '休息后不缓解或夜间加重',
      '打喷嚏、咳嗽或排便时加重',
      '不明原因体重下降，或背部有肿块、肿胀或形状改变',
      '感到发热、发冷、寒战或全身不适，或突然剧痛、迅速加重：尽快就医',
    ],
    en: [
      'It does not improve after treating it at home for a few weeks',
      'It is stopping you doing your day-to-day activities',
      'It does not improve after resting or is worse at night',
      'It is worse when sneezing, coughing or pooing',
      'You have lost weight without trying, or there is a lump or swelling in your back or it has changed shape',
      'You feel hot, cold, shivery or generally unwell, or severe pain starts suddenly or gets worse quickly: get urgent advice',
    ],
    ja: [
      '自宅で数週間対処しても良くならない',
      '日常の活動ができなくなっている',
      '休んでも良くならない、または夜に悪化する',
      'くしゃみ・せき・排便で悪化する',
      '意図しない体重減少がある、または背中にしこり・腫れや形の変化がある',
      '熱っぽい・寒気・震え・全身の不調がある、または激しい痛みが突然始まる・急に悪化する：早めに受診',
    ],
  },
  guidance: 'back',
};

export const NECK_MAP: DetailMap = {
  id: 'neck',
  title: { zh: '颈部精细地图', en: 'Neck detail map', ja: '首の詳細マップ' },
  sideLabel: { zh: '1. 哪一侧？', en: '1. Which side?', ja: '1. どちら側ですか？' },
  sides: [
    { id: 'left', label: { zh: '左侧', en: 'Left', ja: '左' }, place: { zh: '颈部左侧', en: 'Neck, left side', ja: '首の左側' } },
    { id: 'right', label: { zh: '右侧', en: 'Right', ja: '右' }, place: { zh: '颈部右侧', en: 'Neck, right side', ja: '首の右側' } },
    { id: 'both', label: { zh: '两侧', en: 'Both sides', ja: '両側' }, place: { zh: '颈部两侧', en: 'Neck, both sides', ja: '首の両側' } },
    { id: 'center', label: { zh: '正中', en: 'Middle', ja: '中央' }, place: { zh: '颈部正中', en: 'Neck, middle', ja: '首の中央' } },
  ],
  views: [
    { id: 'back', label: { zh: '背面', en: 'From behind', ja: '背面' } },
    { id: 'side', label: { zh: '侧面', en: 'From the side', ja: '側面' } },
  ],
  zones: [
    {
      id: 'neckSuboccipital',
      label: { zh: '后脑勺下缘（颅底）', en: 'Base of the skull', ja: '後頭部の下（頭蓋骨の付け根）' },
      parentRegions: ['neckBack'],
      considerations: ['tensionHeadache', 'cervicalSpondylosis', 'cervicogenicHeadache'],
    },
    {
      id: 'neckMidline',
      label: { zh: '颈后正中', en: 'Middle of the back of the neck', ja: '首の後ろの中央' },
      parentRegions: ['neckBack'],
      considerations: ['nonspecificNeckPain', 'cervicalSpondylosis', 'whiplash', 'cervicalMyelopathy'],
    },
    {
      id: 'neckUpperTrap',
      label: { zh: '颈后两侧到肩上', en: 'Sides of the back of the neck to the top of the shoulders', ja: '首の後ろの両側から肩の上' },
      parentRegions: ['neckBack'],
      considerations: ['nonspecificNeckPain', 'cervicalRadiculopathy', 'whiplash'],
    },
    {
      id: 'neckInterscapular',
      label: { zh: '两块肩胛骨之间', en: 'Between the shoulder blades', ja: '左右の肩甲骨の間' },
      parentRegions: ['neckBack'],
      considerations: ['cervicalRadiculopathy'],
      pinnedFlags: ['heartAttackSigns'],
      seeDoctor: {
        zh: ['颈部问题伴两肩胛骨之间疼痛：尽快就医'],
        en: ['Neck problems with pain between the shoulder blades: get urgent advice'],
        ja: ['首の症状に肩甲骨の間の痛みを伴う：早めに受診'],
      },
      notHere: {
        zh: ['胸痛并放射到左臂或右臂、颈部、下颌、上腹或背部：可能是心脏问题，需要立即急救'],
        en: ['Chest pain that spreads to the left or right arm, neck, jaw, stomach or back may be a heart problem and needs emergency help'],
        ja: ['胸の痛みが左右の腕・首・あご・みぞおち・背中に広がる場合は心臓の問題の可能性があり、すぐに救急が必要'],
      },
    },
    {
      id: 'neckAnterolateral',
      label: { zh: '颈前和侧面', en: 'Front and side of the neck', ja: '首の前と横' },
      parentRegions: ['neckFront'],
      considerations: ['nonspecificNeckPain'],
      pinnedFlags: ['neckInfection'],
      notHere: {
        zh: [
          '颈部两侧淋巴结肿大：常是身体在对抗感染，一般 1–2 周内消退；越来越大或 1 周内没有消下去、摸起来硬或推不动，或没有其他生病或感染的迹象时，需要就医',
          '颈前下方的肿块或肿胀：可能是甲状腺肿，通常不严重，但应请医生检查',
        ],
        en: [
          'Swollen glands on each side of the neck: usually a sign of fighting an infection and should go down within 1 to 2 weeks; see a doctor if they are getting bigger or have not gone down within 1 week, feel hard or do not move when pressed, or there are no other signs of illness or infection',
          'A lump or swelling at the front of the neck may be a goitre (swollen thyroid); usually not serious but it should be checked by a doctor',
        ],
        ja: [
          '首の両側のリンパ節の腫れ：たいてい感染と闘っているサインで、1〜2 週間で引くことが多い。大きくなっている・1 週間たっても引かない、硬い・押しても動かない、またはほかに病気や感染のサインがない場合は受診',
          '首の前の下の方のしこりや腫れ：甲状腺腫の可能性がある。たいてい重くはないが、医師に確認してもらう',
        ],
      },
    },
    {
      id: 'neckDiffuse',
      label: { zh: '整个颈部 / 说不清', en: 'The whole neck / not sure', ja: '首全体・よくわからない' },
      parentRegions: ['neckBack', 'neckFront'],
      considerations: ['nonspecificNeckPain', 'cervicalSpondylosis', 'cervicalRadiculopathy', 'cervicalMyelopathy'],
      diffuse: true,
    },
  ],
  questions: [
    {
      id: 'onset',
      label: { zh: '怎么开始的？', en: 'How did it start?', ja: 'どのように始まりましたか？' },
      short: { zh: '起病', en: 'Onset', ja: '発症' },
      options: [
        { id: 'injury', label: { zh: '交通事故、摔倒或运动中受伤后', en: 'After a traffic accident, fall or sports injury', ja: '交通事故・転倒・スポーツでのけがの後' } },
        { id: 'sleep', label: { zh: '睡醒后出现', en: 'On waking up', ja: '朝起きたら' } },
        { id: 'gradual', label: { zh: '慢慢出现', en: 'Came on gradually', ja: '徐々に' } },
        { id: 'unsure', label: { zh: '说不清', en: 'Not sure', ja: 'わからない' } },
      ],
    },
    {
      id: 'duration',
      label: { zh: '多久了？', en: 'How long has it lasted?', ja: 'どのくらい続いていますか？' },
      short: { zh: '病程', en: 'Duration', ja: '期間' },
      options: [
        { id: 'lt6w', label: { zh: '不到 6 周', en: 'Under 6 weeks', ja: '6 週間未満' } },
        { id: '6to12w', label: { zh: '6–12 周', en: '6–12 weeks', ja: '6〜12 週間' } },
        { id: 'gt12w', label: { zh: '12 周以上', en: 'Over 12 weeks', ja: '12 週間以上' } },
      ],
    },
    {
      id: 'radiation',
      label: { zh: '疼痛往手臂延伸到哪里？', en: 'How far down the arm does the pain go?', ja: '痛みは腕のどこまで広がりますか？' },
      short: { zh: '放射', en: 'Spread', ja: '広がり' },
      figure: 'armRadiation',
      options: [
        { id: 'none', label: { zh: '不往手臂', en: 'Not into the arm', ja: '腕には広がらない' } },
        { id: 'shoulder', label: { zh: '只到肩', en: 'Shoulder only', ja: '肩まで' } },
        { id: 'upperArm', label: { zh: '到上臂', en: 'Upper arm', ja: '二の腕まで' } },
        { id: 'forearm', label: { zh: '过肘到前臂', en: 'Past the elbow to the forearm', ja: '肘を越えて前腕まで' } },
        { id: 'fingers', label: { zh: '到手和手指', en: 'To the hand and fingers', ja: '手と指まで' } },
      ],
    },
    {
      id: 'features',
      label: { zh: '有哪些表现？（可多选）', en: 'What do you notice? (choose any)', ja: 'どんな症状がありますか？（複数選択可）' },
      short: { zh: '表现', en: 'Features', ja: '症状' },
      multi: true,
      options: [
        { id: 'numbness', label: { zh: '手臂或手指麻木、刺痛', en: 'Numbness or tingling in the arm or fingers', ja: '腕や指のしびれ・ピリピリ感' } },
        { id: 'weakness', label: { zh: '手臂或手无力', en: 'Weakness in the arm or hand', ja: '腕や手の脱力' } },
        { id: 'clumsy', label: { zh: '手变笨：写字、扣扣子困难', en: 'Clumsy hands: trouble writing or buttoning', ja: '手が不器用に：字を書く・ボタンをとめるのが難しい' } },
        { id: 'unsteady', label: { zh: '走路不稳', en: 'Unsteady walking', ja: '歩くとふらつく' } },
        { id: 'turnWorse', label: { zh: '转头或仰头时加重', en: 'Worse turning the head or looking up', ja: '頭を回す・上を向くと悪化' } },
        { id: 'handOnHead', label: { zh: '手放头顶时手臂痛减轻', en: 'Arm pain eases with the hand on top of the head', ja: '手を頭の上に置くと腕の痛みが和らぐ' } },
        { id: 'headache', label: { zh: '伴有头痛', en: 'With headache', ja: '頭痛を伴う' } },
        { id: 'desk', label: { zh: '长时间伏案或低头后加重', en: 'Worse after long desk work or looking down', ja: '長時間のデスクワークや下を向いた後に悪化' } },
      ],
    },
    {
      id: 'age',
      label: { zh: '年龄', en: 'Age', ja: '年齢' },
      short: { zh: '年龄', en: 'Age', ja: '年齢' },
      options: [
        { id: 'lt40', label: { zh: '40 岁以下', en: 'Under 40', ja: '40 歳未満' } },
        { id: '40to59', label: { zh: '40–59 岁', en: '40–59', ja: '40〜59 歳' } },
        { id: '60plus', label: { zh: '60 岁及以上', en: '60 or over', ja: '60 歳以上' } },
      ],
    },
  ],
  // 颈部外伤排第一；神经功能受损（手笨、走路不稳等）不论选哪里都在前四条（设计文档 3.3，测试保证）
  flags: ['neckTrauma', 'neckArtery', 'neuroDeficit', 'rapidWeakness', 'feverStiffNeck', 'heartAttackSigns', 'cardiacExertion', 'neckInfection', 'spinalInfection', 'spinalMets', 'cancerHistory', 'nightPain'],
  seeDoctor: {
    zh: [
      '颈痛或僵硬几周后仍不消失',
      '扑热息痛、布洛芬等止痛药无效',
      '伴有针刺感或手臂发凉等其他症状',
      '突然剧烈颈痛或迅速加重，手臂或腿沉重、无力，或手臂针刺感伴颈或手臂痛：尽快就医',
    ],
    en: [
      'Neck pain or stiffness does not go away after a few weeks',
      'Painkillers like paracetamol or ibuprofen have not worked',
      'You have other symptoms, like pins and needles or a cold arm',
      'Severe neck pain that starts suddenly or gets worse quickly, heaviness or weakness in the arms or legs, or pins and needles in an arm with neck or arm pain: get urgent advice',
    ],
    ja: [
      '首の痛みやこわばりが数週間たっても消えない',
      'パラセタモール（アセトアミノフェン）やイブプロフェンなどの痛み止めが効かない',
      'ピリピリ感や腕の冷えなど他の症状がある',
      '突然の激しい首の痛みや急な悪化、腕や脚の重さ・脱力、首や腕の痛みを伴う腕のピリピリ感：早めに受診',
    ],
  },
  guidance: 'headNeck',
};

export const DETAIL_MAPS = { knee: KNEE_MAP, lowBack: LOW_BACK_MAP, neck: NECK_MAP } as const;

export const ZONE_MAP = Object.fromEntries(
  Object.values(DETAIL_MAPS).flatMap(m => m.zones.map(z => [z.id, z]))
) as Record<string, DetailMap['zones'][number]>;

/**
 * 已下线的子区域（设计文档 5.2，做法同 retiredExercises.ts）：子区域 id 会写进康复日志，永远不能改名或删除。
 * 下线时把子区域从地图里移到这里，只保留 id 和名称，供旧记录的“我的描述”使用；不再出现在图上和结果页。
 */
export const RETIRED_DETAIL_ZONES: RetiredDetailZone[] = [];

/** 旧记录里的子区域：先找现有子区域，再找已下线的 */
export const zoneLabelFor = (id: string): L | undefined => ZONE_MAP[id]?.label ?? RETIRED_DETAIL_ZONES.find(z => z.id === id)?.label;
