// Load the same road graph and elevation grids as main.js. Render-only data
// (building footprints, artwork, surface pages) is unnecessary for structure tests.
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {setTerrain,setRegionalTerrain} from './elevation.js'
import {network} from './net.js'
const read=name=>gunzipSync(readFileSync('dist/'+name+'.bin'))
const samples=name=>{
 const b=read(name)
 return new Int16Array(b.buffer,b.byteOffset,b.byteLength/2)
}
export function auditNetwork(raw=false,sourceTerrain=false,skipVerticalCurves=sourceTerrain){
 setTerrain(samples('terrain'))
 setRegionalTerrain(samples(sourceTerrain?'../regional/regional-terrain':'regional-terrain'))
 const {roads,bans,signals,tracks}=JSON.parse(read('kowloon'))
 const region=JSON.parse(read('regional-roads'))
 const data={skipVerticalCurves,roads:roads.concat(region.roads),bans:bans.concat(region.bans),signals:signals.concat(region.signals),tracks}
 return {data,net:network(data,raw)}
}
