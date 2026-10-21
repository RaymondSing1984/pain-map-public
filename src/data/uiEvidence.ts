// 界面医疗文字的逐条出处（2026-10-21）：练习前必读、急救电话、分诊提示、就医指引。
// 规则同 evidence.ts：只用全球可直接打开的网页，摘录逐字核对；support 如实标注。
import type { Citation, L } from './types';

const n = (zh: string, en: string, ja: string): L => ({ zh, en, ja });
const d = (source: string, locator: string, quote: string): Citation => ({ support: 'direct', source, locator, quote });
const p = (source: string, locator: string, quote: string, note: L): Citation => ({ support: 'partial', source, locator, quote, note });
const none = (note: L): Citation => ({ support: 'none', note });

/** 与 UI.exerciseRules 逐条对应 */
export const EXERCISE_RULES_EVIDENCE: Citation[][] = [
  // 1 轻微牵拉不痛、缓慢不弹振
  [p('nhsinform-ex-knee', 'Stretching exercises', 'you should be able to feel a gentle stretch',
    n('NHS inform 写拉伸时应感到轻微牵拉、不应酸痛不适；“不要弹振”未在此页写出。', 'NHS inform says you should feel a gentle stretch that is not sore or uncomfortable; "no bouncing" is not stated on this page.', 'NHS inform は軽い伸びを感じ、痛みや不快感はないはずだとしています。「反動をつけない」はこのページにありません。'))],
  // 2 力量练习疼痛 ≤3/10、次日不加重
  [p('nhsinform-ex-knee', 'How to tell if you’re exercising at the right level – Pain during exercise', 'Aim to keep your pain within a rating of 0 to 5.',
    n('NHS inform 允许练习时疼痛到 5/10；本项目采用更严格的 3/10，该数值未找到直接出处。', 'NHS inform accepts pain up to 5/10 during exercise; this project uses a stricter 3/10, for which no direct source was found.', 'NHS inform は運動中の痛みを5/10まで許容しています。本プロジェクトはより厳しい3/10を採用しており、その数値の直接の出典はありません。')),
   p('nhsinform-ex-knee', 'Pain after exercise', 'Exercise should not make your existing knee pain worse overall.',
    n('支持“练习不应让原有疼痛整体加重”；“第二天不比之前更痛”是本项目的具体化。', 'Supports "exercise should not make existing pain worse overall"; "not worse the next day" is this project’s specific rule.', '「運動で元の痛みが全体として悪化しない」を支持します。「翌日に悪化しない」は本プロジェクトの具体化です。'))],
  // 3 出现麻木、刺痛、头晕、剧痛、持续加重即停止
  [p('nhsinform-ex-knee', 'When to stop', 'Stop these exercises if they make your symptoms worse, or if they cause new pain.',
    n('NHS inform 要求症状加重或出现新的疼痛时停止；“麻木、刺痛、头晕”这几项具体信号是本项目的补充。', 'NHS inform says to stop if symptoms get worse or new pain appears; numbness, tingling and dizziness are this project’s added signs.', 'NHS inform は症状が悪化したり新たな痛みが出たら中止するよう述べています。しびれ・ちくちく感・めまいは本プロジェクトが加えたサインです。')),
   d('nhsinform-ex-knee', 'Before you start', 'If you start to feel unwell stop these exercises immediately.')],
  // 4 以上数值只是通用参考
  [none(n('这是本项目对自身建议的说明（数值只是通用参考、不保证安全或疗效），不是需要外部出处的医学结论。', 'This is the project’s statement about its own advice (the figures are general guides, not guarantees), not a medical claim needing an outside source.', '本プロジェクト自身の助言についての説明（数値は一般的な目安で、安全や効果を保証しない）で、外部の出典が必要な医学的主張ではありません。'))],
  // 5 恢复时间
  [p('nhs-sprains', 'How long it takes for a sprain or strain to heal', 'After 2 weeks, most sprains and strains will feel better.',
    n('NHS 说多数扭拉伤 2 周后好转；“2–6 周明显改善”是本项目的概括。', 'NHS says most sprains and strains feel better after 2 weeks; "2–6 weeks to clearly improve" is this project’s summary.', 'NHS は多くの捻挫・肉離れが2週間で楽になるとしています。「2〜6週間ではっきり改善」は本プロジェクトの要約です。')),
   p('aaos-impingement', 'Nonsurgical Treatment', 'it may take several weeks to months for complete recovery',
    n('AAOS 说明肩袖相关疼痛完全恢复可能需要数周到数月；“6–12 周”是本项目的具体化。', 'AAOS says complete recovery from rotator cuff pain may take several weeks to months; "6–12 weeks" is this project’s figure.', 'AAOS は腱板関連の痛みの完全な回復に数週間〜数か月かかることがあるとしています。「6〜12週」は本プロジェクトの具体化です。')),
   p('aaos-plantar', 'Treatment', 'More than 90% of patients with plantar fasciitis will improve within 10 months of starting simple treatment methods.',
    n('支持“足底筋膜可能需要数月”。', 'Supports "plantar fascia problems can take months".', '「足底腱膜は数か月かかることがある」を支持します。')),
   d('nhs-tennis', 'Page summary', 'It usually goes away with rest but can sometimes last over a year.')],
  // 6 特殊人群先咨询；孕期避免长时间平躺；不憋气
  [p('nhs-pregnancy-exercise', 'Exercise tips when you’re pregnant', 'In later pregnancy, try to avoid any activity that involves lying flat on your back for more than a few minutes.',
    n('NHS 写的是“孕晚期”避免平躺超过几分钟，没有“20 周”的具体时间点。', 'NHS says "later pregnancy" and lying flat for more than a few minutes; it does not give the 20-week point.', 'NHS は「妊娠後期」に数分以上あおむけにならないようにとしており、「20週」という時点は示していません。')),
   p('nhs-activity-adults', 'Physical activity guidelines for adults', 'Speak to your GP first if you have not exercised for some time, or if you have medical conditions or concerns.',
    n('支持有基础疾病时先咨询医生；骨质疏松、骨折、术后、心肺疾病、易跌倒等具体人群和“不要憋气”是本项目列出的。', 'Supports asking a doctor first if you have medical conditions; the specific groups (osteoporosis, fracture, surgery, heart or lung disease, falls) and "do not hold your breath" are this project’s list.', '持病があればまず医師に相談することを支持します。骨粗しょう症・骨折・術後・心肺疾患・転倒しやすい人という具体的な対象と「息を止めない」は本プロジェクトによるものです。'))],
  // 7 4–6 周无改善就医
  [p('nhs-back', 'Non-urgent advice: See a GP if', 'it does not improve after treating it at home for a few weeks',
    n('NHS 写“几周”；“4–6 周”是本项目的具体化。', 'NHS says "a few weeks"; "4–6 weeks" is this project’s figure.', 'NHS は「数週間」で、「4〜6週間」は本プロジェクトの具体化です。'))],
];

/** 急救电话：与 UI.emergencyNumbers 中出现的顺序一致 */
export const EMERGENCY_NUMBER_EVIDENCE: Citation[] = [
  d('govuk-china-help', 'Emergency services in China', 'Ambulance: 120'),
  d('govuk-hongkong-help', 'Emergency services in Hong Kong', 'Telephone: 999 (ambulance, fire, police)'),
  d('govuk-macao-help', 'Emergency services in Macao', 'Telephone: 999 (ambulance, fire, police)'),
  d('govuk-taiwan-help', 'Emergency services in Taiwan', 'Ambulance and fire: 119'),
  d('govuk-japan-help', 'Emergency services in Japan', 'Ambulance: 119'),
  d('govuk-usa-help', 'Emergency services in the USA', 'Telephone: 911 (ambulance, fire, police)'),
  d('govuk-canada-help', 'Emergency services in Canada', 'Telephone: 911 (ambulance, fire, police)'),
  d('nhs-999', 'When to call 999', '999 is for life-threatening emergencies like serious road traffic accidents, strokes and heart attacks.'),
  d('govuk-australia-help', 'Emergency services in Australia', 'Telephone: 000 (ambulance, fire, police)'),
  d('ec-112', 'Need help?', '112 is the European emergency phone number, available everywhere in the EU, free of charge.'),
  d('govuk-india-help', 'Emergency services in India', 'Telephone: 112 (ambulance, fire, police)'),
];

export type NoteKey = 'severeNote' | 'injuryNote' | 'chronicNote' | 'childNote' | 'olderNote' | 'noAmbulance' | 'cannotReachDoctor';

export const NOTE_EVIDENCE: Record<NoteKey, Citation[]> = {
  severeNote: [
    p('nhs-hip', 'Non-urgent advice: See a GP if', 'hip pain is stopping you doing normal activities or affecting your sleep',
      n('NHS 在髋痛页面把影响睡眠或日常活动的疼痛列为看全科医生的理由；本条对所有部位适用是本项目的概括。', 'On its hip pain page NHS lists pain affecting sleep or daily activities as a reason to see a GP; applying this to all body areas is this project’s generalisation.', 'NHS は股関節痛のページで睡眠や日常生活に影響する痛みを受診の理由に挙げています。全部位に当てはめるのは本プロジェクトの一般化です。')),
  ],
  injuryNote: [
    d('nhs-sprains', 'Urgent advice: Get help from NHS 111 if', 'you cannot put any weight on it or walk more than a few steps'),
    d('nhs-sprains', 'Immediate action required: Call 999 or go to A&E if', 'the injured body part has changed shape or is pointing at an odd angle'),
    p('nhs-sprains', 'Urgent advice: Get help from NHS 111 if', 'a large amount of swelling or bruising',
      n('NHS 列出大量肿胀或淤青需联系 111，可能需要 X 光检查；“排除骨折和韧带损伤”是本项目的概括。', 'NHS lists a large amount of swelling or bruising as a reason to contact 111 and notes an X-ray may be needed; "rule out a fracture or ligament injury" is this project’s summary.', 'NHS は大きな腫れやあざを111への連絡の理由に挙げ、X線検査が必要な場合があるとしています。「骨折や靱帯損傷を除外」は本プロジェクトの要約です。')),
  ],
  chronicNote: [
    d('nice-ng193', 'Scope of the recommendations', 'pain that persists or recurs for more than 3 months'),
    p('nice-ng193', 'Recommendation 1.2.1', 'Offer a supervised group exercise programme to people aged 16 years and over to manage chronic primary pain',
      n('NICE 推荐用监督下的团体运动处理慢性原发性疼痛；“神经系统敏感化”的说法未在此处写出。', 'NICE recommends a supervised group exercise programme for chronic primary pain; "a more sensitive nervous system" is not stated here.', 'NICE は慢性一次性疼痛に監督下の集団運動を推奨しています。「神経系の過敏化」はここに書かれていません。')),
    p('nhs-chronic-pain', 'Get some gentle exercise', 'if you become more active gradually, it',
      n('NHS 说明逐渐增加活动不太可能造成损伤；并提到睡眠不足会加重疼痛。', 'NHS explains that becoming more active gradually is unlikely to cause harm, and notes that lack of sleep can make pain worse.', 'NHS は少しずつ活動を増やしても害はまずないと説明し、睡眠不足で痛みが悪化することにも触れています。')),
    d('nhs-chronic-pain', 'The sleep cure for pain', 'Sleep deprivation can also make pain worse.'),
  ],
  childNote: [
    none(n('“18 岁以下持续疼痛应由医生评估、练习按成人设计”是本项目的谨慎规则；核对的网页中未找到针对儿童青少年的同类原文。', '"Under-18s with ongoing pain should be assessed by a doctor; the exercises are designed for adults" is this project’s cautionary rule; no matching statement for children was found in the pages checked.', '「18歳未満の続く痛みは医師の評価を受ける、運動は成人向け」は本プロジェクトの慎重な規則で、照合したページに子ども向けの同様の記述は見つかりませんでした。')),
  ],
  olderNote: [
    p('nice-ng226', 'Recommendation 1.1.1', 'are 45 or over and',
      n('年龄相关的说法只找到 NICE 骨关节炎的临床诊断标准（45 岁及以上）；“50 岁以上新出现的不明原因疼痛更需排除其他疾病”未找到直接出处。', 'The only age-related source found is NICE’s clinical criteria for osteoarthritis (45 or over); "new unexplained pain after 50 needs other conditions ruled out" has no direct source.', '年齢に関する出典は NICE の変形性関節症の臨床診断基準（45歳以上）のみで、「50歳以上の新しい原因不明の痛みは他の病気の除外が必要」の直接の出典は見つかりませんでした。')),
  ],
  noAmbulance: [
    d('nhs-ae', 'When to go to A&E', 'Do not drive to A&E. Ask someone to drive you or call 999 and ask for an ambulance.'),
  ],
  cannotReachDoctor: [
    p('nhs-ae', 'Urgent advice: Get help from NHS 111 if', 'NHS 111 can check your symptoms and tell you what to do.',
      n('NHS 建议先通过 111 电话咨询；本项目改写为“电话咨询医院、社区医生或药师”，以适用于没有 111 的地区。症状加重时直接去急诊的具体情形是本项目列出的。', 'NHS advises phoning 111 for advice; this project rewords it as "phone a clinic, community doctor or pharmacist" for places without 111. The list of reasons to go straight to the emergency department is this project’s.', 'NHS はまず111に電話で相談するよう勧めています。本プロジェクトは111がない地域向けに「病院・地域の医師・薬剤師に電話相談」と言い換えています。直接救急へ行く具体的な状況は本プロジェクトによるものです。')),
  ],
};
