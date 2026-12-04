# Genera dades/espais.js a partir de les respostes JSON de l API d Open Data BCN (datastore_search_sql).
# Us: python3 genera_espais.py parcs.json refugis.json espais.js
import json,sys
parcs=json.loads(json.load(open(sys.argv[1]))['rawHtml'])['result']['records']
refs=json.loads(json.load(open(sys.argv[2]))['rawHtml'])['result']['records']
out=sys.argv[3]
def neteja_horari(t):
    t=(t or '').replace('\xa0',' ').strip()
    for w in ['PeríodeDiesHores','DiesHores']:
        if t.startswith(w): t=t[len(w):]
    return t
def adreca(x):
    a=(x.get('c') or '').strip(); n=(x.get('n') or '').strip()
    return f"{a}, {n}" if a and n else a
def tipus_refugi(nom):
    l=nom.lower()
    if l.startswith('museu'): return 'refugi-interior'
    if any(w in l for w in ('pati','parc ','jardí','jardins','plaça','espai verd')): return 'refugi-exterior'
    return 'refugi-interior'
items=[];vistos=set()
for x in parcs:
    k=(x['name'],x['la'],x['lo'])
    if k in vistos: continue
    vistos.add(k)
    items.append(dict(nom=x['name'],tipus='parc',d=int(x['d']),districte=x['dn'],barri=x['b'],adreca=adreca(x),lat=float(x['la']),lon=float(x['lo'])))
for x in refs:
    k=(x['name'],x['la'],x['lo'])
    if k in vistos: continue
    vistos.add(k)
    items.append(dict(nom=x['name'],tipus=tipus_refugi(x['name']),d=int(x['d']),districte=x['dn'],barri=x['b'],adreca=adreca(x),lat=float(x['la']),lon=float(x['lo']),horari=neteja_horari(x.get('t'))))
import collections
print(len(items),collections.Counter(i['tipus'] for i in items))
with open(out,'w') as f:
    f.write("/*\n  Dades d'Open Data BCN (llicència CC BY 4.0), descarregades el 04/12/2026:\n  - Parcs i jardins de la ciutat de Barcelona (culturailleure-parcsjardins)\n  - Xarxa de refugis climàtics a la ciutat de Barcelona (xarxa-refugis-climatics)\n  Fitxer generat a partir dels originals: un objecte per espai, amb només els camps que fa servir la web.\n  Es guarda com a .js (i no .json) perquè la web funcioni també obrint els fitxers en local (file://).\n*/\n")
    f.write("const DATA_DESCARREGA = \"2026-12-04\";\n")
    f.write("const ESPAIS = [\n")
    f.write(",\n".join("  "+json.dumps(i,ensure_ascii=False) for i in items))
    f.write("\n];\n")
