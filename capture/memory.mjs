// Run from the repository root with Node 24, Mesa EGL/GLES and Noto CJK.
// npm install --prefix capture && node build.mjs && node --expose-gc capture/memory.mjs before  (repeat for after)
import {registerHooks} from 'node:module'
import {readFileSync} from 'node:fs'
import {createCanvas,Image,ImageData} from '@napi-rs/canvas'
import {surface} from './mesa.mjs'

const pass=process.argv[2],chase=process.argv.includes('--drive')
if(!['before','after','survey'].includes(pass))throw Error('Specify before, survey or after')

// Exercise the same versioned paths as the release bundle in drive mode.
const desktop=process.argv.includes('--desktop')
let transferred=0
if(chase)globalThis.ASSET_VERSIONS=(await import('../stream-pack.mjs')).assetVersions()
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
const events=new Map()
const canvas={width:960,height:720,style:{},addEventListener(name,fn){events.set(name,fn)},getContext:()=>gl}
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
 requestAnimationFrame:()=>0,location:{href:'https://example.invalid/',search:(chase?'?road=Nathan%20Road'+(desktop?'':'&mobile=1'):'?review=roads&mobile=1')+({before:'',survey:'&pilot=survey',after:'&pilot=1'}[pass])},matchMedia:()=>({matches:!desktop}),addEventListener(){},removeEventListener(){},
 fetch:async url=>{
  const [path,version]=url.split('?v=')
  if(chase&&version!==ASSET_VERSIONS[path]?.[0])throw Error('Stale version for '+path)
  const bytes=readFileSync(path)
  transferred+=bytes.length
  return new Response(bytes)
 }})
const memory=label=>{
 global.gc?.()
 const {heapUsed, arrayBuffers,rss}=process.memoryUsage()
 console.log(label,[heapUsed,arrayBuffers,rss].map(a=>Math.round(a/1e6)))
}
globalThis.mem=memory
function audit(scene){
 const attr=new Set(),tex=new Set(),byName=new Map()
 let M=0
 scene.traverse(o=>{
  if(o.geometry){
   for(const a of [...Object.values(o.geometry.attributes),o.geometry.index,o.instanceMatrix])if(a)attr.add(a.array.buffer)
   M++
  }
  for(const m of [o.material].flat())if(m?.map?.image)tex.add(m.map.image)
 })
 let bytes=0,images=0
 for(const t of tex){
  const mb=4*t.width*t.height/1e6
  const key=t.trace||t.src?.slice(0,20)||'other'
  byName.set(key,(byName.get(key)||0)+mb)
  images+=mb
 }
 for(const a of attr)bytes+=a.byteLength
 console.log('meshes',M,'attrMB',Math.round(bytes/1e6),'imageMB',Math.round(images),'count',tex.size)
 console.log([...byName].sort((a,b)=>b[1]-a[1]).slice(0,14).map(([k,v])=>[k,Math.round(v)]))
}
const create=document.createElement
document.createElement=k=>{
 const v=create(k)
 if(k==='canvas')v.trace=new Error().stack.split('\n')[2].split('/').pop().split(':').slice(0,2).join(':')
 return v
}
globalThis.driveCheck=async function({renderer,scene,keys,frame,player,stops,warp,surveyModels}){
 console.log('Initial game asset bytes',transferred)
 const at=performance.now()
 keys.add('KeyW')
 for(let j=1;j<=3;j++)frame(at+j*60)
 if(!(player.v>0))throw Error('No forward motion')
 console.log('Chase camera and throttle',player.v)
 keys.clear()
 events.get('webglcontextlost')({preventDefault(){}})
 const paused=player.v
 frame(at+250)
 if(player.v!==paused||els.get('cover').hidden)throw Error('Loss failed to pause')
 events.get('webglcontextrestored')()
 if(!els.get('cover').hidden)throw Error('Restore did not resume')
 // Only the application handlers are exercised. Physical GPU loss
 // and recovery remain device-specific.
 for(const id of [1,32,29,51,12,1,32,29,51,12,1]){
  const {e,t}=stops[id-1]
  warp({e,t})
  if(surveyModels){surveyModels.update(player.x,player.z);await surveyModels.settled()}
  frame(performance.now())
  const err=gl.getError()
  if(err)throw Error('GL error '+err)
  memory('drive '+id)
  console.log(renderer.info.memory)
 }
 audit(scene)
}
globalThis.batch={
 current:()=>31,failed(){process.exitCode=1},
 async connect(stops,take){
  memory('spawn');audit(batch.scene)
  if(process.env.ONLY_INIT)return
  for(const id of [32,29,1,51,12,32,1,29]){
    const stop=stops[id-1]
    if(batch.survey){batch.survey.update(stop.x,stop.z);await batch.survey.settled()}
    take(stop,{heading:stop.profile.heading,pitch:2,elevation:2.4,fov:60,time:'day'},{width:360,height:540})
    const err=gl.getError()
    if(err)throw Error('GL error '+err)
    memory('after '+id)
    console.log(batch.stats())
  }
  audit(batch.scene)
 }
}
// Replace only the interactive controls and gallery sink. main.js drives
// the actual game load, streaming, traffic, photo camera and render loop.
registerHooks({load(url,context,next){
 if(url.endsWith('/main.js')){
  const loaded=next(url,context)
  const source=String(loaded.source),hook='// Drive ready'
  if(!source.includes(hook))throw Error('Missing drive check hook')
  return {...loaded,source:source.replace(hook,'await driveCheck({renderer,scene,keys,frame,player,stops,warp,surveyModels})').replace("main().catch(e=>{","main().catch(e=>{process.exitCode=1;").replace('const surveyModels=','const surveyModels=globalThis.batch.survey=').replace('const step=async s=>{','const step=async s=>{globalThis.mem(s);').replace('const net=network(data)','const net=globalThis.batch.net=network(data);globalThis.batch.scene=scene;globalThis.batch.stats=()=>({...renderer.info.render,textures:renderer.info.memory.textures})')}
 }
 const mock=url.endsWith('/road-review.js')?'export const startReview=()=>globalThis.batch':
 url.endsWith('/ui.js')?'export const $=id=>document.getElementById(id),soundIcon=()=>{},tell=()=>{},createUI=()=>({showPhoto(){},update(){}})':
 url.endsWith('/garage.js')?'export const garage=()=>({})':null
 return mock?{source:mock,format:'module',shortCircuit:true}:next(url,context)
}})
await import('../main.js')
