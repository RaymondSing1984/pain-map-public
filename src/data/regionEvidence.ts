// 部位“也可能不是肌肉”提示（regions.ts 的 notMuscle）的逐条出处（2026-10-21）。
// 每段提示包含多项说法；出处覆盖主要说法，未覆盖的部分写在 note 里。规则同 evidence.ts。
import type { Citation, L } from './types';

const n = (zh: string, en: string, ja: string): L => ({ zh, en, ja });
const d = (source: string, locator: string, quote: string): Citation => ({ support: 'direct', source, locator, quote });
const p = (source: string, locator: string, quote: string, note: L): Citation => ({ support: 'partial', source, locator, quote, note });

const BP_HEADACHE = p('nhs-hbp', 'Symptoms of high blood pressure', 'High blood pressure does not usually cause any symptoms.',
  n('NHS 说明高血压通常没有症状，支持“日常高血压一般不引起头痛”；“只有血压突然急剧升高才会头痛”及其就医提示未在此页写出。', 'NHS says high blood pressure does not usually cause symptoms, supporting "everyday high blood pressure does not usually cause headaches"; the sudden severe rise and its advice are not stated on this page.', 'NHS は高血圧には通常症状がないとしており、「普段の高血圧は通常頭痛を起こさない」を支持します。「急激な上昇だけが頭痛を起こす」とその受診の目安はこのページにありません。'));
const ANGINA = p('nhs-angina', 'Symptoms of angina', 'The main symptom of angina is sudden pain in your chest, neck, shoulders, jaw or arms.',
  n('NHS 说明心绞痛可表现为颈、肩、下颌或手臂痛，常由运动、压力诱发，支持“与用力相关的肩痛可能是心脏警示”。', 'NHS says angina can cause pain in the neck, shoulders, jaw or arms, often brought on by exercise or stress, supporting "exertion-related shoulder pain can be a heart warning sign".', 'NHS は狭心症が首・肩・あご・腕の痛みとして現れ、運動やストレスで起こりやすいとしており、「力を入れたときの肩の痛みは心臓の警告サインのことがある」を支持します。'));
const PMR = p('nhs-pmr', 'Symptoms of polymyalgia rheumatica', 'The main symptom is muscle stiffness in the morning that lasts longer than 45 minutes.',
  n('NHS 说明风湿性多肌痛累及肩、颈、髋，晨僵超过 45 分钟，50 岁以下极少见；“需要验血”在此句未写出。', 'NHS says PMR affects the shoulders, neck and hips with morning stiffness over 45 minutes and is very rare under 50; blood tests are not in this sentence.', 'NHS はリウマチ性多発筋痛症が肩・首・股関節に及び、朝のこわばりが45分以上続き、50歳未満ではまれとしています。血液検査はこの文にありません。'));
const PMR_AGE = d('nhs-pmr', 'Causes of polymyalgia rheumatica', 'very rare in people younger than 50');
const NERVE_NECK = p('aaos-cervical-radiculopathy', 'Description', 'occurs when a nerve in the neck is compressed or irritated where it branches away from the spinal cord',
  n('AAOS 说明颈部神经根受压可引起放射到肩、臂的疼痛和手指麻木刺痛，支持“伴手指麻木的手臂痛常来自颈部”。', 'AAOS explains a compressed neck nerve root can cause pain spreading into the shoulder and arm with tingling in the fingers, supporting "arm pain with finger numbness often comes from the neck".', 'AAOS は首の神経根の圧迫で肩や腕に広がる痛みと指のしびれが起こるとしており、「指のしびれを伴う腕の痛みは首から来ることが多い」を支持します。'));
const NERVE_FINGERS = d('aaos-cervical-radiculopathy', 'Symptoms', 'Tingling or the feeling of "pins and needles" in the fingers or hand');
const SCIATICA = p('nhs-sciatica', 'Page summary', 'Sciatica happens when the sciatic nerve, which runs from your lower back to your feet, is irritated or compressed.',
  n('NHS 说明坐骨神经痛来自从腰部延伸到足部的坐骨神经受压，支持“沿下肢放射的痛或麻木常来自腰部神经”。', 'NHS explains sciatica comes from irritation or compression of the sciatic nerve running from the lower back to the feet, supporting "shooting pain or numbness down the leg often comes from a nerve in the lower back".', 'NHS は坐骨神経痛が腰から足へ走る坐骨神経の圧迫で起こると説明しており、「脚に走る痛みやしびれは腰の神経から来ることが多い」を支持します。'));
const DVT = p('nhs-dvt', 'Symptoms of DVT (deep vein thrombosis)', 'throbbing pain in 1 leg (rarely both legs), usually in the calf or thigh',
  n('NHS 列出单侧腿痛、肿胀、发热等 DVT 症状，支持“单侧腿肿热先排除血栓”。', 'NHS lists one-sided leg pain, swelling and warmth as DVT symptoms, supporting "rule out a clot first if one leg is swollen and warm".', 'NHS は片脚の痛み・腫れ・熱感を DVT の症状に挙げており、「片脚が腫れて熱いときはまず血栓を除外」を支持します。'));

/** 与 REGIONS[*].notMuscle 对应（键为区域 id） */
export const REGION_EVIDENCE: Record<string, Citation[]> = {
  headFront: [
    d('nhs-migraine', 'Page summary', 'Migraine is a condition that causes symptoms such as a severe headache, feeling sick and sensitivity to light.'),
    d('nhs-sinusitis', 'Symptoms of sinusitis', 'pain, swelling and tenderness around your cheeks, eyes or forehead'),
    { support: 'direct', source: 'nice-cg150', locator: 'Recommendation 1.2.7 (Medication overuse headache)', anchor: 'cg150-1_2_7', quote: 'triptans, opioids, ergots or combination analgesic medications on 10 days per month or more' },
    BP_HEADACHE,
  ],
  neckFront: [
    p('nhs-swollen-glands', 'Page summary', 'Swollen glands are usually a sign the body is fighting an infection.',
      n('支持颈前侧痛可来自感染引起的淋巴结肿大。', 'Supports front-of-neck pain coming from glands swollen by infection.', '首の前の痛みが感染によるリンパ節の腫れから来ることがあるのを支持します。')),
    d('nhs-goitre', 'Page summary', 'A goitre is a lump or swelling at the front of the neck caused by a swollen thyroid.'),
    p('nhs-lumps', 'See a GP if', 'you have a swelling on the side of your neck, armpit or groin that does not go down within 2 weeks',
      n('注意差异：NHS 建议颈部肿块 2 周不消就看全科医生，比本条的“3 周”更早。', 'Note the difference: NHS advises seeing a GP if a neck swelling has not gone down within 2 weeks — earlier than the 3 weeks given here.', '相違点：NHS は首の腫れが2週間で引かなければ受診するよう勧めており、この項目の「3週間」より早い目安です。')),
  ],
  chest: [
    p('nhs-chest', 'Chest pain symptoms and possible causes', 'In most cases, chest pain is not caused by a heart problem.',
      n('NHS 列出胃食管反流、胸部扭伤、焦虑、胸部感染、带状疱疹等原因，并强调先就医；本条“常由心、肺、反流、肋软骨炎或带状疱疹引起”与之大体一致。', 'NHS lists reflux, chest strain, anxiety, chest infection and shingles among causes and advises getting checked; this item’s list broadly matches.', 'NHS は逆流、胸の筋の傷み、不安、胸の感染、帯状疱疹などを原因に挙げ、受診を勧めています。この項目の列挙とおおむね一致します。')),
    d('nhs-costochondritis', 'Page summary', 'Costochondritis is inflammation where your ribs join the bone in the middle of your chest (breastbone).'),
    d('nhs-shingles', 'Symptoms of shingles', 'a tingling or painful feeling in an area of skin'),
  ],
  shoulderFront: [
    p('nhs-frozen-shoulder', 'Page summary', 'Frozen shoulder means your shoulder is painful and stiff for months, sometimes years.',
      n('NHS 描述冻结肩为长期疼痛僵硬，并列出糖尿病为风险因素；“40–60 岁多见”“尤其外旋受限”未在此页逐字写出。', 'NHS describes frozen shoulder as long-lasting pain and stiffness and lists diabetes as a risk factor; "common at 40–60" and "especially turning the arm outwards" are not stated word for word.', 'NHS は五十肩を長く続く痛みとこわばりと説明し、糖尿病を危険因子に挙げています。「40〜60歳に多い」「特に外旋」は逐語的には書かれていません。')),
    d('nhs-frozen-shoulder', 'Causes of frozen shoulder', 'you have diabetes'),
    PMR, PMR_AGE, ANGINA,
  ],
  upperArmFront: [NERVE_NECK, NERVE_FINGERS],
  forearmFront: [
    p('nhs-cts', 'Symptoms of carpal tunnel syndrome (CTS)', 'numb hands',
      n('支持腕部神经受压引起手麻；肘部或颈部神经受压见下一条。', 'Supports numbness from a trapped nerve at the wrist; for the elbow or neck see the next entry.', '手首での神経の圧迫による手のしびれを支持します。ひじや首については次の出典を参照。')),
    NERVE_NECK,
  ],
  hand: [
    d('nhs-cts', 'Symptoms of carpal tunnel syndrome (CTS)', 'They\'re usually worse at night.'),
    d('nhs-cts', 'Wear a wrist splint', 'You wear it at night while you sleep.'),
    d('aaos-dequervain', 'Description', 'This condition can cause pain and tenderness along the thumb side of the wrist.'),
    d('nhs-arthritis', 'Page summary', 'Arthritis is a condition that causes pain, swelling and stiffness in one or more joints.'),
    d('nhs-trigger-finger', 'Symptoms of trigger finger', 'The main symptom of trigger finger is your finger or thumb getting stuck in a bent position'),
  ],
  abdomen: [
    p('nhs-stomach', 'Other causes of stomach ache', 'Do not self-diagnose.',
      n('NHS 列出消化、泌尿、妇科、阑尾、胆囊等多种内脏原因并提醒不要自我诊断；“只在明确由运动、咳嗽或受伤引起时才考虑腹肌”是本项目的规则。', 'NHS lists digestive, urinary, gynaecological, appendix and gallbladder causes and warns against self-diagnosis; "only consider the abdominal muscles when it clearly followed exercise, coughing or injury" is this project’s rule.', 'NHS は消化器・泌尿器・婦人科・虫垂・胆のうなど多くの内臓の原因を挙げ、自己診断しないよう注意しています。「運動・せき・けがの後と明らかなときだけ腹筋を考える」は本プロジェクトの規則です。')),
  ],
  flank: [
    d('nhs-kidney-stones', 'Symptoms of kidney stones', 'usually starts in the side of your tummy (abdomen) or lower back'),
    d('nhs-kidney-infection', 'Symptoms of a kidney infection', 'pain in your lower back or side'),
    d('nhs-shingles', 'Symptoms of shingles', 'a tingling or painful feeling in an area of skin'),
  ],
  groin: [
    d('nhs-hip', 'Common causes of hip pain', 'Over 45 years of age, pain worse when walking and stiffness after moving'),
    d('nhs-hernia', 'Page summary', 'Most hernias develop in the tummy (abdomen) or groin'),
    p('aaos-fai', 'Symptoms', 'Pain often occurs in the groin area, although it may occur toward the outside of the hip.',
      n('AAOS 描述髋关节撞击症的腹股沟痛；“关节深处卡顿、弹响”未在此句写出。', 'AAOS describes groin pain in hip impingement; a catching or clicking feeling is not in this sentence.', 'AAOS は股関節インピンジメントの鼠径部痛を記述しています。引っかかりやクリック感はこの文にありません。')),
  ],
  thighFront: [
    SCIATICA,
    { support: 'none', note: n('“大腿外侧一块皮肤烧灼或麻木多为股外侧皮神经受压（感觉异常性股痛）”未找到可直接打开的网页原文。', '"A burning or numb patch on the outer thigh is usually a compressed skin nerve (meralgia paresthetica)" — no openly reachable web source was found.', '「太もも外側の焼けるような感じやしびれは外側大腿皮神経の圧迫（感覚異常性大腿痛）」は公開ウェブの出典が見つかりませんでした。') },
  ],
  thighOuter: [
    { support: 'none', note: n('感觉异常性股痛（大腿外侧皮神经受压，与紧腰带、体重增加有关）未找到可直接打开的网页原文。', 'Meralgia paresthetica (compressed outer-thigh skin nerve, linked to tight belts or weight gain): no openly reachable web source was found.', '感覚異常性大腿痛（外側大腿皮神経の圧迫、きついベルトや体重増加と関連）は公開ウェブの出典が見つかりませんでした。') },
  ],
  kneeFront: [
    { support: 'direct', source: 'nice-ng226', locator: 'Recommendation 1.1.1', anchor: 'ng226-1_1_1', quote: 'morning stiffness that lasts no longer than 30 minutes' },
    { support: 'direct', source: 'nice-ng226', locator: 'Recommendation 1.2.2', anchor: 'ng226-1_2_2', quote: 'the core treatments for the condition are therapeutic exercise and weight management' },
    p('aaos-patellar', 'Description', 'Although it is more common in runners, it is often referred to as "jumper',
      n('AAOS 说明髌腱炎多见于需要跑跳的运动（俗称“跳跃膝”）；“髌骨下方疼痛”未在此句写出。', 'AAOS says patellar tendinitis is common in running and jumping activities ("jumper’s knee"); pain just below the kneecap is not in this sentence.', 'AAOS は膝蓋腱炎が走る・跳ぶ活動に多い（「ジャンパー膝」）としています。膝のお皿のすぐ下の痛みはこの文にありません。')),
    d('aaos-meniscus', 'Symptoms', 'Catching or locking of your knee'),
  ],
  shin: [
    d('nhs-shin', 'Symptoms of shin splints', 'pain and tenderness along the front of your lower leg (shin)'),
    d('aaos-shin', 'Doctor Examination – Stress Fracture', 'If your shin splints are not responsive to treatment, your doctor may want to make sure you do not have a stress fracture.'),
    SCIATICA,
  ],
  footFront: [
    d('aaos-ankle', 'Description', 'An ankle sprain occurs when the strong ligaments that support the ankle stretch beyond their limits and tear.'),
    d('nhs-gout', 'Symptoms of gout', 'sudden severe pain in a joint – usually your big toe'),
    d('nhs-mortons', 'Symptoms of Morton’s neuroma', 'Some people may also have tingling or numbness in their foot.'),
    d('aaos-stress-foot', 'Description', 'Stress fractures in the foot and ankle occur most commonly in the metatarsal bones.'),
  ],
  headBack: [
    { support: 'none', note: n('颈源性头痛、枕神经痛（电击样刺痛）未找到可直接打开的网页原文。', 'Cervicogenic headache and occipital neuralgia (electric, stabbing pain): no openly reachable web source was found.', '頸原性頭痛、後頭神経痛（電気が走るような刺す痛み）は公開ウェブの出典が見つかりませんでした。') },
    BP_HEADACHE,
  ],
  neckBack: [
    p('nhs-neck', 'What can cause neck pain', 'a pinched nerve',
      n('NHS 把神经受压列为颈痛常见原因；“颈椎关节和椎间盘”见 AAOS 神经根病页。', 'NHS lists a pinched nerve as a common cause of neck pain; for the joints and discs see the AAOS radiculopathy page.', 'NHS は神経の圧迫を首の痛みの一般的な原因に挙げています。関節と椎間板は AAOS の神経根症のページを参照。')),
    NERVE_NECK, NERVE_FINGERS,
  ],
  shoulderBack: [NERVE_NECK, d('nhs-frozen-shoulder', 'Page summary', 'Frozen shoulder means your shoulder is painful and stiff for months, sometimes years.'), PMR, ANGINA],
  shoulderBlade: [
    p('nhs-cervical-spondylosis', 'Urgent advice', 'pain between your shoulder blades',
      n('NHS 在颈椎病页面列出肩胛之间的疼痛，支持“常由颈部牵涉而来”。', 'NHS lists pain between the shoulder blades on its cervical spondylosis page, supporting "often referred from the neck".', 'NHS は頸椎症のページで肩甲骨の間の痛みを挙げており、「首からの関連痛が多い」を支持します。')),
    ANGINA,
    p('nhs-gallstones', 'Symptoms of gallstones', 'be in the middle of your tummy, or just under your ribs on the right side',
      n('NHS 说明胆结石疼痛位于上腹中部或右肋下，可扩散到背部；“右侧肩胛区”是本项目的概括。', 'NHS says gallstone pain is in the middle of the tummy or under the right ribs and can spread to the back; "right shoulder blade area" is this project’s summary.', 'NHS は胆石の痛みがみぞおちや右の肋骨の下にあり、背中へ広がることがあるとしています。「右の肩甲骨のあたり」は本プロジェクトの要約です。')),
    d('nhs-shingles', 'Symptoms of shingles', 'a tingling or painful feeling in an area of skin'),
    p('nhs-osteoporosis', 'Symptoms of osteoporosis', 'Sometimes a cough or sneeze can cause a broken rib or the partial collapse of one of the bones of the spine.',
      n('支持轻微外力导致脊椎压缩骨折；“65 岁以上、长期激素、绝经后”的人群是本项目整合的风险因素。', 'Supports a minor force causing a spinal compression fracture; the groups (over 65, long-term steroids, after menopause) are risk factors combined by this project.', '小さな力で背骨の圧迫骨折が起こることを支持します。「65歳以上・長期ステロイド・閉経後」は本プロジェクトがまとめた危険因子です。')),
  ],
  upperArmBack: [NERVE_NECK, NERVE_FINGERS],
  forearmBack: [
    d('nhs-bursitis', 'Page summary', 'Bursitis can affect any joint, but it\'s most common in the shoulders, hips, elbows or knees.'),
    p('nhs-bursitis', 'Urgent advice', 'you have a high temperature, or you feel hot, cold or shivery',
      n('NHS 把滑囊炎伴发热列为需尽快就医（可能感染）；“红、热、很痛”的描述是本项目的概括。', 'NHS lists bursitis with a high temperature as needing urgent advice (possible infection); "red, hot and very painful" is this project’s summary.', 'NHS は発熱を伴う滑液包炎を至急の相談が必要（感染の可能性）としています。「赤く熱く強く痛む」は本プロジェクトの要約です。')),
  ],
  lowerBack: [
    p('nhs-back', 'Causes of back pain', 'It\'s not always obvious what causes it, and it often gets better on its own.',
      n('支持“多数腰痛找不到具体组织来源，也通常不需要找到”。', 'Supports "the exact tissue usually cannot, and need not, be identified".', '「原因組織は特定できないことが多く、特定する必要もない」を支持します。')),
    SCIATICA,
    p('nhs-as', 'Causes of ankylosing spondylitis', 'AS and non-radiographic axial spondyloarthritis tend to first develop in teenagers and young adults.',
      n('NHS 说明强直性脊柱炎多在青少年和青年起病；“45 岁前起病、晨僵超过 30 分钟、活动后改善”的具体标准未在此句写出。', 'NHS says AS tends to start in teenagers and young adults; the specific criteria (starting before 45, morning stiffness over 30 minutes, better with exercise) are not in this sentence.', 'NHS は強直性脊椎炎が10代〜若年成人で始まりやすいとしています。「45歳前の発症、30分以上の朝のこわばり、運動で改善」という具体的な基準はこの文にありません。')),
  ],
  buttock: [
    SCIATICA,
    d('nhs-tailbone', 'Page summary', 'Tailbone pain is pain in the bone at the base of the spine (coccyx), near the top of your bottom.'),
    { support: 'none', note: n('骶髂关节引起的臀部痛未找到可直接打开的网页原文。', 'Buttock pain from the sacroiliac joint: no openly reachable web source was found.', '仙腸関節による殿部痛は公開ウェブの出典が見つかりませんでした。') },
  ],
  innerThighBack: [SCIATICA, DVT],
  thighBack: [SCIATICA],
  kneeBack: [
    d('nhs-bakers', 'Page summary', 'A Baker\'s cyst (popliteal cyst) is a fluid-filled lump at the back of the knee.'),
    d('nhs-bakers', 'Urgent advice', 'These could be symptoms of a burst cyst (rupture) or blood clot in the leg called DVT (deep vein thrombosis)'),
  ],
  calf: [
    DVT,
    d('nhs-pad', 'Symptoms of peripheral arterial disease', 'painful ache in their legs when they walk'),
    d('nhs-pad', 'Causes of peripheral arterial disease', 'smoking – the most significant risk factor'),
    SCIATICA,
  ],
  achilles: [
    p('aaos-achilles-tendinitis', 'Description', 'Achilles tendinitis pain can occur within the tendon itself or at the point where it attaches to the heel bone',
      n('支持“跟腱痛主要是肌腱本身的问题”。', 'Supports "Achilles pain is mainly a tendon problem".', '「アキレス腱の痛みは主に腱そのものの問題」を支持します。')),
    d('mhra-fq', 'Advice for healthcare professionals to provide to patients', 'stop taking your fluoroquinolone antibiotic and contact your doctor immediately'),
    p('mhra-fq', 'Advice for healthcare professionals to provide to patients', 'rest the painful area until you can see your doctor',
      n('原文为“让疼痛部位休息直到见到医生”；“避免运动”“不要自行停用其他抗生素”是本项目的说法。', 'The source says to rest the painful area until seen; "avoid exercise" and "do not stop other antibiotics on your own" are this project’s wording.', '原文は「受診まで痛む部位を休ませる」です。「運動を避ける」「他の抗菌薬を自己判断でやめない」は本プロジェクトの表現です。')),
  ],
  heel: [
    p('nhs-heel', 'Possible causes of heel pain', 'Heel fracture or ruptured Achilles tendon',
      n('NHS 列出跟骨骨折、足底筋膜炎、跟腱炎、滑囊炎等足跟痛原因；“足跟脂肪垫问题”“足底神经卡压（烧灼或麻木）”未在此页写出。', 'NHS lists heel fracture, plantar fasciitis, Achilles tendonitis and bursitis among causes of heel pain; heel fat-pad problems and a trapped nerve (burning or numbness) are not on this page.', 'NHS はかかとの痛みの原因に踵骨骨折、足底腱膜炎、アキレス腱炎、滑液包炎を挙げています。脂肪褥の問題や神経の圧迫（焼ける感じ・しびれ）はこのページにありません。')),
    d('aaos-plantar', 'Cause', 'Tight calf muscles'),
  ],
};
