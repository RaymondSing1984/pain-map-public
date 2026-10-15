// 离线提示的状态监控器（与 React / 浏览器解耦，便于测试事件顺序与竞态）。
//
// 关键规则：
//  - 每次 Worker 更换（controllerchange）或发现新版本（updatefound）都会让当前查询失效（generation+1）
//    并立即隐藏提示，然后重新查询；
//  - 查询进行中收到的重查请求不会丢弃，而是在当前查询结束后立即执行；
//  - 回复到达后重新读取注册状态：只有回复来自“仍然是当前激活 Worker”、且没有安装/等待中的新版本、
//    且查询期间没有被失效时，回复才会生效；过期回复永远不会把提示设为显示；
//  - 更新监听在第一次查询之前绑定，stop() 时全部解除。
import { isOfflineReady, retryDelay } from './offlineStatus';
import type { OfflineStatus } from './sw/logic';

export interface WorkerLike {
  addEventListener?(type: 'statechange', cb: () => void): void;
  removeEventListener?(type: 'statechange', cb: () => void): void;
}

export interface RegistrationLike {
  active: WorkerLike | null;
  installing: WorkerLike | null;
  waiting: WorkerLike | null;
  addEventListener(type: 'updatefound', cb: () => void): void;
  removeEventListener(type: 'updatefound', cb: () => void): void;
}

export interface MonitorEnv {
  /** navigator.serviceWorker.ready */
  ready(): Promise<RegistrationLike>;
  getRegistration(): Promise<RegistrationLike | undefined>;
  /** 向指定 Worker 查询状态；超时或失败返回 null */
  query(worker: WorkerLike): Promise<OfflineStatus | null>;
  setTimeout(fn: () => void, ms: number): unknown;
  clearTimeout(id: unknown): void;
  /** 订阅事件，返回取消订阅函数 */
  onControllerChange(cb: () => void): () => void;
  onOnline(cb: () => void): () => void;
  onVisible(cb: () => void): () => void;
}

export interface OfflineMonitor {
  start(): void;
  stop(): void;
}

export function createOfflineMonitor(env: MonitorEnv, setReady: (ready: boolean) => void): OfflineMonitor {
  let stopped = false;
  let generation = 0;
  let running = false;
  let pending = false;
  let attempt = 0;
  let timer: unknown;
  let boundReg: RegistrationLike | null = null;
  let installingWorker: WorkerLike | null = null;
  const unsubscribers: (() => void)[] = [];

  const clearTimer = () => {
    if (timer !== undefined) env.clearTimeout(timer);
    timer = undefined;
  };

  /** 当前查询失效并隐藏提示 */
  const invalidate = () => {
    generation++;
    clearTimer();
    setReady(false);
  };

  const onStateChange = () => request();
  const onUpdateFound = () => {
    invalidate();
    if (installingWorker) installingWorker.removeEventListener?.('statechange', onStateChange);
    installingWorker = boundReg?.installing ?? null;
    installingWorker?.addEventListener?.('statechange', onStateChange);
    request();
  };

  const bind = (reg: RegistrationLike | undefined | null) => {
    if (!reg || reg === boundReg || stopped) return;
    boundReg?.removeEventListener('updatefound', onUpdateFound);
    boundReg = reg;
    reg.addEventListener('updatefound', onUpdateFound);
  };

  const request = () => {
    if (stopped) return;
    if (running) {
      pending = true;
      return;
    }
    void run();
  };

  const run = async () => {
    running = true;
    const gen = generation;
    clearTimer();
    try {
      const reg = await env.getRegistration();
      bind(reg);
      const worker = reg?.active ?? null;
      const updating = !!(reg?.installing || reg?.waiting);
      const status = worker && !updating ? await env.query(worker) : null;
      if (stopped) return;

      // 回复到达后重新确认：查询期间没有失效，回复来自仍然激活的同一个 Worker，且没有新版本在安装/等待
      const now = await env.getRegistration();
      if (stopped || gen !== generation) return; // 过期回复：忽略（失效处已安排重查）
      const valid = !!worker && now?.active === worker && !now?.installing && !now?.waiting;
      const ok = valid && isOfflineReady({ hasActive: true, updating: false }, status);
      setReady(ok);
      if (ok) attempt = 0;
      else timer = env.setTimeout(request, retryDelay(attempt++));
    } finally {
      running = false;
      if (pending && !stopped) {
        pending = false;
        void run();
      }
    }
  };

  return {
    start() {
      unsubscribers.push(
        env.onControllerChange(() => {
          invalidate();
          request();
        }),
        env.onOnline(request),
        env.onVisible(request)
      );
      env
        .ready()
        .then(reg => {
          bind(reg); // 第一次查询前绑定更新监听
          request();
        })
        .catch(() => undefined);
    },
    stop() {
      stopped = true;
      clearTimer();
      unsubscribers.splice(0).forEach(u => u());
      boundReg?.removeEventListener('updatefound', onUpdateFound);
      installingWorker?.removeEventListener?.('statechange', onStateChange);
      boundReg = null;
      installingWorker = null;
    },
  };
}
