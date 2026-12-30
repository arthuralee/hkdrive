import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {streets,streetZone} from './shop-zones.js'
import {unpackRetail} from './buildings.js'
const data=JSON.parse(gunzipSync(readFileSync('dist/kowloon.bin')))
const {edges}=unpackRetail(data,true)
const bays=[...edges.values()].flatMap(faces=>faces.flatMap(([,bays])=>bays)).filter(b=>b.street)
for(const {id} of streets){
 const row=bays.filter(b=>b.street===id)
 console.log(id,row.length,Math.round(row.reduce((n,b)=>n+b.u1-b.u0,0)),'frontage m',row.filter(b=>b.lobby).length,'lobbies')
 if(process.argv.includes('--list'))console.log(row.map(b=>[Math.round(b.sx),Math.round(b.sz),b.zh,b.en,b.kind].join(' ')).join('\n'))
 assert(row.length>10)
 for(const b of row)assert(b.u1-b.u0>3.39&&streetZone(b.sx,b.sz,35))
}
import {displayPanel} from './shop-atlas.js'
import {makeOcclusionAtlas} from './pilot-lighting.js'
assert(![...unpackRetail(data).edges.values()].some(f=>f.some(([,b])=>b[0].street)))
assert(bays.every(b=>displayPanel(b)>=0&&displayPanel(b)<16 && !b.lobby||b.lobby&&!b.mapped))
console.log('Pilot bays',bays.length,'named',bays.filter(b=>b.mapped).length,'lobbies',bays.filter(b=>b.lobby).length,'returns',bays.filter(b=>b.return).length)
const atlas=makeOcclusionAtlas([],bays)
for(const {line} of streets){
 const [x,z]=line[0]
 atlas.update(x,z,true)
 assert(atlas.texture.image.data.some(p=>p>15))
 atlas.update(x,z,false)
 assert(atlas.texture.image.data.every(p=>p===0))
}
