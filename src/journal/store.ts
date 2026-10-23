// 存储层：业务逻辑只依赖 JournalStore 接口；IndexedDB 适配器只做读写，测试用内存适配器。
//
// - 数据库名带部署 scope（painmap-journal|<scope>）：IndexedDB 只按 origin 隔离、不按路径，
//   同 origin 下不同路径的实例（见 scripts/serve-subpath.mjs）数据互不可见。
// - Service Worker 使用 skipWaiting + clients.claim，新版本可能在旧标签页仍打开时升级数据库：
//   旧连接收到 versionchange 时立即关闭并通知界面提示刷新；升级被阻塞时提示关闭其他标签页。
// - SW 只清理 Cache Storage，从不碰 IndexedDB，升级不会误删用户数据。

import { RECORD_STORES, type JournalData, type Meta, type Profile, type RecordStore } from './types';

export const SCHEMA_VERSION = 1;
const DB_VERSION = 1;

export const emptyData = (): JournalData => ({ conditions: [], visits: [], conflicts: [], dailyLogs: [], rechecks: [], questions: [] });
export const emptyMeta = (): Meta => ({ schemaVersion: SCHEMA_VERSION, counters: { exports: 0, handoffsGenerated: 0, visitsSavedAsDraft: 0 } });

type AnyRecord = { id: string };

export interface JournalStore {
  load(): Promise<{ data: JournalData; meta: Meta }>;
  put<S extends RecordStore>(store: S, records: JournalData[S]): Promise<void>;
  putProfile(profile: Profile): Promise<void>;
  putMeta(meta: Meta): Promise<void>;
  /** 导入“全部替换”：在一个事务里清空并写入 */
  replaceAll(data: JournalData, meta: Meta): Promise<void>;
  clearAll(): Promise<void>;
}

// ===================== 内存适配器（测试 / 存储不可用时） =====================

export function memoryStore(initial?: { data?: JournalData; meta?: Meta }): JournalStore {
  let data = structuredClone(initial?.data ?? emptyData());
  let meta = structuredClone(initial?.meta ?? emptyMeta());
  const upsert = <T extends AnyRecord>(list: T[], recs: T[]) => [...list.filter(x => !recs.some(r => r.id === x.id)), ...recs];
  return {
    async load() {
      return { data: structuredClone(data), meta: structuredClone(meta) };
    },
    async put(store, records) {
      (data as unknown as Record<RecordStore, AnyRecord[]>)[store] = upsert((data as unknown as Record<RecordStore, AnyRecord[]>)[store], structuredClone(records) as AnyRecord[]);
    },
    async putProfile(p) {
      data.profile = structuredClone(p);
    },
    async putMeta(m) {
      meta = structuredClone(m);
    },
    async replaceAll(d, m) {
      data = structuredClone(d);
      meta = structuredClone(m);
    },
    async clearAll() {
      data = emptyData();
      meta = emptyMeta();
    },
  };
}

// ===================== IndexedDB 适配器 =====================

/** 部署 scope：页面所在目录（不含 hash / query），与 SW 注册的 scope './' 一致 */
export function deploymentScope(href: string): string {
  const u = new URL('./', href);
  return u.origin + u.pathname;
}

export const dbName = (scope: string) => `painmap-journal|${scope}`;

const req = <T>(r: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });

const done = (tx: IDBTransaction) =>
  new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error ?? new Error('transaction aborted'));
  });

export interface IdbEvents {
  /** 其他标签页里的新版本要升级数据库：本连接已关闭，需提示用户刷新 */
  onVersionChange?: () => void;
  /** 本页升级被其他标签页的旧连接阻塞 */
  onBlocked?: () => void;
}

export function openIdb(name: string, events: IdbEvents = {}, factory: IDBFactory = indexedDB): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const open = factory.open(name, DB_VERSION);
    open.onupgradeneeded = () => {
      const db = open.result;
      for (const s of RECORD_STORES) if (!db.objectStoreNames.contains(s)) db.createObjectStore(s, { keyPath: 'id' });
      if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
    };
    open.onblocked = () => events.onBlocked?.();
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      db.onversionchange = () => {
        db.close();
        events.onVersionChange?.();
      };
      resolve(db);
    };
  });
}

export function idbStore(db: IDBDatabase): JournalStore {
  const ALL = [...RECORD_STORES, 'kv'];
  return {
    async load() {
      const tx = db.transaction(ALL, 'readonly');
      const data = emptyData();
      // 先一次性发出全部请求再等待：await 之后事务可能已自动提交
      const kv = tx.objectStore('kv');
      const pending = Promise.all([Promise.all(RECORD_STORES.map(s => req(tx.objectStore(s).getAll()))), req(kv.get('profile')), req(kv.get('meta'))]);
      const [lists, profile, meta] = await pending;
      RECORD_STORES.forEach((s, i) => ((data as unknown as Record<RecordStore, unknown[]>)[s] = lists[i]));
      if (profile) data.profile = profile as Profile;
      return { data, meta: (meta as Meta) ?? emptyMeta() };
    },
    async put(store, records) {
      const tx = db.transaction(store, 'readwrite');
      (records as AnyRecord[]).forEach(r => tx.objectStore(store).put(r));
      await done(tx);
    },
    async putProfile(p) {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(p, 'profile');
      await done(tx);
    },
    async putMeta(m) {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(m, 'meta');
      await done(tx);
    },
    async replaceAll(data, meta) {
      const tx = db.transaction(ALL, 'readwrite');
      for (const s of ALL) tx.objectStore(s).clear();
      for (const s of RECORD_STORES) (data[s] as AnyRecord[]).forEach(r => tx.objectStore(s).put(r));
      if (data.profile) tx.objectStore('kv').put(data.profile, 'profile');
      tx.objectStore('kv').put(meta, 'meta');
      await done(tx);
    },
    async clearAll() {
      const tx = db.transaction(ALL, 'readwrite');
      for (const s of ALL) tx.objectStore(s).clear();
      await done(tx);
    },
  };
}

/** 申请持久化存储（降低被浏览器自动清除的概率）；不支持时返回 false */
export async function requestPersist(): Promise<boolean> {
  try {
    if (await navigator.storage?.persisted?.()) return true;
    return (await navigator.storage?.persist?.()) ?? false;
  } catch {
    return false;
  }
}
