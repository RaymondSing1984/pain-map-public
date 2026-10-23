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
 * - 清单记录每个文件内容的 SHA-256，Worker 安装与补齐时逐一校验；
 * - 版本号 = 全部文件摘要的哈希，任何改动都会产生新版本、新缓存；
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
      // 每个预缓存文件的内容（与浏览器下载到的字节一致）
      const contents = new Map<string, Uint8Array>();
      for (const [name, item] of Object.entries(bundle)) {
        if (name === 'sw.js' || name.endsWith('.map')) continue;
        const data = item.type === 'chunk' ? item.code : item.source;
        contents.set(name, typeof data === 'string' ? new TextEncoder().encode(data) : data);
      }
      for (const f of listPublic(publicDir)) contents.set(f, readFileSync(join(publicDir, f)));
      const files = [...contents.keys()].sort();
      // 清单：相对路径 → SHA-256。Worker 安装、补齐时逐一校验，防止维护页 / 新版本文件被当作本版本保存
      const precache: Record<string, string> = {};
      for (const f of files) precache[f] = createHash('sha256').update(contents.get(f)!).digest('hex');
      // 版本号覆盖全部文件内容（只改图标或 manifest 也会产生新版本）
      const version = createHash('sha256').update(JSON.stringify(precache)).digest('hex').slice(0, 12);
      const result = await build({
        entryPoints: ['src/sw/sw.ts'],
        bundle: true,
        write: false,
        format: 'iife',
        minify: true,
        target: 'es2020',
        define: { __PRECACHE__: JSON.stringify(precache), __VERSION__: JSON.stringify(version) },
      });
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: result.outputFiles[0].text });
    },
  };
}

// base: './' 使构建产物可部署在任意子路径（GitHub Pages、对象存储等）
export default defineConfig({
  base: './',
  plugins: [react(), painMapServiceWorker()],
  // 写入康复模块备份文件的 appBuild 字段，便于追溯
  define: { __APP_VERSION__: JSON.stringify(JSON.parse(readFileSync('package.json', 'utf8')).version) },
  test: { include: ['tests/**/*.test.{ts,tsx}'] },
});
