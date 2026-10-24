/*
 * 精细地图的局部线稿与可点击子区域（项目内自绘，随项目 MIT 许可；见 docs/detail-map-design.md 第 6 节）。
 *
 * 坐标约定（膝部）：
 *   - 正面、背面视图按“内侧在左”绘制，渲染时按所选左右腿镜像（见 mirrorFor）。
 *   - 内侧、外侧视图都把膝前方画在右边，不镜像。
 *   - 点击区域可以略超出皮肤轮廓（只超出到图外空白处，不盖到相邻结构）。
 * 图形大小按解剖位置画，不为手机点击放大；手机上点不准时由图上的放大按钮解决（DETAIL_ZOOM_LEVELS）。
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

/** 颈肩背面轮廓：颈部 → 斜方肌 → 肩 → 上背部（头部另画） */
const NECK_BACK_OUTLINE =
  'M80 52 L120 52 L124 90 C150 96 172 104 178 122 L180 198 L20 198 L22 122 C28 104 50 96 76 90 Z';
/** 头颈侧面轮廓：面朝右（前），后脑与颈后在左 */
const NECK_SIDE_OUTLINE =
  'M70 4 C100 -4 132 10 136 36 C138 46 144 52 140 58 L132 60 C130 70 124 74 116 74 L118 100 C140 106 160 116 168 140 L170 198 L40 198 L42 130 C46 112 54 104 62 100 L64 72 C54 62 52 40 56 24 C58 14 64 8 70 4 Z';

/** 腰背部背面轮廓：下胸廓 → 腰 → 骨盆 → 臀部 */
const LOW_BACK_OUTLINE =
  'M52 0 L148 0 C150 30 154 60 152 85 C160 105 166 125 164 150 C166 180 160 205 150 222 L104 222 L100 212 L96 222 L50 222 C40 205 34 180 36 150 C34 125 40 105 48 85 C46 60 50 30 52 0 Z';

/** 局部图的放大倍数（第一个是不放大）。点击区域测试按最大倍数检查手机上能否点中 */
export const DETAIL_ZOOM_LEVELS = [1, 1.5, 2, 3] as const;

/**
 * 骨性标志的坐标，画线稿和测试共用（tests/detailMap.test.ts 用它们检查子区域没有画错位置）。
 * 膝部比例按髌骨长约 5 厘米估算（画稿髌骨高 44 单位，约 8.8 单位 / 厘米），只是近似。
 */
export const ANATOMY = {
  kneeFront: {
    patella: { cx: 100, cy: 112, rx: 18, ry: 22 },
    jointLineY: 138,
    tuberosity: { cx: 100, cy: 172 },
    unitsPerCm: 8.8,
  },
  kneeSide: {
    patella: { cx: 135, cy: 114, rx: 6, ry: 17 },
    /** 关节线从 (80, 138) 到 (134, 140) */
    jointLineY: 139,
    /** 侧面髌骨画得较小（高 34 单位），比例另算 */
    unitsPerCm: 6.8,
  },
  lowBack: {
    /** 骶骨三角：上缘两端和下端；左右两条外缘即骶髂关节的位置 */
    sacrum: { left: [84, 116], right: [116, 116], apex: [100, 156] } as Record<'left' | 'right' | 'apex', [number, number]>,
    /** 髂后上棘（腰窝） */
    psis: [[88, 126], [112, 126]] as [number, number][],
  },
  neckSide: {
    /** 肩峰的大致前后位置：躯干侧面后缘（约 x 42）与前缘（约 x 164）的中点 */
    shoulderMidX: 103,
  },
};

const SACRUM = ANATOMY.lowBack.sacrum;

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
        { kind: 'bone', d: ellipse(ANATOMY.kneeFront.patella.cx, ANATOMY.kneeFront.patella.cy, ANATOMY.kneeFront.patella.rx, ANATOMY.kneeFront.patella.ry) },
        { kind: 'line', d: `M60 ${ANATOMY.kneeFront.jointLineY} L140 ${ANATOMY.kneeFront.jointLineY}` },
        { kind: 'bone', d: ellipse(ANATOMY.kneeFront.tuberosity.cx, ANATOMY.kneeFront.tuberosity.cy, 4, 4) },
      ],
      zones: [
        // 髌骨上、下缘（股四头肌腱和髌腱附着处）划给上下两块肌腱区，“膝盖骨周围”只向两侧放宽
        { zone: 'kneeAntPatella', d: ellipse(100, 112, 27, 19) },
        { zone: 'kneeSuprapatellar', d: 'M76 60 L124 60 L124 92 L76 92 Z' },
        // 从髌骨下缘到胫骨结节（髌腱全长）
        { zone: 'kneeInfrapatellar', d: 'M84 133 L116 133 L113 180 L87 180 Z' },
        { zone: 'kneeMedialLine', d: 'M42 124 L71 126 L73 151 L44 155 Z' },
        // 鹅足：关节缝下方约 5–7.5 厘米、胫骨结节内侧
        { zone: 'kneeMedialBelow', d: 'M58 178 L86 180 L86 210 L60 212 Z' },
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
        { kind: 'bone', d: ellipse(ANATOMY.kneeSide.patella.cx, ANATOMY.kneeSide.patella.cy, ANATOMY.kneeSide.patella.rx, ANATOMY.kneeSide.patella.ry) },
        { kind: 'line', d: 'M80 138 L134 140' },
      ],
      zones: [
        { zone: 'kneeAntPatella', d: ellipse(136, 114, 15, 16) },
        { zone: 'kneeMedialLine', d: 'M88 126 L119 126 L119 152 L88 152 Z' },
        { zone: 'kneeMedialBelow', d: 'M98 171 L128 170 L127 193 L99 194 Z' },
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
        { kind: 'bone', d: ellipse(ANATOMY.kneeSide.patella.cx, ANATOMY.kneeSide.patella.cy, ANATOMY.kneeSide.patella.rx, ANATOMY.kneeSide.patella.ry) },
        { kind: 'line', d: 'M80 138 L134 140' },
        // 腓骨头
        { kind: 'bone', d: ellipse(98, 160, 5, 5) },
      ],
      zones: [
        { zone: 'kneeAntPatella', d: ellipse(136, 114, 15, 16) },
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
  neck: {
    back: {
      viewBox: '20 0 160 200',
      mirrorable: false,
      labels: [
        { key: 'left', x: 30, y: 14 },
        { key: 'right', x: 170, y: 14 },
      ],
      landmarks: [
        { kind: 'outline', d: ellipse(100, 28, 32, 30) },
        { kind: 'outline', d: NECK_BACK_OUTLINE },
        // 颅底（枕骨下缘）
        { kind: 'bone', d: 'M72 46 C86 56 114 56 128 46' },
        // 颈椎棘突（第 7 颈椎较突出）与胸椎中线
        { kind: 'line', d: 'M100 60 L100 196' },
        ...[72, 84].map(y => ({ kind: 'bone' as const, d: ellipse(100, y, 2.5, 2.5) })),
        { kind: 'bone', d: ellipse(100, 98, 3.5, 3.5) },
        // 肩胛骨
        { kind: 'bone', d: 'M80 116 L52 120 L74 184 Z M120 116 L148 120 L126 184 Z' },
      ],
      zones: [
        { zone: 'neckSuboccipital', d: 'M72 44 C86 54 114 54 128 44 L124 64 L76 64 Z' },
        { zone: 'neckMidline', d: 'M90 66 L110 66 L110 104 L90 104 Z' },
        { zone: 'neckUpperTrap', d: 'M88 66 L88 104 L40 118 L32 104 L76 88 L76 66 Z' },
        { zone: 'neckUpperTrap', d: 'M112 66 L112 104 L160 118 L168 104 L124 88 L124 66 Z' },
        { zone: 'neckInterscapular', d: 'M84 112 L116 112 L116 174 L84 174 Z' },
      ],
    },
    side: {
      viewBox: '20 0 160 200',
      mirrorable: false,
      labels: [
        { key: 'posterior', x: 32, y: 14 },
        { key: 'anterior', x: 168, y: 14 },
      ],
      landmarks: [
        { kind: 'outline', d: NECK_SIDE_OUTLINE },
        { kind: 'bone', d: 'M60 52 C66 56 72 58 78 58' },
        // 下颌角
        { kind: 'bone', d: 'M112 60 L118 66 L132 62' },
      ],
      zones: [
        { zone: 'neckSuboccipital', d: 'M54 44 L80 52 L78 70 L56 66 Z' },
        { zone: 'neckMidline', d: 'M58 72 L82 72 L82 100 L60 104 Z' },
        // 斜方肌从颈后到肩顶，前端不超过肩峰附近
        { zone: 'neckUpperTrap', d: 'M64 108 L100 104 L116 108 L114 128 L62 126 Z' },
        { zone: 'neckAnterolateral', d: 'M90 70 L118 72 L122 102 L94 100 Z' },
      ],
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
        { kind: 'bone', d: `M${SACRUM.left.join(' ')} L${SACRUM.right.join(' ')} L${SACRUM.apex.join(' ')} Z` },
        ...ANATOMY.lowBack.psis.map(([x, y]) => ({ kind: 'bone' as const, d: ellipse(x, y, 3, 3) })),
        { kind: 'line', d: 'M100 158 L100 214' },
      ],
      zones: [
        { zone: 'lbMidline', d: 'M88 24 L112 24 L112 112 L88 112 Z' },
        { zone: 'lbParaspinal', d: 'M62 34 L86 30 L86 112 L64 112 Z' },
        { zone: 'lbParaspinal', d: 'M138 34 L114 30 L114 112 L136 112 Z' },
        { zone: 'lbSide', d: 'M34 50 L60 40 L62 98 L38 104 Z' },
        { zone: 'lbSide', d: 'M166 50 L140 40 L138 98 L162 104 Z' },
        // 沿骶骨外缘（骶髂关节）的斜带，从腰窝往下
        { zone: 'lbSacroiliac', d: 'M74 114 L92 114 L99 146 L84 148 Z' },
        { zone: 'lbSacroiliac', d: 'M126 114 L108 114 L101 146 L116 148 Z' },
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

/** 放射范围示意图的分段，自上而下；id 与对应“放射”问题的选项一致（测试保证） */
export const RADIATION_FIGURES: Record<'legRadiation' | 'armRadiation', { id: string; d: string }[]> = {
  // 从背后看一条腿：臀部 → 大腿 → 小腿 → 脚
  legRadiation: [
    { id: 'buttock', d: 'M18 4 C30 0 50 0 62 4 L64 30 L16 30 Z' },
    { id: 'thigh', d: 'M16 32 L64 32 L58 88 L24 88 Z' },
    { id: 'belowKnee', d: 'M24 90 L58 90 L54 150 L30 150 Z' },
    { id: 'foot', d: 'M30 152 L54 152 L58 166 L66 172 L28 172 Z' },
  ],
  // 一条手臂：肩 → 上臂 → 前臂 → 手和手指
  armRadiation: [
    { id: 'shoulder', d: 'M14 6 C26 -2 54 -2 66 6 L62 30 L18 30 Z' },
    { id: 'upperArm', d: 'M22 32 L58 32 L54 88 L26 88 Z' },
    { id: 'forearm', d: 'M26 90 L54 90 L50 140 L30 140 Z' },
    { id: 'fingers', d: 'M28 142 L52 142 L56 158 L58 172 L22 172 L24 158 Z' },
  ],
};
