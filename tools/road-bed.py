"""Reconcile the regional terrain overlay with the streets of the original map.
Run after regional-terrain.py, using the graph snapshot from road-bed.mjs.
Only modify the core correction in the regional payload. No runtime filtering.
"""
import gzip, json, sys
from pathlib import Path
import numpy as np
from scipy import sparse,ndimage
import osqp

graph=json.load(open(sys.argv[1]))
payload=np.frombuffer(gzip.decompress(Path(sys.argv[2]).read_bytes()),'<i2').copy()
base=np.frombuffer(gzip.decompress(Path('terrain.bin').read_bytes()),'<i2')
w,h=1521,1401
delta=payload[-w*h:]
land=(base+delta)*.02
def stations(lines,step):
    a,b,c,d=lines[:,:4].T
    length=np.hypot(c-a,d-b)
    count=np.maximum(1,np.ceil(length/step)).astype(int)
    i=np.repeat(np.arange(len(a)),count)
    t=(np.arange(len(i))-(np.cumsum(count)-count)[i]+.5)/count[i]
    return a[i]+t*(c-a)[i],b[i]+t*(d-b)[i],i,t,((c-a)/length)[i],((d-b)/length)[i]
def vertices(x,z):
    u,v=(x+5800)/10,(z+3000)/10
    k=u.astype(int)+v.astype(int)*w
    return np.column_stack([k,k+w+1,k+np.where(u%1>=v%1,1,w)])
def gradients(rows):
    x,z,i,t,dx,dz=stations(rows,3)
    # Every triangle under either wheel track, the centre or a kerb.
    span=rows[i,4]*.49
    x,z=[np.concatenate([p+a*span*b for a in [0,.5,-.5,1,-1]]) for p,b in [(x,dz),(z,-dx)]]
    dx,dz=np.tile(dx,5),np.tile(dz,5)
    verts=vertices(x,z)
    orient=np.where(verts[:,2]-verts[:,0]==1,1,-1)
    unique=np.unique(verts[:,2]*10000+np.rint((np.arctan2(dx,dz)%np.pi)*100)*2+(orient>0),return_index=True)[1]
    dx,dz,verts,orient=[q[unique] for q in (dx,dz,verts,orient)]
    for ax,az,limit in [(dx,dz,.154),(-dz,dx,.074)]:
        p,q=np.where(orient>0,ax,az),np.where(orient>0,az,ax)
        yield verts,np.column_stack([-p,q,p-q]),limit*10
roads=np.array(graph['streets'])
roads=roads[(abs(roads[:,[0,2]]-1800)<7540).all(axis=1)&(abs(roads[:,[1,3]]-4000)<6940).all(axis=1)]
cases=list(gradients(roads))
bad=np.zeros(len(land),bool)
for tri,coef,limit in cases:
    slopes=(land[tri]*coef).sum(axis=1)
    bad[tri[np.abs(slopes)>max(1.45,limit+.45)]]=True
dist=ndimage.distance_transform_edt(~bad.reshape(h,w)).ravel()
active=np.flatnonzero(dist<4.5)
def csr(tri,coef):
    m=sparse.csr_matrix((coef.ravel(),tri.ravel(),np.arange(0,3*len(tri)+1,3)),shape=(len(tri),len(land)))
    return m[:,active]
# Keep level street profiles at portals. Avoid raising the road underneath
# existing flyovers, or lowering the approach support at tied landings.
weight=1.+.18*dist[active]**3
lock=np.zeros(len(land))
for key in ('decks','tubes'):
    lines=np.array(graph[key],float)
    x,z,i,t,dx,dz=stations(lines,4)
    ok=(x> -5780)&(x<9380)&(z> -2980)&(z<10980)
    if key=='decks':
        ok &= (lines[i,8]>0)|(lines[i,9]>0)
    lock[vertices(x[ok],z[ok])]=1 if key=="decks" else 2
# Kwun Tong Road passes the two covered carriageways at the station.
# Keep their entrances locked, but let the separate surface link cross
# without inheriting the sharp cutting from the underground mesh.
iz,ix=np.indices((h,w))
roof=(abs(ix*10-5800-5785)<=15)& (abs(iz*10-3000+255)<=15)
lock[roof.ravel()]=0
weight+=lock[active]*10
# Weight the driven centre above the outer kerbs on constrained cuts.
x,z,_,_,_,_=stations(roads,2)
centres=vertices(x,z)
centreKeys=np.unique(centres[:,0]*2+(centres[:,2]-centres[:,0]==1))
operators=[];upper=[];lower=[];penalties=[]
for tri,coef,limit in cases:
    use=(dist[tri]<3.5).any(axis=1)
    tri,coef=tri[use],coef[use]
    centre=np.isin(tri[:,0]*2+(tri[:,2]-tri[:,0]==1),centreKeys)
    penalties.append(np.where(centre & (limit<1),2200.,160.))
    diff=(land[tri]*coef).sum(axis=1)
    operators.append(csr(tri,coef));upper.append(limit-diff);lower.append(-limit-diff)
# At grade-separated crossings preserve existing headroom (including
# the slab), even if that means easing a bank over a longer distance.
nsoft=sum(op.shape[0] for op in operators)
lines=np.array(graph['decks'],float)
x,z,i,t,dx,dz=stations(lines,3)
y=lines[i,4]*(1-t)+lines[i,5]*t
for side in [0,-1,1]:
    u=x+side*dz*lines[i,7]*.48;v=z-side*dx*lines[i,7]*.48
    inside=(u> -5780)&(u<9380)&(v> -2980)&(v<10980)
    tri=vertices(u[inside],v[inside])
    a,b=(u[inside]+5800)%10/10,(v[inside]+3000)%10/10
    coef=np.column_stack((1-np.maximum(a,b),np.minimum(a,b),abs(a-b)))
    gap=y[inside]-(land[tri]*coef).sum(axis=1)
    use=(dist[tri]<4.5).any(axis=1)&(gap>4.5)
    operators.append(csr(tri[use],coef[use]))
    upper.append(np.maximum(0,gap[use]-6.15));lower.append(np.full(use.sum(),-np.inf))
operators.append(sparse.eye(len(active)))
upper.append(np.choose(lock[active].astype(int),[8.,1.75,.12]))
lower.append(np.maximum(np.choose(lock[active].astype(int),[-8.,-1.75,-.12]),np.minimum(0,1.-land[active])))
A=sparse.vstack(operators,format='csc')
lo,hi=np.concatenate(lower),np.concatenate(upper)
# Allow residual grade at protected structures instead of moving a bridge.
slack=sparse.eye(A.shape[0],nsoft,format='csc')
solver=osqp.OSQP()
solver.setup(P=sparse.diags(np.r_[weight,np.concatenate(penalties)],format='csc'),
             q=np.zeros(len(active)+nsoft), A=sparse.hstack([A,slack],format='csc'),
             l=lo,u=hi,eps_abs=.001,eps_rel=.0001,verbose=False)
fit=solver.solve()
if not fit.info.status.startswith('solved'):raise ValueError(fit.info.status)
corr=fit.x[:len(active)]
change=np.rint(corr*50).astype(int)
delta[active]+=change
print(len(active),np.count_nonzero(change),min(change)/50,max(change)/50)
Path(sys.argv[3]).write_bytes(gzip.compress(payload.tobytes(),compresslevel=6,mtime=0))
