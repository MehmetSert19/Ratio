// Orijinal webp ile üretilen SVG'yi (PNG'ye çevrilmiş) yan yana tek görselde gösterir.
// Kullanım: node arac/sema/karsilastir.js <id>... → arac/sema/cikti/kars-<id>.png (birden çoksa alt alta)  — TOPLU=ad ile toplu çıktı adı (eşzamanlı ajanlar çakışmasın)
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const S = __dirname, ids = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1400, height: 800 } });
  for (const id of ids) {
    const o = fs.readdirSync(path.join(S, 'orijinal')).find(f => f.startsWith(id + '.'));
    const org = 'data:image/webp;base64,' + fs.readFileSync(path.join(S, 'orijinal', o)).toString('base64');
    const svg = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(S, 'cikti', id + '.svg')).toString('base64');
    const genis = process.env.GEN || 700;
    await pg.setContent(`<body style="margin:0;background:#888;font:14px sans-serif"><div style="display:flex;gap:8px;align-items:flex-start;padding:4px" id="k">
      <div><div>orijinal ${id}</div><img src="${org}" style="width:${genis}px;background:#fff"></div>
      <div><div>SVG</div><img src="${svg}" style="width:${genis}px;background:#fff"></div></div></body>`);
    await pg.waitForTimeout(150);
    await (await pg.$('#k')).screenshot({ path: path.join(S, 'cikti', 'kars-' + id + '.png') });
  }
  if (ids.length > 1) {
    const imgs = ids.map(i => 'data:image/png;base64,' + fs.readFileSync(path.join(S, 'cikti', 'kars-' + i + '.png')).toString('base64'));
    await pg.setContent('<body style="margin:0;background:#444"><div id="t" style="display:inline-flex;flex-direction:column;gap:6px">' + imgs.map(u => '<img src="' + u + '" style="display:block">').join('') + '</div></body>');
    await pg.waitForTimeout(200);
    await (await pg.$('#t')).screenshot({ path: path.join(S, 'cikti', (process.env.TOPLU || 'kars-toplu') + '.png') });
    console.log(path.join(S, 'cikti', (process.env.TOPLU || 'kars-toplu') + '.png'));
  } else console.log(path.join(S, 'cikti', 'kars-' + ids[0] + '.png'));
  await b.close();
})();
