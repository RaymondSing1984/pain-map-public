// 记录：按日期倒序的简单列表（试用版不做周视图与趋势图，见设计文档 10.1）。
import { RED_FLAG_MAP } from '../data/redFlags';
import { FLAG_SHORT } from '../data/flagGroups';
import { useJournal } from './JournalApp';
import { JOURNAL_UI as J, fmt } from './ui';
import { alive, itemDayStatus, visitsOf } from './logic';
import { clinicianLabel } from './format';
import type { Condition, Prescription } from './types';

export function LogView({ condition }: { condition: Condition }) {
  const { data, t } = useJournal();
  const prescriptions = new Map<string, Prescription>(data.visits.flatMap(v => v.prescriptions.map(p => [p.id, p] as const)));
  const logs = alive(data.dailyLogs).filter(l => l.conditionId === condition.id);
  const rechecks = alive(data.rechecks).filter(r => r.conditionId === condition.id);
  const visits = visitsOf(data, condition.id);
  const dates = [...new Set([...logs.map(l => l.date), ...rechecks.map(r => r.date), ...visits.map(v => v.date)])].sort().reverse();

  if (!dates.length) return <p className="muted">{t(J.logEmpty)}</p>;

  return (
    <div className="log-view">
      <h2>{t(J.logTitle)}</h2>
      <ul className="log-list">
        {dates.map(date => {
          const log = logs.find(l => l.date === date);
          const counts = { done: 0, partial: 0, skipped: 0 };
          log?.items.forEach(i => {
            const p = prescriptions.get(i.prescriptionId);
            const st = p ? itemDayStatus(p, i) : 'none';
            if (st !== 'none') counts[st]++;
          });
          const discomfort = log?.items.filter(i => i.discomfort).length ?? 0;
          return (
            <li key={date} className="card">
              <strong>{date}</strong>
              {visits
                .filter(v => v.date === date)
                .map(v => (
                  <p key={v.id} className="small">
                    {fmt(t(J.logVisit), { who: clinicianLabel(v, t) })}
                  </p>
                ))}
              {log && log.items.length > 0 && <p className="small">{fmt(t(J.logItems), counts)}</p>}
              {typeof log?.painNow === 'number' && <p className="small">{fmt(t(J.logPain), { n: log.painNow })}</p>}
              {discomfort > 0 && <p className="small">{fmt(t(J.logDiscomfort), { n: discomfort })}</p>}
              {log?.nextDayResponse && <p className="small muted">{fmt(t(J.logNextDay), { v: t(J.nextDay[log.nextDayResponse]) })}</p>}
              {rechecks
                .filter(r => r.date === date)
                .map(r => (
                  <p key={r.id} className="small">
                    {fmt(t(J.logRecheck), {
                      v: r.checkedFlagIds.length ? r.checkedFlagIds.map(id => (FLAG_SHORT[id] && RED_FLAG_MAP[id] ? t(FLAG_SHORT[id]) : id)).join(t(J.sep)) : t(J.recheckNone),
                    })}
                  </p>
                ))}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
