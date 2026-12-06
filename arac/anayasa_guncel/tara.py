#!/usr/bin/env python3
"""Anayasa paketlerinde 2017 öncesi kalıntı ifadeleri tarar. Kullanım: python3 arac/anayasa_guncel/tara.py [desen...]"""
import json, glob, re, sys, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
DES = sys.argv[1:] or [r'550', r'Bakanlar Kurulu', r'Başbakan', r'güvenoyu', r'gensoru', r'kanun hükmünde', r'\bKHK', r'HSYK', r'[Aa]skeri? (yargı|mahkeme|Yargıtay)', r'[Aa]skerî', r'AYİM', r'Askeri Yüksek', r'dört yıl', r'4 yıl', r'sıkıyönetim', r'm\.? ?12[0-2]\b', r'md\.? ?12[0-2]\b', r'parlamenter', r'iktidar ve ana muhalefet', r'TBMM.{0,20}seç(er|ilir).{0,20}Cumhurbaşkan', r'Cumhurbaşkan.{0,40}TBMM.{0,15}seç']
rx = re.compile('|'.join('(?:%s)'%d for d in DES))
def walk(o, p):
    if isinstance(o, dict):
        for k, v in o.items(): yield from walk(v, p+'.'+k)
    elif isinstance(o, list):
        for i, v in enumerate(o):
            idv = v.get('id') if isinstance(v, dict) else None
            yield from walk(v, p+'[%s]' % (idv or i))
    elif isinstance(o, str):
        yield p, o
for f in sorted(glob.glob('paket/anayasa-*.json')):
    if f.endswith('.fig.json'): continue
    d = json.load(open(f))
    for p, s in walk(d, ''):
        for m in rx.finditer(s):
            a = max(0, m.start()-90); b = m.end()+90
            print('%s %s :: …%s…' % (os.path.basename(f)[8:-5], p, s[a:b].replace('\n', ' ')))
