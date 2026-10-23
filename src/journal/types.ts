// “我的康复”用户数据类型（设计见 docs/rehab-journal-design.md 第 3 节，试用范围见第 10 节）。
// 用户数据只存 id 引用与用户自己输入的内容；动作名称、步骤等库内容运行时从 EXERCISE_MAP 取。
// 注意：用户数据结构里不使用 zh / en / ja 作为键，避免被 tests/i18nCheck.ts 误判为翻译对象。

import type { Lang } from '../data/types';
import type { DetailSnapshot } from '../detailHandoff';

export type ISODateTime = string; // new Date().toISOString()
export type LocalDate = string; // 'YYYY-MM-DD'，用户所在地的日历日
export type Uuid = string;

/** 用户自由文本：不翻译，交接单原样输出并标注“患者原文” */
export interface UserText {
  text: string;
  /** 书写时的界面语言，只用于标注 */
  writtenIn?: Lang;
}

export interface Base {
  id: Uuid;
  createdAt: ISODateTime;
  updatedAt: ISODateTime;
  /** 软删除；真正清除只在“清空全部数据”时发生 */
  deletedAt?: ISODateTime;
}

export interface Profile extends Base {
  displayName?: string;
  birthYear?: number;
  otherConditions?: UserText;
  medications?: UserText;
  allergies?: UserText;
  /** 交接单默认输出语言（独立于界面语言） */
  handoffLang: Lang;
  /** 康复模块免责声明的同意版本与时间（持久保存） */
  consent?: { version: number; at: ISODateTime };
}

export type Side = 'left' | 'right' | 'both' | 'center';

/** 一个康复问题。试用版界面只支持一个，数据模型保留多个 */
export interface Condition extends Base {
  title: UserText;
  /** regions.ts 的 id */
  regionIds: string[];
  side?: Side;
  onsetDate?: LocalDate;
  status: 'active' | 'resolved' | 'paused';
  /**
   * 每周复查勾选了急救 / 当天就医项后，方案整体暂停；
   * 用户记录新就诊或主动确认“已就医，医生允许继续”后解除（记录在此）
   */
  safetyClearedAt?: ISODateTime;
  /** 从精细地图保存的位置与回答（只存 id，交接单按输出语言重新生成“我的描述”）；旧数据没有这个字段 */
  detailSnapshots?: DetailSnapshot[];
}

export type ClinicianRole = 'orthopedics' | 'rehabMedicine' | 'physiotherapist' | 'gp' | 'sportsMedicine' | 'other';

export interface Clinician {
  name?: string;
  facility?: string;
  role?: ClinicianRole;
}

/** 处方 / 限制的生命周期：区分“被新指示取代”与“医生让停、没有替代” */
export type ItemStatus =
  | { kind: 'active' }
  | { kind: 'stopped'; byVisitId: Uuid; at: LocalDate }
  | { kind: 'superseded'; byVisitId: Uuid; byItemId: Uuid; at: LocalDate };

export interface StructuredDose {
  sets?: number;
  reps?: number;
  holdSeconds?: number;
  minutes?: number;
  timesPerDay?: number;
  daysPerWeek?: number;
  /** 医生给的疼痛上限 0–10；不填时显示库的通用规则并注明“通用参考” */
  painCeiling?: number;
  freeText?: UserText;
}

export interface Prescription {
  id: Uuid;
  /** EXERCISE_MAP 中的 id；库里没有的动作用 customExercise */
  exerciseId?: string;
  customExercise?: { name: UserText; description?: UserText };
  dose: StructuredDose;
  doctorWords?: UserText;
  side?: 'left' | 'right' | 'both';
  provenance: 'patientTranscribed';
  status: ItemStatus;
}

export interface Restriction {
  id: Uuid;
  text: UserText;
  /** 具体日期到期；不填 = 直到医生改变 */
  until?: LocalDate;
  provenance: 'patientTranscribed';
  status: ItemStatus;
}

export type ReviewDecision = 'keep' | 'modify' | 'stop' | 'notMentioned';

/** 新就诊时对之前仍有效的指示的逐条处理 */
export interface PreviousItemReview {
  kind: 'prescription' | 'restriction';
  visitId: Uuid;
  itemId: Uuid;
  decision: ReviewDecision;
  /** decision = modify 时，本次就诊中替代它的新条目 */
  replacedBy?: Uuid;
}

export type HandoffShown = 'shown' | 'notShown' | 'notBrought' | 'noHandoff';

export interface Visit extends Base {
  conditionIds: Uuid[];
  date: LocalDate;
  clinician: Clinician;
  diagnoses: { text: UserText; provenance: 'patientTranscribed' }[];
  restrictions: Restriction[];
  prescriptions: Prescription[];
  otherAdvice?: UserText;
  nextVisit?: { date?: LocalDate; note?: UserText };
  /** 草稿：稍后补全；草稿中的处方和限制照常生效 */
  draft: boolean;
  reviewOfPrevious?: PreviousItemReview[];
  /** 试用观察（可选，可跳过）：上次的交接单是否给这位医生看了 */
  handoffShown?: HandoffShown;
}

export interface ItemRef {
  visitId: Uuid;
  itemId: Uuid;
  kind: 'prescription' | 'restriction';
}

export interface ConflictResolution {
  chosen: 'a' | 'b' | 'pauseBoth';
  note?: UserText;
  decidedAt: ISODateTime;
  confirmedByClinician: boolean;
}

/** 两条指示之间的矛盾。只来自用户标记或“同一动作两条有效处方”的兜底检测，系统不读自由文本 */
export interface Conflict extends Base {
  conditionId: Uuid;
  a: ItemRef;
  b: ItemRef;
  origin: 'user' | 'sameExercise';
  note?: UserText;
  resolution?: ConflictResolution;
}

export interface DailyLogItem {
  prescriptionId: Uuid;
  /** 完成了几次（医生剂量为“每天 N 次”时有意义） */
  timesDone: number;
  skipped?: boolean;
  discomfort?: { level: 'mild' | 'stopped'; note?: UserText };
}

export interface DailyLog extends Base {
  date: LocalDate;
  conditionId: Uuid;
  painNow?: number;
  /** 这一天练完后，第二天的感觉（第二天首次打开时问一次） */
  nextDayResponse?: 'better' | 'same' | 'worse';
  items: DailyLogItem[];
  note?: UserText;
}

/** 每周复查（红旗再确认）。checkedFlagIds 为空 = 用户主动确认“以上都没有” */
export interface WeeklyRecheck extends Base {
  date: LocalDate;
  conditionId: Uuid;
  checkedFlagIds: string[];
}

export type QuestionOrigin = 'user' | 'conflict' | 'notMentioned' | 'stopEvent';

export interface Question extends Base {
  conditionId?: Uuid;
  text: UserText;
  origin: QuestionOrigin;
  /** origin 非 user 时，指向来源（冲突 id 或处方 / 限制 id），用于去重 */
  sourceId?: Uuid;
  answeredAt?: ISODateTime;
}

/** 本机元数据：试用计数只记次数，不记内容 */
export interface Meta {
  schemaVersion: number;
  firstUseAt?: ISODateTime;
  lastExportAt?: ISODateTime;
  persisted?: boolean;
  counters: {
    exports: number;
    handoffsGenerated: number;
    visitsSavedAsDraft: number;
  };
  /** 用户关闭过的一次性提示（如“上次就诊还没补完”） */
  dismissed?: string[];
}

export interface JournalData {
  profile?: Profile;
  conditions: Condition[];
  visits: Visit[];
  conflicts: Conflict[];
  dailyLogs: DailyLog[];
  rechecks: WeeklyRecheck[];
  questions: Question[];
}

export const RECORD_STORES = ['conditions', 'visits', 'conflicts', 'dailyLogs', 'rechecks', 'questions'] as const;
export type RecordStore = (typeof RECORD_STORES)[number];
