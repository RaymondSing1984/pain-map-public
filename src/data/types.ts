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
  /** 无足够网页依据列出具体肌肉时，说明原因；不为了填满列表而猜测。 */
  muscleMappingNote?: L;
  /** 部位相关的训练选项，不代表这些肌肉是疼痛来源 */
  exercises?: string[];
  /** 区域特有的危险信号 id（见 redFlags.ts） */
  redFlags: string[];
  /** 该区域疼痛常见的非肌肉原因提示（让用户知道“不一定是肌肉”） */
  notMuscle?: L;
}

export interface RegionMuscle {
  muscle: string;
  /** local=局部解剖关联，不代表疼痛来源；referred 只可用于有具体网页证据的牵涉痛关联 */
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

/** 2026-10-21 起只使用网页来源（不再使用 NotebookLM 中的书籍） */
export type EvidenceSource = WebSource;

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

// ---- 精细地图（见 docs/detail-map-design.md）----

export type DetailMapId = 'knee' | 'lowBack' | 'neck';

/** 左右侧选择：膝部为哪条腿，腰部另有“正中” */
export type DetailSideId = 'left' | 'right' | 'both' | 'center';

export interface DetailSide {
  id: DetailSideId;
  label: L;
  /** “我的描述”开头，如“右膝”“腰部左侧” */
  place: L;
}

/** 精细地图的一个视角（每张图独立坐标系） */
export interface DetailView {
  id: string;
  label: L;
}

/** 子区域。id 会写进用户数据，永久冻结 */
export interface DetailZone {
  id: string;
  label: L;
  /** 怎么在自己身上找到这个位置 */
  hint?: L;
  /** 回落到 regions.ts 的区域（练习、AI 提示词） */
  parentRegions: string[];
  /** 鉴别项 id（见 CONSIDERATIONS），固定顺序，不表示可能性；不随用户输入排序或筛选 */
  considerations: string[];
  /** 无足够依据列出鉴别项时说明原因 */
  considerationNote?: L;
  /** 子区域专属的就医提示 */
  seeDoctor?: LList;
  /** “也可能不是这里的问题”：牵涉痛、内脏等 */
  notHere?: LList;
  /** 选中时置顶的危险信号 id */
  pinnedFlags?: string[];
  /** “说不清 / 整片都疼” */
  diffuse?: boolean;
}

/** 已下线的子区域：只留 id 和名称，供康复日志里的旧记录显示 */
export interface RetiredDetailZone {
  id: string;
  map: DetailMapId;
  label: L;
  /** 下线日期与原因，供审核追溯 */
  retiredAt: string;
  reason: string;
}

/** 描述问题的一个选项：用户回答与鉴别特征的对应键为 `${question}:${option}` */
export interface DetailOption {
  id: string;
  label: L;
}

export interface DetailQuestion {
  id: string;
  label: L;
  /** “我的描述”里用的短名 */
  short: L;
  multi?: boolean;
  /** 配图：腿部 / 手臂放射范围示意（不对应神经节段） */
  figure?: 'legRadiation' | 'armRadiation';
  options: DetailOption[];
}

export interface DetailFeature {
  text: L;
  /** 与哪些回答一致（`${question}:${option}`），用于“与你的描述相同”标记；只标记，不汇总 */
  matches?: string[];
}

/** 鉴别项：可跨子区域复用 */
export interface Consideration {
  id: string;
  name: L;
  supporting: DetailFeature[];
  /** 不支持的特征 / 需要警惕的情况 */
  against: LList;
  /** 医生常用的检查：只写用途，不写步骤 */
  clinicianTests: { name: L; purpose: L }[];
  imaging?: L;
  /** 建议问医生的问题（不需要出处，但须与有出处的内容对应） */
  verifyQuestions: LList;
}

export interface DetailMap {
  id: DetailMapId;
  title: L;
  sideLabel: L;
  sides: DetailSide[];
  /** 选择左右侧后的补充说明 */
  sideNote?: Partial<Record<DetailSideId, L>>;
  views: DetailView[];
  zones: DetailZone[];
  questions: DetailQuestion[];
  /** 必答危险信号，顺序即显示顺序 */
  flags: string[];
  /** 部位通用的就医提示 */
  seeDoctor: LList;
  /** 部位通用的“也可能不是这里的问题”（如髋部问题引起膝痛），不论选哪个子区域都显示 */
  notHere?: LList;
  guidance: GuidanceGroupId;
}

/** 影像报告术语（设计文档 4.4）：内容按术语固定，不随用户输入变化；id 会写进用户数据，永久冻结 */
export interface ImagingTerm {
  id: string;
  map: DetailMapId;
  modality: ('mri' | 'xray' | 'us' | 'ct')[];
  name: L;
  /** 这个词是什么意思；仅作危险提示的术语可省略 */
  meaning?: L;
  /** 无症状人群中的常见程度，必须有出处 */
  asymptomatic?: L;
  /** 通常对应的症状 */
  typical?: L;
  /** 分级或分型的含义（只解释，不据此给建议） */
  grades?: { label: L; meaning: L }[];
  /** 并排对照：通常对应的子区域与放射范围（选项 id） */
  typicalZones?: string[];
  typicalRadiation?: string[];
  /** 报告出现这个词时置顶的危险信号（复用 redFlags.ts 的文字与出处） */
  alertFlag?: string;
  /** 报告是否常写节段（如 L4/5），决定是否显示节段输入框 */
  hasLevel?: boolean;
  /** 问题模板：{side}、{level} 由用户勾选或填写的内容替换 */
  verifyQuestions: LList;
}
