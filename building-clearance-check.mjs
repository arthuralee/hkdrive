import {auditNetwork} from './audit-network.mjs'
import {buildingClearance} from './building-clearance.js'
import {buildCity,unpackRetail} from './buildings.js'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Vector3,Box3,Triangle} from 'three'
import assert from 'node:assert/strict'
const {data,net}=auditNetwork()
const clearance=buildingClearance(data.roads,net)
const read=n=>JSON.parse(gunzipSync(readFileSync('dist/'+n+'.bin')))
const packed=read('kowloon')
const buildings=packed.buildings.concat(read('regional-buildings').map(([p,h,type,name])=>({p,h,type,name,regional:true})))
const nearby=buildings.filter(b=>Array.from(clearance.near(b.p)??[]).some(box=>box.portal))
const ctx=new Proxy({measureText:()=>({width:80}),getImageData:()=>({data:[]}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get(t,k){return t[k]??(()=>{})}})
globalThis.document={createElement:()=>({width:1,height:1,getContext:()=>ctx})}
const city=buildCity(new Group(),nearby,data.roads.filter(r=>!r.tunnel),{retail:unpackRetail(packed),clearance})
const report={portals:0,buildings:nearby.length,triangles:0,blocked:[],cheungTsing:[]}
// Independently check the Float32 mesh using triangle/box SAT in portal
// coordinates, including both the sign lintel and lane headroom.
const tri=new Triangle()
for(const {x,z,y,dx,dz,id,w,name} of clearance.portals){
 city.update(x,z,Infinity)
 report.portals++
 const test=new Box3(new Vector3(-w/2-.55,.03,-12),new Vector3(w/2+.55,6.89,15))
 let hits=0
 for(const mesh of city.children){
  const {position:origin,geometry:g}=mesh
  if(Math.hypot(origin.x+75-x,origin.z+75-z)>360)continue
  const pos=g.attributes.position
  let j=0
  for(let i=0;i<g.index.count;i+=3){
   for(const p of [tri.a,tri.b,tri.c]){
    const index=g.index.getX(j++),a=pos.getX(index)+origin.x-x,b=pos.getZ(index)+origin.z-z
    p.set(b*dx-a*dz,pos.getY(index)-y,a*dx+b*dz)
   }
   report.triangles++
   if(test.intersectsTriangle(tri))hits++
  }
 }
 const row={id,name,x,z,hits}
 if(hits)report.blocked.push(row)
 if(name?.includes('Cheung Tsing'))report.cheungTsing.push(row)
}
console.log({...report,blocked:report.blocked.length})
writeFileSync(process.argv[2]||'../buildings24.json',JSON.stringify(report,null,2))
assert.equal(report.cheungTsing.length,4)
assert.equal(report.blocked.length,0)
