// 逐条证据溯源：为 guidance.ts 每条建议、用药安全的每个要点标注出处；危险信号见 redFlagEvidence.ts，练习见 exerciseEvidence.ts。
//
// 规则（2026-10-20 建立）：
// - 网页来源必须是全球可直接打开的原文页；quote 为原文逐字摘录（来源语言），
//   链接据此生成文本片段，点击后直接滚动并高亮到该句。
//   NICE CKS 只对英国 IP 开放，不作为逐条出处。
// - 2026-10-21 起不再使用 NotebookLM 中的书籍来源；只用可直接打开的网页（含 OpenStax 开放教材网页版）。
// - support 如实标注：直接支持、部分支持（note 写差异）、只到指南级别、未找到出处。
//   不得为了“有出处”而放宽：一般原则不能证明具体天数、阈值或年龄界限。
// - 修改后运行 npm test（结构校验）和 npm run verify:evidence（联网逐句核对原文）。
import type { Citation, EvidenceSource, GuidanceGroupId, L } from './types';

export const SOURCES: EvidenceSource[] = [
  // ---- NHS（英国国家医疗服务体系，患者版）----
  { kind: 'web', id: 'nhs-neck', title: 'Neck pain', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/neck-pain/', date: 'reviewed 27 April 2023' },
  { kind: 'web', id: 'nhs-tth', title: 'Tension headaches', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/tension-headaches/' },
  { kind: 'web', id: 'nhs-shoulder', title: 'Shoulder pain', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/shoulder-pain/', date: 'reviewed 22 May 2023' },
  { kind: 'web', id: 'nhs-tennis', title: 'Tennis elbow', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/tennis-elbow/', date: 'reviewed 31 May 2024' },
  { kind: 'web', id: 'nhs-cts', title: 'Carpal tunnel syndrome', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/carpal-tunnel-syndrome/', date: 'reviewed 17 April 2024' },
  { kind: 'web', id: 'nhs-chest', title: 'Chest pain', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/chest-pain/', date: 'reviewed 8 August 2023' },
  { kind: 'web', id: 'nhs-stomach', title: 'Stomach ache', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/stomach-ache/', date: 'reviewed 26 May 2023' },
  { kind: 'web', id: 'nhs-sprains', title: 'Sprains and strains', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/sprains-and-strains/', date: 'reviewed 23 April 2024' },
  { kind: 'web', id: 'nhs-back', title: 'Back pain', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/back-pain/', date: 'reviewed 5 March 2026' },
  { kind: 'web', id: 'nhs-hip', title: 'Hip pain in adults', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/hip-pain/', date: 'reviewed 20 November 2025' },
  { kind: 'web', id: 'nhs-hamstring', title: 'Hamstring injury', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/hamstring-injury/', date: 'reviewed 28 July 2025' },
  { kind: 'web', id: 'nhs-knee', title: 'Knee pain', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/knee-pain/', date: 'reviewed 21 December 2023' },
  { kind: 'web', id: 'nhs-oa-treatment', title: 'Osteoarthritis – Treatment', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/osteoarthritis/treatment/' },
  { kind: 'web', id: 'nhs-plantar', title: 'Plantar fasciitis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/plantar-fasciitis/', date: 'reviewed 14 February 2025' },
  { kind: 'web', id: 'nhs-shin', title: 'Shin splints', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/shin-splints/', date: 'reviewed 9 February 2023' },
  { kind: 'web', id: 'nhs-pad', title: 'Peripheral arterial disease (PAD)', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/peripheral-arterial-disease-pad/', date: 'reviewed 10 April 2026' },
  { kind: 'web', id: 'nhs-ibuprofen', title: 'Ibuprofen for adults', publisher: 'NHS', url: 'https://www.nhs.uk/medicines/ibuprofen-for-adults/' },
  { kind: 'web', id: 'nhs-paracetamol', title: 'Paracetamol for adults', publisher: 'NHS', url: 'https://www.nhs.uk/medicines/paracetamol-for-adults/' },
  { kind: 'web', id: 'nhsinform-nsaids', title: 'Non-steroidal anti-inflammatory drugs (NSAIDs)', publisher: 'NHS inform (Scotland)', url: 'https://www.nhsinform.scot/tests-and-treatments/medicines-and-medical-aids/types-of-medicine/nsaids/' },
  // ---- 指南与监管机构 ----
  { kind: 'web', id: 'nice-cg150', title: 'Headaches in over 12s: diagnosis and management (CG150) – Recommendations', publisher: 'NICE', url: 'https://www.nice.org.uk/guidance/cg150/chapter/recommendations' },
  { kind: 'web', id: 'nice-ng59', title: 'Low back pain and sciatica in over 16s (NG59) – Recommendations', publisher: 'NICE', url: 'https://www.nice.org.uk/guidance/ng59/chapter/recommendations' },
  { kind: 'web', id: 'nice-ng226', title: 'Osteoarthritis in over 16s (NG226) – Recommendations', publisher: 'NICE', url: 'https://www.nice.org.uk/guidance/ng226/chapter/recommendations' },
  { kind: 'web', id: 'mhra-fq', title: 'Fluoroquinolone antibiotics: must now only be prescribed when other commonly recommended antibiotics are inappropriate', publisher: 'MHRA Drug Safety Update', url: 'https://www.gov.uk/drug-safety-update/fluoroquinolone-antibiotics-must-now-only-be-prescribed-when-other-commonly-recommended-antibiotics-are-inappropriate', date: '2024' },
  { kind: 'web', id: 'fda-nsaid-pregnancy', title: 'FDA recommends avoiding use of NSAIDs in pregnancy at 20 weeks or later because they can result in low amniotic fluid', publisher: 'U.S. FDA', url: 'https://www.fda.gov/drugs/drug-safety-and-availability/fda-recommends-avoiding-use-nsaids-pregnancy-20-weeks-or-later-because-they-can-result-low-amniotic', date: '15 October 2020' },
  { kind: 'web', id: 'aaos-plantar', title: 'Plantar Fasciitis and Bone Spurs', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/plantar-fasciitis-and-bone-spurs/' },
  { kind: 'web', id: 'aaos-ankle', title: 'Sprained Ankle', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/sprained-ankle/' },
  { kind: 'web', id: 'aaos-shin', title: 'Shin Splints', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/shin-splints/' },
  // ---- 研究与指南（PubMed 摘要页 / PMC 全文）----
  { kind: 'web', id: 'acp-lbp-2017', title: 'Qaseem A et al. Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians. Ann Intern Med 2017;166:514-30', publisher: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/28192789/' },
  { kind: 'web', id: 'efns-tth-2010', title: 'Bendtsen L et al. EFNS guideline on the treatment of tension-type headache. Eur J Neurol 2010;17:1318-25', publisher: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/20482606/' },
  { kind: 'web', id: 'lewis-2016', title: 'Lewis J. Rotator cuff related shoulder pain: Assessment, management and uncertainties. Man Ther 2016;23:57-68', publisher: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/27083390/' },
  { kind: 'web', id: 'coombes-2013', title: 'Coombes BK et al. Effect of corticosteroid injection, physiotherapy, or both on clinical outcomes in patients with unilateral lateral epicondylalgia: a randomized controlled trial. JAMA 2013;309:461-9', publisher: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/23385272/' },
  { kind: 'web', id: 'leap-2018', title: 'Mellor R et al. Education plus exercise versus corticosteroid injection use versus a wait and see approach on global outcome and pain from gluteal tendinopathy (LEAP). BMJ 2018;361:k1662', publisher: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/29720374/' },
  { kind: 'web', id: 'holmich-1999', title: 'Hölmich P et al. Effectiveness of active physical training as treatment for long-standing adductor-related groin pain in athletes: randomised trial. Lancet 1999;353:439-43', publisher: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/9989713/' },
  { kind: 'web', id: 'pfp-consensus-2016', title: 'Crossley KM et al. 2016 Patellofemoral pain consensus statement, part 2: recommended physical interventions. Br J Sports Med 2016;50:844-52', publisher: 'PubMed Central (full text)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4975825/' },
  { kind: 'web', id: 'jospt-pfp-2019', title: 'Willy RW et al. Patellofemoral Pain: Clinical Practice Guidelines (JOSPT 2019;49(9):CPG1-CPG95)', publisher: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/31475628/' },
  { kind: 'web', id: 'alfredson-1998', title: 'Alfredson H et al. Heavy-load eccentric calf muscle training for the treatment of chronic Achilles tendinosis. Am J Sports Med 1998;26:360-6', publisher: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/9617396/' },
  // ---- 只能定位到整份指南（原文页面有机器人验证）----
  { kind: 'web', id: 'jospt-neck-2017', title: 'Blanpied PR et al. Neck Pain: Revision 2017 (JOSPT CPG)', publisher: 'JOSPT', url: 'https://www.jospt.org/doi/10.2519/jospt.2017.0302', access: 'botCheck' },
  { kind: 'web', id: 'jospt-elbow-2022', title: 'Lucado AM et al. Lateral Elbow Pain and Muscle Function Impairments (JOSPT CPG 2022)', publisher: 'JOSPT', url: 'https://www.jospt.org/doi/10.2519/jospt.2022.0302', access: 'botCheck' },
  { kind: 'web', id: 'jospt-achilles-2024', title: 'Chimenti RL et al. Midportion Achilles Tendinopathy Revision 2024 (JOSPT CPG)', publisher: 'JOSPT', url: 'https://www.jospt.org/doi/10.2519/jospt.2024.0302', access: 'botCheck' },
  { kind: 'web', id: 'jospt-ankle-2021', title: 'Martin RL et al. Lateral Ankle Ligament Sprains Revision 2021 (JOSPT CPG)', publisher: 'JOSPT', url: 'https://www.jospt.org/doi/10.2519/jospt.2021.0302', access: 'botCheck' },
  { kind: 'web', id: 'peace-love-2020', title: 'Dubois B, Esculier JF. Soft-tissue injuries simply need PEACE and LOVE. Br J Sports Med 2020;54:72-3', publisher: 'BJSM', url: 'https://bjsm.bmj.com/content/54/2/72', access: 'botCheck' },
  // ---- 危险信号（redFlagEvidence.ts）----
  { kind: 'web', id: 'nhs-stroke', title: 'Stroke – Symptoms', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/stroke/symptoms/' },
  { kind: 'web', id: 'nhs-sah', title: 'Subarachnoid haemorrhage', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/subarachnoid-haemorrhage/' },
  { kind: 'web', id: 'nhs-meningitis', title: 'Meningitis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/meningitis/' },
  { kind: 'web', id: 'nhs-pe', title: 'Pulmonary embolism', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/pulmonary-embolism/' },
  { kind: 'web', id: 'nhs-nf', title: 'Necrotising fasciitis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/necrotising-fasciitis/' },
  { kind: 'web', id: 'nhs-cellulitis', title: 'Cellulitis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/cellulitis/' },
  { kind: 'web', id: 'nhs-septic', title: 'Septic arthritis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/septic-arthritis/' },
  { kind: 'web', id: 'nhs-head-injury', title: 'Head injury and concussion', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/head-injury-and-concussion/', date: 'reviewed 29 May 2025' },
  { kind: 'web', id: 'nhs-glaucoma', title: 'Glaucoma', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/glaucoma/' },
  { kind: 'web', id: 'nhs-gca', title: 'Temporal arteritis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/temporal-arteritis/' },
  { kind: 'web', id: 'nhs-epiglottitis', title: 'Epiglottitis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/epiglottitis/' },
  { kind: 'web', id: 'nhs-tonsillitis', title: 'Tonsillitis (including quinsy)', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/tonsillitis/' },
  { kind: 'web', id: 'nhs-angina', title: 'Angina', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/angina/' },
  { kind: 'web', id: 'nhs-aaa', title: 'Abdominal aortic aneurysm', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/abdominal-aortic-aneurysm/' },
  { kind: 'web', id: 'nhs-dislocated-shoulder', title: 'Dislocated shoulder', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/dislocated-shoulder/' },
  { kind: 'web', id: 'nhs-broken-wrist', title: 'Broken arm or wrist', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/broken-arm-or-wrist/' },
  { kind: 'web', id: 'nhs-broken-ankle', title: 'Broken ankle', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/broken-ankle/' },
  { kind: 'web', id: 'nhs-broken-hip', title: 'Broken hip', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/broken-hip/' },
  { kind: 'web', id: 'nhs-bites', title: 'Animal and human bites', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/animal-and-human-bites/' },
  { kind: 'web', id: 'nhs-gallstones', title: 'Gallstones', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/gallstones/' },
  { kind: 'web', id: 'nhs-kidney-infection', title: 'Kidney infection', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/kidney-infection/' },
  { kind: 'web', id: 'nhs-kidney-stones', title: 'Kidney stones', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/kidney-stones/' },
  { kind: 'web', id: 'nhs-shingles', title: 'Shingles', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/shingles/' },
  { kind: 'web', id: 'nhs-ectopic', title: 'Ectopic pregnancy', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/' },
  { kind: 'web', id: 'nhs-baby-movements', title: 'Your baby’s movements', publisher: 'NHS', url: 'https://www.nhs.uk/pregnancy/keeping-well/your-babys-movements/' },
  { kind: 'web', id: 'nhs-preeclampsia', title: 'Pre-eclampsia', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/pre-eclampsia/' },
  { kind: 'web', id: 'nhs-appendicitis', title: 'Appendicitis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/appendicitis/' },
  { kind: 'web', id: 'nhs-hernia', title: 'Hernia', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/hernia/' },
  { kind: 'web', id: 'nhs-testicle-pain', title: 'Testicle pain', publisher: 'NHS', url: 'https://www.nhs.uk/symptoms/testicle-pain/' },
  { kind: 'web', id: 'nhs-ovarian-cyst', title: 'Ovarian cyst', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/ovarian-cyst/' },
  { kind: 'web', id: 'nhs-dvt', title: 'DVT (deep vein thrombosis)', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' },
  { kind: 'web', id: 'nhs-compartment', title: 'Compartment syndrome', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/compartment-syndrome/' },
  { kind: 'web', id: 'nice-ng232', title: 'Head injury: assessment and early management (NG232) – Recommendations', publisher: 'NICE', url: 'https://www.nice.org.uk/guidance/ng232/chapter/Recommendations' },
  { kind: 'web', id: 'nice-ng234', title: 'Spinal metastases and metastatic spinal cord compression (NG234) – Recommendations', publisher: 'NICE', url: 'https://www.nice.org.uk/guidance/ng234/chapter/Recommendations' },
  { kind: 'web', id: 'nice-ng19', title: 'Diabetic foot problems: prevention and management (NG19) – Recommendations', publisher: 'NICE', url: 'https://www.nice.org.uk/guidance/ng19/chapter/Recommendations' },
  { kind: 'web', id: 'medlineplus-rhabdo', title: 'Rhabdomyolysis', publisher: 'MedlinePlus (U.S. National Library of Medicine)', url: 'https://medlineplus.gov/ency/article/000473.htm' },
  { kind: 'web', id: 'medlineplus-dissection', title: 'Aortic dissection', publisher: 'MedlinePlus (U.S. National Library of Medicine)', url: 'https://medlineplus.gov/ency/article/000181.htm' },
  { kind: 'web', id: 'medlineplus-torsion', title: 'Testicular torsion', publisher: 'MedlinePlus (U.S. National Library of Medicine)', url: 'https://medlineplus.gov/ency/article/000517.htm' },
  { kind: 'web', id: 'aaos-rotator-cuff', title: 'Rotator Cuff Tears', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/diseases--conditions/rotator-cuff-tears/' },
  { kind: 'web', id: 'aaos-biceps-elbow', title: 'Biceps Tendon Tear at the Elbow', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/diseases--conditions/biceps-tendon-tear-at-the-elbow/' },
  { kind: 'web', id: 'aaos-scaphoid', title: 'Scaphoid Fracture of the Wrist', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/diseases--conditions/scaphoid-fracture-of-the-wrist/' },
  { kind: 'web', id: 'aaos-scfe', title: 'Slipped Capital Femoral Epiphysis (SCFE)', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/diseases--conditions/slipped-capital-femoral-epiphysis-scfe/' },
  { kind: 'web', id: 'aaos-compartment', title: 'Compartment Syndrome', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/diseases--conditions/compartment-syndrome/' },
  { kind: 'web', id: 'aaos-achilles', title: 'Achilles Tendon Rupture (Tear)', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/diseases--conditions/achilles-tendon-rupture-tear/' },
  { kind: 'web', id: 'aaos-stress', title: 'Stress Fractures', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/diseases--conditions/stress-fractures/' },
  // ---- 练习出处（见 exerciseEvidence.ts）：患者版练习页与 NHS 医院理疗讲义 ----
  { kind: 'web', id: 'nhsinform-ex-neck', title: 'Exercises for neck problems', publisher: 'NHS inform (Scotland)', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-neck-problems/' },
  { kind: 'web', id: 'nhsinform-ex-back', title: 'Exercises to help with back pain', publisher: 'NHS inform (Scotland)', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-back-pain/' },
  { kind: 'web', id: 'nhsinform-ex-shoulder', title: 'Exercises for shoulder problems', publisher: 'NHS inform (Scotland)', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/arm-shoulder-and-hand-problems-and-conditions/exercises-for-shoulder-problems/' },
  { kind: 'web', id: 'nhsinform-ex-tennis', title: 'Exercises to help with tennis elbow', publisher: 'NHS inform (Scotland)', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/arm-shoulder-and-hand-problems-and-conditions/exercises-for-tennis-elbow' },
  { kind: 'web', id: 'nhsinform-ex-golfers', title: 'Exercises to help with golfers elbow', publisher: 'NHS inform (Scotland)', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/arm-shoulder-and-hand-problems-and-conditions/exercises-for-golfers-elbow' },
  { kind: 'web', id: 'nhsinform-ex-hip', title: 'Exercises for hip problems', publisher: 'NHS inform (Scotland)', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-hip-problems/' },
  { kind: 'web', id: 'nhsinform-ex-knee', title: 'Exercises for knee problems', publisher: 'NHS inform (Scotland)', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-knee-problems/' },
  { kind: 'web', id: 'nhsinform-ex-ankle', title: 'Exercises to help with ankle pain', publisher: 'NHS inform (Scotland)', url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-ankle-pain/' },
  { kind: 'web', id: 'nhs-ex-flexibility', title: 'Flexibility exercises', publisher: 'NHS', url: 'https://www.nhs.uk/live-well/exercise/flexibility-exercises/', date: 'reviewed 20 November 2023' },
  { kind: 'web', id: 'nhs-ex-strength', title: 'Strength exercises', publisher: 'NHS', url: 'https://www.nhs.uk/live-well/exercise/strength-exercises/', date: 'reviewed 28 February 2024' },
  { kind: 'web', id: 'nhs-ex-balance', title: 'Balance exercises', publisher: 'NHS', url: 'https://www.nhs.uk/live-well/exercise/balance-exercises/', date: 'reviewed 7 November 2023' },
  { kind: 'web', id: 'nhs-ex-cooldown', title: 'How to stretch after exercising', publisher: 'NHS', url: 'https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising/', date: 'reviewed 16 March 2026' },
  { kind: 'web', id: 'nhs-walking', title: 'Walking for health', publisher: 'NHS', url: 'https://www.nhs.uk/live-well/exercise/walking-for-health/' },
  { kind: 'web', id: 'nhs-activity-adults', title: 'Physical activity guidelines for adults aged 19 to 64', publisher: 'NHS', url: 'https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/' },
  { kind: 'web', id: 'nhs-tmd', title: 'Temporomandibular disorder (TMD)', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/', date: 'reviewed 20 June 2023' },
  { kind: 'web', id: 'nhs-knee-replacement-alt', title: 'Knee replacement – Alternatives', publisher: 'NHS', url: 'https://www.nhs.uk/tests-and-treatments/knee-replacement/alternatives/' },
  { kind: 'web', id: 'aaos-prog-shoulder', title: 'Rotator Cuff and Shoulder Conditioning Program', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/recovery/rotator-cuff-and-shoulder-conditioning-program/' },
  { kind: 'web', id: 'aaos-prog-knee', title: 'Knee Conditioning Program', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/recovery/knee-conditioning-program/' },
  { kind: 'web', id: 'aaos-prog-hip', title: 'Hip Conditioning Program', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/recovery/hip-conditioning-program/' },
  { kind: 'web', id: 'aaos-prog-foot', title: 'Foot and Ankle Conditioning Program', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/recovery/foot-and-ankle-conditioning-program/' },
  { kind: 'web', id: 'aaos-prog-spine', title: 'Spine Conditioning Program', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/recovery/spine-conditioning-program' },
  { kind: 'web', id: 'aaos-achilles-tendinitis', title: 'Achilles Tendinitis', publisher: 'AAOS OrthoInfo', url: 'https://www.orthoinfo.org/diseases--conditions/achilles-tendinitis/' },
  { kind: 'web', id: 'cuh-neck', title: 'Neck exercises and advice', publisher: "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)", url: 'https://www.cuh.nhs.uk/patient-information/neck-exercises-and-advice/' },
  { kind: 'web', id: 'cuh-thoracic', title: 'Thoracic spine exercises', publisher: "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)", url: 'https://www.cuh.nhs.uk/patient-information/thoracic-spine-exercises/', date: 'approved 16 July 2024' },
  { kind: 'web', id: 'cuh-back-mobility', title: 'Back mobility exercises', publisher: "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)", url: 'https://www.cuh.nhs.uk/patient-information/back-mobility-exercises/' },
  { kind: 'web', id: 'cuh-shoulder-strength', title: 'Shoulder strengthening exercises', publisher: "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)", url: 'https://www.cuh.nhs.uk/patient-information/shoulder-strengthening-exercises/' },
  { kind: 'web', id: 'cuh-hip-stretches', title: 'Stretches for the hip', publisher: "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)", url: 'https://www.cuh.nhs.uk/patient-information/stretches-for-the-hip/' },
  { kind: 'web', id: 'cuh-hip-strength', title: 'Hip strengthening exercises', publisher: "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)", url: 'https://www.cuh.nhs.uk/patient-information/hip-strengthening-exercises/' },
  { kind: 'web', id: 'cuh-pfp', title: 'Patello femoral syndrome (anterior knee pain or chondromalacia patella)', publisher: "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)", url: 'https://www.cuh.nhs.uk/patient-information/patello-femoral-syndrome-anterior-knee-pain-or-chondromalacia-patella/' },
  { kind: 'web', id: 'cuh-ankle-injury', title: 'Caring for your ankle injury', publisher: 'Cambridge University Hospitals NHS FT', url: 'https://www.cuh.nhs.uk/patient-information/caring-for-your-ankle-injury/' },
  { kind: 'web', id: 'cuh-early-knee', title: 'Early knee exercises videos (with transcripts)', publisher: "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)", url: 'https://www.cuh.nhs.uk/our-services/physiotherapy-outpatients/outpatient-physio-resources/resources/knee/early-knee-exercises/' },
  // ---- 肌肉卡片（2026-10-21）----
  { kind: 'web', id: 'hse-dse-posture', title: 'Good posture when using display screen equipment', publisher: 'UK Health and Safety Executive (HSE)', url: 'https://www.hse.gov.uk/msd/dse/good-posture.htm' },
  { kind: 'web', id: 'hse-dse-breaks', title: 'Work routine and breaks (display screen equipment)', publisher: 'UK Health and Safety Executive (HSE)', url: 'https://www.hse.gov.uk/msd/dse/work-routine.htm' },
  { kind: 'web', id: 'hse-handling', title: 'Good handling technique', publisher: 'UK Health and Safety Executive (HSE)', url: 'https://www.hse.gov.uk/msd/manual-handling/good-handling-technique.htm' },
  { kind: 'web', id: 'nhs-teeth-grinding', title: 'Teeth grinding (bruxism)', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/teeth-grinding/', date: 'reviewed 8 April 2026' },
  { kind: 'web', id: 'nhs-cough', title: 'Cough', publisher: 'NHS', url: 'https://www.nhs.uk/symptoms/cough/' },
  { kind: 'web', id: 'nhs-headaches', title: 'Headaches', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/headaches/' },
  { kind: 'web', id: 'nhs-leg-cramps', title: 'Leg cramps', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/leg-cramps/' },
  { kind: 'web', id: 'nhs-running-injuries', title: 'Knee pain and other running injuries', publisher: 'NHS', url: 'https://www.nhs.uk/live-well/exercise/running-and-aerobic-exercises/knee-pain-and-other-running-injuries/' },
  { kind: 'web', id: 'aaos-impingement', title: 'Shoulder Impingement/Rotator Cuff Tendinitis', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/shoulder-impingementrotator-cuff-tendinitis/' },
  { kind: 'web', id: 'aaos-tennis', title: 'Tennis Elbow (Lateral Epicondylitis)', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/tennis-elbow-lateral-epicondylitis/' },
  { kind: 'web', id: 'aaos-soft-tissue', title: 'Sprains, Strains, and Other Soft-Tissue Injuries', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/sprains-strains-and-other-soft-tissue-injuries/' },
  { kind: 'web', id: 'aaos-low-back', title: 'Low Back Pain', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/low-back-pain/' },
  { kind: 'web', id: 'aaos-hip-bursitis', title: 'Hip Bursitis', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/hip-bursitis/' },
  { kind: 'web', id: 'aaos-pfp', title: 'Patellofemoral Pain Syndrome', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/patellofemoral-pain-syndrome/' },
  { kind: 'web', id: 'aaos-hamstring', title: 'Hamstring Muscle Injuries', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/hamstring-muscle-injuries/' },
  { kind: 'web', id: 'aaos-thigh-strain', title: 'Muscle Strains in the Thigh', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/muscle-strains-in-the-thigh/' },
  // ---- 界面文字与部位提示（2026-10-21）----
  { kind: 'web', id: 'aaos-cervical-radiculopathy', title: 'Cervical Radiculopathy (Pinched Nerve)', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/cervical-radiculopathy-pinched-nerve/' },
  { kind: 'web', id: 'aaos-dequervain', title: 'De Quervain\'s Tendinosis', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/de-quervains-tendinosis/' },
  { kind: 'web', id: 'aaos-fai', title: 'Femoroacetabular Impingement', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/femoroacetabular-impingement/' },
  { kind: 'web', id: 'aaos-meniscus', title: 'Meniscus Tears', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/meniscus-tears/' },
  { kind: 'web', id: 'aaos-patellar', title: 'Patellar Tendon Tear', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/patellar-tendon-tear/' },
  { kind: 'web', id: 'aaos-stress-foot', title: 'Stress Fractures of the Foot and Ankle', publisher: 'AAOS OrthoInfo', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/stress-fractures-of-the-foot-and-ankle/' },
  { kind: 'web', id: 'ec-112', title: '112 – the EU’s emergency phone number', publisher: 'European Commission', url: 'https://digital-strategy.ec.europa.eu/en/policies/112' },
  { kind: 'web', id: 'govuk-australia-help', title: 'Australia travel advice – Getting help', publisher: 'GOV.UK (Foreign, Commonwealth & Development Office)', url: 'https://www.gov.uk/foreign-travel-advice/australia/getting-help' },
  { kind: 'web', id: 'govuk-canada-help', title: 'Canada travel advice – Getting help', publisher: 'GOV.UK (Foreign, Commonwealth & Development Office)', url: 'https://www.gov.uk/foreign-travel-advice/canada/getting-help' },
  { kind: 'web', id: 'govuk-china-help', title: 'China travel advice – Getting help', publisher: 'GOV.UK (Foreign, Commonwealth & Development Office)', url: 'https://www.gov.uk/foreign-travel-advice/china/getting-help' },
  { kind: 'web', id: 'govuk-hongkong-help', title: 'Hong Kong travel advice – Getting help', publisher: 'GOV.UK (Foreign, Commonwealth & Development Office)', url: 'https://www.gov.uk/foreign-travel-advice/hong-kong/getting-help' },
  { kind: 'web', id: 'govuk-india-help', title: 'India travel advice – Getting help', publisher: 'GOV.UK (Foreign, Commonwealth & Development Office)', url: 'https://www.gov.uk/foreign-travel-advice/india/getting-help' },
  { kind: 'web', id: 'govuk-japan-help', title: 'Japan travel advice – Getting help', publisher: 'GOV.UK (Foreign, Commonwealth & Development Office)', url: 'https://www.gov.uk/foreign-travel-advice/japan/getting-help' },
  { kind: 'web', id: 'govuk-macao-help', title: 'Macao travel advice – Getting help', publisher: 'GOV.UK (Foreign, Commonwealth & Development Office)', url: 'https://www.gov.uk/foreign-travel-advice/macao/getting-help' },
  { kind: 'web', id: 'govuk-taiwan-help', title: 'Taiwan travel advice – Getting help', publisher: 'GOV.UK (Foreign, Commonwealth & Development Office)', url: 'https://www.gov.uk/foreign-travel-advice/taiwan/getting-help' },
  { kind: 'web', id: 'govuk-usa-help', title: 'USA travel advice – Getting help', publisher: 'GOV.UK (Foreign, Commonwealth & Development Office)', url: 'https://www.gov.uk/foreign-travel-advice/usa/getting-help' },
  { kind: 'web', id: 'nhs-999', title: 'When to call 999', publisher: 'NHS', url: 'https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-call-999/' },
  { kind: 'web', id: 'nhs-ae', title: 'When to go to A&E', publisher: 'NHS', url: 'https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-go-to-ae/' },
  { kind: 'web', id: 'nhs-arthritis', title: 'Arthritis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/arthritis/' },
  { kind: 'web', id: 'nhs-as', title: 'Ankylosing spondylitis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/ankylosing-spondylitis/' },
  { kind: 'web', id: 'nhs-bakers', title: 'Baker\'s cyst', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/bakers-cyst/' },
  { kind: 'web', id: 'nhs-bursitis', title: 'Bursitis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/bursitis/' },
  { kind: 'web', id: 'nhs-chronic-pain', title: 'Ways to manage chronic pain', publisher: 'NHS', url: 'https://www.nhs.uk/live-well/pain/ways-to-manage-chronic-pain/' },
  { kind: 'web', id: 'nhs-costochondritis', title: 'Costochondritis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/costochondritis/' },
  { kind: 'web', id: 'nhs-frozen-shoulder', title: 'Frozen shoulder', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/frozen-shoulder/' },
  { kind: 'web', id: 'nhs-goitre', title: 'Goitre', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/goitre/' },
  { kind: 'web', id: 'nhs-gout', title: 'Gout', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/gout/' },
  { kind: 'web', id: 'nhs-hbp', title: 'High blood pressure (hypertension)', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/high-blood-pressure-hypertension/' },
  { kind: 'web', id: 'nhs-heel', title: 'Heel pain', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/heel-pain/' },
  { kind: 'web', id: 'nhs-lumps', title: 'Lumps', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/lumps/' },
  { kind: 'web', id: 'nhs-migraine', title: 'Migraine', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/migraine/' },
  { kind: 'web', id: 'nhs-mortons', title: 'Morton\'s neuroma', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/mortons-neuroma/' },
  { kind: 'web', id: 'nhs-pmr', title: 'Polymyalgia rheumatica', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/polymyalgia-rheumatica/' },
  { kind: 'web', id: 'nhs-pregnancy-exercise', title: 'Exercise in pregnancy', publisher: 'NHS', url: 'https://www.nhs.uk/pregnancy/keeping-well/exercise/' },
  { kind: 'web', id: 'nhs-sciatica', title: 'Sciatica', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/sciatica/' },
  { kind: 'web', id: 'nhs-sinusitis', title: 'Sinusitis (sinus infection)', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/sinusitis-sinus-infection/' },
  { kind: 'web', id: 'nhs-swollen-glands', title: 'Swollen glands', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/swollen-glands/' },
  { kind: 'web', id: 'nhs-tailbone', title: 'Tailbone (coccyx) pain', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/tailbone-coccyx-pain/' },
  { kind: 'web', id: 'nhs-trigger-finger', title: 'Trigger finger', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/trigger-finger/' },
  { kind: 'web', id: 'nice-ng193', title: 'Chronic pain (primary and secondary) in over 16s (NG193) – Recommendations', publisher: 'NICE', url: 'https://www.nice.org.uk/guidance/ng193/chapter/Recommendations' },
  // ---- 替换书籍出处（2026-10-21）----
  { kind: 'web', id: 'ostax-head-neck', title: 'Anatomy and Physiology 2e, 11.3 Axial Muscles of the Head, Neck, and Back', publisher: 'OpenStax (Rice University, open textbook)', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-3-axial-muscles-of-the-head-neck-and-back' },
  { kind: 'web', id: 'ostax-trunk', title: 'Anatomy and Physiology 2e, 11.4 Axial Muscles of the Abdominal Wall and Thorax', publisher: 'OpenStax (Rice University, open textbook)', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-4-axial-muscles-of-the-abdominal-wall-and-thorax' },
  { kind: 'web', id: 'ostax-upper-limb', title: 'Anatomy and Physiology 2e, 11.5 Muscles of the Pectoral Girdle and Upper Limbs', publisher: 'OpenStax (Rice University, open textbook)', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs' },
  { kind: 'web', id: 'ostax-lower-limb', title: 'Anatomy and Physiology 2e, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs', publisher: 'OpenStax (Rice University, open textbook)', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs' },
  { kind: 'web', id: 'doha-2015', title: 'Weir A et al. Doha agreement meeting on terminology and definitions in groin pain in athletes. Br J Sports Med 2015;49:768-74', publisher: 'PubMed Central (full text)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4484366/' },
  { kind: 'web', id: 'nhs-cervical-spondylosis', title: 'Cervical spondylosis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/cervical-spondylosis/' },
  { kind: 'web', id: 'nhs-osteomyelitis', title: 'Osteomyelitis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/osteomyelitis/' },
  { kind: 'web', id: 'nhs-osteoporosis', title: 'Osteoporosis', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/osteoporosis/' },
  { kind: 'web', id: 'pmc-vad-2023', title: 'Symptoms of Patients With Vertebral Artery Dissection Presenting to Chiropractors: A Systematic Review and Meta-Analysis. Cureus 2023;15:e51297', publisher: 'PubMed Central (full text)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10822691/' },
];

export const SOURCE_MAP = Object.fromEntries(SOURCES.map(s => [s.id, s])) as Record<string, EvidenceSource>;

const n = (zh: string, en: string, ja: string): L => ({ zh, en, ja });

/** 与 GUIDANCE[*].advice 逐条对应：外层下标 = 第几条建议 */
export const GUIDANCE_EVIDENCE: Record<GuidanceGroupId, Citation[][]> = {
  headNeck: [
    [
      { support: 'direct', source: 'nhs-neck', locator: 'Page summary', quote: 'Most neck pain only lasts a few weeks.' },
      { support: 'partial', source: 'nhs-tth', locator: 'Symptoms of a tension headache', quote: 'Tension headaches last at least 30 minutes but they can last much longer, sometimes for several days.',
        note: n('原文说明紧张型头痛可持续数天，并称其不是潜在疾病的信号；未给出“数周内好转”的时间。', 'The source says tension headaches can last several days and are not a sign of an underlying condition; it gives no "improves within weeks" timeframe.', '原文は緊張型頭痛が数日続くことがあり、基礎疾患の兆候ではないと述べていますが、「数週間で良くなる」という期間は示していません。') },
    ],
    [
      { support: 'direct', source: 'nhs-neck', locator: 'How you can ease neck pain yourself – Don’t', quote: 'better to keep your neck moving' },
      { support: 'direct', source: 'nhs-neck', locator: 'How you can ease neck pain yourself – Do', quote: 'put heat or cold packs on your neck' },
      { support: 'guideline', source: 'jospt-neck-2017',
        note: n('“运动训练是指南推荐的核心方法”依据该临床实践指南。NHS 页面仅写“尝试颈部柔韧性练习”。', '"Exercise is the core treatment recommended by guidelines" rests on this guideline. The NHS page only says to try neck flexibility exercises.', '「運動がガイドラインの推奨する中心的な方法」はこの診療ガイドラインに基づきます。NHSのページは首の柔軟運動を勧めるのみです。') },
    ],
    [
      { support: 'direct', source: 'nhs-tth', locator: 'How to ease a tension headache – Do', quote: 'try doing activities to help you relax like exercise, yoga and massage' },
      { support: 'direct', source: 'nhs-tth', locator: 'How to ease a tension headache – Do', quote: 'try changing your sleeping habits' },
      { support: 'partial', source: 'efns-tth-2010', locator: 'Abstract – Recommendations', quote: 'Information, reassurance and identification of trigger factors may be rewarding.',
        note: n('支持非药物管理；“减少久坐低头”是本项目的具体化。', 'Supports non-drug management; "fewer hours looking down" is this project’s own example.', '薬以外の対処を支持します。「下を向く時間を減らす」は本プロジェクトによる具体例です。') },
    ],
    [
      { support: 'direct', source: 'nice-cg150', locator: 'Recommendation 1.2.7 (Medication overuse headache)', anchor: 'cg150-1_2_7', quote: 'triptans, opioids, ergots or combination analgesic medications on 10 days per month or more' },
      { support: 'direct', source: 'nice-cg150', locator: 'Recommendation 1.2.7 (Medication overuse headache)', anchor: 'cg150-1_2_7', quote: 'either alone or in any combination, on 15 days per month or more' },
    ],
    [
      { support: 'partial', source: 'nhs-neck', locator: 'Non-urgent advice: See a GP if', quote: 'neck pain or stiffness does not go away after a few weeks',
        note: n('原文为“几周”不见好转；“4–6 周”是本项目的具体化。', 'The source says "a few weeks"; "4–6 weeks" is this project’s own figure.', '原文は「数週間」で、「4〜6週間」は本プロジェクトによる具体化です。') },
      { support: 'direct', source: 'nice-cg150', locator: 'Recommendation 1.1.1 (Assessment)', anchor: 'cg150-1_1_1', quote: 'a substantial change in the characteristics of their headache' },
    ],
  ],
  shoulderArm: [
    [
      { support: 'partial', source: 'lewis-2016', locator: 'Abstract – Introduction', quote: 'a graduated and well-constructed exercise approach confers at least equivalent benefit as that derived from surgery',
        note: n('支持循序渐进的运动训练；未给出“6–12 周见效”。', 'Supports graduated exercise; does not give the 6–12 week timeframe.', '段階的な運動を支持しますが、「6〜12週で効果」は示していません。') },
      { support: 'partial', source: 'nhs-shoulder', locator: 'How to ease shoulder pain yourself – Do', quote: 'try shoulder exercises for 6 to 8 weeks to stop pain returning',
        note: n('NHS 写的是坚持 6–8 周肩部练习，并说明恢复可能需要 6 个月或更久。', 'NHS says 6 to 8 weeks of shoulder exercises and that recovery can take 6 months or longer.', 'NHSは肩の運動を6〜8週間とし、回復に6か月以上かかることもあると述べています。') },
    ],
    [
      { support: 'direct', source: 'nhs-shoulder', locator: 'How to ease shoulder pain yourself – Don’t', quote: 'do not completely stop using your shoulder' },
      { support: 'direct', source: 'nhs-shoulder', locator: 'How to ease shoulder pain yourself – Don’t', quote: 'do not do things that seem to make it worse' },
    ],
    [
      { support: 'none',
        note: n('在本次核对的来源中未找到“不超过 3/10、第二天不加重”这一具体阈值；属于康复中常用的疼痛监测经验规则，待专业人员审阅。', 'None of the sources checked gives the specific "up to 3/10, not worse the next day" threshold. It is a common pain-monitoring rule of thumb in rehabilitation and awaits professional review.', '照合した資料には「10段階で3以下、翌日に悪化しない」という具体的な基準は見つかりませんでした。リハビリでよく使われる痛みの目安で、専門家の確認待ちです。') },
    ],
    [
      { support: 'partial', source: 'nhs-shoulder', locator: 'Non-urgent advice: See a GP if', quote: 'shoulder pain is getting worse or does not improve after 2 weeks',
        note: n('NHS 建议 2 周不改善就看全科医生，比本条的 6 周更早。', 'NHS advises seeing a GP if there is no improvement after 2 weeks — earlier than the 6 weeks given here.', 'NHSは2週間で改善しなければ受診を勧めており、この項目の6週間より早い目安です。') },
      { support: 'partial', source: 'nhs-shoulder', locator: 'Symptoms and possible causes of shoulder pain', quote: 'Pain and stiffness that does not go away over months or years',
        note: n('原文把持续数月的疼痛与僵硬列为冻结肩、关节炎等可能原因。', 'The source lists months of pain and stiffness as possible frozen shoulder or arthritis.', '原文は数か月続く痛みとこわばりを五十肩や関節炎の可能性として挙げています。') },
    ],
  ],
  elbowHand: [
    [
      { support: 'partial', source: 'nhs-tennis', locator: 'Page summary', quote: 'It usually goes away with rest but can sometimes last over a year.',
        note: n('NHS 页面只讲网球肘；高尔夫球肘未在此核对。', 'The NHS page covers tennis elbow only; golfer’s elbow was not checked here.', 'NHSのページはテニス肘のみで、ゴルフ肘はここでは照合していません。') },
      { support: 'direct', source: 'nhs-tennis', locator: 'Things you can do to help ease tennis elbow – Do', quote: 'avoid or reduce activities that make your symptoms worse' },
      { support: 'direct', source: 'nhs-tennis', locator: 'Things you can do to help ease tennis elbow – Do', quote: 'try wearing a forearm strap or a wrist or elbow brace' },
      { support: 'partial', source: 'nhs-tennis', locator: 'Treatments for tennis elbow', quote: 'stretching and strengthening exercises for your wrist and forearm',
        note: n('NHS 将前臂力量训练列为理疗内容；“核心治疗”的表述依据 JOSPT 2022 指南，未逐段核对。', 'NHS lists forearm strengthening as part of physiotherapy; calling it the core treatment rests on the JOSPT 2022 guideline, not verified paragraph by paragraph.', 'NHSは前腕の筋トレを理学療法の一部として挙げています。「中心となる」という表現はJOSPT 2022ガイドラインに基づき、段落単位では照合していません。') },
      { support: 'guideline', source: 'jospt-elbow-2022' },
    ],
    [
      { support: 'direct', source: 'coombes-2013', locator: 'Abstract – Design, setting, and patients', quote: 'unilateral lateral epicondylalgia of longer than 6' },
      { support: 'direct', source: 'coombes-2013', locator: 'Abstract – Results', quote: 'Corticosteroid injection resulted in lower complete recovery or much improvement at 1 year vs placebo injection' },
      { support: 'direct', source: 'coombes-2013', locator: 'Abstract – Results', quote: 'greater 1-year recurrence' },
    ],
    [
      { support: 'partial', source: 'nhs-cts', locator: 'How to treat carpal tunnel syndrome (CTS) yourself', quote: 'Stop or cut down on anything that causes you to frequently bend your wrist or grip hard',
        note: n('原文建议减少反复屈腕和用力抓握；“定时短暂休息和拉伸”是本项目的具体做法。', 'The source advises cutting down repeated wrist bending and hard gripping; "regular short breaks and stretches" is this project’s own suggestion.', '原文は手首の反復屈曲や強い握りを減らすよう勧めています。「こまめな休憩とストレッチ」は本プロジェクトの提案です。') },
    ],
    [
      { support: 'direct', source: 'nhs-cts', locator: 'Symptoms of carpal tunnel syndrome (CTS)', quote: 'usually worse at night' },
      { support: 'direct', source: 'nhs-cts', locator: 'Wear a wrist splint', quote: 'You wear it at night while you sleep.' },
      { support: 'partial', source: 'nhs-cts', locator: 'Non-urgent advice: See a GP if', quote: 'your carpal tunnel syndrome symptoms are getting worse or are not going away',
        note: n('NHS 列出“拇指无力、握力差”为症状并建议症状不消退时就医；“拇指根部肌肉萎缩”未在此页核对。', 'NHS lists a weak thumb as a symptom and advises seeing a GP if symptoms persist; wasting at the base of the thumb was not checked on this page.', 'NHSは親指の脱力を症状に挙げ、続く場合の受診を勧めています。母指球の萎縮はこのページでは照合していません。') },
    ],
  ],
  chestAbdomen: [
    [
      { support: 'partial', source: 'nhs-chest', locator: 'Page summary', quote: 'Most chest pain is not a sign of anything serious but get medical advice just in case.',
        note: n('NHS 同时指出多数胸痛并不严重；支持“先就医评估”，不支持“常由内脏引起”的比例判断。', 'NHS also notes that most chest pain is not serious; it supports getting checked, not any claim about how often organs are the cause.', 'NHSは多くの胸痛は深刻でないとも述べています。受診して確認することは支持しますが、内臓が原因である頻度の主張は支持しません。') },
      { support: 'partial', source: 'nhs-stomach', locator: 'Other causes of stomach ache', quote: 'Do not self-diagnose.',
        note: n('NHS 列出消化、泌尿、妇科等多种腹痛原因并提醒不要自我诊断；也称多数腹痛不严重、数天内好转。', 'NHS lists digestive, urinary and gynaecological causes of tummy pain and warns against self-diagnosis; it also says most stomach aches are not serious and pass in a few days.', 'NHSは消化器・泌尿器・婦人科など様々な腹痛の原因を挙げ、自己診断しないよう注意しています。多くの腹痛は深刻でなく数日で治まるとも述べています。') },
    ],
    [
      { support: 'partial', source: 'nhs-chest', locator: 'Chest pain symptoms and possible causes', quote: 'Starts after chest injury or chest exercise, may get worse when you breathe in, feels better when resting the muscle',
        note: n('原文把这一表现列为胸部扭拉伤的可能原因；“按压可重现”和“无任何危险信号”是本项目追加的保守条件。', 'The source lists this pattern as a possible chest sprain or strain; "reproduced by pressing" and "no warning signs" are this project’s added safeguards.', '原文はこのパターンを胸の捻挫・肉離れの可能性として挙げています。「押すと再現」「危険サインなし」は本プロジェクトが加えた安全条件です。') },
    ],
    [
      { support: 'partial', source: 'nhs-sprains', locator: 'How long it takes for a sprain or strain to heal', quote: 'After 2 weeks, most sprains and strains will feel better.',
        note: n('注意差异：NHS 建议受伤后头几天避免热敷以减少肿胀；本条的“可热敷”宜理解为急性期过后。', 'Note the difference: NHS advises avoiding heat for the first couple of days to limit swelling; "use heat" here should be read as after that early phase.', '相違点：NHSは腫れを抑えるため最初の数日は温めないよう勧めています。この項目の「温める」は急性期の後と理解してください。') },
    ],
    [
      { support: 'partial', source: 'nhs-sprains', locator: 'Non-urgent advice: See a GP if', quote: 'getting worse or not feeling better after treating it yourself',
        note: n('原文未给出“1–2 周”的具体时限。', 'The source does not give the 1–2 week timeframe.', '原文は「1〜2週間」という期限を示していません。') },
      { support: 'direct', source: 'nhs-stomach', locator: 'Urgent advice: Ask for an urgent GP appointment', quote: 'it does not go away or keeps coming back' },
    ],
  ],
  back: [
    [
      { support: 'direct', source: 'nhs-back', locator: 'Page summary', quote: 'It usually improves within a few weeks but can sometimes last longer or keep coming back.' },
      { support: 'direct', source: 'acp-lbp-2017', locator: 'Abstract – Recommendation 1', quote: 'most patients with acute or subacute low back pain improve over time regardless of treatment' },
    ],
    [
      { support: 'direct', source: 'nice-ng59', locator: 'Recommendation 1.2.2', anchor: 'ng59-1_2_2', quote: 'specific needs, preferences and capabilities into account when choosing the type of exercise' },
      { support: 'direct', source: 'nice-ng59', locator: 'Recommendation 1.1.4', anchor: 'ng59-1_1_4', quote: 'Do not routinely offer imaging in a non-specialist setting' },
      { support: 'none',
        note: n('“反复后伸并不适合所有腰痛”未在本次核对的来源中找到直接原文，属于本项目的谨慎提示。', '"Repeated back extension does not suit everyone" was not found word for word in the sources checked; it is this project’s cautionary note.', '「腰を反らす反復運動は全員に合うわけではない」は照合した資料に直接の記述がなく、本プロジェクトの注意書きです。') },
    ],
    [
      { support: 'direct', source: 'nice-ng59', locator: 'Recommendation 1.2.1', anchor: 'ng59-1_2_1', quote: 'encouragement to continue with normal activities' },
      { support: 'direct', source: 'nhs-back', locator: 'How to ease back pain yourself – Don’t', quote: 'do not stay in bed for long periods of time' },
    ],
    [
      { support: 'direct', source: 'acp-lbp-2017', locator: 'Abstract – Recommendation 1', quote: 'superficial heat (moderate-quality evidence)' },
      { support: 'direct', source: 'nhs-back', locator: 'Exercises and stretches for back pain', quote: 'Activities like walking, swimming, yoga and pilates may also help ease back pain.' },
      { support: 'partial', source: 'acp-lbp-2017', locator: 'Abstract – Recommendation 2', quote: 'For patients with chronic low back pain, clinicians and patients should initially select nonpharmacologic treatment with exercise',
        note: n('ACP 对慢性腰痛首选运动等非药物治疗；“长期改善的关键”是本项目的概括。', 'ACP recommends exercise and other non-drug care first for chronic low back pain; "key to long-term improvement" is this project’s summary.', 'ACPは慢性腰痛に運動などの非薬物療法をまず推奨しています。「長期的な改善のカギ」は本プロジェクトによる要約です。') },
    ],
    [
      { support: 'direct', source: 'nice-ng59', locator: 'Recommendation 1.2.26', anchor: 'ng59-1_2_26', quote: 'Do not offer paracetamol alone for managing low back pain.' },
      { support: 'direct', source: 'nice-ng59', locator: 'Recommendation 1.2.22', anchor: 'ng59-1_2_22', quote: 'Consider oral NSAIDs for managing low back pain' },
      { support: 'direct', source: 'nhs-back', locator: 'How to ease back pain yourself – Do', quote: 'check with a pharmacist or GP' },
    ],
    [
      { support: 'partial', source: 'nhs-back', locator: 'Treatments for back pain', quote: 'cognitive behavioural therapy (CBT) to help you cope with the pain',
        note: n('原文支持用心理方法帮助应对疼痛；“压力、焦虑、害怕活动会让疼痛持续更久”未在本页直接写出。', 'The source supports psychological approaches for coping with pain; it does not state directly that stress, worry and fear make pain last longer.', '原文は痛みに対処するための心理的方法を支持していますが、ストレスや不安、恐怖が痛みを長引かせるとは直接書いていません。') },
    ],
    [
      { support: 'partial', source: 'nhs-back', locator: 'Non-urgent advice: See a GP if', quote: 'it does not improve after treating it at home for a few weeks',
        note: n('原文为“几周”；“4–6 周”和“放射到膝盖以下伴麻木无力”是本项目的具体化。', 'The source says "a few weeks"; "4–6 weeks" and "pain below the knee with numbness or weakness" are this project’s specifics.', '原文は「数週間」です。「4〜6週間」「ひざ下への痛みとしびれ・脱力」は本プロジェクトによる具体化です。') },
    ],
  ],
  hipThigh: [
    [
      { support: 'partial', source: 'nhs-hip', locator: 'How you can ease hip pain – Do', quote: 'best to keep moving if you can, but try not to overdo things',
        note: n('支持调整活动量；“循序渐进的力量训练”概括自下列髋部研究与指南。', 'Supports adjusting activity; "gradual strengthening" summarises the hip trials and guideline below.', '活動量の調整を支持します。「段階的な筋トレ」は以下の股関節の研究とガイドラインの要約です。') },
    ],
    [
      { support: 'direct', source: 'leap-2018', locator: 'Abstract – Conclusions', quote: 'Education plus exercise performed better than corticosteroid injection use.' },
      { support: 'direct', source: 'leap-2018', locator: 'Abstract – Conclusions', quote: 'At 52 week follow-up, education plus exercise led to better global improvement than corticosteroid injection use, but no difference in pain intensity.' },
      { support: 'none',
        note: n('“不跷腿、侧睡时两膝夹枕头”属于 LEAP 试验的负荷管理教育内容，摘要未列出具体条目，本项目未逐段核对全文。', '"Avoid crossing your legs, pillow between the knees" belongs to the LEAP load-management education; the abstract does not list these items and the full text was not checked paragraph by paragraph.', '「脚を組まない、ひざの間にクッション」はLEAP試験の負荷管理教育の内容ですが、要旨には具体的な項目がなく、全文は段落単位で照合していません。') },
    ],
    [
      { support: 'direct', source: 'holmich-1999', locator: 'Abstract – Interpretation', quote: 'is very effective in the treatment of athletes with long-standing adductor-related groin pain' },
    ],
    [
      { support: 'partial', source: 'nice-ng226', locator: 'Recommendation 1.1.1', anchor: 'ng226-1_1_1', quote: 'are 45 or over and',
        note: n('NICE 的临床诊断标准是 45 岁及以上、活动相关关节痛、晨僵不超过 30 分钟，适用于各关节；本条写的“50 岁以上”比它更保守。', 'NICE’s clinical criteria are age 45 or over, activity-related joint pain and morning stiffness of no more than 30 minutes, for any joint; "over 50" here is stricter.', 'NICEの臨床診断基準は45歳以上、活動に伴う関節痛、朝のこわばり30分以内で、どの関節にも当てはまります。この項目の「50歳以上」はより慎重な表現です。') },
      { support: 'direct', source: 'nice-ng226', locator: 'Recommendation 1.2.2', anchor: 'ng226-1_2_2', quote: 'the core treatments for the condition are therapeutic exercise and weight management' },
      { support: 'direct', source: 'nhs-hip', locator: 'Common causes of hip pain', quote: 'Over 45 years of age, pain worse when walking and stiffness after moving' },
    ],
    [
      { support: 'partial', source: 'nhs-hamstring', locator: 'How to treat a hamstring injury yourself', quote: 'When you can move your leg without pain stopping you, try to keep moving it',
        note: n('NHS 建议头 2–3 天按 PRICE 处理、减少负重，之后在疼痛允许时保持活动；“不要过早用力拉伸”未在此页找到原文。', 'NHS advises PRICE and limited weight-bearing for the first 2 to 3 days, then keeping the leg moving as pain allows; "do not stretch hard too early" was not found on this page.', 'NHSは最初の2〜3日はPRICE処置で負荷を減らし、その後は痛みの許す範囲で動かすよう勧めています。「早い時期に強くストレッチしない」はこのページにはありません。') },
      { support: 'guideline', source: 'peace-love-2020' },
    ],
  ],
  knee: [
    [
      { support: 'direct', source: 'pfp-consensus-2016', locator: 'Exercise therapy (recommendation)', quote: 'Combining hip and knee exercises is recommended to reduce pain and improve function in the short, medium and long term' },
      { support: 'partial', source: 'jospt-pfp-2019', locator: 'Abstract', quote: 'worsening of pain accompanying lower-limb loading activities',
        note: n('原文列出深蹲、上下楼、跳跃、跑步等加重疼痛的负重活动；“暂时减量”是据此的建议。', 'The source lists squatting, stairs, jumping and running as aggravating loads; "temporarily reduce them" follows from this.', '原文はスクワット、階段、ジャンプ、ランニングを悪化させる負荷として挙げています。「一時的に減らす」はそこからの提案です。') },
    ],
    [
      { support: 'direct', source: 'nice-ng226', locator: 'Recommendation 1.3.1', anchor: 'ng226-1_3_1', quote: 'offer therapeutic exercise tailored to their needs (for example, local muscle strengthening, general aerobic fitness)' },
      { support: 'none',
        note: n('具体动作的起始量和“按当时与次日反应调整”是本项目的保守约定，不是指南统一处方。', 'The starting amounts and "adjust to symptoms during exercise and the next day" are this project’s conservative conventions, not a guideline prescription.', '開始量と「当日と翌日の症状で調整」は本プロジェクトの慎重な取り決めで、ガイドラインの処方ではありません。') },
    ],
    [
      { support: 'direct', source: 'nice-ng226', locator: 'Recommendation 1.1.1', anchor: 'ng226-1_1_1', quote: 'morning stiffness that lasts no longer than 30 minutes' },
      { support: 'direct', source: 'nice-ng226', locator: 'Recommendation 1.2.2', anchor: 'ng226-1_2_2', quote: 'the core treatments for the condition are therapeutic exercise and weight management' },
      { support: 'partial', source: 'nhs-oa-treatment', locator: 'Exercise', quote: 'regular exercise that keeps you active, builds up muscle and strengthens the joints usually helps to improve symptoms',
        note: n('NHS 同时提醒运动过多过快或方式不当可能损伤关节，宜按计划进行。', 'NHS also warns that too much exercise too quickly, or the wrong sort, may damage joints, so follow a plan.', 'NHSは急に運動しすぎたり不適切な運動をしたりすると関節を傷めることがあるとも注意しています。') },
      { support: 'direct', source: 'nice-ng226', locator: 'Recommendation 1.4.2', anchor: 'ng226-1_4_2', quote: 'Offer a topical non-steroidal anti-inflammatory drug (NSAID) to people with knee osteoarthritis.' },
      { support: 'direct', source: 'nhs-ibuprofen', locator: 'Common side effects', quote: 'less likely to get side effects from ibuprofen gel or spray' },
    ],
    [
      { support: 'partial', source: 'nhs-sprains', locator: 'How to treat sprains and strains yourself', quote: 'For the first 2 to 3 days after a sprain or strain, follow the 5 steps known as PRICE therapy',
        note: n('NHS 为头 2–3 天，并包括休息和冰敷；本条的“1–3 天、保护、抬高、加压”与之大体一致。', 'NHS gives the first 2 to 3 days and also includes rest and ice; "1–3 days: protect, elevate, compress" here is broadly consistent.', 'NHSは最初の2〜3日とし、安静と冷却も含みます。この項目の「1〜3日、保護・挙上・圧迫」とおおむね一致します。') },
      { support: 'guideline', source: 'peace-love-2020' },
    ],
    [
      { support: 'direct', source: 'nhs-knee', locator: 'Urgent advice: Get advice from 111 now if', quote: 'your knee locks, gives way or painfully clicks' },
      { support: 'direct', source: 'nhs-knee', locator: 'Urgent advice: Get advice from 111 now if', quote: 'you cannot move your knee or put any weight on it' },
      { support: 'direct', source: 'nhs-knee', locator: 'Urgent advice: Get advice from 111 now if', quote: 'your knee is badly swollen or has changed shape' },
    ],
  ],
  legFoot: [
    [
      { support: 'direct', source: 'aaos-plantar', locator: 'Nonsurgical Treatment – Stretching', quote: 'Stretching your calves and plantar fascia is the most effective way to relieve the pain' },
      { support: 'direct', source: 'nhs-plantar', locator: 'How to ease plantar fasciitis yourself – Do', quote: 'use insoles or heel pads in your shoes' },
      { support: 'direct', source: 'nhs-plantar', locator: 'How to ease plantar fasciitis yourself – Do', quote: 'wear shoes with cushioned heels and good arch support' },
      { support: 'partial', source: 'aaos-plantar', locator: 'Treatment', quote: 'More than 90% of patients with plantar fasciitis will improve within 10 months of starting simple treatment methods.',
        note: n('原文为“10 个月内超过 90% 好转”；本条写作 6–12 个月。', 'The source says more than 90% improve within 10 months; this item says 6–12 months.', '原文は「10か月以内に90%以上が改善」で、この項目は6〜12か月としています。') },
    ],
    [
      { support: 'partial', source: 'alfredson-1998', locator: 'Abstract', quote: 'after 12 weeks of eccentric training',
        note: n('这是 15 人的前瞻性研究，支持 12 周小腿离心训练；“首选”出自 JOSPT 2024 指南，未逐段核对。该指南只适用于跟腱中段。', 'A prospective study of 15 people supporting 12 weeks of eccentric calf training; "first-line" rests on the JOSPT 2024 guideline (midportion only), not verified paragraph by paragraph.', '15人の前向き研究で、12週間のふくらはぎの伸張性トレーニングを支持します。「第一選択」はJOSPT 2024ガイドライン（中央部のみ）に基づき、段落単位では照合していません。') },
      { support: 'guideline', source: 'jospt-achilles-2024' },
    ],
    [
      { support: 'direct', source: 'aaos-ankle', locator: 'Nonsurgical Treatment – Phase 1', quote: 'Early weightbearing as tolerated is typically recommended during this phase.' },
      { support: 'direct', source: 'aaos-ankle', locator: 'Nonsurgical Treatment – Phase 2/3', quote: 'Proprioception (balance) retraining exercises' },
      { support: 'guideline', source: 'jospt-ankle-2021',
        note: n('“功能性支撑优于长期石膏固定”依据该指南；AAOS 页面提到重度（3 级）扭伤可能需要短期石膏或支具 10–14 天。', '"Functional support rather than a long period in a cast" rests on this guideline; the AAOS page notes a severe (grade 3) sprain may need a short cast or cast-brace for 10–14 days.', '「長期のギプス固定ではなく機能的な支え」はこのガイドラインに基づきます。AAOSのページは重度（3度）の捻挫では10〜14日の短期ギプスや装具が必要な場合があるとしています。') },
    ],
    [
      { support: 'direct', source: 'nhs-shin', locator: 'Things you can do to help with shin splints – Don’t', quote: 'build your exercise routine back up slowly' },
      { support: 'direct', source: 'aaos-shin', locator: 'Doctor Examination – Stress Fracture', quote: 'If your shin splints are not responsive to treatment, your doctor may want to make sure you do not have a stress fracture.' },
    ],
    [
      { support: 'direct', source: 'nhs-pad', locator: 'Symptoms of peripheral arterial disease', quote: 'painful ache in their legs when they walk' },
      { support: 'direct', source: 'nhs-pad', locator: 'Causes of peripheral arterial disease', quote: 'smoking – the most significant risk factor' },
      { support: 'direct', source: 'nhs-pad', locator: 'When to see a GP', quote: 'You should see a GP if you experience recurring leg pain when exercising.' },
    ],
  ],
};

export interface SafetyClaim {
  claim: L;
  cites: Citation[];
}

/** 用药安全段落（UI.medSafety）的逐项出处 */
export const MED_SAFETY_EVIDENCE: SafetyClaim[] = [
  {
    claim: n('口服抗炎药的高风险人群（胃溃疡史、肾/心脏病、血压、哮喘、怀孕、65 岁以上、正在服用其他药物）应先问医生或药师', 'People at higher risk from anti-inflammatory tablets (ulcer history, kidney or heart disease, blood pressure, asthma, pregnancy, over 65, other medicines) should ask first', '飲み薬の消炎鎮痛薬でリスクが高い人（潰瘍歴、腎臓・心臓病、血圧、ぜんそく、妊娠、65歳以上、他の薬を服用中）はまず相談'),
    cites: [
      { support: 'direct', source: 'nhsinform-nsaids', locator: 'Warnings and precautions', quote: 'Ask a pharmacist or doctor for advice before taking an NSAID if you' },
      { support: 'direct', source: 'nhsinform-nsaids', locator: 'Warnings and precautions', quote: 'are over 65 years of age' },
      { support: 'partial', source: 'nhs-ibuprofen', locator: 'Who can and cannot use ibuprofen', quote: 'you have a stomach ulcer or you',
        note: n('NHS 列出胃溃疡、心肝肾疾病、凝血问题、怀孕等不适合情形；“抗血小板药（包括阿司匹林）”属本项目补充，原文以抗凝药等相互作用药物为例。', 'NHS lists ulcers, heart, liver or kidney conditions, clotting problems and pregnancy; "antiplatelets including aspirin" is this project’s addition — the source gives anticoagulants as an interacting example.', 'NHSは潰瘍、心臓・肝臓・腎臓の病気、凝固の問題、妊娠などを挙げています。「抗血小板薬（アスピリンを含む）」は本プロジェクトの追加で、原文は相互作用の例として抗凝固薬を挙げています。') },
    ],
  },
  {
    claim: n('怀孕 20 周后避免抗炎药', 'Avoid anti-inflammatories from 20 weeks of pregnancy', '妊娠20週以降は消炎鎮痛薬を避ける'),
    cites: [
      { support: 'direct', source: 'fda-nsaid-pregnancy', locator: 'What safety concern is FDA announcing?', quote: 'use of nonsteroidal anti-inflammatory drugs (NSAIDs) around 20 weeks or later in pregnancy may cause rare but serious kidney problems in an unborn baby' },
    ],
  },
  {
    claim: n('服用氟喹诺酮类期间出现肌腱痛或肿胀：停药、立即联系医生、让患处休息', 'Tendon pain or swelling on a fluoroquinolone: stop it, contact the prescriber, rest the area', 'ニューキノロン系の服用中に腱の痛み・腫れ：中止し、すぐ連絡し、患部を休める'),
    cites: [
      { support: 'direct', source: 'mhra-fq', locator: 'Advice for healthcare professionals to provide to patients', quote: 'stop taking your fluoroquinolone antibiotic and contact your doctor immediately' },
      { support: 'partial', source: 'mhra-fq', locator: 'Advice for healthcare professionals to provide to patients', quote: 'rest the painful area until you can see your doctor',
        note: n('原文为“让疼痛部位休息直到见到医生”；“避免运动”是本项目据此的说法。', 'The source says to rest the painful area until seen; "avoid exercise" is this project’s wording.', '原文は「受診まで痛む部位を休ませる」で、「運動を避ける」は本プロジェクトの表現です。') },
    ],
  },
  {
    claim: n('对乙酰氨基酚不超过每日最大量，注意复方感冒药中也含有', 'Do not exceed the daily maximum of paracetamol; cold remedies may also contain it', 'アセトアミノフェンは1日最大量を超えない。かぜ薬にも含まれる'),
    cites: [
      { support: 'direct', source: 'nhs-paracetamol', locator: 'How and when to take paracetamol', quote: 'avoid taking paracetamol at the same time as other medicines containing paracetamol, for example, cold and flu remedies' },
    ],
  },
  {
    claim: n('除上述情况外，不要自行停用医生已开的药', 'Apart from that, do not stop prescribed medicines on your own', 'それ以外は処方薬を自己判断でやめない'),
    cites: [
      { support: 'none',
        note: n('通用用药安全原则，本次未单独标注出处。', 'A general medicine-safety principle; no separate source is cited.', '一般的な服薬の安全原則で、個別の出典は示していません。') },
    ],
  },
];
