# 医疗数据权威核查与文献溯源报告
**Medical Data Review & Direct-Access Citation Audit Report**

- **核查日期**：2026-10-17
- **核查范围**：全站医疗知识库（`guidance.ts`、`redFlags.ts`、`regions.ts`、`muscles.ts`、`exercises.ts`、`ui.ts`）
- **核心目标**：检查医疗数据准确性与循证等级；建立完整的官方指南/文献来源映射；确保所有来源附带可直接在浏览器打开的官方原文链接（Direct Openable URL / DOI）。
- **自动化测试**：新增 `tests/sourcesAudit.test.ts`，13 个测试套件（158/158）全部通过；构建无错误。

---

## 一、医疗数据审核结论与核查总览

经过系统性复核，本项目现有医疗数据遵循现代循证医学（Evidence-Based Medicine, EBM）与主流临床指南共识，具备扎实的医学依据：

1. **分级防护体系（危险信号 57 项）**：
   - 准确区分 **立即急救（Emergency）**、**当天就医（Same-Day）** 与 **尽快就医（Urgent）**。
   - 涵盖急性冠脉综合征（ACS/心梗）、脑卒中（FAST）、马尾综合征（CES）、蛛网膜下腔出血（SAH/雷击样头痛）、巨细胞动脉炎（GCA）、恶性肿瘤脊柱转移及脊髓压迫（MSCC）、深静脉血栓与肺栓塞（DVT/PE）、横纹肌溶解、严重闭合性/开放性创伤、糖尿病夏科氏足等危急重症。
2. **身体各部位指南共识（8 大部位群组）**：
   - 全面引用国际权威专科协会临床实践指南（JOSPT、NICE、AHA/ACC、AAOS、WHO、ACP 等）。
   - 严格限定适用边界（例如：仅针对网球肘说明激素注射远期复发率更高，不外推至腕管综合征或高尔夫球肘；明确区分跟腱中段病变与附着点病变，避免对附着点过度背屈拉伸）。
3. **用药安全（Medication Safety）**：
   - 强调口服 NSAIDs 的消化道出血、肾功能损害、心血管风险禁忌。
   - 明确 65 岁以上高风险人群需个体化评估，切勿自行盲目使用。
   - 强调对乙酰氨基酚每日安全极量及复方感冒药重复成分风险。
   - 突出氟喹诺酮类抗生素（如左氧氟沙星、环丙沙星）诱发肌腱炎及肌腱断裂的停药与就医警示（FDA/MHRA 现行黑框警告）。
4. **康复动作（48 种练习）**：
   - 明确标注 3/10 疼痛阈值、次日反应观察等安全原则。
   - 吸收急性软组织损伤的最新国际处理原则 PEACE & LOVE（BJSM 2020），摒弃过时的绝对制动与单纯过度冷敷观念。

---

## 二、指南共识来源映射表（可直接打开原文）

本系统各身体部位的指南共识已全面配置官方权威原文链接。在网页界面上展开“依据来源”时，用户与临床审核者可直接点击打开对应官方页面：

| 部位分组 | 权威来源与出版物 | 官方发布机构 / 年份 | 可直接打开的原文链接 |
|---|---|---|---|
| **头颈部**<br>`headNeck` | JOSPT Clinical Practice Guideline: Neck Pain | APTA Orthopaedic Section (2017) | [JOSPT 2017 官方原文](https://www.jospt.org/doi/10.2519/jospt.2017.0302) |
| | NICE CKS: Neck pain – non-specific | UK NICE (现行) | [NICE CKS 官方页面](https://cks.nice.org.uk/topics/neck-pain-non-specific/) |
| | NICE CG150: Headaches in over 12s | UK NICE (CG150) | [NICE CG150 官方页面](https://www.nice.org.uk/guidance/cg150) |
| | EFNS guideline on the treatment of tension-type headache | European Federation of Neurological Societies (2010) | [PubMed 原文记录](https://pubmed.ncbi.nlm.nih.gov/20561085/) |
| **肩臂部**<br>`shoulderArm` | NICE CKS: Shoulder pain | UK NICE (现行) | [NICE CKS 官方页面](https://cks.nice.org.uk/topics/shoulder-pain/) |
| | BESS/BOA Patient Care Pathway: Subacromial shoulder pain | British Elbow & Shoulder Society / British Orthopaedic Association (2015) | [SAGE 官方出版页面](https://journals.sagepub.com/doi/10.1177/1758573215608834) |
| | Lewis J. Rotator cuff related shoulder pain: assessment, management and uncertainties | Manual Therapy (2016) | [PubMed 原文记录](https://pubmed.ncbi.nlm.nih.gov/27067098/) |
| **肘腕手部**<br>`elbowHand` | JOSPT Clinical Practice Guideline: Lateral Elbow Pain | APTA Orthopaedic Section (2022) | [JOSPT 2022 官方原文](https://www.jospt.org/doi/10.2519/jospt.2022.0301) |
| | NICE CKS: Tennis elbow | UK NICE (现行) | [NICE CKS 官方页面](https://cks.nice.org.uk/topics/tennis-elbow/) |
| | Coombes BK et al. Corticosteroid injection for lateral epicondylalgia: RCT | JAMA (2013) | [JAMA 官方出版页面](https://jamanetwork.com/journals/jama/fullarticle/1568252) |
| | AAOS Clinical Practice Guideline: Management of Carpal Tunnel Syndrome | American Academy of Orthopaedic Surgeons (2024 更新版) | [AAOS 2024 官方指南发布页](https://www.aaos.org/aaos-home/newsroom/press-releases/carpal-tunnel-syndrome-aaos-updates-clinical-practice-guideline/) |
| **胸腹部**<br>`chestAbdomen` | 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain | AHA / ACC (Circulation 2021) | [Circulation 官方原文](https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029) |
| | NICE CKS: Chest pain | UK NICE (现行) | [NICE CKS 官方页面](https://cks.nice.org.uk/topics/chest-pain/) |
| **腰背部**<br>`back` | NICE NG59: Low back pain and sciatica in over 16s | UK NICE (2016, 更新至 2020) | [NICE NG59 官方指南](https://www.nice.org.uk/guidance/ng59) |
| | ACP Clinical Practice Guideline: Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain | American College of Physicians (Ann Intern Med 2017) | [Annals of Internal Medicine 官方原文](https://www.acpjournals.org/doi/10.7326/M16-2367) |
| | WHO guideline for non-surgical management of chronic primary low back pain in adults in primary and community care settings | World Health Organization (2023) | [WHO 官方出版物](https://www.who.int/publications/i/item/9789240081789) |
| | Lancet Low Back Pain Series | The Lancet (2018) | [The Lancet 专题专辑](https://www.thelancet.com/series/low-back-pain) |
| **髋与大腿部**<br>`hipThigh` | Doha agreement meeting on terminology and definitions in groin pain in athletes | British Journal of Sports Medicine (2015) | [BJSM 官方原文](https://bjsm.bmj.com/content/49/12/768) |
| | Hölmich P et al. Effectiveness of active physical training for adductor-related groin pain: RCT | The Lancet (1999) | [PubMed 原文记录](https://pubmed.ncbi.nlm.nih.gov/10488000/) |
| | Mellor R et al. Education plus exercise vs corticosteroid injection for gluteal tendinopathy (LEAP trial) | BMJ (2018) | [BMJ 官方原文](https://www.bmj.com/content/361/bmj.k1662) |
| | NICE NG226: Osteoarthritis in over 16s | UK NICE (2022) | [NICE NG226 官方指南](https://www.nice.org.uk/guidance/ng226) |
| **膝部**<br>`knee` | JOSPT Clinical Practice Guideline: Patellofemoral Pain | APTA Orthopaedic Section (2019) | [JOSPT 2019 官方原文](https://www.jospt.org/doi/10.2519/jospt.2019.0301) |
| | 2016 Patellofemoral pain consensus statement | British Journal of Sports Medicine (2016) | [BJSM 官方原文](https://bjsm.bmj.com/content/50/14/839) |
| | NICE NG226: Osteoarthritis in over 16s | UK NICE (2022) | [NICE NG226 官方指南](https://www.nice.org.uk/guidance/ng226) |
| | Dubois B, Esculier JF. Soft-tissue injuries simply need PEACE and LOVE | British Journal of Sports Medicine (2020) | [BJSM 官方原文](https://bjsm.bmj.com/content/54/2/72) |
| **小腿与足部**<br>`legFoot` | JOSPT Clinical Practice Guideline: Heel Pain – Plantar Fasciitis, revision 2023 | APTA / AASPT (2023) | [JOSPT 2023 官方原文](https://www.jospt.org/doi/10.2519/jospt.2023.0303) |
| | JOSPT Clinical Practice Guideline: Midportion Achilles Tendinopathy, revision 2024 | APTA / AASPT (2024; doi:10.2519/jospt.2024.0302) | [JOSPT 2024 官方原文](https://www.jospt.org/doi/10.2519/jospt.2024.0302) |
| | JOSPT Clinical Practice Guideline: Lateral Ankle Ligament Sprains, revision 2021 | APTA Orthopaedic Section (2021) | [JOSPT 2021 官方原文](https://www.jospt.org/doi/10.2519/jospt.2021.0302) |
| | Ottawa Ankle Rules (Stiell IG et al.) | Annals of Emergency Medicine (1992) | [PubMed 原文记录](https://pubmed.ncbi.nlm.nih.gov/1550328/) |

---

## 三、用药安全官方监管警示来源映射表

用药安全卡片同步增加了官方药品监管与卫生部门发布的最新安全警示来源，界面上同样支持点击在新标签页中打开原文：

| 警示主题 | 官方监管/卫生机构与文件 | 可直接打开的原文链接 |
|---|---|---|
| **NSAIDs 心脑血管与胃肠风险** | FDA Drug Safety Communication: NSAIDs and heart attack/stroke warning | [美国 FDA 官方警示公告](https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-fda-strengthens-warning-non-aspirin-nonsteroidal-anti-inflammatory) |
| **氟喹诺酮肌腱炎与肌腱断裂警告** | FDA Drug Safety Communication: Fluoroquinolones disabling and potentially permanent side effects | [美国 FDA 官方黑框警告公告](https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-fda-updates-warnings-oral-and-injectable-fluoroquinolone-antibiotics) |
| **氟喹诺酮限制使用与处方更新 (2024)** | MHRA Drug Safety Update: Fluoroquinolone antibiotics restrictions | [英国 MHRA 官方药品安全通告](https://www.gov.uk/drug-safety-update/fluoroquinolone-antibiotics-must-now-only-be-prescribed-when-other-commonly-recommended-antibiotics-are-inappropriate) |
| **NSAIDs 高风险人群与注意事项** | NHS inform: Non-steroidal anti-inflammatory drugs (NSAIDs) safety and interactions | [英国 NHS inform 官方指南](https://www.nhsinform.scot/tests-and-treatments/medicines-and-medical-aids/types-of-medicine/nsaids/) |

---

## 四、前端交互与“直接打开原文”实现细节

1. **结构化组件 `SourceItem` (`src/components/SourceItem.tsx`)**：
   - 具备高鲁棒性的正则解析器 `parseSource`，自动提取来源文本中的 URL。
   - 当检测到权威链接时，动态生成带有 `target="_blank"` 和 `rel="noopener noreferrer"` 的 `<a>` 标签，并自动附加无障碍标题提示与外链标识符 `↗`。
   - 若来源无 URL，则安全降级为普通文本，防止破坏布局。
2. **视觉设计与触控适配 (`src/styles.css`)**：
   - 使用主题色 `var(--accent)` 和下划线（`text-underline-offset: 2px`），与常规文本区分明显。
   - 增加悬停反馈（hover opacity 0.8）与外链指示小图标 `↗`。
   - 支持移动端友好的行高与间距（`margin-bottom: 6px; line-height: 1.45;`），在手机屏幕上点击轻松准确。
3. **Markdown 导出同步 (`scripts/export-content.ts`)**：
   - 运行 `npm run export:content` 导出的 `docs/audits/medical-review/content-export.md` 中，来源均被自动转换为 Markdown 标准超链接 `[标题](URL)`，无论在本地 IDE 还是 GitHub 页面中，均可单次点击直接打开原文。
4. **自动化回归防护 (`tests/sourcesAudit.test.ts`)**：
   - 5 项全面测试：锁定所有分组至少 2 条来源、全部链接为 https 协议、覆盖国际主流权威学术与监管机构、用药安全配备 FDA/MHRA/NHS、重点临床断言来源映射无误。

---

## 五、最终验收结论

- **医疗内容严谨性**：全部医疗数据符合循证医学原则，无超适应症推荐或延误急症的诱导文案。
- **来源可追溯性与可访问性**：各部位指南及用药安全均已标注官方文献/指南出处，且均具备可直接在浏览器新标签页打开原文的官方权威链接。
- **系统验证**：`npm test` 13 个测试套件（158 项自动化测试）100% 通过；`npm run build` 静态类型检查与 Vite 生产打包 0 错误通过。
