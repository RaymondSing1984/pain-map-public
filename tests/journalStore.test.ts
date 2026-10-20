// 存储层：IndexedDB 适配器（fake-indexeddb）读写、全部替换、按部署路径隔离、版本升级时旧连接关闭。
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { dbName, deploymentScope, emptyMeta, idbStore, memoryStore, openIdb } from '../src/journal/store';
import type { Condition, JournalData } from '../src/journal/types';

const cond = (id: string): Condition => ({
  id,
  createdAt: '2026-10-20T00:00:00.000Z',
  updatedAt: '2026-10-20T00:00:00.000Z',
  title: { text: id },
  regionIds: [],
  status: 'active',
});
let n = 0;
const fresh = () => `test-db-${++n}`;

describe('deploymentScope', () => {
  it('取页面所在目录，忽略 hash 与 query', () => {
    expect(deploymentScope('https://a.github.io/pain-map/index.html?x=1#/journal/today')).toBe('https://a.github.io/pain-map/');
    expect(deploymentScope('https://a.github.io/pain-map/#/journal')).toBe('https://a.github.io/pain-map/');
    expect(dbName('https://a.github.io/other/')).not.toBe(dbName('https://a.github.io/pain-map/'));
  });
});

describe('IndexedDB 适配器', () => {
  it('写入后重新打开仍能读到；put 按 id 覆盖', async () => {
    const name = fresh();
    const s1 = idbStore(await openIdb(name));
    await s1.put('conditions', [cond('a'), cond('b')]);
    await s1.put('conditions', [{ ...cond('a'), title: { text: 'A2' } }]);
    await s1.putMeta({ ...emptyMeta(), lastExportAt: 'x' });
    await s1.putProfile({ id: 'p', createdAt: 'c', updatedAt: 'u', handoffLang: 'ja' });
    const { data, meta } = await idbStore(await openIdb(name)).load();
    expect(data.conditions.map(c => c.title.text).sort()).toEqual(['A2', 'b']);
    expect(meta.lastExportAt).toBe('x');
    expect(data.profile?.handoffLang).toBe('ja');
  });

  it('replaceAll 清空旧数据后写入；clearAll 全部清除', async () => {
    const s = idbStore(await openIdb(fresh()));
    await s.put('conditions', [cond('old')]);
    const next: JournalData = { conditions: [cond('new')], visits: [], conflicts: [], dailyLogs: [], rechecks: [], questions: [] };
    await s.replaceAll(next, emptyMeta());
    expect((await s.load()).data.conditions.map(c => c.id)).toEqual(['new']);
    await s.clearAll();
    const after = await s.load();
    expect(after.data.conditions).toEqual([]);
    expect(after.data.profile).toBeUndefined();
  });

  it('不同部署路径（不同库名）数据互不可见', async () => {
    const a = idbStore(await openIdb(dbName('https://x.test/pain-map/')));
    const b = idbStore(await openIdb(dbName('https://x.test/other/')));
    await a.put('conditions', [cond('only-a')]);
    expect((await b.load()).data.conditions).toEqual([]);
  });

  it('其他标签页升级数据库时，本连接立即关闭并通知界面', async () => {
    const name = fresh();
    let notified = false;
    await openIdb(name, { onVersionChange: () => (notified = true) });
    await new Promise<void>((resolve, reject) => {
      const r = indexedDB.open(name, 2);
      r.onsuccess = () => {
        r.result.close();
        resolve();
      };
      r.onerror = () => reject(r.error);
    });
    expect(notified).toBe(true);
  });
});

describe('内存适配器', () => {
  it('与 IndexedDB 适配器行为一致（读出的是副本）', async () => {
    const s = memoryStore();
    await s.put('conditions', [cond('a')]);
    const first = await s.load();
    first.data.conditions.push(cond('mutated'));
    expect((await s.load()).data.conditions.map(c => c.id)).toEqual(['a']);
  });
});
