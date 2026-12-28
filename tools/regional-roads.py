"""Extract additional connected public motor roads from the same HK OSM snapshot.
Run from the checkout with python tools/regional-roads.py ../../hk.pbf
Intermediate files are written to the parent directory.
"""
import osmium,sys,json,math,collections,re
from shapely.geometry import LineString,Point
from shapely.ops import substring
from pathlib import Path
base=json.load(open('data.json'))
old={r['id']:r for r in base['roads']}
def xy(n):return (round((n.lon-114.17)*103034,2),round((22.31-n.lat)*110740,2))
def num(s,v):
 m=re.match(r'^\d+(?:\.\d+)?',s or '')
 return float(m.group()) if m else v
def island(x,z):
 return -5550<x<8550 and z>max(1700, (2220 if x<2150 else (2370 if x>4800 else 1690))) and z<10500
def core(x,z):return -1150<x<1950 and -2380<z<1930 or island(x,z)
def border(p):return p[0] in (-1150,1950) or p[1] in (-2380,1930)
kinds='motorway trunk primary secondary tertiary residential unclassified living_street service road'.split()
roads=[];features=[];ban=[];signals=[];stops=[]
cache=Path('../region-ways.ndjson')
if not cache.exists():
 with cache.open('w') as out:
  for w in osmium.FileProcessor(sys.argv[1]).with_locations().with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)):
   if len(w.nodes)<2:continue
   k=w.tags.get('highway')
   if not (k or 'building' in w.tags or 'building:part' in w.tags or 'railway' in w.tags):continue
   pts=[xy(n) for n in w.nodes if n.location.valid()]
   if len(pts)<2:continue
   out.write(json.dumps([w.id,dict(w.tags),pts],ensure_ascii=False,separators=(',',':'))+'\n')
for line in cache.open():
 i,t,p=json.loads(line)
 k=t.get('highway','');kind=k.split('_link')[0]
 if kind not in kinds:continue
 if t.get('area')=='yes' or t.get('access') in ('private','no','military') or t.get('motor_vehicle') in ('no','private') or t.get('motorcar')=='no' or t.get('vehicle')=='no' or t.get('service') in ('driveway','parking_aisle','drive-through','emergency_access','alley') or t.get('indoor')=='yes':continue
 if k=='service' and not (t.get('name') or t.get('ref') or t.get('bridge')=='yes' or t.get('tunnel')=='yes'):continue
 if t.get('oneway')=='-1':p.reverse()
 one=t.get('oneway') in ('yes','1','-1','true') or t.get('junction') in ('circular','roundabout') or kind=='motorway' and t.get('oneway')!='no'
 major=kind in ('trunk','motorway','primary')
 lanes=max(1,min(7,int(num(t.get('lanes'),1 if k.endswith('_link') else (2 if major or kind=='secondary' else 1) if one else 4 if major else 2))))
 width=round(max(3.5,min(26,num(t.get('width'),lanes*(3.4 if major else 3.16)+.44))),2)
 en=t.get('name:en',re.sub('^[^A-Za-z]+','',t.get('name','')))
 zh=t.get('name:zh',re.sub('[ A-Za-z0-9].*$','',t.get('name','')))
 tunnel=t.get('tunnel') in ('yes','underpass') or t.get('location')=='underground'
 bridge=t.get('bridge','no') not in ('no','false','0') or num(t.get('layer'),0)>0 and not tunnel
 parts=[]
 if i in old:
  r=old[i]
  if not any(border(q) for q in [r['p'][0],r['p'][-1]]):continue
  geom=LineString(p)
  for q in [r['p'][0],r['p'][-1]]:
   if not border(q):continue
   pt=Point(q);d=geom.project(pt)
   if geom.distance(pt)>.03:continue
   for a,b in [(0,d),(d,geom.length)]:
    if b-a<.15:continue
    seg=substring(geom,a,b)
    if core(*seg.interpolate(.5,normalized=True).coords[0]):continue
    part=list(map(list,seg.coords));part[0 if a else -1]=q;parts.append(part)
  bridge=bool(r.get('deck'))
 elif not all(core(x,z) for x,z in p):
  parts=[p]
 for part in parts:
  pts=[]
  for x,z in part:
   if pts and math.dist(pts[-1],(x,z))<.04:continue
   pts.append([x,z])
  if len(pts)<2:continue
  row=dict(id=i,p=pts,kind=k,en=en,zh=zh,name=en or zh,one=one,w=width,lanes=lanes,regional=True,tunnel=False)
  if tunnel:row.update(covered=True)
  elif bridge:row.update(bridge=True,layer=max(1,min(6,int(num(t.get('layer'),1)))))
  roads.append(row)
# Restored approach ways use synthetic IDs. Match their physical sections
# before building the graph so no parallel copy gets painted at ground level.
segments={frozenset((tuple(p),tuple(q))):r['id'] for r in old.values() for p,q in zip(r['p'],r['p'][1:])}
unique=[]
for r in roads:
 run=[]
 for p,q in zip(r['p'],r['p'][1:]):
  if frozenset((tuple(p),tuple(q))) in segments:
   if run:unique.append(dict(r,p=run));run=[]
   continue
  if not run:run=[p]
  run.append(q)
 if run:unique.append(dict(r,p=run))
roads=unique
print('candidates' ,len(roads),flush=True)
# Preserve actual shared coordinates, only retaining streets connected to
# the existing graph. Ferry-only islands have no road connection.
lookup=collections.defaultdict(list)
for j,r in enumerate(roads):
 for p in r['p']:lookup[tuple(p)].append(j)
seen=set();todo=[]
for r in old.values():
 for p in r['p']:todo.extend(lookup.pop(tuple(p),[]))
while todo:
 j=todo.pop()
 if j in seen:continue
 seen.add(j)
 for p in roads[j]['p']:todo.extend(lookup.pop(tuple(p),[]))
roads=[r for j,r in enumerate(roads) if j in seen]
def report():
 print(len(roads),sum(len(r['p']) for r in roads),sum(LineString(r['p']).length for r in roads)/1000,len(set(r['en'] for r in roads)),flush=True)
 print('tunnels',collections.Counter(r['en'] for r in roads if r.get('covered')).most_common(30),flush=True)
report()
def write():
 tmp=Path('../region-tmp.json')
 tmp.write_text(json.dumps(dict(roads=roads,bans=ban,signals=signals,busStops=stops),ensure_ascii=False,separators=(',',':')))
 tmp.replace('../regions.json')
write()
ids=set(old)|{r['id'] for r in roads}
for r in osmium.FileProcessor(sys.argv[1],osmium.osm.RELATION).with_filter(osmium.filter.TagFilter(('type','restriction'))):
 res=r.tags.get('restriction')
 if not res or res=='no_u_turn':continue
 fr=[m.ref for m in r.members if m.role=='from' and m.type=='w']
 to=[m.ref for m in r.members if m.role=='to' and m.type=='w']
 if any(m.role=='via' and m.type=='w' for m in r.members):continue
 for a in fr:
  for b in to:
   if a!=b and a in ids and b in ids and (a not in old or b not in old):ban.append([a,b,res])
nodes={tuple(p) for r in roads for p in r['p']}
for n in osmium.FileProcessor(sys.argv[1],osmium.osm.NODE).with_filter(osmium.filter.TagFilter(('highway','traffic_signals'),('highway','bus_stop'))):
 x,z=xy(n)
 if n.tags.get('highway')=='traffic_signals':
  if (x,z) in nodes:signals.append([x,z])
 elif not core(x,z):stops.append(dict(x=x,z=z,name=n.tags.get('name:en',n.tags.get('name','')),operator=n.tags.get('operator','')))
print(len(ban),len(signals),len(stops))
write()
