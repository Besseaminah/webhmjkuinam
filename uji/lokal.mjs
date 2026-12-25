/* Server lokal untuk mencoba: node uji/lokal.mjs, lalu buka http://localhost:8899 */
import http from 'node:http'; import { readFile, mkdtemp } from 'node:fs/promises'; import { tmpdir } from 'node:os'; import { extname } from 'node:path'; import { BlobsServer } from '@netlify/blobs/server';
const s = new BlobsServer({ directory: await mkdtemp(tmpdir() + '/b'), token: 't' }), { port } = await s.start(), u = `http://localhost:${port}`;
process.env.NETLIFY_BLOBS_CONTEXT = Buffer.from(JSON.stringify({ edgeURL: u, uncachedEdgeURL: u, siteID: 's', token: 't' })).toString('base64');
const api = (await import('../netlify/functions/api.mjs')).default, masuk = (await import('../netlify/functions/masuk.mjs')).default, umum = (await import('../netlify/functions/umum.mjs')).default, J = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.txt': 'text/plain' };
http.createServer(async (q, r) => { const p = q.url.split('?')[0];
  if (p.startsWith('/api/')) { const b = []; for await (const c of q) b.push(c); const x = await (/^\/api\/(masuk|mulai)$/.test(p) ? masuk : /^\/api\/(aspirasi|rapor)$/.test(p) ? umum : api)(new Request('http://localhost:8899' + q.url, { method: q.method, headers: q.headers, body: b.length ? Buffer.concat(b) : undefined })); r.writeHead(x.status, Object.fromEntries(x.headers)); return r.end(Buffer.from(await x.arrayBuffer())); }
  try { const f = p === '/' ? '/index.html' : p; if (f.includes('..')) throw 0; const d = await readFile(new URL('../public' + f, import.meta.url)); r.writeHead(200, { 'content-type': J[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); }
}).listen(8899);
