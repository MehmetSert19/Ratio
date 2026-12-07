// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.01, mod: 'l', metin: `
Manevi unsur skalası
  Doğrudan kast|en üst
  Olası kast
  Bilinçli taksir
  Bilinçsiz taksir|en alt
` });
