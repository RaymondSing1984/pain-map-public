# 专项原文复核：竖脊肌与多裂肌

结论：`src/data/muscles.ts:426` 的中文“竖脊肌（含多裂肌）”、英文“Erector spinae (including multifidus)”及日文对应包含关系，与本次实际读取的解剖原文不符。**矛盾仅指名称中的包含关系，不代表本条全部临床建议都错误。**

证据来源：健康笔记本中的《ACSM’s Resources for the Personal Trainer》第6版。
source_id：`f5e54589-41db-493c-b5dd-b0577160f7d9`。
检索方式：在全部21批问答结束后，用 CLI `source fulltext` 读取该来源，再直接核对第3章后侧腰部肌群说明与图3.53。

该书将后侧腰部肌群区分为竖脊肌、多裂肌和内在旋转肌，并说明竖脊肌位于多裂肌的外侧与浅层。短摘录：

> the erector spinae, multifidus muscles, and intrinsic rotators

可读导出文件 `trainer.fulltext.txt` 的第2105行含正文，第2108–2110行含图3.53说明。这里是本次导出文本的行号，不是PDF页码，也不是NotebookLM结构化字符偏移。完整书籍导出已加入本目录 `.gitignore`，避免随项目提交。

建议改名为“腰背伸肌群（竖脊肌、多裂肌）”，或将名称写为并列关系，再由维护者统一中英日文案；本轮仅保存审核结果，未改动产品。

另有低优先级文档一致性问题：`src/data/types.ts:19` 注释称候选肌肉按“常见程度”排序，但 `src/data/ui.ts` 的 `musclesNote` 明确告知顺序不代表发生概率。应统一其说明。本轮不要求已否认概率含义的UI提供概率预测证据；区域“排序未核实”只表示尚未验证覆盖与排序依据，不意味着现有UI宣称了诊断概率。
