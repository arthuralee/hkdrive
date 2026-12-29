import * as T from 'three'
import {compact} from './mobile-profile.js'
import {facadeReflectionShader} from './survey-material.js'

// The greater distance keeps the tops of tall buildings behind the light's
// near plane. Its direction puts sunlit and shaded faces across the street.
export const pilotSunOffset = new T.Vector3(156, 233, 117)

// Keep a rolling 4 x 4 atlas. Moving one cell replaces only its outer
// row/column. Texture wrapping maintains linear filtering across cell seams.
export function makeOcclusionAtlas(buildings) {
  const metresPerPixel = compact ? 2.25 : 1.5
  const tile = compact ? 96 : 160
  const size = metresPerPixel * tile
  const width = tile * 4
  const pixels = new Uint8Array(width * width)
  const cells = new Map(), key = (x,z) => x+z*1000
  for (const b of buildings) {
    if (b.p.length<3 || b.h<2) continue
    let l=Infinity,r=-Infinity,t=Infinity,u=-Infinity
    for (const [x,z] of b.p) {
      l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);u=Math.max(u,z)
    }
    for (let x=Math.floor((l-16)/size);x<=Math.floor((r+16)/size);x++)
      for (let z=Math.floor((t-16)/size);z<=Math.floor((u+16)/size);z++) {
        const k=key(x,z)
        if (!cells.has(k)) cells.set(k,[])
        cells.get(k).push(b)
      }
  }

  function stampEdge(region, a, b, spread, strength) {
    const dx = b[0] - a[0], dz = b[1] - a[1]
    const lengthSquared = dx * dx + dz * dz
    if (lengthSquared < .04) return
    const left = Math.max(0, Math.floor((Math.min(a[0], b[0]) - spread - region.x) / metresPerPixel))
    const right = Math.min(region.width - 1, Math.ceil((Math.max(a[0], b[0]) + spread - region.x) / metresPerPixel))
    const bottom = Math.max(0, Math.floor((Math.min(a[1], b[1]) - spread - region.z) / metresPerPixel))
    const top = Math.min(region.rows - 1, Math.ceil((Math.max(a[1], b[1]) + spread - region.z) / metresPerPixel))

    for (let row = bottom; row <= top; row++) {
      const z = region.z + (row + .5) * metresPerPixel - a[1]
      const offset = (region.row + row) * width
      for (let col = left; col <= right; col++) {
        const x = region.x + (col + .5) * metresPerPixel - a[0]
        const t = Math.max(0, Math.min(1, (x * dx + z * dz) / lengthSquared))
        const distanceSquared = (x - t * dx) ** 2 + (z - t * dz) ** 2
        if (distanceSquared >= spread * spread) continue
        const distance = Math.sqrt(distanceSquared)
        // A tight joint shadow sits within a softer falloff across the pavement.
        const core = Math.max(0, 1 - distance / 2.8)
        const falloff = 1 - distance / spread
        const value = Math.round(strength * (.51 * core + .49 * falloff * falloff))
        const index = offset + region.col + col
        pixels[index] = Math.max(pixels[index], value)
      }
    }
  }

  const texture = new T.DataTexture(pixels, width, width, T.RedFormat)
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.minFilter = texture.magFilter = T.LinearFilter
  const center={value:new T.Vector2()}
  const slots=new Map()
  let last
  function update(x,z) {
    const a=Math.round(x/size),b=Math.round(z/size)
    if (key(a,b)===last) return
    last=key(a,b)
    center.value.set(a*size,b*size)
    for(let i=a-2;i<a+2;i++)for(let j=b-2;j<b+2;j++){
      const col=(i&3)*tile,row=(j&3)*tile,index=row*width+col
      if(slots.get(index)===key(i,j))continue
      slots.set(index,key(i,j))
      for(let k=0;k<tile;k++)pixels.fill(0,index+k*width,index+k*width+tile)
      const region={width:tile,rows:tile,x:i*size,z:j*size,col,row}
      for(const {p,h} of cells.get(key(i,j))||[]){
        const spread=T.MathUtils.clamp(4.6+(h||12)*.048,4.9,15)
        const strength=T.MathUtils.clamp(152+(h||12)*1.6,158,255)
        for(let k=0;k<p.length;k++)stampEdge(region,p[k],p[(k+1)%p.length],spread,strength)
      }
    }
    texture.needsUpdate=true
  }
  const sampling=`vec2 d=abs(xz-shadowCenter);
    float strength=1.-smoothstep(${(size*1.42).toFixed(2)},${(size*2-2).toFixed(2)},max(d.x,d.y));
    return strength*texture2D(pilotOcclusionMap,xz/${(size*4).toFixed(1)}).r;`
  return {texture,center,update,sampling}
}

function decorate(material, key, modify) {
  const before = material.onBeforeCompile
  const cacheKey = material.customProgramCacheKey()
  material.onBeforeCompile = function(shader, renderer) {
    before.call(this, shader, renderer)
    modify(shader)
  }
  material.customProgramCacheKey = () => cacheKey + key
}

export function createPilotLighting(buildings) {
  const {texture, center, update, sampling} = makeOcclusionAtlas(buildings)
  const daylight = {value: 0}
  const facadeEnvironment = {value: null}
  const groundMaterials = new WeakSet()
  const cityMaterials = new WeakSet()
  const skyFill = new T.Color(0xf1f6ff)
  const groundFill = new T.Color(0xc8c1bc)
  const pilotSky = new T.Color(0xe3eefb)
  const pilotGround = new T.Color(0xc1b7ab)
  const sunlight = new T.Color(0xfff1da)
  const haze = new T.Color(0xc2d2df)
  const sunDirection = pilotSunOffset.clone().normalize()
  let wideShadows = false

  function decorateGround(material) {
    if (groundMaterials.has(material)) return
    groundMaterials.add(material)
    decorate(material, '|pilot-occlusion', shader => {
      // Portal materials invoke their source material's shader hook.
      if (shader.uniforms.pilotOcclusionMap) return
      shader.uniforms.shadowCenter = center
      shader.uniforms.pilotOcclusionMap = {value: texture}
      shader.uniforms.pilotDaylight = daylight
      const varying = 'varying vec2 vPilotGroundXZ;\n'
      shader.vertexShader = varying + shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vPilotGroundXZ = (modelMatrix * vec4(transformed, 1.0)).xz;
      `)
      shader.fragmentShader = varying + `
        uniform sampler2D pilotOcclusionMap;
        uniform vec2 shadowCenter;
        uniform float pilotDaylight;
        float pilotGroundOcclusion(vec2 xz) {
          ${sampling}

        }
      ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
        if (pilotDaylight > 0.0) {
          float contact = pilotGroundOcclusion(vPilotGroundXZ) * pilotDaylight;
          outgoingLight *= 1.0 - contact * vec3(.61, .57, .53);
        }
        #include <opaque_fragment>
      `)
    })
  }

  function decorateCity(material) {
    if (cityMaterials.has(material)) return
    cityMaterials.add(material)
    decorate(material, '|pilot-office-glass-v2', shader => {
      shader.uniforms.pilotDaylight = daylight
      shader.uniforms.facadeEnvironment = facadeEnvironment
      shader.fragmentShader = 'uniform float pilotDaylight;\n' + shader.fragmentShader
        .replace('#include <common>', `#include <common>\n${facadeReflectionShader}`)
        .replace('.34*reflection', '.34*reflection*(1.0-pilotDaylight)')
        .replace('#include <opaque_fragment>', `
          if (pilotDaylight > 0.0 && ((cell >= 12.0 && cell <= 14.0) || (cell >= 43.0 && cell <= 45.0))) {
            vec2 pane = fract(localUv + vec2(0.0, .00001)) * 256.0;
            float halfBay = mod(pane.x - 8.0, 120.0);
            float border = min(min(halfBay - 3.0, 117.0 - halfBay), min(pane.y - 11.0, 218.0 - pane.y));
            border = min(border, min(pane.x - 8.0, 248.0 - pane.x));
            float edge = min(8.0, 256.0 * max(length(derivativesX), length(derivativesY)));
            float glassMask = smoothstep(-edge, 2.0 + edge, border);
            if (glassMask > 0.0) {
              vec3 eye = normalize(vViewPosition);
              vec3 ray = inverseTransformDirection(reflect(-eye, normal), viewMatrix);
              float fresnel = facadeFresnel(normal, eye);
              ray = normalize(ray + vec3(.018, .009, -.013) * (variation - .5));
              vec3 reflected = facadeReflection(ray, 2.7 + variation * 1.5);
              float amount = (.15 + .39 * fresnel) * (.81 + .19 * variation);
              outgoingLight = mix(outgoingLight, reflected, amount * glassMask * pilotDaylight);
            }
          }
          #include <opaque_fragment>
        `)
    })
  }

  function decorateSky(material) {
    material.uniforms.pilotDaylight = daylight
    material.uniforms.pilotHaze = {value: haze}
    material.uniforms.pilotSunDirection = {value: sunDirection}
    material.fragmentShader = `
      uniform float pilotDaylight;
      uniform vec3 pilotHaze, pilotSunDirection;
    ` + material.fragmentShader.replace('vec3 dusk=', `
      if (pilotDaylight > 0.0) {
        vec3 clearSky = mix(pilotHaze, vec3(.11, .32, .56), pow(alt, .62));
        float cloudCover = smoothstep(.52, .79, cloud) * smoothstep(.025, .24, alt);
        clearSky = mix(clearSky, vec3(.90, .92, .93), cloudCover * .78);
        float glare = max(0.0, dot(d, pilotSunDirection));
        clearSky += vec3(1.0, .86, .66) * (.065 * pow(glare, 8.0) + .22 * pow(glare, 60.0)
                     + 1.6 * smoothstep(.99991, .99997, glare));
        color = mix(color, clearSky, pilotDaylight);
      }
      vec3 dusk=`)
  }

  function updateEnvironment(scene, sun, hemi, renderer, player, night) {
    const blend = night || player.rain || player.sunset ? 0 : 1
    if (blend) update(player.x,player.z)
    daylight.value = blend
    facadeEnvironment.value = scene.environment
    hemi.color.copy(skyFill).lerp(pilotSky, blend)
    hemi.groundColor.copy(groundFill).lerp(pilotGround, blend)
    hemi.intensity *= 1 - .30 * blend
    sun.color.lerp(sunlight, blend)
    sun.intensity *= 1 + .16 * blend
    scene.environmentIntensity *= 1 - .16 * blend
    scene.fog.color.lerp(haze, blend)
    scene.fog.density += .00031 * blend

    const needsWideShadows = blend > .5
    if (wideShadows !== needsWideShadows) {
      wideShadows = needsWideShadows
      const extent = wideShadows ? 89 : 62
      const far = wideShadows ? 495 : 350
      Object.assign(sun.shadow.camera, {left: -extent, right: extent, bottom: -extent, top: extent, far})
      sun.shadow.camera.updateProjectionMatrix()
      sun.shadow.normalBias = wideShadows ? .048 : .045
      sun.shadow.radius = wideShadows ? 1.75 : 2
      renderer.shadowMap.needsUpdate = true
    }
    return blend
  }

  return {decorateGround, decorateCity, decorateSky, updateEnvironment}
}
