/*
 * 精细地图的局部线稿与可点击子区域（项目内自绘，随项目 MIT 许可；见 docs/detail-map-design.md 第 6 节）。
 *
 * 坐标约定（膝部）：
 *   - 正面、背面视图按“内侧在左”绘制，渲染时按所选左右腿镜像（见 mirrorFor）。
 *   - 内侧、外侧视图都把膝前方画在右边，不镜像。
 *   - 点击区域可以略超出皮肤轮廓，保证手机上单指可点中（约 44 CSS 像素以上）。
 * 坐标约定（腰部）：从背后看，人的左侧在观看者左边，不镜像；左右两侧对称的子区域画成两块同 id 的图形，
 *   左右侧由“哪一侧”问题另行记录。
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

export type OrientationKey = 'medial' | 'lateral' | 'anterior' | 'posterior' | 'left' | 'right';

export interface ViewShapes {
  viewBox: string;
  /** 正面 / 背面视图需要随左右腿镜像 */
  mirrorable: boolean;
  /** 方位标注，坐标为未镜像时的位置 */
  labels: { key: OrientationKey; x: number; y: number }[];
  landmarks: Landmark[];
  zones: ZoneShape[];
}

/** 膝前后视图的皮肤轮廓（大腿下段 → 小腿上段） */
const KNEE_FRONT_OUTLINE =
  'M58 40 L142 40 C145 75 144 100 141 122 C143 140 139 160 134 182 L131 230 L69 230 L66 182 C61 160 57 140 59 122 C56 100 55 75 58 40 Z';
/** 膝侧面轮廓：前方（右）有髌骨隆起，后方（左）是腘窝凹陷和小腿 */
const KNEE_SIDE_OUTLINE =
  'M126 40 C131 70 136 92 141 106 C144 118 141 130 133 142 C129 162 127 200 126 230 L80 230 C70 205 63 186 69 166 C75 152 80 141 78 129 C74 104 71 70 72 40 Z';

/** 腰背部背面轮廓：下胸廓 → 腰 → 骨盆 → 臀部 */
const LOW_BACK_OUTLINE =
  'M52 0 L148 0 C150 30 154 60 152 85 C160 105 166 125 164 150 C166 180 160 205 150 222 L104 222 L100 212 L96 222 L50 222 C40 205 34 180 36 150 C34 125 40 105 48 85 C46 60 50 30 52 0 Z';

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
  lowBack: {
    back: {
      viewBox: '20 0 160 230',
      mirrorable: false,
      labels: [
        { key: 'left', x: 30, y: 14 },
        { key: 'right', x: 170, y: 14 },
      ],
      landmarks: [
        { kind: 'outline', d: LOW_BACK_OUTLINE },
        // 脊柱中线与棘突
        { kind: 'line', d: 'M100 0 L100 116' },
        ...[20, 40, 60, 80, 100].map(y => ({ kind: 'bone' as const, d: ellipse(100, y, 2.5, 2.5) })),
        // 第 12 肋
        { kind: 'bone', d: 'M100 18 C84 22 66 30 52 42 M100 18 C116 22 134 30 148 42' },
        // 髂嵴
        { kind: 'bone', d: 'M48 104 C70 92 130 92 152 104' },
        // 骶骨与骶髂“腰窝”
        { kind: 'bone', d: 'M84 116 L116 116 L100 156 Z' },
        { kind: 'bone', d: ellipse(88, 126, 3, 3) },
        { kind: 'bone', d: ellipse(112, 126, 3, 3) },
        { kind: 'line', d: 'M100 158 L100 214' },
      ],
      zones: [
        { zone: 'lbMidline', d: 'M88 24 L112 24 L112 112 L88 112 Z' },
        { zone: 'lbParaspinal', d: 'M62 34 L86 30 L86 112 L64 112 Z' },
        { zone: 'lbParaspinal', d: 'M138 34 L114 30 L114 112 L136 112 Z' },
        { zone: 'lbSide', d: 'M34 50 L60 40 L62 98 L38 104 Z' },
        { zone: 'lbSide', d: 'M166 50 L140 40 L138 98 L162 104 Z' },
        { zone: 'lbSacroiliac', d: 'M66 116 L90 116 L90 146 L68 142 Z' },
        { zone: 'lbSacroiliac', d: 'M134 116 L110 116 L110 146 L132 142 Z' },
        { zone: 'lbButtock', d: 'M44 152 L96 152 L96 210 L52 208 Z' },
        { zone: 'lbButtock', d: 'M156 152 L104 152 L104 210 L148 208 Z' },
      ],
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

/** 腿部放射范围示意图的分段（从背后看一条腿）；id 与腰部“放射”问题的选项一致（测试保证） */
export const RADIATION_BANDS: { id: string; d: string }[] = [
  { id: 'buttock', d: 'M18 4 C30 0 50 0 62 4 L64 30 L16 30 Z' },
  { id: 'thigh', d: 'M16 32 L64 32 L58 88 L24 88 Z' },
  { id: 'belowKnee', d: 'M24 90 L58 90 L54 150 L30 150 Z' },
  { id: 'foot', d: 'M30 152 L54 152 L58 166 L66 172 L28 172 Z' },
];
