// Node 24, Mesa EGL/GLES and Noto CJK. Run from the repository root.
// ROUTES=../routes.json FRAMES=5 node capture/drive.mjs
import {resolve} from 'node:path'
import {registerHooks} from 'node:module'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createCanvas,Image,ImageData} from '@napi-rs/canvas'
import {surface} from './mesa.mjs'
const regional=process.argv[2]==='--regional'
const audit=process.env.ROUTES&&JSON.parse(readFileSync(process.env.ROUTES))
const baseline=process.env.BASELINE&&{...JSON.parse(readFileSync(resolve(process.env.BASELINE,'routes.json'))),dir:resolve(process.env.BASELINE)}

if(!audit&&!regional)throw Error('Set ROUTES to a route audit or a fixed camera manifest, or use --regional')
const folder=resolve(process.env.OUTPUT||(regional?'../regional-captures':'../route-captures'))
if(baseline?.dir===folder)throw Error('Use a separate output folder for the comparison')
const ids=process.env.IDS&&new Set(readFileSync(process.env.IDS,'utf8').trim().split(/\s+/))
const mobile=process.env.MOBILE==='1'

// Route helpers transitively import mobile-profile, which computes the
// profile once at module evaluation. Install the device first.
globalThis.location={search:(regional?'?review=regional':'?review=roads')+(mobile?'&mobile=1':'')}
globalThis.matchMedia=query=>({matches:mobile&&query==='(pointer:coarse)'})
const {namedItinerary}=await import('../regional-journeys.js')
const {routeFrames,writeReport}=await import('./routes.mjs')
const {compact}=await import('../mobile-profile.js')
if(compact!==mobile)throw Error('Capture graphics profile mismatch')
console.log('Capture profile',compact?'mobile':'desktop')

const {corridorPose}=await import('../corridors.js')
function stations(net){
 if(Array.isArray(audit)&&audit[0]?.lines){
  const frames=[]
  for(const route of audit){
   const line=route.lines[0]
   const length=line.slice(1).reduce((sum,[x,z],i)=>sum+Math.hypot(x-line[i][0],z-line[i][1]),0)
   for(const station of [80,275,380,500,725,845,925]){
    const m=Math.round(station*length/1000)
    const id=route.id+'-'+m
    if(ids&&!ids.has(id))continue
    const pose=corridorPose(net,route.id,m)
    if(!pose)throw Error('Missing carriageway at '+id)
    if(station===380||station===845)pose.view={heading:pose.ang*180/Math.PI+(station===380?-42:42),pitch:6,fov:67,time:'day',rain:false}
    frames.push({id,pose,width:960,height:540})
   }
  }
  if(ids&&frames.length!==ids.size)throw Error('Unknown or duplicate corridor station')
  return frames
 }
 if(audit.corridor==='Nathan Road'){
  const pairs=audit.cameras.map(({id,metres,view,width,height})=>{
   const pose=batch.nathanStart(net,metres)
   if(!pose)throw Error('Missing carriageway at '+metres+' m')
   return [{id,pose:{...pose,view},width,height},{id:'d'+metres,pose,width:960,height:540}]
  })
  const frames=[...pairs.map(p=>p[0]),...pairs.map(p=>p[1])].filter(f=>!ids||ids.has(f.id))
  if(ids&&frames.length!==ids.size)throw Error('Unknown or duplicate corridor station')
  return frames
 }
 if(!Array.isArray(audit))return routeFrames(net,audit,Number(process.env.FRAMES||5),baseline)
 const chosen=[]
 for(const r of audit){
  const frames=r.frames.filter(f=>!ids||ids.has(f.id))
  if(!frames.length)continue
  const trip=namedItinerary(net,r.from,r.to)
  if(Math.abs(trip.distance-r.metres)>1)throw Error('Route changed at '+r.number)
  for(const {id,d,way} of frames){
   const pose=trip.sample(d)
   if(pose.e.r.id!==way)throw Error('Road changed at '+id)
   chosen.push({id,pose})
  }
 }
 if(ids&&chosen.length!==ids.size)throw Error('Camera IDs missing or duplicated')
 return chosen
}
// Native canvas decodes a Buffer instead of a browser blob URL.
const urls=new Map()
URL.createObjectURL=blob=>{const key='blob:'+urls.size;urls.set(key,blob);return key}
URL.revokeObjectURL=key=>urls.delete(key)
class SurveyImage extends Image{
 set src(key){if(urls.has(key))this.blob=urls.get(key);else super.src=key}
 get src(){return super.src}
 async decode(){
  if(this.blob)super.src=Buffer.from(await this.blob.arrayBuffer())
  return super.decode()
 }
}
const canvas={width:960,height:720,style:{},addEventListener(){},getContext:()=>gl}
const gl=surface(canvas)
const el={style:{},addEventListener(){},setAttribute(){},classList:{toggle(){}},get valueAsNumber(){return Number(this.value)},value:'100'}
const els=new Map([['view',canvas]])
const document={
 getElementById(k){if(!els.has(k))els.set(k,Object.create(el));return els.get(k)},
 querySelectorAll:()=>[],createElement:k=>k==='canvas'?createCanvas(1,1):Object.create(el),
 addEventListener(){},createElementNS:(_,k)=>document.createElement(k)
}
process.chdir('dist')
Object.assign(globalThis,{document,Image:SurveyImage,ImageData,HTMLCanvasElement:createCanvas(1,1).constructor,
 window:globalThis,self:globalThis,innerWidth:960,innerHeight:720,devicePixelRatio:1,
 addEventListener(){},removeEventListener(){},
 fetch:async url=>new Response(readFileSync(url))})
mkdirSync(folder,{recursive:true})
globalThis.batch={
 corridor:audit?.corridor||Boolean(audit?.[0]?.lines),
 current:()=>regional?83:31,failed(){process.exitCode=1},
 async connect(stops,take){
  let frames
  if(regional){
   const {regionalPhotos}=await import('../regional-photos.js')
   const {cameraFor}=await import('../road-review.js?camera')
   const selected=process.argv.slice(3).map(Number)
   frames=regionalPhotos.flatMap((row,i)=>{
    if(selected.length&&!selected.includes(i+1))return []
    const pose=stops[i+83]
    if(pose.profile.id!==row.id)throw Error('Photo index mismatch '+row.id)
    const scale=Math.min(1,1080/row.width,1080/row.height)
    return [{id:row.id,pose,view:cameraFor(row,pose.profile),width:Math.round(row.width*scale),height:Math.round(row.height*scale)}]
   })
  }else frames=stations(batch.net)
  if(!frames.length)throw Error('No matching camera stations')
  for(const [i,row] of frames.entries()){
   if(!/^[A-Za-z0-9_-]+$/.test(row.id))throw Error('Invalid station ID')
   const {pose,width=576,height=324}=row
   if(batch.survey){
    batch.survey.update(pose.x,pose.z)
    await batch.survey.settled()
   }
   if(batch.stream){
    batch.city.update(pose.x,pose.z,Infinity)
    await batch.stream.settled(pose.x,pose.z,pose.ang)
   }
   batch.city.update(pose.x,pose.z,Infinity)
   // Drain streamed streetscape work for stills only.
   for(let j=0;j<32;j++){
    batch.frontage?.(pose.x,pose.z,0)
    batch.pavement?.(pose.x,pose.z,0)
   }
   await batch.city.shopReady?.()
   if(row.view)take(pose,row.view,{width,height})
   else batch.chase(pose,{width,height})
   const ab=Buffer.alloc(width*height*4)
   gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,ab)
   const err=gl.getError()
   if(err)throw Error(row.id+' GLES error '+err)
   const out=createCanvas(width,height),c=out.getContext('2d'),image=c.createImageData(width,height)
   for(let y=0;y<height;y++)image.data.set(ab.subarray(y*width*4,(y+1)*width*4),(height-y-1)*width*4)
   c.putImageData(image,0,0)
   const bytes=out.toBuffer('image/webp',91)
   if(bytes.length<2500)throw Error('Empty capture '+row.id)
   writeFileSync(folder+'/'+row.id+'.webp',bytes)
   console.log(i+1,frames.length,row.id,pose.e.r.id,bytes.length)
  }
  if(!regional&&!Array.isArray(audit)&&!audit.corridor){
   writeFileSync(folder+'/routes.json',JSON.stringify(audit))
   await writeReport(audit,frames,folder,baseline)
  }
  process.exitCode=0
 }
}
// Replace only the interactive controls and gallery sink. main.js drives
// the actual game load, streaming, traffic, photo camera and render loop.
registerHooks({load(url,context,next){
 if(url.endsWith('/main.js')){
  const loaded=next(url,context)
  const source=String(loaded.source)
  const hook='return (await gallery).connect'
  if(!source.includes(hook))throw Error('Missing capture hook')
  return {...loaded,source:source.replace(hook,`
   Object.assign(globalThis.batch,{net,city,frontage,pavement,nathanStart,survey:surveyModels,stream:streamed,
    chase(p,size){
     if(globalThis.batch.corridor){lighting(p.view?.time||"day");rain(false)}
     streets(p.x,p.z,0,Infinity)
     paint?.(p.x,p.z,Infinity)
     for(let j=0;j<60;j++){viaducts(p.x,p.z);regionalSpans(p.x,p.z)}
     capture(p,size)
    }
   })
   return (await gallery).connect`)}
 }
 const mock=url.endsWith('/road-review.js')?'export const startReview=()=>globalThis.batch':
 url.endsWith('/ui.js')?'export const $=id=>document.getElementById(id),soundIcon=()=>{},tell=()=>{},createUI=()=>({showPhoto(){},update(){}})':
 url.endsWith('/garage.js')?'export const garage=()=>({})':null
 return mock?{source:mock,format:'module',shortCircuit:true}:next(url,context)
}})
process.exitCode=1
await import('../main.js')
