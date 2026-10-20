// 证据链接：把来源 URL、锚点和原文摘录拼成可直接滚动到该句的链接。
// 文本片段（#:~:text=）由 Chrome、Edge、Safari、Firefox 新版支持；不支持的浏览器会忽略它，
// 仍停在锚点或页首，界面同时显示定位文字和摘录，便于手动查找。
import type { Citation, EvidenceSource } from './data/types';

/** 文本片段参数的编码：除 encodeURIComponent 外，还需编码 - , & 等片段语法字符 */
export function encodeTextFragment(s: string): string {
  return encodeURIComponent(s).replace(/[-!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
}

/** 较长的摘录改用 “开头,结尾” 形式，降低页面细微改动导致匹配失败的概率 */
export function textDirective(quote: string): string {
  const words = quote.trim().split(/\s+/);
  if (words.length <= 12) return encodeTextFragment(words.join(' '));
  return `${encodeTextFragment(words.slice(0, 6).join(' '))},${encodeTextFragment(words.slice(-4).join(' '))}`;
}

export function citationUrl(source: EvidenceSource, cite: Pick<Citation, 'anchor' | 'quote'>): string | undefined {
  if (source.kind !== 'web') return undefined;
  const base = source.url.split('#')[0];
  let frag = cite.anchor ?? '';
  if (cite.quote) frag += `:~:text=${textDirective(cite.quote)}`;
  return frag ? `${base}#${frag}` : base;
}
