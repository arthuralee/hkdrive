// Reference points used by the local survey cache.
import {profiles} from '../photo-roads.js'
import {regionalPhotos} from '../regional-photos.js'
import {regionStarts} from '../regional-places.js'
import fs from 'node:fs'
import {gzipSync} from 'node:zlib'
const views=[...profiles,...regionalPhotos,...regionStarts.map(([district,,road,x,z,heading])=>({district,road,x,z,heading}))]
fs.writeFileSync('../views.json',JSON.stringify(views.map(({road,x,z,heading,district})=>[road,x,z,heading,district])))
fs.mkdirSync('../cache',{recursive:true})
const catalog={}
for(const f of fs.readdirSync('../cache').filter(f=>f.endsWith('.json'))){
 const rows=Object.entries(JSON.parse(fs.readFileSync('../cache/'+f)))
 catalog[f.split('.')[0]]=rows.filter(([, [a,b]])=>b-a<=3000000).map(([id,[a,b]])=>[id,a,b])
}
if(Object.keys(catalog).length)fs.writeFileSync('pilot-data/index.bin',gzipSync(JSON.stringify(catalog)))
