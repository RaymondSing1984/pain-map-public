// 使用逻辑回归测试（主要部位、症状归属、练习去重、说明文字）
import { describe, expect, it } from 'vitest';
import { mainRegion, reconcileAnswers, withMain, type Answers } from '../src/answerState';
import { exerciseOverview } from '../src/exerciseOverview';
import { buildPrompt } from '../src/data/prompt';
import { REGION_MAP } from '../src/data/regions';
import { MUSCLE_MAP } from '../src/data/muscles';
import { UI } from '../src/data/ui';
import { checkedIds } from '../src/flagState';
import { RED_FLAG_MAP } from '../src/data/redFlags';
import { LANGS } from '../src/data/types';

const filled: Answers = { duration: 3, severity: 1, onset: 1, age: 2 };

describe('U-02 / U-03：症状只属于主要部位', () => {
  it('主要部位是第一个选择的部位', () => {
    expect(mainRegion(['shoulderFront', 'kneeFront'])).toBe('shoulderFront');
    expect(mainRegion([])).toBeNull();
  });

  it('换成另一个主要部位（删除肩部、改选膝部）→ 清空症状、保留年龄，并标记已清空', () => {
    const { answers, cleared } = reconcileAnswers(filled, 'shoulderFront', 'kneeFront');
    expect(answers).toEqual({ age: 2 });
    expect(cleared).toBe(true);
  });

  it('主要部位不变（只切换左右侧、增删其他部位）→ 保留全部回答', () => {
    expect(reconcileAnswers(filled, 'shoulderFront', 'shoulderFront')).toEqual({ answers: filled, cleared: false });
  });

  it('第一次选择部位 → 不清空', () => {
    expect(reconcileAnswers({ age: 1 }, null, 'kneeFront')).toEqual({ answers: { age: 1 }, cleared: false });
  });

  it('主要部位变了但还没填症状 → 不提示“已清空”', () => {
    expect(reconcileAnswers({ age: 1 }, 'kneeFront', 'chest').cleared).toBe(false);
  });

  it('设为主要部位：移到最前，其余顺序和侧别不变', () => {
    const sel = { shoulderFront: ['left' as const], kneeFront: ['right' as const], calf: ['left' as const, 'right' as const] };
    const next = withMain(sel, 'calf');
    expect(Object.keys(next)).toEqual(['calf', 'shoulderFront', 'kneeFront']);
    expect(next.calf).toEqual(['left', 'right']);
    expect(withMain(sel, 'notSelected')).toBe(sel);
  });

  it('AI 提示词区分主要部位与其他部位，症状标明属于主要部位（三语）', () => {
    for (const lang of LANGS) {
      const p = buildPrompt({ lang, areas: ['SHOULDER-X', 'KNEE-Y'], duration: 'D-3M', flags: [], muscles: [] });
      const lines = p.split('\n');
      const mainLine = lines.find(l => l.includes('SHOULDER-X'))!;
      const otherLine = lines.find(l => l.includes('KNEE-Y'))!;
      expect(mainLine).not.toBe(otherLine);
      expect(mainLine).not.toContain('KNEE-Y');
      expect(lines.find(l => l.includes('D-3M'))).toBeDefined();
    }
  });
});

describe('U-04：急救项一勾选即可判定（无需先查看结果，重新确认状态下同样）', () => {
  it('recheck 状态下保留的急救项仍会被识别', () => {
    const ids = checkedIds({ kind: 'recheck', ids: ['chestPain'] });
    expect(ids.some(id => RED_FLAG_MAP[id].level === 'emergency')).toBe(true);
  });
});

describe('U-06：练习总览去重且可追溯', () => {
  const regions = ['shoulderFront', 'shoulderBack', 'upperArmFront'];
  const items = exerciseOverview(regions);

  it('同一动作只出现一次', () => {
    const ids = items.map(i => i.exercise);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('覆盖所选部位全部候选肌肉的全部练习', () => {
    const expected = new Set(regions.flatMap(r => REGION_MAP[r].muscles.flatMap(m => MUSCLE_MAP[m.muscle].exercises)));
    expect(new Set(items.map(i => i.exercise))).toEqual(expected);
  });

  it('每个动作保留它对应的部位与肌肉，且引用真实存在', () => {
    const shared = items.filter(i => new Set(i.refs.map(r => r.region)).size > 1);
    expect(shared.length).toBeGreaterThan(0); // 这组部位确实存在跨部位重复的练习
    for (const item of items)
      for (const ref of item.refs) {
        expect(regions).toContain(ref.region);
        expect(MUSCLE_MAP[ref.muscle].exercises).toContain(item.exercise);
        expect(REGION_MAP[ref.region].muscles.some(m => m.muscle === ref.muscle)).toBe(true);
      }
  });
});

describe('U-01 / U-05 / U-06 与权威核查第 12 项：界面说明文字', () => {
  it('结果页说明回答不会筛选肌肉与练习', () => {
    expect(UI.resultsNote.zh).toContain('没有根据你的回答做个体化筛选');
  });
  it('练习总览说明不需要全部完成、不累加', () => {
    expect(UI.overviewIntro.zh).toContain('不需要全部完成');
    expect(UI.overviewIntro.zh).toContain('不要累加');
  });
  it('肌肉排序不代表发生概率', () => {
    expect(UI.musclesNote.zh).toContain('排列顺序不代表发生概率');
    expect(UI.musclesNote.en).toContain('does not reflect how likely');
  });
  it('不设所有人通用的疼痛阈值，动作资料不是个人处方', () => {
    expect(UI.exerciseRules.zh.some(x => x.includes('不设适用于所有人的统一分数上限'))).toBe(true);
    expect(UI.exerciseRules.zh.some(x => x.includes('不是针对你的处方'))).toBe(true);
  });
});
