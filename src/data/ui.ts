// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
export const UI = {
  "appName": {
    "zh": "疼痛地图",
    "en": "Pain Map",
    "ja": "痛みマップ"
  },
  "tagline": {
    "zh": "点一点哪里疼，了解可能相关的肌肉、危险信号和公认的自我康复方法",
    "en": "Tap where it hurts to learn which muscles may be involved, the warning signs, and widely accepted self-care",
    "ja": "痛い場所をタップすると、関係しそうな筋肉、危険なサイン、一般的に推奨されるセルフケアがわかります"
  },
  "disclaimerTitle": {
    "zh": "使用前请阅读",
    "en": "Please read before using",
    "ja": "ご利用の前にお読みください"
  },
  "disclaimer": {
    "zh": [
      "本工具仅提供健康科普信息，不能诊断疾病，也不能代替医生面诊。",
      "它列出的是“可能”相关的肌肉。同一个部位的疼痛不一定来自肌肉，也可能来自关节、神经或内脏；各部位的例子和出处见结果页“也可能不是肌肉”。",
      "如果出现下面任何一条，请不要使用本工具，立即拨打急救电话或去最近的急诊："
    ],
    "en": [
      "This tool provides health information only. It cannot diagnose any condition and does not replace seeing a doctor.",
      "It lists muscles that \"may\" be involved. Pain in one place does not always come from muscles; it can also come from joints, nerves or internal organs. Examples for each area, with sources, are under \"It may not be a muscle\" on the results page.",
      "If you have any of the following, do not use this tool — call your local emergency number or go to the nearest emergency department now:"
    ],
    "ja": [
      "このツールは健康に関する情報提供のみを目的としており、病気の診断や医師の診察の代わりにはなりません。",
      "表示されるのは関係している「可能性がある」筋肉です。同じ場所の痛みでも筋肉が原因とは限らず、関節・神経・内臓から来ることもあります。部位ごとの例と出典は結果ページの「筋肉以外の可能性」にあります。",
      "次のいずれかに当てはまる場合は、このツールを使わず、すぐに救急車を呼ぶか最寄りの救急外来を受診してください："
    ]
  },
  "emergencyNumbers": {
    "zh": "急救电话：中国大陆 120 · 香港/澳门 999 · 台湾 119 · 日本 119 · 美国/加拿大 911 · 英国 999 · 澳大利亚 000 · 欧盟/印度 112",
    "en": "Emergency numbers: China 120 · Hong Kong/Macau 999 · Taiwan 119 · Japan 119 · US/Canada 911 · UK 999 · Australia 000 · EU/India 112",
    "ja": "救急番号：日本 119（救急車を呼ぶか迷ったら #7119・対応地域のみ）· 中国本土 120 · 香港/マカオ 999 · 台湾 119 · アメリカ/カナダ 911 · イギリス 999 · オーストラリア 000 · EU/インド 112"
  },
  "emergencyNumbersAlert": {
    "zh": "急救电话：中国大陆 120 · 香港/澳门 999 · 台湾 119 · 日本 119 · 美国/加拿大 911 · 英国 999 · 澳大利亚 000 · 欧盟/印度 112",
    "en": "Emergency numbers: China 120 · Hong Kong/Macau 999 · Taiwan 119 · Japan 119 · US/Canada 911 · UK 999 · Australia 000 · EU/India 112",
    "ja": "救急番号：日本 119 · 中国本土 120 · 香港/マカオ 999 · 台湾 119 · アメリカ/カナダ 911 · イギリス 999 · オーストラリア 000 · EU/インド 112"
  },
  "noAmbulance": {
    "zh": "如果叫不到救护车，请让他人陪同，尽快前往最近有急诊的医院；有胸痛、卒中症状或晕厥时不要自己开车。",
    "en": "If an ambulance is not available, have someone take you to the nearest hospital with an emergency department as fast as possible — do not drive yourself if you have chest pain, stroke symptoms or have fainted.",
    "ja": "救急車が呼べない場合は、誰かに付き添ってもらい、救急外来のある最寄りの病院へできるだけ早く向かってください。胸痛・脳卒中の症状・失神があるときは自分で運転しないでください。"
  },
  "flagsChanged": {
    "zh": "你更改了部位，之前的危险信号自查需要重新确认：请逐条检查；有符合的就勾选后点“确认以上勾选”，都不符合就点“以上都没有”。",
    "en": "You changed the areas, so the warning sign check needs to be confirmed again: review each item. If any apply, tick them and tap \"Confirm the ticked items\"; if none apply, tap \"None of these apply\".",
    "ja": "部位を変更したため、危険なサインのチェックをもう一度確認する必要があります。1つずつ確認し、当てはまるものがあればチェックして「チェックした項目を確定」を、どれも当てはまらなければ「どれも当てはまらない」を押してください。"
  },
  "confirmChecked": {
    "zh": "确认以上勾选",
    "en": "Confirm the ticked items",
    "ja": "チェックした項目を確定"
  },
  "medSafetyTitle": {
    "zh": "用药安全",
    "en": "Medicine safety",
    "ja": "薬の安全"
  },
  "medSafety": {
    "zh": "如考虑使用止痛药，请先咨询药师或医生。布洛芬等口服抗炎药不要自行使用，请先让医生或药师评估：有胃溃疡或胃出血史、肾病、心脏病或心衰、高血压控制不好、服后哮喘加重、怀孕（尤其 20 周后）、正在服用抗凝/抗血小板药（包括阿司匹林）或其他会相互作用的药物者；65 岁以上风险更高，需要个体化评估，用药前务必先问医生或药师。不要仅根据本页自行停用或更改医生已开的药；用药有疑问请联系开药医生或药师。下述氟喹诺酮警示有明确的停药建议：服用氟喹诺酮类抗生素（如左氧氟沙星、环丙沙星）期间出现肌腱疼痛或肿胀，应停止服用该药、立即联系开药医生，并让患处休息、避免运动。对乙酰氨基酚不要超过说明书每日最大量，注意很多复方感冒药里也含这种成分。",
    "en": "If you are thinking of taking painkillers, ask a pharmacist or doctor first. Do not start anti-inflammatory tablets such as ibuprofen on your own — have a doctor or pharmacist check first — if you have had a stomach ulcer or bleed, have kidney disease, heart disease or heart failure, poorly controlled blood pressure, asthma made worse by these drugs, are pregnant (especially after 20 weeks), or take any blood thinner or antiplatelet (including aspirin) or another interacting medicine. The risk is higher over 65 and needs individual assessment, so ask a doctor or pharmacist before use. Do not stop or change prescribed treatment solely on the basis of this page; ask the prescriber or pharmacist about concerns. The following fluoroquinolone warning includes specific advice to stop: if tendon pain or swelling develops while taking a fluoroquinolone antibiotic (such as levofloxacin or ciprofloxacin), stop that antibiotic, contact the prescriber immediately, rest the affected area and avoid exercise. Never take more paracetamol than the daily maximum on the leaflet — many cold and flu remedies also contain it.",
    "ja": "痛み止めを使う場合は、まず薬剤師か医師に相談してください。イブプロフェンなどの飲み薬の消炎鎮痛薬は、胃潰瘍・胃出血の既往、腎臓病、心臓病・心不全、コントロール不良の高血圧、（服用で悪化する）ぜんそく、妊娠中（特に20週以降）、抗凝固薬・抗血小板薬（アスピリンを含む）やほかの相互作用のある薬を服用中の人は、自己判断で使わず、まず医師か薬剤師に確認してください。65歳以上はリスクが高く、個別の評価が必要なので、使う前に必ず相談してください。このページだけを根拠に処方薬を中止・変更せず、疑問は処方医や薬剤師に相談してください。次のニューキノロンの警告には明確な中止の助言があります。ニューキノロン系抗菌薬（レボフロキサシン、シプロフロキサシンなど）の服用中に腱の痛みや腫れが出た場合は、その薬を中止してすぐに処方医に連絡し、患部を休ませて運動を避けてください。アセトアミノフェンは添付文書の1日最大量を超えないこと。多くの総合感冒薬にも含まれているので注意してください。"
  },
  "agree": {
    "zh": "我已了解，开始使用",
    "en": "I understand — start",
    "ja": "理解しました。はじめる"
  },
  "step1": {
    "zh": "1. 点击疼痛的位置",
    "en": "1. Tap where it hurts",
    "ja": "1. 痛む場所をタップ"
  },
  "step1Hint": {
    "zh": "点大概位置即可，可以多选（最多 3 处）。点到空白处会自动选中最近的区域。",
    "en": "An approximate spot is fine. You can pick up to 3 areas. Tapping a gap selects the nearest area.",
    "ja": "だいたいの位置で大丈夫です。最大3か所まで選べます。すき間をタップすると最も近い部位が選ばれます。"
  },
  "front": {
    "zh": "正面",
    "en": "Front",
    "ja": "前面"
  },
  "back": {
    "zh": "背面",
    "en": "Back",
    "ja": "背面"
  },
  "viewNoteFront": {
    "zh": "正面图：画面左侧是你身体的右侧",
    "en": "Front view: the left of the picture is your right side",
    "ja": "前面図：画面の左側があなたの体の右側です"
  },
  "viewNoteBack": {
    "zh": "背面图：画面左侧是你身体的左侧",
    "en": "Back view: the left of the picture is your left side",
    "ja": "背面図：画面の左側があなたの体の左側です"
  },
  "nextStep": {
    "zh": "下一步：回答问题 ↓",
    "en": "Next: a few questions ↓",
    "ja": "次へ：質問に答える ↓"
  },
  "selected": {
    "zh": "已选部位",
    "en": "Selected areas",
    "ja": "選んだ部位"
  },
  "noneSelected": {
    "zh": "还没有选择部位",
    "en": "No area selected yet",
    "ja": "まだ部位が選ばれていません"
  },
  "maxReached": {
    "zh": "最多选择 3 处，请先移除一处",
    "en": "You can select up to 3 areas — remove one first",
    "ja": "最大3か所までです。先に1か所外してください"
  },
  "remove": {
    "zh": "移除",
    "en": "Remove",
    "ja": "外す"
  },
  "left": {
    "zh": "左侧",
    "en": "left",
    "ja": "左"
  },
  "right": {
    "zh": "右侧",
    "en": "right",
    "ja": "右"
  },
  "bothSides": {
    "zh": "两侧",
    "en": "both sides",
    "ja": "両側"
  },
  "center": {
    "zh": "中间",
    "en": "middle",
    "ja": "中央"
  },
  "step2": {
    "zh": "2. 关于主要部位的几个问题（可跳过）",
    "en": "2. A few questions about your main area (optional)",
    "ja": "2. 主な部位についてのかんたんな質問（省略可）"
  },
  "step2Hint": {
    "zh": "持续时间、疼痛程度和起因只针对下面标出的主要部位。如果几个部位情况不同，请以最想解决的部位为主要部位；其他部位的情况可以在 AI 提示词的“补充说明”里写明。年龄对所有部位通用。",
    "en": "How long, how bad and how it started apply only to the main area shown below. If your areas differ, make the one you most want help with the main area; you can describe the others in the \"Additional details\" part of the AI prompt. Age applies to all areas.",
    "ja": "期間・痛みの強さ・きっかけは、下に示した「主な部位」についてだけ答えてください。部位によって状況が違う場合は、いちばん解決したい部位を主な部位にし、ほかの部位はAIプロンプトの「補足」に書いてください。年齢はすべての部位に共通です。"
  },
  "questionsFor": {
    "zh": "针对主要部位：",
    "en": "About your main area: ",
    "ja": "主な部位について："
  },
  "mainBadge": {
    "zh": "主要",
    "en": "Main",
    "ja": "主"
  },
  "setMain": {
    "zh": "设为主要",
    "en": "Make main",
    "ja": "主にする"
  },
  "answersCleared": {
    "zh": "主要部位已改变，之前针对原主要部位的“持续时间、疼痛程度、起因”已清空，请重新回答（年龄保留）。",
    "en": "Your main area changed, so the earlier answers about how long, how bad and how it started have been cleared — please answer again (age is kept).",
    "ja": "主な部位が変わったため、前の部位についての「期間・痛みの強さ・きっかけ」の回答を消去しました。もう一度答えてください（年齢はそのまま）。"
  },
  "qDuration": {
    "zh": "疼了多久？",
    "en": "How long has it hurt?",
    "ja": "痛みはどのくらい続いていますか？"
  },
  "durations": {
    "zh": [
      "不到 2 周",
      "2–6 周",
      "6 周–3 个月",
      "超过 3 个月"
    ],
    "en": [
      "Under 2 weeks",
      "2–6 weeks",
      "6 weeks – 3 months",
      "Over 3 months"
    ],
    "ja": [
      "2週間未満",
      "2〜6週間",
      "6週間〜3か月",
      "3か月以上"
    ]
  },
  "qSeverity": {
    "zh": "有多痛？",
    "en": "How bad is it?",
    "ja": "どのくらい痛みますか？"
  },
  "severities": {
    "zh": [
      "轻度：不影响日常",
      "中度：影响部分活动",
      "重度：难以忍受、影响睡眠"
    ],
    "en": [
      "Mild: daily life is fine",
      "Moderate: limits some activities",
      "Severe: hard to bear, disturbs sleep"
    ],
    "ja": [
      "軽い：日常生活に支障なし",
      "中くらい：一部の活動に支障",
      "強い：耐えがたい、眠れない"
    ]
  },
  "qOnset": {
    "zh": "怎么开始的？",
    "en": "How did it start?",
    "ja": "どのように始まりましたか？"
  },
  "onsets": {
    "zh": [
      "运动或用力后",
      "久坐、姿势、重复动作",
      "摔倒或受伤后",
      "没有明显原因"
    ],
    "en": [
      "After exercise or exertion",
      "Sitting, posture or repetitive tasks",
      "After a fall or injury",
      "No clear reason"
    ],
    "ja": [
      "運動や力を使った後",
      "座りっぱなし・姿勢・繰り返しの動作",
      "転倒やけがの後",
      "はっきりした原因なし"
    ]
  },
  "qAge": {
    "zh": "年龄段",
    "en": "Age group",
    "ja": "年齢層"
  },
  "ages": {
    "zh": [
      "18 岁以下",
      "18–49 岁",
      "50–64 岁",
      "65 岁以上"
    ],
    "en": [
      "Under 18",
      "18–49",
      "50–64",
      "65 or over"
    ],
    "ja": [
      "18歳未満",
      "18〜49歳",
      "50〜64歳",
      "65歳以上"
    ]
  },
  "step3": {
    "zh": "3. 危险信号自查",
    "en": "3. Warning sign check",
    "ja": "3. 危険なサインのチェック"
  },
  "flagCheckTitle": {
    "zh": "先排查危险信号",
    "en": "First, check for warning signs",
    "ja": "まず危険なサインを確認"
  },
  "flagCheckFor": {
    "zh": "已选部位：",
    "en": "Areas: ",
    "ja": "選んだ部位："
  },
  "flagCheckHint": {
    "zh": "下面按类别列出需要尽快就医的情况。请逐类看一遍，有符合的就勾选；点“详情”可看完整描述。",
    "en": "Situations that need prompt medical care are grouped by type below. Look through each group and tick any that apply; tap \"Details\" for the full description.",
    "ja": "早めの受診が必要な状況を種類ごとにまとめています。各グループを確認し、当てはまるものにチェックしてください。「詳細」で全文を表示できます。"
  },
  "flagDetails": {
    "zh": "详情",
    "en": "Details",
    "ja": "詳細"
  },
  "flagSectionRegional": {
    "zh": "一、与所选部位相关",
    "en": "1. Related to the area you chose",
    "ja": "1. 選んだ部位に関連"
  },
  "flagSectionGeneral": {
    "zh": "二、全身通用",
    "en": "2. For any pain",
    "ja": "2. 全身共通"
  },
  "flagSectionGeneralHint": {
    "zh": "无论哪里痛，以下情况都需要排除。",
    "en": "Whatever hurts, these need to be ruled out too.",
    "ja": "どこが痛む場合でも、次の状況がないか確認してください。"
  },
  "flagNewTag": {
    "zh": "新增",
    "en": "New",
    "ja": "追加"
  },
  "flagGroupCount": {
    "zh": "{n} 项",
    "en": "{n} to check",
    "ja": "{n}項目"
  },
  "flagGroupChecked": {
    "zh": "已勾选 {n} 项",
    "en": "{n} ticked",
    "ja": "{n}件チェック"
  },
  "flagLater": {
    "zh": "稍后再查，先继续选部位",
    "en": "Later — keep choosing areas",
    "ja": "あとで確認（部位選びを続ける）"
  },
  "flagDone": {
    "zh": "完成",
    "en": "Done",
    "ja": "完了"
  },
  "flagNoneDisabled": {
    "zh": "已有勾选项，不能选择“以上都没有”。如果勾错了，请先取消勾选。",
    "en": "You have ticked an item, so \"None of these apply\" is unavailable. Untick it first if it was a mistake.",
    "ja": "チェックした項目があるため「どれも当てはまらない」は選べません。間違いの場合は先にチェックを外してください。"
  },
  "flagStatusUnanswered": {
    "zh": "还没有完成危险信号自查。",
    "en": "The warning sign check is not done yet.",
    "ja": "危険なサインのチェックがまだ終わっていません。"
  },
  "flagStatusNone": {
    "zh": "✓ 已确认：没有以上危险信号",
    "en": "✓ Confirmed: none of the warning signs apply",
    "ja": "✓ 確認済み：危険なサインはどれも当てはまらない"
  },
  "flagStatusSome": {
    "zh": "你勾选了以下危险信号：",
    "en": "You ticked these warning signs:",
    "ja": "チェックした危険なサイン："
  },
  "flagStart": {
    "zh": "开始危险信号自查",
    "en": "Start the warning sign check",
    "ja": "危険なサインのチェックを始める"
  },
  "flagReview": {
    "zh": "查看或修改",
    "en": "Review or change",
    "ja": "確認・変更する"
  },
  "flagRecheck": {
    "zh": "重新确认危险信号",
    "en": "Re-check warning signs",
    "ja": "危険なサインを再確認"
  },
  "emergencyListMore": {
    "zh": "查看每一条的详细描述",
    "en": "See the full description of each",
    "ja": "各項目の詳しい説明を見る"
  },
  "levelEmergency": {
    "zh": "立即急救",
    "en": "Emergency now",
    "ja": "今すぐ救急"
  },
  "levelSameDay": {
    "zh": "当天就医",
    "en": "See a doctor today",
    "ja": "当日中に受診"
  },
  "levelUrgent": {
    "zh": "尽快就医",
    "en": "See a doctor soon",
    "ja": "早めに受診"
  },
  "noneApply": {
    "zh": "以上都没有",
    "en": "None of these apply",
    "ja": "どれも当てはまらない"
  },
  "seeResults": {
    "zh": "查看结果",
    "en": "See results",
    "ja": "結果を見る"
  },
  "mustAnswerFlags": {
    "zh": "请先完成危险信号自查（勾选符合项，或选择“以上都没有”）",
    "en": "Please complete the warning sign check first (tick what applies, or choose \"None of these apply\")",
    "ja": "先に危険なサインのチェックを完了してください（当てはまるものにチェック、または「どれも当てはまらない」を選択）"
  },
  "results": {
    "zh": "结果",
    "en": "Results",
    "ja": "結果"
  },
  "resultsNote": {
    "zh": "你的回答只用于：危险信号提醒、就医提示和下方的 AI 提示词。下面的肌肉、练习和建议是按所选部位列出的通用健康资料，没有根据你的回答做个体化筛选或排序，也不是为你定制的康复方案。",
    "en": "Your answers are used only for warning-sign alerts, the advice on when to see a doctor, and the AI prompt below. The muscles, exercises and advice below are general health information listed by the areas you chose — they have not been filtered or ranked for you and are not a personal rehab plan.",
    "ja": "あなたの回答は、危険なサインの警告、受診の目安、下のAIプロンプトにだけ使われます。以下の筋肉・運動・助言は選んだ部位ごとにまとめた一般的な健康情報で、回答に合わせて選んだり並べ替えたりしたものではなく、あなた専用のリハビリ計画でもありません。"
  },
  "alertEmergencyTitle": {
    "zh": "请立即寻求急救",
    "en": "Get emergency help now",
    "ja": "すぐに救急を受診してください"
  },
  "alertEmergency": {
    "zh": "你勾选的症状可能提示需要紧急处理的疾病。请立即拨打急救电话或去最近的急诊，不要等待，也不要先做任何自我练习。",
    "en": "The symptoms you ticked may point to a condition that needs urgent treatment. Call your emergency number or go to the nearest emergency department now. Do not wait, and do not try any self-care exercises first.",
    "ja": "チェックした症状は、緊急の治療が必要な病気を示している可能性があります。すぐに救急車を呼ぶか最寄りの救急外来へ行ってください。様子を見たり、先にセルフケアを試したりしないでください。"
  },
  "showGeneralInfo": {
    "zh": "我已经安排就医，仍想查看一般信息",
    "en": "I have arranged medical care and still want to see the general information",
    "ja": "受診の手配をしたうえで、一般的な情報を見る"
  },
  "gatedActionNote": {
    "zh": "你勾选的情况需要尽快由医生评估。以下是一般资料，不是为你定制的方案：在就医评估前，请先遵守上方所勾选条目里的行动限制（例如“尽量不负重”），不要自行开始下列练习。",
    "en": "What you ticked needs to be assessed by a doctor soon. The information below is general, not a plan for you: until you have been assessed, follow the action limits in the items you ticked above (for example \"keep weight off it\") and do not start the exercises below on your own.",
    "ja": "チェックした状況は早めに医師の診察が必要です。以下は一般的な情報であり、あなた専用の計画ではありません。診察を受けるまでは、上でチェックした項目の行動の制限（例：「できるだけ体重をかけない」）を守り、下の運動を自己判断で始めないでください。"
  },
  "gatedActionNoteEmergency": {
    "zh": "你勾选的情况属于需要立即急救的危险信号。以下是一般资料，绝不能因此推迟急诊：请先拨打急救电话或去急诊，就医评估前遵守所勾选条目里的行动限制，不要自行开始下列练习。",
    "en": "What you ticked is a warning sign that needs emergency care now. The information below is general and must never delay emergency care: call the emergency number or go to the emergency department first, follow the action limits in the items you ticked, and do not start the exercises below on your own.",
    "ja": "チェックした内容は今すぐ救急が必要な危険なサインです。以下は一般的な情報であり、救急受診を遅らせる理由にはなりません。まず救急車を呼ぶか救急外来へ行き、チェックした項目の行動の制限を守り、下の運動を自己判断で始めないでください。"
  },
  "alertSameDayInline": {
    "zh": "已勾选需要当天就医的情况。就医前请遵守所勾选条目中的行动限制（例如不要负重、不要按摩患处），不要等到明天。",
    "en": "You ticked a situation that needs a doctor today. Until then, follow the action limits in the items you ticked (for example keep weight off it, do not massage the area) and do not wait until tomorrow.",
    "ja": "当日中の受診が必要な状況にチェックしました。受診するまでは、チェックした項目の行動の制限（例：体重をかけない、患部をもまない）を守り、翌日まで待たないでください。"
  },
  "alertSameDayTitle": {
    "zh": "请今天就医",
    "en": "Please see a doctor today",
    "ja": "今日中に受診してください"
  },
  "alertSameDay": {
    "zh": "你勾选的情况需要在今天内由医生当面评估（依据见各条目详情里的出处）。在就医前，不要做会加重疼痛的练习。如果你勾选的条目中括号里写的“请去急诊”的情况也符合，请按急诊处理。",
    "en": "What you ticked needs to be assessed in person by a doctor today (the sources are in each item's details). Until then, avoid any exercise that makes the pain worse. If the part in brackets that says \"go to the emergency department\" also applies to you, treat it as an emergency.",
    "ja": "チェックした内容は、今日中に医師による直接の診察が必要です（根拠は各項目の詳細にある出典を参照）。受診するまでは、痛みが悪化する運動は行わないでください。チェックした項目のかっこ内にある「救急へ」の条件にも当てはまる場合は、救急として対応してください。"
  },
  "cannotReachDoctor": {
    "zh": "如果无法在建议时间内看医生，可先电话咨询医院、社区医生或药师；一旦症状加重，或出现发热寒战、气短、意识改变、无法行走，请直接去急诊。",
    "en": "If you cannot see a doctor in time, phone a clinic, community doctor or pharmacist for advice. If things get worse, or you develop fever with shivering, breathlessness, confusion or cannot walk, go straight to the emergency department.",
    "ja": "推奨の時間内に受診できない場合は、医療機関・かかりつけ医・薬剤師に電話で相談してください。悪化した場合や、悪寒を伴う発熱・息切れ・意識の変化・歩けない状態になった場合は、すぐ救急外来へ。迷ったら #7119（救急安心センター、対応地域のみ）へ。"
  },
  "alertUrgentTitle": {
    "zh": "建议尽快就医",
    "en": "Please see a doctor soon",
    "ja": "早めの受診をおすすめします"
  },
  "alertUrgent": {
    "zh": "你勾选的情况需要医生当面评估，请尽快就医；多快就医以所勾选条目详情里的说明为准。在就医前可以先阅读下面的信息，但不要做会加重疼痛的练习。",
    "en": "What you ticked needs to be assessed in person by a doctor — please go soon; how soon is given in the details of each item you ticked. Until then you can read the information below, but avoid any exercise that makes the pain worse.",
    "ja": "チェックした内容は医師による直接の診察が必要です。早めに受診してください。どのくらい早くかは、チェックした項目の詳細の説明に従ってください。それまでは下の情報を読んでもかまいませんが、痛みが悪化する運動は行わないでください。"
  },
  "severeNote": {
    "zh": "你选择了“重度疼痛”。疼痛剧烈、影响睡眠时，建议尽早就医评估。",
    "en": "You chose \"severe\". When pain is intense or disturbs sleep, it is best to get a medical assessment early.",
    "ja": "「強い」を選びました。痛みが強い、眠れない場合は、早めに医師の診察を受けることをおすすめします。"
  },
  "injuryNote": {
    "zh": "你的疼痛始于摔倒或受伤。若有明显肿胀、变形、无法负重或活动，需要就医排除骨折和韧带损伤。",
    "en": "Your pain started with a fall or injury. If there is marked swelling, deformity, or you cannot bear weight or move it, see a doctor to rule out a fracture or ligament injury.",
    "ja": "痛みは転倒やけがから始まっています。強い腫れ、変形、体重をかけられない・動かせない場合は、骨折や靭帯損傷を除外するため受診してください。"
  },
  "chronicNote": {
    "zh": "疼痛持续或反复超过 3 个月可归为慢性疼痛；这不能确定其病因。慢性原发性疼痛的处理可包括按能力安排的运动和心理支持，需要结合专业评估。",
    "en": "Pain persisting or recurring for more than 3 months can be classified as chronic, without identifying its cause. Care for chronic primary pain may include exercise adapted to ability and psychological support after assessment.",
    "ja": "3か月を超えて持続・反復する痛みは慢性疼痛に分類されますが、原因を示すものではありません。慢性一次性疼痛では専門家の評価に応じ、能力に合わせた運動や心理的支援などを用います。"
  },
  "childNote": {
    "zh": "本工具的练习资料按成人整理，不提供儿童和青少年的训练方案。18 岁以下使用者请由家长和医疗专业人员协助选择资料。",
    "en": "The exercise material is compiled for adults and does not provide a child or adolescent program. Users under 18 should use it with a parent and healthcare professional.",
    "ja": "運動資料は成人向けで、子ども・青少年の運動計画は提供していません。18歳未満は保護者と医療専門職の支援を受けてください。"
  },
  "olderNote": {
    "zh": "年龄选项只提供背景信息，不能凭年龄判断疼痛原因。新出现、持续不改善或令人担心的疼痛，请结合部位和危险信号就医评估。",
    "en": "Age is background information, not a way to diagnose pain. Seek assessment for new, persistent or concerning symptoms using the area-specific and warning-sign advice.",
    "ja": "年齢は背景情報であり、痛みの原因を判断するものではありません。新たな症状、改善しない症状、心配な症状は部位と危険なサインの案内を参考に受診してください。"
  },
  "possibleMuscles": {
    "zh": "相关解剖结构",
    "en": "Anatomical reference",
    "ja": "関連する解剖学的構造"
  },
  "musclesNote": {
    "zh": "这里列出与该区域解剖位置相关的肌肉或肌腱，不表示它们就是疼痛来源，排列顺序不代表发生概率。已撤下缺乏公开网页依据的具体肌肉牵涉痛对应；同一部位还可能有其他原因。",
    "en": "These muscles or tendons are anatomically associated with the area; they are not identified as its pain source and the order does not reflect how likely each one is. Specific muscle referral mappings without public web support have been withdrawn. Other causes remain possible.",
    "ja": "この部位と解剖学的に関連する筋・腱を示しており、痛みの原因や確率の順序ではありません。公開資料で裏付けられない特定の筋の関連痛の対応は撤回しました。他の原因もありえます。"
  },
  "kindLocal": {
    "zh": "局部解剖关联",
    "en": "Local anatomical association",
    "ja": "局所の解剖学的関連"
  },
  "kindReferred": {
    "zh": "牵涉痛",
    "en": "Referred",
    "ja": "関連痛"
  },
  "notMuscleTitle": {
    "zh": "也可能不是肌肉",
    "en": "It may not be a muscle",
    "ja": "筋肉以外の可能性"
  },
  "where": {
    "zh": "位置",
    "en": "Where it is",
    "ja": "場所"
  },
  "painPattern": {
    "zh": "相关症状资料",
    "en": "Symptom information",
    "ja": "関連する症状の資料"
  },
  "causes": {
    "zh": "相关因素资料",
    "en": "Related factors",
    "ja": "関連する要因の資料"
  },
  "selfCheck": {
    "zh": "需要注意的情况",
    "en": "When to seek assessment",
    "ja": "評価を受ける目安"
  },
  "exercises": {
    "zh": "相关练习",
    "en": "Related exercises",
    "ja": "関連する運動"
  },
  "exercisesInOverview": {
    "zh": "点击名称查看下方“练习总览”中的完整步骤。开始前请先读“练习前必读”。",
    "en": "Tap a name to see the full steps in the \"Exercise overview\" below. Read \"Before you exercise\" first.",
    "ja": "名前をタップすると、下の「運動の一覧」で手順を確認できます。始める前に「運動の前に必ず読む」をお読みください。"
  },
  "overviewTitle": {
    "zh": "练习总览",
    "en": "Exercise overview",
    "ja": "運動の一覧"
  },
  "overviewIntro": {
    "zh": "所选部位相关肌肉的常用练习汇总，同一动作只列一次。这些是通用资料，不需要全部完成，也不是为你定制的训练计划；同一动作即使与多块肌肉相关，也按它自己的频率做一次即可，不要累加。选择不会加重疼痛的动作，并遵守上方“练习前必读”。",
    "en": "Common exercises for the muscles linked to your areas, each listed once. This is general information — you do not need to do them all, and it is not a personal training plan. If an exercise relates to several muscles, still do it once at its own dose; do not add them up. Choose exercises that do not make the pain worse and follow \"Before you exercise\" above.",
    "ja": "選んだ部位に関係する筋肉の代表的な運動を、同じ運動は1回だけにまとめています。一般的な情報で、全部行う必要はなく、あなた専用のトレーニング計画でもありません。複数の筋肉に関係する運動でも、それぞれの回数・頻度で1回分だけ行い、合計しないでください。痛みが悪化しない運動を選び、上の「運動の前に必ず読む」を守ってください。"
  },
  "relatedTo": {
    "zh": "相关",
    "en": "Related to",
    "ja": "関連"
  },
  "listSep": {
    "zh": "；",
    "en": "; ",
    "ja": "、"
  },
  "relatedAvoidTitle": {
    "zh": "相关肌肉的避免事项",
    "en": "Avoid notes for the related muscles",
    "ja": "関連する筋肉の避けること"
  },
  "relatedAvoidNote": {
    "zh": "以下摘自上方对应肌肉卡片的“避免”部分，不是这个动作新增的禁忌；请按各自说明的适用情形判断。",
    "en": "Copied from the \"Avoid\" section of each muscle card above. They are not new restrictions for this exercise; read each one in its own context.",
    "ja": "上の各筋肉カードの「避けること」からの抜粋です。この運動に新しく加わった禁忌ではありません。それぞれの内容に沿って判断してください。"
  },
  "tips": {
    "zh": "日常建议",
    "en": "Everyday tips",
    "ja": "日常のポイント"
  },
  "avoid": {
    "zh": "避免",
    "en": "Avoid",
    "ja": "避けること"
  },
  "dose": {
    "zh": "频率",
    "en": "How much",
    "ja": "回数・頻度"
  },
  "caution": {
    "zh": "注意",
    "en": "Caution",
    "ja": "注意"
  },
  "showMore": {
    "zh": "展开详情",
    "en": "Show details",
    "ja": "詳しく見る"
  },
  "showLess": {
    "zh": "收起",
    "en": "Hide details",
    "ja": "閉じる"
  },
  "kinds": {
    "stretch": {
      "zh": "拉伸",
      "en": "Stretch",
      "ja": "ストレッチ"
    },
    "strength": {
      "zh": "力量",
      "en": "Strength",
      "ja": "筋トレ"
    },
    "mobility": {
      "zh": "活动度",
      "en": "Mobility",
      "ja": "可動域"
    },
    "release": {
      "zh": "放松",
      "en": "Release",
      "ja": "ほぐし"
    },
    "general": {
      "zh": "日常",
      "en": "Everyday",
      "ja": "日常"
    }
  },
  "exerciseRulesTitle": {
    "zh": "练习前必读",
    "en": "Before you exercise",
    "ja": "運動の前に必ず読む"
  },
  "exerciseRules": {
    "zh": [
      "拉伸应只有轻微牵拉感，不应酸痛或不适；不要为了达到某个幅度而强行牵拉。",
      "不同病症和练习的疼痛要求不同，本页不设适用于所有人的统一分数上限。练习不应使原有症状整体恶化，第二天早晨也不应比练习前更痛；已有医嘱按个别要求。",
      "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
      "下面是一般动作资料，不是针对你的处方，也不保证适用或有效；没有可靠统一训练量的动作会明确说明，不另编次数。",
      "恢复时间取决于原因和损伤程度。扭拉伤可能在数周内好转，肩袖等问题可能需要数周到数月，足底筋膜炎和网球肘也可能持续更久；不要把这些时间当作必须等待的就医期限。",
      "怀孕、有已知疾病、近期手术或损伤、平衡不稳者，开始新练习前请先确认适合自己的活动。孕晚期避免平躺超过几分钟；具体调整请问产科或康复专业人员。",
      "持续不改善、逐渐加重或令你担心的疼痛应就医。不同部位的就医提示见下方；危险信号出现时不要等待。"
    ],
    "en": [
      "Stretching should feel gentle, not sore or uncomfortable. Do not force a target range.",
      "Pain guidance differs by condition and exercise; there is no universal score limit here. Exercise should not worsen symptoms overall or leave pain worse the next morning. Follow individual clinician instructions.",
      "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
      "The material below is general information, not a personal prescription or guarantee of suitability or benefit. Where a reliable universal dose is unavailable, this is stated rather than inventing repetitions.",
      "Recovery depends on the cause and severity. Strains may improve over weeks, rotator-cuff problems may take weeks to months, and plantar fasciitis or tennis elbow may persist longer. These are not waiting periods before seeking care.",
      "Before starting new exercises, get individual advice if pregnant, living with a medical condition, recovering from surgery or injury, or unsteady. In later pregnancy avoid lying flat for more than a few minutes; ask maternity or rehabilitation professionals about adaptations.",
      "Seek care for persistent, worsening or concerning pain. See the area-specific advice below and do not wait when warning signs appear."
    ],
    "ja": [
      "ストレッチは軽く伸びる感じで、痛みや不快感のない範囲にし、一定の角度を目指して無理に引かないでください。",
      "痛みの目安は病気や運動で異なるため、一律の点数上限は設けません。元の症状を全体として悪化させず、翌朝も運動前より痛くならないことを確認し、個別の指示に従ってください。",
      "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。",
      "以下は一般的な動作資料で、個人の処方や適応・効果の保証ではありません。一律の運動量の根拠がない場合は回数を作らず明記します。",
      "回復期間は原因と重症度で異なり、肉離れは数週間、腱板の問題は数週間〜数か月、足底腱膜炎やテニス肘はさらに長引く場合もあります。受診まで待つ期間ではありません。",
      "妊娠中、持病がある、術後・けがの回復中、バランスが不安定な場合は、新たな運動の前に個別の確認を受けてください。妊娠後期は仰向けで数分以上過ごす運動を避け、調整は産科やリハビリの専門家に相談してください。",
      "改善しない・悪化する・心配な痛みは受診してください。部位ごとの案内を確認し、危険なサインがあれば待たずに対応してください。"
    ]
  },
  "guidanceSources": {
    "zh": "依据",
    "en": "Based on",
    "ja": "出典"
  },
  "sourceOpenLabel": {
    "zh": "在新标签页打开原文",
    "en": "Open the original in a new tab",
    "ja": "新しいタブで原文を開く"
  },
  "evidenceTitle": {
    "zh": "逐条出处",
    "en": "Source for each point",
    "ja": "項目ごとの出典"
  },
  "evidenceHint": {
    "zh": "每条后的编号对应下列出处。网页链接会直接跳到并高亮原文那一句（部分旧浏览器只打开页面，可按“原文”文字查找）。",
    "en": "Each number points to a source below. Web links jump to and highlight the exact sentence (some older browsers only open the page — search for the quoted text).",
    "ja": "各項目の番号は下の出典に対応します。ウェブのリンクは原文の該当文に直接移動して強調表示します（古いブラウザではページが開くだけなので、引用文で検索してください）。"
  },
  "citeMarkLabel": {
    "zh": "出处",
    "en": "Source",
    "ja": "出典"
  },
  "evidenceSupport": {
    "direct": {
      "zh": "原文直接支持",
      "en": "Directly supported",
      "ja": "原文が直接支持"
    },
    "partial": {
      "zh": "部分支持",
      "en": "Partly supported",
      "ja": "一部支持"
    },
    "guideline": {
      "zh": "仅定位到指南",
      "en": "Guideline-level only",
      "ja": "ガイドライン単位のみ"
    },
    "none": {
      "zh": "未找到直接出处",
      "en": "No direct source found",
      "ja": "直接の出典なし"
    }
  },
  "evidenceQuote": {
    "zh": "原文",
    "en": "Quote",
    "ja": "原文"
  },
  "evidenceLocator": {
    "zh": "位置",
    "en": "Location",
    "ja": "位置"
  },
  "evidenceBotCheck": {
    "zh": "该网站有机器人验证，本项目未能逐段核对，链接打开的是整份指南。",
    "en": "This site uses a bot check, so the paragraph was not verified; the link opens the whole guideline.",
    "ja": "このサイトはボット確認があるため段落単位で照合できず、リンクはガイドライン全体を開きます。"
  },
  "medSafetyEvidence": {
    "zh": "各要点出处",
    "en": "Source for each point",
    "ja": "要点ごとの出典"
  },
  "aiTitle": {
    "zh": "让 AI 进一步分析（可选）",
    "en": "Ask an AI for a deeper look (optional)",
    "ja": "AIにさらに詳しく相談する（任意）"
  },
  "aiIntro": {
    "zh": "下面是根据你的选择自动生成的提示词。复制后粘贴到你能使用的 AI 聊天工具里，再在“补充说明”处写上你的具体情况，AI 会先问你一些问题再给建议。",
    "en": "Below is a prompt generated from your answers. Copy it into an AI chat tool you can use, and add your own details in the \"Additional details\" part. The AI will ask you some questions before giving advice.",
    "ja": "以下はあなたの回答から自動で作成したプロンプトです。コピーして使えるAIチャットに貼り付け、「補足」の部分に具体的な状況を書き足してください。AIはまずいくつか質問してから助言します。"
  },
  "copy": {
    "zh": "复制提示词",
    "en": "Copy prompt",
    "ja": "プロンプトをコピー"
  },
  "copied": {
    "zh": "已复制",
    "en": "Copied",
    "ja": "コピーしました"
  },
  "copyFailed": {
    "zh": "复制失败，请长按文本框手动复制",
    "en": "Copy failed — press and hold the text box to copy manually",
    "ja": "コピーできませんでした。テキストを長押しして手動でコピーしてください"
  },
  "modelsTitle": {
    "zh": "建议使用的 AI",
    "en": "Suggested AI tools",
    "ja": "おすすめのAI"
  },
  "modelsNote": {
    "zh": "请使用各家最新、最强的模型，并打开“深度思考/推理”模式（如有）。AI 也会出错，它的回答同样不能代替医生；不要上传身份证号等个人隐私信息。",
    "en": "Use the latest, most capable model each service offers, and turn on \"deep thinking / reasoning\" mode if available. AI can be wrong too and does not replace a doctor. Do not share personal identifiers such as ID numbers.",
    "ja": "各サービスの最新・最上位のモデルを使い、「深い思考／推論」モードがあればオンにしてください。AIも間違えることがあり、医師の代わりにはなりません。マイナンバーなどの個人情報は入力しないでください。"
  },
  "restart": {
    "zh": "重新选择",
    "en": "Start over",
    "ja": "やり直す"
  },
  "backToMap": {
    "zh": "返回修改",
    "en": "Back to edit",
    "ja": "戻って修正"
  },
  "footer": {
    "zh": "本工具为健康科普，不构成医疗建议。人体图形改编自 body-highlighter（MIT 许可）。",
    "en": "Health information only — not medical advice. Body diagram adapted from body-highlighter (MIT License).",
    "ja": "健康情報の提供のみを目的としており、医学的助言ではありません。人体図は body-highlighter（MIT License）を改変して使用しています。"
  },
  "copyright": {
    "zh": "© 2026 Raymond · MIT 许可证",
    "en": "© 2026 Raymond · MIT License",
    "ja": "© 2026 Raymond · MIT License"
  },
  "colon": {
    "zh": "：",
    "en": ": ",
    "ja": "："
  },
  "offlineReady": {
    "zh": "已保存离线版本，没有网络时也能打开",
    "en": "Saved for offline use — works without a connection",
    "ja": "オフライン用に保存済み。通信がなくても開けます"
  },
  "language": {
    "zh": "语言",
    "en": "Language",
    "ja": "言語"
  },
  "pictogramTargetNote": {
    "zh": "红圈：这个动作主要作用部位的示意",
    "en": "Red circle: roughly where this exercise mainly works",
    "ja": "赤い丸：この運動が主に働く部位の目安"
  },
  "muscleOn": {
    "zh": "肌肉位置示意",
    "en": "Where this muscle is",
    "ja": "筋肉の位置"
  }
};
