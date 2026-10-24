// 精细地图界面文字（三语）。由 tests/detailMap.test.ts 做三语校验。
// 措辞原则（设计文档 1.2、4.1）：不出现“你可能是”“诊断为”“最可能”；鉴别清单一律写成“需要医生核实”。
import type { L } from '../data/types';

/** 把 {key} 占位符替换为值 */
export function fmt(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

export const DETAIL_UI = {
  navDetail: { zh: '专项地图', en: 'Detail maps', ja: '詳細マップ' },
  trialBadge: { zh: '试用版', en: 'Trial', ja: '試用版' },
  loading: { zh: '正在加载…', en: 'Loading…', ja: '読み込み中…' },
  audience: {
    zh: '本页面向对康复知识有一定了解的患者：按公开指南和临床资料，列出这个位置需要考虑的情况、医生常用的检查和建议你核实的问题。',
    en: 'This page is for patients with some rehab knowledge. Based on public guidelines and clinical information, it lists what to consider for this location, the tests doctors commonly use and the questions worth checking with your doctor.',
    ja: 'このページはリハビリの知識がある程度ある方向けです。公開されたガイドラインと臨床資料にもとづき、この場所で考えるべき状態、医師がよく行う検査、医師に確認するとよい質問をまとめています。',
  },
  declaration: {
    zh: '这是根据公开指南和临床资料整理的参考意见，不是诊断。请带着核实清单找医生确认。',
    en: 'This is reference information compiled from public guidelines and clinical sources, not a diagnosis. Take the checklist to your doctor to confirm.',
    ja: 'これは公開されたガイドラインと臨床資料にもとづく参考情報で、診断ではありません。確認リストを持って医師に確認してください。',
  },
  notReviewed: {
    zh: '试用版：本页内容尚未经执业医师或康复治疗师审阅。',
    en: 'Trial: this content has not yet been reviewed by a licensed doctor or physiotherapist.',
    ja: '試用版：この内容はまだ医師や理学療法士の確認を受けていません。',
  },

  // ---------- 步骤 ----------
  stepZone: { zh: '2. 点出疼痛的位置', en: '2. Tap where it hurts', ja: '2. 痛い場所をタップ' },
  stepZoneHint: {
    zh: '最多 2 处，第一处为主要位置。有多个视角时可以切换；说不清就点图下方的“说不清”按钮。',
    en: 'Up to 2 places; the first is the main one. Switch views if there are several; if unsure, use the "not sure" button below the diagram.',
    ja: '2 か所まで、最初が主な場所です。視点が複数ある場合は切り替えられます。わからない場合は図の下の「よくわからない」ボタンを押してください。',
  },
  zoomIn: { zh: '放大', en: 'Zoom in', ja: '拡大' },
  zoomOut: { zh: '缩小', en: 'Zoom out', ja: '縮小' },
  zoomReset: { zh: '还原', en: 'Reset', ja: '元に戻す' },
  zoomHint: {
    zh: '放大后可以拖动图片查看各处，点得更准。',
    en: 'When zoomed in, drag the picture to move around and tap more precisely.',
    ja: '拡大すると図をドラッグして動かせるので、より正確にタップできます。',
  },

  orientation: {
    medial: { zh: '内侧', en: 'Inner', ja: '内側' },
    lateral: { zh: '外侧', en: 'Outer', ja: '外側' },
    anterior: { zh: '前', en: 'Front', ja: '前' },
    posterior: { zh: '后', en: 'Back', ja: '後' },
    left: { zh: '左', en: 'Left', ja: '左' },
    right: { zh: '右', en: 'Right', ja: '右' },
  } as Record<'medial' | 'lateral' | 'anterior' | 'posterior' | 'left' | 'right', L>,
  selected: { zh: '已选位置', en: 'Selected', ja: '選んだ場所' },
  noneSelected: { zh: '还没有选择位置', en: 'Nothing selected yet', ja: 'まだ選んでいません' },
  mainBadge: { zh: '主要', en: 'Main', ja: '主' },
  setMain: { zh: '设为主要', en: 'Make main', ja: '主にする' },
  remove: { zh: '移除', en: 'Remove', ja: '削除' },
  maxZones: {
    zh: '最多选 2 处。请先移除一处再添加。',
    en: 'You can choose up to 2 places. Remove one first.',
    ja: '選べるのは 2 か所までです。先に 1 か所削除してください。',
  },
  stepQuestions: { zh: '3. 描述（都可以跳过）', en: '3. Describe it (all optional)', ja: '3. 症状の説明（すべて省略可）' },
  stepFlags: { zh: '5. 危险信号自查（必答）', en: '5. Warning signs (required)', ja: '5. 危険なサインの確認（必須）' },
  stepFlagsHint: {
    zh: '有任何一条符合就勾选；都没有就点“以上都没有”。',
    en: 'Tick any that apply; if none do, press "None of these".',
    ja: '当てはまるものにチェックしてください。なければ「どれも当てはまらない」を押してください。',
  },
  flagDetails: { zh: '详情', en: 'Details', ja: '詳細' },
  noneApply: { zh: '以上都没有', en: 'None of these', ja: 'どれも当てはまらない' },
  noneChosen: { zh: '已确认：以上都没有', en: 'Confirmed: none of these', ja: '確認済み：どれも当てはまらない' },
  seeResults: { zh: '查看专业意见', en: 'See the professional view', ja: '専門的な情報を見る' },
  needSide: { zh: '请先选择左右侧。', en: 'Choose the side first.', ja: '先に左右を選んでください。' },
  needZone: { zh: '请先在图上选择至少一个位置。', en: 'Choose at least one place on the diagram first.', ja: '先に図で少なくとも 1 か所選んでください。' },
  needFlags: {
    zh: '请先完成危险信号自查：勾选符合的项目，或点“以上都没有”。',
    en: 'Please complete the warning-sign check first: tick any that apply, or press "None of these".',
    ja: '先に危険なサインの確認を済ませてください：当てはまるものにチェックするか、「どれも当てはまらない」を押してください。',
  },

  // ---------- 结果 ----------
  resultsTitle: { zh: '专业意见与核实清单', en: 'Professional view and checklist', ja: '専門的な情報と確認リスト' },
  gatedNote: {
    zh: '你勾选了需要尽快就医的危险信号。请先按上面的提示行动；下面的资料不能代替就医。',
    en: 'You ticked a warning sign that needs prompt care. Act on the advice above first; the information below does not replace seeing a doctor.',
    ja: '早めの受診が必要な危険なサインにチェックがあります。まず上の案内に従ってください。以下の情報は受診の代わりにはなりません。',
  },
  showAnyway: { zh: '我已知晓，仍要查看资料', en: 'I understand; show the information', ja: '理解しました。情報を表示する' },
  myDescription: { zh: '我的描述', en: 'My description', ja: '私の症状' },
  descMain: { zh: '主要位置：{zone}', en: 'main place: {zone}', ja: '主な場所：{zone}' },
  descAlso: { zh: '另有：{zones}', en: 'also: {zones}', ja: 'ほかに：{zones}' },
  copy: { zh: '复制', en: 'Copy', ja: 'コピー' },
  copied: { zh: '已复制', en: 'Copied', ja: 'コピーしました' },
  copyFailed: { zh: '复制失败，请手动选择文字复制', en: 'Copy failed; please select the text and copy it', ja: 'コピーできませんでした。文字を選択してコピーしてください' },
  considerTitle: { zh: '需要考虑的情况', en: 'What to consider', ja: '考えるべき状態' },
  orderNote: {
    zh: '顺序不代表可能性，不能据此判断病因；每一项都需要医生核实。',
    en: 'The order does not reflect likelihood and cannot identify the cause; each item needs checking by a doctor.',
    ja: '順番は可能性の高さを表さず、原因の判断には使えません。どの項目も医師の確認が必要です。',
  },
  zoneOf: { zh: '对应位置：', en: 'For: ', ja: '該当する場所：' },
  zoneNone: {
    zh: '这个位置目前没有核对过出处的鉴别资料，请参考下面的就医提示和部位资料。',
    en: 'There is no source-checked information for this place yet. See the care advice and area information below.',
    ja: 'この場所には、出典を確認した資料がまだありません。下の受診の目安と部位の情報を参照してください。',
  },
  supporting: { zh: '支持的特征', en: 'Features that fit', ja: '当てはまる特徴' },
  against: { zh: '不支持 / 需要警惕', en: 'Features against / watch for', ja: '当てはまらない特徴・注意点' },
  tests: { zh: '医生常用的检查', en: 'Tests doctors commonly use', ja: '医師がよく行う検査' },
  testsNote: {
    zh: '这些检查由医生操作，这里只说明它们看什么，不提供操作步骤。',
    en: 'These are done by a doctor. Only their purpose is described here, not how to do them.',
    ja: 'これらは医師が行う検査です。ここでは目的だけを説明し、やり方は載せていません。',
  },
  imaging: { zh: '影像', en: 'Imaging', ja: '画像検査' },
  verify: { zh: '建议问医生', en: 'Ask your doctor', ja: '医師に確認したいこと' },
  matchTag: { zh: '与你的描述相同', en: 'Same as your description', ja: 'あなたの説明と同じ' },
  matchNote: {
    zh: '标有“与你的描述相同”的只是单条特征与你的回答一致，不是诊断，也不代表这一项更可能。',
    en: 'A "Same as your description" tag only means one feature matches your answer. It is not a diagnosis and does not make that item more likely.',
    ja: '「あなたの説明と同じ」は、その特徴 1 つが回答と一致するという意味だけで、診断ではなく、その項目の可能性が高いという意味でもありません。',
  },
  seeDoctorTitle: { zh: '什么时候该看医生', en: 'When to see a doctor', ja: '受診の目安' },
  exercisesTitle: { zh: '相关练习', en: 'Related exercises', ja: '関連する運動' },
  exercisesNote: {
    zh: '按部位列出的通用练习，不是针对某一种情况的方案；剂量和进阶请与医生或治疗师确认。',
    en: 'General exercises for this area, not a plan for any one condition. Confirm dose and progression with your doctor or physiotherapist.',
    ja: 'この部位の一般的な運動で、特定の状態のためのプランではありません。量と進め方は医師や理学療法士に確認してください。',
  },

  // ---------- 核实清单 ----------
  checklistTitle: { zh: '就诊核实清单', en: 'Checklist for my appointment', ja: '受診用の確認リスト' },
  checklistDisclaimer: {
    zh: '（患者自选位置与回答；依据公开资料整理，不是诊断）',
    en: '(Location and answers chosen by the patient; compiled from public sources, not a diagnosis)',
    ja: '（場所と回答は患者自身が選択。公開資料にもとづく整理で、診断ではありません）',
  },
  checklistFlags: { zh: '已勾选的危险信号', en: 'Warning signs ticked', ja: 'チェックした危険なサイン' },
  checklistConsider: { zh: '请医生排除或确认的情况', en: 'Conditions to rule out or confirm', ja: '除外・確認してほしい状態' },
  checklistTests: { zh: '想请医生做或解释的检查', en: 'Tests to ask about', ja: '実施・説明してほしい検査' },
  checklistQuestions: { zh: '我想问的问题', en: 'My questions', ja: '聞きたいこと' },
  checklistAfter: { zh: '就诊后记录', en: 'After the appointment', ja: '受診後の記録' },
  afterJudgement: { zh: '医生的判断：', en: "Doctor's assessment:", ja: '医師の判断：' },
  afterTests: { zh: '做了哪些检查：', en: 'Tests done:', ja: '行った検査：' },
  afterPlan: { zh: '给的方案：', en: 'Plan given:', ja: '示された方針：' },
  checklistEditHint: {
    zh: '可以删掉不想问的检查和问题，也可以补充自己的问题；复制和打印的是改过的清单。',
    en: 'You can remove tests and questions you do not want to ask, and add your own questions; copying and printing use the edited list.',
    ja: '聞かなくてよい検査や質問は削除でき、自分の質問も追加できます。コピーと印刷には編集後のリストが使われます。',
  },
  removeItem: { zh: '删掉', en: 'Remove', ja: '削除' },
  restoreItems: { zh: '恢复删掉的条目', en: 'Restore removed items', ja: '削除した項目を戻す' },
  addQuestion: { zh: '补充我的问题', en: 'Add my own question', ja: '自分の質問を追加' },
  add: { zh: '添加', en: 'Add', ja: '追加' },
  afterHint: {
    zh: '看完医生后在这里记下医生怎么说（只存在这个页面，离开或重新开始就会清空）；可以转存为“我的康复”里的一次就诊。',
    en: 'After the appointment, note what the doctor said here (kept only on this page; leaving or starting over clears it). You can save it as a visit in My rehab.',
    ja: '受診後、医師の説明をここに記録できます（このページにだけ保持され、離れるかやり直すと消えます）。「マイリハビリ」の受診記録として保存できます。',
  },
  saveAsVisit: { zh: '转存为一次就诊', en: 'Save as a visit', ja: '受診記録として保存' },
  afterEmpty: { zh: '请先填写至少一项就诊后记录。', en: 'Fill in at least one after-appointment field first.', ja: '受診後の記録を少なくとも 1 つ入力してください。' },
  copyChecklist: { zh: '复制清单', en: 'Copy checklist', ja: 'リストをコピー' },
  print: { zh: '打印', en: 'Print', ja: '印刷' },

  // ---------- 影像报告（阶段 3.5） ----------
  stepImaging: { zh: '4. 已有影像报告？（可选）', en: '4. Have an imaging report? (optional)', ja: '4. 画像検査の報告書がありますか？（任意）' },
  stepImagingHint: {
    zh: '勾选报告里出现的词，可以填写报告上的侧别和节段。这里不读取报告原文；没有列出的词，可以在下面的 AI 提示词里粘贴原文。',
    en: 'Tick the terms that appear on your report and, if you like, the side and level it gives. The report itself is not read here; for terms not listed, paste the report into the AI prompt below.',
    ja: '報告書に出てくる言葉にチェックし、必要なら左右や部位（高さ）も入力してください。報告書の原文はここでは読み取りません。一覧にない言葉は、下の AI プロンプトに原文を貼り付けてください。',
  },
  modality: {
    mri: { zh: 'MRI', en: 'MRI', ja: 'MRI' },
    xray: { zh: 'X 线', en: 'X-ray', ja: 'X 線' },
    us: { zh: '超声', en: 'Ultrasound', ja: '超音波' },
    ct: { zh: 'CT', en: 'CT', ja: 'CT' },
  } as Record<'mri' | 'xray' | 'us' | 'ct', L>,
  reportSide: { zh: '报告写的侧别', en: 'Side on the report', ja: '報告書の左右' },
  reportSides: {
    left: { zh: '左侧', en: 'left', ja: '左' },
    right: { zh: '右侧', en: 'right', ja: '右' },
    both: { zh: '双侧', en: 'both sides', ja: '両側' },
  } as Record<'left' | 'right' | 'both', L>,
  levelUnspecified: { zh: '报告所写节段', en: 'the reported level', ja: '報告書の高さ' },
  sideNotOnReport: { zh: '报告未写侧别', en: 'Not stated on the report', ja: '報告書に記載なし' },
  level: { zh: '节段（如 L4/5、C5/6）', en: 'Level (e.g. L4/5, C5/6)', ja: '高さ（例：L4/5、C5/6）' },
  imagingTitle: { zh: '影像报告对照', en: 'Imaging report comparison', ja: '画像検査の報告書との照合' },
  meaning: { zh: '这个词的意思', en: 'What it means', ja: 'この言葉の意味' },
  asymptomatic: { zh: '没有症状的人中', en: 'In people without symptoms', ja: '症状のない人では' },
  typical: { zh: '通常对应的症状', en: 'Symptoms it usually goes with', ja: 'ふつう伴う症状' },
  grades: { zh: '分级 / 分型', en: 'Grades / types', ja: 'グレード・分類' },
  compareTitle: { zh: '并排对照', en: 'Side by side', ja: '並べて比較' },
  compareNote: {
    zh: '这里只把两边并排列出，不判断是否一致；差异的原因请医生解释。',
    en: 'This only lists both sides next to each other and does not judge whether they match; ask your doctor to explain any differences.',
    ja: 'ここでは両方を並べるだけで、一致するかどうかは判断しません。違いの理由は医師に説明してもらってください。',
  },
  colReport: { zh: '报告 / 这个词通常对应', en: 'Report / what this term usually goes with', ja: '報告書・この言葉がふつう伴うもの' },
  colMine: { zh: '我的描述', en: 'My description', ja: '私の症状' },
  rowSide: { zh: '侧别', en: 'Side', ja: '左右' },
  rowZone: { zh: '位置', en: 'Location', ja: '場所' },
  rowRadiation: { zh: '放射范围', en: 'Spread', ja: '広がり' },
  notAnswered: { zh: '未回答', en: 'Not answered', ja: '未回答' },
  imagingAlertTitle: {
    zh: '你勾选的报告用语需要先注意这条危险信号',
    en: 'A term you ticked on your report goes with this warning sign',
    ja: 'チェックした報告書の言葉は、この危険なサインに注意が必要です',
  },
  checklistImaging: { zh: '报告上的发现', en: 'Findings on my report', ja: '報告書の所見' },

  // ---------- AI 提示词与保存（阶段 4） ----------
  reportText: { zh: '影像报告原文（可选，只用于生成下面的提示词）', en: 'Imaging report text (optional, only used for the prompt below)', ja: '画像検査の報告書の原文（任意。下のプロンプトの作成にのみ使用）' },
  reportPrivacy: {
    zh: '粘贴前请删除姓名、病历号、医院等身份信息。原文只在本页使用，不会保存或上传；复制到外部 AI 工具即表示交给该服务处理。',
    en: 'Remove your name, record number, hospital and other identifying details before pasting. The text is used on this page only and is not saved or uploaded; copying it into an outside AI tool hands it to that service.',
    ja: '貼り付ける前に、氏名・カルテ番号・病院名など個人が特定できる情報を削除してください。原文はこのページでのみ使い、保存も送信もしません。外部の AI に貼り付けると、そのサービスに渡すことになります。',
  },
  saveToJournal: { zh: '保存到“我的康复”', en: 'Save to "My rehab"', ja: '「マイリハビリ」に保存' },
  saveToJournalHint: {
    zh: '保存位置、回答和勾选的报告用语，交接单上会显示“我的描述”。',
    en: 'Saves the location, answers and ticked report terms; the handoff sheet will show "My description".',
    ja: '場所・回答・チェックした報告書の言葉を保存し、引き継ぎシートに「私の症状」を表示します。',
  },

  restart: { zh: '重新开始', en: 'Start over', ja: '最初から' },
  backToTriage: { zh: '返回疼痛自查', en: 'Back to pain check', ja: '痛みチェックに戻る' },
  entryFromTriage: {
    knee: { zh: '进入膝部精细地图（专业版）', en: 'Open the knee detail map (professional)', ja: '膝の詳細マップを開く（専門版）' },
    lowBack: { zh: '进入腰部精细地图（专业版）', en: 'Open the low back detail map (professional)', ja: '腰の詳細マップを開く（専門版）' },
    neck: { zh: '进入颈部精细地图（专业版）', en: 'Open the neck detail map (professional)', ja: '首の詳細マップを開く（専門版）' },
  } as Record<string, L>,
  notHereTitle: { zh: '也可能不是这里的问题', en: 'It may not be coming from here', ja: 'ここが原因ではないこともあります' },
  radiationFigure: {
    zh: '示意图：只表示疼痛向下延伸到哪里，不对应具体神经。',
    en: 'Illustration only: shows how far down the pain reaches, not which nerve is involved.',
    ja: '説明図：痛みがどこまで下に広がるかを示すだけで、特定の神経を示すものではありません。',
  },
};

/** 分诊结果页哪些部位卡片显示“进入精细地图”入口（不引入 detailMaps.ts，避免拖大主包；测试保证与 parentRegions 一致） */
export const DETAIL_ENTRY_REGIONS: Record<string, string> = { kneeFront: 'knee', kneeBack: 'knee', lowerBack: 'lowBack', buttock: 'lowBack', neckBack: 'neck', neckFront: 'neck' };
