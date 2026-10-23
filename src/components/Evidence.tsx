// 逐条证据：结论后的编号角标 + 可展开的出处清单（网页链接直达原文句子）。
import { useState, type ReactNode } from 'react';
import { useLang } from '../i18n';
import { UI } from '../data/ui';
import { useEvidence } from '../evidenceStore';
import type { Citation } from '../data/types';
import { citationUrl } from '../evidenceLink';

/** 一组结论共用连续编号：返回每条结论对应的编号区间 */
export function numberCitations(items: Citation[][]): { cites: Citation[]; marks: number[][] } {
  const cites: Citation[] = [];
  const marks = items.map(list => list.map(c => cites.push(c)));
  return { cites, marks };
}

export function useEvidencePanel() {
  const [open, setOpen] = useState(false);
  const jump = (id: string) => {
    setOpen(true);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  };
  return { open, setOpen, jump };
}

export function CiteMarks({ nums, prefix, onJump }: { nums: number[]; prefix: string; onJump: (id: string) => void }): ReactNode {
  const { t } = useLang();
  return (
    <sup className="cite-marks">
      {nums.map(k => (
        <a
          key={k}
          href={`#${prefix}-${k}`}
          className="cite-mark"
          aria-label={`${t(UI.citeMarkLabel)} ${k}`}
          onClick={e => { e.preventDefault(); onJump(`${prefix}-${k}`); }}
        >
          [{k}]
        </a>
      ))}
    </sup>
  );
}

function CitationEntry({ cite, id }: { cite: Citation; id: string }): ReactNode {
  const { t, lang } = useLang();
  const colon = lang === 'en' ? ': ' : '：';
  const sources = useEvidence()?.SOURCE_MAP;
  const src = cite.source ? sources?.[cite.source] : undefined;
  const url = src ? citationUrl(src, cite) : undefined;
  return (
    <li id={id} className={`evidence-item support-${cite.support}`}>
      <span className="evidence-badge">{t(UI.evidenceSupport[cite.support])}</span>
      {src?.kind === 'web' && (
        <a href={url} target="_blank" rel="noopener noreferrer" className="source-link" title={`${t(UI.sourceOpenLabel)}: ${url}`}>
          <span className="source-title">{src.publisher} — {src.title}</span>
          <span className="source-icon" aria-hidden="true"> ↗</span>
          <span className="sr-only"> ({t(UI.sourceOpenLabel)})</span>
        </a>
      )}
      {cite.locator && (
        <div className="evidence-meta">
          {t(UI.evidenceLocator)}{colon}{cite.locator}
        </div>
      )}
      {cite.quote && (
        <blockquote className="evidence-quote">
          {t(UI.evidenceQuote)}{colon}<span lang="en">“{cite.quote}”</span>
        </blockquote>
      )}
      {src?.kind === 'web' && src.access === 'botCheck' && <div className="evidence-meta">{t(UI.evidenceBotCheck)}</div>}
      {cite.note && <div className="evidence-note">{t(cite.note)}</div>}
    </li>
  );
}

export function EvidenceList({
  cites, prefix, title, panel,
}: { cites: Citation[]; prefix: string; title: string; panel: ReturnType<typeof useEvidencePanel> }): ReactNode {
  const { t } = useLang();
  return (
    <details className="sources evidence" open={panel.open} onToggle={e => panel.setOpen(e.currentTarget.open)}>
      <summary>{title} ({cites.length})</summary>
      <p className="evidence-hint">{t(UI.evidenceHint)}</p>
      <ol>
        {cites.map((c, i) => <CitationEntry key={i} cite={c} id={`${prefix}-${i + 1}`} />)}
      </ol>
    </details>
  );
}

type Bundle = NonNullable<ReturnType<typeof useEvidence>>;

/** 单段文字 + 句末角标 + 下方出处清单；出处数据未加载时只显示文字 */
export function CitedParagraph({
  text, pick, prefix, className,
}: { text: ReactNode; pick: (ev: Bundle) => Citation[] | undefined; prefix: string; className?: string }): ReactNode {
  const { t } = useLang();
  const ev = useEvidence();
  const panel = useEvidencePanel();
  const cites = ev ? pick(ev) : undefined;
  return (
    <>
      <p className={className}>
        {text}
        {cites && cites.length > 0 && <CiteMarks nums={cites.map((_, i) => i + 1)} prefix={prefix} onJump={panel.jump} />}
      </p>
      {cites && cites.length > 0 && <EvidenceList cites={cites} prefix={prefix} title={t(UI.evidenceTitle)} panel={panel} />}
    </>
  );
}

/** 列表逐条角标 + 列表末尾出处清单（同一清单内连续编号） */
export function CitedList({
  items, pick, prefix,
}: { items: string[]; pick: (ev: Bundle) => Citation[][] | undefined; prefix: string }): ReactNode {
  const { t } = useLang();
  const ev = useEvidence();
  const panel = useEvidencePanel();
  const groups = ev ? pick(ev) : undefined;
  const { cites, marks } = numberCitations(groups ?? []);
  return (
    <>
      <ul>
        {items.map((a, i) => (
          <li key={i}>
            {a}
            {groups && marks[i]?.length > 0 && <CiteMarks nums={marks[i]} prefix={prefix} onJump={panel.jump} />}
          </li>
        ))}
      </ul>
      {groups && <EvidenceList cites={cites} prefix={prefix} title={t(UI.evidenceTitle)} panel={panel} />}
    </>
  );
}
