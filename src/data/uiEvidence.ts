// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { Citation } from './types';

const d = (source: string, locator: string, quote: string): Citation => ({ support: 'direct', source, locator, quote });

export const EXERCISE_RULES_EVIDENCE: Citation[][] = [
  [
    {
      "support": "direct",
      "source": "nhsinform-ex-knee",
      "quote": "you should be able to feel a gentle stretch",
      "locator": "Stretching exercises"
    }
  ],
  [
    {
      "support": "partial",
      "source": "nhsinform-ex-knee",
      "quote": "Exercise should not make your existing knee pain worse overall.",
      "locator": "Pain after exercise",
      "note": {
        "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
        "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
        "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
      }
    },
    {
      "support": "partial",
      "source": "nhsinform-ex-knee",
      "quote": "your pain should be no worse the morning after you’ve exercised",
      "locator": "Pain after exercise",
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
      "support": "none",
      "note": {
        "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
        "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
        "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
      }
    }
  ],
  [
    {
      "support": "partial",
      "source": "nhs-sprains",
      "locator": "How long it takes for a sprain or strain to heal",
      "quote": "After 2 weeks, most sprains and strains will feel better.",
      "note": {
        "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
        "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
        "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
      }
    },
    {
      "support": "partial",
      "source": "aaos-impingement",
      "locator": "Nonsurgical Treatment",
      "quote": "it may take several weeks to months for complete recovery",
      "note": {
        "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
        "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
        "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
      }
    },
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
    },
    {
      "support": "direct",
      "source": "nhs-tennis",
      "locator": "Page summary",
      "quote": "It usually goes away with rest but can sometimes last over a year."
    }
  ],
  [
    {
      "support": "partial",
      "source": "nhs-pregnancy-exercise",
      "locator": "Exercise tips when you’re pregnant",
      "quote": "In later pregnancy, try to avoid any activity that involves lying flat on your back for more than a few minutes.",
      "note": {
        "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
        "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
        "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-activity-adults",
      "locator": "Physical activity guidelines for adults",
      "quote": "Speak to your GP first if you have not exercised for some time, or if you have medical conditions or concerns.",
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
      "source": "nhs-back",
      "locator": "Non-urgent advice: See a GP if",
      "quote": "it does not improve after treating it at home for a few weeks",
      "note": {
        "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
        "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
        "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
      }
    }
  ]
];

export const EMERGENCY_NUMBER_EVIDENCE: Citation[] = [
  d('govuk-china-help', 'Emergency services in China', 'Ambulance: 120'),
  d('govuk-hongkong-help', 'Emergency services in Hong Kong', 'Telephone: 999 (ambulance, fire, police)'),
  d('govuk-macao-help', 'Emergency services in Macao', 'Telephone: 999 (ambulance, fire, police)'),
  d('govuk-taiwan-help', 'Emergency services in Taiwan', 'Ambulance and fire: 119'),
  d('govuk-japan-help', 'Emergency services in Japan', 'Ambulance: 119'),
  d('govuk-usa-help', 'Emergency services in the USA', 'Telephone: 911 (ambulance, fire, police)'),
  d('govuk-canada-help', 'Emergency services in Canada', 'Telephone: 911 (ambulance, fire, police)'),
  d('nhs-999', 'When to call 999', '999 is for life-threatening emergencies like serious road traffic accidents, strokes and heart attacks.'),
  d('govuk-australia-help', 'Emergency services in Australia', 'Telephone: 000 (ambulance, fire, police)'),
  d('ec-112', 'Need help?', '112 is the European emergency phone number, available everywhere in the EU, free of charge.'),
  d('govuk-india-help', 'Emergency services in India', 'Telephone: 112 (ambulance, fire, police)'),
];

export type NoteKey = 'severeNote' | 'injuryNote' | 'chronicNote' | 'childNote' | 'olderNote' | 'noAmbulance' | 'cannotReachDoctor';

export const NOTE_EVIDENCE: Record<NoteKey, Citation[]> = {
  "severeNote": [
    {
      "support": "partial",
      "source": "nhs-hip",
      "locator": "Non-urgent advice: See a GP if",
      "quote": "hip pain is stopping you doing normal activities or affecting your sleep",
      "note": {
        "zh": "NHS 在髋痛页面把影响睡眠或日常活动的疼痛列为看全科医生的理由；本条对所有部位适用是本项目的概括。",
        "en": "On its hip pain page NHS lists pain affecting sleep or daily activities as a reason to see a GP; applying this to all body areas is this project’s generalisation.",
        "ja": "NHS は股関節痛のページで睡眠や日常生活に影響する痛みを受診の理由に挙げています。全部位に当てはめるのは本プロジェクトの一般化です。"
      }
    }
  ],
  "injuryNote": [
    {
      "support": "direct",
      "source": "nhs-sprains",
      "locator": "Urgent advice: Get help from NHS 111 if",
      "quote": "you cannot put any weight on it or walk more than a few steps"
    },
    {
      "support": "direct",
      "source": "nhs-sprains",
      "locator": "Immediate action required: Call 999 or go to A&E if",
      "quote": "the injured body part has changed shape or is pointing at an odd angle"
    },
    {
      "support": "partial",
      "source": "nhs-sprains",
      "locator": "Urgent advice: Get help from NHS 111 if",
      "quote": "a large amount of swelling or bruising",
      "note": {
        "zh": "NHS 列出大量肿胀或淤青需联系 111，可能需要 X 光检查；“排除骨折和韧带损伤”是本项目的概括。",
        "en": "NHS lists a large amount of swelling or bruising as a reason to contact 111 and notes an X-ray may be needed; \"rule out a fracture or ligament injury\" is this project’s summary.",
        "ja": "NHS は大きな腫れやあざを111への連絡の理由に挙げ、X線検査が必要な場合があるとしています。「骨折や靱帯損傷を除外」は本プロジェクトの要約です。"
      }
    }
  ],
  "chronicNote": [
    {
      "support": "direct",
      "source": "nice-ng193",
      "locator": "Scope of the recommendations",
      "quote": "pain that persists or recurs for more than 3 months"
    },
    {
      "support": "partial",
      "source": "nice-ng193",
      "locator": "Recommendation 1.2.1",
      "quote": "Offer a supervised group exercise programme to people aged 16 years and over to manage chronic primary pain",
      "note": {
        "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
        "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
        "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
      }
    },
    {
      "support": "partial",
      "source": "nhs-chronic-pain",
      "locator": "Get some gentle exercise",
      "quote": "if you become more active gradually, it",
      "note": {
        "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
        "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
        "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
      }
    },
    {
      "support": "direct",
      "source": "nhs-chronic-pain",
      "locator": "The sleep cure for pain",
      "quote": "Sleep deprivation can also make pain worse."
    }
  ],
  "childNote": [
    {
      "support": "none",
      "note": {
        "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
        "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
        "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
      }
    }
  ],
  "olderNote": [
    {
      "support": "none",
      "note": {
        "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
        "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
        "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
      }
    }
  ],
  "noAmbulance": [
    {
      "support": "direct",
      "source": "nhs-ae",
      "locator": "When to go to A&E",
      "quote": "Do not drive to A&E. Ask someone to drive you or call 999 and ask for an ambulance."
    }
  ],
  "cannotReachDoctor": [
    {
      "support": "partial",
      "source": "nhs-ae",
      "locator": "Urgent advice: Get help from NHS 111 if",
      "quote": "NHS 111 can check your symptoms and tell you what to do.",
      "note": {
        "zh": "NHS 建议先通过 111 电话咨询；本项目改写为“电话咨询医院、社区医生或药师”，以适用于没有 111 的地区。症状加重时直接去急诊的具体情形是本项目列出的。",
        "en": "NHS advises phoning 111 for advice; this project rewords it as \"phone a clinic, community doctor or pharmacist\" for places without 111. The list of reasons to go straight to the emergency department is this project’s.",
        "ja": "NHS はまず111に電話で相談するよう勧めています。本プロジェクトは111がない地域向けに「病院・地域の医師・薬剤師に電話相談」と言い換えています。直接救急へ行く具体的な状況は本プロジェクトによるものです。"
      }
    }
  ]
};
