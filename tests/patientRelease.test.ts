// 初版发布前患者使用验收（docs/audits/PATIENT_RELEASE_TEST_2026-10-16.md）F-01 ~ F-03 回归测试
import { describe, expect, it } from 'vitest';
import { BODY, sideOfShape } from '../src/model/bodyModel';
import type { View } from '../src/data/types';
import { RED_FLAGS } from '../src/data/redFlags';
import { REGION_MAP } from '../src/data/regions';
import { UNANSWERED, confirmNone, gatesGeneralInfo, toggle, toggleNone } from '../src/flagState';

describe('F-02：成对部位侧别', () => {
  for (const view of ['front', 'back'] as View[]) {
    it(`${view}：除真正跨中线的图形外，每个成对部位都同时有左、右，不会落入居中`, () => {
      const byRegion = new Map<string, Set<string>>();
      for (const s of BODY[view]) {
        const side = sideOfShape(view, s.points);
        if (!byRegion.has(s.region)) byRegion.set(s.region, new Set());
        byRegion.get(s.region)!.add(side);
      }
      for (const [region, sides] of byRegion) {
        if (sides.has('center')) {
          // 居中部位不能同时带左右（否则同一部位侧别混乱）
          expect(sides.has('left') || sides.has('right'), `${view}/${region}`).toBe(false);
        } else if (sides.size === 2) {
          expect(sides, `${view}/${region}`).toEqual(new Set(['left', 'right']));
        }
      }
    });
  }

  it('大腿内后侧（背面）左右图形分别识别为左、右', () => {
    const sides = BODY.back.filter(s => s.region === 'innerThighBack').map(s => sideOfShape('back', s.points));
    expect(sides.sort()).toEqual(['left', 'right']);
  });

  it('后脑勺图形跨中线，仍视为居中', () => {
    const head = BODY.back.find(s => s.region === 'headBack')!;
    expect(sideOfShape('back', head.points)).toBe('center');
  });
});

describe('F-03：“以上都没有”可撤回', () => {
  it('再次点击回到未作答，不会保持确认', () => {
    expect(toggleNone(confirmNone())).toEqual(UNANSWERED);
    expect(toggleNone(UNANSWERED)).toEqual(confirmNone());
  });

  it('勾选症状后取消“以上都没有”互斥：勾选症状覆盖确认', () => {
    expect(toggle(confirmNone(), 'chestPain')).toEqual({ kind: 'some', ids: ['chestPain'] });
  });
});

describe('F-01：当天就医同样默认折叠一般资料', () => {
  it('emergency 与 sameDay 都折叠，urgent 与无信号不折叠', () => {
    const of = (level: string) => RED_FLAGS.find(f => f.level === level)!.id;
    expect(gatesGeneralInfo([of('emergency')])).toBe(true);
    expect(gatesGeneralInfo([of('sameDay')])).toBe(true);
    expect(gatesGeneralInfo([of('urgent')])).toBe(false);
    expect(gatesGeneralInfo([])).toBe(false);
  });

  it('跟腱断裂（含“尽量不负重”）属于折叠分支，且在跟腱部位可见', () => {
    expect(gatesGeneralInfo(['achillesRupture'])).toBe(true);
    expect(REGION_MAP.achilles.redFlags).toContain('achillesRupture');
  });
});
