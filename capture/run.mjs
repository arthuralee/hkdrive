// Run from the repository root with Node 24, Mesa EGL/GLES and Noto CJK.
// npm install --prefix capture && node build.mjs && node capture/run.mjs
import {registerHooks} from 'node:module'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createCanvas,Image,ImageData} from '@napi-rs/canvas'
import {surface} from './mesa.mjs'
import {regionalPhotos} from '../regional-photos.js'
import {cameraFor} from '../road-review.js?camera'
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
const folder='../references/regional/renders'
mkdirSync(folder,{recursive:true})
globalThis.batch={
 current:()=>83,failed(){process.exitCode=1},
 async connect(stops,take){
  for(const [i,row] of regionalPhotos.entries()){
   if(process.argv.length>2&&!process.argv.slice(2).includes(String(i+1)))continue
   const stop=stops[i+83]
   if(stop.profile.id!==row.id)throw Error(row.id)
   const scale=Math.min(1,1080/row.width,1080/row.height)
   const width=Math.round(row.width*scale),height=Math.round(row.height*scale)
   take(stop,cameraFor(row,stop.profile),{width,height})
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
 const mock=url.endsWith('/road-review.js')?'export const startReview=()=>globalThis.batch':
 url.endsWith('/ui.js')?'export const $=id=>document.getElementById(id),soundIcon=()=>{},tell=()=>{},createUI=()=>({showPhoto(){},update(){}})':
 url.endsWith('/garage.js')?'export const garage=()=>({})':null
 return mock?{source:mock,format:'module',shortCircuit:true}:next(url,context)
}})
await import('../main.js')
