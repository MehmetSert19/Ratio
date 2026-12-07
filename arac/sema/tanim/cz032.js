// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.055, mod: 'l', metin: `
Yanılma
  Fiili yanılma
    Suç tipindeki unsurlarda
      Genel olarak TCK 30/1
      Nitelikli hallerde TCK 30/2
      Nedensellik bağında
    Ceza sorumluluğunu kaldıran|veya azaltan nedenlerde
      Hukuka uygunluk|nedenlerinde
      Kusurluluğu etkileyen|nedenlerde
  Hukuki yanılma
    Haksızlık yanılgısı TCK 30/4
  Şahısta yanılma
    Genel olarak
    Nitelikli hallerin etkisi
` });
