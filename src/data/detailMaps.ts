// 精细地图内容（2026-10-22，阶段 1：膝部）。设计见 docs/detail-map-design.md。
// 每条医学文字的出处在 detailEvidence.ts，键由 detailCitationKeys() 生成，测试保证不遗漏。
// 鉴别项顺序固定（数据顺序），不表示可能性；页面不随用户回答排序、筛选或汇总。
import type { Consideration, DetailMap } from './types';

export const CONSIDERATIONS: Consideration[] = [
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
      zh: ['受伤后膝盖不稳、站起时打软腿、伸不直：需要考虑韧带、肌腱或半月板损伤'],
      en: ['Instability, giving way when standing or being unable to straighten the knee after an injury point towards a ligament, tendon or meniscus injury'],
      ja: ['けがの後に膝が不安定・立つとガクッとなる・伸ばせない場合は、靱帯・腱・半月板の損傷を考える必要がある'],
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

export const CONSIDERATION_MAP = Object.fromEntries(CONSIDERATIONS.map(c => [c.id, c])) as Record<string, Consideration>;

export const KNEE_MAP: DetailMap = {
  id: 'knee',
  title: { zh: '膝部精细地图', en: 'Knee detail map', ja: '膝の詳細マップ' },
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
      considerations: ['pfps'],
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
      considerations: ['kneeOA', 'kneeBursitis'],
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
    ],
    en: [
      'Your knee locks, gives way or painfully clicks (painless clicking is normal)',
      'You cannot move your knee or put any weight on it',
      'Your knee is badly swollen or has changed shape',
      'Knee pain does not improve within a few weeks',
    ],
    ja: [
      '膝がロックする、ガクッと崩れる、または痛みを伴うクリック音がある（痛みのないクリック音は正常）',
      '膝を動かせない、または体重をかけられない',
      '膝がひどく腫れている、または形が変わった',
      '膝の痛みが数週間たっても良くならない',
    ],
  },
  guidance: 'knee',
};

export const DETAIL_MAPS = { knee: KNEE_MAP } as const;

export const ZONE_MAP = Object.fromEntries(
  Object.values(DETAIL_MAPS).flatMap(m => m.zones.map(z => [z.id, z]))
) as Record<string, DetailMap['zones'][number]>;
