import{j as e,r as D}from"./index-CSieyLX5.js";const u=`<!doctype html>\r
<html lang="en">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<title>Text on a Path — Three Studies in Motion</title>\r
<style>\r
  :root{\r
    --bg:#0b0b0b;\r
    --paper:#f1f2ee;\r
    --paper-in:#ebece7;\r
    --ink:#141310;\r
    --gap:15px;\r
    --pad:12px;\r
  }\r
  *{box-sizing:border-box;margin:0;padding:0}\r
  html,body{height:100%}\r
  body{\r
    background:var(--bg);\r
    font-family:"Courier New",Courier,monospace;\r
    -webkit-font-smoothing:antialiased;\r
    overflow:hidden;\r
    -webkit-user-select:none;user-select:none;\r
  }\r
  .frame{\r
    height:100%;\r
    display:flex;\r
    flex-direction:column;\r
    padding:var(--pad);\r
  }\r
  header{\r
    display:flex;\r
    align-items:baseline;\r
    justify-content:space-between;\r
    gap:24px;\r
    flex:0 0 auto;\r
    font-size:clamp(8.9px,.883vw,14px);\r
    line-height:1;\r
    letter-spacing:.121em;\r
  }\r
  .ttl{white-space:nowrap}\r
  .ttl b{color:#fff;font-weight:700}\r
  .ttl span{color:#949494;font-weight:400;margin-left:1.35em}\r
  .nav{color:#8e8e8e;white-space:nowrap}\r
  .stage{\r
    flex:1 1 auto;\r
    min-height:0;\r
    padding:0 24px;\r
    container-type:size;\r
    display:flex;\r
    align-items:center;\r
    justify-content:center;\r
  }\r
  .row{display:flex;gap:var(--gap)}\r
  .card{\r
    position:relative;\r
    width:min(calc((100cqw - 2*var(--gap))/3), 100cqh);\r
    aspect-ratio:1/1;\r
    border-radius:3.7%;\r
    overflow:hidden;\r
    container-type:inline-size;\r
    background:\r
      radial-gradient(ellipse 74% 74% at 50% 50%, var(--paper-in) 0%, var(--paper-in) 34%, var(--paper) 92%);\r
    isolation:isolate;\r
  }\r
  .card figcaption{\r
    position:absolute;\r
    top:4.05%;left:4.3%;\r
    font-size:2.92cqw;\r
    font-weight:700;\r
    letter-spacing:0;\r
    color:#12110e;\r
    z-index:2;\r
    pointer-events:none;\r
    white-space:nowrap;\r
  }\r
  canvas{\r
    position:absolute;inset:0;width:100%;height:100%;display:block;\r
    cursor:crosshair;touch-action:none;\r
  }\r
  @media (max-width:820px){\r
    :root{--gap:12px}\r
    .stage{padding:0;overflow-y:auto;align-items:flex-start}\r
    .row{flex-direction:column;padding:2px 0 14px}\r
    .card{width:min(100cqw, 76cqh)}\r
  }\r
  @media (max-width:700px){ .nav{display:none} }\r
</style>\r
</head>\r
<body>\r
<div class="frame">\r
  <header>\r
    <div class="ttl"><b>TEXT ON A PATH</b><span>— THREE STUDIES IN MOTION</span></div>\r
    <div class="nav">WRITE · RIPPLE · ROLL</div>\r
  </header>\r
\r
  <div class="stage">\r
    <div class="row">\r
      <figure class="card" id="c-write"><figcaption>03 / SKYWRITING</figcaption><canvas id="write"></canvas></figure>\r
      <figure class="card" id="c-ripple"><figcaption>04 / RIPPLE</figcaption><canvas id="ripple"></canvas></figure>\r
      <figure class="card" id="c-ball"><figcaption>05 / BALL</figcaption><canvas id="ball"></canvas></figure>\r
    </div>\r
  </div>\r
</div>\r
\r
<script>\r
(function(){\r
  "use strict";\r
\r
  var MONO = '"Courier New", Courier, monospace';\r
  var INK  = '20,19,16';\r
\r
  /* ---------- tiny seeded rng so the plates are stable across reloads ---------- */\r
  function rng(seed){\r
    var s = seed >>> 0;\r
    return function(){\r
      s ^= s << 13; s >>>= 0;\r
      s ^= s >> 17;\r
      s ^= s << 5;  s >>>= 0;\r
      return s / 4294967296;\r
    };\r
  }\r
\r
  /* ---------- canvas plumbing ---------- */\r
  function Surface(canvas){\r
    this.el = canvas;\r
    this.ctx = canvas.getContext('2d');\r
    this.w = 0; this.h = 0; this.dpr = 1;\r
    this.resize();\r
  }\r
  Surface.prototype.resize = function(){\r
    var r = this.el.getBoundingClientRect();\r
    if (!r.width || !r.height) return false;\r
    var dpr = Math.min(2, window.devicePixelRatio || 1);\r
    var w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);\r
    if (w === this.el.width && h === this.el.height && this.w === r.width) return false;\r
    this.el.width = w; this.el.height = h;\r
    this.w = r.width; this.h = r.height; this.dpr = dpr;\r
    this.ctx.setTransform(dpr,0,0,dpr,0,0);\r
    return true;\r
  };\r
\r
  /* pointer helper -> local css coords of the canvas */\r
  function local(canvas, e){\r
    var r = canvas.getBoundingClientRect();\r
    return { x: e.clientX - r.left, y: e.clientY - r.top };\r
  }\r
\r
  /* =========================================================\r
     03 / SKYWRITING — letters emitted along the cursor path\r
     ========================================================= */\r
  var Write = (function(){\r
    var cv = document.getElementById('write');\r
    var s  = new Surface(cv);\r
    var PHRASE = "thepathfollowsyourhandwhereveritgoeswritinglight";\r
    var MAX_AGE = 2200;          // ms a glyph survives\r
    var glyphs = [];\r
    var idx = 0, acc = 0, last = null, inside = false;\r
    var hint = 0;                // 0..1 opacity of the idle prompt\r
\r
    function metrics(){\r
      var k = s.w;\r
      var fs = k*0.0290;\r
      return { fs: fs, sp: fs*0.55 };   // step by roughly the font's own advance\r
    }\r
\r
    function emit(x, y, now){\r
      var m = metrics();\r
      if (!last){ last = {x:x,y:y}; return; }\r
      var dx = x-last.x, dy = y-last.y, d = Math.sqrt(dx*dx+dy*dy);\r
      if (d < 0.001) return;\r
      var ang = Math.atan2(dy, dx);\r
      var t = 0, rem = d;\r
      while (acc + rem >= m.sp){\r
        var need = m.sp - acc;\r
        t += need; rem -= need; acc = 0;\r
        var f = t/d;\r
        glyphs.push({\r
          x: last.x + dx*f,\r
          y: last.y + dy*f,\r
          a: ang,\r
          c: PHRASE.charAt(idx % PHRASE.length),\r
          t: now\r
        });\r
        idx++;\r
      }\r
      acc += rem;\r
      last = {x:x, y:y};\r
    }\r
\r
    cv.addEventListener('pointerenter', function(){ inside = true; last = null; acc = 0; });\r
    cv.addEventListener('pointerleave', function(){ inside = false; last = null; });\r
    cv.addEventListener('pointermove', function(e){\r
      var p = local(cv, e);\r
      inside = true;\r
      emit(p.x, p.y, performance.now());\r
    });\r
\r
    function draw(now, dt){\r
      var ctx = s.ctx, m = metrics();\r
      ctx.clearRect(0,0,s.w,s.h);\r
\r
      while (glyphs.length && now - glyphs[0].t > MAX_AGE) glyphs.shift();\r
      if (glyphs.length > 900) glyphs.splice(0, glyphs.length - 900);\r
\r
      ctx.font = m.fs.toFixed(2) + 'px ' + MONO;\r
      ctx.textAlign = 'center';\r
      ctx.textBaseline = 'middle';\r
\r
      for (var i=0;i<glyphs.length;i++){\r
        var g = glyphs[i];\r
        var k = 1 - (now - g.t)/MAX_AGE;\r
        if (k <= 0) continue;\r
        var a = Math.pow(Math.min(1, k*1.9), 1.25);   // holds full ink near the head, long soft tail\r
        ctx.save();\r
        ctx.translate(g.x, g.y);\r
        ctx.rotate(g.a);\r
        ctx.fillStyle = 'rgba(' + INK + ',' + a.toFixed(3) + ')';\r
        ctx.fillText(g.c, 0, 0);\r
        ctx.restore();\r
      }\r
\r
      /* idle prompt */\r
      var want = (!inside && glyphs.length === 0) ? 1 : 0;\r
      hint += (want - hint) * Math.min(1, dt/260);\r
      if (hint > 0.004){\r
        ctx.save();\r
        ctx.font = (s.w*0.0268).toFixed(2) + 'px ' + MONO;\r
        ctx.textAlign = 'center';\r
        ctx.textBaseline = 'middle';\r
        ctx.fillStyle = 'rgba(' + INK + ',' + (hint*0.86).toFixed(3) + ')';\r
        ctx.fillText('move the cursor here', s.w/2, s.h/2);\r
        ctx.restore();\r
      }\r
    }\r
\r
    return { s:s, draw:draw, reset:function(){ glyphs.length = 0; last = null; } };\r
  })();\r
\r
  /* =========================================================\r
     04 / RIPPLE — static glyph plate, rings fire on click\r
     ========================================================= */\r
  var Ripple = (function(){\r
    var cv = document.getElementById('ripple');\r
    var s  = new Surface(cv);\r
    var N  = 24;\r
    var CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789=?#§¶△◊×÷%@&*/<>+-$¥£~^|:;.,()[]{}";\r
    var plate = [];\r
    (function(){\r
      var r = rng(20260809);\r
      for (var i=0;i<N*N;i++) plate.push(CHARS.charAt(Math.floor(r()*CHARS.length)));\r
    })();\r
\r
    var rings = [];\r
    var LIFE  = 1250;   // ms\r
\r
    cv.addEventListener('pointerdown', function(e){\r
      var p = local(cv, e);\r
      rings.push({ x:p.x, y:p.y, t:performance.now() });\r
      if (rings.length > 8) rings.shift();\r
    });\r
\r
    function draw(now){\r
      var ctx = s.ctx;\r
      ctx.clearRect(0,0,s.w,s.h);\r
\r
      var cell = s.w * 0.02860;\r
      var fs   = cell * 1.10;\r
      var x0   = s.w/2 - cell*(N-1)/2;\r
      var y0   = s.h/2 - cell*(N-1)/2;\r
\r
      /* prune */\r
      while (rings.length && now - rings[0].t > LIFE) rings.shift();\r
\r
      var speed = s.w * 1.20;          // px / s\r
      var band  = cell * 2.45;\r
\r
      ctx.textAlign = 'center';\r
      ctx.textBaseline = 'middle';\r
      ctx.font = fs.toFixed(2) + 'px ' + MONO;\r
      ctx.lineJoin = 'round';\r
\r
      for (var gy=0; gy<N; gy++){\r
        var py = y0 + gy*cell;\r
        for (var gx=0; gx<N; gx++){\r
          var px = x0 + gx*cell;\r
          var v = 0;\r
          for (var k=0;k<rings.length;k++){\r
            var R = rings[k];\r
            var age = (now - R.t)/1000;\r
            if (age < 0) continue;\r
            var rad = speed*age;\r
            var dx = px - R.x, dy = py - R.y;\r
            var d  = Math.sqrt(dx*dx+dy*dy);\r
            var q  = (d - rad)/band;\r
            if (q > 2.4 || q < -3.8) continue;\r
            if (q < 0) q *= 0.62;              // the wave drags a tail behind its front\r
            var env = Math.max(0, 1 - age/(LIFE/1000));\r
            v += Math.exp(-q*q) * Math.pow(env, 1.15);\r
          }\r
          if (v > 1) v = 1;\r
\r
          var a = 0.82 + v*0.18;\r
          var col = 'rgba(' + INK + ',' + a.toFixed(3) + ')';\r
          var ch = plate[gy*N+gx];\r
          ctx.fillStyle = col;\r
          ctx.fillText(ch, px, py);\r
          if (v > 0.03){                       // the ring reads as extra weight, not just tone\r
            ctx.strokeStyle = col;\r
            ctx.lineWidth = fs * v * 0.105;\r
            ctx.strokeText(ch, px, py);\r
          }\r
        }\r
      }\r
    }\r
\r
    return { s:s, draw:draw, reset:function(){ rings.length = 0; } };\r
  })();\r
\r
  /* =========================================================\r
     05 / BALL — glyphs on a spinning sphere, far side shrunk away\r
     ========================================================= */\r
  var Ball = (function(){\r
    var cv = document.getElementById('ball');\r
    var s  = new Surface(cv);\r
    var CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789=?#§¶△◊×÷%@&*/<>+-$¥£ΑΒΓΔΕΖΗΘΛΞΠΣΦΨΩαβγδεζηθλμξπστυφχψω«»‹›";\r
    var N = 1900;\r
    var pts = [];\r
    (function(){\r
      var r = rng(77712345);\r
      for (var i=0;i<N;i++){\r
        /* uniform random on the sphere — a lattice would show its spiral arms */\r
        var y = 1 - 2*r();\r
        var rad = Math.sqrt(Math.max(0, 1 - y*y));\r
        var th = r() * Math.PI * 2;\r
        pts.push({\r
          x: Math.cos(th)*rad, y: y, z: Math.sin(th)*rad,\r
          c: CHARS.charAt(Math.floor(r()*CHARS.length)),\r
          back: 0        // timestamp at which it regrows\r
        });\r
      }\r
    })();\r
\r
    var spin = 0, vel = 0.17, hover = false;\r
    var TILT = 0.17, ct = Math.cos(TILT), st = Math.sin(TILT);\r
    var parts = [];\r
    var proj = new Float32Array(N*4);   // x, y, scale, depth\r
    var RR = 0.3065, FS = 0.0265, CYOFF = 0.046;  // radius / glyph size / drop, as fractions of the card\r
\r
    cv.addEventListener('pointerenter', function(){ hover = true; });\r
    cv.addEventListener('pointerleave', function(){ hover = false; });\r
\r
    cv.addEventListener('pointerdown', function(e){\r
      var p = local(cv, e);\r
      var fs = s.w*FS;\r
      var now = performance.now();\r
      var hitR = s.w*0.055, hit = hitR*hitR;\r
      for (var i=0;i<N;i++){\r
        if (pts[i].back > now) continue;\r
        if (proj[i*4+3] < 0.72) continue;   // only the letters actually facing you\r
        var dx = proj[i*4] - p.x, dy = proj[i*4+1] - p.y;\r
        if (dx*dx + dy*dy > hit) continue;\r
        var d = Math.sqrt(dx*dx+dy*dy) || 1;\r
        pts[i].back = now + 1500 + Math.random()*260;\r
        parts.push({\r
          x: proj[i*4], y: proj[i*4+1],\r
          vx: (dx/d)*s.w*(0.10 + Math.random()*0.16) + (Math.random()-0.5)*s.w*0.05,\r
          vy: (dy/d)*s.w*0.08 - s.w*(0.04 + Math.random()*0.10),\r
          rot: 0, vr: (Math.random()-0.5)*5.5,\r
          size: fs*(0.85 + 0.15*proj[i*4+2]),   // reads as a whole letter once it is off the ball\r
          c: pts[i].c,\r
          t: now, life: 2100\r
        });\r
      }\r
      if (parts.length > 420) parts.splice(0, parts.length - 420);\r
    });\r
\r
    function draw(now, dt){\r
      var ctx = s.ctx;\r
      ctx.clearRect(0,0,s.w,s.h);\r
\r
      var target = hover ? 0.62 : 0.17;\r
      vel += (target - vel) * Math.min(1, dt/300);\r
      spin += vel * dt/1000;\r
\r
      var cx = s.w/2, cy = s.h/2 + s.w*CYOFF;\r
      var R  = s.w*RR;\r
      var fs = s.w*FS;\r
      var cs = Math.cos(spin), sn = Math.sin(spin);\r
\r
      var order = [];\r
      for (var i=0;i<N;i++){\r
        var p = pts[i];\r
        var x1 =  p.x*cs - p.z*sn;\r
        var z1 =  p.x*sn + p.z*cs;\r
        var y2 =  p.y*ct - z1*st;\r
        var z2 =  p.y*st + z1*ct;\r
        var d  = (z2 + 1) * 0.5;            // 0 = far side, 1 = nearest point\r
        var sc = 0.10 + 0.90*Math.pow(d, 1.8);\r
        var px = cx + x1*R;\r
        var py = cy + y2*R;\r
        proj[i*4] = px; proj[i*4+1] = py; proj[i*4+2] = sc; proj[i*4+3] = d;\r
        if (p.back > now) continue;\r
        order.push(i);\r
      }\r
      order.sort(function(a,b){ return proj[a*4+3] - proj[b*4+3]; });\r
\r
      ctx.textAlign = 'center';\r
      ctx.textBaseline = 'middle';\r
\r
      var lastFont = '';\r
      for (var k=0;k<order.length;k++){\r
        var j = order[k];\r
        var z2b = proj[j*4+3], scb = proj[j*4+2];\r
        var a = 0.55 + 0.45*Math.pow(z2b, 1.10);\r
        var grow = pts[j].back ? Math.min(1, (now - pts[j].back)/420) : 1;\r
        if (grow < 1) a *= grow;\r
        /* depth-sorted, so quantising the size keeps ctx.font churn low */\r
        var f = 'bold ' + (Math.round(fs*scb*4)/4) + 'px ' + MONO;\r
        if (f !== lastFont){ ctx.font = f; lastFont = f; }\r
        ctx.fillStyle = 'rgba(' + INK + ',' + a.toFixed(3) + ')';\r
        ctx.fillText(pts[j].c, proj[j*4], proj[j*4+1]);\r
      }\r
\r
      /* knocked-loose letters */\r
      var g = s.w*0.80;\r
      for (var m=parts.length-1; m>=0; m--){\r
        var q = parts[m];\r
        var age = now - q.t;\r
        if (age > q.life || q.y > s.h + 40){ parts.splice(m,1); continue; }\r
        q.vy += g * dt/1000;\r
        q.x  += q.vx * dt/1000;\r
        q.y  += q.vy * dt/1000;\r
        q.rot += q.vr * dt/1000;\r
        var af = Math.max(0, 1 - age/q.life);\r
        ctx.save();\r
        ctx.translate(q.x, q.y);\r
        ctx.rotate(q.rot);\r
        ctx.font = 'bold ' + q.size.toFixed(2) + 'px ' + MONO;\r
        ctx.fillStyle = 'rgba(' + INK + ',' + (0.95*Math.pow(af,0.5)).toFixed(3) + ')';\r
        ctx.fillText(q.c, 0, 0);\r
        ctx.restore();\r
      }\r
    }\r
\r
    return { s:s, draw:draw, reset:function(){ parts.length = 0; } };\r
  })();\r
\r
  /* ---------- loop ---------- */\r
  var studies = [Write, Ripple, Ball];\r
  var prev = performance.now();\r
\r
  function frame(now){\r
    var dt = Math.min(64, now - prev); prev = now;\r
    for (var i=0;i<studies.length;i++) studies[i].draw(now, dt);\r
    requestAnimationFrame(frame);\r
  }\r
  requestAnimationFrame(frame);\r
\r
  function onResize(){\r
    for (var i=0;i<studies.length;i++){\r
      if (studies[i].s.resize() && studies[i].reset) studies[i].reset();\r
    }\r
  }\r
  window.addEventListener('resize', onResize);\r
  if (window.ResizeObserver){\r
    var ro = new ResizeObserver(onResize);\r
    ro.observe(document.querySelector('.stage'));\r
  }\r
  onResize();\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,h=`<!doctype html>\r
<html lang="en">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<title>Text on a Path II — Six More Studies in Motion</title>\r
<style>\r
  :root{\r
    --bg:#08090a;\r
    --line:rgba(255,255,255,.028);\r
    --line-strong:rgba(255,255,255,.05);\r
    --fig:rgba(255,255,255,.24);\r
    --title:#f2f3f5;\r
    --copy:rgba(255,255,255,.46);\r
    --sans:-apple-system,BlinkMacSystemFont,"Inter","Segoe UI",Helvetica,Arial,sans-serif;\r
  }\r
  *{box-sizing:border-box;margin:0;padding:0}\r
  html,body{height:100%}\r
  body{\r
    background:var(--bg);\r
    font-family:var(--sans);\r
    color:var(--copy);\r
    -webkit-font-smoothing:antialiased;\r
    overflow:hidden;\r
    -webkit-user-select:none;user-select:none;\r
  }\r
  .frame{height:100%;display:flex;flex-direction:column;padding:clamp(18px,2.2vw,34px)}\r
  header{\r
    display:flex;align-items:baseline;justify-content:space-between;gap:24px;flex:0 0 auto;\r
    font-size:clamp(9.5px,.78vw,12px);font-weight:500;line-height:1;letter-spacing:.15em;\r
    padding-bottom:clamp(14px,1.6vw,22px);\r
    border-bottom:1px solid var(--line);\r
  }\r
  .ttl{white-space:nowrap;color:rgba(255,255,255,.78)}\r
  .ttl b{font-weight:600;color:rgba(255,255,255,.92)}\r
  .ttl span{color:rgba(255,255,255,.30);margin-left:1.5em}\r
  .nav{color:rgba(255,255,255,.30);white-space:nowrap}\r
\r
  .grid{\r
    position:relative;\r
    flex:1 1 auto;min-height:0;\r
    display:grid;\r
    grid-template-columns:repeat(3,1fr);\r
    grid-auto-rows:1fr;\r
  }\r
  .fig{\r
    position:relative;min-width:0;min-height:0;\r
    display:flex;flex-direction:column;justify-content:center;\r
    padding:clamp(14px,1.35vw,22px) clamp(16px,1.7vw,28px) clamp(12px,1.2vw,20px);\r
  }\r
  /* the only chrome: hairlines between the figures */\r
  .fig::before{\r
    content:"";position:absolute;left:0;top:0;bottom:0;width:1px;background:var(--line);\r
  }\r
  .fig:nth-child(3n+1)::before{display:none}\r
  .fig:nth-child(n+4)::after{\r
    content:"";position:absolute;left:0;right:0;top:0;height:1px;background:var(--line);\r
  }\r
  .fignum{\r
    font-size:clamp(9px,.72vw,11.5px);font-weight:500;letter-spacing:.17em;\r
    color:var(--fig);flex:0 0 auto;\r
  }\r
  .art{\r
    flex:1 1 auto;min-height:0;max-height:min(100%, 52vh);\r
    margin:clamp(4px,.5vw,10px) 0 clamp(10px,1.1vw,18px);\r
    display:flex;align-items:center;justify-content:center;\r
    container-type:size;\r
  }\r
  .plate{\r
    /* square, centred: every study measures itself off one side */\r
    position:relative;width:min(100cqw,100cqh);height:min(100cqw,100cqh);\r
    cursor:crosshair;touch-action:none;\r
    /* a breath of light under the drawing, the way the reference lifts its figures */\r
    background:radial-gradient(ellipse 60% 58% at 50% 48%, rgba(255,255,255,.038), rgba(255,255,255,0) 70%);\r
  }\r
  h3{\r
    font-size:clamp(13px,1.03vw,16px);font-weight:500;letter-spacing:-.01em;\r
    color:var(--title);margin-bottom:.42em;flex:0 0 auto;\r
  }\r
  .fig p{\r
    font-size:clamp(12px,.95vw,15px);line-height:1.58;color:var(--copy);\r
    max-width:34ch;flex:0 0 auto;\r
  }\r
  .plate canvas{\r
    position:absolute;inset:0;width:100%;height:100%;display:block;\r
    /* its own layer, so repainting the drawing never re-rasterises the copy under it */\r
    transform:translateZ(0);contain:strict;\r
  }\r
\r
  @media (max-width:900px){\r
    /* stacked: plain block flow, so no grid row ever compresses a figure */\r
    .grid{display:block;overflow-y:auto;-webkit-overflow-scrolling:touch}\r
    .fig{display:block;padding:26px 4px 30px}\r
    .fig::before{display:none}\r
    .fig:nth-child(n+2)::after{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:var(--line)}\r
    .art{height:min(78vw,420px);max-height:none;margin:14px 0 20px}\r
    .plate{width:min(100cqw,100cqh);height:min(100cqw,100cqh)}\r
    .fig p{max-width:none}\r
    .nav{display:none}\r
  }\r
</style>\r
</head>\r
<body>\r
<div class="frame">\r
  <header>\r
    <div class="ttl"><b>TEXT ON A PATH</b><span>SIX MORE STUDIES IN MOTION</span></div>\r
    <div class="nav">GLOBE · CODEX · CLAUDE · BOOK · CARD · CLOTH</div>\r
  </header>\r
\r
  <div class="grid" id="grid">\r
    <section class="fig">\r
      <div class="fignum">FIG 06</div>\r
      <div class="art"><div class="plate"><canvas id="globe"></canvas></div></div>\r
      <h3>Globe</h3>\r
      <p>Land drawn as type along the latitude lines. Drag, scroll and click to pin.</p>\r
    </section>\r
    <section class="fig">\r
      <div class="fignum">FIG 07</div>\r
      <div class="art"><div class="plate"><canvas id="codex"></canvas></div></div>\r
      <h3>Codex</h3>\r
      <p>The mark&rsquo;s outline sampled as one path, with a sentence running its full length.</p>\r
    </section>\r
    <section class="fig">\r
      <div class="fignum">FIG 08</div>\r
      <div class="art"><div class="plate"><canvas id="mark"></canvas></div></div>\r
      <h3>Claude Code</h3>\r
      <p>Two marks sharing a cloud of glyphs, paired so the change reads as a turn.</p>\r
    </section>\r
    <section class="fig">\r
      <div class="fignum">FIG 09</div>\r
      <div class="art"><div class="plate"><canvas id="book"></canvas></div></div>\r
      <h3>Book</h3>\r
      <p>The turning leaf is a curved surface, not a door. Drag through five spreads.</p>\r
    </section>\r
    <section class="fig">\r
      <div class="fignum">FIG 10</div>\r
      <div class="art"><div class="plate"><canvas id="tilt"></canvas></div></div>\r
      <h3>Card</h3>\r
      <p>Every glyph placed in card space, pushed through the same perspective divide.</p>\r
    </section>\r
    <section class="fig">\r
      <div class="fignum">FIG 11</div>\r
      <div class="art"><div class="plate"><canvas id="cloth"></canvas></div></div>\r
      <h3>Cloth</h3>\r
      <p>A verlet sheet of letters that shear with the weave. Grab it and pull.</p>\r
    </section>\r
  </div>\r
</div>\r
\r
<script>\r
(function(){\r
  "use strict";\r
\r
  var FACE = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';\r
  var INK  = '226,228,233';        // soft light type on a near-black ground\r
  var GROUND = '#08090a';\r
  var SVGNS = 'http://www.w3.org/2000/svg';\r
\r
  /* the two marks, straight from simple-icons (24x24 viewBox) */\r
  var D_OPENAI = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z";\r
  var D_CCODE  = "M21 10.5h3v3h-3v3h-1.5v3H18v-3h-1.5v3H15v-3H9v3H7.5v-3H6v3H4.5v-3H3v-3H0v-3h3v-6h18Zm-15 0h1.5v-3H6Zm10.5 0H18v-3h-1.5z";\r
  var D_CLAUDE = "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z";\r
  var LAND_B64 = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPcBAOD/HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//+P//f/LwgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/v/4/////wcAAAAEAPABAAAAfAAAAAAAAAAAAAAAAAAAAADg9w/4/////wEAAP4AAAAAAAAA+AAAAAAAAAAAAAAAAAAAAIAG+Of//////wAAAHwGAAAAAAAAAAMAAAAAAAAAAAAAAACABwAc/4P//////wAAADAAAAAAQAAAAD4AAAAAAAAAAAAAAAAAfMbDcQAA/v///wAAAAAAAADABwAA//8HAMAPAAAAAAAAAABgAAAAAAAA/P///wAAAAAAAABwAADg//8AAAAAAAAAAAAAAADwG457dwcA8P//HwAAAAAAAAAYAAD///9/eAAAAAAAAAAAAAD4/g0H/w8A8P//PwAAAAAAAAAOgOv/////fwD/AAAAAAA/AAAA/B84/v8A8P//LwAAAAD4AAAA4PP//////////wAAAOD///H/+D/3cPgDoP//DwAAAID/BwAAx/v/////////P4AA/P///////////////////////w8AAOcBAAgAAAAAAAAAAAAAgP///////////////////////wcAACYAAAQAAAAAAAAAAAAAgf///////////////////////wMM8AAAAAAAAAAAAAAAAAAAIID/////////e+wPwH8AgA8AAP/5z/////////////////8/ANH///////9/AIALgD8AAAAAwH/+//////////////////9/APj///////8fADwAAD8AAAAA8D/+//////////////////sPAPC/+f////8fAPwAADgAAAAA8D/+////////////////D/wBAMCfAP////8PAPwYAAAAAAAA8H/4//////////////9/DgcAAAAcAOD///8/APw/AAAAAAAQAB7w//////////////8BgAMAAAACAMD/////Afh/AAAAAAA4gBz+/////////////38A4AMAAMAAAMD/////B/z/AAAAAABwwAb+/////////////x8A8AEAAAAAAAD/////P///AwAAAADmgOH//////////////z8A4AAAAAAAAAD+////P/7/BwAAAAD28P////////////////8D4AAAAAAAAAD8////f/7/BwAAAADz+f////////////////8HIAAAAAAAAAD6////////BAAAAABw/v////////////////8EAAAAAAAAAADo//////8jHgAAAACA//////////////////8MAAAAAAAAAADQ//////8OPgAAAADw//////////////////8AAAAAAAAAAADg//////+PIAAAAADA////v////////////38EAAAAAAAAAADg////////AAAAAACA//v/zD/8/////////z8AAAAAAAAAAADg//////8bAAAAAACA//N/gD///////////x8GAAAAAAAAAADw//////8AAAAAAAD+B8c/AD/+/////////wcPAAAAAAAAAADg//////8AAAAAAAD+gx4/DH74/////////wABAAAAAAAAAADg/////x8AAAAAAAD+gbCn///8////////fQABAAAAAAAAAADg/////w8AAAAAAAD/gCDn///4//////9/MgADAAAAAAAAAADA/////w8AAAAAAAD+AADm/3/4//////8/cIABAAAAAAAAAADA/////wcAAAAAAAA44AHC///5////////4+ABAAAAAAAAAACA/////wcAAAAAAACI/wEA4P//////////4OgAAAAAAAAAAAAA/////wMAAAAAAAD4/wAA4P//////////ADYAAAAAAAAAAAAA/P///wEAAAAAAAD+/wEA8P//////////AQcAAAAAAAAAAAAA+P//fwAAAAAAAAD//w8P8P//////////AQEAAAAAAAAAAAAAyP//fwAAAAAAAAD//3//////////////AQAAAAAAAAAAAAAA0P+PYQAAAAAAAAD//////z//////////AwAAAAAAAAAAAAAAoP8HwAAAAAAAAMD/////83/+////////AQAAAAAAAAAAAAAAIP8DwAAAAAAAAOD/////5//I////////AAAAAAAAAAAAAAAAQP4DgAAAAAAAAPD/////z/+A////////AAAAAAAAAAAAAAAAAPwDAAIAAAAAAPD/////z/8ZwP////9/AQAAAAAAAAAAAAAAAPgDQAAAAAAAAPj/////j/9/gP////8fAQAAAAAAAAAAAAAAAPADEAMAAAAAAPz/////v///AP9//P8DAAAAAAAAAAAAAAAAAPADAwwAAAAAAPj/////P/9/APw//B8AAAAAAAAAAAAIAAAAAPCHA8AAAAAAAPj/////P/4/APwP+J8BAAAAAAAAAAAAAAAAAMD/A0YEAAAAAPj/////f/4fAPwH+B8AAwAAAAAAAAAAAAAAAAD/AQAAAAAAAPj/////f/wHAPgD8D8AAwAAAAAAAAAAAAAAAADgHwAAAAAAAPj///////wDAPgAwH8AAQAAAAAAAAAAAAAAAADAHwAAAAAAAPz//////30AAPAAwH8AAAAAAAAAAAAAAAAAAAAAHAAAAAAAAPj//////wsAAPAAgH4AAQAAAAAAAAAAAAAAAAAAGEAAAAAAAPj//////wMBAPAAgHwAAAAAAAAAAAAAAAAAAAAAGPAhAAAAAPD///////cBAOAAgDiABAAAAAAAAAAAAAAAAAAAIPl/AAAAAOD///////8AAGABABBAFAAAAAAAAAAAAAAAAAAAgP7/AQAAAMD///////8AAAABgAAAHAAAAAAAAAAAAAAAAAAAAPz/AQAAAID///////8AAAABAAEgCAAAAAAAAAAAAAAAAAAAAPz/HwAAAAD/8P///38AAAAAAANgAAAAAAAAAAAAAAAAAAAAAPz/fwAAAAAAoP///z8AAAAAYAd4AAAAAAAAAAAAAAAAAAAAAPz/fwAAAAAAAP///x8AAAAAwAY8AAAAAAAAAAAAAAAAAAAAAP7//wAAAAAAAP///w8AAAAAgAc+AAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAP///wcAAAAAgIM/TwAAAAAAAAAAAAAAAAAAAP///wEAAAAAgP///wMAAAAAAIc/QAQAAAAAAAAAAAAAAAAAgP///w8AAAAAgP///wEAAAAAAA6fAUQAAAAAAAAAAAAAAAAAAP////8AAAAAAP///wAAAAAAAB6ewuwDAgAAAAAAAAAAAAAAgP////8DAAAAAP7//wAAAAAAABwAAvAPAgAAAAAAAAAAAAAAgP////8PAAAAAPz/fwAAAAAAABAAAMCfAQAAAAAAAAAAAAAAAP////8PAAAAAPz//wAAAAAAAOADAIA/MAAAAAAAAAAAAAAAAP7///8PAAAAAPz/fwAAAAAAAAAPAMBngAAAAAAAAAAAAAAAAP7///8PAAAAAPz//wAAAAAAAAAACABAAAAAAAAAAAAAAAAAAPz///8HAAAAAPj//wAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAPz///8DAAAAAPj//wAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAPj///8BAAAAAPz//4AAAAAAAAAAAB8GAAAAAAAAAAAAAAAAAPj///8BAAAAAPz//8EAAAAAAAAAIB8OAAAAAAAAAAAAAAAAAPD///8BAAAAAP7//+AAAAAAAAAA+B8OACAAAAAAAAAAAAAAAMD///8BAAAAAP7/f/gAAAAAAAAA/H8eAAAAAAAAAAAAAAAAAID///8AAAAAAP7/H/gAAAAAAAAA/P8fAABAAAAAAAAAAAAAAAD///8AAAAAAPz/D3AAAAAAAAAA/v8/AAAAAAAAAAAAAAAAAAD///8AAAAAAPj/D3gAAAAAAADA//9/AAgAAAAAAAAAAAAAAAD//38AAAAAAPj/DzgAAAAAAADw////AAAAAAAAAAAAAAAAAAD//x8AAAAAAPD/DzgAAAAAAAD4////AQAAAAAAAAAAAAAAAAD//wMAAAAAAPD/DzgAAAAAAAD4////AwAAAAAAAAAAAAAAAID//wEAAAAAAPD/AwAAAAAAAAD4////AwAAAAAAAAAAAAAAAID//wEAAAAAAPD/AwAAAAAAAAD4////BwAAAAAAAAAAAAAAAID//wEAAAAAAOD/AwAAAAAAAAD4////BwAAAAAAAAAAAAAAAID//wAAAAAAAOD/AQAAAAAAAADw////BwAAAAAAAAAAAAAAAID//wAAAAAAAMD/AAAAAAAAAADw////AwAAAAAAAAAAAAAAAID/fwAAAAAAAIB/AAAAAAAAAADgf/z/AwAAAAAAAAAAAAAAAID/PwAAAAAAAIA/AAAAAAAAAADgB/D/AQAAAAAAAAAAAAAAAMD/HQAAAAAAAIABAAAAAAAAAADwAND/AQAAAAAAAAAAAAAAAMD/AwAAAAAAAAAAAAAAAAAAAAAAAID/AAAIAAAAAAAAAAAAAMD/BwAAAAAAAAAAAAAAAAAAAAAAAAD/AAAQAAAAAAAAAAAAAOD/AwAAAAAAAAAAAAAAAAAAAAAAAAA+AABwAAAAAAAAAAAAAOA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAOA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAOAPAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAGAAAAAAAAAAAAAMAPAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAADAAAAAAAAAAAAAPAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMABAAAAAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOABAAAAAAAAAAAAAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAPABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPCBAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAA+AABAAJ8//j8PAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAPD/fwD///////8/AAAAAAAAAAAAAAAAAIA+AAAAAAAAAAAAPP///8D/////////HwAAAAAAAAAAAAAAAIA9AAAAAAAA8Pz/////P/j//////////wMAAAAAAAAAAMAAAPB9AAAAAID/////////P/7///////////8BAAAAAAAAAOABAwB/AAAAAPD///////////////////////8AAAAAAFACPoD///9/AAAAAPD//////////////////////x8AAAAA+P////////8HAAAAAP///////////////////////wcAAAAA/v///////wMAAAAA/v///////////////////////wcAAAD8/////////w8AAA7w/////////////////////////w8AAMAB/////////wMAgB84/////////////////////////wEAAAAA/P///////3/w4AcA/////////////////////////wAAAADg//////////8/gM///////////////////////////wMAAADg/////////////f///////////////////////////z8A7wMA/v////////////////////////////////////////8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";\r
\r
  /* 64 ready-made ink strings — assigning a freshly built rgba() per glyph is what\r
     drags a page like this from 60fps to 20 */\r
  /* on black the eye needs far less ink, so every alpha runs through SOFT first */\r
  var SOFT = 0.88;\r
  var INK64 = [];\r
  for (var q0=0;q0<64;q0++) INK64.push('rgba(' + INK + ',' + (q0/63*SOFT).toFixed(4) + ')');\r
  function ink(a){ return INK64[a <= 0 ? 0 : a >= 1 ? 63 : (a*63)|0]; }\r
\r
  /* ---------- shared plumbing ---------- */\r
  function rng(seed){\r
    var s = seed >>> 0;\r
    return function(){\r
      s ^= s << 13; s >>>= 0;\r
      s ^= s >> 17;\r
      s ^= s << 5;  s >>>= 0;\r
      return s / 4294967296;\r
    };\r
  }\r
\r
  /* one canvas per figure, sized to the drawing only. A single board spanning the\r
     whole grid also had to composite every empty text row, and this page is\r
     pixel-bound, so trimming that area is the cheapest frame you can buy. */\r
  function Surface(el){\r
    this.el = el; this.ctx = el.getContext('2d');\r
    this.w = 0; this.h = 0; this.dpr = 1;\r
    this.resize();\r
  }\r
  Surface.prototype.resize = function(){\r
    var r = this.el.getBoundingClientRect();\r
    if (!r.width || !r.height) return false;\r
    var dpr = Math.min(1.5, window.devicePixelRatio || 1);\r
    var w = Math.round(r.width*dpr), h = Math.round(r.height*dpr);\r
    if (w === this.el.width && h === this.el.height && this.w === r.width) return false;\r
    this.el.width = w; this.el.height = h;\r
    this.w = r.width; this.h = r.height; this.dpr = dpr;\r
    this.ctx.setTransform(dpr,0,0,dpr,0,0);\r
    return true;\r
  };\r
  /* panels are no longer square, so scale off the short side and centre on the box */\r
  Object.defineProperty(Surface.prototype, 'u', {\r
    get: function(){ return this.w < this.h ? this.w : this.h; }\r
  });\r
  Surface.prototype.base = function(){\r
    this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);\r
  };\r
\r
  /* Chrome rasterises and caches a glyph per (font, transform). A thousand distinct\r
     rotations a frame is a thousand cache misses — 24ms. Snapping every angle to one of\r
     64 steps makes them all hits and costs 8ms. The 5.6-degree error is invisible. */\r
  var QA = Math.PI*2/64;\r
  function qang(a){ return Math.round(a/QA)*QA; }\r
\r
  function local(canvas, e){\r
    var r = canvas.getBoundingClientRect();\r
    return { x: e.clientX - r.left, y: e.clientY - r.top };\r
  }\r
\r
  /* ---------- svg path helpers ---------- */\r
  var scratch = document.createElementNS(SVGNS, 'svg');\r
  scratch.setAttribute('viewBox','0 0 24 24');\r
  scratch.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';\r
  document.body.appendChild(scratch);\r
\r
  /* dense samples of a path, split wherever the pen jumps between subpaths */\r
  function polylines(d, step){\r
    var el = document.createElementNS(SVGNS,'path');\r
    el.setAttribute('d', d);\r
    scratch.appendChild(el);\r
    var L = el.getTotalLength();\r
    var n = Math.max(64, Math.ceil(L/step));\r
    var lines = [], cur = [], prev = null;\r
    for (var i=0;i<=n;i++){\r
      var p = el.getPointAtLength(L*i/n);\r
      if (prev){\r
        var jump = Math.hypot(p.x-prev.x, p.y-prev.y);\r
        if (jump > step*6){ if (cur.length>3) lines.push(cur); cur = []; }\r
      }\r
      cur.push({x:p.x, y:p.y});\r
      prev = p;\r
    }\r
    if (cur.length>3) lines.push(cur);\r
    scratch.removeChild(el);\r
\r
    /* arc-length parameterise each run */\r
    return lines.map(function(pts){\r
      var acc = [0];\r
      for (var i=1;i<pts.length;i++)\r
        acc.push(acc[i-1] + Math.hypot(pts[i].x-pts[i-1].x, pts[i].y-pts[i-1].y));\r
      return { pts:pts, acc:acc, len:acc[acc.length-1] };\r
    }).filter(function(l){ return l.len > step*8; });\r
  }\r
\r
  var _pt = {x:0, y:0, a:0};\r
  function atLength(line, t){\r
    var len = line.len;\r
    t = t - Math.floor(t/len)*len;                 // wrap\r
    var a = line.acc, lo = 0, hi = a.length-1;\r
    while (lo < hi-1){ var m = (lo+hi)>>1; if (a[m] <= t) lo = m; else hi = m; }\r
    var seg = a[hi]-a[lo] || 1, f = (t-a[lo])/seg;\r
    var p0 = line.pts[lo], p1 = line.pts[hi];\r
    _pt.x = p0.x + (p1.x-p0.x)*f;\r
    _pt.y = p0.y + (p1.y-p0.y)*f;\r
    _pt.a = Math.atan2(p1.y-p0.y, p1.x-p0.x);\r
    return _pt;\r
  }\r
\r
  /* points scattered evenly inside a filled path, centred and normalised to its own\r
     bounding box so a short wide mark and a tall one both fill the same frame */\r
  function fitPoints(d, spacing, rand, rule){\r
    var S = 320;\r
    var c = document.createElement('canvas'); c.width = c.height = S;\r
    var x = c.getContext('2d');\r
    x.setTransform(S/24,0,0,S/24,0,0);\r
    x.fillStyle = '#000';\r
    x.fill(new Path2D(d), rule || 'evenodd');\r
    var data = x.getImageData(0,0,S,S).data;\r
    var inside = [];\r
    for (var i=0;i<S*S;i++) if (data[i*4+3] > 128) inside.push(i);\r
    var out = [];\r
    if (!inside.length) return out;\r
    var hit = new Uint8Array(S*S);\r
    var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;\r
    for (var m=0;m<inside.length;m++){\r
      var gx = inside[m] % S, gy = (inside[m] / S)|0;\r
      hit[inside[m]] = 1;\r
      if (gx<x0)x0=gx; if (gx>x1)x1=gx; if (gy<y0)y0=gy; if (gy>y1)y1=gy;\r
    }\r
    var span = Math.max(x1-x0, y1-y0) || 1;\r
    var mx = (x0+x1)/2, my = (y0+y1)/2;\r
\r
    /* jittered grid at the glyph's own advance, so letters sit shoulder to shoulder\r
       without stacking into an unreadable smear */\r
    var cell = Math.max(1.6, spacing*span);\r
    for (var gy2 = y0; gy2 < y1; gy2 += cell){\r
      for (var gx2 = x0; gx2 < x1; gx2 += cell){\r
        var jx = gx2 + rand()*cell, jy = gy2 + rand()*cell;\r
        var ix = jx|0, iy = jy|0;\r
        if (ix<0||ix>=S||iy<0||iy>=S || !hit[iy*S+ix]) continue;\r
        out.push({ x: (jx - mx)/span, y: (jy - my)/span });\r
      }\r
    }\r
    return out;\r
  }\r
\r
  /* a pool of light that re-adds a bitmap's own luminance through a soft mask, so\r
     type under the cursor thickens instead of the paper just going grey */\r
  var glowC = null, glowX = null;\r
  function readLight(ctx, u, look, paint){\r
    if (!look) return;\r
    var R = u*0.22, d = 2;\r
    var w = Math.ceil(R*2*d);\r
    if (!glowC){ glowC = document.createElement('canvas'); glowX = glowC.getContext('2d'); }\r
    if (glowC.width !== w){ glowC.width = glowC.height = w; }\r
    glowX.setTransform(d,0,0,d,0,0);\r
    glowX.globalCompositeOperation = 'source-over';\r
    glowX.clearRect(0,0,R*2,R*2);\r
    glowX.save();\r
    glowX.translate(-(look.x-R), -(look.y-R));\r
    paint(glowX);\r
    glowX.restore();\r
    var g = glowX.createRadialGradient(R,R,0,R,R,R);\r
    g.addColorStop(0,   'rgba(0,0,0,1)');\r
    g.addColorStop(0.55,'rgba(0,0,0,.62)');\r
    g.addColorStop(1,   'rgba(0,0,0,0)');\r
    glowX.globalCompositeOperation = 'destination-in';\r
    glowX.fillStyle = g;\r
    glowX.fillRect(0,0,R*2,R*2);\r
    ctx.save();\r
    ctx.globalCompositeOperation = 'lighter';\r
    ctx.globalAlpha = 0.85;\r
    ctx.drawImage(glowC, look.x-R, look.y-R, R*2, R*2);\r
    ctx.restore();\r
  }\r
\r
  /* ---------- 06 / GLOBE ---------- */\r
  var Globe = (function(){\r
    var cv = document.getElementById('globe');\r
    var s  = new Surface(cv);\r
    var MW = 288, MH = 144, land;\r
    (function(){\r
      var bin = atob(LAND_B64);\r
      land = new Uint8Array(bin.length);\r
      for (var i=0;i<bin.length;i++) land[i] = bin.charCodeAt(i);\r
    })();\r
    function isLand(lon, lat){\r
      var gx = Math.floor((lon+180)/360*MW), gy = Math.floor((90-lat)/180*MH);\r
      if (gx<0||gx>=MW||gy<0||gy>=MH) return false;\r
      var b = gy*MW+gx;\r
      return (land[b>>3] >> (b&7)) & 1;\r
    }\r
\r
    var PHRASE = "everypointonthisballisapathbacktoanotherone";\r
    var nodes = [];\r
    (function(){\r
      /* the halftone grid is fine enough to draw a coastline; every third land cell\r
         also carries a letter, which is as dense as type can get and stay readable */\r
      var LAT_STEP = 3.05, k = 0, run = 0, sea3 = 0;\r
      for (var lat = -86; lat <= 86; lat += LAT_STEP){\r
        var rl = Math.cos(lat*Math.PI/180);\r
        var n  = Math.max(1, Math.round(98*rl));\r
        for (var i=0;i<n;i++){\r
          var lon = -180 + 360*i/n;\r
          var l = isLand(lon, lat);\r
          if (!l && (sea3++ % 2)) continue;          // half the ocean carries the whole sphere\r
          var letter = 0;\r
          if (l && (run++ % 2 === 0)) letter = PHRASE.charAt(k++ % PHRASE.length);\r
          nodes.push({\r
            lat: lat*Math.PI/180, lon: lon*Math.PI/180,\r
            land: l, c: letter\r
          });\r
        }\r
      }\r
    })();\r
\r
    var spin = 2.1, vel = 0.16, hover = false, drag = null, tilt = -0.36, vtilt = 0;\r
    var land8 = [];\r
    var zoom = 1, zoomT = 1, pins = [], look = null;\r
    var sea = [], soil = [];\r
\r
    cv.addEventListener('pointerenter', function(){ hover = true; });\r
    cv.addEventListener('pointerleave', function(){ hover = false; });\r
    cv.addEventListener('pointerdown', function(e){\r
      drag = local(cv, e); drag.moved = false; \r
      cv.setPointerCapture(e.pointerId);\r
    });\r
    cv.addEventListener('pointermove', function(e){\r
      var p = local(cv, e);\r
      look = p;\r
      if (!drag) return;\r
      vel  = (p.x - drag.x) / s.u * 9;\r
      vtilt = -(p.y - drag.y) / s.u * 6;\r
      tilt  = Math.max(-1.15, Math.min(1.15, tilt + vtilt*0.016));\r
      drag = p; drag.moved = true;\r
    });\r
    function release(e){\r
      if (drag && !drag.moved){                    // a click that never became a drag drops a pin\r
        var g = unproject(drag.x, drag.y);\r
        if (g){ pins.push({lat:g.lat, lon:g.lon, t:performance.now()}); if (pins.length>7) pins.shift(); }\r
      }\r
      drag = null;\r
    }\r
    cv.addEventListener('pointerup', release);\r
    cv.addEventListener('pointercancel', function(){ drag = null; });\r
    cv.addEventListener('wheel', function(e){\r
      e.preventDefault();\r
      zoomT = Math.max(0.85, Math.min(2.6, zoomT * Math.exp(-e.deltaY*0.0016)));\r
    }, {passive:false});\r
\r
    /* screen point -> the lat/lon it is sitting on, or null if it missed the globe */\r
    var view = {cx:0, cy:0, R:1, cs:1, sn:0, ct:1, st:0};\r
    function unproject(px, py){\r
      var x1 = (px - view.cx)/view.R, y2 = (view.cy - py)/view.R;\r
      var q = 1 - x1*x1 - y2*y2;\r
      if (q <= 0.002) return null;\r
      var z2 = Math.sqrt(q);\r
      var y0 =  y2*view.ct + z2*view.st;\r
      var z1 = -y2*view.st + z2*view.ct;\r
      var x0 =  x1*view.cs + z1*view.sn;\r
      var z0 = -x1*view.sn + z1*view.cs;\r
      return { lat: Math.asin(Math.max(-1, Math.min(1, y0))), lon: Math.atan2(z0, x0) };\r
    }\r
\r
    function draw(now, dt){\r
      var ctx = s.ctx;\r
      ctx.clearRect(0,0,s.w,s.h);\r
\r
      zoom += (zoomT - zoom) * Math.min(1, dt/180);\r
      if (!drag){\r
        var idle = hover ? 0.045 : 0.16;           // slow down under the hand so it can be aimed\r
        vel += (idle - vel) * Math.min(1, dt/900);       // coast back to the idle drift\r
        vtilt *= Math.pow(0.90, dt/16);\r
        tilt += vtilt*dt/1000;\r
        tilt += (-0.36 - tilt) * Math.min(1, dt/4000);\r
      }\r
      spin += vel * dt/1000;\r
\r
      var cx = s.w/2, cy = s.h/2 + s.u*0.035;\r
      var R  = s.u*0.318*zoom;\r
      var fs = s.u*0.0275*Math.pow(zoom, 0.72);\r
      var cs = Math.cos(spin), sn = Math.sin(spin);\r
      var ct = Math.cos(tilt), st = Math.sin(tilt);\r
      view.cx = cx; view.cy = cy; view.R = R; view.cs = cs; view.sn = sn; view.ct = ct; view.st = st;\r
\r
      /* a soft pool of light under the cursor, so the type near it reads */\r
      var lx = -1e9, ly = -1e9, lr = s.u*0.20, lr2 = lr*lr;\r
      if (look && !drag){ lx = look.x; ly = look.y; }\r
\r
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';\r
\r
      /* dots first, in depth passes — setting ctx.font per glyph is what kills the frame */\r
      sea.length = 0; soil.length = 0;\r
      for (var i=0;i<nodes.length;i++){\r
        var nd = nodes[i];\r
        var cl = Math.cos(nd.lat);\r
        var x0 = cl*Math.cos(nd.lon), y0 = Math.sin(nd.lat), z0 = cl*Math.sin(nd.lon);\r
        var x1 =  x0*cs - z0*sn,  z1 = x0*sn + z0*cs;\r
        var y2 =  y0*ct - z1*st,  z2 = y0*st + z1*ct;\r
        if (z2 <= 0.02) continue;                        // solid earth: far side is hidden\r
\r
        var px = cx + x1*R, py = cy - y2*R;      // canvas y grows downward\r
        var dx = px-lx, dy = py-ly;\r
        var glow = (dx*dx + dy*dy < lr2) ? (1 - Math.sqrt(dx*dx+dy*dy)/lr) : 0;\r
        if (!nd.land){ sea.push(px, py, Math.min(0.999, z2 + glow*0.55)); continue; }\r
        if (!nd.c){ soil.push(px, py, Math.min(0.999, z2 + glow*0.55)); continue; }\r
\r
        /* tangent to this parallel, so the type runs east */\r
        var tx0 = -Math.sin(nd.lon), tz0 = Math.cos(nd.lon);\r
        var tx1 = tx0*cs - tz0*sn, tz1 = tx0*sn + tz0*cs;\r
        var ang = qang(Math.atan2(tz1*st, tx1));\r
        var b = Math.min(7, Math.max(0, ((Math.min(0.999, z2 + glow*0.6))*7.99)|0));\r
        (land8[b] || (land8[b] = [])).push(px, py, ang, nd.c, 0);\r
      }\r
\r
      /* sea and land as a halftone, six depth passes each, batched into one path per pass */\r
      var dmin = Math.max(0.7, s.u*0.0029);\r
      function dots(list, base, gain, grow){\r
        for (var lvl=0; lvl<6; lvl++){\r
          var z = (lvl+0.5)/6, dsz = dmin*grow*(0.55 + 0.75*z);\r
          ctx.fillStyle = ink(base + gain*z);\r
          ctx.beginPath();\r
          for (var q=0;q<list.length;q+=3){\r
            var lv = list[q+2] >= 1 ? 5 : (list[q+2]*6)|0;\r
            if (lv !== lvl) continue;\r
            ctx.rect(list[q]-dsz/2, list[q+1]-dsz/2, dsz, dsz);\r
          }\r
          ctx.fill();\r
        }\r
      }\r
      dots(sea,  0.10, 0.22, 1.0);\r
      dots(soil, 0.34, 0.46, 1.7);\r
\r
      /* land: eight size buckets, so ctx.font is touched eight times instead of a thousand */\r
      for (var bi=0; bi<8; bi++){\r
        var arr = land8[bi];\r
        if (!arr || !arr.length) continue;\r
        var zb = (bi+0.5)/8;\r
        ctx.font = 'bold ' + (fs*(0.42 + 0.58*zb)).toFixed(2) + 'px ' + FACE;\r
        ctx.fillStyle = ink(0.28 + 0.72*Math.pow(zb, 0.6));\r
        for (var t=0;t<arr.length;t+=5){\r
          ctx.save();\r
          ctx.translate(arr[t], arr[t+1]);\r
          ctx.rotate(arr[t+2]);\r
          ctx.fillText(arr[t+3], 0, 0);\r
          ctx.restore();\r
        }\r
        arr.length = 0;\r
      }\r
\r
      /* pins ride the surface they were dropped on */\r
      for (var pi=0; pi<pins.length; pi++){\r
        var pn = pins[pi];\r
        var pcl = Math.cos(pn.lat);\r
        var ax = pcl*Math.cos(pn.lon), ay = Math.sin(pn.lat), az = pcl*Math.sin(pn.lon);\r
        var bx1 = ax*cs - az*sn, bz1 = ax*sn + az*cs;\r
        var by2 = ay*ct - bz1*st, bz2 = ay*st + bz1*ct;\r
        if (bz2 <= 0.02) continue;\r
        var ppx = cx + bx1*R, ppy = cy - by2*R;\r
        var age = (now - pn.t)/1000;\r
        var pop = Math.min(1, age/0.22);\r
        var rr2 = s.u*0.016*(0.4 + 0.6*pop)*(0.55 + 0.45*bz2);\r
        ctx.beginPath();\r
        ctx.arc(ppx, ppy, rr2, 0, Math.PI*2);\r
        ctx.strokeStyle = ink(0.30 + 0.55*bz2);\r
        ctx.lineWidth = Math.max(0.7, s.u*0.0022);\r
        ctx.stroke();\r
        ctx.beginPath();\r
        ctx.arc(ppx, ppy, Math.max(0.7, rr2*0.22), 0, Math.PI*2);\r
        ctx.fillStyle = ink(0.45 + 0.55*bz2);\r
        ctx.fill();\r
        if (age < 0.9){                                   // a ring that opens once, on landing\r
          var w2 = 1 - age/0.9;\r
          ctx.beginPath();\r
          ctx.arc(ppx, ppy, rr2 + (1-w2)*s.u*0.05, 0, Math.PI*2);\r
          ctx.strokeStyle = ink(0.55*w2*w2);\r
          ctx.lineWidth = Math.max(0.6, s.u*0.0016);\r
          ctx.stroke();\r
        }\r
      }\r
    }\r
    return { s:s, draw:draw };\r
  })();\r
\r
  /* ---------- 07 / CODEX — type running the mark's outline ---------- */\r
  var Codex = (function(){\r
    var cv = document.getElementById('codex');\r
    var s  = new Surface(cv);\r
    var lines = polylines(D_OPENAI, 0.05);\r
    var PHRASE = "codexreadsthepathandwritesitbackagain";\r
    var flow = 0, speed = 1, hover = false, look = null;\r
    var burst = [];                                   // letters kicked loose by a click\r
\r
    cv.addEventListener('pointerenter', function(){ hover = true; });\r
    cv.addEventListener('pointerleave', function(){ hover = false; look = null; });\r
    cv.addEventListener('pointermove', function(e){ look = local(cv, e); });\r
    cv.addEventListener('pointerdown', function(){\r
      \r
      burst.push({ t:performance.now() });\r
      if (burst.length > 3) burst.shift();\r
    });\r
\r
    function draw(now, dt){\r
      var ctx = s.ctx;\r
      ctx.clearRect(0,0,s.w,s.h);\r
\r
      speed += ((hover ? 3.1 : 1) - speed) * Math.min(1, dt/280);\r
      flow  += speed * dt/1000 * 1.9;\r
\r
      var span = s.u*0.62;                            // the 24-unit mark, in card px\r
      var k = span/24;\r
      var cx = s.w/2 - 12*k, cy = s.h/2 + s.u*0.02 - 12*k;\r
      var fs = s.u*0.0250, step = fs*0.76/k;          // spacing measured in path units\r
\r
      /* the most recent click sends a shove outward that settles back */\r
      var kick = 0, kickAge = 0;\r
      if (burst.length){\r
        kickAge = (now - burst[burst.length-1].t)/1000;\r
        kick = Math.max(0, 1 - kickAge/1.1);\r
        kick = kick*kick;\r
      }\r
\r
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';\r
      ctx.font = 'bold ' + fs.toFixed(2) + 'px ' + FACE;\r
      var base = 0.92 - kick*0.35;\r
      ctx.fillStyle = ink(base);\r
      var lit = -1;                                  /* quantised, so fillStyle is touched rarely */\r
      var lx = look ? look.x : -1e9, ly = look ? look.y : -1e9;\r
      var LR = s.u*0.22, LR2 = LR*LR;\r
\r
      var idx = 0;\r
      for (var li=0; li<lines.length; li++){\r
        var line = lines[li];\r
        var n = Math.max(3, Math.round(line.len/step));\r
        var sp = line.len/n;\r
        for (var i=0;i<n;i++){\r
          var q = atLength(line, i*sp + flow);\r
          var px = cx + q.x*k, py = cy + q.y*k;\r
\r
          if (kick > 0){\r
            var dx = px - (cx+12*k), dy = py - (cy+12*k);\r
            var d = Math.hypot(dx,dy) || 1;\r
            var wob = Math.sin(i*1.7 + li*2.3);\r
            px += dx/d * kick * s.u*0.11 * (0.6+0.5*wob);\r
            py += dy/d * kick * s.u*0.11 * (0.6+0.5*wob);\r
          }\r
\r
          var gd = 0;\r
          if (look){\r
            var ddx = px-lx, ddy = py-ly, dd = ddx*ddx + ddy*ddy;\r
            if (dd < LR2) gd = 1 - Math.sqrt(dd)/LR;\r
          }\r
          var lv = (gd*5)|0;\r
          if (lv !== lit){ lit = lv; ctx.fillStyle = ink(base + (1-base)*((lv+ (lv?0.5:0))/5)); }\r
          ctx.save();\r
          ctx.translate(px, py);\r
          ctx.rotate(qang(q.a));\r
          ctx.fillText(PHRASE.charAt(idx++ % PHRASE.length), 0, 0);\r
          ctx.restore();\r
        }\r
      }\r
    }\r
    return { s:s, draw:draw };\r
  })();\r
\r
  /* ---------- 08 / CLAUDE CODE — a glyph cloud that morphs between marks ---------- */\r
  var Mark = (function(){\r
    var cv = document.getElementById('mark');\r
    var s  = new Surface(cv);\r
    var SPAN = 0.60, FS = 0.0180;                 // fractions of the card\r
    var GAP  = (FS*0.60*1.06)/SPAN;               // one glyph advance, in shape units\r
    var rand = rng(9152026);\r
    var A = fitPoints(D_CLAUDE, GAP, rand, 'evenodd');   // claude burst — the resting mark\r
    var B = fitPoints(D_CCODE,  GAP, rand, 'evenodd');   // claude code\r
    var CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/\\\\{}[]()=+-*#$%&@?!";\r
    var glyphs = [];\r
    for (var i=0;i<Math.max(A.length,B.length);i++){\r
      glyphs.push({\r
        c: CHARS.charAt((rand()*CHARS.length)|0),\r
        ph: rand()*Math.PI*2,\r
        sp: 0.55 + rand()*0.9,\r
        wob: 0.4 + rand()*0.8\r
      });\r
    }\r
    /* keep the two clouds paired by angle so the morph reads as a rotation, not a shuffle */\r
    function order(set){\r
      return set.map(function(p,i){ return {i:i, a:Math.atan2(p.y, p.x), r:Math.hypot(p.x,p.y)}; })\r
                .sort(function(u,v){ return u.a - v.a || u.r - v.r; })\r
                .map(function(o){ return o.i; });\r
    }\r
    var oa = order(A), ob = order(B);\r
    var M = Math.min(A.length, B.length);\r
    var pair = [];\r
    for (var j=0;j<M;j++)\r
      pair.push([ A[oa[(j*A.length/M)|0]], B[ob[(j*B.length/M)|0]] ]);\r
\r
    var m = 0, target = 0, hover = null, live = true;\r
\r
    cv.addEventListener('pointerdown', function(){ target = 1 - target;  live = true; });\r
    cv.addEventListener('pointermove', function(e){ hover = local(cv, e); live = true; });\r
    cv.addEventListener('pointerleave', function(){ hover = null; live = true; });\r
\r
    function draw(now, dt){\r
      var ctx = s.ctx;\r
      var moving = hover || Math.abs(target-m) > 1e-4;\r
      if (!moving && !live) return;              // settled: the last frame stays on screen\r
      live = !!moving;\r
      ctx.clearRect(0,0,s.w,s.h);\r
\r
      m += (target - m) * Math.min(1, dt/460);\r
      var e = m<0.5 ? 4*m*m*m : 1 - Math.pow(-2*m+2,3)/2;   // easeInOutCubic\r
\r
      var span = s.u*SPAN;\r
      var cx = s.w/2, cy = s.h/2 + s.u*0.02;\r
      var fs = s.u*FS;\r
      var t  = now/1000;\r
      var travel = 4*e*(1-e);                                // biggest scatter mid-flight\r
\r
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';\r
      ctx.font = 'bold ' + fs.toFixed(2) + 'px ' + FACE;\r
      ctx.fillStyle = ink(0.88);\r
      var dirty = false;\r
\r
      for (var i=0;i<pair.length;i++){\r
        var g = glyphs[i], p = pair[i];\r
        var ux = p[0].x + (p[1].x - p[0].x)*e;\r
        var uy = p[0].y + (p[1].y - p[0].y)*e;\r
        var px = cx + ux*span, py = cy + uy*span;\r
\r
        /* a slow breath at rest, an arc while morphing */\r
        px += Math.sin(t*g.sp + g.ph) * s.u*0.0035 * g.wob;\r
        py += Math.cos(t*g.sp*0.9 + g.ph) * s.u*0.0035 * g.wob;\r
        py -= travel * Math.sin(g.ph) * s.u*0.05;\r
\r
        var a = 0.88;\r
        if (hover){\r
          var dx = px-hover.x, dy = py-hover.y, d2 = dx*dx+dy*dy;\r
          var rr = s.u*0.10;\r
          if (d2 < rr*rr){\r
            var d = Math.sqrt(d2) || 1, push = (1 - d/rr);\r
            px += dx/d * push*push * s.u*0.055;\r
            py += dy/d * push*push * s.u*0.055;\r
            a = 0.88 - 0.35*push;\r
          }\r
        }\r
        if (a !== 0.88){ ctx.fillStyle = ink(a); dirty = true; }\r
        else if (dirty){ ctx.fillStyle = ink(0.88); dirty = false; }\r
        ctx.fillText(g.c, px, py);\r
      }\r
    }\r
    return { s:s, draw:draw, reset:function(){ live = true; } };\r
  })();\r
\r
  /* ---------- 09 / BOOK ----------\r
     The leaf that turns is a curved surface, not a door: a chain of strips whose\r
     tangent sweeps through an arc, so the paper bends the way paper bends. Lifted\r
     from the approach in github.com/MengTo/sketchbook. */\r
  var Book = (function(){\r
    var cv = document.getElementById('book');\r
    var s  = new Surface(cv);\r
    /* ten pages, five spreads — a real end in both directions */\r
    var PAGES = [\r
      "A line is the shortest promise between two points. A letter set on it agrees to keep going. " +\r
      "Set enough of them down and the promise becomes a sentence, which is only a line that learned " +\r
      "to mean something on the way.",\r
\r
      "Curve the line and the letters do not complain. Each one turns a little further than the last, " +\r
      "and the eye, which was following the shape anyway, reads the turning as intent. A spiral says " +\r
      "patience. A straight rule says hurry.",\r
\r
      "Type bends but it does not break. A letter rotated past ninety degrees is still a letter; it " +\r
      "has simply become a direction as well. Past a hundred and eighty it is upside down, which is " +\r
      "not an error but a return trip.",\r
\r
      "Give a page enough letters and it stops being a surface. It becomes a route, and the margin " +\r
      "becomes the place where the route pauses for breath. The gutter is the fold in the middle of " +\r
      "the thought.",\r
\r
      "A book is a path folded so that it fits in the hand. Every fold is a promise that the line " +\r
      "resumes on the other side, and it always does, in the same voice, one leaf later.",\r
\r
      "Turning a page is not a cut. It is a hinge. The paper lifts, curves through an arc it has to " +\r
      "invent on the spot, and lands with the sentence still running underneath it.",\r
\r
      "What bends is never the letter itself but the surface it rides. Hold the sheet still and the " +\r
      "type is rigid. Move the sheet and every glyph inherits the movement without being asked.",\r
\r
      "The eye reads the path before it reads the word. That is why a ring of type feels like an " +\r
      "announcement and a column feels like an argument, before a single letter has been identified.",\r
\r
      "Set a sentence on a sphere and it becomes a latitude. Set it on cloth and it becomes weather. " +\r
      "The words do not change; the ground underneath them does, and that turns out to be enough.",\r
\r
      "Every letter is a small machine for holding a shape still. Arrange them along something that " +\r
      "moves and you have built the only machine that reads back: a line that knows where it is going."\r
    ];\r
    var LAST = (PAGES.length/2 | 0) - 1;          /* highest spread index */\r
\r
    var ROWS = 15, N = 13, BETA = 0.62;\r
    var spread = 0, t = 0, dir = 1, drag = null, spring = null;\r
    var idle = 0, touched = false, autoDir = 1, look = null;\r
\r
    /* each half-page is rendered once into its own bitmap and reused every frame */\r
    var tex = {}, texKey = '';\r
    function pageTex(page, w, h){\r
      var k = page + '@' + (w|0) + 'x' + (h|0);\r
      if (tex[k]) return tex[k];\r
      var c = document.createElement('canvas');\r
      var d = Math.min(2, window.devicePixelRatio || 1);\r
      c.width = Math.max(1, Math.round(w*d)); c.height = Math.max(1, Math.round(h*d));\r
      var x = c.getContext('2d');\r
      x.setTransform(d,0,0,d,0,0);\r
      /* paper has to be opaque or the leaf lets the page beneath read through it */\r
      x.fillStyle = GROUND; x.fillRect(0,0,w,h);\r
      x.fillStyle = 'rgba(255,255,255,.028)'; x.fillRect(0,0,w,h);\r
      var pad = w*0.11, iw = w - pad*2;\r
      var fs = iw*0.062, lh = (h - pad*1.6)/(ROWS+0.6);\r
      x.font = fs.toFixed(2) + 'px ' + FACE;\r
      x.textBaseline = 'middle'; x.textAlign = 'left';\r
      x.fillStyle = ink(0.80);\r
      var words = (PAGES[page] || '').split(' ');\r
      var i = 0, r = 0, line;\r
      while (i < words.length && r < ROWS){\r
        line = '';\r
        while (i < words.length){\r
          var nx = line ? line + ' ' + words[i] : words[i];\r
          if (line && x.measureText(nx).width > iw) break;\r
          line = nx; i++;\r
        }\r
        x.fillText(line, pad, pad*0.9 + lh*(r+0.5));\r
        r++;\r
      }\r
      x.font = (fs*0.9).toFixed(2) + 'px ' + FACE;\r
      x.textAlign = 'center';\r
      x.fillStyle = ink(0.42);\r
      x.fillText(String(page+1), w/2, h - pad*0.42);\r
      tex[k] = c;\r
      return c;\r
    }\r
\r
    function canTurn(d){ return spread + d >= 0 && spread + d <= LAST; }\r
    function begin(d){\r
      if (spring || drag) return false;\r
      if (!canTurn(d)) return false;\r
      dir = d; t = 0;\r
      return true;\r
    }\r
    cv.addEventListener('pointerdown', function(e){\r
      var p = local(cv, e);\r
      touched = true;\r
      if (begin(p.x > s.w/2 ? 1 : -1)){\r
        drag = { x:p.x, w:s.w };\r
        cv.setPointerCapture(e.pointerId);\r
      }\r
    });\r
    cv.addEventListener('pointermove', function(e){\r
      var p = local(cv, e);\r
      look = p;\r
      if (!drag) return;\r
      var span = s.u*0.42;\r
      var d = dir > 0 ? (drag.x - p.x) : (p.x - drag.x);\r
      t = Math.max(0, Math.min(1, d/span));\r
    });\r
    cv.addEventListener('pointerleave', function(){ look = null; });\r
    function letGo(){\r
      if (!drag) return;\r
      drag = null;\r
      spring = { to: t > 0.42 ? 1 : 0 };\r
    }\r
    cv.addEventListener('pointerup', letGo);\r
    cv.addEventListener('pointercancel', letGo);\r
\r
    var settled = false;\r
    function draw(now, dt){\r
      var ctx = s.ctx;\r
\r
      if (!drag){\r
        if (spring){\r
          t += (spring.to - t) * Math.min(1, dt/150);\r
          if (Math.abs(spring.to - t) < 0.004){\r
            t = spring.to;\r
            if (t === 1) spread = Math.max(0, spread + dir);\r
            t = 0; spring = null; settled = false;\r
          }\r
        } else if (!touched){\r
          idle += dt;                                  /* leafs back and forth until you take over */\r
          if (idle > 3800){\r
            idle = 0;\r
            if (!canTurn(autoDir)) autoDir = -autoDir;\r
            if (begin(autoDir)) spring = { to: 1 };\r
          }\r
        }\r
      }\r
      var moving = drag || spring || t > 0 || look;\r
      if (settled && !moving) return;\r
      settled = !moving;\r
\r
      ctx.clearRect(0,0,s.w,s.h);\r
\r
      var BW = s.u*0.86, BH = s.u*0.60;\r
      var bx = (s.w-BW)/2, by = s.h/2 - BH/2 + s.u*0.02;\r
      var HW = BW/2, spineX = bx + HW, cyB = by + BH/2;\r
      var F = BW*1.9;\r
\r
      var L = spread*2, R = spread*2 + 1;\r
      var from = dir > 0 ? R : L, to = dir > 0 ? R + 1 : L - 1;\r
      var turning = t > 0.0005;\r
      var stayL = turning && dir < 0 ? to : L;      /* at rest the spread is just L | R */\r
      var stayR = turning && dir > 0 ? to : R;\r
\r
      /* the block */\r
      ctx.beginPath();\r
      if (ctx.roundRect) ctx.roundRect(bx, by, BW, BH, s.u*0.006); else ctx.rect(bx,by,BW,BH);\r
      ctx.fillStyle = 'rgba(255,255,255,.022)';\r
      ctx.fill();\r
      ctx.strokeStyle = ink(0.18);\r
      ctx.lineWidth = Math.max(0.6, s.u*0.0016);\r
      ctx.stroke();\r
\r
      /* the two pages that stay put */\r
      ctx.drawImage(pageTex(stayL, HW, BH), bx, by, HW, BH);\r
      ctx.drawImage(pageTex(stayR, HW, BH), spineX, by, HW, BH);\r
\r
      if (turning){\r
        var th = Math.PI*t, beta = BETA*Math.sin(Math.PI*t);\r
        var tt = th + beta, td = 2*beta/N;\r
        var seg = HW/N, side = dir > 0 ? 1 : -1;\r
        var px = 0, pz = 0;\r
\r
        var frontTex = pageTex(from, HW, BH);\r
        var backTex  = pageTex(to,   HW, BH);\r
\r
        for (var i=0;i<N;i++){\r
          var a  = tt - (i+0.5)*td;\r
          var u0 = i*seg, u1 = (i+1)*seg;\r
          var nx = px + seg*Math.cos(a), nz = pz + seg*Math.sin(a);\r
\r
          var d0 = F/(F - pz*0.55), d1 = F/(F - nz*0.55);\r
          var x0 = spineX + side*px*d0, x1 = spineX + side*nx*d1;\r
          var vs = (d0 + d1)/2;\r
          var dw = Math.abs(x1 - x0);\r
          if (dw < 0.05){ px = nx; pz = nz; continue; }\r
\r
          /* the sheet's normal points at the eye while cos(a) is positive */\r
          var front = Math.cos(a) > 0;\r
          var img = front ? frontTex : backTex;\r
          /* a right-hand leaf carries its spine at image-x 0 on the front and at\r
             image-x HW on the back; a left-hand leaf is the other way round */\r
          var sameDir = (side > 0) === front;\r
          var sx = sameDir ? u0 : (HW - u1);\r
          var mirror = sameDir ? (x1 < x0) : (x1 > x0);\r
          var dxL = x0 < x1 ? x0 : x1;\r
\r
          ctx.save();\r
          ctx.translate(mirror ? dxL + dw : dxL, cyB);\r
          ctx.scale(mirror ? -1 : 1, vs);\r
          ctx.drawImage(img,\r
            sx*(img.width/HW), 0, seg*(img.width/HW), img.height,\r
            0, -BH/2, dw, BH);\r
          /* paper is matte: shade by how far this strip has turned away */\r
          var lit = Math.abs(Math.cos(a));\r
          ctx.fillStyle = 'rgba(0,0,0,' + ((1-lit)*0.58).toFixed(3) + ')';\r
          ctx.fillRect(0, -BH/2, dw, BH);\r
          if (lit > 0.74){\r
            ctx.fillStyle = 'rgba(255,255,255,' + ((lit-0.74)*0.12).toFixed(3) + ')';\r
            ctx.fillRect(0, -BH/2, dw, BH);\r
          }\r
          ctx.restore();\r
\r
          px = nx; pz = nz;\r
        }\r
\r
        /* the shadow the lifted leaf throws back onto the spread */\r
        var sh = ctx.createLinearGradient(spineX, 0, spineX + side*HW*0.55, 0);\r
        sh.addColorStop(0, 'rgba(0,0,0,' + (0.42*Math.sin(Math.PI*t)).toFixed(3) + ')');\r
        sh.addColorStop(1, 'rgba(0,0,0,0)');\r
        ctx.fillStyle = sh;\r
        ctx.fillRect(Math.min(spineX, spineX + side*HW*0.55), by, HW*0.55, BH);\r
      }\r
\r
      /* the reading light */\r
      readLight(ctx, s.u, look, function(gx){\r
        gx.drawImage(pageTex(stayL, HW, BH), bx, by, HW, BH);\r
        gx.drawImage(pageTex(stayR, HW, BH), spineX, by, HW, BH);\r
      });\r
\r
      /* the gutter */\r
      var g = ctx.createLinearGradient(spineX - BW*0.05, 0, spineX + BW*0.05, 0);\r
      g.addColorStop(0,   'rgba(0,0,0,0)');\r
      g.addColorStop(0.5, 'rgba(0,0,0,0.62)');\r
      g.addColorStop(1,   'rgba(0,0,0,0)');\r
      ctx.fillStyle = g;\r
      ctx.fillRect(spineX - BW*0.05, by, BW*0.10, BH);\r
    }\r
    return { s:s, draw:draw, reset:function(){ tex = {}; settled = false; } };\r
  })();\r
\r
  /* ---------- 10 / CARD — a plane of type under real perspective ---------- */\r
  var Tilt = (function(){\r
    var cv = document.getElementById('tilt');\r
    var s  = new Surface(cv);\r
    var rx = 0, ry = 0, tx = 0, ty = 0, flip = 0, flipTarget = 0;\r
\r
    var live = true, over = false, edge = 0, look = null;\r
    cv.addEventListener('pointermove', function(e){\r
      var p = local(cv, e);\r
      look = p;\r
      ty =  (p.x/s.w - 0.5) * 1.05;\r
      tx = -(p.y/s.h - 0.5) * 0.75;\r
      over = true; live = true;\r
    });\r
    cv.addEventListener('pointerenter', function(){ over = true; live = true; });\r
    cv.addEventListener('pointerleave', function(){ tx = ty = 0; over = false; live = true; look = null; });\r
    cv.addEventListener('pointerdown', function(){ flipTarget = 1 - flipTarget;  live = true; });\r
\r
    var FRONT = {\r
      kicker:'TEXT ON A PATH',\r
      title:'STUDY 10',\r
      body:['a plane of type carried','through a perspective','divide, one glyph at a','time — the letters keep','the surface, not the','other way round'],\r
      foot:'TILT / FLIP'\r
    };\r
    var BACK = {\r
      kicker:'REVERSE',\r
      title:'STUDY 10',\r
      body:['every character is placed','in card space and pushed','through the same matrix,','so the type shears with','the plane instead of','being pasted on it'],\r
      foot:'CARD SPACE'\r
    };\r
    var EDGE = "textonapath ";\r
\r
    function draw(now, dt){\r
      var ctx = s.ctx;\r
      var moving = over || Math.abs(tx-rx) > 1e-4 || Math.abs(ty-ry) > 1e-4 ||\r
                   Math.abs(flipTarget-flip) > 1e-4 || false;\r
      if (!moving && !live) return;                       // parked: leave the last frame on screen\r
      live = moving;\r
      ctx.clearRect(0,0,s.w,s.h);\r
\r
      if (over || Math.abs(flipTarget-flip) > 1e-4) edge += dt/1000*8;   // border type only runs live\r
      rx += (tx - rx) * Math.min(1, dt/220);\r
      ry += (ty - ry) * Math.min(1, dt/220);\r
      flip += (flipTarget - flip) * Math.min(1, dt/420);\r
      var fe = flip<0.5 ? 4*flip*flip*flip : 1 - Math.pow(-2*flip+2,3)/2;\r
      var spin = fe*Math.PI;\r
\r
      var CW = s.u*0.50, CH = s.u*0.70;                  // card size in card-space px\r
      var F = s.w*1.9;                                   // focal length\r
      var cx = s.w/2, cy = s.h/2 + s.u*0.02;\r
\r
      var ca = Math.cos(ry + spin), sa = Math.sin(ry + spin);\r
      var cb = Math.cos(rx), sb = Math.sin(rx);\r
\r
      /* card basis vectors rotated into view space */\r
      function xform(u,v){\r
        var x = u, y = v, z = 0;\r
        var x1 =  x*ca + z*sa,  z1 = -x*sa + z*ca;       // yaw\r
        var y2 =  y*cb - z1*sb, z2 = y*sb + z1*cb;       // pitch\r
        var d = F/(F - z2);\r
        return { x: cx + x1*d, y: cy + y2*d, z: z2, d: d };\r
      }\r
      var facingBack = Math.cos(ry + spin) < 0;\r
      var face = facingBack ? BACK : FRONT;\r
\r
      /* card body */\r
      var c00 = xform(-CW/2,-CH/2), c10 = xform(CW/2,-CH/2),\r
          c11 = xform(CW/2, CH/2),  c01 = xform(-CW/2, CH/2);\r
      ctx.beginPath();\r
      ctx.moveTo(c00.x,c00.y); ctx.lineTo(c10.x,c10.y);\r
      ctx.lineTo(c11.x,c11.y); ctx.lineTo(c01.x,c01.y); ctx.closePath();\r
      ctx.fillStyle = 'rgba(255,255,255,' + (0.018 + 0.032*Math.abs(Math.sin(ry+spin))).toFixed(3) + ')';\r
      ctx.fill();\r
      ctx.strokeStyle = ink(0.34);\r
      ctx.lineWidth = Math.max(0.6, s.u*0.0022);\r
      ctx.stroke();\r
\r
      /* every glyph goes through the same transform, with its own local frame */\r
      var h = 0.6;\r
      var curA = 1, curLit = -1;\r
      var LR = s.u*0.15, LR2 = LR*LR;   // the card is small; keep the pool small too\r
      function glyph(ch, u, v, mirror){\r
        var p0 = xform(u,v);\r
        if (p0.z > F*0.92) return;\r
        var gd = 0;\r
        if (look){\r
          var ddx = p0.x-look.x, ddy = p0.y-look.y, dd = ddx*ddx + ddy*ddy;\r
          if (dd < LR2) gd = 1 - Math.sqrt(dd)/LR;\r
        }\r
        var lv = (gd*5)|0;\r
        if (lv !== curLit){ curLit = lv; ctx.fillStyle = ink(curA + (1-curA)*((lv + (lv?0.5:0))/5)); }\r
        var pu = xform(u+h, v), pv = xform(u, v+h);\r
        ctx.save();\r
        s.base();\r
        ctx.transform((pu.x-p0.x)/h, (pu.y-p0.y)/h, (pv.x-p0.x)/h, (pv.y-p0.y)/h, p0.x, p0.y);\r
        if (mirror) ctx.scale(-1, 1);\r
        ctx.fillText(ch, 0, 0);\r
        ctx.restore();\r
      }\r
      function line(str, u0, v, size, alpha, bold){\r
        var m = facingBack ? -1 : 1;\r
        ctx.font = (bold?'bold ':'') + size.toFixed(2) + 'px ' + FACE;\r
        curA = alpha; curLit = -1;\r
        ctx.fillStyle = ink(alpha);\r
        var pen = u0;\r
        for (var i=0;i<str.length;i++){\r
          var ch = str.charAt(i), aw = ctx.measureText(ch).width;\r
          glyph(ch, (pen + aw/2)*m, v, facingBack);      // placed on its own centre\r
          pen += aw;\r
        }\r
      }\r
\r
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';\r
      var pad = CW*0.11;\r
      var k1 = CW*0.052, k2 = CW*0.125, k3 = CW*0.055;\r
      line(face.kicker, -CW/2+pad, -CH/2+pad*1.0, k1, 0.55, true);\r
      line(face.title,  -CW/2+pad, -CH/2+pad*2.3, k2, 0.95, true);\r
      for (var i=0;i<face.body.length;i++)\r
        line(face.body[i], -CW/2+pad, -CH/2+pad*3.9 + i*k3*1.55, k3, 0.72, false);\r
      line(face.foot,   -CW/2+pad,  CH/2-pad*0.85, k1, 0.55, true);\r
\r
      /* type running the card's own border */\r
      var per = 2*(CW-pad*0.7) + 2*(CH-pad*0.7);\r
      var es = CW*0.040, estep = es*0.62, n = Math.floor(per/estep);\r
      var W2 = CW-pad*0.7, H2 = CH-pad*0.7;\r
      var off = edge % estep;\r
      ctx.font = es.toFixed(2) + 'px ' + FACE;\r
      curA = 0.42; curLit = -1;\r
      ctx.fillStyle = ink(0.42);\r
      for (var e2=0;e2<n;e2++){\r
        var t = (e2*estep + off) % per, u, v, rot;\r
        if (t < W2){ u = -W2/2 + t;  v = -H2/2; rot = 0; }\r
        else if (t < W2+H2){ u = W2/2; v = -H2/2 + (t-W2); rot = Math.PI/2; }\r
        else if (t < 2*W2+H2){ u = W2/2 - (t-W2-H2); v = H2/2; rot = Math.PI; }\r
        else { u = -W2/2; v = H2/2 - (t-2*W2-H2); rot = -Math.PI/2; }\r
        if (facingBack) u = -u;   // the 180-degree flip already mirrors the plane\r
        var p0 = xform(u,v);\r
        if (p0.z > F*0.92) continue;\r
        var egd = 0;\r
        if (look){\r
          var edx = p0.x-look.x, edy = p0.y-look.y, edd = edx*edx + edy*edy;\r
          if (edd < LR2) egd = 1 - Math.sqrt(edd)/LR;\r
        }\r
        var elv = (egd*5)|0;\r
        if (elv !== curLit){ curLit = elv; ctx.fillStyle = ink(0.42 + 0.58*((elv + (elv?0.5:0))/5)); }\r
        var pu = xform(u+h,v), pv = xform(u,v+h);\r
        var ax = (pu.x-p0.x)/h, ay = (pu.y-p0.y)/h;\r
        var bx = (pv.x-p0.x)/h, by = (pv.y-p0.y)/h;\r
        ctx.save(); s.base();\r
        ctx.transform(ax, ay, bx, by, p0.x, p0.y);\r
        if (facingBack) ctx.scale(-1, 1);\r
        ctx.rotate(rot);\r
        ctx.fillText(EDGE.charAt(e2 % EDGE.length), 0, 0);\r
        ctx.restore();\r
      }\r
\r
      s.base();\r
    }\r
    return { s:s, draw:draw, reset:function(){ live = true; } };\r
  })();\r
\r
  /* ---------- 11 / CLOTH ---------- */\r
  var Cloth = (function(){\r
    var cv = document.getElementById('cloth');\r
    var s  = new Surface(cv);\r
    var GX = 19, GY = 21;\r
    var PHRASE = "thefabricremembersthelineitwasgivenandkeepsonsayingitwhilethewindpullsatthecorners";\r
    var pts = [], rest = 0, built = 0;\r
    var pointer = null, wind = 0, held = null;\r
\r
    function build(){\r
      var w = s.w; if (!w) return;\r
      rest = s.u*0.58/(GX-1);\r
      var x0 = w/2 - rest*(GX-1)/2, y0 = s.h*0.185;\r
      pts = [];\r
      for (var j=0;j<GY;j++) for (var i=0;i<GX;i++){\r
        var x = x0 + i*rest, y = y0 + j*rest;\r
        pts.push({ x:x, y:y, px:x, py:y, pin:(j===0 && (i%5===0 || i===GX-1)) ? {x:x,y:y} : null, free:0 });\r
      }\r
      built = w;\r
    }\r
    function P(i,j){ return pts[j*GX+i]; }\r
\r
    cv.addEventListener('pointermove', function(e){\r
      pointer = local(cv, e);\r
      if (held){ held.gx = pointer.x; held.gy = pointer.y; }\r
    });\r
    cv.addEventListener('pointerleave', function(){ pointer = null; });\r
    cv.addEventListener('pointerdown', function(e){\r
      var p = local(cv, e);\r
      var best = null, bd = 1e9;\r
      for (var k=0;k<pts.length;k++){\r
        var q = pts[k];\r
        if (q.pin) continue;\r
        var d = (q.x-p.x)*(q.x-p.x) + (q.y-p.y)*(q.y-p.y);\r
        if (d < bd){ bd = d; best = q; }\r
      }\r
      if (best && bd < (s.u*0.24)*(s.u*0.24)){\r
        held = best; held.gx = p.x; held.gy = p.y;\r
        cv.setPointerCapture(e.pointerId);\r
      }\r
    });\r
    function drop(){ held = null; }\r
    cv.addEventListener('pointerup', drop);\r
    cv.addEventListener('pointercancel', drop);\r
\r
    /* fixed-step verlet: a variable dt makes the constraint pass under-relax and the\r
       sheet collapses instead of hanging */\r
    var acc2 = 0, H = 1/120;\r
    function step(dtms){\r
      acc2 += Math.min(50, dtms)/1000;\r
      var guard = 0;\r
      while (acc2 >= H && guard++ < 2){ acc2 -= H; substep(H); }\r
    }\r
    function substep(h){\r
      var g = s.w*1.6, now = performance.now();\r
      wind += h;\r
      var hh = h*h, damp = 0.992;\r
      for (var k=0;k<pts.length;k++){\r
        var p = pts[k];\r
        if (p === held){\r
          p.px = p.x; p.py = p.y;\r
          p.x += (held.gx - p.x)*0.45;              // the hand leads, the cloth follows\r
          p.y += (held.gy - p.y)*0.45;\r
          continue;\r
        }\r
        if (p.pin && p.free < now){ p.x = p.pin.x; p.y = p.pin.y; p.px = p.x; p.py = p.y; continue; }\r
        var vx = (p.x - p.px)*damp, vy = (p.y - p.py)*damp;\r
        p.px = p.x; p.py = p.y;\r
        var breeze = (Math.sin(wind*1.9 + p.y*0.035) * 0.55 + Math.sin(wind*0.7)*0.45) * s.u*0.55;\r
        p.x += vx + breeze*hh;\r
        p.y += vy + g*hh;\r
        if (pointer && !held){                      // a passing hand only brushes it\r
          var dx = p.x-pointer.x, dy = p.y-pointer.y, d = Math.hypot(dx,dy);\r
          var rr = s.u*0.13;\r
          if (d < rr && d > 0.001){\r
            var push = (1-d/rr)*(1-d/rr) * s.u*0.008;\r
            p.x += dx/d*push; p.y += dy/d*push;\r
          }\r
        }\r
      }\r
      var iters = held ? 12 : 6;                  // a hand on it needs the constraint to travel\r
      for (var it=0; it<iters; it++){\r
        for (var j=0;j<GY;j++) for (var i=0;i<GX;i++){\r
          if (i<GX-1) solve(P(i,j), P(i+1,j), rest);\r
          if (j<GY-1) solve(P(i,j), P(i,j+1), rest);\r
        }\r
        for (var m=0;m<pts.length;m++){\r
          var q = pts[m];\r
          if (q === held){ q.x = held.gx; q.y = held.gy; continue; }\r
          if (q.pin && q.free < now){ q.x = q.pin.x; q.y = q.pin.y; }\r
        }\r
      }\r
      /* a final hard clamp: cloth stretches a little and then simply refuses,\r
         otherwise a long pull draws it out into strings */\r
      var lim = rest*1.14;\r
      for (var j2=0;j2<GY;j2++) for (var i2=0;i2<GX;i2++){\r
        if (i2<GX-1) clamp(P(i2,j2), P(i2+1,j2), lim);\r
        if (j2<GY-1) clamp(P(i2,j2), P(i2,j2+1), lim);\r
      }\r
    }\r
    function clamp(a, b, lim){\r
      var dx = b.x-a.x, dy = b.y-a.y, d = Math.hypot(dx,dy);\r
      if (d <= lim || d < 1e-4) return;\r
      var f = (d-lim)/d*0.5, ox = dx*f, oy = dy*f;\r
      if (a !== held && !(a.pin && a.free < performance.now())){ a.x += ox; a.y += oy; }\r
      if (b !== held && !(b.pin && b.free < performance.now())){ b.x -= ox; b.y -= oy; }\r
    }\r
    function solve(a, b, len){\r
      var dx = b.x-a.x, dy = b.y-a.y, d = Math.hypot(dx,dy) || 1e-4;\r
      var diff = (d-len)/d*0.5;\r
      var ox = dx*diff, oy = dy*diff;\r
      a.x += ox; a.y += oy; b.x -= ox; b.y -= oy;\r
    }\r
\r
    function draw(now, dt){\r
      var ctx = s.ctx;\r
      if (built !== s.w) build();\r
      ctx.clearRect(0,0,s.w,s.h);\r
      step(dt);\r
\r
      var fs = rest*0.86;\r
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';\r
      ctx.font = 'bold ' + fs.toFixed(2) + 'px ' + FACE;\r
      var idx = 0;\r
      for (var j=0;j<GY-1;j++){\r
        for (var i=0;i<GX-1;i++){\r
          var a = P(i,j), b = P(i+1,j), c = P(i,j+1), d2 = P(i+1,j+1);\r
          var mx = (a.x+b.x+c.x+d2.x)/4, my = (a.y+b.y+c.y+d2.y)/4;\r
          var ex = (b.x-a.x + d2.x-c.x)/2, ey = (b.y-a.y + d2.y-c.y)/2;\r
          var fx = (c.x-a.x + d2.x-b.x)/2, fy = (c.y-a.y + d2.y-b.y)/2;\r
          var sx = Math.hypot(ex,ey)/rest, sy = Math.hypot(fx,fy)/rest;\r
          var area = Math.abs(ex*fy - ey*fx)/(rest*rest);   // stands in for facing\r
          var ang = Math.atan2(ey, ex);\r
          var a2 = 0.20 + 0.75*Math.min(1, area);\r
          ctx.save();\r
          ctx.translate(mx, my);\r
          ctx.rotate(qang(ang));\r
          ctx.scale(Math.max(0.15, Math.min(1.7, sx)), Math.max(0.15, Math.min(1.7, sy)));\r
          ctx.fillStyle = ink(a2);\r
          ctx.fillText(PHRASE.charAt(idx++ % PHRASE.length), 0, 0);\r
          ctx.restore();\r
        }\r
      }\r
\r
      /* the pegs it hangs from */\r
      for (var i2=0;i2<GX;i2++){\r
        var q = P(i2,0);\r
        if (!q.pin) continue;\r
        var held = q.free < now;\r
        ctx.beginPath();\r
        ctx.arc(q.pin.x, q.pin.y, s.w*(held?0.006:0.004), 0, Math.PI*2);\r
        ctx.fillStyle = ink(held?0.62:0.22);\r
        ctx.fill();\r
      }\r
    }\r
    return { s:s, draw:draw, reset:build };\r
  })();\r
\r
  /* ---------- loop ---------- */\r
  var studies = [Globe, Codex, Mark, Book, Tilt, Cloth];\r
  var prev = performance.now();\r
  var visible = [true,true,true,true,true,true];\r
  function checkVisible(){\r
    var vh = window.innerHeight;\r
    for (var i=0;i<studies.length;i++){\r
      var r = studies[i].s.el.getBoundingClientRect();\r
      visible[i] = r.bottom > -80 && r.top < vh + 80;   // stacked on a phone, paint what is on screen\r
    }\r
  }\r
  function frame(now){\r
    var dt = Math.min(64, now - prev); prev = now;\r
    for (var i=0;i<studies.length;i++){\r
      var st = studies[i], sf = st.s;\r
      if (!sf.w || !visible[i]) continue;\r
      sf.base();\r
      st.draw(now, dt);\r
    }\r
    requestAnimationFrame(frame);\r
  }\r
  addEventListener('scroll', checkVisible, true);\r
  requestAnimationFrame(frame);\r
\r
  function onResize(){\r
    for (var i=0;i<studies.length;i++){\r
      studies[i].s.resize();\r
      if (studies[i].reset) studies[i].reset();\r
    }\r
    checkVisible();\r
  }\r
  window.addEventListener('resize', onResize);\r
  if (window.ResizeObserver) new ResizeObserver(onResize).observe(document.getElementById('grid'));\r
  onResize();\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,s={mode:"dark",scale:1,opacity:1,hue:0,saturation:1,brightness:1},t={globe:{source:h,index:1,title:"Globe",layout:"figures"},outlineTypeflow:{source:h,index:2,title:"Outline Typeflow",layout:"figures",renderDensity:{minimum:2,maximum:2.5}},morphingGlyphCloud:{source:h,index:3,title:"Morphing Glyph Cloud",layout:"figures",renderDensity:{minimum:2,maximum:2.5}},cloth:{source:h,index:6,title:"Cloth",layout:"figures"},ripple:{source:u,index:2,title:"Ripple",layout:"cards",presentation:"dark-frameless"},ball:{source:u,index:3,title:"Ball",layout:"cards",presentation:"dark-frameless"}},z={"globe-study":t.globe,"outline-typeflow":t.outlineTypeflow,"morphing-glyph-cloud":t.morphingGlyphCloud,"cloth-study":t.cloth,"ripple-study":t.ripple,"ball-study":t.ball};function c(A,r,n){return Math.min(n,Math.max(r,A))}function S(A,r){const n=A.index,a=r==="light"?"#f3f5f8":"#08090a",o=r==="light"?`
      :root {
        color-scheme: light;
        --bg: #f3f5f8;
        --line: rgba(20, 24, 32, .055);
        --line-strong: rgba(20, 24, 32, .10);
        --fig: rgba(20, 24, 32, .42);
        --title: #171922;
        --copy: rgba(20, 24, 32, .62);
      }
    `:":root { color-scheme: dark; }",l=A.presentation==="dark-frameless"?`
      .stage, .row {
        background: ${a} !important;
        overflow: visible !important;
      }
      .card:nth-child(${n}) {
        width: 100% !important;
        height: 100% !important;
        aspect-ratio: auto !important;
        border-radius: 0 !important;
        overflow: visible !important;
        background: transparent !important;
        isolation: auto !important;
      }
    `:`
      .card:nth-child(${n}) {
        width: min(100cqw, 100cqh) !important;
        height: min(100cqw, 100cqh) !important;
      }
    `,p=A.layout==="figures"?`
      .grid {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        overflow: hidden !important;
      }
      .fig { display: none !important; }
      .fig:nth-child(${n}) {
        display: flex !important;
        width: 100% !important;
        height: 100% !important;
        padding: 0 !important;
      }
      .fig::before, .fig::after, .fignum, .fig h3, .fig p { display: none !important; }
      .art {
        display: flex !important;
        width: 100% !important;
        height: 100% !important;
        max-height: none !important;
        margin: 0 !important;
        align-items: center !important;
        justify-content: center !important;
      }
      .plate {
        width: min(100cqw, 100cqh) !important;
        height: min(100cqw, 100cqh) !important;
      }
    `:`
      .stage {
        width: 100% !important;
        height: 100% !important;
        padding: 0 !important;
        overflow: hidden !important;
        align-items: center !important;
        justify-content: center !important;
      }
      .row {
        display: flex !important;
        width: 100% !important;
        height: 100% !important;
        padding: 0 !important;
        align-items: center !important;
        justify-content: center !important;
      }
      .card { display: none !important; }
      .card:nth-child(${n}) {
        display: block !important;
      }
      .card figcaption { display: none !important; }
      ${l}
    `;return`<style id="threeui-study-focus">
    ${o}
    html, body, .frame {
      width: 100% !important;
      height: 100% !important;
      overflow: hidden !important;
    }
    body { margin: 0 !important; background: ${a} !important; }
    .frame { padding: 0 !important; background: ${a} !important; }
    header { display: none !important; }
    ${p}
  </style>`}const R="var dpr = Math.min(1.5, window.devicePixelRatio || 1);",w="var INK  = '20,19,16';",B="var INK  = '226,228,233';";function y(A,r,n){if(!A.includes(r))throw new Error(`Text path source adapter could not find: ${r}`);return A.replace(r,n)}function E(A,r){return[[w,r==="light"?w:"var INK  = '238,240,244';"],[`      var cell = s.w * 0.02860;
      var fs   = cell * 1.10;`,`      var size = Math.min(s.w, s.h);
      var cell = size * 0.02860;
      var fs   = cell * 1.10;`],["      var speed = s.w * 1.20;","      var speed = size * 1.20;"],[`      var fs = s.w*FS;
      var now = performance.now();
      var hitR = s.w*0.055, hit = hitR*hitR;`,`      var size = Math.min(s.w, s.h);
      var fs = size*FS;
      var now = performance.now();
      var hitR = size*0.055, hit = hitR*hitR;`],[`          vx: (dx/d)*s.w*(0.10 + Math.random()*0.16) + (Math.random()-0.5)*s.w*0.05,
          vy: (dy/d)*s.w*0.08 - s.w*(0.04 + Math.random()*0.10),`,`          vx: (dx/d)*size*(0.10 + Math.random()*0.16) + (Math.random()-0.5)*size*0.05,
          vy: (dy/d)*size*0.08 - size*(0.04 + Math.random()*0.10),`],[`      var cx = s.w/2, cy = s.h/2 + s.w*CYOFF;
      var R  = s.w*RR;
      var fs = s.w*FS;`,`      var size = Math.min(s.w, s.h);
      var cx = s.w/2, cy = s.h/2 + size*CYOFF;
      var R  = size*RR;
      var fs = size*FS;`],["      var g = s.w*0.80;","      var g = size*0.80;"]].reduce((a,[o,l])=>y(a,o,l),A)}function H(A,r){const n=A.presentation==="dark-frameless"?E(A.source,r):r==="light"?y(A.source,B,"var INK  = '38,40,48';"):A.source;return(A.renderDensity?n.replace(R,`var dpr = Math.min(${A.renderDensity.maximum}, Math.max(${A.renderDensity.minimum}, window.devicePixelRatio || 1));`):n).replace(/<title>[\s\S]*?<\/title>/i,`<title>${A.title} — ThreeUI</title>`).replace("</head>",`${S(A,r)}
</head>`)}function i({definition:A,mode:r=s.mode,scale:n=s.scale,opacity:a=s.opacity,hue:o=s.hue,saturation:l=s.saturation,brightness:p=s.brightness,className:m,style:b}){const d=r==="light"?"light":"dark",M=D.useMemo(()=>H(A,d),[A,d]),v=c(n,.65,1.5),P=c(a,.1,1),f=c(o,-180,180),g=c(l,0,2),x=c(p,.4,1.8),k=f===0&&g===1&&x===1?void 0:`hue-rotate(${f}deg) saturate(${g}) brightness(${x})`;return e.jsx("div",{className:["text-path-study",`text-path-study--${d}`,m].filter(Boolean).join(" "),"data-mode":d,style:{opacity:P,filter:k,...b},children:e.jsx("iframe",{className:"text-path-study-frame","data-mode":d,title:`${A.title} interactive canvas study`,sandbox:"allow-scripts",srcDoc:M,style:{transform:v===1?void 0:`scale(${v})`}})})}function T({variant:A="globe-study",...r}={}){return e.jsx(i,{definition:z[A],...r})}function I(A={}){return e.jsx(i,{definition:t.globe,...A})}function L(A={}){return e.jsx(i,{definition:t.outlineTypeflow,...A})}function j(A={}){return e.jsx(i,{definition:t.morphingGlyphCloud,...A})}function q(A={}){return e.jsx(i,{definition:t.cloth,...A})}function F(A={}){return e.jsx(i,{definition:t.ripple,...A})}function O(A={}){return e.jsx(i,{definition:t.ball,...A})}export{O as BallStudy,q as ClothStudy,I as GlobeStudy,j as MorphingGlyphCloud,L as OutlineTypeflow,F as RippleStudy,s as TEXT_PATH_STUDY_DEFAULTS,T as TextPathStudies};
