import { useState } from 'react';
import { useLang } from '../i18n';
import { UI } from '../data/ui';
import { modelsFor } from '../data/prompt';

export function PromptPanel({ prompt }: { prompt: string }) {
  const { t, lang } = useLang();
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setState('ok');
    } catch {
      // 旧浏览器 / 非安全上下文：退回到选中文本
      const ta = document.getElementById('ai-prompt') as HTMLTextAreaElement | null;
      ta?.select();
      const ok = document.execCommand?.('copy');
      setState(ok ? 'ok' : 'fail');
    }
    setTimeout(() => setState('idle'), 2500);
  };

  return (
    <section className="card prompt-panel">
      <h3>{t(UI.aiTitle)}</h3>
      <p className="muted">{t(UI.aiIntro)}</p>
      <textarea id="ai-prompt" readOnly value={prompt} rows={12} onFocus={e => e.currentTarget.select()} />
      <div className="row">
        <button className="btn primary" onClick={copy}>
          {t(UI.copy)}
        </button>
        <span className="copy-state" role="status">
          {state === 'ok' ? t(UI.copied) : state === 'fail' ? t(UI.copyFailed) : ''}
        </span>
      </div>
      <h4>{t(UI.modelsTitle)}</h4>
      <ul className="models">
        {modelsFor(lang).map(m => (
          <li key={m.name}>
            <a href={m.url} target="_blank" rel="noopener noreferrer">
              {m.name}
            </a>
            <span className="muted"> — {m.note[lang]}</span>
          </li>
        ))}
      </ul>
      <p className="muted small">{t(UI.modelsNote)}</p>
    </section>
  );
}
