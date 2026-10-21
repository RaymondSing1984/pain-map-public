# 练习逐条出处（2026-10-20）

> **2026-10-21 更新**：项目已删除全部 NotebookLM 书籍来源，本文中涉及 Magee、ACSM 书籍出处的统计和说明是删除前的记录，现状见 [book-removal.md](book-removal.md)。

范围：肌肉卡片关联的全部 48 个练习，加上补充库的 7 个膝/腰练习（原来只有页面级链接，已改为逐句出处），共 55 个。每个练习分三部分标注：**动作本身**（步骤）、**剂量**、**注意事项**。练习条目里，最后一步、剂量、注意事项后各有编号角标，卡片末尾是可展开的“逐条出处”清单。**本次没有修改任何练习的医疗文案或剂量**，差异写在每条 note 和下文中，供临床专业人员审阅。

数据：[src/data/exerciseEvidence.ts](../../src/data/exerciseEvidence.ts)（来源登记在 [evidence.ts](../../src/data/evidence.ts) 的 `SOURCES`）；界面：[Results.tsx](../../src/components/Results.tsx) 的 `ExerciseItem`（练习总览与“我的康复”共用）。补充库原有的 `sources` 字段已删除，由逐句出处取代。

## 统计

316 条出处：

| 支持程度 | 网页 | ACSM 书籍 | 合计 |
|---|---:|---:|---:|
| 原文直接支持 | 123 | 27 | 150 |
| 部分支持（note 写明差异） | 88 | 30 | 118 |
| 只定位到指南（JOSPT 肘、PEACE & LOVE，有机器人验证） | 2 | — | 2 |
| 未找到出处 / 本项目约定（note 写明） | — | — | 46 |

按部分：动作 141 条（只有 `bicepsStretch`、`ballRelease` 没有任何可核对的动作出处）；剂量 117 条，其中 27 个练习的剂量完全是本项目约定（标 none，并在 note 里写出参考页面给的数字）；注意事项 58 条。

新增 31 个网页来源和 1 本书，均可全球直接打开：

- **NHS inform（苏格兰）** 8 页：颈、背、肩、网球肘、高尔夫球肘、髋、膝、踝的练习页。
- **NHS** 8 页：Flexibility / Strength / Balance exercises、How to stretch after exercising、Walking for health、成人活动指南、颞下颌关节紊乱、膝关节置换的替代方案。
- **AAOS OrthoInfo** 6 页：肩袖与肩、膝、髋、足踝、脊柱的 conditioning program，以及 Achilles Tendinitis。
- **剑桥大学医院 NHS 基金会（Addenbrooke's 理疗科）讲义** 9 页：颈、胸椎、腰背活动、肩力量、髋拉伸、髋力量、髌股痛、踝扭伤、早期膝训练（视频文字稿）。
- **书籍**：American College of Sports Medicine; Hargens TA 等编. *ACSM's Resources for the Personal Trainer*, 6th ed. Wolters Kluwer, 2022. ISBN 978-1-9751-5320-5。定位到 第 16 章 › 节 › 图注或段落，附段首原句，不写页码。

复用已有来源：NHS 颈痛、腰痛、扭伤、腘绳肌损伤、膝痛、足底筋膜炎、颞动脉炎、化脓性关节炎、DVT、紧张型头痛、网球肘；NICE NG226；AAOS 足底筋膜炎；Alfredson 1998、Hölmich 1999、LEAP 2018（PubMed 摘要）；JOSPT 肘 2022、PEACE & LOVE（只到指南级）。

## 核对方法与结果

```bash
EVIDENCE_BOOK_TEXT="acsm-trainer-6=audits/2026-10-19-round2/trainer.fulltext.txt;magee-opa-7=<Magee 全文路径>" npm run verify:evidence
```

结果见 [verification.json](verification.json)，全站共 593 条：成功 528，**失败 0**，跳过 65。其中练习 316 条：211 条网页摘录、57 条 ACSM 书籍摘录全部逐字匹配；跳过 48 条（46 条 none、2 条有机器人验证的页面）。不设 `EVIDENCE_BOOK_TEXT` 时书籍条目记为 skipped。ACSM 电子文本已在仓库中但被 gitignore（`audits/2026-10-19-round2/trainer.fulltext.txt`）。

浏览器实测（内置浏览器）：

- AAOS、CUH（含视频文字稿）、NHS 页面的被引句子都是可见文本，文本片段链接可以直接定位。
- **NHS inform 的逐个练习步骤默认隐藏**：每个视频的文字说明放在 `display:none` 的播放列表条目里，选中对应视频后才显示，所以文本片段链接只能打开页面，无法高亮。这些出处的“位置”已写明“播放列表第 N 个视频，选中后显示文字步骤”。NHS inform 页面上的疼痛分级、次数说明等通用段落是可见的，可以直接高亮。

## 需要临床审阅的差异（未改文案）

| 练习 | 本项目表述 | 来源 |
|---|---|---|
| 通用拉伸剂量（22 个拉伸） | 每天 1–2 轮 | NHS inform：每天 2–3 次；ACSM：每天一次即可，一天多次未见额外益处 |
| upperTrapStretch | 保持 20–30 秒 | NHS 老年人颈部拉伸只保持 **5 秒**、每侧 3 次 |
| crossBody | 用手握住肘部拉 | AAOS：握**上臂**，并提示**不要压肘**；ACSM 图 16.4 则是握肘 |
| tricepsStretch | 把肘“向后推” | ACSM 图 16.6：把肘拉向**对侧** |
| scaleneStretch | 头向对侧侧屈，再稍转向上方 | CUH 另用手按住锁骨内端；其左右写法难以对应 |
| levatorStretch | “鼻子看腋下”、转 45 度 | CUH 无此提示语和角度 |
| doorwayStretch | 双前臂贴门框、屈肘 90 度；肘略高拉胸小肌 | ACSM 图 16.5B 为手臂伸直；胸小肌说法未找到出处 |
| chinTuck | 仰卧抬头 1–2 厘米的进阶 | 公开患者页面未找到 |
| wristExtensionStrength | 15 次 × 3 组，持续 6–12 周；第一阶段等长 30–45 秒 | NHS inform：最多 **2 组 × 15 次**；等长阶段未找到出处 |
| 力量练习疼痛上限 | ≤3/10，次日不加重 | NHS inform：练习时 **0–5/10** 可接受，次日早晨不加重；AAOS：练习时**不应有痛** |
| pelvicTilt | 保持 5 秒，同时收紧小腹 | NHS inform 保持 **2 秒**；CUH 把收腹作为单独练习 |
| abdominalBrace | 不要强压腰背，保持 5 秒 | AAOS：**把腰贴平地面**，保持 15 秒 |
| birdDog | 保持 5 秒 | AAOS 保持 15 秒 |
| clamshell | 屈髋屈膝约 45 度 | AAOS 蚌式屈膝约 **90 度**（45 度是其反向蚌式） |
| sideLegRaise | 抬 20–30 厘米、保持 2 秒 | AAOS 抬约 45 度、保持 5 秒 |
| calfStretchStraight / Bent | 脚尖朝前 | AAOS：脚尖**略内扣** |
| calf 拉伸注意 | 跟腱止点痛者先请专业人员调整拉伸 | AAOS 把“拉小腿时跟痛”列为症状，但治疗中仍保留小腿拉伸 |
| hamstringStretch | 毛巾绕脚底 | AAOS 毛巾绕**大腿后侧** |
| plantarStretch | 10 秒 × 10 次，每天 3 次 | AAOS：10 秒 × **20 次**/脚，晨起下地前做 |
| heat | 冷敷“最多 10–15 分钟”，不加快愈合 | NHS 各页冷敷时间不一（5–20 分钟）；“不加快愈合”只能定位到 PEACE & LOVE 整篇 |
| jawRelax | 尤其 50 岁以上，太阳穴压痛先就医 | NHS 颞下颌页把头侧/头皮压痛列为急诊信号；年龄强调为本项目 |
| 补充库 strengthDose | 先 5 次 1 组、隔天 | CUH 早期为 6–12 次、每天 3–4 次；本项目更保守 |
| singleLegBalance | 闭眼/不稳平面需专业评估与监护 | CUH 踝扭伤康复直接进阶到闭眼 |

## 仍无出处的内容

- **bicepsStretch**（扶墙转体二头肌拉伸）与 **ballRelease**（网球按压的做法和压力分级）：可直接打开的患者页面与 ACSM 私教教材都没有对应原文；suboccipitalRelease 只有 NHS“按摩有助放松”的一般说法。
- 大部分注意事项里的具体人群排除（烫伤风险人群、腰椎间盘、坐骨神经刺激、疝气、腹股沟急性拉伤等）未找到原文，标 none。
- 27 个练习的次数/组数/频率完全是本项目约定。

## 未覆盖 / 限制

- 只处理肌肉卡片关联的 48 个练习和补充库 7 个；没有新增或删除练习。
- JOSPT 指南与 PEACE & LOVE 页面有机器人验证，只能定位到整篇。
- CUH 讲义多数把保持秒数、次数留空给理疗师填写，因此只支持动作，不支持剂量。
- 未经执业医师审阅；标注出处不等于医学批准。
