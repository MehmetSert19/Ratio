// tema: html
const gk = require('../lib/gk.js');
module.exports = () => gk.akis({
  palet: 'h', gap: 44,
  kartlar: [
    ['Yasama onaylı yürütme yetkisi', 'İlan yürütmeden, onay yasamadan'],
    ['İstisnailik', 'Geçici ve olağan dışı'],
    ['Orantılılık', 'Tehlikeyle orantılı önlem'],
    ['Hukukilik', 'Keyfî değil, hukuki rejim'],
  ],
});
