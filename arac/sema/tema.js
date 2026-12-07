// Şema temaları. Her tema: init (mermaid ayarı) | dotOn (dot kaynağına ön ek) + CSS (_css içinde .t-<tema> kapsamlı).
// Renkler orijinal webp'lerden ölçüldü.
const R = {
  zemin: '#F4F8FB', lacivert: '#161C2C', mavi: '#2E4A86', mavi2: '#E8EEF8', sari: '#F3E4B7', sariCizgi: '#D4AF63',
  gri: '#5F646B', yazi: '#1E2430',
};
module.exports = {
  R,
  // bs***: Ders notu şemaları — Literata gövde, Gloock kök, IBM Plex Mono kenar etiketleri
  ratio: {
    init: {
      theme: 'base', fontFamily: 'Literata', flowchart: { curve: 'basis', htmlLabels: true, padding: 15, nodeSpacing: 28, rankSpacing: 45, wrappingWidth: 230, useMaxWidth: false },
      themeVariables: { fontFamily: 'Literata', fontSize: '16px', primaryColor: '#FFFFFF', primaryBorderColor: R.mavi, primaryTextColor: R.yazi, lineColor: R.gri, edgeLabelBackground: R.zemin, background: R.zemin },
    },
  },
  // b10**: Konu haritaları / karar akışları — Inter, pastel sınıflar (classDef kaynağın içinde)
  harita: {
    init: {
      theme: 'base', fontFamily: 'Inter', flowchart: { curve: 'basis', htmlLabels: true, useMaxWidth: false, wrappingWidth: 235 },
      themeVariables: { fontFamily: 'Inter', fontSize: '16px', primaryColor: '#DFE3E6' },
    },
  },
  // bp***: pratik olay şemaları (Graphviz dot). Kısaltmalar: @k koyu düğüm, @a açık düğüm, @y sarı düğüm,
  // @b açık düğüm mavi kenarlı, @s gri ok, @m lacivert ok, @g altın ok; ≪(A)|rol≫ → iki satırlı taraf etiketi; ≪≪Başlık≫≫ → tek satır Gloock.
  bp: {
    zemin: '#F4F6FA',
    dotOn(m) {
      const N = 'shape=box style="rounded,filled" penwidth=1.6 margin="0.24,0.1"';
      m = m.replace(/@k\b/g, `${N} fillcolor="#161C2C" color="#161C2C" fontcolor="#FFFFFF"`)
        .replace(/@a\b/g, `${N} fillcolor="#E6ECF5" color="#4A5160" fontcolor="#161C2C"`)
        .replace(/@b\b/g, `${N} fillcolor="#E6ECF5" color="#2E4A86" fontcolor="#161C2C"`)
        .replace(/@y\b/g, `${N} fillcolor="#F3E4B7" color="#C4923D" fontcolor="#161C2C"`)
        .replace(/@s\b/g, 'color="#5F646B" fontcolor="#5F646B" penwidth=1.4')
        .replace(/@m\b/g, 'color="#204682" fontcolor="#204682" penwidth=2')
        .replace(/@g\b/g, 'color="#C4923D" fontcolor="#8A6A2A" penwidth=2')
        .replace(/≪≪([^≫]+)≫≫/g, (x, a) => `<<FONT FACE="Gloock" POINT-SIZE="19">${a}</FONT>>`)
        .replace(/≪([^|≫]+)\|([^≫]+)≫/g, (x, a, b) => `<<FONT FACE="Gloock" POINT-SIZE="16">${a}</FONT><BR/><FONT POINT-SIZE="12">${b}</FONT>>`);
      return m.replace(/\{/, `{\n bgcolor="#F4F6FA" pad="0.2" fontname="Literata" node [fontname="Literata"] edge [fontname="IBM Plex Mono" fontsize=11.5 arrowsize=0.8]\n`);
    },
  },
  // mp***: Medeni pratik olay şemaları (Graphviz dot), krem zemin. @k koyu kök, @p pembe (bordo kenar), @c krem (gri kenar),
  // @y sarı (altın kenar), @w köşeli beyaz kutu; kalın kenar için düğüme penwidth=3 ekle. Oklar: @s koyu ok/bordo etiket, @r bordo, @g altın.
  // ≪(A)|rol≫ iki satır (Gloock + Literata), ≪≪Başlık≫≫ tek satır Gloock, ≪≪≪Kök|alt≫≫≫ büyük kök.
  mp: {
    zemin: '#FAF4F0',
    dotOn(m) {
      const N = 'shape=box style="rounded,filled" penwidth=1.6 margin="0.2,0.08"';
      m = m.replace(/@k\b/g, `${N} fillcolor="#28201C" color="#28201C" fontcolor="#FFFFFF"`)
        .replace(/@p\b/g, `${N} fillcolor="#FBE5E3" color="#8A2C32" fontcolor="#28201C"`)
        .replace(/@c\b/g, `${N} fillcolor="#F0E8E2" color="#6E6862" fontcolor="#28201C"`)
        .replace(/@y\b/g, `${N} fillcolor="#F5E3B7" color="#A87A30" fontcolor="#28201C"`)
        .replace(/@w\b/g, `shape=box style=filled penwidth=1.3 margin="0.2,0.08" fillcolor="#FFFDFA" color="#3A322C" fontcolor="#28201C"`)
        .replace(/@s\b/g, 'color="#28201C" fontcolor="#7A3A40" penwidth=1.5')
        .replace(/@r\b/g, 'color="#8A2C32" fontcolor="#7A3A40" penwidth=1.5')
        .replace(/@g\b/g, 'color="#A87A30" fontcolor="#8A6A2A" penwidth=1.5')
        .replace(/≪≪≪([^|≫]+)(?:\|([^≫]+))?≫≫≫/g, (x, a, b) => `<<FONT FACE="Gloock" POINT-SIZE="20">${a}</FONT>${b ? `<BR/><FONT POINT-SIZE="14">${b}</FONT>` : ''}>`)
        .replace(/≪≪([^≫]+)≫≫/g, (x, a) => `<<FONT FACE="Gloock" POINT-SIZE="18">${a}</FONT>>`)
        .replace(/≪([^|≫]+)\|([^≫]+)≫/g, (x, a, b) => `<<FONT FACE="Gloock" POINT-SIZE="18">${a}</FONT><BR/><FONT POINT-SIZE="13.5">${b}</FONT>>`);
      return m.replace(/\{/, `{\n bgcolor="#FAF4F0" pad="0.2" fontname="Literata" node [fontname="Literata"] edge [fontname="IBM Plex Mono" fontsize=12 arrowsize=0.8]\n`);
    },
  },
  html: {},
  _css: `
marker path{stroke-dasharray:none !important}
body{margin:0;background:#fff}
#kap{display:inline-block}
#sahne{display:inline-block;line-height:0}
#sahne>svg{display:block}
/* ratio */
.ust{font:400 24px/1.4 'Source Sans 3';color:#1E2430;margin:0 0 10px 6px}
#sahne.t-ratio{background:${R.zemin};padding:16px}
body.t-ratio .node rect,body.t-ratio .node polygon,body.t-ratio .node path{stroke-width:1.6px !important}
body.t-ratio .node rect{rx:8px;ry:8px}
body.t-ratio .nodeLabel{font-family:Literata !important;color:${R.yazi};font-size:16px;line-height:1.45}
body.t-ratio .k rect,body.t-ratio .k path,body.t-ratio .k polygon{fill:${R.lacivert} !important;stroke:${R.lacivert} !important}
body.t-ratio .k .nodeLabel{font-family:Gloock !important;color:#fff !important;font-size:19px}
body.t-ratio .k foreignObject div{white-space:nowrap !important;width:auto !important;max-width:none !important;display:table-cell !important}
body.t-ratio .y rect,body.t-ratio .y path,body.t-ratio .y polygon{fill:${R.sari} !important;stroke:${R.sariCizgi} !important}
body.t-ratio .flowchart-link{stroke:${R.gri} !important;stroke-width:1.5px !important}
body.t-ratio marker path{fill:${R.gri} !important;stroke:${R.gri} !important}
body.t-ratio .edgeLabel,body.t-ratio .edgeLabel p,body.t-ratio .edgeLabel span{font-family:'IBM Plex Mono' !important;font-weight:500;font-size:11.5px;letter-spacing:.12em;color:${R.mavi} !important}
body.t-ratio .edgeLabel .labelBkg,body.t-ratio .edgeLabel div,body.t-ratio .edgeLabel p{background:${R.zemin} !important}
body.t-ratio .edgeLabel rect{fill:${R.zemin} !important;opacity:1 !important}
body.t-ratio .edgeLabel div,body.t-ratio .edgeLabel p,body.t-ratio .edgeLabel span{white-space:nowrap !important;max-width:none !important}
#sahne.t-mp{background:#FAF4F0}
#sahne.t-bp{background:#F4F6FA;border-top:1.5px solid #D9DEE6}
/* harita */
body.t-harita .nodeLabel,body.t-harita .edgeLabel{color:#333 !important}
body.t-harita .node rect{rx:0;ry:0}
#sahne.t-harita{background:#fff;padding:8px}
`,
};
// th***: THL şemaları (mermaid varsayılanına benzer) — Inter kalın, yuvarlak köşe, beyaz zemin; renk ailesi tema adında:
// thl-lacivert | thl-kahve | thl-camgobegi | thl-gul | thl-mor | thl-yesil | thl-mavi | thl-zumrut | thl-kirmizi. Sınıflar: :::k koyu (dolgu ana renk, beyaz yazı), :::a açık (açık dolgu, ana renk yazı); varsayılan beyaz kutu, ana renk kenar.
{
  const THL = { lacivert: ['#1F3B5F', '#EBF1F8', '#1F3B5F'], kahve: ['#6E4D44', '#F5EEE8', '#5A3B33'], camgobegi: ['#018292', '#E4F3F5', '#016F7C'], gul: ['#D81C60', '#FBE8EF', '#B3164F'], mor: ['#5F36B1', '#EFEAFA', '#5F36B1'], yesil: ['#568C2E', '#EEF5E7', '#4A7A27'], mavi: ['#283492', '#E8EAF6', '#283492'], zumrut: ['#00695C', '#E0F2EF', '#00695C'], kirmizi: ['#B71C1C', '#F9E9E7', '#B71C1C'] };
  for (const [ad, [a, ac, ay]] of Object.entries(THL)) {
    const t = 't-thl-' + ad;
    module.exports['thl-' + ad] = { init: {
      theme: 'base', fontFamily: 'Inter', flowchart: { curve: 'basis', htmlLabels: true, useMaxWidth: false, wrappingWidth: 220, padding: 14, nodeSpacing: 28, rankSpacing: 48 },
      themeVariables: { fontFamily: 'Inter', fontSize: '16px', primaryColor: '#FFFFFF', primaryBorderColor: a, primaryTextColor: '#1F2328', lineColor: a, background: '#FFFFFF' } } };
    module.exports._css += `
#sahne.${t}{background:#fff;padding:8px}
body.${t} .nodeLabel{font-family:Inter !important;font-weight:700;color:#1F2328;line-height:1.5}
body.${t} .node rect{rx:6px;ry:6px;stroke-width:1.8px !important}
body.${t} .flowchart-link{stroke-width:1.6px !important}
body.${t} .k rect{fill:${a} !important;stroke:${a} !important}
body.${t} .k .nodeLabel{color:#fff !important}
body.${t} .a rect{fill:${ac} !important;stroke:${a} !important}
body.${t} .a .nodeLabel{color:${ay} !important}
body.${t} .edgeLabel,body.${t} .edgeLabel p,body.${t} .labelBkg{background-color:#F3E5F5 !important;font-family:Inter !important;font-weight:700;color:#C9A2D6 !important}`;
  }
}
