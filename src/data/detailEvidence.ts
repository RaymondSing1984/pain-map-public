// 精细地图逐条出处（2026-10-22，膝部、腰部、颈部）。键见 src/detail/logic.ts 的 detailCitationKeys()。
// 只用公开网页；摘录均从原页面逐字复制，由 npm run verify:evidence 联网核对。
// NICE 页面对脚本返回 403；NG226 的 3 条摘录于 2026-10-22 用浏览器核对（audits/detail-map-2026-10-22/browser-verification.json）。
import type { Citation, L } from './types';

const d = (source: string, locator: string, quote: string): Citation => ({ support: 'direct', source, locator, quote });
const p = (source: string, locator: string, quote: string, note: L, anchor?: string): Citation =>
  ({ support: 'partial', source, locator, quote, note, ...(anchor ? { anchor } : {}) });

/** 子区域位置说明借用了描述某一情况部位的句子 */
const HINT_NOTE: L = {
  zh: '来源描述的是某一情况的部位；本项目借用它说明这个子区域在哪里，来源未验证本项目的分区。',
  en: "The source describes where a condition is felt; this project uses it to explain where the zone is. The source does not validate this project's zones.",
  ja: '出典はある状態が起こる場所を説明しています。本プロジェクトはそれをこの区域の位置の説明に使っており、出典が本プロジェクトの区分を検証したものではありません。',
};
/** 把某一情况的表现用作另一情况的“需要警惕”项 */
const CONTRAST_NOTE: L = {
  zh: '来源把这一表现列为另一种情况的特征；把它放在这里作为“不支持 / 需要警惕”是本项目的整理，不能据此判断病因。',
  en: 'The source lists this as a feature of a different condition. Placing it here as a feature against or a warning is this project’s arrangement and cannot identify the cause.',
  ja: '出典はこれを別の状態の特徴として挙げています。ここで「当てはまらない特徴・注意点」として置いたのは本プロジェクトの整理で、原因の判断には使えません。',
};
const NHS111_NOTE: L = {
  zh: 'NHS 建议出现这些情况时立即联系 NHS 111（英国的医疗咨询热线）；本项目统一列为就医提示。',
  en: 'NHS advises getting help from NHS 111 (the UK medical advice line) now for these; this project lists them as reasons to see a doctor.',
  ja: 'NHS はこれらの場合すぐに NHS 111（英国の医療相談窓口）に連絡するよう勧めています。本プロジェクトでは受診の目安としてまとめています。',
};
const BACK_URGENT_NOTE: L = {
  zh: 'NHS 建议出现这些情况时尽快预约全科医生或联系 NHS 111；本项目写作“尽快就医”。',
  en: 'NHS advises asking for an urgent GP appointment or getting help from NHS 111 for these; this project says "get urgent advice".',
  ja: 'NHS はこれらの場合、かかりつけ医の緊急予約か NHS 111 への連絡を勧めています。本プロジェクトでは「早めに受診」と表記しています。',
};
/** 来源说明“很多人有退变而无症状”，“影像需与症状对照”是本项目据此给出的提示 */
const IMAGING_MATCH_NOTE: L = {
  zh: '来源说明很多中老年人有椎间盘磨损和神经受压却没有疼痛；“影像需要与症状对照”是本项目据此给出的提示。',
  en: 'The source says many middle-aged and older people have worn discs and pinched nerves without pain; "imaging needs to be matched to symptoms" is this project’s conclusion from that.',
  ja: '出典は、中高年の多くが椎間板のすり減りや神経の圧迫があっても痛みがないと述べています。「画像は症状と照らし合わせる必要がある」は本プロジェクトがそこから導いた注意点です。',
};
/** Brinjikji 2015 系统综述（只用 PubMed 摘要）：按年龄的模型估计，汇总的是各部位脊柱 CT / MRI 研究 */
const BRINJIKJI_NOTE: L = {
  zh: '数字来自系统综述摘要，是按年龄的模型估计，汇总了无症状人群的脊柱 CT / MRI 研究，并非只针对腰椎；不同研究对“膨出 / 突出”的定义可能不同。',
  en: 'Figures come from the abstract of a systematic review: age-based model estimates pooling CT/MRI studies of the spine in people without symptoms, not only the lower back. Studies may define "bulge" and "protrusion" differently.',
  ja: '数値はシステマティックレビューの要旨によるもので、症状のない人の背骨の CT・MRI 研究をまとめた年齢別のモデル推定です。腰椎だけを対象にしたものではなく、「膨隆・突出」の定義は研究によって異なることがあります。',
};
const NG226_NOTE: L = {
  zh: 'NICE NG226 第 1.1.1 条把“45 岁及以上”、与活动相关的关节痛、没有晨僵或晨僵不超过 30 分钟一起，作为不需要影像即可临床诊断骨关节炎的条件；单独一项不能说明问题。',
  en: 'NICE NG226 recommendation 1.1.1 uses age 45 or over together with activity-related joint pain and no or brief (up to 30 minutes) morning stiffness to diagnose osteoarthritis clinically without imaging; no single item is enough on its own.',
  ja: 'NICE NG226 推奨 1.1.1 は、45 歳以上・活動に関係する関節痛・朝のこわばりがないか 30 分以内、をあわせて画像なしで変形性関節症を臨床診断する条件としています。どれか 1 つだけでは判断できません。',
};

export const DETAIL_EVIDENCE: Record<string, Citation[]> = {
  // ---------- 膝部通用就医提示 ----------
  'map/knee/seeDoctor/0': [p('nhs-knee', 'Urgent advice', 'your knee locks, gives way or painfully clicks – painless clicking is normal', NHS111_NOTE)],
  'map/knee/seeDoctor/1': [p('nhs-knee', 'Urgent advice', 'you cannot move your knee or put any weight on it', NHS111_NOTE)],
  'map/knee/seeDoctor/2': [p('nhs-knee', 'Urgent advice', 'your knee is badly swollen or has changed shape', NHS111_NOTE)],
  'map/knee/seeDoctor/3': [d('nhs-knee', 'Non-urgent advice: See a GP', 'knee pain does not improve within a few weeks')],
  'map/knee/seeDoctor/4': [
    p('nhs-knee', 'Common causes of knee pain', 'Swelling, warmth, bruising, more likely while taking anticoagulants', {
      zh: '来源常见原因表列出：肿胀、发热、淤青，服用抗凝药时更可能发生，对应关节内出血；NHS 列为需就医评估的情况。',
      en: 'The source common causes table lists swelling, warmth and bruising as more likely while taking anticoagulants, corresponding to bleeding in the joint.',
      ja: '出典の一般的な原因の表では、腫れ・熱感・あざは抗凝固薬服用中により起こりやすいとされ、関節内出血に対応しています。',
    }),
  ],
  'map/knee/notHere/0': [
    p('aaos-hip-oa', 'Symptoms', 'Pain in your groin (most common) or thigh that radiates (spreads out) to your buttocks or your knee', {
      zh: '来源说明髋骨关节炎的疼痛可放射到膝部；“请医生一并检查髋部”是本项目据此给出的提示。',
      en: 'The source says hip osteoarthritis pain can spread to the knee; "ask the doctor to check the hip too" is this project’s advice based on that.',
      ja: '出典は変形性股関節症の痛みが膝に広がることがあると述べています。「股関節も診てもらう」は本プロジェクトがそこから導いた助言です。',
    }),
    d('aaos-hip-oa', 'Symptoms', 'Stiffness in the hip joint that makes it difficult to walk or bend'),
  ],

  // ---------- 子区域位置说明 ----------
  'zone/kneeAntPatella/hint': [p('aaos-pfp', 'Overview', 'pain in the front of the knee and around the patella, or kneecap', HINT_NOTE)],
  'zone/kneeSuprapatellar/hint': [d('aaos-quad', 'Anatomy', 'The four quadriceps muscles meet just above the patella (kneecap) to form the quadriceps tendon.')],
  'zone/kneeInfrapatellar/hint': [d('aaos-patellar', 'Anatomy', 'The patellar tendon attaches the bottom of the patella (kneecap) to the top of the tibia (shinbone).')],
  'zone/kneeMedialLine/hint': [p('aaos-meniscus', 'Physical Examination', 'They will check for tenderness along the joint line where the meniscus sits.', HINT_NOTE)],
  'zone/kneeMedialBelow/hint': [p('aaos-pes-anserine', 'Overview', 'Pain and tenderness on the inner/medial side of your knee, about 2 to 3 inches below the joint, are common symptoms of pes anserine bursitis.', HINT_NOTE)],
  'zone/kneeLateralLine/hint': [p('aaos-meniscus', 'Physical Examination', 'They will check for tenderness along the joint line where the meniscus sits.', HINT_NOTE)],
  'zone/kneeLateralUpper/hint': [p('aaos-itb', 'Description', 'helps the IT band glide over the bony prominence (bump) at the outside of the knee', {
    zh: '来源说明髂胫束滑过膝外侧的骨性突起；“在关节缝上方”是本项目按解剖位置补充的说明，来源未写明。',
    en: 'The source says the IT band glides over the bony bump on the outside of the knee; "above the joint line" is this project’s anatomical addition and is not stated in the source.',
    ja: '出典は腸脛靱帯が膝の外側の骨の出っ張りの上を滑ると説明しています。「関節の境目の上」は本プロジェクトによる解剖学的な補足で、出典には書かれていません。',
  })],
  'zone/kneePopliteal/hint': [p('nhs-bakers', 'Page summary', "A Baker's cyst (popliteal cyst) is a fluid-filled lump at the back of the knee.", HINT_NOTE)],

  // ---------- 子区域就医提示 ----------
  'zone/kneeInfrapatellar/seeDoctor/0': [
    d('aaos-patellar', 'Complete tears', 'Without this attachment, you cannot straighten your knee.'),
    p('aaos-patellar', 'Surgical Treatment', 'People who require surgery do better if the repair is performed soon after the injury.', {
      zh: '来源说明尽早修复效果更好；“当天就医”的时限沿用本项目 kneeInjury 危险信号。',
      en: 'The source says early repair gives better results; the "same day" time frame follows this project’s kneeInjury warning sign.',
      ja: '出典は早期の修復のほうが結果が良いと述べています。「当日中」という目安は本プロジェクトの危険なサイン kneeInjury に合わせています。',
    }),
  ],
  'zone/kneeSuprapatellar/seeDoctor/0': [
    d('aaos-quad', 'Description', 'Without this attachment, the knee cannot straighten when the quadriceps muscles contract.'),
    p('aaos-quad', 'Surgical Treatment', 'People who require surgery do better if the repair is performed soon after the injury.', {
      zh: '来源说明尽早修复效果更好；“当天就医”的时限沿用本项目 kneeInjury 危险信号。',
      en: 'The source says early repair gives better results; the "same day" time frame follows this project’s kneeInjury warning sign.',
      ja: '出典は早期の修復のほうが結果が良いと述べています。「当日中」という目安は本プロジェクトの危険なサイン kneeInjury に合わせています。',
    }),
  ],
  'zone/kneePopliteal/seeDoctor/0': [
    d('nhs-bakers', 'Urgent advice', 'pain or swelling in your leg that suddenly gets worse'),
    d('nhs-bakers', 'Urgent advice', 'swelling, bruising and warm skin on your leg'),
    d('nhs-bakers', 'Urgent advice', 'red or darkened skin on your leg'),
    d('nhs-bakers', 'Urgent advice', 'These could be symptoms of a burst cyst (rupture) or blood clot in the leg called DVT (deep vein thrombosis).'),
    d('nhs-bakers', 'Immediate action required', 'These could be symptoms of a blood clot that has travelled to your lungs (pulmonary embolism).'),
  ],

  // ---------- 髌股疼痛综合征 ----------
  'consideration/pfps/name': [
    d('aaos-pfp', 'Overview', 'Patellofemoral pain syndrome (PFPS) is a broad term used to describe pain in the front of the knee and around the patella, or kneecap.'),
    d('nhs-running-injuries', '1. Knee pain', 'you may develop pain at the front of the knee, around the knee, or behind the kneecap'),
  ],
  'consideration/pfps/supporting/0': [
    d('aaos-pfp', 'Symptoms', 'The most common symptom of PFPS is a dull, aching pain in the front of the knee.'),
    d('aaos-pfp', 'Symptoms', 'which usually begins gradually and is frequently activity-related'),
  ],
  'consideration/pfps/supporting/1': [d('aaos-pfp', 'Symptoms', 'Pain during exercise and activities that repeatedly bend the knee, such as climbing stairs, running, jumping, or squatting')],
  'consideration/pfps/supporting/2': [d('aaos-pfp', 'Symptoms', 'Pain on the front of the knee after sitting for a long period of time with your knees bent')],
  'consideration/pfps/against/0': [
    p('nhs-knee', 'Knee pain after an injury', 'Unstable, gives way when you try to stand, unable to straighten, may hear a popping sound during injury', CONTRAST_NOTE),
    p('nhs-knee', 'Knee pain after an injury', 'Torn ligament, tendon or meniscus, cartilage damage', CONTRAST_NOTE),
  ],
  'consideration/pfps/test/0': [
    d('aaos-pfp', 'Health History and Physical Examination', 'To determine the exact location of the pain, the doctor may gently press and pull on the front of your knees and kneecaps.'),
    d('aaos-pfp', 'Health History and Physical Examination', 'The doctor may also ask you to squat, jump, or lunge during the exam in order to test your knee and core body strength.'),
  ],

  // ---------- 髌腱炎 ----------
  'consideration/patellarTendinitis/name': [
    d('aaos-patellar', 'Risk Factors', 'Inflammation of the patellar tendon, called patellar tendinitis, weakens the tendon.'),
    d('aaos-patellar', 'Risk Factors', 'Patellar tendinitis is most common in people who participate in activities that require running or jumping.'),
  ],
  'consideration/patellarTendinitis/supporting/0': [d('nhs-knee', 'Knee pain after an injury', 'Pain between your kneecap and shin, often caused by repetitive running or jumping')],
  'consideration/patellarTendinitis/against/0': [
    p('aaos-patellar', 'Symptoms', 'When a patellar tendon tears, you often experience a tearing or popping sensation.', CONTRAST_NOTE),
    p('aaos-patellar', 'Symptoms', 'Pain and swelling typically follow, and you may not be able to straighten your knee.', CONTRAST_NOTE),
  ],

  // ---------- Osgood-Schlatter 病 ----------
  'consideration/osgood/name': [p('nhs-knee', 'Knee pain with no obvious injury', "Osgood Schlatter's disease", {
    zh: '来源只给出英文病名和表现；中文名称“胫骨结节骨软骨炎”为通用译名，来源未写。',
    en: 'The source gives the English name and features only; the Chinese and Japanese names are standard translations not in the source.',
    ja: '出典は英語の病名と特徴のみを示しています。中国語・日本語の名称は一般的な訳語で、出典にはありません。',
  })],
  'consideration/osgood/supporting/0': [d('nhs-knee', 'Knee pain with no obvious injury', 'Teenagers and young adults with pain and swelling below kneecap')],

  // ---------- 髌腱撕裂 ----------
  'consideration/patellarTendonTear/name': [d('aaos-patellar', 'Types of Tears', 'Patellar tendon tears can be either partial or complete.')],
  'consideration/patellarTendonTear/supporting/0': [
    d('aaos-patellar', 'Symptoms', 'When a patellar tendon tears, you often experience a tearing or popping sensation.'),
    d('aaos-patellar', 'Symptoms', 'Pain and swelling typically follow, and you may not be able to straighten your knee.'),
  ],
  'consideration/patellarTendonTear/supporting/1': [
    d('aaos-patellar', 'Cause', 'Direct impact to the front of the knee from a fall or other blow is a common cause of tears.'),
    d('aaos-patellar', 'Cause', 'The patellar tendon may tear when the knee is bent and the foot planted, like when landing from a jump or when jumping up.'),
  ],
  'consideration/patellarTendonTear/test/0': [d('aaos-patellar', 'Medical History and Physical Examination', 'Doctors use the knee extension test to help diagnose a patellar tendon tear.')],
  'consideration/patellarTendonTear/imaging': [
    d('aaos-patellar', 'Imaging Tests', 'The kneecap moves out of place when the patellar tendon tears.'),
    d('aaos-patellar', 'Imaging Tests', 'This is often very obvious on a side view X-ray of the knee.'),
    d('aaos-patellar', 'Imaging Tests', 'Complete tears can often be identified with these X-rays alone.'),
    d('aaos-patellar', 'Imaging Tests', 'The MRI can show the amount of tendon torn and the location of the tear.'),
  ],

  // ---------- 股四头肌腱撕裂 / 肌腱炎（2026-10-22 补：AAOS 页面恢复可访问） ----------
  'consideration/quadTendonTear/name': [d('aaos-quad', 'Description', 'Quadriceps tendon tears can be either partial or complete.')],
  'consideration/quadTendonTear/supporting/0': [
    d('aaos-quad', 'Symptoms', 'When a quadriceps tendon tears, there is often a tearing or popping sensation.'),
    d('aaos-quad', 'Symptoms', 'Pain and swelling typically follow, and you may not be able to straighten your knee.'),
  ],
  'consideration/quadTendonTear/supporting/1': [
    d('aaos-quad', 'Cause – Injury', 'A quadriceps tear often occurs when there is a heavy load on the leg with the foot planted and the knee partially bent.'),
    d('aaos-quad', 'Cause – Injury', 'Tears can also be caused by falls, direct force to the front of the knee, and lacerations (cuts).'),
  ],
  'consideration/quadTendonTear/supporting/2': [
    d('aaos-quad', 'Symptoms', 'An indentation at the top of your kneecap where the tendon tore'),
    d('aaos-quad', 'Symptoms', 'Your kneecap may sag or droop because the tendon is torn'),
  ],
  'consideration/quadTendonTear/supporting/3': [d('aaos-quad', 'Symptoms', 'Difficulty walking due to the knee buckling or giving way')],
  'consideration/quadTendonTear/supporting/4': [d('aaos-quad', 'Overview', 'They most often occur among middle-aged people who play running or jumping sports.')],
  'consideration/quadTendonTear/supporting/5': [
    d('aaos-quad', 'Cause – Tendon Weakness', 'Inflammation of the quadriceps tendon, called quadriceps tendinitis, weakens the tendon.'),
    d('aaos-quad', 'Cause – Tendon Weakness', 'Using corticosteroids has been linked to increased muscle and tendon weakness.'),
    d('aaos-quad', 'Cause – Tendon Weakness', 'This special type of antibiotic has been associated with quadriceps tendon tears.'),
    p('aaos-quad', 'Cause – Tendon Weakness', 'Chronic diseases that may weaken the tendon include:', {
      zh: '来源列出的慢性病还包括白血病、系统性红斑狼疮、甲状旁腺功能亢进、感染、代谢病等；本项目只举了其中几种。',
      en: 'The source lists more chronic diseases, including leukaemia, lupus, hyperparathyroidism, infection and metabolic disease; this project names only a few.',
      ja: '出典にはほかに白血病・全身性エリテマトーデス・副甲状腺機能亢進症・感染症・代謝性疾患なども挙げられています。本プロジェクトはその一部だけを挙げています。',
    }),
  ],
  'consideration/quadTendonTear/against/0': [
    p('aaos-quad', 'Anatomy', 'The patella is attached to the tibia (shinbone) by the patellar tendon.', CONTRAST_NOTE),
  ],
  'consideration/quadTendonTear/test/0': [d('aaos-quad', 'Medical History and Physical Examination', 'Doctors use the knee extension test to help diagnose a quadriceps tendon tear.')],
  'consideration/quadTendonTear/imaging': [
    d('aaos-quad', 'Imaging Tests', 'The kneecap moves out of place and sits lower than usual when the quadriceps tendon tears.'),
    d('aaos-quad', 'Imaging Tests', 'This is often very obvious on a side view X-ray of the knee.'),
    d('aaos-quad', 'Imaging Tests', 'Complete tears can often be identified with these X-rays alone.'),
    d('aaos-quad', 'Imaging Tests', 'An MRI is not typically necessary after this injury, as the physical examination is usually telling.'),
    d('aaos-quad', 'Imaging Tests', 'An MRI can show the amount of tendon torn and the location of the tear'),
    d('aaos-quad', 'Imaging Tests', 'Sometimes, an MRI is required to rule out a different injury that has similar symptoms or to distinguish a partial tear from a complete tear.'),
  ],
  'consideration/quadTendinitis/name': [
    d('aaos-quad', 'Cause – Tendon Weakness', 'Inflammation of the quadriceps tendon, called quadriceps tendinitis, weakens the tendon.'),
    d('aaos-quad', 'Cause – Tendon Weakness', 'It may also cause small tears.'),
  ],
  'consideration/quadTendinitis/supporting/0': [d('aaos-quad', 'Cause – Tendon Weakness', 'Quadriceps tendinitis is most common in people who run and participate in sports that involve jumping.')],
  'consideration/quadTendinitis/against/0': [
    p('aaos-quad', 'Symptoms', 'When a quadriceps tendon tears, there is often a tearing or popping sensation.', CONTRAST_NOTE),
    p('aaos-quad', 'Symptoms', 'Pain and swelling typically follow, and you may not be able to straighten your knee.', CONTRAST_NOTE),
  ],

  // ---------- 前交叉韧带损伤 ----------
  'consideration/aclTear/name': [d('aaos-acl', 'Anatomy – Ligaments', 'The ACL runs diagonally in the middle of the knee. It prevents the tibia from sliding out in front of the femur and provides rotational stability to the knee.')],
  'consideration/aclTear/supporting/0': [
    d('aaos-acl', 'Causes of ACL Tears', 'Changing direction rapidly'),
    d('aaos-acl', 'Causes of ACL Tears', 'Stopping suddenly'),
    d('aaos-acl', 'Causes of ACL Tears', 'Landing from a jump incorrectly'),
    d('aaos-acl', 'Causes of ACL Tears', 'Direct contact or collision, such as a football tackle'),
    d('aaos-acl', 'Overview', 'Interestingly, most ACL injuries happen without direct impact to the knee.'),
  ],
  'consideration/aclTear/supporting/1': [d('aaos-acl', 'Symptoms of an ACL Tear', 'When you injure your anterior cruciate ligament, you might hear a popping noise, and you may feel your knee give out from under you.')],
  'consideration/aclTear/supporting/2': [d('aaos-acl', 'Symptoms of an ACL Tear', 'Within 24 hours, your knee will swell.')],
  'consideration/aclTear/supporting/3': [d('aaos-acl', 'Symptoms of an ACL Tear', 'returning to normal activities often worsens the feeling of instability')],
  'consideration/aclTear/against/0': [d('aaos-acl', 'Description', 'Injuries to the ACL often occur along with damage to other structures in the knee, such as the MCL, lateral meniscus, and medial meniscus.')],
  'consideration/aclTear/test/0': [
    d('aaos-acl', 'Physical Examination and Patient History', 'the physician will check all the structures of your injured knee and compare them to your non-injured knee'),
    d('aaos-acl', 'Physical Examination and Patient History', 'Often, this will be enough to diagnose your injury'),
  ],
  'consideration/aclTear/imaging': [
    d('aaos-acl', 'Imaging Tests', 'X-rays do not specifically show ligament injuries.'),
    d('aaos-acl', 'Imaging Tests', 'When an ACL tears at the spot where it attaches to bone, it sometimes pulls away a small piece of bone.'),
    d('aaos-acl', 'Imaging Tests', 'An MRI is not required to make the diagnosis of a torn ACL'),
    d('aaos-acl', 'Imaging Tests', 'it allows your doctor to look for injuries to other soft tissue structures in the knee (e.g., meniscus, cartilage)'),
    d('aaos-acl', 'Imaging Tests', 'It also offers better insight into the severity of the ACL injury.'),
  ],

  // ---------- 半月板撕裂 ----------
  'consideration/meniscusTear/name': [d('aaos-meniscus', 'Anatomy', 'Two wedge-shaped pieces of fibrocartilage act as shock absorbers between the femur and tibia.')],
  'consideration/meniscusTear/supporting/0': [
    d('aaos-meniscus', 'Cause', 'Acute meniscus tears often happen during sports.'),
    d('aaos-meniscus', 'Cause', 'for example, a pivoting or cutting injury'),
  ],
  'consideration/meniscusTear/supporting/1': [d('aaos-meniscus', 'Symptoms', 'Catching or locking of your knee')],
  'consideration/meniscusTear/supporting/2': [d('aaos-meniscus', 'Symptoms', 'The sensation of your knee giving way')],
  'consideration/meniscusTear/supporting/3': [d('aaos-meniscus', 'Symptoms', 'Over 2 to 3 days, however, the knee will gradually become stiffer and more swollen.')],
  'consideration/meniscusTear/supporting/4': [
    d('aaos-meniscus', 'Degenerative tears', 'As people age, they are more likely to have degenerative meniscus tears.'),
    d('aaos-meniscus', 'Degenerative tears', 'An awkward twist when getting up from a chair may be enough to cause a tear in an aging meniscus.'),
  ],
  'consideration/meniscusTear/test/0': [d('aaos-meniscus', 'Physical Examination', 'They will check for tenderness along the joint line where the meniscus sits. This often indicates a tear.')],
  'consideration/meniscusTear/test/1': [
    d('aaos-meniscus', 'Physical Examination', 'This puts tension on a torn meniscus.'),
    d('aaos-meniscus', 'Physical Examination', 'If you have a meniscus tear, this movement may cause pain, clicking, or a clunking sensation within the joint.'),
  ],
  'consideration/meniscusTear/imaging': [
    d('aaos-meniscus', 'Imaging Tests', 'Although an X-ray will not show a meniscus tear, your doctor may order one to look for other causes of knee pain, such as osteoarthritis.'),
    d('aaos-meniscus', 'Imaging Tests', 'MRI is the preferred method of diagnosing acute meniscus tears'),
  ],

  // ---------- 侧副韧带损伤 ----------
  'consideration/collateralLigament/name': [d('aaos-collateral', 'Overview', 'Collateral ligament injuries involve stretching or tearing the ligaments on the sides of the knee.')],
  'consideration/collateralLigament/supporting/0': [d('aaos-collateral', 'Cause', 'When you twist too quickly or have a direct impact to the side of your knee, the joint is forced to bend in the wrong direction.')],
  'consideration/collateralLigament/supporting/1': [
    d('aaos-collateral', 'Symptoms', 'When you injure your MCL or LCL, you might hear or feel a'),
    d('aaos-collateral', 'Symptoms', 'you may feel your knee give out from under you'),
  ],
  'consideration/collateralLigament/supporting/2': [d('aaos-collateral', 'Symptoms', 'If there is an MCL injury, the pain will be on the inside of the knee; an LCL injury may cause pain on the outside of the knee.')],
  'consideration/collateralLigament/test/0': [
    d('aaos-collateral', 'Physical Examination', 'The doctor will check all the structures of your injured knee and compare them to your non-injured knee.'),
    d('aaos-collateral', 'Physical Examination', 'Most ligament injuries can be diagnosed with a thorough physical examination of the knee.'),
  ],
  'consideration/collateralLigament/imaging': [
    d('aaos-collateral', 'Imaging Tests', 'Although X-rays do not explicitly show any injury to your collateral ligaments, they can reveal whether the ligament tore off a piece of bone when it was injured.'),
    d('aaos-collateral', 'Imaging Tests', 'An MRI scan offers the best view of your injured ligaments.'),
  ],

  // ---------- 膝骨关节炎 ----------
  'consideration/kneeOA/name': [d('aaos-knee-arthritis', 'Types of Arthritis', 'Osteoarthritis is the most common form of arthritis in the knee.')],
  'consideration/kneeOA/supporting/0': [p('nice-ng226', 'Recommendation 1.1.1', 'are 45 or over and', NG226_NOTE, 'ng226-1_1_1')],
  'consideration/kneeOA/supporting/1': [p('nice-ng226', 'Recommendation 1.1.1', 'morning stiffness that lasts no longer than 30 minutes', NG226_NOTE, 'ng226-1_1_1')],
  'consideration/kneeOA/supporting/2': [d('aaos-knee-arthritis', 'Osteoarthritis', 'Osteoarthritis usually develops slowly, and the pain it causes worsens over time.')],
  'consideration/kneeOA/against/0': [
    p('nhs-knee', 'Knee pain with no obvious injury', 'Hot and red, sudden attacks of very bad pain', CONTRAST_NOTE),
    p('nhs-knee', 'Knee pain with no obvious injury', 'Gout or septic arthritis', CONTRAST_NOTE),
  ],
  'consideration/kneeOA/test/0': [
    d('aaos-knee-arthritis', 'Physical Examination', 'Joint swelling, warmth, or redness'),
    d('aaos-knee-arthritis', 'Physical Examination', 'Pain when weight is placed on the knee'),
  ],
  'consideration/kneeOA/imaging': [
    { support: 'direct', source: 'nice-ng226', locator: 'Recommendation 1.1.2', anchor: 'ng226-1_1_2', quote: 'Do not routinely use imaging to diagnose osteoarthritis unless there are atypical features' },
    d('aaos-knee-arthritis', 'Imaging Tests', 'X-rays of an arthritic knee may show a narrowing of the joint space, changes in the bone, and the formation of bone spurs (osteophytes).'),
  ],

  // ---------- 鹅足滑囊炎 ----------
  'consideration/pesAnserine/name': [d('aaos-pes-anserine', 'Overview', 'Pes anserine bursitis is an inflammation of the bursa located between the tibia (shinbone) and three tendons of the hamstring muscle')],
  'consideration/pesAnserine/supporting/0': [d('aaos-pes-anserine', 'Symptoms', 'Pain slowly developing on the inner/medial side of your knee and/or in the center of your shinbone, about 2 to 3 inches below your knee joint')],
  'consideration/pesAnserine/supporting/1': [d('aaos-pes-anserine', 'Symptoms', 'Pain increasing with exercise or climbing stairs')],
  'consideration/pesAnserine/supporting/2': [d('aaos-pes-anserine', 'Symptoms', 'Stiffness or pain after sitting with your knees bent for a long period of time')],
  'consideration/pesAnserine/against/0': [d('aaos-pes-anserine', 'Diagnosis', 'Symptoms of pes anserine bursitis may mimic those of a stress fracture, medial meniscus tear, and/or medial collateral ligament sprain.')],
  'consideration/pesAnserine/test/0': [d('aaos-pes-anserine', 'Diagnosis', 'your doctor will examine your knee and talk to you about your symptoms')],

  // ---------- 髂胫束综合征 ----------
  'consideration/itbSyndrome/name': [d('aaos-itb', 'Description', 'IT band syndrome occurs when the IT band becomes irritated, usually due to excessive friction between the IT band and the outside (lateral side) of the knee.')],
  'consideration/itbSyndrome/supporting/0': [d('aaos-itb', 'Cause', 'IT band syndrome is an overuse injury that commonly occurs in runners, cyclists, and other athletes who perform activities that require repetitive flexing of the knee.')],
  'consideration/itbSyndrome/supporting/1': [
    d('aaos-itb', 'Symptoms', 'IT band syndrome is often associated with activity-related knee pain that gets better after rest.'),
    d('aaos-itb', 'Symptoms', 'Stiffness, aching, and burning on the outside of the knee and hip'),
  ],
  'consideration/itbSyndrome/supporting/2': [d('aaos-itb', 'Risk Factors', 'Sudden increase in volume and intensity of training')],
  'consideration/itbSyndrome/test/0': [d('aaos-itb', 'Physical Examination', 'This test, called the Ober test, will help your doctor determine the amount of tightness in the IT band.')],
  'consideration/itbSyndrome/imaging': [
    d('aaos-itb', 'Imaging Tests', 'Your doctor may order an X-ray of your knee or hip to rule out other conditions, such as arthritis, that could be causing similar symptoms.'),
    d('aaos-itb', 'Imaging Tests', 'your doctor may also have you undergo an MRI scan to help rule out other soft-tissue conditions'),
  ],

  // ---------- 腘窝囊肿 ----------
  'consideration/bakersCyst/name': [d('nhs-bakers', 'Page summary', "A Baker's cyst (popliteal cyst) is a fluid-filled lump at the back of the knee.")],
  'consideration/bakersCyst/supporting/0': [
    d('nhs-bakers', 'Symptoms', "The main symptom of a Baker's cyst is a soft lump at the back of the knee."),
    d('nhs-bakers', 'Symptoms', 'The fluid-filled lump may be more visible when standing up.'),
  ],
  'consideration/bakersCyst/supporting/1': [
    d('nhs-bakers', 'Symptoms', 'tightness, stiffness or aching in your knee'),
    d('nhs-bakers', 'Symptoms', 'difficulty bending your knee'),
    d('nhs-bakers', 'Symptoms', 'Your symptoms may be worse after walking.'),
  ],
  'consideration/bakersCyst/supporting/2': [d('nhs-bakers', 'Causes', 'In adults they usually happen when another health condition causes damage to the knee joint')],
  'consideration/bakersCyst/test/0': [d('nhs-bakers', 'What happens at your appointment', "The GP will examine your leg and check for other health conditions that could be causing a Baker's cyst.")],
  'consideration/bakersCyst/imaging': [d('nhs-bakers', 'What happens at your appointment', 'They may send you for an ultrasound or MRI scan')],

  // ---------- 滑囊炎 ----------
  'consideration/kneeBursitis/name': [d('nhs-bursitis', 'Page summary', 'Bursitis is when the fluid-filled sacs (bursa) that cushion the joints have become painful and swollen (inflamed).')],
  'consideration/kneeBursitis/supporting/0': [d('nhs-knee', 'Knee pain with no obvious injury', 'Warm and red, kneeling or bending makes pain and swelling worse')],
  'consideration/kneeBursitis/against/0': [d('nhs-bursitis', 'See a GP if', 'you have a high temperature, or you feel hot, cold or shivery')],
  'consideration/kneeBursitis/test/0': [
    d('nhs-bursitis', 'Tests for bursitis', 'They may take a sample of fluid from the joint using a needle (aspiration).'),
    d('nhs-bursitis', 'Tests for bursitis', 'This will be sent off to test for an infection and conditions such as gout.'),
  ],

  // ================= 腰部 =================

  // ---------- 腰部通用就医提示 ----------
  'map/lowBack/seeDoctor/0': [d('nhs-back', 'Non-urgent advice: See a GP', 'it does not improve after treating it at home for a few weeks')],
  'map/lowBack/seeDoctor/1': [d('nhs-back', 'Non-urgent advice: See a GP', "it's stopping you doing your day-to-day activities")],
  'map/lowBack/seeDoctor/2': [d('nhs-back', 'Non-urgent advice: See a GP', 'it does not improve after resting or is worse at night')],
  'map/lowBack/seeDoctor/3': [d('nhs-back', 'Non-urgent advice: See a GP', "it's worse when sneezing, coughing or pooing")],
  'map/lowBack/seeDoctor/4': [
    d('nhs-back', 'Non-urgent advice: See a GP', "you've lost weight without trying to"),
    d('nhs-back', 'Non-urgent advice: See a GP', "there's a lump or swelling in your back, or your back has changed shape"),
  ],
  'map/lowBack/seeDoctor/5': [
    p('nhs-back', 'Urgent advice', 'you feel hot, cold, shivery or generally unwell', BACK_URGENT_NOTE),
    p('nhs-back', 'Urgent advice', "it's severe pain that starts suddenly, or it's getting worse quickly", BACK_URGENT_NOTE),
  ],

  // ---------- 子区域 ----------
  'zone/lbSacroiliac/hint': [
    d('medline-sij', 'Overview', 'The sacrum is located at the base of your spine.'),
    d('medline-sij', 'Overview', 'The sacrum sits between the iliac bones.'),
  ],
  'zone/lbSide/notHere/0': [
    d('nhs-kidney-stones', 'Symptoms', 'usually starts in the side of your tummy (abdomen) or lower back'),
    d('nhs-kidney-stones', 'Symptoms', 'may spread to the area at the top of your inner thigh (groin)'),
  ],
  'zone/lbSide/notHere/1': [
    d('nhs-kidney-infection', 'Symptoms', 'pain in your lower back or side'),
    d('nhs-kidney-infection', 'Symptoms', 'a high temperature'),
  ],

  // ---------- 非特异性腰痛 ----------
  'consideration/nonspecificLBP/name': [
    d('aaos-low-back', 'Cause', 'One of the more common causes of low back pain is muscle soreness from activity.'),
    d('nhs-back', 'Causes of back pain', "It's not always obvious what causes it, and it often gets better on its own."),
  ],
  'consideration/nonspecificLBP/supporting/0': [d('aaos-low-back', 'Cause', 'It sometimes occurs after a specific movement such as lifting or bending.')],
  'consideration/nonspecificLBP/supporting/1': [
    d('aaos-low-back', 'Cause', 'One of the more common causes of low back pain is muscle soreness from activity.'),
    d('aaos-low-back', 'Cause', 'Muscles and ligament fibers can be overstretched or injured.'),
  ],
  'consideration/nonspecificLBP/supporting/2': [
    d('aaos-low-back', 'Symptoms', 'Back pain that comes and goes, and often follows an up and down course, with good days and bad days.'),
    d('aaos-low-back', 'Symptoms', 'Pain that extends from the back into the buttock or outer hip area, but not down the leg.'),
  ],
  'consideration/nonspecificLBP/supporting/3': [d('nhs-back', 'Page summary', 'It usually improves within a few weeks but can sometimes last longer or keep coming back.')],
  'consideration/nonspecificLBP/against/0': [p('aaos-low-back', 'Symptoms', 'This is pain that includes buttock and leg pain, and even numbness, tingling, or weakness that extends down to the foot.', CONTRAST_NOTE)],
  'consideration/nonspecificLBP/against/1': [
    d('nhs-back', 'Non-urgent advice: See a GP', 'it does not improve after resting or is worse at night'),
    d('nhs-back', 'Non-urgent advice: See a GP', "you've lost weight without trying to"),
  ],
  'consideration/nonspecificLBP/test/0': [
    d('aaos-low-back', 'Medical History and Physical Examination', 'Looking at your back and pushing on different areas to see if it hurts.'),
    d('aaos-low-back', 'Medical History and Physical Examination', 'Having you bend forward, backward, and side to side to look for limitations or pain.'),
    d('aaos-low-back', 'Medical History and Physical Examination', 'Measuring the nerve function in your legs by checking your reflexes at your knees and ankles, as well as testing strength and sensation.'),
  ],
  'consideration/nonspecificLBP/imaging': [
    { support: 'direct', source: 'nice-ng59', locator: 'Recommendation 1.1.4', anchor: 'ng59-1_1_4', quote: 'Do not routinely offer imaging in a non-specialist setting' },
    d('aaos-low-back', 'Imaging Tests', 'They will show broken bones, aging changes, curves, or deformities. X-rays do not show disks, muscles, or nerves.'),
    d('aaos-low-back', 'Imaging Tests', 'Conditions such as a herniated disk or an infection are more visible on an MRI scan.'),
  ],

  // ---------- 坐骨神经痛 ----------
  'consideration/sciatica/name': [
    d('nhs-sciatica', 'Page summary', 'Sciatica happens when the sciatic nerve, which runs from your lower back to your feet, is irritated or compressed.'),
    d('aaos-hnp-low-back', 'Overview', 'Disk herniation is a common cause of lower back pain and leg pain, also called sciatica.'),
  ],
  'consideration/sciatica/supporting/0': [d('nhs-sciatica', 'Symptoms of sciatica', 'The symptoms of sciatica usually affect your bottom and the back of one leg, often including your foot and toes.')],
  'consideration/sciatica/supporting/1': [
    d('nhs-sciatica', 'Symptoms of sciatica', 'a sharp, burning pain down the back of the leg'),
    d('aaos-hnp-low-back', 'Symptoms', 'Numbness or a tingling sensation in the leg and/or foot.'),
  ],
  'consideration/sciatica/supporting/2': [d('nhs-sciatica', 'Symptoms of sciatica', 'The pain may be worse when moving, sneezing or coughing.')],
  'consideration/sciatica/supporting/3': [d('nhs-sciatica', 'Symptoms of sciatica', "You may also have back pain, but it's not usually as bad as the pain in your leg.")],
  'consideration/sciatica/supporting/4': [d('aaos-low-back', 'Cause', 'A herniated disk may occur after lifting, pulling, bending, or twisting activities.')],
  'consideration/sciatica/against/0': [d('nhs-sciatica', 'Symptoms of sciatica', 'You probably do not have sciatica if you only have back pain.')],
  'consideration/sciatica/against/1': [
    d('nhs-sciatica', 'Immediate action required', 'have sciatica on both sides'),
    d('nhs-sciatica', 'Immediate action required', 'have numbness around or under your genitals, or around your bottom (anus)'),
    d('nhs-sciatica', 'Immediate action required', 'find it hard to start peeing, cannot pee or cannot control when you pee'),
    d('nhs-sciatica', 'Immediate action required', 'These could be symptoms of a serious back problem that needs to be treated in hospital as soon as possible.'),
  ],
  'consideration/sciatica/test/0': [
    d('aaos-hnp-low-back', 'Physical Examination', 'A neurological examination will help your doctor determine if you have any muscle weakness or loss of sensation (numbness).'),
    d('aaos-hnp-low-back', 'Physical Examination', 'Test your reflexes at the knee and ankle.'),
    d('aaos-hnp-low-back', 'Physical Examination', 'These may sometimes be absent if there is a compressed nerve root in your spine.'),
  ],
  'consideration/sciatica/test/1': [
    d('aaos-hnp-low-back', 'Physical Examination', 'This is a specialized test to predict if there is a disk herniation, especially in younger patients.'),
    d('aaos-hnp-low-back', 'Physical Examination', 'If you feel pain in your leg that travels below the knee, it is a strong sign that you have a herniated disk.'),
  ],
  'consideration/sciatica/imaging': [
    d('aaos-hnp-low-back', 'Imaging Tests', 'Your doctor may order an MRI scan to help confirm the diagnosis and to learn more about which spinal nerves are affected.'),
    p('nhs-slipped-disc', 'Symptoms of a slipped disc', 'Not all slipped discs cause symptoms.', {
      zh: '来源说明并非所有椎间盘突出都会引起症状；“影像结果需要与症状对照”是本项目据此给出的提示。',
      en: 'The source says not all slipped discs cause symptoms; "scan findings need to be matched to symptoms" is this project’s conclusion from that.',
      ja: '出典は椎間板ヘルニアがすべて症状を起こすわけではないと述べています。「画像所見は症状と照らし合わせる必要がある」は本プロジェクトがそこから導いた注意点です。',
    }),
  ],

  // ---------- 腰椎管狭窄 ----------
  'consideration/spinalStenosis/name': [d('aaos-lumbar-stenosis', 'Overview', 'Lumbar spinal stenosis is a common cause of low back and leg pain, or sciatica.')],
  'consideration/spinalStenosis/supporting/0': [d('aaos-lumbar-stenosis', 'Cause', 'Spinal stenosis happens most often in adults over 60 and affects men and women equally.')],
  'consideration/spinalStenosis/supporting/1': [
    d('aaos-lumbar-stenosis', 'Symptoms', 'People with spinal stenosis often feel better when they lean forward or sit down.'),
    d('aaos-lumbar-stenosis', 'Symptoms', 'Standing up straight or walking usually make the pain worse.'),
  ],
  'consideration/spinalStenosis/supporting/2': [
    d('aaos-lumbar-stenosis', 'Symptoms', 'Numbness or tingling in buttocks or legs.'),
    d('aaos-lumbar-stenosis', 'Symptoms', 'The pain may be described as an ache or a burning feeling.'),
  ],
  'consideration/spinalStenosis/test/0': [
    d('aaos-lumbar-stenosis', 'Medical History and Physical Examination', 'This will include looking at your back and pushing on different areas to see if it hurts.'),
    d('aaos-lumbar-stenosis', 'Medical History and Physical Examination', 'Your doctor may have you bend forward, backward, and side-to-side to look for limitations or pain.'),
  ],
  'consideration/spinalStenosis/imaging': [
    d('aaos-lumbar-stenosis', 'Cause', 'By age 50, up to 95% of people have some wear and tear'),
    d('aaos-lumbar-stenosis', 'Imaging Tests', 'They will show aging-related changes, like loss of disk height or bone spurs.'),
    d('aaos-lumbar-stenosis', 'Imaging Tests', 'An MRI helps doctors visualize soft tissues, such as muscles, disks, nerves, and the spinal cord.'),
  ],

  // ---------- 中轴型脊柱关节炎 ----------
  'consideration/axialSpA/name': [
    d('nhs-as', 'Overview', 'Ankylosing spondylitis (AS) is a long-term condition in which the spine and other areas of the body become inflamed.'),
    d('nhs-as', 'Overview', "It's a type of axial spondyloarthritis."),
  ],
  'consideration/axialSpA/supporting/0': [d('nhs-as', 'Overview', 'AS and non-radiographic axial spondyloarthritis tend to first develop in teenagers and young adults.')],
  'consideration/axialSpA/supporting/1': [d('nhs-as-symptoms', 'Back pain and stiffness', 'the pain gets better with exercise, but does not improve or gets worse with rest')],
  'consideration/axialSpA/supporting/2': [
    d('nhs-as-symptoms', 'Back pain and stiffness', 'the pain and stiffness is worse in the morning and at night'),
    d('nhs-as-symptoms', 'Back pain and stiffness', 'you may wake up regularly during the night because of the pain'),
  ],
  'consideration/axialSpA/supporting/3': [d('nhs-as-symptoms', 'Back pain and stiffness', 'you have pain in the area around your buttocks')],
  'consideration/axialSpA/supporting/4': [d('nhs-as', 'Overview', 'These symptoms tend to develop gradually, usually over several months or years, and may come and go over time.')],
  'consideration/axialSpA/test/0': [
    d('nhs-as', 'When to seek medical advice', 'they should refer you to a specialist in conditions affecting muscles and joints (rheumatologist) for further tests and any necessary treatment.'),
    d('nhs-as', 'When to seek medical advice', 'Further tests may include blood tests and imaging tests.'),
  ],
  'consideration/axialSpA/imaging': [
    d('nhs-as', 'Overview', 'In AS changes to the spine can be seen on an X-ray.'),
    d('nhs-as', 'Overview', 'where changes to the spine cannot be seen on an X-ray, but can sometimes be seen on an MRI scan'),
  ],

  // ---------- 骶髂关节疼痛 ----------
  'consideration/sijPain/name': [d('medline-sij', 'Overview', 'The sacroiliac joint (SIJ) is a term used to describe the place where the sacrum and the iliac bones join.')],
  'consideration/sijPain/supporting/0': [d('medline-sij', 'Symptoms of SIJ dysfunction', 'Pain in the lower back, usually only on one side')],
  'consideration/sijPain/supporting/1': [d('medline-sij', 'Symptoms of SIJ dysfunction', 'Hip or more commonly buttock pain')],
  'consideration/sijPain/supporting/2': [
    d('medline-sij', 'Symptoms of SIJ dysfunction', 'Discomfort with bending over or standing after sitting for long periods'),
    d('medline-sij', 'Symptoms of SIJ dysfunction', 'Improvement in pain when lying down'),
  ],
  'consideration/sijPain/supporting/3': [d('medline-sij', 'More About Your Problem', 'Although SIJ pain can be caused by trauma, this type of injury more often develops over a long period.')],
  'consideration/sijPain/test/0': [
    d('medline-sij', 'More About Your Problem', 'your health care provider may move your legs and hips around in different positions'),
    d('medline-sij', 'More About Your Problem', 'Your provider may want you to have an injection to the SIJ to accurately locate your pain.'),
  ],
  'consideration/sijPain/imaging': [d('medline-sij', 'More About Your Problem', 'You may also need to have x-rays or a CT scan.')],

  // ---------- 腰椎滑脱 ----------
  'consideration/spondylolisthesis/name': [d('nhs-spondylolisthesis', 'Page summary', 'Spondylolisthesis is where 1 of the bones in your spine, called a vertebra, slips forward.')],
  'consideration/spondylolisthesis/supporting/0': [d('nhs-spondylolisthesis', 'Symptoms', 'pain in your lower back, often worse when standing or walking and relieved when sitting or bending forward')],
  'consideration/spondylolisthesis/supporting/1': [d('nhs-spondylolisthesis', 'Symptoms', 'pain spreading to your bottom or thighs')],
  'consideration/spondylolisthesis/supporting/2': [d('nhs-spondylolisthesis', 'Symptoms', 'tight hamstrings (the muscles in the back of your thighs)')],
  'consideration/spondylolisthesis/test/0': [
    d('nhs-spondylolisthesis', 'What happens at your GP appointment', 'If you have symptoms of spondylolisthesis, the GP may examine your back.'),
    d('nhs-spondylolisthesis', 'What happens at your GP appointment', 'This is painful if you have tight hamstrings or sciatica caused by spondylolisthesis.'),
  ],
  'consideration/spondylolisthesis/imaging': [
    d('nhs-spondylolisthesis', 'What happens at your GP appointment', 'The GP may arrange an X-ray to see if a bone in your spine has slipped forward.'),
    d('nhs-spondylolisthesis', 'What happens at your GP appointment', 'You may have other scans, such as an MRI scan, if you have pain, numbness or weakness in your legs.'),
  ],

  // ---------- 椎体压缩性骨折 ----------
  'consideration/vertebralFracture/name': [d('aaos-low-back', 'Cause', 'Vertebral compression fractures are a common cause of back pain in the elderly.')],
  'consideration/vertebralFracture/supporting/0': [d('aaos-low-back', 'Cause', 'Vertebral compression fractures are a common cause of back pain in the elderly.')],
  'consideration/vertebralFracture/supporting/1': [
    d('aaos-low-back', 'Cause', 'In people with osteoporosis, minor trauma'),
    d('aaos-low-back', 'Cause', 'such as sitting forcefully on a hard chair or toilet, or a ground-level fall'),
    d('aaos-low-back', 'Cause', 'can cause bones in the spine to break, resulting in a compression fracture'),
  ],
  'consideration/vertebralFracture/imaging': [d('aaos-low-back', 'Imaging Tests', 'They will show broken bones, aging changes, curves, or deformities.')],

  // ================= 颈部 =================

  // ---------- 颈部通用就医提示 ----------
  'map/neck/seeDoctor/0': [d('nhs-neck', 'Non-urgent advice: See a GP', 'neck pain or stiffness does not go away after a few weeks')],
  'map/neck/seeDoctor/1': [d('nhs-neck', 'Non-urgent advice: See a GP', 'painkillers like paracetamol or ibuprofen have not worked')],
  'map/neck/seeDoctor/2': [d('nhs-neck', 'Non-urgent advice: See a GP', 'you have other symptoms, like pins and needles or a cold arm')],
  'map/neck/seeDoctor/3': [
    p('nhs-cervical-spondylosis', 'Urgent advice', 'you have severe neck pain that starts suddenly, or pain that is getting worse quickly', BACK_URGENT_NOTE),
    p('nhs-cervical-spondylosis', 'Urgent advice', 'heaviness or weakness in your arms or legs', BACK_URGENT_NOTE),
    p('nhs-cervical-spondylosis', 'Urgent advice', 'pins and needles in an arm, as well as pain in your neck or arm', BACK_URGENT_NOTE),
  ],

  // ---------- 子区域 ----------
  'zone/neckInterscapular/seeDoctor/0': [p('nhs-cervical-spondylosis', 'Urgent advice', 'pain between your shoulder blades', BACK_URGENT_NOTE)],
  'zone/neckInterscapular/notHere/0': [d('nhs-chest', 'Immediate action required: Call 999', 'you get pain that spreads to your left or right arm, or your neck, jaw, stomach or back')],
  'zone/neckAnterolateral/notHere/0': [
    d('nhs-swollen-glands', 'Page summary', 'Swollen glands are usually a sign the body is fighting an infection.'),
    d('nhs-swollen-glands', 'Symptoms', 'on each side of the neck'),
    d('nhs-swollen-glands', 'Symptoms', 'Swollen glands should go down within 1 to 2 weeks, depending on the cause.'),
    d('nhs-swollen-glands', 'See a GP if', "they're getting bigger or they've not gone down within 1 week"),
    d('nhs-swollen-glands', 'See a GP if', 'they feel hard or do not move when you press them'),
    d('nhs-swollen-glands', 'See a GP if', 'you have no other signs of illness or infection'),
  ],
  'zone/neckAnterolateral/notHere/1': [
    d('nhs-goitre', 'Page summary', 'A goitre is a lump or swelling at the front of the neck caused by a swollen thyroid.'),
    d('nhs-goitre', 'Page summary', 'Goitres are not usually serious but should be checked by a GP.'),
  ],

  // ---------- 姿势性 / 劳损性颈痛 ----------
  'consideration/nonspecificNeckPain/name': [p('nhs-neck', 'What can cause neck pain', 'The most common causes of neck pain are:', {
    zh: 'NHS 列出颈痛最常见的原因（睡姿、不良姿势、神经受压、外伤）；“姿势性 / 劳损性颈痛”是本项目对其中前两类的归纳名称。',
    en: 'NHS lists the most common causes of neck pain (sleeping position, bad posture, a pinched nerve, injury); "postural or strain-related neck pain" is this project’s name for the first two.',
    ja: 'NHS は首の痛みの最も多い原因（寝姿勢・悪い姿勢・神経の圧迫・けが）を挙げています。「姿勢・負担による首の痛み」は前の 2 つを本プロジェクトがまとめた名称です。',
  })],
  'consideration/nonspecificNeckPain/supporting/0': [d('nhs-neck', 'What can cause neck pain', 'the neck becoming locked in an awkward position while sleeping')],
  'consideration/nonspecificNeckPain/supporting/1': [d('nhs-neck', 'What can cause neck pain', 'when sitting at a desk for a long time')],
  'consideration/nonspecificNeckPain/supporting/2': [d('nhs-neck', 'Page summary', 'Most neck pain only lasts a few weeks.')],
  'consideration/nonspecificNeckPain/against/0': [
    d('nhs-neck', 'Non-urgent advice: See a GP', 'you have other symptoms, like pins and needles or a cold arm'),
    d('nhs-neck', 'Non-urgent advice: See a GP', 'this could be something more serious'),
  ],

  // ---------- 颈椎病 ----------
  'consideration/cervicalSpondylosis/name': [d('nhs-cervical-spondylosis', 'Page summary', 'Cervical spondylosis is a common condition that can cause neck and shoulder pain, often in people over 40.')],
  'consideration/cervicalSpondylosis/supporting/0': [d('nhs-cervical-spondylosis', 'Page summary', 'Cervical spondylosis is a common condition that can cause neck and shoulder pain, often in people over 40.')],
  'consideration/cervicalSpondylosis/supporting/1': [d('nhs-cervical-spondylosis', 'Symptoms', 'neck and shoulder pain or stiffness that can come and go')],
  'consideration/cervicalSpondylosis/supporting/2': [d('nhs-cervical-spondylosis', 'Symptoms', 'headaches that often start at the back of the neck')],
  'consideration/cervicalSpondylosis/test/0': [
    d('nhs-cervical-spondylosis', 'What happens at your appointment', 'A health professional will examine your neck and shoulders if they think you may have cervical spondylosis.'),
    d('nhs-cervical-spondylosis', 'What happens at your appointment', 'They may also test your reflexes and watch you walk.'),
  ],
  'consideration/cervicalSpondylosis/imaging': [
    d('nhs-cervical-spondylosis', 'What happens at your appointment', 'Depending on your symptoms you may be sent for other tests such as X-rays or scans.'),
    d('nhs-cervical-spondylosis', 'Symptoms', 'Cervical spondylosis is a normal part of ageing and many people do not have any symptoms.'),
    p('aaos-cervical-radiculopathy', 'Cause', 'Nearly half of all people middle-aged and older have worn disks and pinched nerves that do not cause painful symptoms.', IMAGING_MATCH_NOTE),
  ],

  // ---------- 颈神经根病 ----------
  'consideration/cervicalRadiculopathy/name': [d('aaos-cervical-radiculopathy', 'Overview', 'occurs when a nerve in the neck is compressed or irritated where it branches away from the spinal cord')],
  'consideration/cervicalRadiculopathy/supporting/0': [
    d('aaos-cervical-radiculopathy', 'Symptoms', 'In most cases, the pain of cervical radiculopathy starts at the neck and travels down the arm in the area served by the damaged nerve.'),
    d('aaos-cervical-radiculopathy', 'Symptoms', 'This pain is usually described as burning or sharp'),
  ],
  'consideration/cervicalRadiculopathy/supporting/1': [d('aaos-cervical-radiculopathy', 'Symptoms', 'in the fingers or hand, also known as paresthesia')],
  'consideration/cervicalRadiculopathy/supporting/2': [
    d('aaos-cervical-radiculopathy', 'Symptoms', 'Weakness in the muscles of the arm, shoulder, or hand'),
    d('aaos-cervical-radiculopathy', 'Symptoms', 'Loss of sensation or numbness'),
  ],
  'consideration/cervicalRadiculopathy/supporting/3': [
    d('aaos-cervical-radiculopathy', 'Symptoms', 'like extending or straining the neck or turning the head'),
    d('aaos-cervical-radiculopathy', 'Symptoms', 'may increase the pain'),
  ],
  'consideration/cervicalRadiculopathy/supporting/4': [d('aaos-cervical-radiculopathy', 'Symptoms', 'Some patients report that pain decreases when they place their hands on top of their head')],
  'consideration/cervicalRadiculopathy/test/0': [
    d('aaos-cervical-radiculopathy', 'Physical Examination', 'looking for muscle weakness, loss of sensation, or any change in your reflexes'),
    d('aaos-cervical-radiculopathy', 'Physical Examination', 'Possibly ask you to perform certain neck and arm movements to try to re-create and/or relieve your symptoms'),
  ],
  'consideration/cervicalRadiculopathy/test/1': [
    d('aaos-cervical-radiculopathy', 'Electrodiagnostic Testing', 'Together, these electrodiagnostic tests can help your doctor determine whether your symptoms are caused by pressure on spinal nerve roots.'),
    d('aaos-cervical-radiculopathy', 'Electrodiagnostic Testing', 'Nerve roots can also be compressed elsewhere (such as around the elbow or wrist) or damaged for other reasons.'),
    d('aaos-cervical-radiculopathy', 'Electrodiagnostic Testing', 'These studies help distinguish between cervical radiculopathy and other common diseases.'),
  ],
  'consideration/cervicalRadiculopathy/imaging': [
    d('aaos-cervical-radiculopathy', 'Imaging Tests', 'An MRI of the neck can show if your nerve compression is caused by damage to soft tissues'),
    p('aaos-cervical-radiculopathy', 'Cause', 'Nearly half of all people middle-aged and older have worn disks and pinched nerves that do not cause painful symptoms.', IMAGING_MATCH_NOTE),
  ],

  // ---------- 脊髓型颈椎病 ----------
  'consideration/cervicalMyelopathy/name': [d('aaos-cervical-myelopathy', 'Overview', 'Cervical spondylotic myelopathy (CSM) is a neck condition that arises when the spinal cord becomes compressed')],
  'consideration/cervicalMyelopathy/supporting/0': [d('aaos-cervical-myelopathy', 'Overview', 'The condition commonly occurs in patients over the age of 40')],
  'consideration/cervicalMyelopathy/supporting/1': [d('aaos-cervical-myelopathy', 'Symptoms', 'Tingling or numbness in the arms, fingers, or hands.')],
  'consideration/cervicalMyelopathy/supporting/2': [d('aaos-cervical-myelopathy', 'Symptoms', 'You may have trouble with tasks that require precise control over hand movements, such as handwriting, buttoning your clothes, or feeding yourself.')],
  'consideration/cervicalMyelopathy/supporting/3': [
    d('aaos-cervical-myelopathy', 'Symptoms', 'You may have trouble walking, or you may fall down.'),
    d('aaos-cervical-myelopathy', 'Symptoms', 'With myelopathy, there is no sensation of spinning, or vertigo.'),
  ],
  'consideration/cervicalMyelopathy/against/0': [
    d('nhs-cervical-spondylosis', 'Immediate action required', 'new problems walking'),
    d('nhs-cervical-spondylosis', 'Immediate action required', 'loss of bladder or bowel control'),
    d('nhs-cervical-spondylosis', 'Immediate action required', 'sudden lack of co-ordination'),
    d('nhs-cervical-spondylosis', 'Immediate action required', 'These can be signs of a medical emergency.'),
  ],
  'consideration/cervicalMyelopathy/test/0': [
    d('aaos-cervical-myelopathy', 'Physical Examination', 'including the presence of hyper-reflexia, a condition in which reflexes are exaggerated or overactive'),
    d('aaos-cervical-myelopathy', 'Physical Examination', 'Numbness and weakness in the arms, hands, and fingers'),
    d('aaos-cervical-myelopathy', 'Physical Examination', 'Trouble walking, loss of balance, or weakness in the legs'),
  ],
  'consideration/cervicalMyelopathy/imaging': [d('aaos-cervical-myelopathy', 'Imaging Tests', 'An MRI scan can show spinal cord compression and help determine whether your symptoms are caused by damage to soft tissues')],

  // ---------- 挥鞭样损伤 ----------
  'consideration/whiplash/name': [d('nhs-whiplash', 'Page summary', 'Whiplash is a neck injury caused by sudden movement of the head.')],
  'consideration/whiplash/supporting/0': [d('nhs-whiplash', 'Symptoms of whiplash', 'Whiplash most often happens after a traffic accident or a slip or fall.')],
  'consideration/whiplash/supporting/1': [
    d('nhs-whiplash', 'Symptoms of whiplash', 'neck stiffness and difficulty moving your head'),
    d('nhs-whiplash', 'Symptoms of whiplash', 'pain and muscle spasms in the shoulders and arms'),
  ],
  'consideration/whiplash/supporting/2': [d('nhs-whiplash', 'Symptoms of whiplash', 'It can take several hours for the symptoms to start after you injure your neck.')],
  'consideration/whiplash/supporting/3': [d('nhs-whiplash', 'Page summary', 'It usually gets better within 2 to 3 months, but some people may have symptoms for longer.')],
  'consideration/whiplash/against/0': [
    p('nhs-whiplash', 'Urgent advice', 'you have tingling or pins and needles on 1 or both sides of your body', BACK_URGENT_NOTE),
    p('nhs-whiplash', 'Urgent advice', 'you have problems with walking or sitting upright', BACK_URGENT_NOTE),
    p('nhs-whiplash', 'Urgent advice', 'your hands, arms or legs feel weak', BACK_URGENT_NOTE),
    d('nhs-whiplash', 'Urgent advice', 'These symptoms could be caused by damage to the nerves in your neck or back.'),
  ],

  // ---------- 紧张型头痛 ----------
  'consideration/tensionHeadache/name': [d('nhs-tth', 'Page summary', 'Tension headaches are very common and many people get them.')],
  'consideration/tensionHeadache/supporting/0': [d('nhs-tth', 'Symptoms of a tension headache', 'pain on both sides of your head, face or neck')],
  'consideration/tensionHeadache/supporting/1': [d('nhs-tth', 'Symptoms of a tension headache', 'feeling like something is pressing on your head or being tightened around it')],
  'consideration/tensionHeadache/supporting/2': [
    d('nhs-tth', 'Causes of tension headaches', 'Common causes of tension headaches include:'),
    d('nhs-tth', 'Causes of tension headaches', 'sleep problems'),
    d('nhs-tth', 'Causes of tension headaches', 'caffeine'),
  ],
  // ================= 影像报告术语（阶段 3.5） =================

  'imaging/kMeniscusTear/meaning': [
    d('aaos-meniscus', 'Anatomy', 'Two wedge-shaped pieces of fibrocartilage act as shock absorbers between the femur and tibia.'),
    d('aaos-meniscus', 'Cause', 'The meniscus can tear from acute trauma or as the result of degenerative changes that happen over time.'),
  ],
  'imaging/kMeniscusTear/typical': [
    d('aaos-meniscus', 'Symptoms', 'Stiffness and swelling'),
    d('aaos-meniscus', 'Symptoms', 'Catching or locking of your knee'),
    d('aaos-meniscus', 'Symptoms', 'The sensation of your knee giving way'),
    d('aaos-meniscus', 'Symptoms', 'Inability to move your knee through its full range of motion'),
  ],
  'imaging/kMeniscusTear/grade/0': [
    d('aaos-meniscus', 'Treatment', 'The outer one-third of the meniscus has a rich blood supply.'),
    d('aaos-meniscus', 'Treatment', 'may heal on its own or can often be repaired with surgery'),
  ],
  'imaging/kMeniscusTear/grade/1': [
    d('aaos-meniscus', 'Treatment', 'the inner two-thirds of the meniscus lacks a significant blood supply'),
    d('aaos-meniscus', 'Treatment', 'zone with limited blood flow cannot heal'),
  ],
  'imaging/kCollateral/meaning': [
    d('aaos-collateral', 'Overview', 'Collateral ligament injuries involve stretching or tearing the ligaments on the sides of the knee.'),
    d('aaos-collateral', 'Overview', 'The medial collateral ligament (MCL), located on the inner side'),
    d('aaos-collateral', 'Overview', 'The lateral collateral ligament (LCL), located on the outer side'),
  ],
  'imaging/kCollateral/grade/0': [d('aaos-collateral', 'Classification of Collateral Ligament Tears', 'The ligament is mildly damaged. It has been slightly stretched but is still able to help keep the knee joint stable.')],
  'imaging/kCollateral/grade/1': [d('aaos-collateral', 'Classification of Collateral Ligament Tears', 'A Grade 2 sprain stretches the ligament to the point where it becomes loose. This is often referred to as a partial tear of the ligament.')],
  'imaging/kCollateral/grade/2': [
    d('aaos-collateral', 'Classification of Collateral Ligament Tears', 'This type of sprain is most commonly referred to as a complete tear of the ligament.'),
    d('aaos-collateral', 'Classification of Collateral Ligament Tears', 'The knee joint is unstable.'),
  ],
  'imaging/kOsteoarthritis/meaning': [
    d('aaos-knee-arthritis', 'Imaging Tests', 'X-rays of an arthritic knee may show a narrowing of the joint space, changes in the bone, and the formation of bone spurs (osteophytes).'),
    { support: 'direct', source: 'nice-ng226', locator: 'Recommendation 1.1.2', anchor: 'ng226-1_1_2', quote: 'Do not routinely use imaging to diagnose osteoarthritis unless there are atypical features' },
  ],
  'imaging/kOsteoarthritis/typical': [d('aaos-knee-arthritis', 'Osteoarthritis', 'Osteoarthritis usually develops slowly, and the pain it causes worsens over time.')],
  'imaging/kBakersCyst/meaning': [
    d('nhs-bakers', 'Page summary', "A Baker's cyst (popliteal cyst) is a fluid-filled lump at the back of the knee."),
    d('nhs-bakers', 'Causes', 'In adults they usually happen when another health condition causes damage to the knee joint'),
  ],
  'imaging/kBakersCyst/typical': [
    d('nhs-bakers', 'Symptoms', "The main symptom of a Baker's cyst is a soft lump at the back of the knee."),
    d('nhs-bakers', 'Symptoms', 'knee or leg pain'),
    d('nhs-bakers', 'Symptoms', 'tightness, stiffness or aching in your knee'),
    d('nhs-bakers', 'Symptoms', 'difficulty bending your knee'),
    d('nhs-bakers', 'Symptoms', 'Your symptoms may be worse after walking.'),
  ],
  'imaging/kPatellarTendonTear/meaning': [d('aaos-patellar', 'Anatomy', 'The patellar tendon attaches the bottom of the patella (kneecap) to the top of the tibia (shinbone).')],
  'imaging/kPatellarTendonTear/grade/0': [d('aaos-patellar', 'Types of Tears', 'Many tears do not completely disrupt the tendon.')],
  'imaging/kPatellarTendonTear/grade/1': [
    d('aaos-patellar', 'Types of Tears', 'When the patellar tendon is completely torn, the tendon is separated from the kneecap.'),
    d('aaos-patellar', 'Types of Tears', 'Without this attachment, you cannot straighten your knee.'),
  ],

  'imaging/kQuadTendonTear/meaning': [d('aaos-quad', 'Overview', 'It connects the quadriceps muscle to the top of the kneecap.')],
  'imaging/kQuadTendonTear/grade/0': [d('aaos-quad', 'Description', 'Many tears do not completely disrupt the tendon.')],
  'imaging/kQuadTendonTear/grade/1': [d('aaos-quad', 'Description', 'A complete tear will split the soft tissue into two pieces, or the tendon will completely separate from the bone.')],
  'imaging/kACL/meaning': [d('aaos-acl', 'Anatomy – Ligaments', 'The ACL runs diagonally in the middle of the knee. It prevents the tibia from sliding out in front of the femur and provides rotational stability to the knee.')],
  'imaging/kACL/typical': [
    d('aaos-acl', 'Symptoms of an ACL Tear', 'When you injure your anterior cruciate ligament, you might hear a popping noise, and you may feel your knee give out from under you.'),
    d('aaos-acl', 'Symptoms of an ACL Tear', 'Within 24 hours, your knee will swell.'),
  ],
  'imaging/kACL/grade/0': [
    d('aaos-acl', 'Description', 'Your doctor will use a magnetic resonance imaging (MRI) scan to see how much ligament damage there is.'),
    d('aaos-acl', 'Description', 'The ligament is mildly damaged. It has been slightly stretched but is still able to help keep the knee joint stable.'),
  ],
  'imaging/kACL/grade/1': [d('aaos-acl', 'Description', 'A Grade 2 sprain stretches the ligament to the point where it becomes loose. This is often referred to as a partial tear of the ligament.')],
  'imaging/kACL/grade/2': [
    d('aaos-acl', 'Description', 'This type of sprain is most commonly called a complete tear of the ligament.'),
    d('aaos-acl', 'Description', 'The ligament has been torn in half or pulled directly off the bone. The knee joint is unstable.'),
  ],
  'imaging/lbDiscHerniation/meaning': [
    d('aaos-hnp-low-back', 'Description', 'A herniated disk happens when the soft, jelly-like center of the disk pushes through the tough outer ring.'),
    d('nhs-slipped-disc', 'Page summary', "It's painful if it presses on nerves."),
    d('nass-bulge-herniation', 'What is the difference between a disc bulge and a herniation?', "a herniation was defined as a localized displacement of disc material involving 25% or less of the disc circumference"),
  ],
  'imaging/lbDiscHerniation/asymptomatic': [
    d('nhs-slipped-disc', 'Symptoms of a slipped disc', 'Not all slipped discs cause symptoms.'),
    d('nhs-slipped-disc', 'Symptoms of a slipped disc', 'Many people will never know they have slipped a disc.'),
    p('pubmed-brinjikji-2015', 'Abstract – Results', 'Disk protrusion prevalence increased from 29% of those 20 years of age to 43% of those 80 years of age.', BRINJIKJI_NOTE),
  ],
  'imaging/lbDiscHerniation/typical': [
    d('aaos-hnp-low-back', 'Symptoms', 'This is a sharp, often shooting pain that travels from the buttock down the back of one leg.'),
    d('aaos-hnp-low-back', 'Symptoms', 'Numbness or a tingling sensation in the leg and/or foot.'),
    d('aaos-hnp-low-back', 'Symptoms', 'Weakness in the leg and/or foot.'),
  ],
  'imaging/lbDegeneration/meaning': [
    d('aaos-low-back', 'Cause', 'Aging causes degenerative changes in the spine.'),
    d('aaos-low-back', 'Cause', 'These changes can start in our 30s'),
    d('nass-bulge-herniation', 'What is the difference between a disc bulge and a herniation?', "In a disc bulge, there is a greater than or equal to 25% generalized displacement of the disc"),
    d('nass-bulge-herniation', 'What is the difference between a disc bulge and a herniation?', "disc bulges are caused by normal wear and tear to the disc"),
  ],
  'imaging/lbDegeneration/asymptomatic': [
    d('nass-bulge-herniation', 'What is the difference between a disc bulge and a herniation?', "disc bulges are caused by normal wear and tear to the disc and are commonly seen in normal people who have no pain"),
    d('nass-bulge-herniation', 'What is the difference between a disc bulge and a herniation?', "even though disc bulges show larger portions of the disc abnormally displaced, they are less likely to be painful when compared to disc herniations"),
    d('aaos-lumbar-stenosis', 'Cause', 'By age 50, up to 95% of people have some wear and tear'),
    d('aaos-low-back', 'Cause', 'These aging-related changes do not keep most people from leading productive and generally pain-free lives.'),
    p('pubmed-brinjikji-2015', 'Abstract – Results', 'The prevalence of disk degeneration in asymptomatic individuals increased from 37% of 20-year-old individuals to 96% of 80-year-old individuals.', BRINJIKJI_NOTE),
    p('pubmed-brinjikji-2015', 'Abstract – Results', 'Disk bulge prevalence increased from 30% of those 20 years of age to 84% of those 80 years of age.', BRINJIKJI_NOTE),
  ],
  'imaging/lbAnnularTear/meaning': [d('aaos-low-back', 'Cause', 'Small tears to the outer part of the disk (annulus) sometimes occur with aging.')],
  'imaging/lbAnnularTear/asymptomatic': [
    d('aaos-low-back', 'Cause', 'Some people with disk tears have no pain at all.'),
    d('aaos-low-back', 'Cause', 'Others can have pain that lasts for weeks, months, or even longer.'),
    p('pubmed-brinjikji-2015', 'Abstract – Results', 'The prevalence of annular fissure increased from 19% of those 20 years of age to 29% of those 80 years of age.', BRINJIKJI_NOTE),
  ],
  'imaging/lbFacetArthritis/meaning': [
    d('aaos-low-back', 'Cause', 'With age, intervertebral disks begin to wear away and shrink.'),
    d('aaos-low-back', 'Cause', 'the small joints located between each vertebra on the back of the spine'),
    d('aaos-low-back', 'Cause', 'to rub against one another. Pain and stiffness result.'),
  ],
  'imaging/lbStenosis/meaning': [
    d('aaos-lumbar-stenosis', 'Cause', 'This wear and tear can make the space inside the spinal canal smaller.'),
    d('aaos-lumbar-stenosis', 'Cause', 'when it gets too tight, these nerves can be squeezed'),
  ],
  'imaging/lbStenosis/typical': [
    d('aaos-lumbar-stenosis', 'Symptoms', 'People with spinal stenosis often feel better when they lean forward or sit down.'),
    d('aaos-lumbar-stenosis', 'Symptoms', 'Standing up straight or walking usually make the pain worse.'),
    d('aaos-lumbar-stenosis', 'Symptoms', 'Numbness or tingling in buttocks or legs.'),
  ],
  'imaging/lbSpondylolisthesis/meaning': [d('nhs-spondylolisthesis', 'Page summary', 'Spondylolisthesis is where 1 of the bones in your spine, called a vertebra, slips forward.')],
  'imaging/lbSpondylolisthesis/asymptomatic': [d('nhs-spondylolisthesis', 'Symptoms', 'Spondylolisthesis does not always cause symptoms.')],
  'imaging/lbSpondylolisthesis/typical': [
    d('nhs-spondylolisthesis', 'Symptoms', 'pain in your lower back, often worse when standing or walking and relieved when sitting or bending forward'),
    d('nhs-spondylolisthesis', 'Symptoms', 'pain spreading to your bottom or thighs'),
  ],
  'imaging/lbCompressionFracture/meaning': [
    d('aaos-low-back', 'Cause', 'Vertebral compression fractures are a common cause of back pain in the elderly.'),
    d('aaos-low-back', 'Cause', 'In people with osteoporosis, minor trauma'),
  ],
  'imaging/lbCaudaCompression/meaning': [
    d('aaos-lumbar-stenosis', 'Symptoms', 'This rare condition is considered a medical emergency that requires prompt treatment.'),
    d('aaos-lumbar-stenosis', 'Symptoms', 'If the compression of the nerves is severe, you can experience numbness in your private area and lose control of your bowel and/or bladder function.'),
    d('aaos-lumbar-stenosis', 'Symptoms', 'You may also lose strength in your legs and not be able to walk.'),
    d('aaos-lumbar-stenosis', 'Symptoms', 'If these symptoms occur, you may need emergency surgery.'),
  ],

  'imaging/nDegeneration/meaning': [
    d('aaos-cervical-radiculopathy', 'Cause', 'As the disks in the spine age, they lose height and begin to bulge.'),
    d('aaos-cervical-radiculopathy', 'Cause', 'Degenerative changes in the disks are often called arthritis or spondylosis.'),
    d('nhs-cervical-spondylosis', 'Symptoms', 'Cervical spondylosis is a normal part of ageing and many people do not have any symptoms.'),
  ],
  'imaging/nDegeneration/asymptomatic': [
    d('nhs-cervical-spondylosis', 'Symptoms', 'Cervical spondylosis is a normal part of ageing and many people do not have any symptoms.'),
    d('aaos-cervical-radiculopathy', 'Cause', 'Nearly half of all people middle-aged and older have worn disks and pinched nerves that do not cause painful symptoms.'),
  ],
  'imaging/nDiscHerniation/meaning': [d('aaos-cervical-radiculopathy', 'Cause', 'When the herniated disk bulges out toward the spinal canal, it puts pressure on the sensitive nerve root, causing pain and weakness in the area the nerve supplies.')],
  'imaging/nDiscHerniation/asymptomatic': [d('aaos-cervical-radiculopathy', 'Cause', 'Nearly half of all people middle-aged and older have worn disks and pinched nerves that do not cause painful symptoms.')],
  'imaging/nDiscHerniation/typical': [
    d('aaos-cervical-radiculopathy', 'Symptoms', 'In most cases, the pain of cervical radiculopathy starts at the neck and travels down the arm in the area served by the damaged nerve.'),
    d('aaos-cervical-radiculopathy', 'Symptoms', 'in the fingers or hand, also known as paresthesia'),
  ],
  'imaging/nForaminalStenosis/meaning': [
    d('aaos-cervical-radiculopathy', 'Anatomy', 'Nerve roots branch out from the spinal cord through openings (called foramen) in the sides of the spinal vertebrae.'),
    d('aaos-cervical-radiculopathy', 'Imaging Tests', 'It can also reveal whether there is any narrowing of the foramen and damage to the disks.'),
    p('statpearls-cervical-radiculopathy', 'Pathophysiology', 'disc-osteophyte complexes, or facet joint hypertrophy reduce foraminal volume, leading to direct root compression', {
      zh: 'StatPearls 颈神经根病文献：骨赘增生或小关节肥大退变导致椎间孔容积减少，压迫单侧神经根引起放射痛，区别于中央椎管狭窄压迫脊髓',
      en: 'StatPearls Cervical Radiculopathy: osteophytes or facet hypertrophy reduce foraminal volume leading to direct root compression, distinct from central canal cord compression',
      ja: 'StatPearls 頸神経根症文献：骨棘や関節肥大が椎間孔の容積を減らし、神経根の直接圧迫と放散痛を引き起こす（脊髄が圧迫される中心性狭窄とは異なる）',
    }),
  ],
  'imaging/nCordCompression/meaning': [
    d('aaos-cervical-myelopathy', 'Overview', 'Cervical spondylotic myelopathy (CSM) is a neck condition that arises when the spinal cord becomes compressed'),
    d('aaos-cervical-myelopathy', 'Imaging Tests', 'An MRI scan can show spinal cord compression'),
  ],

  'consideration/tensionHeadache/against/0': [
    d('nhs-tth', 'Causes of tension headaches', 'Taking painkillers for headaches too often or for a long time can also cause headaches.'),
    d('nhs-tth', 'Causes of tension headaches', 'These are known as overuse or rebound headaches.'),
  ],
  // ---------- 2026-10-23：按 Codex 来源报告复核结论新增（audits/detail-map-2026-10-22/codex-source-review.md） ----------
  // 小关节关节病
  'consideration/facetArthropathy/name': [d('cc-facet-arthropathy', 'Overview', 'Facet arthropathy is arthritis in the small joints of your spine.')],
  'consideration/facetArthropathy/supporting/0': [
    p('cc-facet-arthropathy', 'Facet arthropathy symptoms', 'Pain near your spine is the main symptom.', {
      zh: '来源说疼痛在脊柱附近；本项目把它放在“脊柱两旁”子区域，来源未验证这一分区。',
      en: 'The source says the pain is near the spine; this project places it in the "either side of the spine" zone, which the source does not validate.',
      ja: '出典は痛みが背骨の近くにあると述べています。本プロジェクトはこれを「背骨の両わき」区域に置いており、出典がこの区分を検証したものではありません。',
    }),
    d('cc-facet-arthropathy', 'Facet arthropathy symptoms', 'It usually affects the area around the joint but can spread to nearby areas.'),
  ],
  'consideration/facetArthropathy/supporting/1': [
    d('cc-facet-arthropathy', 'Facet arthropathy symptoms', 'Aching or sharp pain'),
    d('cc-facet-arthropathy', 'Facet arthropathy symptoms', 'Pain that gets worse with extension and rotation'),
  ],
  'consideration/facetArthropathy/supporting/2': [
    d('cc-facet-arthropathy', 'Overview', 'It can lead to back or neck pain, stiffness and limited movement.'),
    d('cc-facet-arthropathy', 'Facet arthropathy symptoms', 'Tenderness when pressed'),
  ],
  'consideration/facetArthropathy/supporting/3': [
    d('cc-facet-arthropathy', 'Facet arthropathy causes', 'The most common reasons for this include: Age Injuries Joint overuse Overweight or obesity'),
    d('cc-facet-arthropathy', 'Facet arthropathy causes', 'Repetitive extension/twisting or poor lifting habits'),
  ],
  'consideration/facetArthropathy/against/0': [
    d('cc-facet-arthropathy', 'Complications of facet arthropathy', 'In rare cases, it may also cause spinal cord compression or cauda equina syndrome'),
    p('cc-facet-arthropathy', 'Complications of facet arthropathy', 'Symptoms of these conditions can include arm or leg weakness or problems with bowel and bladder control.', {
      zh: '“出现时按上方危险信号处理”是本项目的提示，指向同页已有出处的马尾综合征等危险信号。',
      en: '"Follow the warning signs above" is this project’s pointer to the cauda equina and related warning signs, which have their own sources.',
      ja: '「上の危険なサインに従う」は本プロジェクトの案内で、出典のある馬尾症候群などの危険なサインを指しています。',
    }),
  ],
  'consideration/facetArthropathy/test/0': [
    d('cc-facet-arthropathy', 'How doctors diagnose facet arthropathy', 'They’ll ask about your symptoms and medical history.'),
    d('cc-facet-arthropathy', 'How doctors diagnose facet arthropathy', 'they’ll press gently on your spine to find the source of pain'),
  ],
  'consideration/facetArthropathy/test/1': [
    d('cc-facet-arthropathy', 'How doctors diagnose facet arthropathy', 'your provider may inject a numbing medication into the nerves that supply the affected joint'),
    d('cc-facet-arthropathy', 'How doctors diagnose facet arthropathy', 'If your pain improves while the medication is active, it shows that facet arthropathy is the cause.'),
  ],
  'consideration/facetArthropathy/imaging': [
    d('cc-facet-arthropathy', 'How doctors diagnose facet arthropathy', 'To see the joints more clearly, they may order imaging tests, like a CT scan or MRI.'),
    d('cc-facet-arthropathy', 'Stages of facet arthropathy', 'Different providers use different grading systems.'),
  ],
  // 坐骨神经痛：只痛到臀部 / 大腿时的牵涉痛说明
  'consideration/sciatica/against/2': [
    p('pmc-neupsig-2023', 'Table 1 – Somatic-referred pain', 'Noxious stimulation of nerve endings in somatic structures (eg, discs, facet joints, muscles, tendons, ligaments, fascia, and bones', {
      zh: '来源是国际疼痛研究学会神经病理性疼痛特别兴趣组（NeuPSIG）工作组对腿痛类型的定义表；“单凭位置或性质不能区分、需要医生检查”是本项目据此给出的提示，不是诊断规则。',
      en: 'The source is the NeuPSIG working group’s table defining types of spine-related leg pain; "location or type of pain alone cannot tell them apart; a doctor needs to examine you" is this project’s advice based on it, not a diagnostic rule.',
      ja: '出典は NeuPSIG ワーキンググループによる脊椎関連の脚の痛みの種類の定義表です。「場所や痛みの性質だけでは区別できず、医師の診察が必要」は本プロジェクトがそこから導いた注意で、診断の基準ではありません。',
    }),
    d('pmc-neupsig-2023', 'Table 1 – Somatic-referred pain', 'Dull, aching, gnawing, and pressure'),
    d('pmc-neupsig-2023', 'Table 1 – Somatic-referred pain', 'Wide area, difficult to localise, and nondermatomal.'),
    d('pmc-neupsig-2023', 'Table 1 – Somatic-referred pain', 'Can be gluteal area, thigh, occasionally in lower leg, rarely in the foot'),
    d('pmc-neupsig-2023', 'Table 1 – Radicular pain', 'Lancinating, shocking, electric, burning, sharp'),
    d('pmc-neupsig-2023', 'Table 1 – Radicular pain', 'Pain radiating into the leg, in areas reminiscent of but not necessarily identical to dermatomes.'),
  ],
  // 颈神经根病：肩胛区（用于“两块肩胛骨之间”）
  'consideration/cervicalRadiculopathy/supporting/5': [
    p('msd-nerve-root', 'Symptoms of Common Radiculopathies by Cord Level – C7', 'Pain, paresthesias, and numbness in the shoulder blade and axilla, radiating to the middle finger', {
      zh: '来源按神经根节段列出症状；本项目不写节段，只说明肩胛区可能出现疼痛。来源未说明“两块肩胛骨之间”这一分区。',
      en: 'The source lists symptoms by nerve root level; this project does not give levels and only says pain can be felt around the shoulder blade. The source does not describe the "between the shoulder blades" zone.',
      ja: '出典は神経根のレベルごとに症状を挙げています。本プロジェクトはレベルを示さず、肩甲骨のあたりに痛みが出ることがあるとだけ述べています。出典は「肩甲骨の間」という区域を説明していません。',
    }),
    p('aapmr-cervical-radiculopathy', 'Physical examination – C5 Radiculopathy', 'pain in the medial scapular border and lateral upper arm', {
      zh: '同上：来源描述的是某一节段的典型表现；本项目只用它说明肩胛骨内侧缘可能疼痛。',
      en: 'As above: the source describes the typical pattern of one level; this project uses it only to say pain can be felt along the inner edge of the shoulder blade.',
      ja: '同上：出典はあるレベルの典型的な症状を述べており、本プロジェクトは肩甲骨の内側のふちに痛みが出ることがあると示すためだけに使っています。',
    }),
    d('aapmr-cervical-radiculopathy', 'Physical examination', 'pain referral patterns are highly variable from person to person'),
  ],
  // 颈源性头痛
  'consideration/cervicogenicHeadache/name': [d('cc-cervicogenic-headache', 'What is a cervicogenic headache?', 'A cervicogenic headache is head pain caused by a cervical spine (neck) issue.')],
  'consideration/cervicogenicHeadache/supporting/0': [
    d('cc-cervicogenic-headache', 'What are the symptoms of a cervicogenic headache?', 'One-sided head pain.'),
    d('cc-cervicogenic-headache', 'What are the symptoms of a cervicogenic headache?', 'It may start at the bottom of your head and radiate up one side or start at the back of your head and radiate to the front, behind your eyes.'),
  ],
  'consideration/cervicogenicHeadache/supporting/1': [
    d('cc-cervicogenic-headache', 'What are the symptoms of a cervicogenic headache?', 'Limited movement or range of motion in your neck.'),
    d('cc-cervicogenic-headache', 'What are the symptoms of a cervicogenic headache?', 'Your headache may get worse with neck movement.'),
  ],
  'consideration/cervicogenicHeadache/supporting/2': [d('cc-cervicogenic-headache', 'What are the symptoms of a cervicogenic headache?', 'You may or may not have neck pain at the same time as head pain.')],
  'consideration/cervicogenicHeadache/supporting/3': [d('cc-cervicogenic-headache', 'What causes a cervicogenic headache?', 'Common conditions potentially associated with cervicogenic headaches include')],
  'consideration/cervicogenicHeadache/against/0': [d('cc-cervicogenic-headache', 'How is a cervicogenic headache diagnosed?', 'symptoms can easily be mistaken for other types of headaches, like tension headaches or migraines')],
  'consideration/cervicogenicHeadache/against/1': [
    d('cc-cervicogenic-headache', 'Is a cervicogenic headache serious?', 'Some causes of a cervicogenic headache are serious.'),
    d('cc-cervicogenic-headache', 'Is a cervicogenic headache serious?', 'They may happen after an injury, like a broken bone in your neck'),
    d('cc-cervicogenic-headache', 'When should I see a healthcare provider?', 'Let your provider know right away if these headaches get worse or you experience other symptoms with headaches, like pain in another part of your body.'),
  ],
  'consideration/cervicogenicHeadache/test/0': [
    d('cc-cervicogenic-headache', 'How is a cervicogenic headache diagnosed?', 'the scan only looks at structure and not function or mobility and range of movement'),
    d('cc-cervicogenic-headache', 'How is a cervicogenic headache diagnosed?', 'Your provider will assess these factors by a manual (hands-on) examination.'),
  ],
  'consideration/cervicogenicHeadache/imaging': [
    d('cc-cervicogenic-headache', 'How is a cervicogenic headache diagnosed?', 'Your provider will offer tests to rule out conditions with similar symptoms.'),
    d('cc-cervicogenic-headache', 'How is a cervicogenic headache diagnosed?', 'an unremarkable scan doesn’t always rule out a potential cervicogenic contribution to your headache'),
  ],
  // 影像用语
  'imaging/kPCL/meaning': [
    d('aaos-pcl', 'Anatomy', 'The posterior cruciate ligament keeps the shinbone from moving backward too far.'),
    d('aaos-pcl', 'Anatomy', 'It is stronger than the anterior cruciate ligament and is injured far less often.'),
  ],
  'imaging/kPCL/typical': [
    d('aaos-pcl', 'Symptoms', 'Pain with swelling that occurs steadily and quickly after the injury'),
    d('aaos-pcl', 'Symptoms', 'Swelling that makes the knee stiff and may cause a limp'),
    d('aaos-pcl', 'Symptoms', 'Difficulty walking'),
    d('aaos-pcl', 'Symptoms', 'The knee feels unstable'),
  ],
  'imaging/kBoneMarrowEdema/meaning': [
    d('cc-bone-marrow-edema', 'What is bone marrow edema?', 'Bone marrow edema (BME) happens when fluid builds up in the soft tissue inside your bones (bone marrow).'),
    d('cc-bone-marrow-edema', 'What is bone marrow edema?', 'Certain health conditions, such as osteoarthritis or osteoporosis.'),
    d('cc-bone-marrow-edema', 'Overview', 'Underlying health conditions, injury or infection cause it.'),
  ],
  'imaging/kBoneMarrowEdema/asymptomatic': [
    d('cc-bone-marrow-edema', 'What is bone marrow edema?', 'Bone marrow edema is one of the most common findings during an MRI investigating another condition.'),
    d('cc-bone-marrow-edema', 'What are the types of bone marrow edema?', 'This type can be symptomatic or asymptomatic'),
  ],
  'imaging/kBoneMarrowEdema/typical': [d('cc-bone-marrow-edema', 'What is bone marrow edema?', 'BME may be very painful, but it usually goes away over time.')],
  'imaging/lbSchmorl/meaning': [
    p('pubmed-walters-1991', 'Abstract', 'The intraspongious herniation of intervertebral disk material into the endplate of a vertebral body', {
      zh: '这是一篇急性有症状病例报告的摘要，只用其中的定义句；不能据此推断许莫氏结节是否常见或是否引起疼痛。',
      en: 'This is the abstract of a report on an acute symptomatic case; only its definition is used. It cannot show how common Schmorl’s nodes are or whether they cause pain.',
      ja: '急性で症状のある症例報告の要旨で、定義の文だけを使っています。シュモール結節がどのくらい多いか、痛みの原因になるかはここからは判断できません。',
    }),
    d('pubmed-walters-1991', 'Abstract', 'Any process which weakens the cartilaginous endplate or the subchondral cancellous bone may predispose to the development of Schmorl’s nodes.'),
  ],
  'imaging/nStraightening/meaning': [
    d('pubmed-lippa-2017', 'Abstract', 'loss of cervical lordosis either under the form of a simple straightening of the spine or even an inversion of the normal curvature into a kyphosis'),
    p('pubmed-lippa-2017', 'Abstract', 'we are still far from making any definite statements', {
      zh: '来源是叙述性综述的摘要，提出“这一表现在多大程度上与症状有关”等问题，结论是目前还不能下定论；没有给出无症状人群中的比例。',
      en: 'The source is the abstract of a narrative review that asks, among other things, how far this finding contributes to symptoms, and concludes that no definite statements can yet be made; it gives no figures for people without symptoms.',
      ja: '出典は叙述的レビューの要旨で、この所見が症状にどの程度関係するかなどを問い、まだ結論は出せないとしています。症状のない人での割合は示していません。',
    }),
  ],
  // ---------- 2026-10-23：椎间盘形态用语（NASS）与 Modic 改变（Rahme 2008 综述） ----------
  'imaging/lbDiscHerniation/grade/0': [d('nass-bulge-herniation', 'What is the difference between a disc bulge and a herniation?', "In a protrusion the herniated disc material possesses a sizable connection to the disc space")],
  'imaging/lbDiscHerniation/grade/1': [
    d('nass-bulge-herniation', 'What is the difference between a disc bulge and a herniation?', "In an extrusion a large amount of disc material has extended beyond the disc space, connected only by a thin stalk"),
    d('nass-bulge-herniation', 'What is the difference between a disc bulge and a herniation?', "Importantly, these are descriptions of disc-shape and do not match-up with pain or severity levels."),
  ],
  'imaging/lbModic/meaning': [
    d('pmc-rahme-2008', 'Introduction', "Degenerative vertebral endplate and subchondral bone marrow changes were first noted on MR imaging"),
    d('pmc-rahme-2008', 'Abstract', "These changes are closely related to the normal degenerative process affecting the lumbar spine, and their prevalence increases with age."),
  ],
  'imaging/lbModic/asymptomatic': [
    d('pmc-rahme-2008', 'Epidemiology', "Modic changes are uncommon in asymptomatic individuals without DDD."),
    d('pmc-rahme-2008', 'Abstract', "their relation to segmental instability of the lumbar spine and to low back pain remain unclear"),
    d('pmc-rahme-2008', 'Abstract', "the significance of Modic vertebral endplate and marrow changes remains a matter of debate"),
  ],
  'imaging/lbModic/grade/0': [d('pmc-rahme-2008', 'Introduction', "were shown to represent bone marrow edema and inflammation")],
  'imaging/lbModic/grade/1': [d('pmc-rahme-2008', 'Introduction', "were associated with conversion of normal red hemopoietic bone marrow into yellow fatty marrow as a result of marrow ischemia")],
  'imaging/lbModic/grade/2': [d('pmc-rahme-2008', 'Introduction', "were thought to represent subchondral bone sclerosis")],
  'imaging/lbModic/grade/3': [d('pmc-rahme-2008', 'Introduction', "Mixed-type 1/2 and 2/3 Modic changes have also been reported, suggesting that these changes can convert from one type to another")],
  // ---------- 2026-10-25：StatPearls 权威文献补充（积液、枕下肌群、脊髓病排他、椎间孔狭窄） ----------
  'consideration/cervicalMyelopathy/against/1': [
    p('statpearls-cervical-radiculopathy', 'Differential Diagnosis', 'Axial neck pain typically presents as load-dependent discomfort localized to the neck, often exacerbated by movement or posture.', {
      zh: 'StatPearls 颈神经根病文献对轴性颈痛与脊髓病的鉴别：单纯轴性颈痛为颈部局限性负重酸痛，无手臂放射痛，无上运动神经元体征；脊髓病则常伴手部笨拙或步态不稳',
      en: 'StatPearls Cervical Radiculopathy differential notes that axial neck pain typically presents as load-dependent discomfort localized to the neck without arm radiation or upper motor neuron signs, whereas myelopathy features hand clumsiness or gait instability',
      ja: 'StatPearls 頸神経根症文献の鑑別要点：純粋な軸性頸部痛は首に限局した負荷依存性の痛みで腕への放散痛や上位運動ニューロン徴候がなく、脊髄症は手指の巧緻運動障害や歩行障害を伴う',
    }),
  ],
  'consideration/cervicogenicHeadache/supporting/4': [
    d('statpearls-suboccipital', 'Structure and Function', 'The 4 muscles have been implicated in the pathogenesis of cervicogenic headaches due to their connections with the dura mater.'),
  ],
  'imaging/kEffusion/meaning': [
    d('statpearls-knee-effusion', 'Introduction', 'A knee effusion refers to an abnormal fluid accumulation within the knee joint.'),
    p('statpearls-knee-effusion', 'Etiology', 'The most common cause of noninflammatory knee effusions of the knee, with synovial fluid WBC count typically less than 2000 cells/mL, is osteoarthritis.', {
      zh: 'StatPearls 膝关节积液病因：非炎症性积液最常见原因为骨关节炎；外伤（韧带半月板撕裂或骨折）与感染炎症也是常见原因',
      en: 'StatPearls Knee Effusion etiology: most common cause of noninflammatory effusion is osteoarthritis; trauma (ligament/meniscal tears, fractures) and infection/inflammation are also common',
      ja: 'StatPearls 膝関節水症の病因：非炎症性水症の最も多い原因は変形性膝関節症。外傷（靭帯・半月板損傷、骨折）や感染・炎症も原因となる',
    }),
  ],
  'imaging/kEffusion/typical': [
    d('statpearls-knee-effusion', 'Etiology', 'The condition often presents with knee swelling, pain, stiffness, and limited range of motion.'),
  ],
};
