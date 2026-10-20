// 简笔画动画：在动作的起始姿势与 POSES 中的工作姿势之间插值关节点（纯函数，无依赖）。
// - POSES[id] 本身是“基准姿势”：静态显示、prefers-reduced-motion 时显示的就是它。
// - keys：动画关键帧，null 表示基准姿势本身；其余为对基准姿势的局部覆盖（只写会动的关节）。
//   动画顺序为 keys[0] → … → keys[n] → … → keys[0] 往返循环。
// - 只为“重复动作”（力量 / 活动度 / 步行）定义动画。静态保持的拉伸、放松类与等长收缩不加动画：
//   在拉伸姿势里来回进出容易被理解为弹震式拉伸，与“保持 20–30 秒”的剂量相矛盾。
import type { P, Pose, Prop } from './pictograms';

export type Joints = Pick<Pose, 'head' | 'neck' | 'hip' | 'mid' | 'shN' | 'shF' | 'hipN' | 'hipF' | 'armN' | 'armF' | 'legN' | 'legF'>;
type Limb = 'armN' | 'armF' | 'legN' | 'legF';

export interface Motion {
  keys: (Partial<Joints> | null)[];
  /** 去程（keys[0] → keys[n]）毫秒；默认 1100 */
  out?: number;
  /** 回程毫秒；默认 1600（多数动作要求“慢慢放下 / 3 秒回到原位”） */
  back?: number;
  /** 两端停留毫秒；默认 700 */
  hold?: number;
  /** 动画时是否显示方向箭头；默认 true */
  arrows?: boolean;
  /** 随某个关节平移的道具（props 下标 → 关节）；线段道具的端点若与关节重合会自动跟随 */
  follow?: { prop: number; limb: Limb; i: number }[];
}

export const MOTIONS: Record<string, Motion> = {
  // 下巴水平后收：头从前伸位回到中立位
  chinTuck: { keys: [{ head: [54.5, 12.5] }, null] },
  // 正面视角只能表现“左右侧倾”这一项（转头无法在平面简笔画中正确表现）
  neckRom: { keys: [{ head: [57.3, 22.5] }, { head: [62.7, 22.5] }], out: 1400, back: 1400, hold: 500 },
  // 弹力带划船：手臂从前方拉回
  scapularSqueeze: { keys: [{ armN: [[59, 31], [69, 35]], armF: [[58, 30], [68, 34]] }, null] },
  // 放松下垂的手臂前后小幅摆动（约 ±12°）
  pendulum: { keys: [{ armN: [[61.5, 47.7], [59, 59.5]] }, { armN: [[66.5, 47.7], [69, 59.5]] }], out: 1000, back: 1000, hold: 0 },
  // 手肘贴身，前臂从腹前向外转开
  externalRotation: { keys: [{ armN: [[52, 35], [57.5, 38]] }, null] },
  // 前臂沿墙从肩高滑到最高处
  wallSlide: { keys: [{ armN: [[70.5, 30], [71.5, 18]], armF: [[69.5, 31], [70.5, 19]] }, null] },
  // 坐直 → 以椅背为支点后仰
  thoracicExtension: {
    keys: [{ neck: [45.5, 30], head: [46.5, 22], armN: [[54.5, 23], [42.5, 20]], armF: [[52.5, 22], [41.5, 19]] }, null],
  },
  // 牛式（塌腰抬头）↔ 猫式（拱背低头，即基准姿势）
  catCow: { keys: [{ mid: [53, 58], neck: [66, 51], head: [71.5, 46] }, null], out: 1400, back: 1400, hold: 600, arrows: false },
  // 四点跪 → 对侧手腿同时伸直
  birdDog: { keys: [{ armN: [[65, 65], [65, 78]], legF: [[39, 78.5], [24, 79]] }, null] },
  // 仰卧屈膝 → 抬臀；双脚位置不动
  bridge: { keys: [{ hip: [54, 76], legN: [[63, 61], [72, 79], [77, 80]], legF: [[61.5, 61.5], [70.5, 79], [75.5, 80]] }, null] },
  // 双膝并拢 → 上方膝盖打开，双脚始终并拢
  clamshell: { keys: [{ legN: [[68, 74.5], [57, 78.5]] }, null] },
  // 上方伸直的腿从放平位抬起
  sideLegRaise: { keys: [{ legN: [[69, 73], [86, 74], [88, 70]] }, null] },
  // 伸直腿从地面抬到对侧屈膝高度
  straightLegRaise: { keys: [{ legN: [[69, 77], [84, 78], [85.5, 74]] }, null] },
  // 坐 → 前倾离座（基准姿势）→ 站直；坐下时同样经过前倾
  sitToStand: {
    keys: [
      {
        hip: [40, 54], neck: [42, 30], head: [44, 22],
        armN: [[48, 38], [55, 42]], armF: [[47, 39], [54, 43]],
        legN: [[58.5, 55.5], [58, 80], [63, 81]], legF: [[57, 56.5], [56.5, 80], [61.5, 81]],
      },
      null,
      {
        hip: [56, 45], neck: [56.5, 21], head: [58, 13],
        armN: [[63, 29], [70, 31]], armF: [[62, 30], [69, 32]],
        legN: [[57.5, 62], [58, 80], [63, 81]], legF: [[56, 62.5], [56.5, 80], [61.5, 81]],
      },
    ],
    out: 1600,
    back: 2200,
  },
  // 全脚掌着地 → 踮脚；前脚掌接触点不动，手扶墙不动
  heelRaise: {
    keys: [
      {
        head: [58, 13], neck: [56, 21], hip: [56, 45],
        armN: [[63, 30], [71.5, 27]], armF: [[62, 31], [70.5, 28]],
        legN: [[56.5, 62], [56, 79], [61, 80]], legF: [[55, 62], [54.5, 79], [59.5, 80]],
      },
      null,
    ],
  },
  // 脚跟不动，前脚掌抬起
  toeRaise: { keys: [{ legN: [[52, 55], [52, 79], [57, 80.5]], legF: [[50, 56], [50, 79], [55, 80.5]] }, null] },
  // 手伸出桌边，手腕由下往上卷起（腕伸肌 / 腕屈肌力量训练共用此图）；水瓶随手移动
  wristCurl: {
    keys: [{ armN: [[52, 49], [66, 49], [69.5, 52.5]] }, { armN: [[52, 49], [66, 49], [69.5, 45.5]] }],
    out: 1100,
    back: 1800,
    follow: [{ prop: 3, limb: 'armN', i: 2 }],
  },
  // 步行：前后腿与对侧手臂交替（基准姿势与其镜像之间往返）
  walking: {
    keys: [
      {
        armN: [[56, 31], [61, 40]], armF: [[45, 31], [42, 41]],
        legN: [[46, 61], [38, 76], [42, 79.5]], legF: [[56, 61], [60, 78], [65, 78.5]],
      },
      null,
    ],
    out: 650,
    back: 650,
    hold: 0,
  },
};

const lerpP = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const JOINT_KEYS = ['head', 'neck', 'hip', 'mid', 'shN', 'shF', 'hipN', 'hipF'] as const;
const LIMBS: Limb[] = ['armN', 'armF', 'legN', 'legF'];

/** 关键帧的完整姿势 */
export const frames = (base: Pose, m: Motion): Pose[] => m.keys.map(k => (k ? { ...base, ...k } : base));

/** 两个姿势之间插值（只插值关节，道具 / 目标 / 箭头取自 a） */
export function lerpPose(a: Pose, b: Pose, t: number): Pose {
  const out: Pose = { ...a };
  for (const k of JOINT_KEYS) {
    const pa = a[k];
    const pb = b[k];
    if (pa && pb) out[k] = lerpP(pa, pb, t);
  }
  for (const l of LIMBS) out[l] = a[l].map((p, i) => lerpP(p, b[l][i] ?? p, t));
  return out;
}

const ease = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * u);

/** 一个往返周期的时长（毫秒） */
export function cycleMs(m: Motion): number {
  const hold = m.hold ?? 700;
  return (m.out ?? 1100) + (m.back ?? 1600) + 2 * hold;
}

/** 关键帧序列上的位置 s ∈ [0, n-1] → 姿势 */
function along(fs: Pose[], s: number): Pose {
  const i = Math.min(fs.length - 2, Math.floor(s));
  return lerpPose(fs[i], fs[i + 1], s - i);
}

/**
 * 周期内时间 → 关键帧位置。时间轴：起点停留 → 去程 → 终点停留 → 回程。
 * 返回 s ∈ [0, n-1]，缓动作用于整趟去程 / 回程（中间关键帧不停顿）。
 */
export function positionAt(m: Motion, ms: number): number {
  const n = m.keys.length - 1;
  const hold = m.hold ?? 700;
  const out = m.out ?? 1100;
  const back = m.back ?? 1600;
  let t = ms % cycleMs(m);
  if (t < hold) return 0;
  t -= hold;
  if (t < out) return ease(t / out) * n;
  t -= out;
  if (t < hold) return n;
  t -= hold;
  return (1 - ease(t / back)) * n;
}

/** 让动画从基准姿势开始（避免首帧跳变）：返回周期内对应基准姿势的时间点 */
export function startOffset(m: Motion): number {
  const n = m.keys.length - 1;
  const hold = m.hold ?? 700;
  const out = m.out ?? 1100;
  const b = m.keys.indexOf(null);
  if (b === 0) return 0;
  if (b === n) return hold + out;
  if (b > 0) return hold + (out * Math.acos(1 - (2 * b) / n)) / Math.PI;
  // 基准姿势不在关键帧中（如钟摆、左右侧倾、步行镜像以外）：从去程中点开始
  return hold + out / 2;
}

/** 道具跟随：线段端点与基准关节重合的随该关节移动；follow 列出的道具整体平移 */
export function movedProps(base: Pose, cur: Pose, m: Motion): Prop[] {
  const props = base.props ?? [];
  if (cur === base) return props;
  const joints: [P, P][] = [];
  for (const l of LIMBS) base[l].forEach((p, i) => joints.push([p, cur[l][i]]));
  const track = (p: P): P => joints.find(([b]) => b[0] === p[0] && b[1] === p[1])?.[1] ?? p;
  return props.map((p, idx) => {
    const f = m.follow?.find(x => x.prop === idx);
    if (f) {
      const [bx, by] = base[f.limb][f.i];
      const [cx, cy] = cur[f.limb][f.i];
      const dx = cx - bx;
      const dy = cy - by;
      if (p.t === 'rect') return { ...p, x: p.x + dx, y: p.y + dy };
      if (p.t === 'ball') return { ...p, x: p.x + dx, y: p.y + dy };
    }
    if (p.t === 'line') return { ...p, a: track(p.a), b: track(p.b) };
    return p;
  });
}

/** 周期内 ms 时刻的姿势 */
export function poseAt(base: Pose, m: Motion, ms: number): Pose {
  return along(frames(base, m), positionAt(m, ms));
}
