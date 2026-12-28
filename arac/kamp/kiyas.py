#!/usr/bin/env python3
"""Karışan terimlerin kıyas tablosu ve "Hangisi?" mini olayı.  kiyas.py <dosya> [--kuru]  -> kiyas.json {"a|b": {t:[[ölçüt,a,b]], v:{s,d,n}}}
Biçim: @k a|b   /   t ölçüt | a | b   /   v mini olay :: doğru id :: gerekçe"""
import json,re,sys,os
K=os.path.dirname(os.path.abspath(__file__)); L={t['id']:t for t in json.load(open(K+'/lugat.json'))['t']}
C={'|'.join(sorted((t['id'],t['kar'][0]))) for t in L.values() if t.get('kar') and t['kar'][0] in L}
J={}; a=None; H=[]; kel=lambda s:len(re.findall(r"[\w’'./%]+",s)); kk=lambda s:s.replace('İ','i').replace('I','ı').lower()
for l in open(sys.argv[1]):
    l=l.strip()
    if l.startswith('@k '): a=l[3:].strip(); J[a]={'t':[]}; (a in C) or H.append(f'{a}: çift lügatte yok')
    elif l.startswith('t ') and a:
        p=[z.strip() for z in l[2:].split('|')]; len(p)==3 or H.append(f'{a}: sütun {l[:60]}'); J[a]['t'].append(p)
        if len(p)==3 and (kel(p[0])>5 or max(kel(p[1]),kel(p[2]))>12): H.append(f'{a}: uzun {l[:80]}')
        if len(p)==3 and kk(p[1])==kk(p[2]): H.append(f'{a}: aynı hücre {l[:60]}')
    elif l.startswith('v ') and a:
        p=[z.strip() for z in l[2:].split('::')]
        if len(p)!=3 or p[1] not in a.split('|'): H.append(f'{a}: v biçimi {l[:80]}'); continue
        J[a]['v']={'s':p[0],'d':p[1],'n':p[2]}
        for i in a.split('|'):
            for w in re.findall(r'\w{5,}',kk(L[i]['ad'])):
                if w[:max(5,int(len(w)*.75))] in kk(p[0]): H.append(f'{a}: olay terimi ele veriyor ({w})')
for a,v in J.items():
    if not 2<=len(v['t'])<=6: H.append(f"{a}: {len(v['t'])} satır")
    if 'v' not in v: H.append(f'{a}: mini olay yok')
    if '—' in json.dumps(v,ensure_ascii=False): H.append(f'{a}: uzun çizgi')
print(len(J),'çift; eksik',sorted(C-set(J))[:10],'· doğru cevap ilk/ikinci:',sum(v.get('v',{}).get('d')==a.split('|')[0] for a,v in J.items()),sum(v.get('v',{}).get('d')==a.split('|')[1] for a,v in J.items())); print('\n'.join(H) or 'hata yok')
if '--kuru' not in sys.argv: J={**(json.load(open(K+'/kiyas.json')) if os.path.exists(K+'/kiyas.json') else {}),**J}; json.dump(J,   # var olanlar durur
  open(K+'/kiyas.json','w'),ensure_ascii=False,indent=1,sort_keys=True)
