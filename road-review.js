import {photoSheet} from './photo-sheet.js'
import {regionalPhotos} from './regional-photos.js'
import {tripod} from './road-cameras.js'
import {report} from './road-report.js'
// A photographic field of view depends on the image diagonal, including
// portrait orientation. Extremely long lenses need a wider view to see a
// useful portion of the road from a playable lane.
export function cameraFor(row,profile){
 if(profile.regional)return {east:profile.east,south:profile.south,heading:profile.heading,elevation:profile.elevation,pitch:profile.pitch,fov:profile.fov,time:'day',rain:false}
 const ratio=row.width/row.height
 const focal=row.lens||25
 const vertical=360/Math.PI*Math.atan(43.27/(2*focal*Math.hypot(1,ratio)))
 const elevated={15:6,16:7,18:6,19:6,23:7,25:6,26:7,29:6,31:6,39:6,43:8,47:6,77:7}
 const pitch={2:10,3:6,4:24,5:11,6:12,7:14,8:7,9:18,10:9,11:10,12:9,13:17,14:9,21:13,28:7,38:-11,49:10,50:6,51:13,52:11,53:12,54:9,57:7,60:24,61:10,63:9,64:10,66:14,67:8,74:16,75:16,80:12,82:10}
 return {heading:profile.viewHeading??profile.heading,
  pitch:profile.pitch??pitch[row.id]??(elevated[row.id]?-9:2),
  elevation:elevated[row.id]||1.85,
  fov:Math.max(31,Math.min(88,vertical)),
  time:[17,23,26,68].includes(row.id)?'night':'day',rain:[17,18].includes(row.id),...tripod(row.id)}
}

const number=i=>String(i).padStart(2,'0')
const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>'
const left=icon('<path d="m15 5-7 7 7 7"/>')
const right=icon('<path d="m9 5 7 7-7 7"/>')
const car=icon('<path d="M3 17v3m18-3v3M3 10l2-5h14l2 5m-18 0h18l1 2v5H2v-5zM5 13h3m8 0h3"/>')
const search=icon('<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>')
const wipe=icon('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M12 2v20m-6-10h2m8 0h2"/>')
const side=icon('<rect x="2" y="5" width="8" height="14" rx="1"/><rect x="14" y="5" width="8" height="14" rx="1"/>')
const arrow=icon('<path d="M6 18 18 6M6 6h12v12"/>')
function anchor(parent,url,text){
 const el=document.createElement('a')
 el.href=url;el.target='_blank';el.rel='noopener noreferrer';el.textContent=text
 parent.append(el)
 return el
}
export async function startReview(){
 const css=document.createElement('link')
 css.rel='stylesheet';css.href='road-review.css'
 const styles=new Promise((resolve,reject)=>{css.onload=resolve;css.onerror=reject})
 document.head.append(css)
 const [legacy]=await Promise.all([fetch('road-photos/index.json').then(r=>r.json()),styles])
 // Smaller export batches keep peak WebGL and decoded-image memory down.
 const params=new URLSearchParams(location.search)
 const regional=params.get('review')==='regional'
 const catalog=regional?regionalPhotos.map((p,i)=>({
  ...p,id:i+84,spot:p.district+' · '+p.date,source:p.sourceUrl,credit:p.creator,
  drive:'?region-road='+encodeURIComponent(p.id),licenses:[{name:p.license,url:p.licenseUrl}]
 })):legacy
 const part=Number(params.get('part')),ids=new Set((params.get('ids')||'').split(',').map(Number))
 const selection=catalog.filter(r=>ids.has(r.id))
 const rows=selection.length?selection:Number.isInteger(part)&&part>=1&&part<=Math.ceil(catalog.length/21)?catalog.slice((part-1)*21,part*21):catalog
 document.title='Road comparisons · Hong Kong Drive'
 document.querySelector('meta[name=viewport]').content='width=device-width,initial-scale=1,viewport-fit=cover'
 document.body.style.touchAction='auto'
 for(const child of document.body.children)child.inert=true
 if(regional&&params.has("sheet"))return photoSheet(rows,cameraFor)
 const root=document.createElement('main')
 root.id='road-review'
 root.innerHTML=`
 <header><div class="bar">
 <a class="logo" href="./" aria-label="Back to Hong Kong Drive"><i></i>Hong Kong Drive</a>
 <h1>${regional?"Regional roads":"Road comparisons"}</h1>
 <button class="find" aria-haspopup="dialog">${search}Find a road</button>
 <div class="layouts" role="group" aria-label="Comparison layout">
 <button data-layout="pair" aria-pressed="true" aria-label="Side by side">${side}<span>Side by side</span></button>
 <button data-layout="swipe" aria-pressed="false" aria-label="Slider">${wipe}<span>Slider</span></button>
 <button data-layout="stack" aria-pressed="false" aria-label="Stack views">${side}<span>Stack</span></button>
 </div>
 <button class="export" title="Prepare offline HTML report for ${rows.length} roads" aria-label="Prepare offline HTML report">${icon('<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>')}<span>Report</span></button>
 <nav aria-label="Browse roads"><button class="back" aria-label="Previous road">${left}</button><output></output><button class="next" aria-label="Next road">${right}</button></nav>
 </div><div class="progress"></div></header>
 <div class="job" hidden><span aria-live="polite"></span><a hidden download="Hong-Kong-Drive-${rows[0].id}-${rows.at(-1).id}-roads.html">Save HTML</a><button>Cancel</button></div>
 <section></section>
 <footer><a href="regional-audit.html">Regional audit ↗</a> · <a href="?review=${regional?'roads':'regional'}">${regional?'Original road survey':'Kowloon and New Territories survey'} ↗</a> · Views use either a dedicated camera or a nearby driving lane. Camera position, lighting and framing are approximate. Photos are resized for comparison. © OpenStreetMap contributors · <a href="credits.txt">Credits</a></footer>
 <dialog aria-label="Find a road"><form method="dialog">${search}<input type="search" placeholder="Search by road, place or number" aria-label="Search by road, place or number" autocomplete="off"><button aria-label="Close search" value="">×</button></form><div class="matches"></div></dialog>`
 const find=s=>root.querySelector(s)
 const list=find('section'),head=find('header'),dialog=find('dialog'),input=find('input'),matches=find('.matches')
 const initial=()=>Math.max(0,rows.findIndex(r=>r.id===Number(location.hash.slice(1))))
 const job=find('.job'),message=find('.job span'),save=find('.job a'),cancel=find('.job button')
 let batch=null
 function closeReport(){
  batch?.abort();batch=null
  if(save.href)URL.revokeObjectURL(save.href)
  save.removeAttribute('href');save.hidden=true;job.hidden=true
  find('.export').disabled=false
 }
 cancel.onclick=closeReport
 find('.export').onclick=()=>{
  batch=new AbortController()
  job.hidden=false;cancel.textContent='Cancel';find('.export').disabled=true
  message.textContent='Preparing '+rows.length+' comparisons…';schedule()
 }
 async function finishReport(){
  const session=batch
  try{
   const file=await report(cards,n=>message.textContent='Packing HTML · '+n+' / '+rows.length,session.signal)
   if(session!==batch)return
   save.href=URL.createObjectURL(file)
   save.hidden=false
   message.textContent=rows.length+' views · '+Math.ceil(file.size/1048576)+' MB'
  }catch(err){
   if(session!==batch)return
   message.textContent='Export failed. Retry or reload the page.'
   console.error(err)
  }
  cancel.textContent='Close'
 }
 let current=initial(),stops,render,scheduled=false,busy=false,unavailable=false
 const cards=rows.map((row,index)=>{
  const article=document.createElement('article')
  article.style.setProperty('--ratio',String(row.width/row.height))
  article.dataset.n=index
  article.innerHTML=`
   <div class="heading"><div><h2><b>${number(row.id)}</b> <span></span><small lang="zh-HK"></small></h2><p></p></div>
   <a class="drive" href="${row.drive??('?road='+encodeURIComponent(row.road))}">${car} Drive here ${arrow}</a></div>
   <div class="images">
    <figure class="real">${row.hasPhoto===false?'<div class="source-only">Reference image not hosted.<br>See the credited source below.</div>':`<img loading="lazy" decoding="async" width="${row.width}" height="${row.height}" src="${row.image??('road-photos/'+row.id+'.webp')}">`}<figcaption>${row.hasPhoto===false?'Source link only':'Reference photo'}</figcaption></figure>
    <figure class="sim"><div class="status">Loading game…</div><img hidden><figcaption>In game</figcaption></figure>
    <input type="range" min="0" max="100" value="50" aria-label="Reveal reference photo">
    <div class="divider">‹ ›</div>
   </div>
   <div class="details"><span class="credit"></span><details><summary>Photo notes</summary><p></p></details></div>`
  const get=q=>article.querySelector(q)
  get('h2 span').textContent=row.road
  get('.heading p').textContent=row.spot
  get('details p').textContent=row.note
  const framing=tripod(row.id)?.framing
  if(framing){
   const note=document.createElement('p');note.textContent=framing
   get('details').append(note)
   get('.sim figcaption').textContent='In game · Reframed'
  }
  if(get('.real img'))get('.real img').alt='Reference photo of '+row.road
  get('.sim img').alt='Hong Kong Drive rendering of '+row.road
  if(get('.real img'))get('.real img').onerror=()=>{get('.real img').alt='Photo unavailable. Open the source below.'}
  const credit=get('.credit')
  anchor(credit,row.source,row.credit+' ↗')
  for(const l of row.licenses){credit.append(' · ');anchor(credit,l.url,l.name)}
  const slider=get('input')
  slider.oninput=()=>get('.images').style.setProperty('--split',slider.value+'%')
  list.append(article)
  return {article,row,status:get('.status'),photo:get('.real img'),result:get('.sim img'),zh:get('small')}
 })
 document.body.append(root)
 function indicate(i){
  current=i
  find('output').textContent=number(i+1)+' / '+rows.length
  find('.progress').style.width=(i+1)/rows.length*100+'%'
  find('.back').disabled=i===0;find('.next').disabled=i===rows.length-1
  if(location.hash!=='#'+rows[i].id)history.replaceState(null,'','#'+rows[i].id)
 }
 function go(i){
  if(!cards[i])return
  indicate(i)
  root.scrollTop+=cards[i].article.getBoundingClientRect().top-head.offsetHeight
  if(cards[i].photo)cards[i].photo.loading='eager'
  schedule()
 }
 function schedule(){
  if(scheduled)return
  scheduled=true
  requestAnimationFrame(()=>{
   scheduled=false
   const line=head.offsetHeight+Math.min(145,(root.clientHeight-head.offsetHeight)*.28)
   let i=current
   while(i>0&&cards[i].article.getBoundingClientRect().top>line)i--
   while(i<cards.length-1&&cards[i+1].article.getBoundingClientRect().top<=line)i++
   if(Math.ceil(root.scrollTop+root.clientHeight)>=root.scrollHeight-1)i=cards.length-1
   if(i!==current)indicate(i)
   if(!render||busy||unavailable)return
   // Capture the selected pair first and only the next visible neighbours.
   for(const idx of [i,i+1,i-1,i+2,i+3]){
    const card=cards[idx]
    if(!card||card.done)continue
    const box=card.article.getBoundingClientRect()
    if(box.bottom<head.offsetHeight||box.top>root.clientHeight+180)continue
    busy=true;card.status.textContent='Rendering…'
    setTimeout(()=>draw(card,idx),25)
    return
   }
   if(batch&&!batch.packing){
    const j=cards.findIndex(c=>!c.done)
    if(j>=0){
     busy=true;setTimeout(()=>draw(cards[j],j),25)
    }else{
     batch.packing=true
     if(cards.some(c=>c.result.hidden)){
      message.textContent='Retry failed views before exporting.'
      cancel.textContent='Close'
     }else finishReport()
    }
   }
  })
 }
 const buffer=document.createElement('canvas')
 async function draw(card,i){
  try{
   if(!batch&&Math.abs(current-i)>3)return
   const {row}=card,scale=Math.min(1140/row.width,1080/row.height)
   buffer.width=Math.round(row.width*scale);buffer.height=Math.round(row.height*scale)
   const frame=render(stops[i],cameraFor(row,stops[i].profile),buffer)
   buffer.getContext('2d').drawImage(frame,0,0)
   const blob=await new Promise(resolve=>buffer.toBlob(resolve,'image/jpeg',.94))
   card.result.src=URL.createObjectURL(blob)
   card.result.hidden=false
   await card.result.decode()
   card.status.hidden=true;card.done=true
   if(batch)message.textContent='Rendering · '+cards.filter(c=>c.done).length+' / '+rows.length
  }catch(error){
   console.error(card.row.road,error)
   card.done=true;card.result.hidden=true;card.status.textContent=''
   const retry=document.createElement('button');retry.textContent='Retry rendering'
   retry.onclick=()=>{card.done=false;schedule()}
   card.status.append(retry)
  }finally{busy=false;schedule()}
 }
 function filter(){
  const value=input.value.toLowerCase().trim()
  matches.replaceChildren()
  for(const [i,{row,zh}] of cards.entries()){
   if(![row.road,row.spot,zh.textContent,number(row.id)].join(' ').toLowerCase().includes(value))continue
   const button=document.createElement('button')
   button.textContent=number(row.id)+'   '+row.road+'   '+zh.textContent
   const label=document.createElement('small');label.textContent=row.spot
   button.append(label)
   button.onclick=()=>{dialog.close();go(i)}
   matches.append(button)
  }
  if(!matches.childElementCount)matches.textContent='No matching roads'
  matches.scrollTop=0
 }
 find('.find').onclick=()=>{input.value='';filter();dialog.showModal();input.focus()}
 input.oninput=filter
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();matches.querySelector('button')?.click()}}
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 find('.back').onclick=()=>go(current-1)
 find('.next').onclick=()=>go(current+1)
 for(const btn of root.querySelectorAll('[data-layout]'))btn.onclick=()=>{
  for(const other of root.querySelectorAll('[data-layout]'))other.setAttribute('aria-pressed',other===btn)
  root.className=btn.dataset.layout
  go(current)
 }
 addEventListener('keydown',e=>{
  if(dialog.open||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='/'||e.key==='f'){e.preventDefault();find('.find').click()}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(current+(e.key==='ArrowLeft'?-1:1))}
 })
 root.addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',()=>go(current))
 addEventListener('hashchange',()=>go(initial()))
 go(current)
 return {current:()=>rows[current].id-1,connect(all,capture){
  stops=rows.map(row=>all[row.id-1]);render=capture
  cards.forEach((c,i)=>{
   if(c.row.road!==stops[i]?.profile.road)throw Error('Photo profile mismatch at '+c.row.road)
   c.zh.textContent=stops[i].e.r.zh||''
   if(stops[i].profile.laneView)c.article.querySelector(".sim figcaption").textContent="In game · Reframed"
   c.status.textContent='Preparing view…'
  })
  go(current)
  if(params.get('report')==='1')find('.export').click()
 },failed(){
  unavailable=true;closeReport();find('.export').disabled=true
  for(const c of cards)if(!c.done)c.status.innerHTML='Game unavailable. Check WebGL and <a href="">reload</a>.'
 }}
}
