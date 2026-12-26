import * as T from 'three'
import {$} from './ui.js'
import {fleet} from './fleet.js'

// Share the main WebGL context. The garage uses its own lights and camera.
export function garage(renderer,getModel,player,choose,restore){
 const stage=new T.Scene(),camera=new T.PerspectiveCamera(31,1,.1,120)
 stage.background=new T.Color(0x142330)
 stage.fog=new T.Fog(0x142330,9,26)
 const hemi=new T.HemisphereLight(0xf1f9ff,0xc6d8ef,1.7)
 stage.add(hemi)
 for(const [x,y,z,color,power] of [[5,8,-4,0xfff2db,2.25],[-6,4,3,0x9adfff,3.9],[3,2,6,0xffdaaa,1]]){
  const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);stage.add(l)
 }
 const platform=new T.Group();stage.add(platform)
 function flat(geo,color,y){
  const g=new T.Mesh(geo,new T.MeshStandardMaterial({color,metalness:.24,roughness:.48}))
  g.rotation.x=-Math.PI/2;g.position.y=y;platform.add(g)
 }
 flat(new T.PlaneGeometry(70,70),0x182936,-.083)
 flat(new T.CircleGeometry(3.23,128),0x354957,-.019)
 flat(new T.RingGeometry(3.21,3.23,128),0xffc141,-.012)
 const views=new Map()
 let model,selected,angle=.77,drag=null
 const labels=['Urban taxi','Electric GT','Minibus','Double-decker','Sport coupé']
 const type=$('fleetList')
 const buttons=fleet.map((v,i)=>{
  const button=document.createElement('button')
  button.innerHTML='<small>0'+(i+1)+'</small><b>'+labels[i]+'</b><span>'+v.zh+'</span>'
  button.onclick=()=>select(v);type.append(button);return button
 })
 function select(spec){
  if(model)stage.remove(model)
  selected=spec
  const source=getModel(spec)
  if(!views.has(spec)){
   // Preview geometry shares deformed panels with the vehicle in the world.
   const copy=new T.Group()
   for(const child of source.children)copy.add(child.clone())
   views.set(spec,copy)
  }
  model=views.get(spec)
  model.children[0].traverse(o=>{
   if(!o.isMesh)return
   const base=source.children[0].children[model.children[0].children.indexOf(o)]
   if(base){o.geometry=base.geometry;o.material=base.material}
  })
  stage.add(model)
  platform.scale.setScalar(spec.len/4.7)
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(fleet[i]===spec)))
  $('carName').textContent=spec.name
  const damage=source.userData.damage||0
  $('carInfo').textContent=spec.drive+'  ·  '+spec.len.toFixed(2)+' m  ·  '+(spec.mass/1000).toFixed(2)+' t'
  $('carHealth').textContent=damage?damage+'% damage':'Undamaged'
  $('repair').disabled=!damage
  $('takeCar').textContent=spec===player.spec?'Resume driving':'Drive this vehicle'
  $('carAlert').textContent=''
 }
 $('repair').onclick=()=>{restore(selected);select(selected)}
 $('takeCar').onclick=()=>{if(!choose(selected))$('carAlert').textContent='Not enough clearance here. Move to an open road to switch.'}
 const area=$('turntable')
 area.onpointerdown=e=>{area.setPointerCapture(e.pointerId);drag=[e.clientX,angle]}
 area.onpointermove=e=>{if(drag)angle=drag[1]+(e.clientX-drag[0])*.009}
 area.onpointerup=area.onpointercancel=()=>drag=null
 function draw(){
  if(!model)return
  const r=area.getBoundingClientRect(),ratio=r.width/r.height
  const d=Math.max(selected.len*1.16,selected.len*2.27/ratio,selected.height*3.45)
  const mid=selected.height*.41
  camera.aspect=ratio
  camera.position.set(d*Math.sin(angle),d*.235+mid,-d*Math.cos(angle))
  camera.lookAt(0,mid,0)
  camera.setViewOffset(r.width,r.height,-r.left,-r.top,innerWidth,innerHeight)
  stage.fog.near=d+selected.len*.56;stage.fog.far=d+selected.len*2.4
  renderer.render(stage,camera)
 }
 return {open(){angle=.77;drag=null;select(player.spec);draw()},draw}
}
