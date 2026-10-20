// 把全部医疗内容导出为一个可读的 Markdown 文件，供外部模型 / 人工审核使用。
// 运行：npm run export:content  → content-export.md（已加入 .gitignore）
import { writeFileSync } from 'node:fs';
import { LANGS, type L, type LList } from '../src/data/types';
import { REGIONS } from '../src/data/regions';
import { MUSCLE_MAP, MUSCLES } from '../src/data/muscles';
import { EXERCISES } from '../src/data/exercises';
import { EXERCISE_EVIDENCE } from '../src/data/exerciseEvidence';
import { GLOBAL_RED_FLAGS, RED_FLAGS } from '../src/data/redFlags';
import { GUIDANCE, MED_SAFETY_SOURCES } from '../src/data/guidance';
import { UI } from '../src/data/ui';
import { buildPrompt } from '../src/data/prompt';

const out: string[] = [];
const l3 = (x: L) => LANGS.map(l => `  - **${l}**: ${x[l]}`).join('\n');
const list3 = (x: LList) => LANGS.map(l => `  - **${l}**:\n${x[l].map(s => `    - ${s}`).join('\n')}`).join('\n');
const field = (name: string, x: L | undefined) => (x ? `- ${name}\n${l3(x)}` : '');
const fieldList = (name: string, x: LList) => `- ${name}\n${list3(x)}`;

out.push('# 疼痛地图 · 医疗内容导出（供审核）', '');
out.push(`> 由 \`npm run export:content\` 自动生成，请勿手工编辑。源文件：\`src/data/\`。生成时间：${new Date().toLocaleDateString('sv-SE')}`, '');

out.push('## 1. 危险信号', '', `全局（每个部位都显示）：${GLOBAL_RED_FLAGS.join(', ')}`, '');
for (const f of RED_FLAGS) out.push(`### ${f.id} · ${f.level}`, l3(f.text), '');

out.push('## 2. 体表区域', '');
for (const r of REGIONS) {
  out.push(`### ${r.id} · ${r.label.zh} / ${r.label.en} / ${r.label.ja}`);
  out.push(`- 指南分组：${r.group}`);
  if (r.exercises?.length) out.push(`- 部位训练选项（不代表痛源）：${r.exercises.join(', ')}`);
  out.push(`- 候选肌肉：${r.muscles.map(m => `${MUSCLE_MAP[m.muscle].name.zh}(${m.kind})`).join('、')}`);
  out.push(`- 区域危险信号：${r.redFlags.join(', ') || '（无）'}`);
  if (r.notMuscle) out.push(field('也可能不是肌肉', r.notMuscle));
  out.push('');
}

out.push('## 3. 肌肉', '');
for (const m of MUSCLES) {
  out.push(`### ${m.id} · ${m.name.zh} / ${m.name.en} / ${m.name.ja}（${m.latin}）`);
  out.push(field('位置', m.where), field('疼痛特点', m.pain), fieldList('常见诱因', m.causes));
  if (m.check) out.push(field('简单自查', m.check));
  out.push(`- 推荐练习：${m.exercises.join(', ')}`, fieldList('日常建议', m.tips), fieldList('避免', m.avoid), '');
}

out.push('## 4. 练习', '');
for (const e of EXERCISES) {
  out.push(`### ${e.id} · ${e.kind} · ${e.name.zh} / ${e.name.en} / ${e.name.ja}`);
  out.push(fieldList('步骤', e.steps), field('频率', e.dose));
  if (e.caution) out.push(field('注意', e.caution));
  const ev = EXERCISE_EVIDENCE[e.id];
  if (ev) {
    const list = (cites: typeof ev.dose) => cites.map(c => `${c.support}${c.source ? ` ${c.source}` : ''}`).join('；');
    out.push(`- 出处（动作）：${list(ev.movement)}`, `- 出处（剂量）：${list(ev.dose)}`);
    if (ev.caution) out.push(`- 出处（注意）：${list(ev.caution)}`);
  }
  out.push('');
}

out.push('## 5. 指南共识', '');
const formatSourceMd = (s: string) => {
  const match = s.match(/https?:\/\/[^\s]+/);
  if (!match) return s;
  const url = match[0];
  let title = s.replace(url, '').trim().replace(/[\s—–-]+$/, '').trim();
  if (!title) title = url;
  return `[${title}](${url})`;
};

for (const g of GUIDANCE) {
  out.push(`### ${g.id} · ${g.title.zh}`, fieldList('建议', g.advice), `- 出处（可直接打开原文）：\n${g.sources.map(s => `  - ${formatSourceMd(s)}`).join('\n')}`, '');
}
out.push('### 用药安全 · 依据来源', MED_SAFETY_SOURCES.map(s => `- ${formatSourceMd(s)}`).join('\n'), '');

out.push('## 6. 界面中的医疗相关文字', '');
const uiKeys = ['disclaimer', 'alertEmergency', 'alertSameDay', 'alertUrgent', 'cannotReachDoctor', 'severeNote', 'injuryNote', 'chronicNote', 'childNote', 'olderNote', 'musclesNote', 'exerciseRules', 'modelsNote'] as const;
for (const k of uiKeys) {
  const v = (UI as Record<string, unknown>)[k] as L | LList;
  out.push(`### ${k}`, Array.isArray((v as LList).zh) ? list3(v as LList) : l3(v as L), '');
}

out.push('## 7. AI 提示词示例（腰部，勾选“以上都没有”）', '');
for (const lang of LANGS) {
  out.push(`### ${lang}`, '```', buildPrompt({ lang, areas: [REGIONS.find(r => r.id === 'lowerBack')!.label[lang]], flags: [], muscles: ['…'] }), '```', '');
}

writeFileSync('content-export.md', out.filter(s => s !== '').join('\n').replace(/\n(#+ )/g, '\n\n$1') + '\n');
console.log('written content-export.md');
