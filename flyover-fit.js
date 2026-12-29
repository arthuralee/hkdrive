import forks from './fork-controls.js'

// Adjacent, opposite-direction carriageways in Mong Kok. Some two-lane
// centrelines are just 4.5 m apart. Split the missing width equally,
// moving shared nodes once for both graph and mesh. Preserve the source
// station key for the fitted elevations, even after moving the centre.
const pairs=[
 [[99696737,132105696,132105695],[1592383512,132105697,132105698]],
 [[98532474,66348978,1593247573],[1593247574,98547392,66348976,98532482]]
]
const paired=new Set(pairs.flat(2))
const smooth=u=>u<=0?0:u>=1?1:u*u*(3-2*u)
const landing=new Set([642862156,446822809,878745496,151705891,151705892,446824802,446822817,446822811,104292066,494454992,103533614,786489064])
export function divideDecks(data){
 // Insert intermediate stations on long cross-street approaches so the
 // two mouths can be flush without moving the far end of an approach.
 for(const r of data.roads)if(landing.has(r.id)&&r.deck){
  for(let i=r.p.length-1;i>0;i--){
   const a=r.p[i-1],b=r.p[i],y=r.y[i-1],Y=r.y[i]
   const count=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/3.5)
   for(let j=count-1;j>0;j--){
    r.p.splice(i,0,a.map((v,k)=>v+(b[k]-v)*j/count))
    r.y.splice(i,0,y+(Y-y)*j/count)
   }
  }
 }
 const roads=new Map(data.roads.filter(r=>paired.has(r.id)&&r.deck).map(r=>[r.id,r]))
 // On the approaches a 3.1 m lane keeps the outside barrier clear
 // of the surface lanes. Keep the centre gap separate from lane width.
 for(const r of roads.values())if(r.lanes===2)r.w=6.20
 const changes=new Map()
 for(const pair of pairs)for(const ids of pair){
  const opposite=pair.find(p=>p!==ids).map(id=>roads.get(id)).filter(Boolean)
  for(const id of ids){
   const r=roads.get(id)
   if(!r||r.separated)continue
   for(const p of r.p){
    const [x,z]=p
    const gap=r.en==='Argyle Street'?6.49:7.07
    let best=gap,offset
    for(const other of opposite)for(let i=1;i<other.p.length;i++){
     const [a,b]=other.p[i-1],[u,v]=other.p[i],dx=u-a,dz=v-b
     const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
     const X=x-a-dx*t,Z=z-b-dz*t,d=Math.hypot(X,Z)
     if(d>=best||d<1)continue
     best=d
     const k=(gap-d)*.5/d
     offset=[x+X*k,z+Z*k]
    }
    if(offset)changes.set(p.join(),offset)
   }
  }
 }
 // Junctions at grade can also feed a tram, signal or surface way.
 for(const r of data.roads)if(!paired.has(r.id)){
  for(const p of r.p)changes.delete(p.join())
 }
 const original=new Map()
 if(changes.size)for(const r of data.roads){
  if(!paired.has(r.id))continue
  r.separated=true
  r.p=r.p.map(p=>{
   const moved=changes.get(p.join())
   if(!moved)return p
   original.set(moved.join(),p.join())
   return moved
  })
 }
 // Argyle Street has service lanes on both sides of the viaduct.
 // Use the same junction coordinates for adjoining ground roads.
 const service=new Map([[442790120,99696737],[104806430,132105698],
  [813663018,132105695],[813663005,1592383512],[1205891510,1592383512]])
 const street=new Map()
 for(const r of data.roads){
  const ramp=roads.get(service.get(r.id))
  if(!ramp||r.deck||r.divided)continue
  r.divided=true
  for(let i=r.p.length-1;i>0;i--){
   const [x,z]=r.p[i-1],[u,v]=r.p[i],steps=Math.ceil(Math.hypot(x-u,z-v)/15)
   for(let j=steps-1;j>0;j--)r.p.splice(i,0,[x+(u-x)*j/steps,z+(v-z)*j/steps])
  }
  for(const p of r.p){
   let best=7.34
   for(let i=1;i<ramp.p.length;i++){
    const [x,z]=ramp.p[i-1],[u,v]=ramp.p[i],dx=u-x,dz=v-z
    const t=Math.max(0,Math.min(1,((p[0]-x)*dx+(p[1]-z)*dz)/(dx*dx+dz*dz)))
    const X=p[0]-x-t*dx,Z=p[1]-z-t*dz,d=Math.hypot(X,Z)
    if(d>=best||d<3)continue
    best=d
    const k=(7.34-d)/d
    street.set(p.join(),[p[0]+X*k,p[1]+Z*k])
   }
  }
 }
 for(const r of data.roads)if(r.deck||r.tunnel)for(const p of r.p)street.delete(p.join())
 if(street.size)for(const r of data.roads)if(!r.deck&&!r.tunnel)r.p=r.p.map(p=>street.get(p.join())||p)
 return original
}

// Fit the diverging or converging branches to one plane for the part
// occupied by both pavements. Only pair legs with matching travel direction.
// Never move a street landing, a different level, or an unrelated crossing.
export function fitForks(net,legs,edges){
 const adjusted=new Set()
 for(const [x,z,reach,ids] of forks){
  const n=net.nodes.get(x+','+z),list=legs.get(n)
  if(!list||n.atGrade||list.length!==3||!list.every(l=>l.edge.r.one&&ids.includes(l.edge.r.id)))continue
  const arms=list.filter(a=>list.some(b=>a!==b&&a.sign===b.sign))
  if(arms.length!==2)continue
  const [a,b]=arms.map(l=>l.edge)
  if(a.dx*b.dx+a.dz*b.dz<.25)continue
  let dx=(a.dx+b.dx)*arms[0].sign,dz=(a.dz+b.dz)*arms[0].sign
  const norm=Math.hypot(dx,dz)
  dx/=norm;dz/=norm
  let weight=0,grade=0
  const points=[]
  for(const arm of arms){
   let d=0,l=arm
   while(l&&d<reach+28){
    const {other:q,edge}=l
    d+=edge.len
    if(q.atGrade||legs.get(q).length!==2)break
    const t=(q.x-x)*dx+(q.z-z)*dz
    if(t<=0)break
    points.push({q,d,t})
    if(d<=reach+3){grade+=(q.fitted-n.fitted)*t;weight+=t*t}
    l=legs.get(q).find(h=>h.edge!==edge)
   }
  }
  if(!weight)continue
  grade/=weight
  grade=Math.min(.09,Math.max(-.09,grade))
  const lin=ids.includes(103687760)
  if(lin)grade=-.022
  for(const {q,d,t} of points){
   const w=1-smooth((d-reach)/24)
   const delta=n.fitted+t*grade-q.fitted
   q.fitted+=w*Math.max(lin?-3.7:-2,Math.min(lin?4.2:3.8,delta))
   adjusted.add(q)
  }
 }
 // Keep the approach to the elevated crossing above the lower roadway.
 // Work backwards from the high control rather than lowering the crest.
 const rises=new Set([561312062,-1000236,-1000235])
 // Both cross streets on Hing Wah share the same short intersection.
 // Ease the approaches onto a single landing rather than four independent
 // ramps through the centre of the junction.
 const landed=new Set()
 const limits=new Set()
 for(const {r,a,b} of edges){
  if(rises.has(r.id))for(const p of [a,b])limits.add(p)
  if(landing.has(r.id))for(const p of [a,b]){
   if(p.atGrade||landed.has(p))continue
   landed.add(p)
   if(r.id===642862156){
    const m=Math.hypot(p.x+2200.05,p.z+2392.05)
    p.fitted=10.53+4.67*Math.min(1,Math.max(0,m-5)/25)
    continue
   }
   if(r.id===104292066){
    p.fitted=6.3+4.23*Math.min(1,Math.hypot(p.x+2160,p.z+2379.8)/18)
    continue
   }
   if(r.id===494454992){
    const m=Math.hypot(p.x+2169.2,p.z+2420.6)
    p.fitted=6+4.53*Math.min(1,m/22)
    p.apron=m;p.seam=Math.min(12,m)
    continue
   }
   if(r.id===786489064){
    p.fitted=7.2+3.33*Math.min(1,Math.hypot(p.x+2159.2,p.z+2365.1)/24)
    continue
   }
   if(r.id===103533614){
    p.fitted=10.53+2.57*Math.min(1,Math.max(0,Math.hypot(p.x+2185.27,p.z+2383.82)-6)/21)
    continue
   }
   const d=Math.min(Math.hypot(p.x+2200.05,p.z+2392.05),Math.hypot(p.x+2193.82,p.z+2404.95),Math.hypot(p.x+2185.27,p.z+2383.82),Math.hypot(p.x+2180.74,p.z+2395.14))
   if(d<=7){p.fitted=10.53;continue}
   if(d<24){
    p.fitted=10.53+(p.fitted-10.53)*smooth((d-7)/17)
    adjusted.add(p)
   }
  }
  if(!paired.has(r.id))continue
  for(const p of [a,b]){
   if(p.atGrade)continue
   if(r.en==='Waterloo Road'&&p.z>=-1440)
    p.fitted=14.3+(p.z+1440)*.14
   if(r.en==='Argyle Street flyover'){
    const d=Math.hypot(p.x-838,p.z+1275)
    p.fitted=Math.max(p.fitted,34.95-.103*Math.hypot(d,6))
   }
  }
 }
 for(const p of adjusted)limits.add(p)
 for(let i=0;i<32;i++){
  let done=true
  for(const p of limits){
   for(const {edge,other} of legs.get(p)){
    const y=other.fitted-.155*edge.len
    if(!p.atGrade&&y>p.fitted+1e-6){p.fitted=y;done=false}
   }
  }
  if(done)break
 }
 // Round off the small residual grade breaks adjacent to a control.
 for(let i=0;i<10;i++)for(const p of limits){
  const links=legs.get(p)
  if(links.length!==2||p.atGrade)continue
  const [a,b]=links,L=a.edge.len,R=b.edge.len
  const target=(a.other.fitted*R+b.other.fitted*L)/(L+R)
  const err=target-p.fitted
  if(Math.abs(err)*(1/L+1/R)>.085)p.fitted+=Math.max(-.1,err*.55)
 }
}
