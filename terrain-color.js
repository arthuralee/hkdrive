import * as T from 'three'

function hash(x,z,seed){
 let n=Math.imul(x,374761393)+Math.imul(z,668265263)+seed|0
 n=Math.imul(n^(n>>>13),1274126177)
 return ((n^(n>>>16))>>>0)/4294967296
}

export function mottling(x,z,seed,period=0){
 const i=Math.floor(x),j=Math.floor(z)
 const u=x-i,v=z-j,tx=u*u*(3-2*u),tz=v*v*(3-2*v)
 const x0=period?(i%period+period)%period:i,x1=period?(x0+1)%period:i+1
 const z0=period?(j%period+period)%period:j,z1=period?(z0+1)%period:j+1
 const a=hash(x0,z0,seed),b=hash(x1,z0,seed),c=hash(x0,z1,seed),d=hash(x1,z1,seed)
 return T.MathUtils.lerp(T.MathUtils.lerp(a,b,tx),T.MathUtils.lerp(c,d,tx),tz)
}

const lowForest=new T.Color(0x405c39),highForest=new T.Color(0x4c6545)
const litScrub=new T.Color(0x6c784e),deepWood=new T.Color(0x304b3a)

export function forestColor(color,x,z,elevation){
 const broad=mottling(x/190,z/190,233)
 const patch=mottling((x+.30*z)/63,(z-.25*x)/63,333)
 const scrub=T.MathUtils.smoothstep(.67*broad+.33*patch,.46,.76)
 const shade=T.MathUtils.smoothstep(patch,.09,.61)
 return color.copy(lowForest)
  .lerp(highForest,T.MathUtils.smoothstep(elevation,95,540))
  .lerp(litScrub,scrub*.72)
  .lerp(deepWood,(1-shade)*.65)
}
