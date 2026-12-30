# Ratio · Claude için çalışma kuralları

## Pratik çözümlerinin kaynağı: Google Drive
Haftalık pratiklerin çözümleri (pratik-olay-cozumu skill'iyle üretilen PDF'ler) tek yerde durur:

**Drive › Pratik Çözümleri** (`1OUazJGZQjX5gW53Kpq78gNRnr__rq_1u`)

| Ders | Ratio `ders` id | Drive alt klasörü | Klasör id |
|---|---|---|---|
| Borçlar Hukuku Genel Hükümler | `borclar` | Borçlar Genel | `1_8YwH1Ya__OGyKdQbTwIuEZ4Lokts81o` |
| Ceza Hukuku Genel Hükümler | `ceza` | Ceza Genel | `1cU5zL3K5QWID6iwk7GqgVP3x2ioieNlC` |

Ayrıntılı liste ve beklenen dosyalar: `paket/pratik-kaynak.json`.

Kurallar:
1. Bir dersin paketlerini üretirken ya da güncellerken pratik malzemesini **önce bu klasörden** al (Google Drive connector: `search_files` ile `parentId = '<klasör id>'`, sonra `read_file_content`). Sohbet geçmişinden ya da hafızadan çözüm yazma.
2. Klasörde olmayan bir pratiği uydurma; `katalog.json` içindeki `bekleyen` alanına "… çözümü Drive'da yok" diye yaz.
3. Aynı pratiğin birden çok sürümü varsa adında `_v2`, "ders çözümüne göre güncel" ya da en yeni tarih olanı esas al. Hocanın çözümüyle farklar ("Derste · ilk çözümden farkı" kutuları) pakete de taşınır.
4. Paketin `kaynak` alanında pratiği `HP` anahtarıyla, Drive'daki dosya adı ve tarihiyle göster.
5. Yeni bir ders için pratik gelirse `Pratik Çözümleri` altına o dersin alt klasörünü aç, bu tabloya ve `paket/pratik-kaynak.json`'a ekle.
6. Kök klasördeki "Pratik Gelen Kutusu" pratik ajanının ham girdileri içindir; çözüm değildir.
