import { describe, expect, it } from 'vitest';
import { REGIONS, REGION_MAP } from '../src/data/regions';
import { MUSCLES } from '../src/data/muscles';
import { EXERCISES, EXERCISE_MAP } from '../src/data/exercises';
import { RETIRED_EXERCISES } from '../src/data/retiredExercises';
import { MUSCLE_EVIDENCE } from '../src/data/muscleEvidence';
import { REGION_MUSCLE_EVIDENCE } from '../src/data/regionMappingEvidence';
import { UI } from '../src/data/ui';
import { GUIDANCE_MAP } from '../src/data/guidance';
import { RED_FLAG_MAP } from '../src/data/redFlags';
import { FLAG_SHORT } from '../src/data/flagGroups';
import { exerciseOverview } from '../src/exerciseOverview';

describe('公开网页依据的医疗正文修订', () => {
  it('撤下 6 条不能支持的局部关联，不替用户重新猜测分类', () => {
    for (const [region,muscle] of [['neckFront','upperTrapezius'],['forearmFront','bicepsBrachii'],['thighOuter','gluteusMediusMinimus'],['shin','soleus'],['footFront','plantarFascia'],['forearmBack','tricepsBrachii']]) {
      expect(REGION_MAP[region].muscles.some(v=>v.muscle===muscle), `${region}/${muscle}`).toBe(false);
      expect(REGION_MUSCLE_EVIDENCE[region][muscle]).toBeUndefined();
    }
  });

  it('不再显示无网页依据的特定肌肉牵涉痛对应', () => {
    for(const region of REGIONS) for(const entry of region.muscles) {
      const cites=REGION_MUSCLE_EVIDENCE[region.id][entry.muscle];
      expect(cites.every(c=>c.source && c.quote && c.support!=='none')).toBe(true);
    }
  });

  it('无可靠肌肉映射的手部仍保留原因说明及危险信号，不生成肌肉练习', () => {
    expect(REGION_MAP.hand.muscles).toEqual([]);
    expect(REGION_MAP.hand.muscleMappingNote?.zh).toContain('没有足够');
    expect(REGION_MAP.hand.redFlags.length).toBeGreaterThan(0);
    expect(REGION_MAP.hand.notMuscle).toBeDefined();
    expect(exerciseOverview(['hand'])).toEqual([]);
  });

  it('暂停动作不再出现在新选择或推荐中，旧记录 ID 和名称仍可识别', () => {
    expect(RETIRED_EXERCISES.length).toBe(7);
    for(const retired of RETIRED_EXERCISES) {
      expect(EXERCISES.some(e=>e.id===retired.id)).toBe(false);
      expect(EXERCISE_MAP[retired.id].name).toEqual(retired.name);
      expect(retired.steps.zh.join('')).toContain('本页不提供动作指导');
      expect(retired.pose).toBeUndefined();
      for(const muscle of MUSCLES)expect(muscle.exercises).not.toContain(retired.id);
      for(const region of REGIONS)expect(region.exercises??[]).not.toContain(retired.id);
    }
  });

  it('不通过举椅、抗阻、按压或疼痛弧来教用户自诊肌肉病因', () => {
    const remaining=MUSCLES.filter(m=>m.check);
    expect(remaining.map(m=>m.id)).toEqual(['hamstrings']);
    expect(remaining[0].check?.zh).toContain('就医评估');
    expect(remaining[0].check?.zh).not.toContain('1 周内');
  });

  it('不再用自定通用疼痛分数或每周 10% 规则指导训练', () => {
    expect(JSON.stringify(UI.exerciseRules)).not.toMatch(/3\/10|20 周|20 weeks/);
    for(const exercise of EXERCISES)expect(JSON.stringify([exercise.steps,exercise.dose,exercise.caution])).not.toContain('3/10');
    for(const muscle of MUSCLES)expect(JSON.stringify(muscle.tips)).not.toContain('10%');
  });

  it('无原文支持的诱因和生活建议已移除，空列表不用于编造新建议', () => {
    for(const muscle of MUSCLES)for(const part of ['causes','tips','avoid']as const) {
      const evidence=MUSCLE_EVIDENCE[muscle.id][part];
      expect(evidence.length).toBe(muscle[part].zh.length);
      for(const list of evidence)expect(list.some(c=>c.source && c.quote)).toBe(true);
    }
  });

  it('急性扭拉伤不再建议热敷，也不设置额外等待就医的周数', () => {
    const advice=GUIDANCE_MAP.chestAbdomen.advice.zh;
    expect(advice[2]).toContain('头几天避免热敷');
    expect(advice[3]).not.toContain('1–2 周');
    expect(GUIDANCE_MAP.shoulderArm.advice.zh[3]).toContain('2 周');
    expect(REGION_MAP.neckFront.notMuscle?.zh).toContain('2 周');
  });

  it('保留急救信号并扩大突发剧烈头痛覆盖，不能等待阈值届满', () => {
    expect(RED_FLAG_MAP.thunderclap.level).toBe('emergency');
    expect(RED_FLAG_MAP.thunderclap.text.zh).toContain('不要等待');
    expect(RED_FLAG_MAP.achillesRupture.text.zh).not.toContain('最迟');
    expect(RED_FLAG_MAP.handBite.text.zh).toContain('牙齿');
  });

  it('孕期警示不以 20 周作为排除门槛，简短提示与完整警示一致', () => {
    expect(RED_FLAG_MAP.preeclampsia.level).toBe('emergency');
    expect(RED_FLAG_MAP.preeclampsia.text.zh).toContain('更早也可能');
    expect(FLAG_SHORT.preeclampsia.zh).toContain('怀孕期间');
    expect(FLAG_SHORT.preeclampsia.zh).not.toContain('20');
    expect(FLAG_SHORT.handInfection.zh).not.toContain('伸直');
  });
});
