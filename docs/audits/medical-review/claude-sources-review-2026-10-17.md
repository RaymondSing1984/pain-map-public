# Claude 对医疗数据与来源标注的独立复核回执

日期：2026-10-17
审核对象：antigravity 交接的工作区变动（[任务书](CLAUDE_TASK_MEDICAL_SOURCES_2026-10-17.md)、[来源核查报告](authority-sources-audit-2026-10-17.md)）及 `tests/sourcesAudit.test.ts`

## 1. 验证结果
- `npm test`：13 个文件 / 159 项全部通过（原 158 项 + 新增 1 项标识符锁定测试）
- `npm run build`：tsc（含 SW）与 Vite 打包 0 错误
- `npm run export:content`：成功；第 5 节 29 条指南来源 + 4 条用药安全来源均为可点击 Markdown 链接

## 2. 医学事实核对

逐条用 Crossref（DOI）与 PubMed E-utilities（PMID）核对了 29 条指南来源。**发现 10 条链接错误，已全部修正**：

| 分组 | 来源 | 交接版链接（错误） | 实际指向 | 修正为 |
|---|---|---|---|---|
| headNeck | EFNS TTH 2010 | PMID 20561085 | 麻风病 IL-5 研究 | PMID 20482606 |
| shoulderArm | BESS/BOA 2015 | DOI …608834 | 不存在（404） | DOI 10.1177/1758573215576456 |
| shoulderArm | Lewis 2016 | PMID 27067098 | 视网膜 OCT 研究 | PMID 27083390 |
| elbowHand | JOSPT 外侧肘痛 2022 | jospt.2022.0301 | 腘绳肌拉伤 CPG | jospt.2022.0302 |
| elbowHand | Coombes JAMA 2013 | jamanetwork 文章号（无法核实） | — | doi.org/10.1001/jama.2013.129 |
| back | Lancet LBP Series | /series/low-back-pain（无法核实） | — | Foster 等 2018 治疗篇 DOI 10.1016/S0140-6736(18)30489-6 |
| hipThigh | Hölmich Lancet 1999 | PMID 10488000 | 南苏丹生殖健康研究 | PMID 9989713 |
| knee | JOSPT 髌股痛 2019 | jospt.2019.0301 | **腕管综合征** CPG | jospt.2019.0302 |
| knee | Crossley 2016 共识 | BJSM 50/14/839（Part 1：术语/检查） | 与“髋膝联合训练”断言不符 | Part 2 干预篇 DOI 10.1136/bjsports-2016-096268 |
| legFoot | Ottawa Ankle Rules 1992 | PMID 1550328 | 护理学科论文 | PMID 1554175 |

其余已核对无误：JOSPT 2017/2021/2023/2024 CPG、AHA/ACC 2021、ACP 2017、BMJ LEAP、BJSM Doha、BJSM PEACE & LOVE、WHO 2023、NICE CG150/NG59/NG226、AAOS 2024 CTS 发布页。NICE CKS 各页面拒绝自动访问（403），路径为 CKS 现行主题名。

用药安全来源：FDA 两条与 MHRA、NHS inform 的页面均存在（FDA 拒绝自动访问，已用搜索结果核实标题与路径）。所附来源与 `medSafety` 文案（NSAIDs 风险、氟喹诺酮肌腱不良反应停药）一致。

注意：交接报告称“全部链接可直接打开官方原文”，但三分之一的标识符是错的，其中两条 JOSPT 链接会把用户带到另一份临床指南。新测试现已逐条锁定核实过的标识符，防止回退。

本轮未修改 advice 文案、危险信号与分诊逻辑（交接方也未改动）。

## 3. 前端交互与安全性评估
- `SourceItem`：`target="_blank"` + `rel="noopener noreferrer"` 正确，全部链接为 https。
- 修正：tooltip 原写死中文“打开原文”，三语界面下不一致 → 新增 `UI.sourceOpenLabel`（zh/en/ja），并加入读屏可见的“新标签页打开”提示（`.sr-only`）。
- `export-content`：补导出用药安全来源（交接版漏导）。
- 浏览器实测（英文界面、大腿区域结果页）：来源折叠面板与用药安全来源均正常，链接可点，控制台无报错。

## 4. 最终结论
**需要微调 → 已完成微调，通过（PASSED）。** 链接修正见上表；组件与导出调整见第 3 节。
