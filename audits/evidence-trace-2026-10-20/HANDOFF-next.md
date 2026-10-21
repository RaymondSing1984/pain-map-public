# 证据溯源 · 交接记录（2026-10-21）

给接手继续做证据溯源的工具或开发者。分支 `feature/rehab-journal-trial`，截至提交 `ebc1c66`。

## 一、现状

全站 952 条出处，全部来自可直接打开的网页（182 个来源）：原文直接支持 470、部分支持 315、仅定位到指南 8、未找到直接出处 159。

| 内容 | 状态 | 数据文件 | 记录 |
|---|---|---|---|
| 公认处理原则（8 组 39 条）、用药安全（5 点） | 已完成 | `src/data/evidence.ts` | [README.md](README.md) |
| 危险信号（59 条） | 已完成 | `src/data/redFlagEvidence.ts` | [red-flags.md](red-flags.md) |
| 练习（55 个，动作/剂量/注意事项分开） | 已完成 | `src/data/exerciseEvidence.ts` | [exercises.md](exercises.md) |
| 肌肉卡片（34 块，6 个字段，列表逐条） | 已完成 | `src/data/muscleEvidence.ts` | [muscles.md](muscles.md) |
| 练习前必读、急救电话、分诊与就医提示 | 已完成 | `src/data/uiEvidence.ts` | [ui-and-regions.md](ui-and-regions.md) |
| 部位“也可能不是肌肉”提示（29 段） | 已完成 | `src/data/regionEvidence.ts` | [ui-and-regions.md](ui-and-regions.md) |
| **部位→候选肌肉映射（91 条，其中 23 条牵涉痛）** | **未开始** | `src/data/regions.ts` 的 `muscles` | — |
| **部位直接关联练习（12 条）** | **未开始** | `src/data/regions.ts` 的 `exercises` | — |

已删除：NotebookLM 书籍来源及 10-19 书籍初筛记录，见 [book-removal.md](book-removal.md)。

## 二、必须遵守的规则

1. **只用全球可直接打开的网页**。不用 NotebookLM 或任何书籍电子文本；不用 NICE CKS（只对英国 IP 开放）。优先 NHS、NHS inform、NICE、AAOS OrthoInfo、MHRA、FDA、PubMed 摘要、PMC 全文、OpenStax 开放教材网页版。
2. **摘录逐字**（来源语言，30 词以内）。链接由 `src/evidenceLink.ts` 自动生成文本片段 `#:~:text=`，点击直达并高亮原句；NICE 条款同时写 `anchor`（如 `ng59-1_2_1`）。
3. **如实标注 support**：`direct`（原文直接支持）、`partial`（必须写 `note` 说明差异）、`guideline`（只适用于有机器人验证、无法核对段落的页面，不能附摘录）、`none`（必须写 `note` 说明原因）。不能为了“有出处”放宽：一般原则不能证明具体天数、阈值、年龄界限。
4. **不改医疗文案**。与来源不一致的地方只写在 `note` 和对应审核记录的“差异”表中，等临床人员决定。
5. 所有 `note` 必须中、英、日三语齐全（`npm test` 会检查）。

## 三、新增一类出处的步骤

1. 在 `src/data/` 新建或扩展证据文件，类型见 `src/data/types.ts` 的 `Citation`；新网页来源登记在 `src/data/evidence.ts` 的 `SOURCES`（每个来源都必须被引用，否则测试失败）。
2. 在 `src/data/evidenceBundle.ts` 导出（证据数据是按需加载的独立分包，不要从组件直接 import 证据文件）。
3. 界面用 `src/components/Evidence.tsx` 的 `CitedParagraph`（单段文字）或 `CitedList`（列表逐条），或 `CiteMarks` + `EvidenceList`；数据通过 `useEvidence()` 取得。
4. 在 `scripts/verify-evidence.ts` 的 `main()` 里加入新数据的核对循环；在 `tests/evidence.test.ts` 的 `allCites` 和结构测试里加入新数据（条数与原数据一一对应）。
5. 运行 `npm test`、`npm run build`、`npm run verify:evidence`，并在本目录写一份审核记录（统计、来源、差异表、未覆盖项），更新 [README.md](README.md) 的总体进度表。

## 四、待办

- **重跑联网核对**：最近一次（10-21 01:19 UTC）有 130 条是 NICE、NHS inform 返回 HTTP 403（当天请求过多被限流），不是摘录不符。隔天运行 `npm run verify:evidence`，确认 0 失败后提交新的 `verification.json`。若仍被限流，可把脚本里的并发数（`limitedFetch` 中的 6）调低。
- **部位→候选肌肉映射**：说明“这个部位疼痛可能与哪些肌肉有关”。局部肌肉可用 OpenStax 第 11 章的位置描述；23 条牵涉痛原依据 Travell & Simons，网页来源很少，找不到时标 `none` 并写明。
- **部位直接关联练习**（12 条）：多数可沿用 `exerciseEvidence.ts` 中已核对的来源，说明这些练习为什么与该部位相关。
- **可选**：免责声明、警报文字属于产品说明，可不溯源。

## 五、需要临床审阅的差异汇总

各审核记录中的“差异”表仍然有效，代表性的几项：

- 肩痛：本项目写 6 周无改善就医，NHS 为 2 周。
- 肌肉拉伤：本项目写可热敷，NHS 建议受伤后头几天避免热敷。
- 训练疼痛上限 3/10：NHS inform 为 5/10，3/10 无直接出处。
- 颈部肿块：本项目写 3 周，NHS 为 2 周。
- 孕期：本项目写 20 周后避免平躺，NHS 只说“孕晚期”。

**医疗内容未经执业医师或物理治疗师审阅；标注出处不等于医学批准。**
