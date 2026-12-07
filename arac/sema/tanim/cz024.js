// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.077, mod: 'y', metin: `
Tıbbi müdahalenin hukuka|uygunluğu
  Hekim olma
    Yoksa kast
  Endikasyon
    Yoksa kast
  Aydınlatılmış rıza
    Yoksa kast
  Tıbba uygun özen
    Yoksa taksir
` });
