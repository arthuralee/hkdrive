// Run from the repository root with Node 24, Mesa EGL/GLES and Noto CJK.
// npm install --prefix capture && node build.mjs && node capture/pilot.mjs before  (repeat for survey and after)
import {resolve} from 'node:path'
import {registerHooks} from 'node:module'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createCanvas,Image,ImageData} from '@napi-rs/canvas'
import {surface} from './mesa.mjs'
import {regionalPhotos} from '../regional-photos.js'
import {routeFrames,writeReport} from './routes.mjs'
const audit=process.env.ROUTES&&JSON.parse(readFileSync(process.env.ROUTES))
const baseline=process.env.BASELINE&&{...JSON.parse(readFileSync(resolve(process.env.BASELINE,'routes.json'))),dir:resolve(process.env.BASELINE)}
const street=process.env.STREET==='1'
const lighting=street||process.env.LIGHT==='1'
const suite=street?'street-views':'light-views'
const retail=process.env.SHOPS==='1', mobile=(lighting||retail)&&process.env.MOBILE==='1'
const wide=process.env.CITY==='1'
const views=lighting?JSON.parse(readFileSync(suite+'.json')):retail?JSON.parse(readFileSync('shop-views.json')):wide?JSON.parse(readFileSync('city-views.json')):JSON.parse(readFileSync('pilot-views.json'))
const pass=process.argv[2]
if(!['before','after','survey'].includes(pass))throw Error('Specify before, survey or after')
import {cameraFor} from '../road-review.js?camera'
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
 location:{search:lighting?'?review=roads'+(mobile?'&mobile=1':''):retail?'?review=roads&shops='+(pass==='before'?0:1)+(mobile?'&mobile=1':''):'?review=roads'+({before:'&pilot=0',survey:'&pilot=survey',after:'&pilot=1'}[pass])},matchMedia:()=>({matches:false}),addEventListener(){},removeEventListener(){},
 fetch:async url=>new Response(readFileSync(url))})
const folder=audit?'../../route-captures':lighting?'../'+suite+'/'+(mobile?'mobile-':'')+pass:retail?'../shop-views/'+(mobile?'mobile-':'')+pass:(wide?'../city-views/':'../pilot-views/')+pass
mkdirSync(folder,{recursive:true})
globalThis.batch={
 current:()=>31,failed(){process.exitCode=1},
 async connect(stops,take){
  const rows=JSON.parse(readFileSync('road-photos/index.json'))
  if(wide||lighting)rows.push(...regionalPhotos)
  const stats=[]
  const frames=audit?routeFrames(batch.net,audit,Number(process.env.FRAMES||5),baseline):views
  for(const [i,row] of frames.entries()){
   if(process.argv.length>3&&!process.argv.slice(3).includes(String(row.id)))continue
   const ref=(row.ref??row.id)-1,reference=rows[ref]
   const pose=row.pose??(reference?stops[ref]:batch.net.nearest(row.x,row.z,row.heading*Math.PI/180,e=>!e.r.tunnel&&(row.way?row.way===e.r.id:!e.r.deck)))
   const stop=reference?pose:{...pose,profile:{id:'pilot-'+row.id,heading:row.heading}}
   const width=audit?576:lighting?(mobile?720:960):reference?Math.round(800*Math.min(1,reference.width/reference.height)):retail?mobile?780:1120:880
   const height=audit?324:lighting?(mobile?405:540):reference?Math.round(800*Math.min(1,reference.height/reference.width)):retail?mobile?440:630:504
   const view=reference?cameraFor(reference,stop.profile):{heading:row.heading,pitch:row.pitch??1,rain:!!row.rain,elevation:lighting?2.25:retail?1.65:3.4,fov:row.fov??59,time:row.time??'day'}
   if(batch.survey){
    batch.survey.update(pose.x,pose.z)
    await batch.survey.settled()
   }
   if(batch.stream){
    batch.city.update(pose.x,pose.z,Infinity)
    await batch.stream.settled(pose.x,pose.z)
    console.log('Local survey models',batch.stream.stats)
   }
   if(audit||lighting||retail){batch.city.update(pose.x,pose.z,Infinity);await batch.city.shopReady?.()}
   if(audit)batch.chase(pose,{width,height})
   else take(stop,view,{width,height})
   const info=batch.stats()
   const rec={id:row.id,x:pose.x,z:pose.z,way:pose.e.r.id,road:pose.e.r.en,...info}
   if(street){
    rec.parked=batch.traffic.cars.filter(c=>c.parked).length
    rec.moving=batch.traffic.cars.length-rec.parked
   }
   if(lighting && process.env.BENCH && i<2){
    // Warm driver caches, then fence each draw. This measures the repeat
    // frame (no shadow refresh) on software GLES, not interactive phone FPS.
    const samples=[]
    for(let n=0;n<6;n++){
     const t=performance.now()
     batch.redraw();gl.finish()
     if(n) samples.push(Math.round(performance.now()-t))
    }
    rec.renderMs=samples
   }
   stats.push(rec)
   writeFileSync(folder+'/stats.json',JSON.stringify(stats,null,1))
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
   console.log(i+1,row.id,width,height,bytes.length,Math.round(process.memoryUsage().rss/1e6))
  }
  if(audit&&process.argv.length===3){
   writeFileSync(folder+'/routes.json',JSON.stringify(audit))
   await writeReport(audit,frames,folder,baseline)
  }
 }
}
// Replace only the interactive controls and gallery sink. main.js drives
// the actual game load, streaming, traffic, photo camera and render loop.
registerHooks({load(url,context,next){
 if(url.endsWith('/main.js')){
  const loaded=next(url,context)
  return {...loaded,source:String(loaded.source).replace('return (await gallery).connect',`
   globalThis.batch.chase=(p,size)=>{
    streets(p.x,p.z,0,Infinity);paint?.(p.x,p.z,Infinity)
    capture(p,size)
   }
   return (await gallery).connect`).replace('const surveyModels=','const surveyModels=globalThis.batch.survey=').replace('const streamed=','const streamed=globalThis.batch.stream=').replace('const trafficSim=traffic(','const trafficSim=globalThis.batch.traffic=traffic(').replace('const city=buildCity','const city=globalThis.batch.city=buildCity').replace('const net=network(data)','const net=globalThis.batch.net=network(data);globalThis.batch.redraw=()=>renderCrossing(renderer,scene,camera,world);globalThis.batch.stats=()=>({...renderer.info.render,textures:renderer.info.memory.textures})')}
 }
 const mock=url.endsWith('/road-review.js')?'export const startReview=()=>globalThis.batch':
 url.endsWith('/ui.js')?'export const $=id=>document.getElementById(id),soundIcon=()=>{},tell=()=>{},createUI=()=>({showPhoto(){},update(){}})':
 url.endsWith('/garage.js')?'export const garage=()=>({})':null
 return mock?{source:mock,format:'module',shortCircuit:true}:next(url,context)
}})
await import('../main.js')
