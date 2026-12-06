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
      theme: 'base', fontFamily: 'Inter', flowchart: { curve: 'basis', htmlLabels: true, padding: 15, useMaxWidth: false },
      themeVariables: { fontFamily: 'Inter', fontSize: '13px', primaryColor: '#E3E7EA', primaryBorderColor: '#6B7378', primaryTextColor: '#2B2F33', lineColor: '#4E5559', edgeLabelBackground: '#FFFFFF', background: '#FFFFFF' },
    },
  },
  bp: {},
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
/* harita */
#sahne.t-harita{background:#fff;padding:6px}
body.t-harita .nodeLabel{font-family:Inter !important;font-size:13px}
body.t-harita .edgeLabel{font-family:Inter !important;font-size:11px}
`,
};
