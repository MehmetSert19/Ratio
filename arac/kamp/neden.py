#!/usr/bin/env python3
"""Test ve sınav testi sorularında şık gerekçelerini (`n`) metin dosyasından yazar.
Kullanım: python3 arac/kamp/neden.py <ders> <dosya.txt> [--kuru]

@s4.q1                      test kimliği . soru kimliği (sinav.json'daki testler de olur)
Neden doğru ya da yanlış.   her şık için bir satır, verideki şık sırasıyla
> …                         isteğe bağlı ikinci satır: yanlış şık hangi soruda doğru olurdu
~ …                         olumsuz soruda doğru cümle nasıl yanlışa çevrilir
= …                         işaretlenen yanlış cümlenin doğru hâli
! …                         doğru şıkta: hoca neyi değiştirirse cevap değişir
. ek cümle                  ilk satırda nokta: verideki ilk gerekçe kalır, varsa ek cümle sonuna gelir
Şıklar ekranda karışır; gerekçede "A şıkkı" gibi harf kullanılmaz."""
import json, os, re, sys
ET = {'>': 'Ne zaman doğru olur:', '~': 'Yanlışa nasıl çevrilir:', '=': 'Doğru hâli:', '!': 'Soru değişirse:'}
KOK = os.path.dirname(os.path.abspath(__file__))

def oku(yol):
    S, q = {}, None
    for i, z in enumerate(open(yol, encoding='utf-8').read().split('\n'), 1):
        z = z.strip()
        if not z or z.startswith('#'): continue
        if z[0] == '@':
            q = z[1:].strip()
            if q in S: sys.exit(f'{i}: {q} iki kez')
            S[q] = []
        elif z[0] in ET and z[1:2] == ' ':
            if not S[q] or '\n' in S[q][-1][1]: sys.exit(f'{i}: {q} ek satırın yeri yanlış')
            S[q][-1] = (z[0], S[q][-1][1] + '\n**' + ET[z[0]] + '** ' + z[2:].strip())
        else: S[q].append(('', z))
    return S

def main():
    ders, yol = sys.argv[1:3]; S = oku(yol); H, U, n = [], [], 0
    for ad in ('genel', 'sinav'):
        f = os.path.join(KOK, ders, ad + '.json')
        if not os.path.exists(f): continue
        ham = open(f, encoding='utf-8').read(); D = json.loads(ham); T = D.get('test') or [] if ad == 'genel' else D; dg = 0
        for t in T:
            for q in t['sorular']:
                k = f"{t['id']}.{q['id']}"; L = S.pop(k, None)
                if L is None: continue
                if len(L) != len(q['o']): H.append(f'{k}: {len(L)} gerekçe, {len(q["o"])} şık'); continue
                ters = bool(re.search(r'yanlış(tır|tir)?\b|değil|olamaz|almaz|yoktur|bulunmaz|sayılmaz|girmez|aranmaz|gerekmez|söylenemez|doğru olmayan|farklıdır', q['s'].split('\n')[-1]))
                for i, (e, x) in enumerate(L):
                    y = f'{k}/{i + 1}'
                    if re.match(r'\.( |\n|$)', x):
                        eski = q['n'][i].split('\n')[0]
                        if i != q['a'] and re.match(r'Doğru( ifade)?:', eski): eski = 'Bu cümle doğru:' + eski.split(':', 1)[1]
                        x = eski + x[1:]; L[i] = (e, x); kal = True
                    else: kal = False
                    if re.search(r'\b[A-E] şıkkı|\b[A-E] seçeneği|—', x): H.append(y + ': şık harfi ya da uzun çizgi')
                    if x.count('“') != x.count('”') or x.count('**') % 2: H.append(y + ': tırnak ya da kalın kapanmamış')
                    if i == q['a']:
                        if not kal and not re.match(r'Doğru|İşaretlenecek', x): H.append(y + ': doğru şık "Doğru" ya da "İşaretlenecek" ile başlar')
                        if e in ('>', '~'): H.append(y + ': doğru şıkta = ya da ! kullanılır')
                        if not kal and x.startswith('İşaretlenecek') != ters: U.append(f'{y}: kök {"olumsuz" if ters else "olumlu"} görünüyor')
                    else:
                        if re.match(r'Doğru[.:]', x) or e in ('=', '!'): H.append(y + ': yanlış şık doğru gibi yazılmış')
                        if not e: U.append(y + ': ikinci satır yok')
                    if len(x.split()) > 75: U.append(f'{y}: {len(x.split())} kelime')
                q['n'] = [x for _, x in L]; dg += 1
        n += dg
        if dg and not H and '--kuru' not in sys.argv: open(f, 'w', encoding='utf-8').write(json.dumps(D, ensure_ascii=False, indent=1) + ('\n' if ham.endswith('\n') else ''))
    H += [f'{k}: böyle bir soru yok' for k in S]
    print('\n'.join(['HATA ' + h for h in H] + ['uyarı ' + u for u in U])); print(f'{ders}: {n} soru, {len(H)} hata, {len(U)} uyarı')
    sys.exit(1 if H else 0)
main()
