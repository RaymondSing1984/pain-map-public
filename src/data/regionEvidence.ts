// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { Citation } from './types';

export const REGION_EVIDENCE: Record<string, Citation[]> = {
  "headFront": [
    {
      "support": "direct",
      "source": "nhs-migraine",
      "locator": "Page summary",
      "quote": "Migraine is a condition that causes symptoms such as a severe headache, feeling sick and sensitivity to light."
    },
    {
      "support": "direct",
      "source": "nhs-sinusitis",
      "locator": "Symptoms of sinusitis",
      "quote": "pain, swelling and tenderness around your cheeks, eyes or forehead"
    },
    {
      "support": "direct",
      "source": "nice-cg150",
      "locator": "Recommendation 1.2.7 (Medication overuse headache)",
      "anchor": "cg150-1_2_7",
      "quote": "triptans, opioids, ergots or combination analgesic medications on 10 days per month or more"
    }
  ],
  "neckFront": [
    {
      "support": "partial",
      "source": "nhs-swollen-glands",
      "locator": "Page summary",
      "quote": "Swollen glands are usually a sign the body is fighting an infection.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-goitre",
      "locator": "Page summary",
      "quote": "A goitre is a lump or swelling at the front of the neck caused by a swollen thyroid."
    },
    {
      "support": "partial",
      "source": "nhs-lumps",
      "locator": "See a GP if",
      "quote": "you have a swelling on the side of your neck, armpit or groin that does not go down within 2 weeks",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-swollen-glands",
      "locator": "See a GP if",
      "quote": "they're getting bigger or they've not gone down within 1 week"
    },
    {
      "support": "direct",
      "source": "nhs-swollen-glands",
      "locator": "See a GP if",
      "quote": "they feel hard or do not move when you press them"
    }
  ],
  "chest": [
    {
      "support": "partial",
      "source": "nhs-chest",
      "locator": "Chest pain symptoms and possible causes",
      "quote": "In most cases, chest pain is not caused by a heart problem.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-costochondritis",
      "locator": "Page summary",
      "quote": "Costochondritis is inflammation where your ribs join the bone in the middle of your chest (breastbone)."
    },
    {
      "support": "direct",
      "source": "nhs-shingles",
      "locator": "Symptoms of shingles",
      "quote": "a tingling or painful feeling in an area of skin"
    }
  ],
  "shoulderFront": [
    {
      "support": "partial",
      "source": "nhs-frozen-shoulder",
      "locator": "Page summary",
      "quote": "Frozen shoulder means your shoulder is painful and stiff for months, sometimes years.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-frozen-shoulder",
      "locator": "Causes of frozen shoulder",
      "quote": "you have diabetes"
    },
    {
      "support": "partial",
      "source": "nhs-pmr",
      "locator": "Symptoms of polymyalgia rheumatica",
      "quote": "The main symptom is muscle stiffness in the morning that lasts longer than 45 minutes.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-pmr",
      "locator": "Causes of polymyalgia rheumatica",
      "quote": "very rare in people younger than 50"
    },
    {
      "support": "partial",
      "source": "nhs-angina",
      "locator": "Symptoms of angina",
      "quote": "The main symptom of angina is sudden pain in your chest, neck, shoulders, jaw or arms.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "upperArmFront": [
    {
      "support": "partial",
      "source": "aaos-cervical-radiculopathy",
      "locator": "Description",
      "quote": "occurs when a nerve in the neck is compressed or irritated where it branches away from the spinal cord",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "aaos-cervical-radiculopathy",
      "locator": "Symptoms",
      "quote": "Tingling or the feeling of \"pins and needles\" in the fingers or hand"
    }
  ],
  "forearmFront": [
    {
      "support": "partial",
      "source": "nhs-cts",
      "locator": "Symptoms of carpal tunnel syndrome (CTS)",
      "quote": "numb hands",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "partial",
      "source": "aaos-cervical-radiculopathy",
      "locator": "Description",
      "quote": "occurs when a nerve in the neck is compressed or irritated where it branches away from the spinal cord",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "hand": [
    {
      "support": "direct",
      "source": "nhs-cts",
      "locator": "Symptoms of carpal tunnel syndrome (CTS)",
      "quote": "They're usually worse at night."
    },
    {
      "support": "direct",
      "source": "nhs-cts",
      "locator": "Wear a wrist splint",
      "quote": "You wear it at night while you sleep."
    },
    {
      "support": "direct",
      "source": "aaos-dequervain",
      "locator": "Description",
      "quote": "This condition can cause pain and tenderness along the thumb side of the wrist."
    },
    {
      "support": "direct",
      "source": "nhs-arthritis",
      "locator": "Page summary",
      "quote": "Arthritis is a condition that causes pain, swelling and stiffness in one or more joints."
    },
    {
      "support": "direct",
      "source": "nhs-trigger-finger",
      "locator": "Symptoms of trigger finger",
      "quote": "The main symptom of trigger finger is your finger or thumb getting stuck in a bent position"
    }
  ],
  "abdomen": [
    {
      "support": "partial",
      "source": "nhs-stomach",
      "locator": "Other causes of stomach ache",
      "quote": "Do not self-diagnose.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "flank": [
    {
      "support": "direct",
      "source": "nhs-kidney-stones",
      "locator": "Symptoms of kidney stones",
      "quote": "usually starts in the side of your tummy (abdomen) or lower back"
    },
    {
      "support": "direct",
      "source": "nhs-kidney-infection",
      "locator": "Symptoms of a kidney infection",
      "quote": "pain in your lower back or side"
    },
    {
      "support": "direct",
      "source": "nhs-shingles",
      "locator": "Symptoms of shingles",
      "quote": "a tingling or painful feeling in an area of skin"
    }
  ],
  "groin": [
    {
      "support": "direct",
      "source": "nhs-hip",
      "locator": "Common causes of hip pain",
      "quote": "Over 45 years of age, pain worse when walking and stiffness after moving"
    },
    {
      "support": "direct",
      "source": "nhs-hernia",
      "locator": "Page summary",
      "quote": "Most hernias develop in the tummy (abdomen) or groin"
    },
    {
      "support": "partial",
      "source": "aaos-fai",
      "locator": "Symptoms",
      "quote": "Pain often occurs in the groin area, although it may occur toward the outside of the hip.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "thighFront": [
    {
      "support": "partial",
      "source": "nhs-sciatica",
      "locator": "Page summary",
      "quote": "Sciatica happens when the sciatic nerve, which runs from your lower back to your feet, is irritated or compressed.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "thighOuter": [
    {
      "support": "partial",
      "source": "nhs-sciatica",
      "quote": "Sciatica happens when the sciatic nerve, which runs from your lower back to your feet, is irritated or compressed.",
      "locator": "Patient information",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "kneeFront": [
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
      "source": "aaos-patellar",
      "locator": "Description",
      "quote": "Although it is more common in runners, it is often referred to as \"jumper",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "aaos-meniscus",
      "locator": "Symptoms",
      "quote": "Catching or locking of your knee"
    }
  ],
  "shin": [
    {
      "support": "direct",
      "source": "nhs-shin",
      "locator": "Symptoms of shin splints",
      "quote": "pain and tenderness along the front of your lower leg (shin)"
    },
    {
      "support": "direct",
      "source": "aaos-shin",
      "locator": "Doctor Examination – Stress Fracture",
      "quote": "If your shin splints are not responsive to treatment, your doctor may want to make sure you do not have a stress fracture."
    },
    {
      "support": "partial",
      "source": "nhs-sciatica",
      "locator": "Page summary",
      "quote": "Sciatica happens when the sciatic nerve, which runs from your lower back to your feet, is irritated or compressed.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "footFront": [
    {
      "support": "direct",
      "source": "aaos-ankle",
      "locator": "Description",
      "quote": "An ankle sprain occurs when the strong ligaments that support the ankle stretch beyond their limits and tear."
    },
    {
      "support": "direct",
      "source": "nhs-gout",
      "locator": "Symptoms of gout",
      "quote": "sudden severe pain in a joint – usually your big toe"
    },
    {
      "support": "direct",
      "source": "nhs-mortons",
      "locator": "Symptoms of Morton’s neuroma",
      "quote": "Some people may also have tingling or numbness in their foot."
    },
    {
      "support": "direct",
      "source": "aaos-stress-foot",
      "locator": "Description",
      "quote": "Stress fractures in the foot and ankle occur most commonly in the metatarsal bones."
    }
  ],
  "headBack": [
    {
      "support": "partial",
      "source": "nhs-headaches",
      "quote": "Most headaches go away on their own and are not a sign of something more serious.",
      "locator": "Patient information",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "neckBack": [
    {
      "support": "partial",
      "source": "nhs-neck",
      "locator": "What can cause neck pain",
      "quote": "a pinched nerve",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "partial",
      "source": "aaos-cervical-radiculopathy",
      "locator": "Description",
      "quote": "occurs when a nerve in the neck is compressed or irritated where it branches away from the spinal cord",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "aaos-cervical-radiculopathy",
      "locator": "Symptoms",
      "quote": "Tingling or the feeling of \"pins and needles\" in the fingers or hand"
    }
  ],
  "shoulderBack": [
    {
      "support": "partial",
      "source": "aaos-cervical-radiculopathy",
      "locator": "Description",
      "quote": "occurs when a nerve in the neck is compressed or irritated where it branches away from the spinal cord",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-frozen-shoulder",
      "locator": "Page summary",
      "quote": "Frozen shoulder means your shoulder is painful and stiff for months, sometimes years."
    },
    {
      "support": "partial",
      "source": "nhs-pmr",
      "locator": "Symptoms of polymyalgia rheumatica",
      "quote": "The main symptom is muscle stiffness in the morning that lasts longer than 45 minutes.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-angina",
      "locator": "Symptoms of angina",
      "quote": "The main symptom of angina is sudden pain in your chest, neck, shoulders, jaw or arms.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "shoulderBlade": [
    {
      "support": "partial",
      "source": "nhs-cervical-spondylosis",
      "locator": "Urgent advice",
      "quote": "pain between your shoulder blades",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-angina",
      "locator": "Symptoms of angina",
      "quote": "The main symptom of angina is sudden pain in your chest, neck, shoulders, jaw or arms.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-shingles",
      "locator": "Symptoms of shingles",
      "quote": "a tingling or painful feeling in an area of skin"
    },
    {
      "support": "partial",
      "source": "nhs-osteoporosis",
      "locator": "Symptoms of osteoporosis",
      "quote": "These symptoms can be caused by small breaks in the bones of your spine.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "upperArmBack": [
    {
      "support": "partial",
      "source": "aaos-cervical-radiculopathy",
      "locator": "Description",
      "quote": "occurs when a nerve in the neck is compressed or irritated where it branches away from the spinal cord",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "aaos-cervical-radiculopathy",
      "locator": "Symptoms",
      "quote": "Tingling or the feeling of \"pins and needles\" in the fingers or hand"
    }
  ],
  "forearmBack": [
    {
      "support": "direct",
      "source": "nhs-bursitis",
      "locator": "Page summary",
      "quote": "Bursitis can affect any joint, but it's most common in the shoulders, hips, elbows or knees."
    },
    {
      "support": "partial",
      "source": "nhs-bursitis",
      "locator": "Non-urgent advice: See a GP if",
      "quote": "you have a high temperature, or you feel hot, cold or shivery",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "lowerBack": [
    {
      "support": "partial",
      "source": "nhs-back",
      "locator": "Causes of back pain",
      "quote": "It's not always obvious what causes it, and it often gets better on its own.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-sciatica",
      "locator": "Page summary",
      "quote": "Sciatica happens when the sciatic nerve, which runs from your lower back to your feet, is irritated or compressed.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-as",
      "locator": "Causes of ankylosing spondylitis",
      "quote": "AS and non-radiographic axial spondyloarthritis tend to first develop in teenagers and young adults.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "buttock": [
    {
      "support": "partial",
      "source": "nhs-sciatica",
      "locator": "Page summary",
      "quote": "Sciatica happens when the sciatic nerve, which runs from your lower back to your feet, is irritated or compressed.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-tailbone",
      "locator": "Page summary",
      "quote": "Tailbone pain is pain in the bone at the base of the spine (coccyx), near the top of your bottom."
    }
  ],
  "innerThighBack": [
    {
      "support": "partial",
      "source": "nhs-sciatica",
      "locator": "Page summary",
      "quote": "Sciatica happens when the sciatic nerve, which runs from your lower back to your feet, is irritated or compressed.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-dvt",
      "locator": "Symptoms of DVT (deep vein thrombosis)",
      "quote": "throbbing pain in 1 leg (rarely both legs), usually in the calf or thigh",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "thighBack": [
    {
      "support": "partial",
      "source": "nhs-sciatica",
      "locator": "Page summary",
      "quote": "Sciatica happens when the sciatic nerve, which runs from your lower back to your feet, is irritated or compressed.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "kneeBack": [
    {
      "support": "direct",
      "source": "nhs-bakers",
      "locator": "Page summary",
      "quote": "A Baker's cyst (popliteal cyst) is a fluid-filled lump at the back of the knee."
    },
    {
      "support": "direct",
      "source": "nhs-bakers",
      "locator": "Urgent advice",
      "quote": "These could be symptoms of a burst cyst (rupture) or blood clot in the leg called DVT (deep vein thrombosis)"
    }
  ],
  "calf": [
    {
      "support": "partial",
      "source": "nhs-dvt",
      "locator": "Symptoms of DVT (deep vein thrombosis)",
      "quote": "throbbing pain in 1 leg (rarely both legs), usually in the calf or thigh",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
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
      "support": "partial",
      "source": "nhs-sciatica",
      "locator": "Page summary",
      "quote": "Sciatica happens when the sciatic nerve, which runs from your lower back to your feet, is irritated or compressed.",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "achilles": [
    {
      "support": "partial",
      "source": "aaos-achilles-tendinitis",
      "locator": "Description",
      "quote": "Achilles tendinitis pain can occur within the tendon itself or at the point where it attaches to the heel bone",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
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
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    }
  ],
  "heel": [
    {
      "support": "partial",
      "source": "nhs-heel",
      "locator": "Possible causes of heel pain",
      "quote": "Heel fracture or ruptured Achilles tendon",
      "note": {
        "zh": "来源描述的是这一病症本身；本项目用它提示这个部位疼痛还可能有哪些原因，不能据此判断你的疼痛来自哪里。",
        "en": "The source describes this condition itself; this project uses it to point out other possible causes of pain in this area. It cannot tell where your pain comes from.",
        "ja": "出典はこの病気そのものを説明しています。本プロジェクトはこれをこの部位の痛みのほかの原因として示しており、あなたの痛みの出どころを判断するものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "aaos-plantar",
      "locator": "Cause",
      "quote": "Tight calf muscles"
    }
  ]
};
