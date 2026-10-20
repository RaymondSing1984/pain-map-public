// 证据清单渲染：网页条目带直达原句的外链，书籍条目显示章节段落与 ISBN、不生成链接。
import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('../src/i18n', () => ({
  useLang: () => ({ lang: 'zh', setLang: () => undefined, t: (v: { zh: string }) => v.zh, tl: (v: { zh: string[] }) => v.zh }),
}));

import { CiteMarks, EvidenceList, numberCitations } from '../src/components/Evidence';
import { GUIDANCE_EVIDENCE } from '../src/data/evidence';
import { UI } from '../src/data/ui';

const panel = { open: true, setOpen: () => undefined, jump: () => undefined };

describe('证据清单渲染', () => {
  const { cites, marks } = numberCitations(GUIDANCE_EVIDENCE.chestAbdomen);
  const html = renderToStaticMarkup(<EvidenceList cites={cites} prefix="ev-chestAbdomen" title="t" panel={panel} />);

  it('书籍条目：章 › 节 › 表格行、段首原句、ISBN，且没有外链', () => {
    expect(html).toContain('Chapter 2 Preparticipation Evaluation › Exercise Preparticipation Health Screening');
    expect(html).toContain('Table 2.1');
    expect(html).toContain('ISBN 978-1-9752-1920-8');
    expect(html).toContain(UI.evidenceBook.zh);
    const bookItem = html.split('<li').find(s => s.includes('ISBN'))!;
    expect(bookItem).not.toContain('href=');
  });

  it('网页条目：新标签页打开并带文本片段', () => {
    expect(html).toContain('href="https://www.nhs.uk/conditions/chest-pain/#:~:text=');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it('每条结论的角标指向同卡片内的条目 id', () => {
    const sup = renderToStaticMarkup(<CiteMarks nums={marks[1]} prefix="ev-chestAbdomen" onJump={() => undefined} />);
    for (const k of marks[1]) {
      expect(sup).toContain(`href="#ev-chestAbdomen-${k}"`);
      expect(html).toContain(`id="ev-chestAbdomen-${k}"`);
    }
  });
});
