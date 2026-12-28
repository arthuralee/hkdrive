"""Regenerate tiled surfaces and simplified OSM buildings after regional-roads and regional-land."""
from shapely import LineString,Polygon,Point,box,STRtree,unary_union,make_valid,intersection,difference
from collections import defaultdict
from pathlib import Path
import gzip,json,math,os,re,sys,time,multiprocessing as mp

def parts(g):
 if g.is_empty:return
 if g.geom_type=='Polygon':
  if g.area>.08:yield g
 elif hasattr(g,'geoms'):
  for h in g.geoms:yield from parts(h)
def pts(ring):
 out=[]
 for x,z in list(ring.coords)[:-1]:
  p=[round(x,2),round(z,2)]
  if not out or p!=out[-1]:out.append(p)
 return out
def encode(g):
 result=[]
 for p in parts(g):
  rings=[pts(r) for r in [p.exterior,*p.interiors]]
  if len(rings[0])>=3:result.append([r for r in rings if len(r)>=3])
 return result
def decode(polys):
 ps=[make_valid(Polygon(v[0],v[1:])) for v in polys]
 return unary_union([p for g in ps for p in parts(g)]) if ps else Polygon()
def num(s,v):
 m=re.match(r'^\d+(?:\.\d+)?',s or '')
 return float(m.group()) if m else v
dump=lambda data:json.dumps(data,ensure_ascii=False,separators=(',',':')).encode()
def packed(name,data):
 Path('regional/'+name+'.bin').write_bytes(gzip.compress(dump(data),compresslevel=7,mtime=0))

roads=json.load(open('../regions.json'))['roads']
lines=[LineString(r['p']) for r in roads]
surface=[l.buffer(r['w']/2,quad_segs=3,join_style='mitre',mitre_limit=1.5).simplify(.08) for l,r in zip(lines,roads) if not r.get('bridge') and not r.get('covered')]
index=STRtree(surface)
def makeBuildings():
 built=[];walks=[]
 tree=STRtree(lines)
 core=box(-1610,-2800,2400,2210)
 for line in open('../region-ways.ndjson'):
  i,t,p=json.loads(line)
  x,z=p[0]
  if -1610<x<2400 and -2800<z<2210 or -5550<x<8550 and z>1700 and z<10500:continue
  tp=t.get('building')
  if not tp or tp in ('roof','no','construction','shelter','carport','bridge','ruins','hut') or t.get('location')=='underground' or num(t.get('min_height'),0)>3 or len(p)<4 or p[0]!=p[-1]:continue
  shape=Polygon(p)
  if shape.area<24 or shape.area>400000:continue
  h=num(t.get('height'),num(t.get('building:levels'),0)*3.15)
  if not h:
   h=(7+i%4 if tp in ('house','terrace','detached','garage','service','semidetached_house') or shape.area<130 else 48+i%56 if tp in ('apartments','residential') else 12+i%14 if tp in ('industrial','school','retail','warehouse','church','commercial') else 11+i%27)
  if h<15 and shape.area<200 and not len(tree.query(shape,predicate='dwithin',distance=150)):continue
  if not shape.is_valid:shape=shape.buffer(0)
  near=index.query(shape,predicate='dwithin',distance=.55)
  if len(near):shape=shape.difference(unary_union([surface[j] for j in near]).buffer(.55,quad_segs=1))
  if core.intersects(shape):shape=shape.difference(core)
  for g in parts(shape.simplify(.65)):
   if g.area<21 or g.area<shape.area*.12:continue
   pts0=[[round(x,1),round(z,1)] for x,z in list(g.exterior.coords)[:-1]]
   if len(set(map(tuple,pts0)))<3:continue
   built.append([pts0,round(max(3.5,min(h,490)),1),tp,t.get('name:en','')])
 print('buildings',len(built),flush=True)
 packed('regional-buildings',built)

if __name__=='__main__' and '--buildings' in sys.argv:
 makeBuildings();sys.exit()
def target(chunk):
 x,z,land,green=chunk
 page=box(x,z,x+400,z+400)
 near=index.query(page,predicate='intersects')
 if not land and not green and not len(near):return []
 walk=decode(land);grass=decode(green)
 asphalt=unary_union([surface[i] for i in near]).simplify(.095).intersection(page)
 if not asphalt.is_empty:
  strip=asphalt.buffer(1.85,quad_segs=2).intersection(grass)
  grass=grass.difference(strip)
  walk=walk.union(strip).difference(asphalt)
 result=[]
 for X in (x,x+200):
  for Z in (z,z+200):
   tile=box(X,Z,X+200,Z+200)
   a=asphalt.intersection(tile)
   w=walk.intersection(tile)
   g=grass.intersection(tile)
   if w.is_empty and a.is_empty and g.is_empty:continue
   if (X,Z) in base:
    _,_,ow,oa,og=base[X,Z]
    a,w,g=[unary_union(list(parts(v))) if v.area else Polygon() for v in (a,w,g)]
    other=decode(oa)
    a=other.union(a)
    g=decode(og).union(g).difference(a)
    w=decode(ow).union(w).difference(a).difference(g)
   row=[X,Z,encode(w),encode(a),encode(g)]
   if any(row[2:]):result.append(row)
 return result
if __name__=='__main__':
 while not Path('../land.json').exists():time.sleep(2)
 land=json.load(open('../land.json'))
 base={(c[0],c[1]):c for c in json.load(open('data.json'))['chunks']}
 jobs={(x,z):[x,z,w,g] for x,z,w,g in land['terrain']}
 for shape in surface:
  x,z,X,Z=shape.bounds
  for i in range(math.floor(x/400),math.floor(X/400)+1):
   for j in range(math.floor(z/400),math.floor(Z/400)+1):
    jobs.setdefault((i*400,j*400),[i*400,j*400,[],[]])
 print('pages',len(jobs),flush=True)
 packed('regional-land',land['regionalLand'])
 entries=[];buffers=[bytearray()]
 with mp.get_context('fork').Pool(4) as pool:
  for i,rows in enumerate(pool.imap(target,jobs.values(),chunksize=12)):
   if not i%1000:print(i,len(entries),len(buffers[-1]),flush=True)
   for row in rows:
    raw=gzip.compress(dump(row),compresslevel=4,mtime=0)
    if len(buffers[-1])+len(raw)>12*1024**2:buffers.append(bytearray())
    entries.append([row[0],row[1],len(buffers)-1,len(buffers[-1]),len(raw)])
    buffers[-1].extend(raw)
 for i,b in enumerate(buffers):Path('regional/surface-'+str(i)+'.bin').write_bytes(b)
 print('tiles',len(entries),sum(map(len,buffers)),flush=True)
 packed('regional-tiles',dict(count=len(buffers),entries=entries))
