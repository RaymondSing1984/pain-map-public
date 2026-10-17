# 医疗数据核查与来源标注（支持直接打开原文）—— Claude 执行与复核任务书

- **交接日期**：2026-10-17
- **交接对象**：Claude（独立医学与工程复核 / 执行验收）
- **当前基线**：工作区已完成医疗数据全面核查、来源补全、链接渲染组件及回归测试。
- **任务目标**：
  1. 检查全站医疗数据（指南处理原则、用药安全、危险信号、鉴别诊断、康复动作）的准确性与循证等级；
  2. 标注所有依据来源，并确保来源在 Web 前端界面与导出的 Markdown 中**均能直接点击打开官方原文（Direct Openable URL / DOI）**；
  3. 进行独立医学复核与工程回归验证（确保 13 个测试套件 158 项测试 100% 通过、生产构建零错误）。

---

## 一、工作区变动总览（Modified & Untracked Files）

| 变动文件 | 类型 | 核心改动内容 |
|---|---|---|
| [`src/data/guidance.ts`](src/data/guidance.ts) | 修改 | 为 8 个身体部位分组的全部 24 条来源补充官方权威 URL（JOSPT, NICE, AHA, AAOS, BMJ, Lancet, WHO 等）；导出 `MED_SAFETY_SOURCES` 权威用药警示来源（FDA, MHRA, NHS）。 |
| [`src/components/SourceItem.tsx`](src/components/SourceItem.tsx) | 新增 | 来源条目渲染组件：自动解析文本中的 `https://` 链接，渲染为带 `target="_blank"` 和 `rel="noopener noreferrer"` 的外链超链接，附带 `↗` 图标。 |
| [`src/App.tsx`](src/App.tsx) | 修改 | 在“公认处理原则”与“用药安全”卡片的依据来源列表（`.sources`）中使用 `SourceItem` 替代原纯文本 `<li>`，实现点击直达原文。 |
| [`src/styles.css`](src/styles.css) | 修改 | 增加 `.source-item`、`.source-link`、`.source-icon` 样式：使用主题色、下划线、悬停效果及触控热区优化。 |
| [`scripts/export-content.ts`](scripts/export-content.ts) | 修改 | 将导出的 Markdown 来源自动转换为标准超链接 `[标题](URL)`，使离线审核文档也可直接点击打开原文。 |
| [`docs/audits/medical-review/content-export.md`](docs/audits/medical-review/content-export.md) | 重新生成 | 导出的全量医疗审核文档，第 5 节“指南共识”已呈现为可点击的 Markdown 链接。 |
| [`tests/sourcesAudit.test.ts`](tests/sourcesAudit.test.ts) | 新增 | 自动化测试套件（5 项）：测试 URL 正则解析、全分组 https 链接覆盖、权威机构域名、用药安全来源及关键临床断言映射。 |
| [`docs/audits/medical-review/authority-sources-audit-2026-10-17.md`](docs/audits/medical-review/authority-sources-audit-2026-10-17.md) | 新增 | 全面医疗核查与文献溯源报告，详列 8 大部位及用药安全的官方出版机构、指南代号与链接映射。 |

---

## 二、医学循证依据与来源核查对照表

请 Claude 重点核对以下关键断言与对应官方原文的一致性：

### 1. 身体部位指南共识（8 大群组全部配置官方可访问原文）
- **头颈部 (`headNeck`)**：
  - 颈痛：JOSPT CPG 2017 (`https://www.jospt.org/doi/10.2519/jospt.2017.0302`)；NICE CKS (`https://cks.nice.org.uk/topics/neck-pain-non-specific/`)
  - 药物过度使用性头痛（MOH 阈值）：NICE CG150 (`https://www.nice.org.uk/guidance/cg150`)；EFNS TTH 指南 (`https://pubmed.ncbi.nlm.nih.gov/20561085/`)
- **肩臂部 (`shoulderArm`)**：
  - 肩袖相关肩痛首选渐进负荷、避免长期固定：NICE CKS (`https://cks.nice.org.uk/topics/shoulder-pain/`)；BESS/BOA Pathway (`https://journals.sagepub.com/doi/10.1177/1758573215608834`)；Lewis J (2016, `https://pubmed.ncbi.nlm.nih.gov/27067098/`)
- **肘腕手部 (`elbowHand`)**：
  - 网球肘激素注射谨慎性（RCT 显示远期恢复较差、复发更多，且不能外推到其他疾病）：Lucado 等 JOSPT 2022 (`https://www.jospt.org/doi/10.2519/jospt.2022.0301`)；Coombes 等 JAMA 2013 (`https://jamanetwork.com/journals/jama/fullarticle/1568252`)；NICE CKS (`https://cks.nice.org.uk/topics/tennis-elbow/`)
  - 腕管综合征夜间中立位支具：AAOS 2024 更新版指南 (`https://www.aaos.org/aaos-home/newsroom/press-releases/carpal-tunnel-syndrome-aaos-updates-clinical-practice-guideline/`)
- **胸腹部 (`chestAbdomen`)**：
  - 强调先排除心肺急症，仅在外伤/运动后诱发且活动压迫可重现时考虑肌肉原因：2021 AHA/ACC 胸痛指南 (`https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029`)；NICE CKS (`https://cks.nice.org.uk/topics/chest-pain/`)
- **腰背部 (`back`)**：
  - 避免卧床、保持活动；NICE 明确不推荐单用对乙酰氨基酚：NICE NG59 (`https://www.nice.org.uk/guidance/ng59`)；ACP 2017 (`https://www.acpjournals.org/doi/10.7326/M16-2367`)；WHO 2023 (`https://www.who.int/publications/i/item/9789240081789`)；Lancet 2018 (`https://www.thelancet.com/series/low-back-pain`)
- **髋与大腿部 (`hipThigh`)**：
  - 臀肌腱病 LEAP 试验（8 周教育运动优于注射，52 周整体改善仍更好但疼痛无显著差异）：Mellor 等 BMJ 2018 (`https://www.bmj.com/content/361/bmj.k1662`)
  - 腹股沟痛分类与内收肌训练：Doha 共识 (BJSM 2015, `https://bjsm.bmj.com/content/49/12/768`)；Hölmich 等 (Lancet 1999, `https://pubmed.ncbi.nlm.nih.gov/10488000/`)；骨关节炎核心治疗：NICE NG226 (`https://www.nice.org.uk/guidance/ng226`)
- **膝部 (`knee`)**：
  - 髌股疼痛髋膝联合训练：Willy 等 JOSPT 2019 (`https://www.jospt.org/doi/10.2519/jospt.2019.0301`)；Crossley 等 2016 共识 (`https://bjsm.bmj.com/content/50/14/839`)
  - 急性软组织损伤 PEACE & LOVE 原则：Dubois & Esculier (BJSM 2020, `https://bjsm.bmj.com/content/54/2/72`)；膝骨关节炎外用 NSAIDs 优先：NICE NG226 (`https://www.nice.org.uk/guidance/ng226`)
- **小腿与足部 (`legFoot`)**：
  - 足底筋膜炎拉伸与支撑：Koc 等 JOSPT 2023 (`https://www.jospt.org/doi/10.2519/jospt.2023.0303`)
  - 跟腱病（限定中段渐进提踵）：Chimenti 等 JOSPT 2024 (`https://www.jospt.org/doi/10.2519/jospt.2024.0302`)
  - 踝扭伤功能支撑与负重：Martin 等 JOSPT 2021 (`https://www.jospt.org/doi/10.2519/jospt.2021.0302`)；渥太华踝关节骨折筛查规则：Stiell 等 (Ann Emerg Med 1992, `https://pubmed.ncbi.nlm.nih.gov/1550328/`)

### 2. 用药安全权威警示（`MED_SAFETY_SOURCES`）
- FDA 非阿司匹林 NSAIDs 心脑血管与心梗脑卒中加重警告：`https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-fda-strengthens-warning-non-aspirin-nonsteroidal-anti-inflammatory`
- FDA 氟喹诺酮类抗生素致残性肌腱炎与肌腱断裂警告：`https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-fda-updates-warnings-oral-and-injectable-fluoroquinolone-antibiotics`
- 英国 MHRA 2024 氟喹诺酮类限制使用最新更新：`https://www.gov.uk/drug-safety-update/fluoroquinolone-antibiotics-must-now-only-be-prescribed-when-other-commonly-recommended-antibiotics-are-inappropriate`
- 英国 NHS inform NSAIDs 禁忌、相互作用与高风险人群指引：`https://www.nhsinform.scot/tests-and-treatments/medicines-and-medical-aids/types-of-medicine/nsaids/`

---

## 三、请 Claude 执行的审核与验证流程

请 Claude 在终端或环境中执行以下命令进行完整验证：

```bash
# 1. 运行全部单元测试（需包含 13 个测试文件，158 项通过）
npm test

# 2. 验证全站静态类型检查与 Vite 生产打包
npm run build

# 3. 验证文档导出功能及格式化
npm run export:content
```

### 重点复核问题：
1. **链接可访问性与安全性**：所有外链是否均包含安全的 `https://` 协议，是否使用了 `rel="noopener noreferrer"` 防范安全漏洞？
2. **文本与 URL 解析鲁棒性**：`parseSource` 是否能正确区分纯文本与带 URL 文本，并在标题清理时去除了尾随破折号或空格？
3. **既有回归测试兼容性**：
   - `tests/authorityAudit.test.ts` 中 `elbowHand.sources.join(' ').toContain('2024')` 是否继续通过？
   - `tests/authorityAuditR2.test.ts` 中针对 `Midportion Achilles`、`2024`、`midportion only` 的精确断言是否继续通过？
4. **用户界面体验**：在移动端与桌面端，展开“依据来源”后，链接是否清晰可见、点击热区是否舒适？
5. **用药安全卡片**：是否也具备依据来源展开折叠面板，方便患者查阅 FDA/MHRA/NHS 原文？

---

## 四、执行总结输出格式要求

请 Claude 在完成审核/执行后，按以下格式输出确认回执：

```markdown
# Claude 对医疗数据与来源标注的独立复核回执

日期：2026-10-17
审核对象：工作区变动及 tests/sourcesAudit.test.ts

## 1. 验证结果
- npm test 结果（文件数/测试数）
- npm run build 结果
- npm run export:content 结果

## 2. 医学事实核对
- 8 个部位指南的来源链接及适用范围核查（是否有断言被夸大或错置）
- 用药安全来源的合规性（FDA/MHRA/NHS）
- 危险信号与 Ottawa/CES/AHA 等指南的契合度

## 3. 前端交互与安全性评估
- SourceItem 组件与安全外链（target="_blank", rel="noopener noreferrer"）
- 样式适配与移动端友好度

## 4. 最终结论
- 通过（PASSED）/ 需要微调（需附具体文件与代码建议）
```
