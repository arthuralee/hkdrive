"""Build elevated links from the raw OSM extract, then fit continuous vertical profiles.
Run after tamar.py from the project root. Covered ground roads stay in the terrain mesh.
"""
import json,math,gzip,collections,heapq
import numpy as np,scipy.sparse as sp,osqp
from shapely.geometry import LineString,box,Polygon,Point
from shapely import STRtree
from shapely.ops import unary_union
d=json.load(open('data.json'))
raw=json.load(open('raw.json'))
grid=np.frombuffer(gzip.open('terrain.bin').read(),'<i2').reshape(1401,1521)*.02
def floor(p):
 x,z=p;u,v=(x+5800)/10,(z+3000)/10;i,j=int(u),int(v)
 x,z=u-i,v-j
 return grid[j,i]*(1-max(x,z))+grid[j+1,i+1]*min(x,z)+grid[j+1,i]*max(0,z-x)+grid[j,i+1]*max(0,x-z)
def key(p):return tuple(p)
old={r['id']:r for r in d['roads']}
area=box(-1150,-2380,1950,1930).union(box(-5550,1630,8550,10500))
cand=[];adj=collections.defaultdict(list)
for i,t,pts in raw:
 k=t.get('highway','')
 if k.split('_link')[0] not in ('trunk','motorway','primary','secondary','tertiary','residential','unclassified','living_street','road','service'):continue
 if t.get('access') in ['private','no'] or t.get('motor_vehicle')=='no' or t.get('area')=='yes' or t.get('tunnel') in ['yes','building_passage'] or t.get('location')=='underground':continue
 if k=='service' and ('name' not in t or t.get('service') in ('parking_aisle','driveway','drive-through','alley')):continue
 bridge=t.get('bridge') not in (None,'no') and t.get('name:en')!='Ap Lei Chau Bridge'
 layer=int(t.get('layer','1') if t.get('layer','1').lstrip('-').isnumeric() else 1)
 if i in old:
  if bridge:old[i]['deck']=max(1,layer)
  continue
 if not area.covers(LineString(pts)):continue
 if t.get('oneway')=='-1':pts=pts[::-1]
 one=t.get('oneway') in ('yes','1','-1','true') or t.get('junction')=='roundabout' or k=='motorway'
 n=t.get('lanes','');n=int(n) if n.isnumeric() else 1 if k.endswith('_link') else 2 if one else 4 if k in ('primary','trunk') else 2
 n=max(1,min(n,6));en=t.get('name:en','');zh=t.get('name:zh',t.get('name','').split(' ')[0])
 r=dict(id=i,p=pts,one=one,kind=k,lanes=n,w=round(n*3.3+.44,2),en=en,zh=zh,name=en or zh,tunnel=False)
 if bridge:r['deck']=max(1,layer)
 for p in pts:adj[key(p)].append(len(cand))
 cand.append(r)
nodes={key(p) for r in d['roads'] for p in r['p']}
todo=list(nodes.intersection(adj));seen=set()
while todo:
 for j in adj.pop(todo.pop(),[]):
  if j in seen:continue
  seen.add(j);todo.extend(key(p) for p in cand[j]['p'])
# Only restore components with a mapped bridge or their attached links.
new=[cand[i] for i in sorted(seen)]
d['roads'].extend(new)
rs=d['roads']
import sys
if len(sys.argv)>1:
 from terrain import sample,build
 source=sys.argv[1]
 rawgrid=np.load(source) if source.endswith(".npy") else sample(source)
 fitted=build(rawgrid,rs)
 open("terrain.bin","wb").write(gzip.compress(fitted.tobytes(),mtime=0))
 grid=fitted*.02
print('added',len(new),'new decks',sum('deck' in r for r in new),'all decks',sum('deck' in r for r in rs),flush=True)
# Let a bridge continue down the adjoining ramp to a usable grade at street level.
surface=collections.defaultdict(list)
for r in rs:
 if not r.get('deck') and not r['tunnel']:
  for p in r['p']:surface[key(p)].append(r)
endpoints={key(p) for r in rs if 'deck' in r for p in (r['p'][0],r['p'][-1])}
for p in endpoints:
 walked=0
 while walked<60 and len(surface[p])<=2:
  branches=[r for r in surface[p] if not r.get('deck')]
  if len(branches)!=1:break
  r=branches[0]
  if p not in (key(r['p'][0]),key(r['p'][-1])) or any(len(surface[key(q)])>1 for q in r['p'][1:-1]):break
  dist=LineString(r['p']).length
  if dist>140 or (dist+walked>105 and walked>27):break
  r.update(deck=1,ramp=True)
  walked+=dist;p=key(r['p'][-1] if p==key(r['p'][0]) else r['p'][0])
  if p in endpoints:break
# Extend the vertical fit through short hillside spans and branching
# approaches. The short bridge tags alone leave insufficient climbing room.
extensions={85392426,156335535,42293388,451889075,25604861,89063273}
for r in rs:
 if r['id'] in extensions:r.update(deck=1,ramp=True)
ground=[r for r in rs if not r.get('deck') and not r['tunnel']]
fixed={key(p) for r in ground for p in r['p']}
decks=[r for r in rs if r.get("deck")]
edges=[];graph=collections.defaultdict(list);points={};layers=[];arcs=[]
def node(q):return points.setdefault(key(q),len(points))
for r in decks:
 a=r['p'][0];pts=[a]
 for b in r['p'][1:]:
  n=math.ceil(math.dist(a,b)/9)
  for j in range(1,n+1):
   q=b if j==n else [round(x+(y-x)*j/n,3) for x,y in zip(a,b)]
   l=math.dist(pts[-1],q)
   if not l:continue
   i,h=node(pts[-1]),node(q);graph[i].append((h,l));graph[h].append((i,l))
   edges.append((i,h,l));layers.append(r['deck']);arcs.append(r);pts.append(q)
  a=b
 r['p']=pts
P=list(points);N=len(P);base=np.array([floor(q) for q in P])
fixednodes=[i for i,q in enumerate(P) if q in fixed];dist=np.full(N,1.e5);queue=[]
for i in fixednodes:dist[i]=0;heapq.heappush(queue,(0,i))
while queue:
 l,i=heapq.heappop(queue)
 if l>dist[i]:continue
 for h,dl in graph[i]:
  if dist[h]>l+dl:dist[h]=l+dl;heapq.heappush(queue,(l+dl,h))
lines=[LineString(r['p']) for r in ground];index=STRtree(lines)
decklines=[LineString([P[i],P[j]]) for i,j,l in edges];cross=STRtree(decklines)
# Approximate heights, shared exactly at every road node. Densely constrain road crossings.
target=np.minimum(6.65,dist*.092)
A=[];B=[];C=[];rhs=[];weight=[]
def loss(vals,y,w):
 for i,v in vals:A.append(len(rhs));B.append(i);C.append(v)
 rhs.append(y);weight.append(w)
for i,q in enumerate(P):
 loss([(i,1)],base[i]+target[i],.8)
 if len(graph[i])==2:
  (a,l),(b,m)=graph[i]
  loss([(i,1),(a,-m/(l+m)),(b,-l/(l+m))],0,90)
for ix,(i,j,l) in enumerate(edges):
 loss([(i,1),(j,-1)],0,12/l)
 if arcs[ix].get('ramp'):continue
 line=decklines[ix]
 for k in index.query(line.buffer(4)):
  if lines[k].distance(line)>ground[k]['w']/2+1:continue
  for a in [i,j]:
   if dist[a]>14:loss([(a,1)],base[a]+6.85,8)
 for k in cross.query(line,predicate='crosses'):
  if layers[ix]<=layers[k]:continue
  a,b,_=edges[k]
  loss([(i,.5),(j,.5),(a,-.5),(b,-.5)],6.55,95)
# Fit clearances at the actual intersection (including the approach under
# Garden Road). Weights allow the most constrained slopes to take precedence.
for ix,(i,j,l) in enumerate(edges):
 way=arcs[ix]['id']
 if way in extensions:
  for a in (i,j):loss([(a,1)],base[a],4)
 if way not in {42293389,85392422,85460142,89063267}:continue
 line=decklines[ix]
 for k in index.query(line,predicate="crosses"):
  point=line.intersection(lines[k])
  if point.geom_type!="Point":continue
  t=line.project(point)/l
  loss([(i,1-t),(j,t)],floor((point.x,point.y))+6.45,150)
 if way==42293389:
  for k in cross.query(line,predicate="crosses"):
   if arcs[k]["id"]!=85243293:continue
   point=line.intersection(decklines[k])
   a,b,m=edges[k];t=line.project(point)/l;v=decklines[k].project(point)/m
   loss([(i,1-t),(j,t),(a,v-1),(b,-v)],6.45,200)
D=sp.csc_matrix((C,(A,B)),shape=(len(rhs),N))
S=D.T@sp.diags(weight)
E=sp.csc_matrix(([1,-1]*len(edges),(np.repeat(np.arange(len(edges)),2),[k for i,j,l in edges for k in (i,j)])),shape=(len(edges),N))
diff=abs(E@base)
limit=np.maximum(diff+.001,[l*(.148 if base[i]>22 else .113) for i,j,l in edges])
lo=base.copy();hi=base+24;hi[fixednodes]=base[fixednodes]
model=osqp.OSQP();model.setup(P=sp.triu(S@D,format='csc'),q=-S@np.array(rhs),A=sp.vstack([sp.eye(N),E],format='csc'),l=np.r_[lo,-limit],u=np.r_[hi,limit],verbose=False,eps_abs=.0002,eps_rel=.00001,max_iter=30000)
sol=model.solve();print(sol.info.status,len(decks),N,len(fixednodes),flush=True)
assert sol.info.status.startswith('solved')
for r in decks:r['y']=[round(float(sol.x[node(p)]),3) for p in r['p']]
for r in decks:
 if r['en'] in ['Harcourt Road Flyover','Magazine Gap Road','Cotton Tree Drive','Robinson Road','Garden Road']:
  print(r['id'],r['en'],r['y'][0],r['y'][-1],round(max(y-floor(q) for q,y in zip(r['p'],r['y'])),2))
# Omit generated vegetation and clip generic building footprints only where they intersect a deck.
span=unary_union([LineString(r['p']).buffer(r['w']/2+.85,quad_segs=2) for r in decks])
import shapely as shp
shp.prepare(span)
d['trees']=[p for p in d['trees'] if not span.contains(Point(p))]
cleared=[]
for b in d['buildings']:
 g=Polygon(b['p'])
 if not span.intersects(g):cleared.append(b);continue
 for bit in shp.get_parts(g.buffer(0).difference(span)):
  if bit.geom_type=='Polygon' and bit.area>=12:cleared.append(dict(b,p=[[round(x,2),round(z,2)] for x,z in list(bit.exterior.coords)[:-1]]))
d['buildings']=cleared
print('ground additions',len([r for r in new if not r.get('deck')]))
json.dump(d,open('data.json','w'),separators=(',',':'),ensure_ascii=False)
