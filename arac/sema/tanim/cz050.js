// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.056, mod: 'y', metin: `
Dava zamanaşımı engelleri
  Durma
    Kaldığı yerden devam
    Sınır yok
  Kesilme @l
    Yeniden başlar
    En fazla yarısı uzar
    Son kesme tarihi esas
` });
