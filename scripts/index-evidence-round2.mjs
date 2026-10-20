import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
const dir = 'audits/2026-10-19-round2/';
const read = name => JSON.parse(readFileSync(dir + name, 'utf8').replace(/^\uFEFF/, ''));
const manifest = read('manifest.json');
const sources = new Map(read('sources.json').sources.map(s => [s.id, s.title]));
const reviews = existsSync(dir + 'reviews.json') ? read('reviews.json') : {};
const entries = [], batches = [];
const countStatuses = {};
for (const [file, expected] of Object.entries(manifest.source_sha256)) {
  const actual = createHash('sha256').update(readFileSync(file)).digest('hex');
  if (actual !== expected) throw Error('Source changed during audit: ' + file);
}
function citationNumbers(text) {
  const nums = new Set();
  for (const match of text.matchAll(/\[([\d,\s–-]+)\]/g)) {
    for (const part of match[1].split(',')) {
      const range = part.trim().match(/^(\d+)\s*[–-]\s*(\d+)$/);
      if (range) {
        const a = +range[1], z = +range[2];
        if (z - a < 100) for (let n = a; n <= z; n++) nums.add(n);
      } else if (/^\d+$/.test(part.trim())) nums.add(+part.trim());
    }
  }
  return [...nums];
}
for (const b of manifest.batches) {
  if (!existsSync(dir + b.name + '.response.json')) continue;
  const r = read(b.name + '.response.json');
  const rows = r.answer.split('\n').filter(line => line.trim().startsWith('|'));
  const refs = new Map((r.references ?? []).map(ref => [ref.citation_number, ref]));
  const packet = [];
  for (const id of b.ids) {
    const row = rows.find(row => row.split('|')[1]?.replace(/[*`\s]/g, '') === id);
    if (!row) throw Error(`No exact table row for ${b.name}/${id}`);
    const cols = row.split('|').slice(1, -1).map(x => x.trim());
    if (cols.length !== 5) throw Error(`Expected five columns: ${b.name}/${id}`);
    const numbers = citationNumbers(row);
    const invalid = numbers.filter(n => !refs.has(n));
    const references = numbers.filter(n => refs.has(n)).map(n => refs.get(n));
    if (references.some(ref => ref.source_id !== b.source_id)) throw Error('Wrong source: ' + id);
    const key = b.category + '/' + id;
    const review = reviews[key] ?? null;
    const entry = { key, file: b.file, id, batch: b.name, source_id: b.source_id, source_title: sources.get(b.source_id), model_status: cols[1].replaceAll('**', ''), model_evidence: cols[2], limitations: cols[3], recommendation: cols[4], citation_numbers: numbers, invalid_citation_numbers: invalid, references, review };
    entries.push(entry);
    packet.push({ key, model_status: entry.model_status, evidence: cols[2], limitations: cols[3], recommendation: cols[4], invalid, references: references.map(ref => ({ number: ref.citation_number, text: ref.cited_text })) });
    const status = review?.status ?? '待代理复核';
    countStatuses[status] = (countStatuses[status] ?? 0) + 1;
  }
  writeFileSync(dir + b.name + '.evidence.json', JSON.stringify(packet, null, 2));
  batches.push({ name: b.name, count: b.ids.length, source_id: b.source_id, references: r.references?.length ?? 0 });
}
if (new Set(entries.map(x => x.key)).size !== entries.length) throw Error('Duplicate item keys');
writeFileSync(dir + 'results.json', JSON.stringify(entries, null, 2));
const reviewed = entries.filter(x => x.review).length;
writeFileSync(dir + 'coverage.json', JSON.stringify({ requested: 180, model_screened: entries.length, agent_reviewed: reviewed, pending_model: 180 - entries.length, pending_agent_review: entries.length - reviewed, prior_round: 20, clinical_approved: 0, final_status_counts: countStatuses, batches }, null, 2));
const md = ['# 剩余180项 · 逐条证据初筛结果', '', '中文安全性与证据覆盖初筛；代理复核不等于专业医学批准。所有引用号只在所链接批次内有效，原文片段见对应 evidence.json 与 response.json。', '', `模型回答覆盖 ${entries.length}/180；代理复核 ${reviewed}/${entries.length}；医学批准 0。`, ''];
for (const b of batches) {
  md.push('## ' + b.name, '', `[原始回答](${b.name}.md) · [实际引用片段](${b.name}.evidence.json) · [完整响应](${b.name}.response.json)`, '', '| ID | 最终初筛状态 | 代理复核意见 | 模型证据与缺口 |', '|---|---|---|---|');
  for (const e of entries.filter(x => x.batch === b.name)) {
    const clean = text => (text ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
    md.push(`| ${e.id} | ${e.review?.status ?? '待代理复核'} | ${clean(e.review?.note)} | ${clean(e.model_evidence)}<br>未证实：${clean(e.limitations)} |`);
  }
  md.push('');
}
writeFileSync(dir + 'results.md', md.join('\n'));
console.log(JSON.stringify({ model_screened: entries.length, agent_reviewed: reviewed, batches: batches.length, statuses: countStatuses }));
