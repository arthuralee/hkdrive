import assert from 'node:assert/strict'
import {advance,frontWheelAngle} from './dynamics.js'
import {equip,fleet} from './fleet.js'

const taxi=fleet[0],dt=1/120
const flat={r:{deck:true},a:{x:0,z:0},b:{x:0,z:100},dx:0,dz:1,len:100,y0:1000,slope:0}
function player(spec=taxi){
  const p={x:0,z:0,ang:0,e:flat}
  equip(p,spec)
  return p
}

function outsideFrontTyre(p){
  const {front,track}=p.spec
  return [p.x+front*Math.sin(p.ang)-track*Math.cos(p.ang),
    p.z-front*Math.cos(p.ang)-track*Math.sin(p.ang)]
}

function turningRadius(speed,spec=taxi){
  const p=player(spec)
  p.steer=1
  const from=outsideFrontTyre(p)
  for(let i=0;i<20/dt&&Math.abs(p.ang)<Math.PI;i++){
    p.v=speed
    advance(p,dt,1,false,false,false)
  }
  assert.ok(Math.abs(p.ang)>=Math.PI,`Completes a half-turn at ${speed} m/s`)
  assert.equal(Math.sign(p.ang),Math.sign(speed),'Steering pivots in the opposite direction when reversing')
  const to=outsideFrontTyre(p)
  return Math.hypot(to[0]-from[0],to[1]-from[1])/2
}

const forward=turningRadius(4),reverse=turningRadius(-4)
assert.ok(Math.abs(forward-taxi.turnRadius)<.03,`Forward turn radius ${forward}`)
assert.ok(Math.abs(reverse-taxi.turnRadius)<.03,`Reverse turn radius ${reverse}`)
assert.ok(turningRadius(6)<forward+.15)
assert.ok(turningRadius(8)>turningRadius(6)+.4)
assert.ok(turningRadius(16)>turningRadius(8))

const p=player()
for(let i=0;i<30;i++)advance(p,dt,1,false,false,false)
assert.ok(p.steer>.93,'Parking lock builds within a quarter second')
assert.equal(p.ang,0,'Steering at rest does not rotate the car')
const inner=frontWheelAngle(p,taxi.track),outer=frontWheelAngle(p,-taxi.track)
assert.ok(inner>outer&&outer>0,'Inside tyre turns more than the outside tyre')
assert.ok(Math.abs(taxi.wheelbase*(1/Math.tan(outer)-1/Math.tan(inner))-2*taxi.track)<1e-9)
p.steer=-p.steer
assert.equal(frontWheelAngle(p,taxi.track),-outer)
for(let i=0;i<30;i++)advance(p,dt,0,false,false,false)
assert.ok(Math.abs(p.steer)<.04,'Steering recentres after key release')

for(const spec of fleet){
  for(const speed of [4,-4]){
    const r=turningRadius(speed,spec)
    if(spec.turnRadius)assert(Math.abs(r-spec.turnRadius)<.03)
    else {
      const radius=spec.wheelbase/Math.tan(spec.steer/(1+4*.046))
      assert(Math.abs(r-Math.hypot(radius+spec.track,spec.front))<.06,spec.id+' parking radius '+r)
    }
  }
  for(const kph of [50,80,110]){
    const v=kph/3.6,base=spec.len>6?5.8:spec.id==='sport'?11:9.7
    const atSpeed=player(spec)
    atSpeed.steer=1
    atSpeed.v=v
    advance(atSpeed,dt,1,false,false,false)
    const radius=atSpeed.v*dt/atSpeed.ang,prior=v*v/base
    assert(Math.abs(radius/prior-1/(spec.len>6?1.75:1.68))<.012,spec.id+' '+kph+' km/h '+radius)
    if(spec.id==='taxi')console.log(kph+' km/h, taxi centre radius',prior.toFixed(1),'→',radius.toFixed(1))
  }
  const car=player(spec)
  car.v=20
  advance(car,dt,.2,false,false,false)
  const legacyLock=car.steer*spec.steer/(1+20*.046)
  assert.ok(Math.abs(car.ang-dt*car.v*Math.tan(legacyLock)/spec.wheelbase)<1e-10)
  assert.equal(frontWheelAngle(car,spec.track),frontWheelAngle(car,-spec.track))
  const next=player(spec)
  next.v=20
  advance(next,dt,0,false,true,false)
  assert.ok(Math.abs(next.v-(20-dt*spec.brake)*(1-20*(spec.id==='sport'?.00136:.0024)*dt))<1e-10)
}

console.log(`Crown front outside tyre radius at 14.4 km/h: ${forward.toFixed(2)} m forward, ${reverse.toFixed(2)} m reverse`)

for(const hz of [30,75,120]){
 const coupe=player(fleet.find(s=>s.id==='sport'))
 for(let i=0;i<hz*36;i++)advance(coupe,1/hz,0,true,false,false)
 console.log(hz,'Hz flat run',coupe.v*3.6)
 assert(Math.round(coupe.v*3.6)===250)
}
