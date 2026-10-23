// 交接单的纯文本版本（复制粘贴到微信 / LINE / 邮件）。输出语言独立于界面语言；
// 用户自由文本不翻译，原样输出并标注“患者原文”。只放事实，不放本应用的任何结论。
import { EXERCISE_MAP } from '../data/exercises';
import { snapshotDescription, snapshotImaging } from '../detail/snapshot';
import { FLAG_SHORT } from '../data/flagGroups';
import { REGION_MAP } from '../data/regions';
import { UI } from '../data/ui';
import type { L, Lang } from '../data/types';
import { JOURNAL_UI as J, fmt } from './ui';
import { findItem, NEXT_DAY_WORSE_STREAK, type HandoffData } from './logic';
import { clinicianLabel, formatDose, generatedQuestionText, itemSummary } from './format';
import type { Condition, Profile, UserText } from './types';

export function langT(lang: Lang) {
  return (x: L) => x[lang];
}

/** 用户原文：书写语言与输出语言不同时标注 */
export function original(u: UserText, lang: Lang): string {
  return u.writtenIn && u.writtenIn !== lang ? u.text + paren(langT(lang)(J.hOriginal), lang) : u.text;
}

/** 括注：英文用半角括号，中日文用全角括号 */
export const paren = (s: string, lang: Lang) => (lang === 'en' ? ` (${s})` : `（${s}）`);

export function handoffText(h: HandoffData, condition: Condition, profile: Profile | undefined, lang: Lang, generated: string, data: Parameters<typeof findItem>[0]): string {
  const tt = langT(lang);
  const c = tt(UI.colon);
  const L: string[] = [];
  const sec = (title: L) => L.push('', `■ ${tt(title)}`);
  const none = () => L.push(tt(J.hNone));

  L.push(tt(J.hTitle), tt(J.hDisclaimer), `${tt(J.hGenerated)}${c}${generated} · ${tt(J.hRange)}${c}${h.range.from} – ${h.range.to}`);
  if (profile?.displayName) L.push(`${tt(J.hName)}${c}${profile.displayName}`);
  if (profile?.birthYear) L.push(`${tt(J.hBirthYear)}${c}${profile.birthYear}`);
  if (profile?.otherConditions) L.push(`${tt(J.hOther)}${c}${original(profile.otherConditions, lang)}`);
  if (profile?.medications) L.push(`${tt(J.hMeds)}${c}${original(profile.medications, lang)}`);
  if (profile?.allergies) L.push(`${tt(J.hAllergies)}${c}${original(profile.allergies, lang)}`);
  const regions = condition.regionIds.filter(r => REGION_MAP[r]).map(r => tt(REGION_MAP[r].label));
  L.push(`${tt(J.hProblem)}${c}${original(condition.title, lang)}${regions.length ? ` · ${regions.join(tt(J.sep))}` : ''}`);
  // 精细地图：只显示最近一次保存的结果，按交接单语言重新生成
  const snap = condition.detailSnapshots?.at(-1);
  const snapText = snap && snapshotDescription(snap, lang);
  if (snap && snapText) {
    L.push(`${tt(J.hDetail)}${c}${snapText}${paren(snap.at.slice(0, 10), lang)}`);
    const imaging = snapshotImaging(snap, lang);
    if (imaging.length) L.push(`${tt(J.hDetailImaging)}${c}${imaging.join(tt(J.sep))}`);
  }

  sec(J.hTimeline);
  if (!h.visits.length) none();
  h.visits.forEach(v => L.push(`- ${v.date} · ${clinicianLabel(v, tt)}${v.diagnoses.length ? `${c}${v.diagnoses.map(d => original(d.text, lang)).join('; ')}${paren(tt(J.hTranscribed), lang)}` : ''}`));

  sec(J.hCurrent);
  if (!h.prescriptions.length) none();
  h.prescriptions.forEach(({ visit, item }) => {
    const name = item.exerciseId ? (EXERCISE_MAP[item.exerciseId] ? tt(EXERCISE_MAP[item.exerciseId].name) : item.exerciseId) : original(item.customExercise!.name, lang);
    L.push(`- ${name}${c}${formatDose(item.dose, tt)} · ${tt(J.hStarted)} ${visit.date} · ${tt(J.hBy)} ${clinicianLabel(visit, tt)}`);
    if (item.doctorWords) L.push(`  ${tt(J.hDoctorWords)}${c}“${original(item.doctorWords, lang)}”`);
  });

  sec(J.hRestrictions);
  if (!h.restrictions.length) none();
  h.restrictions.forEach(({ visit, item }) => L.push(`- ${original(item.text, lang)}${item.until ? ` · ${fmt(tt(J.untilLabel), { date: item.until })}` : ''} · ${clinicianLabel(visit, tt)} ${visit.date}`));

  sec(J.hAdherence);
  L.push(fmt(tt(J.hCoverage), { n: h.coverage.daysLogged, m: h.coverage.daysInRange }));
  h.adherence.filter(w => w.planned > 0).forEach(w => L.push(`- ${w.weekStart}${c}${tt(J.hDone)} ${w.done} · ${tt(J.hPartial)} ${w.partial} / ${tt(J.hPlanned)} ${w.planned}`));

  sec(J.hPain);
  const painWeeks = h.pain.filter(p => p.n > 0);
  if (!painWeeks.length) none();
  painWeeks.forEach(p => L.push(`- ${p.weekStart}${c}${tt(J.hMin)} ${p.min} · ${tt(J.hMean)} ${p.mean} · ${tt(J.hMax)} ${p.max}${paren(`${tt(J.hEntries)} ${p.n}`, lang)}`));

  sec(J.hDiscomfort);
  if (!h.discomfort.length) none();
  h.discomfort.forEach(d => L.push(`- ${itemSummary('prescription', d.entry.item, tt)}${c}${fmt(tt(J.hDiscomfortCounts), { mild: d.mild, stopped: d.stopped })}`));

  sec(J.hNextDayWorse);
  if (!h.nextDayWorse.length) none();
  else L.push(h.nextDayWorse.join(tt(J.sep)));
  if (h.nextDayWorseStreaks.length) {
    L.push(fmt(tt(J.hNextDayWorseStreaks), { n: NEXT_DAY_WORSE_STREAK }) + c);
    h.nextDayWorseStreaks.forEach(run => L.push(`- ${run.join(tt(J.sep))}`));
  }

  sec(J.hRechecks);
  if (!h.rechecks.length) none();
  h.rechecks.forEach(r => L.push(`- ${r.date}${c}${r.checkedFlagIds.map(id => (FLAG_SHORT[id] ? tt(FLAG_SHORT[id]) : id)).join(tt(J.sep))}`));

  sec(J.hConflicts);
  if (!h.conflicts.length) none();
  h.conflicts.forEach(cf => {
    const side = (r: typeof cf.a) => {
      const f = findItem(data, r);
      return f ? `${clinicianLabel(f.visit, tt)} ${f.visit.date}${c}${itemSummary(r.kind, f.item, tt)}` : '—';
    };
    L.push(`- ${side(cf.a)} ↔ ${side(cf.b)}`);
  });

  sec(J.hQuestions);
  if (!h.questions.length) none();
  h.questions.forEach(q => L.push(`- ${generatedQuestionText(data, q, tt) ?? original(q.text, lang)}`));

  return L.join('\n');
}
