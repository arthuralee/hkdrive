import {packMap,assetVersions} from './stream-pack.mjs'
import {regionalPhotos} from './regional-photos.js'
import {photoCredits} from './street-photos.js'
import {setTerrain} from './elevation.js'
import {planRetail,packRetail} from './retail-data.mjs'
import {profiles} from './photo-roads.js'
import fs from 'node:fs'
import {publishable} from './references/roads/public-policy.mjs'
import {build} from 'esbuild'
import zlib from 'node:zlib'
fs.mkdirSync('dist',{recursive:true})
if(fs.existsSync('lane-results.json')){
 const laneReport=JSON.parse(fs.readFileSync('lane-results.json'))
 laneReport.routes=JSON.parse(fs.readFileSync('lane-routes.json'))
 laneReport.views=fs.readdirSync('lane-views').filter(name=>name.endsWith('.webp')).map(name=>Number(name.split('.')[0]))
 fs.cpSync('lane-views','dist/lane-views',{recursive:true})
 fs.copyFileSync('lane-audit.html','dist/lane-audit.html')
 fs.writeFileSync('dist/lane-results.json',JSON.stringify(laneReport))
}
fs.cpSync('references/regional/renders','dist/region-renders',{recursive:true})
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
fs.rmSync('dist/road-photos',{recursive:true,force:true})
fs.mkdirSync('dist/road-photos')
for(const row of roadManifest.filter(publishable))fs.copyFileSync('references/roads/previews/'+row.id+'.webp','dist/road-photos/'+row.id+'.webp')
fs.writeFileSync('dist/road-photos/index.json',JSON.stringify(roadIndex))
fs.copyFileSync('road-review.css','dist/road-review.css')
await build({entryPoints:['road-review.js'],bundle:true,minify:true,legalComments:'eof',target:'es2020',format:'esm',outfile:'dist/road-review.js'})
fs.cpSync('sfx','dist/sfx',{recursive:true})
fs.cpSync('shop-eco','dist/shop-eco',{recursive:true})
fs.cpSync('shop-photos','dist/shop-photos',{recursive:true})
fs.cpSync('climb','dist/climb',{recursive:true})
fs.copyFileSync('tools/landsd.csv','dist/landsd.csv')
fs.cpSync('regional','dist',{recursive:true})
fs.copyFileSync('terrain.bin','dist/terrain.bin')
fs.copyFileSync('template.html','dist/index.html')
for(const file of ["regional-audit.html","regional-results.json","regional-overlaps.json","regional-recheck.json","flyovers.html","bridge-report.json","structure-audit.html","structure-results.json"])fs.copyFileSync(file,"dist/"+file)
const data=JSON.parse(fs.readFileSync('data.json'))
data.chunks=JSON.parse(zlib.gunzipSync(fs.readFileSync('lane-paving/chunks.bin')))
for(const file of fs.readdirSync('lane-paving'))if(file!=='chunks.bin')fs.copyFileSync('lane-paving/'+file,'dist/'+file)
const samples=zlib.gunzipSync(fs.readFileSync('terrain.bin'))
setTerrain(new Int16Array(samples.buffer,samples.byteOffset,samples.length/2))
data.retail=packRetail(data,planRetail(data))
data.retail.strips=packRetail(data,planRetail(data,true)).fronts
data.walkPaths=JSON.parse(fs.readFileSync('walk-paths.json'))
const bytes=Buffer.from(JSON.stringify(data))
fs.copyFileSync('shop-records.js','dist/shop-records.js')
fs.writeFileSync('dist/kowloon.bin',zlib.gzipSync(bytes,{level:9}))
fs.cpSync('pilot-data','dist/pilot-data',{recursive:true})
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

// Reference captures are tracked in cotton-views. Keep the comparison
// stations in sync with the camera script and reject incomplete pairs.
const {cottonViews}=await import('./cotton-route.mjs')
for(const id of cottonViews)for(const version of ['before','after'])
 fs.accessSync('cotton-views/'+version+'/'+id+'.webp')
fs.cpSync('cotton-views','dist/cotton',{recursive:true})
fs.writeFileSync('dist/cotton-audit.html',fs.readFileSync('cotton-audit.html','utf8').replace('/*STATIONS*/[]',JSON.stringify(cottonViews)))

const readAudit=name=>JSON.parse(fs.readFileSync('flyover-'+name+'.json','utf8'))
const summary=scan=>({...scan.counts,samples:scan.hits.reduce((n,h)=>n+h.n,0)})
const oldScan=readAudit('cases'),scan=readAudit('baseline'),views=readAudit('views')
const {rows,ways,poses,unsupported}=readAudit('contacts')
for(const q of views)for(const version of ['before','after'])
 fs.accessSync('flyover-views/'+version+'/'+q.way+'.webp')
fs.cpSync('flyover-views','dist/flyover-views',{recursive:true})
const sites=new Map()
for(const h of scan.hits){
 if(!sites.has(h.way))sites.set(h.way,{way:h.way,name:h.name,n:0,at:h.at,vehicles:new Set()})
 const site=sites.get(h.way)
 site.n+=h.n
 for(const row of rows){
  if(row.way!==h.way||row.other!==h.rail||row.kind!=='rail'||row.lane!==h.lane)continue
  if(Math.hypot(row.at[0]-h.at[0],row.at[1]-h.at[1])>16)continue
  if(!site.vehicles.size)site.at=h.at
  site.vehicles.add(row.vehicle)
 }
}
const rail=[...sites.values()].map(({vehicles,...q})=>({...q,contact:[...vehicles].sort().join(' + ')})).sort((a,b)=>b.n-a.n)
const grade=scan.spikes.map(({ids,name,at,jump})=>({way:ids[0],name,at,jump}))
const contacts=rows.map(({way,name,vehicle,kind,lane,n,at,other})=>({way,name,vehicle,kind,lane,n,at,other}))
const report={contacts,clearance:readAudit('clearance').rows,before:summary(oldScan),after:summary(scan),rail,grade,views,probe:{ways,poses,unsupported}}
fs.writeFileSync('dist/flyover-audit.html',fs.readFileSync('flyover-audit.html','utf8')
 .replace('/*DATA*/{}',()=>JSON.stringify(report).replaceAll('<','\\u003c')))

// Render comparisons are captured separately with capture/pilot.mjs.
const readPilot=file=>JSON.parse(fs.readFileSync(file,'utf8'))
const pilotViews=readPilot('pilot-views.json')
const pilot={views:pilotViews,count:0,size:0,photos:readPilot('dist/road-photos/index.json').filter(p=>pilotViews.some(v=>v.id===p.id))}
for(const stage of ['before','previous','survey','after']){
 const stats=pilot[stage]=readPilot('pilot-views/'+stage+'/stats.json')
 for(const [i,view] of pilotViews.entries()){
  const current=stats[i],base=pilot.before[i]
  if(current?.id!==view.id||current.x!==base.x||current.z!==base.z||current.way!==base.way)
   throw Error('Pilot camera mismatch '+stage+' '+view.id)
  fs.accessSync('pilot-views/'+stage+'/'+view.id+'.webp')
 }
}
for(const [key,row] of Object.entries(readPilot('pilot-data/selection.json'))){
 const bytes=fs.readFileSync('pilot-data/'+key+'.bin')
 const raw=zlib.gunzipSync(bytes)
 const parts=JSON.parse(raw.subarray(4,4+raw.readUInt32LE()))
 for(const id of row.models)if(!parts.some(p=>p.model===id))throw Error('Missing model '+id)
 if(row.optional)continue
 pilot.size+=bytes.length
 pilot.count+=row.models.length
}
pilot.size=(pilot.size/1e6).toFixed(2)
fs.copyFileSync('traffic-paint.bin','dist/traffic-paint.bin')
const workerVersions=Object.fromEntries(Object.entries(versions).filter(([path])=>path.startsWith('pilot-data/local/')||path==='pilot-data/index.bin'))
await build({define:{ASSET_VERSIONS:JSON.stringify(workerVersions)},entryPoints:['survey-worker.js'],bundle:true,minify:true,legalComments:'eof',target:'es2020',outfile:'dist/survey-worker.js'})
fs.cpSync('pilot-views','dist/pilot-views',{recursive:true})
fs.writeFileSync('dist/pilot.html',fs.readFileSync('pilot.html','utf8')
 .replace('/*DATA*/{}',()=>JSON.stringify(pilot).replaceAll('<','\\u003c')))
fs.appendFileSync('dist/credits.txt',`
Hong Kong streets (textured buildings and traffic markings, adapted for simulation)
3D Visualisation Map (Individualised Models) © Lands Department, Government of the Hong Kong Special Administrative Region, via CSDI Portal. Selected geometry transformed to local coordinates and textures resized.
https://data.gov.hk/en-data/dataset/hk-landsd-openmap-3d-visualisation-map-individualised-models
https://portal.csdi.gov.hk/csdi-webpage/doc/TNC
Traffic Aids Drawings © Transport Department, Government of the Hong Kong Special Administrative Region. Selected road markings adapted and clipped to game surfaces.
https://data.gov.hk/en-data/dataset/hk-td-tis_16-traffic-aids-drawings-v2
`)

fs.appendFileSync('dist/credits.txt','\n'+fs.readFileSync('pilot-data/facade-credits.txt','utf8'))

const baseViews=readPilot('city-views/before/stats.json')
const currentViews=readPilot('city-views/after/stats.json')
const legacyPhotos=readPilot('dist/road-photos/index.json')
const comparisons=readPilot('city-views.json').map(({id,district},i)=>{
 const a=baseViews[i],b=currentViews[i]
 if(a.id!==id||b.id!==id||a.x!==b.x||a.z!==b.z||a.way!==b.way)throw Error('City camera mismatch '+id)
 for(const stage of ['before','after'])fs.accessSync('city-views/'+stage+'/'+id+'.webp')
 const p=id<=83?legacyPhotos[id-1]:regionalPhotos[id-84]
 const image=id<=83?(p.hasPhoto?'road-photos/'+id+'.webp':null):p.image
 if(image)fs.accessSync('dist/'+image)
 return {id,district,image,road:b.road,start:[b.way,b.x,b.z].join(','),credit:p.credit||p.creator,source:p.source||p.sourceUrl,licenses:p.licenses||[{name:p.license,url:p.licenseUrl}]}
})
fs.cpSync('city-views','dist/city-views',{recursive:true})
fs.writeFileSync('dist/city.html',fs.readFileSync('city.html','utf8').replace('/*ROWS*/[]',()=>JSON.stringify(comparisons).replaceAll('<','\\u003c')))

const shopComparisons=readPilot('shop-views.json').map(({id,ref},i)=>{
 const {road,source,credit,spot,hasPhoto}=legacyPhotos[ref-1]
 const stats=['','mobile-'].map(prefix=>['before','after'].map(stage=>{
  const dir='shop-views/'+prefix+stage
  fs.accessSync(dir+'/'+id+'.webp')
  return readPilot(dir+'/stats.json')[i]
 }))
 const {way,x,z}=stats[0][0]
 if(!stats.flat().every(s=>s.id===id&&s.x===x&&s.z===z&&s.way===way&&s.road===road))throw Error('Shop camera mismatch '+id)
 return {id,ref,road,way,x,z,source,credit,spot,hasPhoto,stats}
})
fs.cpSync('shop-views','dist/shop-views',{recursive:true})
fs.appendFileSync('dist/credits.txt','\n'+fs.readFileSync('pilot-data/shopfront-credits.txt','utf8'))
fs.writeFileSync('dist/shops.html',fs.readFileSync('shops.html','utf8').replace('/*SHOPS*/[]',()=>JSON.stringify(shopComparisons).replaceAll('<','\\u003c')))

function compareScenes(name,folder,title,update){
 const views=readPilot(folder+'.json')
 const rows=['','mobile-'].map(prefix=>{
  const [before,after]=['before','after'].map(stage=>readPilot(folder+'/'+prefix+stage+'/stats.json'))
  if(before.length!==after.length||(!prefix&&before.length!==views.length))throw Error('Incomplete comparison '+name)
  return before.map((a,i)=>{
   const b=after[i],view=views.find(v=>v.id===a.id)
   if(!view||!['id','x','z','way','road'].every(k=>a[k]===b[k]))throw Error('Camera mismatch '+a.id)
   for(const stage of ['before','after'])fs.accessSync(folder+'/'+prefix+stage+'/'+a.id+'.webp')
   const ref=view.ref
   let photo
   if(ref&&folder==='street-views'){
    const p=ref<=83?legacyPhotos[ref-1]:regionalPhotos[ref-84]
    const image=ref<=83?(p.hasPhoto?'road-photos/'+ref+'.webp':null):p.image
    if(image)fs.accessSync('dist/'+image)
    photo={image,source:p.source||p.sourceUrl,credit:p.credit||p.creator,licenses:p.licenses||[{name:p.license,url:p.licenseUrl}]}
   }
   return {view,stats:[a,b],photo}
  })
 })
 fs.cpSync(folder,'dist/'+folder,{recursive:true})
 const page=fs.readFileSync('lighting.html','utf8').replaceAll('Light across Hong Kong',title)
   .replaceAll('lighting update',update).replace('light-views/',folder+'/')
   .replace('/*LIGHT*/[]',()=>JSON.stringify(rows).replaceAll('<','\\u003c'))
 fs.writeFileSync('dist/'+name+'.html',page)
}
compareScenes('lighting','light-views','Light across Hong Kong','lighting update')
compareScenes('streets','street-views','Hong Kong at street level','streetscape update')
