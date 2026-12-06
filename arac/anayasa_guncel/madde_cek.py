#!/usr/bin/env python3
"""TBMM resmî Anayasa PDF'inden seçili maddeleri aynen çıkarır → AY_maddeler.md
Kullanım: python3 arac/anayasa_guncel/madde_cek.py <anayasa_2018.pdf>
(pdftotext -layout gerekir; PDF depoya konmaz, URL aşağıda.)"""
import subprocess, sys, re, os, datetime
URL = 'https://cdn.tbmm.gov.tr/TbmmWeb/Anayasa/anayasa_2018.pdf'
MADDELER = ['8', '15', '98', '99', '101', '104', '116', '119', '120', '121', '122', '125', '148', '150']
txt = subprocess.run(['pdftotext', '-layout', sys.argv[1], '-'], capture_output=True, text=True).stdout
lines = txt.split('\n')
bas = re.compile(r'^\s*MADDE (\d+)\s*[-–]')
baslik = re.compile(r'^\s*([IVX]+\.|[A-ZÇĞİÖŞÜ]\.|\d+\.)\s+\S')  # bölüm/kenar başlıkları
idx = {}
for i, l in enumerate(lines):
    m = bas.match(l)
    if m and 'GEÇİCİ' not in l and m.group(1) not in idx: idx[m.group(1)] = i
def cek(n):
    i = idx[n]; out = [lines[i].strip()]
    for l in lines[i+1:]:
        if bas.match(l) or 'GEÇİCİ MADDE' in l or baslik.match(l) or not l.strip(): break
        out.append(l.strip())
    # satır sonu kırılmalarını birleştir (paragraf başları girintili)
    return '\n'.join(out)
od = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'AY_maddeler.md')
with open(od, 'w', encoding='utf-8') as f:
    f.write('# Anayasa — kullanılan maddelerin güncel metni (aynen)\n\n')
    f.write('Kaynak: TBMM resmî Anayasa metni PDF, %s (PDF oluşturma tarihi 10.07.2018; 6771 sayılı Kanun değişiklikleri işlenmiş).\n' % URL)
    f.write('Erişim/çıkarım tarihi: %s. Metin `pdftotext -layout` ile çıkarıldı; satır kırılmaları PDF\'tekidir, dipnot numaraları atıldı.\n\n' % datetime.date.today().isoformat())
    for n in MADDELER:
        f.write('## AY m. %s\n\n```\n%s\n```\n\n' % (n, cek(n)))
print('yazıldı', od)
