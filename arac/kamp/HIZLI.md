# Hızlı tekrar (2 Oca 2027)
Kullanıcı: "Bu butona tıkladığımda o konuda baştan sona bilmem gerekenleri gereksiz ayrıntıya girmeden hızlı okuyabileceğim; sorulan yerlere göre üzerinde durulmuş; özellikle ayrım ve sınıflandırmalarda şemalar ve görsellerle desteklenmiş; ana metinden daha kısa."
Kaynak yalnız dökümdür (`hizli.py <ders> --dok dN`); dışarıdan bilgi eklenmez, madde ve sayılar aynen korunur. Ana metnin kopyası değil: baştan sona akan, 2–4 dakikalık tek okuma.
Dosya: `arac/kamp/<ders>/hizli.txt`. Biçim:
```
# d3
@ b1 b2 :: Kısa başlık            bu parçanın karşıladığı bölümler; her bölüm durakta tam bir kez, sıra konunun akışı
p: Mantığı anlatan bir iki cümle (en çok 45 kelime)
- bilinmesi gereken (en çok 30 kelime, tercihen 8–18)
1. sıralı adım
! X ile Y'yi karıştırma: farkı tek cümlede
? Sınavda nasıl sorulur ve cevaba neyle başlanır (yalnız SORULDU/SINAVDA/HOCA satırı varsa; tek satır)
| Başlık | Başlık |                2–4 sütun, hücre en çok 12 kelime, 2–8 satır
| hücre | hücre |
~b3.0  ~t:b3.0  ~resim             durakta var olan şema/tablo (dökümde numarası yazar); ayrı satıra yazılır
~agac Ad | Kök                     yeni şema; satırları + ile
+ Dal | açıklama | alt1; alt2
~kars Ad | Sol | Sağ               + ölçüt | sol | sağ
~akis Ad                           + başlık | açıklama
~karar Ad                          + soru | evet | hayır   (ara sonuç: devam)
~zaman Ad                          + zaman | başlık | açıklama
~harita Ad | Merkez                + kol | açıklama
```
Ölçü: durak başına 110+20×bölüm ile 300+55×bölüm kelime (göndermeler sayılmaz). İlk parça konunun tamamını gösterir (`~resim` ya da bir ağaç). Her ayrım ve sınıflandırma (türler, şartlar, X–Y farkı, süreler) şema ya da tabloyla; hazır şema yeterliyse gönderme yap, aynı içeriği bir de satır satır yazma. Önem 3 ve SORULDU olan yere çok, önem 1'e tek satır. Yakın bölümleri birleştir: 8 bölüm 4–6 parça olur.
Dil: kısa, yalın, tam cümle. **kalın** = bilinmesi gereken anahtar (satırda en çok 2). Madde numarası parantezde. Uzun tire (—) yok. Terimler dökümdeki yazılışıyla kalsın ki lügat bağlansın.
