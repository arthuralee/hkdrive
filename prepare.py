from shapely.geometry import box,LineString,Point,Polygon
import shapely as shp,random,json,re,math,collections
from shapely.ops import polygonize,unary_union
random.seed(329)
d=json.load(open('raw.json'))
frame=box(-6000,-2900,9250,10800)
shore=unary_union([LineString(p) for i,t,p in d if t.get('natural')=='coastline']+[frame.boundary])
polys=list(polygonize(shore))
hk=next(g for g in polys if g.contains(Point(0,3650)))
kow=next(g for g in polys if g.contains(Point(0,0)))
ap=next(g for g in polys if g.contains(Point(-1500,8000)))
area=box(-1150,-2380,1950,1930).intersection(kow.buffer(20)).union(hk.union(ap).buffer(18).intersection(box(-5550,1630,8550,10500))).union(box(-1150,6880,-750,7480))
land=hk.union(ap).union(kow.intersection(box(-1610,-2800,2400,2210))).simplify(.3)
shp.prepare(area)
shp.prepare(land)
features=json.load(open('features.json'))
bridges=[];tracks=[]
def num(s,val):
 m=re.match(r'^\d+(?:\.\d+)?',s or '')
 return float(m.group()) if m else val
def pts(seq):
 return [[round(x,2),round(y,2)] for x,y in seq]
def many(g):
 if g.geom_type=='Polygon':
  if not g.is_empty and g.area>.04:yield g
 elif hasattr(g,'geoms'):
  for f in g.geoms:yield from many(f)
def rings(g):
 return [pts(r.coords[:-1]) for r in [g.exterior,*g.interiors]]
roads=[];parks=[];blocks=[]
for i,t,p in d:
 k=t.get('highway','')
 if t.get('railway')=='tram' and t.get('service') not in ('yard','siding','spur'):
  tracks.append(dict(p=p,reverse=t.get('railway:preferred_direction')=='backward'))
 if k in ('footway','pedestrian') and t.get('bridge') in ('yes','viaduct','covered') and not t.get('indoor') and area.contains(Point(p[0])):
  bridges.append(dict(p=p,covered=t.get('covered',''),width=num(t.get('width'),3.7),name=t.get('name:en','')))
 tunnel=t.get('name:en')=='Cross-Harbour Tunnel' and t.get('tunnel')=='yes'
 approach=p[0][1]>4030 or 900<p[0][0]<1600 and (200<p[0][1]<1200 or 2700<p[0][1]<3400) and k in ('primary','trunk','trunk_link','primary_link')

 if k in ('primary','secondary','tertiary','primary_link','secondary_link','tertiary_link','residential','unclassified','living_street','service','trunk','trunk_link'):
  if not tunnel and (t.get('access') in ['private','no'] or t.get('motor_vehicle')=='no' or t.get('area')=='yes' or t.get('tunnel') in ['yes','building_passage'] or t.get('location')=='underground' or t.get('service') in ('parking_aisle','driveway','drive-through','alley') or (k=='service' and 'name' not in t)):continue
  # This pass paints ground polygons. The next pass reads the full extract
  # again in tools/flyovers.py to fit all connected bridges and ramp nodes.
  if not (tunnel or approach) and t.get('bridge') in ('yes','viaduct'):continue
  if t.get('oneway')=='-1':p=p[::-1]
  one=t.get('oneway') in ['yes','1','-1','true'] or t.get('junction')=='roundabout'
  lanes=max(1,min(6,int(num(t.get('lanes'),(2 if k in ('primary','trunk','secondary') else 1) if one else (4 if k in ('primary','trunk') else 2)))))
  w=round(max(3.6,min(22,num(t.get('width'),lanes*(3.3 if k in ['primary','trunk','secondary'] else 3.12)+.44))),2)
  line=LineString(p)
  if not tunnel and t.get('name:en')!='Ap Lei Chau Bridge' and not area.intersects(line):continue
  for l in ([line] if tunnel or t.get('name:en')=='Ap Lei Chau Bridge' or area.contains(line) else shp.get_parts(line.intersection(area))):
   if l.length<.3:continue
   en=t.get('name:en',re.sub('^[^A-Za-z]+','',t.get('name','')))
   zh=t.get('name:zh',re.sub('[ A-Za-z0-9].*$','',t.get('name','')))
   roads.append(dict(id=i,p=pts(l.coords),tunnel=tunnel,one=one,w=w,kind=k,lanes=lanes,name=en or zh,en=en,zh=zh))
 if len(p)<4 or p[0]!=p[-1]:continue
 if t.get('leisure') in ('park','garden','pitch','playground') or t.get('natural') in ('wood','grassland') or t.get('landuse')=='grass':
  parks.append(Polygon(p).buffer(0))
 if t.get('building') and t['building'] not in ('roof','construction','no','bridge','carport','train_station','shelter') and t.get('location')!='underground' and num(t.get('min_height'),0)<3:
  g=Polygon(p).buffer(0)
  if not land.intersects(g) or g.area<13:continue
  tp=t['building']
  h=num(t.get('height'),num(t.get('building:levels'),0)*3.25)
  if not h:h=random.uniform(5,13) if g.area<72 or tp in ['toilets','service','church','pavilion','grandstand','school'] else random.uniform(16,48)
  blocks.append((g,round(max(3,h),1),t.get('name:en',t.get('name','')),tp))
# filter disconnected fragments
nodes=collections.defaultdict(set)
for j,r in enumerate(roads):
 for pos in r['p']:nodes[tuple(pos)].add(j)
queue=[next(j for j,r in enumerate(roads) if r['name']==name) for name in ['Nathan Road','Hennessy Road','Cross-Harbour Tunnel','Aberdeen Main Road','Chai Wan Road','Main Street, Ap Lei Chau','Stanley Main Street'] if any(r['name']==name for r in roads)];seen=set(queue)
while queue:
 j=queue.pop()
 for p in roads[j]['p']:
  for k in nodes[tuple(p)]-seen:seen.add(k);queue.append(k)
roads=[r for j,r in enumerate(roads) if j in seen]
print(len(roads),len(blocks),sum(LineString(r['p']).length for r in roads)/1000)
points={tuple(p) for r in roads for p in r['p']}
signals=[p for p in features['signals'] if tuple(p) in points]
exits=[v for v in features['exits'] if area.contains(Point(v['x'],v['z']))]
for v in exits:
 station=min(features['stations'],key=lambda s:math.hypot(v['x']-s['x'],v['z']-s['z']))
 if math.hypot(v['x']-station['x'],v['z']-station['z'])<440:v['name']=station['name']
busStops=[v for v in features['busStops'] if area.contains(Point(v['x'],v['z']))]
extra=dict(signals=signals,tracks=tracks,tramStops=features['tramStops'],bridges=bridges,exits=exits,busStops=busStops)
print('extras',{k:len(v) for k,v in extra.items()},flush=True)
buildings=[dict(p=pts(f.exterior.coords[:-1]),h=h,name=name,type=tp) for g,h,name,tp in blocks for f in many(g)]

asphalt=unary_union([LineString(r['p']).buffer(r['w']/2,quad_segs=4) for r in roads if not r['tunnel']]+[LineString(r['p']).buffer(1.5,quad_segs=3) for r in tracks]).simplify(.07)
print('buffered',flush=True)
clearance=asphalt.buffer(.27,quad_segs=2)
shp.prepare(clearance)
buildings=[]
for g,h,name,tp in blocks:
 if clearance.intersects(g):g=g.difference(clearance)
 for f in many(g.simplify(.32)):
  if f.area>12:buildings.append(dict(p=pts(f.exterior.coords[:-1]),h=h,name=name,type=tp))
print("buildings ready",flush=True)
green=unary_union([g.simplify(1) for g in parks if g.area>20 and land.intersects(g)]).intersection(land).difference(asphalt).simplify(.45)
sidewalk=land.difference(asphalt)
chunks=[]
def tiles(x,z,w,h,gs):
 if not any(not g.is_empty for g in gs[:2]):return
 if w==h==1:
  chunks.append([x,z,*[[rings(v) for v in many(g)] for g in gs]])
  return
 if w>h:
  parts=[(x,z,w//2,h),(x+200*(w//2),z,w-w//2,h)]
 else:
  parts=[(x,z,w,h//2),(x,z+200*(h//2),w,h-h//2)]
 for a,b,c,e in parts:
  tile=box(a,b,a+c*200,b+e*200)
  tiles(a,b,c,e,[tile.intersection(g) for g in gs])
tiles(-5600,-2800,74,68,[sidewalk,asphalt,green])
print(len(chunks),'tiles',flush=True)
trees=[]
bs=shp.STRtree([Polygon(b['p']) for b in buildings])
reserved=asphalt.buffer(.81)
shp.prepare(reserved)
for f in many(green):
 x,y,X,Y=f.bounds
 for i in range(min(300,int(f.area/92))):
  p=Point(random.uniform(x,X),random.uniform(y,Y))
  if f.contains(p) and not len(bs.query(p.buffer(1),predicate='intersects')):trees.append([round(p.x,1),round(p.y,1)])
for r in roads:
 if r['tunnel']:continue
 l=LineString(r['p'])
 for side in [-1,1]:
  for n in range(random.randrange(4,26),int(l.length),random.randrange(15,31)):
   p=l.interpolate(n);q=l.interpolate(n+.3)
   ang=math.atan2(q.y-p.y,q.x-p.x)+side*math.pi*.5
   rad=r['w']/2+2.6
   v=Point(p.x+math.cos(ang)*rad,p.y+math.sin(ang)*rad)
   if not reserved.contains(v) and not len(bs.query(v.buffer(2),predicate='intersects')):trees.append([round(v.x,1),round(v.y,1)])
print(len(trees),len(buildings))
import osmium
bans=[]
ids={r['id'] for r in roads}
for rel in osmium.FileProcessor('hk.pbf',osmium.osm.RELATION):
 rule=rel.tags.get('restriction')
 if not rule:continue
 m={a.role:a.ref for a in rel.members}
 if m.get('from') in ids and m.get('to') in ids and m['from']!=m['to']:bans.append([m['from'],m['to'],rule])
print('restrictions',len(bans))
json.dump(dict(roads=roads,buildings=buildings,chunks=chunks,trees=trees,bans=bans,**extra),open('data.json','w'),separators=(',',':'),ensure_ascii=False)
