import json,osmium,sys
d=json.load(open('data.json'));points={tuple(p) for r in d['roads'] for p in r['p']}
s=[]
for n in osmium.FileProcessor(sys.argv[1],osmium.osm.NODE).with_filter(osmium.filter.TagFilter(('highway','traffic_signals'))):
 p=(round((n.lon-114.17)*103034,2),round((22.31-n.lat)*110740,2))
 if p in points:s.append(p)
print('signals',len(s))
d['signals']=s
json.dump(d,open('data.json','w'),separators=(',',':'),ensure_ascii=False)
