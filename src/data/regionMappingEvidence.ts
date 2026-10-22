// 2026-10-21：按公开网页修订；不使用 NotebookLM 书籍来源。见 audits/medical-content-revision-2026-10-21.md。
import type { Citation } from './types';

export const REGION_MUSCLE_EVIDENCE: Record<string, Record<string, Citation[]>> = {
  "headFront": {
    "temporalis": [
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Muscles That Move the Lower Jaw",
        "quote": "You can feel the temporalis move by putting your fingers to your temple as you chew.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ],
    "masseter": [
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Table 11.4 – Masseter (origin)",
        "quote": "Maxilla arch; zygomatic arch (for masseter)",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "neckFront": {
    "sternocleidomastoid": [
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Table 11.5 – Sternocleidomastoid (origin)",
        "quote": "Sternum; clavicle",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "scalenes": [
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Muscles That Move the Head",
        "quote": "The scalene muscles include the anterior scalene muscle",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 介绍斜角肌分前、中、后三束；“从颈椎到第 1、2 肋”未在此句写出。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax describes the anterior, middle and posterior scalenes; attachment to the first and second ribs is not in this sentence.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は前・中・後斜角筋を説明していますが、第1・2肋骨への付着はこの文にありません。"
        }
      }
    ]
  },
  "chest": {
    "pectoralisMajor": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Figure 11.23 caption",
        "quote": "originate from the sternum (e.g., pectoralis major)",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "pectoralisMinor": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Table 11.8 – Pectoralis minor (origin)",
        "quote": "Anterior surfaces of certain ribs (2–4 or 3–5)",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 写起自第 2–4 或 3–5 肋、止于喙突；本项目写第 3–5 肋。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax gives ribs 2–4 or 3–5 to the coracoid process; this project says ribs 3–5.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は第2〜4または3〜5肋骨から烏口突起としています。本プロジェクトは第3〜5肋骨としています。"
        }
      }
    ]
  },
  "shoulderFront": {
    "rotatorCuff": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "forming the rotator cuff (musculotendinous cuff), the circle of tendons around the shoulder joint",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "deltoid": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "the thick muscle that creates the rounded lines of the shoulder",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "bicepsBrachii": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Forearm",
        "quote": "The two-headed biceps brachii crosses the shoulder and elbow joints to flex the forearm",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ],
    "pectoralisMinor": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Table 11.8 – Pectoralis minor (origin)",
        "quote": "Anterior surfaces of certain ribs (2–4 or 3–5)",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 写起自第 2–4 或 3–5 肋、止于喙突；本项目写第 3–5 肋。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax gives ribs 2–4 or 3–5 to the coracoid process; this project says ribs 3–5.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は第2〜4または3〜5肋骨から烏口突起としています。本プロジェクトは第3〜5肋骨としています。"
        }
      }
    ]
  },
  "upperArmFront": {
    "bicepsBrachii": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Forearm",
        "quote": "The two-headed biceps brachii crosses the shoulder and elbow joints to flex the forearm",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ],
    "deltoid": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "the thick muscle that creates the rounded lines of the shoulder",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "forearmFront": {
    "wristFlexors": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Wrist, Hand, and Fingers",
        "quote": "From lateral to medial, the superficial anterior compartment of the forearm includes the flexor carpi radialis",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "hand": {},
  "abdomen": {
    "rectusAbdominis": [
      {
        "support": "partial",
        "source": "ostax-trunk",
        "locator": "Muscles of the Abdomen",
        "quote": "originate at the pubic crest and symphysis",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "obliques": [
      {
        "support": "partial",
        "source": "ostax-trunk",
        "locator": "Muscles of the Abdomen",
        "quote": "The external oblique muscles form the superficial layer, while the internal oblique muscles form the middle layer",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "iliopsoas": [
      {
        "support": "partial",
        "source": "ostax-trunk",
        "locator": "Muscles of the Abdomen",
        "quote": "The posterior abdominal wall is formed by the lumbar vertebrae, parts of the ilia of the hip bones, psoas major and iliacus muscles",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ]
  },
  "flank": {
    "obliques": [
      {
        "support": "partial",
        "source": "ostax-trunk",
        "locator": "Muscles of the Abdomen",
        "quote": "The external oblique muscles form the superficial layer, while the internal oblique muscles form the middle layer",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "quadratusLumborum": [
      {
        "support": "partial",
        "source": "ostax-trunk",
        "locator": "Muscles of the Abdomen",
        "quote": "psoas major and iliacus muscles, and quadratus lumborum muscle",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 把腰方肌列为腹后壁的组成部分；“连接最下面的肋骨和骨盆上缘”未在此句写出。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax lists quadratus lumborum as part of the posterior abdominal wall; joining the lowest rib to the top of the pelvis is not in this sentence.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は腰方形筋を後腹壁の一部としています。最下部の肋骨と骨盤上縁をつなぐことはこの文にありません。"
        }
      }
    ],
    "latissimusDorsi": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "The broad, triangular latissimus dorsi is located on the inferior part of the back",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "groin": {
    "adductors": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Thigh Muscles That Move the Femur, Tibia, and Fibula",
        "quote": "The muscles in the medial compartment of the thigh are responsible for adducting the femur at the hip.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "iliopsoas": [
      {
        "support": "partial",
        "source": "ostax-trunk",
        "locator": "Muscles of the Abdomen",
        "quote": "The posterior abdominal wall is formed by the lumbar vertebrae, parts of the ilia of the hip bones, psoas major and iliacus muscles",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ]
  },
  "thighFront": {
    "quadriceps": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Thigh Muscles That Move the Femur, Tibia, and Fibula",
        "quote": "This compartment contains the quadriceps femoris group, which actually comprises four muscles that extend and stabilize the knee.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ],
    "adductors": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Thigh Muscles That Move the Femur, Tibia, and Fibula",
        "quote": "The muscles in the medial compartment of the thigh are responsible for adducting the femur at the hip.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "thighOuter": {
    "tensorFasciaeLatae": [
      {
        "support": "partial",
        "source": "aaos-hip-bursitis",
        "locator": "Risk Factors",
        "quote": "The IT band is a tendon that extends from the top of the pelvis to just below the knee along the outside part of the entire length of the thigh.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ],
    "quadriceps": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Thigh Muscles That Move the Femur, Tibia, and Fibula",
        "quote": "This compartment contains the quadriceps femoris group, which actually comprises four muscles that extend and stabilize the knee.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ]
  },
  "kneeFront": {
    "quadriceps": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Thigh Muscles That Move the Femur, Tibia, and Fibula",
        "quote": "This compartment contains the quadriceps femoris group, which actually comprises four muscles that extend and stabilize the knee.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ],
    "tensorFasciaeLatae": [
      {
        "support": "partial",
        "source": "aaos-hip-bursitis",
        "locator": "Risk Factors",
        "quote": "The IT band is a tendon that extends from the top of the pelvis to just below the knee along the outside part of the entire length of the thigh.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ]
  },
  "shin": {
    "tibialisAnterior": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Figure 11.33 caption",
        "quote": "a long and thick muscle on the lateral surface of the tibia",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "fibularis": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "The lateral compartment of the leg includes two muscles: the fibularis longus (peroneus longus) and the fibularis brevis (peroneus brevis).",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "footFront": {
    "tibialisAnterior": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Figure 11.33 caption",
        "quote": "a long and thick muscle on the lateral surface of the tibia",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "fibularis": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "The lateral compartment of the leg includes two muscles: the fibularis longus (peroneus longus) and the fibularis brevis (peroneus brevis).",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "headBack": {
    "suboccipitals": [
      {
        "support": "partial",
        "source": "cc-neck-anatomy",
        "quote": "Your suboccipital muscles are just below the occipital bone at the base of your skull.",
        "locator": "Suboccipital muscles",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ]
  },
  "neckBack": {
    "upperTrapezius": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Table 11.8 – Trapezius (origin)",
        "quote": "Skull; vertebral column",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "levatorScapulae": [
      {
        "support": "partial",
        "source": "kenhub-levator",
        "quote": "The levator scapulae muscle extends from the transverse processes of vertebrae C1-C4 to the medial border of scapula.",
        "locator": "Introduction",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ]
  },
  "shoulderBack": {
    "rotatorCuff": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "forming the rotator cuff (musculotendinous cuff), the circle of tendons around the shoulder joint",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "deltoid": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "the thick muscle that creates the rounded lines of the shoulder",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "tricepsBrachii": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Forearm",
        "quote": "The extensors are the triceps brachii and anconeus",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "latissimusDorsi": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "The broad, triangular latissimus dorsi is located on the inferior part of the back",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "shoulderBlade": {
    "rhomboidsMidTrap": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Table 11.8 – Rhomboid major (origin)",
        "quote": "Thoracic vertebrae (T2–T5)",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "levatorScapulae": [
      {
        "support": "partial",
        "source": "kenhub-levator",
        "quote": "The levator scapulae muscle extends from the transverse processes of vertebrae C1-C4 to the medial border of scapula.",
        "locator": "Introduction",
        "note": {
          "zh": "来源提供该病症或一般活动的资料；不能据此确定疼痛来自本卡片所列的肌肉，也不构成个人训练方案。",
          "en": "The source concerns this condition or general activity. It does not identify this muscle as the source of pain or provide a personal exercise plan.",
          "ja": "出典はこの病気や一般的な活動の資料です。この筋が痛みの原因であることや、個人の運動計画を示すものではありません。"
        }
      }
    ],
    "rotatorCuff": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "forming the rotator cuff (musculotendinous cuff), the circle of tendons around the shoulder joint",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "latissimusDorsi": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "The broad, triangular latissimus dorsi is located on the inferior part of the back",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "upperArmBack": {
    "tricepsBrachii": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Forearm",
        "quote": "The extensors are the triceps brachii and anconeus",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "deltoid": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "the thick muscle that creates the rounded lines of the shoulder",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "forearmBack": {
    "wristExtensors": [
      {
        "support": "partial",
        "source": "aaos-tennis",
        "locator": "Anatomy",
        "quote": "The forearm tendons — often called extensors — attach the muscles to bone.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 AAOS 说明伸肌腱附着在肘外侧骨性突起；“延伸到手背”是本项目的描述。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. AAOS explains the extensor tendons attach at the bony bump on the outside of the elbow; \"down to the back of the hand\" is this project’s description.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 AAOS は伸筋腱がひじ外側の骨の突起に付くと説明しています。「手の甲まで」は本プロジェクトの説明です。"
        }
      }
    ]
  },
  "lowerBack": {
    "erectorSpinae": [
      {
        "support": "partial",
        "source": "ostax-head-neck",
        "locator": "Muscles of the Posterior Neck and the Back",
        "quote": "The erector spinae group forms the majority of the muscle mass of the back",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "quadratusLumborum": [
      {
        "support": "partial",
        "source": "ostax-trunk",
        "locator": "Muscles of the Abdomen",
        "quote": "psoas major and iliacus muscles, and quadratus lumborum muscle",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 把腰方肌列为腹后壁的组成部分；“连接最下面的肋骨和骨盆上缘”未在此句写出。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax lists quadratus lumborum as part of the posterior abdominal wall; joining the lowest rib to the top of the pelvis is not in this sentence.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は腰方形筋を後腹壁の一部としています。最下部の肋骨と骨盤上縁をつなぐことはこの文にありません。"
        }
      }
    ]
  },
  "buttock": {
    "gluteusMediusMinimus": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Gluteal Region Muscles That Move the Femur",
        "quote": "deep to the gluteus maximus is the gluteus medius",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "gluteusMaximus": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Gluteal Region Muscles That Move the Femur",
        "quote": "The gluteus maximus is the largest",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "piriformis": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Gluteal Region Muscles That Move the Femur",
        "quote": "Deep to the gluteus maximus, the piriformis",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 说明梨状肌位于臀大肌深层；“坐骨神经从旁穿过”未在此句写出。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax places piriformis deep to gluteus maximus; the sciatic nerve running beside it is not in this sentence.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は梨状筋を大殿筋の深層としています。坐骨神経がそばを通ることはこの文にありません。"
        }
      }
    ]
  },
  "innerThighBack": {
    "adductors": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Thigh Muscles That Move the Femur, Tibia, and Fibula",
        "quote": "The muscles in the medial compartment of the thigh are responsible for adducting the femur at the hip.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "hamstrings": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Thigh Muscles That Move the Femur, Tibia, and Fibula",
        "quote": "The three long muscles on the back of the knee are the hamstring group, which flexes the knee.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ]
  },
  "thighBack": {
    "hamstrings": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Thigh Muscles That Move the Femur, Tibia, and Fibula",
        "quote": "The three long muscles on the back of the knee are the hamstring group, which flexes the knee.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ]
  },
  "kneeBack": {
    "gastrocnemius": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "The most superficial and visible muscle of the calf is the gastrocnemius",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "hamstrings": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Thigh Muscles That Move the Femur, Tibia, and Fibula",
        "quote": "The three long muscles on the back of the knee are the hamstring group, which flexes the knee.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ]
  },
  "calf": {
    "gastrocnemius": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "The most superficial and visible muscle of the calf is the gastrocnemius",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "soleus": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "Deep to the gastrocnemius is the wide, flat soleus",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "achilles": {
    "soleus": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "Deep to the gastrocnemius is the wide, flat soleus",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "gastrocnemius": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "The most superficial and visible muscle of the calf is the gastrocnemius",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  },
  "heel": {
    "plantarFascia": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "which runs from the calcaneus bone to the toes",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "soleus": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "Deep to the gastrocnemius is the wide, flat soleus",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ],
    "gastrocnemius": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "The most superficial and visible muscle of the calf is the gastrocnemius",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 开放教材给出起止点或位置；本项目的通俗体表描述（如“摸得到、看得见”）未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The OpenStax open textbook gives the attachments or position; this project’s everyday surface descriptions are not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax の公開教科書は起始・停止や位置を示しています。本プロジェクトの体表の説明は逐語的ではありません。"
        }
      }
    ]
  }
};

export const REGION_EXERCISE_EVIDENCE: Record<string, Record<string, Citation[]>> = {
  "kneeFront": {
    "quadSet": [
      {
        "support": "partial",
        "source": "cuh-early-knee",
        "locator": "Phase 1 video transcript – static quads",
        "quote": "hold the contraction for 5 to 8 seconds and",
        "note": {
          "zh": "该动作列在膝关节训练资料中，部分支持与膝部相关；未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in a knee conditioning resource, partly supporting a knee association. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は膝の運動資料に掲載されており、膝との関連を部分的に支持します。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
        }
      }
    ],
    "seatedKneeExtension": [
      {
        "support": "partial",
        "source": "aaos-prog-knee",
        "locator": "7. Leg Extensions",
        "quote": "Sit up straight on a chair or bench.",
        "note": {
          "zh": "该动作列在膝关节训练资料中，部分支持与膝部相关；未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in a knee conditioning resource, partly supporting a knee association. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は膝の運動資料に掲載されており、膝との関連を部分的に支持します。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
        }
      }
    ],
    "miniSquat": [
      {
        "support": "partial",
        "source": "cuh-early-knee",
        "locator": "Phase 2 video transcript – squat",
        "quote": "Start with a smaller squat",
        "note": {
          "zh": "该动作列在膝关节训练资料中，部分支持与膝部相关；未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in a knee conditioning resource, partly supporting a knee association. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は膝の運動資料に掲載されており、膝との関連を部分的に支持します。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
        }
      }
    ],
    "clamshell": [
      {
        "support": "partial",
        "source": "pfp-consensus-2016",
        "locator": "Exercise therapy (recommendation)",
        "quote": "Combining hip and knee exercises is recommended to reduce pain and improve function in the short, medium and long term",
        "note": {
          "zh": "共识支持髌股疼痛结合髋与膝训练，但此摘录未指定蚌式；把具体蚌式动作关联到膝前是本项目对一般原则的应用，非直接证据。",
          "en": "The consensus supports combined hip and knee exercise for patellofemoral pain, but this passage does not specify clamshells. Linking this particular movement to the front of the knee is this project’s application of a general principle, not direct evidence.",
          "ja": "合意文書は膝蓋大腿痛への股関節と膝の運動の併用を支持しますが、この記述はクラムシェルを指定していません。膝前面とこの動作の対応は、本プロジェクトが一般原則を応用したもので、直接の根拠ではありません。"
        }
      }
    ],
    "sideLegRaise": [
      {
        "support": "partial",
        "source": "aaos-prog-knee",
        "locator": "10. Hip Abduction",
        "quote": "Lie on your side with your injured leg on top and the bottom leg bent to provide support.",
        "note": {
          "zh": "该动作列在膝关节训练资料中，部分支持与膝部相关；未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in a knee conditioning resource, partly supporting a knee association. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は膝の運動資料に掲載されており、膝との関連を部分的に支持します。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
        }
      }
    ],
    "stationaryCycling": [
      {
        "support": "partial",
        "source": "aaos-prog-knee",
        "locator": "Getting started – Warmup",
        "quote": "warm up with 5 to 10 minutes of low impact activity, like walking or riding a stationary bicycle",
        "note": {
          "zh": "该动作列在膝关节训练资料中，部分支持与膝部相关；未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in a knee conditioning resource, partly supporting a knee association. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は膝の運動資料に掲載されており、膝との関連を部分的に支持します。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
        }
      }
    ]
  },
  "lowerBack": {
    "abdominalBrace": [
      {
        "support": "partial",
        "source": "aaos-prog-spine",
        "locator": "10. Abdominal Bracing",
        "quote": "Tighten your abdominal muscles so that your stomach pulls away from your waistband (toward the floor).",
        "note": {
          "zh": "该动作列在脊柱训练方案中，部分支持与腰背部相关；资料面向评估后使用的训练方案，不能证明所有腰痛都适合，也不等于本项目的入门动作和剂量。",
          "en": "The movement appears in a spine conditioning program, partly supporting a lower-back association. The program is intended for use after assessment; it does not establish suitability for all back pain or equivalence to this project’s starting version and dose.",
          "ja": "この動作は脊柱の運動プログラムに掲載されており、腰背部との関連を部分的に支持します。評価後に使う資料で、すべての腰痛への適応や本プロジェクトの入門動作・量との一致を示すものではありません。"
        }
      }
    ],
    "modifiedSidePlank": [
      {
        "support": "partial",
        "source": "aaos-prog-spine",
        "locator": "8. Modified Side Plank",
        "quote": "Tighten your abdominal muscles and raise your hip off of the floor.",
        "note": {
          "zh": "该动作列在脊柱训练方案中，部分支持与腰背部相关；资料面向评估后使用的训练方案，不能证明所有腰痛都适合，也不等于本项目的入门动作和剂量。",
          "en": "The movement appears in a spine conditioning program, partly supporting a lower-back association. The program is intended for use after assessment; it does not establish suitability for all back pain or equivalence to this project’s starting version and dose.",
          "ja": "この動作は脊柱の運動プログラムに掲載されており、腰背部との関連を部分的に支持します。評価後に使う資料で、すべての腰痛への適応や本プロジェクトの入門動作・量との一致を示すものではありません。"
        }
      }
    ]
  },
  "kneeBack": {
    "hamstringCurl": [
      {
        "support": "partial",
        "source": "aaos-prog-knee",
        "locator": "5. Hamstring Curls",
        "quote": "Bend your affected knee and raise your heel toward the ceiling as far as possible without pain.",
        "note": {
          "zh": "该动作列在膝关节训练资料中，部分支持与膝部相关；未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in a knee conditioning resource, partly supporting a knee association. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は膝の運動資料に掲載されており、膝との関連を部分的に支持します。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
        }
      }
    ],
    "stationaryCycling": [
      {
        "support": "partial",
        "source": "aaos-prog-knee",
        "locator": "Getting started – Warmup",
        "quote": "warm up with 5 to 10 minutes of low impact activity, like walking or riding a stationary bicycle",
        "note": {
          "zh": "该动作列在膝关节训练资料中，部分支持与膝部相关；未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in a knee conditioning resource, partly supporting a knee association. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は膝の運動資料に掲載されており、膝との関連を部分的に支持します。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
        }
      }
    ]
  }
};
