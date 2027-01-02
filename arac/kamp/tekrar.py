#!/usr/bin/env python3
"""Adımlar arası tekrar ölçümü: python3 arac/kamp/tekrar.py [ders …]  → durak: üç kâğıt yeni/hap'la aynı, kart ilk tur/tekrar"""
import sys, derle, hizli
for d in sys.argv[1:] or [s[0] for s in derle.SINAV]:
    DR = [o for o in hizli.ac(d) if not o.get('ek')]; derle.tekrarIsaret(DR, {'kartlar': hizli.cik(d)})
    print(d, ' · '.join(f"{o['id']} {sum(not t.get('tip') and not t.get('hy') for t in o['dene'])}/{sum(bool(t.get('hy')) for t in o['dene'])}, {sum(not k.get('tk') for k in o['kartlar'])}/{sum(bool(k.get('tk')) for k in o['kartlar'])}" for o in DR))
    print('  hap ile aynı görünen sorular:', ' '.join(f"{o['id']}.{t['id']}" for o in DR for t in o['dene'] if t.get('hy')))
