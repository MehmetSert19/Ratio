// tema: html
const cubuk = require('../lib/cubuk.js');
const G = 1, H = 7, A = 30, Y = 365; // gün cinsinden
const gri = '#788DA4', kir = '#B6543C', har = '#AE7E11', yes = '#3B7A39', tur = '#206F8B', mor = '#4E5AAC';
module.exports = () => cubuk({
  baslik: 'Önemli süreler (logaritmik ölçek)', log: true, min: 5.5, max: 21200,
  satirlar: [
    { ad: 'Teyit mektubuna itiraz (TTK m. 21/3)', deger: 8, etiket: '8 gün', renk: gri },
    { ad: 'Ticari tedarikte ihtarsız temerrüt (TTK m. 1530)', deger: 30, etiket: '30 gün (en çok 60)', renk: gri },
    { ad: 'Ödüncün geri verilmesi (m. 397)', deger: 42, etiket: '6 hafta', renk: gri },
    { ad: 'Usulden ret sonrası ek süre (m. 158)', deger: 60, etiket: '60 gün', renk: gri },
    { ad: 'İrade sakatlığında iptal (m. 39) — HDS', deger: Y, etiket: '1 yıl', renk: kir },
    { ad: 'Aşırı yararlanma (m. 28) — HDS', deger: Y, etiket: '1 yıl / her halde 5 yıl', renk: kir },
    { ad: 'Bedensel zararda hükmü değiştirme (m. 75)', deger: 2 * Y, etiket: '2 yıl', renk: har },
    { ad: 'Haksız fiil tazminatı (m. 72)', deger: 2 * Y, etiket: '2 yıl / her halde 10 yıl', renk: har },
    { ad: 'Satımda ayıp zamanaşımı (m. 231)', deger: 2 * Y, etiket: '2 yıl', renk: har },
    { ad: 'Beş yıllık zamanaşımı (m. 147)', deger: 5 * Y, etiket: '5 yıl', renk: yes },
    { ad: 'Genel zamanaşımı (m. 146)', deger: 10 * Y, etiket: '10 yıl', renk: tur },
    { ad: 'Önalım, geri alım, alım hakları (m. 238) — HDS', deger: 10 * Y, etiket: '10 yıl', renk: tur },
    { ad: 'Yapı ayıbında ağır kusur (m. 244/3)', deger: 20 * Y, etiket: '20 yıl', renk: mor },
    { ad: 'Aciz vesikasındaki alacak (İİK m. 143)', deger: 20 * Y, etiket: '20 yıl', renk: mor },
  ],
  eksen: [{ deger: 8, ad: '8 gün' }, { deger: 30, ad: '1 ay' }, { deger: 90, ad: '3 ay' }, { deger: Y, ad: '1 yıl' }, { deger: 2 * Y, ad: '2 yıl' }, { deger: 5 * Y, ad: '5 yıl' }, { deger: 10 * Y, ad: '10 yıl' }, { deger: 20 * Y, ad: '20 yıl' }],
});
