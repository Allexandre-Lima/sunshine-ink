/**
 * Tinta: ruído fbm com domain warping. uProgress (rolagem) abre a tinta e revela
 * a tattoo por baixo; o cursor (interpolado) afasta a tinta localmente.
 */
export const inkVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const inkFragment = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uProgress;   // 0 = tinta cobre tudo, 1 = tattoo revelada
uniform vec2  uMouse;      // 0..1, já suavizado em JS
uniform float uMouseForce; // 0..1
uniform vec2  uRes;
uniform vec3  uInk;
uniform int   uOctaves;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 6; i++) {
    if (i >= uOctaves) break;
    v += a * noise(p);
    p = r * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  float t = uTime * 0.06;

  // domain warping: a tinta "escorre" em volutas
  vec2 q = vec2(fbm(p * 2.2 + t), fbm(p * 2.2 - t + 4.7));
  vec2 r = vec2(fbm(p * 2.0 + 3.0 * q + vec2(1.7, 9.2) + t * 1.4),
                fbm(p * 2.0 + 3.0 * q + vec2(8.3, 2.8) - t));
  float n = fbm(p * 1.6 + 2.4 * r);

  // abertura a partir do centro, com borda orgânica
  float d = length(p);
  float reveal = smoothstep(0.0, 1.0, uProgress);
  float field = d * 1.15 - n * 0.55 - reveal * 1.6 + 0.35;

  // cursor afasta a tinta (lerp em JS dá a sensação de fluido)
  vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);
  float md = length(p - m);
  field -= uMouseForce * 0.22 * smoothstep(0.32, 0.0, md + (n - 0.5) * 0.18);

  float edge = 0.035;
  float alpha = smoothstep(-edge, edge, field);

  // brilho úmido na borda da tinta
  float rim = smoothstep(edge * 3.0, 0.0, abs(field)) * 0.18;
  vec3 col = uInk + rim + (n - 0.5) * 0.035;

  gl_FragColor = vec4(col, alpha);
}
`;
