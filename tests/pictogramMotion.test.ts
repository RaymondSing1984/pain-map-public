// 简笔画动画：关键帧结构、首帧不跳变、肢体长度合理、静态保持类动作不加动画
import { describe, expect, it } from 'vitest';
import { POSES, type P, type Pose } from '../src/components/pictograms';
import { MOTIONS, cycleMs, frames, movedProps, poseAt, startOffset } from '../src/components/pictogramMotion';
import { EXERCISES } from '../src/data/exercises';

const LIMBS = ['armN', 'armF', 'legN', 'legF'] as const;
const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const close = (a: Pose, b: Pose) => {
  for (const l of LIMBS) a[l].forEach((p, i) => expect(dist(p, b[l][i])).toBeLessThan(1e-6));
  for (const k of ['head', 'neck', 'hip'] as const) expect(dist(a[k], b[k])).toBeLessThan(1e-6);
};
/** 每段肢体长度（肩 / 髋 → 关节链） */
const segments = (p: Pose) => [
  ...[p.armN, p.armF].map((arm, i) => [i ? p.shF ?? p.neck : p.shN ?? p.neck, ...arm]),
  ...[p.legN, p.legF].map((leg, i) => [i ? p.hipF ?? p.hip : p.hipN ?? p.hip, ...leg]),
  [p.head, p.neck],
].flatMap(chain => chain.slice(1).map((q, i) => dist(chain[i], q)));

// 平面视角下本应缩短的肢体段：正面视角的前臂（外旋起始位指向前内侧）、俯视蚌式的上方小腿
const FORESHORTENED: Record<string, number[]> = { externalRotation: [1], clamshell: [5] };

describe('pictogram motions', () => {
  for (const [id, m] of Object.entries(MOTIONS)) {
    describe(id, () => {
      const base = POSES[id];
      it('对应已有姿势，关键帧肢体点数与基准一致', () => {
        expect(base).toBeDefined();
        expect(m.keys.length).toBeGreaterThanOrEqual(2);
        for (const k of m.keys) {
          if (!k) continue;
          for (const l of LIMBS) if (k[l]) expect(k[l]!.length).toBe(base[l].length);
          if (k.mid) expect(base.mid).toBeDefined();
        }
        for (const f of m.follow ?? []) {
          expect(base.props?.[f.prop]).toBeDefined();
          expect(base[f.limb][f.i]).toBeDefined();
        }
      });

      it('动画从基准姿势开始（首帧不跳变），且周期循环回到同一点', () => {
        const off = startOffset(m);
        const a = poseAt(base, m, off);
        if (m.keys.includes(null)) close(a, base);
        close(poseAt(base, m, off + cycleMs(m)), a);
      });

      it('所有关键帧在画布内，肢体长度变化不超过 35%', () => {
        const ref = segments(base);
        for (const f of frames(base, m)) {
          for (const l of LIMBS) for (const [x, y] of f[l]) {
            expect(x).toBeGreaterThanOrEqual(0);
            expect(x).toBeLessThanOrEqual(120);
            expect(y).toBeGreaterThanOrEqual(0);
            expect(y).toBeLessThanOrEqual(84);
          }
          segments(f).forEach((len, i) => {
            if (FORESHORTENED[id]?.includes(i)) return;
            expect(Math.abs(len - ref[i]) / ref[i], `${id} segment ${i}`).toBeLessThan(0.35);
          });
        }
      });

      it('与手相连的弹力带 / 水瓶随手移动', () => {
        const fs = frames(base, m);
        const moved = movedProps(base, fs[0], m);
        (base.props ?? []).forEach((p, i) => {
          if (p.t !== 'line') return;
          for (const l of LIMBS)
            base[l].forEach((j, k) => {
              if (j[0] === p.a[0] && j[1] === p.a[1]) expect((moved[i] as typeof p).a).toEqual(fs[0][l][k]);
            });
        });
      });
    });
  }

  it('静态保持的拉伸、放松类动作不加动画（避免看起来像弹震式拉伸）', () => {
    for (const e of EXERCISES) {
      if (!e.pose || (e.kind !== 'stretch' && e.kind !== 'release')) continue;
      expect(MOTIONS[e.pose], e.id).toBeUndefined();
    }
  });
});
