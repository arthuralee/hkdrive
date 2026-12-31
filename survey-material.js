import * as T from 'three'

// Use the same low-frequency skyline image as the rest of the scene. Mip
// filtering softens the reflected buildings without another texture or pass.
export const facadeReflectionShader = /* glsl */ `
  uniform sampler2D facadeEnvironment;

  vec3 facadeReflection(vec3 ray, float softness) {
    vec2 uv = equirectUv(ray);
    vec3 skyline = textureLod(facadeEnvironment, uv, softness).rgb;
    vec3 sky = mix(vec3(.62, .73, .80), vec3(.24, .43, .63), smoothstep(.10, .90, ray.y));
    // Bow the reflected street upward only through the curved
    // microfacet normals supplied by the panel, not by camera pitch.
    return mix(skyline * vec3(.81, .91, 1.0), sky, smoothstep(.63, .97, ray.y));
  }

  float facadeFresnel(vec3 normal, vec3 eye) {
    float angle = 1.0 - clamp(abs(dot(normal, eye)), 0.0, 1.0);
    return angle * angle * angle;
  }
`

export function surveyMaterial(map) {
  const material = new T.MeshLambertMaterial({map, side: T.DoubleSide})
  const environment = {value: null}
  const hasEnvironment = {value: 0}

  material.onBeforeRender = (_, scene) => {
    const texture = scene.environment
    hasEnvironment.value = Number(texture?.mapping === T.EquirectangularReflectionMapping)
    environment.value = hasEnvironment.value ? texture : null
  }

  material.onBeforeCompile = shader => {
    shader.uniforms.facadeEnvironment = environment
    shader.uniforms.surveyHasEnvironment = hasEnvironment
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `
        #include <common>
        ${facadeReflectionShader}
        uniform float surveyHasEnvironment;
      `)
      .replace('#include <map_fragment>', `
        #include <map_fragment>
        float surveyDay = 0.0;
        #if NUM_HEMI_LIGHTS > 0
          surveyDay = smoothstep(.25, 1.20, hemisphereLights[0].skyColor.g);
        #endif
        vec3 surveyColor = diffuseColor.rgb;
        // Gently open up the dark mids in the survey's baked illumination.
        diffuseColor.rgb = mix(surveyColor, pow(max(surveyColor, vec3(.0001)), vec3(.82, .83, .84)), surveyDay);
      `)
      .replace('#include <opaque_fragment>', `
        outgoingLight = mix(outgoingLight, diffuseColor.rgb, surveyDay * .24);
        // Recover bright print on the textured survey façades at night.
        // Low-chroma masonry and deep window recesses stay in shade.
        if (surveyDay < .3) {
          float peak = max(surveyColor.r, max(surveyColor.g, surveyColor.b));
          float chroma = peak - min(surveyColor.r, min(surveyColor.g, surveyColor.b));
          float sign = smoothstep(.14,.48,chroma) * smoothstep(.22,.70,peak);
          outgoingLight += surveyColor * (.075 + .64*sign) * (1. - surveyDay/.3);
        }
        float reflectionDay = 0.0;
        #if NUM_DIR_LIGHTS > 0
          reflectionDay = surveyDay * smoothstep(1.15, 2.10, directionalLights[0].color.g);
        #endif
        if (surveyHasEnvironment > 0.0 && reflectionDay > 0.0) {
          vec3 wallNormal = inverseTransformDirection(normal, viewMatrix);
          float lightness = dot(surveyColor, vec3(.2126, .7152, .0722));
          // Restrict the response to cool, darker pixels on upright surfaces.
          // The original photo continues to supply the frames, signs and glass color.
          float cool = (max(surveyColor.b, surveyColor.g) - surveyColor.r) / max(lightness, .06);
          float glass = smoothstep(.05, .27, cool) * smoothstep(.014, .042, lightness)
                     * (1.0 - smoothstep(.16, .33, lightness))
                     * (1.0 - smoothstep(.18, .44, abs(wallNormal.y)));
          if (glass > .01) {
            vec3 eye = normalize(vViewPosition);
            vec3 ray = inverseTransformDirection(reflect(-eye, normal), viewMatrix);
            float fresnel = facadeFresnel(normal, eye);
            vec3 reflected = facadeReflection(ray, 1.15);
            outgoingLight = mix(outgoingLight, reflected, glass * reflectionDay * (.115 + .26 * fresnel));
          }
        }
        #include <opaque_fragment>
      `)
  }
  material.customProgramCacheKey = () => 'survey-facade-reflection-v2'
  return material
}
