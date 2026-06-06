export const bleedFrag = `
uniform sampler2D textureA;
uniform sampler2D textureB;
uniform float progress;
uniform float time;
varying vec2 vUv;

// Random noise generator
float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

// Value noise
float noise(vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix( mix( random( i + vec2(0.0,0.0) ),
                     random( i + vec2(1.0,0.0) ), u.x),
                mix( random( i + vec2(0.0,1.0) ),
                     random( i + vec2(1.0,1.0) ), u.x), u.y);
}

// fBm noise function returns 0.0 - 1.0
float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p *= 2.0;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = vUv;
  float n = fbm(uv * 3.0 + time * 0.05);
  float edge = smoothstep(progress - 0.15, progress + 0.15, n);
  vec4 colorA = texture2D(textureA, uv);
  vec4 colorB = texture2D(textureB, uv);
  
  vec4 baseColor = mix(colorB, colorA, edge);
  
  // 0.3 opacity black overlay to highlight text
  gl_FragColor = mix(baseColor, vec4(0.0, 0.0, 0.0, 1.0), 0.3);
}
`;
