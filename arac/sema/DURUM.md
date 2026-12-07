# Şema SVG dönüşümü — durum

Araçlar: `arac/sema/` (bkz. `arac/SEMA_KISA.md`). Orijinaller: `arac/sema/orijinal/<id>.webp`. Önizleme/karşılaştırma çıktıları `arac/sema/cikti/` (geçici, commitlenmesi gerekmez).

Borçlar (bs, b, bk, bp = 133 şema): tamamı SVG, fig.json'lara yazıldı. Genel Kamu (gk, 128 şema): tamamı SVG (lib/gk.js). Anayasa (ao, 162 şema; fig.json'larda ag öneki yok): tamamı SVG (lib/ao.js: adim/agac/kars/zaman/cubuk; ao022 piramit elle). Kalan önekler (ao, ag, ik, dn, cz, mp, uh, us, rn, rc, th ≈ 750) henüz raster.

| id | durum | boyut | not |
|---|---|---|---|
| b1001 | tamam | 54.7 KB |  |
| b1002 | tamam | 20.8 KB |  |
| b1003 | tamam | 25.8 KB |  |
| b1004 | tamam | 25.0 KB |  |
| b1005 | tamam | 31.4 KB |  |
| b1006 | tamam | 32.8 KB | Graphviz/mermaid yerleşimi orijinalden biraz farklı (dallar aynı, kutu yerleri değişik). |
| b1007 | tamam | 32.4 KB |  |
| b1008 | tamam | 18.6 KB |  |
| b1009 | tamam | 27.4 KB |  |
| b1010 | tamam | 24.3 KB |  |
| b1011 | tamam | 24.8 KB |  |
| b1012 | tamam | 28.7 KB |  |
| b1013 | tamam | 32.4 KB |  |
| b1014 | tamam | 24.6 KB |  |
| b1015 | tamam | 21.3 KB |  |
| b1016 | tamam | 18.3 KB |  |
| b1017 | tamam | 19.4 KB |  |
| b1018 | tamam | 25.4 KB |  |
| b1019 | tamam | 23.4 KB |  |
| b1020 | tamam | 21.7 KB |  |
| b1021 | tamam | 32.5 KB |  |
| b1022 | tamam | 26.7 KB |  |
| b1023 | tamam | 16.3 KB |  |
| b1024 | tamam | 8.2 KB |  |
| b1025 | tamam | 19.0 KB |  |
| b1026 | tamam | 32.9 KB |  |
| b1027 | tamam | 30.8 KB |  |
| b1028 | tamam | 22.7 KB |  |
| b1029 | tamam | 25.2 KB |  |
| b1030 | şüpheli | 65.8 KB | 65,8 KB (hedef 60 KB üstü; 30 düğümlü yol haritası). Birkaç kenar etiketi orijinalden farklı satırda kırılıyor. |
| b1031 | tamam | 42.3 KB | Logaritmik eksendeki küçük ara çentikler çizilmedi; çubuk/etiket/renkler aynı. |
| bk004 | tamam | 29.3 KB |  |
| bk010 | tamam | 17.6 KB |  |
| bk026 | tamam | 23.6 KB |  |
| bk028 | tamam | 25.9 KB | Orijinalin sağ alt köşesindeki tek '0' karakteri görüntü artığı sayıldı, aktarılmadı. |
| bk033 | tamam | 22.8 KB |  |
| bp001 | tamam | 28.2 KB | Orijinalin üst çizgisi ve alttaki 'SORULAR VE KİTABIN ÇÖZÜMÜ' başlığı sayfa kırpıntısı sayıldı, aktarılmadı. |
| bp002 | tamam | 21.8 KB |  |
| bp003 | tamam | 21.1 KB |  |
| bp004 | tamam | 21.3 KB |  |
| bp005 | tamam | 16.7 KB |  |
| bp006 | tamam | 19.0 KB |  |
| bp007 | tamam | 20.9 KB |  |
| bp008 | tamam | 22.3 KB |  |
| bp009 | tamam | 24.5 KB |  |
| bp010 | tamam | 18.5 KB |  |
| bp011 | tamam | 20.3 KB |  |
| bp012 | tamam | 13.6 KB |  |
| bp013 | tamam | 13.2 KB |  |
| bp014 | tamam | 19.7 KB |  |
| bp015 | tamam | 21.8 KB |  |
| bp016 | tamam | 21.2 KB |  |
| bp017 | tamam | 14.3 KB |  |
| bp018 | tamam | 22.1 KB |  |
| bp019 | tamam | 17.7 KB |  |
| bp020 | tamam | 21.5 KB |  |
| bp021 | tamam | 23.8 KB |  |
| bp022 | tamam | 22.5 KB |  |
| bp023 | tamam | 18.1 KB |  |
| bp024 | tamam | 19.7 KB |  |
| bp025 | tamam | 9.7 KB |  |
| bp026 | tamam | 32.8 KB |  |
| bp027 | tamam | 17.7 KB |  |
| bp028 | tamam | 14.4 KB |  |
| bp029 | tamam | 24.0 KB |  |
| bp030 | tamam | 15.1 KB |  |
| bp031 | tamam | 21.3 KB |  |
| bp032 | tamam | 24.4 KB |  |
| bp033 | tamam | 13.0 KB |  |
| bs002 | tamam | 34.8 KB |  |
| bs003 | tamam | 25.5 KB |  |
| bs004 | tamam | 23.7 KB |  |
| bs005 | tamam | 39.0 KB |  |
| bs006 | tamam | 33.3 KB |  |
| bs007 | tamam | 40.3 KB |  |
| bs008 | tamam | 39.7 KB |  |
| bs009 | tamam | 27.4 KB |  |
| bs010 | tamam | 44.8 KB |  |
| bs011 | tamam | 38.6 KB |  |
| bs012 | tamam | 34.4 KB |  |
| bs013 | tamam | 47.9 KB | Üstteki madde satırı ('Bu bölümde ele alınan şartlar…') orijinaldeki kırpıntı gibi aktarıldı. |
| bs014 | tamam | 38.7 KB |  |
| bs015 | tamam | 40.3 KB |  |
| bs016 | tamam | 37.0 KB |  |
| bs017 | tamam | 38.8 KB |  |
| bs018 | tamam | 44.7 KB |  |
| bs019 | tamam | 44.3 KB |  |
| bs020 | tamam | 42.9 KB |  |
| bs021 | tamam | 32.8 KB |  |
| bs022 | tamam | 46.7 KB |  |
| bs023 | tamam | 38.5 KB |  |
| bs024 | tamam | 46.9 KB |  |
| bs025 | tamam | 35.8 KB |  |
| bs026 | tamam | 41.7 KB |  |
| bs027 | tamam | 39.9 KB |  |
| bs028 | tamam | 47.7 KB |  |
| bs029 | tamam | 33.1 KB |  |
| bs030 | tamam | 27.2 KB |  |
| bs031 | tamam | 44.6 KB |  |
| bs032 | tamam | 43.6 KB |  |
| bs033 | tamam | 40.8 KB |  |
| bs034 | tamam | 48.7 KB |  |
| bs035 | tamam | 40.9 KB |  |
| bs036 | tamam | 47.2 KB |  |
| bs037 | tamam | 44.4 KB |  |
| bs038 | tamam | 30.0 KB |  |
| bs039 | tamam | 41.1 KB |  |
| bs040 | tamam | 43.7 KB |  |
| bs041 | tamam | 31.4 KB |  |
| bs042 | tamam | 37.7 KB |  |
| bs043 | tamam | 39.3 KB | Uzun kenar etiketleri orijinaldekinden farklı konumda (orijinalde üst üste biniyordu). |
| bs044 | tamam | 36.0 KB |  |
| bs045 | tamam | 30.6 KB |  |
| bs046 | tamam | 35.1 KB |  |
| bs047 | tamam | 37.9 KB |  |
| bs048 | tamam | 45.1 KB |  |
| bs049 | tamam | 37.0 KB |  |
| bs050 | tamam | 39.6 KB |  |
| bs051 | tamam | 42.7 KB |  |
| bs052 | tamam | 45.5 KB |  |
| bs053 | tamam | 33.4 KB |  |
| bs054 | tamam | 20.3 KB |  |
| bs055 | tamam | 35.3 KB |  |
| bs056 | tamam | 34.5 KB |  |
| bs057 | tamam | 45.2 KB |  |
| bs058 | tamam | 39.5 KB |  |
| bs059 | tamam | 45.0 KB |  |
| bs060 | tamam | 39.8 KB |  |
| bs061 | tamam | 31.8 KB |  |
| bs062 | tamam | 30.9 KB |  |
| bs063 | tamam | 55.0 KB | Üstteki madde satırı orijinaldeki kırpıntı gibi aktarıldı; kenar etiketi 'TAŞINMAZ REHNİ' orijinalde kırpık ('…TAŞINMAZREHNİ'), notla tutarlı biçimde tamamlandı. |
| bs064 | tamam | 33.1 KB |  |
| bs065 | tamam | 40.6 KB |  |
| cz001 | tamam | 24.4 KB |  |
| cz002 | tamam | 25.6 KB |  |
| cz003 | tamam | 20.0 KB |  |
| cz004 | tamam | 25.0 KB |  |
| cz005 | tamam | 30.0 KB | Alttaki tablo kırpıntısı (Aşama/Açıklama) aktarılmadı. |
| cz006 | tamam | 25.7 KB | Alttaki tablo kırpıntısı (Konu/Başlık) aktarılmadı. |
| cz007 | tamam | 21.9 KB |  |
| cz008 | tamam | 27.2 KB | Tek çocuklu iniş, liste düzeni nedeniyle küçük kırılımla bağlanır. |
| cz009 | tamam | 23.4 KB |  |
| cz010 | tamam | 21.6 KB | Alttaki tablo kırpıntısı (Konu/Başlık) aktarılmadı. |
| cz011 | tamam | 28.8 KB |  |
| cz012 | tamam | 11.5 KB |  |
| cz013 | tamam | 9.3 KB |  |
| cz014 | tamam | 24.0 KB |  |
| cz015 | tamam | 22.9 KB |  |
| cz016 | tamam | 21.0 KB |  |
| cz017 | tamam | 12.4 KB |  |
| cz018 | tamam | 19.2 KB |  |
| cz019 | tamam | 17.8 KB | Alttaki tablo başlığı kırpıntısı aktarılmadı. |
| cz020 | tamam | 21.3 KB |  |
| cz021 | tamam | 20.9 KB |  |
| cz022 | tamam | 21.0 KB |  |
| cz023 | tamam | 22.4 KB |  |
| cz024 | tamam | 19.0 KB |  |
| cz025 | tamam | 19.9 KB |  |
| cz026 | tamam | 21.8 KB |  |
| cz027 | tamam | 20.2 KB |  |
| cz028 | tamam | 18.3 KB |  |
| cz029 | tamam | 23.8 KB |  |
| cz030 | tamam | 20.2 KB |  |
| cz031 | tamam | 19.7 KB |  |
| cz032 | tamam | 25.5 KB |  |
| cz033 | tamam | 22.5 KB |  |
| cz034 | tamam | 20.5 KB |  |
| cz035 | tamam | 16.8 KB |  |
| gk001 | tamam | 31.0 KB |  |
| gk002 | tamam | 26.0 KB |  |
| gk003 | tamam | 24.0 KB |  |
| gk004 | tamam | 37.8 KB |  |
| gk005 | tamam | 21.1 KB |  |
| gk006 | tamam | 28.5 KB |  |
| gk007 | tamam | 17.9 KB |  |
| gk008 | tamam | 35.1 KB |  |
| gk009 | tamam | 20.6 KB |  |
| gk010 | tamam | 45.1 KB | Orijinalde ilk tarih kırpılmış (“ruluş – M.Ö. 509”); tam hâli “Kuruluş – M.Ö. 509” yazıldı, tuval 1110 px. |
| gk011 | tamam | 15.4 KB |  |
| gk012 | tamam | 24.4 KB |  |
| gk013 | tamam | 44.6 KB |  |
| gk014 | tamam | 19.6 KB |  |
| gk015 | tamam | 25.8 KB |  |
| gk016 | tamam | 19.9 KB |  |
| gk017 | tamam | 37.8 KB |  |
| gk018 | tamam | 14.9 KB |  |
| gk019 | tamam | 33.0 KB |  |
| gk020 | tamam | 30.8 KB |  |
| gk021 | tamam | 23.2 KB |  |
| gk022 | tamam | 25.2 KB |  |
| gk023 | tamam | 25.6 KB |  |
| gk024 | tamam | 23.3 KB |  |
| cz036 | tamam | 22.1 KB |  |
| cz037 | tamam | 16.5 KB |  |
| cz038 | tamam | 27.5 KB |  |
| cz039 | tamam | 23.6 KB | Alttaki tablo kırpıntısı (Hal/Örnek/…) aktarılmadı. |
| cz040 | tamam | 11.5 KB |  |
| cz041 | tamam | 26.0 KB |  |
| cz042 | tamam | 23.5 KB | Alttaki tablo kırpıntısı (Şart/İçerik/…) aktarılmadı. |
| ik001 | tamam | 25.9 KB |  |
| ik002 | tamam | 16.7 KB |  |
| ik003 | tamam | 8.9 KB |  |
| ik004 | tamam | 11.6 KB |  |
| ik005 | tamam | 15.1 KB |  |
| ik006 | tamam | 17.4 KB |  |
| ik007 | tamam | 14.2 KB |  |
| ik008 | tamam | 19.2 KB |  |
| ik009 | tamam | 12.7 KB |  |
| ik010 | tamam | 17.4 KB |  |
| ik011 | tamam | 18.1 KB |  |
| ik012 | tamam | 16.0 KB |  |
| ik013 | tamam | 11.8 KB |  |
| cz043 | tamam | 21.1 KB |  |
| cz044 | tamam | 20.7 KB |  |
| cz045 | tamam | 25.6 KB |  |
| cz046 | tamam | 19.3 KB |  |
| cz047 | tamam | 20.9 KB |  |
| cz048 | tamam | 23.3 KB |  |
| cz049 | tamam | 23.8 KB | Alttaki tablo kırpıntısı (Tür/Etkisi/Örnekler) aktarılmadı. |
| cz050 | tamam | 16.9 KB |  |
| cz051 | tamam | 23.4 KB |  |
| cz052 | tamam | 21.1 KB |  |
| cz053 | tamam | 16.5 KB |  |
| gk025 | tamam | 28.4 KB |  |
| gk026 | tamam | 29.8 KB |  |
| gk027 | tamam | 33.9 KB |  |
| gk028 | tamam | 20.8 KB | Alttaki “• Bütün bunların altında …” madde satırı sayfa kırpıntısı sayıldı, aktarılmadı. |
| gk029 | tamam | 33.7 KB |  |
| gk030 | tamam | 37.7 KB |  |
| gk031 | tamam | 21.2 KB |  |
| gk032 | tamam | 31.9 KB |  |
| gk033 | tamam | 28.4 KB |  |
| gk034 | tamam | 35.9 KB |  |
| ik014 | tamam | 18.2 KB |  |
| ik015 | tamam | 15.4 KB |  |
| ik016 | tamam | 10.4 KB |  |
| ik017 | tamam | 17.2 KB | Genel sekreter kutusu ELK yerleşiminde orijinalden farklı konumda; bağlantılar aynı. |
| ik018 | tamam | 18.1 KB |  |
| ik019 | tamam | 26.5 KB |  |
| ik020 | tamam | 14.0 KB |  |
| ik021 | tamam | 12.6 KB |  |
| ik022 | tamam | 12.9 KB |  |
| ik023 | tamam | 13.0 KB |  |
| ik024 | tamam | 10.6 KB |  |
| ik025 | tamam | 14.7 KB |  |
| gk035 | tamam | 17.2 KB |  |
| gk036 | tamam | 22.4 KB |  |
| gk037 | tamam | 33.3 KB |  |
| gk038 | tamam | 21.5 KB |  |
| gk039 | tamam | 28.8 KB |  |
| gk040 | tamam | 32.2 KB |  |
| gk041 | tamam | 23.3 KB |  |
| gk042 | tamam | 31.8 KB |  |
| gk043 | tamam | 28.0 KB |  |
| gk044 | tamam | 13.7 KB |  |
| gk045 | tamam | 19.2 KB |  |
| gk046 | tamam | 33.8 KB |  |
| gk047 | tamam | 23.3 KB |  |
| gk048 | tamam | 22.1 KB |  |
| gk049 | tamam | 31.6 KB |  |
| gk050 | tamam | 28.0 KB |  |
| gk051 | tamam | 36.6 KB |  |
| gk052 | tamam | 20.1 KB |  |
| gk053 | tamam | 27.2 KB |  |
| th001 | tamam | 30.1 KB |  |
| th002 | tamam | 19.7 KB |  |
| th003 | tamam | 11.3 KB |  |
| th004 | tamam | 25.4 KB |  |
| th005 | tamam | 12.9 KB |  |
| th006 | tamam | 19.3 KB |  |
| th007 | tamam | 9.9 KB |  |
| th008 | tamam | 16.1 KB |  |
| th009 | tamam | 15.0 KB |  |
| gk054 | tamam | 30.1 KB |  |
| gk055 | tamam | 31.1 KB |  |
| gk056 | tamam | 34.2 KB |  |
| gk057 | tamam | 20.2 KB |  |
| gk058 | tamam | 32.8 KB |  |
| gk059 | tamam | 28.4 KB |  |
| gk060 | tamam | 25.1 KB |  |
| ik026 | tamam | 12.7 KB |  |
| ik027 | tamam | 14.6 KB |  |
| ik028 | tamam | 11.8 KB |  |
| ik029 | tamam | 20.2 KB |  |
| ik030 | tamam | 13.4 KB |  |
| ik031 | tamam | 16.2 KB |  |
| ik032 | tamam | 16.0 KB | Geri yönlü noktalı kenar etiketi iki satıra kırılıyor (orijinalde tek satır). |
| ik033 | tamam | 16.6 KB |  |
| ik034 | tamam | 14.6 KB |  |
| ik035 | tamam | 10.8 KB |  |
| th010 | tamam | 24.9 KB |  |
| th011 | tamam | 11.5 KB |  |
| th012 | tamam | 16.0 KB |  |
| th013 | tamam | 13.4 KB |  |
| th014 | tamam | 20.4 KB | Kenar etiketleri orijinaldeki soluk leylak üslupla, biraz daha okunur tonda. |
| gk061 | tamam | 27.0 KB |  |
| gk062 | tamam | 19.9 KB |  |
| gk063 | tamam | 15.3 KB |  |
| gk064 | tamam | 31.6 KB |  |
| gk065 | tamam | 25.7 KB |  |
| gk066 | tamam | 31.4 KB |  |
| gk067 | tamam | 22.0 KB |  |
| gk068 | tamam | 22.8 KB |  |
| ik036 | tamam | 13.6 KB |  |
| ik037 | tamam | 19.0 KB |  |
| ik038 | tamam | 26.0 KB |  |
| ik039 | tamam | 21.7 KB |  |
| ik040 | tamam | 14.8 KB |  |
| ik041 | tamam | 19.2 KB |  |
| ik042 | tamam | 14.3 KB |  |
| ik043 | tamam | 18.2 KB |  |
| ik044 | tamam | 12.0 KB |  |
| ik045 | tamam | 10.0 KB |  |
| gk069 | tamam | 22.1 KB |  |
| gk070 | tamam | 47.2 KB |  |
| gk071 | tamam | 17.8 KB |  |
| gk072 | tamam | 27.3 KB |  |
| gk073 | tamam | 40.0 KB |  |
| gk074 | tamam | 26.0 KB |  |
| gk075 | tamam | 26.4 KB |  |
| gk076 | tamam | 20.7 KB |  |
| rc001 | tamam | 25.5 KB | Üstteki yatay çizgi (sayfa kırpıntısı) aktarılmadı. |
| rc002 | tamam | 28.2 KB | Üstteki yatay çizgi (sayfa kırpıntısı) aktarılmadı. |
| rc003 | tamam | 19.6 KB | Üstteki yatay çizgi (sayfa kırpıntısı) aktarılmadı. |
| rc004 | tamam | 19.8 KB | Üstteki yatay çizgi (sayfa kırpıntısı) aktarılmadı. |
| rc005 | tamam | 18.8 KB | Üstteki yatay çizgi (sayfa kırpıntısı) aktarılmadı. |
| rc006 | tamam | 22.5 KB | Üstteki yatay çizgi (sayfa kırpıntısı) aktarılmadı. |
| ik046 | tamam | 12.0 KB |  |
| ik047 | tamam | 16.0 KB |  |
| ik048 | tamam | 10.4 KB |  |
| ik049 | tamam | 14.5 KB |  |
| ik050 | tamam | 15.0 KB |  |
| ik051 | tamam | 13.4 KB |  |
| ik052 | tamam | 13.4 KB |  |
| ik053 | tamam | 14.0 KB |  |
| ik054 | tamam | 15.7 KB |  |
| ik055 | tamam | 14.4 KB |  |
| ik057 | tamam | 14.0 KB |  |
| rn001 | tamam | 29.9 KB |  |
| rn002 | tamam | 12.2 KB |  |
| rn005 | tamam | 14.5 KB |  |
| rn007 | tamam | 15.6 KB |  |
| rn008 | tamam | 13.6 KB |  |
| rn009 | tamam | 11.1 KB |  |
| rn011 | tamam | 19.0 KB |  |
| gk077 | tamam | 36.3 KB |  |
| gk078 | tamam | 45.0 KB |  |
| gk079 | tamam | 27.4 KB |  |
| gk080 | tamam | 29.7 KB |  |
| gk081 | tamam | 31.1 KB |  |
| gk082 | tamam | 32.5 KB |  |
| gk083 | tamam | 33.7 KB |  |
| ik056 | tamam | 16.0 KB |  |
| ik058 | tamam | 14.0 KB |  |
| ik059 | tamam | 11.4 KB |  |
| ik060 | tamam | 19.7 KB |  |
| ik061 | tamam | 11.3 KB |  |
| ik062 | tamam | 15.2 KB |  |
| rn003 | tamam | 11.7 KB |  |
| rn004 | tamam | 19.2 KB |  |
| rn012 | tamam | 22.2 KB |  |
| rn014 | tamam | 17.3 KB |  |
| rn015 | tamam | 15.4 KB |  |
| ik063 | tamam | 11.9 KB |  |
| ik064 | tamam | 12.5 KB | Fonksiyon gaspı kutusu orijinaldekinden bir sıra aşağıda; bağlantılar aynı. |
| ik065 | tamam | 15.0 KB |  |
| ik068 | tamam | 15.3 KB |  |
| gk084 | tamam | 29.5 KB |  |
| gk085 | tamam | 32.9 KB |  |
| gk086 | tamam | 28.9 KB |  |
| gk087 | tamam | 32.5 KB |  |
| gk088 | tamam | 20.5 KB |  |
| gk089 | tamam | 21.9 KB |  |
| gk090 | tamam | 31.5 KB |  |
| gk091 | tamam | 23.6 KB |  |
| gk092 | tamam | 17.0 KB |  |
| rn006 | tamam | 19.0 KB | Orijinaldeki geniş yedek yazı tipi yerine Inter; şema daha uzun oranlı. |
| rn010 | tamam | 19.8 KB |  |
| rn013 | tamam | 10.0 KB |  |
| gk093 | tamam | 21.8 KB |  |
| gk094 | tamam | 17.3 KB |  |
| gk095 | tamam | 34.1 KB |  |
| gk096 | tamam | 30.9 KB |  |
| gk097 | tamam | 35.2 KB |  |
| gk098 | tamam | 22.9 KB |  |
| gk099 | tamam | 28.5 KB |  |
| rn016 | tamam | 21.3 KB |  |
| rn017 | tamam | 15.9 KB |  |
| rn020 | tamam | 15.4 KB |  |
| rn021 | tamam | 11.9 KB |  |
| rn022 | tamam | 17.9 KB |  |
| ik066 | tamam | 17.6 KB |  |
| ik067 | tamam | 17.7 KB | SVG biraz daha uzun (eşkenar dörtgenler büyük); yapı aynı. |
| ik069 | tamam | 18.7 KB | Eşkenar dörtgenler orijinalden büyük; SVG daha uzun (1847 px / 1452 px), yerleşim aynı. |
| ik070 | tamam | 18.6 KB |  |
| gk100 | tamam | 32.3 KB |  |
| gk101 | tamam | 40.3 KB |  |
| gk102 | tamam | 21.1 KB |  |
| gk103 | tamam | 21.5 KB |  |
| gk104 | tamam | 27.5 KB |  |
| gk105 | tamam | 31.9 KB |  |
| gk106 | tamam | 24.2 KB |  |
| gk107 | tamam | 29.0 KB |  |
| ik071 | tamam | 14.6 KB |  |
| ik072 | tamam | 14.5 KB |  |
| ik073 | tamam | 14.7 KB |  |
| ik074 | tamam | 18.6 KB | ELK yerleşimi orijinalden daha geniş/uzun (alt kutular kaydırılmış); metin ve bağlantılar aynı. |
| ik076 | tamam | 11.1 KB |  |
| rn023 | tamam | 15.9 KB |  |
| rn024 | tamam | 17.5 KB |  |
| rn025 | tamam | 15.9 KB |  |
| rn026 | tamam | 22.4 KB |  |
| rn027 | tamam | 27.2 KB |  |
| rn028 | tamam | 11.8 KB |  |
| ik075 | tamam | 14.2 KB |  |
| ik077 | tamam | 14.9 KB |  |
| ik078 | tamam | 12.8 KB |  |
| ik079 | tamam | 13.0 KB |  |
| ik080 | tamam | 14.8 KB |  |
| gk108 | tamam | 29.1 KB |  |
| gk109 | tamam | 28.8 KB |  |
| gk110 | tamam | 23.5 KB |  |
| gk111 | tamam | 17.8 KB |  |
| gk112 | tamam | 35.7 KB |  |
| gk113 | tamam | 35.5 KB |  |
| rn018 | tamam | 21.8 KB |  |
| rn019 | tamam | 16.5 KB |  |
| rn029 | tamam | 36.1 KB |  |
| ik081 | tamam | 14.6 KB |  |
| ik082 | tamam | 7.1 KB |  |
| ik083 | tamam | 14.9 KB |  |
| ik084 | tamam | 17.9 KB |  |
| ik085 | tamam | 15.9 KB |  |
| ik086 | tamam | 16.2 KB |  |
| gk114 | tamam | 22.5 KB |  |
| gk115 | tamam | 33.9 KB |  |
| gk116 | tamam | 40.4 KB |  |
| gk117 | tamam | 33.6 KB |  |
| gk118 | tamam | 35.3 KB |  |
| gk119 | tamam | 35.7 KB |  |
| ik087 | tamam | 15.2 KB |  |
| ik088 | tamam | 13.6 KB |  |
| ik089 | tamam | 15.2 KB |  |
| ik090 | tamam | 13.6 KB |  |
| ik094 | tamam | 16.6 KB |  |
| ik091 | tamam | 21.3 KB |  |
| ik092 | tamam | 28.6 KB |  |
| ik093 | tamam | 20.0 KB |  |
| ik095 | tamam | 16.3 KB |  |
| gk120 | tamam | 32.1 KB |  |
| gk121 | tamam | 17.9 KB |  |
| gk122 | tamam | 32.0 KB |  |
| gk123 | tamam | 23.4 KB |  |
| gk124 | tamam | 37.4 KB |  |
| gk125 | tamam | 43.8 KB |  |
| gk126 | tamam | 48.7 KB |  |
| gk127 | tamam | 58.1 KB |  |
| gk128 | tamam | 17.5 KB |  |
| ik097 | tamam | 16.6 KB |  |
| ik099 | tamam | 25.2 KB | SVG orijinalden biraz kısa (1259/1452 px), metin biraz küçük; yapı aynı. |
| ik101 | tamam | 19.9 KB |  |
| ik102 | tamam | 16.2 KB |  |
| ik103 | tamam | 18.5 KB |  |
| ik096 | tamam | 16.9 KB |  |
| ik098 | tamam | 16.9 KB |  |
| ik100 | tamam | 17.4 KB |  |
| ik104 | tamam | 18.4 KB |  |
| ik105 | tamam | 13.1 KB |  |
| ik106 | tamam | 14.5 KB |  |
| ik107 | tamam | 13.3 KB |  |
| ik108 | tamam | 14.5 KB |  |
| ik109 | tamam | 18.7 KB |  |
| ik111 | tamam | 16.5 KB |  |
| ik110 | tamam | 15.3 KB |  |
| ik112 | tamam | 18.2 KB |  |
| ik113 | tamam | 13.2 KB |  |
| ik114 | tamam | 14.8 KB |  |
| ik118 | tamam | 13.4 KB |  |
| ik115 | tamam | 17.1 KB |  |
| ik116 | tamam | 18.7 KB |  |
| ik117 | tamam | 21.1 KB | SVG orijinalden uzun (1675/1450 px); yapı ve metin aynı. |
| ik119 | tamam | 21.9 KB |  |
| ik121 | tamam | 14.7 KB |  |
| ik120 | tamam | 21.7 KB | SVG orijinalden uzun (1812/1448 px), kutular daha büyük; yapı ve metin aynı. |
| ik122 | tamam | 16.1 KB |  |
| ik123 | tamam | 18.6 KB |  |
| ik124 | tamam | 17.7 KB |  |
| ik125 | tamam | 15.4 KB |  |
| ik126 | tamam | 15.6 KB |  |
| ik127 | tamam | 17.4 KB | SVG orijinalden kısa (1141/1452 px), yazı biraz küçük; yapı aynı. |
| ik128 | tamam | 20.0 KB |  |
| ik129 | tamam | 11.7 KB |  |
| ik130 | tamam | 19.2 KB | SVG orijinalden uzun (1671/1452 px); yapı aynı. |
| ik131 | tamam | 18.4 KB | SVG orijinalden uzun (1891/1452 px; yazı boyutu korunarak); yapı aynı. |
| ik132 | tamam | 23.5 KB |  |
| ik133 | tamam | 14.5 KB |  |
| ik134 | tamam | 17.4 KB | SVG orijinalden uzun (1807/1452 px); yapı aynı. |
| ik135 | tamam | 15.7 KB |  |
| ik136 | tamam | 26.5 KB |  |
| dn001 | tamam | 30.7 KB |  |
| dn003 | tamam | 15.1 KB |  |
| dn004 | tamam | 20.8 KB |  |
| dn005 | tamam | 27.2 KB |  |
| dn006 | tamam | 25.3 KB |  |
| dn007 | tamam | 10.4 KB |  |
| dn008 | tamam | 18.1 KB |  |
| dn009 | tamam | 18.9 KB |  |
| dn011 | tamam | 11.3 KB | Orijinalde sol başı kırpık etiket aynen (iddia…). |
| dn012 | tamam | 12.1 KB |  |
| dn013 | tamam | 28.0 KB |  |
| dn014 | tamam | 23.1 KB |  |
| dn015 | tamam | 28.2 KB |  |
| dn016 | tamam | 9.5 KB |  |
| dn017 | tamam | 8.5 KB |  |
| dn018 | tamam | 27.7 KB |  |
| dn019 | tamam | 18.8 KB |  |
| dn021 | tamam | 14.4 KB |  |
| dn022 | tamam | 23.1 KB |  |
| dn026 | tamam | 27.2 KB |  |
| dn027 | tamam | 11.8 KB |  |
| dn028 | tamam | 20.9 KB |  |
| dn029 | tamam | 9.9 KB |  |
| dn030 | tamam | 18.1 KB |  |
| dn031 | tamam | 20.9 KB |  |
| dn032 | tamam | 13.7 KB | Orijinalde sol başı kırpık etiket aynen (ası…). |
| dn033 | tamam | 27.6 KB |  |
| dn035 | tamam | 24.9 KB |  |
| dn036 | tamam | 14.0 KB | Orijinalde sol başı kırpık etiket aynen (…eniz). |
| dn037 | tamam | 11.8 KB |  |
| dn038 | tamam | 24.6 KB |  |
| dn039 | tamam | 9.3 KB |  |
| dn040 | tamam | 10.3 KB |  |
| dn041 | tamam | 30.3 KB |  |
| dn042 | tamam | 37.5 KB |  |
| dn044 | tamam | 21.9 KB |  |
| dn045 | tamam | 25.3 KB |  |
| dn046 | tamam | 24.5 KB |  |
| dn047 | tamam | 33.6 KB |  |
| dn049 | tamam | 8.2 KB |  |
| dn084 | tamam | 25.9 KB |  |
| dn085 | tamam | 25.0 KB |  |
| dn087 | tamam | 9.3 KB |  |
| dn088 | tamam | 13.7 KB |  |
| dn089 | tamam | 25.4 KB |  |
| dn091 | tamam | 22.2 KB |  |
| dn092 | tamam | 13.2 KB |  |
| dn093 | tamam | 12.1 KB |  |
| dn094 | tamam | 27.8 KB |  |
| dn050 | tamam | 29.3 KB | Orijinalde üç başlıkta da '1.' numarası; aynen. |
| dn051 | tamam | 21.9 KB |  |
| dn052 | tamam | 31.7 KB |  |
| dn053 | tamam | 16.4 KB |  |
| dn054 | tamam | 28.9 KB |  |
| dn055 | tamam | 30.5 KB |  |
| dn056 | tamam | 33.9 KB |  |
| dn057 | tamam | 28.2 KB |  |
| dn059 | tamam | 14.9 KB |  |
| dn060 | tamam | 33.0 KB |  |
| dn061 | tamam | 14.5 KB |  |
| dn063 | tamam | 20.3 KB | Orijinalde üç başlıkta da '1.' numarası; aynen. |
| dn065 | tamam | 25.8 KB |  |
| dn066 | tamam | 34.1 KB |  |
| dn067 | tamam | 10.8 KB |  |
| dn068 | tamam | 21.4 KB |  |
| dn069 | tamam | 11.2 KB |  |
| dn070 | tamam | 36.2 KB |  |
| dn072 | tamam | 13.2 KB |  |
| dn073 | tamam | 11.0 KB |  |
| dn074 | tamam | 7.7 KB |  |
| dn075 | tamam | 27.7 KB |  |
| dn076 | tamam | 35.2 KB |  |
| dn077 | tamam | 25.7 KB |  |
| dn078 | tamam | 29.9 KB |  |
| dn080 | tamam | 25.3 KB | Orijinalde üç başlıkta da '1.' numarası; aynen. |
| dn081 | tamam | 28.5 KB |  |
| dn083 | tamam | 29.8 KB |  |
| dn002 | tamam | 34.4 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn010 | tamam | 25.9 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn020 | tamam | 23.7 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn023 | tamam | 36.0 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn024 | tamam | 24.9 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn025 | tamam | 44.9 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn034 | tamam | 36.2 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn043 | tamam | 28.0 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn048 | tamam | 33.1 KB |  |
| dn058 | tamam | 33.3 KB | Elle SVG; orijinalde çerçevenin alt kenarı kırpık, burada kapalı. |
| dn062 | tamam | 32.4 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn064 | tamam | 24.0 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn071 | tamam | 25.3 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn079 | tamam | 24.4 KB | Elle SVG çizim; şekil/eğri yerleri orijinale yakın ama birebir değil, metin aynen. |
| dn082 | tamam | 28.4 KB |  |
| dn086 | tamam | 22.2 KB |  |
| dn090 | tamam | 29.6 KB |  |
| uh001 | tamam | 28.6 KB |  |
| uh002 | tamam | 18.1 KB |  |
| uh003 | tamam | 48.6 KB | Alt tablo HTML ile; metin aynen. |
| uh004 | tamam | 24.0 KB |  |
| uh005 | tamam | 41.6 KB |  |
| uh006 | tamam | 14.9 KB |  |
| uh007 | tamam | 14.1 KB |  |
| uh008 | tamam | 21.8 KB |  |
| uh009 | tamam | 15.7 KB |  |
| uh010 | tamam | 21.1 KB |  |
| uh011 | tamam | 22.3 KB |  |
| uh012 | tamam | 20.9 KB |  |
| uh013 | tamam | 21.8 KB |  |
| uh014 | tamam | 23.7 KB |  |
| uh015 | tamam | 18.5 KB |  |
| uh016 | tamam | 15.5 KB |  |
| uh017 | tamam | 15.0 KB |  |
| uh018 | tamam | 21.9 KB |  |
| uh019 | tamam | 22.8 KB |  |
| uh020 | tamam | 21.5 KB |  |
| uh021 | tamam | 37.7 KB |  |
| uh022 | tamam | 19.1 KB |  |
| uh023 | tamam | 25.4 KB |  |
| uh024 | tamam | 21.9 KB |  |
| uh025 | tamam | 26.1 KB |  |
| uh026 | tamam | 21.7 KB |  |
| uh027 | tamam | 17.9 KB |  |
| uh028 | tamam | 21.0 KB |  |
| uh029 | tamam | 21.6 KB |  |
| uh030 | tamam | 15.6 KB |  |
| uh031 | tamam | 20.7 KB |  |
| uh032 | tamam | 21.3 KB |  |
| uh033 | tamam | 13.2 KB |  |
| uh034 | tamam | 19.8 KB |  |
| uh035 | tamam | 16.9 KB |  |
| uh036 | tamam | 21.8 KB |  |
| uh037 | tamam | 42.3 KB | Orijinal görsel tablonun ikinci satırında kırpılmış (okunamayan yarım satır); yalnız okunur ilk satır aktarıldı. |
| uh038 | tamam | 23.7 KB |  |
| uh039 | tamam | 21.3 KB |  |
| uh040 | tamam | 21.2 KB |  |
| uh041 | tamam | 22.5 KB |  |
| uh042 | tamam | 19.5 KB |  |
| uh043 | tamam | 50.5 KB | Alt tablo HTML ile; metin aynen. |
| uh044 | şüpheli: boyut | 67.8 KB | 26 satırlık zaman çizelgesi; boyut hedefin biraz üstünde (yazı yola çevrili). |
| us001 | tamam | 48.3 KB |  |
| us002 | tamam | 24.2 KB |  |
| us003 | tamam | 24.6 KB |  |
| us004 | tamam | 19.1 KB |  |
| us005 | tamam | 18.4 KB |  |
| us006 | tamam | 19.6 KB |  |
| us007 | tamam | 22.3 KB |  |
| us008 | tamam | 20.6 KB |  |
| us009 | tamam | 17.4 KB |  |
| us010 | tamam | 20.8 KB |  |
| us011 | tamam | 26.8 KB |  |
| us012 | tamam | 31.6 KB |  |
| us013 | tamam | 21.3 KB |  |
| us014 | tamam | 21.4 KB |  |
| us015 | tamam | 27.8 KB |  |
| us016 | tamam | 46.0 KB | Orijinal tablonun üçüncü satırı kırpılmış; yalnız okunur kısım aktarıldı. |
| us017 | tamam | 29.2 KB |  |
| us018 | tamam | 35.5 KB |  |
| us019 | tamam | 35.6 KB |  |
| us020 | tamam | 31.4 KB |  |
| us021 | tamam | 27.8 KB |  |
| us022 | tamam | 31.5 KB |  |
| us023 | tamam | 32.1 KB |  |
| us024 | tamam | 23.4 KB |  |
| us025 | tamam | 29.1 KB |  |
| us026 | tamam | 35.8 KB |  |
| us027 | tamam | 28.7 KB |  |
| us028 | tamam | 23.5 KB |  |
| us029 | tamam | 27.6 KB |  |
| us030 | tamam | 33.0 KB |  |
| us031 | tamam | 48.5 KB |  |
| mp001 | tamam | 25.4 KB | Yeni dot teması mp (tema.js). Orijinaldeki üst yatay çizgi sayfa kırpıntısı; aktarılmadı. |
| mp002 | tamam | 17.6 KB | Orijinaldeki üst yatay çizgi sayfa kırpıntısı; aktarılmadı. |
| mp003 | tamam | 23.9 KB | Orijinaldeki üst yatay çizgi sayfa kırpıntısı; aktarılmadı. |
| mp004 | tamam | 20.6 KB | Orijinaldeki üst yatay çizgi sayfa kırpıntısı; aktarılmadı. |
| mp005 | tamam | 24.3 KB | Orijinaldeki üst yatay çizgi sayfa kırpıntısı; aktarılmadı. |
| mp006 | tamam | 24.3 KB | Orijinaldeki üst yatay çizgi sayfa kırpıntısı; aktarılmadı. |
| mp007 | tamam | 19.2 KB | Orijinaldeki üst yatay çizgi sayfa kırpıntısı; aktarılmadı. |
| mp008 | tamam | 27.2 KB | Orijinaldeki üst yatay çizgi sayfa kırpıntısı; aktarılmadı. |
| mp009 | tamam | 17.5 KB | Orijinaldeki üst yatay çizgi sayfa kırpıntısı; aktarılmadı. |
| mp010 | tamam | 21.7 KB | Orijinaldeki üst yatay çizgi sayfa kırpıntısı; aktarılmadı. |
| mp011 | tamam | 22.0 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp012 | tamam | 20.6 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp013 | tamam | 23.0 KB | Zaman çizelgesi: lib/mpc.js. Üst kırpıntı çizgisi aktarılmadı. |
| mp014 | tamam | 32.3 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp015 | tamam | 33.0 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp016 | tamam | 21.3 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp017 | tamam | 24.2 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp018 | tamam | 26.5 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp019 | tamam | 24.5 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp020 | tamam | 19.7 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp021 | tamam | 34.0 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp022 | tamam | 23.3 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp023 | tamam | 23.2 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp024 | tamam | 20.2 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp025 | tamam | 18.7 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp026 | tamam | 24.6 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp027 | tamam | 26.3 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp028 | tamam | 25.5 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp029 | tamam | 27.7 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp030 | tamam | 32.2 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp031 | tamam | 20.5 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp032 | tamam | 18.2 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp033 | tamam | 34.8 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp034 | tamam | 32.5 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp035 | tamam | 23.8 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp036 | tamam | 24.7 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp037 | tamam | 21.7 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp038 | tamam | 20.1 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp039 | tamam | 23.9 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp040 | tamam | 25.9 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp041 | tamam | 26.9 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp042 | tamam | 19.9 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp043 | tamam | 13.9 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp044 | tamam | 18.2 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp045 | tamam | 21.2 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp046 | tamam | 15.7 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp047 | tamam | 13.0 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp048 | tamam | 23.8 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp049 | tamam | 13.4 KB | Üst kırpıntı çizgisi aktarılmadı. |
| mp050 | tamam | 24.5 KB | Üst kırpıntı çizgisi aktarılmadı. |
| ao005 | tamam | 28.5 KB |  |
| ao006 | tamam | 27.7 KB |  |
| ao007 | tamam | 38.9 KB |  |
| ao008 | tamam | 36.0 KB |  |
| ao009 | tamam | 31.2 KB |  |
| ao010 | tamam | 29.3 KB |  |
| ao011 | tamam | 30.1 KB |  |
| ao012 | tamam | 40.4 KB |  |
| ao013 | tamam | 27.4 KB |  |
| ao014 | şüpheli: boyut | 60.1 KB | 60 KB sınırında (6 uzun satır). |
| ao015 | tamam | 30.3 KB |  |
| ao016 | tamam | 40.0 KB |  |
| ao017 | tamam | 43.6 KB |  |
| ao018 | tamam | 48.7 KB |  |
| ao019 | tamam | 38.2 KB |  |
| ao020 | tamam | 38.3 KB |  |
| ao021 | tamam | 23.4 KB |  |
| ao022 | şüpheli: boyut | 62.1 KB | Normlar piramidi özel çizim (tanımda elle yerleşim); 62 KB. |
| ao023 | tamam | 40.3 KB |  |
| ao024 | tamam | 31.1 KB |  |
| ao025 | tamam | 37.0 KB |  |
| ao026 | tamam | 51.1 KB |  |
| ao027 | tamam | 39.9 KB |  |
| ao028 | tamam | 56.5 KB |  |
| ao029 | tamam | 38.4 KB |  |
| ao030 | tamam | 37.2 KB |  |
| ao031 | tamam | 4.9 KB |  |
| ao032 | tamam | 35.1 KB |  |
| ao033 | tamam | 38.0 KB |  |
| ao034 | tamam | 47.9 KB |  |
| ao035 | tamam | 35.8 KB |  |
| ao059 | tamam | 13.7 KB | Gri alandaki ince dikey doku çizilmedi (düz dolgu). |
| ao048 | tamam | 5.0 KB |  |
| ao055 | tamam | 8.9 KB |  |
| ao058 | tamam | 4.9 KB |  |
| ao066 | tamam | 5.2 KB |  |
| ao083 | tamam | 4.9 KB |  |
| ao089 | tamam | 4.6 KB |  |
| ao091 | tamam | 5.2 KB |  |
| ao099 | tamam | 4.0 KB |  |
| ao102 | tamam | 7.1 KB |  |
| ao105 | tamam | 5.4 KB |  |
| ao119 | tamam | 7.9 KB |  |
| ao142 | tamam | 6.0 KB |  |
| ao149 | tamam | 8.2 KB |  |
| ao153 | tamam | 6.0 KB |  |
| ao157 | tamam | 5.7 KB |  |
| ao069 | tamam | 11.3 KB |  |
| ao080 | tamam | 10.3 KB |  |
| ao107 | tamam | 15.8 KB | Üstte orijinalde kırpılmış başlık parçası ("çoğunluk, 0 = veto yok)") olduğu gibi aktarıldı. |
| ao115 | tamam | 7.8 KB |  |
| ao127 | tamam | 7.0 KB |  |
| ao136 | tamam | 12.4 KB |  |
| ao138 | tamam | 8.2 KB |  |
| ao139 | tamam | 19.8 KB |  |
| ao148 | tamam | 13.8 KB |  |
| ao158 | tamam | 19.8 KB | Orijinalde soldan kırpılmış etiketler yalnız görünen kısmıyla yazıldı; gri alan dokusu düz dolgu. |
| ao166 | tamam | 18.8 KB | Orijinalde soldan kırpılmış etiketler yalnız görünen kısmıyla yazıldı. |
| ao036 | tamam | 29.8 KB |  |
| ao037 | tamam | 31.2 KB |  |
| ao038 | tamam | 42.5 KB |  |
| ao039 | şüpheli: boyut | 62.7 KB | 62,7 KB (metin yoğun 5 satırlık karşılaştırma). |
| ao040 | tamam | 47.0 KB |  |
| ao041 | tamam | 38.2 KB |  |
| ao042 | tamam | 29.1 KB |  |
| ao043 | tamam | 30.9 KB |  |
| ao044 | tamam | 48.0 KB |  |
| ao045 | tamam | 27.1 KB |  |
| ao046 | tamam | 37.4 KB |  |
| ao047 | tamam | 44.4 KB |  |
| ao049 | tamam | 41.2 KB |  |
| ao050 | tamam | 29.5 KB |  |
| ao051 | şüpheli: boyut | 71.7 KB | 71,7 KB (metin yoğun 5 satırlık karşılaştırma). |
| ao052 | tamam | 47.8 KB |  |
| ao053 | tamam | 29.7 KB |  |
| ao054 | tamam | 44.8 KB |  |
| ao056 | tamam | 46.9 KB |  |
| ao057 | tamam | 34.0 KB |  |
| ao060 | tamam | 52.7 KB |  |
| ao061 | tamam | 51.4 KB |  |
| ao062 | tamam | 44.9 KB |  |
| ao063 | tamam | 33.7 KB |  |
| ao064 | tamam | 32.2 KB |  |
| ao065 | tamam | 37.9 KB |  |
| ao067 | tamam | 47.4 KB |  |
| ao068 | tamam | 29.3 KB |  |
| ao070 | tamam | 23.9 KB |  |
| ao071 | tamam | 41.8 KB |  |
| ao072 | tamam | 25.2 KB |  |
| ao073 | tamam | 32.0 KB |  |
| ao074 | tamam | 51.0 KB | Sağ başlık orijinalde iki yandan kırpılmış ("Elazar (aktaran Uygun): nitelik farkı"); aynı kırpma korundu. |
| ao075 | tamam | 32.6 KB |  |
| ao076 | tamam | 26.2 KB |  |
| ao077 | tamam | 28.1 KB |  |
| ao078 | tamam | 43.5 KB |  |
| ao079 | tamam | 34.6 KB |  |
| ao081 | tamam | 41.3 KB |  |
| ao082 | tamam | 37.9 KB |  |
| ao084 | tamam | 26.7 KB |  |
| ao085 | tamam | 24.8 KB |  |
| ao086 | tamam | 24.1 KB |  |
| ao087 | tamam | 30.4 KB |  |
| ao088 | tamam | 38.7 KB |  |
| ao090 | tamam | 30.3 KB |  |
| ao092 | tamam | 38.6 KB |  |
| ao093 | şüpheli: boyut | 65.9 KB | 65,9 KB (7 satırlık karşılaştırma). Başlık hapları orijinaldeki gibi kenardan taşıyor/kırpılı. |
| ao094 | tamam | 52.7 KB |  |
| ao095 | tamam | 46.3 KB |  |
| ao096 | tamam | 36.6 KB |  |
| ao097 | tamam | 38.8 KB |  |
| ao098 | tamam | 31.8 KB |  |
| ao100 | tamam | 37.8 KB |  |
| ao101 | tamam | 33.4 KB |  |
| ao103 | tamam | 38.8 KB |  |
| ao104 | tamam | 50.7 KB |  |
| ao106 | tamam | 43.4 KB |  |
| ao108 | tamam | 48.9 KB | Sağ başlık orijinaldeki gibi iki yandan kırpılı ("Meclis eksenli birlik (meclis hükümeti)"). |
| ao109 | tamam | 37.0 KB |  |
| ao110 | tamam | 38.9 KB |  |
| ao111 | tamam | 21.5 KB |  |
| ao112 | tamam | 40.8 KB |  |
| ao113 | tamam | 44.3 KB |  |
| ao114 | tamam | 37.7 KB |  |
| ao116 | tamam | 22.7 KB |  |
| ao117 | tamam | 35.2 KB |  |
| ao118 | tamam | 47.2 KB |  |
| ao120 | tamam | 33.2 KB |  |
| ao122 | tamam | 58.3 KB |  |
| ao123 | tamam | 40.7 KB |  |
| ao124 | tamam | 30.6 KB |  |
| ao125 | tamam | 30.7 KB |  |
| ao126 | tamam | 49.9 KB |  |
| ao128 | tamam | 36.1 KB |  |
| ao129 | tamam | 37.8 KB |  |
| ao121 | tamam | 47.4 KB | Sağ başlık orijinalde iki yandan kırpılı; gizli uçlar tahmin ("Kayıtsız-şartsız … (DP dönemi)"), görünen kısım aynı. |
| ao130 | tamam | 44.2 KB |  |
| ao131 | tamam | 29.7 KB |  |
| ao132 | tamam | 23.3 KB |  |
| ao133 | tamam | 44.2 KB |  |
| ao134 | tamam | 26.9 KB |  |
| ao135 | tamam | 29.7 KB |  |
| ao137 | tamam | 38.4 KB |  |
| ao140 | tamam | 38.2 KB |  |
| ao141 | tamam | 34.6 KB |  |
| ao143 | tamam | 36.2 KB |  |
| ao144 | tamam | 24.6 KB |  |
| ao145 | tamam | 23.5 KB |  |
| ao146 | tamam | 35.5 KB |  |
| ao147 | tamam | 36.1 KB |  |
| ao150 | tamam | 31.1 KB |  |
| ao151 | tamam | 43.2 KB |  |
| ao152 | tamam | 21.9 KB |  |
| ao154 | tamam | 42.1 KB |  |
| ao155 | tamam | 38.3 KB |  |
| ao156 | tamam | 42.6 KB |  |
| ao159 | tamam | 32.8 KB |  |
| ao160 | tamam | 19.2 KB |  |
| ao161 | tamam | 57.4 KB |  |
| ao162 | tamam | 30.4 KB |  |
| ao163 | tamam | 40.0 KB |  |
| ao164 | tamam | 33.0 KB |  |
| ao165 | tamam | 52.0 KB |  |
