// tema: html
// Not: orijinalin sağ alt köşesindeki tek başına "0" karakteri bir görüntü artığıdır; aktarılmadı.
const kutu = require('../lib/kutu.js');
module.exports = () => kutu({
  w: 698, h: 492,
  kutular: [
    [217, 17, 242, 50, 'Sebepsiz zenginleşme', 'k'],
    [18, 120, 254, 74, '1. İfa veya başka yol\n(türü belirler)', 'b'],
    [301, 120, 354, 50, 'Bütün türler için genel şartlar', 'b'],
    [47, 208, 142, 50, 'İfa sonucu', 'w'],
    [47, 272, 121, 50, 'İfa dışı', 'w'],
    [329, 184, 182, 50, '2. Zenginleşme', 'w'],
    [329, 248, 304, 50, '3. Geçerli sebebin yokluğu', 'w'],
    [329, 312, 273, 74, '4. Başkasına ait şey /\nbaşkasının fakirleşmesi', 'w'],
    [329, 400, 273, 50, "5. 'Sayesinde': illiyet", 'w'],
  ],
  cizgiler: [
    [[337, 67], [337, 95], { ok: false }],
    [[145, 95], [478, 95], { ok: false }],
    [[145, 95], [145, 119]],
    [[478, 95], [478, 119]],
    [[33, 194], [33, 297], [47, 297], { ok: false }],
    [[33, 233], [47, 233], { ok: false }],
    [[315, 170], [315, 425], [329, 425], { ok: false }],
    [[315, 209], [329, 209], { ok: false }],
    [[315, 273], [329, 273], { ok: false }],
    [[315, 349], [329, 349], { ok: false }],
  ],
});
