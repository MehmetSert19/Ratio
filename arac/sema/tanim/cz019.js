// tema: html
// hedefW: 870
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.089, mod: 'y', metin: `
Netice öngörülebilir mi?
  Hayır: kaza ve tesadüf
  Evet: taksir mümkün
    Fail somut olayda öngörmüş:|bilinçli taksir
    Fail öngörmemiş: bilinçsiz|taksir
` });
