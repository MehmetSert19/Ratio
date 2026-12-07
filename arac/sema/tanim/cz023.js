// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.024, mod: 'l', metin: `
Geçerli rızanın şartları TCK 26/2
  Rızaya ehliyet
    Hakkın sahibi olmak
    Rıza beyan etme yetkisi
  Rıza açıklaması
    Açık veya örtülü
    Sakat olmamalı
    Suçtan sonra açıklanmamalı
  Rızanın konusu
    Suç rıza konusunda işlenmeli
    Tasarruf hakkı bulunmalı
` });
