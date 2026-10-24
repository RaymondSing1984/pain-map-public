// 精细地图（专业患者版，试用）：选腿 → 在局部图上点子区域 → 描述问题 → 危险信号必答 → 专业意见 + 核实清单。
// 设计见 docs/detail-map-design.md。鉴别项按数据顺序显示，不随回答排序或筛选（1.3）；特征标记只标单条（4.2）。
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useLang } from '../i18n';
import { UI } from '../data/ui';
import { DETAIL_MAPS, ZONE_MAP } from '../data/detailMaps';
import { DETAIL_SHAPES, DETAIL_ZOOM_LEVELS, RADIATION_FIGURES, mirrorAxis, mirrorFor } from '../model/detailShapes';
import { RED_FLAG_MAP } from '../data/redFlags';
import { FLAG_SHORT } from '../data/flagGroups';
import { REGION_MAP } from '../data/regions';
import { EXERCISE_MAP } from '../data/exercises';
import type { Citation, Consideration, DetailMap, DetailMapId, DetailZone, Lang } from '../data/types';
import { useEvidence } from '../evidenceStore';
import { CitedParagraph, CiteMarks, EvidenceList, numberCitations, useEvidencePanel } from '../components/Evidence';
import { FlagAlert, topLevel } from '../components/FlagAlert';
import { ExerciseItem } from '../components/Results';
import { GuidanceCard } from '../triage/TriageFlow';
import { PromptPanel } from '../components/PromptPanel';
import { IMAGING_MAP, IMAGING_TERMS } from '../data/detailImaging';
import { setPendingDetail, setPendingVisit } from '../detailHandoff';
import { buildDetailPrompt } from './prompt';
import { navigate, routeHash } from '../route';
import { DETAIL_UI } from './ui';
import {
  answerKeys, buildChecklist, orderFlags, cleanAnswers, comparisonRows, fillTemplate, imagingGradeKey, imagingKey, imagingLabel, newId,
  type ImagingPick, type ReportSide, type AfterVisit, afterVisitPrefill, checklistText, editChecklist, considerationKey, considerationsFor, featureKey, featureMatches,
  mapNotHereKey, mapSeeDoctorKey, zoneKey, zoneNotHereKey, zoneSeeDoctorKey, type DetailAnswers, type Leg,
} from './logic';

const MAX_ZONES = 2;
const LEVEL_LABEL = { emergency: UI.levelEmergency, sameDay: UI.levelSameDay, urgent: UI.levelUrgent } as const;

export default function DetailApp({ path }: { path: string[] }) {
  const mapId = (path[0] in DETAIL_MAPS ? path[0] : 'knee') as DetailMapId;
  // 换部位时整个流程重新开始
  return (
    <>
      <MapSwitch current={mapId} />
      <DetailFlow key={mapId} map={DETAIL_MAPS[mapId]} />
    </>
  );
}

function MapSwitch({ current }: { current: DetailMapId }) {
  const { t } = useLang();
  return (
    <nav className="view-toggle map-switch" aria-label={t(DETAIL_UI.navDetail)}>
      {(Object.keys(DETAIL_MAPS) as DetailMapId[]).map(id => (
        <a key={id} href={routeHash('detail', id)} className={id === current ? 'on' : ''} aria-current={id === current ? 'page' : undefined}>
          {t(DETAIL_MAPS[id].title)}
        </a>
      ))}
    </nav>
  );
}

function DetailFlow({ map }: { map: DetailMap }) {
  const { t, lang } = useLang();
  const [leg, setLeg] = useState<Leg | undefined>();
  const [view, setView] = useState(map.views[0].id);
  const [zones, setZones] = useState<string[]>([]);
  const [answers, setAnswers] = useState<DetailAnswers>({});
  const [picks, setPicks] = useState<ImagingPick[]>([]);
  const [checked, setChecked] = useState<string[]>([]);
  const [none, setNone] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showGated, setShowGated] = useState(false);
  const [notice, setNotice] = useState<string | undefined>();
  const resultsRef = useRef<HTMLDivElement>(null);

  const selectedZones = zones.map(id => ZONE_MAP[id]);
  const flagOrder = useMemo(() => orderFlags(map, selectedZones), [zones, map]);
  const flagsAnswered = none || checked.length > 0;
  const level = topLevel(checked.map(id => RED_FLAG_MAP[id].level));
  const gated = (level === 'emergency' || level === 'sameDay') && !showGated;

  // 任何输入变化都收起结果，避免看到与当前输入不一致的内容
  const changed = () => { setShowResults(false); setNotice(undefined); };

  const pick = (id: string) => {
    changed();
    setZones(zs => {
      if (zs.includes(id)) return zs.filter(z => z !== id);
      if (zs.length >= MAX_ZONES) { setNotice(t(DETAIL_UI.maxZones)); return zs; }
      return [...zs, id];
    });
  };

  const setAnswer = (q: string, o: string, multi?: boolean) => {
    changed();
    setAnswers(a => {
      const cur = a[q];
      if (multi) {
        const list = Array.isArray(cur) ? cur : [];
        return { ...a, [q]: list.includes(o) ? list.filter(x => x !== o) : [...list, o] };
      }
      return { ...a, [q]: cur === o ? undefined : o };
    });
  };

  const toggleFlag = (id: string) => {
    changed();
    setNone(false);
    setChecked(c => (c.includes(id) ? c.filter(x => x !== id) : [...c, id]));
  };

  const seeResults = () => {
    if (!leg) return setNotice(t(DETAIL_UI.needSide));
    if (!zones.length) return setNotice(t(DETAIL_UI.needZone));
    if (!flagsAnswered) return setNotice(t(DETAIL_UI.needFlags));
    setNotice(undefined);
    setShowGated(false);
    setShowResults(true);
  };

  useEffect(() => {
    if (showResults) resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [showResults]);

  const restart = () => {
    setLeg(undefined); setView(map.views[0].id); setZones([]); setAnswers({}); setPicks([]);
    setChecked([]); setNone(false); setShowResults(false); setShowGated(false); setNotice(undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const diffuse = map.zones.find(z => z.diffuse);

  return (
    <div className="detail">
      <section className="card">
        <h2>
          {t(map.title)} <span className="badge trial-badge">{t(DETAIL_UI.trialBadge)}</span>
        </h2>
        <p>{t(DETAIL_UI.audience)}</p>
        <p className="note">{t(DETAIL_UI.declaration)}</p>
        <p className="muted small">{t(DETAIL_UI.notReviewed)}</p>
      </section>

      <div className="layout">
        <section className="card map-card">
          <h3>{t(map.sideLabel)}</h3>
          <div className="chips" role="group" aria-label={t(map.sideLabel)}>
            {map.sides.map(sd => (
              <button key={sd.id} type="button" className={`chip ${leg === sd.id ? 'on' : ''}`} aria-pressed={leg === sd.id}
                onClick={() => { changed(); setLeg(sd.id); }}>
                {t(sd.label)}
              </button>
            ))}
          </div>
          {leg && map.sideNote?.[leg] && <p className="muted small">{t(map.sideNote[leg]!)}</p>}

          <h3>{t(DETAIL_UI.stepZone)}</h3>
          <p className="muted small">{t(DETAIL_UI.stepZoneHint)}</p>
          {map.views.length > 1 && <div className="view-toggle" role="tablist">
            {map.views.map(v => (
              <button key={v.id} role="tab" aria-selected={view === v.id} className={view === v.id ? 'on' : ''} onClick={() => setView(v.id)}>
                {t(v.label)}
              </button>
            ))}
          </div>}
          <ZoneMap mapId={map.id} view={view} leg={leg === 'left' ? 'left' : 'right'} selected={zones} onPick={pick}
            label={`${t(map.title)} – ${t(map.views.find(v => v.id === view)!.label)}`} />
          {diffuse && (
            <button type="button" className={`btn ${zones.includes(diffuse.id) ? 'on' : ''}`} aria-pressed={zones.includes(diffuse.id)} onClick={() => pick(diffuse.id)}>
              {t(diffuse.label)}
            </button>
          )}
        </section>

        <div className="side-col">
          <section className="card">
            <h3>{t(DETAIL_UI.selected)}</h3>
            {zones.length === 0 ? (
              <p className="muted">{t(DETAIL_UI.noneSelected)}</p>
            ) : (
              <ul className="selected-list">
                {selectedZones.map((z, i) => (
                  <li key={z.id} className={i === 0 ? 'main' : undefined}>
                    <span>
                      {i === 0 && <span className="badge main-badge">{t(DETAIL_UI.mainBadge)}</span>} {t(z.label)}
                      {z.hint && <span className="muted small zone-hint">{t(z.hint)}</span>}
                    </span>
                    <span className="row-actions">
                      {i > 0 && (
                        <button className="link-btn" onClick={() => { changed(); setZones(zs => [z.id, ...zs.filter(x => x !== z.id)]); }}>
                          {t(DETAIL_UI.setMain)}
                        </button>
                      )}
                      <button className="link-btn" onClick={() => pick(z.id)}>{t(DETAIL_UI.remove)}</button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card">
            <h3>{t(DETAIL_UI.stepQuestions)}</h3>
            {map.questions.map(q => (
              <fieldset className="question" key={q.id}>
                <legend>{t(q.label)}</legend>
                {q.figure && <RadiationFigure figure={q.figure} selected={answers[q.id] as string | undefined} />}
                <div className="chips">
                  {q.options.map(o => {
                    const a = answers[q.id];
                    const on = Array.isArray(a) ? a.includes(o.id) : a === o.id;
                    return (
                      <button key={o.id} type="button" className={`chip ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => setAnswer(q.id, o.id, q.multi)}>
                        {t(o.label)}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </section>

          <ImagingStep mapId={map.id} picks={picks} onChange={f => { changed(); setPicks(f); }} />

          <section className="card">
            <h3>{t(DETAIL_UI.stepFlags)}</h3>
            <p className="muted small">{t(DETAIL_UI.stepFlagsHint)}</p>
            {flagOrder.map(id => <FlagRow key={id} id={id} on={checked.includes(id)} onToggle={() => toggleFlag(id)} />)}
            <FlagAlert level={level} inline />
            {checked.length === 0 && (
              <button type="button" className={`btn big none-btn ${none ? 'on' : ''}`} aria-pressed={none} onClick={() => { changed(); setNone(n => !n); }}>
                {none ? `✓ ${t(DETAIL_UI.noneChosen)}` : t(DETAIL_UI.noneApply)}
              </button>
            )}
            <button className="btn primary big" onClick={seeResults}>{t(DETAIL_UI.seeResults)}</button>
            {notice && <p className="notice" role="alert">{notice}</p>}
          </section>
        </div>
      </div>

      {showResults && leg && (
        <div className="results" ref={resultsRef}>
          <h2>{t(DETAIL_UI.resultsTitle)}</h2>
          <FlagAlert level={level} />
          {gated ? (
            <>
              <p className="note results-note">{t(DETAIL_UI.gatedNote)}</p>
              <div className="row center">
                <button className="btn" onClick={() => setShowGated(true)}>{t(DETAIL_UI.showAnyway)}</button>
              </div>
            </>
          ) : (
            <Results map={map} leg={leg} zones={selectedZones} answers={answers} checked={checked} picks={picks} lang={lang} />
          )}
          <div className="row center">
            <button className="btn" onClick={restart}>{t(DETAIL_UI.restart)}</button>
            <button className="btn" onClick={() => navigate('triage')}>{t(DETAIL_UI.backToTriage)}</button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 局部图：子区域可点击、可用键盘选择；正面 / 背面按左右腿镜像，方位文字不镜像。
 * 子区域按解剖位置画，手机上点不准时用放大按钮；放大后外框可滚动（单指拖动）。
 */
function ZoneMap({ mapId, view, leg, selected, onPick, label }: {
  mapId: DetailMapId; view: string; leg: 'left' | 'right'; selected: string[]; onPick: (zone: string) => void; label: string;
}) {
  const { t } = useLang();
  const [zoomIdx, setZoomIdx] = useState(0);
  const zoom = DETAIL_ZOOM_LEVELS[zoomIdx];
  const max = DETAIL_ZOOM_LEVELS.length - 1;
  const shapes = DETAIL_SHAPES[mapId][view];
  const mirrored = shapes.mirrorable && mirrorFor(view, leg);
  const axis = mirrorAxis(shapes.viewBox);
  const onKey = (zone: string) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(zone); }
  };
  return (
    <>
      <div className="zoom-bar" role="group" aria-label={`${t(DETAIL_UI.zoomIn)} / ${t(DETAIL_UI.zoomOut)}`}>
        <button type="button" className="btn" aria-label={t(DETAIL_UI.zoomOut)} disabled={zoomIdx === 0} onClick={() => setZoomIdx(i => i - 1)}>−</button>
        <span className="zoom-level" aria-live="polite">{zoom}×</span>
        <button type="button" className="btn" aria-label={t(DETAIL_UI.zoomIn)} disabled={zoomIdx === max} onClick={() => setZoomIdx(i => i + 1)}>+</button>
        {zoomIdx > 0 && <button type="button" className="link-btn" onClick={() => setZoomIdx(0)}>{t(DETAIL_UI.zoomReset)}</button>}
      </div>
      {zoomIdx > 0 && <p className="muted small">{t(DETAIL_UI.zoomHint)}</p>}
      <div className={`map-wrap detail-map-wrap ${zoomIdx > 0 ? 'zoomed' : ''}`}>
        <svg className="body-map detail-map is-interactive" viewBox={shapes.viewBox} role="group" aria-label={label}
          style={zoomIdx > 0 ? { width: `${zoom * 100}%`, maxWidth: `${zoom * 340}px` } : undefined}>
          <g transform={mirrored ? `translate(${axis} 0) scale(-1 1)` : undefined}>
            {shapes.landmarks.map((l, i) => <path key={i} className={`landmark ${l.kind}`} d={l.d} />)}
            {shapes.zones.map((z, i) => {
              const on = selected.includes(z.zone);
              const name = t(ZONE_MAP[z.zone].label);
              return (
                <path key={i} d={z.d} className={`zone ${on ? 'on' : ''}`} role="button" tabIndex={0}
                  aria-pressed={on} aria-label={name} onClick={() => onPick(z.zone)} onKeyDown={onKey(z.zone)}>
                  <title>{name}</title>
                </path>
              );
            })}
          </g>
          {shapes.labels.map(l => (
            <text key={l.key} className="orientation" x={mirrored ? axis - l.x : l.x} y={l.y} textAnchor="middle">
              {t(DETAIL_UI.orientation[l.key])}
            </text>
          ))}
        </svg>
      </div>
    </>
  );
}

function FlagRow({ id, on, onToggle }: { id: string; on: boolean; onToggle: () => void }) {
  const { t } = useLang();
  const f = RED_FLAG_MAP[id];
  const [open, setOpen] = useState(false);
  return (
    <div className={`flag compact ${f.level} ${on ? 'on' : ''}`}>
      <input id={`dflag-${id}`} type="checkbox" checked={on} onChange={onToggle} />
      <label htmlFor={`dflag-${id}`} className="flag-main">
        <span className="flag-tags"><span className="flag-level">{t(LEVEL_LABEL[f.level])}</span></span>
        <span className="flag-text">{t(FLAG_SHORT[id])}</span>
      </label>
      <button type="button" className="link-btn detail-btn" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {t(DETAIL_UI.flagDetails)} {open ? '▴' : '▾'}
      </button>
      {open && (
        <div className="flag-detail">
          <CitedParagraph text={t(f.text)} pick={ev => ev.RED_FLAG_EVIDENCE[id]} prefix={`ev-dflag-${id}`} />
        </div>
      )}
    </div>
  );
}

/** 一组带角标的条目，共用一份出处清单（同一卡片内连续编号） */
function useCited(keys: string[]) {
  const ev = useEvidence();
  const panel = useEvidencePanel();
  const groups: Citation[][] = ev ? keys.map(k => ev.DETAIL_EVIDENCE[k] ?? []) : [];
  const { cites, marks } = numberCitations(groups);
  return { ev, panel, cites, marks };
}

function Results({ map, leg, zones, answers, checked, picks, lang }: {
  map: DetailMap; leg: Leg; zones: DetailZone[]; answers: DetailAnswers; checked: string[]; picks: ImagingPick[]; lang: Lang;
}) {
  const { t } = useLang();
  const given = answerKeys(answers);
  const considerations = considerationsFor(zones);
  const checklist = buildChecklist(map, leg, zones, answers, checked.map(id => t(FLAG_SHORT[id])), lang, picks, IMAGING_MAP);
  const [reportText, setReportText] = useState('');
  const prompt = buildDetailPrompt({
    lang, description: checklist.description, flags: checklist.flags, considerations: checklist.considerations,
    imaging: checklist.imaging, reportText,
  });
  const save = () => {
    setPendingDetail({
      id: newId(),
      at: new Date().toISOString(),
      map: map.id, side: leg, zoneIds: zones.map(z => z.id), answers: cleanAnswers(answers),
      imaging: picks.length ? picks.map(p => ({ ...p, level: p.level?.trim() || undefined })) : undefined,
    });
    navigate('journal', 'detail-import');
  };
  const exerciseIds = [...new Set(zones.flatMap(z => z.parentRegions.flatMap(r => (REGION_MAP[r].exercises ?? []).map(e => `${r}|${e}`))))];
  const [openEx, setOpenEx] = useState<Set<string>>(new Set());

  return (
    <>
      <p className="note results-note">{t(DETAIL_UI.declaration)}</p>

      <section className="card">
        <h3>{t(DETAIL_UI.myDescription)}</h3>
        <p className="description">{checklist.description}</p>
        <CopyButton text={checklist.description} label={t(DETAIL_UI.copy)} />
      </section>

      <ImagingAlerts picks={picks} />
      {picks.length > 0 && <ImagingCompare picks={picks} map={map} leg={leg} zones={zones} answers={answers} />}

      <section className="card">
        <h3>{t(DETAIL_UI.considerTitle)}</h3>
        <p className="muted small">{t(DETAIL_UI.orderNote)}</p>
        <p className="muted small">{t(DETAIL_UI.matchNote)}</p>
        {zones.filter(z => z.considerations.length === 0).map(z => (
          <p key={z.id} className="muted">{t(z.label)}{t(UI.colon)}{t(z.considerationNote ?? DETAIL_UI.zoneNone)}</p>
        ))}
      </section>
      {considerations.map(c => (
        <ConsiderationCard key={c.id} c={c} given={given}
          zones={zones.filter(z => z.considerations.includes(c.id)).map(z => t(z.label))} />
      ))}

      <NotHereCard map={map} zones={zones} />

      <SeeDoctorCard map={map} zones={zones} />

      {exerciseIds.length > 0 && (
        <section className="card overview">
          <h3>{t(DETAIL_UI.exercisesTitle)}</h3>
          <p className="muted small">{t(DETAIL_UI.exercisesNote)}</p>
          {exerciseIds.map(key => {
            const [region, id] = key.split('|');
            return (
              <ExerciseItem key={key} ex={EXERCISE_MAP[id]} open={openEx.has(key)}
                onToggle={o => setOpenEx(s => { const n = new Set(s); if (o) n.add(key); else n.delete(key); return n; })}
                regionRefs={[{ region, label: t(REGION_MAP[region].label) }]} />
            );
          })}
        </section>
      )}

      <GuidanceCard id={map.guidance} />

      <section className="card">
        <label className="field">
          <span>{t(DETAIL_UI.reportText)}</span>
          <textarea value={reportText} rows={5} onChange={e => setReportText(e.target.value)} />
        </label>
        <p className="muted small">{t(DETAIL_UI.reportPrivacy)}</p>
      </section>
      <PromptPanel prompt={prompt} />

      <ChecklistCard checklist={checklist} onSave={save} />
    </>
  );
}

function ConsiderationCard({ c, given, zones }: { c: Consideration; given: Set<string>; zones: string[] }) {
  const { t, tl } = useLang();
  const keys = [
    considerationKey(c.id, 'name'),
    ...c.supporting.map((_, i) => featureKey(c.id, 'supporting', i)),
    ...c.against.en.map((_, i) => featureKey(c.id, 'against', i)),
    ...c.clinicianTests.map((_, i) => featureKey(c.id, 'test', i)),
    ...(c.imaging ? [considerationKey(c.id, 'imaging')] : []),
  ];
  const { ev, panel, cites, marks } = useCited(keys);
  const prefix = `ev-detail-${c.id}`;
  let k = 0;
  const cite = () => {
    const m = marks[k++];
    return ev && m?.length ? <CiteMarks nums={m} prefix={prefix} onJump={panel.jump} /> : null;
  };
  const against = tl(c.against);
  const questions = tl(c.verifyQuestions);
  return (
    <section className="card consideration">
      <h4>{t(c.name)}{cite()}</h4>
      <p className="muted small">{t(DETAIL_UI.zoneOf)}{zones.join(t(UI.listSep))}</p>
      <h5>{t(DETAIL_UI.supporting)}</h5>
      <ul>
        {c.supporting.map((f, i) => (
          <li key={i}>
            {t(f.text)}
            {cite()}
            {featureMatches(f.matches, given) && <span className="tag match">{t(DETAIL_UI.matchTag)}</span>}
          </li>
        ))}
      </ul>
      {against.length > 0 && (
        <>
          <h5>{t(DETAIL_UI.against)}</h5>
          <ul>{against.map((a, i) => <li key={i}>{a}{cite()}</li>)}</ul>
        </>
      )}
      {c.clinicianTests.length > 0 && (
        <>
          <h5>{t(DETAIL_UI.tests)}</h5>
          <p className="muted small">{t(DETAIL_UI.testsNote)}</p>
          <ul>
            {c.clinicianTests.map((x, i) => (
              <li key={i}><strong>{t(x.name)}</strong>{t(UI.colon)}{t(x.purpose)}{cite()}</li>
            ))}
          </ul>
        </>
      )}
      {c.imaging && (
        <>
          <h5>{t(DETAIL_UI.imaging)}</h5>
          <p>{t(c.imaging)}{cite()}</p>
        </>
      )}
      <h5>{t(DETAIL_UI.verify)}</h5>
      <ul className="verify-questions">{questions.map((q, i) => <li key={i}>{q}</li>)}</ul>
      {ev && <EvidenceList cites={cites} prefix={prefix} title={t(UI.evidenceTitle)} panel={panel} />}
    </section>
  );
}

function NotHereCard({ map, zones }: { map: DetailMap; zones: DetailZone[] }) {
  const { t, tl } = useLang();
  const items = [
    ...zones.flatMap(z => (z.notHere ? tl(z.notHere).map((s, i) => ({ text: s, key: zoneNotHereKey(z.id, i) })) : [])),
    ...(map.notHere ? tl(map.notHere).map((s, i) => ({ text: s, key: mapNotHereKey(map.id, i) })) : []),
  ];
  const { ev, panel, cites, marks } = useCited(items.map(x => x.key));
  if (items.length === 0) return null;
  const prefix = 'ev-detail-nothere';
  return (
    <aside className="card not-muscle">
      <h3>{t(DETAIL_UI.notHereTitle)}</h3>
      <ul>
        {items.map((x, i) => (
          <li key={x.key}>{x.text}{ev && marks[i]?.length > 0 && <CiteMarks nums={marks[i]} prefix={prefix} onJump={panel.jump} />}</li>
        ))}
      </ul>
      {ev && <EvidenceList cites={cites} prefix={prefix} title={t(UI.evidenceTitle)} panel={panel} />}
    </aside>
  );
}

/** 放射范围示意：自上而下逐段点亮到所选范围；只表示延伸到哪里，不对应神经节段 */
function RadiationFigure({ figure, selected }: { figure: keyof typeof RADIATION_FIGURES; selected?: string }) {
  const { t } = useLang();
  const bands = RADIATION_FIGURES[figure];
  const reach = bands.findIndex(b => b.id === selected);
  return (
    <figure className="radiation-figure">
      <svg viewBox="0 0 80 176" role="img" aria-label={t(DETAIL_UI.radiationFigure)}>
        {bands.map((b, i) => <path key={b.id} d={b.d} className={i <= reach ? 'on' : ''} />)}
      </svg>
      <figcaption className="muted small">{t(DETAIL_UI.radiationFigure)}</figcaption>
    </figure>
  );
}

/** 第 4 步：勾选报告里出现的用语（可选），可填报告写的侧别和节段 */
function ImagingStep({ mapId, picks, onChange }: { mapId: DetailMapId; picks: ImagingPick[]; onChange: (f: (p: ImagingPick[]) => ImagingPick[]) => void }) {
  const { t } = useLang();
  const terms = IMAGING_TERMS.filter(x => x.map === mapId);
  // 用函数式更新：连续修改同一术语的侧别和节段时不会互相覆盖
  const toggle = (id: string) => onChange(ps => (ps.some(p => p.id === id) ? ps.filter(p => p.id !== id) : [...ps, { id }]));
  const update = (id: string, change: Partial<ImagingPick>) => onChange(ps => ps.map(p => (p.id === id ? { ...p, ...change } : p)));
  return (
    <section className="card imaging-step">
      <h3>{t(DETAIL_UI.stepImaging)}</h3>
      <p className="muted small">{t(DETAIL_UI.stepImagingHint)}</p>
      {terms.map(term => {
        const p = picks.find(x => x.id === term.id);
        return (
          <div key={term.id} className={`imaging-term ${p ? 'on' : ''}`}>
            <label className="imaging-term-main">
              <input type="checkbox" checked={!!p} onChange={() => toggle(term.id)} />
              <span>{t(term.name)}</span>
              <span className="muted small"> {term.modality.map(m => t(DETAIL_UI.modality[m])).join(' / ')}</span>
            </label>
            {p && (
              <div className="imaging-term-extra">
                <div className="chips" role="group" aria-label={t(DETAIL_UI.reportSide)}>
                  <span className="muted small">{t(DETAIL_UI.reportSide)}</span>
                  {(['left', 'right', 'both'] as ReportSide[]).map(sd => (
                    <button key={sd} type="button" className={`chip ${p.side === sd ? 'on' : ''}`} aria-pressed={p.side === sd}
                      onClick={() => update(term.id, { side: p.side === sd ? undefined : sd })}>
                      {t(DETAIL_UI.reportSides[sd])}
                    </button>
                  ))}
                </div>
                {term.hasLevel && (
                  <label className="field">
                    <span className="muted small">{t(DETAIL_UI.level)}</span>
                    <input type="text" value={p.level ?? ''} maxLength={20} onChange={e => update(term.id, { level: e.target.value })} />
                  </label>
                )}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}

/** 报告用语对应的危险信号：置顶显示，文字和出处复用 redFlags */
function ImagingAlerts({ picks }: { picks: ImagingPick[] }) {
  const { t } = useLang();
  const flags = [...new Set(picks.map(p => IMAGING_MAP[p.id]?.alertFlag).filter((f): f is string => !!f))];
  if (!flags.length) return null;
  return (
    <section className={`alert ${topLevel(flags.map(f => RED_FLAG_MAP[f].level)) ?? 'urgent'}`} role="alert">
      <h3>{t(DETAIL_UI.imagingAlertTitle)}</h3>
      {flags.map(f => (
        <CitedParagraph key={f} text={<><strong>{t(LEVEL_LABEL[RED_FLAG_MAP[f].level])}</strong>{t(UI.colon)}{t(RED_FLAG_MAP[f].text)}</>}
          pick={ev => ev.RED_FLAG_EVIDENCE[f]} prefix={`ev-imgflag-${f}`} />
      ))}
    </section>
  );
}

/** 影像报告对照：每个勾选的用语给出解释、无症状人群中的情况、通常对应的症状和并排对照 */
function ImagingCompare({ picks, map, leg, zones, answers }: {
  picks: ImagingPick[]; map: DetailMap; leg: Leg; zones: DetailZone[]; answers: DetailAnswers;
}) {
  const { t, lang } = useLang();
  return (
    <>
      <section className="card">
        <h3>{t(DETAIL_UI.imagingTitle)}</h3>
        <p className="muted small">{t(DETAIL_UI.compareNote)}</p>
      </section>
      {picks.filter(p => IMAGING_MAP[p.id]).map(p => (
        <ImagingTermCard key={p.id} pick={p} rows={comparisonRows(IMAGING_MAP[p.id], p, map, leg, zones, answers, lang)} />
      ))}
    </>
  );
}

function ImagingTermCard({ pick, rows }: { pick: ImagingPick; rows: ReturnType<typeof comparisonRows> }) {
  const { t, tl, lang } = useLang();
  const term = IMAGING_MAP[pick.id];
  const keys = [
    ...(term.meaning ? [imagingKey(term.id, 'meaning')] : []),
    ...(term.asymptomatic ? [imagingKey(term.id, 'asymptomatic')] : []),
    ...(term.typical ? [imagingKey(term.id, 'typical')] : []),
    ...(term.grades ?? []).map((_, i) => imagingGradeKey(term.id, i)),
  ];
  const { ev, panel, cites, marks } = useCited(keys);
  const prefix = `ev-imaging-${term.id}`;
  let k = 0;
  const cite = () => {
    const m = marks[k++];
    return ev && m?.length ? <CiteMarks nums={m} prefix={prefix} onJump={panel.jump} /> : null;
  };
  return (
    <section className="card consideration imaging-card">
      <h4>{imagingLabel(term, pick, lang)}</h4>
      {term.meaning && <><h5>{t(DETAIL_UI.meaning)}</h5><p>{t(term.meaning)}{cite()}</p></>}
      {term.asymptomatic && <><h5>{t(DETAIL_UI.asymptomatic)}</h5><p>{t(term.asymptomatic)}{cite()}</p></>}
      {term.typical && <><h5>{t(DETAIL_UI.typical)}</h5><p>{t(term.typical)}{cite()}</p></>}
      {term.grades && (
        <>
          <h5>{t(DETAIL_UI.grades)}</h5>
          <ul>{term.grades.map((g, i) => <li key={i}><strong>{t(g.label)}</strong>{t(UI.colon)}{t(g.meaning)}{cite()}</li>)}</ul>
        </>
      )}
      {rows.length > 0 && (
        <>
          <h5>{t(DETAIL_UI.compareTitle)}</h5>
          <table className="compare-table">
            <thead><tr><th /><th>{t(DETAIL_UI.colReport)}</th><th>{t(DETAIL_UI.colMine)}</th></tr></thead>
            <tbody>{rows.map(r => <tr key={r.label}><th scope="row">{r.label}</th><td>{r.report}</td><td>{r.mine}</td></tr>)}</tbody>
          </table>
        </>
      )}
      <h5>{t(DETAIL_UI.verify)}</h5>
      <ul className="verify-questions">{tl(term.verifyQuestions).map((q, i) => <li key={i}>{fillTemplate(q, pick, lang)}</li>)}</ul>
      {ev && <EvidenceList cites={cites} prefix={prefix} title={t(UI.evidenceTitle)} panel={panel} />}
    </section>
  );
}

function SeeDoctorCard({ map, zones }: { map: DetailMap; zones: DetailZone[] }) {
  const { t, tl } = useLang();
  const items: { text: string; key: string }[] = [
    ...zones.flatMap(z => (z.seeDoctor ? tl(z.seeDoctor).map((s, i) => ({ text: s, key: zoneSeeDoctorKey(z.id, i) })) : [])),
    ...tl(map.seeDoctor).map((s, i) => ({ text: s, key: mapSeeDoctorKey(map.id, i) })),
  ];
  const { ev, panel, cites, marks } = useCited(items.map(x => x.key));
  const prefix = `ev-detail-seedoctor`;
  return (
    <section className="card">
      <h3>{t(DETAIL_UI.seeDoctorTitle)}</h3>
      <ul>
        {items.map((x, i) => (
          <li key={x.key}>{x.text}{ev && marks[i]?.length > 0 && <CiteMarks nums={marks[i]} prefix={prefix} onJump={panel.jump} />}</li>
        ))}
      </ul>
      {ev && <EvidenceList cites={cites} prefix={prefix} title={t(UI.evidenceTitle)} panel={panel} />}
      <ZoneHintsEvidence zones={zones} />
    </section>
  );
}

/** 子区域位置说明的出处（选中位置的 hint 在“已选位置”中显示，出处集中放在这里） */
function ZoneHintsEvidence({ zones }: { zones: DetailZone[] }) {
  const { t } = useLang();
  const withHint = zones.filter(z => z.hint);
  const { ev, panel, cites } = useCited(withHint.map(z => zoneKey(z.id, 'hint')));
  if (!ev || cites.length === 0) return null;
  return <EvidenceList cites={cites} prefix="ev-detail-hints" title={`${t(DETAIL_UI.selected)} – ${t(UI.evidenceTitle)}`} panel={panel} />;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const { t } = useLang();
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('ok');
    } catch {
      setState('fail');
    }
  };
  return (
    <>
      <button type="button" className="btn" onClick={copy}>{state === 'ok' ? `✓ ${t(DETAIL_UI.copied)}` : label}</button>
      {state === 'fail' && <p className="notice" role="alert">{t(DETAIL_UI.copyFailed)}</p>}
    </>
  );
}

const AFTER_FIELDS = [
  ['judgement', DETAIL_UI.afterJudgement],
  ['tests', DETAIL_UI.afterTests],
  ['plan', DETAIL_UI.afterPlan],
] as const;

/** 核实清单（设计文档 4.3）：检查和问题可删减，问题可补充；就诊后记录可转存为一次就诊 */
function ChecklistCard({ checklist, onSave }: { checklist: ReturnType<typeof buildChecklist>; onSave: () => void }) {
  const { t, lang } = useLang();
  const [dropped, setDropped] = useState<Set<string>>(new Set());
  const [extra, setExtra] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const [after, setAfter] = useState<AfterVisit>({ judgement: '', tests: '', plan: '' });
  const [afterNotice, setAfterNotice] = useState(false);
  const edited = editChecklist(checklist, dropped, extra);
  const text = checklistText(edited, lang, after);
  const print = () => {
    document.body.classList.add('print-checklist');
    const done = () => { document.body.classList.remove('print-checklist'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
  };
  const drop = (key: string) => setDropped(s => new Set(s).add(key));
  const addQuestion = () => {
    if (!draft.trim()) return;
    setExtra(x => [...x, draft.trim()]);
    setDraft('');
  };
  const saveVisit = () => {
    const prefill = afterVisitPrefill(after, lang);
    if (!prefill) return setAfterNotice(true);
    setPendingVisit({ ...prefill, lang });
    navigate('journal', 'visit', 'new');
  };
  const section = (title: string, items: string[]): ReactNode =>
    items.length > 0 && (
      <>
        <h4>{title}</h4>
        <ul>{items.map((s, i) => <li key={i}>{s}</li>)}</ul>
      </>
    );
  /** 可删减的一组：删掉的条目不显示、不复制、不打印 */
  const editable = (title: string, kind: 'test' | 'question', items: string[]): ReactNode => {
    const kept = items.map((s, i) => ({ s, key: `${kind}:${i}` })).filter(x => !dropped.has(x.key));
    return (
      (kept.length > 0 || kind === 'question') && (
        <>
          <h4>{title}</h4>
          <ul className="editable-list">
            {kept.map(x => (
              <li key={x.key}>
                <span>{x.s}</span>
                <button type="button" className="link-btn no-print" aria-label={`${t(DETAIL_UI.removeItem)}: ${x.s}`} onClick={() => drop(x.key)}>
                  {t(DETAIL_UI.removeItem)}
                </button>
              </li>
            ))}
            {extra.map((s, i) => kind === 'question' && (
              <li key={`extra:${i}`}>
                <span>{s}</span>
                <button type="button" className="link-btn no-print" aria-label={`${t(DETAIL_UI.removeItem)}: ${s}`}
                  onClick={() => setExtra(xs => xs.filter((_, j) => j !== i))}>
                  {t(DETAIL_UI.removeItem)}
                </button>
              </li>
            ))}
          </ul>
        </>
      )
    );
  };
  return (
    <section className="card checklist">
      <h3>{t(DETAIL_UI.checklistTitle)}</h3>
      <p className="muted small">{t(DETAIL_UI.checklistDisclaimer)}</p>
      <p className="muted small no-print">{t(DETAIL_UI.checklistEditHint)}</p>
      <h4>{t(DETAIL_UI.myDescription)}</h4>
      <p>{checklist.description}</p>
      {section(t(DETAIL_UI.checklistFlags), checklist.flags)}
      {section(t(DETAIL_UI.checklistImaging), checklist.imaging)}
      {section(t(DETAIL_UI.checklistConsider), checklist.considerations)}
      {editable(t(DETAIL_UI.checklistTests), 'test', checklist.tests)}
      {editable(t(DETAIL_UI.checklistQuestions), 'question', checklist.questions)}
      <div className="row add-question no-print">
        <label className="field">
          <span className="muted small">{t(DETAIL_UI.addQuestion)}</span>
          <input type="text" value={draft} maxLength={200} onChange={e => setDraft(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addQuestion(); } }} />
        </label>
        <button type="button" className="btn" onClick={addQuestion} disabled={!draft.trim()}>{t(DETAIL_UI.add)}</button>
      </div>
      {dropped.size > 0 && (
        <button type="button" className="link-btn no-print" onClick={() => setDropped(new Set())}>{t(DETAIL_UI.restoreItems)}</button>
      )}
      <h4>{t(DETAIL_UI.checklistAfter)}</h4>
      <p className="muted small no-print">{t(DETAIL_UI.afterHint)}</p>
      <ul className="after-visit">
        {AFTER_FIELDS.map(([key, label]) => (
          <li key={key}>
            <label className="field">
              <span>{t(label)}</span>
              <textarea className="no-print" rows={2} value={after[key]}
                onChange={e => { setAfterNotice(false); setAfter(a => ({ ...a, [key]: e.target.value })); }} />
              <span className="print-only">{after[key]}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="row no-print">
        <CopyButton text={text} label={t(DETAIL_UI.copyChecklist)} />
        <button type="button" className="btn" onClick={print}>{t(DETAIL_UI.print)}</button>
        <button type="button" className="btn primary" onClick={onSave}>{t(DETAIL_UI.saveToJournal)}</button>
        <button type="button" className="btn" onClick={saveVisit}>{t(DETAIL_UI.saveAsVisit)}</button>
      </div>
      {afterNotice && <p className="notice no-print" role="alert">{t(DETAIL_UI.afterEmpty)}</p>}
      <p className="muted small no-print">{t(DETAIL_UI.saveToJournalHint)}</p>
    </section>
  );
}
