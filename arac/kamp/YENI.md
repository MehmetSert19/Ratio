# Görev: her durağa yeni hap, "Kendini dene" ve kart

Kullanıcının isteği: "Hap ve Kendini dene kısımlarını mantıklı olacak şekilde çeşitlendir, yenilerini ekle. Kartlar en az 20 olsun. Saçma dipnotları fazlalık olsun diye ekleme; sınavda çıkması en muhtemel ve en çok çıkanlardan ekle, eskileri tut."

Adımlar (durak durak):
1. `python3 arac/kamp/yeni.py <ders> --dok dN`: konu metni + var olan soruların listesi. Bir kez oku.
2. Kaynaktan (görevde verilen çıkmış / okul pratiği / soru dosyaları; grep ile) o durağın EN ÇOK SORULAN yerlerini bul. Çıkmışta tekrar tekrar gelen kural, "SINAV" satırı ve önem 3 bölümler önce.
3. `/tmp/yeni/<ders>-dN.txt` yaz, `python3 arac/kamp/yeni.py <ders> /tmp/yeni/<ders>-dN.txt` çalıştır. Hata verirse hiçbir şey yazılmaz; düzelt, yeniden çalıştır.
4. Ders bitince `python3 arac/kamp/derle.py <ders> --kuru` 0 hata; `git add arac/kamp/<ders> && git commit -qm "kamp: <ders> yeni sorular" -- arac/kamp/<ders>`. Push yok. Başka dosyaya dokunma.

Durak başına: **hap +2** · **dene +4** (`hata` 1, `degis` 1, `test` 1, dördüncüsü `uc` ya da konuya en uygun tür) · **kart**: toplam en az 20 ve en az +4 (zaten 20'yi geçen durakta +3 yeter; toplam 28'i geçme).
Olaysız derste (Maliye, THT, Umumi, Genel Kamu, felsefe) `degis` için "Hangisi olsaydı nitelendirme değişirdi?" tarzı kısa örnek kur; zorlama duruyorsa onun yerine `test` ya da `uc` yaz.

## İçerik kuralları
- Yalnız konu metni ve verilen kaynaklar. Kendi bilginden kural, madde numarası, tarih, karar EKLEME. Olayı sen kurabilirsin; kuralı kaynaktan al. Kaynakta "Ek bilgi" diye düzeltilmiş güncel hüküm varsa onu kullan.
- `kaynak` dürüst olsun: gerçek çıkmıştan aldıysan yılını/sorusunu yaz (`cikmis`), okul pratiğindense numarasını (`okul`); sen kurduysan `Ders notu · <konu>` (`not`). Uydurma "çıkmış" yazma.
- Var olan soruyu başka sözle tekrarlama: farklı kural, farklı açı ya da daha zor uygulama. Dipnot, kitap adı, biyografi ayrıntısı, tek geçen istisna sorma; ancak çıkmışta sorulmuşsa sor.
- Ölçme: şart–sonuç, ayrım, istisna, yetkili makam, süre, "hangisi değildir". Tuzak gerçek öğrenci hatası olsun.
- `degis`te her değişikliğin sonucu kaynaktaki kuraldan kesin çıkmalı. `hata`da yanlış cümle kesin yanlış, ötekiler kesin doğru olmalı; yanlış cümle göze batmasın, yeri değişsin.
- `test`te tek doğru şık; doğru şık hep en uzun olmasın, yeri değişsin. Öncüllü testte şıklar "Yalnız I", "I ve II"… biçiminde, açıklama `=>` doğru şıkta yeter.
- Türkçe: kısa, düz, "sen". Uzun tire kullanma. Kişiler (A), (B). Kalın `**`, az.

## Biçim (boş satır serbest)
```
# d3
@hap okul [Okul Pratiği 4 · Olay II] b3 :: Kısa başlık
olay: Olay metni tek satır (isteğe bağlı)
s: Soru
k: Kural (madde ile)
u: Uygulama
z: Sonuç
d: Dikkat (isteğe bağlı)
s: Karşılaştırma sorusu; k/u/z yerine madde ya da tablo + en az bir madde
| Ölçüt | A | B |
| ... | ... | ... |
- Cevap maddesi
akil: Akılda kalacak tek cümle

@hata [Ders notu · Konu] b2 z2
olay: ...
s: Öğrencinin sorusu
- Doğru cümle.
! Yanlış cümle. => Doğrusu ve nedeni.
- Doğru cümle.

@degis [Ders notu · Konu] b2 z3
olay: Temel olay.
s: Temel olayda sonuç: ... Şu değişikliklerde sonuç ne olur?
+ Değişiklik => sonuç değişir, neden
= Değişiklik => sonuç aynı, neden
+ Değişiklik => ...

@test [Ders notu · Konu] b1 z2
s: Aşağıdakilerden hangileri doğrudur?
I. Öncül
II. Öncül
III. Öncül
- Yalnız I
* I ve II => neden (III neden yanlış)
- II ve III
- I, II ve III

@test [Ders notu · Konu] b1 z2
s: Öncülsüz, 4–5 şıklı soru
- şık => neden yanlış
* doğru => neden

@uc [Ders notu · Konu] b1 z3
olay: ...
s: ...
- 70–330 karakterlik tam cevap, [[hatalı kısım]] işaretli => hata nedir
* Tam puanlık cevap, benzer uzunlukta => neden tam puan
- Başka [[hata]] => hata nedir

@kart cikmis [Çıkmış · 2023 vize] b2
on: Ön yüz sorusu
- arka satır (en çok 4)
h: ipucu (isteğe bağlı)
```
Bitince en çok 6 satır özet: sayılar, en çok neyi çıkmışa dayandırdın, kaynakta gördüğün hata/çelişki, emin olamadıkların.
