// 外壳拆分后的冒烟测试：分诊流程仍能独立渲染（行为未变由原有分诊测试保证），共用的警报组件输出不变。
import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('../src/i18n', () => ({
  useLang: () => ({ lang: 'zh', setLang: () => undefined, t: (v: { zh: string }) => v.zh, tl: (v: { zh: string[] }) => v.zh }),
}));

import { TriageFlow } from '../src/triage/TriageFlow';
import { FlagAlert, topLevel } from '../src/components/FlagAlert';
import { UI } from '../src/data/ui';
import { parseHash, routeHash } from '../src/route';

describe('外壳拆分', () => {
  it('分诊流程渲染免责声明开场页', () => {
    const html = renderToStaticMarkup(<TriageFlow />);
    expect(html).toContain(UI.disclaimerTitle.zh);
    expect(html).toContain(UI.agree.zh);
  });

  it('FlagAlert：简版只提示急救与当天就医；完整版含尽快就医', () => {
    expect(renderToStaticMarkup(<FlagAlert level="emergency" inline />)).toContain(UI.alertEmergencyTitle.zh);
    expect(renderToStaticMarkup(<FlagAlert level="sameDay" inline />)).toContain(UI.alertSameDayInline.zh);
    expect(renderToStaticMarkup(<FlagAlert level="urgent" inline />)).toBe('');
    expect(renderToStaticMarkup(<FlagAlert level="urgent" />)).toContain(UI.alertUrgentTitle.zh);
    expect(renderToStaticMarkup(<FlagAlert level={null} />)).toBe('');
    expect(topLevel(['urgent', 'sameDay'])).toBe('sameDay');
    expect(topLevel([])).toBeNull();
  });

  it('hash 路由解析', () => {
    expect(parseHash('#/journal/visit/new')).toEqual({ top: 'journal', path: ['visit', 'new'] });
    expect(parseHash('#/triage')).toEqual({ top: 'triage', path: [] });
    expect(parseHash('')).toBeNull();
    expect(routeHash('journal', 'today')).toBe('#/journal/today');
  });
});
