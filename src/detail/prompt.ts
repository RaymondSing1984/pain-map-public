// 精细地图的 AI 提示词（阶段 4，设计文档 4.4、第 7 节）：由用户自己复制到外部模型，站内不调用 AI。
// 提示词要求模型对照症状逐条解释、列出不一致之处和要问医生的问题，不下诊断、不给剂量方案。
import type { L, Lang } from '../data/types';

const T: Record<string, L> = {
  intro: {
    zh: '请你作为谨慎的健康信息助手回答（你不是我的医生）。我对康复知识有一定了解，想在看医生前把情况理清楚，再找医生核实。请依据主流临床指南和公开资料回答，不要给出诊断，也不要给出具体的训练剂量或治疗方案。如果有任何需要急诊或当天就医的可能，请在第一句话就明确告诉我。',
    en: 'Please answer as a careful health-information assistant (you are not my doctor). I have some rehab knowledge and want to understand my situation before checking it with a doctor. Base your answer on mainstream clinical guidelines and public sources; do not give a diagnosis or specific exercise doses or treatment plans. If anything suggests I need emergency or same-day care, say so clearly in your first sentence.',
    ja: '慎重な健康情報アシスタントとして答えてください（あなたは私の主治医ではありません）。私はリハビリの知識がある程度あり、医師に確認する前に状況を整理したいと考えています。主要な診療ガイドラインと公開資料にもとづいて答え、診断や具体的な運動量・治療方針は示さないでください。救急や当日受診が必要な可能性があれば、最初の一文ではっきり伝えてください。',
  },
  description: { zh: '【我的描述（疼痛地图中自选）】', en: '[My description (chosen on a pain map)]', ja: '【私の症状（痛みマップで自分で選択）】' },
  flags: { zh: '【危险信号自查】', en: '[Warning-sign check]', ja: '【危険なサインの確認】' },
  flagsNone: { zh: '列出的危险信号都没有', en: 'None of the listed warning signs apply', ja: '表示された危険なサインはどれも当てはまらない' },
  considerations: {
    zh: '【疼痛地图按位置列出的需要考虑的情况（顺序不代表可能性，不是诊断）】',
    en: '[What the pain map lists to consider for this location (order does not mean likelihood; not a diagnosis)]',
    ja: '【痛みマップがこの場所で考えるべきとした状態（順番は可能性を表さず、診断ではない）】',
  },
  imaging: { zh: '【我勾选的影像报告用语】', en: '[Terms I ticked from my imaging report]', ja: '【チェックした画像検査の報告書の言葉】' },
  reportText: { zh: '【影像报告原文（已删除身份信息）】', en: '[Imaging report text (identifying details removed)]', ja: '【画像検査の報告書の原文（個人情報は削除済み）】' },
  notProvided: { zh: '（未提供）', en: '(not provided)', ja: '（未提供）' },
  answer: { zh: '【请你这样回答】', en: '[How I would like you to answer]', ja: '【回答の仕方】' },
};

const ANSWER_STEPS: Record<Lang, string[]> = {
  zh: [
    '1. 先判断有没有需要急诊或当天就医的情况。',
    '2. 如果提供了影像报告：逐条用通俗的话解释报告用语，说明哪些是常见的年龄相关改变，并对照我的描述（侧别、位置、放射范围），指出可能对得上和对不上的地方；不确定的地方请明确说不确定。',
    '3. 对上面列出的每种情况，说明我的描述中哪些特征支持、哪些不支持，以及还缺哪些信息。',
    '4. 列出我下次就诊时应该请医生做的检查和应该问的问题。',
    '5. 不要给出诊断结论或具体的训练剂量、用药方案。',
  ],
  en: [
    '1. First, say whether anything suggests I need emergency or same-day care.',
    '2. If a report is provided: explain each term in plain language, say which are common age-related changes, and compare them with my description (side, location, spread), pointing out what may and may not match; say clearly when you are unsure.',
    '3. For each condition listed above, say which features in my description fit, which do not, and what information is missing.',
    '4. List the tests I should ask about and the questions I should ask at my next appointment.',
    '5. Do not give a diagnosis or specific exercise doses or medication plans.',
  ],
  ja: [
    '1. まず、救急や当日受診が必要な状況かどうかを判断してください。',
    '2. 報告書がある場合：それぞれの言葉をわかりやすく説明し、よくある加齢変化かどうかを示したうえで、私の症状（左右・場所・広がり）と照らし合わせ、合いそうな点と合わない点を挙げてください。わからない点ははっきりそう書いてください。',
    '3. 上に挙げた各状態について、私の症状のどの特徴が当てはまり、どれが当てはまらないか、何の情報が足りないかを説明してください。',
    '4. 次の受診で医師にお願いすべき検査と、聞くべき質問を挙げてください。',
    '5. 診断の結論や、具体的な運動量・薬の方針は示さないでください。',
  ],
};

export interface DetailPromptInput {
  lang: Lang;
  description: string;
  flags: string[];
  considerations: string[];
  imaging: string[];
  reportText: string;
}

export function buildDetailPrompt(p: DetailPromptInput): string {
  const t = (k: keyof typeof T) => T[k][p.lang];
  const list = (items: string[]) => items.map(s => `- ${s}`);
  return [
    t('intro'),
    '',
    t('description'),
    p.description,
    '',
    t('flags'),
    ...(p.flags.length ? list(p.flags) : [`- ${t('flagsNone')}`]),
    '',
    t('considerations'),
    ...list(p.considerations),
    '',
    t('imaging'),
    ...(p.imaging.length ? list(p.imaging) : [t('notProvided')]),
    '',
    t('reportText'),
    p.reportText.trim() || t('notProvided'),
    '',
    t('answer'),
    ...ANSWER_STEPS[p.lang],
  ].join('\n');
}
