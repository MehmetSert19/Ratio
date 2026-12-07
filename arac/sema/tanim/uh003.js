// tema: html
const uh = require('../lib/uh.js');
module.exports = () => {
  const td = 'position:absolute;font:400 19.5px/27px Literata;color:#241D19';
  const ek = `<div style="position:relative;height:122px;margin-top:20px">`
    + `<div style="position:absolute;left:17px;right:17px;top:0;height:44px;background:#F0EBE1;border-bottom:2px solid #9A3B3B"></div>`
    + `<div style="position:absolute;left:29px;top:9px;font:400 21px/26px Gloock;color:#241D19">Bileşen</div>`
    + `<div style="position:absolute;left:117px;top:9px;font:400 21px/26px Gloock;color:#241D19">Neyi açıklar?</div>`
    + `<div style="position:absolute;left:768px;top:9px;font:400 21px/26px Gloock;color:#241D19">Kaynaktaki nitelendirme</div>`
    + `<div style="${td};left:29px;top:52px;font-weight:600">KKD</div>`
    + `<div style="${td};left:118px;top:52px">Uluslararası hukukun <b style="font-weight:600">zorunluluğunu</b> — insan türünün <b style="font-weight:600">şefkat ve<br>şiddet</b> kutupları arasında gerilimli yapısı</div>`
    + `<div style="${td};left:768px;top:52px">"Temel bileşen"; hukukun<br><b style="font-weight:600">antropolojik nedeni</b></div>`
    + `<div style="position:absolute;left:17px;right:17px;top:120px;height:1.5px;background:#D9D3CB"></div></div>`;
  return uh.agac({ kok: 'Kuram Seti', kokPad: 41, gen: [331, 25], alt: 0, ek, kartlar: [
    ['Kırık Kemik Dikotomisi (KKD)', 'Antropolojik NEDEN\nşefkat ve şiddet kutupları'],
    ['Tahterevalli Modeli (TM)', 'Tarihsel-sistemik SÜREÇ\ngüç, bağımlılık, denge'],
    ['Muhtemel Uluslararası Hukuk Tezi (MUHT)', 'Olasılıksal normatif SONUÇ\ngüç, rıza, irade, bilinç'],
  ] });
};
