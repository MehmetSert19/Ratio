// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.082, mod: 'y', metin: `
Kastedilenden ağır netice
  Öngörülebilir değil
    Kaza-tesadüf: yalnız|kastedilenden sorumlu
  Öngörülebilir
    Öngörmemiş: taksir, TCK 23 ile|NSAS
    Öngörüp kabullenmiş: olası|kast, doğrudan suç
` });
