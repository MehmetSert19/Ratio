# Orijinal şemadaki kutuları bulur (kenarlık/dolgu bileşenleri) → x,y,w,h, iç renk, kenar rengi. Tanım yazarken ölçü için.
# Kullanım: python3 arac/sema/kutubul.py <id> [ölçek]
import sys
from PIL import Image
import numpy as np
from scipy import ndimage
id=sys.argv[1]; im=np.array(Image.open(f'{__file__.rsplit("/",1)[0]}/orijinal/{id}.webp').convert('RGB')).astype(int)
bg=np.median(im.reshape(-1,3),axis=0)
diff=np.abs(im-bg).sum(2)>40
lab,n=ndimage.label(diff)
out=[]
for i,sl in enumerate(ndimage.find_objects(lab)):
    h=sl[0].stop-sl[0].start; w=sl[1].stop-sl[1].start
    if w<40 or h<20: continue
    sub=im[sl]; c=sub[h//2, 3:w-3]
    edge=im[sl[0].start+h//2, sl[1].start+1]
    inner=im[sl[0].start+3, sl[1].start+w//2]
    out.append((sl[0].start,sl[1].start,w,h,'#%02x%02x%02x'%tuple(edge),'#%02x%02x%02x'%tuple(inner)))
for y,x,w,h,e,f in sorted(out): print(f'x={x} y={y} w={w} h={h} kenar={e} ic={f}')
print('zemin','#%02x%02x%02x'%tuple(int(v) for v in bg), 'boyut',im.shape[1],im.shape[0])
