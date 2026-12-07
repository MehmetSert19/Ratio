// tema: html
const { T, sahne, RK, gemi } = require('../lib/dn.js');
module.exports = () => {
  let s = '';
  for (const [x, w, c] of [[116, 139, RK.su], [255, 124, '#C5DAEF'], [379, 372, RK.gok], [751, 138, RK.su]]) s += `<rect x="${x}" y="103" width="${w}" height="230" fill="${c}"/>`;
  s += `<rect x="54" y="103" width="62" height="230" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/><rect x="889" y="103" width="156" height="230" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += T(186, 130, 'Karasuları', { s: 13.5, w: 600, c: '#1F2A44' }) + T(317, 130, 'Bitişik bölge', { s: 13.5, w: 600, c: '#1F2A44' }) + T(565, 130, 'Açık deniz / yabancı MEB', { s: 13.5, w: 600, c: '#1F2A44' });
  s += T(820, 130, 'Bayrak/3. devlet', { s: 13.5, w: 600, c: '#1F2A44' }) + T(820, 148, 'karasuları', { s: 13.5, w: 600, c: '#1F2A44' });
  s += T(85, 226, 'KIYI', { s: 13, w: 600, c: RK.kum }) + T(967, 226, 'BAŞKA', { s: 13, w: 600, c: RK.kum }) + T(967, 245, 'DEVLET', { s: 13, w: 600, c: RK.kum });
  s += `<line x1="160" y1="207" x2="738" y2="207" stroke="${RK.lac}" stroke-width="2"/><path d="M751 207L737 200V214Z" fill="${RK.lac}"/>` + gemi(148, 207);
  s += `<line x1="195" y1="256" x2="796" y2="242" stroke="#C0574A" stroke-width="2" stroke-dasharray="7 5"/><path d="M809 242L795 236V249Z" fill="#C0574A"/>` + gemi(180, 256, '#C9452F');
  s += `<line x1="751" y1="168" x2="751" y2="317" stroke="#C9452F" stroke-width="3"/>`;
  const no = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="8.5" fill="none" stroke="${c}" stroke-width="1.4"/>` + T(x, y + 4.5, n, { s: 12, w: 500, c });
  s += no(309, 187, '2', RK.lac) + T(322, 192, 'takip kesintisiz sürer (açık denizde de)', { s: 13.5, w: 600, c: RK.lac, a: 'start' });
  s += no(138, 283, '1', RK.kir) + T(151, 288, 'ihlal; durma', { s: 13, w: 600, c: RK.kir, a: 'start' }) + T(178, 305, 'işareti verilir', { s: 13, w: 600, c: RK.kir });
  s += no(551, 351, '3', RK.kir) + T(565, 356, 'gemi kendi veya 3. devletin karasularına girince takip biter', { s: 13.5, w: 600, c: RK.kir, a: 'start' });
  s += T(550, 393, 'İz kaybı (sis, karanlık, sürat farkı) takibi keser. 1958 m.23; 1982 m.111.', { s: 13 });
  return sahne(419, s);
};
