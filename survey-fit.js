import {height} from './elevation.js'
// Match only full, unambiguous street-level buildings. Avoid partial towers,
// underground structures, elevated podiums and bespoke portal headhouses.
export function footprint(b){
 if(!b||b.h<5||b.openBelow||b.p.length>85)return
 let l=Infinity,r=-Infinity,f=Infinity,g=-Infinity
 for(const [x,z] of b.p){l=Math.min(l,x);r=Math.max(r,x);f=Math.min(f,z);g=Math.max(g,z)}
 const w=r-l,d=g-f
 if(w<3||d<3||w*d>15000)return
 return {b,x:(l+r)*.5,z:(f+g)*.5,w,d,l,r,f,g}
}
export function fit(m,a,net,clearance){
 if(!a)return false
 const {b,x,z,w,d}=a
 const mw=m.right-m.left,md=m.back-m.front
 if(mw<w*.77||mw>w*1.23||md<d*.77||md>d*1.23||
  Math.abs((m.left+m.right)*.5-x)>Math.min(w*.15,3)||
  Math.abs((m.back+m.front)*.5-z)>Math.min(d*.15,3))return false
 const h=m.top-m.base
 if(h<5||h<Math.min(24,b.h*.45)||h>Math.max(32,b.h*3.5))return false
 const grades=b.p.map(([x,z])=>height(x,z))
 const min=Math.min(...grades),max=Math.max(...grades)
 if(Math.abs(m.base-min)>6||max-min>7)return false
 const boxes=clearance?.near([[m.left,m.front],[m.right,m.back]],.5)
 if(boxes)for(const box of boxes)if(box.portal)return false
 const edges=net.around(x,z,Math.ceil(Math.max(w,d)/70)+1).filter(e=>
   !e.r.tunnel&&(!e.rev||e.a.x<e.b.x||e.a.x===e.b.x&&e.a.z<e.b.z))
 const offset=min-m.base-.14
 // A conservative overlap test against the projected triangles in the
 // vehicle envelope. Reject the entire replacement if any wall crosses it.
 for(const e of edges){
  const dx=x-e.a.x,dz=z-e.a.z
  const t=Math.max(0,Math.min(e.len,dx*e.dx+dz*e.dz)),r=e.r.w*.5+.08
  if(Math.hypot(dx-t*e.dx,dz-t*e.dz)>Math.hypot(mw,md)*.5+r+5)continue
  const low=e.r.deck?Math.min(e.y0,e.y0+e.slope*e.len):min-1
  const high=(e.r.deck?Math.max(e.y0,e.y0+e.slope*e.len):max)+5.4
  if(high<min||low>min+h)continue
  for(const {v,idx} of m.result){
   for(let i=0;i<idx.length;i+=3){
    const p=3*idx[i],q=3*idx[i+1],s=3*idx[i+2]
    if(Math.min(v[p+1],v[q+1],v[s+1])+offset>high||Math.max(v[p+1],v[q+1],v[s+1])+offset<low)continue
    const ax=v[p]-e.a.x,az=v[p+2]-e.a.z,bx=v[q]-e.a.x,bz=v[q+2]-e.a.z,cx=v[s]-e.a.x,cz=v[s+2]-e.a.z
    const A=ax*e.dx+az*e.dz,B=bx*e.dx+bz*e.dz,C=cx*e.dx+cz*e.dz
    if(Math.max(A,B,C)<-.1||Math.min(A,B,C)>e.len+.1)continue
    const D=ax*e.dz-az*e.dx,E=bx*e.dz-bz*e.dx,F=cx*e.dz-cz*e.dx
    if(Math.max(D,E,F)<-r||Math.min(D,E,F)>r)continue
    // Conservative rejection at corners also protects turning traffic.
    return false
   }
  }
 }
 return {offset}
}
