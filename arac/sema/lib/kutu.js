// Serbest yerleşimli kutu şeması → HTML (kutular) + SVG (bağlayıcılar). Koordinatlar orijinal piksel uzayında.
// kutu({ w, h, zemin, kutular: [[x, y, w, h, 'metin', 'stil']], cizgiler: [[[x,y],[x,y],..., {ok:true}]], etiketler: [[x, y, 'METİN', 'stil']] })
// stiller: k (lacivert hap, beyaz Literata 600), b (mavi açık dolgu + kalın mavi yazı), w (beyaz kutu), y (sarı), e (kenar etiketi: IBM Plex Mono)
const S = {
  k: 'background:#161C2C;color:#fff;border-radius:999px;font:600 18px/1.3 Literata;border:0',
  b: 'background:#E1E9FB;color:#2E4A86;border:2px solid #2E4A86;border-radius:8px;font:600 18px/1.3 Literata',
  w: 'background:#F4F8FB;color:#1E2430;border:2px solid #2E4A86;border-radius:8px;font:400 17.5px/1.35 Literata',
  y: 'background:#F3E4B7;color:#1E2430;border:1.6px solid #D4AF63;border-radius:6px;font:400 15px/1.35 Literata',
  e: 'color:#7A6532;background:#F2F2EE;border:1px solid #D8D8D2;border-radius:4px;font:400 14px/1.3 IBM Plex Mono',
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
module.exports = function kutu(o) {
  const st = Object.assign({}, S, o.stil || {});
  // yazi: yazı boyutu çarpanı (orijinalin ölçeğine uydurmak için)
  const yz = o.yazi || 1.08;
  if (yz !== 1) for (const k in st) st[k] = st[k].replace(/font:(\d+) ([\d.]+)px/, (m, w, z) => `font:${w} ${(+z * yz).toFixed(1)}px`);
  const renk = o.cizgiRenk || '#5F646B', kal = o.cizgiKal || 2;
  let h = `<div style="position:relative;width:${o.w}px;height:${o.h}px;background:${o.zemin || '#F4F8FB'};line-height:1.3">`;
  h += `<svg width="${o.w}" height="${o.h}" style="position:absolute;left:0;top:0;overflow:visible">`;
  for (const c of o.cizgiler || []) {
    const opt = typeof c[c.length - 1] === 'object' && !Array.isArray(c[c.length - 1]) ? c.pop() : {};
    const ok = opt.ok !== false && c.length > 1 && opt.ok !== undefined ? true : opt.ok === undefined ? true : false;
    const p = c.slice();
    if (ok) { // son parçayı ok başı kadar kısalt
      const [a, b] = [p[p.length - 2], p[p.length - 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = 10;
      const t = [b[0] - (b[0] - a[0]) / d * k, b[1] - (b[1] - a[1]) / d * k];
      p[p.length - 1] = t;
      const nx = -(b[1] - a[1]) / d * 6, ny = (b[0] - a[0]) / d * 6;
      h += `<path d="M${b[0]} ${b[1]}L${t[0] + nx} ${t[1] + ny}L${t[0] - nx} ${t[1] - ny}Z" fill="${renk}"/>`;
    }
    h += `<polyline points="${p.map(q => q.join(',')).join(' ')}" fill="none" stroke="${opt.renk || renk}" stroke-width="${opt.kal || kal}" ${opt.kesik ? 'stroke-dasharray="4 3"' : ''}/>`;
  }
  h += '</svg>';
  for (const [x, y, w, hh, t, s, ek] of o.kutular) h += `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${hh}px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:2px 10px;${st[s] || s}${ek ? ';' + ek : ''}">${esc(t)}</div>`;
  for (const [x, y, t, s] of o.etiketler || []) h += `<div style="position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);padding:1px 6px;white-space:nowrap;${st[s || 'e'] || s}">${esc(t)}</div>`;
  return h + '</div>';
};
