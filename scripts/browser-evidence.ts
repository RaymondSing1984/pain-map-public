// 正常浏览器对脚本受阻页面的逐条 DOM 核对结果；不保存整页原文或浏览器凭据。
import { createHash } from 'node:crypto';
import type { Citation, WebSource } from '../src/data/types';

export interface BrowserPageResult {
  source: string;
  url: string;
  checkedAt: string;
  checks: { id: string; quoteFound: boolean; anchorFound: boolean }[];
}

/** 绑定来源网址、完整摘录和锚点；数据修改后旧结果不能继续充当核对证据。 */
export function browserCheckId(src: WebSource, cite: Citation): string {
  return createHash('sha256').update(JSON.stringify([src.url, cite.quote ?? '', cite.anchor ?? ''])).digest('hex');
}

function pageUrl(url: string): string {
  const parsed = new URL(url);
  return `${parsed.origin}${parsed.pathname.replace(/\/$/, '').toLowerCase()}${parsed.search}`;
}

/** 只接受同一页面、24 小时内的结果。网页可打开本身不代表摘录和锚点匹配。 */
export function browserVerdict(src: WebSource, cite: Citation, pages: BrowserPageResult[], now = Date.now()): { result: 'ok' | 'fail'; checkedAt: string } | undefined {
  const id = browserCheckId(src, cite);
  for (const page of pages) {
    if (page.source !== src.id) continue;
    const age = now - Date.parse(page.checkedAt);
    if (!Number.isFinite(age) || age < 0 || age > 24 * 60 * 60 * 1000) continue;
    try { if (pageUrl(page.url) !== pageUrl(src.url)) continue; } catch { continue; }
    const result = page.checks.find(check => check.id === id);
    if (!result) continue;
    return { result: (!cite.quote || result.quoteFound === true) && (!cite.anchor || result.anchorFound === true) ? 'ok' : 'fail', checkedAt: page.checkedAt };
  }
}
