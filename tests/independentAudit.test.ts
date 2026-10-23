// 独立审核采纳项的回归测试
import { describe, expect, it } from 'vitest';
import { RED_FLAG_MAP } from '../src/data/redFlags';
import { EXERCISE_MAP } from '../src/data/exercises';
import { UI } from '../src/data/ui';
import { buildPrompt } from '../src/data/prompt';
import { LANGS } from '../src/data/types';

describe('独立审核采纳项', () => {
  it('M-01 马尾综合征：单腿症状伴其他表现同样提示，不再只写“双腿同时”', () => {
    const t = RED_FLAG_MAP.caudaEquina.text;
    expect(t.zh).not.toContain('双腿同时');
    expect(t.zh).toContain('单腿放射痛、无力并同时有以上任何一种表现');
    expect(t.en).toContain('in one leg together with any of the above');
    expect(t.ja).toContain('片脚の痛みや脱力に上記のいずれかを伴う');
    expect(RED_FLAG_MAP.caudaEquina.level).toBe('emergency');
  });

  it('M-02 巨细胞动脉炎：任何视力变化都要求今天处理，不等明天', () => {
    const f = RED_FLAG_MAP.gca;
    expect(f.level).toBe('sameDay');
    expect(f.text.zh).toContain('不要等到明天');
    expect(f.text.en).toContain('do not wait until tomorrow');
    expect(f.text.ja).toContain('翌日まで待たず');
  });

  it('M-03 肱二头肌断裂：肘前断裂提示尽早评估', () => {
    expect(RED_FLAG_MAP.bicepsRupture.text.zh).toContain('肘前断裂宜尽早由骨科评估');
    expect(RED_FLAG_MAP.bicepsRupture.text.en).toContain('early');
  });

  it('M-04 踝伤：渥太华骨压痛部位写明为拍片指征', () => {
    const t = RED_FLAG_MAP.ankleInjury.text;
    expect(t.zh).toContain('第五跖骨底');
    expect(t.zh).toContain('指征');
    expect(t.en).toContain('base of the fifth metatarsal');
    expect(t.ja).toContain('第5中足骨底');
  });

  it('M-07 糖尿病足：不再只用 Charcot 术语，写明可见表现', () => {
    const t = RED_FLAG_MAP.diabeticFoot.text;
    expect(t.zh).toContain('足部红肿发热或变形');
    expect(t.en).toContain('red, hot, swollen or misshapen');
    expect(t.ja).toContain('赤く腫れて熱をもつ');
  });

  it('M-09 抱膝拉伸：症状加重或出现新疼痛时停止，不通过动作自诊椎间盘', () => {
    const c = EXERCISE_MAP.kneeToChest.caution!;
    expect(c.zh).toContain('请停止');
    expect(c.en.toLowerCase()).toContain('stop');
    expect(c.ja).toContain('中止');
    expect(c.zh).not.toContain('腰椎间盘突出');
  });

  it('L-01 急救门控说明不得写成“尽快”，必须强调不能推迟急诊', () => {
    for (const l of LANGS) expect(UI.gatedActionNoteEmergency[l]).not.toBe(UI.gatedActionNote[l]);
    expect(UI.gatedActionNoteEmergency.zh).toContain('绝不能因此推迟急诊');
    expect(UI.gatedActionNoteEmergency.zh).not.toContain('尽快');
  });

  it('L-03 AI 提示词：当天就医项会写入提示词，急救优先', () => {
    const base = { lang: 'zh' as const, areas: ['小腿'], flags: ['x'], muscles: [] };
    expect(buildPrompt({ ...base, sameDay: true })).toContain('需要当天就医的危险信号');
    const both = buildPrompt({ ...base, emergency: true, sameDay: true });
    expect(both).toContain('需要立即急救');
    expect(both).not.toContain('需要当天就医的危险信号');
    expect(buildPrompt(base)).not.toContain('当天就医的危险信号');
  });

  it('AI 提示词：急救或当天就医项不再要练习方案；先说就医再提问；尽快就医项写入提示词', () => {
    for (const lang of LANGS) {
      const base = { lang, areas: ['X'], flags: ['x'], muscles: [] };
      const plain = buildPrompt(base);
      for (const gated of [buildPrompt({ ...base, emergency: true }), buildPrompt({ ...base, sameDay: true })]) {
        expect(gated.split('\n').filter(l => /^\d+\. /.test(l)).length).toBe(plain.split('\n').filter(l => /^\d+\. /.test(l)).length - 1);
      }
      expect(buildPrompt({ ...base, urgent: true })).not.toBe(plain);
      expect(buildPrompt({ ...base, sameDay: true, urgent: true })).toBe(buildPrompt({ ...base, sameDay: true }));
    }
    const zh = { lang: 'zh' as const, areas: ['X'], flags: ['x'], muscles: [] };
    expect(buildPrompt(zh)).toContain('不要等我回答问题');
    // 一般情况仍要练习次数和频率（产品方 2026-10-22 决定）；勾选当天就医项时不要
    expect(buildPrompt(zh)).toContain('次数、频率');
    expect(buildPrompt(zh)).toContain('不是指南规定');
    expect(buildPrompt({ ...zh, sameDay: true })).toContain('在医生评估之前，不要给我练习方案');
    expect(buildPrompt({ ...zh, sameDay: true })).not.toContain('次数、频率');
    expect(buildPrompt({ ...zh, urgent: true })).toContain('需要尽快就医的危险信号，请先判断我应在多长时间内就医');
  });

  it('L-05 重新确认提示不再只指引不存在的按钮', () => {
    expect(UI.flagsChanged.zh).toContain('都不符合就点“以上都没有”');
    expect(UI.flagsChanged.en).toContain('if none apply');
  });
});
