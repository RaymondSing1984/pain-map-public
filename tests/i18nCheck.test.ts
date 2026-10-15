// 三语校验器自身的测试（对应 CLAUDE_FIX_HANDOFF.md P2：负例必须真正失败）
import { describe, expect, it } from 'vitest';
import { validateI18n } from './i18nCheck';

describe('validateI18n 负例', () => {
  it('缺少 ja', () => {
    expect(validateI18n({ zh: '中文', en: 'English' })).toEqual(['root: 缺少 ja']);
  });
  it('缺少 en', () => {
    expect(validateI18n({ zh: '中文', ja: '日本語' })).toEqual(['root: 缺少 en']);
  });
  it('空字符串（含仅空白）', () => {
    expect(validateI18n({ zh: '中文', en: '  ', ja: '日本語' })).toEqual(['root.en: 空字符串']);
  });
  it('字符串与列表类型不一致', () => {
    expect(validateI18n({ zh: ['a'], en: 'b', ja: ['c'] })[0]).toMatch(/类型不一致/);
  });
  it('列表中有非字符串元素', () => {
    expect(validateI18n({ zh: ['a'], en: [1], ja: ['c'] })).toEqual(['root.en[0]: 不是字符串']);
  });
  it('列表中有空字符串', () => {
    expect(validateI18n({ zh: ['a', ''], en: ['a', 'b'], ja: ['a', 'b'] })).toEqual(['root.zh[1]: 空字符串']);
  });
  it('列表长度不一致', () => {
    expect(validateI18n({ zh: ['a', 'b'], en: ['a'], ja: ['a', 'b'] })[0]).toMatch(/条目数不一致/);
  });
  it('空列表', () => {
    expect(validateI18n({ zh: [], en: [], ja: [] })).toEqual(['root: 存在空列表']);
  });
  it('多余的语言外键', () => {
    expect(validateI18n({ zh: 'a', en: 'b', ja: 'c', fr: 'd' })).toEqual(['root: 多余的键 fr']);
  });
  it('非字符串值', () => {
    expect(validateI18n({ zh: 1, en: 2, ja: 3 })[0]).toMatch(/必须是字符串或字符串列表/);
  });
  it('嵌套在业务对象 / 数组里的错误也能找到，并给出路径', () => {
    const data = [{ id: 'x', name: { zh: '中', en: 'en' }, list: [{ text: { zh: 'a', en: 'b', ja: '' } }] }];
    expect(validateI18n(data, 'data')).toEqual(['data[0].name: 缺少 ja', 'data[0].list[0].text.ja: 空字符串']);
  });
});

describe('validateI18n 正例', () => {
  it('完整的 L 与 LList 通过', () => {
    expect(validateI18n({ zh: '中', en: 'en', ja: '日' })).toEqual([]);
    expect(validateI18n({ zh: ['a', 'b'], en: ['a', 'b'], ja: ['a', 'b'] })).toEqual([]);
  });
  it('不含语言键的普通业务对象不会被误判', () => {
    expect(validateI18n({ id: 'm', latin: 'Musculus', showOn: ['a'], kind: 'stretch', n: 3 })).toEqual([]);
  });
});
