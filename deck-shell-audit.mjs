import {Color} from 'three'
import assert from 'node:assert/strict'

// Check the float32 positions that actually reach the GPU. Adjacent
// sections may share an end cap, so count exposed edges by parity per tile.
export function auditSlabs(world){
 const parts=name=>world.children.filter(m=>m.name===name).map(m=>m.geometry.attributes)
 const tops=parts('Surface'),slabs=parts('Slab')
 assert(tops.length&&tops.length===slabs.length)
 let triangles=0,open=0,minDepth=Infinity,maxDepth=0
 for(const [index,{position:top}] of tops.entries()){
  const {position:base,color}=slabs[index]
  const edges=new Set()
  const xyz=(a,i)=>[a.getX(i),a.getY(i),a.getZ(i)].join(',')
  function toggle(a,b){
   if(a===b)return
   const key=a<b?a+'/'+b:b+'/'+a
   if(!edges.delete(key))edges.add(key)
  }
  function face(a,i){
   const x=xyz(a,i),y=xyz(a,i+1),z=xyz(a,i+2)
   toggle(x,y);toggle(y,z);toggle(z,x)
  }
  // Each road triangle must have a full-size underside, reversed.
  const underside=new Color(0x78756d)
  let j=0
  for(let i=0;i<base.count;i+=3){
   face(base,i)
   if(Math.abs(color.getX(i)-underside.r)>1e-6)continue
   face(top,j)
   const shift=[0,1,2].find(s=>[0,1,2].every(k=>{
    const l=j+(s+3-k)%3
    return top.getX(l)===base.getX(i+k)&&top.getZ(l)===base.getZ(i+k)
   }))
   assert.notEqual(shift,undefined,"Underside footprint differs from asphalt")
   for(const k of [0,1,2]){
    const l=j+(shift+3-k)%3
    const d=top.getY(l)-base.getY(i+k)
    minDepth=Math.min(d,minDepth);maxDepth=Math.max(d,maxDepth)
   }
   j+=3
  }
  assert.equal(j,top.count,'Missing underside')
  triangles+=j/3
  open+=edges.size
 }
 assert(triangles&&minDepth>.239&&maxDepth<.911)
 assert.equal(open,0,'Unpaired triangle edges in the roadway and slab')
 return {tiles:tops.length,triangles,minDepth,maxDepth,open}
}
