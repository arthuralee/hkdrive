// Input/physics run first. Share one soft deadline among producers instead of
// allowing each queue to independently spend the entire frame. Rotate the
// starting queue so a dense city block cannot starve a distant deck or kerb.
export function sceneryQueue(tasks){
 let first=0,credit=4
 return (x,z,sim,dt,frameStart)=>{
  if(dt>.022)credit=Math.max(1.5,credit-.45)
  else if(dt>0)credit=Math.min(4,credit+.12)
  const start=performance.now()
  // Even on an overloaded device keep making some progress ahead of the car.
  const deadline=start+Math.max(1,Math.min(credit,10-(start-frameStart)))
  for(let i=0;i<tasks.length;i++){
   const ms=Math.max(0,Math.min(1.35,deadline-performance.now()))
   // Every queue gets to update visibility and service critical nearby work.
   tasks[(first+i)%tasks.length](x,z,sim,ms)
  }
  first=(first+1)%tasks.length
 }
}

// Opt-in diagnostic. The RAF interval includes GPU/presentation and time spent
// outside the game's callbacks. CPU buckets measure synchronous work only.
export function frameMeter(){
 const panel=document.createElement('pre')
 panel.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:16%;background:#07121ddb;color:white;padding:8px;font:12px monospace;white-space:pre-wrap;max-width:94vw;width:max-content;pointer-events:none;z-index:3'
 document.body.appendChild(panel)
 let last=0,worst=0,samples=[],spikes=0
 const labels=['physics','scene','stream','contacts','camera/UI','draw']
 let stamps=[],prior=null
 return {
  begin(start){stamps=[start]},
  mark(){stamps.push(performance.now())},
  end(dt,p){
   const now=performance.now(),ms=dt*1000
   stamps.push(now)
   const parts=labels.map((_,i)=>Math.round((stamps[i+1]-stamps[i])*10)/10)
   const current=Object.fromEntries(labels.map((k,i)=>[k,parts[i]]))
   samples.push(ms);worst=Math.max(worst,ms)
   if(ms>=50||now-stamps[0]>=50){
    spikes++
    if(spikes<=3||ms>=100||now-stamps[0]>=100)
     console.info('Drive timing',Math.round(ms),'ms since last frame',p.e?.r.en,Math.round(p.x),Math.round(p.z),JSON.stringify({previous:prior,current}))
   }
   prior=current
   if(now-last>=1000){
    samples.sort((a,b)=>a-b)
    panel.textContent='Frame p95 '+Math.round(samples[Math.floor(samples.length*.95)])+' ms · max '+Math.round(worst)+' ms · ≥50 ms '+spikes+'\n'+labels.map((k,i)=>k+' '+Math.round(parts[i])).join(' · ')
    samples=[];last=now
   }
  }
 }
}
