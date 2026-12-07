// tema: html
const { T, panel, sahne, RK } = require('../lib/dn.js');
module.exports = () => {
  let s = '';
  s += panel(39, 37, 495, 387, 'Liman tesisleri ve demir yerleri', RK.lac);
  s += `<rect x="54" y="84" width="465" height="230" fill="${RK.gok}"/>`;
  s += `<path d="M54 222H118C130 190 160 166 210 164L357 161C360 130 362 101 380 99H500C512 101 515 160 519 222" fill="none" stroke="${RK.lac}" stroke-width="2"/>`;
  s += `<rect x="387" y="114" width="109" height="63" rx="3" fill="none" stroke="${RK.yes}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  s += `<line x1="54" y1="299" x2="131" y2="299" stroke="#C08A1E" stroke-width="2.5"/><line x1="348" y1="299" x2="519" y2="299" stroke="#C08A1E" stroke-width="2.5"/>`;
  s += `<rect x="131" y="257" width="16" height="57" fill="#8A8580"/><rect x="131" y="257" width="109" height="11" fill="#8A8580"/><rect x="333" y="237" width="15" height="77" fill="#8A8580"/>`;
  s += `<path d="M131 257H240L348 237" fill="none" stroke="#C08A1E" stroke-width="2.5"/>`;
  s += `<rect x="54" y="314" width="465" height="63" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += T(441, 140, 'demir yeri', { s: 13, w: 600, c: RK.yes }) + T(441, 160, 'karasularına dahil', { s: 12, c: RK.yes });
  s += T(193, 207, 'karasuları', { s: 13, w: 600, c: '#2F4F86' }) + T(186, 245, 'en dış liman tesisi', { s: 12.5, w: 600, c: '#3A3F48' }) + T(433, 290, 'esas hat', { s: 13, w: 600, c: RK.alt });
  s += T(286, 350, 'KIYI', { s: 14, w: 700, c: RK.kum }) + T(286, 401, 'm.11: en dış tesis kıyının parçası; kıyı ötesi tesis/suni ada değil. m.12: demir yeri', { s: 12.2 });
  s += panel(565, 37, 495, 387, 'Ada ve cezir yüksekliği', RK.lac);
  s += `<rect x="580" y="84" width="465" height="169" fill="${RK.gok}"/><rect x="580" y="253" width="465" height="78" fill="${RK.su}"/>`;
  s += `<path d="M580 253H627C640 230 670 227 688 227S740 235 750 253H1045" fill="none" stroke="${RK.lac}" stroke-width="2"/>`;
  s += `<rect x="580" y="331" width="465" height="46" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += `<circle cx="967" cy="153" r="49" fill="${RK.su}"/><ellipse cx="967" cy="153" rx="20" ry="12" fill="#F3DFB5" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  for (const [x, y] of [[828, 168], [689, 287]]) s += `<ellipse cx="${x}" cy="${y}" rx="22" ry="7" fill="#E5D9BD" stroke="#8A8070" stroke-width="1" stroke-dasharray="3 2"/>`;
  s += T(828, 144, 'dışarıdaki: etkisiz', { s: 12.5, w: 600, c: RK.kir }) + T(828, 196, 'kendi karasuları yok', { s: 12.5, c: '#3A3F48' });
  s += T(689, 194, 'içerideki cezir yüksekliği', { s: 12.5, w: 600, c: RK.alt }) + T(689, 210, 'sınırı genişletir', { s: 12, c: '#B89552' });
  s += T(967, 222, 'ada: kendi karasuları', { s: 12.5, w: 600, c: '#1F2A44' }) + T(967, 237, '(m.121)', { s: 12, c: '#3A3F48' });
  s += T(657, 276, 'karasuları', { s: 12.5, w: 600, c: '#2F4F86' }) + T(812, 361, 'KIYI', { s: 14, w: 700, c: RK.kum });
  s += T(812, 401, 'Ada daima su üstünde; cezir yüksekliği yalnız cezirde görünür (1958 m.11; 1982 m.13)', { s: 12.2 });
  return sahne(451, s);
};
