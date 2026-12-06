// Şema çizici: arac/sema/tanim/<id>.(mmd|dot|html) → vektör SVG (metin yola çevrilmiş) → paket/*.fig.json
// Kullanım: node arac/sema/ciz.js <id|önek>... [--yazma]   (--yazma: fig.json'a yazmaz, yalnız arac/sema/cikti/<id>.svg)
// Boru hattı: tanım → Chromium (fonts.css + tema) → PDF (vektör) → pdftocairo -svg (glifler <path>) → küçültme → data:image/svg+xml;base64
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const KOK = path.join(__dirname, '..', '..'), SEMA = __dirname;
const TANIM = path.join(SEMA, 'tanim'), CIKTI = path.join(SEMA, 'cikti');
const TEMA = require('./tema.js');
fs.mkdirSync(CIKTI, { recursive: true });

const args = process.argv.slice(2), yazma = args.includes('--yazma');
const istek = args.filter(a => !a.startsWith('--'));
const tumu = fs.readdirSync(TANIM).filter(f => /\.(mmd|dot|html|js)$/.test(f)).map(f => f.replace(/\.\w+$/, ''));
const idler = [...new Set(istek.flatMap(a => tumu.includes(a) ? [a] : tumu.filter(t => t.replace(/\d+$/, '') === a || (a.endsWith('*') && t.startsWith(a.slice(0, -1))))))].sort();
if (!idler.length) { console.error('tanım bulunamadı: ' + istek.join(' ')); process.exit(1); }

function tanimOku(id) {
  const f = fs.readdirSync(TANIM).find(x => x.replace(/\.\w+$/, '') === id);
  const metin = fs.readFileSync(path.join(TANIM, f), 'utf8');
  const tur = path.extname(f).slice(1);
  // ilk satırlarda "%% tema: x" | "// tema: x" | "<!-- tema: x -->" ; ölçek: "ölçek: 1.25"
  const tema = (/tema:\s*([\w-]+)/.exec(metin.split('\n').slice(0, 3).join('\n')) || [])[1] || (tur === 'dot' ? 'bp' : (tur === 'html' || tur === 'js') ? 'html' : 'ratio');
  return { id, tur, metin, tema };
}

// "%% renk: #DFE9ED" → primaryColor (sınır/çizgi rengi mermaid'in base temasınca türetilir)
// çizgi rengi: dolgunun tonu, doygunluk ×2 (≤0,6), açıklık 0,37; kenar etiketi zemini: dolgu ile beyazın yarı yarıya karışımı
function renk(m) {
  const r = /^%% renk:\s*#([0-9A-Fa-f]{6})/m.exec(m); if (!r) return {};
  const [R, G, B] = [0, 2, 4].map(i => parseInt(r[1].slice(i, i + 2), 16) / 255);
  const mx = Math.max(R, G, B), mn = Math.min(R, G, B), l = (mx + mn) / 2, d = mx - mn;
  const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  let h = 0; if (d) h = mx === R ? ((G - B) / d) % 6 : mx === G ? (B - R) / d + 2 : (R - G) / d + 4; h = (h * 60 + 360) % 360;
  const cizgi = `hsl(${h.toFixed(0)}, ${Math.min(60, s * 200).toFixed(0)}%, 37%)`;
  const zemin = '#' + [R, G, B].map(v => Math.round((v * 255 + 255) / 2).toString(16).padStart(2, '0')).join('');
  return { primaryColor: '#' + r[1], primaryBorderColor: cizgi, lineColor: cizgi, edgeLabelBackground: zemin, primaryTextColor: '#333333' };
}

async function orijinalGenislik(id) {
  const f = fs.readdirSync(path.join(SEMA, 'orijinal')).find(x => x.startsWith(id + '.')); if (!f) return 0;
  try { const sharp = require('/opt/npm-tools/node_modules/sharp'); const m = await sharp(path.join(SEMA, 'orijinal', f)).metadata(); return { w: m.width, h: m.height }; } catch (e) { return 0; }
}

async function govde(pg, t) {
  const T = TEMA[t.tema]; if (!T) throw new Error('tema yok: ' + t.tema);
  let ic;
  if (t.tur === 'dot') {
    ic = execFileSync('dot', ['-Tsvg'], { input: T.dotOn ? T.dotOn(t.metin) : t.metin }).toString().replace(/^[\s\S]*?(<svg)/, '$1');
    // orijinal görselin kutusuna sığacak en büyük ölçek (pt → px): yazılar orijinaldeki boyutta kalır
    const ow = await orijinalGenislik(t.id);
    ic = ic.replace(/<svg width="([\d.]+)pt" height="([\d.]+)pt"/, (m, w, h) => { const k = ow ? Math.min(ow.w / +w, (ow.h - 2) / +h) : 4 / 3; return `<svg width="${(+w * k).toFixed(1)}px" height="${(+h * k).toFixed(1)}px"`; });
    // orijinal genişliği koru (sayfada aynı ölçekte görünsün): dar çizimler ortalanır
    if (ow) ic = `<div style="width:${ow.w}px;display:flex;justify-content:center">${ic}</div>`;
  } else if (t.tur === 'html') {
    ic = t.metin;
  } else if (t.tur === 'js') {
    // .js tanım: module.exports = () => '<svg…>' (Node tarafında üretilen ham SVG/HTML; metin yine fontlarla dizilir)
    const f = path.join(TANIM, t.id + '.js'); delete require.cache[f]; ic = require(f)();
  } else {
    ic = await pg.evaluate(async ({ kaynak, init, id }) => {
      mermaid.initialize(Object.assign({ startOnLoad: false, securityLevel: 'loose' }, init));
      const { svg } = await mermaid.render('m' + id, kaynak);
      return svg;
    }, { kaynak: t.metin, init: Object.assign({}, T.init, { themeVariables: Object.assign({}, T.init.themeVariables, renk(t.metin)) }), id: t.id });
  }
  // "%% üst: metin" satırı: şemanın üstüne düz metin (orijinalde kırpıntıyla gelen madde satırları için)
  const ust = (/^%% üst:\s*(.+)$/m.exec(t.metin) || [])[1];
  return `<div id="sahne" class="t-${t.tema}">${ust ? `<div class="ust">${ust}</div>` : ''}${ic}</div>`;
}

function kucult(svg, wpx, hpx) {
  svg = svg.replace(/<\?xml[^>]*>\s*/, '')
    .replace(/(\d+\.\d{3,})/g, m => String(+(+m).toFixed(2)))
    .replace(/\s*\n\s*/g, '\n').replace(/ style="[^"]*"/g, s => s.replace(/;\s*/g, ';'));
  // boyut: pt → px (genişlik/yükseklik), viewBox korunur
  svg = svg.replace(/<svg([^>]*?)width="[^"]*"([^>]*?)height="[^"]*"/, `<svg$1width="${wpx}"$2height="${hpx}"`);
  return svg;
}

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1400, height: 1000 } });
  const kabuk = `<!doctype html><html><head><meta charset="utf-8"><base href="file://${KOK}/"><link rel="stylesheet" href="fonts.css"><style>${TEMA._css}</style></head><body><div id="kap"></div></body></html>`;
  fs.writeFileSync(path.join(CIKTI, '_kabuk.html'), kabuk);
  await pg.goto('file://' + path.join(CIKTI, '_kabuk.html'));
  const MM = [process.env.MERMAID, '/opt/npm-tools/node_modules/mermaid/dist/mermaid.min.js', path.join(KOK, 'vendor', 'mermaid.min.js')].find(f => f && fs.existsSync(f));
  await pg.addScriptTag({ path: MM });
  await pg.evaluate(() => document.fonts.ready);
  const figDosya = fs.readdirSync(path.join(KOK, 'paket')).filter(f => f.endsWith('.fig.json'));
  const figler = {}; for (const f of figDosya) figler[f] = JSON.parse(fs.readFileSync(path.join(KOK, 'paket', f), 'utf8'));
  const degisen = new Set(), rapor = [];
  for (const id of idler) {
    try {
      const t = tanimOku(id), T = TEMA[t.tema];
      // fontların tamamı yüklensin diye sahne önce görünmez bir yazı ile ısıtılır
      await pg.evaluate(() => Promise.all(['400 16px Literata', '600 16px Literata', '400 16px Gloock', '400 16px "IBM Plex Mono"', '500 16px "IBM Plex Mono"', '400 16px Inter', '600 16px "Source Sans 3"', '400 16px "Source Sans 3"'].map(f => document.fonts.load(f, 'ağışçöüİĞŞÇÖÜ₺→'))));
      await pg.evaluate(c => { document.body.className = c; }, 't-' + t.tema);
      const html = await govde(pg, t);
      await pg.evaluate(h => { document.getElementById('kap').innerHTML = h; }, html);
      if (T.sonra) await pg.evaluate(T.sonra);
      await pg.evaluate(() => document.fonts.ready);
      const r = await pg.evaluate(() => { const e = document.getElementById('sahne'); const b = e.getBoundingClientRect(); return { w: Math.ceil(b.width), h: Math.ceil(b.height) }; });
      await pg.setViewportSize({ width: Math.max(r.w, 100), height: Math.max(r.h, 100) });
      const pdf = path.join(CIKTI, id + '.pdf');
      await pg.pdf({ path: pdf, width: r.w + 'px', height: (r.h + 1) + 'px', printBackground: true, pageRanges: '1', margin: { top: 0, right: 0, bottom: 0, left: 0 } });
      execFileSync('pdftocairo', ['-svg', pdf, path.join(CIKTI, id + '.svg')]);
      fs.unlinkSync(pdf);
      let svg = kucult(fs.readFileSync(path.join(CIKTI, id + '.svg'), 'utf8'), r.w, r.h + 1);
      fs.writeFileSync(path.join(CIKTI, id + '.svg'), svg);
      execFileSync('svgo', ['--config', path.join(SEMA, 'svgo.config.js'), '-q', path.join(CIKTI, id + '.svg')]);
      execFileSync('python3', [path.join(SEMA, 'sikistir.py'), path.join(CIKTI, id + '.svg')]);
      svg = fs.readFileSync(path.join(CIKTI, id + '.svg'), 'utf8');
      if (/<image\b/.test(svg)) throw new Error('SVG içinde bitmap var');
      fs.writeFileSync(path.join(CIKTI, id + '.svg'), svg);
      const uri = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
      let n = 0;
      if (!yazma) for (const f in figler) if (id in figler[f]) { figler[f][id] = uri; degisen.add(f); n++; }
      rapor.push(`${id}\t${(svg.length / 1024).toFixed(1)} KB\t${r.w}x${r.h}\t${yazma ? '-' : n + ' dosya'}`);
      await pg.setViewportSize({ width: 1400, height: 1000 });
    } catch (e) { rapor.push(`${id}\tHATA ${e.message.split('\n')[0]}`); }
  }
  for (const f of degisen) fs.writeFileSync(path.join(KOK, 'paket', f), JSON.stringify(figler[f]));
  await b.close();
  console.log(rapor.join('\n'));
})();
