import {packMap,assetVersions} from './stream-pack.mjs'
import {regionalPhotos} from './regional-photos.js'
import {photoCredits} from './street-photos.js'
import {setTerrain} from './elevation.js'
import {planRetail,packRetail} from './retail-data.mjs'
import {profiles} from './photo-roads.js'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {publishable} from './references/roads/public-policy.mjs'
import {build} from 'esbuild'
import zlib from 'node:zlib'
// Build only the current assets, including after switching releases.
fs.rmSync('dist',{recursive:true,force:true})
fs.mkdirSync('dist',{recursive:true})
fs.cpSync('references/regional/previews','dist/region-photos',{recursive:true})
// Never copy stale or unreviewed image files from the reference archive.
const roadManifest=JSON.parse(fs.readFileSync('references/roads/manifest.json','utf8'))
const roadIndex=JSON.parse(fs.readFileSync('references/roads/previews/index.json','utf8'))
if(roadIndex.length!==roadManifest.length)throw Error('Road reference index mismatch')
for(const [i,row] of roadManifest.entries()){
 const indexed=roadIndex[i], allowed=publishable(row)
 if(indexed.id!==row.id||indexed.hasPhoto!==allowed||indexed.credit!==row.credit||indexed.source!==row.source||JSON.stringify(indexed.licenses)!==JSON.stringify(row.licenses))throw Error('Road reference policy mismatch '+row.id)
 if(!allowed&&(row.file!==null||fs.existsSync('references/roads/previews/'+row.id+'.webp')))throw Error('Uncleared road image '+row.id)
}
fs.mkdirSync('dist/road-photos')
for(const row of roadManifest.filter(publishable))fs.copyFileSync('references/roads/previews/'+row.id+'.webp','dist/road-photos/'+row.id+'.webp')
fs.writeFileSync('dist/road-photos/index.json',JSON.stringify(roadIndex))
fs.copyFileSync('road-review.css','dist/road-review.css')
await build({entryPoints:['road-review.js'],bundle:true,minify:true,legalComments:'eof',target:'es2020',format:'esm',outfile:'dist/road-review.js'})
fs.cpSync('materials','dist/materials',{recursive:true})
fs.cpSync('sfx','dist/sfx',{recursive:true})
fs.cpSync('shop-eco','dist/shop-eco',{recursive:true})
fs.cpSync('shop-photos','dist/shop-photos',{recursive:true})
fs.copyFileSync('tools/landsd.csv','dist/landsd.csv')
fs.cpSync('regional','dist',{recursive:true})
execFileSync(process.execPath,['tools/pack-surface.mjs'])
fs.copyFileSync('terrain.bin','dist/terrain.bin')
fs.copyFileSync('template.html','dist/index.html')
const data=JSON.parse(fs.readFileSync('data.json'))
data.chunks=JSON.parse(zlib.gunzipSync(fs.readFileSync('lane-paving/chunks.bin')))
for(const file of fs.readdirSync('lane-paving'))if(file!=='chunks.bin')fs.copyFileSync('lane-paving/'+file,'dist/'+file)
const samples=zlib.gunzipSync(fs.readFileSync('terrain.bin'))
setTerrain(new Int16Array(samples.buffer,samples.byteOffset,samples.length/2))
data.retail=packRetail(data,planRetail(data))
data.retail.strips=packRetail(data,planRetail(data,true)).fronts
data.walkPaths=JSON.parse(fs.readFileSync('walk-paths.json'))
// Nathan Road pavement links sampled from the mapped surface polygons and clipped clear of the road network.
data.walkPaths.push(...JSON.parse(fs.readFileSync('nathan-walk-paths.json')))
// Keep the two street planners off the full Hong Kong scene graph at boot.
// Include the 64 m tile halo, pavement obstacle search and smoothing margin.
// Crossings can split roads after loading. Only building indices remain stable.
const boxes=JSON.parse(fs.readFileSync('corridors.json')).flatMap(c=>c.lines.flatMap(line=>
 line.slice(1).map(([x,z],i)=>[Math.min(x,line[i][0])-210,Math.min(z,line[i][1])-210,
  Math.max(x,line[i][0])+210,Math.max(z,line[i][1])+210])))
function streetIndex(core,regional){
 const cells=new Set(),key=(i,j)=>i*10000+j
 const visit=([x,z,l,r],test)=>{
  for(let i=Math.floor(x/100);i<=Math.floor(l/100);i++)
   for(let j=Math.floor(z/100);j<=Math.floor(r/100);j++)if(test(key(i,j)))return true
 }
 for(const box of boxes)visit(box,k=>{cells.add(k)})
 const result=[]
 function include(p,index){
  let x=Infinity,z=Infinity,l=-Infinity,r=-Infinity
  for(const [a,b] of p){x=Math.min(x,a);z=Math.min(z,b);l=Math.max(l,a);r=Math.max(r,b)}
  if(visit([x,z,l,r],k=>cells.has(k)))result.push(index)
 }
 core.forEach((b,i)=>include(b.p,i))
 regional.forEach((b,i)=>include(b.p??b[0],core.length+i))
 return result
}
const extra=part=>JSON.parse(zlib.gunzipSync(fs.readFileSync('regional/regional-'+part+'.bin')))
// Retail preparation adjusts road shapes. Bake from these final coordinates,
// exactly as the runtime will see them after decoding the core map.
const {roads,buildings,signals,bans}=data
data.corridorIndex={
 fronts:JSON.parse(execFileSync(process.execPath,['--max-old-space-size=2304','tools/index-fronts.mjs'],{
  input:JSON.stringify({roads,buildings,signals,bans}),maxBuffer:4000000,
 })),
 buildings:streetIndex(data.buildings,extra('buildings')),
}
const bytes=Buffer.from(JSON.stringify(data))
fs.copyFileSync('shop-records.js','dist/shop-records.js')
fs.writeFileSync('dist/kowloon.bin',zlib.gzipSync(bytes,{level:9}))
fs.cpSync('pilot-data','dist/pilot-data',{recursive:true})
fs.copyFileSync('traffic-paint.bin','dist/traffic-paint.bin')
packMap()
const versions=assetVersions()
const define={ASSET_VERSIONS:JSON.stringify(versions)}
await build({define,entryPoints:['main.js'],external:['./road-review.js'],bundle:true,minify:true,legalComments:'eof',target:'es2020',outfile:'dist/drive.js'})
import {createRequire} from 'node:module'
import path from 'node:path'
const req=createRequire(import.meta.url)
let notices='Map data © OpenStreetMap contributors via Geofabrik. Adapted data under ODbL 1.0.\nhttps://www.openstreetmap.org/copyright\nhttps://opendatacommons.org/licenses/odbl/1-0/\nThe adapted database is available in this directory as kowloon.bin (gzip compressed JSON).\n'
notices+='\nAdditional adapted OSM regional roads, buildings, land and surface tiles: regional-roads.bin, regional-buildings.bin, regional-land.bin, regional-paths.bin, regional-tiles.bin (gzip JSON) and surface-0.bin (concatenated gzip JSON). Regional DTM: regional-terrain.bin, resampled 20 m with core corrections. Bridge and tunnel profiles beyond the surveyed network are estimates.\n'
notices+='\nStorefront photography via Wikimedia Commons. Images converted to WebP and resized. Signs, shop windows and building finishes were cropped and perspective-corrected on 3D geometry. Adapted textures retain the source licenses below.\n'+photoCredits+'\n'
notices+='\nTerrain adapted from 5 m grid DTM © Lands Department, Government of the Hong Kong Special Administrative Region.\nhttps://www.landsd.gov.hk/en/spatial-data/open-data/kf_dtm.html\nThe smoothed game grid is available as terrain.bin, gzip-compressed under ODbL 1.0.\n'
notices+='\nSelected bridge heights adapted from the 3D Visualisation Map (Non-textured models) © Lands Department, Government of the Hong Kong Special Administrative Region, via CSDI Portal. The matched samples in landsd.csv are derived from model geometry. The game interpolates between samples and estimates other profiles.\nhttps://portal.csdi.gov.hk/geoportal/?datasetId=landsd_rcd_1742809441342_98380&lang=en\n'
notices+=`
The sky, reflection panorama and asphalt use original generated textures.
Generic shop interiors (windows.webp) are generated illustrations. Storefront lettering and trade dress are approximations.\nNamed shops and taxi stands © OpenStreetMap contributors via Geofabrik, ODbL 1.0. The shop extract is available as shop-records.js. Retail placement is approximate and unassigned units use fictional trade names.
Walking routes and places adapted from OpenStreetMap contributors. Destination points are nearby driveable approaches.
Traffic estimates use the Transport Department's Annual Traffic Census and journey time survey.
https://atc.td.gov.hk/pdf/2025/ATC2025-AppendixC.pdf
https://atc.td.gov.hk/2024/screenline/HongKongInternalCordon.pdf
https://www.td.gov.hk/mini_site/atd/2025/en/section5-17.html
Architectural and shopfront references
https://www.kpf.com/project/international-commerce-centre
https://farrells.com/project-details/peak-tower
https://www.mplus.org.hk/en/the-building/design/
https://www.ura.org.hk/en/project/heritage-preservation-and-revitalisation/western-market
https://pcparch.com/work/ifc-hong-kong
https://www.pcf-p.com/projects/bank-of-china-tower/
https://www.centralplaza.com.hk/wp-content/uploads/2022/12/Technical-Fitting-Out-Guides-MK-FRD010Rev.7.pdf
https://www.midlandici.com.hk/ics/property/article/detail/6160
https://oir.centanet.com/lease/retail/kowloon-mongkok-mongkok-argyle-street/detail/a53263c9-98e3-4717-8fe4-a7d52fa7ee79/

Tree records © Government of the Hong Kong Special Administrative Region and respective rights owners. Adapted for the game. The following source terms apply.
Highways Department, Tree (HyD) and Leisure and Cultural Services Department, Trees (Major Parks), via the Common Spatial Data Infrastructure (CSDI) Portal
https://data.gov.hk/en-data/dataset/hk-hyd-csdi-tree-hyd
https://data.gov.hk/en-data/dataset/hk-lcsd-csdi-tree-information-major-parks
https://portal.csdi.gov.hk/csdi-webpage/doc/TNC
Civil Engineering and Development Department, GEO Data Portal, basemap tree layer, underlying Lands Department mapping
https://ginfo.cedd.gov.hk/server/rest/services/BasemapBlack/MapServer/420
https://ginfo.cedd.gov.hk/GEOOpenData/eng/TnC.aspx
Additional tree points, planted rows and woodland boundaries © OpenStreetMap contributors. Tree shapes, missing sizes, stems in rows and wooded areas, and photo-based placements are estimates.
Nathan Road at Kowloon Park
https://commons.wikimedia.org/wiki/File:HK_TST_Nathan_Road_green_Sidewalk_Chinese_Banyan_trees_Aug-2015_DSC_(18).JPG
`
notices+='\nPhoto references for '+profiles.length+' mapped viewpoints\n'
for(const p of profiles){
 notices+='\n'+p.road+' · '+p.spot+(p.photo?' · photo '+p.photo:'')+'\n'+p.url+(p.latitude?' · Camera '+p.latitude+', '+p.longitude:'')+'\n'
}
for(let name of ['three','three-mesh-bvh','fflate','earcut']){
 let p=path.dirname(req.resolve(name))
 while(!fs.existsSync(path.join(p,'LICENSE'))&&p!==path.dirname(p))p=path.dirname(p)
 notices+='\n'+name+'\n'+fs.readFileSync(path.join(p,'LICENSE'),'utf8')+'\n'
}
notices+='\nRegional road survey photographs via Wikimedia Commons, resized to WebP. Original credits and licences apply to the adapted previews.\n'
for(const p of regionalPhotos)notices+=p.road+' · '+p.creator+' · '+p.license+' '+p.licenseUrl+'\n'+p.sourceUrl+'\n'
notices+='\nSurface Light Rail alignments © OpenStreetMap contributors, ODbL 1.0 · light-rail-lines.js\n'
fs.copyFileSync('light-rail-lines.js','dist/light-rail-lines.js')
fs.writeFileSync('dist/credits.txt',notices)

// Validate the models that the streaming index promises to load.
const readPilot=file=>JSON.parse(fs.readFileSync(file,'utf8'))
for(const [key,row] of Object.entries(readPilot('pilot-data/selection.json'))){
 const bytes=fs.readFileSync('pilot-data/'+key+'.bin')
 const raw=zlib.gunzipSync(bytes)
 const parts=JSON.parse(raw.subarray(4,4+raw.readUInt32LE()))
 for(const id of row.models)if(!parts.some(p=>p.model===id))throw Error('Missing model '+id)
}
const workerVersions=Object.fromEntries(Object.entries(versions).filter(([path])=>path.startsWith('pilot-data/local/')||path.startsWith('pilot-data/nathan/')||path==='pilot-data/index.bin'))
await build({define:{ASSET_VERSIONS:JSON.stringify(workerVersions)},entryPoints:['survey-worker.js'],bundle:true,minify:true,legalComments:'eof',target:'es2020',outfile:'dist/survey-worker.js'})
fs.appendFileSync('dist/credits.txt',`
Hong Kong streets (textured buildings and traffic markings, adapted for simulation)
3D Visualisation Map (Individualised Models) © Lands Department, Government of the Hong Kong Special Administrative Region, via CSDI Portal. Selected geometry transformed to local coordinates and textures resized.
https://data.gov.hk/en-data/dataset/hk-landsd-openmap-3d-visualisation-map-individualised-models
https://portal.csdi.gov.hk/csdi-webpage/doc/TNC
Traffic Aids Drawings © Transport Department, Government of the Hong Kong Special Administrative Region. Selected road markings adapted and clipped to game surfaces.
https://data.gov.hk/en-data/dataset/hk-td-tis_16-traffic-aids-drawings-v2
`)

fs.appendFileSync('dist/credits.txt','\n'+fs.readFileSync('pilot-data/facade-credits.txt','utf8'))
fs.appendFileSync('dist/credits.txt','\n'+fs.readFileSync('pilot-data/shopfront-credits.txt','utf8'))

fs.appendFileSync('dist/credits.txt','\n'+fs.readFileSync('pilot-data/nathan-credits.txt','utf8'))
