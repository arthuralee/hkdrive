import * as T from 'three'

// Use the four existing point lights. The fifth nearest lamp defines the
// fade boundary so switching a slot doesn't snap a pool of light across a road.
export function streetLighting(world,scene) {
 const lights=Array.from({length:4},()=>new T.PointLight(0xffd39a,0,34,1.7))
 scene.add(...lights)
 const tiles=world.userData.lampTiles=new Map()
 const near=[]
 let x=Infinity,z=Infinity,revision=-1
 tiles.revision=0
 return (player,night,dusk,under)=>{
  if(under||(!night&&!dusk)){
   for(const light of lights)light.intensity=0
   return
  }
  // Only scan resident tiles on movement or a tile change. Keep the small
  // neighbourhood for smooth per-frame falloff, even during a stationary pan.
  if(revision!==tiles.revision||(x-player.x)**2+(z-player.z)**2>36){
   revision=tiles.revision;x=player.x;z=player.z
   near.length=0
   for(const lamps of tiles.values())for(const lamp of lamps){
    if((lamp.x-x)**2+(lamp.z-z)**2<65**2)near.push(lamp)
   }
  }
  for(const lamp of near){
   const rise=lamp.y-player.altitude
   lamp.d=lamp.item.broken||rise<1||rise>16?Infinity:Math.hypot(lamp.x-player.x,lamp.z-player.z)
  }
  near.sort((a,b)=>a.d-b.d)
  const limit=Math.min(54,near[lights.length]?.d??54)
  for(let i=0;i<lights.length;i++){
   const l=lights[i],p=near[i]
   if(!p||p.d>=limit){l.intensity=0;continue}
   const fade=T.MathUtils.smoothstep(limit-p.d,0,Math.min(12,limit*.34))
   l.position.set(p.x,p.y,p.z)
   l.color.setHex(p.major?0xffe7c3:0xffcd8b)
   l.intensity=(night?64:18)*fade
  }
 }
}
