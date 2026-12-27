const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.PORT) || 8080;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

const VALID_APPS = new Set(['agentrules', 'tokenguard', 'mcpshield']);
const VALID_EVS = new Set(['page_view', 'core_action', 'cta_click']);
function cleanToken(v, fallback = 'unknown') {
  const s = String(v || '').replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 32);
  return s || fallback;
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  let reqPath = decodeURIComponent(urlObj.pathname);

  if (reqPath === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, service: 'agent-rules-2027' }));
    return;
  }

  // Cookieless anonymous funnel counter (app + event + utm_source only; zero PII/IP/content logged)
  if (reqPath === '/t') {
    const app = cleanToken(urlObj.searchParams.get('app'), '');
    const ev = cleanToken(urlObj.searchParams.get('ev'), '');
    const src = cleanToken(urlObj.searchParams.get('src'), 'direct');
    const detail = cleanToken(urlObj.searchParams.get('d'), '');
    if (VALID_APPS.has(app) && VALID_EVS.has(ev)) {
      console.log(JSON.stringify({ funnel_event: true, ts: new Date().toISOString(), app, ev, src, detail }));
    }
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store'
    });
    res.end();
    return;
  }

  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(PUBLIC_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME[ext] || 'application/octet-stream';
  const cacheControl = ext === '.html' ? 'public, max-age=300' : 'public, max-age=86400';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end('Internal Server Error');
      return;
    }
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`AgentRules Studio 2027 listening on :${PORT}`);
});
