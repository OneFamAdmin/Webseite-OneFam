#!/usr/bin/env python3
# Shop vorher/nachher vergleichen — angelegt am 05.12.2026 beim Aufraeumen der Code-Snippets.
#
# WOZU: Vor und nach jedem Eingriff im Shop (Snippet loeschen, deaktivieren, aendern) dieselben
# Adressen ausgeloggt abrufen und Status, Laenge und Pruefsumme festhalten. Zwei Laeufe lassen sich
# danach Zeile fuer Zeile vergleichen. Gemessen wird, was onefam.ch wirklich braucht: Katalog
# (Uebersicht, jedes Produkt in vier Sprachen, Kategorien), Warteliste, Store API, die 20 Rechtstexte,
# die Umleitungen von Snippet 118, robots.txt und ein paar Seiten von onefam.ch.
#
# AUFRUF:  python3 tools/shop-vergleich-messen.py vorher.json
#          ... Eingriff ...
#          python3 tools/shop-vergleich-messen.py nachher.json
#
# ZWEI FALLEN, beide am 05.12.2026 gemessen:
# 1. Jede Katalog-Antwort traegt das Feld "stand" (Bauzeit) und wird 10 Minuten gespeichert
#    (Snippet 114). Die Pruefsumme "sha" aendert sich deshalb von selbst. Belastbar ist bei
#    JSON-Antworten nur "ohne_stand".
# 2. Seiten von onefam.ch unterscheiden sich bei jedem Abruf (gleiche Laenge, andere Pruefsumme).
#    Dort zaehlen Status und Laenge.
#
# Die Sprachangabe im Cookie "ofl" ist dieselbe, die onefam.ch selbst mitschickt (lib/shop/katalog.ts).
import urllib.request, urllib.error, hashlib, json, sys, concurrent.futures as cf
SHOP='https://shop.onefam.ch'; NEU='https://onefam.ch'
class Kein(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*a,**k): return None
op=urllib.request.build_opener(Kein)
def hole(url,cookie=None):
    h={'User-Agent':'Mozilla/5.0 (Macintosh) Messung'}
    if cookie: h['Cookie']=cookie
    try:
        r=op.open(urllib.request.Request(url,headers=h),timeout=40); b=r.read(); return r.status,b,r.headers.get('Location','')
    except urllib.error.HTTPError as e:
        b=e.read() if e.fp else b''; return e.code,b,e.headers.get('Location','')
    except Exception as e:
        return -1,str(e).encode(),''
st,b,_=hole(SHOP+'/wp-json/onefam/v1/katalog')
idx=json.loads(b) if st==200 else {}
def slugs(o,acc):
    if isinstance(o,dict):
        if 'slug' in o and isinstance(o['slug'],str): acc.add(o['slug'])
        for v in o.values(): slugs(v,acc)
    elif isinstance(o,list):
        for v in o: slugs(v,acc)
alle=set(); slugs(idx,alle)
ziele=[('katalog',SHOP+'/wp-json/onefam/v1/katalog',None)]
for s in sorted(alle):
    for l in ('de','en','fr','es'):
        ziele.append((f'produkt:{s}:{l}',f'{SHOP}/wp-json/onefam/v1/katalog/{s}?lang={l}',f'ofl={l}'))
for k in ('albania','argentina','onefam-logo','andorra'):
    for l in ('de','fr'):
        ziele.append((f'kategorie:{k}:{l}',f'{SHOP}/wp-json/onefam/v1/katalog/kategorie/{k}?lang={l}',f'ofl={l}'))
ziele.append(('warteliste-zahl',SHOP+'/wp-json/onefam/v1/waitlist/count?country=Albania',None))
ziele.append(('store-cart',SHOP+'/wp-json/wc/store/v1/cart',None))
ziele.append(('store-produkte',SHOP+'/wp-json/wc/store/v1/products?per_page=5',None))
for r in ('terms-of-service','refund-policy','shipping-policy','privacy-policy','legal-notice'):
    for l in ('','de/','fr/','es/'):
        ziele.append((f'recht:{l}{r}',f'{SHOP}/{l}{r}/',None))
for pth in ('','de/','de/albania/','shop-by-country/','warenkorb/','kasse/','produkt/','brazil/','about-us/'):
    ziele.append((f'umleitung:/{pth}',f'{SHOP}/{pth}',None))
ziele.append(('robots',SHOP+'/robots.txt',None))
for pth in ('shop-by-country','de/shop-by-country','de/widerruf','de/shop/albania','fr/shop-by-country'):
    ziele.append((f'neu:/{pth}',f'{NEU}/{pth}',None))
def eins(z):
    n,u,c=z; st,b,loc=hole(u,c)
    kern=''
    try:
        o=json.loads(b)
        def ohne(x):
            if isinstance(x,dict): return {k:ohne(v) for k,v in x.items() if k!='stand'}
            if isinstance(x,list): return [ohne(v) for v in x]
            return x
        kern=hashlib.sha256(json.dumps(ohne(o),sort_keys=True,ensure_ascii=False).encode()).hexdigest()[:16]
    except Exception: pass
    return n,{'status':st,'bytes':len(b),'sha':hashlib.sha256(b).hexdigest()[:16],'ziel':loc,'ohne_stand':kern}
with cf.ThreadPoolExecutor(6) as ex: erg=dict(ex.map(eins,ziele))
json.dump(erg,open(sys.argv[1],'w'),indent=1,ensure_ascii=False)
from collections import Counter
print('Ziele:',len(erg),'| Slugs im Katalog:',len(alle))
print('Status:',dict(Counter(v['status'] for v in erg.values())))
for n,v in erg.items():
    if not n.startswith('produkt:'): print(f"{n:<34} {v['status']} {v['bytes']:>8} {v['sha']} {v['ziel']}")
