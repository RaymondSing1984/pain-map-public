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
import { CONSIDERATIONS, DETAIL_MAPS } from '../src/data/detailMaps';
import { IMAGING_TERMS } from '../src/data/detailImaging';
import { buildDetailPrompt } from '../src/detail/prompt';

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

out.push('## 8. 精细地图（颈 / 腰 / 膝，面向专业患者）', '', '> 鉴别项按数据顺序显示，不表示可能性；页面不随用户回答排序或筛选。逐条出处见 `src/data/detailEvidence.ts`。', '');
for (const m of Object.values(DETAIL_MAPS)) {
  out.push(`### ${m.id} · ${m.title.zh} / ${m.title.en} / ${m.title.ja}`);
  out.push(`- 左右侧选项：${m.sides.map(s => s.label.zh).join('、')}`, `- 视角：${m.views.map(v => v.label.zh).join('、')}`);
  out.push(`- 必答危险信号（顺序即显示顺序）：${m.flags.join(', ')}`, fieldList('就医提示', m.seeDoctor));
  if (m.notHere) out.push(fieldList('也可能不是这里的问题（部位通用）', m.notHere));
  for (const q of m.questions) out.push(`- 描述问题 ${q.id}${q.multi ? '（多选）' : ''}${q.figure ? `（配图 ${q.figure}）` : ''}：${q.label.zh} → ${q.options.map(o => `${o.id}=${o.label.zh}`).join('；')}`);
  out.push('');
  for (const z of m.zones) {
    out.push(`#### ${z.id} · ${z.label.zh} / ${z.label.en} / ${z.label.ja}${z.diffuse ? '（说不清）' : ''}`);
    out.push(`- 回落部位：${z.parentRegions.join(', ')}`, `- 鉴别项：${z.considerations.join(', ') || '（无）'}`);
    if (z.pinnedFlags) out.push(`- 置顶危险信号：${z.pinnedFlags.join(', ')}`);
    if (z.hint) out.push(field('位置说明', z.hint));
    if (z.considerationNote) out.push(field('无鉴别项的说明', z.considerationNote));
    if (z.seeDoctor) out.push(fieldList('子区域就医提示', z.seeDoctor));
    if (z.notHere) out.push(fieldList('也可能不是这里的问题', z.notHere));
    out.push('');
  }
}

out.push('## 9. 精细地图鉴别项', '');
for (const c of CONSIDERATIONS) {
  out.push(`### ${c.id} · ${c.name.zh} / ${c.name.en} / ${c.name.ja}`);
  c.supporting.forEach((f, i) => out.push(field(`支持的特征 ${i + 1}${f.matches ? `（标记：${f.matches.join(', ')}）` : ''}`, f.text)));
  if (c.against.zh.length) out.push(fieldList('不支持 / 需要警惕', c.against));
  c.clinicianTests.forEach(t => out.push(field(`医生常用的检查：${t.name.zh}`, t.purpose)));
  if (c.imaging) out.push(field('影像', c.imaging));
  out.push(fieldList('建议问医生（不需要出处）', c.verifyQuestions), '');
}

out.push('## 10. 影像报告用语', '', '> 只解释和并排列出，不判断报告与症状是否一致；问题模板中的 {side}、{level} 由用户填写的内容替换。', '');
for (const t of IMAGING_TERMS) {
  out.push(`### ${t.id} · ${t.map} · ${t.modality.join('/')} · ${t.name.zh} / ${t.name.en} / ${t.name.ja}`);
  if (t.alertFlag) out.push(`- 置顶危险信号：${t.alertFlag}`);
  out.push(field('意思', t.meaning), field('无症状人群中', t.asymptomatic), field('通常对应的症状', t.typical));
  t.grades?.forEach(g => out.push(field(`分级 / 分型：${g.label.zh}`, g.meaning)));
  if (t.typicalZones) out.push(`- 并排对照·通常对应的子区域：${t.typicalZones.join(', ')}`);
  if (t.typicalRadiation) out.push(`- 并排对照·通常对应的放射范围：${t.typicalRadiation.join(', ')}`);
  out.push(fieldList('建议问医生（模板）', t.verifyQuestions), '');
}

out.push('## 11. 精细地图 AI 提示词示例（未勾选危险信号，未提供报告原文）', '');
for (const lang of LANGS) {
  out.push(`### ${lang}`, '```', buildDetailPrompt({ lang, description: '…', flags: [], considerations: ['…'], imaging: [], reportText: '' }), '```', '');
}

writeFileSync('content-export.md', out.filter(s => s !== '').join('\n').replace(/\n(#+ )/g, '\n\n$1') + '\n');
console.log('written content-export.md');
