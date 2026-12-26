# “Ne oluyor, ne soruluyor?” ve “İki görüş”

Kaynağın **yalnız sana verilen kart dökümüdür** (`/tmp/ne/<ders>.txt`): olay, soru, adımlar, hap. Yeni kural, madde, karar, görüş ekleme. Web yok. Başka dosya okuma.

Çıktı: `/tmp/ne/<ders>-cikti.txt`, kart başına:

```
@p3_01
ne: (A) küçükken şarap satın alıyor, parasını vermiyor. Asıl soru: satış iki tarafı da bağlar mı, yoksa yalnız (A) alacak mı kazanır?
gorus: Hukuka uygun :: gerekçe | Hukuka aykırı :: gerekçe | Ağır basan :: hangisi ve neden
```

- `ne:` **olayı olan her kart** için zorunlu, olaysız kartta yazma. 2–3 kısa cümle, en çok 45 kelime. Olayı arkadaşına anlatır gibi sade söyle; tarafların harfleri kalsın. Son cümle sorunun özünü ya da düğüm noktasını söyler (“Tartışmanın özü: …”, “Düğüm: …”, “Soru şu: …”; kalıbı kartlar arasında çeşitlendir). **Cevabı verme.** Hukuk terimini ancak soru onu soruyorsa kullan. Olayın metnini kısaltıp kopyalama.
- `gorus:` **yalnız gerçekten tartışmalı** kartta: adımlarda iki görüş/iki yönlü savunma açıkça varsa ya da soru “tartışınız” diyor ve adımlar iki yönü de içeriyorsa. Kartların çoğunda olmaz; zorlama. Üç parça ` | ` ile ayrılır, her parça `Ad :: gerekçe`; ad ≤ 6 kelime (görüşün kendisi: “Kararlar uygundur”, “Sorumluluk doğmaz”), gerekçe ≤ 35 kelime. Üçüncü parça “Ağır basan ::” ile başlar; kart hangisini esas alıyorsa onu yazar. Kart taraf tutmuyorsa: “Ağır basan :: Kesin değil; gerekçesini yazan iki sonuç da kabul edilir.” yalnız kartta bunun dayanağı varsa.
- Uzun tire (—) yok. Sade, doğal Türkçe; “İncelemek, değerlendirmek gerekir” gibi boş cümle yok.

Denetim ve işleme (0 hata olana dek): `cd /home/claude/ratio && python3 arac/kamp/cikmis.py <ders> /tmp/ne/<ders>-cikti.txt --hap` . Çıktıda “olaylı ama ne'siz []” görünmeli. Commit yok, başka dosyaya dokunma.
