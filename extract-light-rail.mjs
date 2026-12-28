// Usage: node extract-light-rail.mjs ../region-ways.ndjson
import {createReadStream,writeFileSync} from 'node:fs'
import {createInterface} from 'node:readline'
const lines=[]
for await(const line of createInterface({input:createReadStream(process.argv[2])})){
 if(!line.includes('"light_rail"'))continue
 const [id,t,p]=JSON.parse(line)
 if(t.railway!=='light_rail'||t.bridge||t.tunnel||+t.layer>0||t.service||t.access==='private'||p.length<2)continue
 lines.push(p)
}
writeFileSync('light-rail-lines.js','// Surface Light Rail tracks © OpenStreetMap contributors, ODbL.\nexport default '+JSON.stringify(lines)+'\n')
console.log(lines.length,lines.flat().length)
