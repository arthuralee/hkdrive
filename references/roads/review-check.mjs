// Run after building. Optionally supply the HTML downloaded from ?review=roads.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {cameraFor} from '../../road-review.js'
import {profiles} from '../../photo-roads.js'

const read=name=>readFileSync(new URL(name,import.meta.url))
const packed=name=>read('../../dist/road-photos/'+name)
const catalog=JSON.parse(read('manifest.json'))
const previews=JSON.parse(packed('index.json'))
assert.deepEqual(previews,JSON.parse(read('previews/index.json')))
assert.equal(previews.length,profiles.length)
const file=process.argv[2]
const articles=file?readFileSync(file,'utf8').split('<article id="road-').slice(1):null
if(articles)assert.equal(articles.length,previews.length)
const frames=new Set()
for(const [i,row] of previews.entries()){
 const {id,road,width,height}=row
 assert.equal(id,i+1)
 assert.equal(road,profiles[i].road)
 for(const key of ['road','source','credit','licenses','spot','note'])assert.deepEqual(row[key],catalog[i][key],road)
 const view=cameraFor(row,profiles[i])
 for(const key of ['heading','pitch','elevation','fov'])assert(Number.isFinite(view[key]),road+' '+key)
 assert(view.fov>0&&view.fov<180&&view.elevation>0,road)
 const photo=packed(id+'.webp')
 assert(photo.equals(read('previews/'+id+'.webp')),road)
 assert.equal(photo.toString('ascii',8,16),'WEBPVP8 ',road)
 assert.equal(photo.readUInt32LE(4)+8,photo.length,road)
 assert.equal(photo.readUInt16LE(26)&16383,width,road)
 assert.equal(photo.readUInt16LE(28)&16383,height,road)
 if(!articles)continue
 const article=articles[i]
 assert(article.startsWith(id+'">'),road)
 const images=[...article.matchAll(/<img [^>]*src="([^"]+)"/g)]
 assert.equal(images.length,2,road)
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
