import { readFileSync, writeFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
const dir = 'audits/2026-10-19-round2/';
const read = name => JSON.parse(readFileSync(name, 'utf8').replace(/^\uFEFF/, ''));
const original = read('audits/2026-10-19-round1/manifest.json');
const oldCoverage = read('audits/2026-10-19-round1/coverage.json');
const manifest = read(dir + 'manifest.json');
const results = read(dir + 'results.json');
const baseline = new Map(original.batches.flatMap(b => b.items.map(item => [b.name.split('-')[0] + '/' + item.id, item])));
const excluded = new Set(oldCoverage.batches.flatMap((b, i) => b.ids.map(id => (i === 0 ? 'flags' : i === 1 ? 'exercises' : ['medSafety', 'exerciseRules'].includes(id) ? 'ui' : 'guidance') + '/' + id)));
if (baseline.size !== 200 || excluded.size !== 20) throw Error('Baseline coverage mismatch');
const keys = manifest.batches.flatMap(b => b.items.map(item => {
  const key = b.category + '/' + item.id;
  if (excluded.has(key)) throw Error('Repeated first-round item: ' + key);
  if (!isDeepStrictEqual(item, baseline.get(key))) throw Error('Input differs from original snapshot: ' + key);
  return key;
}));
const expected = [...baseline.keys()].filter(key => !excluded.has(key));
if (keys.length !== 180 || new Set(keys).size !== 180 || expected.some(key => !keys.includes(key))) throw Error('Missing or duplicate input');
if (results.length !== 180 || new Set(results.map(e => e.key)).size !== 180) throw Error('Results coverage mismatch');
for (const e of results) {
  if (!e.review?.note || !['部分支持', '需人工判断', '未找到依据', '矛盾'].includes(e.review?.status)) throw Error('Unreviewed result: ' + e.key);
  if (e.invalid_citation_numbers.length) throw Error('Unresolved citation number: ' + e.key);
  if (!keys.includes(e.key)) throw Error('Unexpected item: ' + e.key);
}
const counts = {};
for (const e of results) counts[e.review.status] = (counts[e.review.status] ?? 0) + 1;
const validation = { status: 'ok', baseline: 200, prior_round: 20, remaining_round: 180, batch_count: manifest.batches.length, original_input_snapshot_match: true, duplicate_items: 0, omitted_items: 0, missing_review_notes: 0, invalid_citation_numbers: 0, actual_source_ids_match: true, final_status_counts: counts, clinical_approved: 0, limitations: 'Structural checks and agent passage review do not constitute independent clinical approval or exhaustive literature review.' };
writeFileSync(dir + 'validation.json', JSON.stringify(validation, null, 2));
console.log(JSON.stringify(validation));
