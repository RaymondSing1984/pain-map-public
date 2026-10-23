// 精细地图结果 → 当前康复问题：确认后用康复模块自己的存储写入（避免与内存状态冲突，见 src/detailHandoff.ts）。
import { useState } from 'react';
import { UI } from '../data/ui';
import { navigate, routeHash } from '../route';
import { clearPendingDetail, peekPendingDetail } from '../detailHandoff';
import { snapshotDescription, snapshotImaging } from '../detail/snapshot';
import { useJournal } from './JournalApp';
import { JOURNAL_UI as J, fmt } from './ui';
import { original } from './handoffText';
import type { Condition } from './types';

export function DetailImport({ condition }: { condition: Condition }) {
  const { t, lang, now, put } = useJournal();
  const [snap] = useState(peekPendingDetail);
  const [busy, setBusy] = useState(false);

  if (!snap)
    return (
      <section className="card">
        <h2>{t(J.detailImportTitle)}</h2>
        <p>{t(J.detailImportNone)}</p>
        <a className="btn" href={routeHash('detail')}>{t(J.detailBackToMap)}</a>
      </section>
    );

  const save = async () => {
    setBusy(true);
    await put('conditions', [{ ...condition, detailSnapshots: [...(condition.detailSnapshots ?? []), snap], updatedAt: now() }]);
    clearPendingDetail();
    navigate('journal', 'case');
  };
  const cancel = () => {
    clearPendingDetail();
    navigate('journal');
  };
  const imaging = snapshotImaging(snap, lang);
  return (
    <section className="card">
      <h2>{t(J.detailImportTitle)}</h2>
      <p>{fmt(t(J.detailImportTo), { title: original(condition.title, lang) })}</p>
      <p className="description">{snapshotDescription(snap, lang)}</p>
      {imaging.length > 0 && (
        <>
          <h4>{t(J.hDetailImaging)}</h4>
          <ul>{imaging.map(s => <li key={s}>{s}</li>)}</ul>
        </>
      )}
      <div className="row">
        <button className="btn primary" onClick={save} disabled={busy}>{t(J.detailImportSave)}</button>
        <button className="btn" onClick={cancel} disabled={busy}>{t(J.detailImportCancel)}</button>
      </div>
    </section>
  );
}

/** 档案页：已保存的精细地图记录，最新的在前 */
export function DetailSnapshots({ condition }: { condition: Condition }) {
  const { t, lang } = useJournal();
  const list = (condition.detailSnapshots ?? []).slice().reverse();
  if (!list.length) return null;
  return (
    <section className="card">
      <h3>{t(J.caseDetailTitle)}</h3>
      <ul>
        {list.map(s => {
          const imaging = snapshotImaging(s, lang);
          return (
            <li key={s.id}>
              <span className="muted small">{s.at.slice(0, 10)}</span> {snapshotDescription(s, lang)}
              {imaging.length > 0 && <div className="muted small">{t(J.hDetailImaging)}{t(UI.colon)}{imaging.join(t(J.sep))}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
