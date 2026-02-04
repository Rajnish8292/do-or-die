
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const VignetteShader = {
  uniforms: {
    tDiffuse: { value: null },
    offset: { value: 1.0 },
    darkness: { value: 1.6 }
  },

  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,

  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float offset;
    uniform float darkness;
    varying vec2 vUv;

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);

      float dist = distance(vUv, vec2(0.5));
      float vignette = smoothstep(offset, offset - 0.5, dist * darkness);

      color.rgb *= vignette;
      gl_FragColor = color;
    }
  `
};

const shaderPass = new ShaderPass(VignetteShader);
export default shaderPass;