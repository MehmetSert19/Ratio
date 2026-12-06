#!/usr/bin/env python3
"""Anayasa paketlerinde 2017 öncesi kalıntıları günceller (kullanıcı onaylı, tek seferlik istisna).
Tekrar çalıştırılabilir (idempotent): eklenmiş kutu ya da yapılmış değişiklik varsa atlanır.
Kimlikler değişmez; yalnız metin düzelir, `guncel` kutuları eklenir.
Dayanak metinler: arac/anayasa_guncel/AY_maddeler.md
Kullanım: python3 arac/anayasa_guncel/uygula.py   (ardından python3 arac/yayinla.py)"""
import json, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))

def G(x):
    return {"t": "box", "k": "guncel", "l": "Güncel durum", "x": x}

# --- 1) Oku bölümlerine kutu: (konu, bölüm id, ardına eklenecek bloğun JSON'unda geçen benzersiz parça, metin)
KUTU = [
    ('f8', 's9', '(Değişik: 7/5/2004-5170/2 md) Birinci fıkrada',
     "Yukarıdaki alıntı m. 15'in 2017 öncesi metnidir. 2017 değişikliğiyle birinci fıkradaki **sıkıyönetim** ibaresi çıkarıldı: bugün temel hakların kullanılması yalnız **savaş, seferberlik veya olağanüstü hallerde** durdurulabilir. İkinci fıkradaki dokunulmaz çekirdek aynen yürürlüktedir (AY m. 15, 2017 değişikliği)."),
    ('f8', 's10', 'Her üç rejimin yürürlüğe konması için de',
     "2017 değişikliğiyle **m. 120, 121 ve 122 yürürlükten kaldırıldı**; sıkıyönetim Anayasa'dan çıktı, tek bir olağanüstü hal rejimi kaldı. Bugün olağanüstü hali **Cumhurbaşkanı** ilan eder (savaş, seferberlik, ayaklanma, şiddet hareketlerinin yaygınlaşması, şiddet olayları nedeniyle kamu düzeninin ciddi bozulması, tabii afet, tehlikeli salgın hastalık, ağır ekonomik bunalım vb.); süre en çok 6 aydır, karar aynı gün RG'de yayımlanıp TBMM onayına sunulur. OHAL'de KHK değil, **kanun hükmünde Cumhurbaşkanlığı kararnamesi** çıkarılır (AY m. 119, 2017 değişikliği)."),
    ('f8', 's11', 'Anayasa açısından** 119 ila 122. maddeler',
     "Bugün yalnız **m. 119** yürürlüktedir: OHAL en çok 6 ay için ilan edilir; TBMM, Cumhurbaşkanının talebiyle süreyi her defasında en çok 4 ay uzatabilir (savaş hallerinde bu süre aranmaz). OHAL'de çıkarılan Cumhurbaşkanlığı kararnameleri yalnız **olağanüstü halin gerekli kıldığı konularda** çıkarılabilir ve **3 ay içinde** TBMM'de görüşülüp karara bağlanmazsa kendiliğinden yürürlükten kalkar (AY m. 119, 2017 değişikliği)."),
    ('f8', 's13', 'Cumhurbaşkanı kararı + KHK çıkarma yetkisi + TBMM onayı.',
     "Bugün: OHAL'i **yalnız Cumhurbaşkanı** ilan eder; OHAL'de **kanun hükmünde CBK** çıkarılır (KHK değil); karar ve kararnameler aynı gün TBMM onayına sunulur; CBK 3 ay içinde görüşülmezse kendiliğinden kalkar. Md. 120, 121 ve 122 (sıkıyönetim) yürürlükten kaldırıldı (AY m. 119, 2017 değişikliği)."),
    ('f9', 's9', "Anayasa'nın 121. maddesinin üçüncü fıkrasına göre çıkarılabilecek",
     "Alıntıdaki **m. 121 ve 122, 2017'de yürürlükten kaldırıldı**. Bugün olağanüstü hallerde KHK değil, **kanun hükmünde Cumhurbaşkanlığı kararnamesi** çıkarılır; bu kararnameler de yalnız **olağanüstü halin gerekli kıldığı konularda** çıkarılabilir (AY m. 119, 2017 değişikliği)."),
    ('f9', 's12', 'OHAL KHK\'leri **md 121/3 + md 122/2** uyarınca',
     "Md. 121 ve 122 2017'de kaldırıldı; OHAL'de artık kanun hükmünde **CBK** çıkarılır ve o da **olağanüstü halin gerekli kıldığı konularla** sınırlıdır (AY m. 119, 2017 değişikliği)."),
    ('f3', 's9', '"Kurulu kararları"',
     "Bugün AY m. 148/1'e göre **olağanüstü hallerde ve savaş hallerinde çıkarılan Cumhurbaşkanlığı kararnamelerinin** şekil ve esas bakımından Anayasa'ya aykırılığı iddiasıyla AYM'de dava açılamaz; 2017 öncesindeki OHAL KHK'lerinin yerini bunlar aldı. Sıkıyönetim 2017'de Anayasa'dan çıkarıldı (AY m. 148 ve 119, 2017 değişikliği)."),
    ('f3', 's20', '"hariç), Spor Tahkim"',
     "OHAL KHK'lerinin yerini 2017'den beri **olağanüstü hallerde ve savaş hallerinde çıkarılan CBK'ler** aldı; bunlara karşı AYM'de şekil ve esas bakımından dava açılamaz (AY m. 148, 2017 değişikliği)."),
    ('f7', 's22', 'sıkıyönetim halinde öz güvencesinin durumudur',
     "2017 değişikliğiyle **sıkıyönetim (m. 122) Anayasa'dan çıkarıldı**; m. 15'te artık yalnız savaş, seferberlik ve olağanüstü hal sayılır. Sağlam'ın sıkıyönetim analizi tarihseldir; bugünkü olağanüstü rejim m. 15 ve m. 119'dur (AY m. 15 ve 119, 2017 değişikliği)."),
    ('a6', 's3', 'rasyonelleştirilmiş parlamenter rejim',
     "Yanıt anahtarı 1982'nin **2017 öncesi** metnini anlatır. 2017 değişikliğiyle **Cumhurbaşkanlığı hükümet sistemine** geçildi: yürütme yetkisi doğrudan halk tarafından **5 yıl** için seçilen Cumhurbaşkanına aittir; Bakanlar Kurulu, karşı imza ve **gensoru** kaldırıldı; m. 116'ya göre TBMM (üye tamsayısının 3/5'iyle) ya da Cumhurbaşkanı seçimlerin yenilenmesine karar verebilir ve iki seçim **birlikte** yapılır (AY m. 8, 98, 99, 101, 104, 116; 2017 değişikliği)."),
    ('a14', 's4', 'şimdi yalnız **CB**',
     "Bugünkü m. 119'daki sebepler: savaş, savaşı gerektirecek bir durumun baş göstermesi, seferberlik, ayaklanma, vatan veya Cumhuriyete karşı kuvvetli ve eylemli kalkışma, ülkenin ve milletin bölünmezliğini tehlikeye düşüren şiddet hareketlerinin yaygınlaşması, anayasal düzeni veya temel hakları ortadan kaldırmaya yönelik yaygın şiddet hareketleri, şiddet olayları nedeniyle kamu düzeninin ciddi bozulması, **tabii afet veya tehlikeli salgın hastalık** ya da ağır ekonomik bunalım. OHAL yurdun tamamında veya bir bölgesinde ilan edilebilir; eski m. 120–122 kaldırıldı (AY m. 119, 2017 değişikliği)."),
    ('a14', 's5', 'Savaş, seferberlik, sıkıyönetim veya olağanüstü hallerde temel hakların',
     "2017 değişikliğiyle m. 15'ten **sıkıyönetim** ibaresi çıkarıldı: bugün haklar yalnız **savaş, seferberlik veya olağanüstü hallerde** durdurulabilir; çekirdek alan aynıdır (AY m. 15, 2017 değişikliği)."),
    ('a13', 's5', '**424 sayılı karar** (1996)',
     "2017'den beri OHAL'de KHK değil **kanun hükmünde CBK** çıkarılır ve artık yaptırım Anayasa'dadır: OHAL CBK'si **3 ay içinde** TBMM'de görüşülüp karara bağlanmazsa **kendiliğinden yürürlükten kalkar** (savaş ve mücbir sebeple Meclisin toplanamaması hariç) (AY m. 119, 2017 değişikliği)."),
    ('f4', 's3', 'cümlesi eklenerek, Şûranın bütün kararları',
     "2017 değişikliğiyle m. 125/2 yeniden yazıldı: **Cumhurbaşkanının tek başına yapacağı işlemlerin yargı denetimi dışında olduğu** kuralı kaldırıldı. Fıkrada bugün yalnız şu kalır: \"Yüksek Askerî Şûranın terfi işlemleri ile kadrosuzluk nedeniyle emekliye ayırma hariç her türlü ilişik kesme kararlarına karşı yargı yolu açıktır.\" (AY m. 125, 2017 değişikliği)."),
    ('f4', 's8', 'işlemleri idari sayılmaz; ama yürütme başı',
     "2017'den beri m. 125/2'de **CB'nin tek başına işlemleri istisnası yoktur**; yargı denetimi dışında yalnız **YAŞ'ın terfi işlemleri ve kadrosuzluk nedeniyle emekliye ayırma** kararları kalır (AY m. 125, 2017 değişikliği)."),
]

# --- 2) Metin değişiklikleri: (konu, yol, eski parça, yeni parça). Yol: anahtar/indeks ya da ('id', değer).
METIN = [
    ('f8', ['oku', ('id', 's12'), 'blocks', 0, 'rows', 0, 2],
     'Savaş, seferberlik, sıkıyönetim ya da olağanüstü hâl',
     "Savaş, seferberlik ya da olağanüstü hâl (sıkıyönetim 2017'de çıkarıldı)"),
    ('f8', ['oku', ('id', 's13'), 'blocks', 37, 'x'],
     '● Savaş/seferberlik/sıkıyönetim/olağanüstü hal',
     "● Savaş/seferberlik/olağanüstü hal (sıkıyönetim 2017'de çıkarıldı)"),
    ('f3', ['oku', ('id', 's9'), 'blocks', 0, 'rows', 3, 1],
     "Örneğin YSK kararları, OHAL KHK'leri",
     "Örneğin YSK kararları, OHAL KHK'leri (2017'den beri: OHAL ve savaş hallerinde çıkarılan CBK'ler, AY m. 148)"),
    ('f9', ['alistirma', ('id', 'x7'), 'items', ('id', 'x7_3'), 'x'],
     'AY md. 6 ile birlikte usul saptırmasıyla ilgilidir.',
     "AY md. 6 ile birlikte usul saptırmasıyla ilgilidir. (Güncel: 2017 değişikliğiyle m. 121–122 kaldırıldı; OHAL'de KHK yerine kanun hükmünde Cumhurbaşkanlığı kararnamesi çıkarılır ve o da yalnız olağanüstü halin gerekli kıldığı konularda çıkarılabilir, AY m. 119.)"),
    ('f1', ['cikmis', ('id', 'q2'), 'ckart', 'cevap', 4, 'x'],
     "Cumhurbaşkanı, iktidar ve ana muhalefet partisi meclis grupları ve TBMM üye tamsayısının en az 1/5'i.",
     "Cumhurbaşkanı, TBMM'de en fazla üyeye sahip iki siyasi parti grubu ve TBMM üye tamsayısının en az 1/5'i. (Güncel: 2017 değişikliğiyle \"iktidar ve ana muhalefet partisi grupları\" yerine \"en fazla üyeye sahip iki siyasi parti grubu\" esas alındı, AY m. 150.)"),
    ('a6', ['cikmis', ('id', 'q3'), 'ckart', 'cevap', 2, 'x'],
     '**ii. Siyasal rejim:** Çift başlı yürütme, cumhurbaşkanının sorumsuzluğu ve tarafsızlığı, karşı imza, hükümetin siyasal sorumluluğu (güvenoyu, gensoru) gibi parlamenter mekanizmalar vardır.',
     "**ii. Siyasal rejim:** 1982'nin 2017 öncesi metninde çift başlı yürütme, cumhurbaşkanının sorumsuzluğu ve tarafsızlığı, karşı imza, hükümetin siyasal sorumluluğu (güvenoyu, gensoru) gibi parlamenter mekanizmalar vardı. (Güncel: 2017 değişikliğiyle Cumhurbaşkanlığı hükümet sistemine geçildi; yürütme yetkisi halkça 5 yıl için seçilen Cumhurbaşkanına aittir, Bakanlar Kurulu ve gensoru kaldırıldı, AY m. 8, 99, 101, 104.)"),
    ('a6', ['cikmis', ('id', 'q3'), 'ckart', 'cevap', 3, 'x'],
     "**Rasyonalize parlamentarizm:** md. 116'da seçimlerin yenilenmesi ve bazı otomatik fesih halleri vardır; erkler ayrılığından çok işbirliği söz konusudur ve kriz giderici mekanizmalar nedeniyle rasyonalleştirilmiş parlamenter rejim denir.",
     "**Rasyonalize parlamentarizm (2017 öncesi):** md. 116'da seçimlerin yenilenmesi ve bazı otomatik fesih halleri vardı; erkler ayrılığından çok işbirliği söz konusuydu ve kriz giderici mekanizmalar nedeniyle rasyonalleştirilmiş parlamenter rejim denirdi. (Güncel: 2017 değişikliğiyle m. 116'ya göre TBMM üye tamsayısının 3/5'iyle ya da Cumhurbaşkanı seçimlerin yenilenmesine karar verir; TBMM ve Cumhurbaşkanlığı seçimleri birlikte yapılır.)"),
    ('a6', ['cikmis', ('id', 'q3'), 'ckart', 'hatirla'],
     'Üniter devlet, rasyonalize parlamenter rejim, pazar ekonomisi',
     "Üniter devlet, rasyonalize parlamenter rejim (2017'den beri Cumhurbaşkanlığı hükümet sistemi), pazar ekonomisi"),
    ('a14', ['isinma', ('id', 'z5'), 'x'],
     "Dayanak md. 121/3 ve 122/2'dir.",
     "Dayanak md. 121/3 ve 122/2 idi. (Güncel: 2017 değişikliğiyle m. 121–122 kaldırıldı; OHAL'de Cumhurbaşkanı AY m. 119 uyarınca kanun hükmünde CBK çıkarır.)"),
    ('a13', ['alistirma', ('id', 'x3'), 'items', ('id', 'x3_5'), 'why', 1],
     "Yanlış; OHAL KHK'leri 30 gün içinde gündeme alınır, ama yaptırım yoktur.",
     "Yanlış; OHAL KHK'leri 30 gün içinde gündeme alınır, ama yaptırım yoktur. (Güncel: 2017 değişikliğiyle OHAL'de CBK çıkarılır; 3 ay içinde görüşülmeyen OHAL CBK'si kendiliğinden yürürlükten kalkar, AY m. 119.)"),
    ('f4', ['oku', ('id', 's3'), 'oz', 1],
     'md 125/2 iki istisna getirir: Cumhurbaşkanının tek başına yaptığı işlemler ve YAŞ kararları.',
     "md 125/2'nin ilk metni iki istisna getiriyordu: Cumhurbaşkanının tek başına yaptığı işlemler ve YAŞ kararları. (Güncel: 2017'de CB istisnası kaldırıldı; yalnız YAŞ'ın terfi ve kadrosuzluk kararları dışarıda.)"),
    ('f4', ['alistirma', ('id', 'x1'), 'items', ('id', 'x1_1'), 'x'],
     'Cumhurbaşkanının tek başına yapacağı işlemler',
     "Cumhurbaşkanının tek başına yapacağı işlemler (m. 125/2'nin 2017 öncesi metni)"),
    ('f4', ['alistirma', ('id', 'x1'), 'items', ('id', 'x1_1'), 'why'],
     "md 125/2'deki ilk istisnadır.",
     "md 125/2'deki ilk istisnaydı. (Güncel: 2017 değişikliğiyle bu istisna kaldırıldı; m. 125/2'de yalnız YAŞ'ın terfi ve kadrosuzluk kararları kaldı.)"),
]

# --- 3) Çıkmış sorunun kitaptaki/resmî yanıtının sonuna kutu: (konu, soru id, metin)
YANIT = [
    ('a6', 'q3', "Bu çözüm 1982'nin 2017 öncesi metnine göredir. 2017 değişikliğiyle **Cumhurbaşkanlığı hükümet sistemine** geçildi: yürütme yetkisi doğrudan halk tarafından 5 yıl için seçilen Cumhurbaşkanına aittir; Bakanlar Kurulu, karşı imza ve gensoru kaldırıldı; m. 116'da seçimlerin yenilenmesine TBMM (3/5) ya da Cumhurbaşkanı karar verir ve iki seçim birlikte yapılır (AY m. 8, 98, 99, 101, 104, 116)."),
    ('f1', 'q2', "2017 değişikliğiyle iptal davası açabilenler: **Cumhurbaşkanı, TBMM'de en fazla üyeye sahip iki siyasi parti grubu** ve üye tamsayısının en az beşte biri; dava konusu kanunlar, **Cumhurbaşkanlığı kararnameleri** ve TBMM İçtüzüğüdür (AY m. 150, 2017 değişikliği)."),
]

def bul(o, adim):
    if isinstance(adim, tuple):
        for x in o:
            if isinstance(x, dict) and x.get(adim[0]) == adim[1]: return x
        raise KeyError(adim)
    return o[adim]

log = []
dosyalar = {}
def yukle(k):
    if k not in dosyalar: dosyalar[k] = json.load(open('paket/anayasa-%s.json' % k, encoding='utf-8'))
    return dosyalar[k]

for k, sid, parca, x in KUTU:
    d = yukle(k); s = bul(d['oku'], ('id', sid)); bl = s['blocks']
    es = [i for i, b in enumerate(bl) if parca in json.dumps(b, ensure_ascii=False)]
    assert len(es) == 1, (k, sid, parca, es)
    i = es[0]
    # aynı konumda zaten guncel kutu varsa atla
    if i + 1 < len(bl) and bl[i+1].get('k') == 'guncel':
        if bl[i+1]['x'] != x: bl[i+1]['x'] = x; log.append(('kutu-yenile', k, sid, i+1))
        continue
    bl.insert(i + 1, G(x)); log.append(('kutu', k, sid, i + 1))

for k, yol, eski, yeni in METIN:
    d = yukle(k); o = d
    for a in yol[:-1]: o = bul(o, a)
    son = yol[-1]; v = o[son]
    if yeni in v: continue
    assert v.count(eski) == 1, (k, yol, v[:200])
    o[son] = v.replace(eski, yeni); log.append(('metin', k, yol))

for k, qid, x in YANIT:
    d = yukle(k); q = bul(d['cikmis'], ('id', qid)); y = q['yanit']
    if y and y[-1].get('k') == 'guncel':
        if y[-1]['x'] != x: y[-1]['x'] = x
        continue
    y.append(G(x)); log.append(('yanit-kutu', k, qid))

for k, d in dosyalar.items():
    open('paket/anayasa-%s.json' % k, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, separators=(',', ':')))
for l in log: print(*l)
print('değişiklik:', len(log))
