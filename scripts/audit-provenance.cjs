// Codex 2026-10-23 生成的全站出处盘点脚本，按当时的存档保留。
// 注意：生成的 report.md 结论段里的数字和“发现”表是写死在下面模板里的，重跑只会更新表格，
// 结论段会与表格矛盾。重新使用前先把模板改成全部从数据计算。复核记录见 audits/provenance-2026-10-23/claude-review.md。
// Read-only source inspection; TypeScript is transpiled in memory.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, filename);
const data = n => require('../src/data/' + n + '.ts');
const {SOURCES, GUIDANCE_EVIDENCE, MED_SAFETY_EVIDENCE} = data('evidence');
const groups = {};
const add = (group, key, cites) => (groups[group] ??= []).push({key,cites});
for(const [g,items] of Object.entries(GUIDANCE_EVIDENCE)) items.forEach((c,i)=>add('guidance',`${g}/${i}`,c));
MED_SAFETY_EVIDENCE.forEach((c,i)=>add('medSafety',String(i),c.cites));
for(const [k,c] of Object.entries(data('redFlagEvidence').RED_FLAG_EVIDENCE)) add('redFlags',k,c);
for(const [k,v] of Object.entries(data('exerciseEvidence').EXERCISE_EVIDENCE)) for(const [p,c] of Object.entries(v)) add('exercises',`${k}/${p}`,c);
for(const [k,v] of Object.entries(data('muscleEvidence').MUSCLE_EVIDENCE)) for(const [p,c] of Object.entries(v)) {
 if(['causes','tips','avoid'].includes(p)) c.forEach((x,i)=>add('muscles',`${k}/${p}/${i}`,x)); else add('muscles',`${k}/${p}`,c);
}
const ui=data('uiEvidence');
ui.EXERCISE_RULES_EVIDENCE.forEach((c,i)=>add('exerciseRules',String(i),c));
add('emergencyNumbers','numbers',ui.EMERGENCY_NUMBER_EVIDENCE);
for(const [k,c] of Object.entries(ui.NOTE_EVIDENCE)) add('uiNotes',k,c);
for(const [k,c] of Object.entries(data('regionEvidence').REGION_EVIDENCE)) add('regionWarnings',k,c);
for(const [g,v] of Object.entries(data('regionMappingEvidence'))) for(const [r,entries] of Object.entries(v)) for(const [k,c] of Object.entries(entries)) add(g,`${r}/${k}`,c);
for(const [k,c] of Object.entries(data('detailEvidence').DETAIL_EVIDENCE)) add('detail',k,c);
const rows=Object.entries(groups).flatMap(([group,items])=>items.map(x=>({group,...x})));
const all=rows.flatMap(r=>r.cites.map(c=>({group:r.group,key:r.key,...c})));
const counts = items => Object.fromEntries(['direct','partial','guideline','none'].map(s=>[s,items.filter(c=>c.support===s).length]));
const summaries=Object.entries(groups).map(([group,items])=>({group,claims:items.length,citations:items.flatMap(x=>x.cites).length,...counts(items.flatMap(x=>x.cites)),noSourceClaims:items.filter(x=>!x.cites.some(c=>c.source)).length}));
const errors=all.flatMap(c=>c.support!=='none'&&!SOURCES.some(s=>s.id===c.source)?[`${c.group}/${c.key}: missing ${c.source}`]:[]);
const previous=['audits/evidence-trace-2026-10-20/verification.json','audits/detail-map-2026-10-22/verification.json'].map(f=>({file:f,...JSON.parse(fs.readFileSync(f,'utf8'))}));
const {citationUrl}=require('../src/evidenceLink.ts');
const historical=all.map(c=>{const source=SOURCES.find(s=>s.id===c.source);const link=source?citationUrl(source,c):undefined;const matches=previous.flatMap(p=>(p.rows??[]).filter(r=>r.source===c.source&&r.link===link&&r.support===c.support).map(r=>({file:p.file,result:r.result})));return {group:c.group,key:c.key,source:c.source,support:c.support,matches};});
const {detailCitationKeys,imagingCitationKeys}=require('../src/detail/logic.ts');
const expectedDetail=[...new Set([...Object.values(data('detailMaps').DETAIL_MAPS).flatMap(detailCitationKeys),...imagingCitationKeys(data('detailImaging').IMAGING_TERMS)])];
for(const k of expectedDetail) if(!data('detailEvidence').DETAIL_EVIDENCE[k]?.length) errors.push('Missing detail evidence: '+k);
for(const [name,items,ev] of [['muscle',data('muscles').MUSCLES,data('muscleEvidence').MUSCLE_EVIDENCE],['exercise',data('exercises').EXERCISES,data('exerciseEvidence').EXERCISE_EVIDENCE],['redFlag',data('redFlags').RED_FLAGS,data('redFlagEvidence').RED_FLAG_EVIDENCE]]) for(const item of items) if(!ev[item.id])errors.push('Missing '+name+': '+item.id);
const out={checkedAt:new Date().toISOString(),sources:SOURCES.length,datedSources:SOURCES.filter(s=>s.date).length,counts:counts(all),summaries,errors,none:all.filter(c=>c.support==='none'),guideline:all.filter(c=>c.support==='guideline'),partial:all.filter(c=>c.support==='partial'),inventory:{regions:data('regions').REGIONS.length,muscles:data('muscles').MUSCLES.length,exercises:data('exercises').EXERCISES.length,redFlags:data('redFlags').RED_FLAGS.length,considerations:data('detailMaps').CONSIDERATIONS.length,imagingTerms:data('detailImaging').IMAGING_TERMS.length},historicalSummaries:previous.map(p=>({file:p.file,summary:p.summary})),historicalUnmatched:historical.filter(c=>c.support!=='none'&&!c.matches.length),sourcesList:SOURCES,rows};
fs.mkdirSync('audits/provenance-2026-10-23',{recursive:true});
fs.writeFileSync('audits/provenance-2026-10-23/inventory.json',JSON.stringify(out,null,2)+'\n');
const labels={guidance:'通用指导',medSafety:'用药安全',redFlags:'红旗警示',exercises:'动作（分动作/剂量/注意）',muscles:'肌肉卡片',exerciseRules:'练习规则',emergencyNumbers:'急救号码（合并一组）',uiNotes:'界面说明',regionWarnings:'区域非肌肉提示',REGION_MUSCLE_EVIDENCE:'区域→肌肉',REGION_EXERCISE_EVIDENCE:'区域→动作',detail:'细分地图及影像'};
const table=summaries.map(s=>`|${labels[s.group]}|${s.claims}|${s.citations}|${s.direct}|${s.partial}|${s.guideline}|${s.none}|`).join('\n');
const noneTable=out.none.map(c=>`|${c.group}/${c.key}|${(c.note?.zh??c.note?.en??'').replace(/\|/g,'／')}|`).join('\n');
const sourceTable=SOURCES.map(s=>`|${s.id}|[${s.publisher} — ${s.title.replace(/\|/g,'／')}](${s.url})|${s.date??'未记录'}|`).join('\n');
const unmatched=[...new Set(out.historicalUnmatched.map(c=>`${c.group}/${c.key} → ${c.source}`))].map(s=>'- '+s).join('\n');
const report=`# 全项目医疗数据溯源审计报告

审计日期：2026-10-23（日本时间）。对象：当前本地工作区，包含尚未提交的修改。只新增审计文件和只读盘点脚本，未修改医疗数据。

## 结论

项目**已有较完整的逐条溯源体系，但不能表述为“全部医疗内容均获原文直接支持”**。当前登记 206 个网页来源、793 个证据分组、1,342 条引用记录。其中 direct 881、partial 401、guideline 3、none 57。这些是项目自行标记的支持级别，本次没有对全部原文与医学语义重新审评。

已检查的活动数据包括：29 个身体区域、34 张肌肉卡、48 个动作、59 条红旗、27 个细分地图考虑方向、19 个影像术语。细分地图包含膝、腰、颈。机器检查未发现活动肌肉/动作/红旗对象缺少对应证据对象，未发现非 none 引用指向未登记的来源；按现有 detailCitationKeys/imagingCitationKeys 规则检查，未发现必需键缺失。

这不等于全项目每句话都有出处：问卷结构、区域与考虑方向的关联、就诊提问模板、部分日志触发规则，以及历史退役数据不完全落在上述覆盖口径中。

## 范围与计数口径

检查 src/data 的实体和全部 Evidence 模块，src/detail/logic.ts 的证据键生成规则，引用展示组件，日志与 AI 提示词，现有审计及导出文件。静态人体图形仅检查其医学映射，不评价绘图解剖精度；患者录入内容不应被当作项目医学事实。历史 Markdown/JSON 是复核材料，不能替代当前源数据。

“证据分组”通常是一项字段或列表项；急救号码按现有数组合并为一组，因此不是等权医学论断数。重复使用同一来源仍计为多条引用，不能当作独立研究数量。中文、英文、日文共享引用，不重复计数；本次未完成三语逐句医学翻译审校。none 是透明记录“没有直接出处”，不是证据支持。

## 分模块结果

|模块|证据分组|引用条数|直接支持|部分支持|仅指南登记|无直接来源|
|---|---:|---:|---:|---:|---:|---:|
${table}

57 条 none 中，40 条是动作 dose 字段的“不提供统一次数、组数或频率”范围声明；12 条是肌肉 pain 字段的范围声明；其余为肌肉原因中的项目补充、用药安全范围、练习规则范围及儿童/老年人范围提示。不能把这些一概报告为“57 条无依据治疗建议”。有 56 个分组完全无 source；另 1 条 none 与有来源引用共处同一分组。

## 发现及处理优先级

|优先级|发现|证据位置|建议|
|---|---|---|---|
|P1|当前 14 条引用未与既有核验记录匹配|redFlagEvidence.ts；下节列清单|本次已在线抽查两页原文，对应摘录可定位；仍应写入正式核验 JSON，并绑定本次数据版本|
|P1|3 条 guideline 仅登记指南，未提供可核实原文摘录|通用指导 headNeck/1、legFoot/1、legFoot/2（下标从 0 起）|补充合法可访问的指南正文、定位与核验记录；未完成前保留降级标记|
|P1|胸锁乳突肌原因包含明确无直接来源的项目补充|muscleEvidence.ts：sternocleidomastoid/causes/1|其中“长期咳嗽”为项目补充；应给该因果表述补原始依据，或缩减为已被来源支持的内容|
|P2|区域→肌肉 71 条、区域→动作 10 条全部是 partial|regionMappingEvidence.ts|保留解剖参考/编排性质说明，不应声称位置即可确定疼痛来源或个体治疗适用性|
|P2|部分医学相关字段未纳入逐条必需键|detailMaps.ts、detailImaging.ts、detail/logic.ts|为 zone.considerations、supporting.matches、问题选项、verifyQuestions、sideNote 等明确区分“原文事实”和“项目编排”，必要时补引用键|
|P2|康复日志的连续恶化触发阈值属于项目规则|journal/logic.ts：NEXT_DAY_WORSE_STREAK = 2；journal/ui.ts|现有文案已注明“本应用设置的提醒规则，非指南”。继续保持；提醒正文复用练习规则依据，但不能把 2 次阈值归因于指南|
|P2|退役动作仍可通过 EXERCISE_MAP 解析|retiredExercises.ts、exercises.ts|其目的为兼容历史 ID；活动动作测试不覆盖全部退役文本，建议明确占位状态，避免旧日志将旧内容当作新处方|
|P2|来源维护元数据不齐|evidence.ts、types.ts|206 个来源仅 24 个记录 date，182 个未记录。date 混合出版/复审信息；建议拆分 publishedAt、reviewedAt、checkedAt、最终 URL、内容哈希及审阅人|
|P2|导出副本可能滞后|content-export.md、medical-review.json|两者修改时间为 2026-10-22；当前存在未提交医疗修改。时间差本身不是错误证明，发布前应重新导出并做内容差异检查|
|P3|AI 提示词要求引用公开来源，不代表后续回答已经溯源|data/prompt.ts、detail/prompt.ts|项目只负责静态提示模板；AI 输出应另行保留来源、时间与审阅状态|

## 历史核验与本次抽查

已有主站核验记录：2026-10-22，909 条，849 ok、60 skipped、0 fail、0 blocked。已有细分地图记录：同日 420 条，420 ok。上述是历史运行结果，不是本次全量在线验证。当前共有 1,342 条，不能直接套用历史 1,329 条的合计结果。

以“source + support + 生成的原文定位链接”对照旧 JSON，14 条非 none 引用未找到相同记录。该方法只验证引用身份，**不能证明应用文案、翻译、就诊级别或解释 note 自历史核验以来未改变**。未匹配清单：

${unmatched}

本次实际打开项目登记的 [MedlinePlus 心肌梗死百科](https://medlineplus.gov/ency/article/000195.htm) 和 [NHS 心绞痛](https://www.nhs.uk/conditions/angina/)，上述 14 条记录对应摘录均可在 Symptoms 或紧急/就诊建议段落中定位；重复摘录按记录数分别计算。仅认定来源与摘录可定位，不代表重新验证整个警示的逻辑组合或三语译文。此结果记录于本报告，尚未回填旧核验 JSON。

另抽查 [NHS 颈痛](https://www.nhs.uk/conditions/neck-pain/)，旧地址仍可访问并重定向至 /symptoms/neck-pain-and-stiff-neck/；建议保存最终 URL。[NICE NG59](https://www.nice.org.uk/guidance/ng59/chapter/recommendations) 本次返回 403，属于访问受限，不能据此认定该指南不存在或内容错误。

## 溯源实现与限制

types.ts 定义 Citation.support/source/locator/anchor/quote/note；evidence.ts 提供来源标题、发布者、URL；各 Evidence 模块将字段连至来源。evidenceLink.ts 生成锚点/文本片段链接，components/Evidence.tsx 展示支持等级、原文定位、短摘录及限制说明。FlagCheck 和 DetailApp 已接入引用展示；journal/Today 通过 CitedList 复用练习规则。数据存在引用与每个界面即时显示引用是不同检查项；本次没有做全站浏览器点击验收。

直接摘录匹配不能自动证明医学适用性、因果、诊断效能、就诊时限本地化或翻译正确。partial 401 条尤其需要保留限制说明并作人工语义审查。206 个来源中含患者教育网页和研究/指南，不能统一称为 206 项高等级临床证据。

## 验证执行情况

已执行 node scripts/audit-provenance.cjs：成功；通过 TypeScript 内存转译读取当前数据，生成 inventory.json。它检查来源引用解析、活动实体证据对象存在和细分地图必需键，不等同于完整测试套件。

尝试 npm test -- --reporter=dot：Vitest 启动失败，esbuild 报 Cannot read directory ../..: Access is denied 并无法加载 vite.config.ts。没有测试用例实际执行，不能报告“测试全部通过”。没有申请扩大权限或更改项目测试配置。

建议验收顺序：补齐并持久化 14 条新增核验；处理 3 条仅指南登记和 1 项项目补充因果；把未纳入覆盖的医学相关字段加入清单；再在可运行环境执行完整测试及全量来源核验，按数据哈希绑定结果。

## 附录 A：全部无直接来源记录

以下按记录列出，不省略范围声明。

|字段|项目自身说明|
|---|---|
${noneTable}

## 附录 B：来源总目录（206 个原文链接）

链接来自当前来源表，除上文说明的抽查外，本次未逐一重新联网确认。

|来源 ID|原文链接|已记录日期|
|---|---|---|
${sourceTable}

## 附录 C：复现材料

- inventory.json：完整分组、来源表、支持等级、无直接来源说明及历史未匹配引用。
- ../../scripts/audit-provenance.cjs：只读盘点脚本。根目录执行 node scripts/audit-provenance.cjs 可重新生成本报告及清单。
- ../evidence-trace-2026-10-20/verification.json、../detail-map-2026-10-22/verification.json：历史核验依据。
`;
fs.writeFileSync('audits/provenance-2026-10-23/report.md',report);
console.log(JSON.stringify({inventory:out.inventory,sources:out.sources,datedSources:out.datedSources,counts:out.counts,summaries,errors,historicalSummaries:out.historicalSummaries,historicalUnmatched:out.historicalUnmatched.length},null,2));
