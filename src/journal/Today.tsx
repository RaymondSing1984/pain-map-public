// 今日：一屏完成。顺序 = 优先级（设计文档 5.1）：安全警报 → 医生限制（置顶）→ 待澄清 → 练习 → 疼痛 → 停止条件。
// 不催促记录（10.2）：没有“今天还没记录”的提示，不统计连续天数。
import { useState } from 'react';
import { EXERCISE_MAP } from '../data/exercises';
import { UI } from '../data/ui';
import { RED_FLAG_MAP } from '../data/redFlags';
import { REGION_MAP } from '../data/regions';
import { ExerciseItem } from '../components/Results';
import { FlagAlert, topLevel } from '../components/FlagAlert';
import { FlagCheck } from '../components/FlagCheck';
import { groupedFlagsFor } from '../flagState';
import { routeHash } from '../route';
import { useJournal } from './JournalApp';
import { JOURNAL_UI as J, fmt } from './ui';
import { addDays, itemDayStatus, logOf, newBase, NEXT_DAY_WORSE_STREAK, nextDayWorseTrend, pendingNextDay, resolveToday, updateLogItem, type TodayItem } from './logic';
import { clinicianLabel, exerciseName, formatDose, hasDose } from './format';
import type { Condition, DailyLog, DailyLogItem, WeeklyRecheck } from './types';
import { CitedList } from '../components/Evidence';

// 练习须知沿用分诊页的条目，但第 4 条（“下面是一般资料，不是你的处方”）与第 7 条（“各部位就医提示见下方”）是分诊页语境：
// 这里不显示第 4 条，第 7 条换成 J.stopRulesSeekCare（沿用第 7 条出处）
const JOURNAL_RULES = [0, 1, 2, 4, 5];
const SEEK_CARE_RULE = 6;

export function Today({ condition }: { condition: Condition }) {
  const { data, meta, today, t, tl, now, put, updateMeta } = useJournalList();
  const view = resolveToday(data, condition, today);
  const log = logOf(data, condition.id, today);
  const yesterday = pendingNextDay(data, condition.id, today);
  const yesterdayWorse = logOf(data, condition.id, addDays(today, -1))?.nextDayResponse === 'worse';
  const worseTrend = nextDayWorseTrend(data, condition.id);
  const [recheckOpen, setRecheckOpen] = useState(false);
  const dismissed = new Set(meta.dismissed ?? []);
  const draft = view.drafts.find(d => !dismissed.has(`draft:${d.id}`));

  const saveLog = (l: DailyLog) => put('dailyLogs', [l]);
  const changeItem = (prescriptionId: string, change: (i: DailyLogItem) => DailyLogItem) =>
    saveLog(updateLogItem(log, { conditionId: condition.id, date: today, now: now() }, prescriptionId, change));
  const setPain = (n: number | undefined) => {
    const at = now();
    const base: DailyLog = log ? { ...log } : { ...newBase(at), conditionId: condition.id, date: today, items: [] };
    saveLog({ ...base, painNow: n, updatedAt: at });
  };
  const clearSafety = async () => {
    if (!window.confirm(t(J.safetyClearConfirm))) return;
    await put('conditions', [{ ...condition, safetyClearedAt: now(), updatedAt: now() }]);
  };

  const active = view.items.filter(i => !i.paused);
  const paused = view.items.filter(i => i.paused);

  return (
    <div className="today">
      <h2 className="today-title">
        {condition.title.text} <span className="muted">· {today}</span>
      </h2>

      {view.safety.kind === 'gated' && (
        <>
          <FlagAlert level={view.safety.level} />
          <section className="card">
            <p>{t(J.safetyPaused)}</p>
            <ul className="checked-flags">
              {view.safety.recheck.checkedFlagIds.filter(id => RED_FLAG_MAP[id]).map(id => (
                <li key={id} className={RED_FLAG_MAP[id].level}>
                  {t(RED_FLAG_MAP[id].text)}
                </li>
              ))}
            </ul>
            <div className="row">
              <a className="btn" href={routeHash('journal', 'visit', 'new')}>
                {t(J.newVisit)}
              </a>
              <button className="btn" onClick={clearSafety}>
                {t(J.safetyClear)}
              </button>
            </div>
          </section>
        </>
      )}
      {view.safety.kind === 'urgent' && <FlagAlert level="urgent" />}

      {draft && (
        <p className="notice row space">
          <span>
            {t(J.draftNotice)} <a href={routeHash('journal', 'visit', draft.id)}>{t(J.draftOpen)}</a>
          </span>
          <button className="link-btn" onClick={() => updateMeta(m => ({ ...m, dismissed: [...(m.dismissed ?? []), `draft:${draft.id}`] }))}>
            {t(J.dismiss)}
          </button>
        </p>
      )}

      {yesterday && view.safety.kind !== 'gated' && (
        <section className="card next-day">
          <p>{t(J.nextDayQ)}</p>
          <div className="chips">
            {(['better', 'same', 'worse'] as const).map(r => (
              <button key={r} type="button" className="chip" onClick={() => put('dailyLogs', [{ ...yesterday, nextDayResponse: r, updatedAt: now() }])}>
                {t(J.nextDay[r])}
              </button>
            ))}
          </div>
        </section>
      )}

      {worseTrend && view.safety.kind !== 'gated' && (
        <section className="card next-day-trend">
          <h3>{fmt(t(J.nextDayWorseTrendTitle), { n: NEXT_DAY_WORSE_STREAK })}</h3>
          <p>{fmt(t(J.nextDayWorseTrendBody), { dates: worseTrend.join(t(J.sep)) })}</p>
          <p className="small muted">{fmt(t(J.nextDayWorseTrendRule), { n: NEXT_DAY_WORSE_STREAK })}</p>
          <a className="btn" href={routeHash('journal', 'visit', 'new')}>
            {t(J.newVisit)}
          </a>
        </section>
      )}
      {!worseTrend && yesterdayWorse && view.safety.kind !== 'gated' && <p className="notice">{t(J.nextDayWorseNote)}</p>}

      {view.recheckDue && view.safety.kind !== 'gated' && (
        <section className="card recheck-due">
          <h3>{t(J.recheckTitle)}</h3>
          <p className="muted small">{t(J.recheckText)}</p>
          <button className="btn attention" onClick={() => setRecheckOpen(true)}>
            {t(J.recheckStart)}
          </button>
        </section>
      )}

      {view.restrictions.length > 0 && (
        <section className="card restrictions-pinned">
          <h3>⚠ {t(J.restrictionsPinned)}</h3>
          <ul>
            {view.restrictions.map(({ visit, item }) => (
              <li key={item.id}>
                {item.text.text}
                {item.until && <span className="muted small"> · {fmt(t(J.untilLabel), { date: item.until })}</span>}
                <span className="muted small"> — {fmt(t(J.fromVisit), { who: clinicianLabel(visit, t), date: visit.date })}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {view.conflicts.length > 0 && (
        <p className="notice">
          {fmt(t(J.conflictsPinned), { n: view.conflicts.length })} <a href={routeHash('journal', 'case')}>{t(J.view)}</a>
        </p>
      )}

      {view.safety.kind === 'gated' ? null : view.items.length === 0 ? (
        <p className="muted">{t(J.noItems)}</p>
      ) : (
        <div className="today-items">
          {active.map(e => (
            <ItemCard key={e.item.id} entry={e} logItem={log?.items.find(i => i.prescriptionId === e.item.id)} onChange={c => changeItem(e.item.id, c)} onRecheck={() => setRecheckOpen(true)} />
          ))}
          {paused.map(e => (
            <ItemCard key={e.item.id} entry={e} logItem={undefined} onChange={() => undefined} />
          ))}
        </div>
      )}

      {view.safety.kind !== 'gated' && view.items.length > 0 && (
        <section className="card pain-card">
          <label className="field">
            <span>
              {t(J.painNow)}
              {typeof log?.painNow === 'number' && <strong> {log.painNow}/10</strong>}
            </span>
            <input type="range" min={0} max={10} step={1} value={log?.painNow ?? 0} onChange={e => setPain(Number(e.target.value))} aria-valuetext={`${log?.painNow ?? '—'}/10`} />
          </label>
          <p className="muted small row space">
            <span>{t(J.painScale)}</span>
            {typeof log?.painNow === 'number' && (
              <button className="link-btn" onClick={() => setPain(undefined)}>
                {t(J.painClear)}
              </button>
            )}
          </p>
        </section>
      )}

      <details className="card rules">
        <summary>{t(J.stopRulesTitle)}</summary>
        <p className="muted small">{t(J.stopRulesNote)}</p>
        <CitedList
          items={[...JOURNAL_RULES.map(i => tl(UI.exerciseRules)[i]), t(J.stopRulesSeekCare)]}
          pick={ev => [...JOURNAL_RULES.map(i => ev.EXERCISE_RULES_EVIDENCE[i]), ev.EXERCISE_RULES_EVIDENCE[SEEK_CARE_RULE]]}
          prefix="ev-journal-rules"
        />
        {/* 复查到期前也能随时复查；暂停期间不提供，以免一次“以上都没有”绕过暂停 */}
        {view.safety.kind !== 'gated' && (
          <button className="btn" onClick={() => setRecheckOpen(true)}>
            {t(J.recheckNow)}
          </button>
        )}
      </details>

      <RecheckDialog open={recheckOpen} condition={condition} onClose={() => setRecheckOpen(false)} />
    </div>
  );
}

function useJournalList() {
  const api = useJournal();
  return { ...api, tl: (x: Record<string, string[]>) => x[api.lang] };
}

function ItemCard({ entry, logItem, onChange, onRecheck }: { entry: TodayItem; logItem?: DailyLogItem; onChange: (c: (i: DailyLogItem) => DailyLogItem) => void; onRecheck?: () => void }) {
  const { t } = useJournal();
  const [open, setOpen] = useState(false);
  const [askDiscomfort, setAskDiscomfort] = useState(false);
  const p = entry.item;
  const ex = p.exerciseId ? EXERCISE_MAP[p.exerciseId] : undefined;
  const status = itemDayStatus(p, logItem);
  const target = p.dose.timesPerDay ?? 1;
  const times = logItem?.timesDone ?? 0;
  const dose = hasDose(p.dose) ? formatDose(p.dose, t) : `${t(J.doseUnspecified)} — ${t(J.libraryDose)}`;

  return (
    <section className={`card today-item status-${status}${entry.paused ? ' paused' : ''}`}>
      <div className="row space">
        <div>
          <strong>{exerciseName(p, t)}</strong>
          {p.side && <span className="muted small"> · {t(J.sides[p.side])}</span>}
          <p className="small">
            <span className="muted">{t(J.doctorDose)}{t(UI.colon)}</span>
            {dose}
          </p>
          {p.doctorWords && <p className="small muted">“{p.doctorWords.text}”</p>}
        </div>
        {entry.paused && <span className="tag paused-tag">{t(entry.paused === 'conflict' ? J.pausedConflict : J.pausedSafety)}</span>}
      </div>

      {!entry.paused && (
        <>
          <div className="row item-actions">
            <button className={`btn ${status === 'done' ? 'primary' : ''}`} onClick={() => onChange(i => ({ ...i, timesDone: i.timesDone + 1, skipped: false }))}>
              ✓ {target > 1 ? t(J.doneOnce) : t(J.done)}
            </button>
            {times > 0 && <span className="small">{fmt(t(J.doneCount), { n: times, m: target })}</span>}
            {times > 0 ? (
              <button className="link-btn" onClick={() => onChange(i => ({ ...i, timesDone: Math.max(0, i.timesDone - 1) }))}>
                {t(J.undo)}
              </button>
            ) : (
              <button className={`btn ${logItem?.skipped ? 'on' : ''}`} onClick={() => onChange(i => ({ ...i, skipped: !i.skipped }))}>
                {logItem?.skipped ? t(J.skipped) : t(J.skip)}
              </button>
            )}
            <button className="link-btn" onClick={() => setAskDiscomfort(a => !a)}>
              {t(J.discomfort)}
            </button>
          </div>
          {askDiscomfort && (
            <div className="chips">
              {(['mild', 'stopped'] as const).map(level => (
                <button
                  key={level}
                  type="button"
                  className={`chip ${logItem?.discomfort?.level === level ? 'on' : ''}`}
                  onClick={() => onChange(i => ({ ...i, discomfort: i.discomfort?.level === level ? undefined : { level } }))}
                >
                  {t(level === 'mild' ? J.discomfortMild : J.discomfortStopped)}
                </button>
              ))}
            </div>
          )}
          {logItem?.discomfort && !askDiscomfort && (
            <p className="small muted">{fmt(t(J.discomfortMarked), { level: t(logItem.discomfort.level === 'mild' ? J.discomfortMild : J.discomfortStopped) })}</p>
          )}
          {logItem?.discomfort?.level === 'stopped' && (
            <p className="notice">
              {t(J.stoppedAdvice)}
              {onRecheck && (
                <>
                  {' '}
                  <button className="link-btn" onClick={onRecheck}>
                    {t(J.recheckNow)}
                  </button>
                </>
              )}
            </p>
          )}
        </>
      )}

      {ex ? (
        <ExerciseItem
          ex={ex}
          open={open}
          onToggle={setOpen}
          doseOverride={{ label: t(J.doctorDose), text: dose, libraryLabel: t(J.libraryDose) }}
        />
      ) : (
        p.customExercise?.description && <p className="small">{p.customExercise.description.text}</p>
      )}
    </section>
  );
}

/** 每周复查：复用分诊的危险信号自查弹窗（按问题部位分组，含全身通用项） */
function RecheckDialog({ open, condition, onClose }: { open: boolean; condition: Condition; onClose: () => void }) {
  const { t, lang, today, now, put } = useJournal();
  const [checked, setChecked] = useState<string[]>([]);
  const groups = groupedFlagsFor(condition.regionIds.filter(r => REGION_MAP[r]));
  const save = async (ids: string[]) => {
    const r: WeeklyRecheck = { ...newBase(now()), conditionId: condition.id, date: today, checkedFlagIds: ids };
    await put('rechecks', [r]);
    setChecked([]);
    onClose();
  };
  const areas = condition.regionIds.map(id => (REGION_MAP[id] ? t(REGION_MAP[id].label) : id)).join(lang === 'en' ? ', ' : '、') || condition.title.text;
  const level = topLevel(checked.map(id => RED_FLAG_MAP[id].level));
  return (
    <FlagCheck
      open={open}
      areas={areas}
      groups={groups}
      checked={checked}
      newIds={new Set()}
      isNone={false}
      needsRecheck={false}
      onToggle={id => setChecked(c => (c.includes(id) ? c.filter(x => x !== id) : [...c, id]))}
      onNone={() => save([])}
      onConfirm={() => save(checked)}
      onClose={onClose}
      alert={<FlagAlert level={level} inline />}
    />
  );
}
