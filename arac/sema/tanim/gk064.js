// tema: html
const gk = require('../lib/gk.js');
module.exports = () => gk.akis({
  sutun: 3,
  kartlar: [
    ['İlkel toplum', 'Kolektif mülkiyet\nSınıf yok, devlet yok'],
    ['Köleci toplum', 'Köle sahipleri – köleler\nDevlet ortaya çıkar'],
    ['Feodal toplum', 'Aristokrasi kendini devlet olarak örgütler\nParçalı iktidar'],
    ['Kapitalist toplum', 'Burjuva devleti\nTarafsız değil, egemen sınıfın aracı'],
    ['Sosyalist toplum', 'Proletarya diktatörlüğü\nKomünizme geçiş aracı'],
    ['Komünist toplum', 'Sınıfsız toplum\nDevlet sönümlenir'],
  ],
});
