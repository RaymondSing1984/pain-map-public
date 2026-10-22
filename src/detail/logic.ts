// 精细地图的纯逻辑：出处键、特征标记、“我的描述”和核实清单文本。不依赖 React，便于测试。
import { CONSIDERATION_MAP } from '../data/detailMaps';
import type { Consideration, DetailMap, DetailSideId, DetailZone, ImagingTerm, L, Lang, LList } from '../data/types';
import { DETAIL_UI, fmt } from './ui';

export type Leg = DetailSideId;

/** 描述问题的回答：单选为一个选项 id，多选为数组 */
export type DetailAnswers = Record<string, string | string[] | undefined>;

// ---- 出处键：detailEvidence.ts 以这些键存放逐条出处 ----

export const zoneKey = (zone: string, part: 'hint') => `zone/${zone}/${part}`;
export const zoneSeeDoctorKey = (zone: string, i: number) => `zone/${zone}/seeDoctor/${i}`;
export const zoneNotHereKey = (zone: string, i: number) => `zone/${zone}/notHere/${i}`;
export const mapSeeDoctorKey = (map: string, i: number) => `map/${map}/seeDoctor/${i}`;
export const mapNotHereKey = (map: string, i: number) => `map/${map}/notHere/${i}`;
export const considerationKey = (id: string, part: 'name' | 'imaging') => `consideration/${id}/${part}`;
export const featureKey = (id: string, part: 'supporting' | 'against' | 'test', i: number) => `consideration/${id}/${part}/${i}`;

/** 一张地图上所有必须有出处的医学文字（核实问题除外：它们是提问，不是结论） */
export function detailCitationKeys(map: DetailMap): string[] {
  const keys: string[] = [];
  map.seeDoctor.en.forEach((_, i) => keys.push(mapSeeDoctorKey(map.id, i)));
  map.notHere?.en.forEach((_, i) => keys.push(mapNotHereKey(map.id, i)));
  const seen = new Set<string>();
  for (const z of map.zones) {
    if (z.hint) keys.push(zoneKey(z.id, 'hint'));
    z.seeDoctor?.en.forEach((_, i) => keys.push(zoneSeeDoctorKey(z.id, i)));
    z.notHere?.en.forEach((_, i) => keys.push(zoneNotHereKey(z.id, i)));
    for (const id of z.considerations) {
      if (seen.has(id)) continue;
      seen.add(id);
      const c = CONSIDERATION_MAP[id];
      keys.push(considerationKey(id, 'name'));
      c.supporting.forEach((_, i) => keys.push(featureKey(id, 'supporting', i)));
      c.against.en.forEach((_, i) => keys.push(featureKey(id, 'against', i)));
      c.clinicianTests.forEach((_, i) => keys.push(featureKey(id, 'test', i)));
      if (c.imaging) keys.push(considerationKey(id, 'imaging'));
    }
  }
  return keys;
}

export const imagingKey = (id: string, part: 'meaning' | 'asymptomatic' | 'typical') => `imaging/${id}/${part}`;
export const imagingGradeKey = (id: string, i: number) => `imaging/${id}/grade/${i}`;

/** 影像术语中必须有出处的文字（核实问题除外；危险提示复用 redFlags 的出处） */
export function imagingCitationKeys(terms: ImagingTerm[]): string[] {
  return terms.flatMap(t => [
    ...(t.meaning ? [imagingKey(t.id, 'meaning')] : []),
    ...(t.asymptomatic ? [imagingKey(t.id, 'asymptomatic')] : []),
    ...(t.typical ? [imagingKey(t.id, 'typical')] : []),
    ...(t.grades ?? []).map((_, i) => imagingGradeKey(t.id, i)),
  ]);
}

// ---- 特征标记（设计文档 4.2）：只标单条特征，不汇总、不排序 ----

/** 去掉未回答的问题，用于保存到康复日志 */
export function cleanAnswers(a: DetailAnswers): Record<string, string | string[]> {
  return Object.fromEntries(
    Object.entries(a).filter((e): e is [string, string | string[]] => e[1] !== undefined && !(Array.isArray(e[1]) && e[1].length === 0)),
  );
}

export const newId = (): string =>
  typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export function answerKeys(answers: DetailAnswers): Set<string> {
  const out = new Set<string>();
  for (const [q, a] of Object.entries(answers)) {
    if (a === undefined) continue;
    for (const o of Array.isArray(a) ? a : [a]) out.add(`${q}:${o}`);
  }
  return out;
}

export const featureMatches = (matches: string[] | undefined, given: Set<string>) =>
  !!matches && matches.some(m => given.has(m));

// ---- 危险信号顺序：地图第一条（腰部为马尾综合征）始终第一，选中子区域相关的紧随其后，其余按数据顺序 ----

export function orderFlags(map: DetailMap, zones: DetailZone[]): string[] {
  const [first, ...rest] = map.flags;
  const pinned = zones.flatMap(z => z.pinnedFlags ?? []).filter(f => rest.includes(f));
  return [...new Set([first, ...pinned, ...rest])];
}

// ---- 选中子区域对应的鉴别项、检查、问题（按出现顺序去重，不排序） ----

export function considerationsFor(zones: DetailZone[]): Consideration[] {
  const ids: string[] = [];
  for (const z of zones) for (const id of z.considerations) if (!ids.includes(id)) ids.push(id);
  return ids.map(id => CONSIDERATION_MAP[id]);
}

// ---- 文本 ----

const listSep = (lang: Lang) => (lang === 'en' ? ', ' : '、');
const clauseSep = (lang: Lang) => (lang === 'en' ? '; ' : '；');

function optionLabel(map: DetailMap, q: string, o: string, lang: Lang): string | undefined {
  return map.questions.find(x => x.id === q)?.options.find(x => x.id === o)?.label[lang];
}

/** 一句话复述：部位、子区域、回答。没回答的问题不写，不把“没回答”当成“没有” */
export function buildDescription(map: DetailMap, leg: Leg, zones: Pick<DetailZone, 'label'>[], answers: DetailAnswers, lang: Lang): string {
  const parts: string[] = [];
  const side = map.sides.find(s => s.id === leg);
  if (side) parts.push(side.place[lang]);
  if (zones.length) {
    const [main, ...rest] = zones;
    parts.push(fmt(DETAIL_UI.descMain[lang], { zone: main.label[lang] }) +
      (rest.length ? (lang === 'zh' ? '，' : listSep(lang)) + fmt(DETAIL_UI.descAlso[lang], { zones: rest.map(z => z.label[lang]).join(listSep(lang)) }) : ''));
  }
  for (const q of map.questions) {
    const a = answers[q.id];
    if (a === undefined || (Array.isArray(a) && a.length === 0)) continue;
    const labels = (Array.isArray(a) ? a : [a]).map(o => optionLabel(map, q.id, o, lang)).filter(Boolean);
    parts.push(`${q.short[lang]}${lang === 'en' ? ': ' : '：'}${labels.join(listSep(lang))}`);
  }
  return parts.join(clauseSep(lang)) + (lang === 'en' ? '.' : '。');
}

// ---- 影像报告术语（设计文档 4.4）：只解释和并排列出，不判断是否一致 ----

export type ReportSide = 'left' | 'right' | 'both';

/** 用户勾选的报告术语，可附报告写的侧别和节段 */
export interface ImagingPick {
  id: string;
  side?: ReportSide;
  level?: string;
}

/** 术语名称 + 报告写的侧别、节段，如“椎间盘突出（L4/5，左侧）” */
export function imagingLabel(term: ImagingTerm, pick: ImagingPick, lang: Lang): string {
  const extra = [pick.level?.trim(), pick.side ? DETAIL_UI.reportSides[pick.side][lang] : undefined].filter(Boolean);
  if (!extra.length) return term.name[lang];
  return lang === 'en' ? `${term.name[lang]} (${extra.join(', ')})` : `${term.name[lang]}（${extra.join('，')}）`;
}

/** 把问题模板里的 {side}、{level} 换成用户填写的内容；没写时用中性的占位说法 */
export function fillTemplate(template: string, pick: ImagingPick, lang: Lang): string {
  // 没写侧别：中日文直接省略（“报告上半月板的撕裂”），英文用 reported 补位
  const side = pick.side ? DETAIL_UI.reportSides[pick.side][lang] : lang === 'en' ? 'reported' : '';
  const level = pick.level?.trim() || DETAIL_UI.levelUnspecified[lang];
  return template.replace(/\{side\}/g, side).replace(/\{level\}/g, level).replace(/\s{2,}/g, ' ');
}

export interface ComparisonRow {
  label: string;
  report: string;
  mine: string;
}

/** 并排对照：左栏是报告 / 这个术语通常对应的，右栏是用户在精细地图里的描述；不输出“一致 / 不一致” */
export function comparisonRows(
  term: ImagingTerm, pick: ImagingPick, map: DetailMap, leg: Leg | undefined, zones: DetailZone[], answers: DetailAnswers, lang: Lang,
): ComparisonRow[] {
  const sep = listSep(lang);
  const none = DETAIL_UI.notAnswered[lang];
  const rows: ComparisonRow[] = [];
  if (pick.side || leg) {
    const side = map.sides.find(s => s.id === leg);
    rows.push({
      label: DETAIL_UI.rowSide[lang],
      report: pick.side ? DETAIL_UI.reportSides[pick.side][lang] : DETAIL_UI.sideNotOnReport[lang],
      mine: side ? side.label[lang] : none,
    });
  }
  if (term.typicalZones?.length) {
    const labels = term.typicalZones.map(id => map.zones.find(z => z.id === id)?.label[lang]).filter(Boolean);
    rows.push({ label: DETAIL_UI.rowZone[lang], report: labels.join(sep), mine: zones.map(z => z.label[lang]).join(sep) || none });
  }
  const radiationQ = map.questions.find(q => q.figure);
  if (term.typicalRadiation?.length && radiationQ) {
    const opt = (id: string) => radiationQ.options.find(o => o.id === id)?.label[lang];
    const a = answers[radiationQ.id];
    rows.push({
      label: DETAIL_UI.rowRadiation[lang],
      report: term.typicalRadiation.map(opt).filter(Boolean).join(sep),
      mine: typeof a === 'string' ? opt(a) ?? none : none,
    });
  }
  return rows;
}

export interface Checklist {
  description: string;
  flags: string[];
  /** 报告上勾选的发现 */
  imaging: string[];
  considerations: string[];
  tests: string[];
  questions: string[];
}

export function buildChecklist(
  map: DetailMap, leg: Leg, zones: DetailZone[], answers: DetailAnswers, flagTexts: string[], lang: Lang,
  picks: ImagingPick[] = [], terms: Record<string, ImagingTerm> = {},
): Checklist {
  const cs = considerationsFor(zones);
  const uniq = (xs: string[]) => [...new Set(xs)];
  const pick = (x: LList) => x[lang];
  const picked = picks.filter(p => terms[p.id]);
  return {
    description: buildDescription(map, leg, zones, answers, lang),
    flags: flagTexts,
    imaging: picked.map(p => imagingLabel(terms[p.id], p, lang)),
    considerations: cs.map(c => c.name[lang]),
    tests: uniq(cs.flatMap(c => [
      ...c.clinicianTests.map(t => `${t.name[lang]}${lang === 'en' ? ': ' : '：'}${t.purpose[lang]}`),
      ...(c.imaging ? [`${DETAIL_UI.imaging[lang]}${lang === 'en' ? ': ' : '：'}${c.imaging[lang]}`] : []),
    ])),
    questions: uniq([
      ...picked.flatMap(p => pick(terms[p.id].verifyQuestions).map(q => fillTemplate(q, p, lang))),
      ...cs.flatMap(c => pick(c.verifyQuestions)),
    ]),
  };
}

/** 用户删减和补充后的清单（设计文档 4.3）：dropped 为删掉的条目（`test:序号` / `question:序号`），extra 为自己补充的问题 */
export function editChecklist(c: Checklist, dropped: ReadonlySet<string>, extra: string[]): Checklist {
  return {
    ...c,
    tests: c.tests.filter((_, i) => !dropped.has(`test:${i}`)),
    questions: [...c.questions.filter((_, i) => !dropped.has(`question:${i}`)), ...extra.map(s => s.trim()).filter(Boolean)],
  };
}

/** 就诊后记录：用户自己填写，原文保留，不做任何解读 */
export interface AfterVisit {
  judgement: string;
  tests: string;
  plan: string;
}

/** 就诊后记录转存为一次就诊时的内容：医生的判断 → 诊断原话；检查和方案 → 其他医嘱 */
export function afterVisitPrefill(after: AfterVisit, lang: Lang): { diagnosis?: string; otherAdvice?: string } | undefined {
  const [judgement, tests, plan] = [after.judgement.trim(), after.tests.trim(), after.plan.trim()];
  const other = [tests && `${DETAIL_UI.afterTests[lang]}${tests}`, plan && `${DETAIL_UI.afterPlan[lang]}${plan}`].filter(Boolean).join('\n');
  if (!judgement && !other) return undefined;
  return { diagnosis: judgement || undefined, otherAdvice: other || undefined };
}

/** 纯文本版核实清单（复制用）；填写了就诊后记录时一并写出 */
export function checklistText(c: Checklist, lang: Lang, after?: AfterVisit): string {
  const T = (x: L) => x[lang];
  const section = (title: L, items: string[]) => (items.length ? [`${T(title)}`, ...items.map(s => `- ${s}`), ''] : []);
  const filled = (label: L, value?: string) => `- ${T(label)}${value?.trim() ? (lang === 'en' ? ' ' : '') + value.trim() : ''}`;
  return [
    T(DETAIL_UI.checklistTitle),
    T(DETAIL_UI.checklistDisclaimer),
    '',
    T(DETAIL_UI.myDescription),
    c.description,
    '',
    ...section(DETAIL_UI.checklistFlags, c.flags),
    ...section(DETAIL_UI.checklistImaging, c.imaging),
    ...section(DETAIL_UI.checklistConsider, c.considerations),
    ...section(DETAIL_UI.checklistTests, c.tests),
    ...section(DETAIL_UI.checklistQuestions, c.questions),
    T(DETAIL_UI.checklistAfter),
    filled(DETAIL_UI.afterJudgement, after?.judgement),
    filled(DETAIL_UI.afterTests, after?.tests),
    filled(DETAIL_UI.afterPlan, after?.plan),
  ].join('\n');
}
