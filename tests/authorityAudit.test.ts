// 医疗内容权威来源核查的回归测试：
// 锁定已按权威来源修正的分级与关键措辞，防止日后误改回去。
import { describe, expect, it } from 'vitest';
import { RED_FLAG_MAP } from '../src/data/redFlags';
import { REGION_MAP } from '../src/data/regions';
import { MUSCLES } from '../src/data/muscles';
import { GUIDANCE_MAP } from '../src/data/guidance';
import { LANGS } from '../src/data/types';

// 臀部 2026-10-23 移出：脊柱感染、脊柱转移瘤的出处没有臀部依据（见 tests/traceability.test.ts）
const spinal = ['lowerBack', 'shoulderBlade', 'neckBack'];

describe('高优先级：就医时效', () => {
  it('1. 肩部受伤变形 / 完全不能活动 → 立即急诊，并提示不要自行复位（三语）', () => {
    const f = RED_FLAG_MAP.shoulderInjury;
    expect(f.level).toBe('emergency');
    expect(f.text.zh).toContain('不要自行复位');
    expect(f.text.en).toContain('do not try to put it back');
    expect(f.text.ja).toContain('自分で戻そうとせず');
    expect(RED_FLAG_MAP.shoulderWeakAfterInjury.level).toBe('urgent');
    for (const r of ['shoulderFront', 'shoulderBack']) expect(REGION_MAP[r].redFlags).toContain('shoulderInjury');
  });

  it('2. 膝损伤无法负重 / 锁膝 → 至少当天，变形或缺血去急诊', () => {
    const f = RED_FLAG_MAP.kneeInjury;
    expect(f.level).toBe('sameDay');
    expect(f.text.zh).toContain('立即急诊');
  });

  it('3. 癌症病史 + 背痛：脊柱部位都有当天分支，并写明神经症状时急诊', () => {
    const f = RED_FLAG_MAP.spinalMets;
    expect(f.level).toBe('sameDay');
    for (const l of LANGS) expect(f.text[l].length).toBeGreaterThan(20);
    expect(f.text.zh).toContain('立即急诊');
    for (const r of spinal) expect(REGION_MAP[r].redFlags).toContain('spinalMets');
  });

  it('4. 横纹肌溶解：任何一项即需就医，没有深色尿也不能排除', () => {
    const f = RED_FLAG_MAP.rhabdo;
    expect(f.text.zh).toContain('任何一项');
    expect(f.text.zh).toContain('没有深色尿也不能排除');
    expect(f.text.en).toContain('any one of these');
  });

  it('5. 氟喹诺酮相关肌腱痛：停药并立即联系处方医生，且限定于该类药物', () => {
    const t = REGION_MAP.achilles.notMuscle!;
    expect(t.zh).toContain('停止服用该药');
    expect(t.zh).toContain('只针对氟喹诺酮类');
    expect(t.en).toContain('stop that medicine');
    expect(t.ja).toContain('服用を中止');
  });

  it('6. 胸痛：明确不必等待一段时间再呼叫急救，症状可能轻微', () => {
    const f = RED_FLAG_MAP.chestPain;
    expect(f.text.zh).not.toContain('10–15 分钟');
    expect(f.text.zh).toContain('不要等');
    expect(f.text.en).toContain('do not wait');
  });
});

describe('中优先级：证据表达', () => {
  it('7. LEAP：写清 8 周与 52 周的终点，不再说注射“短期更快”', () => {
    const zh = GUIDANCE_MAP.hipThigh.advice.zh.join('');
    expect(zh).toContain('8 周');
    expect(zh).toContain('52 周');
    expect(zh).not.toContain('短期缓解较快');
  });

  it('8. 不再把高血压列为普通头痛原因', () => {
    expect(REGION_MAP.headFront.notMuscle!.zh).not.toMatch(/眼部问题、高血压/);
    expect(REGION_MAP.headBack.notMuscle!.zh).toContain('不能凭位置确定');
    expect(REGION_MAP.headBack.notMuscle!.zh).not.toContain('只有血压');
  });

  it('9. “每周 10%”只作为经验参考', () => {
    for (const m of MUSCLES)
      for (const tip of m.tips.zh) if (tip.includes('10%')) expect(tip).toContain('经验参考');
  });

  it('10. 腰痛用药：不推荐单用对乙酰氨基酚，替代方案由医生决定', () => {
    const zh = GUIDANCE_MAP.back.advice.zh.join('');
    expect(zh).toContain('应由医生决定替代方案');
    expect(zh).not.toContain('相对安全');
  });

  it('11. AAOS 腕管综合征指南为 2024 版', () => {
    expect(GUIDANCE_MAP.elbowHand.sources.join(' ')).toContain('2024');
  });
});
