// Run from the repository root with Node 24, Mesa EGL/GLES and Noto CJK.
// node capture/cotton.mjs <folder> [stations in metres]
// DRIVE=1 node capture/cotton.mjs follows the first 1.45 km with the
// player taxi. DRIVE=full continues to The Peak. No NPC traffic in drives.
import {cottonRoute,cottonViews} from '../cotton-route.mjs'
import {camera} from './flyovers.mjs'
import {registerHooks} from 'node:module'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createCanvas,Image,ImageData} from '@napi-rs/canvas'
import {surface} from './mesa.mjs'
const canvas={width:960,height:720,style:{},addEventListener(){},getContext:()=>gl}
const gl=surface(canvas)
const el={style:{},addEventListener(){},setAttribute(){},classList:{toggle(){}},get valueAsNumber(){return Number(this.value)},value:'100'}
const els=new Map([['view',canvas]])
const document={
 getElementById(k){if(!els.has(k))els.set(k,Object.create(el));return els.get(k)},
 querySelectorAll:()=>[],createElement:k=>k==='canvas'?createCanvas(1,1):Object.create(el),
 addEventListener(){},createElementNS:(_,k)=>document.createElement(k)
}
const review=process.env.FLYOVERS&&JSON.parse(readFileSync(process.env.FLYOVERS))
process.chdir('dist')
Object.assign(globalThis,{document,Image,ImageData,HTMLCanvasElement:createCanvas(1,1).constructor,
 window:globalThis,self:globalThis,innerWidth:960,innerHeight:720,devicePixelRatio:1,
 location:{search:'?review=regional'},matchMedia:()=>({matches:false}),addEventListener(){},removeEventListener(){},
 fetch:async url=>new Response(readFileSync(url))})
const folder='../'+(process.argv[2]||'cotton-views/after')
if(!process.env.DRIVE)mkdirSync(folder,{recursive:true})
globalThis.batch={
 current:()=>83,failed(){process.exitCode=1},
 async connect(stops,take){
  const trip=cottonRoute(batch.net,!process.env.ADMIRALTY)
  if(process.env.DRIVE){
   trip.full=process.env.DRIVE==='full'
   const {climb}=await import('../peak-check.js')
   return climb(batch.world,false,trip)
  }
  const {sample}=trip
  const targets=review?review.map(r=>r.way):process.argv.length>3?process.argv.slice(3).map(Number):
    cottonViews
  for(const [i,id] of targets.entries()){
   const d=Math.abs(id),high=!review&&id<0,view=review&&camera(batch.net,review[i]),p=view?.p??sample(d),aim=view?null:sample(d+18)
   const heading=view?.heading??Math.atan2(aim.x-p.x,p.z-aim.z)*180/Math.PI
   const stop={...p,profile:{id:'cotton-'+id,heading}}
   const width=880,height=504
   const pitch=view?.pitch??(high?-37:Math.atan2(aim.y-p.y,18)*180/Math.PI-9)
   take(stop,{heading,pitch,elevation:high?22:3.7,fov:60},{width,height})
   const ab=Buffer.alloc(width*height*4)
   gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,ab)
   const err=gl.getError()
   if(err)throw Error(id+' GLES error '+err)
   const out=createCanvas(width,height),c=out.getContext('2d'),image=c.createImageData(width,height)
   for(let y=0;y<height;y++)image.data.set(ab.subarray(y*width*4,(y+1)*width*4),(height-y-1)*width*4)
   c.putImageData(image,0,0)
   const bytes=out.toBuffer('image/webp',91)
   if(bytes.length<2500)throw Error('Empty capture '+id)
   writeFileSync(folder+'/'+id+'.webp',bytes)
   console.log(i+1,id,width,height,bytes.length,Math.round(process.memoryUsage().rss/1e6))
  }
 }
}
// Replace only the interactive controls and gallery sink. main.js drives
// the actual game load, streaming, traffic, photo camera and render loop.
registerHooks({load(url,context,next){
 if(url.endsWith('/main.js')){
  const loaded=next(url,context)
  return {...loaded,source:String(loaded.source).replace('const net=network(data)','const net=globalThis.batch.net=network(data)').replace('return (await gallery).connect',`
   globalThis.batch.world={scene,net,hero,collisions:contact,surfaceAt:median,load(x,z){
    ground(x,z);green(x,z);streets(x,z,0,Infinity);city.update(x,z,Infinity)
    tram(x,z,0,0);streetLife(x,z,0);detailedRoads(x,z);viaducts(x,z)
    regionalSpans(x,z);canopy(x,z);lrt(x,z);for(const update of streetscapes)update(x,z)
   }}
   return (await gallery).connect`)}
 }
 const mock=url.endsWith('/road-review.js')?'export const startReview=()=>globalThis.batch':
 url.endsWith('/ui.js')?'export const $=id=>document.getElementById(id),soundIcon=()=>{},tell=()=>{},createUI=()=>({showPhoto(){},update(){}})':
 url.endsWith('/garage.js')?'export const garage=()=>({})':null
 return mock?{source:mock,format:'module',shortCircuit:true}:next(url,context)
}})
await import('../main.js')
