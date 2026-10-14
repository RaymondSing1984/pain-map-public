import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { LANGS, type L, type Lang, type LList } from './data/types';

const STORAGE_KEY = 'painmap.lang';
const HTML_LANG: Record<Lang, string> = { zh: 'zh-CN', en: 'en', ja: 'ja' };
const TITLE: Record<Lang, string> = { zh: '疼痛地图', en: 'Pain Map', ja: '痛みマップ' };

function detect(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && (LANGS as string[]).includes(saved)) return saved as Lang;
  } catch {
    /* 隐私模式等情况下 localStorage 不可用，忽略 */
  }
  const nav = (navigator.languages?.[0] ?? navigator.language ?? 'en').toLowerCase();
  if (nav.startsWith('zh')) return 'zh';
  if (nav.startsWith('ja')) return 'ja';
  return 'en';
}

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (x: L) => string;
  tl: (x: LList) => string[];
}

const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detect);

  useEffect(() => {
    // lang 属性决定中日文字形（同一汉字在中/日字体中写法不同）
    document.documentElement.lang = HTML_LANG[lang];
    document.title = TITLE[lang];
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  };

  const value: Ctx = { lang, setLang, t: x => x[lang], tl: x => x[lang] };
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
