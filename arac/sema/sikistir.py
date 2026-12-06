# svgo sonrası ek sıkıştırma: xlink:href→href, ardışık aynı dolgulu <use>'ları tek <g fill> altında toplar
import re,sys
p=sys.argv[1]; s=open(p).read()
s=s.replace('xlink:href=','href=').replace(' xmlns:xlink="http://www.w3.org/1999/xlink"','')
def grupla(m):
    run=m.group(0); uses=re.findall(r'<use ([^>]*?) fill="([^"]+)"/>',run)
    out=[];i=0
    while i<len(uses):
        f=uses[i][1]; j=i
        while j<len(uses) and uses[j][1]==f: j+=1
        if j-i>1: out.append(f'<g fill="{f}">'+''.join(f'<use {a}/>' for a,_ in uses[i:j])+'</g>')
        else: out.append(f'<use {uses[i][0]} fill="{f}"/>')
        i=j
    return ''.join(out)
s=re.sub(r'(?:<use [^>]*? fill="[^"]+"/>)+',grupla,s)
open(p,'w').write(s)
