// 可追溯性：没有单独出处机制的医学判断（部位显示哪些危险信号、位置小图高亮、配图红圈）
// 必须能追到已有出处的内容。见 audits/provenance-2026-10-23/claude-review.md 第 3、5 项。
import { describe, expect, it } from 'vitest';
import { REGIONS } from '../src/data/regions';
import { RED_FLAG_MAP } from '../src/data/redFlags';
import { RED_FLAG_EVIDENCE } from '../src/data/redFlagEvidence';
import { MUSCLES } from '../src/data/muscles';
import { EXERCISES } from '../src/data/exercises';
import { EXERCISE_EVIDENCE } from '../src/data/exerciseEvidence';
import { DETAIL_MAPS } from '../src/data/detailMaps';
import { POSES, POSE_TARGETS } from '../src/components/pictograms';

/** 部位 → 危险信号描述里应出现的部位词（中文） */
const REGION_TERMS: Record<string, string[]> = {
  headFront: ['头', '眼', '面', '额', '太阳穴', '下颌', '鼻'], headBack: ['头'],
  neckFront: ['颈'], neckBack: ['颈'], chest: ['胸'],
  shoulderFront: ['肩'], shoulderBack: ['肩'], shoulderBlade: ['肩胛', '背'],
  upperArmFront: ['上臂', '手臂', '肩'], upperArmBack: ['上臂', '手臂', '肩'],
  forearmFront: ['前臂', '肘', '手臂', '手'], forearmBack: ['前臂', '肘', '手臂', '手'], hand: ['手', '腕', '拇指'],
  abdomen: ['腹'], flank: ['腰侧', '侧腹', '腹', '腰', '肋'], groin: ['腹股沟', '大腿', '髋', '阴囊', '睾丸', '下腹'],
  thighFront: ['大腿', '髋', '腿'], thighOuter: ['大腿', '髋', '腿'], innerThighBack: ['大腿', '腿'], thighBack: ['大腿', '腿'],
  kneeFront: ['膝'], kneeBack: ['膝', '腿'], shin: ['小腿', '胫', '腿'], calf: ['小腿', '腿'],
  footFront: ['脚', '足', '踝'], achilles: ['跟腱', '脚跟'], heel: ['脚跟', '足'],
  lowerBack: ['背', '腰'], buttock: ['臀', '髋'],
};

/** 描述的是不限部位的表现（如“身体一侧”“骨头上一个点”“咬伤”），可列在任何相关部位 */
const LOCATION_FREE = new Set(['shingles', 'stressFracture', 'childFeverLimp', 'childLimp', 'handBite', 'coldLimb']);

/** 描述里没写这个部位、但出处里有依据：quote 必须出现在该信号的出处摘录中 */
const SOURCED: Record<string, { quote: string; reason: string }> = {
  'chest/heartAttackSigns': { quote: 'Pain may move from your chest to your arms', reason: '胸痛本身由全身通用的 chestPain 覆盖；这一条用于胸痛向肩臂、下颌等处放射的情况' },
  'chest/cardiacExertion': { quote: 'The main symptom of angina is sudden pain in your chest', reason: '同上：心绞痛的主要部位是胸部' },
  'groin/dvt': { quote: 'usually in the calf or thigh', reason: '血栓疼痛可在大腿，腹股沟部位包含大腿内侧' },
  'calf/achillesRupture': { quote: 'continuation of the calf muscles', reason: '跟腱是小腿肌肉的延续（部分支持）' },
};

describe('部位显示的危险信号可以追溯', () => {
  it('信号描述写了这个部位，或属于不限部位，或出处里有部位依据', () => {
    const unexplained: string[] = [];
    for (const r of REGIONS)
      for (const f of r.redFlags) {
        const key = `${r.id}/${f}`;
        if (LOCATION_FREE.has(f)) continue;
        const terms = REGION_TERMS[r.id];
        expect(terms, `${r.id} 缺少部位词`).toBeDefined();
        if (terms.some(t => RED_FLAG_MAP[f].text.zh.includes(t))) continue;
        const s = SOURCED[key];
        if (s) {
          expect(RED_FLAG_EVIDENCE[f].some(c => c.quote?.includes(s.quote)), `${key} 的依据摘录不在出处中`).toBe(true);
          continue;
        }
        unexplained.push(key);
      }
    expect(unexplained).toEqual([]);
  });

  it('2026-10-23 因出处无部位依据删除的配对没有加回', () => {
    // 肩部前方的主动脉夹层（来源写胸骨后、肩胛骨下方和背部）、腰部的妊娠信号、臀部的脊柱感染和脊柱转移瘤
    const removed = ['shoulderFront/aorta', 'lowerBack/pregnancy', 'buttock/spinalInfection', 'buttock/spinalMets'];
    const pairs = new Set(REGIONS.flatMap(r => r.redFlags.map(f => `${r.id}/${f}`)));
    for (const k of removed) expect(pairs.has(k), k).toBe(false);
  });

  it('登记的例外仍然存在（数据改动后要同步清理）', () => {
    const pairs = new Set(REGIONS.flatMap(r => r.redFlags.map(f => `${r.id}/${f}`)));
    for (const k of Object.keys(SOURCED)) expect(pairs.has(k), k).toBe(true);
  });

  it('列出“活动时出现、休息后缓解”的部位，同时列出急救级的心脏信号', () => {
    for (const r of REGIONS) if (r.redFlags.includes('cardiacExertion')) expect(r.redFlags, r.id).toContain('heartAttackSigns');
    for (const m of Object.values(DETAIL_MAPS)) if (m.flags.includes('cardiacExertion')) expect(m.flags, m.id).toContain('heartAttackSigns');
  });
});

describe('肌肉卡片位置小图', () => {
  it('高亮的部位都是部位对应里列出了这块肌肉的部位（部位对应有出处）', () => {
    for (const m of MUSCLES)
      for (const r of m.showOn) {
        const region = REGIONS.find(x => x.id === r);
        expect(region?.muscles.some(x => x.muscle === m.id), `${m.id} → ${r}`).toBe(true);
      }
  });
});

describe('练习配图的红圈', () => {
  const usedPoses = new Map<string, string[]>();
  for (const e of EXERCISES) if (e.pose) usedPoses.set(e.pose, [...(usedPoses.get(e.pose) ?? []), e.id]);

  it('用户看得到的红圈都写明了标的是什么', () => {
    for (const [pose] of usedPoses) if (POSES[pose].target?.length) expect(POSE_TARGETS[pose], pose).toBeDefined();
    for (const pose of Object.keys(POSE_TARGETS)) expect(usedPoses.has(pose), `${pose} 没有练习在用`).toBe(true);
  });

  it('标的肌肉是这个练习有出处的关联肌肉；依据动作说明的，练习有动作出处', () => {
    for (const [pose, mark] of Object.entries(POSE_TARGETS)) {
      const ex = usedPoses.get(pose)!;
      if (mark === 'movement') {
        for (const id of ex) expect(EXERCISE_EVIDENCE[id].movement.length, id).toBeGreaterThan(0);
        continue;
      }
      const viaCard = MUSCLES.filter(m => m.exercises.some(x => ex.includes(x))).map(m => m.id);
      const viaRegion = REGIONS.filter(r => r.exercises?.some(x => ex.includes(x))).flatMap(r => r.muscles.map(m => m.muscle));
      for (const muscle of mark) expect([...viaCard, ...viaRegion], `${pose} → ${muscle}`).toContain(muscle);
    }
  });
});
