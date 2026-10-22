// 输出当前医疗正文与证据的对应关系，供逐条编辑审阅（不读取任何书籍）。
import { writeFileSync } from 'node:fs';
import { GUIDANCE } from '../src/data/guidance';
import { GUIDANCE_EVIDENCE, MED_SAFETY_EVIDENCE } from '../src/data/evidence';
import { MUSCLES } from '../src/data/muscles';
import { MUSCLE_EVIDENCE } from '../src/data/muscleEvidence';
import { EXERCISES } from '../src/data/exercises';
import { SUPPLEMENT_EXERCISES } from '../src/data/exercisesSupplement';
import { EXERCISE_EVIDENCE } from '../src/data/exerciseEvidence';
import { REGIONS } from '../src/data/regions';
import { REGION_EVIDENCE } from '../src/data/regionEvidence';
import { UI } from '../src/data/ui';
import { EXERCISE_RULES_EVIDENCE, NOTE_EVIDENCE } from '../src/data/uiEvidence';
import { RED_FLAGS } from '../src/data/redFlags';
import { RED_FLAG_EVIDENCE } from '../src/data/redFlagEvidence';
import { CONSIDERATIONS, DETAIL_MAPS } from '../src/data/detailMaps';
import { IMAGING_TERMS } from '../src/data/detailImaging';
import { DETAIL_EVIDENCE } from '../src/data/detailEvidence';
import {
  considerationKey, featureKey, imagingGradeKey, imagingKey, mapNotHereKey, mapSeeDoctorKey, zoneKey, zoneNotHereKey, zoneSeeDoctorKey,
} from '../src/detail/logic';
import type { Citation, L, LList } from '../src/data/types';

const rows: { key: string; text: L | LList; cites: Citation[] }[] = [];
const add = (key: string, text: L | LList, cites: Citation[]) => rows.push({ key, text, cites });
for (const g of GUIDANCE) g.advice.zh.forEach((_, i) => add(`guidance/${g.id}/${i}`, { zh: g.advice.zh[i], en: g.advice.en[i], ja: g.advice.ja[i] }, GUIDANCE_EVIDENCE[g.id][i]));
for (const m of MUSCLES) {
  const ev = MUSCLE_EVIDENCE[m.id];
  for (const field of ['where', 'pain', 'check'] as const) if (m[field]) add(`muscle/${m.id}/${field}`, m[field]!, ev[field]!);
  for (const field of ['causes', 'tips', 'avoid'] as const) m[field].zh.forEach((_, i) => add(`muscle/${m.id}/${field}/${i}`, { zh: m[field].zh[i], en: m[field].en[i], ja: m[field].ja[i] }, ev[field][i]));
}
for (const e of [...EXERCISES, ...SUPPLEMENT_EXERCISES].filter((e, i, all) => all.findIndex(other => other.id === e.id) === i)) {
  const ev = EXERCISE_EVIDENCE[e.id];
  add(`exercise/${e.id}/movement`, e.steps, ev.movement);
  add(`exercise/${e.id}/dose`, e.dose, ev.dose);
  if (e.caution) add(`exercise/${e.id}/caution`, e.caution, ev.caution!);
}
for (const r of REGIONS) if (r.notMuscle) add(`region/${r.id}/notMuscle`, r.notMuscle, REGION_EVIDENCE[r.id]);
UI.exerciseRules.zh.forEach((_, i) => add(`ui/exerciseRules/${i}`, { zh: UI.exerciseRules.zh[i], en: UI.exerciseRules.en[i], ja: UI.exerciseRules.ja[i] }, EXERCISE_RULES_EVIDENCE[i]));
for (const [key, cites] of Object.entries(NOTE_EVIDENCE)) add(`ui/${key}`, UI[key as keyof typeof UI] as L, cites);
for (const flag of RED_FLAGS) add(`redFlag/${flag.id}`, flag.text, RED_FLAG_EVIDENCE[flag.id]);
MED_SAFETY_EVIDENCE.forEach((claim, i) => add(`medSafety/${i}`, claim.claim, claim.cites));
// 精细地图（颈 / 腰 / 膝）与影像报告用语：键与 detailEvidence.ts 一致
const at = (x: LList, i: number): L => ({ zh: x.zh[i], en: x.en[i], ja: x.ja[i] });
const join = (a: L, b: L): L => ({ zh: `${a.zh}：${b.zh}`, en: `${a.en}: ${b.en}`, ja: `${a.ja}：${b.ja}` });
const detail = (key: string, text: L) => add(`detail/${key}`, text, DETAIL_EVIDENCE[key] ?? []);
for (const m of Object.values(DETAIL_MAPS)) {
  m.seeDoctor.zh.forEach((_, i) => detail(mapSeeDoctorKey(m.id, i), at(m.seeDoctor, i)));
  m.notHere?.zh.forEach((_, i) => detail(mapNotHereKey(m.id, i), at(m.notHere!, i)));
  for (const z of m.zones) {
    if (z.hint) detail(zoneKey(z.id, 'hint'), z.hint);
    z.seeDoctor?.zh.forEach((_, i) => detail(zoneSeeDoctorKey(z.id, i), at(z.seeDoctor!, i)));
    z.notHere?.zh.forEach((_, i) => detail(zoneNotHereKey(z.id, i), at(z.notHere!, i)));
  }
}
for (const c of CONSIDERATIONS) {
  detail(considerationKey(c.id, 'name'), c.name);
  c.supporting.forEach((f, i) => detail(featureKey(c.id, 'supporting', i), f.text));
  c.against.zh.forEach((_, i) => detail(featureKey(c.id, 'against', i), at(c.against, i)));
  c.clinicianTests.forEach((t, i) => detail(featureKey(c.id, 'test', i), join(t.name, t.purpose)));
  if (c.imaging) detail(considerationKey(c.id, 'imaging'), c.imaging);
}
for (const t of IMAGING_TERMS) {
  if (t.meaning) detail(imagingKey(t.id, 'meaning'), t.meaning);
  if (t.asymptomatic) detail(imagingKey(t.id, 'asymptomatic'), t.asymptomatic);
  if (t.typical) detail(imagingKey(t.id, 'typical'), t.typical);
  t.grades?.forEach((g, i) => detail(imagingGradeKey(t.id, i), join(g.label, g.meaning)));
}
writeFileSync('medical-review.json', JSON.stringify(rows, null, 2) + '\n');
console.log(`${rows.length} 条正文；${rows.filter(r => r.cites.some(c => c.support === 'none')).length} 条含无直接出处标注；${rows.filter(r => r.cites.some(c => c.support === 'partial')).length} 条含部分支持标注。`);
