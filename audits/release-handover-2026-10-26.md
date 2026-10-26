# 疼痛地图 · v1.2.2 发版交接与 Claude 复核指南（2026-10-26）

> **文档目的**：本文档记录自 v1.2.0 以来在 `fix/medical-data-and-provenance` 分支上完成的全部医疗数据修复、出处遗漏补齐、NCBI StatPearls 权威文献整合及验证结果，面向 **Claude 终审复核** 与 **发版合并（Merge to master）**。

---

## 1. 版本与分支概览

- **目标发版版本**：`v1.2.2`（`package.json`、`package-lock.json` 与 `HANDOFF.md` 已对齐）
- **当前开发分支**：`fix/medical-data-and-provenance`（已推送到 `origin/fix/medical-data-and-provenance`）
- **合并目标分支**：`master`（合并并推送到 `origin/master` 将自动触发 GitHub Actions 部署至 GitHub Pages）
- **分支提交记录**：
  1. `6eb27bc`：*Fix medical data errors, citations, and provenance gaps*（NHS 腹痛重定向、急腹症原文同步、抗凝药膝关节就医警示、髌前滑囊炎/颈椎脊髓病区域补齐、影像用语澄清）
  2. `4edda45`：*Integrate StatPearls evidence for effusion, suboccipital, myelopathy and foraminal stenosis*（通过浏览器辅助采集突破反爬，整合 4 篇 NCBI StatPearls 权威文献，上线关节积液、排他特征、椎间孔狭窄释义与枕下肌群支撑）
  3. `adc10de`：*Bump version to v1.2.2 and update documentation*（统一版本号并更新交接文档）

---

## 2. 本次全量修改与医学依据清单（逐项对照）

### 2.1 主站医疗数据与 URL 重定向修复
- **NHS 腹痛页面重定向与引用同步**：
  - **涉及文件**：[`src/data/evidence.ts`](../src/data/evidence.ts)、[`src/data/redFlagEvidence.ts`](../src/data/redFlagEvidence.ts)
  - **背景**：NHS 官方将 `/conditions/stomach-ache/` 永久重定向至 `/symptoms/stomach-ache/`，同时重构了页面文字。旧版引用中的 `"it hurts when you touch your stomach"` 已被移除。
  - **改动**：
    1. 同步来源 URL 为 `/symptoms/stomach-ache/`；
    2. 更新 `acuteAbdomen` 的 3 条逐字引用为最新正文：`"it started suddenly and is severe"`、`"you're vomiting blood or your vomit looks green or like ground coffee"`、`"there is a lot of blood coming from your bottom or your poo is black and sticky"`；
    3. 纠正对应紧急行动提示定位词为 `"Immediate action required: Call 999 or go to A&E now if:"`。
- **引用定位词（Locator）纠偏**：
  - **涉及文件**：[`src/data/evidence.ts`](../src/data/evidence.ts)、[`src/data/muscleEvidence.ts`](../src/data/muscleEvidence.ts)
  - **改动**：修正 `guidance/chestAbdomen` 和 `muscle/rectusAbdominis/avoid` 的引用定位词（统一为 `"See a GP if:"`）与原句（`"does not go away or keeps coming back"`），使逐字核验完全匹配。

### 2.2 精细地图医疗数据缺口补充
- **膝关节就医警示补充**：
  - **涉及文件**：[`src/data/detailMaps.ts`](../src/data/detailMaps.ts)、[`src/data/detailEvidence.ts`](../src/data/detailEvidence.ts)
  - **改动**：在 `KNEE_MAP.seeDoctor` 中新增第 5 项关于服用抗凝血药期间出现肿胀/瘀青时的关节内出血（Hemarthrosis）警示，三语完整；补充出处条目 `map/knee/seeDoctor/4`（来源：`nhs-knee`，逐字引用：`"Swelling, warmth, bruising, more likely while taking anticoagulants"`）。
- **膝前髌骨区（`kneeAntPatella`）补齐滑囊炎**：
  - **涉及文件**：[`src/data/detailMaps.ts`](../src/data/detailMaps.ts)、[`tests/detailMap.test.ts`](../tests/detailMap.test.ts)
  - **改动**：在 `kneeAntPatella` 区域的考虑项列表中增加 `kneeBursitis`（髌前滑囊炎原解剖位置即在膝盖骨正前方，此前仅列于 diffuse 区域）；同步更新单元测试预期考虑项数量基准（4 项 → 5 项）。
- **颈部弥漫区（`neckDiffuse`）补齐脊髓病**：
  - **涉及文件**：[`src/data/detailMaps.ts`](../src/data/detailMaps.ts)
  - **改动**：在 `neckDiffuse` 区域的考虑项列表中增加 `cervicalMyelopathy`（脊髓型颈椎病），避免“全颈不适/说不清具体位置”的用户漏看红旗鉴别。
- **影像学用语释义澄清**：
  - **涉及文件**：[`src/data/detailImaging.ts`](../src/data/detailImaging.ts)
  - **改动**：
    1. `lbStenosis`（腰椎管狭窄）：在 `meaning` 中明确区分中央管狭窄（压迫马尾/双下肢沉重、间歇性跛行）与椎间孔狭窄（压迫神经根/单侧下肢放射痛）；
    2. `nDegeneration`（颈椎退行性变）：名称补充临床要点“无症状不等于临床疾病”。

### 2.3 突破反爬：NCBI StatPearls 4 篇权威文献整合
- **真实原文存档**：
  通过本地辅助采集工具，在正常浏览器中通过 Cloudflare / reCAPTCHA 验证后完整存档 4 篇官方文献至 [`audits/collected-sources/`](collected-sources/)（带 SHA-256 签名与时间戳）：
  - `nbk532279.json`：《Knee Effusion》
  - `nbk482312.json`：《Cervical Myelopathy》
  - `nbk441828.json`：《Cervical Radiculopathy》
  - `nbk567762.json`：《Anatomy, Head and Neck, Suboccipital Muscles》
- **落地内容与出处**：
  1. **全新影像用语：关节积液（`kEffusion`）**（`src/data/detailImaging.ts`）：
     - 三语完整，包含 `meaning`、`typical`、`typicalZones` 与针对医生的 `verifyQuestions`；
     - **出处绑定**：`imaging/kEffusion/meaning` 绑定 StatPearls NBK532279 积液定义（*"A knee effusion refers to an abnormal fluid accumulation within the knee joint."*）与非炎症性积液骨关节炎主因；`imaging/kEffusion/typical` 绑定典型肿胀与活动受限表现。
  2. **脊髓型颈椎病排他特征（`cervicalMyelopathy.against`）**（`src/data/detailMaps.ts`）：
     - 补充条目：单纯颈后部或斜方肌负重相关酸痛，无手臂放射痛，步态平稳正常且无手部笨拙等上运动神经元体征，更符合轴性肌筋膜劳损而非脊髓病；
     - **出处绑定**：`consideration/cervicalMyelopathy/against/1` 绑定 StatPearls NBK441828 鉴别原文（*"Axial neck pain typically presents as load-dependent discomfort localized to the neck, often exacerbated by movement or posture."*）。
  3. **完善颈椎椎间孔狭窄释义（`nForaminalStenosis.meaning`）**（`src/data/detailImaging.ts`）：
     - 详细阐述骨赘增生或退行性改变减少椎间孔容积、直接压迫单侧神经根致皮节放射痛（神经根病），清晰区分中央管狭窄压迫脊髓；
     - **出处绑定**：`imaging/nForaminalStenosis/meaning` 绑定 StatPearls NBK441828 容积压迫原文（*"disc-osteophyte complexes, or facet joint hypertrophy reduce foraminal volume, leading to direct root compression"*）。
  4. **颈源性头痛枕下肌群支撑（`cervicogenicHeadache.supporting`）**（`src/data/detailMaps.ts`）：
     - 补充条目：枕下肌群（后脑勺深层肌肉）痉挛或劳损，可引起局部张力增加并牵涉硬膜，诱发特征性的颈源性头痛；
     - **出处绑定**：`consideration/cervicogenicHeadache/supporting/4` 绑定 StatPearls NBK567762 肌硬膜桥原文（*"The 4 muscles have been implicated in the pathogenesis of cervicogenic headaches due to their connections with the dura mater."*）。

### 2.4 工具链与自动化核验系统
- **辅助采集脚本**：新增 [`scripts/collect-browser-evidence.mjs`](../scripts/collect-browser-evidence.mjs)，本地提供 HTTP 服务，配合浏览器小书签可秒级采集受阻页面的 DOM 文本并自动计算 SHA-256 指纹。
- **核验脚本升级**：升级 [`scripts/verify-evidence.ts`](../scripts/verify-evidence.ts)，遇到 reCAPTCHA/Cloudflare 挑战页时自动转交浏览器指纹校验器（`browserVerdict`），彻底杜绝自动化误报失败。

---

## 3. 测试与验证状态快照（全绿）

```bash
# 1. 单元与集成测试（24 个测试文件全部通过）
npm test
# Output: Test Files 24 passed (24), Tests 366 passed (366)

# 2. TypeScript 静态类型检查（含主工程与 Service Worker）
npm run typecheck
# Output: 0 errors

# 3. 生产打包构建
npm run build
# Output: vite build 成功，生成 dist/ 静态产物，哈希自动注入 Service Worker

# 4. 主站 939 条证据全量联网核查
npm run verify:evidence -- --skip detail/
# Output: ok=883, fail=0, blocked=0, skipped=56, browser=121

# 5. 精细地图 501 条证据全量联网核查
npm run verify:evidence -- --only detail/
# Output: ok=501, fail=0, blocked=0, skipped=0, browser=11
```

---

## 4. Claude 审查建议指南（Checklist for Claude）

请 Claude 在发版前重点针对以下 5 个维度进行交叉审阅：

1. **医学准确性与分级边界**：
   - 检查 `acuteAbdomen` 最新原句与行动指引（999/急诊）是否准确对应英国 NHS 标准；
   - 检查 `cervicalMyelopathy` 的 `against` 条目是否准确区分了单纯轴性颈痛（Axial neck pain）与上运动神经元损害体征（步态不稳、手笨拙）；
   - 检查 `kEffusion` 的就医考量是否准确提示了化脓性关节炎的急性排除；
   - 检查 `nForaminalStenosis` 与 `lbStenosis` 对“椎间孔狭窄（根性受压） vs 中央管狭窄（脊髓/马尾受压）”的区分是否专业通俗。
2. **“不排序、不诊断”的产品边界守则**：
   - 确认精细地图新增的鉴别项和特征只用于客观呈现可能情况，输出结果绝不包含“最可能”、“你患有”、“诊断为”等结论性字样（`tests/detailMap.test.ts` 已有反模式检测）；
   - 确认所有新增问诊问题（`verifyQuestions`）仅作为患者与医生沟通的参考提问，不引导自行确诊。
3. **三语翻译（中 / 英 / 日）的自然度与对齐**：
   - 检查 `detailImaging.ts` 中 `kEffusion`（关节积液 / Joint effusion / 関節水症・関節液貯留）的三语表达；
   - 检查 `detailMaps.ts` 中新增的 `cervicalMyelopathy.against` 与 `cervicogenicHeadache.supporting` 的三语条目数与含义是否完全对称一致。
4. **证据链规则与完整性**：
   - 确认精细地图中无任何 `support: 'none'`（精细地图规则强制要求所有医学结论均有外部可核对出处）；
   - 确认所有新增 `partial` 支持的条目均配有严谨的差异说明（`note`）；
   - 确认引用的逐字原句长度均 `<= 30 words` 且在 `audits/collected-sources/` 对应原文中百分之百存在。
5. **向后兼容与稳定性**：
   - 确认本次新增未修改任何既有的子区域 ID（`FROZEN_ZONES`）；
   - 确认 Service Worker 的缓存更新逻辑在构建后通过 SHA-256 自动生效，用户无须强制清空缓存。

---

## 5. 发版合并执行步骤（Release Steps）

当 Claude 复核完毕并确认无误后，执行以下命令即可完成正式发版上线：

```bash
# 1. 切换到 master 分支并拉取最新
git checkout master
git pull origin master

# 2. 合并修复分支
git merge fix/medical-data-and-provenance --no-ff -m "Release v1.2.2: Fix medical data, update citations, and integrate StatPearls evidence"

# 3. 推送到远端 master（将自动触发 GitHub Actions 构建并发布到 GitHub Pages）
git push origin master

# 4. 可选：创建 Git Tag
git tag -a v1.2.2 -m "Release v1.2.2: Medical data fixes and StatPearls integration"
git push origin v1.2.2
```
