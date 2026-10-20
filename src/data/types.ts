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
  /** 支持动作/训练类别的来源；具体入门剂量不等于指南统一处方 */
  sources?: string[];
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

export interface GuidanceGroup {
  id: GuidanceGroupId;
  title: L;
  /** 基于临床指南的通用建议 */
  advice: LList;
  /** 依据来源（指南名称），供审核与追溯 */
  sources: string[];
}
