import {asset} from './asset-cache.js'
import {clamp,lerp} from './net.js'
import {phase} from './signals.js'
import {trafficAudio} from './traffic-audio.js'

const sat=x=>clamp(x,0,1)
const fade=x=>sat(x)**2*(3-2*sat(x))
const rpmPerKph=[112,75,54,42,34,27]
export function driveState(){
 return {gear:1,rpm:910,load:0,shift:0,lock:0,throttle:false,coast:0}
}

// Use hysteresis so the transmission doesn't hunt at a gear boundary.
export function transmission(d,player,forward,reverse,hand,dt){
 const kph=Math.abs(player.v)*3.6,back=player.v<-.15
 const pedal=hand?0:Number(back?reverse:forward)
 if(player.spec?.id==='ev'){
  d.gear=player.gear=1;d.shift=0;d.rpm=900
  d.load=lerp(d.load,pedal,1-Math.exp(-dt*8))
  return false
 }
 const throttle=pedal>0
 d.lock=Math.max(0,d.lock-dt)
 d.shift=Math.max(0,d.shift-dt)
 d.coast=throttle?0:d.coast+dt
 let old=d.gear
 if(back||kph<10)d.gear=1
 else if(!d.lock){
  const rpm=kph*rpmPerKph[old-1]
  if(old<6&&rpm>(d.coast>.52?3100:5460))d.gear++
  else if(old>1&&rpm<(throttle?2040:1380))d.gear--
 }
 const changed=d.gear!==old&&kph>10&&!back
 if(changed){d.shift=.18;d.lock=.5}
 const load=throttle?pedal*sat(1-.18*sat(kph/160)+(player.grade||0)*(back?-1:1)*1.4):0
 d.load=lerp(d.load,load,1-Math.exp(-dt*(throttle?10:6)))
 const ratio=back?99:rpmPerKph[d.gear-1]
 const coupling=fade(kph/22)
 const free=910+1450*d.load
 const target=clamp(Math.max(910,free*(1-coupling)+coupling*kph*ratio),900,6650)
 d.rpm=lerp(d.rpm,target,1-Math.exp(-dt*(d.shift?17:10)))
 d.throttle=throttle
 player.gear=d.gear
 return changed
}

export const clips=['idle','cruise','power','city','rubber','horn','hit']
export function preload(){
 return Object.fromEntries(clips.map(name=>[name,asset('sfx/'+name+'.wav').then(r=>{
  if(!r.ok)throw Error('Sound '+name+' unavailable')
  return r.arrayBuffer()
 }).catch(()=>null)]))
}

export function soundStage(ctx,assets){
 const bus=ctx.createGain(),outside=ctx.createGain()
 const master=ctx.createGain(),limit=ctx.createDynamicsCompressor()
 limit.threshold.value=-12;limit.ratio.value=5;limit.knee.value=8
 limit.attack.value=.003;limit.release.value=.16
 master.gain.value=0
 // Reserve headroom for a horn and crash occurring in the same audio frame.
 const ceiling=ctx.createWaveShaper()
 ceiling.curve=Float32Array.from({length:2049},(_,i)=>{
  const x=i/1024-1,a=Math.abs(x)
  return a<=.72?x:Math.sign(x)*(.72+.25*Math.tanh((a-.72)/.25))
 })
 bus.connect(limit).connect(ceiling).connect(master).connect(ctx.destination)
 const filter=(type,hz,q=.7)=>{
  const node=ctx.createBiquadFilter();node.type=type;node.frequency.value=hz;node.Q.value=q;return node
 }
 const cabin=filter('lowpass',15200)
 outside.connect(cabin).connect(bus)
 function gain(output,level=0){
  const node=ctx.createGain();node.gain.value=level;node.connect(output);return node
 }
 const set=(param,value,tau=.045)=>param.setTargetAtTime(value,ctx.currentTime,tau)
 function randomBuffer(seconds){
  let b=ctx.createBuffer(1,Math.round(ctx.sampleRate*seconds),ctx.sampleRate),samples=b.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
  return b
 }
 const noise=randomBuffer(2.9)
 function looping(buffer,output,offset=0){
  const src=ctx.createBufferSource(),node=gain(output)
  src.buffer=buffer;src.loop=true;src.connect(node);src.start(ctx.currentTime,offset)
  return (level,rate=1,tau=.052)=>{
   set(node.gain,level,tau);set(src.playbackRate,rate,.035)
  }
 }
 const motor=ctx.createOscillator(),driveGain=gain(bus)
 motor.type='sine';motor.connect(driveGain);motor.start()
 const buffers={},loops={}
 const exhaust=filter('lowpass',2800);exhaust.connect(bus)
 const ready=Promise.all(clips.map(async name=>{
  const raw=await assets[name]
  if(!raw)return false
  try{
   const buffer=await ctx.decodeAudioData(raw.slice(0))
   buffers[name]=buffer
   if(name==='city'||name==='rubber')loops[name]=looping(buffer,outside)
   else if(['idle','cruise','power'].includes(name))loops[name]=looping(buffer,exhaust)
   return true
  }catch{return false}
 }))
 // Asymmetric early wall reflections and a diffuse tail in the two tunnel tubes.
 const reverb=ctx.createConvolver(),impulse=ctx.createBuffer(2,Math.floor(ctx.sampleRate*1.25),ctx.sampleRate)
 for(let ch=0;ch<2;ch++){
  const ir=impulse.getChannelData(ch)
  for(let i=0;i<ir.length;i++){
   const t=i/ctx.sampleRate
   if(t>.023)ir[i]=(Math.random()*2-1)*.035*Math.exp(-5.7*t)
  }
  for(const [delay,level] of [[.013,.49],[.032,.28],[.056,.21],[.097,.14]])ir[Math.floor((delay+ch*.004)*ctx.sampleRate)]+=level
 }
 reverb.normalize=false;reverb.buffer=impulse
 // Take the send before the limiter, return to its input without a feedback path.
 const wet=gain(limit),walls=filter('lowpass',3850)
 bus.connect(walls).connect(reverb).connect(wet)
 const traffic=trafficAudio(ctx,outside,noise)
 function texture(hz,q,offset,pan=0){
  const f=filter('bandpass',hz,q)
  if(pan){
   const stereo=ctx.createStereoPanner()
   stereo.pan.value=pan;f.connect(stereo).connect(outside)
  }else f.connect(outside)
  return looping(noise,f,offset)
 }
 const sprayL=texture(3260,.58,.42,-.72),sprayR=texture(3580,.61,1.83,.72)
 const showers=texture(1630,.54,2.37)
 const tread=texture(680,.69,.23),rumble=texture(146,1.2,.96),wind=texture(350,.5,1.72)
 const intake=filter('bandpass',500,.9);intake.connect(exhaust)
 const breathe=looping(noise,intake,.74)
 const reverseWhine=ctx.createOscillator(),reverseGain=gain(bus)
 reverseWhine.connect(reverseGain);reverseWhine.start()
 // Short dry mechanical transients vary in pitch each time.
 function thud(level,hz,tail=.14){
  const now=ctx.currentTime,osc=ctx.createOscillator(),env=gain(bus),snap=ctx.createBufferSource()
  const body=filter('lowpass',hz*5)
  osc.frequency.setValueAtTime(hz,now);osc.frequency.exponentialRampToValueAtTime(hz*.45,now+tail)
  env.gain.setValueAtTime(0,now);env.gain.linearRampToValueAtTime(level,now+.003)
  env.gain.exponentialRampToValueAtTime(.0001,now+tail)
  snap.buffer=noise;snap.connect(body).connect(env);osc.connect(env)
  osc.start(now);snap.start(now,Math.random());osc.stop(now+tail);snap.stop(now+tail)
 }
 function impact(speed){
  const force=sat(speed/21)
  thud(.09+.23*force,100+Math.random()*30,.12+.19*force)
  if(!buffers.hit||speed<3.5)return
  const src=ctx.createBufferSource();src.buffer=buffers.hit
  src.playbackRate.value=1.08-.18*force+Math.random()*.09
  const g=gain(outside,.12+.65*force)
  src.connect(g);src.start(ctx.currentTime)
 }
 let horn=null,held=false,pending=false,pressTime=0
 function honk(on){
  held=on
  const now=ctx.currentTime
  if(!on){
   if(horn){
    const end=Math.max(now,pressTime+.145)
    horn.g.gain.setTargetAtTime(0,end,.024)
    horn.src.stop(end+.15);horn=null
   }
   return
  }
  if(!buffers.horn){pending=true;return}
  if(horn)return
  const src=ctx.createBufferSource(),g=gain(outside)
  src.buffer=buffers.horn;src.loop=true;src.connect(g);pressTime=now
  g.gain.setTargetAtTime(.51,now,.011);src.start(now);horn={src,g}
 }
 ready.then(()=>{
  if(pending&&buffers.horn){
   const release=!held
   honk(true);if(release)honk(false)
  }
  pending=false
 })
 let lastLift=0,lastBump=-1
 // Play the rhythm on the audio clock so it stays even on slower devices.
 const crossingPan=ctx.createStereoPanner()
 crossingPan.connect(outside)
 function ticks(rate){
  const buffer=ctx.createBuffer(1,Math.round(ctx.sampleRate/rate),ctx.sampleRate)
  const samples=buffer.getChannelData(0)
  for(let i=0;i<samples.length&&i<ctx.sampleRate*.044;i++){
   const t=i/ctx.sampleRate
   samples[i]=Math.min(1,t*1900)*Math.exp(-157*t)*(
    .53*Math.sin(6283*t)+.27*Math.sin(12930*t)+.32*(Math.random()*2-1))
  }
  return looping(buffer,crossingPan)
 }
 const quick=ticks(8),slow=ticks(1.2)
 function update(p,d,cars,trams,angle,under,view,brake,hand,dt,signals=[],time=0){
  const electric=p.spec?.id==='ev',heavy=p.spec?.len>6
  const speed=Math.abs(p.v),rpm=d.rpm*(heavy?.68:1),load=electric?0:d.load,now=ctx.currentTime
  set(motor.frequency,125+speed*29,.025)
  set(driveGain.gain,electric?(.015+.035*d.load)*fade(speed/2):0)
  const low=fade((rpm-1040)/650),high=fade((rpm-2050)/1260)
  const cut=1-.64*fade(d.shift/.12)
  const level=(.29+.42*load)*cut*(view===1?.83:1)
  loops.idle?.(electric?0:Math.sqrt(1-low)*(.28+.13*load),clamp(rpm/1020,.75,1.66))
  loops.cruise?.(Math.sqrt(low*(1-high))*level,clamp(rpm/1490,.66,2.23))
  loops.power?.(Math.sqrt(high)*level*.88,clamp(rpm/4695,.43,1.5))
  set(exhaust.frequency,(view===1?.66:1)*(920+rpm*.38+load*3600),.07)
  set(intake.frequency,260+rpm*.17)
  breathe(.22*load*cut)
  const v=sat(speed/39)
  tread(.33*Math.pow(v,.75),.77+v*.72)
  rumble(.38*Math.sqrt(v),.8+v*.48)
  wind((under?.21:.58)*v*v,.8+v*.5)
  const wetRoad=p.rain&&!under
  const spray=wetRoad?(heavy?.21:.15)*Math.pow(v,.64):0
  sprayL(spray*(1-.18*p.steer),.87+v*.44,.14)
  sprayR(spray*(1+.18*p.steer),.93+v*.41,.14)
  showers(wetRoad?.057:0,1,.28)
  set(reverseWhine.frequency,175+speed*43)
  set(reverseGain.gain,p.v<-.2?.019*sat(speed/5):0)
  const corner=Math.abs(p.steer)*speed*speed/(1+.046*speed)
  const scrub=Math.max(hand?1:0,brake?.38:0,sat((corner-53)/95),sat(Math.abs(p.side)/5),sat(Math.abs(p.slip)*2))
  loops.rubber?.((wetRoad?.21:.46)*scrub*fade((speed-1)/6),.84+.27*v+.07*scrub,.045)
  const lift=Math.abs(p.lift-lastLift)
  if(lift>.012&&now-lastBump>.1&&speed>1.8){lastBump=now;thud(.04+.10*sat(speed/20),94,.12)}
  lastLift=p.lift
  const openRoad=p.e?.r.deck||p.e?.r.kind==='trunk'||p.e?.r.kind==='motorway'
  const street=1-.74*fade(((p.altitude||0)-30)/80)
  loops.city?.(under?0:(.146-.083*v)*(openRoad?.61:street),1,.36)
  set(wet.gain,under?.63:.043,.14)
  set(cabin.frequency,view===1?3900:14700,.12)
  let dist=24,pan=0,walk=false
  if(!under)for(const s of signals){
   const dx=s.x-p.x,dz=s.z-p.z
   if(Math.abs(dx)>dist||Math.abs(dz)>dist)continue
   const range=Math.hypot(dx,dz)
   if(range>=dist)continue
   dist=range
   pan=clamp((dx*Math.cos(angle)+dz*Math.sin(angle))/Math.max(3,dist),-.9,.9)
   walk=phase(!s.north,time)===2
  }
  const click=.135*fade(1-dist/24)
  set(crossingPan.pan,pan,.08)
  quick(walk?click:0);slow(walk?0:click*1.15)
  traffic(p,cars,trams,angle,under,dt)
 }
 return {ready,update,impact,honk,shift:()=>thud(.057,138,.097),
  volume(value){set(master.gain,value,.032);if(!value){pending=false;honk(false)}}}
}
