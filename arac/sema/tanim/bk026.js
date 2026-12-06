// tema: html
const kutu = require('../lib/kutu.js');
module.exports = () => kutu({
  w: 1054, h: 495,
  kutular: [
    [450, 18, 154, 48, 'Zenginleşme', 'k'],
    [426, 148, 202, 50, 'İyi niyet dönemi', 'w'],
    [380, 279, 294, 50, 'Kötü niyetin başladığı an', 'y', 'font-size:17.5px'],
    [20, 410, 384, 75, 'Gerçekleşmeyen sebep:\nbeklentinin boşa çıktığını öğrenme', 'w'],
    [436, 410, 375, 75, 'Ortadan kalkan sebep:\ndönme bildirimi / dönmeyi öngörme', 'w'],
    [843, 410, 192, 75, 'Her durumda:\niade talebi anı', 'w'],
  ],
  cizgiler: [
    [[527, 66], [527, 147]],
    [[527, 198], [527, 278]],
    [[527, 329], [527, 346], { ok: false }],
    [[212, 346], [939, 346], { ok: false }],
    [[212, 346], [212, 409]],
    [[624, 346], [624, 409]],
    [[939, 346], [939, 409]],
  ],
});
