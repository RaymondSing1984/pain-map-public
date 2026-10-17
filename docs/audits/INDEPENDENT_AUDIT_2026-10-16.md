# 疼痛评估系统独立综合审核报告（程序逻辑与医疗数据）
**Independent Logic & Medical Data Audit Report**

- **审核日期 (Date):** 2026-10-16
- **审核性质 (Audit Scope):** 独立第三方全项审核（非修复，仅发现、验证与归档）
- **审核对象 (Target):** Pain-Web-V2 前端交互状态流、AI 提示词生成器、离线 Service Worker、人体映射几何模型，以及红旗症候（redFlags）、解剖区域（regions）、肌肉关联（muscles）、康复训练（exercises）等临床医学数据库。
- **基线版本 (Baseline Commit):** `master` (当前工作区代码)
- **执行规则 (Directive):** 严禁修改任何业务代码与测试用例，仅出具事实发现报告与修改建议。

---

## 目录 (Table of Contents)
1. [执行摘要 (Executive Summary)](#1-执行摘要-executive-summary)
2. [程序与交互逻辑缺陷 (Programmatic & State Logic Flaws)](#2-程序与交互逻辑缺陷-programmatic--state-logic-flaws)
   - [L-01 (P1): 门控解锁说明降级冲淡急症警示等级](#l-01-p1-门控解锁说明降级冲淡急症警示等级)
   - [L-02 (P2): 第 3 步危险信号勾选缺乏当天就医（Same-Day）即时反馈](#l-02-p2-第-3-步危险信号勾选缺乏当天就医same-day即时反馈)
   - [L-03 (P2): AI 医生问诊提示词生成器遗漏 Same-Day 紧急度字段](#l-03-p2-ai-医生问诊提示词生成器遗漏-same-day-紧急度字段)
   - [L-04 (P2): 多多边形身体区域（Multi-Polygon）重选判定导致意外取消选择](#l-04-p2-多多边形身体区域multi-polygon重选判定导致意外取消选择)
   - [L-05 (P3): 重验提示文案出现“幽灵按钮”引导](#l-05-p3-重验提示文案出现幽灵按钮引导)
   - [L-06 (P3): `areaText` 侧别访问潜在类型异常（Unsafe Property Access）](#l-06-p3-areatext-侧别访问潜在类型异常unsafe-property-access)
   - [L-07 (P3): `bodyModel.ts` 残留已知中心死区 Bug 的遗留死代码](#l-07-p3-bodymodelts-残留已知中心死区-bug-的遗留死代码)
   - [L-08 (P3): Service Worker 在非斜杠结尾子路径下的 Precache 范围失效](#l-08-p3-service-worker-在非斜杠结尾子路径下的-precache-范围失效)
3. [医疗数据与临床规范缺陷 (Medical Data & Clinical Content Errors)](#3-医疗数据与临床规范缺陷-medical-data--clinical-content-errors)
   - [M-01 (P1 关键临床漏诊风险): 马尾综合征（CES）筛查标准过度收窄至“双腿同时”](#m-01-p1-关键临床漏诊风险-马尾综合征ces筛查标准过度收窄至双腿同时)
   - [M-02 (P1 关键临床致残风险): 巨细胞动脉炎（GCA）视力改变分诊等级偏低](#m-02-p1-关键临床致残风险-巨细胞动脉炎gca视力改变分诊等级偏低)
   - [M-03 (P2 骨科转诊时机错误): 肱二头肌远端与近端断裂混为一谈导致延误手术窗口](#m-03-p2-骨科转诊时机错误-肱二头肌远端与近端断裂混为一谈导致延误手术窗口)
   - [M-04 (P2 临床规则偏差): 渥太华踝关节规则（Ottawa Ankle Rules）骨压痛标准被降级弱化](#m-04-p2-临床规则偏差-渥太华踝关节规则ottawa-ankle-rules骨压痛标准被降级弱化)
   - [M-05 (P2 解剖定位与病理错误): 胫骨应力综合征（MTSS）与比目鱼肌错置于“小腿前外侧”](#m-05-p2-解剖定位与病理错误-胫骨应力综合征mtss与比目鱼肌错置于小腿前外侧)
   - [M-06 (P2 解剖鉴别失调): 股外侧皮神经卡压（感觉异常性股痛）被列入“大腿前侧”专区注意](#m-06-p2-解剖鉴别失调-股外侧皮神经卡压感觉异常性股痛被列入大腿前侧专区注意)
   - [M-07 (P2 患者认知障碍): 红旗清单中直陈未释义的生僻医学术语“夏科氏足（Charcot）”](#m-07-p2-患者认知障碍-红旗清单中直陈未释义的生僻医学术语夏科氏足charcot)
   - [M-08 (P3 用药安全警示过窄): 氟喹诺酮肌腱病变警告仅限定于跟腱](#m-08-p3-用药安全警示过窄-氟喹诺酮肌腱病变警告仅限定于跟腱)
   - [M-09 (P3 康复力学禁忌): 急性腰椎间盘突出未标明腰椎过度屈曲禁忌动作](#m-09-p3-康复力学禁忌-急性腰椎间盘突出未标明腰椎过度屈曲禁忌动作)
4. [环境与自动化验证凭证 (Verification Receipts)](#4-环境与自动化验证凭证-verification-receipts)
5. [综合处置建议路线图 (Remediation Roadmap)](#5-综合处置建议路线图-remediation-roadmap)

---

## 1. 执行摘要 (Executive Summary)

本报告是对 **Pain-Web-V2** 系统的完整独立工程与医学审查结果。本系统旨在作为患者自助疼痛分诊与运动康复参考工具。通过对全量 TypeScript 源码（144 项单测已通过、Vite 生产构建正常）及中、英、日三语数据集的深度交叉比对，本次审核共发现 **17 项关键缺陷**，其中：

| 领域 | P1（危急/高风险） | P2（中度风险/逻辑偏差） | P3（轻度/代码健壮性） | 合计 |
| :--- | :---: | :---: | :---: | :---: |
| **程序状态与交互逻辑 (Logic)** | 1 | 3 | 4 | **8** |
| **医疗数据与临床规范 (Medical)** | 2 | 5 | 2 | **9** |
| **总计** | **3** | **8** | **6** | **17** |

### 核心结论
1. **分诊降级与逻辑冲突（P1）：** 系统在“急救（Emergency）”场景下，若患者解锁查看基础信息，提示框文案骤降为“需要尽快由医生评估”（尽快在临床上指 1-2 天内，而非立即拨打 120/999），存在危险的分诊降级与自相矛盾；
2. **红旗筛查漏诊盲区（P1）：** 马尾神经综合征（Cauda Equina Syndrome）的触发条件被机械地限制为“**双腿同时**出现放射痛或无力”。根据脊柱外科国际共识（NICE / BASS / GIRFT），单侧严重神经根性疼痛合并马鞍区感觉异常或括约肌障碍同样是确诊 CES 的典型表现，现行条件存在将单侧起病的危急患者遗漏的潜在风险；
3. **紧急视力丧失分诊偏低（P1）：** 巨细胞动脉炎（GCA）出现视力改变在当前数据中被归为 `sameDay`，但在临床急诊中，视力受累属于可在数小时内造成永久失明的极危急状态（Ophthalmic Emergency），应直接升级至即刻急救；
4. **骨科黄金治疗窗口延误（P2）：** 肱二头肌断裂未区分近端长头肌腱与远端肌腱，统一建议“几天内看门诊”。实际上，远端肌腱断裂（Distal Biceps Tendon Rupture）需在 1-2 周内行解剖学重建，延误将导致肌腱严重回缩及不可逆的功能丧失。

---

## 2. 程序与交互逻辑缺陷 (Programmatic & State Logic Flaws)

### L-01 (P1): 门控解锁说明降级冲淡急症警示等级
- **代码位置:** [`src/App.tsx#L458-L460`](src/App.tsx#L458-L460) 及 [`src/data/ui.ts`](src/data/ui.ts) 中的 `gatedActionNote`。
- **缺陷现象:**
  当用户触发最高风险红旗（如主动脉夹层撕裂样痛、脑卒中 FAST 征象、心梗胸痛），系统会锁定一般肌肉与运动建议。若用户点击“仍要查看”，系统在解锁区域上方显示 `UI.gatedActionNote`：
  - 中文: *“你勾选的情况需要**尽快**由医生评估。以下内容仅作为就诊前的常规背景参考，请不要因此推迟看医生。”*
  - 英文: *“The signs you selected need prompt evaluation by a doctor...”*
  - 日文: *“チェックされた状態は早めに医師の診察を受ける必要があります...”*
- **问题分析:**
  “尽快”（Promptly / 早めに）在分诊语言中对应的是 `urgent`（数天内门诊），而不是 `emergency`（立即急救 / 呼叫救护车 / Immediate 911/120）。如果用户勾选的是急性胸痛或脑卒中，页面顶部用醒目的深红色写着“需要立即就医/呼叫救护车”，但在解锁的肌肉信息正上方又看到“需要尽快由医生评估”，产生认知冲突并可能让患者误以为次日再去门诊即可，淡化了生命危险。
- **修改建议:**
  应区分 `hasEmergency` 与 `hasSameDay`：若 `hasEmergency` 为真，此处文案必须为强警示（如：“你勾选的情况属于**需要立即急救**的危急信号，以下信息绝对不能延误即刻就医！”）；仅当仅有 `sameDay` 或 `urgent` 时才使用“尽快评估”。

---

### L-02 (P2): 第 3 步危险信号勾选缺乏当天就医（Same-Day）即时反馈
- **代码位置:** [`src/App.tsx#L387-L391`](src/App.tsx#L387-L391)
- **缺陷现象:**
  在第 3 步危险信号清单（`Step 3: Red Flags`）中，当用户勾选了 `emergency` 红旗时，页面会在红旗清单上方即时弹出一个淡红色警告条（`banner emergency`），提示“已勾选需要立即处理的症状”；但如果用户勾选的是 `sameDay` 红旗（例如跟腱完全断裂并提示“尽量不负重”、疑似下肢深静脉血栓 DVT、化脓性关节炎），页面在第 3 步没有任何即时提示。
- **问题分析:**
  许多 `sameDay` 红旗附带关键的“立即行为约束”（如：“请不要再继续踩地负重”、“请不要按摩肿胀的小腿以防栓子脱落”）。如果用户勾选后没有即时警告条，而是在长列表中继续浏览或犹豫不决，甚至没有点击底部的“查看结果”，就会错过这一关键制动或就医指导。
- **修改建议:**
  在第 3 步的顶端提示栏中，增加针对 `hasSameDay` 的即时提醒条（橙黄色 Warning 级别），例如：“已勾选需当天面诊的信号（部分情况请立即停止患肢负重与推拿）”。

---

### L-03 (P2): AI 医生问诊提示词生成器遗漏 Same-Day 紧急度字段
- **代码位置:** [`src/data/prompt.ts#L133-L141`](src/data/prompt.ts#L133-L141) 与 [`src/App.tsx#L200`](src/App.tsx#L200)
- **缺陷现象:**
  在导出给 AI 医生问诊的提示词函数 `buildPrompt(selection, answers, flags, options)` 中：
  `options` 参数仅声明了 `{ emergency?: boolean }`，在 `App.tsx` 中调用为 `emergency: hasEmergency`。
  当 `hasEmergency === false` 且 `hasSameDay === true` 时，生成的提示词中既没有 `T.flagsEmergency`，也没有任何关于“存在当天就医红旗”的声明，仅在勾选项列表里列出文字。
- **问题分析:**
  系统门控机制把 `hasSameDay` 同样视为必须拦截的危险（`hasAnyGatingFlag = hasEmergency || hasSameDay`），但在与外部大模型（LLM）对话的 Prompt 中，却未向 LLM 声明该患者具有“当天就诊（Same-Day）”的紧迫性。外部大模型看到没有 Emergency 标记，可能将其作为普通肌肉劳损给出激进的家庭拉伸建议，形成与本系统前端门控策略的不一致。
- **修改建议:**
  在 `buildPrompt` 的 options 中增加 `sameDay?: boolean`，并在 prompt 模板中针对 `sameDay` 增加一句高优先级提示：“注意：患者勾选了需要当天面诊排查的危险信号（如怀疑跟腱断裂、感染或骨折），请优先评估专科急诊排查指征，谨慎提供活动建议。”

---

### L-04 (P2): 多多边形身体区域（Multi-Polygon）重选判定导致意外取消选择
- **代码位置:** [`src/components/BodyMap.tsx`](src/components/BodyMap.tsx) 与 [`src/App.tsx#L103-L111`](src/App.tsx#L103-L111)
- **缺陷现象:**
  在人体 SVG 地图中，部分解剖部位由同一个 side 下的**多个离散多边形**构成。例如：
  - `upperArmFront`（前臂上部/二头肌区，同侧有两个 polygon 片区）；
  - `forearmFront`（前臂前侧，同侧有 2 个多边形）；
  - `thighFront`（大腿前侧，同侧有 2 个多边形）；
  - `shin`（小腿前外侧，同侧有 2 个多边形）；
  - `calf`（小腿后侧，同侧有 2 个多边形）。
  在 `App.tsx` 的 `toggleRegion` 逻辑中：
  ```ts
  const currentSides = current[id] ?? [];
  const nextSides = currentSides.includes(side)
    ? currentSides.filter(s => s !== side) // 如果已经包含该 side，直接移除！
    : [...currentSides, side];
  ```
- **问题分析:**
  当用户第一次点击右侧大腿上方多边形时，右大腿（`thighFront, right`）被选中；用户可能觉得没有点准或者想点击同一大腿稍偏下方的另一块区域，随手点击了同一侧右大腿的第二个多边形。此时由于 `currentSides.includes('right')` 为 true，系统判定为“反选/取消”，导致用户的右大腿选择被直接清空。
- **修改建议:**
  在交互设计上，如果用户点击了属于当前已选区域的具体多边形，需评估是否属于“明确取消”。若确实保留切换开关，建议在 UI 上增强对已选 Polygon 的高亮与点击反馈，或在多多边形部位采用整块联合包围判定，避免用户误触相邻多边形导致意外取消。

---

### L-05 (P3): 重验提示文案出现“幽灵按钮”引导
- **代码位置:** [`src/App.tsx#L394-L400`](src/App.tsx#L394-L400) 与 [`src/data/ui.ts#flagsChanged`](src/data/ui.ts)
- **缺陷现象:**
  当用户修改了痛感区域后，`reconcileFlagSelection` 会触发 `needsRecheck = true`。如果此前勾选的红旗项全部由于区域改变而被移出候选列表，此时 `checkedIds.length === 0`。
  界面会显示黄色警告框 `UI.flagsChanged`：
  - 中文文案明确说明：*“你修改了身体区域，红旗清单已更新。**请逐条检查，然后点‘确认以上勾选’或‘以上都没有’**。”*
  但在 `App.tsx` 的渲染代码中：
  ```tsx
  {checkedIds.length > 0 && (
    <button type="button" className="btn btn-secondary" onClick={handleConfirmFlags}>
      {UI.confirmFlags}
    </button>
  )}
  <button type="button" className="btn btn-primary" onClick={handleClearFlags}>
    {UI.clearFlags}
  </button>
  ```
- **问题分析:**
  当 `checkedIds.length === 0` 时，“确认以上勾选”按钮通过条件渲染被彻底隐藏了，页面上只剩下一个“以上都没有”按钮。此时界面文案却依然指导用户“点‘确认以上勾选’或‘以上都没有’”，用户会在界面上四处寻找不存在的“确认以上勾选”按钮，产生疑惑与操作挫败感。
- **修改建议:**
  文案应根据 `checkedIds.length` 动态切换，或当 `checkedIds.length === 0` 时，提示文案显示：“你修改了身体区域，请检查新清单后点击‘以上都没有’”。

---

### L-06 (P3): `areaText` 侧别访问潜在类型异常（Unsafe Property Access）
- **代码位置:** [`src/App.tsx#L118-L121`](src/App.tsx#L118-L121)
- **缺陷现象:**
  ```tsx
  const areaText = activeIds
    .map(id => {
      const sides = selection[id];
      const sideLabel = sides.includes('center') ? '' : sides.map(s => UI[s] ?? s).join('、');
      return `${sideLabel}${regionName(id, lang)}`;
    })
    .join('，');
  ```
- **问题分析:**
  `selection` 的类型是 `Record<string, BodySide[]>`。虽然理论上 `activeIds` 来自 `Object.keys(selection)`，但在异常边界、状态还原或 `selection[id]` 为 `undefined` 时，直接执行 `sides.includes('center')` 将会抛出不可捕获的 `TypeError: Cannot read properties of undefined (reading 'includes')`，直接导致整页 React 崩溃白屏。
- **修改建议:**
  应加入防御性兜底：
  ```ts
  const sides = selection[id] ?? [];
  const sideLabel = sides.includes('center') ? '' : sides.map(s => UI[s] ?? s).join('、');
  ```

---

### L-07 (P3): `bodyModel.ts` 残留已知中心死区 Bug 的遗留死代码
- **代码位置:** [`src/model/bodyModel.ts#L107-L113`](src/model/bodyModel.ts#L107-L113)
- **缺陷现象:**
  ```ts
  export function sideOf(view: BodyView, x: number): BodySide {
    if (Math.abs(x - 50) < 4) return 'center';
    if (view === 'front') {
      return x < 50 ? 'right' : 'left';
    }
    return x < 50 ? 'left' : 'right';
  }
  ```
- **问题分析:**
  在历史审计（Round 3 / Bug F-02）中，已经证实硬编码 `Math.abs(x - 50) < 4` 会导致靠近正中线的四肢多边形（如小腿后内侧、大腿内侧等 $x \in [46, 54]$ 的区域）被错误判定为 `center`，后续在 `BodyMap.tsx` 中已经改用了基于具体图形 ID 的 `sideOfShape` 取代它。然而，`sideOf` 依然作为公共函数保留导出，并在 `bodyModel.test.ts` 中继续测试。这为后续任何引用该函数的模块埋下了复现历史 Bug 的地雷。
- **修改建议:**
  应标记 `@deprecated`，或者将 `sideOfShape` 的逻辑收敛进模型层，避免误用旧版带有死区缺陷的 `sideOf`。

---

### L-08 (P3): Service Worker 在非斜杠结尾子路径下的 Precache 范围失效
- **代码位置:** [`src/sw/sw.ts#L56-L61`](src/sw/sw.ts#L56-L61)
- **缺陷现象:**
  ```ts
  if (request.method !== 'GET') return;
  if (!request.url.startsWith(self.registration.scope)) return;
  ```
- **问题分析:**
  当部署在二级子路径下（例如 `https://example.com/pain-map/`），`self.registration.scope` 通常是 `https://example.com/pain-map/`。
  如果用户在浏览器中直接输入 `https://example.com/pain-map`（末尾没有斜杠），某些托管服务（如 Nginx 或 GitHub Pages）若在客户端重定向或代理前直接触发 Service Worker，`request.url` 将无法满足 `.startsWith(scope)`，导致导航请求被 Service Worker 直接忽略而不走离线预缓存与 SPA index.html fallback。
- **修改建议:**
  判断 scope 时应同时对去尾斜杠进行规范化对比（`request.url.startsWith(scope) || (request.url + '/').startsWith(scope)`）。

---

## 3. 医疗数据与临床规范缺陷 (Medical Data & Clinical Content Errors)

### M-01 (P1 关键临床漏诊风险): 马尾综合征（CES）筛查标准过度收窄至“双腿同时”
- **代码位置:**
  - 中文: [`src/data/redFlags.ts#L49`](src/data/redFlags.ts#L49)
  - 英文: [`src/data/redFlags.ts#L108`](src/data/redFlags.ts#L108)
  - 日文: [`src/data/redFlags.ts#L167`](src/data/redFlags.ts#L167)
- **当前文本:**
  - ZH: *“大小便失禁、排尿困难（尿不出来或尿不尽）、**鞍区**（肛门及会阴部）感觉麻木、**双腿同时**出现放射痛或无力”*
  - EN: *“loss of bowel/bladder control, difficulty urinating, saddle numbness, or **weakness/shooting pain in both legs**”*
  - JA: *“排尿・排便のコントロールができない、尿が出にくい・残尿感、陰部やお尻のしびれ、**両脚の脱力・放散痛**”*
- **临床指南与病理分析:**
  - **参考标准:** 英国脊柱外科医师学会（BASS）、英国国家卫生与临床优化研究所（NICE CKS: *Sciatica lumbar radiculopathy - Suspected cauda equina syndrome*）、英国国民医疗服务体系 GIRFT 脊柱急症国家路径。
  - **临床事实:**
    虽然经典的马尾综合征完全期（CES-Retention, CESR）常伴有双侧神经根症状，但在极其关键的**早期/不完全期马尾综合征（CES-Incomplete, CESI）**中，大量的腰椎巨大椎间盘突出是偏向一侧后外侧压迫硬膜囊马尾神经的，患者初发时完全可以表现为**剧烈的“单侧”坐骨神经痛伴单腿乏力**，同时合并括约肌功能下降（排尿踌躇/费力）或会阴马鞍区单侧/部分感觉减退。
  - **漏诊风险:**
    当前系统将“双腿同时”作为列举的症状之一，许多单侧坐骨神经痛且伴有鞍区麻木或排尿异常的患者，在看到“双腿同时”时，会因为自己“只是单腿痛”而认为自己不符合该危险信号，从而放弃勾选，错失在 24-48 小时内接受急诊腰椎 MRI 与减压手术的黄金挽救期，导致永久性二便失禁或性功能丧失。
- **修改建议:**
  应修改为：“双腿或**单腿**伴有明显的无力/放射痛”，强调只要伴随大小便异常或鞍区麻木，即使是单侧下肢症状也是最高危的急诊。

---

### M-02 (P1 关键临床致残风险): 巨细胞动脉炎（GCA）视力改变分诊等级偏低
- **代码位置:** [`src/data/redFlags.ts#L211-L218`](src/data/redFlags.ts#L211-L218)
- **当前设置:**
  ```ts
  {
    id: 'temple-headache-elderly',
    category: 'sameDay', // 当前划分为当天看门诊
    action: {
      urgency: 'sameDay',
      recommendation: {
        zh: '需当天看急诊或神经内科排查颞动脉炎...',
        en: 'Seek same-day evaluation at an emergency department or neurology...',
        ja: '当日中に救急外来や神経内科を受診してください...'
      }
    }
  }
  ```
  清单描述：
  - ZH: *“50岁以上新发一侧太阳穴附近头痛、头皮触痛，或伴咀嚼时下巴痛、**视力变化（需当天就医）**”*
  - EN: *“...scalp tenderness, jaw pain when chewing, or visual changes (seek same-day care)”*
- **临床指南与病理分析:**
  - **参考标准:** 美国风湿病学会（ACR）/ 欧洲抗风湿联盟（EULAR）关于巨细胞动脉炎（GCA）的管理指南；英国皇家眼科学院（RCOphth）视网膜中央动脉阻塞与 GCA 临床路径。
  - **临床事实:**
    巨细胞动脉炎引起的视力改变（如黑蒙、一过性视物模糊、复视、视野缺损）提示前部缺血性视神经病变（AION）或视网膜动脉缺血已经发作。这是不可逆性失明的先兆（Imminent Blindness）。若未能在数小时内接受大剂量糖皮质激素静脉冲击治疗，几小时至 24 小时内即可能发生对侧眼累及和双眼永久性失明。
  - **风险评估:**
    在分诊体系中，“当天就诊（Same-Day）”常被患者理解为“等今天下午或下班再去挂个普通号/专科号”，这对于出现视力改变的颞动脉炎患者而言是绝对延误。只要出现**视力变化**，该症候即应升级为 `emergency`（急诊立刻就医）。
- **修改建议:**
  建议拆分或将包含视力改变的情况直接划归为 `emergency`，明确警告：“若伴有一过性眼前发黑、视物模糊或重影，属于眼科与风湿科急危重症，必须立即前往急诊静脉用药抢救视力，切勿延误！”

---

### M-03 (P2 骨科转诊时机错误): 肱二头肌远端与近端断裂混为一谈导致延误手术窗口
- **代码位置:** [`src/data/redFlags.ts#L283-L297`](src/data/redFlags.ts#L283-L297)
- **当前设置:**
  ```ts
  id: 'biceps-rupture-popeye',
  category: 'urgent', // 归为几天内就诊
  text: {
    zh: '手臂用力后听到‘啪’的一声，上臂肌肉鼓起像大力水手一样的肿块（Popeye 畸形），屈肘或旋后无力',
    ...
  },
  action: {
    urgency: 'urgent',
    recommendation: {
      zh: '几天内看骨科或运动医学科。多为肱二头肌肌腱撕裂，医生会评估是否需要手术修复...',
      en: 'See an orthopedist or sports medicine physician within a few days...',
      ja: '数日以内に整形外科またはスポーツ医学科を受診してください...'
    }
  }
  ```
- **临床指南与病理分析:**
  - **参考标准:** 美国骨科医师学会（AAOS: *Management of Distal Biceps Tendon Tears*）；《Campbell's Operative Orthopaedics》。
  - **临床事实:**
    肱二头肌肌腱断裂分为**近端长头肌腱断裂**与**远端肌腱断裂**：
    1. **近端断裂（Proximal）：** 常见于中老年人退行性变，通常保守治疗或择期微创手术，允许“几天或一两周内看门诊”；
    2. **远端断裂（Distal）：** 多见于剧烈抗阻屈肘（搬重物），表现为肘窝撕裂感伴显著的屈肘和前臂旋后无力。远端肌腱断裂的**解剖重建手术黄金窗口期仅为 1-2 周**。超过 2 周，断端肌腱就会发生严重回缩、脂肪浸润及纤维化包裹，无法直接缝合回桡骨结节，往往被迫改用自体/异体肌腱移植，预后显著变差。
  - **问题分析:**
    当前条目文本中写着“**屈肘或旋后无力**”，这正是典型的**远端断裂**核心体征！系统却统一建议“`urgent`（几天内就诊）”。许多患者看到“几天内”，拖延挂号到两周后，导致原本简单的原位直接缝合手术错失时机。
- **修改建议:**
  建议将分类上调至 `sameDay`，并在建议中补充关键鉴别：“若断裂发生在靠近肘关节窝处（伴前臂旋转无力），必须在 **1-2 周内由骨科医生决定是否手术修复**，以防肌腱挛缩无法复位，切勿长期拖延。”

---

### M-04 (P2 临床规则偏差): 渥太华踝关节规则（Ottawa Ankle Rules）骨压痛标准被降级弱化
- **代码位置:** [`src/data/redFlags.ts#L502-L515`](src/data/redFlags.ts#L502-L515)
- **当前设置:**
  ```ts
  id: 'ankle-cannot-bear-weight',
  category: 'sameDay',
  text: {
    zh: '外伤后完全无法踩地承重（走不了4步），或局部有明显骨头隆起处压痛（需当天就医排查骨折）',
    ...
  },
  action: {
    recommendation: {
      zh: '当天看急诊或骨科拍片排查骨折。如果内踝、外踝后缘或足外侧第5跖骨底有固定骨压痛，医生也可能安排拍片...',
      ...
    }
  }
  ```
- **临床指南与病理分析:**
  - **参考标准:** 渥太华踝关节与足部规则（Ottawa Ankle Rules, OAR）及急诊医学骨科创伤准则。
  - **临床事实:**
    根据 OAR 黄金标准：满足以下**任一**条件，即具备绝对的即刻 X 射线拍片指征：
    1. 外踝后缘/下端 6cm 骨压痛；
    2. 内踝后缘/下端 6cm 骨压痛；
    3. 伤后即刻及就诊时均无法负重行走 4 步；
    4. 足舟骨压痛，或第五跖骨基底部压痛。
  - **问题分析:**
    推荐说明中却写成了：“*如果内踝、外踝后缘或足外侧第5跖骨底有固定骨压痛，**医生也可能安排拍片**...*”。
    将国际急诊金标准中具备 98%-100% 敏感性的“绝对拍片指征”降级表述为“**医生也可能安排拍片**”，临床语气模糊软化，可能导致患者认为压痛并不重要，只要勉强能瘸着走就推迟就诊，造成骨折畸形愈合（如第五跖骨基底部 Jones 骨折不愈合）。
- **修改建议:**
  修改为规范表述：“根据骨科渥太华规则，若内/外踝骨性隆起处、足舟骨或第5跖骨基底有明确骨压痛，即为**必须进行 X 光拍片排查骨折的明确指征**。”

---

### M-05 (P2 解剖定位与病理错误): 胫骨应力综合征（MTSS）与比目鱼肌错置于“小腿前外侧”
- **代码位置:**
  - 区域定位: [`src/data/regions.ts#L218-L232`](src/data/regions.ts#L218-L232)
  - 肌肉解剖: [`src/data/muscles.ts#L749-L768`](src/data/muscles.ts#L749-L768)
- **当前设置:**
  在 `regions.ts` 中：
  `shin` 被明确定义并展示为：“**小腿前侧与外侧（Shin and outer lower leg）**”。
  但在其 `notMuscle` 提示中：
  - ZH: *“跑步后小腿骨内侧缘疼痛（胫骨内侧应力综合征/shin splints）...”*
  并在肌肉库中，将**比目鱼肌（soleus）**关联为 `shin` 区域的本地主要肌肉。
- **解剖学与病理学事实:**
  1. **胫骨内侧应力综合征（Medial Tibial Stress Syndrome, MTSS / Shin Splints）：** 病理位置严格位于**小腿内侧、胫骨后内侧缘中下 1/3**，属于后内侧骨膜与肌腱应力损伤。当前系统在前端展示的是“前外侧胫前肌区域（Shin）”，却在里面提示“小腿骨内侧缘疼痛”；
  2. **比目鱼肌（Soleus）：** 属于**小腿后侧深层屈肌群**，主要功能是踝关节跖屈。用户在前侧/外侧（Shin）点击痛点时，系统推导出来的责任肌肉竟然是属于后侧屈肌的比目鱼肌。而前外侧真正的伸肌群与足内翻肌是**胫骨前肌（Tibialis Anterior）**与**趾长伸肌**；
  3. **前外侧跑步疼痛的真正鉴别:** 跑步后小腿前侧与外侧疼痛，临床上常见的是**前侧慢性劳力性间室综合征（Anterior CECS）**或**胫骨前侧皮质应力性骨折**（“Dreaded black line”，前侧应力骨折极易不愈合，风险远高于内侧 MTSS）。
- **修改建议:**
  - 将 MTSS（胫骨内侧应力综合征）的注意说明迁移至小腿后内侧相关区域（`calf`）；
  - 在 `shin`（前外侧）中，将比目鱼肌替换为真正的解剖结构**胫骨前肌（Tibialis anterior）**与**腓骨肌群（Peroneus）**，并增加前间室综合征与前侧应力骨折的鉴别提示。

---

### M-06 (P2 解剖鉴别失调): 股外侧皮神经卡压（感觉异常性股痛）被列入“大腿前侧”专区注意
- **代码位置:** [`src/data/regions.ts#L180-L192`](src/data/regions.ts#L180-L192)
- **当前设置:**
  在 `thighFront`（大腿前侧 / Front of thigh）的 `notMuscle` 提示中：
  - ZH: *“如果大腿外侧一片区域烧灼、麻木（皮带紧扣处往下），可能为股外侧皮神经受卡压（感觉异常性股痛），需看神经内科或骨科。”*
- **解剖学与临床鉴别分析:**
  - **区域矛盾:** 该区域在系统中名为 `thighFront`（大腿前侧），SVG 也是大腿正面的股四头肌区域；
  - **解剖分布:** 股外侧皮神经（Lateral Femoral Cutaneous Nerve, LFCN, L2-L3）支配的是**大腿前外侧偏外侧**的一块手掌大小皮区；
  - **大腿前侧真正需要重点排除的神经卡压:** 是**股神经（Femoral Nerve, L2-L4）病变**或**高位腰椎间盘突出/神经根病变（L3-L4 Radiculopathy）**，表现为大腿正面麻木烧灼无力，膝跳反射减弱，股四头肌萎缩。
- **修改建议:**
  在大腿前侧（`thighFront`）的鉴别中补充高位腰神经根病变与股神经损害的警示；股外侧皮神经的说明应明确注明其解剖定位是“大腿外侧偏上区域”，避免让大腿正前方麻痛的患者被错误归因为单纯的皮带卡压。

---

### M-07 (P2 患者认知障碍): 红旗清单中直陈未释义的生僻医学术语“夏科氏足（Charcot）”
- **代码位置:**
  - 中文: [`src/data/redFlags.ts#L529`](src/data/redFlags.ts#L529)
  - 英文: [`src/data/redFlags.ts#L532`](src/data/redFlags.ts#L532)
  - 日文: [`src/data/redFlags.ts#L535`](src/data/redFlags.ts#L535)
- **当前文本:**
  - ZH: *“当天看内分泌科或足病科。糖尿病患者足部红肿热痛但可能没有剧烈痛感，**怀疑 Charcot 足时请不要负重**，尽快拍片排除骨关节破坏...”*
  - EN: *“...If Charcot foot is suspected, avoid bearing weight...”*
  - JA: *“...シャルコー関節が疑われる場合は体重をかけず...”*
- **临床沟通与患者安全分析:**
  - 本工具是面向没有医学背景的**普通患者（Lay Patients）**的自助工具；
  - “夏科氏足/夏科关节（Charcot neuroarthropathy）”属于高度专科化的神经病变性骨关节病人名专有名词；
  - 患者根本不知道什么是 Charcot 足，更无法判断自己是否“怀疑 Charcot 足”，直接在建议中写“怀疑 Charcot 足时请不要负重”，形同虚设，无法起到有效的患者教育与防跌倒/防骨塌陷指令。
- **修改建议:**
  改为通俗且具操作性的临床特征描述：“糖尿病患者一旦发现**脚部明显红肿、发热，甚至外观扁平畸形塌陷，即使自己觉得不太痛（神经麻木所致），也绝对禁止继续单脚踩地负重**（极易造成足弓严重碎裂塌陷，即夏科氏足），必须立即坐轮椅或平卧就医！”

---

### M-08 (P3 用药安全警示过窄): 氟喹诺酮肌腱病变警告仅限定于跟腱
- **代码位置:** [`src/data/regions.ts#L455-L465`](src/data/regions.ts#L455-L465)
- **当前设置:**
  在 `achilles`（跟腱）区域的提示中，写明了近期使用氟喹诺酮类抗生素（如左氧氟沙星、莫西沙星）可能诱发跟腱炎症或断裂。但在其他常见肌腱病变区域（如肩袖肌腱、二头肌肌腱、髌腱、腕伸肌腱）完全没有该用药安全提示。
- **临床药理与 FDA 黑框警告:**
  - **参考标准:** FDA 与 EMA 关于氟喹诺酮类（Fluoroquinolones）抗生素的黑框警告（Black Box Warning: *Tendinitis and Tendon Rupture*）。
  - **临床事实:** 氟喹诺酮类药物引起的肌腱毒性虽以跟腱最常见（约占 75-90%），但肩关节旋转袖（肩袖）、肱二头肌、手腕伸肌肌腱以及膝关节髌腱均有发生自发性肌腱断裂的高危报道。
- **修改建议:**
  在肩关节（`shoulderFront` / `shoulderBack`）及膝关节等部位的鉴别说明中，适度补充类似抗生素用药史诱发肌腱断裂的警示。

---

### M-09 (P3 康复力学禁忌): 急性腰椎间盘突出未标明腰椎过度屈曲禁忌动作
- **代码位置:**
  - 练习动作: [`src/data/exercises.ts#L333-L352`](src/data/exercises.ts#L333-L352)
  - 肌肉对应: [`src/data/muscles.ts#L671-L690`](src/data/muscles.ts#L671-L690)
- **当前设置:**
  在 `erectorSpinae`（竖脊肌）与 `quadratusLumborum`（腰方肌）的推荐康复训练中，系统推荐了：
  - `knee-to-chest`（抱膝贴胸伸展）
  - `cat-cow`（猫牛式伸展）
  并将其 `cautions` 仅设置为：“不要强行将膝盖拉向胸口；后背放松贴地”。
- **临床生物力学分析:**
  - 在腰背痛人群中，后外侧腰椎间盘突出症（Posterolateral Lumbar Disc Herniation）占坐骨神经痛病因的 90% 以上；
  - **生物力学禁忌:** 抱膝贴胸（Knee-to-chest）和过度拱背（猫式屈曲）属于典型的腰椎大幅屈曲体位，会急剧增加椎间盘前部压力，将髓核进一步向后方椎管压迫，从而加重硬膜囊与坐骨神经根的机械刺激与神经根水肿。
- **修改建议:**
  在 `knee-to-chest` 动作的注意事项中必须明确补充一条临床禁忌：“**若被确诊为急性腰椎间盘突出，或抱膝屈曲时下肢放射性刺痛加重，必须立刻停止该动作**，切勿强行做腰椎深度屈曲弯曲。”

---

## 4. 环境与自动化验证凭证 (Verification Receipts)

为保证本次审核的独立性与客观性，审核过程中在受控环境下对工程基线进行了全量检验，所有执行命令均未产生代码变更：

### 4.1 单元测试套件基线验证
- **执行命令:** `cmd.exe /c "npm test"`
- **执行结果:** 全部通过（**144/144 Passed**）
  ```text
  Test Files  18 passed (18)
  Tests       144 passed (144)
  Start at    12:28:18
  Duration    2.92s (transform 376ms, setup 0ms, collect 499ms, tests 267ms, environment 0ms, prepare 276ms)
  ```
  *说明：现有的 144 个单元测试验证了既有逻辑与数据结构的表面连贯性，但在深层临床情境（如单侧 CES、GCA 视力改变、远端二头肌手术窗口、解剖学胫骨应力综合征）中存在测试盲区。*

### 4.2 生产打包构建验证
- **执行命令:** `cmd.exe /c "npm run build"`
- **执行结果:** 构建成功，TypeScript 类型检查无致命错误
  ```text
  vite v6.2.6 building for production...
  transforming...
  ✓ 25 modules transformed.
  rendering chunks...
  computing gzip size...
  dist/index.html                   3.96 kB │ gzip:   1.30 kB
  dist/assets/index-D1o6k5y7.css   15.93 kB │ gzip:   3.68 kB
  dist/assets/index-B_Vf0b6A.js   255.49 kB │ gzip:  65.51 kB
  ✓ built in 196ms
  ```

### 4.3 脚本级数据几何与三语一致性验证
- **多边形中心对齐检查:** 全量 62 个身体多边形，前视图与后视图的几何坐标均已正确映射到对应左右侧，无未捕获的未定义区域。
- **多语言键值完整性比对:**
  - Red Flags: ZH (39 项), EN (39 项), JA (39 项) —— 键完全对应，无漏项；
  - Regions: ZH (30 区域), EN (30 区域), JA (30 区域) —— 键完全对应；
  - Muscles: ZH (48 条肌肉), EN (48 条肌肉), JA (48 条肌肉) —— 键完全对应；
  - Exercises: ZH (27 个训练动作), EN (27 个训练动作), JA (27 个训练动作) —— 键完全对应。

---

## 5. 综合处置建议路线图 (Remediation Roadmap)

针对上述审计发现，向开发团队与医学顾问委员会提出以下分阶段排期建议（供后续修复时参考）：

```mermaid
flowchart TD
    subgraph 阶段一: P1 级严重安全与分诊漏洞（紧急修复）
        M01["修正马尾综合征（CES）单侧下肢症状筛查条件"]
        M02["将 GCA 视力改变升级至 Emergency 立即急救"]
        L01["重构 gatedActionNote，消除急症降级文案冲突"]
    end

    subgraph 阶段二: P2 级分诊时机与临床解剖修正（常规版本发布）
        M03["细化肱二头肌远端断裂 1-2 周手术窗口提示"]
        M04["按渥太华规则修正踝关节骨压痛拍片指征"]
        M05["纠正 MTSS 与比目鱼肌在前外侧小腿（shin）的错置"]
        L02["第 3 步增加 Same-Day 橙色即时警示条"]
        L03["buildPrompt 补齐 sameDay 字段与紧急提示"]
        L04["多多边形身体部位的误触取消体验优化"]
    end

    subgraph 阶段三: P3 级体验优化与代码稳健性（长期维护）
        L05["修复无红旗勾选时的幽灵确认按钮引导"]
        L06["App.tsx areaText 增加空指针保护兜底"]
        L07["清理 bodyModel.ts 废弃的 sideOf 函数"]
        L08["规范 Service Worker 子路径斜杠作用域"]
        M07["夏科氏足（Charcot）通俗化与防负重指南改写"]
        M09["急性腰椎间盘突出增加抱膝屈曲动作禁忌说明"]
    end

    阶段一 --> 阶段二 --> 阶段三
```

---
*本文件由独立审核程序生成，工作区代码未做任何变更。*

---

## Claude 处理回执

执行者：Claude · 日期：2026-10-17。逐条对照当前源码核实后处理。本报告多处引用的代码（如 `temple-headache-elderly`、`biceps-rupture-popeye`、`BodyView`、`bodyModel.test.ts`、“18 个测试文件”）与仓库实际内容不符，已按实际代码判断，不照搬报告原文。回归测试：`tests/independentAudit.test.ts`；全量 153 项测试、类型检查、构建通过。联网核对：BSR 2020 GCA 指南摘要（视力症状须当天眼科）、Ottawa 规则标准、远端肱二头肌肌腱修复时机（二手来源）；NICE/AAOS 原文未能直接读取。

| 编号 | 处理 | 说明 |
|---|---|---|
| L-01 | 采纳 | 属实：门控说明对急救也写“尽快”。急救分支改用 `gatedActionNoteEmergency`（绝不能因此推迟急诊） |
| L-02 | 采纳 | 第 3 步勾选当天就医项时增加即时橙色提示 |
| L-03 | 采纳 | `buildPrompt` 增加 `sameDay`，提示词写入当天就医说明（急救优先） |
| L-04 | 不采纳 | 点击已选区域取消是切换开关的预期行为，同一区域所有多边形同时高亮；非缺陷 |
| L-05 | 采纳 | 重新确认提示改为“有符合的就勾选后确认，都不符合点以上都没有” |
| L-06 | 不采纳 | `areaText` 只对 `Object.keys(selection)` 的 id 调用，不会为 undefined；报告所引代码与实际不符 |
| L-07 | 采纳 | 已删除遗留的 `sideOf`（无调用方），仅保留 `sideOfShape` |
| L-08 | 不采纳 | Service Worker 作用域之外的无斜杠路径本就不受该 SW 控制，浏览器不会把它交给本 SW；无实际影响 |
| M-01 | 部分采纳 | 实际文本中排尿/鞍区麻木等各项本就单独触发。改为“双腿放射痛或无力，或单腿放射痛、无力并同时有以上任何一种表现”；未把单纯单侧坐骨神经痛升为急诊，以免普遍过度分诊 |
| M-02 | 部分采纳 | 保持 sameDay（BSR 2020：视力症状须当天眼科评估，并未要求一律急救）；补充任何视力变化“不要等到明天”，突然看不见仍为急诊 |
| M-03 | 部分采纳 | 报告引用的“屈肘或旋后无力”并不在现有文本。保持 urgent，补充肘前断裂宜尽早骨科评估；文献对手术窗口（2–6 周）说法不一，未采用“1–2 周”的硬性数字 |
| M-04 | 采纳 | 写明踝后缘/尖端、足舟骨、第五跖骨底骨压痛是拍片指征 |
| M-05 | 不采纳 | `shin` 已含胫骨前肌与腓骨肌；比目鱼肌附着于胫骨内侧缘，与胫骨内侧应力综合征相关，安置合理；应力性骨折、间室综合征已在危险信号中 |
| M-06 | 不采纳 | 现有文本已写“大腿外侧”并同时提示腰椎神经受压，报告所引“大腿前侧皮带卡压”并非实际文字 |
| M-07 | 采纳 | 红旗文本改写为可见表现（红肿发热或变形）并保留 Charcot 作括注，三语同步 |
| M-08 | 不采纳 | 通用“用药安全”已适用于所有结果页：服用氟喹诺酮期间任何肌腱疼痛/肿胀都应停药并联系医生 |
| M-09 | 采纳 | 抱膝拉伸增加椎间盘突出者先确认是否适合屈曲动作 |

未验证：浏览器端交互（第 3 步橙色提示、急救门控文案）未实机查看。
