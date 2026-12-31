import {tripod} from './road-cameras.js'
// Build a portable report from the exact frames shown on the review page.
// No WebGL, site cookies, remote scripts or image requests are needed to read it.
function dataURL(blob){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader()
  reader.onload=()=>resolve(reader.result)
  reader.onerror=()=>reject(reader.error)
  reader.readAsDataURL(blob)
 })
}
const html=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export async function report(cards,progress,signal){
 const stamp=new Date().toISOString()
 const content=[`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Hong Kong Drive · Road comparisons</title><style>
 :root{color-scheme:dark}body{margin:auto;padding:0 3vw 5vh;max-width:1600px;background:#0e1319;color:#f5f6f8;font:15px/1.5 system-ui,sans-serif}
 a,b{color:#ffcd38;text-decoration:none}a:hover{text-decoration:underline}
 header{padding:1rem 0}h1,h2,p{margin:0 0 6px}p,small{color:#bdc9d5}
 nav{columns:3;column-width:250px;padding:1em 0}nav a{display:block;break-inside:avoid;padding:3px}
 article{break-inside:avoid;border-top:1px solid #36414b;margin-top:1.6em;padding-top:1.5em}
 section{display:grid;grid-template-columns:1fr 1fr;gap:1vw;margin:1em auto;max-width:calc(145vh * var(--ratio))}
 img{display:block;width:100%;height:auto;margin-top:6px}figure{margin:0;min-width:0}
 summary{cursor:pointer}footer{margin-top:1em;display:flex;justify-content:space-between}
 @media(max-width:560px){body{font-size:13px}section{grid-template-columns:1fr}}
 @media print{body,p,small,a,b{background:white;color:black}header,footer{display:none}article{break-before:page;border:none;margin:0;padding:0}section{grid-template-columns:1fr 1fr;max-width:calc(122vh * var(--ratio))}}
 </style><header id="top"><h1>Hong Kong Drive · ${cards.length} roads</h1><p>Captured ${stamp.slice(0,16).replace('T',' ')} UTC · In-game views from dedicated cameras and nearby driving lanes. Framing and lighting are approximate.</p>
 <details open><summary>Road index</summary><nav>${cards.map(({row:r})=>'<a href="#road-'+r.id+'">'+r.id+' · '+html(r.road)+'</a>').join('')}</nav></details></header>`]
 for(const [i,{row:r,result}] of cards.entries()){
  signal.throwIfAborted()
  const [photo,frame]=await Promise.all([r.hasPhoto===false?null:r.image??('road-photos/'+r.id+'.webp'),result.src].map(async url=>{
   if(!url)return null
   const res=await fetch(url,{signal})
   if(!res.ok)throw Error('Photo unavailable for '+r.road)
   const blob=await res.blob()
   if(!blob.type.startsWith('image/'))throw Error('Missing image for '+r.road)
   return dataURL(blob)
  }))
  content.push(`<article id="road-${r.id}"><h2><b>${r.id}</b> · ${html(r.road)}</h2><p>${html(r.spot)}</p>
   <section style="--ratio:${r.width/r.height}"><figure>${photo?`Reference photo<img loading="lazy" width="${r.width}" height="${r.height}" src="${photo}" alt="Reference photo">`:`Reference image not hosted. <a href="${html(r.source)}">Open source</a>.`}</figure>
   <figure>In game<img loading="lazy" width="${r.width}" height="${r.height}" src="${frame}" alt="In-game rendering"></figure></section>
   <p>${html(r.note)}</p>${tripod(r.id)?'<p><b>Reframed</b> · '+html(tripod(r.id).framing)+'</p>':''}<small>Photo · <a href="${html(r.source)}">${html(r.credit)}</a>${r.licenses.map(l=>' · <a href="'+html(l.url)+'">'+html(l.name)+'</a>').join('')} · Resized for comparison</small>
   <footer><a href="#top">Road index ↑</a>${i+1<cards.length?'<a href="#road-'+cards[i+1].row.id+'">Next road →</a>':''}</footer></article>`)
  progress(i+1)
 }
 content.push('<p>© OpenStreetMap contributors · Map data under ODbL. Terrain adapted from Hong Kong Lands Department data. For private visual review.</p></html>')
 return new Blob(content,{type:'text/html;charset=utf-8'})
}
