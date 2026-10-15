# Codex 医疗数据修改：请 Claude 独立审核

交接日期：2026-10-16（Asia/Tokyo）。由用户自行操作 Claude；Codex 未启动或代为发送 Claude 审核。

## 范围与状态

基线 HEAD：7ff8dba。本次修改保留在工作区，未提交或发布。针对上一份 `claude-r2-fix-review.md` 的 3 项问题，不表示已完成全站临床验证。

1. `src/data/redFlags.ts`：头伤警示改为呕吐即使一次、持续头痛无需加重，补充受伤前后失忆；明确去急诊评估而非一律 CT，儿童呕吐原因由医生判断。中英日同步。
2. `GLOBAL_RED_FLAGS`：加入 headInjury 与 headInjuryBloodThinner。选择手腕、髋等其他疼痛部位，甚至没有选择部位时，均可见全局头伤提示；原区域关联保留，现有去重函数避免在区域列表重复显示。
3. `src/data/ui.ts`：保留不要随意停处方药的原则，同时直接写明氟喹诺酮出现肌腱疼痛/肿胀时停止该药、立即联系处方医生、休息避免运动的例外。中英日同步。
4. `tests/authorityAuditR2.test.ts`：增加全区域可见性、全局与区域去重、头伤文案门槛及停药例外回归检查。
5. 同步 `content-export.md` 与根目录 `HANDOFF.md`。

## 医学依据

- [NICE NG232，1.2.3 / 1.5.13](https://www.nice.org.uk/guidance/ng232/chapter/recommendations)：远程分诊的急诊评估条件与 CT 影像决策应区分；头伤后持续头痛、呕吐、失忆及相关抗栓用药均需关注。
- [MHRA 氟喹诺酮安全通知](https://www.gov.uk/drug-safety-update/fluoroquinolone-antibiotics-new-restrictions-and-precautions-for-use-due-to-very-rare-reports-of-disabling-and-potentially-long-lasting-or-irreversible-side-effects)：严重不良反应征象，包括肌腱痛/炎症，要求停药并立即联系医生。

## 已完成验证

- `npm test`：10 个文件，136 项测试全部通过。
- `npm run build`：类型检查与 Vite 生产构建通过。
- `npm run export:content`：已重新生成三语医疗审核文本。
- 未进行真机/浏览器人工交互复核；文本断言不能证明医学内容全面正确。

## 请审核

请独立检查当前工作区相对 7ff8dba 的修改，先读 `claude-r2-fix-review.md`，再看数据、筛查可见性逻辑、测试和导出。以 NICE/MHRA 原文为依据，不仅核对关键词。

重点场景：服用抗凝药者跌倒撞头但头不痛、只选择手腕或髋部；头伤后单次呕吐或持续但未加重的头痛；用药安全段与跟腱页面同时出现时，停药指示是否一致；三语是否存在不同门槛；全局条目在自查及结果中是否正确去重。

请输出真实存在的阻断问题、文件位置、触发场景和依据；若未发现阻断问题，请明确审核范围与剩余限制。此轮以审核为主，由 Codex 继续负责数据修改。
