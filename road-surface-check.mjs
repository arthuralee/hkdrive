// Test the entire oriented pavement rectangle against the terrain triangles.
// On each intersected triangle the gradient is constant. This also finds
// tiny slivers at lane edges that a fixed-distance probe would step over.
import {openSync,writeSync,closeSync,writeFileSync} from 'node:fs'
import {height} from './elevation.js'
import {auditNetwork} from './audit-network.mjs'

const prefix=process.argv.find(s=>s.startsWith('--export='))?.slice(9)
const {net}=auditNetwork(false,!!prefix)
const file=prefix&&openSync(prefix+'.tri','w'),buffer=new Float64Array(5*4096)
let used=0
function flush(){
 if(used)writeSync(file,buffer,0,used*8)
 used=0
}
const failures=[],anchors=new Map(),under=[],portals=[],seen=new Set()
let segments=0,faces=0,worstGrade=0,worstRoll=0
function check({a,b,r,dx,dz,len}){
 const half=r.w/2+.1
 const sx=half*Math.abs(dz),sz=half*Math.abs(dx)
 const x0=Math.min(a.x,b.x)-sx,x1=Math.max(a.x,b.x)+sx
 const z0=Math.min(a.z,b.z)-sz,z1=Math.max(a.z,b.z)+sz
 const middle=(a.x+b.x-a.z-b.z)/2,radius=half*Math.abs(dx+dz)+len*Math.abs(dx-dz)/2
 let grade=0,roll=0,spot
 for(const step of [10,20]){
  if(step===10&&(x1<=-6000||x0>=9600||z1<=-3200||z0>=11200))continue
  for(let x=Math.floor(x0/step)*step;x<x1;x+=step)for(let z=Math.floor(z0/step)*step;z<z1;z+=step){
   const fine=x>=-6000&&x<9600&&z>=-3200&&z<11200
   if(fine!==(step===10))continue
   const along=(x-a.x)*dx+(z-a.z)*dz,side=(x-a.x)*dz-(z-a.z)*dx
   for(const upper of [true,false]){
    // Separating axes left after the x/z bounds: cell diagonal and both road axes.
    if(upper?middle+radius<=x-z:middle-radius>=x-z)continue
    const p=upper?dx:dz,q=upper?dz:-dx
    if(along+step*Math.max(0,p,dx+dz)<=0||along+step*Math.min(0,p,dx+dz)>=len||
       side+step*Math.max(0,q,dz-dx)<=-half||side+step*Math.min(0,q,dz-dx)>=half)continue
    const h=height(x,z),d=height(x+step,z+step),t=upper?height(x+step,z):height(x,z+step)
    const gx=(upper?t-h:d-t)/step,gz=(upper?d-t:t-h)/step
    const g=Math.abs(gx*dx+gz*dz),c=Math.abs(gx*dz-gz*dx)
    if(!spot||Math.max(g/.22,c/.14)>Math.max(grade/.22,roll/.14))spot=[x,z,upper?step:-step]
    grade=Math.max(grade,g);roll=Math.max(roll,c)
    faces++
    if(file){
     buffer[used++]=x;buffer[used++]=z;buffer[used++]=upper?step:-step
     buffer[used++]=dx;buffer[used++]=dz
     if(used===buffer.length)flush()
    }
   }
  }
 }
 if(!spot||!Number.isFinite(grade+roll))throw Error('Missing terrain on '+r.id)
 worstGrade=Math.max(worstGrade,grade);worstRoll=Math.max(worstRoll,roll)
 if(grade>.22||roll>.14)failures.push({way:r.id,name:r.en,x:a.x,z:a.z,spot,grade,roll})
}
for(const e of net.links){
 const {r,id,rev,a,b}=e
 if(rev&&rev.id<id)continue
 if(r.deck){
  if(file){
   for(const n of [a,b])if(n.atGrade)anchors.set(n,[n.x,n.z,n.base])
   under.push([a.x,a.z,b.x,b.z,e.y0,e.y0+e.len*e.slope])
  }
 }else if(r.tunnel){
  if(file&&!seen.has(r)){
   seen.add(r)
   r.portals?.forEach(({end,deck},i)=>{
    if(!deck)portals.push([...((end??i)?r.p.at(-1):r.p[0]),r.id])
   })
  }
 }else{check(e);segments++}
}
failures.sort((a,b)=>Math.max(b.grade,b.roll)-Math.max(a.grade,a.roll))
console.log({segments,faces,worstGrade,worstRoll,failed:failures.length,ways:new Set(failures.map(r=>r.way)).size})
if(file){
 flush();closeSync(file)
 writeFileSync(prefix+'.json',JSON.stringify({anchors:[...anchors.values()],under,portals}))
}
const report=process.argv.find(s=>s.startsWith('--report='))?.slice(9)
if(report)writeFileSync(report,JSON.stringify(failures,null,2))
if(failures.length&&!file){
 console.error(failures.slice(0,5))
 process.exitCode=1
}
