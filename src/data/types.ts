// 全站共用的数据类型。医疗内容全部以三语对象 L 存储，便于审核时逐条对照。

export type Lang = 'zh' | 'en' | 'ja';
export const LANGS: Lang[] = ['zh', 'en', 'ja'];

/** 三语文本。三种语言必须同时存在（由 tests/data.test.ts 校验）。 */
export type L = Record<Lang, string>;
/** 三语列表。三种语言的条目数必须相同。 */
export type LList = Record<Lang, string[]>;

export type View = 'front' | 'back';

/** 体表区域：用户点击的单位。一个区域可以同时出现在正/背面视图（如手）。 */
export interface Region {
  id: string;
  label: L;
  /** 对应的健康指导分组（见 guidance.ts） */
  group: GuidanceGroupId;
  /** 候选解剖结构，顺序不表示诊断概率 */
  muscles: RegionMuscle[];
  /** 部位相关的训练选项，不代表这些肌肉是疼痛来源 */
  exercises?: string[];
  /** 区域特有的危险信号 id（见 redFlags.ts） */
  redFlags: string[];
  /** 该区域疼痛常见的非肌肉原因提示（让用户知道“不一定是肌肉”） */
  notMuscle?: L;
}

export interface RegionMuscle {
  muscle: string;
  /** local=肌肉就在疼痛处；referred=牵涉痛，肌肉在别处但痛感投射到这里 */
  kind: 'local' | 'referred';
}

export interface Muscle {
  id: string;
  name: L;
  /** 英文/拉丁学名，三语界面都显示，方便用户搜索 */
  latin: string;
  /** 在体表图上高亮的区域（用作“肌肉位置配图”） */
  showOn: string[];
  where: L;
  pain: L;
  causes: LList;
  /** 简单、安全的自我判断方法（可选） */
  check?: L;
  exercises: string[];
  tips: LList;
  avoid: LList;
}

export type ExerciseKind = 'stretch' | 'strength' | 'mobility' | 'release' | 'general';

export interface Exercise {
  id: string;
  kind: ExerciseKind;
  name: L;
  steps: LList;
  dose: L;
  caution?: L;
  /** 简笔画姿势 id（见 components/pictograms.ts）；缺省则不显示配图 */
  pose?: string;
}

/** emergency=立即急救；sameDay=当天就医；urgent=尽快（数天内）就医 */
export type RedFlagLevel = 'emergency' | 'sameDay' | 'urgent';

export interface RedFlag {
  id: string;
  level: RedFlagLevel;
  text: L;
}

export type GuidanceGroupId =
  | 'headNeck'
  | 'shoulderArm'
  | 'elbowHand'
  | 'chestAbdomen'
  | 'back'
  | 'hipThigh'
  | 'knee'
  | 'legFoot';

// ---- 证据溯源（见 evidence.ts）----

/**
 * direct=原文直接支持；partial=只支持一部分，note 说明差异；
 * guideline=只能定位到整份指南（原文页面有机器人验证或付费墙，未逐段核对）；
 * none=核对过的来源中未找到出处（项目自定规则），note 说明。
 */
export type EvidenceSupport = 'direct' | 'partial' | 'guideline' | 'none';

export interface WebSource {
  kind: 'web';
  id: string;
  title: string;
  publisher: string;
  url: string;
  /** 页面审阅日期或发表年份，按原文书写 */
  date?: string;
  /** botCheck=页面有机器人验证，用户可正常打开，但无法自动核对原文 */
  access?: 'botCheck';
}

export interface BookSource {
  kind: 'book';
  id: string;
  title: string;
  edition: string;
  authors: string;
  publisher: string;
  year: string;
  isbn: string;
}

export type EvidenceSource = WebSource | BookSource;

/** 书内定位：章 › 节 › 段落/表格行。所用电子文本无页码，以段首原句辅助查找。 */
export interface BookLocator {
  chapter: string;
  section: string;
  item: string;
}

export interface Citation {
  support: EvidenceSupport;
  /** 来源 id（evidence.ts 的 SOURCES）；support=none 时可省略 */
  source?: string;
  /** 原文中的位置，如 “Recommendation 1.2.7”“Abstract – Results” */
  locator?: string;
  /** 原文页面的 HTML 锚点 id */
  anchor?: string;
  /** 原文逐字摘录（来源语言）；网页链接据此生成文本片段，直接滚动并高亮到该句 */
  quote?: string;
  book?: BookLocator;
  /** 与本项目表述的差异或限制 */
  note?: L;
}

/** 一个练习的出处：动作本身、剂量、注意事项分开标注（剂量多为本项目约定，如实标为 none） */
export interface ExerciseEvidence {
  movement: Citation[];
  dose: Citation[];
  /** 仅当练习有 caution 字段时存在 */
  caution?: Citation[];
}

/** 肌肉卡片逐项出处：单段文字一组；列表字段与原列表逐条对应（外层下标 = 第几条） */
export interface MuscleEvidence {
  where: Citation[];
  pain: Citation[];
  causes: Citation[][];
  /** 仅当肌肉有 check 字段时存在 */
  check?: Citation[];
  tips: Citation[][];
  avoid: Citation[][];
}

export interface GuidanceGroup {
  id: GuidanceGroupId;
  title: L;
  /** 基于临床指南的通用建议 */
  advice: LList;
  /** 依据来源（指南名称），供审核与追溯 */
  sources: string[];
}
