import {OfflineAudioContext} from 'node-web-audio-api'
import fs from 'node:fs'
import {transmission,driveState,soundStage,clips} from './sound.js'
import assert from 'node:assert/strict'
const rate=48000,secs=19
const c=new OfflineAudioContext(2,rate*secs,rate)
let now=0
const ctx=new Proxy(c,{get(t,k){if(k==='currentTime')return now;let v=t[k];return typeof v==='function'?v.bind(t):v}})
const a=soundStage(ctx,Object.fromEntries(clips.map(name=>[name,new Uint8Array(fs.readFileSync('sfx/'+name+'.wav')).buffer])))
assert.ok((await a.ready).every(Boolean))
a.volume(1)
const p={x:0,z:0,v:0,side:0,slip:0,lift:0,steer:0,ang:0},d=driveState()
const bus={x:4,z:-38,kind:'bus',ang:Math.PI,v:10,vx:0,vz:10,e:{r:{tunnel:false}},model:{visible:true}}
const dt=1/50
for(let i=0;i<secs*50;i++){
 now=i/50
 p.rain=now>=4&&now<14
 const w=now>1.6&&now<8||now>12&&now<16
 const brake=now>8.7&&now<12
 p.v=Math.max(0,p.v+dt*(w?7.7-.129*p.v-.0024*p.v*p.v:brake?-13:-.9))
 p.z-=p.v*dt
 if(transmission(d,p,w,false,false,dt)){a.shift();console.log('Gear',d.gear,now)}
 if(i===60||i===662)a.honk(true)
 if(i===80||i===702)a.honk(false)
 if(i===809)a.impact(19)
 if(i===860)a.volume(0)
 bus.z+=dt*10
 a.update(p,d,[bus],[],0,now>=11,0,brake,now>9&&now<10,dt,[{x:-3,z:-3,north:false}],now)
}
let render=await c.startRendering()
let pcm=new Float32Array(render.length*2)
for(let ch=0;ch<2;ch++){
 const channel=render.getChannelData(ch)
 for(let i=0;i<channel.length;i++)pcm[i*2+ch]=channel[i]
}
for(let j=0;j<secs;j++){
 const part=pcm.subarray(j*rate*2,(j+1)*rate*2)
 const peak=part.reduce((a,b)=>Math.max(a,Math.abs(b)),0),rms=Math.sqrt(part.reduce((a,b)=>a+b*b,0)/part.length)
 console.log(j,peak.toFixed(3),rms.toFixed(3));assert.ok(peak<1&&Number.isFinite(rms))
 if(j<17)assert.ok(rms>.002)
 if(j===18)assert.ok(peak<.001)
}
console.log('Audio mix, peak level and mute checks passed.')
