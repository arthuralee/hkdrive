import * as T from 'three'
import {height} from './elevation.js'
import {compact} from './mobile-profile.js'
import {facadeReflectionShader} from './survey-material.js'

// The greater distance keeps the tops of tall buildings behind the light's
// near plane. Its direction puts sunlit and shaded faces across the street.
export const pilotSunOffset = new T.Vector3(156, 233, 117)

// Round in the light's image plane so a stationary wall still lands on the
// same shadow texels after a camera move, including on a grade.
export function placeSun(sun, anchor, offset) {
  const {camera,mapSize}=sun.shadow
  const right=new T.Vector3(offset.z,0,-offset.x).normalize()
  const up=new T.Vector3().crossVectors(offset,right).normalize()
  const focus=sun.target.position.copy(anchor)
  function snap(axis,pitch) {
    const d=anchor.dot(axis)
    focus.addScaledVector(axis,Math.round(d/pitch)*pitch-d)
  }
  snap(right,(camera.right-camera.left)/mapSize.x)
  snap(up,(camera.top-camera.bottom)/mapSize.y)
  sun.position.copy(focus).add(offset)
}

// Keep a rolling 4 x 4 atlas. Moving one cell replaces only its outer
// row/column. Texture wrapping maintains linear filtering across cell seams.
export function makeOcclusionAtlas(buildings, shops=[], roads=[]) {
  const metresPerPixel = compact ? 2.25 : 1.5
  const tile = compact ? 96 : 160
  const size = metresPerPixel * tile
  const width = tile * 4
  const pixels = new Uint8Array(width * width)
  const cells = new Map(), key = (x,z) => x+z*1000
  // Ground only. Reuse the atlas under elevated carriageways, independent
  // of the direct sun shadow. Keep references to the original polylines.
  function index(b,pad) {
    let l=Infinity,r=-Infinity,t=Infinity,u=-Infinity
    for (const [x,z] of b.p) {
      l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);u=Math.max(u,z)
    }
    for (let x=Math.floor((l-pad)/size);x<=Math.floor((r+pad)/size);x++)
      for (let z=Math.floor((t-pad)/size);z<=Math.floor((u+pad)/size);z++) {
        const k=key(x,z)
        if (!cells.has(k)) cells.set(k,[])
        cells.get(k).push(b)
      }
  }

  for (const b of buildings) if(b.p.length>=3 && !(b.h<2)) index(b,21)
  for (const r of roads) if(r.deck && !r.tunnel && r.y && r.w>0) index(r,r.w/2+6)

  // Bin the existing retail frontages once. Keep work per tile proportional
  // to nearby lights, regardless of how many other districts are loaded.
  const shopCells=new Map()
  for(const shop of shops){
    const {sx,sz}=shop
    if(!Number.isFinite(sx+sz))continue
    for(let i=Math.floor((sx-7)/size);i<=Math.floor((sx+7)/size);i++)
      for(let j=Math.floor((sz-7)/size);j<=Math.floor((sz+7)/size);j++){
        const id=key(i,j)
        if(!shopCells.has(id))shopCells.set(id,[])
        shopCells.get(id).push(shop)
      }
  }

  // Registered once at scene construction, after bridge visibility checks.
  function addFootbridge(p,w,clearance){
    index({p,w,clearance,deck:true},w/2+6)
  }

  function stampEdge(region, a, b, spread, strength, halfWidth=0) {
    const dx = b[0] - a[0], dz = b[1] - a[1]
    const lengthSquared = dx * dx + dz * dz
    if (lengthSquared < .04) return
    const left = Math.max(0, Math.floor((Math.min(a[0], b[0]) - spread - region.x) / metresPerPixel))
    const right = Math.min(region.width - 1, Math.ceil((Math.max(a[0], b[0]) + spread - region.x) / metresPerPixel))
    const bottom = Math.max(0, Math.floor((Math.min(a[1], b[1]) - spread - region.z) / metresPerPixel))
    const top = Math.min(region.rows - 1, Math.ceil((Math.max(a[1], b[1]) + spread - region.z) / metresPerPixel))

    if (left>right || bottom>top) return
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
        const value = Math.round(strength * (halfWidth
          ? T.MathUtils.smoothstep(spread-distance,0,spread-halfWidth*.55)
          : .38 * core + .62 * falloff * falloff))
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
  // The same red channel stores warm light falloff after dark. The two
  // passes never overlap, so night needs neither a texture nor a light per shop.
  let last,lit=false
  function update(x,z,night=false) {
    if(lit!==night){last=undefined;slots.clear();lit=night}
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
      if(night){
        for(const {sx,sz,u0,u1,lobby,token,street} of shopCells.get(key(i,j))||[]){
          const spread=Math.min(6.5,3+(u1-u0)*.42)
          const brightness=lobby?68:(street?143:94)+token%67
          stampEdge(region,[sx-.12,sz],[sx+.12,sz],spread,brightness,1)
        }
        continue
      }
      for(const {p,h,deck,w,y,clearance} of cells.get(key(i,j))||[]){
        if(deck){
          for(let k=1;k<p.length;k++){
            const a=p[k-1],b=p[k],pad=w/2+6
            if(Math.max(a[0],b[0])+pad<region.x||Math.min(a[0],b[0])-pad>region.x+size||
               Math.max(a[1],b[1])+pad<region.z||Math.min(a[1],b[1])-pad>region.z+size)continue
            const gap=clearance??((y[k-1]+y[k])/2-height((a[0]+b[0])/2,(a[1]+b[1])/2))
            const weight=T.MathUtils.smoothstep(gap,1,4)*(1-T.MathUtils.smoothstep(gap,7,26))
            if(weight>0)stampEdge(region,a,b,pad,(clearance?125:175)*weight,w/2)
          }
          continue
        }
        const spread=T.MathUtils.clamp(6+(h||12)*.16,6,20)
        const strength=T.MathUtils.clamp(152+(h||12)*1.6,158,255)
        for(let k=0;k<p.length;k++)stampEdge(region,p[k],p[(k+1)%p.length],spread,strength)
      }
    }
    texture.needsUpdate=true
  }
  const sampling=`vec2 d=abs(xz-shadowCenter);
    float strength=1.-smoothstep(${(size*1.42).toFixed(2)},${(size*2-2).toFixed(2)},max(d.x,d.y));
    return strength*texture2D(pilotOcclusionMap,xz/${(size*4).toFixed(1)}).r;`
  return {texture,center,update,sampling,addFootbridge}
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

export function createPilotLighting(buildings,retail,roads) {
  const shops=[]
  if(retail)for(const faces of retail.edges.values())for(const [,bays] of faces)shops.push(...bays)
  const shopLights={value:0}
  const {texture, center, update, sampling, addFootbridge} = makeOcclusionAtlas(buildings,shops,roads)
  const groundShade = {value: 0}
  const daylight = {value: 0}
  const facadeEnvironment = {value: null}
  const groundMaterials = new WeakSet()
  const cityMaterials = new WeakSet()
  const skyFill = new T.Color(0xf1f6ff)
  const groundFill = new T.Color(0xc8c1bc)
  const pilotSky = new T.Color(0xd3e6ff)
  const pilotGround = new T.Color(0x969290)
  const sunlight = new T.Color(0xfff0dd)
  const haze = new T.Color(0xc4d5e2)
  const sunDirection = pilotSunOffset.clone().normalize()
  let wideShadows = false

  function decorateGround(material, paving=false) {
    if (groundMaterials.has(material)) return
    groundMaterials.add(material)
    decorate(material, paving?'|shop-pavers':'|pilot-occlusion', shader => {
      // Portal materials invoke their source material's shader hook.
      if (shader.uniforms.pilotOcclusionMap) return
      shader.uniforms.shopLights=shopLights
      shader.uniforms.shadowCenter = center
      shader.uniforms.pilotOcclusionMap = {value: texture}
      shader.uniforms.pilotDaylight = groundShade
      const varying = 'varying vec2 vPilotGroundXZ;\n'
      shader.vertexShader = varying + shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vPilotGroundXZ = (modelMatrix * vec4(transformed, 1.0)).xz;
      `)
      if(paving)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>', `
        #include <map_fragment>
        // Brick paving in Sham Shui Po, cooler stone courses on the island.
        // Align joints to the street and filter away subpixel seams.
        vec2 p = vPilotGroundXZ;
        bool market = p.y < 0.;
        vec2 origin = market ? vec2(-608.,-2056.) : (p.x>0. ? vec2(1171.,3386.) : vec2(-1979.,2805.));
        vec2 axis = market ? vec2(.7714,.6364) : (p.x>0. ? vec2(.929,-.370) : vec2(.805,.593));
        vec2 q = vec2(dot(p-origin,axis),dot(p-origin,vec2(-axis.y,axis.x)));
        vec2 limits = vec2(105.,market?17.:29.);
        float mask = 1.-smoothstep(0.,8.,max(abs(q.x)-limits.x,abs(q.y)-limits.y));
        if(mask>0.){
          vec2 grid = q/(market?vec2(.24,.12):vec2(.56,.28));
          vec2 aa = max(fwidth(grid),vec2(.003));
          grid.x += .5*mod(floor(grid.y),2.);
          vec2 tileEdge = abs(fract(grid+.5)-.5);
          vec2 grout = 1.-smoothstep(vec2(0.),aa+vec2(.025,.05),tileEdge);
          float joint = max(grout.x,grout.y);
          float grit = fract(sin(dot(floor(grid),vec2(12.9898,78.233)))*43758.54);
          float weight = 1.-smoothstep(.15,.8,max(aa.x,aa.y));
          vec3 paving = market?vec3(.83,.56,.49):vec3(.73,.77,.80);
          diffuseColor.rgb *= mix(vec3(1.),paving*(1.+weight*(.23*(grit-.5)-.31*joint)),mask);
        }
      `)
      // Trace a reflected shop-height ray into the same night light field.
      // Roughness perturbs the hit instead of mirroring every shop exactly.
      const wetShop=shader.uniforms.roadSkyline?`
        if(roadWetness>.001){
          vec2 reach=-eye.xz*min(38.,(2.65+1.35*(grain.r-.5))/max(abs(eye.y),.045));
          float hit=pilotGroundOcclusion(vPilotGroundXZ+reach+.48*(grain.gr-.5));
          outgoingLight+=vec3(.65,.51,.36)*hit*grazing*(.16+1.3*weathering)*roadWetness;
        }`:''
      shader.fragmentShader = varying + `
        uniform sampler2D pilotOcclusionMap;
        uniform float shopLights;
        uniform vec2 shadowCenter;
        uniform float pilotDaylight;
        float pilotGroundOcclusion(vec2 xz) {
          ${sampling}

        }
      ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
        if (pilotDaylight > 0.0) {
          float contact = pilotGroundOcclusion(vPilotGroundXZ) * pilotDaylight;
          // Contact is strongest in shade. Leave sunlit kerbs readable.
          outgoingLight -= contact * (vec3(.83,.76,.65)*reflectedLight.indirectDiffuse
                                  + vec3(.45,.43,.40)*reflectedLight.directDiffuse);
        } else if(shopLights>0.) {
          ${wetShop}
          outgoingLight += vec3(.29,.17,.082)*pilotGroundOcclusion(vPilotGroundXZ)*shopLights;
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
          // Lower floors have less sky exposure. Keep direct sunlight and
          // shop emissions intact, only attenuate reflected skylight.
          if ((cell >= 1.0 && cell <= 17.0) || photo) {
            outgoingLight -= reflectedLight.indirectDiffuse * (.38 * (1. - smoothstep(0., 6., vMapUv.y)));
          }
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
              vec3 reflected = facadeReflection(ray, .65 + variation * 1.05);
              float amount = (.38 + .48 * fresnel) * (.75 + .25 * variation);
              outgoingLight = mix(outgoingLight, reflected, amount * glassMask * pilotDaylight);
            }
          }
          if (pilotDaylight > 0. && (shopDisplay || (cell >= 64. && cell < 82.))) {
            vec3 eye=normalize(vViewPosition);
            vec3 ray=inverseTransformDirection(reflect(-eye, normal),viewMatrix);
            vec2 edgeUV=abs(fract(localUv)-.5);
            float glazing=1.-smoothstep(.43,.498,max(edgeUV.x,edgeUV.y));
            float shine=.105+.36*facadeFresnel(normal,eye);
            outgoingLight=mix(outgoingLight,facadeReflection(ray,1.4),shine*glazing);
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
        vec3 clearSky = mix(pilotHaze, vec3(.048, .22, .52), pow(alt, .48));
        float cloudCover = smoothstep(.49, .78, cloud) * smoothstep(.025, .24, alt);
        clearSky = mix(clearSky, vec3(.80, .85, .91) + .20 * cloudCover, cloudCover * .9);
        float glare = max(0.0, dot(d, pilotSunDirection));
        clearSky += vec3(1.0, .86, .66) * (.065 * pow(glare, 8.0) + .22 * pow(glare, 60.0)
                     + 1.6 * smoothstep(.99991, .99997, glare));
        // Restrict the panorama to the cloud band, keeping the actual
        // city silhouette, sun and skyline in their geographic positions.
        float azimuth=atan(d.z,d.x)*.159154943+.5;
        // Mirror at the azimuth seam. Collapse longitudes into a
        // uniform zenith, avoiding a pinched texture at the pole.
        vec2 cloudUv=vec2(1.-abs(2.*azimuth-1.),.04+1.42*asin(alt));
        vec3 clouds=texture2D(firmament,cloudUv).rgb;
        clouds=mix(clouds,vec3(.074,.205,.426),smoothstep(.74,1.22,cloudUv.y));
        vec3 daylightSky=mix(vec3(.75,.82,.90),clouds,smoothstep(.0,.14,alt));
        daylightSky+=vec3(1.,.88,.68)*(.16*pow(glare,12.)+.46*pow(glare,110.));
        color=mix(color,mix(clearSky,daylightSky,hasSky?.92:0.),pilotDaylight);
      }
      vec3 dusk=`)
  }

  function updateEnvironment(scene, sun, hemi, renderer, player, night) {
    const blend = night || player.rain || player.sunset ? 0 : 1
    shopLights.value = night && shops.length ? 1 : 0
    groundShade.value = night ? 0 : blend || (player.rain ? .82 : .68)
    if (groundShade.value || shopLights.value) update(player.x,player.z,!!shopLights.value)
    daylight.value = blend
    facadeEnvironment.value = scene.environment
    hemi.color.copy(skyFill).lerp(pilotSky, blend)
    hemi.groundColor.copy(groundFill).lerp(pilotGround, blend)
    hemi.intensity *= 1 - .24 * blend
    sun.color.lerp(sunlight, blend)
    sun.intensity *= 1 + .40 * blend
    scene.environmentIntensity *= 1 - .16 * blend
    scene.fog.color.lerp(haze, blend)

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

  return {addFootbridge, decorateGround, decorateCity, decorateSky, updateEnvironment}
}
