#!/usr/bin/env python3
"""Dersler arası köprü: aynı kurum iki derste.  kopru.py <dosya> [--kuru] → kopru.json     kopru.py --paket → yazarın okuyacağı bölüm listesi
Biçim:
  @ iyiniyet :: İyiniyet                      (kimlik :: başlık)
  a roma d6/b3 :: Bona fides                  (ders durak/bölüm :: o dersteki adı)
  b medeni d2/b4 :: İyiniyet (TMK 3)
  ort iki derste de aynı olan (≤26 kelime)
  fark ayrıldıkları yer (≤34 kelime)
  kul sınavda ne işe yarar (≤24 kelime)
  lg iyiniyet | bona-fides                    (lügat kimlikleri; yoksa -)
  md TMK 3                                    (madde kimlikleri, | ile; yoksa -)"""
import json,os,re,sys
K=os.path.dirname(os.path.abspath(__file__)); DR='medeni borclar umumi idare roma ceza genel-kamu anayasa deniz hukuk-felsefesi thl maliye'.split()
B={}
for d in DR:
    for f in os.listdir(f'{K}/{d}'):
        if re.fullmatch(r'd\d+\.json',f):
            o=json.load(open(f'{K}/{d}/{f}'))
            for t in o['tekrar']: B[f"{d} {o['id']}/{t['id']}"]=(o['ad'],t['ad'],t.get('oz',''),o.get('ek'))
LG={t['id']:t for t in json.load(open(f'{K}/lugat.json'))['t']}; MD=json.load(open(f'{K}/madde.json')); MD=MD.get('m',MD)
if '--paket' in sys.argv:
    for d in DR:
        print(f'\n## {d}')
        for k,(o,t,z,ek) in sorted(B.items(),key=lambda x:[int(n) for n in re.findall(r'\d+',x[0])]):
            if k.startswith(d+' ') and not ek: print(k.split(' ',1)[1],'|',t,'|',z)
    print('\n## LÜGAT: birden çok derste geçen terimler (kimlik | ad | dersler)')
    for t in LG.values():
        if len(t['d'])>1: print(t['id'],'|',t['ad'],'|',' '.join(t['d']))
    print('\n## LÜGAT: öteki terimler (kimlik | ders)'); print(' ; '.join(f"{t['id']} | {t['d'][0]}" for t in LG.values() if len(t['d'])==1))
    sys.exit()
H=[]; L=[]; x=None; EKL=set()
for n,l in enumerate(open(sys.argv[1]),1):
    l=l.strip()
    if not l: continue
    h=lambda m: H.append(f"{n} {x and x['id']}: {m}")
    a,_,v=l.partition(' '); v=v.strip()
    if a=='@':
        p=[z.strip() for z in v.split('::')]; x={'id':p[0],'ad':p[-1]}; L.append(x)
        if len(p)!=2 or not re.fullmatch(r'[a-z0-9-]+',p[0]): h('başlık')
    elif a in('a','b'):
        p=[z.strip() for z in v.split('::')]
        if len(p)!=2 or p[0] not in B: h(f'bölüm yok: {v}'); continue
        if B[p[0]][3]: EKL.add(x['id'])                 # 2. dönem: dosyada kalır, derle.py pakete koymaz
        d,k=p[0].split(' '); x[a]={'d':d,'k':k,'t':p[1]}
    elif a in('ort','fark','kul'):
        s={'ort':26,'fark':34,'kul':24}[a]; w=len(v.split()); x[a]=v
        if w>s or w<4: h(f'{a} {w} kelime (≤{s})')
        if '—' in v or '**' in v: h('— ya da **')
    elif a in('lg','md'):
        T=[z.strip() for z in v.split('|') if z.strip()!='-']; x[a]=T
        for z in T:
            if z not in (LG if a=='lg' else MD): h(f'{a} yok: {z}')
    else: h('tanınmayan satır')
for x in L:
    e=[k for k in('a','b','ort','fark','kul','lg','md') if k not in x]
    if e: H.append(f"{x['id']}: eksik {e}")
    elif x['a']['d']==x['b']['d']: H.append(f"{x['id']}: iki yan aynı ders")
if len({x['id'] for x in L})!=len(L): H.append('kimlik tekrarı')
from collections import Counter
print(len(L),'köprü;',dict(Counter(z for x in L if 'a' in x and 'b' in x for z in(x['a']['d'],x['b']['d']))))
print('kapsam dışı, gizli:',sorted(EKL)); print('\n'.join(H) or 'hata yok')
if H or '--kuru' in sys.argv: sys.exit(1 if H else 0)
json.dump(L,open(f'{K}/kopru.json','w'),ensure_ascii=False,indent=1)
