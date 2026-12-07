// tema: html
const uh = require('../lib/uh.js');
module.exports = () => {
  const ek = `<div style="position:relative;height:88px;margin-top:20px">`
    + `<div style="position:absolute;left:17px;right:17px;top:0;height:43px;background:#F0EBE1;border-bottom:2px solid #9A3B3B"></div>`
    + `<div style="position:absolute;left:29px;top:8px;font:400 21px/26px Gloock;color:#241D19">Eksen</div>`
    + `<div style="position:absolute;left:108px;top:8px;font:400 21px/26px Gloock;color:#241D19">Kaynaktaki tanım</div>`
    + `<div style="position:absolute;left:29px;top:51px;font:600 19.5px/27px Literata;color:#241D19">Güç</div>`
    + `<div style="position:absolute;left:108px;top:51px;font:400 19.5px/27px Literata;color:#241D19;white-space:nowrap">Hem <b style="font-weight:600">saldırgan</b> hem <b style="font-weight:600">karşı önlem alması beklenen</b> devletlerin <b style="font-weight:600">askeri, ekonomik ve siyasal kapasitesi;</b></div></div>`;
  return uh.agac({ kok: 'Somut olayda etkinlik olasılığı', gen: [247, 18.7], kokY: 22, alt: 0, ek, kartlar: [
    ['GÜÇ', 'askeri, ekonomik, siyasal kapasite; yaptırım araçları'], ['RIZA', 'normlara bağlılığın doğru ve meşru olduğuna içsel kabul'],
    ['İRADE', 'kabulün bedellere rağmen karar ve eyleme dönüşmesi'], ['BİLİNÇ', 'kamuoyu, akademi, yargı, bürokraside farkındalık'],
  ], kir: [19, 26] });
};
