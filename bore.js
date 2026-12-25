import {height} from './elevation.js'

const landingLength=26
const gradeLength=650
const floorDepth=-24
const smooth=t=>t*t*(3-2*t)

export function boreHeight(x,z){
 const north=z<2007
 const portal=north?1095.89:2915.56
 const direction=north?1:-1
 const inward=(z-portal)*direction
 if(inward<=landingLength)return height(x,z)
 const gradeDistance=inward-landingLength
 const grade=Math.min(1,gradeDistance/gradeLength)
 if(grade===1)return floorDepth

 // Keep the existing surface grade at the mouth, then level that approach
 // over the first few meters so the bore clears the overlying terrain.
 const levelDistance=Math.min(12,gradeDistance)
 const landing=landingLength+levelDistance*(1-levelDistance/24)
 const shoreBlend=smooth(Math.min(1,gradeDistance/55))
 const shoreX=north?1092:1344
 const shoreHeight=height(shoreX,portal+direction*(landingLength+6))
 const xSlope=north?.17:.5
 const approachHeight=shoreBlend===1?shoreHeight:
  height(x-(inward-landing)*xSlope,portal+direction*landing)*(1-shoreBlend)+shoreHeight*shoreBlend
 return approachHeight+(floorDepth-approachHeight)*smooth(grade)
}
