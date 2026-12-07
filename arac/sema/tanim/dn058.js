// tema: html
const { T, sahne, RK, gemi, okK } = require('../lib/dn.js');
module.exports = () => {
  let s = `<rect x="147" y="86" width="278" height="215" fill="${RK.su}"/><rect x="425" y="86" width="279" height="215" fill="#CFE0F2"/><rect x="704" y="86" width="341" height="215" fill="${RK.gok}"/>`;
  s += `<rect x="54" y="86" width="93" height="215" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.5"/>`;
  s += T(565, 73, 'Esas hattan en çok 24 mil (1982 m.33); 1958 m.24: 12 mil', { s: 13 });
  s += T(100, 201, 'ÜLKE', { s: 14, w: 700, c: RK.kum }) + T(286, 113, 'Karasuları (12 mil)', { s: 14.5, w: 600, c: '#1F2A44' });
  s += T(565, 113, 'Bitişik bölge (24 mile kadar)', { s: 14.5, w: 600, c: '#1F2A44' }) + T(875, 113, 'Açık deniz / MEB', { s: 14.5, w: 500, c: '#6B7280' });
  s += okK(952, 170, 457) + `<g transform="translate(1780 0) scale(-1 1)">${gemi(890, 170)}</g>`;
  s += T(565, 159, 'a) ÖNLEME', { s: 14, w: 600, c: RK.lac }) + T(565, 196, 'gelen gemi: ülkede/karasularında ihlal olmasın', { s: 13, c: '#4A6390' });
  s += `<circle cx="255" cy="232" r="9" fill="none" stroke="#C0574A" stroke-width="2"/>` + T(274, 226, 'ihlal', { s: 13, w: 600, c: RK.kir, a: 'start' });
  s += okK(209, 255, 686, '#C0574A') + gemi(240, 255, '#C9452F');
  s += T(565, 244, 'b) CEZALANDIRMA', { s: 14, w: 600, c: RK.kir }) + T(565, 282, 'ülkede/karasularında işlenmiş ihlal', { s: 13, c: RK.kir });
  s += T(550, 332, 'Yalnız gümrük, maliye, göç (muhacerat) ve sağlık düzenlemeleri için kontrol yetkisi', { s: 13.5, w: 600, c: RK.lac });
  s += T(550, 356, 'Bitişik bölge bu mevzuatın yer itibariyle uygulama alanını karasularının dışına taşımaz.', { s: 13 });
  return sahne(388, s);
};
