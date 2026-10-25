# 疼痛地图（Pain Map）交接文档

> 版本 v1.2.2（v1.0 为首个正式版；v1.2.0 新增颈 / 腰 / 膝精细地图；v1.2.1 修复医疗数据错误与出处遗漏）· 面向接手开发者 / 内容维护者。项目背景与使用说明见 [README.md](README.md)。
>
> 验收状态：产品方于 2026-10-21 确认真机验收已完成。医学内容仍未经执业医师审阅（见第 6、7 节）。

## 1. 项目是什么

**当前状态（2026-10-25，v1.2.2）**：医疗数据与出处修复分支 `fix/medical-data-and-provenance`。借助用户浏览器辅助验证突破 NCBI StatPearls 机器人验证拦截，完整补齐此前受阻的权威文献与医疗内容缺口：① 新增膝关节影像报告用语 `kEffusion`（关节积液），由 StatPearls《Knee Effusion》(NBK532279) 支撑定义、常见原因（非炎症性积液以骨关节炎为主）与就医考量；② 完善颈椎弥漫区与脊髓型颈椎病（`cervicalMyelopathy`）排他特征（`against`），由 StatPearls《Cervical Radiculopathy》(NBK441828) 明确指出单纯局部轴性颈痛无放射痛且无上运动神经元体征（步态平稳、手指灵巧）符合肌筋膜劳损而非脊髓病；③ 完善颈椎椎间孔狭窄（`nForaminalStenosis`）释义（`meaning`），由 StatPearls NBK441828 支撑骨赘导致孔容积缩小、神经根受压及皮节放射痛表现，清晰区分中央椎管与椎间孔狭窄；④ 完善颈源性头痛（`cervicogenicHeadache`）枕下肌群解剖与硬膜张力病理机制支撑，由 StatPearls《Suboccipital Muscles》(NBK567762) 支撑。全站证据联网核验：主站 939 条（883 通过、0 失败、0 受阻、56 跳过，121 条浏览器补核）；精细地图 501 条全部通过（501 通过、0 失败、0 受阻、11 条浏览器补核）。366 项测试全部通过，TypeScript 0 错误，生产构建打包通过。

**当前状态（2026-10-25，v1.2.1）**：医疗数据与出处修复分支 `fix/medical-data-and-provenance`。修复 5 项医疗数据错误 / 遗漏：① NHS 腹痛页面 URL 从 `/conditions/stomach-ache/` 重定向至 `/symptoms/stomach-ache/`，同步更新来源记录并修正 3 处 `acuteAbdomen` 原文引用使其与最新页面一致；② 膝关节"就医提示"新增抗凝血药相关积血警示（来源 `nhs-knee`，含精细地图出处条目）；③ 膝前区（`kneeAntPatella`）鉴别考虑新增髌前滑囊炎（`kneeBursitis`）；④ 颈部弥漫区（`neckDiffuse`）鉴别考虑新增颈椎脊髓病（`cervicalMyelopathy`）；⑤ 影像用语 `lbStenosis` 补充中央型与椎间孔型狭窄的鉴别要点，`nDegeneration` 名称加入"无症状不等于临床疾病"提示。另修正 `guidance/chestAbdomen` 和 `muscle/rectusAbdominis/avoid` 的引用定位词错误。联网核对：主站 939 条（0 失败、0 受阻、56 跳过，121 条浏览器补核）；精细地图 495 条全部通过。366 项测试通过，TypeScript 0 错误。新增工具 `scripts/collect-browser-evidence.mjs`（用于未来手动补核 403 页面）。

**当前状态（2026-10-23）**：29 个部位、34 块肌肉、59 条危险信号（全身通用 18 条，部位特有 41 条；立即急救 30、当天就医 18、尽快就医 11）、49 个活跃练习和 7 个暂停练习；214 个网页来源。主站 939 条出处联网核对 883 通过、0 失败、0 受阻、56 跳过（121 条浏览器补核；不再有“仅指南”出处）；精细地图 494 条全部通过。362 项测试与生产构建通过。当天的改动：胸痛分级按来源拆成两级；“我的康复”连续 2 次“次日更差”提醒；精细地图新增小关节关节病、颈源性头痛等 5 项；88 处套错的出处说明改正，手部感染改为当天就医；部位显示的危险信号、位置小图和配图红圈都可追溯到出处（`tests/traceability.test.ts`），删去 4 对出处无部位依据的配对；3 条“仅指南”出处改为可打开的原文，胸锁乳突肌删去无来源的“长期咳嗽”；新增髌腱靠墙静蹲练习；精细地图新增椎间盘膨出、突出、脱出的定义和 Modic 改变；设计决定 D3（精细地图发布前须经临床审阅）取消。详见 [主站复核](audits/main-site-accuracy-review-2026-10-22.md)、[精细地图核对记录](audits/detail-map-2026-10-22/README.md) 和 [全站出处清单复核](audits/provenance-2026-10-23/claude-review.md)。以下各段是按时间记录的历史，其中的数量以当时为准。

2026-10-21 医疗正文修订：已按产品方授权使用公开网页实际修正三语内容，不使用 NotebookLM 书籍来源。当前 48 个活跃练习、7 个保留旧 ID 的暂停练习、62 条解剖关联、10 条直接练习关联；183 个网页来源和 884 条出处。313 项测试与生产构建通过；最新联网核对 825 通过、0 失败、0 受阻待核对、59 跳过（其中 120 条浏览器补核）。详见 [医疗正文修订](audits/medical-content-revision-2026-10-21.md)。2026-10-22 全站复核：824 通过、1 失败（欧盟委员会 112 页面对脚本返回维护页，浏览器确认原句仍在）、59 跳过，见 [复核记录](audits/verification-recheck-2026-10-22.md)；运行全站核对时加 `--skip detail/`（精细地图有单独报告）。同日晚医疗正确性复核：主站修正约 30 处与来源不符的文字或引用，另补审 AI 提示词、“我的康复”和部位对应引用改 5 处，第二轮逐条对照原文再改约 35 处（部位引用、肌肉卡片位置引用、提示词分级、康复暂停解除），之后处理 7 项遗留问题，909 条出处 849 通过、0 失败、60 跳过，见 [主站复核](audits/main-site-accuracy-review-2026-10-22.md)；精细地图修正 8 处、420 条出处全部通过，见 [精细地图核对记录](audits/detail-map-2026-10-22/README.md)。下文早期数量、旧差异及候选肌肉表述仅作历史背景，以最新修订为准。

2026-10-20 医疗数据补充：新增 7 项膝/腰练习及三语说明、6 幅静态示意图，新增按部位直接关联练习和练习来源链接；补前足疲劳性骨折提醒，收紧平衡训练进阶条件。详情与未覆盖项见 [补充记录](audits/medical-gap-fill-2026-10-20.md)。已通过 242 项测试和正式构建；尚待用户自行交给 Claude 审核及临床专业人员审阅。

2026-10-20 逐条证据溯源：“公认处理原则”39 条建议和“用药安全”5 个要点逐条标注出处（`src/data/evidence.ts`），结论后显示编号角标；网页链接直达并高亮原文句子。之后扩展到危险信号、练习和肌肉卡片；2026-10-21 起删除全部 NotebookLM 书籍来源，只用可直接打开的网页（见 [书籍来源删除记录](audits/evidence-trace-2026-10-20/book-removal.md)）。替换了仅限英国访问的 NICE CKS 链接和 2 个已下线的 FDA 链接。修改证据后运行 `npm run verify:evidence` 联网逐句核对。核对结果与需临床审阅的差异见 [溯源记录](audits/evidence-trace-2026-10-20/README.md)。

一个纯前端、可在手机上使用的网页：用户在 2D 人体肌肉图上点大概的疼痛位置（最多 3 处，第一个为“主要部位”，可改）→ 回答关于主要部位的 3 个可跳过问题 + 年龄 → 完成危险信号自查（勾选急救项时立即显示急救行动提示）→ 看到：

1. 说明：回答只用于危险提醒、就医提示和 AI 提示词；下面的资料按部位列出，没有个体化筛选（**产品定位：健康科普资料库，不是个人康复方案**）；
2. 练习前必读（停止条件、来源适用范围、训练量说明）；
3. 每个部位相关的解剖结构（不代表疼痛病因或发生概率），附位置图；有依据的症状、因素、避免事项、日常建议、相关练习名称；缺乏支持的列表留空，评估提示不作为自诊操作；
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
npm run export:content   # 导出全部医疗内容到 content-export.md（可选工具，便于人工通读）
npm run verify:evidence  # 联网逐句核对 evidence.ts 的原文摘录与锚点（结果写入 audits/evidence-trace-2026-10-20/）
```

- 需要 Node 18+（开发时用的是 Node 24）。
- 构建产物是纯静态文件（`dist/`），`vite.config.ts` 中 `base: './'`，可直接放到 GitHub Pages、Cloudflare Pages、Netlify、对象存储（OSS/COS/S3）等任意静态托管。**无后端、无数据库、不收集任何用户数据。**
- **GitHub Pages**：已提供 `.github/workflows/deploy.yml`，推送到 `master` 后自动测试、构建、发布；指向 `master` 的 PR 只测试和构建，不发布（首次需在仓库 Settings → Pages 把 Source 设为 GitHub Actions；私有仓库需要支持 Pages 的付费方案）。
- **离线**：Service Worker 由 `src/sw/sw.ts`（入口）与 `src/sw/logic.ts`（可测试的核心逻辑）组成，构建时由 `vite.config.ts` 中的 `pain-map-sw` 插件生成 `dist/sw.js`：
  - **预缓存清单**在构建时自动生成（本次构建的全部 JS/CSS/HTML + `public/` 文件），并记录**每个文件内容的 SHA-256**；版本号是全部摘要的哈希。首次在线访问即完整缓存，无需第二次刷新。
  - **内容校验**：安装、补齐、运行时缓存清单内文件时，下载内容必须与构建时摘要一致才会保存。HTTP 200 的维护页、空页面、服务器已发布的新版本文件、被代理改写的文件都会被拒绝。安装时全部文件校验通过才写入，任何一个失败则安装失败、下次访问重试。⚠️ 托管服务若会改写文件内容（例如自动压缩 HTML、注入脚本），校验将始终失败、离线功能不可用——需关闭这类改写（GitHub Pages、对象存储默认不会改写）。
  - **自我修复**：预缓存在安装后可能被浏览器或用户清除，而 Worker 注册仍在、不会重新安装。每次在线导航以及页面查询状态时，Worker 检查清单中每个文件“存在且摘要一致”，不符合的从网络重新下载并校验；校验不通过则保持不完整、下次再试（服务器恢复正常后即可成功）。
  - **“已保存离线版本”提示的保证范围**：页面（`src/useOfflineReady.ts` → `src/offlineMonitor.ts`）向当前激活的 Worker 发消息查询，只有 ①没有正在安装或等待中的新版本、②Worker 报告本版本文件全部存在且摘要一致（报告前会先尝试补齐）、③当前页面的 JS/CSS 属于该版本、④回复到达时该 Worker 仍是当前激活版本且查询期间没有发生更新或 Worker 更换，全部满足才显示。发生 `updatefound` / `controllerchange` 时立即隐藏并作废进行中的查询；查询期间收到的重查请求会在当前查询结束后执行。不满足时按 3s/10s/30s/60s/5min 重试，联网、页面重新可见时也会重新检查。它反映的是“查询那一刻”的状态；之后浏览器若再清除存储，提示会在下次检查时消失。
  - **缓存命名**：`painmap|<部署 scope>|<版本>`，升级时只清理本实例旧版本，不影响同域其他应用或其他路径实例（早期测试用的 `painmap-v1` 因无法确认归属不做删除）。
  - **页面请求**：网络优先，不写缓存；HTTP 错误或断网时回退到与资源同版本的预缓存页面；都没有时返回三语离线提示页。
  - 发布新版本无需任何手工改动。开发环境不注册 Service Worker。
  - 验收工具：`npm run build` 后运行 `node scripts/serve-subpath.mjs 5190`，把 `dist/` 同时挂载到 `/pain-map/` 和 `/other/`（响应 no-store；访问 `/__mode/500`、`/__mode/404` 模拟错误，`/__mode/ok` 恢复）。
- `public/manifest.webmanifest` 支持“添加到主屏幕”；PNG 图标用 `node scripts/make-icons.mjs` 生成。
- 本地验证生产构建：`npm run build && npm run preview`。
- 开发辅助页：`/gallery.html` 一次性展示所有简笔画和正/背面人体图，用于检查姿势绘制（不会打包进生产构建）。

## 3. 技术选型与“基于现有开源项目二次开发”

| 部分 | 方案 | 说明 |
|---|---|---|
| 人体图 | 改编自 [body-highlighter](https://github.com/lahaxearnaud/body-highlighter) / [react-body-highlighter](https://github.com/giavinh79/react-body-highlighter)（MIT） | 只复用其 SVG 多边形坐标；渲染与交互自写（原库不支持多选、侧别、键盘操作、就近吸附）。改动：按疼痛定位重新分组为 29 个体表区域；新增手、足背、足跟多边形；扩大 viewBox 修复原背面图比目鱼肌被裁切。许可证见 `THIRD_PARTY_NOTICES.md` |
| 前端 | React 18 + TypeScript + Vite 5 | 无路由、无状态库、无 UI 库，依赖极少 |
| 多语言 | 自写极简 i18n（`src/i18n.tsx`） | 内容以 `{zh, en, ja}` 对象存放在数据文件中，便于逐条三语对照审核 |
| 配图 | 自绘参数化人体剪影（姿势数据 `src/components/pictograms.ts`，渲染 `Pictogram.tsx`：四肢、躯干画成有粗细的圆头锥形） | 未采用外部运动图片库：`free-exercise-db` 图片来源与授权不明；wger 为 CC BY-SA 需逐图署名。自绘可控、无版权风险、支持深色模式 |
| 3D | 本期未做 | 评估结论：3D 用于“点选输入”在手机上误触多、性能差、普通用户分不清深浅层肌肉；如后续需要“结果页 3D 展示”，可接入 [Human Atlas](https://github.com/ashemag/human-atlas)（MIT 代码 + BodyParts3D CC BY 4.0 数据，约 33MB） |

## 4. 目录结构

```
src/
  App.tsx                 外壳：顶栏、顶层导航（疼痛自查 / 我的康复）、页脚；两个模块切换时保持挂载
  route.ts                hash 路由（#/triage、#/journal/<页面>），记住上次停留的入口
  triage/TriageFlow.tsx   分诊主流程：免责声明 → 选部位（第一个为主要部位）→ 关于主要部位的问题 → 危险信号自查（勾选急救项立即显示行动提示）→ 结果
  journal/                “我的康复”试用版（设计见 docs/rehab-journal-design.md 第 10 节；按需加载）
    logic.ts              全部规则（今日优先级、逐条确认、冲突、安全暂停、交接单汇总、试用摘要），纯函数
    store.ts / backup.ts  IndexedDB（库名带部署路径）与内存适配器；导出 / 导入（全部替换）
    ui.ts                 康复模块三语文案（tests/journal.test.ts 校验）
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
    FlagAlert.tsx         危险信号行动提示（分诊与康复模块共用）
    BodyMap.tsx           人体图（交互模式 / 高亮展示模式），点空白处吸附最近区域
    Results.tsx           肌肉卡片、练习条目
    Pictogram.tsx         练习配图渲染器（有体积的人体剪影）
    pictograms.ts         52 个姿势的关节坐标（练习在用 33 个），POSE_TARGETS 写明红圈标的肌肉
    PromptPanel.tsx       AI 提示词与复制按钮
  data/                   ★ 全部医疗内容都在这里
    types.ts              数据类型
    regions.ts            29 个体表区域 → 候选肌肉 / 区域危险信号 / 非肌肉原因
    muscles.ts            34 块肌肉（组）
    exercises.ts          练习（加上 exercisesSupplement.ts 共 49 个活跃练习）
    redFlags.ts           59 条危险信号（18 条全局 + 41 条区域特有），三级：立即急救 / 当天就医 / 尽快就医
    guidance.ts           8 组指南共识 + 出处
    ui.ts                 界面文字、免责声明、分诊提示、练习须知
    prompt.ts             AI 提示词模板、推荐模型列表
  dev/gallery.tsx         开发用图集
tests/data.test.ts        数据完整性测试（三语校验见 tests/i18nCheck.ts，含负例测试）
tests/flagState.test.ts   危险信号状态转换回归测试
tests/traceability.test.ts 部位显示的危险信号、位置小图、配图红圈必须能追溯到出处
tests/swLogic.test.ts     离线缓存逻辑测试（真实 Response）
tests/offlineRepair.test.ts  预缓存摘要校验、完整性、自我修复与离线提示判断
tests/offlineMonitor.test.ts 离线提示事件顺序 / 竞态测试
tests/usageLogic.test.ts  使用逻辑回归（主要部位、症状归属、练习去重、说明文字）
tests/authorityAudit.test.ts 权威来源核查后的分级与关键措辞回归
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
4. `npm test` 通过后，**必须重新走一遍医学内容复核**（第 6 节）。

### 新增一个体表区域
在 `bodyModel.ts` 添加多边形（viewBox `-4 -2 108 232`，正面图画面左侧 = 用户右侧），再在 `regions.ts` 添加同 id 区域。

### 精细地图（颈 / 腰 / 膝，试用）

面向“专业患者”的专项地图，路由 `#/detail/<knee|lowBack|neck>`，按需加载。设计、产品决定（D1–D10）和分阶段记录见 [docs/detail-map-design.md](docs/detail-map-design.md)，出处与核对见 [audits/detail-map-2026-10-22/README.md](audits/detail-map-2026-10-22/README.md)。

**流程**：选左右侧 → 在自绘局部图上点子区域（最多 2 处）→ 可跳过的描述问题（腰、颈有放射范围示意图）→ 可选的影像报告用语 → 必答危险信号 → 结果：我的描述、鉴别清单、影像报告并排对照、就医提示、“也可能不是这里”、练习、指南、专业版 AI 提示词、可打印的核实清单、保存到“我的康复”。

| 文件 | 内容 |
|---|---|
| `src/data/detailMaps.ts` | 三张地图（左右侧、视角、子区域、描述问题、必答危险信号、就医提示）和共享的鉴别项 `CONSIDERATIONS` |
| `src/data/detailImaging.ts` | 影像报告用语 `IMAGING_TERMS` |
| `src/data/detailEvidence.ts` | 上面两者的逐条出处，键由 `src/detail/logic.ts` 的 `detailCitationKeys()` / `imagingCitationKeys()` 生成 |
| `src/model/detailShapes.ts` | 自绘局部图（轮廓、骨性标志、可点击区域）和放射范围示意图 |
| `src/detail/` | 页面（`DetailApp.tsx`）、纯逻辑（`logic.ts`）、界面文字（`ui.ts`）、AI 提示词（`prompt.ts`）、保存后的描述重建（`snapshot.ts`） |
| `src/detailHandoff.ts`、`src/journal/DetailImport.tsx` | 保存到“我的康复”：精细地图只在内存暂存结果，由康复模块确认后写入 `Condition.detailSnapshots` |

**必须遵守的规则**（`tests/detailMap.test.ts` 会检查）：
- 鉴别项按数据顺序显示，不随用户回答排序、筛选或汇总；“与你的描述相同”只标单条特征。不出现“你可能是 / 诊断为 / 最可能”等措辞，不根据用户选择输出神经节段。
- 医生常用检查只写用途，不写操作步骤。
- 每条医学文字都要有出处，不能用 `support: 'none'`；找不到可直接打开的网页来源就不上线（子区域可以没有鉴别项，但必须写 `considerationNote` 并给出就医提示或 `notHere`）。
- 子区域 id 和影像用语 id 会写进用户数据，**只能新增，不能改名或删除**。
- 腰部马尾综合征始终是第一条危险信号；颈部 `neuroDeficit` 对每个子区域都在前四条。
- 影像并排对照只列两边，不输出“一致 / 不一致”；应用内不解读报告原文。

**新增一个子区域或影像用语**：
1. 在 `detailMaps.ts` / `detailImaging.ts` 添加三语内容（鉴别项可复用已有的 `CONSIDERATIONS`）；子区域还要在 `detailShapes.ts` 按解剖位置画出点击区域，不为手机点击放大图形；测试要求放大到最大倍数（`DETAIL_ZOOM_LEVELS`）时手机上至少 44×44 px。子区域要与说明文字和 `ANATOMY` 中的骨性标志对得上，新增或改动图形时在测试的“子区域与骨性标志的位置一致”一组里补检查。
2. 在 `detailEvidence.ts` 为每个新键写原文逐字摘录；新来源加到 `evidence.ts` 的 `SOURCES`。
3. 运行 `npm test`，再运行 `npm run verify:evidence -- --only detail/ --out audits/detail-map-2026-10-22/verification.json --browser-results audits/detail-map-2026-10-22/browser-verification.json`；NICE 等对脚本返回 403 的页面需要在浏览器中补核（见 `audits/evidence-trace-2026-10-20/browser-verification.md`）。
4. 新 id 加入测试里的冻结清单；更新审计记录。

## 6. 医学内容审核

### 内容编写原则
- 定位为 **健康科普**，不做诊断；肌肉一律写“可能相关”。
- 牵涉痛图谱参考 Travell & Simons 肌筋膜疼痛体系，界面明确提示其“来自临床经验、科学证据有限”。
- 处理方法以临床指南为准（NICE、JOSPT CPG、WHO、ACP、AHA/ACC 等，见 `guidance.ts` 的 `sources`）。
- 对胸痛、腹痛、侧腹痛、腹股沟痛、小腿肿痛等“高风险部位”，先强调排除内脏 / 血管问题。
- 药物只给原则性提示（咨询药师、常见禁忌），不给剂量。

### 内容来源与复核状态（v1.2.0）
1. 医疗内容由 Claude 模型编写，并经多轮 AI 模型复核与权威指南来源核对（审核过程记录已在 v1.0 发布前从仓库移除，保留于 git 历史中）；
2. **未经执业医师或物理治疗师审阅**，独立性有限，这是当前版本的已知限制（见第 7 节第 1 条）；
3. 修改 `src/data/` 后：运行 `npm test`，并请人工或其他审核者复核改动部分；可用 `npm run export:content` 导出全文（生成至 `content-export.md`，已加入 `.gitignore`）通读；`npx vite-node scripts/export-medical-review.ts` 导出逐条正文与出处（`medical-review.json`）。两者都包含精细地图的鉴别项、影像报告用语和出处。

第 1 轮使用了 Opus / Sonnet / Haiku 三个 Claude 模型；从第 2 轮起项目内只使用 Opus。


## 7. 已知限制与后续建议（按优先级）

1. **专业审核（可选）**：当前内容由模型编写和审核，未经执业医师审阅。产品方已决定以现有内容为准；如条件允许，日后请康复科医生 / 物理治疗师及日语母语医疗从业者通读 `src/data/` 会进一步降低风险。
2. **合规**：页面定位为健康科普并有免责声明。若将来加入“根据症状给出诊断结论”或站内直接调用 AI 给建议，在日本可能涉及《医薬品医療機器等法》（プログラム医療機器）——届时需法务评估。
3. **配图**：2026-10-23 起由线条简笔画改为有体积的人体剪影（同一套姿势数据，近侧肢体带背景色外框以区分躯干，目标部位高亮画在人体上方）。仍是示意图；如有预算，可委托插画师按 `pictograms.ts` 的姿势清单绘制正式插图（替换 `Pictogram` 组件即可，数据结构不变）。
4. **人体图精度**：沿用开源多边形，区域较粗（符合“输入不能太细”的需求）。头面部、手、足没有再细分；侧面图（髋外侧、肩外侧）没有单独视图。
5. **AI 推荐模型**：`prompt.ts` 的 `MODELS` 只写服务名与网址，不写版本号。各服务在不同地区的可用性会变化，建议每季度检查一次。
6. **无数据统计**：目前不收集任何数据。如需了解哪些部位最常被点击，可接入隐私友好的统计（如自托管 Plausible / Umami），注意不要记录危险信号勾选等健康信息，或事先取得同意。
7. **可访问性**：人体图多边形支持键盘（Tab + Enter）与读屏标签；未做完整的 WCAG 审计。
8. **精细地图**：未经临床审阅（设计文档决定 D3 原定审阅为发布门槛，产品方已于 2026-10-23 取消，与主站一样直接发布）；只在浏览器模拟的手机尺寸下测试过，未上真机；因无来源未上线的内容（神经节段分布图、肩胛间区的菱形肌、枕下肌群、关节积液和可疑肿瘤 / 感染等影像用语、查体条目的自行操作提醒等；颈源性头痛和膨出 / 突出 / 脱出定义已于 2026-10-23 上线）见 [精细地图审计记录](audits/detail-map-2026-10-22/README.md)。
9. **图标**：manifest 提供 SVG 和 192×192、512×512 PNG（兼作 maskable），iOS 使用 180×180 的 `apple-touch-icon.png`（2026-10-23 补齐；此前 apple-touch-icon 指向 SVG，iOS 不支持）。PNG 由 `node scripts/make-icons.mjs` 按 `icon.svg` 的几何生成，改图标时两边一起改。未在真机上测试“添加到主屏幕”。

## 8. 联系与交接清单

- [ ] 阅读本文档
- [ ] `npm install && npm test && npm run build` 通过
- [x] 真机验收（产品方于 2026-10-21 确认完成）
- [ ] 确认部署目标
- [ ] （可选）安排真人医学审核（第 7 节第 1 条）
