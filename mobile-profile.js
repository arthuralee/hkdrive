// Retain full vehicle physics, road graph and route coverage in compact mode.
export const compact=typeof matchMedia==='function'&&(matchMedia('(pointer:coarse)').matches||
 (typeof navigator!=='undefined'&&(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&navigator.platform==='MacIntel'))||
 (typeof location!=='undefined'&&new URLSearchParams(location.search).get('mobile')==='1'))

// Draw in original logical coordinates so atlas UVs, typography and aspect
// ratios survive the smaller backing stores. Never allocate the large canvas.
export function signContext(canvas,w,h,scale=.5){
 const factor=compact?scale:1
 canvas.width=Math.round(w*factor)
 canvas.height=Math.round(h*factor)
 const c=canvas.getContext('2d')
 if(!c)throw Error('Unable to allocate sign texture')
 if(compact)c.scale(canvas.width/w,canvas.height/h)
 return c
}

// The browser may kill the whole tab, without dispatching a WebGL event.
// Only react to a recent, interrupted boot in this tab, never a clean exit.
const attempt='hk-drive-boot'
export function beginBoot(){
 if(!compact)return false
 try{
  const now=Date.now(),previous=Number(sessionStorage.getItem(attempt))
  sessionStorage.setItem(attempt,String(now))
  return previous>0&&now-previous>=0&&now-previous<120000
 }catch{return false}
}
export function endBoot(){
 if(compact)try{sessionStorage.removeItem(attempt)}catch{}
}
