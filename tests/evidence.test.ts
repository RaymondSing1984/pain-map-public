import { describe, expect, it } from 'vitest';
import { GUIDANCE } from '../src/data/guidance';
import { GUIDANCE_EVIDENCE, MED_SAFETY_EVIDENCE, SOURCES, SOURCE_MAP } from '../src/data/evidence';
import type { Citation } from '../src/data/types';
import { citationUrl, encodeTextFragment, textDirective } from '../src/evidenceLink';
import { numberCitations } from '../src/components/Evidence';
import { validateI18n } from './i18nCheck';

const allCites: [string, Citation][] = [
  ...Object.entries(GUIDANCE_EVIDENCE).flatMap(([g, items]) => items.flatMap((list, i) => list.map(c => [`${g}#${i + 1}`, c] as [string, Citation]))),
  ...MED_SAFETY_EVIDENCE.flatMap((claim, i) => claim.cites.map(c => [`medSafety#${i + 1}`, c] as [string, Citation])),
];

describe('逐条证据溯源：结构', () => {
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
      if (src!.kind === 'book') {
        expect(c.book?.chapter && c.book.section && c.book.item, `${where} 书籍须精确到 章/节/段落或表格行`).toBeTruthy();
        expect(c.quote, `${where} 书籍须附段首原句`).toBeTruthy();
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

  it('书籍来源著录完整（版次、出版社、年份、ISBN）', () => {
    for (const s of SOURCES) {
      if (s.kind !== 'book') continue;
      expect(s.edition && s.publisher && s.year && s.authors, s.id).toBeTruthy();
      expect(s.isbn.replace(/-/g, ''), s.id).toMatch(/^97[89]\d{10}$/);
    }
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

  it('锚点与文本片段组合，书籍不生成链接', () => {
    const url = citationUrl(SOURCE_MAP['nice-cg150'], { anchor: 'cg150-1_2_7', quote: 'on 15 days per month or more' });
    expect(url).toBe('https://www.nice.org.uk/guidance/cg150/chapter/recommendations#cg150-1_2_7:~:text=on%2015%20days%20per%20month%20or%20more');
    expect(citationUrl(SOURCE_MAP['acsm-getp-12'], { quote: 'x' })).toBeUndefined();
  });

  it('同一卡片内编号连续', () => {
    const c: Citation = { support: 'none', note: { zh: 'a', en: 'a', ja: 'a' } };
    expect(numberCitations([[c, c], [c], [c, c]]).marks).toEqual([[1, 2], [3], [4, 5]]);
  });
});
