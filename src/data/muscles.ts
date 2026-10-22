// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { Muscle } from './types';

export const MUSCLES: Muscle[] = [

  {
  "id": "upperTrapezius",
  "name": {
    "zh": "斜方肌上部",
    "en": "Upper trapezius",
    "ja": "僧帽筋上部"
  },
  "latin": "Trapezius (upper fibres)",
  "showOn": [
    "neckBack"
  ],
  "where": {
    "zh": "从后脑勺和颈后延伸到肩膀顶部的大块肌肉，就是平时说的“肩颈”。",
    "en": "The large muscle running from the back of the head and neck to the top of the shoulder — the classic \"neck-and-shoulder\" area.",
    "ja": "後頭部・首の後ろから肩の上まで広がる大きな筋肉。いわゆる「肩こり」の場所です。"
  },
  "pain": {
    "zh": "紧张型头痛可累及头部、面部或颈部两侧；这种分布不能确定斜方肌是疼痛来源。",
    "en": "Tension-type headache can affect both sides of the head, face or neck. This distribution does not identify trapezius as its source.",
    "ja": "緊張型頭痛は頭・顔・首の両側に出ることがあります。この分布から僧帽筋が原因とは判断できません。"
  },
  "causes": {
    "zh": [
      "NHS 颈痛资料列出不良姿势，例如长时间坐在桌前。",
      "办公时肩膀一直绷紧、没有放松。"
    ],
    "en": [
      "NHS neck-pain information lists poor posture, for example sitting at a desk for a long time.",
      "Keeping the shoulders tense rather than relaxed at the workstation."
    ],
    "ja": [
      "NHSの首の痛みの資料には、長時間机に向かうなどの不良姿勢が挙げられています。",
      "デスク作業中に肩の力が抜けず、こわばったままでいる。"
    ]
  },
  "exercises": [
    "upperTrapStretch",
    "neckRom",
    "chinTuck",
    "scapularSqueeze",
    "heat"
  ],
  "tips": {
    "zh": [
      "办公键盘放在略低于肘部的高度。",
      "办公时经常短暂休息，比很久才休息一次更合适；这里不规定固定分钟数。"
    ],
    "en": [
      "Position the keyboard just below elbow height.",
      "Take short, frequent breaks from desk work; no fixed minute interval is specified here."
    ],
    "ja": [
      "キーボードはひじより少し低い高さに置きます。",
      "デスク作業では短い休憩をこまめに取り、このページで一律の分間隔は定めません。"
    ]
  },
  "avoid": {
    "zh": [],
    "en": [],
    "ja": []
  }
},
  {
  "id": "levatorScapulae",
  "name": {
    "zh": "肩胛提肌",
    "en": "Levator scapulae",
    "ja": "肩甲挙筋"
  },
  "latin": "Levator scapulae",
  "showOn": [
    "neckBack",
    "shoulderBlade"
  ],
  "where": {
    "zh": "肩胛提肌从第 1–4 颈椎横突延伸至肩胛骨内侧缘。",
    "en": "Levator scapulae runs from the transverse processes of C1–C4 to the medial border of the scapula.",
    "ja": "肩甲挙筋は第1〜4頸椎の横突起から肩甲骨の内側縁へ延びます。"
  },
  "pain": {
    "zh": "NHS 颈痛资料列出的常见原因包括睡眠时颈部处于别扭的位置；出现“落枕”并不能确定是肩胛提肌引起的。",
    "en": "NHS neck-pain information includes awkward neck position during sleep as a cause. A stiff neck does not identify levator scapulae as its source.",
    "ja": "NHSの首の痛みの資料には睡眠時の不自然な首の位置が原因として挙げられています。「寝違え」だけで肩甲挙筋が原因とは判断できません。"
  },
  "causes": {
    "zh": [
      "睡姿不良、枕头不合适",
      "长时间把头转向一侧（屏幕放在侧面）"
    ],
    "en": [
      "Awkward sleeping position or unsuitable pillow",
      "Keeping the head turned to one side for long (screen placed off to the side)"
    ],
    "ja": [
      "寝相や合わない枕",
      "長時間首を片側に向けている（画面が横にある）"
    ]
  },
  "exercises": [
    "levatorStretch",
    "neckRom",
    "heat"
  ],
  "tips": {
    "zh": [
      "屏幕放在正前方",
      "选择能让颈部保持中立的枕头高度"
    ],
    "en": [
      "Place your screen directly in front of you",
      "Choose a pillow height that keeps your neck level"
    ],
    "ja": [
      "画面は正面に置く",
      "首がまっすぐ保てる高さの枕を選ぶ"
    ]
  },
  "avoid": {
    "zh": [
      "趴着睡、头长时间扭向一侧"
    ],
    "en": [
      "Sleeping on your stomach with the head twisted to one side"
    ],
    "ja": [
      "うつぶせで首を横にねじったまま寝る"
    ]
  }
},
  {
  "id": "sternocleidomastoid",
  "name": {
    "zh": "胸锁乳突肌",
    "en": "Sternocleidomastoid (SCM)",
    "ja": "胸鎖乳突筋"
  },
  "latin": "Sternocleidomastoideus",
  "showOn": [
    "neckFront"
  ],
  "where": {
    "zh": "颈部前侧，从耳后斜向下到锁骨和胸骨，转头时可以看到它鼓起。",
    "en": "At the front of the neck, running diagonally from behind the ear to the collarbone and breastbone — you can see it stand out when you turn your head.",
    "ja": "首の前、耳の後ろから鎖骨・胸骨へ斜めに走る筋肉。首を回すと浮き上がって見えます。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [
      "NHS 颈痛资料列出不良姿势，例如长时间坐在桌前。",
      "挥鞭样损伤、长期咳嗽"
    ],
    "en": [
      "NHS neck-pain information lists poor posture, for example sitting at a desk for a long time.",
      "Whiplash or a long-lasting cough"
    ],
    "ja": [
      "NHSの首の痛みの資料には、長時間机に向かうなどの不良姿勢が挙げられています。",
      "むち打ち、長引くせき"
    ]
  },
  "exercises": [
    "chinTuck",
    "neckRom",
    "heat"
  ],
  "tips": {
    "zh": [
      "调整屏幕高度，减少仰头和低头",
      "咳嗽超过 3 周要就医查明原因"
    ],
    "en": [
      "Adjust screen height to reduce looking up or down",
      "See a doctor about a cough that lasts more than 3 weeks"
    ],
    "ja": [
      "画面の高さを調整し、見上げる・見下ろす時間を減らす",
      "3週間以上続くせきは受診して原因を調べる"
    ]
  },
  "avoid": {
    "zh": [],
    "en": [],
    "ja": []
  }
},
  {
  "id": "scalenes",
  "name": {
    "zh": "斜角肌",
    "en": "Scalenes",
    "ja": "斜角筋"
  },
  "latin": "Musculi scaleni",
  "showOn": [
    "neckFront"
  ],
  "where": {
    "zh": "颈部两侧较深处，从颈椎连到第一、二肋骨。",
    "en": "Deep in the sides of the neck, from the neck bones to the first and second ribs.",
    "ja": "首の両横の深いところ、首の骨から第1・第2肋骨につながる筋肉。"
  },
  "pain": {
    "zh": "颈痛伴手臂麻木、针刺感或发冷需要就医评估；不能据此判断是斜角肌或哪一条神经的问题。",
    "en": "Neck pain with arm tingling or a cold arm needs medical assessment. It does not identify a scalene muscle or a particular nerve as the cause.",
    "ja": "首の痛みに腕のしびれや冷たさが伴う場合は診察を受けてください。斜角筋や特定の神経が原因とは判断できません。"
  },
  "causes": {
    "zh": [
      "挥鞭样损伤、睡姿不良"
    ],
    "en": [
      "Whiplash or an awkward sleeping position"
    ],
    "ja": [
      "むち打ち、悪い寝姿勢"
    ]
  },
  "exercises": [
    "chinTuck",
    "neckRom",
    "heat"
  ],
  "tips": {
    "zh": [
      "不要搬抬超过自己能轻松应付的重量。"
    ],
    "en": [
      "Do not lift or handle more than you can easily manage."
    ],
    "ja": [
      "楽に扱える以上の重さを持ち上げたり運んだりしないでください。"
    ]
  },
  "avoid": {
    "zh": [],
    "en": [],
    "ja": []
  }
},
  {
  "id": "suboccipitals",
  "name": {
    "zh": "枕下肌群",
    "en": "Suboccipital muscles",
    "ja": "後頭下筋群"
  },
  "latin": "Musculi suboccipitales",
  "showOn": [
    "headBack"
  ],
  "where": {
    "zh": "枕下肌位于颅底的枕骨下方。",
    "en": "The suboccipital muscles lie just below the occipital bone at the base of the skull.",
    "ja": "後頭下筋は頭蓋底の後頭骨のすぐ下にあります。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [
      "NHS 颈痛资料列出不良姿势，例如长时间坐在桌前。",
      "NHS 头痛资料也列出视力问题；不能据此判断某块颈部肌肉受累。",
      "精神紧张、睡眠不足"
    ],
    "en": [
      "NHS neck-pain information lists poor posture, for example sitting at a desk for a long time.",
      "NHS headache information also lists eyesight problems; this does not identify a neck muscle as the cause.",
      "Stress and poor sleep"
    ],
    "ja": [
      "NHSの首の痛みの資料には、長時間机に向かうなどの不良姿勢が挙げられています。",
      "NHSの頭痛の資料には視力の問題も挙げられていますが、これで首の筋が原因とは判断できません。",
      "ストレス、睡眠不足"
    ]
  },
  "exercises": [
    "chinTuck",
    "neckRom",
    "heat"
  ],
  "tips": {
    "zh": [
      "避免长时间盯屏幕造成眼疲劳。",
      "屏幕距离约一臂长"
    ],
    "en": [
      "Avoid straining your eyes for long periods, for example at a screen.",
      "Keep the screen about an arm's length away"
    ],
    "ja": [
      "画面を見るなどして長時間目を酷使しないでください。",
      "画面は腕の長さほど離す"
    ]
  },
  "avoid": {
    "zh": [
      "长时间下巴前伸"
    ],
    "en": [
      "Holding the chin poked forward for long periods"
    ],
    "ja": [
      "長時間あごを前に突き出す"
    ]
  }
},
  {
  "id": "temporalis",
  "name": {
    "zh": "颞肌",
    "en": "Temporalis",
    "ja": "側頭筋"
  },
  "latin": "Temporalis",
  "showOn": [
    "headFront"
  ],
  "where": {
    "zh": "太阳穴处扇形的咀嚼肌，用力咬牙时可以摸到它收缩。",
    "en": "A fan-shaped chewing muscle over the temple — you can feel it tighten when you clench your teeth.",
    "ja": "こめかみにある扇形の咀嚼筋。歯をかみしめると動くのがわかります。"
  },
  "pain": {
    "zh": "颞下颌关节紊乱可能伴太阳穴周围头痛；单凭这一症状不能确定颞肌是病因。",
    "en": "Temporomandibular disorder may include headache around the temples. This alone does not identify temporalis as the cause.",
    "ja": "顎関節症ではこめかみの周りに頭痛が出ることがあります。この症状だけで側頭筋が原因とは判断できません。"
  },
  "causes": {
    "zh": [
      "白天咬牙或夜间磨牙",
      "精神压力",
      "经常嚼口香糖或硬食"
    ],
    "en": [
      "Clenching by day or grinding at night",
      "Stress",
      "Frequent gum chewing or hard foods"
    ],
    "ja": [
      "日中の食いしばり、夜間の歯ぎしり",
      "ストレス",
      "ガムや硬い物をよく噛む"
    ]
  },
  "exercises": [
    "jawRelax",
    "heat"
  ],
  "tips": {
    "zh": [
      "夜间磨牙者可请牙医评估是否需要咬合垫",
      "牙痛要先排除牙齿本身的问题"
    ],
    "en": [
      "If you grind at night, ask a dentist about a night guard",
      "Toothache should first be checked by a dentist"
    ],
    "ja": [
      "夜の歯ぎしりがあれば歯科でマウスピースを相談",
      "歯の痛みはまず歯科で歯そのものの問題を確認"
    ]
  },
  "avoid": {
    "zh": [
      "嚼口香糖、啃硬物"
    ],
    "en": [
      "Chewing gum and very hard foods"
    ],
    "ja": [
      "ガム、硬い食べ物"
    ]
  }
},
  {
  "id": "masseter",
  "name": {
    "zh": "咬肌",
    "en": "Masseter",
    "ja": "咬筋"
  },
  "latin": "Masseter",
  "showOn": [
    "headFront"
  ],
  "where": {
    "zh": "下颌角上方的脸颊处，咬紧牙时会鼓起。",
    "en": "In the cheek above the angle of the jaw; it bulges when you bite down.",
    "ja": "えらの上の頬にある筋肉。かみしめると盛り上がります。"
  },
  "pain": {
    "zh": "下颌、脸颊、耳朵前方或耳内疼痛，像牙痛；可伴张口受限、下颌关节弹响（颞下颌关节紊乱）。",
    "en": "Pain in the jaw, cheek, in front of or inside the ear, sometimes like a toothache; may come with limited mouth opening and jaw clicking (temporomandibular disorder, TMD).",
    "ja": "あご、頬、耳の前や耳の中の痛み、歯痛のような痛み。口が開きにくい、あごがカクカク鳴る（顎関節症）を伴うことがあります。"
  },
  "causes": {
    "zh": [
      "咬牙、磨牙",
      "精神压力",
      "经常嚼口香糖或咬笔帽"
    ],
    "en": [
      "Clenching or grinding the teeth",
      "Stress",
      "Often chewing gum or pen tops"
    ],
    "ja": [
      "食いしばり、歯ぎしり",
      "ストレス",
      "ガムやペンのキャップをよく噛む"
    ]
  },
  "exercises": [
    "jawRelax",
    "heat"
  ],
  "tips": {
    "zh": [
      "疼痛期吃软食，把食物切小块",
      "颞下颌关节不适时避免张口过大的哈欠。"
    ],
    "en": [
      "Eat soft food cut into small pieces during a flare",
      "With temporomandibular symptoms, avoid yawning too wide."
    ],
    "ja": [
      "痛い時期はやわらかい物を小さく切って食べる",
      "顎関節が不調のときは大きく口を開けるあくびを避けます。"
    ]
  },
  "avoid": {
    "zh": [
      "嚼口香糖、咬笔帽、咬指甲"
    ],
    "en": [
      "Chewing gum or pen tops, biting nails"
    ],
    "ja": [
      "ガムやペンのキャップを噛む、爪かみ"
    ]
  }
},

  {
  "id": "pectoralisMajor",
  "name": {
    "zh": "胸大肌",
    "en": "Pectoralis major",
    "ja": "大胸筋"
  },
  "latin": "Pectoralis major",
  "showOn": [
    "chest"
  ],
  "where": {
    "zh": "胸前大块肌肉，从锁骨和胸骨连到上臂。",
    "en": "The large muscle across the front of the chest, from the collarbone and breastbone to the upper arm.",
    "ja": "胸の前の大きな筋肉。鎖骨・胸骨から上腕につながります。"
  },
  "pain": {
    "zh": "胸部受伤或运动后的疼痛可能与胸部扭拉伤有关，但不能通过按压或活动重现疼痛来排除其他原因。胸痛请先按危险信号判断就医紧急程度。",
    "en": "Pain after a chest injury or exercise may involve a chest strain, but reproducing pain with movement or pressure does not exclude other causes. Follow the chest-pain warning signs for urgency.",
    "ja": "胸のけがや運動後の痛みは筋を傷めたためのこともありますが、押したり動かしたりして痛むことだけで他の原因は除外できません。胸痛の危険なサインに従って受診してください。"
  },
  "causes": {
    "zh": [
      "NHS 扭拉伤资料列出热身不足、肌肉疲劳和运动等常见因素。",
      "胸部受伤或运动后的疼痛可能与胸部扭拉伤有关，仍需结合胸痛危险信号评估。"
    ],
    "en": [
      "NHS sprain-and-strain information lists inadequate warm-up, tired muscles and sport among common factors.",
      "Pain after a chest injury or exercise may involve a chest strain; assess chest-pain warning signs as well."
    ],
    "ja": [
      "NHSの捻挫・肉離れの資料には、準備運動不足、筋肉の疲労、スポーツなどが挙げられています。",
      "胸のけがや運動後の痛みは筋を傷めたためのこともありますが、胸痛の危険なサインも確認してください。"
    ]
  },
  "exercises": [
    "scapularSqueeze",
    "thoracicExtension",
    "heat"
  ],
  "tips": {
    "zh": [
      "扭拉伤恢复期间先避免剧烈活动；何时恢复应结合损伤和症状评估。"
    ],
    "en": [
      "Avoid strenuous activity during recovery from a sprain or strain; timing of return depends on the injury and symptoms."
    ],
    "ja": [
      "捻挫・肉離れの回復中は激しい活動を避け、再開時期はけがと症状に応じて判断します。"
    ]
  },
  "avoid": {
    "zh": [
      "自行判断胸痛是“肌肉拉伤”而忽视气短、出汗等症状"
    ],
    "en": [
      "Deciding chest pain is \"just a pulled muscle\" while ignoring breathlessness, sweating or similar symptoms"
    ],
    "ja": [
      "息切れや冷や汗などがあるのに「ただの筋肉痛」と自己判断する"
    ]
  }
},
  {
  "id": "pectoralisMinor",
  "name": {
    "zh": "胸小肌",
    "en": "Pectoralis minor",
    "ja": "小胸筋"
  },
  "latin": "Pectoralis minor",
  "showOn": [
    "chest",
    "shoulderFront"
  ],
  "where": {
    "zh": "在胸大肌深层，从第 3–5 肋骨连到肩前方的喙突。",
    "en": "Beneath pectoralis major, running from ribs 3–5 up to a bony point at the front of the shoulder (the coracoid).",
    "ja": "大胸筋の下、第3〜5肋骨から肩の前の骨の突起（烏口突起）につながる筋肉。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [
      "NHS 颈痛资料列出不良姿势，例如长时间坐在桌前。"
    ],
    "en": [
      "NHS neck-pain information lists poor posture, for example sitting at a desk for a long time."
    ],
    "ja": [
      "NHSの首の痛みの資料には、長時間机に向かうなどの不良姿勢が挙げられています。"
    ]
  },
  "exercises": [
    "scapularSqueeze",
    "thoracicExtension"
  ],
  "tips": {
    "zh": [
      "肩部理疗也可能包括整体姿势的调整。"
    ],
    "en": [
      "Shoulder physiotherapy may also address overall posture."
    ],
    "ja": [
      "肩の理学療法では全体の姿勢も扱うことがあります。"
    ]
  },
  "avoid": {
    "zh": [
      "连续几小时弓背窝在沙发或椅子里"
    ],
    "en": [
      "Slumping in a sofa or chair for hours at a time"
    ],
    "ja": [
      "何時間もソファやいすで背中を丸めている"
    ]
  }
},
  {
  "id": "deltoid",
  "name": {
    "zh": "三角肌",
    "en": "Deltoid",
    "ja": "三角筋"
  },
  "latin": "Deltoideus",
  "showOn": [
    "shoulderFront",
    "shoulderBack"
  ],
  "where": {
    "zh": "包裹肩膀外形的“肩头”肌肉，分前、中、后三部分。",
    "en": "The rounded \"cap\" muscle of the shoulder, with front, middle and back parts.",
    "ja": "肩の丸みをつくる筋肉で、前部・中部・後部に分かれます。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [
      "反复举臂过头的工作或运动",
      "NHS 扭拉伤资料列出热身不足、肌肉疲劳和运动等常见因素。",
      "直接撞击"
    ],
    "en": [
      "Repeated overhead work or sport",
      "NHS sprain-and-strain information lists inadequate warm-up, tired muscles and sport among common factors.",
      "A direct knock"
    ],
    "ja": [
      "腕を頭より上に上げる作業やスポーツの繰り返し",
      "NHSの捻挫・肉離れの資料には、準備運動不足、筋肉の疲労、スポーツなどが挙げられています。",
      "直接の打撲"
    ]
  },
  "exercises": [
    "pendulum",
    "wallSlide",
    "crossBody",
    "externalRotation",
    "heat"
  ],
  "tips": {
    "zh": [
      "扭拉伤恢复期间先避免剧烈活动；何时恢复应结合损伤和症状评估。"
    ],
    "en": [
      "Avoid strenuous activity during recovery from a sprain or strain; timing of return depends on the injury and symptoms."
    ],
    "ja": [
      "捻挫・肉離れの回復中は激しい活動を避け、再開時期はけがと症状に応じて判断します。"
    ]
  },
  "avoid": {
    "zh": [
      "疼痛时继续反复举重物过头"
    ],
    "en": [
      "Repeatedly lifting heavy things overhead while it hurts"
    ],
    "ja": [
      "痛みがあるのに重い物を頭上に持ち上げ続ける"
    ]
  }
},
  {
  "id": "rotatorCuff",
  "name": {
    "zh": "肩袖肌群（冈上肌、冈下肌、小圆肌、肩胛下肌）",
    "en": "Rotator cuff (supraspinatus, infraspinatus, teres minor, subscapularis)",
    "ja": "回旋筋腱板（棘上筋・棘下筋・小円筋・肩甲下筋）"
  },
  "latin": "Rotator cuff",
  "showOn": [
    "shoulderBlade",
    "shoulderBack",
    "shoulderFront"
  ],
  "where": {
    "zh": "起自肩胛骨、包绕肱骨头的四块小肌肉，负责稳定肩关节。",
    "en": "Four small muscles that start on the shoulder blade and wrap around the top of the upper-arm bone, keeping the shoulder joint stable.",
    "ja": "肩甲骨から始まり上腕骨の頭を包む4つの小さな筋肉で、肩関節を安定させます。"
  },
  "pain": {
    "zh": "肩袖相关问题可在抬臂或向上取物时疼痛、僵硬，也可有影响睡眠的夜间痛。症状不能单独确定是哪条肌腱或肌肉受累。",
    "en": "Rotator-cuff-related problems may cause pain and stiffness when raising the arm or reaching overhead, and night pain affecting sleep. Symptoms alone do not identify a particular tendon or muscle.",
    "ja": "腱板に関連する問題では腕を上げたり頭上の物を取ったりするときの痛みやこわばり、睡眠を妨げる夜の痛みが出ることがあります。症状だけでは特定の腱や筋は判別できません。"
  },
  "causes": {
    "zh": [
      "反复过头动作（晾衣服、粉刷、游泳、投掷）",
      "NHS 扭拉伤资料列出热身不足、肌肉疲劳和运动等常见因素。",
      "AAOS 肩袖撕裂资料指出，40 岁以上人群风险较高。"
    ],
    "en": [
      "Repeated overhead movements (hanging laundry, painting, swimming, throwing)",
      "NHS sprain-and-strain information lists inadequate warm-up, tired muscles and sport among common factors.",
      "AAOS rotator-cuff-tear information notes a higher risk over age 40."
    ],
    "ja": [
      "頭上での動作の繰り返し（洗濯物干し、ペンキ塗り、水泳、投球）",
      "NHSの捻挫・肉離れの資料には、準備運動不足、筋肉の疲労、スポーツなどが挙げられています。",
      "AAOSの腱板断裂の資料では40歳を超えるとリスクが高いとされています。"
    ]
  },
  "exercises": [
    "pendulum",
    "externalRotation",
    "scapularSqueeze",
    "wallSlide",
    "crossBody"
  ],
  "tips": {
    "zh": [
      "肩袖相关肩痛的综述支持循序渐进、合理安排的运动；这里不承诺固定周数见效。",
      "坐着时可把手臂放在腿上的垫子上休息。",
      "保持在不加重疼痛的范围内活动"
    ],
    "en": [
      "A review supports graduated, well-structured exercise for rotator-cuff-related shoulder pain; no fixed response time is promised here.",
      "When sitting, rest the arm on a cushion in your lap.",
      "Keep moving within a range that does not make the pain worse"
    ],
    "ja": [
      "腱板関連肩痛の総説は段階的で適切に構成された運動を支持しており、一定の週数での改善は約束しません。",
      "座っているときはひざの上のクッションに腕を置いて休ませます。",
      "痛みが悪化しない範囲で動かし続ける"
    ]
  },
  "avoid": {
    "zh": [
      "长期把手臂完全固定不动（可能导致肩关节僵硬）",
      "疼痛发作期反复举臂过头"
    ],
    "en": [
      "Keeping the arm completely still for long periods (can lead to a stiff shoulder)",
      "Repeated overhead activity during a flare"
    ],
    "ja": [
      "腕を長期間まったく動かさない（肩が固まる原因に）",
      "痛みが強い時期に頭上の動作を繰り返す"
    ]
  }
},

  {
  "id": "bicepsBrachii",
  "name": {
    "zh": "肱二头肌",
    "en": "Biceps",
    "ja": "上腕二頭筋"
  },
  "latin": "Biceps brachii",
  "showOn": [
    "upperArmFront"
  ],
  "where": {
    "zh": "上臂前侧，屈肘时鼓起的那块肌肉。",
    "en": "The front of the upper arm — the muscle that bulges when you bend your elbow.",
    "ja": "上腕の前側、ひじを曲げると盛り上がる「力こぶ」。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [
      "NHS 扭拉伤资料列出热身不足、肌肉疲劳和运动等常见因素。",
      "反复过头动作"
    ],
    "en": [
      "NHS sprain-and-strain information lists inadequate warm-up, tired muscles and sport among common factors.",
      "Repeated overhead movements"
    ],
    "ja": [
      "NHSの捻挫・肉離れの資料には、準備運動不足、筋肉の疲労、スポーツなどが挙げられています。",
      "頭上での動作の繰り返し"
    ]
  },
  "exercises": [
    "pendulum",
    "wallSlide",
    "heat"
  ],
  "tips": {
    "zh": [
      "提物时贴近身体"
    ],
    "en": [
      "Carry things close to your body"
    ],
    "ja": [
      "物は体の近くで持つ"
    ]
  },
  "avoid": {
    "zh": [
      "不要搬抬超过自己能轻松应付的重量。"
    ],
    "en": [
      "Do not lift or handle more than you can easily manage."
    ],
    "ja": [
      "楽に扱える以上の重さを持ち上げたり運んだりしないでください。"
    ]
  }
},
  {
  "id": "tricepsBrachii",
  "name": {
    "zh": "肱三头肌",
    "en": "Triceps",
    "ja": "上腕三頭筋"
  },
  "latin": "Triceps brachii",
  "showOn": [
    "upperArmBack"
  ],
  "where": {
    "zh": "上臂后侧，伸直手肘时收缩。",
    "en": "The back of the upper arm; it works when you straighten the elbow.",
    "ja": "上腕の後ろ側、ひじを伸ばすときに働く筋肉。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [],
    "en": [],
    "ja": []
  },
  "exercises": [
    "heat"
  ],
  "tips": {
    "zh": [],
    "en": [],
    "ja": []
  },
  "avoid": {
    "zh": [
      "运动前不热身，或肌肉疲劳时仍继续用力。"
    ],
    "en": [
      "Exercising without warming up, or carrying on when the muscles are tired."
    ],
    "ja": [
      "準備運動をせずに運動する、または筋肉が疲れているのに力を入れ続ける。"
    ]
  }
},
  {
  "id": "wristExtensors",
  "name": {
    "zh": "前臂伸肌群（与“网球肘”相关）",
    "en": "Wrist extensors (linked to \"tennis elbow\")",
    "ja": "前腕伸筋群（「テニス肘」に関連）"
  },
  "latin": "Extensor carpi radialis brevis/longus, extensor digitorum",
  "showOn": [
    "forearmBack"
  ],
  "where": {
    "zh": "前臂手背一侧，从肘外侧的骨突一直到手背。",
    "en": "On the back-of-hand side of the forearm, from the bony point on the outside of the elbow down to the back of the hand.",
    "ja": "前腕の手の甲側、ひじの外側の骨の出っぱりから手の甲まで。"
  },
  "pain": {
    "zh": "网球肘可表现为肘外侧疼痛，在使用前臂、握持或转动物品时加重；并不只发生于打网球的人。",
    "en": "Tennis elbow can cause pain on the outside of the elbow, aggravated by forearm use, gripping or turning objects. It is not limited to tennis players.",
    "ja": "テニス肘ではひじ外側が痛み、前腕を使う・握る・物を回す動作で悪化することがあります。テニスをする人だけの病気ではありません。"
  },
  "causes": {
    "zh": [
      "反复抓握：鼠标、键盘、工具、炒锅",
      "挥拍运动"
    ],
    "en": [
      "Repeated gripping: mouse, keyboard, tools, cooking pans",
      "Racket sports"
    ],
    "ja": [
      "握る動作の繰り返し：マウス、キーボード、工具、フライパン",
      "ラケット競技"
    ]
  },
  "exercises": [
    "wristExtensionStrength"
  ],
  "tips": {
    "zh": [
      "可以短期使用前臂加压护带缓解疼痛",
      "通常休息后会好转，但有时持续一年以上；前臂力量训练有帮助"
    ],
    "en": [
      "A forearm counterforce strap may help pain in the short term",
      "It usually settles with rest but can sometimes last over a year; forearm strengthening exercises help"
    ],
    "ja": [
      "前腕のサポーター（テニス肘バンド）は短期的に痛みを和らげることがある",
      "たいてい休めば良くなるが、1年以上続くこともある。前腕の筋トレが役立つ"
    ]
  },
  "avoid": {
    "zh": [
      "忍着剧痛反复用力抓握"
    ],
    "en": [
      "Repeated forceful gripping through sharp pain"
    ],
    "ja": [
      "強い痛みをがまんして何度も強く握る"
    ]
  }
},
  {
  "id": "wristFlexors",
  "name": {
    "zh": "前臂屈肌群（与“高尔夫球肘”相关）",
    "en": "Wrist flexors (linked to \"golfer's elbow\")",
    "ja": "前腕屈筋群（「ゴルフ肘」に関連）"
  },
  "latin": "Flexor carpi radialis/ulnaris, flexor digitorum",
  "showOn": [
    "forearmFront"
  ],
  "where": {
    "zh": "前臂掌心一侧，从肘内侧的骨突一直到手腕和手指。",
    "en": "On the palm side of the forearm, from the bony point on the inside of the elbow down to the wrist and fingers.",
    "ja": "前腕の手のひら側、ひじの内側の骨の出っぱりから手首・指まで。"
  },
  "pain": {
    "zh": "高尔夫球肘可表现为肘内侧痛和压痛；它涉及前臂屈腕、屈指的肌腱，具体病因需要评估。",
    "en": "Golfer’s elbow can cause pain and tenderness on the inner side of the elbow. It involves forearm tendons that bend the wrist and fingers; assessment is needed to identify the cause.",
    "ja": "ゴルフ肘ではひじ内側の痛みや圧痛が出ることがあります。手首や指を曲げる前腕の腱に関係しますが、原因の判断には診察が必要です。"
  },
  "causes": {
    "zh": [
      "NHS 腕管综合征资料提及反复屈腕或用力抓握；不能据此诊断前臂肌肉痛。"
    ],
    "en": [
      "NHS carpal-tunnel information mentions frequent wrist bending or forceful gripping; this does not diagnose forearm muscle pain."
    ],
    "ja": [
      "NHSの手根管症候群の資料は手首を繰り返し曲げることや強い握りに触れていますが、前腕の筋の痛みの診断には使えません。"
    ]
  },
  "exercises": [
    "wristFlexionStrength",
    "wristFlexorStretch"
  ],
  "tips": {
    "zh": [
      "搬提物品时用双手，并让物品贴近身体"
    ],
    "en": [
      "Lift and carry with both hands, keeping the load close to your body"
    ],
    "ja": [
      "物は両手で持ち、体の近くに寄せる"
    ]
  },
  "avoid": {
    "zh": [],
    "en": [],
    "ja": []
  }
},

  {
  "id": "rhomboidsMidTrap",
  "name": {
    "zh": "菱形肌与斜方肌中下部",
    "en": "Rhomboids and middle/lower trapezius",
    "ja": "菱形筋・僧帽筋中部と下部"
  },
  "latin": "Rhomboideus major/minor, trapezius (middle & lower fibres)",
  "showOn": [
    "shoulderBlade"
  ],
  "where": {
    "zh": "两侧肩胛骨与脊柱之间。",
    "en": "Between the shoulder blades and the spine.",
    "ja": "左右の肩甲骨と背骨の間。"
  },
  "pain": {
    "zh": "颈椎病资料也列有肩胛骨之间疼痛；这个部位痛不能证明是菱形肌或斜方肌所致。",
    "en": "Cervical-spondylosis information also lists pain between the shoulder blades. Pain here does not establish rhomboids or trapezius as its source.",
    "ja": "頸椎症の資料にも肩甲骨の間の痛みが挙げられています。この部位が痛むだけで菱形筋や僧帽筋が原因とは判断できません。"
  },
  "causes": {
    "zh": [
      "NHS 颈痛资料列出不良姿势，例如长时间坐在桌前。"
    ],
    "en": [
      "NHS neck-pain information lists poor posture, for example sitting at a desk for a long time."
    ],
    "ja": [
      "NHSの首の痛みの資料には、長時間机に向かうなどの不良姿勢が挙げられています。"
    ]
  },
  "exercises": [
    "scapularSqueeze",
    "thoracicExtension",
    "heat"
  ],
  "tips": {
    "zh": [],
    "en": [],
    "ja": []
  },
  "avoid": {
    "zh": [
      "连续数小时弓背不动"
    ],
    "en": [
      "Staying hunched for hours without moving"
    ],
    "ja": [
      "何時間も背中を丸めたまま動かない"
    ]
  }
},
  {
  "id": "latissimusDorsi",
  "name": {
    "zh": "背阔肌",
    "en": "Latissimus dorsi",
    "ja": "広背筋"
  },
  "latin": "Latissimus dorsi",
  "showOn": [
    "shoulderBlade",
    "flank"
  ],
  "where": {
    "zh": "背部最宽的肌肉，从中下背和骨盆延伸到腋下。",
    "en": "The widest back muscle, running from the mid-to-low back and pelvis up to the armpit.",
    "ja": "背中で最も広い筋肉。背中の中部〜下部と骨盤から脇の下へ伸びます。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [],
    "en": [],
    "ja": []
  },
  "exercises": [
    "latStretch",
    "sideBend",
    "thoracicExtension"
  ],
  "tips": {
    "zh": [
      "运动前先热身，肌肉疲劳时不要继续用力。"
    ],
    "en": [
      "Warm up before exercise and do not keep pushing when the muscles are tired."
    ],
    "ja": [
      "運動の前に準備運動をし、筋肉が疲れているときは力を入れ続けない。"
    ]
  },
  "avoid": {
    "zh": [
      "不要搬抬超过自己能轻松应付的重量。"
    ],
    "en": [
      "Do not lift or handle more than you can easily manage."
    ],
    "ja": [
      "楽に扱える以上の重さを持ち上げたり運んだりしないでください。"
    ]
  }
},
  {
  "id": "erectorSpinae",
  "name": {
    "zh": "腰背伸肌群（竖脊肌、多裂肌）",
    "en": "Low back extensors (erector spinae, multifidus)",
    "ja": "腰背部の伸筋群（脊柱起立筋・多裂筋）"
  },
  "latin": "Erector spinae, multifidus",
  "showOn": [
    "lowerBack"
  ],
  "where": {
    "zh": "沿脊柱两侧纵向走行的长条肌肉。",
    "en": "Long muscles running up and down either side of the spine.",
    "ja": "背骨の両側を縦に走る長い筋肉。"
  },
  "pain": {
    "zh": "腰痛可能与肌肉拉伤有关，但原因并不总能确定。多数腰痛在数周内改善，也可能持续或反复；不能凭位置判断是哪块肌肉。",
    "en": "A pulled muscle can cause back pain, but the cause is not always clear. Most back pain improves within weeks, though it can persist or recur; location does not identify a particular muscle.",
    "ja": "腰痛には筋を傷めたことが関係する場合がありますが、原因は必ずしも明らかになりません。多くは数週間で改善しますが、長引いたり繰り返したりもします。位置だけで筋は特定できません。"
  },
  "causes": {
    "zh": [
      "弯腰扭身搬物、疲劳时用力",
      "不习惯的活动可能与腰部拉伤有关。"
    ],
    "en": [
      "Lifting while bent and twisted, or when tired",
      "Unaccustomed activity can contribute to a back strain."
    ],
    "ja": [
      "前かがみでひねりながら持ち上げる、疲れているときに力を入れる",
      "慣れていない活動が腰の筋を傷めることに関係する場合があります。"
    ]
  },
  "exercises": [
    "walking",
    "heat",
    "catCow",
    "kneeToChest",
    "pelvicTilt",
    "birdDog",
    "bridge"
  ],
  "tips": {
    "zh": [
      "保持日常活动比卧床恢复得更快",
      "疼痛不一定代表损伤；没有危险信号时，适度活动是安全的",
      "如需止痛药，请按说明书或药师建议使用"
    ],
    "en": [
      "Staying active helps you recover faster than bed rest",
      "Hurt does not always mean harm — without warning signs, moderate activity is safe",
      "If you need painkillers, follow the leaflet or a pharmacist's advice"
    ],
    "ja": [
      "普段の活動を続ける方が、寝ているより早く回復する",
      "痛み＝損傷とは限らず、危険なサインがなければ適度に動いても安全",
      "痛み止めを使うときは添付文書や薬剤師の指示に従う"
    ]
  },
  "avoid": {
    "zh": [
      "长时间卧床",
      "疼痛发作期弯腰扭身搬重物"
    ],
    "en": [
      "Prolonged bed rest",
      "Lifting heavy things while bent and twisted during a flare"
    ],
    "ja": [
      "長い時間寝たままでいる",
      "痛みが強い時期に前かがみ・ひねった姿勢で重い物を持つ"
    ]
  }
},
  {
  "id": "quadratusLumborum",
  "name": {
    "zh": "腰方肌",
    "en": "Quadratus lumborum",
    "ja": "腰方形筋"
  },
  "latin": "Quadratus lumborum",
  "showOn": [
    "lowerBack",
    "flank"
  ],
  "where": {
    "zh": "腰部深层两侧，连接最下面的肋骨和骨盆上缘。",
    "en": "Deep at each side of the low back, connecting the lowest rib to the top of the pelvis.",
    "ja": "腰の両側の深いところ、いちばん下の肋骨と骨盤の上のふちをつなぐ筋肉。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [
      "侧弯着搬东西",
      "单手提重物、身体向一侧倾斜"
    ],
    "en": [
      "Lifting while bending sideways",
      "Carrying heavy things in one hand and leaning to one side"
    ],
    "ja": [
      "横に体を倒しながら物を持ち上げる",
      "片手で重い物を持ち、体が片側に傾く"
    ]
  },
  "exercises": [
    "sideBend",
    "kneeToChest",
    "catCow",
    "walking",
    "heat"
  ],
  "tips": {
    "zh": [
      "搬提重物时用双手，物品贴近身体"
    ],
    "en": [
      "Lift and carry heavy loads with both hands, close to your body"
    ],
    "ja": [
      "重い物は両手で持ち、体の近くに寄せる"
    ]
  },
  "avoid": {
    "zh": [
      "长期单侧提重物"
    ],
    "en": [
      "Regularly carrying heavy loads on one side"
    ],
    "ja": [
      "いつも片側で重い物を持つ"
    ]
  }
},

  {
  "id": "rectusAbdominis",
  "name": {
    "zh": "腹直肌",
    "en": "Rectus abdominis",
    "ja": "腹直筋"
  },
  "latin": "Rectus abdominis",
  "showOn": [
    "abdomen"
  ],
  "where": {
    "zh": "腹部正前方，从肋骨下缘到耻骨（“六块腹肌”）。",
    "en": "The front of the abdomen, from the lower ribs to the pubic bone (the \"six-pack\").",
    "ja": "お腹の正面、肋骨の下から恥骨まで（いわゆる「シックスパック」）。"
  },
  "pain": {
    "zh": "腹痛有很多可能原因；本卡片不能通过压痛、咳嗽或收腹反应区分腹壁和腹腔疾病。请勿据此自我诊断。",
    "en": "Abdominal pain has many possible causes. This card cannot distinguish abdominal-wall from internal disease using tenderness, coughing or abdominal tensing. Do not self-diagnose from it.",
    "ja": "腹痛には多くの原因があります。このカードでは圧痛・せき・腹筋を緊張させた反応から腹壁と腹腔内の病気を区別できません。自己診断しないでください。"
  },
  "causes": {
    "zh": [
      "NHS 扭拉伤资料列出热身不足、肌肉疲劳和运动等常见因素。"
    ],
    "en": [
      "NHS sprain-and-strain information lists inadequate warm-up, tired muscles and sport among common factors."
    ],
    "ja": [
      "NHSの捻挫・肉離れの資料には、準備運動不足、筋肉の疲労、スポーツなどが挙げられています。"
    ]
  },
  "exercises": [
    "pelvicTilt",
    "walking",
    "heat"
  ],
  "tips": {
    "zh": [
      "扭拉伤恢复期间先避免剧烈活动；何时恢复应结合损伤和症状评估。"
    ],
    "en": [
      "Avoid strenuous activity during recovery from a sprain or strain; timing of return depends on the injury and symptoms."
    ],
    "ja": [
      "捻挫・肉離れの回復中は激しい活動を避け、再開時期はけがと症状に応じて判断します。"
    ]
  },
  "avoid": {
    "zh": [
      "把持续或加重的腹痛当作肌肉问题拖延就医"
    ],
    "en": [
      "Treating persistent or worsening abdominal pain as a muscle problem and delaying medical care"
    ],
    "ja": [
      "続く・悪化する腹痛を筋肉の問題と考えて受診を遅らせる"
    ]
  }
},
  {
  "id": "obliques",
  "name": {
    "zh": "腹斜肌",
    "en": "Obliques",
    "ja": "腹斜筋"
  },
  "latin": "Obliquus externus/internus abdominis",
  "showOn": [
    "flank",
    "abdomen"
  ],
  "where": {
    "zh": "腹部两侧，负责转身和侧弯。",
    "en": "The sides of the abdomen; they turn and side-bend the trunk.",
    "ja": "お腹の両わき。体をひねる・横に倒す働きをします。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [],
    "en": [],
    "ja": []
  },
  "exercises": [
    "sideBend",
    "pelvicTilt",
    "walking",
    "heat"
  ],
  "tips": {
    "zh": [
      "运动前先热身，肌肉疲劳时不要继续用力。"
    ],
    "en": [
      "Warm up before exercise and do not keep pushing when the muscles are tired."
    ],
    "ja": [
      "運動の前に準備運動をし、筋肉が疲れているときは力を入れ続けない。"
    ]
  },
  "avoid": {
    "zh": [
      "疼痛期用力扭转"
    ],
    "en": [
      "Forceful twisting during a flare"
    ],
    "ja": [
      "痛みが強い時期に強くひねる"
    ]
  }
},

  {
  "id": "iliopsoas",
  "name": {
    "zh": "髂腰肌",
    "en": "Iliopsoas (hip flexor)",
    "ja": "腸腰筋"
  },
  "latin": "Iliopsoas",
  "showOn": [
    "groin"
  ],
  "where": {
    "zh": "身体深层，从腰椎经骨盆内侧连到大腿根部内侧，负责抬腿。",
    "en": "Deep inside, running from the lumbar spine through the pelvis to the top of the inner thigh; it lifts the leg.",
    "ja": "体の深部、腰椎から骨盤の内側を通って太ももの付け根の内側につながり、脚を持ち上げる筋肉。"
  },
  "pain": {
    "zh": "Doha 共识包含“髂腰肌相关腹股沟痛”这一临床分类，需由专业人员结合检查判断；本页不据此描述腰部或大腿牵涉痛。",
    "en": "The Doha agreement includes a clinical category of iliopsoas-related groin pain, requiring professional assessment. It does not establish the lower-back or thigh referral patterns previously shown here.",
    "ja": "Doha合意には「腸腰筋関連鼠径部痛」という臨床分類がありますが、専門家の評価が必要です。このページでは腰や太ももへの関連痛の分布を示しません。"
  },
  "causes": {
    "zh": [],
    "en": [],
    "ja": []
  },
  "exercises": [
    "hipFlexorStretch",
    "walking",
    "bridge",
    "pelvicTilt"
  ],
  "tips": {
    "zh": [
      "办公时经常起身活动"
    ],
    "en": [
      "Get up and move regularly during desk work"
    ],
    "ja": [
      "デスク作業ではこまめに立って動く"
    ]
  },
  "avoid": {
    "zh": [],
    "en": [],
    "ja": []
  }
},
  {
  "id": "gluteusMaximus",
  "name": {
    "zh": "臀大肌",
    "en": "Gluteus maximus",
    "ja": "大殿筋"
  },
  "latin": "Gluteus maximus",
  "showOn": [
    "buttock"
  ],
  "where": {
    "zh": "臀部最大、最表浅的肌肉。",
    "en": "The largest, most superficial buttock muscle.",
    "ja": "お尻のいちばん大きく表面にある筋肉。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [],
    "en": [],
    "ja": []
  },
  "exercises": [
    "figure4",
    "kneeToChest",
    "bridge",
    "walking"
  ],
  "tips": {
    "zh": [],
    "en": [],
    "ja": []
  },
  "avoid": {
    "zh": [],
    "en": [],
    "ja": []
  }
},
  {
  "id": "gluteusMediusMinimus",
  "name": {
    "zh": "臀中肌和臀小肌",
    "en": "Gluteus medius and minimus",
    "ja": "中殿筋・小殿筋"
  },
  "latin": "Gluteus medius, gluteus minimus",
  "showOn": [
    "buttock",
    "thighOuter"
  ],
  "where": {
    "zh": "臀部外上方、髋关节外侧，负责单腿站立时稳定骨盆。",
    "en": "At the upper-outer buttock and side of the hip; they keep the pelvis level when you stand on one leg.",
    "ja": "お尻の外上部〜股関節の外側。片脚で立つときに骨盤を安定させます。"
  },
  "pain": {
    "zh": "AAOS 髋部滑囊炎资料描述髋外侧骨突处疼痛、患侧侧卧时加重，女性和中老年人更常见。这些表现不能区分滑囊、肌腱或其他原因。",
    "en": "AAOS hip-bursitis information describes pain at the outer hip, worse lying on that side, more common in women and middle-aged or older people. These features do not distinguish bursa, tendon or other causes.",
    "ja": "AAOSの股関節滑液包炎の資料には、股関節外側の骨の突起の痛み、患側を下にして寝ると悪化し、女性と中高年に多いことが記されています。この症状だけで滑液包・腱・他の原因を区別できません。"
  },
  "causes": {
    "zh": [
      "跑步、爬楼梯、骑车或久站造成的重复劳损"
    ],
    "en": [
      "Repetitive stress from running, stair climbing, cycling or standing for long periods"
    ],
    "ja": [
      "ランニング、階段の上り下り、自転車、長時間の立ち仕事による繰り返しの負担"
    ]
  },
  "exercises": [
    "clamshell",
    "sideLegRaise",
    "bridge",
    "walking"
  ],
  "tips": {
    "zh": [
      "LEAP 试验支持臀肌腱病采用负荷管理教育加运动。"
    ],
    "en": [
      "The LEAP trial supports load-management education plus exercise for gluteal tendinopathy."
    ],
    "ja": [
      "LEAP試験は殿筋腱障害への負荷管理の教育と運動を支持しています。"
    ]
  },
  "avoid": {
    "zh": [],
    "en": [],
    "ja": []
  }
},
  {
  "id": "piriformis",
  "name": {
    "zh": "梨状肌",
    "en": "Piriformis",
    "ja": "梨状筋"
  },
  "latin": "Piriformis",
  "showOn": [
    "buttock"
  ],
  "where": {
    "zh": "臀部深层，从骶骨连到大腿骨上端，坐骨神经从它附近穿过。",
    "en": "Deep in the buttock, from the sacrum to the top of the thigh bone; the sciatic nerve passes right next to it.",
    "ja": "お尻の深いところ、仙骨から大腿骨の上端につながる筋肉。すぐ近くを坐骨神経が通ります。"
  },
  "pain": {
    "zh": "坐骨神经痛可表现为臀部向腿部扩散的疼痛。这里引用的是腰椎相关资料，不能据此认定梨状肌是病因。",
    "en": "Sciatica can cause pain in the buttock and down the leg. The cited source discusses lumbar causes; it does not identify piriformis as the cause.",
    "ja": "坐骨神経痛ではお尻から脚へ広がる痛みが出ることがあります。引用資料は腰椎の原因を扱っており、梨状筋が原因とは示していません。"
  },
  "causes": {
    "zh": [],
    "en": [],
    "ja": []
  },
  "exercises": [
    "figure4",
    "bridge",
    "clamshell",
    "walking"
  ],
  "tips": {
    "zh": [
      "开车或久坐时经常起身活动一下"
    ],
    "en": [
      "Get up and move around regularly when driving or sitting"
    ],
    "ja": [
      "運転や座りっぱなしのときは、こまめに立って体を動かす"
    ]
  },
  "avoid": {
    "zh": [],
    "en": [],
    "ja": []
  }
},
  {
  "id": "tensorFasciaeLatae",
  "name": {
    "zh": "阔筋膜张肌与髂胫束",
    "en": "Tensor fasciae latae and iliotibial (IT) band",
    "ja": "大腿筋膜張筋・腸脛靭帯"
  },
  "latin": "Tensor fasciae latae, tractus iliotibialis",
  "showOn": [
    "thighOuter"
  ],
  "where": {
    "zh": "髋部前外侧的小肌肉，向下延续成一条坚韧的筋膜带（髂胫束），沿大腿外侧到膝盖下方。",
    "en": "A small muscle at the front-outer hip that continues as a tough band (the IT band) down the outside of the thigh to just below the knee.",
    "ja": "股関節の前外側の小さな筋肉で、太ももの外側をひざの下まで走る丈夫な帯（腸脛靭帯）につながります。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [
      "训练量或强度突然增加，在倾斜或不平的路面上跑",
      "AAOS 髌股疼痛资料提及大腿前侧及髋外展、外旋肌的力量因素；这不是髂胫束疼痛的诊断标准。"
    ],
    "en": [
      "A sudden increase in training volume or intensity, running on banked or uneven surfaces",
      "AAOS patellofemoral-pain information discusses quadriceps and hip abductor/external-rotator strength; this is not an IT-band-pain diagnostic criterion."
    ],
    "ja": [
      "練習量や強度の急な増加、傾いた・平らでない路面でのランニング",
      "AAOSの膝蓋大腿痛の資料は大腿四頭筋と股関節外転・外旋筋の筋力に触れていますが、腸脛靱帯の痛みの診断基準ではありません。"
    ]
  },
  "exercises": [
    "sideLegRaise",
    "clamshell",
    "tflStretch"
  ],
  "tips": {
    "zh": [
      "暂时减少跑量、避开倾斜或不平的路面，再逐步增加",
      "髋部滑囊炎的医生可能安排增加髋部力量和柔韧性的练习。"
    ],
    "en": [
      "Cut back running and avoid banked or uneven surfaces for a while, then build back up gradually",
      "A clinician treating hip bursitis may prescribe exercises to improve hip strength and flexibility."
    ],
    "ja": [
      "しばらく走行距離を減らし、傾いた・平らでない路面を避け、少しずつ戻す",
      "股関節滑液包炎では医師が股関節の筋力や柔軟性を高める運動を指示することがあります。"
    ]
  },
  "avoid": {
    "zh": [
      "膝外侧刺痛时继续坚持跑"
    ],
    "en": [
      "Running through sharp outer-knee pain"
    ],
    "ja": [
      "ひざの外側の鋭い痛みをがまんして走り続ける"
    ]
  }
},
  {
  "id": "quadriceps",
  "name": {
    "zh": "股四头肌",
    "en": "Quadriceps",
    "ja": "大腿四頭筋"
  },
  "latin": "Quadriceps femoris",
  "showOn": [
    "thighFront",
    "thighOuter"
  ],
  "where": {
    "zh": "大腿前侧的四块肌肉，向下通过髌骨（膝盖骨）连到小腿。",
    "en": "Four muscles at the front of the thigh, attaching via the kneecap to the shin.",
    "ja": "太ももの前の4つの筋肉。膝のお皿（膝蓋骨）を通ってすねの骨につながります。"
  },
  "pain": {
    "zh": "髌股疼痛可在膝前、膝盖骨周围或后方出现，上下楼、跪蹲等活动可能受影响；不代表股四头肌本身就是疼痛来源。",
    "en": "Patellofemoral pain can occur at the front of or around or behind the kneecap, affecting stairs or kneeling. This does not establish the quadriceps muscle itself as the source.",
    "ja": "膝蓋大腿痛はひざ前面や膝のお皿の周囲・裏側に出て、階段やひざをつく動作に影響することがあります。大腿四頭筋自体が原因とは限りません。"
  },
  "causes": {
    "zh": [
      "爬楼梯、深蹲、跑跳突然加量",
      "大腿肌肉损伤可能伴局部压痛和淤青。",
      "大腿和髋部肌力不足"
    ],
    "en": [
      "A sudden increase in stairs, squats, running or jumping",
      "A thigh-muscle injury may involve local tenderness and bruising.",
      "Weak thigh and hip muscles"
    ],
    "ja": [
      "階段、スクワット、ランニング、ジャンプの急な増加",
      "太ももの筋の損傷では局所の圧痛やあざが出る場合があります。",
      "太ももや股関節まわりの筋力不足"
    ]
  },
  "exercises": [
    "quadStretch",
    "straightLegRaise",
    "sitToStand",
    "walking"
  ],
  "tips": {
    "zh": [
      "髌股疼痛：共识推荐把髋部练习和膝部练习结合起来",
      "髌股疼痛可能在下肢负重活动时加重；活动安排应根据评估调整。"
    ],
    "en": [
      "For kneecap pain, a consensus statement recommends combining hip and knee exercises",
      "Patellofemoral pain can worsen during lower-limb loading; adapt activity after assessment."
    ],
    "ja": [
      "膝のお皿まわりの痛みには、股関節と膝の運動を組み合わせることが合意文書で勧められている",
      "膝蓋大腿痛は下肢に荷重する活動で悪化する場合があり、評価に応じて活動を調整します。"
    ]
  },
  "avoid": {
    "zh": [
      "疼痛期深蹲、长时间跪地"
    ],
    "en": [
      "Deep squats and long kneeling during a flare"
    ],
    "ja": [
      "痛みが強い時期の深いスクワットや長時間のひざつき"
    ]
  }
},
  {
  "id": "hamstrings",
  "name": {
    "zh": "腘绳肌",
    "en": "Hamstrings",
    "ja": "ハムストリング"
  },
  "latin": "Biceps femoris, semitendinosus, semimembranosus",
  "showOn": [
    "thighBack",
    "innerThighBack"
  ],
  "where": {
    "zh": "大腿后侧，从坐骨（坐着时硌到的骨头）连到膝盖下方。",
    "en": "The back of the thigh, from the sitting bone down to just below the knee.",
    "ja": "太ももの裏、坐骨（座ったときに当たる骨）からひざの下まで。"
  },
  "pain": {
    "zh": "腘绳肌受伤时可突然出现大腿后侧锐痛，冲刺运动中较常见；需要结合受伤经过和检查评估。",
    "en": "Hamstring injury can cause sudden sharp pain at the back of the thigh and is common in sprinting sports; history and examination are needed for assessment.",
    "ja": "ハムストリングのけがでは太もも後側に突然鋭い痛みが出ることがあり、全力疾走をするスポーツでよく起こります。経過と診察による評価が必要です。"
  },
  "causes": {
    "zh": [
      "冲刺、踢球",
      "肌力不足、热身不够"
    ],
    "en": [
      "Sprinting, kicking",
      "Weakness or poor warm-up"
    ],
    "ja": [
      "ダッシュ、キック",
      "筋力不足、準備運動不足"
    ]
  },
  "check": {
    "zh": "受伤时出现突然疼痛或“啪”的感觉、明显淤青、行走困难或坐骨附近疼痛，请尽快就医评估是否有肌腱撕脱；不要依靠居家试验判断。",
    "en": "Seek prompt assessment after an injury with sudden pain or a pop, marked bruising, difficulty walking or pain near the sitting bone, to check for a tendon avulsion. Do not rely on a home test.",
    "ja": "けがの際の突然の痛みや断裂感、目立つあざ、歩きにくさ、坐骨付近の痛みがあれば、腱の剥離がないか早めに診察を受けてください。家庭でのテストで判断しないでください。"
  },
  "exercises": [
    "hamstringStretch",
    "bridge",
    "walking"
  ],
  "tips": {
    "zh": [
      "急性拉伤后前几天以散步等轻活动为主，再逐步加入力量训练",
      "恢复跑步要循序渐进"
    ],
    "en": [
      "After an acute strain, keep to gentle activity such as walking for the first few days, then add strengthening gradually",
      "Return to running step by step"
    ],
    "ja": [
      "急な肉離れの後、最初の数日は散歩などの軽い活動にとどめ、少しずつ筋トレを加える",
      "ランニングへの復帰は段階的に"
    ]
  },
  "avoid": {
    "zh": [],
    "en": [],
    "ja": []
  }
},
  {
  "id": "adductors",
  "name": {
    "zh": "大腿内收肌群",
    "en": "Adductors (inner thigh)",
    "ja": "内転筋群"
  },
  "latin": "Adductor longus/brevis/magnus, gracilis, pectineus",
  "showOn": [
    "groin",
    "innerThighBack"
  ],
  "where": {
    "zh": "大腿内侧，负责把腿向内并拢。",
    "en": "The inner thigh; these muscles pull the legs together.",
    "ja": "太ももの内側。脚を内側に閉じる筋肉。"
  },
  "pain": {
    "zh": "Doha 共识中的“内收肌相关腹股沟痛”需专业人员结合压痛和抗阻检查评估。这里不提供通过夹腿自行确诊的方法，也不据此描述膝内侧牵涉痛。",
    "en": "Adductor-related groin pain in the Doha agreement requires clinical assessment of tenderness and resisted testing. This is not a home squeeze test or evidence of referral to the inner knee.",
    "ja": "Doha合意の内転筋関連鼠径部痛は、専門家が圧痛や抵抗を加えた検査で評価する分類です。脚を閉じる家庭のテストや、ひざ内側への関連痛の根拠ではありません。"
  },
  "causes": {
    "zh": [
      "快速起动的运动可与肌肉拉伤有关。"
    ],
    "en": [
      "Sports involving quick starts can be associated with muscle strains."
    ],
    "ja": [
      "急に動き始めるスポーツでは肉離れが起こることがあります。"
    ]
  },
  "exercises": [
    "adductorSqueeze",
    "butterflyStretch",
    "walking"
  ],
  "tips": {
    "zh": [
      "一项研究支持对长期内收肌相关腹股沟痛的运动员采用主动训练；不能泛化到所有腹股沟痛"
    ],
    "en": [
      "A study supports active training for athletes with long-standing adductor-related groin pain; this does not apply to all groin pain"
    ],
    "ja": [
      "長期の内転筋関連鼠径部痛のあるスポーツ選手には能動的トレーニングを支持する研究がある。すべての鼠径部痛には当てはまらない"
    ]
  },
  "avoid": {
    "zh": [],
    "en": [],
    "ja": []
  }
},

  {
  "id": "gastrocnemius",
  "name": {
    "zh": "腓肠肌",
    "en": "Gastrocnemius (calf)",
    "ja": "腓腹筋"
  },
  "latin": "Gastrocnemius",
  "showOn": [
    "calf",
    "kneeBack"
  ],
  "where": {
    "zh": "小腿后侧上半部分的表层肌肉，跨过膝关节。",
    "en": "The surface muscle of the upper calf; it crosses the knee joint.",
    "ja": "ふくらはぎ上部の表面の筋肉で、ひざ関節をまたいでいます。"
  },
  "pain": {
    "zh": "小腿抽筋可在夜间或休息时出现；小腿肌肉拉伤可表现为突然的疼痛。这些表现本身不能确定是哪块小腿肌肉受累。",
    "en": "Calf cramps can occur at night or at rest; a calf strain can cause sudden pain. These features alone do not identify a particular calf muscle.",
    "ja": "ふくらはぎのけいれんは夜間や安静時に起こることがあり、肉離れでは突然痛むことがあります。この症状だけでは特定の筋は判断できません。"
  },
  "causes": {
    "zh": [
      "跑步强度或距离增加过快"
    ],
    "en": [
      "Increasing running intensity or distance too quickly"
    ],
    "ja": [
      "走る強度や距離を急に増やす"
    ]
  },
  "exercises": [
    "calfStretchStraight",
    "heelRaise",
    "walking"
  ],
  "tips": {
    "zh": [
      "夜间抽筋：睡前做小腿拉伸",
      "单侧腿痛，尤其伴肿胀或发热时，应按危险信号提示排查血栓。"
    ],
    "en": [
      "For night cramps, stretch your calves before bed",
      "Follow the clot warning-sign advice for one-sided leg pain, particularly with swelling or warmth."
    ],
    "ja": [
      "夜のこむら返りには寝る前にふくらはぎのストレッチ",
      "片脚の痛みに腫れや熱感を伴う場合は、血栓の危険なサインの案内に従ってください。"
    ]
  },
  "avoid": {
    "zh": [
      "小腿疼痛时继续跑步"
    ],
    "en": [
      "Running on a painful calf"
    ],
    "ja": [
      "ふくらはぎが痛いのに走り続ける"
    ]
  }
},
  {
  "id": "soleus",
  "name": {
    "zh": "比目鱼肌（与跟腱相关）",
    "en": "Soleus (and Achilles tendon)",
    "ja": "ヒラメ筋（アキレス腱に関連）"
  },
  "latin": "Soleus, tendo calcaneus",
  "showOn": [
    "calf",
    "achilles"
  ],
  "where": {
    "zh": "腓肠肌深层，小腿下半部，与腓肠肌一起汇成跟腱连到脚跟。",
    "en": "Beneath the gastrocnemius in the lower calf; together they form the Achilles tendon, which attaches to the heel.",
    "ja": "腓腹筋の下、ふくらはぎの下部にあり、腓腹筋とともにアキレス腱となってかかとにつきます。"
  },
  "pain": {
    "zh": "跟腱病可伴晨起跟腱疼痛和僵硬；这是肌腱症状资料，不能说明比目鱼肌本身是病因，也不能用于判断胫骨应力损伤。",
    "en": "Achilles tendinopathy may cause morning tendon pain and stiffness. This tendon information does not identify soleus as the cause or diagnose a tibial stress injury.",
    "ja": "アキレス腱症では朝に腱の痛みやこわばりが出ることがあります。この腱の症状からヒラメ筋が原因とは判断できず、脛骨の疲労性損傷の診断にも使えません。"
  },
  "causes": {
    "zh": [
      "跑步距离或强度突然增加"
    ],
    "en": [
      "A sudden increase in running distance or intensity"
    ],
    "ja": [
      "走行距離や強度の急な増加"
    ]
  },
  "exercises": [
    "calfStretchBent",
    "heelRaise",
    "walking"
  ],
  "tips": {
    "zh": [
      "一项小规模跟腱病研究采用了 12 周离心训练；这不是所有跟腱疼痛的统一方案。",
      "避免跑步的强度或距离增加过快。"
    ],
    "en": [
      "A small Achilles-tendinopathy study used 12 weeks of eccentric training; this is not a universal plan for all Achilles pain.",
      "Avoid increasing running intensity or distance too quickly."
    ],
    "ja": [
      "小規模なアキレス腱症の研究では12週間の遠心性運動を用いましたが、すべての腱の痛みの共通計画ではありません。",
      "走る強度や距離を急に増やさないでください。"
    ]
  },
  "avoid": {
    "zh": [
      "突然大幅增加跑量"
    ],
    "en": [
      "Big sudden increases in running"
    ],
    "ja": [
      "走行距離を急に大きく増やす"
    ]
  }
},
  {
  "id": "tibialisAnterior",
  "name": {
    "zh": "胫骨前肌",
    "en": "Tibialis anterior",
    "ja": "前脛骨筋"
  },
  "latin": "Tibialis anterior",
  "showOn": [
    "shin"
  ],
  "where": {
    "zh": "小腿前侧，紧贴胫骨（迎面骨）外侧，负责勾脚。",
    "en": "The front of the lower leg, just to the outside of the shinbone; it lifts the foot.",
    "ja": "すねの前、脛骨（すねの骨）のすぐ外側にあり、つま先を上げる筋肉。"
  },
  "pain": {
    "zh": "胫骨疼痛资料描述小腿前侧的疼痛和压痛；不能仅凭跑步后缓解所需的时间判断具体肌肉或骨筋膜室综合征。",
    "en": "Shin-splint information describes pain and tenderness at the front of the lower leg. Time to relief after running does not identify a muscle or diagnose compartment syndrome here.",
    "ja": "シンスプリントの資料には下腿前側の痛みや圧痛が記されています。このページでは走った後に痛みが引く時間から筋やコンパートメント症候群を判断しません。"
  },
  "causes": {
    "zh": [
      "久未运动后开始锻炼",
      "在硬地面上跑跳"
    ],
    "en": [
      "Starting exercise after not being active for some time",
      "Running or jumping on hard surfaces"
    ],
    "ja": [
      "しばらく運動していなかった後に運動を始める",
      "硬い路面で走る・跳ぶ"
    ]
  },
  "exercises": [
    "toeRaise",
    "calfStretchBent",
    "walking"
  ],
  "tips": {
    "zh": [
      "避免跑步的强度或距离增加过快。",
      "可用游泳、骑车维持体能"
    ],
    "en": [
      "Avoid increasing running intensity or distance too quickly.",
      "Keep fit with swimming or cycling meanwhile"
    ],
    "ja": [
      "走る強度や距離を急に増やさないでください。",
      "その間は水泳や自転車で体力を維持"
    ]
  },
  "avoid": {
    "zh": [
      "忍痛继续跑步"
    ],
    "en": [
      "Running through the pain"
    ],
    "ja": [
      "痛みをがまんして走り続ける"
    ]
  }
},
  {
  "id": "fibularis",
  "name": {
    "zh": "腓骨长短肌",
    "en": "Fibularis (peroneal) muscles",
    "ja": "腓骨筋（長腓骨筋・短腓骨筋）"
  },
  "latin": "Fibularis (peroneus) longus & brevis",
  "showOn": [
    "shin"
  ],
  "where": {
    "zh": "小腿外侧，肌腱绕过外踝后方到足部，负责稳定脚踝。",
    "en": "The outer side of the lower leg; their tendons run behind the outer ankle bone to the foot and stabilise the ankle.",
    "ja": "すねの外側にあり、腱が外くるぶしの後ろを回って足につながり、足首を安定させます。"
  },
  "pain": {
    "zh": "本页只提供这块肌肉的解剖资料。现有公开网页依据不足以用某种疼痛分布确认它是疼痛来源；请结合本部位的其他原因与危险信号就医评估。",
    "en": "This card provides anatomical information. The public sources reviewed do not establish a pain pattern that identifies this muscle as the cause. Consider the other causes and warning signs for this area and seek assessment.",
    "ja": "このカードは筋の解剖の資料です。確認した公開資料では、特定の痛みの分布からこの筋が原因と判断する根拠は十分ではありません。この部位の他の原因と危険なサインも確認し、診察を受けてください。"
  },
  "causes": {
    "zh": [
      "不平地面上的行走或运动是踝扭伤的风险情境之一。",
      "以前扭伤过脚踝（再次扭伤的风险更高）"
    ],
    "en": [
      "Walking or exercising on uneven ground is one risk setting for ankle sprain.",
      "A previous ankle sprain, which raises the risk of another"
    ],
    "ja": [
      "でこぼこの地面で歩いたり運動したりすることは、足首捻挫のリスクのある状況の一つです。",
      "以前に足首を捻挫したことがある（再び捻挫するリスクが高まる）"
    ]
  },
  "exercises": [
    "bandEversion",
    "singleLegBalance",
    "calfStretchStraight"
  ],
  "tips": {
    "zh": [
      "扭伤后尽早在可承受范围内活动，并做平衡训练，可减少再次扭伤"
    ],
    "en": [
      "After a sprain, start moving early within comfort and do balance training — this reduces re-injury"
    ],
    "ja": [
      "捻挫の後は無理のない範囲で早めに動かし、バランス練習をすると再発が減る"
    ]
  },
  "avoid": {
    "zh": [
      "轻度扭伤后长期完全固定不动"
    ],
    "en": [
      "Keeping a mild sprain completely immobilised for a long time"
    ],
    "ja": [
      "軽い捻挫を長期間まったく動かさない"
    ]
  }
},
  {
  "id": "plantarFascia",
  "name": {
    "zh": "足底筋膜与足底小肌群",
    "en": "Plantar fascia and small foot muscles",
    "ja": "足底腱膜と足裏の筋肉"
  },
  "latin": "Aponeurosis plantaris, intrinsic foot muscles",
  "showOn": [
    "heel",
    "footFront"
  ],
  "where": {
    "zh": "脚底从脚跟连到脚趾的一层坚韧筋膜，以及足底的小肌肉。",
    "en": "A tough band under the foot running from the heel to the toes, plus the small muscles of the sole.",
    "ja": "かかとから足指まで足裏を走る丈夫な膜と、足裏の小さな筋肉。"
  },
  "pain": {
    "zh": "脚跟底部刺痛，早上下床头几步或久坐后起身时最痛，走几分钟后减轻（足底筋膜痛）。",
    "en": "Sharp pain under the heel, worst with the first steps in the morning or after sitting, easing after a few minutes of walking (plantar heel pain / plantar fasciitis).",
    "ja": "かかとの裏の鋭い痛み。朝起きて最初の数歩や、座った後に立ち上がったときが最も痛く、数分歩くと軽くなります（足底腱膜炎）。"
  },
  "causes": {
    "zh": [
      "走路、站立、跑步突然增加",
      "体重增加",
      "扁平足或高足弓、小腿紧张、鞋子缺乏支撑"
    ],
    "en": [
      "A sudden increase in walking, standing or running",
      "Weight gain",
      "Flat feet or high arches, tight calves, unsupportive shoes"
    ],
    "ja": [
      "歩行・立ち仕事・ランニングの急な増加",
      "体重の増加",
      "扁平足やハイアーチ、ふくらはぎの硬さ、支えのない靴"
    ]
  },
  "exercises": [
    "plantarStretch",
    "calfStretchStraight",
    "calfStretchBent",
    "heelRaise"
  ],
  "tips": {
    "zh": [
      "穿有缓冲和足弓支撑的鞋，可加足跟垫或鞋垫",
      "AAOS 资料报道，超过九成足底筋膜炎患者在开始简单治疗后 10 个月内改善；个人恢复时间不同。"
    ],
    "en": [
      "Wear cushioned shoes with arch support; heel cups or insoles can help",
      "AAOS reports improvement within 10 months of simple treatment in over 90% of plantar-fasciitis patients; individual recovery varies."
    ],
    "ja": [
      "クッション性と土踏まずの支えのある靴、かかとパッドやインソールも役立つ",
      "AAOSでは足底腱膜炎患者の9割以上が簡単な治療開始後10か月以内に改善すると報告していますが、回復期間には個人差があります。"
    ]
  },
  "avoid": {
    "zh": [
      "在硬地板上赤脚走路",
      "突然长距离步行"
    ],
    "en": [
      "Walking barefoot on hard floors",
      "Suddenly taking long walks"
    ],
    "ja": [
      "硬い床を裸足で歩く",
      "急に長距離を歩く"
    ]
  }
},
];

export const MUSCLE_MAP = Object.fromEntries(MUSCLES.map(m => [m.id, m]));
