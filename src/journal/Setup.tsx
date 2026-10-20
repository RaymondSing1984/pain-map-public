// 同意页（持久同意，带版本号）与建档向导（只要求名字，部位和起病日期都可跳过）。
import { useState } from 'react';
import { BodyMap, type Selection, type Side as MapSide } from '../components/BodyMap';
import type { View } from '../data/types';
import { navigate } from '../route';
import { CONSENT_VERSION, useJournal } from './JournalApp';
import { JOURNAL_UI as J } from './ui';
import { newBase, text } from './logic';
import { requestPersist } from './store';
import type { Condition, Profile, Side } from './types';

export function Consent() {
  const { t, tl, data, lang, now, putProfile, updateMeta } = useJournalWithList();
  const [checked, setChecked] = useState(false);
  const start = async () => {
    const at = now();
    const profile: Profile = data.profile ?? { ...newBase(at), handoffLang: lang };
    await putProfile({ ...profile, updatedAt: at, consent: { version: CONSENT_VERSION, at } });
    const persisted = await requestPersist();
    await updateMeta(m => ({ ...m, firstUseAt: m.firstUseAt ?? at, persisted }));
  };
  return (
    <section className="card intro">
      <h2>{t(J.consentTitle)}</h2>
      {tl(J.consentBody).map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <label className="check-row">
        <input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)} />
        <span>{t(J.consentCheck)}</span>
      </label>
      <button className="btn primary big" disabled={!checked} onClick={start}>
        {t(J.consentStart)}
      </button>
    </section>
  );
}

/** useJournal + 列表取词（LList 在康复模块里只用于少数长文案） */
function useJournalWithList() {
  const api = useJournal();
  return { ...api, tl: (x: Record<string, string[]>) => x[api.lang] };
}

function sideOf(selection: Selection): Side | undefined {
  const sides = new Set(Object.values(selection).flat() as MapSide[]);
  if (sides.size === 0) return undefined;
  if (sides.has('left') && sides.has('right')) return 'both';
  if (sides.has('left')) return 'left';
  if (sides.has('right')) return 'right';
  return 'center';
}

export function ConditionSetup() {
  const { t, lang, now, put } = useJournal();
  const [title, setTitle] = useState('');
  const [selection, setSelection] = useState<Selection>({});
  const [view, setView] = useState<View>('front');
  const [onset, setOnset] = useState('');

  const pick = (region: string, side: MapSide) => {
    setSelection(sel => {
      const next = { ...sel };
      const sides = sel[region];
      if (!sides) next[region] = [side];
      else {
        const ns = sides.includes(side) ? sides.filter(s => s !== side) : [...sides, side];
        if (ns.length) next[region] = ns;
        else delete next[region];
      }
      return next;
    });
  };

  const create = async (thenVisit: boolean) => {
    const at = now();
    const c: Condition = {
      ...newBase(at),
      title: text(title.trim(), lang),
      regionIds: Object.keys(selection),
      side: sideOf(selection),
      onsetDate: onset || undefined,
      status: 'active',
    };
    await put('conditions', [c]);
    navigate('journal', thenVisit ? 'visit' : 'today', ...(thenVisit ? ['new'] : []));
  };

  return (
    <section className="card">
      <h2>{t(J.setupTitle)}</h2>
      <label className="field">
        <span>{t(J.setupName)}</span>
        <input value={title} placeholder={t(J.setupNamePh)} onChange={e => setTitle(e.target.value)} maxLength={80} />
      </label>
      <div className="field">
        <span>{t(J.setupRegions)}</span>
        <div className="view-toggle" role="tablist">
          {(['front', 'back'] as View[]).map(v => (
            <button key={v} role="tab" aria-selected={view === v} className={view === v ? 'on' : ''} onClick={() => setView(v)}>
              {t(v === 'front' ? J.front : J.back)}
            </button>
          ))}
        </div>
        <div className="map-wrap small-map">
          <BodyMap view={view} selection={selection} onPick={pick} label={t(J.setupRegions)} />
        </div>
      </div>
      <label className="field">
        <span>{t(J.setupOnset)}</span>
        <input type="date" value={onset} onChange={e => setOnset(e.target.value)} />
      </label>
      <div className="row">
        <button className="btn primary" disabled={!title.trim()} onClick={() => create(true)}>
          {t(J.setupCreate)}
        </button>
        <button className="btn" disabled={!title.trim()} onClick={() => create(false)}>
          {t(J.setupCreateOnly)}
        </button>
      </div>
    </section>
  );
}
