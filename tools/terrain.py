"""Run python tools/terrain.py ../dtm.zip from the game directory.
Source: Lands Department, HKSAR Government, 5 m grid DTM, HK1980 / HKPD.
https://www.landsd.gov.hk/landsd_psi_data/SMO/data/Whole_HK_DTM_5m.zip
Requires numpy, scipy and pyproj. Grid origin and diagonal match elevation.js.
"""
import gzip,json,sys,zipfile
import numpy as np
from scipy import ndimage as nd
from pyproj import Transformer

def sample(path):
    with zipfile.ZipFile(path) as f, f.open('Whole_HK_DTM_5m.asc') as src:
        meta={k.decode().lower():float(v) for k,v in (src.readline().split() for i in range(6))}
        grid=np.loadtxt(src,dtype='f')
    x,z=np.meshgrid(np.arange(-5800,9401,10),np.arange(-3000,11001,10))
    e,n=Transformer.from_crs(4326,2326,always_xy=True).transform(114.17+x/103034,22.31-z/110740)
    u=(e-meta['xllcorner'])/meta['cellsize']-.5
    v=meta['nrows']-.5-(n-meta['yllcorner'])/meta['cellsize']
    return nd.map_coordinates(grid,[v,u],order=1).clip(min=0)

def build(raw,roads=None):
    from scipy.spatial import cKDTree
    # Sample centerlines independently of the hillside on either side of a road cut.
    if roads is None:roads=json.load(open('data.json'))['roads']
    samples=[];width=[];direction=[]
    for r in roads:
        if r['tunnel']: continue
        p=np.array(r['p'])
        dist=np.r_[0,np.hypot(*np.diff(p,axis=0).T).cumsum()]
        t=np.linspace(0,dist[-1],int(np.ceil(dist[-1]/4))+1)
        line=np.column_stack([np.interp(t,dist,col) for col in p.T])
        heading=np.gradient(line,axis=0)
        heading/=np.maximum(.01,np.linalg.norm(heading,axis=1,keepdims=True))
        direction.append(heading)
        samples.append(line)
        width.extend([r['w']]*len(t))
    pos=np.vstack(samples)
    width=np.array(width)
    direction=np.vstack(direction)
    x,z=pos.T
    h=nd.map_coordinates(nd.median_filter(raw,3),[(z+3000)/10,(x+5800)/10],order=1).clip(min=3.4)
    # The DTM records open water between sections of the Ap Lei Chau Bridge.
    span=(x < -906)&(x > -1235)&(z > 6920)&(z < 7270)&(abs(z+x-6028)<78)
    h[span]=18+4*np.sin(np.pi*(z[span]-6920)/350)
    for ex,ez in [(1087,1095),(1328,2916)]:
        h+=(5-h)*np.clip((100-np.hypot(x-ex,z-ez))/50,0,1)
    gx,gz=np.meshgrid(np.arange(-5800,9401,10),np.arange(-3000,11001,10))
    tree=cKDTree(pos)
    distance=tree.query(np.column_stack([gx.ravel(),gz.ravel()]),distance_upper_bound=60)[0].reshape(raw.shape)
    mask=distance<60
    d,idx=tree.query(np.column_stack([gx[mask],gz[mask]]),k=21)
    weights=np.exp(-((d-d[:,0,None])/23)**2)/(1+(d/13)**2)
    land=nd.gaussian_filter(raw,.83)
    grade=land.copy()
    grade[mask]=np.sum(weights*h[idx],axis=1)/np.sum(weights,axis=1)
    # The tarmac cuts across steep hillsides. Fit locally planar roads with
    # limited crossfall and longitudinal grade, allowing much steeper banks
    # on cells between switchbacks. Project triangle gradients in road axes.
    from scipy import sparse as sp
    from scipy.sparse.linalg import factorized
    w=raw.shape[1]
    vertices=np.flatnonzero(distance<29)
    index=np.zeros(raw.size,dtype=int)
    index[vertices]=np.arange(vertices.size)
    gradients=[]
    for flip in [-1,1]:
        t=np.flatnonzero(distance<22)
        center=np.column_stack([gx.ravel()[t]+flip*10/3,gz.ravel()[t]-flip*10/3])
        dist,i=tree.query(center)
        road=dist<width[i]/2+5.7
        t=t[road]
        i=i[road]
        dx,dz=direction[i].T*flip
        # t is the right-angle vertex, with neighbours on the diagonal.
        cols=np.column_stack([t,t+flip,t-w*flip])
        for rx,rz in [(dx,dz),(-dz,dx)]:
            values=np.column_stack([rz-rx,rx,-rz])
            gradients.append(sp.csr_matrix((values.ravel(),index[cols].ravel(),np.arange(0,3*len(t)+1,3)),shape=(len(t),len(vertices))))
    A=sp.vstack(gradients).tocsc()
    limits=np.concatenate([np.full(g.shape[0],1.51 if i%2==0 else .87) for i,g in enumerate(gradients)])
    scale=np.concatenate([np.full(g.shape[0],.95 if i%2==0 else .76) for i,g in enumerate(gradients)])
    initial=grade.ravel()[vertices].astype(float)
    # ADMM, splitting linear least squares from box-constrained gradients.
    rho=65.
    # Penalize changes in slope across successive faces, leaving banks free.
    used=np.zeros(len(initial),dtype=bool)
    used[A.tocsr().indices]=True
    edges=np.zeros(raw.size,dtype=bool)
    edges[vertices]=used
    curvature=[]
    for offset in [1,w,w+1,w-1]:
        k=vertices[used]
        k=k[edges[k-offset]&edges[k+offset]]
        cols=index[np.column_stack([k-offset,k,k+offset])]
        values=np.tile([1.,-2.,1.],len(k))*(1 if offset in [1,w] else .5)
        curvature.append(sp.csr_matrix((values,cols.ravel(),np.arange(0,3*len(k)+1,3)),shape=(len(k),len(initial))))
    B=sp.vstack(curvature).tocsc()
    solve=factorized((sp.eye(len(initial))+rho*A.T@A+10*(B.T@B)).tocsc())
    z=np.clip(A@initial,-limits,limits)
    u=0
    for it in range(220):
        y=solve(initial+rho*(A.T@(z-u)))
        residual=A@y+u
        z=np.clip(scale*residual,-limits,limits)
        u=residual-z
        if it%40==0: print(it,np.max(abs(A@y)-limits),flush=True)
    grade.ravel()[vertices]=y
    blend=np.clip((45-distance)/22,0,1)
    result=land+(grade-land)*blend*blend*(3-2*blend)
    return np.rint(result*50).astype('<i2')
if __name__=='__main__':
    grid=build(sample(sys.argv[1]))
    open('terrain.bin','wb').write(gzip.compress(grid.tobytes(),mtime=0))
