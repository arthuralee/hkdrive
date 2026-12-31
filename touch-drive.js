// Each control owns its finger, including when a drag crosses another control.
// Keep pedal state separate from the keyboard so neither can release the other.
export function touchDrive(pad,knob,pedals,unlockAudio){
 const held=new Set(),resets=[]
 let steer=0,cx,cy,radius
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
  const x=Math.max(-radius,Math.min(radius,e.clientX-cx))
  const limit=Math.sqrt(Math.max(0,radius*radius-x*x))
  const y=Math.max(-limit,Math.min(limit,e.clientY-cy))
  const amount=Math.max(0,(Math.abs(x)/radius-.09)/.91)
  steer=Math.sign(x)*amount*(.65+.35*amount)
  draw(x,y)
 }
 bind(pad,e=>{
  const rect=pad.getBoundingClientRect()
  cx=rect.left+rect.width/2
  cy=rect.top+rect.height/2
  radius=Math.max(1,(rect.width-knob.offsetWidth)/2-3)
  drag(e)
 },drag,()=>{steer=0;draw(0,0)})
 for(const pedal of pedals){
  const key=pedal.dataset.key
  bind(pedal,()=>held.add(key),null,()=>held.delete(key))
 }
 return {
  get steer(){return steer},
  pressed:key=>held.has(key),
  reset(){for(const release of resets)release()}
 }
}
