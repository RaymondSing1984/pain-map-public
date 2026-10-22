/*
 * 精细地图的局部线稿与可点击子区域（项目内自绘，随项目 MIT 许可；见 docs/detail-map-design.md 第 6 节）。
 *
 * 坐标约定（膝部）：
 *   - 正面、背面视图按“内侧在左”绘制，渲染时按所选左右腿镜像（见 mirrorFor）。
 *   - 内侧、外侧视图都把膝前方画在右边，不镜像。
 *   - 点击区域可以略超出皮肤轮廓，保证手机上单指可点中（约 44 CSS 像素以上）。
 */
import type { DetailMapId } from '../data/types';

export interface ZoneShape {
  zone: string;
  /** SVG path */
  d: string;
}

export interface Landmark {
  kind: 'outline' | 'bone' | 'line';
  d: string;
}

export interface ViewShapes {
  viewBox: string;
  /** 正面 / 背面视图需要随左右腿镜像 */
  mirrorable: boolean;
  /** 方位标注，坐标为未镜像时的位置 */
  labels: { key: 'medial' | 'lateral' | 'anterior' | 'posterior'; x: number; y: number }[];
  landmarks: Landmark[];
  zones: ZoneShape[];
}

/** 膝前后视图的皮肤轮廓（大腿下段 → 小腿上段） */
const KNEE_FRONT_OUTLINE =
  'M58 40 L142 40 C145 75 144 100 141 122 C143 140 139 160 134 182 L131 230 L69 230 L66 182 C61 160 57 140 59 122 C56 100 55 75 58 40 Z';
/** 膝侧面轮廓：前方（右）有髌骨隆起，后方（左）是腘窝凹陷和小腿 */
const KNEE_SIDE_OUTLINE =
  'M126 40 C131 70 136 92 141 106 C144 118 141 130 133 142 C129 162 127 200 126 230 L80 230 C70 205 63 186 69 166 C75 152 80 141 78 129 C74 104 71 70 72 40 Z';

const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx} ${cy - ry} A${rx} ${ry} 0 1 1 ${cx} ${cy + ry} A${rx} ${ry} 0 1 1 ${cx} ${cy - ry} Z`;

export const DETAIL_SHAPES: Record<DetailMapId, Record<string, ViewShapes>> = {
  knee: {
    front: {
      viewBox: '30 36 140 198',
      mirrorable: true,
      labels: [
        { key: 'medial', x: 40, y: 56 },
        { key: 'lateral', x: 160, y: 56 },
      ],
      landmarks: [
        { kind: 'outline', d: KNEE_FRONT_OUTLINE },
        { kind: 'bone', d: ellipse(100, 112, 18, 22) },
        { kind: 'line', d: 'M60 138 L140 138' },
        { kind: 'bone', d: ellipse(100, 172, 4, 4) },
      ],
      zones: [
        { zone: 'kneeAntPatella', d: ellipse(100, 112, 27, 31) },
        { zone: 'kneeInfrapatellar', d: 'M84 145 L116 145 L113 180 L87 180 Z' },
        { zone: 'kneeMedialLine', d: 'M42 124 L71 126 L73 151 L44 155 Z' },
        { zone: 'kneeMedialBelow', d: 'M47 160 L75 155 L84 184 L55 192 Z' },
        { zone: 'kneeLateralLine', d: 'M158 124 L129 126 L127 151 L156 155 Z' },
        { zone: 'kneeLateralUpper', d: 'M158 82 L130 88 L128 120 L158 120 Z' },
      ],
    },
    medial: {
      viewBox: '46 36 112 198',
      mirrorable: false,
      labels: [
        { key: 'posterior', x: 58, y: 56 },
        { key: 'anterior', x: 146, y: 56 },
      ],
      landmarks: [
        { kind: 'outline', d: KNEE_SIDE_OUTLINE },
        { kind: 'bone', d: ellipse(135, 114, 6, 17) },
        { kind: 'line', d: 'M80 138 L134 140' },
      ],
      zones: [
        { zone: 'kneeAntPatella', d: ellipse(136, 114, 15, 27) },
        { zone: 'kneeMedialLine', d: 'M88 126 L119 126 L119 152 L88 152 Z' },
        { zone: 'kneeMedialBelow', d: 'M100 156 L130 154 L130 186 L100 188 Z' },
        { zone: 'kneePopliteal', d: 'M56 114 L86 114 L86 158 L56 162 Z' },
      ],
    },
    lateral: {
      viewBox: '46 36 112 198',
      mirrorable: false,
      labels: [
        { key: 'posterior', x: 58, y: 56 },
        { key: 'anterior', x: 146, y: 56 },
      ],
      landmarks: [
        { kind: 'outline', d: KNEE_SIDE_OUTLINE },
        { kind: 'bone', d: ellipse(135, 114, 6, 17) },
        { kind: 'line', d: 'M80 138 L134 140' },
        // 腓骨头
        { kind: 'bone', d: ellipse(98, 160, 5, 5) },
      ],
      zones: [
        { zone: 'kneeAntPatella', d: ellipse(136, 114, 15, 27) },
        { zone: 'kneeLateralUpper', d: 'M88 92 L119 92 L119 122 L88 122 Z' },
        { zone: 'kneeLateralLine', d: 'M88 126 L119 126 L119 152 L88 152 Z' },
        { zone: 'kneePopliteal', d: 'M56 114 L86 114 L86 158 L56 162 Z' },
      ],
    },
    back: {
      viewBox: '30 36 140 198',
      mirrorable: true,
      labels: [
        { key: 'medial', x: 40, y: 56 },
        { key: 'lateral', x: 160, y: 56 },
      ],
      landmarks: [
        { kind: 'outline', d: KNEE_FRONT_OUTLINE },
        { kind: 'line', d: 'M76 96 C80 118 84 130 90 140 M124 96 C120 118 116 130 110 140' },
        { kind: 'line', d: 'M82 172 C88 150 96 142 100 140 C104 142 112 150 118 172' },
      ],
      zones: [{ zone: 'kneePopliteal', d: 'M100 102 L130 134 L100 166 L70 134 Z' }],
    },
  },
};

/**
 * 正面、背面视图是否需要镜像。画稿内侧在左：
 * 从正面看右腿，内侧在观看者右边 → 镜像；从背面看右腿，内侧在观看者左边 → 不镜像。
 */
export function mirrorFor(view: string, leg: 'left' | 'right'): boolean {
  if (view === 'front') return leg === 'right';
  if (view === 'back') return leg === 'left';
  return false;
}

/** 视图左右宽度的中线，用于镜像 */
export function mirrorAxis(viewBox: string): number {
  const [x, , w] = viewBox.split(/\s+/).map(Number);
  return 2 * x + w;
}
