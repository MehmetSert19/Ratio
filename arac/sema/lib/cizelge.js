// Dikey zaman çizelgesi (pratik şemaları): solda tarih (IBM Plex Mono), ortada çizgi + nokta, sağda metin (Literata).
// cizelge({ w, satirlar: [['04.02.2011', 'm'|'g'|'o', 'metin (HTML: <b>, <i>, <em> serbest)']] })
// nokta: m = lacivert dolu, g = altın dolu (tarih de altın), o = içi boş (metin italik lacivert)
module.exports = function cizelge(o) {
  const W = o.w || 1100, ara = o.ara || 36, ust = o.ust || 36, n = o.satirlar.length, H = o.h || (ust + (n - 1) * ara + 30);
  const X = o.x || 180;
  let h = `<div style="position:relative;width:${W}px;height:${H}px;background:#F4F6FA">`;
  h += `<div style="position:absolute;left:0;right:0;top:0;height:1.5px;background:#D9DEE6"></div>`;
  h += `<div style="position:absolute;left:${X - 1}px;top:${ust - 26}px;width:2px;height:${(n - 1) * ara + 52}px;background:#D4D8DF"></div>`;
  o.satirlar.forEach(([t, k, m], i) => {
    const y = ust + i * ara, renk = k === 'g' ? '#B8862F' : '#2E4A86';
    h += `<div style="position:absolute;right:${W - X + 25}px;top:${y - 10}px;font:500 15px/20px IBM Plex Mono;color:${renk};white-space:nowrap;letter-spacing:.02em">${t}</div>`;
    h += k === 'o' ? `<div style="position:absolute;left:${X - 7}px;top:${y - 7}px;width:14px;height:14px;box-sizing:border-box;border-radius:50%;border:1.8px solid #2E4A86;background:#F4F6FA"></div>`
      : `<div style="position:absolute;left:${X - 7}px;top:${y - 7}px;width:14px;height:14px;border-radius:50%;background:${k === 'g' ? '#C4923D' : '#1F3F78'}"></div>`;
    h += `<div style="position:absolute;left:${X + 23}px;top:${y - 14}px;font:400 19px/28px Literata;color:${k === 'o' ? '#2E4A86' : '#1E2430'};${k === 'o' ? 'font-style:italic;' : ''}white-space:nowrap">${m}</div>`;
  });
  return h + '</div>';
};
