// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { Citation, EvidenceSource, GuidanceGroupId, L } from './types';

export const SOURCES: EvidenceSource[] = [
  {
    "kind": "web",
    "id": "nhs-neck",
    "title": "Neck pain",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/neck-pain/",
    "date": "reviewed 27 April 2023"
  },
  {
    "kind": "web",
    "id": "nhs-tth",
    "title": "Tension headaches",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/tension-headaches/"
  },
  {
    "kind": "web",
    "id": "nhs-shoulder",
    "title": "Shoulder pain",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/shoulder-pain/",
    "date": "reviewed 22 May 2023"
  },
  {
    "kind": "web",
    "id": "nhs-tennis",
    "title": "Tennis elbow",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/tennis-elbow/",
    "date": "reviewed 31 May 2024"
  },
  {
    "kind": "web",
    "id": "nhs-cts",
    "title": "Carpal tunnel syndrome",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/carpal-tunnel-syndrome/",
    "date": "reviewed 17 April 2024"
  },
  {
    "kind": "web",
    "id": "nhs-chest",
    "title": "Chest pain",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/chest-pain/",
    "date": "reviewed 8 August 2023"
  },
  {
    "kind": "web",
    "id": "nhs-stomach",
    "title": "Stomach ache",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/stomach-ache/",
    "date": "reviewed 26 May 2023"
  },
  {
    "kind": "web",
    "id": "nhs-sprains",
    "title": "Sprains and strains",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/sprains-and-strains/",
    "date": "reviewed 23 April 2024"
  },
  {
    "kind": "web",
    "id": "nhs-back",
    "title": "Back pain",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/back-pain/",
    "date": "reviewed 5 March 2026"
  },
  {
    "kind": "web",
    "id": "nhs-hip",
    "title": "Hip pain in adults",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/hip-pain/",
    "date": "reviewed 20 November 2025"
  },
  {
    "kind": "web",
    "id": "nhs-hamstring",
    "title": "Hamstring injury",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/hamstring-injury/",
    "date": "reviewed 28 July 2025"
  },
  {
    "kind": "web",
    "id": "nhs-knee",
    "title": "Knee pain",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/knee-pain/",
    "date": "reviewed 21 December 2023"
  },
  {
    "kind": "web",
    "id": "nhs-oa-treatment",
    "title": "Osteoarthritis – Treatment",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/osteoarthritis/treatment/"
  },
  {
    "kind": "web",
    "id": "nhs-plantar",
    "title": "Plantar fasciitis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/plantar-fasciitis/",
    "date": "reviewed 14 February 2025"
  },
  {
    "kind": "web",
    "id": "nhs-shin",
    "title": "Shin splints",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/shin-splints/",
    "date": "reviewed 9 February 2023"
  },
  {
    "kind": "web",
    "id": "nhs-pad",
    "title": "Peripheral arterial disease (PAD)",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/peripheral-arterial-disease-pad/",
    "date": "reviewed 29 October 2026"
  },
  {
    "kind": "web",
    "id": "nhs-ibuprofen",
    "title": "Ibuprofen for adults",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/medicines/ibuprofen-for-adults/"
  },
  {
    "kind": "web",
    "id": "nhs-paracetamol",
    "title": "Paracetamol for adults",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/medicines/paracetamol-for-adults/"
  },
  {
    "kind": "web",
    "id": "nhsinform-nsaids",
    "title": "Non-steroidal anti-inflammatory drugs (NSAIDs)",
    "publisher": "NHS inform (Scotland)",
    "url": "https://www.nhsinform.scot/tests-and-treatments/medicines-and-medical-aids/types-of-medicine/nsaids/"
  },
  {
    "kind": "web",
    "id": "nice-cg150",
    "title": "Headaches in over 12s: diagnosis and management (CG150) – Recommendations",
    "publisher": "NICE",
    "url": "https://www.nice.org.uk/guidance/cg150/chapter/recommendations"
  },
  {
    "kind": "web",
    "id": "nice-ng59",
    "title": "Low back pain and sciatica in over 16s (NG59) – Recommendations",
    "publisher": "NICE",
    "url": "https://www.nice.org.uk/guidance/ng59/chapter/recommendations"
  },
  {
    "kind": "web",
    "id": "nice-ng226",
    "title": "Osteoarthritis in over 16s (NG226) – Recommendations",
    "publisher": "NICE",
    "url": "https://www.nice.org.uk/guidance/ng226/chapter/recommendations"
  },
  {
    "kind": "web",
    "id": "mhra-fq",
    "title": "Fluoroquinolone antibiotics: must now only be prescribed when other commonly recommended antibiotics are inappropriate",
    "publisher": "MHRA Drug Safety Update",
    "url": "https://www.gov.uk/drug-safety-update/fluoroquinolone-antibiotics-must-now-only-be-prescribed-when-other-commonly-recommended-antibiotics-are-inappropriate",
    "date": "2024"
  },
  {
    "kind": "web",
    "id": "fda-nsaid-pregnancy",
    "title": "FDA recommends avoiding use of NSAIDs in pregnancy at 20 weeks or later because they can result in low amniotic fluid",
    "publisher": "U.S. FDA",
    "url": "https://www.fda.gov/drugs/drug-safety-and-availability/fda-recommends-avoiding-use-nsaids-pregnancy-20-weeks-or-later-because-they-can-result-low-amniotic",
    "date": "15 October 2020"
  },
  {
    "kind": "web",
    "id": "aaos-plantar",
    "title": "Plantar Fasciitis and Bone Spurs",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/plantar-fasciitis-and-bone-spurs/"
  },
  {
    "kind": "web",
    "id": "aaos-ankle",
    "title": "Sprained Ankle",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/sprained-ankle/"
  },
  {
    "kind": "web",
    "id": "aaos-shin",
    "title": "Shin Splints",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/shin-splints/"
  },
  {
    "kind": "web",
    "id": "acp-lbp-2017",
    "title": "Qaseem A et al. Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians. Ann Intern Med 2017;166:514-30",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/28192789/"
  },
  {
    "kind": "web",
    "id": "efns-tth-2010",
    "title": "Bendtsen L et al. EFNS guideline on the treatment of tension-type headache. Eur J Neurol 2010;17:1318-25",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/20482606/"
  },
  {
    "kind": "web",
    "id": "lewis-2016",
    "title": "Lewis J. Rotator cuff related shoulder pain: Assessment, management and uncertainties. Man Ther 2016;23:57-68",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/27083390/"
  },
  {
    "kind": "web",
    "id": "coombes-2013",
    "title": "Coombes BK et al. Effect of corticosteroid injection, physiotherapy, or both on clinical outcomes in patients with unilateral lateral epicondylalgia: a randomized controlled trial. JAMA 2013;309:461-9",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/23385272/"
  },
  {
    "kind": "web",
    "id": "leap-2018",
    "title": "Mellor R et al. Education plus exercise versus corticosteroid injection use versus a wait and see approach on global outcome and pain from gluteal tendinopathy (LEAP). BMJ 2018;361:k1662",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/29720374/"
  },
  {
    "kind": "web",
    "id": "holmich-1999",
    "title": "Hölmich P et al. Effectiveness of active physical training as treatment for long-standing adductor-related groin pain in athletes: randomised trial. Lancet 1999;353:439-43",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/9989713/"
  },
  {
    "kind": "web",
    "id": "pfp-consensus-2016",
    "title": "Crossley KM et al. 2016 Patellofemoral pain consensus statement, part 2: recommended physical interventions. Br J Sports Med 2016;50:844-52",
    "publisher": "PubMed Central (full text)",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4975825/"
  },
  {
    "kind": "web",
    "id": "jospt-pfp-2019",
    "title": "Willy RW et al. Patellofemoral Pain: Clinical Practice Guidelines (JOSPT 2019;49(9):CPG1-CPG95)",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/31475628/"
  },
  {
    "kind": "web",
    "id": "alfredson-1998",
    "title": "Alfredson H et al. Heavy-load eccentric calf muscle training for the treatment of chronic Achilles tendinosis. Am J Sports Med 1998;26:360-6",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/9617396/"
  },
  {
    "kind": "web",
    "id": "nhs-stroke",
    "title": "Stroke – Symptoms",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/stroke/symptoms/"
  },
  {
    "kind": "web",
    "id": "nhs-sah",
    "title": "Subarachnoid haemorrhage",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/subarachnoid-haemorrhage/"
  },
  {
    "kind": "web",
    "id": "nhs-meningitis",
    "title": "Meningitis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/meningitis/"
  },
  {
    "kind": "web",
    "id": "nhs-pe",
    "title": "Pulmonary embolism",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/pulmonary-embolism/"
  },
  {
    "kind": "web",
    "id": "nhs-nf",
    "title": "Necrotising fasciitis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/necrotising-fasciitis/"
  },
  {
    "kind": "web",
    "id": "nhs-cellulitis",
    "title": "Cellulitis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/cellulitis/"
  },
  {
    "kind": "web",
    "id": "nhs-septic",
    "title": "Septic arthritis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/septic-arthritis/"
  },
  {
    "kind": "web",
    "id": "nhs-head-injury",
    "title": "Head injury and concussion",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/head-injury-and-concussion/",
    "date": "reviewed 29 May 2025"
  },
  {
    "kind": "web",
    "id": "nhs-glaucoma",
    "title": "Glaucoma",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/glaucoma/"
  },
  {
    "kind": "web",
    "id": "nhs-gca",
    "title": "Temporal arteritis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/temporal-arteritis/"
  },
  {
    "kind": "web",
    "id": "nhs-epiglottitis",
    "title": "Epiglottitis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/epiglottitis/"
  },
  {
    "kind": "web",
    "id": "nhs-tonsillitis",
    "title": "Tonsillitis (including quinsy)",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/tonsillitis/"
  },
  {
    "kind": "web",
    "id": "nhs-angina",
    "title": "Angina",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/angina/"
  },
  {
    "kind": "web",
    "id": "nhs-aaa",
    "title": "Abdominal aortic aneurysm",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/abdominal-aortic-aneurysm/"
  },
  {
    "kind": "web",
    "id": "nhs-dislocated-shoulder",
    "title": "Dislocated shoulder",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/dislocated-shoulder/"
  },
  {
    "kind": "web",
    "id": "nhs-broken-wrist",
    "title": "Broken arm or wrist",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/broken-arm-or-wrist/"
  },
  {
    "kind": "web",
    "id": "nhs-broken-ankle",
    "title": "Broken ankle",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/broken-ankle/"
  },
  {
    "kind": "web",
    "id": "nhs-broken-hip",
    "title": "Broken hip",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/broken-hip/"
  },
  {
    "kind": "web",
    "id": "nhs-bites",
    "title": "Animal and human bites",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/animal-and-human-bites/"
  },
  {
    "kind": "web",
    "id": "nhs-gallstones",
    "title": "Gallstones",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/gallstones/"
  },
  {
    "kind": "web",
    "id": "nhs-kidney-infection",
    "title": "Kidney infection",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/kidney-infection/"
  },
  {
    "kind": "web",
    "id": "nhs-kidney-stones",
    "title": "Kidney stones",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/kidney-stones/"
  },
  {
    "kind": "web",
    "id": "nhs-shingles",
    "title": "Shingles",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/shingles/"
  },
  {
    "kind": "web",
    "id": "nhs-ectopic",
    "title": "Ectopic pregnancy",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/ectopic-pregnancy/"
  },
  {
    "kind": "web",
    "id": "nhs-baby-movements",
    "title": "Your baby’s movements",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/pregnancy/keeping-well/your-babys-movements/"
  },
  {
    "kind": "web",
    "id": "nhs-preeclampsia",
    "title": "Pre-eclampsia",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/pre-eclampsia/"
  },
  {
    "kind": "web",
    "id": "nhs-appendicitis",
    "title": "Appendicitis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/appendicitis/"
  },
  {
    "kind": "web",
    "id": "nhs-hernia",
    "title": "Hernia",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/hernia/"
  },
  {
    "kind": "web",
    "id": "nhs-testicle-pain",
    "title": "Testicle pain",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/symptoms/testicle-pain/"
  },
  {
    "kind": "web",
    "id": "nhs-ovarian-cyst",
    "title": "Ovarian cyst",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/ovarian-cyst/"
  },
  {
    "kind": "web",
    "id": "nhs-dvt",
    "title": "DVT (deep vein thrombosis)",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/"
  },
  {
    "kind": "web",
    "id": "nhs-compartment",
    "title": "Compartment syndrome",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/compartment-syndrome/"
  },
  {
    "kind": "web",
    "id": "nice-ng232",
    "title": "Head injury: assessment and early management (NG232) – Recommendations",
    "publisher": "NICE",
    "url": "https://www.nice.org.uk/guidance/ng232/chapter/Recommendations"
  },
  {
    "kind": "web",
    "id": "nice-ng234",
    "title": "Spinal metastases and metastatic spinal cord compression (NG234) – Recommendations",
    "publisher": "NICE",
    "url": "https://www.nice.org.uk/guidance/ng234/chapter/Recommendations"
  },
  {
    "kind": "web",
    "id": "nice-ng19",
    "title": "Diabetic foot problems: prevention and management (NG19) – Recommendations",
    "publisher": "NICE",
    "url": "https://www.nice.org.uk/guidance/ng19/chapter/Recommendations"
  },
  {
    "kind": "web",
    "id": "medlineplus-rhabdo",
    "title": "Rhabdomyolysis",
    "publisher": "MedlinePlus (U.S. National Library of Medicine)",
    "url": "https://medlineplus.gov/ency/article/000473.htm"
  },
  {
    "kind": "web",
    "id": "medlineplus-dissection",
    "title": "Aortic dissection",
    "publisher": "MedlinePlus (U.S. National Library of Medicine)",
    "url": "https://medlineplus.gov/ency/article/000181.htm"
  },
  {
    "kind": "web",
    "id": "medlineplus-torsion",
    "title": "Testicular torsion",
    "publisher": "MedlinePlus (U.S. National Library of Medicine)",
    "url": "https://medlineplus.gov/ency/article/000517.htm"
  },
  {
    "kind": "web",
    "id": "aaos-rotator-cuff",
    "title": "Rotator Cuff Tears",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/diseases--conditions/rotator-cuff-tears/"
  },
  {
    "kind": "web",
    "id": "aaos-biceps-elbow",
    "title": "Biceps Tendon Tear at the Elbow",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/diseases--conditions/biceps-tendon-tear-at-the-elbow/"
  },
  {
    "kind": "web",
    "id": "aaos-scaphoid",
    "title": "Scaphoid Fracture of the Wrist",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/diseases--conditions/scaphoid-fracture-of-the-wrist/"
  },
  {
    "kind": "web",
    "id": "aaos-scfe",
    "title": "Slipped Capital Femoral Epiphysis (SCFE)",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/diseases--conditions/slipped-capital-femoral-epiphysis-scfe/"
  },
  {
    "kind": "web",
    "id": "aaos-compartment",
    "title": "Compartment Syndrome",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/diseases--conditions/compartment-syndrome/"
  },
  {
    "kind": "web",
    "id": "aaos-achilles",
    "title": "Achilles Tendon Rupture (Tear)",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/diseases--conditions/achilles-tendon-rupture-tear/"
  },
  {
    "kind": "web",
    "id": "aaos-stress",
    "title": "Stress Fractures",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/diseases--conditions/stress-fractures/"
  },
  {
    "kind": "web",
    "id": "nhsinform-ex-neck",
    "title": "Exercises for neck problems",
    "publisher": "NHS inform (Scotland)",
    "url": "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-neck-problems/"
  },
  {
    "kind": "web",
    "id": "nhsinform-ex-back",
    "title": "Exercises to help with back pain",
    "publisher": "NHS inform (Scotland)",
    "url": "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-back-pain/"
  },
  {
    "kind": "web",
    "id": "nhsinform-ex-shoulder",
    "title": "Exercises for shoulder problems",
    "publisher": "NHS inform (Scotland)",
    "url": "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/arm-shoulder-and-hand-problems-and-conditions/exercises-for-shoulder-problems/"
  },
  {
    "kind": "web",
    "id": "nhsinform-ex-tennis",
    "title": "Exercises to help with tennis elbow",
    "publisher": "NHS inform (Scotland)",
    "url": "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/arm-shoulder-and-hand-problems-and-conditions/exercises-for-tennis-elbow"
  },
  {
    "kind": "web",
    "id": "nhsinform-ex-golfers",
    "title": "Exercises to help with golfers elbow",
    "publisher": "NHS inform (Scotland)",
    "url": "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/arm-shoulder-and-hand-problems-and-conditions/exercises-for-golfers-elbow"
  },
  {
    "kind": "web",
    "id": "nhsinform-ex-hip",
    "title": "Exercises for hip problems",
    "publisher": "NHS inform (Scotland)",
    "url": "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-hip-problems/"
  },
  {
    "kind": "web",
    "id": "nhsinform-ex-knee",
    "title": "Exercises for knee problems",
    "publisher": "NHS inform (Scotland)",
    "url": "https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-knee-problems/"
  },
  {
    "kind": "web",
    "id": "nhs-ex-flexibility",
    "title": "Flexibility exercises",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/live-well/exercise/flexibility-exercises/",
    "date": "reviewed 20 November 2023"
  },
  {
    "kind": "web",
    "id": "nhs-ex-strength",
    "title": "Strength exercises",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/live-well/exercise/strength-exercises/",
    "date": "reviewed 28 February 2024"
  },
  {
    "kind": "web",
    "id": "nhs-ex-balance",
    "title": "Balance exercises",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/live-well/exercise/balance-exercises/",
    "date": "reviewed 7 November 2023"
  },
  {
    "kind": "web",
    "id": "nhs-ex-cooldown",
    "title": "How to stretch after exercising",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising/",
    "date": "reviewed 16 March 2026"
  },
  {
    "kind": "web",
    "id": "nhs-walking",
    "title": "Walking for health",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/live-well/exercise/walking-for-health/"
  },
  {
    "kind": "web",
    "id": "nhs-activity-adults",
    "title": "Physical activity guidelines for adults aged 19 to 64",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/"
  },
  {
    "kind": "web",
    "id": "nhs-tmd",
    "title": "Temporomandibular disorder (TMD)",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/",
    "date": "reviewed 20 June 2023"
  },
  {
    "kind": "web",
    "id": "nhs-knee-replacement-alt",
    "title": "Knee replacement – Alternatives",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/tests-and-treatments/knee-replacement/alternatives/"
  },
  {
    "kind": "web",
    "id": "aaos-prog-shoulder",
    "title": "Rotator Cuff and Shoulder Conditioning Program",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/recovery/rotator-cuff-and-shoulder-conditioning-program/"
  },
  {
    "kind": "web",
    "id": "aaos-prog-knee",
    "title": "Knee Conditioning Program",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/recovery/knee-conditioning-program/"
  },
  {
    "kind": "web",
    "id": "aaos-prog-hip",
    "title": "Hip Conditioning Program",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/recovery/hip-conditioning-program/"
  },
  {
    "kind": "web",
    "id": "aaos-prog-foot",
    "title": "Foot and Ankle Conditioning Program",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/recovery/foot-and-ankle-conditioning-program/"
  },
  {
    "kind": "web",
    "id": "aaos-prog-spine",
    "title": "Spine Conditioning Program",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/recovery/spine-conditioning-program"
  },
  {
    "kind": "web",
    "id": "aaos-achilles-tendinitis",
    "title": "Achilles Tendinitis",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/diseases--conditions/achilles-tendinitis/"
  },
  {
    "kind": "web",
    "id": "cuh-neck",
    "title": "Neck exercises and advice",
    "publisher": "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)",
    "url": "https://www.cuh.nhs.uk/patient-information/neck-exercises-and-advice/"
  },
  {
    "kind": "web",
    "id": "cuh-thoracic",
    "title": "Thoracic spine exercises",
    "publisher": "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)",
    "url": "https://www.cuh.nhs.uk/patient-information/thoracic-spine-exercises/",
    "date": "approved 16 July 2024"
  },
  {
    "kind": "web",
    "id": "cuh-back-mobility",
    "title": "Back mobility exercises",
    "publisher": "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)",
    "url": "https://www.cuh.nhs.uk/patient-information/back-mobility-exercises/"
  },
  {
    "kind": "web",
    "id": "cuh-shoulder-strength",
    "title": "Shoulder strengthening exercises",
    "publisher": "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)",
    "url": "https://www.cuh.nhs.uk/patient-information/shoulder-strengthening-exercises/"
  },
  {
    "kind": "web",
    "id": "cuh-hip-stretches",
    "title": "Stretches for the hip",
    "publisher": "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)",
    "url": "https://www.cuh.nhs.uk/patient-information/stretches-for-the-hip/"
  },
  {
    "kind": "web",
    "id": "cuh-hip-strength",
    "title": "Hip strengthening exercises",
    "publisher": "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)",
    "url": "https://www.cuh.nhs.uk/patient-information/hip-strengthening-exercises/"
  },
  {
    "kind": "web",
    "id": "cuh-pfp",
    "title": "Patello femoral syndrome (anterior knee pain or chondromalacia patella)",
    "publisher": "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)",
    "url": "https://www.cuh.nhs.uk/patient-information/patello-femoral-syndrome-anterior-knee-pain-or-chondromalacia-patella/"
  },
  {
    "kind": "web",
    "id": "cuh-ankle-injury",
    "title": "Caring for your ankle injury",
    "publisher": "Cambridge University Hospitals NHS FT",
    "url": "https://www.cuh.nhs.uk/patient-information/caring-for-your-ankle-injury/"
  },
  {
    "kind": "web",
    "id": "cuh-early-knee",
    "title": "Early knee exercises videos (with transcripts)",
    "publisher": "Cambridge University Hospitals NHS FT (Addenbrooke's physiotherapy)",
    "url": "https://www.cuh.nhs.uk/our-services/physiotherapy-outpatients/outpatient-physio-resources/resources/knee/early-knee-exercises/"
  },
  {
    "kind": "web",
    "id": "hse-dse-posture",
    "title": "Good posture when using display screen equipment",
    "publisher": "UK Health and Safety Executive (HSE)",
    "url": "https://www.hse.gov.uk/msd/dse/good-posture.htm"
  },
  {
    "kind": "web",
    "id": "hse-dse-breaks",
    "title": "Work routine and breaks (display screen equipment)",
    "publisher": "UK Health and Safety Executive (HSE)",
    "url": "https://www.hse.gov.uk/msd/dse/work-routine.htm"
  },
  {
    "kind": "web",
    "id": "hse-handling",
    "title": "Good handling technique",
    "publisher": "UK Health and Safety Executive (HSE)",
    "url": "https://www.hse.gov.uk/msd/manual-handling/good-handling-technique.htm"
  },
  {
    "kind": "web",
    "id": "nhs-teeth-grinding",
    "title": "Teeth grinding (bruxism)",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/teeth-grinding/",
    "date": "reviewed 8 April 2026"
  },
  {
    "kind": "web",
    "id": "nhs-headaches",
    "title": "Headaches",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/headaches/"
  },
  {
    "kind": "web",
    "id": "nhs-leg-cramps",
    "title": "Leg cramps",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/leg-cramps/"
  },
  {
    "kind": "web",
    "id": "nhs-running-injuries",
    "title": "Knee pain and other running injuries",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/live-well/exercise/running-and-aerobic-exercises/knee-pain-and-other-running-injuries/"
  },
  {
    "kind": "web",
    "id": "aaos-impingement",
    "title": "Shoulder Impingement/Rotator Cuff Tendinitis",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/shoulder-impingementrotator-cuff-tendinitis/"
  },
  {
    "kind": "web",
    "id": "aaos-tennis",
    "title": "Tennis Elbow (Lateral Epicondylitis)",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/tennis-elbow-lateral-epicondylitis/"
  },
  {
    "kind": "web",
    "id": "aaos-soft-tissue",
    "title": "Sprains, Strains, and Other Soft-Tissue Injuries",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/sprains-strains-and-other-soft-tissue-injuries/"
  },
  {
    "kind": "web",
    "id": "aaos-low-back",
    "title": "Low Back Pain",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/low-back-pain/"
  },
  {
    "kind": "web",
    "id": "aaos-hip-bursitis",
    "title": "Hip Bursitis",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/hip-bursitis/"
  },
  {
    "kind": "web",
    "id": "aaos-pfp",
    "title": "Patellofemoral Pain Syndrome",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/patellofemoral-pain-syndrome/"
  },
  {
    "kind": "web",
    "id": "aaos-hamstring",
    "title": "Hamstring Muscle Injuries",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/hamstring-muscle-injuries/"
  },
  {
    "kind": "web",
    "id": "aaos-thigh-strain",
    "title": "Muscle Strains in the Thigh",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/muscle-strains-in-the-thigh/"
  },
  {
    "kind": "web",
    "id": "aaos-cervical-radiculopathy",
    "title": "Cervical Radiculopathy (Pinched Nerve)",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/cervical-radiculopathy-pinched-nerve/"
  },
  {
    "kind": "web",
    "id": "aaos-dequervain",
    "title": "De Quervain's Tendinosis",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/de-quervains-tendinosis/"
  },
  {
    "kind": "web",
    "id": "aaos-fai",
    "title": "Femoroacetabular Impingement",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/femoroacetabular-impingement/"
  },
  {
    "kind": "web",
    "id": "aaos-meniscus",
    "title": "Meniscus Tears",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/meniscus-tears/"
  },
  {
    "kind": "web",
    "id": "aaos-patellar",
    "title": "Patellar Tendon Tear",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/patellar-tendon-tear/"
  },
  {
    "kind": "web",
    "id": "aaos-collateral",
    "title": "Collateral Ligament Injuries",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/collateral-ligament-injuries/"
  },
  {
    "kind": "web",
    "id": "aaos-pes-anserine",
    "title": "Pes Anserine (Knee Tendon) Bursitis",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/pes-anserine-knee-tendon-bursitis/"
  },
  {
    "kind": "web",
    "id": "aaos-itb",
    "title": "Iliotibial Band (IT Band) Syndrome",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/iliotibial-band-it-band-syndrome/"
  },
  {
    "kind": "web",
    "id": "aaos-quad",
    "title": "Quadriceps Tendon Tear",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/quadriceps-tendon-tear/"
  },
  {
    "kind": "web",
    "id": "aaos-acl",
    "title": "Anterior Cruciate Ligament (ACL) Injuries",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/anterior-cruciate-ligament-acl-injuries/"
  },
  {
    "kind": "web",
    "id": "pubmed-brinjikji-2015",
    "title": "Brinjikji W, et al. Systematic literature review of imaging features of spinal degeneration in asymptomatic populations. AJNR Am J Neuroradiol. 2015;36(4):811-6",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/25430861/"
  },
  {
    "kind": "web",
    "id": "aaos-hip-oa",
    "title": "Osteoarthritis of the Hip",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/osteoarthritis-of-the-hip/"
  },
  {
    "kind": "web",
    "id": "aaos-cervical-myelopathy",
    "title": "Cervical Spondylotic Myelopathy: Spinal Cord Compression",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/cervical-spondylotic-myelopathy-spinal-cord-compression/"
  },
  {
    "kind": "web",
    "id": "nhs-whiplash",
    "title": "Whiplash",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/whiplash/"
  },
  {
    "kind": "web",
    "id": "aaos-hnp-low-back",
    "title": "Herniated Disk in the Lower Back",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/herniated-disk-in-the-lower-back/"
  },
  {
    "kind": "web",
    "id": "aaos-lumbar-stenosis",
    "title": "Lumbar Spinal Stenosis",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/lumbar-spinal-stenosis/"
  },
  {
    "kind": "web",
    "id": "nhs-slipped-disc",
    "title": "Slipped disc",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/slipped-disc/"
  },
  {
    "kind": "web",
    "id": "nhs-spondylolisthesis",
    "title": "Spondylolisthesis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/spondylolisthesis/"
  },
  {
    "kind": "web",
    "id": "nhs-as-symptoms",
    "title": "Ankylosing spondylitis – Symptoms",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/ankylosing-spondylitis/symptoms/"
  },
  {
    "kind": "web",
    "id": "medline-sij",
    "title": "Sacroiliac joint pain - aftercare",
    "publisher": "MedlinePlus (U.S. National Library of Medicine)",
    "url": "https://medlineplus.gov/ency/patientinstructions/000610.htm"
  },
  {
    "kind": "web",
    "id": "aaos-knee-arthritis",
    "title": "Arthritis of the Knee",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/arthritis-of-the-knee/"
  },
  {
    "kind": "web",
    "id": "aaos-stress-foot",
    "title": "Stress Fractures of the Foot and Ankle",
    "publisher": "AAOS OrthoInfo",
    "url": "https://orthoinfo.aaos.org/en/diseases--conditions/stress-fractures-of-the-foot-and-ankle/"
  },
  {
    "kind": "web",
    "id": "ec-112",
    "title": "112 – the EU’s emergency phone number",
    "publisher": "European Commission",
    "url": "https://digital-strategy.ec.europa.eu/en/policies/112"
  },
  {
    "kind": "web",
    "id": "govuk-australia-help",
    "title": "Australia travel advice – Getting help",
    "publisher": "GOV.UK (Foreign, Commonwealth & Development Office)",
    "url": "https://www.gov.uk/foreign-travel-advice/australia/getting-help"
  },
  {
    "kind": "web",
    "id": "govuk-canada-help",
    "title": "Canada travel advice – Getting help",
    "publisher": "GOV.UK (Foreign, Commonwealth & Development Office)",
    "url": "https://www.gov.uk/foreign-travel-advice/canada/getting-help"
  },
  {
    "kind": "web",
    "id": "govuk-china-help",
    "title": "China travel advice – Getting help",
    "publisher": "GOV.UK (Foreign, Commonwealth & Development Office)",
    "url": "https://www.gov.uk/foreign-travel-advice/china/getting-help"
  },
  {
    "kind": "web",
    "id": "govuk-hongkong-help",
    "title": "Hong Kong travel advice – Getting help",
    "publisher": "GOV.UK (Foreign, Commonwealth & Development Office)",
    "url": "https://www.gov.uk/foreign-travel-advice/hong-kong/getting-help"
  },
  {
    "kind": "web",
    "id": "govuk-india-help",
    "title": "India travel advice – Getting help",
    "publisher": "GOV.UK (Foreign, Commonwealth & Development Office)",
    "url": "https://www.gov.uk/foreign-travel-advice/india/getting-help"
  },
  {
    "kind": "web",
    "id": "govuk-japan-help",
    "title": "Japan travel advice – Getting help",
    "publisher": "GOV.UK (Foreign, Commonwealth & Development Office)",
    "url": "https://www.gov.uk/foreign-travel-advice/japan/getting-help"
  },
  {
    "kind": "web",
    "id": "govuk-macao-help",
    "title": "Macao travel advice – Getting help",
    "publisher": "GOV.UK (Foreign, Commonwealth & Development Office)",
    "url": "https://www.gov.uk/foreign-travel-advice/macao/getting-help"
  },
  {
    "kind": "web",
    "id": "govuk-taiwan-help",
    "title": "Taiwan travel advice – Getting help",
    "publisher": "GOV.UK (Foreign, Commonwealth & Development Office)",
    "url": "https://www.gov.uk/foreign-travel-advice/taiwan/getting-help"
  },
  {
    "kind": "web",
    "id": "govuk-usa-help",
    "title": "USA travel advice – Getting help",
    "publisher": "GOV.UK (Foreign, Commonwealth & Development Office)",
    "url": "https://www.gov.uk/foreign-travel-advice/usa/getting-help"
  },
  {
    "kind": "web",
    "id": "nhs-999",
    "title": "When to call 999",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-call-999/"
  },
  {
    "kind": "web",
    "id": "nhs-ae",
    "title": "When to go to A&E",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-go-to-ae/"
  },
  {
    "kind": "web",
    "id": "nhs-arthritis",
    "title": "Arthritis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/arthritis/"
  },
  {
    "kind": "web",
    "id": "nhs-as",
    "title": "Ankylosing spondylitis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/ankylosing-spondylitis/"
  },
  {
    "kind": "web",
    "id": "nhs-bakers",
    "title": "Baker's cyst",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/bakers-cyst/"
  },
  {
    "kind": "web",
    "id": "nhs-bursitis",
    "title": "Bursitis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/bursitis/"
  },
  {
    "kind": "web",
    "id": "nhs-chronic-pain",
    "title": "Ways to manage chronic pain",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/live-well/pain/ways-to-manage-chronic-pain/"
  },
  {
    "kind": "web",
    "id": "nhs-costochondritis",
    "title": "Costochondritis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/costochondritis/"
  },
  {
    "kind": "web",
    "id": "nhs-frozen-shoulder",
    "title": "Frozen shoulder",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/frozen-shoulder/"
  },
  {
    "kind": "web",
    "id": "nhs-goitre",
    "title": "Goitre",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/goitre/"
  },
  {
    "kind": "web",
    "id": "nhs-gout",
    "title": "Gout",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/gout/"
  },
  {
    "kind": "web",
    "id": "nhs-heel",
    "title": "Heel pain",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/heel-pain/"
  },
  {
    "kind": "web",
    "id": "nhs-lumps",
    "title": "Lumps",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/lumps/"
  },
  {
    "kind": "web",
    "id": "nhs-migraine",
    "title": "Migraine",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/migraine/"
  },
  {
    "kind": "web",
    "id": "nhs-mortons",
    "title": "Morton's neuroma",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/mortons-neuroma/"
  },
  {
    "kind": "web",
    "id": "nhs-pmr",
    "title": "Polymyalgia rheumatica",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/polymyalgia-rheumatica/"
  },
  {
    "kind": "web",
    "id": "nhs-pregnancy-exercise",
    "title": "Exercise in pregnancy",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/pregnancy/keeping-well/exercise/"
  },
  {
    "kind": "web",
    "id": "nhs-sciatica",
    "title": "Sciatica",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/sciatica/"
  },
  {
    "kind": "web",
    "id": "nhs-sinusitis",
    "title": "Sinusitis (sinus infection)",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/sinusitis-sinus-infection/"
  },
  {
    "kind": "web",
    "id": "nhs-swollen-glands",
    "title": "Swollen glands",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/swollen-glands/"
  },
  {
    "kind": "web",
    "id": "nhs-tailbone",
    "title": "Tailbone (coccyx) pain",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/tailbone-coccyx-pain/"
  },
  {
    "kind": "web",
    "id": "nhs-trigger-finger",
    "title": "Trigger finger",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/trigger-finger/"
  },
  {
    "kind": "web",
    "id": "nice-ng193",
    "title": "Chronic pain (primary and secondary) in over 16s (NG193) – Recommendations",
    "publisher": "NICE",
    "url": "https://www.nice.org.uk/guidance/ng193/chapter/Recommendations"
  },
  {
    "kind": "web",
    "id": "ostax-head-neck",
    "title": "Anatomy and Physiology 2e, 11.3 Axial Muscles of the Head, Neck, and Back",
    "publisher": "OpenStax (Rice University, open textbook)",
    "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/11-3-axial-muscles-of-the-head-neck-and-back"
  },
  {
    "kind": "web",
    "id": "ostax-trunk",
    "title": "Anatomy and Physiology 2e, 11.4 Axial Muscles of the Abdominal Wall and Thorax",
    "publisher": "OpenStax (Rice University, open textbook)",
    "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/11-4-axial-muscles-of-the-abdominal-wall-and-thorax"
  },
  {
    "kind": "web",
    "id": "ostax-upper-limb",
    "title": "Anatomy and Physiology 2e, 11.5 Muscles of the Pectoral Girdle and Upper Limbs",
    "publisher": "OpenStax (Rice University, open textbook)",
    "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs"
  },
  {
    "kind": "web",
    "id": "ostax-lower-limb",
    "title": "Anatomy and Physiology 2e, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs",
    "publisher": "OpenStax (Rice University, open textbook)",
    "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs"
  },
  {
    "kind": "web",
    "id": "doha-2015",
    "title": "Weir A et al. Doha agreement meeting on terminology and definitions in groin pain in athletes. Br J Sports Med 2015;49:768-74",
    "publisher": "PubMed Central (full text)",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4484366/"
  },
  {
    "kind": "web",
    "id": "nhs-cervical-spondylosis",
    "title": "Cervical spondylosis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/cervical-spondylosis/"
  },
  {
    "kind": "web",
    "id": "nhs-osteomyelitis",
    "title": "Osteomyelitis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/osteomyelitis/"
  },
  {
    "kind": "web",
    "id": "nhs-osteoporosis",
    "title": "Osteoporosis",
    "publisher": "NHS",
    "url": "https://www.nhs.uk/conditions/osteoporosis/",
    "date": "reviewed 29 October 2026"
  },
  {
    "kind": "web",
    "id": "pmc-vad-2023",
    "title": "Symptoms of Patients With Vertebral Artery Dissection Presenting to Chiropractors: A Systematic Review and Meta-Analysis. Cureus 2023;15:e51297",
    "publisher": "PubMed Central (full text)",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10822691/"
  },
  {
    "kind": "web",
    "id": "roh-golfers",
    "title": "Golfer’s Elbow/Medial Epicondylitis",
    "publisher": "Royal Orthopaedic Hospital NHS Foundation Trust",
    "url": "https://roh.nhs.uk/services-information/therapy/golfers-elbow"
  },
  {
    "kind": "web",
    "id": "cc-neck-anatomy",
    "title": "Neck Muscles",
    "publisher": "Cleveland Clinic",
    "url": "https://my.clevelandclinic.org/health/body/21670-neck-muscles"
  },
  {
    "kind": "web",
    "id": "kenhub-levator",
    "title": "Levator scapulae muscle",
    "publisher": "Kenhub",
    "url": "https://www.kenhub.com/en/library/anatomy/levator-scapulae-muscle"
  },
  {
    "kind": "web",
    "id": "kenhub-deltoid",
    "title": "Deltoid muscle",
    "publisher": "Kenhub",
    "url": "https://www.kenhub.com/en/library/anatomy/the-deltoid-muscle"
  },
  {
    "kind": "web",
    "id": "kenhub-triceps",
    "title": "Triceps brachii muscle",
    "publisher": "Kenhub",
    "url": "https://www.kenhub.com/en/library/anatomy/triceps-brachii-muscle"
  },
  {
    "kind": "web",
    "id": "kenhub-latissimus",
    "title": "Latissimus dorsi muscle",
    "publisher": "Kenhub",
    "url": "https://www.kenhub.com/en/library/anatomy/latissimus-dorsi-muscle"
  },
  {
    "kind": "web",
    "id": "kenhub-gastrocnemius",
    "title": "Gastrocnemius muscle",
    "publisher": "Kenhub",
    "url": "https://www.kenhub.com/en/library/anatomy/gastrocnemius-muscle"
  },
  {
    "kind": "web",
    "id": "kenhub-fibularis",
    "title": "Fibularis (peroneus) longus muscle",
    "publisher": "Kenhub",
    "url": "https://www.kenhub.com/en/library/anatomy/peroneus-longus-muscle"
  },
  {
    "kind": "web",
    "id": "medlineplus-heart-attack",
    "title": "Heart attack",
    "publisher": "MedlinePlus (U.S. National Library of Medicine)",
    "url": "https://medlineplus.gov/ency/article/000195.htm"
  },
  {
    "kind": "web",
    "id": "ros-exercise-safely",
    "title": "How to exercise safely for bones",
    "publisher": "Royal Osteoporosis Society",
    "url": "https://theros.org.uk/information-and-support/exercise/how-to-exercise-safely-for-bones/"
  },
  {
    "kind": "web",
    "id": "glos-fight-bite",
    "title": "Fight Bite Injury",
    "publisher": "Gloucestershire Hospitals NHS Foundation Trust",
    "url": "https://www.gloshospitals.nhs.uk/our-services/services-we-offer/trauma-orthopaedics/hand-clinic/hand-trauma/the-fight-bite-injury/"
  },
  {
    "kind": "web",
    "id": "lincs-achilles",
    "title": "Achilles tendon pain",
    "publisher": "Lincolnshire NHS physiotherapy",
    "url": "https://www.lincsphysio.nhs.uk/self-care/specific-conditions/achilles-tendon-pain"
  },
  {
    "kind": "web",
    "id": "cc-facet-arthropathy",
    "title": "Facet Arthropathy",
    "publisher": "Cleveland Clinic",
    "url": "https://my.clevelandclinic.org/health/diseases/facet-arthropathy",
    "date": "last updated 18 November 2025"
  },
  {
    "kind": "web",
    "id": "cc-cervicogenic-headache",
    "title": "Cervicogenic Headache",
    "publisher": "Cleveland Clinic",
    "url": "https://my.clevelandclinic.org/health/diseases/cervicogenic-headache",
    "date": "last updated 11 July 2024"
  },
  {
    "kind": "web",
    "id": "cc-bone-marrow-edema",
    "title": "Bone Marrow Edema",
    "publisher": "Cleveland Clinic",
    "url": "https://my.clevelandclinic.org/health/diseases/24622-bone-marrow-edema",
    "date": "last updated 3 January 2023"
  },
  {
    "kind": "web",
    "id": "aaos-pcl",
    "title": "Posterior Cruciate Ligament Injuries",
    "publisher": "AAOS OrthoInfo",
    "url": "https://www.orthoinfo.org/diseases--conditions/posterior-cruciate-ligament-injuries"
  },
  {
    "kind": "web",
    "id": "msd-nerve-root",
    "title": "Nerve Root Disorders",
    "publisher": "MSD Manual Professional Version",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/nerve-root-disorders"
  },
  {
    "kind": "web",
    "id": "aapmr-cervical-radiculopathy",
    "title": "Cervical Radiculopathy",
    "publisher": "AAPM&R PM&R KnowledgeNow",
    "url": "https://now.aapmr.org/cervical-radiculopathy/",
    "date": "last updated 27 March 2024"
  },
  {
    "kind": "web",
    "id": "pmc-neupsig-2023",
    "title": "Schmid AB, et al. Recommendations for terminology and the identification of neuropathic pain in people with spine-related leg pain. Outcomes from the NeuPSIG working group. Pain. 2023",
    "publisher": "PubMed Central",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10348639/"
  },
  {
    "kind": "web",
    "id": "pubmed-walters-1991",
    "title": "Walters G, et al. Magnetic resonance imaging of acute symptomatic Schmorl's node formation. Pediatr Emerg Care. 1991;7(5):294-6",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/1754491/"
  },
  {
    "kind": "web",
    "id": "pubmed-lippa-2017",
    "title": "Lippa L, et al. Loss of cervical lordosis: What is the prognosis? J Craniovertebr Junction Spine. 2017;8(1):9-14",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/28250631/"
  },
  {
    "kind": "web",
    "id": "leeds-patellar-tendinopathy",
    "title": "Patella tendinopathy",
    "publisher": "Leeds Community Healthcare NHS Trust",
    "url": "https://leedscommunityhealthcare.nhs.uk/our-services-a-z/musculoskeletal-msk/knee-problems/known-diagnosed-knee-problems/patella-tendonopathy/"
  },
  {
    "kind": "web",
    "id": "nass-bulge-herniation",
    "title": "What is the difference between a disc bulge and a herniation?",
    "publisher": "North American Spine Society (NASS)",
    "url": "https://www.spine.org/KnowYourBack/Conditions/Degenerative-Conditions/Bulge-Herniation",
    "date": "updated December 2016"
  },
  {
    "kind": "web",
    "id": "pmc-rahme-2008",
    "title": "Rahme R, Moussa R. The Modic vertebral endplate and marrow changes: pathologic significance and relation to low back pain and segmental instability of the lumbar spine. AJNR Am J Neuroradiol. 2008;29(5):838-42",
    "publisher": "PubMed Central",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8128601/"
  },
  {
    "kind": "web",
    "id": "statpearls-cervical-radiculopathy",
    "title": "Cervical Radiculopathy",
    "publisher": "StatPearls - NCBI Bookshelf",
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK441828/",
    "date": "updated 6 August 2025"
  },
  {
    "kind": "web",
    "id": "statpearls-knee-effusion",
    "title": "Knee Effusion",
    "publisher": "StatPearls - NCBI Bookshelf",
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK532279/",
    "date": "updated 26 February 2024"
  },
  {
    "kind": "web",
    "id": "statpearls-suboccipital",
    "title": "Anatomy, Head and Neck, Suboccipital Muscles",
    "publisher": "StatPearls - NCBI Bookshelf",
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK567762/",
    "date": "updated 1 January 2023"
  }
];

export const SOURCE_MAP = Object.fromEntries(SOURCES.map(s => [s.id, s])) as Record<string, EvidenceSource>;

export const GUIDANCE_EVIDENCE: Record<GuidanceGroupId, Citation[][]> = {
  "headNeck": [
    [
      {
        "support": "direct",
        "source": "nhs-neck",
        "locator": "Page summary",
        "quote": "Most neck pain only lasts a few weeks."
      },
      {
        "support": "partial",
        "source": "nhs-tth",
        "locator": "Symptoms of a tension headache",
        "quote": "Tension headaches last at least 30 minutes but they can last much longer, sometimes for several days.",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "direct",
        "source": "nhs-neck",
        "locator": "How you can ease neck pain yourself – Don’t",
        "quote": "better to keep your neck moving"
      },
      {
        "support": "direct",
        "source": "nhs-neck",
        "locator": "How you can ease neck pain yourself – Do",
        "quote": "put heat or cold packs on your neck"
      },
      {
        "support": "direct",
        "source": "nhs-neck",
        "locator": "How you can ease neck pain yourself – Do",
        "quote": "try neck flexibility exercises"
      }
    ],
    [
      {
        "support": "direct",
        "source": "nhs-tth",
        "locator": "How to ease a tension headache – Do",
        "quote": "try doing activities to help you relax like exercise, yoga and massage"
      },
      {
        "support": "direct",
        "source": "nhs-tth",
        "locator": "How to ease a tension headache – Do",
        "quote": "try changing your sleeping habits"
      },
      {
        "support": "partial",
        "source": "efns-tth-2010",
        "locator": "Abstract – Recommendations",
        "quote": "Information, reassurance and identification of trigger factors may be rewarding.",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "direct",
        "source": "nice-cg150",
        "locator": "Recommendation 1.2.7 (Medication overuse headache)",
        "anchor": "cg150-1_2_7",
        "quote": "triptans, opioids, ergots or combination analgesic medications on 10 days per month or more"
      },
      {
        "support": "direct",
        "source": "nice-cg150",
        "locator": "Recommendation 1.2.7 (Medication overuse headache)",
        "anchor": "cg150-1_2_7",
        "quote": "either alone or in any combination, on 15 days per month or more"
      }
    ],
    [
      {
        "support": "partial",
        "source": "nhs-neck",
        "locator": "Non-urgent advice: See a GP if",
        "quote": "neck pain or stiffness does not go away after a few weeks",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      },
      {
        "support": "direct",
        "source": "nice-cg150",
        "locator": "Recommendation 1.1.1 (Assessment)",
        "anchor": "cg150-1_1_1",
        "quote": "a substantial change in the characteristics of their headache"
      }
    ]
  ],
  "shoulderArm": [
    [
      {
        "support": "partial",
        "source": "lewis-2016",
        "locator": "Abstract – Introduction",
        "quote": "a graduated and well-constructed exercise approach confers at least equivalent benefit as that derived from surgery",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      },
      {
        "support": "partial",
        "source": "nhs-shoulder",
        "locator": "How to ease shoulder pain yourself – Do",
        "quote": "try shoulder exercises for 6 to 8 weeks to stop pain returning",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "direct",
        "source": "nhs-shoulder",
        "locator": "How to ease shoulder pain yourself – Don’t",
        "quote": "do not completely stop using your shoulder"
      },
      {
        "support": "direct",
        "source": "nhs-shoulder",
        "locator": "How to ease shoulder pain yourself – Don’t",
        "quote": "do not do things that seem to make it worse"
      }
    ],
    [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain.",
        "locator": "When to stop"
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "quote": "If you start to feel unwell stop these exercises immediately.",
        "locator": "Before you start"
      }
    ],
    [
      {
        "support": "partial",
        "source": "nhs-shoulder",
        "locator": "Non-urgent advice: See a GP if",
        "quote": "shoulder pain is getting worse or does not improve after 2 weeks",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      },
      {
        "support": "direct",
        "source": "nhs-shoulder",
        "locator": "Non-urgent advice: See a GP if",
        "quote": "it's very difficult to move your arm or shoulder"
      },
      {
        "support": "direct",
        "source": "nhs-shoulder",
        "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if",
        "quote": "you have sudden or very bad shoulder pain"
      },
      {
        "support": "direct",
        "source": "nhs-shoulder",
        "locator": "Urgent advice: Ask for an urgent GP appointment or get help from NHS 111 if",
        "quote": "your arm or shoulder has changed shape or is badly swollen"
      }
    ]
  ],
  "elbowHand": [
    [
      {
        "support": "partial",
        "source": "nhs-tennis",
        "locator": "Page summary",
        "quote": "It usually goes away with rest but can sometimes last over a year.",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      },
      {
        "support": "direct",
        "source": "nhs-tennis",
        "locator": "Things you can do to help ease tennis elbow – Do",
        "quote": "avoid or reduce activities that make your symptoms worse"
      },
      {
        "support": "direct",
        "source": "nhs-tennis",
        "locator": "Things you can do to help ease tennis elbow – Do",
        "quote": "try wearing a forearm strap or a wrist or elbow brace"
      },
      {
        "support": "partial",
        "source": "nhs-tennis",
        "locator": "Treatments for tennis elbow",
        "quote": "stretching and strengthening exercises for your wrist and forearm",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      },
      {
        "support": "partial",
        "source": "roh-golfers",
        "quote": "Exercises of stretching and a strengthening programme can help.",
        "locator": "Patient information",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "direct",
        "source": "coombes-2013",
        "locator": "Abstract – Design, setting, and patients",
        "quote": "unilateral lateral epicondylalgia of longer than 6"
      },
      {
        "support": "direct",
        "source": "coombes-2013",
        "locator": "Abstract – Results",
        "quote": "Corticosteroid injection resulted in lower complete recovery or much improvement at 1 year vs placebo injection"
      },
      {
        "support": "direct",
        "source": "coombes-2013",
        "locator": "Abstract – Results",
        "quote": "greater 1-year recurrence"
      }
    ],
    [
      {
        "support": "partial",
        "source": "nhs-cts",
        "locator": "How to treat carpal tunnel syndrome (CTS) yourself",
        "quote": "Stop or cut down on anything that causes you to frequently bend your wrist or grip hard",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      },
      {
        "support": "direct",
        "source": "hse-dse-breaks",
        "quote": "Take short breaks often, rather than longer ones less often.",
        "locator": "Patient information"
      }
    ],
    [
      {
        "support": "direct",
        "source": "nhs-cts",
        "locator": "Symptoms of carpal tunnel syndrome (CTS)",
        "quote": "usually worse at night"
      },
      {
        "support": "direct",
        "source": "nhs-cts",
        "locator": "Wear a wrist splint",
        "quote": "You wear it at night while you sleep."
      },
      {
        "support": "partial",
        "source": "nhs-cts",
        "locator": "Non-urgent advice: See a GP if",
        "quote": "your carpal tunnel syndrome symptoms are getting worse or are not going away",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ]
  ],
  "chestAbdomen": [
    [
      {
        "support": "partial",
        "source": "nhs-chest",
        "locator": "Page summary",
        "quote": "Most chest pain is not a sign of anything serious but get medical advice just in case.",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      },
      {
        "support": "partial",
        "source": "nhs-stomach",
        "locator": "Other causes of stomach ache",
        "quote": "Do not self-diagnose.",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "partial",
        "source": "nhs-chest",
        "locator": "Chest pain symptoms and possible causes",
        "quote": "Starts after chest injury or chest exercise, may get worse when you breathe in, feels better when resting the muscle",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "direct",
        "source": "nhs-sprains",
        "quote": "try to avoid heat (such as hot baths and heat packs), alcohol and massages for the first couple of days.",
        "locator": "Patient information"
      },
      {
        "support": "direct",
        "source": "nhs-sprains",
        "quote": "When you can move the injured area without pain stopping you, try to keep moving it",
        "locator": "Patient information"
      }
    ],
    [
      {
        "support": "partial",
        "source": "nhs-sprains",
        "locator": "Non-urgent advice: See a GP if",
        "quote": "getting worse or not feeling better after treating it yourself",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      },
      {
        "support": "direct",
        "source": "nhs-stomach",
        "locator": "See a GP if:",
        "quote": "does not go away or keeps coming back"
      }
    ]
  ],
  "back": [
    [
      {
        "support": "direct",
        "source": "nhs-back",
        "locator": "Page summary",
        "quote": "It usually improves within a few weeks but can sometimes last longer or keep coming back."
      },
      {
        "support": "direct",
        "source": "acp-lbp-2017",
        "locator": "Abstract – Recommendation 1",
        "quote": "most patients with acute or subacute low back pain improve over time regardless of treatment"
      }
    ],
    [
      {
        "support": "direct",
        "source": "nice-ng59",
        "locator": "Recommendation 1.2.2",
        "anchor": "ng59-1_2_2",
        "quote": "specific needs, preferences and capabilities into account when choosing the type of exercise"
      },
      {
        "support": "direct",
        "source": "nice-ng59",
        "locator": "Recommendation 1.1.4",
        "anchor": "ng59-1_1_4",
        "quote": "Do not routinely offer imaging in a non-specialist setting"
      }
    ],
    [
      {
        "support": "direct",
        "source": "nice-ng59",
        "locator": "Recommendation 1.2.1",
        "anchor": "ng59-1_2_1",
        "quote": "encouragement to continue with normal activities"
      },
      {
        "support": "direct",
        "source": "nhs-back",
        "locator": "How to ease back pain yourself – Don’t",
        "quote": "do not stay in bed for long periods of time"
      }
    ],
    [
      {
        "support": "direct",
        "source": "acp-lbp-2017",
        "locator": "Abstract – Recommendation 1",
        "quote": "superficial heat (moderate-quality evidence)"
      },
      {
        "support": "direct",
        "source": "nhs-back",
        "locator": "Exercises and stretches for back pain",
        "quote": "Activities like walking, swimming, yoga and pilates may also help ease back pain."
      },
      {
        "support": "partial",
        "source": "acp-lbp-2017",
        "locator": "Abstract – Recommendation 2",
        "quote": "For patients with chronic low back pain, clinicians and patients should initially select nonpharmacologic treatment with exercise",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "direct",
        "source": "nice-ng59",
        "locator": "Recommendation 1.2.26",
        "anchor": "ng59-1_2_26",
        "quote": "Do not offer paracetamol alone for managing low back pain."
      },
      {
        "support": "direct",
        "source": "nice-ng59",
        "locator": "Recommendation 1.2.22",
        "anchor": "ng59-1_2_22",
        "quote": "Consider oral NSAIDs for managing low back pain"
      },
      {
        "support": "direct",
        "source": "nhs-back",
        "locator": "How to ease back pain yourself – Do",
        "quote": "check with a pharmacist or GP"
      }
    ],
    [
      {
        "support": "partial",
        "source": "nhs-back",
        "locator": "Treatments for back pain",
        "quote": "cognitive behavioural therapy (CBT) to help you cope with the pain",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "partial",
        "source": "nhs-back",
        "locator": "Non-urgent advice: See a GP if",
        "quote": "it does not improve after treating it at home for a few weeks",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ]
  ],
  "hipThigh": [
    [
      {
        "support": "partial",
        "source": "nhs-hip",
        "locator": "How you can ease hip pain – Do",
        "quote": "best to keep moving if you can, but try not to overdo things",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "direct",
        "source": "leap-2018",
        "locator": "Abstract – Conclusions",
        "quote": "Education plus exercise performed better than corticosteroid injection use."
      },
      {
        "support": "direct",
        "source": "leap-2018",
        "locator": "Abstract – Conclusions",
        "quote": "At 52 week follow-up, education plus exercise led to better global improvement than corticosteroid injection use, but no difference in pain intensity."
      }
    ],
    [
      {
        "support": "direct",
        "source": "holmich-1999",
        "locator": "Abstract – Interpretation",
        "quote": "is very effective in the treatment of athletes with long-standing adductor-related groin pain"
      }
    ],
    [
      {
        "support": "partial",
        "source": "nice-ng226",
        "locator": "Recommendation 1.1.1",
        "anchor": "ng226-1_1_1",
        "quote": "are 45 or over and",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      },
      {
        "support": "direct",
        "source": "nice-ng226",
        "locator": "Recommendation 1.2.2",
        "anchor": "ng226-1_2_2",
        "quote": "the core treatments for the condition are therapeutic exercise and weight management"
      },
      {
        "support": "direct",
        "source": "nhs-hip",
        "locator": "Common causes of hip pain",
        "quote": "Over 45 years of age, pain worse when walking and stiffness after moving"
      }
    ],
    [
      {
        "support": "direct",
        "source": "nhs-sprains",
        "quote": "When you can move the injured area without pain stopping you, try to keep moving it",
        "locator": "Patient information"
      }
    ]
  ],
  "knee": [
    [
      {
        "support": "direct",
        "source": "pfp-consensus-2016",
        "locator": "Exercise therapy (recommendation)",
        "quote": "Combining hip and knee exercises is recommended to reduce pain and improve function in the short, medium and long term"
      },
      {
        "support": "partial",
        "source": "jospt-pfp-2019",
        "locator": "Abstract",
        "quote": "worsening of pain accompanying lower-limb loading activities",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "direct",
        "source": "nice-ng226",
        "locator": "Recommendation 1.3.1",
        "anchor": "ng226-1_3_1",
        "quote": "offer therapeutic exercise tailored to their needs (for example, local muscle strengthening, general aerobic fitness)"
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain.",
        "locator": "When to stop"
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "quote": "If you start to feel unwell stop these exercises immediately.",
        "locator": "Before you start"
      }
    ],
    [
      {
        "support": "direct",
        "source": "nice-ng226",
        "locator": "Recommendation 1.1.1",
        "anchor": "ng226-1_1_1",
        "quote": "morning stiffness that lasts no longer than 30 minutes"
      },
      {
        "support": "direct",
        "source": "nice-ng226",
        "locator": "Recommendation 1.2.2",
        "anchor": "ng226-1_2_2",
        "quote": "the core treatments for the condition are therapeutic exercise and weight management"
      },
      {
        "support": "partial",
        "source": "nhs-oa-treatment",
        "locator": "Exercise",
        "quote": "regular exercise that keeps you active, builds up muscle and strengthens the joints usually helps to improve symptoms",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      },
      {
        "support": "direct",
        "source": "nice-ng226",
        "locator": "Recommendation 1.4.2",
        "anchor": "ng226-1_4_2",
        "quote": "Offer a topical non-steroidal anti-inflammatory drug (NSAID) to people with knee osteoarthritis."
      },
      {
        "support": "direct",
        "source": "nhs-ibuprofen",
        "locator": "Common side effects",
        "quote": "less likely to get side effects from ibuprofen gel or spray"
      }
    ],
    [
      {
        "support": "partial",
        "source": "nhs-sprains",
        "locator": "How to treat sprains and strains yourself",
        "quote": "For the first 2 to 3 days after a sprain or strain, follow the 5 steps known as PRICE therapy",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "direct",
        "source": "nhs-knee",
        "locator": "Urgent advice: Get advice from 111 now if",
        "quote": "your knee locks, gives way or painfully clicks"
      },
      {
        "support": "direct",
        "source": "nhs-knee",
        "locator": "Urgent advice: Get advice from 111 now if",
        "quote": "you cannot move your knee or put any weight on it"
      },
      {
        "support": "direct",
        "source": "nhs-knee",
        "locator": "Urgent advice: Get advice from 111 now if",
        "quote": "your knee is badly swollen or has changed shape"
      }
    ]
  ],
  "legFoot": [
    [
      {
        "support": "direct",
        "source": "aaos-plantar",
        "locator": "Nonsurgical Treatment – Stretching",
        "quote": "Stretching your calves and plantar fascia is the most effective way to relieve the pain"
      },
      {
        "support": "direct",
        "source": "nhs-plantar",
        "locator": "How to ease plantar fasciitis yourself – Do",
        "quote": "use insoles or heel pads in your shoes"
      },
      {
        "support": "direct",
        "source": "nhs-plantar",
        "locator": "How to ease plantar fasciitis yourself – Do",
        "quote": "wear shoes with cushioned heels and good arch support"
      },
      {
        "support": "partial",
        "source": "aaos-plantar",
        "locator": "Treatment",
        "quote": "More than 90% of patients with plantar fasciitis will improve within 10 months of starting simple treatment methods.",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      }
    ],
    [
      {
        "support": "partial",
        "source": "alfredson-1998",
        "locator": "Abstract",
        "quote": "after 12 weeks of eccentric training",
        "note": {
          "zh": "来源针对某一病症或一般情况；本项目把它概括为这一部位的一般处理原则，不针对个人情况。",
          "en": "The source concerns a specific condition or general situation; this project summarises it as a general principle for this body area, not advice for an individual.",
          "ja": "出典は特定の病気や一般的な状況についての資料です。本プロジェクトはこれをこの部位の一般的な対処の原則としてまとめており、個人向けの助言ではありません。"
        }
      },
      {
        "support": "direct",
        "source": "aaos-achilles-tendinitis",
        "locator": "Description",
        "quote": "There are two types of Achilles tendinitis, based on which part of the tendon is inflamed."
      },
      {
        "support": "direct",
        "source": "aaos-achilles-tendinitis",
        "locator": "Nonsurgical Treatment – Eccentric Strengthening",
        "quote": "Eccentric strengthening can be beneficial for noninsertional Achilles tendinitis."
      },
      {
        "support": "direct",
        "source": "aaos-achilles-tendinitis",
        "locator": "Nonsurgical Treatment – Eccentric Strengthening",
        "quote": "These exercises can cause damage to the Achilles tendon if they are not done correctly."
      },
      {
        "support": "direct",
        "source": "aaos-achilles-tendinitis",
        "locator": "Nonsurgical Treatment – Eccentric Strengthening",
        "quote": "At first, they should be performed under the supervision of a physical therapist."
      }
    ],
    [
      {
        "support": "direct",
        "source": "aaos-ankle",
        "locator": "Nonsurgical Treatment – Phase 1",
        "quote": "Early weightbearing as tolerated is typically recommended during this phase."
      },
      {
        "support": "direct",
        "source": "aaos-ankle",
        "locator": "Nonsurgical Treatment – Phase 2/3",
        "quote": "Proprioception (balance) retraining exercises"
      },
      {
        "support": "direct",
        "source": "aaos-ankle",
        "locator": "Nonsurgical Treatment – Phase 1",
        "quote": "For a Grade 2 sprain, a removable plastic device, such as a walking boot or aircast brace, can provide support."
      },
      {
        "support": "direct",
        "source": "aaos-ankle",
        "locator": "Nonsurgical Treatment – Phase 1",
        "quote": "Grade 3 sprains may require a short leg cast or cast-brace for 10 to 14 days."
      },
      {
        "support": "direct",
        "source": "aaos-ankle",
        "locator": "Nonsurgical Treatment – Phase 2",
        "quote": "It is important to end ankle immobilization during this phase to avoid stiffness."
      },
      {
        "support": "direct",
        "source": "aaos-ankle",
        "locator": "Preventing Ankle Sprains",
        "quote": "The best way to prevent ankle sprains is to maintain good muscle strength, balance, and flexibility."
      }
    ],
    [
      {
        "support": "direct",
        "source": "nhs-shin",
        "locator": "Things you can do to help with shin splints – Don’t",
        "quote": "build your exercise routine back up slowly"
      },
      {
        "support": "direct",
        "source": "aaos-shin",
        "locator": "Doctor Examination – Stress Fracture",
        "quote": "If your shin splints are not responsive to treatment, your doctor may want to make sure you do not have a stress fracture."
      }
    ],
    [
      {
        "support": "direct",
        "source": "nhs-pad",
        "locator": "Symptoms of peripheral arterial disease (PAD)",
        "quote": "pain in your legs when walking that goes away when you stop and rest for a few minutes"
      },
      {
        "support": "partial",
        "source": "nhs-pad",
        "locator": "Things you can do to help with peripheral arterial disease (PAD)",
        "quote": "do not smoke because it can make your symptoms worse",
        "note": {
          "zh": "NHS 现在只说吸烟会使外周动脉病症状加重，此页已不再称吸烟为风险因素；“尤其吸烟或糖尿病患者”是本项目的提示。",
          "en": "NHS now says only that smoking can make PAD symptoms worse; this page no longer calls smoking a risk factor. \"Especially in smokers or people with diabetes\" is this project's prompt.",
          "ja": "NHS は現在、喫煙で末梢動脈疾患の症状が悪化するとだけ述べ、このページでは喫煙を危険因子と呼んでいません。「特に喫煙者や糖尿病の人」は本プロジェクトによる注意書きです。"
        }
      },
      {
        "support": "direct",
        "source": "nhs-pad",
        "locator": "Non-urgent advice: See a GP if",
        "quote": "the pain is in your calves, thighs, feet or bottom when walking and goes away after resting for a few minutes"
      }
    ]
  ]
};

export interface SafetyClaim {
  claim: L;
  cites: Citation[];
}

export const MED_SAFETY_EVIDENCE: SafetyClaim[] = [
  {
    "claim": {
      "zh": "口服抗炎药的高风险人群（胃溃疡史、肾/心脏病、血压、哮喘、怀孕、65 岁以上、正在服用其他药物）应先问医生或药师",
      "en": "People at higher risk from anti-inflammatory tablets (ulcer history, kidney or heart disease, blood pressure, asthma, pregnancy, over 65, other medicines) should ask first",
      "ja": "飲み薬の消炎鎮痛薬でリスクが高い人（潰瘍歴、腎臓・心臓病、血圧、ぜんそく、妊娠、65歳以上、他の薬を服用中）はまず相談"
    },
    "cites": [
      {
        "support": "direct",
        "source": "nhsinform-nsaids",
        "locator": "Warnings and precautions",
        "quote": "Ask a pharmacist or doctor for advice before taking an NSAID if you"
      },
      {
        "support": "direct",
        "source": "nhsinform-nsaids",
        "locator": "Warnings and precautions",
        "quote": "are over 65 years of age"
      },
      {
        "support": "partial",
        "source": "nhs-ibuprofen",
        "locator": "Who can and cannot use ibuprofen",
        "quote": "you have a stomach ulcer or you",
        "note": {
          "zh": "NHS 列出胃溃疡、心肝肾疾病、凝血问题、怀孕等不适合情形；“抗血小板药（包括阿司匹林）”属本项目补充，原文以抗凝药等相互作用药物为例。",
          "en": "NHS lists ulcers, heart, liver or kidney conditions, clotting problems and pregnancy; \"antiplatelets including aspirin\" is this project’s addition — the source gives anticoagulants as an interacting example.",
          "ja": "NHSは潰瘍、心臓・肝臓・腎臓の病気、凝固の問題、妊娠などを挙げています。「抗血小板薬（アスピリンを含む）」は本プロジェクトの追加で、原文は相互作用の例として抗凝固薬を挙げています。"
        }
      }
    ]
  },
  {
    "claim": {
      "zh": "怀孕 20 周后避免抗炎药",
      "en": "Avoid anti-inflammatories from 20 weeks of pregnancy",
      "ja": "妊娠20週以降は消炎鎮痛薬を避ける"
    },
    "cites": [
      {
        "support": "direct",
        "source": "fda-nsaid-pregnancy",
        "locator": "What safety concern is FDA announcing?",
        "quote": "use of nonsteroidal anti-inflammatory drugs (NSAIDs) around 20 weeks or later in pregnancy may cause rare but serious kidney problems in an unborn baby"
      }
    ]
  },
  {
    "claim": {
      "zh": "服用氟喹诺酮类期间出现肌腱痛或肿胀：停药、立即联系医生、让患处休息",
      "en": "Tendon pain or swelling on a fluoroquinolone: stop it, contact the prescriber, rest the area",
      "ja": "ニューキノロン系の服用中に腱の痛み・腫れ：中止し、すぐ連絡し、患部を休める"
    },
    "cites": [
      {
        "support": "direct",
        "source": "mhra-fq",
        "locator": "Advice for healthcare professionals to provide to patients",
        "quote": "stop taking your fluoroquinolone antibiotic and contact your doctor immediately"
      },
      {
        "support": "partial",
        "source": "mhra-fq",
        "locator": "Advice for healthcare professionals to provide to patients",
        "quote": "rest the painful area until you can see your doctor",
        "note": {
          "zh": "原文为“让疼痛部位休息直到见到医生”；“避免运动”是本项目据此的说法。",
          "en": "The source says to rest the painful area until seen; \"avoid exercise\" is this project’s wording.",
          "ja": "原文は「受診まで痛む部位を休ませる」で、「運動を避ける」は本プロジェクトの表現です。"
        }
      }
    ]
  },
  {
    "claim": {
      "zh": "对乙酰氨基酚不超过每日最大量，注意复方感冒药中也含有",
      "en": "Do not exceed the daily maximum of paracetamol; cold remedies may also contain it",
      "ja": "アセトアミノフェンは1日最大量を超えない。かぜ薬にも含まれる"
    },
    "cites": [
      {
        "support": "direct",
        "source": "nhs-paracetamol",
        "locator": "How and when to take paracetamol",
        "quote": "avoid taking paracetamol at the same time as other medicines containing paracetamol, for example, cold and flu remedies"
      }
    ]
  },
  {
    "claim": {
      "zh": "本页不能作为自行更改处方治疗的依据，用药疑问请联系处方医生或药师",
      "en": "This page does not authorize changes to prescribed treatment; contact the prescriber or pharmacist with concerns",
      "ja": "このページは処方治療の変更の根拠にはなりません。疑問は処方医や薬剤師に相談してください"
    },
    "cites": [
      {
        "support": "none",
        "note": {
          "zh": "这是本工具的适用范围说明，不是关于所有药物均不得停用的医学结论。",
          "en": "This states the tool’s scope, not a medical claim that all medicines must always be continued.",
          "ja": "このツールの適用範囲の説明で、すべての薬を常に続けるという医学的結論ではありません。"
        }
      }
    ]
  }
];
