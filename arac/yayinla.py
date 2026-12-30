#!/usr/bin/env python3
"""Yayın öncesi: paket/index.json özetlerini (sha1[:12]) yeniden hesaplar,
sw.js SURUM'unu ve index.html RATIO_SURUM'unu günceller, tüm JSON'ları ayrıştırır.
Kullanım: python3 arac/yayinla.py   (depo kökünde)"""
import json, hashlib, glob, os, re, datetime
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sha = lambda b: hashlib.sha1(b).hexdigest()[:12]
dos = {}
for f in sorted(glob.glob('paket/*.json')):
    ad = os.path.basename(f)
    b = open(f, 'rb').read(); json.loads(b)  # bozuk JSON'da durur
    if ad in ('index.json',): continue
    if ad in ('katalog.json', 'kamp.json'): continue  # kabuk paketi: aşağıdaki özete girer
    dos[ad] = sha(b)
idx = json.load(open('paket/index.json'))
idx['dosyalar'] = dos
open('paket/index.json', 'w').write(json.dumps(idx, ensure_ascii=False))
now = datetime.datetime.utcnow() + datetime.timedelta(hours=3)
surum = now.strftime('%Y.%m.%d-%H%M')
h = open('index.html', encoding='utf-8').read()
h = re.sub(r"window\.RATIO_SURUM = '[^']*'", "window.RATIO_SURUM = '%s'" % surum, h)
open('index.html', 'w', encoding='utf-8').write(h)
kabuk = b''.join(open(f, 'rb').read() for f in ['index.html', 'kamp.js', 'kamp.css', 'paket/index.json', 'paket/katalog.json', 'paket/kamp.json', 'fonts.css', 'manifest.webmanifest'] if os.path.exists(f))
sw = open('sw.js', encoding='utf-8').read()
sw = re.sub(r"const SURUM = 'ratio-[0-9a-f]+';", "const SURUM = 'ratio-%s';" % sha(kabuk), sw)
sw, n = re.subn(r"const DIZIN_OZET = '[0-9a-f]+';", "const DIZIN_OZET = '%s';" % sha(open('paket/index.json', 'rb').read()), sw)
assert n == 1, 'sw.js: DIZIN_OZET bulunamadı'
open('sw.js', 'w', encoding='utf-8').write(sw)
print('paket', len(dos), 'sürüm', surum, 'önbellek', sha(kabuk))
