import {createCanvas,loadImage} from '@napi-rs/canvas'
import {readFileSync,writeFileSync} from 'node:fs'
import {namedItinerary} from '../regional-journeys.js'

// Review flagged clusters first, then cover the largest uninspected gaps.
// Keep a fixed image budget per route regardless of the journey length.
export function routeFrames(net,input,limit,baseline){
 if(baseline){
  // Replay even cleared locations. Never substitute the old results for
  // the new measurements or pair images from different itineraries.
  if(baseline.report.length!==input.report.length)throw Error('Different route counts')
  for(const [i,row] of input.report.entries()){
   const prior=baseline.report[i]
   if(['number','from','to','metres'].some(k=>prior[k]!==row[k]))throw Error('Route changed at '+i)
  }
 }
 const reference=baseline??input
 if(!Number.isInteger(limit)||limit<1)throw Error('Set FRAMES to a positive integer')
 const frames=[]
 for(const row of input.report){
  const trip=namedItinerary(net,row.from,row.to)
  if(!trip||Math.abs(trip.distance-row.metres)>1)throw Error('Re-run the route trace for '+row.from)
  const candidates=[],selected=[]
  for(const issue of reference.observations.filter(o=>o.number===row.number)){
   const last=candidates.at(-1)
   if(last&&issue.d-last.d<40){
    last.reasons.add(issue.why)
    last.weight+=issue.samples
   }else candidates.push({d:issue.d,reasons:new Set([issue.why]),weight:100+issue.samples})
  }
  const add=(d,reason,weight)=>candidates.push({d,reasons:new Set([reason]),weight})
  for(let i=1;i<trip.spans.length;i++){
   const {e,d}=trip.spans[i],prev=trip.spans[i-1].e
   if(!!e.r.tunnel!==!!prev.r.tunnel)add(d,e.r.tunnel?'Tunnel entrance':'Tunnel exit',3)
   else if(!!e.r.deck!==!!prev.r.deck)add(d,'Flyover join',2)
  }
  for(let i=0;i<limit;i++)add((i+.5)*trip.distance/limit,'Route sample',1)
  while(selected.length<limit&&candidates.length){
   const gap=c=>Math.min(trip.distance,...selected.map(s=>Math.abs(s.d-c.d)))
   const score=c=>c.weight*(c.weight>=100?1:gap(c)/trip.distance)
   candidates.sort((a,b)=>score(b)-score(a))
   const c=candidates.shift()
   if(gap(c)>=40)selected.push(c)
  }
  for(const c of selected.sort((a,b)=>a.d-b.d)){
   const pose=trip.sample(c.d-14),focus=trip.sample(c.d)
   const id=row.number+'-'+Math.round(c.d)
   const link='?underpass='+[focus.e.r.id,focus.x.toFixed(2),focus.z.toFixed(2)].join(',')
   frames.push({id,pose,link,reason:[...c.reasons].join(', '),road:focus.e.r.en||'Connecting road',metres:Math.round(c.d),route:row.number})
  }
 }
 return frames
}

const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;')
export async function writeReport(input,frames,folder,baseline){
 const {settings,totals}=input
 let html='<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>HK Drive · Route audit</title><style>body{background:#111923;color:#edf2f7;font:16px/1.45 system-ui;max-width:1220px;margin:auto;padding:2vw}section{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(350px,100%),1fr))}img{width:100%;display:block;margin-bottom:6px;border-radius:7px}a{color:#fff;text-decoration:none}a:hover{color:#ffcd38}small,p{color:#b4c7dd}b{color:#ffcd38}h2{margin:1.8em 0 .2em}article{margin:1.5em 0}article section{gap:10px}article small{display:block;padding:.4em 0}article a{min-width:0}article img{aspect-ratio:16/9}h3{margin-bottom:0}</style>'
 html+='<h1>HK Drive · Route audit</h1><p>Seed '+settings.seed+' · '+settings.minKm+' km minimum separation · '+(totals.metres/1000).toFixed(1)+' km · '+totals.poses.toLocaleString('en')+' road samples · '+frames.length+' chase views</p>'
 html+='<p>GPS lane samples are at most a metre apart. Contact flags show possible conflicts along that lane. Each screenshot shows an independent chase-camera view near a selected point. Select a frame to drive the approach.</p>'
 if(baseline)html+='<p><b>'+baseline.totals.failures+' → '+totals.failures+' flagged checks</b> · Camera stations held fixed. Each pair shows the original and current geometry. The captions identify the original warnings.</p>'
 for(const row of input.report){
  html+='<h2>'+row.number+' · '+escape(row.from)+' → '+escape(row.to)+'</h2><p>'+(row.metres/1000).toFixed(1)+' km · '+row.failures+' flagged checks</p>'
  if(row.review)html+='<p><b>Visual review</b> · '+escape(row.review)+'</p>'
  if(!baseline)html+='<section>'
  for(const f of frames.filter(f=>f.route===row.number)){
   const src=readFileSync(folder+'/'+f.id+'.webp').toString('base64')
   if(baseline){
    const original=readFileSync(baseline.dir+'/'+f.id+'.webp').toString('base64')
    const photo=(label,bytes)=>'<a href="https://hkdrive.arthurlee.me/'+f.link+'"><small>'+label+'</small><img loading="lazy" alt="'+label+' · '+escape(f.road)+'" src="data:image/webp;base64,'+bytes+'"></a>'
    html+='<article><h3><b>'+(f.metres/1000).toFixed(2)+' km</b> · '+escape(f.road)+'</h3><small>'+escape(f.reason)+'</small><section>'+photo('Before',original)+photo('After',src)+'</section></article>'
    continue
   }
   html+='<a href="https://hkdrive.arthurlee.me/'+f.link+'"><img loading="lazy" alt="'+escape(f.road)+'" src="data:image/webp;base64,'+src+'"><b>'+(f.metres/1000).toFixed(2)+' km</b> · '+escape(f.road)+'<br><small>'+escape(f.reason)+'</small></a>'
  }
  if(!baseline)html+='</section>'
 }
 writeFileSync(folder+'/route-audit.html',html)
 // Each page fits 25 frames and is only for triage. Full resolution frames
 // with stable route/station IDs stay beside it for selective inspection.
 for(let start=0;start<frames.length;start+=25){
  const rows=frames.slice(start,start+25)
  const sheet=createCanvas(5*256,Math.ceil(rows.length/5)*165),ctx=sheet.getContext('2d')
  ctx.fillStyle='#101923';ctx.fillRect(0,0,sheet.width,sheet.height)
  ctx.fillStyle='#ffcd38';ctx.font='13px sans-serif'
  for(const [i,row] of rows.entries()){
   const x=i%5*256,y=Math.floor(i/5)*165
   ctx.drawImage(await loadImage(readFileSync(folder+'/'+row.id+'.webp')),x,y,255,144)
   ctx.fillText(row.id+'   '+row.reason,x+3,y+159,248)
  }
  writeFileSync(folder+'/overview-'+(1+start/25)+'.jpg',sheet.toBuffer('image/jpeg',84))
 }
}
