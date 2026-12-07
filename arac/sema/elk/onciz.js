// ELK düzenli "neo" mermaid şemaları (ik*, İdare) için ön çizici.
// Kaynak: arac/sema/elk/kaynak/<id>.mmd (mermaid; isteğe bağlı YAML ön bölümü ile ayar) → arac/sema/tanim/<id>.html (ham SVG, tema: html)
// Sonra her zamanki gibi: node arac/sema/ciz.js <id>  (metin yola çevrilir, fig.json'a yazılır).
// Kullanım: node arac/sema/elk/onciz.js <id|önek>...   (paket yoksa önce arac/sema/elk/kur.sh çalıştırılır)
// Kaynak içi kısa ayarlar (ilk satırlarda, %% ile):
//   %% renk: gri | mavi | camgobegi | seftali | lila | pembe | gul | acikmavi | ada | somon | lavanta   kutu paleti (orijinalden ölçüldü)
//   %% gen: 900                  çıktı genişliği (px; varsayılan orijinal genişlik)
//   %% sar: 200                  metin kaydırma genişliği (mermaid wrappingWidth)
//   %% yazi: 16                  yazı boyutu (px, mermaid birimi)
//   %% min: 130                  kutu metninin en küçük genişliği (orijinaldeki eş genişlikli kutular)
//   %% yer: SIMPLE               ELK nodePlacementStrategy (varsayılan NETWORK_SIMPLEX; BRANDES_KOEPF | NETWORK_SIMPLEX | LINEAR_SEGMENTS | SIMPLE)
//   %% oksil: B-C D-E-1         bu kenarların uç okunu kaldır (-n: aynı çift arasındaki n. kenar) (geri ok için: B <-.-> C + oksil: B-C)
//   %% sira: 1                   ELK considerModelOrder/forceNodeModelOrder (tanım sırası korunur)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const S = path.join(__dirname, '..'), KOK = path.join(S, '..', '..');
const KAYNAK = path.join(__dirname, 'kaynak'), PAKET = path.join(S, 'cikti', 'mermaid-elk.js');
if (!fs.existsSync(PAKET)) execFileSync('sh', [path.join(__dirname, 'kur.sh')], { stdio: 'inherit' });
const tum = fs.readdirSync(KAYNAK).filter(f => f.endsWith('.mmd')).map(f => f.slice(0, -4)).sort();
const ist = process.argv.slice(2);
const ids = tum.filter(t => ist.some(a => a === t || t.replace(/\d+$/, '') === a));
const PALET = {
  gri: { fill: '#E0E2E6', stroke: '#76777F', line: '#6B6E78', golge: '#D5D6DA', etiket: '#EEF1F7' },
  mavi: { fill: '#DCE4F8', stroke: '#4A6FD8', line: '#4A6FD8', golge: '#D3D6DE', etiket: '#EEF1F7' },
  // ik023-ik136 bölüm renkleri (orijinallerden ölçüldü); gölge/etiket zemini dolgudan türetilir
  camgobegi: { fill: '#DCE9E9', stroke: '#6A9A92', line: '#5A8A82' },
  seftali: { fill: '#F4E6DB', stroke: '#CFA27E', line: '#C27E45' },
  lila: { fill: '#EBE2FC', stroke: '#8B6CC8', line: '#7851BA' },
  pembe: { fill: '#F5DDE7', stroke: '#C396A8', line: '#A87587' },
  gul: { fill: '#F4DDDE', stroke: '#B46669', line: '#A24B4B' },
  acikmavi: { fill: '#D9E8F0', stroke: '#5A93B4', line: '#458AAE' },
  ada: { fill: '#E5ECDC', stroke: '#7E9763', line: '#6F8A54' },
  somon: { fill: '#F1E2DB', stroke: '#B7999C', line: '#AB9081' },
  lavanta: { fill: '#E8E2F9', stroke: '#8778B7', line: '#8172B4' },
};
const kat = (h, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * f + (f > 1 ? 0 : 0)).toString(16).padStart(2, '0')).join('');
const acik = h => '#' + [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16); return Math.round(v + (255 - v) * 0.55).toString(16).padStart(2, '0'); }).join('');
for (const P of Object.values(PALET)) { P.golge = P.golge || kat(P.fill, 0.93); P.etiket = P.etiket || acik(P.fill); }
function boyut(id) {
  try { const out = execFileSync('python3', ['-c', `from PIL import Image;im=Image.open('${path.join(S, 'orijinal', id + '.webp')}');print(im.width,im.height)`]).toString().trim().split(' '); return { w: +out[0], h: +out[1] }; } catch (e) { return null; }
}
(async () => {
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1600, height: 1200 } });
  await pg.setContent(`<!doctype html><html><head><meta charset="utf-8"><base href="file://${KOK}/"><link rel="stylesheet" href="fonts.css"></head><body style="margin:0"><div id="kap"></div></body></html>`, { waitUntil: 'load' });
  await pg.addScriptTag({ path: PAKET });
  await pg.evaluate(() => document.fonts.load('400 16px Inter', 'ağışçöüİĞŞÇÖÜ'));
  for (const id of ids) {
    const kaynak = fs.readFileSync(path.join(KAYNAK, id + '.mmd'), 'utf8');
    const ayar = k => (new RegExp('^%% ' + k + ':\\s*(\\S+)', 'm').exec(kaynak) || [])[1];
    const P = PALET[ayar('renk') || 'gri'], ob = boyut(id);
    const gen = +(ayar('gen') || (ob && ob.w) || 900);
    const init = {
      startOnLoad: false, securityLevel: 'loose', look: 'neo', layout: 'elk', theme: 'base', fontFamily: 'Inter',
      flowchart: { htmlLabels: true, useMaxWidth: false, wrappingWidth: +(ayar('sar') || 128), curve: 'rounded', padding: 15 },
      themeVariables: { fontFamily: 'Inter', fontSize: (ayar('yazi') || 16) + 'px', primaryColor: P.fill, primaryBorderColor: P.stroke, lineColor: P.line, primaryTextColor: '#2A2D34', edgeLabelBackground: P.etiket, background: '#FFFFFF', mainBkg: P.fill, nodeBorder: P.stroke, useGradient: false, dropShadow: 'none' },
      elk: Object.assign({}, { nodePlacementStrategy: ayar('yer') || 'NETWORK_SIMPLEX' }, ayar('sira') ? { forceNodeModelOrder: true, considerModelOrder: 'NODES_AND_EDGES' } : {}),
      themeCSS: `.node .label div{min-width:${+(ayar("min") || ayar("sar") || 128)}px} .node:has(polygon) .label div{min-width:0}`,
    };
    try {
      const r = await pg.evaluate(async ({ kaynak, init, id, P, gen, oksil }) => {
        mermaid.initialize(init);
        const { svg } = await mermaid.render('m' + id, kaynak);
        const kap = document.getElementById('kap'); kap.innerHTML = svg;
        const s = kap.querySelector('svg');
        for (const k of oksil) { const [a, c, n] = k.split('-'); s.querySelectorAll(n ? `path[data-id="L_${a}_${c}_${n}"]` : `path[data-id^="L_${a}_${c}_"]`).forEach(e => e.removeAttribute('marker-end')); }
        // gölge: süzgeç (PDF'te bitmap olur) yerine kaydırılmış düz şekil
        const st = document.createElementNS('http://www.w3.org/2000/svg', 'style');
        st.textContent = '*{filter:none !important}'; s.appendChild(st);
        s.querySelectorAll('[filter]').forEach(e => e.removeAttribute('filter'));
        s.querySelectorAll('g.node').forEach(g => {
          const sh = [...g.querySelectorAll(':scope > rect, :scope > path, :scope > polygon, :scope > g > rect, :scope > g > path, :scope > g > polygon')].filter(e => !e.closest('.label'));
          for (const e of sh) {
            const k = e.cloneNode(true);
            k.removeAttribute('class'); k.removeAttribute('id');
            k.setAttribute('style', `fill:${P.golge} !important;stroke:none !important`);
            const t = e.getAttribute('transform') || '';
            k.setAttribute('transform', `translate(3,4) ${t}`);
            e.parentNode.insertBefore(k, e);
          }
        });
        const vb = s.viewBox.baseVal, k = gen / vb.width;
        s.setAttribute('width', gen); s.setAttribute('height', (vb.height * k).toFixed(1)); s.removeAttribute('style');
        s.style.background = '#FFFFFF';
        return { html: s.outerHTML, w: gen, h: Math.round(vb.height * k), k };
      }, { kaynak, init, id, P, gen, oksil: (ayar('oksil') ? (new RegExp('^%% oksil:(.*)$', 'm').exec(kaynak)[1].trim().split(/\s+/)) : []) });
      fs.writeFileSync(path.join(S, 'tanim', id + '.html'), `<!-- tema: html (üretildi: arac/sema/elk/onciz.js ← elk/kaynak/${id}.mmd; elle düzenlemeyin) -->\n<div style="display:inline-block;background:#fff">${r.html}</div>\n`);
      console.log(`${id}\t${r.w}x${r.h}\tölçek ${r.k.toFixed(2)}${ob ? `\torijinal ${ob.w}x${ob.h}` : ''}`);
    } catch (e) { console.log(`${id}\tHATA ${String(e.message).split('\n')[0]}`); }
  }
  await b.close();
})();
