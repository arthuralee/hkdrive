from shapely.geometry import box,LineString,Point,Polygon
import shapely as shp,random,json,re,math,collections
from shapely.ops import polygonize,unary_union
random.seed(329)
d=json.load(open('raw.json'))
area=box(-1150,-2380,1450,2000)
frame=area.buffer(410,join_style=2)
shore=unary_union([LineString(p) for i,t,p in d if t.get('natural')=='coastline']+[frame.boundary])
land=max((g for g in polygonize(shore) if g.contains(Point(0,0))),key=lambda g:g.area)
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
 if k in ('primary','secondary','tertiary','primary_link','secondary_link','tertiary_link','residential','unclassified','living_street','service','trunk','trunk_link'):
  if t.get('access') in ['private','no'] or t.get('motor_vehicle')=='no' or t.get('area')=='yes' or t.get('tunnel') in ['yes','building_passage'] or t.get('bridge') in ['yes','viaduct'] or t.get('location')=='underground' or t.get('service') in ('parking_aisle','driveway','drive-through','alley') or (k=='service' and 'name' not in t):continue
  if t.get('oneway')=='-1':p=p[::-1]
  one=t.get('oneway') in ['yes','1','-1','true'] or t.get('junction')=='roundabout'
  lanes=max(1,min(6,int(num(t.get('lanes'),(2 if k in ('primary','trunk','secondary') else 1) if one else (4 if k in ('primary','trunk') else 2)))))
  w=round(max(3.6,min(22,num(t.get('width'),lanes*(3.3 if k in ['primary','trunk','secondary'] else 3.12)+.44))),2)
  for l in shp.get_parts(LineString(p).intersection(area)):
   if l.length<.3:continue
   en=t.get('name:en',re.sub('^[^A-Za-z]+','',t.get('name','')))
   zh=t.get('name:zh',re.sub('[ A-Za-z0-9].*$','',t.get('name','')))
   roads.append(dict(id=i,p=pts(l.coords),one=one,w=w,kind=k,lanes=lanes,name=en or zh,en=en,zh=zh))
 if len(p)<4 or p[0]!=p[-1]:continue
 if t.get('leisure') in ('park','garden','pitch','playground') or t.get('natural') in ('wood','grassland') or t.get('landuse')=='grass':
  parks.append(Polygon(p).buffer(0))
 if t.get('building') and t['building'] not in ('roof','construction','no','bridge','carport','train_station','shelter') and t.get('location')!='underground' and num(t.get('min_height'),0)<3:
  g=Polygon(p).buffer(0)
  if not g.intersects(frame) or g.area<13:continue
  tp=t['building']
  h=num(t.get('height'),num(t.get('building:levels'),0)*3.25)
  if not h:h=random.uniform(5,13) if g.area<72 or tp in ['toilets','service','church','pavilion','grandstand','school'] else random.uniform(16,48)
  blocks.append((g,round(max(3,h),1),t.get('name:en',t.get('name','')),tp))
# filter disconnected fragments
nodes=collections.defaultdict(set)
for j,r in enumerate(roads):
 for pos in r['p']:nodes[tuple(pos)].add(j)
queue=[next(j for j,r in enumerate(roads) if r['name']=='Nathan Road')];seen=set(queue)
while queue:
 j=queue.pop()
 for p in roads[j]['p']:
  for k in nodes[tuple(p)]-seen:seen.add(k);queue.append(k)
roads=[r for j,r in enumerate(roads) if j in seen]
print(len(roads),len(blocks),sum(LineString(r['p']).length for r in roads)/1000)
asphalt=unary_union([LineString(r['p']).buffer(r['w']/2,quad_segs=4) for r in roads]).simplify(.07)
clearance=asphalt.buffer(.27,quad_segs=2)
shp.prepare(clearance)
buildings=[]
for g,h,name,tp in blocks:
 if clearance.intersects(g):g=g.difference(clearance)
 for f in many(g.simplify(.32)):
  if f.area>12:buildings.append(dict(p=pts(f.exterior.coords[:-1]),h=h,name=name,type=tp))
green=unary_union(parks).intersection(land).difference(asphalt.buffer(.8)).simplify(.32)
sidewalk=land.difference(asphalt)
chunks=[]
for x in range(-1600,2000,200):
 for z in range(-2800,2400,200):
  b=box(x,z,x+200,z+200)
  s=[rings(g) for g in many(b.intersection(sidewalk))]
  a=[rings(g) for g in many(b.intersection(asphalt))]
  gr=[rings(g) for g in many(b.intersection(green))]
  if a or s:chunks.append([x,z,s,a,gr])
trees=[]
bs=shp.STRtree([Polygon(b['p']) for b in buildings])
reserved=asphalt.buffer(.81)
shp.prepare(reserved)
for f in many(green):
 x,y,X,Y=f.bounds
 for i in range(int(f.area/105)):
  p=Point(random.uniform(x,X),random.uniform(y,Y))
  if f.contains(p) and not len(bs.query(p.buffer(1),predicate='intersects')):trees.append([round(p.x,1),round(p.y,1)])
for r in roads:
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
json.dump(dict(roads=roads,buildings=buildings,chunks=chunks,trees=trees,bans=bans),open('data.json','w'),separators=(',',':'),ensure_ascii=False)
