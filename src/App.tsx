// 外壳：顶栏（语言切换）、顶层导航、页脚与离线提示。
// 分诊流程在 triage/TriageFlow.tsx；康复模块和精细地图按需加载（不拖慢分诊首屏），构建产物会被预缓存插件自动收录。
// 两个模块切换时都保持挂载（隐藏而非卸载），分诊进行到一半切走再回来不会丢失。
import { Suspense, lazy, useEffect, useState } from 'react';
import { useLang } from './i18n';
import { UI } from './data/ui';
import { LANGS, type Lang } from './data/types';
import { TriageFlow } from './triage/TriageFlow';
import { JOURNAL_UI } from './journal/ui';
import { DETAIL_UI } from './detail/ui';
import { routeHash, useHashRoute } from './route';
import { useOfflineReady } from './useOfflineReady';
import { UpdatesPage } from './UpdatesPage';
import { UPDATES_UI } from './data/updates';

const JournalApp = lazy(() => import('./journal/JournalApp'));
const DetailApp = lazy(() => import('./detail/DetailApp'));

const LANG_NAMES: Record<Lang, string> = { zh: '中文', en: 'English', ja: '日本語' };

export default function App() {
  const { t, lang, setLang } = useLang();
  const route = useHashRoute();
  const offlineReady = useOfflineReady();
  const [journalLoaded, setJournalLoaded] = useState(route.top === 'journal');
  const [detailLoaded, setDetailLoaded] = useState(route.top === 'detail');
  useEffect(() => {
    if (route.top === 'journal') setJournalLoaded(true);
    if (route.top === 'detail') setDetailLoaded(true);
  }, [route.top]);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo" aria-hidden />
          <span>{t(UI.appName)}</span>
        </div>
        <div className="lang-switch" role="group" aria-label={t(UI.language)}>
          {LANGS.map(l => (
            <button key={l} className={l === lang ? 'on' : ''} aria-pressed={l === lang} onClick={() => setLang(l)}>
              {LANG_NAMES[l]}
            </button>
          ))}
        </div>
      </header>

      <nav className="top-nav" aria-label={t(UI.appName)}>
        <a href={routeHash('triage')} className={route.top === 'triage' ? 'on' : ''} aria-current={route.top === 'triage' ? 'page' : undefined}>
          {t(JOURNAL_UI.navTriage)}
        </a>
        <a href={routeHash('journal')} className={route.top === 'journal' ? 'on' : ''} aria-current={route.top === 'journal' ? 'page' : undefined}>
          {t(JOURNAL_UI.navJournal)}
          <span className="badge trial-badge">{t(JOURNAL_UI.trialBadge)}</span>
        </a>
        <a href={routeHash('detail', 'knee')} className={route.top === 'detail' ? 'on' : ''} aria-current={route.top === 'detail' ? 'page' : undefined}>
          {t(DETAIL_UI.navDetail)}
          <span className="badge trial-badge">{t(DETAIL_UI.trialBadge)}</span>
        </a>
        <a href={routeHash('updates')} className={route.top === 'updates' ? 'on' : ''} aria-current={route.top === 'updates' ? 'page' : undefined}>
          {t(UPDATES_UI.nav)}
        </a>
      </nav>

      <main>
        <div hidden={route.top !== 'triage'}>
          <TriageFlow />
        </div>
        {journalLoaded && (
          <div hidden={route.top !== 'journal'}>
            <Suspense fallback={<p className="muted">{t(JOURNAL_UI.loading)}</p>}>
              <JournalApp path={route.path} active={route.top === 'journal'} />
            </Suspense>
          </div>
        )}
        {detailLoaded && (
          <div hidden={route.top !== 'detail'}>
            <Suspense fallback={<p className="muted">{t(DETAIL_UI.loading)}</p>}>
              <DetailApp path={route.path} />
            </Suspense>
          </div>
        )}
        {route.top === 'updates' && <UpdatesPage />}
      </main>

      <footer className="footer">
        {offlineReady && <p className="offline-ready">✓ {t(UI.offlineReady)}</p>}
        {t(UI.footer)}
        <br />
        {t(UI.copyright)}
      </footer>
    </div>
  );
}
