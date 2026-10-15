// 医疗数据第二轮权威核查（docs/audits/medical-review/authority-audit-2026-10-15-r2.md）的回归测试：
// 锁定已修正的分级与关键措辞。
import { describe, expect, it } from 'vitest';
import { RED_FLAG_MAP } from '../src/data/redFlags';
import { REGION_MAP } from '../src/data/regions';
import { EXERCISE_MAP } from '../src/data/exercises';
import { GUIDANCE_MAP } from '../src/data/guidance';
import { UI } from '../src/data/ui';
import { LANGS } from '../src/data/types';
import { regionFlagsFor, visibleFlagsFor } from '../src/flagState';

describe('第二轮核查', () => {
  it('头伤安全筛查覆盖无头痛、只选择其他疼痛部位的用户，且不重复显示', () => {
    for (const regionId of Object.keys(REGION_MAP)) {
      const visible = visibleFlagsFor([regionId]);
      expect(visible.has('headInjury'), regionId).toBe(true);
      expect(visible.has('headInjuryBloodThinner'), regionId).toBe(true);
      expect(regionFlagsFor([regionId]), regionId).not.toContain('headInjury');
      expect(regionFlagsFor([regionId]), regionId).not.toContain('headInjuryBloodThinner');
    }
    expect(visibleFlagsFor([]).has('headInjuryBloodThinner')).toBe(true);
  });

  it('头伤提示不要求反复呕吐或头痛同时加重，并包含失忆', () => {
    const t = RED_FLAG_MAP.headInjury.text;
    expect(t.zh).toContain('即使只有一次');
    expect(t.zh).toContain('记忆缺失');
    expect(t.zh).not.toMatch(/反复呕吐|头痛持续并加重/);
    expect(t.en).toContain('even once');
    expect(t.en).toContain('memory loss');
    expect(t.en).not.toMatch(/repeated vomiting|persists and gets worse/);
    expect(t.ja).toContain('1回でも');
    expect(t.ja).toContain('記憶がない');
  });

  it('通用用药说明明确氟喹诺酮肌腱症状的停药并联系医生例外', () => {
    expect(UI.medSafety.zh).toContain('除下述情况外');
    expect(UI.medSafety.zh).toContain('应停止服用该药、立即联系开药医生');
    expect(UI.medSafety.en).toContain('stop that antibiotic, contact the prescriber immediately');
    expect(UI.medSafety.ja).toContain('その薬を中止してすぐに処方医に連絡');
  });

  it('1. 服用抗凝/抗血小板药者头伤单列，不以头痛为前提', () => {
    const f = RED_FLAG_MAP.headInjuryBloodThinner;
    expect(f.level).toBe('emergency');
    expect(f.text.zh).toContain('即使没有头痛');
    expect(f.text.en).toContain('even if there is no headache');
    expect(f.text.ja).toContain('症状がなくても');
    for (const r of Object.values(REGION_MAP).filter(r => r.redFlags.includes('headInjury')))
      expect(r.redFlags, r.id).toContain('headInjuryBloodThinner');
    expect(RED_FLAG_MAP.headInjury.text.zh).not.toContain('抗凝');
  });

  it('2. 糖尿病足不要求疼痛', () => {
    const f = RED_FLAG_MAP.diabeticFoot;
    expect(f.text.zh).toContain('无论是否疼痛');
    expect(f.text.en).toContain('whether or not it hurts');
    expect(f.text.ja).toContain('痛みの有無にかかわらず');
    expect(f.text.zh).toContain('不要负重');
  });

  it('3. 踝伤不能负重 → 当天；Ottawa 骨点表述不再笼统', () => {
    const f = RED_FLAG_MAP.ankleInjury;
    expect(f.level).toBe('sameDay');
    expect(f.text.zh).toContain('当天');
    expect(f.text.zh).toContain('立即去急诊');
    expect(f.text.zh).not.toContain('骨头上有明显压痛');
  });

  it('4. 疲劳性骨折不要求休息时疼痛', () => {
    const f = RED_FLAG_MAP.stressFracture;
    expect(f.text.zh).not.toContain('休息时也痛');
    expect(f.text.zh).toContain('不能因此排除');
    expect(f.text.en).not.toContain('also hurts at rest');
    expect(f.text.en).toContain('does not rule it out');
  });

  it('5. 两类小腿拉伸都有跟腱附着点痛的限制（三语）', () => {
    for (const id of ['calfStretchStraight', 'calfStretchBent']) {
      const c = EXERCISE_MAP[id].caution!;
      expect(c.zh, id).toContain('附着点');
      expect(c.en, id).toContain('attaches to the heel bone');
      expect(c.ja, id).toContain('かかとの骨');
    }
  });

  it('6. 65 岁以上不再被直接归入“不适合”', () => {
    for (const l of LANGS) {
      expect(UI.medSafety[l]).not.toMatch(/65 岁以上，或|are over 65, or|65歳以上、抗凝固/);
    }
    expect(UI.medSafety.zh).toContain('个体化评估');
    expect(UI.medSafety.zh).toContain('不要自行停用');
    expect(UI.medSafety.en).toContain('individual assessment');
    expect(UI.medSafety.ja).toContain('個別の評価');
  });

  it('7. 舟骨骨折：首次 X 线正常不能排除，固定保护并复查/MRI', () => {
    const f = RED_FLAG_MAP.scaphoid;
    expect(f.text.zh).toContain('不能完全排除');
    expect(f.text.zh).toContain('MRI');
    expect(f.text.en).toContain('does not fully rule it out');
    expect(f.text.ja).toContain('MRI');
  });

  it('8. 激素注射结论限定于网球肘', () => {
    const g = GUIDANCE_MAP.elbowHand.advice;
    expect(g.zh.some(s => s.includes('网球肘') && s.includes('激素注射') && s.includes('不能直接套用'))).toBe(true);
    expect(g.en.some(s => s.includes('Tennis elbow') && s.includes('should not be assumed'))).toBe(true);
    expect(g.ja.some(s => s.includes('テニス肘') && s.includes('ステロイド注射'))).toBe(true);
  });

  it('9. 跟腱指南更新为 2024 版并标注仅适用中段', () => {
    const src = Object.values(GUIDANCE_MAP).flatMap(g => g.sources).filter(s => s.includes('Midportion Achilles'));
    expect(src.length).toBe(1);
    expect(src[0]).toContain('2024');
    expect(src[0]).toContain('midportion only');
    expect(src[0]).not.toContain('Martin et al., 2018');
  });
});
