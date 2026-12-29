import{r as e,j as P}from"./index-CSieyLX5.js";const b=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<title>Liquid Metal Button</title>\r
<link rel="preconnect" href="https://fonts.googleapis.com">\r
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&display=swap" rel="stylesheet">\r
<style>\r
  *{box-sizing:border-box;margin:0;padding:0}\r
  html,body{height:100%}\r
  body{\r
    /* A shadow needs something to fall on: a soft ambient pool lifts the\r
       ground just off black so the button reads as sitting above it. */\r
    background:\r
      radial-gradient(46vmax 32vmax at 50% 47%,\r
        #191b21 0%, #0e0f13 34%, #050506 62%, #000 88%) #000;\r
    display:grid;place-items:center;\r
    overflow:hidden;\r
    font-family:"Inter",-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;\r
    font-optical-sizing:auto;\r
    -webkit-font-smoothing:antialiased;\r
  }\r
\r
  /* Everything is expressed in the reference's own units (the pill measured\r
     1407 x 516 there), scaled off one ergonomic knob: the button height. */\r
  .stage{\r
    --h: 52px;                            /* a normal control height */\r
    --u: calc(var(--h) / 516);\r
    --bw: calc(1407 * var(--u));\r
    --bh: var(--h);\r
    /* The canvas is the stage, so this has to clear the bloom's full reach\r
       (~4 sigma) or the halo gets cut off against a visible rectangle. */\r
    --pad: calc(900 * var(--u));\r
    position:relative;\r
    width:calc(var(--bw) + 2 * var(--pad));\r
    height:calc(var(--bh) + 2 * var(--pad));\r
    display:grid;place-items:center;\r
    touch-action:manipulation;\r
  }\r
\r
  /* the button's own solid body, and the shadow it casts on the pool */\r
  .plate{\r
    position:absolute;\r
    width:var(--bw);height:var(--bh);\r
    border-radius:999px;\r
    background:#0b0c0e;\r
    box-shadow:\r
      0 calc(var(--h) * 0.10) calc(var(--h) * 0.22) rgba(0,0,0,.72),\r
      0 calc(var(--h) * 0.30) calc(var(--h) * 0.66) rgba(0,0,0,.62),\r
      0 calc(var(--h) * 0.62) calc(var(--h) * 1.30) rgba(0,0,0,.42);\r
    transition:box-shadow .38s cubic-bezier(.22,.61,.36,1),\r
               background .38s cubic-bezier(.22,.61,.36,1);\r
  }\r
  /* deepen it while the metal is lit, so the bright face keeps its edge */\r
  body.hot .plate{\r
    background:#08090a;\r
    box-shadow:\r
      0 calc(var(--h) * 0.12) calc(var(--h) * 0.26) rgba(0,0,0,.80),\r
      0 calc(var(--h) * 0.40) calc(var(--h) * 0.86) rgba(0,0,0,.72),\r
      0 calc(var(--h) * 0.86) calc(var(--h) * 1.80) rgba(0,0,0,.55);\r
  }\r
\r
  #fx{position:absolute;inset:0;width:100%;height:100%;display:block}\r
\r
  .btn{\r
    position:relative;\r
    width:var(--bw);height:var(--bh);\r
    border:0;background:none;padding:0;\r
    border-radius:999px;\r
    display:flex;align-items:center;justify-content:center;\r
    gap:calc(88 * var(--u));\r
    color:#fff;\r
    font-family:inherit;\r
    font-weight:500;\r
    font-size:calc(207 * var(--u));\r
    line-height:1;\r
    letter-spacing:0;\r
    cursor:pointer;\r
    -webkit-tap-highlight-color:transparent;\r
    outline:none;\r
  }\r
  .btn:focus-visible{outline:calc(4 * var(--u)) solid rgba(255,255,255,.55);outline-offset:calc(10 * var(--u))}\r
  .btn .ico{\r
    width:calc(115 * var(--u));height:calc(115 * var(--u));\r
    display:block;flex:none;overflow:visible;\r
  }\r
  /* descenders pull the flex box up — nudge back so the cap box, not the\r
     em box, is what sits centred on the pill (measured, not guessed) */\r
  .btn .lbl{display:block;transform:translateY(calc(2 * var(--u)))}\r
\r
  /* pressed: the button settles onto the surface, so the shadow tightens */\r
  body.press .plate{\r
    background:#070809;\r
    box-shadow:\r
      0 calc(var(--h) * 0.05) calc(var(--h) * 0.13) rgba(0,0,0,.82),\r
      0 calc(var(--h) * 0.16) calc(var(--h) * 0.40) rgba(0,0,0,.70),\r
      0 calc(var(--h) * 0.34) calc(var(--h) * 0.80) rgba(0,0,0,.50);\r
    transition-duration:.10s;\r
  }\r
</style>\r
</head>\r
<body>\r
<div class="stage" id="stage">\r
  <div class="plate" aria-hidden="true"></div>\r
  <canvas id="fx"></canvas>\r
\r
  <button class="btn" id="btn" type="button">\r
    <svg class="ico" viewBox="0 0 115 115" aria-hidden="true">\r
      <g stroke="currentColor" stroke-width="17" stroke-linecap="round">\r
        <path d="M57.5 8.5 V106.5"/>\r
        <path d="M8.5 57.5 H106.5"/>\r
      </g>\r
    </svg>\r
    <span class="lbl">Sign up</span>\r
  </button>\r
</div>\r
\r
<script>\r
/* =====================================================================\r
   Liquid metal — a dispersion shader.\r
\r
   A scalar field V is painted through a soft plateau: dark below it, blown\r
   white inside, dark above.  The plateau is evaluated once per spectral\r
   wavelength at a slightly different height in V, so the plateau's lower\r
   edge fringes warm (red turns on first) and its upper edge fringes cool\r
   (red turns off first).  Fringe width falls out as dispersion / |grad V|,\r
   which is why the same shader gives razor-thin rainbow lines where the\r
   field is pinched and huge navy-to-cyan washes where it is not.\r
\r
   V itself is built as a family of parallel curves — one swooping valley\r
   repeated up the button, at a density that varies along its length — so\r
   the ribbons stay laminar rather than turbulent.  See the shader body.\r
   ===================================================================== */\r
\r
const VERT = \`#version 300 es\r
in vec2 position; void main(){ gl_Position = vec4(position,0.,1.); }\`;\r
\r
const HEAD = \`#version 300 es\r
precision highp float;\r
out vec4 o;\r
\r
uniform vec2  uC;        // pill centre, device px\r
uniform vec2  uHalf;     // pill half-extent, device px\r
uniform float uT;        // seconds\r
uniform float uHover;    // 0..1\r
uniform float uPress;    // 0..1, eased\r
uniform vec4  uRip[3];   // xy centre (button heights, +y down), z start, w live\r
uniform vec4  uRipK;     // speed, ring width, decay, amplitude\r
uniform vec4  uRipK2;    // facet depth, facet count, crest sharpness, emission\r
uniform vec4  uPtr;      // xy trailing cursor, z strength, w normalised speed\r
uniform vec4  uPtrK;     // radius, base amplitude, speed amplitude, rim lift\r
\r
#define PI 3.14159265\r
\r
float sdPill(vec2 p, vec2 b, float r){\r
  vec2 q = abs(p) - b + r;\r
  return min(max(q.x,q.y),0.) + length(max(q,0.)) - r;\r
}\r
\r
/* Expanding ring from each press, in button-height units.  Three slots so a\r
   quick double-tap overlaps instead of cutting the first one off.\r
\r
   Two things keep it from reading as a water ripple: the wavefront is\r
   faceted rather than circular — its radius is modulated by angle, and the\r
   facets rotate as it travels — and the crest profile is a cusp rather than\r
   a gaussian, so it lands as a crease in sheet metal instead of a soft swell. */\r
float ripple(vec2 p, float t){\r
  float sum = 0.;\r
  for(int i = 0; i < 3; i++){\r
    if(uRip[i].w < 0.5) continue;\r
    float age = t - uRip[i].z;\r
    if(age < 0. || age > 4.) continue;\r
    vec2  rp = p - uRip[i].xy;\r
    float facet = 1. + uRipK2.x * cos(uRipK2.y * atan(rp.y, rp.x) + age * 2.1 + float(i) * 2.4);\r
    float x = (length(rp) - age * uRipK.x * facet) / uRipK.y;\r
    sum += exp(-pow(abs(x) + 1e-4, uRipK2.z)) * exp(-age * uRipK.z);\r
  }\r
  return sum;\r
}\r
\r
/* A soft well under the cursor.  It lags behind the real pointer and swells\r
   with speed, so moving across the button drags the metal rather than sliding\r
   a static blob over it. */\r
float pointerW(vec2 p){\r
  if(uPtr.z < 0.001) return 0.;\r
  float d = length(p - uPtr.xy) / uPtrK.x;\r
  return exp(-d*d) * uPtr.z;\r
}\r
/* Displacing the sample point, not the field value, is what makes this read as\r
   liquid: the bands bulge and stretch around the cursor like a lens instead of\r
   just getting brighter under it. */\r
vec2 pointerWarp(vec2 p){\r
  float w = pointerW(p);\r
  if(w <= 0.) return vec2(0.);\r
  return normalize(p - uPtr.xy + vec2(1e-5)) * w * (uPtrK.y + uPtrK.z * uPtr.w);\r
}\r
\`;\r
\r
/* ---- the travelling rim, in its own pass so the blur below never touches it */\r
const FRAG_RIM = HEAD + \`\r
uniform float uBw;       // stroke half-width, device px\r
uniform float uE[8];     // base, hot, chroma-across, chroma-along, speed,\r
                         // topBias, press lift, ripple lift\r
\r
/* Arc-length position around the pill, 0..1, starting at the right-hand\r
   extreme and running counter-clockwise.  Straight runs and caps are measured\r
   in real length so a highlight travels at a constant speed all the way\r
   round instead of stalling on the caps. */\r
float perim(vec2 d, float a, float r){\r
  float P = 4.*a + 2.*PI*r;\r
  float s;\r
  if(d.x >= a){                                   // right cap\r
    float th = atan(d.y, d.x - a); if(th < 0.) th += 2.*PI;\r
    s = (th <= PI*0.5) ? r*th : P - r*(2.*PI - th);\r
  } else if(d.x <= -a){                           // left cap\r
    float th = atan(d.y, d.x + a); if(th < 0.) th += 2.*PI;\r
    s = r*PI*0.5 + 2.*a + r*(th - PI*0.5);\r
  } else if(d.y >= 0.){                           // top run\r
    s = r*PI*0.5 + (a - d.x);\r
  } else {                                        // bottom run\r
    s = r*PI*1.5 + 2.*a + (d.x + a);\r
  }\r
  return s / P;\r
}\r
// periodic bump, so a highlight wraps cleanly at s = 0\r
float pb(float u, float w){ u = fract(u); float x = min(u, 1.-u); return exp(-(x*x)/(w*w)); }\r
\r
// travelling brightness around the rim — three lobes at different speeds and\r
// widths, which never quite re-align, so the light keeps re-pooling\r
float rimHot(float s, float t){\r
  float v = uE[0];\r
  v += 0.62 * pb(s - t*uE[4],             0.075);\r
  v += 0.44 * pb(s + t*uE[4]*0.63 + 0.41, 0.135);\r
  v += 0.30 * pb(s - t*uE[4]*0.34 + 0.73, 0.200);\r
  return v;\r
}\r
// soft band riding the pill edge, offset per channel to fringe across the stroke\r
float rimBand(float sd, float off){ return 1. - smoothstep(0., uBw*1.05, abs(sd + uBw*0.55 + off)); }\r
\r
void main(){\r
  vec2  d  = gl_FragCoord.xy - uC;\r
  float sd = sdPill(d, uHalf, uHalf.y);\r
  if(sd > uBw*2.5 || sd < -uBw*3.5){ o = vec4(0.); return; }\r
\r
  /* Each channel is offset both *across* the stroke and *along* it, so the rim\r
     fringes red-outside / cyan-inside and its hue also drifts as a highlight\r
     slides past — the two together are what read as metal rather than as a\r
     moving white dot. */\r
  float a = max(uHalf.x - uHalf.y, 0.);\r
  float s = perim(d, a, uHalf.y);\r
  float top = mix(1., 0.5 + 0.5 * (d.y / uHalf.y), uE[5]);\r
\r
  // pressing lifts the whole outline, and each ripple flares it again as the\r
  // ring sweeps past — so the rim reports the press twice, once as a step and\r
  // once as a wave running round the edge\r
  // …and the stretch of outline nearest the cursor picks up a little too\r
  vec2  p   = vec2(d.x, -d.y) / (uHalf.y * 2.);\r
  float lift = 1. + uPress * uE[6] + ripple(p, uT) * uE[7]\r
             + pointerW(p) * uPtrK.w;\r
\r
  o = vec4(vec3(\r
    rimBand(sd,  uE[2]) * rimHot(s + uE[3], uT),\r
    rimBand(sd,  0.   ) * rimHot(s,         uT),\r
    rimBand(sd, -uE[2]) * rimHot(s - uE[3], uT)\r
  ) * uE[1] * top * lift, 1.);\r
}\`;\r
\r
const FRAG_SCENE = HEAD + \`\r
uniform float uP[21];    // tunables\r
\r
float h21(vec2 p){\r
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);\r
  p3 += dot(p3, p3.yzx + 33.33);\r
  return fract((p3.x + p3.y) * p3.z);\r
}\r
float vn(vec2 p){\r
  vec2 i = floor(p), f = fract(p);\r
  f = f*f*(3.-2.*f);\r
  float a = h21(i), b = h21(i+vec2(1,0)), c = h21(i+vec2(0,1)), d = h21(i+vec2(1,1));\r
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y) * 2. - 1.;\r
}\r
// normalised to roughly -1..1; low gain keeps the first octave dominant, which\r
// is what keeps the ribbons big and smooth instead of turbulent\r
float fbm(vec2 p, float g){\r
  float s = 0., a = 1., n = 0.;\r
  for(int i=0;i<4;i++){ s += a*vn(p); n += a; p = p*2.03 + 11.7; a *= g; }\r
  return s / n;\r
}\r
float fbm(vec2 p){ return fbm(p, 0.5); }\r
\r
/* p is in button-height units, +y down, origin at the pill centre.\r
\r
   The bands in the reference are a *family of parallel curves*: one swooping\r
   valley repeated up the button, dense where the light is pinched and pulled\r
   wide open where it is not.  So the field is built that way explicitly —\r
\r
       V = (y - valley(x)) * density(x)\r
\r
   — rather than hoping 2-D noise happens to produce it.  Level sets of V are\r
   all vertical translates of the same valley curve, which is what makes the\r
   ribbons laminar and near-parallel; a density that varies along x is what makes\r
   them crowd into razor fringes at one end and open into a broad wash at the\r
   other.  A soft plateau over V then paints them, sampled once per\r
   wavelength at slightly offset heights, so every edge opens into a prism of\r
   width dispersion / |grad V|.                                             */\r
\r
// smooth 1-D wiggle that drifts slowly with time\r
float wig(float x, float t, float seed){\r
  return vn(vec2(x,          t*0.150 + seed)) * 0.60\r
       + vn(vec2(x*2.07 + 4., t*0.105 + seed)) * 0.27\r
       + vn(vec2(x*4.30 - 7., t*0.080 + seed)) * 0.13;\r
}\r
\r
float valleyAt(vec2 p, float t){ return wig(p.x*uP[0], t, 0.0) * uP[1]; }\r
float densAt  (vec2 p, float t){ return uP[2] * exp(uP[3] * wig(p.x*uP[4] + 9.0, t, 2.7)); }\r
\r
float surface(vec2 p, float t){\r
  float V = (p.y - valleyAt(p,t)) * densAt(p,t);\r
  V += uP[5] * fbm(p*vec2(0.8, 1.7)*uP[6] + vec2(t*0.05, -t*0.03), uP[17]);\r
  return V - uP[7];\r
}\r
// One plateau per unit of V — so the density is literally bands per button height.\r
// A plateau rather than a step is what puts warm on the low edge and cool on\r
// the high edge of every ribbon.\r
float tone(float v){\r
  float u = fract(v);\r
  float e = uP[9], W = uP[10] * 0.5;\r
  return smoothstep(0.5-W-e, 0.5-W, u) * (1. - smoothstep(0.5+W, 0.5+W+e, u));\r
}\r
vec3 spec(float t){ return clamp(vec3(1.5) - abs(4.*t - vec3(3.,2.,1.)), 0., 1.); }\r
\r
void main(){\r
  vec2  d  = gl_FragCoord.xy - uC;\r
  float sd = sdPill(d, uHalf, uHalf.y);\r
  float pill = 1. - smoothstep(-1., 1., sd);\r
  float S = uHalf.y * 2.;                 // button height, device px\r
  float t = uT;\r
\r
  // rgb is premultiplied by the mask and alpha carries it, so the blur that\r
  // follows can normalise and keep a clean edge instead of a dark vignette\r
  if(uHover <= 0.0015 || pill <= 0.0015){ o = vec4(0., 0., 0., pill); return; }\r
\r
  vec2  p = vec2(d.x, -d.y) / S;          // gl_FragCoord is y-up\r
  vec2  q = p + pointerWarp(p);           // the cursor drags the sheet\r
\r
  // self-refraction: bend the lookup along the field's own slope, which piles\r
  // iso-lines up into folds instead of leaving them evenly spaced\r
  float h0 = surface(q, t);\r
  vec2  gp = vec2(dFdx(h0), -dFdy(h0)) * S;          // grad in p-units\r
  float V  = surface(q - gp * uP[8] / max(uP[2], .001), t);\r
\r
  // gradient-aligned filaments: fast variation across the iso-lines, slow\r
  // along them, so the fine detail reads as drawn-out fibres of light\r
  vec2  gd = normalize(gp + vec2(1e-5));\r
  V += uP[13] * fbm(vec2(dot(q,gd)*uP[14], dot(q, vec2(-gd.y,gd.x))*uP[14]*0.04) + vec2(0., t*0.06));\r
\r
  // press ripple: displacing the field rather than adding light means the\r
  // bands themselves bow outwards as the ring passes, which is what sells it\r
  // as a disturbance *in* the metal instead of a decal over it\r
  float rip  = ripple(p, t);\r
  float well = pointerW(p);\r
  V += rip * uRipK.w;\r
\r
  // Real dispersion is not linear in wavelength — the blue end bends far more\r
  // than the red (Cauchy).  Skewing the sample offsets the same way is what\r
  // gives the reference its broad cool wash against a tight warm edge.\r
  const int N = 21;\r
  float mid = 1. - pow(0.5, uP[12]);\r
  vec3 col = vec3(0.), wsum = vec3(0.);\r
  for(int i=0;i<N;i++){\r
    float k = float(i)/float(N-1);\r
    vec3  w = spec(k);\r
    col  += w * tone(V + ((1. - pow(1. - k, uP[12])) - mid) * uP[11]);\r
    wsum += w;\r
  }\r
  col /= wsum;\r
  col = pow(col, vec3(uP[15]));\r
\r
  // light envelope — the ribbons only exist where the sheet is lit, and the\r
  // dark upper region is bounded by the same valley curve the bands follow\r
  float lit = smoothstep(uP[18], uP[19], q.y - valleyAt(q, t));\r
  lit *= mix(1., lit, 0.55);                     // deepen the unlit crescent\r
  col *= uP[16] * lit;\r
\r
  // the crest runs hotter, and carries a little light of its own so it stays\r
  // legible through the softening blur and across the unlit part of the pill\r
  col = col * (1. + rip * 1.15 + well * 0.60);\r
\r
  o = vec4(col * pill * uHover, pill);\r
}\`;\r
\r
/* Downsample; optionally adding a second source (used to fold the rim into\r
   the bloom input).  Alpha rides along so the metal's coverage mask survives\r
   the blur chain. */\r
const FRAG_DOWN = \`#version 300 es\r
precision highp float;\r
out vec4 o;\r
uniform sampler2D uTex, uTex2;\r
uniform vec2 uDstTexel;   // 1 / destination size  (maps dest fragCoord -> uv)\r
uniform vec2 uSrcTexel;   // 1 / source size       (tap spacing)\r
uniform float uAdd;       // 1 to include uTex2\r
void main(){\r
  vec2 uv = gl_FragCoord.xy * uDstTexel;\r
  // Taps sit a quarter of a *destination* texel out, so for a 2x reduction\r
  // they land exactly on the four source texel centres.  Spacing them by a\r
  // whole source texel instead — as this did originally — skips every other\r
  // pixel, and any fine detail in the field folds down into low-frequency\r
  // moiré that no amount of subsequent blurring can remove.\r
  vec2 e = uDstTexel * 0.25;\r
  vec4 s = texture(uTex, uv + vec2(-e.x,-e.y)) + texture(uTex, uv + vec2( e.x,-e.y))\r
         + texture(uTex, uv + vec2(-e.x, e.y)) + texture(uTex, uv + vec2( e.x, e.y));\r
  s *= 0.25;\r
  if(uAdd > 0.5){\r
    vec4 r = texture(uTex2, uv + vec2(-e.x,-e.y)) + texture(uTex2, uv + vec2( e.x,-e.y))\r
           + texture(uTex2, uv + vec2(-e.x, e.y)) + texture(uTex2, uv + vec2( e.x, e.y));\r
    s.rgb += r.rgb * 0.25;\r
  }\r
  o = s;\r
}\`;\r
\r
const FRAG_BLUR = \`#version 300 es\r
precision highp float;\r
out vec4 o;\r
uniform sampler2D uTex; uniform vec2 uTexel; uniform vec2 uDir; uniform float uR;\r
void main(){\r
  vec2 uv = gl_FragCoord.xy * uTexel;\r
  vec2 st = uTexel * uDir * uR;\r
  vec4 s = texture(uTex, uv) * 0.1964;\r
  s += (texture(uTex, uv + st*1.4118) + texture(uTex, uv - st*1.4118)) * 0.2969;\r
  s += (texture(uTex, uv + st*3.2941) + texture(uTex, uv - st*3.2941)) * 0.0944;\r
  s += (texture(uTex, uv + st*5.1765) + texture(uTex, uv - st*5.1765)) * 0.0104;\r
  o = s;\r
}\`;\r
\r
const FRAG_COMP = HEAD + \`\r
uniform sampler2D uSoft, uRim, uGlow;\r
uniform vec2  uRes;\r
uniform float uGlowGain, uGlowIn, uOccl, uDim, uPunch;\r
\r
void main(){\r
  vec2 uv = gl_FragCoord.xy / uRes;\r
  vec3 glow = texture(uGlow, uv).rgb;\r
\r
  vec2  d    = gl_FragCoord.xy - uC;\r
  float sd   = sdPill(d, uHalf, uHalf.y);\r
  float pill = 1. - smoothstep(-1., 1., sd);\r
\r
  // normalised blur: dividing by the blurred coverage keeps the softened metal\r
  // full strength right up to the edge instead of fading into the mask\r
  vec4 m = texture(uSoft, uv);\r
\r
  // Scrim, applied *after* the blur: knock the metal back through the middle\r
  // where the label sits, leaving the top and bottom at full brightness.  Doing\r
  // this before the blur would smear the protection away at high blur values.\r
  float veil = 1. - smoothstep(0.46, 0.88, abs(d.y) / uHalf.y);\r
\r
  // Blurring flattens the tonal range into a wash; putting the contrast back\r
  // with a power curve — after the blur, so it costs no smoothness — is what\r
  // makes it read as poured metal rather than a soft glow.  Highlights keep\r
  // their level while the mid-tones drop away.\r
  vec3 metal = pow(max(m.rgb / max(m.a, 1e-3), 0.), vec3(uPunch));\r
\r
  vec3 core = metal * pill * mix(1., uDim, veil) + texture(uRim, uv).rgb;\r
\r
  // The ripple's own light is added here, after the blur, so the crease stays\r
  // a hard line.  Its displacement of the field still rides inside the\r
  // softened metal — the sheet bows, and the crest glints along the fold.\r
  float rip = ripple(vec2(d.x, -d.y) / (uHalf.y * 2.), uT);\r
  core += vec3(rip * rip) * uRipK2.w * pill * mix(1., 0.42, veil);\r
\r
  // The button occludes its own bloom over the patch where its shadow falls,\r
  // so the drop shadow keeps its contrast even when the face is blown out.\r
  float sdSh = sdPill(d + vec2(0., uHalf.y * 0.62), uHalf * 0.94, uHalf.y * 0.94);\r
  float occl = uOccl * exp(-max(sdSh, 0.) / (uHalf.y * 0.75));\r
\r
  // Bloom spills mostly outward; a little of it is allowed back inside so the\r
  // hot rim bleeds onto the face, as it does on the reference component.\r
  vec3 rgb = core + glow * uGlowGain * mix(1., uGlowIn, pill) * (1. - occl * (1. - pill));\r
\r
  // premultiplied — the page's ambient pool and the button's drop shadow are\r
  // CSS underneath, and this layer adds light on top of them\r
  float a = clamp(max(rgb.r, max(rgb.g, rgb.b)), 0., 1.);\r
  o = vec4(min(rgb, vec3(1.)), a);\r
}\`;\r
\r
/* --------------------------------------------------------------- */\r
const cv = document.getElementById('fx');\r
const gl = cv.getContext('webgl2', {alpha:true, antialias:false, premultipliedAlpha:true, powerPreference:'high-performance'});\r
const stage = document.getElementById('stage');\r
const btn   = document.getElementById('btn');\r
const plate = document.querySelector('.plate');\r
\r
// the metal field — uP[0..20]\r
const P = window.__P = {\r
  valFreq:   0.50,   // 0  x-frequency of the valley curve\r
  valAmp:    0.55,   // 1  valley depth, in button heights (bounded so the\r
                     //    ribbon can never drift entirely off the pill)\r
  dens:      2.40,   // 2  band density — bands per button height\r
  densVar:   2.20,   // 3  how much the density swings along x (exponential)\r
  densFreq:  0.32,   // 4  x-frequency of the density variation\r
  wobAmp:    0.12,   // 5  organic 2-D wobble, in field units\r
  wobFreq:   1.60,   // 6  its frequency\r
  lift:      0.05,   // 7  phase offset of the band family\r
  refract:   0.18,   // 8  self-refraction — folds the iso-lines\r
  edge:      0.04,   // 9  softness of the plateau edges\r
  width:     0.46,   // 10 plateau width, as a fraction of one band period\r
  disp:      0.30,   // 11 spectral dispersion, in band periods\r
  skew:      1.50,   // 12 dispersion skew — >1 spreads the blue end\r
  // The filaments were 20 cycles per button height — finer than the softening\r
  // buffer can carry, so they aliased into stripes instead of reading as\r
  // fibres.  At this blur they contribute nothing but that, so they are off.\r
  fineAmp:   0.0,    // 13 filament amplitude\r
  fineFreq:  9.0,    // 14 filament frequency across the iso-lines\r
  gamma:     1.00,   // 15 tone gamma\r
  gain:      1.90,   // 16 overall gain\r
  octGain:   0.32,   // 17 fbm octave gain — low keeps the wobble big\r
  litLo:    -0.26,   // 18 distance below the valley where light begins\r
  litHi:     0.10,   // 19 …and where it is full\r
  dim:       0.44    // 20 how far the metal is knocked back under the label\r
};\r
const PKEYS = Object.keys(P);\r
\r
// the animated rim — uE[0..5]\r
const E = window.__E = {\r
  base:   0.20,      // 0 floor brightness, so the whole outline stays drawn\r
  hot:    0.82,      // 1 gain on the travelling highlights\r
  chromA: 0.42,      // 2 chromatic offset across the stroke, device px\r
  chromS: 0.030,     // 3 chromatic offset along the perimeter, in laps\r
  speed:  0.070,     // 4 laps per second of the leading highlight\r
  top:    0.35,      // 5 how much the rim stays biased to the top edge\r
  press:  0.85,      // 6 how far the outline brightens while held\r
  ripple: 1.60       // 7 extra flare as a ripple crest crosses the outline\r
};\r
const EKEYS = Object.keys(E);\r
\r
// composite / JS-side only\r
const C = window.__C = {\r
  glow:   1.95,      // outer-glow gain\r
  glowR:  1.30,      // outer-glow radius\r
  glowIn: 0.30,      // how much bloom is allowed back inside the pill\r
  occl:   0.62,      // how much the drop shadow eats the bloom beneath it\r
  soften: 0.24,      // blur on the metal, in button heights — the "molten" knob\r
  punch:  1.50       // contrast curve on the softened metal; 1 = off\r
};\r
\r
// disturbances — all distances in button heights, times in seconds\r
const R = window.__R = {\r
  // press ripple\r
  speed:  1.85,      // how fast the ring expands\r
  width:  0.20,      // ring thickness\r
  decay:  1.35,      // e-fold fade\r
  amp:    1.35,      // how far it displaces the metal field\r
  facet:  0.18,      // depth of the faceting on the wavefront\r
  lobes:  6.0,       // how many facets\r
  sharp:  1.15,      // crest profile: 2 = gaussian swell, ~1 = hard crease\r
  emit:   0.45,      // light the crest carries of its own\r
  // cursor well\r
  ptrRad:  0.55,     // radius of the well\r
  ptrAmp:  0.32,     // how far the sheet is dragged when the cursor is still\r
  ptrFast: 0.40,     // extra drag at full speed\r
  ptrRim:  0.80,     // how much the nearest rim brightens\r
  ptrLag:  0.0016,   // trail: fraction of the gap left after 1s (lower = snappier)\r
  ptrVref: 4.5       // cursor speed, in button heights/sec, that counts as "fast"\r
};\r
\r
if(!gl){\r
  document.body.innerHTML = '<p style="color:#888;font:14px system-ui">WebGL2 is required for this page.</p>';\r
} else {\r
\r
function sh(type, src){\r
  const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);\r
  if(!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + '\\n' + src);\r
  return s;\r
}\r
function prog(fs){\r
  const p = gl.createProgram();\r
  gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT));\r
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));\r
  gl.bindAttribLocation(p, 0, 'position');\r
  gl.linkProgram(p);\r
  if(!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));\r
  const u = {};\r
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);\r
  for(let i=0;i<n;i++){ const info = gl.getActiveUniform(p,i); u[info.name.replace('[0]','')] = gl.getUniformLocation(p, info.name); }\r
  return {p, u};\r
}\r
const pScene = prog(FRAG_SCENE), pRim = prog(FRAG_RIM),\r
      pDown  = prog(FRAG_DOWN),  pBlur = prog(FRAG_BLUR), pComp = prog(FRAG_COMP);\r
\r
const vao = gl.createVertexArray(); gl.bindVertexArray(vao);\r
const vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbo);\r
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);\r
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);\r
\r
const hasFloat = !!gl.getExtension('EXT_color_buffer_half_float');\r
function makeTarget(){\r
  const tex = gl.createTexture();\r
  gl.bindTexture(gl.TEXTURE_2D, tex);\r
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);\r
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);\r
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);\r
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);\r
  const fbo = gl.createFramebuffer();\r
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);\r
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);\r
  return {tex, fbo, w:0, h:0};\r
}\r
function sizeTarget(t, w, h){\r
  if(t.w === w && t.h === h) return;\r
  t.w = w; t.h = h;\r
  gl.bindTexture(gl.TEXTURE_2D, t.tex);\r
  if(hasFloat) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);\r
  else         gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8,   w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);\r
}\r
const T_core = makeTarget(), T_rim = makeTarget(),   // full res\r
      T_s1   = makeTarget(), T_s2  = makeTarget(),   // half res: metal softening\r
      T_a    = makeTarget(), T_b   = makeTarget();   // 1/DOWN: bloom\r
\r
let W = 0, H = 0, DPR = 1, BW = 0, BH = 0, CX = 0, CY = 0;\r
// The bloom buffer is downsampled to keep the button ~129 texels tall at any\r
// size, so one set of blur radii gives a glow of the same *relative* extent\r
// whether this renders at 52px or as a hero.\r
let DOWN = 4;\r
const GLOW_TEX = 129;\r
let needResize = true;\r
\r
function resize(){\r
  const r  = stage.getBoundingClientRect();\r
  const br = btn.getBoundingClientRect();\r
  DPR = Math.min(window.devicePixelRatio || 1, 2);\r
  const w = Math.max(2, Math.round(r.width  * DPR));\r
  const h = Math.max(2, Math.round(r.height * DPR));\r
  if(w !== W || h !== H){ W = w; H = h; cv.width = W; cv.height = H; }\r
  BW = br.width  * DPR; BH = br.height * DPR;\r
  CX = (br.left - r.left) * DPR + BW/2;\r
  CY = H - ((br.top - r.top) * DPR + BH/2);     // gl_FragCoord is y-up\r
  sizeTarget(T_core, W, H); sizeTarget(T_rim, W, H);\r
  const hw = Math.max(2, Math.ceil(W/2)), hh = Math.max(2, Math.ceil(H/2));\r
  sizeTarget(T_s1, hw, hh); sizeTarget(T_s2, hw, hh);\r
  DOWN = Math.max(1, Math.min(4, Math.round(BH / GLOW_TEX)));\r
  const dw = Math.max(2, Math.ceil(W/DOWN)), dh = Math.max(2, Math.ceil(H/DOWN));\r
  sizeTarget(T_a, dw, dh); sizeTarget(T_b, dw, dh);\r
  needResize = false;\r
}\r
new ResizeObserver(() => { needResize = true; }).observe(stage);\r
\r
function drawTo(t){\r
  gl.bindFramebuffer(gl.FRAMEBUFFER, t ? t.fbo : null);\r
  gl.viewport(0, 0, t ? t.w : W, t ? t.h : H);\r
  gl.drawArrays(gl.TRIANGLES, 0, 3);\r
}\r
\r
const uArr = new Float32Array(PKEYS.length);\r
const eArr = new Float32Array(EKEYS.length);\r
let hover = 0, hoverTarget = 0, clock = 0, last = performance.now();\r
\r
// three ripple slots, reused round-robin so rapid taps overlap\r
const RIP = [0,1,2].map(() => ({x:0, y:0, t:-99, on:0}));\r
const ripArr = new Float32Array(12);\r
let ripNext = 0, press = 0, pressTarget = 0;\r
\r
// the cursor well: a target the metal chases, plus how fast it is being moved\r
const ptr = {x:0, y:0}, ptrS = {x:0, y:0};\r
let ptrAmt = 0, ptrSpeed = 0;\r
\r
function addRipple(x, y){\r
  const r = RIP[ripNext];\r
  ripNext = (ripNext + 1) % RIP.length;\r
  r.x = x; r.y = y; r.t = clock; r.on = 1;\r
}\r
// pointer position -> button-height units from the pill centre, +y down\r
function localPt(e){\r
  const b = btn.getBoundingClientRect(), s = b.height;\r
  return [(e.clientX - (b.left + b.width/2)) / s,\r
          (e.clientY - (b.top  + b.height/2)) / s];\r
}\r
\r
const calm = matchMedia('(prefers-reduced-motion: reduce)');\r
let drawn = null;                  // signature of the last frame actually drawn\r
\r
function frame(now){\r
  const dtRaw = (now - last) / 1000; last = now;\r
  const dt = Math.min(dtRaw, 1/20);\r
  if(!calm.matches) clock += dt;\r
\r
  // asymmetric ease: quick to bloom, a touch quicker to die\r
  const k = hoverTarget > hover ? 1 - Math.pow(0.0012, dt) : 1 - Math.pow(0.00012, dt);\r
  hover += (hoverTarget - hover) * k;\r
  if(Math.abs(hoverTarget - hover) < 0.0008) hover = hoverTarget;\r
\r
  // press snaps on and lets go slowly\r
  const pk = pressTarget > press ? 1 - Math.pow(1e-9, dt) : 1 - Math.pow(0.004, dt);\r
  press += (pressTarget - press) * pk;\r
  if(Math.abs(pressTarget - press) < 0.002) press = pressTarget;\r
\r
  for(let i = 0; i < RIP.length; i++){\r
    const r = RIP[i];\r
    if(r.on && clock - r.t > 4) r.on = 0;\r
    ripArr[i*4] = r.x; ripArr[i*4+1] = r.y; ripArr[i*4+2] = r.t; ripArr[i*4+3] = r.on;\r
  }\r
  const ripLive = RIP.some(r => r.on);\r
\r
  // the well trails the cursor and swells with how fast it is being dragged\r
  const lag = 1 - Math.pow(R.ptrLag, dt);\r
  const dx = (ptr.x - ptrS.x) * lag, dy = (ptr.y - ptrS.y) * lag;\r
  ptrS.x += dx; ptrS.y += dy;\r
  const inst = Math.min(Math.hypot(dx, dy) / Math.max(dt, 1e-3) / R.ptrVref, 1);\r
  ptrSpeed += (inst - ptrSpeed) * (1 - Math.pow(inst > ptrSpeed ? 0.001 : 0.02, dt));\r
  const wantWell = (on.over || on.press) ? 1 : 0;\r
  ptrAmt += (wantWell - ptrAmt) * (1 - Math.pow(0.004, dt));\r
  if(Math.abs(wantWell - ptrAmt) < 0.002) ptrAmt = wantWell;\r
\r
  if(needResize) resize();\r
\r
  // The rim keeps travelling even at rest, so the only truly static case is\r
  // reduced motion with nothing in flight.\r
  const sig = (calm.matches && !ripLive && ptrAmt < 0.002)\r
    ? \`\${hover}|\${press}|\${W}|\${H}\` : null;\r
  if(sig !== null && sig === drawn){ requestAnimationFrame(frame); return; }\r
  drawn = sig;\r
\r
  for(let i = 0; i < uArr.length; i++) uArr[i] = P[PKEYS[i]];\r
  for(let i = 0; i < eArr.length; i++) eArr[i] = E[EKEYS[i]];\r
  const bw = Math.max(1.5, 3.2 * (BH/516));      // stroke half-width, device px\r
\r
  // 1. metal + travelling rim, masked to the pill\r
  gl.useProgram(pScene.p);\r
  gl.uniform2f(pScene.u.uC, CX, CY);\r
  gl.uniform2f(pScene.u.uHalf, BW/2, BH/2);\r
  gl.uniform1f(pScene.u.uT, clock);\r
  gl.uniform1f(pScene.u.uHover, hover);\r
  gl.uniform1f(pScene.u.uPress, press);\r
  gl.uniform4fv(pScene.u.uRip, ripArr);\r
  gl.uniform4f(pScene.u.uRipK, R.speed, R.width, R.decay, R.amp);\r
  gl.uniform4f(pScene.u.uRipK2, R.facet, R.lobes, R.sharp, R.emit);\r
  gl.uniform4f(pScene.u.uPtr, ptrS.x, ptrS.y, ptrAmt, ptrSpeed);\r
  gl.uniform4f(pScene.u.uPtrK, R.ptrRad, R.ptrAmp, R.ptrFast, R.ptrRim);\r
  gl.uniform1fv(pScene.u.uP, uArr);\r
  drawTo(T_core);\r
\r
  // 2. rim, kept out of the softening blur so the outline stays razor thin\r
  gl.useProgram(pRim.p);\r
  gl.uniform2f(pRim.u.uC, CX, CY);\r
  gl.uniform2f(pRim.u.uHalf, BW/2, BH/2);\r
  gl.uniform1f(pRim.u.uT, clock);\r
  gl.uniform1f(pRim.u.uBw, bw);\r
  gl.uniform1f(pRim.u.uPress, press);\r
  gl.uniform4fv(pRim.u.uRip, ripArr);\r
  gl.uniform4f(pRim.u.uRipK, R.speed, R.width, R.decay, R.amp);\r
  gl.uniform4f(pRim.u.uRipK2, R.facet, R.lobes, R.sharp, R.emit);\r
  gl.uniform4f(pRim.u.uPtr, ptrS.x, ptrS.y, ptrAmt, ptrSpeed);\r
  gl.uniform4f(pRim.u.uPtrK, R.ptrRad, R.ptrAmp, R.ptrFast, R.ptrRim);\r
  gl.uniform1fv(pRim.u.uE, eArr);\r
  drawTo(T_rim);\r
\r
  // 3. soften the metal — half-res box down, then a separable gaussian.  This\r
  //    is what turns the prismatic ribbons molten rather than etched.\r
  gl.useProgram(pDown.p);\r
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T_core.tex);\r
  gl.uniform1i(pDown.u.uTex, 0);\r
  gl.uniform1f(pDown.u.uAdd, 0);\r
  gl.uniform2f(pDown.u.uDstTexel, 1/T_s1.w, 1/T_s1.h);\r
  gl.uniform2f(pDown.u.uSrcTexel, 1/W, 1/H);\r
  drawTo(T_s1);\r
\r
  gl.useProgram(pBlur.p);\r
  gl.uniform1i(pBlur.u.uTex, 0);\r
  gl.uniform2f(pBlur.u.uTexel, 1/T_s1.w, 1/T_s1.h);\r
  // Target sigma in half-res texels, tied to the button so it scales with any\r
  // size.  One very wide 9-tap pass leaves visible comb ghosts — the taps end\r
  // up further apart than the sigma they are meant to describe — so the blur\r
  // is split into passes whose radii add in quadrature.\r
  const sigTex = C.soften * (BH * 0.5) * 0.95;\r
  if(sigTex > 0.1){\r
    const iters = Math.min(4, Math.max(1, Math.ceil(sigTex / 3.0)));\r
    gl.uniform1f(pBlur.u.uR, sigTex / Math.sqrt(iters) / 1.95);\r
    for(let i = 0; i < iters; i++){\r
      gl.bindTexture(gl.TEXTURE_2D, T_s1.tex); gl.uniform2f(pBlur.u.uDir, 1, 0); drawTo(T_s2);\r
      gl.bindTexture(gl.TEXTURE_2D, T_s2.tex); gl.uniform2f(pBlur.u.uDir, 0, 1); drawTo(T_s1);\r
    }\r
  }\r
\r
  // 4. bloom, fed by the softened metal plus the crisp rim\r
  gl.useProgram(pDown.p);\r
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T_s1.tex);\r
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T_rim.tex);\r
  gl.uniform1i(pDown.u.uTex, 0);\r
  gl.uniform1i(pDown.u.uTex2, 1);\r
  gl.uniform1f(pDown.u.uAdd, 1);\r
  gl.uniform2f(pDown.u.uDstTexel, 1/T_a.w, 1/T_a.h);\r
  gl.uniform2f(pDown.u.uSrcTexel, 1/T_s1.w, 1/T_s1.h);\r
  drawTo(T_a);\r
\r
  gl.useProgram(pBlur.p);\r
  gl.activeTexture(gl.TEXTURE0);\r
  gl.uniform1i(pBlur.u.uTex, 0);\r
  gl.uniform2f(pBlur.u.uTexel, 1/T_a.w, 1/T_a.h);\r
  const rs = C.glowR * (BH / DOWN) / GLOW_TEX;\r
  for(const r of [1.0, 2.3, 5.2, 9.0].map(v => v * rs)){\r
    gl.uniform1f(pBlur.u.uR, r);\r
    gl.bindTexture(gl.TEXTURE_2D, T_a.tex); gl.uniform2f(pBlur.u.uDir, 1, 0); drawTo(T_b);\r
    gl.bindTexture(gl.TEXTURE_2D, T_b.tex); gl.uniform2f(pBlur.u.uDir, 0, 1); drawTo(T_a);\r
  }\r
\r
  // 5. composite\r
  gl.useProgram(pComp.p);\r
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T_s1.tex);  gl.uniform1i(pComp.u.uSoft, 0);\r
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T_rim.tex); gl.uniform1i(pComp.u.uRim, 1);\r
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, T_a.tex);   gl.uniform1i(pComp.u.uGlow, 2);\r
  gl.uniform2f(pComp.u.uRes, W, H);\r
  gl.uniform2f(pComp.u.uC, CX, CY);\r
  gl.uniform2f(pComp.u.uHalf, BW/2, BH/2);\r
  gl.uniform1f(pComp.u.uT, clock);\r
  gl.uniform4fv(pComp.u.uRip, ripArr);\r
  gl.uniform4f(pComp.u.uRipK, R.speed, R.width, R.decay, R.amp);\r
  gl.uniform4f(pComp.u.uRipK2, R.facet, R.lobes, R.sharp, R.emit);\r
  gl.uniform1f(pComp.u.uGlowGain, C.glow);\r
  gl.uniform1f(pComp.u.uGlowIn, C.glowIn);\r
  gl.uniform1f(pComp.u.uOccl, C.occl);\r
  gl.uniform1f(pComp.u.uDim, P.dim);\r
  gl.uniform1f(pComp.u.uPunch, C.punch);\r
  drawTo(null);\r
\r
  requestAnimationFrame(frame);\r
}\r
\r
/* ---------------- interaction ----------------\r
   Hover, press and focus all light the metal; press additionally throws a\r
   ripple from wherever it landed.  Works for mouse, touch and keyboard. */\r
const on = {over:false, press:false, focus:false};\r
const sync = () => {\r
  hoverTarget = (on.over || on.press || on.focus) ? 1 : 0;\r
  pressTarget = on.press ? 1 : 0;\r
  document.body.classList.toggle('hot', hoverTarget > 0.5);\r
  document.body.classList.toggle('press', on.press);\r
};\r
\r
btn.addEventListener('pointerenter', e => {\r
  if(e.pointerType !== 'mouse') return;\r
  // land the well where the cursor actually entered, not where it last was\r
  [ptr.x, ptr.y] = localPt(e);\r
  ptrS.x = ptr.x; ptrS.y = ptr.y; ptrSpeed = 0;\r
  on.over = true; sync();\r
});\r
btn.addEventListener('pointerleave', e => { if(e.pointerType === 'mouse'){ on.over = false; sync(); } });\r
\r
// the cursor drags the metal; tracked on the window so a press can slide off\r
// the button, but only measured while the button is actually engaged\r
window.addEventListener('pointermove', e => {\r
  if(!on.over && !on.press) return;\r
  [ptr.x, ptr.y] = localPt(e);\r
}, {passive:true});\r
\r
btn.addEventListener('pointerdown', e => {\r
  [ptr.x, ptr.y] = localPt(e);\r
  on.press = true; sync();\r
  addRipple(ptr.x, ptr.y);\r
});\r
window.addEventListener('pointerup',     () => { on.press = false; sync(); });\r
window.addEventListener('pointercancel', () => { on.press = false; sync(); });\r
// only keyboard focus keeps it lit — a mouse click shouldn't leave the button\r
// glowing after the pointer has moved away\r
btn.addEventListener('focus', () => {\r
  on.focus = btn.matches(':focus-visible'); sync();\r
});\r
btn.addEventListener('blur', () => { on.focus = false; sync(); });\r
\r
// keyboard activation gets the same treatment, rippling from the centre\r
btn.addEventListener('keydown', e => {\r
  if(e.key !== 'Enter' && e.key !== ' ' || e.repeat) return;\r
  on.press = true; sync(); addRipple(0, 0);\r
});\r
btn.addEventListener('keyup', e => {\r
  if(e.key !== 'Enter' && e.key !== ' ') return;\r
  on.press = false; sync();\r
});\r
\r
resize();\r
requestAnimationFrame(frame);\r
\r
// tiny console hooks for tuning\r
window.__set = (o = {}, e = {}, c = {}, r = {}) => {\r
  Object.assign(P, o); Object.assign(E, e); Object.assign(C, c); Object.assign(R, r);\r
  drawn = null;\r
};\r
window.__hover  = v => { on.over = !!v; sync(); };\r
window.__press  = v => { on.press = !!v; sync(); if(v) addRipple(0, 0); };\r
window.__ripple = (x = 0, y = 0) => addRipple(x, y);\r
window.__seek   = v => { clock = v; drawn = null; };\r
}\r
<\/script>\r
</body>\r
</html>\r
`,v=`
<script id="liquid-metal-button-bridge">
  window.addEventListener('message', event => {
    if(event.source !== parent) return;
    const config = event.data && event.data.liquidMetalButton;
    if(!config) return;
    const text = typeof config.text === 'string' ? config.text.slice(0, 24) : '';
    const label = btn.querySelector('.lbl');
    if(label) label.textContent = text;
    btn.setAttribute('aria-label', text || 'Button');
    if(Number.isFinite(config.pillWidthUnits)) {
      stage.style.setProperty('--bw', 'calc(' + config.pillWidthUnits + ' * var(--u))');
    }
    document.body.style.background = config.embedded ? '#0e0f12' : '';
    stage.style.position = config.embedded ? 'absolute' : '';
    stage.style.top = config.embedded ? '50%' : '';
    stage.style.left = config.embedded ? '50%' : '';
    stage.style.transform = config.embedded ? 'translate(-50%, -50%)' : '';
  });

  btn.addEventListener('click', () => {
    parent.postMessage({ liquidMetalButton: { type: 'activate' } }, '*');
  });
<\/script>`,B=`
<style id="liquid-metal-circle-variant">
  body[data-shape="circle"] .stage {
    --h: clamp(56px, 10vmin, 72px);
    --bw: var(--h);
  }

  body[data-shape="circle"] .btn {
    gap: 0;
  }

  body[data-shape="circle"] .btn .ico {
    width: 28%;
    height: 28%;
  }

  body[data-shape="circle"] .btn .lbl {
    display: none;
  }
</style>`;function C(n){return n==="pill"?b.replace("</body>",`${v}
</body>`):b.replace("</head>",`${B}
</head>`).replace("<body>",'<body data-shape="circle">').replace('<button class="btn" id="btn" type="button">','<button class="btn" id="btn" type="button" aria-label="Add">').replace("</body>",`${v}
</body>`)}const H=b.replace("--bw: calc(1407 * var(--u));","--bw: var(--h);").replace("</style>",`
  /* Circular play-button adapter. The renderer and interaction graph stay
     source-exact; only geometry, finish, outline, and accessible naming vary. */
  body{position:relative}
  .stage{
    --h:88px;
    position:absolute;top:50%;left:50%;
    transform:translate(-50%,-50%);
  }
  #fx{filter:none}
  .btn{flex-direction:column;gap:0}
  .btn:focus-visible{outline:2px solid rgba(255,255,255,.68);outline-offset:4px}
  .btn .ico{
    width:calc(var(--h) * .25);height:calc(var(--h) * .25);
    transform:translateX(calc(var(--h) * .018));
  }
</style>`).replace(`<button class="btn" id="btn" type="button">
    <svg class="ico" viewBox="0 0 115 115" aria-hidden="true">
      <g stroke="currentColor" stroke-width="17" stroke-linecap="round">
        <path d="M57.5 8.5 V106.5"/>
        <path d="M8.5 57.5 H106.5"/>
      </g>
    </svg>
    <span class="lbl">Sign up</span>
  </button>`,`<button class="btn" id="btn" type="button" aria-label="Play">
    <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="currentColor" d="M15.5 10.75a2.2 2.2 0 0 1 3.32-1.9l18.04 13.25a2.35 2.35 0 0 1 0 3.8L18.82 39.15a2.2 2.2 0 0 1-3.32-1.9v-26.5Z"/>
    </svg>
  </button>`).replace("let needResize = true;",`let needResize = true;
let playStrokeWidth = 3;`).replace("const bw = Math.max(1.5, 3.2 * (BH/516));      // stroke half-width, device px","const bw = Math.max(0.5 * DPR, playStrokeWidth * DPR * 0.5); // configurable stroke half-width, device px").replace("window.__seek   = v => { clock = v; drawn = null; };",`window.__seek   = v => { clock = v; drawn = null; };

window.addEventListener('message', event => {
  if(event.source !== parent) return;
  const config = event.data && event.data.liquidMetalPlayButton;
  if(!config) return;
  const diameter = Math.min(160, Math.max(72, Number(config.diameter) || 88));
  const strokeWidth = Math.min(8, Math.max(1, Number(config.strokeWidth) || 3));
  const text = typeof config.text === 'string' ? config.text.slice(0, 24) : 'Play';
  stage.style.setProperty('--h', diameter + 'px');
  playStrokeWidth = strokeWidth;
  btn.setAttribute('aria-label', text.trim() || 'Play');
  cv.style.filter = config.rendering === 'monotone' ? 'grayscale(1) contrast(1.04)' : 'none';
  needResize = true;
  drawn = null;
});`).replace("</body>",`${v}
</body>`);function _(n,a,h,p){return Number.isFinite(n)?Math.min(h,Math.max(a,n)):p}function W({className:n="",variant:a="pill",rendering:h="colored",diameter:p=88,strokeWidth:k=3,text:A,embedded:w=!1,onClick:f}){const y=e.useRef(null),l=e.useRef(null),x=e.useRef(!0),[u,S]=e.useState(!0),[c,T]=e.useState(!1),r=a==="circle"||a==="play"?a:"pill",o=r==="play",d=String(A??(r==="pill"?"Sign up":r==="circle"?"Add":"Play")).slice(0,24),R=r==="pill"?Math.min(3e3,Math.max(1407,820+d.length*94)):void 0,D=e.useMemo(()=>o?H:C(r),[o,r]),i={diameter:_(p,72,160,88),strokeWidth:_(k,1,8,3),rendering:h,text:d},g=e.useCallback(()=>{l.current?.contentWindow?.postMessage({liquidMetalButton:{text:d,pillWidthUnits:R,embedded:w}},"*")},[w,R,d]),m=e.useCallback(()=>{o&&l.current?.contentWindow?.postMessage({liquidMetalPlayButton:i},"*")},[o,i.diameter,i.rendering,i.strokeWidth,i.text]);return e.useEffect(()=>{const s=y.current;if(!s)return;const t=()=>S(x.current&&document.visibilityState!=="hidden"),E=new IntersectionObserver(([M])=>{x.current=M.isIntersecting,t()},{rootMargin:"80px"});return E.observe(s),document.addEventListener("visibilitychange",t),()=>{E.disconnect(),document.removeEventListener("visibilitychange",t)}},[]),e.useEffect(()=>{u||T(!1)},[u]),e.useEffect(()=>{c&&(g(),m())},[c,g,m]),e.useEffect(()=>{if(!f)return;const s=t=>{t.source===l.current?.contentWindow&&t.data?.liquidMetalButton?.type==="activate"&&f()};return window.addEventListener("message",s),()=>window.removeEventListener("message",s)},[f]),P.jsx("div",{ref:y,className:`liquid-metal-button${n?` ${n}`:""}`,"data-state":u?c?"ready":"loading":"paused","data-variant":r,children:u?P.jsx("iframe",{ref:l,className:`liquid-metal-button__frame${c?" is-ready":""}`,title:r==="circle"?"Interactive liquid metal circle button":o?"Interactive liquid metal play button":"Interactive liquid metal button",srcDoc:D,sandbox:"allow-scripts",loading:"eager",onLoad:()=>{T(!0),g(),m()}},r):null})}export{W as LiquidMetalButton};
