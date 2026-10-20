// 按身体部位分组的“公认处理原则”。内容提炼自下列临床指南/共识，供用户了解主流建议。
// sources 记录指南名称、年份与原文链接；更新指南时请同步修改。
import type { GuidanceGroup } from './types';

export const GUIDANCE: GuidanceGroup[] = [
  {
    id: 'headNeck',
    title: { zh: '头颈部疼痛：公认处理原则', en: 'Head and neck pain: accepted approach', ja: '頭・首の痛み：一般的に推奨される対処' },
    advice: {
      zh: [
        '大多数颈痛和紧张型头痛并不严重，通常在数天到数周内好转。',
        '在不明显加重疼痛的范围内保持颈部活动；颈部和肩部的运动训练是指南推荐的核心方法；热敷可能短期缓解不适。',
        '规律作息、减少久坐低头、学会放松和管理压力，对紧张型头痛同样重要。',
        '止痛药请按说明书或药师建议短期使用；每月服用单一成分止痛药（如布洛芬、对乙酰氨基酚）15 天以上，或复方止痛药、含可待因的药、曲坦类偏头痛药 10 天以上，持续超过 3 个月，反而可能导致头痛加重（药物过度使用性头痛）。',
        '自我处理 4–6 周无改善，或头痛的模式、性质发生改变，应就医。',
      ],
      en: [
        'Most neck pain and tension-type headaches are not serious and usually improve within days to weeks.',
        'Keep your neck moving within a range that does not clearly worsen the pain. Neck and shoulder exercise is the core treatment recommended by guidelines; heat may ease discomfort in the short term.',
        'Regular sleep, fewer hours looking down, and learning to relax and manage stress also matter for tension-type headache.',
        'Use painkillers short-term as directed on the leaflet or by a pharmacist. Taking simple painkillers (such as ibuprofen or paracetamol) on 15 or more days a month, or combination painkillers, codeine-containing products or triptans on 10 or more days a month, for over 3 months, can itself make headaches worse (medication-overuse headache).',
        'See a doctor if there is no improvement after 4–6 weeks of self-care, or if your headache pattern or character changes.',
      ],
      ja: [
        '首の痛みや緊張型頭痛のほとんどは深刻なものではなく、通常は数日〜数週間で良くなります。',
        '痛みがはっきり悪化しない範囲で首を動かし続けましょう。首と肩の運動はガイドラインが推奨する中心的な方法です。温めると一時的に楽になることがあります。',
        '規則正しい睡眠、下を向く時間を減らすこと、リラックスやストレス管理も緊張型頭痛には大切です。',
        '痛み止めは添付文書や薬剤師の指示に従って短期間使います。単一成分の痛み止め（イブプロフェン、アセトアミノフェンなど）を月15日以上、または配合剤・コデイン入りの薬・トリプタン系の片頭痛薬を月10日以上、3か月を超えて使うと、かえって頭痛が悪化することがあります（薬剤の使用過多による頭痛＝薬物乱用頭痛）。',
        'セルフケアを4〜6週間続けても改善しない、または頭痛の起こり方や性質が変わった場合は受診してください。',
      ],
    },
    sources: [
      'JOSPT Clinical Practice Guideline: Neck Pain (Blanpied et al., 2017) https://www.jospt.org/doi/10.2519/jospt.2017.0302',
      'NICE CKS: Neck pain – non-specific https://cks.nice.org.uk/topics/neck-pain-non-specific/',
      'NICE CG150: Headaches in over 12s (NICE catalogue lists a 2025 update — full text to be re-checked) https://www.nice.org.uk/guidance/cg150',
      'EFNS guideline on the treatment of tension-type headache (Bendtsen et al., 2010) https://pubmed.ncbi.nlm.nih.gov/20482606/',
    ],
  },
  {
    id: 'shoulderArm',
    title: { zh: '肩臂疼痛：公认处理原则', en: 'Shoulder and arm pain: accepted approach', ja: '肩・腕の痛み：一般的に推奨される対処' },
    advice: {
      zh: [
        '最常见的肩痛（肩袖相关肩痛）以循序渐进的运动训练为首选，一般需要 6–12 周见效。',
        '避免把手臂长期完全固定；暂时减少或调整过头动作，在可承受的范围内保持活动。',
        '训练时出现轻度疼痛（不超过 3/10）通常可以接受，只要第二天没有加重。',
        '若肩膀在各个方向都越来越僵硬，或 6 周仍无改善，应就医或找康复治疗师评估。',
      ],
      en: [
        'For the most common shoulder pain (rotator-cuff-related), gradual exercise is the first-line treatment and usually takes 6–12 weeks to work.',
        'Avoid keeping the arm completely still for long; reduce or modify overhead tasks for a while and keep moving within tolerable limits.',
        'Mild pain during exercise (up to 3/10) is usually acceptable as long as it is not worse the next day.',
        'If the shoulder is getting stiffer in every direction, or there is no improvement after 6 weeks, see a doctor or physiotherapist.',
      ],
      ja: [
        '最も多い肩の痛み（回旋筋腱板に関連する肩の痛み）には段階的な運動が第一選択で、効果が出るまで通常6〜12週かかります。',
        '腕を長期間まったく動かさないのは避け、頭上の動作はしばらく減らす・工夫するなどして、耐えられる範囲で動かし続けます。',
        '運動中の軽い痛み（10段階で3以下）は、翌日に悪化しなければ通常は問題ありません。',
        '肩があらゆる方向にだんだん固くなる、または6週間たっても改善しない場合は、医師や理学療法士に相談してください。',
      ],
    },
    sources: [
      'NICE CKS: Shoulder pain https://cks.nice.org.uk/topics/shoulder-pain/',
      'BESS/BOA Patient Care Pathway: Subacromial shoulder pain (Kulkarni R et al., Shoulder & Elbow 2015) https://journals.sagepub.com/doi/10.1177/1758573215576456',
      'Lewis J. Rotator cuff related shoulder pain: assessment, management and uncertainties. Man Ther 2016 https://pubmed.ncbi.nlm.nih.gov/27083390/',
    ],
  },
  {
    id: 'elbowHand',
    title: { zh: '肘、腕、手疼痛：公认处理原则', en: 'Elbow, wrist and hand pain: accepted approach', ja: 'ひじ・手首・手の痛み：一般的に推奨される対処' },
    advice: {
      zh: [
        '网球肘、高尔夫球肘多数会自行好转，核心是调整用力方式 + 循序渐进的前臂力量训练，前臂加压护带可短期缓解。',
        '网球肘（肘外侧痛）：一项针对持续超过 6 周的网球肘的随机试验显示，激素注射短期可能止痛，但长期恢复更差、复发更多，应谨慎考虑；这一结论不能直接套用到高尔夫球肘、腕管综合征等其他问题。',
        '重复性工作中每隔一段时间做短暂休息和拉伸。',
        '拇指、食指、中指麻木且夜间加重，多为腕管综合征：夜间佩戴手腕中立位支具有帮助；持续麻木、手无力或拇指根部肌肉萎缩应就医。',
      ],
      en: [
        'Tennis and golfer\'s elbow usually get better on their own. The core treatment is changing how you load the arm plus gradual forearm strengthening; a forearm strap can help in the short term.',
        'Tennis elbow (outer elbow pain): in a randomised trial of tennis elbow lasting more than 6 weeks, steroid injections eased pain briefly but led to worse long-term recovery and more recurrence, so consider them carefully. This finding should not be assumed to apply to golfer’s elbow, carpal tunnel syndrome or other problems.',
        'Take short breaks and stretch regularly during repetitive work.',
        'Numbness in the thumb, index and middle fingers that is worse at night is usually carpal tunnel syndrome: a wrist splint at night helps. Constant numbness, hand weakness or wasting of the muscle at the base of the thumb needs a doctor.',
      ],
      ja: [
        'テニス肘やゴルフ肘の多くは自然に良くなります。中心となるのは腕の使い方の工夫と段階的な前腕の筋トレで、前腕バンドは短期的に役立ちます。',
        'テニス肘（ひじの外側の痛み）：6週間以上続くテニス肘を対象としたランダム化試験では、ステロイド注射は一時的に痛みを和らげましたが、長期的な回復が悪く再発が多くなりました。慎重に検討してください。この結果をゴルフ肘や手根管症候群など他の問題にそのまま当てはめることはできません。',
        '繰り返しの作業中は、こまめに短い休憩とストレッチを入れます。',
        '親指・人差し指・中指のしびれが夜に悪化するのは手根管症候群が多く、夜間の手首装具が役立ちます。しびれが続く、手に力が入らない、親指の付け根の筋肉がやせてきた場合は受診してください。',
      ],
    },
    sources: [
      'JOSPT Clinical Practice Guideline: Lateral Elbow Pain (Lucado et al., 2022) https://www.jospt.org/doi/10.2519/jospt.2022.0302',
      'NICE CKS: Tennis elbow https://cks.nice.org.uk/topics/tennis-elbow/',
      'Coombes BK et al. JAMA 2013 (corticosteroid injection for lateral epicondylalgia) https://doi.org/10.1001/jama.2013.129',
      'AAOS Clinical Practice Guideline: Management of Carpal Tunnel Syndrome (2024, replaces 2016) https://www.aaos.org/aaos-home/newsroom/press-releases/carpal-tunnel-syndrome-aaos-updates-clinical-practice-guideline/',
    ],
  },
  {
    id: 'chestAbdomen',
    title: { zh: '胸腹部疼痛：先排除内脏问题', en: 'Chest and abdominal pain: rule out organ problems first', ja: '胸・お腹の痛み：まず内臓の病気を除外' },
    advice: {
      zh: [
        '胸痛和腹痛常由心脏、肺或消化系统等内脏引起。第一次出现、原因不明的疼痛，应先就医。',
        '只有当疼痛明确由运动、咳嗽或外伤引起，按压或活动时能重现，并且没有任何危险信号时，才考虑肌肉原因。',
        '肌肉拉伤：暂停诱发疼痛的活动 1–2 周，保持轻度活动，可热敷，然后逐步恢复训练。',
        '疼痛持续超过 1–2 周不见好转或逐渐加重，应就医。',
      ],
      en: [
        'Chest and abdominal pain are often caused by organs such as the heart, lungs or digestive system. A first episode of unexplained pain should be checked by a doctor.',
        'Only consider a muscle cause if the pain clearly started after exercise, coughing or an injury, is reproduced by pressing or moving, and there are no warning signs.',
        'For a muscle strain: pause the activities that provoke it for 1–2 weeks, keep gently active, use heat if helpful, then return to training gradually.',
        'If pain is not improving after 1–2 weeks or is getting worse, see a doctor.',
      ],
      ja: [
        '胸やお腹の痛みは、心臓、肺、消化器などの内臓が原因のことがよくあります。初めての原因不明の痛みは、まず受診してください。',
        '運動、せき、けががきっかけであることが明らかで、押したり動かしたりで痛みが再現でき、危険なサインが一つもない場合にのみ筋肉の原因を考えます。',
        '筋肉を傷めた場合：痛みを誘発する活動を1〜2週間休み、軽い活動は続け、必要なら温め、その後少しずつトレーニングに戻ります。',
        '1〜2週間たっても良くならない、または悪化している場合は受診してください。',
      ],
    },
    sources: [
      '2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029',
      'NICE CKS: Chest pain https://cks.nice.org.uk/topics/chest-pain/',
    ],
  },
  {
    id: 'back',
    title: { zh: '腰背痛：公认处理原则', en: 'Back pain: accepted approach', ja: '腰・背中の痛み：一般的に推奨される対処' },
    advice: {
      zh: [
        '大多数腰背痛属于非特异性疼痛，并不严重，多数急性发作在数周内明显好转。',
        '运动应按能力、偏好和症状反应选择，腹部轻度收紧、鸟狗式或屈膝侧桥是不同难度的选项，不必全部做；反复后伸并不适合所有腰痛。无危险信号时通常不需要常规拍片或 MRI；是否检查由医生判断。',
        '尽量保持日常活动和工作，避免卧床；疼痛不等于损伤。',
        '热敷可在短期内缓解；规律运动（散步、拉伸、力量训练、瑜伽、普拉提等，选自己能坚持的）是长期改善的关键。',
        '如考虑用药，请先咨询药师或医生（口服抗炎药的禁忌见页面下方“用药安全”）。英国 NICE 不推荐单用对乙酰氨基酚治疗腰痛（效果很小）；不能使用抗炎药时，应由医生决定替代方案。',
        '压力、焦虑、害怕活动会让疼痛持续更久，适度放松和逐步恢复活动很重要。',
        '疼痛放射到膝盖以下伴麻木无力，或自我处理 4–6 周仍无改善，应就医。',
      ],
      en: [
        'Most back pain is non-specific and not serious; most acute episodes improve a lot within a few weeks.',
        'Choose exercise for your ability, preferences and symptom response. Gentle bracing, bird dog and modified side plank offer different levels; you do not need all of them. Repeated back extension does not suit everyone. Routine X-rays or MRI are usually unnecessary without warning signs; a clinician should decide whether imaging is needed.',
        'Keep up your normal activities and work as much as possible, and avoid bed rest. Hurt does not equal harm.',
        'Heat can help in the short term. Regular exercise — walking, stretching, strengthening, yoga, Pilates, whatever you can keep doing — is the key to long-term improvement.',
        'If you are thinking of taking medicine, ask a pharmacist or doctor first (see "Medicine safety" below for who should not take anti-inflammatory tablets). The UK NICE guideline does not recommend paracetamol alone for low back pain (the benefit is very small); if you cannot take anti-inflammatories, a doctor should decide on an alternative.',
        'Stress, worry and fear of moving can make pain last longer — relaxing and gradually returning to activity matter.',
        'See a doctor if pain spreads below the knee with numbness or weakness, or if there is no improvement after 4–6 weeks of self-care.',
      ],
      ja: [
        '腰や背中の痛みの多くは非特異的で深刻なものではなく、急な痛みの多くは数週間で大きく改善します。',
        '能力、好み、症状の反応に合わせて運動を選びます。軽い腹部収縮、バードドッグ、ひざつきサイドプランクは難度の違う選択肢で、全部行う必要はありません。腰を反らす反復運動は全員に合うわけではありません。危険サインがなければ通常は一律のX線・MRI検査は不要で、必要性は医師が判断します。',
        'できるだけ普段の活動や仕事を続け、寝たままでいるのは避けましょう。痛み＝損傷ではありません。',
        '温めると短期的に楽になります。長期的な改善のカギは規則的な運動（ウォーキング、ストレッチ、筋トレ、ヨガ、ピラティスなど続けられるもの）です。',
        '薬を使う場合は、まず薬剤師か医師に相談を（飲み薬の消炎鎮痛薬が適さない人はページ下の「薬の安全」を参照）。英国NICEは腰痛にアセトアミノフェン単独の使用を推奨していません（効果はごくわずか）。消炎鎮痛薬が使えない場合の代わりの薬は医師に決めてもらってください。',
        'ストレス、不安、動くことへの恐怖は痛みを長引かせます。リラックスし、少しずつ活動を戻すことが大切です。',
        'ひざより下まで広がる痛みにしびれや脱力を伴う場合、またはセルフケアを4〜6週間続けても改善しない場合は受診してください。',
      ],
    },
    sources: [
      'NICE NG59: Low back pain and sciatica in over 16s (2016, updated 2020) https://www.nice.org.uk/guidance/ng59',
      'ACP Clinical Practice Guideline: Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain (2017) https://www.acpjournals.org/doi/10.7326/M16-2367',
      'WHO guideline for non-surgical management of chronic primary low back pain in adults (2023) https://www.who.int/publications/i/item/9789240081789',
      'Lancet Low Back Pain Series (2018), paper 2: Foster NE et al. Prevention and treatment of low back pain. Lancet 2018;391:2368-83 https://doi.org/10.1016/S0140-6736(18)30489-6',
    ],
  },
  {
    id: 'hipThigh',
    title: { zh: '髋部与大腿疼痛：公认处理原则', en: 'Hip and thigh pain: accepted approach', ja: '股関節・太ももの痛み：一般的に推奨される対処' },
    advice: {
      zh: [
        '多数髋臀部、大腿肌肉疼痛通过调整活动量 + 循序渐进的力量训练（臀肌、内收肌、大腿肌）改善。',
        '髋外侧疼痛（臀肌腱病）：不跷腿、侧睡时两膝夹枕头。一项随机试验（LEAP）中，“健康教育 + 运动”在 8 周时的疼痛和整体改善都优于激素注射；52 周时整体改善仍更好，但疼痛程度与注射组无明显差别。',
        '运动中的腹股沟痛：内收肌力量训练有较好证据。',
        '50 岁以上走路时腹股沟痛、晨僵，可能是髋关节骨关节炎：运动和控制体重是核心治疗。',
        '大腿肌肉拉伤：头几天轻活动，之后逐步加载，不要过早用力拉伸。',
      ],
      en: [
        'Most hip, buttock and thigh muscle pain improves with adjusting activity levels plus gradual strengthening (glutes, adductors, thigh muscles).',
        'Outer hip pain (gluteal tendinopathy): avoid crossing your legs and put a pillow between your knees when lying on your side. In a randomised trial (LEAP), education plus exercise gave better pain and global improvement than a steroid injection at 8 weeks; at 52 weeks global improvement was still better, but pain intensity was not clearly different between the groups.',
        'Groin pain in sport: adductor strengthening has good evidence.',
        'Groin pain on walking with morning stiffness after age 50 may be hip osteoarthritis: exercise and weight control are the core treatments.',
        'Thigh muscle strain: keep gently active for the first few days, then load it gradually; do not stretch hard too early.',
      ],
      ja: [
        '股関節・お尻・太ももの筋肉の痛みの多くは、活動量の調整と段階的な筋トレ（お尻、内転筋、太もも）で改善します。',
        '股関節の外側の痛み（殿筋腱障害）：脚を組まない、横向きに寝るときは両ひざの間にクッション。ランダム化試験（LEAP）では、教育＋運動は8週時点で痛みと全体的な改善の両方でステロイド注射より良く、52週時点でも全体的な改善は上回りましたが、痛みの強さには明らかな差はありませんでした。',
        'スポーツでの足の付け根の痛み：内転筋の筋トレに根拠があります。',
        '50歳以上で歩くと足の付け根が痛み朝こわばる場合は変形性股関節症の可能性があり、運動と体重管理が治療の中心です。',
        '太ももの肉離れ：最初の数日は軽い活動にとどめ、その後少しずつ負荷をかけます。早い時期に強くストレッチしないこと。',
      ],
    },
    sources: [
      'Doha agreement meeting on terminology and definitions in groin pain in athletes (BJSM 2015) — terminology https://bjsm.bmj.com/content/49/12/768',
      'Hölmich P et al. Effectiveness of active physical training as treatment for long-standing adductor-related groin pain in athletes. Lancet 1999 https://pubmed.ncbi.nlm.nih.gov/9989713/',
      'Mellor R et al. Education plus exercise versus corticosteroid injection use versus a wait and see approach on global outcome and pain from gluteal tendinopathy (LEAP trial), BMJ 2018;361:k1662 https://www.bmj.com/content/361/bmj.k1662',
      'NICE NG226: Osteoarthritis in over 16s (2022) https://www.nice.org.uk/guidance/ng226',
    ],
  },
  {
    id: 'knee',
    title: { zh: '膝痛：公认处理原则', en: 'Knee pain: accepted approach', ja: 'ひざの痛み：一般的に推奨される対処' },
    advice: {
      zh: [
        '膝盖骨周围痛（髌股疼痛）：髋部 + 大腿的力量训练证据最充分；暂时减少爬楼、深蹲、跑跳等诱发活动的量。',
        '按能力选择局部力量训练和有氧活动，例如股四头肌收缩、坐姿伸膝、扶稳浅蹲或低阻力固定自行车。不是一套必须全部完成的处方；从少量开始，按当时和次日反应调整，持续加重或肿胀需评估。',
        '45 岁以上活动时膝痛、晨僵不超过 30 分钟，多为膝骨关节炎：运动训练和控制体重是核心治疗，适量活动不会“磨坏”膝盖；如需用药，可先咨询药师使用外用抗炎药（药膏/贴剂），全身副作用较少。',
        '软组织扭伤的头 1–3 天：保护、抬高患肢、可适当加压包扎；之后逐步恢复负重和活动。',
        '受伤后迅速肿胀、卡住、打软腿或无法负重，应就医。',
      ],
      en: [
        'Pain around the kneecap (patellofemoral pain): combined hip and thigh strengthening has the best evidence; temporarily reduce stairs, deep squats, running and jumping.',
        'Choose local strengthening and aerobic activity to match your ability, such as quadriceps setting, seated knee extension, supported mini squats or low-resistance stationary cycling. These are options, not a prescription to complete them all. Start small and adjust to symptoms during exercise and the next day; persistent worsening or swelling needs assessment.',
        'Knee pain with activity after age 45 and morning stiffness of 30 minutes or less is usually knee osteoarthritis: exercise and weight control are the core treatments, and sensible activity does not "wear out" the knee. If you need medicine, ask a pharmacist about anti-inflammatory gels or patches, which have fewer whole-body side effects.',
        'For the first 1–3 days after a soft-tissue sprain: protect it, raise the leg, and use light compression if helpful; then gradually return to weight-bearing and activity.',
        'See a doctor if the knee swells quickly after an injury, locks, gives way, or you cannot bear weight.',
      ],
      ja: [
        '膝のお皿のまわりの痛み（膝蓋大腿関節痛）：股関節＋太ももの筋トレが最も根拠があります。階段、深いスクワット、ランニング、ジャンプは一時的に量を減らします。',
        '能力に合わせて局所の筋トレと有酸素運動を選びます。大腿四頭筋の収縮、座位ひざ伸ばし、支えを使う浅いスクワット、低負荷のエアロバイクなどが選択肢です。全部を行う処方ではありません。少量から始め、当日と翌日の症状で調整し、悪化や腫れが続く場合は評価を受けます。',
        '45歳以上で動くとひざが痛み、朝のこわばりが30分以内なら多くは変形性膝関節症です。運動と体重管理が治療の中心で、適度な活動でひざが「すり減る」ことはありません。薬が必要な場合は、全身の副作用が少ない塗り薬・貼り薬の消炎鎮痛薬を薬剤師に相談してください。',
        '軟部組織を痛めた最初の1〜3日：保護し、脚を高くし、必要なら軽く圧迫します。その後少しずつ体重をかけ活動を戻します。',
        'けがの後すぐ腫れた、引っかかる、膝くずれがある、体重をかけられない場合は受診してください。',
      ],
    },
    sources: [
      'JOSPT Clinical Practice Guideline: Patellofemoral Pain (Willy et al., 2019) https://www.jospt.org/doi/10.2519/jospt.2019.0302',
      '2016 Patellofemoral pain consensus statement, part 2: recommended physical interventions (Crossley et al., BJSM 2016;50:844-52) https://doi.org/10.1136/bjsports-2016-096268',
      'NICE NG226: Osteoarthritis in over 16s (2022) https://www.nice.org.uk/guidance/ng226',
      'Dubois B, Esculier JF. Soft-tissue injuries simply need PEACE and LOVE. BJSM 2020 https://bjsm.bmj.com/content/54/2/72',
    ],
  },
  {
    id: 'legFoot',
    title: { zh: '小腿与足部疼痛：公认处理原则', en: 'Lower leg and foot pain: accepted approach', ja: 'すね・ふくらはぎ・足の痛み：一般的に推奨される対処' },
    advice: {
      zh: [
        '足底脚跟痛：小腿和足底筋膜拉伸、穿有支撑的鞋、使用鞋垫或足跟垫、控制体重；多数人在 6–12 个月内好转。',
        '跟腱病：约 12 周的渐进式小腿力量训练（提踵）是首选。',
        '踝关节扭伤：在可承受的范围内尽早负重行走，用护踝等功能性支撑而不是长期石膏固定，并做平衡训练预防再次扭伤。',
        '跑步引起的小腿前侧痛：先减量，再循序渐进恢复；骨头上一个点持续压痛要排除疲劳性骨折。',
        '走一段路就小腿痛、休息后缓解（尤其吸烟或糖尿病患者），可能是血液循环问题，应就医。',
      ],
      en: [
        'Plantar heel pain: calf and plantar fascia stretching, supportive shoes, insoles or heel cups, and weight management; most people get better within 6–12 months.',
        'Achilles tendinopathy: about 12 weeks of progressive calf strengthening (heel raises) is the first-line treatment.',
        'Ankle sprain: start walking on it early within comfort, use functional support such as a brace rather than a long period in a cast, and do balance training to prevent re-injury.',
        'Shin pain from running: cut back, then return gradually; constant tenderness on one spot of the bone needs a stress fracture ruled out.',
        'Calf pain that comes on after walking a certain distance and eases with rest (especially in smokers or people with diabetes) may be a circulation problem — see a doctor.',
      ],
      ja: [
        'かかとの裏の痛み：ふくらはぎと足底腱膜のストレッチ、支えのある靴、インソールやかかとパッド、体重管理。多くの人は6〜12か月以内に良くなります。',
        'アキレス腱症：約12週間の段階的なふくらはぎの筋トレ（かかと上げ）が第一選択です。',
        '足首の捻挫：無理のない範囲で早めに体重をかけて歩き、長期のギプス固定ではなくサポーターなどの機能的な支えを使い、再発予防にバランス練習をします。',
        'ランニングによるすねの痛み：まず量を減らし、少しずつ戻します。骨の一点を押すと痛むのが続く場合は疲労骨折を除外する必要があります。',
        'ある程度歩くとふくらはぎが痛み、休むと治まる場合（特に喫煙者や糖尿病の人）は血流の問題の可能性があり受診してください。',
      ],
    },
    sources: [
      'JOSPT Clinical Practice Guideline: Heel Pain – Plantar Fasciitis, revision (Koc et al., 2023) https://www.jospt.org/doi/10.2519/jospt.2023.0303',
      'JOSPT Clinical Practice Guideline: Achilles Pain, Stiffness, and Muscle Power Deficits – Midportion Achilles Tendinopathy, revision 2024 (Chimenti et al., J Orthop Sports Phys Ther 2024;54(12):CPG1-CPG32, doi:10.2519/jospt.2024.0302; midportion only) https://www.jospt.org/doi/10.2519/jospt.2024.0302',
      'JOSPT Clinical Practice Guideline: Ankle Stability and Movement Coordination Impairments – Lateral Ankle Ligament Sprains, revision (Martin et al., 2021) https://www.jospt.org/doi/10.2519/jospt.2021.0302',
      'Ottawa Ankle Rules (Stiell IG et al., Ann Emerg Med 1992) https://pubmed.ncbi.nlm.nih.gov/1554175/',
    ],
  },
];

export const GUIDANCE_MAP = Object.fromEntries(GUIDANCE.map(g => [g.id, g])) as Record<string, GuidanceGroup>;

/** 用药安全权威官方警示与指南来源（FDA、MHRA、NHS），供审核与用户查阅原文 */
export const MED_SAFETY_SOURCES: string[] = [
  'FDA Drug Safety Communication: FDA strengthens warning that non-aspirin nonsteroidal anti-inflammatory drugs (NSAIDs) can cause heart attacks or strokes https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-fda-strengthens-warning-non-aspirin-nonsteroidal-anti-inflammatory',
  'FDA Drug Safety Communication: FDA updates warnings for oral and injectable fluoroquinolone antibiotics due to disabling and potentially permanent side effects https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-fda-updates-warnings-oral-and-injectable-fluoroquinolone-antibiotics',
  'MHRA Drug Safety Update: Fluoroquinolone antibiotics: must now only be prescribed when other commonly recommended antibiotics are inappropriate (2024) https://www.gov.uk/drug-safety-update/fluoroquinolone-antibiotics-must-now-only-be-prescribed-when-other-commonly-recommended-antibiotics-are-inappropriate',
  'NHS inform: Non-steroidal anti-inflammatory drugs (NSAIDs) safety, precautions and interactions https://www.nhsinform.scot/tests-and-treatments/medicines-and-medical-aids/types-of-medicine/nsaids/',
];
