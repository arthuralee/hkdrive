// Run from the repository root with Node 24, Mesa EGL/GLES and Noto CJK.
// npm install --prefix capture && node build.mjs && node capture/lanes.mjs <narrow way IDs>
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
process.chdir('dist')
Object.assign(globalThis,{document,Image,ImageData,HTMLCanvasElement:createCanvas(1,1).constructor,
 window:globalThis,self:globalThis,innerWidth:960,innerHeight:720,devicePixelRatio:1,
 location:{search:'?review=regional'},matchMedia:()=>({matches:false}),addEventListener(){},removeEventListener(){},
 fetch:async url=>new Response(readFileSync(url))})
const folder='../lane-views'
mkdirSync(folder,{recursive:true})
globalThis.batch={
 current:()=>83,failed(){process.exitCode=1},
 async connect(stops,take){
  const {rows}=JSON.parse(readFileSync('../lane-results.json'))
  const targets=process.argv.slice(2).map(Number)
  const net=globalThis.batch.net
  for(const [i,id] of targets.entries()){
   const row=rows.find(r=>r.id===id)
   const path=net.links.filter(e=>e.r.id===id&&e.r.p.at(row.start?0:-1).join()===[row.x,row.z].join()&&(!e.rev||e.id<e.rev.id))
   const behind=Math.min(row.length-1,row.run*.58+21)
   let distance=row.start?behind:row.length-behind
   let e=path.at(-1)
   for(const edge of path){
    if(distance<=edge.len){e=edge;break}
    distance-=edge.len
   }
   const t=Math.max(0,Math.min(e.len,distance)),pos=net.pose(e,t,0)
   const heading=Math.atan2(row.x-pos.x,pos.z-row.z)*180/Math.PI
   const stop={e,t,profile:{id:'lane-'+id,heading}}
   const width=960,height=660
   take(stop,{heading,pitch:-43,elevation:25,fov:60},{width,height})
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
  return {...loaded,source:String(loaded.source).replace('const net=network(data)','const net=globalThis.batch.net=network(data)')}
 }
 const mock=url.endsWith('/road-review.js')?'export const startReview=()=>globalThis.batch':
 url.endsWith('/ui.js')?'export const $=id=>document.getElementById(id),soundIcon=()=>{},tell=()=>{},createUI=()=>({showPhoto(){},update(){}})':
 url.endsWith('/garage.js')?'export const garage=()=>({})':null
 return mock?{source:mock,format:'module',shortCircuit:true}:next(url,context)
}})
await import('../main.js')
