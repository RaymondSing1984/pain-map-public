// 备份与设置：导出 / 导入（全部替换，替换前自动下载当前数据）、持久化状态、交接单个人信息、试用摘要、清空数据。
import { useEffect, useRef, useState } from 'react';
import { LANGS, type Lang } from '../data/types';
import { useJournal } from './JournalApp';
import { JOURNAL_UI as J, fmt } from './ui';
import { backupAgeDays, localDate, newBase, text, trialSummary, trialSummaryText } from './logic';
import { buildExport, downloadJson, exportFileName, parseImport, type ImportResult } from './backup';
import { emptyMeta, requestPersist } from './store';
import type { Profile, UserText } from './types';

const LANG_NAMES: Record<Lang, string> = { zh: '中文', en: 'English', ja: '日本語' };
const appBuild = () => (typeof __APP_VERSION__ === 'string' ? __APP_VERSION__ : 'dev');

export function Settings() {
  const { data, meta, today, t, lang, now, updateMeta, replaceAll, clearAll, putProfile } = useJournal();
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<ImportResult | null>(null);
  const [imported, setImported] = useState(false);
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    requestPersist().then(p => {
      setPersisted(p);
      if (p !== meta.persisted) updateMeta(m => ({ ...m, persisted: p }));
    });
    // 只在打开页面时检查一次
  }, []);

  const doExport = async () => {
    const at = now();
    downloadJson(buildExport(data, meta, at, appBuild()), exportFileName(localDate()));
    await updateMeta(m => ({ ...m, lastExportAt: at, counters: { ...m.counters, exports: m.counters.exports + 1 } }));
  };

  const onFile = async (f: File | undefined) => {
    setImported(false);
    if (!f) return;
    setPending(parseImport(await f.text()));
    if (fileRef.current) fileRef.current.value = '';
  };

  const confirmImport = async () => {
    if (!pending?.ok) return;
    // 替换前先把当前数据下载一份（真正写文件需要用户这次点击）
    downloadJson(buildExport(data, meta, now(), appBuild()), exportFileName(localDate()).replace('.json', '-before-restore.json'));
    await replaceAll(pending.data, { ...emptyMeta(), firstUseAt: pending.meta.firstUseAt ?? meta.firstUseAt, counters: pending.meta.counters, lastExportAt: now(), persisted: meta.persisted });
    setPending(null);
    setImported(true);
  };

  const age = backupAgeDays(meta, today);
  const summary = trialSummaryText(trialSummary(data, meta, today), [...J.trialLines[lang]], t(J.notYet));
  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* 剪贴板不可用时，用户可直接选中下方文字 */
    }
  };

  const clear = async () => {
    if (!window.confirm(t(J.clearConfirm))) return;
    await clearAll();
  };

  return (
    <div className="settings">
      <section className="card">
        <h2>{t(J.backupTitle)}</h2>
        <p>{age === null ? t(J.backupNever) : age === 0 ? t(J.backupToday) : fmt(t(J.backupAge), { n: age })}</p>
        <p className="muted small">{t(J.backupHint)}</p>
        <div className="row">
          <button className="btn primary" onClick={doExport}>
            {t(J.exportBtn)}
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}>
            {t(J.importBtn)}
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={e => onFile(e.target.files?.[0])} />
        </div>
        {persisted !== null && <p className="muted small">{t(persisted ? J.persistOk : J.persistNo)}</p>}
        {pending && !pending.ok && (
          <div className="notice" role="alert">
            {pending.errors.slice(0, 3).map((e, i) => (
              <p key={i}>{fmt(t(J.importErrors[e.code]), { path: e.code === 'badField' ? e.path : '' })}</p>
            ))}
          </div>
        )}
        {pending?.ok && (
          <div className="card import-preview">
            <p>
              {fmt(t(J.importPreview), {
                date: pending.preview.exportedAt.slice(0, 10),
                c: pending.preview.counts.conditions,
                v: pending.preview.counts.visits,
                l: pending.preview.counts.dailyLogs,
                r: pending.preview.counts.rechecks,
              })}
            </p>
            {pending.preview.unknownExerciseIds.length > 0 && <p className="small">{fmt(t(J.unknownRefs), { n: pending.preview.unknownExerciseIds.length })}</p>}
            <p className="notice">{t(J.importReplaceWarn)}</p>
            <div className="row">
              <button className="btn primary" onClick={confirmImport}>
                {t(J.importConfirm)}
              </button>
              <button className="btn" onClick={() => setPending(null)}>
                {t(J.cancel)}
              </button>
            </div>
          </div>
        )}
        {imported && <p className="flag-status ok">{t(J.importDone)}</p>}
      </section>

      <ProfileForm key={data.profile?.updatedAt ?? 'none'} profile={data.profile} onSave={putProfile} now={now} />

      <section className="card">
        <h3>{t(J.trialTitle)}</h3>
        <p className="muted small">{t(J.trialHint)}</p>
        <pre className="trial-summary">{summary}</pre>
        <button className="btn" onClick={copySummary}>
          {copied ? `✓ ${t(J.copied)}` : t(J.trialCopy)}
        </button>
      </section>

      <section className="card danger-zone">
        <h3>{t(J.clearTitle)}</h3>
        <p className="muted small">{t(J.clearWarn)}</p>
        <button className="btn danger" onClick={clear}>
          {t(J.clearTitle)}
        </button>
      </section>
    </div>
  );
}

function ProfileForm({ profile, onSave, now }: { profile?: Profile; onSave: (p: Profile) => Promise<void>; now: () => string }) {
  const { t, lang } = useJournal();
  const [name, setName] = useState(profile?.displayName ?? '');
  const [birthYear, setBirthYear] = useState(profile?.birthYear ? String(profile.birthYear) : '');
  const [other, setOther] = useState(profile?.otherConditions?.text ?? '');
  const [meds, setMeds] = useState(profile?.medications?.text ?? '');
  const [allergies, setAllergies] = useState(profile?.allergies?.text ?? '');
  const [hl, setHl] = useState<Lang>(profile?.handoffLang ?? lang);
  const [saved, setSaved] = useState(false);
  // 内容没改就保留原来的书写语言标注
  const keep = (s: string, old?: UserText): UserText | undefined => (s.trim() ? (old && old.text === s.trim() ? old : text(s.trim(), lang)) : undefined);

  const save = async () => {
    const at = now();
    const year = Number(birthYear);
    await onSave({
      ...(profile ?? newBase(at)),
      updatedAt: at,
      displayName: name.trim() || undefined,
      birthYear: Number.isInteger(year) && year > 1900 && year <= new Date().getFullYear() ? year : undefined,
      otherConditions: keep(other, profile?.otherConditions),
      medications: keep(meds, profile?.medications),
      allergies: keep(allergies, profile?.allergies),
      handoffLang: hl,
    });
    setSaved(true);
  };

  return (
    <section className="card">
      <h3>{t(J.profileTitle)}</h3>
      <div className="grid2">
        <label className="field">
          <span>{t(J.displayName)}</span>
          <input value={name} onChange={e => setName(e.target.value)} />
        </label>
        <label className="field">
          <span>{t(J.birthYear)}</span>
          <input type="number" inputMode="numeric" value={birthYear} onChange={e => setBirthYear(e.target.value)} />
        </label>
      </div>
      <label className="field">
        <span>{t(J.otherConditions)}</span>
        <input value={other} onChange={e => setOther(e.target.value)} />
      </label>
      <label className="field">
        <span>{t(J.medications)}</span>
        <input value={meds} onChange={e => setMeds(e.target.value)} />
      </label>
      <label className="field">
        <span>{t(J.allergies)}</span>
        <input value={allergies} onChange={e => setAllergies(e.target.value)} />
      </label>
      <label className="field">
        <span>{t(J.handoffLangDefault)}</span>
        <select value={hl} onChange={e => setHl(e.target.value as Lang)}>
          {LANGS.map(l => (
            <option key={l} value={l}>
              {LANG_NAMES[l]}
            </option>
          ))}
        </select>
      </label>
      <button className="btn" onClick={save}>
        {saved ? `✓ ${t(J.saved)}` : t(J.save)}
      </button>
    </section>
  );
}
