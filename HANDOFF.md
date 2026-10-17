# 疼痛地图（Pain Map）交接文档

> 医疗数据与来源可访问性交接（2026-10-17）：全面核查全站医疗数据，并在数据与交互层面为 8 大身体部位指南共识及用药安全模块配置官方权威原文链接（JOSPT, NICE, AAOS, BMJ, Lancet, AHA, WHO, FDA, MHRA, NHS inform）。新增 `SourceItem` 链接组件支持网页端一键点击直接打开原文，更新 `export:content` 导出可点击 Markdown 链接。新增 `tests/sourcesAudit.test.ts`。Claude 复核时经 Crossref/PubMed 逐条核对，修正 10 条错误链接（含 2 条指向其他 JOSPT 指南、4 个错误 PMID），159 项测试及生产构建通过。入口：[Claude 复核回执](docs/audits/medical-review/claude-sources-review-2026-10-17.md)、[交接任务书](docs/audits/medical-review/CLAUDE_TASK_MEDICAL_SOURCES_2026-10-17.md)。

> 版本 v0.3（已完成 2 轮医学审核）· 2026-10-15 · 面向接手开发者 / 内容维护者 / 医学审核者

> 技术审查补充（2026-10-15）：Codex 第 2 轮技术审查的 5 项问题已修复（回执原在 `CLAUDE_FIX_HANDOFF.md`，该文件已由 Codex 并入第 3 轮报告后删除，原文见 git 提交 `5246f0b`）；第 3 轮发现的 R3-01（离线提示误报、缓存丢失不能自愈）已修复，回执见 [docs/audits/AUDIT_ROUND3.md](docs/audits/AUDIT_ROUND3.md)。 第 4 轮的 R4-01（200 维护页被当作首页）、R4-02（查询期间 Worker 切换导致过期提示）已修复，回执见 [docs/audits/AUDIT_ROUND4.md](docs/audits/AUDIT_ROUND4.md)。 Codex 的使用逻辑审核（U-01~U-06）与医疗内容权威来源核查（12 项）已处理，回执分别见 [docs/audits/AUDIT_USAGE_LOGIC.md](docs/audits/AUDIT_USAGE_LOGIC.md) 与 [authority-audit](docs/audits/medical-review/authority-audit-2026-10-15.md)。

> 使用逻辑复审（2026-10-15，最新基线 `5e3c311`）：R5-01（练习总览直达路径绕过肌肉相关避免事项）修复通过代码与组件渲染复审；结合上一轮结论，U-01～U-06 在代码与自动检查范围内均已处理。124 项测试及生产构建通过。详见 [docs/audits/AUDIT_ROUND5.md](docs/audits/AUDIT_ROUND5.md) 文末 Codex 回执，原问题及实施记录见 [docs/audits/AUDIT_USAGE_LOGIC.md](docs/audits/AUDIT_USAGE_LOGIC.md)。未独立验收浏览器、真机或真人使用体验，也未重新核查医学来源。

## 1. 项目是什么

一个纯前端、可在手机上使用的网页：用户在 2D 人体肌肉图上点大概的疼痛位置（最多 3 处，第一个为“主要部位”，可改）→ 回答关于主要部位的 3 个可跳过问题 + 年龄 → 完成危险信号自查（勾选急救项时立即显示急救行动提示）→ 看到：

1. 说明：回答只用于危险提醒、就医提示和 AI 提示词；下面的资料按部位列出，没有个体化筛选（**产品定位：健康科普资料库，不是个人康复方案**）；
2. 练习前必读（停止条件、通用参考剂量、禁忌人群）；
3. 每个部位可能涉及的肌肉（区分“局部”与“牵涉痛”，顺序不代表发生概率），附肌肉位置小图；每块肌肉的疼痛特点、常见诱因、简单自查、避免、日常建议、相关练习名称；
4. “也可能不是肌肉”的提示（关节、神经、内脏等；胸腹部放在肌肉之前）；
5. 练习总览：所选部位相关练习按动作去重，每个动作只出现一次（文字步骤 + 简笔画 + 剂量 + 注意事项），并注明与哪些部位、肌肉相关；
6. 按身体部位分组的指南共识（附出处）、用药安全；
7. 一段根据用户选择自动生成的 AI 提示词（区分主要部位与其他部位）+ 推荐模型列表。

界面和全部医疗内容支持 **中文 / English / 日本語**。

### 已确认的需求（来自产品方）

| 项目 | 决定 |
|---|---|
| 目标用户 | 无医学背景、缺乏可靠医生资源、需要借助互联网辅助康复的患者，自用 |
| 输入 | 点击大致位置，输入不能太细 |
| 危险信号 | 必须给出（已做成必答的自查清单 + 结果页醒目警报） |
| 康复方法 | 文字 + 配图，以公认方案（临床指南）为准 |
| 终端 | Web，适配手机 |
| 语言 | 中、英、日 |
| AI | 暂不接入；生成提示词 + 推荐模型，由患者自行复制粘贴 |
| 医疗内容 | 编写后由多个模型交叉审核（见第 6 节） |

## 2. 运行与部署

```bash
npm install
npm run dev        # 开发：http://localhost:5173
npm test           # 数据完整性测试（三语齐全、引用不悬空等）
npm run build      # 类型检查 + 构建到 dist/
npm run export:content   # 导出全部医疗内容到 docs/audits/medical-review/content-export.md（可选工具，便于人工通读）
```

- 需要 Node 18+（开发时用的是 Node 24）。
- 构建产物是纯静态文件（`dist/`），`vite.config.ts` 中 `base: './'`，可直接放到 GitHub Pages、Cloudflare Pages、Netlify、对象存储（OSS/COS/S3）等任意静态托管。**无后端、无数据库、不收集任何用户数据。**
- 中国大陆部署需注意：如使用境内服务器/域名需 ICP 备案；页面不依赖任何境外 CDN 或字体（全部本地打包），境内可正常访问。
- **GitHub Pages**：已提供 `.github/workflows/deploy.yml`，推送到 `main` 后自动测试、构建、发布（首次需在仓库 Settings → Pages 把 Source 设为 GitHub Actions）。
- **离线**：Service Worker 由 `src/sw/sw.ts`（入口）与 `src/sw/logic.ts`（可测试的核心逻辑）组成，构建时由 `vite.config.ts` 中的 `pain-map-sw` 插件生成 `dist/sw.js`：
  - **预缓存清单**在构建时自动生成（本次构建的全部 JS/CSS/HTML + `public/` 文件），并记录**每个文件内容的 SHA-256**；版本号是全部摘要的哈希。首次在线访问即完整缓存，无需第二次刷新。
  - **内容校验**：安装、补齐、运行时缓存清单内文件时，下载内容必须与构建时摘要一致才会保存。HTTP 200 的维护页、空页面、服务器已发布的新版本文件、被代理改写的文件都会被拒绝。安装时全部文件校验通过才写入，任何一个失败则安装失败、下次访问重试。⚠️ 托管服务若会改写文件内容（例如自动压缩 HTML、注入脚本），校验将始终失败、离线功能不可用——需关闭这类改写（GitHub Pages、对象存储默认不会改写）。
  - **自我修复**：预缓存在安装后可能被浏览器或用户清除，而 Worker 注册仍在、不会重新安装。每次在线导航以及页面查询状态时，Worker 检查清单中每个文件“存在且摘要一致”，不符合的从网络重新下载并校验；校验不通过则保持不完整、下次再试（服务器恢复正常后即可成功）。
  - **“已保存离线版本”提示的保证范围**：页面（`src/useOfflineReady.ts` → `src/offlineMonitor.ts`）向当前激活的 Worker 发消息查询，只有 ①没有正在安装或等待中的新版本、②Worker 报告本版本文件全部存在且摘要一致（报告前会先尝试补齐）、③当前页面的 JS/CSS 属于该版本、④回复到达时该 Worker 仍是当前激活版本且查询期间没有发生更新或 Worker 更换，全部满足才显示。发生 `updatefound` / `controllerchange` 时立即隐藏并作废进行中的查询；查询期间收到的重查请求会在当前查询结束后执行。不满足时按 3s/10s/30s/60s/5min 重试，联网、页面重新可见时也会重新检查。它反映的是“查询那一刻”的状态；之后浏览器若再清除存储，提示会在下次检查时消失。
  - **缓存命名**：`painmap|<部署 scope>|<版本>`，升级时只清理本实例旧版本，不影响同域其他应用或其他路径实例（早期测试用的 `painmap-v1` 因无法确认归属不做删除）。
  - **页面请求**：网络优先，不写缓存；HTTP 错误或断网时回退到与资源同版本的预缓存页面；都没有时返回三语离线提示页。
  - 发布新版本无需任何手工改动。开发环境不注册 Service Worker。
  - 验收工具：`npm run build` 后运行 `node scripts/serve-subpath.mjs 5190`，把 `dist/` 同时挂载到 `/pain-map/` 和 `/other/`（响应 no-store；访问 `/__mode/500`、`/__mode/404` 模拟错误，`/__mode/ok` 恢复）。
- `public/manifest.webmanifest` 支持“添加到主屏幕”。
- 本地验证生产构建：`npm run build && npm run preview`。
- 开发辅助页：`/gallery.html` 一次性展示所有简笔画和正/背面人体图，用于检查姿势绘制（不会打包进生产构建）。

## 3. 技术选型与“基于现有开源项目二次开发”

| 部分 | 方案 | 说明 |
|---|---|---|
| 人体图 | 改编自 [body-highlighter](https://github.com/lahaxearnaud/body-highlighter) / [react-body-highlighter](https://github.com/giavinh79/react-body-highlighter)（MIT） | 只复用其 SVG 多边形坐标；渲染与交互自写（原库不支持多选、侧别、键盘操作、就近吸附）。改动：按疼痛定位重新分组为 29 个体表区域；新增手、足背、足跟多边形；扩大 viewBox 修复原背面图比目鱼肌被裁切。许可证见 `THIRD_PARTY_NOTICES.md` |
| 前端 | React 18 + TypeScript + Vite 5 | 无路由、无状态库、无 UI 库，依赖极少 |
| 多语言 | 自写极简 i18n（`src/i18n.tsx`） | 内容以 `{zh, en, ja}` 对象存放在数据文件中，便于逐条三语对照审核 |
| 配图 | 自绘参数化简笔画（`src/components/pictograms.ts`） | 未采用外部运动图片库：`free-exercise-db` 图片来源与授权不明；wger 为 CC BY-SA 需逐图署名。自绘可控、无版权风险、支持深色模式 |
| 3D | 本期未做 | 评估结论：3D 用于“点选输入”在手机上误触多、性能差、普通用户分不清深浅层肌肉；如后续需要“结果页 3D 展示”，可接入 [Human Atlas](https://github.com/ashemag/human-atlas)（MIT 代码 + BodyParts3D CC BY 4.0 数据，约 33MB） |

## 4. 目录结构

```
src/
  App.tsx                 主流程：免责声明 → 选部位（第一个为主要部位）→ 关于主要部位的问题 → 危险信号自查（勾选急救项立即显示行动提示）→ 结果
  answerState.ts          主要部位与症状回答归属（换主要部位时清空症状、保留年龄）
  exerciseOverview.ts     练习按 id 去重的总览（保留部位与肌肉对应关系）
  flagState.ts            危险信号作答状态机（未作答 / 以上都没有 / 有勾选 / 需重新确认），纯函数
  sw/                     Service Worker（sw.ts 入口 + logic.ts 核心逻辑）
  offlineStatus.ts        离线提示的判断规则（纯函数）
  useOfflineReady.ts      离线提示 hook（浏览器环境适配）
  offlineMonitor.ts       离线提示监控器：查询失效、重查排队、过期回复丢弃（可测试）
  i18n.tsx                语言检测/切换（localStorage 记忆），设置 <html lang> 以显示正确的中/日字形
  model/bodyModel.ts      人体多边形（区域 id ↔ 坐标）、左右侧判断
  components/
    BodyMap.tsx           人体图（交互模式 / 高亮展示模式），点空白处吸附最近区域
    Results.tsx           肌肉卡片、练习条目
    Pictogram.tsx         简笔画渲染器
    pictograms.ts         46 个练习姿势的关节坐标
    PromptPanel.tsx       AI 提示词与复制按钮
  data/                   ★ 全部医疗内容都在这里
    types.ts              数据类型
    regions.ts            29 个体表区域 → 候选肌肉 / 区域危险信号 / 非肌肉原因
    muscles.ts            34 块肌肉（组）
    exercises.ts          48 个练习
    redFlags.ts           57 条危险信号（16 条全局 + 41 条区域特有），三级：立即急救 / 当天就医 / 尽快就医
    guidance.ts           8 组指南共识 + 出处
    ui.ts                 界面文字、免责声明、分诊提示、练习须知
    prompt.ts             AI 提示词模板、推荐模型列表
  dev/gallery.tsx         开发用图集
tests/data.test.ts        数据完整性测试（三语校验见 tests/i18nCheck.ts，含负例测试）
tests/flagState.test.ts   危险信号状态转换回归测试
tests/swLogic.test.ts     离线缓存逻辑测试（真实 Response）
tests/offlineRepair.test.ts  预缓存摘要校验、完整性、自我修复与离线提示判断
tests/offlineMonitor.test.ts 离线提示事件顺序 / 竞态测试
tests/usageLogic.test.ts  使用逻辑回归（主要部位、症状归属、练习去重、说明文字）
tests/authorityAudit.test.ts 权威来源核查后的分级与关键措辞回归
scripts/review-round4-repro.mjs R4-01/R4-02 回归检查（node scripts/review-round4-repro.mjs）
scripts/review-round3-repro.ts  R3-01 回归检查（node node_modules/vite-node/vite-node.mjs scripts/review-round3-repro.ts）
docs/audits/medical-review/      多模型医学审核报告（见第 6 节）
```

## 5. 内容数据模型与维护方法

- **区域（Region）**：`id` 必须与 `bodyModel.ts` 中多边形的 `region` 一致；`muscles` 按常见程度排序，`kind: 'local' | 'referred'`；`redFlags` 引用 `redFlags.ts` 的 id；`group` 决定显示哪组指南共识；`notMuscle` 提示非肌肉原因。
- **肌肉（Muscle）**：`showOn` 决定肌肉位置小图高亮哪些区域；`exercises` 引用练习 id。
- **练习（Exercise）**：`pose` 引用简笔画 id（可多个练习共用一个姿势，如 `wristCurl`）。没有 `pose` 时不显示配图（例如“热敷”）。
- **危险信号（RedFlag）**：`level` 为 `'emergency'`（立即急救）、`'sameDay'`（当天就医）或 `'urgent'`（尽快就医）。勾选任一 emergency 项后，结果页只显示急救警示，其余内容折叠。区域信号按紧急程度排序。更改部位后，若出现新信号或已勾选的信号因部位移除而消失，作答状态变为“需重新确认”，用户必须点“确认以上勾选”或“以上都没有”后才能查看结果；程序不会替用户把“有危险信号”改成“以上都没有”。部位变化也会收回“仍想查看一般信息”的展开许可。`GLOBAL_RED_FLAGS` 中的条目对所有部位显示。
- **三语规则**：每个 `L` 对象必须有 zh/en/ja；每个 `LList` 三种语言条目数必须相同。`npm test` 会检查这些规则以及所有 id 引用是否存在。

### 新增一块肌肉的步骤
1. 在 `muscles.ts` 添加条目（三语）；
2. 在相关 `regions.ts` 区域的 `muscles` 中引用；
3. 如需新练习，在 `exercises.ts` 添加，并在 `pictograms.ts` 添加姿势（用 `/gallery.html` 检查）；
4. `npm test` 通过后，**必须重新走一遍医学审核**（第 6 节流程）。

### 新增一个体表区域
在 `bodyModel.ts` 添加多边形（viewBox `-4 -2 108 232`，正面图画面左侧 = 用户右侧），再在 `regions.ts` 添加同 id 区域。

## 6. 医学内容审核

### 内容编写原则
- 定位为 **健康科普**，不做诊断；肌肉一律写“可能相关”。
- 牵涉痛图谱参考 Travell & Simons 肌筋膜疼痛体系，界面明确提示其“来自临床经验、科学证据有限”。
- 处理方法以临床指南为准（NICE、JOSPT CPG、WHO、ACP、AHA/ACC 等，见 `guidance.ts` 的 `sources`）。
- 对胸痛、腹痛、侧腹痛、腹股沟痛、小腿肿痛等“高风险部位”，先强调排除内脏 / 血管问题。
- 药物只给原则性提示（咨询药师、常见禁忌），不给剂量。

### 审核流程（本次执行情况见下方“审核记录”）
1. 由 Claude Opus 5.5 编写全部医疗内容；
2. **项目内审核只使用 Claude Opus**（产品方决定，2026-10-15 起）：按固定审核标准（安全 → 指南准确性 → 区域-肌肉映射 → 三语翻译 → 可读性）独立审核，报告存放在 `docs/audits/medical-review/`；
3. **当前医疗内容（v0.3）为定稿版本**：产品方决定暂不进行其他模型审核，以 Claude 编写并经 Opus 两轮审核的内容为准（2026-10-15）。如将来需要外部审核，可使用 `npm run export:content` 与 [EXTERNAL_REVIEW.md](docs/audits/medical-review/EXTERNAL_REVIEW.md)；
4. 汇总各报告，按“安全优先”原则修改，修改记录写入 `docs/audits/medical-review/SUMMARY.md`；`npm test` 通过后提交。

### 审核记录

| 轮次 | 审核模型 | 结果 |
|---|---|---|
| v0.1 → v0.2 | Claude Opus 5.5 / Sonnet 5.5 / Haiku 5.5（独立审核，同一提示） | 共发现严重 16、中等 38、轻微 42 项（含重复）；全部“严重”项已修复。逐条处理记录见 [SUMMARY.md](docs/audits/medical-review/SUMMARY.md) |
| — | Claude Fable 5.1 | 因账户无该模型用量额度未能完成，以 Haiku 替代 |
| v0.2 → v0.3 | Claude Opus 5.5（第 2 轮，核对 v0.2 改动） | 严重 2、中等 11、轻微 11，全部采纳。见 [review-opus-r2.md](docs/audits/medical-review/review-opus-r2.md) 与 SUMMARY.md 第四节 |

**重要**：以上审核者同属 Claude 模型家族、无法联网核对文献，独立性有限——这正是需要产品方用其他厂商模型交叉审核、并请真人医生审核的原因。SUMMARY.md 第三节列出了需要人工核实的事项。

第 1 轮使用了 Opus / Sonnet / Haiku 三个 Claude 模型；从第 2 轮起项目内只使用 Opus。

### 修改医疗内容后的再审流程
1. 修改 `src/data/` 后运行 `npm test`；
2. 让 Claude Opus 按同一审核标准独立审核**改动部分**；
3. （可选）`npm run export:content` 导出全文供人工通读；
4. 在 SUMMARY.md 末尾追加一轮记录（采纳/不采纳及理由）。

## 7. 已知限制与后续建议（按优先级）

1. **专业审核（可选）**：当前内容由模型编写和审核，未经执业医师审阅。产品方已决定以现有内容为准；如条件允许，日后请康复科医生 / 物理治疗师及日语母语医疗从业者通读 `src/data/` 会进一步降低风险。
2. **合规**：页面定位为健康科普并有免责声明。若将来加入“根据症状给出诊断结论”或站内直接调用 AI 给建议，在中国可能被认定为医疗器械软件（需 NMPA 注册），在日本可能涉及《医薬品医療機器等法》（プログラム医療機器）——届时需法务评估。
3. **配图**：简笔画是示意性质。如有预算，建议委托插画师按 `pictograms.ts` 的姿势清单绘制统一风格的正式插图（替换 `Pictogram` 组件即可，数据结构不变）。
4. **人体图精度**：沿用开源多边形，区域较粗（符合“输入不能太细”的需求）。头面部、手、足没有再细分；侧面图（髋外侧、肩外侧）没有单独视图。
5. **AI 推荐模型**：`prompt.ts` 的 `MODELS` 只写服务名与网址，不写版本号。各服务在不同地区的可用性会变化，建议每季度检查一次。
6. **无数据统计**：目前不收集任何数据。如需了解哪些部位最常被点击，可接入隐私友好的统计（如自托管 Plausible / Umami），注意不要记录危险信号勾选等健康信息，或事先取得同意。
7. **可访问性**：人体图多边形支持键盘（Tab + Enter）与读屏标签；未做完整的 WCAG 审计。
8. **离线图标**：manifest 目前只提供 SVG 图标，部分旧版 Android / iOS 的“添加到主屏幕”可能显示默认图标；如需要可补 192×192、512×512 PNG。

## 8. 联系与交接清单

- [ ] 阅读本文档与 `docs/audits/medical-review/SUMMARY.md`
- [ ] `npm install && npm test && npm run build` 通过
- [ ] 在手机上实际走一遍：选部位 → 自查 → 结果 → 复制提示词
- [ ] 确认部署目标（境内需备案）
- [ ] （可选）安排真人医学审核（第 7 节第 1 条）
