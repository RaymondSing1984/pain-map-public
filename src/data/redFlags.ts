// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { RedFlag } from './types';

export const RED_FLAGS: RedFlag[] = [

  {
    id: 'chestPain',
    level: 'emergency',
    text: {
      zh: '胸口压迫感、紧缩感或疼痛（可能很轻微或时好时坏），尤其伴有气短、出冷汗、恶心，或疼痛放射到手臂、下颌、背部；或胸部、上腹部（心窝）不适在休息时也不缓解。怀疑心脏问题时请立即呼叫急救，不要等症状持续一段时间再决定。老年人、糖尿病患者和女性发生心梗时可能几乎没有胸痛，只表现为气短、乏力、虚弱等不典型症状',
      en: 'Chest pressure, tightness or pain (it may be mild or come and go), especially with shortness of breath, cold sweat, nausea, or pain spreading to the arm, jaw or back; or chest or upper-belly discomfort that does not settle with rest. If you suspect a heart problem, call your emergency number right away — do not wait to see whether it lasts. Older people, people with diabetes and women may have little or no chest pain during a heart attack, only less typical symptoms such as breathlessness, tiredness or weakness',
      ja: '胸の圧迫感・締めつけ感・痛み（軽い、または出たり消えたりすることもある）、特に息切れ、冷や汗、吐き気を伴う、または腕・あご・背中に広がる場合。または安静にしても治まらない胸やみぞおちの不快感。心臓の病気が疑われるときは、しばらく様子を見ずにすぐ救急車を呼んでください。高齢者・糖尿病の人・女性は、心筋梗塞でも胸の痛みがほとんどなく、息切れ・だるさ・脱力などの典型的でない症状だけのこともあります',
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
  "id": "thunderclap",
  "level": "emergency",
  "text": {
    "zh": "突然发生、在几分钟内（5 分钟内）达到最痛的剧烈头痛；不要等待满 5 分钟才求助。",
    "en": "A sudden severe headache reaching maximum intensity within minutes (within 5 minutes); do not wait 5 minutes before seeking help.",
    "ja": "突然起こり数分以内（5分以内）に最も強くなる激しい頭痛。5分たつまで助けを待たないでください。"
  }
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
      zh: '新出现的排尿困难、尿失禁或大便失禁；会阴、肛门周围或大腿内侧麻木（如擦拭时感觉变钝）；双腿放射痛或无力，或单腿放射痛、无力并同时有以上任何一种表现；或新出现的性功能障碍',
      en: 'New difficulty passing urine or loss of bladder or bowel control; numbness around the genitals, anus or inner thighs (e.g. it feels different when wiping); pain or weakness in both legs, or in one leg together with any of the above; or new sexual dysfunction',
      ja: '新たに出現した排尿困難・尿失禁・便失禁、陰部・肛門周囲・太もも内側のしびれ（拭いたときの感覚が鈍いなど）、両脚の痛みや脱力、または片脚の痛みや脱力に上記のいずれかを伴う、または新たな性機能障害',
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
      zh: '剧烈腹痛伴腹部发硬、呕血、黑便或便血、晕厥；或腹痛伴肚子胀、反复呕吐，且不排气、不排便',
      en: 'Severe abdominal pain with a hard, rigid belly, vomiting blood, black or bloody stools, or fainting; or abdominal pain with a swollen belly, repeated vomiting and not passing wind or stools',
      ja: 'お腹が板のように硬くなる激しい腹痛、吐血、黒色便・血便、失神。またはお腹の張りと繰り返す嘔吐があり、おならや便が出ない腹痛',
    },
  },
  {
    id: 'rhabdo',
    level: 'emergency',
    text: {
      zh: '剧烈或不习惯的运动、高温环境或挤压伤之后，出现远超预期的严重肌肉痛或肿胀、明显无力，或浓茶色/可乐色尿、尿量减少——出现其中任何一项都请立即去急诊（没有深色尿也不能排除）',
      en: 'After hard or unaccustomed exercise, heat exposure or a crush injury: severe muscle pain or swelling far beyond what you would expect, marked weakness, or tea- or cola-coloured urine or passing little urine — any one of these needs emergency care now (normal-coloured urine does not rule it out)',
      ja: '激しい・慣れない運動、暑い環境、重い物に挟まれる・下敷きになるけがの後に、予想をはるかに超える強い筋肉痛や腫れ、明らかな脱力、紅茶やコーラのような色の尿・尿量の減少のいずれかがある（どれか1つでもすぐに救急受診。尿の色が普通でも否定できません）',
    },
  },
  {
    id: 'softTissueInfection',
    level: 'emergency',
    text: {
      zh: '皮肤红肿迅速扩散（数小时内明显变大），疼痛剧烈且远超外表看起来的程度，或伴发热、皮肤发紫发黑、起水疱、精神很差（可能是严重的软组织感染）',
      en: 'Red, swollen skin that spreads fast (clearly bigger within hours), pain far worse than the skin looks, or with fever, purple or dark skin, blisters, or feeling very unwell (possible severe soft-tissue infection)',
      ja: '皮膚の赤みや腫れが急速に広がる（数時間ではっきり大きくなる）、見た目よりはるかに強い痛み、または発熱・皮膚の紫色や黒ずみ・水ぶくれ・ぐったりを伴う（重い軟部組織の感染症の可能性）',
    },
  },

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
    id: 'spinalMets',
    level: 'sameDay',
    text: {
      zh: '现在或过去患过癌症，并出现新的或越来越重的背痛、颈痛，持续剧痛，或夜间背痛影响睡眠（需当天联系医生；如同时走路困难、手脚无力或麻木、排尿排便异常，请立即急诊）',
      en: 'Current or past cancer with new or worsening back or neck pain, severe constant pain, or back pain at night that disturbs sleep (contact a doctor the same day; if you also have trouble walking, weakness or numbness in the arms or legs, or bladder or bowel problems, go to the emergency department now)',
      ja: '現在または過去にがんがあり、新たな・だんだん悪化する背中や首の痛み、続く激痛、眠りを妨げる夜間の背中の痛みがある（当日中に医師に連絡。歩きにくい、手足の脱力やしびれ、排尿・排便の異常を伴う場合はすぐ救急へ）',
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

  {
    id: 'headInjury',
    level: 'emergency',
    text: {
      zh: '头部受伤后出现呕吐（即使只有一次）、嗜睡、意识不清、哪怕很短暂的意识丧失、受伤前后的记忆缺失、抽搐，或持续头痛（不必等到加重）。请去急诊评估；儿童呕吐的原因及是否需要头部 CT 由医生判断',
      en: 'After a head injury: vomiting (even once), drowsiness, confusion, any loss of consciousness (even brief), memory loss for events before or after the injury, a seizure, or a persistent headache (do not wait for it to worsen). Go to the emergency department for assessment; a clinician should assess the cause of vomiting in children and decide whether a head CT is needed',
      ja: '頭をぶつけた後に、嘔吐（1回でも）・強い眠気・意識の混乱・短時間でも意識を失った・けがの前後の記憶がない・けいれん、または続く頭痛がある（悪化を待たない）。救急で診察を受けてください。子どもの嘔吐の原因や頭部CTの必要性は医師が判断します',
    },
  },
  {
    id: 'headInjuryBloodThinner',
    level: 'emergency',
    text: {
      zh: '正在服用抗凝药或抗血小板药（如华法林、利伐沙班、氯吡格雷；仅小剂量阿司匹林一种者除外）的人头部受伤，即使没有头痛或其他不适，也应去急诊评估（是否做头部 CT 由医生决定）',
      en: 'A head injury in someone taking a blood thinner or antiplatelet drug (such as warfarin, rivaroxaban or clopidogrel; aspirin alone is the exception) — go to the emergency department to be assessed even if there is no headache or other symptom (the doctor decides whether a head CT is needed)',
      ja: '抗凝固薬または抗血小板薬（ワルファリン、リバーロキサバン、クロピドグレルなど。アスピリン単独は除く）を飲んでいる人が頭をぶつけた場合は、頭痛などの症状がなくても救急で診察を受ける（頭部CTが必要かどうかは医師が判断）',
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
    level: 'sameDay',
    text: {
      zh: '数周内越来越重的头痛，早上或躺下时加重并伴呕吐，咳嗽或用力时加重，或伴性格、行为改变（需当天就医；如出现抽搐、意识改变或一侧肢体无力，请立即急诊）',
      en: 'A headache getting steadily worse over weeks, worse in the morning or lying down with vomiting, worse with coughing or straining, or with changes in personality or behaviour (see a doctor the same day; if there is a seizure, confusion or weakness on one side, go to the emergency department now)',
      ja: '数週間でだんだん悪化する頭痛で、朝や横になると悪化し嘔吐を伴う、せきやいきみで悪化する、または性格・行動の変化を伴う（当日中に受診。けいれん、意識の変化、片側の手足の脱力があればすぐ救急へ）',
    },
  },
  {
    id: 'gca',
    level: 'sameDay',
    text: {
      zh: '50 岁以上新出现的头痛，伴头皮或太阳穴触痛、咀嚼时下颌疼痛或视力变化（需当天就医；出现任何视力变化——哪怕只是一过性发黑、模糊或重影——也不要等到明天，请今天立即去急诊或眼科急诊；突然看不见请立即急诊）',
      en: 'New headache after age 50 with a tender scalp or temple, jaw pain when chewing, or vision changes (see a doctor the same day; with any vision change — even a brief blackout, blurring or double vision — do not wait until tomorrow, go to the emergency department or an eye emergency service today; sudden loss of vision needs emergency care now)',
      ja: '50歳以上で新たに始まった頭痛に、頭皮やこめかみの圧痛、噛むときのあごの痛み、視力の変化を伴う（当日中に受診。視力の変化があれば、一時的な視界の暗転・かすみ・二重に見えるだけでも翌日まで待たず、今日中に救急または眼科救急へ。急に見えなくなった場合はすぐ救急へ）',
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
    id: 'heartAttackSigns',
    level: 'emergency',
    text: {
      zh: '肩、手臂、颈部、下颌、上背或上腹部疼痛，伴出汗、恶心、头晕或气短；或活动时出现的这类疼痛休息几分钟后仍不缓解。可能是心脏病发作，请立即呼叫急救，不要自己开车去医院',
      en: 'Shoulder, arm, neck, jaw, upper back or upper belly pain with sweating, nausea, light-headedness or breathlessness; or such pain that comes on with exertion and does not stop after a few minutes of rest. This could be a heart attack: call your emergency number right away and do not drive yourself to hospital',
      ja: '肩・腕・首・あご・背中上部・みぞおちの痛みに、汗、吐き気、ふらつき、息切れを伴う。または体を動かすと起こるこうした痛みが、数分休んでも治まらない。心筋梗塞の可能性があるため、すぐに救急車を呼び、自分で運転して病院へ行かないでください',
    },
  },
  {
    id: 'cardiacExertion',
    level: 'sameDay',
    text: {
      zh: '肩、手臂、颈部、下颌、上背或上腹部的疼痛反复在活动、用力、情绪激动或受冷时出现，休息几分钟后缓解。这可能是心绞痛，请当天就医；疼痛休息后不缓解，或伴出汗、气短时，按上一条立即呼叫急救',
      en: 'Shoulder, arm, neck, jaw, upper back or upper belly pain that keeps coming on with exertion, stress, emotion or cold and stops after a few minutes of rest. This could be angina: get medical advice today. If the pain does not stop with rest, or comes with sweating or breathlessness, call your emergency number as in the item above',
      ja: '肩・腕・首・あご・背中上部・みぞおちの痛みが、体を動かしたとき、ストレスや感情の高ぶり、寒さで繰り返し起こり、数分休むと治まる。狭心症の可能性があるため、その日のうちに受診してください。休んでも治まらない、または汗や息切れを伴うときは、上の項目のとおりすぐに救急車を呼んでください',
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
    level: 'emergency',
    text: {
      zh: '摔倒或受伤后肩部外形明显异常（凹陷、突起），或肩膀完全不能活动（可能是脱位或骨折）：用另一只手或布带托住患肢，不要自行复位，立即去急诊',
      en: 'After a fall or injury the shoulder looks deformed (a dip or bump), or you cannot move it at all (possible dislocation or fracture): support the arm with your other hand or a sling, do not try to put it back yourself, and go to the emergency department now',
      ja: '転倒やけがの後、肩の形が明らかにおかしい（へこみ・出っぱり）、またはまったく動かせない（脱臼や骨折の可能性）：反対の手や三角巾で腕を支え、自分で戻そうとせず、すぐ救急外来へ',
    },
  },
  {
    id: 'shoulderWeakAfterInjury',
    level: 'urgent',
    text: {
      zh: '受伤后肩部外形正常、能活动，但明显无力、抬臂困难（可能是肩袖撕裂，请在几天内就医评估）',
      en: 'After an injury the shoulder looks normal and can move, but is clearly weak or hard to lift (possible rotator cuff tear — see a doctor within a few days)',
      ja: 'けがの後、肩の形は正常で動かせるが、明らかに力が入らない・腕を上げにくい（腱板断裂の可能性。数日以内に受診）',
    },
  },
  {
    id: 'bicepsRupture',
    level: 'urgent',
    text: {
      zh: '肩前或肘前突然“啪”一声剧痛，随后上臂出现鼓包或凹陷、淤青（肘前断裂宜尽早由骨科评估，拖延数周可能增加手术修复难度）',
      en: 'A sudden "pop" with sharp pain at the front of the shoulder or elbow, followed by a bulge or dent in the upper arm and bruising (a tear at the front of the elbow should be seen by an orthopaedic doctor early — waiting weeks can make surgical repair harder)',
      ja: '肩の前やひじの前で突然「ブチッ」と激痛が走り、その後上腕にこぶやへこみ、あざが出た（ひじの前の断裂は早めに整形外科を受診。数週間遅れると手術での修復が難しくなることがあります）',
    },
  },
  {
    id: 'scaphoid',
    level: 'urgent',
    text: {
      zh: '摔倒手撑地后，拇指根部的手腕处（“鼻烟窝”）压痛或肿胀（可能是手舟骨骨折，即使能活动也需要及时评估和影像检查；第一次 X 线正常也不能完全排除，仍怀疑时应固定保护手腕，并按医生安排复查或做 MRI）',
      en: 'After falling on an outstretched hand, tenderness or swelling at the base of the thumb on the wrist (possible scaphoid fracture — needs prompt assessment and imaging even if you can move it; a normal first X-ray does not fully rule it out, so if it is still suspected keep the wrist protected and splinted and follow your doctor’s plan for a repeat X-ray or MRI)',
      ja: '手をついて転んだ後、手首の親指の付け根（嗅ぎたばこ窩）の圧痛や腫れ（舟状骨骨折の可能性。動かせても早めの診察と画像検査が必要です。最初のレントゲンが正常でも完全には否定できないため、疑いが残る間は手首を固定して守り、医師の指示で再撮影やMRIを受ける）',
    },
  },
  {
  "id": "handInfection",
  "level": "sameDay",
  "text": {
    "zh": "手指或手掌红肿、发烫、疼痛（可能是感染，需当天就医；如伴高热或发冷寒战、心跳或呼吸很快、头晕，或意识不清，请立即急诊）",
    "en": "Red, hot, swollen and painful fingers or palm (possible infection: get medical advice today; go to the emergency department now if there is a very high temperature or shivering, a fast heartbeat or fast breathing, dizziness, or confusion)",
    "ja": "指や手のひらが赤く熱をもち腫れて痛む（感染の可能性があり、その日のうちに受診。高熱や寒気・震え、速い脈や呼吸、めまい、意識の混乱を伴う場合はすぐに救急受診）"
  }
},
  {
    id: 'handBite',
    level: 'sameDay',
    text: {
      zh: '被人或动物（包括猫、狗）咬伤、抓伤，或打架时拳头撞到对方牙齿（需当天就医清洗伤口，评估是否需要抗生素和破伤风针；被动物咬伤可能还需要狂犬病疫苗，越早越好）',
      en: 'A human or animal bite or scratch (including cats and dogs), or a punch injury against someone\'s teeth (see a doctor the same day for wound cleaning and to check whether you need antibiotics or a tetanus shot; animal bites may also need rabies vaccine — the sooner the better)',
      ja: '人や動物（犬・猫を含む）にかまれた・ひっかかれた、またはけんかでこぶしが相手の歯に当たった（当日中に受診し、傷の洗浄と、抗菌薬・破傷風の予防が必要か確認を。動物の場合は狂犬病ワクチンが必要なこともあり、早いほどよい）',
    },
  },
  {
    id: 'gallbladder',
    level: 'sameDay',
    text: {
      zh: '右上腹或右肩胛骨处剧痛（常在油腻饮食后出现）持续数小时不缓解（需当天就医）；如伴发热、寒战、皮肤或眼白发黄，或精神很差，请立即去急诊',
      en: 'Severe pain in the upper right belly or right shoulder blade (often after fatty meals) lasting hours (see a doctor the same day); if there is also fever, shivering, yellowing of the skin or eyes, or you feel very unwell, go to the emergency department now',
      ja: '右上腹部や右肩甲骨の激しい痛み（脂っこい食事の後に起こりやすい）が数時間続く（当日中に受診）。発熱・悪寒、皮膚や白目の黄ばみがある、またはぐったりしている場合はすぐ救急へ',
    },
  },
  {
    id: 'kidney',
    level: 'sameDay',
    text: {
      zh: '腰侧（肋骨下方）或下腹痛（可放射到腹股沟）伴发热、尿痛、尿中带血，或阵发性剧烈绞痛（发热伴寒战、精神很差、无法排尿、只有一个肾或正在怀孕时请去急诊；50 岁以上第一次出现这种剧痛，也请去急诊排除主动脉问题）',
      en: 'Pain in the flank (below the ribs at the side of the back) or lower tummy, which may spread to the groin, with fever, painful urination, blood in the urine, or waves of severe cramping pain (go to the emergency department if there is fever with shivering, you feel very unwell, cannot pass urine, have only one kidney or are pregnant; if you are over 50 and this is the first time, also go to the emergency department to rule out an aortic problem)',
      ja: 'わき腹〜腰の横（肋骨の下）や下腹部の痛み（足のつけ根に広がることもある）に、発熱・排尿痛・血尿を伴う、または波のように来る激痛（悪寒を伴う発熱、ぐったりしている、尿が出ない、腎臓が1つしかない、妊娠中の場合は救急へ。50歳以上で初めてこのような激痛が起きた場合も、大動脈の病気を除外するため救急へ）',
    },
  },
  {
    id: 'shingles',
    level: 'urgent',
    text: {
      zh: '身体一侧呈带状分布的烧灼痛或刺痛，随后出现成簇水疱（带状疱疹：抗病毒药在出疹后 72 小时内开始效果最好，请在 1–2 天内就医；免疫力低下者请当天就医）',
      en: 'Burning or stabbing pain in a band on one side of the body, followed by a blistering rash (shingles — antiviral treatment works best if started within 72 hours of the rash, so see a doctor within 1–2 days; if your immune system is weakened, see a doctor the same day)',
      ja: '体の片側に帯状に広がる焼けるような痛み・刺す痛みの後に、水ぶくれの発疹が出る（帯状疱疹：抗ウイルス薬は発疹から72時間以内に始めると効果的なので1〜2日以内に受診。免疫力が低下している人は当日中に受診）',
    },
  },
  {
    id: 'shinglesEye',
    level: 'sameDay',
    text: {
      zh: '额头、眼周或鼻尖一侧出现疼痛和水疱，或同时眼睛发红、疼痛、看东西模糊（可能是眼部带状疱疹，需当天就医，可能需要眼科检查）',
      en: 'Pain and blisters on one side of the forehead, around the eye or on the tip of the nose, or with a red, painful eye or blurred vision (possible shingles affecting the eye — see a doctor the same day; an eye check may be needed)',
      ja: '片側の額・目のまわり・鼻先の痛みと水ぶくれ、または目の充血・痛み・見えにくさを伴う（眼部帯状疱疹の可能性。当日中に受診し、眼科の診察が必要なことがあります）',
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
    id: 'spinalInfection',
    level: 'sameDay',
    text: {
      zh: '发热（或近期有感染、静脉注射毒品、近期做过脊柱手术或注射）同时出现剧烈、持续加重的背痛或颈痛，或脊柱某一点明显压痛（可能是脊柱感染，需当天就医；伴手脚无力、麻木或排尿异常时请立即急诊）',
      en: 'Fever (or a recent infection, injecting drugs, or recent spinal surgery or injection) with severe, worsening back or neck pain, or marked tenderness over one spot of the spine (possible spinal infection — see a doctor the same day; if you also have arm or leg weakness, numbness or bladder problems, go to the emergency department now)',
      ja: '発熱（または最近の感染症、薬物の静脈注射、最近の背骨の手術・注射）に加えて、強くだんだん悪化する背中や首の痛み、または背骨の一点の強い圧痛がある（脊椎の感染の可能性があり当日中に受診。手足の脱力・しびれ・排尿の異常を伴う場合はすぐ救急へ）',
    },
  },
  {
    id: 'pregnancy',
    level: 'emergency',
    text: {
      zh: '怀孕或可能怀孕（月经推迟）时出现腹痛（常在下腹一侧）、阴道出血，或肩尖痛伴头晕、晕厥；或怀孕期间胎动明显减少',
      en: 'Tummy pain (often low down on one side), vaginal bleeding, or shoulder-tip pain with dizziness or fainting when you are or might be pregnant (late period); or the baby moving much less during pregnancy',
      ja: '妊娠中または妊娠の可能性（生理の遅れ）があるときの腹痛（下腹部の片側に多い）・性器出血、または肩先の痛みとめまい・失神。または妊娠中に胎動が明らかに減った',
    },
  },
  {
  "id": "preeclampsia",
  "level": "emergency",
  "text": {
    "zh": "怀孕期间（通常在 20 周后，但更早也可能）或产后数周出现剧烈头痛、视物模糊或眼前闪光、上腹或右上腹痛，或脸和手突然肿胀",
    "en": "During pregnancy (usually after 20 weeks, but possible earlier) or the weeks after birth: severe headache, blurred vision or flashing lights, upper or right-upper abdominal pain, or sudden swelling of the face and hands",
    "ja": "妊娠中（通常20週以降ですが、それ以前もありえます）や産後数週間の激しい頭痛、目のかすみ・光が見える、上腹部・右上腹部痛、顔や手の突然のむくみ"
  }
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
      ja: '突然の精巣・陰のうの激痛や腫れ（男の子や10代は下腹部の痛みと吐き気しか訴えないことがあるので陰のうを確認）。精巣捻転は約6時間以内の手術が必要なことがあります',
    },
  },
  {
    id: 'ovarianTorsion',
    level: 'emergency',
    text: {
      zh: '女性（包括女孩）突然发生的一侧下腹剧痛，常伴恶心呕吐（可能是卵巢扭转或卵巢囊肿破裂）',
      en: 'In a woman or girl: sudden severe pain on one side of the lower belly, often with nausea or vomiting (possible ovarian torsion or a burst ovarian cyst)',
      ja: '女性（女の子を含む）の突然の片側の下腹部の激痛で、吐き気や嘔吐を伴うことが多い（卵巣捻転や卵巣のう腫の破裂の可能性）',
    },
  },
  {
    id: 'hipFracture',
    level: 'emergency',
    text: {
      zh: '老年人摔倒后髋部、臀部、大腿或腹股沟疼痛，无法站立或行走',
      en: 'An older person with hip, buttock, thigh or groin pain after a fall who cannot stand or walk',
      ja: '高齢者が転倒後に股関節・お尻・太もも・足の付け根が痛み、立つことや歩くことができない',
    },
  },
  {
    id: 'hipFractureWalk',
    level: 'sameDay',
    text: {
      zh: '老年人摔倒后还能走，但髋部、腹股沟或大腿负重时疼痛（可能是不明显的髋部骨折，需当天拍片）',
      en: 'An older person who can still walk after a fall but has hip, groin or thigh pain when bearing weight (possible hidden hip fracture — needs an X-ray the same day)',
      ja: '高齢者が転倒後に歩けるものの、体重をかけると股関節・足の付け根・太ももが痛む（見逃されやすい股関節の骨折の可能性。当日中にレントゲンを）',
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
    level: 'sameDay',
    text: {
      zh: '受伤后膝盖迅速肿起、卡住（伸不直）、打软腿，或无法负重行走（需当天就医；膝盖明显变形，或小腿变冷、发白、麻木时请立即急诊）',
      en: 'After an injury the knee swells quickly, locks (cannot straighten), gives way, or you cannot bear weight on it (see a doctor the same day; if the knee is visibly deformed, or the lower leg turns cold, pale or numb, go to the emergency department now)',
      ja: 'けがの後、ひざがすぐに腫れた、引っかかって伸ばせない、ガクッと崩れる、体重をかけられない（当日中に受診。ひざが明らかに変形している、すねから下が冷たく白い・しびれる場合はすぐ救急へ）',
    },
  },
  {
    id: 'ankleInjury',
    level: 'sameDay',
    text: {
      zh: '受伤后完全不能负重，或走不了 4 步（可能骨折，请当天就医评估；脚明显变形、听到骨头断裂声、麻木刺痛，或脚发白发青发冷请立即去急诊）。踝部疼痛时内、外踝后缘或尖端有骨压痛，或足中段疼痛时足舟骨、第五跖骨底有骨压痛，同样是需要拍片排查骨折的指征',
      en: 'After an injury you cannot put any weight on the foot or cannot take 4 steps (possible fracture — see a doctor today; go to the emergency department now if the foot looks deformed, you heard a crack, it is numb or tingling, or it is pale, blue or cold). Ankle pain with bone tenderness at the back edge or tip of either ankle bone, or midfoot pain with bone tenderness at the navicular or the base of the fifth metatarsal, is also a reason for an X-ray to check for a fracture',
      ja: 'けがの後に全く体重をかけられない、または4歩歩けない（骨折の可能性。当日中に受診。足が明らかに変形している、骨が折れる音がした、しびれ・ピリピリ感がある、足が白い・青い・冷たい場合はすぐ救急へ）。足首の痛みで内・外くるぶしの後ろのふちや先端に骨の圧痛がある場合、または足の中央部の痛みで舟状骨や第5中足骨底に骨の圧痛がある場合も、骨折を調べるレントゲンが必要な目安です',
    },
  },
  {
  "id": "achillesRupture",
  "level": "sameDay",
  "text": {
    "zh": "脚跟后方突然“啪”一声或像被踢了一下，之后无法踮脚（可能是跟腱断裂，请当天寻求紧急医疗评估，不要继续训练或自行做断裂测试）",
    "en": "A sudden pop or kicked feeling behind the heel, followed by inability to stand on tiptoe (possible Achilles rupture: seek urgent assessment today; do not continue training or perform a home rupture test)",
    "ja": "かかとの後ろで突然切れる音や蹴られた感じがし、その後つま先立ちができない（アキレス腱断裂の可能性。当日中に緊急の診察を受け、運動継続や家庭での断裂テストはしないでください）"
  }
},
  {
    id: 'stressFracture',
    level: 'urgent',
    text: {
      zh: '骨头上一个点持续或反复的明显压痛，跑跳或负重时疼痛（可能是疲劳性骨折）。早期休息后疼痛可能缓解，不能因此排除；请先停止跑跳等冲击活动并尽快评估，无法正常负重或髋/腹股沟严重疼痛时应更快就医',
      en: 'Persistent or recurring sharp tenderness on one spot of a bone, with pain on running, jumping or bearing weight (possible stress fracture). Early on the pain can ease with rest, so that does not rule it out — stop impact activity and get it checked soon; if you cannot walk normally or have severe hip or groin pain, get seen sooner',
      ja: '骨の一点を押すと続けて、または繰り返し強く痛み、走る・跳ぶ・体重をかけると痛む（疲労骨折の可能性）。初期は安静で痛みが和らぐことがあり、それだけでは否定できません。ジャンプやランニングなどの衝撃を伴う活動をやめて早めに受診し、普通に歩けない、股関節・鼠径部の強い痛みがある場合はさらに急いでください',
    },
  },
  {
    id: 'diabeticFoot',
    level: 'sameDay',
    text: {
      zh: '糖尿病患者足部新出现伤口、发红、肿胀、发热、颜色改变或变形，无论是否疼痛（神经病变可使严重足病不痛；足部红肿发热或变形时，可能是糖尿病引起的足部骨关节破坏（夏科氏足），请不要负重；伴发烧、精神差，或脚发黑、发冷时请去急诊）',
      en: 'In someone with diabetes, a new foot wound, redness, swelling, warmth, colour change or deformity — whether or not it hurts (nerve damage can hide pain in a serious foot problem; if the foot is red, hot, swollen or misshapen it could be diabetic bone and joint breakdown (Charcot foot), so keep weight off it; go to the emergency department if there is fever, you feel very unwell, or the foot turns black or cold)',
      ja: '糖尿病のある人の足に、新しい傷・赤み・腫れ・熱感・色の変化・変形が出た場合は、痛みの有無にかかわらず（神経障害のため重い足の病気でも痛まないことがあります。足が赤く腫れて熱をもつ、または変形しているときは、糖尿病による足の骨・関節の破壊（シャルコー足）の可能性があるため体重をかけない。発熱、ぐったりしている、足が黒い・冷たい場合は救急へ）',
    },
  },
];

export const GLOBAL_RED_FLAGS = [

  'headInjury',
  'headInjuryBloodThinner',
  'chestPain',
  'strokeSigns',
  'thunderclap',
  'caudaEquina',
  'rapidWeakness',
  'majorTrauma',
  'pe',
  'acuteAbdomen',
  'rhabdo',
  'softTissueInfection',
  'hotJoint',
  'systemic',
  'cancerHistory',
  'nightPain',
  'neuroDeficit',
  'immune',
];

export const RED_FLAG_MAP = Object.fromEntries(RED_FLAGS.map(f => [f.id, f]));
