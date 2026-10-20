import { useEffect, useRef, useState, type RefObject } from 'react';
import { POSES, type P, type Pose, type Prop } from './pictograms';
import { MOTIONS, movedProps, poseAt, startOffset, type Motion } from './pictogramMotion';

const path = (pts: P[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');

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

function Figure({ pose }: { pose: Pose }) {
  const shN = pose.shN ?? pose.neck;
  const shF = pose.shF ?? pose.neck;
  const hipN = pose.hipN ?? pose.hip;
  const hipF = pose.hipF ?? pose.hip;
  const torso = pose.mid
    ? `M${pose.neck[0]} ${pose.neck[1]} Q${pose.mid[0]} ${pose.mid[1]} ${pose.hip[0]} ${pose.hip[1]}`
    : path([pose.neck, pose.hip]);
  return (
    <>
      <g className="pg-far">
        <path d={path([shF, ...pose.armF])} />
        <path d={path([hipF, ...pose.legF])} />
      </g>
      <g className="pg-near">
        {pose.shN && pose.shF && <path d={path([pose.shN, pose.shF])} />}
        {pose.hipN && pose.hipF && <path d={path([pose.hipN, pose.hipF])} />}
        <path d={torso} />
        <path d={path([pose.head, pose.neck])} className="pg-neck" />
        <path d={path([hipN, ...pose.legN])} />
        <path d={path([shN, ...pose.armN])} />
        <circle cx={pose.head[0]} cy={pose.head[1]} r={5.4} className="pg-head" />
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
      {pose.target?.map(([x, y], i) => (
        <g key={i} className="pg-target">
          <circle cx={x} cy={y} r={6.5} className="pg-target-halo" />
          <circle cx={x} cy={y} r={1.8} className="pg-target-dot" />
        </g>
      ))}
      <Figure pose={pose} />
      {showArrows && pose.arrows?.map(([a, b], i) => (
        <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="pg-arrow" markerEnd={`url(#${markerId})`} />
      ))}
    </svg>
  );
}
