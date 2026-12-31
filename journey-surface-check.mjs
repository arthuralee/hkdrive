// Check the rendered road meshes along the built-in routes without a GPU.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from 'three'
import {journeys,itinerary} from './journeys.js'
import {network} from './net.js'
import {surface} from './world.js'
import {carriageways,floorFor} from './decks.js'
import {height,setTerrain} from './elevation.js'

const ctx=new Proxy({getImageData:()=>({data:[]}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get(t,k){return t[k]??(()=>{})}})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
// Use the same lane-paving chunks as the deployed game.
const data=JSON.parse(gunzipSync(readFileSync('dist/kowloon.bin')))
const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const net=network(data),world=new T.Group(),decks=new T.Group()
// Select only pages traversed by the checks. Load each once using
// the game renderer and keep the triangle index when the page evicts.
const chunks=new Map(data.chunks.map(c=>[c[0]/200+c[1]*5,c]))
let checkingRoutes=false,needed
const ground=surface(world,{...data,chunks:[],regionalChunk(x,z){
 const page=x/200+z*5
 if(!checkingRoutes||page===needed)return chunks.get(page)
}})
carriageways(decks,data,net)
const cells=new Map(),indexed=new WeakSet()
const tile=10,key=(x,z)=>x+2000*z
function index(mesh){
 if(indexed.has(mesh))return
 indexed.add(mesh)
 const g=mesh.geometry,p=g.getAttribute('position'),indices=g.index
 for(let i=0;i<(indices?.count??p.count);i+=3){
  const a=indices?indices.getX(i):i,b=indices?indices.getX(i+1):i+1,c=indices?indices.getX(i+2):i+2
  const x=p.getX(a),y=p.getY(a),z=p.getZ(a),ax=p.getX(b)-x,az=p.getZ(b)-z,bx=p.getX(c)-x,bz=p.getZ(c)-z
  const det=ax*bz-az*bx
  if(Math.abs(det)<1e-8)continue
  const tri=[x,y,z,ax,p.getY(b)-y,az,bx,p.getY(c)-y,bz,det]
  for(let X=Math.floor(Math.min(x,x+ax,x+bx)/tile);X<=Math.floor(Math.max(x,x+ax,x+bx)/tile);X++){
   for(let Z=Math.floor(Math.min(z,z+az,z+bz)/tile);Z<=Math.floor(Math.max(z,z+az,z+bz)/tile);Z++){
    const k=key(X,Z)
    if(!cells.has(k))cells.set(k,[])
    cells.get(k).push(tri)
   }
  }
 }
}
function paved(x,y,z){
 for(const [px,py,pz,ax,ay,az,bx,by,bz,det] of cells.get(key(Math.floor(x/tile),Math.floor(z/tile)))||[]){
  const a=((x-px)*bz-(z-pz)*bx)/det,b=((z-pz)*ax-(x-px)*az)/det
  if(a>=-.00001&&b>=-.00001&&a+b<=1.00001&&Math.abs(py+a*ay+b*by-y)<=.24)return true
 }
 return false
}
function loadGround(x,z){
 ground(x,z)
 for(const g of world.children)if(g.visible)for(const m of g.children)if(m.name==='Road')index(m)
}
for(const mesh of decks.children)if(mesh.name==='Surface')index(mesh)

// The shoulders between the Kowloon ramps are reclaimed land. Even a
// narrow gap here exposes the harbour plane below the road.
const down=new T.Vector3(0,-1,0),ray=new T.Raycaster()
ground(-1177,728)
const banks=world.children.filter(g=>g.visible).flatMap(g=>g.children.filter(m=>m.name==='Sidewalk'))
for(const [x,z] of [[-1186.96,713.26],[-1177.70,719.80],[-1165.77,736.71],[-1177.76,728.32]]){
 const y=height(x,z)
 ray.set(new T.Vector3(x,y+1,z),down)
 ray.far=1.25
 assert(ray.intersectObjects(banks,false).length,`Open shoulder at ${x}, ${z}`)
}

const crossHarbour=data.roads.filter(r=>r.en==='Cross-Harbour Tunnel'&&!r.bore)
const surfaceEnds=new Set(crossHarbour.filter(r=>!r.tunnel).flatMap(r=>[r.p[0].join(),r.p.at(-1).join()]))
const mouths=new Set(crossHarbour.filter(r=>r.tunnel).flatMap(r=>[r.p[0].join(),r.p.at(-1).join()]).filter(p=>surfaceEnds.has(p)))
assert.equal(mouths.size,4)
function landing(road,points,length){
 loadGround(...points[0])
 let remaining=length
 for(let i=1;i<points.length&&remaining>0;i++){
  const [x,z]=points[i-1],[ax,az]=points[i],run=Math.hypot(ax-x,az-z)
  const dx=(ax-x)/run,dz=(az-z)/run,half=road.w/2
  for(let t=.25;t<Math.min(remaining,run);t+=.75)for(let side=-half+.27;side<=half-.26;side+=.53){
   const X=x+dx*t-dz*side,Z=z+dz*t+dx*side
   assert(paved(X,height(X,Z),Z),`Missing landing pavement on ${road.id} at ${X.toFixed(2)}, ${Z.toFixed(2)}`)
  }
  remaining-=run
 }
}
for(const road of crossHarbour){
 if(mouths.has(road.p[0].join()))landing(road,road.p,50)
 if(mouths.has(road.p.at(-1).join()))landing(road,road.p.slice().reverse(),50)
}
const hungHing=data.roads.find(r=>r.id===1042098522)
landing(hungHing,hungHing.p.slice().reverse(),45)
console.log('Kowloon shoulders, four Cross-Harbour Tunnel landings and Hung Hing Road covered by paving')

const missing=new Map(),loaded=new Set()
checkingRoutes=true
let total=0
for(const [i] of journeys.entries()){
 const route=itinerary(net,i)

 for(let d=0;d<route.distance;d+=3){
  const {e,x,z}=route.sample(d)
  if(e.r.tunnel)continue // Bore geometry is checked by tunnel-check.mjs.
  const col=Math.floor(x/200),row=Math.floor(z/200)
  needed=col+row*1000
  if(!loaded.has(needed)){
   loadGround(col*200+100,row*200+100)
   loaded.add(needed)
  }
  total++
  const y=floorFor(e)(x,z)
  if(paved(x,y,z))continue
  const id=e.r.id
  if(!missing.has(id))missing.set(id,{road:e.r.en,n:0,x:+x.toFixed(2),z:+z.toFixed(2),y:+y.toFixed(2),terrain:+height(x,z).toFixed(2),journeys:new Set()})
  const failure=missing.get(id)
  failure.n++
  failure.journeys.add(i+1)
 }
}
for(const [id,failure] of missing)console.log(id,failure)
assert.equal(missing.size,0,`Missing road surface within 24 cm of ${[...missing.values()].reduce((n,p)=>n+p.n,0)} of ${total} route samples`)
console.log(`${total} surface samples across ${journeys.length} journeys covered by road geometry`)
