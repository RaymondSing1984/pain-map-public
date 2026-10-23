import { useEffect, useRef, useState, type RefObject } from 'react';
import { POSES, type P, type Pose, type Prop } from './pictograms';
import { MOTIONS, movedProps, poseAt, startOffset, type Motion } from './pictogramMotion';

function Props({ props }: { props: Prop[] }) {
  return (
    <g className="pg-prop">
      {props.map((p, i) => {
        switch (p.t) {
          case 'floor':
            return <line key={i} x1={2} y1={p.y} x2={118} y2={p.y} />;
          case 'wall':
            return <line key={i} x1={p.x} y1={p.y1 ?? 2} x2={p.x} y2={p.y2 ?? 82} className="pg-wall" />;
          case 'chair': {
            const backX = p.side === 'left' ? p.x : p.x + p.w;
            return (
              <g key={i}>
                <line x1={p.x} y1={p.y} x2={p.x + p.w} y2={p.y} className="pg-thick" />
                <line x1={backX} y1={p.y} x2={backX} y2={p.y - p.back} className="pg-thick" />
                <line x1={p.x + 1} y1={p.y} x2={p.x + 1} y2={82} />
                <line x1={p.x + p.w - 1} y1={p.y} x2={p.x + p.w - 1} y2={82} />
              </g>
            );
          }
          case 'chairFront':
            return (
              <g key={i}>
                <line x1={p.x} y1={p.y} x2={p.x + p.w} y2={p.y} className="pg-thick" />
                <line x1={p.x + 1} y1={p.y} x2={p.x + 1} y2={82} />
                <line x1={p.x + p.w - 1} y1={p.y} x2={p.x + p.w - 1} y2={82} />
              </g>
            );
          case 'table':
            return (
              <g key={i}>
                <line x1={p.x} y1={p.y} x2={p.x + p.w} y2={p.y} className="pg-thick" />
                <line x1={p.x + p.w - 2} y1={p.y} x2={p.x + p.w - 2} y2={82} />
              </g>
            );
          case 'ball':
            return <circle key={i} cx={p.x} cy={p.y} r={p.r} className="pg-ball" />;
          case 'line':
            return <line key={i} x1={p.a[0]} y1={p.a[1]} x2={p.b[0]} y2={p.b[1]} className="pg-band" />;
          case 'rect':
            return <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r ?? 0.6} className="pg-rect" />;
        }
      })}
    </g>
  );
}

// —— 有体积的人体剪影 ——
// 每段肢体画成两端半径不同的圆头锥形（两圆的外公切线 + 两端圆弧），关节处自然衔接。
// 半径单位同 viewBox（站立全身约 70 单位高）；按段顺序：手臂 上臂 / 前臂 / 手，腿 大腿 / 小腿 / 脚。
const ARM_R: [number, number][] = [[2.4, 1.9], [1.8, 1.35], [1.3, 0.9]];
const LEG_R: [number, number][] = [[3.7, 2.6], [2.5, 1.6], [1.7, 1.0]];
const NECK_R: [number, number] = [2.1, 2.3];
const CHEST_R = 5.2;
const WAIST_R = 4.6;
const PELVIS_R = 5;
const HEAD_R = 5.4;

const f = (n: number) => Math.round(n * 100) / 100;

/** 从 a（半径 ra）到 b（半径 rb）的圆头锥形 */
function taper(a: P, ra: number, b: P, rb: number): string {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const d = Math.hypot(dx, dy);
  if (d <= Math.abs(ra - rb) + 0.01) {
    const [c, r] = ra >= rb ? [a, ra] : [b, rb];
    return `M${f(c[0] - r)} ${f(c[1])}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`;
  }
  const t = Math.atan2(dy, dx);
  const phi = Math.acos((ra - rb) / d);
  const pt = (c: P, r: number, ang: number) => `${f(c[0] + r * Math.cos(ang))} ${f(c[1] + r * Math.sin(ang))}`;
  const bigB = 2 * phi > Math.PI ? 1 : 0;
  return `M${pt(a, ra, t + phi)}L${pt(b, rb, t + phi)}A${rb} ${rb} 0 ${bigB} 0 ${pt(b, rb, t - phi)}L${pt(a, ra, t - phi)}A${ra} ${ra} 0 ${1 - bigB} 0 ${pt(a, ra, t + phi)}Z`;
}

/** 一条肢体（起点 + 各关节）按段画成锥形 */
function limb(start: P, joints: P[], radii: [number, number][]): string {
  const pts = [start, ...joints];
  return pts.slice(1).map((p, i) => taper(pts[i], radii[Math.min(i, radii.length - 1)][0], p, radii[Math.min(i, radii.length - 1)][1])).join('');
}

/** 沿 a→b 方向移动 dist */
const toward = (a: P, b: P, dist: number): P => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [a[0] + ((b[0] - a[0]) / d) * dist, a[1] + ((b[1] - a[1]) / d) * dist];
};

/** 躯干：侧面为胸—腰—骨盆三段锥形（肩线略高于颈点）；正面为两肩、两髋围成的圆角四边形 */
function torso(pose: Pose): string {
  if (pose.shN && pose.shF) {
    const hipN = pose.hipN ?? pose.hip;
    const hipF = pose.hipF ?? pose.hip;
    const chest = taper(pose.shN, 2.6, pose.shF, 2.6);
    const body = `M${f(pose.shN[0])} ${f(pose.shN[1])}L${f(pose.shF[0])} ${f(pose.shF[1])}L${f(hipF[0])} ${f(hipF[1])}L${f(hipN[0])} ${f(hipN[1])}Z`;
    return chest + body + taper(hipN, 3.6, hipF, 3.6);
  }
  // mid 是二次贝塞尔曲线的控制点（弓背 / 塌腰），不在曲线上：沿曲线取点，半径按胸—腰—骨盆插值
  const ctrl = pose.mid ?? ([(pose.neck[0] + pose.hip[0]) / 2, (pose.neck[1] + pose.hip[1]) / 2] as P);
  const at = (t: number): P => [
    (1 - t) ** 2 * pose.neck[0] + 2 * (1 - t) * t * ctrl[0] + t ** 2 * pose.hip[0],
    (1 - t) ** 2 * pose.neck[1] + 2 * (1 - t) * t * ctrl[1] + t ** 2 * pose.hip[1],
  ];
  const r = (t: number) => (t < 0.5 ? CHEST_R + (WAIST_R - CHEST_R) * (t / 0.5) : WAIST_R + (PELVIS_R - WAIST_R) * ((t - 0.5) / 0.5));
  const ts = [0, 0.25, 0.5, 0.75, 1];
  const pts = ts.map(at);
  pts[0] = toward(pose.neck, pts[1], CHEST_R - 1.8);
  return pts.slice(1).map((p, i) => taper(pts[i], r(ts[i]), p, r(ts[i + 1]))).join('');
}

function Figure({ pose }: { pose: Pose }) {
  const shN = pose.shN ?? pose.neck;
  const shF = pose.shF ?? pose.neck;
  const hipN = pose.hipN ?? pose.hip;
  const hipF = pose.hipF ?? pose.hip;
  const armN = limb(shN, pose.armN, ARM_R);
  const legN = limb(hipN, pose.legN, LEG_R);
  const head = `M${f(pose.head[0] - HEAD_R)} ${f(pose.head[1])}a${HEAD_R} ${HEAD_R} 0 1 0 ${2 * HEAD_R} 0a${HEAD_R} ${HEAD_R} 0 1 0 ${-2 * HEAD_R} 0Z`;
  return (
    <>
      <g className="pg-far">
        <path d={limb(shF, pose.armF, ARM_R)} />
        <path d={limb(hipF, pose.legF, LEG_R)} />
      </g>
      <g className="pg-near">
        <path d={torso(pose)} className="pg-torso" />
        <path d={taper(pose.head, NECK_R[0], pose.neck, NECK_R[1])} />
        <path d={head} className="pg-head" />
        {/* 近侧腿、近侧手臂：先画背景色外框，把它们和身后的躯干、远侧肢体分开，再填实色 */}
        <path d={legN} className="pg-gap" />
        <path d={legN} />
        <path d={armN} className="pg-gap" />
        <path d={armN} />
      </g>
    </>
  );
}

const reducedMotion = () =>
  typeof window === 'undefined' || !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * 有动画定义且用户未要求减少动态效果时，用 requestAnimationFrame 在关键帧之间插值。
 * 首次渲染（含服务端渲染 / 测试）始终是静态基准姿势；离开视口时暂停。
 */
function useAnimatedPose(base: Pose | undefined, motion: Motion | undefined, svg: RefObject<SVGSVGElement>) {
  const [state, setState] = useState({ base, pose: base });
  useEffect(() => {
    const setCur = (pose: Pose | undefined) => setState({ base, pose });
    setCur(base);
    const el = svg.current;
    if (!base || !motion || !el) return;
    let raf = 0;
    let visible = true;
    let reduce = reducedMotion();
    // 累计播放时间：暂停（离开视口）后从原处继续，不跳帧
    let elapsed = startOffset(motion);
    let last = 0;
    const tick = (now: number) => {
      if (last) elapsed += Math.min(now - last, 100);
      last = now;
      setCur(poseAt(base, motion, elapsed));
      raf = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      if (reduce) {
        elapsed = startOffset(motion);
        setCur(base);
      } else if (visible) raf = requestAnimationFrame(tick);
    };
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMq = () => {
      reduce = reducedMotion();
      update();
    };
    mq?.addEventListener?.('change', onMq);
    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(entries => {
        visible = entries.some(e => e.isIntersecting);
        update();
      });
      io.observe(el);
    } else update();
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      mq?.removeEventListener?.('change', onMq);
    };
  }, [base, motion, svg]);
  // 换了动作时，在新的动画开始前先显示新的基准姿势
  return state.base === base ? state.pose : base;
}

export function Pictogram({ pose: id, label }: { pose: string; label: string }) {
  const base = POSES[id];
  const motion = MOTIONS[id];
  const svg = useRef<SVGSVGElement>(null);
  const pose = useAnimatedPose(base, motion, svg);
  if (!base || !pose) return null;
  const animating = !!motion && pose !== base;
  const showArrows = !animating || motion.arrows !== false;
  const markerId = `arrow-${id}`;
  return (
    <svg ref={svg} className="pictogram" viewBox="0 0 120 90" role="img" aria-label={label}>
      <defs>
        <marker id={markerId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="pg-arrowhead" />
        </marker>
      </defs>
      <Props props={motion ? movedProps(base, pose, motion) : base.props ?? []} />
      <Figure pose={pose} />
      {/* 目标部位画在人体上面，否则会被实心剪影挡住 */}
      {pose.target?.map(([x, y], i) => (
        <g key={i} className="pg-target">
          <circle cx={x} cy={y} r={5} className="pg-target-halo" />
          <circle cx={x} cy={y} r={1.6} className="pg-target-dot" />
        </g>
      ))}
      {showArrows && pose.arrows?.map(([a, b], i) => (
        <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="pg-arrow" markerEnd={`url(#${markerId})`} />
      ))}
    </svg>
  );
}
