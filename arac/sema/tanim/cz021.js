// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.028, mod: 'y', metin: `
Meşru savunmanın şartları
  Saldırıya ilişkin @l
    Bir saldırının varlığı
    Saldırının fil hal olması
    Saldırının haksız olması
  Savunmaya ilişkin
    Savunmada zorunluluk
    Saldırı ile savunma arasında|oran
      Araçlar bakımından
      Yararlar bakımından
` });
