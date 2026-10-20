// 证据数据按需加载：首次进入分诊页即开始预取；加载完成前页面照常显示，只是暂不显示出处角标。
// 分包同样在 Service Worker 预缓存清单内，离线时可用。
import { useEffect, useState } from 'react';

export type EvidenceBundle = typeof import('./data/evidenceBundle');

let bundle: EvidenceBundle | undefined;
let pending: Promise<EvidenceBundle> | undefined;

export function loadEvidence(): Promise<EvidenceBundle> {
  pending ??= import('./data/evidenceBundle').then(
    b => (bundle = b),
    e => { pending = undefined; throw e; }
  );
  return pending;
}

export function useEvidence(): EvidenceBundle | undefined {
  const [b, setB] = useState(bundle);
  useEffect(() => {
    if (b) return;
    let alive = true;
    loadEvidence().then(x => { if (alive) setB(x); }, () => undefined);
    return () => { alive = false; };
  }, [b]);
  return b;
}
