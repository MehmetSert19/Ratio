// tema: html
const { T, sahne, RK } = require('../lib/dn.js');
module.exports = () => {
  let s = `<rect x="163" y="86" width="479" height="153" fill="#D5E4F3"/><rect x="642" y="86" width="403" height="153" fill="${RK.gok}"/>`;
  s += `<rect x="163" y="239" width="757" height="93" fill="#CDBB92" stroke="#A08A5A" stroke-width="1"/><rect x="920" y="239" width="125" height="93" fill="#E6DAB9" stroke="#A08A5A" stroke-width="1"/>`;
  s += `<line x1="163" y1="86" x2="1045" y2="86" stroke="#A9C8E8" stroke-width="3"/><rect x="54" y="69" width="109" height="263" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += `<line x1="642" y1="64" x2="642" y2="336" stroke="${RK.lac}" stroke-width="2" stroke-dasharray="7 4"/><line x1="920" y1="64" x2="920" y2="336" stroke="#C0574A" stroke-width="2" stroke-dasharray="7 4"/>`;
  s += T(642, 53, '200 mil', { s: 14.5, w: 600, c: RK.lac }) + T(920, 53, 'en çok 350 mil', { s: 14.5, w: 600, c: RK.kir }) + T(108, 192, 'KARA', { s: 15, w: 700, c: RK.kum });
  s += T(402, 143, 'MEB: su tabakası + yatak + toprak altı', { s: 14, w: 600, c: '#1F2A44' }) + T(402, 166, 'tüm canlı ve cansız kaynaklar; ilan şartı var', { s: 12.8, c: '#3D5A8A' });
  s += T(843, 154, 'Açık deniz (su tabakası)', { s: 14, w: 600, c: '#6B7280' });
  s += T(402, 282, 'Kıta sahanlığı: yatak + toprak altı', { s: 14, w: 600, c: '#3A3226' }) + T(402, 305, 'cansız + sabit türden canlılar; ab initio ve ipso facto', { s: 12.8, c: '#4F4535' });
  s += T(982, 293, 'Saha', { s: 14, w: 600, c: RK.kir });
  s += T(550, 367, '200 mil içinde kıta sahanlığı hakları MEB içinde yer alır (6. Kısım\'a göre); 200 mil ötesinde yalnız kıta sahanlığı.', { s: 12.8 });
  return sahne(388, s);
};
