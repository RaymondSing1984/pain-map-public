# 医学内容审核 第 2 轮（v0.2）

- 审核模型：Claude Opus 5.5（角色：资深物理治疗师 + 急诊医师 + 中/英/日医学译者）
- 日期：2026-10-15
- 轮次：第 2 轮（核对 v0.2 / commit 011a1ee 相对 3f075f9 的修改）
- 范围：`src/data/*.ts`、`src/App.tsx`（只读，未修改任何源文件）
- **结论：有条件通过。** 第 1 轮采纳项绝大多数已正确落实、三语基本一致；但有 2 个严重问题（App 危险信号作答沿用导致漏查、脊柱感染被分到“尽快”级别）需在上线前修复，另有若干“级别与文字不一致”的条目需要调整。

统计：严重 2 · 中等 11 · 轻微 11

---

## 发现列表

### R2-1 【严重】App.tsx › 危险信号作答在修改部位后不重置
**问题**：`pick()` 和 `removeRegion()` 只调用 `setShowResults(false)`，不处理 `flags`。
1. 用户先选“膝盖”，点“以上都没有”（`flags = []`），然后回去再加选“腹部”。这时新出现阑尾炎、睾丸扭转、异位妊娠、主动脉等急救项，但“以上都没有”仍显示为已勾选，`flagsAnswered` 仍为 true，用户可以直接点“查看结果”，不会被要求看这些新项。生成的 AI 提示词还会写“网页列出的危险信号都没有”，把错误信息交给 AI。
2. 反过来：勾了某区域项（如 `testicular`）后再移除该区域，这一项从清单里消失、无法取消，但仍留在 `checkedFlags` 里，急救警示和折叠一直存在，只能“重新选择”才能清掉。

**修改建议**（代码思路）：
```ts
// 当前可见的危险信号集合
const visibleFlagIds = useMemo(() => new Set([...GLOBAL_RED_FLAGS, ...regionFlagIds]), [regionFlagIds]);
// 部位变化后：①去掉已不可见的勾选项；②如果之前是“以上都没有”且出现了新的区域项，重置为未作答
useEffect(() => {
  setFlags(prev => {
    if (prev === null) return null;
    if (prev.length === 0) return regionFlagIds.some(id => !answeredSnapshot.has(id)) ? null : prev;
    return prev.filter(id => visibleFlagIds.has(id));
  });
}, [regionFlagIds.join('|')]);
```
（`answeredSnapshot` 是点“以上都没有”时记下的可见 id 集合；最简单的做法是：只要区域项集合变了且 `flags` 为 `[]`，就重置为 `null`。）重置时用 `UI.mustAnswerFlags` 提示，并建议新增一句：
- zh：你更改了部位，出现了新的危险信号，请重新确认。
- en: You changed the areas and new warning signs have appeared — please check them again.
- ja：部位を変更したため新しい危険なサインが表示されました。もう一度確認してください。

### R2-2 【严重】redFlags.ts › `systemic`（脊柱感染被分到“尽快”）
**问题**：现文本“发热、寒战……（发热同时有剧烈背痛，或有静脉注射药物史时，请当天就医）”，但 `level: 'urgent'`。用户勾选后界面显示“尽快就医 / 建议在几天内就医”，与括号里的“当天”冲突。发热 + 剧烈背痛（尤其静脉注射毒品、近期脊柱手术）是脊柱硬膜外脓肿 / 椎间盘炎的典型警示，NICE NG59 要求立即转诊；拖几天可能导致截瘫。属于分诊不足。
**修改建议**：`systemic` 去掉括号里的“当天”分句，另立区域项 `spinalInfection`（`level: 'sameDay'`，加入 `lowerBack`、`shoulderBlade`、`neckBack`、`buttock`）：
- `systemic` zh：发热、寒战、夜间盗汗或不明原因的体重下降
- `systemic` en: Fever, chills, night sweats or unexplained weight loss
- `systemic` ja：発熱、悪寒、寝汗、原因不明の体重減少
- `spinalInfection` zh：发热（或近期有感染、静脉注射毒品、近期做过脊柱手术或注射）同时出现剧烈、持续加重的背痛或颈痛，或脊柱某一点明显压痛（可能是脊柱感染，需当天就医；伴手脚无力、麻木或排尿异常时请立即急诊）
- `spinalInfection` en: Fever (or a recent infection, injecting drugs, or recent spinal surgery or injection) with severe, worsening back or neck pain, or marked tenderness over one spot of the spine (possible spinal infection — see a doctor the same day; if you also have arm or leg weakness, numbness or bladder problems, go to the emergency department now)
- `spinalInfection` ja：発熱（または最近の感染症、薬物の静脈注射、最近の背骨の手術・注射）に加えて、強くだんだん悪化する背中や首の痛み、または背骨の一点の強い圧痛がある（脊椎の感染の可能性があり当日中に受診。手足の脱力・しびれ・排尿の異常を伴う場合はすぐ救急へ）

### R2-3 【中等】redFlags.ts › `achillesRupture`（级别与文字不一致）
**问题**：文本写“请当天或次日就医”，`level: 'urgent'`（界面显示“几天内”）。NICE CKS 建议疑似跟腱断裂当天转诊，早期固定（马蹄位）会影响保守治疗效果。
**修改建议**：`level` 改为 `'sameDay'`，文本改为：
- zh：脚跟后方突然“啪”一声或像被踢了一下，之后无法踮脚（可能是跟腱断裂，请当天就医，最迟不超过次日；期间尽量不负重）
- en: A sudden "pop" or feeling of being kicked at the back of the heel, then being unable to stand on tiptoe (possible Achilles rupture — see a doctor today, or at the latest tomorrow, and keep weight off it meanwhile)
- ja：かかとの後ろで突然「バチッ」と音がした、または蹴られたような感覚があり、その後つま先立ちができない（アキレス腱断裂の可能性。今日中、遅くとも翌日には受診し、それまでできるだけ体重をかけない）

### R2-4 【中等】redFlags.ts › `shingles`（同一条目混合两个级别）
**问题**：`level: 'urgent'`（几天内），但抗病毒药 72 小时窗口要求 1–2 天内就医；括号里“额头、眼周或鼻尖请当天就医”又是 sameDay。眼部带状疱疹（Hutchinson 征）可能致盲，勾选后只显示“几天内”。
**修改建议**：拆分。`shingles` 保留 `urgent`，`headFront` 的 `shingles` 换成新项 `shinglesEye`（`sameDay`）。
- `shingles` zh：身体一侧呈带状分布的烧灼痛或刺痛，随后出现成簇水疱（带状疱疹：抗病毒药在出疹后 72 小时内开始效果最好，请在 1–2 天内就医；免疫力低下者请当天就医）
- `shingles` en: Burning or stabbing pain in a band on one side of the body, followed by a blistering rash (shingles — antiviral treatment works best if started within 72 hours of the rash, so see a doctor within 1–2 days; if your immune system is weakened, see a doctor the same day)
- `shingles` ja：体の片側に帯状に広がる焼けるような痛み・刺す痛みの後に、水ぶくれの発疹が出る（帯状疱疹：抗ウイルス薬は発疹から72時間以内に始めると効果的なので1〜2日以内に受診。免疫力が低下している人は当日中に受診）
- `shinglesEye` zh：额头、眼周或鼻尖一侧出现疼痛和水疱，或同时眼睛发红、疼痛、看东西模糊（可能是眼部带状疱疹，需当天就医，可能需要眼科检查）
- `shinglesEye` en: Pain and blisters on one side of the forehead, around the eye or on the tip of the nose, or with a red, painful eye or blurred vision (possible shingles affecting the eye — see a doctor the same day; an eye check may be needed)
- `shinglesEye` ja：片側の額・目のまわり・鼻先の痛みと水ぶくれ、または目の充血・痛み・見えにくさを伴う（眼部帯状疱疹の可能性。当日中に受診し、眼科の診察が必要なことがあります）

### R2-5 【中等】redFlags.ts › `progressiveHeadache`（级别偏低）
**问题**：文本含“早上/躺下时加重并伴呕吐”“抽搐”，`level: 'urgent'`。颅内压增高伴呕吐应当天评估；新发抽搐属于急诊（NICE CKS Headache 将新发癫痫发作列为立即转诊）。
**修改建议**：`level` 改为 `'sameDay'`，文本：
- zh：数周内越来越重的头痛，早上或躺下时加重并伴呕吐，咳嗽或用力时加重，或伴性格、行为改变（需当天就医；如出现抽搐、意识改变或一侧肢体无力，请立即急诊）
- en: A headache getting steadily worse over weeks, worse in the morning or lying down with vomiting, worse with coughing or straining, or with changes in personality or behaviour (see a doctor the same day; if there is a seizure, confusion or weakness on one side, go to the emergency department now)
- ja：数週間でだんだん悪化する頭痛で、朝や横になると悪化し嘔吐を伴う、せきやいきみで悪化する、または性格・行動の変化を伴う（当日中に受診。けいれん、意識の変化、片側の手足の脱力があればすぐ救急へ）

### R2-6 【中等】redFlags.ts › `gallbladder`（条目内部自相矛盾）
**问题**：主句“……持续数小时，**或伴发热、皮肤/眼白发黄**”是 sameDay 的触发条件，括号里又说“发热伴寒战、**黄疸**……请去急诊”。黄疸既是当天又是急诊；三语同样矛盾。胆管炎（发热 + 黄疸 + 右上腹痛）应急诊。
**修改建议**：
- zh：右上腹或右肩胛骨处剧痛（常在油腻饮食后出现）持续数小时不缓解（需当天就医）；如伴发热、寒战、皮肤或眼白发黄，或精神很差，请立即去急诊
- en: Severe pain in the upper right belly or right shoulder blade (often after fatty meals) lasting hours (see a doctor the same day); if there is also fever, shivering, yellowing of the skin or eyes, or you feel very unwell, go to the emergency department now
- ja：右上腹部や右肩甲骨の激しい痛み（脂っこい食事の後に起こりやすい）が数時間続く（当日中に受診）。発熱・悪寒、皮膚や白目の黄ばみがある、またはぐったりしている場合はすぐ救急へ

### R2-7 【中等】exercises.ts › `heat` 第 3 步 与 redFlags.ts › `hotJoint` 不一致；sameDay 警示未覆盖“括号内急诊”
**问题**：`hotJoint`：“伴发热或是人工关节时请去急诊”；`heat` 第 3 步：“关节红肿发热伴发烧时请**当天就医**”（en "needs a doctor the same day"，ja「当日中に受診」）。同一情况两处给出不同级别。另外，`hotJoint`、`kidney`、`diabeticFoot`、`gca` 都是“sameDay，括号内某些情况去急诊”，但勾选后只显示“请今天就医”，没有提醒用户括号里的急诊条件。
**修改建议**：
1. `heat` 第 3 步最后一句改为：
   - zh：关节红肿发热时请当天就医；同时发烧或是人工关节时请去急诊。
   - en: A red, hot, swollen joint needs a doctor the same day — with fever, or if it is an artificial joint, go to the emergency department.
   - ja：関節が赤く腫れて熱い場合は当日中に受診、発熱がある場合や人工関節の場合は救急外来へ。
2. `UI.alertSameDay` 末尾加一句：
   - zh：如果你勾选的条目中括号里写的“请去急诊”的情况也符合，请按急诊处理。
   - en: If the part in brackets that says "go to the emergency department" also applies to you, treat it as an emergency.
   - ja：チェックした項目のかっこ内にある「救急へ」の条件にも当てはまる場合は、救急として対応してください。

### R2-8 【中等】redFlags.ts › `handInfection`（“任何咬伤”过度分诊）
**问题**：“……或被人/动物咬伤后”整体为 `emergency`，任何轻微猫狗咬伤都会触发急救警示并折叠全部内容，造成警报疲劳；而真正需要急诊的屈肌腱鞘炎（Kanavel 征）混在同一条。咬伤正确处理是当天清创、评估抗生素、破伤风和狂犬病暴露后处置。
**修改建议**：拆分。
- `handInfection`（emergency）zh：手指或手掌红肿、发热、剧痛，手指半弯着、一伸直就剧痛，或红肿迅速扩散、伴发热
- en: A red, hot, very painful, swollen finger or palm, a finger held bent that hurts badly to straighten, or redness spreading fast or with fever
- ja：指や手のひらの赤み・熱感・激痛・腫れ、指が曲がったまま伸ばすと激痛、または赤みが急に広がる・発熱を伴う
- 新增 `handBite`（sameDay，加入 `hand`、`forearmFront`、`forearmBack`）zh：被人或动物（包括猫、狗）咬伤、抓伤，或打架时拳头撞到对方牙齿（需当天就医清洗伤口，评估是否需要抗生素和破伤风针；被动物咬伤可能还需要狂犬病疫苗，越早越好）
- en: A human or animal bite or scratch (including cats and dogs), or a punch injury against someone's teeth (see a doctor the same day for wound cleaning and to check whether you need antibiotics or a tetanus shot; animal bites may also need rabies vaccine — the sooner the better)
- ja：人や動物（犬・猫を含む）にかまれた・ひっかかれた、またはけんかでこぶしが相手の歯に当たった（当日中に受診し、傷の洗浄と、抗菌薬・破傷風の予防が必要か確認を。動物の場合は狂犬病ワクチンが必要なこともあり、早いほどよい）

### R2-9 【中等】regions.ts › `childFeverLimp` 覆盖不完整（与 `childLimp` 不一致）
**问题**：`childLimp`（sameDay）已加入 `thighOuter`、`shin`、`footFront`，但更严重的 `childFeverLimp`（emergency，化脓性关节炎/骨髓炎）没有加入这些区域。儿童胫骨骨髓炎、踝关节化脓很常见于这些部位，家长点小腿或脚时只能看到较低级别的项。
**修改建议**：
- `thighOuter.redFlags`: `['hipFracture', 'childFeverLimp', 'childLimp']`
- `shin.redFlags`: `['compartment', 'coldLimb', 'stressFracture', 'childFeverLimp', 'childLimp']`
- `footFront.redFlags`: `['ankleInjury', 'diabeticFoot', 'coldLimb', 'childFeverLimp', 'childLimp']`

### R2-10 【中等】regions.ts › `abdomen` 仍缺卵巢扭转和肠梗阻
**问题**：v0.2 补了睾丸扭转（含“男孩只说肚子痛”），但女性的对应急症卵巢扭转/卵巢囊肿破裂没有；肠梗阻（腹胀、反复呕吐、不排气排便）在 `acuteAbdomen` 中也没有。两者都有时间窗、都容易被当成“肚子不舒服”。
**修改建议**：
1. 新增 `ovarianTorsion`（emergency，加入 `abdomen`、`groin`）：
   - zh：女性（包括女孩）突然发生的一侧下腹剧痛，常伴恶心呕吐（可能是卵巢扭转或卵巢囊肿破裂，需立即急诊）
   - en: In a woman or girl: sudden severe pain on one side of the lower belly, often with nausea or vomiting (possible ovarian torsion or a burst ovarian cyst — go to the emergency department now)
   - ja：女性（女の子を含む）の突然の片側の下腹部の激痛で、吐き気や嘔吐を伴うことが多い（卵巣捻転や卵巣のう腫の破裂の可能性。すぐ救急へ）
2. `acuteAbdomen` 补充：
   - zh：剧烈腹痛伴腹部发硬、呕血、黑便或便血、晕厥；或腹痛伴肚子胀、反复呕吐，且不排气、不排便
   - en: Severe abdominal pain with a hard, rigid belly, vomiting blood, black or bloody stools, or fainting; or abdominal pain with a swollen belly, repeated vomiting and not passing wind or stools
   - ja：お腹が板のように硬くなる激しい腹痛、吐血、黒色便・血便、失神。またはお腹の張りと繰り返す嘔吐があり、おならや便が出ない腹痛

### R2-11 【中等】redFlags.ts › 缺少坏死性软组织感染 / 迅速扩散的蜂窝织炎
**问题**：本工具的用户会把“肌肉剧痛”当作肌肉问题；坏死性筋膜炎早期最典型的表现正是“疼痛与外观不相称”，目前只有骨筋膜室综合征（限外伤/运动后、小腿前臂）和手部感染覆盖了一部分。这是会致命且以“肌肉痛”起病的疾病，属于重要遗漏。
**修改建议**：新增全局 `softTissueInfection`（emergency，放在 `rhabdo` 之后）：
- zh：皮肤红肿迅速扩散（数小时内明显变大），疼痛剧烈且远超外表看起来的程度，或伴发热、皮肤发紫发黑、起水疱、精神很差（可能是严重的软组织感染）
- en: Red, swollen skin that spreads fast (clearly bigger within hours), pain far worse than the skin looks, or with fever, purple or dark skin, blisters, or feeling very unwell (possible severe soft-tissue infection)
- ja：皮膚の赤みや腫れが急速に広がる（数時間ではっきり大きくなる）、見た目よりはるかに強い痛み、または発熱・皮膚の紫色や黒ずみ・水ぶくれ・ぐったりを伴う（重い軟部組織の感染症の可能性）

### R2-12 【中等】muscles.ts › `gluteusMediusMinimus.exercises` 含 `ballRelease`（与臀肌腱病禁忌矛盾）
**问题**：v0.2 已明确髋外侧痛“多为臀肌腱病”，并给“4”字拉伸、TFL 拉伸加了禁忌（避免压迫/内收），但同一肌肉和 `thighOuter`（TFL）仍推荐按摩球。在髋外侧用球压（尤其侧躺压球）正是对大转子处肌腱的压迫负荷，LEAP 试验的健康教育部分明确要求避免。`ballRelease` 的“不要压骨头”过于笼统，普通用户不会联想到大转子。
**修改建议**：从 `gluteusMediusMinimus.exercises` 移除 `ballRelease`（`tensorFasciaeLatae` 可保留，但放最后）；并在 `ballRelease.caution` 加一句：
- zh：髋外侧骨突（大转子）处疼痛、侧躺压着会痛（可能是臀肌腱病）时，不要在髋外侧用球按压，压迫会加重肌腱问题。
- en: If the pain is over the bony point on the side of the hip and hurts when you lie on it (possible gluteal tendinopathy), do not use the ball on the side of the hip — pressure makes the tendon problem worse.
- ja：股関節の外側の骨の出っぱり（大転子）が痛み、その側を下にして寝ると痛む場合（殿筋腱障害の可能性）は、股関節の外側にボールを当てないでください。圧迫で腱の問題が悪化します。

### R2-13 【中等】guidance.ts › NSAID 禁忌只出现在 `back` 组
**问题**：S-12/O-18 补全的 NSAID 禁忌只写在腰背组。用户选头颈（`headNeck` 第 4 条只说“按说明书或药师建议”）、膝（第 2 条推荐外用抗炎药）、肩、足等区域时完全看不到禁忌。目标用户难以就医，自购布洛芬的比例高，65 岁以上、抗凝药使用者风险最大。另外中国和日本常见复方感冒药也含对乙酰氨基酚，叠加服用容易超量，目前没有提示。
**修改建议**：在 `UI` 新增全局“用药安全”一条（结果页每次都显示，例如放进 `exerciseRules` 之后），`back` 组保留或缩短：
- zh：如考虑使用止痛药，请先咨询药师或医生。布洛芬等口服抗炎药不适合：有胃溃疡或胃出血史、肾病、心脏病或心衰、高血压控制不好、服后哮喘加重、怀孕（尤其 20 周后）、65 岁以上，或正在服用抗凝/抗血小板药（包括阿司匹林）者。对乙酰氨基酚不要超过说明书每日最大量，注意很多复方感冒药里也含这种成分。
- en: If you are thinking of taking painkillers, ask a pharmacist or doctor first. Anti-inflammatory tablets such as ibuprofen are not suitable if you have had a stomach ulcer or bleed, have kidney disease, heart disease or heart failure, poorly controlled blood pressure, asthma made worse by these drugs, are pregnant (especially after 20 weeks), are over 65, or take any blood thinner or antiplatelet (including aspirin). Never take more paracetamol than the daily maximum on the leaflet — many cold and flu remedies also contain it.
- ja：痛み止めを使う場合は、まず薬剤師か医師に相談してください。イブプロフェンなどの飲み薬の消炎鎮痛薬は、胃潰瘍・胃出血の既往、腎臓病、心臓病・心不全、コントロール不良の高血圧、（服用で悪化する）ぜんそく、妊娠中（特に20週以降）、65歳以上、抗凝固薬・抗血小板薬（アスピリンを含む）を服用中の人には適しません。アセトアミノフェンは添付文書の1日最大量を超えないこと。多くの総合感冒薬にも含まれているので注意してください。

### R2-14 【轻微】redFlags.ts › `hipFracture`（emergency 条目内含 sameDay 情况）
**问题**：括号“即使还能走，但负重时疼痛，也应当天拍片”属于 sameDay，但整条是 emergency。还能走的老人勾选后会看到“立即急救”并折叠全部内容，与括号文字不符。
**修改建议**：主句去掉括号；新增 `hipFractureWalk`（sameDay，区域同 `hipFracture`）：
- `hipFracture` zh：老年人摔倒后髋部、臀部、大腿或腹股沟疼痛，无法站立或行走 / en: An older person with hip, buttock, thigh or groin pain after a fall who cannot stand or walk / ja：高齢者が転倒後に股関節・お尻・太もも・足の付け根が痛み、立つことや歩くことができない
- `hipFractureWalk` zh：老年人摔倒后还能走，但髋部、腹股沟或大腿负重时疼痛（可能是不明显的髋部骨折，需当天拍片）
- en: An older person who can still walk after a fall but has hip, groin or thigh pain when bearing weight (possible hidden hip fracture — needs an X-ray the same day)
- ja：高齢者が転倒後に歩けるものの、体重をかけると股関節・足の付け根・太ももが痛む（見逃されやすい股関節の骨折の可能性。当日中にレントゲンを）

### R2-15 【轻微】guidance.ts › `headNeck` 第 4 条、regions.ts › `headFront.notMuscle`（药物过度使用性头痛阈值表述不准）
**问题**：“每月超过 10–15 天（复方或含可待因的药更少天数即可引起）”。ICHD-3 标准是：单一成分止痛药 ≥15 天/月，复方、阿片类（含可待因）、曲坦类 ≥10 天/月，持续 >3 个月。现文意是“复方 <10 天也会”，不准确，且漏了曲坦类。
**修改建议**：
- zh：每月服用单一成分止痛药（如布洛芬、对乙酰氨基酚）15 天以上，或复方止痛药、含可待因的药、曲坦类偏头痛药 10 天以上，持续超过 3 个月，反而可能导致头痛加重（药物过度使用性头痛）
- en: taking simple painkillers (such as ibuprofen or paracetamol) on 15 or more days a month, or combination painkillers, codeine-containing products or triptans on 10 or more days a month, for over 3 months, can itself make headaches worse (medication-overuse headache)
- ja：単一成分の痛み止め（イブプロフェン、アセトアミノフェンなど）を月15日以上、または配合剤・コデイン入りの薬・トリプタン系の片頭痛薬を月10日以上、3か月を超えて使うと、かえって頭痛が悪化することがあります（薬剤の使用過多による頭痛＝薬物乱用頭痛）

### R2-16 【轻微】ui.ts › `emergencyNumbers`（三语不一致，S-33 只完成一半）
**问题**：en 有“EU/India 112”，zh 没有印度，ja 没有英国、澳大利亚、印度。
**修改建议**：
- zh：急救电话：中国大陆 120 · 香港/澳门 999 · 台湾 119 · 日本 119 · 美国/加拿大 911 · 英国 999 · 澳大利亚 000 · 欧盟/印度 112
- ja：救急番号：日本 119（救急車を呼ぶか迷ったら #7119・対応地域のみ）· 中国本土 120 · 香港/マカオ 999 · 台湾 119 · アメリカ/カナダ 911 · イギリス 999 · オーストラリア 000 · EU/インド 112

### R2-17 【轻微】App.tsx / ui.ts › 急救警示内容
**问题**：① 急救警示框复用 `UI.emergencyNumbers`，ja 版包含“迷ったら #7119”。用户已勾选急救项，再给“犹豫时先打咨询电话”可能拖延呼叫 119。② 目标用户就医不便，急救警示没有“叫不到救护车怎么办”。
**修改建议**：急救警示框改用不含 #7119 的号码文本（ja：`救急番号：日本 119 · 中国本土 120 · …`，其余同上），并在 `alertEmergency` 后加一段：
- zh：如果叫不到救护车，请让他人陪同，尽快前往最近有急诊的医院；有胸痛、卒中症状或晕厥时不要自己开车。
- en: If an ambulance is not available, have someone take you to the nearest hospital with an emergency department as fast as possible — do not drive yourself if you have chest pain, stroke symptoms or have fainted.
- ja：救急車が呼べない場合は、誰かに付き添ってもらい、救急外来のある最寄りの病院へできるだけ早く向かってください。胸痛・脳卒中の症状・失神があるときは自分で運転しないでください。

### R2-18 【轻微】App.tsx / styles.css › sameDay 与 urgent 视觉相同
**问题**：sameDay 结果警示框用的是 `className="alert urgent"`，CSS 中 `.flag.sameDay` 也复用 `--urgent` 颜色。“当天”和“几天内”在视觉上没有区别，只能靠文字分辨。
**修改建议**：结果页改为 `alert sameDay`，新增 `--sameday`（介于急救红与尽快橙之间，如深橙/朱红）用于 `.alert.sameDay`、`.flag.sameDay`、`.checked-flags li.sameDay`。

### R2-19 【轻微】App.tsx › 区域危险信号未按级别排序；部分区域条目过多
**问题**：`regionFlagIds` 按数据顺序输出，例如 `headFront` 为 急救、急救、急救、急救、急救、当天、急救、尽快、尽快、急救，混杂排列；加上 15 条全局项，额头区域共 25 条，腹部 24 条（采纳 R2-10/R2-11 后会更多），容易造成警报疲劳、漏读。
**修改建议**：`regionFlagIds` 输出前按 `emergency → sameDay → urgent` 稳定排序；可考虑在每个级别前加小标题（立即急救 / 当天就医 / 尽快就医）。

### R2-20 【轻微】regions.ts › 其他覆盖缺口
- `calf`：加 `achillesRupture`（跟腱断裂患者常说“小腿像被踢了一下”，可能点小腿）。
- `heel`：加 `achillesRupture`。
- `kneeBack`：加 `coldLimb`（膝关节脱位/腘动脉损伤或腘动脉瘤血栓）。
- `groin`：加 `kidney`（输尿管结石常放射到腹股沟）。
- `shoulderFront`：可加 `pregnancy`（文本已含“肩尖痛伴头晕、晕厥”，但肩部区域看不到；只对怀孕者生效，警报成本低）。

### R2-21 【轻微】redFlags.ts › `kidney` 急诊条件不全
**问题**：只列“发热伴寒战或精神差去急诊”。无法排尿、孤立肾、怀孕的肾绞痛/肾盂肾炎都应急诊；50 岁以上第一次出现“肾绞痛”要先排除腹主动脉瘤。
**修改建议**：括号改为
- zh：（发热伴寒战、精神很差、无法排尿、只有一个肾或正在怀孕时请去急诊；50 岁以上第一次出现这种剧痛，也请去急诊排除主动脉问题）
- en: (go to the emergency department if there is fever with shivering, you feel very unwell, cannot pass urine, have only one kidney or are pregnant; if you are over 50 and this is the first time, also go to the emergency department to rule out an aortic problem)
- ja：（悪寒を伴う発熱、ぐったりしている、尿が出ない、腎臓が1つしかない、妊娠中の場合は救急へ。50歳以上で初めてこのような激痛が起きた場合も、大動脈の病気を除外するため救急へ）

### R2-22 【轻微】muscles.ts › 牵涉痛“按肌筋膜疼痛理论”未统一
**问题**：SUMMARY 称 S-19/O-33 已“统一”，但 `suboccipitals.pain`（“痛感常从后脑向头侧、眼眶后方和额头延伸”）、`quadratusLumborum.pain`（“可扩散到臀部和髋外侧”）仍用肯定语气。
**修改建议**：在这两处牵涉部分前加 zh“按肌筋膜疼痛理论，” / en "According to myofascial pain descriptions, " / ja「筋膜性疼痛の考え方では、」，句尾 ja 改为「…とされています」。例如 suboccipitals zh：后脑勺发紧；按肌筋膜疼痛理论，痛感可能从后脑向头侧、眼眶后方和额头延伸，像“箍着一条带子”。

### R2-23 【轻微】guidance.ts › `back` 第 4 条：对 NICE 的引述不准确
**问题**：“英国 NICE 指出单用对乙酰氨基酚……在不能用抗炎药时仍是相对安全的选择”。NICE NG59 原意是“不要单独使用对乙酰氨基酚治疗腰痛”；“相对安全”是本站自己的判断，不是 NICE 的说法，现在的写法把它算到了 NICE 头上。
**修改建议**：
- zh：英国 NICE 不推荐单用对乙酰氨基酚治疗腰痛（效果很小）。它的副作用相对较少，如因禁忌不能用抗炎药，可请药师判断是否适合，务必不超过说明书的每日最大量。
- en: The UK NICE guideline does not recommend paracetamol alone for low back pain (the benefit is very small). It has relatively few side effects, so if you cannot take NSAIDs, ask a pharmacist whether it suits you — never exceed the maximum daily dose on the leaflet.
- ja：英国NICEは腰痛にアセトアミノフェン単独の使用を推奨していません（効果はごくわずか）。副作用は比較的少ないため、NSAIDsが使えない場合は薬剤師に適しているか相談し、添付文書の1日最大量は必ず守ってください。

### R2-24 【轻微】翻译与措辞细节
| 位置 | 现文本 | 建议 |
|---|---|---|
| ui.ts › `kindLocal` ja | 局所 | 痛む場所そのもの（与 zh“就在痛处”对应，H-14 三语同步） |
| redFlags.ts › `rhabdo` ja | 圧迫によるけが | 重い物に挟まれる・下敷きになるけが |
| redFlags.ts › `testicular` ja | 約6時間以内の処置が必要 | 約6時間以内の手術が必要なことがあります |
| muscles.ts › `soleus.pain` en | after a jump in running | after a sudden increase in running（"jump" 容易被理解为跳跃） |
| exercises.ts › `heat` 第 3 步 zh | 冷敷……对愈合没有帮助 | 冷敷只能暂时缓解不适，没有证据表明能促进愈合（与 en/ja 的“没有证据/不加快”一致，避免绝对化） |

---

## 核对通过的项目

**产品逻辑**：S-1/O-6（急救折叠，见 R2-1 的作答沿用问题）· S-3/O-2/O-20/H-1/H-5（sameDay 三级，视觉见 R2-18）· O-19/S-1（`cannotReachDoctor`，ja 含 #7119）· Sonnet Ⅴ-3（`chestAbdomen` 组“也可能不是肌肉”前置）· H-8/O-6/S-34（提示词角色、首句急症、急救加注、无剂量、儿童/孕妇、用户语言、补充字段）。

**危险信号**：O-5 · S-5/O-9 · S-5/O-10 · O-8 · S-7/O-4 · S-2/O-26 · H-3 · H-7 · S-9 · O-11 · O-12（级别见 R2-5）· O-3 · S-4/O-4/H-2 · S-6/O-1 · O-2（覆盖见 R2-9）· H-1/O-2（与 heat 不一致见 R2-7）· O-14（咬伤分级见 R2-8）· H-6/O-23（级别混合见 R2-14）· S-11/O-24 · O-13/H-15（级别见 R2-4）· H-4/O-22/S-8 · S-10/O-25 · 肾/胆囊/糖尿病足 sameDay（胆囊矛盾见 R2-6）· 跟腱文字（级别见 R2-3）。

**区域-肌肉映射**：S-17/O-7/O-15/H-10（按摩球见 R2-12）· S-19/O-33（措辞统一见 R2-22）· S-20 · S-16/O-30/H-9 · S-31/H-11（含 `showOn`）· H-12/O-31 · S-21 · O-16 · S-29/S-30。

**内容准确性**：S-12/O-18（仅腰背组，见 R2-13、R2-23）· S-13 · S-14/Opus Ⅴ-9 · H-13 · S-15/O-29 · S-22 · S-23/O-17 · S-28 · O-27/O-28 · H-18 · H-16/O-32/S-18（阈值表述见 R2-15）· Sonnet Ⅴ-9 · Sonnet Ⅴ-6 · S-12 补充（NG226 外用）· S-18/O-34~36（Kulkarni 2015、AAOS、AHA/ACC 全名、Hölmich 1999、Stiell 1992 均核对无误）。

**翻译与可读性**：S-24/O-38 · S-25/O-42（坐骨已全部更正，无残留“座骨”）· S-26 · S-27 · O-39~O-41 · O-43 · H-14（zh 已改，ja 见 R2-24）· S-33/O-37（三语不一致见 R2-16）· S-35 · H-17。

**未采纳项（SUMMARY 第二节）**：未重提。R2-2 的 `spinalInfection` 与 S-11“腰部重复显示马尾综合征”不同，属于新的分诊不足论点。
