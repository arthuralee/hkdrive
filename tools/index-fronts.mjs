// Run in a separate process so network fitting never mutates the map archive
// or retains the navigation graph while the release payload is compressed.
import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {setTerrain} from '../elevation.js'
import {network} from '../net.js'
import {regionalMap} from '../regions.js'
import {prepareRuralBuildings} from '../visual-rural.js'
import {indexFronts} from '../corridor-fronts.js'

const grid=gunzipSync(fs.readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const data=JSON.parse(fs.readFileSync(0))
await regionalMap(data,async name=>new Uint8Array(fs.readFileSync('regional/'+name)))
prepareRuralBuildings(data)
network(data)
process.stdout.write(JSON.stringify(indexFronts(data)))
