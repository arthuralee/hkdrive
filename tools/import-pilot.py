"""From repository root run python tools/import-pilot.py ARCHIVE_DIR.
Supply the selected sheets from https://download.map.gov.hk/api/3d-zip/GLTF/{sheet}.zip
Requires pyproj, numpy and ImageMagick with WebP support. HK1980 -> game metres.
Selection stores matching data.json footprint indices, including multi-part podiums.
"""
import numpy as np
import gzip, json, zipfile, subprocess, sys, pyproj, struct
from pathlib import Path
t=pyproj.Transformer.from_crs(2326,4326,always_xy=True)
def load(j,z,p):
 a=j['nodes'][0]['matrix'];e,n,h=a[12],-a[14],a[13]
 assert a[:12]==[1,0,0,0,0,0,-1,0,0,1,0,0]
 d=z.read(p+j['buffers'][0]['uri'])
 def acc(i):
  s=j['accessors'][i];v=j['bufferViews'][s['bufferView']]
  assert 'byteStride' not in v
  return np.frombuffer(d,{5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[s['componentType']],count=s['count']*{'SCALAR':1,'VEC3':3,'VEC2':2}[s['type']],offset=s.get('byteOffset',0)+v.get('byteOffset',0)).reshape(s['count'],-1)
 for m in j['meshes']:
  for pr in m['primitives']:
   v=acc(pr['attributes']['POSITION']).astype(float)
   lon,lat=t.transform(e+v[:,0],n+v[:,1])
   v=np.stack([(lon-114.17)*103034,h+v[:,2],(22.31-lat)*110740],axis=1)
   idx=acc(pr['indices']).ravel()
   mat=j['materials'][pr['material']]['pbrMetallicRoughness']
   uri=j['images'][j['textures'][mat['baseColorTexture']['index']]['source']]['uri']
   yield v,idx,acc(pr['attributes']['TEXCOORD_0']),uri

def pack(name, district):
    payload = bytearray()
    def append(b):
        offset = len(payload)
        payload.extend(b)
        payload.extend(bytes(-len(payload) % 4))
        return [offset,len(b)]

    meshes = []
    textures = {}
    paths = {}
    with zipfile.ZipFile(Path(sys.argv[1]) / (district['sheet']+'.zip')) as archive:
        for model in district['models']:
            prefix = 'BUILDING/'+model+'/'
            gltf = json.loads(archive.read(prefix+model+'.gltf'))
            parts = list(load(gltf,archive,prefix))
            base = min(v[:,1].min() for v,_,_,_ in parts)
            for v,idx,uv,uri in parts:
                assert len(v)<65536 and idx.max()<len(v)
                if prefix+uri not in textures:
                    # Prioritise street-facing retail and the footbridge approaches.
                    faces=v[idx].reshape(-1,3,3)
                    area=np.linalg.norm(np.cross(faces[:,1]-faces[:,0],faces[:,2]-faces[:,0]),axis=1).sum()*.5
                    # Always resident overview, with individual near-field levels.
                    original = archive.read(prefix+uri)
                    def convert(size,quality):
                        return subprocess.check_output(['convert','-','-resize',f'{size}x{size}>','-unsharp','0x.65+.48+.025','-strip','-quality',str(quality),'webp:-'],input=original)
                    textures[prefix+uri] = append(convert(160,81))
                    key = model+'-'+str(len(meshes))
                    size = 512 if area<450 else 1024 if base>15 else 1536
                    if area>3400 and base<16:
                        size=2048
                    paths[prefix+uri] = [key,size]
                    (root/'near'/(key+'.webp')).write_bytes(convert(size,89))
                    if size>512:
                        (root/'eco'/(key+'.webp')).write_bytes(convert(640,85))
                meshes.append(dict(model=model,base=round(base,3),
                    detail=paths[prefix+uri],image=textures[prefix+uri],v=append(v.round(3).astype('<f4').tobytes()),
                    uv=append(uv.astype('<f4').tobytes()),idx=append(idx.astype('<u2').tobytes())))
    header=json.dumps(meshes,separators=(',',':')).encode()
    header+=b' '*(-len(header)%4)
    bundle=gzip.compress(struct.pack('<I',len(header))+header+payload,compresslevel=6,mtime=0)
    (root/(name+'.bin')).write_bytes(bundle)
    print(name,len(meshes),len(bundle),flush=True)

root=Path('pilot-data')
for folder in ['near','eco']:
    (root/folder).mkdir(exist_ok=True)
for name,district in json.loads((root/'selection.json').read_text()).items():
    pack(name,district)
