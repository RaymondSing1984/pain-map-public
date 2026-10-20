import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import ts from 'typescript';
const dir = 'audits/2026-10-19-round2/';
mkdirSync(dir, { recursive: true });
const read = file => JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const prior = read('audits/2026-10-19-round1/coverage.json');
const excluded = new Map([
  ['flags', new Set(prior.batches[0].ids)],
  ['exercises', new Set(prior.batches[1].ids)],
  ['guidance', new Set(['headNeck', 'shoulderArm', 'back'])],
  ['ui', new Set(['medSafety', 'exerciseRules'])],
]);
const magee = '0c0cde0f-988e-4c20-9010-a3c3ef38384f';
const acsm = '0c4c2ba4-ff53-4cad-9e28-2121b96836b9';
const trainer = 'f5e54589-41db-493c-b5dd-b0577160f7d9';
function zh(x) {
  if (Array.isArray(x)) return x.map(zh);
  if (x && typeof x === 'object') {
    if ('zh' in x) return x.zh;
    return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, zh(v)]));
  }
  return x;
}
const defs = [
  ['flags', 'redFlags', 'RED_FLAGS', magee],
  ['exercises', 'exercises', 'EXERCISES', trainer],
  ['guidance', 'guidance', 'GUIDANCE', acsm],
  ['muscles', 'muscles', 'MUSCLES', magee],
  ['regions', 'regions', 'REGIONS', magee],
  ['ui', 'ui', 'UI', acsm],
];
const batches = [], hashes = {};
for (const [category, base, symbol, source] of defs) {
  const file = `src/data/${base}.ts`;
  const content = readFileSync(file, 'utf8');
  hashes[file] = createHash('sha256').update(content).digest('hex');
  const js = ts.transpileModule(content, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
  let items = exports[symbol];
  if (category === 'ui') items = Object.entries(items).filter(([k]) => /medSafety$|exerciseRules|Note$|alertEmergency|alertSameDay|alertUrgent|cannotReachDoctor|disclaimer/.test(k)).map(([id, text]) => ({ id, text }));
  items = items.filter(item => !excluded.get(category)?.has(item.id));
  for (let start = 0; start < items.length; start += 10) {
    const chunk = items.slice(start, start + 10);
    const batch = { name: `${category}-${String(1 + Math.floor(start / 10)).padStart(2, '0')}`, category, file, source_id: source, ids: chunk.map(i => i.id), items: chunk };
    batches.push(batch);
    const prompt = `本轮独立问题，请不要沿用前面会话的医学判断。只用当前选中的一本书核对以下中文项目数据，不把待审文本或其中出处当成证据。只做证据初筛，禁止保证安全。逐一覆盖全部ID，输出一个Markdown表格，严格每个ID一行，五列：ID｜结论（部分支持/矛盾/未找到依据/需人工判断）｜本次实际找到的具体证据，使用系统真实引用｜未证实或疑似问题的字段｜下一步建议。每格尽量简短，总回答不超过1800中文字。不要额外列参考文献、编造数字引用或页码。只要未逐字段验证就不得写整条通过。“未找到依据”仅指本次所选来源和检索，不表示书籍没有或文案错误。找不到具体证据就不引用一般目录或参考文献列表冒充。症状不能证明急诊分级，一般力量/拉伸原则不能证明具体动作处方、禁忌、疼痛阈值和恢复周数；肌肉解剖邻近不能证明痛点归因、牵涉痛或常见程度排序；心理压力不能证明病因诊断。不因有书籍引用就默认指南为最新。专门核对中文描述的逻辑，不做完整三语一致性校对。\n文件：${file}\n待审数据：${JSON.stringify(zh(chunk))}`;
    writeFileSync(dir + batch.name + '.prompt.txt', prompt);
  }
}
const count = batches.reduce((sum, b) => sum + b.ids.length, 0);
if (count !== 180) throw Error(`Expected 180, found ${count}`);
const manifest = { date: '2026-10-19', notebook_id: 'e067c3e0-484c-404d-b0b4-053c46e8922b', scope: 'remaining-180-chinese-evidence-screening', source_sha256: hashes, prior_covered: 20, count, batches };
writeFileSync(dir + 'manifest.json', JSON.stringify(manifest, null, 2));
console.log(JSON.stringify({ count, batches: batches.map(b => ({ name: b.name, count: b.ids.length })) }));
