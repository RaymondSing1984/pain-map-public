// 由 public/icon.svg 的图形生成 PNG 图标（部分旧版 Android / iOS 的“添加到主屏幕”不认 SVG）。
// 图形只有底色方块和两个同心圆，这里直接按几何画出，4×4 超采样抗锯齿，不需要额外依赖。
// PNG 用直角满版底色：iOS 会自己加圆角，透明圆角在部分设备上显示为黑边；
// 圆的半径 176/512 ≈ 0.34，落在 maskable 安全区（半径 0.4）内，所以同一张图也标为 maskable。
// 用法：node scripts/make-icons.mjs（改了 icon.svg 的颜色或尺寸后同步改这里再运行）
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const BG = [0xf6, 0xf7, 0xf4];
const RING = [0xc4, 0x53, 0x2f];
const DOT = [0xff, 0xff, 0xff];
// 以 512 为单位的几何，与 icon.svg 一致
const R_OUTER = 176;
const R_INNER = 72;
const SS = 4;

function colorAt(x, y) {
  const d = Math.hypot(x - 256, y - 256);
  return d <= R_INNER ? DOT : d <= R_OUTER ? RING : BG;
}

function render(size) {
  const raw = Buffer.alloc((size * 3 + 1) * size);
  const k = 512 / size;
  for (let py = 0; py < size; py++) {
    raw[py * (size * 3 + 1)] = 0; // 过滤类型 None
    for (let px = 0; px < size; px++) {
      const sum = [0, 0, 0];
      for (let sy = 0; sy < SS; sy++)
        for (let sx = 0; sx < SS; sx++) {
          const c = colorAt((px + (sx + 0.5) / SS) * k, (py + (sy + 0.5) / SS) * k);
          for (let i = 0; i < 3; i++) sum[i] += c[i];
        }
      const o = py * (size * 3 + 1) + 1 + px * 3;
      for (let i = 0; i < 3; i++) raw[o + i] = Math.round(sum[i] / (SS * SS));
    }
  }
  return png(size, size, raw);
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function png(w, h, raw) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // 位深
  ihdr[9] = 2; // RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

for (const size of [180, 192, 512]) {
  const file = size === 180 ? 'public/apple-touch-icon.png' : `public/icon-${size}.png`;
  writeFileSync(file, render(size));
  console.log(file);
}
