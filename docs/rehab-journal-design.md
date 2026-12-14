# “我的康复”（Rehab Journal）设计文档

> 日期：2026-10-20（同日修订）· 状态：试用版范围已定，待实施 · 范围：在现有 Pain Map 仓库内新增患者自用的康复档案 / 执行 / 追踪 / 复诊交接模块。
> 本文只做设计，不改代码。所有文献只列出本次通过 Crossref 查到标题、期刊、年份的条目；查不到或没核对的一律写“待核实”。法规名称凡是没有逐条核对原文的，也写“待核实 / 待法务”。

> **2026-10-20 产品方拍板（试用阶段）**：**采纳 D1**（MVP = 医嘱本 + 今日 + 交接单，不做模板）；**D2、D5、D8 暂缓**；先在身边朋友和家人范围内试用，不公开发布。
> 对本文的影响：
> - 实施范围以**第 10 节“试用版实施范围”**为准，它是第 7 节阶段 1–2 的裁剪版；方案模板（第 3 阶段）不在试用范围内，D5 的审定门槛随之不触发。
> - 不做域名锁定与法务评估（D2、D8），因此**试用用户须被明确告知：数据只存在本机，换地址或清缓存会丢失，地址以后也可能更换，请定期导出备份**；试用期间部署地址一旦确定尽量不要变。
> - 不公开发布，不做应用商店或搜索推广；免责声明、红旗停止条件、每周复查照常保留（成本低，且试用对象是真实患者）。
> - **录入与交接单不强求**：不催促每天记录、不要求生成或出示交接单；试用观察全部靠用户自愿（见 10.3）。
> - 试用要观察的问题：录入是否太烦、交接单是否真被医生看、有没有人定期导出、冲突“待澄清”是否看得懂。试用结论再决定是否解锁 D2/D5/D8 和第 3 阶段。

---

## 0. 结论摘要（一页）

**总体判断：方向成立，但切入点要改。** “跨医生连续性”确实是空白，也是这个产品唯一能做得比医生好的事：医生只看到一次就诊的 15 分钟，患者手里有全部历史。但前面讨论里把“方案模板”放在 MVP 核心，我认为顺序反了。

### 与之前判断不一致的地方

| # | 之前的判断 | 我的修正 | 理由 |
|---|---|---|---|
| 1 | MVP 核心 = 诊断 → 方案模板 → 执行 | **MVP 核心 = “医嘱本 + 今日执行 + 复诊交接单”，方案模板推迟到第 3 阶段，并以“医生可选菜单”而不是“自动方案”的形式出现** | 模板是医学风险最高、内容工作量最大、合规最敏感的部分；而“记录并执行医生已经给的方案 + 把历史交给下一位医生”不需要任何新医学内容就能交付价值。另外，用户的痛点是“康复医师给不出有效方案”——一份通用模板并不比一位能力一般的医生更个性化，真正能改善的是**让每一次就诊更有效** |
| 2 | 患者自录医生指示可作为方案依据 | **患者转录的医嘱一律标记为“患者转录、未经医生确认”**，并鼓励（可选）拍照保存医生原始书面材料作为凭据；系统不从自由文本推断任何限制 | 回忆偏差、术语听错（如“不负重”与“部分负重”）、剂量单位混淆都很常见；交接单上必须让下一位医生一眼看出哪些是原话、哪些是患者理解 |
| 3 | 医生意见冲突时按“最新的为准” | **系统不裁决冲突**：冲突项进入“待澄清”状态，默认从“今日”中暂停，进入下次复诊问题清单；由用户显式选择执行哪一条，并记录这一选择 | “最新的为准”本身是医疗判断（新医生可能信息更少）。产品只能把冲突清楚摆出来 |
| 4 | 复用红旗系统作为“练习中停止/就医条件” | 同意复用数据（`RED_FLAG_MAP`、`FLAG_SHORT`、分级），但**不能复用 `flagState.ts` 的状态机**（它是为一次性分诊设计的）；康复期需要的是“练习中停止条件 + 每周复查 + 触发即暂停方案”三件事 | 见第 5 节 |
| 5 | 本地 IndexedDB + 导出/导入即可解决数据持久 | **本地存储是本方案最大的工程风险**，必须在上线前决定稳定域名，并把“定期导出”做成主流程而不是设置项 | 数据与 origin 绑定：换部署地址 = 用户全部数据“消失”；iOS Safari 对网站存储有清除策略、主屏幕 PWA 与 Safari 存储不互通（均待真机核实）；GitHub Pages 的 `<user>.github.io` 下所有项目同 origin，彼此可读 IndexedDB |
| 6 | 产品定位不变 | **定位实质上改变了**：`HANDOFF.md:13` 写明“产品定位：健康科普资料库，不是个人康复方案”。新模块会保存“个人化方案”，合规论证需要重写（见第 5.5 节） | 原有免责声明的论证基础是“不个体化”；新模块恰恰是个体化记录，只是方案来源是医生 |
| 7 | 动作库 `exercises.ts` 作为单一事实来源 | 同意，但要补两件事：① **练习 ID 冻结**（ID 成为用户数据中的外键，永远不能改名或删除，需加测试）；② 当前 48 个活跃练习均有独立逐条证据（另有 7 个暂停 ID 仅兼容旧记录），**模板只能引用已有来源并已过审核的练习** | 见第 2、6 节 |

### 五句话

1. 先做“医嘱本 + 今日 + 交接单”，不做模板，就能交付跨医生连续性的核心价值，且几乎不新增医学内容。
2. 系统永远不生成、不修改、不裁决治疗方案：医生指示 > 安全停止条件之外的一切；冲突只展示、不判断。
3. 本地数据是最大工程风险：上线前必须锁定独立稳定域名、申请持久化存储、把导出做成每周提醒。
4. 方案模板（腰、膝各一）作为第 3 阶段的“医生可勾选菜单”，必须经执业康复人员审定后才能上线，否则不上线。
5. 合规上，“记录与展示医生指示”在三地大概率属于低风险健康管理工具，但“根据诊断给出方案并自动进阶”可能落入医疗器械软件范畴，需法务确认（三地具体条文均待核实）。

---

## 1. 方向复核

### 1.1 必要性

- **真实性**：患者在不同医生之间流转、每位医生从零开始问病史、方案前后不一致，这是普遍存在的连续性问题。患者是唯一贯穿全部就诊的人，所以“患者持有的档案”在逻辑上成立。
- **与现有产品的关系**：现有分诊流程（点选 → 红旗 → 资料）服务“还没看医生 / 不知道要不要看医生”的阶段；新模块服务“已经看过医生、正在康复”的阶段。两者是同一患者旅程的前后两段，复用仓库合理。
- **竞品位置**：Hinge / Sword / Kaia 的核心是理疗师团队 + 传感器 + 付费方，本模块不跟它们比方案质量，只做“患者自己的病历本和执行器”，这个位置确实空着（竞品结论沿用之前调研，本文未重新调研）。

### 1.2 主要风险与质疑

| 风险 | 说明 | 设计应对 |
|---|---|---|
| **自录医嘱不可靠** | 患者回忆和转述误差大；医学术语听错；剂量写成“几个”“一会儿” | 结构化录入只要求“动作（从库中选）+ 次数/时间/频率（选择器）+ 医生原话（可选自由文本）”；每条标“患者转录”；可选附照片（只存本地）；交接单中原话与结构化字段分开显示 |
| **医生意见冲突** | A 医生让做深蹲，B 医生禁止下蹲 | 冲突检测只做“同一动作被一条指示要求、另一条禁止 / 剂量差异 > 阈值”这种机械比较；结果进“待澄清”，不自动选边；见第 5.2 节 |
| **用户拿 App 对抗医生** | “App 说可以做” | 文案永远是“你记录的医生 X 在 Y 日说……”；模板内容永远低于医生指示；不出现“推荐”“应该”等措辞 |
| **合规边界** | 从“科普”变成“个人方案记录” | 第 5.5 节；最关键的红线：不根据诊断自动生成方案、不自动进阶、不调用 AI 生成方案 |
| **本地数据丢失** | 清浏览器、换手机、换域名、iOS 清除策略 | 第 3.6 节、第 7 节阶段 1 必须项 |
| **录入负担** | 康复期每天记录很容易放弃 | 日常记录 ≤ 3 次点击（完成情况一键 + 疼痛滑杆 + 可选备注）；就诊记录只在就诊后做一次，允许“稍后补全” |
| **依从性** | 康复依从性本身就低；App 无后端，无法推送提醒 | 不承诺“提高依从性”；提供 .ics 日历提醒导出（由系统日历提醒）、“今日”页一屏完成、断档后不惩罚（不显示连续打卡天数清零） |
| **交接单不被医生信任** | 医生对患者自制资料普遍警惕 | 一页 A4、只放事实、标明数据来源和缺失、不放 App 自己的结论；附录给原始记录 |
| **内容证据链弱** | 审计结论：200 条候选记录中“医学内容批准数为 0”（原 `audits/2026-10-19-round2/validation.json` 中 `clinical_approved: 0`，该记录已于 2026-10-21 删除）；2026-10-21 起练习均有逐条网页出处，但仍未经临床审阅 | MVP 不依赖新医学内容；模板阶段只引用有来源、过审的练习 |
| **审计材料来源** | 原 10-19 书籍初筛使用的书籍来源标题含 “z-library” 字样 | 2026-10-21 已删除全部 NotebookLM 书籍来源及该初筛记录，产品只引用可直接打开的网页 |

### 1.3 有没有更好的切入点

我比较了三个切入方式：

| 方案 | 价值 | 医学风险 | 工作量 | 结论 |
|---|---|---|---|---|
| A. 只做“复诊准备单”（症状记录 + 问题清单 + 一页摘要） | 中 | 最低 | 小 | 太薄，留存差 |
| B. **医嘱本 + 今日执行 + 交接单**（A 的超集，方案来源 = 医生） | 高 | 低 | 中 | **推荐作为 MVP** |
| C. 诊断 → 模板方案 → 自动进阶 | 看起来最高 | 高 | 大（含内容与审定） | 推迟；且改为“菜单”形态 |

B 的关键是：动作从现有库中选（复用图示和三语步骤），剂量和限制来自医生，系统只负责“执行 + 记录 + 交接”。这样即使不做任何模板，患者也能把医生口头说的“回去做做直腿抬高”变成每天有图示、有记录、下次能拿给别的医生看的东西。

### 1.4 对“患者会定期找不同医生”这一前提的补充

- 这个前提让**交接单是第一价值**，而不是方案执行。所以交接单的质量（短、准、可打印、可选语言）优先级应高于“今日”页的花样。
- 跨语言场景（如中国患者在日本就诊）真实存在：交接单的**输出语言应独立于界面语言**。模板/库内容可三语输出，用户自由文本不翻译，原样显示并标注“原文”。

---

## 2. 代码勘察结论

### 2.1 现状要点（与文档不一致处）

- 当前数据（2026-10-21）：48 个活跃练习、7 个暂停 ID、59 条红旗、34 块肌肉、29 个区域；动作、剂量、注意事项分别在 exerciseEvidence.ts 标注。医学批准数仍为 0。
- README 数量已同步；最新修订与验证见 [医疗正文修订](../audits/medical-content-revision-2026-10-21.md)。
- `.github/workflows/deploy.yml:7` 只在 `main` 分支触发，而当前仓库分支是 `master`——请确认实际部署方式（待确认，可能远端另有 main）。

### 2.2 可直接复用

| 文件 | 复用方式 |
|---|---|
| `src/data/exercises.ts`（`EXERCISES`、`EXERCISE_MAP` 在 `:628`） | 动作单一事实来源；处方、模板、日志都只存 `exerciseId` |
| `src/components/Results.tsx:14` `ExerciseItem` | “今日”页动作卡直接复用（图示、步骤、剂量、注意事项）；需要加一个可选 `doseOverride` 显示位（医生剂量优先于库默认剂量） |
| `src/components/Pictogram.tsx:140`、`pictogramMotion.ts` | 动作动画 |
| `src/data/redFlags.ts`（`RED_FLAG_MAP`、`GLOBAL_RED_FLAGS`）、`src/data/flagGroups.ts:76` `FLAG_SHORT` | 康复期复查清单、停止条件的引用目标 |
| `src/flagState.ts:143` `gatesGeneralInfo` | “勾选 emergency/sameDay 即暂停”的判定可直接复用 |
| `src/components/SourceItem.tsx` | 模板来源展示 |
| `src/data/types.ts:7-9` `L` / `LList` | 模板内容三语 |
| `tests/i18nCheck.ts` `validateI18n` | 新 UI 文本与模板的三语校验（注意：它把含 `zh/en/ja` 任一键的对象都当翻译对象，所以**用户数据结构不能用这三个键名**，见 3.7） |
| `src/i18n.tsx` | 无需改动；`t/tl` 直接用 |
| SW（`src/sw/*`、`vite.config.ts:29-71`） | 预缓存清单在构建时自动生成，新模块的代码分块会自动纳入，无需手工改清单 |

### 2.3 需要改动

**`src/App.tsx`（620 行）耦合情况：**

- 全部分诊状态集中在 `App`（`:49-70`，约 15 个 `useState`），交互逻辑 `:74-257`，渲染 `:297-619`。没有路由（`HANDOFF.md:67` “无路由、无状态库”）。
- 外壳与分诊流程混在一起：顶栏/语言切换 `:299-311`、免责声明门 `:316-339`、分诊 `:342-451`、结果 `:453-590`、红旗弹窗 `:595-610`、页脚 `:612-618`。
- 免责同意存在 **sessionStorage**（`:34`、`:39-46`、`:74-81`），每次会话重新同意——适合分诊，不适合每天打开的康复模块。
- `renderFlagAlert`（`:283-295`）与结果页警报（`:457-478`）是可复用的警报 UI，但写死在 App 内。

**建议重构（第 1 阶段第一步，纯搬移、不改行为）：**

1. 把 `:48-592` 的分诊状态与渲染整体搬到 `src/triage/TriageFlow.tsx`，App 只保留外壳（顶栏、页脚、离线提示 `:613`）和一个顶层导航。
2. 顶层导航用 **hash 路由**（`#/triage`、`#/today`、`#/journal`、`#/log`、`#/handoff`）：hash 不发给服务器，与 `sw/logic.ts:113` 的导航处理（网络优先，回退 `index.html`）完全兼容，不需要改 SW。
3. 抽出 `FlagAlert` 组件（来自 `:283-295` 和 `:457-478`）供两个模块共用。
4. 康复模块用 `React.lazy` 动态导入，避免拖慢分诊首屏；构建产物会被预缓存插件自动收录。
5. 回归保障：现有 `tests/usageLogic.test.ts`、`flagState.test.ts`、`patientRelease.test.ts` 不依赖 App 组件，重构后应全部原样通过；另加一个 `renderToStaticMarkup` 冒烟测试确认分诊页仍渲染。

**`src/data/types.ts`（93 行）：**

- `Exercise`（`:54-65`）的 `dose` 是三语自由文本，没有结构化剂量 → 处方需要自己的结构化剂量字段（见 3.2），不改 `Exercise`。
- 第 3 阶段若要做“限制 → 动作冲突提示”，需要给 `Exercise` 加可选元数据（如 `loadBearing`、`deepKneeFlexion`、`lumbarFlexionUnderLoad`），这些标签本身是医学判断，**须走审核**。MVP 不加。
- 康复模块的类型建议放在新文件 `src/journal/types.ts`，不塞进 `types.ts`，避免污染内容数据类型。

**`src/data/ui.ts`（339 行，单个 `UI` 对象）：** 不往里加。新建 `src/journal/ui.ts` 导出 `JOURNAL_UI`，并加入 `tests/data.test.ts:24-32` 同款的三语校验。

**`src/i18n.tsx`：** 不改。注意 `painmap.lang` 存在 localStorage（`:4`），对整个 origin 生效。

**Service Worker：**

- `sw.ts:37` `skipWaiting()` + `:47` `clients.claim()`：新版本会立即接管已打开的标签页。对 IndexedDB 意味着：**新代码升级数据库版本时，旧标签页仍持有旧连接**。必须在打开数据库时处理 `onversionchange`（关闭连接并提示刷新）和 `onblocked`，否则升级会卡住或旧代码写入旧结构数据。
- 缓存按 scope 命名（`sw/logic.ts:39-46`，`painmap|<scope>|<version>`），而 **IndexedDB 只按 origin 隔离，不按路径**。`scripts/serve-subpath.mjs` 的同 origin 双路径场景说明项目重视多实例隔离，数据库名应同样带 scope：`painmap-journal|<scope>`。
- SW 不碰 IndexedDB（`cachesToDelete` 只删 Cache Storage），升级不会误删用户数据。

**测试体系：**

- vitest，`vite.config.ts:76` 只匹配 `tests/**/*.test.{ts,tsx}`；无 jsdom，组件测试用 `react-dom/server` 的 `renderToStaticMarkup` 加 `vi.mock('../src/i18n')`（见 `tests/overviewAvoid.test.tsx:1-8`）。
- Node 环境没有 IndexedDB。两条路：① 新增开发依赖 `fake-indexeddb`（决策点 D7）；② 存储层抽象成接口，业务逻辑全写纯函数，IndexedDB 适配器只做手工/真机验收。建议 ① + ②都做。

**`scripts/export-content.ts`：** 模板上线后需加入导出，以便沿用“导出全文 → 审核”的流程。

---

## 3. 数据模型（TypeScript 草案）

放在 `src/journal/types.ts`。原则：

- 用户数据只存 ID 引用和用户自己输入的内容；库内容（动作名称、步骤）运行时从 `EXERCISE_MAP` 取。
- 每条记录有 `id`（`crypto.randomUUID()`，GitHub Pages 是 HTTPS 安全上下文可用）、`createdAt`、`updatedAt`，便于导入合并。
- 日期统一存“本地日历日” `YYYY-MM-DD`（`LocalDate`），不存时区时间戳做日期分组，避免中日之间旅行时同一天被拆成两天。

```ts
// ---------- 通用 ----------
export type ISODateTime = string;   // new Date().toISOString()
export type LocalDate = string;     // 'YYYY-MM-DD'，用户所在地的日历日
export type Uuid = string;

/** 用户自由文本。不用 zh/en/ja 作为键，避免被 validateI18n 误判为翻译对象 */
export interface UserText {
  text: string;
  /** 用户书写时的界面语言，仅用于交接单标注“原文（中文）”，不做翻译 */
  writtenIn?: 'zh' | 'en' | 'ja' | 'other';
}

interface Base {
  id: Uuid;
  createdAt: ISODateTime;
  updatedAt: ISODateTime;
  /** 软删除：导入合并时用来传播删除；真正清除只在用户“清空全部数据”时发生 */
  deletedAt?: ISODateTime;
}

/** 数据可信度来源——交接单必须显示 */
export type Provenance =
  | 'patientTranscribed'   // 患者根据医生口头/书面指示自己录入
  | 'patientReported'      // 患者自评（疼痛、完成情况）
  | 'templateDefault';     // 来自方案模板默认值（第 3 阶段）

// ---------- 档案 ----------
export interface Profile extends Base {
  /** 交接单显示用，可留空（不强制实名） */
  displayName?: string;
  birthYear?: number;
  /** 用户可选填的长期情况，均为自由文本，不做逻辑判断 */
  otherConditions?: UserText;
  medications?: UserText;
  allergies?: UserText;
  /** 交接单默认输出语言 */
  handoffLang: 'zh' | 'en' | 'ja';
  /** 同意康复模块免责声明的版本与时间（持久保存，不像分诊那样每会话重同意） */
  consent?: { version: number; at: ISODateTime };
}

/** 一个康复问题，例如“左膝骨关节炎”。允许同时有多个 */
export interface Condition extends Base {
  title: UserText;                 // 用户自己起的名字
  /** 身体部位，复用 regions.ts 的 id（如 'kneeFront'、'lowerBack'） */
  regionIds: string[];
  side?: 'left' | 'right' | 'both' | 'center';
  onsetDate?: LocalDate;
  /** 由哪次就诊确立的诊断（指向 Visit.diagnoses），而不是 App 判断 */
  status: 'active' | 'resolved' | 'paused';
  /** 若从分诊流程创建：保存当时的分诊快照，标明“不是诊断” */
  triageSnapshot?: {
    at: ISODateTime;
    regionIds: string[];
    checkedFlagIds: string[];      // RED_FLAG_MAP 的 id
  };
  /** 第 3 阶段：关联的方案模板 id（可选） */
  templateId?: string;
}

// ---------- 就诊 ----------
export interface Clinician {
  /** 只存用户愿意写的，不强制 */
  name?: string;
  facility?: string;
  role?: 'orthopedics' | 'rehabMedicine' | 'physiotherapist' | 'gp' | 'sportsMedicine' | 'other';
}

export interface Visit extends Base {
  conditionIds: Uuid[];
  date: LocalDate;
  clinician: Clinician;
  /** 医生给出的诊断，患者转录 */
  diagnoses: { text: UserText; provenance: 'patientTranscribed' }[];
  restrictions: Restriction[];
  prescriptions: Prescription[];
  /** 其他医嘱：用药、支具、检查等，全部自由文本 */
  otherAdvice?: UserText;
  nextVisit?: { date?: LocalDate; note?: UserText };
  /** 医生书面材料照片（只存本地 Blob）。决策点 D3 */
  attachmentIds?: Uuid[];
  /** “就诊后 24 小时内补全”的草稿状态，降低当场录入压力 */
  draft: boolean;
  /** 新就诊逐条确认时，对之前仍有效的处方 / 限制的处理（见 5.2） */
  reviewOfPrevious?: PreviousItemReview[];
  /** 试用观察（可选，可跳过，不追问）：上次的交接单是否给这位医生看了 */
  handoffShown?: 'shown' | 'notShown' | 'notBrought' | 'noHandoff';
}

/** 新就诊时对旧指示的逐条处理 */
export interface PreviousItemReview {
  kind: 'prescription' | 'restriction';
  visitId: Uuid;                     // 旧指示所在的就诊
  itemId: Uuid;                      // Prescription.id 或 Restriction.id
  /**
   * keep：医生说继续；modify：医生改了（新条目写在本次就诊里，旧条目标 superseded）；
   * stop：医生说停；notMentioned：这次医生没提到（最常见于换医生）——旧条目保持有效，
   * 自动生成一条复诊问题“X 医生开的 Y 还要继续吗”，不当作冲突
   */
  decision: 'keep' | 'modify' | 'stop' | 'notMentioned';
}

/** 医生给的限制。MVP 只有自由文本 + 可选的期限；第 3 阶段再加结构化标签 */
export interface Restriction {
  id: Uuid;
  text: UserText;
  /** 第 3 阶段：经审核的结构化标签，用于对动作做冲突提示 */
  tags?: RestrictionTag[];
  /** 'nextVisit'：下一次记录的就诊对它作出 keep 以外的处理（或 notMentioned 后用户手动解除）时失效 */
  until?: LocalDate | 'nextVisit' | 'indefinite';
  /** 与处方相同的生命周期，避免旧限制永远置顶 */
  status: ItemStatus;
  provenance: 'patientTranscribed';
}

/** 处方 / 限制的生命周期：区分“被新指示取代”与“医生让停、没有替代” */
export type ItemStatus =
  | { kind: 'active' }
  | { kind: 'stopped'; byVisitId: Uuid; at: LocalDate }
  | { kind: 'superseded'; byVisitId: Uuid; byItemId: Uuid; at: LocalDate }
  | { kind: 'expired'; at: LocalDate };
export type RestrictionTag = 'noWeightBearing' | 'partialWeightBearing' | 'noDeepKneeFlexion' | 'noLumbarFlexionUnderLoad' | 'noRunningJumping';

/** 医生开的一项练习。剂量结构化，医生原话另存 */
export interface Prescription {
  id: Uuid;
  /** 必须是 EXERCISE_MAP 中存在的 id；库里没有的动作用 customExercise */
  exerciseId?: string;
  customExercise?: { name: UserText; description?: UserText };
  dose: StructuredDose;
  doctorWords?: UserText;           // 医生原话（可选）
  side?: 'left' | 'right' | 'both';
  provenance: 'patientTranscribed' | 'templateDefault';
  /** 只有 active 出现在“今日”；stopped / superseded 在时间线上灰显 */
  status: ItemStatus;
}

/**
 * 冲突单独成表（store `conflicts`），而不是挂在其中一条处方上：
 * 冲突是两条指示之间的关系，挂在一侧会导致另一侧看不到、合并时也容易丢
 */
export interface Conflict extends Base {
  conditionId: Uuid;
  a: { visitId: Uuid; itemId: Uuid; kind: 'prescription' | 'restriction' };
  b: { visitId: Uuid; itemId: Uuid; kind: 'prescription' | 'restriction' };
  /** 用户为什么认为冲突（自由文本，可空） */
  note?: UserText;
  resolution?: ConflictResolution;
}

export interface StructuredDose {
  sets?: number;
  reps?: number;
  holdSeconds?: number;
  minutes?: number;
  timesPerDay?: number;
  daysPerWeek?: number;
  /** 疼痛上限，医生给了才填；不填时“今日”页显示库通用规则并注明“通用参考” */
  painCeiling?: number;            // 0–10
  freeText?: UserText;             // 无法结构化时
}

export interface ConflictResolution {
  chosen: 'a' | 'b' | 'pauseBoth';
  /** 用户自己写的理由，例如“已电话问过 B 医生” */
  note?: UserText;
  decidedAt: ISODateTime;
  /** true 表示是在医生确认后作出的选择 */
  confirmedByClinician: boolean;
}

// ---------- 方案模板（静态内容，第 3 阶段；放在 src/data/programs.ts，三语，过审核） ----------
export interface ProgramTemplate {
  id: string;                       // 冻结，永不改名
  version: number;                  // 内容变更 +1
  title: L;
  /** 适用前提：必须由医生确认的诊断（文字），App 不判断 */
  appliesTo: L;
  /** 明确不适用：术后、急性损伤、孕期等 */
  excludes: LList;
  regionIds: string[];
  phases: ProgramPhase[];
  /** 全程停止 / 就医条件，引用 RED_FLAG_MAP id + 少量模板特有条件 */
  stopConditions: StopCondition[];
  /** 定期复查用的红旗 id（每周一次） */
  recheckFlagIds: string[];
  sources: string[];                // 与 guidance.ts 相同格式：'描述 https://…'
  review: ContentReview;
}

export interface ProgramPhase {
  id: string;
  title: L;
  goal: L;
  /** 菜单：医生/患者从中勾选，不是“必须全做” */
  options: { exerciseId: string; defaultDose: StructuredDose; note?: L }[];
  /**
   * 进阶“讨论条件”：满足时 App 只提示“可以和医生讨论是否进阶”，不自动进阶。
   * 条件本身需过审，并在界面标注“产品约定的参考条件”。
   */
  discussProgressionWhen: L;
}

export interface StopCondition {
  /** 引用 RED_FLAG_MAP 的 id；或 local 条件 */
  redFlagId?: string;
  local?: L;
  action: 'stopAndRest' | 'contactClinician' | 'sameDay' | 'emergency';
}

export interface ContentReview {
  status: 'draft' | 'evidenceChecked' | 'clinicianApproved';
  /** 审核记录路径，如 audits/programs-2026-xx/README.md */
  record?: string;
  reviewer?: string;              // 执业人员身份描述（不必实名）
  date?: LocalDate;
}

/** 用户启用某个模板时存下的快照，模板后续改版不会静默改变用户方案 */
export interface ProgramEnrollment extends Base {
  conditionId: Uuid;
  templateId: string;
  templateVersion: number;
  currentPhaseId: string;
  /** 用户（最好在医生确认后）从菜单中选择的项目，生成 provenance='templateDefault' 的 Prescription */
  selected: Prescription[];
  /** 是否由医生看过并认可这份选择（交接单显示） */
  clinicianReviewed: boolean;
}

// ---------- 日志 ----------
export interface DailyLog extends Base {
  date: LocalDate;
  conditionId: Uuid;
  /** 0–10 NRS；可以只记一次 */
  painNow?: number;
  /** 次日反应：在第二天首次打开时问一次“昨天练完今天怎样” */
  nextDayResponse?: 'better' | 'same' | 'worse';
  items: {
    prescriptionId: Uuid;
    /**
     * 医生剂量为“每天 N 次”时记录完成了几次（默认一键 = 1 次，可再点加一）；
     * status 由 timesDone 与 timesPerDay 推导：≥N → done，>0 → partial
     */
    timesDone?: number;
    status: 'done' | 'partial' | 'skipped';
    /** 不适：一键标记，可选部位与说明 */
    discomfort?: { level: 'mild' | 'stopped'; note?: UserText };
  }[];
  /** 当天触发的停止条件 / 复查勾选 */
  stopEvents?: { redFlagId?: string; localText?: string; at: ISODateTime }[];
  note?: UserText;
}

/** 低频功能指标（建议每周或每两周），MVP 推荐 PSFS；授权待核实 */
export interface FunctionCheck extends Base {
  date: LocalDate;
  conditionId: Uuid;
  instrument: 'psfs' | 'custom';
  /** PSFS：患者自选 3–5 项活动，0–10 分 */
  items: { activity: UserText; score: number }[];
}

/** 每周复查（红旗再确认） */
export interface WeeklyRecheck extends Base {
  date: LocalDate;
  conditionId: Uuid;
  checkedFlagIds: string[];   // 勾选的；空数组 = 用户主动确认“以上都没有”
}

/** 下次复诊要问的问题；冲突项会自动生成一条 */
export interface Question extends Base {
  conditionId?: Uuid;
  text: UserText;
  origin: 'user' | 'conflict' | 'notMentioned' | 'stopEvent' | 'progression';
  answered?: { visitId: Uuid; answer?: UserText };
}

// ---------- 交接摘要（不存储，按需从以上数据计算） ----------
export interface HandoffSummary {
  generatedAt: ISODateTime;
  lang: 'zh' | 'en' | 'ja';
  range: { from: LocalDate; to: LocalDate };
  profile: Pick<Profile, 'displayName' | 'birthYear' | 'otherConditions' | 'medications' | 'allergies'>;
  conditions: {
    condition: Condition;
    visitsTimeline: Visit[];                     // 按日期排序
    activePrescriptions: Prescription[];
    activeRestrictions: Restriction[];
    pendingConflicts: Conflict[];
    adherence: { weekStart: LocalDate; planned: number; done: number; partial: number }[];
    pain: { weekStart: LocalDate; min?: number; max?: number; mean?: number; n: number }[];
    discomfortByExercise: { exerciseId: string; count: number; stoppedCount: number }[];
    stopEvents: DailyLog['stopEvents'];
    functionChecks: FunctionCheck[];
    openQuestions: Question[];
  }[];
  /** 数据完整性说明：记录天数 / 总天数，避免“没记录”被读成“没疼” */
  coverage: { daysLogged: number; daysInRange: number };
}
```

### 3.1 存储（IndexedDB）

- 数据库名 `painmap-journal|<scope>`；object stores：`profile`、`conditions`、`visits`、`enrollments`、`dailyLogs`（索引 `[conditionId, date]`）、`conflicts`、`functionChecks`、`rechecks`、`questions`、`attachments`（Blob）、`meta`（schemaVersion、上次导出时间）。
- 依赖：建议不引入 ORM；可考虑极小的 `idb` 包装（决策点 D7），或自写约 100 行的 Promise 封装。
- 启动时调用 `navigator.storage.persist()`，结果存入 `meta`；`navigator.storage.estimate()` 显示用量（附件会占空间）。

### 3.2 Schema 版本与迁移

- 两个版本号分开：**IndexedDB `version`**（结构：store/索引变化）与 **数据 `schemaVersion`**（字段语义变化）。
- 迁移写成纯函数 `migrations[n]: (data: ExportV<n>) => ExportV<n+1>`，**IndexedDB 升级和导入旧备份走同一套迁移函数**，只维护一份逻辑。
- 每个版本保留一份 fixture（`tests/fixtures/journal-v1.json` …），测试“任意旧版 → 最新版”结果一致。
- 迁移前自动把旧数据导出为一份内存快照；迁移失败时回滚并提示用户先下载这份快照（真正写文件需用户点击）。
- `onversionchange`：关闭连接，显示“应用已更新，请刷新”；`onblocked`：提示关闭其他标签页。

### 3.3 导出 / 导入格式

```ts
export interface JournalExport {
  format: 'painmap-journal';
  formatVersion: number;            // = schemaVersion
  exportedAt: ISODateTime;
  appBuild: string;                 // SW 的 __VERSION__ 或 package 版本
  /** 引用到的库内容版本，便于将来动作改名后追溯 */
  contentRefs: { exerciseIds: string[]; redFlagIds: string[]; templates: { id: string; version: number }[] };
  data: {
    profile?: Profile; conditions: Condition[]; visits: Visit[]; enrollments: ProgramEnrollment[];
    dailyLogs: DailyLog[]; conflicts: Conflict[]; functionChecks: FunctionCheck[]; rechecks: WeeklyRecheck[]; questions: Question[];
  };
  /** 附件单独打包（决策点 D3）：MVP 不随 JSON 导出，或以 base64 内嵌并提示文件变大 */
  attachments?: { id: Uuid; mime: string; base64: string }[];
}
```

- 文件名：`painmap-journal-YYYY-MM-DD.json`。导出是用户点击触发的本地下载（`Blob` + `<a download>`），不经网络。
- 导入流程：解析 → 校验（结构、ID 引用存在、日期格式）→ 迁移 → **预览**（新增 / 更新 / 冲突条数）→ 用户选“合并”（按 `id` + `updatedAt` 取新、`deletedAt` 传播）或“全部替换” → 写入前自动生成当前数据快照。
- 引用到库中已不存在的 `exerciseId`（理论上不应发生，见 3.5）：保留记录，显示“已下线的动作（id）”。
- 加密导出（AES-GCM + PBKDF2，WebCrypto）为可选项，决策点 D4。风险：忘记口令 = 备份作废。

### 3.4 交接单输出

- 交接单是一个专用打印样式页面（`@media print`），用户用浏览器“打印 / 存为 PDF”。不引入 PDF 库。
- 另提供“复制为纯文本”，便于粘贴到微信 / LINE / 邮件（发送动作由用户自己完成）。

### 3.5 ID 稳定性（新增约束）

- `exerciseId`、`redFlagId`、`regionId`、`templateId` 一旦出现在用户数据中就是外键。
- 新增测试：维护一份 `tests/fixtures/frozen-ids.json`，断言其中每个 ID 仍存在于库中；新 ID 只增不删。下线动作改为 `deprecated: true`（需给 `Exercise` 加可选字段，第 3 阶段再做）。
- 现有 `tests/authorityAudit*.test.ts` 等测试锁定的是措辞，不锁 ID，两者不冲突。

### 3.6 本地数据丢失的对策（汇总）

| 场景 | 对策 |
|---|---|
| 部署地址变化（换域名 / 换路径 / 从 github.io 迁到自有域名） | **上线前锁定一个长期 origin**（决策点 D2）；如必须迁移，旧站点保留一个“导出数据”页面至少 6 个月 |
| `<user>.github.io` 下多个项目同 origin | 用独立域名或独立子域；否则同 origin 的其他页面可读写本库。**试用期（D2 暂缓）**：部署在 `raymondsing1984.github.io/pain-map-public/` 时，该账号下不要再开其他 Pages 项目；将来迁到独立域名时，试用者需“旧地址导出 → 新地址导入”，所以导出导入必须从第一天起可靠 |
| 浏览器清除存储 / iOS 对网站存储的清除策略（待真机核实） | `storage.persist()`；首页常驻“上次备份：N 天前”；超过 7 天提示导出；建议 iOS 用户添加到主屏幕 |
| iOS 主屏幕 PWA 与 Safari 存储不互通（待真机核实） | 首次进入康复模块时检测 `display-mode: standalone`，提示“请固定在一个入口使用；换入口前先导出” |
| 隐私 / 无痕模式 | 检测存储失败时明确告知“本模式下数据不会保存” |
| 换手机 | 导出 → 传输（用户自行）→ 导入 |

### 3.7 多语言策略

| 内容 | 策略 |
|---|---|
| 康复模块界面文字 | `src/journal/ui.ts`，三语 `L`/`LList`，纳入 `validateI18n` 测试 |
| 方案模板 | 三语 `L`/`LList`，与 `exercises.ts` 同样的逐条三语对照审核 |
| 动作名称、步骤 | 运行时从库取，交接单可按所选语言输出 |
| 用户自由文本 | 不翻译，原样输出，标注“患者原文（中文）”等；类型 `UserText` 不使用 `zh/en/ja` 键 |
| 结构化字段（剂量、日期、疼痛分数） | 按交接单语言格式化，天然跨语言 |
| 翻译需求 | 可提供“复制交接单 + 翻译提示词”给用户自行粘贴到 AI（沿用 `prompt.ts` 模式），并醒目提示“这会把你的健康记录发给第三方服务”（决策点 D9） |

---

## 4. 导航与界面结构

### 4.1 顶层导航

```
[ 今日 ]  [ 档案 ]  [ 记录 ]  [ 交接单 ]        右上：语言 / ⋯（备份、设置、疼痛自查入口）
```

- 底部 tab（手机）/ 顶部 tab（桌面）。原分诊流程作为独立入口保留：首次打开且没有任何档案时，首页给两个大按钮——“我哪里痛，想先了解”（分诊）与“我已看过医生，记录康复”（康复）。有档案后默认进“今日”。
- 分诊结果页底部加一个按钮“为这个问题建立康复档案”，把部位与红旗勾选写入 `Condition.triageSnapshot`，标明“这不是诊断”。

### 4.2 关键屏幕（文字线框）

**① 首次进入康复模块：同意页**（持久同意，带版本号）
- 三段话：这是什么（你的康复记录本）、不是什么（不制定、不修改治疗方案；医生意见优先）、数据在哪里（只存在这台设备的这个浏览器，丢了找不回，请定期备份；试用期网址以后可能更换，换网址时需要先导出再导入）。
- 一个勾选“我明白数据只在本机，需要自己备份” + 按钮“开始”。

**② 新建档案（向导，3 步，每步可跳过）**
1. 问题名称 + 部位（复用人体图 `BodyMap`，只选部位）
2. 最近一次就诊：日期、医生类型、诊断原话（可后补）
3. 医生让你做的练习：从库中搜索/按部位筛选 → 选中 → 剂量选择器（组 × 次 / 保持秒 / 每天几次 / 每周几天）→ “医生原话”（可选）。找不到的动作 → “库里没有，自己描述”。

**③ 今日**
```
左膝骨关节炎 · 今天 10/20
┌ ⚠ 医生限制（B 医生 10/12）：暂不深蹲、上下楼用扶手      ← 永远置顶
├ 待澄清 1 项：A 医生让做“扶稳浅蹲”，B 医生说暂不深蹲 → 已暂停，已加入复诊问题
├ [动作卡] 股四头肌静力收缩   医生剂量：10 次 × 2 组 · 每天 2 次
│   [✓ 完成] [½ 部分] [跳过]   [这个动作不舒服]
├ [动作卡] 坐姿伸膝 ...
├ 现在的疼痛 0 ─────●───── 10
└ 练习中出现以下情况立即停止：…（停止条件，折叠显示要点）
```
- 一屏完成；默认动作卡折叠，只显示名称 + 剂量 + 三个按钮；展开后是现有 `ExerciseItem`。
- “这个动作不舒服”→ 二选一“有点不舒服 / 不得不停下”→ 若“停下”，显示停止条件全文与“需要就医吗？”的快速自查（引用红旗）。
- 次日首次打开时顶部一行：“昨天练完，今天感觉？更好 / 差不多 / 更差”。

**④ 档案**
- 问题列表 → 详情：就诊时间线（纵向，每次就诊一张卡：医生、诊断原话、限制、处方、下次复诊）；被取代的处方灰显并标“已由 X 日指示取代”；冲突项用红色连线标出两条指示。
- “记录一次新就诊”：把之前仍有效的**处方和限制**逐条过一遍——“继续 / 改了 / 停了 / 这次医生没提到”（`PreviousItemReview`），避免新旧指示并存不明。“没提到”是换医生时最常见的情况：旧条目保持有效，并自动生成一条复诊问题，不强迫用户猜。这一步可整体跳过（存为草稿，稍后补），不强求。
- 同一页末尾一个可选问题：“上次的交接单给这位医生看了吗？看了 / 没看 / 没带 / 没有交接单”，可跳过，不追问（`Visit.handoffShown`，试用观察用）。

**⑤ 记录**
- 周视图：每天一个小格（完成度颜色 + 疼痛数字），点开看详情；可补录过去 7 天。
- 趋势：每周疼痛（最小 / 最大 / 平均）+ 完成率，简单折线 / 柱状，不做预测。
- 每周一次“复查卡片”：功能评分（PSFS 3 项）+ 红旗复查清单（5.3 节）。

**⑥ 交接单**
- 选择：问题、时间范围（默认“上次就诊至今”）、输出语言。
- 预览一页 A4：
  1. 抬头：姓名（可空）、出生年、生成日期、“本资料由患者自行记录，未经医生核实”
  2. 问题与诊断时间线（日期 · 医生类型 · 诊断原话）
  3. 当前在做的练习（动作名 · 剂量 · 开始日期 · 由谁开具）
  4. 执行情况：每周完成率、记录覆盖天数
  5. 疼痛趋势（每周 min/mean/max，小图 + 数字）
  6. 不适或被迫停止的动作（次数）
  7. 停止事件 / 红旗复查勾选记录
  8. 功能评分变化
  9. 待澄清的冲突与患者问题清单
- 按钮：打印 / 存为 PDF；复制纯文本。

### 4.3 低录入负担设计

- 默认值：剂量选择器默认填库中 `dose` 的常见值？**不建议**——会被误认为医生剂量。改为空白 + “医生没说具体剂量”选项，此时显示库的通用说明并标“通用参考”。
- 就诊录入允许保存草稿（`Visit.draft`），在“今日”顶部提示“上次就诊记录还没补完”。
- 不要求每天都记疼痛；交接单用“覆盖天数”诚实呈现缺失。
- 不做打卡连续天数、徽章（断档后清零会让人放弃，且有“越多越好”的错误暗示）。
- 提醒：生成 `.ics`（每天固定时间的重复事件）由用户导入系统日历；无后端时不承诺推送通知。

---

## 5. 安全与合规设计

### 5.1 优先级规则（写进代码与文案）

从高到低：

1. **停止 / 就医条件**（红旗、练习中停止条件）——任何时候都优先，触发即暂停方案。
2. **当前有效的医生指示**（用户录入、未被取代、无冲突的 Visit 内容）。
3. **待澄清的冲突**——默认暂停相关动作，除非用户作出并记录了选择。
4. **方案模板默认值**（第 3 阶段）——只在医生没有给出对应内容时作为参考显示，且标注“模板参考，不是医生指示”。
5. **库通用内容**（动作的通用剂量、练习前必读）。

实现：纯函数 `resolveToday(conditions, visits, enrollments, date) → { items, restrictions, pausedItems, notices }`，附完整单元测试；任何界面都不自行拼装规则。

### 5.2 冲突指示的时间线展示

冲突**只有两个来源**，系统从不读自由文本做推断：

1. **用户标记**（MVP 主要来源）：新就诊逐条确认时，或在档案里任意两条有效指示上点“这两条矛盾”，生成一条 `Conflict`。典型例子：A 医生开了“扶稳浅蹲”，B 医生的限制写“暂不深蹲”，用户自己判断两者矛盾。
2. **机械检测**（只此一类）：同一 `conditionId` 下同一 `exerciseId` 同时有两条 `active` 处方且剂量不同。正常走逐条确认（选“改了”会把旧条目置为 superseded）就不会出现；它只在用户跳过确认、后来又补录时出现，作为兜底。
3. 第 3 阶段：限制标签与动作元数据冲突（需审定，不在试用范围）。

“这次医生没提到”**不是冲突**：旧条目保持有效 + 一条复诊问题。

- 展示：时间线上两张就诊卡之间画连线，写“X 日 A 医生：……；Y 日 B 医生：……”，不写谁对。
- 用户可选：执行 A / 执行 B / 两者都暂停，必须勾选“已向医生确认”或“未确认”，记录在 `ConflictResolution`，交接单显示。
- 默认（用户未选）：涉及的处方在“今日”暂停（限制照常置顶，限制从不因冲突被暂停——宁严勿松），并生成一条复诊问题。

### 5.3 红旗在康复期的改造

| 用途 | 设计 | 复用 |
|---|---|---|
| 练习中停止条件 | 每个动作卡和“今日”底部显示；来源 = `UI.exerciseRules` 中的停止项 + 模板 `stopConditions` | `ui.ts:276` 起的 `exerciseRules`；注意审计已指出“≤3/10”等数值“继续待补证”（原 10-19 初筛记录第 3 条，已删除；逐条溯源同样未找到“≤3/10”的出处，见 `audits/evidence-trace-2026-10-20/README.md`），界面需保留“通用参考”字样，医生给了 `painCeiling` 时以医生为准 |
| 每周复查 | 按问题部位选一组红旗短标题（`FLAG_SHORT`）让用户勾选或“以上都没有” | 腰：`caudaEquina`、`rapidWeakness`、`neuroDeficit`、`nightPain`、`systemic`、`spinalInfection`、`spinalMets`、`cancerHistory`；膝：`dvt`、`hotJoint`、`kneeInjury`、`softTissueInfection`、`coldLimb`（ID 均已确认存在于 `redFlags.ts` / 区域列表；**具体选哪些需审核**） |
| 触发后行为 | `gatesGeneralInfo` 为真（emergency/sameDay）→ 方案整体暂停，“今日”只显示警报（复用抽出的 `FlagAlert`），直到用户记录一次新就诊或主动选择“已就医，医生允许继续”（记录在案）；urgent → 显示“尽快就医”横幅，不暂停 | `flagState.ts:143` |
| 疼痛趋势提示 | 产品方 2026-10-23 定：按日期排列的已回答记录中，连续 2 次“次日更差”（“更好 / 差不多”打断，没回答的日子不打断，不限间隔）→“今日”显示提醒卡，转述练习须知（第二天早晨不应更痛、加重时停止、持续或加重的疼痛应就医）并请用户联系医生；交接单标出这段日期。**不暂停、不自动减量**。之后回答“更好 / 差不多”或在最后一次“更差”之后记录新就诊，提醒消失。疼痛周均值上升暂不做 | 次数为产品约定，没有来源；界面和交接单都写明“本应用设定的提醒条件，不是指南规定”。`logic.ts` 的 `NEXT_DAY_WORSE_STREAK` / `nextDayWorseTrend` |

不复用 `flagState.ts` 的 `reconcile/recheck` 状态机：康复期没有“改部位导致重新确认”的场景。

### 5.4 免责声明文案方向

- 核心句（三语）：“这个工具帮你记录和执行医生给你的康复安排，并把记录整理给下一位医生。它不会诊断、不会制定或修改治疗方案。与医生意见不同时以医生为准；不同医生意见不一致时，请向医生确认。”
- 数据句：“你的记录只保存在这台设备的这个浏览器里，我们看不到，也无法帮你找回。请定期备份。”
- 交接单抬头：“本资料由患者自行记录，未经医生核实。”
- 不使用：“个性化方案”“AI 康复师”“推荐你做”“已为你调整”。

### 5.5 合规边界（三地，均需法务确认）

| 地区 | 可能相关的规定（名称待核实） | 本设计的位置 |
|---|---|---|
| 中国 | 《医疗器械监督管理条例》及 NMPA 关于医疗器械软件 / 移动医疗器械的注册审查指导原则（待核实具体名称与版本）；《个人信息保护法》将医疗健康信息列为敏感个人信息 | 记录、展示、整理患者自己输入的医生指示，不对诊断给出处理意见 → 倾向于非医疗器械（待法务）。全部数据本地、运营方不接触 → 个保法上运营方不处理该信息（待法务）。根据诊断输出方案、自动调整剂量 → 风险显著上升 |
| 日本 | 《医薬品医療機器等法》中的“プログラム医療機器”；厚生劳动省关于程序是否属于医疗器械的判断指南（待核实名称与年份）；《個人情報保護法》中的“要配慮個人情報” | `HANDOFF.md:148` 已指出“根据症状给出诊断结论或站内 AI 建议”可能涉及薬機法。本设计的“记录医生指示 + 执行 + 交接”与“健康管理 / 记录”类更接近（待法务）；模板自动进阶要避免 |
| 美国 | FDA 关于 general wellness 产品、device software functions / mobile medical apps 以及 clinical decision support 软件的指南（待核实具体版本）；FTC Health Breach Notification Rule（适用于个人健康记录类产品，待核实是否适用于纯本地应用）；州法如华盛顿州 My Health My Data Act（待核实） | 帮助已确诊患者记录、追踪、与医生沟通且不给具体治疗建议的功能，传统上属于 FDA 不优先监管的范围（待核实原文）。纯本地、无数据收集降低 FTC/州法风险，但不等于豁免 |

**明确不做（红线）：**

1. 不用 AI（站内或站外）根据诊断生成、调整、补全方案；AI 提示词只允许“帮我整理问题 / 翻译交接单”。
2. 不根据疼痛或完成情况自动进阶、自动减量、自动换动作。
3. 不从用户自由文本中解析限制并据此隐藏动作（误解析的后果比不解析更糟）。
4. 不提供“诊断 → 方案”的自动匹配；模板启用必须由用户手动选择，并提示“请让医生看过再开始”。
5. 不收集、不上传任何数据；不加统计脚本到康复模块（`HANDOFF.md:152` 已提醒不要记录健康信息）。
6. 不覆盖术后康复（ACL 重建、关节置换等）——这些必须按手术医生的专属方案。
7. 不涉及药物剂量（延续现有原则）。

---

## 6. 内容与审校

### 6.1 方案模板的审定流程（沿用 audits 机制）

现有机制（`audits/README.md`、`audits/evidence-trace-2026-10-20/`、`scripts/verify-evidence.ts`；10-19 的书籍初筛记录与脚本已于 2026-10-21 删除）：内容快照（SHA-256）→ 分批 → 每条记录列出主张 → 检索来源 → 状态（部分支持 / 需人工判断 / 未找到依据 / 矛盾）→ 代理复核 → 完整性校验脚本。其明确边界：**“医学内容批准数保持 0”**。

模板沿用并加两步：

1. **起草**：`src/data/programs.ts`，`review.status = 'draft'`；每个阶段的每个主张（适用人群、动作选择、默认剂量、进阶讨论条件、停止条件）拆成独立条目。
2. **证据核对**：沿用 `prepare-evidence-*` / `validate-evidence-*` 流程；每条引用按项目约定逐条核实（Crossref 标题/期刊/年份 + 原文推荐条目），核实不了的写“待核实”。通过后 `evidenceChecked`。
3. **三语一致性**：导出（扩展 `scripts/export-content.ts`）→ 逐条对照。
4. **执业人员审定（新增，硬性门槛）**：至少一名康复医师或物理治疗师通读并签署意见，存档到 `audits/programs-<date>/`；通过后 `clinicianApproved`。
5. **构建门槛**：测试断言生产构建中只包含 `clinicianApproved` 的模板（`draft` 只在开发环境显示）。

### 6.2 首批两个诊断建议

仓库中的缺口清单：`audits/gap-knee-lowback.md`（原始评估）与 `audits/medical-gap-fill-2026-10-20.md`（已实施的补充）。据此：

**模板 1：非特异性腰痛（医生已排除特异性病因），非术后**

- 理由：指南最成熟；仓库已有动作较全；分诊模块已覆盖腰部红旗。
- 可引用的现有动作（ID 已确认存在）：`walking`、`abdominalBrace`、`modifiedSidePlank`、`birdDog`、`bridge`、`pelvicTilt`、`catCow`、`kneeToChest`、`heat`。
- 不纳入：缺口清单中的 L1 反复后伸（McKenzie）——需方向偏好评估；L8 神经滑动——证据弱（与补充记录一致）。
- 进阶讨论条件：只写“可与医生讨论”的原则性条件，具体数值属于产品约定，须审定。

**模板 2：膝骨关节炎（医生已诊断），非术后**

- 选 OA 而不是髌股痛的理由：OA 指南对“力量 + 有氧 + 教育”的核心地位共识较强，且目标人群（中老年、长期康复、多次复诊）与“跨医生连续性”最匹配；髌股痛可作为后续模板。（决策点 D6）
- 可引用的现有动作：`quadSet`、`seatedKneeExtension`、`straightLegRaise`、`sitToStand`、`miniSquat`、`hamstringCurl`、`stationaryCycling`、`walking`、`clamshell`、`sideLegRaise`、`singleLegBalance`。
- 不纳入：K3 上台阶（补充记录中未加入，跌倒风险需评估）、K8 髌腱病大负荷训练。
- 前提：活跃动作已补逐条出处，但标注不等于临床批准；模板仍需按适用人群及处方审核，暂停动作不得进入新模板。

### 6.3 每个模板需要的证据来源类型

| 类型 | 用途 | 本次已用 Crossref 核对元数据的例子（只核对了标题/期刊/年份，**未核对具体推荐条目**） |
|---|---|---|
| 临床实践指南（物理治疗 / 康复专业） | 运动类别、适用人群 | George SZ 等，JOSPT 2021 腰痛修订版，doi:10.2519/jospt.2021.0304；Willy RW 等，JOSPT 2019 髌股痛，doi:10.2519/jospt.2019.0302 |
| 临床实践指南（医学会 / 国家机构） | 治疗优先级 | Qaseem A 等，ACP 2017 腰痛，Ann Intern Med，doi:10.7326/M16-2367；Bannuru RR 等，OARSI 2019，Osteoarthritis Cartilage，doi:10.1016/j.joca.2019.06.011；Kolasinski SL 等，ACR/AF 2019 OA 指南，Arthritis Care Res 2020，doi:10.1002/acr.24131；NICE NG59、NG226（仓库 `guidance.ts` 已引用，本次未重新核对原文） |
| 系统评价 | 运动疗法整体效果 | Hayden JA 等，Cochrane 2021 慢性腰痛运动疗法，doi:10.1002/14651858.CD009790.pub2；Fransen M 等，Cochrane 2015 膝 OA 运动，doi:10.1002/14651858.CD004376.pub3 |
| 已验证的结构化方案（参考形态，不照搬） | 阶段划分与进阶思路 | Skou ST、Roos EM，GLA:D，BMC Musculoskelet Disord 2017，doi:10.1186/s12891-017-1439-y；Pocovi NC 等，WalkBack RCT，Lancet 2024，doi:10.1016/S0140-6736(24)00755-4 |
| 患者教育材料（动作形式核对） | 动作描述 | 仓库补充记录中的 CUH NHS、AAOS OrthoInfo 页面（本次未重新访问） |
| 中国 / 日本本地指南 | 当地医生认可度、交接单可信度 | 中国腰痛 / 膝 OA 相关诊疗或康复指南、日本整形外科学会腰痛诊疗指南、膝 OA 指南——**名称、版本、年份均待核实** |
| 功能量表 | `FunctionCheck` | PSFS（患者特异性功能量表）——**使用授权待核实**；KOOS、ODI、WOMAC 等的授权与费用**待核实**（部分量表需要许可，MVP 不内置） |

---

## 7. MVP 分阶段路线图

工作量按“一名熟悉本仓库的开发者 + AI 辅助”估计，人日为粗估。

### 阶段 0：决策与准备（1–2 人日）

- 拍板第 9 节的决策点，尤其 D1、D2。
- 修正文档中的过时数字（README / HANDOFF），确认部署分支。
- 新增 ID 冻结测试（3.5）。
- 验收：决策记录写入本文档；`npm test` 通过。

### 阶段 1：外壳重构 + 医嘱本 + 今日 + 交接单 + 备份（12–18 人日）

| 工作项 | 估计 |
|---|---|
| App 拆分为外壳 + `TriageFlow`，hash 路由，`FlagAlert` 抽出，懒加载 | 2–3 |
| 存储层（IndexedDB 封装、scope 化库名、`persist()`、`onversionchange`、内存适配器） | 2–3 |
| 档案 / 就诊 / 处方录入（含动作选择器、剂量选择器、草稿） | 3–4 |
| 今日页（`resolveToday` 纯函数、动作卡复用、一键记录、次日反应） | 2–3 |
| 交接单（计算函数、打印样式、纯文本复制、语言独立） | 2–3 |
| 导出 / 导入（校验、迁移框架 v1、预览、合并/替换） | 1–2 |
| 三语 UI 文案 + 同意页 | 1 |

验收标准：
- 离线状态下可完成：建档 → 录入一次就诊（2 个处方）→ 连续 3 天记录 → 生成交接单 → 打印预览为一页 A4（中/英/日各一次）。
- 导出后清空站点数据 → 导入 → 数据逐字段一致（自动化 + 真机各一次）。
- 新版本发布时，已打开的旧标签页不会损坏数据（手工用 `serve-subpath.mjs` 验证）。
- 分诊流程全部原有测试通过，行为无变化。
- 同 origin 两个路径部署（`/pain-map/`、`/other/`）数据互不可见。

测试计划：
- 单元：`resolveToday`（优先级、取代、草稿）、交接单计算（周汇总、覆盖天数、跨月、跨时区旅行的 LocalDate）、导入校验（坏 JSON、未来版本、悬空 ID）、合并规则（`updatedAt`、`deletedAt`）。
- 三语：`JOURNAL_UI` 纳入 `validateI18n`。
- 引用完整性：处方中的 `exerciseId` 测试数据必须存在；冻结 ID 测试。
- 渲染：交接单、今日页 `renderToStaticMarkup` 快照级断言（关键文字出现、免责抬头存在）。
- 存储：`fake-indexeddb`（若 D7 同意）跑升级与 `onversionchange`。
- 真机：iOS Safari、iOS 主屏幕 PWA、Android Chrome、桌面 Chrome/Edge；离线、长时间未打开后数据是否仍在（iOS 清除策略验证）。

### 阶段 2：安全层与追踪（6–9 人日）

- 每周复查（红旗短标题）+ 触发后暂停方案；疼痛趋势提示（只提示不调整）。
- 冲突处理（新就诊逐条“继续 / 改了 / 停了 / 没提到”（处方与限制），冲突时间线，`ConflictResolution`，问题清单自动生成）。
- 记录页（周视图、补录、趋势小图），`FunctionCheck`（PSFS，视授权）。
- `.ics` 提醒导出；备份提醒（“上次备份 N 天前”）。

验收：emergency/sameDay 勾选后“今日”只显示警报；冲突默认双暂停且出现在交接单；`resolveToday` 的每个优先级分支都有对应用例（在测试文件头部列出分支 ↔ 用例对照表；如需工具统计覆盖率，须新增 `@vitest/coverage-v8`，并入 D7）。

### 阶段 3：方案模板（开发 5–8 人日 + 内容与审定 3–6 周日历时间）

- `programs.ts` 数据结构、模板选择（菜单）、`ProgramEnrollment` 快照、版本提示、限制标签与动作元数据（均需审定）。
- 两个模板的起草、证据核对、三语、执业人员审定。
- 构建门槛：只有 `clinicianApproved` 进入生产构建。

验收：每条模板主张都有审核记录；生产构建中不存在 `draft` 模板（测试）；模板默认值在界面与交接单中均标为“模板参考”。

**若找不到执业人员审定，阶段 3 不上线**，产品停留在阶段 2 仍然完整可用。

### 阶段 4（可选）

加密导出、附件照片、交接单翻译提示词、髌股痛 / 颈痛等更多模板。

### 风险与未决问题清单

1. iOS 存储清除策略与 PWA/Safari 存储隔离的当前行为——需真机验证（影响 3.6 全部对策的力度）。
2. 三地法规条文——全部待法务；尤其“模板 + 进阶讨论条件”是否越线。
3. 功能量表授权（PSFS 等）。
4. 交接单是否真的被医生接受——建议阶段 1 后找 2–3 位康复医生 / 治疗师看样例（不需要真实患者数据）。
5. 当前 48 个活跃动作均有逐条标注，但审计中医学批准数仍为 0——模板阶段的内容前置工作量可能被低估。
6. ~~审计所用书籍来源的合法性（见 1.2）~~：2026-10-21 已删除书籍来源。
7. 部署分支 `main` 与本地 `master` 不一致——确认部署实际在用哪个分支。
8. 用户可能同时管理多个问题（腰 + 膝）——数据模型已支持，界面需验证不会过载。
9. 长期数据量：每天一条日志、几年也只有几千条，IndexedDB 无压力；附件照片是唯一的体积风险。

---

## 8. 与现有约定的一致性检查

- 不新增后端、账号、云同步、统计：符合 `HANDOFF.md:47`。
- 三语对象存放内容、逐条对照审核：模板沿用 `L`/`LList`。
- 医学内容由模型编写须外部复核：模板设置执业人员审定为硬门槛，比现有 v1.0（`HANDOFF.md:139` “未经执业医师或物理治疗师审阅”）更严格——这是有意为之，因为模板比科普资料更接近“方案”。
- 只用 Opus 做项目内审核、外部报告需逐条核实引用：本文引用均已核对元数据或标“待核实”。

---

## 9. 需要用户拍板的决策点

| # | 决策 | 我的建议 | 状态（2026-10-20） |
|---|---|---|---|
| D1 | MVP 是否改为“医嘱本 + 今日 + 交接单”，模板推迟到第 3 阶段 | 是 | **已采纳** |
| D2 | 锁定长期部署 origin（独立域名 / 子域，而不是共享的 `<user>.github.io`） | 上线前必须定；一旦有用户数据就不能再换 | 暂缓（试用期见 3.6） |
| D3 | 是否允许附加医生书面材料照片（仅本地） | 阶段 4 再做；MVP 只做文字 | 试用后再议 |
| D4 | 导出是否支持口令加密 | 可选项，默认不加密，提示风险 | 试用后再议 |
| D5 | 模板上线是否以执业康复人员审定为硬门槛 | 是；找不到审定人就不上线模板 | 暂缓（不做模板，不触发） |
| D6 | 膝部首个模板选膝骨关节炎还是髌股痛 | 膝骨关节炎 | 试用后再议 |
| D7 | 是否新增开发依赖 `fake-indexeddb`（测试）和运行依赖 `idb`（可选） | 测试依赖同意；运行时自写封装 | **试用需要**：实施前定 |
| D8 | 合规优先市场与法务预算（中国 / 日本 / 美国） | 先定一个主市场再做法务评估 | 暂缓 |
| D9 | 是否提供“复制交接单 + 翻译/整理问题”的 AI 提示词 | 可以，但只限翻译与问题整理，并附隐私警告；禁止“生成方案”类提示 | 试用后再议 |
| D10 | 功能量表是否在 MVP 中内置（PSFS） | 授权核实后再决定；MVP 可先只记疼痛与完成情况 | 试用不内置 |
| D11 | 交接单以外，是否要给医生一个“快速扫码查看”能力 | 不做（无后端，二维码容量不够，且引入分享风险） | 不做 |

---

## 10. 试用版实施范围（2026-10-20）

对象：身边朋友和家人，单设备使用，不公开发布。本节是第 7 节阶段 1–2 的裁剪版，冲突时以本节为准。

### 10.1 做 / 推迟

| 模块 | 试用版 | 推迟到试用后 |
|---|---|---|
| 外壳重构 | App 拆为外壳 + `TriageFlow`，hash 路由，`FlagAlert` 抽出，懒加载 | — |
| 存储 | IndexedDB 封装、scope 化库名、`persist()`、`onversionchange` / `onblocked`、内存适配器 | — |
| 档案 | **只支持一个问题**（数据模型保留多问题，界面先限一个） | 多问题并行 |
| 就诊 / 处方 / 限制 | 录入、草稿、逐条确认（含“没提到”）、`ItemStatus` | 附件照片（D3） |
| 今日 | `resolveToday`、动作卡、一键记录（含 `timesDone`）、次日反应、限制置顶 | — |
| 冲突 | 用户标记 + 兜底机械检测、时间线连线、`ConflictResolution`、自动复诊问题 | — |
| 安全层 | 练习中停止条件、每周红旗复查、emergency/sameDay 触发暂停、urgent 横幅、连续 2 次“次日更差”提醒 | 疼痛周均值趋势提示 |
| 交接单 | 计算函数、打印样式、纯文本复制、输出语言独立 | — |
| 导出 / 导入 | 导出；导入只支持“全部替换”（写入前自动快照）；保留 `formatVersion` 字段 | 合并导入、多版本迁移函数（等到 v2 结构变化时再写） |
| 备份提醒 | 首页常驻“上次备份：N 天前” | 超时弹窗 |
| 记录页 | 简单列表（按日倒序） | 周视图、趋势图、补录 7 天 |
| 其他 | — | `.ics` 提醒、PSFS（D10）、加密导出（D4）、AI 提示词（D9） |

粗估：9–13 人日（原阶段 1+2 为 18–27 人日）。

### 10.2 “不强求”原则

录入与交接单都不强求，试用版界面据此约束：

- 每天记录不是任务：不显示“今天还没记录”的红点或提醒，不统计连续天数；没记录的日子在交接单里如实显示为“未记录”。
- 新就诊的逐条确认可整体跳过（存草稿），草稿提示只在“今日”顶部显示一行，可关闭。
- 交接单是工具，不是流程：不提示“该生成交接单了”，就诊录入也不要求先生成交接单。
- 唯一保留的主动提示是**安全相关**（停止条件、每周复查、红旗触发）和**备份天数**（数据丢失不可恢复）。

### 10.3 试用观察（无统计脚本、自愿）

不加任何统计或上报（第 5.5 节红线 5）。观察来源只有三种，都由用户自愿：

1. `Visit.handoffShown`：新就诊页末尾的可选问题，可跳过。
2. **“复制试用摘要”按钮**（设置页）：生成一段只含计数、不含任何健康内容的文本，由用户自己决定是否发给产品方。内容限定为：使用天数、记录天数、就诊记录数、交接单生成次数、`handoffShown` 各选项次数、导出次数与上次导出距今天数、冲突数（已解决 / 未解决）、草稿跳过次数。不含部位、诊断、动作名、疼痛分数、自由文本。
   - 计数存在 `meta` store；“交接单生成次数”“导出次数”只计数、不记内容。
   - 测试：摘要文本生成函数为纯函数，断言输出中不出现任何 `UserText` 内容、`exerciseId`、`regionId`、疼痛数值。
3. 面谈：试用 2–4 周后逐个问四个问题（录入烦不烦、医生看不看交接单、有没有导出、“待澄清”看不看得懂），可请用户现场打开交接单一起看（不收集数据）。

### 10.4 试用版验收

- 离线可完成：建档 → 录入一次就诊（2 个处方 + 1 条限制）→ 记录 3 天 → 第二次就诊逐条确认（含一条“没提到”、一条标记冲突）→ 生成交接单，打印预览为一页 A4（中 / 英 / 日各一次）。
- 导出 → 清空站点数据 → 导入 → 数据逐字段一致（自动化 + 真机各一次）。
- 新版本发布时，已打开的旧标签页不会损坏数据（`serve-subpath.mjs` 手工验证）。
- 同 origin 两个路径部署数据互不可见。
- 分诊流程原有测试全部通过，行为无变化。
- 真机：试用者实际使用的设备至少各一台（预计 iOS Safari / 主屏幕 PWA、Android Chrome），包括“一周不打开后数据是否仍在”。

### 10.5 实施前要先处理

1. **部署分支**：`.github/workflows/deploy.yml` 只在推送到 `main` 时触发，而远端只有 `master`——目前推送不会自动部署。试用前确定是改 workflow 触发分支还是手动触发（`workflow_dispatch`）。
2. **D7**：是否加 `fake-indexeddb`（测试依赖）。
3. 确定试用地址后不再变动。
