/// <reference types="vitest" />
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { build } from 'esbuild';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** public/ 下的全部文件（相对路径，使用 / 分隔） */
function listPublic(dir: string): string[] {
  const out: string[] = [];
  const walk = (d: string) => {
    for (const name of readdirSync(d)) {
      const full = join(d, name);
      if (statSync(full).isDirectory()) walk(full);
      else out.push(relative(dir, full).split('\\').join('/'));
    }
  };
  walk(dir);
  return out;
}

/**
 * 构建时生成 dist/sw.js：
 * - 预缓存清单 = 本次构建输出的全部文件（JS/CSS/HTML 等）+ public/ 下的文件；
 * - 版本号 = 清单与全部文件内容的哈希，任何改动都会产生新版本、新缓存；
 * - 用 esbuild 打包 src/sw/sw.ts（逻辑在 src/sw/logic.ts，有单元测试）。
 */
function painMapServiceWorker(): Plugin {
  let publicDir = '';
  return {
    name: 'pain-map-sw',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      publicDir = config.publicDir;
    },
    async generateBundle(_, bundle) {
      const files = [...Object.keys(bundle), ...listPublic(publicDir)]
        .filter(f => f !== 'sw.js' && !f.endsWith('.map'))
        .sort();
      // 版本号覆盖全部文件内容：构建产物 + public/ 文件（只改图标或 manifest 也会产生新版本）
      const hash = createHash('sha256').update(JSON.stringify(files));
      for (const item of Object.values(bundle)) hash.update(item.type === 'chunk' ? item.code : item.source);
      for (const f of listPublic(publicDir)) hash.update(readFileSync(join(publicDir, f)));
      const version = hash.digest('hex').slice(0, 12);
      const result = await build({
        entryPoints: ['src/sw/sw.ts'],
        bundle: true,
        write: false,
        format: 'iife',
        minify: true,
        target: 'es2020',
        define: { __PRECACHE__: JSON.stringify(files), __VERSION__: JSON.stringify(version) },
      });
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: result.outputFiles[0].text });
    },
  };
}

// base: './' 使构建产物可部署在任意子路径（GitHub Pages、对象存储等）
export default defineConfig({
  base: './',
  plugins: [react(), painMapServiceWorker()],
  test: { include: ['tests/**/*.test.ts'] },
});
