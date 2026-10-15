// 症状回答与“主要部位”（对应 docs/audits/AUDIT_USAGE_LOGIC.md U-02 / U-03）。
//
// 输入模型：可以选 1–3 个部位，其中第一个是“主要部位”；持续时间、疼痛程度、起因这三个问题
// 只针对主要部位（界面与 AI 提示词都会写明）。年龄是个人属性，对所有部位通用。
// 主要部位改变时（换成另一个部位，或删除了主要部位），旧的症状回答不再适用，会被清空并提示；
// 只切换左右侧、增删非主要部位时保留回答。
export interface Answers {
  duration?: number;
  severity?: number;
  onset?: number;
  /** 个人属性，切换部位时保留 */
  age?: number;
}

export type Selection<S = string> = Record<string, S[]>;

/** 主要部位：最先选择的部位 */
export function mainRegion(regionIds: string[]): string | null {
  return regionIds[0] ?? null;
}

/** 是否填写了针对主要部位的症状 */
export function hasSymptoms(a: Answers): boolean {
  return a.duration !== undefined || a.severity !== undefined || a.onset !== undefined;
}

/** 主要部位变化后调整回答：换了主要部位则清空症状（保留年龄），cleared 表示是否确实清掉了内容 */
export function reconcileAnswers(answers: Answers, prevMain: string | null, nextMain: string | null): { answers: Answers; cleared: boolean } {
  if (prevMain === nextMain || prevMain === null) return { answers, cleared: false };
  const cleared = hasSymptoms(answers);
  return { answers: { age: answers.age }, cleared };
}

/** 把某个部位设为主要部位（移到最前），其余顺序不变 */
export function withMain<S>(selection: Selection<S>, id: string): Selection<S> {
  if (!(id in selection)) return selection;
  const next: Selection<S> = { [id]: selection[id] };
  for (const [k, v] of Object.entries(selection)) if (k !== id) next[k] = v;
  return next;
}
