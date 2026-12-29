import{r,j as b}from"./index-CSieyLX5.js";const A=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="UTF-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1.0">\r
<title>Generative Branching Tree</title>\r
<style>\r
  * { margin: 0; padding: 0; box-sizing: border-box; }\r
  html, body { width: 100%; height: 100%; overflow: hidden; background: #0a0a0a; }\r
  canvas { display: block; width: 100vw; height: 100vh; }\r
  .label {\r
    position: fixed;\r
    top: 20px;\r
    left: 24px;\r
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;\r
    font-size: 11px;\r
    font-weight: 500;\r
    letter-spacing: 0.15em;\r
    text-transform: uppercase;\r
    color: rgba(200, 149, 108, 0.5);\r
    z-index: 10;\r
    pointer-events: none;\r
    user-select: none;\r
  }\r
</style>\r
</head>\r
<body>\r
<div class="label">04 / Generative Tree</div>\r
<canvas id="canvas"></canvas>\r
<script>\r
(function() {\r
  const canvas = document.getElementById('canvas');\r
  const ctx = canvas.getContext('2d');\r
  let W, H;\r
\r
  // --- Utilities ---\r
  function lerp(a, b, t) { return a + (b - a) * t; }\r
  function rand(lo, hi) { return Math.random() * (hi - lo) + lo; }\r
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }\r
  function smoothstep(a, b, t) {\r
    t = Math.max(0, Math.min(1, (t - a) / (b - a)));\r
    return t * t * (3 - 2 * t);\r
  }\r
\r
  // --- Configuration ---\r
  let MAX_DEPTH = 10;\r
  let GROWTH_SPEED_BASE = 0.006;\r
  const HOLD_DURATION = 400;\r
  const FADE_DURATION = 180;\r
  const WAIT_DURATION = 80;\r
\r
  // --- Pre-rendered particle sprite (soft dot) ---\r
  let particleSprite;\r
  function initParticleSprite() {\r
    particleSprite = document.createElement('canvas');\r
    particleSprite.width = 32;\r
    particleSprite.height = 32;\r
    const pctx = particleSprite.getContext('2d');\r
    const g = pctx.createRadialGradient(16, 16, 0, 16, 16, 16);\r
    g.addColorStop(0, 'rgba(230, 200, 155, 1)');\r
    g.addColorStop(0.3, 'rgba(215, 175, 130, 0.5)');\r
    g.addColorStop(1, 'rgba(200, 150, 100, 0)');\r
    pctx.fillStyle = g;\r
    pctx.fillRect(0, 0, 32, 32);\r
  }\r
\r
  function resize() {\r
    W = canvas.width = window.innerWidth;\r
    H = canvas.height = window.innerHeight;\r
    initParticleSprite();\r
  }\r
  window.addEventListener('resize', resize);\r
  resize();\r
\r
  // --- Particle system ---\r
  const PARTICLE_COUNT = 50;\r
  let particles = [];\r
\r
  function createParticle(fullRandom) {\r
    return {\r
      x: rand(W * 0.15, W * 0.85),\r
      y: fullRandom ? rand(H * 0.1, H * 0.9) : rand(H * 0.5, H),\r
      vx: rand(-0.12, 0.12),\r
      vy: rand(-0.35, -0.06),\r
      size: rand(0.6, 2.2),\r
      alpha: rand(0.04, 0.2),\r
      phase: rand(0, Math.PI * 2),\r
      freq: rand(0.0004, 0.0015),\r
      life: fullRandom ? rand(0, 1) : 0,\r
      lifeSpeed: rand(0.0006, 0.0025),\r
    };\r
  }\r
\r
  function initParticles() {\r
    particles = [];\r
    for (let i = 0; i < PARTICLE_COUNT; i++) {\r
      particles.push(createParticle(true));\r
    }\r
  }\r
\r
  function updateParticles(time) {\r
    for (let i = 0; i < particles.length; i++) {\r
      const p = particles[i];\r
      p.x += p.vx + Math.sin(time * p.freq + p.phase) * 0.25;\r
      p.y += p.vy;\r
      p.life += p.lifeSpeed;\r
      if (p.life > 1 || p.y < -10 || p.x < -10 || p.x > W + 10) {\r
        particles[i] = createParticle(false);\r
      }\r
    }\r
  }\r
\r
  function drawParticles(drawCtx, globalAlpha) {\r
    for (const p of particles) {\r
      const lifeFade = p.life < 0.15 ? p.life / 0.15\r
                     : p.life > 0.8 ? (1 - p.life) / 0.2\r
                     : 1;\r
      const a = p.alpha * lifeFade * globalAlpha;\r
      if (a < 0.004) continue;\r
      const s = p.size * 3;\r
      drawCtx.globalAlpha = a;\r
      drawCtx.drawImage(particleSprite, p.x - s, p.y - s, s * 2, s * 2);\r
    }\r
    drawCtx.globalAlpha = 1;\r
  }\r
\r
  // --- Color palette (warm sienna → amber → golden at tips) ---\r
  const PALETTE = [\r
    { r: 78, g: 45, b: 14 },    // deep sienna\r
    { r: 125, g: 76, b: 28 },   // warm bark\r
    { r: 172, g: 118, b: 50 },  // rich amber\r
    { r: 205, g: 158, b: 82 },  // warm gold\r
    { r: 218, g: 182, b: 108 }, // golden\r
    { r: 215, g: 195, b: 135 }, // warm golden-cream at tips\r
  ];\r
\r
  function colorForDepth(depth, hueShift) {\r
    const t = depth / MAX_DEPTH;\r
    const idx = t * (PALETTE.length - 1);\r
    const i0 = Math.floor(idx);\r
    const i1 = Math.min(PALETTE.length - 1, i0 + 1);\r
    const f = idx - i0;\r
    let r = lerp(PALETTE[i0].r, PALETTE[i1].r, f);\r
    let g = lerp(PALETTE[i0].g, PALETTE[i1].g, f);\r
    let b = lerp(PALETTE[i0].b, PALETTE[i1].b, f);\r
\r
    // Per-branch hue variation (stronger at outer depths)\r
    // hueShift -1..1: negative = olive/green shift, positive = warm rose shift\r
    if (hueShift !== undefined) {\r
      const strength = t * t * 22;\r
      r += hueShift * strength * 1.0;   // positive = rosier\r
      g += hueShift * strength * -0.5;  // positive = less green\r
      b += hueShift * strength * -0.15; // keep blue minimal\r
    }\r
\r
    return { r, g, b };\r
  }\r
\r
  // --- Branch data ---\r
  let allBranches = [];\r
  let treeAlpha = 1;\r
  let treeState = 'growing';\r
  let holdTimer = 0, fadeTimer = 0, waitTimer = 0;\r
  const _pad = parseFloat(new URLSearchParams(location.search).get('p')) || 1;\r
\r
  function createTree() {\r
    allBranches = [];\r
\r
    const trunkLen = H * rand(0.23, 0.28) / _pad;\r
    const trunkThick = Math.max(8, W * 0.015) / _pad;\r
    const trunkAngle = -Math.PI / 2 + rand(-0.05, 0.05);\r
\r
    const approxTreeH = trunkLen * 3.5;\r
    const baseY = _pad > 1 ? (H + approxTreeH) / 2 : H + trunkThick * 0.5;\r
\r
    allBranches.push({\r
      x0: W / 2 + rand(-W * 0.03, W * 0.03),\r
      y0: baseY,\r
      angle: trunkAngle,\r
      length: trunkLen,\r
      thickness: trunkThick,\r
      depth: 0,\r
      growthProgress: 0,\r
      growthSpeed: GROWTH_SPEED_BASE * rand(0.9, 1.1),\r
      children: [],\r
      spawned: false,\r
      swayPhase: rand(0, Math.PI * 2),\r
      swayAmp: 0.0008,\r
      curvature: rand(-0.015, 0.015),\r
      colorShift: rand(-8, 8),\r
      hueShift: 0,\r
      parent: null,\r
      // Pre-computed stroke variation for painterly rendering\r
      strokeSeeds: [rand(-1,1), rand(-1,1), rand(-1,1), rand(-1,1), rand(-1,1)],\r
      tipDots: [],\r
    });\r
\r
    treeState = 'growing';\r
    holdTimer = fadeTimer = waitTimer = 0;\r
    treeAlpha = 1;\r
    initParticles();\r
  }\r
\r
  function spawnChildren(parent) {\r
    if (parent.depth >= MAX_DEPTH) return;\r
\r
    let numChildren;\r
    if (parent.depth < 1) numChildren = 2 + (Math.random() < 0.35 ? 1 : 0);\r
    else if (parent.depth < 3) numChildren = 2 + (Math.random() < 0.4 ? 1 : 0);\r
    else numChildren = Math.random() < 0.25 ? 3 : 2;\r
\r
    // Progressive pruning: more aggressive at outer depths for airy canopy\r
    const pruneChance = parent.depth <= 3 ? 0 : parent.depth <= 5 ? 0.1 : parent.depth <= 7 ? 0.22 : 0.35;\r
    if (Math.random() < pruneChance) numChildren = Math.max(1, numChildren - 1);\r
\r
    const spread = parent.depth < 2 ? rand(0.32, 0.48) : rand(0.38, 0.6);\r
\r
    for (let i = 0; i < numChildren; i++) {\r
      let angleOffset;\r
      if (numChildren === 1) {\r
        angleOffset = rand(-0.25, 0.25);\r
      } else if (numChildren === 2) {\r
        angleOffset = (i === 0 ? -1 : 1) * rand(0.18, spread);\r
      } else {\r
        angleOffset = (i - 1) * spread + rand(-0.1, 0.1);\r
      }\r
\r
      const childAngle = parent.angle + angleOffset;\r
      const lengthFactor = rand(0.58, 0.76);\r
      const thickFactor = rand(0.48, 0.67);\r
\r
      const ep = getBranchEnd(parent, 1, 0);\r
\r
      // Pre-compute tip dots for terminal branches only\r
      const tipDots = [];\r
      const childDepth = parent.depth + 1;\r
      if (childDepth >= MAX_DEPTH) {\r
        const count = Math.random() < 0.4 ? 2 : 1;\r
        for (let d = 0; d < count; d++) {\r
          tipDots.push({\r
            ox: rand(-2, 2),\r
            oy: rand(-2, 2),\r
            size: rand(0.8, 1.6),\r
            alpha: rand(0.08, 0.2),\r
          });\r
        }\r
      }\r
\r
      const child = {\r
        x0: ep.x,\r
        y0: ep.y,\r
        angle: childAngle,\r
        length: parent.length * lengthFactor,\r
        thickness: Math.max(0.4, parent.thickness * thickFactor),\r
        depth: childDepth,\r
        growthProgress: 0,\r
        growthSpeed: GROWTH_SPEED_BASE * rand(1.0, 1.5) * (1 + parent.depth * 0.1),\r
        children: [],\r
        spawned: false,\r
        swayPhase: rand(0, Math.PI * 2),\r
        swayAmp: 0.0018 * (parent.depth + 1) * rand(0.7, 1.3),\r
        curvature: rand(-0.04, 0.04) * (1 + parent.depth * 0.12),\r
        colorShift: rand(-12, 12),\r
        hueShift: Math.max(-1, Math.min(1, parent.hueShift + rand(-0.35, 0.35))),\r
        parent: parent,\r
        strokeSeeds: [rand(-1,1), rand(-1,1), rand(-1,1), rand(-1,1), rand(-1,1)],\r
        tipDots: tipDots,\r
      };\r
\r
      parent.children.push(child);\r
      allBranches.push(child);\r
    }\r
  }\r
\r
  // --- Sway (multi-frequency wind + mouse wind + shake) ---\r
  function getSwayAngle(branch, time) {\r
    let total = 0;\r
    let b = branch;\r
    let depth = 0;\r
    while (b) {\r
      const a = b.swayAmp;\r
      total += Math.sin(time * 0.0005 + b.swayPhase) * a;\r
      total += Math.sin(time * 0.0003 + b.swayPhase * 1.7) * a * 0.6;\r
      total += Math.sin(time * 0.00012 + b.swayPhase * 0.4) * a * 0.35;\r
      depth++;\r
      b = b.parent;\r
    }\r
    // Mouse wind: deeper branches bend more\r
    if (mouseActive) {\r
      total += windForce * 0.04 * depth;\r
    }\r
    // Shake: rapid oscillation that decays\r
    if (shakeAmount > 0.01) {\r
      total += Math.sin(time * 0.015 + branch.swayPhase * 3) * shakeAmount * 0.06 * depth;\r
    }\r
    return total;\r
  }\r
\r
  function getBranchEnd(branch, progress, time) {\r
    const sway = getSwayAngle(branch, time);\r
    const angle = branch.angle + sway;\r
    const len = branch.length * progress;\r
    const perpX = -Math.sin(angle);\r
    const perpY = Math.cos(angle);\r
    const curveOff = branch.curvature * len;\r
    return {\r
      x: branch.x0 + Math.cos(angle) * len + perpX * curveOff,\r
      y: branch.y0 + Math.sin(angle) * len + perpY * curveOff,\r
    };\r
  }\r
\r
  function recalcPositions(time) {\r
    for (const b of allBranches) {\r
      if (b.parent) {\r
        const pe = getBranchEnd(b.parent, 1, time);\r
        b.x0 = pe.x;\r
        b.y0 = pe.y;\r
      }\r
    }\r
  }\r
\r
  function updateBranches(time) {\r
    let allDone = true;\r
    for (const b of allBranches) {\r
      if (b.growthProgress < 1) {\r
        b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed);\r
        allDone = false;\r
      }\r
      // Overlapping growth: spawn children at 65%\r
      if (b.growthProgress >= 0.65 && !b.spawned) {\r
        b.spawned = true;\r
        spawnChildren(b);\r
      }\r
    }\r
    return allDone;\r
  }\r
\r
  // --- Branch drawing (multi-stroke painterly) ---\r
  function drawBranch(drawCtx, b, time) {\r
    if (b.growthProgress <= 0) return;\r
\r
    const sway = getSwayAngle(b, time);\r
    const angle = b.angle + sway;\r
    const progress = easeOutCubic(b.growthProgress);\r
    const len = b.length * progress;\r
\r
    const x1 = b.x0;\r
    const y1 = b.y0;\r
\r
    // Perpendicular direction\r
    const perpX = -Math.sin(angle);\r
    const perpY = Math.cos(angle);\r
\r
    // Cubic bezier control points with natural curvature\r
    const curveOff = b.curvature * len * 1.4;\r
    const cpx1 = x1 + Math.cos(angle) * len * 0.33 + perpX * curveOff * 0.4;\r
    const cpy1 = y1 + Math.sin(angle) * len * 0.33 + perpY * curveOff * 0.4;\r
    const cpx2 = x1 + Math.cos(angle) * len * 0.66 + perpX * curveOff * 0.85;\r
    const cpy2 = y1 + Math.sin(angle) * len * 0.66 + perpY * curveOff * 0.85;\r
    const x2 = x1 + Math.cos(angle) * len + perpX * curveOff * 0.7;\r
    const y2 = y1 + Math.sin(angle) * len + perpY * curveOff * 0.7;\r
\r
    const col = colorForDepth(b.depth, b.hueShift);\r
    // Alpha falloff at outer depths for graceful canopy edge\r
    const depthT = b.depth / MAX_DEPTH;\r
    const baseAlpha = b.depth <= 1 ? 0.95\r
                    : b.depth <= 5 ? lerp(0.92, 0.7, depthT)\r
                    : lerp(0.7, 0.35, (depthT - 0.5) * 2);\r
\r
    // Determine stroke count by depth for performance\r
    const strokeCount = b.depth < 3 ? 5 : (b.depth < 6 ? 3 : 2);\r
    const thickBase = b.thickness;\r
    const thickTaper = lerp(thickBase, thickBase * 0.3, progress);\r
\r
    for (let s = 0; s < strokeCount; s++) {\r
      // Deterministic offset from pre-computed seeds\r
      const seed = b.strokeSeeds[s] || 0;\r
      const normalizedS = strokeCount > 1 ? (s / (strokeCount - 1) - 0.5) : 0;\r
\r
      // Perpendicular offset for multi-stroke spread\r
      const offsetAmt = normalizedS * thickBase * 0.35 + seed * thickBase * 0.08;\r
      const ox = perpX * offsetAmt;\r
      const oy = perpY * offsetAmt;\r
\r
      // Color variation per stroke (darker on one side, lighter on other)\r
      const shift = normalizedS * 22 + b.colorShift * 0.3;\r
      const r = Math.max(0, Math.min(255, col.r + shift));\r
      const g = Math.max(0, Math.min(255, col.g + shift * 0.65));\r
      const bb = Math.max(0, Math.min(255, col.b + shift * 0.4));\r
\r
      // Core stroke is full opacity, flanking strokes are softer\r
      const isCore = s === Math.floor(strokeCount / 2);\r
      const alpha = baseAlpha * (isCore ? 1.0 : 0.5);\r
      const thick = thickTaper * (isCore ? 1.0 : lerp(0.65, 0.45, Math.abs(normalizedS)));\r
\r
      drawCtx.beginPath();\r
      drawCtx.moveTo(x1 + ox, y1 + oy);\r
      drawCtx.bezierCurveTo(\r
        cpx1 + ox, cpy1 + oy,\r
        cpx2 + ox, cpy2 + oy,\r
        x2 + ox, y2 + oy\r
      );\r
      drawCtx.strokeStyle = \`rgba(\${r | 0}, \${g | 0}, \${bb | 0}, \${alpha})\`;\r
      drawCtx.lineWidth = thick;\r
      drawCtx.lineCap = 'round';\r
      drawCtx.stroke();\r
    }\r
\r
    // Soft ambient glow on mid-to-deep branches\r
    if (b.depth >= 4 && b.depth < MAX_DEPTH - 1 && b.growthProgress > 0.8) {\r
      const glowAlpha = smoothstep(0.8, 1.0, b.growthProgress) * 0.06 * (b.depth / MAX_DEPTH);\r
      const glowR = Math.max(4, thickBase * 2);\r
      const grd = drawCtx.createRadialGradient(x2, y2, 0, x2, y2, glowR);\r
      grd.addColorStop(0, \`rgba(\${Math.min(255,col.r+30)|0}, \${Math.min(255,col.g+20)|0}, \${Math.min(255,col.b+15)|0}, \${glowAlpha})\`);\r
      grd.addColorStop(0.5, \`rgba(\${col.r|0}, \${col.g|0}, \${col.b|0}, \${glowAlpha * 0.25})\`);\r
      grd.addColorStop(1, \`rgba(\${col.r|0}, \${col.g|0}, \${col.b|0}, 0)\`);\r
      drawCtx.fillStyle = grd;\r
      drawCtx.beginPath();\r
      drawCtx.arc(x2, y2, glowR, 0, Math.PI * 2);\r
      drawCtx.fill();\r
    }\r
\r
    // Delicate luminous tips (inherit branch color)\r
    if (b.tipDots.length > 0 && b.growthProgress > 0.92) {\r
      const tipFade = smoothstep(0.92, 1.0, b.growthProgress);\r
      // Brighten the branch color for the tip glow\r
      const tr = Math.min(255, col.r * 1.3 + 30);\r
      const tg2 = Math.min(255, col.g * 1.3 + 25);\r
      const tb = Math.min(255, col.b * 1.2 + 20);\r
      for (const dot of b.tipDots) {\r
        const dx = x2 + dot.ox;\r
        const dy = y2 + dot.oy;\r
        const da = tipFade * dot.alpha;\r
        const ds = dot.size;\r
\r
        const tg = drawCtx.createRadialGradient(dx, dy, 0, dx, dy, ds * 2);\r
        tg.addColorStop(0, \`rgba(\${tr|0}, \${tg2|0}, \${tb|0}, \${da * 0.6})\`);\r
        tg.addColorStop(0.5, \`rgba(\${col.r|0}, \${col.g|0}, \${col.b|0}, \${da * 0.15})\`);\r
        tg.addColorStop(1, \`rgba(\${col.r|0}, \${col.g|0}, \${col.b|0}, 0)\`);\r
        drawCtx.fillStyle = tg;\r
        drawCtx.beginPath();\r
        drawCtx.arc(dx, dy, ds * 2, 0, Math.PI * 2);\r
        drawCtx.fill();\r
      }\r
    }\r
  }\r
\r
  // --- Scene ---\r
  function drawScene(time) {\r
    ctx.clearRect(0, 0, W, H);\r
\r
    // Background\r
    ctx.fillStyle = '#0a0a0a';\r
    ctx.fillRect(0, 0, W, H);\r
\r
    // Ambient canopy glow (warm halo behind tree crown)\r
    if (treeAlpha > 0.05) {\r
      const cx = W / 2, cy = H * 0.38;\r
      const canopyGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, H * 0.42);\r
      canopyGlow.addColorStop(0, \`rgba(60, 36, 12, \${0.2 * treeAlpha})\`);\r
      canopyGlow.addColorStop(0.5, \`rgba(35, 20, 8, \${0.08 * treeAlpha})\`);\r
      canopyGlow.addColorStop(1, 'rgba(10, 10, 10, 0)');\r
      ctx.fillStyle = canopyGlow;\r
      ctx.fillRect(0, 0, W, H);\r
    }\r
\r
    // Ground glow\r
    if (treeAlpha > 0.05) {\r
      const groundGrad = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, H * 0.3);\r
      groundGrad.addColorStop(0, \`rgba(70, 42, 12, \${0.1 * treeAlpha})\`);\r
      groundGrad.addColorStop(1, 'rgba(10, 10, 10, 0)');\r
      ctx.fillStyle = groundGrad;\r
      ctx.fillRect(0, H * 0.55, W, H * 0.45);\r
    }\r
\r
    recalcPositions(time);\r
\r
    // Draw branches\r
    ctx.save();\r
    ctx.globalAlpha = treeAlpha;\r
    for (const b of allBranches) {\r
      drawBranch(ctx, b, time);\r
    }\r
    ctx.restore();\r
\r
    // Particles\r
    updateParticles(time);\r
    ctx.save();\r
    drawParticles(ctx, treeAlpha);\r
    ctx.restore();\r
\r
    // Vignette\r
    const vigGrad = ctx.createRadialGradient(W / 2, H / 2, W * 0.3, W / 2, H / 2, W * 0.78);\r
    vigGrad.addColorStop(0, 'rgba(10, 10, 10, 0)');\r
    vigGrad.addColorStop(1, 'rgba(4, 4, 4, 0.3)');\r
    ctx.fillStyle = vigGrad;\r
    ctx.fillRect(0, 0, W, H);\r
  }\r
\r
  // --- State machine ---\r
  function frame(time) {\r
    // Decay shake\r
    if (shakeAmount > 0.01) shakeAmount *= 0.95;\r
    else shakeAmount = 0;\r
\r
    switch (treeState) {\r
      case 'growing': {\r
        const done = updateBranches(time);\r
        drawScene(time);\r
        if (done) {\r
          treeState = 'holding';\r
          holdTimer = 0;\r
        }\r
        break;\r
      }\r
      case 'holding': {\r
        drawScene(time);\r
        holdTimer++;\r
        if (holdTimer >= HOLD_DURATION) {\r
          treeState = 'fading';\r
          fadeTimer = 0;\r
        }\r
        break;\r
      }\r
      case 'fading': {\r
        fadeTimer++;\r
        treeAlpha = Math.max(0, 1 - fadeTimer / FADE_DURATION);\r
        drawScene(time);\r
        if (fadeTimer >= FADE_DURATION) {\r
          treeState = 'waiting';\r
          waitTimer = 0;\r
        }\r
        break;\r
      }\r
      case 'waiting': {\r
        ctx.clearRect(0, 0, W, H);\r
        ctx.fillStyle = '#0a0a0a';\r
        ctx.fillRect(0, 0, W, H);\r
        waitTimer++;\r
        if (waitTimer >= WAIT_DURATION) {\r
          createTree();\r
        }\r
        break;\r
      }\r
    }\r
    if (running) requestAnimationFrame(frame);\r
  }\r
\r
  // --- Visibility pause ---\r
  let running = true;\r
  function startLoop() {\r
    if (!running) { running = true; requestAnimationFrame(frame); }\r
  }\r
\r
  document.addEventListener('visibilitychange', function() {\r
    if (document.hidden) { running = false; }\r
    else startLoop();\r
  });\r
\r
  // Mouse: move to push the tree with wind, click to shake it\r
  var mouseX = W / 2, mouseY = H / 2, mouseActive = false;\r
  var windForce = 0; // -1 to 1, based on mouse x relative to tree\r
  var shakeAmount = 0;\r
\r
  canvas.addEventListener('mousemove', function(e) {\r
    mouseX = e.clientX; mouseY = e.clientY; mouseActive = true;\r
    windForce = (mouseX - W / 2) / (W / 2); // -1 left, +1 right\r
  });\r
  canvas.addEventListener('mouseleave', function() { mouseActive = false; windForce = 0; });\r
  canvas.addEventListener('click', function() { shakeAmount = 1.0; });\r
  canvas.addEventListener('touchstart', function(e) {\r
    e.preventDefault(); mouseActive = true;\r
    mouseX = e.touches[0].clientX; mouseY = e.touches[0].clientY;\r
    windForce = (mouseX - W / 2) / (W / 2);\r
    shakeAmount = 1.0;\r
  }, { passive: false });\r
  canvas.addEventListener('touchmove', function(e) {\r
    e.preventDefault(); mouseX = e.touches[0].clientX; mouseY = e.touches[0].clientY;\r
    windForce = (mouseX - W / 2) / (W / 2);\r
  }, { passive: false });\r
  canvas.addEventListener('touchend', function() { mouseActive = false; windForce = 0; });\r
\r
  createTree();\r
  requestAnimationFrame(frame);\r
\r
  window.addEventListener('message', function(e) {\r
    if (e.data && e.data.type === 'param') {\r
      switch (e.data.name) {\r
        case 'GROWTH_SPEED_BASE': GROWTH_SPEED_BASE = e.data.value; break;\r
        case 'MAX_DEPTH': MAX_DEPTH = Math.round(e.data.value); break;\r
      }\r
    }\r
  });\r
})();\r
<\/script>\r
<script defer src="https://static.cloudflareinsights.com/beacon.min.js/v8c78df7c7c0f484497ecbca7046644da1771523124516" integrity="sha512-8DS7rgIrAmghBFwoOTujcf6D9rXvH8xm8JQ1Ja01h9QX8EzXldiszufYa4IFfKdLUKTTrnSFXLDkUEOTrZQ8Qg==" data-cf-beacon='{"version":"2024.11.0","token":"216c03e5eb1b42998a91f716785010f9","r":1,"server_timing":{"name":{"cfCacheStatus":true,"cfEdge":true,"cfExtPri":true,"cfL4":true,"cfOrigin":true,"cfSpeedBrain":true},"location_startswith":null}}' crossorigin="anonymous"><\/script>\r
</body>\r
</html>\r
`,n={speed:1,size:1,particleAmount:1,opacity:1,hue:0,saturation:1,brightness:1};function e(o,t,a){return Math.min(a,Math.max(t,o))}function k(o,t){const a=Math.max(0,Math.round(50*e(t,0,2))),s=1/e(o,.65,1.5);return A.replace(/<script[^>]+cloudflareinsights\.com[^>]*><\/script>/gi,"").replace("</head>",`<style data-generative-tree-focus>
html, body, canvas { width: 100%; height: 100%; margin: 0; overflow: hidden; background: #0a0a0a; }
.label { display: none !important; }
</style><script data-generative-tree-controls>
(function () {
  var nativeFrame = window.requestAnimationFrame.bind(window);
  var clock = { last: null, time: null };
  window.__GENERATIVE_TREE_CONTROLS = { speed: 1, paused: false };
  window.requestAnimationFrame = function (callback) {
    return nativeFrame(function (realTime) {
      var state = window.__GENERATIVE_TREE_CONTROLS;
      if (clock.last === null) {
        clock.last = realTime;
        clock.time = realTime;
      } else {
        if (!state.paused) clock.time += (realTime - clock.last) * state.speed;
        clock.last = realTime;
      }
      callback(clock.time);
    });
  };
  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'generative-tree-controls') return;
    var next = event.data.controls || {};
    if (Number.isFinite(next.speed)) {
      window.__GENERATIVE_TREE_CONTROLS.speed = Math.max(0, Math.min(3, next.speed));
    }
    window.__GENERATIVE_TREE_CONTROLS.paused = Boolean(next.paused);
  });
})();
<\/script></head>`).replace("const PARTICLE_COUNT = 50;",`const PARTICLE_COUNT = ${a};`).replace("const _pad = parseFloat(new URLSearchParams(location.search).get('p')) || 1;",`const _pad = ${s.toFixed(4)};`).replace(`function frame(time) {
    // Decay shake`,`function frame(time) {
    if (window.__GENERATIVE_TREE_CONTROLS.paused) { requestAnimationFrame(frame); return; }

    // Decay shake`).replace("b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed);","b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed * window.__GENERATIVE_TREE_CONTROLS.speed);").replace("holdTimer++;","holdTimer += window.__GENERATIVE_TREE_CONTROLS.speed;").replace("fadeTimer++;","fadeTimer += window.__GENERATIVE_TREE_CONTROLS.speed;").replace("waitTimer++;","waitTimer += window.__GENERATIVE_TREE_CONTROLS.speed;").replace(`  createTree();
  requestAnimationFrame(frame);`,`  function startTreeWhenSized() {
    resize();
    if (W <= 0 || H <= 0) {
      requestAnimationFrame(startTreeWhenSized);
      return;
    }
    createTree();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(startTreeWhenSized);`)}function P({speed:o=n.speed,size:t=n.size,particleAmount:a=n.particleAmount,opacity:s=n.opacity,hue:h=n.hue,saturation:p=n.saturation,brightness:w=n.brightness,className:u="",style:x}){const c=r.useRef(null),[T,v]=r.useState(!0),[E,y]=r.useState(()=>typeof document>"u"||!document.hidden),l=e(o,0,3),f=!T||!E||l===0,g=r.useMemo(()=>k(t,a),[a,t]),d=r.useCallback(()=>{c.current?.contentWindow?.postMessage({type:"generative-tree-controls",controls:{speed:l,paused:f}},"*")},[f,l]);return r.useEffect(()=>{const i=c.current;if(!i||typeof IntersectionObserver>"u")return;const m=new IntersectionObserver(([S])=>v(S?.isIntersecting??!0));return m.observe(i),()=>m.disconnect()},[]),r.useEffect(()=>{if(typeof document>"u")return;const i=()=>y(!document.hidden);return document.addEventListener("visibilitychange",i),()=>document.removeEventListener("visibilitychange",i)},[]),r.useEffect(()=>{d()},[d,g]),b.jsx("div",{className:`threeui-background generative-tree${u?` ${u}`:""}`,style:{background:"#0a0a0a",pointerEvents:"auto",...x},children:b.jsx("iframe",{ref:c,title:"Generative Tree background",srcDoc:g,sandbox:"allow-scripts",onLoad:d,"aria-hidden":"true",tabIndex:-1,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",border:0,background:"#0a0a0a",opacity:e(s,.05,1),filter:`hue-rotate(${e(h,-180,180)}deg) saturate(${e(p,0,2)}) brightness(${e(w,.35,1.8)})`}})})}export{n as GENERATIVE_TREE_DEFAULTS,P as GenerativeTree};
