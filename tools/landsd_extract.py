"""Extract LandsD non-textured road surfaces from CSDI glTF downloads in the supplied directory."""
import sys
import numpy as np,zipfile,glob,os,json,shapely as shp,pyproj
toHK=pyproj.Transformer.from_crs(4326,2326,always_xy=True)
def pos(x,z):return toHK.transform(114.17+x/103034,22.31-z/110740)
def read(z,k):
 j=json.loads(z.read(k));n=j['nodes'][0]
 m=np.array(n['matrix']).reshape(4,4).T
 assert np.allclose(m[:3,:3],[[1,0,0],[0,0,1],[0,-1,0]])
 origin=m[[0,2,1],3]*[1,-1,1]
 b=z.read(os.path.dirname(k)+'/'+j['buffers'][0]['uri'])
 def acc(i):
  a=j['accessors'][i];v=j['bufferViews'][a['bufferView']]
  assert 'byteStride' not in v
  return np.frombuffer(b,{5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']],count=a['count']*{'SCALAR':1,'VEC3':3,'VEC4':4,'VEC2':2}[a['type']],offset=a.get('byteOffset',0)+v.get('byteOffset',0)).reshape(a['count'],-1)
 for mesh in j['meshes']:
  for p in mesh['primitives']:
   assert p.get('mode',4)==4
   v=acc(p['attributes']['POSITION'])+origin
   idx=acc(p['indices']).reshape(-1,3)
   yield v[idx]
def load():
 xyz=[];names=[];where={}
 for f in sorted(glob.glob(os.path.join(sys.argv[1],"*.zip"))):
  if not zipfile.is_zipfile(f):continue
  z=zipfile.ZipFile(f)
  for k in z.namelist():
   if not k.startswith('INFRASTRUCTURE/') or not k.endswith('.gltf'):continue
   name=k.split('/')[1];where[name]=os.path.basename(f).split("_")[0].split(".")[0]
   for tri in read(z,k):
    a,b,c=tri.transpose(1,0,2);n=np.cross(b-a,c-a)
    ok=(abs(n[:,2])>.08)&(np.linalg.norm(n[:,:2],axis=1)<abs(n[:,2])*.31)
    tri=tri[ok]
    xyz.append(tri);names.extend([name]*len(tri))
 return np.vstack(xyz),np.array(names),where
class Mesh:
 def __init__(self):
  self.tri,self.names,self.where=load()
  a,b,c=self.tri.transpose(1,0,2);n=np.cross(b-a,c-a)
  self.up=n[:,2]>0
  self.norm=n[:,:2]/n[:,2,None]
  self.tree=shp.STRtree(shp.polygons(self.tri[:,:,:2]))
 def hit(self,x,z):
  pt=pos(x,z)
  ids=self.tree.query(shp.Point(pt),predicate='intersects')
  return sorted((round(float(self.tri[i,0,2]-self.norm[i]@(pt-self.tri[i,0,:2])),3),self.names[i].item(),int(self.up[i]))for i in ids)
# Approved way -> bridge mapping. Subtypes 02 and 07 are bridges and flyovers.
# A location can have multiple levels as well as a separate pedestrian walkway.
groups={
 'I348161568907063C0':[1115566094,1115566093,1115566102,1115566103,1115566104,32551365,32551371,266507730,1115566100,148784057],
 'I346881555902063C0':[148784057,85243294,85243299,88822725,85243300,246508407,85243293],
 'I346001558307063C1':[42293389,42293372,42293388],
 'I339801514602063C2':[42258238,42258229,42258231,84809517,131023315],
 'I341841508302063C0':[156335550],
 'I338371515302063C0':[85392422,156335556,85392426],
 'I343861538402063C0':[494518834,495249764,31821593,42257929,42255288,42255312],
 'I341871529502063C0':[42257929,31821589,245302408,31821593,249578516,28110765,84832500,722645931,492673700,25604844],
}
# Last vertex of Garden Road hits a different level. A thin raised detail
# also intersects the diverging Harcourt slip road. Leave both for interpolation.
skip={(84809517,16),(148784057,19)}
if __name__=='__main__':
 import csv
 m=Mesh()
 assert set(groups)<=set(m.where)
 rows=[]
 for r in json.load(open('data.json'))['roads']:
  valid=[name for name,ways in groups.items() if r['id'] in ways]
  if not valid:continue
  for i,(x,z) in enumerate(r['p']):
   hits=[(y,n) for y,n,up in m.hit(x,z) if up and n in valid]
   if not hits or (r['id'],i) in skip:continue
   y,name=max(hits)
   e,n=pos(x,z)
   rows.append((r['id'],r['en'],i,x,z,round(e,3),round(n,3),m.where[name],name,y))
 with open('tools/landsd.csv','w',newline='') as f:
  w=csv.writer(f,lineterminator='\n')
  w.writerow(['way','road','vertex','x','z','east','north','sheet','model','height_m'])
  w.writerows(rows)
 print(len(rows),'model samples')
