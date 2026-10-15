# Claude 第二轮医疗整改审核

审核日期：2026-10-15（Asia/Tokyo）。整改提交：7c457be；审核 HEAD：7ff8dba。审核开始时工作区干净。

结论：大部分整改正确，但仍有以下 3 项需要修正，暂不建议将第二轮整改标为全部通过。本次只审核并记录，没有修改产品代码。

## P1：头伤急诊转诊条件仍被收窄

位置：src/data/redFlags.ts:178–180。

新文字要求“反复呕吐”或“头痛持续并加重”，中英日一致。成年患者撞头后只吐一次，或持续头痛但没有越来越重，仍可能勾选“以上都没有”。NICE NG232 1.2.3 的远程分诊急诊转诊条件包括头伤后任何呕吐及持续头痛，不要求反复或同时加重。这里应区分“去急诊评估”与“必须做 CT”的门槛；儿童呕吐原因需要临床判断，不应由网页自行排除。

建议删除这两个额外门槛，并补充头伤前后的记忆缺失；保留其他已有危险信号。增加对应语义用例，而非仅检查抗凝关键词。

依据：[NICE NG232 1.2.3](https://www.nice.org.uk/guidance/ng232/chapter/recommendations)。

## P1：无头痛的抗凝头伤提示仍依赖选择头部

位置：src/data/regions.ts:18、259；src/data/redFlags.ts 的 GLOBAL_RED_FLAGS；src/flagState.ts 的 visibleFlagsFor。

新条目 headInjuryBloodThinner 本身正确，但只接入 headFront/headBack，没有加入全局信号。复现场景：服用利伐沙班的人跌倒撞头，头部无症状、手腕疼痛，只选择 hand；可见危险信号中没有这条，轻微头伤也不一定符合 majorTrauma。用户因此无法触发本次专门新增的急诊提醒。仅测试“已有 headInjury 的区域必须也有新条目”没有覆盖这个场景。

建议将该条件明确的条目加入全局筛查，或通过独立“是否撞头/抗栓用药”问题触发；不依赖头部疼痛选择。增加 visibleFlagsFor(['hand']) 等非头部场景测试。

依据：同上 NICE NG232。医学要求适用于头伤加相应用药，不要求存在头痛；该问题是医学规则与选择部位逻辑之间的实现缺口。

## P2：新的通用“不要停药”与特定药物警告冲突

位置：src/data/ui.ts:54–56，对照 src/data/regions.ts:455–457。

用药安全新增“不要自行停用医生已开的药”，但跟腱页同时要求氟喹诺酮使用者出现肌腱痛/肿胀时立即停用该药并联系医生。两段都出现在结果页面，通用规则没有指向特定例外，可能让用户继续服药等待回诊。

建议将通用规则限定为“除本页明确列出的严重不良反应处理情形外，不要自行调整处方药”，或在同段明确氟喹诺酮例外，并继续保留立即联系处方医生的要求。

依据：[MHRA 氟喹诺酮安全通知](https://www.gov.uk/drug-safety-update/fluoroquinolone-antibiotics-new-restrictions-and-precautions-for-use-due-to-very-rare-reports-of-disabling-and-potentially-long-lasting-or-irreversible-side-effects)。

## 已确认落实

- 无痛糖尿病足已纳入，补充不负重及急诊情境。
- 踝伤不能负重已提高为当天，骨点影像描述不再泛化。
- 疲劳性骨折不再要求休息痛。
- 两类小腿拉伸均有附着点跟腱痛限制，三语同步。
- 高龄使用 NSAIDs 已改为个体化评估；仅上面的通用停药句仍需限定。
- 舟骨骨折补充初片阴性不能排除、固定及进一步影像。
- 注射研究结论已限定网球肘。
- 跟腱来源已更新 2024 并注明仅中段；确认的是引用修订，不代表全部运动剂量已逐条按新版核准。

## 验证

- npm test -- --run tests/authorityAuditR2.test.ts tests/data.test.ts：2 个文件、26 项测试通过。首次启动因沙箱拒绝 esbuild 读取父目录而失败，获工具批准后重跑通过。
- npm run typecheck：通过。
- 静态核对部位映射、可见危险信号函数、三语文案与结果展示位置；未进行浏览器端交互验证。
- 测试通过验证了当前测试断言，不等于医学筛查完整性通过。
