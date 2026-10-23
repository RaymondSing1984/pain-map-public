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
        "source": "cc-neck-anatomy",
        "locator": "Anterior neck muscles",
        "quote": "Anterior neck muscles are arranged in four distinct regions, including superficial, suprahyoid, infrahyoid and scalene muscles.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 Cleveland Clinic 把斜角肌列为颈前肌群之一。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. Cleveland Clinic lists the scalenes among the anterior neck muscles.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 Cleveland Clinic は斜角筋を前頸部の筋に含めています。"
        }
      },
      {
        "support": "partial",
        "source": "cc-neck-anatomy",
        "locator": "Scalene muscles",
        "quote": "Your scalene muscles move your first two ribs up and down so you can inhale air when you breathe.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 来源说明斜角肌带动第 1、2 肋，与本项目“连到第一、二肋骨”的描述一致；未逐字写出起止点。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. The source says the scalenes move the first two ribs, consistent with this project’s description of attachment to the first and second ribs; it does not list the attachments word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 出典は斜角筋が第1・2肋骨を動かすとしており、本プロジェクトの「第1・2肋骨につながる」という説明と一致しますが、付着部を逐語的には示していません。"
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
        "locator": "Table 11.8 – Pectoralis minor (insertion)",
        "quote": "Coracoid process of scapula",
        "note": {
          "zh": "胸小肌止于肩前方的喙突，部分支持它与肩前部位的关联；未验证本项目的体表分区，不能据此判断疼痛来源。",
          "en": "Pectoralis minor inserts on the coracoid process at the front of the shoulder, partly supporting its link to this area. This does not validate the project’s surface boundaries or identify the source of pain.",
          "ja": "小胸筋は肩の前の烏口突起に付着し、この部位との関連を部分的に支持します。本プロジェクトの体表区分は検証しておらず、痛みの原因は判断できません。"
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
        "source": "kenhub-deltoid",
        "locator": "Introduction",
        "quote": "It passes inferiorly surrounding the glenohumeral joint on all sides and inserts onto the humerus.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 Kenhub 说明三角肌向下包绕肩关节、止于肱骨（上臂骨），部分支持它与上臂上部的关联；本项目的上臂分区未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. Kenhub says the deltoid passes down around the shoulder joint and inserts on the humerus (upper-arm bone), partly supporting a link with the upper part of the arm; this project’s upper-arm area is not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 Kenhub は三角筋が肩関節を包んで下方へ走り上腕骨に停止すると説明しており、上腕上部との関連を部分的に支持します。本プロジェクトの上腕の区分は逐語的ではありません。"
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
        "locator": "Figure 11.16 caption",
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
        "quote": "There are three flat skeletal muscles in the antero-lateral wall of the abdomen.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 说明腹外斜肌、腹内斜肌等三层扁肌位于腹壁前外侧（下一句起逐一介绍）。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax places the three flat muscles, including the external and internal obliques described in the following sentences, in the anterolateral abdominal wall.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は外腹斜筋・内腹斜筋を含む3層の扁平な筋が腹壁の前外側にあると説明しています（次の文から順に紹介）。"
        }
      },
      {
        "support": "partial",
        "source": "ostax-trunk",
        "locator": "Figure 11.16 caption",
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
        "source": "kenhub-latissimus",
        "locator": "Relations",
        "quote": "The latissimus dorsi muscle is found superficially in the lower two-thirds of the trunk",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 Kenhub 说明背阔肌位于躯干下三分之二的浅层；它覆盖的主要是背侧，与“侧腹部”只部分重叠。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. Kenhub places the latissimus dorsi superficially over the lower two-thirds of the trunk; it mainly covers the back and only partly overlaps the flank.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 Kenhub は広背筋が体幹の下3分の2の浅層にあると説明しています。主に背中側を覆い、「わき腹」とは一部しか重なりません。"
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
        "source": "doha-2015",
        "locator": "Defined clinical entities for groin pain",
        "quote": "Iliopsoas-related groin pain Iliopsoas tenderness",
        "note": {
          "zh": "Doha 共识把“髂腰肌相关腹股沟痛”列为运动员腹股沟痛的一类，部分支持髂腰肌与腹股沟部位的关联；共识针对运动员，也不能据此判断某个人的疼痛来源。",
          "en": "The Doha agreement lists iliopsoas-related groin pain as one category of groin pain in athletes, partly supporting a link between the iliopsoas and the groin. It concerns athletes and cannot identify the source of an individual’s pain.",
          "ja": "Doha 合意は「腸腰筋関連の鼠径部痛」をアスリートの鼠径部痛の一つに挙げており、腸腰筋と鼠径部の関連を部分的に支持します。対象はアスリートで、個人の痛みの原因は判断できません。"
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
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 把内收肌群放在大腿内侧间隔；本项目把它列在“大腿前侧”区域，只部分对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax places the adductors in the medial compartment of the thigh; listing them under the front of the thigh is only a partial match.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は内転筋群を大腿の内側区画に位置づけています。本プロジェクトの「太ももの前」への分類は一部の対応にとどまります。"
        }
      }
    ]
  },
  "thighOuter": {
    "tensorFasciaeLatae": [
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Gluteal Region Muscles That Move the Femur",
        "quote": "The tensor fascia latae is a thick, squarish muscle in the superior aspect of the lateral thigh.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 说明阔筋膜张肌位于大腿外侧上部。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax places the tensor fasciae latae in the upper lateral thigh.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は大腿筋膜張筋が大腿外側の上部にあると説明しています。"
        }
      },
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
        "quote": "the vastus lateralis is on the lateral aspect of the thigh",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 说明股四头肌中的股外侧肌位于大腿外侧。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax says the vastus lateralis, one of the quadriceps, lies on the lateral thigh.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は大腿四頭筋のうち外側広筋が大腿の外側にあると説明しています。"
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
        "source": "ostax-lower-limb",
        "locator": "Gluteal Region Muscles That Move the Femur",
        "quote": "It also helps stabilize the lateral aspect of the knee by pulling on the iliotibial tract (band), making it taut.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 说明阔筋膜张肌通过髂胫束稳定膝关节外侧；来源写的是膝外侧，本项目把它列在“膝盖前方”区域，只部分对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax says the tensor fasciae latae stabilises the lateral knee through the iliotibial band; the source refers to the outer side of the knee, so listing it under the front of the knee is only a partial match.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は大腿筋膜張筋が腸脛靱帯を介して膝の外側を安定させると説明しています。出典は膝の外側を指しており、本プロジェクトの「膝の前」への分類は一部の対応にとどまります。"
        }
      },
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
        "locator": "Muscles That Move the Feet and Toes",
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
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "Thick bands of connective tissue called the superior extensor retinaculum (transverse ligament of the ankle) and the inferior extensor retinaculum, hold the tendons of these muscles in place during dorsiflexion.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 说明小腿前群（含胫骨前肌）的肌腱在踝前由伸肌支持带固定，部分支持它与踝前、足背的关联。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax says the tendons of the anterior leg muscles, including tibialis anterior, are held at the front of the ankle by the extensor retinacula, partly supporting a link with the front of the ankle and top of the foot.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は前脛骨筋を含む下腿前面の筋の腱が足首の前で伸筋支帯に固定されると説明しており、足首の前・足の甲との関連を部分的に支持します。"
        }
      },
      {
        "support": "partial",
        "source": "ostax-lower-limb",
        "locator": "Muscles That Move the Feet and Toes",
        "quote": "all contribute to raising the front of the foot when they contract",
        "note": {
          "zh": "胫骨前肌等小腿前侧肌肉负责抬起前脚掌，部分支持它与足背部位的关联；未验证本项目的体表分区，不能据此判断疼痛来源。",
          "en": "Tibialis anterior and the other front-of-leg muscles raise the front of the foot, partly supporting a link to this area. This does not validate the project’s surface boundaries or identify the source of pain.",
          "ja": "前脛骨筋など下腿前側の筋は足の前部を持ち上げ、この部位との関連を部分的に支持します。本プロジェクトの体表区分は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ],
    "fibularis": [
      {
        "support": "partial",
        "source": "kenhub-fibularis",
        "locator": "Origin and insertion",
        "quote": "The tendon of the muscle descends down the leg, and runs posterior to the lateral malleolus along with the tendon of the peroneus (fibularis) brevis.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 Kenhub 说明腓骨长肌腱与腓骨短肌腱一起经外踝后方下行，部分支持它们与脚踝外侧的关联。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. Kenhub says the fibularis longus tendon runs behind the outer ankle bone together with the fibularis brevis tendon, partly supporting a link with the outer ankle.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 Kenhub は長腓骨筋腱が短腓骨筋腱とともに外くるぶしの後ろを通ると説明しており、足首の外側との関連を部分的に支持します。"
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
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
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
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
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
        "source": "kenhub-triceps",
        "locator": "Origin and insertion",
        "quote": "The long head arises from the infraglenoid tubercle of scapula",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 Kenhub 说明肱三头肌长头起自肩胛骨关节盂下缘（盂下结节），部分支持它与肩后部的关联；本项目的肩后分区未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. Kenhub says the long head of triceps arises from the infraglenoid tubercle just below the shoulder socket, partly supporting a link with the back of the shoulder; this project’s area is not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 Kenhub は上腕三頭筋の長頭が肩甲骨関節窩の下縁（関節下結節）から起こると説明しており、肩の後ろとの関連を部分的に支持します。本プロジェクトの区分は逐語的ではありません。"
        }
      }
    ],
    "latissimusDorsi": [
      {
        "support": "partial",
        "source": "kenhub-latissimus",
        "locator": "Origin and insertion",
        "quote": "All the fibers converge towards the proximal humerus.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 Kenhub 说明背阔肌纤维向上汇聚到肱骨上端，部分支持它与肩后下方的关联；本项目的肩后分区未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. Kenhub says the latissimus dorsi fibres converge on the upper humerus, partly supporting a link with the lower back of the shoulder; this project’s area is not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 Kenhub は広背筋の線維が上腕骨上部へ集まると説明しており、肩の後ろ下方との関連を部分的に支持します。本プロジェクトの区分は逐語的ではありません。"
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
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。"
        }
      }
    ],
    "rotatorCuff": [
      {
        "support": "partial",
        "source": "ostax-upper-limb",
        "locator": "Muscles That Move the Humerus",
        "quote": "The tendons of the deep subscapularis, supraspinatus, infraspinatus, and teres minor connect the scapula to the humerus",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 说明肩袖四块肌肉的肌腱把肩胛骨连到肱骨，部分支持它与肩胛区的关联。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax says the tendons of the four rotator cuff muscles connect the scapula to the humerus, partly supporting a link with the shoulder-blade area.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は回旋筋腱板の4つの筋の腱が肩甲骨と上腕骨をつなぐと説明しており、肩甲骨の部位との関連を部分的に支持します。"
        }
      }
    ],
    "latissimusDorsi": [
      {
        "support": "partial",
        "source": "kenhub-latissimus",
        "locator": "Introduction",
        "quote": "This muscle is able to pull the inferior angle of the scapula in various directions",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 Kenhub 说明背阔肌能牵动肩胛骨下角，部分支持它与肩胛区下部的关联；本项目的分区未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. Kenhub says the latissimus dorsi can pull the lower tip of the shoulder blade, partly supporting a link with the lower shoulder-blade area; this project’s area is not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 Kenhub は広背筋が肩甲骨下角を動かすと説明しており、肩甲骨の下部との関連を部分的に支持します。本プロジェクトの区分は逐語的ではありません。"
        }
      }
    ]
  },
  "upperArmBack": {
    "tricepsBrachii": [
      {
        "support": "partial",
        "source": "kenhub-triceps",
        "locator": "Introduction",
        "quote": "It represents the only constituent of the posterior muscle group of the arm, spanning almost the entire length of the humerus.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 Kenhub 说明肱三头肌是上臂后群唯一的肌肉，几乎贯穿整个肱骨。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. Kenhub says the triceps is the only muscle of the posterior group of the arm and spans almost the whole humerus.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 Kenhub は上腕三頭筋が上腕後面の筋群の唯一の筋で、上腕骨のほぼ全長にわたると説明しています。"
        }
      }
    ],
    "deltoid": [
      {
        "support": "partial",
        "source": "kenhub-deltoid",
        "locator": "Introduction",
        "quote": "It passes inferiorly surrounding the glenohumeral joint on all sides and inserts onto the humerus.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 Kenhub 说明三角肌向下包绕肩关节、止于肱骨（上臂骨），部分支持它与上臂上部的关联；本项目的上臂分区未逐字对应。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. Kenhub says the deltoid passes down around the shoulder joint and inserts on the humerus (upper-arm bone), partly supporting a link with the upper part of the arm; this project’s upper-arm area is not word for word.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 Kenhub は三角筋が肩関節を包んで下方へ走り上腕骨に停止すると説明しており、上腕上部との関連を部分的に支持します。本プロジェクトの上腕の区分は逐語的ではありません。"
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
        "source": "kenhub-gastrocnemius",
        "locator": "Anatomical relations",
        "quote": "Proximally, the lateral and medial heads of gastrocnemius form the inferior boundaries of the popliteal fossa.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 Kenhub 说明腓肠肌内外侧头的上端构成腘窝的下界，部分支持它与膝后（腘窝）的关联。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. Kenhub says the upper parts of the two gastrocnemius heads form the lower borders of the popliteal fossa, partly supporting a link with the back of the knee.",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 Kenhub は腓腹筋の内側頭・外側頭の上端が膝窩の下縁をつくると説明しており、膝の裏との関連を部分的に支持します。"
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
        "quote": "The superficial muscles in the posterior compartment of the leg all insert onto the calcaneal tendon (Achilles tendon), a strong tendon that inserts into the calcaneal bone of the ankle.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 说明小腿后群浅层肌肉都止于跟腱、经跟腱止于跟骨；随后点名其中的腓肠肌和比目鱼肌（见下一条）。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax says the superficial posterior leg muscles all insert onto the calcaneal (Achilles) tendon, which inserts into the heel bone; the following sentences name the gastrocnemius and soleus among them (next citation).",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は下腿後面の浅層の筋がすべてアキレス腱に付き、アキレス腱が踵骨に付くと説明し、続く文で腓腹筋とヒラメ筋を挙げています（次の出典）。"
        }
      },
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
        "quote": "The superficial muscles in the posterior compartment of the leg all insert onto the calcaneal tendon (Achilles tendon), a strong tendon that inserts into the calcaneal bone of the ankle.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 说明小腿后群浅层肌肉都止于跟腱、经跟腱止于跟骨；随后点名其中的腓肠肌和比目鱼肌（见下一条）。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax says the superficial posterior leg muscles all insert onto the calcaneal (Achilles) tendon, which inserts into the heel bone; the following sentences name the gastrocnemius and soleus among them (next citation).",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は下腿後面の浅層の筋がすべてアキレス腱に付き、アキレス腱が踵骨に付くと説明し、続く文で腓腹筋とヒラメ筋を挙げています（次の出典）。"
        }
      },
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
        "quote": "The superficial muscles in the posterior compartment of the leg all insert onto the calcaneal tendon (Achilles tendon), a strong tendon that inserts into the calcaneal bone of the ankle.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 说明小腿后群浅层肌肉经跟腱止于跟骨，部分支持与脚跟的关联；不能说明足底痛与这些肌肉有关。随后点名其中的腓肠肌和比目鱼肌（见下一条）。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax says the superficial posterior leg muscles insert via the Achilles tendon into the heel bone, partly supporting a heel association; this does not show that pain in the sole comes from these muscles. The following sentences name the gastrocnemius and soleus (next citation).",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は下腿後面の浅層の筋がアキレス腱を介して踵骨に付くと説明しており、かかととの関連を部分的に支持します。足底の痛みがこれらの筋によることは示しません。続く文で腓腹筋とヒラメ筋を挙げています（次の出典）。"
        }
      },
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
        "quote": "The superficial muscles in the posterior compartment of the leg all insert onto the calcaneal tendon (Achilles tendon), a strong tendon that inserts into the calcaneal bone of the ankle.",
        "note": {
          "zh": "来源只说明肌肉的位置、起止点或功能，部分支持与这一大致部位的解剖关联；未验证本项目的体表分区、局部痛分类或候选排序，不能据此判断疼痛来源。 OpenStax 说明小腿后群浅层肌肉经跟腱止于跟骨，部分支持与脚跟的关联；不能说明足底痛与这些肌肉有关。随后点名其中的腓肠肌和比目鱼肌（见下一条）。",
          "en": "The source describes position, attachments or function, partly supporting an anatomical association with this broad area. It does not validate this project’s surface boundaries, local-pain classification or candidate order, and cannot identify the source of pain. OpenStax says the superficial posterior leg muscles insert via the Achilles tendon into the heel bone, partly supporting a heel association; this does not show that pain in the sole comes from these muscles. The following sentences name the gastrocnemius and soleus (next citation).",
          "ja": "出典は筋の位置・付着・機能のみを示し、この大まかな部位との解剖学的な関連を部分的に支持します。本プロジェクトの体表区分・局所痛の分類・候補の順序は検証しておらず、痛みの原因は判断できません。 OpenStax は下腿後面の浅層の筋がアキレス腱を介して踵骨に付くと説明しており、かかととの関連を部分的に支持します。足底の痛みがこれらの筋によることは示しません。続く文で腓腹筋とヒラメ筋を挙げています（次の出典）。"
        }
      },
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
          "zh": "该动作列在 CUH 早期膝关节练习中，部分支持与膝部相关；资料面向扭伤、韧带拉伤或半月板刺激等近期膝部损伤后的早期康复。未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in CUH’s early knee exercises, partly supporting a knee association. The resource is for early rehabilitation after a recent knee injury such as a twist, ligament sprain or meniscus irritation. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は CUH の初期の膝の運動に掲載されており、膝との関連を部分的に支持します。資料はひねり・靱帯の捻挫・半月板の刺激など最近の膝のけがの後の初期リハビリを対象としています。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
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
          "zh": "该动作列在 AAOS 膝关节训练方案中，部分支持与膝部相关；方案面向受伤或手术后的康复，并建议在医生指导下进行。未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in the AAOS knee conditioning program, partly supporting a knee association. The program is for recovery after injury or surgery and is meant to be done under a doctor’s supervision. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は AAOS の膝の運動プログラムに掲載されており、膝との関連を部分的に支持します。プログラムはけがや手術後の回復を対象とし、医師の指導下で行うよう求めています。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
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
          "zh": "该动作列在 CUH 早期膝关节练习中，部分支持与膝部相关；资料面向扭伤、韧带拉伤或半月板刺激等近期膝部损伤后的早期康复。未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in CUH’s early knee exercises, partly supporting a knee association. The resource is for early rehabilitation after a recent knee injury such as a twist, ligament sprain or meniscus irritation. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は CUH の初期の膝の運動に掲載されており、膝との関連を部分的に支持します。資料はひねり・靱帯の捻挫・半月板の刺激など最近の膝のけがの後の初期リハビリを対象としています。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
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
          "zh": "该动作列在 AAOS 膝关节训练方案中，部分支持与膝部相关；方案面向受伤或手术后的康复，并建议在医生指导下进行。未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in the AAOS knee conditioning program, partly supporting a knee association. The program is for recovery after injury or surgery and is meant to be done under a doctor’s supervision. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は AAOS の膝の運動プログラムに掲載されており、膝との関連を部分的に支持します。プログラムはけがや手術後の回復を対象とし、医師の指導下で行うよう求めています。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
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
          "zh": "AAOS 膝关节训练方案只把固定自行车列为正式练习前 5–10 分钟的热身，不是方案中的训练动作；方案面向受伤或手术后的康复。这不能证明骑车适合膝痛或有治疗作用，也不按疼痛位置区分膝前或膝后。",
          "en": "The AAOS knee conditioning program lists a stationary bicycle only as a 5–10 minute warm-up before the exercises, not as one of the program’s exercises; the program is for recovery after injury or surgery. This does not show that cycling suits knee pain or treats it, and does not distinguish front from back of the knee.",
          "ja": "AAOS の膝の運動プログラムは固定式自転車を運動前の5〜10分のウォームアップとして挙げているだけで、プログラムの運動には含めていません。プログラムはけがや手術後の回復が対象です。自転車が膝の痛みに適することや治療効果を示すものではなく、膝の前と後ろも区別しません。"
        }
      }
    ],
    "wallSitPatellar": [
      {
        "support": "partial",
        "source": "leeds-patellar-tendinopathy",
        "locator": "What are the symptoms?",
        "quote": "the tendon (just below the knee-cap) may feel sore to touch",
        "note": {
          "zh": "资料针对已诊断的髌腱病；髌腱在膝盖骨正下方，属于膝前部位。不能根据疼痛位置判断是否是髌腱病，练习的动作、剂量和注意事项见练习本身的出处。",
          "en": "The resource is about diagnosed patellar tendinopathy; the patellar tendon is just below the kneecap, at the front of the knee. Pain location alone cannot tell whether it is patellar tendinopathy; see the exercise citations for movement, dose and precautions.",
          "ja": "資料は診断された膝蓋腱症についてのものです。膝蓋腱はひざの皿のすぐ下、ひざの前側にあります。痛む場所だけでは膝蓋腱症かどうか判断できません。動作・量・注意点は運動自体の出典を参照してください。"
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
          "zh": "该动作列在 AAOS 脊柱训练方案中，部分支持与腰背部相关；方案面向受伤或手术后的康复，并建议在医生监督下进行。不能证明所有腰痛都适合，也不等于本项目的入门动作和剂量。",
          "en": "The movement appears in the AAOS spine conditioning program, partly supporting a lower-back association. The program is for recovery after injury or surgery and is meant to be done under a doctor’s supervision; it does not establish suitability for all back pain or equivalence to this project’s starting version and dose.",
          "ja": "この動作は AAOS の脊柱の運動プログラムに掲載されており、腰背部との関連を部分的に支持します。プログラムはけがや手術後の回復を対象とし、医師の監督下で行うよう求めています。すべての腰痛への適応や本プロジェクトの入門動作・量との一致を示すものではありません。"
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
          "zh": "该动作列在 AAOS 脊柱训练方案中，部分支持与腰背部相关；方案面向受伤或手术后的康复，并建议在医生监督下进行。不能证明所有腰痛都适合，也不等于本项目的入门动作和剂量。",
          "en": "The movement appears in the AAOS spine conditioning program, partly supporting a lower-back association. The program is for recovery after injury or surgery and is meant to be done under a doctor’s supervision; it does not establish suitability for all back pain or equivalence to this project’s starting version and dose.",
          "ja": "この動作は AAOS の脊柱の運動プログラムに掲載されており、腰背部との関連を部分的に支持します。プログラムはけがや手術後の回復を対象とし、医師の監督下で行うよう求めています。すべての腰痛への適応や本プロジェクトの入門動作・量との一致を示すものではありません。"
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
          "zh": "该动作列在 AAOS 膝关节训练方案中，部分支持与膝部相关；方案面向受伤或手术后的康复，并建议在医生指导下进行。未根据单纯疼痛位置区分膝前或膝后病因，也不证明适合每位用户。具体动作差异、剂量和注意事项见练习本身的出处。",
          "en": "The movement appears in the AAOS knee conditioning program, partly supporting a knee association. The program is for recovery after injury or surgery and is meant to be done under a doctor’s supervision. It does not distinguish front- or back-of-knee causes from pain location alone or establish suitability for every user. See the exercise citations for movement differences, dose and precautions.",
          "ja": "この動作は AAOS の膝の運動プログラムに掲載されており、膝との関連を部分的に支持します。プログラムはけがや手術後の回復を対象とし、医師の指導下で行うよう求めています。痛む位置だけで膝前面・後面の原因を区別したり、すべての人への適応を示したりするものではありません。動作の違い・量・注意点は練習自体の出典を参照してください。"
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
          "zh": "AAOS 膝关节训练方案只把固定自行车列为正式练习前 5–10 分钟的热身，不是方案中的训练动作；方案面向受伤或手术后的康复。这不能证明骑车适合膝痛或有治疗作用，也不按疼痛位置区分膝前或膝后。",
          "en": "The AAOS knee conditioning program lists a stationary bicycle only as a 5–10 minute warm-up before the exercises, not as one of the program’s exercises; the program is for recovery after injury or surgery. This does not show that cycling suits knee pain or treats it, and does not distinguish front from back of the knee.",
          "ja": "AAOS の膝の運動プログラムは固定式自転車を運動前の5〜10分のウォームアップとして挙げているだけで、プログラムの運動には含めていません。プログラムはけがや手術後の回復が対象です。自転車が膝の痛みに適することや治療効果を示すものではなく、膝の前と後ろも区別しません。"
        }
      }
    ]
  }
};
