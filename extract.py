import osmium,json
data=[]
def pos(n):return [round((n.lon-114.17)*103034,2),round((22.31-n.lat)*110740,2)]
for w in osmium.FileProcessor('hk.pbf').with_locations().with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)):
 if not w.nodes or not w.nodes[0].location.valid():continue
 a=w.nodes[0]
 if not (114.08<a.lon<114.28 and 22.18<a.lat<22.37):continue
 t=dict(w.tags)
 if not any(k in t for k in ('highway','building','leisure','landuse','natural','water','place','railway')): continue
 p=[pos(n) for n in w.nodes if n.location.valid()]
 if len(p)<2:continue
 if t.get('natural')!='coastline' and not any((-2100<x<2600 and -3000<z<2300) or (-5800<x<9000 and 1750<z<10600) for x,z in p):continue
 data.append([w.id,t,p])
json.dump(data,open('raw.json','w'),ensure_ascii=False)
print(len(data),flush=True)
extras={'busStops':[],'exits':[],'signals':[],'tramStops':[],'stations':[]}
for n in osmium.FileProcessor('hk.pbf',osmium.osm.NODE).with_filter(osmium.filter.TagFilter(('highway','traffic_signals'),('highway','bus_stop'),('railway','subway_entrance'),('railway','tram_stop'),('railway','station'))):
 x,z=pos(n);t=dict(n.tags)
 if not -5700<x<8750 or not -2600<z<10500: continue
 k=t.get('railway')
 name=t.get('name:en',t.get('name',''))
 if k=='subway_entrance':extras['exits'].append(dict(x=x,z=z,name=name,ref=t.get('ref','')))
 elif k=='tram_stop':extras['tramStops'].append([x,z,name,t.get('name:zh','')])
 elif k=='station':extras['stations'].append(dict(x=x,z=z,name=name,operator=t.get('operator',''),shelter=t.get('shelter','')))
 elif t.get('highway')=='bus_stop':extras['busStops'].append(dict(x=x,z=z,name=name,operator=t.get('operator',''),shelter=t.get('shelter','')))
 elif t.get('highway')=='traffic_signals':extras['signals'].append([x,z])
json.dump(extras,open('features.json','w'),ensure_ascii=False)
print({k:len(v) for k,v in extras.items()})
