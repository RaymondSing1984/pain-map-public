// 交接单：选时间范围与输出语言 → 预览一页 A4 → 打印 / 存为 PDF，或复制纯文本。
// 打印版与纯文本共用 handoffText 的输出，保证两者内容一致。不提示“该生成交接单了”（10.2）。
import { useState } from 'react';
import { LANGS, type Lang } from '../data/types';
import { useJournal } from './JournalApp';
import { JOURNAL_UI as J } from './ui';
import { computeHandoff, defaultHandoffRange } from './logic';
import { handoffText } from './handoffText';
import type { Condition } from './types';

const LANG_NAMES: Record<Lang, string> = { zh: '中文', en: 'English', ja: '日本語' };

export function Handoff({ condition }: { condition: Condition }) {
  const { data, today, t, updateMeta } = useJournal();
  const [range, setRange] = useState(() => defaultHandoffRange(data, condition.id, today));
  const [lang, setLang] = useState<Lang>(data.profile?.handoffLang ?? 'zh');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const from = range.from <= range.to ? range.from : range.to;
  const h = computeHandoff(data, condition, { from, to: range.to }, today);
  const textOut = handoffText(h, condition, data.profile, lang, today, data);
  const count = () => updateMeta(m => ({ ...m, counters: { ...m.counters, handoffsGenerated: m.counters.handoffsGenerated + 1 } }));

  const print = () => {
    count();
    window.print();
  };
  const copy = async () => {
    count();
    try {
      await navigator.clipboard.writeText(textOut);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    setTimeout(() => setCopyState('idle'), 2500);
  };

  return (
    <div className="handoff">
      <section className="card handoff-controls">
        <div className="grid2">
          <label className="field">
            <span>{t(J.handoffRange)}</span>
            <span className="row">
              <input type="date" value={range.from} max={today} onChange={e => e.target.value && setRange(r => ({ ...r, from: e.target.value }))} />
              –
              <input type="date" value={range.to} max={today} onChange={e => e.target.value && setRange(r => ({ ...r, to: e.target.value }))} />
            </span>
          </label>
          <label className="field">
            <span>{t(J.handoffLang)}</span>
            <select value={lang} onChange={e => setLang(e.target.value as Lang)}>
              {LANGS.map(l => (
                <option key={l} value={l}>
                  {LANG_NAMES[l]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="row">
          <button className="btn primary" onClick={print}>
            {t(J.print)}
          </button>
          <button className="btn" onClick={copy}>
            {copyState === 'copied' ? `✓ ${t(J.copied)}` : t(J.copyText)}
          </button>
        </div>
        {copyState === 'failed' && <p className="notice">{t(J.copyFailed)}</p>}
        <p className="muted small">{t(J.handoffHint)}</p>
      </section>

      <article className="handoff-sheet" lang={lang === 'zh' ? 'zh-CN' : lang}>
        <SheetBody text={textOut} />
      </article>
    </div>
  );
}

/** 把纯文本交接单渲染成打印版：第 1 行标题、第 2 行免责声明、“■ ”开头为小节、“- ”开头为条目 */
function SheetBody({ text }: { text: string }) {
  const lines = text.split('\n');
  const out: JSX.Element[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={`ul-${out.length}`}>{list.map((x, i) => <li key={i}>{x}</li>)}</ul>);
    list = [];
  };
  lines.forEach((line, i) => {
    if (line.startsWith('- ')) return list.push(line.slice(2));
    if (line.startsWith('  ') && list.length) {
      list[list.length - 1] += `\n${line.trim()}`;
      return;
    }
    flush();
    if (!line) return;
    if (i === 0) out.push(<h2 key={i}>{line}</h2>);
    else if (i === 1) out.push(<p key={i} className="sheet-disclaimer">{line}</p>);
    else if (line.startsWith('■ ')) out.push(<h3 key={i}>{line.slice(2)}</h3>);
    else out.push(<p key={i}>{line}</p>);
  });
  flush();
  return <>{out}</>;
}
