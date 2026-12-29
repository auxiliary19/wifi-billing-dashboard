import{r as c,j as l}from"./index-CSieyLX5.js";import{WovenCloth as u,NEUFORM_CRAFT_DEFAULTS as t}from"./NeuformCraftEffects-BsKgRGqJ.js";const p=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="UTF-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">\r
<title>Woven Cloth · Atelier Flag</title>\r
<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"><\/script>\r
<style>\r
  html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #12100d; }\r
  #cloth { display: block; width: 100%; height: 100%; }\r
  #vignette {\r
    position: fixed; inset: 0; pointer-events: none;\r
    background: radial-gradient(84% 76% at 46% 42%, transparent 50%, rgba(14,12,10,.72) 100%);\r
  }\r
</style>\r
</head>\r
<body>\r
<canvas id="cloth"></canvas>\r
<div id="vignette"></div>\r
<script>\r
(() => {\r
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;\r
  const canvas = document.getElementById('cloth');\r
  if (!window.THREE) return;\r
\r
  const TW = 1600, TH = 1030;\r
\r
  // Cut-and-sew geometry, in texture pixels. Everything the flag is made of\r
  // — hoist band, panel seams, hems, topstitching — is laid out from here.\r
  const HOIST = 122;          // heading tape down the pinned edge\r
  const FLY_HEM = 48;         // doubled hem at the flying edge\r
  const EDGE_HEM = 36;        // top and bottom hems\r
  const SEAM_Y = [TH / 3, (TH * 2) / 3];\r
  const SEAM_H = 24;\r
\r
  function surface(w, h) {\r
    const c = document.createElement('canvas');\r
    c.width = w; c.height = h;\r
    return { canvas: c, ctx: c.getContext('2d', { willReadFrequently: true }) };\r
  }\r
\r
  function alpha(ctx) { return ctx.getImageData(0, 0, TW, TH).data; }\r
\r
  // --- masks ---------------------------------------------------------------\r
  // Construction: the raised cloth of the band, the felled seams, the hems.\r
  function makeStructureMask() {\r
    const s = surface(TW, TH), x = s.ctx;\r
    x.fillStyle = '#000'; x.fillRect(0, 0, TW, TH);\r
    x.fillStyle = '#fff';\r
    x.fillRect(0, 0, HOIST, TH);\r
    x.fillRect(TW - FLY_HEM, 0, FLY_HEM, TH);\r
    x.fillRect(0, 0, TW, EDGE_HEM);\r
    x.fillRect(0, TH - EDGE_HEM, TW, EDGE_HEM);\r
    SEAM_Y.forEach((y) => x.fillRect(HOIST, y - SEAM_H / 2, TW - HOIST - FLY_HEM, SEAM_H));\r
    return alpha(x);\r
  }\r
\r
  // Topstitching: every seam and hem gets its own run of thread.\r
  function makeStitchMask() {\r
    const s = surface(TW, TH), x = s.ctx;\r
    x.fillStyle = '#000'; x.fillRect(0, 0, TW, TH);\r
    x.strokeStyle = '#fff';\r
    x.lineWidth = 4;\r
    x.setLineDash([15, 11]);\r
    x.lineCap = 'butt';\r
    const run = (x0, y0, x1, y1) => { x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke(); };\r
\r
    run(16, 0, 16, TH);                 // hoist tape, inner and outer rows\r
    run(HOIST - 16, 0, HOIST - 16, TH);\r
    run(TW - FLY_HEM + 16, 0, TW - FLY_HEM + 16, TH);\r
    run(HOIST, EDGE_HEM - 13, TW - FLY_HEM, EDGE_HEM - 13);\r
    run(HOIST, TH - EDGE_HEM + 13, TW - FLY_HEM, TH - EDGE_HEM + 13);\r
    SEAM_Y.forEach((y) => {\r
      run(HOIST, y - SEAM_H / 2 + 5, TW - FLY_HEM, y - SEAM_H / 2 + 5);\r
      run(HOIST, y + SEAM_H / 2 - 5, TW - FLY_HEM, y + SEAM_H / 2 - 5);\r
    });\r
\r
    // The sewn-on woven label, tacked down on all four sides.\r
    x.setLineDash([11, 9]);\r
    x.lineWidth = 3.5;\r
    x.strokeRect(TW - 470, TH - 214, 300, 104);\r
    x.setLineDash([]);\r
    return alpha(x);\r
  }\r
\r
  // Everything printed: the house lockup, the composition line, the label.\r
  function makeInkMask() {\r
    const s = surface(TW, TH), x = s.ctx;\r
    x.fillStyle = '#000'; x.fillRect(0, 0, TW, TH);\r
    x.fillStyle = '#fff';\r
    x.textAlign = 'center'; x.textBaseline = 'middle';\r
    const cx = HOIST + (TW - HOIST - FLY_HEM) / 2;\r
\r
    x.font = '700 30px "Helvetica Neue", Arial, sans-serif';\r
    x.fillText('A T E L I E R   ·   N O .   4 2', cx, TH * 0.235);\r
\r
    x.font = 'bold 152px Georgia, "Times New Roman", serif';\r
    x.fillText('WOVEN', cx, TH * 0.395);\r
    x.fillText('CLOTH', cx, TH * 0.555);\r
\r
    x.fillRect(cx - 250, TH * 0.645, 500, 4);\r
\r
    x.font = '600 28px "Helvetica Neue", Arial, sans-serif';\r
    x.fillText('100% LINEN  ·  WARP 40s  ·  WEFT 40s  ·  CUT AND SEWN TO ORDER', cx, TH * 0.705);\r
\r
    // Woven label content.\r
    x.font = 'bold 40px Georgia, "Times New Roman", serif';\r
    x.fillText('W C', TW - 320, TH - 184);\r
    x.font = '600 19px "Helvetica Neue", Arial, sans-serif';\r
    x.fillText('THREE PANEL · FLAT FELLED', TW - 320, TH - 144);\r
    return alpha(x);\r
  }\r
\r
  const structure = makeStructureMask();\r
  const stitch = makeStitchMask();\r
  const ink = makeInkMask();\r
\r
  // Plain linen weave — square, matte, slightly irregular in the thread.\r
  function weaveHeight(x, y) {\r
    const p = 7;\r
    const cx = Math.floor(x / p), cy = Math.floor(y / p);\r
    const u = (x % p) / p, v = (y % p) / p;\r
    const warpUp = ((cx + cy) % 2) === 0;\r
    const h = warpUp ? Math.sin(u * Math.PI) : Math.sin(v * Math.PI);\r
    return h + Math.sin(cx * 12.9898) * Math.sin(cy * 4.1414 + 1.9) * 0.22;\r
  }\r
\r
  const height = new Float32Array(TW * TH);\r
  for (let y = 0; y < TH; y++) {\r
    for (let x = 0; x < TW; x++) {\r
      const i = y * TW + x;\r
      const st = structure[i * 4] / 255;\r
      const th = stitch[i * 4] / 255;\r
      height[i] = weaveHeight(x, y) + st * 1.5 + th * 3.4 + (ink[i * 4] / 255) * 0.22;\r
    }\r
  }\r
\r
  function blurHeight(passes) {\r
    const tmp = new Float32Array(TW * TH);\r
    for (let n = 0; n < passes; n++) {\r
      for (let y = 0; y < TH; y++) {\r
        const row = y * TW;\r
        for (let x = 0; x < TW; x++) {\r
          const a = height[row + (x > 0 ? x - 1 : x)], b = height[row + x];\r
          const c = height[row + (x < TW - 1 ? x + 1 : x)];\r
          tmp[row + x] = (a + b + b + c) * 0.25;\r
        }\r
      }\r
      for (let x = 0; x < TW; x++) {\r
        for (let y = 0; y < TH; y++) {\r
          const a = tmp[(y > 0 ? y - 1 : y) * TW + x], b = tmp[y * TW + x];\r
          const c = tmp[(y < TH - 1 ? y + 1 : y) * TW + x];\r
          height[y * TW + x] = (a + b + b + c) * 0.25;\r
        }\r
      }\r
    }\r
  }\r
\r
  function makeAlbedoTexture() {\r
    const s = surface(TW, TH), x = s.ctx;\r
    // Three panels, each cut from its own dye lot.\r
    const lots = ['#ded2b8', '#d8ccb1', '#e2d6bd'];\r
    for (let k = 0; k < 3; k++) {\r
      x.fillStyle = lots[k];\r
      x.fillRect(0, (TH / 3) * k, TW, TH / 3 + 1);\r
    }\r
    const img = x.getImageData(0, 0, TW, TH), d = img.data;\r
    const INK = [33, 48, 77], TAPE = [26, 37, 72], THREAD = [242, 234, 218];\r
    for (let i = 0; i < TW * TH; i++) {\r
      const px = i % TW;\r
      const st = structure[i * 4] / 255;\r
      const th = stitch[i * 4] / 255;\r
      const ik = ink[i * 4] / 255;\r
      const o = i * 4;\r
      const shade = 0.86 + height[i] * 0.14;\r
      let r = d[o] * shade, g = d[o + 1] * shade, b = d[o + 2] * shade;\r
      // The heading tape is indigo canvas; the seams and hems only darken.\r
      if (px < HOIST) {\r
        r += (TAPE[0] - r) * 0.94; g += (TAPE[1] - g) * 0.94; b += (TAPE[2] - b) * 0.94;\r
      } else if (st > 0) {\r
        r *= 1 - st * 0.17; g *= 1 - st * 0.17; b *= 1 - st * 0.15;\r
      }\r
      if (ik > 0 && px >= HOIST) {\r
        r += (INK[0] - r) * ik; g += (INK[1] - g) * ik; b += (INK[2] - b) * ik;\r
      }\r
      if (th > 0) {\r
        r += (THREAD[0] - r) * th * 0.92; g += (THREAD[1] - g) * th * 0.92; b += (THREAD[2] - b) * th * 0.92;\r
      }\r
      d[o] = r; d[o + 1] = g; d[o + 2] = b;\r
    }\r
    x.putImageData(img, 0, 0);\r
    const tex = new THREE.CanvasTexture(s.canvas);\r
    tex.colorSpace = THREE.SRGBColorSpace;\r
    return tex;\r
  }\r
\r
  // Mercerised topstitch thread is the only glossy thing on the flag.\r
  function makeRoughnessTexture() {\r
    const s = surface(TW, TH), x = s.ctx;\r
    const img = x.createImageData(TW, TH), d = img.data;\r
    for (let i = 0; i < TW * TH; i++) {\r
      const th = stitch[i * 4] / 255;\r
      const ik = ink[i * 4] / 255;\r
      let r = 0.86 - height[i] * 0.05 - th * 0.42 - ik * 0.12;\r
      r = Math.max(0.18, Math.min(0.98, r));\r
      const o = i * 4;\r
      d[o] = d[o + 1] = d[o + 2] = r * 255; d[o + 3] = 255;\r
    }\r
    x.putImageData(img, 0, 0);\r
    return new THREE.CanvasTexture(s.canvas);\r
  }\r
\r
  function makeNormalTexture(strength) {\r
    const s = surface(TW, TH);\r
    const img = s.ctx.createImageData(TW, TH), d = img.data;\r
    for (let y = 0; y < TH; y++) {\r
      const yp = y > 0 ? y - 1 : y, yn = y < TH - 1 ? y + 1 : y;\r
      for (let x = 0; x < TW; x++) {\r
        const xp = x > 0 ? x - 1 : x, xn = x < TW - 1 ? x + 1 : x;\r
        const dx = (height[y * TW + xp] - height[y * TW + xn]) * strength;\r
        const dy = (height[yp * TW + x] - height[yn * TW + x]) * strength;\r
        const len = Math.sqrt(dx * dx + dy * dy + 1);\r
        const o = (y * TW + x) * 4;\r
        d[o] = (dx / len * 0.5 + 0.5) * 255;\r
        d[o + 1] = (dy / len * 0.5 + 0.5) * 255;\r
        d[o + 2] = (1 / len * 0.5 + 0.5) * 255;\r
        d[o + 3] = 255;\r
      }\r
    }\r
    s.ctx.putImageData(img, 0, 0);\r
    return new THREE.CanvasTexture(s.canvas);\r
  }\r
\r
  // A photographer's seamless: warm sweep behind, softbox above, bounce left.\r
  function makeStudioEnvironment(renderer) {\r
    const W = 1024, H = 512, s = surface(W, H), x = s.ctx;\r
    const g = x.createLinearGradient(0, 0, 0, H);\r
    g.addColorStop(0, '#2a2620');\r
    g.addColorStop(0.46, '#1a1713');\r
    g.addColorStop(1, '#0d0b09');\r
    x.fillStyle = g; x.fillRect(0, 0, W, H);\r
    const box = (cx, cy, rw, rh, color, a) => {\r
      const grad = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rw, rh));\r
      grad.addColorStop(0, color); grad.addColorStop(1, 'rgba(0,0,0,0)');\r
      x.globalAlpha = a; x.fillStyle = grad;\r
      x.save(); x.translate(cx, cy); x.scale(rw / Math.max(rw, rh), rh / Math.max(rw, rh));\r
      x.beginPath(); x.arc(0, 0, Math.max(rw, rh), 0, Math.PI * 2); x.fill(); x.restore();\r
      x.globalAlpha = 1;\r
    };\r
    box(W * 0.30, H * 0.14, 340, 130, '#fffaf0', 1);\r
    box(W * 0.78, H * 0.40, 220, 200, '#c8d8ea', 0.55);\r
    box(W * 0.06, H * 0.62, 200, 240, '#e8d3ac', 0.5);\r
    const tex = new THREE.CanvasTexture(s.canvas);\r
    tex.mapping = THREE.EquirectangularReflectionMapping;\r
    tex.colorSpace = THREE.SRGBColorSpace;\r
    const pmrem = new THREE.PMREMGenerator(renderer);\r
    pmrem.compileEquirectangularShader();\r
    const env = pmrem.fromEquirectangular(tex).texture;\r
    pmrem.dispose(); tex.dispose();\r
    return env;\r
  }\r
\r
  function makeBackdropTexture() {\r
    const W = 512, H = 320, s = surface(W, H), x = s.ctx;\r
    x.fillStyle = '#100e0b'; x.fillRect(0, 0, W, H);\r
    const g = x.createRadialGradient(W * 0.44, H * 0.36, 0, W * 0.44, H * 0.36, W * 0.60);\r
    g.addColorStop(0, 'rgba(96,84,66,0.95)');\r
    g.addColorStop(0.5, 'rgba(44,38,30,0.6)');\r
    g.addColorStop(1, 'rgba(13,11,9,0)');\r
    x.fillStyle = g; x.fillRect(0, 0, W, H);\r
    const tex = new THREE.CanvasTexture(s.canvas);\r
    tex.colorSpace = THREE.SRGBColorSpace;\r
    return tex;\r
  }\r
\r
  /* ------------------------------------------------------------- scene -- */\r
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });\r
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
  renderer.toneMapping = THREE.ACESFilmicToneMapping;\r
  renderer.toneMappingExposure = 1.16;\r
\r
  const maxAniso = renderer.capabilities.getMaxAnisotropy();\r
  const scene = new THREE.Scene();\r
  scene.background = makeBackdropTexture();\r
  scene.environment = makeStudioEnvironment(renderer);\r
\r
  const BW = 5.0, BH = 2.9;\r
  const GX = 52, GY = 34;\r
  const geo = new THREE.PlaneGeometry(BW, BH, GX, GY);\r
\r
  const albedo = makeAlbedoTexture();\r
  blurHeight(1);\r
  const normalMap = makeNormalTexture(2.6);\r
  const roughnessMap = makeRoughnessTexture();\r
  [albedo, normalMap, roughnessMap].forEach((t) => { t.anisotropy = maxAniso; });\r
\r
  const mat = new THREE.MeshPhysicalMaterial({\r
    map: albedo,\r
    normalMap,\r
    normalScale: new THREE.Vector2(0.55, 0.55),\r
    roughnessMap,\r
    roughness: 1.0,\r
    metalness: 0.0,\r
    side: THREE.DoubleSide,\r
    envMapIntensity: 1.15,\r
    sheen: 0.6,\r
    sheenColor: new THREE.Color('#f3e6cd'),\r
    sheenRoughness: 0.62,\r
  });\r
\r
  const flag = new THREE.Mesh(geo, mat);\r
  const rig = new THREE.Group();\r
  rig.add(flag);\r
  scene.add(rig);\r
\r
  /* ---------------------------------------------------------- hardware -- */\r
  const brass = new THREE.MeshStandardMaterial({ color: 0xb98f47, metalness: 1.0, roughness: 0.32 });\r
  const steel = new THREE.MeshStandardMaterial({ color: 0x8d8f95, metalness: 1.0, roughness: 0.28 });\r
\r
  const HOIST_X = -BW / 2;\r
  const GROMMET_V = [0.09, 0.5, 0.91];       // down the hoist, in 0..1 of BH\r
  const grommets = GROMMET_V.map((v) => {\r
    const g = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.021, 12, 28), brass);\r
    g.position.set(HOIST_X + 0.05, BH / 2 - v * BH, 0);\r
    rig.add(g);\r
    return g;\r
  });\r
\r
  const mast = new THREE.Mesh(\r
    new THREE.CylinderGeometry(0.035, 0.042, BH * 1.5, 18),\r
    steel,\r
  );\r
  mast.position.set(HOIST_X - 0.16, -BH * 0.12, -0.04);\r
  rig.add(mast);\r
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.072, 20, 14), brass);\r
  finial.position.set(HOIST_X - 0.16, -BH * 0.12 + BH * 0.75 + 0.05, -0.04);\r
  rig.add(finial);\r
\r
  // The clips that carry the hoist grommets on the mast.\r
  grommets.forEach((g) => {\r
    const clip = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.011, 10, 22), steel);\r
    clip.position.set(HOIST_X - 0.11, g.position.y, -0.02);\r
    clip.rotation.y = Math.PI / 2.4;\r
    rig.add(clip);\r
  });\r
\r
  /* ------------------------------------------------------------ lights -- */\r
  scene.add(new THREE.HemisphereLight(0xcadcf2, 0x4a3d2c, 0.75));\r
  const key = new THREE.DirectionalLight(0xfff4e0, 2.5);\r
  key.position.set(2.6, 3.4, 3.0); scene.add(key);\r
  const bounce = new THREE.DirectionalLight(0xe6cfa4, 0.85);\r
  bounce.position.set(-3.4, -1.6, 2.0); scene.add(bounce);\r
  const back = new THREE.DirectionalLight(0xfff0d8, 1.5);\r
  back.position.set(-1.6, 1.4, -3.2); scene.add(back);\r
\r
  /* ----------------------------------------------------------- physics --\r
     Pinned down the hoist instead of along the top, so the wave travels out\r
     to the fly and the free corners snap the way a flown flag does. */\r
  const pos = geo.attributes.position;\r
  const N = (GX + 1) * (GY + 1);\r
  const cur = new Float32Array(N * 3), prev = new Float32Array(N * 3), rest = new Float32Array(N * 3);\r
  const pinned = new Uint8Array(N);\r
  const idx = (ix, iy) => ix + iy * (GX + 1);\r
\r
  for (let i = 0; i < N; i++) {\r
    const ax = pos.getX(i), ay = pos.getY(i);\r
    cur[i * 3] = prev[i * 3] = rest[i * 3] = ax;\r
    cur[i * 3 + 1] = prev[i * 3 + 1] = rest[i * 3 + 1] = ay;\r
    cur[i * 3 + 2] = prev[i * 3 + 2] = rest[i * 3 + 2] = 0;\r
  }\r
  for (let iy = 0; iy <= GY; iy++) pinned[idx(0, iy)] = 1;\r
\r
  const restH = BW / GX, restV = BH / GY;\r
  const GRAV = -0.22, DAMP = 0.986, DT = 0.016;\r
\r
  function wind(ix, iy, t) {\r
    const cx = ix / GX, cy = iy / GY;\r
    // Amplitude grows with distance from the hoist: the fly end does the work,\r
    // while a steady outward pull keeps the flag flown rather than limp.\r
    const reach = cx * (0.35 + 0.65 * cx);\r
    const gust = 0.78 + 0.26 * Math.sin(t * 0.53) + 0.14 * Math.sin(t * 1.47 + 0.9);\r
    const travel = t * 4.2 - cx * 6.6;\r
    const fz = (Math.sin(travel) + 0.38 * Math.sin(travel * 1.9 + cy * 2.6)) * 3.4 * reach * gust;\r
    const fy = Math.sin(travel * 0.8 + 1.2) * 0.85 * reach;\r
    const fx = 2.6 * reach * gust;\r
    return [fx, fy, fz];\r
  }\r
\r
  function solve(a, b, rl) {\r
    const ax = cur[a * 3], ay = cur[a * 3 + 1], az = cur[a * 3 + 2];\r
    let dx = cur[b * 3] - ax, dy = cur[b * 3 + 1] - ay, dz = cur[b * 3 + 2] - az;\r
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;\r
    const diff = (d - rl) / d * 0.5;\r
    dx *= diff; dy *= diff; dz *= diff;\r
    const pa = pinned[a], pb = pinned[b];\r
    if (!pa && !pb) {\r
      cur[a * 3] += dx; cur[a * 3 + 1] += dy; cur[a * 3 + 2] += dz;\r
      cur[b * 3] -= dx; cur[b * 3 + 1] -= dy; cur[b * 3 + 2] -= dz;\r
    } else if (pa && !pb) { cur[b * 3] -= dx * 2; cur[b * 3 + 1] -= dy * 2; cur[b * 3 + 2] -= dz * 2; }\r
    else if (!pa && pb) { cur[a * 3] += dx * 2; cur[a * 3 + 1] += dy * 2; cur[a * 3 + 2] += dz * 2; }\r
  }\r
\r
  function step(t) {\r
    for (let iy = 0; iy <= GY; iy++) {\r
      for (let ix = 0; ix <= GX; ix++) {\r
        const i = idx(ix, iy);\r
        if (pinned[i]) continue;\r
        const f = wind(ix, iy, t);\r
        for (let k = 0; k < 3; k++) {\r
          const j = i * 3 + k;\r
          const a = k === 0 ? f[0] : k === 1 ? f[1] + GRAV : f[2];\r
          const v = (cur[j] - prev[j]) * DAMP;\r
          prev[j] = cur[j];\r
          cur[j] = cur[j] + v + a * DT * DT;\r
        }\r
      }\r
    }\r
    for (let it = 0; it < 4; it++) {\r
      for (let iy = 0; iy <= GY; iy++) for (let ix = 0; ix < GX; ix++) solve(idx(ix, iy), idx(ix + 1, iy), restH);\r
      for (let iy = 0; iy < GY; iy++) for (let ix = 0; ix <= GX; ix++) solve(idx(ix, iy), idx(ix, iy + 1), restV);\r
    }\r
    // The heading tape is sewn to a rigid edge; hold it exactly.\r
    for (let iy = 0; iy <= GY; iy++) {\r
      const i = idx(0, iy);\r
      for (let k = 0; k < 3; k++) { cur[i * 3 + k] = rest[i * 3 + k]; prev[i * 3 + k] = rest[i * 3 + k]; }\r
    }\r
  }\r
\r
  function commit() {\r
    for (let i = 0; i < N; i++) pos.setXYZ(i, cur[i * 3], cur[i * 3 + 1], cur[i * 3 + 2]);\r
    pos.needsUpdate = true;\r
    geo.computeVertexNormals();\r
  }\r
\r
  /* --------------------------------------------------------------- fit -- */\r
  let camera;\r
  function fit() {\r
    const w = window.innerWidth, h = window.innerHeight;\r
    renderer.setSize(w, h, false);\r
    const aspect = w / h;\r
    camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);\r
    const vFit = (BH * 1.12 / 2) / Math.tan(40 * Math.PI / 360);\r
    const hFit = ((BW + 1.0) / 2) / Math.tan(40 * Math.PI / 360) / aspect;\r
    camera.position.set(0.10, 0.06, Math.max(vFit, hFit) * 1.13 + 0.30);\r
    camera.lookAt(0.10, 0.0, 0);\r
  }\r
  window.addEventListener('resize', fit);\r
  fit();\r
\r
  function draw(t) {\r
    // The mast leans a few degrees so the flag is never seen dead flat.\r
    rig.rotation.y = -0.16 + Math.sin(t * 0.11) * 0.045;\r
    rig.rotation.z = Math.sin(t * 0.08 + 0.7) * 0.012;\r
    camera.position.y = 0.06 + Math.sin(t * 0.15) * 0.06;\r
    camera.lookAt(0.10, 0.0, 0);\r
    renderer.render(scene, camera);\r
  }\r
\r
  let running = false, raf = 0, t = 0;\r
  function loop() {\r
    if (!running) return;\r
    t += DT;\r
    step(t); commit(); draw(t);\r
    raf = requestAnimationFrame(loop);\r
  }\r
  function start() { if (running) return; running = true; raf = requestAnimationFrame(loop); }\r
  function stop() { running = false; cancelAnimationFrame(raf); }\r
\r
  window.__seek = (time) => {\r
    const target = Math.max(0, time);\r
    if (target < t) { t = 0; for (let i = 0; i < N * 3; i++) { cur[i] = rest[i]; prev[i] = rest[i]; } }\r
    while (t < target - DT * 0.5) { t += DT; step(t); }\r
    commit(); draw(t);\r
  };\r
\r
  for (let s = 0; s < 160; s++) step(s * DT);\r
  t = 160 * DT;\r
  if (reduce) {\r
    commit(); draw(t);\r
  } else {\r
    start();\r
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));\r
  }\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,m=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="UTF-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">\r
<title>Woven Cloth · Iridescent Silk</title>\r
<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"><\/script>\r
<style>\r
  html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #05060d; }\r
  #cloth { display: block; width: 100%; height: 100%; }\r
  #vignette {\r
    position: fixed; inset: 0; pointer-events: none;\r
    background: radial-gradient(78% 70% at 50% 44%, transparent 46%, rgba(3,4,10,.78) 100%);\r
  }\r
</style>\r
</head>\r
<body>\r
<canvas id="cloth"></canvas>\r
<div id="vignette"></div>\r
<script>\r
(() => {\r
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;\r
  const canvas = document.getElementById('cloth');\r
  if (!window.THREE) return;\r
\r
  /* ---------------------------------------------------------------- maps --\r
     Everything the silk needs is drawn once into 2D canvases: a satin weave\r
     height field, the wordmark woven into it as raised warp floats, and a\r
     smooth film-thickness field that makes the interference colour travel. */\r
\r
  const TW = 1600, TH = 1000;\r
\r
  function surface(w, h) {\r
    const c = document.createElement('canvas');\r
    c.width = w; c.height = h;\r
    return { canvas: c, ctx: c.getContext('2d', { willReadFrequently: true }) };\r
  }\r
\r
  // Wordmark drawn once as a white-on-black coverage mask.\r
  function makeWordmarkMask() {\r
    const s = surface(TW, TH), x = s.ctx;\r
    x.fillStyle = '#000'; x.fillRect(0, 0, TW, TH);\r
    x.fillStyle = '#fff';\r
    x.textAlign = 'center'; x.textBaseline = 'middle';\r
    x.font = 'bold 96px Georgia, "Times New Roman", serif';\r
    x.fillText('W C', TW / 2, 208);\r
    x.font = '700 30px "Helvetica Neue", Arial, sans-serif';\r
    x.fillText('· A T E L I E R ·', TW / 2, 278);\r
    x.font = 'bold 150px Georgia, "Times New Roman", serif';\r
    x.fillText('WOVEN', TW / 2, 452);\r
    x.fillText('CLOTH', TW / 2, 600);\r
    x.font = '700 38px "Helvetica Neue", Arial, sans-serif';\r
    x.fillText('I R I D E S C E N T   S I L K', TW / 2, 718);\r
    // Hairline frame, woven as a raised rib rather than printed.\r
    x.strokeStyle = '#fff'; x.lineWidth = 7;\r
    x.strokeRect(64, 64, TW - 128, TH - 128);\r
    x.lineWidth = 3;\r
    x.strokeRect(92, 92, TW - 184, TH - 184);\r
    return x.getImageData(0, 0, TW, TH).data;\r
  }\r
\r
  // Five-harness satin: long warp floats broken by a scattered binding point.\r
  function weaveHeight(x, y) {\r
    const p = 8;\r
    const cx = Math.floor(x / p), cy = Math.floor(y / p);\r
    const u = (x % p) / p, v = (y % p) / p;\r
    const binding = ((cx * 2 + cy) % 5) === 0;\r
    const profile = (t) => Math.sin(t * Math.PI);\r
    let h = binding ? profile(v) * 0.9 : profile(u);\r
    // Slubs: a few threads run thicker than their neighbours.\r
    h += Math.sin(cx * 12.9898) * Math.sin(cx * 4.1414 + 2.3) * 0.16;\r
    h += Math.sin(cy * 7.233 + 1.7) * 0.06;\r
    return h;\r
  }\r
\r
  function valueNoise(seed) {\r
    const G = 64, grid = new Float32Array(G * G);\r
    let s = seed;\r
    const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;\r
    for (let i = 0; i < G * G; i++) grid[i] = rnd();\r
    const smooth = (t) => t * t * (3 - 2 * t);\r
    return (u, v) => {\r
      const fx = u * G, fy = v * G;\r
      const ix = Math.floor(fx), iy = Math.floor(fy);\r
      const tx = smooth(fx - ix), ty = smooth(fy - iy);\r
      const at = (a, b) => grid[((b % G) + G) % G * G + ((a % G) + G) % G];\r
      const a = at(ix, iy), b = at(ix + 1, iy), c = at(ix, iy + 1), d = at(ix + 1, iy + 1);\r
      return (a + (b - a) * tx) + ((c + (d - c) * tx) - (a + (b - a) * tx)) * ty;\r
    };\r
  }\r
\r
  const mask = makeWordmarkMask();\r
\r
  // One pass builds the height field; albedo, normal and roughness share it.\r
  const height = new Float32Array(TW * TH);\r
  for (let y = 0; y < TH; y++) {\r
    for (let x = 0; x < TW; x++) {\r
      const i = y * TW + x;\r
      const m = mask[i * 4] / 255;\r
      // Inside a letter the warp floats ride higher and longer.\r
      height[i] = weaveHeight(x, y) * (1 - m * 0.30) + m * 1.15;\r
    }\r
  }\r
\r
  function blurHeight(passes) {\r
    const tmp = new Float32Array(TW * TH);\r
    for (let n = 0; n < passes; n++) {\r
      for (let y = 0; y < TH; y++) {\r
        const row = y * TW;\r
        for (let x = 0; x < TW; x++) {\r
          const a = height[row + (x > 0 ? x - 1 : x)];\r
          const b = height[row + x];\r
          const c = height[row + (x < TW - 1 ? x + 1 : x)];\r
          tmp[row + x] = (a + b + b + c) * 0.25;\r
        }\r
      }\r
      for (let x = 0; x < TW; x++) {\r
        for (let y = 0; y < TH; y++) {\r
          const a = tmp[(y > 0 ? y - 1 : y) * TW + x];\r
          const b = tmp[y * TW + x];\r
          const c = tmp[(y < TH - 1 ? y + 1 : y) * TW + x];\r
          height[y * TW + x] = (a + b + b + c) * 0.25;\r
        }\r
      }\r
    }\r
  }\r
\r
  function makeNormalTexture(strength) {\r
    const s = surface(TW, TH);\r
    const img = s.ctx.createImageData(TW, TH), d = img.data;\r
    for (let y = 0; y < TH; y++) {\r
      const yp = y > 0 ? y - 1 : y, yn = y < TH - 1 ? y + 1 : y;\r
      for (let x = 0; x < TW; x++) {\r
        const xp = x > 0 ? x - 1 : x, xn = x < TW - 1 ? x + 1 : x;\r
        const dx = (height[y * TW + xp] - height[y * TW + xn]) * strength;\r
        const dy = (height[yp * TW + x] - height[yn * TW + x]) * strength;\r
        const len = Math.sqrt(dx * dx + dy * dy + 1);\r
        const o = (y * TW + x) * 4;\r
        d[o] = (dx / len * 0.5 + 0.5) * 255;\r
        d[o + 1] = (dy / len * 0.5 + 0.5) * 255;\r
        d[o + 2] = (1 / len * 0.5 + 0.5) * 255;\r
        d[o + 3] = 255;\r
      }\r
    }\r
    s.ctx.putImageData(img, 0, 0);\r
    return new THREE.CanvasTexture(s.canvas);\r
  }\r
\r
  function makeAlbedoTexture() {\r
    const s = surface(TW, TH), x = s.ctx;\r
    const g = x.createLinearGradient(0, 0, TW * 0.35, TH);\r
    g.addColorStop(0, '#161033');\r
    g.addColorStop(0.45, '#0d1030');\r
    g.addColorStop(1, '#100b26');\r
    x.fillStyle = g; x.fillRect(0, 0, TW, TH);\r
    const img = x.getImageData(0, 0, TW, TH), d = img.data;\r
    for (let i = 0; i < TW * TH; i++) {\r
      const m = mask[i * 4] / 255;\r
      const shade = 0.88 + height[i] * 0.10;\r
      const o = i * 4;\r
      d[o] = Math.min(255, d[o] * shade + m * 96);\r
      d[o + 1] = Math.min(255, d[o + 1] * shade + m * 78);\r
      d[o + 2] = Math.min(255, d[o + 2] * shade + m * 118);\r
    }\r
    x.putImageData(img, 0, 0);\r
    const tex = new THREE.CanvasTexture(s.canvas);\r
    tex.colorSpace = THREE.SRGBColorSpace;\r
    return tex;\r
  }\r
\r
  // Satin floats inside the letters read glossier than the matte ground.\r
  function makeRoughnessTexture() {\r
    const s = surface(TW, TH), x = s.ctx;\r
    const img = x.createImageData(TW, TH), d = img.data;\r
    const grain = valueNoise(9271);\r
    for (let y = 0; y < TH; y++) {\r
      for (let xx = 0; xx < TW; xx++) {\r
        const i = y * TW + xx;\r
        const m = mask[i * 4] / 255;\r
        const n = grain(xx / TW * 5, y / TH * 5);\r
        let r = 0.30 - height[i] * 0.07 + n * 0.09 - m * 0.16;\r
        r = Math.max(0.04, Math.min(0.8, r));\r
        const o = i * 4;\r
        d[o] = d[o + 1] = d[o + 2] = r * 255; d[o + 3] = 255;\r
      }\r
    }\r
    x.putImageData(img, 0, 0);\r
    return new THREE.CanvasTexture(s.canvas);\r
  }\r
\r
  // Film thickness drives the interference hue; broad and smooth so the\r
  // colour sweeps across the folds instead of flickering per-thread.\r
  function makeThicknessTexture() {\r
    const W = 512, H = 320, s = surface(W, H), x = s.ctx;\r
    const img = x.createImageData(W, H), d = img.data;\r
    const a = valueNoise(4471), b = valueNoise(88231);\r
    for (let y = 0; y < H; y++) {\r
      for (let xx = 0; xx < W; xx++) {\r
        const u = xx / W, v = y / H;\r
        const n = a(u * 3.4, v * 2.4) * 0.58 + b(u * 8.5, v * 5.6) * 0.42;\r
        const o = (y * W + xx) * 4;\r
        const sweep = 0.5 + 0.42 * Math.sin(u * Math.PI * 2 - v * 1.15);\r
        const t = Math.max(0, Math.min(1, sweep + (n - 0.5) * 0.26));\r
        d[o] = d[o + 1] = d[o + 2] = t * 255; d[o + 3] = 255;\r
      }\r
    }\r
    x.putImageData(img, 0, 0);\r
    return new THREE.CanvasTexture(s.canvas);\r
  }\r
\r
  /* ------------------------------------------------------- environment --\r
     A small studio painted into an equirectangular canvas: three softboxes\r
     of different colour temperature, which is what the iridescent film has\r
     to break apart into colour. */\r
  function makeStudioEnvironment(renderer) {\r
    const W = 1024, H = 512, s = surface(W, H), x = s.ctx;\r
    const g = x.createLinearGradient(0, 0, 0, H);\r
    g.addColorStop(0, '#0a0c1c');\r
    g.addColorStop(0.5, '#05060e');\r
    g.addColorStop(1, '#02030a');\r
    x.fillStyle = g; x.fillRect(0, 0, W, H);\r
\r
    const box = (cx, cy, w, h, color, alpha) => {\r
      const grad = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h));\r
      grad.addColorStop(0, color);\r
      grad.addColorStop(1, 'rgba(0,0,0,0)');\r
      x.globalAlpha = alpha;\r
      x.fillStyle = grad;\r
      x.save(); x.translate(cx, cy); x.scale(w / Math.max(w, h), h / Math.max(w, h));\r
      x.beginPath(); x.arc(0, 0, Math.max(w, h), 0, Math.PI * 2); x.fill();\r
      x.restore();\r
      x.globalAlpha = 1;\r
    };\r
\r
    box(W * 0.24, H * 0.20, 300, 120, '#fff3e2', 1);      // warm key overhead\r
    box(W * 0.74, H * 0.34, 230, 190, '#7fd8ff', 0.95);   // cool side fill\r
    box(W * 0.52, H * 0.86, 340, 130, '#ff5fa8', 0.55);   // magenta bounce\r
    box(W * 0.02, H * 0.55, 160, 220, '#9d7bff', 0.5);    // violet rim\r
\r
    const tex = new THREE.CanvasTexture(s.canvas);\r
    tex.mapping = THREE.EquirectangularReflectionMapping;\r
    tex.colorSpace = THREE.SRGBColorSpace;\r
    const pmrem = new THREE.PMREMGenerator(renderer);\r
    pmrem.compileEquirectangularShader();\r
    const env = pmrem.fromEquirectangular(tex).texture;\r
    pmrem.dispose();\r
    tex.dispose();\r
    return env;\r
  }\r
\r
  function makeBackdropTexture() {\r
    const W = 512, H = 320, s = surface(W, H), x = s.ctx;\r
    x.fillStyle = '#04050c'; x.fillRect(0, 0, W, H);\r
    const g = x.createRadialGradient(W * 0.5, H * 0.42, 0, W * 0.5, H * 0.42, W * 0.62);\r
    g.addColorStop(0, 'rgba(58,42,120,0.85)');\r
    g.addColorStop(0.45, 'rgba(22,20,58,0.55)');\r
    g.addColorStop(1, 'rgba(3,4,11,0)');\r
    x.fillStyle = g; x.fillRect(0, 0, W, H);\r
    const tex = new THREE.CanvasTexture(s.canvas);\r
    tex.colorSpace = THREE.SRGBColorSpace;\r
    return tex;\r
  }\r
\r
  /* ------------------------------------------------------------- scene -- */\r
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });\r
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
  renderer.toneMapping = THREE.ACESFilmicToneMapping;\r
  renderer.toneMappingExposure = 1.48;\r
\r
  const maxAniso = renderer.capabilities.getMaxAnisotropy();\r
  const scene = new THREE.Scene();\r
  scene.background = makeBackdropTexture();\r
  scene.environment = makeStudioEnvironment(renderer);\r
\r
  const BW = 4.7, BH = 2.8;\r
  const GX = 56, GY = 40;\r
  const geo = new THREE.PlaneGeometry(BW, BH, GX, GY);\r
\r
  const albedo = makeAlbedoTexture();\r
  blurHeight(2);\r
  const normalMap = makeNormalTexture(2.4);\r
  const roughnessMap = makeRoughnessTexture();\r
  const thicknessMap = makeThicknessTexture();\r
  thicknessMap.wrapS = THREE.RepeatWrapping;\r
  [albedo, normalMap, roughnessMap, thicknessMap].forEach((t) => { t.anisotropy = maxAniso; });\r
\r
  const mat = new THREE.MeshPhysicalMaterial({\r
    map: albedo,\r
    normalMap,\r
    normalScale: new THREE.Vector2(0.24, 0.24),\r
    roughnessMap,\r
    roughness: 1.0,\r
    metalness: 0.45,\r
    side: THREE.DoubleSide,\r
    envMapIntensity: 2.6,\r
    iridescence: 1.0,\r
    iridescenceIOR: 2.2,\r
    iridescenceThicknessRange: [300, 820],\r
    iridescenceThicknessMap: thicknessMap,\r
    sheen: 0.3,\r
    sheenColor: new THREE.Color('#a9d9ff'),\r
    sheenRoughness: 0.32,\r
  });\r
\r
  const mesh = new THREE.Mesh(geo, mat);\r
  scene.add(mesh);\r
\r
  scene.add(new THREE.AmbientLight(0x3b3676, 0.55));\r
  const key = new THREE.DirectionalLight(0xffeede, 2.1);\r
  key.position.set(-3.1, 3.2, 3.4); scene.add(key);\r
  const rimCool = new THREE.DirectionalLight(0x3fbcff, 2.9);\r
  rimCool.position.set(3.6, 0.6, 2.2); scene.add(rimCool);\r
  const rimWarm = new THREE.DirectionalLight(0xff3d8e, 2.4);\r
  rimWarm.position.set(0.4, -2.6, 1.6); scene.add(rimWarm);\r
  const fill = new THREE.DirectionalLight(0x9d7bff, 1.6);\r
  fill.position.set(-3.2, -1.0, 2.6); scene.add(fill);\r
\r
  /* ----------------------------------------------------------- physics --\r
     The parent's Verlet sheet, run finer and slower so the specular travels\r
     over the folds instead of chattering. The pinned top row is driven on a\r
     shallow standing wave, which is what sets the vertical folds. */\r
  const pos = geo.attributes.position;\r
  const N = (GX + 1) * (GY + 1);\r
  const cur = new Float32Array(N * 3), prev = new Float32Array(N * 3), rest = new Float32Array(N * 3);\r
  const pinned = new Uint8Array(N);\r
\r
  for (let i = 0; i < N; i++) {\r
    const ax = pos.getX(i), ay = pos.getY(i);\r
    cur[i * 3] = prev[i * 3] = rest[i * 3] = ax;\r
    cur[i * 3 + 1] = prev[i * 3 + 1] = rest[i * 3 + 1] = ay;\r
    cur[i * 3 + 2] = prev[i * 3 + 2] = rest[i * 3 + 2] = 0;\r
  }\r
  for (let ix = 0; ix <= GX; ix++) pinned[ix] = 1;\r
\r
  const idx = (ix, iy) => ix + iy * (GX + 1);\r
  const restH = BW / GX, restV = BH / GY;\r
  const GRAV = -2.15, DAMP = 0.989, DT = 0.016;\r
\r
  function wind(ix, iy, t) {\r
    const cx = ix / GX, cy = iy / GY;\r
    const travel = t * 1.15 - cy * 3.4;\r
    const gust = 0.52 + 0.34 * Math.sin(t * 0.44) + 0.16 * Math.sin(t * 1.31 + 1.1);\r
    const amp = 2.15 * cy;\r
    const fz = (Math.sin(travel + cx * 2.6) + 0.46 * Math.sin(travel * 1.55 + cx * 5.1)) * amp * gust;\r
    const fx = Math.sin(t * 0.6 + cy * 1.9) * 0.9 * cy * (cx - 0.5);\r
    return [fx, -0.3 * cy, fz];\r
  }\r
\r
  // Standing folds: the rail the silk hangs from breathes in and out.\r
  function railZ(ix, t) {\r
    const cx = ix / GX;\r
    return Math.sin(cx * Math.PI * 3.0 + t * 0.22) * 0.15\r
         + Math.sin(cx * Math.PI * 5.0 - t * 0.15) * 0.05;\r
  }\r
\r
  function solve(a, b, rl) {\r
    const ax = cur[a * 3], ay = cur[a * 3 + 1], az = cur[a * 3 + 2];\r
    let dx = cur[b * 3] - ax, dy = cur[b * 3 + 1] - ay, dz = cur[b * 3 + 2] - az;\r
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;\r
    const diff = (d - rl) / d * 0.5;\r
    dx *= diff; dy *= diff; dz *= diff;\r
    const pa = pinned[a], pb = pinned[b];\r
    if (!pa && !pb) {\r
      cur[a * 3] += dx; cur[a * 3 + 1] += dy; cur[a * 3 + 2] += dz;\r
      cur[b * 3] -= dx; cur[b * 3 + 1] -= dy; cur[b * 3 + 2] -= dz;\r
    } else if (pa && !pb) { cur[b * 3] -= dx * 2; cur[b * 3 + 1] -= dy * 2; cur[b * 3 + 2] -= dz * 2; }\r
    else if (!pa && pb) { cur[a * 3] += dx * 2; cur[a * 3 + 1] += dy * 2; cur[a * 3 + 2] += dz * 2; }\r
  }\r
\r
  function step(t) {\r
    for (let iy = 0; iy <= GY; iy++) {\r
      for (let ix = 0; ix <= GX; ix++) {\r
        const i = idx(ix, iy);\r
        if (pinned[i]) continue;\r
        const f = wind(ix, iy, t);\r
        for (let k = 0; k < 3; k++) {\r
          const j = i * 3 + k;\r
          const a = k === 0 ? f[0] : k === 1 ? f[1] + GRAV : f[2];\r
          const v = (cur[j] - prev[j]) * DAMP;\r
          prev[j] = cur[j];\r
          cur[j] = cur[j] + v + a * DT * DT;\r
        }\r
      }\r
    }\r
    for (let it = 0; it < 4; it++) {\r
      for (let iy = 0; iy <= GY; iy++) for (let ix = 0; ix < GX; ix++) solve(idx(ix, iy), idx(ix + 1, iy), restH);\r
      for (let iy = 0; iy < GY; iy++) for (let ix = 0; ix <= GX; ix++) solve(idx(ix, iy), idx(ix, iy + 1), restV);\r
    }\r
    for (let ix = 0; ix <= GX; ix++) {\r
      const i = ix, z = railZ(ix, t);\r
      cur[i * 3] = prev[i * 3] = rest[i * 3];\r
      cur[i * 3 + 1] = prev[i * 3 + 1] = rest[i * 3 + 1];\r
      cur[i * 3 + 2] = prev[i * 3 + 2] = z;\r
    }\r
  }\r
\r
  function commit() {\r
    for (let i = 0; i < N; i++) pos.setXYZ(i, cur[i * 3], cur[i * 3 + 1], cur[i * 3 + 2]);\r
    pos.needsUpdate = true;\r
    geo.computeVertexNormals();\r
  }\r
\r
  /* -------------------------------------------------------------- bloom --\r
     Scene into a half-float target, a bright pass at quarter resolution,\r
     two separable blurs, then one composite that tone-maps to the screen. */\r
  const rtScene = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });\r
  const rtA = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });\r
  const rtB = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });\r
  [rtScene, rtA, rtB].forEach((rt) => {\r
    rt.texture.minFilter = THREE.LinearFilter;\r
    rt.texture.magFilter = THREE.LinearFilter;\r
    rt.texture.generateMipmaps = false;\r
  });\r
\r
  const quadGeo = new THREE.PlaneGeometry(2, 2);\r
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);\r
  const quadScene = new THREE.Scene();\r
  const quad = new THREE.Mesh(quadGeo, null);\r
  quadScene.add(quad);\r
\r
  const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';\r
\r
  const brightMat = new THREE.ShaderMaterial({\r
    uniforms: { tDiffuse: { value: null }, threshold: { value: 0.72 } },\r
    vertexShader: VERT,\r
    fragmentShader: [\r
      'uniform sampler2D tDiffuse; uniform float threshold; varying vec2 vUv;',\r
      'void main(){',\r
      '  vec3 c = texture2D(tDiffuse, vUv).rgb;',\r
      '  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));',\r
      '  float k = max(l - threshold, 0.0) / max(l, 1e-4);',\r
      '  gl_FragColor = vec4(c * k, 1.0);',\r
      '}',\r
    ].join('\\n'),\r
  });\r
\r
  const blurMat = new THREE.ShaderMaterial({\r
    uniforms: { tDiffuse: { value: null }, direction: { value: new THREE.Vector2(1, 0) } },\r
    vertexShader: VERT,\r
    fragmentShader: [\r
      'uniform sampler2D tDiffuse; uniform vec2 direction; varying vec2 vUv;',\r
      'void main(){',\r
      '  vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.2270270270;',\r
      '  sum += texture2D(tDiffuse, vUv + direction * 1.3846153846).rgb * 0.3162162162;',\r
      '  sum += texture2D(tDiffuse, vUv - direction * 1.3846153846).rgb * 0.3162162162;',\r
      '  sum += texture2D(tDiffuse, vUv + direction * 3.2307692308).rgb * 0.0702702703;',\r
      '  sum += texture2D(tDiffuse, vUv - direction * 3.2307692308).rgb * 0.0702702703;',\r
      '  gl_FragColor = vec4(sum, 1.0);',\r
      '}',\r
    ].join('\\n'),\r
  });\r
\r
  const compositeMat = new THREE.ShaderMaterial({\r
    uniforms: { tDiffuse: { value: null }, tBloom: { value: null }, strength: { value: 0.62 } },\r
    vertexShader: VERT,\r
    fragmentShader: [\r
      'uniform sampler2D tDiffuse; uniform sampler2D tBloom; uniform float strength; varying vec2 vUv;',\r
      'void main(){',\r
      '  vec3 base = texture2D(tDiffuse, vUv).rgb;',\r
      '  vec3 glow = texture2D(tBloom, vUv).rgb;',\r
      '  gl_FragColor = vec4(base + glow * strength, 1.0);',\r
      '  #include <tonemapping_fragment>',\r
      '  #include <colorspace_fragment>',\r
      '}',\r
    ].join('\\n'),\r
  });\r
\r
  function blit(material, target) {\r
    quad.material = material;\r
    renderer.setRenderTarget(target);\r
    renderer.render(quadScene, quadCam);\r
  }\r
\r
  /* --------------------------------------------------------------- fit -- */\r
  let camera, cw = 1, ch = 1;\r
  function fit() {\r
    cw = window.innerWidth; ch = window.innerHeight;\r
    renderer.setSize(cw, ch, false);\r
    const dpr = renderer.getPixelRatio();\r
    const pw = Math.max(2, Math.floor(cw * dpr)), ph = Math.max(2, Math.floor(ch * dpr));\r
    rtScene.setSize(pw, ph);\r
    rtA.setSize(Math.max(2, pw >> 2), Math.max(2, ph >> 2));\r
    rtB.setSize(Math.max(2, pw >> 2), Math.max(2, ph >> 2));\r
    const aspect = cw / ch;\r
    camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);\r
    const vFit = (BH / 2) / Math.tan(40 * Math.PI / 360);\r
    const hFit = (BW / 2) / Math.tan(40 * Math.PI / 360) / aspect;\r
    camera.position.set(0, 0.02, Math.max(vFit, hFit) * 0.98 + 0.24);\r
    camera.lookAt(0, -0.04, 0);\r
  }\r
  window.addEventListener('resize', fit);\r
  fit();\r
\r
  function draw(t) {\r
    thicknessMap.offset.x = (t * 0.028) % 1;\r
    // Slow parallax so the highlight sweeps rather than sits.\r
    const base = camera.position.z;\r
    camera.position.x = Math.sin(t * 0.13) * 0.30;\r
    camera.position.y = 0.02 + Math.sin(t * 0.17 + 1.4) * 0.12;\r
    camera.position.z = base;\r
    camera.lookAt(0, -0.04, 0);\r
\r
    renderer.setRenderTarget(rtScene);\r
    renderer.clear();\r
    renderer.render(scene, camera);\r
\r
    brightMat.uniforms.tDiffuse.value = rtScene.texture;\r
    blit(brightMat, rtA);\r
    blurMat.uniforms.tDiffuse.value = rtA.texture;\r
    blurMat.uniforms.direction.value.set(1 / rtA.width, 0);\r
    blit(blurMat, rtB);\r
    blurMat.uniforms.tDiffuse.value = rtB.texture;\r
    blurMat.uniforms.direction.value.set(0, 1 / rtA.height);\r
    blit(blurMat, rtA);\r
\r
    compositeMat.uniforms.tDiffuse.value = rtScene.texture;\r
    compositeMat.uniforms.tBloom.value = rtA.texture;\r
    renderer.setRenderTarget(null);\r
    blit(compositeMat, null);\r
  }\r
\r
  let running = false, raf = 0, t = 0;\r
  function loop() {\r
    if (!running) return;\r
    t += DT;\r
    step(t); commit(); draw(t);\r
    raf = requestAnimationFrame(loop);\r
  }\r
  function start() { if (running) return; running = true; raf = requestAnimationFrame(loop); }\r
  function stop() { running = false; cancelAnimationFrame(raf); }\r
\r
  // Deterministic capture hook — render one frame at an exact time.\r
  window.__seek = (time) => {\r
    const target = Math.max(0, time);\r
    if (target < t) { t = 0; for (let i = 0; i < N * 3; i++) { cur[i] = rest[i]; prev[i] = rest[i]; } }\r
    while (t < target - DT * 0.5) { t += DT; step(t); }\r
    commit(); draw(t);\r
  };\r
\r
  for (let s = 0; s < 150; s++) step(s * DT);\r
  t = 150 * DT;\r
  if (reduce) {\r
    commit(); draw(t);\r
  } else {\r
    start();\r
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));\r
  }\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,g=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="UTF-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">\r
<title>Woven Cloth · Washi Noren</title>\r
<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"><\/script>\r
<style>\r
  html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #0d0a07; }\r
  #cloth { display: block; width: 100%; height: 100%; }\r
  #vignette {\r
    position: fixed; inset: 0; pointer-events: none;\r
    background: radial-gradient(80% 74% at 50% 44%, transparent 46%, rgba(10,7,5,.80) 100%);\r
  }\r
</style>\r
</head>\r
<body>\r
<canvas id="cloth"></canvas>\r
<div id="vignette"></div>\r
<script>\r
(() => {\r
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;\r
  const canvas = document.getElementById('cloth');\r
  if (!window.THREE) return;\r
\r
  const TW = 1500, TH = 980;\r
  const PANELS = 3;\r
  const BAND = 0.15;            // the uncut sleeve the rod runs through\r
  const SLIT_U = [1 / 3, 2 / 3];\r
\r
  // A small deterministic generator, so the paper's fibres and torn edge are\r
  // the same every load — the deckle has to match the alpha mask exactly.\r
  function rng(seed) {\r
    let s = seed >>> 0;\r
    return () => {\r
      s ^= s << 13; s >>>= 0;\r
      s ^= s >> 17;\r
      s ^= s << 5; s >>>= 0;\r
      return s / 4294967296;\r
    };\r
  }\r
\r
  function surface(w, h) {\r
    const c = document.createElement('canvas');\r
    c.width = w; c.height = h;\r
    return { canvas: c, ctx: c.getContext('2d', { willReadFrequently: true }) };\r
  }\r
\r
  /* ------------------------------------------------------------- deckle --\r
     One torn profile, sampled by both the alpha mask and the shading, so the\r
     edge reads as a genuine hand-made sheet rather than a cropped rectangle. */\r
  const deckleRand = rng(20260826);\r
  const deckleLow = new Float32Array(TW);\r
  {\r
    const control = [];\r
    for (let i = 0; i <= 24; i++) control.push(deckleRand());\r
    for (let x = 0; x < TW; x++) {\r
      const f = (x / TW) * 24;\r
      const i = Math.floor(f), t = f - i;\r
      const smooth = t * t * (3 - 2 * t);\r
      const a = control[i], b = control[Math.min(24, i + 1)];\r
      const base = a + (b - a) * smooth;\r
      const fine = Math.sin(x * 0.19) * 0.16 + Math.sin(x * 0.061 + 1.7) * 0.24;\r
      deckleLow[x] = TH - 14 - (base * 26 + fine * 12);\r
    }\r
  }\r
\r
  function makeAlphaMask() {\r
    const s = surface(TW, TH), x = s.ctx;\r
    x.fillStyle = '#fff'; x.fillRect(0, 0, TW, TH);\r
    x.fillStyle = '#000';\r
\r
    // Slits between the panels, stopping short of the sleeve.\r
    const slitW = 22, bandPx = TH * BAND;\r
    SLIT_U.forEach((u) => x.fillRect(u * TW - slitW / 2, bandPx, slitW, TH - bandPx));\r
\r
    // Torn lower edge.\r
    x.beginPath();\r
    x.moveTo(0, TH);\r
    for (let px = 0; px < TW; px++) x.lineTo(px, deckleLow[px]);\r
    x.lineTo(TW, TH);\r
    x.closePath();\r
    x.fill();\r
\r
    // Softly feathered outer edges, as a couched sheet dries.\r
    const side = rng(771);\r
    for (let e = 0; e < 2; e++) {\r
      x.beginPath();\r
      x.moveTo(e ? TW : 0, 0);\r
      for (let py = 0; py <= TH; py += 6) {\r
        const w = 6 + side() * 9;\r
        x.lineTo(e ? TW - w : w, py);\r
      }\r
      x.lineTo(e ? TW : 0, TH);\r
      x.closePath();\r
      x.fill();\r
    }\r
    return s;\r
  }\r
\r
  /* ---------------------------------------------------------- the cloth --\r
     Indigo-dyed kozo: vat unevenness, long fibres, the laid and chain lines\r
     the papermaking screen leaves, and a resist-dyed crest and lettering. */\r
  function drawWeaveCrest(x, cx, cy, R) {\r
    const cells = 6, step = (R * 1.86) / cells, origin = -R * 0.93;\r
    x.save();\r
    x.beginPath(); x.arc(cx, cy, R * 0.86, 0, Math.PI * 2); x.clip();\r
    x.fillStyle = '#f3ece0';\r
    for (let a = 0; a < cells; a++) {\r
      for (let b = 0; b < cells; b++) {\r
        if ((a + b) % 2) continue;\r
        x.fillRect(cx + origin + a * step, cy + origin + b * step, step + 0.5, step + 0.5);\r
      }\r
    }\r
    x.restore();\r
    x.strokeStyle = '#f3ece0';\r
    x.lineWidth = R * 0.10;\r
    x.beginPath(); x.arc(cx, cy, R * 0.96, 0, Math.PI * 2); x.stroke();\r
  }\r
\r
  function verticalWord(x, word, cx, top, size, step) {\r
    x.font = 'bold ' + size + 'px Georgia, "Times New Roman", serif';\r
    x.textAlign = 'center'; x.textBaseline = 'middle';\r
    for (let i = 0; i < word.length; i++) x.fillText(word[i], cx, top + i * step);\r
  }\r
\r
  function makeClothCanvas() {\r
    const s = surface(TW, TH), x = s.ctx;\r
\r
    // Indigo vat: deeper where the cloth was dipped longest.\r
    const g = x.createLinearGradient(0, 0, 0, TH);\r
    g.addColorStop(0, '#284a6c');\r
    g.addColorStop(0.42, '#203d5e');\r
    g.addColorStop(1, '#17304e');\r
    x.fillStyle = g; x.fillRect(0, 0, TW, TH);\r
\r
    const cloud = rng(4471);\r
    for (let i = 0; i < 26; i++) {\r
      const cx = cloud() * TW, cy = cloud() * TH, r = 120 + cloud() * 320;\r
      const light = cloud() > 0.5;\r
      const rg = x.createRadialGradient(cx, cy, 0, cx, cy, r);\r
      rg.addColorStop(0, light ? 'rgba(96,132,168,0.13)' : 'rgba(9,22,40,0.16)');\r
      rg.addColorStop(1, 'rgba(0,0,0,0)');\r
      x.fillStyle = rg; x.fillRect(cx - r, cy - r, r * 2, r * 2);\r
    }\r
\r
    // Laid lines from the bamboo screen, then the heavier chain lines.\r
    x.strokeStyle = 'rgba(180,205,228,0.045)';\r
    x.lineWidth = 1;\r
    for (let px = 0; px < TW; px += 4) { x.beginPath(); x.moveTo(px + 0.5, 0); x.lineTo(px + 0.5, TH); x.stroke(); }\r
    x.strokeStyle = 'rgba(196,218,238,0.10)';\r
    x.lineWidth = 2;\r
    for (let py = 26; py < TH; py += 38) { x.beginPath(); x.moveTo(0, py + 0.5); x.lineTo(TW, py + 0.5); x.stroke(); }\r
\r
    // Kozo fibres: long, mostly aligned, a few standing proud of the sheet.\r
    const fib = rng(90210);\r
    for (let i = 0; i < 2200; i++) {\r
      const fx = fib() * TW, fy = fib() * TH;\r
      const len = 30 + fib() * 150;\r
      const ang = (fib() - 0.5) * 0.9 + (fib() > 0.82 ? Math.PI / 2 : 0);\r
      const bow = (fib() - 0.5) * 26;\r
      const pale = fib();\r
      x.strokeStyle = pale > 0.3\r
        ? 'rgba(214,232,247,' + (0.022 + fib() * 0.048) + ')'\r
        : 'rgba(10,20,36,' + (0.04 + fib() * 0.07) + ')';\r
      x.lineWidth = 0.7 + fib() * 1.9;\r
      x.beginPath();\r
      x.moveTo(fx, fy);\r
      x.quadraticCurveTo(\r
        fx + Math.cos(ang) * len * 0.5 + bow, fy + Math.sin(ang) * len * 0.5 - bow,\r
        fx + Math.cos(ang) * len, fy + Math.sin(ang) * len,\r
      );\r
      x.stroke();\r
    }\r
\r
    // Katazome: a resist-dyed frame inside each panel.\r
    const panelW = TW / PANELS;\r
    x.strokeStyle = 'rgba(243,236,224,0.72)';\r
    for (let k = 0; k < PANELS; k++) {\r
      const x0 = k * panelW + 34, w = panelW - 68;\r
      x.lineWidth = 5;\r
      x.strokeRect(x0, TH * BAND + 34, w, TH - TH * BAND - 118);\r
      x.lineWidth = 2;\r
      x.strokeRect(x0 + 13, TH * BAND + 47, w - 26, TH - TH * BAND - 144);\r
    }\r
\r
    // The sleeve the rod runs through, and its shadow on the cloth below.\r
    x.fillStyle = 'rgba(8,18,34,0.30)';\r
    x.fillRect(0, 0, TW, TH * BAND);\r
    const sh = x.createLinearGradient(0, TH * BAND, 0, TH * BAND + 54);\r
    sh.addColorStop(0, 'rgba(6,14,28,0.42)');\r
    sh.addColorStop(1, 'rgba(6,14,28,0)');\r
    x.fillStyle = sh; x.fillRect(0, TH * BAND, TW, 54);\r
    x.strokeStyle = 'rgba(243,236,224,0.5)';\r
    x.lineWidth = 2.5;\r
    x.beginPath(); x.moveTo(0, TH * BAND); x.lineTo(TW, TH * BAND); x.stroke();\r
\r
    x.fillStyle = '#f3ece0';\r
    verticalWord(x, 'WOVEN', panelW * 0.5, TH * 0.34, 96, 116);\r
    drawWeaveCrest(x, panelW * 1.5, TH * 0.53, 158);\r
    verticalWord(x, 'CLOTH', panelW * 2.5, TH * 0.34, 96, 116);\r
\r
    // Vermilion seal, stamped at the foot of the centre panel.\r
    const S = 96, sx = panelW * 1.5 - S / 2, sy = TH * 0.828;\r
    x.fillStyle = '#a8342a';\r
    x.fillRect(sx, sy, S, S);\r
    x.strokeStyle = '#f3ece0';\r
    x.lineWidth = 4;\r
    x.strokeRect(sx + 11, sy + 11, S - 22, S - 22);\r
    x.fillStyle = '#f3ece0';\r
    for (let k = 0; k < 3; k++) x.fillRect(sx + 23 + k * 18, sy + 23, 8, S - 46);\r
    x.fillRect(sx + 23, sy + 38, S - 46, 8);\r
    x.fillRect(sx + 23, sy + 60, S - 46, 8);\r
\r
    return s;\r
  }\r
\r
  function makeWoodTexture() {\r
    const W = 512, H = 96, s = surface(W, H), x = s.ctx;\r
    const g = x.createLinearGradient(0, 0, 0, H);\r
    g.addColorStop(0, '#a1764a');\r
    g.addColorStop(0.45, '#7d5533');\r
    g.addColorStop(1, '#563820');\r
    x.fillStyle = g; x.fillRect(0, 0, W, H);\r
    const grain = rng(3312);\r
    for (let i = 0; i < 160; i++) {\r
      const y = grain() * H;\r
      x.strokeStyle = 'rgba(28,17,8,' + (0.05 + grain() * 0.16) + ')';\r
      x.lineWidth = 0.6 + grain() * 1.8;\r
      x.beginPath();\r
      x.moveTo(0, y);\r
      for (let px = 0; px <= W; px += 32) x.lineTo(px, y + Math.sin(px * 0.02 + i) * 2.4);\r
      x.stroke();\r
    }\r
    const tex = new THREE.CanvasTexture(s.canvas);\r
    tex.colorSpace = THREE.SRGBColorSpace;\r
    tex.wrapS = THREE.RepeatWrapping;\r
    tex.repeat.set(3, 1);\r
    return tex;\r
  }\r
\r
  // A shoji screen behind the noren gives the paper something to glow with.\r
  function makeShojiTexture() {\r
    const W = 768, H = 512, s = surface(W, H), x = s.ctx;\r
    x.fillStyle = '#1a1109'; x.fillRect(0, 0, W, H);\r
    const glow = x.createRadialGradient(W * 0.5, H * 0.44, 0, W * 0.5, H * 0.44, W * 0.52);\r
    glow.addColorStop(0, '#ffdda4');\r
    glow.addColorStop(0.40, '#a97c42');\r
    glow.addColorStop(0.76, '#341d0c');\r
    glow.addColorStop(1, '#150d06');\r
    x.fillStyle = glow; x.fillRect(0, 0, W, H);\r
    // Kumiko lattice, softened so it stays a suggestion behind the cloth.\r
    if ('filter' in x) x.filter = 'blur(7px)';\r
    x.strokeStyle = 'rgba(46,28,13,0.20)';\r
    x.lineWidth = 3;\r
    for (let px = 54; px < W; px += 128) { x.beginPath(); x.moveTo(px, 0); x.lineTo(px, H); x.stroke(); }\r
    for (let py = 46; py < H; py += 118) { x.beginPath(); x.moveTo(0, py); x.lineTo(W, py); x.stroke(); }\r
    if ('filter' in x) x.filter = 'none';\r
    const tex = new THREE.CanvasTexture(s.canvas);\r
    tex.colorSpace = THREE.SRGBColorSpace;\r
    return tex;\r
  }\r
\r
  /* ------------------------------------------------------------- scene -- */\r
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });\r
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
  renderer.toneMapping = THREE.ACESFilmicToneMapping;\r
  renderer.toneMappingExposure = 1.22;\r
\r
  const maxAniso = renderer.capabilities.getMaxAnisotropy();\r
  const scene = new THREE.Scene();\r
  scene.background = new THREE.Color(0x0c0906);\r
\r
  const shoji = new THREE.Mesh(\r
    new THREE.PlaneGeometry(13, 8.4),\r
    new THREE.MeshBasicMaterial({ map: makeShojiTexture() }),\r
  );\r
  shoji.position.set(0, 0, -2.4);\r
  scene.add(shoji);\r
\r
  const BW = 4.4, BH = 2.9;\r
  const GX = 60, GY = 40;\r
  const geo = new THREE.PlaneGeometry(BW, BH, GX, GY);\r
\r
  const clothCanvas = makeClothCanvas();\r
  const albedo = new THREE.CanvasTexture(clothCanvas.canvas);\r
  albedo.colorSpace = THREE.SRGBColorSpace;\r
  const alphaMap = new THREE.CanvasTexture(makeAlphaMask().canvas);\r
  [albedo, alphaMap].forEach((t) => { t.anisotropy = maxAniso; });\r
\r
  const mat = new THREE.MeshPhysicalMaterial({\r
    map: albedo,\r
    alphaMap,\r
    alphaTest: 0.5,\r
    transparent: false,\r
    side: THREE.DoubleSide,\r
    roughness: 0.92,\r
    metalness: 0.0,\r
    transmission: 0.82,\r
    thickness: 0.10,\r
    ior: 1.36,\r
    attenuationColor: new THREE.Color('#9dc0dd'),\r
    attenuationDistance: 3.0,\r
    sheen: 0.9,\r
    sheenColor: new THREE.Color('#d8e6f2'),\r
    sheenRoughness: 0.85,\r
  });\r
\r
  const noren = new THREE.Mesh(geo, mat);\r
  scene.add(noren);\r
\r
  /* ------------------------------------------------------------ fittings */\r
  const wood = new THREE.MeshStandardMaterial({ map: makeWoodTexture(), roughness: 0.66, metalness: 0.0 });\r
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, BW + 0.9, 20), wood);\r
  rod.rotation.z = Math.PI / 2;\r
  rod.position.set(0, BH / 2 + 0.045, 0.02);\r
  scene.add(rod);\r
  [-1, 1].forEach((side) => {\r
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.082, 18, 12), wood);\r
    cap.position.set(side * (BW + 0.9) / 2, BH / 2 + 0.045, 0.02);\r
    scene.add(cap);\r
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 3.4, 8),\r
      new THREE.MeshStandardMaterial({ color: 0x2a2018, roughness: 0.9 }));\r
    cord.position.set(side * (BW + 0.72) / 2, BH / 2 + 1.75, 0.02);\r
    scene.add(cord);\r
  });\r
\r
  /* ------------------------------------------------------------ lights -- */\r
  scene.add(new THREE.AmbientLight(0x4a3a28, 0.8));\r
  const lantern = new THREE.DirectionalLight(0xffd9a0, 3.6);   // through the shoji\r
  lantern.position.set(-0.4, 0.9, -3.2); scene.add(lantern);\r
  const key = new THREE.DirectionalLight(0xffe9cc, 2.1);\r
  key.position.set(-2.6, 2.4, 2.6); scene.add(key);\r
  const fill = new THREE.DirectionalLight(0x94b6d8, 0.5);\r
  fill.position.set(3.0, -1.0, 2.0); scene.add(fill);\r
\r
  /* ----------------------------------------------------------- physics --\r
     One sheet, but the horizontal links are cut below the sleeve at each\r
     slit, so the three panels hang and sway as their own pieces of cloth. */\r
  const pos = geo.attributes.position;\r
  const N = (GX + 1) * (GY + 1);\r
  const cur = new Float32Array(N * 3), prev = new Float32Array(N * 3), rest = new Float32Array(N * 3);\r
  const pinned = new Uint8Array(N);\r
  const idx = (ix, iy) => ix + iy * (GX + 1);\r
\r
  for (let i = 0; i < N; i++) {\r
    const ax = pos.getX(i), ay = pos.getY(i);\r
    cur[i * 3] = prev[i * 3] = rest[i * 3] = ax;\r
    cur[i * 3 + 1] = prev[i * 3 + 1] = rest[i * 3 + 1] = ay;\r
    cur[i * 3 + 2] = prev[i * 3 + 2] = rest[i * 3 + 2] = 0;\r
  }\r
  for (let ix = 0; ix <= GX; ix++) pinned[ix] = 1;\r
\r
  const BAND_ROWS = Math.round(GY * BAND);\r
  const SLIT_IX = SLIT_U.map((u) => Math.round(u * GX));\r
  const panelOf = (ix) => (ix < SLIT_IX[0] ? 0 : ix < SLIT_IX[1] ? 1 : 2);\r
  const linked = (ix, iy) => !(iy > BAND_ROWS && SLIT_IX.indexOf(ix + 1) !== -1);\r
\r
  const restH = BW / GX, restV = BH / GY;\r
  const restD = Math.sqrt(restH * restH + restV * restV);\r
  const GRAV = -1.65, DAMP = 0.986, DT = 0.016;\r
\r
  function wind(ix, iy, t) {\r
    const cx = ix / GX, cy = iy / GY;\r
    // An indoor draft: each panel catches it on its own beat.\r
    const ph = panelOf(ix) * 2.1;\r
    const gust = 0.40 + 0.28 * Math.sin(t * 0.37 + ph * 0.6) + 0.15 * Math.sin(t * 0.93 + ph);\r
    const travel = t * 1.2 - cy * 2.2 + ph;\r
    const amp = 1.5 * cy;\r
    const fz = (Math.sin(travel) + 0.35 * Math.sin(travel * 1.8 + cx * 3.4)) * amp * gust;\r
    const fx = Math.sin(t * 0.44 + ph) * 0.20 * cy;\r
    return [fx, -0.18 * cy, fz];\r
  }\r
\r
  function solve(a, b, rl) {\r
    const ax = cur[a * 3], ay = cur[a * 3 + 1], az = cur[a * 3 + 2];\r
    let dx = cur[b * 3] - ax, dy = cur[b * 3 + 1] - ay, dz = cur[b * 3 + 2] - az;\r
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;\r
    const diff = (d - rl) / d * 0.5;\r
    dx *= diff; dy *= diff; dz *= diff;\r
    const pa = pinned[a], pb = pinned[b];\r
    if (!pa && !pb) {\r
      cur[a * 3] += dx; cur[a * 3 + 1] += dy; cur[a * 3 + 2] += dz;\r
      cur[b * 3] -= dx; cur[b * 3 + 1] -= dy; cur[b * 3 + 2] -= dz;\r
    } else if (pa && !pb) { cur[b * 3] -= dx * 2; cur[b * 3 + 1] -= dy * 2; cur[b * 3 + 2] -= dz * 2; }\r
    else if (!pa && pb) { cur[a * 3] += dx * 2; cur[a * 3 + 1] += dy * 2; cur[a * 3 + 2] += dz * 2; }\r
  }\r
\r
  function step(t) {\r
    for (let iy = 0; iy <= GY; iy++) {\r
      for (let ix = 0; ix <= GX; ix++) {\r
        const i = idx(ix, iy);\r
        if (pinned[i]) continue;\r
        const f = wind(ix, iy, t);\r
        for (let k = 0; k < 3; k++) {\r
          const j = i * 3 + k;\r
          const a = k === 0 ? f[0] : k === 1 ? f[1] + GRAV : f[2];\r
          const v = (cur[j] - prev[j]) * DAMP;\r
          prev[j] = cur[j];\r
          cur[j] = cur[j] + v + a * DT * DT;\r
        }\r
      }\r
    }\r
    for (let it = 0; it < 3; it++) {\r
      for (let iy = 0; iy <= GY; iy++) {\r
        for (let ix = 0; ix < GX; ix++) if (linked(ix, iy)) solve(idx(ix, iy), idx(ix + 1, iy), restH);\r
      }\r
      for (let iy = 0; iy < GY; iy++) {\r
        for (let ix = 0; ix <= GX; ix++) solve(idx(ix, iy), idx(ix, iy + 1), restV);\r
      }\r
      for (let iy = 0; iy < GY; iy++) {\r
        for (let ix = 0; ix < GX; ix++) {\r
          if (!linked(ix, iy) || !linked(ix, iy + 1)) continue;\r
          solve(idx(ix, iy), idx(ix + 1, iy + 1), restD);\r
          solve(idx(ix + 1, iy), idx(ix, iy + 1), restD);\r
        }\r
      }\r
    }\r
    for (let ix = 0; ix <= GX; ix++) {\r
      const i = ix;\r
      for (let k = 0; k < 3; k++) { cur[i * 3 + k] = rest[i * 3 + k]; prev[i * 3 + k] = rest[i * 3 + k]; }\r
    }\r
  }\r
\r
  function commit() {\r
    for (let i = 0; i < N; i++) pos.setXYZ(i, cur[i * 3], cur[i * 3 + 1], cur[i * 3 + 2]);\r
    pos.needsUpdate = true;\r
    geo.computeVertexNormals();\r
  }\r
\r
  /* --------------------------------------------------------------- fit -- */\r
  let camera;\r
  function fit() {\r
    const w = window.innerWidth, h = window.innerHeight;\r
    renderer.setSize(w, h, false);\r
    const aspect = w / h;\r
    camera = new THREE.PerspectiveCamera(38, aspect, 0.1, 100);\r
    const vFit = (BH * 1.12 / 2) / Math.tan(38 * Math.PI / 360);\r
    const hFit = ((BW + 1.2) / 2) / Math.tan(38 * Math.PI / 360) / aspect;\r
    camera.position.set(0, 0.06, Math.max(vFit, hFit) * 1.02 + 0.3);\r
    camera.lookAt(0, -0.02, 0);\r
  }\r
  window.addEventListener('resize', fit);\r
  fit();\r
\r
  function draw(t) {\r
    camera.position.x = Math.sin(t * 0.1) * 0.20;\r
    camera.position.y = 0.06 + Math.sin(t * 0.14 + 1.1) * 0.07;\r
    camera.lookAt(0, -0.02, 0);\r
    renderer.render(scene, camera);\r
  }\r
\r
  let running = false, raf = 0, t = 0;\r
  function loop() {\r
    if (!running) return;\r
    t += DT;\r
    step(t); commit(); draw(t);\r
    raf = requestAnimationFrame(loop);\r
  }\r
  function start() { if (running) return; running = true; raf = requestAnimationFrame(loop); }\r
  function stop() { running = false; cancelAnimationFrame(raf); }\r
\r
  window.__seek = (time) => {\r
    const target = Math.max(0, time);\r
    if (target < t) { t = 0; for (let i = 0; i < N * 3; i++) { cur[i] = rest[i]; prev[i] = rest[i]; } }\r
    while (t < target - DT * 0.5) { t += DT; step(t); }\r
    commit(); draw(t);\r
  };\r
\r
  for (let s = 0; s < 180; s++) step(s * DT);\r
  t = 180 * DT;\r
  if (reduce) {\r
    commit(); draw(t);\r
  } else {\r
    start();\r
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));\r
  }\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,w=["woven-cloth","iridescent","atelier","washi"],T={iridescent:{title:"Woven Cloth iridescent silk",background:"#05060d",source:m},atelier:{title:"Woven Cloth atelier flag",background:"#12100d",source:p},washi:{title:"Woven Cloth washi noren",background:"#0d0a07",source:g}};function i(n,r,e){return Math.min(e,Math.max(r,n))}function y({definition:n,hue:r=t.hue,saturation:e=t.saturation,brightness:d=t.brightness,className:x,style:h}){const a=i(r,-180,180),o=i(e,0,2),s=i(d,.35,1.65),f=a===0&&o===1&&s===1?void 0:`hue-rotate(${a}deg) saturate(${o}) brightness(${s})`;return l.jsx("iframe",{className:x,title:n.title,srcDoc:n.source,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:n.background,filter:f,...h}})}function v({variant:n="woven-cloth",...r}){const e=c.useMemo(()=>n==="woven-cloth"?void 0:T[n]??void 0,[n]);return e?c.createElement(y,{...r,key:n,definition:e}):l.jsx(u,{...r})}export{w as WOVEN_CLOTH_VARIANTS,v as WovenCloth};
