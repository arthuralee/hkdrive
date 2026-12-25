import json,math
d=json.load(open('data.json'))
f=json.load(open('features.json'))
d['tramStops']=f['tramStops']
stations=f['stations']
for i,t,p in json.load(open('raw.json')):
 if t.get('railway')=='station' and t.get('name:en'):stations.append(dict(x=sum(a[0] for a in p)/len(p),z=sum(a[1] for a in p)/len(p),name=t['name:en']))
print([s['name']for s in stations])
for v in d['exits']:
 station=min(stations,key=lambda s:math.hypot(v['x']-s['x'],v['z']-s['z']))
 if math.hypot(v['x']-station['x'],v['z']-station['z'])<500:v['name']=station['name']
json.dump(d,open('data.json','w'),separators=(',',':'),ensure_ascii=False)
from shapely.geometry import LineString,Polygon,box,Point
from shapely.ops import unary_union
from shapely import STRtree,get_parts
from shapely.affinity import rotate
import math
d['paint']=[]
paths=[LineString(r['p']) for r in d['roads'] if not r['tunnel']]
radii=[r['w']/2 for r in d['roads'] if not r['tunnel']]
index=STRtree(paths)
for i,t,p in json.load(open('raw.json')):
 if t.get('footway')!='crossing' or t.get('crossing') not in ['traffic_signals','pedestrian_signals','zebra','controlled'] or t.get('bridge') or t.get('tunnel'):continue
 x,z=p[0];full=p[0]==p[-1]
 if not full and 1480<x<1530 and 3290<z<3340:continue
 path=LineString(p)
 if path.length<2:continue
 if full:
  shape=Polygon(p).buffer(0);ang=-35
  if z>3309:ang=-37
  # bands run in the direction in which pedestrians walk
  ang=-54
 else:
  ids=index.query(path.buffer(10))
  if not len(ids):continue
  a,b=path.coords[0],path.coords[-1]
  ang=math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))
  road=unary_union([paths[j].buffer(max(1,radii[j]-.26)) for j in ids])
  width=2.0 if 1200<x<1750 and 3100<z<3550 or abs(x)<300 and z<1900 else 1.55
  shape=path.buffer(width,cap_style=2).intersection(road)
 if shape.is_empty:continue
 origin=(x,z);flat=rotate(shape,-ang,origin=origin)
 xmin,ymin,xmax,ymax=flat.bounds;pitch=.84
 for j in range(max(1,round((ymax-ymin)/pitch))):
  strip=box(xmin-1,ymin+.12+j*pitch,xmax+1,ymin+.6+j*pitch)
  for g in get_parts(rotate(flat.intersection(strip),ang,origin=origin)):
   if g.area<.14 or g.geom_type!='Polygon':continue
   d['paint'].append([int(t.get('crossing')=='zebra'),[[round(x,2),round(y,2)] for x,y in list(g.exterior.coords)[:-1]]])
print(len(d['paint']),'crossing stripes')
json.dump(d,open('data.json','w'),separators=(',',':'),ensure_ascii=False)
