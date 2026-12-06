# Görev: Anayasa'daki 2017 öncesi bilgileri güncelle (yeniden)

Önce `arac/DUZEN.md`'yi oku. Kullanıcının kararı (verbatim): "Eski bilgileri yeni bilgilerle bu seferlik güncelle ve doğrusunu yaz".
Bu iş bir kez yapıldı ama çalışma alanı sıfırlanınca yayınlanmadan kayboldu. Önceki ajanın bulguları (yeniden doğrula):
- Notların çoğu zaten 2017 sonrasına göre yazılmış (600 üye, CBK, HSK, AYM 15 üye, m.116). Tarihsel/karşılaştırmalı anlatım olduğu gibi kalır; çıkmış SORU metinleri değişmez.
- Düzeltilen yerler: f8 OHAL/sıkıyönetim (4 kutu), f9 OHAL KHK m.121–122 (2 kutu + alıştırma x7_3 metni), f3 OHAL KHK yargı denetimi (2 kutu + şema satırı), f7 sıkıyönetim (1 kutu), f8 şema satırı; a6 çıkmış kartı q3 cevabı (parlamenter rejim + m.116 → Cumhurbaşkanlığı hükümet sistemi), f1 çıkmış kartı q2 cevabı ("iktidar ve ana muhalefet" → "en fazla üyeye sahip iki siyasi parti grubu", m.150) — bu ikisinin cevabının sonuna da kısa güncel notu.
- Dokunulmayan: a1'deki İçtüzük md.116 "Başbakanlığa" (İçtüzük istisna dışında; yönetici kullanıcıya soracak), AYM Kanunu 45/3, tarihsel OHAL KHK kararları.
- Dayanak: TBMM resmî Anayasa PDF'i https://www5.tbmm.gov.tr/anayasa/anayasa_2018.pdf (ya da cdn.tbmm.gov.tr/TbmmWeb/Anayasa/anayasa_2018.pdf). Kullandığın maddelerin aynen metnini `arac/anayasa_guncel/AY_maddeler.md`'ye kaydet (kaynak URL + tarih). Hafızadan madde metni yazma.

Ayrıca tarama: `paket/anayasa-*.json` içinde Türkiye için bugün geçerliymiş gibi anlatılan eski kurallar (550 milletvekili, 4 yıl, CB'nin TBMM'ce seçimi, Bakanlar Kurulu/Başbakan/güvenoyu/gensoru'nun Türkiye'de yürürlükte gibi anlatılması, KHK, HSYK, askeri yargı, bütçeyi Bakanlar Kurulu'nun sunması, OHAL'i Bakanlar Kurulu'nun ilanı vb.).

Uygulama:
- Oku bölümlerinde ilgili bloğun ardına `{"t":"box","k":"guncel","l":"Güncel durum","x":"… (AY m. X, 2017 değişikliği)"}`. Motorda (index.html) box türlerinin işlendiği yere bak; `guncel` için etiket ve bütün temalarda (data-tema/data-ton) okunaklı, sade ama belirgin stil ekle. Gerekirse hızlı tekrar vb. listelerde bu kutunun nasıl davrandığına bak.
- Kart/ısınma/alıştırma/çıkmış kartı cevaplarında yanlış ifade doğrusuyla değişir, sonuna "(Güncel: 2017 değişikliğiyle …)".
- Kimlikler aynı kalır. Değişiklik listesini `arac/GUNCEL_RAPOR.md`'ye yaz (konu, id/yer, eski → yeni, dayanak).
- Bitiş: `python3 arac/yayinla.py`, `node arac/smoke.js 390`, `node arac/smoke.js 360` hata yok; değişen bir konuyu Playwright ile açıp guncel kutusunun açık ve koyu temada göründüğünü ekran görüntüsüyle kendin kontrol et.
- Yayınlama/commit yapma. Sonunda 8 satırlık özet.
