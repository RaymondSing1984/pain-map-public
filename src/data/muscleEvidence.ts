// 肌肉卡片逐项出处（2026-10-21）：位置、疼痛特点、常见诱因、自查、日常建议、避免。
// 列表字段（诱因 / 建议 / 避免）与 muscles.ts 的条目逐条对应。规则同 evidence.ts：
// - 只用全球可直接打开的网页，摘录逐字核对；2026-10-21 起不再使用 NotebookLM 中的书籍来源。
// - 解剖位置：OpenStax《Anatomy and Physiology 2e》第 11 章（免费开放教材的网页版）。
// - 牵涉痛：原依据为书籍中的肌筋膜牵涉痛表，书籍出处已删除；未找到网页原文的标“未找到直接出处”。
// - 诱因、建议：NHS、AAOS OrthoInfo、英国 HSE 等页面。
// - 自查：来源描述的是专业人员的体格检查，不能证明普通人自查的准确性，故最多标“部分支持”。
import type { Citation, L, MuscleEvidence } from './types';

const n = (zh: string, en: string, ja: string): L => ({ zh, en, ja });

/** 网页逐字摘录 */
const web = (source: string, locator: string, quote: string, note?: L): Citation => ({
  support: note ? 'partial' : 'direct', source, locator, quote, ...(note ? { note } : {}),
});
const none = (note: L): Citation => ({ support: 'none', note });

// ---- 常用说明 ----
const NO_CAUSE = none(n(
  '核对的来源中未找到把这一诱因与该肌肉直接联系的原文，属本项目据常识整理的常见情形。',
  'No source checked links this trigger directly to this muscle; it is a common-sense example compiled by this project.',
  '照合した資料にこの誘因とこの筋を直接結びつける記述はなく、本プロジェクトが一般的な例としてまとめたものです。',
));
const NO_TIP = none(n(
  '这是常见的生活习惯建议，核对的来源中未找到针对本条的直接原文。',
  'A common everyday suggestion; no source checked states this item directly.',
  '一般的な生活上の助言で、照合した資料に直接の記述はありません。',
));
const NO_AVOID = none(n(
  '核对的来源中未找到针对本条“避免”事项的直接原文，属本项目的谨慎提示。',
  'No source checked states this item directly; it is this project’s cautionary advice.',
  '照合した資料に直接の記述はなく、本プロジェクトによる注意喚起です。',
));
const NO_REFERRAL_LOWER = none(n(
  '下肢肌肉的牵涉痛描述原参考 Travell & Simons 肌筋膜疼痛体系，未找到可直接打开的网页原文。',
  'Lower-limb referral descriptions originally drew on Travell & Simons; no openly reachable web page with the same content was found.',
  '下肢の関連痛の記述は Travell & Simons に基づいていましたが、公開ウェブページに同じ内容は見つかりませんでした。',
));
/** 原依据为书籍中的肌筋膜牵涉痛表（已按要求删除），未找到网页原文 */
const REF_REMOVED = none(n(
  '这一牵涉痛描述原依据书籍中的肌筋膜牵涉痛表（书籍出处已按要求删除）；未找到可直接打开的网页原文。属经验性描述，证据等级有限，不能据此诊断。',
  'This referred-pain description was based on a myofascial referral table in a book (book sources removed as requested); no openly reachable web page with the same content was found. It is an experience-based description with limited evidence and cannot be used to diagnose.',
  'この関連痛の記述は書籍の筋筋膜性関連痛の表に基づいていました（書籍の出典は指示により削除）。公開ウェブページに同じ内容は見つかりませんでした。経験的な記述で根拠は限られ、診断には使えません。',
));
const NO_ANAT = none(n(
  '原依据为书籍中的解剖描述（已按要求删除）；OpenStax 开放教材网页版中未找到这块肌肉的起止点原文。',
  'Originally based on a book’s anatomy text (removed as requested); the OpenStax open textbook pages do not give this muscle’s attachments.',
  '元は書籍の解剖の記述に基づいていました（指示により削除）。OpenStax の公開教科書のページにこの筋の起始・停止は見つかりませんでした。',
));
const OSTAX = n(
  'OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。',
  'The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.',
  'OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。',
);
const os = (source: string, locator: string, quote: string, note: L = OSTAX): Citation => ({ support: 'partial', source, locator, quote, note });
const H = 'ostax-head-neck', T = 'ostax-trunk', U = 'ostax-upper-limb', LL = 'ostax-lower-limb';
const SELF_CHECK = (what: string, whatEn: string, whatJa: string) => n(
  `来源描述的是专业人员的检查（${what}）；本项目改写成居家自查，未验证普通人自己做的准确性，不能替代面诊。`,
  `The source describes a clinician’s examination (${whatEn}); this project adapted it for self-checking, which has not been validated and does not replace an examination.`,
  `資料が示すのは専門家の診察（${whatJa}）で、本プロジェクトがセルフチェックに置き換えたものです。一般の人が行う場合の正確さは検証されておらず、診察の代わりにはなりません。`,
);
const PALP_CHECK = none(n(
  '“按压引出熟悉的疼痛”是本项目的简化自查说法；核对的来源未验证普通人这样自查的准确性。',
  '"Pressing reproduces your familiar pain" is this project’s simplified self-check; no source checked validates it for lay people.',
  '「押していつもの痛みが出る」は本プロジェクトの簡略なセルフチェックで、一般の人が行う場合の正確さを裏付ける資料はありません。',
));

// ---- 常用网页摘录 ----
const neckPosture = web('nhs-neck', 'What can cause neck pain', 'bad posture – for example, when sitting at a desk for a long time',
  n('NHS 把久坐办公桌前的不良姿势列为颈痛常见原因；未单独提到低头看手机。', 'NHS lists poor posture at a desk as a common cause of neck pain; phones are not mentioned specifically.', 'NHS は机での長時間の悪い姿勢を首の痛みの一般的な原因に挙げていますが、スマートフォンには触れていません。'));
const neckSleep = web('nhs-neck', 'What can cause neck pain', 'the neck becoming locked in an awkward position while sleeping');
const neckSamePosition = web('nhs-neck', 'How you can prevent neck pain – Don’t', 'do not keep your neck in the same position for a long time');
const neckPillow = web('nhs-neck', 'How you can prevent neck pain – Do', 'when sleeping, make sure your head is the same height as the rest of your body');
const neckFront = web('nhs-neck', 'How you can prevent neck pain – Don’t', 'do not sleep on your front');
const neckWhiplash = web('nhs-neck', 'What can cause neck pain', 'an injury – for example, whiplash from a traffic accident or fall');
const neckPins = web('nhs-neck', 'Non-urgent advice: See a GP if', 'you have other symptoms, like pins and needles or a cold arm – this could be something more serious');
const hseScreen = web('hse-dse-posture', 'Standard workstation setup', 'Top of screen level with eyes, about an arm');
const hseInFront = web('hse-dse-posture', 'Standard workstation setup', 'Computer and screen directly in front of you on desk or other surface');
const hseShoulders = web('hse-dse-posture', 'Standard workstation setup', 'Relax your shoulders',
  n('HSE 建议放松双肩、座位足够高以免耸肩；并未说明精神紧张与耸肩的关系。', 'HSE advises relaxing the shoulders and sitting high enough not to shrug; it does not discuss stress-related shrugging.', 'HSE は肩の力を抜き、肩をすくめずに済む高さに座るよう勧めていますが、ストレスとの関係には触れていません。'));
const hseKeyboard = web('hse-dse-posture', 'Standard workstation setup', 'Keyboard just below elbow height',
  n('HSE 写的是键盘略低于肘部高度，未直接提到“手肘有支撑”。', 'HSE gives keyboard height just below the elbow; it does not mention supporting the elbows.', 'HSE はキーボードをひじより少し低くとしており、ひじを支えることには触れていません。'));
const hseBreaks = web('hse-dse-breaks', 'Work routine and breaks', 'Take short breaks often, rather than longer ones less often.',
  n('HSE 举例为每小时休息 5–10 分钟，没有“每 30–45 分钟”的具体规定。', 'HSE’s example is 5 to 10 minutes every hour; it does not specify every 30–45 minutes.', 'HSE の例は1時間ごとに5〜10分で、「30〜45分ごと」という規定はありません。'));
const hseMove = web('hse-dse-breaks', 'Work routine and breaks', 'Breaks or changes of activity should allow users to get up from their workstations and move around');
const hseClose = web('hse-handling', 'How to handle and lift loads', 'Keep the load close to your waist for as long as possible while lifting.');
const hseTwist = web('hse-handling', 'How to handle and lift loads', 'Avoid twisting your back or leaning sideways especially while your back is bent.');
const hseTooMuch = web('hse-handling', 'How to handle and lift loads', 'lift or handle more than you can easily manage',
  n('HSE 原文为“不要搬超过自己能轻松应付的重量”。', 'HSE says not to lift or handle more than you can easily manage.', 'HSE は「楽に扱える以上の重さを持たない」と述べています。'));
const sprainsCauses = web('nhs-sprains', 'You cannot always prevent sprains and strains', 'Not warming up before exercising, tired muscles and playing sport are common causes.',
  n('NHS 列出的扭拉伤常见原因是热身不足、肌肉疲劳和运动；“突然加量”是本项目的概括。', 'NHS lists not warming up, tired muscles and sport as common causes; "a sudden increase" is this project’s summary.', 'NHS は準備運動不足、筋肉の疲れ、スポーツを一般的な原因に挙げています。「急に量を増やす」は本プロジェクトによる要約です。'));
const runGradual = web('nhs-running-injuries', 'Tips for preventing injury', 'Do not be tempted to increase the intensity or distance of your running too quickly.');
const achillesIncrease = web('aaos-achilles-tendinitis', 'Cause', 'A sudden increase in the amount or intensity of exercise activity.');
const strainHeal = web('nhs-sprains', 'How long it takes for a sprain or strain to heal', 'Avoid strenuous exercise such as running for up to 8 weeks, as there',
  n('NHS 建议扭拉伤后最多 8 周避免剧烈运动；“先减量再逐步恢复”与之方向一致。', 'NHS advises avoiding strenuous exercise for up to 8 weeks after a strain; "cut back, then build up" is consistent with this.', 'NHS は捻挫・肉離れの後、最大8週間は激しい運動を避けるよう勧めています。「減らしてから少しずつ戻す」はこれと一致します。'));
const shoulderStay = web('nhs-shoulder', 'How to ease shoulder pain yourself – Do', 'stay active and gently move your shoulder');
const shoulderStop = web('nhs-shoulder', 'How to ease shoulder pain yourself – Don’t', 'do not completely stop using your shoulder');
const shoulderWorse = web('nhs-shoulder', 'How to ease shoulder pain yourself – Don’t', 'do not do things that seem to make it worse');
const shoulderCushion = web('nhs-shoulder', 'How to ease shoulder pain yourself – Do', 'rest your arm on a cushion in your lap',
  n('NHS 建议坐着时把手臂放在腿上的垫子上；夜间垫枕是本项目的延伸。', 'NHS suggests resting the arm on a cushion in your lap; doing this at night is this project’s extension.', 'NHS は座っているとき腕をひざの上のクッションに置くよう勧めています。夜間の使用は本プロジェクトによる応用です。'));
const shoulderOverhead = web('aaos-impingement', 'Cause', 'People who do repetitive lifting or overhead activities using the arm, such as paper hanging, construction, or painting are also at risk.');
const shoulderOverheadSport = web('aaos-impingement', 'Cause', 'Young athletes who use their arms overhead for swimming, baseball, tennis, and volleyball are particularly at risk.');
const backActive = web('nhs-back', 'How to ease back pain yourself – Do', 'stay active and try to continue with your daily activities');
const backBed = web('nhs-back', 'How to ease back pain yourself – Don’t', 'do not stay in bed for long periods of time');
const chestStrain = web('nhs-chest', 'Chest pain symptoms and possible causes', 'Starts after chest injury or chest exercise, may get worse when you breathe in, feels better when resting the muscle',
  n('NHS 把这一表现列为胸部扭拉伤的可能原因，同时强调不要自我诊断。', 'NHS lists this pattern as a possible chest sprain or strain and warns against self-diagnosis.', 'NHS はこのパターンを胸の捻挫・肉離れの可能性に挙げ、自己診断しないよう注意しています。'));
const chestWarning = web('nhs-chest', 'Immediate action required: Call 999 if', 'you have chest pain and you feel sweaty, sick, light headed or short of breath');
const tmdChew = web('nhs-tmd', 'How to ease temporomandibular disorder (TMD) yourself – Don’t', 'do not chew gum or pen tops');
const grindNoGum = web('nhs-teeth-grinding', 'How to reduce teeth grinding – Don’t', 'do not chew gum or eat hard foods if you have tooth or jaw pain');
const grindStress = web('nhs-teeth-grinding', 'Causes of teeth grinding', 'stress and anxiety – this is the most common cause of teeth grinding');
const pfpCause = web('aaos-pfp', 'Cause', 'In many cases, PFPS is caused by vigorous physical activities that put repeated stress on the knee, such as jogging, squatting, and climbing stairs.');
const hamSprint = web('aaos-hamstring', 'Description', 'They are especially common in athletes who participate in sports that require sprinting');

export const MUSCLE_EVIDENCE: Record<string, MuscleEvidence> = {
  // ======================= 头颈 =======================
  upperTrapezius: {
    where: [os(U, 'Table 11.8 – Trapezius (origin)', 'Skull; vertebral column'), os(U, 'Table 11.8 – Trapezius (insertion)', 'Acromion and spine of scapula; clavicle')],
    pain: [
      web('nhs-tth', 'Symptoms of a tension headache', 'pain on both sides of your head, face or neck',
        n('NHS 描述紧张型头痛可累及头、面、颈两侧；斜方肌与紧张型头痛“常同时出现”是本项目的概括。', 'NHS describes tension headache as affecting both sides of the head, face or neck; "often goes along with" is this project’s summary.', 'NHS は緊張型頭痛が頭・顔・首の両側に及ぶと述べています。「よく同時に起こる」は本プロジェクトによる要約です。')),
    ],
    causes: [[neckPosture], [hseShoulders], [NO_CAUSE]],
    check: [PALP_CHECK],
    tips: [[hseScreen, hseKeyboard], [hseBreaks, hseMove], [NO_TIP]],
    avoid: [[NO_AVOID]],
  },
  levatorScapulae: {
    where: [NO_ANAT],
    pain: [
      neckSleep,
    ],
    causes: [[neckSleep], [neckSamePosition], [NO_CAUSE]],
    check: [none(n('“转头受限并在肩胛上角引出疼痛”是本项目的简化自查，核对的来源未把它作为肩胛提肌的判断方法。', '"Limited turning with pain at the top corner of the shoulder blade" is this project’s simplified self-check; no source checked uses it to identify this muscle.', '「振り向きにくく肩甲骨上角が痛む」は本プロジェクトの簡略なセルフチェックで、資料はこれをこの筋の判定法としていません。'))],
    tips: [[hseInFront], [neckPillow]],
    avoid: [[neckFront]],
  },
  sternocleidomastoid: {
    where: [os(H, 'Table 11.5 – Sternocleidomastoid (origin)', 'Sternum; clavicle'), os(H, 'Table 11.5 – Sternocleidomastoid (insertion)', 'Temporal bone (mastoid process); occipital bone')],
    pain: [REF_REMOVED],
    causes: [[neckPosture], [NO_CAUSE], [neckWhiplash]],
    tips: [[hseScreen], [web('nhs-cough', 'See a GP if', 'had a cough for more than 3 weeks')]],
    avoid: [[none(n('核对的来源中未找到原文；颈前侧有颈动脉等重要结构，用力按压可能有风险，这是本项目的谨慎提示。', 'Not found in the sources checked; it is this project’s caution because major blood vessels run at the front of the neck.', '照合した資料に記述はありません。首の前には重要な血管があるため、本プロジェクトとして注意を促しています。'))]],
  },
  scalenes: {
    where: [os(H, 'Muscles That Move the Head', 'The scalene muscles include the anterior scalene muscle', n('OpenStax 介绍斜角肌分前、中、后三束；“从颈椎到第 1、2 肋”未在此句写出。', 'OpenStax describes the anterior, middle and posterior scalenes; attachment to the first and second ribs is not in this sentence.', 'OpenStax は前・中・後斜角筋を説明していますが、第1・2肋骨への付着はこの文にありません。'))],
    pain: [
      neckPins,
    ],
    causes: [[NO_CAUSE], [NO_CAUSE], [neckWhiplash, neckSleep]],
    tips: [[none(n('腹式呼吸练习未在核对的来源中作为斜角肌疼痛的处理方法出现；NHS 仅把呼吸练习列为放松方法之一。', 'Belly breathing is not given as a treatment for scalene pain in the sources checked; NHS lists breathing exercises only as a way to relax.', '腹式呼吸は照合した資料で斜角筋の痛みの対処としては出てきません。NHS は呼吸練習をリラックス法の一つとしてのみ挙げています。'))], [hseTooMuch]],
    avoid: [[NO_AVOID]],
  },
  suboccipitals: {
    where: [NO_ANAT],
    pain: [REF_REMOVED],
    causes: [[neckPosture], [web('nhs-headaches', 'Causes of headaches', 'eyesight problems',
      n('NHS 把视力问题列为头痛原因之一；未直接与枕下肌联系。', 'NHS lists eyesight problems as a cause of headaches; it does not link them to these muscles.', 'NHS は視力の問題を頭痛の原因の一つに挙げていますが、この筋とは結びつけていません。'))], [grindStress, web('nhs-tth', 'Causes of tension headaches', 'sleep problems')]],
    tips: [[web('nhs-headaches', 'How to ease headaches – Don’t', 'do not strain your eyes for a long time – for example, by looking at a screen',
      n('NHS 建议不要长时间看屏幕用眼；“查视力”是本项目的建议。', 'NHS advises not straining your eyes at a screen for long; having your eyes checked is this project’s suggestion.', 'NHS は長時間画面を見て目を酷使しないよう勧めています。視力検査は本プロジェクトの提案です。'))], [hseScreen]],
    avoid: [[neckSamePosition]],
  },
  temporalis: {
    where: [os(H, 'Muscles That Move the Lower Jaw', 'Although the masseter and temporalis are responsible for elevating and closing the jaw', n('OpenStax 说明颞肌负责上提下颌、闭口；“扇形、位于太阳穴”是本项目的体表描述。', 'OpenStax says temporalis elevates and closes the jaw; "fan-shaped over the temple" is this project’s surface description.', 'OpenStax は側頭筋があごを上げて閉じると説明しています。「こめかみの扇形の筋」は本プロジェクトの体表の説明です。'))],
    pain: [
      web('nhs-tmd', 'Symptoms of temporomandibular disorder (TMD)', 'a headache around your temples'),
    ],
    causes: [[web('nhs-tmd', 'Causes of temporomandibular disorder (TMD)', 'teeth grinding')], [grindStress], [grindNoGum]],
    tips: [[web('nhs-teeth-grinding', 'Treatments from a dentist', 'A dentist may recommend a mouth guard or mouth splint.')], [web('nhs-teeth-grinding', 'Non-urgent advice: See a dentist if', 'you grind your teeth and have tooth damage or sensitive teeth')]],
    avoid: [[grindNoGum]],
  },
  masseter: {
    where: [os(H, 'Table 11.4 – Masseter (origin)', 'Maxilla arch; zygomatic arch (for masseter)'), os(H, 'Muscles That Move the Lower Jaw', 'Although the masseter and temporalis are responsible for elevating and closing the jaw')],
    pain: [
      web('nhs-tmd', 'Symptoms of temporomandibular disorder (TMD)', 'pain around your jaw, ear and temple'),
      web('nhs-tmd', 'Symptoms of temporomandibular disorder (TMD)', 'clicking, popping or grinding noises when you move your jaw'),
    ],
    causes: [[web('nhs-tmd', 'Causes of temporomandibular disorder (TMD)', 'teeth grinding')], [grindStress], [tmdChew]],
    tips: [[web('nhs-tmd', 'How to ease temporomandibular disorder (TMD) yourself – Do', 'eat soft food, like pasta, omelettes and soup')], [web('nhs-tmd', 'How to ease temporomandibular disorder (TMD) yourself – Don’t', 'do not yawn too wide',
      n('NHS 写“不要把嘴张得太大打哈欠”；用手托下巴是本项目的具体做法。', 'NHS says do not yawn too wide; supporting the chin with your hand is this project’s method.', 'NHS は「あくびで口を大きく開けすぎない」としています。手であごを支えるのは本プロジェクトの方法です。'))]],
    avoid: [[tmdChew, web('nhs-tmd', 'How to ease temporomandibular disorder (TMD) yourself – Don’t', 'do not bite your nails')]],
  },

  // ======================= 胸、肩、上臂 =======================
  pectoralisMajor: {
    where: [os(U, 'Figure 11.23 caption', 'originate from the sternum (e.g., pectoralis major)')],
    pain: [
      chestStrain,
      none(n('胸大肌沿上臂内侧的牵涉痛未找到可核对出处。', 'Pectoralis major referral down the inner arm: no checkable source was found.', '大胸筋の上腕内側への関連痛は、照合できる出典が見つかりませんでした。')),
    ],
    causes: [[NO_CAUSE], [sprainsCauses], [chestStrain]],
    check: [chestStrain ],
    tips: [[strainHeal], [NO_TIP]],
    avoid: [[chestWarning]],
  },
  pectoralisMinor: {
    where: [os(U, 'Table 11.8 – Pectoralis minor (origin)', 'Anterior surfaces of certain ribs (2–4 or 3–5)', n('OpenStax 写起自第 2–4 或 3–5 肋、止于喙突；本项目写第 3–5 肋。', 'OpenStax gives ribs 2–4 or 3–5 to the coracoid process; this project says ribs 3–5.', 'OpenStax は第2〜4または3〜5肋骨から烏口突起としています。本プロジェクトは第3〜5肋骨としています。'))],
    pain: [none(n('胸小肌的牵涉痛和“与圆肩有关”均未找到直接原文。', 'Neither pectoralis minor referral nor its link with rounded shoulders was found directly.', '小胸筋の関連痛も巻き肩との関係も、直接の記述は見つかりませんでした。'))],
    causes: [[neckPosture], [NO_CAUSE], [NO_CAUSE]],
    tips: [[web('aaos-impingement', 'Nonsurgical Treatment – Physical therapy', 'They will also work on your overall posture to prevent other injuries to your shoulder.',
      n('AAOS 提到理疗会配合整体姿势训练；“拉伸胸前 + 强化肩胛之间”的具体组合是本项目的说法。', 'AAOS mentions working on overall posture in therapy; the specific stretch-plus-strengthen pairing is this project’s wording.', 'AAOS は理学療法で姿勢全体にも取り組むと述べています。具体的な組み合わせは本プロジェクトの表現です。'))]],
    avoid: [[neckSamePosition]],
  },
  deltoid: {
    where: [os(U, 'Muscles That Move the Humerus', 'the thick muscle that creates the rounded lines of the shoulder')],
    pain: [REF_REMOVED],
    causes: [[shoulderOverhead], [sprainsCauses], [web('aaos-soft-tissue', 'Contusions', 'Contusions occur when a direct blow (or repeated blows) by a blunt object strikes part of the body')]],
    tips: [[shoulderWorse, strainHeal]],
    avoid: [[shoulderWorse]],
  },
  rotatorCuff: {
    where: [os(U, 'Muscles That Move the Humerus', 'forming the rotator cuff (musculotendinous cuff), the circle of tendons around the shoulder joint')],
    pain: [
      web('aaos-impingement', 'Symptoms', 'Severe pain at night, which may affect your ability to sleep'),
      web('aaos-impingement', 'Description', 'The rotator cuff tendons and muscles, which are responsible for moving the shoulder, are a frequent cause of'),
    ],
    causes: [[shoulderOverhead, shoulderOverheadSport], [sprainsCauses], [web('aaos-rotator-cuff', 'Risk Factors', 'people over 40 are at greater risk', n('AAOS 说明多数肩袖撕裂与年龄相关的磨损有关，40 岁以上风险更高。', 'AAOS says most rotator cuff tears come from age-related wear and that people over 40 are at greater risk.', 'AAOS は腱板断裂の多くが加齢による摩耗によるもので、40歳以上でリスクが高いとしています。'))]],
    check: [web('aaos-impingement', 'Symptoms', 'You may have pain and stiffness when you try to lift your arm and reach for things above your head.', SELF_CHECK('抬臂时疼痛僵硬', 'pain and stiffness when lifting the arm', '腕を上げるときの痛みとこわばり'))],
    tips: [
      [web('lewis-2016', 'Abstract – Introduction', 'a graduated and well-constructed exercise approach confers at least equivalent benefit as that derived from surgery',
        n('支持循序渐进的运动训练；“6–12 周见效”未在此摘要中给出。', 'Supports graduated exercise; the 6–12 week timeframe is not given in this abstract.', '段階的な運動を支持しますが、「6〜12週」はこの要旨にありません。'))],
      [shoulderCushion],
      [shoulderStay, shoulderWorse],
    ],
    avoid: [[shoulderStop], [shoulderOverhead]],
  },
  bicepsBrachii: {
    where: [os(U, 'Muscles That Move the Forearm', 'The forearm flexors include the biceps')],
    pain: [REF_REMOVED],
    causes: [[NO_CAUSE], [sprainsCauses], [shoulderOverhead]],
    tips: [[hseClose], [runGradual, none(n('“每周约 10%”在核对的来源中未找到依据；本项目已注明它只是经验说法。', '"About 10% a week" was not found in any source checked; this project already labels it a rule of thumb.', '「週10%程度」は照合した資料に根拠がなく、本プロジェクトも目安にすぎないと明記しています。'))]],
    avoid: [[hseTooMuch]],
  },
  tricepsBrachii: {
    where: [os(U, 'Muscles That Move the Forearm', 'The extensors are the triceps brachii and anconeus')],
    pain: [REF_REMOVED],
    causes: [[NO_CAUSE], [NO_CAUSE], [NO_CAUSE]],
    tips: [[none(n('拐杖高度（站立时肘部约屈 15–30°）在本次核对的来源中未找到原文。', 'The crutch-height guide (elbow bent about 15–30° when standing) was not found in the sources checked.', '松葉杖の高さ（立ってひじが約15〜30度曲がる）は照合した資料に見つかりませんでした。'))]],
    avoid: [[sprainsCauses]],
  },

  // ======================= 前臂 =======================
  wristExtensors: {
    where: [web('aaos-tennis', 'Anatomy', 'The forearm tendons — often called extensors — attach the muscles to bone.', n('AAOS 说明伸肌腱附着在肘外侧骨性突起；“延伸到手背”是本项目的描述。', 'AAOS explains the extensor tendons attach at the bony bump on the outside of the elbow; "down to the back of the hand" is this project’s description.', 'AAOS は伸筋腱がひじ外側の骨の突起に付くと説明しています。「手の甲まで」は本プロジェクトの説明です。'))],
    pain: [
      web('nhs-tennis', 'Symptoms of tennis elbow', 'The main symptom of tennis elbow is pain on the outside of your elbow.'),
      web('aaos-tennis', 'Symptoms', 'The symptoms are often worsened with forearm activity, such as holding a racquet, turning a wrench, or shaking hands.'),
      web('nhs-tennis', 'Causes of tennis elbow', 'between 35 and 54 years of age',
        n('NHS 写的是 35–54 岁，AAOS 写 30–50 岁；本项目写 35–55 岁。', 'NHS says 35 to 54 and AAOS says 30 to 50; this project says 35–55.', 'NHS は35〜54歳、AAOS は30〜50歳としており、本プロジェクトは35〜55歳としています。')),
    ],
    causes: [[web('nhs-tennis', 'Causes of tennis elbow', 'computer work, such as typing or using a mouse'), web('aaos-tennis', 'Cause', 'Painters, plumbers, and carpenters are particularly prone to developing tennis elbow.')], [web('nhs-tennis', 'Causes of tennis elbow', 'leisure activities, such as tennis or playing a musical instrument')], [NO_CAUSE]],
    check: [web('aaos-tennis', 'Doctor Examination', 'your doctor may ask you to try to straighten your wrist and fingers against resistance with your arm fully straight to see if this causes pain',
      SELF_CHECK('伸直手臂抗阻伸腕伸指', 'resisted wrist and finger extension with the arm straight', '腕を伸ばした状態での手首・指の抵抗伸展'))],
    tips: [[NO_TIP], [web('nhs-tennis', 'Things you can do to help ease tennis elbow – Do', 'try wearing a forearm strap or a wrist or elbow brace')], [web('nhs-tennis', 'Page summary', 'It usually goes away with rest but can sometimes last over a year.'), web('aaos-tennis', 'Nonsurgical Treatment', 'Specific exercises are helpful for strengthening the muscles of the forearm.')]],
    avoid: [[web('nhs-tennis', 'Things you can do to help ease tennis elbow – Do', 'avoid or reduce activities that make your symptoms worse')], [NO_AVOID]],
  },
  wristFlexors: {
    where: [os(U, 'Muscles That Move the Wrist, Hand, and Fingers', 'From lateral to medial, the superficial anterior compartment of the forearm includes the flexor carpi radialis')],
    pain: [REF_REMOVED],
    causes: [[web('nhs-cts', 'Stop or cut down on things that may be causing it', 'frequently bend your wrist or grip hard',
      n('NHS 在腕管综合征页面提到反复屈腕和用力抓握；未直接针对高尔夫球肘。', 'NHS mentions repeated wrist bending and hard gripping on its carpal tunnel page, not specifically for golfer’s elbow.', 'NHS は手根管症候群のページで手首の反復屈曲と強い握りに触れていますが、ゴルフ肘についてではありません。'))], [NO_CAUSE], [NO_CAUSE]],
    tips: [[NO_TIP], [hseClose]],
    avoid: [[NO_AVOID]],
  },

  // ======================= 背部 =======================
  rhomboidsMidTrap: {
    where: [os(U, 'Table 11.8 – Rhomboid major (origin)', 'Thoracic vertebrae (T2–T5)')],
    pain: [web('nhs-cervical-spondylosis', 'Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if you have', 'pain between your shoulder blades', n('NHS 在颈椎病页面把肩胛之间的疼痛列为需尽快就医的情形之一，支持“这里的痛也可能来自颈部”；“久坐后酸痛”未在此页写出。', 'On its cervical spondylosis page NHS lists pain between the shoulder blades as a reason to get urgent advice, supporting "pain here may come from the neck"; aching after long sitting is not stated here.', 'NHS は頸椎症のページで肩甲骨の間の痛みを至急の相談の理由に挙げており、「首から来ることもある」を支持します。長く座った後の痛みはここに書かれていません。')), REF_REMOVED],
    causes: [[neckPosture], [NO_CAUSE], [NO_CAUSE]],
    tips: [[NO_TIP], [NO_TIP]],
    avoid: [[neckSamePosition, hseMove]],
  },
  latissimusDorsi: {
    where: [os(U, 'Muscles That Move the Humerus', 'The broad, triangular latissimus dorsi is located on the inferior part of the back')],
    pain: [REF_REMOVED],
    causes: [[NO_CAUSE], [NO_CAUSE]],
    tips: [[sprainsCauses]],
    avoid: [[hseTooMuch]],
  },
  erectorSpinae: {
    where: [os(H, 'Muscles of the Posterior Neck and the Back', 'The erector spinae group forms the majority of the muscle mass of the back')],
    pain: [
      web('nhs-back', 'Page summary', 'It usually improves within a few weeks but can sometimes last longer or keep coming back.'),
      web('nhs-back', 'Causes of back pain', 'A common cause of back pain is an injury like a pulled muscle'),
    ],
    causes: [[hseTwist], [web('aaos-low-back', 'Cause', 'This is often brought about by an activity your body is not used to',
      n('AAOS 说明不习惯的活动常引发腰部肌肉劳损；“久坐久弯”是本项目的例子。', 'AAOS says strains often follow an activity your body is not used to; prolonged sitting or bending is this project’s example.', 'AAOS は慣れない活動が腰の筋の疲労を起こしやすいと述べています。長時間の座位・前かがみは本プロジェクトの例です。'))], [NO_CAUSE]],
    tips: [[backActive, backBed], [{ support: 'direct', source: 'nice-ng59', locator: 'Recommendation 1.2.1', anchor: 'ng59-1_2_1', quote: 'encouragement to continue with normal activities' }], [web('nhs-back', 'How to ease back pain yourself – Do', 'check with a pharmacist or GP')]],
    avoid: [[backBed, none(n('“超过 1–2 天”的具体时限未在核对的来源中找到；NHS 只写“不要长时间卧床”。', 'The "more than 1–2 days" limit was not found; NHS only says not to stay in bed for long periods.', '「1〜2日以上」という期限は見つからず、NHS は「長く寝たままでいない」とのみ述べています。'))], [hseTwist]],
  },
  quadratusLumborum: {
    where: [os(T, 'Muscles of the Abdomen', 'psoas major and iliacus muscles, and quadratus lumborum muscle', n('OpenStax 把腰方肌列为腹后壁的组成部分；“连接最下面的肋骨和骨盆上缘”未在此句写出。', 'OpenStax lists quadratus lumborum as part of the posterior abdominal wall; joining the lowest rib to the top of the pelvis is not in this sentence.', 'OpenStax は腰方形筋を後腹壁の一部としています。最下部の肋骨と骨盤上縁をつなぐことはこの文にありません。'))],
    pain: [none(n('腰方肌牵涉到臀部、髋外侧的描述原参考 Travell & Simons，未找到可直接打开的网页原文。', 'Quadratus lumborum referral to the buttock and outer hip originally drew on Travell & Simons; no openly reachable web source was found.', '腰方形筋の殿部・股関節外側への関連痛は Travell & Simons に基づいており、公開ウェブの出典は見つかりませんでした。'))],
    causes: [[hseTwist], [NO_CAUSE], [hseClose]],
    tips: [[NO_TIP], [hseClose]],
    avoid: [[hseClose]],
  },
  rectusAbdominis: {
    where: [os(T, 'Muscles of the Abdomen', 'originate at the pubic crest and symphysis')],
    pain: [
      web('nhs-stomach', 'Other causes of stomach ache', 'Do not self-diagnose.',
        n('NHS 列出多种内脏原因并提醒不要自我诊断，支持“腹痛更常由内脏引起、先排除”。', 'NHS lists many organ causes and warns against self-diagnosis, supporting "organ causes come first".', 'NHS は多くの内臓の原因を挙げ、自己診断しないよう注意しており、「まず内臓を除外」を支持します。')),
    ],
    causes: [[sprainsCauses], [NO_CAUSE], [NO_CAUSE]],
    check: [none(n('这一方法即 Carnett 试验的居家改写。核对的网页来源中未找到 Carnett 试验原文，普通人自查的准确性也未经验证；页面已写明不能替代就医。', 'This is a home version of Carnett’s test. Carnett’s test was not found in the web sources checked, and its accuracy for self-checking is unvalidated; the page already says it does not replace a medical examination.', 'これは Carnett テストを自宅向けにしたものです。照合したウェブ資料に Carnett テストの記述はなく、セルフチェックとしての正確さも検証されていません。ページには診察の代わりにならないと明記しています。'))],
    tips: [[strainHeal], [NO_TIP]],
    avoid: [[web('nhs-stomach', 'Urgent advice: Ask for an urgent GP appointment', 'it does not go away or keeps coming back')]],
  },
  obliques: {
    where: [os(T, 'Muscles of the Abdomen', 'The external oblique muscles form the superficial layer, while the internal oblique muscles form the middle layer')],
    pain: [REF_REMOVED],
    causes: [[NO_CAUSE], [NO_CAUSE], [NO_CAUSE]],
    tips: [[sprainsCauses]],
    avoid: [[hseTwist]],
  },

  // ======================= 髋、臀 =======================
  iliopsoas: {
    where: [os(LL, 'Gluteal Region Muscles That Move the Femur', 'The psoas major and iliacus make up the iliopsoas group')],
    pain: [web('doha-2015', 'Defined clinical entities for groin pain', 'Iliopsoas-related groin pain Iliopsoas tenderness', n('Doha 共识把髂腰肌相关的腹股沟痛定义为髂腰肌压痛，抗阻屈髋或拉伸时痛更支持；“沿脊柱的腰痛、大腿前侧痛”未在此写出。', 'The Doha agreement defines iliopsoas-related groin pain by iliopsoas tenderness, more likely with pain on resisted hip flexion or stretching; low back and front-thigh pain are not stated here.', 'Doha 合意は腸腰筋関連の鼠径部痛を腸腰筋の圧痛で定義し、抵抗下の股関節屈曲やストレッチでの痛みがあればより疑わしいとしています。腰痛や太もも前面の痛みはここに書かれていません。'))],
    causes: [[NO_CAUSE], [NO_CAUSE]],
    check: [web('doha-2015', 'Defined clinical entities for groin pain', 'iliopsoas-related groin pain is more likely if there is pain on resisted hip flexion', SELF_CHECK('抗阻屈髋时疼痛', 'pain on resisted hip flexion', '抵抗下の股関節屈曲での痛み'))],
    tips: [[hseMove]],
    avoid: [[NO_AVOID]],
  },
  gluteusMaximus: {
    where: [os(LL, 'Gluteal Region Muscles That Move the Femur', 'The gluteus maximus is the largest')],
    pain: [NO_REFERRAL_LOWER],
    causes: [[NO_CAUSE], [NO_CAUSE], [NO_CAUSE]],
    tips: [[NO_TIP]],
    avoid: [[NO_AVOID]],
  },
  gluteusMediusMinimus: {
    where: [os(LL, 'Gluteal Region Muscles That Move the Femur', 'deep to the gluteus maximus is the gluteus medius')],
    pain: [
      web('aaos-hip-bursitis', 'Symptoms', 'The main symptom of trochanteric bursitis is pain at the point of the hip.'),
      web('aaos-hip-bursitis', 'Symptoms', 'Typically, the pain is worse at night, when lying on the affected hip'),
      web('aaos-hip-bursitis', 'Risk Factors', 'Hip bursitis can affect anyone, but it is more common in women and middle-aged or elderly people.',
        n('AAOS 写的是“女性及中老年人更常见”，没有“40–60 岁”的具体年龄段；页面名称为髋部滑囊炎，本项目称作臀肌腱病/大转子疼痛综合征。', 'AAOS says it is more common in women and middle-aged or older people, without a 40–60 range; the page is titled hip bursitis, while this project uses gluteal tendinopathy / greater trochanteric pain syndrome.', 'AAOS は「女性と中高年に多い」とし、40〜60歳という範囲はありません。ページ名は股関節滑液包炎で、本プロジェクトは殿筋腱障害／大転子疼痛症候群と呼んでいます。')),
      NO_REFERRAL_LOWER,
    ],
    causes: [[NO_CAUSE], [NO_CAUSE], [web('aaos-hip-bursitis', 'Risk Factors', 'Repetitive stress (overuse) injury. This can occur when running, stair climbing, bicycling, or standing for long periods of time.')]],
    check: [web('aaos-hip-bursitis', 'Symptoms', 'Typically, the pain is worse at night, when lying on the affected hip',
      n('支持“侧躺时引出疼痛”；“单腿站 30 秒”在核对的来源中未找到原文，普通人自查的准确性也未经验证。', 'Supports pain when lying on that side; the 30-second single-leg stand was not found, and self-checking accuracy is unvalidated.', '「その側を下にして寝ると痛む」を支持します。「30秒の片脚立ち」は見つからず、セルフチェックの正確さも検証されていません。'))],
    tips: [[web('leap-2018', 'Abstract – Objective', 'a programme of load management education plus exercise',
      n('LEAP 试验的教育内容包括负荷管理；“侧睡两膝夹枕”的具体条目在摘要中未列出。', 'The LEAP trial’s education covered load management; the specific pillow advice is not listed in the abstract.', 'LEAP 試験の教育には負荷管理が含まれますが、ひざの間のクッションという具体的な項目は要旨にありません。'))], [NO_TIP]],
    avoid: [[NO_AVOID], [NO_AVOID]],
  },
  piriformis: {
    where: [os(LL, 'Gluteal Region Muscles That Move the Femur', 'Deep to the gluteus maximus, the piriformis', n('OpenStax 说明梨状肌位于臀大肌深层；“坐骨神经从旁穿过”未在此句写出。', 'OpenStax places piriformis deep to gluteus maximus; the sciatic nerve running beside it is not in this sentence.', 'OpenStax は梨状筋を大殿筋の深層としています。坐骨神経がそばを通ることはこの文にありません。'))],
    pain: [
      NO_REFERRAL_LOWER,
      web('aaos-low-back', 'Cause', 'pain often occurs in the buttock and down the leg. This is called sciatica',
        n('AAOS 说明坐骨神经痛常由腰椎间盘压迫神经根引起，支持“真正的坐骨神经痛多来自腰部”。', 'AAOS explains sciatica usually comes from a lumbar disc pressing on a nerve root, supporting "true sciatica usually comes from the lower back".', 'AAOS は坐骨神経痛が腰椎椎間板による神経根の圧迫から起こることが多いと説明しており、「本当の坐骨神経痛は腰から」を支持します。')),
    ],
    causes: [[NO_CAUSE], [NO_CAUSE]],
    tips: [[hseMove]],
    avoid: [[NO_AVOID]],
  },
  tensorFasciaeLatae: {
    where: [
      web('aaos-hip-bursitis', 'Risk Factors', 'The IT band is a tendon that extends from the top of the pelvis to just below the knee along the outside part of the entire length of the thigh.'),
    ],
    pain: [none(n('“跑步、尤其下坡时膝外侧锐痛（髂胫束综合征）”在本次核对的来源中未找到原文。', 'Sharp outer-knee pain when running, especially downhill (IT band syndrome), was not found in the sources checked.', '「ランニング、特に下りでのひざ外側の鋭い痛み（腸脛靱帯炎）」は照合した資料に見つかりませんでした。'))],
    causes: [[runGradual], [NO_CAUSE], [web('aaos-pfp', 'Cause', 'Muscular imbalances or weaknesses, especially in the quadriceps muscles at the front of the thigh and the muscles that externally rotate and move the hip away from your body',
      n('AAOS 在髌股疼痛页面提到髋外展、外旋肌力弱；未直接针对髂胫束。', 'AAOS mentions weak hip abductors and external rotators on its patellofemoral pain page, not specifically for the IT band.', 'AAOS は膝蓋大腿痛のページで股関節外転・外旋筋の弱さに触れていますが、腸脛靱帯についてではありません。'))]],
    tips: [[runGradual], [web('aaos-hip-bursitis', 'Nonsurgical Treatment', 'Your doctor may prescribe exercises to stretch out the IT band and/or increase hip strength and flexibility.',
      n('AAOS 同时提到拉伸髂胫束和增强髋部力量；“泡沫轴证据有限”未在此页写出。', 'AAOS mentions both stretching the IT band and hip strengthening; "limited evidence for foam rolling" is not stated here.', 'AAOS は腸脛靱帯のストレッチと股関節の筋力強化の両方に触れています。「フォームローラーの根拠は限定的」はここに書かれていません。'))]],
    avoid: [[web('nhs-running-injuries', 'Page introduction', 'Do not run if you')]],
  },

  // ======================= 大腿 =======================
  quadriceps: {
    where: [os(LL, 'Thigh Muscles That Move the Femur, Tibia, and Fibula', 'which inserts into the patella and continues below it as the patellar ligament')],
    pain: [
      web('nhs-running-injuries', 'Knee pain (runner’s knee)', 'you may develop pain at the front of the knee, around the knee, or behind the kneecap'),
      web('aaos-pfp', 'Symptoms', 'The pain and stiffness caused by PFPS can make it difficult to climb stairs, kneel down, and perform other everyday activities.'),
    ],
    causes: [[pfpCause], [web('aaos-thigh-strain', 'Symptoms', 'The area around the injury may be tender to the touch, with visible bruising if blood vessels are also broken.',
      n('AAOS 描述大腿损伤后的压痛与淤青；“直接撞击”导致挫伤见 AAOS 软组织损伤页。', 'AAOS describes tenderness and bruising after a thigh injury; direct blows causing contusions are covered on its soft-tissue page.', 'AAOS は太ももの損傷後の圧痛とあざを記述しています。打撲による挫傷は同じく AAOS の軟部組織損傷のページにあります。'))], [web('aaos-pfp', 'Cause', 'Muscular imbalances or weaknesses, especially in the quadriceps muscles at the front of the thigh and the muscles that externally rotate and move the hip away from your body')]],
    tips: [[web('pfp-consensus-2016', 'Exercise therapy (recommendation)', 'Combining hip and knee exercises is recommended to reduce pain and improve function in the short, medium and long term')], [web('jospt-pfp-2019', 'Abstract', 'worsening of pain accompanying lower-limb loading activities',
      n('原文列出加重疼痛的负重活动；“暂时减量而非完全停止”是本项目据此的建议。', 'The source lists aggravating loading activities; "reduce rather than stop everything" is this project’s advice based on it.', '原文は悪化させる負荷のかかる活動を挙げています。「全部やめずに減らす」は本プロジェクトの提案です。'))], [NO_TIP]],
    avoid: [[pfpCause]],
  },
  hamstrings: {
    where: [
      web('aaos-hamstring', 'Anatomy', 'These muscles start at the bottom of the pelvis on a bone called the ischial tuberosity.'),
    ],
    pain: [
      web('nhs-hamstring', 'Symptoms of a hamstring injury', 'You may feel a sharp pain in the back of your leg, as the hamstring is damaged.'),
      hamSprint,
    ],
    causes: [[hamSprint], [NO_CAUSE], [web('aaos-hamstring', 'Risk Factors', 'Muscle imbalance. When one muscle group is much stronger than its opposing muscle group, the imbalance can lead to a strain.'), web('aaos-thigh-strain', 'Prevention', 'Warm up before any exercise session or sports activity, including practice.')]],
    check: [
      web('aaos-hamstring', 'Description', 'In the most severe hamstring injuries, the tendon tears completely away from the bone.'),
      web('aaos-thigh-strain', 'Hamstring Tears', 'you may need to be evaluated for a tear of the hamstring tendons off of the ischial tuberosity',
        n('AAOS 支持“坐骨处疼痛需评估是否肌腱撕脱”；“一周内就医”的具体时限未在此页写出。', 'AAOS supports assessing for a tendon tear when pain is near the sitting bone; the "within a week" timeframe is not stated here.', 'AAOS は坐骨付近の痛みでは腱の断裂の評価が必要としています。「1週間以内」という期限はここに書かれていません。')),
    ],
    tips: [[web('nhs-hamstring', 'How to treat a hamstring injury yourself', 'When you can move your leg without pain stopping you, try to keep moving it so your hamstring does not become stiff.')], [web('aaos-hamstring', 'Nonsurgical Treatment', 'As healing progresses, strengthening exercises will gradually be added to your program.')]],
    avoid: [[none(n('“伤后头几天不要用力拉伸”未在核对的来源中找到原文；AAOS 描述的康复先做温和拉伸，NHS 头 2–3 天按 PRICE 处理。', '"No forceful stretching in the first days" was not found; AAOS describes gentle stretching first in rehab, and NHS advises PRICE for the first 2–3 days.', '「最初の数日は強く伸ばさない」は見つかりませんでした。AAOS のリハビリはまず軽いストレッチから、NHS は最初の2〜3日は PRICE 処置としています。'))]],
  },
  adductors: {
    where: [os(LL, 'Thigh Muscles That Move the Femur, Tibia, and Fibula', 'The muscles in the medial compartment of the thigh are responsible for adducting the femur at the hip.')],
    pain: [web('doha-2015', 'Defined clinical entities for groin pain', 'Adductor tenderness AND pain on resisted adduction testing', n('Doha 共识以内收肌压痛和抗阻内收痛定义内收肌相关腹股沟痛，支持“夹腿时加重”；“下行到膝内侧”未在此写出。', 'The Doha agreement defines adductor-related groin pain by adductor tenderness and pain on resisted adduction, supporting "worse squeezing the legs together"; spread to the inner knee is not stated here.', 'Doha 合意は内転筋の圧痛と抵抗下の内転での痛みで内転筋関連の鼠径部痛を定義しており、「脚を閉じると悪化」を支持します。ひざ内側への広がりはここに書かれていません。'))],
    causes: [[web('aaos-soft-tissue', 'Strains', 'sports that feature quick starts, such as basketball, sprinting, hurdling, and long jumping',
      n('AAOS 把快速启动类运动列为拉伤风险；未直接针对内收肌。', 'AAOS lists quick-start sports as a strain risk, not specifically for the adductors.', 'AAOS は急なスタートを伴う運動を肉離れのリスクに挙げていますが、内転筋についてではありません。'))], [NO_CAUSE]],
    tips: [[web('holmich-1999', 'Abstract – Interpretation', 'is very effective in the treatment of athletes with long-standing adductor-related groin pain')], [none(n('“能无痛夹枕后再逐步恢复运动”是本项目的回归标准，核对的来源中未找到原文。', '"Return once you can squeeze a pillow without pain" is this project’s return criterion; it was not found in the sources checked.', '「痛みなくクッションをはさめたら復帰」は本プロジェクトの基準で、照合した資料にはありません。'))]],
    avoid: [[NO_AVOID]],
  },

  // ======================= 小腿、足 =======================
  gastrocnemius: {
    where: [os(LL, 'Muscles That Move the Feet and Toes', 'The most superficial and visible muscle of the calf is the gastrocnemius')],
    pain: [
      web('nhs-leg-cramps', 'Page summary', 'They can happen at any time, but most people have them at night or when resting.'),
      web('nhs-running-injuries', 'Muscle strain', 'The pain of a muscle strain is often sudden and feels as if someone has kicked you in the area of your calf or hamstring.',
        n('NHS 描述小腿拉伤为突然的疼痛；“网球腿”这一名称是本项目补充。', 'NHS describes a calf strain as sudden pain; the name "tennis leg" is this project’s addition.', 'NHS はふくらはぎの肉離れを突然の痛みと説明しています。「テニスレッグ」という呼び名は本プロジェクトの補足です。')),
      NO_REFERRAL_LOWER,
    ],
    causes: [[runGradual], [NO_CAUSE], [NO_CAUSE]],
    tips: [[web('nhs-leg-cramps', 'How to stretch your calf muscles', 'Repeat a few times for 5 minutes, 3 times a day (the last time just before bed).')], [web('nhs-dvt', 'Symptoms of DVT', 'throbbing pain in 1 leg (rarely both legs), usually in the calf or thigh',
      n('NHS 列出单侧小腿疼痛、肿胀等 DVT 症状；具体判断见危险信号。', 'NHS lists one-sided calf pain and swelling among DVT symptoms; see the warning signs for details.', 'NHS は片側のふくらはぎの痛みや腫れを DVT の症状に挙げています。詳しくは危険サインを参照してください。'))]],
    avoid: [[web('nhs-running-injuries', 'Muscle strain', 'You will not be able to run with a muscle strain.')]],
  },
  soleus: {
    where: [os(LL, 'Muscles That Move the Feet and Toes', 'Deep to the gastrocnemius is the wide, flat soleus')],
    pain: [
      web('aaos-achilles-tendinitis', 'Symptoms', 'Pain and stiffness along the Achilles tendon in the morning'),
      web('nhs-shin', 'Symptoms of shin splints', 'pain and tenderness along the front of your lower leg (shin)',
        n('NHS 描述胫骨疼痛部位为小腿前侧；把内侧胫骨应力综合征与比目鱼肌联系起来的说法未在核对的来源中找到。', 'NHS describes shin splints at the front of the lower leg; linking medial tibial stress syndrome to the soleus was not found in the sources checked.', 'NHS はシンスプリントをすねの前側と説明しています。脛骨内側ストレス症候群とヒラメ筋を結びつける記述は見つかりませんでした。')),
    ],
    causes: [[achillesIncrease], [NO_CAUSE]],
    tips: [[web('alfredson-1998', 'Abstract', 'after 12 weeks of eccentric training',
      n('15 人的前瞻性研究，支持 12 周小腿离心训练；“证据最充分”依据 JOSPT 2024 指南，未逐段核对。', 'A 15-person prospective study supporting 12 weeks of eccentric calf training; "best evidence" rests on the JOSPT 2024 guideline, not verified paragraph by paragraph.', '15人の前向き研究で12週間の伸張性トレーニングを支持します。「最も根拠がある」は JOSPT 2024 ガイドラインに基づき、段落単位では照合していません。'))], [runGradual]],
    avoid: [[achillesIncrease], [NO_AVOID]],
  },
  tibialisAnterior: {
    where: [os(LL, 'Figure 11.33 caption', 'a long and thick muscle on the lateral surface of the tibia')],
    pain: [
      web('nhs-shin', 'Symptoms of shin splints', 'pain and tenderness along the front of your lower leg (shin)'),
      none(n('“越跑越痛、停下 10 分钟以上才缓解提示慢性劳累性骨筋膜室综合征”在核对的来源中未找到原文；NHS 骨筋膜室综合征页主要讲急性情况。', '"Pain building with running and taking 10+ minutes to settle suggests chronic exertional compartment syndrome" was not found; the NHS compartment syndrome page mainly covers the acute form.', '「走るほど痛み、止まって10分以上治まらないのは慢性労作性コンパートメント症候群」は見つかりませんでした。NHS のページは主に急性のものを扱っています。')),
    ],
    causes: [[web('nhs-shin', 'Causes of shin splints', 'you have started exercising after not being active for some time')], [web('nhs-shin', 'Causes of shin splints', 'you run or jump on hard surfaces')], [NO_CAUSE]],
    tips: [[web('nhs-shin', 'Things you can do to help with shin splints – Don’t', 'build your exercise routine back up slowly')], [web('nhs-shin', 'Things you can do to help with shin splints – Do', 'switch to gentle exercise such as yoga or swimming while healing')]],
    avoid: [[web('nhs-shin', 'Things you can do to help with shin splints – Don’t', 'do not continue doing the exercise that caused your shin splints')]],
  },
  fibularis: {
    where: [os(LL, 'Muscles That Move the Feet and Toes', 'The lateral compartment of the leg includes two muscles: the fibularis longus (peroneus longus) and the fibularis brevis (peroneus brevis).')],
    pain: [none(n('腓骨肌与反复扭踝相关的疼痛描述未在核对的来源中找到直接原文。', 'Pain in these muscles linked to repeated ankle rolling was not found directly in the sources checked.', '腓骨筋と繰り返す足首のねんざに関連する痛みの記述は、照合した資料に直接は見つかりませんでした。'))],
    causes: [[web('aaos-ankle', 'Risk Factors', 'Walking, working, or exercising on an uneven surface',
      n('AAOS 列出的是扭伤的风险因素，未直接针对腓骨肌。', 'AAOS lists risk factors for ankle sprains, not specifically for these muscles.', 'AAOS は捻挫の危険因子を挙げていますが、腓骨筋についてではありません。'))], [web('aaos-ankle', 'Risk Factors', 'Walking, working, or exercising on an uneven surface')], [NO_CAUSE]],
    tips: [[web('aaos-ankle', 'Nonsurgical Treatment – Phase 1', 'Early weightbearing as tolerated is typically recommended during this phase.'), web('aaos-ankle', 'Nonsurgical Treatment – Phase 2/3', 'Proprioception (balance) retraining exercises')], [NO_TIP]],
    avoid: [[web('aaos-ankle', 'Nonsurgical Treatment – Phase 1', 'Early weightbearing as tolerated is typically recommended during this phase.')]],
  },
  plantarFascia: {
    where: [os(LL, 'Muscles That Move the Feet and Toes', 'which runs from the calcaneus bone to the toes')],
    pain: [
      web('aaos-plantar', 'Symptoms', 'Pain with the first few steps after getting out of bed in the morning, or after a long period of rest'),
      web('nhs-plantar', 'Symptoms of plantar fasciitis', 'the pain is much worse when you first start walking after sleeping or resting'),
    ],
    causes: [[web('nhs-plantar', 'Common causes of plantar fasciitis', 'do a lot of standing, walking or running, or started doing a lot more than is usual for you')], [web('nhs-plantar', 'Common causes of plantar fasciitis', 'are overweight')], [web('nhs-plantar', 'Common causes of plantar fasciitis', 'exercise with a tight calf or heel'), web('nhs-plantar', 'Common causes of plantar fasciitis', 'wear shoes with poor cushioning or support')]],
    tips: [[web('nhs-plantar', 'How to ease plantar fasciitis yourself – Do', 'wear shoes with cushioned heels and good arch support'), web('nhs-plantar', 'How to ease plantar fasciitis yourself – Do', 'use insoles or heel pads in your shoes')], [web('aaos-plantar', 'Treatment', 'More than 90% of patients with plantar fasciitis will improve within 10 months of starting simple treatment methods.',
      n('原文为“10 个月内超过 90% 好转”；本项目写作 6–12 个月。', 'The source says more than 90% improve within 10 months; this project says 6–12 months.', '原文は「10か月以内に90%以上が改善」で、本プロジェクトは6〜12か月としています。'))]],
    avoid: [[web('nhs-plantar', 'How to ease plantar fasciitis yourself – Don’t', 'try not to walk barefoot on hard surfaces')], [web('nhs-plantar', 'How to ease plantar fasciitis yourself – Don’t', 'do not walk or stand for long periods')]],
  },
};

/** 展开为 [位置标签, 出处]，供核对脚本与测试使用 */
export function flattenMuscleEvidence(id: string, ev: MuscleEvidence): [string, Citation][] {
  const out: [string, Citation][] = [];
  const one = (part: string, list?: Citation[]) => list?.forEach((c, j) => out.push([`muscle/${id}/${part}/${j + 1}`, c]));
  const many = (part: string, lists: Citation[][]) => lists.forEach((list, i) => one(`${part}${i + 1}`, list));
  one('where', ev.where);
  one('pain', ev.pain);
  many('causes', ev.causes);
  one('check', ev.check);
  many('tips', ev.tips);
  many('avoid', ev.avoid);
  return out;
}
