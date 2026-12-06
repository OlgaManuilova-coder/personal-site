// Minimal static server for tests: serves <dir> under the base path, like GitHub Pages does.
// Usage: node scripts/serve.mjs <dir> <port>
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
const [dir = 'dist', port = '4321'] = process.argv.slice(2);
const base = (process.env.BASE_PATH ?? '/olga-manuilova').replace(/\/$/, '');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json' };
createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const notFound = async () => { res.writeHead(404, { 'content-type': types['.html'] }); res.end(await readFile(join(dir, '404.html')).catch(() => 'Not found')); };
  if (!url.startsWith(base + '/')) return notFound();
  let p = normalize(join(dir, url.slice(base.length)));
  if (!p.startsWith(normalize(dir))) return notFound();
  try { if ((await stat(p)).isDirectory()) p = join(p, 'index.html'); res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); res.end(await readFile(p)); }
  catch { return notFound(); }
}).listen(Number(port), () => console.log(`serving ${dir} at http://localhost:${port}${base}/`));
