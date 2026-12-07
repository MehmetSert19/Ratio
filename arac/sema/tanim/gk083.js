// tema: html
const gk = require('../lib/gk.js');
module.exports = () => gk.dikey({
  palet: 'h',
  kartlar: [
    ['Yargıç kararı şartı', 'Yargıç kararı olmaksızın tutuklama ve hapis yasak'],
    ['Bir gün kuralı', 'Keyfî ve uzun tutuklama yasak\nTutuklu veya gözaltındaki kişi bir gün içinde yargıç önüne çıkarılır'],
    ['Kefalet', 'Tutuksuz yargılanma ve kefaletle salıverilme şartları\nAşırı kefalet istenmez'],
    ['Görevlinin cezası', 'Tutukluyu yargıç önüne çıkarmayı geciktiren görevli cezalandırılır'],
    ['Hızlı yargılama', 'Sanık tutukluysa yargılama kısa sürede bitirilir'],
  ],
});
