// Ceza (cz) ders notu ağaçları: krem zemin, lacivert-kahve hap kök (Gloock), altın / gül kenarlı kutular (Literata),
// iki yerleşim: y = yatay dallanma (ortak yatay hat, dikey inişler), l = liste (solda dikey hat, L bağlayıcı).
// Bağlayıcılar CSS anchor positioning ile düğüm kenarlarına bağlanır (Chromium ≥125).
// agac({ k: ölçek, mod: 'y'|'l', metin: `girintili satırlar (2 boşluk = 1 düzey)` })
// Satır: "metin" ; "|" satır kırar ; "{küçük italik üst etiket}metin" ; sonda işaretler: @y / @l (çocukların yerleşimi),
// @a altın, @g gül, @k kök stili, @e (yatay dizide bu düğüm yukarı hizalı değil; varsayılan zaten üst hizalı)
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const R = { zemin: '#FAF7EE', kok: '#261F17', altin: '#A47B2C', gul: '#A0604F', cizgi: '#77736A', yazi: '#1F1A14', etiket: '#8B4436' };
module.exports = function agac(o) {
  const k = o.k || 1, px = v => (v * k).toFixed(2) + 'px';
  const G = Object.assign({ yUst: 26, yAlt: 25, yAra: 20, lGir: 42, lHat: 20, lAra: 12, kal: 1.3, yazi: 17, kokYazi: 22, pad: 20, genis: 0 }, o.ayar || {});
  // ayrıştır
  const kok = { cocuk: [] }, yigin = [{ d: -1, n: kok }];
  let sayac = 0;
  for (const ham of o.metin.split('\n')) {
    if (!ham.trim()) continue;
    const d = (ham.match(/^ */)[0].length) / 2;
    let t = ham.trim(); const isaret = [];
    t = t.replace(/(\s+@[a-z])+$/, m => { isaret.push(...m.trim().split(/\s+/).map(x => x[1])); return ''; });
    const n = { id: 'n' + (sayac++), t, isaret, cocuk: [], d };
    while (yigin[yigin.length - 1].d >= d) yigin.pop();
    yigin[yigin.length - 1].n.cocuk.push(n); yigin.push({ d, n });
  }
  const ust = kok.cocuk[0];
  let css = '', cizgi = '';
  const C = `position:absolute;border-color:${R.cizgi};border-style:solid;border-width:0;`;
  const B = px(G.kal);
  function stil(n) {
    const s = n.isaret.find(x => 'agk'.includes(x)) || (n.d === 0 ? 'k' : n.d === 1 ? 'a' : 'g');
    if (s === 'k') return `background:${R.kok};color:#fff;border-radius:999px;font:400 ${px(G.kokYazi)}/1.25 Gloock;padding:${px(9)} ${px(22)};text-align:center`;
    return `background:${R.zemin};color:${R.yazi};border:${px(2)} solid ${s === 'a' ? R.altin : R.gul};border-radius:${px(7)};font:400 ${px(G.yazi)}/1.32 Literata;padding:${px(7)} ${px(14)} ${px(8)}`;
  }
  function metin(t) {
    let e = '';
    t = t.replace(/^\{([^}]*)\}/, (m, a) => { e = `<div style="font:italic 400 ${px(G.yazi * 0.82)}/1.3 Literata;color:${R.etiket}">${esc(a)}</div>`; return ''; });
    return e + t.split('|').map(esc).join('<br>');
  }
  function ciz(n, mod) {
    const cm = n.isaret.includes('y') ? 'y' : n.isaret.includes('l') ? 'l' : (n.d === 0 ? o.mod || 'y' : (o.alt || o.mod || 'y'));
    n.mod = cm;
    let h = `<div style="display:flex;flex-direction:column;align-items:${n.cocuk.length && cm === 'l' ? 'flex-start' : 'center'}">`;
    h += `<div style="anchor-name:--${n.id};white-space:nowrap;box-sizing:border-box;${stil(n)}">${metin(n.t)}</div>`;
    if (n.cocuk.length) {
      if (cm === 'y') {
        h += `<div style="display:flex;align-items:flex-start;gap:${px(G.yAra)};margin-top:${px(G.yUst + G.yAlt)}">${n.cocuk.map(c => ciz(c)).join('')}</div>`;
        const ilk = n.cocuk[0].id, son = n.cocuk[n.cocuk.length - 1].id;
        cizgi += `<div style="${C}border-left-width:${B};left:anchor(--${n.id} center);margin-left:${px(-G.kal / 2)};top:anchor(--${n.id} bottom);height:${px(G.yUst)}"></div>`;
        cizgi += `<div style="${C}border-top-width:${B};left:min(anchor(--${ilk} center), anchor(--${n.id} center));right:min(anchor(--${son} center), anchor(--${n.id} center));margin:0 ${px(-G.kal / 2)};top:calc(anchor(--${n.id} bottom) + ${px(G.yUst - G.kal / 2)})"></div>`;
        for (const c of n.cocuk) cizgi += `<div style="${C}border-left-width:${B};left:anchor(--${c.id} center);margin-left:${px(-G.kal / 2)};top:calc(anchor(--${n.id} bottom) + ${px(G.yUst - G.kal / 2)});bottom:anchor(--${c.id} top)"></div>`;
      } else {
        h += `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:${px(G.lAra)};margin:${px(G.lAra)} 0 0 ${px(G.lGir)}">${n.cocuk.map(c => ciz(c)).join('')}</div>`;
        const son = n.cocuk[n.cocuk.length - 1].id;
        const x = `calc(anchor(--${n.id} left) + ${px(G.lHat - G.kal / 2)})`;
        cizgi += `<div style="${C}border-left-width:${B};left:${x};top:anchor(--${n.id} bottom);bottom:anchor(--${son} center);margin-bottom:${px(-G.kal / 2)}"></div>`;
        for (const c of n.cocuk) cizgi += `<div style="${C}border-top-width:${B};left:${x};right:anchor(--${c.id} left);top:anchor(--${c.id} center);margin-top:${px(-G.kal / 2)}"></div>`;
      }
    }
    return h + '</div>';
  }
  const govde = ciz(ust);
  const w = o.w ? `width:${o.w}px;box-sizing:border-box;` : '';
  return `<div style="position:relative;display:inline-flex;flex-direction:column;align-items:${o.hiza || (ust.mod === 'l' ? 'flex-start' : 'center')};${w}background:${R.zemin};padding:${px(G.pad)};line-height:1.3">${govde}${cizgi}</div>`;
};
