import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { UPDATES, UPDATES_UI } from '../src/data/updates';
import { parseHash } from '../src/route';
import { validateI18n } from './i18nCheck';

const checkedAt = (p: string) => new Date(JSON.parse(readFileSync(p, 'utf-8')).summary.checkedAt).getTime();

describe('医疗数据更新记录', () => {
  it('三语完整', () => {
    expect(validateI18n({ UPDATES, UPDATES_UI }, 'updates')).toEqual([]);
  });
  it('按验证时间从新到旧，审核记录文件存在', () => {
    const times = UPDATES.map(u => Date.parse(u.verifiedAt));
    expect(times.every(Number.isFinite)).toBe(true);
    expect([...times].sort((a, b) => b - a)).toEqual(times);
    for (const u of UPDATES) expect(existsSync(u.record), u.record).toBe(true);
  });
  it('最新一条的验证时间与当前 verification.json 一致（新核对后要加记录）', () => {
    const latest = Math.max(
      checkedAt('audits/evidence-trace-2026-10-20/verification.json'),
      checkedAt('audits/detail-map-2026-10-22/verification.json'),
    );
    // verifiedAt 精确到秒
    expect(Math.abs(Date.parse(UPDATES[0].verifiedAt) - latest)).toBeLessThan(1000);
  });
  it('路由 #/updates', () => {
    expect(parseHash('#/updates')).toEqual({ top: 'updates', path: [] });
  });
});
