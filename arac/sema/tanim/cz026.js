// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.062, mod: 'l', metin: `
Akıl hastası şüpheli
  Fiil anında hasta
    Yargılanır; suç sabitse ceza|yok, tedbir
    Suç sabit değilse beraat, tedbir|yok
  Fiilden sonra hasta
    Yargılama engeli; durma,|tedavi
    Mahkumiyetten sonra; infaz|ertelenir, CGTİK 16
` });
