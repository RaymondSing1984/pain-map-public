// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { Region } from './types';

export const REGIONS: Region[] = [

  {
  "id": "headFront",
  "group": "headNeck",
  "label": {
    "zh": "额头、太阳穴、面部",
    "en": "Forehead, temples, face",
    "ja": "額・こめかみ・顔"
  },
  "muscles": [
    {
      "muscle": "temporalis",
      "kind": "local"
    },
    {
      "muscle": "masseter",
      "kind": "local"
    }
  ],
  "redFlags": [
    "thunderclap",
    "neckArtery",
    "acuteGlaucoma",
    "feverStiffNeck",
    "headInjury",
    "headInjuryBloodThinner",
    "gca",
    "preeclampsia",
    "progressiveHeadache",
    "shinglesEye",
    "heartAttackSigns",
    "cardiacExertion"
  ],
  "notMuscle": {
    "zh": "头面部疼痛可能涉及偏头痛、鼻窦炎等，也可能与止痛药过度使用有关。持续或改变的头痛应评估；药物使用频率及危险信号见本页其他提示，不能从疼痛位置判断病因。",
    "en": "Head or face pain may involve migraine, sinusitis or medication-overuse headache among other causes. Persistent or changed headache needs assessment; see the medicine-use and warning-sign advice rather than diagnosing from location.",
    "ja": "頭や顔の痛みには片頭痛、副鼻腔炎、薬の使用過多による頭痛などがあります。持続・変化する頭痛は評価を受け、位置で診断せず、薬の使用頻度と危険なサインの案内を確認してください。"
  }
},
  {
  "id": "neckFront",
  "group": "headNeck",
  "label": {
    "zh": "颈部前侧与两侧",
    "en": "Front and sides of the neck",
    "ja": "首の前・横"
  },
  "muscles": [
    {
      "muscle": "sternocleidomastoid",
      "kind": "local"
    },
    {
      "muscle": "scalenes",
      "kind": "local"
    }
  ],
  "redFlags": [
    "neckTrauma",
    "neckArtery",
    "neckInfection",
    "feverStiffNeck",
    "heartAttackSigns",
    "cardiacExertion"
  ],
  "notMuscle": {
    "zh": "颈前不适可能与淋巴结肿大或甲状腺肿等有关。颈部肿块越来越大、1–2 周仍不消，摸起来硬或推不动，或令人担心时请就医。",
    "en": "Front-of-neck discomfort may involve swollen glands or a goitre. Seek care for a neck swelling that is growing, has not gone down after 1–2 weeks, feels hard or does not move when pressed, or is otherwise concerning.",
    "ja": "首の前の不調にはリンパ節の腫れや甲状腺腫などが関係する場合があります。首の腫れが大きくなる、1〜2週間たっても引かない、硬い・押しても動かない、心配な場合は受診してください。"
  }
},
  {
  "id": "chest",
  "group": "chestAbdomen",
  "label": {
    "zh": "胸部",
    "en": "Chest",
    "ja": "胸"
  },
  "muscles": [
    {
      "muscle": "pectoralisMajor",
      "kind": "local"
    },
    {
      "muscle": "pectoralisMinor",
      "kind": "local"
    }
  ],
  "redFlags": [
    "heartAttackSigns",
    "cardiacExertion",
    "aorta",
    "shingles"
  ],
  "notMuscle": {
    "zh": "胸痛可有多种原因，包括反流、胸部损伤、胸部感染或带状疱疹等，也可能涉及心肺。不要根据肌肉图自行判断，按危险信号确定就医紧急程度。",
    "en": "Chest pain has many causes, including reflux, injury, infection or shingles, and may involve the heart or lungs. Do not diagnose it from a muscle map; use the warning-sign advice for urgency.",
    "ja": "胸痛には逆流、けが、感染、帯状疱疹など多くの原因があり、心肺の問題もあります。筋の図で自己判断せず、危険なサインの案内に従って受診してください。"
  }
},
  {
  "id": "shoulderFront",
  "group": "shoulderArm",
  "label": {
    "zh": "肩部前方",
    "en": "Front of the shoulder",
    "ja": "肩の前"
  },
  "muscles": [
    {
      "muscle": "rotatorCuff",
      "kind": "local"
    },
    {
      "muscle": "deltoid",
      "kind": "local"
    },
    {
      "muscle": "bicepsBrachii",
      "kind": "local"
    },
    {
      "muscle": "pectoralisMinor",
      "kind": "local"
    }
  ],
  "redFlags": [
    "heartAttackSigns",
    "cardiacExertion",
    "aorta",
    "shoulderInjury",
    "shoulderWeakAfterInjury",
    "bicepsRupture",
    "pregnancy"
  ],
  "notMuscle": {
    "zh": "肩膀长期疼痛、僵硬可能与冻结肩等有关；糖尿病是其风险因素之一。双肩或双髋疼痛并有明显晨僵也可能需要评估风湿性多肌痛。活动相关肩痛还可能涉及心脏，按危险信号处理。",
    "en": "Persistent shoulder pain and stiffness may involve frozen shoulder; diabetes is one risk factor. Pain in both shoulders or hips with pronounced morning stiffness may warrant assessment for polymyalgia rheumatica. Exertional shoulder pain can also involve the heart; follow the warning signs.",
    "ja": "長引く肩の痛みやこわばりには五十肩などがあり、糖尿病はリスク要因の一つです。両肩・両股関節の痛みと強い朝のこわばりではリウマチ性多発筋痛症などの評価が必要な場合があります。活動に伴う肩痛では心臓も考慮し、危険なサインに従ってください。"
  }
},
  {
  "id": "upperArmFront",
  "group": "shoulderArm",
  "label": {
    "zh": "上臂",
    "en": "Upper arm",
    "ja": "上腕"
  },
  "muscles": [
    {
      "muscle": "bicepsBrachii",
      "kind": "local"
    },
    {
      "muscle": "deltoid",
      "kind": "local"
    }
  ],
  "redFlags": [
    "heartAttackSigns",
    "cardiacExertion",
    "shoulderInjury",
    "bicepsRupture",
    "coldLimb",
    "shoulderWeakAfterInjury"
  ],
  "notMuscle": {
    "zh": "颈部神经受压可引起肩臂痛和手指针刺、麻木；这只是可能原因之一，需要评估。",
    "en": "A compressed neck nerve can cause shoulder or arm pain and finger tingling or numbness; it is one possible cause requiring assessment.",
    "ja": "首の神経の圧迫で肩や腕の痛み、指のしびれが出る場合があります。可能性の一つで、診察が必要です。"
  }
},
  {
  "id": "forearmFront",
  "group": "elbowHand",
  "label": {
    "zh": "前臂掌侧与肘内侧",
    "en": "Forearm (palm side) and inner elbow",
    "ja": "前腕（手のひら側）・ひじの内側"
  },
  "muscles": [
    {
      "muscle": "wristFlexors",
      "kind": "local"
    }
  ],
  "redFlags": [
    "bicepsRupture",
    "compartment",
    "coldLimb",
    "handBite"
  ],
  "notMuscle": {
    "zh": "前臂和手的麻木、针刺感也可能与腕部或颈部神经受压有关，不能只按疼痛位置判断。",
    "en": "Forearm or hand numbness and tingling may involve nerve compression at the wrist or neck; location alone does not establish the cause.",
    "ja": "前腕や手のしびれには手首や首での神経の圧迫が関係する場合があり、痛む位置だけでは原因を判断できません。"
  }
},
  {
  "id": "hand",
  "group": "elbowHand",
  "label": {
    "zh": "手腕与手",
    "en": "Wrist and hand",
    "ja": "手首・手"
  },
  "muscles": [],
  "redFlags": [
    "handInfection",
    "scaphoid",
    "compartment",
    "coldLimb",
    "handBite"
  ],
  "notMuscle": {
    "zh": "手部疼痛有多种可能原因：拇指、食指、中指麻木且夜间加重，常见于腕管综合征（夜间佩戴手腕中立位支具有帮助）；手腕拇指一侧疼痛可能是腱鞘炎；手指关节疼痛僵硬可能是关节炎；手指弯曲时卡住是“扳机指”。",
    "en": "Hand pain has many possible causes. Numbness in the thumb, index and middle fingers that is worse at night is typical of carpal tunnel syndrome (a wrist splint worn at night helps). Pain on the thumb side of the wrist may be tendon inflammation (De Quervain's). Painful, stiff finger joints may be arthritis, and a finger that catches when bending is \"trigger finger\".",
    "ja": "手の痛みにはさまざまな原因があります。親指・人差し指・中指のしびれが夜に悪化するのは手根管症候群の典型（夜間の手首装具が有効）。手首の親指側の痛みは腱鞘炎（ドケルバン病）、指の関節の痛みやこわばりは関節炎、指を曲げると引っかかるのは「ばね指」のことがあります。"
  },
  "muscleMappingNote": {
    "zh": "目前没有足够的公开网页依据，将手部痛点对应到特定肌肉。本页保留非肌肉原因和危险信号资料，不据此推荐肌肉练习。",
    "en": "There is insufficient public web support to map hand pain to a specific muscle. Other causes and warning signs remain available; no muscle exercise is inferred from this selection.",
    "ja": "手の痛む位置を特定の筋に結びつける公開資料の根拠が十分ではありません。他の原因と危険なサインの資料は残し、この選択から筋の運動を勧めません。"
  }
},
  {
  "id": "abdomen",
  "group": "chestAbdomen",
  "label": {
    "zh": "腹部",
    "en": "Abdomen",
    "ja": "お腹"
  },
  "muscles": [
    {
      "muscle": "rectusAbdominis",
      "kind": "local"
    },
    {
      "muscle": "obliques",
      "kind": "local"
    },
    {
      "muscle": "iliopsoas",
      "kind": "local"
    }
  ],
  "redFlags": [
    "appendicitis",
    "aorta",
    "heartAttackSigns",
    "cardiacExertion",
    "gallbladder",
    "kidney",
    "testicular",
    "ovarianTorsion",
    "pregnancy",
    "preeclampsia",
    "hernia"
  ],
  "notMuscle": {
    "zh": "腹痛可能涉及消化、泌尿或妇科等多种原因；本工具不能通过运动起因或按压反应区分腹壁与腹腔疾病。不要自行诊断；突然剧痛、触碰时明显痛等危险信号需立即就医。",
    "en": "Abdominal pain may involve digestive, urinary, gynaecological or other causes. This tool cannot distinguish abdominal-wall from internal disease by an exercise trigger or tenderness. Do not self-diagnose; act urgently on warning signs such as sudden severe pain or marked pain on touch.",
    "ja": "腹痛には消化器・泌尿器・婦人科など多くの原因があります。このツールでは運動のきっかけや圧痛から腹壁と腹腔内の病気を区別できません。自己診断を避け、突然の激痛や触れると強く痛むなど危険なサインはすぐ受診してください。"
  }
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
  "id": "groin",
  "group": "hipThigh",
  "label": {
    "zh": "腹股沟与大腿内侧",
    "en": "Groin and inner thigh",
    "ja": "足の付け根・太ももの内側"
  },
  "muscles": [
    {
      "muscle": "adductors",
      "kind": "local"
    },
    {
      "muscle": "iliopsoas",
      "kind": "local"
    }
  ],
  "redFlags": [
    "hernia",
    "testicular",
    "ovarianTorsion",
    "hipFracture",
    "hipFractureWalk",
    "childFeverLimp",
    "childLimp",
    "pregnancy",
    "dvt",
    "kidney"
  ],
  "notMuscle": {
    "zh": "腹股沟痛可能涉及髋关节、疝气或髋关节撞击等。仅凭年龄、晨僵、卡顿或弹响不能确定病因，请结合专业评估和危险信号。",
    "en": "Groin pain may involve the hip joint, a hernia or hip impingement. Age, stiffness, catching or clicking alone do not establish the cause; use clinical assessment and warning-sign advice.",
    "ja": "鼠径部痛には股関節、ヘルニア、股関節インピンジメントなどの原因があります。年齢・こわばり・引っかかり・音だけで判断せず、専門家の評価と危険なサインの案内を利用してください。"
  }
},
  {
  "id": "thighFront",
  "group": "hipThigh",
  "label": {
    "zh": "大腿前侧",
    "en": "Front of the thigh",
    "ja": "太ももの前"
  },
  "muscles": [
    {
      "muscle": "quadriceps",
      "kind": "local"
    },
    {
      "muscle": "adductors",
      "kind": "local"
    }
  ],
  "redFlags": [
    "hipFracture",
    "hipFractureWalk",
    "childFeverLimp",
    "childLimp",
    "dvt"
  ],
  "notMuscle": {
    "zh": "腰部神经受刺激或受压可导致腿部疼痛、麻木或针刺感。这个人体图不能确定具体原因；持续或加重时请评估，危险信号按提示处理。",
    "en": "Irritation or compression of a lower-back nerve may cause leg pain, numbness or tingling. This body map cannot establish the cause; seek assessment for persistent or worsening symptoms and follow warning signs.",
    "ja": "腰の神経の刺激や圧迫で脚の痛み・しびれが出ることがあります。人体図では原因は判断できません。持続・悪化する場合は評価を受け、危険なサインは案内に従ってください。"
  }
},
  {
  "id": "thighOuter",
  "group": "hipThigh",
  "label": {
    "zh": "大腿外侧与髋外侧",
    "en": "Outer thigh and side of the hip",
    "ja": "太ももの外側・股関節の外側"
  },
  "muscles": [
    {
      "muscle": "tensorFasciaeLatae",
      "kind": "local"
    },
    {
      "muscle": "quadriceps",
      "kind": "local"
    }
  ],
  "redFlags": [
    "hipFracture",
    "hipFractureWalk",
    "childLimp",
    "childFeverLimp"
  ],
  "notMuscle": {
    "zh": "腰部神经受刺激或受压可导致腿部疼痛、麻木或针刺感。这个人体图不能确定具体原因；持续或加重时请评估，危险信号按提示处理。",
    "en": "Irritation or compression of a lower-back nerve may cause leg pain, numbness or tingling. This body map cannot establish the cause; seek assessment for persistent or worsening symptoms and follow warning signs.",
    "ja": "腰の神経の刺激や圧迫で脚の痛み・しびれが出ることがあります。人体図では原因は判断できません。持続・悪化する場合は評価を受け、危険なサインは案内に従ってください。"
  }
},
  {
  "id": "kneeFront",
  "exercises": [
    "quadSet",
    "seatedKneeExtension",
    "miniSquat",
    "clamshell",
    "sideLegRaise",
    "stationaryCycling"
  ],
  "group": "knee",
  "label": {
    "zh": "膝盖前方",
    "en": "Front of the knee",
    "ja": "ひざの前"
  },
  "muscles": [
    {
      "muscle": "quadriceps",
      "kind": "local"
    },
    {
      "muscle": "tensorFasciaeLatae",
      "kind": "local"
    }
  ],
  "redFlags": [
    "kneeInjury",
    "childFeverLimp",
    "childLimp"
  ],
  "notMuscle": {
    "zh": "膝痛可能涉及骨关节炎、髌腱或半月板等问题。年龄、晨僵、跑跳痛或卡住等症状不能用于自行确诊；明显肿胀、打软腿或不能负重时按危险信号就医。",
    "en": "Knee pain may involve osteoarthritis, patellar tendon or meniscal problems. Age, stiffness, jumping pain or locking do not establish a diagnosis by themselves; follow warning signs for marked swelling, giving way or inability to bear weight.",
    "ja": "ひざの痛みには変形性関節症、膝蓋腱、半月板などの問題があります。年齢・こわばり・跳ぶときの痛み・ロッキングだけで自己診断せず、強い腫れ・膝くずれ・荷重不能などは危険なサインに従って受診してください。"
  }
},
  {
  "id": "shin",
  "group": "legFoot",
  "label": {
    "zh": "小腿前侧与外侧",
    "en": "Shin and outer lower leg",
    "ja": "すね・すねの外側"
  },
  "muscles": [
    {
      "muscle": "tibialisAnterior",
      "kind": "local"
    },
    {
      "muscle": "fibularis",
      "kind": "local"
    }
  ],
  "redFlags": [
    "compartment",
    "coldLimb",
    "stressFracture",
    "childLimp",
    "childFeverLimp"
  ],
  "notMuscle": {
    "zh": "跑步相关的胫骨疼痛可能涉及胫骨应力问题；持续痛或骨上一点压痛应评估是否有疲劳性骨折。腿部放射痛、麻木也可能涉及神经，不能只按肌肉处理。",
    "en": "Running-related shin pain can involve tibial stress problems. Persistent pain or focal bony tenderness needs assessment for stress fracture. Radiating pain or numbness can involve nerves and should not simply be treated as muscle pain.",
    "ja": "走ることに関連したすねの痛みには脛骨の疲労性の問題があります。持続痛や骨の一点の圧痛は疲労骨折の評価が必要です。放散痛・しびれには神経も関係するため筋の痛みだけとして扱わないでください。"
  }
},
  {
  "id": "footFront",
  "group": "legFoot",
  "label": {
    "zh": "脚踝与足部",
    "en": "Ankle and foot",
    "ja": "足首・足"
  },
  "muscles": [
    {
      "muscle": "tibialisAnterior",
      "kind": "local"
    },
    {
      "muscle": "fibularis",
      "kind": "local"
    }
  ],
  "redFlags": [
    "ankleInjury",
    "diabeticFoot",
    "coldLimb",
    "stressFracture",
    "childLimp",
    "childFeverLimp"
  ],
  "notMuscle": {
    "zh": "踝关节扭伤主要伤的是韧带；大脚趾根部突然红肿热痛常是痛风；前脚掌（脚趾根部）疼痛、足趾间麻木可能是莫顿神经瘤；长时间走路后足背骨头痛要警惕疲劳性骨折。",
    "en": "Ankle sprains mainly injure ligaments. Sudden red, hot, swollen pain at the base of the big toe is often gout. Pain in the ball of the foot with numbness between the toes may be Morton's neuroma. Bone pain on top of the foot after a lot of walking may be a stress fracture.",
    "ja": "足首の捻挫は主に靭帯のけがです。足の親指の付け根が急に赤く腫れて熱く痛むのは痛風のことが多く、足裏の前側（指の付け根あたり）の痛みと指の間のしびれはモートン病、長く歩いた後の足の甲の骨の痛みは疲労骨折に注意が必要です。"
  }
},

  {
  "id": "headBack",
  "group": "headNeck",
  "label": {
    "zh": "后脑勺",
    "en": "Back of the head",
    "ja": "後頭部"
  },
  "muscles": [
    {
      "muscle": "suboccipitals",
      "kind": "local"
    }
  ],
  "redFlags": [
    "thunderclap",
    "neckArtery",
    "feverStiffNeck",
    "headInjury",
    "headInjuryBloodThinner",
    "gca",
    "preeclampsia",
    "progressiveHeadache"
  ],
  "notMuscle": {
    "zh": "后脑痛也是头痛，不能凭位置确定是颈部肌肉、神经或血压问题。头痛突然剧烈、模式改变或伴其他危险信号时，请按提示就医。",
    "en": "Pain at the back of the head is also a headache; location does not identify a neck muscle, nerve or blood-pressure cause. Follow the warning signs for sudden severe, changed or otherwise concerning headache.",
    "ja": "後頭部の痛みも頭痛であり、位置から首の筋・神経・血圧が原因とは判断できません。突然の激しい頭痛、変化した頭痛、他の危険なサインは案内に従って受診してください。"
  }
},
  {
  "id": "neckBack",
  "group": "headNeck",
  "label": {
    "zh": "颈后与肩膀顶部",
    "en": "Back of the neck and top of the shoulders",
    "ja": "首の後ろ・肩の上"
  },
  "muscles": [
    {
      "muscle": "upperTrapezius",
      "kind": "local"
    },
    {
      "muscle": "levatorScapulae",
      "kind": "local"
    }
  ],
  "redFlags": [
    "neckTrauma",
    "neckArtery",
    "feverStiffNeck",
    "heartAttackSigns",
    "cardiacExertion",
    "spinalInfection",
    "spinalMets"
  ],
  "notMuscle": {
    "zh": "颈痛也常与颈椎关节、椎间盘有关。若疼痛沿手臂放射到手指、伴麻木或无力，可能是颈神经根受压，需要就医评估。",
    "en": "Neck pain is also often related to the neck joints and discs. If pain shoots down the arm into the fingers with numbness or weakness, a nerve root in the neck may be compressed and should be assessed by a doctor.",
    "ja": "首の痛みは首の関節や椎間板とも関係していることがよくあります。腕から指先へ走る痛みにしびれや脱力を伴う場合は、首の神経根の圧迫の可能性があり、受診が必要です。"
  }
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
  "id": "shoulderBlade",
  "group": "back",
  "label": {
    "zh": "肩胛骨区域与上背部",
    "en": "Shoulder blade area and upper back",
    "ja": "肩甲骨まわり・背中の上部"
  },
  "muscles": [
    {
      "muscle": "rhomboidsMidTrap",
      "kind": "local"
    },
    {
      "muscle": "levatorScapulae",
      "kind": "local"
    },
    {
      "muscle": "rotatorCuff",
      "kind": "local"
    },
    {
      "muscle": "latissimusDorsi",
      "kind": "local"
    }
  ],
  "redFlags": [
    "heartAttackSigns",
    "cardiacExertion",
    "aorta",
    "gallbladder",
    "shingles",
    "fragility",
    "spinalInfection",
    "spinalMets"
  ],
  "notMuscle": {
    "zh": "肩胛区域疼痛可能与颈椎等问题有关，也可能涉及心绞痛、带状疱疹或脊椎骨折等。不能凭位置确定病因；胸痛、气促、神经症状或轻微外力后突发背痛应按危险信号处理。",
    "en": "Pain around the shoulder blades may involve the neck, angina, shingles or a spinal fracture among other causes. Location does not establish the cause; follow warning signs for chest pain, breathlessness, neurological symptoms or sudden back pain after minor force.",
    "ja": "肩甲骨周囲の痛みには首の問題、狭心症、帯状疱疹、脊椎骨折などがあります。位置で判断せず、胸痛・息切れ・神経症状・小さな力の後の突然の背部痛など危険なサインに従ってください。"
  }
},
  {
  "id": "upperArmBack",
  "group": "shoulderArm",
  "label": {
    "zh": "上臂后侧",
    "en": "Back of the upper arm",
    "ja": "上腕の後ろ"
  },
  "muscles": [
    {
      "muscle": "tricepsBrachii",
      "kind": "local"
    },
    {
      "muscle": "deltoid",
      "kind": "local"
    }
  ],
  "redFlags": [
    "shoulderInjury",
    "shoulderWeakAfterInjury",
    "heartAttackSigns",
    "cardiacExertion",
    "coldLimb"
  ],
  "notMuscle": {
    "zh": "上臂后侧痛伴麻木刺痛、沿手臂向下放射，可能来自颈神经根。",
    "en": "Back-of-arm pain with numbness or tingling running down the arm may come from a nerve root in the neck.",
    "ja": "腕の下まで走るしびれやピリピリ感を伴う上腕の後ろの痛みは、首の神経根から来ていることがあります。"
  }
},
  {
  "id": "forearmBack",
  "group": "elbowHand",
  "label": {
    "zh": "前臂手背侧与肘外侧",
    "en": "Forearm (back-of-hand side) and outer elbow",
    "ja": "前腕（手の甲側）・ひじの外側"
  },
  "muscles": [
    {
      "muscle": "wristExtensors",
      "kind": "local"
    }
  ],
  "redFlags": [
    "compartment",
    "coldLimb",
    "handBite"
  ],
  "notMuscle": {
    "zh": "滑囊炎可累及肘部，但肿包或疼痛也有其他原因；伴发热、寒战或明显恶化时需要及时医疗评估。",
    "en": "Bursitis can affect the elbow, but a lump or pain can have other causes. Fever, shivering or marked worsening needs prompt medical assessment.",
    "ja": "滑液包炎はひじにも起こりますが、しこりや痛みには他の原因もあります。発熱・悪寒・明らかな悪化があれば早めに診察を受けてください。"
  }
},
  {
  "id": "lowerBack",
  "exercises": [
    "abdominalBrace",
    "modifiedSidePlank"
  ],
  "group": "back",
  "label": {
    "zh": "腰部",
    "en": "Lower back",
    "ja": "腰"
  },
  "muscles": [
    {
      "muscle": "erectorSpinae",
      "kind": "local"
    },
    {
      "muscle": "quadratusLumborum",
      "kind": "local"
    }
  ],
  "redFlags": [
    "aorta",
    "kidney",
    "fragility",
    "shingles",
    "pregnancy",
    "spinalInfection",
    "spinalMets"
  ],
  "notMuscle": {
    "zh": "腰痛的原因不一定能明确。腿部放射痛、麻木可能涉及坐骨神经；持续腰背痛也可能有炎症性原因，需要医生结合症状评估，不能按某个年龄或晨僵分钟数自行确诊。",
    "en": "The cause of back pain is not always clear. Radiating leg pain or numbness may involve sciatica, and persistent back pain may have inflammatory causes. Clinical assessment is needed rather than self-diagnosis from an age or stiffness threshold.",
    "ja": "腰痛の原因は必ずしも明確ではありません。脚への放散痛やしびれには坐骨神経が関係する場合があり、長引く背部痛には炎症性の原因もあります。年齢や朝のこわばりの分数で自己診断せず、医師の評価を受けてください。"
  }
},
  {
  "id": "buttock",
  "group": "hipThigh",
  "label": {
    "zh": "臀部",
    "en": "Buttock",
    "ja": "お尻"
  },
  "muscles": [
    {
      "muscle": "gluteusMediusMinimus",
      "kind": "local"
    },
    {
      "muscle": "gluteusMaximus",
      "kind": "local"
    },
    {
      "muscle": "piriformis",
      "kind": "local"
    }
  ],
  "redFlags": [
    "hipFracture",
    "hipFractureWalk",
    "spinalInfection",
    "spinalMets"
  ],
  "notMuscle": {
    "zh": "臀部疼痛可能与腰部神经、髋关节或尾骨等有关，不能从肌肉图确定是哪一处组织。",
    "en": "Buttock pain may involve lower-back nerves, the hip or the tailbone; the muscle map cannot identify a particular tissue.",
    "ja": "お尻の痛みには腰の神経・股関節・尾骨などが関係する場合があり、筋の図で特定の組織を判断することはできません。"
  }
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
  "id": "thighBack",
  "group": "hipThigh",
  "label": {
    "zh": "大腿后侧",
    "en": "Back of the thigh",
    "ja": "太ももの裏"
  },
  "muscles": [
    {
      "muscle": "hamstrings",
      "kind": "local"
    }
  ],
  "redFlags": [
    "dvt"
  ],
  "notMuscle": {
    "zh": "大腿后侧的放射痛、麻木常来自腰椎神经（坐骨神经痛），而非肌肉本身。",
    "en": "Shooting pain or numbness down the back of the thigh often comes from a nerve in the lower back (sciatica) rather than the muscle itself.",
    "ja": "太ももの裏に走る痛みやしびれは、筋肉そのものより腰の神経（坐骨神経痛）から来ていることが多いです。"
  }
},
  {
  "id": "kneeBack",
  "exercises": [
    "hamstringCurl",
    "stationaryCycling"
  ],
  "group": "knee",
  "label": {
    "zh": "膝盖后方（腘窝）",
    "en": "Back of the knee",
    "ja": "ひざの裏"
  },
  "muscles": [
    {
      "muscle": "gastrocnemius",
      "kind": "local"
    },
    {
      "muscle": "hamstrings",
      "kind": "local"
    }
  ],
  "redFlags": [
    "dvt",
    "kneeInjury",
    "coldLimb"
  ],
  "notMuscle": {
    "zh": "腘窝鼓包可能是腘窝囊肿（贝克囊肿），破裂时小腿肿痛，与下肢静脉血栓表现相似，需要就医区分。",
    "en": "A swelling behind the knee may be a Baker's cyst; if it bursts the calf becomes swollen and painful, which looks like a blood clot and needs a doctor to tell them apart.",
    "ja": "ひざの裏のふくらみはベーカー嚢腫のことがあり、破れるとふくらはぎが腫れて痛み、血栓と区別がつきにくいため受診が必要です。"
  }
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
  "id": "heel",
  "group": "legFoot",
  "label": {
    "zh": "脚跟与足底",
    "en": "Heel and sole",
    "ja": "かかと・足裏"
  },
  "muscles": [
    {
      "muscle": "plantarFascia",
      "kind": "local"
    },
    {
      "muscle": "soleus",
      "kind": "local"
    },
    {
      "muscle": "gastrocnemius",
      "kind": "local"
    }
  ],
  "redFlags": [
    "stressFracture",
    "diabeticFoot",
    "achillesRupture"
  ],
  "notMuscle": {
    "zh": "足跟疼痛可能与足底筋膜、跟腱、滑囊或跟骨损伤等有关；原因需要结合症状和检查判断，不能因小腿肌肉紧张就认定疼痛来源。",
    "en": "Heel pain may involve plantar fascia, Achilles tendon, a bursa or calcaneal injury. Assessment is needed; tight calf muscles alone do not establish the source.",
    "ja": "かかとの痛みには足底腱膜・アキレス腱・滑液包・踵骨の損傷などが関係します。ふくらはぎの硬さだけで原因とせず、症状と診察で評価します。"
  }
},
];

export const REGION_MAP = Object.fromEntries(REGIONS.map(r => [r.id, r]));
