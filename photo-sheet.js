// Compact review mode uses the game's own streamed scene, camera and WebGL
// output. Freeze each frame immediately before the drawing buffer is cleared.
export function photoSheet(rows,cameraFor){
 const root=document.createElement('main')
 root.id='contact-sheet'
 document.body.append(root)
 const perPage=6,pages=Math.ceil(rows.length/perPage)
 const initial=Math.max(0,rows.findIndex(r=>r.id===Number(location.hash.slice(1))))
 let current=Math.floor(initial/perPage),complete=0,taking=false,render,stops
 root.innerHTML='<header><a href="./regional-audit.html">‹ Regional audit</a><b>Road survey</b><span role="status">Loading city…</span><button aria-label="Previous sheet">←</button><output></output><button aria-label="Next sheet">→</button></header><section></section>'
 const header=root.querySelector('header'),grid=root.querySelector('section'),[prev,next]=header.querySelectorAll('button'),status=header.querySelector('span')
 const cards=rows.map((row,i)=>{
  const c=document.createElement('article')
  c.innerHTML='<div><a target="_blank" rel="noopener">Photo ↗</a><a></a><a>Compare ↗</a></div><section><img><img hidden><span>Waiting for renderer</span></section>'
  const links=c.querySelectorAll('a')
  links[0].href=row.source;links[0].title=row.credit
  links[1].textContent=row.id+' · '+row.road;links[1].href=row.drive
  links[2].href='?review=regional#'+row.id
  const [photo,game]=c.querySelectorAll('img')
  photo.src=row.image;photo.alt='Reference photo of '+row.road;game.alt='Game frame of '+row.road
  grid.append(c)
  return {c,game,progress:c.querySelector('span'),row,i}
 })
 function update(j){
  current=Math.max(0,Math.min(pages-1,j))
  prev.disabled=!current;next.disabled=current===pages-1
  header.querySelector('output').textContent=(current+1)+' / '+pages
  for(const {c,i} of cards)c.hidden=Math.floor(i/perPage)!==current
  root.scrollTop=0
  if(render)advance()
 }
 const canvas=document.createElement('canvas')
 async function capture(card){
  const {row,i,game,progress}=card
  progress.textContent='Capturing game…'
  try{
   const scale=Math.min(768/row.width,620/row.height)
   canvas.width=Math.round(row.width*scale);canvas.height=Math.round(row.height*scale)
   const frame=render(stops[i],cameraFor(row,stops[i].profile),canvas)
   const ctx=canvas.getContext('2d')
   ctx.drawImage(frame,0,0)
   const pixel=ctx.getImageData(0,0,canvas.width,canvas.height).data
   let min=255,max=0
   for(let k=0;k<pixel.length;k+=116){min=Math.min(min,pixel[k]);max=Math.max(max,pixel[k])}
   if(max-min<4)throw new Error('Empty capture')
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.94))
   game.src=URL.createObjectURL(blob);await game.decode()
   game.hidden=false;progress.hidden=true;complete++
  }catch(e){
   console.error(row.road,e)
   progress.innerHTML='<button>Retry capture</button>'
   progress.firstChild.onclick=()=>{card.started=false;advance()}
  }finally{
   taking=false;status.textContent=complete+' / '+rows.length+' captured'
   advance()
  }
 }
 function advance(){
  if(taking||!render)return
  const card=cards.find(c=>!c.c.hidden&&!c.started)??cards.find(c=>!c.started)
  if(!card)return
  card.started=taking=true
  setTimeout(()=>capture(card),60)
 }
 next.onclick=()=>update(current+1);prev.onclick=()=>update(current-1)
 document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()})
 update(current)
 return {current:()=>rows[current*perPage].id-1,connect(all,captureFrame){
  stops=rows.map(r=>all[r.id-1]);render=captureFrame;advance()
 },failed(){status.textContent='Renderer unavailable'}}
}
