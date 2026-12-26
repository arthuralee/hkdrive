"""Extract named retail locations for matching to street-facing units."""
import json
import re
from collections import Counter
import osmium

records = []
used = set()
amenities = {'restaurant','cafe','fast_food','bar','pub','bank','clinic','pharmacy','ice_cream','food_court','dentist','post_office','cinema','doctors','currency_exchange','veterinary','arts_centre'}


def add(p, t):
    kind = t.get('shop') or t.get('amenity')
    if not kind or kind in ('vacant','no','mall','closed') or not (t.get('shop') or kind in amenities):
        return
    if t.get('level') not in (None,'0','G','G/F','ground','0;1') or t.get('location')=='underground':
        return
    x = round((sum(v.lon for v in p)/len(p)-114.17)*103034,1)
    z = round((22.31-sum(v.lat for v in p)/len(p))*110740,1)
    if not -5500<x<9200 or not -2800<z<10500:
        return
    local = t.get('name','').strip()
    en = t.get('name:en','').strip()
    zh = t.get('name:zh-Hant',t.get('name:zh','')).strip()
    if not zh:
        zh = ''.join(re.findall(r'[\u3400-\u9fff]+',local))
    if not en:
        en = re.sub(r'[\u3400-\u9fff]+','',local).strip(' -/()（）')
    if not en and not zh:
        return
    key = (round(x/6),round(z/6),zh or en)
    if key not in used:
        records.append([x,z,en[:70],zh[:26],kind])
        used.add(key)


for o in osmium.FileProcessor('hk.pbf').with_locations().with_filter(osmium.filter.KeyFilter('shop','amenity')):
    if o.is_node():
        add([o.location],o.tags)
    elif o.is_way() and len(o.nodes)>3 and o.is_closed():
        p = [n.location for n in o.nodes if n.location.valid()]
        if p:
            add(p[:-1] or p,o.tags)

with open('shop-records.js','w') as out:
    out.write('// Named premises from OpenStreetMap contributors, ODbL 1.0. See tools/shops.py.\nexport const shopRecords=')
    json.dump(records,out,ensure_ascii=False,separators=(',',':'))
    out.write('\n')
print(len(records),Counter(r[4] for r in records).most_common(15))
