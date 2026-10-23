# 删除 NotebookLM 书籍来源（2026-10-21）

按用户要求，项目不再使用 NotebookLM“健康”笔记本中的书籍作为医疗依据。**医疗文案一字未改**，只删除出处并改用可直接打开的网页补充。

## 删除了什么

- **产品中的书籍出处 162 条**，来自 3 本书：Magee《Orthopedic Physical Assessment》7e、《ACSM's Guidelines for Exercise Testing and Prescription》12e、《ACSM's Resources for the Personal Trainer》6e。分布：危险信号 39、练习 18（其中两条通过共用的剂量函数出现在 20 个练习里）、肌肉卡片 65、处理原则 1。
- **书籍支持的代码**：`BookSource` / `BookLocator` 类型、界面上的书籍条目样式与说明文字、核对脚本的 `EVIDENCE_BOOK_TEXT` 本地全文比对、书籍相关测试。新增测试保证不再出现书籍来源。
- **10-19 两轮书籍初筛记录**：`audits/2026-10-19-round1/`、`audits/2026-10-19-round2/`（133 个已纳入 git 的文件，可从 git 历史找回）及对应脚本 `scripts/index-evidence-audit.mjs`、`index-evidence-round2.mjs`、`prepare-evidence-audit.ts`、`prepare-evidence-round2.mjs`、`run-evidence-round2.py`、`validate-evidence-round2.mjs`。
- **另一工具未提交的区域/须知工作**：`audits/evidence-trace-2026-10-21/`、`scripts/prepare-trace-gaps.ts`、`scripts/validate-trace-gaps.mjs`。
- 上述文件夹里未纳入 git 的书籍全文副本（Magee、ACSM 两本、Kisner）以及另一工具的文件，已移到 Windows **回收站**（不是永久删除），确认不需要后可清空回收站。

## 只靠书籍支撑的 56 条结论如何处理

| 区域 | 条数 | 处理 |
|---|---:|---|
| 危险信号 | 5 | 全部补上网页出处：夜间痛 → NICE NG234 方框 1、NHS 腰痛；神经功能逐渐减退 → NHS 颈椎病页；免疫力低下 → NHS 骨髓炎、骨质疏松页；颈部动脉夹层 → PMC 系统综述（证据确定性很低）+ NHS 卒中页；骨质脆弱 → NHS 骨质疏松页 |
| 练习 | 4 处 | 手腕伸肌拉伸 → AAOS 网球肘图示（部分支持）；手腕屈肌拉伸 → NHS inform 高尔夫球肘练习（相近但不同，部分支持）；肱三头肌拉伸动作、胸椎伸展的骨质疏松注意事项 → 未找到网页原文，标“未找到直接出处” |
| 肌肉卡片 | 46 处 | 32 处“位置”改用 OpenStax《Anatomy and Physiology 2e》第 11 章网页版（免费开放教材，可直接打开、链接直达原句），肩胛提肌、枕下肌两处未找到；髂腰肌、内收肌改用 Doha 共识原文（PMC 全文）；肩袖年龄因素、自查改用 AAOS；菱形肌疼痛补 NHS 颈椎病页；其余 9 处牵涉痛（胸锁乳突肌、枕下肌、三角肌、肱二头肌、肱三头肌、前臂屈肌、菱形肌、背阔肌、腹斜肌）未找到网页原文，标“未找到直接出处” |

OpenStax 是莱斯大学出版的免费开放教材（CC BY 许可），以网页形式发布，不属于 NotebookLM 来源；如不希望使用任何教材类来源，这 30 余条“位置”出处也可以改标为“未找到直接出处”。

## 结果

`npm run verify:evidence`（2026-10-21 00:22 UTC）：全站 833 条出处，672 条网页摘录逐字匹配、**0 失败**、161 条跳过（无出处 153、仅到指南级 8）。来源全部是网页，共 142 个。

| 区域 | 直接支持 | 部分支持 | 仅到指南 | 未找到直接出处 | 合计 |
|---|---:|---:|---:|---:|---:|
| 处理原则 | 53 | 27 | 6 | 4 | 90 |
| 用药安全 | 5 | 2 | 0 | 1 | 8 |
| 危险信号 | 101 | 49 | 0 | 3 | 153 |
| 练习 | 123 | 90 | 2 | 48 | 263 |
| 肌肉卡片 | 130 | 92 | 0 | 97 | 319 |
| **合计** | **412** | **260** | **8** | **153** | **833** |

本目录下 [red-flags.md](red-flags.md)、[exercises.md](exercises.md)、[muscles.md](muscles.md) 中关于书籍出处的统计和说明是删除前的记录，以本文件为准；各文件中列出的“与来源不一致之处”仍然有效，仍待临床审阅。
