// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { Citation, MuscleEvidence } from './types';

export const MUSCLE_EVIDENCE: Record<string, MuscleEvidence> = {
  "upperTrapezius": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Table 11.8 – Trapezius (origin)",
        "quote": "Skull; vertebral column",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      },
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Table 11.8 – Trapezius (insertion)",
        "quote": "Acromion and spine of scapula; clavicle",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "nhs-tth",
        "quote": "pain on both sides of your head, face or neck",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "partial",
          "source": "nhs-neck",
          "locator": "What can cause neck pain",
          "quote": "bad posture – for example, when sitting at a desk for a long time",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "partial",
          "source": "hse-dse-posture",
          "locator": "Standard workstation setup",
          "quote": "Relax your shoulders",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "hse-dse-posture",
          "locator": "Standard workstation setup",
          "quote": "Top of screen level with eyes, about an arm"
        },
        {
          "support": "partial",
          "source": "hse-dse-posture",
          "locator": "Standard workstation setup",
          "quote": "Keyboard just below elbow height",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "partial",
          "source": "hse-dse-breaks",
          "locator": "Work routine and breaks",
          "quote": "Take short breaks often, rather than longer ones less often.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        },
        {
          "support": "direct",
          "source": "hse-dse-breaks",
          "locator": "Work routine and breaks",
          "quote": "Breaks or changes of activity should allow users to get up from their workstations and move around"
        }
      ]
    ],
    "avoid": []
  },
  "levatorScapulae": {
    "where": [
      {
        "support": "direct",
        "source": "kenhub-levator",
        "quote": "The levator scapulae muscle extends from the transverse processes of vertebrae C1-C4 to the medial border of scapula.",
        "locator": "Introduction"
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "nhs-neck",
        "quote": "the neck becoming locked in an awkward position while sleeping",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "nhs-neck",
          "locator": "What can cause neck pain",
          "quote": "the neck becoming locked in an awkward position while sleeping"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-neck",
          "locator": "How you can prevent neck pain – Don’t",
          "quote": "do not keep your neck in the same position for a long time"
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "hse-dse-posture",
          "locator": "Standard workstation setup",
          "quote": "Computer and screen directly in front of you on desk or other surface"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-neck",
          "locator": "How you can prevent neck pain – Do",
          "quote": "when sleeping, make sure your head is the same height as the rest of your body"
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-neck",
          "locator": "How you can prevent neck pain – Don’t",
          "quote": "do not sleep on your front"
        }
      ]
    ]
  },
  "sternocleidomastoid": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Table 11.5 – Sternocleidomastoid (origin)",
        "quote": "Sternum; clavicle",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      },
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Table 11.5 – Sternocleidomastoid (insertion)",
        "quote": "Temporal bone (mastoid process); occipital bone",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "partial",
          "source": "nhs-neck",
          "locator": "What can cause neck pain",
          "quote": "bad posture – for example, when sitting at a desk for a long time",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-neck",
          "locator": "What can cause neck pain",
          "quote": "an injury – for example, whiplash from a traffic accident or fall"
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "hse-dse-posture",
          "locator": "Standard workstation setup",
          "quote": "Top of screen level with eyes, about an arm"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-cough",
          "locator": "See a GP if",
          "quote": "had a cough for more than 3 weeks"
        }
      ]
    ],
    "avoid": []
  },
  "scalenes": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Muscles That Move the Head",
        "quote": "The scalene muscles include the anterior scalene muscle",
        "note": {
          "zh": "OpenStax 介绍斜角肌分前、中、后三束；“从颈椎到第 1、2 肋”未在此句写出。",
          "en": "OpenStax describes the anterior, middle and posterior scalenes; attachment to the first and second ribs is not in this sentence.",
          "ja": "OpenStax は前・中・後斜角筋を説明していますが、第1・2肋骨への付着はこの文にありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "nhs-neck",
        "quote": "you have other symptoms, like pins and needles or a cold arm – this could be something more serious",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "nhs-neck",
          "locator": "What can cause neck pain",
          "quote": "an injury – for example, whiplash from a traffic accident or fall"
        },
        {
          "support": "direct",
          "source": "nhs-neck",
          "locator": "What can cause neck pain",
          "quote": "the neck becoming locked in an awkward position while sleeping"
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "partial",
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "lift or handle more than you can easily manage",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": []
  },
  "suboccipitals": {
    "where": [
      {
        "support": "direct",
        "source": "cc-neck-anatomy",
        "quote": "Your suboccipital muscles are just below the occipital bone at the base of your skull.",
        "locator": "Suboccipital muscles"
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "partial",
          "source": "nhs-neck",
          "locator": "What can cause neck pain",
          "quote": "bad posture – for example, when sitting at a desk for a long time",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "partial",
          "source": "nhs-headaches",
          "locator": "Causes of headaches",
          "quote": "eyesight problems",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-teeth-grinding",
          "locator": "Causes of teeth grinding",
          "quote": "stress and anxiety – this is the most common cause of teeth grinding"
        },
        {
          "support": "direct",
          "source": "nhs-tth",
          "locator": "Causes of tension headaches",
          "quote": "sleep problems"
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "partial",
          "source": "nhs-headaches",
          "locator": "How to ease headaches – Don’t",
          "quote": "do not strain your eyes for a long time – for example, by looking at a screen",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "direct",
          "source": "hse-dse-posture",
          "locator": "Standard workstation setup",
          "quote": "Top of screen level with eyes, about an arm"
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-neck",
          "locator": "How you can prevent neck pain – Don’t",
          "quote": "do not keep your neck in the same position for a long time"
        }
      ]
    ]
  },
  "temporalis": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Muscles That Move the Lower Jaw",
        "quote": "Although the masseter and temporalis are responsible for elevating and closing the jaw",
        "note": {
          "zh": "OpenStax 说明颞肌负责上提下颌、闭口；“扇形、位于太阳穴”是本项目的体表描述。",
          "en": "OpenStax says temporalis elevates and closes the jaw; \"fan-shaped over the temple\" is this project’s surface description.",
          "ja": "OpenStax は側頭筋があごを上げて閉じると説明しています。「こめかみの扇形の筋」は本プロジェクトの体表の説明です。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "nhs-tmd",
        "quote": "a headache around your temples",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "nhs-tmd",
          "locator": "Causes of temporomandibular disorder (TMD)",
          "quote": "teeth grinding"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-teeth-grinding",
          "locator": "Causes of teeth grinding",
          "quote": "stress and anxiety – this is the most common cause of teeth grinding"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-teeth-grinding",
          "locator": "How to reduce teeth grinding – Don’t",
          "quote": "do not chew gum or eat hard foods if you have tooth or jaw pain"
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "nhs-teeth-grinding",
          "locator": "Treatments from a dentist",
          "quote": "A dentist may recommend a mouth guard or mouth splint."
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-teeth-grinding",
          "locator": "Non-urgent advice: See a dentist if",
          "quote": "you grind your teeth and have tooth damage or sensitive teeth"
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-teeth-grinding",
          "locator": "How to reduce teeth grinding – Don’t",
          "quote": "do not chew gum or eat hard foods if you have tooth or jaw pain"
        }
      ]
    ]
  },
  "masseter": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Table 11.4 – Masseter (origin)",
        "quote": "Maxilla arch; zygomatic arch (for masseter)",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      },
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Muscles That Move the Lower Jaw",
        "quote": "Although the masseter and temporalis are responsible for elevating and closing the jaw",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "direct",
        "source": "nhs-tmd",
        "locator": "Symptoms of temporomandibular disorder (TMD)",
        "quote": "pain around your jaw, ear and temple"
      },
      {
        "support": "direct",
        "source": "nhs-tmd",
        "locator": "Symptoms of temporomandibular disorder (TMD)",
        "quote": "clicking, popping or grinding noises when you move your jaw"
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "nhs-tmd",
          "locator": "Causes of temporomandibular disorder (TMD)",
          "quote": "teeth grinding"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-teeth-grinding",
          "locator": "Causes of teeth grinding",
          "quote": "stress and anxiety – this is the most common cause of teeth grinding"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-tmd",
          "locator": "How to ease temporomandibular disorder (TMD) yourself – Don’t",
          "quote": "do not chew gum or pen tops"
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "nhs-tmd",
          "locator": "How to ease temporomandibular disorder (TMD) yourself – Do",
          "quote": "eat soft food, like pasta, omelettes and soup"
        }
      ],
      [
        {
          "support": "partial",
          "source": "nhs-tmd",
          "locator": "How to ease temporomandibular disorder (TMD) yourself – Don’t",
          "quote": "do not yawn too wide",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-tmd",
          "locator": "How to ease temporomandibular disorder (TMD) yourself – Don’t",
          "quote": "do not chew gum or pen tops"
        },
        {
          "support": "direct",
          "source": "nhs-tmd",
          "locator": "How to ease temporomandibular disorder (TMD) yourself – Don’t",
          "quote": "do not bite your nails"
        }
      ]
    ]
  },
  "pectoralisMajor": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Figure 11.23 caption",
        "quote": "originate from the sternum (e.g., pectoralis major)",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "nhs-chest",
        "quote": "Starts after chest injury or chest exercise, may get worse when you breathe in, feels better when resting the muscle",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "partial",
          "source": "nhs-sprains",
          "locator": "You cannot always prevent sprains and strains",
          "quote": "Not warming up before exercising, tired muscles and playing sport are common causes.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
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
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "partial",
          "source": "nhs-sprains",
          "locator": "How long it takes for a sprain or strain to heal",
          "quote": "Avoid strenuous exercise such as running for up to 8 weeks, as there",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-chest",
          "locator": "Immediate action required: Call 999 if",
          "quote": "you have chest pain and you feel sweaty, sick, light headed or short of breath"
        }
      ]
    ]
  },
  "pectoralisMinor": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Table 11.8 – Pectoralis minor (origin)",
        "quote": "Anterior surfaces of certain ribs (2–4 or 3–5)",
        "note": {
          "zh": "OpenStax 写起自第 2–4 或 3–5 肋、止于喙突；本项目写第 3–5 肋。",
          "en": "OpenStax gives ribs 2–4 or 3–5 to the coracoid process; this project says ribs 3–5.",
          "ja": "OpenStax は第2〜4または3〜5肋骨から烏口突起としています。本プロジェクトは第3〜5肋骨としています。"
        }
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "partial",
          "source": "nhs-neck",
          "locator": "What can cause neck pain",
          "quote": "bad posture – for example, when sitting at a desk for a long time",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "partial",
          "source": "aaos-impingement",
          "locator": "Nonsurgical Treatment – Physical therapy",
          "quote": "They will also work on your overall posture to prevent other injuries to your shoulder.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-neck",
          "locator": "How you can prevent neck pain – Don’t",
          "quote": "do not keep your neck in the same position for a long time"
        }
      ]
    ]
  },
  "deltoid": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "the thick muscle that creates the rounded lines of the shoulder",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "aaos-impingement",
          "locator": "Cause",
          "quote": "People who do repetitive lifting or overhead activities using the arm, such as paper hanging, construction, or painting are also at risk."
        }
      ],
      [
        {
          "support": "partial",
          "source": "nhs-sprains",
          "locator": "You cannot always prevent sprains and strains",
          "quote": "Not warming up before exercising, tired muscles and playing sport are common causes.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "direct",
          "source": "aaos-soft-tissue",
          "locator": "Contusions",
          "quote": "Contusions occur when a direct blow (or repeated blows) by a blunt object strikes part of the body"
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "nhs-shoulder",
          "locator": "How to ease shoulder pain yourself – Don’t",
          "quote": "do not do things that seem to make it worse"
        },
        {
          "support": "partial",
          "source": "nhs-sprains",
          "locator": "How long it takes for a sprain or strain to heal",
          "quote": "Avoid strenuous exercise such as running for up to 8 weeks, as there",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-shoulder",
          "locator": "How to ease shoulder pain yourself – Don’t",
          "quote": "do not do things that seem to make it worse"
        }
      ]
    ]
  },
  "rotatorCuff": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "forming the rotator cuff (musculotendinous cuff), the circle of tendons around the shoulder joint",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "aaos-impingement",
        "quote": "You may have pain and stiffness when you try to lift your arm and reach for things above your head.",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      },
      {
        "support": "direct",
        "source": "aaos-impingement",
        "quote": "Severe pain at night, which may affect your ability to sleep",
        "locator": "Patient information"
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "aaos-impingement",
          "locator": "Cause",
          "quote": "People who do repetitive lifting or overhead activities using the arm, such as paper hanging, construction, or painting are also at risk."
        },
        {
          "support": "direct",
          "source": "aaos-impingement",
          "locator": "Cause",
          "quote": "Young athletes who use their arms overhead for swimming, baseball, tennis, and volleyball are particularly at risk."
        }
      ],
      [
        {
          "support": "partial",
          "source": "nhs-sprains",
          "locator": "You cannot always prevent sprains and strains",
          "quote": "Not warming up before exercising, tired muscles and playing sport are common causes.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "partial",
          "source": "aaos-rotator-cuff",
          "locator": "Risk Factors",
          "quote": "people over 40 are at greater risk",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "partial",
          "source": "lewis-2016",
          "locator": "Abstract – Introduction",
          "quote": "a graduated and well-constructed exercise approach confers at least equivalent benefit as that derived from surgery",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "partial",
          "source": "nhs-shoulder",
          "locator": "How to ease shoulder pain yourself – Do",
          "quote": "rest your arm on a cushion in your lap",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-shoulder",
          "locator": "How to ease shoulder pain yourself – Do",
          "quote": "stay active and gently move your shoulder"
        },
        {
          "support": "direct",
          "source": "nhs-shoulder",
          "locator": "How to ease shoulder pain yourself – Don’t",
          "quote": "do not do things that seem to make it worse"
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-shoulder",
          "locator": "How to ease shoulder pain yourself – Don’t",
          "quote": "do not completely stop using your shoulder"
        }
      ],
      [
        {
          "support": "direct",
          "source": "aaos-impingement",
          "locator": "Cause",
          "quote": "People who do repetitive lifting or overhead activities using the arm, such as paper hanging, construction, or painting are also at risk."
        }
      ]
    ]
  },
  "bicepsBrachii": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Forearm",
        "quote": "The forearm flexors include the biceps",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "partial",
          "source": "nhs-sprains",
          "locator": "You cannot always prevent sprains and strains",
          "quote": "Not warming up before exercising, tired muscles and playing sport are common causes.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "direct",
          "source": "aaos-impingement",
          "locator": "Cause",
          "quote": "People who do repetitive lifting or overhead activities using the arm, such as paper hanging, construction, or painting are also at risk."
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "Keep the load close to your waist for as long as possible while lifting."
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-running-injuries",
          "locator": "Tips for preventing injury",
          "quote": "Do not be tempted to increase the intensity or distance of your running too quickly."
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "partial",
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "lift or handle more than you can easily manage",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ]
  },
  "tricepsBrachii": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Forearm",
        "quote": "The extensors are the triceps brachii and anconeus",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [],
    "tips": [],
    "avoid": [
      [
        {
          "support": "partial",
          "source": "nhs-sprains",
          "locator": "You cannot always prevent sprains and strains",
          "quote": "Not warming up before exercising, tired muscles and playing sport are common causes.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ]
  },
  "wristExtensors": {
    "where": [
      {
        "support": "partial",
        "source": "aaos-tennis",
        "locator": "Anatomy",
        "quote": "The forearm tendons — often called extensors — attach the muscles to bone.",
        "note": {
          "zh": "AAOS 说明伸肌腱附着在肘外侧骨性突起；“延伸到手背”是本项目的描述。",
          "en": "AAOS explains the extensor tendons attach at the bony bump on the outside of the elbow; \"down to the back of the hand\" is this project’s description.",
          "ja": "AAOS は伸筋腱がひじ外側の骨の突起に付くと説明しています。「手の甲まで」は本プロジェクトの説明です。"
        }
      }
    ],
    "pain": [
      {
        "support": "direct",
        "source": "nhs-tennis",
        "locator": "Symptoms of tennis elbow",
        "quote": "The main symptom of tennis elbow is pain on the outside of your elbow."
      },
      {
        "support": "direct",
        "source": "aaos-tennis",
        "locator": "Symptoms",
        "quote": "The symptoms are often worsened with forearm activity, such as holding a racquet, turning a wrench, or shaking hands."
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "nhs-tennis",
          "locator": "Causes of tennis elbow",
          "quote": "computer work, such as typing or using a mouse"
        },
        {
          "support": "direct",
          "source": "aaos-tennis",
          "locator": "Cause",
          "quote": "Painters, plumbers, and carpenters are particularly prone to developing tennis elbow."
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-tennis",
          "locator": "Causes of tennis elbow",
          "quote": "leisure activities, such as tennis or playing a musical instrument"
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "nhs-tennis",
          "locator": "Things you can do to help ease tennis elbow – Do",
          "quote": "try wearing a forearm strap or a wrist or elbow brace"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-tennis",
          "locator": "Page summary",
          "quote": "It usually goes away with rest but can sometimes last over a year."
        },
        {
          "support": "direct",
          "source": "aaos-tennis",
          "locator": "Nonsurgical Treatment",
          "quote": "Specific exercises are helpful for strengthening the muscles of the forearm."
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-tennis",
          "locator": "Things you can do to help ease tennis elbow – Do",
          "quote": "avoid or reduce activities that make your symptoms worse"
        }
      ]
    ]
  },
  "wristFlexors": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Wrist, Hand, and Fingers",
        "quote": "From lateral to medial, the superficial anterior compartment of the forearm includes the flexor carpi radialis",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "roh-golfers",
        "quote": "Golfers elbow causes pain and tenderness on the inner side of your elbow.",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "partial",
          "source": "nhs-cts",
          "locator": "Stop or cut down on things that may be causing it",
          "quote": "frequently bend your wrist or grip hard",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "Keep the load close to your waist for as long as possible while lifting."
        }
      ]
    ],
    "avoid": []
  },
  "rhomboidsMidTrap": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Table 11.8 – Rhomboid major (origin)",
        "quote": "Thoracic vertebrae (T2–T5)",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "nhs-cervical-spondylosis",
        "quote": "pain between your shoulder blades",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "partial",
          "source": "nhs-neck",
          "locator": "What can cause neck pain",
          "quote": "bad posture – for example, when sitting at a desk for a long time",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "tips": [],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-neck",
          "locator": "How you can prevent neck pain – Don’t",
          "quote": "do not keep your neck in the same position for a long time"
        },
        {
          "support": "direct",
          "source": "hse-dse-breaks",
          "locator": "Work routine and breaks",
          "quote": "Breaks or changes of activity should allow users to get up from their workstations and move around"
        }
      ]
    ]
  },
  "latissimusDorsi": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "The broad, triangular latissimus dorsi is located on the inferior part of the back",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [],
    "tips": [
      [
        {
          "support": "partial",
          "source": "nhs-sprains",
          "locator": "You cannot always prevent sprains and strains",
          "quote": "Not warming up before exercising, tired muscles and playing sport are common causes.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "partial",
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "lift or handle more than you can easily manage",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ]
  },
  "erectorSpinae": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Muscles of the Posterior Neck and the Back",
        "quote": "The erector spinae group forms the majority of the muscle mass of the back",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "direct",
        "source": "nhs-back",
        "locator": "Page summary",
        "quote": "It usually improves within a few weeks but can sometimes last longer or keep coming back."
      },
      {
        "support": "direct",
        "source": "nhs-back",
        "locator": "Causes of back pain",
        "quote": "A common cause of back pain is an injury like a pulled muscle"
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "Avoid twisting your back or leaning sideways especially while your back is bent."
        }
      ],
      [
        {
          "support": "partial",
          "source": "aaos-low-back",
          "locator": "Cause",
          "quote": "This is often brought about by an activity your body is not used to",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "nhs-back",
          "locator": "How to ease back pain yourself – Do",
          "quote": "stay active and try to continue with your daily activities"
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
          "source": "nice-ng59",
          "locator": "Recommendation 1.2.1",
          "anchor": "ng59-1_2_1",
          "quote": "encouragement to continue with normal activities"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-back",
          "locator": "How to ease back pain yourself – Do",
          "quote": "check with a pharmacist or GP"
        }
      ]
    ],
    "avoid": [
      [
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
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "Avoid twisting your back or leaning sideways especially while your back is bent."
        }
      ]
    ]
  },
  "quadratusLumborum": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-trunk",
        "locator": "Muscles of the Abdomen",
        "quote": "psoas major and iliacus muscles, and quadratus lumborum muscle",
        "note": {
          "zh": "OpenStax 把腰方肌列为腹后壁的组成部分；“连接最下面的肋骨和骨盆上缘”未在此句写出。",
          "en": "OpenStax lists quadratus lumborum as part of the posterior abdominal wall; joining the lowest rib to the top of the pelvis is not in this sentence.",
          "ja": "OpenStax は腰方形筋を後腹壁の一部としています。最下部の肋骨と骨盤上縁をつなぐことはこの文にありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "Avoid twisting your back or leaning sideways especially while your back is bent."
        }
      ],
      [
        {
          "support": "direct",
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "Keep the load close to your waist for as long as possible while lifting."
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "Keep the load close to your waist for as long as possible while lifting."
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "Keep the load close to your waist for as long as possible while lifting."
        }
      ]
    ]
  },
  "rectusAbdominis": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-trunk",
        "locator": "Muscles of the Abdomen",
        "quote": "originate at the pubic crest and symphysis",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "nhs-stomach",
        "quote": "Do not self-diagnose.",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "partial",
          "source": "nhs-sprains",
          "locator": "You cannot always prevent sprains and strains",
          "quote": "Not warming up before exercising, tired muscles and playing sport are common causes.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "partial",
          "source": "nhs-sprains",
          "locator": "How long it takes for a sprain or strain to heal",
          "quote": "Avoid strenuous exercise such as running for up to 8 weeks, as there",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-stomach",
          "locator": "Urgent advice: Ask for an urgent GP appointment",
          "quote": "it does not go away or keeps coming back"
        }
      ]
    ]
  },
  "obliques": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-trunk",
        "locator": "Muscles of the Abdomen",
        "quote": "The external oblique muscles form the superficial layer, while the internal oblique muscles form the middle layer",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [],
    "tips": [
      [
        {
          "support": "partial",
          "source": "nhs-sprains",
          "locator": "You cannot always prevent sprains and strains",
          "quote": "Not warming up before exercising, tired muscles and playing sport are common causes.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "hse-handling",
          "locator": "How to handle and lift loads",
          "quote": "Avoid twisting your back or leaning sideways especially while your back is bent."
        }
      ]
    ]
  },
  "iliopsoas": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Gluteal Region Muscles That Move the Femur",
        "quote": "The psoas major and iliacus make up the iliopsoas group",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "doha-2015",
        "quote": "Iliopsoas-related groin pain Iliopsoas tenderness",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [],
    "tips": [
      [
        {
          "support": "direct",
          "source": "hse-dse-breaks",
          "locator": "Work routine and breaks",
          "quote": "Breaks or changes of activity should allow users to get up from their workstations and move around"
        }
      ]
    ],
    "avoid": []
  },
  "gluteusMaximus": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Gluteal Region Muscles That Move the Femur",
        "quote": "The gluteus maximus is the largest",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [],
    "tips": [],
    "avoid": []
  },
  "gluteusMediusMinimus": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Gluteal Region Muscles That Move the Femur",
        "quote": "deep to the gluteus maximus is the gluteus medius",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "aaos-hip-bursitis",
        "locator": "Symptoms",
        "quote": "The main symptom of trochanteric bursitis is pain at the point of the hip.",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      },
      {
        "support": "partial",
        "source": "aaos-hip-bursitis",
        "locator": "Symptoms",
        "quote": "Typically, the pain is worse at night, when lying on the affected hip",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      },
      {
        "support": "partial",
        "source": "aaos-hip-bursitis",
        "locator": "Risk Factors",
        "quote": "Hip bursitis can affect anyone, but it is more common in women and middle-aged or elderly people.",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "aaos-hip-bursitis",
          "locator": "Risk Factors",
          "quote": "Repetitive stress (overuse) injury. This can occur when running, stair climbing, bicycling, or standing for long periods of time."
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "partial",
          "source": "leap-2018",
          "locator": "Abstract – Objective",
          "quote": "a programme of load management education plus exercise",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": []
  },
  "piriformis": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Gluteal Region Muscles That Move the Femur",
        "quote": "Deep to the gluteus maximus, the piriformis",
        "note": {
          "zh": "OpenStax 说明梨状肌位于臀大肌深层；“坐骨神经从旁穿过”未在此句写出。",
          "en": "OpenStax places piriformis deep to gluteus maximus; the sciatic nerve running beside it is not in this sentence.",
          "ja": "OpenStax は梨状筋を大殿筋の深層としています。坐骨神経がそばを通ることはこの文にありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "aaos-low-back",
        "quote": "pain often occurs in the buttock and down the leg. This is called sciatica",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [],
    "tips": [
      [
        {
          "support": "direct",
          "source": "hse-dse-breaks",
          "locator": "Work routine and breaks",
          "quote": "Breaks or changes of activity should allow users to get up from their workstations and move around"
        }
      ]
    ],
    "avoid": []
  },
  "tensorFasciaeLatae": {
    "where": [
      {
        "support": "direct",
        "source": "aaos-hip-bursitis",
        "locator": "Risk Factors",
        "quote": "The IT band is a tendon that extends from the top of the pelvis to just below the knee along the outside part of the entire length of the thigh."
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "nhs-running-injuries",
          "locator": "Tips for preventing injury",
          "quote": "Do not be tempted to increase the intensity or distance of your running too quickly."
        }
      ],
      [
        {
          "support": "partial",
          "source": "aaos-pfp",
          "locator": "Cause",
          "quote": "Muscular imbalances or weaknesses, especially in the quadriceps muscles at the front of the thigh and the muscles that externally rotate and move the hip away from your body",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "nhs-running-injuries",
          "locator": "Tips for preventing injury",
          "quote": "Do not be tempted to increase the intensity or distance of your running too quickly."
        }
      ],
      [
        {
          "support": "partial",
          "source": "aaos-hip-bursitis",
          "locator": "Nonsurgical Treatment",
          "quote": "Your doctor may prescribe exercises to stretch out the IT band and/or increase hip strength and flexibility.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-running-injuries",
          "locator": "Page introduction",
          "quote": "Do not run if you"
        }
      ]
    ]
  },
  "quadriceps": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Thigh Muscles That Move the Femur, Tibia, and Fibula",
        "quote": "which inserts into the patella and continues below it as the patellar ligament",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "direct",
        "source": "nhs-running-injuries",
        "locator": "Knee pain (runner’s knee)",
        "quote": "you may develop pain at the front of the knee, around the knee, or behind the kneecap"
      },
      {
        "support": "direct",
        "source": "aaos-pfp",
        "locator": "Symptoms",
        "quote": "The pain and stiffness caused by PFPS can make it difficult to climb stairs, kneel down, and perform other everyday activities."
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "aaos-pfp",
          "locator": "Cause",
          "quote": "In many cases, PFPS is caused by vigorous physical activities that put repeated stress on the knee, such as jogging, squatting, and climbing stairs."
        }
      ],
      [
        {
          "support": "partial",
          "source": "aaos-thigh-strain",
          "locator": "Symptoms",
          "quote": "The area around the injury may be tender to the touch, with visible bruising if blood vessels are also broken.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "direct",
          "source": "aaos-pfp",
          "locator": "Cause",
          "quote": "Muscular imbalances or weaknesses, especially in the quadriceps muscles at the front of the thigh and the muscles that externally rotate and move the hip away from your body"
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "pfp-consensus-2016",
          "locator": "Exercise therapy (recommendation)",
          "quote": "Combining hip and knee exercises is recommended to reduce pain and improve function in the short, medium and long term"
        }
      ],
      [
        {
          "support": "partial",
          "source": "jospt-pfp-2019",
          "locator": "Abstract",
          "quote": "worsening of pain accompanying lower-limb loading activities",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "aaos-pfp",
          "locator": "Cause",
          "quote": "In many cases, PFPS is caused by vigorous physical activities that put repeated stress on the knee, such as jogging, squatting, and climbing stairs."
        }
      ]
    ]
  },
  "hamstrings": {
    "where": [
      {
        "support": "direct",
        "source": "aaos-hamstring",
        "locator": "Anatomy",
        "quote": "These muscles start at the bottom of the pelvis on a bone called the ischial tuberosity."
      }
    ],
    "pain": [
      {
        "support": "direct",
        "source": "nhs-hamstring",
        "locator": "Symptoms of a hamstring injury",
        "quote": "You may feel a sharp pain in the back of your leg, as the hamstring is damaged."
      },
      {
        "support": "direct",
        "source": "aaos-hamstring",
        "locator": "Description",
        "quote": "They are especially common in athletes who participate in sports that require sprinting"
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "aaos-hamstring",
          "locator": "Description",
          "quote": "They are especially common in athletes who participate in sports that require sprinting"
        }
      ],
      [
        {
          "support": "direct",
          "source": "aaos-hamstring",
          "locator": "Risk Factors",
          "quote": "Muscle imbalance. When one muscle group is much stronger than its opposing muscle group, the imbalance can lead to a strain."
        },
        {
          "support": "direct",
          "source": "aaos-thigh-strain",
          "locator": "Prevention",
          "quote": "Warm up before any exercise session or sports activity, including practice."
        }
      ]
    ],
    "check": [
      {
        "support": "partial",
        "source": "aaos-hamstring",
        "locator": "Description",
        "quote": "In the most severe hamstring injuries, the tendon tears completely away from the bone.",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      },
      {
        "support": "partial",
        "source": "aaos-thigh-strain",
        "locator": "Hamstring Tears",
        "quote": "you may need to be evaluated for a tear of the hamstring tendons off of the ischial tuberosity",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "nhs-hamstring",
          "locator": "How to treat a hamstring injury yourself",
          "quote": "When you can move your leg without pain stopping you, try to keep moving it so your hamstring does not become stiff."
        }
      ],
      [
        {
          "support": "direct",
          "source": "aaos-hamstring",
          "locator": "Nonsurgical Treatment",
          "quote": "As healing progresses, strengthening exercises will gradually be added to your program."
        }
      ]
    ],
    "avoid": []
  },
  "adductors": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Thigh Muscles That Move the Femur, Tibia, and Fibula",
        "quote": "The muscles in the medial compartment of the thigh are responsible for adducting the femur at the hip.",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "doha-2015",
        "quote": "Adductor tenderness AND pain on resisted adduction testing",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "partial",
          "source": "aaos-soft-tissue",
          "locator": "Strains",
          "quote": "sports that feature quick starts, such as basketball, sprinting, hurdling, and long jumping",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "holmich-1999",
          "locator": "Abstract – Interpretation",
          "quote": "is very effective in the treatment of athletes with long-standing adductor-related groin pain"
        }
      ]
    ],
    "avoid": []
  },
  "gastrocnemius": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "The most superficial and visible muscle of the calf is the gastrocnemius",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "nhs-leg-cramps",
        "locator": "Page summary",
        "quote": "They can happen at any time, but most people have them at night or when resting.",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      },
      {
        "support": "partial",
        "source": "nhs-running-injuries",
        "locator": "Muscle strain",
        "quote": "The pain of a muscle strain is often sudden and feels as if someone has kicked you in the area of your calf or hamstring.",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "nhs-running-injuries",
          "locator": "Tips for preventing injury",
          "quote": "Do not be tempted to increase the intensity or distance of your running too quickly."
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "nhs-leg-cramps",
          "locator": "How to stretch your calf muscles",
          "quote": "Repeat a few times for 5 minutes, 3 times a day (the last time just before bed)."
        }
      ],
      [
        {
          "support": "partial",
          "source": "nhs-dvt",
          "locator": "Symptoms of DVT",
          "quote": "throbbing pain in 1 leg (rarely both legs), usually in the calf or thigh",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-running-injuries",
          "locator": "Muscle strain",
          "quote": "You will not be able to run with a muscle strain."
        }
      ]
    ]
  },
  "soleus": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "Deep to the gastrocnemius is the wide, flat soleus",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "aaos-achilles-tendinitis",
        "quote": "Pain and stiffness along the Achilles tendon in the morning",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "aaos-achilles-tendinitis",
          "locator": "Cause",
          "quote": "A sudden increase in the amount or intensity of exercise activity."
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "partial",
          "source": "alfredson-1998",
          "locator": "Abstract",
          "quote": "after 12 weeks of eccentric training",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-running-injuries",
          "locator": "Tips for preventing injury",
          "quote": "Do not be tempted to increase the intensity or distance of your running too quickly."
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "aaos-achilles-tendinitis",
          "locator": "Cause",
          "quote": "A sudden increase in the amount or intensity of exercise activity."
        }
      ]
    ]
  },
  "tibialisAnterior": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Figure 11.33 caption",
        "quote": "a long and thick muscle on the lateral surface of the tibia",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "partial",
        "source": "nhs-shin",
        "quote": "pain and tenderness along the front of your lower leg (shin)",
        "locator": "Patient information",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "nhs-shin",
          "locator": "Causes of shin splints",
          "quote": "you have started exercising after not being active for some time"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-shin",
          "locator": "Causes of shin splints",
          "quote": "you run or jump on hard surfaces"
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "nhs-running-injuries",
          "locator": "Tips for preventing injury",
          "quote": "Do not be tempted to increase the intensity or distance of your running too quickly."
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-shin",
          "locator": "Things you can do to help with shin splints – Do",
          "quote": "switch to gentle exercise such as yoga or swimming while healing"
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-shin",
          "locator": "Things you can do to help with shin splints – Don’t",
          "quote": "do not continue doing the exercise that caused your shin splints"
        }
      ]
    ]
  },
  "fibularis": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "The lateral compartment of the leg includes two muscles: the fibularis longus (peroneus longus) and the fibularis brevis (peroneus brevis).",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "causes": [
      [
        {
          "support": "partial",
          "source": "aaos-ankle",
          "locator": "Risk Factors",
          "quote": "Walking, working, or exercising on an uneven surface",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ],
      [
        {
          "support": "direct",
          "source": "aaos-ankle",
          "locator": "Risk Factors",
          "quote": "Walking, working, or exercising on an uneven surface"
        }
      ]
    ],
    "tips": [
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
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "aaos-ankle",
          "locator": "Nonsurgical Treatment – Phase 1",
          "quote": "Early weightbearing as tolerated is typically recommended during this phase."
        }
      ]
    ]
  },
  "plantarFascia": {
    "where": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "which runs from the calcaneus bone to the toes",
        "note": {
          "zh": "OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pain": [
      {
        "support": "direct",
        "source": "aaos-plantar",
        "locator": "Symptoms",
        "quote": "Pain with the first few steps after getting out of bed in the morning, or after a long period of rest"
      },
      {
        "support": "direct",
        "source": "nhs-plantar",
        "locator": "Symptoms of plantar fasciitis",
        "quote": "the pain is much worse when you first start walking after sleeping or resting"
      }
    ],
    "causes": [
      [
        {
          "support": "direct",
          "source": "nhs-plantar",
          "locator": "Common causes of plantar fasciitis",
          "quote": "do a lot of standing, walking or running, or started doing a lot more than is usual for you"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-plantar",
          "locator": "Common causes of plantar fasciitis",
          "quote": "are overweight"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-plantar",
          "locator": "Common causes of plantar fasciitis",
          "quote": "exercise with a tight calf or heel"
        },
        {
          "support": "direct",
          "source": "nhs-plantar",
          "locator": "Common causes of plantar fasciitis",
          "quote": "wear shoes with poor cushioning or support"
        }
      ]
    ],
    "tips": [
      [
        {
          "support": "direct",
          "source": "nhs-plantar",
          "locator": "How to ease plantar fasciitis yourself – Do",
          "quote": "wear shoes with cushioned heels and good arch support"
        },
        {
          "support": "direct",
          "source": "nhs-plantar",
          "locator": "How to ease plantar fasciitis yourself – Do",
          "quote": "use insoles or heel pads in your shoes"
        }
      ],
      [
        {
          "support": "partial",
          "source": "aaos-plantar",
          "locator": "Treatment",
          "quote": "More than 90% of patients with plantar fasciitis will improve within 10 months of starting simple treatment methods.",
          "note": {
            "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
            "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
            "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
          }
        }
      ]
    ],
    "avoid": [
      [
        {
          "support": "direct",
          "source": "nhs-plantar",
          "locator": "How to ease plantar fasciitis yourself – Don’t",
          "quote": "try not to walk barefoot on hard surfaces"
        }
      ],
      [
        {
          "support": "direct",
          "source": "nhs-plantar",
          "locator": "How to ease plantar fasciitis yourself – Don’t",
          "quote": "do not walk or stand for long periods"
        }
      ]
    ]
  }
};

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
