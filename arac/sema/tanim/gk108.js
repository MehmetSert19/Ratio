// tema: html
const gk = require('../lib/gk.js');
module.exports = () => gk.akis({
  palet: 'h', gap: 44,
  kartlar: [
    ['Bağımsız Uzmanlar Komitesi', 'En çok 15 üye\nRaporları inceler\nSaptama ve açıklama yapar'],
    ['Hükümetler Sosyal Komitesi', 'Vardığı sonuçları rapora bağlar\nUzman raporu eklenir'],
    ['Danışma Meclisi', 'Raporlar iletilir\nGörüş bildirir'],
    ['Bakanlar Komitesi', 'Tüm belgeleri inceler\nGerekirse üçte iki çoğunlukla devletlere öneri'],
  ],
});
