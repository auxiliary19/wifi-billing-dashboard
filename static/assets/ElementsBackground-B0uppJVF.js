import{r as t,j as b}from"./index-CSieyLX5.js";const M=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="UTF-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1.0">\r
<title>Elemental Marks — 水・雷・炎</title>\r
<link rel="preconnect" href="https://fonts.googleapis.com">\r
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">\r
<style>\r
  :root {\r
    --bg: #060708;\r
    --line: rgba(255,255,255,.07);\r
    --ink: #e8e4dc;\r
    --dim: rgba(232,228,220,.42);\r
    --faint: rgba(232,228,220,.22);\r
    --water: #6cd3ff;\r
    --bolt: #aab4ff;\r
    --fire: #ff9d6b;\r
  }\r
  * { margin: 0; padding: 0; box-sizing: border-box; }\r
  html, body { height: 100%; }\r
  body {\r
    background: var(--bg);\r
    color: var(--ink);\r
    font-family: "JetBrains Mono", monospace;\r
    overflow: hidden;\r
  }\r
  header {\r
    position: fixed; inset: 0 0 auto 0; z-index: 10;\r
    display: flex; justify-content: space-between; align-items: baseline;\r
    padding: 18px 22px;\r
    pointer-events: none;\r
    mix-blend-mode: screen;\r
  }\r
  header .brand {\r
    font-family: "Inter", "Hiragino Sans", sans-serif; font-weight: 500;\r
    font-size: 15px; letter-spacing: normal; text-transform: uppercase;\r
  }\r
  header .brand em { font-style: normal; color: var(--dim); margin-left: .8em; letter-spacing: normal; }\r
\r
  main { display: flex; height: 100dvh; }\r
  .panel {\r
    position: relative; flex: 1 1 0; min-width: 0;\r
    transition: flex .7s cubic-bezier(.22,1,.36,1);\r
    border-left: 1px solid var(--line);\r
    opacity: 0; transform: translateY(14px);\r
    animation: reveal 1.1s cubic-bezier(.22,1,.36,1) forwards;\r
  }\r
  .panel:first-child { border-left: 0; }\r
  .panel:nth-child(1) { animation-delay: .05s; }\r
  .panel:nth-child(2) { animation-delay: .18s; }\r
  .panel:nth-child(3) { animation-delay: .31s; }\r
  @keyframes reveal { to { opacity: 1; transform: none; } }\r
  @media (hover:hover) and (min-width: 761px) {\r
    .panel:hover { flex: 1.4 1 0; }\r
  }\r
  .panel canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }\r
\r
  .info {\r
    position: absolute; left: 22px; bottom: 20px; z-index: 5;\r
    pointer-events: none;\r
  }\r
  .info .romaji {\r
    font-size: 10px; letter-spacing: normal; color: var(--faint);\r
    margin-bottom: 10px; text-transform: uppercase;\r
  }\r
  .info h2 {\r
    font-family: "Inter", "Hiragino Sans", sans-serif; font-weight: 500;\r
    font-size: clamp(20px, 2.2vw, 30px); letter-spacing: normal;\r
    color: var(--ink);\r
  }\r
  .info .tech {\r
    margin-top: 8px; font-size: 10px; letter-spacing: normal;\r
    color: var(--dim); max-width: 30ch; line-height: 1.7;\r
  }\r
  .kanji {\r
    position: absolute; top: 46px; right: 18px; z-index: 5;\r
    font-family: "Inter", "Hiragino Sans", "Yu Gothic", sans-serif; font-weight: 800;\r
    font-size: clamp(64px, 8vw, 120px); line-height: 1;\r
    color: transparent;\r
    -webkit-text-stroke: 1px var(--accent, rgba(255,255,255,.25));\r
    opacity: .55; pointer-events: none;\r
    transition: opacity .5s, color .5s;\r
  }\r
  .panel:hover .kanji { opacity: .95; color: var(--accent); -webkit-text-stroke: 0; text-shadow: 0 0 34px var(--accent); }\r
  .panel[data-fx="water"]     { --accent: var(--water); }\r
  .panel[data-fx="lightning"] { --accent: var(--bolt); }\r
  .panel[data-fx="fire"]      { --accent: var(--fire); }\r
\r
  .hint {\r
    position: fixed; bottom: 18px; right: 22px;\r
    z-index: 10; font-size: 9px; letter-spacing: normal; color: var(--faint);\r
    text-transform: uppercase; pointer-events: none; white-space: nowrap;\r
    animation: pulse 4s ease-in-out infinite;\r
  }\r
  @keyframes pulse { 50% { opacity: .35; } }\r
\r
  .fail {\r
    position: absolute; inset: 0; display: none; place-items: center;\r
    font-size: 11px; letter-spacing: normal; color: var(--dim); text-align: center;\r
  }\r
\r
  @media (max-width: 760px) {\r
    body { overflow-y: auto; }\r
    main { flex-direction: column; height: auto; }\r
    .panel { height: 72dvh; border-left: 0; border-top: 1px solid var(--line); }\r
    .hint { display: none; }\r
  }\r
  @media (prefers-reduced-motion: reduce) {\r
    .panel { animation-duration: .01s; }\r
    .hint { animation: none; }\r
  }\r
</style>\r
</head>\r
<body>\r
\r
<header>\r
  <div class="brand">Elemental Marks<em>水 雷 炎</em></div>\r
</header>\r
\r
<main>\r
  <section class="panel" data-fx="water">\r
    <canvas></canvas>\r
    <div class="kanji">水</div>\r
    <div class="info">\r
      <div class="romaji">Sui — Water</div>\r
      <h2>OpenAI</h2>\r
      <p class="tech">ping-pong wave equation · gradient refraction of the mark</p>\r
    </div>\r
    <div class="fail">WEBGL2 FLOAT BUFFERS UNAVAILABLE</div>\r
  </section>\r
\r
  <section class="panel" data-fx="lightning">\r
    <canvas></canvas>\r
    <div class="kanji">雷</div>\r
    <div class="info">\r
      <div class="romaji">Rai — Lightning</div>\r
      <h2>Anthropic</h2>\r
      <p class="tech">contour distance field · fBm zigzag arcs crawling the outline</p>\r
    </div>\r
    <div class="fail">WEBGL2 UNAVAILABLE</div>\r
  </section>\r
\r
  <section class="panel" data-fx="fire">\r
    <canvas></canvas>\r
    <div class="kanji">炎</div>\r
    <div class="info">\r
      <div class="romaji">En — Flame</div>\r
      <h2>Claude</h2>\r
      <p class="tech">noise ribbons licking upward from the edge · rising embers</p>\r
    </div>\r
    <div class="fail">WEBGL2 UNAVAILABLE</div>\r
  </section>\r
</main>\r
\r
<div class="hint">move — 触れてみて — press</div>\r
\r
<script>\r
'use strict';\r
\r
/* ---------------- logo paths (simple-icons, viewBox 0 0 24 24) ---------------- */\r
const LOGO_PATHS = {\r
  openai: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",\r
  anthropic: "M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z",\r
  claude: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"\r
};\r
\r
/* ---------------- rasterize -> SDF (chamfer) + edge point extraction ---------------- */\r
const SDF_SIZE = 512;\r
const SDF_SPREAD = 128;          // px each side of the edge\r
const D_RANGE = SDF_SPREAD * 2 / SDF_SIZE; // decoded sdf span in mask-uv units\r
\r
function rasterizeLogo(pathStr) {\r
  const c = document.createElement('canvas');\r
  c.width = c.height = SDF_SIZE;\r
  const ctx = c.getContext('2d');\r
  const box = SDF_SIZE * 0.60;\r
  const s = box / 24;\r
  const off = (SDF_SIZE - box) / 2;\r
  ctx.setTransform(s, 0, 0, s, off, off);\r
  ctx.fillStyle = '#fff';\r
  ctx.fill(new Path2D(pathStr));\r
  return ctx.getImageData(0, 0, SDF_SIZE, SDF_SIZE);\r
}\r
\r
function chamfer(d, w, h) {\r
  const D1 = 1, D2 = Math.SQRT2;\r
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {\r
    const i = y * w + x; let v = d[i];\r
    if (x > 0) v = Math.min(v, d[i - 1] + D1);\r
    if (y > 0) {\r
      v = Math.min(v, d[i - w] + D1);\r
      if (x > 0) v = Math.min(v, d[i - w - 1] + D2);\r
      if (x < w - 1) v = Math.min(v, d[i - w + 1] + D2);\r
    }\r
    d[i] = v;\r
  }\r
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {\r
    const i = y * w + x; let v = d[i];\r
    if (x < w - 1) v = Math.min(v, d[i + 1] + D1);\r
    if (y < h - 1) {\r
      v = Math.min(v, d[i + w] + D1);\r
      if (x < w - 1) v = Math.min(v, d[i + w + 1] + D2);\r
      if (x > 0) v = Math.min(v, d[i + w - 1] + D2);\r
    }\r
    d[i] = v;\r
  }\r
}\r
\r
function buildSDF(img) {\r
  const n = SDF_SIZE * SDF_SIZE;\r
  const dOut = new Float32Array(n), dIn = new Float32Array(n);\r
  for (let i = 0; i < n; i++) {\r
    const inside = img.data[i * 4 + 3] > 127;\r
    dOut[i] = inside ? 0 : 1e9;\r
    dIn[i]  = inside ? 1e9 : 0;\r
  }\r
  chamfer(dOut, SDF_SIZE, SDF_SIZE);\r
  chamfer(dIn, SDF_SIZE, SDF_SIZE);\r
  const enc = new Uint8Array(n);\r
  for (let i = 0; i < n; i++) {\r
    const d = dOut[i] - dIn[i]; // + outside, - inside\r
    enc[i] = Math.max(0, Math.min(255, Math.round((0.5 + 0.5 * d / SDF_SPREAD) * 255)));\r
  }\r
  return enc;\r
}\r
\r
/* contour pixels + outward normals, in y-up mask uv */\r
function edgePoints(img) {\r
  const S = SDF_SIZE, pts = [];\r
  const a = (x, y) => img.data[(y * S + x) * 4 + 3] > 127;\r
  for (let y = 1; y < S - 1; y++) {\r
    for (let x = 1; x < S - 1; x++) {\r
      if (!a(x, y)) continue;\r
      const l = a(x - 1, y), r = a(x + 1, y), u = a(x, y - 1), dn = a(x, y + 1);\r
      if (l && r && u && dn) continue;\r
      const gx = (r ? 1 : 0) - (l ? 1 : 0);\r
      const gy = (dn ? 1 : 0) - (u ? 1 : 0);\r
      let nx = -gx, ny = gy;                 // outward, y flipped to y-up\r
      const len = Math.hypot(nx, ny);\r
      if (!len) { nx = 0; ny = 1; } else { nx /= len; ny /= len; }\r
      pts.push((x + 0.5) / S, 1 - (y + 0.5) / S, nx, ny);\r
    }\r
  }\r
  return pts;\r
}\r
\r
function makeParticleData(pts, count) {\r
  const data = new Float32Array(count * 5);\r
  const nPts = pts.length / 4;\r
  for (let i = 0; i < count; i++) {\r
    const j = (Math.random() * nPts) | 0;\r
    data[i * 5]     = pts[j * 4];\r
    data[i * 5 + 1] = pts[j * 4 + 1];\r
    data[i * 5 + 2] = pts[j * 4 + 2];\r
    data[i * 5 + 3] = pts[j * 4 + 3];\r
    data[i * 5 + 4] = Math.random() * 100 + i * 0.618;\r
  }\r
  return data;\r
}\r
\r
/* ---------------- shaders ---------------- */\r
const VERT = \`#version 300 es\r
out vec2 vUv;\r
void main(){\r
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));\r
  vUv = p;\r
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);\r
}\`;\r
\r
const GLSL_COMMON = \`\r
precision highp float;\r
uniform sampler2D uSDF;\r
uniform float uTime;\r
uniform float uAspect;\r
uniform vec2  uScale;\r
uniform vec2  uShift;\r
uniform vec3  uPointer; // uv.xy, active\r
in vec2 vUv;\r
out vec4 frag;\r
\r
float hash21(vec2 p){\r
  p = fract(p * vec2(123.34, 456.21));\r
  p += dot(p, p + 45.32);\r
  return fract(p.x * p.y);\r
}\r
float vnoise(vec2 p){\r
  vec2 i = floor(p), f = fract(p);\r
  f = f * f * (3.0 - 2.0 * f);\r
  float a = hash21(i), b = hash21(i + vec2(1,0));\r
  float c = hash21(i + vec2(0,1)), d = hash21(i + vec2(1,1));\r
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);\r
}\r
float fbm(vec2 p){\r
  float v = 0.0, a = 0.5;\r
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);\r
  for (int i = 0; i < 5; i++){ v += a * vnoise(p); p = r * p * 2.03; a *= 0.5; }\r
  return v;\r
}\r
/* signed distance in mask-uv units; extended analytically past the texture\r
   border so out-of-range samples keep growing instead of clamping (kills\r
   the rectangular clamp artifacts) */\r
float sdf(vec2 uv){\r
  vec2 m = 0.5 + (uv - 0.5 - uShift) * uScale;\r
  vec2 mc = clamp(m, 0.0, 1.0);\r
  float d = (texture(uSDF, vec2(mc.x, 1.0 - mc.y)).r - 0.5) * \${D_RANGE.toFixed(4)};\r
  return d + length(m - mc);\r
}\r
float edgeFade(vec2 uv){\r
  return smoothstep(0.0, 0.05, uv.x) * smoothstep(1.0, 0.95, uv.x)\r
       * smoothstep(0.0, 0.05, uv.y) * smoothstep(1.0, 0.95, uv.y);\r
}\r
\`;\r
\r
/* water simulation step (ping-pong, r = h, g = h_prev) */\r
const FRAG_SIM = \`#version 300 es\r
precision highp float;\r
uniform sampler2D uState;\r
uniform vec2 uTexel;\r
uniform vec3 uDrop; // sim-uv.xy, strength\r
in vec2 vUv;\r
out vec4 frag;\r
void main(){\r
  vec2 s = texture(uState, vUv).rg;\r
  float l = texture(uState, vUv - vec2(uTexel.x, 0.0)).r;\r
  float r = texture(uState, vUv + vec2(uTexel.x, 0.0)).r;\r
  float u = texture(uState, vUv + vec2(0.0, uTexel.y)).r;\r
  float d = texture(uState, vUv - vec2(0.0, uTexel.y)).r;\r
  float next = (l + r + u + d) * 0.5 - s.g;\r
  next *= 0.984;\r
  if (uDrop.z != 0.0){\r
    float dd = distance(vUv, uDrop.xy);\r
    next += uDrop.z * exp(-dd * dd * 3800.0);\r
  }\r
  frag = vec4(next, s.r, 0.0, 1.0);\r
}\`;\r
\r
const FRAG_WATER = \`#version 300 es\r
\${GLSL_COMMON}\r
uniform sampler2D uState;\r
uniform vec2 uSimTexel;\r
/* cover-map panel uv into the square sim so rings stay circular on screen */\r
vec2 simUV(vec2 uv){\r
  return 0.5 + (uv - 0.5) * vec2(uAspect, 1.0) / max(uAspect, 1.0);\r
}\r
void main(){\r
  vec2 suv = simUV(vUv);\r
  float h  = texture(uState, suv).r;\r
  float hx = texture(uState, suv + vec2(uSimTexel.x, 0.0)).r - texture(uState, suv - vec2(uSimTexel.x, 0.0)).r;\r
  float hy = texture(uState, suv + vec2(0.0, uSimTexel.y)).r - texture(uState, suv - vec2(0.0, uSimTexel.y)).r;\r
  vec2 grad = vec2(hx, hy);\r
  vec3 nrm = normalize(vec3(-grad * 30.0, 1.0));\r
\r
  vec2 ruv = vUv + grad * 0.22;          // refracted lookup\r
  float d  = sdf(ruv);\r
\r
  // deep water base\r
  vec3 col = mix(vec3(0.006, 0.030, 0.055), vec3(0.012, 0.078, 0.125), vUv.y * 0.8 + h * 0.25);\r
  col += vec3(0.02, 0.10, 0.13) * fbm(vUv * vec2(uAspect, 1.0) * 3.0 + uTime * 0.05) * 0.3;\r
\r
  // the mark, seen through the surface\r
  float logo = smoothstep(0.005, -0.005, d);\r
  float glow = exp(-max(d, 0.0) / 0.09) * 0.26;\r
  vec3 markCol = mix(vec3(0.55, 0.92, 1.0), vec3(0.95, 1.0, 1.0), logo * 0.6);\r
  col += markCol * (logo * 0.92 + glow);\r
\r
  // ripple shading: crests bright, troughs barely darker\r
  col += vec3(0.09, 0.30, 0.40) * clamp(h * 1.8, -0.06, 1.0);\r
  col += vec3(0.25, 0.55, 0.65) * pow(clamp(h * 2.6, 0.0, 1.0), 2.0) * 0.5;\r
\r
  // specular glint\r
  vec3 L = normalize(vec3(-0.35, 0.55, 0.75));\r
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));\r
  float spec = pow(max(dot(nrm, H), 0.0), 150.0);\r
  col += spec * vec3(0.65, 0.9, 1.0) * 0.9;\r
\r
  col *= 0.35 + 0.65 * edgeFade(vUv);\r
  col += (hash21(vUv * 617.0 + uTime) - 0.5) / 128.0;\r
  frag = vec4(col, 1.0);\r
}\`;\r
\r
const FRAG_LIGHTNING = \`#version 300 es\r
\${GLSL_COMMON}\r
void main(){\r
  float t = uTime;\r
  float d = sdf(vUv);\r
  vec2 pp = vUv * vec2(uAspect, 1.0);\r
\r
  // storm backdrop\r
  vec3 col = vec3(0.010, 0.011, 0.024);\r
  col += vec3(0.035, 0.04, 0.075) * fbm(pp * 2.2 + vec2(t * 0.04, t * 0.01));\r
\r
  // occasional sheet flash\r
  float slot = floor(t * 0.45);\r
  float ph   = fract(t * 0.45);\r
  float big  = step(0.68, hash21(vec2(slot, 3.7))) * exp(-ph * 16.0);\r
\r
  // the mark: dark slate body, lit by flashes\r
  float inside = smoothstep(0.005, -0.005, d);\r
  vec3 body = vec3(0.055, 0.06, 0.10) + big * vec3(0.55, 0.58, 0.85);\r
  col = mix(col, body, inside);\r
  float rim = exp(-abs(d) / 0.012) * 0.5;\r
  col += rim * vec3(0.35, 0.4, 0.8);\r
\r
  // pointer draws the storm closer\r
  vec2 dp = (vUv - uPointer.xy) * vec2(uAspect, 1.0);\r
  float pb = 1.0 + 2.4 * uPointer.z * exp(-dot(dp, dp) * 34.0);\r
\r
  // fBm zigzag arcs crawling the contour\r
  float fade = edgeFade(vUv);\r
  for (int i = 0; i < 3; i++){\r
    float fi = float(i);\r
    float n  = fbm(pp * mix(3.0, 8.0, fi / 2.0) + vec2(t * (1.2 + fi * 0.9), fi * 19.3)) - 0.5;\r
    float e  = abs(d + n * 0.11);\r
    float fl = hash21(vec2(floor(t * (6.0 + fi * 3.0)), fi));\r
    fl = mix(0.15, 1.0, smoothstep(0.25, 0.95, fl));\r
    float bolt = pow(0.0042 * pb / (e + 0.0022), 1.35) * fl;\r
    bolt = min(bolt, 6.0);\r
    col += bolt * mix(vec3(0.38, 0.42, 1.0), vec3(0.92, 0.9, 1.0), fi / 2.0) * fade;\r
  }\r
  // tight white core arc\r
  float n0 = fbm(pp * 5.0 + vec2(t * 2.4, 7.7)) - 0.5;\r
  float e0 = abs(d + n0 * 0.10);\r
  float corefl = mix(0.25, 1.15, hash21(vec2(floor(t * 9.0), 11.0)));\r
  col += min(pow(0.0026 * pb / (e0 + 0.0016), 1.6), 8.0) * corefl * vec3(1.0) * fade;\r
\r
  col += big * vec3(0.30, 0.32, 0.55) * (0.25 + 0.75 * inside);\r
  col = col / (1.0 + col * 0.18);\r
  col *= 0.4 + 0.6 * edgeFade(vUv);\r
  col += (hash21(vUv * 431.0 + uTime) - 0.5) / 128.0;\r
  frag = vec4(col, 1.0);\r
}\`;\r
\r
const FRAG_FIRE = \`#version 300 es\r
\${GLSL_COMMON}\r
uniform float uWind;\r
\r
vec3 fireRamp(float x){\r
  x = clamp(x, 0.0, 1.0);\r
  vec3 c = mix(vec3(0.0), vec3(0.45, 0.06, 0.02), smoothstep(0.02, 0.30, x));\r
  c = mix(c, vec3(0.95, 0.34, 0.08), smoothstep(0.28, 0.55, x));\r
  c = mix(c, vec3(1.0, 0.68, 0.22), smoothstep(0.52, 0.78, x));\r
  c = mix(c, vec3(1.0, 0.97, 0.88), smoothstep(0.78, 0.97, x));\r
  return c;\r
}\r
\r
void main(){\r
  float t = uTime;\r
  float d0 = sdf(vUv);\r
  vec2 pp = vUv * vec2(uAspect, 1.0);\r
\r
  // which way is "up and away" from the mark (wide epsilon: the gradient\r
  // creases on the medial axis between rays and narrow sampling bands there)\r
  float e = 0.012;\r
  vec2 g = vec2(sdf(vUv + vec2(e, 0.0)) - sdf(vUv - vec2(e, 0.0)),\r
                sdf(vUv + vec2(0.0, e)) - sdf(vUv - vec2(0.0, e)));\r
  float upw = smoothstep(-0.2, 0.9, normalize(g + 1e-5).y);\r
\r
  // pointer stokes the flame\r
  vec2 dp = (vUv - uPointer.xy) * vec2(uAspect, 1.0);\r
  float stoke = uPointer.z * exp(-dot(dp, dp) * 26.0);\r
\r
  // thin tongues: x-squashed scrolling fBm, advected progressively with\r
  // height so flames stay attached at the edge and lick upward\r
  float n1 = fbm(vec2(pp.x * 12.0,        pp.y * 3.0  - t * 2.1));\r
  float n2 = fbm(vec2(pp.x * 6.0 + 41.3,  pp.y * 1.7  - t * 1.25));\r
  float d0f = d0 + (hash21(vUv * 771.0 + t * 1.3) - 0.5) * 0.004;\r
  float rise = max(0.0, n1 * 1.15 + n2 * 0.65 - 0.5) * 1.3;  // many columns ~0, few run hot\r
  float adv  = smoothstep(-0.03, 0.22, d0f);     // 0 at the edge, grows above\r
  float lick = 0.30 * (1.0 + stoke * 0.8);\r
  vec2 offs = vec2((n2 - 0.5) * 0.05 + uWind * 0.05, -rise * lick * adv);\r
  float df = sdf(vUv + offs);\r
  df += (hash21(vUv * 997.0 + uTime) - 0.5) * 0.004;  // dither the 8-bit field\r
\r
  float heat = clamp(1.0 - df / 0.07, 0.0, 1.0);\r
  heat *= mix(0.1, 1.0, upw);\r
  heat *= 1.0 - 0.45 * smoothstep(0.08, 0.26, d0f);  // gentle thinning with height\r
  float tongue = smoothstep(0.25, 0.70, heat);   // sharp separated licks\r
  float body   = pow(heat, 2.2) * 0.45;          // faint haze beneath them\r
  float f = max(tongue, body) * (0.95 + 0.25 * stoke);\r
\r
  vec3 col = vec3(0.012, 0.006, 0.004);\r
  col += fireRamp(f * (1.05 - 0.4 * smoothstep(0.02, 0.25, d0)));  // white base, orange tips\r
\r
  // white-hot mark with a warm halo, like paper mid-combustion\r
  float inside = smoothstep(0.004, -0.004, d0);\r
  float core   = smoothstep(0.0, -0.02, d0);\r
  vec3 markCol = mix(vec3(1.0, 0.92, 0.78), vec3(1.0, 1.0, 0.98), core);\r
  col = mix(col, markCol, inside);\r
  col += exp(-max(d0, 0.0) / 0.035) * vec3(1.0, 0.55, 0.22) * 0.35 * (1.0 - inside * 0.9);\r
  col += exp(-max(d0, 0.0) / 0.12)  * vec3(0.55, 0.14, 0.03) * 0.35 * (0.6 + 0.4 * n2);\r
\r
  col = col / (1.0 + col * 0.12);\r
  col *= 0.35 + 0.65 * edgeFade(vUv);\r
  col += (hash21(vUv * 523.0 + uTime) - 0.5) / 128.0;\r
  frag = vec4(col, 1.0);\r
}\`;\r
\r
/* ---------------- particles: stateless GPU point sprites off the contour ---------------- */\r
const PART_VERT = \`#version 300 es\r
precision highp float;\r
layout(location=0) in vec2 aPos;    // spawn point, y-up mask uv\r
layout(location=1) in vec2 aNorm;   // outward contour normal\r
layout(location=2) in float aSeed;\r
uniform float uTime;\r
uniform vec2  uScale;\r
uniform vec2  uShift;\r
uniform float uDpr;\r
uniform float uWind;\r
uniform vec4  uCfgA;  // travel, lifeMin, lifeMax, alongNormal\r
uniform vec4  uCfgB;  // wiggle, sizeMin, sizeMax, sparse\r
out float vFade;\r
out float vMixC;\r
float h1(float n){ return fract(sin(n) * 43758.5453); }\r
void main(){\r
  float hs   = h1(aSeed * 1.31);\r
  float life = mix(uCfgA.y, uCfgA.z, hs);\r
  float tt   = uTime / life + aSeed * 13.7;\r
  float ph   = fract(tt);\r
  float cyc  = floor(tt);\r
  float r1 = h1(aSeed + cyc * 0.317);\r
  float r2 = h1(aSeed * 2.13 + cyc * 0.771);\r
  float on = step(uCfgB.w, r2);\r
\r
  vec2 dir = normalize(mix(vec2(0.0, 1.0), aNorm, uCfgA.w) + (vec2(r1, h1(r1 * 7.0)) - 0.5) * 0.8);\r
  float trav = uCfgA.x * (0.45 + 0.9 * r1);\r
  vec2 p = aPos + aNorm * 0.004 + dir * trav * ph;\r
  p.x += sin(ph * 10.0 + r1 * 40.0 + uTime * 0.5) * uCfgB.x * ph;\r
  p.x += uWind * 0.08 * ph;\r
\r
  vec2 uv = 0.5 + uShift + (p - 0.5) / uScale;\r
  vFade = on * smoothstep(0.0, 0.12, ph) * smoothstep(1.0, 0.5, ph) * mix(0.35, 1.0, r2);\r
  vMixC = h1(aSeed * 3.7 + cyc);\r
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);\r
  gl_PointSize = mix(uCfgB.y, uCfgB.z, h1(aSeed * 5.11 + cyc)) * uDpr * (1.0 - 0.45 * ph);\r
}\`;\r
\r
const PART_FRAG = \`#version 300 es\r
precision highp float;\r
uniform vec3 uColA;\r
uniform vec3 uColB;\r
in float vFade;\r
in float vMixC;\r
out vec4 frag;\r
void main(){\r
  vec2 q = gl_PointCoord * 2.0 - 1.0;\r
  float r2 = dot(q, q);\r
  if (r2 > 1.0) discard;\r
  float a = exp(-r2 * 3.5) * (1.0 - r2);\r
  frag = vec4(mix(uColA, uColB, vMixC) * a * vFade, 1.0);\r
}\`;\r
\r
/* ---------------- GL helpers ---------------- */\r
function compile(gl, type, src) {\r
  const sh = gl.createShader(type);\r
  gl.shaderSource(sh, src);\r
  gl.compileShader(sh);\r
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {\r
    console.error(gl.getShaderInfoLog(sh), src);\r
    return null;\r
  }\r
  return sh;\r
}\r
function program(gl, vertSrc, fragSrc) {\r
  const p = gl.createProgram();\r
  const vs = compile(gl, gl.VERTEX_SHADER, vertSrc);\r
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragSrc);\r
  if (!vs || !fs) return null;\r
  gl.attachShader(p, vs); gl.attachShader(p, fs);\r
  gl.linkProgram(p);\r
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {\r
    console.error(gl.getProgramInfoLog(p));\r
    return null;\r
  }\r
  return p;\r
}\r
\r
const DPR = Math.min(window.devicePixelRatio || 1, 1.75);\r
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;\r
const SIM_RES = 512;\r
\r
class Panel {\r
  constructor(el, fragSrc, logo, opts) {\r
    this.el = el;\r
    this.canvas = el.querySelector('canvas');\r
    this.opts = opts;\r
    this.pointer = { x: 0.5, y: 0.5, active: 0 };\r
    this.wind = 0;\r
    this.windTarget = 0;\r
    this.dropQueue = [];\r
    this.nextAutoDrop = 0.6;\r
    this.needsResize = false;\r
    this.ok = false;\r
\r
    const gl = this.canvas.getContext('webgl2', { alpha: false, antialias: false });\r
    if (!gl) return this.fail();\r
    this.gl = gl;\r
\r
    this.prog = program(gl, VERT, fragSrc);\r
    if (!this.prog) return this.fail();\r
    this.uni = {};\r
    for (const n of ['uSDF','uTime','uAspect','uScale','uShift','uPointer','uState','uSimTexel','uWind'])\r
      this.uni[n] = gl.getUniformLocation(this.prog, n);\r
\r
    // sdf texture\r
    this.sdfTex = gl.createTexture();\r
    gl.bindTexture(gl.TEXTURE_2D, this.sdfTex);\r
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);\r
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, SDF_SIZE, SDF_SIZE, 0, gl.RED, gl.UNSIGNED_BYTE, logo.sdf);\r
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);\r
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);\r
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);\r
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);\r
\r
    if (opts.sim) {\r
      if (!gl.getExtension('EXT_color_buffer_float')) return this.fail();\r
      this.simProg = program(gl, VERT, FRAG_SIM);\r
      if (!this.simProg) return this.fail();\r
      this.simUni = {\r
        uState: gl.getUniformLocation(this.simProg, 'uState'),\r
        uTexel: gl.getUniformLocation(this.simProg, 'uTexel'),\r
        uDrop:  gl.getUniformLocation(this.simProg, 'uDrop'),\r
      };\r
      this.simTex = []; this.simFbo = [];\r
      for (let i = 0; i < 2; i++) {\r
        const t = gl.createTexture();\r
        gl.bindTexture(gl.TEXTURE_2D, t);\r
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, SIM_RES, SIM_RES, 0, gl.RG, gl.HALF_FLOAT, null);\r
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);\r
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);\r
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);\r
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);\r
        const f = gl.createFramebuffer();\r
        gl.bindFramebuffer(gl.FRAMEBUFFER, f);\r
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);\r
        this.simTex.push(t); this.simFbo.push(f);\r
      }\r
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);\r
      this.simSrc = 0;\r
    }\r
\r
    // particle system\r
    const P = opts.particles;\r
    if (P) {\r
      this.partProg = program(gl, PART_VERT, PART_FRAG);\r
      if (!this.partProg) return this.fail();\r
      this.partUni = {};\r
      for (const n of ['uTime','uScale','uShift','uDpr','uWind','uCfgA','uCfgB','uColA','uColB'])\r
        this.partUni[n] = gl.getUniformLocation(this.partProg, n);\r
      const data = makeParticleData(logo.edges, P.count);\r
      this.partVao = gl.createVertexArray();\r
      gl.bindVertexArray(this.partVao);\r
      const buf = gl.createBuffer();\r
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);\r
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);\r
      gl.enableVertexAttribArray(0);\r
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 20, 0);\r
      gl.enableVertexAttribArray(1);\r
      gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 8);\r
      gl.enableVertexAttribArray(2);\r
      gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 20, 16);\r
      gl.bindVertexArray(null);\r
    }\r
\r
    this.resize();\r
    // resize inside the rAF (before drawing), never in the RO callback —\r
    // RO fires after rAF, so resizing there clears the canvas post-draw\r
    // and every hover transition frame paints black\r
    new ResizeObserver(() => {\r
      if (REDUCED) this.resize(); else this.needsResize = true;\r
    }).observe(el);\r
    this.bindPointer();\r
    this.ok = true;\r
  }\r
\r
  fail() {\r
    this.el.querySelector('.fail').style.display = 'grid';\r
    this.canvas.style.display = 'none';\r
  }\r
\r
  resize() {\r
    const r = this.el.getBoundingClientRect();\r
    const w = Math.max(2, Math.round(r.width * DPR));\r
    const h = Math.max(2, Math.round(r.height * DPR));\r
    if (this.canvas.width !== w || this.canvas.height !== h) {\r
      this.canvas.width = w; this.canvas.height = h;\r
    }\r
    this.aspect = w / h;\r
    if (REDUCED && this.ok) this.draw(0.001);\r
  }\r
\r
  bindPointer() {\r
    const uv = e => {\r
      const r = this.el.getBoundingClientRect();\r
      return { x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height };\r
    };\r
    let last = null, lastT = 0;\r
    this.el.addEventListener('pointermove', e => {\r
      const p = uv(e), now = performance.now();\r
      this.pointer.x = p.x; this.pointer.y = p.y; this.pointer.active = 1;\r
      if (last) {\r
        const dt = Math.max(8, now - lastT);\r
        const dx = p.x - last.x, dy = p.y - last.y;\r
        const speed = Math.hypot(dx, dy) / (dt / 1000);\r
        if (this.opts.sim && speed > 0.05 && this.dropQueue.length < 6)\r
          this.dropQueue.push({ x: p.x, y: p.y, s: Math.min(speed * 0.14, 0.55) });\r
        this.windTarget = Math.max(-1, Math.min(1, dx / (dt / 1000) * 0.55));\r
      }\r
      last = p; lastT = now;\r
    });\r
    this.el.addEventListener('pointerdown', e => {\r
      const p = uv(e);\r
      if (this.opts.sim) this.dropQueue.push({ x: p.x, y: p.y, s: 0.9 });\r
      this.pointer.x = p.x; this.pointer.y = p.y; this.pointer.active = 1.6;\r
    });\r
    this.el.addEventListener('pointerup', () => { this.pointer.active = 1; });\r
    this.el.addEventListener('pointerleave', () => { this.pointer.active = 0; last = null; this.windTarget = 0; });\r
  }\r
\r
  /* panel uv -> square sim uv (must match simUV() in the water shader) */\r
  toSimUV(x, y) {\r
    const a = this.aspect, m = Math.max(a, 1);\r
    return { x: 0.5 + (x - 0.5) * a / m, y: 0.5 + (y - 0.5) / m };\r
  }\r
\r
  stepSim(t) {\r
    const gl = this.gl;\r
    if (t > this.nextAutoDrop) {\r
      this.dropQueue.push({ x: 0.12 + Math.random() * 0.76, y: 0.12 + Math.random() * 0.76, s: 0.12 + Math.random() * 0.3 });\r
      this.nextAutoDrop = t + 0.5 + Math.random() * 1.4;\r
    }\r
    gl.useProgram(this.simProg);\r
    gl.viewport(0, 0, SIM_RES, SIM_RES);\r
    gl.uniform2f(this.simUni.uTexel, 1 / SIM_RES, 1 / SIM_RES);\r
    for (let i = 0; i < 2; i++) {\r
      const drop = this.dropQueue.shift();\r
      if (drop) {\r
        const s = this.toSimUV(drop.x, drop.y);\r
        gl.uniform3f(this.simUni.uDrop, s.x, s.y, drop.s);\r
      } else {\r
        gl.uniform3f(this.simUni.uDrop, 0, 0, 0);\r
      }\r
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.simFbo[1 - this.simSrc]);\r
      gl.activeTexture(gl.TEXTURE1);\r
      gl.bindTexture(gl.TEXTURE_2D, this.simTex[this.simSrc]);\r
      gl.uniform1i(this.simUni.uState, 1);\r
      gl.drawArrays(gl.TRIANGLES, 0, 3);\r
      this.simSrc = 1 - this.simSrc;\r
    }\r
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);\r
  }\r
\r
  scaleVec() {\r
    const zoom = this.opts.zoom, a = this.aspect;\r
    const fit = Math.min(a, 1);\r
    return [(a / fit) * zoom, (1 / fit) * zoom];\r
  }\r
\r
  draw(t) {\r
    const gl = this.gl;\r
    if (this.needsResize) { this.needsResize = false; this.resize(); }\r
    if (this.opts.sim) this.stepSim(t);\r
\r
    this.wind += (this.windTarget - this.wind) * 0.04;\r
    this.windTarget *= 0.97;\r
\r
    gl.useProgram(this.prog);\r
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);\r
\r
    const sc = this.scaleVec();\r
    gl.uniform1f(this.uni.uTime, t);\r
    gl.uniform1f(this.uni.uAspect, this.aspect);\r
    gl.uniform2f(this.uni.uScale, sc[0], sc[1]);\r
    gl.uniform2f(this.uni.uShift, this.opts.shift[0], this.opts.shift[1]);\r
    gl.uniform3f(this.uni.uPointer, this.pointer.x, this.pointer.y, this.pointer.active);\r
    if (this.uni.uWind) gl.uniform1f(this.uni.uWind, this.wind);\r
\r
    gl.activeTexture(gl.TEXTURE0);\r
    gl.bindTexture(gl.TEXTURE_2D, this.sdfTex);\r
    gl.uniform1i(this.uni.uSDF, 0);\r
    if (this.opts.sim) {\r
      gl.activeTexture(gl.TEXTURE1);\r
      gl.bindTexture(gl.TEXTURE_2D, this.simTex[this.simSrc]);\r
      gl.uniform1i(this.uni.uState, 1);\r
      gl.uniform2f(this.uni.uSimTexel, 1 / SIM_RES, 1 / SIM_RES);\r
    }\r
    gl.drawArrays(gl.TRIANGLES, 0, 3);\r
\r
    const P = this.opts.particles;\r
    if (P) {\r
      gl.useProgram(this.partProg);\r
      gl.uniform1f(this.partUni.uTime, t);\r
      gl.uniform2f(this.partUni.uScale, sc[0], sc[1]);\r
      gl.uniform2f(this.partUni.uShift, this.opts.shift[0], this.opts.shift[1]);\r
      gl.uniform1f(this.partUni.uDpr, DPR);\r
      gl.uniform1f(this.partUni.uWind, this.wind);\r
      gl.uniform4f(this.partUni.uCfgA, P.travel, P.lifeMin, P.lifeMax, P.alongNormal);\r
      gl.uniform4f(this.partUni.uCfgB, P.wiggle, P.sizeMin, P.sizeMax, P.sparse);\r
      gl.uniform3f(this.partUni.uColA, P.colA[0], P.colA[1], P.colA[2]);\r
      gl.uniform3f(this.partUni.uColB, P.colB[0], P.colB[1], P.colB[2]);\r
      gl.enable(gl.BLEND);\r
      gl.blendFunc(gl.ONE, gl.ONE);\r
      gl.bindVertexArray(this.partVao);\r
      gl.drawArrays(gl.POINTS, 0, P.count);\r
      gl.bindVertexArray(null);\r
      gl.disable(gl.BLEND);\r
    }\r
  }\r
}\r
\r
/* ---------------- boot ---------------- */\r
function buildLogo(path) {\r
  const img = rasterizeLogo(path);\r
  return { sdf: buildSDF(img), edges: edgePoints(img) };\r
}\r
const logos = {\r
  openai: buildLogo(LOGO_PATHS.openai),\r
  anthropic: buildLogo(LOGO_PATHS.anthropic),\r
  claude: buildLogo(LOGO_PATHS.claude),\r
};\r
\r
const panels = [\r
  new Panel(document.querySelector('[data-fx="water"]'), FRAG_WATER, logos.openai, {\r
    sim: true, zoom: 1.06, shift: [0, 0],\r
    particles: {\r
      count: 160, travel: 0.10, lifeMin: 4.0, lifeMax: 8.0, alongNormal: 0.15,\r
      wiggle: 0.02, sizeMin: 1.5, sizeMax: 3.5, sparse: 0.5,\r
      colA: [0.10, 0.24, 0.30], colB: [0.22, 0.40, 0.48],\r
    },\r
  }),\r
  new Panel(document.querySelector('[data-fx="lightning"]'), FRAG_LIGHTNING, logos.anthropic, {\r
    sim: false, zoom: 1.10, shift: [0, 0],\r
    particles: {\r
      count: 240, travel: 0.055, lifeMin: 0.3, lifeMax: 0.9, alongNormal: 1.0,\r
      wiggle: 0.015, sizeMin: 1.2, sizeMax: 2.6, sparse: 0.8,\r
      colA: [0.45, 0.50, 1.0], colB: [0.95, 0.95, 1.0],\r
    },\r
  }),\r
  new Panel(document.querySelector('[data-fx="fire"]'), FRAG_FIRE, logos.claude, {\r
    sim: false, zoom: 1.16, shift: [0, -0.04],\r
    particles: {\r
      count: 420, travel: 0.30, lifeMin: 1.4, lifeMax: 3.0, alongNormal: 0.35,\r
      wiggle: 0.035, sizeMin: 1.6, sizeMax: 4.5, sparse: 0.55,\r
      colA: [1.0, 0.62, 0.28], colB: [1.0, 0.30, 0.10],\r
    },\r
  }),\r
].filter(p => p.ok);\r
\r
const t0 = performance.now();\r
function loop() {\r
  const t = (performance.now() - t0) / 1000;\r
  for (const p of panels) p.draw(t);\r
  requestAnimationFrame(loop);\r
}\r
if (!REDUCED) requestAnimationFrame(loop);\r
else for (const p of panels) p.draw(0.001);\r
<\/script>\r
</body>\r
</html>\r
`,_=["water","lightning","fire"],r={variant:"water",speed:1,size:1,particleAmount:1,opacity:1,hue:0,saturation:1,brightness:1},D={water:"Water",lightning:"Lightning",fire:"Fire"},U={water:1.56,lightning:1.66,fire:1.82},P={water:"1.06",lightning:"1.10",fire:"1.16"},F={water:160,lightning:360,fire:560},L={water:160,lightning:240,fire:420},k=[[`const SDF_SIZE = 512;
const SDF_SPREAD = 128;`,`const SDF_SIZE = 768;
const SDF_SPREAD = 192;`],["const DPR = Math.min(window.devicePixelRatio || 1, 1.75);","const DPR = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2.25);"],["sim: false, zoom: 1.16, shift: [0, -0.04],","sim: false, zoom: 1.16, shift: [0, -0.11],"],[`  float inside = smoothstep(0.005, -0.005, d);
  vec3 body = vec3(0.055, 0.06, 0.10) + big * vec3(0.55, 0.58, 0.85);
  col = mix(col, body, inside);
  float rim = exp(-abs(d) / 0.012) * 0.5;`,`  float inside = smoothstep(0.0025, -0.0025, d);
  vec3 body = vec3(0.055, 0.06, 0.10) + big * vec3(0.55, 0.58, 0.85);
  col = mix(col, body, inside);
  float rim = exp(-abs(d) / 0.0075) * 0.56;`],[`  // fBm zigzag arcs crawling the contour
  float fade = edgeFade(vUv);
  for (int i = 0; i < 3; i++){
    float fi = float(i);
    float n  = fbm(pp * mix(3.0, 8.0, fi / 2.0) + vec2(t * (1.2 + fi * 0.9), fi * 19.3)) - 0.5;
    float e  = abs(d + n * 0.11);
    float fl = hash21(vec2(floor(t * (6.0 + fi * 3.0)), fi));
    fl = mix(0.15, 1.0, smoothstep(0.25, 0.95, fl));
    float bolt = pow(0.0042 * pb / (e + 0.0022), 1.35) * fl;
    bolt = min(bolt, 6.0);
    col += bolt * mix(vec3(0.38, 0.42, 1.0), vec3(0.92, 0.9, 1.0), fi / 2.0) * fade;
  }
  // tight white core arc
  float n0 = fbm(pp * 5.0 + vec2(t * 2.4, 7.7)) - 0.5;
  float e0 = abs(d + n0 * 0.10);
  float corefl = mix(0.25, 1.15, hash21(vec2(floor(t * 9.0), 11.0)));
  col += min(pow(0.0026 * pb / (e0 + 0.0016), 1.6), 8.0) * corefl * vec3(1.0) * fade;`,`  // Layered contour arcs: broad current, hairline filaments, and short-lived forks.
  float fade = edgeFade(vUv);
  for (int i = 0; i < 5; i++){
    float fi = float(i);
    float layer = fi / 4.0;
    float coarse = fbm(pp * mix(4.0, 13.0, layer) + vec2(t * (1.3 + fi * 0.78), fi * 17.7)) - 0.5;
    float detail = fbm(pp * mix(17.0, 31.0, layer) + vec2(-t * (2.9 + fi * 0.55), fi * 31.7)) - 0.5;
    float n = coarse * mix(0.82, 0.58, layer) + detail * mix(0.18, 0.42, layer);
    float e = abs(d + n * mix(0.09, 0.038, layer));
    float fl = hash21(vec2(floor(t * (7.0 + fi * 3.4)), fi));
    fl = mix(0.12, 1.0, smoothstep(0.22, 0.94, fl));
    float width = mix(0.0034, 0.0012, layer);
    float bolt = pow(width * pb / (e + mix(0.0018, 0.0008, layer)), mix(1.42, 1.78, layer)) * fl;
    bolt = min(bolt, 7.0);
    col += bolt * mix(vec3(0.34, 0.39, 1.0), vec3(0.96, 0.94, 1.0), pow(layer, 0.75)) * fade;
  }

  // A white primary channel with a displaced secondary fork.
  float n0 = fbm(pp * 6.5 + vec2(t * 2.8, 7.7)) - 0.5;
  n0 += (fbm(pp * 23.0 + vec2(-t * 4.1, 18.2)) - 0.5) * 0.22;
  float e0 = abs(d + n0 * 0.075);
  float corefl = mix(0.22, 1.2, hash21(vec2(floor(t * 10.0), 11.0)));
  col += min(pow(0.00175 * pb / (e0 + 0.0009), 1.78), 9.0) * corefl * vec3(1.0) * fade;

  float branchNoise = fbm(pp * 16.0 + vec2(t * 3.7, -13.4)) - 0.5;
  float branchEdge = abs(d + n0 * 0.052 + branchNoise * 0.026);
  float branchLife = smoothstep(0.35, 0.92, hash21(vec2(floor(t * 13.0), 23.0)));
  col += min(pow(0.0011 * pb / (branchEdge + 0.00075), 1.72), 5.0)
       * branchLife * vec3(0.64, 0.70, 1.0) * fade;`],[`  // thin tongues: x-squashed scrolling fBm, advected progressively with
  // height so flames stay attached at the edge and lick upward
  float n1 = fbm(vec2(pp.x * 12.0,        pp.y * 3.0  - t * 2.1));
  float n2 = fbm(vec2(pp.x * 6.0 + 41.3,  pp.y * 1.7  - t * 1.25));
  float d0f = d0 + (hash21(vUv * 771.0 + t * 1.3) - 0.5) * 0.004;
  float rise = max(0.0, n1 * 1.15 + n2 * 0.65 - 0.5) * 1.3;  // many columns ~0, few run hot
  float adv  = smoothstep(-0.03, 0.22, d0f);     // 0 at the edge, grows above
  float lick = 0.30 * (1.0 + stoke * 0.8);
  vec2 offs = vec2((n2 - 0.5) * 0.05 + uWind * 0.05, -rise * lick * adv);
  float df = sdf(vUv + offs);
  df += (hash21(vUv * 997.0 + uTime) - 0.5) * 0.004;  // dither the 8-bit field

  float heat = clamp(1.0 - df / 0.07, 0.0, 1.0);
  heat *= mix(0.1, 1.0, upw);
  heat *= 1.0 - 0.45 * smoothstep(0.08, 0.26, d0f);  // gentle thinning with height
  float tongue = smoothstep(0.25, 0.70, heat);   // sharp separated licks
  float body   = pow(heat, 2.2) * 0.45;          // faint haze beneath them
  float f = max(tongue, body) * (0.95 + 0.25 * stoke);`,`  // Three frequency bands split the fire into attached tongues, fine wisps, and hot veins.
  float n1 = fbm(vec2(pp.x * 11.0,        pp.y * 3.2 - t * 2.2));
  float n2 = fbm(vec2(pp.x * 6.5 + 41.3,  pp.y * 1.8 - t * 1.3));
  float n3 = fbm(vec2(pp.x * 27.0 - t * 0.7, pp.y * 7.5 - t * 4.0));
  float d0f = d0 + (hash21(vUv * 771.0 + t * 1.3) - 0.5) * 0.0025;
  float rise = max(0.0, n1 * 0.98 + n2 * 0.54 + n3 * 0.38 - 0.58) * 1.48;
  float adv  = smoothstep(-0.025, 0.24, d0f);
  float lick = 0.31 * (1.0 + stoke * 0.82);
  vec2 offs = vec2((n2 - 0.5) * 0.042 + (n3 - 0.5) * 0.018 + uWind * 0.05, -rise * lick * adv);
  float df = sdf(vUv + offs);
  float micro = fbm(pp * vec2(34.0, 9.0) + vec2(t * 1.1, -t * 5.2));
  df += (micro - 0.5) * 0.011 * adv;
  df += (hash21(vUv * 997.0 + uTime) - 0.5) * 0.0025;

  float heat = clamp(1.0 - df / 0.064, 0.0, 1.0);
  heat *= mix(0.08, 1.0, upw);
  heat *= 1.0 - 0.52 * smoothstep(0.07, 0.27, d0f);
  heat *= 0.84 + n3 * 0.24;
  float tongue = smoothstep(0.29, 0.69, heat);
  float filament = smoothstep(0.58, 0.91, heat + (n3 - 0.5) * 0.20);
  float split = smoothstep(0.38, 0.82, n3) * smoothstep(0.015, 0.23, d0f);
  float body = pow(heat, 2.35) * 0.36;
  float f = max(max(tongue * (0.72 + 0.28 * n3), filament * split * 0.88), body)
          * (0.95 + 0.25 * stoke);`],[`  col += fireRamp(f * (1.05 - 0.4 * smoothstep(0.02, 0.25, d0)));  // white base, orange tips

  // white-hot mark with a warm halo, like paper mid-combustion
  float inside = smoothstep(0.004, -0.004, d0);
  float core   = smoothstep(0.0, -0.02, d0);`,`  col += fireRamp(f * (1.05 - 0.4 * smoothstep(0.02, 0.25, d0)));
  float vein = pow(clamp(1.0 - abs(df) / 0.026, 0.0, 1.0), 3.2)
             * smoothstep(0.55, 0.9, n3) * upw * (0.35 + 0.65 * adv);
  col += fireRamp(0.82) * vein * 0.34;

  // A crisp white-hot mark with a restrained warm halo.
  float inside = smoothstep(0.0025, -0.0025, d0);
  float core   = smoothstep(0.0, -0.016, d0);`],[`  col += exp(-max(d0, 0.0) / 0.035) * vec3(1.0, 0.55, 0.22) * 0.35 * (1.0 - inside * 0.9);
  col += exp(-max(d0, 0.0) / 0.12)  * vec3(0.55, 0.14, 0.03) * 0.35 * (0.6 + 0.4 * n2);`,`  col += exp(-max(d0, 0.0) / 0.026) * vec3(1.0, 0.55, 0.22) * 0.30 * (1.0 - inside * 0.92);
  col += exp(-max(d0, 0.0) / 0.09)  * vec3(0.55, 0.14, 0.03) * 0.28 * (0.55 + 0.45 * n2);`],[`count: 240, travel: 0.055, lifeMin: 0.3, lifeMax: 0.9, alongNormal: 1.0,
      wiggle: 0.015, sizeMin: 1.2, sizeMax: 2.6, sparse: 0.8,`,`count: 240, travel: 0.075, lifeMin: 0.28, lifeMax: 0.82, alongNormal: 0.92,
      wiggle: 0.022, sizeMin: 0.8, sizeMax: 2.0, sparse: 0.72,`],[`count: 420, travel: 0.30, lifeMin: 1.4, lifeMax: 3.0, alongNormal: 0.35,
      wiggle: 0.035, sizeMin: 1.6, sizeMax: 4.5, sparse: 0.55,`,`count: 420, travel: 0.34, lifeMin: 1.1, lifeMax: 2.7, alongNormal: 0.30,
      wiggle: 0.046, sizeMin: 0.9, sizeMax: 3.6, sparse: 0.42,`]];function o(n,i,e){return Math.min(e,Math.max(i,n))}function z(n){return k.reduce((i,[e,a])=>i.replace(e,a),n)}function I(n,i,e){const a=U[n]/o(i,.65,1.5),c=Math.max(0,Math.round(F[n]*o(e,0,2))),f=`<style data-elements-focus>
html, body, main { width: 100%; height: 100%; margin: 0; overflow: hidden; background: #060708; }
header, .hint, .info, .kanji { display: none !important; }
main { display: block; }
.panel { display: none; }
.panel[data-fx="${n}"] {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  opacity: 1;
  transform: none;
  animation: none;
}
.panel[data-fx="${n}"] canvas { width: 100%; height: 100%; }
</style>`;return z(M).replace(/<link[^>]+fonts\.googleapis\.com[^>]*>/gi,"").replace(/<link[^>]+fonts\.gstatic\.com[^>]*>/gi,"").replace("</head>",`${f}<script data-elements-controls>
(function () {
  var nativeNow = performance.now.bind(performance);
  var last = nativeNow();
  var virtual = last;
  var state = { speed: 1, paused: false };
  window.__ELEMENTS_PAUSED = false;
  performance.now = function () {
    var real = nativeNow();
    if (!state.paused) virtual += (real - last) * state.speed;
    last = real;
    return virtual;
  };
  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'elements-controls') return;
    var next = event.data.controls || {};
    if (Number.isFinite(next.speed)) state.speed = Math.max(0, Math.min(3, next.speed));
    state.paused = Boolean(next.paused);
    window.__ELEMENTS_PAUSED = state.paused;
  });
})();
<\/script></head>`).replace(new RegExp(`count: ${L[n]}`),`count: ${c}`).replace(`zoom: ${P[n]}`,`zoom: ${a.toFixed(4)}`).replace("for (const p of panels) p.draw(t);","if (!window.__ELEMENTS_PAUSED) for (const p of panels) p.draw(t);")}function N({variant:n=r.variant,speed:i=r.speed,size:e=r.size,particleAmount:a=r.particleAmount,opacity:c=r.opacity,hue:f=r.hue,saturation:p=r.saturation,brightness:y=r.brightness,className:m="",style:w}){const h=t.useRef(null),[E,S]=t.useState(!0),[T,A]=t.useState(()=>typeof document>"u"||!document.hidden),l=_.includes(n)?n:r.variant,u=o(i,0,3),v=!E||!T,g=t.useMemo(()=>I(l,e,a),[a,l,e]),d=t.useCallback(()=>{h.current?.contentWindow?.postMessage({type:"elements-controls",controls:{speed:u,paused:v}},"*")},[v,u]);return t.useEffect(()=>{const s=h.current;if(!s||typeof IntersectionObserver>"u")return;const x=new IntersectionObserver(([R])=>S(R?.isIntersecting??!0));return x.observe(s),()=>x.disconnect()},[]),t.useEffect(()=>{if(typeof document>"u")return;const s=()=>A(!document.hidden);return document.addEventListener("visibilitychange",s),()=>document.removeEventListener("visibilitychange",s)},[]),t.useEffect(()=>{d()},[d,g]),b.jsx("div",{className:`threeui-background elements${m?` ${m}`:""}`,"data-element":l,style:{background:"#060708",pointerEvents:"auto",...w},children:b.jsx("iframe",{ref:h,title:`${D[l]} element background`,srcDoc:g,sandbox:"allow-scripts",onLoad:d,"aria-hidden":"true",tabIndex:-1,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",border:0,background:"#060708",opacity:o(c,.05,1),filter:`hue-rotate(${o(f,-180,180)}deg) saturate(${o(p,0,2)}) brightness(${o(y,.35,1.8)})`}})})}export{r as ELEMENTS_DEFAULTS,_ as ELEMENT_VARIANTS,N as ElementsBackground};
