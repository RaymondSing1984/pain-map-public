// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { Citation } from './types';

export const RED_FLAG_EVIDENCE: Record<string, Citation[]> = {
  "chestPain": [
    {
      "support": "direct",
      "source": "nhs-chest",
      "locator": "Immediate action required: Call 999 if",
      "quote": "you get sudden pain or discomfort in your chest that does not go away"
    },
    {
      "support": "direct",
      "source": "nhs-chest",
      "locator": "Immediate action required: Call 999 if",
      "quote": "you get pain that spreads to your left or right arm, or your neck, jaw, stomach or back"
    },
    {
      "support": "direct",
      "source": "nhs-chest",
      "locator": "Immediate action required: Call 999 if",
      "quote": "you have chest pain and you feel sweaty, sick, light headed or short of breath"
    },
    {
      "support": "direct",
      "source": "medlineplus-heart-attack",
      "locator": "Symptoms",
      "quote": "Some people (including older adults, people with diabetes, and women) may have little or no chest pain when they have a heart attack."
    },
    {
      "support": "direct",
      "source": "medlineplus-heart-attack",
      "locator": "Symptoms",
      "quote": "Or, they may have atypical symptoms such as shortness of breath, fatigue, and weakness."
    },
    {
      "support": "direct",
      "source": "medlineplus-heart-attack",
      "locator": "Symptoms",
      "quote": "The pain can be severe or mild."
    },
    {
      "support": "direct",
      "source": "medlineplus-heart-attack",
      "locator": "Symptoms",
      "quote": "Symptoms may also go away and come back."
    }
  ],
  "strokeSigns": [
    {
      "support": "direct",
      "source": "nhs-stroke",
      "locator": "Check for signs of a stroke",
      "quote": "one side of your face may droop (fall) and it might be hard to smile"
    },
    {
      "support": "direct",
      "source": "nhs-stroke",
      "locator": "Other symptoms of a stroke",
      "quote": "weakness or numbness down 1 side of your body"
    },
    {
      "support": "direct",
      "source": "nhs-stroke",
      "locator": "Other symptoms of a stroke",
      "quote": "blurred vision or loss of sight in 1 or both eyes"
    },
    {
      "support": "partial",
      "source": "nhs-stroke",
      "locator": "Other symptoms of a stroke",
      "quote": "feeling dizzy or falling over",
      "note": {
        "zh": "NHS 列出头晕或跌倒；“看东西重影”未在此页列出。",
        "en": "NHS lists feeling dizzy or falling over; double vision is not listed on this page.",
        "ja": "NHSはめまいや転倒を挙げています。物が二重に見えることはこのページにありません。"
      }
    }
  ],
  "thunderclap": [
    {
      "support": "direct",
      "source": "nhs-sah",
      "locator": "Immediate action required: Call 999 if",
      "quote": "gets a sudden headache that is extremely painful and does not go away"
    },
    {
      "support": "partial",
      "source": "nice-cg150",
      "locator": "Recommendation 1.1.1 (Assessment)",
      "anchor": "cg150-1_1_1",
      "quote": "headache reaching maximum intensity within 5 minutes",
      "note": {
        "zh": "NICE 用“5 分钟内达到最痛”描述需要立即评估的头痛；“不要等满 5 分钟才求助”是本项目的补充提示。",
        "en": "NICE uses \"reaching maximum intensity within 5 minutes\" to describe a headache needing immediate assessment; \"do not wait 5 minutes before seeking help\" is this project’s added advice.",
        "ja": "NICE は「5 分以内に最も強くなる」頭痛をすぐに評価が必要なものとして挙げています。「5 分たつまで待たない」は本プロジェクトが加えた注意です。"
      }
    }
  ],
  "feverStiffNeck": [
    {
      "support": "direct",
      "source": "nhs-meningitis",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "has a stiff neck and cannot look at bright lights"
    },
    {
      "support": "direct",
      "source": "nhs-meningitis",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "has a rash that does not fade when you press it"
    },
    {
      "support": "partial",
      "source": "nhs-meningitis",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "has a very high or very low temperature, feels hot or cold to the touch, or is shivery",
      "note": {
        "zh": "NHS 把发热（或体温过低）、颈部僵硬、不褪色皮疹分别列为急救指征；本条把“头痛或颈痛伴发热和颈部僵硬”合并为一条。",
        "en": "NHS lists fever (or a very low temperature), a stiff neck and a non-fading rash as separate emergency signs; this item combines headache or neck pain with fever and a stiff neck.",
        "ja": "NHSは発熱（または低体温）、首のこわばり、消えない発疹を別々の救急サインとして挙げています。この項目は頭痛・首の痛みに発熱と首のこわばりを組み合わせています。"
      }
    }
  ],
  "caudaEquina": [
    {
      "support": "direct",
      "source": "nhs-back",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "a loss of feeling around your genitals or anus"
    },
    {
      "support": "direct",
      "source": "nhs-back",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "changes in your bladder or bowels, such as difficulty peeing, or peeing or pooing yourself"
    },
    {
      "support": "direct",
      "source": "nhs-back",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "pain, tingling, weakness or numbness in both legs"
    },
    {
      "support": "direct",
      "source": "nhs-back",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "not being able to get or keep an erection, or not being able to orgasm"
    }
  ],
  "rapidWeakness": [
    {
      "support": "partial",
      "source": "nice-ng234",
      "locator": "Recommendation 1.3.2",
      "anchor": "ng234-1_3_2",
      "quote": "Treat this as an oncological emergency.",
      "note": {
        "zh": "NICE 要求已知或曾患癌症者出现脊髓压迫症状（肢体无力、行走困难等）时立即联系 MSCC 协调员，按肿瘤急症处理，支持括号中的“尤其有癌症病史”。",
        "en": "NICE says that in someone with past or current cancer, symptoms of cord compression (such as limb weakness or difficulty walking) need immediate contact with the MSCC coordinator as an oncological emergency — supporting \"especially with a history of cancer\".",
        "ja": "NICEは、がんの既往・治療中の人に脊髄圧迫の症状（手足の脱力、歩行困難など）があれば腫瘍救急として直ちに連絡するよう求めており、「特にがんの既往がある場合」を支持します。"
      }
    }
  ],
  "majorTrauma": [
    {
      "support": "partial",
      "source": "nhs-back",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "it started after a serious accident, such as a car accident",
      "note": {
        "zh": "NHS 腰痛页把严重事故后的疼痛列为急救指征；高处坠落、挤压伤是本项目的举例。",
        "en": "The NHS back pain page lists pain after a serious accident as an emergency; falls from height and crush injuries are this project’s examples.",
        "ja": "NHSの腰痛のページは重大な事故後の痛みを救急としています。高所からの転落や挟まれ事故は本プロジェクトの例示です。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-broken-wrist",
      "locator": "Immediate action required: Go to A&E or call 999 if",
      "quote": "your arm or wrist has changed colour, shape or is at an odd angle"
    },
    {
      "support": "partial",
      "source": "nhs-broken-ankle",
      "locator": "Immediate action required: Go to A&E if",
      "quote": "your ankle is at an odd angle",
      "note": {
        "zh": "NHS 分部位（手臂/手腕、踝）列出畸形需急诊；“完全不能活动”为本项目概括。",
        "en": "NHS lists deformity as an A&E reason for each body part (arm/wrist, ankle); \"unable to move it at all\" is this project’s summary.",
        "ja": "NHSは部位ごと（腕・手首、足首）に変形を救急受診の理由として挙げています。「まったく動かせない」は本プロジェクトのまとめです。"
      }
    }
  ],
  "pe": [
    {
      "support": "direct",
      "source": "nhs-pe",
      "locator": "Symptoms of a pulmonary embolism",
      "quote": "difficulty breathing that comes on suddenly"
    },
    {
      "support": "direct",
      "source": "nhs-pe",
      "locator": "Symptoms of a pulmonary embolism",
      "quote": "chest pain that's worse when you breathe in"
    },
    {
      "support": "direct",
      "source": "nhs-pe",
      "locator": "Symptoms of a pulmonary embolism",
      "quote": "You may also have pain and swelling in your leg (usually the calf) or arm."
    },
    {
      "support": "partial",
      "source": "nhs-pe",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if",
      "quote": "you're coughing up blood",
      "note": {
        "zh": "NHS 把单纯咳血列为“紧急就诊/111”，严重呼吸困难或胸痛才是 999；本条将其一并列为急救。",
        "en": "NHS puts coughing up blood alone under urgent GP/111 and severe breathlessness or chest pain under 999; this item treats all of them as an emergency.",
        "ja": "NHSは喀血だけなら緊急受診・111、強い息苦しさや胸痛は999としています。この項目はすべて救急としています。"
      }
    }
  ],
  "acuteAbdomen": [
    {
      "support": "direct",
      "source": "nhs-stomach",
      "locator": "Immediate action required: Call 999 or go to A&E now if:",
      "quote": "it started suddenly and is severe"
    },
    {
      "support": "direct",
      "source": "nhs-stomach",
      "locator": "Immediate action required: Call 999 or go to A&E now if:",
      "quote": "you're vomiting blood or your vomit looks green or like ground coffee"
    },
    {
      "support": "direct",
      "source": "nhs-stomach",
      "locator": "Immediate action required: Call 999 or go to A&E now if:",
      "quote": "there is a lot of blood coming from your bottom or your poo is black and sticky"
    },
    {
      "support": "partial",
      "source": "nhs-stomach",
      "locator": "Immediate action required: Call 999 or go to A&E now if:",
      "quote": "you cannot poo or fart",
      "note": {
        "zh": "NHS 原文为“you cannot poo or fart at all”；“硬如板状、腹胀、晕厥”为急腹症严重临床特征，本项目一并列为急救。",
        "en": "NHS lists 'you cannot poo or fart at all'; a rigid belly and fainting are severe acute abdomen signs that this item treats as an emergency.",
        "ja": "NHSは「便やおならが全く出ない」と挙げています。板状硬・腹部膨満・失神は重篤な急性腹症徴候であり、本項目で救急としています。"
      }
    }
  ],
  "rhabdo": [
    {
      "support": "direct",
      "source": "medlineplus-rhabdo",
      "locator": "Symptoms",
      "quote": "Dark, red, or cola-colored urine"
    },
    {
      "support": "direct",
      "source": "medlineplus-rhabdo",
      "locator": "Symptoms",
      "quote": "Decreased urine output"
    },
    {
      "support": "partial",
      "source": "medlineplus-rhabdo",
      "locator": "Causes",
      "quote": "Severe exertion, such as marathon running or calisthenics",
      "note": {
        "zh": "MedlinePlus 列出剧烈运动、挤压伤、极端体温等原因，只写“出现症状时联系医生”。本项目按急救级别处理，比来源更严：同页说明治疗需要静脉补液，有的人需要透析，这些都要在医院进行。“尿色正常不能排除”也是本项目的保守表述。",
        "en": "MedlinePlus lists severe exertion, crush injuries and extremes of body temperature as causes and only says to contact a provider with symptoms. This project treats it as an emergency, which is stricter than the source: the same page says treatment needs fluids through a vein and some people need dialysis, both done in hospital. \"Normal-coloured urine does not rule it out\" is also this project’s cautious wording.",
        "ja": "MedlinePlus は激しい運動、挟まれ外傷、極端な体温などを原因に挙げ、「症状があれば医療者に連絡」とだけ述べています。本プロジェクトは出典より厳しく救急として扱っています。同じページに、治療には点滴が必要で透析が必要な人もいるとあり、いずれも病院で行うためです。「尿の色が正常でも否定できない」も本プロジェクトの慎重な表現です。"
      }
    },
    {
      "support": "direct",
      "source": "medlineplus-rhabdo",
      "locator": "Treatment",
      "quote": "You may need to get fluids through a vein (IV). Some people may need kidney dialysis."
    }
  ],
  "softTissueInfection": [
    {
      "support": "direct",
      "source": "nhs-nf",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "you have a cut or wound, or red or swollen area of skin, that is much more painful than you would expect"
    },
    {
      "support": "direct",
      "source": "nhs-nf",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "you have black, purple or grey blotches or blisters near a cut or wound, or a red or swollen area of skin"
    },
    {
      "support": "partial",
      "source": "nhs-nf",
      "locator": "Symptoms of necrotising fasciitis",
      "quote": "Symptoms of necrotising fasciitis can develop quickly within hours or over a few days.",
      "note": {
        "zh": "NHS 说明症状可在数小时到数天内发展；“数小时内明显扩大”是本项目的具体化。",
        "en": "NHS says symptoms can develop within hours or over a few days; \"clearly bigger within hours\" is this project’s specific wording.",
        "ja": "NHSは症状が数時間〜数日で進むとしています。「数時間で明らかに広がる」は本プロジェクトの具体化です。"
      }
    }
  ],
  "hotJoint": [
    {
      "support": "direct",
      "source": "nhs-septic",
      "locator": "Symptoms of septic arthritis",
      "quote": "hot, swollen or red skin over the affected joint"
    },
    {
      "support": "direct",
      "source": "nhs-septic",
      "locator": "Symptoms of septic arthritis",
      "quote": "not being able to move or put weight on the affected joint"
    },
    {
      "support": "partial",
      "source": "nhs-septic",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if",
      "quote": "you have pain in a joint and feel generally unwell and have a high temperature, or feel hot, cold or shivery",
      "note": {
        "zh": "NHS 建议紧急就诊（当天/111）；“发热或人工关节时去急诊”是本项目追加的更高级别。此页把人工关节列为危险因素，但没有把它列为去急诊的指征。",
        "en": "NHS advises an urgent GP appointment or 111; \"go to the emergency department with fever or an artificial joint\" is this project’s stricter step. The page lists an artificial joint as a risk factor, not as a reason to go to A&E.",
        "ja": "NHSは緊急受診または111を勧めています。「発熱や人工関節なら救急外来」は本プロジェクトのより厳しい段階です。このページは人工関節を危険因子として挙げていますが、救急受診の基準にはしていません。"
      }
    }
  ],
  "systemic": [
    {
      "support": "partial",
      "source": "nhs-back",
      "locator": "Non-urgent advice: See a GP if",
      "quote": "you've lost weight without trying to",
      "note": {
        "zh": "NHS 腰痛页把体重下降列为“看全科医生”，把发热寒战列为紧急就诊。",
        "en": "The NHS back pain page lists weight loss under \"see a GP\" and feeling hot, cold or shivery under urgent care.",
        "ja": "NHSの腰痛のページは体重減少を「GP受診」、発熱・寒気を緊急受診としています。"
      }
    }
  ],
  "cancerHistory": [
    {
      "support": "partial",
      "source": "nice-ng234",
      "locator": "Recommendation 1.3.1, Box 1",
      "anchor": "ng234-1_3_1",
      "quote": "past or current diagnosis of cancer",
      "note": {
        "zh": "NICE 针对的是背部/颈部疼痛提示脊柱转移；本条的“任何部位的新发持续疼痛”比它更宽。",
        "en": "NICE is about back or neck pain suggesting spinal metastases; \"new pain anywhere that does not go away\" here is broader.",
        "ja": "NICEは脊椎転移を示す背中・首の痛みが対象で、この項目の「どこかの続く新しい痛み」はそれより広い表現です。"
      }
    }
  ],
  "spinalMets": [
    {
      "support": "direct",
      "source": "nice-ng234",
      "locator": "Recommendation 1.3.1, Box 1",
      "anchor": "ng234-1_3_1",
      "quote": "night-time back pain disturbing sleep"
    },
    {
      "support": "direct",
      "source": "nice-ng234",
      "locator": "Recommendation 1.3.1, Box 1",
      "anchor": "ng234-1_3_1",
      "quote": "severe unremitting back pain"
    },
    {
      "support": "partial",
      "source": "nice-ng234",
      "locator": "Recommendation 1.3.3",
      "anchor": "ng234-1_3_3",
      "quote": "Seek advice through the MSCC coordinator (within 24 hours)",
      "note": {
        "zh": "NICE 要求 24 小时内经专科协调员咨询；有脊髓压迫症状（行走困难、肢体无力麻木、膀胱直肠问题）时立即联系（建议 1.3.2）。本条的“当天/立即去急诊”与此对应。",
        "en": "NICE asks for advice through the MSCC coordinator within 24 hours, and immediate contact with cord compression symptoms (walking difficulty, limb weakness or numbness, bladder or bowel problems; recommendation 1.3.2). \"Same day / emergency department now\" here corresponds to this.",
        "ja": "NICEは24時間以内に専門窓口へ相談し、脊髄圧迫の症状（歩行困難、手足の脱力やしびれ、排尿排便の問題）があれば直ちに連絡するよう求めています（推奨1.3.2）。この項目の「当日／すぐ救急」はこれに対応します。"
      }
    }
  ],
  "nightPain": [
    {
      "support": "partial",
      "source": "nice-ng234",
      "locator": "Recommendation 1.3.1, Box 1 (pain characteristics)",
      "anchor": "ng234-1_3_1",
      "quote": "night-time back pain disturbing sleep",
      "note": {
        "zh": "NICE 把影响睡眠的夜间背痛、进行性背痛和持续剧烈背痛列为应考虑脊柱转移或脊髓压迫的因素；本条不限于背部，“尽快就医”的级别是本项目确定的。",
        "en": "NICE lists night-time back pain disturbing sleep, progressive back pain and severe unremitting back pain as factors that should raise the possibility of spinal metastases or cord compression; this item is not limited to the back, and its \"see a doctor soon\" level is this project’s choice.",
        "ja": "NICE は睡眠を妨げる夜間の背部痛、進行する背部痛、持続する激しい背部痛を脊椎転移や脊髄圧迫を考えるべき因子に挙げています。この項目は背中に限らず、「早めに受診」の区分は本プロジェクトが決めたものです。"
      }
    },
    {
      "support": "partial",
      "source": "nice-ng234",
      "locator": "Recommendation 1.3.1, Box 1 (pain characteristics)",
      "anchor": "ng234-1_3_1",
      "quote": "progressive back pain",
      "note": {
        "zh": "同一列表：进行性加重的背痛。",
        "en": "Same list: progressive back pain.",
        "ja": "同じリスト：進行する背部痛。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-back",
      "locator": "Non-urgent advice: See a GP if",
      "quote": "it does not improve after resting or is worse at night",
      "note": {
        "zh": "NHS 把休息不缓解或夜间加重列为“看全科医生”（非紧急）。",
        "en": "NHS lists pain not easing with rest or worse at night as a reason to see a GP (non-urgent).",
        "ja": "NHS は安静で改善しない・夜に悪化する痛みを、かかりつけ医の受診（緊急ではない）の理由に挙げています。"
      }
    }
  ],
  "neuroDeficit": [
    {
      "support": "partial",
      "source": "nhs-cervical-spondylosis",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if you have",
      "quote": "heaviness or weakness in your arms or legs",
      "note": {
        "zh": "NHS 在颈椎病页面把四肢沉重无力列为需紧急约诊或联系 111；“数周内逐渐加重的麻木、刺痛”是本项目的概括。",
        "en": "On its cervical spondylosis page NHS lists heaviness or weakness in the arms or legs as a reason for an urgent GP appointment or 111; \"numbness or tingling worsening over weeks\" is this project’s summary.",
        "ja": "NHS は頸椎症のページで手足の重さ・脱力を至急の受診または111への連絡の理由に挙げています。「数週間で悪化するしびれ」は本プロジェクトによる要約です。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-cervical-spondylosis",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if you have",
      "quote": "pins and needles in an arm, as well as pain in your neck or arm",
      "note": {
        "zh": "NHS 针对伴颈痛或手臂痛的手臂刺痛；未写“逐渐加重”。",
        "en": "NHS refers to pins and needles in an arm with neck or arm pain; it does not mention gradual worsening.",
        "ja": "NHS は首や腕の痛みを伴う腕のしびれについて述べており、「徐々に悪化」には触れていません。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-cervical-spondylosis",
      "locator": "Immediate action required: Call 999 if you have any of these",
      "quote": "sudden lack of co-ordination – for example, with tasks like buttoning a shirt",
      "note": {
        "zh": "NHS 把突然出现的手部协调障碍、新出现的行走问题列为需呼叫 999；本条针对数周内逐渐加重的情况，定为“尽快就医”，突然发生时应按急救处理。",
        "en": "NHS lists sudden loss of co-ordination and new problems walking as reasons to call 999; this item covers gradual worsening over weeks and is set to \"see a doctor soon\" — if it comes on suddenly, treat it as an emergency.",
        "ja": "NHS は突然の協調運動障害や新たな歩行の問題を999の理由に挙げています。この項目は数週間かけて悪化する場合で「早めに受診」としており、突然起きた場合は救急として扱ってください。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-cervical-spondylosis",
      "locator": "Immediate action required: Call 999 if you have any of these",
      "quote": "new problems walking",
      "note": {
        "zh": "同上：NHS 列为呼叫 999 的情形。",
        "en": "As above: NHS lists this as a reason to call 999.",
        "ja": "同上：NHS は999の理由に挙げています。"
      }
    }
  ],
  "immune": [
    {
      "support": "partial",
      "source": "nhs-osteomyelitis",
      "locator": "Causes of osteomyelitis",
      "quote": "a weakened immune system (for example, because of chemotherapy, or you have a condition such as HIV)",
      "note": {
        "zh": "NHS 把免疫力低下列为骨髓炎（骨感染）的风险因素；“注射毒品”未在此页列出，“出现新疼痛即尽快就医”是本项目据此确定的。",
        "en": "NHS lists a weakened immune system as a risk factor for osteomyelitis (bone infection); injecting drugs is not listed on this page, and \"see a doctor soon with new pain\" is this project’s rule based on it.",
        "ja": "NHS は免疫力の低下を骨髄炎（骨の感染）の危険因子に挙げています。薬物の注射はこのページになく、「新しい痛みで早めに受診」は本プロジェクトが決めたものです。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-osteoporosis",
      "locator": "Check if you're at risk of osteoporosis",
      "quote": "taking steroid tablets",
      "note": {
        "zh": "NHS 把口服激素列为骨质疏松的风险因素；“长期”是本项目的表述。",
        "en": "NHS lists taking steroid tablets as a risk factor for osteoporosis; \"long-term\" is this project's wording.",
        "ja": "NHS はステロイドの内服を骨粗しょう症の危険因子に挙げています。「長期」は本プロジェクトの表現です。"
      }
    }
  ],
  "headInjury": [
    {
      "support": "direct",
      "source": "nice-ng232",
      "locator": "Recommendation 1.2.4",
      "anchor": "ng232-1_2_4",
      "quote": "any loss of consciousness because of the injury"
    },
    {
      "support": "direct",
      "source": "nice-ng232",
      "locator": "Recommendation 1.2.4",
      "anchor": "ng232-1_2_4",
      "quote": "a persistent headache since the injury"
    },
    {
      "support": "direct",
      "source": "nice-ng232",
      "locator": "Recommendation 1.2.4",
      "anchor": "ng232-1_2_4",
      "quote": "use clinical judgement about the cause of vomiting in children 12 years or under and the need for referral"
    },
    {
      "support": "direct",
      "source": "nice-ng232",
      "locator": "Recommendation 1.2.4",
      "anchor": "ng232-1_2_4",
      "quote": "any seizure since the injury"
    }
  ],
  "headInjuryBloodThinner": [
    {
      "support": "direct",
      "source": "nice-ng232",
      "locator": "Recommendation 1.2.4",
      "anchor": "ng232-1_2_4",
      "quote": "current anticoagulant or antiplatelet (except aspirin monotherapy) treatment"
    },
    {
      "support": "partial",
      "source": "nhs-head-injury",
      "locator": "Urgent advice: Get help from NHS 111 if",
      "quote": "have a condition that thins your blood or take medicine that thins your blood",
      "note": {
        "zh": "NHS 患者页把服用抗凝药列为“联系 111”；本条按 NICE 1.2.4（社区应转诊急诊）列为急救级别；是否做 CT 由医生决定。",
        "en": "The NHS patient page puts blood thinners under \"get help from 111\"; this item follows NICE 1.2.4 (community services should refer to the emergency department). The clinician decides whether a CT is needed.",
        "ja": "NHSの患者向けページは抗凝固薬の服用を「111に相談」としています。この項目はNICE 1.2.4（地域の医療者は救急へ紹介）に従い救急としています。CTの判断は医師が行います。"
      }
    }
  ],
  "acuteGlaucoma": [
    {
      "support": "direct",
      "source": "nhs-glaucoma",
      "locator": "Symptoms of glaucoma",
      "quote": "seeing rainbow-coloured circles around bright lights"
    },
    {
      "support": "direct",
      "source": "nhs-glaucoma",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "you develop symptoms of glaucoma suddenly"
    }
  ],
  "progressiveHeadache": [
    {
      "support": "direct",
      "source": "nice-cg150",
      "locator": "Recommendation 1.1.1 (Assessment)",
      "anchor": "cg150-1_1_1",
      "quote": "change in personality"
    },
    {
      "support": "direct",
      "source": "nice-cg150",
      "locator": "Recommendation 1.1.1 (Assessment)",
      "anchor": "cg150-1_1_1",
      "quote": "valsalva (trying to breathe out with nose and mouth blocked) or sneeze"
    },
    {
      "support": "partial",
      "source": "nice-cg150",
      "locator": "Recommendation 1.1.1 (Assessment)",
      "anchor": "cg150-1_1_1",
      "quote": "orthostatic headache (headache that changes with posture)",
      "note": {
        "zh": "NICE 列出体位相关头痛、人格改变、咳嗽/用力诱发等需进一步评估；“数周内逐渐加重”“晨起加重伴呕吐”“当天就医”是本项目的表述，NICE 只写“评估并考虑检查或转诊”。",
        "en": "NICE lists posture-related headache, personality change and headache triggered by cough or straining as needing evaluation; \"worse over weeks\", \"worse in the morning with vomiting\" and \"same day\" are this project’s wording — NICE only says to evaluate and consider investigation or referral.",
        "ja": "NICEは体位で変わる頭痛、人格の変化、せきやいきみで起こる頭痛を評価が必要としています。「数週間で悪化」「朝に悪化し嘔吐」「当日受診」は本プロジェクトの表現で、NICEは評価と検査・紹介の検討とだけ述べています。"
      }
    }
  ],
  "gca": [
    {
      "support": "direct",
      "source": "nhs-gca",
      "locator": "Symptoms of temporal arteritis",
      "quote": "pain or tenderness at the side of your head (temples) or on the scalp"
    },
    {
      "support": "direct",
      "source": "nhs-gca",
      "locator": "Symptoms of temporal arteritis",
      "quote": "jaw pain while eating or talking"
    },
    {
      "support": "partial",
      "source": "nhs-gca",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if",
      "quote": "It can lead to serious problems like stroke and blindness if not treated quickly.",
      "note": {
        "zh": "NHS 建议紧急就诊；“50 岁以后”和“有视力变化当天去急诊或眼科急诊”是本项目的分级，NHS 此页未写年龄界限。",
        "en": "NHS advises urgent care; \"after age 50\" and \"with any vision change go to the emergency department or eye emergency service today\" are this project’s triage — this NHS page gives no age threshold.",
        "ja": "NHSは緊急受診を勧めています。「50歳以降」「視覚の変化があれば当日に救急外来か眼科救急」は本プロジェクトの区分で、このページには年齢の基準はありません。"
      }
    }
  ],
  "neckTrauma": [
    {
      "support": "direct",
      "source": "nice-ng232",
      "locator": "Recommendation 1.6.2",
      "anchor": "ng232-1_6_2",
      "quote": "age 65 or over"
    },
    {
      "support": "direct",
      "source": "nice-ng232",
      "locator": "Recommendation 1.6.2",
      "anchor": "ng232-1_6_2",
      "quote": "paraesthesia in the upper or lower limbs"
    }
  ],
  "neckArtery": [
    {
      "support": "partial",
      "source": "pmc-vad-2023",
      "locator": "Abstract – Results",
      "quote": "All patients had either neck pain or headache",
      "note": {
        "zh": "这是 10 例病例报告的系统综述（证据确定性很低）：椎动脉夹层患者均有颈痛或头痛，常见视觉障碍和头晕，作者建议怀疑时转急诊。本条列出的其他神经症状参考下方 NHS 卒中页面。",
        "en": "A systematic review of 10 case reports (very low certainty): all patients with vertebral artery dissection had neck pain or headache, often with visual disturbance and dizziness, and the authors advise emergency referral when suspected. The other neurological signs in this item follow the NHS stroke page below.",
        "ja": "10件の症例報告の系統的レビュー（確実性は非常に低い）で、椎骨動脈解離の患者は全員が首の痛みか頭痛を伴い、視覚障害やめまいも多く、疑わしい場合は救急へ紹介するよう勧めています。この項目のほかの神経症状は下の NHS 脳卒中のページに基づきます。"
      }
    },
    {
      "support": "direct",
      "source": "pmc-vad-2023",
      "locator": "Abstract – Conclusions",
      "quote": "refer suspected patients for emergency care"
    },
    {
      "support": "direct",
      "source": "nhs-stroke",
      "locator": "Check for signs of a stroke",
      "quote": "one side of your face may droop (fall) and it might be hard to smile"
    },
    {
      "support": "direct",
      "source": "nhs-stroke",
      "locator": "Check for signs of a stroke",
      "quote": "speech problems – you may slur your words or sound confused"
    }
  ],
  "neckInfection": [
    {
      "support": "direct",
      "source": "nhs-epiglottitis",
      "locator": "Symptoms of epiglottitis",
      "quote": "drooling"
    },
    {
      "support": "direct",
      "source": "nhs-epiglottitis",
      "locator": "Symptoms of epiglottitis",
      "quote": "finding it painful and difficult to swallow"
    },
    {
      "support": "partial",
      "source": "nhs-tonsillitis",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "you have swelling inside the mouth and throat",
      "note": {
        "zh": "NHS 分别在会厌炎和扁桃体周围脓肿（quinsy）页列出这些急症表现；“颈前疼痛肿胀”是本项目对深部颈部感染的概括。",
        "en": "NHS lists these emergency signs on its epiglottitis and quinsy pages; \"painful swelling at the front of the neck\" is this project’s summary for deep neck infection.",
        "ja": "NHSは喉頭蓋炎と扁桃周囲膿瘍のページでこれらの救急サインを挙げています。「首の前の痛む腫れ」は本プロジェクトによる深頸部感染のまとめです。"
      }
    }
  ],
  "heartAttackSigns": [
    {
      "support": "partial",
      "source": "medlineplus-heart-attack",
      "locator": "Symptoms",
      "quote": "You may feel the pain in only one part of your body",
      "note": {
        "zh": "MedlinePlus 说心梗的疼痛可能只在身体某一部位，或从胸部移到手臂、肩、颈、下颌、上腹或背部；把这些部位的疼痛和伴随症状合成一条是本项目的整理。",
        "en": "MedlinePlus says heart attack pain may be felt in only one part of the body, or move from the chest to the arms, shoulder, neck, jaw, belly or back; combining these places and symptoms into one item is this project’s arrangement.",
        "ja": "MedlinePlus は、心筋梗塞の痛みが体の一部だけに出ることや、胸から腕・肩・首・あご・おなか・背中へ移ることがあると述べています。これらの部位と症状を 1 つの項目にまとめたのは本プロジェクトの整理です。"
      }
    },
    {
      "support": "direct",
      "source": "medlineplus-heart-attack",
      "locator": "Symptoms",
      "quote": "Pain may move from your chest to your arms, shoulder, neck, teeth, jaw, belly area, or back"
    },
    {
      "support": "direct",
      "source": "medlineplus-heart-attack",
      "locator": "Symptoms",
      "quote": "Sweating, which may be very heavy"
    },
    {
      "support": "direct",
      "source": "medlineplus-heart-attack",
      "locator": "Symptoms",
      "quote": "Lightheadedness, dizziness"
    },
    {
      "support": "direct",
      "source": "medlineplus-heart-attack",
      "locator": "Symptoms",
      "quote": "Rest and a medicine to relax the blood vessels (called nitroglycerin) may not completely relieve the pain of a heart attack."
    },
    {
      "support": "direct",
      "source": "nhs-angina",
      "locator": "Immediate action required: Call 999 now if",
      "quote": "you get pain that spreads to your left or right arm, or your neck, jaw, shoulder, stomach or back"
    },
    {
      "support": "direct",
      "source": "nhs-angina",
      "locator": "Immediate action required: Call 999 now if",
      "quote": "Do not drive yourself to A&E."
    }
  ],
  "cardiacExertion": [
    {
      "support": "direct",
      "source": "nhs-angina",
      "locator": "Symptoms of angina",
      "quote": "The main symptom of angina is sudden pain in your chest, neck, shoulders, jaw or arms."
    },
    {
      "support": "direct",
      "source": "nhs-angina",
      "locator": "Symptoms of angina",
      "quote": "They are often brought on by exercise, stress, emotion or cold temperatures"
    },
    {
      "support": "direct",
      "source": "nhs-angina",
      "locator": "Symptoms of angina",
      "quote": "should stop after resting for a few minutes"
    },
    {
      "support": "partial",
      "source": "nhs-angina",
      "locator": "Urgent advice: Get help from NHS 111 if",
      "quote": "you have chest pain or other symptoms of angina that come and go",
      "note": {
        "zh": "NHS 建议联系 NHS 111（英国的医疗咨询热线），本项目写作“当天就医”。NHS 列出的心绞痛部位是胸、颈、肩、下颌和手臂；“上背、上腹部”取自 MedlinePlus 心梗疼痛可能出现的部位。",
        "en": "NHS advises getting help from NHS 111 (the UK medical advice line); this project says \"get medical advice today\". NHS lists the chest, neck, shoulders, jaw and arms for angina; \"upper back, upper belly\" come from where MedlinePlus says heart attack pain can be felt.",
        "ja": "NHS は NHS 111（英国の医療相談窓口）への連絡を勧めており、本プロジェクトでは「その日のうちに受診」と表記しています。NHS が挙げる狭心症の部位は胸・首・肩・あご・腕で、「背中上部・みぞおち」は MedlinePlus が心筋梗塞の痛みが出る場所として挙げるものです。"
      }
    },
    {
      "support": "partial",
      "source": "medlineplus-heart-attack",
      "locator": "Symptoms",
      "quote": "Pain may move from your chest to your arms, shoulder, neck, teeth, jaw, belly area, or back",
      "note": {
        "zh": "这句描述的是心梗疼痛可能出现的部位，用来补充上背、上腹部；不说明这些部位的活动相关疼痛就是心绞痛。",
        "en": "This sentence describes where heart attack pain can be felt and is used to add the upper back and upper belly; it does not show that exertional pain there is angina.",
        "ja": "この文は心筋梗塞の痛みが出る場所を述べたもので、背中上部とみぞおちを補うために使っています。これらの場所の運動時の痛みが狭心症であることを示すものではありません。"
      }
    }
  ],
  "aorta": [
    {
      "support": "direct",
      "source": "medlineplus-dissection",
      "locator": "Symptoms",
      "quote": "Pain can be described as sharp, stabbing, tearing, or ripping."
    },
    {
      "support": "direct",
      "source": "medlineplus-dissection",
      "locator": "Symptoms",
      "quote": "It is felt below the breast bone, and then moves under the shoulder blades or to the back."
    },
    {
      "support": "partial",
      "source": "nhs-aaa",
      "locator": "Immediate action required: Call 999 if you or someone else",
      "quote": "have sudden, severe pain in your tummy or back",
      "note": {
        "zh": "NHS 腹主动脉瘤破裂急救指征；MedlinePlus 列出高血压、年龄、结缔组织病等风险因素，“50 岁以上”“家族史”是本项目的提示。",
        "en": "NHS emergency signs of a bursting abdominal aortic aneurysm; MedlinePlus lists high blood pressure, ageing and connective tissue disorders as risks — \"over 50\" and \"family history\" are this project’s prompts.",
        "ja": "NHSの腹部大動脈瘤破裂の救急サインです。MedlinePlusは高血圧、加齢、結合組織疾患などを危険因子とし、「50歳以上」「家族歴」は本プロジェクトの注意書きです。"
      }
    }
  ],
  "shoulderInjury": [
    {
      "support": "direct",
      "source": "nhs-dislocated-shoulder",
      "locator": "Immediate action required: Go to A&E if",
      "quote": "your shoulder looks out of place or has changed shape"
    },
    {
      "support": "direct",
      "source": "nhs-dislocated-shoulder",
      "locator": "Immediate action required: Go to A&E if",
      "quote": "you cannot move your arm"
    },
    {
      "support": "direct",
      "source": "nhs-dislocated-shoulder",
      "locator": "What to do while you're waiting for treatment – Do",
      "quote": "put your arm in a sling or use a towel to support the affected arm"
    },
    {
      "support": "direct",
      "source": "nhs-dislocated-shoulder",
      "locator": "What to do while you're waiting for treatment – Don't",
      "quote": "do not try to put your arm back in yourself"
    }
  ],
  "shoulderWeakAfterInjury": [
    {
      "support": "direct",
      "source": "aaos-rotator-cuff",
      "locator": "Symptoms",
      "quote": "Tears that happen suddenly, such as from a fall, usually cause intense pain."
    },
    {
      "support": "partial",
      "source": "aaos-rotator-cuff",
      "locator": "Symptoms",
      "quote": "Weakness when lifting or rotating your arm",
      "note": {
        "zh": "AAOS 描述外伤性撕裂的疼痛和无力；“几天内就医”是本项目的时限。",
        "en": "AAOS describes pain and weakness with traumatic tears; \"see a doctor within a few days\" is this project’s timeframe.",
        "ja": "AAOSは外傷性断裂の痛みと脱力を説明しています。「数日以内に受診」は本プロジェクトの期限です。"
      }
    }
  ],
  "bicepsRupture": [
    {
      "support": "direct",
      "source": "aaos-biceps-elbow",
      "locator": "Symptoms of a Distal Biceps Tendon Tear",
      "quote": "There is often a pop at the elbow when the tendon ruptures."
    },
    {
      "support": "direct",
      "source": "aaos-biceps-elbow",
      "locator": "Symptoms of a Distal Biceps Tendon Tear",
      "quote": "Visible bruising in the elbow and forearm"
    }
  ],
  "scaphoid": [
    {
      "support": "direct",
      "source": "aaos-scaphoid",
      "locator": "Page summary",
      "quote": "Symptoms of a scaphoid fracture typically include swelling and pain in the wrist just below the base of the thumb."
    },
    {
      "support": "direct",
      "source": "aaos-scaphoid",
      "locator": "Doctor Examination – Tests (X-rays)",
      "quote": "In some cases, a scaphoid fracture does not show up on an X-ray right away."
    },
    {
      "support": "direct",
      "source": "aaos-scaphoid",
      "locator": "Doctor Examination – Tests (MRI scan)",
      "quote": "An MRI can sometimes show a fracture of the scaphoid before it can be seen on X-ray."
    }
  ],
  "handInfection": [
    {
      "support": "partial",
      "source": "nhs-cellulitis",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if",
      "quote": "your skin is painful, hot and swollen",
      "note": {
        "zh": "NHS 建议尽快预约全科医生或联系 NHS 111（英国的医疗咨询热线）；本项目写作“当天就医”。",
        "en": "NHS advises an urgent GP appointment or getting help from NHS 111 (the UK medical advice line); this project says \"get medical advice today\".",
        "ja": "NHS はかかりつけ医の緊急予約か NHS 111（英国の医療相談窓口）への連絡を勧めています。本プロジェクトでは「その日のうちに受診」と表記しています。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-cellulitis",
      "locator": "Symptoms of cellulitis",
      "quote": "You can get cellulitis on your hands, which causes swelling in your fingers or on the back of your hands."
    },
    {
      "support": "direct",
      "source": "nhs-cellulitis",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "a very high temperature, or you feel hot, cold or shivery"
    },
    {
      "support": "direct",
      "source": "nhs-cellulitis",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "a fast heartbeat or fast breathing"
    },
    {
      "support": "direct",
      "source": "nhs-cellulitis",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "feeling dizzy or faint"
    },
    {
      "support": "direct",
      "source": "nhs-cellulitis",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "confusion or disorientation"
    }
  ],
  "handBite": [
    {
      "support": "direct",
      "source": "nhs-bites",
      "locator": "Urgent advice: Get help from NHS 111 if",
      "quote": "you were bitten by a person"
    },
    {
      "support": "direct",
      "source": "nhs-bites",
      "locator": "Urgent advice: Get help from NHS 111 if",
      "quote": "you were bitten on your hands, feet, face or head"
    },
    {
      "support": "direct",
      "source": "nhs-bites",
      "locator": "Treatments for animal and human bites",
      "quote": "check your risk of getting tetanus and rabies"
    },
    {
      "support": "direct",
      "source": "glos-fight-bite",
      "quote": "This injury occurs when you punch someone in the mouth, and the knuckle hits the tooth.",
      "locator": "Patient information"
    }
  ],
  "gallbladder": [
    {
      "support": "direct",
      "source": "nhs-gallstones",
      "locator": "Symptoms of gallstones",
      "quote": "last longer than 30 minutes, and up to several hours"
    },
    {
      "support": "direct",
      "source": "nhs-gallstones",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "your skin or the white part of your eyes looks yellow"
    }
  ],
  "kidney": [
    {
      "support": "direct",
      "source": "nhs-kidney-stones",
      "locator": "Symptoms of kidney stones",
      "quote": "may come and go – there may be periods when it's very severe"
    },
    {
      "support": "direct",
      "source": "nhs-kidney-stones",
      "locator": "Symptoms of kidney stones",
      "quote": "may spread to the area at the top of your inner thigh (groin)"
    },
    {
      "support": "partial",
      "source": "nhs-kidney-infection",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if",
      "quote": "have pain in the lower tummy or in the back, just under the ribs",
      "note": {
        "zh": "NHS 同时把发热寒战、尿血、怀孕列为紧急就诊，意识混乱列为急救；“只有一个肾”“50 岁以上首次发作需排除主动脉问题”是本项目的补充。",
        "en": "NHS also lists high temperature or shivering, blood in the pee and pregnancy for urgent care and confusion for 999; \"only one kidney\" and \"first episode over 50 — rule out an aortic problem\" are this project’s additions.",
        "ja": "NHSは発熱・寒気、血尿、妊娠を緊急受診、意識の混乱を救急としています。「腎臓が1つ」「50歳以上の初回は大動脈の問題を除外」は本プロジェクトの追加です。"
      }
    }
  ],
  "shingles": [
    {
      "support": "direct",
      "source": "nhs-shingles",
      "locator": "Symptoms of shingles",
      "quote": "The rash appears as blotches on your skin, on 1 side of your body only."
    },
    {
      "support": "partial",
      "source": "nhs-shingles",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if",
      "quote": "This works best if you start taking it within 3 days of the shingles rash appearing.",
      "note": {
        "zh": "NHS 为“3 天内”（与 72 小时一致），并建议 18 岁以上先找药剂师；免疫力严重低下者紧急就诊。",
        "en": "NHS says within 3 days (matching 72 hours) and suggests adults see a pharmacist first; people with a severely weakened immune system need urgent care.",
        "ja": "NHSは3日以内（72時間と一致）とし、18歳以上はまず薬剤師に相談するよう勧めています。免疫が大きく低下している人は緊急受診です。"
      }
    }
  ],
  "shinglesEye": [
    {
      "support": "direct",
      "source": "nhs-shingles",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if",
      "quote": "the rash is on your eye or nose"
    },
    {
      "support": "direct",
      "source": "nhs-shingles",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if",
      "quote": "you have changes to your vision"
    }
  ],
  "fragility": [
    {
      "support": "partial",
      "source": "nhs-osteoporosis",
      "locator": "Symptoms of osteoporosis",
      "quote": "Often, the first symptom will be breaking a bone after a minor fall or injury.",
      "note": {
        "zh": "NHS 支持骨质疏松常在轻微摔倒或受伤后以骨折首次表现；“咳嗽”“65 岁以上”“突然剧烈背痛”是本项目的具体化。",
        "en": "NHS supports that osteoporosis often first shows as a bone broken after a minor fall or injury; \"cough\", \"over 65\" and \"sudden severe back pain\" are this project’s specifics.",
        "ja": "NHS は、骨粗しょう症は軽い転倒やけがの後の骨折で初めてわかることが多いとしています。「せき」「65歳以上」「突然の激しい背部痛」は本プロジェクトによる具体化です。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-osteoporosis",
      "locator": "Check if you're at risk of osteoporosis",
      "quote": "There are usually no obvious symptoms, so you may not realise you have it unless you break a bone."
    },
    {
      "support": "partial",
      "source": "nhs-osteoporosis",
      "locator": "Check if you're at risk of osteoporosis",
      "quote": "taking steroid tablets",
      "note": {
        "zh": "NHS 把口服激素列为骨质疏松的风险因素；“长期”是本项目的表述。",
        "en": "NHS lists taking steroid tablets as a risk factor for osteoporosis; \"long-term\" is this project's wording.",
        "ja": "NHS はステロイドの内服を骨粗しょう症の危険因子に挙げています。「長期」は本プロジェクトの表現です。"
      }
    }
  ],
  "spinalInfection": [
    {
      "support": "partial",
      "source": "nhs-back",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from 111 if",
      "quote": "you feel hot, cold, shivery or generally unwell",
      "note": {
        "zh": "NHS 列为紧急就诊；“脊柱某一点明显压痛”未在此页出现，NICE NG234 把“局部压痛”列为脊柱转移的提示。",
        "en": "NHS lists this for urgent care; \"marked tenderness over one spot of the spine\" is not on this page — NICE NG234 lists localised tenderness as a sign of spinal metastases.",
        "ja": "NHSは緊急受診としています。「背骨の1か所の強い圧痛」はこのページになく、NICE NG234は局所の圧痛を脊椎転移のサインとしています。"
      }
    }
  ],
  "pregnancy": [
    {
      "support": "direct",
      "source": "nhs-ectopic",
      "locator": "Symptoms of an ectopic pregnancy",
      "quote": "tummy pain low down on one side"
    },
    {
      "support": "direct",
      "source": "nhs-ectopic",
      "locator": "Symptoms of an ectopic pregnancy",
      "quote": "pain in the tip of your shoulder"
    },
    {
      "support": "direct",
      "source": "nhs-baby-movements",
      "locator": "Urgent advice: Call your midwife or maternity unit immediately if",
      "quote": "your baby is moving less than usual"
    }
  ],
  "preeclampsia": [
    {
      "support": "direct",
      "source": "nhs-preeclampsia",
      "locator": "Symptoms of pre-eclampsia",
      "quote": "vision problems, such as blurred vision or seeing flashing lights"
    },
    {
      "support": "direct",
      "source": "nhs-preeclampsia",
      "locator": "Symptoms of pre-eclampsia",
      "quote": "sudden swelling of the face, hands or feet"
    },
    {
      "support": "partial",
      "source": "nhs-preeclampsia",
      "locator": "Symptoms of pre-eclampsia",
      "quote": "Pre-eclampsia is most likely from 20 weeks of pregnancy onwards, but it can happen at any point in pregnancy.",
      "note": {
        "zh": "NHS 指出也可能发生在 20 周前及产后数周；NHS 建议“立即寻求紧急医疗帮助”（联系产科或 111），本条列为急救。",
        "en": "NHS notes it can also occur before 20 weeks and in the weeks after birth; NHS says to get urgent medical help (maternity unit or 111), and this item lists it as an emergency.",
        "ja": "NHSは20週より前や産後数週間にも起こりうるとしています。NHSは緊急の医療支援（産科か111）を勧めており、この項目は救急としています。"
      }
    }
  ],
  "appendicitis": [
    {
      "support": "direct",
      "source": "nhs-appendicitis",
      "locator": "Symptoms of appendicitis",
      "quote": "After a few hours the pain usually moves to the lower right side of your abdomen, and gets worse."
    },
    {
      "support": "direct",
      "source": "nhs-appendicitis",
      "locator": "Symptoms of appendicitis",
      "quote": "feeling or being sick, or loss of appetite"
    },
    {
      "support": "partial",
      "source": "nhs-appendicitis",
      "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if",
      "quote": "moves to the lower right side of your abdomen",
      "note": {
        "zh": "NHS 把典型转移痛列为紧急就诊，剧烈腹痛才是 999；本条列为急救级别，比 NHS 更保守。",
        "en": "NHS lists typical migrating pain under urgent care and severe abdominal pain under 999; this item lists it as an emergency, which is more cautious.",
        "ja": "NHSは典型的な移動する痛みを緊急受診、強い腹痛を999としています。この項目は救急としており、より慎重です。"
      }
    }
  ],
  "hernia": [
    {
      "support": "partial",
      "source": "nhs-hernia",
      "locator": "Urgent advice: Get help from NHS 111 if",
      "quote": "pain in or around the hernia",
      "note": {
        "zh": "NHS 把疝的疼痛、呕吐、腹胀列为联系 111；“推不回去”（嵌顿）和急救级别是本项目的表述。",
        "en": "NHS lists hernia pain, vomiting and a bloated tummy for 111; \"cannot be pushed back in\" (incarceration) and the emergency level are this project’s wording.",
        "ja": "NHSはヘルニアの痛み、嘔吐、お腹の張りを111としています。「押しても戻らない」（嵌頓）と救急の扱いは本プロジェクトの表現です。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-hernia",
      "locator": "Urgent advice: Get help from NHS 111 if",
      "quote": "you feel sick (nausea) or you're being sick (vomiting)"
    }
  ],
  "testicular": [
    {
      "support": "direct",
      "source": "nhs-testicle-pain",
      "locator": "Immediate action required: Go to A&E immediately or call 999 if you have",
      "quote": "sudden, severe pain in a testicle"
    },
    {
      "support": "direct",
      "source": "nhs-testicle-pain",
      "locator": "Immediate action required: Go to A&E immediately or call 999 if you have",
      "quote": "testicle pain along with feeling sick, being sick or pain in your tummy"
    },
    {
      "support": "direct",
      "source": "medlineplus-torsion",
      "locator": "Outlook (Prognosis)",
      "quote": "If it is performed within 6 hours, most of the testicle can be saved."
    }
  ],
  "ovarianTorsion": [
    {
      "support": "partial",
      "source": "nhs-ovarian-cyst",
      "locator": "Symptoms of an ovarian cyst",
      "quote": "you have sudden, severe pelvic pain",
      "note": {
        "zh": "NHS 卵巢囊肿页说明囊肿破裂或扭转可致突发剧痛，并建议紧急就诊；本条列为急救级别，比 NHS 更保守。",
        "en": "The NHS ovarian cyst page says a cyst that ruptures or twists can cause sudden severe pain and advises urgent care; this item lists it as an emergency, which is more cautious.",
        "ja": "NHSの卵巣嚢腫のページは、嚢腫の破裂やねじれで突然の激痛が起こりうるとして緊急受診を勧めています。この項目は救急としており、より慎重です。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-ovarian-cyst",
      "locator": "Symptoms of an ovarian cyst",
      "quote": "An ovarian cyst usually only causes symptoms if it splits (ruptures), is very large or twists"
    }
  ],
  "hipFracture": [
    {
      "support": "direct",
      "source": "nhs-broken-hip",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "you have severe hip pain after a fall or injury"
    },
    {
      "support": "direct",
      "source": "nhs-broken-hip",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "you're unable to walk or put weight on your leg"
    }
  ],
  "hipFractureWalk": [
    {
      "support": "partial",
      "source": "nhs-broken-hip",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "you have severe hip pain after a fall or injury",
      "note": {
        "zh": "NHS 未区分“还能走”的情况；“隐匿性髋部骨折、当天拍片”是本项目的保守分级，本次核对的来源未找到逐字原文。",
        "en": "NHS does not separate people who can still walk; \"possible hidden hip fracture, X-ray the same day\" is this project’s cautious triage and was not found word for word in the sources checked.",
        "ja": "NHSは歩ける場合を分けていません。「隠れた股関節骨折の可能性、当日にX線」は本プロジェクトの慎重な区分で、照合した資料には同じ記述はありませんでした。"
      }
    }
  ],
  "childLimp": [
    {
      "support": "direct",
      "source": "aaos-scfe",
      "locator": "Symptoms – stable SCFE",
      "quote": "Will usually have occasional pain in the groin, hip, knee and/or thigh for several weeks or months that usually worsens with activity"
    },
    {
      "support": "direct",
      "source": "aaos-scfe",
      "locator": "Symptoms – stable SCFE",
      "quote": "May walk or run with a limp after a period of activity"
    }
  ],
  "childFeverLimp": [
    {
      "support": "partial",
      "source": "nhs-septic",
      "locator": "Symptoms of septic arthritis",
      "quote": "not being able to move or put weight on the affected joint",
      "note": {
        "zh": "NHS 化脓性关节炎页面向所有年龄，支持发热伴关节不能活动或负重；“儿童”“拒绝走路”的急救级别是本项目的表述。",
        "en": "The NHS septic arthritis page is for all ages and supports fever with a joint that cannot move or bear weight; the child-specific emergency level (\"refuses to walk\") is this project’s wording.",
        "ja": "NHSの化膿性関節炎のページは全年齢向けで、発熱と関節が動かせない・体重をかけられないことを支持します。子ども向けの救急の扱い（「歩こうとしない」）は本プロジェクトの表現です。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-septic",
      "locator": "Symptoms of septic arthritis",
      "quote": "a high temperature (fever) – although not everyone has one."
    }
  ],
  "dvt": [
    {
      "support": "direct",
      "source": "nhs-dvt",
      "locator": "Symptoms of DVT (deep vein thrombosis)",
      "quote": "throbbing pain in 1 leg (rarely both legs), usually in the calf or thigh"
    },
    {
      "support": "direct",
      "source": "nhs-dvt",
      "locator": "Symptoms of DVT (deep vein thrombosis)",
      "quote": "swelling in 1 leg (rarely both legs)"
    },
    {
      "support": "partial",
      "source": "nhs-dvt",
      "locator": "Who is more likely to get DVT (deep vein thrombosis)",
      "quote": "take the combined contraceptive pill or use contraception that contains oestrogen",
      "note": {
        "zh": "NHS 列出避孕药、癌症、既往 DVT 等风险；手术、卧床 3 天以上、4 小时以上长途旅行、怀孕及产后 6 周在同一节的第二个列表中，本条未逐条摘录。",
        "en": "NHS lists the contraceptive pill, cancer and previous DVT among risks; surgery, bed rest for 3 days or more, journeys over 4 hours and pregnancy or the 6 weeks after birth are in the second list of the same section and are not quoted one by one here.",
        "ja": "NHSは避妊薬、がん、DVTの既往などを危険因子に挙げています。手術、3日以上の寝たきり、4時間を超える移動、妊娠中・産後6週間は同じ節の2つ目の一覧にあり、ここでは個別に引用していません。"
      }
    }
  ],
  "compartment": [
    {
      "support": "direct",
      "source": "aaos-compartment",
      "locator": "Symptoms",
      "quote": "The pain is more intense than what would be expected from the injury itself."
    },
    {
      "support": "direct",
      "source": "aaos-compartment",
      "locator": "Symptoms",
      "quote": "Numbness or paralysis are late signs of compartment syndrome."
    },
    {
      "support": "direct",
      "source": "nhs-compartment",
      "locator": "Symptoms of compartment syndrome",
      "quote": "severe pain in a muscle – the pain may be worse when stretching it"
    }
  ],
  "coldLimb": [
    {
      "support": "partial",
      "source": "nhs-pad",
      "locator": "Symptoms of peripheral arterial disease (PAD)",
      "quote": "weakness or numbness in your legs – your legs and feet may also feel cold to touch",
      "note": {
        "zh": "NHS 外周动脉病页面只把腿脚麻木、发凉列为逐渐出现的症状，2026 年 10 月改版后已不再写“症状突然加重需立即治疗”；“突然变冷、苍白、麻木伴剧痛”（急性肢体缺血）及其急诊级别未在本次核对的来源中逐字找到，是本项目的规则。",
        "en": "The NHS PAD page lists numb or cold legs and feet only as gradual symptoms; since its October 2026 revision it no longer says sudden worsening needs immediate treatment. \"Suddenly cold, pale and numb with severe pain\" (acute limb ischaemia) and its emergency level were not found word for word in the sources checked; they are this project's rule.",
        "ja": "NHSの末梢動脈疾患のページは、脚や足のしびれ・冷えを徐々に現れる症状として挙げるだけで、2026年10月の改訂後は「急な悪化には直ちに治療が必要」という記述がなくなりました。「急に冷たく青白くしびれ、激痛」（急性下肢虚血）とその救急レベルは照合した資料に同じ記述がなく、本プロジェクトの規則です。"
      }
    }
  ],
  "kneeInjury": [
    {
      "support": "direct",
      "source": "nhs-knee",
      "locator": "Urgent advice: Get advice from 111 now if",
      "quote": "your knee locks, gives way or painfully clicks"
    },
    {
      "support": "direct",
      "source": "nhs-knee",
      "locator": "Urgent advice: Get advice from 111 now if",
      "quote": "you cannot move your knee or put any weight on it"
    },
    {
      "support": "partial",
      "source": "nhs-knee",
      "locator": "Urgent advice: Get advice from 111 now if",
      "quote": "your knee is badly swollen or has changed shape",
      "note": {
        "zh": "NHS 统一列为“立即联系 111”；“畸形或小腿变冷苍白麻木时去急诊”是本项目追加的更高级别。",
        "en": "NHS lists all of these as \"get advice from 111 now\"; \"emergency department if deformed or the lower leg turns cold, pale or numb\" is this project’s higher step.",
        "ja": "NHSはこれらをすべて「すぐ111に相談」としています。「変形や下腿が冷たく青白くしびれる場合は救急外来」は本プロジェクトのより高い段階です。"
      }
    }
  ],
  "ankleInjury": [
    {
      "support": "partial",
      "source": "aaos-ankle",
      "locator": "Doctor Examination",
      "quote": "If you have difficulty bearing weight, or tenderness in the bones of the foot and ankle, you may need more tests to rule out a fracture.",
      "note": {
        "zh": "AAOS 支持“不能负重或骨压痛需排除骨折”；“不能走 4 步”及内外踝后缘/尖端、舟骨、第五跖骨基底的具体位置出自渥太华踝关节规则，本次未找到可公开访问的原文页逐字核对。",
        "en": "AAOS supports that trouble bearing weight or bone tenderness needs tests to rule out a fracture; \"cannot take 4 steps\" and the exact spots (back edge or tip of either ankle bone, navicular, base of the fifth metatarsal) come from the Ottawa ankle rules, for which no openly reachable original page was checked word for word.",
        "ja": "AAOSは体重をかけにくい、骨に圧痛がある場合は骨折を除外する検査が必要としています。「4歩歩けない」と具体的な部位（くるぶしの後縁・先端、舟状骨、第5中足骨の付け根）はオタワ足関節ルールによるもので、公開されている原典ページでの逐語照合はしていません。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-broken-ankle",
      "locator": "Immediate action required: Go to A&E if",
      "quote": "your toes look blue or white, or feel numb"
    }
  ],
  "achillesRupture": [
    {
      "support": "direct",
      "source": "aaos-achilles",
      "locator": "Symptoms",
      "quote": "When an Achilles tendon tears, you may hear a popping noise."
    },
    {
      "support": "direct",
      "source": "aaos-achilles",
      "locator": "Symptoms",
      "quote": "You may find you are unable to stand up on the toes of the injured leg."
    },
    {
      "support": "partial",
      "source": "aaos-achilles",
      "locator": "Anatomy",
      "quote": "The Achilles tendon can be thought of as a continuation of the calf muscles.",
      "note": {
        "zh": "这是解剖说明，用来解释本条为什么也列在“小腿后侧”部位；来源没有说跟腱断裂的疼痛在小腿。",
        "en": "This is an anatomy description, used to explain why this item is also listed for the back of the calf; the source does not say the pain of a rupture is felt in the calf.",
        "ja": "これは解剖の説明で、この項目を「ふくらはぎの後ろ」にも挙げている理由を示すために使っています。出典は断裂の痛みがふくらはぎに出るとは述べていません。"
      }
    },
    {
      "support": "partial",
      "source": "lincs-achilles",
      "quote": "if in doubt, go to your local urgent care centre or emergency department.",
      "locator": "Patient information",
      "note": {
        "zh": "来源建议怀疑断裂时到紧急医疗机构；“当天”是将紧急就诊建议本地化后的表达，不是可以安全等待的时限。",
        "en": "The source advises urgent-care or emergency assessment when rupture is in doubt; “today” localizes that urgency and is not permission to wait.",
        "ja": "出典は断裂が疑われる場合に救急・緊急診療を勧めています。「当日」はその緊急性の表現で、安全に待てる期限ではありません。"
      }
    }
  ],
  "stressFracture": [
    {
      "support": "direct",
      "source": "aaos-stress",
      "locator": "Symptoms",
      "quote": "When a bone stress injury begins, you may notice discomfort in a specific spot along your bone."
    },
    {
      "support": "direct",
      "source": "aaos-stress",
      "locator": "Symptoms",
      "quote": "This pain usually goes away with rest."
    },
    {
      "support": "partial",
      "source": "aaos-shin",
      "locator": "Doctor Examination – Stress Fracture",
      "quote": "If your shin splints are not responsive to treatment, your doctor may want to make sure you do not have a stress fracture.",
      "note": {
        "zh": "“停止冲击性运动并尽快检查”“髋部或腹股沟剧痛需更早就医”是本项目的建议，未在本次核对的页面逐字找到。",
        "en": "\"Stop impact activity and get it checked soon\" and \"severe hip or groin pain needs earlier care\" are this project’s advice and were not found word for word on the pages checked.",
        "ja": "「衝撃のある運動をやめて早めに受診」「股関節や鼠径部の強い痛みはより早く受診」は本プロジェクトの助言で、照合したページに同じ記述はありませんでした。"
      }
    }
  ],
  "diabeticFoot": [
    {
      "support": "direct",
      "source": "nice-ng19",
      "locator": "Recommendation 1.7.2 (Charcot arthropathy)",
      "anchor": "ng19-1_7_2",
      "quote": "Think about acute Charcot arthropathy even when deformity is not present or pain is not reported."
    },
    {
      "support": "direct",
      "source": "nice-ng19",
      "locator": "Recommendation 1.7.2 (Charcot arthropathy)",
      "anchor": "ng19-1_7_2",
      "quote": "Suspect acute Charcot arthropathy if there is redness, warmth, swelling or deformity"
    },
    {
      "support": "direct",
      "source": "nice-ng19",
      "locator": "Recommendation 1.7.3",
      "anchor": "ng19-1_7_3",
      "quote": "Offer non-weight-bearing treatment until definitive treatment can be started"
    },
    {
      "support": "partial",
      "source": "nice-ng19",
      "locator": "Recommendation 1.4.1 (Referral)",
      "anchor": "ng19-1_4_1",
      "quote": "Ulceration with fever or any signs of sepsis.",
      "note": {
        "zh": "NICE 要求威胁肢体或生命的足部问题（溃疡伴发热或败血症征象、坏疽等）立即转急诊；NICE 对急性夏科足为 1 个工作日内转诊，本条统一写“当天就医”，更保守。",
        "en": "NICE refers limb- or life-threatening foot problems (ulceration with fever or sepsis signs, gangrene) immediately to acute services, and suspected acute Charcot foot within 1 working day; \"same day\" here is more cautious.",
        "ja": "NICEは足を失う・命に関わる足の問題（発熱や敗血症のサインを伴う潰瘍、壊疽）は直ちに急性期へ、急性シャルコー足は1営業日以内の紹介としています。この項目の「当日受診」はより慎重です。"
      }
    }
  ]
};
