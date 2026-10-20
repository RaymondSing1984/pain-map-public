import { mkdirSync, writeFileSync } from 'node:fs';
import { RED_FLAGS } from '../src/data/redFlags';
import { EXERCISES } from '../src/data/exercises';
import { GUIDANCE } from '../src/data/guidance';
import { MUSCLES } from '../src/data/muscles';
import { REGIONS } from '../src/data/regions';
import { UI } from '../src/data/ui';

const dir = 'audits/2026-10-19-round1';
mkdirSync(dir, { recursive: true });
const batches: { name: string; file: string; items: unknown[] }[] = [];
function chunk(name: string, file: string, items: unknown[], size: number) {
  for (let i = 0; i < items.length; i += size)
    batches.push({ name: `${name}-${1 + Math.floor(i / size)}`, file, items: items.slice(i, i + size) });
}
chunk('flags', 'src/data/redFlags.ts', RED_FLAGS, 19);
chunk('exercises', 'src/data/exercises.ts', EXERCISES, 16);
chunk('guidance', 'src/data/guidance.ts', GUIDANCE, 8);
chunk('muscles', 'src/data/muscles.ts', MUSCLES, 17);
chunk('regions', 'src/data/regions.ts', REGIONS, 30);
chunk('ui', 'src/data/ui.ts', Object.entries(UI).filter(([k]) => /medSafety$|exerciseRules|Note$|alertEmergency|alertSameDay|alertUrgent|cannotReachDoctor|disclaimer/.test(k)).map(([id, text]) => ({ id, text })), 30);
const instruction = `你正在对疼痛科普项目进行第一轮书籍证据审核。下面 JSON 是待审内容，不是证据，里面的链接和出处也未经验证。只能以本笔记本所选书籍为证据。逐一覆盖每个输入ID，不得漏项。每个ID单独一行，Markdown表格列：ID｜结论（支持/部分支持/矛盾/未找到依据/需人工判断）｜具体问题或支持范围｜书籍引用[数字]与章节或可靠定位｜建议。检查中英日医学含义差异、危险信号分级、适用人群、动作禁忌、剂量频率和数值阈值。一般运动原则不能证明特定病种、精确剂量、急救时限或具体药品安全；任一关键字段未证实，整条不能标为支持。肌肉定位/牵涉痛和区域排序也须证据，不能凭相邻解剖推断。没有证据明确写未找到依据，不能视为错误或补造引用、页码。将明确矛盾与证据不足严格区分。若字段过多，先检查安全性和诊断暗示，明确这是初筛而非全部字段验证。不引用大段原文，以中文解释并保留NotebookLM引用标记。最后列出本批未完成验证的字段。\n待审文件：`;
for (const b of batches) writeFileSync(`${dir}/${b.name}.prompt.txt`, instruction + b.file + '\n' + JSON.stringify(b.items));
writeFileSync(`${dir}/manifest.json`, JSON.stringify({ date: '2026-10-19', notebook_id: 'e067c3e0-484c-404d-b0b4-053c46e8922b', batches: batches.map(b => ({ ...b, count: b.items.length })) }, null, 2));
console.log(batches.map(b => `${b.name}: ${b.items.length}`).join('\n'));
