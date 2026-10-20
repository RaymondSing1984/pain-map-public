// 顶层 hash 路由：#/triage、#/journal/<页面>。hash 不发给服务器，
// 与 Service Worker 的页面请求处理（网络优先，回退 index.html）完全兼容。
import { useEffect, useState } from 'react';

export type Top = 'triage' | 'journal';

export interface Route {
  top: Top;
  /** journal 下的路径段，例如 ['today']、['visit', 'new'] */
  path: string[];
}

export function parseHash(hash: string): Route | null {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (parts[0] === 'triage') return { top: 'triage', path: [] };
  if (parts[0] === 'journal') return { top: 'journal', path: parts.slice(1) };
  return null;
}

export const routeHash = (top: Top, ...path: string[]) => '#/' + [top, ...path].map(encodeURIComponent).join('/');

export function navigate(top: Top, ...path: string[]) {
  window.location.hash = routeHash(top, ...path);
}

// 上次停留的顶层入口按部署路径记忆（localStorage 对整个 origin 生效，键里带上路径）
const lastTopKey = () => `painmap.lastTop|${window.location.pathname}`;

function readLastTop(): Top {
  try {
    return localStorage.getItem(lastTopKey()) === 'journal' ? 'journal' : 'triage';
  } catch {
    return 'triage';
  }
}

export function useHashRoute(): Route {
  const read = () => parseHash(window.location.hash) ?? { top: readLastTop(), path: [] };
  const [route, setRoute] = useState<Route>(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(lastTopKey(), route.top);
    } catch {
      /* ignore */
    }
  }, [route.top]);
  return route;
}
