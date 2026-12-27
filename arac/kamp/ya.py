#!/usr/bin/env python3
"""Şöyle olsaydı + Bu olay ne soruyor: python3 arac/kamp/ya.py <ders> <dosya> [--kuru]
Biçim (yalnız olaylı kartlar, cikmis.json):
  @k p5_07
  o Koşulu ve sorulan sonucu söyleyen soru cümlesi? :: E|H :: yeni sonuç ve gerekçe :: TBK 225   (E değişir, H değişmez; madde yoksa -)
  k doğru konu | doğru konu :: çeldirici | çeldirici | çeldirici
paket: python3 arac/kamp/ya.py <ders> --paket > dosya   (yazarın okuyacağı olay + çözüm)"""
import json,os,re,sys
K=os.path.dirname(os.path.abspath(__file__)); d=sys.argv[1]; P=f'{K}/{d}/cikmis.json'; C=json.load(open(P)); X={x['id']:x for x in C['kartlar']}
if '--paket' in sys.argv:
    for x in C['kartlar']:
        if not x.get('olay'): continue
        print(f"@@ {x['id']} · {x['ad']}\nOLAY: {x['olay']}\nSORU: {x['s']}"); print('\n'.join('HAP: '+h for h in x.get('hap',[])))
        print('\n'.join(f"ADIM {i+1}: {a['b']} — {a['x']}" for i,a in enumerate(x['adim']))); print('\n'.join('EKSİK: '+h for h in x.get('eksik',[])),'\n')
    sys.exit()
H=[]; D={}; k=None
for n,l in enumerate(open(sys.argv[2]).read().split('\n'),1):
    l=l.strip()
    if not l: continue
    h=lambda m: H.append(f'{n} {k}: {m}')
    if l.startswith('@k '):
        k=l[3:].strip(); D[k]={'ya':[]}
        if k not in X or not X[k].get('olay'): h('olaylı kart yok')
        continue
    if '**' in l or '—' in l: h('** ya da — var')
    a=[z.strip() for z in l[2:].split('::')]
    if l.startswith('o '):
        if len(a)!=4 or a[1] not in 'EH': h('o satırı 4 parça, E/H'); continue
        if not 30<=len(a[0])<=170 or not a[0].endswith('?'): h(f'soru 30–170 ve ? ({len(a[0])})')
        if not 30<=len(a[2])<=200: h(f'gerekçe 30–200 ({len(a[2])})')
        if re.match(r'(cevap )?(değiş|evet|hayır)',a[2].lower()): h('gerekçe "Değişir/Evet" ile başlamasın; ekran zaten yazıyor')
        z={'d':a[0],'e':1 if a[1]=='E' else 0,'c':a[2]}
        if a[3]!='-': z['m']=a[3]
        D[k]['ya'].append(z)
    elif l.startswith('k '):
        if len(a)!=2: h('k satırı 2 parça'); continue
        g,c=[[z.strip() for z in b.split('|') if z.strip()] for b in a]
        if not 2<=len(g)<=4 or not 3<=len(c)<=4: h(f'doğru 2–4, çeldirici 3–4 ({len(g)}/{len(c)})')
        if len(set(z.lower() for z in g+c))!=len(g+c): h('aynı konu iki kez')
        for z in g+c:
            if len(z)>38: h(f'uzun konu adı: {z}')
        D[k]['kur']={'d':g,'y':c}
    else: h('tanınmayan satır')
for k,v in D.items():
    if len(v['ya'])!=2: H.append(f'{k}: 2 o satırı olmalı ({len(v["ya"])})')
    if 'kur' not in v: H.append(f'{k}: k satırı yok')
E=sum(z['e'] for v in D.values() for z in v['ya']); T=sum(len(v['ya']) for v in D.values())
print(d,len(D),'kart;',T,'soru; değişir',E,'değişmez',T-E,'; eksik',[x for x in X if X[x].get('olay') and x not in D])
if T and not .4<=E/T<=.62: H.append(f'E oranı {E/T:.2f}: 0,40–0,62 olmalı')
print('\n'.join(H) or 'hata yok')
if H or '--kuru' in sys.argv: sys.exit(1 if H else 0)
for k,v in D.items(): X[k].update(v)
json.dump(C,open(P,'w'),ensure_ascii=False,indent=1)
