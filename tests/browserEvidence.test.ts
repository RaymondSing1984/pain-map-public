import { describe, expect, it } from 'vitest';
import { browserCheckId, browserVerdict, type BrowserPageResult } from '../scripts/browser-evidence';
import type { Citation, WebSource } from '../src/data/types';

const src: WebSource = { kind: 'web', id: 'test', title: 'Test', publisher: 'Test', url: 'https://example.org/chapter/Recommendations' };
const cite: Citation = { support: 'direct', source: src.id, quote: 'A full quoted passage.', anchor: 'section-1' };
const now = Date.parse('2026-10-21T02:30:00Z');
const page = (): BrowserPageResult => ({
  source: src.id, url: src.url, checkedAt: '2026-10-21T02:20:00Z',
  checks: [{ id: browserCheckId(src, cite), quoteFound: true, anchorFound: true }],
});

describe('浏览器补核结果', () => {
  it('同页、同摘录、同锚点且新鲜的结果可用于补核，保留实际核对时间', () => {
    const p = page();
    expect(browserVerdict(src, cite, [p], now)).toEqual({ result: 'ok', checkedAt: p.checkedAt });
  });

  it('网页能打开，但摘录或锚点未匹配时仍失败', () => {
    for (const missing of ['quoteFound', 'anchorFound'] as const) {
      const p = page();
      p.checks[0][missing] = false;
      expect(browserVerdict(src, cite, [p], now)?.result).toBe('fail');
    }
  });

  it('来源、页面网址不匹配的结果不能使用', () => {
    for (const p of [{ ...page(), source: 'another' }, { ...page(), url: 'https://other.example.org/chapter/Recommendations' }, { ...page(), url: 'https://example.org/other' }])
      expect(browserVerdict(src, cite, [p], now)).toBeUndefined();
  });

  it('过期、未来或无效时间的结果不能使用', () => {
    for (const checkedAt of ['2026-10-19T02:20:00Z', '2026-10-22T02:20:00Z', 'invalid'])
      expect(browserVerdict(src, cite, [{ ...page(), checkedAt }], now)).toBeUndefined();
  });

  it('摘录、锚点或来源网址更新后，旧内容指纹不能继续提供通过结果', () => {
    expect(browserVerdict(src, { ...cite, quote: 'A different passage.' }, [page()], now)).toBeUndefined();
    expect(browserVerdict(src, { ...cite, anchor: 'section-2' }, [page()], now)).toBeUndefined();
    const changed = { ...src, url: `${src.url}?revision=2` };
    expect(browserVerdict(changed, cite, [{ ...page(), url: changed.url }], now)).toBeUndefined();
  });

  it('未导入结果或没有对应引用时，保持未核对状态', () => {
    expect(browserVerdict(src, cite, [], now)).toBeUndefined();
    expect(browserVerdict(src, cite, [{ ...page(), checks: [] }], now)).toBeUndefined();
  });
});
