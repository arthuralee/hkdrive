import * as T from 'three'
import {facadeReflectionShader} from './survey-material.js'

// The greater distance keeps the tops of tall buildings behind the light's
// near plane. Its direction puts sunlit and shaded faces across the street.
export const pilotSunOffset = new T.Vector3(156, 233, 117)

// Central and Admiralty share an atlas section. Mong Kok has its own.
const studyAreas = [
  {west: -2200, east: 120, south: 2450, north: 3700},
  {west: -800, east: 500, south: -1550, north: -360},
]

const metresPerPixel = 1.5
const padding = 16

function makeOcclusionAtlas(buildings) {
  let height = 0
  const regions = studyAreas.map(area => {
    const width = Math.ceil((area.east - area.west + 2 * padding) / metresPerPixel)
    const rows = Math.ceil((area.north - area.south + 2 * padding) / metresPerPixel)
    const region = {...area, x: area.west - padding, z: area.south - padding, width, rows, row: height}
    height += rows
    return region
  })
  const width = Math.max(...regions.map(region => region.width))
  const pixels = new Uint8Array(width * height)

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
        const index = offset + col
        pixels[index] = Math.max(pixels[index], value)
      }
    }
  }

  for (const {p, h} of buildings) {
    const first = p?.[0]
    if (!first || p.length < 3 || h < 2) continue
    // Keep buildings along the atlas boundaries even if their first vertex lies just outside them.
    const region = regions.find(({west, east, south, north}) =>
      first[0] > west - 220 && first[0] < east + 220 &&
      first[1] > south - 220 && first[1] < north + 220)
    if (!region) continue
    const buildingHeight = h || 12
    const spread = T.MathUtils.clamp(4.6 + buildingHeight * .048, 4.9, 15)
    const strength = T.MathUtils.clamp(152 + buildingHeight * 1.6, 158, 255)
    for (let i = 0; i < p.length; i++) stampEdge(region, p[i], p[(i + 1) % p.length], spread, strength)
  }

  const texture = new T.DataTexture(pixels, width, height, T.RedFormat)
  texture.minFilter = texture.magFilter = T.LinearFilter
  texture.needsUpdate = true

  const literal = value => value.toFixed(3)
  const sampling = regions.map(region => `
    if (xz.x >= ${literal(region.west - 8)} && xz.x <= ${literal(region.east + 8)} &&
        xz.y >= ${literal(region.south - 8)} && xz.y <= ${literal(region.north + 8)}) {
      vec2 uv = (xz - vec2(${literal(region.x)}, ${literal(region.z)})) / ${literal(metresPerPixel)};
      uv.y += ${literal(region.row)};
      vec2 edge = min(xz - vec2(${literal(region.west - 8)}, ${literal(region.south - 8)}),
        vec2(${literal(region.east + 8)}, ${literal(region.north + 8)}) - xz);
      return texture2D(pilotOcclusionMap, uv / vec2(${literal(width)}, ${literal(height)})).r *
        smoothstep(0.0, 14.0, min(edge.x, edge.y));
    }`).join('\n')
  return {texture, sampling}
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
  const {texture, sampling} = makeOcclusionAtlas(buildings)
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
      shader.uniforms.pilotOcclusionMap = {value: texture}
      shader.uniforms.pilotDaylight = daylight
      const varying = 'varying vec2 vPilotGroundXZ;\n'
      shader.vertexShader = varying + shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vPilotGroundXZ = (modelMatrix * vec4(transformed, 1.0)).xz;
      `)
      shader.fragmentShader = varying + `
        uniform sampler2D pilotOcclusionMap;
        uniform float pilotDaylight;
        float pilotGroundOcclusion(vec2 xz) {
          ${sampling}
          return 0.0;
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
          if (pilotDaylight > 0.0 && cell >= 12.0 && cell <= 14.0) {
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
    let blend = 0
    if (!night && !player.rain && !player.sunset) {
      for (const {west, east, south, north} of studyAreas) {
        const dx = Math.max(west - player.x, player.x - east, 0)
        const dz = Math.max(south - player.z, player.z - north, 0)
        blend = Math.max(blend, 1 - T.MathUtils.smoothstep(Math.hypot(dx, dz), 0, 140))
      }
    }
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
