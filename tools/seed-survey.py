"""Cache individual building ranges near the mapped photo stops and spawn points."""
from sheets import *
import gzip,shapely as S
from collections import defaultdict
views=json.load(open('../views.json'))
bs=json.load(open('data.json'))['buildings']
bs.extend(dict(p=p,h=h) for p,h,*_ in json.load(gzip.open('regional/regional-buildings.bin')))
groups=defaultdict(list)
for k,b in enumerate(bs):
 if b['h']<6:continue
 p=S.Polygon(b['p'])
 if 40<p.area<9500:
  x,z=p.bounds[::2],p.bounds[1::2]
  x,z=sum(x)/2,sum(z)/2
  groups[sheet(x,z)].append([k,x,z,p.area,b['h']])
def seeds(row):
 road,x,z,heading,*_=row
 s=sheet(x,z)
 if not (cache/(s+'.json')).exists():return []
 by=directory(s);good=[]
 for id,(lo,hi) in by.items():
  if not 85000<hi-lo<2850000:continue
  a,b=world(800000+int(id[1:6]),800000+int(id[6:11]))
  r=math.radians(heading);dx,dz=a-x,b-z
  d=math.hypot(dx,dz);along=math.sin(r)*dx-math.cos(r)*dz
  if d>180:continue
  for k,X,Z,area,h in groups[s]:
   drift=math.hypot(a-X,b-Z)
   if drift>min(3.6,.7+area**.5*.079):continue
   score=(d+9+drift*8)*(1+.88*(1-along/max(1,d))) / (min(1400,area)**.3*min(65,h)**.25)
   good.append([score,id,s,lo,hi,k,a,b,road])
 return sorted(good)
def get(item):
 _,id,s,lo,hi,*_=item
 file=cache/(id+'.part')
 if file.exists():return
 try:
  dat=fetch(s,lo,hi-1)
  assert dat[:4]==b'PK\003\004' and len(dat)==hi-lo
  file.write_bytes(dat)
  print('ok',s,id,len(dat),flush=True)
 except Exception as e:print('failed',s,id,type(e).__name__,flush=True)
items={}
with ThreadPoolExecutor(5) as pool:
 for v in views:
  if not (cache/(sheet(*v[1:3])+'.json')).exists():continue
  for q in seeds(v):
   if q[1] in items:continue
   items[q[1]]=q;pool.submit(get,q)
   if sum(t[-1]==q[-1] for t in items.values())>=3:break
json.dump(items,open('../seeds.json','w'))
