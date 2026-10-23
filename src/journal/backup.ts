// 导出 / 导入（设计文档 3.3；试用版导入只支持“全部替换”，见 10.1）。
// 导出是用户点击触发的本地下载，不经网络。导入前做结构校验并给出预览，写入前界面会先自动下载当前数据快照。

import { EXERCISE_MAP } from '../data/exercises';
import { RED_FLAG_MAP } from '../data/redFlags';
import { isLocalDate } from './logic';
import { SCHEMA_VERSION, emptyMeta } from './store';
import { RECORD_STORES, type JournalData, type Meta } from './types';

export const EXPORT_FORMAT = 'painmap-journal';

export interface JournalExport {
  format: typeof EXPORT_FORMAT;
  formatVersion: number;
  exportedAt: string;
  appBuild: string;
  /** 引用到的库内容 id，便于将来追溯 */
  contentRefs: { exerciseIds: string[]; redFlagIds: string[] };
  data: JournalData;
  /** 试用计数（不含健康内容），换设备后保留 */
  meta: Pick<Meta, 'firstUseAt' | 'counters'>;
}

export function buildExport(data: JournalData, meta: Meta, now: string, appBuild: string): JournalExport {
  const exerciseIds = new Set<string>();
  data.visits.forEach(v => v.prescriptions.forEach(p => p.exerciseId && exerciseIds.add(p.exerciseId)));
  const redFlagIds = new Set(data.rechecks.flatMap(r => r.checkedFlagIds));
  return {
    format: EXPORT_FORMAT,
    formatVersion: SCHEMA_VERSION,
    exportedAt: now,
    appBuild,
    contentRefs: { exerciseIds: [...exerciseIds].sort(), redFlagIds: [...redFlagIds].sort() },
    data,
    meta: { firstUseAt: meta.firstUseAt, counters: meta.counters },
  };
}

export const exportFileName = (date: string) => `painmap-journal-${date}.json`;

export type ImportError =
  | { code: 'notJson' }
  | { code: 'wrongFormat' }
  | { code: 'futureVersion'; version: number }
  | { code: 'badField'; path: string };

export interface ImportPreview {
  counts: Record<(typeof RECORD_STORES)[number], number>;
  hasProfile: boolean;
  exportedAt: string;
  /** 引用了库里已不存在的动作 / 危险信号（保留记录，界面显示“已下线”） */
  unknownExerciseIds: string[];
  unknownRedFlagIds: string[];
}

export type ImportResult = { ok: true; data: JournalData; meta: Pick<Meta, 'firstUseAt' | 'counters'>; preview: ImportPreview } | { ok: false; errors: ImportError[] };

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === 'string';

/** 解析并校验备份文件。只做结构与引用检查，不改写内容；未来版本的文件拒绝导入（不能降级）。 */
export function parseImport(raw: string): ImportResult {
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return { ok: false, errors: [{ code: 'notJson' }] };
  }
  if (!isObj(json) || json.format !== EXPORT_FORMAT || typeof json.formatVersion !== 'number' || !isObj(json.data))
    return { ok: false, errors: [{ code: 'wrongFormat' }] };
  if (json.formatVersion > SCHEMA_VERSION) return { ok: false, errors: [{ code: 'futureVersion', version: json.formatVersion }] };
  // 将来 formatVersion < SCHEMA_VERSION 时在这里接迁移函数（与 IndexedDB 升级共用）

  const d = json.data;
  const errors: ImportError[] = [];
  const bad = (path: string) => errors.push({ code: 'badField', path });

  for (const s of RECORD_STORES) {
    if (!Array.isArray(d[s])) {
      bad(`data.${s}`);
      continue;
    }
    (d[s] as unknown[]).forEach((r, i) => {
      if (!isObj(r) || !isStr(r.id) || !isStr(r.createdAt) || !isStr(r.updatedAt)) bad(`data.${s}[${i}]`);
      else if ('date' in r && !isLocalDate(r.date)) bad(`data.${s}[${i}].date`);
    });
  }
  if (d.profile !== undefined && !isObj(d.profile)) bad('data.profile');
  if (errors.length) return { ok: false, errors };

  const data = d as unknown as JournalData;
  for (const [i, v] of data.visits.entries()) {
    if (!Array.isArray(v.prescriptions) || !Array.isArray(v.restrictions) || !Array.isArray(v.conditionIds)) bad(`data.visits[${i}]`);
    else
      [...v.prescriptions, ...v.restrictions].forEach((item, j) => {
        if (!isObj(item) || !isStr(item.id) || !isObj(item.status)) bad(`data.visits[${i}].items[${j}]`);
      });
  }
  if (errors.length) return { ok: false, errors };

  const exerciseIds = data.visits.flatMap(v => v.prescriptions.map(p => p.exerciseId).filter(isStr));
  const flagIds = data.rechecks.flatMap(r => r.checkedFlagIds ?? []);
  const metaIn: Partial<Pick<Meta, 'firstUseAt' | 'counters'>> = isObj(json.meta) ? json.meta : {};
  return {
    ok: true,
    data,
    meta: { firstUseAt: metaIn.firstUseAt, counters: { ...emptyMeta().counters, ...(isObj(metaIn.counters) ? metaIn.counters : {}) } },
    preview: {
      counts: Object.fromEntries(RECORD_STORES.map(s => [s, (data[s] as unknown[]).filter(r => !(r as { deletedAt?: string }).deletedAt).length])) as ImportPreview['counts'],
      hasProfile: !!data.profile,
      exportedAt: isStr(json.exportedAt) ? json.exportedAt : '',
      unknownExerciseIds: [...new Set(exerciseIds.filter(id => !EXERCISE_MAP[id]))],
      unknownRedFlagIds: [...new Set(flagIds.filter(id => !RED_FLAG_MAP[id]))],
    },
  };
}

/** 触发本地下载（Blob + <a download>），不经网络 */
export function downloadJson(obj: unknown, fileName: string) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
