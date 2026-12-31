import {asset} from './asset-cache.js'
// The final two rows of the existing 8x8 city atlas are reserved for shops.
// Only decode inside an active corridor tile, and keep the ordinary interiors
// as a fallback if the image isn't available.
export function shopAtlas(texture,ready){
 let pending
 return function load(){
  return pending??=(async()=>{
   const response=await asset('pilot-data/shopfronts.webp')
   if(!response.ok)return
   const url=URL.createObjectURL(await response.blob())
   try{
    const image=new Image()
    image.src=url
    await image.decode()
    if(image.width!==1600||image.height!==960)return
    const canvas=texture.image,c=canvas.getContext('2d'),s=canvas.width/8
    c.save()
    c.setTransform(1,0,0,1,0,0)
    for(let i=0;i<16;i++)c.drawImage(image,i%4*400,Math.floor(i/4)*240,400,240,i%8*s,(6+Math.floor(i/8))*s,s,s)
    c.restore()
    texture.needsUpdate=true
    ready.value=true
   }finally{URL.revokeObjectURL(url)}
  })().catch(()=>{})
 }
}

export function displayPanel(shop){
 const {street,token,kind,lobby}=shop
 const pick=pool=>pool[(token>>>13)%pool.length]
 if(/post office/i.test(shop.en))return 14
 if(lobby)return pick([13,8,13,12])
 if(/diving/i.test(shop.en))return 8
 if(/bank/i.test(shop.en))return 13
 if(street==='apliu'){
  if(kind===3)return 3
  if(kind===1)return pick([7,10])
  if(kind===0)return pick([4,2])
  return pick([0,1,2,2,0,1,0])
 }
 if(kind===1)return pick([7,10])
 if(kind===5)return pick([8,13])
 if(kind===0)return pick([2,4,6])
 if(kind===2)return pick([5,6])
 return street==='central'?pick([11,12,5,15,12,11]):pick([5,6,8,9,11,12])
}
