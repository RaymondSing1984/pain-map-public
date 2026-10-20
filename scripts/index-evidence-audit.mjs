import { readFileSync, writeFileSync } from 'node:fs';
const dir = 'audits/2026-10-19-round1/';
const read = name => JSON.parse(readFileSync(dir + name, 'utf8').replace(/^\uFEFF/, ''));
const groups = read('pilot-manifest.json');
const sources = new Map(read('sources.json').sources.map(s => [s.id, s.title]));
const out = ['# 引用索引与覆盖检查', '', '仅为引用可追溯索引；片段存在不等于支持完整主张。编号只在各批回答内有效。完整原文片段保存在各批 JSON。', ''];
const rejected = {
  'verified-flags': { 5: '头外伤背景，不能直接证明卒中筛查组合', 6: '面神经麻痹背景，不能作为卒中特异依据', 16: '一般红旗，不证明完整DVT主张', 17: '药物史，不证明完整DVT主张', 18: '颈血管风险，不证明完整DVT主张', 19: '脊柱红旗，不证明完整DVT主张', 20: '鉴别诊断列表，不证明完整DVT主张', 21: '仅支持缺血挛缩关联，不支持急性处置整条', 22: '鉴别诊断列表，不证明骨筋膜室全套症状', 23: '一般损伤分级，不证明跟腱特异症状', 24: '一般动作检查，不证明跟腱特异处置', 25: '平衡测试，不证明跟腱断裂分诊' },
  'verified-exercises': { 8: '关节活动度数据，不作为腘绳肌动作特异证据', 10: '参考文献条目，尚未读取该研究，不能视为研究全文证据', 11: '环境冷损伤，不能直接证明局部热敷规则', 12: '特殊人群运动风险，不能直接证明完整热敷处方', 13: '温度调节一般风险，不能直接证明完整热敷处方' },
  'verified-guidance': { 23: '参考资料/章节边界，不能证明所有特殊人群筛查要求', 24: '参考文献条目，不作为指南全文证据' },
};
let covered = 0;
const summary = [];
for (const g of groups) {
  const r = read(g.name + '.response.json');
  if (!r.answer || !Array.isArray(r.references)) throw Error('Invalid response: ' + g.name);
  const missing = g.ids.filter(id => !r.answer.includes(id));
  if (missing.length) throw Error('Missing IDs: ' + missing.join(', '));
  if (r.references.some(ref => ref.source_id !== g.source)) throw Error('Unexpected source: ' + g.name);
  covered += g.ids.length;
  summary.push({ batch: g.name, ids: g.ids, references: r.references.length, source_id: g.source, status: 'screened-not-approved' });
  out.push('## ' + g.name, '', `来源：${sources.get(g.source)}；source_id：\`${g.source}\`。`, '', '| 引用 | 原文片段开头（短摘录） | 核查说明 |', '|---|---|---|');
  for (const ref of r.references) {
    const text = ref.cited_text.replace(/\s+/g, ' ').replaceAll('|', '\\|').slice(0, 150);
    out.push(`| ${ref.citation_number} | ${text}… | ${rejected[g.name]?.[ref.citation_number] ?? '可用于定位，支持范围须以审核报告为准'} |`);
  }
  out.push('');
}
if (covered !== 20) throw Error('Expected 20 IDs');
writeFileSync(dir + 'evidence-index.md', out.join('\n'));
writeFileSync(dir + 'coverage.json', JSON.stringify({ covered, full_candidate_count: 200, remaining: 180, clinical_approved: 0, batches: summary }, null, 2));
console.log('20/20 selected IDs present; source IDs match; citation index saved. Clinical approval: 0.');
