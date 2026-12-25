import osmium, json
data=[]
for w in osmium.FileProcessor('hk.pbf').with_locations().with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)):
 if not w.nodes or not w.nodes[0].location.valid():continue
 a=w.nodes[0]
 if not (114.12<a.lon<114.23 and 22.25<a.lat<22.37):continue
 t=dict(w.tags)
 if not (any(k in t for k in ('highway','building','leisure','landuse','natural','water','place','railway'))): continue
 p=[(round((n.lon-114.17)*103034,2),round((22.31-n.lat)*110740,2)) for n in w.nodes if n.location.valid()]
 if len(p)<2: continue
 if t.get('natural')!='coastline' and not any(-2100<x<2350 and -3000<z<2100 for x,z in p):continue
 data.append([w.id,t,p])
json.dump(data,open('raw.json','w'),ensure_ascii=False)
print(len(data))
