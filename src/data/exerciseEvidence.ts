// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { ExerciseEvidence } from './types';

export const EXERCISE_EVIDENCE: Record<string, ExerciseEvidence> = {
  "quadSet": {
    "movement": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Video 2 in the playlist – written steps show when that video is selected",
        "quote": "Tighten your thigh muscle and gently push the back of your knee into the bed."
      },
      {
        "support": "partial",
        "source": "cuh-early-knee",
        "locator": "Phase 1 video transcript – static quads",
        "quote": "hold the contraction for 5 to 8 seconds and",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "partial",
        "source": "nhs-knee",
        "locator": "Urgent advice",
        "quote": "your knee locks, gives way or painfully clicks",
        "note": {
          "zh": "NHS 把膝锁住、打软腿列为需尽快就医的情形；“红肿热”和术后按专属方案为本项目整合。",
          "en": "NHS lists locking and giving way as reasons to get urgent advice; the hot swollen knee and post-surgery wording are this project’s summary.",
          "ja": "NHSはひざの引っかかり・膝くずれを早めの受診理由に挙げています。熱をもつ腫れや術後の扱いは本プロジェクトのまとめです。"
        }
      },
      {
        "support": "direct",
        "source": "nhs-knee",
        "locator": "Urgent advice",
        "quote": "you cannot move your knee or put any weight on it"
      },
      {
        "support": "partial",
        "source": "nhsinform-ex-knee",
        "locator": "How to tell if you’re exercising at the right level – Pain during exercise",
        "quote": "Aim to keep your pain within a rating of 0 to 5.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Pain after exercise",
        "quote": "your pain should be no worse the morning after you’ve exercised"
      }
    ]
  },
  "seatedKneeExtension": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-prog-knee",
        "locator": "7. Leg Extensions",
        "quote": "Sit up straight on a chair or bench."
      },
      {
        "support": "direct",
        "source": "cuh-early-knee",
        "locator": "Phase 1 video transcript – sitting knee extension",
        "quote": "In a sitting position fully straighten the knee,"
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "partial",
        "source": "nhs-knee",
        "locator": "Urgent advice",
        "quote": "your knee locks, gives way or painfully clicks",
        "note": {
          "zh": "NHS 把膝锁住、打软腿列为需尽快就医的情形；“红肿热”和术后按专属方案为本项目整合。",
          "en": "NHS lists locking and giving way as reasons to get urgent advice; the hot swollen knee and post-surgery wording are this project’s summary.",
          "ja": "NHSはひざの引っかかり・膝くずれを早めの受診理由に挙げています。熱をもつ腫れや術後の扱いは本プロジェクトのまとめです。"
        }
      },
      {
        "support": "direct",
        "source": "nhs-knee",
        "locator": "Urgent advice",
        "quote": "you cannot move your knee or put any weight on it"
      },
      {
        "support": "partial",
        "source": "nhsinform-ex-knee",
        "locator": "How to tell if you’re exercising at the right level – Pain during exercise",
        "quote": "Aim to keep your pain within a rating of 0 to 5.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Pain after exercise",
        "quote": "your pain should be no worse the morning after you’ve exercised"
      }
    ]
  },
  "miniSquat": {
    "movement": [
      {
        "support": "direct",
        "source": "nhs-ex-strength",
        "locator": "Mini-squats",
        "quote": "Rest your hands on the back of the chair for stability and stand with your feet hip-width apart."
      },
      {
        "support": "direct",
        "source": "nhs-ex-strength",
        "locator": "Mini-squats",
        "quote": "Slowly bend your knees as far as is comfortable, keeping them facing forwards."
      },
      {
        "support": "direct",
        "source": "cuh-early-knee",
        "locator": "Phase 2 video transcript – squat",
        "quote": "Start with a smaller squat"
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "partial",
        "source": "nhs-knee",
        "locator": "Urgent advice",
        "quote": "your knee locks, gives way or painfully clicks",
        "note": {
          "zh": "NHS 把膝锁住、打软腿列为需尽快就医的情形；“红肿热”和术后按专属方案为本项目整合。",
          "en": "NHS lists locking and giving way as reasons to get urgent advice; the hot swollen knee and post-surgery wording are this project’s summary.",
          "ja": "NHSはひざの引っかかり・膝くずれを早めの受診理由に挙げています。熱をもつ腫れや術後の扱いは本プロジェクトのまとめです。"
        }
      },
      {
        "support": "direct",
        "source": "nhs-knee",
        "locator": "Urgent advice",
        "quote": "you cannot move your knee or put any weight on it"
      },
      {
        "support": "partial",
        "source": "nhsinform-ex-knee",
        "locator": "How to tell if you’re exercising at the right level – Pain during exercise",
        "quote": "Aim to keep your pain within a rating of 0 to 5.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Pain after exercise",
        "quote": "your pain should be no worse the morning after you’ve exercised"
      }
    ]
  },
  "hamstringCurl": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-prog-knee",
        "locator": "5. Hamstring Curls",
        "quote": "Hold onto the back of a chair or a wall for balance."
      },
      {
        "support": "direct",
        "source": "aaos-prog-knee",
        "locator": "5. Hamstring Curls",
        "quote": "Bend your affected knee and raise your heel toward the ceiling as far as possible without pain."
      },
      {
        "support": "direct",
        "source": "aaos-prog-knee",
        "locator": "5. Hamstring Curls",
        "quote": "Flex your foot and keep your knees close together."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "partial",
        "source": "nhs-dvt",
        "locator": "Symptoms of DVT",
        "quote": "throbbing pain in 1 leg (rarely both legs), usually in the calf or thigh",
        "note": {
          "zh": "支持“小腿或膝后新出现肿痛先排查血栓”；其余（急性拉伤、肌腱撕脱、膝不稳）为本项目的提示。",
          "en": "Supports checking new calf or back-of-knee swelling for a clot first; the acute strain, avulsion and instability points are this project’s.",
          "ja": "ふくらはぎ・ひざ裏の新たな腫れや痛みはまず血栓を確認、を支持します。急性の肉離れ・腱の剥離・不安定性は本プロジェクトの注意です。"
        }
      }
    ]
  },
  "abdominalBrace": {
    "movement": [
      {
        "support": "direct",
        "source": "cuh-back-mobility",
        "locator": "5. Core muscle contraction",
        "quote": "Breathe normally and do not allow your back to arch off floor."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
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
    ]
  },
  "modifiedSidePlank": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-prog-spine",
        "locator": "8. Modified Side Plank",
        "quote": "Your elbow should be directly under your shoulder with your forearm extended on the floor in front of you."
      },
      {
        "support": "partial",
        "source": "aaos-prog-spine",
        "locator": "8. Modified Side Plank",
        "quote": "Tighten your abdominal muscles and raise your hip off of the floor.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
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
    ]
  },
  "stationaryCycling": {
    "movement": [
      {
        "support": "partial",
        "source": "nhs-knee-replacement-alt",
        "locator": "Alternatives to knee replacement",
        "quote": "low-impact exercise such as swimming, walking or cycling, and muscle strengthening in the knee",
        "note": {
          "zh": "NHS 把骑车列为低冲击运动；座椅高度、低阻力起步等细节为本项目说明。",
          "en": "NHS lists cycling as low-impact exercise; seat height and low-resistance details are this project’s.",
          "ja": "NHSは自転車を低衝撃運動に挙げています。サドルの高さや低負荷から始める点は本プロジェクトの説明です。"
        }
      },
      {
        "support": "partial",
        "source": "nice-ng226",
        "locator": "Recommendation 1.3.1",
        "quote": "offer therapeutic exercise tailored to their needs (for example, local muscle strengthening, general aerobic fitness)",
        "note": {
          "zh": "NICE 支持骨关节炎的有氧运动，未特指固定自行车。",
          "en": "NICE supports aerobic exercise for osteoarthritis in general, not stationary cycling specifically.",
          "ja": "NICEは変形性関節症に有酸素運動全般を勧めていますが、固定式自転車に限定してはいません。"
        }
      }
    ],
    "dose": [
      {
        "support": "partial",
        "source": "aaos-prog-knee",
        "locator": "Getting started – Warmup",
        "quote": "warm up with 5 to 10 minutes of low impact activity, like walking or riding a stationary bicycle",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      }
    ],
    "caution": [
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
    ]
  },
  "upperTrapStretch": {
    "movement": [
      {
        "support": "direct",
        "source": "nhs-ex-flexibility",
        "locator": "Neck stretch",
        "quote": "hold your left shoulder down with your right hand"
      },
      {
        "support": "direct",
        "source": "nhs-ex-flexibility",
        "locator": "Neck stretch",
        "quote": "Slowly tilt your head to the right while holding your shoulder down."
      }
    ],
    "dose": [
      {
        "support": "direct",
        "source": "nhs-ex-flexibility",
        "quote": "Hold each stretch for 5 seconds and repeat 3 times on each side.",
        "locator": "Neck stretch"
      }
    ],
    "caution": [
      {
        "support": "partial",
        "source": "cuh-neck",
        "locator": "Stretching exercises – Upper trapezius and sternocleidomastoid stretch in sitting",
        "quote": "Stop this exercise if dizziness occurs.",
        "note": {
          "zh": "CUH 写明头晕即停；手臂发麻是本项目补充。",
          "en": "CUH names dizziness; arm tingling is this project’s addition.",
          "ja": "CUHはめまいで中止と明記しています。腕のしびれは本プロジェクトの追加です。"
        }
      }
    ]
  },
  "levatorStretch": {
    "movement": [
      {
        "support": "partial",
        "source": "cuh-neck",
        "locator": "Stretching exercises – Levator scapulae stretch",
        "quote": "With the right/left hand, grasp the chair or sit on the hand and lean the body towards the left/right until a stretch is felt.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      },
      {
        "support": "direct",
        "source": "cuh-neck",
        "locator": "Stretching exercises – Levator scapulae stretch",
        "quote": "Do not pull the head with the left/right hand."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "chinTuck": {
    "movement": [
      {
        "support": "direct",
        "source": "cuh-neck",
        "locator": "Stretching exercises – Chin retraction",
        "quote": "pull your chin in, keeping your neck and back straight (not tipping your head forwards)"
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "neckRom": {
    "movement": [
      {
        "support": "direct",
        "source": "nhsinform-ex-neck",
        "locator": "Video 1 in the playlist – written steps show when that video is selected",
        "quote": "slowly turn your head to one side as far as is comfortable"
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-neck",
        "locator": "Video 2 in the playlist – written steps show when that video is selected",
        "quote": "slowly tilt your head towards one shoulder as far as is comfortable"
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-neck",
        "locator": "Video 3 in the playlist – written steps show when that video is selected",
        "quote": "Facing forwards, bring your chin down towards your chest."
      }
    ],
    "dose": [
      {
        "support": "direct",
        "source": "nhsinform-ex-neck",
        "locator": "How many and how often – Movement exercises",
        "quote": "It’s better to do small amounts throughout the day."
      },
      {
        "support": "partial",
        "source": "nhsinform-ex-neck",
        "locator": "How many and how often – Movement exercises",
        "quote": "Over time you can try to increase the number of repetitions you do to around 10.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      }
    ],
    "caution": [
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
    ]
  },
  "jawRelax": {
    "movement": [
      {
        "support": "partial",
        "source": "nhs-tmd",
        "locator": "How to ease TMD yourself – Don’t",
        "quote": "do not clench your teeth – apart from when eating, your teeth should be apart",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      },
      {
        "support": "direct",
        "source": "nhs-tmd",
        "locator": "How to ease TMD yourself – Do",
        "quote": "massage the painful jaw muscles"
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhs-tmd",
        "locator": "Urgent advice",
        "quote": "you have pain or tenderness at the side of your head or on the scalp",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      },
      {
        "support": "partial",
        "source": "nhs-gca",
        "locator": "Symptoms of temporal arteritis",
        "quote": "pain or tenderness at the side of your head (temples) or on the scalp",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      }
    ]
  },
  "scapularSqueeze": {
    "movement": [
      {
        "support": "partial",
        "source": "cuh-shoulder-strength",
        "locator": "Exercise 1",
        "quote": "Sit tall, gently pull your shoulder blades back and down. Hold for 10 seconds",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      },
      {
        "support": "direct",
        "source": "aaos-prog-shoulder",
        "locator": "6. Standing Row",
        "quote": "Attach the loop to a doorknob or other stable object."
      },
      {
        "support": "direct",
        "source": "aaos-prog-shoulder",
        "locator": "6. Standing Row",
        "quote": "Keep your arm close to your side and slowly pull your elbow straight back."
      },
      {
        "support": "direct",
        "source": "aaos-prog-shoulder",
        "locator": "6. Standing Row",
        "quote": "Squeeze your shoulder blades together as you pull."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "pendulum": {
    "movement": [
      {
        "support": "direct",
        "source": "nhsinform-ex-shoulder",
        "locator": "Videos 1–3 in the playlist (pendulum) – written steps show when a video is selected",
        "quote": "lean forward so that one arm hangs straight down"
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-shoulder",
        "locator": "Videos 1–3 in the playlist (pendulum) – written steps show when a video is selected",
        "quote": "Place your other hand on the table or chair for support."
      },
      {
        "support": "direct",
        "source": "aaos-prog-shoulder",
        "locator": "1. Pendulum",
        "quote": "Let your other arm hang freely at your side."
      },
      {
        "support": "direct",
        "source": "aaos-prog-shoulder",
        "locator": "1. Pendulum",
        "quote": "Gently swing your arm forward and back. Repeat the exercise moving your arm side-to-side, and repeat again in a circular motion."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "externalRotation": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-prog-shoulder",
        "locator": "9. External Rotation (band)",
        "quote": "Keeping your elbow close to your side, slowly rotate your arm outward."
      },
      {
        "support": "direct",
        "source": "aaos-prog-shoulder",
        "locator": "17. External Rotation (side-lying)",
        "quote": "Keep your elbow against your side and slowly rotate your arm at the shoulder, raising the weight to a vertical position."
      },
      {
        "support": "partial",
        "source": "aaos-prog-shoulder",
        "locator": "17. External Rotation (side-lying)",
        "quote": "Slowly lower the weight to the starting position to a count of 5.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "crossBody": {
    "movement": [
      {
        "support": "partial",
        "source": "aaos-prog-shoulder",
        "locator": "2. Crossover Arm Stretch",
        "quote": "gently pull one arm across your chest as far as possible, holding at your upper arm",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      },
      {
        "support": "direct",
        "source": "aaos-prog-shoulder",
        "locator": "2. Crossover Arm Stretch",
        "quote": "You should feel this stretch at the back of your shoulder"
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Before you start",
        "quote": "If you start to feel unwell stop these exercises immediately."
      }
    ]
  },
  "wallSlide": {
    "movement": [
      {
        "support": "partial",
        "source": "nhsinform-ex-shoulder",
        "locator": "Video 6 in the playlist – written steps show when that video is selected",
        "quote": "Stand facing a wall with your arms at right angles out in front.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-shoulder",
        "locator": "Video 6 in the playlist – written steps show when that video is selected",
        "quote": "then slowly raise both arms upwards"
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "thoracicExtension": {
    "movement": [
      {
        "support": "partial",
        "source": "cuh-thoracic",
        "locator": "Exercise 2",
        "quote": "Gently lean backwards so that the area of your spine above the back of the chair extends.",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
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
    ]
  },
  "latStretch": {
    "movement": [
      {
        "support": "partial",
        "source": "cuh-thoracic",
        "locator": "Exercise 7",
        "quote": "Let your arms slide along the floor as far as possible.",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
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
    ]
  },
  "wristFlexorStretch": {
    "movement": [
      {
        "support": "partial",
        "source": "nhsinform-ex-golfers",
        "locator": "Exercises for golfers elbow",
        "quote": "use your other hand to passively bend the wrist up as far as you can",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "wristExtensionStrength": {
    "movement": [
      {
        "support": "direct",
        "source": "nhsinform-ex-tennis",
        "locator": "Video 5 in the playlist – written steps show when that video is selected",
        "quote": "Hold a small weight such as a tin of beans in the hand you are exercising"
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-tennis",
        "locator": "Video 5 in the playlist – written steps show when that video is selected",
        "quote": "Use your opposite hand raise your wrist up as far as you can."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-tennis",
        "locator": "Video 5 in the playlist – written steps show when that video is selected",
        "quote": "slowly bend/control your wrist down as far as you can without the support of the other hand"
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Before you start",
        "quote": "If you start to feel unwell stop these exercises immediately."
      }
    ]
  },
  "wristFlexionStrength": {
    "movement": [
      {
        "support": "direct",
        "source": "nhsinform-ex-golfers",
        "locator": "Video 5 in the playlist – written steps show when that video is selected",
        "quote": "Start with your arm supported on a table with your palm facing towards the ceiling"
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-golfers",
        "locator": "Video 5 in the playlist – written steps show when that video is selected",
        "quote": "Hold a small weight such as a tin of beans in the hand you are exercising"
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-golfers",
        "locator": "Video 5 in the playlist – written steps show when that video is selected",
        "quote": "Then slowly bend/control your wrist down as far as you can without the support of the other hand."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Before you start",
        "quote": "If you start to feel unwell stop these exercises immediately."
      }
    ]
  },
  "walking": {
    "movement": [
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
      },
      {
        "support": "partial",
        "source": "nhs-walking",
        "locator": "Walking for health",
        "quote": "A brisk 10-minute daily walk has lots of health benefits",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      },
      {
        "support": "partial",
        "source": "nhs-activity-adults",
        "locator": "Physical activity guidelines for adults",
        "quote": "break up long periods of not moving with some activity",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      }
    ],
    "dose": [
      {
        "support": "partial",
        "source": "nhs-activity-adults",
        "locator": "Physical activity guidelines for adults",
        "quote": "do at least 150 minutes of moderate intensity activity a week",
        "note": {
          "zh": "“每天、逐步增加”是本项目的概括。",
          "en": "\"Daily, building up gradually\" is this project’s summary.",
          "ja": "「毎日、少しずつ増やす」は本プロジェクトのまとめです。"
        }
      }
    ]
  },
  "heat": {
    "movement": [
      {
        "support": "direct",
        "source": "nhs-back",
        "locator": "How to ease back pain yourself – Do",
        "quote": "use a heat pack (or hot water bottle) wrapped in a tea towel to relieve joint stiffness or muscle spasms"
      },
      {
        "support": "direct",
        "source": "nhs-neck",
        "locator": "Putting heat or cold packs on your neck",
        "quote": "a hot water bottle wrapped in a tea towel for 20 minutes, 2 to 3 times a day"
      },
      {
        "support": "direct",
        "source": "nhs-sprains",
        "locator": "How to treat sprains and strains yourself",
        "quote": "try to avoid heat (such as hot baths and heat packs), alcohol and massages for the first couple of days"
      },
      {
        "support": "direct",
        "source": "nhs-septic",
        "locator": "Symptoms of septic arthritis",
        "quote": "hot, swollen or red skin over the affected joint"
      }
    ],
    "dose": [
      {
        "support": "partial",
        "source": "nhs-neck",
        "quote": "a hot water bottle wrapped in a tea towel for 20 minutes, 2 to 3 times a day",
        "locator": "Patient information",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "caution": [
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
    ]
  },
  "catCow": {
    "movement": [
      {
        "support": "direct",
        "source": "nhsinform-ex-back",
        "locator": "Video 5 in the playlist – written steps show when that video is selected",
        "quote": "Gently pull your spine upwards. Tilt your chin in towards the chest at the same time."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-back",
        "locator": "Video 5 in the playlist – written steps show when that video is selected",
        "quote": "Now push your chest towards the ground and tilt your head gently towards the ceiling."
      },
      {
        "support": "partial",
        "source": "cuh-thoracic",
        "locator": "Exercise 6",
        "quote": "Arch your spine upwards while letting your head relax down between your arms.",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhsinform-ex-back",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain."
      },
      {
        "support": "partial",
        "source": "ros-exercise-safely",
        "locator": "Is it safe to bend forward or curve my back when exercising with osteoporosis?",
        "quote": "But if you have osteoporosis, you may need to adapt some exercises to care for your back. This reduces the chance of spinal fractures.",
        "note": {
          "zh": "英国皇家骨质疏松协会说明骨质疏松者部分弯腰、拱背的练习可能需要调整；原文举例是仰卧起坐、摸脚尖和普拉提卷体，未点名猫牛式。",
          "en": "The Royal Osteoporosis Society says people with osteoporosis may need to adapt some bending and back-curving exercises; its examples are sit-ups, toe touches and Pilates roll-downs and curl-ups, not this exercise by name.",
          "ja": "英国王立骨粗しょう症協会は、骨粗しょう症の人は前かがみや背中を丸める運動の一部を調整する必要があるとしています。例は腹筋運動、つま先タッチ、ピラティスのロールダウン・カールアップで、この運動は名指ししていません。"
        }
      }
    ]
  },
  "kneeToChest": {
    "movement": [
      {
        "support": "direct",
        "source": "nhsinform-ex-back",
        "locator": "Video 3 in the playlist – written steps show when that video is selected",
        "quote": "Lying on your back, bring one knee up towards your chest."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-back",
        "locator": "Video 4 in the playlist – written steps show when that video is selected",
        "quote": "You can place the hands over the knees to feel the stretch a little deeper."
      },
      {
        "support": "direct",
        "source": "aaos-prog-spine",
        "locator": "5. Knee to Chest",
        "quote": "Repeat on the other side, then pull both legs in together."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Before you start",
        "quote": "If you start to feel unwell stop these exercises immediately."
      }
    ]
  },
  "pelvicTilt": {
    "movement": [
      {
        "support": "direct",
        "source": "cuh-back-mobility",
        "locator": "7. Pelvic tilts",
        "quote": "Gently flatten your back into the floor by tilting your pelvis backwards"
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "birdDog": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-prog-spine",
        "locator": "6. Bird Dog",
        "quote": "Begin on your hands and knees with your shoulders positioned over your hands and your hips directly over your knees."
      },
      {
        "support": "direct",
        "source": "aaos-prog-spine",
        "locator": "6. Bird Dog",
        "quote": "Tighten your abdominal muscles and raise one arm straight out to shoulder-height and level with your body. Hold until you feel balanced."
      },
      {
        "support": "direct",
        "source": "aaos-prog-spine",
        "locator": "6. Bird Dog",
        "quote": "Slowly lift and extend the opposite leg straight out from your hip."
      },
      {
        "support": "direct",
        "source": "aaos-prog-spine",
        "locator": "6. Bird Dog",
        "quote": "Tighten the muscles in your buttocks and thigh, and hold this position for 15 seconds."
      },
      {
        "support": "direct",
        "source": "aaos-prog-spine",
        "locator": "6. Bird Dog",
        "quote": "Keep your stomach muscles tight and your back flat to stay balanced."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Before you start",
        "quote": "If you start to feel unwell stop these exercises immediately."
      }
    ]
  },
  "sideBend": {
    "movement": [
      {
        "support": "partial",
        "source": "nhs-ex-flexibility",
        "locator": "Sideways bend",
        "quote": "Slide your left arm down your side as far as is comfortable.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "bridge": {
    "movement": [
      {
        "support": "direct",
        "source": "nhsinform-ex-hip",
        "locator": "Video 1 in the playlist – written steps show when that video is selected",
        "quote": "Using your arms for support, slowly push your hips up towards the ceiling."
      },
      {
        "support": "direct",
        "source": "aaos-prog-spine",
        "locator": "9. Hip Bridge",
        "quote": "lift your pelvis so that your body is in a straight line from your shoulders to your knees"
      },
      {
        "support": "direct",
        "source": "aaos-prog-spine",
        "locator": "9. Hip Bridge",
        "quote": "Hold this position for 15 seconds."
      },
      {
        "support": "direct",
        "source": "cuh-hip-strength",
        "locator": "Bridging exercises",
        "quote": "Squeeze your buttocks together and lift your bottom off the floor."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "clamshell": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-prog-hip",
        "locator": "8. Clamshell",
        "quote": "Keeping your feet together, slowly lift your top knee as high as you can without moving your pelvis."
      },
      {
        "support": "partial",
        "source": "cuh-hip-strength",
        "locator": "Gluteus medius exercises (image 4)",
        "quote": "Keep your heels together and lift the top knee up off the other one",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "sideLegRaise": {
    "movement": [
      {
        "support": "direct",
        "source": "cuh-hip-strength",
        "locator": "Gluteus medius exercises (image 5)",
        "quote": "Lie on your side with your bottom knee bent, top leg straight and pelvis square."
      },
      {
        "support": "direct",
        "source": "cuh-hip-strength",
        "locator": "Gluteus medius exercises (image 5)",
        "quote": "Lift the straight leg keeping the toes pointing forwards."
      },
      {
        "support": "partial",
        "source": "aaos-prog-hip",
        "locator": "5. Hip Abduction",
        "quote": "The outside of your thigh should be lifted toward the ceiling.",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "figure4": {
    "movement": [
      {
        "support": "direct",
        "source": "nhs-ex-cooldown",
        "locator": "Buttock stretch",
        "quote": "Cross your right leg over your left thigh."
      },
      {
        "support": "direct",
        "source": "nhs-ex-cooldown",
        "locator": "Buttock stretch",
        "quote": "Grasp the back of your left thigh with both hands."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Before you start",
        "quote": "If you start to feel unwell stop these exercises immediately."
      }
    ]
  },
  "hipFlexorStretch": {
    "movement": [
      {
        "support": "direct",
        "source": "cuh-pfp",
        "locator": "9. Hip flexor stretch",
        "quote": "In half kneeling with the leg to be stretched behind you, push your hip forward until you feel a stretch in the front of your thigh."
      },
      {
        "support": "direct",
        "source": "cuh-pfp",
        "locator": "9. Hip flexor stretch",
        "quote": "Rotate your pelvis backwards to increase the stretch."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "tflStretch": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-prog-hip",
        "locator": "1. Standing Iliotibial Band Stretch",
        "quote": "Cross the leg that is closest to the wall behind your other leg."
      },
      {
        "support": "direct",
        "source": "aaos-prog-hip",
        "locator": "1. Standing Iliotibial Band Stretch",
        "quote": "Lean your hip toward the wall until you feel a stretch at the outside of your hip."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Before you start",
        "quote": "If you start to feel unwell stop these exercises immediately."
      }
    ]
  },
  "quadStretch": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-prog-knee",
        "locator": "2. Standing Quadriceps Stretch",
        "quote": "Hold on to the back of a chair or a wall for balance."
      },
      {
        "support": "direct",
        "source": "aaos-prog-knee",
        "locator": "2. Standing Quadriceps Stretch",
        "quote": "Grasp your ankle with your hand and gently pull your heel closer to your body."
      },
      {
        "support": "direct",
        "source": "aaos-prog-knee",
        "locator": "2. Standing Quadriceps Stretch",
        "quote": "Do not arch or twist your back."
      },
      {
        "support": "direct",
        "source": "nhs-ex-cooldown",
        "locator": "Thigh stretch",
        "quote": "Keep your knees touching."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "cuh-pfp",
        "locator": "6. Quadriceps stretch",
        "quote": "use a towel around the ankle to assist"
      },
      {
        "support": "direct",
        "source": "nhs-ex-cooldown",
        "locator": "Thigh stretch",
        "quote": "Grab the top of your left foot and gently pull your heel towards your left buttock to stretch the front of the thigh."
      }
    ]
  },
  "hamstringStretch": {
    "movement": [
      {
        "support": "direct",
        "source": "nhs-ex-cooldown",
        "locator": "Hamstring stretch",
        "quote": "Keeping your left leg bent with your foot on the floor, pull your right leg towards you keeping it straight."
      },
      {
        "support": "partial",
        "source": "aaos-prog-knee",
        "locator": "3. Supine Hamstring Stretch",
        "quote": "loop a towel around your thigh",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Before you start",
        "quote": "If you start to feel unwell stop these exercises immediately."
      }
    ]
  },
  "butterflyStretch": {
    "movement": [
      {
        "support": "direct",
        "source": "nhs-ex-cooldown",
        "locator": "Inner thigh stretch",
        "quote": "Put the soles of your feet together."
      },
      {
        "support": "direct",
        "source": "cuh-hip-stretches",
        "locator": "7. Adductor stretch – b) Cross leg sit",
        "quote": "Grip the feet and press down with your elbows."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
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
    ]
  },
  "adductorSqueeze": {
    "movement": [
      {
        "support": "partial",
        "source": "cuh-pfp",
        "locator": "8. Vastus Medialis Oblique (VMO) activation",
        "quote": "Sit with ball between your knees.",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "straightLegRaise": {
    "movement": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Video 4 in the playlist – written steps show when that video is selected",
        "quote": "With one leg straight, and the other one bent, slowly lift the straight leg off of the surface below."
      },
      {
        "support": "direct",
        "source": "aaos-prog-knee",
        "locator": "8. Straight-Leg Raises",
        "quote": "Tighten the thigh muscle of your affected leg and slowly raise it 6 to 10 inches off the floor."
      },
      {
        "support": "direct",
        "source": "aaos-prog-knee",
        "locator": "8. Straight-Leg Raises",
        "quote": "Hold this position for 5 seconds and then relax and bring your leg to the floor."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "sitToStand": {
    "movement": [
      {
        "support": "direct",
        "source": "nhs-ex-strength",
        "locator": "Sit-to-stand",
        "quote": "Sit on the edge of the chair, feet hip-width apart. Lean slightly forwards."
      },
      {
        "support": "direct",
        "source": "nhs-ex-strength",
        "locator": "Sit-to-stand",
        "quote": "Stand up slowly using your legs, not arms."
      },
      {
        "support": "direct",
        "source": "cuh-early-knee",
        "locator": "Phase 2 video transcript – sit to stand",
        "quote": "by changing the height of the seat."
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Before you start",
        "quote": "If you start to feel unwell stop these exercises immediately."
      }
    ]
  },
  "calfStretchStraight": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-prog-foot",
        "locator": "1. Heel Cord Stretch",
        "quote": "Keep both heels flat on the floor and press your hips forward toward the wall."
      },
      {
        "support": "partial",
        "source": "aaos-prog-foot",
        "locator": "1. Heel Cord Stretch",
        "quote": "Your affected leg is straight and behind you, with the heel flat and the toes pointed in slightly.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "partial",
        "source": "aaos-achilles-tendinitis",
        "locator": "Symptoms",
        "quote": "Heel pain when stretching your calf",
        "note": {
          "zh": "AAOS 把拉小腿时跟部痛列为跟腱炎症状，但治疗中仍保留小腿拉伸；“止点痛先请理疗师调整”是本项目更保守的做法。",
          "en": "AAOS lists heel pain on calf stretching as a symptom but keeps calf stretches in treatment; asking a clinician to adjust them first for insertional pain is this project’s more cautious approach.",
          "ja": "AAOSはふくらはぎを伸ばすときのかかとの痛みを症状に挙げつつ、治療でもストレッチを残しています。付着部の痛みでは先に調整を依頼するのは本プロジェクトのより慎重な方針です。"
        }
      }
    ]
  },
  "calfStretchBent": {
    "movement": [
      {
        "support": "partial",
        "source": "aaos-prog-foot",
        "locator": "2. Heel Cord Stretch with Bent Knee",
        "quote": "Your affected leg is behind you, with the knee bent and the toes pointed in slightly.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ],
    "caution": [
      {
        "support": "partial",
        "source": "aaos-achilles-tendinitis",
        "locator": "Symptoms",
        "quote": "Heel pain when stretching your calf",
        "note": {
          "zh": "AAOS 把拉小腿时跟部痛列为跟腱炎症状，但治疗中仍保留小腿拉伸；“止点痛先请理疗师调整”是本项目更保守的做法。",
          "en": "AAOS lists heel pain on calf stretching as a symptom but keeps calf stretches in treatment; asking a clinician to adjust them first for insertional pain is this project’s more cautious approach.",
          "ja": "AAOSはふくらはぎを伸ばすときのかかとの痛みを症状に挙げつつ、治療でもストレッチを残しています。付着部の痛みでは先に調整を依頼するのは本プロジェクトのより慎重な方針です。"
        }
      }
    ]
  },
  "heelRaise": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-prog-foot",
        "locator": "5. Calf Raises",
        "quote": "Hold onto the back of a chair or a wall for balance."
      },
      {
        "support": "direct",
        "source": "aaos-prog-foot",
        "locator": "5. Calf Raises",
        "quote": "lift your unaffected foot off of the floor so that all of your weight is placed on your affected foot"
      },
      {
        "support": "direct",
        "source": "aaos-achilles-tendinitis",
        "locator": "Treatment – Bilateral heel drop",
        "quote": "Stand at the edge of a stair, or a raised platform that is stable, with just the front half of your foot on the stair."
      },
      {
        "support": "direct",
        "source": "aaos-achilles-tendinitis",
        "locator": "Treatment – Exercise",
        "quote": "Heel drop exercises should be performed only for noninsertional Achilles tendinitis."
      }
    ],
    "dose": [
      {
        "support": "partial",
        "source": "alfredson-1998",
        "locator": "Abstract – Methods",
        "quote": "after 12 weeks of eccentric training",
        "note": {
          "zh": "12 周来自这项慢性跟腱病离心训练的小型试验，只作为研究背景，不作为本页的训练量；该方案是在台阶上做离心下放，与本卡片的平地提踵不同。",
          "en": "The 12 weeks come from this small trial of eccentric training for chronic Achilles tendinosis. It is study background, not a dose on this page; the trial used eccentric lowering, which differs from the level-ground heel raise on this card.",
          "ja": "12週は慢性アキレス腱症に対する遠心性訓練の小規模試験によるもので、研究の背景として示すだけで、このページの運動量ではありません。試験の方法は遠心性に下ろす運動で、このカードの平地でのかかと上げとは異なります。"
        }
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain."
      },
      {
        "support": "direct",
        "source": "nhsinform-ex-knee",
        "locator": "Before you start",
        "quote": "If you start to feel unwell stop these exercises immediately."
      }
    ]
  },
  "plantarStretch": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-plantar",
        "locator": "Treatment – Plantar fascia stretch",
        "quote": "Cross your affected foot over the knee of your other leg."
      },
      {
        "support": "direct",
        "source": "aaos-plantar",
        "locator": "Treatment – Plantar fascia stretch",
        "quote": "Grasp the toes of your painful foot and slowly pull them toward you in a controlled way."
      },
      {
        "support": "direct",
        "source": "aaos-plantar",
        "locator": "Treatment – Plantar fascia stretch",
        "quote": "This exercise is best done in the morning before standing or walking."
      }
    ],
    "dose": [
      {
        "support": "partial",
        "source": "aaos-plantar",
        "locator": "Treatment – Plantar fascia stretch",
        "quote": "Hold the stretch for 10 seconds. Repeat it 20 times for each foot.",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      }
    ],
    "caution": [
      {
        "support": "partial",
        "source": "nhs-plantar",
        "locator": "Non-urgent advice: See a GP if",
        "quote": "you have diabetes and foot pain – foot problems can be more serious if you have diabetes",
        "note": {
          "zh": "来源给出一般病症或动作资料；不据此确定疼痛组织、个人适应证或训练量。",
          "en": "The source provides general condition or exercise information, not an identification of painful tissue, individual suitability or dose.",
          "ja": "出典は一般的な病気・動作の資料であり、痛む組織・個人の適応・運動量は判断しません。"
        }
      }
    ]
  },
  "toeRaise": {
    "movement": [
      {
        "support": "partial",
        "source": "cuh-ankle-injury",
        "locator": "Recovery exercises",
        "quote": "rock back onto your heels, lifting your toes off the ground",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "bandEversion": {
    "movement": [
      {
        "support": "partial",
        "source": "cuh-ankle-injury",
        "locator": "Exercises using an exercise band (image D)",
        "quote": "slowly turn your injured foot upward and outward",
        "note": {
          "zh": "来源是某一病症或康复计划中的说明；本项目把它作为一般动作资料列出，不构成个人训练方案。",
          "en": "The source comes from guidance for a specific condition or rehabilitation programme; this project lists it as general exercise information, not a personal exercise plan.",
          "ja": "出典は特定の病気やリハビリ計画の中の説明です。本プロジェクトは一般的な運動の資料として挙げており、個人の運動計画ではありません。"
        }
      }
    ],
    "dose": [
      {
        "support": "none",
        "note": {
          "zh": "这是本页的功能和适用范围说明，不是训练量或诊断结论。",
          "en": "This describes the page’s scope, not an exercise dose or a diagnosis.",
          "ja": "このページの機能と適用範囲の説明で、運動量や診断の結論ではありません。"
        }
      }
    ]
  },
  "singleLegBalance": {
    "movement": [
      {
        "support": "direct",
        "source": "aaos-prog-foot",
        "locator": "10. Single Leg Balance",
        "quote": "Stand next to a support surface and place both hands on the surface, with both feet on the floor."
      },
      {
        "support": "direct",
        "source": "aaos-prog-foot",
        "locator": "10. Single Leg Balance",
        "quote": "Remove your hands from the support surface, replacing them as needed to prevent loss of balance."
      }
    ],
    "dose": [
      {
        "support": "direct",
        "source": "cuh-ankle-injury",
        "locator": "Recovery exercises",
        "quote": "Hold the single-leg position for 30 seconds. Repeat three times."
      }
    ],
    "caution": [
      {
        "support": "partial",
        "source": "nhs-ex-balance",
        "locator": "Balance exercises",
        "quote": "Consider doing the exercises near a wall or a stable chair just in case you lose your balance.",
        "note": {
          "zh": "支持身边有支撑；打软腿、急性肿痛先评估及跌倒风险者需人陪同为本项目整理。",
          "en": "Supports having support nearby; assessment for giving way or acute swelling and the fall-risk rule are this project’s.",
          "ja": "近くに支えを置くことを支持します。膝くずれ・急な腫れの評価と転倒リスクのある人の付き添いは本プロジェクトの整理です。"
        }
      }
    ]
  },
  "wallSitPatellar": {
    "movement": [
      {
        "support": "direct",
        "source": "leeds-patellar-tendinopathy",
        "locator": "Recommended exercises – Isometric wall sit 70 degrees",
        "quote": "Squat down against a wall, stopping the motion when your knees are bent 70 degrees."
      },
      {
        "support": "direct",
        "source": "leeds-patellar-tendinopathy",
        "locator": "Recommended exercises – Isometric wall sit 70 degrees",
        "quote": "Keep your back flat against the wall and hold the position for the prescribed amount of time."
      }
    ],
    "dose": [
      {
        "support": "direct",
        "source": "leeds-patellar-tendinopathy",
        "locator": "Recommended exercises – Isometric wall sit 70 degrees",
        "quote": "Reps: 5 Frequency: 3 to 5 per day. Hold: 30 to 45 seconds. Rest: 1 to 2 minutes between sets."
      }
    ],
    "caution": [
      {
        "support": "direct",
        "source": "leeds-patellar-tendinopathy",
        "locator": "Recommended exercises – Isometric wall sit 70 degrees",
        "quote": "This exercise is useful exercise to start with if you are in a lot of pain with the patellar tendon"
      },
      {
        "support": "partial",
        "source": "nhsinform-ex-knee",
        "locator": "When to stop",
        "quote": "Stop these exercises if they make your symptoms worse, or if they cause new pain.",
        "note": {
          "zh": "这句来自 NHS inform 的膝部练习通用停止条件，本项目用于这个动作。",
          "en": "This is the general stopping rule from NHS inform's knee exercises; this project applies it to this exercise.",
          "ja": "NHS inform の膝の運動に共通する中止の目安で、本プロジェクトがこの運動にも当てはめています。"
        }
      }
    ]
  }
};
