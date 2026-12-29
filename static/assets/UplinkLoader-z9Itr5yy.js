import{r as a,j as t}from"./index-CSieyLX5.js";const s=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="UTF-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<title>SYS.LINK — Uplink Sequence</title>\r
<link rel="preconnect" href="https://fonts.googleapis.com">\r
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@200..700&display=swap" rel="stylesheet">\r
<style>\r
  :root{\r
    /* design canvas: 1200 x 800 units, scaled to fit the viewport */\r
    --s: 1;\r
\r
    --bg:        #030806;\r
    --green:     #2fe07d;\r
    --green-dim: rgba(55,225,130,.26);\r
    --line:      rgba(120,255,185,.46);\r
    --ink-hi:    #d9f4e6;\r
  }\r
\r
  *{box-sizing:border-box;margin:0;padding:0}\r
  html,body{height:100%}\r
  body{\r
    background:var(--bg);\r
    overflow:hidden;\r
    font-family:"Geist Mono",ui-monospace,SFMono-Regular,Menlo,monospace;\r
    -webkit-font-smoothing:antialiased;\r
  }\r
\r
  /* a cold pool of light behind the rig */\r
  .pool{\r
    position:fixed; inset:0; pointer-events:none;\r
    background:radial-gradient(ellipse 60% 44% at 50% 52%,\r
      rgba(24,150,92,.17) 0%, rgba(16,104,66,.08) 38%, rgba(10,58,38,.025) 66%, transparent 100%);\r
  }\r
\r
  /* ── stage ── */\r
  .scene{position:fixed; inset:0; overflow:hidden}\r
  .stage{\r
    position:absolute; left:50%; top:50%; width:1200px; height:800px;\r
    transform:translate(-50%,-50%) scale(var(--s)); transform-origin:center;\r
  }\r
  .stage > *{position:absolute}\r
\r
  /* ── readout plate ── */\r
  .plate{\r
    left:530px; top:270px; width:140px; height:84px;\r
    background:var(--line);\r
    clip-path:polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px);\r
  }\r
  .plate::after{\r
    content:""; position:absolute; inset:1.2px;\r
    background:linear-gradient(180deg,#07251a,#041a12);\r
    clip-path:polygon(13px 0, 100% 0, 100% calc(100% - 13px), calc(100% - 13px) 100%, 0 100%, 0 13px);\r
  }\r
  .plate.hit{animation:plateHit .5s ease-out}\r
  @keyframes plateHit{0%{background:#c8ffe2}100%{background:var(--line)}}\r
\r
  .brk{width:9px;height:9px;pointer-events:none}\r
  .brk::before,.brk::after{content:""; position:absolute; background:var(--green); opacity:.9}\r
  .brk::before{width:9px;height:1.2px} .brk::after{width:1.2px;height:9px}\r
  .brk.tr{left:661px; top:270px} .brk.tr::before{right:0;top:0} .brk.tr::after{right:0;top:0}\r
  .brk.bl{left:530px; top:345px} .brk.bl::before{left:0;bottom:0} .brk.bl::after{left:0;bottom:0}\r
\r
  .readout{\r
    left:530px; top:284.9px; width:140px; height:0;\r
    text-align:center; line-height:1; white-space:pre;\r
    color:var(--green);\r
    text-shadow:0 0 4px rgba(70,235,145,.6), 0 0 14px rgba(48,210,125,.55), 0 0 36px rgba(32,175,105,.4);\r
    animation:neon 4.3s steps(1,end) infinite;\r
  }\r
  .readout b{font-size:47px; font-weight:280; letter-spacing:2.4px}\r
  .readout u{font-size:15px; font-weight:400; letter-spacing:0; text-decoration:none;\r
             opacity:.62; position:relative; top:-1px; left:3px}\r
  @keyframes neon{\r
    0%,40%{opacity:1} 41%{opacity:.55} 42%{opacity:1}\r
    67%{opacity:1} 68%{opacity:.72} 69.5%{opacity:1} 70.5%{opacity:.42} 71.5%{opacity:1}\r
  }\r
\r
  /* ── progress bar ── */\r
  .haze{left:298px; top:438px; width:0; height:0; pointer-events:none}\r
  .haze i{\r
    position:absolute; left:0; top:0;\r
    width:calc(var(--lit-w,0px) + 250px); height:250px;\r
    transform:translate(-125px,-128px);\r
    background:radial-gradient(ellipse 50% 50% at center,\r
      rgba(56,225,140,.26) 0%, rgba(46,200,126,.17) 22%,\r
      rgba(38,170,108,.082) 45%, rgba(30,140,90,.024) 70%, transparent 100%);\r
    filter:blur(6px);\r
    transition:width .16s linear;\r
  }\r
  .haze i.pulse{animation:hazePulse .3s ease-out}\r
  @keyframes hazePulse{0%{filter:blur(6px) brightness(1.3)}100%{filter:blur(6px) brightness(1)}}\r
\r
  .bar{left:298px; top:420px; width:604px; height:44px;\r
       display:flex; justify-content:space-between; align-items:flex-end}\r
  .tick{width:5.4px; height:32px; background:var(--green-dim); transform:skewX(12deg)}\r
  .tick.mk{height:44px}\r
  .tick.on{\r
    background:#33cf76;\r
    box-shadow:0 0 4px rgba(95,240,155,.6), 0 0 11px rgba(55,205,125,.32), 0 0 24px rgba(40,175,105,.16);\r
  }\r
  .tick.flash{animation:ignite .32s ease-out}\r
  @keyframes ignite{\r
    0%{background:#dcffec; box-shadow:0 0 11px rgba(200,255,225,1),0 0 28px rgba(85,230,150,.85),0 0 54px rgba(50,190,120,.45)}\r
    100%{background:#33cf76; box-shadow:0 0 4px rgba(95,240,155,.6),0 0 11px rgba(55,205,125,.32),0 0 24px rgba(40,175,105,.16)}\r
  }\r
\r
  .barlabel{left:298px; top:396.4px; font-size:20.4px; font-weight:500; letter-spacing:.9px;\r
    line-height:1; color:var(--ink-hi);\r
    text-shadow:0 0 3px rgba(200,250,225,.34), 0 0 11px rgba(120,235,175,.3), 0 0 26px rgba(60,195,130,.22)}\r
\r
  .status{\r
    left:0; top:507px; width:1200px; text-align:center;\r
    font-size:14px; font-weight:500; line-height:1; letter-spacing:1.42px; text-indent:1.42px;\r
    color:#9fd0b6; white-space:pre;\r
    text-shadow:0 0 3px rgba(185,240,215,.3), 0 0 10px rgba(110,220,160,.22);\r
  }\r
  .status .dots{letter-spacing:-1.9px; margin-left:-6px}\r
\r
  /* ── corner markers ── */\r
  .marker{width:0;height:0}\r
  .marker i{position:absolute; background:var(--green); opacity:.72}\r
  .marker .h{width:9px;height:1.2px} .marker .v{width:1.2px;height:9px}\r
  .marker .a-h{left:-17px;top:-17px}  .marker .a-v{left:-17px;top:-17px}\r
  .marker .b-h{left:8px;top:-17px}    .marker .b-v{left:15.8px;top:-17px}\r
  .marker .c-h{left:-17px;top:15.8px} .marker .c-v{left:-17px;top:8px}\r
  .marker .d-h{left:8px;top:15.8px}   .marker .d-v{left:15.8px;top:8px}\r
  .marker .dia{\r
    left:-4px; top:-4px; width:8px; height:8px; opacity:1;\r
    background:var(--green); transform:rotate(45deg);\r
    box-shadow:0 0 6px rgba(70,235,145,.7);\r
    animation:diaPulse 3.2s ease-in-out infinite;\r
  }\r
  @keyframes diaPulse{0%,100%{opacity:.55; transform:rotate(45deg) scale(.8)}50%{opacity:1; transform:rotate(45deg) scale(1)}}\r
  .m-tl{left:274px; top:340px}   .m-tr{left:926px; top:340px}\r
  .m-bl{left:274px; top:508px}   .m-br{left:926px; top:508px}\r
  .m-tr .dia{animation-delay:.5s} .m-bl .dia{animation-delay:1.1s} .m-br .dia{animation-delay:1.6s}\r
\r
  /* ── side rails ── */\r
  .rail{left:0; top:0; width:1200px; height:800px}\r
  .rail.right{transform:scaleX(-1)}\r
  .rail > *{position:absolute}\r
\r
  .rail .wire{left:104px; top:433px; width:92px; height:1.4px; background:rgba(120,255,185,.24)}\r
  .rail .cap{top:428px; height:5px; background:#2bd074; box-shadow:0 0 5px rgba(70,235,145,.6)}\r
  .rail .cap.a{left:104px; width:10px}\r
  .rail .cap.b{left:181px; width:15px; animation:capPulse 2.4s ease-in-out infinite}\r
  @keyframes capPulse{0%,100%{opacity:1}50%{opacity:.5}}\r
\r
  .mod{left:204px; top:404px; width:36px; height:62px}\r
  .mod > *{position:absolute; left:0}\r
  .mod .hatch{top:0; width:36px; height:2px; background:#cfe8da}\r
  .mod .ret{top:8px; left:3px; width:30px; height:30px; border-radius:50%;\r
            border:1.3px solid rgba(206,235,220,.82)}\r
  .mod .ret::before,.mod .ret::after{content:""; position:absolute; background:rgba(206,235,220,.45)}\r
  .mod .ret::before{left:-3.5px; top:13.6px; width:35px; height:1px}\r
  .mod .ret::after{left:13.6px; top:-3.5px; width:1px; height:35px}\r
  .mod .dot{top:12.5px; left:15.5px; width:5px; height:5px; border-radius:50%; background:var(--green);\r
            box-shadow:0 0 6px rgba(70,235,145,.9); animation:diaPulse 2.6s ease-in-out infinite}\r
  .mod .slab{top:46px; width:36px; height:5px; background:#dcefe4;\r
             clip-path:polygon(0 0,100% 0,100% 100%,5px 100%)}\r
  .mod .led{top:55px; height:2.6px; background:#9dc3b0}\r
  .mod .led:nth-of-type(1){left:0;     width:3px}\r
  .mod .led:nth-of-type(2){left:4.5px; width:4px}\r
  .mod .led:nth-of-type(3){left:27px;  width:4px}\r
  .mod .led:nth-of-type(4){left:33px;  width:3px}\r
\r
  /* ── overlays ── */\r
  .scan{position:fixed; inset:0; pointer-events:none; opacity:.18;\r
    background:repeating-linear-gradient(to bottom,\r
      rgba(160,255,205,.05) 0 calc(1px * var(--s)),\r
      transparent calc(1px * var(--s)) calc(3px * var(--s)))}\r
\r
  .grain{position:fixed; inset:-60px; pointer-events:none;\r
    background-repeat:repeat; background-size:80px 80px;\r
    animation:grainShift .6s steps(1,end) infinite}\r
  .grain.mul{mix-blend-mode:overlay; opacity:.40}\r
  .grain.add{opacity:.035; animation-duration:.72s}\r
  @keyframes grainShift{\r
    0%{transform:translate(0,0)}         20%{transform:translate(-22px,14px)}\r
    40%{transform:translate(17px,-19px)} 60%{transform:translate(-13px,-9px)}\r
    80%{transform:translate(9px,21px)}   100%{transform:translate(0,0)}\r
  }\r
\r
  .stage.reset{animation:resetGlitch .42s ease-out}\r
  @keyframes resetGlitch{\r
    0%{filter:brightness(1.8) saturate(.5)} 18%{filter:brightness(.32)}\r
    30%{filter:brightness(1.2)} 100%{filter:none}\r
  }\r
\r
  @media (prefers-reduced-motion: reduce){\r
    .grain,.readout,.marker .dia,.mod .dot,.rail .cap.b{animation:none !important}\r
  }\r
</style>\r
</head>\r
<body>\r
  <div class="pool"></div>\r
\r
  <div class="scene">\r
    <div class="stage" id="stage">\r
\r
      <div class="haze"><i id="haze"></i></div>\r
\r
      <div class="plate" id="plate"></div>\r
      <div class="brk tr"></div><div class="brk bl"></div>\r
      <div class="readout"><b id="num">50</b><u>%</u></div>\r
\r
      <div class="barlabel">UPLINK</div>\r
      <div class="bar" id="bar"></div>\r
      <div class="status">ESTABLISHING SECURE UPLINK<span class="dots" id="dots">...</span></div>\r
\r
      <div class="marker m-tl"><i class="h a-h"></i><i class="v a-v"></i><i class="h b-h"></i><i class="v b-v"></i><i class="h c-h"></i><i class="v c-v"></i><i class="h d-h"></i><i class="v d-v"></i><i class="dia"></i></div>\r
      <div class="marker m-tr"><i class="h a-h"></i><i class="v a-v"></i><i class="h b-h"></i><i class="v b-v"></i><i class="h c-h"></i><i class="v c-v"></i><i class="h d-h"></i><i class="v d-v"></i><i class="dia"></i></div>\r
      <div class="marker m-bl"><i class="h a-h"></i><i class="v a-v"></i><i class="h b-h"></i><i class="v b-v"></i><i class="h c-h"></i><i class="v c-v"></i><i class="h d-h"></i><i class="v d-v"></i><i class="dia"></i></div>\r
      <div class="marker m-br"><i class="h a-h"></i><i class="v a-v"></i><i class="h b-h"></i><i class="v b-v"></i><i class="h c-h"></i><i class="v c-v"></i><i class="h d-h"></i><i class="v d-v"></i><i class="dia"></i></div>\r
\r
      <div class="rail left">\r
        <div class="wire"></div><div class="cap a"></div><div class="cap b"></div>\r
        <div class="mod">\r
          <div class="hatch"></div>\r
          <div class="ret"></div>\r
          <div class="dot"></div>\r
          <div class="slab"></div>\r
          <i class="led"></i><i class="led"></i><i class="led"></i><i class="led"></i>\r
        </div>\r
      </div>\r
      <div class="rail right">\r
        <div class="wire"></div><div class="cap a"></div><div class="cap b"></div>\r
        <div class="mod">\r
          <div class="hatch"></div>\r
          <div class="ret"></div>\r
          <div class="dot"></div>\r
          <div class="slab"></div>\r
          <i class="led"></i><i class="led"></i><i class="led"></i><i class="led"></i>\r
        </div>\r
      </div>\r
\r
    </div>\r
  </div>\r
\r
  <div class="scan"></div>\r
  <div class="grain mul" id="grain"></div>\r
  <div class="grain add" id="grain2"></div>\r
\r
<script>\r
(() => {\r
  const TICKS = 56, MARK_EVERY = 8;\r
\r
  const root = document.documentElement;\r
  const fit = () => root.style.setProperty('--s', Math.min(innerWidth / 1200, innerHeight / 800));\r
  addEventListener('resize', fit, {passive:true});\r
  fit();\r
\r
  /* ---- bar ---- */\r
  const bar = document.getElementById('bar'), ticks = [];\r
  for (let i = 0; i < TICKS; i++){\r
    const t = document.createElement('i');\r
    t.className = 'tick' + ((i + 1) % MARK_EVERY === 0 ? ' mk' : '');\r
    bar.appendChild(t); ticks.push(t);\r
  }\r
\r
  /* ---- grain ---- */\r
  (function grain(){\r
    const N = 160;\r
    const make = fn => {\r
      const c = document.createElement('canvas'); c.width = c.height = N;\r
      const ctx = c.getContext('2d'), img = ctx.createImageData(N, N), d = img.data;\r
      for (let i = 0; i < N * N; i++) fn(d, i * 4);\r
      ctx.putImageData(img, 0, 0); return c.toDataURL();\r
    };\r
    const g = () => (Math.random() + Math.random() + Math.random() + Math.random()) / 4;\r
    document.getElementById('grain').style.backgroundImage =\r
      \`url(\${make((d,o) => { const v = 128 + (g() - .5) * 300;\r
        d[o] = d[o+1] = d[o+2] = Math.max(0, Math.min(255, v)); d[o+3] = 255; })})\`;\r
    document.getElementById('grain2').style.backgroundImage =\r
      \`url(\${make((d,o) => { const v = Math.random();\r
        d[o] = d[o+1] = d[o+2] = 255;\r
        d[o+3] = v < .86 ? 0 : Math.round((v - .86) / .14 * 190); })})\`;\r
  })();\r
\r
  /* ---- progress timeline ---- */\r
  const KF = [\r
    [0,0],[0.045,9],[0.115,9.6],[0.16,22],[0.205,23],[0.30,38],[0.345,39.5],\r
    [0.40,53],[0.475,54],[0.545,68],[0.60,69],[0.665,81],[0.735,82],\r
    [0.80,92],[0.855,93],[0.925,99],[0.985,99.4],[1.0,100]\r
  ];\r
  const RUN = 8600, HOLD = 1600, BLANK = 420, LOOP = RUN + HOLD + BLANK;\r
  const easeOut = x => 1 - Math.pow(1 - x, 2.1);\r
  const valueAt = u => {\r
    if (u >= 1) return 100;\r
    for (let i = 0; i < KF.length - 1; i++){\r
      const [t0,v0] = KF[i], [t1,v1] = KF[i+1];\r
      if (u <= t1) return v0 + (v1 - v0) * easeOut((u - t0) / (t1 - t0));\r
    }\r
    return 100;\r
  };\r
\r
  const PHASES = [\r
    [0,  'INITIALIZING CORE SYSTEMS'],\r
    [24, 'ESTABLISHING SECURE UPLINK'],\r
    [52, 'SYNCHRONIZING NODE ARRAY'],\r
    [78, 'DECRYPTING PAYLOAD STREAM'],\r
    [100,'UPLINK ESTABLISHED']\r
  ];\r
  const phaseFor = p => { let t = PHASES[0][1]; for (const [k,v] of PHASES) if (p >= k) t = v; return t; };\r
\r
  const num   = document.getElementById('num');\r
  const dots  = document.getElementById('dots');\r
  const haze  = document.getElementById('haze');\r
  const stage = document.getElementById('stage');\r
  const plate = document.getElementById('plate');\r
  const stat  = document.querySelector('.status');\r
\r
  const FREEZE = new URLSearchParams(location.search).get('p');\r
  const barW = 604, tickW = 5.4, gap = (barW - TICKS * tickW) / (TICKS - 1), pitch = tickW + gap;\r
\r
  let start = performance.now();\r
  let lastLit = -1, lastPct = -1, lastDots = -1, lastPhase = '', cycle = 0;\r
\r
  function frame(now){\r
    const e = (now - start) % LOOP;\r
    const c = Math.floor((now - start) / LOOP);\r
    if (c !== cycle){\r
      cycle = c;\r
      stage.classList.remove('reset'); void stage.offsetWidth; stage.classList.add('reset');\r
    }\r
\r
    let pct, visible = true;\r
    if (e < RUN)             pct = valueAt(e / RUN);\r
    else if (e < RUN + HOLD) pct = 100;\r
    else { pct = 0; visible = (e - RUN - HOLD) % 220 < 130; }\r
    if (FREEZE !== null){ pct = +FREEZE; visible = true; }\r
\r
    const shown = Math.round(pct);\r
    if (shown !== lastPct){\r
      num.textContent = String(shown);\r
      lastPct = shown;\r
      const ph = phaseFor(shown);\r
      if (ph !== lastPhase){ lastPhase = ph; stat.firstChild.nodeValue = ph; }\r
    }\r
    num.parentElement.style.opacity = visible ? '' : '.22';\r
\r
    const lit = Math.round(pct / 100 * TICKS);\r
    if (lit !== lastLit){\r
      for (let i = 0; i < TICKS; i++){\r
        const on = i < lit;\r
        if (ticks[i].classList.contains('on') !== on) ticks[i].classList.toggle('on', on);\r
      }\r
      if (lit > lastLit && lastLit >= 0 && lit > 0){\r
        const h = ticks[lit - 1];\r
        h.classList.remove('flash'); void h.offsetWidth; h.classList.add('flash');\r
        haze.classList.remove('pulse'); void haze.offsetWidth; haze.classList.add('pulse');\r
      }\r
      haze.style.setProperty('--lit-w', (lit > 0 ? (lit - 1) * pitch + tickW + gap / 2 : 0) + 'px');\r
      if (lit === TICKS){ plate.classList.remove('hit'); void plate.offsetWidth; plate.classList.add('hit'); }\r
      lastLit = lit;\r
    }\r
\r
    const d = shown >= 100 ? 0 : (FREEZE !== null ? 3 : Math.floor(((now - start) / 380) % 4));\r
    if (d !== lastDots){ dots.textContent = '...'.slice(0, d); lastDots = d; }\r
\r
    requestAnimationFrame(frame);\r
  }\r
  requestAnimationFrame(frame);\r
})();\r
<\/script>\r
</body>\r
</html>\r
`;function l({className:r="",style:n}){const[e,i]=a.useState(!1);return t.jsx("div",{className:`uplink-loader${r?` ${r}`:""}`,"data-state":e?"ready":"loading",style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",background:"#030806",...n},children:t.jsx("iframe",{title:"SYS.LINK uplink progress loader",srcDoc:s,sandbox:"allow-scripts",loading:"eager",onLoad:()=>i(!0),style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",border:0,background:"#030806"}})})}export{l as UplinkLoader};
