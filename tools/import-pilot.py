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
                    size=256 if area<500 else 384 if base>15 else 512
                    if model in ('B343651592302063A0','B343801584702063A0','B350401553902063A0') and area>3000:
                        size=1536
                    elif model in ('B354571995702063A0','B355032017402063A0','B355212010702063A0') and area>850:
                        size=768
                    image = subprocess.check_output(['convert','-','-thumbnail',f'{size}x{size}>','-strip','-quality','85','webp:-'],input=archive.read(prefix+uri))
                    textures[prefix+uri] = append(image)
                meshes.append(dict(model=model,base=round(base,3),
                    image=textures[prefix+uri],v=append(v.round(3).astype('<f4').tobytes()),
                    uv=append(uv.astype('<f4').tobytes()),idx=append(idx.astype('<u2').tobytes())))
    header=json.dumps(meshes,separators=(',',':')).encode()
    header+=b' '*(-len(header)%4)
    bundle=gzip.compress(struct.pack('<I',len(header))+header+payload,compresslevel=6,mtime=0)
    (root/(name+'.bin')).write_bytes(bundle)
    print(name,len(meshes),len(bundle),flush=True)

root=Path('pilot-data')
for name,district in json.loads((root/'selection.json').read_text()).items():
    pack(name,district)
