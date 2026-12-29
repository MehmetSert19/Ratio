#!/usr/bin/env python3
"""Madde paneli verisi. Kaynak metinler depoda durmaz: /home/claude/kaynak/kanun/*.txt (Adalet Bakanlığı mevzuat sitesi).
  madde.py ayikla            kanun metinlerini maddelere böler -> /tmp/madde/metin.json
  madde.py tara              kamptaki atıfları sayar        -> /tmp/madde/tarama.json
  madde.py kur               madde.json (öz + metin) + kart bağlarından paket/kamp-madde.json üretir
"""
import json,re,sys,glob,os,collections
KOK=os.path.dirname(os.path.abspath(__file__)); KAY='/home/claude/kaynak/kanun/'; TMP='/tmp/madde/'; os.makedirs(TMP,exist_ok=True)
KANUN={'AY':'2709','TMK':'4721','TBK':'6098','TCK':'5237','İYUK':'2577','CMK':'5271','TTK':'6102','KTK':'2918','PVSK':'2559','MÖHUK':'5718','5393':'5393','5216':'5216','5442':'5442','2911':'2911','2674':'2674'}
ANTL={'BMDHS':'bm_26','BM':'bm_01','VK61':'bm_40','VK63':'bm_16'}
VARS={'anayasa':'AY','deniz':'BMDHS','borclar':'TBK','medeni':'TMK','ceza':'TCK'}   # yalın "m. 4" hangi kanun
AD=r'(Roma Statüsü|UAD Statüsü|UHK 2001|Montrö|AY|Anayasa|TMK|TBK|TCK|İYUK|CMK|TTK|KTK|PVSK|MÖHUK|BMDHS|BM Şartı|BM|5393|5216|5442|2911|2674|Viyana 1961|Viyana 1963|Viyana)'
ESK={'Anayasa':'AY','BM Şartı':'BM','Viyana 1961':'VK61','Viyana 1963':'VK63','Viyana':'VAHS','Roma Statüsü':'RS','UAD Statüsü':'UADS','UHK 2001':'UHK','Montrö':'MONTRÖ'}
VARS_DK={'umumi/d9':'VAHS','umumi/d10':'VAHS','umumi/d11':'AY','umumi/d15':'RS','deniz/d7':'MONTRÖ'}   # durağa göre yalın madde
NUM=r'(\d{1,4}(?:/[A-HJ-UYZ](?![A-Za-zÇĞİÖŞÜçğıöşü]))?)'   # 20/A var; 1/I fıkradır
ANA=re.compile(rf"(?<![\w/]){AD}(?:[’']\w+)?(?:\s*s\.\s*K\.)?\s*(?:md?\.|madde)?\s*{NUM}(?![\d.:%])|(?<![\w.])md?\.\s*{NUM}(?![\d.:])")
DEV=re.compile(r"(?:/[\da-zçğıöşü](?:[-–,.][\da-zçğıöşü])*)?(\s*(?:,|ve|ile|veya|ya da|–|-)\s*)(\d{1,4})(?![\d.:%/]?\d|\s*(?:yıl|ay|gün|saat|kişi|yaş|TL|mil|metre|soru|puan|hafta|dakika))")
# Yalın "md. 12" önündeki cümlede en son anılan anayasa yabancı ya da mülga ise bizim madde değildir (kamp.js mdYabanci ile aynı)
YAB=re.compile(r"(?<!\w)(?:Fransa|Fransız|İspanya|İtalya|Almanya|Alman|Weimar|Belçika|Portekiz|İrlanda|Romanya|İsviçre|Avusturya|ABD|GG|Any\.|\w*Bildirge|1787|1789|1876|1909|1921|1924|1958|1961)|(?<!\w)(Türkiye|1982|1995|2001|2004|2007|2010|2017|TBMM|AYM|AY|[Bb]izde|[Bb]izim)(?!\d)")
CUM=re.compile(r"(?<!\bmd)(?<!\bm)(?<!Any)(?<!\bs)(?<!\bf)[.!?;]\s+")
def yabanci(s,i):
    o=s[max(0,i-200):i]; k=[x.end() for x in CUM.finditer(o)]; L=list(YAB.finditer(o[k[-1]:] if k else o)); return bool(L) and not L[-1][1]
def atif(s,ders='',dk=''):
    for m in ANA.finditer(s):
        ad=m[1]; k=ESK.get(ad,ad) if ad else VARS_DK.get(f'{ders}/{dk}') or VARS.get(ders)
        if not ad:
            on=s[max(0,m.start()-28):m.start()]
            if re.search(r'(s\.\s*K|Kanun|Sözleşme|Statü|Viyana|UHK|Montrö|Şart|taslağ|KKK|TİHV|İHAS|AİHS|Tüzük|Yönetmelik|TTK|HMK|İçtüzük|CMK|DMK|Mecelle|[A-ZÇĞİÖŞÜ]{2,})(?:\.\s*|[^.;]{0,14})$',on): continue
        if not k or not ad and k=='BMDHS' and 'Montrö' in s: continue
        if not ad and k=='AY' and yabanci(s,m.start()): continue
        n=m[2] or m[3]
        if k=='BMDHS' and int(re.match(r'\d+',n)[0])>320: k='TTK'
        if k=='MONTRÖ' and int(re.match(r'\d+',n)[0])>29: k='BMDHS'
        yield k,n
        e=m.end(); on=int(re.match(r'\d+',n)[0])
        while True:
            d=DEV.match(s,e)
            if not d or int(d[2])<=on: break
            on=int(d[2]); yield k,d[2]; e=d.end()
def metin2(o,dk=''):   # (metin, durak): kart ve soru kendi dk'sını taşır
    if isinstance(o,dict):
        dk=(o.get('dk') or dk).split('/')[0] if isinstance(o.get('dk'),str) else dk
        for a,v in o.items():
            if a not in('id','dk','kaynak','svg'): yield from metin2(v,dk)
    elif isinstance(o,list):
        for v in o: yield from metin2(v,dk)
    elif isinstance(o,str): yield o,dk
def metin(o):
    if isinstance(o,dict):
        for a,v in o.items():
            if a not in('id','dk','kaynak','svg'): yield from metin(v)
    elif isinstance(o,list):
        for v in o: yield from metin(v)
    elif isinstance(o,str): yield o
def dip(x):   # satır sonundaki dipnot sayıları
    return re.sub(r'(?<=[).,;:”"a-zçğıöşü…])\d{0,3}(?:\s\d{1,3})*$','',x.strip())
def temizle(L):
    L=[re.sub(r'\((?:Değişik|Ek|Mülga ibare|Mülga cümle|Değişik ibare|Ek ibare|Ek cümle|Değişik cümle)[^)]*?md\.\)\s*','',x) for x in L]
    L=[dip(re.sub(r'\(…\)\s*\d{1,3}(?=\s)','(…)',x)) for x in L]
    L=[re.sub(r'(?<=[a-zçğıöşü][.;])\s?\d{1,3}(?=\s+[A-ZÇĞİÖŞÜ(])','',x) for x in L if x and not re.fullmatch(r'\d{1,3}',x)]
    while len(L)>1 and not re.search(r'[.;,)”"]$',L[-1]) : L.pop()
    while len(L)>1 and re.match(r'^(?:[A-ZÇĞİÖŞÜ]|[IVX]+|\d+|[a-z])[.)]\s*[^.;]{3,90}$',L[-1]) and not re.search(r'[.;,]$',L[-1]): L.pop()
    return L
def ayikla():
    C={}
    for k,no in KANUN.items():
        t=open(KAY+no+'.txt').read(); t=re.sub(r'\r','',t)
        P=[(m.start(),m[1],m.end()) for m in re.finditer(r'(?mi)^[ \t]*madde\s*(\d+(?:/[A-ZÇĞİÖŞÜ])?)\s*[-–—.(]+\s*',t)]
        for i,(b,no2,e) in enumerate(P):
            son=P[i+1][0] if i+1<len(P) else len(t); g=t[e:son]
            on=[x.strip() for x in t[max(0,b-260):b].split('\n') if x.strip()]; bas=re.sub(r'\s*\d+$','',on[-1]) if on else ''
            L=[re.sub(r'\s+',' ',x).strip() for x in g.split('\n')]; L=[x for x in L if x]
            C.setdefault(f'{k} {no2}',{'b':bas,'t':temizle(L)})
    for k,f in ANTL.items():
        t=open(f'/tmp/kanun/bm/{f}.txt',errors='ignore').read().translate(str.maketrans('õÕ','ıI'))
        t=re.sub(r'(?m)^.*(UNIC Turkey|BM Enformasyon Merkezi|BMM İnsan Haklar).*$','',t).replace('\f','\n')
        P=[(m.start(),m[1],m.end()) for m in re.finditer(r'(?mi)^[ \t]*madde\s*:?\s*(\d+)\b\s*[-–—.:]*',t)]
        for i,(b,no2,e) in enumerate(P):
            g=t[e:P[i+1][0] if i+1<len(P) else len(t)]; L=[re.sub(r'\s+',' ',x).strip() for x in re.split(r'\n\s*\n',g)]; L=[y.strip() for x in L if x for y in re.split(r'(?<=[.:;)])\s+(?=\d{1,2}\s?[.-]\s*[A-ZÇĞİÖŞÜ])',re.sub(r'\s*\b[IVX]+\. ?BÖLÜM.*$|\s*KISIM\s+[IVX\d]+\b.*$|\s*(?:ALT )?BÖLÜM\s+[\dA-C]\b.*$','',x)) if y.strip()]
            while len(L)>1 and not re.search(r'[a-zçğıöşü]{3}',L[-1]): L.pop()
            C.setdefault(f'{k} {no2}',{'b':L[0] if L and len(L[0])<110 else '','t':L[1:] if L and len(L[0])<110 else L})
    if os.path.exists(KAY+'uads.json'): C.update(json.load(open(KAY+'uads.json')))
    json.dump(C,open(TMP+'metin.json','w'),ensure_ascii=False,indent=0); return C
SOZ={'VAHS','RS','UHK','MONTRÖ'}   # tam metni yok, yalnız öz
DERS=['medeni','borclar','umumi','idare','roma','ceza','genel-kamu','anayasa','deniz','hukuk-felsefesi','thl','maliye']
DN=collections.defaultdict(collections.Counter)   # Kendini dene sorularında geçiş
def metinler():   # kaynak metin yoksa yayındaki paketten: resmî metinler kaybolmaz
    if os.path.exists(TMP+'metin.json'): return json.load(open(TMP+'metin.json'))
    P=json.load(open(os.path.join(KOK,'..','..','paket','kamp-madde.json')))['m']; return {a:{'b':e.get('b',''),'t':e['t']} for a,e in P.items() if e.get('t')}
def ozler(): return json.load(open(KOK+'/madde.json')) if os.path.exists(KOK+'/madde.json') else {}
def tara():
    M=metinler(); OZ=ozler(); S=collections.defaultdict(collections.Counter); K=collections.defaultdict(list); O=collections.defaultdict(list); yok=collections.Counter(); DN.clear()
    for d in DERS:
        for f in sorted(glob.glob(f'{KOK}/{d}/*.json')):
            j=json.load(open(f)); D0=j['id'] if isinstance(j,dict) and 'tekrar' in j else ''
            for s,q in metin2(j,D0):
                for k,n in atif(s,d,q):
                    a=f'{k} {n}'
                    if a in M or k in SOZ or a in OZ: S[a][d]+=1
                    else: yok[d+': '+a]+=1
            for b in j.get('tekrar',[]) if isinstance(j,dict) else []:
                for x in b.get('kanun') or []:
                    r=list(atif(x['m'],d,D0))
                    if r and len({a for a in r})<=3:
                        for k,n in r: O[f'{k} {n}'].append([d,j['id']+'/'+b['id'],x['m'],x.get('b',''),x['x']])
            if f.endswith('cikmis.json'):
                for c in j['kartlar']:
                    say=collections.Counter(f'{k} {n}' for s,q in metin2(c) for k,n in atif(s,d,q)); hap={f'{k} {n}' for s in c.get('hap',[]) for k,n in atif(s,d,(c.get('dk') or '').split('/')[0])}
                    for a in say: K[a].append([d,c['id'],c.get('ad',''),1 if a in hap else 0])
            for q in (j.get('dene',[]) if isinstance(j,dict) and 'tekrar' in j else []):
                for a in {f'{k} {n}' for s in metin(q) for k,n in atif(s,d,D0)}: DN[d][a]+=1
            if f.endswith('genel.json'):
                for c in j.get('klasik',[]):
                    for a in {f'{k} {n}' for s,q in metin2(c) for k,n in atif(s,d,q)}: K[a].append([d,'klasik:'+c['id'],'',0])
    json.dump({'say':S,'kart':K,'oz':O},open(TMP+'tarama.json','w'),ensure_ascii=False,indent=0)
    return S,K,O,yok
KISA={'AY':['Anayasa','Anayasa'],'TMK':['TMK','Türk Medeni Kanunu'],'TBK':['TBK','Türk Borçlar Kanunu'],'TCK':['TCK','Türk Ceza Kanunu'],'İYUK':['İYUK','İdari Yargılama Usulü Kanunu'],'CMK':['CMK','Ceza Muhakemesi Kanunu'],'TTK':['TTK','Türk Ticaret Kanunu'],'KTK':['KTK','Karayolları Trafik Kanunu'],'PVSK':['PVSK','Polis Vazife ve Salahiyet Kanunu'],'MÖHUK':['MÖHUK','Milletlerarası Özel Hukuk ve Usul Hukuku Kanunu'],'5393':['5393','Belediye Kanunu'],'5216':['5216','Büyükşehir Belediyesi Kanunu'],'5442':['5442','İl İdaresi Kanunu'],'2911':['2911','Toplantı ve Gösteri Yürüyüşleri Kanunu'],'2674':['2674','Karasuları Kanunu'],
'BMDHS':['BMDHS','BM Deniz Hukuku Sözleşmesi'],'BM':['BM Şartı','Birleşmiş Milletler Antlaşması'],'UADS':['UAD Statüsü','Uluslararası Adalet Divanı Statüsü'],'VK61':['Viyana 1961','Diplomatik İlişkiler Hakkında Viyana Sözleşmesi'],'VK63':['Viyana 1963','Konsolosluk İlişkileri Hakkında Viyana Sözleşmesi'],'VAHS':['Viyana','Viyana Andlaşmalar Hukuku Sözleşmesi'],'RS':['Roma Statüsü','Uluslararası Ceza Mahkemesi Roma Statüsü'],'UHK':['UHK 2001','Devletin sorumluluğu maddeleri'],'MONTRÖ':['Montrö','Montrö Boğazlar Sözleşmesi']}
def oku():   # yazi-*.txt -> madde.json
    J={}; uy=[]
    for f in sorted(glob.glob(TMP+'yazi-*.txt')):
        a=None
        for l in open(f):
            l=l.strip()
            if l.startswith('@m '): a=l[3:].strip(); J[a]={}
            elif l.startswith('#uyari'): uy.append(l)
            elif a and re.match(r'(ad|x|p|kar):',l):
                q,v=l.split(':',1); v=v.strip()
                if q=='kar':
                    r=re.match(r'(.+?)\s*::\s*(.+)$',v)
                    if r: J[a]['kar']=[r[1].strip(),[[y.strip() for y in z.split('|')] for z in r[2].split('||')]]
                else: J[a][q]=v
    json.dump(J,open(KOK+'/madde.json','w'),ensure_ascii=False,indent=1,sort_keys=True); return J,uy
def kur(cik=None):
    S,K,O,_=tara(); M=metinler(); J=ozler()
    kel=lambda x:len(re.findall(r'[\w’\'/.]+',x)); hata=[]; kart=collections.defaultdict(set)
    for a,v in K.items():
        for d,i,_a,_h in v: kart[(d,i)].add(a)
    es=collections.defaultdict(collections.Counter)
    for q,v in kart.items():
        for a in v:
            for b in v:
                if a!=b: es[a][b]+=1
    R={}
    for a,c in S.items():
        w=J.get(a,{}); o=O.get(a,[]); m=M.get(a,{}); e={}
        e['b']=w.get('ad') or (o[0][3] if o else '') or re.sub(r'^(?:[A-ZÇĞİÖŞÜ]|[IVX]+|\d+|[a-z])[.)]\s*','',m.get('b','')).rstrip(':')
        if not w.get('ad') and len(e['b'])>90: e['b']=''
        if not w.get('ad') and re.fullmatch(r'(?i)(genel olarak|süresi|koşulları|sebepleri|hükümleri|diğer hükümler|uygulama alanı|kapsamı|konusu|şekli|tanımı?|genel kural|kural|istisnaları|- .*)',e['b'].strip()): e['b']=''
        e['x']=w.get('x') or (max(o,key=lambda z:len(z[4]))[4] if o else '')
        if w.get('p'): e['p']=w['p']
        if w.get('kar'):
            if w['kar'][0] in S or w['kar'][0] in M: e['k']=w['kar']
            else: hata.append(f'{a}: karşı madde yok {w["kar"][0]}')
        t=[]; n=0
        for z in m.get('t',[]):
            if n+len(z)>3600: t.append('…'); break
            t.append(z); n+=len(z)
        if t: e['t']=t
        if not e['x'] and not t: continue
        d={}
        for x in o: d.setdefault(x[0],[]) ; d[x[0]].append(x[1]) if x[1] not in d[x[0]] else None
        for dd in c:
            d.setdefault(dd,[])
        e['d']={k:v[:2] for k,v in sorted(d.items(),key=lambda z:DERS.index(z[0]))}
        s=sorted([x for x in K.get(a,[]) if not x[1].startswith('klasik:')],key=lambda x:-x[3]); 
        if s: e['s']=s[:40]
        y=[[b,n] for b,n in es[a].most_common(8) if n>=3 and n/max(1,len(K[a]))>=.3][:3]
        if y: e['y']=y
        for q,mx in (('x',36),('p',32)):
            if q in e and w and kel(e[q])>mx: hata.append(f'{a}: {q} {kel(e[q])} kelime')
        if '—' in e['x']+e.get('p',''): hata.append(f'{a}: uzun çizgi')
        R[a]=e
    on={}
    for d in DERS:
        c=collections.Counter()
        for a,v in K.items():
            if a in R: 
                n=len({x[1] for x in v if x[0]==d}); 
                n+=DN[d][a]
                if n: c[a]=n
        L=[[a,n] for a,n in c.most_common(10) if n>=2]
        if len(L)>=6: on[d]=L
    cik=cik or os.path.join(KOK,'..','..','paket','kamp-madde.json')
    json.dump({'v':1,'kan':{k:v+([1] if k in KANUN else []) for k,v in KISA.items()},'yalin':VARS,'yalindk':VARS_DK,'m':R,'on':on},open(cik,'w'),ensure_ascii=False,separators=(',',':'))
    return R,on,hata
if __name__=='__main__':
    i=sys.argv[1] if len(sys.argv)>1 else ''
    if i=='ayikla':
        C=ayikla(); print(collections.Counter(a.split()[0] for a in C))
    elif i=='tara':
        S,K,O,yok=tara(); T={a:sum(c.values()) for a,c in S.items()}
        B=[a for a in T if T[a]>=5 or len(K[a])>=2]
        print(len(T),'madde atıf almış;',len(B),'tanesi 5+ geçiyor ya da 2+ kartta; özü olan',sum(a in O for a in B)); print(collections.Counter(a.split()[0] for a in B)); print('metinde yok:',yok.most_common(14))
    elif i=='oku':
        J,uy=oku(); print(len(J),'kayıt'); print('\n'.join(uy))
    elif i=='kur':
        R,on,h=kur(sys.argv[2] if len(sys.argv)>2 else None); print(len(R),'madde; metinli',sum('t' in e for e in R.values()),'özlü',sum(bool(e['x']) for e in R.values()),'püf',sum('p' in e for e in R.values())); print({d:[a for a,_ in v] for d,v in on.items()}); print('hata:',h[:30])
