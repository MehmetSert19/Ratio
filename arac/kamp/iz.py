#!/usr/bin/env python3
"""Olayın röntgeni: metinden kart ve klasik sorulara `iz` işler.  iz.py <ders> <dosya> [--kuru]
Biçim: @iz <kart ya da klasik id>   sonra   + ad :: olaydan kesit :: açıklama :: madde|-     (! ile başlarsa tuzak)"""
import json,re,sys,os
K=os.path.dirname(os.path.abspath(__file__)); d,f=sys.argv[1:3]; kuru='--kuru' in sys.argv
C=json.load(open(f'{K}/{d}/cikmis.json')) if os.path.exists(f'{K}/{d}/cikmis.json') else {}; G=json.load(open(f'{K}/{d}/genel.json'))
H={x['id']:x for x in C.get('kartlar',[]) if x.get('olay') or not x.get('as')}; H.update({x['id']:x for x in G.get('klasik',[]) if x.get('olay')})
J={}; a=None; hata=[]
for l in open(f):
    l=l.strip()
    if l.startswith('@iz '): a=l[4:].strip(); J[a]=[]
    elif l[:2] in('+ ','! ') and a:
        p=[z.strip() for z in l[2:].split('::')]
        if len(p)!=4: hata.append(f'{a}: alan sayısı {l[:60]}'); continue
        J[a].append({'a':p[0],'k':p[1],'x':p[2],**({'m':p[3]} if p[3]!='-' else {}),**({'t':1} if l[0]=='!' else {})})
kel=lambda s:len(re.findall(r"[\w’'./%]+",s))
for a,L in J.items():
    if a not in H: hata.append(f'{a}: böyle olay yok'); continue
    o=H[a].get('olay') or H[a]['s']; son=0
    if '**' in o: hata.append(f'{a}: olayda ** var')
    for z in sorted(L,key=lambda z:o.find(z['k'])):
        n=o.count(z['k']); j=o.find(z['k'])
        if n!=1: hata.append(f"{a}: kesit {n} kez: {z['k']}"); continue
        if j<son: hata.append(f"{a}: çakışma: {z['k']}")
        son=j+len(z['k'])
        if kel(z['k'])>12 or kel(z['x'])>17: hata.append(f"{a}: uzun: {z['k'][:30]} / {z['x']}")
        if '—' in z['x']+z['a']: hata.append(f'{a}: uzun çizgi')
        if z.get('m') and not re.search(r'\d',z['m']): hata.append(f"{a}: madde {z['m']}")
    if any('\n' in z['k'] for z in L): hata.append(f'{a}: kesit satır aşıyor')
    if not (3 if H[a].get('olay') else 2)<=len(L)<=7: hata.append(f'{a}: {len(L)} satır')
    H[a]['iz']=sorted(L,key=lambda z:o.find(z['k']))
print(d,len(J),'olay;',sum(map(len,J.values())),'iz;',sum(z.get('t',0) for L in J.values() for z in L),'tuzak; eksik:',[i for i in H if i not in J and H[i].get('olay')],'olaysız yazılmayan:',sum(1 for i in H if i not in J and not H[i].get('olay'))); print('\n'.join(hata) or 'hata yok')
if not kuru and not hata:
    for n,x in(('cikmis',C),('genel',G)):
      if x: json.dump(x,open(f'{K}/{d}/{n}.json','w'),ensure_ascii=False,indent=1)
