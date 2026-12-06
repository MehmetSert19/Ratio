# fig.json'lardaki raster şemaları arac/sema/orijinal/<id>.<webp|png> olarak çıkarır (geri dönüş + karşılaştırma için).
# Kullanım: python3 arac/sema/cikar.py <önek>...   (ör. ao ag)  — SVG'ye çevrilmiş olanlar atlanır
import json, glob, base64, re, sys, os
kok = os.path.join(os.path.dirname(__file__), '..', '..'); hedef = os.path.join(os.path.dirname(__file__), 'orijinal')
onek = sys.argv[1:]; n = 0
for f in sorted(glob.glob(os.path.join(kok, 'paket', '*.fig.json'))):
    for k, v in json.load(open(f)).items():
        m = re.match(r'([a-z]+)\d', k)
        if not m or (onek and m.group(1) not in onek): continue
        r = re.match(r'data:image/(\w+);base64,(.*)', v, re.S)
        if not r or r.group(1).startswith('svg'): continue
        p = os.path.join(hedef, f'{k}.{r.group(1)}')
        if not os.path.exists(p): open(p, 'wb').write(base64.b64decode(r.group(2))); n += 1
print(n, 'görsel çıkarıldı')
