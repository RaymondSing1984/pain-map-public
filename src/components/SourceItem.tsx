import type { ReactNode } from 'react';

export interface ParsedSource {
  title: string;
  url?: string;
}

/**
 * 解析来源字符串，提取权威指南名称及可直接打开的原文 URL
 */
export function parseSource(source: string): ParsedSource {
  const match = source.match(/https?:\/\/[^\s]+/);
  if (!match) {
    return { title: source };
  }
  const url = match[0];
  let title = source.replace(url, '').trim();
  title = title.replace(/[\s—–-]+$/, '').trim();
  if (!title) {
    title = url;
  }
  return { title, url };
}

/**
 * 来源条目组件：当包含权威原文 URL 时，渲染为可直接点击新标签打开的外链
 */
export function SourceItem({ source, openLabel }: { source: string; openLabel: string }): ReactNode {
  const { title, url } = parseSource(source);
  return (
    <li className="source-item">
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="source-link"
          title={`${openLabel}: ${url}`}
        >
          <span className="source-title">{title}</span>
          <span className="source-icon" aria-hidden="true"> ↗</span>
          <span className="sr-only"> ({openLabel})</span>
        </a>
      ) : (
        <span className="source-title">{title}</span>
      )}
    </li>
  );
}
