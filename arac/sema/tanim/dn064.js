// tema: html
const { T, panel, sahne, RK } = require('../lib/dn.js');
module.exports = () => {
  let s = '';
  [[0, 'Adaya tam etki: orta hat kayar', RK.kir, '#C0574A', 'M54 224H250C300 224 315 290 348 290S395 224 440 224H519', 'B\'nin kıyısı önündeki alan daralır'],
   [526, 'Hakkaniyet: kısmi etki / etkisiz', RK.yes, '#3E8E5E', 'M54 224H270C310 224 320 242 348 242S386 224 426 224H519', 'Örn. Kerkennah: kısmi etki (Tunus–Libya 1982)']].forEach(([d, t, c, cz, yol, alt], i) => {
    s += panel(39 + d, 40, 495, 354, t, c);
    s += `<g transform="translate(${d} 0)"><rect x="54" y="147" width="465" height="154" fill="${RK.gok}"/>`;
    s += `<rect x="54" y="85" width="465" height="62" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/><rect x="54" y="301" width="465" height="47" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
    s += `<line x1="54" y1="224" x2="519" y2="224" stroke="#8A8F98" stroke-width="1" stroke-dasharray="2 3"/>`;
    if (i) s += `<circle cx="348" cy="267" r="35" fill="none" stroke="#5F6670" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    s += `<path d="${yol}" fill="none" stroke="${cz}" stroke-width="2.5"/><ellipse cx="348" cy="267" rx="25" ry="12" fill="#F3E3C0" stroke="${RK.karaK}" stroke-width="1.2"/>`;
    s += T(287, 123, 'A kıyısı', { s: 13.5, w: 600, c: RK.kum }) + T(287, 331, 'B kıyısı', { s: 13.5, w: 600, c: RK.kum });
    s += T(77, 214, 'kıta-kıta orta hattı', { s: 12.5, c: '#5F6670', a: 'start' }) + T(395, 264, 'A\'nın adası', { s: 13, w: 500, c: RK.kum, a: 'start' });
    s += T(287, 376, alt, { s: 13 }) + '</g>';
  });
  return sahne(419, s);
};
