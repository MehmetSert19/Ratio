# Ratio uygulaması: kurulum

Bu klasör olduğu gibi GitHub Pages'e yüklenir. Uygulama bir kez açıldıktan sonra internetsiz çalışır. İlerleme, Firebase ile telefon, iPad ve bilgisayar arasında eşitlenir.

## 1. GitHub Pages (adres)
1. github.com › New repository › ad: `ratio` › Public › Create.
2. Bu klasörün içindekileri depoya yükle (ya da Claude'a depoya erişim ver, o yüklesin).
3. Settings › Pages › Source: *Deploy from a branch* › Branch: `main`, klasör `/ (root)` › Save.
4. Bir iki dakika sonra adres: `https://<kullanıcı-adın>.github.io/ratio/`

## 2. Firebase (eşitleme)
1. console.firebase.google.com › yeni proje › ad: `ratio` › (Analytics gerekmez) › Create project. Ücretsiz planda (Spark) kalır.
2. Authentication › Get started › Sign-in method › **Email/Password** › Enable › Save. (İstersen Google da açılır; o zaman Settings › Authorized domains'e `<kullanıcı-adın>.github.io` eklenir.)
3. Firestore Database › Create database › konum `eur3 (europe-west)` › **production mode** › Create.
4. Firestore › Rules sekmesi › `firestore.rules` dosyasının içeriğini yapıştır › Publish.
5. Proje ana sayfası › Web simgesi (`</>`) › ad: `ratio` › Register app. Gösterilen `firebaseConfig` nesnesini `firebase-config.js` içinde `window.RATIO_FIREBASE = { ... };` olarak yaz. (Bu değerler gizli değildir; erişimi kurallar ve giriş korur.)
6. Kendi hesabını oluşturduktan sonra: Authentication › Settings › User actions › yeni kayıt iznini kapat (başkası bu projede hesap açamasın).

## 3. Cihazlara kurma
- **iPhone / iPad:** Safari'de adresi aç › Paylaş › Ana Ekrana Ekle. Ana ekrandaki simgeden aç.
- **Android:** Chrome › menü › Uygulamayı yükle.
- **Bilgisayar:** Chrome/Edge › adres çubuğundaki yükle simgesi.
- Her cihazda Hesap ekranından (sağ üstteki kayıt noktası) **aynı hesapla** gir.

## Çevrimdışı
Uygulama açılınca Vize Kampı, şemaları ve bütün dersler arka planda kendiliğinden iner (yaklaşık 15 MB). Mobil veride yalnız kamp iner; hepsi için: Hesap › Hepsini şimdi indir. Güncellemede eski paketler silinmez: internet varsa yenisi alınır, yoksa eskisi açılır.

## Eşitlenenler
Kamp ve konu ilerlemesi, çıkmış kartları, sınav tarihleri ve kalem notları. İnternet yokken yapılanlar cihazda tutulur, bağlanınca birleşir. Denetim: `arac/esitleme_test.js` (iki cihaz, yerel Firebase benzeticisi).

## Güncellemeler
Claude yeni paketleri üretip depoya yükler. Uygulama açıkken yeni sürümü arka planda indirir. Hesap ekranında “Şimdi yenile” düğmesi çıkar.

## Claude içindeki sürümden ilerleme taşımak
Claude içindeki Ratio › Hesap › Dışa aktar › dosyayı kaydet. Uygulamada › Hesap › İçe aktar. Hiçbir şey silinmez, kayıtlar birleşir.
