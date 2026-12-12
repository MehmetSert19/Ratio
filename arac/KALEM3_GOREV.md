# Görev: Oku kalemi — 3. tur düzeltmeler

Önce `arac/DUZEN.md` ve `arac/KALEM2_GOREV.md` (önceki tur). Kod: index.html OKI modülü. Test: arac/kalem2_test.js, arac/oki_test.js.

## Kullanıcının geri bildirimi (verbatim, 12 Ara, gerçek iPad'de denedi)
"Metne hizalada da aynı şekilde yazarken görülsün istiyorum. Eskiler gözükmüyor onun harici güzele benziyor. Daha akıcı olmuş tabii daha da geliştirilebilir"

## 1. ÖNCELİK: "Eskiler gözükmüyor" — veri kaybı gibi görünüyor, kök nedeni bul
- Yeni sürümden önce çizilmiş işaretlemeler (KALEM1 biçimi: fosforlu → kelime aralığı {başlangıç,bitiş} + CSS Custom Highlight; serbest çizgi → karakter + em) gerçek iPad Safari'de görünmüyor. Kayıtlar IndexedDB `ratio-kalem`'de, anahtar `<ders>-<konu>/oku/<bölümId>` — SİLME, ÜZERİNE YAZMA. Kullanıcı bir bölümü açıp yeni çizim yaptığında eski kayıt yeni biçimle ezilip kayboluyor olabilir: bunu önle (yüklemede eski kayıt okunamazsa kaydetmeyi o bölüm için kilitle / eski veriyi `_eski` alanında koru).
- Olası nedenler: biçim/sürüm alanı farkı; eski aralık kaydında yeni "düzen imzası" olmadığı için atlanması; Highlight API yerine canvas'a çizimde aralığın boş dönmesi; anahtar değişimi; Safari'de caretRangeFromPoint/rect farkı; parçalı (1024 px) canvas'larda konum hesabı. Git geçmişinden eski kodu oku (`git show a7aec17^:index.html` önceki sürüm; KALEM1 commit'i de geçmişte) ve tam o kodla gerçek bir kayıt üret (eski index.html'i Playwright'ta aç, çiz → IndexedDB'den kaydı al) → yeni sürümde aynı kaydı yükle → görünüyor mu. Önceki turdaki "eski biçim" testi muhtemelen elle yazılmış sahte kayıttı; gerçek eski kayıtla dene.
- WebKit/Safari farkı: Playwright WebKit kurulu değil (kurma). Safari'ye özgü yolları (Highlight API yokken/varken, `caretRangeFromPoint`) Chromium'da her iki dalı zorlayarak test et.
- Kullanıcının daha önce kaydettiği tüm verilerin yeni sürümde göründüğünden emin ol; ayrıca Hesap'taki yedek dışa aktarmada eski kayıtlar duruyor mu kontrol et.

## 2. Metne hizala kipinde canlı mürekkep
- Hizala açıkken de çizerken mürekkep anında, kalemin altında görünsün (serbest kiple aynı canlı katman). Ayrıca çizerken altındaki kelime aralığı canlı önizlensin (ör. hedef kelimeler hafif boyanır / mürekkep yanında belirir), bırakınca mürekkep o aralığa yumuşakça otursun (kısa geçiş, sıçrama yok).

## 3. Akıcılık — daha da iyileştir
- Gecikmeyi ölç (pointer olayı → boyama) ve düşür: canlı katmanda yalnız son parça; `desynchronized: true` canvas bağlamı (destekleniyorsa); predicted noktalar kısa ömürlü; yumuşatma eğrisi (Catmull-Rom/quadratic) titreme olmadan; hızlı çizgide köşe kaybı yok.
- Çizim bittiğinde kalıcı katmana aktarma sırasında titreme/yanıp sönme olmasın (çift tamponlama).
- Uzun bölümde kaydırma sırasında parça canvas'ları geç yüklenirse boş görünmesin (ön yükleme payı).

## Bitiş
- kalem2_test.js ve oki_test.js güncelle ve geçsin; yeni test: gerçek eski-kod kaydı yeni sürümde görünür; hizala kipinde çizimin ortasında mürekkep görünür.
- `python3 arac/yayinla.py`; `node arac/smoke.js 390` ve `360` hata yok.
- Commit/yayın yapma. Sonunda 8 satırlık özet: eskilerin görünmeme nedeni (kesin mi tahmin mi), kullanıcı verisi güvende mi, ne değişti.
