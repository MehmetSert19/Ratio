// Olay masası testi: Ceza ders sayfasındaki karttan girer, bir olayı dokunma olaylarıyla baştan sona oynar
// (bir basamakta bilerek yanlış seçer), sonuç ekranını, kaydı ve tekrar oynamayı denetler; koyu temada ekran görüntüsü alır.
// Kullanım: node arac/oyun_test.js [genişlik]   → arac/cikti/oyun-*.png
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), W = +process.argv[2] || 390;
const OUT = path.join(__dirname, 'cikti'); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0, async () => {
  const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const veri = JSON.parse(fs.readFileSync(path.join(ROOT, 'paket/ceza-oyun.json'), 'utf8'));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: 800 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  const pg = await ctx.newPage();
  const ok = [], err = [];
  pg.on('pageerror', e => err.push('pageerror: ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/firebase|favicon|net::ERR/i.test(m.text())) err.push('console: ' + m.text()); });
  const yatay = async ad => { const w = await pg.evaluate(() => document.documentElement.scrollWidth); (w <= W ? ok : err).push(ad + ': yatay kaydırma yok (' + w + 'px)'); };
  // veri denetimi: her olayın kaynağı var, her basamakta 1 doğru + en az 2 yanlış, gerekçe dolu
  veri.olaylar.forEach(o => {
    if (!o.kaynak.length || !o.kaynak.every(k => k.konu && k.soru)) err.push('kaynak eksik: ' + o.id);
    o.adim.forEach((a, j) => { if (!a.d || !a.g || a.y.length < 2 || a.y.some(y => !y.x || !y.n)) err.push('basamak eksik: ' + o.id + '/' + j); });
    if (!o.cozum.every(c => c.blocks.length)) err.push('çözüm boş: ' + o.id);
  });
  ok.push('veri: ' + veri.olaylar.length + ' olay, ' + veri.olaylar.reduce((t, o) => t + o.adim.length, 0) + ' basamak');
  await pg.goto(url + '#ders-ceza'); await pg.waitForTimeout(1500);
  await pg.tap('.oy-kart'); await pg.waitForTimeout(800);
  ((await pg.$$('.oy-satir')).length === veri.olaylar.length ? ok : err).push('olay listesi açıldı');
  await yatay('liste');
  await pg.screenshot({ path: path.join(OUT, 'oyun-1-liste.png'), fullPage: false });
  await pg.tap('.oy-satir >> nth=0'); await pg.waitForTimeout(300);
  const o = veri.olaylar[0];
  for (let j = 0; j < o.adim.length; j++) {
    const yanlis = j === 1;
    await pg.tap(`.oy-b[data-i="${yanlis ? 0 : -1}"]`); await pg.waitForTimeout(150);
    const geri = await pg.$eval('.oy-geri', e => e.className);
    ((yanlis ? /bad/ : /ok/).test(geri) ? ok : err).push(`basamak ${j + 1}: ${yanlis ? 'yanlış' : 'doğru'} geri bildirimi`);
    if (yanlis) {
      const t = await pg.$eval('.oy-geri', e => e.textContent);
      (t.includes(o.adim[j].y[0].n.slice(0, 30)) && t.includes(o.adim[j].g.slice(0, 30)) ? ok : err).push('yanlışta açıklama ve çözümdeki gerekçe görünüyor');
      await yatay('oyun'); await pg.screenshot({ path: path.join(OUT, 'oyun-2-yanlis.png') });
    }
    await pg.tap('[data-act="oy-ileri"]'); await pg.waitForTimeout(250);
  }
  const skor = await pg.$eval('.oy-skor-n', e => e.textContent);
  ok.push('sonuç: ' + skor);
  ((await pg.$$('.oy-yanlis li')).length === 1 ? ok : err).push('yanlış basamak listesi 1 öğe');
  ((await pg.$$('.oy-cozum .oy-cozum-g > *')).length > 0 ? ok : err).push('tam çözüm görünüyor');
  await pg.screenshot({ path: path.join(OUT, 'oyun-3-sonuc.png'), fullPage: true });
  const kayit = await pg.evaluate(() => JSON.parse(localStorage.getItem('ratio.oyun.ceza.v1')));
  (kayit && kayit.o[o.id] && kayit.o[o.id].n === 1 ? ok : err).push('ilerleme ayrı anahtarda: ' + JSON.stringify(kayit.o[o.id]));
  const fsrs = await pg.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('ratio.') && /oyun/.test(k)));
  (fsrs.length === 1 ? ok : err).push('başka anahtara yazılmadı');
  // tekrar oyna: seçenek sırası karışıyor mu (birkaç denemede en az bir kez farklı)
  const sira = async () => pg.$$eval('.oy-b', bs => bs.map(x => x.dataset.i).join(','));
  await pg.tap('[data-act="oy-tekrar"]'); await pg.waitForTimeout(200);
  const s0 = await sira(); let farkli = false;
  for (let i = 0; i < 8 && !farkli; i++) { await pg.reload(); await pg.waitForTimeout(600); await pg.tap('.oy-satir >> nth=0'); if ((await sira()) !== s0) farkli = true; }
  (farkli ? ok : err).push('tekrar oynamada seçenek sırası karışıyor');
  // koyu tema
  await pg.evaluate(() => localStorage.setItem('ratio.gorunum', JSON.stringify({ ton: 'koyu', tema: 'simurg' })));
  await pg.reload(); await pg.waitForTimeout(1200);
  await pg.tap('.oy-satir >> nth=2'); await pg.tap('.oy-b[data-i="1"]'); await pg.waitForTimeout(200);
  await pg.screenshot({ path: path.join(OUT, 'oyun-4-koyu.png') });
  await b.close(); srv.close();
  console.log(ok.map(x => 'ok  ' + x).join('\n'));
  console.log(err.length ? err.map(x => 'HATA ' + x).join('\n') : 'hata yok');
});
