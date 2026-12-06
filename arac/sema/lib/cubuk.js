// Yatay çubuk grafik (logaritmik veya doğrusal eksen) → SVG dizgesi. Metin <text> olarak yazılır; ciz.js PDF→SVG ile yola çevirir.
// cubuk({ baslik, satirlar: [{ad, deger, etiket, renk}], eksen: [{deger, ad}], log: true, min, max, solGenislik, genislik })
module.exports = function cubuk(o) {
  const W = o.genislik || 1100, L = o.solGenislik || 368, R = W - (o.sagBosluk ?? 20), satH = o.satirYuk || 44.3, ust = o.ust || 70;
  const n = o.satirlar.length, alt = ust + n * satH + 10, H = alt + 50;
  const f = o.log ? Math.log10 : (v => v);
  const x = v => L + (f(v) - f(o.min)) / (f(o.max) - f(o.min)) * (R - L);
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let g = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Inter">`;
  g += `<rect width="${W}" height="${H}" fill="#fff"/>`;
  if (o.baslik) g += `<text x="${L}" y="38" font-size="19" font-weight="700" fill="#1F2D3D">${e(o.baslik)}</text>`;
  for (const t of o.eksen) g += `<line x1="${x(t.deger)}" y1="${ust - 10}" x2="${x(t.deger)}" y2="${alt}" stroke="#E6E6E6" stroke-width="1"/>`;
  (o.kucukCizgi || []).forEach(v => { g += `<line x1="${x(v)}" y1="${alt}" x2="${x(v)}" y2="${alt + 4}" stroke="#333" stroke-width="1"/>`; });
  o.satirlar.forEach((s, i) => {
    const cy = ust + i * satH + satH / 2, bh = 27;
    g += `<text x="${L - 12}" y="${cy + 5.5}" font-size="16" text-anchor="end" fill="#1E1E1E">${e(s.ad)}</text>`;
    g += `<rect x="${L}" y="${cy - bh / 2}" width="${x(s.deger) - L}" height="${bh}" fill="${s.renk}"/>`;
    g += `<text x="${x(s.deger) + 10}" y="${cy + 5}" font-size="14" fill="#333">${e(s.etiket)}</text>`;
  });
  g += `<line x1="${L}" y1="${ust - 10}" x2="${L}" y2="${alt}" stroke="#222" stroke-width="1.2"/><line x1="${L}" y1="${alt}" x2="${R + 20}" y2="${alt}" stroke="#222" stroke-width="1.2"/>`;
  for (const t of o.eksen) g += `<line x1="${x(t.deger)}" y1="${alt}" x2="${x(t.deger)}" y2="${alt + 7}" stroke="#222" stroke-width="1.2"/><text x="${x(t.deger)}" y="${alt + 28}" font-size="14.5" text-anchor="middle" fill="#1E1E1E">${e(t.ad)}</text>`;
  return g + '</svg>';
};
