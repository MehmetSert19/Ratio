// tema: html
const kutu = require('../lib/kutu.js');
module.exports = () => kutu({
  w: 674, h: 745,
  kutular: [
    [245, 20, 203, 48, 'Birden çok sebep', 'k'],
    [178, 122, 336, 50, 'Ortak: ancak birlikte doğurur', 'b'],
    [152, 225, 387, 50, 'Yarışan: her biri tek başına yeter', 'b'],
    [123, 327, 335, 50, 'Seçimlik: hangisi belli değil', 'b'],
    [151, 392, 417, 48, 'Bütünlük arz eden olay: hepsi sorumlu', 'w'],
    [151, 455, 417, 48, 'Bağımsız olaylar: kimse sorumlu değil', 'w'],
    [37, 557, 365, 50, 'Farazi: gerçek sebep önüne geçti', 'b'],
    [65, 622, 417, 48, 'Zarardan sonraki: hiç dikkate alınmaz', 'w'],
    [65, 685, 590, 50, 'Fiil anında var olan: sorumluluk var, indirim olabilir', 'w'],
  ],
  cizgiler: [
    [[345, 68], [345, 121]],
    [[18, 97], [18, 532], { ok: false }],
    [[18, 198], [345, 198], [345, 224]],
    [[18, 300], [290, 300], [290, 326]],
    [[18, 532], [220, 532], [220, 556]],
    [[135, 377], [135, 480], [151, 480], { ok: false }],
    [[135, 415], [151, 415], { ok: false }],
    [[48, 607], [48, 710], [65, 710], { ok: false }],
    [[48, 645], [65, 645], { ok: false }],
  ],
});
