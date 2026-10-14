import { POSES, type P, type Pose, type Prop } from './pictograms';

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

export function Pictogram({ pose: id, label }: { pose: string; label: string }) {
  const pose = POSES[id];
  if (!pose) return null;
  const markerId = `arrow-${id}`;
  return (
    <svg className="pictogram" viewBox="0 0 120 90" role="img" aria-label={label}>
      <defs>
        <marker id={markerId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="pg-arrowhead" />
        </marker>
      </defs>
      <Props props={pose.props ?? []} />
      {pose.target?.map(([x, y], i) => (
        <g key={i} className="pg-target">
          <circle cx={x} cy={y} r={6.5} className="pg-target-halo" />
          <circle cx={x} cy={y} r={1.8} className="pg-target-dot" />
        </g>
      ))}
      <Figure pose={pose} />
      {pose.arrows?.map(([a, b], i) => (
        <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="pg-arrow" markerEnd={`url(#${markerId})`} />
      ))}
    </svg>
  );
}
