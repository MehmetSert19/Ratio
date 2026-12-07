// tema: html
const uh = require('../lib/uh.js');
module.exports = () => {
  const b = t => `<b style="font-weight:600">${t}</b>`;
  const th = 'position:absolute;top:13px;font:400 21px/27px Gloock;color:#241D19', td = 'position:absolute;top:79px;font:400 19.5px/27px Literata;color:#241D19';
  const ek = `<div style="position:relative;height:200px;margin-top:22px">`
    + `<div style="position:absolute;left:17px;right:17px;top:0;height:69px;background:#F0EBE1;border-bottom:2px solid #9A3B3B"></div>`
    + `<div style="${th};left:29px;top:21px">Halka</div><div style="${th};left:174px;top:21px">İçerik</div>`
    + `<div style="${th};left:768px">Sümer'deki<br>karşılığı</div><div style="${th};left:908px;top:21px">Modern karşılığı</div>`
    + `<div style="${td};left:29px"><b style="font-weight:600">Davranışsal</b><br>(KKD)</div>`
    + `<div style="${td};left:174px">İnsanın ${b('güç ve merhamet')} arasındaki içsel çatışması; iyileşmiş<br>kemikler ${b('yardımlaşmanın')}, kırılmış kemikler ${b('saldırganlığın')}<br>fosilleşmiş kanıtı; şefkat ${b('düzenin')}, şiddet ${b('düzensizliğin')}<br>başlangıcı</div>`
    + `<div style="${td};left:768px">${b('Kırık<br>kemikler')}</div>`
    + `<div style="${td};left:908px">Devletlerin<br>${b('içgüdüsel çıkar<br>ve korkuları')}</div>`
    + `<div style="position:absolute;left:17px;right:17px;top:196px;height:1.5px;background:#D9D3CB"></div></div>`;
  return uh.agac({ kok: 'İnsan (potansiyelden fiile)', kokPad: 41, gen: [331, 25], alt: 0, ek, kartlar: [
    ['Davranışsal ontogenez', 'kırık kemikler: şefkat–şiddet'],
    ['Siyasal ontogenez', 'meclis kararları: kolektif meşruiyet'],
    ['Normatif ontogenez', 'yazıtlar: davranışın kayda dönüşmesi'],
  ], kir: [24, 30] });
};
