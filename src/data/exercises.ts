// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { Exercise } from './types';
import { SUPPLEMENT_EXERCISES } from './exercisesSupplement';
import { RETIRED_EXERCISES } from './retiredExercises';

export const EXERCISES: Exercise[] = [
  ...SUPPLEMENT_EXERCISES,

  {
  "id": "upperTrapStretch",
  "kind": "stretch",
  "name": {
    "zh": "斜方肌上部拉伸（侧屈）",
    "en": "Upper trapezius stretch (side bend)",
    "ja": "僧帽筋上部のストレッチ（首の横倒し）"
  },
  "steps": {
    "zh": [
      "坐直，脸朝前，用一只手让对侧肩膀保持下沉。",
      "头缓慢向握住肩膀的手这一侧倾斜，到轻微牵拉感即可；不要用手拉头。",
      "回正后换另一侧。"
    ],
    "en": [
      "Sit upright facing forwards and use one hand to keep the opposite shoulder down.",
      "Slowly tilt the head towards the side of the hand holding the shoulder until a gentle stretch is felt; do not pull the head.",
      "Return to the middle and repeat on the other side."
    ],
    "ja": [
      "背すじを伸ばして正面を向き、片手で反対の肩が上がらないようにします。",
      "肩を押さえている手の側へゆっくり頭を傾け、軽い伸びまでにします。手で頭を引かないでください。",
      "中央に戻して反対側も行います。"
    ]
  },
  "dose": {
    "zh": "NHS 颈部拉伸示例：每侧保持 5 秒，重复 3 次。是否适合你请结合专业建议。",
    "en": "NHS neck-stretch example: hold 5 seconds and repeat 3 times per side. Check suitability with professional advice.",
    "ja": "NHSの首のストレッチの例は左右5秒を3回です。自分への適応は専門家に確認してください。"
  },
  "caution": {
    "zh": "如出现手臂发麻或头晕，立即停止。",
    "en": "Stop if you feel tingling in the arm or dizziness.",
    "ja": "腕のしびれやめまいが出たらすぐに中止してください。"
  }
},
  {
  "id": "levatorStretch",
  "kind": "stretch",
  "name": {
    "zh": "肩胛提肌拉伸（看腋下）",
    "en": "Levator scapulae stretch (nose to armpit)",
    "ja": "肩甲挙筋のストレッチ（脇の下を見る）"
  },
  "steps": {
    "zh": [
      "坐直，一只手抓住椅子边缘或坐在手上，以稳定肩部。",
      "按照所引 CUH 讲义轻轻低头、转头和侧屈，到轻微牵拉感即可；不增加本页自定的角度或手压。",
      "不要用手拉头，缓慢回正后换侧。"
    ],
    "en": [
      "Sit upright and hold the chair or sit on one hand to stabilize the shoulder.",
      "Follow the cited CUH leaflet for gentle flexion, rotation and side-bending to a mild stretch; no invented angle or hand pressure is added here.",
      "Do not pull the head with the hand; return slowly and change sides."
    ],
    "ja": [
      "背すじを伸ばして座り、片手でいすをつかむか手の上に座って肩を安定させます。",
      "引用したCUHの資料に従い、軽く前屈・回旋・側屈して軽い伸びまでにします。独自の角度や手の圧は加えません。",
      "手で頭を引かず、ゆっくり戻して側を替えます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "chinTuck",
  "kind": "strength",
  "pose": "chinTuck",
  "name": {
    "zh": "收下巴（颈深屈肌训练）",
    "en": "Chin tuck (deep neck flexor exercise)",
    "ja": "あご引き運動（首の深層筋トレーニング）"
  },
  "steps": {
    "zh": [
      "坐姿或站姿保持颈背挺直。",
      "下巴轻轻向后收，不要向前低头。",
      "放松后回到起始位置；本页不提供仰卧抬头进阶。"
    ],
    "en": [
      "Sit or stand with the neck and back straight.",
      "Gently draw the chin back without tipping the head forwards.",
      "Relax and return; no lying head-lift progression is provided here."
    ],
    "ja": [
      "座るか立ち、首と背中をまっすぐにします。",
      "頭を前に倒さず、あごを軽く後ろに引きます。",
      "力を抜いて戻します。仰向けで頭を持ち上げる進行運動は案内しません。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},

  {
  "id": "neckRom",
  "kind": "mobility",
  "pose": "neckRom",
  "name": {
    "zh": "颈部缓慢活动",
    "en": "Gentle neck range of motion",
    "ja": "首のゆっくり運動"
  },
  "steps": {
    "zh": [
      "坐直，肩膀放松。",
      "慢慢向左、向右转头，各到舒适的最大范围。",
      "慢慢向左、向右侧倾。",
      "慢慢低头、抬头（抬头幅度小一些）。"
    ],
    "en": [
      "Sit tall with relaxed shoulders.",
      "Slowly turn your head left and right, as far as is comfortable.",
      "Slowly tilt your head to each side.",
      "Slowly look down and up (keep looking up small)."
    ],
    "ja": [
      "背すじを伸ばして座り、肩の力を抜きます。",
      "ゆっくり左右に首を回します（楽に動ける範囲で）。",
      "ゆっくり左右に首を倒します。",
      "ゆっくり下と上を向きます（上を向く動きは小さめに）。"
    ]
  },
  "dose": {
    "zh": "NHS inform 示例从每次 2–3 次开始，按舒适程度逐步增加到约 10 次；按个别建议调整。",
    "en": "The NHS inform example starts at 2–3 repetitions and builds towards about 10 as comfortable; adapt to individual advice.",
    "ja": "NHS informの例では2〜3回から始め、無理なく約10回へ増やします。個別の助言に従って調整してください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},

  {
  "id": "jawRelax",
  "kind": "release",
  "name": {
    "zh": "下颌放松与面部按摩",
    "en": "Jaw relaxation and face massage",
    "ja": "あごのリラックスと顔のマッサージ"
  },
  "steps": {
    "zh": [
      "留意自己是否在咬紧牙齿，休息时让上下牙分开。",
      "如按所引 NHS 资料尝试放松或轻柔按摩，只在舒适范围；不要用力压疼痛的头皮或太阳穴。"
    ],
    "en": [
      "Notice clenching and keep the upper and lower teeth apart at rest.",
      "If trying relaxation or gentle massage from the cited NHS information, stay within comfort and do not press hard on painful scalp or temples."
    ],
    "ja": [
      "歯を食いしばっていないか確認し、休息時は上下の歯を離します。",
      "引用したNHSの資料のリラックスや軽いマッサージを試す場合は無理のない範囲にし、痛む頭皮やこめかみを強く押さないでください。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "头侧或头皮明显压痛、持续剧烈头痛等应按危险信号就医，不要用按摩替代评估；不以某个年龄排除风险。",
    "en": "Follow warning-sign advice for marked tenderness at the side of the head or scalp or persistent severe headache. Massage does not replace assessment, and age alone does not exclude risk.",
    "ja": "頭の横や頭皮の強い圧痛、長引く激しい頭痛などは危険なサインに従って受診し、マッサージで評価を代用しないでください。年齢だけで危険を除外しません。"
  }
},

  {
  "id": "scapularSqueeze",
  "kind": "strength",
  "pose": "scapularSqueeze",
  "name": {
    "zh": "肩胛后收（弹力带划船）",
    "en": "Shoulder blade squeeze (band row)",
    "ja": "肩甲骨寄せ（チューブでのロウイング）"
  },
  "steps": {
    "zh": [
      "坐直，轻轻把两侧肩胛骨向后、向下收。",
      "保持约 10 秒后放松，这是所引 CUH 讲义的动作示例。"
    ],
    "en": [
      "Sit upright and gently draw the shoulder blades back and down.",
      "Hold about 10 seconds then relax, following the cited CUH example."
    ],
    "ja": [
      "背すじを伸ばし、肩甲骨を軽く後ろ・下へ引きます。",
      "引用したCUHの例に従い、約10秒保ってから力を抜きます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "pendulum",
  "kind": "mobility",
  "pose": "pendulum",
  "name": {
    "zh": "钟摆运动",
    "en": "Pendulum exercise",
    "ja": "振り子運動"
  },
  "steps": {
    "zh": [
      "健侧手扶住桌子，身体前倾。",
      "让疼痛侧手臂自然下垂、完全放松。",
      "靠身体轻轻晃动带动手臂前后、左右摆动，再画小圈。",
      "手臂肌肉不要主动用力。"
    ],
    "en": [
      "Lean forward, supporting yourself with your good hand on a table.",
      "Let the painful arm hang down, completely relaxed.",
      "Gently sway your body so the arm swings forwards-backwards, side to side, then in small circles.",
      "Do not actively use the arm muscles."
    ],
    "ja": [
      "痛くない方の手で机につかまり、体を前に傾けます。",
      "痛む方の腕は力を抜いてだらりと下げます。",
      "体を軽く揺らして、腕を前後・左右、そして小さな円を描くように振ります。",
      "腕の筋肉で振らないこと。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "externalRotation",
  "kind": "strength",
  "pose": "externalRotation",
  "name": {
    "zh": "肩外旋力量训练",
    "en": "Shoulder external rotation strengthening",
    "ja": "肩の外旋トレーニング"
  },
  "steps": {
    "zh": [
      "按所引 AAOS 示例固定弹力带，肘弯曲并靠近身体。",
      "向外转动前臂，不转动躯干。",
      "缓慢数到 5，控制前臂回到起始位置。"
    ],
    "en": [
      "Secure the resistance band as shown in the cited AAOS example, keeping the elbow bent close to the body.",
      "Rotate the forearm out without turning the trunk.",
      "Slowly count to 5 while controlling the return to the start."
    ],
    "ja": [
      "引用したAAOSの例のようにバンドを固定し、ひじを曲げて体の近くに置きます。",
      "体幹を回さず、前腕を外へ動かします。",
      "ゆっくり5つ数えながら元の位置へ戻します。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "crossBody",
  "kind": "stretch",
  "pose": "crossBody",
  "name": {
    "zh": "肩后侧拉伸（手臂横过胸前）",
    "en": "Cross-body shoulder stretch",
    "ja": "肩の後ろのストレッチ（腕を胸の前で交差）"
  },
  "steps": {
    "zh": [
      "放松肩膀，轻轻把一只手臂横过胸前。",
      "另一手握住上臂帮助牵拉，不要压肘关节。",
      "保持在轻微牵拉、不痛的范围，换侧。"
    ],
    "en": [
      "Relax the shoulders and gently bring one arm across the chest.",
      "Hold the upper arm with the other hand to guide the stretch; do not press on the elbow joint.",
      "Stay within a gentle, pain-free stretch, then change sides."
    ],
    "ja": [
      "肩の力を抜き、片腕を胸の前に横切らせます。",
      "反対の手で上腕を持って伸ばし、ひじ関節を押さないでください。",
      "軽く伸びて痛くない範囲にし、反対側に替えます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},
  {
  "id": "wallSlide",
  "kind": "mobility",
  "name": {
    "zh": "墙面滑动抬臂",
    "en": "Wall slide",
    "ja": "壁スライド（腕上げ）"
  },
  "steps": {
    "zh": [
      "面对墙站立，双臂放在身体前方，肘弯曲成直角。",
      "肩胛保持轻轻向后，双臂慢慢向上滑到舒适范围，再放下。"
    ],
    "en": [
      "Stand facing a wall with the arms in front and elbows at right angles.",
      "Keep the shoulder blades gently back and slowly slide both arms upwards within comfort, then lower."
    ],
    "ja": [
      "壁に向かって立ち、腕を前に出してひじを直角に曲げます。",
      "肩甲骨を軽く後ろに保ち、両腕を無理なく上へ滑らせてから下ろします。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "thoracicExtension",
  "kind": "mobility",
  "name": {
    "zh": "胸椎伸展（椅背后仰）",
    "en": "Thoracic extension over a chair",
    "ja": "胸椎の伸展（いすの背もたれで）"
  },
  "steps": {
    "zh": [
      "坐在稳固、有较高靠背的椅子上。",
      "轻轻向后靠，让椅背上方的脊柱缓慢伸展。",
      "不要强推颈部，回到坐直位置。"
    ],
    "en": [
      "Sit on a stable chair with a high back.",
      "Gently lean backwards so the spine above the chair back extends.",
      "Do not force the neck; return upright."
    ],
    "ja": [
      "安定した背もたれの高いいすに座ります。",
      "軽く後ろにもたれ、背もたれより上の背骨をゆっくり伸ばします。",
      "首を無理に押さず、元の座位に戻ります。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},
  {
  "id": "latStretch",
  "kind": "stretch",
  "name": {
    "zh": "背阔肌拉伸（跪姿侧伸）",
    "en": "Latissimus stretch (kneeling side reach)",
    "ja": "広背筋のストレッチ（正座から上体を前に倒して横に伸ばす）"
  },
  "steps": {
    "zh": [
      "跪姿，臀部慢慢向脚跟靠近。",
      "双臂沿地面向前滑动，到舒适的牵拉范围。",
      "缓慢回到起始位置；这里不加左右侧移版本。"
    ],
    "en": [
      "Kneel and gently ease the buttocks towards the heels.",
      "Let both arms slide forwards along the floor into a comfortable stretch.",
      "Return slowly; no side-shifting variant is added here."
    ],
    "ja": [
      "ひざをつき、お尻をゆっくりかかとの方へ下げます。",
      "両腕を床に沿って前へ滑らせ、無理のない伸びまでにします。",
      "ゆっくり戻ります。左右へずらす方法は加えません。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},

  {
  "id": "wristFlexorStretch",
  "kind": "stretch",
  "name": {
    "zh": "前臂屈肌拉伸",
    "en": "Wrist flexor stretch",
    "ja": "前腕屈筋のストレッチ"
  },
  "steps": {
    "zh": [
      "前臂放在桌上，掌心向上，手腕在桌边。",
      "用另一只手轻轻把手腕向上弯，保持轻微牵拉、不痛。",
      "放松并回到原位，不扳手指增加牵拉。"
    ],
    "en": [
      "Support the forearm on a table with the palm up and wrist at the edge.",
      "Use the other hand to gently bend the wrist upwards into a mild, pain-free stretch.",
      "Relax and return without pulling on the fingers."
    ],
    "ja": [
      "前腕を机で支え、手のひらを上にして手首を机の端に置きます。",
      "反対の手で手首を軽く上へ曲げ、痛みのない軽い伸びまでにします。",
      "力を抜いて戻し、指を引いて伸びを強めないでください。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "wristExtensionStrength",
  "kind": "strength",
  "pose": "wristCurl",
  "name": {
    "zh": "腕伸肌力量训练（网球肘）",
    "en": "Wrist extensor strengthening (tennis elbow)",
    "ja": "手首を反らす筋トレ（テニス肘）"
  },
  "steps": {
    "zh": [
      "前臂支撑在桌上，掌心向下，手伸出桌边，握小重量。",
      "用另一只手帮助把手腕抬起。",
      "放开辅助的手，缓慢控制手腕放下；不加入未核对的等长对抗阶段。"
    ],
    "en": [
      "Support the forearm palm-down on a table with the hand over the edge, holding a small weight.",
      "Use the other hand to help raise the wrist.",
      "Release the helping hand and slowly control the wrist down; no unverified isometric phase is added."
    ],
    "ja": [
      "前腕を手のひらが下向きになるよう机で支え、手を机の外へ出して軽い重りを持ちます。",
      "反対の手で手首を上げるのを助けます。",
      "支える手を離し、手首をゆっくり下ろします。未確認の等尺性段階は加えません。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},
  {
  "id": "wristFlexionStrength",
  "kind": "strength",
  "pose": "wristCurl",
  "name": {
    "zh": "腕屈肌力量训练（高尔夫球肘）",
    "en": "Wrist flexor strengthening (golfer's elbow)",
    "ja": "手首を曲げる筋トレ（ゴルフ肘）"
  },
  "steps": {
    "zh": [
      "前臂放在桌上，手伸出桌边，掌心朝上，手拿一个装水的瓶子。",
      "用另一只手帮忙把手腕向上卷起。",
      "再不用另一只手帮忙，单手控制着慢慢放下。"
    ],
    "en": [
      "Rest your forearm on a table with the hand over the edge, palm up, holding a water bottle.",
      "Curl the wrist up with help from the other hand.",
      "Then lower it slowly and with control, without help from the other hand."
    ],
    "ja": [
      "前腕を机に置き、手を机の端から出して手のひらを上に向け、水入りペットボトルを持ちます。",
      "反対の手で補助して手首を巻き上げます。",
      "反対の手を離し、片手で動きを制御しながらゆっくり下ろします。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},

  {
  "id": "walking",
  "kind": "general",
  "pose": "walking",
  "name": {
    "zh": "保持活动：散步",
    "en": "Stay active: walking",
    "ja": "活動を続ける：ウォーキング"
  },
  "steps": {
    "zh": [
      "选择安全、舒适的路线，按能力步行。",
      "NHS 资料把每天 10 分钟快走列为增加活动的方式；这不是所有疼痛的统一训练量。"
    ],
    "en": [
      "Choose a safe, comfortable route and walk within your ability.",
      "NHS information gives a daily 10-minute brisk walk as one way to be more active, not a universal dose for pain."
    ],
    "ja": [
      "安全で歩きやすい道を選び、能力に合わせて歩きます。",
      "NHSでは毎日10分の速歩を活動を増やす一例としていますが、痛みへの共通の運動量ではありません。"
    ]
  },
  "dose": {
    "zh": "每天，循序渐进",
    "en": "Daily, building up gradually",
    "ja": "毎日、少しずつ増やす"
  }
},
  {
  "id": "heat",
  "kind": "general",
  "name": {
    "zh": "热敷",
    "en": "Heat",
    "ja": "温める"
  },
  "steps": {
    "zh": [
      "可用隔着毛巾的热敷袋缓解部分腰背僵硬或肌肉痉挛。",
      "新近扭拉伤头几天避免热敷和按摩。",
      "关节突然剧痛、红肿或伴发热不应靠热敷处理，请按危险信号就医。"
    ],
    "en": [
      "A heat pack wrapped in a towel may ease some back stiffness or muscle spasm.",
      "Avoid heat and massage in the first few days after a new sprain or strain.",
      "Do not use heat as the response to sudden severe joint pain, swelling, redness or fever; follow the warning-sign advice."
    ],
    "ja": [
      "タオルで包んだ温熱パックで、一部の腰背部のこわばりや筋けいれんを和らげることがあります。",
      "新たな捻挫・肉離れの最初の数日は温熱やマッサージを避けます。",
      "突然の強い関節痛、赤い腫れ、発熱は温めるだけで対処せず、危険なサインに従って受診してください。"
    ]
  },
  "dose": {
    "zh": "NHS 颈痛资料的热水袋示例为隔布 20 分钟、每天 2–3 次，仅作为该来源的参考，不适用于新近扭拉伤或感觉异常部位。",
    "en": "The NHS neck-pain example uses a wrapped hot-water bottle for 20 minutes, 2–3 times daily. This is a source example, not for a new sprain/strain or an area with altered sensation.",
    "ja": "NHSの首の痛みの資料では、包んだ湯たんぽを20分、1日2〜3回としています。出典の例であり、新しい捻挫・肉離れや感覚異常のある部位には当てはめません。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},

  {
  "id": "catCow",
  "kind": "mobility",
  "pose": "catCow",
  "name": {
    "zh": "猫牛式（脊柱屈伸）",
    "en": "Cat–cow",
    "ja": "キャット＆カウ（背骨の曲げ伸ばし）"
  },
  "steps": {
    "zh": [
      "四点跪姿，双手在肩下、双膝在髋下。",
      "轻轻拱起背部，下巴向胸口收。",
      "再轻轻让胸口朝向地面，头部略抬，到舒适范围；保持自然呼吸。"
    ],
    "en": [
      "Begin on hands and knees, hands below shoulders and knees below hips.",
      "Gently arch the spine upwards and tilt the chin towards the chest.",
      "Then gently ease the chest towards the floor and raise the head within comfort, breathing naturally."
    ],
    "ja": [
      "四つばいで手を肩の下、ひざを股関節の下に置きます。",
      "背中を軽く丸め、あごを胸の方へ向けます。",
      "次に胸を軽く床の方へ下げ、頭を無理なく上げ、自然に呼吸します。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "已知骨质疏松者，部分弯腰、拱背的练习可能需要调整，以减少脊柱骨折的风险；如果做完后沿腿向下的放射痛加重，请停止。",
    "en": "If you have osteoporosis, some exercises that bend or curve the back may need adapting to reduce the chance of spinal fractures; stop if pain down the leg gets worse afterwards.",
    "ja": "骨粗しょう症がある人は、背骨の骨折を防ぐため、前かがみや背中を丸める運動の一部を調整する必要があることがあります。脚に走る痛みが強くなったら中止。"
  }
},
  {
  "id": "kneeToChest",
  "kind": "stretch",
  "pose": "kneeToChest",
  "name": {
    "zh": "抱膝拉伸",
    "en": "Knee-to-chest stretch",
    "ja": "ひざ抱えストレッチ"
  },
  "steps": {
    "zh": [
      "仰卧，双膝弯曲。",
      "双手抱住一侧膝盖，慢慢拉向胸口，感觉腰臀部牵拉。",
      "保持后换另一侧；舒适时可以双膝一起抱。"
    ],
    "en": [
      "Lie on your back with both knees bent.",
      "Hold one knee with both hands and slowly pull it towards your chest until you feel a stretch in the low back and buttock.",
      "Hold, then switch. If comfortable, hug both knees together."
    ],
    "ja": [
      "仰向けになり両ひざを立てます。",
      "片ひざを両手で抱え、胸の方へゆっくり引き寄せ、腰やお尻が伸びるのを感じます。",
      "キープしたら反対側も。楽にできれば両ひざを一緒に抱えます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},
  {
  "id": "pelvicTilt",
  "kind": "strength",
  "pose": "pelvicTilt",
  "name": {
    "zh": "骨盆后倾（腹部轻度激活）",
    "en": "Pelvic tilt (gentle core activation)",
    "ja": "骨盤後傾運動（お腹の軽いトレーニング）"
  },
  "steps": {
    "zh": [
      "仰卧，双膝弯曲，双脚放在地面。",
      "轻轻向后转动骨盆，让腰背逐渐贴近平面。",
      "放松回到原位；不加本页自定的保持秒数。"
    ],
    "en": [
      "Lie on your back with knees bent and feet on the floor.",
      "Gently tilt the pelvis backwards so the lower back approaches the surface.",
      "Relax and return; no hold time is invented here."
    ],
    "ja": [
      "仰向けでひざを曲げ、足を床に置きます。",
      "骨盤を軽く後ろへ傾け、腰を徐々に床に近づけます。",
      "力を抜いて戻します。このページ独自の保持秒数は設けません。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "birdDog",
  "kind": "strength",
  "pose": "birdDog",
  "name": {
    "zh": "鸟狗式（跪姿对侧伸展）",
    "en": "Bird dog",
    "ja": "バードドッグ"
  },
  "steps": {
    "zh": [
      "双手双膝撑地，背部保持平直。",
      "收紧腹部，先把右臂向前平举到与肩同高，稳住后再慢慢向后伸直左腿，与身体成一直线。",
      "保持住（AAOS 示例为 15 秒，做不到就缩短），躯干不要晃动、腰不要下塌。",
      "回到起始位，换对侧。"
    ],
    "en": [
      "Get on your hands and knees with a flat back.",
      "Tighten your stomach muscles and raise your right arm straight forward to shoulder height; once you feel balanced, slowly extend your left leg straight back, in line with your body.",
      "Hold the position (15 seconds in the AAOS example; shorten it if you cannot) without twisting or letting your low back sag.",
      "Return and switch sides."
    ],
    "ja": [
      "四つ這いになり背中をまっすぐに保ちます。",
      "おなかに力を入れ、まず右腕を肩の高さまで前にまっすぐ上げ、安定したら左脚をゆっくり後ろへまっすぐ伸ばし、体と一直線にします。",
      "体をねじらず、腰を反らさずにキープします（AAOSの例は15秒。難しければ短くします）。",
      "戻して反対側も行います。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},
  {
  "id": "sideBend",
  "kind": "stretch",
  "name": {
    "zh": "站姿侧弯（腰方肌拉伸）",
    "en": "Standing side bend (quadratus lumborum stretch)",
    "ja": "立位の体側ストレッチ（腰方形筋）"
  },
  "steps": {
    "zh": [
      "站直，双脚与髋同宽，手臂放在身体两侧。",
      "一手沿腿侧缓慢下滑，到另一侧轻微牵拉；回正再换侧。"
    ],
    "en": [
      "Stand upright with feet hip-width apart and arms by the sides.",
      "Slide one hand slowly down the side of the leg until a gentle stretch is felt on the other side; return and change sides."
    ],
    "ja": [
      "まっすぐ立ち、足を腰幅に開き、腕を体の横に下ろします。",
      "片手を脚の横に沿ってゆっくり下げ、反対側が軽く伸びたら戻して側を替えます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "bridge",
  "kind": "strength",
  "pose": "bridge",
  "name": {
    "zh": "臀桥",
    "en": "Glute bridge",
    "ja": "ヒップリフト（ブリッジ）"
  },
  "steps": {
    "zh": [
      "仰卧，双膝弯曲，双脚与髋同宽平放。",
      "收紧臀部，把臀部抬起，使肩、髋、膝成一直线。",
      "保持住（AAOS 示例为 15 秒，做不到就缩短），再慢慢放下。",
      "不要过度挺腰。"
    ],
    "en": [
      "Lie on your back, knees bent, feet flat and hip-width apart.",
      "Squeeze your buttocks and lift your hips until shoulders, hips and knees are in a line.",
      "Hold the position (15 seconds in the AAOS example; shorten it if you cannot), then lower slowly.",
      "Do not over-arch your low back."
    ],
    "ja": [
      "仰向けでひざを立て、足は腰幅にします。",
      "お尻を締めて持ち上げ、肩・腰・ひざを一直線にします。",
      "キープしてからゆっくり下ろします（AAOSの例は15秒。難しければ短くします）。",
      "腰を反らしすぎないように。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},

  {
  "id": "clamshell",
  "kind": "strength",
  "pose": "clamshell",
  "name": {
    "zh": "蚌式开合",
    "en": "Clamshell",
    "ja": "クラムシェル"
  },
  "steps": {
    "zh": [
      "侧卧，屈膝约 90 度，髋部和骨盆保持稳定。",
      "双脚保持接触，慢慢抬起上侧膝盖，不转动骨盆。",
      "缓慢放下并换侧。"
    ],
    "en": [
      "Lie on your side with knees bent about 90 degrees and the pelvis steady.",
      "Keep the feet together and slowly lift the top knee without rotating the pelvis.",
      "Lower slowly and change sides."
    ],
    "ja": [
      "横向きでひざを約90度曲げ、骨盤を安定させます。",
      "足を合わせたまま上のひざをゆっくり開き、骨盤を回さないようにします。",
      "ゆっくり下ろし、反対側に替えます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "sideLegRaise",
  "kind": "strength",
  "pose": "sideLegRaise",
  "name": {
    "zh": "侧卧抬腿（臀中肌）",
    "en": "Side-lying leg raise (gluteus medius)",
    "ja": "横向きの脚上げ（中殿筋）"
  },
  "steps": {
    "zh": [
      "侧卧，下侧腿弯曲，上侧腿伸直。",
      "保持骨盆不转动，脚趾向前，缓慢抬起上侧直腿。",
      "缓慢放下；幅度和保持时间按所引页面及个人评估。"
    ],
    "en": [
      "Lie on your side with the bottom leg bent and the top leg straight.",
      "Keep the pelvis steady and toes pointing forwards as you slowly lift the straight top leg.",
      "Lower slowly; use the cited resource and assessment for range and hold time."
    ],
    "ja": [
      "横向きで下の脚を曲げ、上の脚を伸ばします。",
      "骨盤を動かさずつま先を前へ向け、上の伸ばした脚をゆっくり上げます。",
      "ゆっくり下ろし、範囲と保持時間は引用資料と個別の評価に従います。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "figure4",
  "kind": "stretch",
  "pose": "figure4",
  "name": {
    "zh": "“4”字臀部拉伸（梨状肌）",
    "en": "Figure-4 buttock stretch (piriformis)",
    "ja": "4の字ストレッチ（梨状筋）"
  },
  "steps": {
    "zh": [
      "仰卧，双膝弯曲。",
      "把右脚踝放在左膝上，形成“4”字。",
      "双手抱住左大腿后侧，慢慢拉向胸口，感觉右侧臀部牵拉。",
      "换另一侧。"
    ],
    "en": [
      "Lie on your back with both knees bent.",
      "Cross your right ankle over your left knee to make a \"4\".",
      "Hold the back of your left thigh and slowly pull it towards your chest until you feel a stretch in the right buttock.",
      "Switch sides."
    ],
    "ja": [
      "仰向けで両ひざを立てます。",
      "右足首を左ひざの上にのせ「4」の字を作ります。",
      "両手で左太ももの裏を抱え、胸の方へゆっくり引き寄せ、右のお尻が伸びるのを感じます。",
      "反対側も行います。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},
  {
  "id": "hipFlexorStretch",
  "kind": "stretch",
  "pose": "hipFlexorStretch",
  "name": {
    "zh": "髋屈肌拉伸（半跪弓步）",
    "en": "Hip flexor stretch (half-kneeling)",
    "ja": "股関節屈筋のストレッチ（片ひざ立ち）"
  },
  "steps": {
    "zh": [
      "单膝跪地（膝下垫软垫），另一只脚在前踩地，成弓步。",
      "收紧臀部，骨盆微微后倾（尾骨向下卷）。",
      "身体保持直立，慢慢向前移重心，直到后侧大腿根前方有牵拉感。"
    ],
    "en": [
      "Kneel on one knee (on a cushion) with the other foot flat in front, like a lunge.",
      "Squeeze your buttock and tuck your tailbone under slightly.",
      "Keeping your trunk upright, shift your weight slowly forward until you feel a stretch at the front of the hip of the kneeling leg."
    ],
    "ja": [
      "片ひざを床につき（ひざの下にクッション）、もう一方の足は前に出して足裏をつけます。",
      "お尻を締め、尾骨を少し下に巻き込みます（骨盤を後傾）。",
      "上体をまっすぐ保ったまま重心をゆっくり前へ移し、後ろ脚の足の付け根の前が伸びるのを感じます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "tflStretch",
  "kind": "stretch",
  "pose": "tflStretch",
  "name": {
    "zh": "大腿外侧拉伸（交叉腿侧倾）",
    "en": "Outer hip stretch (crossed-leg side lean)",
    "ja": "太もも外側のストレッチ（脚を交差して横に倒す）"
  },
  "steps": {
    "zh": [
      "侧身站在墙边，要拉伸的那条腿靠近墙，把它在后方交叉到另一条腿后面。",
      "靠墙一侧的手扶墙，髋部慢慢向墙的方向推出。",
      "感觉后面那条腿的髋外侧有牵拉。"
    ],
    "en": [
      "Stand side-on to a wall with the leg to be stretched nearest the wall, and cross it behind the other leg.",
      "With the hand nearest the wall supporting you, slowly push your hip out towards the wall.",
      "Feel a stretch on the outside of the hip of the back leg."
    ],
    "ja": [
      "伸ばしたい脚が壁側になるように壁の横に立ち、その脚をもう一方の脚の後ろで交差させます。",
      "壁側の手を壁につき、腰をゆっくり壁の方へ押し出します。",
      "後ろの脚の股関節〜お尻の外側が伸びるのを感じます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},
  {
  "id": "quadStretch",
  "kind": "stretch",
  "pose": "quadStretch",
  "name": {
    "zh": "股四头肌拉伸（站姿）",
    "en": "Standing quadriceps stretch",
    "ja": "大腿四頭筋のストレッチ（立位）"
  },
  "steps": {
    "zh": [
      "一只手扶墙或椅背。",
      "另一只手握住同侧脚踝，把脚跟拉向臀部。",
      "两膝靠拢，骨盆不要前倾，感觉大腿前侧牵拉。"
    ],
    "en": [
      "Hold a wall or chair back with one hand.",
      "With the other hand, hold the ankle on the same side and bring the heel towards your buttock.",
      "Keep the knees together and do not arch your back; feel the stretch at the front of the thigh."
    ],
    "ja": [
      "片手で壁やいすの背につかまります。",
      "もう一方の手で同じ側の足首を持ち、かかとをお尻に近づけます。",
      "ひざをそろえ、腰を反らさずに太ももの前が伸びるのを感じます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "膝盖疼痛者可用毛巾套住脚踝帮助，或改为侧卧做。",
    "en": "If your knee hurts, loop a towel around the ankle to help, or do it lying on your side.",
    "ja": "ひざが痛い場合はタオルを足首にかけて行うか、横向きに寝て行います。"
  }
},
  {
  "id": "hamstringStretch",
  "kind": "stretch",
  "name": {
    "zh": "腘绳肌拉伸（仰卧毛巾）",
    "en": "Hamstring stretch with a towel",
    "ja": "ハムストリングのストレッチ（タオルを使って仰向けで）"
  },
  "steps": {
    "zh": [
      "仰卧，一条腿弯曲，另一条腿抬起。",
      "用毛巾环绕抬起腿的大腿后侧，轻轻帮助保持。",
      "把膝盖逐渐伸到舒适范围，感到轻微牵拉即可；不要从脚掌强拉。"
    ],
    "en": [
      "Lie on your back with one leg bent and the other raised.",
      "Loop a towel behind the raised thigh to support it gently.",
      "Gradually straighten the knee within comfort to a mild stretch; do not pull from the sole."
    ],
    "ja": [
      "仰向けで片脚を曲げ、もう一方を上げます。",
      "上げた脚の太ももの裏にタオルを回し、軽く支えます。",
      "ひざを無理なく伸ばして軽い伸びまでにし、足裏から強く引かないでください。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},
  {
  "id": "butterflyStretch",
  "kind": "stretch",
  "pose": "butterflyStretch",
  "name": {
    "zh": "蝴蝶式（大腿内侧拉伸）",
    "en": "Butterfly stretch (inner thigh)",
    "ja": "バタフライストレッチ（内もも）"
  },
  "steps": {
    "zh": [
      "坐在地上，两脚掌相对合拢，脚跟靠近身体。",
      "背部挺直，让膝盖自然向两侧下落。",
      "可用手肘轻压大腿内侧加深。"
    ],
    "en": [
      "Sit on the floor with the soles of your feet together and heels drawn in.",
      "Sit tall and let your knees drop out to the sides.",
      "Press gently on the inner thighs with your elbows for a little more stretch."
    ],
    "ja": [
      "床に座り、両足の裏を合わせてかかとを体に引き寄せます。",
      "背すじを伸ばし、ひざを自然に外へ下ろします。",
      "ひじで太ももの内側を軽く押すとより伸びます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},
  {
  "id": "adductorSqueeze",
  "kind": "strength",
  "name": {
    "zh": "夹枕头（内收肌力量）",
    "en": "Pillow squeeze (adductor strengthening)",
    "ja": "クッションはさみ（内転筋トレーニング）"
  },
  "steps": {
    "zh": [
      "坐在稳固椅子上，两膝之间放一个球。",
      "轻轻夹球，按专业建议安排保持、放松和重复。",
      "动作不应使症状加重或出现新的疼痛。"
    ],
    "en": [
      "Sit on a stable chair with a ball between the knees.",
      "Gently squeeze the ball, using professional advice for holds, relaxation and repetitions.",
      "The movement should not worsen symptoms or cause new pain."
    ],
    "ja": [
      "安定したいすに座り、両ひざの間にボールを置きます。",
      "ボールを軽く挟み、保持・休息・反復は専門家の助言に従います。",
      "症状の悪化や新たな痛みが出ないようにします。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},

  {
  "id": "straightLegRaise",
  "kind": "strength",
  "pose": "straightLegRaise",
  "name": {
    "zh": "直腿抬高（股四头肌）",
    "en": "Straight-leg raise (quadriceps)",
    "ja": "脚上げ運動（大腿四頭筋）"
  },
  "steps": {
    "zh": [
      "仰卧，一条腿弯曲踩地，另一条腿伸直。",
      "绷紧伸直腿的大腿前侧，把膝盖压直、脚尖勾起。",
      "把这条腿慢慢抬离地面约 15–25 厘米（AAOS 示例为 6–10 英寸），保持 5 秒。",
      "慢慢放下。"
    ],
    "en": [
      "Lie on your back with one knee bent and the other leg straight.",
      "Tighten the front of the straight thigh so the knee is fully straight, toes pulled up.",
      "Slowly raise that leg about 6 to 10 inches (15–25 cm) off the floor, as in the AAOS example, and hold 5 seconds.",
      "Lower slowly."
    ],
    "ja": [
      "仰向けになり、片ひざを立て、もう一方の脚はまっすぐ伸ばします。",
      "伸ばした脚の太ももの前に力を入れてひざを伸ばし、つま先を上に向けます。",
      "その脚を床から約15〜25cm（AAOSの例は6〜10インチ）ゆっくり上げて5秒キープ。",
      "ゆっくり下ろします。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "sitToStand",
  "kind": "strength",
  "pose": "sitToStand",
  "name": {
    "zh": "坐站练习",
    "en": "Sit-to-stand",
    "ja": "いすからの立ち座り"
  },
  "steps": {
    "zh": [
      "坐在稳固椅子的前部，双脚放平。",
      "身体稍向前倾，缓慢站起，再慢慢坐下。"
    ],
    "en": [
      "Sit towards the front of a stable chair with feet flat.",
      "Lean slightly forward, stand slowly and sit back down with control."
    ],
    "ja": [
      "安定したいすの前方に座り、足を床に置きます。",
      "軽く前傾してゆっくり立ち、動きを制御して座ります。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},

  {
  "id": "calfStretchStraight",
  "kind": "stretch",
  "pose": "calfStretchStraight",
  "name": {
    "zh": "小腿拉伸（直膝，腓肠肌）",
    "en": "Calf stretch, straight knee (gastrocnemius)",
    "ja": "ふくらはぎのストレッチ・ひざを伸ばして（腓腹筋）"
  },
  "steps": {
    "zh": [
      "面对墙站立，双手扶墙，一只脚在前、一只脚在后。",
      "后腿膝盖伸直，脚跟踩实地面，脚尖按 AAOS 示例略朝内。",
      "身体慢慢前倾，直到后腿小腿有牵拉感。"
    ],
    "en": [
      "Stand facing a wall with your hands on it, one foot forward and one back.",
      "Keep the back knee straight, heel down and toes pointing slightly inward as in the AAOS example.",
      "Lean in slowly until you feel a stretch in the back calf."
    ],
    "ja": [
      "壁に向かって立ち、両手を壁につけ、片足を前、片足を後ろに置きます。",
      "後ろ脚のひざを伸ばし、かかとを床につけ、つま先はAAOSの例のように少し内側に向けます。",
      "ゆっくり体を前に傾け、後ろ脚のふくらはぎが伸びるのを感じます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "跟腱靠近脚跟骨的附着点处疼痛者：向下压脚跟、增加脚踝上翘的拉伸可能加重该处不适，请先让康复治疗师或医生调整；拉伸时该处疼痛加重就停止。",
    "en": "If the pain is where the Achilles tendon attaches to the heel bone: stretches that press the heel down and increase ankle upward bend may aggravate it, so ask a physiotherapist or doctor to adjust them first; stop if the stretch makes that spot hurt more.",
    "ja": "アキレス腱がかかとの骨につく部分が痛む場合：かかとを床に押しつけて足首をより反らせるストレッチは悪化させることがあるため、先に理学療法士や医師に調整してもらってください。その部分の痛みが強まるなら中止します。"
  }
},
  {
  "id": "calfStretchBent",
  "kind": "stretch",
  "pose": "calfStretchBent",
  "name": {
    "zh": "小腿拉伸（屈膝，比目鱼肌）",
    "en": "Calf stretch, bent knee (soleus)",
    "ja": "ふくらはぎのストレッチ・ひざを曲げて（ヒラメ筋）"
  },
  "steps": {
    "zh": [
      "与直膝小腿拉伸姿势相同。",
      "把后腿膝盖弯曲，脚跟仍然踩地。",
      "身体下沉，感觉小腿下段、靠近跟腱处有牵拉感。"
    ],
    "en": [
      "Same position as the straight-knee calf stretch.",
      "Now bend the back knee while keeping the heel on the floor.",
      "Sink down until you feel the stretch low in the calf, near the Achilles tendon."
    ],
    "ja": [
      "ひざを伸ばしたストレッチと同じ姿勢をとります。",
      "後ろ脚のひざを曲げ、かかとは床につけたままにします。",
      "腰を落とし、ふくらはぎの下部〜アキレス腱付近が伸びるのを感じます。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "跟腱靠近脚跟骨的附着点处疼痛者：向下压脚跟、增加脚踝上翘的拉伸可能加重该处不适，请先让康复治疗师或医生调整；拉伸时该处疼痛加重就停止。",
    "en": "If the pain is where the Achilles tendon attaches to the heel bone: stretches that press the heel down and increase ankle upward bend may aggravate it, so ask a physiotherapist or doctor to adjust them first; stop if the stretch makes that spot hurt more.",
    "ja": "アキレス腱がかかとの骨につく部分が痛む場合：かかとを床に押しつけて足首をより反らせるストレッチは悪化させることがあるため、先に理学療法士や医師に調整してもらってください。その部分の痛みが強まるなら中止します。"
  }
},
  {
  "id": "heelRaise",
  "kind": "strength",
  "pose": "heelRaise",
  "name": {
    "zh": "提踵（小腿力量）",
    "en": "Heel raise (calf strengthening)",
    "ja": "かかと上げ（ふくらはぎの筋トレ）"
  },
  "steps": {
    "zh": [
      "站在平地，扶稳椅背或墙面。",
      "缓慢抬起脚跟，再缓慢放下。",
      "单脚和台阶版本应先经评估。台阶下放只适用于非止点型跟腱病；止点痛不要把脚跟降到台阶以下。"
    ],
    "en": [
      "Stand on level ground holding a chair back or wall for support.",
      "Slowly raise the heels, then lower them slowly.",
      "Get assessed before single-leg or step variants. Heel drops below a step are only for noninsertional Achilles tendinopathy; do not use them for insertional pain."
    ],
    "ja": [
      "平らな床でいすの背や壁につかまります。",
      "かかとをゆっくり上げ、ゆっくり下ろします。",
      "片脚や段差を使う方法は先に評価を受けてください。段差より下へ下ろす方法は非付着部のアキレス腱症に限り、付着部の痛みでは行わないでください。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。一项慢性跟腱病研究采用了 12 周的离心训练，这不是所有小腿或跟腱问题的统一方案；请按医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. A study of chronic Achilles tendinopathy used 12 weeks of eccentric training; that is not a universal plan for all calf or Achilles problems. Use individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。慢性のアキレス腱症の研究では遠心性運動を12週間行いましたが、すべてのふくらはぎやアキレス腱の問題に共通の計画ではありません。医師・理学療法士の個別の助言に従って運動量を決めてください。"
  },
  "caution": {
    "zh": "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
    "en": "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
    "ja": "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。"
  }
},
  {
  "id": "plantarStretch",
  "kind": "stretch",
  "pose": "plantarStretch",
  "name": {
    "zh": "足底筋膜拉伸",
    "en": "Plantar fascia stretch",
    "ja": "足底腱膜のストレッチ"
  },
  "steps": {
    "zh": [
      "坐下，将需要拉伸的脚放在另一侧膝盖上。",
      "轻轻将脚趾向小腿方向带回，感到足弓有牵拉即可，不强拉。",
      "按所引页面选择保持和重复，之后放松。"
    ],
    "en": [
      "Sit and place the foot to be stretched over the opposite knee.",
      "Gently draw the toes towards the shin until a stretch is felt in the arch; do not force it.",
      "Use the cited page for holds and repetitions, then relax."
    ],
    "ja": [
      "座って伸ばす足を反対側のひざに載せます。",
      "足の指をすねの方へ軽く戻し、足のアーチが伸びる感じまでにします。無理に引かないでください。",
      "保持と反復は引用資料に従い、その後力を抜きます。"
    ]
  },
  "dose": {
    "zh": "AAOS 拉伸示例：每脚保持 10 秒、重复 20 次，可在晨起下地前进行；是否适合及频率按个人评估。",
    "en": "AAOS stretch example: hold 10 seconds and repeat 20 times per foot, before first steps in the morning. Individual assessment determines suitability and frequency.",
    "ja": "AAOSの例は片足10秒を20回で、朝の最初の歩行前に行います。適応と頻度は個別の評価で決めてください。"
  },
  "caution": {
    "zh": "糖尿病患者出现足痛时应先就医；本页不能评估足部感觉或皮肤状况。",
    "en": "Seek medical advice for foot pain with diabetes; this page cannot assess foot sensation or skin condition.",
    "ja": "糖尿病があり足が痛む場合は先に受診してください。このページでは足の感覚や皮膚を評価できません。"
  }
},
  {
  "id": "toeRaise",
  "kind": "strength",
  "name": {
    "zh": "勾脚尖（胫骨前肌）",
    "en": "Toe raise (tibialis anterior)",
    "ja": "つま先上げ（前脛骨筋）"
  },
  "steps": {
    "zh": [
      "站在稳固支撑旁并扶稳。",
      "轻轻把重量转向脚跟，让脚趾和前脚掌抬离地面。",
      "缓慢回到双脚平放的位置。"
    ],
    "en": [
      "Stand beside and hold a stable support.",
      "Gently rock back onto the heels, lifting the toes and forefeet from the floor.",
      "Slowly return to both feet flat."
    ],
    "ja": [
      "安定した支えのそばに立ち、つかまります。",
      "軽くかかと側へ体重を移し、つま先と前足部を床から上げます。",
      "ゆっくり両足を床に戻します。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "bandEversion",
  "kind": "strength",
  "pose": "bandEversion",
  "name": {
    "zh": "足外翻力量（弹力带）",
    "en": "Ankle eversion with a band",
    "ja": "足首の外返しトレーニング（チューブ）"
  },
  "steps": {
    "zh": [
      "坐稳，把弹力带绕在双脚前部。",
      "脚跟保持稳定，受影响的脚缓慢向上、向外转动。",
      "缓慢回到原位。"
    ],
    "en": [
      "Sit securely with a resistance band around the forefeet.",
      "Keep the heel stable and slowly turn the affected foot upwards and outwards.",
      "Return slowly."
    ],
    "ja": [
      "安定して座り、両足の前部にバンドを巻きます。",
      "かかとを安定させ、患側の足をゆっくり上・外側へ動かします。",
      "ゆっくり戻します。"
    ]
  },
  "dose": {
    "zh": "本页不提供统一次数、组数或频率。请按所引动作页面及医生或物理治疗师的个别建议确定训练量。",
    "en": "No universal repetitions, sets or frequency are provided here. Use the cited exercise resource and individual advice from your doctor or physiotherapist.",
    "ja": "一律の回数・セット数・頻度は示していません。引用した運動資料と医師・理学療法士の個別の助言に従って運動量を決めてください。"
  }
},
  {
  "id": "singleLegBalance",
  "kind": "strength",
  "pose": "singleLegBalance",
  "name": {
    "zh": "单脚站立平衡",
    "en": "Single-leg balance",
    "ja": "片足立ちバランス"
  },
  "steps": {
    "zh": [
      "在平坦地面、稳固支撑旁练习，睁眼并扶稳。",
      "能舒适负重时抬起一只脚，保持平衡；需要时立即扶回或放下脚。",
      "本页不提供闭眼或软垫进阶；安排需结合专业评估。"
    ],
    "en": [
      "Practice on level ground beside a stable support, eyes open and holding on.",
      "If weight-bearing is comfortable, lift one foot and balance, replacing the hand or foot immediately when needed.",
      "No closed-eye or unstable-surface progression is provided here; use professional assessment."
    ],
    "ja": [
      "平らな床で安定した支えのそばに立ち、目を開けてつかまります。",
      "無理なく荷重できる場合に片足を上げ、必要ならすぐ手で支えるか足を下ろします。",
      "閉眼や不安定な面への進行は案内しません。専門家の評価に従ってください。"
    ]
  },
  "dose": {
    "zh": "来源示例为单脚保持 30 秒、重复 3 次；适用性和练习频率需个别确定。",
    "en": "The source example holds one-leg balance for 30 seconds, repeated 3 times. Determine suitability and frequency individually.",
    "ja": "出典の例は片脚立ち30秒を3回です。適応と頻度は個別に決めます。"
  },
  "caution": {
    "zh": "膝打软腿、急性肿痛或不能负重时先评估。有跌倒风险者需有人保护，不要独自尝试。",
    "en": "Get assessed first for knee giving way, acute swelling or pain, or inability to bear weight. Anyone at risk of falls needs assistance; do not try alone.",
    "ja": "膝くずれ、急な腫れや痛み、荷重できない場合は先に評価を。転倒リスクがある人は介助を受け、一人で試さないでください。"
  }
},
];

export const EXERCISE_MAP = Object.fromEntries([...EXERCISES, ...RETIRED_EXERCISES].map(e => [e.id, e]));
