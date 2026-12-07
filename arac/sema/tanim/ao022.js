// tema: html
// normlar piramidi (özel çizim)
const { C, esc } = require('../lib/ao.js');
module.exports = () => {
  const ab = (x, y, t, r) => `<div style="position:absolute;left:${x - 18}px;top:${y - 18}px;width:36px;height:36px;border-radius:50%;background:${r};color:#fff;font:400 20px/36px Gloock;text-align:center">${t}</div>`;
  const T = (x, y, t, st) => `<div style="position:absolute;left:${x}px;top:${y}px;white-space:nowrap;${st}">${esc(t)}</div>`;
  const G = 'font:400 25px/30px Gloock;color:' + C.mavi, L = 'font:400 18.5px/24px Literata;color:' + C.yazi, M = 'font:400 17px/22px IBM Plex Mono;color:#4A5260';
  const ok = (x, y1, y2) => `<line x1="${x}" y1="${y1 + 9}" x2="${x}" y2="${y2 - 9}" stroke="${C.mavi}" stroke-width="2"/><path d="M${x - 7} ${y1 + 12}L${x} ${y1}L${x + 7} ${y1 + 12}Z M${x - 7} ${y2 - 12}L${x} ${y2}L${x + 7} ${y2 - 12}Z" fill="${C.mavi}"/>`;
  let s = `<svg width="1100" height="813" style="position:absolute;left:0;top:0">`
    + `<polygon points="440,90 825,475 660,585" fill="#F3E2B3" stroke="${C.altinB}" stroke-width="2" stroke-linejoin="round"/>`
    + `<line x1="508" y1="242" x2="556" y2="207" stroke="${C.altinB}" stroke-width="1.5"/><line x1="583" y1="411" x2="689" y2="342" stroke="${C.altinB}" stroke-width="1.5"/>`
    + `<polygon points="262,411 583,411 660,585 165,585" fill="#E6EBF3"/><polygon points="357,242 508,242 583,411 262,411" fill="${C.kart}"/>`
    + `<polygon points="440,90 508,242 357,242" fill="${C.lac}"/>`
    + `<polygon points="440,90 660,585 165,585" fill="none" stroke="${C.lac}" stroke-width="2.2" stroke-linejoin="round"/>`
    + `<line x1="262" y1="411" x2="583" y2="411" stroke="${C.lac}" stroke-width="2"/>`
    + `<line x1="445" y1="90" x2="624" y2="90" stroke="#8A8F98" stroke-width="1.5"/>`
    + `<line x1="581" y1="300" x2="581" y2="382" stroke="#8A6420" stroke-width="2"/><path d="M574 380L581 394L588 380Z" fill="#8A6420"/>`
    + `<line x1="594" y1="516" x2="858" y2="516" stroke="${C.koyu}" stroke-width="2"/><circle cx="594" cy="516" r="5" fill="${C.koyu}"/>`
    + ok(113, 220, 325) + ok(113, 338, 493)
    + `<line x1="18" y1="610.5" x2="1082" y2="610.5" stroke="#D3D9E2" stroke-width="1.5"/></svg>`;
  let h = s + ab(113, 182, '1', C.lac) + ab(581, 257, '2', C.altinB) + ab(788, 516, '3', C.koyu)
    + T(401, 204, 'ANAYASA', 'font:500 14px/20px IBM Plex Mono;color:#fff;letter-spacing:.04em')
    + `<div style="position:absolute;left:262px;width:330px;top:290px;text-align:center"><div style="${G}">Kanunlar</div><div style="${L}">eş düzey normlar yan yana</div></div>`
    + `<div style="position:absolute;left:218px;width:400px;top:462px;text-align:center"><div style="${G}">Alt düzey normlar</div><div style="${L}">somutlaşır; sayı ve ayrıntı artar</div></div>`
    + T(597, 407, 'tek yönlü', M) + T(690, 533, 'yatay', M) + T(70, 510, 'iki yönlü', M)
    + T(635, 79, 'Uç keskin, kesik değil:', 'font:400 19.5px/24px Gloock;color:' + C.mavi) + T(635, 105, 'en üst düzeyde tek norm (anayasa)', L)
    + `<div style="position:absolute;left:635px;top:149px;${L};color:#5F646B">Üste çıktıkça genellik, üstünlük<br>ve bağlayıcılık artar</div>`
    + `<div style="position:absolute;left:858px;top:475px;width:217px;height:81px;box-sizing:border-box;border:2px solid ${C.koyu};border-radius:10px;background:#fff;text-align:center;padding-top:9px"><div style="font:400 20px/26px Gloock;color:${C.koyu}">Kanun – CBK</div><div style="${L};color:#5F646B">çatışma: CBK ihmal</div></div>`;
  [['1', C.lac, 'Ana / birincil boyut', 'İki yönlü dikey ilişki: hem üst hem alt normla geçerlilik bağı olan norm bir düzey işgal eder.', 636],
   ['2', C.altinB, 'Yan / ikincil boyut', 'Tek yönlü dikey ilişki: yalnız üst ya da yalnız alt bağı olan işlem düzey işgal etmez, bu boyutta yer alır.', 702],
   ['3', C.koyu, 'Üçüncü boyut', 'Çatışma çözüm hattı (yatay ilişki): hiyerarşi kurulamayan normlar; kanun–CBK çatışmasında CBK, kanun–özgürlük antlaşması çatışmasında kanun ihmal edilir.', 768]]
    .forEach(([n, r, b, m, y]) => { h += `<div style="position:absolute;left:${36 - 16}px;top:${y - 16}px;width:32px;height:32px;border-radius:50%;background:${r};color:#fff;font:400 19px/32px Gloock;text-align:center">${n}</div>`
      + T(69, y - 14, b, 'font:400 22px/28px Gloock;color:' + C.koyu) + `<div style="position:absolute;left:327px;width:755px;top:${y - 13}px;${L.replace('18.5', '19.5')}">${esc(m)}</div>`; });
  return `<div style="position:relative;width:1100px;height:789px;background:${C.zemin};overflow:hidden"><div style="position:absolute;left:0;top:-24px;width:1100px;height:813px">${h}</div></div>`;
};
