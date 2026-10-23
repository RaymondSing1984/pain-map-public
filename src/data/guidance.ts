// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { GuidanceGroup } from './types';

export const GUIDANCE: GuidanceGroup[] = [
  {
  "id": "headNeck",
  "title": {
    "zh": "头颈部疼痛：公认处理原则",
    "en": "Head and neck pain: accepted approach",
    "ja": "頭・首の痛み：一般的に推奨される対処"
  },
  "advice": {
    "zh": [
      "颈痛通常在数周内好转；紧张型头痛可持续数天。持续、改变或令人担心的头痛需要评估。",
      "在不明显加重疼痛的范围内保持颈部活动，可以尝试颈部柔韧性练习；热敷可能短期缓解不适。",
      "紧张型头痛的自我处理可包括规律睡眠、放松和管理压力。",
      "止痛药请按说明书或药师建议短期使用；每月服用单一成分止痛药（如布洛芬、对乙酰氨基酚）15 天以上，或复方止痛药、含可待因的药、曲坦类偏头痛药 10 天以上，持续超过 3 个月，反而可能导致头痛加重（药物过度使用性头痛）。",
      "颈痛数周仍不改善，或头痛模式、性质发生改变时，应就医；危险信号出现时按提示立即行动。"
    ],
    "en": [
      "Neck pain often improves within weeks; tension-type headache may last for days. Persistent, changed or concerning headaches need assessment.",
      "Keep your neck moving within a range that does not clearly worsen the pain, and try neck flexibility exercises; heat may ease discomfort in the short term.",
      "Self-care for tension-type headache may include regular sleep, relaxation and managing stress.",
      "Use painkillers short-term as directed on the leaflet or by a pharmacist. Taking simple painkillers (such as ibuprofen or paracetamol) on 15 or more days a month, or combination painkillers, codeine-containing products or triptans on 10 or more days a month, for over 3 months, can itself make headaches worse (medication-overuse headache).",
      "Seek care if neck pain does not improve after a few weeks or the pattern or nature of a headache changes. Act promptly on warning signs."
    ],
    "ja": [
      "首の痛みは数週間で改善することが多く、緊張型頭痛は数日続くことがあります。持続・変化する頭痛や心配な頭痛は診察を受けてください。",
      "痛みがはっきり悪化しない範囲で首を動かし続け、首の柔軟運動を試してみてください。温めると短期的に不快感が和らぐことがあります。",
      "緊張型頭痛のセルフケアには規則的な睡眠、リラックス、ストレスへの対処などがあります。",
      "痛み止めは添付文書や薬剤師の指示に従って短期間使います。単一成分の痛み止め（イブプロフェン、アセトアミノフェンなど）を月15日以上、または配合剤・コデイン入りの薬・トリプタン系の片頭痛薬を月10日以上、3か月を超えて使うと、かえって頭痛が悪化することがあります（薬剤の使用過多による頭痛＝薬物乱用頭痛）。",
      "首の痛みが数週間改善しない、頭痛のパターンや性質が変化した場合は受診し、危険なサインがあればその案内に従ってください。"
    ]
  },
  "sources": [
    "JOSPT Clinical Practice Guideline: Neck Pain (Blanpied et al., 2017) https://www.jospt.org/doi/10.2519/jospt.2017.0302",
    "NHS: Neck pain https://www.nhs.uk/conditions/neck-pain/",
    "NICE CG150: Headaches in over 12s (recommendations re-checked 2026-10-20) https://www.nice.org.uk/guidance/cg150/chapter/recommendations",
    "EFNS guideline on the treatment of tension-type headache (Bendtsen et al., 2010) https://pubmed.ncbi.nlm.nih.gov/20482606/"
  ]
},
  {
  "id": "shoulderArm",
  "title": {
    "zh": "肩臂疼痛：公认处理原则",
    "en": "Shoulder and arm pain: accepted approach",
    "ja": "肩・腕の痛み：一般的に推奨される対処"
  },
  "advice": {
    "zh": [
      "肩痛宜先明确情况，在可承受范围内保持轻柔活动；肩袖相关肩痛可采用循序渐进的运动，恢复时间因人而异。",
      "避免把手臂长期完全固定；暂时减少或调整过头动作，在可承受的范围内保持活动。",
      "练习若使症状加重、引起新的疼痛或让你感觉不适，请停止，并按危险信号提示寻求医疗帮助。",
      "肩痛越来越重、约 2 周仍不改善，或手臂、肩膀很难活动时，应就医评估；突发剧痛、明显变形或危险信号需更早就医。"
    ],
    "en": [
      "Have shoulder pain assessed and keep gently active within tolerance. Graduated exercise can be used for rotator-cuff-related pain; recovery time varies.",
      "Avoid keeping the arm completely still for long; reduce or modify overhead tasks for a while and keep moving within tolerable limits.",
      "Stop if an exercise worsens symptoms, causes new pain or makes you feel unwell. Follow the warning-sign advice to seek medical help.",
      "Seek assessment if shoulder pain worsens, does not improve after about 2 weeks, or makes the arm or shoulder very difficult to move. Sudden severe pain, deformity or warning signs need earlier care."
    ],
    "ja": [
      "肩の痛みは状態を確認し、無理のない範囲で軽く動かします。腱板関連の痛みには段階的な運動が用いられますが、回復期間には個人差があります。",
      "腕を長期間まったく動かさないのは避け、頭上の動作はしばらく減らす・工夫するなどして、耐えられる範囲で動かし続けます。",
      "症状の悪化、新たな痛み、体調不良が出たら中止し、危険なサインの案内に従って医療機関に相談してください。",
      "肩の痛みが悪化する、約2週間改善しない、腕や肩がとても動かしにくい場合は受診してください。突然の激痛、変形、危険なサインがあれば早めの対応が必要です。"
    ]
  },
  "sources": [
    "NHS: Shoulder pain https://www.nhs.uk/conditions/shoulder-pain/",
    "BESS/BOA Patient Care Pathway: Subacromial shoulder pain (Kulkarni R et al., Shoulder & Elbow 2015) https://journals.sagepub.com/doi/10.1177/1758573215576456",
    "Lewis J. Rotator cuff related shoulder pain: assessment, management and uncertainties. Man Ther 2016 https://pubmed.ncbi.nlm.nih.gov/27083390/"
  ]
},
  {
  "id": "elbowHand",
  "title": {
    "zh": "肘、腕、手疼痛：公认处理原则",
    "en": "Elbow, wrist and hand pain: accepted approach",
    "ja": "ひじ・手首・手の痛み：一般的に推奨される対処"
  },
  "advice": {
    "zh": [
      "网球肘和高尔夫球肘需调整诱发症状的活动；可以在专业人员指导下采用拉伸和前臂力量训练。",
      "网球肘（肘外侧痛）：一项针对持续超过 6 周的网球肘的随机试验显示，激素注射短期可能止痛，但长期恢复更差、复发更多，应谨慎考虑；这一结论不能直接套用到高尔夫球肘、腕管综合征等其他问题。",
      "重复工作时减少诱发症状的反复屈腕和用力抓握；办公工作安排短暂、频繁的休息。",
      "手部麻木、针刺感、夜间加重或拇指无力可能与腕管综合征有关。夜间手腕支具有时有帮助；持续或加重时应就医，不能凭手指分布自行确诊。"
    ],
    "en": [
      "Modify activities that provoke tennis or golfer’s elbow. Stretching and forearm strengthening may be used with professional guidance.",
      "Tennis elbow (outer elbow pain): in a randomised trial of tennis elbow lasting more than 6 weeks, steroid injections eased pain briefly but led to worse long-term recovery and more recurrence, so consider them carefully. This finding should not be assumed to apply to golfer’s elbow, carpal tunnel syndrome or other problems.",
      "Reduce symptom-provoking repetitive wrist bending and forceful gripping. Take short, frequent breaks during desk work.",
      "Hand numbness, tingling, worse symptoms at night or thumb weakness may occur with carpal tunnel syndrome. A night wrist splint may help; seek assessment for persistent or worsening symptoms rather than self-diagnosing from finger distribution."
    ],
    "ja": [
      "テニス肘やゴルフ肘では症状を誘発する活動を調整し、専門家の指導でストレッチや前腕の筋力強化を行うことがあります。",
      "テニス肘（ひじの外側の痛み）：6週間以上続くテニス肘を対象としたランダム化試験では、ステロイド注射は一時的に痛みを和らげましたが、長期的な回復が悪く再発が多くなりました。慎重に検討してください。この結果をゴルフ肘や手根管症候群など他の問題にそのまま当てはめることはできません。",
      "反復作業では症状を誘発する手首の曲げ伸ばしや強い握りを減らし、デスク作業では短い休憩をこまめに取ります。",
      "手のしびれやピリピリ感、夜間の悪化、親指の力の入りにくさは手根管症候群でみられます。夜間の装具が役立つ場合がありますが、持続・悪化する場合は指の分布だけで自己診断せず受診してください。"
    ]
  },
  "sources": [
    "JOSPT Clinical Practice Guideline: Lateral Elbow Pain (Lucado et al., 2022) https://www.jospt.org/doi/10.2519/jospt.2022.0302",
    "NHS: Tennis elbow https://www.nhs.uk/conditions/tennis-elbow/",
    "Coombes BK et al. JAMA 2013 (corticosteroid injection for lateral epicondylalgia) https://doi.org/10.1001/jama.2013.129",
    "AAOS Clinical Practice Guideline: Management of Carpal Tunnel Syndrome (2024, replaces 2016) https://www.aaos.org/aaos-home/newsroom/press-releases/carpal-tunnel-syndrome-aaos-updates-clinical-practice-guideline/"
  ]
},
  {
  "id": "chestAbdomen",
  "title": {
    "zh": "胸腹部疼痛：先排除内脏问题",
    "en": "Chest and abdominal pain: rule out organ problems first",
    "ja": "胸・お腹の痛み：まず内臓の病気を除外"
  },
  "advice": {
    "zh": [
      "胸痛和腹痛有多种原因，不能凭人体图判断是否来自肌肉。原因不明时应寻求医疗建议；出现危险信号时立即行动。",
      "胸部受伤或运动后出现的疼痛可能与扭拉伤有关，但起因、按压或活动反应都不能单独排除心肺等其他原因。",
      "已明确的扭拉伤：头几天避免热敷、按摩和诱发疼痛的活动；在疼痛不阻碍活动时逐步恢复轻柔活动，恢复训练的时间取决于损伤情况。",
      "原因不明、持续不改善或逐渐加重的胸腹痛应就医；不要为等待固定周数而推迟评估。"
    ],
    "en": [
      "Chest and abdominal pain have many causes. A body map cannot determine whether a muscle is responsible. Seek medical advice for unexplained pain and act immediately on warning signs.",
      "Pain after chest injury or exercise may involve a strain, but the trigger or response to pressure or movement does not alone exclude heart, lung or other causes.",
      "For an established sprain or strain, avoid heat, massage and provoking activities during the first few days. Resume gentle movement when pain no longer prevents it; return to training depends on the injury.",
      "Seek care for unexplained, persistent or worsening chest or abdominal pain. Do not wait for a fixed number of weeks before assessment."
    ],
    "ja": [
      "胸痛・腹痛には多くの原因があり、人体図では筋が原因か判断できません。原因不明の痛みは医療機関に相談し、危険なサインがあればすぐ対応してください。",
      "胸のけがや運動後の痛みは筋を傷めたためのこともありますが、きっかけや押す・動かす反応だけで心肺などの原因は除外できません。",
      "捻挫・肉離れと確認された場合は最初の数日、温熱・マッサージ・痛みを誘発する活動を避けます。痛みで妨げられなくなったら軽く動かし、運動再開はけがの状態に合わせます。",
      "原因不明・改善しない・悪化する胸痛や腹痛は受診し、一定の週数を待って評価を遅らせないでください。"
    ]
  },
  "sources": [
    "2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029",
    "NHS: Chest pain https://www.nhs.uk/conditions/chest-pain/"
  ]
},
  {
  "id": "back",
  "title": {
    "zh": "腰背痛：公认处理原则",
    "en": "Back pain: accepted approach",
    "ja": "腰・背中の痛み：一般的に推奨される対処"
  },
  "advice": {
    "zh": [
      "大多数腰背痛属于非特异性疼痛，并不严重，多数急性发作在数周内明显好转。",
      "运动应按能力、偏好和专业评估选择；下面只是动作资料，不必全部完成。通常不在非专科环境对腰痛常规拍片或 MRI，是否检查由医生判断。",
      "在可承受的范围内保持日常活动，避免长期卧床；出现新痛、明显加重或危险信号时按本页提示处理。",
      "热敷可短期缓解部分腰痛；慢性腰痛可考虑运动等非药物处理，具体方式按能力和专业建议选择。",
      "如考虑用药，请先咨询药师或医生（口服抗炎药的禁忌见页面下方“用药安全”）。英国 NICE 不推荐单用对乙酰氨基酚治疗腰痛；不能使用抗炎药时，应由医生决定替代方案。",
      "持续腰痛可在专业人员帮助下结合活动和心理应对方法；心理支持不是否定疼痛。",
      "腰痛自行处理数周仍不改善、影响日常生活或令人担心时，应就医；麻木、无力等危险信号按本页提示更早处理。"
    ],
    "en": [
      "Most back pain is non-specific and not serious; most acute episodes improve a lot within a few weeks.",
      "Choose exercise according to ability, preferences and professional assessment; the exercises below are reference material, not a requirement to do them all. Routine imaging for low back pain is generally not offered in non-specialist care; a clinician decides when it is needed.",
      "Continue daily activities within tolerance and avoid prolonged bed rest. Follow this page’s advice for new pain, marked worsening or warning signs.",
      "Heat may give short-term relief for some back pain. Exercise and other non-drug approaches may be considered for chronic low back pain, selected for ability and professional advice.",
      "If you are thinking of taking medicine, ask a pharmacist or doctor first (see \"Medicine safety\" below for who should not take anti-inflammatory tablets). The UK NICE guideline does not recommend paracetamol alone for low back pain; if you cannot take anti-inflammatories, a doctor should decide on an alternative.",
      "Persistent back pain may be managed with activity and psychological coping approaches supported by professionals; psychological support does not dismiss the pain.",
      "Seek care if back pain does not improve after a few weeks, affects daily life or concerns you. Follow the warning-sign advice sooner for numbness, weakness or other concerning symptoms."
    ],
    "ja": [
      "腰や背中の痛みの多くは非特異的で深刻なものではなく、急な痛みの多くは数週間で大きく改善します。",
      "能力・好み・専門家の評価に合わせて運動を選び、以下の資料を全部行う必要はありません。通常、非専門の診療で腰痛の画像検査を一律には行わず、必要性は医師が判断します。",
      "無理のない範囲で日常活動を続け、長い寝たきりを避けます。新たな痛み・明らかな悪化・危険なサインは本ページの案内に従ってください。",
      "温めると一部の腰痛が短期的に和らぐことがあります。慢性腰痛では運動など薬以外の対処を、能力と専門家の助言に合わせて選びます。",
      "薬を使う場合は、まず薬剤師か医師に相談を（飲み薬の消炎鎮痛薬が適さない人はページ下の「薬の安全」を参照）。英国NICEは腰痛にアセトアミノフェン単独の使用を推奨していません。消炎鎮痛薬が使えない場合の代わりの薬は医師に決めてもらってください。",
      "長引く腰痛では専門家の支援のもと、活動と心理的な対処法を組み合わせることがあります。心理的支援は痛みを否定するものではありません。",
      "腰痛が数週間改善しない、日常生活に支障がある、心配な場合は受診してください。しびれ・脱力など危険なサインがあれば本ページの案内に従って早めに対応します。"
    ]
  },
  "sources": [
    "NICE NG59: Low back pain and sciatica in over 16s (2016, updated 2020) https://www.nice.org.uk/guidance/ng59",
    "ACP Clinical Practice Guideline: Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain (2017) https://www.acpjournals.org/doi/10.7326/M16-2367",
    "WHO guideline for non-surgical management of chronic primary low back pain in adults (2023) https://www.who.int/publications/i/item/9789240081789",
    "Lancet Low Back Pain Series (2018), paper 2: Foster NE et al. Prevention and treatment of low back pain. Lancet 2018;391:2368-83 https://doi.org/10.1016/S0140-6736(18)30489-6"
  ]
},
  {
  "id": "hipThigh",
  "title": {
    "zh": "髋部与大腿疼痛：公认处理原则",
    "en": "Hip and thigh pain: accepted approach",
    "ja": "股関節・太ももの痛み：一般的に推奨される対処"
  },
  "advice": {
    "zh": [
      "髋部疼痛可先调整诱发不适的活动，在能承受的范围内保持活动；是否进行特定力量训练，应结合病因和专业评估。",
      "已诊断的臀肌腱病：LEAP 随机试验中，负荷管理教育加运动在 8 周时的疼痛和整体改善优于激素注射；52 周时整体改善仍更好，但疼痛程度无明显组间差别。这不能用于自行确诊髋外侧疼痛。",
      "一项研究支持专业评估为长期内收肌相关腹股沟痛的运动员采用主动训练；不能泛化为所有腹股沟痛。",
      "45 岁及以上、活动相关关节痛、无晨僵或晨僵不超过 30 分钟，是医生考虑骨关节炎的临床条件之一，不是自行确诊规则。治疗可包括适合个人的运动，超重者同时考虑体重管理。",
      "大腿肌肉拉伤初期应保护伤处、减少诱发症状的活动；疼痛不再阻碍活动时，逐步恢复轻柔活动。"
    ],
    "en": [
      "Modify activities that provoke hip pain and remain active within tolerance. Specific strengthening depends on the cause and professional assessment.",
      "For diagnosed gluteal tendinopathy, the LEAP trial found education plus exercise better than steroid injection for pain and global improvement at 8 weeks; at 52 weeks global improvement remained better, but pain intensity was not clearly different. This does not diagnose outer-hip pain.",
      "A study supports active training in athletes with clinically assessed long-standing adductor-related groin pain; this does not apply to all groin pain.",
      "Age 45 or over, activity-related joint pain and no morning stiffness or stiffness lasting no more than 30 minutes are clinical criteria used when considering osteoarthritis, not a self-diagnosis rule. Care may include tailored exercise and weight management when overweight.",
      "Protect a thigh strain and reduce provoking activity initially; resume gentle movement as pain permits."
    ],
    "ja": [
      "股関節の痛みでは不快感を誘発する活動を調整し、無理のない範囲で動きます。特定の筋力強化は原因と専門家の評価に合わせます。",
      "診断された殿筋腱障害のLEAP試験では、教育と運動は8週時点の痛みと全体的改善で注射を上回り、52週でも全体的改善は良好でしたが、痛みの強さに明確な差はありませんでした。股関節外側痛の自己診断には使えません。",
      "研究は、長期の内転筋関連鼠径部痛と評価されたスポーツ選手への能動的トレーニングを支持します。すべての鼠径部痛には一般化できません。",
      "45歳以上で活動に伴う関節痛があり、朝のこわばりがないか30分以内というのは、医師が変形性関節症を考える際の条件で、自己診断の規則ではありません。個別の運動や、過体重の場合の体重管理が対処に含まれます。",
      "太ももの肉離れの初期は患部を保護して症状を誘発する活動を減らし、痛みで妨げられなくなったら軽い動きを戻します。"
    ]
  },
  "sources": [
    "Doha agreement meeting on terminology and definitions in groin pain in athletes (BJSM 2015) — terminology https://bjsm.bmj.com/content/49/12/768",
    "Hölmich P et al. Effectiveness of active physical training as treatment for long-standing adductor-related groin pain in athletes. Lancet 1999 https://pubmed.ncbi.nlm.nih.gov/9989713/",
    "Mellor R et al. Education plus exercise versus corticosteroid injection use versus a wait and see approach on global outcome and pain from gluteal tendinopathy (LEAP trial), BMJ 2018;361:k1662 https://www.bmj.com/content/361/bmj.k1662",
    "NICE NG226: Osteoarthritis in over 16s (2022) https://www.nice.org.uk/guidance/ng226"
  ]
},
  {
  "id": "knee",
  "title": {
    "zh": "膝痛：公认处理原则",
    "en": "Knee pain: accepted approach",
    "ja": "ひざの痛み：一般的に推奨される対処"
  },
  "advice": {
    "zh": [
      "已评估为髌股疼痛时，共识推荐结合髋部和膝部运动。爬楼、深蹲、跑跳等可诱发症状，活动安排需个别调整。",
      "膝部训练应结合专业评估选择局部力量和有氧运动；下方是动作资料，不是必须全部完成的处方。症状加重或出现新痛时停止，肿胀或危险信号按提示就医。",
      "医生可结合年龄、活动相关痛和晨僵情况评估膝骨关节炎；不能只凭症状自行确诊。适合个人的运动是核心处理，超重者考虑体重管理；需要药物时先咨询医生或药师，NICE 推荐膝骨关节炎可用外用抗炎药。",
      "软组织扭伤最初 2–3 天可按 NHS 的保护、休息、隔布冷敷、加压、抬高建议处理；疼痛不阻碍活动后逐步恢复活动。明显肿胀、不能负重或危险信号应先评估。",
      "受伤后迅速肿胀、卡住、打软腿或无法负重，应就医。"
    ],
    "en": [
      "For assessed patellofemoral pain, consensus recommends combined hip and knee exercise. Stairs, squatting, running and jumping can provoke symptoms, so adapt activity individually.",
      "Choose knee strengthening and aerobic exercise after assessment. The movements below are reference material, not a prescription to complete them all. Stop for worsening symptoms or new pain, and seek care for swelling or warning signs.",
      "A clinician can assess knee osteoarthritis using age, activity-related pain and morning stiffness; do not self-diagnose. Tailored exercise is central, with weight management when overweight. Ask a clinician or pharmacist about medicine; NICE recommends topical NSAIDs for knee osteoarthritis.",
      "For the first 2–3 days after a soft-tissue sprain, NHS advice includes protection, rest, wrapped ice, compression and elevation. Resume movement as pain permits; marked swelling, inability to bear weight or warning signs need assessment.",
      "See a doctor if the knee swells quickly after an injury, locks, gives way, or you cannot bear weight."
    ],
    "ja": [
      "膝蓋大腿痛と評価された場合、合意文書は股関節と膝の運動の併用を勧めています。階段・深いスクワット・走る・跳ぶなどは症状を誘発する場合があり、個別に調整します。",
      "評価に応じてひざの筋力・有酸素運動を選びます。以下は全種目を行う処方ではありません。症状の悪化や新たな痛みでは中止し、腫れや危険なサインは案内に従って受診してください。",
      "医師は年齢・活動時痛・朝のこわばりなどで変形性膝関節症を評価します。自己診断は避け、個別の運動と過体重の場合の体重管理を行い、薬は医師や薬剤師に相談します。NICEは膝の変形性関節症に外用NSAIDsを推奨しています。",
      "軟部組織の捻挫の最初の2〜3日は、NHSでは保護・休息・布越しの冷却・圧迫・挙上を勧めています。痛みで妨げられなくなったら動きを戻し、強い腫れや荷重不能、危険なサインは先に評価を受けてください。",
      "けがの後すぐ腫れた、引っかかる、膝くずれがある、体重をかけられない場合は受診してください。"
    ]
  },
  "sources": [
    "JOSPT Clinical Practice Guideline: Patellofemoral Pain (Willy et al., 2019) https://www.jospt.org/doi/10.2519/jospt.2019.0302",
    "2016 Patellofemoral pain consensus statement, part 2: recommended physical interventions (Crossley et al., BJSM 2016;50:844-52) https://doi.org/10.1136/bjsports-2016-096268",
    "NICE NG226: Osteoarthritis in over 16s (2022) https://www.nice.org.uk/guidance/ng226",
    "Dubois B, Esculier JF. Soft-tissue injuries simply need PEACE and LOVE. BJSM 2020 https://bjsm.bmj.com/content/54/2/72"
  ]
},
  {
  "id": "legFoot",
  "title": {
    "zh": "小腿与足部疼痛：公认处理原则",
    "en": "Lower leg and foot pain: accepted approach",
    "ja": "すね・ふくらはぎ・足の痛み：一般的に推奨される対処"
  },
  "advice": {
    "zh": [
      "足底筋膜炎可采用相应拉伸、支撑性鞋和鞋垫等简单处理。AAOS 报道超过九成患者在开始简单治疗后 10 个月内改善；这不是个人恢复期限。",
      "已评估的跟腱病可采用小腿力量训练。跟腱病分中段（非止点）和止点两类，离心训练主要对中段问题有帮助；做法不对可能损伤跟腱，开始时应在物理治疗师指导下进行。不能把研究中的 12 周方案用于所有跟腱痛。",
      "踝关节扭伤：在可承受的范围内尽早负重行走。2 级扭伤可用助行靴或护踝等可拆卸支具支撑，3 级扭伤可能需要短期石膏或石膏支具 10–14 天，之后要尽早结束固定以免僵硬。康复中做平衡训练；保持肌力、平衡和柔韧性有助预防再次扭伤。",
      "跑步引起的小腿前侧痛：先减量，再循序渐进恢复；骨头上一个点持续压痛要排除疲劳性骨折。",
      "走一段路就小腿痛、休息后缓解（尤其吸烟或糖尿病患者），可能是血液循环问题，应就医。"
    ],
    "en": [
      "Plantar fasciitis may be managed with appropriate stretches, supportive footwear and inserts. AAOS reports improvement within 10 months of simple treatment in over 90% of patients; this is not an individual deadline.",
      "Assessed Achilles tendinopathy may be managed with calf strengthening. There are two types, midportion (noninsertional) and insertional; eccentric strengthening mainly helps midportion problems. Done incorrectly it can damage the tendon, so start under the supervision of a physical therapist. Do not apply a study’s 12-week regimen to all Achilles pain.",
      "Ankle sprain: start walking on it early within comfort. A grade 2 sprain can be supported with a removable walking boot or ankle brace; a grade 3 sprain may need a short leg cast or cast-brace for 10–14 days, then immobilization should end early to avoid stiffness. Include balance training in rehabilitation; keeping good strength, balance and flexibility helps prevent further sprains.",
      "Shin pain from running: cut back, then return gradually; constant tenderness on one spot of the bone needs a stress fracture ruled out.",
      "Calf pain that comes on after walking a certain distance and eases with rest (especially in smokers or people with diabetes) may be a circulation problem — see a doctor."
    ],
    "ja": [
      "足底腱膜炎では適切なストレッチや支えのある靴・中敷きなどを用います。AAOSでは9割以上が簡単な治療開始後10か月以内に改善としていますが、個人の期限ではありません。",
      "評価されたアキレス腱症では下腿の筋力強化を用います。アキレス腱症には中央部（非付着部）と付着部の2種類があり、エキセントリック運動は主に中央部の問題に役立ちます。やり方を誤ると腱を傷めることがあるため、最初は理学療法士の指導のもとで行います。研究の12週間の計画をすべてのアキレス腱の痛みに当てはめないでください。",
      "足首の捻挫：無理のない範囲で早めに体重をかけて歩きます。2度の捻挫は歩行用ブーツや足首装具など取り外せる装具で支え、3度の捻挫は10〜14日の短いギプスやギプス装具が必要なことがあり、その後はこわばりを防ぐため早めに固定を終えます。リハビリにはバランス練習を含め、筋力・バランス・柔軟性を保つことが再発予防に役立ちます。",
      "ランニングによるすねの痛み：まず量を減らし、少しずつ戻します。骨の一点を押すと痛むのが続く場合は疲労骨折を除外する必要があります。",
      "ある程度歩くとふくらはぎが痛み、休むと治まる場合（特に喫煙者や糖尿病の人）は血流の問題の可能性があり受診してください。"
    ]
  },
  "sources": [
    "JOSPT Clinical Practice Guideline: Heel Pain – Plantar Fasciitis, revision (Koc et al., 2023) https://www.jospt.org/doi/10.2519/jospt.2023.0303",
    "JOSPT Clinical Practice Guideline: Achilles Pain, Stiffness, and Muscle Power Deficits – Midportion Achilles Tendinopathy, revision 2024 (Chimenti et al., J Orthop Sports Phys Ther 2024;54(12):CPG1-CPG32, doi:10.2519/jospt.2024.0302; midportion only) https://www.jospt.org/doi/10.2519/jospt.2024.0302",
    "JOSPT Clinical Practice Guideline: Ankle Stability and Movement Coordination Impairments – Lateral Ankle Ligament Sprains, revision (Martin et al., 2021) https://www.jospt.org/doi/10.2519/jospt.2021.0302",
    "Ottawa Ankle Rules (Stiell IG et al., Ann Emerg Med 1992) https://pubmed.ncbi.nlm.nih.gov/1554175/"
  ]
},
];

export const GUIDANCE_MAP = Object.fromEntries(GUIDANCE.map(g => [g.id, g])) as Record<string, GuidanceGroup>;

export const MED_SAFETY_SOURCES: string[] = [
  'FDA Drug Safety Communication: FDA recommends avoiding use of NSAIDs in pregnancy at 20 weeks or later because they can result in low amniotic fluid (2020) https://www.fda.gov/drugs/drug-safety-and-availability/fda-recommends-avoiding-use-nsaids-pregnancy-20-weeks-or-later-because-they-can-result-low-amniotic',
  'NHS: Ibuprofen for adults https://www.nhs.uk/medicines/ibuprofen-for-adults/',
  'NHS: Paracetamol for adults https://www.nhs.uk/medicines/paracetamol-for-adults/',
  'MHRA Drug Safety Update: Fluoroquinolone antibiotics: must now only be prescribed when other commonly recommended antibiotics are inappropriate (2024) https://www.gov.uk/drug-safety-update/fluoroquinolone-antibiotics-must-now-only-be-prescribed-when-other-commonly-recommended-antibiotics-are-inappropriate',
  'NHS inform: Non-steroidal anti-inflammatory drugs (NSAIDs) safety, precautions and interactions https://www.nhsinform.scot/tests-and-treatments/medicines-and-medical-aids/types-of-medicine/nsaids/',
];
