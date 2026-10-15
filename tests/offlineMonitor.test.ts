// 离线提示监控器的事件顺序 / 竞态测试（对应 docs/audits/AUDIT_ROUND4.md R4-02）。
// 用可控的 Promise 精确安排“查询发出 → Worker 切换 → 旧回复晚到”等顺序。
import { describe, expect, it } from 'vitest';
import { createOfflineMonitor, type MonitorEnv, type RegistrationLike, type WorkerLike } from '../src/offlineMonitor';
import type { OfflineStatus } from '../src/sw/logic';

const OK: OfflineStatus = { version: 'v1', complete: true, missing: 0, pageCovered: true };
const flush = async () => {
  for (let i = 0; i < 20; i++) await Promise.resolve();
};

class FakeWorker implements WorkerLike {
  listeners = new Set<() => void>();
  constructor(public name: string) {}
  addEventListener(_: 'statechange', cb: () => void) {
    this.listeners.add(cb);
  }
  removeEventListener(_: 'statechange', cb: () => void) {
    this.listeners.delete(cb);
  }
  fireStateChange() {
    this.listeners.forEach(cb => cb());
  }
}

class FakeRegistration implements RegistrationLike {
  active: FakeWorker | null;
  installing: FakeWorker | null = null;
  waiting: FakeWorker | null = null;
  updateListeners = new Set<() => void>();
  constructor(active: FakeWorker) {
    this.active = active;
  }
  addEventListener(_: 'updatefound', cb: () => void) {
    this.updateListeners.add(cb);
  }
  removeEventListener(_: 'updatefound', cb: () => void) {
    this.updateListeners.delete(cb);
  }
  fireUpdateFound() {
    this.updateListeners.forEach(cb => cb());
  }
}

function setup(reg: FakeRegistration) {
  const queries: { worker: FakeWorker; resolve: (s: OfflineStatus | null) => void }[] = [];
  const timers = new Map<number, () => void>();
  let nextTimer = 0;
  const handlers = { controllerchange: new Set<() => void>(), online: new Set<() => void>(), visible: new Set<() => void>() };
  const sub = (set: Set<() => void>) => (cb: () => void) => {
    set.add(cb);
    return () => set.delete(cb);
  };
  const env: MonitorEnv = {
    ready: async () => reg,
    getRegistration: async () => reg,
    query: worker => new Promise(resolve => queries.push({ worker: worker as FakeWorker, resolve })),
    setTimeout: fn => {
      timers.set(++nextTimer, fn);
      return nextTimer;
    },
    clearTimeout: id => void timers.delete(id as number),
    onControllerChange: sub(handlers.controllerchange),
    onOnline: sub(handlers.online),
    onVisible: sub(handlers.visible),
  };
  const states: boolean[] = [];
  let ready = false;
  const monitor = createOfflineMonitor(env, v => {
    ready = v;
    states.push(v);
  });
  return {
    monitor,
    queries,
    timers,
    handlers,
    states,
    get ready() {
      return ready;
    },
    fire: (name: keyof typeof handlers) => handlers[name].forEach(cb => cb()),
    runTimers: () => {
      const fns = [...timers.values()];
      timers.clear();
      fns.forEach(fn => fn());
    },
  };
}

describe('正常流程', () => {
  it('查询完整 → 显示，且不安排重试', async () => {
    const reg = new FakeRegistration(new FakeWorker('v1'));
    const t = setup(reg);
    t.monitor.start();
    await flush();
    expect(t.queries).toHaveLength(1);
    t.queries[0].resolve(OK);
    await flush();
    expect(t.ready).toBe(true);
    expect(t.timers.size).toBe(0);
  });

  it('Worker 未回应 → 不显示并安排重试；重试成功后显示', async () => {
    const reg = new FakeRegistration(new FakeWorker('v1'));
    const t = setup(reg);
    t.monitor.start();
    await flush();
    t.queries[0].resolve(null);
    await flush();
    expect(t.ready).toBe(false);
    expect(t.timers.size).toBe(1);
    t.runTimers();
    await flush();
    t.queries[1].resolve(OK);
    await flush();
    expect(t.ready).toBe(true);
  });

  it('第一次查询之前就已绑定 updatefound 监听', async () => {
    const reg = new FakeRegistration(new FakeWorker('v1'));
    const t = setup(reg);
    t.monitor.start();
    await flush();
    expect(t.queries).toHaveLength(1);
    expect(reg.updateListeners.size).toBe(1);
  });
});

describe('R4-02：查询期间 Worker 切换', () => {
  it('Codex 复现顺序：v1 查询中 → v2 激活 + controllerchange → v1 旧回复晚到 → 不显示，并查询 v2', async () => {
    const v1 = new FakeWorker('v1');
    const v2 = new FakeWorker('v2');
    const reg = new FakeRegistration(v1);
    const t = setup(reg);
    t.monitor.start();
    await flush();
    expect(t.queries.map(q => q.worker.name)).toEqual(['v1']);

    reg.active = v2;
    t.fire('controllerchange');
    await flush();
    expect(t.ready).toBe(false);

    t.queries[0].resolve(OK); // 旧回复晚到
    await flush();
    expect(t.ready).toBe(false);
    expect(t.states).not.toContain(true);
    expect(t.queries.map(q => q.worker.name)).toEqual(['v1', 'v2']); // 重查请求没有被丢弃

    // v2 报告当前页面资源不属于它（页面是旧版本）→ 仍不显示，并安排重试
    t.queries[1].resolve({ ...OK, version: 'v2', pageCovered: false });
    await flush();
    expect(t.ready).toBe(false);
    expect(t.timers.size).toBe(1);
  });

  it('同一 Worker 回复，但查询期间注册上出现了等待中的新版本 → 回复无效', async () => {
    const reg = new FakeRegistration(new FakeWorker('v1'));
    const t = setup(reg);
    t.monitor.start();
    await flush();
    reg.waiting = new FakeWorker('v2');
    t.queries[0].resolve(OK);
    await flush();
    expect(t.ready).toBe(false);
  });

  it('查询期间 updatefound：立即隐藏，旧回复不能覆盖；新版本激活（statechange）后查询新 Worker', async () => {
    const v1 = new FakeWorker('v1');
    const v2 = new FakeWorker('v2');
    const reg = new FakeRegistration(v1);
    const t = setup(reg);
    t.monitor.start();
    await flush();
    t.queries[0].resolve(OK);
    await flush();
    expect(t.ready).toBe(true);

    // 第二次检查进行中时发现新版本
    t.fire('online');
    await flush();
    expect(t.queries).toHaveLength(2);
    reg.installing = v2;
    reg.fireUpdateFound();
    expect(t.ready).toBe(false);
    t.queries[1].resolve(OK); // v1 的旧回复
    await flush();
    expect(t.ready).toBe(false);

    // 安装期间排队的重查已执行：此时有 installing，不发查询、不显示
    // v2 激活
    reg.installing = null;
    reg.active = v2;
    v2.fireStateChange();
    await flush();
    const last = t.queries[t.queries.length - 1];
    expect(last.worker.name).toBe('v2');
    last.resolve({ ...OK, version: 'v2' });
    await flush();
    expect(t.ready).toBe(true);
  });

  it('查询期间多次事件只会排队一次重查', async () => {
    const reg = new FakeRegistration(new FakeWorker('v1'));
    const t = setup(reg);
    t.monitor.start();
    await flush();
    t.fire('online');
    t.fire('visible');
    t.fire('online');
    t.queries[0].resolve(OK);
    await flush();
    expect(t.queries).toHaveLength(2);
  });
});

describe('清理', () => {
  it('stop() 后解除全部监听，晚到的回复不再改变状态', async () => {
    const reg = new FakeRegistration(new FakeWorker('v1'));
    const t = setup(reg);
    t.monitor.start();
    await flush();
    t.monitor.stop();
    expect(reg.updateListeners.size).toBe(0);
    expect(t.handlers.controllerchange.size + t.handlers.online.size + t.handlers.visible.size).toBe(0);
    t.queries[0].resolve(OK);
    await flush();
    expect(t.states).not.toContain(true);
    expect(t.timers.size).toBe(0);
  });
});
