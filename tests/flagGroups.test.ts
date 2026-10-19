// 危险信号分类与短标题：每条信号恰好属于一个分类、有三语短标题；分组视图不遗漏、不重复可见信号。
import { describe, expect, it } from 'vitest';
import { GLOBAL_RED_FLAGS, RED_FLAGS, RED_FLAG_MAP } from '../src/data/redFlags';
import { REGIONS } from '../src/data/regions';
import { FLAG_GROUPS, FLAG_SHORT } from '../src/data/flagGroups';
import { groupedFlagsFor, newlyVisibleFlags, visibleFlagsFor } from '../src/flagState';
import { validateI18n } from './i18nCheck';

describe('危险信号分类', () => {
  it('分类与短标题三语齐全', () => {
    expect(validateI18n(FLAG_GROUPS, 'flagGroups')).toEqual([]);
    expect(validateI18n(FLAG_SHORT, 'flagShort')).toEqual([]);
  });

  it('每条危险信号恰好属于一个分类', () => {
    const all = FLAG_GROUPS.flatMap(g => g.flags);
    expect(new Set(all).size).toBe(all.length);
    all.forEach(id => expect(RED_FLAG_MAP[id], `分类引用了不存在的 ${id}`).toBeDefined());
    RED_FLAGS.forEach(f => expect(all, `${f.id} 未分类`).toContain(f.id));
  });

  it('每条危险信号都有短标题，且没有多余的短标题', () => {
    RED_FLAGS.forEach(f => expect(FLAG_SHORT[f.id], `${f.id} 缺短标题`).toBeDefined());
    Object.keys(FLAG_SHORT).forEach(id => expect(RED_FLAG_MAP[id], `多余短标题 ${id}`).toBeDefined());
  });

  it('短标题比完整描述短（界面浏览用）', () => {
    RED_FLAGS.forEach(f => expect(FLAG_SHORT[f.id].zh.length, f.id).toBeLessThan(f.text.zh.length + 1));
  });

  it('每个部位组合的分组视图恰好覆盖全部可见信号', () => {
    const combos = [[], ...REGIONS.map(r => [r.id]), ['kneeFront', 'shin', 'abdomen']];
    for (const ids of combos) {
      const { regional, general } = groupedFlagsFor(ids);
      const shown = [...regional, ...general].flatMap(g => g.items);
      expect(new Set(shown).size, ids.join('+')).toBe(shown.length);
      expect(new Set(shown), ids.join('+')).toEqual(visibleFlagsFor(ids));
      // 部位相关部分只含部位特有项，全身通用部分只含全局项
      regional.flatMap(g => g.items).forEach(id => expect(GLOBAL_RED_FLAGS, id).not.toContain(id));
      general.flatMap(g => g.items).forEach(id => expect(GLOBAL_RED_FLAGS, id).toContain(id));
    }
  });

  it('点腹部时先问腹部相关的问题，而不是头痛', () => {
    const { regional, general } = groupedFlagsFor(['abdomen']);
    expect(regional[0].group.id).toBe('abdomen');
    expect(regional[0].items).toContain('appendicitis');
    // 全身通用部分也把腹部类（剧烈腹痛）排在头痛、神经类之前
    expect(general[0].group.id).toBe('abdomen');
    expect(general[0].items).toContain('acuteAbdomen');
    const ids = (gs: typeof regional) => gs.map(g => g.group.id);
    expect(ids(general).indexOf('neuro')).toBeGreaterThan(ids(general).indexOf('abdomen'));
  });

  it('点头部时头痛、神经类排在最前', () => {
    const { regional } = groupedFlagsFor(['headFront']);
    expect(regional[0].group.id).toBe('neuro');
  });

  it('新增部位时只把新出现的信号标为新增', () => {
    const added = newlyVisibleFlags(['kneeFront'], ['kneeFront', 'shin']);
    expect(added).toContain('compartment');
    expect(added).not.toContain('kneeInjury');
    expect(added).not.toContain('chestPain');
  });
});
