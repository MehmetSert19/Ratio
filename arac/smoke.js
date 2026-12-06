// Basit duman testi: depo kökünü yerel sunucuyla açar, sayfa hatası/konsol hatası var mı bakar.
// Kullanım: node arac/smoke.js [genişlik]   → "hata yok" ya da hata listesi
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), W = +process.argv[2] || 390;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0, async () => {
  const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: W, height: 800 } });
  const err = [];
  pg.on('pageerror', e => err.push('pageerror: ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/firebase|favicon|net::ERR/i.test(m.text())) err.push('console: ' + m.text()); });
  await pg.goto(url); await pg.waitForTimeout(2500);
  await b.close(); srv.close();
  console.log(err.length ? err.join('\n') : 'hata yok');
});
