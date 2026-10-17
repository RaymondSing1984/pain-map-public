// 危险信号分类与短标题：每条信号恰好属于一个分类、有三语短标题；分组视图不遗漏、不重复可见信号。
import { describe, expect, it } from 'vitest';
import { RED_FLAGS, RED_FLAG_MAP } from '../src/data/redFlags';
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
      const shown = groupedFlagsFor(ids).flatMap(g => g.items.map(i => i.id));
      expect(new Set(shown).size, ids.join('+')).toBe(shown.length);
      expect(new Set(shown), ids.join('+')).toEqual(visibleFlagsFor(ids));
    }
  });

  it('含部位相关信号的分类排在前面', () => {
    const groups = groupedFlagsFor(['kneeFront']);
    const firstGlobalOnly = groups.findIndex(g => !g.items.some(i => i.regional));
    expect(groups.slice(firstGlobalOnly).every(g => !g.items.some(i => i.regional))).toBe(true);
    expect(groups[0].items[0].regional).toBe(true);
  });

  it('新增部位时只把新出现的信号标为新增', () => {
    const added = newlyVisibleFlags(['kneeFront'], ['kneeFront', 'shin']);
    expect(added).toContain('compartment');
    expect(added).not.toContain('kneeInjury');
    expect(added).not.toContain('chestPain');
  });
});
