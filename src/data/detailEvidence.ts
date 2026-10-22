// 精细地图逐条出处（2026-10-22，膝部）。键见 src/detail/logic.ts 的 detailCitationKeys()。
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

  // ---------- 子区域位置说明 ----------
  'zone/kneeAntPatella/hint': [p('aaos-pfp', 'Overview', 'pain in the front of the knee and around the patella, or kneecap', HINT_NOTE)],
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
  'zone/kneePopliteal/seeDoctor/0': [
    d('nhs-bakers', 'Urgent advice', 'pain or swelling in your leg that suddenly gets worse'),
    d('nhs-bakers', 'Urgent advice', 'swelling, bruising and warm skin on your leg'),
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
  'consideration/pfps/against/0': [p('nhs-knee', 'Knee pain after an injury', 'Unstable, gives way when you try to stand, unable to straighten, may hear a popping sound during injury', CONTRAST_NOTE)],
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
    d('aaos-patellar', 'Imaging Tests', 'Complete tears can often be identified with these X-rays alone.'),
    d('aaos-patellar', 'Imaging Tests', 'The MRI can show the amount of tendon torn and the location of the tear.'),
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
};
