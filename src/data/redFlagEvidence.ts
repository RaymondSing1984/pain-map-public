// 危险信号的逐条出处：RED_FLAGS 每一条（redFlags.ts）对应一组 Citation。
//
// 规则与 evidence.ts 相同（2026-10-20）：网页摘录逐字，链接直达原句；书籍精确到 章 › 节 › 表格行/段落，
// 附原句，不写页码。support 如实标注，危险信号的具体时限（“当天”“6 小时”“72 小时”等）、
// 分级（急救/当天/数天内）多数是本项目据来源综合确定的，来源只给出“立即就医”“紧急”等级别时标为部分支持。
// Magee 书籍原句取自笔记本中的电子文本（无页码、为出版前校样），核对方法见
// audits/evidence-trace-2026-10-20/red-flags.md。
import type { BookLocator, Citation, L } from './types';

const n = (zh: string, en: string, ja: string): L => ({ zh, en, ja });

const M = 'magee-opa-7';
const T36 = (row: string): BookLocator => ({
  chapter: 'Chapter 3 Cervical Spine', section: 'Patient History',
  item: `Table 3.6 Warning Signs and Symptoms of Serious Cervical Spine Disorders (Red Flags) — row “${row}”`,
});
const T81 = (row: string): BookLocator => ({
  chapter: 'Chapter 8 Thoracic (Dorsal) Spine', section: 'Patient History',
  item: `Table 8.1 Thoracic Spine and Rib Cage Red Flags — row “${row}”`,
});
const T82 = (row: string): BookLocator => ({
  chapter: 'Chapter 8 Thoracic (Dorsal) Spine', section: 'Patient History',
  item: `Table 8.2 Chest Pain Patterns — row “${row}”`,
});
const T98 = (col: string): BookLocator => ({
  chapter: 'Chapter 9 Lumbar Spine', section: 'Patient History',
  item: `Table 9.8 Indications of Serious Spinal Pathology — column “${col}”`,
});
const BOX1: BookLocator = {
  chapter: 'Chapter 1 Principles and Concepts', section: 'Examination Principles',
  item: 'Box “Red Flags in Examination Indicating the Need for Medical Consultation”',
};

/** 书中没有对应内容时的统一说明：笔记本电子文本只到第 11 章（髋）中段 */
const NO_BOOK_LOWER_LIMB = n(
  '笔记本中的 Magee 电子文本止于第 11 章（髋）中段，没有膝、小腿踝足章节，本条未能在书中核对。',
  'The Magee e-text in the notebook stops partway through Chapter 11 (Hip) and has no knee or lower leg/ankle/foot chapters, so this item could not be checked in the book.',
  'ノートブックのMagee電子テキストは第11章（股関節）の途中までで、膝・下腿・足の章がないため、本書では照合できませんでした。',
);

export const RED_FLAG_EVIDENCE: Record<string, Citation[]> = {
  // ---------- 全身通用：立即急救 ----------
  chestPain: [
    { support: 'direct', source: 'nhs-chest', locator: 'Immediate action required: Call 999 if', quote: 'you get sudden pain or discomfort in your chest that does not go away' },
    { support: 'direct', source: 'nhs-chest', locator: 'Immediate action required: Call 999 if', quote: 'you get pain that spreads to your left or right arm, or your neck, jaw, stomach or back' },
    { support: 'direct', source: 'nhs-chest', locator: 'Immediate action required: Call 999 if', quote: 'you have chest pain and you feel sweaty, sick, light headed or short of breath' },
    { support: 'partial', source: M, book: T81('Myocardial infarction'), quote: 'Pallor, sweating, dyspnea, nausea, or palpitations',
      note: n('临床检查用红旗表，支持胸痛伴出汗、气短、恶心。最后一句“女性、老年人和糖尿病患者可能只表现为气短、乏力、恶心或上腹不适”在本次核对的来源中未找到原文。', 'A clinician red-flag table supporting chest pain with sweating, breathlessness and nausea. The last sentence (women, older people and people with diabetes may have only breathlessness, tiredness, nausea or upper-belly discomfort) was not found in the sources checked.', '臨床用のレッドフラッグ表で、胸痛と発汗・息切れ・吐き気を支持します。最後の一文（女性・高齢者・糖尿病の人は息切れ、だるさ、吐き気、みぞおちの不快感だけのことがある）は照合した資料に見つかりませんでした。') },
  ],
  strokeSigns: [
    { support: 'direct', source: 'nhs-stroke', locator: 'Check for signs of a stroke', quote: 'one side of your face may droop (fall) and it might be hard to smile' },
    { support: 'direct', source: 'nhs-stroke', locator: 'Other symptoms of a stroke', quote: 'weakness or numbness down 1 side of your body' },
    { support: 'direct', source: 'nhs-stroke', locator: 'Other symptoms of a stroke', quote: 'blurred vision or loss of sight in 1 or both eyes' },
    { support: 'partial', source: 'nhs-stroke', locator: 'Other symptoms of a stroke', quote: 'feeling dizzy or falling over',
      note: n('NHS 列出头晕或跌倒；“看东西重影”未在此页列出，见下一条书籍出处。', 'NHS lists feeling dizzy or falling over; double vision is not listed on this page — see the book entry below.', 'NHSはめまいや転倒を挙げています。物が二重に見えることはこのページになく、下の書籍の出典を参照してください。') },
    { support: 'partial', source: M, book: T36('Vertebral artery insufficiency'), quote: 'Diplopia (double vision)',
      note: n('书中把复视、共济失调、头晕列为椎动脉供血不足的警示信号（颈椎检查语境），不是卒中自查清单。', 'The book lists double vision, ataxia and dizziness as warning signs of vertebral artery insufficiency in a neck examination — not a stroke checklist.', '本書は複視・運動失調・めまいを頸椎診察での椎骨動脈循環不全の警告サインとして挙げており、脳卒中のチェックリストではありません。') },
  ],
  thunderclap: [
    { support: 'direct', source: 'nhs-sah', locator: 'Immediate action required: Call 999 if', quote: 'gets a sudden headache that is extremely painful and does not go away' },
    { support: 'partial', source: 'nice-cg150', locator: 'Recommendation 1.1.1 (Assessment)', anchor: 'cg150-1_1_1', quote: 'headache reaching maximum intensity within 5 minutes',
      note: n('NICE 的标准是 5 分钟内达到最痛，比本条的“几秒到一分钟”更宽。', 'NICE uses peak intensity within 5 minutes — wider than the "seconds to a minute" given here.', 'NICEの基準は5分以内にピークに達することで、この項目の「数秒〜1分」より幅があります。') },
  ],
  feverStiffNeck: [
    { support: 'direct', source: 'nhs-meningitis', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'has a stiff neck and cannot look at bright lights' },
    { support: 'direct', source: 'nhs-meningitis', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'has a rash that does not fade when you press it' },
    { support: 'partial', source: 'nhs-meningitis', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'has a very high or very low temperature, feels hot or cold to the touch, or is shivery',
      note: n('NHS 把发热（或体温过低）、颈部僵硬、不褪色皮疹分别列为急救指征；本条把“头痛或颈痛伴发热和颈部僵硬”合并为一条。', 'NHS lists fever (or a very low temperature), a stiff neck and a non-fading rash as separate emergency signs; this item combines headache or neck pain with fever and a stiff neck.', 'NHSは発熱（または低体温）、首のこわばり、消えない発疹を別々の救急サインとして挙げています。この項目は頭痛・首の痛みに発熱と首のこわばりを組み合わせています。') },
  ],
  caudaEquina: [
    { support: 'direct', source: 'nhs-back', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'a loss of feeling around your genitals or anus' },
    { support: 'direct', source: 'nhs-back', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'changes in your bladder or bowels, such as difficulty peeing, or peeing or pooing yourself' },
    { support: 'direct', source: 'nhs-back', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'pain, tingling, weakness or numbness in both legs' },
    { support: 'direct', source: 'nhs-back', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'not being able to get or keep an erection, or not being able to orgasm' },
    { support: 'partial', source: M, book: T98('Cauda Equina Syndrome/Widespread Neurological Disorder'), quote: 'Saddle anesthesia about the anus, perineum, or genitals',
      note: n('书中同列排尿困难、肛门括约肌张力丧失或大便失禁；“大腿内侧麻木”“单腿症状伴上述任一项”是本项目的补充。', 'The same column lists difficulty with micturition and loss of anal sphincter tone or faecal incontinence; "inner thighs" and "one leg with any of the above" are this project’s additions.', '同じ列に排尿困難、肛門括約筋の緊張低下・便失禁も挙げられています。「太ももの内側」「片脚の症状に上記のいずれかを伴う」は本プロジェクトの追加です。') },
  ],
  rapidWeakness: [
    { support: 'partial', source: M, book: T98('Cauda Equina Syndrome/Widespread Neurological Disorder'), quote: 'Widespread (>1 nerve root) or progressive motor weakness in the legs or gait disturbance',
      note: n('支持双腿进行性无力或步态障碍为严重脊柱病变信号；“数小时到数天内迅速加重”和“手臂”未写明。', 'Supports progressive leg weakness or gait disturbance as a sign of serious spinal pathology; it does not state "rapidly over hours to days" or mention the arms.', '両脚の進行性の脱力や歩行障害を重い脊椎疾患のサインとして支持しますが、「数時間〜数日で急速に」や腕については書かれていません。') },
    { support: 'partial', source: 'nice-ng234', locator: 'Recommendation 1.3.2', anchor: 'ng234-1_3_2', quote: 'Treat this as an oncological emergency.',
      note: n('NICE 要求已知或曾患癌症者出现脊髓压迫症状（肢体无力、行走困难等）时立即联系 MSCC 协调员，按肿瘤急症处理，支持括号中的“尤其有癌症病史”。', 'NICE says that in someone with past or current cancer, symptoms of cord compression (such as limb weakness or difficulty walking) need immediate contact with the MSCC coordinator as an oncological emergency — supporting "especially with a history of cancer".', 'NICEは、がんの既往・治療中の人に脊髄圧迫の症状（手足の脱力、歩行困難など）があれば腫瘍救急として直ちに連絡するよう求めており、「特にがんの既往がある場合」を支持します。') },
  ],
  majorTrauma: [
    { support: 'partial', source: 'nhs-back', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'it started after a serious accident, such as a car accident',
      note: n('NHS 腰痛页把严重事故后的疼痛列为急救指征；高处坠落、挤压伤是本项目的举例。', 'The NHS back pain page lists pain after a serious accident as an emergency; falls from height and crush injuries are this project’s examples.', 'NHSの腰痛のページは重大な事故後の痛みを救急としています。高所からの転落や挟まれ事故は本プロジェクトの例示です。') },
    { support: 'direct', source: 'nhs-broken-wrist', locator: 'Immediate action required: Go to A&E or call 999 if', quote: 'your arm or wrist has changed colour, shape or is at an odd angle' },
    { support: 'partial', source: 'nhs-broken-ankle', locator: 'Immediate action required: Go to A&E if', quote: 'your ankle is at an odd angle',
      note: n('NHS 分部位（手臂/手腕、踝）列出畸形需急诊；“完全不能活动”为本项目概括。', 'NHS lists deformity as an A&E reason for each body part (arm/wrist, ankle); "unable to move it at all" is this project’s summary.', 'NHSは部位ごと（腕・手首、足首）に変形を救急受診の理由として挙げています。「まったく動かせない」は本プロジェクトのまとめです。') },
  ],
  pe: [
    { support: 'direct', source: 'nhs-pe', locator: 'Symptoms of a pulmonary embolism', quote: 'difficulty breathing that comes on suddenly' },
    { support: 'direct', source: 'nhs-pe', locator: 'Symptoms of a pulmonary embolism', quote: 'chest pain that\'s worse when you breathe in' },
    { support: 'direct', source: 'nhs-pe', locator: 'Symptoms of a pulmonary embolism', quote: 'You may also have pain, redness and swelling in one of your legs (usually the calf).' },
    { support: 'partial', source: 'nhs-pe', locator: 'Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if', quote: 'you\'re coughing up blood',
      note: n('NHS 把单纯咳血列为“紧急就诊/111”，严重呼吸困难或胸痛才是 999；本条将其一并列为急救。', 'NHS puts coughing up blood alone under urgent GP/111 and severe breathlessness or chest pain under 999; this item treats all of them as an emergency.', 'NHSは喀血だけなら緊急受診・111、強い息苦しさや胸痛は999としています。この項目はすべて救急としています。') },
  ],
  acuteAbdomen: [
    { support: 'direct', source: 'nhs-stomach', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'it hurts when you touch your stomach' },
    { support: 'direct', source: 'nhs-stomach', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'you\'re vomiting blood or your vomit looks like ground coffee' },
    { support: 'direct', source: 'nhs-stomach', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'your poo is bloody or black and sticky and extremely smelly' },
    { support: 'partial', source: 'nhs-stomach', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'you cannot poo or fart',
      note: n('NHS 单列“排不出大便或排气”；“腹胀、反复呕吐”和“晕厥”未在此列表中逐字出现。', 'NHS lists not being able to poo or fart; a swollen belly, repeated vomiting and fainting are not listed word for word here.', 'NHSは便やおならが出ないことを挙げています。お腹の張り、繰り返す嘔吐、失神はこの一覧に同じ言葉では載っていません。') },
  ],
  rhabdo: [
    { support: 'direct', source: 'medlineplus-rhabdo', locator: 'Symptoms', quote: 'Dark, red, or cola-colored urine' },
    { support: 'direct', source: 'medlineplus-rhabdo', locator: 'Symptoms', quote: 'Decreased urine output' },
    { support: 'partial', source: 'medlineplus-rhabdo', locator: 'Causes', quote: 'Severe exertion, such as marathon running or calisthenics',
      note: n('MedlinePlus 列出剧烈运动、挤压伤、极端体温等原因，并建议出现症状时联系医生；“需要及时就医”的急救级别和“尿色正常不能排除”是本项目的保守表述。', 'MedlinePlus lists severe exertion, crush injuries and extremes of body temperature as causes and says to contact a provider with symptoms; the emergency level and "normal-coloured urine does not rule it out" are this project’s cautious wording.', 'MedlinePlusは激しい運動、挟まれ外傷、極端な体温などを原因に挙げ、症状があれば受診するよう述べています。救急の扱いと「尿の色が正常でも否定できない」は本プロジェクトの慎重な表現です。') },
  ],
  softTissueInfection: [
    { support: 'direct', source: 'nhs-nf', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'you have a cut or wound, or red or swollen area of skin, that is much more painful than you would expect' },
    { support: 'direct', source: 'nhs-nf', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'you have black, purple or grey blotches or blisters near a cut or wound, or a red or swollen area of skin' },
    { support: 'partial', source: 'nhs-nf', locator: 'Symptoms of necrotising fasciitis', quote: 'Symptoms of necrotising fasciitis can develop quickly within hours or over a few days.',
      note: n('NHS 说明症状可在数小时到数天内发展；“数小时内明显扩大”是本项目的具体化。', 'NHS says symptoms can develop within hours or over a few days; "clearly bigger within hours" is this project’s specific wording.', 'NHSは症状が数時間〜数日で進むとしています。「数時間で明らかに広がる」は本プロジェクトの具体化です。') },
  ],
  hotJoint: [
    { support: 'direct', source: 'nhs-septic', locator: 'Symptoms of septic arthritis', quote: 'hot, swollen or red skin over the affected joint' },
    { support: 'direct', source: 'nhs-septic', locator: 'Symptoms of septic arthritis', quote: 'not being able to move or put weight on the affected joint' },
    { support: 'partial', source: 'nhs-septic', locator: 'Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if', quote: 'you have pain in a joint and feel generally unwell and have a high temperature, or feel hot, cold or shivery',
      note: n('NHS 建议紧急就诊（当天/111）；“发热或人工关节时去急诊”是本项目追加的更高级别。此页把人工关节列为危险因素，但没有把它列为去急诊的指征。', 'NHS advises an urgent GP appointment or 111; "go to the emergency department with fever or an artificial joint" is this project’s stricter step. The page lists an artificial joint as a risk factor, not as a reason to go to A&E.', 'NHSは緊急受診または111を勧めています。「発熱や人工関節なら救急外来」は本プロジェクトのより厳しい段階です。このページは人工関節を危険因子として挙げていますが、救急受診の基準にはしていません。') },
  ],
  // ---------- 全身通用：尽快就医 ----------
  systemic: [
    { support: 'direct', source: M, book: T36('Infection'), quote: 'Fever, chills, night sweats' },
    { support: 'direct', source: M, book: T36('Neoplasm (cancer)'), quote: 'Unexplained weight loss' },
    { support: 'partial', source: 'nhs-back', locator: 'Non-urgent advice: See a GP if', quote: 'you\'ve lost weight without trying to',
      note: n('NHS 腰痛页把体重下降列为“看全科医生”，把发热寒战列为紧急就诊。', 'The NHS back pain page lists weight loss under "see a GP" and feeling hot, cold or shivery under urgent care.', 'NHSの腰痛のページは体重減少を「GP受診」、発熱・寒気を緊急受診としています。') },
  ],
  cancerHistory: [
    { support: 'direct', source: M, book: T36('Neoplasm (cancer)'), quote: 'Previous history of cancer' },
    { support: 'partial', source: 'nice-ng234', locator: 'Recommendation 1.3.1, Box 1', anchor: 'ng234-1_3_1', quote: 'past or current diagnosis of cancer',
      note: n('NICE 针对的是背部/颈部疼痛提示脊柱转移；本条的“任何部位的新发持续疼痛”比它更宽。', 'NICE is about back or neck pain suggesting spinal metastases; "new pain anywhere that does not go away" here is broader.', 'NICEは脊椎転移を示す背中・首の痛みが対象で、この項目の「どこかの続く新しい痛み」はそれより広い表現です。') },
  ],
  spinalMets: [
    { support: 'direct', source: 'nice-ng234', locator: 'Recommendation 1.3.1, Box 1', anchor: 'ng234-1_3_1', quote: 'night-time back pain disturbing sleep' },
    { support: 'direct', source: 'nice-ng234', locator: 'Recommendation 1.3.1, Box 1', anchor: 'ng234-1_3_1', quote: 'severe unremitting back pain' },
    { support: 'partial', source: 'nice-ng234', locator: 'Recommendation 1.3.3', anchor: 'ng234-1_3_3', quote: 'Seek advice through the MSCC coordinator (within 24 hours)',
      note: n('NICE 要求 24 小时内经专科协调员咨询；有脊髓压迫症状（行走困难、肢体无力麻木、膀胱直肠问题）时立即联系（建议 1.3.2）。本条的“当天/立即去急诊”与此对应。', 'NICE asks for advice through the MSCC coordinator within 24 hours, and immediate contact with cord compression symptoms (walking difficulty, limb weakness or numbness, bladder or bowel problems; recommendation 1.3.2). "Same day / emergency department now" here corresponds to this.', 'NICEは24時間以内に専門窓口へ相談し、脊髄圧迫の症状（歩行困難、手足の脱力やしびれ、排尿排便の問題）があれば直ちに連絡するよう求めています（推奨1.3.2）。この項目の「当日／すぐ救急」はこれに対応します。') },
  ],
  nightPain: [
    { support: 'direct', source: M, book: BOX1, quote: 'Pain unaffected by medication or position' },
    { support: 'direct', source: M, book: BOX1, quote: 'Severe night pain' },
    { support: 'partial', source: M, book: T36('Neoplasm (cancer)'), quote: 'Constant pain, no relief with bed rest',
      note: n('书中列为肿瘤警示；“持续加重”是本项目的补充。', 'Listed as a cancer warning sign; "keeps getting worse" is this project’s addition.', '腫瘍の警告サインとして挙げられています。「悪化し続ける」は本プロジェクトの追加です。') },
  ],
  neuroDeficit: [
    { support: 'direct', source: M, book: T36('Cervical myelopathy'), quote: 'Sensory disturbance in the hands Unsteady gait' },
    { support: 'direct', source: M, book: T36('Neurologic injury'), quote: 'Progressive neurologic deficit' },
    { support: 'partial', source: M, book: { chapter: 'Chapter 3 Cervical Spine', section: 'Patient History', item: 'Paragraph containing “Cervical myelopathy, or injury to the spinal cord itself” (Tables 3.10 and 3.11)' },
      quote: 'With cervical myelopathy, hand symptoms may be evident early.',
      note: n('书中说明颈髓病早期可出现手部症状和下肢协调障碍，支持“手笨拙、走路不稳”；“数周内加重”是本项目的时间描述。', 'The book says hand symptoms and lower-limb incoordination can appear with cervical myelopathy, supporting "clumsy hands, unsteady walking"; "getting worse over weeks" is this project’s timeframe.', '本書は頸髄症で手の症状や下肢の協調障害が現れうるとしており、「手の不器用さ、歩行のふらつき」を支持します。「数週間で悪化」は本プロジェクトの時間表現です。') },
  ],
  immune: [
    { support: 'direct', source: M, book: T98('Red Flags'), quote: 'Previous history of immune system failure, carcinoma, use of systemic steroids, drug abuse' },
    { support: 'direct', source: M, book: T98('Red Flags'), quote: 'History of osteoporosis' },
    { support: 'partial', source: M, book: T36('Infection'), quote: 'Immunosuppression Intravenous drug use',
      note: n('书中列为颈椎感染的警示；化疗、HIV 为本项目对“免疫抑制”的举例。', 'Listed as warning signs of cervical spine infection; chemotherapy and HIV are this project’s examples of immunosuppression.', '頸椎感染の警告サインとして挙げられています。化学療法やHIVは本プロジェクトによる免疫抑制の例です。') },
  ],
  // ---------- 头颈 ----------
  headInjury: [
    { support: 'direct', source: 'nice-ng232', locator: 'Recommendation 1.2.4', anchor: 'ng232-1_2_4', quote: 'any loss of consciousness because of the injury' },
    { support: 'direct', source: 'nice-ng232', locator: 'Recommendation 1.2.4', anchor: 'ng232-1_2_4', quote: 'a persistent headache since the injury' },
    { support: 'direct', source: 'nice-ng232', locator: 'Recommendation 1.2.4', anchor: 'ng232-1_2_4', quote: 'use clinical judgement about the cause of vomiting in children 12 years or under and the need for referral' },
    { support: 'direct', source: 'nice-ng232', locator: 'Recommendation 1.2.4', anchor: 'ng232-1_2_4', quote: 'any seizure since the injury' },
    { support: 'partial', source: M, book: { chapter: 'Chapter 2 Head and Face', section: 'Patient History', item: 'Box “Signs and Symptoms That Indicate an Individual With a Head Injury Should be Referred to an Emergency Facility”' },
      quote: 'Worsening or severe headache • Very drowsy or cannot be easily awakened',
      note: n('书中的转急诊清单包括加重或剧烈头痛、嗜睡、明显恶心呕吐、意识混乱、抽搐；NICE 1.2.4 规定任何呕吐、遗忘、意识丧失均应转急诊，本条与 NICE 一致。', 'The book’s emergency-referral box includes worsening or severe headache, drowsiness, significant nausea or vomiting, confusion and seizures; NICE 1.2.4 refers any vomiting, amnesia or loss of consciousness, and this item follows NICE.', '本書の救急紹介の一覧には悪化する・強い頭痛、強い眠気、著しい吐き気・嘔吐、混乱、けいれんが含まれます。NICE 1.2.4は嘔吐、健忘、意識消失があれば救急へ紹介するとしており、この項目はNICEに沿っています。') },
  ],
  headInjuryBloodThinner: [
    { support: 'direct', source: 'nice-ng232', locator: 'Recommendation 1.2.4', anchor: 'ng232-1_2_4', quote: 'current anticoagulant or antiplatelet (except aspirin monotherapy) treatment' },
    { support: 'partial', source: 'nhs-head-injury', locator: 'Urgent advice: Get help from NHS 111 if', quote: 'have a condition that thins your blood or take medicine that thins your blood',
      note: n('NHS 患者页把服用抗凝药列为“联系 111”；本条按 NICE 1.2.4（社区应转诊急诊）列为急救级别；是否做 CT 由医生决定。', 'The NHS patient page puts blood thinners under "get help from 111"; this item follows NICE 1.2.4 (community services should refer to the emergency department). The clinician decides whether a CT is needed.', 'NHSの患者向けページは抗凝固薬の服用を「111に相談」としています。この項目はNICE 1.2.4（地域の医療者は救急へ紹介）に従い救急としています。CTの判断は医師が行います。') },
  ],
  acuteGlaucoma: [
    { support: 'direct', source: 'nhs-glaucoma', locator: 'Symptoms of glaucoma', quote: 'seeing rainbow-coloured circles around bright lights' },
    { support: 'direct', source: 'nhs-glaucoma', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'you develop symptoms of glaucoma suddenly' },
    { support: 'direct', source: M, book: { chapter: 'Chapter 2 Head and Face', section: 'Patient History', item: 'Table 2.20 Common Visual Eye Symptoms and Disease States — row “Colored haloes around lights: acute narrow-angle glaucoma”' },
      quote: 'Colored haloes around lights' },
  ],
  progressiveHeadache: [
    { support: 'direct', source: 'nice-cg150', locator: 'Recommendation 1.1.1 (Assessment)', anchor: 'cg150-1_1_1', quote: 'change in personality' },
    { support: 'direct', source: 'nice-cg150', locator: 'Recommendation 1.1.1 (Assessment)', anchor: 'cg150-1_1_1', quote: 'valsalva (trying to breathe out with nose and mouth blocked) or sneeze' },
    { support: 'partial', source: 'nice-cg150', locator: 'Recommendation 1.1.1 (Assessment)', anchor: 'cg150-1_1_1', quote: 'orthostatic headache (headache that changes with posture)',
      note: n('NICE 列出体位相关头痛、人格改变、咳嗽/用力诱发等需进一步评估；“数周内逐渐加重”“晨起加重伴呕吐”“当天就医”是本项目的表述，NICE 只写“评估并考虑检查或转诊”。', 'NICE lists posture-related headache, personality change and headache triggered by cough or straining as needing evaluation; "worse over weeks", "worse in the morning with vomiting" and "same day" are this project’s wording — NICE only says to evaluate and consider investigation or referral.', 'NICEは体位で変わる頭痛、人格の変化、せきやいきみで起こる頭痛を評価が必要としています。「数週間で悪化」「朝に悪化し嘔吐」「当日受診」は本プロジェクトの表現で、NICEは評価と検査・紹介の検討とだけ述べています。') },
  ],
  gca: [
    { support: 'direct', source: 'nhs-gca', locator: 'Symptoms of temporal arteritis', quote: 'pain or tenderness at the side of your head (temples) or on the scalp' },
    { support: 'direct', source: 'nhs-gca', locator: 'Symptoms of temporal arteritis', quote: 'jaw pain while eating or talking' },
    { support: 'partial', source: 'nhs-gca', locator: 'Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if', quote: 'It can lead to serious problems like stroke and blindness if not treated quickly.',
      note: n('NHS 建议紧急就诊；“50 岁以后”和“有视力变化当天去急诊或眼科急诊”是本项目的分级，NHS 此页未写年龄界限。', 'NHS advises urgent care; "after age 50" and "with any vision change go to the emergency department or eye emergency service today" are this project’s triage — this NHS page gives no age threshold.', 'NHSは緊急受診を勧めています。「50歳以降」「視覚の変化があれば当日に救急外来か眼科救急」は本プロジェクトの区分で、このページには年齢の基準はありません。') },
    { support: 'partial', source: M, book: { chapter: 'Chapter 4 Temporomandibular Joint', section: 'Patient History', item: 'Table 4.1 Conditions That May Mimic Temporomandibular Disorders — row “Giant cell arteritis”' },
      quote: 'Scalp tenderness, absence of temporal artery pulse',
      note: n('书中作为颞下颌疾病的鉴别列出，同行列有视觉障碍、视力丧失。', 'Listed as a mimic of jaw disorders; the same row lists visual disturbance and loss of vision.', '顎関節症と紛らわしい疾患として挙げられ、同じ行に視覚障害・視力喪失があります。') },
  ],
  neckTrauma: [
    { support: 'direct', source: 'nice-ng232', locator: 'Recommendation 1.6.2', anchor: 'ng232-1_6_2', quote: 'age 65 or over' },
    { support: 'direct', source: 'nice-ng232', locator: 'Recommendation 1.6.2', anchor: 'ng232-1_6_2', quote: 'paraesthesia in the upper or lower limbs' },
    { support: 'partial', source: M, book: T36('Fracture'), quote: 'Minor trauma in elderly patient',
      note: n('NICE 1.6.2 适用于头部受伤后怀疑颈椎损伤者，是影像检查标准；本条把它转化为“立即急救”的自查提示。', 'NICE 1.6.2 applies to suspected neck injury after a head injury and sets imaging criteria; this item turns it into an "emergency" self-check prompt.', 'NICE 1.6.2は頭部外傷後に頸椎損傷が疑われる場合の画像検査基準で、この項目はそれを「救急」の自己チェックに置き換えています。') },
  ],
  neckArtery: [
    { support: 'direct', source: M, book: T36('Vertebral artery insufficiency'), quote: 'Dysphasia (difficulty swallowing) Dysarthria (difficulty speaking) Diplopia (double vision)' },
    { support: 'partial', source: M, book: { chapter: 'Chapter 3 Cervical Spine', section: 'Special Tests', item: 'Table 3.25 Vascular Pathology Signs and Symptoms Related to the Vertebral and Internal Carotid Arteries — ischaemic signs and symptoms' },
      quote: 'Hindbrain transient ischemic attack: dizziness, diplopia, dysarthria, dysphagia',
      note: n('同表还列出“前所未有的头痛”、颈后上部疼痛，以及含眼睑下垂（ptosis）的霍纳综合征；电子文本中表格分栏已被打乱，本条按条目内容定位。书中是检查者的血管评估表，不是自查清单。', 'The same table also lists a "headache like no other", upper posterior neck pain and Horner syndrome including ptosis (drooping eyelid); the column layout is scrambled in the e-text, so the entry is located by its content. It is a clinician’s vascular assessment table, not a self-check list.', '同じ表に「今までにない頭痛」、首の後ろ上部の痛み、眼瞼下垂（ptosis）を含むホルネル症候群も挙げられています。電子テキストでは表の列が崩れているため、内容で位置を示しています。検査者用の血管評価表で、自己チェック表ではありません。') },
  ],
  neckInfection: [
    { support: 'direct', source: 'nhs-epiglottitis', locator: 'Symptoms of epiglottitis', quote: 'drooling' },
    { support: 'direct', source: 'nhs-epiglottitis', locator: 'Symptoms of epiglottitis', quote: 'finding it painful and difficult to swallow' },
    { support: 'partial', source: 'nhs-tonsillitis', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'you have swelling inside the mouth and throat',
      note: n('NHS 分别在会厌炎和扁桃体周围脓肿（quinsy）页列出这些急症表现；“颈前疼痛肿胀”是本项目对深部颈部感染的概括。', 'NHS lists these emergency signs on its epiglottitis and quinsy pages; "painful swelling at the front of the neck" is this project’s summary for deep neck infection.', 'NHSは喉頭蓋炎と扁桃周囲膿瘍のページでこれらの救急サインを挙げています。「首の前の痛む腫れ」は本プロジェクトによる深頸部感染のまとめです。') },
  ],
  // ---------- 肩臂、胸背 ----------
  cardiacExertion: [
    { support: 'direct', source: M, book: T81('Stable angina pectoris'), quote: 'Chest pain or pressure that occurs with predictable levels of exertion' },
    { support: 'direct', source: M, book: T82('Angina'), quote: 'Neck, jaw, back, left shoulder and arm, and abdomen' },
    { support: 'partial', source: 'nhs-angina', locator: 'Immediate action required: Call 999 now if', quote: 'you get pain that spreads to your left or right arm, or your neck, jaw, shoulder, stomach or back',
      note: n('NHS 对首次出现的、时有时无的心绞痛样症状建议联系 111，持续不缓解才拨 999；本条对“伴气短或出汗”的情况按急救处理。', 'For new angina-like symptoms that come and go NHS advises 111, and 999 when pain does not stop; this item treats the version "with breathlessness or sweating" as an emergency.', 'NHSは出たり消えたりする狭心症のような症状には111、治まらない場合は999としています。この項目は「息切れや発汗を伴う」場合を救急としています。') },
  ],
  aorta: [
    { support: 'direct', source: 'medlineplus-dissection', locator: 'Symptoms', quote: 'Pain can be described as sharp, stabbing, tearing, or ripping.' },
    { support: 'direct', source: 'medlineplus-dissection', locator: 'Symptoms', quote: 'It is felt below the breast bone, and then moves under the shoulder blades or to the back.' },
    { support: 'partial', source: 'nhs-aaa', locator: 'Immediate action required: Call 999 if you or someone else', quote: 'have sudden, severe pain in your tummy or back',
      note: n('NHS 腹主动脉瘤破裂急救指征；MedlinePlus 列出高血压、年龄、结缔组织病等风险因素，“50 岁以上”“家族史”是本项目的提示。', 'NHS emergency signs of a bursting abdominal aortic aneurysm; MedlinePlus lists high blood pressure, ageing and connective tissue disorders as risks — "over 50" and "family history" are this project’s prompts.', 'NHSの腹部大動脈瘤破裂の救急サインです。MedlinePlusは高血圧、加齢、結合組織疾患などを危険因子とし、「50歳以上」「家族歴」は本プロジェクトの注意書きです。') },
    { support: 'direct', source: M, book: T82('Dissecting aortic aneurysm'), quote: 'Posterior thoracic, chest, neck, shoulders, interscapular, or lumbar region' },
  ],
  shoulderInjury: [
    { support: 'direct', source: 'nhs-dislocated-shoulder', locator: 'Immediate action required: Go to A&E if', quote: 'your shoulder looks out of place or has changed shape' },
    { support: 'direct', source: 'nhs-dislocated-shoulder', locator: 'Immediate action required: Go to A&E if', quote: 'you cannot move your arm' },
    { support: 'direct', source: 'nhs-dislocated-shoulder', locator: 'What to do while you\'re waiting for treatment – Do', quote: 'put your arm in a sling or use a towel to support the affected arm' },
    { support: 'direct', source: 'nhs-dislocated-shoulder', locator: 'What to do while you\'re waiting for treatment – Don\'t', quote: 'do not try to put your arm back in yourself' },
  ],
  shoulderWeakAfterInjury: [
    { support: 'direct', source: 'aaos-rotator-cuff', locator: 'Symptoms', quote: 'Tears that happen suddenly, such as from a fall, usually cause intense pain.' },
    { support: 'partial', source: 'aaos-rotator-cuff', locator: 'Symptoms', quote: 'Weakness when lifting or rotating your arm',
      note: n('AAOS 描述外伤性撕裂的疼痛和无力；“几天内就医”是本项目的时限。', 'AAOS describes pain and weakness with traumatic tears; "see a doctor within a few days" is this project’s timeframe.', 'AAOSは外傷性断裂の痛みと脱力を説明しています。「数日以内に受診」は本プロジェクトの期限です。') },
  ],
  bicepsRupture: [
    { support: 'direct', source: 'aaos-biceps-elbow', locator: 'Symptoms of a Distal Biceps Tendon Tear', quote: 'There is often a pop at the elbow when the tendon ruptures.' },
    { support: 'direct', source: 'aaos-biceps-elbow', locator: 'Symptoms of a Distal Biceps Tendon Tear', quote: 'Visible bruising in the elbow and forearm' },
    { support: 'partial', source: M, book: { chapter: 'Chapter 6 Elbow', section: 'Examination › Resisted Isometric Movements', item: 'Paragraph beginning “If the resisted isometric contraction is weak and pain- free”' },
      quote: 'This may result in a Popeye sign indicating either',
      note: n('书中说明“大力水手征”可见于肱二头肌长头（肩部）或远端（肘部）断裂；“几周后手术修复更难”未在本次核对的段落中找到原文。', 'The book says a Popeye sign can follow a tear of the long head at the shoulder or of the distal tendon at the elbow; "waiting weeks makes surgical repair harder" was not found in the passages checked.', '本書はポパイサインが肩の長頭腱または肘の遠位腱の断裂で起こるとしています。「数週間待つと手術での修復が難しくなる」は照合した箇所には見つかりませんでした。') },
  ],
  scaphoid: [
    { support: 'direct', source: 'aaos-scaphoid', locator: 'Page summary', quote: 'Symptoms of a scaphoid fracture typically include swelling and pain in the wrist just below the base of the thumb.' },
    { support: 'direct', source: 'aaos-scaphoid', locator: 'Doctor Examination – Tests (X-rays)', quote: 'In some cases, a scaphoid fracture does not show up on an X-ray right away.' },
    { support: 'direct', source: 'aaos-scaphoid', locator: 'Doctor Examination – Tests (MRI scan)', quote: 'An MRI can sometimes show a fracture of the scaphoid before it can be seen on X-ray.' },
    { support: 'partial', source: M, book: { chapter: 'Chapter 7 Forearm, Wrist, and Hand', section: 'Examination › Resisted Isometric Movements', item: 'Paragraph ending “resisted supination with pain in the anatomical snuff box may indicate a scaphoid fracture”' },
      quote: 'resisted supination with pain in the anatomical snuff box may indicate a scaphoid fracture',
      note: n('书中是检查者的抗阻试验，不是自查；支持“拇指根部腕处压痛提示舟骨骨折”。', 'This is a clinician’s resisted test, not a self-check; it supports tenderness at the base of the thumb on the wrist pointing to a scaphoid fracture.', '検査者による抵抗テストで自己チェックではありませんが、手首の親指の付け根の痛みが舟状骨骨折を示すことを支持します。') },
  ],
  handInfection: [
    { support: 'partial', source: 'nhs-cellulitis', locator: 'Symptoms of cellulitis', quote: 'You can get cellulitis on your hands, which causes swelling in your fingers or on the back of your hands.',
      note: n('NHS 蜂窝织炎页支持手部感染可致手指或手背肿胀；“红热剧痛、迅速扩散”的急救级别依据下一条和坏死性筋膜炎页面。', 'The NHS cellulitis page supports hand infection causing swelling of the fingers or back of the hand; the emergency level for a red, hot, very painful, fast-spreading area rests on the next entry and the necrotising fasciitis page.', 'NHSの蜂窩織炎のページは手の感染で指や手の甲が腫れることを支持します。赤く熱く強く痛み急に広がる場合の救急の扱いは次の項目と壊死性筋膜炎のページに基づきます。') },
    { support: 'direct', source: 'nhs-cellulitis', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'a very high temperature, or you feel hot, cold or shivery' },
    { support: 'none',
      note: n('“手指屈曲位、伸直时剧痛”（屈肌腱鞘炎体征）在本次核对的来源中未找到原文；Magee 电子文本中也未找到相关段落。', 'A finger held bent that hurts badly to straighten (a sign of flexor tendon sheath infection) was not found in the sources checked, including the Magee e-text.', '「指が曲がったままで、伸ばすと強く痛む」（屈筋腱鞘炎のサイン）は、Magee電子テキストを含め照合した資料に見つかりませんでした。') },
  ],
  handBite: [
    { support: 'direct', source: 'nhs-bites', locator: 'Urgent advice: Get help from NHS 111 if', quote: 'you were bitten by a person' },
    { support: 'direct', source: 'nhs-bites', locator: 'Urgent advice: Get help from NHS 111 if', quote: 'you were bitten on your hands, feet, face or head' },
    { support: 'direct', source: 'nhs-bites', locator: 'Treatments for animal and human bites', quote: 'check your risk of getting tetanus and rabies' },
    { support: 'none',
      note: n('“打架时拳头撞到对方牙齿”属于人咬伤的一种，本次核对的 NHS 页面未单独写出。', 'A punch injury against someone’s teeth is a form of human bite; the NHS page checked does not mention it separately.', '殴った拳が相手の歯に当たった傷は人の咬傷の一種ですが、照合したNHSのページには個別に書かれていません。') },
  ],
  // ---------- 腹部、腰背 ----------
  gallbladder: [
    { support: 'direct', source: M, book: T81('Cholecystitis'), quote: 'Colicky pain in the right upper abdominal quadrant with accompanying right scapula pain' },
    { support: 'direct', source: M, book: T81('Cholecystitis'), quote: 'Symptoms may worsen with ingestion of fatty foods' },
    { support: 'direct', source: 'nhs-gallstones', locator: 'Symptoms of gallstones', quote: 'last longer than 30 minutes, and up to several hours' },
    { support: 'direct', source: 'nhs-gallstones', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'your skin or the white part of your eyes looks yellow' },
  ],
  kidney: [
    { support: 'direct', source: M, book: T81('Nephrolithiasis (kidney stones)'), quote: 'Sudden, severe back or flank pain' },
    { support: 'direct', source: 'nhs-kidney-stones', locator: 'Symptoms of kidney stones', quote: 'may come and go – there may be periods when it\'s very severe' },
    { support: 'partial', source: 'nhs-kidney-infection', locator: 'Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if', quote: 'have pain in the lower tummy or in the back, just under the ribs',
      note: n('NHS 同时把发热寒战、尿血、怀孕列为紧急就诊，意识混乱列为急救；“只有一个肾”“50 岁以上首次发作需排除主动脉问题”是本项目的补充。', 'NHS also lists high temperature or shivering, blood in the pee and pregnancy for urgent care and confusion for 999; "only one kidney" and "first episode over 50 — rule out an aortic problem" are this project’s additions.', 'NHSは発熱・寒気、血尿、妊娠を緊急受診、意識の混乱を救急としています。「腎臓が1つ」「50歳以上の初回は大動脈の問題を除外」は本プロジェクトの追加です。') },
  ],
  shingles: [
    { support: 'direct', source: 'nhs-shingles', locator: 'Symptoms of shingles', quote: 'The rash appears as blotches on your skin, on 1 side of your body only.' },
    { support: 'partial', source: 'nhs-shingles', locator: 'Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if', quote: 'This works best if you start taking it within 3 days of the shingles rash appearing.',
      note: n('NHS 为“3 天内”（与 72 小时一致），并建议 18 岁以上先找药剂师；免疫力严重低下者紧急就诊。', 'NHS says within 3 days (matching 72 hours) and suggests adults see a pharmacist first; people with a severely weakened immune system need urgent care.', 'NHSは3日以内（72時間と一致）とし、18歳以上はまず薬剤師に相談するよう勧めています。免疫が大きく低下している人は緊急受診です。') },
    { support: 'direct', source: M, book: { chapter: 'Chapter 8 Thoracic (Dorsal) Spine', section: 'Patient History', item: 'Question 14 “Is the skin in the thorax area normal?”' },
      quote: 'such as herpes zoster, can cause unilateral, spontaneous pain.' },
  ],
  shinglesEye: [
    { support: 'direct', source: 'nhs-shingles', locator: 'Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if', quote: 'the rash is on your eye or nose' },
    { support: 'direct', source: 'nhs-shingles', locator: 'Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if', quote: 'you have changes to your vision' },
  ],
  fragility: [
    { support: 'direct', source: M, book: T36('Fracture'), quote: 'Minor trauma in elderly patient' },
    { support: 'partial', source: M, book: T98('Red Flags'), quote: 'History of osteoporosis • Corticosteroid use',
      note: n('书中把骨质疏松史和使用皮质类固醇列为严重脊柱病变红旗；“65 岁以上”和“咳嗽、轻微扭伤后”是本项目的具体化。', 'The book lists a history of osteoporosis and corticosteroid use as red flags for serious spinal pathology; "over 65" and "after a cough or minor strain" are this project’s specifics.', '本書は骨粗しょう症の既往と副腎皮質ステロイドの使用を重い脊椎疾患のレッドフラッグとしています。「65歳以上」「せきや軽いひねりの後」は本プロジェクトの具体化です。') },
  ],
  spinalInfection: [
    { support: 'direct', source: M, book: T36('Infection'), quote: 'History of recent systemic infection Recent invasive procedure' },
    { support: 'direct', source: M, book: T36('Infection'), quote: 'Immunosuppression Intravenous drug use' },
    { support: 'partial', source: 'nhs-back', locator: 'Urgent advice: Ask for an urgent GP appointment or get help from 111 if', quote: 'you feel hot, cold, shivery or generally unwell',
      note: n('NHS 列为紧急就诊；“脊柱某一点明显压痛”未在此页出现，NICE NG234 把“局部压痛”列为脊柱转移的提示。', 'NHS lists this for urgent care; "marked tenderness over one spot of the spine" is not on this page — NICE NG234 lists localised tenderness as a sign of spinal metastases.', 'NHSは緊急受診としています。「背骨の1か所の強い圧痛」はこのページになく、NICE NG234は局所の圧痛を脊椎転移のサインとしています。') },
  ],
  pregnancy: [
    { support: 'direct', source: 'nhs-ectopic', locator: 'Symptoms of an ectopic pregnancy', quote: 'tummy pain low down on one side' },
    { support: 'direct', source: 'nhs-ectopic', locator: 'Symptoms of an ectopic pregnancy', quote: 'pain in the tip of your shoulder' },
    { support: 'direct', source: 'nhs-baby-movements', locator: 'Urgent advice: Call your midwife or maternity unit immediately if', quote: 'your baby is moving less than usual' },
    { support: 'partial', source: M, book: { chapter: 'Chapter 8 Thoracic (Dorsal) Spine', section: 'Special Tests › Tests for Medical Screening', item: 'Paragraph “Kehr’s Sign”' },
      quote: 'It may be due to blood in the peritoneal cavity, injury to the spleen, renal calculi, or ruptured ectopic pregnancy.',
      note: n('书中说明肩尖痛（Kehr 征）可来自腹腔出血或宫外孕破裂；“头晕或晕厥”与 NHS 宫外孕页的急救说明一致，但未在此处逐字核对。', 'The book explains shoulder-tip pain (Kehr’s sign) can come from blood in the abdomen or a ruptured ectopic pregnancy; dizziness or fainting matches NHS emergency advice for ectopic pregnancy but was not checked word for word here.', '本書は肩先の痛み（ケール徴候）が腹腔内出血や子宮外妊娠の破裂から起こりうるとしています。めまい・失神はNHSの子宮外妊娠の救急情報と一致しますが、ここでは逐語照合していません。') },
  ],
  preeclampsia: [
    { support: 'direct', source: 'nhs-preeclampsia', locator: 'Symptoms of pre-eclampsia', quote: 'vision problems, such as blurred vision or seeing flashing lights' },
    { support: 'direct', source: 'nhs-preeclampsia', locator: 'Symptoms of pre-eclampsia', quote: 'sudden swelling of the face, hands or feet' },
    { support: 'partial', source: 'nhs-preeclampsia', locator: 'Symptoms of pre-eclampsia', quote: 'Pre-eclampsia is most likely from 20 weeks of pregnancy onwards, but it can happen at any point in pregnancy.',
      note: n('NHS 指出也可能发生在 20 周前及产后数周；NHS 建议“立即寻求紧急医疗帮助”（联系产科或 111），本条列为急救。', 'NHS notes it can also occur before 20 weeks and in the weeks after birth; NHS says to get urgent medical help (maternity unit or 111), and this item lists it as an emergency.', 'NHSは20週より前や産後数週間にも起こりうるとしています。NHSは緊急の医療支援（産科か111）を勧めており、この項目は救急としています。') },
  ],
  appendicitis: [
    { support: 'direct', source: 'nhs-appendicitis', locator: 'Symptoms of appendicitis', quote: 'After a few hours the pain usually moves to the lower right side of your abdomen, and gets worse.' },
    { support: 'direct', source: 'nhs-appendicitis', locator: 'Symptoms of appendicitis', quote: 'feeling or being sick, or loss of appetite' },
    { support: 'partial', source: 'nhs-appendicitis', locator: 'Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if', quote: 'moves to the lower right side of your abdomen',
      note: n('NHS 把典型转移痛列为紧急就诊，剧烈腹痛才是 999；本条列为急救级别，比 NHS 更保守。', 'NHS lists typical migrating pain under urgent care and severe abdominal pain under 999; this item lists it as an emergency, which is more cautious.', 'NHSは典型的な移動する痛みを緊急受診、強い腹痛を999としています。この項目は救急としており、より慎重です。') },
  ],
  hernia: [
    { support: 'partial', source: 'nhs-hernia', locator: 'Urgent advice: Get help from NHS 111 if', quote: 'pain in or around the hernia',
      note: n('NHS 把疝的疼痛、呕吐、腹胀列为联系 111；“推不回去”（嵌顿）和急救级别是本项目的表述。', 'NHS lists hernia pain, vomiting and a bloated tummy for 111; "cannot be pushed back in" (incarceration) and the emergency level are this project’s wording.', 'NHSはヘルニアの痛み、嘔吐、お腹の張りを111としています。「押しても戻らない」（嵌頓）と救急の扱いは本プロジェクトの表現です。') },
    { support: 'direct', source: 'nhs-hernia', locator: 'Urgent advice: Get help from NHS 111 if', quote: 'you feel sick (nausea) or you\'re being sick (vomiting)' },
  ],
  testicular: [
    { support: 'direct', source: 'nhs-testicle-pain', locator: 'Immediate action required: Go to A&E immediately or call 999 if you have', quote: 'sudden, severe pain in a testicle' },
    { support: 'direct', source: 'nhs-testicle-pain', locator: 'Immediate action required: Go to A&E immediately or call 999 if you have', quote: 'testicle pain along with feeling sick, being sick or pain in your tummy' },
    { support: 'direct', source: 'medlineplus-torsion', locator: 'Outlook (Prognosis)', quote: 'If it is performed within 6 hours, most of the testicle can be saved.' },
  ],
  ovarianTorsion: [
    { support: 'partial', source: 'nhs-ovarian-cyst', locator: 'Symptoms of an ovarian cyst', quote: 'you have sudden, severe pelvic pain',
      note: n('NHS 卵巢囊肿页说明囊肿破裂或扭转可致突发剧痛，并建议紧急就诊；本条列为急救级别，比 NHS 更保守。', 'The NHS ovarian cyst page says a cyst that ruptures or twists can cause sudden severe pain and advises urgent care; this item lists it as an emergency, which is more cautious.', 'NHSの卵巣嚢腫のページは、嚢腫の破裂やねじれで突然の激痛が起こりうるとして緊急受診を勧めています。この項目は救急としており、より慎重です。') },
    { support: 'direct', source: 'nhs-ovarian-cyst', locator: 'Symptoms of an ovarian cyst', quote: 'An ovarian cyst usually only causes symptoms if it splits (ruptures), is very large or twists' },
  ],
  // ---------- 髋、下肢 ----------
  hipFracture: [
    { support: 'direct', source: 'nhs-broken-hip', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'you have severe hip pain after a fall or injury' },
    { support: 'direct', source: 'nhs-broken-hip', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'you\'re unable to walk or put weight on your leg' },
    { support: 'partial', source: M, book: { chapter: 'Chapter 11 Hip', section: 'Patient History', item: 'Question 1 (age, sex and hip conditions)' },
      quote: 'elderly women are more prone to osteoporotic femoral neck fractures',
      note: n('支持老年人更易发生股骨颈骨折；书中不是急救指征。', 'Supports older people being prone to femoral neck fractures; the book does not give it as an emergency criterion.', '高齢者が大腿骨頸部骨折を起こしやすいことを支持しますが、本書では救急の基準ではありません。') },
  ],
  hipFractureWalk: [
    { support: 'partial', source: 'nhs-broken-hip', locator: 'Immediate action required: Call 999 or go to A&E if', quote: 'you have severe hip pain after a fall or injury',
      note: n('NHS 未区分“还能走”的情况；“隐匿性髋部骨折、当天拍片”是本项目的保守分级，本次核对的来源未找到逐字原文。', 'NHS does not separate people who can still walk; "possible hidden hip fracture, X-ray the same day" is this project’s cautious triage and was not found word for word in the sources checked.', 'NHSは歩ける場合を分けていません。「隠れた股関節骨折の可能性、当日にX線」は本プロジェクトの慎重な区分で、照合した資料には同じ記述はありませんでした。') },
  ],
  childLimp: [
    { support: 'direct', source: 'aaos-scfe', locator: 'Symptoms – stable SCFE', quote: 'Will usually have occasional pain in the groin, hip, knee and/or thigh for several weeks or months that usually worsens with activity' },
    { support: 'direct', source: 'aaos-scfe', locator: 'Symptoms – stable SCFE', quote: 'May walk or run with a limp after a period of activity' },
    { support: 'partial', source: M, book: { chapter: 'Chapter 11 Hip', section: 'Patient History', item: 'Paragraph beginning “Lateral hip pain may be due to a trochanteric bursitis”' },
      quote: 'Hip pain may also be referred to the knee or back and may increase on walking.',
      note: n('支持髋部问题表现为膝痛；“当天就医”是本项目的时限。', 'Supports hip problems showing up as knee pain; "same day" is this project’s timeframe.', '股関節の問題がひざの痛みとして現れることを支持します。「当日受診」は本プロジェクトの期限です。') },
  ],
  childFeverLimp: [
    { support: 'partial', source: 'nhs-septic', locator: 'Symptoms of septic arthritis', quote: 'not being able to move or put weight on the affected joint',
      note: n('NHS 化脓性关节炎页面向所有年龄，支持发热伴关节不能活动或负重；“儿童”“拒绝走路”的急救级别是本项目的表述。', 'The NHS septic arthritis page is for all ages and supports fever with a joint that cannot move or bear weight; the child-specific emergency level ("refuses to walk") is this project’s wording.', 'NHSの化膿性関節炎のページは全年齢向けで、発熱と関節が動かせない・体重をかけられないことを支持します。子ども向けの救急の扱い（「歩こうとしない」）は本プロジェクトの表現です。') },
    { support: 'direct', source: 'nhs-septic', locator: 'Symptoms of septic arthritis', quote: 'a high temperature (fever) – although not everyone has one.' },
  ],
  dvt: [
    { support: 'direct', source: 'nhs-dvt', locator: 'Symptoms of DVT (deep vein thrombosis)', quote: 'throbbing pain in 1 leg (rarely both legs), usually in the calf or thigh' },
    { support: 'direct', source: 'nhs-dvt', locator: 'Symptoms of DVT (deep vein thrombosis)', quote: 'swelling in 1 leg (rarely both legs)' },
    { support: 'partial', source: 'nhs-dvt', locator: 'Who is more likely to get DVT (deep vein thrombosis)', quote: 'take the combined contraceptive pill or use contraception that contains oestrogen',
      note: n('NHS 列出避孕药、癌症、既往 DVT 等风险；手术、卧床 3 天以上、4 小时以上长途旅行、怀孕及产后 6 周在同一节的第二个列表中，本条未逐条摘录。', 'NHS lists the contraceptive pill, cancer and previous DVT among risks; surgery, bed rest for 3 days or more, journeys over 4 hours and pregnancy or the 6 weeks after birth are in the second list of the same section and are not quoted one by one here.', 'NHSは避妊薬、がん、DVTの既往などを危険因子に挙げています。手術、3日以上の寝たきり、4時間を超える移動、妊娠中・産後6週間は同じ節の2つ目の一覧にあり、ここでは個別に引用していません。') },
  ],
  compartment: [
    { support: 'direct', source: 'aaos-compartment', locator: 'Symptoms', quote: 'The pain is more intense than what would be expected from the injury itself.' },
    { support: 'direct', source: 'aaos-compartment', locator: 'Symptoms', quote: 'Numbness or paralysis are late signs of compartment syndrome.' },
    { support: 'direct', source: 'nhs-compartment', locator: 'Symptoms of compartment syndrome', quote: 'severe pain in a muscle – the pain may be worse when stretching it' },
    { support: 'partial', source: M, book: { chapter: 'Chapter 7 Forearm, Wrist, and Hand', section: 'Observation', item: 'Item 18 (Volkmann ischemic contracture)' },
      quote: 'The deformed hand of Volkmann ischemic contracture is one that is very typical for a compartment syndrome',
      note: n('书中说明前臂骨筋膜室综合征的后遗畸形，支持“前臂也可发生”。', 'The book describes the deformity left by forearm compartment syndrome, supporting that it can affect the forearm.', '本書は前腕のコンパートメント症候群の後遺変形を説明しており、前腕にも起こることを支持します。') },
  ],
  coldLimb: [
    { support: 'partial', source: 'nhs-pad', locator: 'Symptoms of peripheral arterial disease', quote: 'If your symptoms develop quickly, or get suddenly worse, it could be a sign of a serious problem requiring immediate treatment.',
      note: n('NHS 外周动脉病页面提示症状突然加重需立即治疗；“突然变冷、苍白、麻木伴剧痛”（急性肢体缺血）未在本次核对的来源中逐字找到。', 'The NHS PAD page says sudden worsening needs immediate treatment; "suddenly cold, pale and numb with severe pain" (acute limb ischaemia) was not found word for word in the sources checked.', 'NHSの末梢動脈疾患のページは急な悪化には直ちに治療が必要としています。「急に冷たく青白くしびれ、激痛」（急性下肢虚血）は照合した資料に同じ記述がありませんでした。') },
  ],
  kneeInjury: [
    { support: 'direct', source: 'nhs-knee', locator: 'Urgent advice: Get advice from 111 now if', quote: 'your knee locks, gives way or painfully clicks' },
    { support: 'direct', source: 'nhs-knee', locator: 'Urgent advice: Get advice from 111 now if', quote: 'you cannot move your knee or put any weight on it' },
    { support: 'partial', source: 'nhs-knee', locator: 'Urgent advice: Get advice from 111 now if', quote: 'your knee is badly swollen or has changed shape',
      note: n('NHS 统一列为“立即联系 111”；“畸形或小腿变冷苍白麻木时去急诊”是本项目追加的更高级别。', 'NHS lists all of these as "get advice from 111 now"; "emergency department if deformed or the lower leg turns cold, pale or numb" is this project’s higher step.', 'NHSはこれらをすべて「すぐ111に相談」としています。「変形や下腿が冷たく青白くしびれる場合は救急外来」は本プロジェクトのより高い段階です。') },
    { support: 'none', note: NO_BOOK_LOWER_LIMB },
  ],
  ankleInjury: [
    { support: 'partial', source: 'aaos-ankle', locator: 'Doctor Examination', quote: 'If you have difficulty bearing weight, or tenderness in the bones of the foot and ankle, you may need more tests to rule out a fracture.',
      note: n('AAOS 支持“不能负重或骨压痛需排除骨折”；“不能走 4 步”及内外踝后缘/尖端、舟骨、第五跖骨基底的具体位置出自渥太华踝关节规则，本次未找到可公开访问的原文页逐字核对。', 'AAOS supports that trouble bearing weight or bone tenderness needs tests to rule out a fracture; "cannot take 4 steps" and the exact spots (back edge or tip of either ankle bone, navicular, base of the fifth metatarsal) come from the Ottawa ankle rules, for which no openly reachable original page was checked word for word.', 'AAOSは体重をかけにくい、骨に圧痛がある場合は骨折を除外する検査が必要としています。「4歩歩けない」と具体的な部位（くるぶしの後縁・先端、舟状骨、第5中足骨の付け根）はオタワ足関節ルールによるもので、公開されている原典ページでの逐語照合はしていません。') },
    { support: 'direct', source: 'nhs-broken-ankle', locator: 'Immediate action required: Go to A&E if', quote: 'your toes look blue or white, or feel numb' },
    { support: 'none', note: NO_BOOK_LOWER_LIMB },
  ],
  achillesRupture: [
    { support: 'direct', source: 'aaos-achilles', locator: 'Symptoms', quote: 'When an Achilles tendon tears, you may hear a popping noise.' },
    { support: 'direct', source: 'aaos-achilles', locator: 'Symptoms', quote: 'You may find you are unable to stand up on the toes of the injured leg.' },
    { support: 'none',
      note: n('“今天、最迟明天就医”和“期间不要负重”是本项目的时限；AAOS 指出尽早手术修复效果更好。Magee 电子文本缺少足踝章节，未能在书中核对。', '"See a doctor today, or at the latest tomorrow" and "keep weight off it" are this project’s timeframes; AAOS notes that surgical repair soon after injury gives better outcomes. The Magee e-text lacks the foot and ankle chapter, so this could not be checked in the book.', '「今日、遅くとも明日受診」「その間は体重をかけない」は本プロジェクトの期限です。AAOSは早期の手術修復の方が結果が良いとしています。Magee電子テキストには足部の章がなく、本書では照合できませんでした。') },
  ],
  stressFracture: [
    { support: 'direct', source: 'aaos-stress', locator: 'Symptoms', quote: 'When a bone stress injury begins, you may notice discomfort in a specific spot along your bone.' },
    { support: 'direct', source: 'aaos-stress', locator: 'Symptoms', quote: 'This pain usually goes away with rest.' },
    { support: 'partial', source: 'aaos-shin', locator: 'Doctor Examination – Stress Fracture', quote: 'If your shin splints are not responsive to treatment, your doctor may want to make sure you do not have a stress fracture.',
      note: n('“停止冲击性运动并尽快检查”“髋部或腹股沟剧痛需更早就医”是本项目的建议，未在本次核对的页面逐字找到。', '"Stop impact activity and get it checked soon" and "severe hip or groin pain needs earlier care" are this project’s advice and were not found word for word on the pages checked.', '「衝撃のある運動をやめて早めに受診」「股関節や鼠径部の強い痛みはより早く受診」は本プロジェクトの助言で、照合したページに同じ記述はありませんでした。') },
  ],
  diabeticFoot: [
    { support: 'direct', source: 'nice-ng19', locator: 'Recommendation 1.7.2 (Charcot arthropathy)', anchor: 'ng19-1_7_2', quote: 'Think about acute Charcot arthropathy even when deformity is not present or pain is not reported.' },
    { support: 'direct', source: 'nice-ng19', locator: 'Recommendation 1.7.2 (Charcot arthropathy)', anchor: 'ng19-1_7_2', quote: 'Suspect acute Charcot arthropathy if there is redness, warmth, swelling or deformity' },
    { support: 'direct', source: 'nice-ng19', locator: 'Recommendation 1.7.3', anchor: 'ng19-1_7_3', quote: 'Offer non-weight-bearing treatment until definitive treatment can be started' },
    { support: 'partial', source: 'nice-ng19', locator: 'Recommendation 1.4.1 (Referral)', anchor: 'ng19-1_4_1', quote: 'Ulceration with fever or any signs of sepsis.',
      note: n('NICE 要求威胁肢体或生命的足部问题（溃疡伴发热或败血症征象、坏疽等）立即转急诊；NICE 对急性夏科足为 1 个工作日内转诊，本条统一写“当天就医”，更保守。', 'NICE refers limb- or life-threatening foot problems (ulceration with fever or sepsis signs, gangrene) immediately to acute services, and suspected acute Charcot foot within 1 working day; "same day" here is more cautious.', 'NICEは足を失う・命に関わる足の問題（発熱や敗血症のサインを伴う潰瘍、壊疽）は直ちに急性期へ、急性シャルコー足は1営業日以内の紹介としています。この項目の「当日受診」はより慎重です。') },
  ],
};
