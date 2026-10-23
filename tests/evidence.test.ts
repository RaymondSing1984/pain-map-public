import { describe, expect, it } from 'vitest';
import { GUIDANCE } from '../src/data/guidance';
import { GUIDANCE_EVIDENCE, MED_SAFETY_EVIDENCE, SOURCES, SOURCE_MAP } from '../src/data/evidence';
import { RED_FLAG_EVIDENCE } from '../src/data/redFlagEvidence';
import { RED_FLAGS } from '../src/data/redFlags';
import { EXERCISE_EVIDENCE } from '../src/data/exerciseEvidence';
import { MUSCLE_EVIDENCE, flattenMuscleEvidence } from '../src/data/muscleEvidence';
import { EMERGENCY_NUMBER_EVIDENCE, EXERCISE_RULES_EVIDENCE, NOTE_EVIDENCE } from '../src/data/uiEvidence';
import { REGION_EVIDENCE } from '../src/data/regionEvidence';
import { REGION_MUSCLE_EVIDENCE, REGION_EXERCISE_EVIDENCE } from '../src/data/regionMappingEvidence';
import { DETAIL_EVIDENCE } from '../src/data/detailEvidence';
import { REGIONS } from '../src/data/regions';
import { UI } from '../src/data/ui';
import { EXERCISES, EXERCISE_MAP } from '../src/data/exercises';
import { SUPPLEMENT_EXERCISES } from '../src/data/exercisesSupplement';
import { MUSCLES } from '../src/data/muscles';
import type { Citation } from '../src/data/types';
import { citationUrl, encodeTextFragment, textDirective } from '../src/evidenceLink';
import { numberCitations } from '../src/components/Evidence';
import { validateI18n } from './i18nCheck';

const allCites: [string, Citation][] = [
  ...Object.entries(GUIDANCE_EVIDENCE).flatMap(([g, items]) => items.flatMap((list, i) => list.map(c => [`${g}#${i + 1}`, c] as [string, Citation]))),
  ...MED_SAFETY_EVIDENCE.flatMap((claim, i) => claim.cites.map(c => [`medSafety#${i + 1}`, c] as [string, Citation])),
  ...Object.entries(RED_FLAG_EVIDENCE).flatMap(([id, list]) => list.map(c => [`redFlag:${id}`, c] as [string, Citation])),
  ...Object.entries(EXERCISE_EVIDENCE).flatMap(([id, ev]) =>
    (['movement', 'dose', 'caution'] as const).flatMap(part => (ev[part] ?? []).map(c => [`exercise:${id}/${part}`, c] as [string, Citation]))),
  ...Object.entries(MUSCLE_EVIDENCE).flatMap(([id, ev]) => flattenMuscleEvidence(id, ev)),
  ...EXERCISE_RULES_EVIDENCE.flatMap((list, i) => list.map(c => [`exerciseRules#${i + 1}`, c] as [string, Citation])),
  ...EMERGENCY_NUMBER_EVIDENCE.map((c, i) => [`emergencyNumbers#${i + 1}`, c] as [string, Citation]),
  ...Object.entries(NOTE_EVIDENCE).flatMap(([k, list]) => list.map(c => [`note:${k}`, c] as [string, Citation])),
  ...Object.entries(REGION_EVIDENCE).flatMap(([id, list]) => list.map(c => [`region:${id}`, c] as [string, Citation])),
  ...[REGION_MUSCLE_EVIDENCE, REGION_EXERCISE_EVIDENCE].flatMap(evidence =>
    Object.entries(evidence).flatMap(([region, entries]) => Object.entries(entries).flatMap(([id, list]) =>
      list.map(c => [`region:${region}/${id}`, c] as [string, Citation])))),
  ...Object.entries(DETAIL_EVIDENCE).flatMap(([k, list]) => list.map(c => [`detail:${k}`, c] as [string, Citation])),
];

describe('逐条证据溯源：结构', () => {
  it('每条部位与肌肉、练习的关联都有出处，且没有多余的关联', () => {
    expect(Object.keys(REGION_MUSCLE_EVIDENCE).sort()).toEqual(REGIONS.map(r => r.id).sort());
    expect(Object.keys(REGION_EXERCISE_EVIDENCE).sort()).toEqual(REGIONS.filter(r => r.exercises?.length).map(r => r.id).sort());
    for (const region of REGIONS) {
      const muscles = REGION_MUSCLE_EVIDENCE[region.id];
      expect(Object.keys(muscles).sort(), region.id).toEqual(region.muscles.map(m => m.muscle).sort());
      for (const rm of region.muscles) {
        expect(muscles[rm.muscle].length, `${region.id}/${rm.muscle}`).toBeGreaterThan(0);
        // 位置来源不等于疼痛病因的直接证据。
        expect(muscles[rm.muscle].every(c => c.support === 'partial' || c.support === 'none')).toBe(true);
      }
      const exercises = REGION_EXERCISE_EVIDENCE[region.id] ?? {};
      expect(Object.keys(exercises).sort(), region.id).toEqual([...(region.exercises ?? [])].sort());
      for (const id of region.exercises ?? []) expect(exercises[id].length, `${region.id}/${id}`).toBeGreaterThan(0);
    }
  });
  it('每组指南的每一条建议都有出处条目（与 advice 下标一一对应）', () => {
    for (const g of GUIDANCE) {
      const ev = GUIDANCE_EVIDENCE[g.id];
      expect(ev, g.id).toBeDefined();
      expect(ev.length, `${g.id} 条数`).toBe(g.advice.zh.length);
      ev.forEach((list, i) => expect(list.length, `${g.id} 第 ${i + 1} 条`).toBeGreaterThan(0));
    }
  });

  it('用药安全每个要点都有出处条目', () => {
    expect(MED_SAFETY_EVIDENCE.length).toBeGreaterThanOrEqual(4);
    for (const c of MED_SAFETY_EVIDENCE) expect(c.cites.length).toBeGreaterThan(0);
  });

  it('每一条危险信号都有出处条目，且没有多余的 id', () => {
    const ids = RED_FLAGS.map(f => f.id);
    for (const id of ids) {
      expect(RED_FLAG_EVIDENCE[id], `${id} 缺少出处`).toBeDefined();
      expect(RED_FLAG_EVIDENCE[id].length, `${id} 出处为空`).toBeGreaterThan(0);
      // 至少一条可核对的出处（direct/partial），不能只有“未找到”
      expect(RED_FLAG_EVIDENCE[id].some(c => c.support === 'direct' || c.support === 'partial'), `${id} 没有可核对的出处`).toBe(true);
    }
    expect(Object.keys(RED_FLAG_EVIDENCE).sort()).toEqual([...ids].sort());
  });

  it('肌肉卡片关联的练习与补充练习都有出处：动作、剂量分开标注，注意事项与 caution 一一对应', () => {
    const ids = new Set([...MUSCLES.flatMap(m => m.exercises), ...SUPPLEMENT_EXERCISES.map(e => e.id)]);
    expect([...ids].sort()).toEqual(EXERCISES.map(e => e.id).sort());
    for (const id of ids) {
      const ev = EXERCISE_EVIDENCE[id];
      expect(ev, `${id} 缺少出处`).toBeDefined();
      expect(ev.movement.length, `${id} 动作出处为空`).toBeGreaterThan(0);
      expect(ev.dose.length, `${id} 剂量出处为空`).toBeGreaterThan(0);
      expect(Boolean(ev.caution), `${id} 注意事项出处与 caution 字段不一致`).toBe(Boolean(EXERCISE_MAP[id].caution));
      if (ev.caution) expect(ev.caution.length, `${id} 注意出处为空`).toBeGreaterThan(0);
    }
    for (const id of Object.keys(EXERCISE_EVIDENCE)) expect(EXERCISE_MAP[id], `${id} 不是已知练习`).toBeDefined();
    expect(EXERCISES.every(e => !('sources' in e)), '页面级 sources 已由逐条出处取代').toBe(true);
  });

  it('练习前必读逐条、急救电话逐个、分诊与就医提示、部位提示都有出处条目', () => {
    expect(EXERCISE_RULES_EVIDENCE.length).toBe(UI.exerciseRules.zh.length);
    EXERCISE_RULES_EVIDENCE.forEach((list, i) => expect(list.length, `练习前必读第 ${i + 1} 条`).toBeGreaterThan(0));
    const numbers = UI.emergencyNumbers.en.match(/\b\d{3}\b/g)!;
    // 8 个号码覆盖 11 个地区（如 US/Canada 911）：每个地区一条出处，每个号码都要有出处
    expect(EMERGENCY_NUMBER_EVIDENCE.length, '每个地区一条出处').toBe(UI.emergencyNumbers.en.split('·').reduce((k, part) => k + part.split('/').length, 0));
    for (const num of numbers) expect(EMERGENCY_NUMBER_EVIDENCE.some(c => c.quote?.includes(num)), `急救电话 ${num}`).toBe(true);
    expect(UI.emergencyNumbersAlert.en).toBe(UI.emergencyNumbers.en);
    for (const k of Object.keys(NOTE_EVIDENCE)) expect((UI as Record<string, unknown>)[k], `${k} 不是界面文字`).toBeDefined();
    expect(Object.keys(REGION_EVIDENCE).sort()).toEqual(REGIONS.filter(r => r.notMuscle).map(r => r.id).sort());
  });

  it('每块肌肉的每个字段、每条列表项都有出处条目（与 muscles.ts 逐条对应）', () => {
    expect(Object.keys(MUSCLE_EVIDENCE).sort()).toEqual(MUSCLES.map(m => m.id).sort());
    for (const m of MUSCLES) {
      const ev = MUSCLE_EVIDENCE[m.id];
      expect(ev.where.length && ev.pain.length, `${m.id} 位置/疼痛出处为空`).toBeTruthy();
      expect(Boolean(ev.check), `${m.id} 自查出处与 check 字段不一致`).toBe(Boolean(m.check));
      if (ev.check) expect(ev.check.length, `${m.id} 自查出处为空`).toBeGreaterThan(0);
      for (const part of ['causes', 'tips', 'avoid'] as const) {
        expect(ev[part].length, `${m.id} ${part} 条数`).toBe(m[part].zh.length);
        ev[part].forEach((list, i) => expect(list.length, `${m.id} ${part} 第 ${i + 1} 条`).toBeGreaterThan(0));
      }
    }
  });

  it('出处标注规则：支持程度与字段一致', () => {
    for (const [where, c] of allCites) {
      const src = c.source ? SOURCE_MAP[c.source] : undefined;
      if (c.support === 'none') {
        expect(c.source, `${where} none 不应挂来源`).toBeUndefined();
        expect(c.note, `${where} none 必须说明`).toBeDefined();
        continue;
      }
      expect(src, `${where} 来源 ${c.source} 不存在`).toBeDefined();
      if (c.support === 'partial') expect(c.note, `${where} 部分支持必须写明差异`).toBeDefined();
      if (c.support === 'guideline') {
        expect(src!.kind === 'web' && src!.access === 'botCheck', `${where} 仅在无法核对原文时允许 guideline`).toBe(true);
        expect(c.quote, `${where} 未核对的来源不能附摘录`).toBeUndefined();
      }
      if (c.support === 'direct' || c.support === 'partial') {
        expect(c.quote, `${where} 必须附原文摘录`).toBeTruthy();
        expect(src!.kind === 'web' && src!.access === 'botCheck', `${where} 有机器人验证的页面不能标为已核对`).toBe(false);
      }
      if (c.quote) expect(c.quote.split(/\s+/).length, `${where} 摘录过长`).toBeLessThanOrEqual(30);
    }
  });

  it('网页来源均为 https，且不使用仅限英国访问的 NICE CKS', () => {
    for (const s of SOURCES) {
      if (s.kind !== 'web') continue;
      expect(s.url.startsWith('https://'), s.id).toBe(true);
      expect(s.url, s.id).not.toContain('cks.nice.org.uk');
    }
  });

  it('不再使用书籍来源（2026-10-21 起只用可直接打开的网页）', () => {
    expect(SOURCES.every(s => s.kind === 'web')).toBe(true);
    for (const [where, c] of allCites) expect('book' in c, `${where} 不应有书籍定位`).toBe(false);
  });

  it('来源 id 唯一，且每个来源都被引用', () => {
    const ids = SOURCES.map(s => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    const used = new Set(allCites.map(([, c]) => c.source).filter(Boolean));
    for (const id of ids) expect(used.has(id), `${id} 未被引用`).toBe(true);
  });

  it('说明文字三语齐全', () => {
    expect(validateI18n(GUIDANCE_EVIDENCE, 'guidanceEvidence')).toEqual([]);
    expect(validateI18n(MED_SAFETY_EVIDENCE, 'medSafetyEvidence')).toEqual([]);
    expect(validateI18n(RED_FLAG_EVIDENCE, 'redFlagEvidence')).toEqual([]);
    expect(validateI18n(EXERCISE_EVIDENCE, 'exerciseEvidence')).toEqual([]);
    expect(validateI18n(MUSCLE_EVIDENCE, 'muscleEvidence')).toEqual([]);
    expect(validateI18n([EXERCISE_RULES_EVIDENCE, EMERGENCY_NUMBER_EVIDENCE, NOTE_EVIDENCE, REGION_EVIDENCE], 'uiRegionEvidence')).toEqual([]);
    expect(validateI18n([REGION_MUSCLE_EVIDENCE, REGION_EXERCISE_EVIDENCE], 'regionMappingEvidence')).toEqual([]);
    expect(validateI18n(DETAIL_EVIDENCE, 'detailEvidence')).toEqual([]);
  });
});

describe('证据链接：直达原文句子', () => {
  it('文本片段编码 - , & 等语法字符', () => {
    expect(encodeTextFragment('a-b, c&d')).toBe('a%2Db%2C%20c%26d');
  });

  it('短摘录整句匹配，长摘录用 开头,结尾', () => {
    expect(textDirective('Most neck pain only lasts a few weeks.')).toBe('Most%20neck%20pain%20only%20lasts%20a%20few%20weeks.');
    const long = 'Combining hip and knee exercises is recommended to reduce pain and improve function in the short, medium and long term';
    expect(textDirective(long)).toBe('Combining%20hip%20and%20knee%20exercises%20is,medium%20and%20long%20term');
  });

  it('锚点与文本片段组合', () => {
    const url = citationUrl(SOURCE_MAP['nice-cg150'], { anchor: 'cg150-1_2_7', quote: 'on 15 days per month or more' });
    expect(url).toBe('https://www.nice.org.uk/guidance/cg150/chapter/recommendations#cg150-1_2_7:~:text=on%2015%20days%20per%20month%20or%20more');
  });

  it('同一卡片内编号连续', () => {
    const c: Citation = { support: 'none', note: { zh: 'a', en: 'a', ja: 'a' } };
    expect(numberCitations([[c, c], [c], [c, c]]).marks).toEqual([[1, 2], [3], [4, 5]]);
  });
});
