import * as THREE from 'three';

/**
 * Custom GLSL Atmosphere Fresnel Shader
 * Replicates the atmospheric scattering / rim glow effect from:
 * - jeromeetienne/threex.planets
 * - N3rson/Solar-System-3D
 *
 * Glow intensifies towards the silhouette edge and falls off towards the center.
 */
export const AtmosphereShader = {
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      vNormal = normalize(normalMatrix * normal);
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vPosition = mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,

  fragmentShader: `
    uniform vec3 uColor;
    uniform float uCoefficient;
    uniform float uPower;
    uniform float uIntensity;

    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      vec3 viewDir = normalize(-vPosition);
      // Fresnel effect: rim lighting based on angle between surface normal and camera view
      float fresnel = 1.0 - max(dot(vNormal, viewDir), 0.0);
      float glow = pow(fresnel, uPower) * uIntensity;
      glow = clamp(glow, 0.0, 1.0);

      gl_FragColor = vec4(uColor, glow);
    }
  `,

  outerFragmentShader: `
    uniform vec3 uColor;
    uniform float uPower;
    uniform float uIntensity;

    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      vec3 viewDir = normalize(-vPosition);
      // Atmosphere rim scattering on BackSide
      float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), uPower) * uIntensity;
      intensity = clamp(intensity, 0.0, 1.0);
      gl_FragColor = vec4(uColor, intensity);
    }
  `,
};

/**
 * Creates an outer atmospheric glow ShaderMaterial based on threex.planets.
 */
export function createAtmosphereMaterial(
  color: string | number,
  coefficient = 0.8,
  power = 3.0,
  intensity = 1.5
): THREE.ShaderMaterial {
  const threeColor = new THREE.Color(color);

  return new THREE.ShaderMaterial({
    vertexShader: AtmosphereShader.vertexShader,
    fragmentShader: AtmosphereShader.fragmentShader,
    uniforms: {
      uColor: { value: threeColor },
      uCoefficient: { value: coefficient },
      uPower: { value: power },
      uIntensity: { value: intensity },
    },
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
  });
}

/**
 * Creates an inner atmospheric haze ShaderMaterial for the planet surface.
 */
export function createInnerAtmosphereMaterial(
  color: string | number,
  intensity = 0.65
): THREE.ShaderMaterial {
  const threeColor = new THREE.Color(color);

  return new THREE.ShaderMaterial({
    vertexShader: AtmosphereShader.vertexShader,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec3 vNormal;
      varying vec3 vPosition;

      void main() {
        vec3 viewDir = normalize(-vPosition);
        float rim = 1.0 - max(dot(vNormal, viewDir), 0.0);
        float alpha = pow(rim, 2.5) * uIntensity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    uniforms: {
      uColor: { value: threeColor },
      uIntensity: { value: intensity },
    },
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
    transparent: true,
    depthWrite: false,
  });
}
