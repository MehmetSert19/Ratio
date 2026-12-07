// tema: html
const gk = require('../lib/gk.js');
module.exports = () => gk.agac({
  palet: 'h',
  kok: 'Bireyin devlet karşısındaki statüsü',
  kartlar: [
    ['Negatif statü', 'Koruyucu haklar\nKişisel haklar\nDevlet karışmaz'],
    ['Aktif statü', 'Katılma hakları\nSiyasal haklar'],
    ['Pozitif statü', 'İsteme hakları\nSosyal haklar\nDevlet müdahale eder'],
  ],
});
