"""Add asphalt under previously disconnected surface roads after fitting decks."""
import json,gzip,numpy as np
grid=np.frombuffer(gzip.open("terrain.bin").read(),"<i2").reshape(1401,1521)*.02
def floor(x,z):
 u,v=(x+5800)/10,(z+3000)/10;i,j=int(u),int(v)
 x,z=u-i,v-j
 return grid[j,i]*(1-max(x,z))+grid[j+1,i+1]*min(x,z)+grid[j+1,i]*max(0,z-x)+grid[j,i+1]*max(0,x-z)
from shapely.geometry import Polygon,box,LineString
from shapely.ops import unary_union
import shapely as shp
d=json.load(open('data.json'))
def pieces(g):
 for bit in shp.get_parts(g):
  if bit.geom_type=='Polygon' and bit.area>.04:
   yield [[[round(x,2),round(y,2)] for x,y in r.coords[:-1]] for r in [bit.exterior,*bit.interiors]]
ground=[];raised=[]
for r in d['roads']:
 if r['tunnel']:continue
 if r['id']==584423447 and r.get('deck'):
  del r['deck'],r['y']
 line=LineString(r['p']).buffer(r['w']/2,quad_segs=4)
 if r.get("deck"):
  raised.append(line)
  # Pave the apron through the point where the slab separates from grade.
  for a,b,y,h in zip(r["p"],r["p"][1:],r["y"],r["y"][1:]):
   if min(y-floor(*a),h-floor(*b))<.85:ground.append(LineString([a,b]).buffer(r["w"]/2+.4,quad_segs=3))
 else:ground.append(line)
index=shp.STRtree(ground);idx=shp.STRtree(raised)
for tile in d['chunks']:
 x,z=tile[:2]
 area=box(x,z,x+200,z+200)
 deck=unary_union([raised[k] for k in idx.query(area)]).intersection(area)
 if deck.is_empty and not any(ground[k].intersects(area) for k in index.query(area) if k>=10000):continue
 roads=unary_union([ground[k] for k in index.query(area)]).intersection(area)
 walk,asphalt,grass=[unary_union([Polygon(rr[0],rr[1:]).buffer(0) for rr in layer]) for layer in tile[2:5]]
 over=deck.intersection(asphalt)
 asphalt=asphalt.difference(over).union(roads).simplify(.025)
 tile[2:5]=[list(pieces(g)) for g in (walk.union(over).buffer(0).difference(asphalt.buffer(0)),asphalt,grass.buffer(0).difference(asphalt.buffer(0)))]
json.dump(d,open('data.json','w'),separators=(',',':'),ensure_ascii=False)
