# Ratio — yeni çalışma düzeni (6 Ara 2026'dan itibaren)

Bulut çalışma alanı 6 Aralık'ta sıfırlandı; eski kaynak ağacı (conv/, kaynak/, zengin/, src/, testler) kayboldu.
Yayındaki site eksiksiz olduğu için **bu depo artık tek kaynaktır**:
- `index.html` — motorun tamamı (CSS + JS tek dosyada, okunur hâlde). Motor değişikliği doğrudan burada yapılır.
- `paket/<ders>-<konu>.json` — konu içerikleri (taban + zenginleştirme birleşik). İçerik düzeltmesi doğrudan burada.
- `paket/<ders>-<konu>.fig.json` — {şemaId: data URI}. Şemalar burada.
- `paket/katalog.json`, `paket/index.json` (özetler), `sw.js` (önbellek sürümü).

Her değişiklikten sonra:
1. `python3 arac/yayinla.py` → index.json özetleri, sw.js SURUM, index.html RATIO_SURUM güncellenir.
2. `node arac/smoke.js 390 && node arac/smoke.js 360` → "hata yok".
3. Kart/soru kimlikleri DEĞİŞMEZ (kullanıcının ilerlemesi id'ye bağlı). Yalnız metin düzelir; yeni öğe yeni id ile eklenir.
4. Yayın (commit + push) yalnız yönetici yapar. `firebase-config.js` ve `README.md`'ye dokunma.

Kural: içerik yalnız Mehmet'in belgelerinden. İstisna (kullanıcı onaylı, tek seferlik): Anayasa'da 2017 öncesi bilgiler güncel Anayasa metniyle düzeltilir.
Bu depo herkese açık (GitHub Pages): buraya gizli bilgi, e-posta, kişisel veri koyma.
Araçlar ve görev brifleri `arac/` altında; iş sırasında ürettiğin her kalıcı şeyi burada tut ki çalışma alanı sıfırlansa da kalsın.
