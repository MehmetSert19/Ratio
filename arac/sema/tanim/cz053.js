// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.085, mod: 'y', metin: `
Adli sicil kaydı
  Silinip arşiv kaydına alınma
    Arşiv kaydının da silinmesi
  Ölümde arşive alınmadan tam|silinme
  Suç olmaktan çıkma veya|beraatte hem sicil hem arşiv|silinir
` });
