// 练习的逐条出处：每个练习分“动作本身 / 剂量 / 注意事项”三部分标注（规则同 evidence.ts）。
//
// 补充规则（2026-10-20 建立）：
// - 动作优先用全球可直接打开的患者练习页（NHS inform、NHS、AAOS OrthoInfo、NHS 医院理疗讲义），
//   摘录为原文逐字句子；书籍用《ACSM's Resources for the Personal Trainer》第 6 版，定位到 章 › 节 › 图注/段落。
// - 次数、组数、每天几轮大多是本项目的入门约定：只有原文给出相同或相近数字时才标 direct/partial，
//   否则标 none 并在 note 里写明参考页面给的数字，不拿一般原则去“证明”具体剂量。
// - 修改后运行 npm test 与 npm run verify:evidence（书籍摘录可用 EVIDENCE_BOOK_TEXT 对照本地电子文本）。
import type { Citation, ExerciseEvidence, L } from './types';

const n = (zh: string, en: string, ja: string): L => ({ zh, en, ja });
const d = (source: string, locator: string, quote: string): Citation => ({ support: 'direct', source, locator, quote });
const p = (source: string, locator: string, quote: string, note: L): Citation => ({ support: 'partial', source, locator, quote, note });
const none = (note: L): Citation => ({ support: 'none', note });

const CH16 = 'Chapter 16 Guidelines for Designing Flexibility Programs';
const FIGS = 'Types of Stretching (static stretch figures)';
/** ACSM 私教教材第 16 章 */
const tr = (section: string, item: string, quote: string, note?: L): Citation =>
  ({ support: note ? 'partial' : 'direct', source: 'acsm-trainer-6', book: { chapter: CH16, section, item }, quote, ...(note ? { note } : {}) });
const OSTEO = 'Precautions for Individuals with Health Concerns › Osteoporosis';
const OSTEO_ITEM = 'Paragraph beginning "Osteoporosis is a disease in which bone mineral density (BMD) is reduced", closing list';

/** 通用拉伸剂量（exercises.ts 的 STRETCH_DOSE） */
const stretchDose = (): Citation[] => [
  d('nhsinform-ex-knee', 'How many and how often – Stretching exercises', 'You should try to hold stretches for 20 to 30 seconds if possible.'),
  p('nhsinform-ex-knee', 'How many and how often – Stretching exercises', 'do 2 to 3 sets of stretches. Aim to do this 2 to 3 times a day.',
    n('NHS inform 建议每天 2–3 次（其各部位练习页写法相同）；本项目写每天 1–2 轮，更保守。', 'NHS inform suggests 2–3 times a day (the same advice appears on its other body-area pages); this project suggests a more conservative 1–2 rounds a day.', 'NHS informは1日2〜3回を勧めています（他の部位のページも同じ記載）。本プロジェクトはより控えめに1日1〜2セットとしています。')),
  tr('Flexibility Program Development › Frequency', 'Paragraph beginning "It is currently recommended that stretches be performed at least 2–3 d ∙ wk−1"',
    'stretching exercises are most effective when performed daily, including two to four stretch repetitions per muscle group'),
  tr('Flexibility Program Development › Volume', 'Paragraph beginning "A total of 60 seconds of flexibility exercises per joint is recommended."',
    'two 30-s stretches or three 20-s stretches or four 15-s stretches',
    n('ACSM 以每个关节每次累计 60 秒为目标，并指出一天多次拉伸未见额外益处；“每天 1–2 轮”是本项目的安排。', 'ACSM aims for 60 seconds per joint per session and notes no added benefit from stretching more than once a day; "1–2 rounds a day" is this project’s choice.', 'ACSMは1関節あたり1回合計60秒を目標とし、1日に複数回行っても上乗せ効果は見られないとしています。「1日1〜2セット」は本プロジェクトの設定です。')),
];

/** NHS inform 的疼痛分级：允许到 5/10，本项目更严格（≤3/10） */
const painRule = (source: string): Citation[] => [
  p(source, 'How to tell if you’re exercising at the right level – Pain during exercise', 'Aim to keep your pain within a rating of 0 to 5.',
    n('NHS inform 允许练习时疼痛到 5/10；本项目用更严格的 3/10。', 'NHS inform accepts pain up to 5/10 during exercise; this project uses a stricter 3/10.', 'NHS informは運動中の痛みを5/10まで許容しています。本プロジェクトはより厳しい3/10を目安にしています。')),
  d(source, 'Pain after exercise', 'your pain should be no worse the morning after you’ve exercised'),
];

const noStop = (source: string): Citation => d(source, 'When to stop', 'Stop these exercises if they make your symptoms worse, or if they cause new pain.');

/** 剂量为本项目约定；ref 写参考页面的数字 */
const ownDose = (zh: string, en: string, ja: string): Citation[] => [none(n(
  `次数、组数和频率是本项目的入门约定。${zh}`,
  `The repetitions, sets and frequency are this project’s starting convention. ${en}`.trim(),
  `回数・セット数・頻度は本プロジェクトの開始時の目安です。${ja}`,
))];

const ownCaution = (zh: string, en: string, ja: string): Citation =>
  none(n(`本项目的安全提示，核对过的来源中未找到对应原文。${zh}`, `A safety note by this project; no matching passage was found in the sources checked. ${en}`.trim(), `本プロジェクトの安全上の注意で、確認した出典に該当する記述は見つかりませんでした。${ja}`));

const hipReplacement = (): Citation => tr('Precautions for Individuals with Health Concerns › Hip Fracture or Replacement',
  'Paragraph beginning "For individuals who have recently had a hip fracture or hip replacement", list', 'Hip flexion (thigh more than parallel to floor)',
  n('ACSM 建议髋部骨折或置换术后不久避免过度屈髋、内收、内旋；“听从手术医生意见”是本项目的说法。', 'ACSM advises avoiding excessive hip flexion, adduction and internal rotation soon after hip fracture or replacement; "follow your surgeon’s advice" is this project’s wording.', 'ACSMは股関節骨折・置換術後まもない時期に過度な屈曲・内転・内旋を避けるよう勧めています。「執刀医の指示に従う」は本プロジェクトの表現です。'));

const leap = (zh: string, en: string, ja: string): Citation => p('leap-2018', 'Abstract – Objective', 'a programme of load management education plus exercise',
  n(`LEAP 试验支持臀肌腱病采用负荷管理教育加运动；摘要未提及拉伸或按压。${zh}`, `The LEAP trial supports load-management education plus exercise for gluteal tendinopathy; the abstract does not mention stretching or pressure. ${en}`, `LEAP試験は殿筋腱障害に負荷管理の教育と運動を支持していますが、抄録はストレッチや圧迫に触れていません。${ja}`));

const kneeCaution = (): Citation[] => [
  p('nhs-knee', 'Urgent advice', 'your knee locks, gives way or painfully clicks',
    n('NHS 把膝锁住、打软腿列为需尽快就医的情形；“红肿热”和术后按专属方案为本项目整合。', 'NHS lists locking and giving way as reasons to get urgent advice; the hot swollen knee and post-surgery wording are this project’s summary.', 'NHSはひざの引っかかり・膝くずれを早めの受診理由に挙げています。熱をもつ腫れや術後の扱いは本プロジェクトのまとめです。')),
  d('nhs-knee', 'Urgent advice', 'you cannot move your knee or put any weight on it'),
  ...painRule('nhsinform-ex-knee'),
];

export const EXERCISE_EVIDENCE: Record<string, ExerciseEvidence> = {
  // ======================= 补充：膝 / 腰（原先只有页面级链接） =======================
  quadSet: {
    movement: [
      d('nhsinform-ex-knee', 'Video 2 in the playlist – written steps show when that video is selected', 'Tighten your thigh muscle and gently push the back of your knee into the bed.'),
      p('cuh-early-knee', 'Phase 1 video transcript – static quads', 'hold the contraction for 5 to 8 seconds and',
        n('CUH 保持 5–8 秒、NHS inform 保持 10 秒；本项目写约 5 秒。膝下垫薄毛巾为本项目说法。', 'CUH holds 5–8 seconds and NHS inform 10 seconds; this project says about 5. The thin towel under the knee is this project’s.', 'CUHは5〜8秒、NHS informは10秒保持です。本プロジェクトは約5秒。ひざ下の薄いタオルは本プロジェクトの記載です。')),
    ],
    dose: ownDose('CUH 早期为每次 6–12 次、每天 3–4 次，之后 8–15 次 × 2–3 组、每周 4–5 次。', 'CUH suggests 6–12 repetitions 3–4 times a day early on, then 8–15 × 2–3 sets 4–5 times a week.', 'CUHは初期に6〜12回を1日3〜4回、その後8〜15回×2〜3セットを週4〜5回としています。'),
    caution: kneeCaution(),
  },
  seatedKneeExtension: {
    movement: [
      d('aaos-prog-knee', '7. Leg Extensions', 'Sit up straight on a chair or bench.'),
      d('cuh-early-knee', 'Phase 1 video transcript – sitting knee extension', 'In a sitting position fully straighten the knee,'),
      none(n('“先不加负重、由治疗师调整负荷与幅度”是本项目的安排。', '"Start unweighted and have a therapist adjust load and range" is this project’s arrangement.', '「まず重りなしで、負荷と範囲は療法士が調整」は本プロジェクトの設定です。')),
    ],
    dose: ownDose('AAOS 为 3 组 × 10 次、每周 4–5 天；CUH 见股四头肌静力收缩。', 'AAOS gives 3 sets of 10, 4–5 days a week; CUH as for quadriceps setting.', 'AAOSは10回×3セットを週4〜5日、CUHは大腿四頭筋セッティングと同じです。'),
    caution: kneeCaution(),
  },
  miniSquat: {
    movement: [
      d('nhs-ex-strength', 'Mini-squats', 'Rest your hands on the back of the chair for stability and stand with your feet hip-width apart.'),
      d('nhs-ex-strength', 'Mini-squats', 'Slowly bend your knees as far as is comfortable, keeping them facing forwards.'),
      d('cuh-early-knee', 'Phase 2 video transcript – squat', 'Start with a smaller squat'),
    ],
    dose: ownDose('NHS 为重复 5 次；AAOS 半蹲为 3 组 × 10 次。', 'NHS suggests 5 repetitions; AAOS half squats 3 sets of 10.', 'NHSは5回、AAOSのハーフスクワットは10回×3セットです。'),
    caution: kneeCaution(),
  },
  hamstringCurl: {
    movement: [
      d('aaos-prog-knee', '5. Hamstring Curls', 'Hold onto the back of a chair or a wall for balance.'),
      d('aaos-prog-knee', '5. Hamstring Curls', 'Bend your affected knee and raise your heel toward the ceiling as far as possible without pain.'),
      d('aaos-prog-knee', '5. Hamstring Curls', 'Flex your foot and keep your knees close together.'),
    ],
    dose: ownDose('AAOS 为 3 组 × 10 次、每周 4–5 天，每次保持 5 秒。', 'AAOS gives 3 sets of 10, 4–5 days a week, with a 5-second hold.', 'AAOSは10回×3セットを週4〜5日、5秒保持です。'),
    caution: [
      p('nhs-dvt', 'Symptoms of DVT', 'throbbing pain in 1 leg (rarely both legs), usually in the calf or thigh',
        n('支持“小腿或膝后新出现肿痛先排查血栓”；其余（急性拉伤、肌腱撕脱、膝不稳）为本项目的提示。', 'Supports checking new calf or back-of-knee swelling for a clot first; the acute strain, avulsion and instability points are this project’s.', 'ふくらはぎ・ひざ裏の新たな腫れや痛みはまず血栓を確認、を支持します。急性の肉離れ・腱の剥離・不安定性は本プロジェクトの注意です。')),
    ],
  },
  abdominalBrace: {
    movement: [
      p('aaos-prog-spine', '10. Abdominal Bracing', 'Tighten your abdominal muscles so that your stomach pulls away from your waistband (toward the floor).',
        n('AAOS 的提示是把腰贴平地面、保持 15 秒；本项目强调不要强压腰背、保持 5 秒。', 'AAOS’s tip is to flatten the lower back into the floor and hold 15 seconds; this project says not to force the back flat and holds 5 seconds.', 'AAOSは腰を床に押し付けて15秒保持としていますが、本プロジェクトは腰を無理に押し付けず5秒保持としています。')),
      d('cuh-back-mobility', '5. Core muscle contraction', 'Breathe normally and do not allow your back to arch off floor.'),
    ],
    dose: ownDose('AAOS 为 5 次、每天，每次保持 15 秒。', 'AAOS gives 5 repetitions daily with 15-second holds.', 'AAOSは毎日5回、15秒保持です。'),
    caution: [ownCaution('腹痛、术后、疝气与放射痛的停止规则由本项目整理。', 'The abdominal pain, surgery, hernia and radiating-pain rules are this project’s.', '腹痛・術後・ヘルニア・放散痛の中止基準は本プロジェクトの整理です。')],
  },
  modifiedSidePlank: {
    movement: [
      d('aaos-prog-spine', '8. Modified Side Plank', 'Your elbow should be directly under your shoulder with your forearm extended on the floor in front of you.'),
      p('aaos-prog-spine', '8. Modified Side Plank', 'Tighten your abdominal muscles and raise your hip off of the floor.',
        n('AAOS 只让下方腿微屈并可进阶到伸直；本项目两膝都弯曲，作为入门。', 'AAOS bends only the bottom leg slightly and can progress to a straight leg; this project keeps both knees bent as a starting version.', 'AAOSは下側の脚を軽く曲げるだけで、伸ばす方向へ進めます。本プロジェクトは入門として両ひざを曲げます。')),
    ],
    dose: [
      p('aaos-prog-spine', '8. Modified Side Plank', 'Keep your body straight and hold this position for 15 seconds.',
        n('AAOS 保持 15 秒、每天 5 次；本项目从 3–5 秒、隔天开始。', 'AAOS holds 15 seconds, 5 times daily; this project starts with 3–5-second holds every other day.', 'AAOSは15秒保持を毎日5回、本プロジェクトは3〜5秒保持を1日おきから始めます。')),
    ],
    caution: [ownCaution('肩肘痛、髋外侧受压痛、术后/骨折/孕期的提示由本项目整理。', 'The shoulder/elbow, outer-hip, surgery, fracture and pregnancy points are this project’s.', '肩・ひじ、股関節外側、術後・骨折・妊娠の注意は本プロジェクトの整理です。')],
  },
  stationaryCycling: {
    movement: [
      p('nhs-knee-replacement-alt', 'Alternatives to knee replacement', 'low-impact exercise such as swimming, walking or cycling, and muscle strengthening in the knee',
        n('NHS 把骑车列为低冲击运动；座椅高度、低阻力起步等细节为本项目说明。', 'NHS lists cycling as low-impact exercise; seat height and low-resistance details are this project’s.', 'NHSは自転車を低衝撃運動に挙げています。サドルの高さや低負荷から始める点は本プロジェクトの説明です。')),
      p('nice-ng226', 'Recommendation 1.3.1', 'offer therapeutic exercise tailored to their needs (for example, local muscle strengthening, general aerobic fitness)',
        n('NICE 支持骨关节炎的有氧运动，未特指固定自行车。', 'NICE supports aerobic exercise for osteoarthritis in general, not stationary cycling specifically.', 'NICEは変形性関節症に有酸素運動全般を勧めていますが、固定式自転車に限定してはいません。')),
    ],
    dose: [
      p('aaos-prog-knee', 'Getting started – Warmup', 'warm up with 5 to 10 minutes of low impact activity, like walking or riding a stationary bicycle',
        n('AAOS 用 5–10 分钟骑车热身；“先试 5 分钟、按耐受逐步增加”是本项目的说法。', 'AAOS uses 5–10 minutes of cycling as a warm-up; "try 5 minutes and build as tolerated" is this project’s wording.', 'AAOSはウォームアップとして5〜10分の自転車を挙げています。「まず5分、様子を見て延ばす」は本プロジェクトの表現です。')),
    ],
    caution: [ownCaution('胸痛、异常气促、头晕时停止，指向本站危险信号。', 'Stopping for chest pain, unusual breathlessness or dizziness points to this site’s warning signs.', '胸痛・異常な息切れ・めまいで中止し、当サイトの危険信号へ案内します。')],
  },

  // ======================= 头颈 =======================
  upperTrapStretch: {
    movement: [
      d('nhs-ex-flexibility', 'Neck stretch', 'hold your left shoulder down with your right hand'),
      d('nhs-ex-flexibility', 'Neck stretch', 'Slowly tilt your head to the right while holding your shoulder down.'),
      p('cuh-neck', 'Stretching exercises – Upper trapezius and sternocleidomastoid stretch in sitting', 'Do not pull on the head with the right/left hand.',
        n('CUH 的版本另加低头和转头，并用手抓椅子固定肩；本项目是单纯侧屈，同样不用手拉头。', 'CUH’s version adds flexion and rotation and holds the chair to anchor the shoulder; this project uses a pure side bend, also without pulling the head.', 'CUHの方法は前屈と回旋を加え、いすをつかんで肩を固定します。本プロジェクトは単純な側屈で、同じく手で頭を引きません。')),
    ],
    dose: [
      ...stretchDose(),
      p('nhs-ex-flexibility', 'Neck stretch', 'Hold each stretch for 5 seconds and repeat 3 times on each side.',
        n('NHS 这套面向老年人的颈部拉伸只保持 5 秒；20–30 秒依据通用拉伸建议。', 'This NHS routine for older adults holds the neck stretch for only 5 seconds; the 20–30 seconds follows general stretching guidance.', 'NHSの高齢者向けルーティンは首のストレッチを5秒保持としています。20〜30秒は一般的なストレッチの推奨によります。')),
    ],
    caution: [
      p('cuh-neck', 'Stretching exercises – Upper trapezius and sternocleidomastoid stretch in sitting', 'Stop this exercise if dizziness occurs.',
        n('CUH 写明头晕即停；手臂发麻是本项目补充。', 'CUH names dizziness; arm tingling is this project’s addition.', 'CUHはめまいで中止と明記しています。腕のしびれは本プロジェクトの追加です。')),
    ],
  },
  levatorStretch: {
    movement: [
      p('cuh-neck', 'Stretching exercises – Levator scapulae stretch', 'With the right/left hand, grasp the chair or sit on the hand and lean the body towards the left/right until a stretch is felt.',
        n('CUH 描述低头、转头、侧屈，另一手放头顶引导；“鼻子看腋下”和 45 度是本项目的提示语。', 'CUH describes bending forward, turning and side-bending with the other hand guiding the head; "nose to armpit" and 45° are this project’s cues.', 'CUHは前屈・回旋・側屈をもう一方の手で導く方法を示しています。「鼻を脇の下へ」と45度は本プロジェクトの言い方です。')),
      d('cuh-neck', 'Stretching exercises – Levator scapulae stretch', 'Do not pull the head with the left/right hand.'),
    ],
    dose: stretchDose(),
  },
  chinTuck: {
    movement: [
      d('cuh-neck', 'Stretching exercises – Chin retraction', 'pull your chin in, keeping your neck and back straight (not tipping your head forwards)'),
      none(n('仰卧抬头 1–2 厘米的颈深屈肌进阶在可直接打开的患者页面中未找到原文，属临床常用做法。', 'The lying head-lift progression for the deep neck flexors was not found on an openly reachable patient page; it reflects common clinical practice.', '仰向けで頭を1〜2cm浮かせる深層屈筋の段階は、公開の患者向けページでは見つからず、臨床でよく用いられる方法です。')),
    ],
    dose: ownDose('CUH 留给理疗师填写次数；NHS inform 建议从 2–3 次开始、逐步到约 10 次。', 'CUH leaves the number for the physiotherapist to fill in; NHS inform suggests starting with 2–3 and building to about 10.', 'CUHは回数を理学療法士が記入する形式で、NHS informは2〜3回から約10回へ増やすとしています。'),
  },
  scaleneStretch: {
    movement: [
      d('cuh-neck', 'Stretching exercises – Scalene stretch', 'With the right/left hand, grasp the chair or sit on the hand.'),
      p('cuh-neck', 'Stretching exercises – Scalene stretch', 'Take the head backwards slightly, take the right/left ear towards the shoulder and slowly turn the head to the right/left.',
        n('CUH 还用另一手按住锁骨内端；本项目省略这一步，并把后仰限制为“一点点”。CUH 的左右写法较难对应，本项目采用向对侧侧屈的常见描述。', 'CUH also holds the inner end of the collarbone with the other hand; this project omits that and keeps the backward tilt very small. CUH’s right/left wording is hard to map; this project uses the usual side-bend away from the stretched side.', 'CUHはもう一方の手で鎖骨の内側を押さえますが、本プロジェクトは省略し、後ろへの傾きをごく小さくしています。CUHの左右の書き方は対応が分かりにくく、本プロジェクトは伸ばす側と反対へ倒す一般的な方法を採っています。')),
    ],
    dose: stretchDose(),
    caution: [
      p('cuh-neck', 'Stretching exercises – Upper trapezius and sternocleidomastoid stretch in sitting', 'Stop this exercise if dizziness occurs.',
        n('CUH 对相邻的颈部拉伸写明头晕即停；视物模糊、手臂发麻及老年人/颈椎病的提示为本项目补充。', 'CUH gives this stop rule for the neighbouring neck stretch; blurred vision, arm tingling and the advice for older adults or neck arthritis are this project’s additions.', 'CUHは隣の首のストレッチにこの中止基準を示しています。かすみ目、腕のしびれ、高齢者・頸椎の病気への注意は本プロジェクトの追加です。')),
    ],
  },
  neckRom: {
    movement: [
      d('nhsinform-ex-neck', 'Video 1 in the playlist – written steps show when that video is selected', 'slowly turn your head to one side as far as is comfortable'),
      d('nhsinform-ex-neck', 'Video 2 in the playlist – written steps show when that video is selected', 'slowly tilt your head towards one shoulder as far as is comfortable'),
      d('nhsinform-ex-neck', 'Video 3 in the playlist – written steps show when that video is selected', 'Facing forwards, bring your chin down towards your chest.'),
      tr(FIGS, 'Figure 16.2 (Forward flexion and extension), caption', 'Avoid dropping head back onto the upper back.',
        n('支持抬头幅度要小；书中是拉伸示范，并非颈痛处方。', 'Supports keeping the upward look small; the book shows a stretch, not a neck-pain prescription.', '上を向く動きを小さくする点を支持します。本書の図はストレッチの例で、首の痛みの処方ではありません。')),
    ],
    dose: [
      d('nhsinform-ex-neck', 'How many and how often – Movement exercises', 'It’s better to do small amounts throughout the day.'),
      p('nhsinform-ex-neck', 'How many and how often – Movement exercises', 'Over time you can try to increase the number of repetitions you do to around 10.',
        n('NHS inform 建议从 2–3 次开始逐步增加到约 10 次；“每方向 5–10 次”是本项目的概括。', 'NHS inform suggests starting with 2–3 and building to about 10; "5–10 in each direction" is this project’s summary.', 'NHS informは2〜3回から約10回へ増やすとしています。「各方向5〜10回」は本プロジェクトのまとめです。')),
    ],
    caution: [ownCaution('原文只要求缓慢、在舒适范围内活动。', 'The sources only ask for slow movement within comfort.', '原文はゆっくり、楽な範囲で動かすことのみを求めています。')],
  },
  suboccipitalRelease: {
    movement: [
      none(n('可直接打开的患者页面和 ACSM 私教教材都没有“网球垫在后脑下沿”的做法，属临床常用自我放松。', 'Neither the openly reachable patient pages nor the ACSM trainer textbook describe resting the skull base on tennis balls; it is a common self-release technique.', '公開の患者向けページにもACSMの教科書にも、テニスボールを後頭部の下に当てる方法はなく、臨床でよく使われるセルフリリースです。')),
      p('nhs-tth', 'How to ease a tension headache – Do', 'try doing activities to help you relax like exercise, yoga and massage',
        n('只支持按摩、放松的一般作用，不是这一具体手法。', 'Supports massage and relaxation in general only, not this specific technique.', 'マッサージやリラックスの一般的な効果のみを支持し、この方法そのものではありません。')),
    ],
    dose: ownDose('', '', ''),
    caution: [ownCaution('', '', '')],
  },
  jawRelax: {
    movement: [
      p('nhs-tmd', 'How to ease TMD yourself – Don’t', 'do not clench your teeth – apart from when eating, your teeth should be apart',
        n('支持“上下牙分开”；唇轻闭、舌尖位置为本项目的描述。', 'Supports keeping the teeth apart; the lips-together and tongue position are this project’s description.', '「上下の歯を離す」を支持します。唇を閉じる・舌先の位置は本プロジェクトの説明です。')),
      d('nhs-tmd', 'How to ease TMD yourself – Do', 'massage the painful jaw muscles'),
    ],
    dose: ownDose('', '', ''),
    caution: [
      d('nhs-tmd', 'Urgent advice', 'you have pain or tenderness at the side of your head or on the scalp'),
      p('nhs-gca', 'Symptoms of temporal arteritis', 'pain or tenderness at the side of your head (temples) or on the scalp',
        n('这是颞动脉炎的症状；“尤其 50 岁以上”是本项目强调的年龄提示。', 'This is a symptom of temporal arteritis; the "especially over 50" emphasis is this project’s.', '側頭動脈炎の症状です。「特に50歳以上」は本プロジェクトが強調する年齢の目安です。')),
    ],
  },

  // ======================= 胸 / 肩 / 上背 =======================
  doorwayStretch: {
    movement: [
      tr(FIGS, 'Figure 16.5 (Chest stretch, progression), caption, part B', 'Place extended arm against an open doorway and lean forward, feeling gentle tension develop across the chest.',
        n('书中手臂伸直贴门框；本项目用双前臂、屈肘 90 度。', 'The book uses a straight arm on the frame; this project uses both forearms with elbows bent 90°.', '本書は腕を伸ばしてドア枠に当てますが、本プロジェクトは両前腕でひじ90度です。')),
      none(n('“手肘略高于肩可拉到胸小肌”未找到原文出处。', '"Elbows a little above shoulder height stretch pectoralis minor" has no source passage found.', '「ひじを肩より少し高くすると小胸筋が伸びる」の出典は見つかりませんでした。')),
    ],
    dose: stretchDose(),
    caution: [ownCaution('', '', '')],
  },
  scapularSqueeze: {
    movement: [
      p('cuh-shoulder-strength', 'Exercise 1', 'Sit tall, gently pull your shoulder blades back and down.',
        n('CUH 保持 10 秒；本项目保持 3–5 秒。', 'CUH holds for 10 seconds; this project holds 3–5 seconds.', 'CUHは10秒保持、本プロジェクトは3〜5秒です。')),
      d('aaos-prog-shoulder', '6. Standing Row', 'Attach the loop to a doorknob or other stable object.'),
      d('aaos-prog-shoulder', '6. Standing Row', 'Keep your arm close to your side and slowly pull your elbow straight back.'),
      d('aaos-prog-shoulder', '6. Standing Row', 'Squeeze your shoulder blades together as you pull.'),
    ],
    dose: ownDose('AAOS 划船为 3 组 × 8 次、每周 3 天，逐步到 3 组 × 12 次。', 'AAOS gives 3 sets of 8, 3 days a week, progressing to 3 sets of 12.', 'AAOSのローイングは8回×3セットを週3日、12回×3セットへ進めます。'),
  },
  pendulum: {
    movement: [
      d('nhsinform-ex-shoulder', 'Videos 1–3 in the playlist (pendulum) – written steps show when a video is selected', 'lean forward so that one arm hangs straight down'),
      d('nhsinform-ex-shoulder', 'Videos 1–3 in the playlist (pendulum) – written steps show when a video is selected', 'Place your other hand on the table or chair for support.'),
      d('aaos-prog-shoulder', '1. Pendulum', 'Let your other arm hang freely at your side.'),
      d('aaos-prog-shoulder', '1. Pendulum', 'Gently swing your arm forward and back. Repeat the exercise moving your arm side-to-side, and repeat again in a circular motion.'),
    ],
    dose: ownDose('AAOS 为 2 组 × 10 次、每周 5–6 天；NHS inform 从 2–3 次开始逐步增加。', 'AAOS gives 2 sets of 10, 5–6 days a week; NHS inform starts with 2–3 repetitions and builds up.', 'AAOSは10回×2セットを週5〜6日、NHS informは2〜3回から増やします。'),
  },
  externalRotation: {
    movement: [
      d('aaos-prog-shoulder', '9. External Rotation (band)', 'Keeping your elbow close to your side, slowly rotate your arm outward.'),
      d('aaos-prog-shoulder', '17. External Rotation (side-lying)', 'Keep your elbow against your side and slowly rotate your arm at the shoulder, raising the weight to a vertical position.'),
      p('aaos-prog-shoulder', '17. External Rotation (side-lying)', 'Slowly lower the weight to the starting position to a count of 5.',
        n('AAOS 数到 5 慢放；本项目写 3 秒。腋下夹毛巾卷为本项目补充。', 'AAOS lowers to a count of 5; this project says 3 seconds. The rolled towel is this project’s addition.', 'AAOSは5数えて下ろし、本プロジェクトは3秒としています。丸めたタオルは本プロジェクトの追加です。')),
    ],
    dose: ownDose('AAOS 弹力带版为 3 组 × 8 次、每周 3 天，逐步到 3 组 × 12 次；侧卧版 2 组 × 8–10 次。', 'AAOS gives 3 sets of 8, 3 days a week, progressing to 3 × 12 with a band; side-lying 2 sets of 8–10.', 'AAOSはチューブで8回×3セットを週3日（12回×3へ）、横向きは8〜10回×2セットです。'),
  },
  crossBody: {
    movement: [
      p('aaos-prog-shoulder', '2. Crossover Arm Stretch', 'gently pull one arm across your chest as far as possible, holding at your upper arm',
        n('AAOS 握上臂，并提示不要压肘；本项目按 ACSM 图示握肘。', 'AAOS holds the upper arm and advises not pressing on the elbow; this project holds the elbow, as in the ACSM figure.', 'AAOSは上腕を持ち、ひじを押さないよう勧めています。本プロジェクトはACSMの図に従いひじを持ちます。')),
      tr(FIGS, 'Figure 16.4 (Arm across the chest), caption', 'Grasp right elbow with the left hand. Apply gentle pressure with the left hand to increase tension on the right shoulder'),
      d('aaos-prog-shoulder', '2. Crossover Arm Stretch', 'You should feel this stretch at the back of your shoulder'),
    ],
    dose: stretchDose(),
    caution: [
      p('aaos-prog-shoulder', 'Getting started – Do not ignore pain', 'You should not feel pain during an exercise.',
        n('只是一般原则；“肩前夹痛时减小幅度”为本项目的具体提示。', 'A general rule only; reducing range for pinching at the front of the shoulder is this project’s specific cue.', '一般原則のみです。肩の前の挟まる痛みで範囲を小さくするのは本プロジェクトの具体的な注意です。')),
    ],
  },
  wallSlide: {
    movement: [
      p('nhsinform-ex-shoulder', 'Video 6 in the playlist – written steps show when that video is selected', 'Stand facing a wall with your arms at right angles out in front.',
        n('NHS inform 的面墙举臂要求肩胛保持后收；前臂小指侧贴墙、停 2 秒为本项目描述。', 'NHS inform’s wall exercise keeps the shoulder blades back; the little-finger-side contact and 2-second pause are this project’s description.', 'NHS informの壁の運動は肩甲骨を後ろに保ちます。前腕の小指側を壁に当てる点と2秒停止は本プロジェクトの説明です。')),
      d('nhsinform-ex-shoulder', 'Video 6 in the playlist – written steps show when that video is selected', 'then slowly raise both arms upwards'),
    ],
    dose: ownDose('NHS inform 从 2–3 次开始，最多 2 组 × 15 次。', 'NHS inform starts with 2–3 repetitions, up to a maximum of 2 sets of 15.', 'NHS informは2〜3回から始め、最大15回×2セットです。'),
  },
  thoracicExtension: {
    movement: [
      p('cuh-thoracic', 'Exercise 2', 'Gently lean backwards so that the area of your spine above the back of the chair extends.',
        n('CUH 用高背椅、不抱头；双手抱头、换位置练不同节段为本项目说明。', 'CUH uses a high-backed chair without the hands behind the head; clasping the head and moving to different levels are this project’s.', 'CUHは背の高いいすを使い、頭の後ろで手を組みません。手を組む点と高さを変える点は本プロジェクトの説明です。')),
    ],
    dose: ownDose('CUH 由理疗师填写次数。', 'CUH leaves the number for the physiotherapist.', 'CUHは回数を理学療法士が記入します。'),
    caution: [
      tr(OSTEO, OSTEO_ITEM, 'Examples of exercises to avoid include those that involve twisting, bending, or compression of the spine',
        n('ACSM 对骨质疏松者列出应避免背伸（如眼镜蛇式）等动作；本项目写“避免用力后仰”，较温和。', 'ACSM lists back extension (such as cobra pose) among movements to avoid with osteoporosis; this project’s "avoid forceful bending backwards" is milder.', 'ACSMは骨粗しょう症で避ける動作に背中を反らす動作（コブラのポーズ等）を挙げています。本プロジェクトの「強く反らさない」はより穏やかな表現です。')),
    ],
  },
  latStretch: {
    movement: [
      tr(FIGS, 'Figure 16.24 (Child’s pose), caption', 'Kneel in a quadruped position and sit back onto heels with arms extended.',
        n('只支持基础姿势；双手移向一侧以拉背阔肌为本项目补充。', 'Supports the base position only; walking the hands to one side to target the latissimus is this project’s addition.', '基本姿勢のみを支持します。手を片側へ移して広背筋を伸ばすのは本プロジェクトの追加です。')),
      p('cuh-thoracic', 'Exercise 7', 'Let your arms slide along the floor as far as possible.',
        n('CUH 用于胸椎活动，不分左右。', 'CUH uses it for thoracic mobility, without a side bias.', 'CUHは胸椎の可動性のために行い、左右の偏りはありません。')),
    ],
    dose: stretchDose(),
    caution: [ownCaution('跪姿膝痛时改为扶门框站姿侧倾。', 'The standing door-frame alternative for sore knees.', 'ひざが痛いときのドア枠を使う立位の代替法。')],
  },
  bicepsStretch: {
    movement: [
      none(n('可直接打开的患者页面和 ACSM 私教教材中都没有扶墙转体的二头肌拉伸（事先筛查同样未找到）。', 'No openly reachable patient page or ACSM trainer figure describes the wall biceps stretch (prior screening also found none).', '壁に手をついて体をひねる上腕二頭筋ストレッチは、公開の患者向けページにもACSMの教科書にも見つかりませんでした（事前の確認でも同様）。')),
    ],
    dose: stretchDose(),
  },
  tricepsStretch: {
    movement: [
      tr(FIGS, 'Figure 16.6 (Elbow behind the head), caption', 'bring left arm up, bend from the elbow, and drop the hand behind the head'),
      tr(FIGS, 'Figure 16.6 (Elbow behind the head), caption', 'gently pull left elbow rightward to increase tension on left arm (triceps brachii)',
        n('书中用另一手把肘拉向对侧；本项目写“向后推肘”。', 'The book pulls the elbow towards the other side; this project says to push the elbow back.', '本書はもう一方の手でひじを反対側へ引きますが、本プロジェクトは「ひじを後ろへ押す」としています。')),
    ],
    dose: stretchDose(),
    caution: [ownCaution('肩痛抬不起手臂时跳过。', 'Skipping it when shoulder pain stops the arm from rising.', '肩の痛みで腕が上がらないときは行わない。')],
  },
  wristExtensorStretch: {
    movement: [
      tr(FIGS, 'Figure 16.7 (Palm up/palm down), caption, part B', 'Flex wrist, so the palm faces the body. Gently pull right hand with left hand until tension develops in the forearm extension.'),
    ],
    dose: stretchDose(),
    caution: [
      p('nhs-tennis', 'Treatments for tennis elbow', 'stretching and strengthening exercises for your wrist and forearm',
        n('NHS 同时列出拉伸与力量训练；“力量训练为主”是本项目依据临床指南的取舍。', 'NHS lists both stretching and strengthening; putting strengthening first is this project’s reading of the clinical guideline.', 'NHSはストレッチと筋力訓練の両方を挙げています。筋力訓練を主とするのは診療ガイドラインに基づく本プロジェクトの判断です。')),
      { support: 'guideline', source: 'jospt-elbow-2022',
        note: n('“力量训练为网球肘主要治疗”依据该临床实践指南；页面有机器人验证，未逐段核对。', '"Strengthening is the main treatment for tennis elbow" rests on this clinical practice guideline; the page has a bot check and was not checked passage by passage.', '「テニス肘の中心は筋力訓練」はこの診療ガイドラインによります。ページにボット確認があり、段落ごとの照合はしていません。') },
    ],
  },
  wristFlexorStretch: {
    movement: [
      tr(FIGS, 'Figure 16.7 (Palm up/palm down), caption, part A', 'Extend wrist, so the palm faces away from the body. Gently pull right hand (fingertips) toward body until tension develops in the forearm flexors.'),
    ],
    dose: stretchDose(),
  },
  wristExtensionStrength: {
    movement: [
      d('nhsinform-ex-tennis', 'Video 5 in the playlist – written steps show when that video is selected', 'Hold a small weight such as a tin of beans in the hand you are exercising'),
      d('nhsinform-ex-tennis', 'Video 5 in the playlist – written steps show when that video is selected', 'Use your opposite hand raise your wrist up as far as you can.'),
      d('nhsinform-ex-tennis', 'Video 5 in the playlist – written steps show when that video is selected', 'slowly bend/control your wrist down as far as you can without the support of the other hand'),
      none(n('第一阶段的等长对抗（保持 30–45 秒）在核对过的来源中未找到原文。', 'The isometric first stage (30–45-second holds) has no passage in the sources checked.', '第1段階の等尺性の押し合い（30〜45秒保持）は、確認した出典に記述がありません。')),
    ],
    dose: ownDose('NHS inform 从 2–3 次开始，最多 2 组 × 15 次；本项目写 15 次 × 3 组、持续 6–12 周。', 'NHS inform starts with 2–3 repetitions, up to a maximum of 2 sets of 15; this project gives 15 × 3 sets for 6–12 weeks.', 'NHS informは2〜3回から最大15回×2セット、本プロジェクトは15回×3セットを6〜12週です。'),
    caution: painRule('nhsinform-ex-tennis'),
  },
  wristFlexionStrength: {
    movement: [
      d('nhsinform-ex-golfers', 'Video 5 in the playlist – written steps show when that video is selected', 'Start with your arm supported on a table with your palm facing towards the ceiling'),
      d('nhsinform-ex-golfers', 'Video 5 in the playlist – written steps show when that video is selected', 'Hold a small weight such as a tin of beans in the hand you are exercising'),
      d('nhsinform-ex-golfers', 'Video 5 in the playlist – written steps show when that video is selected', 'Then slowly bend/control your wrist down as far as you can without the support of the other hand.'),
    ],
    dose: ownDose('NHS inform 从 2–3 次开始，最多 2 组 × 15 次。', 'NHS inform starts with 2–3 repetitions, up to a maximum of 2 sets of 15.', 'NHS informは2〜3回から始め、最大15回×2セットです。'),
    caution: painRule('nhsinform-ex-golfers'),
  },

  // ======================= 通用 =======================
  walking: {
    movement: [
      d('nhs-back', 'How to ease back pain yourself – Do', 'stay active and try to continue with your daily activities'),
      d('nhs-back', 'How to ease back pain yourself – Don’t', 'do not stay in bed for long periods of time'),
      p('nhs-walking', 'Walking for health', 'A brisk 10-minute daily walk has lots of health benefits',
        n('NHS 把每天 10 分钟快走计入每周 150 分钟；从 5–10 分钟起步、逐步到每天 30 分钟是本项目的节奏。', 'NHS counts a brisk 10-minute daily walk towards 150 minutes a week; starting at 5–10 minutes and building to 30 a day is this project’s pacing.', 'NHSは1日10分の早歩きを週150分に数えています。5〜10分から1日30分へ増やすのは本プロジェクトのペースです。')),
      p('nhs-activity-adults', 'Physical activity guidelines for adults', 'break up long periods of not moving with some activity',
        n('NHS 未给出间隔；“每 30–45 分钟起身”为本项目的建议。', 'NHS gives no interval; "every 30–45 minutes" is this project’s suggestion.', 'NHSは間隔を示していません。「30〜45分ごと」は本プロジェクトの提案です。')),
    ],
    dose: [
      p('nhs-activity-adults', 'Physical activity guidelines for adults', 'do at least 150 minutes of moderate intensity activity a week',
        n('“每天、逐步增加”是本项目的概括。', '"Daily, building up gradually" is this project’s summary.', '「毎日、少しずつ増やす」は本プロジェクトのまとめです。')),
    ],
  },
  heat: {
    movement: [
      d('nhs-back', 'How to ease back pain yourself – Do', 'use a heat pack (or hot water bottle) wrapped in a tea towel to relieve joint stiffness or muscle spasms'),
      d('nhs-neck', 'Putting heat or cold packs on your neck', 'a hot water bottle wrapped in a tea towel for 20 minutes, 2 to 3 times a day'),
      d('nhs-sprains', 'How to treat sprains and strains yourself', 'try to avoid heat (such as hot baths and heat packs), alcohol and massages for the first couple of days'),
      { support: 'guideline', source: 'peace-love-2020',
        note: n('“冷敷不加快愈合”依据 PEACE & LOVE 对冰敷的质疑；页面有机器人验证，未逐段核对。“最多 10–15 分钟”为本项目约定（NHS 各页写 5–20 分钟不等）。', '"Cold does not speed healing" rests on PEACE & LOVE’s doubts about ice; the page has a bot check and was not checked passage by passage. "10–15 minutes at most" is this project’s limit (NHS pages give 5–20 minutes).', '「冷却は治りを早めない」はPEACE & LOVEの氷冷への疑問によります。ページにボット確認があり、段落ごとの照合はしていません。「最長10〜15分」は本プロジェクトの目安です（NHSの各ページは5〜20分）。') },
      d('nhs-septic', 'Symptoms of septic arthritis', 'hot, swollen or red skin over the affected joint'),
      p('nhs-septic', 'Who is more likely to get septic arthritis', 'who have an artificial joint, such as a knee or hip replacement',
        n('“当天就医、人工关节去急诊”的分级为本项目的分诊规则。', 'The same-day and emergency levels are this project’s triage rules.', '当日受診・人工関節は救急という区分は本プロジェクトのトリアージ規則です。')),
    ],
    dose: [
      p('nhs-neck', 'Putting heat or cold packs on your neck', 'a hot water bottle wrapped in a tea towel for 20 minutes, 2 to 3 times a day',
        n('“按需”是本项目的补充。', '"As needed" is this project’s addition.', '「必要に応じて」は本プロジェクトの追加です。')),
    ],
    caution: [ownCaution('烫伤风险（感觉减退、糖尿病足、循环差、暖贴、睡着）。', 'The burn-risk points (reduced sensation, diabetic feet, poor circulation, heat patches, falling asleep).', 'やけどのリスク（感覚低下、糖尿病の足、血行不良、カイロ、寝てしまう）。')],
  },
  ballRelease: {
    movement: [
      none(n('可直接打开的患者页面与 ACSM 私教教材都没有球按压的具体做法与压力分级；教材只把自我筋膜放松列为恢复手段。', 'No openly reachable patient page or the ACSM trainer textbook gives a ball-pressure technique or pressure scale; the textbook only lists self-myofascial release as a recovery technique.', '公開の患者向けページにもACSMの教科書にも、ボール圧迫の具体的方法や圧の目安はなく、教科書はセルフ筋膜リリースを回復手段として挙げるのみです。')),
    ],
    dose: ownDose('', '', ''),
    caution: [
      p('nhs-dvt', 'Symptoms of DVT', 'throbbing pain in 1 leg (rarely both legs), usually in the calf or thigh',
        n('支持“小腿肿痛可能是血栓、不要按压”；其他禁忌部位与人群为本项目整理。', 'Supports "a painful swollen calf may be a clot – do not press it"; the other areas and groups to avoid are this project’s.', '「ふくらはぎの腫れと痛みは血栓の可能性、押さない」を支持します。その他の避ける部位・対象は本プロジェクトの整理です。')),
      leap('“髋外侧骨突处不用球压”为本项目的推断。', '"No ball pressure over the bony point of the hip" is this project’s inference.', '「股関節外側の骨の出っ張りにはボールを当てない」は本プロジェクトの推論です。'),
    ],
  },

  // ======================= 腰背 / 臀 =======================
  catCow: {
    movement: [
      d('nhsinform-ex-back', 'Video 5 in the playlist – written steps show when that video is selected', 'Gently pull your spine upwards. Tilt your chin in towards the chest at the same time.'),
      d('nhsinform-ex-back', 'Video 5 in the playlist – written steps show when that video is selected', 'Now push your chest towards the ground and tilt your head gently towards the ceiling.'),
      p(
        'cuh-thoracic', 'Exercise 6', 'Arch your spine upwards while letting your head relax down between your arms.',
        n('呼气/吸气的配合为本项目提示。', 'The breathing cues are this project’s.', '呼吸の合わせ方は本プロジェクトの説明です。'),
      ),
    ],
    dose: ownDose('NHS inform 从 2–3 次开始，最多 2 组 × 15 次。', 'NHS inform starts with 2–3 repetitions, up to a maximum of 2 sets of 15.', 'NHS informは2〜3回から始め、最大15回×2セットです。'),
    caution: [
      tr(OSTEO, OSTEO_ITEM, 'Bending forward (e.g., forward fold pose)',
        n('ACSM 对骨质疏松者列出应避免前屈；本项目写“避免用力向前弯”。', 'ACSM lists forward bending among movements to avoid with osteoporosis; this project says to avoid forceful forward bending.', 'ACSMは骨粗しょう症で避ける動作に前屈を挙げています。本プロジェクトは「強く前に曲げない」としています。')),
      noStop('nhsinform-ex-back'),
    ],
  },
  kneeToChest: {
    movement: [
      d('nhsinform-ex-back', 'Video 3 in the playlist – written steps show when that video is selected', 'Lying on your back, bring one knee up towards your chest.'),
      d('nhsinform-ex-back', 'Video 4 in the playlist – written steps show when that video is selected', 'You can place the hands over the knees to feel the stretch a little deeper.'),
      d('aaos-prog-spine', '5. Knee to Chest', 'Repeat on the other side, then pull both legs in together.'),
    ],
    dose: stretchDose(),
    caution: [
      none(n('“腰椎间盘问题或前屈、久坐加重腿痛者先咨询”在核对过的来源中未找到原文。', '"Ask first with a disc problem or if bending or sitting worsens leg pain" has no passage in the sources checked.', '「椎間板の問題、前かがみや長座で脚の痛みが増す場合は先に相談」は確認した出典に記述がありません。')),
      tr(OSTEO, OSTEO_ITEM, 'Bending forward (e.g., forward fold pose)',
        n('ACSM 对骨质疏松者列出应避免前屈；本项目写“避免用力向前弯”。', 'ACSM lists forward bending among movements to avoid with osteoporosis; this project says to avoid forceful forward bending.', 'ACSMは骨粗しょう症で避ける動作に前屈を挙げています。本プロジェクトは「強く前に曲げない」としています。')),
      noStop('nhsinform-ex-back'),
      hipReplacement(),
    ],
  },
  pelvicTilt: {
    movement: [
      d('cuh-back-mobility', '7. Pelvic tilts', 'Gently flatten your back into the floor by tilting your pelvis backwards'),
      p('cuh-back-mobility', '5. Core muscle contraction', 'Gently tighten your abdominal muscles by drawing your lower tummy up and inwards',
        n('CUH 把腹部收紧作为另一个练习；与骨盆后倾结合、保持 5 秒为本项目安排（NHS inform 保持 2 秒）。', 'CUH lists the tummy tightening as a separate exercise; combining it with the tilt and holding 5 seconds is this project’s (NHS inform holds 2 seconds).', 'CUHは腹部の引き締めを別の運動としています。骨盤後傾と組み合わせ5秒保持は本プロジェクトの設定です（NHS informは2秒）。')),
    ],
    dose: ownDose('NHS inform 从 2–3 次开始，最多 2 组 × 15 次。', 'NHS inform starts with 2–3 repetitions, up to a maximum of 2 sets of 15.', 'NHS informは2〜3回から始め、最大15回×2セットです。'),
  },
  birdDog: {
    movement: [
      d('aaos-prog-spine', '6. Bird Dog', 'Begin on your hands and knees with your shoulders positioned over your hands and your hips directly over your knees.'),
      d('aaos-prog-spine', '6. Bird Dog', 'Slowly lift and extend the opposite leg straight out from your hip.'),
      d('aaos-prog-spine', '6. Bird Dog', 'Keep your stomach muscles tight and your back flat to stay balanced.'),
    ],
    dose: ownDose('AAOS 为每天 5 次，每次保持 15 秒；本项目保持 5 秒。', 'AAOS gives 5 repetitions daily with 15-second holds; this project holds 5 seconds.', 'AAOSは毎日5回・15秒保持、本プロジェクトは5秒保持です。'),
    caution: [
      p('aaos-prog-spine', '6. Bird Dog', 'Hold until you feel balanced.',
        n('AAOS 先抬手、稳定后再伸腿；“入门可只动手或只动腿”是本项目的降阶。', 'AAOS raises the arm first and adds the leg once balanced; "start with just an arm or a leg" is this project’s regression.', 'AAOSはまず腕を上げ、安定してから脚を伸ばします。「最初は腕だけ・脚だけ」は本プロジェクトの簡易版です。')),
    ],
  },
  sideBend: {
    movement: [
      tr(FIGS, 'Figure 16.10 (Pillar/overhead reach), caption', 'Stretch can also involve the trunk muscles (torso) by moving in frontal plane to one side of the body and back.',
        n('书中双臂上举；单臂上举、另一手扶腿或桌为本项目描述，“腰方肌”为本项目的目标说明。', 'The book raises both arms; one arm overhead with the other hand supported is this project’s, as is naming quadratus lumborum as the target.', '本書は両腕を上げます。片腕を上げもう一方の手で支える点と、腰方形筋を対象とする点は本プロジェクトの説明です。')),
      p('nhs-ex-flexibility', 'Sideways bend', 'Slide your left arm down your side as far as is comfortable.',
        n('NHS 手臂垂于体侧下滑、每次只保持 2 秒。', 'NHS slides the arm down the side and holds only 2 seconds.', 'NHSは腕を体側に沿って下ろし、2秒だけ保持します。')),
    ],
    dose: stretchDose(),
  },
  bridge: {
    movement: [
      d('nhsinform-ex-hip', 'Video 1 in the playlist – written steps show when that video is selected', 'Using your arms for support, slowly push your hips up towards the ceiling.'),
      d('aaos-prog-spine', '9. Hip Bridge', 'lift your pelvis so that your body is in a straight line from your shoulders to your knees'),
      d('cuh-hip-strength', 'Bridging exercises', 'Squeeze your buttocks together and lift your bottom off the floor.'),
    ],
    dose: ownDose('AAOS 为每天 5 次、每次保持 15 秒；NHS inform 从 2–3 次开始，最多 2 组 × 15 次。', 'AAOS gives 5 repetitions daily with 15-second holds; NHS inform starts with 2–3, up to 2 sets of 15.', 'AAOSは毎日5回・15秒保持、NHS informは2〜3回から最大15回×2セットです。'),
  },
  clamshell: {
    movement: [
      d('aaos-prog-hip', '8. Clamshell', 'Keeping your feet together, slowly lift your top knee as high as you can without moving your pelvis.'),
      p('cuh-hip-strength', 'Gluteus medius exercises (image 4)', 'Keep your heels together and lift the top knee up off the other one',
        n('AAOS 屈膝约 90 度、CUH 未给角度；本项目写约 45 度（AAOS 的反向蚌式用 45 度）。', 'AAOS bends the knees about 90° and CUH gives no angle; this project says about 45° (AAOS uses 45° for the reverse clamshell).', 'AAOSはひざを約90度、CUHは角度の記載なし。本プロジェクトは約45度です（AAOSの逆クラムシェルは45度）。')),
    ],
    dose: ownDose('AAOS 为每侧 1 组 × 10–15 次、每天。', 'AAOS gives 1 set of 10–15 per side daily.', 'AAOSは片側10〜15回×1セットを毎日です。'),
  },
  sideLegRaise: {
    movement: [
      d('cuh-hip-strength', 'Gluteus medius exercises (image 5)', 'Lie on your side with your bottom knee bent, top leg straight and pelvis square.'),
      d('cuh-hip-strength', 'Gluteus medius exercises (image 5)', 'Lift the straight leg keeping the toes pointing forwards.'),
      p('aaos-prog-hip', '5. Hip Abduction', 'The outside of your thigh should be lifted toward the ceiling.',
        n('AAOS 抬到约 45 度、保持 5 秒；20–30 厘米、保持 2 秒、腿略向后为本项目描述。', 'AAOS lifts to about 45° and holds 5 seconds; 20–30 cm, a 2-second hold and the leg slightly behind are this project’s.', 'AAOSは約45度まで上げて5秒保持。20〜30cm、2秒保持、脚をやや後ろにする点は本プロジェクトの説明です。')),
    ],
    dose: ownDose('AAOS 髋部方案为 8 次、每周 2–3 天；膝部方案为 3 组 × 20 次。', 'AAOS’s hip program gives 8 repetitions 2–3 days a week; its knee program 3 sets of 20.', 'AAOSの股関節プログラムは8回を週2〜3日、ひざのプログラムは20回×3セットです。'),
  },
  figure4: {
    movement: [
      d('nhs-ex-cooldown', 'Buttock stretch', 'Cross your right leg over your left thigh.'),
      d('nhs-ex-cooldown', 'Buttock stretch', 'Grasp the back of your left thigh with both hands.'),
      tr(FIGS, 'Figure 16.15 (Supine hip rotator stretch), caption', 'Cross right ankle onto bent left knee.'),
    ],
    dose: stretchDose(),
    caution: [
      tr('Precautions for Individuals with Health Concerns › Hip Fracture or Replacement',
        'Paragraph beginning "For individuals who have recently had a hip fracture or hip replacement", list', 'Hip adduction (crossing the legs beyond the midline)',
        n('ACSM 建议髋部骨折或置换术后不久避免过度屈髋、内收、内旋；“未经手术医生同意不做”是本项目规则。', 'ACSM advises avoiding excessive hip flexion, adduction and internal rotation soon after hip fracture or replacement; "not unless your surgeon has cleared it" is this project’s rule.', 'ACSMは股関節骨折・置換術後まもない時期に過度な屈曲・内転・内旋を避けるよう勧めています。「執刀医の許可がなければ行わない」は本プロジェクトの規則です。')),
      leap('“疑似臀肌腱病时跳过此拉伸”为本项目的推断。', '"Skip this stretch with possible gluteal tendinopathy" is this project’s inference.', '「殿筋腱障害が疑われるときは行わない」は本プロジェクトの推論です。'),
    ],
  },
  hipFlexorStretch: {
    movement: [
      d('cuh-pfp', '9. Hip flexor stretch', 'In half kneeling with the leg to be stretched behind you, push your hip forward until you feel a stretch in the front of your thigh.'),
      d('cuh-pfp', '9. Hip flexor stretch', 'Rotate your pelvis backwards to increase the stretch.'),
      tr(FIGS, 'Figure 16.16 (Kneeling hip flexors stretch), caption', 'Shift the weight forward while keeping the upper body lifted.'),
    ],
    dose: stretchDose(),
  },
  tflStretch: {
    movement: [
      d('aaos-prog-hip', '1. Standing Iliotibial Band Stretch', 'Cross the leg that is closest to the wall behind your other leg.'),
      d('aaos-prog-hip', '1. Standing Iliotibial Band Stretch', 'Lean your hip toward the wall until you feel a stretch at the outside of your hip.'),
    ],
    dose: stretchDose(),
    caution: [leap('“疑似臀肌腱病时改做力量训练、不拉伸”为本项目的推断。', '"With possible gluteal tendinopathy, strengthen instead of stretching" is this project’s inference.', '「殿筋腱障害が疑われるときはストレッチせず筋力訓練を」は本プロジェクトの推論です。')],
  },

  // ======================= 大腿 / 膝 =======================
  quadStretch: {
    movement: [
      d('aaos-prog-knee', '2. Standing Quadriceps Stretch', 'Hold on to the back of a chair or a wall for balance.'),
      d('aaos-prog-knee', '2. Standing Quadriceps Stretch', 'Grasp your ankle with your hand and gently pull your heel closer to your body.'),
      d('aaos-prog-knee', '2. Standing Quadriceps Stretch', 'Do not arch or twist your back.'),
      d('nhs-ex-cooldown', 'Thigh stretch', 'Keep your knees touching.'),
    ],
    dose: stretchDose(),
    caution: [
      d('cuh-pfp', '6. Quadriceps stretch', 'use a towel around the ankle to assist'),
      d('nhs-ex-cooldown', 'Thigh stretch', 'Grab the top of your left foot and gently pull your heel towards your left buttock to stretch the front of the thigh.'),
    ],
  },
  hamstringStretch: {
    movement: [
      d('nhs-ex-cooldown', 'Hamstring stretch', 'Keeping your left leg bent with your foot on the floor, pull your right leg towards you keeping it straight.'),
      p('aaos-prog-knee', '3. Supine Hamstring Stretch', 'loop a towel around your thigh',
        n('AAOS 把毛巾绕在大腿后；本项目绕在脚底。', 'AAOS loops the towel around the thigh; this project loops it around the sole of the foot.', 'AAOSはタオルを太ももにかけますが、本プロジェクトは足裏にかけます。')),
    ],
    dose: stretchDose(),
    caution: [
      p('nhs-hamstring', 'How to treat a hamstring injury yourself', 'For the first 2 to 3 days, follow these 5 steps known as PRICE therapy',
        n('NHS 前 2–3 天用 PRICE 处理；“这几天不拉伸”是本项目据此的建议。坐骨神经、坐骨结节痛的提示未找到原文。', 'NHS advises PRICE for the first 2–3 days; skipping the stretch then is this project’s application. The sciatic-nerve and sitting-bone points have no passage found.', 'NHSは最初の2〜3日はPRICEを勧めています。その間ストレッチしないのは本プロジェクトの適用です。坐骨神経・坐骨結節の注意は出典が見つかりませんでした。')),
    ],
  },
  butterflyStretch: {
    movement: [
      d('nhs-ex-cooldown', 'Inner thigh stretch', 'Put the soles of your feet together.'),
      tr(FIGS, 'Figure 16.25 (Butterfly stretch), caption', 'Sit upright on the floor with the soles of the feet together.'),
      d('cuh-hip-stretches', '7. Adductor stretch – b) Cross leg sit', 'Grip the feet and press down with your elbows.'),
    ],
    dose: stretchDose(),
    caution: [ownCaution('急性腹股沟拉伤、髋部卡住感、疝气时跳过。', 'Skipping it with an acute groin strain, hip catching or a hernia.', '急性の鼠径部の肉離れ、股関節の引っかかり感、ヘルニアでは行わない。')],
  },
  adductorSqueeze: {
    movement: [
      p('cuh-pfp', '8. Vastus Medialis Oblique (VMO) activation', 'Sit with ball between your knees.',
        n('CUH 在坐位或靠墙半蹲时夹球；仰卧夹枕头为本项目的版本。', 'CUH squeezes a ball between the knees while sitting or in a wall squat; the lying pillow version is this project’s.', 'CUHは座位や壁スクワットでボールを挟みます。仰向けで枕を挟むのは本プロジェクトの方法です。')),
      p('holmich-1999', 'Abstract – Interpretation', 'improving strength and coordination of the muscles acting on the pelvis, in particular the adductor muscles',
        n('支持内收肌力量训练用于运动员长期腹股沟痛，不是这一具体动作。', 'Supports adductor strengthening for long-standing groin pain in athletes, not this specific exercise.', '運動選手の長引く鼠径部痛に対する内転筋の筋力訓練を支持しますが、この運動そのものではありません。')),
    ],
    dose: ownDose('CUH 由理疗师填写次数。', 'CUH leaves the number for the physiotherapist.', 'CUHは回数を理学療法士が記入します。'),
  },
  straightLegRaise: {
    movement: [
      d('nhsinform-ex-knee', 'Video 4 in the playlist – written steps show when that video is selected', 'With one leg straight, and the other one bent, slowly lift the straight leg off of the surface below.'),
      d('aaos-prog-knee', '8. Straight-Leg Raises', 'Tighten the thigh muscle of your affected leg and slowly raise it 6 to 10 inches off the floor.'),
    ],
    dose: ownDose('AAOS 为 3 组 × 10 次、每周 4–5 天，保持 5 秒；本项目保持 3 秒。', 'AAOS gives 3 sets of 10, 4–5 days a week, with 5-second holds; this project holds 3 seconds.', 'AAOSは10回×3セットを週4〜5日・5秒保持、本プロジェクトは3秒保持です。'),
  },
  sitToStand: {
    movement: [
      d('nhs-ex-strength', 'Sit-to-stand', 'Sit on the edge of the chair, feet hip-width apart. Lean slightly forwards.'),
      d('nhs-ex-strength', 'Sit-to-stand', 'Stand up slowly using your legs, not arms.'),
      p('cuh-pfp', '1. Step-ups', 'keeping the middle of your kneecap over your second toe',
        n('CUH 在上台阶中提示膝盖对准第二趾；用于坐站是本项目的延伸。', 'CUH gives the knee-over-second-toe cue for step-ups; applying it to sit-to-stand is this project’s.', 'CUHは段差昇りでひざを第2趾に合わせるよう示しています。立ち座りへの応用は本プロジェクトです。')),
      d('cuh-early-knee', 'Phase 2 video transcript – sit to stand', 'by changing the height of the seat.'),
    ],
    dose: ownDose('NHS 为 5 次，越慢越好。', 'NHS suggests 5 repetitions, the slower the better.', 'NHSは5回、ゆっくりほど良いとしています。'),
    caution: painRule('nhsinform-ex-knee'),
  },

  // ======================= 小腿 / 足 =======================
  calfStretchStraight: {
    movement: [
      d('aaos-prog-foot', '1. Heel Cord Stretch', 'Keep both heels flat on the floor and press your hips forward toward the wall.'),
      p('aaos-prog-foot', '1. Heel Cord Stretch', 'Your affected leg is straight and behind you, with the heel flat and the toes pointed in slightly.',
        n('AAOS 脚尖略内扣；本项目写脚尖朝前。', 'AAOS points the toes in slightly; this project keeps them pointing forward.', 'AAOSはつま先をやや内向きにしますが、本プロジェクトは正面向きです。')),
    ],
    dose: stretchDose(),
    caution: [
      p('aaos-achilles-tendinitis', 'Symptoms', 'Heel pain when stretching your calf',
        n('AAOS 把拉小腿时跟部痛列为跟腱炎症状，但治疗中仍保留小腿拉伸；“止点痛先请理疗师调整”是本项目更保守的做法。', 'AAOS lists heel pain on calf stretching as a symptom but keeps calf stretches in treatment; asking a clinician to adjust them first for insertional pain is this project’s more cautious approach.', 'AAOSはふくらはぎを伸ばすときのかかとの痛みを症状に挙げつつ、治療でもストレッチを残しています。付着部の痛みでは先に調整を依頼するのは本プロジェクトのより慎重な方針です。')),
    ],
  },
  calfStretchBent: {
    movement: [
      p('aaos-prog-foot', '2. Heel Cord Stretch with Bent Knee', 'Your affected leg is behind you, with the knee bent and the toes pointed in slightly.',
        n('AAOS 脚尖略内扣；“拉到比目鱼肌”为本项目的目标说明。', 'AAOS points the toes in slightly; naming soleus as the target is this project’s.', 'AAOSはつま先をやや内向きにします。ヒラメ筋を対象とする説明は本プロジェクトです。')),
    ],
    dose: stretchDose(),
    caution: [
      p('aaos-achilles-tendinitis', 'Symptoms', 'Heel pain when stretching your calf',
        n('AAOS 把拉小腿时跟部痛列为跟腱炎症状，但治疗中仍保留小腿拉伸；“止点痛先请理疗师调整”是本项目更保守的做法。', 'AAOS lists heel pain on calf stretching as a symptom but keeps calf stretches in treatment; asking a clinician to adjust them first for insertional pain is this project’s more cautious approach.', 'AAOSはふくらはぎを伸ばすときのかかとの痛みを症状に挙げつつ、治療でもストレッチを残しています。付着部の痛みでは先に調整を依頼するのは本プロジェクトのより慎重な方針です。')),
    ],
  },
  heelRaise: {
    movement: [
      d('aaos-prog-foot', '5. Calf Raises', 'Hold onto the back of a chair or a wall for balance.'),
      d('aaos-prog-foot', '5. Calf Raises', 'lift your unaffected foot off of the floor so that all of your weight is placed on your affected foot'),
      d('aaos-achilles-tendinitis', 'Treatment – Bilateral heel drop', 'Stand at the edge of a stair, or a raised platform that is stable, with just the front half of your foot on the stair.'),
      d('aaos-achilles-tendinitis', 'Treatment – Exercise', 'Heel drop exercises should be performed only for noninsertional Achilles tendinitis.'),
      none(n('上 2 秒、下 3 秒的节奏为本项目约定。', 'The 2-seconds-up, 3-seconds-down tempo is this project’s convention.', '上げ2秒・下げ3秒のテンポは本プロジェクトの目安です。')),
    ],
    dose: [
      p('alfredson-1998', 'Abstract – Methods', 'after 12 weeks of eccentric training',
        n('“约 12 周”来自这项针对慢性中段跟腱病离心训练的试验；15 次 × 3 组也是该方案，但摘要未写出组次。', '"About 12 weeks" comes from this trial of eccentric training for chronic midportion Achilles tendinosis; 15 × 3 sets is also its protocol, but the abstract does not state the sets.', '「約12週」は慢性の中央部アキレス腱症に対する遠心性訓練の試験によります。15回×3セットも同試験の方法ですが、抄録にはセット数の記載がありません。')),
    ],
    caution: painRule('nhsinform-ex-ankle'),
  },
  plantarStretch: {
    movement: [
      d('aaos-plantar', 'Treatment – Plantar fascia stretch', 'Cross your affected foot over the knee of your other leg.'),
      d('aaos-plantar', 'Treatment – Plantar fascia stretch', 'Grasp the toes of your painful foot and slowly pull them toward you in a controlled way.'),
      d('aaos-plantar', 'Treatment – Plantar fascia stretch', 'This exercise is best done in the morning before standing or walking.'),
      p('aaos-prog-foot', '3. Golf Ball Roll', 'Roll a golf ball under the arch of your affected foot for 2 minutes.',
        n('AAOS 用高尔夫球；冻水瓶或网球为本项目的替代。', 'AAOS uses a golf ball; the frozen bottle or tennis ball is this project’s alternative.', 'AAOSはゴルフボールを使います。凍らせたペットボトルやテニスボールは本プロジェクトの代替です。')),
    ],
    dose: [
      p('aaos-plantar', 'Treatment – Plantar fascia stretch', 'Hold the stretch for 10 seconds. Repeat it 20 times for each foot.',
        n('AAOS 每脚 20 次；本项目为 10 次、每天 3 次。', 'AAOS gives 20 per foot; this project gives 10, three times a day.', 'AAOSは片足20回、本プロジェクトは10回を1日3回です。')),
    ],
    caution: [
      p('nhs-plantar', 'Non-urgent advice: See a GP if', 'you have diabetes and foot pain – foot problems can be more serious if you have diabetes',
        n('支持糖尿病足需格外小心；冻瓶冻伤的提示为本项目补充。', 'Supports extra care with diabetes; the frostbite warning for frozen bottles is this project’s.', '糖尿病の足には特に注意、を支持します。凍ったボトルによる凍傷の注意は本プロジェクトの追加です。')),
    ],
  },
  toeRaise: {
    movement: [
      p('cuh-ankle-injury', 'Recovery exercises', 'rock back onto your heels, lifting your toes off the ground',
        n('CUH 为站立、保持 5 秒；坐姿起步、靠墙进阶为本项目安排。', 'CUH does it standing with a 5-second hold; the seated start and wall-supported progression are this project’s.', 'CUHは立位で5秒保持です。座位から始め壁を背に進めるのは本プロジェクトの設定です。')),
    ],
    dose: ownDose('CUH 为 3 组 × 10 次。', 'CUH gives 3 sets of 10.', 'CUHは10回×3セットです。'),
  },
  bandEversion: {
    movement: [
      p('cuh-ankle-injury', 'Exercises using an exercise band (image D)', 'slowly turn your injured foot upward and outward',
        n('CUH 把弹力带绕在双脚上；固定在内侧或踩在另一脚下为本项目描述。', 'CUH loops the band around both feet; anchoring it on the inner side or under the other foot is this project’s description.', 'CUHはチューブを両足にかけます。内側に固定する・反対の足で踏む方法は本プロジェクトの説明です。')),
    ],
    dose: ownDose('CUH 为 3 组 × 10 次、每次保持 5 秒，持续两周。', 'CUH gives 3 sets of 10 with 5-second holds, for two weeks.', 'CUHは5秒保持で10回×3セットを2週間です。'),
  },
  singleLegBalance: {
    movement: [
      d('aaos-prog-foot', '10. Single Leg Balance', 'Stand next to a support surface and place both hands on the surface, with both feet on the floor.'),
      d('aaos-prog-foot', '10. Single Leg Balance', 'Remove your hands from the support surface, replacing them as needed to prevent loss of balance.'),
      p('cuh-ankle-injury', 'Recovery exercises', 'Begin with your eyes open and then try to perform the exercise with your eyes closed.',
        n('CUH 在踝扭伤康复中进阶到闭眼；本项目要求先经专业评估并有人监护。', 'CUH progresses to eyes closed in ankle-sprain rehab; this project requires professional assessment and supervision first.', 'CUHは足首捻挫のリハビリで閉眼へ進めます。本プロジェクトは専門家の評価と見守りを条件としています。')),
    ],
    dose: [
      d('cuh-ankle-injury', 'Recovery exercises', 'Hold the single-leg position for 30 seconds. Repeat three times.'),
    ],
    caution: [
      p('nhs-ex-balance', 'Balance exercises', 'Consider doing the exercises near a wall or a stable chair just in case you lose your balance.',
        n('支持身边有支撑；打软腿、急性肿痛先评估及跌倒风险者需人陪同为本项目整理。', 'Supports having support nearby; assessment for giving way or acute swelling and the fall-risk rule are this project’s.', '近くに支えを置くことを支持します。膝くずれ・急な腫れの評価と転倒リスクのある人の付き添いは本プロジェクトの整理です。')),
    ],
  },
};
