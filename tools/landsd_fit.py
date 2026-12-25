"""Fit selected LandsD heights and ramp joins to the game's 10 m terrain.
Run once on the output of approaches.py. Road and terrain units are metres.
"""
import numpy as np,scipy.sparse as sp,osqp,shapely as sh
from scipy.spatial import cKDTree
import csv,json,gzip,math
from collections import defaultdict

d=json.load(open('data.json'))
roads=d['roads']
raw=np.frombuffer(gzip.open('terrain.bin').read(),'<i2').reshape(1401,1521)*.02
sample=defaultdict(dict)
for r in csv.DictReader(open('tools/landsd.csv')):
 sample[int(r['way'])][int(r['vertex'])]=(float(r['x']),float(r['z']),float(r['height_m']))
coords=np.array([p[:2] for rows in sample.values() for p in rows.values()])
query=cKDTree(coords)
gx,gz=np.meshgrid(np.arange(1521)*10-5800,np.arange(1401)*10-3000)
mask=query.query(np.column_stack((gx.ravel(),gz.ravel())),distance_upper_bound=185)[0].reshape(raw.shape)<185
mask |= (gx+1260)**2+(gz-3960)**2 < 325**2
ix=np.full(raw.shape,-1,dtype=int)
ix[mask]=np.arange(mask.sum())
offsets=raw[mask].tolist()
def cell(j,i):return ix[j,i]
def terrain(x,z):
 u,v=(x+5800)/10,(z+3000)/10
 i,j=int(u),int(v)
 u-=i;v-=j
 p=[(j,i,1-max(u,v)),(j+1,i+1,min(u,v)),(j+1,i,v-u) if v>u else (j,i+1,u-v)]
 return [(cell(a,b),w)for a,b,w in p],sum(w*raw[a,b]for a,b,w in p)
def neg(v):return [(k,-w) for k,w in v]
def scale(v,s):return [(k,s*w)for k,w in v]
losses=[];bounds=[]
def loss(coeff,t,w):losses.append((scale(coeff,w),t*w))
def bound(coeff,a,b):bounds.append((coeff,a,b))
# Solve displacements instead of absolute heights, so unchanged areas stay fixed.
for j,i in zip(*np.where(mask)):
 k=cell(j,i)
 loss([(k,1)],0,.23)
 bound([(k,1)],max(-18,1.35-raw[j,i]),10)
 for dj,di in [(1,0),(0,1)]:
  n=cell(j+dj,i+di);b=cell(j-dj,i-di)
  loss([(k,1),(n,-1)],0,1.6)
  loss([(k,2),(n,-1),(b,-1)],0,4)
  if n<0 or b<0:bound([(k,1)],0,0)
  slope=raw[j,i]-raw[j+dj,i+di]
  lim=max(abs(slope),2.15 if gz[j,i]>3770 else 1.44)
  bound([(k,1),(n,-1)],-lim-slope,lim-slope)

fixed=set();nodes={};adj=defaultdict(list);segments=[];lines=[];controls={}
for r in roads:
 if r['tunnel']:continue
 if not r.get('deck'):fixed.update(map(tuple,r['p']))
 if not any(mask[round((z+3000)/10),round((x+5800)/10)] for x,z in r['p']):continue
 for i,p in enumerate(r['p']):
  x,z=p
  if r.get('deck'):
   if tuple(p) not in nodes:
    nodes[tuple(p)]=len(offsets)
    offsets.append(r['y'][i])
   k=nodes[tuple(p)]
   if i in sample.get(r['id'],{}):
    u,v,y=sample[r['id']][i]
    assert (u,v)==(x,z)
    controls[k]=y
   if i:
    a=nodes[tuple(r['p'][i-1])]
    length=math.dist(p,r['p'][i-1])
    adj[a].append((k,length));adj[k].append((a,length))
    dy=offsets[k]-offsets[a]
    limit=max(.166*length,abs(dy))
    bound([(k,1),(a,-1)],-limit-dy,limit-dy)
    loss([(k,1),(a,-1)],0,.65)
  if i:
   lines.append(sh.LineString([r['p'][i-1],p]))
   segments.append((r,i))
# Fit both wheel tracks at each mapped deck-to-street seam. Crossfall
# on the hillside can otherwise leave a step beside a matching centreline.
for r,j in segments:
 if not r.get('deck') or r['id'] not in sample and r['en']!='Magazine Gap Road':continue
 a,b=r['p'][j-1:j+1]
 length=math.dist(a,b)
 for pt in (a,b):
  if tuple(pt) not in fixed:continue
  k=nodes[tuple(pt)]
  for side in (-.36,.36):
   spread=side*r['w']/length
   u,h=terrain(pt[0]+spread*(b[1]-a[1]),pt[1]-spread*(b[0]-a[0]))
   loss([(k,1)]+neg(u),h-offsets[k],27)
for p,k in nodes.items():
 v,f=terrain(*p)
 diff=offsets[k]-f
 if p in fixed:bound([(k,1)]+neg(v),-diff,-diff)
 else:bound([(k,1)]+neg(v),-diff,30-diff)
 if all(h<0 for h,w in v):bound([(k,1)],0,0)
 if k in controls:
  loss([(k,1)],controls[k]-offsets[k],96)
 else:
  loss([(k,1)]+neg(v),0,1.5)
 if len(adj[k])==2:
  (a,l),(b,m)=adj[k]
  loss([(k,1),(a,-m/(l+m)),(b,-l/(l+m))],(offsets[a]*m+offsets[b]*l)/(l+m)-offsets[k],7)
# Maintain the vertical order where unconnected centrelines cross.
def section(i,pt):
 r,j=segments[i]
 if not r.get('deck'):return terrain(pt.x,pt.y)
 a,b=(nodes[tuple(p)]for p in r['p'][j-1:j+1])
 t=lines[i].project(pt,normalized=True)
 return [(a,1-t),(b,t)],offsets[a]*(1-t)+offsets[b]*t
# Keep the road grade within range even on steep hillsides.
for i,(r,j) in enumerate(segments):
 if r.get("deck") or lines[i].centroid.y<3750:continue
 a,b=r["p"][j-1:j+1];l=math.dist(a,b)
 for t in np.arange(0,l,3):
  u,h=terrain(*(np.array(a)+(np.array(b)-a)*(t-2)/l))
  v,g=terrain(*(np.array(a)+(np.array(b)-a)*(t+2)/l))
  lim=max(.66,abs(h-g))
  bound(u+neg(v),-lim-(h-g),lim-(h-g))
tree=sh.STRtree(lines)
for i,(r,j) in enumerate(segments):
 if not r.get('deck'):continue
 for h in tree.query(lines[i],predicate='crosses'):
  s=segments[h][0]
  if s is r or s.get('deck') and h<i:continue
  p=lines[i].intersection(lines[h])
  u,a=section(i,p);v,b=section(h,p)
  if a<b:u,v,a,b=v,u,b,a
  bound(u+neg(v),min(4.65,a-b)-(a-b),30)
def matrix(rows):
 i=[];j=[];c=[]
 for l,(v,*_) in enumerate(rows):
  for k,w in v:
   if k>=0:i.append(l);j.append(k);c.append(w)
 return sp.csc_matrix((c,(i,j)),shape=(len(rows),len(offsets)))
A=matrix(losses);B=matrix(bounds)
solver=osqp.OSQP()
solver.setup(P=sp.triu(A.T@A,format='csc'),q=-A.T@np.array([x[1]for x in losses]),A=B,l=np.array([x[1] for x in bounds]),u=np.array([x[2] for x in bounds]),verbose=False,eps_abs=.0005,eps_rel=.00002,max_iter=15000)
result=solver.solve()
print('LandsD fit',len(offsets),result.info.status,result.info.iter,flush=True)
assert result.info.status.startswith('solved')
delta=result.x
raw[mask]+=delta[:mask.sum()]
errors=[]
for r in roads:
 if not r.get('deck'):continue
 for i,p in enumerate(r['p']):
  k=nodes.get(tuple(p))
  if k is None:continue
  r['y'][i]=round(float(offsets[k]+delta[k]),3)
  if i in sample.get(r['id'],{}):
   e=abs(r['y'][i]-controls[k])
   errors.append(e)
   if e>.2:print('deviation',r['id'],i,round(e,2),p)
print('samples',len(errors),'unique vertices',len(controls),'p50/95/100',np.percentile(errors,[50,95,100]))
assert len(errors)==sum(map(len,sample.values()))
open('terrain.bin','wb').write(gzip.compress(np.rint(raw*50).astype('<i2').tobytes(),mtime=0))
json.dump(d,open('data.json','w'),separators=(',',':'),ensure_ascii=False)
