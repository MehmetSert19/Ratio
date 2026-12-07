// tema: html
const gk = require('../lib/gk.js');
module.exports = () => gk.agac({
  kok: 'Toplumlar (kendi kendine yeterlilik / kâmillik ölçütü)',
  kartlar: [
    ['Tam (kâmil) toplumlar', 'Erdem ve mutluluk gerçekleşebilir', 'w', [
      ['Büyük toplum', 'Dünyadaki bütün milletler\ninsan kavramı etrafında (Stoa etkisi)'],
      ['Orta toplum', 'Dünyanın bir parçasında tek bir millet (ülke)'],
      ['Küçük toplum', 'Bir millet topraklarında tek bir şehir halkı'],
    ]],
    ['Eksik (kusurlu) toplumlar', 'Mükemmeliyet ve mutluluk mümkün değil\nKöy, mahalle, sokak, ev'],
  ],
});
