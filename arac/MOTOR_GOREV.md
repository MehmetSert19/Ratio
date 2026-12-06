# Görev: (1) Konu özetinde Notability gibi kalem/fosforlu, (2) Ceza "olay oyunu" pilotu

Önce `arac/DUZEN.md`. Motor `index.html` (tek dosya; grep ile hedefli çalış). Aynı anda başka bir ajan şemaları SVG'ye çeviriyor: o `paket/*.fig.json` ve index.html'de YALNIZ figView/fig-zoom kısmına dokunuyor — sen o kısma dokunma; index.html'de küçük, yerel Edit'ler yap (dosyayı baştan yazma).

## 1. Oku (konu anlatımı/özet) üzerine kalemle işaretleme
Kullanıcı (verbatim): "her konu özetinde ben kalemle bazı önemli noktaları notabilitydeki gibi üstünü renkli boya ile çizmek istiyorum. Notability mantığı olmalı".
- Var olan "13b. KALEMLE NOT" modülü (KLM; kalem/fosforlu/silgi, basınç, avuç reddi, parmak ayarı, IndexedDB `ratio-kalem`, yedek dışa/içe aktarma) yeniden kullanılmalı; ikinci bir kalem motoru yazma.
- Oku adımında bir "Kalem" düğmesi (araç çubuğu: fosforlu renkleri sarı/yeşil/pembe/mavi/turuncu, kalem renkleri, kalınlık, silgi, geri al/yinele, bitti). Kalem kipindeyken metin seçilmez, kalem/fosforlu metnin üstüne çizer; fosforlu yarı saydam ve metnin altında kalıyormuş gibi (multiply ya da metnin arkasındaki katman), metin okunaklı kalmalı — açık ve koyu temalarda.
- Kalıcılık ve yeniden akış: yazı boyu/genişlik ("Aa"), tema, ekran döndürme, telefon↔iPad değişince çizgiler yanlış yere kaymamalı. Önerilen tasarım: çizgileri her bloğa (paragraf, liste maddesi, tablo hücresi vb.) bağla. Fosforlu çizgisi metin üstündeyse onu kelime aralığına "yapıştır" (caretPositionFromPoint/caretRangeFromPoint ile başlangıç–bitiş karakter konumu) ve aralık olarak sakla → her düzende doğru kelimeleri boyar (Notability'deki sonuç, daha sağlam). Serbest kalem çizimleri (daire, ok, alt çizgi, kenar notu) blok kutusuna göre oranlı koordinatla saklanır; düzen imzası (genişlik+yazı ayarı) farklıysa oranlı ölçeklenir. Daha iyi bir yol bulursan gerekçesiyle uygula.
- Anahtar: `<ders>-<konu>/oku/<bölümId>`; mevcut boş sayfa notlarını bozmamalı; yedek dışa/içe aktarmaya dahil.
- iPad Safari (Pencil), Android Chrome (parmak/S Pen), masaüstü (fare) çalışmalı. Kalem kipinde kaydırma: iki parmakla ya da parmakla (kalem algılandıysa).
- Hesap › Görünüm'deki temalarda araç çubuğu okunaklı olmalı.

## 2. Ceza "Olay masası" oyun pilotu (deneme)
Kullanıcı: "cezada … oyunu deneme amaçlı yapıp ekstra ekleyelim". Fikir: olay gelir, suç teorisinin basamaklarından sırayla geçirirsin (ör. fiil/tipiklik → nedensellik ve objektif isnadiyet → hukuka aykırılık → kusur → özel görünüş biçimleri / içtima…, olayın gerektirdiği basamaklar); her basamakta seçenekler arasından karar verirsin; yanlışta hemen kısa açıklama ve çözümdeki doğru gerekçe görünür; sonunda puan, yanlış basamaklar ve "tam çözüm" (kaynaktaki çözüm metni). Can/puan/seri gibi sade oyun öğeleri, tekrar oynama (seçenek sırası karışık).
- İçerik YALNIZ Mehmet'in belgelerinden: `paket/ceza-*.json` içindeki pratik/haftalık olaylar ve çözümleri (`cikmis` içinde tur haftalik/pratik, `ckart` cevapları, `pratik`), not içindeki örnek olaylar. Doğru seçenek ve gerekçe çözümden birebir/özetlenmiş alıntı; yanlış seçenekler aynı dersin başka kavramlarından makul çeldiriciler (yeni hukuki bilgi uydurma). Her olayın kaynağı (konu id + soru id) veride dursun.
- Pilot: 8–12 olay (Pratik 5 objektif isnadiyet olayları dahil, farklı konulardan). Veri `paket/ceza-oyun.json` (index.json'a yayinla.py ile girer; sw bunu isteğe bağlı paket olarak önbelleğe almalı — sw.js'deki paket mantığına bak).
- Giriş: Ceza ders sayfasında "Olay masası · deneme" kartı. İlerleme localStorage'da ayrı anahtar (`ratio.oyun.ceza.v1`), mevcut FSRS/ilerleme verisine karışmaz; yedeğe dahil olabilir.
- Telefon (360–390 px) ve iPad'de rahat; tüm temalarda okunaklı.

## Bitiş
- `python3 arac/yayinla.py`; `node arac/smoke.js 390` ve `360` hata yok.
- Playwright ile kendin dene: Oku'da fosforlu çiz → yazı boyunu değiştir → doğru kelimeler boyalı mı; sayfayı yenile → kalıcı mı; koyu temada okunaklı mı (ekran görüntüsüne bak). Oyunda bir olayı baştan sona oyna (dokunma olaylarıyla).
- Kalıcı test betiklerini `arac/` altına koy. Commit/yayın yapma. Sonunda 10 satırlık özet (ne yaptın, nasıl denedin, bilinen sınırlar).
