import type { Exercise } from './types';

const knee = 'https://www.cuh.nhs.uk/our-services/physiotherapy-outpatients/outpatient-physio-resources/resources/knee/early-knee-exercises/';
const conditioning = 'https://www.orthoinfo.org/recovery/knee-conditioning-program/';
const spine = 'https://www.orthoinfo.org/recovery/spine-conditioning-program';
// 下面的低量起点是保守的内容设计，不是各病种通用的循证最佳剂量。
const strengthDose = {
  zh: '先试 5 次、1 组，隔天练习；轻松且次日不加重后再逐步增至 8–12 次。只是起点参考，不必全部动作都做。',
  en: 'Start with 1 set of 5 every other day; gradually reach 8–12 if comfortable and no worse the next day. This is a starting guide; do not do every exercise.',
  ja: 'まず1日おきに5回を1セット。楽にでき翌日悪化しなければ徐々に8〜12回へ。開始時の目安で、全種目を行う必要はありません。',
};
const kneeCaution = {
  zh: '适用于已排除严重损伤后的温和训练。膝红肿热、锁住、打软腿或无法负重时先就医；术后按专属方案。出现锐痛或次日疼痛、肿胀增加，停止或减量并咨询医生。',
  en: 'Gentle training after serious injury has been excluded. Seek assessment first for a hot swollen knee, locking, giving way or inability to bear weight; follow your own plan after surgery. Stop or reduce and seek advice for sharp pain or increased pain or swelling the next day.',
  ja: '重いけがが除外された後の軽い運動です。熱をもつ腫れ、引っかかり、膝くずれ、荷重できない場合は先に受診し、術後は個別の計画に従います。鋭い痛みや翌日の痛み・腫れの増加があれば中止または減量して相談してください。',
};

export const SUPPLEMENT_EXERCISES: Exercise[] = [
  {
    id: 'quadSet', kind: 'strength', pose: 'quadSet',
    name: { zh: '股四头肌静力收缩', en: 'Quadriceps setting', ja: '大腿四頭筋のセッティング' },
    steps: {
      zh: ['坐在床上或仰卧，腿舒适地伸直，膝下可放薄毛巾。', '收紧大腿前侧，轻轻把膝后压向毛巾，保持正常呼吸。', '保持约 5 秒，完全放松后重复，不要强行压直疼痛的膝盖。'],
      en: ['Sit or lie with the leg comfortably straight; a thin towel may support the knee.', 'Tighten the front thigh and gently press the back of the knee down, breathing normally.', 'Hold about 5 seconds, then relax fully; do not force a painful knee straight.'],
      ja: ['ベッドに座るか仰向けで脚を楽に伸ばし、必要ならひざ下に薄いタオルを置きます。', '普通に呼吸しながら太もも前を締め、ひざ裏を軽く下へ押します。', '約5秒保って十分に緩めます。痛いひざを無理に伸ばさないでください。'],
    }, dose: strengthDose, caution: kneeCaution, sources: [knee],
  },
  {
    id: 'seatedKneeExtension', kind: 'strength', pose: 'seatedKneeExtension',
    name: { zh: '坐姿伸膝（先不加负重）', en: 'Seated knee extension, initially unweighted', ja: '座ってひざ伸ばし（まず重りなし）' },
    steps: {
      zh: ['坐稳，背部有支撑，大腿放在椅面上。', '缓慢伸直一侧膝盖，只到舒适范围，稍停后缓慢放下。', '换边；开始不用踝部沙袋或弹力带，负荷与幅度由康复人员按情况调整。'],
      en: ['Sit securely with the back supported and thigh on the seat.', 'Slowly straighten one knee within comfort, pause and lower slowly.', 'Change sides; start without weights or bands and have a therapist adjust load and range if needed.'],
      ja: ['背を支え、太ももを座面にのせて安定して座ります。', '片ひざを楽な範囲でゆっくり伸ばし、一度止めて戻します。', '左右交代します。最初は重りやチューブを使わず、負荷や範囲は必要に応じて専門家と調整します。'],
    }, dose: strengthDose, caution: kneeCaution, sources: [knee],
  },
  {
    id: 'miniSquat', kind: 'strength', pose: 'miniSquat',
    name: { zh: '扶稳浅蹲', en: 'Supported mini squat', ja: '支えを使った浅いスクワット' },
    steps: {
      zh: ['扶住不会移动的桌面或扶手，双脚与髋同宽。', '臀部略向后移，膝盖朝脚尖方向轻轻弯曲，脚跟不离地。', '只做舒适的浅幅度，再缓慢站直；不追求固定角度或深蹲。'],
      en: ['Hold a fixed support, feet hip-width apart.', 'Move the hips slightly back and bend the knees in line with the toes, keeping heels down.', 'Use a comfortable shallow range and slowly stand; no set angle or deep squat is required.'],
      ja: ['動かない台や手すりにつかまり、足を腰幅に開きます。', 'お尻を少し後ろへ引き、かかとをつけたままひざをつま先方向へ軽く曲げます。', '楽な浅い範囲で行い、ゆっくり立ちます。決まった角度や深さを目指す必要はありません。'],
    }, dose: strengthDose, caution: kneeCaution, sources: [conditioning],
  },
  {
    id: 'hamstringCurl', kind: 'strength', pose: 'hamstringCurl',
    name: { zh: '扶稳站姿屈膝', en: 'Supported standing hamstring curl', ja: '支えを使った立位ひざ曲げ' },
    steps: {
      zh: ['扶住稳固台面，双膝靠近，身体保持直立。', '一侧脚跟缓慢向后抬，只弯膝，不向后甩大腿。', '缓慢放下并换边，开始不加负重。'],
      en: ['Hold a fixed support, knees close and body upright.', 'Slowly lift one heel behind you by bending the knee without swinging the thigh back.', 'Lower slowly and change sides; begin without added weight.'],
      ja: ['安定した台につかまり、両ひざを近づけてまっすぐ立ちます。', '太ももを後ろに振らず、片ひざを曲げてかかとをゆっくり上げます。', 'ゆっくり下ろし左右交代。最初は重りなしで行います。'],
    }, dose: strengthDose,
    caution: {
      zh: '膝后或小腿新出现肿胀、发热时先排除血栓等原因，不要直接训练。急性大腿后侧拉伤、疑似肌腱撕脱、膝不稳或无法负重时先评估；有跌倒风险需有人协助。',
      en: 'Have new swelling or warmth behind the knee or in the calf assessed for causes such as a clot before exercise. Get assessed first for an acute hamstring injury, suspected tendon avulsion, knee instability or inability to bear weight; use assistance if at risk of falling.',
      ja: 'ひざ裏やふくらはぎの新しい腫れ・熱感は、血栓などを先に調べてもらいます。急性の肉離れ、腱の剥離疑い、ひざの不安定さ、荷重できない場合も先に診察を。転倒リスクがある人は介助を受けてください。',
    }, sources: [conditioning],
  },
  {
    id: 'abdominalBrace', kind: 'strength', pose: 'abdominalBrace',
    name: { zh: '腹部轻度收紧（正常呼吸）', en: 'Gentle abdominal bracing with normal breathing', ja: '呼吸を続けてお腹を軽く締める' },
    steps: {
      zh: ['仰卧屈膝，双脚着地，腰背保持舒适位置。', '轻轻收紧腹部，同时继续正常呼吸，不用力把腰压平。', '保持 5 秒后放松；若憋气或颈肩用力，就减轻力度。'],
      en: ['Lie with knees bent and feet down, back comfortable.', 'Gently engage the abdomen while breathing normally; do not force the back flat.', 'Relax after 5 seconds; ease off if you hold your breath or tense the neck and shoulders.'],
      ja: ['仰向けでひざを曲げ、足をつき、腰を楽な位置にします。', '呼吸を続けながらお腹を軽く締めます。腰を無理に押しつけないでください。', '5秒後に緩めます。息が止まる、首や肩に力が入る場合は弱めます。'],
    }, dose: strengthDose,
    caution: { zh: '这是躯干控制的入门选项，不能据此判断腰痛原因。腹部原因不明疼痛、近期手术或疝气先咨询医生；腿部放射痛、麻木或无力加重时停止并就医。孕期仰卧限制见练习须知。', en: 'An introductory trunk-control option, not a test for the cause of back pain. Ask first with unexplained abdominal pain, recent surgery or a hernia. Stop and seek care if radiating leg pain, numbness or weakness increases. Follow the pregnancy advice in Exercise rules.', ja: '体幹制御の入門で、腰痛の原因を判定するものではありません。原因不明の腹痛、術後、ヘルニアは先に相談を。脚への放散痛・しびれ・脱力が増す場合は中止して受診します。妊娠中は運動の注意点に従ってください。' }, sources: [spine],
  },
  {
    id: 'modifiedSidePlank', kind: 'strength', pose: 'modifiedSidePlank',
    name: { zh: '屈膝侧桥（进阶选项）', en: 'Modified side plank, a progression option', ja: 'ひざつきサイドプランク（進んだ段階の選択肢）' },
    steps: {
      zh: ['侧卧屈膝，下侧手肘放在肩正下方。', '以前臂和膝盖支撑，轻轻抬髋，使肩、髋、膝大致成直线。', '正常呼吸，短暂保持后慢慢放下，左右交替。'],
      en: ['Lie on your side with bent knees and the lower elbow under the shoulder.', 'Support yourself on forearm and knees and lift the hips into a shoulder–hip–knee line.', 'Breathe normally, hold briefly and lower slowly; alternate sides.'],
      ja: ['横向きでひざを曲げ、下のひじを肩の真下に置きます。', '前腕とひざで支えて腰を上げ、肩・腰・ひざをほぼ一直線にします。', '普通に呼吸して短く保ち、ゆっくり下ろして左右交代します。'],
    }, dose: { zh: '先每侧保持 3–5 秒 × 3 次，隔天一次；舒适后再逐渐延长，不必做到力竭。', en: 'Start with 3 holds of 3–5 seconds per side every other day; extend gradually if comfortable, without working to exhaustion.', ja: 'まず左右3〜5秒を3回、1日おき。楽にできたら徐々に延ばし、限界まで頑張らないでください。' },
    caution: { zh: '肩或肘痛、髋外侧受压痛、膝盖不能承重时不要做；可先选腹部轻度收紧。近期手术、骨折或孕期先咨询医生。腰痛或腿部症状加重就停止。', en: 'Skip with shoulder or elbow pain, painful pressure on the outer hip or inability to support weight on the knee; try gentle bracing instead. Ask first after surgery, fracture or during pregnancy. Stop if back or leg symptoms increase.', ja: '肩・ひじの痛み、股関節外側の圧痛、ひざで支えられない場合は避け、まず軽い腹部収縮を。術後、骨折後、妊娠中は先に相談し、腰や脚の症状が増せば中止します。' }, sources: [spine],
  },
  {
    id: 'stationaryCycling', kind: 'general',
    name: { zh: '固定自行车（低阻力有氧）', en: 'Low-resistance stationary cycling', ja: '低負荷のエアロバイク' },
    steps: {
      zh: ['在能安全上下车时使用固定自行车，调好座椅，踩到底时膝盖仍略弯。', '从低阻力、舒适速度开始，不站起来冲刺，不强行转过疼痛角度。', '按当时和次日反应逐步加时长，再考虑加阻力；可作为散步以外的选择。'],
      en: ['Use a stationary bike only if you can mount safely; adjust the seat so the knee stays slightly bent at the bottom.', 'Start at low resistance and a comfortable pace; do not sprint standing up or force a painful range.', 'Build duration according to symptoms during and the next day, then consider resistance; this is an alternative to walking.'],
      ja: ['安全に乗り降りできる場合に使用し、ペダルが下でもひざが少し曲がる高さに調整します。', '低負荷で楽な速さから。立ちこぎや痛い角度を無理に通すことは避けます。', '当日と翌日の症状を見て時間を延ばし、その後に負荷を検討します。歩行の代わりの選択肢です。'],
    }, dose: { zh: '可先试 5 分钟，按耐受逐渐延长；这是起点，不是所有人的固定处方。', en: 'Try 5 minutes initially and build as tolerated; this is a starting point, not a fixed prescription.', ja: 'まず5分程度から、耐えられる範囲で延ばします。全員共通の処方ではなく開始の目安です。' },
    caution: { zh: '红肿热膝、锁膝、急性损伤未评估或术后未获许可时不要开始。胸痛、异常气短、头晕时立即停止并按危险信号就医。', en: 'Do not begin with a hot swollen or locked knee, an unassessed acute injury or without clearance after surgery. Stop for chest pain, unusual breathlessness or dizziness and follow the warning-sign advice.', ja: '熱をもつ腫れやロッキング、未評価の急性外傷、術後の許可がない場合は始めないでください。胸痛、異常な息切れ、めまいでは直ちに中止し危険サインの案内に従います。' },
    sources: ['https://www.nhs.uk/tests-and-treatments/knee-replacement/alternatives/', 'https://www.nice.org.uk/guidance/NG226/chapter/recommendations'],
  },
];
