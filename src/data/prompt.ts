// 生成供用户复制到 AI 聊天工具的提示词，以及推荐模型列表。
// 产品决策：暂不在站内直接调用 AI（无后端、无费用、无隐私数据上传），由用户自行复制粘贴。
import type { Lang, LList } from './types';

export interface PromptInput {
  lang: Lang;
  /** 已格式化的部位描述，例如 “腰部（左侧）”；第一个是主要部位，症状问题只针对它 */
  areas: string[];
  duration?: string;
  severity?: string;
  onset?: string;
  age?: string;
  /** 用户勾选的危险信号文本；null 表示尚未作答 */
  flags: string[] | null;
  /** 勾选项中是否含“立即急救”级别 */
  emergency?: boolean;
  /** 勾选项中是否含“当天就医”级别 */
  sameDay?: boolean;
  /** 勾选项中是否含“尽快就医”级别 */
  urgent?: boolean;
  muscles: string[];
}

const T = {
  intro: {
    zh: '请你作为一个谨慎的健康信息助手（你不是我的医生）回答。我没有医学背景，暂时不方便看医生，希望你帮我分析疼痛的可能原因，并给出安全、以主流临床指南为依据的自我处理建议。但请不要因为我看医生不方便而降低就医建议的标准：只要有需要急诊或当天就医的可能，请在第一句话就明确告诉我，并且不要提供替代就医的居家方案。',
    en: 'Please answer as a careful health-information assistant (you are not my doctor). I have no medical background and it is hard for me to see a doctor at the moment. Please help me understand the possible causes of my pain and give safe self-care advice based on mainstream clinical guidelines. But do not lower your standard for recommending medical care because access is hard for me: if anything suggests I need emergency or same-day care, tell me clearly in your first sentence and do not offer home care as a substitute.',
    ja: '慎重な健康情報アシスタントとして（あなたは私の主治医ではありません）答えてください。私は医学の知識がなく、今はすぐに医師にかかることが難しい状況です。痛みの考えられる原因を一緒に考え、主要な診療ガイドラインに基づいた安全なセルフケアの助言をください。ただし、受診が難しいからといって受診の助言の基準は下げないでください。救急や当日受診が必要な可能性があれば、最初の一文ではっきり伝え、受診の代わりになるセルフケアは示さないでください。',
  },
  situation: { zh: '【我的情况】', en: '[My situation]', ja: '【私の状況】' },
  areas: { zh: '主要疼痛部位', en: 'Main painful area', ja: '主に痛む場所' },
  otherAreas: { zh: '其他疼痛部位（情况可能不同，详见补充说明）', en: 'Other painful areas (may differ — see additional details)', ja: 'ほかに痛む場所（状況が異なる場合あり。補足を参照）' },
  duration: { zh: '主要部位疼了多久', en: 'Main area — how long', ja: '主な部位の期間' },
  severity: { zh: '主要部位疼痛程度', en: 'Main area — severity', ja: '主な部位の痛みの強さ' },
  onset: { zh: '主要部位的起因', en: 'Main area — how it started', ja: '主な部位のきっかけ' },
  age: { zh: '年龄段', en: 'Age group', ja: '年齢層' },
  unknown: { zh: '未填写', en: 'not given', ja: '未回答' },
  flagsNone: { zh: '危险信号自查：网页列出的危险信号都没有', en: 'Warning-sign check: none of the listed warning signs apply', ja: '危険なサインのチェック：表示された危険なサインはどれも当てはまらない' },
  flagsSome: { zh: '危险信号自查：我勾选了以下几项', en: 'Warning-sign check: I ticked the following', ja: '危険なサインのチェック：次の項目にチェックした' },
  flagsEmergency: { zh: '注意：我勾选了需要立即急救的危险信号', en: 'Note: I ticked a warning sign that needs emergency care', ja: '注意：今すぐ救急が必要な危険なサインにチェックした' },
  flagsSameDay: { zh: '注意：我勾选了需要当天就医的危险信号，请优先判断是否需要当天面诊，对活动或锻炼建议保持谨慎', en: 'Note: I ticked a warning sign that needs a doctor the same day; please first judge whether I need to be seen today and be cautious about activity or exercise advice', ja: '注意：当日中の受診が必要な危険なサインにチェックした。まず今日診察が必要かを判断し、運動や活動のアドバイスは慎重に' },
  flagsUrgent: { zh: '注意：我勾选了需要尽快（几天内）就医的危险信号，请先判断我应在多长时间内就医', en: 'Note: I ticked a warning sign that needs a doctor soon (within a few days); please first judge how soon I should be seen', ja: '注意：早め（数日以内）の受診が必要な危険なサインにチェックした。まず、どのくらいの期間内に受診すべきか判断してください' },
  flagsSkipped: { zh: '危险信号自查：未完成', en: 'Warning-sign check: not completed', ja: '危険なサインのチェック：未完了' },
  muscles: { zh: '疼痛地图按部位列出的解剖参考（并非已确定的疼痛来源，请勿据此优先诊断）', en: 'Anatomical references listed by area on a pain map (not established pain sources; do not prioritize diagnoses from this list)', ja: '痛みマップが部位に応じて示した解剖の参考（確認された痛みの原因ではなく、この一覧で診断を優先しないでください）' },
  extra: { zh: '【补充说明（请自己填写，不知道的可以删掉）】', en: '[Additional details (fill in yourself; delete what you do not know)]', ja: '【補足（自分で記入してください。わからない項目は削除してOK）】' },
  answer: { zh: '【请你这样回答】', en: '[How I would like you to answer]', ja: '【回答の仕方】' },
};

const EXTRA_FIELDS: LList = {
  zh: [
    '其他部位各自的情况（疼了多久、怎么开始的，如果和主要部位不同请分别写）：',
    '具体年龄：',
    '性别：',
    '疼痛的感觉（酸痛 / 刺痛 / 烧灼 / 沿某处放射 / 麻木）：',
    '什么动作或姿势会加重，什么会减轻：',
    '早上、白天、夜间哪个时候最痛：',
    '是否有麻木、无力、发热、体重下降等其他症状：',
    '既往疾病（如糖尿病、骨质疏松、癌症、免疫力低下）、是否怀孕：',
    '正在服用或最近用过的药物（尤其抗凝/抗血小板药、他汀类、激素、氟喹诺酮类抗生素如左氧氟沙星）：',
    '职业和日常活动（例如每天坐多久、做什么运动）：',
    '已经尝试过的方法及效果：',
  ],
  en: [
    'Other areas, each described separately (how long, how it started — if different from the main area):',
    'Exact age:',
    'Sex:',
    'What the pain feels like (aching / sharp / burning / shooting along somewhere / numb):',
    'Which movements or positions make it worse, and what eases it:',
    'When is it worst — morning, daytime or night:',
    'Any numbness, weakness, fever, weight loss or other symptoms:',
    'Past medical conditions (e.g. diabetes, osteoporosis, cancer, a weakened immune system), pregnancy:',
    'Current or recent medicines (especially blood thinners/antiplatelets, statins, steroids, fluoroquinolone antibiotics such as levofloxacin):',
    'Job and daily activities (e.g. hours sitting per day, sports):',
    'What I have already tried and how it worked:',
  ],
  ja: [
    'ほかの部位それぞれの状況（期間・きっかけが主な部位と違う場合は部位ごとに）：',
    '年齢：',
    '性別：',
    '痛みの感じ（だるい／刺すような／焼けるような／どこかへ走る／しびれ）：',
    '悪化する動作・姿勢、楽になること：',
    '朝・日中・夜のどの時間帯がいちばん痛いか：',
    'しびれ、脱力、発熱、体重減少などほかの症状の有無：',
    '持病（糖尿病・骨粗しょう症・がん・免疫力の低下など）、妊娠の有無：',
    '服用中または最近使った薬（特に抗凝固薬・抗血小板薬、スタチン、ステロイド、レボフロキサシンなどのニューキノロン系抗菌薬）：',
    '仕事と日常の活動（1日に座っている時間、している運動など）：',
    'すでに試したことと、その効果：',
  ],
};

// 第 3、4 条是自我处理与练习；勾选了急救或当天就医项时换成 GATED_RULE，与站内“就医前不要做练习”的提示一致
const ANSWER_RULES: LList = {
  zh: [
    '先根据我的信息判断是否有需要立即就医或尽快就医的危险信号。只要已有信息提示可能需要急诊或当天就医，就在第一句话说明，不要等我回答问题。其余内容如果信息不足，请先向我提出 3–5 个最关键的问题，等我回答后再继续。',
    '列出最可能的几种原因（包括肌肉以外的原因，如关节、神经、内脏），说明各自支持和不支持的理由。不要给出确定诊断。',
    '给出以主流临床指南（如 NICE、JOSPT、WHO 等）为依据的自我处理方案：每个练习的动作要点、次数、频率、如何进阶，以及日常生活中的调整。次数和频率请说明出自哪份指南；指南没有统一剂量时，请说明这是你建议的起始量，不是指南规定。',
    '告诉我应该避免什么，以及练习时如何判断强度是否合适。',
    '明确说明出现哪些情况、或多长时间没有改善时必须就医，以及应该挂哪个科。',
    '使用通俗易懂的语言，尽量避免专业术语；必须使用时请解释。',
    '如果提到任何药物，请说明常见禁忌，不要给具体剂量，并提醒我先咨询药师或医生。',
    '如果我未满 18 岁或正在怀孕，请按儿童或孕期的更保守标准回答。',
    '请用我写这段话的语言回答。',
  ],
  en: [
    'First decide whether any of my information suggests I need emergency or prompt medical care. If what I have already told you suggests I may need emergency or same-day care, say so in your first sentence without waiting for answers to any questions. For everything else, if you do not have enough information, ask me the 3–5 most important questions first and wait for my answers.',
    'List the most likely causes (including non-muscle causes such as joints, nerves and internal organs), with the reasons for and against each. Do not give a definite diagnosis.',
    'Give a self-care plan based on mainstream clinical guidelines (e.g. NICE, JOSPT, WHO): key points for each exercise, repetitions, frequency, how to progress, and changes to daily life. Say which guideline each repetition or frequency comes from; where guidelines give no standard dose, say that the amount is your suggested starting point rather than a guideline figure.',
    'Tell me what to avoid and how to judge whether the exercise intensity is right.',
    'Say clearly which signs, or how long without improvement, mean I must see a doctor, and which kind of doctor or department.',
    'Use plain language and avoid jargon; explain any technical terms you must use.',
    'If you mention any medicine, list the common reasons not to take it, do not give specific doses, and remind me to check with a pharmacist or doctor first.',
    'If I am under 18 or pregnant, use the more cautious standards for children or pregnancy.',
    'Please answer in the language I wrote this in.',
  ],
  ja: [
    'まず、私の情報から、すぐに救急受診や早めの受診が必要な危険なサインがないか判断してください。すでに伝えた情報から救急や当日受診が必要な可能性があれば、質問への回答を待たずに最初の一文で伝えてください。それ以外の点で情報が足りなければ、最も重要な質問を3〜5個先に聞き、私の回答を待ってから続けてください。',
    '考えられる原因を可能性の高い順に挙げ（関節、神経、内臓など筋肉以外も含む）、それぞれ支持する点・否定する点を説明してください。確定診断はしないでください。',
    '主要な診療ガイドライン（NICE、JOSPT、WHOなど）に基づくセルフケアの計画を示してください：各運動のポイント、回数、頻度、進め方、日常生活での工夫。回数や頻度はどのガイドラインに基づくかを示し、ガイドラインに決まった量がない場合は、ガイドラインの数値ではなくあなたが提案する開始量であると明記してください。',
    '避けるべきこと、運動の強さが適切かどうかの判断方法を教えてください。',
    'どんな症状が出たら、またはどのくらい改善しなければ受診すべきか、何科を受診すべきかをはっきり示してください。',
    '専門用語はできるだけ避け、わかりやすい言葉で。使う場合は説明を加えてください。',
    '薬に触れる場合は、よくある禁忌を説明し、具体的な用量は示さず、まず薬剤師か医師に相談するよう促してください。',
    '私が18歳未満または妊娠中の場合は、子どもや妊娠中向けのより慎重な基準で答えてください。',
    'この文章と同じ言語で答えてください。',
  ],
};

const GATED_RULE = {
  zh: '因为我勾选了需要立即急救或当天就医的危险信号：在医生评估之前，不要给我练习方案或替代就医的居家处理；只说明就医前需要注意什么，以及症状加重时该怎么办。',
  en: 'Because I ticked a warning sign that needs emergency or same-day care: do not give me an exercise plan or home care in place of being seen before a doctor has assessed me; only tell me what to watch out for before I am seen and what to do if symptoms get worse.',
  ja: '救急または当日受診が必要な危険なサインにチェックしたため、医師の診察を受けるまでは運動の計画や受診の代わりになるセルフケアは示さず、受診までに気をつけることと、症状が悪化したときにどうするかだけを伝えてください。',
};

export function buildPrompt(p: PromptInput): string {
  const l = p.lang;
  const sep = l === 'en' ? ': ' : '：';
  const list = (xs: string[]) => xs.join(l === 'en' ? '; ' : '；');
  const lines: string[] = [];
  lines.push(T.intro[l], '', T.situation[l]);
  lines.push(`- ${T.areas[l]}${sep}${p.areas[0] ?? T.unknown[l]}`);
  if (p.areas.length > 1) lines.push(`- ${T.otherAreas[l]}${sep}${list(p.areas.slice(1))}`);
  lines.push(`- ${T.duration[l]}${sep}${p.duration ?? T.unknown[l]}`);
  lines.push(`- ${T.severity[l]}${sep}${p.severity ?? T.unknown[l]}`);
  lines.push(`- ${T.onset[l]}${sep}${p.onset ?? T.unknown[l]}`);
  lines.push(`- ${T.age[l]}${sep}${p.age ?? T.unknown[l]}`);
  if (p.emergency) lines.push(`- ${T.flagsEmergency[l]}`);
  else if (p.sameDay) lines.push(`- ${T.flagsSameDay[l]}`);
  else if (p.urgent) lines.push(`- ${T.flagsUrgent[l]}`);
  if (p.flags === null) lines.push(`- ${T.flagsSkipped[l]}`);
  else if (p.flags.length === 0) lines.push(`- ${T.flagsNone[l]}`);
  else {
    lines.push(`- ${T.flagsSome[l]}${sep}`);
    p.flags.forEach(f => lines.push(`  · ${f}`));
  }
  if (p.muscles.length) lines.push(`- ${T.muscles[l]}${sep}${list(p.muscles)}`);
  lines.push('', T.extra[l]);
  EXTRA_FIELDS[l].forEach(f => lines.push(`- ${f}`));
  lines.push('', T.answer[l]);
  const rules = p.emergency || p.sameDay ? [...ANSWER_RULES[l].slice(0, 2), GATED_RULE[l], ...ANSWER_RULES[l].slice(4)] : ANSWER_RULES[l];
  rules.forEach((r, i) => lines.push(`${i + 1}. ${r}`));
  return lines.join('\n');
}

export interface ModelSuggestion {
  name: string;
  url: string;
  /** 适用地区/特点，三语 */
  note: Record<Lang, string>;
  region: 'cn' | 'intl';
}

// 只列服务名称，不写具体版本号（版本更新快）；界面提示用户选择最新最强模型并开启深度思考。
export const MODELS: ModelSuggestion[] = [
  {
    name: 'DeepSeek',
    url: 'https://chat.deepseek.com',
    region: 'cn',
    note: { zh: '中国大陆可直接使用，目前有免费版（以官网为准），可开启“深度思考”', en: 'Available in mainland China, currently has a free tier (check the website), has a "DeepThink" mode', ja: '中国本土で利用可、現在は無料版あり（公式サイトで確認）、「深度思考」モードあり' },
  },
  {
    name: '通义千问 Qwen',
    url: 'https://tongyi.aliyun.com',
    region: 'cn',
    note: { zh: '中国大陆可直接使用，目前有免费版（以官网为准）', en: 'Available in mainland China, currently has a free tier (check the website)', ja: '中国本土で利用可、現在は無料版あり（公式サイトで確認）' },
  },
  {
    name: 'Kimi',
    url: 'https://www.kimi.com',
    region: 'cn',
    note: { zh: '中国大陆可直接使用，目前有免费版（以官网为准）', en: 'Available in mainland China, currently has a free tier (check the website)', ja: '中国本土で利用可、現在は無料版あり（公式サイトで確認）' },
  },
  {
    name: '豆包 Doubao',
    url: 'https://www.doubao.com',
    region: 'cn',
    note: { zh: '中国大陆可直接使用，目前有免费版（以官网为准），可开启深度思考', en: 'Available in mainland China, currently has a free tier (check the website), has a deep-thinking mode', ja: '中国本土で利用可、現在は無料版あり（公式サイトで確認）、深い思考モードあり' },
  },
  {
    name: 'Claude',
    url: 'https://claude.ai',
    region: 'intl',
    note: { zh: '中国大陆以外地区可用，可开启扩展思考', en: 'Available outside mainland China, has extended thinking', ja: '中国本土以外で利用可、拡張思考モードあり' },
  },
  {
    name: 'ChatGPT',
    url: 'https://chatgpt.com',
    region: 'intl',
    note: { zh: '中国大陆以外地区可用，可选择推理模型', en: 'Available outside mainland China, has reasoning models', ja: '中国本土以外で利用可、推論モデルを選択可' },
  },
  {
    name: 'Gemini',
    url: 'https://gemini.google.com',
    region: 'intl',
    note: { zh: '中国大陆以外地区可用', en: 'Available outside mainland China', ja: '中国本土以外で利用可' },
  },
];

/** 中文界面优先展示国内可用的模型，英/日文界面优先展示国际模型 */
export function modelsFor(lang: Lang): ModelSuggestion[] {
  const first = lang === 'zh' ? 'cn' : 'intl';
  return [...MODELS.filter(m => m.region === first), ...MODELS.filter(m => m.region !== first)];
}
