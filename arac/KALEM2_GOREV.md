# Görev: Oku kalemini Notability hassasiyetine getir

Önce `arac/DUZEN.md`. Kod: `index.html` içinde OKI (Oku kalemi, ~satır 4650+) ve KLM (boş sayfa kalemi) modülleri. Önceki sürümün raporu: fosforlu çizgiyi bitirince kelime aralığına yapıştırıp CSS Custom Highlight ile boyuyor; serbest çizgi en yakın karaktere em ile bağlı.

## Kullanıcının şikâyeti (verbatim, 12 Ara)
"Ratiodaki kalem özelliği pek iyi çalışmıyor. Kalemle boyarken önce seçilenler gözükmüyor. Bu nedenle nereyi boyayacağımı bilemiyorum. Daha kullanışlı gelişmiş yüksek hassasiyete sahip olmalı. Notabilitydeki gibi"
Cihazları: iPad + Apple Pencil (ana kullanım), Android telefon (Samsung S24 FE), bilgisayar.

## Hedef davranış (Notability gibi)
1. **Anında mürekkep:** kalem/fosforlu ekrana değdiği andan itibaren çizgi gerçek zamanlı ve tam kalemin altında görünür (gecikmesiz). Çizerken hiçbir şey "sonradan" belirmez. Fosforlu yarı saydam, metnin altında kalıyormuş gibi (multiply; koyu temada uygun karışım), üst üste geçişte koyulaşmamalı (tek çizgi içinde düzgün opaklık).
2. **Ne çizdiysen o kalır:** varsayılan olarak fosforlu, çizdiğin yerde aynen kalır (serbest el). Kelimeye yapıştırma isteğe bağlı bir seçenek olsun ("Metne hizala": açıkken bitince kelime sınırına oturur, kapalıyken serbest). Varsayılan: Notability gibi serbest + **düz çizgi tanıma**: çizgiyi bitirip kalemi ~0,4 sn tutunca düz çizgiye dönüşür (fosforlu için yatay satır boyunca). Bırakınca anında son hâli.
3. **Hassasiyet:** `getCoalescedEvents()` ile tüm ara noktalar, mümkünse `getPredictedEvents()` ile tahmin, `pointerrawupdate` desteklenirse kullan; requestAnimationFrame'de yalnız yeni parçayı çiz (tüm çizgiyi her karede baştan değil), canvas devicePixelRatio çözünürlüğünde; yumuşatma hafif (Notability kadar keskin), basınç kalem için kalınlığa yansısın (fosforlu sabit genişlik). Uç: fosforlu düz/keski uç, kalem yuvarlak.
4. **Avuç reddi ve kaydırma:** Pencil (pointerType "pen") varken parmak dokunuşu çizmez → parmakla kaydırma/yakınlaştırma çalışır. Kalemsiz cihazda (Android parmak) "Parmakla çiz" açıkken tek parmak çizer, iki parmak kaydırır. Fare: sol tık çizer.
5. **Araçlar:** kalem, fosforlu, silgi (çizgi silgisi; dokunduğu çizgiyi tümden siler) + istenirse alan silgisi, renk (fosforlu 5 renk, kalem siyah/koyu mavi/kırmızı/yeşil + tema renkleri), 3 kalınlık, geri al/yinele, kement (lasso) ile seçip taşıma/silme opsiyonel (yapabilirsen). Araç çubuğu kompakt; telefonda tek satır, kaydırılabilir.
6. **Kalıcılık ve yeniden akış:** veri kaybı olmasın; mevcut kayıtlar (önceki biçim) okunup yeni biçimde gösterilsin. Yazı boyu/genişlik ya da cihaz değişince çizgiler en yakın metne bağlı kalsın (bugünkü em/karakter bağlama mantığını koru ya da iyileştir). Aynı düzende açıldığında piksel piksel aynı yerde olmalı.
7. Performans: uzun bölümde (≥ 200 çizgi) kaydırma takılmasın; çizgiler bölüm başına tek canvas yerine görünen alana göre çizilebilir.

## Doğrulama
- Playwright'ta pointerType "pen" ile sentetik çizim (pointerdown → çok sayıda pointermove → up). Çizimin ORTASINDA ekran görüntüsü al: mürekkep görünüyor olmalı (asıl hata buydu). Bırakınca konum değişmemeli (serbest kipte). Düz çizgi tanımayı dene.
- Yazı boyunu değiştir → çizgiler aynı kelimelerde mi; yenile → kalıcı mı; eski biçimli kayıt yükleniyor mu.
- iPad ve telefon görünümü (Playwright cihaz emülasyonu: iPad Pro 11, Galaxy S9+/Pixel), açık+koyu tema ekran görüntüleri; bak ve düzelt.
- `node arac/oki_test.js` (varsa) güncelle/geç; `python3 arac/yayinla.py`; `node arac/smoke.js 390` ve `360` hata yok.
- Test betikleri `arac/` altında. index.html dışında yalnız arac/. Commit/yayın yapma. Sonunda 8 satırlık özet (ne değişti, nasıl test edildi, gerçek cihazda denemem gerekenler).
