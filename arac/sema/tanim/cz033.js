// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.06, mod: 'l', metin: `
Hedefte sapma
  Tek neticeli
    Konular aynı nitelikte
      Yazar: tek kasten suç
      Hâkim görüş ve TCK 44|gerekçesi: teşebbüs ve taksir,|fikri içtima
    Konular farklı nitelikte
      Teşebbüs ve olası kast veya|taksir, ayrı ceza
  Çok neticeli
    Her netice ayrı suç, gerçek|içtima
` });
