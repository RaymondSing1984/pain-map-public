// 精细地图的纯逻辑：出处键、特征标记、“我的描述”和核实清单文本。不依赖 React，便于测试。
import { CONSIDERATION_MAP } from '../data/detailMaps';
import type { Consideration, DetailMap, DetailSideId, DetailZone, L, Lang, LList } from '../data/types';
import { DETAIL_UI, fmt } from './ui';

export type Leg = DetailSideId;

/** 描述问题的回答：单选为一个选项 id，多选为数组 */
export type DetailAnswers = Record<string, string | string[] | undefined>;

// ---- 出处键：detailEvidence.ts 以这些键存放逐条出处 ----

export const zoneKey = (zone: string, part: 'hint') => `zone/${zone}/${part}`;
export const zoneSeeDoctorKey = (zone: string, i: number) => `zone/${zone}/seeDoctor/${i}`;
export const zoneNotHereKey = (zone: string, i: number) => `zone/${zone}/notHere/${i}`;
export const mapSeeDoctorKey = (map: string, i: number) => `map/${map}/seeDoctor/${i}`;
export const considerationKey = (id: string, part: 'name' | 'imaging') => `consideration/${id}/${part}`;
export const featureKey = (id: string, part: 'supporting' | 'against' | 'test', i: number) => `consideration/${id}/${part}/${i}`;

/** 一张地图上所有必须有出处的医学文字（核实问题除外：它们是提问，不是结论） */
export function detailCitationKeys(map: DetailMap): string[] {
  const keys: string[] = [];
  map.seeDoctor.en.forEach((_, i) => keys.push(mapSeeDoctorKey(map.id, i)));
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

// ---- 特征标记（设计文档 4.2）：只标单条特征，不汇总、不排序 ----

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
export function buildDescription(map: DetailMap, leg: Leg, zones: DetailZone[], answers: DetailAnswers, lang: Lang): string {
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

export interface Checklist {
  description: string;
  flags: string[];
  considerations: string[];
  tests: string[];
  questions: string[];
}

export function buildChecklist(
  map: DetailMap, leg: Leg, zones: DetailZone[], answers: DetailAnswers, flagTexts: string[], lang: Lang,
): Checklist {
  const cs = considerationsFor(zones);
  const uniq = (xs: string[]) => [...new Set(xs)];
  const pick = (x: LList) => x[lang];
  return {
    description: buildDescription(map, leg, zones, answers, lang),
    flags: flagTexts,
    considerations: cs.map(c => c.name[lang]),
    tests: uniq(cs.flatMap(c => [
      ...c.clinicianTests.map(t => `${t.name[lang]}${lang === 'en' ? ': ' : '：'}${t.purpose[lang]}`),
      ...(c.imaging ? [`${DETAIL_UI.imaging[lang]}${lang === 'en' ? ': ' : '：'}${c.imaging[lang]}`] : []),
    ])),
    questions: uniq(cs.flatMap(c => pick(c.verifyQuestions))),
  };
}

/** 纯文本版核实清单（复制用） */
export function checklistText(c: Checklist, lang: Lang): string {
  const T = (x: L) => x[lang];
  const section = (title: L, items: string[]) => (items.length ? [`${T(title)}`, ...items.map(s => `- ${s}`), ''] : []);
  return [
    T(DETAIL_UI.checklistTitle),
    T(DETAIL_UI.checklistDisclaimer),
    '',
    T(DETAIL_UI.myDescription),
    c.description,
    '',
    ...section(DETAIL_UI.checklistFlags, c.flags),
    ...section(DETAIL_UI.checklistConsider, c.considerations),
    ...section(DETAIL_UI.checklistTests, c.tests),
    ...section(DETAIL_UI.checklistQuestions, c.questions),
    T(DETAIL_UI.checklistAfter),
    `- ${T(DETAIL_UI.afterJudgement)}`,
    `- ${T(DETAIL_UI.afterTests)}`,
    `- ${T(DETAIL_UI.afterPlan)}`,
  ].join('\n');
}
