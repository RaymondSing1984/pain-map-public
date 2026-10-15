// 危险信号作答状态的回归测试（对应 CLAUDE_FIX_HANDOFF.md P1）
import { describe, expect, it } from 'vitest';
import {
  UNANSWERED,
  checkedIds,
  confirmChecked,
  confirmNone,
  isConfirmed,
  reconcile,
  regionFlagsFor,
  toggle,
  type FlagAnswer,
} from '../src/flagState';
import { GLOBAL_RED_FLAGS, RED_FLAG_MAP } from '../src/data/redFlags';
import { REGION_MAP } from '../src/data/regions';

const some = (...ids: string[]): FlagAnswer => ({ kind: 'some', ids });

describe('前提：测试用到的数据关系仍然成立', () => {
  it('acuteGlaucoma 只属于额面部，不是全局项，也不在胸部', () => {
    expect(GLOBAL_RED_FLAGS).not.toContain('acuteGlaucoma');
    expect(REGION_MAP.headFront.redFlags).toContain('acuteGlaucoma');
    expect(REGION_MAP.chest.redFlags).not.toContain('acuteGlaucoma');
    expect(RED_FLAG_MAP.acuteGlaucoma.level).toBe('emergency');
  });
});

describe('reconcile：部位变化', () => {
  it('Codex 复现：额面部+胸部勾选急性青光眼后删除额面部 → 必须重新确认，不能变成“以上都没有”', () => {
    const a = some('acuteGlaucoma');
    const r = reconcile(a, ['headFront', 'chest'], ['chest']);
    expect(r).toEqual({ kind: 'recheck', ids: [] });
    expect(isConfirmed(r)).toBe(false);
    expect(r.kind).not.toBe('none');
  });

  it('“以上都没有”后新增部位并出现新信号 → 重新确认', () => {
    const r = reconcile(confirmNone(), ['kneeFront'], ['kneeFront', 'abdomen']);
    expect(r.kind).toBe('recheck');
    expect(isConfirmed(r)).toBe(false);
  });

  it('“以上都没有”后只删除部位、无新信号 → 原回答仍有效', () => {
    const r = reconcile(confirmNone(), ['kneeFront', 'abdomen'], ['kneeFront']);
    expect(r).toEqual({ kind: 'none' });
  });

  it('勾选全局信号后删除部位 → 全局信号保留、回答有效', () => {
    const r = reconcile(some('chestPain'), ['headFront', 'chest'], ['chest']);
    expect(r).toEqual(some('chestPain'));
  });

  it('勾选项部分被移除 → 保留仍可见的项并要求重新确认', () => {
    const r = reconcile(some('chestPain', 'acuteGlaucoma'), ['headFront', 'chest'], ['chest']);
    expect(r).toEqual({ kind: 'recheck', ids: ['chestPain'] });
  });

  it('清空全部部位后重选 → 需要重新确认', () => {
    const cleared = reconcile(some('appendicitis'), ['abdomen'], []);
    expect(cleared).toEqual({ kind: 'recheck', ids: [] });
    const reselected = reconcile(cleared, [], ['abdomen']);
    expect(reselected.kind).toBe('recheck');
    expect(isConfirmed(reselected)).toBe(false);
  });

  it('只切换左右侧（部位集合不变）→ 不影响回答', () => {
    expect(reconcile(confirmNone(), ['lowerBack'], ['lowerBack'])).toEqual({ kind: 'none' });
    expect(reconcile(some('aorta'), ['lowerBack'], ['lowerBack'])).toEqual(some('aorta'));
  });

  it('未作答时部位变化 → 仍未作答', () => {
    expect(reconcile(UNANSWERED, ['chest'], ['abdomen'])).toEqual(UNANSWERED);
  });

  it('recheck 状态下再次变化 → 仍为 recheck，并去掉不可见项', () => {
    const r = reconcile({ kind: 'recheck', ids: ['chestPain', 'aorta'] }, ['chest'], ['kneeFront']);
    expect(r).toEqual({ kind: 'recheck', ids: ['chestPain'] });
  });
});

describe('用户操作', () => {
  it('勾选后再取消最后一项 → 回到未作答（不是“以上都没有”）', () => {
    const a = toggle(UNANSWERED, 'chestPain');
    expect(a).toEqual(some('chestPain'));
    expect(toggle(a, 'chestPain')).toEqual(UNANSWERED);
  });

  it('recheck 下勾选/取消仍保持 recheck，需显式确认', () => {
    let a: FlagAnswer = { kind: 'recheck', ids: [] };
    a = toggle(a, 'appendicitis');
    expect(a).toEqual({ kind: 'recheck', ids: ['appendicitis'] });
    expect(isConfirmed(a)).toBe(false);
    a = confirmChecked(a);
    expect(a).toEqual(some('appendicitis'));
    expect(isConfirmed(a)).toBe(true);
  });

  it('recheck 且没有勾选项时，“确认”无效，只能选“以上都没有”', () => {
    const a: FlagAnswer = { kind: 'recheck', ids: [] };
    expect(confirmChecked(a)).toEqual(a);
    expect(confirmNone()).toEqual({ kind: 'none' });
  });

  it('checkedIds 在 recheck 状态下仍返回保留项（用于显示与警示）', () => {
    expect(checkedIds({ kind: 'recheck', ids: ['aorta'] })).toEqual(['aorta']);
    expect(checkedIds(confirmNone())).toEqual([]);
  });
});

describe('regionFlagsFor', () => {
  it('不含全局项，且按 立即急救 → 当天 → 尽快 排序', () => {
    const ids = regionFlagsFor(['headFront', 'abdomen']);
    expect(ids.some(id => GLOBAL_RED_FLAGS.includes(id))).toBe(false);
    const order = { emergency: 0, sameDay: 1, urgent: 2 } as const;
    const levels = ids.map(id => order[RED_FLAG_MAP[id].level]);
    expect([...levels].sort((a, b) => a - b)).toEqual(levels);
  });
});
