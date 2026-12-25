"""Restore both short OSM covered road links at Tamar after enrich.py."""
from shapely.geometry import Polygon,LineString,box
from shapely.ops import unary_union
import json
d=json.load(open('data.json'))
new=[]
for id,t,p in json.load(open('raw.json')):
 if id not in (142227296,142227298): continue
 assert t['name:en']=='Lung Wo Road'
 if not any(r['id']==id for r in d['roads']):
  new.append(dict(id=id,p=p,tunnel=False,one=True,w=7.04,kind=t['highway'],lanes=2,name='Lung Wo Road',en='Lung Wo Road',zh='龍和道',covered=True))
def pieces(g):
 if g.is_empty:return
 if g.geom_type=='Polygon':
  if g.area>.04:yield [[[round(x,2),round(y,2)] for x,y in r.coords[:-1]] for r in [g.exterior,*g.interiors]]
 elif hasattr(g,'geoms'):
  for p in g.geoms:yield from pieces(p)
if new:
 d['roads'].extend(new)
 deck=unary_union([LineString(r['p']).buffer(3.52,quad_segs=4) for r in new])
 for tile in d['chunks']:
  x,z=tile[:2]
  area=deck.intersection(box(x,z,x+200,z+200))
  if area.is_empty:continue
  for k in (2,3,4):
   g=unary_union([Polygon(r[0],r[1:]).buffer(0) for r in tile[k]])
   tile[k]=list(pieces(g.union(area) if k==3 else g.difference(area)))
 # Keep pedestrian ramps and the park deck free of procedurally placed trunks.
 d['trees']=[[x,z] for x,z in d['trees'] if not (-526<x<-310 and abs(z-(3063+(x+415)*.104))<16)]
 # Lower two waterfront podiums where building heights were auto-generated.
 for b in d['buildings']:
  x,z=[sum(p)/len(p) for p in zip(*b['p'])]
  if b['name']=='Ferrari / Maserati Showroom' and abs(x-2485)<10:b['h']=6.5
  if 2497<x<2507 and 7939<z<7951 and b['h']==30.6:b['h']=7.5
 json.dump(d,open('data.json','w'),separators=(',',':'),ensure_ascii=False)
