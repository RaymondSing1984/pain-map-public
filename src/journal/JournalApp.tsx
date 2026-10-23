// “我的康复”入口：打开本机数据库、同意页、建档、子页面导航。
// 全部数据在启动时读入内存（数据量很小），每次修改先更新界面状态再写入存储。
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useLang } from '../i18n';
import type { L, Lang } from '../data/types';
import { routeHash } from '../route';
import { peekPendingDetail, peekPendingVisit } from '../detailHandoff';
import { JOURNAL_UI as J, fmt } from './ui';
import { backupAgeDays, currentCondition, localDate } from './logic';
import { dbName, deploymentScope, emptyData, emptyMeta, idbStore, memoryStore, openIdb, type JournalStore } from './store';
import type { JournalData, Meta, Profile, RecordStore } from './types';
import { Consent, ConditionSetup } from './Setup';
import { Today } from './Today';
import { CaseView } from './CaseView';
import { DetailImport } from './DetailImport';
import { VisitEditor } from './VisitEditor';
import { LogView } from './LogView';
import { Handoff } from './Handoff';
import { Settings } from './Settings';

export const CONSENT_VERSION = 1;

interface JournalApi {
  data: JournalData;
  meta: Meta;
  today: string;
  lang: Lang;
  t: (x: L) => string;
  put: <S extends RecordStore>(store: S, records: JournalData[S]) => Promise<void>;
  putProfile: (p: Profile) => Promise<void>;
  updateMeta: (change: (m: Meta) => Meta) => Promise<void>;
  replaceAll: (data: JournalData, meta: Meta) => Promise<void>;
  clearAll: () => Promise<void>;
  now: () => string;
}

const Ctx = createContext<JournalApi | null>(null);

export function useJournal(): JournalApi {
  const c = useContext(Ctx);
  if (!c) throw new Error('useJournal must be used inside JournalApp');
  return c;
}

type Status = 'loading' | 'ready' | 'memoryOnly';

export default function JournalApp({ path, active }: { path: string[]; active: boolean }) {
  const { t, lang } = useLang();
  const [status, setStatus] = useState<Status>('loading');
  const [data, setData] = useState<JournalData>(emptyData);
  const [meta, setMeta] = useState<Meta>(emptyMeta);
  const [versionChanged, setVersionChanged] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const storeRef = useRef<JournalStore>(memoryStore());
  const metaRef = useRef<Meta>(meta);
  // “今天”在页面重新可见时刷新（跨过午夜后不必刷新页面）
  const [today, setToday] = useState(() => localDate());

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let store: JournalStore;
      let st: Status = 'ready';
      try {
        const db = await openIdb(dbName(deploymentScope(window.location.href)), {
          onVersionChange: () => setVersionChanged(true),
          onBlocked: () => setBlocked(true),
        });
        store = idbStore(db);
        await store.load();
      } catch {
        store = memoryStore();
        st = 'memoryOnly';
      }
      const loaded = await store.load();
      if (cancelled) return;
      storeRef.current = store;
      setData(loaded.data);
      metaRef.current = loaded.meta;
      setMeta(loaded.meta);
      setBlocked(false);
      setStatus(st);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onVisible = () => document.visibilityState === 'visible' && setToday(localDate());
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);
  useEffect(() => {
    if (active) setToday(localDate());
  }, [active]);

  const guard = useCallback(async (op: () => Promise<void>) => {
    try {
      await op();
    } catch {
      setSaveError(true);
    }
  }, []);

  const api = useMemo<JournalApi>(
    () => ({
      data,
      meta,
      today,
      lang,
      t,
      now: () => new Date().toISOString(),
      put: async (store, records) => {
        setData(d => {
          const list = d[store] as { id: string }[];
          return { ...d, [store]: [...list.filter(x => !(records as { id: string }[]).some(r => r.id === x.id)), ...records] };
        });
        await guard(() => storeRef.current.put(store, records));
      },
      putProfile: async p => {
        setData(d => ({ ...d, profile: p }));
        await guard(() => storeRef.current.putProfile(p));
      },
      updateMeta: async change => {
        // 用 ref 取最新值：同一事件里连续多次更新也不会互相覆盖
        const next = change(metaRef.current);
        metaRef.current = next;
        setMeta(next);
        await guard(() => storeRef.current.putMeta(next));
      },
      replaceAll: async (d, m) => {
        setData(d);
        metaRef.current = m;
        setMeta(m);
        await guard(() => storeRef.current.replaceAll(d, m));
      },
      clearAll: async () => {
        setData(emptyData());
        metaRef.current = emptyMeta();
        setMeta(metaRef.current);
        await guard(() => storeRef.current.clearAll());
      },
    }),
    [data, meta, today, lang, t, guard]
  );

  if (status === 'loading') return <p className="muted">{t(J.loading)}</p>;

  const consented = (data.profile?.consent?.version ?? 0) >= CONSENT_VERSION;
  const condition = currentCondition(data);
  // 就诊录入页真正显示时才算到了（未同意或未建档时，地址虽是 visit 也还在设置页）
  const onVisitEditor = consented && !!condition && path[0] === 'visit';

  const banners = (
    <>
      {versionChanged && (
        <div className="alert urgent" role="alert">
          <p>{t(J.versionChanged)}</p>
          <button className="btn" onClick={() => window.location.reload()}>
            {t(J.reload)}
          </button>
        </div>
      )}
      {blocked && <p className="notice" role="alert">{t(J.blocked)}</p>}
      {saveError && <p className="notice" role="alert">{t(J.saveFailed)}</p>}
      {status === 'memoryOnly' && <p className="notice" role="status">{t(J.storageUnavailable)}</p>}
      {peekPendingDetail() && path[0] !== 'detail-import' && (
        <p className="notice" role="status">
          <a href={routeHash('journal', 'detail-import')}>{t(J.detailPending)}</a>
        </p>
      )}
      {peekPendingVisit() && !onVisitEditor && (
        <p className="notice" role="status">
          <a href={routeHash('journal', 'visit', 'new')}>{t(J.visitPending)}</a>
        </p>
      )}
    </>
  );

  let page: ReactNode;
  if (!consented) page = <Consent />;
  else if (!condition) page = <ConditionSetup />;
  else {
    const [sub, arg] = path;
    if (sub === 'visit') page = <VisitEditor key={arg ?? 'new'} condition={condition} visitId={arg && arg !== 'new' ? arg : undefined} />;
    else if (sub === 'case') page = <CaseView condition={condition} />;
    else if (sub === 'log') page = <LogView condition={condition} />;
    else if (sub === 'handoff') page = <Handoff condition={condition} />;
    else if (sub === 'settings') page = <Settings />;
    else if (sub === 'detail-import') page = <DetailImport condition={condition} />;
    else page = <Today condition={condition} />;
  }
  const current = path[0] ?? 'today';

  return (
    <Ctx.Provider value={api}>
      <div className={`journal${versionChanged ? ' frozen' : ''}`}>
        {banners}
        {consented && condition && (
          <>
            <nav className="journal-tabs">
              {(
                [
                  ['today', J.tabToday],
                  ['case', J.tabCase],
                  ['log', J.tabLog],
                  ['handoff', J.tabHandoff],
                  ['settings', J.tabSettings],
                ] as const
              ).map(([id, label]) => (
                <a key={id} href={routeHash('journal', id)} className={current === id || (id === 'case' && current === 'visit') ? 'on' : ''} aria-current={current === id ? 'page' : undefined}>
                  {t(label)}
                </a>
              ))}
            </nav>
            <BackupLine />
          </>
        )}
        {page}
      </div>
    </Ctx.Provider>
  );
}

/** 首页常驻“上次备份：N 天前”（唯一保留的非安全类主动提示，设计文档 10.2） */
function BackupLine() {
  const { meta, today, t } = useJournal();
  const age = backupAgeDays(meta, today);
  const text = age === null ? t(J.backupNever) : age === 0 ? t(J.backupToday) : fmt(t(J.backupAge), { n: age });
  return (
    <p className={`backup-line${age === null || age > 7 ? ' stale' : ''}`}>
      {text} · <a href={routeHash('journal', 'settings')}>{t(J.exportBtn)}</a>
    </p>
  );
}
