// 离线 / 子路径 / 缓存隔离验收用的静态服务器（仅开发验证使用，不参与构建）。
//
//   node scripts/serve-subpath.mjs [port]
//
// - 把 dist/ 同时挂载到 /pain-map/ 与 /other/（模拟同一域名下的两个部署实例）；
// - 所有响应带 Cache-Control: no-store，避免浏览器 HTTP 缓存掩盖 Service Worker 的问题；
// - GET /__mode/500、/__mode/404 让之后的页面请求（HTML）返回对应错误码；
//   /__mode/maint 让页面请求返回 HTTP 200 的维护页；/__mode/ok 恢复正常。
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const port = Number(process.argv[2] ?? 5190);
const root = join(process.cwd(), 'dist');
const mounts = ['/pain-map/', '/other/'];
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
  '.json': 'application/json',
};
let failMode = 0;

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://localhost:${port}`);
  const send = (status, body, type = 'text/plain; charset=utf-8') => {
    res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    res.end(body);
  };

  if (url.pathname.startsWith('/__mode/')) {
    const m = url.pathname.slice('/__mode/'.length);
    failMode = m === 'ok' ? 0 : m === 'maint' ? 'maint' : Number(m) || 0;
    return send(200, `mode=${failMode || 'ok'}`);
  }

  const mount = mounts.find(m => url.pathname.startsWith(m));
  if (!mount) return send(404, `Mounted at: ${mounts.join(', ')}`);
  let rel = url.pathname.slice(mount.length) || 'index.html';
  if (rel.endsWith('/')) rel += 'index.html';
  const isPage = rel.endsWith('.html');
  if (isPage && failMode === 'maint') return send(200, '<!doctype html><html><body>Temporarily unavailable</body></html>', types['.html']);
  if (isPage && failMode) return send(failMode, `<h1>Simulated ${failMode}</h1>`, types['.html']);

  const file = normalize(join(root, rel));
  if (!file.startsWith(root)) return send(403, 'forbidden');
  try {
    send(200, await readFile(file), types[extname(file)] ?? 'application/octet-stream');
  } catch {
    send(404, 'not found');
  }
}).listen(port, () => console.log(`serving dist at http://localhost:${port}${mounts[0]} and ${mounts[1]}`));
