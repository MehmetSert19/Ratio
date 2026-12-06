// "Güncel durum" kutusunu temalarda ekran görüntüsüyle kontrol eder.
// Kullanım: node arac/anayasa_guncel/ekran.js <çıktı-klasörü> [konu=anayasa-f8] [genişlik=390]
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..', '..'), OUT = process.argv[2] || '.', KONU = process.argv[3] || 'anayasa-f8', W = +process.argv[4] || 390;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0, async () => {
  const url = 'http://127.0.0.1:' + srv.address().port + '/#konu-' + KONU;
  const b = await chromium.launch();
  const temalar = [['netlik', 'acik'], ['netlik', 'koyu'], ['simurg', 'acik'], ['simurg', 'koyu'], ['gece', 'koyu'], ['gece', 'acik'], ['kagit', 'acik'], ['kagit', 'koyu']];
  for (const [tema, ton] of temalar) {
    const ctx = await b.newContext({ viewport: { width: W, height: 900 }, deviceScaleFactor: 2 });
    await ctx.addInitScript(g => { try { localStorage.setItem('ratio.gorunum', g); } catch (e) {} }, JSON.stringify({ tema, ton }));
    const pg = await ctx.newPage(); const err = [];
    pg.on('pageerror', e => err.push(e.message));
    await pg.goto(url); await pg.waitForTimeout(2000);
    const btn = pg.locator('[data-act="step"][data-step="oku"]').first();
    if (await btn.count()) { await btn.click(); await pg.waitForTimeout(800); }
    const kutu = pg.locator('.box[data-k="guncel"]').first();
    const n = await pg.locator('.box[data-k="guncel"]').count();
    if (n) {
      await kutu.evaluate(e => e.scrollIntoView({ block: 'center' })); await pg.waitForTimeout(1200);
      await kutu.evaluate(e => e.scrollIntoView({ block: 'center' })); await pg.waitForTimeout(400);
      const st = await kutu.evaluate(e => { const c = getComputedStyle(e), p = getComputedStyle(e.querySelector('.pill')); return { bg: c.backgroundColor, bd: c.borderTopColor, ink: c.color, pill: p.color, etiket: e.querySelector('.pill').textContent }; });
      await pg.screenshot({ path: path.join(OUT, `guncel-${tema}-${ton}.png`) });
      console.log(tema, ton, 'kutu', n, JSON.stringify(st), err.length ? 'HATA ' + err.join('; ') : '');
    } else console.log(tema, ton, 'kutu YOK', err.join('; '));
    await ctx.close();
  }
  await b.close(); srv.close();
});
