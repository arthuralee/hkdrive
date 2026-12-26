import assert from 'node:assert/strict'
import * as THREE from 'three'
import {bindObject, fixture, stepDebris} from './breakaway.js'
import {contactWorld} from './contact.js'
import {dent, repair} from './damage.js'
import {advance} from './dynamics.js'
import {equip, fleet} from './fleet.js'
import {makePlayerVehicle} from './vehicles.js'

const scene = new THREE.Scene()
const dt = 1 / 90
const flat = {heightAt: () => 0}
let hero = makePlayerVehicle()
let player
let strikes
const contact = contactWorld(scene, hero, flat, {
  onStrike(lostSpeed, point, type) {
    strikes.push({lostSpeed, type})
    if (dent(hero, player.spec, point, lostSpeed)) player.damage = hero.userData.damage
  }
})

function obstacle(x, width, height, depth) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth))
  mesh.position.set(x, height / 2, 0)
  mesh.userData.solid = true
  scene.add(mesh)
  return mesh
}

function positionMesh(model) {
  model.position.set(player.x, player.lift, player.z)
  model.updateMatrixWorld(true)
}

for (const [index, spec] of fleet.entries()) {
  hero = makePlayerVehicle(spec.id)
  assert.equal(hero.name, spec.id)
  assert.equal(hero.userData.wheels.length, spec.id === 'bus' ? 6 : 4)
  contact.setPlayer(hero)
  player = {x: 0, z: spec.len / 2 + 2, ang: 0}
  equip(player, spec)
  assert.equal(player.spec, spec)
  assert.equal(player.damage, 0)
  positionMesh(hero)
  strikes = []

  const positions = []
  hero.children[0].traverse(mesh => {
    if (mesh.isMesh) positions.push({mesh, before: mesh.geometry.attributes.position.array.slice()})
  })
  const hubs = hero.userData.wheels.map(wheel => wheel.position.clone())
  const wall = obstacle(0, 9, 2.4, 0.18)
  contact.refresh(player.x, player.z, false, true)
  player.v = 16

  let impact = 0
  for (let frame = 0; frame < 40 && !impact; frame++) {
    const previous = advance(player, dt, 0, true, false, false)
    impact = contact.move(player, previous, false, dt)
    positionMesh(hero)
  }
  assert.ok(impact > 12, spec.id + ' strikes the wall at driving speed')
  assert.equal(strikes.length, 1)
  assert.equal(strikes[0].type, 'solid')
  assert.equal(Math.hypot(player.v, player.side), 0, spec.id + ' comes to a full stop')
  assert.ok(player.z > 0, spec.id + ' remains in front of the wall')
  assert.ok(player.damage > 0, spec.id + ' records the impact')
  assert.ok(positions.some(({mesh, before}) =>
    mesh.geometry.attributes.position.array.some((value, i) => value !== before[i])
  ), spec.id + ' deforms the coachwork')
  assert.ok(hero.userData.wheels.every((wheel, i) => wheel.position.equals(hubs[i])),
    spec.id + ' retains the original wheel geometry mounts')

  const stoppedAt = player.z
  for (let frame = 0; frame < 65; frame++) {
    const previous = advance(player, dt, 0, false, true, false)
    assert.equal(contact.move(player, previous, false, dt), 0)
    positionMesh(hero)
  }
  assert.ok(player.v < -0.5 && player.z > stoppedAt + 0.4, spec.id + ' reverses away')

  repair(hero)
  assert.equal(hero.userData.damage, 0)
  for (const {mesh, before} of positions) {
    assert.deepEqual(mesh.geometry.attributes.position.array, before, spec.id + ' restores undamaged geometry')
  }
  assert.equal(dent(hero, spec, new THREE.Vector3(0, 0.82, -spec.len / 2), 0.8), false)

  scene.remove(wall)
  // The breakaway ledger is keyed by type and world position. Give each
  // vehicle a separate fixture without changing the equivalent approach.
  const fixtureX = index * 1.25
  const sign = obstacle(fixtureX, 0.16, 2.4, 0.16)
  const item = fixture('sign', {x: fixtureX, z: 0}, 0)
  bindObject(sign, item)
  equip(player, spec)
  Object.assign(player, {x: fixtureX, z: spec.len / 2 + 2, v: 14})
  positionMesh(hero)
  contact.refresh(player.x, player.z, false, true)
  strikes = []

  const before = {x: player.x, z: player.z, ang: player.ang}
  player.z = -spec.len / 2 - 1
  assert.equal(contact.move(player, before, false, dt), 0, spec.id + ' drives through the breakaway sign')
  assert.ok(item.broken, spec.id + ' breaks the fixture')
  assert.equal(strikes.length, 1)
  assert.equal(strikes[0].type, 'sign')
  assert.ok(strikes[0].lostSpeed > 0 && player.v < 14 && player.v > 12, spec.id + ' retains momentum')
  assert.ok(player.z < -spec.len / 2, spec.id + ' clears the fixture')
  const cameraOrigin = new THREE.Vector3(fixtureX,1,2)
  const forward = new THREE.Vector3(0,0,-1)
  assert.equal(contact.cameraDistance(cameraOrigin,forward,4),4, 'no residual camera hit on broken sign')
  const initialRotation = sign.quaternion.clone()
  stepDebris(0.3)
  assert.ok(initialRotation.angleTo(sign.quaternion) > 0.05, 'broken sign starts falling')
  stepDebris(9)
  assert.equal(sign.visible, false, 'the fallen sign is removed from view')
  scene.remove(sign)

  console.log(spec.id + ' passed solid impact, reverse, deformation, repair, and breakaway checks')
}

// Exercise the actual batched streetlight geometry as well as a single sign.
import {buildStreets} from './streets.js'
const ctx = new Proxy({measureText:()=>({width:80})}, {get:(t,k)=>t[k]??(()=>{})})
globalThis.document = {createElement:()=>({getContext:()=>ctx})}
buildStreets(scene, [{id:1,en:'Nathan Road',kind:'primary',w:14,lanes:4,p:[[0,-120],[0,120]]}])
const lamps = new Set()
scene.traverse(o=>{
  for(const {item} of o.userData.fragile||[]) if(item.type==='lamp') lamps.add(item)
})
assert.ok(lamps.size>=2)
const [lamp,neighbor] = lamps
hero = makePlayerVehicle('taxi')
contact.setPlayer(hero)
equip(player, fleet[0])
Object.assign(player,{x:lamp.x,z:lamp.z+4,ang:0,v:16})
positionMesh(hero)
strikes = []
contact.refresh(player.x,player.z,false,true)
for(let i=0;i<48;i++){
  const prev = advance(player,dt,0,false,false,false)
  contact.move(player,prev,false,dt)
  positionMesh(hero)
  stepDebris(dt)
}
assert.ok(lamp.broken&&!neighbor.broken)
assert.equal(strikes.filter(s=>s.type==='lamp').length,1)
assert.ok(player.z<lamp.z&&player.v>9&&player.v<16)
assert.ok(player.damage>0)
console.log('Streetlight fell on impact. Taxi continued with damage and reduced speed.')
