// Tuned simulation parameters in metres, seconds and kilograms.
function spec(id,name,zh,drive,len,width,height,mass,front,rear,track,radius,accel,top,brake,steer,eye,turnRadius){
 return {id,name,zh,drive,len,width,height,mass,front,rear,track,radius,accel,top,brake,steer,eye,turnRadius,wheelbase:front-rear}
}
export const fleet=[
 spec('taxi','Toyota Crown','市區的士','Urban taxi · LPG',4.77,1.76,1.72,1520,1.43,-1.35,.77,.322,4.8,155,10.4,.66,1.44,4.35),
 spec('ev','Electric GT','純電動車','Electric saloon · AWD',4.84,1.89,1.49,2110,1.46,-1.46,.825,.353,8.5,185,12.5,.62,1.33,4.60),
 spec('minibus','Public light bus','綠色專線小巴','Green minibus · Diesel',7.02,2.09,2.64,4710,2.12,-1.82,.925,.385,3.45,103,8.1,.75,1.94,5.95),
 spec('bus','Double-decker','雙層巴士','City bus · Diesel',10.91,2.54,4.35,14100,3.13,-2.995,1.146,.465,2.42,82,7.4,.85,1.98,8.45),
 spec('sport','Sport coupé','跑車','Performance · Petrol',4.73,1.98,1.51,1690,1.46,-1.43,.863,.351,8.8,250,13.8,.635,1.36,4.38)
]
export function equip(p,spec,damage=0){
 Object.assign(p,{spec,mass:spec.mass,len:spec.len,width:spec.width,damage,
  v:0,vx:0,vz:0,side:0,spin:0,steer:0,slip:0,bodyRoll:0,bodyPitch:0,pitch:0,roll:0,patches:[0,0,0,0],lift:0,wet:0,reverseWait:0,gear:1})
}
