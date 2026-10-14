import { useMemo, useRef, type MouseEvent, type KeyboardEvent } from 'react';
import { BODY, VIEWBOX, centroid, sideOf, type Shape } from '../model/bodyModel';
import { REGION_MAP } from '../data/regions';
import type { View } from '../data/types';
import { useLang } from '../i18n';

export type Side = 'left' | 'right' | 'center';
/** regionId → 选中的侧别 */
export type Selection = Record<string, Side[]>;

interface Props {
  view: View;
  /** 交互模式：传入 selection 与 onPick */
  selection?: Selection;
  onPick?: (region: string, side: Side) => void;
  /** 展示模式：高亮这些区域（用于“肌肉位置示意”小图） */
  highlight?: string[];
  className?: string;
  label?: string;
}

/** 点到多边形之外时，吸附到距离小于该值的最近区域（单位：viewBox 坐标） */
const SNAP_DISTANCE = 9;

function parsePoints(points: string): [number, number][] {
  const n = points.trim().split(/\s+/).map(Number);
  const out: [number, number][] = [];
  for (let i = 0; i < n.length; i += 2) out.push([n[i], n[i + 1]]);
  return out;
}

function distToSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

export function BodyMap({ view, selection, onPick, highlight, className, label }: Props) {
  const { t } = useLang();
  const svgRef = useRef<SVGSVGElement>(null);
  const shapes = BODY[view];
  const geo = useMemo(
    () =>
      shapes.map(s => {
        const c = centroid(s.points);
        return { shape: s, pts: parsePoints(s.points), side: sideOf(view, c[0]) as Side };
      }),
    [shapes, view]
  );

  const interactive = !!onPick;

  const isOn = (s: Shape, side: Side) => {
    if (highlight) return highlight.includes(s.region);
    const sides = selection?.[s.region];
    return !!sides && (sides.includes(side) || (side === 'center' && sides.length > 0));
  };

  // 点击空白处：找最近的多边形边
  const handleSvgClick = (e: MouseEvent<SVGSVGElement>) => {
    if (!onPick || (e.target as Element).tagName === 'polygon') return;
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    let best: (typeof geo)[number] | null = null;
    let bestD = Infinity;
    for (const g of geo) {
      for (let i = 0; i < g.pts.length; i++) {
        const [ax, ay] = g.pts[i];
        const [bx, by] = g.pts[(i + 1) % g.pts.length];
        const d = distToSegment(pt.x, pt.y, ax, ay, bx, by);
        if (d < bestD) {
          bestD = d;
          best = g;
        }
      }
    }
    if (best && bestD <= SNAP_DISTANCE) onPick(best.shape.region, best.side);
  };

  const onKey = (e: KeyboardEvent<SVGPolygonElement>, region: string, side: Side) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onPick?.(region, side);
    }
  };

  const sideText = (side: Side) => (side === 'center' ? '' : ` (${t(side === 'left' ? { zh: '左', en: 'left', ja: '左' } : { zh: '右', en: 'right', ja: '右' })})`);

  return (
    <svg
      ref={svgRef}
      className={`body-map ${interactive ? 'is-interactive' : ''} ${className ?? ''}`}
      viewBox={VIEWBOX}
      role={interactive ? 'group' : 'img'}
      aria-label={label}
      onClick={handleSvgClick}
    >
      {geo.map(({ shape, side }, i) => {
        const on = isOn(shape, side);
        const region = REGION_MAP[shape.region];
        const name = region ? t(region.label) + sideText(side) : shape.region;
        return (
          <polygon
            key={i}
            points={shape.points}
            className={on ? 'on' : undefined}
            data-region={shape.region}
            {...(interactive
              ? {
                  tabIndex: 0,
                  role: 'button',
                  'aria-pressed': on,
                  'aria-label': name,
                  onClick: () => onPick!(shape.region, side),
                  onKeyDown: (e: KeyboardEvent<SVGPolygonElement>) => onKey(e, shape.region, side),
                }
              : {})}
          >
            {interactive && <title>{name}</title>}
          </polygon>
        );
      })}
    </svg>
  );
}

/** 某区域在哪些视图中出现（肌肉位置小图只渲染相关视图） */
export function viewsOf(regions: string[]): View[] {
  return (['front', 'back'] as View[]).filter(v => BODY[v].some(s => regions.includes(s.region)));
}
