import math,pyproj,subprocess,json,struct,sys,re,os,zipfile,io
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
project=pyproj.Transformer.from_crs(4326,2326,always_xy=True)
inverse=pyproj.Transformer.from_crs(2326,4326,always_xy=True)
def world(e,n):
 lon,lat=inverse.transform(e,n);return (lon-114.17)*103034,(22.31-lat)*110740
def sheet(x,z):
 e,n=project.transform(114.17+x/103034,22.31-z/110740)
 X=int(e-800000);Y=int(848000-n)
 c=X//15000;r=Y//12000
 i=r*4+c+1 if c<4 else 17+r
 d=('N' if Y%12000<6000 else 'S')+('W' if X%15000<7500 else 'E')
 return f"{i}-{d}-{1+(X%7500)//1500+5*((Y%6000)//1200)}"+'ABCD'[X%1500//750+2*(Y%1200//600)]
cache=Path('../cache')
def fetch(s,start,end=None):
 url='https://download.map.gov.hk/api/3d-zip/GLTF/'+s+'.zip'
 rg=str(start) if end==None else f'{start}-{end}'
 return subprocess.check_output(['curl','--max-filesize','6000000','-fsSL','--max-time','25','-r',rg,url],stderr=subprocess.DEVNULL)
def directory(s):
 out=cache/(s+'.json')
 if out.exists():return json.loads(out.read_text())
 data=fetch(s,-310000)
 assert data[-22:-18]==b'PK\005\006'
 size,offset=struct.unpack_from('<II',data,len(data)-10)
 if size>len(data)-22:data=fetch(s,offset,offset+size+21)
 z=zipfile.ZipFile(io.BytesIO(data));adj=offset+size+22-len(data)
 files=z.infolist();entries={}
 for a,b in zip(files,files[1:]):
  m=re.fullmatch('BUILDING/(B[0-9]{10}[a-zA-Z0-9]*)/.+',a.filename)
  if not m:continue
  key=m[1]
  if key not in entries:entries[key]=[a.header_offset+adj,0]
  entries[key][1]=b.header_offset+adj
 out.write_text(json.dumps(entries));return entries
if __name__=='__main__':
 def pull(s):
  try:print(s,len(directory(s)),flush=True)
  except Exception as e:print(s,type(e).__name__,flush=True)
 views=json.load(open('../views.json'))
 ids=list(dict.fromkeys(sheet(x,z) for road,x,z,*_ in views))
 print(len(ids),ids,flush=True)
 with ThreadPoolExecutor(5) as pool:list(pool.map(pull,ids))
