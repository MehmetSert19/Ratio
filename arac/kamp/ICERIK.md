# Görev: Vize Kampı içeriği — bir ders

Önce `arac/kamp/KAMP.md` (veri sözleşmesi) — birebir uy. Ders sana görevde verilir. Çıktı: `arac/kamp/<ders>/genel.json` ve `d1.json…dN.json`.

Sıra:
1. `/home/claude/kaynak/sabah-<ders>.txt`'yi baştan sona oku (tek geçiş). Konuları duraklara böl (KAMP.md kuralı). Kapsam bununla belirlenir: her kural, şart, ayrım, süre, tarih, isim tekrar bölümlerinde yer almalı. Kısalt ama DÜŞÜRME.
2. Olay/soru kaynağı: önce `okul-<ders>*.txt`, sonra gerçek çıkmışlar (`paket/<ders>-*.json` → `cikmis[]`, tur "cikmis"; `ckart` hazır hap cevap), sonra `hap-<ders>*.txt` (yalnız vize konularına denk gelen olaylar; dizinden seç, tamamını okuma), sonra notlardaki sorular (tur "not"). Okul pratiklerinin HEPSİ bir yere girer.
3. `tekrar-<ders>*.txt`: yalnız sabah özetinin yetersiz kaldığı yerde grep'le bak (mantık, örnek, şema fikri).
4. Durak dosyalarını yaz (her durak ayrı Write/Python dosyası). Her duraktan sonra `python3 arac/kamp/derle.py <ders>` (henüz yoksa `python3 -c json.load` ile en azından JSON'u doğrula; derle.py çıkınca çalıştır).
5. Kendi kendini denetle: (a) sabah özetindeki her konu maddesi karşılandı mı (konu konu işaretle), (b) dene'deki doğru cevap kaynakla aynı mı, yanlışlar gerçekten yanlış mı ve tek hatası açık mı, (c) hap sonuçları kaynakla aynı mı, (d) madde numaraları kaynakla aynı mı.

Kanun: ilgili maddeleri bölüme `kanun` olarak yedir. TBK tam metni `/home/claude/kaynak/kanun-tbk.txt`; Anayasa maddeleri `/home/claude/ratio/arac/anayasa_guncel/AY_maddeler.md`. TMK/TCK için kaynak notlarındaki madde anlatımı esas; "madde özü" yaz (şart + sonuç), tırnak içinde sözde aynen alıntı yapma.

Üslup: kısa cümle, etken, "sen". Isınma merak uyandırsın: günlük hayattan, tanıdık, biraz şaşırtıcı. Klişe ve boş övgü yok. Türkçe karakter ve terim yazımı kaynaktaki gibi.

Verim: aynı dosyayı ikinci kez baştan okuma; grep/sed kullan. Her 2 durakta bir `git add arac/kamp/<ders> && git commit -qm "kamp: <ders> ara kayıt"` (push yok; başka dosya ekleme). index.html, paket/, kamp.js'e dokunma.
Sonunda 8 satırlık özet: durak listesi (konu numaralarıyla), öğe sayıları, kullanılan okul pratikleri, kaynakta bulduğun hata/çelişki, emin olamadıkların, eksik kaynak.
