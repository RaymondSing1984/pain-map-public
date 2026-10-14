// 数据完整性测试：保证医疗内容三语齐全、引用不悬空、人体图与区域一一对应。
// 新增/修改内容后运行 `npm test`。
import { describe, expect, it } from 'vitest';
import { LANGS, type L, type LList } from '../src/data/types';
import { REGIONS, REGION_MAP } from '../src/data/regions';
import { MUSCLES, MUSCLE_MAP } from '../src/data/muscles';
import { EXERCISES, EXERCISE_MAP } from '../src/data/exercises';
import { RED_FLAGS, RED_FLAG_MAP, GLOBAL_RED_FLAGS } from '../src/data/redFlags';
import { GUIDANCE, GUIDANCE_MAP } from '../src/data/guidance';
import { UI } from '../src/data/ui';
import { BODY } from '../src/model/bodyModel';
import { POSES } from '../src/components/pictograms';
import { buildPrompt } from '../src/data/prompt';

const isL = (x: unknown): x is L => !!x && typeof x === 'object' && LANGS.every(l => typeof (x as L)[l] === 'string');
const isLList = (x: unknown): x is LList => !!x && typeof x === 'object' && LANGS.every(l => Array.isArray((x as LList)[l]));

function checkL(x: L, where: string) {
  for (const l of LANGS) expect(x[l]?.trim(), `${where}.${l} 为空`).toBeTruthy();
}
function checkLList(x: LList, where: string) {
  const n = x.zh.length;
  expect(n, `${where} 不能为空列表`).toBeGreaterThan(0);
  for (const l of LANGS) {
    expect(x[l].length, `${where}.${l} 条目数与中文不一致`).toBe(n);
    x[l].forEach((s, i) => expect(s.trim(), `${where}.${l}[${i}] 为空`).toBeTruthy());
  }
}
/** 递归检查对象中所有三语字段 */
function walk(obj: unknown, where: string) {
  if (isL(obj)) return checkL(obj, where);
  if (isLList(obj)) return checkLList(obj, where);
  if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) walk(v, `${where}.${k}`);
}

const unique = (ids: string[]) => new Set(ids).size === ids.length;

describe('三语完整性', () => {
  it('regions', () => REGIONS.forEach(r => walk(r, `region:${r.id}`)));
  it('muscles', () => MUSCLES.forEach(m => walk(m, `muscle:${m.id}`)));
  it('exercises', () => EXERCISES.forEach(e => walk(e, `exercise:${e.id}`)));
  it('red flags', () => RED_FLAGS.forEach(f => walk(f, `flag:${f.id}`)));
  it('guidance', () => GUIDANCE.forEach(g => walk(g, `guidance:${g.id}`)));
  it('ui', () => walk(UI, 'ui'));
});

describe('引用完整性', () => {
  it('id 唯一', () => {
    expect(unique(REGIONS.map(r => r.id))).toBe(true);
    expect(unique(MUSCLES.map(m => m.id))).toBe(true);
    expect(unique(EXERCISES.map(e => e.id))).toBe(true);
    expect(unique(RED_FLAGS.map(f => f.id))).toBe(true);
  });
  it('区域引用的肌肉、危险信号、指南分组都存在', () => {
    for (const r of REGIONS) {
      expect(r.muscles.length, r.id).toBeGreaterThan(0);
      r.muscles.forEach(m => expect(MUSCLE_MAP[m.muscle], `${r.id} → ${m.muscle}`).toBeDefined());
      r.redFlags.forEach(f => expect(RED_FLAG_MAP[f], `${r.id} → ${f}`).toBeDefined());
      expect(GUIDANCE_MAP[r.group], `${r.id} → ${r.group}`).toBeDefined();
    }
    GLOBAL_RED_FLAGS.forEach(f => expect(RED_FLAG_MAP[f], f).toBeDefined());
  });
  it('肌肉引用的动作与示意区域都存在', () => {
    for (const m of MUSCLES) {
      m.exercises.forEach(e => expect(EXERCISE_MAP[e], `${m.id} → ${e}`).toBeDefined());
      m.showOn.forEach(r => expect(REGION_MAP[r], `${m.id} showOn ${r}`).toBeDefined());
    }
  });
  it('每块肌肉至少被一个区域引用', () => {
    const used = new Set(REGIONS.flatMap(r => r.muscles.map(m => m.muscle)));
    MUSCLES.forEach(m => expect(used.has(m.id), `${m.id} 未被任何区域引用`).toBe(true));
  });
  it('每个动作至少被一块肌肉引用', () => {
    const used = new Set(MUSCLES.flatMap(m => m.exercises));
    EXERCISES.forEach(e => expect(used.has(e.id), `${e.id} 未被引用`).toBe(true));
  });
  it('动作的简笔画姿势存在', () => {
    EXERCISES.filter(e => e.pose).forEach(e => expect(POSES[e.pose!], `${e.id} → pose ${e.pose}`).toBeDefined());
  });
  it('每个区域危险信号都被使用或属于全局', () => {
    const used = new Set([...GLOBAL_RED_FLAGS, ...REGIONS.flatMap(r => r.redFlags)]);
    RED_FLAGS.forEach(f => expect(used.has(f.id), `${f.id} 未被使用`).toBe(true));
  });
});

describe('人体图', () => {
  it('人体图上的每个区域都有内容，每个区域都能在图上点到', () => {
    const onMap = new Set([...BODY.front, ...BODY.back].map(s => s.region));
    onMap.forEach(id => expect(REGION_MAP[id], `图上的 ${id} 没有区域数据`).toBeDefined());
    REGIONS.forEach(r => expect(onMap.has(r.id), `${r.id} 不在图上`).toBe(true));
  });
  it('多边形坐标格式正确', () => {
    [...BODY.front, ...BODY.back].forEach(s => {
      const n = s.points.trim().split(/\s+/).map(Number);
      expect(n.length % 2, s.region).toBe(0);
      expect(n.every(Number.isFinite), s.region).toBe(true);
    });
  });
});

describe('AI 提示词', () => {
  it('三种语言都能生成，包含部位与回答要求', () => {
    for (const lang of LANGS) {
      const p = buildPrompt({ lang, areas: ['X-AREA'], flags: [], muscles: ['Y-MUSCLE'] });
      expect(p).toContain('X-AREA');
      expect(p).toContain('Y-MUSCLE');
      expect(p.split('\n').length).toBeGreaterThan(15);
    }
  });
});
