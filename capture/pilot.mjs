// Run from the repository root with Node 24, Mesa EGL/GLES and Noto CJK.
// npm install --prefix capture && node build.mjs && node capture/pilot.mjs before  (repeat for survey and after)
import {registerHooks} from 'node:module'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createCanvas,Image,ImageData} from '@napi-rs/canvas'
import {surface} from './mesa.mjs'
import {regionalPhotos} from '../regional-photos.js'
const wide=process.env.CITY==='1'
const views=wide?JSON.parse(readFileSync('city-views.json')):JSON.parse(readFileSync('pilot-views.json'))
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
 location:{search:'?review=roads'+({before:'&pilot=0',survey:'&pilot=survey',after:'&pilot=1'}[pass])},matchMedia:()=>({matches:false}),addEventListener(){},removeEventListener(){},
 fetch:async url=>new Response(readFileSync(url))})
const folder=(wide?'../city-views/':'../pilot-views/')+pass
mkdirSync(folder,{recursive:true})
globalThis.batch={
 current:()=>31,failed(){process.exitCode=1},
 async connect(stops,take){
  const rows=JSON.parse(readFileSync('road-photos/index.json'))
  if(wide)rows.push(...regionalPhotos)
  const stats=[]
  for(const [i,row] of views.entries()){
   if(process.argv.length>3&&!process.argv.slice(3).includes(String(row.id)))continue
   const reference=rows[row.id-1]
   const pose=reference?stops[row.id-1]:batch.net.nearest(row.x,row.z,row.heading*Math.PI/180,e=>!e.r.deck&&!e.r.tunnel)
   const stop=reference?pose:{...pose,profile:{id:'pilot-'+row.id,heading:row.heading}}
   const width=reference?Math.round(800*Math.min(1,reference.width/reference.height)):880
   const height=reference?Math.round(800*Math.min(1,reference.height/reference.width)):504
   const view=reference?cameraFor(reference,stop.profile):{heading:row.heading,pitch:row.pitch,elevation:3.4,fov:59,time:'day'}
   if(batch.survey){
    batch.survey.update(pose.x,pose.z)
    await batch.survey.settled()
   }
   if(batch.stream){
    batch.city.update(pose.x,pose.z,Infinity)
    await batch.stream.settled(pose.x,pose.z)
    console.log('Local survey models',batch.stream.stats)
   }
   take(stop,view,{width,height})
   const info=batch.stats()
   const rec={id:row.id,x:pose.x,z:pose.z,way:pose.e.r.id,road:pose.e.r.en,...info}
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
 }
}
// Replace only the interactive controls and gallery sink. main.js drives
// the actual game load, streaming, traffic, photo camera and render loop.
registerHooks({load(url,context,next){
 if(url.endsWith('/main.js')){
  const loaded=next(url,context)
  return {...loaded,source:String(loaded.source).replace('const surveyModels=','const surveyModels=globalThis.batch.survey=').replace('const streamed=','const streamed=globalThis.batch.stream=').replace('const city=buildCity','const city=globalThis.batch.city=buildCity').replace('const net=network(data)','const net=globalThis.batch.net=network(data);globalThis.batch.stats=()=>({...renderer.info.render,textures:renderer.info.memory.textures})')}
 }
 const mock=url.endsWith('/road-review.js')?'export const startReview=()=>globalThis.batch':
 url.endsWith('/ui.js')?'export const $=id=>document.getElementById(id),soundIcon=()=>{},tell=()=>{},createUI=()=>({showPhoto(){},update(){}})':
 url.endsWith('/garage.js')?'export const garage=()=>({})':null
 return mock?{source:mock,format:'module',shortCircuit:true}:next(url,context)
}})
await import('../main.js')
