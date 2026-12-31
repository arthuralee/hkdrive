// Each control owns its finger, including when a drag crosses another control.
// Keep pedal state separate from the keyboard so neither can release the other.
export function touchDrive(pad,knob,pedals,unlockAudio){
 const held=new Set(),resets=[]
 let steer=0,travel=0,cx,cy,radius
 function bind(node,start,move,stop){
  let finger=null
  function reset(){
   if(finger===null)return
   const id=finger
   finger=null
   if(node.hasPointerCapture(id))node.releasePointerCapture(id)
   node.classList.remove('held')
   stop()
  }
  resets.push(reset)
  node.onpointerdown=e=>{
   if(finger!==null||e.button!==0)return
   e.preventDefault()
   node.setPointerCapture(e.pointerId)
   finger=e.pointerId
   node.classList.add('held')
   start(e)
   unlockAudio()
  }
  if(move)node.onpointermove=e=>{if(finger===e.pointerId)move(e)}
  node.onpointerup=node.onpointercancel=node.onlostpointercapture=e=>{
   if(finger!==e.pointerId)return
   reset()
   if(e.type==='pointerup')unlockAudio()
  }
 }
 function draw(x,y){
  knob.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+steer*105+'deg)'
  pad.setAttribute('aria-valuenow',String(Math.round(steer*100)))
 }
 function drag(e){
  // Thumb drift vertically should never reduce the requested steering.
  // Keep 55 CSS pixels of precision even on compact landscape pads.
  // Scale only the drawing so the knob stays inside the rim.
  const axis=Math.max(-1,Math.min(1,(e.clientX-cx)/55))
  const x=axis*radius
  const limit=Math.sqrt(Math.max(0,radius*radius-x*x))
  const y=Math.max(-limit,Math.min(limit,e.clientY-cy))
  travel=Math.abs(axis)
  const u=Math.max(0,(travel-.09)/.91)
  // Blend linear and smoothstep so control continues right to full travel.
  steer=Math.sign(axis)*(.25*u+.75*u*u*(3-2*u))
  draw(x,y)
 }
 bind(pad,e=>{
  const rect=pad.getBoundingClientRect()
  cx=rect.left+rect.width/2
  cy=rect.top+rect.height/2
  radius=Math.max(1,(rect.width-knob.offsetWidth)/2-3)
  drag(e)
 },drag,()=>{travel=steer=0;draw(0,0)})
 for(const pedal of pedals){
  const key=pedal.dataset.key
  bind(pedal,()=>held.add(key),null,()=>held.delete(key))
 }
 return {
  get steer(){return steer},
  get travel(){return travel},
  pressed:key=>held.has(key),
  reset(){for(const release of resets)release()}
 }
}
