// R5-01 回归：肌肉卡片全部折叠时，从练习总览直接打开动作，也能看到相关肌肉已有的“避免”事项
import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('../src/i18n', () => ({
  useLang: () => ({ lang: 'zh', t: (v: { zh: string }) => v.zh, tl: (v: { zh: string[] }) => v.zh }),
}));

import { ExerciseOverview } from '../src/components/Results';
import { exerciseOverview } from '../src/exerciseOverview';
import { REGION_MAP } from '../src/data/regions';
import { MUSCLE_MAP } from '../src/data/muscles';
import { EXERCISE_MAP } from '../src/data/exercises';
import { loadEvidence } from '../src/evidenceStore';

// 出处数据为按需分包；静态渲染前先加载
await loadEvidence();

const render = (regions: string[], open: string[]) =>
  renderToStaticMarkup(
    <ExerciseOverview
      items={exerciseOverview(regions)}
      openIds={new Set(open)}
      setOpen={() => {}}
      areaText={id => REGION_MAP[id].label.zh}
    />,
  );

describe('R5-01：总览直达路径可见相关避免事项', () => {
  it('部位直接关联练习显示步骤、禁忌和证据链接，不伪造肌肉归属', () => {
    const items = exerciseOverview(['kneeFront', 'kneeBack']);
    const cycling = items.filter(i => i.exercise === 'stationaryCycling');
    expect(cycling).toHaveLength(1);
    expect(cycling[0].refs).toEqual([]);
    expect(cycling[0].regionRefs).toEqual(['kneeFront', 'kneeBack']);
    const html = render(['kneeFront', 'kneeBack'], ['stationaryCycling']);
    const section = html.split('id="exercise-stationaryCycling"')[1].split('</details>')[0];
    expect(section).toContain(EXERCISE_MAP.stationaryCycling.caution!.zh);
    // 出处精确到原文句子：链接带文本片段
    expect(section).toContain('href="https://www.nhs.uk/tests-and-treatments/knee-replacement/alternatives/#:~:text=');
    expect(section).toContain(REGION_MAP.kneeFront.label.zh);
    expect(section).toContain(REGION_MAP.kneeBack.label.zh);
    expect(section).not.toContain('related-avoid');
  });

  it('已有肌肉练习与新增部位练习合并时仍保留各自关联', () => {
    const items = exerciseOverview(['kneeFront', 'lowerBack', 'kneeFront']);
    expect(items.filter(i => i.exercise === 'clamshell')).toHaveLength(1);
    const brace = items.find(i => i.exercise === 'abdominalBrace')!;
    expect(brace.refs).toEqual([]);
    expect(brace.regionRefs).toEqual(['lowerBack']);
  });
  it('跟腱区域的散步条目带出比目鱼肌的鞋类/步行限制，且无需展开肌肉卡片', () => {
    const html = render(['achilles'], ['walking']);
    for (const step of EXERCISE_MAP.walking.steps.zh) expect(html).toContain(step);
    for (const a of MUSCLE_MAP.soleus.avoid.zh) expect(html).toContain(a);
  });

  it('列出每个相关肌肉的名称作为来源', () => {
    const item = exerciseOverview(['achilles']).find(i => i.exercise === 'walking')!;
    const html = render(['achilles'], ['walking']);
    for (const ref of item.refs) {
      const m = MUSCLE_MAP[ref.muscle];
      expect(html).toContain(m.name.zh);
      for (const a of m.avoid.zh) expect(html).toContain(a);
    }
  });

  it('多部位共享的动作仍只出现一次，相关肌肉按 id 去重', () => {
    const regions = Object.keys(REGION_MAP).slice(0, 4);
    const items = exerciseOverview(regions);
    const html = render(regions, items.map(i => i.exercise));
    for (const item of items) {
      const anchor = `id="exercise-${item.exercise}"`;
      expect(html.split(anchor).length - 1).toBe(1);
      const muscles = new Set(item.refs.map(r => r.muscle).filter(id => MUSCLE_MAP[id].avoid.zh.length > 0));
      const section = html.split(anchor)[1].split('</details>')[0];
      expect(section.split('related-avoid').length - 1).toBe(muscles.size ? 1 : 0);
      for (const id of muscles) {
        for (const a of MUSCLE_MAP[id].avoid.zh) expect(section.split(a).length - 1).toBe(1);
      }
    }
  });
});
