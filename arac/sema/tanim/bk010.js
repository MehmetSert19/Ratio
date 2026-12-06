// tema: html
const kutu = require('../lib/kutu.js');
module.exports = () => kutu({
  w: 984, h: 276, yazi: 1.16,
  kutular: [
    [18, 118, 153, 50, 'Zarar gören', 'k'],
    [381, 118, 100, 50, 'Malik', 'w'],
    [695, 18, 265, 75, 'Ayıplı yapan yüklenici\nm. 475', 'w'],
    [691, 118, 274, 75, 'Ayıplı satan eski malik\nm. 244', 'w'],
    [695, 217, 265, 50, 'Bakımı üstlenen kiracı', 'w'],
  ],
  cizgiler: [
    [[171, 143], [380, 143]],
    [[481, 143], [497, 143], { ok: false }],
    [[497, 55], [497, 240], { ok: false }],
    [[497, 55], [694, 55]],
    [[497, 155], [690, 155]],
    [[497, 240], [694, 240]],
  ],
  etiketler: [[276, 122, 'm. 69'], [597, 34, 'm. 69/f. 3 rücu'], [597, 133, 'm. 69/f. 3 rücu'], [597, 219, 'm. 69/f. 3 rücu']],
});
