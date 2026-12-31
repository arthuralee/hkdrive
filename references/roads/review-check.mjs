// Run after building. Optionally supply the HTML downloaded from ?review=roads.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {cameraFor} from '../../road-review.js'
import {publishable} from './public-policy.mjs'
import {profiles} from '../../photo-roads.js'

const read=name=>readFileSync(new URL(name,import.meta.url))
const packed=name=>read('../../dist/road-photos/'+name)
const catalog=JSON.parse(read('manifest.json'))
const previews=JSON.parse(packed('index.json'))
assert.deepEqual(previews,JSON.parse(read('previews/index.json')))
assert.equal(previews.length,profiles.length)
assert.deepEqual(readdirSync(new URL('../../dist/road-photos/',import.meta.url)).sort(),['index.json',...catalog.filter(publishable).map(r=>r.id+'.webp')].sort())
const file=process.argv[2]
const articles=file?readFileSync(file,'utf8').split('<article id="road-').slice(1):null
if(articles)assert.equal(articles.length,previews.length)
const frames=new Set()
// Views audited as off-axis, elevated or wrongly positioned, plus Canton Road and Queensway.
const reframed=new Set([3,4,6,11,16,23,29,37,39,47,50,51,52,53,54,57,58,60,61,62,65,67,69,72,75,76,77,79,83])
for(const [i,row] of previews.entries()){
 const {id,road,width,height}=row
 assert.equal(id,i+1)
 assert.equal(road,profiles[i].road)
 for(const key of ['road','source','credit','licenses','spot','note'])assert.deepEqual(row[key],catalog[i][key],road)
 const view=cameraFor(row,profiles[i])
 for(const key of ['heading','pitch','elevation','fov'])assert(Number.isFinite(view[key]),road+' '+key)
 assert(view.fov>0&&view.fov<180&&view.elevation>0,road)
 if(reframed.has(id)){
  assert(Number.isFinite(view.east)&&Number.isFinite(view.south),road)
  assert(Math.hypot(view.east,view.south)>0&&Math.hypot(view.east,view.south)<80,road)
  assert(view.framing?.length&&Math.abs(view.pitch)<90&&view.fov<=100,road)
 }else assert.equal(view.east,undefined,road)
 assert.equal(row.hasPhoto,publishable(catalog[i]),road)
 if(!row.hasPhoto){
  assert.throws(()=>packed(id+'.webp'),{code:'ENOENT'})
  assert.throws(()=>read('previews/'+id+'.webp'),{code:'ENOENT'})
  if(articles)assert(!articles[i].includes('data:image/webp;base64,'),road)
  continue
 }
 const photo=packed(id+'.webp')
 assert(photo.equals(read('previews/'+id+'.webp')),road)
 assert.equal(photo.toString('ascii',8,16),'WEBPVP8 ',road)
 assert.equal(photo.readUInt32LE(4)+8,photo.length,road)
 assert.equal(photo.readUInt16LE(26)&16383,width,road)
 assert.equal(photo.readUInt16LE(28)&16383,height,road)
 if(!articles)continue
 const article=articles[i]
 assert(article.startsWith(id+'">'),road)
 assert.equal(article.includes('<b>Reframed</b>'),reframed.has(id),road)
 const images=[...article.matchAll(/<img [^>]*src="([^"]+)"/g)]
 assert.equal(images.length,article.includes('<figure class="old">')?3:2,road)
 assert.equal(images[0][1],'data:image/webp;base64,'+photo.toString('base64'),road)
 const prefix='data:image/jpeg;base64,'
 assert(images[1][1].startsWith(prefix),road)
 const frame=Buffer.from(images[1][1].slice(prefix.length),'base64')
 assert.equal(frame.readUInt16BE(0),0xffd8,road)
 assert.equal(frame.readUInt16BE(frame.length-2),0xffd9,road)
 const hash=createHash('sha256').update(frame).digest('hex')
 assert(!frames.has(hash),'Duplicate frame at '+road)
 frames.add(hash)
}
console.log(previews.length,'packed road photos and camera profiles verified')
if(articles)console.log(frames.size,'distinct game frames paired with their reference images')
