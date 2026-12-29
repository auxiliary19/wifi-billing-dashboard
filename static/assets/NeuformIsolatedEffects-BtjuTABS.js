import{r as m,j as S}from"./index-CSieyLX5.js";const q=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="utf-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1">\r
    <title>Aetheris Labs</title>\r
    <link rel="preconnect" href="https://fonts.googleapis.com">\r
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital@1&display=swap" rel="stylesheet">\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
</head>\r
<body class="bg-[#020208] text-white h-[100dvh] w-screen overflow-hidden font-['Inter'] relative flex flex-col justify-between selection:bg-[#00d2ff]/30 select-none antialiased" style="font-family: 'Inter', sans-serif;">\r
    \r
    <!-- Ambient Background WebGL -->\r
    <canvas id="bg-gl" class="absolute inset-0 w-full h-full z-0 opacity-0 transition-opacity duration-1000 ease-in" aria-hidden="true"></canvas>\r
    \r
    <!-- Vignette / Gradient Overlay -->\r
    <div class="absolute inset-0 z-0 pointer-events-none" style="background: radial-gradient(circle at 50% 50%, transparent 0%, #020208 100%); mix-blend-mode: multiply;"></div>\r
\r
    <!-- Navigation -->\r
    <nav class="relative z-10 w-full px-8 py-6 flex justify-between items-center gs-fade">\r
        <div class="font-['Playfair_Display'] italic text-xl tracking-tight text-[#e2f1ff]">Aetheris.</div>\r
        \r
        <!-- Premium Gradient Border Pill -->\r
        <div style="padding: 1px; background: linear-gradient(180deg, rgba(226,241,255,0.15) 0%, rgba(226,241,255,0) 100%); border-radius: 9999px;">\r
            <div class="bg-[#080a14]/80 backdrop-blur-md rounded-full px-4 py-1.5 flex items-center gap-2" style="box-shadow: inset 0 1px 0 0 rgba(255,255,255,0.05);">\r
                <div class="w-1.5 h-1.5 rounded-full bg-[#00d2ff]" style="animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;"></div>\r
                <span class="text-xs font-normal text-[#e2f1ff]/60 tracking-widest uppercase">Drive Engaged</span>\r
            </div>\r
        </div>\r
    </nav>\r
\r
    <!-- Main Content -->\r
    <main class="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4">\r
        \r
        <div class="gs-fade font-mono text-xs tracking-[0.3em] text-[#00d2ff] uppercase mb-8" style="font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;">\r
            SYS 09 / Cosmic Void\r
        </div>\r
\r
        <!-- Masked Reveal Title -->\r
        <h1 class="text-5xl md:text-7xl font-medium tracking-tighter text-[#e2f1ff] mb-14 flex flex-col items-center gap-1 md:gap-3 drop-shadow-2xl">\r
            <div class="overflow-hidden pb-2"><span class="block translate-y-full gs-word">Access</span></div>\r
            <div class="overflow-hidden pb-2"><span class="block translate-y-full gs-word text-white/90">The Cosmos.</span></div>\r
        </h1>\r
\r
        <div class="gs-scale-up">\r
            <!-- Quantum Aether Button -->\r
            <button id="btn" type="button" class="group relative flex items-center justify-center w-[250px] h-[70px] border-0 p-0 rounded-2xl overflow-hidden cursor-pointer bg-[#050b1a] outline-none transition-all duration-[220ms] ease-[cubic-bezier(0.34,1.4,0.5,1)] hover:-translate-y-[2px] active:translate-y-[1px] active:scale-[0.985] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00d2ff] focus-visible:outline-offset-[5px]" style="box-shadow: 0 24px 48px rgba(4, 98, 126, 0.2), 0 3px 10px rgba(2, 6, 20, 0.35);">\r
                <canvas id="gl" class="absolute inset-0 w-full h-full block group-[.nogl]:hidden" aria-hidden="true"></canvas>\r
                <div class="absolute inset-0 hidden group-[.nogl]:block" style="background: radial-gradient(130% 170% at 50% 118%, #61d3ff 0%, #33a7ff 24%, #084c8e 56%, #050a19 88%);"></div>\r
                <span class="relative z-10 pointer-events-none font-semibold text-sm tracking-[.26em] indent-[.26em] text-[#e2f1ff]" style="text-shadow: 0 1px 12px rgba(0, 16, 40, .85);">AETHER DRIVE</span>\r
            </button>\r
        </div>\r
\r
        <p class="gs-fade text-sm text-[#e2f1ff]/40 tracking-wide mt-10 max-w-sm" style="line-height: 1.6;">\r
            Hover to accelerate the drive, press to initiate hyper jump.\r
        </p>\r
    </main>\r
\r
    <!-- Footer -->\r
    <footer class="relative z-10 w-full px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4 gs-fade text-xs text-[#e2f1ff]/30 tracking-wider">\r
        <span>© 2025 Aetheris Labs</span>\r
        <div class="flex items-center gap-6">\r
            <a href="#" class="hover:text-[#e2f1ff]/70 transition-colors flex items-center gap-1.5">\r
                <iconify-icon icon="solar:document-text-linear" stroke-width="1.5" class="text-sm"></iconify-icon>\r
                Terms\r
            </a>\r
            <a href="#" class="hover:text-[#e2f1ff]/70 transition-colors flex items-center gap-1.5">\r
                <iconify-icon icon="solar:lock-keyhole-linear" stroke-width="1.5" class="text-sm"></iconify-icon>\r
                Privacy\r
            </a>\r
        </div>\r
    </footer>\r
\r
    <!-- GSAP Animations -->\r
    <script>\r
        document.addEventListener("DOMContentLoaded", () => {\r
            gsap.set(".gs-word", { y: "100%" });\r
            gsap.set(".gs-fade", { opacity: 0, y: 15 });\r
            gsap.set(".gs-scale-up", { opacity: 0, scale: 0.85, y: 20 });\r
\r
            const tl = gsap.timeline({ defaults: { ease: "power4.out" } });\r
\r
            // Reveal words\r
            tl.to(".gs-word", {\r
                y: "0%",\r
                duration: 1.2,\r
                stagger: 0.15,\r
                delay: 0.2\r
            })\r
            // Fade in nav and tag\r
            .to(".gs-fade", {\r
                opacity: 1,\r
                y: 0,\r
                duration: 1,\r
                stagger: 0.1\r
            }, "-=0.8")\r
            // Pop in the button\r
            .to(".gs-scale-up", {\r
                opacity: 1,\r
                scale: 1,\r
                y: 0,\r
                duration: 1.2,\r
                ease: "back.out(1.2)"\r
            }, "-=0.6");\r
\r
            // Fade in ambient background\r
            document.getElementById('bg-gl').style.opacity = '0.45';\r
        });\r
    <\/script>\r
\r
    <!-- WebGL Ambient Cosmic Background -->\r
    <script>\r
    (function () {\r
        var canvas = document.getElementById('bg-gl');\r
        var gl = canvas.getContext('webgl');\r
        if (!gl) return;\r
\r
        var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';\r
        var FS = [\r
            'precision highp float;',\r
            'uniform vec2 u_res;',\r
            'uniform float u_time;',\r
            'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}',\r
            'float noise(vec2 p){',\r
            '  vec2 i=floor(p), f=fract(p);',\r
            '  vec2 u=f*f*(3.0-2.0*f);',\r
            '  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),',\r
            '             mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);',\r
            '}',\r
            'float fbm(vec2 p){',\r
            '  float v=0.0; float a=0.5;',\r
            '  for(int i=0;i<5;i++){ v+=a*noise(p); p=p*2.02+vec2(17.3,9.1); a*=0.5; }',\r
            '  return v;',\r
            '}',\r
            'void main(){',\r
            '  vec2 uv = gl_FragCoord.xy / u_res;',\r
            '  vec2 p = uv * vec2(u_res.x/u_res.y, 1.0) * 1.5;',\r
            '  float t = u_time * 0.12;',\r
            '  vec2 q = vec2(fbm(p + vec2(0.0, t*0.28)), fbm(p + vec2(4.1, t*0.23)));',\r
            '  vec2 r = vec2(fbm(p + 1.5*q + vec2(2.1, 7.2) + t*0.1),',\r
            '                fbm(p + 1.4*q + vec2(5.3, 3.1) + t*0.07));',\r
            '  float v = fbm(p + 1.9*r);',\r
            '  float m = v*1.3;',\r
            '  vec3 c1 = vec3(0.002, 0.004, 0.015);',\r
            '  vec3 c2 = vec3(0.006, 0.018, 0.05);',\r
            '  vec3 c3 = vec3(0.02, 0.07, 0.18);',\r
            '  vec3 col = mix(c1, c2, smoothstep(0.1, 0.6, m));',\r
            '  col = mix(col, c3, smoothstep(0.6, 1.0, m));',\r
            '  float vein = exp(-abs(q.x - q.y) * 5.0);',\r
            '  col += c3 * vein * 0.12;',\r
            '  gl_FragColor = vec4(col, 1.0);',\r
            '}'\r
        ].join('\\n');\r
\r
        function compile(type, src) {\r
            var s = gl.createShader(type);\r
            gl.shaderSource(s, src);\r
            gl.compileShader(s);\r
            return s;\r
        }\r
        var prog = gl.createProgram();\r
        gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));\r
        gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));\r
        gl.linkProgram(prog);\r
        gl.useProgram(prog);\r
\r
        var buf = gl.createBuffer();\r
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);\r
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);\r
        var locP = gl.getAttribLocation(prog, 'p');\r
        gl.enableVertexAttribArray(locP);\r
        gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);\r
\r
        var uRes = gl.getUniformLocation(prog, 'u_res');\r
        var uTime = gl.getUniformLocation(prog, 'u_time');\r
\r
        function resize() {\r
            var w = canvas.clientWidth;\r
            var h = canvas.clientHeight;\r
            if (canvas.width !== w || canvas.height !== h) {\r
                canvas.width = w;\r
                canvas.height = h;\r
                gl.viewport(0, 0, w, h);\r
            }\r
        }\r
        window.addEventListener('resize', resize);\r
        resize();\r
\r
        function frame(now) {\r
            resize();\r
            gl.uniform2f(uRes, canvas.width, canvas.height);\r
            gl.uniform1f(uTime, now / 1000);\r
            gl.drawArrays(gl.TRIANGLES, 0, 3);\r
            requestAnimationFrame(frame);\r
        }\r
        requestAnimationFrame(frame);\r
    })();\r
    <\/script>\r
\r
    <!-- WebGL Aether Engine Button -->\r
    <script>\r
    (function () {\r
        var btn = document.getElementById('btn');\r
        var canvas = document.getElementById('gl');\r
        var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
        var gl = canvas.getContext('webgl');\r
        if (!gl) { btn.classList.add('nogl'); return; }\r
\r
        var hoverStyles = "0 30px 60px rgba(0, 150, 220, 0.35), 0 4px 12px rgba(2, 6, 20, 0.4)";\r
        var defaultStyles = "0 24px 48px rgba(4, 98, 126, 0.2), 0 3px 10px rgba(2, 6, 20, 0.35)";\r
        \r
        btn.addEventListener('mouseenter', () => { if(!reduced) btn.style.boxShadow = hoverStyles; });\r
        btn.addEventListener('mouseleave', () => { if(!reduced) btn.style.boxShadow = defaultStyles; });\r
        btn.addEventListener('focus', () => { if(!reduced) btn.style.boxShadow = hoverStyles; });\r
        btn.addEventListener('blur', () => { if(!reduced) btn.style.boxShadow = defaultStyles; });\r
\r
        var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';\r
        var FS = [\r
            'precision highp float;',\r
            'uniform vec2 u_res;',\r
            'uniform float u_time;',\r
            'uniform float u_heat;',\r
            'uniform float u_flash;',\r
            'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}',\r
            'float noise(vec2 p){',\r
            '  vec2 i=floor(p), f=fract(p);',\r
            '  vec2 u=f*f*(3.0-2.0*f);',\r
            '  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),',\r
            '             mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);',\r
            '}',\r
            'float fbm(vec2 p){',\r
            '  float v=0.0; float a=0.5;',\r
            '  for(int i=0;i<5;i++){ v+=a*noise(p); p=p*2.02+vec2(17.3,9.1); a*=0.5; }',\r
            '  return v;',\r
            '}',\r
            'void main(){',\r
            '  vec2 uv = gl_FragCoord.xy / u_res;',\r
            '  vec2 p = uv * vec2(u_res.x/u_res.y, 1.0) * 2.1;',\r
            '  float t = u_time;',\r
            '  float heat = u_heat + u_flash * 1.3;',\r
            '  vec2 q = vec2(fbm(p + vec2(0.0, t*0.32)), fbm(p + vec2(5.2, t*0.27)));',\r
            '  vec2 r = vec2(fbm(p + 1.7*q + vec2(1.7, 9.2) + t*0.12),',\r
            '                fbm(p + 1.6*q + vec2(8.3, 2.8) + t*0.09));',\r
            '  float v = fbm(p + 2.1*r);',\r
            '  float m = v*1.4 + heat*0.22;',\r
            '  vec3 c1 = vec3(0.004, 0.008, 0.035);',\r
            '  vec3 c2 = vec3(0.04, 0.08, 0.35);',\r
            '  vec3 c3 = vec3(0.0, 0.6, 1.0);',\r
            '  vec3 c4 = vec3(0.7, 0.9, 1.0);',\r
            '  vec3 col = mix(c1, c2, smoothstep(0.2, 0.52, m));',\r
            '  col = mix(col, c3, smoothstep(0.52, 0.8, m));',\r
            '  col = mix(col, c4, smoothstep(0.82, 1.02, m));',\r
            '  float vein = exp(-abs(q.x - q.y) * 9.0);',\r
            '  col += c3 * vein * (0.12 + heat * 0.25);',\r
            '  vec2 e = uv * (1.0 - uv);',\r
            '  float vig = pow(e.x * e.y * 16.0, 0.28);',\r
            '  col *= mix(0.5, 1.0, vig);',\r
            '  col *= 0.78 + heat * 0.5;',\r
            '  col += vec3(0.82, 0.94, 1.0) * u_flash * 0.4 * (0.3 + v);',\r
            '  gl_FragColor = vec4(col, 1.0);',\r
            '}'\r
        ].join('\\n');\r
\r
        function compile(type, src) {\r
            var s = gl.createShader(type);\r
            gl.shaderSource(s, src);\r
            gl.compileShader(s);\r
            return s;\r
        }\r
        var prog = gl.createProgram();\r
        gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));\r
        gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));\r
        gl.linkProgram(prog);\r
        gl.useProgram(prog);\r
\r
        var buf = gl.createBuffer();\r
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);\r
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);\r
        var locP = gl.getAttribLocation(prog, 'p');\r
        gl.enableVertexAttribArray(locP);\r
        gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);\r
\r
        var uRes = gl.getUniformLocation(prog, 'u_res');\r
        var uTime = gl.getUniformLocation(prog, 'u_time');\r
        var uHeat = gl.getUniformLocation(prog, 'u_heat');\r
        var uFlash = gl.getUniformLocation(prog, 'u_flash');\r
\r
        function resize() {\r
            var dpr = Math.min(window.devicePixelRatio || 1, 2);\r
            var w = Math.max(1, Math.round(canvas.clientWidth * dpr));\r
            var h = Math.max(1, Math.round(canvas.clientHeight * dpr));\r
            if (canvas.width !== w || canvas.height !== h) {\r
                canvas.width = w;\r
                canvas.height = h;\r
                gl.viewport(0, 0, w, h);\r
            }\r
        }\r
        window.addEventListener('resize', resize);\r
        resize();\r
\r
        var heat = 0, heatTarget = 0, erupt = 0;\r
        var churn = 0;\r
        var last = performance.now();\r
\r
        btn.addEventListener('mouseenter', function () { heatTarget = 1; });\r
        btn.addEventListener('mouseleave', function () { heatTarget = 0; });\r
        btn.addEventListener('focus', function () { heatTarget = 1; });\r
        btn.addEventListener('blur', function () { heatTarget = 0; });\r
        btn.addEventListener('mousedown', function () { erupt = 1; });\r
        btn.addEventListener('keydown', function (e) {\r
            if (e.key === 'Enter' || e.key === ' ') erupt = 1;\r
        });\r
\r
        function frame(now) {\r
            var dt = Math.min(0.05, (now - last) / 1000);\r
            last = now;\r
            heat += (heatTarget - heat) * Math.min(1, dt * 6);\r
            erupt *= Math.exp(-3.2 * dt);\r
            churn += dt * (0.35 + heat * 1.1 + erupt * 2.2);\r
            resize();\r
            gl.uniform2f(uRes, canvas.width, canvas.height);\r
            gl.uniform1f(uTime, reduced ? 6.0 : churn);\r
            gl.uniform1f(uHeat, heat);\r
            gl.uniform1f(uFlash, erupt);\r
            gl.drawArrays(gl.TRIANGLES, 0, 3);\r
            requestAnimationFrame(frame);\r
        }\r
        requestAnimationFrame(frame);\r
    })();\r
    <\/script>\r
</body>\r
</html>`,O=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<title>Supreme Radio — Graphic Identity</title>\r
<style>\r
  *{box-sizing:border-box;margin:0;padding:0}\r
  html,body{height:100%;background:#000;overflow:hidden}\r
  body{font-family:"Helvetica Neue",Helvetica,Arial,"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif;-webkit-font-smoothing:antialiased}\r
  #stage{\r
    position:fixed;left:50%;top:50%;width:1080px;height:1350px;\r
    transform:translate(-50%,-50%);transform-origin:center;\r
    background:#000;overflow:hidden;color:#E8EEE9;\r
  }\r
  .scene{position:absolute;inset:0;opacity:0;pointer-events:none;will-change:opacity}\r
  .scene.on{pointer-events:auto}\r
  canvas#viz{position:absolute;inset:0}\r
  .overlay{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:2}\r
  .sr{\r
    font-weight:800;font-size:54px;letter-spacing:-.045em;line-height:1;\r
    display:flex;align-items:center;gap:14px;white-space:nowrap;\r
  }\r
  .sr .word{display:flex;align-items:baseline;gap:12px}\r
  .icons{display:flex;align-items:center;gap:10px;margin-left:4px}\r
  .icons svg{display:block}\r
\r
  #reelWrap{position:absolute;left:50%;top:50%;width:860px;height:860px;margin:-430px 0 0 -430px}\r
  #reel{width:860px;height:860px;transform-origin:430px 430px;will-change:transform}\r
\r
  .lock{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0}\r
  .lock .top-icons{display:flex;gap:18px;margin-bottom:36px}\r
  .cat{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:15px;letter-spacing:.18em;margin-bottom:18px;font-weight:500}\r
  .bpm{\r
    font-weight:900;font-size:210px;letter-spacing:-.06em;line-height:.82;\r
    transform:scaleX(.78);font-stretch:condensed;position:relative;\r
    color:#E3EDE5;\r
  }\r
  .bpm sup{font-size:28px;position:absolute;right:-28px;top:18px;transform:scaleX(1.28);font-weight:700}\r
  .meta{\r
    margin-top:28px;text-align:center;\r
    font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;\r
    font-size:15px;letter-spacing:.12em;line-height:1.7;font-weight:500;\r
  }\r
  .marks{display:flex;align-items:flex-end;justify-content:center;gap:54px;margin-top:64px}\r
  .jp{margin-top:48px;font-size:18px;letter-spacing:.12em;font-weight:500}\r
\r
  .venn-wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}\r
  .venn{position:relative;width:560px;height:340px;margin:8px 0 28px}\r
  .ring{\r
    position:absolute;top:10px;width:320px;height:320px;border-radius:50%;\r
    border:7px solid #EA3927;box-sizing:border-box;\r
  }\r
  .ring.l{left:0}\r
  .ring.r{right:0}\r
  .letters{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:0;pointer-events:none}\r
  .letters span{\r
    width:186px;text-align:center;font-weight:800;font-size:92px;letter-spacing:-.04em;color:#E8EEE9;\r
  }\r
  .foot{text-align:center}\r
  .foot .sr2{font-weight:800;font-size:52px;letter-spacing:-.045em;margin-bottom:18px}\r
  .foot .sub{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:13px;letter-spacing:.22em;color:#c9d4cc;line-height:1.7}\r
  .ww{margin-top:36px}\r
\r
  .grain{\r
    position:absolute;inset:0;pointer-events:none;z-index:8;opacity:.045;mix-blend-mode:overlay;\r
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");\r
  }\r
</style>\r
</head>\r
<body>\r
<div id="stage">\r
  <svg width="0" height="0" style="position:absolute">\r
    <defs>\r
      <g id="i3">\r
        <path d="M3 3.2h18.5a1.6 1.6 0 0 1 0 3.2H6.4v4.2h13.2a1.6 1.6 0 0 1 0 3.2H6.4v4.2h15.1a1.6 1.6 0 0 1 0 3.2H3.2A1.6 1.6 0 0 1 1.6 19V4.8A1.6 1.6 0 0 1 3.2 3.2Z" fill="currentColor"/>\r
      </g>\r
      <g id="iP">\r
        <circle cx="12" cy="12" r="10.2" fill="none" stroke="currentColor" stroke-width="1.6"/>\r
        <text x="12" y="16.2" text-anchor="middle" font-size="12" font-weight="700" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" fill="currentColor">P</text>\r
      </g>\r
      <g id="iG">\r
        <circle cx="12" cy="12" r="10.2" fill="none" stroke="currentColor" stroke-width="1.5"/>\r
        <ellipse cx="12" cy="12" rx="4.2" ry="10.2" fill="none" stroke="currentColor" stroke-width="1.3"/>\r
        <path d="M2 12h20M4.2 7.2h15.6M4.2 16.8h15.6" fill="none" stroke="currentColor" stroke-width="1.2"/>\r
      </g>\r
      <g id="i1">\r
        <circle cx="12" cy="12" r="10.4" fill="currentColor"/>\r
        <text x="12" y="16.4" text-anchor="middle" font-size="12" font-weight="800" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" fill="#000">1</text>\r
      </g>\r
    </defs>\r
  </svg>\r
\r
  <section class="scene" id="s1">\r
    <canvas id="viz" width="1080" height="1350"></canvas>\r
    <div class="overlay">\r
      <div class="sr" id="sr1">\r
        <span class="word">supreme radio</span>\r
        <span class="icons">\r
          <svg width="22" height="22" viewBox="0 0 24 24"><use href="#i3"/></svg>\r
          <svg width="22" height="22" viewBox="0 0 24 24"><use href="#iP"/></svg>\r
          <svg width="22" height="22" viewBox="0 0 24 24"><use href="#iG"/></svg>\r
          <svg width="22" height="22" viewBox="0 0 24 24"><use href="#i1"/></svg>\r
        </span>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <section class="scene" id="s2">\r
    <div id="reelWrap">\r
      <svg id="reel" viewBox="-430 -430 860 860">\r
        <defs>\r
          <mask id="rmask">\r
            <circle r="418" fill="#fff"/>\r
            <circle r="82" fill="#000"/>\r
            <g id="win">\r
              <path fill="#000" d="M-48 -148\r
                C -48 -168 -28 -176 0 -176\r
                C 28 -176 48 -168 48 -148\r
                L 70 -312\r
                C 70 -342 38 -358 0 -358\r
                C -38 -358 -70 -342 -70 -312 Z"/>\r
            </g>\r
            <use href="#win" transform="rotate(120)"/>\r
            <use href="#win" transform="rotate(240)"/>\r
            <circle cx="0" cy="-178" r="10" fill="#000"/>\r
            <circle cx="154" cy="89" r="10" fill="#000"/>\r
            <circle cx="-154" cy="89" r="10" fill="#000"/>\r
          </mask>\r
        </defs>\r
        <circle r="418" fill="#E3EDE5" mask="url(#rmask)"/>\r
        <g fill="#000">\r
          <rect x="-9" y="-98" width="18" height="16" rx="3"/>\r
          <rect x="-9" y="-98" width="18" height="16" rx="3" transform="rotate(120)"/>\r
          <rect x="-9" y="-98" width="18" height="16" rx="3" transform="rotate(240)"/>\r
        </g>\r
        <g fill="#000" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" text-anchor="middle">\r
          <g transform="translate(0,-250)">\r
            <g fill="none" stroke="#000" stroke-width="1.6">\r
              <circle r="22"/>\r
              <circle cx="16" r="22"/>\r
            </g>\r
            <text y="5" font-size="9" font-weight="800" fill="#000">BPM</text>\r
            <text y="38" font-size="8" font-weight="700" letter-spacing="1.6">WORLDWIDE</text>\r
            <text y="78" font-size="28" font-weight="800" letter-spacing="-1.2">supreme radio</text>\r
            <text y="102" font-size="9" font-weight="500">©2023 bpm supreme</text>\r
            <text y="124" font-size="13" font-weight="700" fill="#EA3927" font-family="Hiragino Sans, Yu Gothic, sans-serif">毎週の音楽</text>\r
          </g>\r
          <g transform="translate(-210,210)" text-anchor="start">\r
            <text font-size="11" font-weight="500">Catalogue No.</text>\r
            <text y="22" font-size="15" font-weight="800">℗BPM154—LP2023</text>\r
            <g transform="translate(0,42)" fill="#EA3927">\r
              <use href="#i3" transform="scale(.9)"/>\r
              <use href="#iP" transform="translate(28,0) scale(.9)"/>\r
              <use href="#iG" transform="translate(56,0) scale(.9)"/>\r
              <use href="#i1" transform="translate(84,0) scale(.9)"/>\r
            </g>\r
          </g>\r
          <g transform="translate(168,188)" text-anchor="start">\r
            <g fill="#000" transform="scale(1.35)"><use href="#i3"/></g>\r
            <text y="48" font-size="12" font-weight="500">Episode No.</text>\r
            <text y="108" font-size="72" font-weight="800" letter-spacing="-2">154</text>\r
          </g>\r
        </g>\r
      </svg>\r
    </div>\r
  </section>\r
\r
  <section class="scene" id="s3">\r
    <div class="lock" id="lock">\r
      <div class="top-icons">\r
        <svg width="26" height="26" viewBox="0 0 24 24"><use href="#i3"/></svg>\r
        <svg width="26" height="26" viewBox="0 0 24 24"><use href="#iP"/></svg>\r
        <svg width="26" height="26" viewBox="0 0 24 24"><use href="#iG"/></svg>\r
        <svg width="26" height="26" viewBox="0 0 24 24"><use href="#i1"/></svg>\r
      </div>\r
      <div class="cat">CATALOGUE SR/1.0</div>\r
      <div class="bpm">BPM<sup>®</sup></div>\r
      <div class="meta">HERE FOR THE MUSIC.<br>LOS ANGELES, CALIFORNIA<br>WWW.BPMMUSIC.IO<br>WORLDWIDE © 2023<br>MADE IN USA</div>\r
      <div class="marks">\r
        <svg width="120" height="78" viewBox="0 0 120 78">\r
          <g fill="none" stroke="#E3EDE5" stroke-width="1.7">\r
            <circle cx="48" cy="28" r="26"/>\r
            <circle cx="72" cy="28" r="26"/>\r
            <ellipse cx="60" cy="28" rx="10" ry="26"/>\r
          </g>\r
          <text x="60" y="32" text-anchor="middle" fill="#E3EDE5" font-size="11" font-weight="800" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">BPM</text>\r
          <text x="60" y="72" text-anchor="middle" fill="#E3EDE5" font-size="9" font-weight="700" letter-spacing="2.2" font-family="ui-monospace, Menlo, monospace">WORLDWIDE</text>\r
        </svg>\r
        <svg width="44" height="44" viewBox="0 0 24 24"><use href="#i3"/></svg>\r
        <svg width="148" height="64" viewBox="0 0 148 64">\r
          <rect x="1" y="1" width="146" height="50" rx="6" fill="none" stroke="#E3EDE5" stroke-width="1.6"/>\r
          <g transform="translate(10,8)" fill="#E3EDE5"><use href="#i3"/></g>\r
          <g transform="translate(38,8)" fill="#E3EDE5"><use href="#iP"/></g>\r
          <g transform="translate(108,6)" fill="#E3EDE5" stroke="#E3EDE5"><use href="#iG"/></g>\r
          <rect x="10" y="34" width="72" height="14" rx="2" fill="#E3EDE5"/>\r
          <text x="46" y="45" text-anchor="middle" font-size="9" font-weight="700" fill="#000" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">bpm radio</text>\r
          <text x="142" y="12" font-size="10" fill="#E3EDE5">®</text>\r
        </svg>\r
      </div>\r
      <div class="jp">毎週の音楽</div>\r
    </div>\r
  </section>\r
\r
  <section class="scene" id="s4">\r
    <div class="venn-wrap">\r
      <div class="top-icons" style="display:flex;gap:18px;margin-bottom:28px">\r
        <svg width="24" height="24" viewBox="0 0 24 24"><use href="#i3"/></svg>\r
        <svg width="24" height="24" viewBox="0 0 24 24"><use href="#iP"/></svg>\r
        <svg width="24" height="24" viewBox="0 0 24 24"><use href="#iG"/></svg>\r
        <svg width="24" height="24" viewBox="0 0 24 24"><use href="#i1"/></svg>\r
      </div>\r
      <div class="venn">\r
        <div class="ring l" id="ringL"></div>\r
        <div class="ring r" id="ringR"></div>\r
        <div class="letters" id="bpmLetters"><span>B</span><span>P</span><span>M</span></div>\r
      </div>\r
      <div class="foot">\r
        <div class="sr2" id="sr2">supreme radio</div>\r
        <div class="sub">ANALOGOUS SOUNDS<br>SR/1.0</div>\r
        <svg class="ww" width="110" height="70" viewBox="0 0 120 78">\r
          <g fill="none" stroke="#E3EDE5" stroke-width="1.7">\r
            <circle cx="48" cy="28" r="26"/>\r
            <circle cx="72" cy="28" r="26"/>\r
            <ellipse cx="60" cy="28" rx="10" ry="26"/>\r
          </g>\r
          <text x="60" y="32" text-anchor="middle" fill="#E3EDE5" font-size="11" font-weight="800" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">BPM</text>\r
          <text x="60" y="72" text-anchor="middle" fill="#E3EDE5" font-size="9" font-weight="700" letter-spacing="2.2" font-family="ui-monospace, Menlo, monospace">WORLDWIDE</text>\r
        </svg>\r
      </div>\r
    </div>\r
  </section>\r
  <div class="grain"></div>\r
</div>\r
<script>\r
(function(){\r
  var DUR = 20;\r
  var HOLD = 4.7;\r
  var FADE = 0.3;\r
  var stage = document.getElementById("stage");\r
  var scenes = [document.getElementById("s1"), document.getElementById("s2"), document.getElementById("s3"), document.getElementById("s4")];\r
  var canvas = document.getElementById("viz");\r
  var ctx = canvas.getContext("2d");\r
  var reel = document.getElementById("reel");\r
  var lock = document.getElementById("lock");\r
  var ringL = document.getElementById("ringL");\r
  var ringR = document.getElementById("ringR");\r
  var letters = document.getElementById("bpmLetters");\r
  var sr1 = document.getElementById("sr1");\r
  var sr2 = document.getElementById("sr2");\r
\r
  function sat(x){ return x<0?0:x>1?1:x; }\r
  function lerp(a,b,t){ return a+(b-a)*t; }\r
  function easeOut(t){ t=sat(t); return 1-Math.pow(1-t,3); }\r
  function easeInOut(t){ t=sat(t); return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; }\r
  function backOut(t){ t=sat(t); var c1=1.70158,c3=c1+1; return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2); }\r
\r
  function fit(){\r
    var s = Math.min(innerWidth/1080, innerHeight/1350);\r
    stage.style.transform = "translate(-50%,-50%) scale("+s+")";\r
  }\r
\r
  function drawViz(t){\r
    var w=1080,h=1350;\r
    ctx.clearRect(0,0,w,h);\r
    ctx.fillStyle="#000";\r
    ctx.fillRect(0,0,w,h);\r
    var cx=540, cy=675, r=156, gap=148;\r
    drawBars(cx-gap, cy, r, t, false);\r
    drawBars(cx+gap, cy, r, t+1.7, true);\r
  }\r
\r
  function drawBars(cx, cy, r, t, inverse){\r
    var n = inverse ? 16 : 22;\r
    var pitch = (r*2) / n;\r
    ctx.save();\r
    ctx.beginPath();\r
    ctx.arc(cx, cy, r, 0, Math.PI*2);\r
    ctx.clip();\r
    if (inverse){\r
      ctx.fillStyle="#EA3927";\r
      ctx.fill();\r
      ctx.globalCompositeOperation="destination-out";\r
      ctx.fillStyle="#000";\r
    } else {\r
      ctx.fillStyle="#EA3927";\r
    }\r
    for (var i=0;i<n;i++){\r
      var x = -r + (i+0.5)*pitch;\r
      var maxH = Math.sqrt(Math.max(0, r*r - x*x)) * 2;\r
      if (maxH < 6) continue;\r
      var pulse = 0.78 + 0.22*Math.sin(t*6.4 + i*0.62)*Math.sin(t*2.4 + i*0.17);\r
      var hh = inverse ? maxH : maxH;\r
      var bw = (inverse ? pitch*0.38 : pitch*0.62) * (inverse ? 1 : pulse);\r
      var px = cx + x - bw/2;\r
      var py = cy - hh/2;\r
      roundRect(px, py, Math.max(2,bw), hh, Math.min(bw, hh)*0.45);\r
      ctx.fill();\r
    }\r
    ctx.restore();\r
    ctx.globalCompositeOperation="source-over";\r
  }\r
\r
  function roundRect(x,y,w,h,r){\r
    r=Math.min(r,w/2,h/2);\r
    ctx.beginPath();\r
    ctx.moveTo(x+r,y);\r
    ctx.arcTo(x+w,y,x+w,y+h,r);\r
    ctx.arcTo(x+w,y+h,x,y+h,r);\r
    ctx.arcTo(x,y+h,x,y,r);\r
    ctx.arcTo(x,y,x+w,y,r);\r
    ctx.closePath();\r
  }\r
\r
  function sceneAt(t){\r
    var slot = HOLD + FADE;\r
    var i = Math.floor(t / slot) % 4;\r
    var local = t - i*slot;\r
    var fadeOut = sat((local - HOLD)/FADE);\r
    var fadeIn = local < FADE ? sat(local/FADE) : 1;\r
    return {i:i, local:local, fadeIn:fadeIn, fadeOut:fadeOut, op: fadeIn*(1-fadeOut)};\r
  }\r
\r
  function apply(t){\r
    t = ((t % DUR)+DUR)%DUR;\r
    var s = sceneAt(t);\r
    for (var k=0;k<4;k++){\r
      scenes[k].style.opacity = k===s.i ? String(s.op) : "0";\r
      scenes[k].classList.toggle("on", k===s.i && s.op>0.02);\r
    }\r
    var lt = s.local;\r
\r
    if (s.i===0){\r
      drawViz(t);\r
      var p = easeOut(sat(lt/0.7));\r
      sr1.style.opacity = String(p);\r
      sr1.style.letterSpacing = lerp(0.18, -0.045, p) + "em";\r
    }\r
    if (s.i===1){\r
      reel.style.transform = "rotate(" + (lt*36) + "deg)";\r
    }\r
    if (s.i===2){\r
      var kids = lock.children;\r
      for (var k=0;k<kids.length;k++){\r
        var u = easeOut(sat((lt - k*0.09)/0.45));\r
        kids[k].style.opacity = String(u);\r
        kids[k].style.transform = "translateY(" + ((1-u)*14) + "px)";\r
      }\r
    }\r
    if (s.i===3){\r
      var u = easeInOut(sat(lt/0.9));\r
      ringL.style.transform = "translateX(" + lerp(-70,0,u) + "px)";\r
      ringR.style.transform = "translateX(" + lerp(70,0,u) + "px)";\r
      var lp = backOut(sat((lt-0.45)/0.5));\r
      letters.style.opacity = String(lp);\r
      letters.style.transform = "scale(" + lerp(0.72,1,lp) + ")";\r
      var tp = easeOut(sat((lt-0.7)/0.5));\r
      sr2.style.opacity = String(tp);\r
      sr2.style.letterSpacing = lerp(0.22, -0.045, tp) + "em";\r
    }\r
  }\r
\r
  var tNow=0, playing=true, t0=performance.now();\r
  var params=new URLSearchParams(location.search);\r
  if (params.has("t")){ tNow=parseFloat(params.get("t"))||0; playing=false; }\r
  if (matchMedia("(prefers-reduced-motion: reduce)").matches){ playing=false; tNow=16.2; }\r
\r
  function frame(now){\r
    if (playing && !document.hidden){\r
      tNow = ((now-t0)/1000) % DUR;\r
      apply(tNow);\r
    }\r
    requestAnimationFrame(frame);\r
  }\r
  window.addEventListener("resize", fit);\r
  document.addEventListener("visibilitychange", function(){\r
    if (!document.hidden && playing) t0=performance.now()-tNow*1000;\r
  });\r
  fit(); apply(tNow); requestAnimationFrame(frame);\r
\r
  window.__DUR = DUR;\r
  window.__seek = function(t){ tNow=((t%DUR)+DUR)%DUR; playing=false; apply(tNow); };\r
  window.__play = function(){ t0=performance.now()-tNow*1000; playing=true; };\r
  window.__pause = function(){ playing=false; };\r
  window.__time = function(){ return tNow; };\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,W=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Component Preview</title>\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
  <style>\r
    html, body {\r
      height: 100%;\r
      margin: 0;\r
      padding: 0;\r
    }\r
    body {\r
      height: 100%;\r
      overflow: auto;\r
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\r
      background: #000000;\r
      color: #ffffff;\r
    }\r
    .component-wrapper {\r
      width: 100%;\r
      height: 100%;\r
      padding: 0;\r
      box-sizing: border-box;\r
      overflow: auto;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="component-wrapper">\r
    <html><head></head><body><div style="\r
  display: flex;\r
  justify-content: center;\r
  align-items: center;\r
  height: 100vh;\r
  background-color: #000; /* optional, just for visibility */\r
"><a href="#" class="btn-wrapper" style="--dot-size: 8px; --line-weight: 1px; --line-distance: 0.8rem 1rem; --animation-speed: 0.35s; --dot-color: #fffa; --line-color: #fffa; --grid-color: #fff3; position: relative; display: inline-flex; justify-content: center; align-items: center; width: auto; height: auto; padding: var(--line-distance); background-color: rgba(0, 0, 0, 0); user-select: none">\r
  <style>\r
    .btn-wrapper::after {\r
      content: "";\r
      position: absolute;\r
      top: 0;\r
      left: 0;\r
      width: 100%;\r
      height: 100%;\r
      border-radius: inherit;\r
      pointer-events: none;\r
      background-color: #0000;\r
      background-image: repeating-linear-gradient(45deg, var(--grid-color) 0 1px, transparent 2px 5px);\r
      opacity: 0;\r
      z-index: -1;\r
    }\r
\r
    .btn-wrapper:has(.btn:hover)::after {\r
      animation: opacity-anim calc(var(--animation-speed) * 4) ease-in-out forwards;\r
    }\r
\r
    @keyframes opacity-anim {\r
      80% {\r
        opacity: 0;\r
      }\r
\r
      100% {\r
        opacity: 1;\r
      }\r
    }\r
\r
    .btn-wrapper .btn {\r
      position: relative;\r
      display: flex;\r
      justify-content: center;\r
      align-items: center;\r
      padding: 0.8rem 1.25rem;\r
      background-color: #fff0;\r
      border: 1px solid var(--grid-color);\r
      color: #fffd;\r
      font-family: "Inter", sans-serif;\r
      letter-spacing: -0.01em;\r
      font-size: 1rem;\r
      font-weight: 600;\r
      text-transform: capitalize;\r
      border-radius: 6px;\r
      cursor: pointer;\r
      transition: transform .2s ease-in-out, letter-spacing .2s ease-in-out;\r
    }\r
\r
    .btn-wrapper .btn:hover {\r
      background-color: #25358b;\r
      color: #fff;\r
      transform: scale(1.05);\r
      letter-spacing: .06em;\r
    }\r
\r
    .btn-wrapper .btn:active {\r
      background-color: #25358b;\r
      transform: scale(.98);\r
      letter-spacing: .02em;\r
    }\r
\r
    .btn-wrapper .btn-svg {\r
      margin-left: .5rem;\r
      height: 24px;\r
      stroke-width: 1;\r
      stroke-linecap: round;\r
      stroke-linejoin: round;\r
      stroke: #fff4;\r
      fill: #fff2;\r
      transition: all .2s ease-in-out;\r
    }\r
\r
    .btn-wrapper .btn:hover .btn-svg {\r
      stroke: #fffa;\r
      fill: #fff3;\r
    }\r
\r
    .btn-wrapper .dot {\r
      position: absolute;\r
      width: var(--dot-size);\r
      aspect-ratio: 1;\r
      border-radius: 2px;\r
      background-color: var(--dot-color);\r
      transition: all .3s ease-in-out;\r
      opacity: 0;\r
    }\r
\r
    .btn-wrapper:has(.btn:hover) .dot.top.left {\r
      top: 50%;\r
      left: 20%;\r
      animation: move-top-left var(--animation-speed) ease-in-out forwards;\r
    }\r
\r
    @keyframes move-top-left {\r
      90% {\r
        opacity: .6;\r
      }\r
\r
      100% {\r
        top: calc(var(--dot-size) * -0.5);\r
        left: calc(var(--dot-size) * -0.5);\r
        opacity: 1;\r
      }\r
    }\r
\r
    .btn-wrapper:has(.btn:hover) .dot.top.right {\r
      top: 50%;\r
      right: 20%;\r
      animation: move-top-right var(--animation-speed) ease-in-out forwards;\r
      animation-delay: calc(var(--animation-speed)*.6);\r
    }\r
\r
    @keyframes move-top-right {\r
      80% {\r
        opacity: .6;\r
      }\r
\r
      100% {\r
        top: calc(var(--dot-size) * -0.5);\r
        right: calc(var(--dot-size) * -0.5);\r
        opacity: 1;\r
      }\r
    }\r
\r
    .btn-wrapper:has(.btn:hover) .dot.bottom.right {\r
      bottom: 50%;\r
      right: 20%;\r
      animation: move-bottom-right var(--animation-speed) ease-in-out forwards;\r
      animation-delay: calc(var(--animation-speed)*1.2);\r
    }\r
\r
    @keyframes move-bottom-right {\r
      80% {\r
        opacity: .6;\r
      }\r
\r
      100% {\r
        bottom: calc(var(--dot-size) * -0.5);\r
        right: calc(var(--dot-size) * -0.5);\r
        opacity: 1;\r
      }\r
    }\r
\r
    .btn-wrapper:has(.btn:hover) .dot.bottom.left {\r
      bottom: 50%;\r
      left: 20%;\r
      animation: move-bottom-left var(--animation-speed) ease-in-out forwards;\r
      animation-delay: calc(var(--animation-speed)*1.8);\r
    }\r
\r
    @keyframes move-bottom-left {\r
      80% {\r
        opacity: .6;\r
      }\r
\r
      100% {\r
        bottom: calc(var(--dot-size) * -0.5);\r
        left: calc(var(--dot-size) * -0.5);\r
        opacity: 1;\r
      }\r
    }\r
\r
    .btn-wrapper .line {\r
      position: absolute;\r
      transition: all .3s ease-in-out;\r
    }\r
\r
    .btn-wrapper .line.horizontal {\r
      height: var(--line-weight);\r
      width: 100%;\r
      background-image: repeating-linear-gradient(90deg, #0000 0 calc(var(--line-weight)*2), var(--line-color) calc(var(--line-weight)*2) calc(var(--line-weight)*4));\r
    }\r
\r
    .btn-wrapper .line.top {\r
      top: calc(var(--line-weight)*-0.5);\r
      transform-origin: top left;\r
      transform: rotate(5deg) scaleX(0);\r
    }\r
\r
    .btn-wrapper:has(.btn:hover) .line.top {\r
      animation: draw-top var(--animation-speed) ease-in-out forwards;\r
      animation-delay: calc(var(--animation-speed)*.8);\r
    }\r
\r
    @keyframes draw-top {\r
      100% {\r
        transform: rotate(0deg) scaleX(1);\r
      }\r
    }\r
\r
    .btn-wrapper .line.bottom {\r
      bottom: calc(var(--line-weight)*-0.5);\r
      transform-origin: bottom right;\r
      transform: rotate(5deg) scaleX(0);\r
    }\r
\r
    .btn-wrapper:has(.btn:hover) .line.bottom {\r
      animation: draw-bottom var(--animation-speed) ease-in-out forwards;\r
      animation-delay: calc(var(--animation-speed)*2);\r
    }\r
\r
    @keyframes draw-bottom {\r
      100% {\r
        transform: rotate(0deg) scaleX(1);\r
      }\r
    }\r
\r
    .btn-wrapper .line.vertical {\r
      width: var(--line-weight);\r
      height: 100%;\r
      background-image: repeating-linear-gradient(0deg, #0000 0 calc(var(--line-weight)*2), var(--line-color) calc(var(--line-weight)*2) calc(var(--line-weight)*4));\r
    }\r
\r
    .btn-wrapper .line.left {\r
      left: calc(var(--line-weight)*-0.5);\r
      transform-origin: bottom left;\r
      transform: rotate(0deg) scaleY(0);\r
    }\r
\r
    .btn-wrapper:has(.btn:hover) .line.left {\r
      animation: draw-left var(--animation-speed) ease-in-out forwards;\r
      animation-delay: calc(var(--animation-speed)*2.4);\r
    }\r
\r
    @keyframes draw-left {\r
      100% {\r
        transform: rotate(0deg) scaleY(1);\r
      }\r
    }\r
\r
    .btn-wrapper .line.right {\r
      right: calc(var(--line-weight)*-0.5);\r
      transform-origin: top right;\r
      transform: rotate(5deg) scaleY(0);\r
    }\r
\r
    .btn-wrapper:has(.btn:hover) .line.right {\r
      animation: draw-right var(--animation-speed) ease-in-out forwards;\r
      animation-delay: calc(var(--animation-speed)*1.4);\r
    }\r
\r
    @keyframes draw-right {\r
      100% {\r
        transform: rotate(0deg) scaleY(1);\r
      }\r
    }\r
  </style>\r
\r
  <div class="line horizontal top"></div>\r
  <div class="line vertical right"></div>\r
  <div class="line horizontal bottom"></div>\r
  <div class="line vertical left"></div>\r
\r
  <div class="dot top left"></div>\r
  <div class="dot top right"></div>\r
  <div class="dot bottom right"></div>\r
  <div class="dot bottom left"></div>\r
\r
  <button class="btn bg-[#ffffff]">\r
            <span class="btn-text">Start Creating</span>\r
            <svg class="btn-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">\r
              <path d="M17.6744 11.4075L15.7691 17.1233C15.7072 17.309 15.5586 17.4529 15.3709 17.5087L3.69348 20.9803C3.22819 21.1186 2.79978 20.676 2.95328 20.2155L6.74467 8.84131C6.79981 8.67588 6.92419 8.54263 7.08543 8.47624L12.472 6.25822C12.696 6.166 12.9535 6.21749 13.1248 6.38876L17.5294 10.7935C17.6901 10.9542 17.7463 11.1919 17.6744 11.4075Z" class=""></path>\r
              <path d="M3.2959 20.6016L9.65986 14.2376" class=""></path>\r
              <path d="M17.7917 11.0557L20.6202 8.22724C21.4012 7.44619 21.4012 6.17986 20.6202 5.39881L18.4989 3.27749C17.7178 2.49645 16.4515 2.49645 15.6704 3.27749L12.842 6.10592" class=""></path>\r
              <path d="M11.7814 12.1163C11.1956 11.5305 10.2458 11.5305 9.66004 12.1163C9.07426 12.7021 9.07426 13.6519 9.66004 14.2376C10.2458 14.8234 11.1956 14.8234 11.7814 14.2376C12.3671 13.6519 12.3671 12.7021 11.7814 12.1163Z" class=""></path>\r
            </svg>\r
          </button>\r
</a></div></body></html>\r
  </div>\r
  \r
    <script>\r
      (function() {\r
        function checkAndCenter() {\r
          // Use double requestAnimationFrame to ensure DOM is fully painted and layout is stable\r
          requestAnimationFrame(function() {\r
            requestAnimationFrame(function() {\r
              const wrapper = document.querySelector('.component-wrapper');\r
              if (!wrapper) return;\r
              \r
              // Get all child elements\r
              const children = Array.from(wrapper.children);\r
              if (children.length === 0) return;\r
              \r
              // Temporarily override wrapper styles to shrink-wrap for measurement\r
              // Set inline styles to shrink-wrap (inline styles override CSS)\r
              wrapper.style.display = 'inline-block';\r
              wrapper.style.width = 'auto';\r
              wrapper.style.height = 'auto';\r
              wrapper.style.overflow = 'visible';\r
              wrapper.style.boxSizing = 'content-box';\r
              \r
              // Force multiple reflows to ensure styles are fully applied\r
              void wrapper.offsetHeight;\r
              void wrapper.offsetWidth;\r
              void wrapper.offsetHeight;\r
              \r
              // Measure the wrapper's content size\r
              const contentWidth = wrapper.offsetWidth;\r
              const contentHeight = wrapper.offsetHeight;\r
              \r
              // Restore original styles by removing inline styles we added\r
              wrapper.style.removeProperty('display');\r
              wrapper.style.removeProperty('width');\r
              wrapper.style.removeProperty('height');\r
              wrapper.style.removeProperty('overflow');\r
              wrapper.style.removeProperty('box-sizing');\r
              \r
              // If content is less than 500x500, center it\r
              if (contentWidth > 0 && contentHeight > 0 && contentWidth < 500 && contentHeight < 500) {\r
                wrapper.style.display = 'flex';\r
                wrapper.style.alignItems = 'center';\r
                wrapper.style.justifyContent = 'center';\r
              }\r
            });\r
          });\r
        }\r
        \r
        // Check immediately and after delays to ensure content is rendered and styled\r
        function runChecks() {\r
          checkAndCenter();\r
          setTimeout(checkAndCenter, 50);\r
          setTimeout(checkAndCenter, 150);\r
          setTimeout(checkAndCenter, 300);\r
          setTimeout(checkAndCenter, 500);\r
          setTimeout(checkAndCenter, 1000);\r
        }\r
        \r
        if (document.readyState === 'loading') {\r
          document.addEventListener('DOMContentLoaded', runChecks);\r
        } else {\r
          runChecks();\r
        }\r
        \r
        // Also check when images or other resources load\r
        window.addEventListener('load', () => {\r
          setTimeout(checkAndCenter, 100);\r
          setTimeout(checkAndCenter, 300);\r
        });\r
        \r
        // Use ResizeObserver to detect size changes\r
        if (window.ResizeObserver) {\r
          setTimeout(() => {\r
            const wrapper = document.querySelector('.component-wrapper');\r
            if (wrapper) {\r
              const observer = new ResizeObserver(() => {\r
                setTimeout(checkAndCenter, 50);\r
              });\r
              observer.observe(wrapper);\r
            }\r
          }, 500);\r
        }\r
      })();\r
    <\/script>\r
  \r
</body>\r
</html>\r
`,G=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\r
<title>Creator Studio — Keynote Motion Study</title>\r
<meta name="description" content="Self-contained 30-second keynote-style motion study: twenty-one beats of kinetic type, device mockups and app props on black.">\r
<style>\r
  :root{\r
    --ink:#f5f5f7;\r
    --font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","Helvetica Neue",Helvetica,Arial,sans-serif;\r
  }\r
  *{box-sizing:border-box;margin:0;padding:0}\r
  html,body{height:100%;overflow:hidden;background:#000}\r
  body{display:grid;place-items:center;font-family:var(--font);color:var(--ink)}\r
  .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\r
  #stage{position:relative;width:min(100vw,177.78vh);aspect-ratio:16/9;overflow:hidden;background:#000}\r
  #comp{position:absolute;left:50%;top:50%;width:1280px;height:720px;margin:-360px 0 0 -640px;transform-origin:50% 50%}\r
  .scene{position:absolute;inset:0;display:none}\r
  .scene.on{display:block}\r
\r
  /* ---------- type ---------- */\r
  .line{position:absolute;inset:0;pointer-events:none}\r
  .tx{position:absolute;left:0;right:0;top:50%;text-align:center;white-space:nowrap;\r
      font-weight:600;letter-spacing:-.012em;line-height:1;transform:translateY(-50%);\r
      will-change:transform,opacity,filter}\r
  .tx span{display:inline-block;will-change:transform,opacity,filter}\r
  #ruler{position:absolute;left:-9999px;top:0;visibility:hidden;white-space:pre;\r
         font-weight:600;letter-spacing:-.012em;line-height:1;font-size:100px}\r
\r
  .mark{display:inline-block;vertical-align:-.07em;margin-right:.14em}\r
  .mark svg{display:block;width:.8em;height:.8em}\r
\r
  /* ---------- window wall ---------- */\r
  .win{position:absolute;border-radius:10px;overflow:hidden;background:#0b0b0f;\r
       box-shadow:0 22px 54px rgba(0,0,0,.72);will-change:transform,opacity}\r
  .win:after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.34);pointer-events:none}\r
  .win .pane{position:absolute;left:7%;right:7%;top:14%;bottom:12%;border-radius:4px;overflow:hidden}\r
  .win .bar{height:15px;background:#26262b;display:flex;align-items:center;gap:4px;padding:0 6px}\r
  .win .bar i{width:5px;height:5px;border-radius:50%;background:#4a4a52;display:block}\r
  .win .body{position:absolute;left:0;right:0;top:15px;bottom:0}\r
  .win .side{position:absolute;left:0;top:0;bottom:0;width:21%;background:#1b1b20}\r
  .win .side u{display:block;height:6px;margin:6px 5px;border-radius:2px;background:#31313a}\r
  .win .strip{position:absolute;left:0;right:0;bottom:0;background:#131318}\r
  .win .strip u{position:absolute;bottom:5px;border-radius:2px}\r
  .win .bars{position:absolute;left:26%;right:7%;bottom:13%;top:18%;display:flex;align-items:flex-end;gap:6%}\r
  .win .bars u{flex:1;border-radius:1px}\r
  .win .txt{position:absolute;left:8%;right:8%;top:12%}\r
  .win .txt u{display:block;height:5px;border-radius:2px;background:#3c3c46;margin-bottom:7px}\r
  .win .tiles{position:absolute;inset:6%;display:grid;grid-template-columns:repeat(4,1fr);gap:4px}\r
  .win .tiles u{border-radius:2px}\r
\r
  /* ---------- dock ---------- */\r
  #dockBar{position:absolute;left:125px;top:306px;width:1025px;height:106px;border-radius:26px;\r
           background:rgba(36,36,42,.74);border:1px solid rgba(255,255,255,.07);\r
           transform-origin:50% 50%;will-change:transform,opacity}\r
  .ico{position:absolute;width:65px;height:65px;border-radius:16px;\r
       background:linear-gradient(180deg,#3a3a43,#1d1d24);border:1px solid rgba(255,255,255,.13);\r
       box-shadow:inset 0 1px 0 rgba(255,255,255,.14);\r
       display:grid;place-items:center;will-change:transform,opacity}\r
  .ico svg{width:58px;height:58px;display:block;filter:saturate(1.15)}\r
\r
  /* ---------- audio tracks ---------- */\r
  .track{position:absolute;left:340px;width:600px;border-radius:11px;overflow:hidden;\r
         transform-origin:50% 100%;will-change:transform,opacity}\r
  .track b{position:absolute;left:9px;top:5px;font-size:11px;font-weight:500;letter-spacing:.02em;color:rgba(255,255,255,.95)}\r
  .track .art{position:absolute;left:0;right:0;top:19px;bottom:0}\r
  .track .art u{position:absolute;background:rgba(255,255,255,.9);border-radius:1px}\r
\r
  /* ---------- devices ---------- */\r
  .mac{position:absolute;left:50%;top:123px;width:648px;margin-left:-324px;will-change:transform,opacity}\r
  .mac .lid{position:relative;border:10px solid #1b1b1f;border-radius:20px;background:#000;\r
            box-shadow:0 0 0 1px #3d3d44,0 34px 70px rgba(0,0,0,.75)}\r
  .mac .scr{position:relative;width:100%;padding-top:64%;overflow:hidden;border-radius:9px;background:#000}\r
  .mac .notch{position:absolute;left:50%;top:-8px;width:78px;height:8px;margin-left:-39px;background:#1b1b1f;border-radius:0 0 6px 6px}\r
  .mac .base{position:relative;left:50%;width:746px;height:15px;margin-left:-373px;border-radius:0 0 14px 14px;\r
             background:linear-gradient(180deg,#2c2c33,#0d0d10);box-shadow:0 8px 22px rgba(0,0,0,.75)}\r
  .mac .base:after{content:"";position:absolute;left:50%;bottom:0;width:96px;height:5px;margin-left:-48px;\r
                   border-radius:0 0 5px 5px;background:#3a3a42}\r
  .pad{position:absolute;left:50%;top:157px;width:557px;margin-left:-278.5px;padding:12px;border-radius:26px;\r
       background:linear-gradient(160deg,#63676f,#2b2d33);box-shadow:0 30px 70px rgba(0,0,0,.75);\r
       transform-origin:50% 46%;will-change:transform,opacity}\r
  .pad .scr{position:relative;width:100%;padding-top:73.5%;overflow:hidden;border-radius:15px;background:#000}\r
  .scrIn{position:absolute;inset:0}\r
\r
  .grad{position:absolute;inset:0}\r
  .grad b{position:absolute;border-radius:50%;display:block}\r
  .canvasType{position:absolute;inset:0;font-weight:600;letter-spacing:-.022em;line-height:.94}\r
  .canvasType div{position:absolute;white-space:nowrap;will-change:transform,opacity}\r
\r
  .tbox{position:absolute;border:1px solid rgba(255,255,255,.55);will-change:transform,opacity}\r
  .tbox i{position:absolute;width:6px;height:6px;background:#fff;border:1px solid #75757c}\r
  .tbox i:nth-child(1){left:-3px;top:-3px}.tbox i:nth-child(2){right:-3px;top:-3px}\r
  .tbox i:nth-child(3){left:-3px;bottom:-3px}.tbox i:nth-child(4){right:-3px;bottom:-3px}\r
  .tbox span{position:absolute;left:10px;top:50%;transform:translateY(-52%);font-weight:600;white-space:nowrap;letter-spacing:-.02em}\r
\r
  .palette{position:absolute;right:9px;top:9px;bottom:9px;width:28px;border-radius:14px;\r
           background:rgba(42,42,48,.9);display:flex;flex-direction:column;align-items:center;gap:9px;padding:9px 0}\r
  .palette u{display:block;width:11px;height:11px;border-radius:3px;background:#71717b}\r
  .guide{position:absolute;left:0;right:0;height:1px;background:#3ad462;opacity:.75}\r
  .hand{position:absolute;will-change:transform,opacity}\r
\r
  /* ---------- edit clip ---------- */\r
  #clip{position:absolute;border-radius:5px;overflow:hidden;background:#0e1430;\r
        border:2px solid #6a3af0;box-shadow:0 0 34px rgba(120,60,255,.75),inset 0 0 0 1px rgba(180,150,255,.4);\r
        will-change:transform,opacity}\r
  #clip .thumbs{position:absolute;left:0;right:0;top:0;height:74%;display:flex}\r
  #clip .thumbs u{flex:1;border-right:1px solid rgba(0,0,0,.4);position:relative;overflow:hidden;\r
                  background:linear-gradient(180deg,#8e9aa8 0%,#c3c9cf 42%,#6d757f 43%,#3c4249 100%)}\r
  #clip .thumbs u:after{content:"";position:absolute;left:34%;top:26%;width:32%;height:62%;border-radius:44% 44% 12% 12%;background:#14161c}\r
  #clip .wave{position:absolute;left:0;right:0;bottom:0;height:26%;background:#232a55;display:flex;align-items:flex-end;gap:1px;padding:0 2px}\r
  #clip .wave u{flex:1;background:rgba(190,200,255,.55);border-radius:1px 1px 0 0}\r
\r
  /* ---------- prompt ---------- */\r
  #daisyC{position:absolute;left:0;top:0}\r
  #liquid{filter:url(#goo);position:absolute;inset:0}\r
  #liquid .drop{position:absolute;border-radius:50%;background:#8ecfee}\r
  .gloss{position:absolute;left:0;right:0;top:50%;text-align:center;white-space:nowrap;\r
         font-weight:700;letter-spacing:-.02em;line-height:1;transform:translateY(-50%);\r
         color:transparent;background:linear-gradient(180deg,#ffffff 4%,#c8ebfb 32%,#5aa6cf 76%);\r
         -webkit-background-clip:text;background-clip:text;mix-blend-mode:screen}\r
\r
  /* ---------- props ---------- */\r
  .keys{position:absolute;left:351px;top:421px;width:580px;height:123px;display:flex;gap:6px;will-change:opacity}\r
  .keys u{flex:1;border-radius:9px;background:linear-gradient(180deg,#3c3c43,#26262c);\r
          box-shadow:inset 0 1px 0 rgba(255,255,255,.1)}\r
  .bin{position:absolute;left:531px;top:444px;width:219px;height:219px;will-change:transform,opacity}\r
  .bin .cup{position:absolute;left:0;right:0;top:12px;bottom:0;\r
    clip-path:polygon(5% 0,95% 0,83% 100%,17% 100%);\r
    background:linear-gradient(180deg,rgba(206,210,216,.9),rgba(228,232,238,.94) 34%,rgba(244,246,249,.98));\r
    border-radius:10px 10px 30px 30px}\r
  .bin .rim{position:absolute;left:0;right:0;top:0;height:36px;border-radius:16px/18px;\r
    background:linear-gradient(180deg,rgba(250,251,253,.98),rgba(198,203,212,.8));\r
    box-shadow:inset 0 -7px 12px rgba(255,255,255,.5)}\r
  .bin .hole{position:absolute;left:16px;right:16px;top:6px;height:22px;border-radius:14px/11px;\r
    background:linear-gradient(180deg,rgba(90,96,106,.9),rgba(150,156,166,.7))}\r
  .wad{position:absolute;width:46px;height:46px;will-change:transform,opacity}\r
  .frag{position:absolute;left:0;right:0;top:50%;text-align:center;white-space:nowrap;font-weight:600;\r
         letter-spacing:-.012em;line-height:1;color:#9b22f0;transform:translateY(-50%);\r
         text-shadow:0 0 34px rgba(150,40,255,.95),0 0 70px rgba(150,40,255,.5);will-change:transform,opacity}\r
  .cursor{position:absolute;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.9);\r
          background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.55),rgba(0,0,0,.5));will-change:transform,opacity}\r
  .glowdot{position:absolute;width:16px;height:16px;border-radius:50%;\r
           background:radial-gradient(circle,#ffe27a,#f0a020 55%,rgba(240,160,32,0) 72%);\r
           box-shadow:0 0 18px rgba(255,200,80,.9);will-change:transform,opacity}\r
  .appRow{position:absolute;left:0;right:0;text-align:center;white-space:nowrap;font-weight:600;\r
          letter-spacing:-.015em;line-height:1;will-change:transform,opacity}\r
  .appRow em{font-style:normal;display:inline-block;width:.92em;height:.92em;border-radius:.2em;\r
             vertical-align:-.16em;margin-right:.22em;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}\r
</style>\r
</head>\r
<body>\r
<p class="sr">A thirty-second keynote-style motion study on black. A chromatic wordmark assembles, a wall of creative app windows drifts past, then twenty short type beats follow — one subscription, endless creativity, a dock of apps, a three-track beat, editing a video, taking your design anywhere, and quick verbs from Prompt it to Share it — closing on a price, a scrolling list of app names, and the Creator Studio wordmark.</p>\r
<div id="stage">\r
  <div id="comp"></div>\r
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">\r
    <filter id="goo">\r
      <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="b"/>\r
      <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" result="g"/>\r
      <feComposite in="SourceGraphic" in2="g" operator="atop"/>\r
    </filter>\r
  </svg>\r
</div>\r
<span id="ruler" aria-hidden="true"></span>\r
<script>\r
(function(){\r
  "use strict";\r
  var DUR=30.122, W=1280, H=720;\r
  var comp=document.getElementById('comp'), stage=document.getElementById('stage'), ruler=document.getElementById('ruler');\r
\r
  /* ---------- math ---------- */\r
  var clamp=function(v,a,b){return v<a?a:(v>b?b:v)};\r
  var lerp=function(a,b,t){return a+(b-a)*t};\r
  var seg=function(t,a,b){return clamp((t-a)/(b-a||1e-6),0,1)};\r
  var smooth=function(t){return t*t*(3-2*t)};\r
  var eOut=function(t){return 1-Math.pow(1-t,3)};\r
  var eIn=function(t){return t*t*t};\r
  var back=function(t){var c=1.6;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};\r
  function rng(s){var a=s>>>0;return function(){a+=0x6D2B79F5;var t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}\r
\r
  /* ---------- dom ---------- */\r
  function el(tag,cls,parent,html){\r
    var n=document.createElement(tag);\r
    if(cls)n.className=cls;\r
    if(html!=null)n.innerHTML=html;\r
    (parent||comp).appendChild(n);\r
    return n;\r
  }\r
  function setT(n,v){if(n._t!==v){n._t=v;n.style.transform=v}}\r
  function setO(n,v){var r=clamp(v,0,1).toFixed(3);if(n._o!==r){n._o=r;n.style.opacity=r}}\r
  function setF(n,v){if(n._f!==v){n._f=v;n.style.filter=v}}\r
  function setC(n,v){if(n._c!==v){n._c=v;n.style.color=v}}\r
  var TXY='translateY(-50%) ';\r
\r
  /* fit a string to a pixel width so every beat matches the reference measurements */\r
  function fitPx(str,target,weight){\r
    ruler.style.fontWeight=weight||600;\r
    ruler.style.fontSize='100px';\r
    ruler.textContent=str;\r
    return 100*target/ruler.getBoundingClientRect().width;\r
  }\r
  function advances(str,fs,weight){\r
    ruler.style.fontWeight=weight||600;\r
    ruler.style.fontSize=fs+'px';\r
    var out=[];\r
    for(var i=0;i<str.length;i++){\r
      ruler.textContent=str[i];\r
      out.push(ruler.getBoundingClientRect().width);\r
    }\r
    return out;\r
  }\r
  function letters(node,str){\r
    node.textContent='';\r
    var out=[];\r
    for(var i=0;i<str.length;i++){\r
      var s=document.createElement('span');\r
      s.textContent=str[i]===' '?'\\u00a0':str[i];\r
      node.appendChild(s); out.push(s);\r
    }\r
    return out;\r
  }\r
  /* one centred line, auto-sized to a reference width */\r
  function textLine(scene,str,targetW){\r
    var wrap=el('div','line',scene);\r
    var tx=el('div','tx',wrap);\r
    var fs=fitPx(str,targetW);\r
    tx.style.fontSize=fs.toFixed(2)+'px';\r
    return {wrap:wrap, tx:tx, chars:letters(tx,str), fs:fs};\r
  }\r
\r
  var APPLE='<svg viewBox="0 0 24 24" aria-hidden="true">'+\r
    '<path fill="currentColor" d="M17.1 12.7c0-2.6 2.1-3.9 2.2-4-1.2-1.8-3.1-2-3.7-2.1-1.7-.1-3.3 1-4.1 1-.8 0-2.1-1-3.5-1-1.8 0-3.6 1.1-4.5 2.8-1.9 3.4-.5 8.4 1.4 11.2 1 1.3 2.1 2.8 3.6 2.7 1.4 0 1.9-.9 3.6-.9s2.1.9 3.6.9c1.5 0 2.4-1.3 3.3-2.7 1.1-1.5 1.5-3 1.5-3.1-.1 0-3.4-1.3-3.4-4.8z"/>'+\r
    '<path fill="currentColor" d="M14.6 4.9c.8-.9 1.3-2.2 1.1-3.5-1.1.1-2.5.8-3.3 1.7-.7.9-1.3 2.2-1.1 3.4 1.2.1 2.5-.6 3.3-1.6z"/></svg>';\r
\r
  /* =====================================================================\r
     1 + 21 · wordmark, chromatic assemble\r
     ===================================================================== */\r
  function makeWordmark(){\r
    var s=el('div','scene');\r
    var wrap=el('div','line',s);\r
    var tx=el('div','tx',wrap);\r
    var fs=fitPx('Creator Studio',678);\r
    tx.style.fontSize=fs.toFixed(2)+'px';\r
    var mk=el('span','mark',tx,APPLE);\r
    var chars=[], str='Creator Studio';\r
    for(var i=0;i<str.length;i++){\r
      var sp=document.createElement('span');\r
      sp.textContent=str[i]===' '?'\\u00a0':str[i];\r
      tx.appendChild(sp); chars.push(sp);\r
    }\r
    var R=rng(7719), jit=chars.map(function(){return [R()*2-1,R()*2-1,R()]});\r
    return {node:s, update:function(t,p){\r
      setO(mk,smooth(seg(p,.26,.5)));\r
      setT(mk,'scale('+lerp(.55,1,eOut(seg(p,.26,.56))).toFixed(3)+')');\r
      for(var i=0;i<chars.length;i++){\r
        var j=jit[i];\r
        var a=eOut(clamp(seg(p,.02,.5)*1.5-j[2]*.5,0,1));\r
        setT(chars[i],'translate('+(j[0]*62*(1-a)).toFixed(1)+'px,'+(j[1]*34*(1-a)).toFixed(1)+'px) scale('+lerp(1.24,1,a).toFixed(3)+')');\r
        setO(chars[i],Math.min(1,a*1.6));\r
        var sep=(1-a)*11;\r
        chars[i].style.textShadow=sep>.4\r
          ? (-sep).toFixed(1)+'px 0 rgba(255,64,72,.85),'+sep.toFixed(1)+'px 0 rgba(64,255,190,.8),0 '+(sep*.55).toFixed(1)+'px rgba(96,124,255,.8)'\r
          : 'none';\r
        setF(chars[i],sep>.7?'blur('+(sep*.3).toFixed(2)+'px)':'none');\r
      }\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     2 · wall of creative app windows\r
     ===================================================================== */\r
  var WALLPAL=[\r
    ['#1c6b47','#93d46b'],['#8a1d3c','#f05a6d'],['#123c70','#4aa8f0'],\r
    ['#572a86','#c07af0'],['#7d4a12','#f0b45a'],['#0e4f54','#4fd6c8'],\r
    ['#6b1050','#f05ac0'],['#24406b','#7aa8f0'],['#3a5f10','#b0e05a'],\r
    ['#6b2a10','#f08a5a'],['#28286b','#8a8af0'],['#0d5a2c','#5ad68a']\r
  ];\r
  function makeWall(){\r
    var s=el('div','scene'), R=rng(4242), wins=[];\r
    for(var i=0;i<34;i++){\r
      var w=el('div','win',s);\r
      var pal=WALLPAL[Math.floor(R()*WALLPAL.length)];\r
      var variant=i%6;\r
      var bw=lerp(160,330,R()), bh=bw*lerp(.6,.68,R());\r
      w.style.width=bw.toFixed(0)+'px'; w.style.height=bh.toFixed(0)+'px';\r
      el('div','bar',w,'<i></i><i></i><i></i>');\r
      var body=el('div','body',w);\r
      body.style.background='#0d0d12';\r
      var pane=el('div','pane',body);\r
      pane.style.background='linear-gradient(150deg,'+pal[0]+','+pal[1]+')';\r
      pane.style.opacity='.82';\r
      var k;\r
      if(variant===0){\r
        el('div','side',body,'<u></u><u></u><u></u><u></u><u></u>');\r
        var st=el('div','strip',body); st.style.height='26%';\r
        for(k=0;k<5;k++){var u=el('u','',st);u.style.left=(6+k*18)+'%';u.style.width='15%';u.style.height='11px';u.style.background=k%2?pal[1]:'#3f4a6a'}\r
      } else if(variant===1){\r
        pane.style.display='none';\r
        var st2=el('div','strip',body); st2.style.height='56%';\r
        for(k=0;k<7;k++){var u2=el('u','',st2);u2.style.left=(3+k*13.6)+'%';u2.style.width='12%';\r
          u2.style.height=(10+(k%3)*8)+'px';u2.style.bottom=(7+(k%3)*15)+'px';u2.style.background=k%2?pal[1]:pal[0]}\r
        var th=el('div','',body);\r
        th.style.cssText='position:absolute;left:6%;top:6%;width:54%;height:34%;border-radius:5px;background:linear-gradient(140deg,'+pal[0]+','+pal[1]+')';\r
      } else if(variant===2){\r
        pane.style.display='none';\r
        body.style.background='#e9e9ee';\r
        var bars=el('div','bars',body);\r
        for(k=0;k<6;k++){var b=el('u','',bars);b.style.height=(24+((k*37)%70))+'%';b.style.background=k%2?pal[1]:pal[0]}\r
        var tx2=el('div','txt',body);\r
        for(k=0;k<3;k++){var l3=el('u','',tx2);l3.style.background='#cbcbd2';l3.style.width=(80-k*18)+'%'}\r
      } else if(variant===3){\r
        pane.style.display='none';\r
        var ti=el('div','tiles',body);\r
        for(k=0;k<12;k++){var t4=el('u','',ti);t4.style.background='linear-gradient('+(k*30)+'deg,'+pal[0]+','+pal[1]+')'}\r
      } else if(variant===4){\r
        pane.style.display='none';\r
        for(k=0;k<3;k++){\r
          var tr=el('div','',body);\r
          tr.style.cssText='position:absolute;left:6%;right:6%;top:'+(11+k*29)+'%;height:21%;border-radius:4px;background:'+\r
            (k===0?pal[1]:k===1?pal[0]:'#7a3ad6')+';opacity:.92';\r
        }\r
      } else {\r
        var sh=el('div','',body);\r
        sh.style.cssText='position:absolute;left:20%;top:16%;width:60%;height:76%;border-radius:42% 42% 28% 28%;background:rgba(0,0,0,.4);filter:blur(7px)';\r
      }\r
      wins.push({n:w,rot:(R()*2-1)*2.6,ph:R()*6.283,w:bw,h:bh,d:R()});\r
      void i;\r
    }\r
    return {node:s, update:function(t,p){\r
      var phase=t<.5?0:(t<1.06?1:2);\r
      var pp=phase===0?seg(t,0,.5):phase===1?seg(t,.5,1.06):seg(t,1.06,1.92);\r
      var zoom=lerp(.9,1.16,pp)*(1+phase*.08);\r
      for(var i=0;i<wins.length;i++){\r
        var o=wins[i], k=(i+phase*11)%wins.length;\r
        var gx=((k*137)%13)/12, gy=((k*71)%9)/8;\r
        var depth=.62+((k*53)%100)/100*.6;\r
        var x=lerp(-120,1400,gx)+Math.sin(t*.7+o.ph)*18;\r
        var y=lerp(-80,800,gy)+Math.cos(t*.55+o.ph)*15;\r
        var sc=depth*zoom;\r
        var cx=(x-W/2)*lerp(1,1.16,pp)+W/2, cy=(y-H/2)*lerp(1,1.16,pp)+H/2;\r
        o.n.style.left=(cx-o.w/2).toFixed(1)+'px';\r
        o.n.style.top=(cy-o.h/2).toFixed(1)+'px';\r
        setT(o.n,'scale('+sc.toFixed(3)+') rotate('+o.rot.toFixed(2)+'deg)');\r
        setO(o.n,Math.min(1,smooth(seg(t,0,.24))*1.2)*(1-seg(t,1.8,1.92))*clamp(.5+depth*.5,.4,1));\r
      }\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     3 · one subscription / endless creativity\r
     ===================================================================== */\r
  function makeLines(){\r
    var s=el('div','scene');\r
    function build(str,target){\r
      var wrap=el('div','line',s), tx=el('div','tx',wrap);\r
      tx.style.fontSize=fitPx(str,target).toFixed(2)+'px';\r
      var out=[];\r
      str.split(' ').forEach(function(word,i){\r
        var sp=document.createElement('span');\r
        sp.textContent=(i?'\\u00a0':'')+word;\r
        tx.appendChild(sp); out.push(sp);\r
      });\r
      return {tx:tx,words:out};\r
    }\r
    var A=build('One subscription.',705), B=build('Endless creativity.',702);\r
    function play(o,p,a0,out0){\r
      var vis=1-smooth(seg(p,out0,out0+.07));\r
      setO(o.tx,vis);\r
      for(var i=0;i<o.words.length;i++){\r
        var q=eOut(clamp(seg(p,a0+i*.135,a0+.2+i*.135),0,1));\r
        setO(o.words[i],q*vis);\r
        setT(o.words[i],'translateY('+((1-q)*24).toFixed(1)+'px)');\r
        setF(o.words[i],q<.97?'blur('+((1-q)*6).toFixed(2)+'px)':'none');\r
      }\r
    }\r
    return {node:s, update:function(t,p){ play(A,p,.02,.44); play(B,p,.5,.94) }};\r
  }\r
\r
  /* =====================================================================\r
     4 · dock\r
     ===================================================================== */\r
  var ICONS=[\r
    '<svg viewBox="0 0 32 32"><rect x="7" y="16" width="4.4" height="10" rx="1" fill="#7fd44a"/><rect x="13.8" y="9" width="4.4" height="17" rx="1" fill="#a6e86a"/><rect x="20.6" y="13" width="4.4" height="13" rx="1" fill="#5fbe32"/><rect x="6" y="27" width="20" height="1.8" fill="#c9f2a0"/></svg>',\r
    '<svg viewBox="0 0 32 32"><path d="M6 20h20l-4-9H10z" fill="#6fb6f0"/><rect x="15" y="20" width="2" height="7" fill="#8fd0f7"/><rect x="10" y="26" width="12" height="2" rx="1" fill="#4a90d0"/></svg>',\r
    '<svg viewBox="0 0 32 32"><path d="M8 25c0-10 3-14 6-14s3 7 5 7 3-4 5-4" stroke="#f05ad0" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="23.4" cy="14.6" r="2.6" fill="#f7a0e4"/></svg>',\r
    '<svg viewBox="0 0 32 32"><rect x="5" y="12" width="22" height="13" rx="3" fill="#a15ff0"/><path d="M5 12l6-4 16 2-4 3z" fill="#c79af7"/></svg>',\r
    '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12.5" fill="#dce1e9"/><circle cx="16" cy="16" r="7" fill="#9aa3b0"/><circle cx="16" cy="16" r="2" fill="#33373f"/></svg>',\r
    '<svg viewBox="0 0 32 32"><path d="M16 8l9.5 5-9.5 5-9.5-5z" fill="#e0324a"/><path d="M16 18l9.5 5-9.5 5-9.5-5z" fill="#a81d2c" opacity=".9"/></svg>',\r
    '<svg viewBox="0 0 32 32"><path d="M8 25l16-17 2.4 3.4-14.4 15z" fill="#f0863a"/><path d="M8 25.6h18.4" stroke="#f0b45a" stroke-width="2.2"/></svg>',\r
    '<svg viewBox="0 0 32 32"><path d="M16 6v20" stroke="#4fd6b8" stroke-width="2"/><circle cx="16" cy="9.5" r="3.2" fill="#4fd6b8"/><circle cx="21.5" cy="18" r="3.2" fill="#4fd6b8"/><circle cx="10.5" cy="22.5" r="3.2" fill="#4fd6b8"/></svg>',\r
    '<svg viewBox="0 0 32 32"><path d="M8 9h16l-8 7 8 7H8l8-7z" fill="none" stroke="#f0d05a" stroke-width="2.6"/></svg>',\r
    '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="11.5" fill="#2f7fb8"/><path d="M7.5 17c2-4.4 3 4.4 5 0s3 4.4 5 0 3 3.4 5-1" stroke="#c8eafa" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>'\r
  ];\r
  function makeDock(){\r
    var s=el('div','scene');\r
    var bar=el('div','',s); bar.id='dockBar';\r
    var icos=[];\r
    for(var i=0;i<ICONS.length;i++){\r
      var n=el('div','ico',s,ICONS[i]);\r
      n.style.left=(148+i*101)+'px'; n.style.top='326px';\r
      icos.push(n);\r
    }\r
    return {node:s, update:function(t,p){\r
      var q0=eOut(seg(p,0,.24));\r
      setO(bar,q0);\r
      setT(bar,'scaleX('+lerp(.7,1,q0).toFixed(3)+')');\r
      for(var i=0;i<icos.length;i++){\r
        var q=clamp(seg(p,.08+i*.03,.36+i*.03),0,1);\r
        var lift=(i===4)?eOut(seg(p,.5,.76)):0;\r
        setO(icos[i],Math.min(1,q*1.7));\r
        setT(icos[i],'translateY('+((1-back(q))*30-lift*52).toFixed(1)+'px) scale('+(lerp(.6,1,back(q))*(1+lift*.58)).toFixed(3)+')');\r
        icos[i].style.boxShadow=lift>.02\r
          ? '0 0 '+(46*lift).toFixed(0)+'px rgba(216,234,255,'+(.85*lift).toFixed(2)+'),inset 0 1px 0 rgba(255,255,255,.2)'\r
          : 'inset 0 1px 0 rgba(255,255,255,.14)';\r
        icos[i].style.zIndex=i===4?5:1;\r
      }\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     5 · make a beat\r
     ===================================================================== */\r
  function makeBeatText(){\r
    var s=el('div','scene');\r
    var L=textLine(s,'Make a beat.',469);\r
    var R=rng(551), jit=L.chars.map(function(){return [R()*2-1,R()*2-1]});\r
    return {node:s, update:function(t,p){\r
      setO(L.tx,smooth(seg(p,.02,.14))*(1-smooth(seg(p,.88,1))));\r
      for(var i=0;i<L.chars.length;i++){\r
        var q=eOut(clamp(seg(p,.04+i*.028,.34+i*.028),0,1));\r
        setT(L.chars[i],'translate('+(jit[i][0]*34*(1-q)).toFixed(1)+'px,'+\r
          (jit[i][1]*18*(1-q)+Math.sin(t*5.4+i)*(1-q)*5).toFixed(1)+'px)');\r
        setO(L.chars[i],Math.min(1,q*1.5));\r
      }\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     6 · three-track beat\r
     ===================================================================== */\r
  function makeTracks(){\r
    var s=el('div','scene'), R=rng(9051);\r
    var specs=[\r
      {name:'DRUMS_137BPM', top:112,h:138,g:'linear-gradient(180deg,#84e44e,#5cc832)',glow:'#7fe04a',kind:'roll'},\r
      {name:'BASS_137BPM',  top:259,h:132,g:'linear-gradient(180deg,#a850f0,#8b2ce0)',glow:'#a24ef0',kind:'ticks'},\r
      {name:'HARMONY_137BPM',top:400,h:140,g:'linear-gradient(180deg,#d431c2,#6f0d58)',glow:'#d02fc0',kind:'wave'}\r
    ];\r
    var tr=specs.map(function(sp){\r
      var n=el('div','track',s);\r
      n.style.top=sp.top+'px'; n.style.height=sp.h+'px'; n.style.background=sp.g;\r
      n.style.boxShadow='0 0 30px '+sp.glow+'70,0 0 5px '+sp.glow+'bb';\r
      el('b','',n).textContent=sp.name;\r
      var art=el('div','art',n), i, j;\r
      if(sp.kind==='roll'){\r
        for(i=0;i<52;i++){\r
          var u=el('u','',art);\r
          u.style.left=(8+i*11.4)+'px'; u.style.width='6px';\r
          u.style.height=(R()<.3?15:9)+'px'; u.style.top=(34+R()*58)+'px';\r
        }\r
      } else if(sp.kind==='ticks'){\r
        for(i=0;i<28;i++){\r
          var y=24+R()*54;\r
          var g=el('u','',art); g.style.left=(16+i*20.4)+'px'; g.style.width='15px'; g.style.height='2px'; g.style.top=y+'px';\r
          var v=el('u','',art); v.style.left=(16+i*20.4)+'px'; v.style.width='2px'; v.style.height='11px'; v.style.top=(y-4)+'px';\r
        }\r
      } else {\r
        for(i=0;i<2;i++){\r
          for(j=0;j<126;j++){\r
            var amp=(Math.sin(j*.2)*.4+Math.sin(j*.06)*.4+.62)*16;\r
            var wv=el('u','',art);\r
            wv.style.left=(7+j*4.7)+'px'; wv.style.width='2px';\r
            wv.style.height=Math.max(2,amp*(.5+R()*.7)).toFixed(1)+'px';\r
            wv.style.top=(16+i*40+(20-amp/2)).toFixed(1)+'px';\r
            wv.style.background='rgba(255,255,255,.6)';\r
          }\r
        }\r
      }\r
      return n;\r
    });\r
    var head=el('div','',s);\r
    head.style.cssText='position:absolute;top:75px;width:6px;height:30px;background:#fff;border-radius:1px';\r
    return {node:s, update:function(t,p){\r
      for(var i=0;i<tr.length;i++){\r
        var q=eOut(clamp(seg(p,.06+i*.2,.32+i*.2),0,1));\r
        setO(tr[i],q);\r
        setT(tr[i],'translateY('+((1-q)*30).toFixed(1)+'px) scaleY('+lerp(.68,1,q).toFixed(3)+')');\r
      }\r
      setO(head,smooth(seg(p,.02,.12)));\r
      head.style.left=(516+Math.sin(t*2.4)*7).toFixed(1)+'px';\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     7 · edit a video\r
     ===================================================================== */\r
  function makeEditVideo(){\r
    var s=el('div','scene');\r
    var fs=fitPx('Edit a',237);\r
    // staggered intro pair\r
    var pre=el('div','line',s);\r
    var p1=el('div','tx',pre), p2=el('div','tx',pre);\r
    p1.style.fontSize=p2.style.fontSize=fs.toFixed(2)+'px';\r
    p1.textContent='Edit a'; p2.textContent='video.';\r
    p1.style.color='#c98ff5'; p1.style.textShadow='0 0 30px rgba(160,80,255,.8)';\r
    p2.style.color='#6e6e75';\r
    // resolved single line with the clip in the middle\r
    var main=el('div','line',s);\r
    var mt=el('div','tx',main); mt.style.fontSize=fs.toFixed(2)+'px';\r
    var a=el('span','',mt); a.textContent='Edit\\u00a0a\\u00a0';\r
    var gap=el('span','',mt); gap.style.display='inline-block';\r
    var b=el('span','',mt); b.textContent='\\u00a0video.';\r
    var clip=el('div','',s); clip.id='clip';\r
    var th=el('div','thumbs',clip);\r
    for(var i=0;i<3;i++)el('u','',th);\r
    var wv=el('div','wave',clip);\r
    for(i=0;i<64;i++){\r
      var u=el('u','',wv);\r
      u.style.height=(22+Math.abs(Math.sin(i*.7))*58+((i*37)%20))+'%';\r
    }\r
    return {node:s, update:function(t,p){\r
      var swap=seg(p,.58,.7);\r
      // intro pair\r
      var pv=1-smooth(swap);\r
      setO(pre,pv);\r
      var q1=eOut(seg(p,.02,.24)), q2=eOut(seg(p,.14,.42));\r
      setT(p1,TXY+'translate('+lerp(-40,-118,q1).toFixed(0)+'px,'+lerp(-30,-46,q1).toFixed(0)+'px)');\r
      setO(p1,q1);\r
      setT(p2,TXY+'translate('+lerp(160,118,q2).toFixed(0)+'px,'+lerp(58,42,q2).toFixed(0)+'px)');\r
      setO(p2,q2);\r
      // resolved line + clip\r
      var mv=smooth(swap);\r
      setO(main,mv);\r
      var open=eOut(seg(p,.66,.84));\r
      var gw=lerp(0,575,open);\r
      gap.style.width=gw.toFixed(0)+'px';\r
      clip.style.width=Math.max(2,gw-6).toFixed(0)+'px';\r
      clip.style.height='200px';\r
      clip.style.left=(W/2-gw/2+3).toFixed(0)+'px';\r
      clip.style.top='262px';\r
      setO(clip,mv*Math.min(1,open*2.4)*(1-seg(p,.93,1)));\r
      setT(clip,'scaleY('+lerp(.5,1,eOut(seg(p,.64,.82))).toFixed(3)+')');\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     8 · macbook, text boxes\r
     ===================================================================== */\r
  function macFrame(parent){\r
    var m=el('div','mac',parent);\r
    var lid=el('div','lid',m);\r
    var scr=el('div','scr',lid);\r
    el('div','notch',lid);\r
    var inn=el('div','scrIn',scr);\r
    el('div','base',m);\r
    return {root:m, screen:inn};\r
  }\r
  function makeMac(){\r
    var s=el('div','scene');\r
    var mac=macFrame(s);\r
    var clip=el('div','',mac.screen);\r
    clip.style.cssText='position:absolute;inset:0;background:linear-gradient(150deg,#2f2118,#c08a5a)';\r
    var subj=el('div','',clip);\r
    subj.style.cssText='position:absolute;left:24%;top:26%;width:52%;height:62%;border-radius:44% 44% 28% 28%;background:rgba(18,10,6,.55);filter:blur(4px)';\r
    var pal=el('div','palette',mac.screen);\r
    for(var i=0;i<11;i++)el('u','',pal);\r
    var guide=el('div','guide',mac.screen);\r
    var b1=el('div','tbox',mac.screen,'<i></i><i></i><i></i><i></i><span>Take</span>');\r
    var b2=el('div','tbox',mac.screen,'<i></i><i></i><i></i><i></i><span>your</span>');\r
    b1.querySelector('span').style.fontSize='132px';\r
    b2.querySelector('span').style.fontSize='86px';\r
    return {node:s, update:function(t,p){\r
      setO(mac.root,smooth(seg(p,0,.09)));\r
      setT(mac.root,'scale('+lerp(.95,1,eOut(seg(p,0,.3))).toFixed(3)+')');\r
      setO(clip,1-seg(p,.18,.32));\r
      setO(pal,smooth(seg(p,.22,.4)));\r
      guide.style.top='64%';\r
      setO(guide,smooth(seg(p,.34,.48))*(1-seg(p,.92,1)));\r
      var i1=seg(p,.28,.44);\r
      b1.style.left='16%'; b1.style.top='30%'; b1.style.width='52%'; b1.style.height='34%';\r
      setO(b1,smooth(i1));\r
      setT(b1,'scale('+lerp(.9,1,eOut(i1)).toFixed(3)+')');\r
      var i2=seg(p,.64,.8);\r
      b2.style.left='54%'; b2.style.top='36%'; b2.style.width='30%'; b2.style.height='24%';\r
      setO(b2,smooth(i2));\r
      setT(b2,'translateX('+((1-eOut(i2))*26).toFixed(1)+'px)');\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     9 · take your design anywhere\r
     ===================================================================== */\r
  var GRADS=[\r
    {bg:'#3c0a1a', blobs:['#8e1436','#cc1f4c','#f2567c']},\r
    {bg:'#2a0742', blobs:['#6d1baa','#a92ee2','#da6af2']},\r
    {bg:'#0f3a10', blobs:['#3f7a18','#82c62c','#dcf24c']}\r
  ];\r
  function gradientCanvas(parent){\r
    var g=el('div','grad',parent), blobs=[];\r
    for(var i=0;i<3;i++)blobs.push(el('b','',g));\r
    return {set:function(idx,t){\r
      var sp=GRADS[idx];\r
      g.style.background=sp.bg;\r
      for(var i=0;i<blobs.length;i++){\r
        var b=blobs[i], sz=lerp(152,112,i/2);\r
        b.style.width=sz+'%'; b.style.height=(sz*1.35)+'%';\r
        b.style.left=lerp(-26,6,i/2)+'%';\r
        b.style.top=(lerp(-8,26,i/2)+Math.sin(t*.7+i)*2)+'%';\r
        b.style.background='radial-gradient(circle at 42% 36%,'+sp.blobs[i]+',rgba(0,0,0,0) 70%)';\r
        b.style.opacity=(.96-i*.08).toFixed(2);\r
      }\r
    }};\r
  }\r
  function makeCanvasScene(){\r
    var s=el('div','scene');\r
    var mac=macFrame(s);\r
    var pad=el('div','pad',s);\r
    var padIn=el('div','scrIn',el('div','scr',pad));\r
    var gMac=gradientCanvas(mac.screen), gPad=gradientCanvas(padIn);\r
    function typeBlock(parent,unit){\r
      var w=el('div','canvasType',parent);\r
      var rows=[\r
        {txt:'Take',     x:'5%',  y:'3%',  s:1.0},\r
        {txt:'your',     x:'43%', y:'25%', s:1.0},\r
        {txt:'design',   x:'4%',  y:'47%', s:1.0},\r
        {txt:'anywhere.',x:'2%',  y:'69%', s:1.0}\r
      ];\r
      return {root:w, rows:rows.map(function(r){\r
        var d=el('div','',w);\r
        d.textContent=r.txt;\r
        d.style.left=r.x; d.style.top=r.y;\r
        d.style.fontSize=(unit*r.s)+'px';\r
        d.style.color='rgba(255,255,255,.94)';\r
        return d;\r
      })};\r
    }\r
    var tMac=typeBlock(mac.screen,114), tPad=typeBlock(padIn,110);\r
    var pencil=el('div','',s);\r
    pencil.style.cssText='position:absolute;height:8px;border-radius:4px;background:linear-gradient(90deg,#8f939b,#d6dae0);will-change:transform,opacity';\r
    var hand=el('div','hand',s);\r
    hand.innerHTML='<svg viewBox="0 0 260 340" aria-hidden="true"><path fill="#b07f5e" d="M124 340V206c0-17-11-30-11-45 0-10 8-14 15-9 8 6 13 19 15 32l4 24 7-95c1-13 6-19 14-18 9 1 12 9 12 20l1 79 9-69c2-12 9-17 16-15 8 2 11 10 10 21l-9 71 15-47c4-12 12-15 19-12 7 4 9 12 5 23l-19 67c-7 24-11 42-11 59v54z"/></svg>';\r
    return {node:s, update:function(t,p){\r
      var onPad=p>.42;\r
      mac.root.style.display=onPad?'none':'block';\r
      pad.style.display=onPad?'block':'none';\r
      var idx=p<.18?0:(p<.38?1:2);\r
      var g=onPad?gPad:gMac, tb=onPad?tPad:tMac;\r
      g.set(idx,t);\r
      var host=onPad?pad:mac.root;\r
      setO(host,smooth(seg(p,0,.08)));\r
      var grow=eOut(seg(p,.42,1));\r
      setT(host,onPad\r
        ? 'scale('+lerp(1,1.44,grow).toFixed(3)+') translate('+lerp(0,-16,grow).toFixed(0)+'px,'+lerp(0,26,grow).toFixed(0)+'px)'\r
        : 'scale('+lerp(.96,1,eOut(seg(p,0,.3))).toFixed(3)+')');\r
      setF(host,onPad&&grow>.5?'blur('+((grow-.5)*5.2).toFixed(2)+'px)':'none');\r
      for(var i=0;i<tb.rows.length;i++){\r
        var q=eOut(clamp(seg(p,.01+i*.045,.11+i*.045),0,1));\r
        setO(tb.rows[i],q);\r
        setT(tb.rows[i],'translateY('+((1-q)*20).toFixed(1)+'px)');\r
      }\r
      var pen=smooth(seg(p,.56,.72));\r
      pencil.style.left='430px'; pencil.style.top='104px'; pencil.style.width='420px';\r
      setO(pencil,pen*(1-seg(p,.94,1)));\r
      var hi=seg(p,.72,.98);\r
      hand.style.left='700px'; hand.style.top='300px';\r
      setO(hand,Math.min(1,hi*2.4));\r
      setT(hand,'translate('+lerp(230,26,eOut(hi)).toFixed(0)+'px,'+lerp(120,30,eOut(hi)).toFixed(0)+'px) rotate('+lerp(20,6,eOut(hi)).toFixed(1)+'deg)');\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     10 · prompt it — clean, daisies, liquid\r
     ===================================================================== */\r
  function makePrompt(){\r
    var s=el('div','scene');\r
    var L=textLine(s,'Prompt it.',600);\r
    var cv=document.createElement('canvas');\r
    cv.id='daisyC'; cv.width=W; cv.height=H; s.appendChild(cv);\r
    var g2=cv.getContext('2d');\r
    var liquid=el('div','',s); liquid.id='liquid';\r
    var lt=el('div','tx',liquid);\r
    lt.style.fontSize=L.fs.toFixed(2)+'px'; lt.style.fontWeight='700'; lt.style.color='#8ecfee';\r
    lt.textContent='Prompt it.';\r
    var gl=el('div','gloss',s); gl.style.fontSize=L.fs.toFixed(2)+'px'; gl.textContent='Prompt it.';\r
    var R=rng(3131), drops=[];\r
    for(var i=0;i<28;i++){\r
      var d=el('div','drop',liquid);\r
      var sz=lerp(8,26,R());\r
      d.style.width=sz+'px'; d.style.height=sz+'px';\r
      drops.push({n:d,x:lerp(340,940,R()),y:lerp(240,470,R()),sz:sz,ph:R()*6.283,sp:.4+R()*.9});\r
    }\r
    var pts=null;\r
    function samplePts(){\r
      var m=document.createElement('canvas'), mc=m.getContext('2d');\r
      m.width=W; m.height=200;\r
      mc.font='700 '+L.fs.toFixed(0)+'px -apple-system,"SF Pro Display",Helvetica,Arial,sans-serif';\r
      mc.textAlign='center'; mc.textBaseline='middle';\r
      mc.fillText('Prompt it.',W/2,100);\r
      var data=mc.getImageData(0,0,W,200).data, out=[];\r
      for(var y=0;y<200;y+=13){\r
        for(var x=0;x<W;x+=13){\r
          if(data[(y*W+x)*4+3]>110) out.push([x,y]);\r
        }\r
      }\r
      return out;\r
    }\r
    function daisy(x,y,r,rot,a){\r
      g2.save(); g2.translate(x,y); g2.rotate(rot); g2.globalAlpha=a;\r
      g2.fillStyle='#f4f3ef';\r
      for(var i=0;i<9;i++){\r
        g2.save(); g2.rotate(i/9*6.2832);\r
        g2.beginPath(); g2.ellipse(0,-r*.6,r*.25,r*.6,0,0,6.2832); g2.fill();\r
        g2.restore();\r
      }\r
      g2.fillStyle='#e6b229';\r
      g2.beginPath(); g2.arc(0,0,r*.3,0,6.2832); g2.fill();\r
      g2.restore();\r
    }\r
    return {node:s, update:function(t,p){\r
      var cq=smooth(seg(p,.01,.07))*(1-smooth(seg(p,.13,.19)));\r
      var gq=smooth(seg(p,.68,.76))*(1-smooth(seg(p,.92,1)));\r
      setO(L.tx,Math.max(cq,gq*.6));\r
      setT(L.tx,TXY+'scale('+lerp(1.04,1,eOut(seg(p,.02,.24))).toFixed(3)+')');\r
      if(gq>.01){ setC(L.tx,'rgba(198,126,112,1)'); setF(L.tx,'blur('+(3+gq*5).toFixed(1)+'px)') }\r
      else { setC(L.tx,'#f5f5f7'); setF(L.tx,'none') }\r
\r
      var dq=smooth(seg(p,.15,.23))*(1-smooth(seg(p,.40,.46)));\r
      cv.style.opacity=dq.toFixed(3);\r
      if(dq>.004){\r
        if(!pts) pts=samplePts();\r
        g2.clearRect(0,0,W,H);\r
        var grow=eOut(seg(p,.15,.38));\r
        for(var i=0;i<pts.length;i++){\r
          var q=clamp(grow*1.4-((i*37)%100)/100*.4,0,1);\r
          if(q<=.02) continue;\r
          daisy(pts[i][0],pts[i][1]+260,lerp(4,15,q)+Math.sin(t*2+i)*.8,(i*1.7)%6.283,q);\r
        }\r
      }\r
      var lq=smooth(seg(p,.4,.48))*(1-smooth(seg(p,.6,.68)));\r
      setO(liquid,lq); setO(gl,lq*.9);\r
      var wob=Math.sin(t*2.2)*2.4;\r
      setT(lt,TXY+'translateY('+wob.toFixed(2)+'px)');\r
      setT(gl,TXY+'translateY('+wob.toFixed(2)+'px)');\r
      var burst=eOut(seg(p,.46,.74));\r
      for(i=0;i<drops.length;i++){\r
        var d=drops[i];\r
        d.n.style.left=(d.x+Math.cos(d.ph)*burst*lerp(30,170,d.sp*.7)-d.sz/2).toFixed(1)+'px';\r
        d.n.style.top=(d.y+Math.sin(d.ph)*burst*lerp(20,120,d.sp*.7)+Math.sin(t*1.6+d.ph)*3-d.sz/2).toFixed(1)+'px';\r
      }\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     11 · perform it\r
     ===================================================================== */\r
  function makePerform(){\r
    var s=el('div','scene');\r
    var keys=el('div','keys',s);\r
    for(var i=0;i<4;i++)el('u','',keys);\r
    var L=textLine(s,'Perform it.',575);\r
    var TINT=['#ffffff','#ffffff','#d8f0ff','#bfe6fb','#cfe8fb','#c46ff5','#a83af0','#ffffff','#f7d79a','#f2c37a','#f0bb6a'];\r
    var hands=el('div','',s);\r
    hands.innerHTML='<svg viewBox="0 0 1280 340" aria-hidden="true">'+\r
      '<g fill="#6f4a32">'+\r
      '<path d="M196 340V186c0-22 15-38 34-38 18 0 30 16 30 38v78l52-12c22-5 38 6 38 24 0 40-44 64-92 64z"/>'+\r
      '<path d="M262 340v-96c0-14 9-24 20-24s20 10 20 24v96z" fill="#7d5237"/>'+\r
      '<path d="M604 340V162c0-24 17-42 37-42 20 0 33 18 33 42v88l58-14c24-5 41 7 41 27 0 44-48 70-100 70z"/>'+\r
      '<path d="M676 340v-104c0-15 10-26 22-26s22 11 22 26v104z" fill="#7d5237"/>'+\r
      '</g></svg>';\r
    hands.style.cssText='position:absolute;left:0;right:0;bottom:0;height:340px;will-change:opacity,transform';\r
    return {node:s, update:function(t,p){\r
      var env=smooth(seg(p,.02,.16))*(1-smooth(seg(p,.84,1)));\r
      setO(L.tx,env);\r
      L.tx.style.textShadow='0 0 34px rgba(255,255,255,.45)';\r
      for(var i=0;i<L.chars.length;i++){\r
        setC(L.chars[i],TINT[i]||'#ffffff');\r
        setO(L.chars[i],1);\r
        setT(L.chars[i],'translateY('+(Math.sin(t*9+i*.7)*1.4).toFixed(2)+'px)');\r
      }\r
      setO(keys,env*smooth(seg(p,.06,.28)));\r
      setO(hands,env*smooth(seg(p,.1,.4)));\r
      setT(hands,'translateY('+((1-eOut(seg(p,.1,.5)))*60).toFixed(0)+'px)');\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     12 · loop it\r
     ===================================================================== */\r
  function makeLoop(){\r
    var s=el('div','scene');\r
    var L=textLine(s,'Loop it.',375);\r
    return {node:s, update:function(t,p){\r
      setO(L.tx,smooth(seg(p,.02,.14))*(1-smooth(seg(p,.9,1))));\r
      for(var i=0;i<L.chars.length;i++){\r
        var q=eOut(clamp(seg(p,.03+i*.03,.3+i*.03),0,1));\r
        var spin=(i===1||i===2)?Math.sin(t*4.6+i*.7)*140*(1-seg(p,.1,.34)):0;\r
        setT(L.chars[i],'translateY('+((1-q)*20).toFixed(1)+'px) rotateY('+spin.toFixed(0)+'deg)');\r
        setO(L.chars[i],q);\r
      }\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     13 · select it\r
     ===================================================================== */\r
  function makeSelect(){\r
    var s=el('div','scene');\r
    var L=textLine(s,'Select it.',499);\r
    L.chars.forEach(function(c){setC(c,'#48484d')});\r
    var lime=el('div','line',s);\r
    var lt=el('div','tx',lime);\r
    lt.style.fontSize=L.fs.toFixed(2)+'px'; lt.style.color='#a6f024';\r
    lt.style.textShadow='0 0 34px rgba(160,240,40,.6)';\r
    lt.innerHTML='<span>S</span><span style="opacity:0">elect it.</span>';\r
    var first=lt.firstChild;\r
    var cur=el('div','cursor',s);\r
    return {node:s, update:function(t,p){\r
      var env=smooth(seg(p,.02,.14))*(1-smooth(seg(p,.88,1)));\r
      setO(L.tx,env); setO(lt,env);\r
      var trace=eOut(seg(p,.08,.44));\r
      first.style.clipPath='inset('+((1-trace)*100).toFixed(1)+'% 0 0 0)';\r
      cur.style.left=(400+Math.sin(trace*3.4)*22).toFixed(1)+'px';\r
      cur.style.top=lerp(300,382,trace).toFixed(1)+'px';\r
      setO(cur,env*smooth(seg(p,.04,.14))*(1-seg(p,.5,.66)));\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     14 · write it — letters riding an s-curve\r
     ===================================================================== */\r
  function makeWrite(){\r
    var s=el('div','scene');\r
    var str='Write it.', fs=fitPx(str,620);\r
    var adv=advances(str,fs), total=adv.reduce(function(a,b){return a+b},0);\r
    var wrap=el('div','line',s);\r
    var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');\r
    svg.setAttribute('viewBox','0 0 1280 720');\r
    svg.setAttribute('width','1280'); svg.setAttribute('height','720');\r
    svg.style.cssText='position:absolute;left:0;top:0;overflow:visible';\r
    var path=document.createElementNS('http://www.w3.org/2000/svg','path');\r
    /* steep, flat, steep — the reference baseline is a stepped S */\r
    function P(u){\r
      var y=468+(378-468)*smooth(seg(u,0,.32))+(276-378)*smooth(seg(u,.6,1));\r
      return [336+700*u, y];\r
    }\r
    /* arc-length table so letters space evenly along the curve, not along x */\r
    var N=240, LUT=[0], prev=P(0), arc=0;\r
    for(var i=1;i<=N;i++){\r
      var pt=P(i/N);\r
      arc+=Math.hypot(pt[0]-prev[0],pt[1]-prev[1]);\r
      LUT.push(arc); prev=pt;\r
    }\r
    function uAt(dist){\r
      var d=clamp(dist,0,arc), lo=0, hi=N;\r
      while(hi-lo>1){var mid=(lo+hi)>>1; if(LUT[mid]<d)lo=mid; else hi=mid}\r
      var span=LUT[hi]-LUT[lo]||1;\r
      return (lo+(d-LUT[lo])/span)/N;\r
    }\r
    var dstr='M';\r
    for(i=0;i<=60;i++){ var q=P(i/60); dstr+=(i?' L':'')+q[0].toFixed(1)+' '+q[1].toFixed(1) }\r
    path.setAttribute('d',dstr);\r
    path.setAttribute('fill','none');\r
    path.setAttribute('stroke','#e0872a');\r
    path.setAttribute('stroke-width','2.4');\r
    path.setAttribute('stroke-linecap','round');\r
    svg.appendChild(path); wrap.appendChild(svg);\r
    var len=0;\r
    var glyphs=[];\r
    for(i=0;i<str.length;i++){\r
      var g=document.createElement('span');\r
      g.textContent=str[i]===' '?'\\u00a0':str[i];\r
      g.style.cssText='position:absolute;font-weight:600;letter-spacing:-.012em;line-height:1;white-space:pre;'+\r
        'font-size:'+fs.toFixed(2)+'px;transform-origin:0% 100%;will-change:transform,opacity';\r
      wrap.appendChild(g);\r
      glyphs.push({n:g, run:len});\r
      len+=adv[i];\r
    }\r
    var pad=(arc-total)/2;\r
    var dot=el('div','glowdot',s);\r
    return {node:s, update:function(t,p){\r
      var env=1-smooth(seg(p,.86,1));\r
      var draw=eOut(seg(p,.04,.72));\r
      var pl=path.getTotalLength?path.getTotalLength():1400;\r
      path.style.strokeDasharray=pl.toFixed(0);\r
      path.style.strokeDashoffset=(pl*(1-draw)).toFixed(0);\r
      path.style.opacity=(env*.95).toFixed(2);\r
      for(var i=0;i<glyphs.length;i++){\r
        var g=glyphs[i];\r
        var u=uAt(pad+g.run);\r
        var a=P(u), b=P(Math.min(1,u+.012));\r
        var ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;\r
        var q=clamp(seg(p,.06+i*.055,.2+i*.055),0,1);\r
        g.n.style.left=a[0].toFixed(1)+'px';\r
        g.n.style.top=a[1].toFixed(1)+'px';\r
        setT(g.n,'rotate('+ang.toFixed(2)+'deg) translate(0,-'+(fs*.78).toFixed(1)+'px) scale('+lerp(.86,1,eOut(q)).toFixed(3)+')');\r
        setO(g.n,q*env);\r
      }\r
      var hp=P(clamp(draw,0,1));\r
      dot.style.left=(hp[0]-8).toFixed(1)+'px';\r
      dot.style.top=(hp[1]-8).toFixed(1)+'px';\r
      setO(dot,env*smooth(seg(p,.04,.14))*(1-seg(p,.78,.9)));\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     15 · scrap it\r
     ===================================================================== */\r
  function makeScrap(){\r
    var s=el('div','scene');\r
    var L=textLine(s,'Scrap it.',469);\r
    var bin=el('div','bin',s);\r
    el('div','cup',bin); el('div','rim',bin); el('div','hole',bin);\r
    var bits=el('div','',bin);\r
    bits.style.cssText='position:absolute;left:22px;right:22px;top:2px;height:18px;overflow:hidden';\r
    ['#e8e9ec','#f0d24a','#4fb8e0','#e05a8a'].forEach(function(c,i){\r
      var q=el('div','',bits);\r
      q.style.cssText='position:absolute;left:'+(i*26+4)+'px;top:'+(3+(i%2)*4)+'px;width:22px;height:14px;'+\r
        'border-radius:4px;background:'+c+';opacity:.9';\r
    });\r
    var wad=el('div','wad',s);\r
    wad.innerHTML='<svg viewBox="0 0 46 46" aria-hidden="true"><path fill="#eceef2" d="M7 16l10-11 15 4 7 11-5 14-15 7-11-7z"/>'+\r
      '<path fill="#c8ccd4" d="M17 5l6 15-16-4zM39 20l-5 14-11-14z"/></svg>';\r
    return {node:s, update:function(t,p){\r
      var env=smooth(seg(p,.01,.06))*(1-smooth(seg(p,.5,.62)));\r
      setO(L.tx,env);\r
      for(var i=0;i<L.chars.length;i++){\r
        var q=eOut(clamp(seg(p,.01+i*.008,.07+i*.008),0,1));\r
        setO(L.chars[i],q);\r
        setT(L.chars[i],'translateY('+((1-q)*16).toFixed(1)+'px)');\r
      }\r
      setO(bin,smooth(seg(p,.04,.16))*(1-smooth(seg(p,.92,1))));\r
      setT(bin,'scale('+lerp(.9,1,eOut(seg(p,.04,.26))).toFixed(3)+')');\r
      setO(bits,smooth(seg(p,.56,.68)));\r
      var drop=seg(p,.28,.56);\r
      wad.style.left=lerp(760,614,drop).toFixed(0)+'px';\r
      wad.style.top=lerp(300,444,eIn(drop)+drop*.25).toFixed(0)+'px';\r
      setO(wad,drop>0&&drop<.95?1:0);\r
      setT(wad,'rotate('+(drop*540).toFixed(0)+'deg) scale('+lerp(1.15,.72,drop).toFixed(2)+')');\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     16 · move it\r
     ===================================================================== */\r
  function makeMove(){\r
    var s=el('div','scene');\r
    var L=textLine(s,'Move it.',462);\r
    return {node:s, update:function(t,p){\r
      setO(L.tx,smooth(seg(p,.02,.14))*(1-smooth(seg(p,.9,1))));\r
      for(var i=0;i<L.chars.length;i++){\r
        var q=eOut(clamp(seg(p,.06+i*.06,.5+i*.06),0,1));\r
        var dir=i%2?1:-1;\r
        setT(L.chars[i],'translate('+(dir*86*(1-q)).toFixed(1)+'px,'+(dir*-14*(1-q)).toFixed(1)+'px)');\r
        setO(L.chars[i],Math.min(1,q*1.6));\r
      }\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     17 · upscale it — sharp lime left, pixellated right\r
     ===================================================================== */\r
  function makeUpscale(){\r
    var s=el('div','scene');\r
    var L=textLine(s,'Upscale it.',598);\r
    var lime=el('div','line',s);\r
    var lt=el('div','tx',lime);\r
    lt.style.fontSize=L.fs.toFixed(2)+'px';\r
    lt.style.color='#a6f024';\r
    lt.style.textShadow='0 0 40px rgba(150,240,40,.55)';\r
    lt.textContent='Upscale it.';\r
    var cv=document.createElement('canvas');\r
    cv.width=W; cv.height=H;\r
    cv.style.cssText='position:absolute;left:0;top:0;image-rendering:pixelated';\r
    s.appendChild(cv);\r
    var g2=cv.getContext('2d');\r
    var lo=document.createElement('canvas');\r
    var SC=12;\r
    lo.width=Math.ceil(W/SC); lo.height=Math.ceil(H/SC);\r
    var lg=lo.getContext('2d');\r
    lg.font='600 '+(L.fs/SC).toFixed(2)+'px -apple-system,"SF Pro Display",Helvetica,Arial,sans-serif';\r
    lg.textAlign='center'; lg.textBaseline='middle';\r
    lg.fillStyle='#f5f5f7';\r
    lg.fillText('Upscale it.',W/2/SC,H/2/SC);\r
    var divider=el('div','',s);\r
    divider.style.cssText='position:absolute;top:177px;width:1.5px;height:365px;background:rgba(255,255,255,.85)';\r
    return {node:s, update:function(t,p){\r
      var env=smooth(seg(p,.02,.14))*(1-smooth(seg(p,.86,1)));\r
      var sweep=seg(p,.04,.96);\r
      var x=lerp(320,920,sweep*sweep*.6+sweep*.4);\r
      setO(L.tx,0);\r
      setO(lt,env);\r
      lt.style.clipPath='inset(0 '+(W-x).toFixed(0)+'px 0 0)';\r
      g2.clearRect(0,0,W,H);\r
      g2.save();\r
      g2.beginPath(); g2.rect(x,0,W-x,H); g2.clip();\r
      g2.imageSmoothingEnabled=false;\r
      g2.globalAlpha=env;\r
      g2.drawImage(lo,0,0,lo.width,lo.height,0,0,W,H);\r
      g2.restore();\r
      divider.style.left=x.toFixed(1)+'px';\r
      setO(divider,env*(1-seg(p,.8,.94)));\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     18 · share it — shatters into glowing shards\r
     ===================================================================== */\r
  function makeShare(){\r
    var s=el('div','scene');\r
    var L=textLine(s,'Share it.',421);\r
    var TINT=['#eaf4ff','#eaf4ff','#4da6f0','#4da6f0','#4da6f0','#ffffff','#ffffff','#ffffff','#ffffff'];\r
    /* slice inside the word's own bounds so each shard reads as a fragment */\r
    var R=rng(8123), frags=[], TW=421, x00=(W-TW)/2;\r
    for(var i=0;i<9;i++){\r
      var f=el('div','frag',s);\r
      f.style.fontSize=L.fs.toFixed(2)+'px';\r
      f.textContent='Share it.';\r
      var xa=(x00+i*TW/9)/W*100, xb=(x00+(i+1)*TW/9)/W*100, sk=R()*16-8;\r
      f.style.clipPath='polygon('+xa.toFixed(2)+'% '+(R()*22).toFixed(0)+'%,'+xb.toFixed(2)+'% 0%,'+\r
        xb.toFixed(2)+'% '+(78+R()*22).toFixed(0)+'%,'+xa.toFixed(2)+'% 100%)';\r
      frags.push({n:f,a:(i/8-.5)*2.2+(R()*.5-.25),sp:.5+R()*.9,rot:(R()*2-1)*70,sk:sk});\r
    }\r
    return {node:s, update:function(t,p){\r
      var shat=seg(p,.62,1);\r
      setO(L.tx,smooth(seg(p,.02,.14))*(1-smooth(seg(p,.6,.7))));\r
      L.tx.style.textShadow='0 0 46px rgba(190,225,255,.5)';\r
      for(var i=0;i<L.chars.length;i++){\r
        var q=eOut(clamp(seg(p,.03+i*.03,.3+i*.03),0,1));\r
        setC(L.chars[i],TINT[i]||'#ffffff');\r
        setO(L.chars[i],q);\r
        setT(L.chars[i],'translateY('+((1-q)*18).toFixed(1)+'px)');\r
      }\r
      for(i=0;i<frags.length;i++){\r
        var f=frags[i], e=eOut(shat);\r
        setO(f.n,shat>0?smooth(seg(p,.62,.67))*(1-seg(p,.94,1)):0);\r
        setT(f.n,TXY+'translate('+(f.a*430*e).toFixed(0)+'px,'+((f.sp-.9)*470*e).toFixed(0)+'px) '+\r
          'rotate('+(f.rot*1.5*e).toFixed(1)+'deg) skewY('+(f.sk*e).toFixed(1)+'deg) scale('+lerp(1,1.9,e).toFixed(2)+')');\r
      }\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     19 · price\r
     ===================================================================== */\r
  function makePrice(){\r
    var s=el('div','scene');\r
    var str='Get it for $12.99/mo.';\r
    var wrap=el('div','line',s), tx=el('div','tx',wrap);\r
    tx.style.fontSize=fitPx(str,811).toFixed(2)+'px';\r
    var chars=letters(tx,str);\r
    for(var i=11;i<chars.length;i++) chars[i].style.textShadow='0 0 30px rgba(255,255,255,.6)';\r
    return {node:s, update:function(t,p){\r
      setO(tx,smooth(seg(p,.02,.14))*(1-smooth(seg(p,.9,1))));\r
      for(var i=0;i<chars.length;i++){\r
        var q=i<11?eOut(seg(p,.04,.2)):clamp(seg(p,.16+(i-11)*.028,.24+(i-11)*.028),0,1);\r
        setO(chars[i],q);\r
        setT(chars[i],'translateY('+((1-eOut(q))*12).toFixed(1)+'px)');\r
      }\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     20 · scrolling app picker\r
     ===================================================================== */\r
  function makeApps(){\r
    var s=el('div','scene');\r
    var APPS=[\r
      ['Final Cut Pro','#a24ef0','linear-gradient(160deg,#5b2ba8,#2a1050)'],\r
      ['Motion','#f04ad0','linear-gradient(160deg,#f07ad8,#7a1060)'],\r
      ['Pixelmator Pro','#e0324a','linear-gradient(160deg,#c02038,#4a0a14)'],\r
      ['Compressor','#f0d05a','linear-gradient(160deg,#f0c24a,#5a4210)'],\r
      ['Numbers','#7fd44a','linear-gradient(160deg,#7fd44a,#1f5a14)'],\r
      ['Keynote','#5ab4f0','linear-gradient(160deg,#5ab4f0,#12456b)'],\r
      ['Logic Pro','#d8dde6','linear-gradient(160deg,#d8dde6,#5a5f68)'],\r
      ['GarageBand','#f0863a','linear-gradient(160deg,#f0a04a,#6b3a10)']\r
    ];\r
    var rows=APPS.map(function(a){\r
      var d=el('div','appRow',s);\r
      d.innerHTML='<em style="background:'+a[2]+'"></em>'+a[0];\r
      d.style.color=a[1];\r
      d.style.fontSize='80px';\r
      return d;\r
    });\r
    return {node:s, update:function(t,p){\r
      var pos=.2+6*Math.pow(p,2.2);\r
      var fade=1-smooth(seg(p,.96,1));\r
      for(var i=0;i<rows.length;i++){\r
        var d=i-pos;\r
        var near=clamp(1-Math.abs(d),0,1);\r
        var sc=lerp(.86,1.42,Math.pow(near,1.5));\r
        rows[i].style.top='0px';\r
        rows[i].style.transform='translateY('+(360+d*132-48).toFixed(1)+'px) scale('+sc.toFixed(3)+')';\r
        setO(rows[i],clamp(1.3-Math.abs(d)*.92,0,1)*fade);\r
        setF(rows[i],near<.6?'brightness(.6)':'none');\r
      }\r
    }};\r
  }\r
\r
  /* =====================================================================\r
     timeline\r
     ===================================================================== */\r
  var SCENES=[\r
    {a:0.00,  b:1.72,  s:makeWordmark()},\r
    {a:1.72,  b:3.42,  s:makeWall()},\r
    {a:3.42,  b:5.62,  s:makeLines()},\r
    {a:5.62,  b:6.92,  s:makeDock()},\r
    {a:6.92,  b:7.72,  s:makeBeatText()},\r
    {a:7.72,  b:9.52,  s:makeTracks()},\r
    {a:9.52,  b:11.42, s:makeEditVideo()},\r
    {a:11.42, b:13.32, s:makeMac()},\r
    {a:13.32, b:16.10, s:makeCanvasScene()},\r
    {a:16.10, b:18.02, s:makePrompt()},\r
    {a:18.02, b:18.56, s:makePerform()},\r
    {a:18.56, b:19.42, s:makeLoop()},\r
    {a:19.42, b:20.26, s:makeSelect()},\r
    {a:20.26, b:21.34, s:makeWrite()},\r
    {a:21.34, b:23.10, s:makeScrap()},\r
    {a:23.10, b:24.20, s:makeMove()},\r
    {a:24.20, b:24.86, s:makeUpscale()},\r
    {a:24.86, b:25.82, s:makeShare()},\r
    {a:25.82, b:27.32, s:makePrice()},\r
    {a:27.32, b:28.52, s:makeApps()},\r
    {a:28.52, b:DUR,   s:makeWordmark()}\r
  ];\r
\r
  var active=null;\r
  function render(t){\r
    var k=Math.min((stage.clientWidth||W)/W,(stage.clientHeight||H)/H);\r
    comp.style.transform='scale('+k.toFixed(4)+')';\r
    for(var i=0;i<SCENES.length;i++){\r
      var sc=SCENES[i];\r
      if(t>=sc.a && t<sc.b){\r
        if(active!==sc){\r
          if(active) active.s.node.classList.remove('on');\r
          sc.s.node.classList.add('on');\r
          active=sc;\r
        }\r
        sc.s.update(t-sc.a, seg(t,sc.a,sc.b));\r
        return;\r
      }\r
    }\r
  }\r
\r
  /* ---------- driver ---------- */\r
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
  var start=null, raf=0, playing=!reduce, held=false, at=0;\r
  function seek(t){at=((t%DUR)+DUR)%DUR;render(at);return at}\r
  function play(){if(playing&&raf)return;playing=true;start=performance.now()-at*1000;if(!raf)raf=requestAnimationFrame(tick)}\r
  function pause(){playing=false;if(raf){cancelAnimationFrame(raf);raf=0}}\r
  function tick(now){\r
    if(!playing){raf=0;return}\r
    raf=requestAnimationFrame(tick);\r
    if(start===null)start=now;\r
    at=((now-start)/1000)%DUR;\r
    render(at);\r
  }\r
  window.addEventListener('resize',function(){render(at)});\r
  if(reduce){ seek(29.6) } else {\r
    raf=requestAnimationFrame(tick);\r
    document.addEventListener('visibilitychange',function(){\r
      if(document.hidden){ if(playing){held=true;pause()} }\r
      else if(held){ held=false; play() }\r
    });\r
  }\r
  window.__DUR=DUR;\r
  window.__seek=function(t){pause();return seek(t)};\r
  window.__play=play; window.__pause=pause; window.__time=function(){return at};\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,j=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<title>Epilude — Footer</title>\r
<style>\r
  :root {\r
    --olive-400: #a9a9ac;\r
    --olive-500: #7a7a7d;\r
    --olive-950: #0c0c0d;\r
    --white: #fff;\r
  }\r
  * { box-sizing: border-box; margin: 0; padding: 0; }\r
  html, body {\r
    background: var(--olive-950);\r
    color: var(--white);\r
    min-height: 100%;\r
  }\r
  body {\r
    font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;\r
    -webkit-font-smoothing: antialiased;\r
    -moz-osx-font-smoothing: grayscale;\r
    overflow-x: hidden;\r
  }\r
  a { color: inherit; text-decoration: none; }\r
  ul { list-style: none; }\r
  h3 { font-size: inherit; font-weight: 400; }\r
\r
  footer {\r
    background: var(--olive-950);\r
    color: var(--white);\r
    padding-top: 4rem;\r
  }\r
  .inner { padding: 4rem 0 2rem; }\r
  .wrap {\r
    width: 100%;\r
    max-width: 42rem;\r
    margin: 0 auto;\r
    padding: 0 1.5rem;\r
  }\r
  .cols {\r
    display: grid;\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
    gap: 1.5rem;\r
    font-size: .875rem;\r
    line-height: 1.75rem;\r
  }\r
  .cols h3 { color: var(--white); }\r
  .cols ul {\r
    margin-top: .5rem;\r
    display: flex;\r
    flex-direction: column;\r
    gap: .5rem;\r
  }\r
  .cols a { color: var(--olive-400); }\r
  .cols a:hover { color: #d7d7d9; }\r
\r
  .storm-wrap {\r
    margin-top: 4rem;\r
    user-select: none;\r
    -webkit-user-select: none;\r
  }\r
  .storm {\r
    position: relative;\r
    overflow: hidden;\r
    width: 100%;\r
    aspect-ratio: 8.541554959785524;\r
  }\r
  .storm canvas { display: block; width: 100%; height: 100%; }\r
\r
  .legal {\r
    margin-top: 1.5rem;\r
    font-size: .875rem;\r
    line-height: 1.75rem;\r
    color: var(--olive-500);\r
  }\r
  .legal-row {\r
    display: flex;\r
    flex-direction: column;\r
    align-items: center;\r
    gap: 1rem;\r
  }\r
  .legal-left {\r
    display: flex;\r
    flex-direction: column;\r
    align-items: center;\r
    gap: .75rem;\r
    text-align: center;\r
  }\r
  .legal nav {\r
    display: flex;\r
    flex-wrap: wrap;\r
    align-items: center;\r
    justify-content: center;\r
    gap: .25rem 1rem;\r
    color: var(--olive-400);\r
  }\r
  .legal nav a:hover { color: #d7d7d9; }\r
\r
  @media (min-width: 640px) {\r
    .legal-row {\r
      flex-direction: row;\r
      justify-content: space-between;\r
    }\r
    .legal-left {\r
      flex-direction: row;\r
      align-items: center;\r
      gap: 1rem;\r
      text-align: left;\r
    }\r
    .legal nav { justify-content: flex-start; }\r
  }\r
  @media (min-width: 768px) {\r
    .wrap { max-width: 48rem; }\r
    .cols { grid-template-columns: repeat(4, minmax(0, 1fr)); }\r
  }\r
  @media (min-width: 1024px) {\r
    .wrap { max-width: 80rem; padding: 0 2.5rem; }\r
  }\r
</style>\r
</head>\r
<body>\r
<footer id="footer">\r
  <div class="inner">\r
    <div class="wrap">\r
      <nav class="cols" aria-label="Footer">\r
        <div>\r
          <h3>Product</h3>\r
          <ul>\r
            <li><a href="https://app.epilude.com">Download</a></li>\r
            <li><a href="https://www.epilude.com/features/ai-smart-edits">AI Smart Edits</a></li>\r
            <li><a href="https://www.epilude.com/features/tone-match">Tone Match</a></li>\r
            <li><a href="https://www.epilude.com/features/vocabulary">Vocabulary</a></li>\r
            <li><a href="https://www.epilude.com/features/shortcuts">Shortcuts</a></li>\r
            <li><a href="https://www.epilude.com/features/actions">Actions</a></li>\r
            <li><a href="https://www.epilude.com/features/privacy">Local Mode</a></li>\r
            <li><a href="https://www.epilude.com/features/meetings">Meeting Notes</a></li>\r
          </ul>\r
        </div>\r
        <div>\r
          <h3>Solutions</h3>\r
          <ul>\r
            <li><a href="https://www.epilude.com/leaders">For Leaders</a></li>\r
            <li><a href="https://www.epilude.com/lawyers">For Lawyers</a></li>\r
            <li><a href="https://www.epilude.com/creators">For Content Creators</a></li>\r
            <li><a href="https://www.epilude.com/developers">For Developers</a></li>\r
            <li><a href="https://www.epilude.com/sales">For Sales</a></li>\r
            <li><a href="https://www.epilude.com/students">For Students</a></li>\r
            <li><a href="https://www.epilude.com/customer-support">For Customer Support</a></li>\r
          </ul>\r
        </div>\r
        <div>\r
          <h3>Compare</h3>\r
          <ul>\r
            <li><a href="https://www.epilude.com/best-dictation-app-for-mac">Best dictation app for Mac</a></li>\r
            <li><a href="https://www.epilude.com/compare/wispr-flow">Epilude vs Wispr Flow</a></li>\r
            <li><a href="https://www.epilude.com/compare/superwhisper">Epilude vs Superwhisper</a></li>\r
            <li><a href="https://www.epilude.com/compare/macwhisper">Epilude vs MacWhisper</a></li>\r
            <li><a href="https://www.epilude.com/compare/aqua-voice">Epilude vs Aqua Voice</a></li>\r
          </ul>\r
        </div>\r
        <div>\r
          <h3>Resources</h3>\r
          <ul>\r
            <li><a href="https://www.epilude.com/pricing">Pricing</a></li>\r
            <li><a href="https://www.epilude.com/news">News</a></li>\r
            <li><a href="https://www.epilude.com/help">Help Center</a></li>\r
            <li><a href="https://www.epilude.com/help/changelog">Changelog</a></li>\r
            <li><a href="https://www.epilude.com/trust">Trust &amp; Security</a></li>\r
          </ul>\r
        </div>\r
      </nav>\r
    </div>\r
\r
    <div class="wrap storm-wrap" aria-hidden="true">\r
      <div class="storm" id="storm">\r
        <canvas id="storm-canvas"></canvas>\r
      </div>\r
    </div>\r
\r
    <div class="wrap legal">\r
      <div class="legal-row">\r
        <div class="legal-left">\r
          <p>© 2026 Epilude. All rights reserved.</p>\r
          <nav aria-label="Legal">\r
            <a href="https://www.epilude.com/terms">Terms</a>\r
            <a href="https://www.epilude.com/privacy">Privacy</a>\r
            <a href="https://www.epilude.com/cookie-policy">Cookies</a>\r
            <a href="https://www.epilude.com/refund">Refund</a>\r
          </nav>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
</footer>\r
\r
<script>\r
(function () {\r
  var WORDMARK =\r
    '<svg width="3186" height="373" viewBox="0 0 3186 373" fill="none" xmlns="http://www.w3.org/2000/svg">' +\r
    '<path d="M442.967 0.00610352H769.252L702.801 372.082H376.459L442.967 0.00610352ZM367.675 0.00610352H417.869L351.361 372.082H301.168L367.675 0.00610352ZM225.878 372.08L292.388 0.00708008H254.739L188.232 372.082H150.589L217.094 0.00610352H336.306L269.799 372.081L280.255 372.082H200.781L225.878 372.08ZM141.804 0.00610352H173.176L106.666 372.082H75.2949L141.804 0.00610352ZM66.2705 0.00610352H91.6074L25.1006 372.082H0L66.2705 0.00610352Z" fill="#F4F4F0"/>' +\r
    '<path d="M2797.67 372.078L2863.05 0H3185.69L3171.87 76.5417H2935.34L2923.11 144.047H3144.23L3130.94 220.057H2909.82L2896.54 295.536H3133.6L3120.31 372.078H2797.67Z" fill="#F4F4F0"/>' +\r
    '<path d="M2385.62 372.078L2451 0H2630.66C2740.69 0 2795.97 46.244 2795.97 138.732C2795.97 155.21 2794.38 172.75 2790.66 191.886C2769.39 314.14 2699.23 372.078 2570.07 372.078H2385.62ZM2484.49 295.004H2580.7C2656.18 295.004 2692.85 263.112 2706.67 186.039C2709.33 173.282 2709.86 161.056 2709.86 150.957C2709.86 99.3979 2682.22 77.0733 2619.5 77.0733H2523.29L2484.49 295.004Z" fill="#F4F4F0"/>' +\r
    '<path d="M2154.34 372.112C2045.37 372.112 1990.62 333.807 1990.62 243.445C1990.62 228.03 1991.68 212.084 1994.87 194.543L2028.89 0H2114.47L2079.92 197.733C2077.26 209.958 2076.2 220.589 2076.2 230.688C2076.2 280.653 2103.84 295.039 2162.31 295.039C2232.47 295.039 2268.62 271.085 2281.9 197.733L2316.45 0H2402.03L2366.95 200.39C2345.69 322.113 2274.99 372.112 2154.34 372.112Z" fill="#F4F4F0"/>' +\r
    '<path d="M1641.99 372.078L1707.36 0H1792.94L1740.85 295.004H1961.97L1948.68 372.078H1641.99Z" fill="#F4F4F0"/>' +\r
    '<path d="M1498.82 372.078L1564.2 0H1649.78L1584.4 372.078H1498.82Z" fill="#F4F4F0"/>' +\r
    '<path d="M1113.77 372.078L1179.15 0H1403.99C1477.87 0 1510.83 30.8293 1510.83 91.4249C1510.83 103.119 1509.77 116.407 1507.11 130.227C1492.76 209.958 1453.96 248.761 1365.72 248.761H1221.14L1199.35 372.078H1113.77ZM1234.43 172.75H1362.53C1397.08 172.75 1416.75 156.804 1422.59 123.849C1423.13 119.065 1423.66 114.813 1423.66 111.092C1423.66 87.1725 1408.77 76.0102 1379.54 76.0102H1251.44L1234.43 172.75Z" fill="#F4F4F0"/>' +\r
    '<path d="M746.362 372.078L811.742 0H1134.39L1120.57 76.5417H884.031L871.806 144.047H1092.93L1079.64 220.057H858.517L845.229 295.536H1082.3L1069.01 372.078H746.362Z" fill="#F4F4F0"/>' +\r
    "</svg>";\r
\r
  var PALETTE = [[255, 255, 255], [226, 232, 240], [191, 205, 225]];\r
  var FORMATS = ["dot", "dot", "square"];\r
  var SIZE_SMALL = [1.4, 2.8];\r
  var SIZE_BIG = [3, 4.2];\r
  var BIG_CHANCE = 0.07;\r
  var GAP = 6;\r
  var SPEED = 2;\r
  var SEED = 1337;\r
  var GAMMA = 0.8;\r
  var DUR = 8;\r
  var TAU = Math.PI * 2;\r
\r
  function noise(x, y, t) {\r
    var a = x + 0.7 * Math.sin(1.2 * y + t);\r
    var r = y + 0.7 * Math.cos(1.1 * x - t);\r
    return (Math.sin(1.3 * a + 0.6 * t) + Math.cos(1.5 * r - 0.5 * t) + Math.sin((a + r) * 0.9 + 0.3 * t)) / 3;\r
  }\r
\r
  function snowfall(p, t, n) {\r
    var swirl = n.swirl ? n.swirl * noise(3 * p.nx, 3 * p.ny, 0.5 * t) : 0;\r
    var sway = (n.sway || 0) * Math.sin(0.8 * t + p.offset * TAU + 4 * p.ny) + swirl;\r
    var i = n.axis === "x" ? p.nx : p.ny;\r
    var l = n.axis === "x" ? p.ny : p.nx;\r
    var o = i * n.freq - t * n.fall + p.offset * n.freq + sway + (n.wind || 0) * l;\r
    var s = o - Math.floor(o);\r
    return s < n.trail ? 1 - s / n.trail : 0;\r
  }\r
\r
  function squall(p, t) {\r
    var band = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(3 * p.nx - 0.5 * t), 2);\r
    var flake = snowfall(p, t, { fall: 0.26, freq: 5, trail: 0.4, sway: 0.14, wind: 0.8 });\r
    return {\r
      a: 0.04 + 0.95 * band * Math.pow(flake, 1.8),\r
      p: 0.7 * p.offset\r
    };\r
  }\r
\r
  function lerpRGB(a, b, t) {\r
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];\r
  }\r
\r
  function mixPalette(p) {\r
    var e = Math.max(0, Math.min(1, p)) * (PALETTE.length - 1);\r
    var r = Math.floor(e);\r
    var s = e - r;\r
    return lerpRGB(PALETTE[r], PALETTE[Math.min(PALETTE.length - 1, r + 1)], s);\r
  }\r
\r
  var canvas = document.getElementById("storm-canvas");\r
  var host = document.getElementById("storm");\r
  var ctx = canvas.getContext("2d");\r
  var particles = [];\r
  var maskImg = null;\r
  var maskReady = false;\r
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;\r
  var playing = !reduced;\r
  var tNow = 0;\r
  var t0 = performance.now();\r
  var raf = 0;\r
  var visible = true;\r
\r
  function lcg(seed) {\r
    var e = seed >>> 0;\r
    return function () {\r
      e = (1664525 * e + 0x3c6ef35f) >>> 0;\r
      return e / 0xffffffff;\r
    };\r
  }\r
\r
  function makeMask(w, h) {\r
    if (!maskImg || !maskReady || !maskImg.width || !maskImg.height) return null;\r
    var off = document.createElement("canvas");\r
    off.width = w;\r
    off.height = h;\r
    var g = off.getContext("2d");\r
    if (!g) return null;\r
    var scale = Math.min(w / maskImg.width, h / maskImg.height);\r
    var dw = maskImg.width * scale;\r
    var dh = maskImg.height * scale;\r
    g.drawImage(maskImg, (w - dw) / 2, (h - dh) / 2, dw, dh);\r
    var data;\r
    try { data = g.getImageData(0, 0, w, h).data; }\r
    catch (e) { return null; }\r
    return function (x, y) {\r
      var ix = Math.min(w - 1, Math.max(0, Math.round(x)));\r
      var iy = Math.min(h - 1, Math.max(0, Math.round(y)));\r
      var i = (iy * w + ix) * 4;\r
      var lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;\r
      return Math.pow(lum * (data[i + 3] / 255), GAMMA);\r
    };\r
  }\r
\r
  function rebuild() {\r
    var w = host.clientWidth;\r
    var h = host.clientHeight;\r
    if (!w || !h) return;\r
    var dpr = Math.min(window.devicePixelRatio || 1, 2);\r
    canvas.width = Math.max(1, Math.floor(w * dpr));\r
    canvas.height = Math.max(1, Math.floor(h * dpr));\r
    canvas.style.width = w + "px";\r
    canvas.style.height = h + "px";\r
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
\r
    var sample = makeMask(w, h);\r
    var rand = lcg(SEED);\r
    var cols = Math.ceil(w / GAP);\r
    var rows = Math.ceil(h / GAP);\r
    var ox = (w - (cols - 1) * GAP) / 2;\r
    var oy = (h - (rows - 1) * GAP) / 2;\r
    var cx = (cols - 1) / 2;\r
    var cy = (rows - 1) / 2;\r
    var maxd = Math.hypot(cx, cy) || 1;\r
    particles = [];\r
    for (var y = 0; y < rows; y++) {\r
      for (var x = 0; x < cols; x++) {\r
        var format = FORMATS[Math.floor(rand() * FORMATS.length)];\r
        var range = rand() < BIG_CHANCE ? SIZE_BIG : SIZE_SMALL;\r
        var size = range[0] + rand() * (range[1] - range[0]);\r
        var px = ox + x * GAP;\r
        var py = oy + y * GAP;\r
        particles.push({\r
          cx: px,\r
          cy: py,\r
          nx: cols > 1 ? x / (cols - 1) : 0.5,\r
          ny: rows > 1 ? y / (rows - 1) : 0.5,\r
          dist: Math.hypot(x - cx, y - cy) / maxd,\r
          format: format,\r
          size: size,\r
          phase: rand() * Math.PI * 2,\r
          speed: 0.6 + 2.6 * rand(),\r
          offset: rand(),\r
          mask: sample ? sample(px, py) : 1\r
        });\r
      }\r
    }\r
  }\r
\r
  function drawParticle(p, t) {\r
    var field = squall(p, t);\r
    var alpha = field.a;\r
    var rgb = mixPalette(field.p);\r
    alpha = Math.max(0, Math.min(1, alpha));\r
    if (p.mask < 1) alpha = p.mask * (0.3 + 0.7 * alpha);\r
    if (alpha <= 0.005) return;\r
    ctx.fillStyle = "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + alpha + ")";\r
    var hx = p.cx, hy = p.cy, d = p.size, r = d / 2;\r
    if (p.format === "square") ctx.fillRect(hx - r, hy - r, d, d);\r
    else {\r
      ctx.beginPath();\r
      ctx.arc(hx, hy, r, 0, TAU);\r
      ctx.fill();\r
    }\r
  }\r
\r
  function render(t) {\r
    ctx.clearRect(0, 0, canvas.width, canvas.height);\r
    for (var i = 0; i < particles.length; i++) drawParticle(particles[i], t);\r
  }\r
\r
  function apply(t) {\r
    tNow = ((t % DUR) + DUR) % DUR;\r
    render(tNow * SPEED);\r
  }\r
\r
  function tick(now) {\r
    if (playing && visible) {\r
      tNow = ((now - t0) / 1000) % DUR;\r
      render(tNow * SPEED);\r
    }\r
    raf = requestAnimationFrame(tick);\r
  }\r
\r
  function play() {\r
    playing = true;\r
    t0 = performance.now() - tNow * 1000;\r
  }\r
\r
  function pause() {\r
    playing = false;\r
  }\r
\r
  var img = new Image();\r
  img.onload = function () {\r
    maskImg = img;\r
    maskReady = true;\r
    rebuild();\r
    apply(tNow);\r
  };\r
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(WORDMARK);\r
\r
  rebuild();\r
  apply(0);\r
  raf = requestAnimationFrame(tick);\r
\r
  window.addEventListener("resize", function () {\r
    rebuild();\r
    apply(tNow);\r
  });\r
\r
  if (typeof ResizeObserver !== "undefined") {\r
    var lastW = host.clientWidth, lastH = host.clientHeight;\r
    new ResizeObserver(function () {\r
      if (host.clientWidth !== lastW || host.clientHeight !== lastH) {\r
        lastW = host.clientWidth;\r
        lastH = host.clientHeight;\r
        rebuild();\r
        apply(tNow);\r
      }\r
    }).observe(host);\r
  }\r
\r
  if (typeof IntersectionObserver !== "undefined") {\r
    new IntersectionObserver(function (entries) {\r
      var on = entries[0] && entries[0].isIntersecting;\r
      if (on === visible) return;\r
      visible = !!on;\r
      if (visible) t0 = performance.now() - tNow * 1000;\r
    }, { rootMargin: "120px" }).observe(canvas);\r
  }\r
\r
  document.addEventListener("visibilitychange", function () {\r
    if (!document.hidden && playing) t0 = performance.now() - tNow * 1000;\r
  });\r
\r
  window.__DUR = DUR;\r
  window.__seek = function (t) { pause(); apply(t); };\r
  window.__play = play;\r
  window.__pause = pause;\r
  window.__time = function () { return tNow; };\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,N=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Issue 01 — Expanse Field</title>\r
    \r
    <!-- Frameworks & Animations -->\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
</head>\r
<body class="bg-[#f6f5f4] text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white" \r
      style="font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">\r
\r
    <!-- WebGL Background Context -->\r
    <canvas id="glcanvas" class="fixed inset-0 w-full h-full -z-10 pointer-events-none"></canvas>\r
\r
    <!-- Subtle Diagonal Texture Overlay -->\r
    <div class="fixed inset-0 pointer-events-none -z-10" \r
         style="background-image: repeating-linear-gradient(45deg, rgba(0,0,0,0.015) 0, rgba(0,0,0,0.015) 1px, transparent 1px, transparent 6px);">\r
    </div>\r
\r
    <!-- Global Framed Grid System -->\r
    <div class="fixed inset-4 md:inset-6 pointer-events-none z-50 flex flex-col justify-between mix-blend-difference text-white/50"\r
         style="border: 1px solid rgba(255,255,255,0.15); border-image: linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.3), rgba(255,255,255,0.1)) 1;">\r
        \r
        <!-- Corner Brackets -->\r
        <div class="absolute -top-[1px] -left-[1px] w-5 h-5 border-t border-l border-white/60"></div>\r
        <div class="absolute -top-[1px] -right-[1px] w-5 h-5 border-t border-r border-white/60"></div>\r
        <div class="absolute -bottom-[1px] -left-[1px] w-5 h-5 border-b border-l border-white/60"></div>\r
        <div class="absolute -bottom-[1px] -right-[1px] w-5 h-5 border-b border-r border-white/60"></div>\r
\r
        <!-- Structural Guide Lines -->\r
        <div class="absolute left-[33.33%] top-0 bottom-0 w-[1px] bg-white/10 hidden md:block"></div>\r
        <div class="absolute right-[33.33%] top-0 bottom-0 w-[1px] bg-white/10 hidden md:block"></div>\r
    </div>\r
\r
    <!-- Document Content -->\r
    <main class="w-full relative z-10">\r
\r
        <!-- PAGE 01: COVER -->\r
        <section id="cover" class="relative min-h-screen p-6 md:p-12 flex flex-col pt-16 md:pt-24 pb-12">\r
            \r
            <!-- Masthead -->\r
            <header class="flex justify-between items-start mb-16 md:mb-24 relative z-20 mix-blend-difference text-white">\r
                <div class="text-xs uppercase tracking-widest font-medium">Issue Nº 01</div>\r
                <div class="text-xs uppercase tracking-widest font-medium text-right leading-tight">\r
                    Vol. 1 <br>\r
                    <span class="text-white/60">Aura Asset Library</span>\r
                </div>\r
            </header>\r
\r
            <!-- Cover Layout Grid -->\r
            <div class="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20 h-full items-end pb-12 md:pb-0">\r
                \r
                <!-- Left: Typography -->\r
                <div class="col-span-1 md:col-span-2 flex flex-col justify-end order-2 md:order-1">\r
                    <h1 class="text-6xl md:text-[9vw] leading-[0.8] tracking-tight font-semibold mix-blend-difference text-white uppercase" \r
                        style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">\r
                        Digital<br>Artifacts\r
                    </h1>\r
                    <div class="mt-8 md:mt-12 max-w-sm mix-blend-difference text-white/70">\r
                        <p class="text-sm font-normal leading-relaxed">\r
                            Exploring the intersection of generative environments, raw computational textures, and structured grid systems to establish physical presence in the void.\r
                        </p>\r
                    </div>\r
                </div>\r
\r
                <!-- Right: Featured Asset -->\r
                <div class="col-span-1 flex items-center justify-center md:justify-end order-1 md:order-2 h-full pb-8 md:pb-0">\r
                    <div class="relative w-full max-w-sm aspect-[4/5] p-2 bg-black/5 backdrop-blur-md"\r
                         style="border: 1px solid rgba(255,255,255,0.1); border-image: linear-gradient(to bottom right, rgba(255,255,255,0.4), rgba(255,255,255,0.05)) 1;">\r
                         <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4f5668c5-fc4a-44e0-bc5e-a664189d3c31_1600w.jpg" \r
                              class="w-full h-full object-cover filter grayscale contrast-125 opacity-90 mix-blend-luminosity" \r
                              alt="Cover Feature Portrait">\r
                         \r
                         <!-- Image Container Corner Details -->\r
                         <div class="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/60 mix-blend-difference"></div>\r
                         <div class="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/60 mix-blend-difference"></div>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- Footer Barcode -->\r
            <div class="mt-auto flex justify-between items-end relative z-20 mix-blend-difference text-white">\r
                <div class="text-xs font-mono uppercase tracking-widest flex items-center gap-3">\r
                    <iconify-icon icon="solar:barcode-line" class="text-3xl opacity-80" stroke-width="1.5"></iconify-icon>\r
                    <span>978-1-2345-678-0</span>\r
                </div>\r
                <div class="text-[10px] md:text-xs uppercase tracking-widest flex items-center gap-2">\r
                    Scroll <iconify-icon icon="solar:arrow-down-linear" class="text-sm"></iconify-icon>\r
                </div>\r
            </div>\r
        </section>\r
\r
        <!-- PAGE 02: ARTICLE SPREAD -->\r
        <section id="page-2" class="relative min-h-screen bg-[#f6f5f4] p-6 md:p-12 flex flex-col justify-center shadow-[0_-20px_50px_rgba(0,0,0,0.1)]">\r
             <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 h-full items-center">\r
                \r
                <!-- Left Figure -->\r
                <div id="figure-img" class="md:col-span-4 flex flex-col justify-between h-full py-12 md:py-24">\r
                    <div class="text-[10px] uppercase tracking-widest font-medium text-neutral-400 mb-6 border-b border-neutral-300 pb-2 inline-block max-w-fit">\r
                        [ Fig. 01 ]\r
                    </div>\r
                    <div class="relative overflow-hidden aspect-[3/4]">\r
                        <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/724142aa-44a6-48d3-9cf3-761e00d05b78_1600w.jpg" \r
                             class="w-full h-full object-cover filter grayscale contrast-125" \r
                             alt="Deconstructed Pyramid Architecture">\r
                    </div>\r
                    <div class="text-[10px] uppercase tracking-widest mt-6 text-neutral-500 flex justify-between">\r
                        <span>Architecture</span>\r
                        <span>001</span>\r
                    </div>\r
                </div>\r
\r
                <!-- Right Editorial Text -->\r
                <div class="md:col-span-8 md:pl-12 pt-8 md:pt-0">\r
                    <div class="text-xs uppercase tracking-widest font-medium text-neutral-400 mb-8 flex items-center gap-2">\r
                        <iconify-icon icon="solar:document-text-linear" class="text-base"></iconify-icon> Index Introduction\r
                    </div>\r
                    \r
                    <!-- GSAP Stagger Reveal Target -->\r
                    <div id="stagger-text" class="text-3xl md:text-5xl lg:text-[3.5vw] leading-[1.05] tracking-tight font-medium text-neutral-900">\r
                        The evolution of surface interfaces demands a departure from sterile environments. We look towards raw noise and structured grids to ground logic in physical realism.\r
                    </div>\r
\r
                    <div class="mt-12 md:mt-20 flex flex-col md:flex-row gap-8 md:gap-12 text-sm font-normal text-neutral-600 leading-relaxed border-t border-neutral-200 pt-8">\r
                        <p class="flex-1">\r
                            By manipulating fragments of light through mathematical shaders, we simulate the imperfections of analog film. The resulting grain breathes life into rigid columns, oscillating to mimic a natural rhythm within strict constraints.\r
                        </p>\r
                        <p class="flex-1">\r
                            This intersection of organic distortion and rigid geometry creates a meditative atmosphere. It is not merely a background, but a dynamic environment that continuously responds to time and structure.\r
                        </p>\r
                    </div>\r
                </div>\r
             </div>\r
        </section>\r
\r
    </main>\r
\r
    <!-- Logic & Shaders -->\r
    <script>\r
        document.addEventListener("DOMContentLoaded", () => {\r
            \r
            // -----------------------------------------------------\r
            // 1. WebGL Background Setup (Three.js)\r
            // -----------------------------------------------------\r
            const initWebGL = () => {\r
                const canvas = document.getElementById('glcanvas');\r
                const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });\r
                renderer.setSize(window.innerWidth, window.innerHeight);\r
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
\r
                const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);\r
                const scene = new THREE.Scene();\r
                const geometry = new THREE.PlaneGeometry(2, 2);\r
\r
                const uniforms = {\r
                    u_time: { value: 0.0 },\r
                    u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }\r
                };\r
\r
                const material = new THREE.ShaderMaterial({\r
                    uniforms: uniforms,\r
                    vertexShader: \`\r
                        void main() {\r
                            gl_Position = vec4(position, 1.0);\r
                        }\r
                    \`,\r
                    fragmentShader: \`\r
                        uniform vec2 u_resolution;\r
                        uniform float u_time;\r
\r
                        float random(vec2 st) {\r
                            return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);\r
                        }\r
\r
                        void main() {\r
                            vec2 st = gl_FragCoord.xy / u_resolution.xy;\r
                            float numBars = 11.0;\r
                            float barIndex = floor(st.x * numBars);\r
                            float t = barIndex / (numBars - 1.0);\r
\r
                            // Breathing pulse animation\r
                            float anim = sin(u_time * 0.5 + t * 3.0) * 0.025;\r
\r
                            // Curve for horizon line\r
                            float targetHeight = 0.15 + pow(t, 1.3) * 0.5 + anim;\r
\r
                            // Color gradient: Dark base -> Blue/Pink mid -> Cutoff\r
                            vec3 colorBase = vec3(0.04, 0.04, 0.06);\r
                            vec3 colorMid = mix(vec3(0.1, 0.3, 0.8), vec3(0.8, 0.2, 0.5), st.x);\r
                            vec3 color = mix(colorBase, colorMid, smoothstep(0.1, 0.7, st.y));\r
\r
                            // Stepped horizon cutoff matching body background\r
                            if (st.y > targetHeight) {\r
                                gl_FragColor = vec4(0.965, 0.961, 0.957, 1.0); // #f6f5f4\r
                                return;\r
                            }\r
\r
                            // High-frequency film grain\r
                            float noise = random(st * (u_time * 0.1)) * 0.15;\r
                            gl_FragColor = vec4(color + noise, 1.0);\r
                        }\r
                    \`,\r
                    transparent: true\r
                });\r
\r
                const mesh = new THREE.Mesh(geometry, material);\r
                scene.add(mesh);\r
\r
                const animate = (time) => {\r
                    uniforms.u_time.value = time * 0.001;\r
                    renderer.render(scene, camera);\r
                    requestAnimationFrame(animate);\r
                };\r
                requestAnimationFrame(animate);\r
\r
                window.addEventListener('resize', () => {\r
                    renderer.setSize(window.innerWidth, window.innerHeight);\r
                    uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);\r
                });\r
            };\r
\r
            // -----------------------------------------------------\r
            // 2. GSAP Interactions & Masked Text Reveal\r
            // -----------------------------------------------------\r
            const initGSAP = () => {\r
                gsap.registerPlugin(ScrollTrigger);\r
\r
                // Entry Animation for Cover\r
                const tl = gsap.timeline({ defaults: { ease: "expo.out" } });\r
                tl.fromTo("#cover h1", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 2, delay: 0.2 })\r
                  .fromTo("#cover p", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.5 }, "-=1.5")\r
                  .fromTo("#cover img", { scale: 1.1, filter: "blur(10px)", opacity: 0 }, { scale: 1, filter: "blur(0px)", opacity: 0.9, duration: 2.5 }, "-=1.8");\r
\r
                // Text Splitter Utility for Masked Reveal\r
                const textElement = document.getElementById('stagger-text');\r
                const words = textElement.innerText.trim().split(' ');\r
                textElement.innerHTML = '';\r
\r
                words.forEach(word => {\r
                    const wordWrap = document.createElement('span');\r
                    // Style inline to avoid external CSS\r
                    wordWrap.style.display = 'inline-block';\r
                    wordWrap.style.overflow = 'hidden';\r
                    wordWrap.style.marginRight = '0.2em';\r
                    wordWrap.style.paddingBottom = '0.1em'; // Prevent clipping bottom of letters\r
                    wordWrap.style.verticalAlign = 'top';\r
\r
                    const innerSpan = document.createElement('span');\r
                    innerSpan.innerText = word;\r
                    innerSpan.style.display = 'inline-block';\r
                    innerSpan.classList.add('reveal-word');\r
\r
                    wordWrap.appendChild(innerSpan);\r
                    textElement.appendChild(wordWrap);\r
                });\r
\r
                // ScrollTrigger: Masked Stagger Reveal\r
                gsap.fromTo('.reveal-word', \r
                    { y: '110%', rotationZ: 4 }, \r
                    {\r
                        y: '0%',\r
                        rotationZ: 0,\r
                        duration: 1.2,\r
                        ease: "power4.out",\r
                        stagger: 0.03,\r
                        scrollTrigger: {\r
                            trigger: '#stagger-text',\r
                            start: "top 85%",\r
                            toggleActions: "play none none reverse"\r
                        }\r
                    }\r
                );\r
\r
                // Subtle Image Parallax on Page 2\r
                gsap.fromTo('#figure-img img', \r
                    { yPercent: -15, scale: 1.1 },\r
                    {\r
                        yPercent: 15,\r
                        scale: 1,\r
                        ease: "none",\r
                        scrollTrigger: {\r
                            trigger: '#page-2',\r
                            start: "top bottom",\r
                            end: "bottom top",\r
                            scrub: true\r
                        }\r
                    }\r
                );\r
            };\r
\r
            // Initialize\r
            initWebGL();\r
            initGSAP();\r
        });\r
    <\/script>\r
</body>\r
</html>`,U=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Component Preview</title>\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
  <style>\r
    html, body {\r
      height: 100%;\r
      margin: 0;\r
      padding: 0;\r
    }\r
    body {\r
      height: 100%;\r
      overflow: auto;\r
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\r
      background: #ffffff;\r
      color: #000000;\r
    }\r
    .component-wrapper {\r
      width: 100%;\r
      height: 100%;\r
      padding: 0;\r
      box-sizing: border-box;\r
      overflow: auto;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="component-wrapper">\r
    <html><head></head><body><button type="button" class="button">\r
  <div class="points_wrapper">\r
    <i class="point"></i>\r
    <i class="point"></i>\r
    <i class="point"></i>\r
    <i class="point"></i>\r
    <i class="point"></i>\r
    <i class="point"></i>\r
    <i class="point"></i>\r
    <i class="point"></i>\r
    <i class="point"></i>\r
    <i class="point"></i>\r
  </div>\r
\r
  <span class="inner">\r
    Sign Up\r
    <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5">\r
      <path d="M5 12h14"></path>\r
      <path d="m12 5 7 7-7 7"></path>\r
    </svg>\r
  </span>\r
  <style>\r
    .button {\r
      cursor: pointer;\r
      position: relative;\r
      display: inline-flex;\r
      align-items: center;\r
      justify-content: center;\r
      overflow: hidden;\r
      transition: all 0.25s ease;\r
      background: radial-gradient(65.28% 65.28% at 50% 100%,\r
          rgba(34, 211, 238, 0.8) 0%,\r
          rgba(34, 211, 238, 0) 100%),\r
        linear-gradient(0deg, #2563eb, #2563eb);\r
      border-radius: 0.75rem;\r
      border: none;\r
      outline: none;\r
      padding: 12px 18px;\r
      min-height: 48px;\r
      min-width: 102px;\r
    }\r
  \r
    .button::before,\r
    .button::after {\r
      content: "";\r
      position: absolute;\r
      transition: all 0.5s ease-in-out;\r
      z-index: 0;\r
    }\r
  \r
    .button::before {\r
      inset: 1px;\r
      background: linear-gradient(177.95deg,\r
          rgba(255, 255, 255, 0.19) 0%,\r
          rgba(255, 255, 255, 0) 100%);\r
      border-radius: calc(0.75rem - 1px);\r
    }\r
  \r
    .button::after {\r
      inset: 2px;\r
      background: radial-gradient(65.28% 65.28% at 50% 100%,\r
          rgba(34, 211, 238, 0.8) 0%,\r
          rgba(34, 211, 238, 0) 100%),\r
        linear-gradient(0deg, #2563eb, #2563eb);\r
      border-radius: calc(0.75rem - 2px);\r
    }\r
  \r
    .button:active {\r
      transform: scale(0.95);\r
    }\r
  \r
    .points_wrapper {\r
      overflow: hidden;\r
      width: 100%;\r
      height: 100%;\r
      pointer-events: none;\r
      position: absolute;\r
      z-index: 1;\r
    }\r
  \r
    .points_wrapper .point {\r
      bottom: -10px;\r
      position: absolute;\r
      animation: floating-points infinite ease-in-out;\r
      pointer-events: none;\r
      width: 2px;\r
      height: 2px;\r
      background-color: #fff;\r
      border-radius: 9999px;\r
    }\r
  \r
    @keyframes floating-points {\r
      0% {\r
        transform: translateY(0);\r
      }\r
  \r
      85% {\r
        opacity: 0;\r
      }\r
  \r
      100% {\r
        transform: translateY(-55px);\r
        opacity: 0;\r
      }\r
    }\r
  \r
    .points_wrapper .point:nth-child(1) {\r
      left: 10%;\r
      opacity: 1;\r
      animation-duration: 2.35s;\r
      animation-delay: 0.2s;\r
    }\r
  \r
    .points_wrapper .point:nth-child(2) {\r
      left: 30%;\r
      opacity: 0.7;\r
      animation-duration: 2.5s;\r
      animation-delay: 0.5s;\r
    }\r
  \r
    .points_wrapper .point:nth-child(3) {\r
      left: 25%;\r
      opacity: 0.8;\r
      animation-duration: 2.2s;\r
      animation-delay: 0.1s;\r
    }\r
  \r
    .points_wrapper .point:nth-child(4) {\r
      left: 44%;\r
      opacity: 0.6;\r
      animation-duration: 2.05s;\r
    }\r
  \r
    .points_wrapper .point:nth-child(5) {\r
      left: 50%;\r
      opacity: 1;\r
      animation-duration: 1.9s;\r
    }\r
  \r
    .points_wrapper .point:nth-child(6) {\r
      left: 75%;\r
      opacity: 0.5;\r
      animation-duration: 1.5s;\r
      animation-delay: 1.5s;\r
    }\r
  \r
    .points_wrapper .point:nth-child(7) {\r
      left: 88%;\r
      opacity: 0.9;\r
      animation-duration: 2.2s;\r
      animation-delay: 0.2s;\r
    }\r
  \r
    .points_wrapper .point:nth-child(8) {\r
      left: 58%;\r
      opacity: 0.8;\r
      animation-duration: 2.25s;\r
      animation-delay: 0.2s;\r
    }\r
  \r
    .points_wrapper .point:nth-child(9) {\r
      left: 98%;\r
      opacity: 0.6;\r
      animation-duration: 2.6s;\r
      animation-delay: 0.1s;\r
    }\r
  \r
    .points_wrapper .point:nth-child(10) {\r
      left: 65%;\r
      opacity: 1;\r
      animation-duration: 2.5s;\r
      animation-delay: 0.2s;\r
    }\r
  \r
    .inner {\r
      z-index: 2;\r
      gap: 6px;\r
      position: relative;\r
      width: 100%;\r
      color: white;\r
      display: inline-flex;\r
      align-items: center;\r
      justify-content: center;\r
      font-size: 16px;\r
      font-weight: 500;\r
      line-height: 1.5;\r
      transition: color 0.2s ease-in-out;\r
    }\r
  \r
    .inner svg.icon {\r
      width: 18px;\r
      height: 18px;\r
      transition: transform 0.3s ease;\r
      stroke: white;\r
      fill: none;\r
    }\r
  \r
    .button:hover svg.icon {\r
      transform: translateX(2px);\r
    }\r
  \r
    .button:hover svg.icon path {\r
      animation: dash 0.8s linear forwards;\r
    }\r
  \r
    @keyframes dash {\r
      0% {\r
        stroke-dasharray: 0, 20;\r
        stroke-dashoffset: 0;\r
      }\r
  \r
      50% {\r
        stroke-dasharray: 10, 10;\r
        stroke-dashoffset: -5;\r
      }\r
  \r
      100% {\r
        stroke-dasharray: 20, 0;\r
        stroke-dashoffset: -10;\r
      }\r
    }\r
  </style>\r
</button></body></html>\r
  </div>\r
  \r
    <script>\r
      (function() {\r
        function checkAndCenter() {\r
          // Use double requestAnimationFrame to ensure DOM is fully painted and layout is stable\r
          requestAnimationFrame(function() {\r
            requestAnimationFrame(function() {\r
              const wrapper = document.querySelector('.component-wrapper');\r
              if (!wrapper) return;\r
              \r
              // Get all child elements\r
              const children = Array.from(wrapper.children);\r
              if (children.length === 0) return;\r
              \r
              // Temporarily override wrapper styles to shrink-wrap for measurement\r
              // Set inline styles to shrink-wrap (inline styles override CSS)\r
              wrapper.style.display = 'inline-block';\r
              wrapper.style.width = 'auto';\r
              wrapper.style.height = 'auto';\r
              wrapper.style.overflow = 'visible';\r
              wrapper.style.boxSizing = 'content-box';\r
              \r
              // Force multiple reflows to ensure styles are fully applied\r
              void wrapper.offsetHeight;\r
              void wrapper.offsetWidth;\r
              void wrapper.offsetHeight;\r
              \r
              // Measure the wrapper's content size\r
              const contentWidth = wrapper.offsetWidth;\r
              const contentHeight = wrapper.offsetHeight;\r
              \r
              // Restore original styles by removing inline styles we added\r
              wrapper.style.removeProperty('display');\r
              wrapper.style.removeProperty('width');\r
              wrapper.style.removeProperty('height');\r
              wrapper.style.removeProperty('overflow');\r
              wrapper.style.removeProperty('box-sizing');\r
              \r
              // If content is less than 500x500, center it\r
              if (contentWidth > 0 && contentHeight > 0 && contentWidth < 500 && contentHeight < 500) {\r
                wrapper.style.display = 'flex';\r
                wrapper.style.alignItems = 'center';\r
                wrapper.style.justifyContent = 'center';\r
              }\r
            });\r
          });\r
        }\r
        \r
        // Check immediately and after delays to ensure content is rendered and styled\r
        function runChecks() {\r
          checkAndCenter();\r
          setTimeout(checkAndCenter, 50);\r
          setTimeout(checkAndCenter, 150);\r
          setTimeout(checkAndCenter, 300);\r
          setTimeout(checkAndCenter, 500);\r
          setTimeout(checkAndCenter, 1000);\r
        }\r
        \r
        if (document.readyState === 'loading') {\r
          document.addEventListener('DOMContentLoaded', runChecks);\r
        } else {\r
          runChecks();\r
        }\r
        \r
        // Also check when images or other resources load\r
        window.addEventListener('load', () => {\r
          setTimeout(checkAndCenter, 100);\r
          setTimeout(checkAndCenter, 300);\r
        });\r
        \r
        // Use ResizeObserver to detect size changes\r
        if (window.ResizeObserver) {\r
          setTimeout(() => {\r
            const wrapper = document.querySelector('.component-wrapper');\r
            if (wrapper) {\r
              const observer = new ResizeObserver(() => {\r
                setTimeout(checkAndCenter, 50);\r
              });\r
              observer.observe(wrapper);\r
            }\r
          }, 500);\r
        }\r
      })();\r
    <\/script>\r
  \r
</body>\r
</html>\r
`,Y=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\r
<title>New Grainient Collection Added — motion</title>\r
<style>\r
  html,body{margin:0;height:100%;background:#000;overflow:hidden}\r
  body{-webkit-font-smoothing:antialiased}\r
  canvas{display:block;width:100vw;height:100vh}\r
</style>\r
</head>\r
<body>\r
<canvas id="stage"></canvas>\r
<script>\r
(function(){\r
'use strict';\r
\r
/* ------------------------------------------------------------------ *\r
 * Design frame: 2962 x 2160.  Every length below is in that space.\r
 * ------------------------------------------------------------------ */\r
var DW = 2962, DH = 2160, DASP = DW / DH;\r
\r
var RING = {\r
  cx: 1484, cy: 1108,   /* projected ring centre                        */\r
  a: 712,               /* projected semi-major axis (px)               */\r
  ratio: 0.492,         /* semi-minor / semi-major -> plane tilt 60.5deg */\r
  axis: 25.5,           /* screen angle of the major axis (deg, y down)  */\r
  n: 12,                /* tiles                                         */\r
  tile: 346,            /* tile side in ring units (R = a)               */\r
  radius: 0.22,         /* corner radius as a fraction of the side       */\r
  dist: 13,             /* camera distance in ring radii                 */\r
  phase: 93             /* psi of tile 0 at t = 0 (deg)                  */\r
};\r
\r
var DUR = 15.015;       /* one full revolution = a seamless loop */\r
\r
var HEAD = [\r
  { s:'NEW GRAINIENT',    top:930,  w:1370, fill:'#d0d0d0' },\r
  { s:'COLLECTION ADDED', top:1114, w:1775, fill:'#ffffff' }\r
];\r
var CAP = 142;          /* headline cap height */\r
var SMALL = 22;         /* small-label cap height */\r
\r
var SANS = '"Helvetica Neue",Helvetica,"Inter",Arial,system-ui,sans-serif';\r
\r
/* ------------------------------------------------------------------ *\r
 * Deterministic noise\r
 * ------------------------------------------------------------------ */\r
function rng(seed){\r
  var s = seed >>> 0;\r
  return function(){\r
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;\r
    return s / 4294967296;\r
  };\r
}\r
\r
function mkc(w,h){\r
  var c = document.createElement('canvas');\r
  c.width = w; c.height = h;\r
  return c;\r
}\r
\r
/* ------------------------------------------------------------------ *\r
 * Tile artwork — eleven grainy gradient "wallpapers"\r
 * ------------------------------------------------------------------ */\r
var TS = 512;                       /* texture resolution */\r
var grainTile = (function(){\r
  var c = mkc(160,160), x = c.getContext('2d'), d = x.createImageData(160,160), r = rng(0x51F3);\r
  for (var i = 0; i < d.data.length; i += 4){\r
    var v = 128 + (r() - 0.5) * 116;\r
    d.data[i] = d.data[i+1] = d.data[i+2] = v;\r
    d.data[i+3] = 255;\r
  }\r
  x.putImageData(d,0,0);\r
  return c;\r
})();\r
\r
function lin(x,x0,y0,x1,y1,stops){\r
  var g = x.createLinearGradient(x0*TS,y0*TS,x1*TS,y1*TS);\r
  for (var i=0;i<stops.length;i++) g.addColorStop(stops[i][0],stops[i][1]);\r
  return g;\r
}\r
function rad(x,cx,cy,r,stops,r0){\r
  var g = x.createRadialGradient(cx*TS,cy*TS,(r0||0)*TS,cx*TS,cy*TS,r*TS);\r
  for (var i=0;i<stops.length;i++) g.addColorStop(stops[i][0],stops[i][1]);\r
  return g;\r
}\r
function fill(x,style){ x.fillStyle = style; x.fillRect(0,0,TS,TS); }\r
\r
/* soft blurred stroke: draw off-canvas and keep only its shadow */\r
function band(x,pts,color,width,blur,passes){\r
  x.save();\r
  x.translate(-2*TS,0);\r
  x.shadowOffsetX = 2*TS; x.shadowBlur = blur*TS; x.shadowColor = color;\r
  x.strokeStyle = color; x.lineWidth = width*TS; x.lineCap='round'; x.lineJoin='round';\r
  x.beginPath();\r
  x.moveTo(pts[0][0]*TS,pts[0][1]*TS);\r
  for (var i=1;i<pts.length-1;i+=2){\r
    x.quadraticCurveTo(pts[i][0]*TS,pts[i][1]*TS,pts[i+1][0]*TS,pts[i+1][1]*TS);\r
  }\r
  for (var p=0;p<(passes||1);p++) x.stroke();\r
  x.restore();\r
}\r
function glow(x,cx,cy,r,color,mode){\r
  x.save();\r
  x.globalCompositeOperation = mode || 'lighter';\r
  x.fillStyle = rad(x,cx,cy,r,[[0,color],[1,'rgba(0,0,0,0)']]);\r
  x.fillRect(0,0,TS,TS);\r
  x.restore();\r
}\r
\r
/* a wavy spine across the tile, used for silk bands and chrome folds */\r
function spine(y0,amp,ph,tilt){\r
  var p = [], i, u;\r
  for (i=0;i<5;i++){ u = -0.12 + i*0.31; p.push([u, y0 + amp*Math.sin(ph + u*4.2) + tilt*u]); }\r
  return p;\r
}\r
/* one wavy edge across the tile */\r
function wavy(x,y0,ph,amp,freq,tilt){\r
  var i,u,y;\r
  x.beginPath();\r
  for (i=0;i<=10;i++){\r
    u = -0.12 + i*0.124; y = y0 + amp*Math.sin(ph + u*freq) + (tilt||0)*u;\r
    if (i===0) x.moveTo(u*TS,y*TS); else x.lineTo(u*TS,y*TS);\r
  }\r
}\r
function wavyStroke(x,y0,ph,amp,freq,tilt,color,w,blur){\r
  x.save();\r
  x.translate(-2*TS,0);\r
  x.shadowOffsetX = 2*TS; x.shadowBlur = blur*TS; x.shadowColor = color;\r
  x.strokeStyle = color; x.lineWidth = w*TS; x.lineCap = 'round';\r
  wavy(x,y0,ph,amp,freq,tilt); x.stroke(); x.stroke();\r
  x.restore();\r
}\r
/* closed band between two wavy edges */\r
function bandPath(x,y0,h,ph,amp,freq,tilt){\r
  var i,u;\r
  x.beginPath();\r
  for (i=0;i<=10;i++){\r
    u = -0.12 + i*0.124;\r
    x.lineTo(u*TS, (y0 + amp*Math.sin(ph+u*freq) + tilt*u)*TS);\r
  }\r
  for (i=10;i>=0;i--){\r
    u = -0.12 + i*0.124;\r
    x.lineTo(u*TS, (y0 + h + amp*0.62*Math.sin(ph+1.9+u*freq*0.86) + tilt*u)*TS);\r
  }\r
  x.closePath();\r
}\r
/* folded liquid-chrome sheet: dark body, hot crest, iridescent underside */\r
function chrome(x,y0,h,ph,amp,freq,tilt,hot){\r
  x.save();\r
  x.translate(-2*TS,0);\r
  x.shadowOffsetX = 2*TS; x.shadowBlur = 0.06*TS; x.shadowColor = 'rgba(132,12,0,0.9)';\r
  x.fillStyle = '#000';\r
  bandPath(x,y0-0.018,h+0.036,ph,amp,freq,tilt); x.fill(); x.fill();\r
  x.restore();\r
\r
  x.save();\r
  bandPath(x,y0,h,ph,amp,freq,tilt); x.clip();\r
  var g = x.createLinearGradient(0,(y0-0.03)*TS,0,(y0+h+0.03)*TS);\r
  g.addColorStop(0,   'rgba(8,0,2,1)');\r
  g.addColorStop(0.12,'rgba(58,2,6,1)');\r
  g.addColorStop(0.3, 'rgba(146,10,8,1)');\r
  g.addColorStop(0.43,'rgba(220,42,16,1)');\r
  g.addColorStop(0.49, hot || 'rgba(255,206,132,1)');\r
  g.addColorStop(0.56,'rgba(206,28,12,1)');\r
  g.addColorStop(0.72,'rgba(90,4,6,1)');\r
  g.addColorStop(0.88,'rgba(26,0,4,1)');\r
  g.addColorStop(1,   'rgba(5,0,2,1)');\r
  x.fillStyle = g; x.fillRect(0,0,TS,TS);\r
  x.restore();\r
\r
  wavyStroke(x,y0+0.004,ph,amp,freq,tilt,'rgba(255,238,214,0.55)',0.005,0.004);\r
  wavyStroke(x,y0+h-0.006,ph+1.9,amp*0.62,freq*0.86,tilt,'rgba(40,220,200,0.42)',0.008,0.009);\r
  wavyStroke(x,y0+h+0.012,ph+1.9,amp*0.62,freq*0.86,tilt,'rgba(170,230,80,0.28)',0.006,0.008);\r
}\r
/* sink one side of the tile back into shadow so the mass reads as a fold, not a ribbon */\r
function shade(x,x0,x1,strength){\r
  x.save();\r
  var g = x.createLinearGradient(x0*TS,0,x1*TS,0);\r
  g.addColorStop(0,'rgba(0,0,0,0)');\r
  g.addColorStop(0.55,'rgba(0,0,0,'+(strength*0.7).toFixed(2)+')');\r
  g.addColorStop(1,'rgba(0,0,0,'+strength.toFixed(2)+')');\r
  x.fillStyle = g; x.fillRect(0,0,TS,TS);\r
  x.restore();\r
}\r
\r
var ART = [\r
/* 0 — violet field with a dark torus punched through it */\r
function(x){\r
  fill(x, rad(x,0.5,0.48,0.82,[\r
    [0,'#020105'],[0.3,'#030106'],[0.37,'#1d0a48'],[0.46,'#4f2c94'],\r
    [0.54,'#38167e'],[0.66,'#22084e'],[0.86,'#0a0218'],[1,'#04010a']]));\r
  glow(x,0.3,0.24,0.4,'rgba(96,66,180,0.4)');\r
  glow(x,0.76,0.8,0.3,'rgba(52,18,110,0.35)');\r
},\r
/* 1 — white silk, magenta + orange flow */\r
function(x){\r
  fill(x,'#fbf9fb');\r
  band(x,spine(0.52,0.09,0.6,-0.18),'rgba(236,44,140,0.92)',0.19,0.055,2);\r
  band(x,spine(0.66,0.07,2.2,-0.14),'rgba(255,96,26,0.9)',0.16,0.05,2);\r
  band(x,spine(0.4,0.06,3.4,-0.1),'rgba(70,120,255,0.55)',0.09,0.05,1);\r
  band(x,spine(0.58,0.08,1.2,-0.16),'rgba(255,255,255,0.9)',0.05,0.03,2);\r
  band(x,spine(0.86,0.05,0.2,-0.05),'rgba(150,40,200,0.5)',0.1,0.06,1);\r
  glow(x,0.22,0.14,0.46,'rgba(255,255,255,0.85)');\r
},\r
/* 2 — deep blue, near-black in the far corner */\r
function(x){\r
  fill(x, lin(x,0.98,0,0.06,1,[\r
    [0,'#01020e'],[0.3,'#03082e'],[0.56,'#0820c4'],[0.76,'#1a4dff'],[0.95,'#7ea8ff'],[1,'#b6ccff']]));\r
  glow(x,0.2,0.86,0.3,'rgba(176,206,255,0.8)');\r
  glow(x,0.06,0.98,0.22,'rgba(226,120,220,0.55)');\r
  glow(x,0.92,0.06,0.44,'rgba(0,0,8,0.75)','source-over');\r
},\r
/* 3 — pale blue horizon crossed by a coral band */\r
function(x){\r
  fill(x, lin(x,0.08,0,0,1,[\r
    [0,'#9dbccd'],[0.14,'#5b87ad'],[0.26,'#245693'],[0.36,'#7793a8'],\r
    [0.45,'#e2523a'],[0.52,'#e07a5e'],[0.58,'#82aec8'],[0.68,'#2467a8'],\r
    [0.8,'#0e3970'],[0.92,'#081c40'],[1,'#051026']]));\r
  band(x,spine(0.42,0.02,1.0,0.03),'rgba(240,140,105,0.45)',0.05,0.03,1);\r
  band(x,spine(0.63,0.02,2.4,-0.03),'rgba(150,200,235,0.4)',0.05,0.03,1);\r
},\r
/* 4 — navy rising into violet-blue */\r
function(x){\r
  fill(x, lin(x,0.88,0.04,0.14,0.96,[\r
    [0,'#010103'],[0.34,'#030316'],[0.58,'#0d066a'],[0.78,'#2a10b8'],[0.93,'#5a38e0'],[1,'#8464f4']]));\r
  glow(x,0.14,0.92,0.3,'rgba(110,86,210,0.55)');\r
  glow(x,0.9,0.08,0.42,'rgba(0,0,4,0.75)','source-over');\r
},\r
/* 5 — nearly black, a dim red-brown smear */\r
function(x){\r
  fill(x,'#020104');\r
  band(x,spine(0.46,0.07,1.4,-0.1),'rgba(88,30,18,0.7)',0.24,0.13,2);\r
  band(x,spine(0.44,0.07,1.4,-0.1),'rgba(168,64,36,0.45)',0.08,0.07,1);\r
  glow(x,0.16,0.2,0.32,'rgba(20,30,64,0.35)');\r
  glow(x,0.9,0.88,0.22,'rgba(70,64,110,0.3)');\r
},\r
/* 6 — pale silk, lavender + amber flow */\r
function(x){\r
  fill(x,'#e3dcec');\r
  band(x,spine(0.42,0.1,2.6,0.16),'rgba(132,58,220,0.9)',0.18,0.055,2);\r
  band(x,spine(0.6,0.09,1.1,0.2),'rgba(240,104,20,0.92)',0.16,0.05,2);\r
  band(x,spine(0.5,0.09,2.0,0.18),'rgba(245,40,140,0.65)',0.1,0.045,1);\r
  band(x,spine(0.55,0.09,1.6,0.18),'rgba(255,255,255,0.8)',0.04,0.03,2);\r
  glow(x,0.82,0.94,0.36,'rgba(255,255,255,0.7)');\r
  glow(x,0.08,0.08,0.26,'rgba(60,40,110,0.4)','source-over');\r
},\r
/* 7 — amber corner, red chrome fold with cyan fringe */\r
function(x){\r
  fill(x,'#12030a');\r
  glow(x,0.02,0.04,0.42,'rgba(255,142,36,0.85)');\r
  glow(x,0.5,0.5,0.62,'rgba(178,26,14,0.8)');\r
  chrome(x,0.18,0.58,1.1,0.07,4.2,-0.1,'rgba(255,216,158,1)');\r
  shade(x,0.55,1.2,0.45);\r
  glow(x,0.94,0.94,0.3,'rgba(60,14,96,0.45)');\r
},\r
/* 8 — red chrome, cyan and lime fringes, purple shadow */\r
function(x){\r
  fill(x,'#040103');\r
  glow(x,0.4,0.46,0.5,'rgba(48,14,10,0.8)');\r
  chrome(x,0.3,0.44,2.4,0.06,4.8,0.1,'rgba(255,190,110,1)');\r
  shade(x,0.3,1.15,0.72);\r
  band(x,spine(0.9,0.05,0.4,0.1),'rgba(70,16,110,0.45)',0.12,0.08,1);\r
},\r
/* 9 — dark navy above, red chrome band below */\r
function(x){\r
  fill(x, lin(x,0.4,0,0.6,1,[[0,'#03040e'],[0.42,'#060a22'],[0.72,'#070412'],[1,'#030106']]));\r
  glow(x,0.28,0.14,0.42,'rgba(18,32,84,0.55)');\r
  chrome(x,0.6,0.3,0.9,0.05,3.8,-0.08,'rgba(255,198,120,1)');\r
  shade(x,0.3,1.1,0.8);\r
},\r
/* 10 — chrome fold above, blue-pink streaks over a pale plate */\r
function(x){\r
  fill(x,'#050208');\r
  chrome(x,0.02,0.34,2.0,0.045,4.4,-0.07,'rgba(255,206,132,1)');\r
  shade(x,0.45,1.1,0.7);\r
  x.save();\r
  x.beginPath(); x.moveTo(0,TS*0.72); x.lineTo(TS,TS*0.56); x.lineTo(TS,TS); x.lineTo(0,TS); x.closePath();\r
  x.clip();\r
  fill(x, lin(x,0,0.5,0.4,1,[[0,'#cfd6dc'],[0.6,'#e8eaee'],[1,'#f4f5f7']]));\r
  band(x,spine(0.7,0.03,1.0,-0.1),'rgba(245,44,96,0.8)',0.055,0.03,2);\r
  band(x,spine(0.76,0.03,1.6,-0.1),'rgba(30,146,245,0.75)',0.045,0.026,2);\r
  band(x,spine(0.82,0.03,2.2,-0.08),'rgba(245,130,54,0.5)',0.035,0.026,1);\r
  x.restore();\r
},\r
/* 11 — pale plate lit by streaks of pink light */\r
function(x){\r
  fill(x,'#08050a');\r
  var i;\r
  for (i=0;i<9;i++){\r
    var y0 = 0.06 + i*0.045, a = 0.8 - i*0.06;\r
    band(x,spine(y0,0.02,0.4+i*0.5,-0.2),\r
         'rgba('+(250-i*3)+','+(30+i*15)+','+(80+i*5)+','+a.toFixed(2)+')',0.032,0.018,2);\r
  }\r
  band(x,spine(0.28,0.02,1.2,-0.18),'rgba(255,120,72,0.55)',0.05,0.035,1);\r
  band(x,spine(0.14,0.02,2.4,-0.2),'rgba(120,190,255,0.4)',0.03,0.02,1);\r
  x.save();\r
  x.beginPath(); x.moveTo(0,TS*0.72); x.lineTo(TS,TS*0.4); x.lineTo(TS,TS); x.lineTo(0,TS); x.closePath();\r
  x.clip();\r
  fill(x, lin(x,0.1,0.4,0.6,1,[[0,'#c6c7cd'],[0.5,'#e2e2e6'],[1,'#f2f2f4']]));\r
  x.restore();\r
}\r
];\r
\r
function roundRectPath(x,w,h,r){\r
  x.beginPath();\r
  x.moveTo(-w/2+r,-h/2);\r
  x.lineTo(w/2-r,-h/2); x.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);\r
  x.lineTo(w/2,h/2-r);  x.quadraticCurveTo(w/2,h/2,w/2-r,h/2);\r
  x.lineTo(-w/2+r,h/2); x.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);\r
  x.lineTo(-w/2,-h/2+r);x.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);\r
  x.closePath();\r
}\r
\r
function buildTextures(){\r
  var front = [], back = [];\r
  for (var i=0;i<ART.length;i++){\r
    var c = mkc(TS,TS), x = c.getContext('2d');\r
    ART[i](x);\r
    /* film grain */\r
    x.save();\r
    x.globalCompositeOperation = 'overlay';\r
    x.globalAlpha = 0.15;\r
    var p = x.createPattern(grainTile,'repeat');\r
    x.fillStyle = p; x.fillRect(0,0,TS,TS);\r
    x.restore();\r
    front.push(c);\r
\r
    /* reverse side: darker and washed out */\r
    var d = mkc(TS,TS), y = d.getContext('2d');\r
    y.drawImage(c,0,0);\r
    y.globalCompositeOperation = 'saturation';\r
    y.fillStyle = 'rgba(128,128,128,0.2)'; y.fillRect(0,0,TS,TS);\r
    y.globalCompositeOperation = 'multiply';\r
    y.fillStyle = 'rgba(6,8,18,0.75)'; y.fillRect(0,0,TS,TS);\r
    back.push(d);\r
  }\r
  return { front: front, back: back };\r
}\r
var TEX = buildTextures();\r
\r
/* ------------------------------------------------------------------ *\r
 * Ring geometry.  u / v span the ring plane; z points at the viewer.\r
 * ------------------------------------------------------------------ */\r
var ax = RING.axis * Math.PI/180, cf = RING.ratio, sf = Math.sqrt(1-cf*cf);\r
var U = [Math.cos(ax), Math.sin(ax), 0];\r
var V = [-Math.sin(ax)*cf, Math.cos(ax)*cf, sf];\r
var AXIS = [                                    /* U x V — the ring's own axis */\r
  U[1]*V[2]-U[2]*V[1],\r
  U[2]*V[0]-U[0]*V[2],\r
  U[0]*V[1]-U[1]*V[0]\r
];\r
\r
/* ------------------------------------------------------------------ *\r
 * Canvas + layout\r
 * ------------------------------------------------------------------ */\r
var cv = document.getElementById('stage'), ctx = cv.getContext('2d');\r
var W = 0, H = 0, K = 1, OX = 0, OY = 0, headLayer = null, labelLayer = null;\r
\r
function d2sx(x){ return OX + x*K; }\r
function d2sy(y){ return OY + y*K; }\r
\r
/* draw text whose inked box matches a target: capHeight and (optional) width */\r
function fitText(x,str,font,weight,cap,cx,capTop,targetW,color,align){\r
  var probe = 100;\r
  x.font = weight+' '+probe+'px '+font;\r
  var m = x.measureText('H');\r
  var capUnit = (m.actualBoundingBoxAscent||71) / probe;\r
  var size = cap / capUnit;\r
  x.font = weight+' '+size+'px '+font;\r
  var mm = x.measureText(str);\r
  var inkW = (mm.actualBoundingBoxRight||mm.width) + (mm.actualBoundingBoxLeft||0);\r
  var sx = targetW ? targetW / inkW : 1;\r
  x.save();\r
  x.fillStyle = color;\r
  x.textBaseline = 'alphabetic';\r
  x.translate(cx, capTop + cap);\r
  x.scale(sx,1);\r
  x.textAlign = align || 'center';\r
  var left = (mm.actualBoundingBoxLeft||0);\r
  x.fillText(str, align === 'left' ? left : 0, 0);\r
  x.restore();\r
  return inkW*sx;\r
}\r
\r
function buildHead(){\r
  headLayer = mkc(Math.max(1,W), Math.max(1,H));\r
  var x = headLayer.getContext('2d');\r
  for (var i=0;i<HEAD.length;i++){\r
    var h = HEAD[i];\r
    fitText(x, h.s, SANS, '700', CAP*K, d2sx(1481), d2sy(h.top), h.w*K, h.fill);\r
  }\r
}\r
\r
function buildLabels(){\r
  labelLayer = mkc(Math.max(1,W), Math.max(1,H));\r
  var x = labelLayer.getContext('2d');\r
  var cap = SMALL*K, dim = '#b0b0b0', pad = 88*K;\r
  /* corner marks hug the viewport so the frame reads at any aspect */\r
  x.save();\r
  x.fillStyle = dim; x.textBaseline = 'alphabetic'; x.textAlign = 'left';\r
  var f = '400 ' + (cap/0.717) + 'px ' + SANS;\r
  x.font = f;\r
  if (x.letterSpacing !== undefined) x.letterSpacing = (0.03*cap)+'px';\r
  x.fillText('VOID BLUE   /   GRADIENT STRIPS   /   RED AURA', pad, pad + cap);\r
  x.fillText('2026', pad, H - pad);\r
  x.textAlign = 'right';\r
  x.fillText('GRAINIENT.SUPPLY', W - pad, H - pad);\r
  x.restore();\r
\r
  /* the two notes flanking the headline sit with the ring */\r
  var pitch = 33*K;\r
  var L = ['(50+) Gradients','Backgrounds','Added,'];\r
  for (var i=0;i<L.length;i++)\r
    fitText(x, L[i], SANS, '500', cap, d2sx(344), d2sy(1148) + i*pitch, 0, '#ffffff', 'left');\r
  var Rt = ['Gradients &','AI-Generated','Backgrounds'];\r
  for (var j=0;j<Rt.length;j++)\r
    fitText(x, Rt[j], SANS, '500', cap, d2sx(2310), d2sy(932) + j*32.5*K, 0, '#ffffff', 'left');\r
}\r
\r
function resize(){\r
  var dpr = Math.min(window.devicePixelRatio || 1, 2);\r
  W = Math.round(window.innerWidth * dpr);\r
  H = Math.round(window.innerHeight * dpr);\r
  cv.width = W; cv.height = H;\r
  var S = Math.min(W, H*DASP);           /* effective design width */\r
  K = S / DW;\r
  OX = (W - DW*K)/2;\r
  OY = (H - DH*K)/2;\r
  buildHead();\r
  buildLabels();\r
}\r
\r
/* ------------------------------------------------------------------ *\r
 * Frame\r
 * ------------------------------------------------------------------ */\r
function project(p){\r
  var k = RING.a*K*RING.dist / (RING.dist - p[2]);\r
  return [ d2sx(RING.cx) + k*p[0], d2sy(RING.cy) + k*p[1], k ];\r
}\r
\r
function drawTile(i, psi){\r
  var c = Math.cos(psi), s = Math.sin(psi);\r
  var C  = [c*U[0]+s*V[0], c*U[1]+s*V[1], c*U[2]+s*V[2]];      /* centre, |C| = 1 */\r
  var T  = [-s*U[0]+c*V[0], -s*U[1]+c*V[1], -s*U[2]+c*V[2]];   /* tangent          */\r
  var h  = RING.tile/(2*RING.a);                               /* half side, ring units */\r
  var p0 = project(C);\r
  var pT = project([C[0]+T[0]*h, C[1]+T[1]*h, C[2]+T[2]*h]);\r
  var pA = project([C[0]+AXIS[0]*h, C[1]+AXIS[1]*h, C[2]+AXIS[2]*h]);\r
  var ex = pT[0]-p0[0], ey = pT[1]-p0[1];\r
  var fx = pA[0]-p0[0], fy = pA[1]-p0[1];\r
  if (Math.abs(ex*fy - ey*fx) < 0.4) return;                   /* edge on */\r
\r
  var facing = C[2] > 0;                                       /* radial normal ~ C */\r
  var img = (facing ? TEX.front : TEX.back)[i % TEX.front.length];\r
  ctx.save();\r
  ctx.setTransform(ex*2/TS, ey*2/TS, fx*2/TS, fy*2/TS, p0[0], p0[1]);\r
  roundRectPath(ctx, TS, TS, TS*RING.radius);\r
  ctx.clip();\r
  ctx.drawImage(img, -TS/2, -TS/2, TS, TS);\r
  ctx.restore();\r
  ctx.setTransform(1,0,0,1,0,0);\r
}\r
\r
function render(t){\r
  ctx.setTransform(1,0,0,1,0,0);\r
  ctx.fillStyle = '#000';\r
  ctx.fillRect(0,0,W,H);\r
  ctx.imageSmoothingQuality = 'high';\r
\r
  var spin = (t/DUR)*Math.PI*2;\r
  var list = [], i;\r
  for (i=0;i<RING.n;i++){\r
    var psi = RING.phase*Math.PI/180 - i*2*Math.PI/RING.n + spin;\r
    var c = Math.cos(psi), s = Math.sin(psi);\r
    list.push({ i:i, psi:psi, z: c*U[2] + s*V[2] });\r
  }\r
  list.sort(function(a,b){ return a.z - b.z; });\r
\r
  var drawnText = false;\r
  for (i=0;i<list.length;i++){\r
    if (!drawnText && list[i].z > 0){ ctx.drawImage(headLayer,0,0); drawnText = true; }\r
    drawTile(list[i].i, list[i].psi);\r
  }\r
  if (!drawnText) ctx.drawImage(headLayer,0,0);\r
  ctx.drawImage(labelLayer,0,0);\r
}\r
\r
/* ------------------------------------------------------------------ *\r
 * Clock + public controls\r
 * ------------------------------------------------------------------ */\r
var t0 = performance.now(), tNow = 0, playing = true;\r
\r
function frame(now){\r
  if (playing){\r
    tNow = ((now - t0)/1000) % DUR;\r
    render(tNow);\r
  }\r
  requestAnimationFrame(frame);\r
}\r
\r
window.addEventListener('resize', function(){ resize(); render(tNow); });\r
resize();\r
requestAnimationFrame(frame);\r
\r
window.__DUR = DUR;\r
window.__seek = function(t){\r
  tNow = ((t % DUR) + DUR) % DUR;\r
  playing = false;\r
  render(tNow);\r
};\r
window.__play = function(){ t0 = performance.now() - tNow*1000; playing = true; };\r
window.__pause = function(){ playing = false; };\r
window.__time = function(){ return tNow; };\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,V=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Component Preview</title>\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
  <style>\r
    html, body {\r
      height: 100%;\r
      margin: 0;\r
      padding: 0;\r
    }\r
    body {\r
      height: 100%;\r
      overflow: auto;\r
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\r
      background: #000000;\r
      color: #ffffff;\r
    }\r
    .component-wrapper {\r
      width: 100%;\r
      height: 100%;\r
      padding: 0;\r
      box-sizing: border-box;\r
      overflow: auto;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="component-wrapper">\r
    <html lang="en"><head>\r
  <meta charset="utf-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1">\r
\r
  <!-- Tailwind (CDN build is fine for quick paste) -->\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
\r
  <!-- Optional font to match the original -->\r
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&amp;display=swap" rel="stylesheet">\r
\r
\r
\r
  <style>\r
    /* ---------- Core styles that Tailwind can’t express (pseudo-elements, keyframes, multi-shadows) ---------- */\r
    .btn-wrapper {\r
      position: relative;\r
      display: inline-block;\r
    }\r
\r
    .btn {\r
      --border-radius: 24px;\r
      --padding: 4px;\r
      --transition: 0.4s;\r
      --button-color: #101010;\r
      --highlight-color-hue: 210deg;\r
      /* Change this hue to recolor the glow */\r
\r
      user-select: none;\r
      display: flex;\r
      justify-content: center;\r
\r
      background-color: var(--button-color);\r
\r
      /* Complex layered shadows */\r
      box-shadow:\r
        inset 0px 1px 1px rgba(255, 255, 255, 0.2),\r
        inset 0px 2px 2px rgba(255, 255, 255, 0.15),\r
        inset 0px 4px 4px rgba(255, 255, 255, 0.1),\r
        inset 0px 8px 8px rgba(255, 255, 255, 0.05),\r
        inset 0px 16px 16px rgba(255, 255, 255, 0.05),\r
        0px -1px 1px rgba(0, 0, 0, 0.02),\r
        0px -2px 2px rgba(0, 0, 0, 0.03),\r
        0px -4px 4px rgba(0, 0, 0, 0.05),\r
        0px -8px 8px rgba(0, 0, 0, 0.06),\r
        0px -16px 16px rgba(0, 0, 0, 0.08);\r
\r
      border: solid 1px #ffffff22;\r
      border-radius: var(--border-radius);\r
      cursor: pointer;\r
\r
      transition:\r
        box-shadow var(--transition),\r
        border var(--transition),\r
        background-color var(--transition);\r
    }\r
\r
    .btn::before {\r
      content: "";\r
      position: absolute;\r
      top: calc(0px - var(--padding));\r
      left: calc(0px - var(--padding));\r
      width: calc(100% + var(--padding) * 2);\r
      height: calc(100% + var(--padding) * 2);\r
      border-radius: calc(var(--border-radius) + var(--padding));\r
      pointer-events: none;\r
      background-image: linear-gradient(0deg, #0004, #000a);\r
      z-index: -1;\r
      transition:\r
        box-shadow var(--transition),\r
        filter var(--transition);\r
      box-shadow:\r
        0 -8px 8px -6px #0000 inset,\r
        0 -16px 16px -8px #00000000 inset,\r
        1px 1px 1px #fff2,\r
        2px 2px 2px #fff1,\r
        -1px -1px 1px #0002,\r
        -2px -2px 2px #0001;\r
    }\r
\r
    .btn::after {\r
      content: "";\r
      position: absolute;\r
      inset: 0;\r
      border-radius: inherit;\r
      pointer-events: none;\r
      background-image: linear-gradient(0deg,\r
          #fff,\r
          hsl(var(--highlight-color-hue), 100%, 70%),\r
          hsla(var(--highlight-color-hue), 100%, 70%, 50%),\r
          8%,\r
          transparent);\r
      background-position: 0 0;\r
      opacity: 0;\r
      transition: opacity var(--transition), filter var(--transition);\r
    }\r
\r
    .btn-letter {\r
      position: relative;\r
      display: inline-block;\r
      color: #ffffff55;\r
      animation: letter-anim 2s ease-in-out infinite;\r
      transition: color var(--transition), text-shadow var(--transition), opacity var(--transition);\r
    }\r
\r
    @keyframes letter-anim {\r
      50% {\r
        text-shadow: 0 0 3px #ffffff88;\r
        color: #fff;\r
      }\r
    }\r
\r
    .btn-svg {\r
      flex-grow: 1;\r
      height: 24px;\r
      margin-right: 0.5rem;\r
      fill: #e8e8e8;\r
      animation: flicker 2s linear infinite;\r
      animation-delay: 0.5s;\r
      filter: drop-shadow(0 0 2px #ffffff99);\r
      transition: fill var(--transition), filter var(--transition), opacity var(--transition);\r
    }\r
\r
    @keyframes flicker {\r
      50% {\r
        opacity: 0.3;\r
      }\r
    }\r
\r
    .txt-wrapper {\r
      position: relative;\r
      display: flex;\r
      align-items: center;\r
      min-width: 6.4em;\r
    }\r
\r
    .txt-1,\r
    .txt-2 {\r
      position: absolute;\r
      word-spacing: -1em;\r
    }\r
\r
    .txt-1 {\r
      animation: appear-anim 1s ease-in-out forwards;\r
    }\r
\r
    .txt-2 {\r
      opacity: 0;\r
    }\r
\r
    @keyframes appear-anim {\r
      0% {\r
        opacity: 0;\r
      }\r
\r
      100% {\r
        opacity: 1;\r
      }\r
    }\r
\r
    .btn:focus .txt-1,\r
    .btn:focus-visible .txt-1 {\r
      animation: opacity-anim 0.3s ease-in-out forwards;\r
      animation-delay: 1s;\r
    }\r
\r
    .btn:focus .txt-2,\r
    .btn:focus-visible .txt-2 {\r
      animation: opacity-anim 0.3s ease-in-out reverse forwards;\r
      animation-delay: 1s;\r
    }\r
\r
    @keyframes opacity-anim {\r
      0% {\r
        opacity: 1;\r
      }\r
\r
      100% {\r
        opacity: 0;\r
      }\r
    }\r
\r
    .btn:focus .btn-letter,\r
    .btn:focus-visible .btn-letter {\r
      animation:\r
        focused-letter-anim 1s ease-in-out forwards,\r
        letter-anim 1.2s ease-in-out infinite;\r
      animation-delay: 0s, 1s;\r
    }\r
\r
    @keyframes focused-letter-anim {\r
\r
      0%,\r
      100% {\r
        filter: blur(0px);\r
      }\r
\r
      50% {\r
        transform: scale(2);\r
        filter: blur(10px) brightness(150%) drop-shadow(-36px 12px 12px hsl(var(--highlight-color-hue), 100%, 70%));\r
      }\r
    }\r
\r
    .btn:focus .btn-svg,\r
    .btn:focus-visible .btn-svg {\r
      animation-duration: 1.2s;\r
      animation-delay: 0.2s;\r
    }\r
\r
    .btn:focus::before,\r
    .btn:focus-visible::before {\r
      box-shadow:\r
        0 -8px 12px -6px #fff3 inset,\r
        0 -16px 16px -8px hsla(var(--highlight-color-hue), 100%, 70%, 20%) inset,\r
        1px 1px 1px #fff3,\r
        2px 2px 2px #fff1,\r
        -1px -1px 1px #0002,\r
        -2px -2px 2px #0001;\r
    }\r
\r
    .btn:focus::after,\r
    .btn:focus-visible::after {\r
      opacity: 0.6;\r
      -webkit-mask-image: linear-gradient(0deg, #fff, transparent);\r
      mask-image: linear-gradient(0deg, #fff, transparent);\r
      filter: brightness(100%);\r
    }\r
\r
    /* Staggered delays for each letter */\r
    .btn-letter:nth-child(1),\r
    .btn:focus .btn-letter:nth-child(1),\r
    .btn:focus-visible .btn-letter:nth-child(1) {\r
      animation-delay: 0s;\r
    }\r
\r
    .btn-letter:nth-child(2),\r
    .btn:focus .btn-letter:nth-child(2),\r
    .btn:focus-visible .btn-letter:nth-child(2) {\r
      animation-delay: 0.08s;\r
    }\r
\r
    .btn-letter:nth-child(3),\r
    .btn:focus .btn-letter:nth-child(3),\r
    .btn:focus-visible .btn-letter:nth-child(3) {\r
      animation-delay: 0.16s;\r
    }\r
\r
    .btn-letter:nth-child(4),\r
    .btn:focus .btn-letter:nth-child(4),\r
    .btn:focus-visible .btn-letter:nth-child(4) {\r
      animation-delay: 0.24s;\r
    }\r
\r
    .btn-letter:nth-child(5),\r
    .btn:focus .btn-letter:nth-child(5),\r
    .btn:focus-visible .btn-letter:nth-child(5) {\r
      animation-delay: 0.32s;\r
    }\r
\r
    .btn-letter:nth-child(6),\r
    .btn:focus .btn-letter:nth-child(6),\r
    .btn:focus-visible .btn-letter:nth-child(6) {\r
      animation-delay: 0.40s;\r
    }\r
\r
    .btn-letter:nth-child(7),\r
    .btn:focus .btn-letter:nth-child(7),\r
    .btn:focus-visible .btn-letter:nth-child(7) {\r
      animation-delay: 0.48s;\r
    }\r
\r
    .btn-letter:nth-child(8),\r
    .btn:focus .btn-letter:nth-child(8),\r
    .btn:focus-visible .btn-letter:nth-child(8) {\r
      animation-delay: 0.56s;\r
    }\r
\r
    .btn-letter:nth-child(9),\r
    .btn:focus .btn-letter:nth-child(9),\r
    .btn:focus-visible .btn-letter:nth-child(9) {\r
      animation-delay: 0.64s;\r
    }\r
\r
    .btn-letter:nth-child(10),\r
    .btn:focus .btn-letter:nth-child(10),\r
    .btn:focus-visible .btn-letter:nth-child(10) {\r
      animation-delay: 0.72s;\r
    }\r
\r
    .btn-letter:nth-child(11),\r
    .btn:focus .btn-letter:nth-child(11),\r
    .btn:focus-visible .btn-letter:nth-child(11) {\r
      animation-delay: 0.80s;\r
    }\r
\r
    .btn-letter:nth-child(12),\r
    .btn:focus .btn-letter:nth-child(12),\r
    .btn:focus-visible .btn-letter:nth-child(12) {\r
      animation-delay: 0.88s;\r
    }\r
\r
    .btn-letter:nth-child(13),\r
    .btn:focus .btn-letter:nth-child(13),\r
    .btn:focus-visible .btn-letter:nth-child(13) {\r
      animation-delay: 0.96s;\r
    }\r
\r
    /* Active state */\r
    .btn:active {\r
      border: solid 1px hsla(var(--highlight-color-hue), 100%, 80%, 0.7);\r
      background-color: hsla(var(--highlight-color-hue), 50%, 20%, 0.5);\r
    }\r
\r
    .btn:active::before {\r
      box-shadow:\r
        0 -8px 12px -6px #fffa inset,\r
        0 -16px 16px -8px hsla(var(--highlight-color-hue), 100%, 70%, 0.8) inset,\r
        1px 1px 1px #fff4,\r
        2px 2px 2px #fff2,\r
        -1px -1px 1px #0002,\r
        -2px -2px 2px #0001;\r
    }\r
\r
    .btn:active::after {\r
      opacity: 1;\r
      -webkit-mask-image: linear-gradient(0deg, #fff, transparent);\r
      mask-image: linear-gradient(0deg, #fff, transparent);\r
      filter: brightness(200%);\r
    }\r
\r
    .btn:active .btn-letter {\r
      text-shadow: 0 0 1px hsla(var(--highlight-color-hue), 100%, 90%, 0.9);\r
      animation: none;\r
    }\r
\r
    /* Hover state */\r
    .btn:hover {\r
      border: solid 1px hsla(var(--highlight-color-hue), 100%, 80%, 0.4);\r
    }\r
\r
    .btn:hover::before {\r
      box-shadow:\r
        0 -8px 8px -6px #fffa inset,\r
        0 -16px 16px -8px hsla(var(--highlight-color-hue), 100%, 70%, 0.3) inset,\r
        1px 1px 1px #fff2,\r
        2px 2px 2px #fff1,\r
        -1px -1px 1px #0002,\r
        -2px -2px 2px #0001;\r
    }\r
\r
    .btn:hover::after {\r
      opacity: 1;\r
      -webkit-mask-image: linear-gradient(0deg, #fff, transparent);\r
      mask-image: linear-gradient(0deg, #fff, transparent);\r
    }\r
\r
    .btn:hover .btn-svg {\r
      fill: #fff;\r
      filter:\r
        drop-shadow(0 0 3px hsl(var(--highlight-color-hue), 100%, 70%)) drop-shadow(0 -4px 6px #0009);\r
      animation: none;\r
    }\r
  </style>\r
</head>\r
\r
\r
\r
<!-- Button -->\r
<body><div class="btn-wrapper">\r
  <button class="btn px-3 py-2 md:px-4 md:py-2 focus:outline-none" type="button" aria-label="Generate" title="Generate">\r
        <svg class="btn-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">\r
          <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z">\r
          </path>\r
        </svg>\r
\r
        <div class="txt-wrapper">\r
          <div class="txt-1">\r
            <span class="btn-letter">G</span>\r
            <span class="btn-letter">e</span>\r
            <span class="btn-letter">n</span>\r
            <span class="btn-letter">e</span>\r
            <span class="btn-letter">r</span>\r
            <span class="btn-letter">a</span>\r
            <span class="btn-letter">t</span>\r
            <span class="btn-letter">e</span>\r
          </div>\r
          <div class="txt-2">\r
            <span class="btn-letter">G</span>\r
            <span class="btn-letter">e</span>\r
            <span class="btn-letter">n</span>\r
            <span class="btn-letter">e</span>\r
            <span class="btn-letter">r</span>\r
            <span class="btn-letter">a</span>\r
            <span class="btn-letter">t</span>\r
            <span class="btn-letter">i</span>\r
            <span class="btn-letter">n</span>\r
            <span class="btn-letter">g</span>\r
          </div>\r
        </div>\r
      </button>\r
</div>\r
\r
\r
\r
\r
\r
</body></html>\r
  </div>\r
  \r
    <script>\r
      (function() {\r
        function checkAndCenter() {\r
          // Use double requestAnimationFrame to ensure DOM is fully painted and layout is stable\r
          requestAnimationFrame(function() {\r
            requestAnimationFrame(function() {\r
              const wrapper = document.querySelector('.component-wrapper');\r
              if (!wrapper) return;\r
              \r
              // Get all child elements\r
              const children = Array.from(wrapper.children);\r
              if (children.length === 0) return;\r
              \r
              // Temporarily override wrapper styles to shrink-wrap for measurement\r
              // Set inline styles to shrink-wrap (inline styles override CSS)\r
              wrapper.style.display = 'inline-block';\r
              wrapper.style.width = 'auto';\r
              wrapper.style.height = 'auto';\r
              wrapper.style.overflow = 'visible';\r
              wrapper.style.boxSizing = 'content-box';\r
              \r
              // Force multiple reflows to ensure styles are fully applied\r
              void wrapper.offsetHeight;\r
              void wrapper.offsetWidth;\r
              void wrapper.offsetHeight;\r
              \r
              // Measure the wrapper's content size\r
              const contentWidth = wrapper.offsetWidth;\r
              const contentHeight = wrapper.offsetHeight;\r
              \r
              // Restore original styles by removing inline styles we added\r
              wrapper.style.removeProperty('display');\r
              wrapper.style.removeProperty('width');\r
              wrapper.style.removeProperty('height');\r
              wrapper.style.removeProperty('overflow');\r
              wrapper.style.removeProperty('box-sizing');\r
              \r
              // If content is less than 500x500, center it\r
              if (contentWidth > 0 && contentHeight > 0 && contentWidth < 500 && contentHeight < 500) {\r
                wrapper.style.display = 'flex';\r
                wrapper.style.alignItems = 'center';\r
                wrapper.style.justifyContent = 'center';\r
              }\r
            });\r
          });\r
        }\r
        \r
        // Check immediately and after delays to ensure content is rendered and styled\r
        function runChecks() {\r
          checkAndCenter();\r
          setTimeout(checkAndCenter, 50);\r
          setTimeout(checkAndCenter, 150);\r
          setTimeout(checkAndCenter, 300);\r
          setTimeout(checkAndCenter, 500);\r
          setTimeout(checkAndCenter, 1000);\r
        }\r
        \r
        if (document.readyState === 'loading') {\r
          document.addEventListener('DOMContentLoaded', runChecks);\r
        } else {\r
          runChecks();\r
        }\r
        \r
        // Also check when images or other resources load\r
        window.addEventListener('load', () => {\r
          setTimeout(checkAndCenter, 100);\r
          setTimeout(checkAndCenter, 300);\r
        });\r
        \r
        // Use ResizeObserver to detect size changes\r
        if (window.ResizeObserver) {\r
          setTimeout(() => {\r
            const wrapper = document.querySelector('.component-wrapper');\r
            if (wrapper) {\r
              const observer = new ResizeObserver(() => {\r
                setTimeout(checkAndCenter, 50);\r
              });\r
              observer.observe(wrapper);\r
            }\r
          }, 500);\r
        }\r
      })();\r
    <\/script>\r
  \r
</body>\r
</html>\r
`,X=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Component Preview</title>\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
  <style>\r
    html, body {\r
      height: 100%;\r
      margin: 0;\r
      padding: 0;\r
    }\r
    body {\r
      height: 100%;\r
      overflow: auto;\r
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\r
      background: #000000;\r
      color: #ffffff;\r
    }\r
    .component-wrapper {\r
      width: 100%;\r
      height: 100%;\r
      padding: 0;\r
      box-sizing: border-box;\r
      overflow: auto;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="component-wrapper">\r
    <html><head></head><body><a href="#" class="group isolate inline-flex cursor-pointer overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_8px_rgba(129,140,248,0.35)] rounded-full relative shadow-[0_8px_40px_rgba(129,140,248,0.25)]" style="--spread: 90deg; --shimmer-color: rgba(255,255,255,0.6); --radius: 9999px; --speed: 4s; --cut: 1px; --bg: rgba(255, 255, 255, 0.05);" data-element-locator="html &gt; body:nth-of-type(1) &gt; section:nth-of-type(1) &gt; div:nth-of-type(1) &gt; div:nth-of-type(1) &gt; div:nth-of-type(1) &gt; a:nth-of-type(1)">\r
  <div class="absolute inset-0">\r
    <div class="absolute inset-[-200%] w-[400%] h-[400%] [animation:rotate-gradient_var(--speed)_linear_infinite]">\r
      <div class="absolute inset-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]">\r
      </div>\r
    </div>\r
  </div>\r
  <div class="absolute rounded-full [background:var(--bg)] [inset:var(--cut)] backdrop-blur"></div>\r
  <div class="z-10 flex gap-3 sm:w-auto overflow-hidden text-base font-medium text-white w-full pt-3 pr-4 pb-3 pl-4 relative gap-x-3 gap-y-3 items-center" style="border-radius: 9999px;" data-element-locator="html &gt; body:nth-of-type(1) &gt; section:nth-of-type(1) &gt; div:nth-of-type(1) &gt; div:nth-of-type(1) &gt; div:nth-of-type(1) &gt; a:nth-of-type(1) &gt; div:nth-of-type(3)">\r
    <div style="position: absolute; content: ' '; display: block; width: 200%; height: 200%; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2), transparent); animation: borderBeamRotation 4s infinite linear; top: 50%; left: 50%; transform: translate(-50%, -50%);" class=""></div>\r
    <div style="position: absolute; inset: 1px; background: rgba(10, 11, 20, 0.8); border-radius: 9999px; backdrop-filter: blur(8px);" class="" data-element-locator="html &gt; body:nth-of-type(1) &gt; section:nth-of-type(1) &gt; div:nth-of-type(1) &gt; div:nth-of-type(1) &gt; div:nth-of-type(1) &gt; a:nth-of-type(1) &gt; div:nth-of-type(3) &gt; div:nth-of-type(2)">\r
    </div>\r
    <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/3f6038cb-af1c-4483-97bc-dd58d89c36ef_320w.jpg" alt="Advisor headshot" class="ring-2 ring-white/10 z-10 w-8 h-8 object-cover rounded-full relative">\r
    <span class="whitespace-nowrap relative z-10 font-sans">\r
                  Generate My Site\r
                </span>\r
    <span class="inline-flex items-center justify-center z-10 bg-white/10 w-7 h-7 rounded-full ml-1 relative" data-element-locator="html &gt; body:nth-of-type(1) &gt; section:nth-of-type(1) &gt; div:nth-of-type(1) &gt; div:nth-of-type(1) &gt; div:nth-of-type(1) &gt; a:nth-of-type(1) &gt; div:nth-of-type(3) &gt; span:nth-of-type(2)">\r
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-lucide="wand-sparkles" class="lucide lucide-wand-sparkles lucide-arrow-right w-[24px] h-[16px]" data-icon-replaced="true" style="width: 24px; height: 16px; color: rgb(255, 255, 255);"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" class=""></path><path d="m14 7 3 3" class=""></path><path d="M5 6v4" class=""></path><path d="M19 14v4" class=""></path><path d="M10 2v2" class=""></path><path d="M7 8H3" class=""></path><path d="M21 16h-4" class=""></path><path d="M11 3H9" class=""></path></svg>\r
                </span>\r
    <style>\r
      @keyframes borderBeamRotation {\r
        0% {\r
          transform: translate(-50%, -50%) rotate(0deg);\r
        }\r
\r
        100% {\r
          transform: translate(-50%, -50%) rotate(360deg);\r
        }\r
      }\r
    </style>\r
  </div>\r
</a></body></html>\r
  </div>\r
  \r
    <script>\r
      (function() {\r
        function checkAndCenter() {\r
          // Use double requestAnimationFrame to ensure DOM is fully painted and layout is stable\r
          requestAnimationFrame(function() {\r
            requestAnimationFrame(function() {\r
              const wrapper = document.querySelector('.component-wrapper');\r
              if (!wrapper) return;\r
              \r
              // Get all child elements\r
              const children = Array.from(wrapper.children);\r
              if (children.length === 0) return;\r
              \r
              // Temporarily override wrapper styles to shrink-wrap for measurement\r
              // Set inline styles to shrink-wrap (inline styles override CSS)\r
              wrapper.style.display = 'inline-block';\r
              wrapper.style.width = 'auto';\r
              wrapper.style.height = 'auto';\r
              wrapper.style.overflow = 'visible';\r
              wrapper.style.boxSizing = 'content-box';\r
              \r
              // Force multiple reflows to ensure styles are fully applied\r
              void wrapper.offsetHeight;\r
              void wrapper.offsetWidth;\r
              void wrapper.offsetHeight;\r
              \r
              // Measure the wrapper's content size\r
              const contentWidth = wrapper.offsetWidth;\r
              const contentHeight = wrapper.offsetHeight;\r
              \r
              // Restore original styles by removing inline styles we added\r
              wrapper.style.removeProperty('display');\r
              wrapper.style.removeProperty('width');\r
              wrapper.style.removeProperty('height');\r
              wrapper.style.removeProperty('overflow');\r
              wrapper.style.removeProperty('box-sizing');\r
              \r
              // If content is less than 500x500, center it\r
              if (contentWidth > 0 && contentHeight > 0 && contentWidth < 500 && contentHeight < 500) {\r
                wrapper.style.display = 'flex';\r
                wrapper.style.alignItems = 'center';\r
                wrapper.style.justifyContent = 'center';\r
              }\r
            });\r
          });\r
        }\r
        \r
        // Check immediately and after delays to ensure content is rendered and styled\r
        function runChecks() {\r
          checkAndCenter();\r
          setTimeout(checkAndCenter, 50);\r
          setTimeout(checkAndCenter, 150);\r
          setTimeout(checkAndCenter, 300);\r
          setTimeout(checkAndCenter, 500);\r
          setTimeout(checkAndCenter, 1000);\r
        }\r
        \r
        if (document.readyState === 'loading') {\r
          document.addEventListener('DOMContentLoaded', runChecks);\r
        } else {\r
          runChecks();\r
        }\r
        \r
        // Also check when images or other resources load\r
        window.addEventListener('load', () => {\r
          setTimeout(checkAndCenter, 100);\r
          setTimeout(checkAndCenter, 300);\r
        });\r
        \r
        // Use ResizeObserver to detect size changes\r
        if (window.ResizeObserver) {\r
          setTimeout(() => {\r
            const wrapper = document.querySelector('.component-wrapper');\r
            if (wrapper) {\r
              const observer = new ResizeObserver(() => {\r
                setTimeout(checkAndCenter, 50);\r
              });\r
              observer.observe(wrapper);\r
            }\r
          }, 500);\r
        }\r
      })();\r
    <\/script>\r
  \r
</body>\r
</html>\r
`,$=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Component Preview</title>\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
  <style>\r
    html, body {\r
      height: 100%;\r
      margin: 0;\r
      padding: 0;\r
    }\r
    body {\r
      height: 100%;\r
      overflow: auto;\r
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\r
      background: #000000;\r
      color: #ffffff;\r
    }\r
    .component-wrapper {\r
      width: 100%;\r
      height: 100%;\r
      padding: 0;\r
      box-sizing: border-box;\r
      overflow: auto;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="component-wrapper">\r
    <html><head></head><body><button class="group flex overflow-hidden uppercase transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_-10px_rgba(234,88,12,0.5)] focus:outline-none text-sm font-medium text-white tracking-widest font-geist rounded-full pt-5 pr-12 pb-5 pl-12 relative items-center justify-center">\r
    <style>\r
        @keyframes beam-spin { to { transform: rotate(360deg); } }\r
        @keyframes dots-move { \r
            0% { background-position: 0 0; } \r
            100% { background-position: 24px 24px; } \r
        }\r
    </style>\r
    \r
    <!-- Full Border Beam (Single Beam) -->\r
    <div class="absolute inset-0 -z-20 rounded-full overflow-hidden p-[1px]">\r
        <div class="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0_300deg,#ea580c_360deg)]" style="animation: beam-spin 3s linear infinite;"></div>\r
        <div class="absolute inset-[1px] rounded-full bg-black"></div>\r
    </div>\r
\r
    <!-- Inner Background & Effects -->\r
    <div class="-z-10 overflow-hidden bg-zinc-950 rounded-full absolute top-[2px] right-[2px] bottom-[2px] left-[2px]">\r
        <!-- Light Monotone Gradient Background -->\r
        <div class="absolute inset-0 bg-gradient-to-b from-zinc-800/60 to-transparent"></div>\r
        \r
        <!-- Animated Dots Pattern -->\r
        <div class="opacity-30 mix-blend-overlay absolute top-0 right-0 bottom-0 left-0" style="background-image: radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px); background-size: 12px 12px; animation: dots-move 8s linear infinite"></div>\r
        \r
        <!-- Orange Glow on Hover -->\r
        <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-1/2 bg-orange-500/10 blur-2xl rounded-full pointer-events-none transition-colors duration-500 group-hover:bg-orange-500/30"></div>\r
    </div>\r
\r
    <!-- Content -->\r
    <span class="relative z-10 text-white/90 transition-colors group-hover:text-white">Start Building</span>\r
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right relative z-10 ml-2 transition-transform duration-300 group-hover:translate-x-1"><path d="M5 12h14" class=""></path><path d="m12 5 7 7-7 7" class=""></path></svg>\r
</button></body></html>\r
  </div>\r
  \r
    <script>\r
      (function() {\r
        function checkAndCenter() {\r
          // Use double requestAnimationFrame to ensure DOM is fully painted and layout is stable\r
          requestAnimationFrame(function() {\r
            requestAnimationFrame(function() {\r
              const wrapper = document.querySelector('.component-wrapper');\r
              if (!wrapper) return;\r
              \r
              // Get all child elements\r
              const children = Array.from(wrapper.children);\r
              if (children.length === 0) return;\r
              \r
              // Temporarily override wrapper styles to shrink-wrap for measurement\r
              // Set inline styles to shrink-wrap (inline styles override CSS)\r
              wrapper.style.display = 'inline-block';\r
              wrapper.style.width = 'auto';\r
              wrapper.style.height = 'auto';\r
              wrapper.style.overflow = 'visible';\r
              wrapper.style.boxSizing = 'content-box';\r
              \r
              // Force multiple reflows to ensure styles are fully applied\r
              void wrapper.offsetHeight;\r
              void wrapper.offsetWidth;\r
              void wrapper.offsetHeight;\r
              \r
              // Measure the wrapper's content size\r
              const contentWidth = wrapper.offsetWidth;\r
              const contentHeight = wrapper.offsetHeight;\r
              \r
              // Restore original styles by removing inline styles we added\r
              wrapper.style.removeProperty('display');\r
              wrapper.style.removeProperty('width');\r
              wrapper.style.removeProperty('height');\r
              wrapper.style.removeProperty('overflow');\r
              wrapper.style.removeProperty('box-sizing');\r
              \r
              // If content is less than 500x500, center it\r
              if (contentWidth > 0 && contentHeight > 0 && contentWidth < 500 && contentHeight < 500) {\r
                wrapper.style.display = 'flex';\r
                wrapper.style.alignItems = 'center';\r
                wrapper.style.justifyContent = 'center';\r
              }\r
            });\r
          });\r
        }\r
        \r
        // Check immediately and after delays to ensure content is rendered and styled\r
        function runChecks() {\r
          checkAndCenter();\r
          setTimeout(checkAndCenter, 50);\r
          setTimeout(checkAndCenter, 150);\r
          setTimeout(checkAndCenter, 300);\r
          setTimeout(checkAndCenter, 500);\r
          setTimeout(checkAndCenter, 1000);\r
        }\r
        \r
        if (document.readyState === 'loading') {\r
          document.addEventListener('DOMContentLoaded', runChecks);\r
        } else {\r
          runChecks();\r
        }\r
        \r
        // Also check when images or other resources load\r
        window.addEventListener('load', () => {\r
          setTimeout(checkAndCenter, 100);\r
          setTimeout(checkAndCenter, 300);\r
        });\r
        \r
        // Use ResizeObserver to detect size changes\r
        if (window.ResizeObserver) {\r
          setTimeout(() => {\r
            const wrapper = document.querySelector('.component-wrapper');\r
            if (wrapper) {\r
              const observer = new ResizeObserver(() => {\r
                setTimeout(checkAndCenter, 50);\r
              });\r
              observer.observe(wrapper);\r
            }\r
          }, 500);\r
        }\r
      })();\r
    <\/script>\r
  \r
</body>\r
</html>\r
`,Z=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Component Preview</title>\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
  <style>\r
    html, body {\r
      height: 100%;\r
      margin: 0;\r
      padding: 0;\r
    }\r
    body {\r
      height: 100%;\r
      overflow: auto;\r
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\r
      background: #ffffff;\r
      color: #000000;\r
    }\r
    .component-wrapper {\r
      width: 100%;\r
      height: 100%;\r
      padding: 0;\r
      box-sizing: border-box;\r
      overflow: auto;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="component-wrapper">\r
    <html><head></head><body><button class="group shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 overflow-hidden font-medium text-orange-900 bg-gradient-to-r from-[#FFEBB1] to-[#FFC438] rounded-xl pt-4 pr-8 pb-4 pl-8 relative shadow-lg" style="box-shadow:0 15px 33px -12px rgba(255,162,42,0.9), inset 0 4px 6.3px rgba(252,220,134,1), inset 0 -5px 6.3px rgba(255,162,38,1); border-radius:9999px">\r
                        <div class="group-hover:translate-y-0 transition-transform duration-300 bg-white/20 absolute top-0 right-0 bottom-0 left-0 translate-y-full"></div>\r
                        <span class="relative flex items-center gap-2">\r
                            Start Free Pilot\r
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-lucide="send" class="lucide lucide-send w-4 h-4"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" class=""></path><path d="m21.854 2.147-10.94 10.939" class=""></path></svg>\r
                        </span>\r
                    </button></body></html>\r
  </div>\r
  \r
    <script>\r
      (function() {\r
        function checkAndCenter() {\r
          // Use double requestAnimationFrame to ensure DOM is fully painted and layout is stable\r
          requestAnimationFrame(function() {\r
            requestAnimationFrame(function() {\r
              const wrapper = document.querySelector('.component-wrapper');\r
              if (!wrapper) return;\r
              \r
              // Get all child elements\r
              const children = Array.from(wrapper.children);\r
              if (children.length === 0) return;\r
              \r
              // Temporarily override wrapper styles to shrink-wrap for measurement\r
              // Set inline styles to shrink-wrap (inline styles override CSS)\r
              wrapper.style.display = 'inline-block';\r
              wrapper.style.width = 'auto';\r
              wrapper.style.height = 'auto';\r
              wrapper.style.overflow = 'visible';\r
              wrapper.style.boxSizing = 'content-box';\r
              \r
              // Force multiple reflows to ensure styles are fully applied\r
              void wrapper.offsetHeight;\r
              void wrapper.offsetWidth;\r
              void wrapper.offsetHeight;\r
              \r
              // Measure the wrapper's content size\r
              const contentWidth = wrapper.offsetWidth;\r
              const contentHeight = wrapper.offsetHeight;\r
              \r
              // Restore original styles by removing inline styles we added\r
              wrapper.style.removeProperty('display');\r
              wrapper.style.removeProperty('width');\r
              wrapper.style.removeProperty('height');\r
              wrapper.style.removeProperty('overflow');\r
              wrapper.style.removeProperty('box-sizing');\r
              \r
              // If content is less than 500x500, center it\r
              if (contentWidth > 0 && contentHeight > 0 && contentWidth < 500 && contentHeight < 500) {\r
                wrapper.style.display = 'flex';\r
                wrapper.style.alignItems = 'center';\r
                wrapper.style.justifyContent = 'center';\r
              }\r
            });\r
          });\r
        }\r
        \r
        // Check immediately and after delays to ensure content is rendered and styled\r
        function runChecks() {\r
          checkAndCenter();\r
          setTimeout(checkAndCenter, 50);\r
          setTimeout(checkAndCenter, 150);\r
          setTimeout(checkAndCenter, 300);\r
          setTimeout(checkAndCenter, 500);\r
          setTimeout(checkAndCenter, 1000);\r
        }\r
        \r
        if (document.readyState === 'loading') {\r
          document.addEventListener('DOMContentLoaded', runChecks);\r
        } else {\r
          runChecks();\r
        }\r
        \r
        // Also check when images or other resources load\r
        window.addEventListener('load', () => {\r
          setTimeout(checkAndCenter, 100);\r
          setTimeout(checkAndCenter, 300);\r
        });\r
        \r
        // Use ResizeObserver to detect size changes\r
        if (window.ResizeObserver) {\r
          setTimeout(() => {\r
            const wrapper = document.querySelector('.component-wrapper');\r
            if (wrapper) {\r
              const observer = new ResizeObserver(() => {\r
                setTimeout(checkAndCenter, 50);\r
              });\r
              observer.observe(wrapper);\r
            }\r
          }, 500);\r
        }\r
      })();\r
    <\/script>\r
  \r
</body>\r
</html>\r
`,K=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Component Preview</title>\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
  <style>\r
    html, body {\r
      height: 100%;\r
      margin: 0;\r
      padding: 0;\r
    }\r
    body {\r
      height: 100%;\r
      overflow: auto;\r
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\r
      background: #ffffff;\r
      color: #000000;\r
    }\r
    .component-wrapper {\r
      width: 100%;\r
      height: 100%;\r
      padding: 0;\r
      box-sizing: border-box;\r
      overflow: auto;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="component-wrapper">\r
    <html><head></head><body><button class="hover:bg-slate-50 hover:text-slate- transition-all flex text-sm font-medium text-slate-600 bg-gradient-to-b from-black/10 via-black/20 to-black/10 rounded-full pt-3 pr-6 pb-3 pl-6 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)] gap-x-2 gap-y-2 items-center" style="box-shadow: 0 18px 35px rgba(31, 41, 55, 0.25), 0 0 0 1px rgba(209, 213, 219, 0.3);                  color: #e5e7eb; position: relative; --border-gradient: linear-gradient(180deg, rgba(255, 255, 255, 0.8), rgba(0, 0, 0, 0.4), rgba(255, 255, 255, 0.8)); --border-radius-before: 9999px">\r
\r
  <span class="text-sm font-medium text-black/60 tracking-tight">\r
    Demo Lesson\r
  </span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-[16px] h-[16px]" data-lucide="arrow-right" data-icon-set="lucide" data-icon-replaced="true" style="color: rgb(229, 231, 235); width: 16px; height: 16px;"><path d="M5 12h14" class=""></path><path d="m12 5 7 7-7 7"></path></svg>\r
  <style id="border-gradient-shared-style">\r
  [style*="--border-gradient"]::before {\r
    content: "";\r
    position: absolute;\r
    inset: 0;\r
    padding: 1px;\r
    border-radius: var(--border-radius-before, inherit);\r
    -webkit-mask: linear-gradient(#fff 0 0) content-box,\r
      linear-gradient(#fff 0 0);\r
    -webkit-mask-composite: xor;\r
    mask-composite: exclude;\r
    background: var(--border-gradient);\r
    pointer-events: none;\r
  }</style>\r
</button></body></html>\r
  </div>\r
  \r
    <script>\r
      (function() {\r
        function checkAndCenter() {\r
          // Use double requestAnimationFrame to ensure DOM is fully painted and layout is stable\r
          requestAnimationFrame(function() {\r
            requestAnimationFrame(function() {\r
              const wrapper = document.querySelector('.component-wrapper');\r
              if (!wrapper) return;\r
              \r
              // Get all child elements\r
              const children = Array.from(wrapper.children);\r
              if (children.length === 0) return;\r
              \r
              // Temporarily override wrapper styles to shrink-wrap for measurement\r
              // Set inline styles to shrink-wrap (inline styles override CSS)\r
              wrapper.style.display = 'inline-block';\r
              wrapper.style.width = 'auto';\r
              wrapper.style.height = 'auto';\r
              wrapper.style.overflow = 'visible';\r
              wrapper.style.boxSizing = 'content-box';\r
              \r
              // Force multiple reflows to ensure styles are fully applied\r
              void wrapper.offsetHeight;\r
              void wrapper.offsetWidth;\r
              void wrapper.offsetHeight;\r
              \r
              // Measure the wrapper's content size\r
              const contentWidth = wrapper.offsetWidth;\r
              const contentHeight = wrapper.offsetHeight;\r
              \r
              // Restore original styles by removing inline styles we added\r
              wrapper.style.removeProperty('display');\r
              wrapper.style.removeProperty('width');\r
              wrapper.style.removeProperty('height');\r
              wrapper.style.removeProperty('overflow');\r
              wrapper.style.removeProperty('box-sizing');\r
              \r
              // If content is less than 500x500, center it\r
              if (contentWidth > 0 && contentHeight > 0 && contentWidth < 500 && contentHeight < 500) {\r
                wrapper.style.display = 'flex';\r
                wrapper.style.alignItems = 'center';\r
                wrapper.style.justifyContent = 'center';\r
              }\r
            });\r
          });\r
        }\r
        \r
        // Check immediately and after delays to ensure content is rendered and styled\r
        function runChecks() {\r
          checkAndCenter();\r
          setTimeout(checkAndCenter, 50);\r
          setTimeout(checkAndCenter, 150);\r
          setTimeout(checkAndCenter, 300);\r
          setTimeout(checkAndCenter, 500);\r
          setTimeout(checkAndCenter, 1000);\r
        }\r
        \r
        if (document.readyState === 'loading') {\r
          document.addEventListener('DOMContentLoaded', runChecks);\r
        } else {\r
          runChecks();\r
        }\r
        \r
        // Also check when images or other resources load\r
        window.addEventListener('load', () => {\r
          setTimeout(checkAndCenter, 100);\r
          setTimeout(checkAndCenter, 300);\r
        });\r
        \r
        // Use ResizeObserver to detect size changes\r
        if (window.ResizeObserver) {\r
          setTimeout(() => {\r
            const wrapper = document.querySelector('.component-wrapper');\r
            if (wrapper) {\r
              const observer = new ResizeObserver(() => {\r
                setTimeout(checkAndCenter, 50);\r
              });\r
              observer.observe(wrapper);\r
            }\r
          }, 500);\r
        }\r
      })();\r
    <\/script>\r
  \r
</body>\r
</html>\r
`,J=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<title>Ignition Button</title>\r
<script src="https://cdn.tailwindcss.com"><\/script>\r
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
<script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">\r
</head>\r
<body class="h-screen w-screen flex items-center justify-center overflow-hidden text-stone-800 bg-[#f4f1ea] selection:bg-[#d43d17] selection:text-white" style="font-family: 'Inter', sans-serif;">\r
\r
  <!-- Ambient WebGL Background -->\r
  <canvas id="bg-gl" class="absolute inset-0 w-full h-full -z-10 block pointer-events-none" aria-hidden="true"></canvas>\r
\r
  <main class="relative z-10 flex flex-col items-center text-center w-full max-w-md px-6">\r
    \r
    <!-- Company Header -->\r
    <div class="mb-16 overflow-hidden">\r
      <div class="reveal-element text-sm font-normal tracking-tight text-stone-700 opacity-0 translate-y-full">\r
        AETHER SYSTEMS\r
      </div>\r
    </div>\r
\r
    <!-- Component Area -->\r
    <div class="mb-8 stagger-word text-xs font-mono tracking-[0.3em] uppercase text-[#d43d17] font-normal">\r
      SYS 07 / IGNITE\r
    </div>\r
\r
    <div class="intro-wrapper opacity-0 scale-[0.55] blur-[8px]">\r
      <button id="btn" type="button" class="group relative block w-[264px] h-[78px] border-0 p-[7px] rounded-[24px] cursor-pointer outline-none transition-all duration-300 ease-[cubic-bezier(.34,1.4,.5,1)] hover:-translate-y-[2px] active:translate-y-[1px] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-[#d43d17] focus-visible:outline-offset-[5px] bg-[linear-gradient(180deg,#3c3f46_0%,#15171b_55%,#2a2d33_100%)] shadow-[0_26px_52px_rgba(15,12,10,.35),0_3px_10px_rgba(0,0,0,.35),inset_0_1px_0_rgba(255,255,255,.14)] hover:shadow-[0_32px_64px_rgba(160,60,12,.3),0_4px_12px_rgba(0,0,0,.4),inset_0_1px_0_rgba(255,255,255,.16)]">\r
        <span class="relative block w-full h-full rounded-[17px] overflow-hidden bg-[#06050a] flex items-center justify-center shadow-[inset_0_2px_8px_rgba(0,0,0,.9)]">\r
          <canvas id="gl" class="absolute inset-0 w-full h-full block" aria-hidden="true"></canvas>\r
          <span class="relative z-10 pointer-events-none font-medium text-sm tracking-[0.34em] indent-[0.34em] text-[#fdf6ee]" style="text-shadow: 0 0 14px rgba(255, 170, 100, .55), 0 1px 6px rgba(0, 0, 0, .9);">LAUNCH</span>\r
        </span>\r
      </button>\r
    </div>\r
\r
    <div class="mt-8 stagger-word text-xs text-stone-500 tracking-wide font-light leading-relaxed max-w-[280px]">\r
      Hover to prime the core accelerator, click to execute initialization.\r
    </div>\r
\r
  </main>\r
\r
  <script>\r
    // --- GSAP Animations ---\r
    gsap.registerPlugin(ScrollTrigger);\r
\r
    // Prepare text for masked staggered reveal\r
    document.querySelectorAll('.stagger-word').forEach(el => {\r
      const words = el.innerText.trim().split(' ');\r
      el.innerHTML = words.map(w => \`<span class="inline-block overflow-hidden align-top"><span class="reveal-word inline-block translate-y-full opacity-0">\${w}&nbsp;</span></span>\`).join('');\r
    });\r
\r
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });\r
\r
    // Header reveal\r
    tl.to(".reveal-element", {\r
      y: "0%",\r
      opacity: 1,\r
      duration: 1,\r
      ease: "expo.out"\r
    }, "+=0.2");\r
\r
    // Masked staggered word reveal\r
    tl.to(".reveal-word", {\r
      y: "0%",\r
      opacity: 1,\r
      duration: 0.8,\r
      stagger: 0.04,\r
      ease: "power4.out"\r
    }, "-=0.6");\r
\r
    // Intro Button Sequence\r
    tl.to(".intro-wrapper", {\r
      scale: 1.05,\r
      opacity: 1,\r
      duration: 0.8,\r
      ease: "back.out(1.5)",\r
      onUpdate: function() {\r
        let progress = this.progress();\r
        let blurAmount = Math.max(0, 8 * (1 - progress * 1.5));\r
        gsap.set(".intro-wrapper", { filter: \`blur(\${blurAmount}px)\` });\r
      }\r
    }, "-=0.8");\r
\r
    tl.to(".intro-wrapper", {\r
      scale: 1,\r
      duration: 0.4,\r
      ease: "power2.out"\r
    });\r
\r
    // Subtle Ambient Parallax\r
    document.addEventListener("mousemove", (e) => {\r
      const x = (e.clientX / window.innerWidth - 0.5) * 12;\r
      const y = (e.clientY / window.innerHeight - 0.5) * 12;\r
      gsap.to(".intro-wrapper", {\r
        x: x,\r
        y: y,\r
        duration: 2,\r
        ease: "power2.out"\r
      });\r
    });\r
\r
\r
    // --- Ambient Background WebGL ---\r
    (function() {\r
      var canvas = document.getElementById('bg-gl');\r
      var gl = canvas.getContext('webgl');\r
      if (!gl) return;\r
\r
      var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';\r
      var FS = \`\r
        precision highp float;\r
        uniform vec2 u_res;\r
        uniform float u_time;\r
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}\r
        float noise(vec2 p){\r
          vec2 i=floor(p), f=fract(p);\r
          vec2 u=f*f*(3.0-2.0*f);\r
          return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),\r
                     mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);\r
        }\r
        void main(){\r
          vec2 uv = gl_FragCoord.xy / u_res;\r
          float n = noise(uv * 2.5 + vec2(u_time * 0.015, u_time * 0.025));\r
          n += noise(uv * 5.0 - vec2(u_time * 0.01, u_time * 0.02)) * 0.5;\r
          // Soft ambient cream tones\r
          vec3 col1 = vec3(0.957, 0.945, 0.918);\r
          vec3 col2 = vec3(0.925, 0.910, 0.880);\r
          vec3 finalCol = mix(col1, col2, n * 0.6 + 0.2);\r
          gl_FragColor = vec4(finalCol, 1.0);\r
        }\r
      \`;\r
\r
      function compile(type, src) {\r
        var s = gl.createShader(type);\r
        gl.shaderSource(s, src);\r
        gl.compileShader(s);\r
        return s;\r
      }\r
      var prog = gl.createProgram();\r
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));\r
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));\r
      gl.linkProgram(prog);\r
      gl.useProgram(prog);\r
\r
      var buf = gl.createBuffer();\r
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);\r
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);\r
      var locP = gl.getAttribLocation(prog, 'p');\r
      gl.enableVertexAttribArray(locP);\r
      gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);\r
\r
      var uRes = gl.getUniformLocation(prog, 'u_res');\r
      var uTime = gl.getUniformLocation(prog, 'u_time');\r
\r
      function resize() {\r
        var dpr = Math.min(window.devicePixelRatio || 1, 2);\r
        var w = window.innerWidth * dpr;\r
        var h = window.innerHeight * dpr;\r
        if (canvas.width !== w || canvas.height !== h) {\r
          canvas.width = w;\r
          canvas.height = h;\r
          gl.viewport(0, 0, w, h);\r
        }\r
      }\r
      window.addEventListener('resize', resize);\r
      resize();\r
\r
      function frame(now) {\r
        resize();\r
        gl.uniform2f(uRes, canvas.width, canvas.height);\r
        gl.uniform1f(uTime, now / 1000);\r
        gl.drawArrays(gl.TRIANGLES, 0, 3);\r
        requestAnimationFrame(frame);\r
      }\r
      requestAnimationFrame(frame);\r
    })();\r
\r
\r
    // --- Portal Button WebGL ---\r
    (function () {\r
      var btn = document.getElementById('btn');\r
      var canvas = document.getElementById('gl');\r
      var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
      var gl = canvas.getContext('webgl');\r
      if (!gl) { document.body.classList.add('nogl'); return; }\r
\r
      var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';\r
      var FS = [\r
        'precision highp float;',\r
        'uniform vec2 u_res;',\r
        'uniform float u_time;',\r
        'uniform float u_warp;',\r
        'uniform float u_flash;',\r
        'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}',\r
        'float noise(vec2 p){',\r
        '  vec2 i=floor(p), f=fract(p);',\r
        '  vec2 u=f*f*(3.0-2.0*f);',\r
        '  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),',\r
        '             mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);',\r
        '}',\r
        'float fbm(vec2 p){',\r
        '  float v=0.0; float a=0.5;',\r
        '  for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.07+vec2(13.1,5.7); a*=0.5; }',\r
        '  return v;',\r
        '}',\r
        'void main(){',\r
        '  vec2 sc = gl_FragCoord.xy / u_res;',\r
        '  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;',\r
        '  float r = length(uv);',\r
        '  float rr = max(r, 0.08);',\r
        '  float a = atan(uv.y, uv.x);',\r
        '  float t = u_time;',\r
        '  vec3 col = vec3(0.012, 0.011, 0.014);',\r
        '  float hz = fbm(uv * 2.6 + vec2(t * 0.35, 1.7));',\r
        '  col += vec3(0.13, 0.06, 0.032) * hz * (0.7 + 0.6 * u_warp);',\r
        '  for (int i = 0; i < 3; i++) {',\r
        '    float fi = float(i);',\r
        '    float ringN = 26.0 + fi * 9.0;',\r
        '    vec2 sp = vec2((a / 6.28318 + 0.5) * ringN,',\r
        '                   (0.3 + fi * 0.22) / rr + t * (2.0 + fi * 1.2));',\r
        '    vec2 cell = floor(sp);',\r
        '    vec2 f = fract(sp);',\r
        '    float h = hash(cell + fi * 17.31);',\r
        '    float on = step(0.68, h);',\r
        '    vec2 c = vec2(0.2 + 0.6 * hash(cell + 4.7), 0.5);',\r
        '    vec2 dlt = f - c;',\r
        '    float sy = mix(130.0, 8.0, u_warp);',\r
        '    float star = on * exp(-(dlt.x * dlt.x * 150.0 + dlt.y * dlt.y * sy));',\r
        '    float tw = 0.7 + 0.3 * sin(h * 81.0 + t * 9.0);',\r
        '    tw = mix(tw, 1.0, u_warp);',\r
        '    vec3 sCol = mix(vec3(1.0, 0.94, 0.85), vec3(1.0, 0.6, 0.33), step(0.9, h));',\r
        '    float fade = smoothstep(0.02, 0.25, r);',\r
        '    col += sCol * star * tw * fade * (1.1 + 0.7 * u_warp);',\r
        '  }',\r
        '  col += vec3(1.0, 0.8, 0.58) * u_warp * 0.32 * exp(-r * 4.0);',\r
        '  vec2 e = sc * (1.0 - sc);',\r
        '  col *= 0.3 + 0.7 * pow(e.x * e.y * 16.0, 0.3);',\r
        '  col = mix(col, vec3(1.0, 0.97, 0.92), clamp(u_flash, 0.0, 1.0));',\r
        '  gl_FragColor = vec4(col, 1.0);',\r
        '}'\r
      ].join('\\n');\r
\r
      function compile(type, src) {\r
        var s = gl.createShader(type);\r
        gl.shaderSource(s, src);\r
        gl.compileShader(s);\r
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {\r
          console.error('shader compile failed:', gl.getShaderInfoLog(s));\r
        }\r
        return s;\r
      }\r
      var prog = gl.createProgram();\r
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));\r
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));\r
      gl.linkProgram(prog);\r
      gl.useProgram(prog);\r
\r
      var buf = gl.createBuffer();\r
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);\r
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);\r
      var locP = gl.getAttribLocation(prog, 'p');\r
      gl.enableVertexAttribArray(locP);\r
      gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);\r
\r
      var uRes = gl.getUniformLocation(prog, 'u_res');\r
      var uTime = gl.getUniformLocation(prog, 'u_time');\r
      var uWarp = gl.getUniformLocation(prog, 'u_warp');\r
      var uFlash = gl.getUniformLocation(prog, 'u_flash');\r
\r
      function resize() {\r
        var dpr = Math.min(window.devicePixelRatio || 1, 2);\r
        var w = Math.max(1, Math.round(canvas.clientWidth * dpr));\r
        var h = Math.max(1, Math.round(canvas.clientHeight * dpr));\r
        if (canvas.width !== w || canvas.height !== h) {\r
          canvas.width = w;\r
          canvas.height = h;\r
          gl.viewport(0, 0, w, h);\r
        }\r
      }\r
      window.addEventListener('resize', resize);\r
      resize();\r
\r
      var warp = 0, warpTarget = 0, flash = 0, z = 0;\r
      var last = performance.now();\r
\r
      btn.addEventListener('mouseenter', function () { warpTarget = 1; });\r
      btn.addEventListener('mouseleave', function () { warpTarget = 0; });\r
      btn.addEventListener('focus', function () { warpTarget = 1; });\r
      btn.addEventListener('blur', function () { warpTarget = 0; });\r
      btn.addEventListener('click', function () {\r
        flash = 1;\r
        warp = 0;\r
        z = 0;\r
      });\r
\r
      function frame(now) {\r
        var dt = Math.min(0.05, (now - last) / 1000);\r
        last = now;\r
        warp += (warpTarget - warp) * Math.min(1, dt * 2.6);\r
        flash *= Math.exp(-4.5 * dt);\r
        z += dt * (0.05 + warp * 1.35);\r
        resize();\r
        gl.uniform2f(uRes, canvas.width, canvas.height);\r
        gl.uniform1f(uTime, reduced ? 4.0 : z);\r
        gl.uniform1f(uWarp, warp);\r
        gl.uniform1f(uFlash, flash);\r
        gl.drawArrays(gl.TRIANGLES, 0, 3);\r
        requestAnimationFrame(frame);\r
      }\r
      requestAnimationFrame(frame);\r
    })();\r
  <\/script>\r
</body>\r
</html>`,Q=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Component Preview</title>\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
  <style>\r
    html, body {\r
      height: 100%;\r
      margin: 0;\r
      padding: 0;\r
    }\r
    body {\r
      height: 100%;\r
      overflow: auto;\r
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\r
      background: #000000;\r
      color: #ffffff;\r
    }\r
    .component-wrapper {\r
      width: 100%;\r
      height: 100%;\r
      padding: 0;\r
      box-sizing: border-box;\r
      overflow: auto;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="component-wrapper">\r
    <html><head></head><body><button class="group/btn relative">\r
                <div class="-inset-1 group-hover/btn:opacity-75 transition duration-500 bg-amber-500/40 opacity-40 rounded-xl absolute blur"></div>\r
                <div class="relative bg-gradient-to-b from-amber-200 via-amber-300 to-amber-500 text-amber-950 rounded-xl px-8 py-4 flex items-center gap-3 shadow-[0_0_0_1px_rgba(251,191,36,0.5),0_4px_0_#b45309,0_10px_15px_-3px_rgba(0,0,0,0.5)] active:translate-y-[2px] active:shadow-[0_0_0_1px_rgba(251,191,36,0.5),0_2px_0_#b45309] transition-all duration-150">\r
                    <span class="text-lg font-medium tracking-tight">Initialize Launch</span>\r
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="zap" class="lucide lucide-zap w-5 h-5 fill-amber-950/20 stroke-[1.5]"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" class=""></path></svg>\r
                </div>\r
            </button></body></html>\r
  </div>\r
  \r
    <script>\r
      (function() {\r
        function checkAndCenter() {\r
          // Use double requestAnimationFrame to ensure DOM is fully painted and layout is stable\r
          requestAnimationFrame(function() {\r
            requestAnimationFrame(function() {\r
              const wrapper = document.querySelector('.component-wrapper');\r
              if (!wrapper) return;\r
              \r
              // Get all child elements\r
              const children = Array.from(wrapper.children);\r
              if (children.length === 0) return;\r
              \r
              // Temporarily override wrapper styles to shrink-wrap for measurement\r
              // Set inline styles to shrink-wrap (inline styles override CSS)\r
              wrapper.style.display = 'inline-block';\r
              wrapper.style.width = 'auto';\r
              wrapper.style.height = 'auto';\r
              wrapper.style.overflow = 'visible';\r
              wrapper.style.boxSizing = 'content-box';\r
              \r
              // Force multiple reflows to ensure styles are fully applied\r
              void wrapper.offsetHeight;\r
              void wrapper.offsetWidth;\r
              void wrapper.offsetHeight;\r
              \r
              // Measure the wrapper's content size\r
              const contentWidth = wrapper.offsetWidth;\r
              const contentHeight = wrapper.offsetHeight;\r
              \r
              // Restore original styles by removing inline styles we added\r
              wrapper.style.removeProperty('display');\r
              wrapper.style.removeProperty('width');\r
              wrapper.style.removeProperty('height');\r
              wrapper.style.removeProperty('overflow');\r
              wrapper.style.removeProperty('box-sizing');\r
              \r
              // If content is less than 500x500, center it\r
              if (contentWidth > 0 && contentHeight > 0 && contentWidth < 500 && contentHeight < 500) {\r
                wrapper.style.display = 'flex';\r
                wrapper.style.alignItems = 'center';\r
                wrapper.style.justifyContent = 'center';\r
              }\r
            });\r
          });\r
        }\r
        \r
        // Check immediately and after delays to ensure content is rendered and styled\r
        function runChecks() {\r
          checkAndCenter();\r
          setTimeout(checkAndCenter, 50);\r
          setTimeout(checkAndCenter, 150);\r
          setTimeout(checkAndCenter, 300);\r
          setTimeout(checkAndCenter, 500);\r
          setTimeout(checkAndCenter, 1000);\r
        }\r
        \r
        if (document.readyState === 'loading') {\r
          document.addEventListener('DOMContentLoaded', runChecks);\r
        } else {\r
          runChecks();\r
        }\r
        \r
        // Also check when images or other resources load\r
        window.addEventListener('load', () => {\r
          setTimeout(checkAndCenter, 100);\r
          setTimeout(checkAndCenter, 300);\r
        });\r
        \r
        // Use ResizeObserver to detect size changes\r
        if (window.ResizeObserver) {\r
          setTimeout(() => {\r
            const wrapper = document.querySelector('.component-wrapper');\r
            if (wrapper) {\r
              const observer = new ResizeObserver(() => {\r
                setTimeout(checkAndCenter, 50);\r
              });\r
              observer.observe(wrapper);\r
            }\r
          }, 500);\r
        }\r
      })();\r
    <\/script>\r
  \r
</body>\r
</html>\r
`,rr=`<!DOCTYPE html>\r
<html lang="en"><head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Imaginie — Stay close to your imagination.</title>\r
  <!-- Tailwind CSS -->\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
  <!-- Iconify Icons -->\r
  <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
  <!-- Google Fonts -->\r
  <link rel="preconnect" href="https://fonts.googleapis.com">\r
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">\r
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&amp;family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&amp;display=swap" rel="stylesheet">\r
  <style>\r
    .font-serif {\r
      font-family: 'Playfair Display', Georgia, serif;\r
    }\r
    .font-sans {\r
      font-family: 'Inter', sans-serif;\r
    }\r
    /* Smooth custom animations */\r
    .word-span {\r
      display: inline-block;\r
      opacity: 0;\r
      transform: translateY(12px) translateZ(0);\r
      filter: blur(4px);\r
      transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);\r
    }\r
    .word-span.visible {\r
      opacity: 1;\r
      transform: translateY(0) translateZ(0);\r
      filter: blur(0);\r
    }\r
    /* Holographic button glow */\r
    .holo-btn {\r
      position: relative;\r
      background: linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(240,220,205,0.9) 50%, rgba(220,240,255,0.9) 100%);\r
      box-shadow: 0 0 20px rgba(255, 255, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6);\r
      transition: all 0.4s ease;\r
    }\r
    .holo-btn:hover {\r
      transform: translateY(-1px);\r
      box-shadow: 0 0 30px rgba(255, 220, 180, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.8);\r
    }\r
  </style>\r
</head>\r
<body class="bg-[#030303] text-[#f4f4f6] font-sans antialiased overflow-x-hidden min-h-screen flex flex-col justify-between" style="background-image: radial-gradient(circle at 10% 20%, rgba(15, 11, 28, 0.6) 0%, rgba(3, 3, 3, 1) 80%);">\r
\r
  <!-- Interactive Background Canvas (WebGL/Nebula simulation) -->\r
  <canvas id="ambient-starfield" class="absolute inset-0 pointer-events-none z-0" style="opacity: 0.45;"></canvas>\r
\r
  <!-- Header Navigation -->\r
  <header class="relative z-50 w-full max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between">\r
    <div class="flex items-center gap-12">\r
      <!-- Logo -->\r
      <a href="#" class="text-xl font-semibold tracking-tight text-white hover:opacity-90 transition-opacity">\r
        Imaginie\r
      </a>\r
      <!-- Nav Links -->\r
      <nav class="hidden md:flex items-center gap-8">\r
        <a href="#" class="text-[13px] text-[#9a9a9f] hover:text-white transition-colors duration-200">How it works</a>\r
        <a href="#" class="text-[13px] text-[#9a9a9f] hover:text-white transition-colors duration-200">Features</a>\r
        <a href="#" class="text-[13px] text-[#9a9a9f] hover:text-white transition-colors duration-200">Pricing</a>\r
      </nav>\r
    </div>\r
    <!-- Log In CTA -->\r
    <div>\r
      <a href="#" class="px-5 py-2 text-[13px] font-medium text-white bg-[#ffffff0a] border border-[#ffffff10] rounded-full hover:bg-[#ffffff15] transition-all duration-300">\r
        Log in\r
      </a>\r
    </div>\r
  </header>\r
\r
  <!-- Main Hero Workspace Section -->\r
  <main class="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto py-8">\r
    \r
    <!-- Left Copy Column -->\r
    <div class="lg:col-span-5 flex flex-col space-y-8 text-left max-w-xl lg:max-w-none">\r
      \r
      <!-- High-fidelity Headline (Letter/Word animated) -->\r
      <h1 id="hero-title" class="text-5xl md:text-6xl lg:text-[64px] font-serif leading-[1.08] tracking-tight text-white py-1">\r
        Stay close to your imagination.\r
      </h1>\r
\r
      <!-- Description Subhead -->\r
      <p id="hero-desc" class="text-[14px] md:text-[15px] text-[#94949a] leading-relaxed max-w-[430px] opacity-0 translate-y-4 transition-all duration-1000 ease-out delay-500">\r
        Where ideas begin as sparks and emerge as living experiences through the power of AI. We transform what doesn't exist yet into something unforgettable.\r
      </p>\r
\r
      <!-- Action Buttons -->\r
      <div id="hero-actions" class="flex flex-wrap items-center gap-4 pt-2 opacity-0 translate-y-4 transition-all duration-1000 ease-out delay-700">\r
        <a href="#" class="px-5 py-3 text-[13px] font-medium text-white bg-[#0e0e11] border border-[#ffffff12] rounded-full hover:bg-[#16161b] hover:border-[#ffffff1c] transition-all duration-300 flex items-center gap-2">\r
          See how it works\r
        </a>\r
        <a href="#" class="holo-btn px-6 py-3 text-[13px] font-semibold text-[#0d0a12] rounded-full flex items-center gap-1.5 transition-transform duration-300">\r
          Begin the journey\r
          <iconify-icon icon="solar:arrow-right-linear" class="text-base font-semibold" style="stroke-width: 2;"></iconify-icon>\r
        </a>\r
      </div>\r
\r
      <!-- Social Proof / Creators Indicator -->\r
      <div id="hero-proof" class="flex items-center gap-3.5 pt-8 opacity-0 translate-y-4 transition-all duration-1000 ease-out delay-900">\r
        <!-- Avatars Stack -->\r
        <div class="flex -space-x-3.5">\r
          <img class="w-7 h-7 rounded-full border border-black object-cover filter brightness-95" src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/2f563338-39fa-47ea-9761-658d4f3f84db_1600w.jpg" alt="Creator">\r
          <img class="w-7 h-7 rounded-full border border-black object-cover filter brightness-95" src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4f5668c5-fc4a-44e0-bc5e-a664189d3c31_1600w.jpg" alt="Creator">\r
          <img class="w-7 h-7 rounded-full border border-black object-cover filter brightness-95" src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/eca707cc-a5b7-439a-b4fd-247f6106c2e1_1600w.jpg" alt="Creator">\r
          <img class="w-7 h-7 rounded-full border border-black object-cover filter brightness-95" src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/77415a2e-dcbc-4748-a29d-fced4821881a_1600w.jpg" alt="Creator">\r
        </div>\r
        <!-- Copy text -->\r
        <p class="text-[12px] text-[#86868b] tracking-normal">\r
          Used by <span class="text-white font-medium">12,000+</span> builders, creators, and professionals\r
        </p>\r
      </div>\r
\r
    </div>\r
\r
    <!-- Right Artistic Cosmic Portal Column -->\r
    <div class="lg:col-span-7 flex justify-center lg:justify-end relative w-full h-[480px] md:h-[620px] lg:h-[680px]">\r
      \r
      <!-- Outer glowing bronze border frame (Portal Container) -->\r
      <div class="relative w-full max-w-[500px] h-full rounded-t-[180px] rounded-b-[40px] p-[5px] bg-gradient-to-tr from-[#1b120f] via-[#a3704c] to-[#e6c29e] shadow-[0_0_80px_rgba(163,112,76,0.15)] overflow-hidden flex items-center justify-center transition-transform duration-700 hover:scale-[1.01]">\r
        \r
        <!-- Inner shadow & ambient overlay wrapper -->\r
        <div class="relative w-full h-full rounded-t-[176px] rounded-b-[36px] overflow-hidden bg-black flex items-center justify-center">\r
          \r
          <!-- Background Cosmic Dust Image (Aura Asset) -->\r
          <video src="https://wypspaektjjiccarxrgy.supabase.co/storage/v1/object/public/generated-page-media/302e86e0-80d8-4ba5-82e8-004220675655/2026-05-20/1779252781481-eabde810-981e-4ee8-a143-4bee829a788c.mp4" poster="https://wypspaektjjiccarxrgy.supabase.co/storage/v1/object/public/generated-page-media/302e86e0-80d8-4ba5-82e8-004220675655/2026-05-20/1779245193658-07a4020a-dced-499d-ac91-36b6037f907e.png" data-neuform-generated-video="true" data-neuform-video-preset="loop-in-view" muted="" playsinline="" preload="metadata" loop="" aria-label="Cosmic Window" class="absolute inset-0 w-full h-full object-cover opacity-85 mix-blend-lighten filter brightness-110 saturate-[1.1]"></video>\r
\r
          <!-- Interactive Star/Nebula Field Canvas inside the window -->\r
          <canvas id="portal-stars" class="absolute inset-0 w-full h-full z-10 mix-blend-screen pointer-events-none"></canvas>\r
\r
          <!-- Cosmic Horizon Layer Glow -->\r
          <div class="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-[#0e0c15] via-transparent to-transparent z-20"></div>\r
\r
          <!-- Futuristic Figure Silhouette sitting in deep observation -->\r
          <div class="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">\r
            \r
            <!-- Glow around head / focal aura -->\r
            <div class="absolute -top-3 w-10 h-10 rounded-full bg-orange-400 opacity-40 blur-md animate-pulse"></div>\r
            <div class="absolute -top-1 w-6 h-6 rounded-full bg-yellow-100 opacity-60 blur-sm"></div>\r
\r
            <!-- Sleek SVG silhouette (Person in circular ergonomic egg-chair) -->\r
            <svg class="w-24 h-24 text-black filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]" viewBox="0 0 100 100" fill="currentColor">\r
              <!-- Pod / Chair -->\r
              <path d="M50,15 C30,15 20,30 20,55 C20,75 32,85 50,85 C68,85 80,75 80,55 C80,30 70,15 50,15 Z" fill="#060608"></path>\r
              <!-- Inner Cushion Cutout -->\r
              <path d="M50,22 C35,22 26,33 26,55 C26,70 34,78 50,78 C66,78 74,70 74,55 C74,33 65,22 50,22 Z" fill="#010102"></path>\r
              <!-- Person Silhouette inside -->\r
              <!-- Torso & Arms -->\r
              <path d="M46,68 L54,68 L54,58 L52,50 L48,50 L46,58 Z" fill="#08080c"></path>\r
              <!-- Head -->\r
              <circle cx="50" cy="45" r="4.5" fill="#08080c"></circle>\r
              <!-- Glow back rim on seat -->\r
              <path d="M26,55 C26,62 30,70 38,74" stroke="#e6c29e" stroke-width="1" fill="none" opacity="0.4"></path>\r
              <path d="M74,55 C74,62 70,70 62,74" stroke="#a3704c" stroke-width="1" fill="none" opacity="0.3"></path>\r
            </svg>\r
\r
          </div>\r
\r
          <!-- Glass reflection light glare on the screen -->\r
          <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none z-20" style="mix-blend-mode: overlay;"></div>\r
\r
        </div>\r
      </div>\r
\r
      <!-- Left Bottom soft dark gradient blend for natural shadow -->\r
      <div class="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#030303] to-transparent z-40 pointer-events-none"></div>\r
\r
    </div>\r
\r
  </main>\r
\r
  <!-- Fine Footer Branding -->\r
  <footer class="relative z-50 w-full max-w-7xl mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between border-t border-[#ffffff05] text-[11px] text-[#636366] gap-4">\r
    <div class="flex items-center gap-1.5">\r
      <span>© 2026 Imaginie Inc. All rights reserved.</span>\r
    </div>\r
    <div class="flex items-center gap-6">\r
      <a href="#" class="hover:text-white transition-colors duration-200">Terms of Service</a>\r
      <a href="#" class="hover:text-white transition-colors duration-200">Privacy Policy</a>\r
      <a href="#" class="hover:text-white transition-colors duration-200">System Status</a>\r
    </div>\r
  </footer>\r
\r
  <!-- Script for Animations & Live Cosmic Canvas Simulation (WebGL Quality 2D Context) -->\r
  <script>\r
    // 1. Text Animation: Splitting the header words cleanly and fading in one by one.\r
    const title = document.getElementById('hero-title');\r
    const titleText = title.textContent.trim();\r
    title.innerHTML = '';\r
    \r
    // Split text into words safely\r
    const words = titleText.split(/\\s+/);\r
    words.forEach((word, index) => {\r
      const span = document.createElement('span');\r
      span.className = 'word-span';\r
      span.innerHTML = word + '&nbsp;';\r
      span.style.transitionDelay = \`\${index * 80}ms\`;\r
      title.appendChild(span);\r
    });\r
\r
    // Trigger animations when content loaded\r
    window.addEventListener('DOMContentLoaded', () => {\r
      setTimeout(() => {\r
        const spans = document.querySelectorAll('.word-span');\r
        spans.forEach(span => span.classList.add('visible'));\r
      }, 100);\r
\r
      setTimeout(() => {\r
        document.getElementById('hero-desc').style.opacity = '1';\r
        document.getElementById('hero-desc').style.transform = 'translateY(0)';\r
      }, 400);\r
\r
      setTimeout(() => {\r
        document.getElementById('hero-actions').style.opacity = '1';\r
        document.getElementById('hero-actions').style.transform = 'translateY(0)';\r
      }, 650);\r
\r
      setTimeout(() => {\r
        document.getElementById('hero-proof').style.opacity = '1';\r
        document.getElementById('hero-proof').style.transform = 'translateY(0)';\r
      }, 850);\r
    });\r
\r
    // 2. Interactive Starfield Canvas inside the Portal Frame\r
    const portalCanvas = document.getElementById('portal-stars');\r
    const ctxPortal = portalCanvas.getContext('2d');\r
    \r
    let stars = [];\r
    let portalWidth = 0;\r
    let portalHeight = 0;\r
\r
    function resizePortalCanvas() {\r
      const rect = portalCanvas.getBoundingClientRect();\r
      portalWidth = rect.width;\r
      portalHeight = rect.height;\r
      portalCanvas.width = portalWidth;\r
      portalCanvas.height = portalHeight;\r
      initStars();\r
    }\r
\r
    function initStars() {\r
      stars = [];\r
      const count = 45;\r
      for (let i = 0; i < count; i++) {\r
        stars.push({\r
          x: Math.random() * portalWidth,\r
          y: Math.random() * portalHeight,\r
          radius: Math.random() * 1.5 + 0.5,\r
          color: getRandomColor(),\r
          speed: Math.random() * 0.15 + 0.05,\r
          angle: Math.random() * Math.PI * 2,\r
          pulse: Math.random() * 0.02\r
        });\r
      }\r
    }\r
\r
    function getRandomColor() {\r
      const colors = [\r
        'rgba(230, 194, 158, ', // Bronze/gold matches frame\r
        'rgba(244, 244, 246, ', // Pure soft white\r
        'rgba(173, 140, 255, ', // Purple starlight\r
        'rgba(135, 206, 250, '  // Cool space blue\r
      ];\r
      return colors[Math.floor(Math.random() * colors.length)];\r
    }\r
\r
    function drawStars() {\r
      ctxPortal.clearRect(0, 0, portalWidth, portalHeight);\r
      \r
      stars.forEach(s => {\r
        // Drift movement\r
        s.x += Math.cos(s.angle) * s.speed;\r
        s.y += Math.sin(s.angle) * s.speed;\r
        \r
        // Bounce bounds inside space window\r
        if (s.x < 0 || s.x > portalWidth) s.angle = Math.PI - s.angle;\r
        if (s.y < 0 || s.y > portalHeight) s.angle = -s.angle;\r
\r
        // Sparkle fade\r
        s.speed += (Math.random() - 0.5) * 0.01;\r
        s.speed = Math.max(0.02, Math.min(s.speed, 0.25));\r
\r
        // Pulsing glow alpha\r
        const alpha = 0.3 + Math.abs(Math.sin(Date.now() * s.pulse)) * 0.7;\r
        ctxPortal.beginPath();\r
        ctxPortal.arc(s.x, s.y, s.radius, 0, Math.PI * 2);\r
        ctxPortal.fillStyle = s.color + alpha + ')';\r
        ctxPortal.shadowBlur = s.radius * 4;\r
        ctxPortal.shadowColor = s.color + '0.8)';\r
        ctxPortal.fill();\r
      });\r
\r
      requestAnimationFrame(drawStars);\r
    }\r
\r
    // 3. Ambient Starfield on Page Background\r
    const ambientCanvas = document.getElementById('ambient-starfield');\r
    const ctxAmbient = ambientCanvas.getContext('2d');\r
    let ambientStars = [];\r
\r
    function resizeAmbientCanvas() {\r
      ambientCanvas.width = window.innerWidth;\r
      ambientCanvas.height = window.innerHeight;\r
      initAmbientStars();\r
    }\r
\r
    function initAmbientStars() {\r
      ambientStars = [];\r
      const count = 70;\r
      for (let i = 0; i < count; i++) {\r
        ambientStars.push({\r
          x: Math.random() * ambientCanvas.width,\r
          y: Math.random() * ambientCanvas.height,\r
          size: Math.random() * 0.8 + 0.2,\r
          opacity: Math.random() * 0.6 + 0.1,\r
          drift: Math.random() * 0.02 + 0.01\r
        });\r
      }\r
    }\r
\r
    function drawAmbientStars() {\r
      ctxAmbient.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);\r
      ambientStars.forEach(s => {\r
        s.y -= s.drift;\r
        if (s.y < 0) s.y = ambientCanvas.height;\r
        ctxAmbient.fillStyle = \`rgba(255, 255, 255, \${s.opacity})\`;\r
        ctxAmbient.fillRect(s.x, s.y, s.size, s.size);\r
      });\r
      requestAnimationFrame(drawAmbientStars);\r
    }\r
\r
    window.addEventListener('resize', () => {\r
      resizePortalCanvas();\r
      resizeAmbientCanvas();\r
    });\r
\r
    // Initial setups\r
    resizePortalCanvas();\r
    resizeAmbientCanvas();\r
    drawStars();\r
    drawAmbientStars();\r
  <\/script>\r
\r
<script data-neuform-video-controller="true">\r
(function () {\r
  function playVideo(video) {\r
    var promise = video.play();\r
    if (promise && typeof promise.catch === "function") {\r
      promise.catch(function () {});\r
    }\r
  }\r
  function setupVideo(video) {\r
    if (video.__neuformVideoReady === true) return;\r
    video.__neuformVideoReady = true;\r
    video.muted = true;\r
    video.playsInline = true;\r
    var preset = video.dataset.neuformVideoPreset || "loop-in-view";\r
    if (preset === "hover") {\r
      video.addEventListener("mouseenter", function () { playVideo(video); });\r
      video.addEventListener("mouseleave", function () {\r
        video.pause();\r
        video.currentTime = 0;\r
      });\r
      return;\r
    }\r
    if (!("IntersectionObserver" in window)) {\r
      playVideo(video);\r
      return;\r
    }\r
    var observer = new IntersectionObserver(function (entries) {\r
      entries.forEach(function (entry) {\r
        if (entry.isIntersecting) {\r
          if (preset === "play-once" && video.__neuformVideoPlayed === true) return;\r
          playVideo(video);\r
        } else {\r
          video.pause();\r
        }\r
      });\r
    }, { threshold: 0.35 });\r
    if (preset === "play-once") {\r
      video.addEventListener("ended", function () {\r
        video.__neuformVideoPlayed = true;\r
      }, { once: true });\r
    }\r
    observer.observe(video);\r
  }\r
  function setupVideos() {\r
    document.querySelectorAll("video[data-neuform-video-preset]").forEach(setupVideo);\r
  }\r
  if (document.readyState === "loading") {\r
    document.addEventListener("DOMContentLoaded", setupVideos);\r
  } else {\r
    setupVideos();\r
  }\r
})();<\/script></body></html>`,nr=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">\r
    <title>N E X U S &mdash; Tactile Fluidics</title>\r
    \r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    \r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap" rel="stylesheet">\r
</head>\r
<body class="bg-[#02040a] text-neutral-200 h-screen w-screen overflow-hidden font-['Inter',sans-serif] selection:bg-[#06b6d4] selection:text-black relative">\r
\r
    <!-- Ambient WebGL Background -->\r
    <canvas id="bg-canvas" class="absolute inset-0 w-full h-full block pointer-events-none z-0 opacity-0" aria-hidden="true"></canvas>\r
\r
    <!-- Top Navigation / Logo -->\r
    <header class="absolute top-0 left-0 w-full p-6 sm:p-10 z-20 flex justify-between items-center opacity-0 nav-reveal">\r
        <div class="font-light text-sm tracking-[0.4em] uppercase text-neutral-400">\r
            N E X U S\r
        </div>\r
        <div class="flex gap-4">\r
            <div class="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" style="animation-duration: 3s;"></div>\r
        </div>\r
    </header>\r
\r
    <!-- Main Content Layer -->\r
    <main class="content-layer relative z-10 w-full h-full flex flex-col items-center justify-center px-4">\r
        \r
        <div class="tag font-mono text-xs tracking-[0.3em] uppercase text-[#06b6d4] mb-8 sm:mb-12 opacity-0 transform translate-y-4">\r
            System 07 / Viscosity\r
        </div>\r
\r
        <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight font-normal text-neutral-100 flex flex-wrap justify-center gap-x-3 gap-y-2 max-w-4xl text-center mb-6 overflow-hidden">\r
            <span class="overflow-hidden inline-block"><span class="reveal-word inline-block translate-y-full will-change-transform">Viscous</span></span>\r
            <span class="overflow-hidden inline-block"><span class="reveal-word inline-block translate-y-full will-change-transform text-neutral-400">Fields.</span></span>\r
            <span class="overflow-hidden inline-block"><span class="reveal-word inline-block translate-y-full will-change-transform">Reengineered.</span></span>\r
        </h1>\r
\r
        <p class="subhead text-sm sm:text-base text-neutral-400 font-light tracking-wide max-w-md text-center mb-12 sm:mb-16 opacity-0 transform translate-y-4">\r
            Delve into high-fidelity tactile feedback arrays. Engineered for continuous adaptive state manipulation.\r
        </p>\r
\r
        <!-- CTA Component -->\r
        <div class="intro opacity-0 transform translate-y-[-20px] scale-95 will-change-transform">\r
            <!-- Subtle Cyan Gradient Border Wrapper -->\r
            <div class="p-[1px] rounded-[19px] bg-gradient-to-b from-cyan-500/30 via-neutral-800/20 to-cyan-950/40 shadow-2xl">\r
                <button class="relative flex items-center justify-center w-[250px] h-[70px] border-0 p-0 rounded-[18px] overflow-hidden cursor-pointer bg-[#050b11] transition-all duration-300 ease-out shadow-[0_22px_44px_rgba(4,24,36,0.35),0_3px_9px_rgba(5,10,15,0.4),inset_0_0_0_1px_rgba(255,255,255,0.05)] hover:-translate-y-[2px] hover:shadow-[0_28px_56px_rgba(6,182,212,0.25),0_4px_11px_rgba(5,10,15,0.45)] active:translate-y-[1px] active:scale-[0.985] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#06b6d4] focus-visible:outline-offset-[5px]" id="btn" type="button">\r
                    <canvas id="gl" aria-hidden="true" class="absolute inset-0 w-full h-full block"></canvas>\r
                    <span class="relative z-10 pointer-events-none font-normal text-sm tracking-[0.3em] indent-[0.3em] text-[#e0faff] drop-shadow-[0_1px_10px_rgba(0,18,25,0.85)] flex items-center gap-2">\r
                        SURGE\r
                        <iconify-icon icon="solar:arrow-right-linear" width="18" height="18" stroke-width="1.5" class="ml-1 opacity-80"></iconify-icon>\r
                    </span>\r
                </button>\r
            </div>\r
        </div>\r
\r
        <p class="note font-light text-xs text-neutral-500 tracking-wide mt-8 sm:mt-10 opacity-0 transform translate-y-4">\r
            Sweep the cursor to generate turbulence, click to discharge.\r
        </p>\r
    </main>\r
\r
    <script>\r
        // --------------------------------------------------------\r
        // GSAP Animations & Parallax\r
        // --------------------------------------------------------\r
        document.addEventListener("DOMContentLoaded", () => {\r
            const tl = gsap.timeline();\r
\r
            // Background Fade In\r
            tl.to("#bg-canvas", { opacity: 1, duration: 2, ease: "power2.inOut" }, 0);\r
            \r
            // Nav Reveal\r
            tl.to(".nav-reveal", { opacity: 1, duration: 1, ease: "power2.out" }, 0.5);\r
\r
            // Tag Reveal\r
            tl.to(".tag", { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 0.8);\r
\r
            // Masked Word Stagger\r
            tl.to(".reveal-word", {\r
                y: "0%",\r
                duration: 1,\r
                stagger: 0.12,\r
                ease: "power4.out"\r
            }, 0.9);\r
\r
            // Subhead Reveal\r
            tl.to(".subhead", { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 1.4);\r
\r
            // Button Drop/Bounce Effect (Replicating CSS Keyframes)\r
            tl.to(".intro", {\r
                y: 0,\r
                scale: 1,\r
                opacity: 1,\r
                duration: 1.2,\r
                ease: "elastic.out(1, 0.6)"\r
            }, 1.6);\r
\r
            // Note Reveal\r
            tl.to(".note", { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 1.8);\r
\r
            // Subtle Mouse Parallax\r
            document.addEventListener("mousemove", (e) => {\r
                const x = (e.clientX / window.innerWidth - 0.5) * 15;\r
                const y = (e.clientY / window.innerHeight - 0.5) * 15;\r
                \r
                gsap.to(".content-layer", {\r
                    x: x,\r
                    y: y,\r
                    duration: 1.5,\r
                    ease: "power2.out",\r
                    overwrite: "auto"\r
                });\r
            });\r
        });\r
\r
        // --------------------------------------------------------\r
        // Ambient Background WebGL\r
        // --------------------------------------------------------\r
        (function initAmbientBG() {\r
            const canvas = document.getElementById('bg-canvas');\r
            const gl = canvas.getContext('webgl');\r
            if (!gl) return;\r
\r
            const vs = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';\r
            const fs = \`\r
                precision mediump float;\r
                uniform vec2 u_res;\r
                uniform float u_time;\r
\r
                float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }\r
                float noise(vec2 p) {\r
                    vec2 i = floor(p);\r
                    vec2 f = fract(p);\r
                    vec2 u = f * f * (3.0 - 2.0 * f);\r
                    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),\r
                               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);\r
                }\r
                float fbm(vec2 p) {\r
                    float v = 0.0, a = 0.5;\r
                    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.0; a *= 0.5; }\r
                    return v;\r
                }\r
\r
                void main() {\r
                    vec2 uv = gl_FragCoord.xy / u_res;\r
                    uv.x *= u_res.x / u_res.y;\r
                    \r
                    float t = u_time * 0.15;\r
                    \r
                    // Slow moving dark liquid\r
                    vec2 q = vec2(fbm(uv + t), fbm(uv + vec2(1.0) + t));\r
                    vec2 r = vec2(fbm(uv + 1.0*q + vec2(1.7, 9.2) + 0.15*t),\r
                                  fbm(uv + 1.0*q + vec2(8.3, 2.8) + 0.126*t));\r
                    \r
                    float f = fbm(uv + r);\r
                    \r
                    // Core dark colors, subtle icy/cyan hints replacing fiery shades\r
                    vec3 col = mix(vec3(0.01, 0.02, 0.03), vec3(0.01, 0.04, 0.07), f);\r
                    col = mix(col, vec3(0.02, 0.07, 0.12), clamp(length(q) * 0.5, 0.0, 1.0));\r
                    \r
                    // Vignette\r
                    vec2 e = gl_FragCoord.xy / u_res * (1.0 - gl_FragCoord.xy / u_res);\r
                    col *= 0.5 + 0.5 * pow(e.x * e.y * 15.0, 0.3);\r
                    \r
                    gl_FragColor = vec4(col, 1.0);\r
                }\r
            \`;\r
\r
            function compile(type, src) {\r
                const s = gl.createShader(type);\r
                gl.shaderSource(s, src);\r
                gl.compileShader(s);\r
                return s;\r
            }\r
\r
            const prog = gl.createProgram();\r
            gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));\r
            gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));\r
            gl.linkProgram(prog);\r
            gl.useProgram(prog);\r
\r
            const buf = gl.createBuffer();\r
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);\r
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);\r
            \r
            const locP = gl.getAttribLocation(prog, 'p');\r
            gl.enableVertexAttribArray(locP);\r
            gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);\r
\r
            const uRes = gl.getUniformLocation(prog, 'u_res');\r
            const uTime = gl.getUniformLocation(prog, 'u_time');\r
\r
            function resize() {\r
                const dpr = Math.min(window.devicePixelRatio || 1, 2);\r
                canvas.width = window.innerWidth * dpr;\r
                canvas.height = window.innerHeight * dpr;\r
                gl.viewport(0, 0, canvas.width, canvas.height);\r
            }\r
            window.addEventListener('resize', resize);\r
            resize();\r
\r
            const start = performance.now();\r
            function render(now) {\r
                gl.uniform2f(uRes, canvas.width, canvas.height);\r
                gl.uniform1f(uTime, (now - start) / 1000);\r
                gl.drawArrays(gl.TRIANGLES, 0, 3);\r
                requestAnimationFrame(render);\r
            }\r
            requestAnimationFrame(render);\r
        })();\r
\r
        // --------------------------------------------------------\r
        // Interactive Liquid Button WebGL (from reference)\r
        // --------------------------------------------------------\r
        (function initButtonWebGL() {\r
            var btn = document.getElementById('btn');\r
            var canvas = document.getElementById('gl');\r
            var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
            var gl = canvas.getContext('webgl');\r
            \r
            if (!gl) { \r
                btn.style.background = 'linear-gradient(to top, #0284c7 0%, #06b6d4 52%, #a5f3fc 55%, #050b11 56%)';\r
                canvas.style.display = 'none';\r
                return; \r
            }\r
\r
            var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';\r
            var FS = [\r
                'precision highp float;',\r
                'uniform vec2 u_res;',\r
                'uniform float u_time;',\r
                'uniform float u_level;',\r
                'uniform float u_tilt;',\r
                'uniform float u_slosh;',\r
                'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}',\r
                'float noise(vec2 p){',\r
                '  vec2 i=floor(p), f=fract(p);',\r
                '  vec2 u=f*f*(3.0-2.0*f);',\r
                '  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),',\r
                '             mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);',\r
                '}',\r
                'float fbm(vec2 p){',\r
                '  float v=0.0; float a=0.5;',\r
                '  for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.04+vec2(11.3,7.1); a*=0.5; }',\r
                '  return v;',\r
                '}',\r
                'void main(){',\r
                '  vec2 uv = gl_FragCoord.xy / u_res;',\r
                '  float ar = u_res.x / u_res.y;',\r
                '  float x = uv.x * ar;',\r
                '  float t = u_time;',\r
                '  float amp = 0.012 + u_slosh * 0.045;',\r
                '  float surf = u_level',\r
                '    + u_tilt * (uv.x - 0.5) * 0.34',\r
                '    + amp * sin(x * 5.1 + t * 4.6)',\r
                '    + amp * 0.62 * sin(x * 9.7 + t * (-6.8) + 1.7)',\r
                '    + amp * 0.38 * sin(x * 14.3 + t * 8.9 + 4.2);',\r
                '  float d = surf - uv.y;',\r
                '  vec3 col = mix(vec3(0.03, 0.06, 0.1), vec3(0.05, 0.09, 0.15), uv.y);',\r
                '  col += vec3(0.02, 0.05, 0.1) * pow(max(0.0, 1.0 - abs(uv.y - 0.88) * 6.0), 2.0);',\r
                '  float inside = smoothstep(0.0, 0.012, d);',\r
                '  float depth = clamp(d / max(u_level, 0.001), 0.0, 1.0);',\r
                '  vec3 liq = mix(vec3(0.0, 0.9, 1.0), vec3(0.02, 0.15, 0.45), depth);',\r
                '  float caust = fbm(vec2(x * 4.2, (uv.y + t * 0.14) * 4.2));',\r
                '  liq *= 0.8 + 0.42 * caust;',\r
                '  liq += vec3(0.02, 0.25, 0.35) * pow(max(0.0, d * 3.0), 1.5) * u_slosh;',\r
                '  col = mix(col, liq, inside);',\r
                '  col += vec3(0.4, 0.9, 1.0) * exp(-abs(d) * 80.0) * 0.85;',\r
                '  col += vec3(0.8, 0.98, 1.0) * exp(-abs(d) * 220.0) * 0.5;',\r
                '  vec2 e = uv * (1.0 - uv);',\r
                '  col *= 0.55 + 0.45 * pow(e.x * e.y * 16.0, 0.22);',\r
                '  gl_FragColor = vec4(col, 1.0);',\r
                '}'\r
            ].join('\\n');\r
\r
            function compile(type, src) {\r
                var s = gl.createShader(type);\r
                gl.shaderSource(s, src);\r
                gl.compileShader(s);\r
                return s;\r
            }\r
            \r
            var prog = gl.createProgram();\r
            gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));\r
            gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));\r
            gl.linkProgram(prog);\r
            gl.useProgram(prog);\r
\r
            var buf = gl.createBuffer();\r
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);\r
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);\r
            var locP = gl.getAttribLocation(prog, 'p');\r
            gl.enableVertexAttribArray(locP);\r
            gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);\r
\r
            var uRes = gl.getUniformLocation(prog, 'u_res');\r
            var uTime = gl.getUniformLocation(prog, 'u_time');\r
            var uLevel = gl.getUniformLocation(prog, 'u_level');\r
            var uTilt = gl.getUniformLocation(prog, 'u_tilt');\r
            var uSlosh = gl.getUniformLocation(prog, 'u_slosh');\r
\r
            function resize() {\r
                var dpr = Math.min(window.devicePixelRatio || 1, 2);\r
                var w = Math.max(1, Math.round(canvas.clientWidth * dpr));\r
                var h = Math.max(1, Math.round(canvas.clientHeight * dpr));\r
                if (canvas.width !== w || canvas.height !== h) {\r
                    canvas.width = w;\r
                    canvas.height = h;\r
                    gl.viewport(0, 0, w, h);\r
                }\r
            }\r
            window.addEventListener('resize', resize);\r
            resize();\r
\r
            var BASE = 0.56;\r
            var level = BASE, gulp = 0;\r
            var slosh = 0.4, tilt = 0, tiltTarget = 0;\r
            var lastX = null;\r
            var last = performance.now();\r
\r
            btn.addEventListener('mousemove', function (e) {\r
                var rect = btn.getBoundingClientRect();\r
                var x = (e.clientX - rect.left) / Math.max(1, rect.width);\r
                if (lastX !== null) {\r
                    slosh = Math.min(1.4, slosh + Math.abs(x - lastX) * 2.6);\r
                }\r
                lastX = x;\r
                tiltTarget = Math.max(-1, Math.min(1, (x - 0.5) * 2));\r
            });\r
            btn.addEventListener('mouseleave', function () { lastX = null; tiltTarget = 0; });\r
            btn.addEventListener('focus', function () { slosh = Math.min(1.4, slosh + 0.5); });\r
            btn.addEventListener('click', function () {\r
                gulp = 1;\r
                slosh = Math.min(1.4, slosh + 0.7);\r
            });\r
\r
            function frame(now) {\r
                var dt = Math.min(0.05, (now - last) / 1000);\r
                last = now;\r
                slosh *= Math.exp(-1.5 * dt);\r
                gulp *= Math.exp(-1.1 * dt);\r
                tilt += (tiltTarget - tilt) * Math.min(1, dt * 5);\r
                var levelTarget = BASE - 0.36 * gulp;\r
                level += (levelTarget - level) * Math.min(1, dt * 5.5);\r
                \r
                resize();\r
                gl.uniform2f(uRes, canvas.width, canvas.height);\r
                gl.uniform1f(uTime, reduced ? 2.0 : now / 1000);\r
                gl.uniform1f(uLevel, level);\r
                gl.uniform1f(uTilt, tilt);\r
                gl.uniform1f(uSlosh, reduced ? 0.25 : slosh);\r
                gl.drawArrays(gl.TRIANGLES, 0, 3);\r
                requestAnimationFrame(frame);\r
            }\r
            requestAnimationFrame(frame);\r
        })();\r
    <\/script>\r
</body>\r
</html>`,er=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Nexus Architecture - Topology</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400&display=swap" rel="stylesheet">\r
</head>\r
<body class="text-gray-100 antialiased selection:bg-zinc-800 selection:text-white" style="font-family: 'Inter', sans-serif; background: radial-gradient(circle at bottom right, #18181b 0%, #000000 50%, #000000 100%); overflow: hidden; margin: 0; padding: 0; height: 100vh; width: 100vw;">\r
\r
    <div id="canvasGlow" class="absolute pointer-events-none rounded-full blur-[120px] opacity-[0.15] bg-white transition-all duration-1000" style="z-index: 0; transform: translate(-50%, -50%);"></div>\r
    <canvas id="animationCanvas" class="absolute inset-0 w-full h-full z-0 pointer-events-none"></canvas>\r
\r
    <header class="absolute top-10 left-12 right-12 z-50 flex justify-between items-center pointer-events-auto">\r
        <div class="flex items-center gap-3">\r
            <iconify-icon icon="solar:globus-linear" class="text-3xl text-white"></iconify-icon>\r
            <span class="text-xl tracking-tighter font-light text-white">Nexus Architecture</span>\r
        </div>\r
        <div class="text-xs tracking-widest uppercase text-gray-500 font-normal">System Topology</div>\r
    </header>\r
\r
    <main class="relative z-10 w-full h-full flex items-center">\r
        \r
        <div class="pl-12 md:pl-20 max-w-[55vw] z-20 pointer-events-none">\r
            <h1 class="text-[clamp(4rem,8vw,10rem)] tracking-tighter font-light text-white leading-[0.85] mb-10">\r
                Expand vs<br>Refine\r
            </h1>\r
            <div class="text-xl md:text-2xl text-gray-400 font-light max-w-[42vw] leading-snug flex flex-col gap-8">\r
                <ul class="list-disc pl-6 text-gray-200 flex flex-col gap-3 marker:text-gray-500">\r
                    <li>Refinement sharpens focus.</li>\r
                    <li>Expansion broadens scope.</li>\r
                </ul>\r
                <p>\r
                    Understanding this duality is crucial for system architects. When the core logic holds, refine the parameters. When the constraints limit potential, expand the boundaries. Suboptimal scaling often results from misapplying these principles during rapid deployment.\r
                </p>\r
            </div>\r
        </div>\r
\r
        <div class="absolute inset-0 pointer-events-none hidden md:block z-20">\r
            \r
            <div class="absolute top-[28%] left-[58%] pointer-events-auto transition-transform duration-75" data-float data-float-offset="0">\r
                <div class="relative bg-black/40 backdrop-blur-md shadow-2xl rounded-full px-4 py-1.5 flex items-center justify-center">\r
                    <div class="absolute inset-0 rounded-full p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <span class="text-xs font-light text-gray-200">48.2 TB/s</span>\r
                </div>\r
                <div class="absolute -right-3 top-1/2 -mt-1 w-2 h-2 bg-white rounded-full">\r
                    <div class="absolute inset-0 rounded-full animate-ping bg-white opacity-75" style="animation-duration: 2s;"></div>\r
                </div>\r
            </div>\r
\r
            <div class="absolute top-[18%] left-[72%] pointer-events-auto transition-transform duration-75" data-float data-float-offset="3">\r
                <div class="relative bg-black/40 backdrop-blur-md shadow-2xl rounded-full px-4 py-1.5 flex items-center gap-1.5 justify-center">\r
                    <div class="absolute inset-0 rounded-full p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <iconify-icon icon="solar:users-group-rounded-linear" class="text-gray-300 text-sm"></iconify-icon>\r
                    <span class="text-xs font-light text-gray-200">+3,420</span>\r
                </div>\r
                <div class="absolute -bottom-3 left-1/2 -ml-1 w-2 h-2 bg-white rounded-full">\r
                    <div class="absolute inset-0 rounded-full animate-ping bg-white opacity-75" style="animation-duration: 2s; animation-delay: 0.5s;"></div>\r
                </div>\r
            </div>\r
\r
            <div class="absolute top-[35%] left-[82%] pointer-events-auto transition-transform duration-75" data-float data-float-offset="0">\r
                <div class="relative bg-black/40 backdrop-blur-md shadow-2xl rounded-full px-4 py-1.5 flex items-center justify-center">\r
                    <div class="absolute inset-0 rounded-full p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <span class="text-xs font-light text-gray-200">2.8 TB/s</span>\r
                </div>\r
            </div>\r
\r
            <div class="absolute top-[45%] left-[52%] pointer-events-auto transition-transform duration-75" data-float data-float-offset="0">\r
                <div class="absolute -top-12 -right-8 bg-black/40 backdrop-blur-md shadow-2xl rounded-2xl px-4 py-2 w-max">\r
                    <div class="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <span class="text-xs font-light text-gray-300">Ledger synced.</span>\r
                    <div class="absolute -bottom-2 left-4 w-4 h-4 bg-zinc-900/80 border-b border-r border-white/5 transform rotate-45 backdrop-blur-md"></div>\r
                </div>\r
                <div class="bg-black/40 backdrop-blur-md shadow-2xl rounded-full p-1.5 relative z-10">\r
                    <div class="absolute inset-0 rounded-full p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <img src="https://i.pravatar.cc/150?img=47" alt="Node Operator" class="w-12 h-12 rounded-full object-cover grayscale opacity-80">\r
                </div>\r
                <div class="absolute -bottom-4 left-1/2 -ml-1 w-2 h-2 bg-white rounded-full">\r
                    <div class="absolute inset-0 rounded-full animate-ping bg-white opacity-75" style="animation-duration: 2s; animation-delay: 1s;"></div>\r
                </div>\r
            </div>\r
\r
            <div class="absolute top-[58%] left-[62%] pointer-events-auto transition-transform duration-75" data-float data-float-offset="3">\r
                <div class="relative bg-black/40 backdrop-blur-md shadow-2xl rounded-2xl p-3 shadow-lg">\r
                    <div class="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <iconify-icon icon="solar:user-circle-linear" class="text-gray-400 text-3xl"></iconify-icon>\r
                </div>\r
                <div class="absolute -bottom-4 left-1/2 -ml-1 w-2 h-2 bg-white rounded-full">\r
                    <div class="absolute inset-0 rounded-full animate-ping bg-white opacity-75" style="animation-duration: 2s; animation-delay: 0.2s;"></div>\r
                </div>\r
            </div>\r
\r
            <div class="absolute top-[55%] left-[88%] pointer-events-auto transition-transform duration-75" data-float data-float-offset="0">\r
                <div class="relative bg-black/40 backdrop-blur-md shadow-2xl rounded-full px-4 py-1.5 flex items-center justify-center">\r
                    <div class="absolute inset-0 rounded-full p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <span class="text-xs font-light text-gray-200">9.12 PB/s</span>\r
                </div>\r
            </div>\r
\r
            <div class="absolute top-[72%] left-[55%] pointer-events-auto transition-transform duration-75" data-float data-float-offset="3">\r
                <div class="relative bg-black/40 backdrop-blur-md shadow-2xl rounded-2xl px-4 py-3 flex items-center gap-3">\r
                    <div class="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <div class="rounded-full border border-zinc-700 p-0.5">\r
                        <iconify-icon icon="solar:user-circle-linear" class="text-gray-300 text-2xl"></iconify-icon>\r
                    </div>\r
                    <div>\r
                        <div class="text-xs font-light text-gray-200">AP-South-2</div>\r
                        <div class="text-xs font-light text-gray-500">Replicating</div>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <div class="absolute top-[80%] left-[75%] pointer-events-auto transition-transform duration-75" data-float data-float-offset="0">\r
                <div class="relative bg-black/40 backdrop-blur-md shadow-2xl rounded-2xl px-4 py-3 flex items-center gap-3">\r
                    <div class="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <div class="rounded-full border border-zinc-700 p-0.5">\r
                        <iconify-icon icon="solar:user-circle-linear" class="text-gray-300 text-2xl"></iconify-icon>\r
                    </div>\r
                    <div>\r
                        <div class="text-xs font-light text-gray-200">EU-North-1</div>\r
                        <div class="text-xs font-light text-gray-500">Validating</div>\r
                    </div>\r
                </div>\r
                <div class="absolute -bottom-4 left-12 w-2 h-2 bg-white rounded-full">\r
                    <div class="absolute inset-0 rounded-full animate-ping bg-white opacity-75" style="animation-duration: 2s; animation-delay: 0.8s;"></div>\r
                </div>\r
            </div>\r
\r
            <div class="absolute top-[40%] left-[72%] pointer-events-auto transition-transform duration-75" data-float data-float-offset="0">\r
                <div class="absolute -top-10 -right-6 bg-black/40 backdrop-blur-md shadow-2xl rounded-2xl px-4 py-2 w-max z-10">\r
                    <div class="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <span class="text-xs font-light text-gray-300">Payload secured.</span>\r
                </div>\r
                <div class="bg-black/40 backdrop-blur-md shadow-2xl rounded-full p-2 relative z-0">\r
                    <div class="absolute inset-0 rounded-full p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <div class="w-10 h-10 bg-zinc-800/80 rounded-full flex items-center justify-center shadow-inner">\r
                        <iconify-icon icon="solar:rocket-linear" class="text-white text-xl"></iconify-icon>\r
                    </div>\r
                </div>\r
                <div class="absolute top-12 left-6 w-2 h-2 bg-white rounded-full">\r
                    <div class="absolute inset-0 rounded-full animate-ping bg-white opacity-75" style="animation-duration: 2s; animation-delay: 1.5s;"></div>\r
                </div>\r
            </div>\r
\r
            <div class="absolute top-[68%] left-[82%] pointer-events-auto transition-transform duration-75" data-float data-float-offset="0">\r
                <div class="absolute -top-10 -left-12 bg-black/40 backdrop-blur-md shadow-2xl rounded-2xl px-4 py-2 w-max">\r
                    <div class="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <span class="text-xs font-light text-gray-300">Channel encrypted.</span>\r
                </div>\r
                <div class="relative bg-black/40 backdrop-blur-md shadow-2xl rounded-full p-2">\r
                    <div class="absolute inset-0 rounded-full p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none" style="-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>\r
                    <div class="w-8 h-8 bg-zinc-800/80 border border-zinc-600/50 rounded-full flex items-center justify-center shadow-sm">\r
                        <iconify-icon icon="solar:bolt-linear" class="text-gray-200 text-lg"></iconify-icon>\r
                    </div>\r
                </div>\r
                <div class="absolute -bottom-3 left-5 w-2 h-2 bg-white rounded-full">\r
                    <div class="absolute inset-0 rounded-full animate-ping bg-white opacity-75" style="animation-duration: 2s; animation-delay: 1.1s;"></div>\r
                </div>\r
            </div>\r
\r
        </div>\r
\r
    </main>\r
\r
    <footer class="absolute bottom-10 left-12 right-12 z-50 flex justify-between items-center pointer-events-auto">\r
        <div class="text-xs tracking-widest uppercase text-gray-500 font-normal">Internal Draft & Restricted</div>\r
        <div class="text-xs tracking-widest uppercase text-gray-500 font-normal">01</div>\r
    </footer>\r
\r
    <script>\r
        const canvas = document.getElementById('animationCanvas');\r
        const floaters = document.querySelectorAll('[data-float]');\r
        \r
        let width = window.innerWidth;\r
        let height = window.innerHeight;\r
\r
        const scene = new THREE.Scene();\r
        scene.fog = new THREE.Fog(0x0a0a0a, 300, 950);\r
\r
        const camera = new THREE.PerspectiveCamera(60, width / height, 1, 2000);\r
        camera.position.z = 650;\r
\r
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });\r
        renderer.setSize(width, height);\r
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
\r
        const group = new THREE.Group();\r
        scene.add(group);\r
\r
        const numNodes = 120;\r
        const nodes = [];\r
        const nodeGeo = new THREE.SphereGeometry(1, 16, 16);\r
        \r
        for(let i = 0; i < numNodes; i++) {\r
            let phi = Math.acos(-1 + (2 * i) / numNodes);\r
            let theta = Math.sqrt(numNodes * Math.PI) * phi;\r
            let x = Math.cos(theta) * Math.sin(phi);\r
            let y = Math.sin(theta) * Math.sin(phi);\r
            let z = Math.cos(phi);\r
\r
            let mesh = new THREE.Mesh(\r
                nodeGeo,\r
                new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })\r
            );\r
            mesh.position.set(x, y, z);\r
            mesh.userData = {\r
                baseSize: Math.random() * 1.5 + 1.0,\r
                pulseSpeed: Math.random() * 0.02 + 0.015,\r
                pulseOffset: Math.random() * Math.PI * 2\r
            };\r
            group.add(mesh);\r
            nodes.push(mesh);\r
        }\r
\r
        const linePos = [];\r
        const lineColors = [];\r
        for(let i = 0; i < numNodes; i++) {\r
            for(let j = i + 1; j < numNodes; j++) {\r
                let dist = nodes[i].position.distanceTo(nodes[j].position);\r
                const threshold = 0.45;\r
                if(dist < threshold) {\r
                    linePos.push(nodes[i].position.x, nodes[i].position.y, nodes[i].position.z);\r
                    linePos.push(nodes[j].position.x, nodes[j].position.y, nodes[j].position.z);\r
                    \r
                    let alpha = (1 - dist / threshold) * 0.8;\r
                    lineColors.push(alpha, alpha, alpha);\r
                    lineColors.push(alpha, alpha, alpha);\r
                }\r
            }\r
        }\r
        \r
        const lineGeo = new THREE.BufferGeometry();\r
        lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3));\r
        lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));\r
        const lineMat = new THREE.LineBasicMaterial({\r
            vertexColors: true,\r
            transparent: true,\r
            blending: THREE.AdditiveBlending,\r
            depthWrite: false,\r
            opacity: 0.65\r
        });\r
        const lines = new THREE.LineSegments(lineGeo, lineMat);\r
        group.add(lines);\r
\r
        function resize() {\r
            width = window.innerWidth;\r
            height = window.innerHeight;\r
            camera.aspect = width / height;\r
            camera.updateProjectionMatrix();\r
            renderer.setSize(width, height);\r
            \r
            const R = width > 768 ? 380 : 200;\r
            group.scale.set(R, R, R);\r
            \r
            const centerX = width > 768 ? width * 0.2 : 0; \r
            const centerY = width > 768 ? -height * 0.05 : -height * 0.2;\r
            group.position.set(centerX, centerY, 0);\r
\r
            const glow = document.getElementById('canvasGlow');\r
            if (glow) {\r
                glow.style.left = \`\${(width / 2) + centerX}px\`;\r
                glow.style.top = \`\${(height / 2) - centerY}px\`;\r
                glow.style.width = \`\${R * 2.8}px\`;\r
                glow.style.height = \`\${R * 2.8}px\`;\r
            }\r
        }\r
\r
        window.addEventListener('resize', resize);\r
        resize();\r
\r
        let time = 0;\r
        function animate() {\r
            requestAnimationFrame(animate);\r
            time += 1;\r
            \r
            group.rotation.y = time * 0.0018;\r
            group.rotation.x = 0.2;\r
            group.rotation.z = time * 0.0006;\r
\r
            nodes.forEach(mesh => {\r
                let p = mesh.userData;\r
                let pulse = (Math.sin((time * p.pulseSpeed) + p.pulseOffset) + 1) / 2;\r
                \r
                let targetRadius = p.baseSize + pulse * 1.8;\r
                let scale = targetRadius / group.scale.x;\r
                \r
                mesh.scale.set(scale, scale, scale);\r
                mesh.material.opacity = 0.4 + (pulse * 0.6);\r
            });\r
\r
            floaters.forEach(el => {\r
                const offset = Number(el.getAttribute('data-float-offset'));\r
                const y = Math.sin((time * 0.02) + offset) * 12;\r
                const rot = Math.cos((time * 0.015) + offset) * 1.5;\r
                el.style.transform = \`translateY(\${y}px) rotate(\${rot}deg)\`;\r
            });\r
\r
            renderer.render(scene, camera);\r
        }\r
        \r
        animate();\r
    <\/script>\r
</body>\r
</html>`,tr=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Component Preview</title>\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
  <style>\r
    html, body {\r
      height: 100%;\r
      margin: 0;\r
      padding: 0;\r
    }\r
    body {\r
      height: 100%;\r
      overflow: auto;\r
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\r
      background: #000000;\r
      color: #ffffff;\r
    }\r
    .component-wrapper {\r
      width: 100%;\r
      height: 100%;\r
      padding: 0;\r
      box-sizing: border-box;\r
      overflow: auto;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="component-wrapper">\r
    <html><head></head><body><button class="group relative inline-flex min-w-[120px] cursor-pointer transition-all duration-[1000ms] ease-[cubic-bezier(0.15,0.83,0.66,1)] hover:-translate-y-[3px] hover:text-white shadow-[0_2.8px_2.2px_rgba(0,0,0,0.3),_0_6.7px_5.3px_rgba(0,0,0,0.35),_0_12.5px_10px_rgba(0,0,0,0.4)] overflow-hidden font-semibold text-neutral-400 tracking-tight bg-neutral-800 border-neutral-600 border rounded-full pt-[12px] pr-[20px] pb-[12px] pl-[20px] items-center justify-center">\r
  <!-- Original text (slides down on hover) -->\r
  <span class="relative z-10 font-medium rounded-full transition-all duration-500 ease-out group-hover:transform group-hover:translate-y-8 group-hover:opacity-0 group-hover:blur-md">Download Mac app</span>\r
  \r
  <!-- Clone text (slides in from top on hover) -->\r
  <span class="absolute inset-0 z-10 flex items-center justify-center transition-all duration-300 ease-in-out transform -translate-y-8 group-hover:translate-y-0 group-hover:opacity-100 group-hover:blur-none font-medium opacity-0 rounded-full blur-md">Download Mac app</span>\r
\r
  <!-- replaces the old ::before underline -->\r
  <span aria-hidden="true" class="absolute bottom-0 left-1/2 h-[1px] w-[70%] -translate-x-1/2 transition-all duration-[1000ms] ease-[cubic-bezier(0.15,0.83,0.66,1)] group-hover:opacity-80 bg-gradient-to-r from-transparent via-neutral-200 to-transparent rounded-full blur-[2px]"></span>\r
  \r
  <!-- bottom light gradient on hover -->\r
  <span aria-hidden="true" class="absolute bottom-0 left-0 right-0 h-[100%] group-hover:opacity-60 transition-all duration-[1000ms] ease-[cubic-bezier(0.15,0.83,0.66,1)] pointer-events-none bg-gradient-to-t from-white/20 via-white/10 to-transparent rounded-full"></span>\r
</button></body></html>\r
  </div>\r
  \r
    <script>\r
      (function() {\r
        function checkAndCenter() {\r
          // Use double requestAnimationFrame to ensure DOM is fully painted and layout is stable\r
          requestAnimationFrame(function() {\r
            requestAnimationFrame(function() {\r
              const wrapper = document.querySelector('.component-wrapper');\r
              if (!wrapper) return;\r
              \r
              // Get all child elements\r
              const children = Array.from(wrapper.children);\r
              if (children.length === 0) return;\r
              \r
              // Temporarily override wrapper styles to shrink-wrap for measurement\r
              // Set inline styles to shrink-wrap (inline styles override CSS)\r
              wrapper.style.display = 'inline-block';\r
              wrapper.style.width = 'auto';\r
              wrapper.style.height = 'auto';\r
              wrapper.style.overflow = 'visible';\r
              wrapper.style.boxSizing = 'content-box';\r
              \r
              // Force multiple reflows to ensure styles are fully applied\r
              void wrapper.offsetHeight;\r
              void wrapper.offsetWidth;\r
              void wrapper.offsetHeight;\r
              \r
              // Measure the wrapper's content size\r
              const contentWidth = wrapper.offsetWidth;\r
              const contentHeight = wrapper.offsetHeight;\r
              \r
              // Restore original styles by removing inline styles we added\r
              wrapper.style.removeProperty('display');\r
              wrapper.style.removeProperty('width');\r
              wrapper.style.removeProperty('height');\r
              wrapper.style.removeProperty('overflow');\r
              wrapper.style.removeProperty('box-sizing');\r
              \r
              // If content is less than 500x500, center it\r
              if (contentWidth > 0 && contentHeight > 0 && contentWidth < 500 && contentHeight < 500) {\r
                wrapper.style.display = 'flex';\r
                wrapper.style.alignItems = 'center';\r
                wrapper.style.justifyContent = 'center';\r
              }\r
            });\r
          });\r
        }\r
        \r
        // Check immediately and after delays to ensure content is rendered and styled\r
        function runChecks() {\r
          checkAndCenter();\r
          setTimeout(checkAndCenter, 50);\r
          setTimeout(checkAndCenter, 150);\r
          setTimeout(checkAndCenter, 300);\r
          setTimeout(checkAndCenter, 500);\r
          setTimeout(checkAndCenter, 1000);\r
        }\r
        \r
        if (document.readyState === 'loading') {\r
          document.addEventListener('DOMContentLoaded', runChecks);\r
        } else {\r
          runChecks();\r
        }\r
        \r
        // Also check when images or other resources load\r
        window.addEventListener('load', () => {\r
          setTimeout(checkAndCenter, 100);\r
          setTimeout(checkAndCenter, 300);\r
        });\r
        \r
        // Use ResizeObserver to detect size changes\r
        if (window.ResizeObserver) {\r
          setTimeout(() => {\r
            const wrapper = document.querySelector('.component-wrapper');\r
            if (wrapper) {\r
              const observer = new ResizeObserver(() => {\r
                setTimeout(checkAndCenter, 50);\r
              });\r
              observer.observe(wrapper);\r
            }\r
          }, 500);\r
        }\r
      })();\r
    <\/script>\r
  \r
</body>\r
</html>\r
`,ar=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Component Preview</title>\r
  <script src="https://cdn.tailwindcss.com"><\/script>\r
  <style>\r
    html, body {\r
      height: 100%;\r
      margin: 0;\r
      padding: 0;\r
    }\r
    body {\r
      height: 100%;\r
      overflow: auto;\r
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\r
      background: #000000;\r
      color: #ffffff;\r
    }\r
    .component-wrapper {\r
      width: 100%;\r
      height: 100%;\r
      padding: 0;\r
      box-sizing: border-box;\r
      overflow: auto;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="component-wrapper">\r
    <html><head></head><body><button class="group inline-flex overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] rounded-full pt-[1px] pr-[1px] pb-[1px] pl-[1px] relative items-center justify-center">\r
  <!-- Spinning Border Beam (Visible on Hover) -->\r
  <span class="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_75%,#ffffff_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>\r
  \r
  <!-- Default Static Border -->\r
  <span class="absolute inset-0 rounded-full bg-zinc-800 transition-opacity duration-300 group-hover:opacity-0"></span>\r
  \r
  <!-- 3D Button Surface & Content -->\r
  <span class="flex items-center justify-center gap-2 uppercase transition-colors duration-300 group-hover:text-white text-xs font-medium text-zinc-400 tracking-widest bg-gradient-to-b from-zinc-800 to-zinc-950 w-full h-full rounded-full pt-2.5 pr-6 pb-2.5 pl-6 relative shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">\r
    <span class="relative z-10">Request Demo</span>\r
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5">\r
      <path d="M5 12h14" class=""></path>\r
      <path d="m12 5 7 7-7 7" class=""></path>\r
    </svg>\r
  </span>\r
</button></body></html>\r
  </div>\r
  \r
    <script>\r
      (function() {\r
        function checkAndCenter() {\r
          // Use double requestAnimationFrame to ensure DOM is fully painted and layout is stable\r
          requestAnimationFrame(function() {\r
            requestAnimationFrame(function() {\r
              const wrapper = document.querySelector('.component-wrapper');\r
              if (!wrapper) return;\r
              \r
              // Get all child elements\r
              const children = Array.from(wrapper.children);\r
              if (children.length === 0) return;\r
              \r
              // Temporarily override wrapper styles to shrink-wrap for measurement\r
              // Set inline styles to shrink-wrap (inline styles override CSS)\r
              wrapper.style.display = 'inline-block';\r
              wrapper.style.width = 'auto';\r
              wrapper.style.height = 'auto';\r
              wrapper.style.overflow = 'visible';\r
              wrapper.style.boxSizing = 'content-box';\r
              \r
              // Force multiple reflows to ensure styles are fully applied\r
              void wrapper.offsetHeight;\r
              void wrapper.offsetWidth;\r
              void wrapper.offsetHeight;\r
              \r
              // Measure the wrapper's content size\r
              const contentWidth = wrapper.offsetWidth;\r
              const contentHeight = wrapper.offsetHeight;\r
              \r
              // Restore original styles by removing inline styles we added\r
              wrapper.style.removeProperty('display');\r
              wrapper.style.removeProperty('width');\r
              wrapper.style.removeProperty('height');\r
              wrapper.style.removeProperty('overflow');\r
              wrapper.style.removeProperty('box-sizing');\r
              \r
              // If content is less than 500x500, center it\r
              if (contentWidth > 0 && contentHeight > 0 && contentWidth < 500 && contentHeight < 500) {\r
                wrapper.style.display = 'flex';\r
                wrapper.style.alignItems = 'center';\r
                wrapper.style.justifyContent = 'center';\r
              }\r
            });\r
          });\r
        }\r
        \r
        // Check immediately and after delays to ensure content is rendered and styled\r
        function runChecks() {\r
          checkAndCenter();\r
          setTimeout(checkAndCenter, 50);\r
          setTimeout(checkAndCenter, 150);\r
          setTimeout(checkAndCenter, 300);\r
          setTimeout(checkAndCenter, 500);\r
          setTimeout(checkAndCenter, 1000);\r
        }\r
        \r
        if (document.readyState === 'loading') {\r
          document.addEventListener('DOMContentLoaded', runChecks);\r
        } else {\r
          runChecks();\r
        }\r
        \r
        // Also check when images or other resources load\r
        window.addEventListener('load', () => {\r
          setTimeout(checkAndCenter, 100);\r
          setTimeout(checkAndCenter, 300);\r
        });\r
        \r
        // Use ResizeObserver to detect size changes\r
        if (window.ResizeObserver) {\r
          setTimeout(() => {\r
            const wrapper = document.querySelector('.component-wrapper');\r
            if (wrapper) {\r
              const observer = new ResizeObserver(() => {\r
                setTimeout(checkAndCenter, 50);\r
              });\r
              observer.observe(wrapper);\r
            }\r
          }, 500);\r
        }\r
      })();\r
    <\/script>\r
  \r
</body>\r
</html>\r
`,ir=`<!doctype html>\r
<html lang="en">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\r
<title>Uploading — glowing border microinteraction</title>\r
<style>\r
  :root{ color-scheme: dark; }\r
  html,body{ margin:0; height:100%; background:#1d1d1d; }\r
  body{\r
    display:flex; align-items:center; justify-content:center;\r
    overflow:hidden; -webkit-font-smoothing:antialiased;\r
  }\r
  #stage{\r
    position:relative;\r
    width:min(100vw,100svh); height:min(100vw,100svh);\r
    background:#1d1d1d;\r
  }\r
  #c{ position:absolute; inset:0; width:100%; height:100%; display:block; }\r
</style>\r
</head>\r
<body>\r
<div id="stage"><canvas id="c"></canvas></div>\r
<script>\r
(function(){\r
  'use strict';\r
\r
  /* ---------- reference frame: everything authored in a 2048px square ---------- */\r
  var REF = 2048;\r
  var CX = 1024 - 22, CY = 1024 + 11.5;   /* button centre in the source recording */\r
  var PW = 976, PH = 345, PR = 100;       /* plate */\r
  var GAP = 50;                            /* plate edge -> track centre */\r
  var TW = PW + 2*GAP, TH = PH + 2*GAP, TR = PR + GAP;\r
  var TRACK_W = 13, CORE_W = 14, GLOW_W = 12;\r
\r
  var DUR = 2.70;                          /* one lap of the trace = one loop */\r
  var TAIL = 0.389;                        /* comet length, in laps */\r
  var SHIM_OFF = 0.898;                    /* lap phase where the text sweep turns at the left */\r
  var TXT_W = 778, TXT_CAP = 120, TXT_BASE = 1093;\r
  var FONT = '300 100px -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Inter, system-ui, "Segoe UI", Roboto, sans-serif';\r
\r
  var cv = document.getElementById('c'), ctx = cv.getContext('2d');\r
  var gl = document.createElement('canvas'), gx = gl.getContext('2d');   /* comet, glow tint */\r
  var co = document.createElement('canvas'), cox = co.getContext('2d');  /* comet, core tint */\r
  var S = 0, k = 1, dpr = 1;\r
  var canFilter = (function(){ var t=document.createElement('canvas').getContext('2d'); t.filter='blur(2px)'; return t.filter!=='none'; })();\r
\r
  /* ---------- geometry: rounded rect sampled by arc length ---------- */\r
  function rrPath(c, cx, cy, w, h, r){\r
    var x = cx - w/2, y = cy - h/2;\r
    c.beginPath();\r
    c.moveTo(x+r, y);\r
    c.lineTo(x+w-r, y);   c.arcTo(x+w, y,     x+w, y+r,     r);\r
    c.lineTo(x+w, y+h-r); c.arcTo(x+w, y+h,   x+w-r, y+h,   r);\r
    c.lineTo(x+r, y+h);   c.arcTo(x,   y+h,   x,   y+h-r,   r);\r
    c.lineTo(x, y+r);     c.arcTo(x,   y,     x+r, y,       r);\r
    c.closePath();\r
  }\r
\r
  /* point on the track outline at arc length s, starting at the top-left corner\r
     tangent point and running clockwise */\r
  var SW = TW - 2*TR, SH = TH - 2*TR, ARC = Math.PI*TR/2;\r
  var PERIM = 2*SW + 2*SH + 4*ARC;\r
  var L = CX - TW/2, T = CY - TH/2, R = CX + TW/2, B = CY + TH/2;\r
  function ptAt(s){\r
    s = s - Math.floor(s/PERIM)*PERIM;\r
    var a;\r
    if(s < SW)  return [L+TR+s, T];\r
    s -= SW;\r
    if(s < ARC){ a = s/TR; return [R-TR+TR*Math.sin(a), T+TR-TR*Math.cos(a)]; }\r
    s -= ARC;\r
    if(s < SH)  return [R, T+TR+s];\r
    s -= SH;\r
    if(s < ARC){ a = s/TR; return [R-TR+TR*Math.cos(a), B-TR+TR*Math.sin(a)]; }\r
    s -= ARC;\r
    if(s < SW)  return [R-TR-s, B];\r
    s -= SW;\r
    if(s < ARC){ a = s/TR; return [L+TR-TR*Math.sin(a), B-TR+TR*Math.cos(a)]; }\r
    s -= ARC;\r
    if(s < SH)  return [L, B-TR-s];\r
    s -= SH;\r
    a = s/TR; return [L+TR-TR*Math.cos(a), T+TR-TR*Math.sin(a)];\r
  }\r
\r
  /* brightness along the comet, sampled off the source clip every 0.0139 lap:\r
     a hot head, a flat core, then a long uneven fade */\r
  var TAPER = [1.16,1.09,1.03,1.00,1.02,1.00,1.00,1.00,1.00,0.98,0.97,0.94,0.91,0.89,\r
               0.84,0.77,0.74,0.65,0.61,0.52,0.43,0.40,0.27,0.23,0.17,0.12,0.075,0.02,0];\r
  var TSTEP = TAIL/(TAPER.length-1);\r
  function taper(u){                        /* u = laps behind the head */\r
    if(u < 0 || u >= TAIL) return 0;\r
    var f = u/TSTEP, i = Math.floor(f);\r
    return TAPER[i] + (TAPER[i+1]-TAPER[i])*(f-i);\r
  }\r
\r
  /* ---------- sizing ---------- */\r
  function resize(){\r
    var st = document.getElementById('stage');\r
    S = st.clientWidth || 1;\r
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);\r
    cv.width = gl.width = co.width = Math.round(S*dpr);\r
    cv.height = gl.height = co.height = Math.round(S*dpr);\r
    k = S*dpr/REF;\r
    fitText();\r
    render(now);\r
  }\r
\r
  /* ---------- text: fit cap-height and total width to the recording ---------- */\r
  var glyphs = [], fontPx = 169, tracking = 0, textX = 0;\r
  function fitText(){\r
    var word = 'Uploading', n = word.length, probe = 200;\r
    ctx.setTransform(1,0,0,1,0,0);\r
    ctx.font = FONT.replace('100px', probe+'px');\r
    var cap = ctx.measureText('U').actualBoundingBoxAscent || probe*0.7;\r
    fontPx = probe * (TXT_CAP*k) / cap;                 /* cap height matches the source */\r
    ctx.font = FONT.replace('100px', fontPx+'px');\r
    glyphs = [];\r
    var advSum = 0, m;\r
    for(var i=0;i<n;i++){\r
      m = ctx.measureText(word[i]);\r
      glyphs.push({ch:word[i], w:m.width});\r
      if(i < n-1) advSum += m.width;\r
    }\r
    /* the source was measured as ink extents, so lay out to ink, not to advances */\r
    var lead = ctx.measureText(word[0]).actualBoundingBoxLeft;\r
    var trail = ctx.measureText(word[n-1]).actualBoundingBoxRight;\r
    tracking = (TXT_W*k - trail - lead - advSum) / (n-1);\r
    textX = (CX + 4)*k - TXT_W*k/2 + lead;\r
  }\r
\r
  /* ---------- painting ---------- */\r
  /* the comet is painted opaque into its own layer, then added over the scene, so\r
     overlapping segments never double-blend */\r
  function paintComet(c, head, col, hot, width){\r
    c.setTransform(1,0,0,1,0,0);\r
    c.clearRect(0,0,c.canvas.width,c.canvas.height);\r
    c.lineCap = 'round';\r
    c.lineWidth = width*k;\r
    var step = 6;                                   /* ref px per segment */\r
    var n = Math.ceil(TAIL*PERIM/step);\r
    for(var i=n;i>=1;i--){\r
      var s1 = head - i*step, s0 = head - (i-1)*step;\r
      var a = taper((i*step)/PERIM);\r
      if(a <= 0.002) continue;\r
      var f = Math.min(a, 1.30), x = Math.max(0, f-1);\r
      var r = Math.round(Math.min(255, col[0]*f + hot[0]*x));\r
      var g = Math.round(Math.min(255, col[1]*f + hot[1]*x));\r
      var b = Math.round(Math.min(255, col[2]*f + hot[2]*x));\r
      var p1 = ptAt(s1), mid = ptAt((s1+s0)/2), p0 = ptAt(s0);\r
      c.strokeStyle = 'rgb('+r+','+g+','+b+')';\r
      c.beginPath();\r
      c.moveTo(p1[0]*k, p1[1]*k);\r
      c.lineTo(mid[0]*k, mid[1]*k);\r
      c.lineTo(p0[0]*k, p0[1]*k);\r
      c.stroke();\r
    }\r
  }\r
\r
  function plate(c){\r
    var x = CX - PW/2, y = CY - PH/2;\r
    var grd = c.createLinearGradient(0, y*k, 0, (y+PH)*k);\r
    grd.addColorStop(0, '#2e3242');\r
    grd.addColorStop(0.55, '#2b2f3c');\r
    grd.addColorStop(1, '#272c36');\r
    rrPath(c, CX*k, CY*k, PW*k, PH*k, PR*k);\r
    c.fillStyle = grd;\r
    c.fill();\r
\r
    /* neumorphic edges: a hairline of white light just inside the top, a cool\r
       bounce just inside the bottom */\r
    c.lineWidth = 5*k;\r
    var hg = c.createLinearGradient(0, y*k, 0, (y+PH)*k);\r
    hg.addColorStop(0,    'rgba(226,233,255,0.125)');\r
    hg.addColorStop(0.10, 'rgba(226,233,255,0)');\r
    hg.addColorStop(0.90, 'rgba(80,100,255,0)');\r
    hg.addColorStop(1,    'rgba(80,100,255,0.22)');\r
    rrPath(c, CX*k, CY*k, (PW-13)*k, (PH-13)*k, (PR-6.5)*k);\r
    c.strokeStyle = hg;\r
    c.stroke();\r
  }\r
\r
  function label(c, ph){\r
    /* shimmer: a soft band ping-pongs across the word, twice per lap */\r
    var q = ph - SHIM_OFF; q -= Math.floor(q);\r
    var u = q < 0.5 ? q/0.5 : (1-q)/0.5;\r
    var x0 = textX, w = TXT_W*k;\r
    var bc = x0 + w*(-0.2375 + 1.475*u);   /* sweeps clear of both ends before turning */\r
    var bw = w*0.22;\r
    var g = c.createLinearGradient(bc-bw, 0, bc+bw, 0);\r
    g.addColorStop(0,    'rgb(83,92,135)');\r
    g.addColorStop(0.30, 'rgb(97,106,150)');\r
    g.addColorStop(0.5,  'rgb(133,141,189)');\r
    g.addColorStop(0.70, 'rgb(97,106,150)');\r
    g.addColorStop(1,    'rgb(83,92,135)');\r
    c.fillStyle = g;\r
    c.strokeStyle = g;\r
    c.font = FONT.replace('100px', fontPx+'px');\r
    c.textBaseline = 'alphabetic';\r
    var x = textX;\r
    for(var i=0;i<glyphs.length;i++){\r
      if(glyphs[i].ch === 'g') doubleStoreyG(c);\r
      else{\r
        /* the source face sits between Light and Regular, so nudge the stems out */\r
        c.fillText(glyphs[i].ch, x, TXT_BASE*k);\r
        c.lineWidth = 1.9*k;\r
        c.strokeText(glyphs[i].ch, x, TXT_BASE*k);\r
      }\r
      x += glyphs[i].w + tracking;\r
    }\r
  }\r
\r
  /* the source sets a double-storey g, which no system face here carries, so it is\r
     drawn as a monoline: upper bowl, ear, link, lower loop */\r
  function doubleStoreyG(c){\r
    c.save();\r
    c.lineWidth = 11.5*k;\r
    c.lineCap = 'round';\r
    c.beginPath();\r
    c.moveTo(1327*k, 1050*k); c.lineTo(1319*k, 1084*k);              /* link down the left */\r
    c.stroke();\r
    c.beginPath();\r
    c.ellipse(1351.5*k, 1035*k, 30*k, 21*k, 0, 0, Math.PI*2);        /* bowl */\r
    c.stroke();\r
    c.beginPath();\r
    c.ellipse(1353*k, 1100*k, 35*k, 16*k, 0, 0, Math.PI*2);          /* descending loop */\r
    c.stroke();\r
    c.beginPath();\r
    c.moveTo(1352*k, 1011*k);                                        /* ear */\r
    c.quadraticCurveTo(1382*k, 1003*k, 1390*k, 1017*k);\r
    c.stroke();\r
    c.restore();\r
  }\r
\r
  function render(t){\r
    if(!S) return;\r
    var ph = (t/DUR) % 1; if(ph < 0) ph += 1;\r
    var head = ph*PERIM;\r
\r
    ctx.setTransform(1,0,0,1,0,0);\r
    ctx.globalCompositeOperation = 'source-over';\r
    ctx.globalAlpha = 1;\r
    ctx.filter = 'none';\r
    ctx.fillStyle = '#1d1d1d';\r
    ctx.fillRect(0,0,cv.width,cv.height);\r
\r
    /* the faint track the light runs on */\r
    rrPath(ctx, CX*k, CY*k, TW*k, TH*k, TR*k);\r
    ctx.lineWidth = TRACK_W*k;\r
    ctx.strokeStyle = 'rgba(120,140,255,0.048)';\r
    ctx.stroke();\r
\r
    /* the travelling light: a blue bloom under a pale core */\r
    paintComet(gx,  head, [95,125,242], [50,70,120], GLOW_W);\r
    paintComet(cox, head, [82,90,110],  [70,60,40],  CORE_W);\r
    ctx.globalCompositeOperation = 'lighter';\r
    if(canFilter){\r
      ctx.filter = 'blur('+(28*k)+'px)'; ctx.globalAlpha = 0.62; ctx.drawImage(gl,0,0);\r
      ctx.filter = 'blur('+(8*k)+'px)';  ctx.globalAlpha = 0.45; ctx.drawImage(gl,0,0);\r
      ctx.filter = 'blur('+(1.8*k)+'px)';ctx.globalAlpha = 1;    ctx.drawImage(co,0,0);\r
      ctx.filter = 'none';\r
    }else{\r
      ctx.shadowColor = 'rgba(88,122,255,0.9)';\r
      ctx.shadowBlur = 26*k; ctx.globalAlpha = 0.7; ctx.drawImage(gl,0,0);\r
      ctx.shadowBlur = 8*k;  ctx.globalAlpha = 0.8; ctx.drawImage(gl,0,0);\r
      ctx.shadowBlur = 0;    ctx.globalAlpha = 1;   ctx.drawImage(co,0,0);\r
    }\r
    ctx.globalAlpha = 1;\r
    ctx.globalCompositeOperation = 'source-over';\r
\r
    /* the button sits over the light, so the inner half of the glow is hidden */\r
    plate(ctx);\r
    label(ctx, ph);\r
  }\r
\r
  /* ---------- clock ---------- */\r
  var now = 0, playing = true, last = null;\r
  function frame(ts){\r
    if(playing){\r
      if(last != null) now = (now + (ts-last)/1000) % DUR;\r
      last = ts;\r
      render(now);\r
    }else last = ts;\r
    requestAnimationFrame(frame);\r
  }\r
\r
  window.__DUR = DUR;\r
  window.__seek = function(t){ playing = false; now = ((t % DUR) + DUR) % DUR; render(now); };\r
  window.__play = function(){ playing = true; last = null; };\r
  window.__pause = function(){ playing = false; };\r
  window.__time = function(){ return now; };\r
\r
  window.addEventListener('resize', resize);\r
  if(window.ResizeObserver) new ResizeObserver(resize).observe(document.getElementById('stage'));\r
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ fitText(); render(now); });\r
  resize();\r
  requestAnimationFrame(frame);\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,y=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Performance Diagnostics</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <style>\r
        :root {\r
            color-scheme: dark;\r
\r
            /* procedural noise fields, generated inline so the document stays self-contained.\r
               fractal noise for print grain, anisotropic noise for brushed metal,\r
               and a low-frequency field for smudge and dust on the cover glass. */\r
            --tex-grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E");\r
            --tex-metal: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='m'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.008 1.5' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23m)'/%3E%3C/svg%3E");\r
            --tex-dust: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='d'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.014' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' slope='0.6'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23d)'/%3E%3C/svg%3E");\r
        }\r
\r
        /* every dimension inside a gauge is expressed against the card width,\r
           so one instrument reads identically at 300px and at 900px */\r
        .gauge-card { container-type: inline-size; }\r
\r
        /* ---------- mounting plate ---------- */\r
        .plate {\r
            position: absolute;\r
            inset: 0;\r
            border-radius: 11.5cqw;\r
            background: radial-gradient(120% 100% at 30% 0%, #121215 0%, #09090A 55%, #060607 100%);\r
            border: 1px solid rgba(255,255,255,.03);\r
            box-shadow:\r
                0px 1px 1px -0.5px rgba(0,0,0,.5),\r
                0px 3px 3px -1.5px rgba(0,0,0,.4),\r
                0px 6px 6px -3px rgba(0,0,0,.35),\r
                0px 12px 12px -6px rgba(0,0,0,.3),\r
                0px 24px 24px -12px rgba(0,0,0,.25);\r
            transition: border-color .5s;\r
        }\r
        /* fine anodised tooth so the plate is not a flat fill */\r
        .plate::before {\r
            content: "";\r
            position: absolute;\r
            inset: 0;\r
            border-radius: inherit;\r
            background-image: var(--tex-grain), var(--tex-dust);\r
            background-size: 34cqw 34cqw, 170% 170%;\r
            background-blend-mode: soft-light, normal;\r
            mix-blend-mode: screen;\r
            opacity: .07;\r
            pointer-events: none;\r
        }\r
        .gauge-card:hover .plate { border-color: rgba(255,255,255,.08); }\r
\r
        /* ---------- instrument shell ---------- */\r
        .shell {\r
            position: absolute;\r
            inset: 13cqw;\r
            border-radius: 50%;\r
            padding: 2.2%;\r
            background:\r
                var(--tex-metal),\r
                conic-gradient(from 210deg, #3a3a3d 0deg, #17171a 60deg, #2c2c30 130deg, #0d0d0f 200deg, #313135 280deg, #131316 340deg, #3a3a3d 360deg);\r
            background-size: 100% 100%, auto;\r
            background-blend-mode: overlay, normal;\r
            box-shadow:\r
                0 18px 40px -12px rgba(0,0,0,.9),\r
                0 2px 0 rgba(255,255,255,.05),\r
                inset 0 2px 6px rgba(255,255,255,.10),\r
                inset 0 -6px 14px rgba(0,0,0,.65);\r
        }\r
        .bezel {\r
            position: relative;\r
            width: 100%;\r
            height: 100%;\r
            border-radius: 50%;\r
            padding: 3.4%;\r
            background: radial-gradient(closest-side, #0b0b0d 76%, #212125 92%, #08080a 100%);\r
            box-shadow: inset 0 1px 1px rgba(255,255,255,.10), inset 0 -3px 8px rgba(0,0,0,.8);\r
        }\r
        /* knurled grip ring milled into the bezel edge */\r
        .bezel::before {\r
            content: "";\r
            position: absolute;\r
            inset: 0;\r
            border-radius: 50%;\r
            background: repeating-conic-gradient(from 0deg, rgba(255,255,255,.16) 0deg 0.5deg, rgba(0,0,0,0) 0.5deg 2.2deg);\r
            -webkit-mask-image: radial-gradient(closest-side, transparent 92%, #000 93.5%, #000 99%, transparent 100%);\r
            mask-image: radial-gradient(closest-side, transparent 92%, #000 93.5%, #000 99%, transparent 100%);\r
            opacity: .45;\r
            pointer-events: none;\r
        }\r
        /* brushed tooling marks across the bezel ring */\r
        .bezel::after {\r
            content: "";\r
            position: absolute;\r
            inset: 0;\r
            border-radius: 50%;\r
            background-image: var(--tex-metal);\r
            background-size: 100% 100%;\r
            -webkit-mask-image: radial-gradient(closest-side, transparent 95%, #000 96.5%, #000 100%);\r
            mask-image: radial-gradient(closest-side, transparent 95%, #000 96.5%, #000 100%);\r
            mix-blend-mode: overlay;\r
            opacity: .55;\r
            pointer-events: none;\r
        }\r
        /* a turned stainless pan head sunk into a counterbored well */\r
        .screw {\r
            position: absolute;\r
            width: 5cqw;\r
            aspect-ratio: 1;\r
            border-radius: 50%;\r
            background:\r
                radial-gradient(circle at 34% 26%, rgba(255,255,255,.55) 0%, rgba(255,255,255,.08) 26%, rgba(255,255,255,0) 46%),\r
                radial-gradient(closest-side, rgba(0,0,0,0) 58%, rgba(0,0,0,.45) 84%, rgba(0,0,0,.7) 100%),\r
                conic-gradient(from calc(var(--a, 0deg) - 52deg),\r
                    #9a9ba1 0deg, #43444a 34deg, #c3c4ca 74deg, #4d4e55 118deg,\r
                    #a7a8ae 168deg, #37383d 214deg, #b2b3b9 262deg, #45464c 312deg, #9a9ba1 360deg);\r
            box-shadow:\r
                0 0 0 .16cqw rgba(0,0,0,.6),\r
                0 .12cqw 0 .16cqw rgba(255,255,255,.05),\r
                0 .3cqw .6cqw rgba(0,0,0,.75),\r
                inset 0 -.16cqw .32cqw rgba(0,0,0,.6),\r
                inset 0 .12cqw .24cqw rgba(255,255,255,.4);\r
        }\r
        /* cross drive: dark recess with a lit lower lip so it reads as cut, not printed */\r
        .screw::before {\r
            content: "";\r
            position: absolute;\r
            inset: 22%;\r
            transform: rotate(var(--a, 0deg));\r
            background:\r
                linear-gradient(#050506, #1e1e23) center / 100% 20% no-repeat,\r
                linear-gradient(#050506, #1e1e23) center / 20% 100% no-repeat,\r
                linear-gradient(rgba(255,255,255,.62), rgba(255,255,255,.62)) center calc(50% + .11cqw) / 100% 20% no-repeat,\r
                linear-gradient(rgba(255,255,255,.62), rgba(255,255,255,.62)) calc(50% + .11cqw) center / 20% 100% no-repeat;\r
        }\r
        /* turning marks on the head */\r
        .screw::after {\r
            content: "";\r
            position: absolute;\r
            inset: 0;\r
            border-radius: 50%;\r
            background-image: var(--tex-metal);\r
            background-size: 100% 100%;\r
            mix-blend-mode: overlay;\r
            opacity: .45;\r
        }\r
\r
        /* ---------- dial face ---------- */\r
        .face {\r
            container-type: inline-size;\r
            position: relative;\r
            width: 100%;\r
            height: 100%;\r
            border-radius: 50%;\r
            overflow: hidden;\r
            box-shadow: inset 0 5px 16px rgba(0,0,0,.5), inset 0 -2px 9px rgba(0,0,0,.4);\r
        }\r
        .layer { position: absolute; inset: 0; pointer-events: none; }\r
\r
        /* a full-bleed square rotated about its centre carries its child around the dial */\r
        .spoke { position: absolute; inset: 0; }\r
\r
        .tick {\r
            position: absolute;\r
            left: 50%;\r
            transform: translateX(-50%);\r
            border-radius: 1px;\r
        }\r
        .tick.minor { top: 9%; width: 0.9%; height: 2.8%; opacity: .5; }\r
        .tick.major { top: 8%; width: 1.8%; height: 6.4%; }\r
\r
        .numeral {\r
            position: absolute;\r
            left: 50%;\r
            top: 17.5%;\r
            line-height: 1;\r
            white-space: nowrap;\r
            font-variant-numeric: tabular-nums;\r
        }\r
\r
        /* ---------- needle ---------- */\r
        .needle {\r
            position: absolute;\r
            inset: 0;\r
            transform: rotate(var(--angle, 0deg));\r
            transition: transform var(--needle-duration, 1200ms) var(--needle-ease, cubic-bezier(.2,.9,.25,1));\r
            will-change: transform;\r
        }\r
        .flutter { position: absolute; inset: 0; }\r
        .blade {\r
            position: absolute;\r
            left: 50%;\r
            top: 11.5%;\r
            bottom: 50%;\r
            width: 3.2%;\r
            transform: translateX(-50%);\r
            clip-path: polygon(41% 0, 59% 0, 100% 97%, 100% 100%, 0 100%, 0 97%);\r
            filter: drop-shadow(0 3px 6px rgba(0,0,0,.55));\r
        }\r
        .blade::after {\r
            content: "";\r
            position: absolute;\r
            inset: 7% 40% 20% 40%;\r
            border-radius: 999px;\r
            background: linear-gradient(rgba(255,255,255,.34), rgba(255,255,255,0));\r
        }\r
        .tail {\r
            position: absolute;\r
            left: 50%;\r
            top: 50%;\r
            width: 2%;\r
            height: 9.5%;\r
            transform: translateX(-50%);\r
            border-radius: 0 0 999px 999px;\r
            filter: drop-shadow(0 2px 4px rgba(0,0,0,.5));\r
        }\r
        .hub {\r
            position: absolute;\r
            left: 50%;\r
            top: 50%;\r
            transform: translate(-50%, -50%);\r
            border-radius: 50%;\r
            background: radial-gradient(circle at 34% 30%, #5c5c63, #1b1b1f 60%, #050506);\r
            box-shadow: 0 3px 8px rgba(0,0,0,.75), inset 0 1px 2px rgba(255,255,255,.35);\r
            display: grid;\r
            place-items: center;\r
        }\r
\r
        /* ---------- glass ---------- */\r
        .glass {\r
            position: absolute;\r
            inset: 0;\r
            border-radius: 50%;\r
            background:\r
                radial-gradient(120% 78% at 22% 6%, rgba(255,255,255,.20) 0%, rgba(255,255,255,.05) 32%, rgba(255,255,255,0) 56%),\r
                linear-gradient(148deg, rgba(255,255,255,.12) 0%, rgba(255,255,255,0) 40%);\r
            mix-blend-mode: screen;\r
            pointer-events: none;\r
        }\r
        .glass::after {\r
            content: "";\r
            position: absolute;\r
            inset: 0;\r
            border-radius: 50%;\r
            box-shadow: inset 0 0 20px rgba(0,0,0,.5), inset 0 1px 1px rgba(255,255,255,.2);\r
        }\r
        /* smudge and settled dust caught by the raking highlight */\r
        .glass-dust {\r
            position: absolute;\r
            inset: 0;\r
            border-radius: 50%;\r
            background-image: var(--tex-dust), var(--tex-grain);\r
            background-size: 130% 130%, 30.03cqw 30.03cqw;\r
            mix-blend-mode: soft-light;\r
            opacity: .3;\r
            pointer-events: none;\r
        }\r
\r
        /* printed-dial tooth, held under the ticks and numerals */\r
        .face-grain {\r
            position: absolute;\r
            inset: 0;\r
            background-image: var(--tex-grain);\r
            background-size: 25.4cqw 25.4cqw;\r
            mix-blend-mode: overlay;\r
            opacity: .13;\r
            pointer-events: none;\r
        }\r
\r
        /* ---------- centre stack typography ---------- */\r
        .stack { position: absolute; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; }\r
        .cap { font-size: 2.89cqw; letter-spacing: .42em; text-indent: .42em; line-height: 1; }\r
        .cap-sm { font-size: 2.43cqw; letter-spacing: .3em; text-indent: .3em; line-height: 1; }\r
        .readout { font-size: 8.55cqw; font-weight: 300; line-height: 1; font-variant-numeric: tabular-nums; }\r
\r
        /* ---------- motion ---------- */\r
        @keyframes flutter { 0%, 100% { transform: rotate(-.4deg); } 50% { transform: rotate(.4deg); } }\r
        .flutter[data-live] { animation: flutter 2.6s ease-in-out infinite; }\r
\r
        @keyframes pulse-soft { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }\r
        .pulse { animation: pulse-soft 1.4s ease-in-out infinite; }\r
\r
        @media (prefers-reduced-motion: reduce) {\r
            .needle, [data-peak], [data-soc] { transition: none !important; }\r
            .flutter[data-live], .pulse { animation: none !important; }\r
            [data-anim] { transition: none !important; }\r
        }\r
    </style>\r
</head>\r
<body class="bg-black min-h-screen text-white font-sans flex flex-col items-center justify-center p-6 sm:p-12 selection:bg-[#E26226] selection:text-white">\r
\r
    <!-- Header Section -->\r
    <div data-anim="true" class="max-w-4xl w-full mb-16 text-center" style="opacity: 0; transform: translateY(20px); filter: blur(4px); transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);">\r
        <h1 class="text-3xl sm:text-5xl font-extralight tracking-tight mb-4 text-white/90" id="hero-title">\r
            Performance Diagnostics\r
        </h1>\r
        <p class="text-white/40 text-sm sm:text-base max-w-xl mx-auto font-extralight" id="hero-subtitle">\r
            Advanced tracking interfaces engineered for extreme conditions. Analyze vital statistics instantly with unmatched precision.\r
        </p>\r
    </div>\r
\r
    <!-- Dashboard Container -->\r
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 w-full max-w-5xl justify-items-center">\r
\r
        <!-- Card 1: Tachometer -->\r
        <div id="gauge-tachometer" data-anim="true" data-gauge="tachometer" class="gauge-card w-full max-w-[340px] aspect-square relative group" style="opacity: 0; transform: translateY(20px); filter: blur(4px); transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1); transition-delay: 100ms;">\r
            <div class="plate">\r
                <span class="screw" style="--a:26deg;top:6.4cqw;left:6.4cqw"></span>\r
                <span class="screw" style="--a:-15deg;top:6.4cqw;right:6.4cqw"></span>\r
                <span class="screw" style="--a:42deg;bottom:6.4cqw;left:6.4cqw"></span>\r
                <span class="screw" style="--a:7deg;bottom:6.4cqw;right:6.4cqw"></span>\r
                <div class="shell">\r
                    <div class="bezel">\r
                        <div class="face" style="background: radial-gradient(closest-side at 50% 32%, #F58135 0%, #E76A2A 44%, #D0541B 74%, #B94512 100%);">\r
                            <!-- machined sunburst -->\r
                            <div class="layer" style="background: repeating-conic-gradient(from 0deg, rgba(255,255,255,.055) 0deg 1.2deg, rgba(0,0,0,.05) 1.2deg 2.4deg); -webkit-mask-image: radial-gradient(closest-side, #000 0%, #000 58%, transparent 66%); mask-image: radial-gradient(closest-side, #000 0%, #000 58%, transparent 66%); opacity:.6;"></div>\r
                            <!-- scale band with redline -->\r
                            <div class="layer" data-zone-band style="-webkit-mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%); mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%);"></div>\r
\r
                            <div class="layer" data-ticks></div>\r
                            <div class="layer" data-numerals></div>\r
\r
                            <div class="stack" style="top:31%">\r
                                <span class="cap-sm text-black/55 font-medium">r/min</span>\r
                                <span class="cap-sm text-black/40" style="margin-top:0.81cqw">&times;1000</span>\r
                            </div>\r
\r
                            <!-- oil-temperature sub-dial -->\r
                            <div class="absolute left-1/2 top-[69%] -translate-x-1/2 -translate-y-1/2 w-[24%] aspect-square rounded-full overflow-hidden border border-black/45 shadow-[inset_0_3px_8px_rgba(0,0,0,.55)]" style="background: radial-gradient(closest-side at 50% 30%, #8C3A11, #6E2A08);">\r
                                <div class="layer" data-subticks></div>\r
                                <span class="absolute left-1/2 bottom-[15%] -translate-x-1/2 text-white/55 whitespace-nowrap" style="font-size:1.96cqw;letter-spacing:.2em;text-indent:.2em">TEMP &deg;C</span>\r
                                <div class="needle" data-subneedle style="--needle-duration:1700ms">\r
                                    <i class="blade" style="top:19%;width:5.5%;background:linear-gradient(#FCA5A5,#B91C1C)"></i>\r
                                </div>\r
                                <div class="hub" style="width:15%"></div>\r
                            </div>\r
\r
                            <div class="needle" data-needle style="--needle-ease:cubic-bezier(.16,1.28,.4,1)">\r
                                <div class="flutter">\r
                                    <i class="blade" style="background:linear-gradient(#F87171,#DC2626 50%,#991B1B)"></i>\r
                                    <i class="tail" style="background:linear-gradient(#7F1D1D,#450A0A)"></i>\r
                                </div>\r
                            </div>\r
                            <div class="hub" style="width:9%">\r
                                <span class="block w-[40%] aspect-square rounded-full bg-[#DC2626] shadow-[0_0_6px_rgba(220,38,38,.85)]"></span>\r
                            </div>\r
                            <div class="face-grain"></div>\r
                            <div class="glass"></div>\r
                            <div class="glass-dust"></div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Card 2: Speedometer -->\r
        <div id="gauge-speedometer" data-anim="true" data-gauge="speedometer" class="gauge-card w-full max-w-[340px] aspect-square relative group" style="opacity: 0; transform: translateY(20px); filter: blur(4px); transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1); transition-delay: 300ms;">\r
            <div class="plate">\r
                <span class="screw" style="--a:-33deg;top:6.4cqw;left:6.4cqw"></span>\r
                <span class="screw" style="--a:18deg;top:6.4cqw;right:6.4cqw"></span>\r
                <span class="screw" style="--a:5deg;bottom:6.4cqw;left:6.4cqw"></span>\r
                <span class="screw" style="--a:-48deg;bottom:6.4cqw;right:6.4cqw"></span>\r
                <div class="shell">\r
                    <div class="bezel">\r
                        <div class="face" style="background: radial-gradient(closest-side at 50% 28%, #1d1d21 0%, #141416 50%, #0a0a0b 100%);">\r
                            <!-- filled travel: a soft inner wash plus a bright rim arc -->\r
                            <div class="layer" data-progress-wash style="-webkit-mask-image: radial-gradient(closest-side, transparent 66%, #000 80%, #000 86%, transparent 89%); mask-image: radial-gradient(closest-side, transparent 66%, #000 80%, #000 86%, transparent 89%); opacity:.11;"></div>\r
                            <div class="layer" data-zone-band style="-webkit-mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%); mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%);"></div>\r
                            <div class="layer" data-progress-arc style="-webkit-mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%); mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%);"></div>\r
\r
                            <div class="layer" data-ticks></div>\r
                            <div class="layer" data-numerals></div>\r
\r
                            <!-- peak-hold marker -->\r
                            <div class="spoke" data-peak style="transition: transform 900ms cubic-bezier(.2,.9,.25,1)">\r
                                <i class="absolute left-1/2 top-[7.4%] -translate-x-1/2 w-[1.3%] h-[4%] bg-white/85 rounded-[1px] shadow-[0_0_7px_rgba(255,255,255,.7)]"></i>\r
                            </div>\r
\r
                            <div class="stack" style="top:29%">\r
                                <iconify-icon icon="solar:shield-star-linear" class="text-white/25" style="font-size:6.24cqw"></iconify-icon>\r
                                <span class="cap-sm text-white/30" style="margin-top:1.39cqw">km/h</span>\r
                            </div>\r
\r
                            <div class="stack" style="top:58%">\r
                                <span data-readout class="readout text-[#E26226]" style="text-shadow:0 0 12px rgba(226,98,38,.45)">0</span>\r
                            </div>\r
\r
                            <!-- odometer -->\r
                            <div class="stack items-center" style="top:77%">\r
                                <div class="bg-black/85 border border-white/10 rounded shadow-[inset_0_1px_3px_rgba(0,0,0,.9)] flex flex-col items-center" style="padding:0.92cqw 1.85cqw">\r
                                    <div class="text-[#E26226] font-mono flex items-center" style="font-size:3.93cqw;letter-spacing:.14em;gap:0.58cqw">\r
                                        <span>3</span><span>1</span><span>5</span><span>9</span><span class="bg-[#E26226] text-black rounded-[2px]" style="padding:0 0.81cqw">5</span>\r
                                    </div>\r
                                    <span class="text-white/30 uppercase" style="font-size:2.08cqw;letter-spacing:.28em;margin-top:0.81cqw">km total</span>\r
                                </div>\r
                            </div>\r
\r
                            <div class="needle" data-needle style="--needle-ease:cubic-bezier(.16,1.28,.4,1)">\r
                                <div class="flutter">\r
                                    <i class="blade" style="background:linear-gradient(#6EE7A0,#22C55E 50%,#15803D); filter: drop-shadow(0 0 7px rgba(74,222,128,.6))"></i>\r
                                    <i class="tail" style="background:linear-gradient(#166534,#052E16)"></i>\r
                                </div>\r
                            </div>\r
                            <div class="hub" style="width:8.5%">\r
                                <span class="block w-[38%] aspect-square rounded-full bg-[#4ADE80]/85 shadow-[0_0_6px_rgba(74,222,128,.75)]"></span>\r
                            </div>\r
                            <div class="face-grain"></div>\r
                            <div class="glass"></div>\r
                            <div class="glass-dust"></div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Card 3: Turbo Boost -->\r
        <div id="gauge-boost" data-anim="true" data-gauge="boost" class="gauge-card w-full max-w-[340px] aspect-square relative group" style="opacity: 0; transform: translateY(20px); filter: blur(4px); transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1); transition-delay: 500ms;">\r
            <div class="plate">\r
                <span class="screw" style="--a:12deg;top:6.4cqw;left:6.4cqw"></span>\r
                <span class="screw" style="--a:-40deg;top:6.4cqw;right:6.4cqw"></span>\r
                <span class="screw" style="--a:29deg;bottom:6.4cqw;left:6.4cqw"></span>\r
                <span class="screw" style="--a:-6deg;bottom:6.4cqw;right:6.4cqw"></span>\r
                <div class="shell">\r
                    <div class="bezel">\r
                        <div class="face" style="background: radial-gradient(closest-side at 50% 26%, #17324F 0%, #0F172A 48%, #030816 100%);">\r
                            <div class="layer" style="background: repeating-conic-gradient(from 0deg, rgba(56,189,248,.06) 0deg 1.4deg, rgba(0,0,0,0) 1.4deg 2.8deg); -webkit-mask-image: radial-gradient(closest-side, #000 0%, #000 56%, transparent 64%); mask-image: radial-gradient(closest-side, #000 0%, #000 56%, transparent 64%);"></div>\r
                            <div class="layer" data-zone-band style="-webkit-mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%); mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%);"></div>\r
\r
                            <div class="layer" data-ticks></div>\r
                            <div class="layer" data-numerals></div>\r
\r
                            <div class="stack" style="top:30%">\r
                                <iconify-icon icon="solar:wind-linear" class="text-cyan-400/80" style="font-size:6.47cqw"></iconify-icon>\r
                                <span class="cap text-white/45" style="margin-top:1.62cqw">BOOST</span>\r
                            </div>\r
\r
                            <div class="stack" style="top:57%">\r
                                <span data-readout class="readout text-cyan-300" style="text-shadow:0 0 12px rgba(34,211,238,.5)">0.00</span>\r
                                <span class="cap text-cyan-500/70" style="margin-top:1.85cqw">BAR</span>\r
                            </div>\r
\r
                            <div class="stack" style="top:79%">\r
                                <div class="flex items-center text-white/35" style="gap:1.62cqw;font-size:2.19cqw;letter-spacing:.26em">\r
                                    <span class="rounded-full bg-red-500 pulse" style="width:1.85cqw;height:1.85cqw" data-overboost hidden></span>\r
                                    <span>WASTEGATE 1.20</span>\r
                                </div>\r
                            </div>\r
\r
                            <div class="needle" data-needle style="--needle-ease:cubic-bezier(.16,1.32,.4,1)">\r
                                <div class="flutter">\r
                                    <i class="blade" style="background:linear-gradient(#4DD9F0,#0EB8D7 50%,#0E7490); filter: drop-shadow(0 0 8px rgba(34,211,238,.65))"></i>\r
                                    <i class="tail" style="background:linear-gradient(#155E75,#083344)"></i>\r
                                </div>\r
                            </div>\r
                            <div class="hub" style="width:9%">\r
                                <span class="block w-[38%] aspect-square rounded-full bg-cyan-400/85 shadow-[0_0_6px_rgba(34,211,238,.85)]"></span>\r
                            </div>\r
                            <div class="face-grain"></div>\r
                            <div class="glass"></div>\r
                            <div class="glass-dust"></div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Card 4: EV Power / Charge -->\r
        <div id="gauge-power" data-anim="true" data-gauge="power" class="gauge-card w-full max-w-[340px] aspect-square relative group" style="opacity: 0; transform: translateY(20px); filter: blur(4px); transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1); transition-delay: 700ms;">\r
            <div class="plate">\r
                <span class="screw" style="--a:47deg;top:6.4cqw;left:6.4cqw"></span>\r
                <span class="screw" style="--a:3deg;top:6.4cqw;right:6.4cqw"></span>\r
                <span class="screw" style="--a:-21deg;bottom:6.4cqw;left:6.4cqw"></span>\r
                <span class="screw" style="--a:35deg;bottom:6.4cqw;right:6.4cqw"></span>\r
                <div class="shell">\r
                    <div class="bezel">\r
                        <div class="face" style="background: radial-gradient(closest-side at 50% 28%, #191624 0%, #111016 50%, #08070B 100%);">\r
                            <div class="layer" data-zone-band style="-webkit-mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%); mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%);"></div>\r
                            <div class="layer" data-progress-arc style="-webkit-mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%); mask-image: radial-gradient(closest-side, transparent 88%, #000 89%, #000 95.5%, transparent 96.5%);"></div>\r
\r
                            <div class="layer" data-ticks></div>\r
                            <div class="layer" data-numerals></div>\r
\r
                            <div class="stack" style="top:29%">\r
                                <iconify-icon icon="solar:bolt-linear" class="text-purple-400/90" style="font-size:6.47cqw"></iconify-icon>\r
                                <span class="cap text-white/45" style="margin-top:1.62cqw">POWER</span>\r
                            </div>\r
\r
                            <div class="stack" style="top:57%">\r
                                <span data-readout class="readout text-purple-200" style="text-shadow:0 0 12px rgba(192,132,252,.45)">0</span>\r
                                <span class="cap text-purple-400/70" style="margin-top:1.85cqw">KW</span>\r
                            </div>\r
\r
                            <!-- battery state of charge -->\r
                            <div class="stack" style="top:76%">\r
                                <div class="rounded-full bg-white/10 overflow-hidden border border-white/10" style="width:23.1cqw;height:1.96cqw">\r
                                    <div data-soc class="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-300 transition-[width] duration-[1400ms] ease-out" style="width:0%"></div>\r
                                </div>\r
                                <span class="text-white/35" style="font-size:2.19cqw;letter-spacing:.28em;margin-top:1.39cqw">SOC 72%</span>\r
                            </div>\r
\r
                            <div class="needle" data-needle style="--needle-ease:cubic-bezier(.16,1.28,.4,1)">\r
                                <div class="flutter">\r
                                    <i class="blade" style="background:linear-gradient(#C88CFA,#9333EA 50%,#6B21A8); filter: drop-shadow(0 0 8px rgba(168,85,247,.6))"></i>\r
                                    <i class="tail" style="background:linear-gradient(#581C87,#2E1065)"></i>\r
                                </div>\r
                            </div>\r
                            <div class="hub" style="width:9%">\r
                                <span class="block w-[38%] aspect-square rounded-full bg-purple-400/85 shadow-[0_0_6px_rgba(168,85,247,.85)]"></span>\r
                            </div>\r
                            <div class="face-grain"></div>\r
                            <div class="glass"></div>\r
                            <div class="glass-dust"></div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
    </div>\r
\r
    <!-- Script for dial construction, reveal, and instrument motion -->\r
    <script>\r
        document.addEventListener('DOMContentLoaded', () => {\r
            const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
\r
            /* ---------- dial specifications ---------- */\r
            const SPECS = {\r
                tachometer: {\r
                    start: -135, sweep: 270, min: 0, max: 7,\r
                    majorStep: 1, minorPerMajor: 5,\r
                    numeral: (v) => String(v),\r
                    numeralStyle: 'font-size:7.39cqw;font-weight:300;color:rgba(0,0,0,.78)',\r
                    tickColor: (v) => (v >= 5.5 ? '#7F1D1D' : 'rgba(0,0,0,.7)'),\r
                    zones: [\r
                        { from: 0, to: 5.5, color: 'rgba(0,0,0,.22)' },\r
                        { from: 5.5, to: 7, color: 'rgba(185,28,28,.95)' },\r
                    ],\r
                    idle: 0, value: 5.2,\r
                    sub: { start: -110, sweep: 220, min: 40, max: 130, majorStep: 30, minorPerMajor: 3, value: 92 },\r
                },\r
                speedometer: {\r
                    start: -135, sweep: 270, min: 0, max: 160,\r
                    majorStep: 20, minorPerMajor: 4,\r
                    numeral: (v) => String(v),\r
                    numeralStyle: 'font-size:5.31cqw;font-weight:300;color:rgba(255,255,255,.72)',\r
                    tickColor: (v) => (v >= 140 ? 'rgba(248,113,113,.95)' : 'rgba(255,255,255,.6)'),\r
                    zones: [\r
                        { from: 0, to: 140, color: 'rgba(255,255,255,.09)' },\r
                        { from: 140, to: 160, color: 'rgba(220,38,38,.6)' },\r
                    ],\r
                    progress: '#E26226', wash: '#E26226',\r
                    idle: 0, value: 118, peak: 143,\r
                    readout: (v) => String(Math.round(v)),\r
                },\r
                boost: {\r
                    start: -135, sweep: 270, min: -1, max: 1.5,\r
                    majorStep: 0.5, minorPerMajor: 5,\r
                    numeral: (v) => v.toFixed(1),\r
                    numeralStyle: 'font-size:4.85cqw;font-weight:300;color:rgba(255,255,255,.7)',\r
                    tickColor: (v) => (v >= 1.2 ? 'rgba(248,113,113,.95)' : v < 0 ? 'rgba(148,163,184,.65)' : 'rgba(103,232,249,.85)'),\r
                    zones: [\r
                        { from: -1, to: 0, color: 'rgba(148,163,184,.55)' },\r
                        { from: 0, to: 1.2, color: 'rgba(34,211,238,.6)' },\r
                        { from: 1.2, to: 1.5, color: 'rgba(220,38,38,.9)' },\r
                    ],\r
                    idle: -0.85, value: 0.92,\r
                    readout: (v) => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2),\r
                },\r
                power: {\r
                    start: -135, sweep: 270, min: -30, max: 120,\r
                    majorStep: 30, minorPerMajor: 3,\r
                    numeral: (v) => (v === -30 ? 'CHG' : String(v)),\r
                    numeralStyle: 'font-size:4.85cqw;font-weight:300;color:rgba(255,255,255,.68)',\r
                    tickColor: (v) => (v < 0 ? 'rgba(52,211,153,.85)' : 'rgba(216,180,254,.75)'),\r
                    zones: [\r
                        { from: -30, to: 0, color: 'rgba(16,185,129,.7)' },\r
                        { from: 0, to: 120, color: 'rgba(168,85,247,.3)' },\r
                    ],\r
                    progress: '#C084FC', progressFrom: 0,\r
                    idle: -22, value: 78, soc: 72,\r
                    readout: (v) => String(Math.round(v)),\r
                },\r
            };\r
\r
            /* ---------- polar helpers ---------- */\r
            const angleFor = (spec, value) => spec.start + ((value - spec.min) / (spec.max - spec.min)) * spec.sweep;\r
\r
            const spoke = (angle) => {\r
                const wrap = document.createElement('div');\r
                wrap.className = 'spoke';\r
                wrap.style.transform = \`rotate(\${angle}deg)\`;\r
                return wrap;\r
            };\r
\r
            const arcGradient = (spec, segments) => segments.map((segment) => {\r
                const from = angleFor(spec, segment.from);\r
                const span = ((segment.to - segment.from) / (spec.max - spec.min)) * spec.sweep;\r
                return \`conic-gradient(from \${from}deg, \${segment.color} 0deg, \${segment.color} \${span}deg, transparent \${span}deg)\`;\r
            }).join(', ');\r
\r
            function buildTicks(host, spec, options) {\r
                if (!host) return;\r
                const settings = options || {};\r
                const step = spec.majorStep / spec.minorPerMajor;\r
                const count = Math.round((spec.max - spec.min) / step);\r
                for (let index = 0; index <= count; index += 1) {\r
                    const value = spec.min + index * step;\r
                    const isMajor = index % spec.minorPerMajor === 0;\r
                    const wrap = spoke(angleFor(spec, value));\r
                    const tick = document.createElement('i');\r
                    tick.className = \`tick \${isMajor ? 'major' : 'minor'}\`;\r
                    tick.style.background = (settings.color || spec.tickColor)(value);\r
                    if (settings.scale) {\r
                        tick.style.top = isMajor ? '9%' : '10.5%';\r
                        tick.style.height = isMajor ? '10%' : '5%';\r
                        tick.style.width = isMajor ? '3.6%' : '2.2%';\r
                    }\r
                    wrap.appendChild(tick);\r
                    host.appendChild(wrap);\r
                }\r
            }\r
\r
            function buildNumerals(host, spec) {\r
                if (!host) return;\r
                const count = Math.round((spec.max - spec.min) / spec.majorStep);\r
                for (let index = 0; index <= count; index += 1) {\r
                    const value = Math.round((spec.min + index * spec.majorStep) * 1000) / 1000;\r
                    const angle = angleFor(spec, value);\r
                    const wrap = spoke(angle);\r
                    const numeral = document.createElement('span');\r
                    numeral.className = 'numeral';\r
                    numeral.setAttribute('style', spec.numeralStyle);\r
                    numeral.textContent = spec.numeral(value);\r
                    numeral.style.transform = \`translateX(-50%) rotate(\${-angle}deg)\`;\r
                    wrap.appendChild(numeral);\r
                    host.appendChild(wrap);\r
                }\r
            }\r
\r
            /* ---------- build every dial ---------- */\r
            document.querySelectorAll('[data-gauge]').forEach((card) => {\r
                const spec = SPECS[card.dataset.gauge];\r
                if (!spec) return;\r
\r
                buildTicks(card.querySelector('[data-ticks]'), spec);\r
                buildNumerals(card.querySelector('[data-numerals]'), spec);\r
\r
                const band = card.querySelector('[data-zone-band]');\r
                if (band && spec.zones) band.style.background = arcGradient(spec, spec.zones);\r
\r
                if (spec.sub) {\r
                    buildTicks(card.querySelector('[data-subticks]'), spec.sub, {\r
                        scale: true,\r
                        color: (value) => (value >= 115 ? 'rgba(248,113,113,.95)' : 'rgba(255,255,255,.55)'),\r
                    });\r
                    const subNeedle = card.querySelector('[data-subneedle]');\r
                    if (subNeedle) subNeedle.style.setProperty('--angle', \`\${angleFor(spec.sub, spec.sub.min)}deg\`);\r
                }\r
\r
                const needle = card.querySelector('[data-needle]');\r
                if (needle) needle.style.setProperty('--angle', \`\${angleFor(spec, spec.idle)}deg\`);\r
            });\r
\r
            /* ---------- instrument sequence ---------- */\r
            function setArc(card, selector, spec, value, color) {\r
                const arc = card.querySelector(selector);\r
                if (!arc || !color) return;\r
                const from = spec.progressFrom != null ? spec.progressFrom : spec.min;\r
                arc.style.background = arcGradient(spec, [{ from, to: Math.max(from, value), color }]);\r
            }\r
\r
            function countTo(element, spec, from, to, duration) {\r
                if (!element || !spec.readout) return;\r
                if (reduceMotion || duration === 0) { element.textContent = spec.readout(to); return; }\r
                const started = performance.now();\r
                const step = (now) => {\r
                    const progress = Math.min(1, (now - started) / duration);\r
                    const eased = 1 - Math.pow(1 - progress, 3);\r
                    element.textContent = spec.readout(from + (to - from) * eased);\r
                    if (progress < 1) requestAnimationFrame(step);\r
                };\r
                requestAnimationFrame(step);\r
            }\r
\r
            function sweepTo(card, spec, value, duration) {\r
                const needle = card.querySelector('[data-needle]');\r
                if (needle) {\r
                    needle.style.setProperty('--needle-duration', \`\${duration}ms\`);\r
                    needle.style.setProperty('--angle', \`\${angleFor(spec, value)}deg\`);\r
                }\r
                setArc(card, '[data-progress-arc]', spec, value, spec.progress);\r
                setArc(card, '[data-progress-wash]', spec, value, spec.wash);\r
\r
                const overboost = card.querySelector('[data-overboost]');\r
                if (overboost) overboost.hidden = value < 1.2;\r
            }\r
\r
            function runInstrument(card) {\r
                const spec = SPECS[card.dataset.gauge];\r
                if (!spec) return;\r
                const readout = card.querySelector('[data-readout]');\r
                const flutter = card.querySelector('[data-needle] .flutter');\r
                const peak = card.querySelector('[data-peak]');\r
                const soc = card.querySelector('[data-soc]');\r
                const subNeedle = card.querySelector('[data-subneedle]');\r
                const peakTo = (value) => { if (peak && spec.peak != null) peak.style.transform = \`rotate(\${angleFor(spec, value)}deg)\`; };\r
\r
                if (soc && spec.soc != null) soc.style.width = \`\${spec.soc}%\`;\r
                if (subNeedle && spec.sub) subNeedle.style.setProperty('--angle', \`\${angleFor(spec.sub, spec.sub.value)}deg\`);\r
\r
                if (reduceMotion) {\r
                    sweepTo(card, spec, spec.value, 0);\r
                    countTo(readout, spec, spec.value, spec.value, 0);\r
                    peakTo(spec.peak);\r
                    return;\r
                }\r
\r
                const cycle = () => {\r
                    if (flutter) flutter.removeAttribute('data-live');\r
\r
                    /* instrument self-test: full-scale sweep, fall back to rest, settle on the live reading */\r
                    sweepTo(card, spec, spec.max, 1100);\r
                    countTo(readout, spec, spec.idle, spec.max, 1100);\r
                    peakTo(spec.max);\r
\r
                    setTimeout(() => {\r
                        sweepTo(card, spec, spec.idle, 900);\r
                        countTo(readout, spec, spec.max, spec.idle, 900);\r
                        peakTo(spec.idle);\r
                    }, 1350);\r
\r
                    setTimeout(() => {\r
                        sweepTo(card, spec, spec.value, 1200);\r
                        countTo(readout, spec, spec.idle, spec.value, 1200);\r
                        peakTo(spec.peak);\r
                    }, 2500);\r
\r
                    setTimeout(() => { if (flutter) flutter.setAttribute('data-live', ''); }, 3900);\r
                };\r
\r
                cycle();\r
                setInterval(cycle, 8000);\r
            }\r
\r
            /* ---------- heading word reveal ---------- */\r
            const wrapWords = (elementId) => {\r
                const el = document.getElementById(elementId);\r
                if (!el) return;\r
                const text = el.innerText.trim().replace(/\\s+/g, ' ');\r
                el.innerHTML = '';\r
                const words = text.split(' ');\r
                words.forEach((word, index) => {\r
                    const wordWrap = document.createElement('span');\r
                    wordWrap.style.display = 'inline-block';\r
                    wordWrap.style.overflow = 'hidden';\r
                    wordWrap.style.paddingBottom = '4px';\r
\r
                    const wordSpan = document.createElement('span');\r
                    wordSpan.className = 'word';\r
                    wordSpan.style.display = 'inline-block';\r
                    wordSpan.style.opacity = '0';\r
                    wordSpan.style.transform = 'translateY(100%)';\r
                    wordSpan.style.filter = 'blur(4px)';\r
                    wordSpan.style.transition = 'all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';\r
                    wordSpan.style.transitionDelay = \`\${index * 40}ms\`;\r
                    wordSpan.innerHTML = word + '&nbsp;';\r
\r
                    wordWrap.appendChild(wordSpan);\r
                    el.appendChild(wordWrap);\r
                });\r
            };\r
\r
            wrapWords('hero-title');\r
            wrapWords('hero-subtitle');\r
\r
            const observer = new IntersectionObserver((entries, self) => {\r
                entries.forEach((entry) => {\r
                    if (!entry.isIntersecting) return;\r
\r
                    entry.target.style.opacity = '1';\r
                    entry.target.style.transform = 'translateY(0)';\r
                    entry.target.style.filter = 'blur(0)';\r
\r
                    entry.target.querySelectorAll('.word').forEach((word) => {\r
                        word.style.opacity = '1';\r
                        word.style.transform = 'translateY(0)';\r
                        word.style.filter = 'blur(0)';\r
                    });\r
\r
                    if (entry.target.dataset.gauge) setTimeout(() => runInstrument(entry.target), 500);\r
\r
                    self.unobserve(entry.target);\r
                });\r
            }, { root: null, rootMargin: '0px', threshold: 0.1 });\r
\r
            document.querySelectorAll('[data-anim="true"]').forEach((el) => observer.observe(el));\r
        });\r
    <\/script>\r
</body>\r
</html>\r
`,or=`<!DOCTYPE html>\r
<html lang="en" class="antialiased selection:bg-cyan-500/30 selection:text-cyan-50">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Logic Core</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">\r
</head>\r
<body class="bg-[#050505] text-zinc-300 min-h-screen flex items-center justify-center font-['Inter',sans-serif] overflow-x-hidden m-0 p-0" style="background-color: #050505;">\r
\r
    <!-- Faint Ambient Grid Background -->\r
    <div class="fixed inset-0 pointer-events-none flex justify-center items-center overflow-hidden z-0" style="opacity: 0.04;">\r
        <svg class="absolute w-[200vw] h-[200vh]" xmlns="http://www.w3.org/2000/svg">\r
            <defs>\r
                <pattern id="bg-grid" width="40" height="40" patternUnits="userSpaceOnUse">\r
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" stroke-width="1"/>\r
                </pattern>\r
            </defs>\r
            <rect width="100%" height="100%" fill="url(#bg-grid)" />\r
        </svg>\r
    </div>\r
\r
    <!-- Main Content Layout -->\r
    <main class="relative z-10 w-full max-w-5xl mx-auto p-6 md:p-12 flex flex-col md:flex-row gap-6 lg:gap-8 items-stretch justify-center pt-24 pb-24">\r
        \r
        <!-- Left Card: Visual Interface (Design) -->\r
        <article class="flex-1 rounded-[24px] bg-gradient-to-b from-white/10 to-transparent p-[1px] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)] group/card">\r
            <div class="bg-[#0A0A0A] rounded-[23px] overflow-hidden flex flex-col h-full w-full">\r
                \r
                <!-- Visual Area -->\r
                <div class="relative w-full h-64 sm:h-72 border-b border-white/5 flex items-center justify-center overflow-hidden bg-[#0A0A0A]" id="svg-container">\r
                    \r
                    <!-- SVG Interactive Scene -->\r
                    <svg width="100%" height="100%" viewBox="0 0 400 300" class="absolute inset-0 pointer-events-none">\r
                        <!-- Orbiting Rings -->\r
                        <g class="origin-center" style="transform-origin: 200px 150px;">\r
                            <circle cx="200" cy="150" r="130" fill="none" stroke="#ffffff" stroke-width="1" stroke-opacity="0.03" stroke-dasharray="4 4" id="ring-outer"/>\r
                            <circle cx="200" cy="150" r="90" fill="none" stroke="#ffffff" stroke-width="1" stroke-opacity="0.05" />\r
                            <circle cx="200" cy="150" r="50" fill="none" stroke="#ffffff" stroke-width="1" stroke-opacity="0.08" />\r
                        </g>\r
\r
                        <!-- Central Bounding Box -->\r
                        <rect x="140" y="120" width="120" height="60" fill="none" stroke="#4F46E5" stroke-width="1" stroke-opacity="0.8" stroke-dasharray="2 2"/>\r
                        <rect x="138" y="118" width="4" height="4" fill="#4F46E5" />\r
                        <rect x="258" y="118" width="4" height="4" fill="#4F46E5" />\r
                        <rect x="138" y="178" width="4" height="4" fill="#4F46E5" />\r
                        <rect x="258" y="178" width="4" height="4" fill="#4F46E5" />\r
\r
                        <!-- Animated SVG Cursors -->\r
                        <g id="cursor-alex" style="transform: translate(110px, 90px);">\r
                            <g>\r
                                <animateTransform attributeName="transform" type="translate" values="0,0; 0,-6; 0,0" dur="2s" repeatCount="indefinite" />\r
                                <path d="M0,0 L12,12 L5,12 L0,18 Z" fill="#F97316" />\r
                                <rect x="10" y="-8" width="42" height="18" rx="9" fill="#F97316" />\r
                                <text x="31" y="4" font-family="sans-serif" font-size="9" font-weight="500" fill="white" text-anchor="middle" style="letter-spacing: 0.5px;">Alex</text>\r
                            </g>\r
                        </g>\r
\r
                        <g id="cursor-sam" style="transform: translate(130px, 200px);">\r
                            <g>\r
                                <animateTransform attributeName="transform" type="translate" values="0,0; 0,-6; 0,0" dur="2.5s" repeatCount="indefinite" />\r
                                <path d="M0,0 L12,12 L5,12 L0,18 Z" fill="#EC4899" transform="rotate(-30)" />\r
                                <rect x="12" y="8" width="40" height="18" rx="9" fill="#EC4899" />\r
                                <text x="32" y="20" font-family="sans-serif" font-size="9" font-weight="500" fill="white" text-anchor="middle" style="letter-spacing: 0.5px;">Sam</text>\r
                            </g>\r
                        </g>\r
\r
                        <g id="cursor-me" style="transform: translate(270px, 180px);">\r
                            <g>\r
                                <animateTransform attributeName="transform" type="translate" values="0,0; 0,-6; 0,0" dur="2.2s" repeatCount="indefinite" />\r
                                <path d="M0,0 L12,12 L5,12 L0,18 Z" fill="#10B981" transform="rotate(-70)" />\r
                                <rect x="-4" y="14" width="34" height="18" rx="9" fill="#10B981" />\r
                                <text x="13" y="26" font-family="sans-serif" font-size="9" font-weight="500" fill="white" text-anchor="middle" style="letter-spacing: 0.5px;">Me</text>\r
                            </g>\r
                        </g>\r
                    </svg>\r
\r
                    <!-- Avatar Nodes -->\r
                    <div class="absolute w-5 h-5 rounded-full bg-zinc-800 border border-white/10 overflow-hidden shadow-sm" style="top: 25%; left: 30%;">\r
                        <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&q=80" class="w-full h-full object-cover" alt="Avatar">\r
                    </div>\r
                    <div class="absolute w-6 h-6 rounded-full bg-zinc-800 border border-white/10 overflow-hidden shadow-sm" style="top: 60%; right: 20%;">\r
                        <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&q=80" class="w-full h-full object-cover" alt="Avatar">\r
                    </div>\r
                    <div class="absolute w-5 h-5 rounded-full bg-zinc-800 border border-white/10 overflow-hidden shadow-sm" style="bottom: 20%; left: 20%;">\r
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&q=80" class="w-full h-full object-cover" alt="Avatar">\r
                    </div>\r
                </div>\r
\r
                <!-- Text Content -->\r
                <div class="p-6 md:p-8 flex-1 flex flex-col justify-start">\r
                    <h2 class="text-xl tracking-tight font-medium text-zinc-100 mb-3 animate-text">Visual Interface</h2>\r
                    <p class="text-sm text-zinc-400 leading-relaxed animate-text">Construct dynamic layouts using our intuitive node-based system. Collaborate in real-time with your team across unified environments.</p>\r
                </div>\r
            </div>\r
        </article>\r
\r
        <!-- Right Card: Core Logic (Develop / ThreeJS) -->\r
        <article class="flex-1 rounded-[24px] bg-gradient-to-b from-white/10 to-transparent p-[1px] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)] group/card">\r
            <div class="bg-[#0A0A0A] rounded-[23px] overflow-hidden flex flex-col h-full w-full">\r
                \r
                <!-- Visual Area -->\r
                <div class="relative w-full h-64 sm:h-72 border-b border-white/5 bg-[#050505] overflow-hidden">\r
                    \r
                    <!-- ThreeJS Canvas Container -->\r
                    <div id="three-canvas-container" class="absolute inset-0"></div>\r
\r
                    <!-- Overlay Terminal Icon -->\r
                    <div class="absolute inset-0 flex items-center justify-center pointer-events-none z-20">\r
                        <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#0F0F0F]/90 backdrop-blur-md border border-white/10 flex items-center justify-center" style="box-shadow: 0 8px 32px -8px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.05);">\r
                            <div class="text-cyan-400 font-mono text-2xl sm:text-3xl font-light tracking-widest flex items-center gap-1">\r
                                <span>></span><span id="terminal-cursor" class="block w-3 sm:w-4 h-[2px] bg-cyan-400 mt-2" style="transition: opacity 0.2s;"></span>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Text Content -->\r
                <div class="p-6 md:p-8 flex-1 flex flex-col justify-start relative">\r
                    <div class="flex items-center gap-2 mb-3">\r
                        <h2 class="text-xl tracking-tight font-medium text-zinc-100 animate-text">Core Logic</h2>\r
                        <iconify-icon icon="solar:code-circle-linear" style="stroke-width: 1.5;" class="text-zinc-500 text-lg opacity-0 animate-text-icon"></iconify-icon>\r
                    </div>\r
                    <p class="text-sm text-zinc-400 leading-relaxed animate-text">Access the underlying isometric data structures directly. Deploy scalable microservices instantly via our high-performance runtime.</p>\r
                </div>\r
            </div>\r
        </article>\r
\r
    </main>\r
\r
    <!-- Application Logic -->\r
    <script type="module">\r
        import * as THREE from 'https://cdn.skypack.dev/three@0.136.0';\r
\r
        // --- 1. ThreeJS Isometric Terminal-Modernism Scene ---\r
        const initThreeJS = () => {\r
            const container = document.getElementById('three-canvas-container');\r
            if (!container) return;\r
\r
            const scene = new THREE.Scene();\r
            \r
            // Isometric Orthographic Camera Configuration\r
            const aspect = container.clientWidth / container.clientHeight;\r
            const d = 12; // Camera frustum size\r
            const camera = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 1, 1000);\r
            camera.position.set(20, 20, 20); // Isometric angle\r
            camera.lookAt(0, 0, 0);\r
\r
            const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });\r
            renderer.setSize(container.clientWidth, container.clientHeight);\r
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
            container.appendChild(renderer.domElement);\r
\r
            const group = new THREE.Group();\r
            scene.add(group);\r
\r
            // Material Definitions\r
            const basePlatformMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9, metalness: 0.1 });\r
            const coreEmissiveMat = new THREE.MeshStandardMaterial({ color: 0x00E5FF, emissive: 0x00E5FF, emissiveIntensity: 0.5, roughness: 0.2 });\r
            const wireframeMat = new THREE.LineBasicMaterial({ color: 0x333333, transparent: true, opacity: 0.4 });\r
\r
            // Geometry Build: Base Platform\r
            const platformGeo = new THREE.BoxGeometry(16, 0.5, 16);\r
            const platform = new THREE.Mesh(platformGeo, basePlatformMat);\r
            platform.position.y = -2;\r
            group.add(platform);\r
\r
            const platformEdges = new THREE.LineSegments(new THREE.EdgesGeometry(platformGeo), wireframeMat);\r
            platform.add(platformEdges);\r
\r
            // Geometry Build: Central Logic Core\r
            const coreGeo = new THREE.BoxGeometry(2, 4, 2);\r
            const core = new THREE.Mesh(coreGeo, coreEmissiveMat);\r
            core.position.y = 0.25;\r
            group.add(core);\r
\r
            // Geometry Build: Orbiting Data Nodes\r
            const nodes = [];\r
            const nodeCount = 12;\r
            for(let i = 0; i < nodeCount; i++) {\r
                const isAccent = Math.random() > 0.7;\r
                const nodeMat = isAccent ? coreEmissiveMat : new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 });\r
                const size = 0.4 + Math.random() * 0.4;\r
                const nodeGeo = new THREE.BoxGeometry(size, size, size);\r
                const node = new THREE.Mesh(nodeGeo, nodeMat);\r
                \r
                const angle = (i / nodeCount) * Math.PI * 2;\r
                const radius = 4 + Math.random() * 4;\r
                \r
                node.position.set(Math.cos(angle) * radius, -1 + Math.random() * 4, Math.sin(angle) * radius);\r
                \r
                // Add tiny wireframe to nodes for technical look\r
                node.add(new THREE.LineSegments(new THREE.EdgesGeometry(nodeGeo), new THREE.LineBasicMaterial({ color: 0x555555, transparent: true, opacity: 0.3 })));\r
\r
                node.userData = { \r
                    angle, \r
                    radius, \r
                    speed: 0.005 + Math.random() * 0.015, \r
                    yBase: node.position.y,\r
                    yOffset: Math.random() * Math.PI * 2 \r
                };\r
                group.add(node);\r
                nodes.push({ mesh: node, isAccent });\r
            }\r
\r
            // Lighting Setup\r
            scene.add(new THREE.AmbientLight(0xffffff, 0.3));\r
            \r
            const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);\r
            dirLight.position.set(10, 20, 5);\r
            scene.add(dirLight);\r
            \r
            const pointLight = new THREE.PointLight(0x00E5FF, 1.5, 25);\r
            pointLight.position.set(0, 1, 0);\r
            scene.add(pointLight);\r
\r
            // Animation Loop\r
            let time = 0;\r
            const animate3D = () => {\r
                requestAnimationFrame(animate3D);\r
                time += 0.016;\r
\r
                // Subtle environmental drift\r
                group.rotation.y = Math.sin(time * 0.1) * 0.15;\r
                group.position.y = Math.sin(time * 0.5) * 0.2;\r
\r
                // Emissive pulsing logic\r
                const pulse = (Math.sin(time * 2.5) + 1) * 0.5;\r
                coreEmissiveMat.emissiveIntensity = 0.4 + pulse * 0.6;\r
                pointLight.intensity = 1.0 + pulse * 1.5;\r
\r
                // Node orbital mechanics\r
                nodes.forEach(nodeObj => {\r
                    const data = nodeObj.mesh.userData;\r
                    data.angle += data.speed;\r
                    nodeObj.mesh.position.x = Math.cos(data.angle) * data.radius;\r
                    nodeObj.mesh.position.z = Math.sin(data.angle) * data.radius;\r
                    nodeObj.mesh.position.y = data.yBase + Math.sin(time * 1.5 + data.yOffset) * 0.5;\r
                    nodeObj.mesh.rotation.x += 0.01;\r
                    nodeObj.mesh.rotation.y += 0.02;\r
                });\r
\r
                renderer.render(scene, camera);\r
            };\r
            animate3D();\r
\r
            // Responsive Handling\r
            window.addEventListener('resize', () => {\r
                if(!container) return;\r
                const newAspect = container.clientWidth / container.clientHeight;\r
                camera.left = -d * newAspect;\r
                camera.right = d * newAspect;\r
                camera.top = d;\r
                camera.bottom = -d;\r
                camera.updateProjectionMatrix();\r
                renderer.setSize(container.clientWidth, container.clientHeight);\r
            });\r
        };\r
\r
        // --- 2. 2D SVG & DOM Animations ---\r
        \r
        // Terminal Cursor Blink\r
        const terminalCursor = document.getElementById('terminal-cursor');\r
        setInterval(() => {\r
            if(terminalCursor) {\r
                terminalCursor.style.opacity = terminalCursor.style.opacity === '0' ? '1' : '0';\r
            }\r
        }, 500);\r
\r
        // SVG Cursor Organic Float\r
        const cursorAlex = document.getElementById('cursor-alex');\r
        const cursorSam = document.getElementById('cursor-sam');\r
        const cursorMe = document.getElementById('cursor-me');\r
        const outerRing = document.getElementById('ring-outer');\r
        let svgTime = 0;\r
\r
        const animateSVG = () => {\r
            svgTime += 0.015;\r
            \r
            // Organic cursor movement formulas\r
            if(cursorAlex) cursorAlex.setAttribute('transform', \`translate(\${110 + Math.sin(svgTime * 1.2) * 6}, \${90 + Math.cos(svgTime * 0.8) * 6})\`);\r
            if(cursorSam) cursorSam.setAttribute('transform', \`translate(\${130 + Math.cos(svgTime * 0.9) * 5}, \${200 + Math.sin(svgTime * 1.1) * 5})\`);\r
            if(cursorMe) cursorMe.setAttribute('transform', \`translate(\${270 + Math.sin(svgTime * 1.5) * 4}, \${180 + Math.cos(svgTime * 1.3) * 7})\`);\r
            \r
            // Subtle ring rotation\r
            if(outerRing) outerRing.style.transform = \`rotate(\${svgTime * 5}deg)\`;\r
\r
            requestAnimationFrame(animateSVG);\r
        };\r
\r
        // --- 3. Staggered Word-by-Word Scroll Reveal ---\r
        const initTextAnimations = () => {\r
            const observer = new IntersectionObserver((entries) => {\r
                entries.forEach(entry => {\r
                    if (entry.isIntersecting) {\r
                        // Reveal spans\r
                        const spans = entry.target.querySelectorAll('span');\r
                        spans.forEach(span => {\r
                            span.style.opacity = '1';\r
                            span.style.transform = 'translateY(0) scale(1)';\r
                            span.style.filter = 'blur(0px)';\r
                        });\r
                        \r
                        // Handle potential icon siblings\r
                        const icon = entry.target.parentElement?.querySelector('iconify-icon');\r
                        if(icon) {\r
                            setTimeout(() => {\r
                                icon.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';\r
                                icon.style.opacity = '1';\r
                                icon.style.transform = 'translateY(0) scale(1)';\r
                            }, 300);\r
                        }\r
\r
                        observer.unobserve(entry.target);\r
                    }\r
                });\r
            }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });\r
\r
            document.querySelectorAll('.animate-text').forEach(el => {\r
                const text = el.textContent;\r
                el.innerHTML = ''; // Clear original text\r
                const words = text.split(' ');\r
                \r
                words.forEach((word, index) => {\r
                    const span = document.createElement('span');\r
                    span.textContent = word + ' '; // Re-add space\r
                    \r
                    // Initial hidden state applied inline to respect constraints\r
                    span.style.opacity = '0';\r
                    span.style.transform = 'translateY(12px) scale(0.98)';\r
                    span.style.filter = 'blur(4px)';\r
                    span.style.display = 'inline-block';\r
                    span.style.whiteSpace = 'pre-wrap';\r
                    \r
                    // Complex transition physics\r
                    span.style.transition = 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), filter 0.7s cubic-bezier(0.16, 1, 0.3, 1)';\r
                    span.style.transitionDelay = \`\${index * 35}ms\`;\r
                    \r
                    el.appendChild(span);\r
                });\r
\r
                // Initial setup for sibling icons\r
                const icon = el.parentElement?.querySelector('iconify-icon');\r
                if(icon) {\r
                    icon.style.opacity = '0';\r
                    icon.style.transform = 'translateY(10px) scale(0.8)';\r
                }\r
\r
                observer.observe(el);\r
            });\r
        };\r
\r
        // Bootstrap\r
        window.addEventListener('DOMContentLoaded', () => {\r
            initThreeJS();\r
            animateSVG();\r
            initTextAnimations();\r
        });\r
\r
    <\/script>\r
</body>\r
</html>`,sr=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="utf-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1">\r
    <title>Strata — Cloud Migration Platform</title>\r
    \r
    <link rel="preconnect" href="https://fonts.googleapis.com">\r
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500&display=swap" rel="stylesheet">\r
    \r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
</head>\r
<body class="bg-[#050510] text-white font-['Inter',system-ui,sans-serif] overflow-x-hidden antialiased selection:bg-violet-500/30 selection:text-violet-200">\r
\r
    <!-- WebGL Background Canvas -->\r
    <canvas id="c" class="fixed inset-0 w-full h-full z-0 pointer-events-none"></canvas>\r
\r
    <!-- Navigation -->\r
    <nav class="fixed top-0 left-0 right-0 z-50 flex items-center justify-center py-4 px-6 md:px-10 bg-[#050510]/50 backdrop-blur-xl border-b border-violet-600/10">\r
        <div class="w-full max-w-[1200px] flex items-center justify-between">\r
            <div class="flex items-center gap-3 font-medium text-sm tracking-wide">\r
                <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-violet-400 flex items-center justify-center shadow-[0_0_16px_rgba(124,58,237,0.3)]">\r
                    <iconify-icon icon="solar:layers-linear" class="text-white text-lg"></iconify-icon>\r
                </div>\r
                Strata\r
            </div>\r
            \r
            <div class="hidden md:flex items-center gap-8">\r
                <a href="#" class="text-white/50 hover:text-white/90 text-sm font-light tracking-wide transition-colors">Platform</a>\r
                <a href="#" class="text-white/50 hover:text-white/90 text-sm font-light tracking-wide transition-colors">Solutions</a>\r
                <a href="#" class="text-white/50 hover:text-white/90 text-sm font-light tracking-wide transition-colors">Pricing</a>\r
                <a href="#" class="text-white/50 hover:text-white/90 text-sm font-light tracking-wide transition-colors">Docs</a>\r
            </div>\r
            \r
            <button class="px-5 py-2.5 rounded-full text-xs font-normal bg-gradient-to-br from-violet-600/20 to-violet-500/10 border border-violet-600/30 text-violet-400 hover:from-violet-600/30 hover:to-violet-500/20 transition-all shadow-[0_0_20px_rgba(124,58,237,0.1)] hover:shadow-[0_0_28px_rgba(124,58,237,0.2)] tracking-wide">\r
                Start Migration\r
            </button>\r
        </div>\r
    </nav>\r
\r
    <!-- Hero Section -->\r
    <main class="relative z-10 flex flex-col items-center justify-center text-center min-h-[100svh] px-6 pt-20">\r
        <!-- Radial shadow overlay to help text readability over canvas -->\r
        <div class="absolute inset-0 pointer-events-none z-[-1]" style="background: radial-gradient(ellipse 70% 50% at 50% 55%, rgba(5,5,16,0.6) 0%, transparent 70%);"></div>\r
\r
        <div class="relative z-1 max-w-3xl mx-auto w-full flex flex-col items-center">\r
            \r
            <div class="inline-flex items-center gap-2 px-4 py-1.5 mb-8 bg-violet-600/5 border border-violet-600/20 rounded-full text-xs font-medium tracking-[0.1em] uppercase text-violet-400 backdrop-blur-sm">\r
                <span class="w-1.5 h-1.5 rounded-full bg-violet-500 shadow-[0_0_8px_#8b5cf6] animate-pulse"></span>\r
                Now in General Availability\r
            </div>\r
            \r
            <h1 class="text-[clamp(2.4rem,6vw,4rem)] font-thin tracking-tight leading-[1.08] text-white mb-6">\r
                Migrate to the cloud<br>with <em class="not-italic bg-gradient-to-br from-violet-500 via-violet-400 to-violet-200 bg-clip-text text-transparent">confidence</em>\r
            </h1>\r
            \r
            <p class="text-sm md:text-base font-light leading-relaxed text-white/40 max-w-xl mx-auto mb-10">\r
                Automated discovery, dependency mapping, and zero-downtime migration for enterprise workloads. Move faster with less risk.\r
            </p>\r
            \r
            <div class="flex flex-wrap justify-center gap-4 mb-16 w-full">\r
                <button class="relative overflow-hidden px-8 py-3.5 rounded-xl text-sm font-medium border-none text-white tracking-wide bg-gradient-to-br from-violet-700 to-violet-500 shadow-[0_0_30px_rgba(124,58,237,0.3),0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-[0_0_40px_rgba(124,58,237,0.45),0_6px_20px_rgba(0,0,0,0.5)] transition-all hover:-translate-y-[1px] group">\r
                    <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>\r
                    Start Free Assessment\r
                </button>\r
                <button class="px-8 py-3.5 rounded-xl text-sm font-normal border border-white/10 bg-white/5 text-white/70 backdrop-blur-md hover:border-white/20 hover:text-white hover:bg-white/10 transition-all tracking-wide">\r
                    Watch Demo\r
                </button>\r
            </div>\r
            \r
            <div class="flex flex-wrap justify-center gap-8 md:gap-14 w-full">\r
                <div class="text-center">\r
                    <div class="text-2xl md:text-3xl font-thin tracking-tight bg-gradient-to-br from-violet-400 to-violet-200 bg-clip-text text-transparent">99.99%</div>\r
                    <div class="text-xs font-light text-white/30 tracking-[0.08em] uppercase mt-1.5">Uptime SLA</div>\r
                </div>\r
                <div class="text-center">\r
                    <div class="text-2xl md:text-3xl font-thin tracking-tight bg-gradient-to-br from-violet-400 to-violet-200 bg-clip-text text-transparent">8.5M</div>\r
                    <div class="text-xs font-light text-white/30 tracking-[0.08em] uppercase mt-1.5">Workloads Migrated</div>\r
                </div>\r
                <div class="text-center">\r
                    <div class="text-2xl md:text-3xl font-thin tracking-tight bg-gradient-to-br from-violet-400 to-violet-200 bg-clip-text text-transparent">75%</div>\r
                    <div class="text-xs font-light text-white/30 tracking-[0.08em] uppercase mt-1.5">Faster Migrations</div>\r
                </div>\r
                <div class="hidden sm:block text-center">\r
                    <div class="text-2xl md:text-3xl font-thin tracking-tight bg-gradient-to-br from-violet-400 to-violet-200 bg-clip-text text-transparent">500+</div>\r
                    <div class="text-xs font-light text-white/30 tracking-[0.08em] uppercase mt-1.5">Enterprise Clients</div>\r
                </div>\r
            </div>\r
\r
        </div>\r
\r
        <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 pointer-events-none">\r
            <div class="w-5 h-[30px] rounded-full border-[1.5px] border-white/40 relative">\r
                <div id="scroll-dot" class="w-[2px] h-1.5 bg-white/60 rounded-full absolute top-1.5 left-1/2 -translate-x-1/2"></div>\r
            </div>\r
            <span class="text-[0.6rem] tracking-[0.14em] uppercase text-white/40">Scroll</span>\r
        </div>\r
    </main>\r
\r
    <!-- Scroll Reveal Section (GSAP Masked Stagger) -->\r
    <section class="relative z-10 py-32 px-6 min-h-[70svh] flex items-center justify-center bg-[#050510]">\r
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-[#050510] to-[#050510] pointer-events-none z-[-1]"></div>\r
        <div class="max-w-4xl mx-auto w-full text-center">\r
            <p class="text-xs font-medium tracking-[0.15em] uppercase text-violet-500 mb-8">Intelligent Infrastructure</p>\r
            <h2 id="reveal-text" class="text-2xl md:text-5xl font-thin tracking-tight leading-[1.3] text-white/90">\r
                Discover untethered scalability. The platform built to dynamically map, migrate, and optimize your entire infrastructure without lifting a finger.\r
            </h2>\r
        </div>\r
    </section>\r
\r
    <!-- Feature Section with Premium Gradient Borders & Aura Images -->\r
    <section class="relative z-10 py-24 px-6 bg-[#050510]">\r
        <div class="max-w-[1200px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8">\r
            \r
            <!-- Card 1 -->\r
            <div class="p-[1px] rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-transparent relative group overflow-hidden">\r
                <div class="absolute inset-0 bg-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl rounded-3xl pointer-events-none"></div>\r
                <div class="bg-[#080814] rounded-[23px] h-full p-2 relative z-10 flex flex-col">\r
                    <div class="w-full h-56 md:h-72 rounded-[18px] overflow-hidden mb-6 relative">\r
                        <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/724142aa-44a6-48d3-9cf3-761e00d05b78_1600w.jpg" alt="Architecture" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out opacity-80" loading="lazy">\r
                        <div class="absolute inset-0 bg-gradient-to-t from-[#080814] to-transparent"></div>\r
                    </div>\r
                    <div class="px-6 pb-8">\r
                        <div class="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 text-white/70">\r
                            <iconify-icon icon="solar:box-minimalistic-linear" class="text-xl"></iconify-icon>\r
                        </div>\r
                        <h3 class="text-xl font-light tracking-tight text-white mb-3">Architectural Clarity</h3>\r
                        <p class="text-sm font-light text-white/40 leading-relaxed">\r
                            Automatically visualize dependencies across microservices and legacy monolithic structures before execution.\r
                        </p>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- Card 2 -->\r
            <div class="p-[1px] rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-transparent relative group overflow-hidden">\r
                <div class="absolute inset-0 bg-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl rounded-3xl pointer-events-none"></div>\r
                <div class="bg-[#080814] rounded-[23px] h-full p-2 relative z-10 flex flex-col">\r
                    <div class="w-full h-56 md:h-72 rounded-[18px] overflow-hidden mb-6 relative">\r
                        <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg" alt="Abstract" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out opacity-80" loading="lazy">\r
                        <div class="absolute inset-0 bg-gradient-to-t from-[#080814] to-transparent"></div>\r
                    </div>\r
                    <div class="px-6 pb-8">\r
                        <div class="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 text-white/70">\r
                            <iconify-icon icon="solar:graph-linear" class="text-xl"></iconify-icon>\r
                        </div>\r
                        <h3 class="text-xl font-light tracking-tight text-white mb-3">Dynamic Scaling</h3>\r
                        <p class="text-sm font-light text-white/40 leading-relaxed">\r
                            Leverage predictive models to right-size compute resources dynamically as your user traffic shifts.\r
                        </p>\r
                    </div>\r
                </div>\r
            </div>\r
\r
        </div>\r
    </section>\r
\r
    <!-- Footer Spacer -->\r
    <footer class="relative z-10 bg-[#050510] border-t border-white/5 py-10 text-center">\r
        <p class="text-xs font-light text-white/30 tracking-wide">© Strata Technologies. All rights reserved.</p>\r
    </footer>\r
\r
    <!-- Logic & Animations -->\r
    <script>\r
        // --- GSAP Animations ---\r
        gsap.registerPlugin(ScrollTrigger);\r
\r
        // Scroll Mouse Dot Animation\r
        gsap.to("#scroll-dot", {\r
            y: 8,\r
            opacity: 0.2,\r
            duration: 1.2,\r
            repeat: -1,\r
            yoyo: true,\r
            ease: "power1.inOut"\r
        });\r
\r
        // Masked Staggered Text Reveal\r
        const revealEl = document.getElementById('reveal-text');\r
        const textContent = revealEl.innerText;\r
        revealEl.innerHTML = '';\r
        \r
        // Wrap words in masked spans\r
        const words = textContent.split(' ');\r
        words.forEach(word => {\r
            const wrapper = document.createElement('span');\r
            // Using inline styles for structural mask requirements (avoids \`<style>\`)\r
            wrapper.style.display = 'inline-block';\r
            wrapper.style.overflow = 'hidden';\r
            wrapper.style.verticalAlign = 'bottom';\r
            wrapper.style.marginRight = '0.25em';\r
            wrapper.style.paddingBottom = '0.1em'; // Prevent clipping of descenders\r
            \r
            const inner = document.createElement('span');\r
            inner.className = 'reveal-word';\r
            inner.style.display = 'inline-block';\r
            inner.style.transform = 'translateY(110%)';\r
            inner.style.transformOrigin = 'top left';\r
            inner.innerText = word;\r
            \r
            wrapper.appendChild(inner);\r
            revealEl.appendChild(wrapper);\r
        });\r
\r
        // Trigger animation\r
        gsap.to('.reveal-word', {\r
            y: 0,\r
            duration: 1.2,\r
            stagger: 0.03,\r
            ease: "power4.out",\r
            scrollTrigger: {\r
                trigger: revealEl,\r
                start: "top 85%",\r
                toggleActions: "play none none reverse"\r
            }\r
        });\r
\r
\r
        // --- WebGL Background Canvas ---\r
        const canvas = document.getElementById('c');\r
        const gl = canvas.getContext('webgl', { antialias: true, alpha: false, preserveDrawingBuffer: true });\r
\r
        let W, H, dpr;\r
        function resize() {\r
            dpr = Math.min(window.devicePixelRatio, 2);\r
            W = window.innerWidth;\r
            H = window.innerHeight;\r
            canvas.width = W * dpr;\r
            canvas.height = H * dpr;\r
            gl.viewport(0, 0, canvas.width, canvas.height);\r
        }\r
        window.addEventListener('resize', resize);\r
        resize();\r
\r
        const VS = \`\r
        attribute vec2 a_pos;\r
        void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }\r
        \`;\r
\r
        const FS = \`\r
        precision highp float;\r
        uniform vec2 u_res;\r
        uniform float u_time;\r
        uniform vec2 u_mouse;\r
\r
        float hash(float n){ return fract(sin(n)*43758.5453123); }\r
        float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }\r
\r
        float noise(float x){\r
            float i = floor(x);\r
            float f = fract(x);\r
            f = f*f*(3.0-2.0*f);\r
            return mix(hash(i), hash(i+1.0), f);\r
        }\r
\r
        float fbm(float x, float octaves){\r
            float val = 0.0;\r
            float amp = 0.5;\r
            float freq = 1.0;\r
            for(int i = 0; i < 6; i++){\r
                if(float(i) >= octaves) break;\r
                val += amp * noise(x * freq);\r
                freq *= 2.17;\r
                amp *= 0.48;\r
            }\r
            return val;\r
        }\r
\r
        float meteor(vec2 uv, float t){\r
            float cycle = mod(t * 0.15, 1.0);\r
            float seed = floor(t * 0.15);\r
            float h = hash(seed * 7.31);\r
            float h2 = hash(seed * 13.17);\r
            if(h > 0.30) return 0.0;\r
            vec2 start = vec2(0.2 + h2 * 0.6, 0.7 + h * 0.25);\r
            vec2 dir = normalize(vec2(1.0, -0.6 - h * 0.3));\r
            float progress = smoothstep(0.0, 0.7, cycle);\r
            vec2 pos = start + dir * progress * 0.5;\r
            vec2 toP = uv - pos;\r
            float along = dot(toP, dir);\r
            float perp = length(toP - dir * along);\r
            float trail = smoothstep(0.0, -0.12, along) * smoothstep(-0.18, -0.04, along);\r
            float core = smoothstep(0.003, 0.0, perp) * trail;\r
            float glow = smoothstep(0.012, 0.0, perp) * trail * 0.3;\r
            float fade = smoothstep(0.0, 0.1, cycle) * smoothstep(0.8, 0.55, cycle);\r
            return (core + glow) * fade;\r
        }\r
\r
        float stars(vec2 uv, float density){\r
            vec2 cell = floor(uv * density);\r
            vec2 sub = fract(uv * density);\r
            float h = hash2(cell);\r
            float brightness = step(0.975, h);\r
            float size = 0.025 + h * 0.045;\r
            float d = length(sub - vec2(hash2(cell + 100.0), hash2(cell + 200.0)));\r
            float star = brightness * smoothstep(size, 0.0, d);\r
            star *= 0.5 + 0.5 * sin(u_time * (1.0 + h * 3.0) + h * 6.28);\r
            return star;\r
        }\r
\r
        void main(){\r
            vec2 uv = gl_FragCoord.xy / u_res;\r
            float aspect = u_res.x / u_res.y;\r
\r
            vec2 mouse = u_mouse * 2.0 - 1.0;\r
\r
            vec3 skyTop    = vec3(0.015, 0.012, 0.045);\r
            vec3 skyMid    = vec3(0.035, 0.025, 0.085);\r
            vec3 skyBottom = vec3(0.065, 0.045, 0.14);\r
\r
            float skyGrad = uv.y;\r
            vec3 col = mix(skyBottom, skyMid, smoothstep(0.3, 0.6, skyGrad));\r
            col = mix(col, skyTop, smoothstep(0.6, 1.0, skyGrad));\r
\r
            float horizonY = 0.35;\r
            float horizonGlow = exp(-pow((uv.y - horizonY) * 3.8, 2.0));\r
            col += vec3(0.15, 0.07, 0.26) * horizonGlow * 0.8;\r
\r
            float centerGlow = exp(-pow((uv.x - 0.5) * 1.5, 2.0)) * exp(-pow((uv.y - horizonY) * 4.0, 2.0));\r
            col += vec3(0.14, 0.10, 0.24) * centerGlow * 0.6;\r
\r
            float starField = stars(uv * vec2(aspect, 1.0), 60.0)\r
                            + stars(uv * vec2(aspect, 1.0) + 500.0, 100.0) * 0.7\r
                            + stars(uv * vec2(aspect, 1.0) + 900.0, 160.0) * 0.4;\r
\r
            float starMask = 1.0;\r
            float xC, yS, prof, mTop, mtn, rDist, rGlow, rAmb;\r
            vec3 lC;\r
\r
            // Layer 0\r
            lC = vec3(0.14, 0.10, 0.24);\r
            xC = uv.x * aspect * 1.6 + u_time * 0.006 + mouse.x * 0.010;\r
            yS = mouse.y * 0.003;\r
            prof = fbm(xC, 5.0) * 0.10 + fbm(xC * 0.3 + 17.0, 3.0) * 0.07;\r
            mTop = 0.40 + prof + yS;\r
            mtn = smoothstep(mTop + 0.003, mTop - 0.001, uv.y);\r
            rDist = abs(uv.y - mTop);\r
            rGlow = smoothstep(0.012, 0.0, rDist) * 0.18;\r
            rAmb = smoothstep(0.04, 0.0, rDist) * 0.06;\r
            col = mix(col, lC, mtn);\r
            col += vec3(0.20, 0.10, 0.35) * rGlow;\r
            col += vec3(0.12, 0.06, 0.22) * rAmb;\r
            starMask *= (1.0 - mtn);\r
\r
            // Layer 1\r
            lC = vec3(0.11, 0.07, 0.19);\r
            xC = uv.x * aspect * 2.0 + u_time * 0.012 + mouse.x * 0.020;\r
            yS = mouse.y * 0.006;\r
            prof = fbm(xC, 5.0) * 0.13 + fbm(xC * 0.3 + 34.0, 3.0) * 0.091;\r
            mTop = 0.33 + prof + yS;\r
            mtn = smoothstep(mTop + 0.003, mTop - 0.001, uv.y);\r
            rDist = abs(uv.y - mTop);\r
            rGlow = smoothstep(0.012, 0.0, rDist) * 0.15;\r
            rAmb = smoothstep(0.04, 0.0, rDist) * 0.045;\r
            col = mix(col, lC, mtn);\r
            col += vec3(0.20, 0.10, 0.35) * rGlow;\r
            col += vec3(0.12, 0.06, 0.22) * rAmb;\r
            starMask *= (1.0 - mtn);\r
\r
            // Layer 2\r
            lC = vec3(0.08, 0.05, 0.14);\r
            xC = uv.x * aspect * 2.6 + u_time * 0.020 + mouse.x * 0.034;\r
            yS = mouse.y * 0.010;\r
            prof = fbm(xC, 5.0) * 0.16 + fbm(xC * 0.3 + 51.0, 3.0) * 0.112;\r
            mTop = 0.26 + prof + yS;\r
            mtn = smoothstep(mTop + 0.003, mTop - 0.001, uv.y);\r
            rDist = abs(uv.y - mTop);\r
            rGlow = smoothstep(0.012, 0.0, rDist) * 0.12;\r
            rAmb = smoothstep(0.04, 0.0, rDist) * 0.03;\r
            col = mix(col, lC, mtn);\r
            col += vec3(0.20, 0.10, 0.35) * rGlow;\r
            col += vec3(0.12, 0.06, 0.22) * rAmb;\r
            starMask *= (1.0 - mtn);\r
\r
            // Layer 3\r
            lC = vec3(0.05, 0.03, 0.09);\r
            xC = uv.x * aspect * 3.2 + u_time * 0.030 + mouse.x * 0.050;\r
            yS = mouse.y * 0.015;\r
            prof = fbm(xC, 5.0) * 0.14 + fbm(xC * 0.3 + 68.0, 3.0) * 0.098;\r
            mTop = 0.18 + prof + yS;\r
            mtn = smoothstep(mTop + 0.003, mTop - 0.001, uv.y);\r
            rDist = abs(uv.y - mTop);\r
            rGlow = smoothstep(0.012, 0.0, rDist) * 0.09;\r
            col = mix(col, lC, mtn);\r
            col += vec3(0.20, 0.10, 0.35) * rGlow;\r
            starMask *= (1.0 - mtn);\r
\r
            // Layer 4\r
            lC = vec3(0.03, 0.018, 0.055);\r
            xC = uv.x * aspect * 4.0 + u_time * 0.044 + mouse.x * 0.070;\r
            yS = mouse.y * 0.021;\r
            prof = fbm(xC, 5.0) * 0.11 + fbm(xC * 0.3 + 85.0, 3.0) * 0.077;\r
            mTop = 0.09 + prof + yS;\r
            mtn = smoothstep(mTop + 0.003, mTop - 0.001, uv.y);\r
            rDist = abs(uv.y - mTop);\r
            rGlow = smoothstep(0.012, 0.0, rDist) * 0.06;\r
            col = mix(col, lC, mtn);\r
            col += vec3(0.20, 0.10, 0.35) * rGlow;\r
            starMask *= (1.0 - mtn);\r
\r
            col += vec3(0.9, 0.8, 1.0) * starField * starMask;\r
            float met = meteor(uv * vec2(aspect, 1.0), u_time);\r
            col += vec3(0.8, 0.6, 1.0) * met * starMask;\r
\r
            float vig = 1.0 - 0.3 * pow(length((uv - 0.5) * vec2(1.1, 1.6)), 2.0);\r
            col *= vig;\r
\r
            float haze = exp(-pow((uv.y - 0.33) * 5.0, 2.0)) * 0.05;\r
            col += vec3(0.15, 0.10, 0.30) * haze;\r
\r
            col = pow(col, vec3(0.95));\r
\r
            gl_FragColor = vec4(col, 1.0);\r
        }\r
        \`;\r
\r
        function createShader(src, type) {\r
            const s = gl.createShader(type);\r
            gl.shaderSource(s, src);\r
            gl.compileShader(s);\r
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;\r
            return s;\r
        }\r
\r
        const vs = createShader(VS, gl.VERTEX_SHADER);\r
        const fs = createShader(FS, gl.FRAGMENT_SHADER);\r
        const prog = gl.createProgram();\r
        gl.attachShader(prog, vs);\r
        gl.attachShader(prog, fs);\r
        gl.linkProgram(prog);\r
        gl.useProgram(prog);\r
\r
        const quad = new Float32Array([-1,-1, 1,-1, -1,1, 1,1]);\r
        const buf = gl.createBuffer();\r
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);\r
        gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);\r
        const aPos = gl.getAttribLocation(prog, 'a_pos');\r
        gl.enableVertexAttribArray(aPos);\r
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);\r
\r
        const uRes = gl.getUniformLocation(prog, 'u_res');\r
        const uTime = gl.getUniformLocation(prog, 'u_time');\r
        const uMouse = gl.getUniformLocation(prog, 'u_mouse');\r
\r
        let mx = 0.5, my = 0.5;\r
        let smx = 0.5, smy = 0.5;\r
        document.addEventListener('mousemove', e => {\r
            mx = e.clientX / window.innerWidth;\r
            my = 1.0 - e.clientY / window.innerHeight;\r
        });\r
\r
        function frame(t) {\r
            t *= 0.001;\r
            smx += (mx - smx) * 0.04;\r
            smy += (my - smy) * 0.04;\r
\r
            gl.uniform2f(uRes, canvas.width, canvas.height);\r
            gl.uniform1f(uTime, t);\r
            gl.uniform2f(uMouse, smx, smy);\r
\r
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);\r
            requestAnimationFrame(frame);\r
        }\r
        requestAnimationFrame(frame);\r
    <\/script>\r
</body>\r
</html>`,lr=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>VALENCE CORE | Kinetic Induction</title>\r
    \r
    <!-- Fonts -->\r
    <link rel="preconnect" href="https://fonts.googleapis.com">\r
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">\r
    \r
    <!-- Tailwind CSS -->\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
\r
    <!-- Scripts -->\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
</head>\r
<body class="bg-neutral-950 text-neutral-50 h-screen w-screen overflow-hidden font-sans selection:bg-cyan-500/30 selection:text-cyan-50 flex flex-col relative antialiased">\r
\r
    <!-- Ambient WebGL Background -->\r
    <canvas id="bg-canvas" class="absolute inset-0 w-full h-full z-0 opacity-60 pointer-events-none" aria-hidden="true"></canvas>\r
\r
    <!-- Overlay Vignette for depth -->\r
    <div class="absolute inset-0 z-0 pointer-events-none" style="background: radial-gradient(circle at center, transparent 0%, rgba(10,10,10,0.8) 100%);"></div>\r
\r
    <!-- Navigation -->\r
    <nav class="absolute top-0 w-full flex justify-between items-center px-6 py-6 z-20" style="opacity: 0; transform: translateY(-20px);" id="main-nav">\r
        <div class="flex items-center gap-2">\r
            <iconify-icon icon="solar:atom-linear" class="text-cyan-500 text-xl" style="stroke-width: 1.5px;"></iconify-icon>\r
            <span class="font-medium text-sm tracking-tight text-neutral-200">VALENCE SYSTEM</span>\r
        </div>\r
        \r
        <!-- Premium Border Gradient Pill -->\r
        <div class="hidden sm:flex relative p-[1px] rounded-full overflow-hidden items-center justify-center cursor-pointer group transition-transform duration-300 hover:scale-105">\r
            <div class="absolute inset-0 bg-gradient-to-r from-cyan-500/50 via-neutral-500/10 to-transparent rounded-full group-hover:from-cyan-500/80 transition-colors duration-500"></div>\r
            <div class="relative bg-neutral-950 rounded-full px-5 py-2 flex items-center gap-2">\r
                <div class="w-1.5 h-1.5 rounded-full bg-cyan-500" style="box-shadow: 0 0 8px rgba(6, 182, 212, 0.8);"></div>\r
                <span class="text-xs font-medium tracking-wide text-neutral-300">Induction Active</span>\r
            </div>\r
        </div>\r
    </nav>\r
\r
    <!-- Main Content Stage -->\r
    <main class="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 w-full h-full max-w-4xl mx-auto">\r
        \r
        <div class="mb-8 flex flex-col items-center" id="intro-tags">\r
            <div class="font-mono font-medium text-xs tracking-[0.3em] uppercase text-cyan-500 mb-6" style="opacity: 0; transform: translateY(12px);" id="tag-text">\r
                SYS 12 // Kinetic Pulse\r
            </div>\r
            \r
            <h1 class="text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight leading-[1.1] text-neutral-50" data-split>\r
                Command the momentum.\r
            </h1>\r
            <p class="mt-6 text-sm sm:text-base text-neutral-400 max-w-md font-normal leading-relaxed" data-split>\r
                Initialize the valence induction loop. The kinetic perimeter is optimized and standing by for sequence execution.\r
            </p>\r
        </div>\r
\r
        <!-- WebGL Button Component -->\r
        <div class="mt-10 relative flex justify-center w-full" id="btn-container" style="opacity: 0; transform: scale(0.92);">\r
            <button class="relative flex items-center justify-center w-[280px] h-[96px] bg-transparent cursor-pointer rounded-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 group" id="btn" type="button" style="transition: transform .22s cubic-bezier(.34, 1.4, .5, 1);" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'" onmousedown="this.style.transform='translateY(1px) scale(.99)'" onmouseup="this.style.transform='translateY(-2px)'">\r
                <canvas id="btn-gl" aria-hidden="true" class="absolute inset-0 w-full h-full block rounded-[18px]"></canvas>\r
                <span class="relative z-10 pointer-events-none font-medium text-sm tracking-[0.3em] indent-[0.3em] text-[#e0f7f8]" style="text-shadow: 0 0 12px rgba(0, 210, 255, .6), 0 1px 4px rgba(0, 0, 0, .8);">VALENCE CORE</span>\r
            </button>\r
        </div>\r
\r
        <p class="mt-8 text-xs text-neutral-500 tracking-wide font-normal" style="opacity: 0; transform: translateY(12px);" id="note-text">\r
            Hover to trigger neural arcs, click to unleash a synchronized valence discharge.\r
        </p>\r
\r
    </main>\r
\r
    <script>\r
        // --- GSAP Animations ---\r
        document.addEventListener("DOMContentLoaded", () => {\r
            // Masked Text Splitter\r
            document.querySelectorAll('[data-split]').forEach(el => {\r
                const text = el.innerText;\r
                el.innerHTML = '';\r
                text.split(' ').forEach(word => {\r
                    if (word.trim() === '') return;\r
                    const wrapper = document.createElement('span');\r
                    wrapper.style.display = 'inline-block';\r
                    wrapper.style.overflow = 'hidden';\r
                    wrapper.style.verticalAlign = 'top';\r
                    wrapper.style.marginRight = '0.25em';\r
                    wrapper.style.paddingBottom = '0.1em';\r
\r
                    const inner = document.createElement('span');\r
                    inner.style.display = 'inline-block';\r
                    inner.style.transform = 'translateY(100%)';\r
                    inner.style.opacity = '0';\r
                    inner.className = 'mask-target';\r
                    inner.innerText = word;\r
\r
                    wrapper.appendChild(inner);\r
                    el.appendChild(wrapper);\r
                });\r
            });\r
\r
            const tl = gsap.timeline();\r
\r
            // Nav Entrance\r
            tl.to("#main-nav", { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 });\r
\r
            // Tag Entrance\r
            tl.to("#tag-text", { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6");\r
\r
            // Text Reveal\r
            tl.to(".mask-target", {\r
                y: "0%",\r
                opacity: 1,\r
                duration: 0.8,\r
                stagger: 0.04,\r
                ease: "power3.out"\r
            }, "-=0.4");\r
\r
            // Button Flicker Entrance\r
            tl.to("#btn-container", {\r
                keyframes: {\r
                    "0%":   { opacity: 0, scale: 0.92 },\r
                    "9%":   { opacity: 0.85 },\r
                    "15%":  { opacity: 0.12 },\r
                    "24%":  { opacity: 0.92 },\r
                    "31%":  { opacity: 0.35 },\r
                    "44%":  { opacity: 1, scale: 1.015 },\r
                    "100%": { opacity: 1, scale: 1 }\r
                },\r
                duration: 1.15,\r
                ease: "none"\r
            }, "-=0.2");\r
\r
            // Note Entrance\r
            tl.to("#note-text", { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.5");\r
        });\r
\r
        // --- Core WebGL Logic ---\r
        (function () {\r
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
            \r
            function compileShader(gl, type, src) {\r
                const s = gl.createShader(type);\r
                gl.shaderSource(s, src);\r
                gl.compileShader(s);\r
                if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {\r
                    console.error('shader compile failed:', gl.getShaderInfoLog(s));\r
                }\r
                return s;\r
            }\r
\r
            function createProgram(gl, vsSrc, fsSrc) {\r
                const prog = gl.createProgram();\r
                gl.attachShader(prog, compileShader(gl, gl.VERTEX_SHADER, vsSrc));\r
                gl.attachShader(prog, compileShader(gl, gl.FRAGMENT_SHADER, fsSrc));\r
                gl.linkProgram(prog);\r
                if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {\r
                    console.error('program link failed:', gl.getProgramInfoLog(prog));\r
                }\r
                return prog;\r
            }\r
\r
            const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';\r
\r
            // --- 1. Ambient Background Canvas ---\r
            function initBackgroundGL() {\r
                const canvas = document.getElementById('bg-canvas');\r
                const gl = canvas.getContext('webgl', { alpha: false, antialias: false });\r
                if (!gl) return;\r
\r
                const FS_BG = \`\r
                    precision highp float;\r
                    uniform vec2 u_res;\r
                    uniform float u_time;\r
                    \r
                    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}\r
                    float noise(vec2 p){\r
                        vec2 i=floor(p), f=fract(p);\r
                        vec2 u=f*f*(3.0-2.0*f);\r
                        return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),\r
                                   mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);\r
                    }\r
                    float fbm(vec2 p){\r
                        float v=0.0; float a=0.5;\r
                        for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.05+vec2(9.7,3.1); a*=0.5; }\r
                        return v;\r
                    }\r
                    void main(){\r
                        vec2 uv = gl_FragCoord.xy / u_res.y;\r
                        float t = u_time * 0.1;\r
                        \r
                        float n1 = fbm(uv * 1.5 + vec2(t * 0.2, t * 0.1));\r
                        float n2 = fbm(uv * 2.0 - vec2(t * 0.15, -t * 0.2) + n1);\r
                        \r
                        vec3 baseCol = vec3(0.039, 0.039, 0.039);\r
                        // Restyled to Deep Cyan Highlight\r
                        vec3 highlightCol = vec3(0.01, 0.08, 0.12);\r
                        \r
                        vec3 col = mix(baseCol, highlightCol, n2 * 0.4);\r
                        \r
                        vec2 grid = fract(uv * 20.0);\r
                        float line = smoothstep(0.95, 1.0, max(grid.x, grid.y));\r
                        col += vec3(0.015) * line * (1.0 - n1);\r
                        \r
                        gl_FragColor = vec4(col, 1.0);\r
                    }\r
                \`;\r
\r
                const prog = createProgram(gl, VS, FS_BG);\r
                gl.useProgram(prog);\r
\r
                const buf = gl.createBuffer();\r
                gl.bindBuffer(gl.ARRAY_BUFFER, buf);\r
                gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);\r
                const locP = gl.getAttribLocation(prog, 'p');\r
                gl.enableVertexAttribArray(locP);\r
                gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);\r
\r
                const uRes = gl.getUniformLocation(prog, 'u_res');\r
                const uTime = gl.getUniformLocation(prog, 'u_time');\r
\r
                function resize() {\r
                    const dpr = Math.min(window.devicePixelRatio || 1, 2);\r
                    const w = Math.round(canvas.clientWidth * dpr);\r
                    const h = Math.round(canvas.clientHeight * dpr);\r
                    if (canvas.width !== w || canvas.height !== h) {\r
                        canvas.width = w; canvas.height = h;\r
                        gl.viewport(0, 0, w, h);\r
                    }\r
                }\r
                window.addEventListener('resize', resize);\r
                resize();\r
\r
                function render(now) {\r
                    resize();\r
                    gl.uniform2f(uRes, canvas.width, canvas.height);\r
                    gl.uniform1f(uTime, reduced ? 0 : now / 1000);\r
                    gl.drawArrays(gl.TRIANGLES, 0, 3);\r
                    requestAnimationFrame(render);\r
                }\r
                requestAnimationFrame(render);\r
            }\r
\r
            // --- 2. Button WebGL (Remixed to Electric Cyan & Emerald) ---\r
            function initButtonGL() {\r
                const btn = document.getElementById('btn');\r
                const canvas = document.getElementById('btn-gl');\r
                const gl = canvas.getContext('webgl', { alpha: false, antialias: true });\r
                if (!gl) { \r
                    btn.style.background = '#062630';\r
                    btn.style.boxShadow = '0 0 0 2px #00f2fe, 0 0 24px rgba(0, 242, 254, .5)';\r
                    return; \r
                }\r
\r
                const FS_BTN = [\r
                    'precision highp float;',\r
                    'uniform vec2 u_res;',\r
                    'uniform float u_time;',\r
                    'uniform float u_arcs;',\r
                    'uniform float u_flash;',\r
                    'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}',\r
                    'float noise(vec2 p){',\r
                    '  vec2 i=floor(p), f=fract(p);',\r
                    '  vec2 u=f*f*(3.0-2.0*f);',\r
                    '  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),',\r
                    '             mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);',\r
                    '}',\r
                    'float fbm(vec2 p){',\r
                    '  float v=0.0; float a=0.5;',\r
                    '  for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.05+vec2(9.7,3.1); a*=0.5; }',\r
                    '  return v;',\r
                    '}',\r
                    'float sdRBox(vec2 p, vec2 b, float r){',\r
                    '  vec2 q = abs(p) - b + r;',\r
                    '  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;',\r
                    '}',\r
                    'void main(){',\r
                    '  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;',\r
                    '  float ar = u_res.x / u_res.y;',\r
                    '  vec2 hs = vec2(ar * 0.5 - 0.2, 0.5 - 0.2);',\r
                    '  float d = sdRBox(p, hs, 0.14);',\r
                    '  float t = u_time;',\r
                    '  float hover = clamp(u_arcs / 6.0, 0.0, 1.0);',\r
                    '  vec3 col = vec3(0.039, 0.039, 0.039);',\r
                    '  float plate = 1.0 - smoothstep(-0.004, 0.004, d);',\r
                    '  vec3 plateCol = vec3(0.04, 0.05, 0.055);',\r
                    '  plateCol += vec3(0.014, 0.022, 0.035) * fbm(p * 9.0);',\r
                    '  plateCol += vec3(0.0, 0.25, 0.3) * exp(d * 9.0) * (0.25 + hover * 0.6);',\r
                    '  col = mix(col, plateCol, plate);',\r
                    '  col *= 1.0 + 0.5 * exp(-max(d, 0.0) * 16.0) * (1.0 - plate);',\r
                    '  float a = atan(p.y, p.x);',\r
                    '  vec3 arcCol = vec3(0.0);',\r
                    '  for (int i = 0; i < 6; i++) {',\r
                    '    float fi = float(i);',\r
                    '    float w = clamp(u_arcs - fi, 0.0, 1.0);',\r
                    '    float n1 = fbm(vec2(a * 2.4 + fi * 11.3, t * (1.6 + fi * 0.27) + fi * 53.1));',\r
                    '    float off = (n1 - 0.5) * (0.11 + u_flash * 0.1);',\r
                    '    float seg = smoothstep(0.35, 0.75, noise(vec2(a * 1.8 + fi * 7.7, t * (0.9 + fi * 0.13) + fi * 19.0)));',\r
                    '    seg = 0.3 + 0.7 * seg;',\r
                    '    float g = 0.0042 / (abs(d + off) + 0.006);',\r
                    // Remixed with bright cyan/teal and emerald glow profile\r
                    '    arcCol += (vec3(0.0, 0.75, 0.9) * g + vec3(0.6, 1.0, 0.95) * g * g * 0.55) * w * seg;',\r
                    '  }',\r
                    '  float outerMask = 1.0 - smoothstep(0.04, 0.15, d);',\r
                    '  col += arcCol * (0.6 + 0.4 * hover) * outerMask;',\r
                    '  float ring = 0.006 / (abs(d) + 0.006);',\r
                    '  col += vec3(0.8, 0.98, 1.0) * ring * u_flash * 1.5 * outerMask;',\r
                    '  col += vec3(0.7, 0.95, 1.0) * u_flash * 0.16 * outerMask;',\r
                    '  gl_FragColor = vec4(col, 1.0);',\r
                    '}'\r
                ].join('\\n');\r
\r
                const prog = createProgram(gl, VS, FS_BTN);\r
                gl.useProgram(prog);\r
\r
                const buf = gl.createBuffer();\r
                gl.bindBuffer(gl.ARRAY_BUFFER, buf);\r
                gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);\r
                const locP = gl.getAttribLocation(prog, 'p');\r
                gl.enableVertexAttribArray(locP);\r
                gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);\r
\r
                const uRes = gl.getUniformLocation(prog, 'u_res');\r
                const uTime = gl.getUniformLocation(prog, 'u_time');\r
                const uArcs = gl.getUniformLocation(prog, 'u_arcs');\r
                const uFlash = gl.getUniformLocation(prog, 'u_flash');\r
\r
                function resize() {\r
                    const dpr = Math.min(window.devicePixelRatio || 1, 2);\r
                    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));\r
                    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));\r
                    if (canvas.width !== w || canvas.height !== h) {\r
                        canvas.width = w; canvas.height = h;\r
                        gl.viewport(0, 0, w, h);\r
                    }\r
                }\r
                window.addEventListener('resize', resize);\r
                resize();\r
\r
                let arcs = 2.4, arcsTarget = 2.4, flash = 0, crawl = 0;\r
                let last = performance.now();\r
\r
                btn.addEventListener('mouseenter', () => arcsTarget = 5.8);\r
                btn.addEventListener('mouseleave', () => arcsTarget = 2.4);\r
                btn.addEventListener('focus', () => arcsTarget = 5.8);\r
                btn.addEventListener('blur', () => arcsTarget = 2.4);\r
                btn.addEventListener('click', () => flash = 1);\r
\r
                function frame(now) {\r
                    const dt = Math.min(0.05, (now - last) / 1000);\r
                    last = now;\r
                    arcs += (arcsTarget - arcs) * Math.min(1, dt * 5);\r
                    flash *= Math.exp(-3.6 * dt);\r
                    crawl += dt * (0.6 + (arcs / 6) * 1.1 + flash * 2.0);\r
                    resize();\r
                    gl.uniform2f(uRes, canvas.width, canvas.height);\r
                    gl.uniform1f(uTime, reduced ? 3.0 : crawl);\r
                    gl.uniform1f(uArcs, arcs);\r
                    gl.uniform1f(uFlash, flash);\r
                    gl.drawArrays(gl.TRIANGLES, 0, 3);\r
                    requestAnimationFrame(frame);\r
                }\r
                requestAnimationFrame(frame);\r
            }\r
\r
            initBackgroundGL();\r
            initButtonGL();\r
        })();\r
    <\/script>\r
</body>\r
</html>`,cr=`<!doctype html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Vanguard Labs — Dimensional Architecture</title>\r
    \r
    <link rel="preconnect" href="https://fonts.googleapis.com">\r
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&display=swap" rel="stylesheet">\r
    \r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
</head>\r
<body class="bg-[#050505] text-gray-100 font-sans antialiased overflow-hidden selection:bg-cyan-500/20 selection:text-cyan-100" style="font-family: 'Inter', sans-serif;">\r
\r
    <!-- WebGL Canvas Container -->\r
    <canvas id="webgl-canvas" class="fixed inset-0 w-full h-full pointer-events-none z-[-30]"></canvas>\r
\r
    <!-- Technical Grid Overlay (Dark Mode) -->\r
    <div class="fixed inset-0 w-full h-full pointer-events-none z-[-20] opacity-[0.06]" style="background-image: repeating-linear-gradient(45deg, rgba(255,255,255,0.8) 0, rgba(255,255,255,0.8) 1px, transparent 1px, transparent 56px);"></div>\r
\r
    <!-- Cinematic Grain Overlay (Dark Mode) -->\r
    <div class="fixed inset-0 w-full h-full pointer-events-none z-[-10] mix-blend-overlay opacity-[0.15]" style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E');"></div>\r
\r
    <!-- Navigation -->\r
    <nav class="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center bg-[#050505]/40 backdrop-blur-lg border-b border-white/5 gsap-reveal">\r
        <a href="#" class="text-sm font-light tracking-wide text-gray-200 hover:text-white transition-colors duration-300 flex items-center gap-3">\r
            <span class="w-1.5 h-1.5 rounded-full bg-[#00FFCC] shadow-[0_0_12px_#00FFCC]"></span>\r
            Vanguard Labs\r
        </a>\r
        \r
        <div class="hidden md:flex gap-8 text-sm font-extralight text-gray-400">\r
            <a href="#" class="hover:text-cyan-400 transition-colors duration-300">Framework</a>\r
            <a href="#" class="hover:text-cyan-400 transition-colors duration-300">Architecture</a>\r
            <a href="#" class="hover:text-cyan-400 transition-colors duration-300">Modules</a>\r
            <a href="#" class="hover:text-cyan-400 transition-colors duration-300">Transmission</a>\r
        </div>\r
\r
        <button class="md:hidden text-gray-400 hover:text-white transition-colors" aria-label="Menu">\r
            <iconify-icon icon="solar:hamburger-menu-linear" class="text-2xl" stroke-width="1.5"></iconify-icon>\r
        </button>\r
    </nav>\r
\r
    <!-- Main Content -->\r
    <main class="relative h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 z-10 pointer-events-none">\r
        <div class="max-w-2xl pointer-events-auto">\r
            \r
            <div class="overflow-hidden mb-6 flex items-center gap-3">\r
                <span class="relative inline-flex items-center px-3 py-1.5 text-xs font-light text-cyan-300 gsap-reveal-text group z-0">\r
                    <span class="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 -z-20"></span>\r
                    <span class="absolute inset-[1px] rounded-full bg-[#0A0A0A]/90 -z-10 backdrop-blur-sm"></span>\r
                    <iconify-icon icon="solar:augmented-reality-linear" class="mr-2 text-sm" stroke-width="1.5"></iconify-icon>\r
                    Dimensional Core v4.5\r
                </span>\r
            </div>\r
            \r
            <h1 class="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-tight text-white mb-8">\r
                <span class="inline-block overflow-hidden align-top pb-1"><span class="inline-block masked-word font-semibold">Immersive</span></span>\r
                <span class="inline-block overflow-hidden align-top pb-1"><span class="inline-block masked-word font-semibold">environments,</span></span>\r
                <br class="hidden md:block">\r
                <span class="inline-block overflow-hidden align-top pb-1"><span class="inline-block masked-word font-semibold">engineered</span></span>\r
                <span class="inline-block overflow-hidden align-top pb-1"><span class="inline-block masked-word font-semibold">with</span></span>\r
                <br class="hidden md:block">\r
                <span class="inline-block overflow-hidden align-top pb-1">\r
                    <span class="inline-block masked-word text-transparent bg-clip-text font-semibold" style="background-image: linear-gradient(120deg, #F3F4F6, #9CA3AF); -webkit-background-clip: text;">absolute</span>\r
                </span>\r
                <span class="inline-block overflow-hidden align-top pb-1">\r
                    <span class="inline-block masked-word text-transparent bg-clip-text font-semibold" style="background-image: linear-gradient(120deg, #00FFCC, #7000FF); -webkit-background-clip: text;">precision.</span>\r
                </span>\r
            </h1>\r
\r
            <p class="text-sm md:text-base text-gray-400 max-w-md font-extralight leading-relaxed mb-10 gsap-reveal-text">\r
                We build boundary-pushing, physics-enabled digital topologies that merge advanced WebGL with sleek brutalism, crafting the next frontier of immersive computing.\r
            </p>\r
\r
            <div class="flex flex-col sm:flex-row gap-5 gsap-reveal-text">\r
                <a href="#" class="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#050505] bg-white rounded-full hover:bg-gray-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group shadow-[0_0_20px_rgba(255,255,255,0.15)]">\r
                    Initialize Directory\r
                    <iconify-icon icon="solar:arrow-right-linear" class="ml-2 text-lg group-hover:translate-x-1 transition-transform" stroke-width="1.5"></iconify-icon>\r
                </a>\r
                <a href="#" class="group relative inline-flex items-center justify-center px-6 py-3 text-sm font-light text-gray-300 rounded-full transition-all duration-300 hover:scale-[1.02] hover:text-white active:scale-[0.98] z-0">\r
                    <span class="absolute inset-0 rounded-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 group-hover:from-gray-700 group-hover:via-gray-600 group-hover:to-gray-800 transition-colors -z-20"></span>\r
                    <span class="absolute inset-[1px] rounded-full bg-[#050505]/80 backdrop-blur-md -z-10"></span>\r
                    Launch Environment\r
                </a>\r
            </div>\r
        </div>\r
    </main>\r
\r
    <!-- UI Controls & Indicators -->\r
    <div class="absolute bottom-0 w-full px-6 py-8 flex justify-between items-end z-10 pointer-events-none gsap-reveal">\r
        <div class="flex flex-col gap-2">\r
            <div class="text-xs text-gray-500 font-light tracking-widest uppercase">\r
                Vector // <span id="coord-display" class="text-cyan-400/80 font-medium tracking-wider">0.0000, 0.0000</span>\r
            </div>\r
            \r
            <!-- Custom Theme Toggle -->\r
            <div class="flex items-center gap-4 mt-5 pointer-events-auto group cursor-pointer" id="theme-toggle" role="switch" aria-checked="false">\r
                <span class="text-xs font-light text-gray-500 uppercase tracking-widest group-hover:text-gray-300 transition-colors">Void</span>\r
                <div class="w-10 h-5 rounded-full bg-gray-800 border border-gray-700 relative transition-all duration-300 flex items-center p-0.5 group-hover:border-gray-500 shadow-inner" id="toggle-track">\r
                    <div class="w-3.5 h-3.5 rounded-full bg-cyan-400 transform transition-transform duration-300 translate-x-0 shadow-[0_0_8px_#00FFCC]" id="toggle-thumb"></div>\r
                </div>\r
                <span class="text-xs font-light text-gray-500 uppercase tracking-widest group-hover:text-gray-300 transition-colors">Aurora</span>\r
            </div>\r
        </div>\r
\r
        <div class="flex flex-col items-center gap-4">\r
            <span class="text-xs text-gray-500 uppercase tracking-widest font-light" style="writing-mode: vertical-rl;">Descend</span>\r
            <div class="w-[1px] h-14 bg-gray-800 relative overflow-hidden">\r
                <div class="scroll-line absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent"></div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <script>\r
        // --- Dark WebGL Architecture ---\r
        const initWebGL = () => {\r
            const canvas = document.getElementById('webgl-canvas');\r
            if (!canvas) return;\r
\r
            const renderer = new THREE.WebGLRenderer({ \r
                canvas, \r
                alpha: true, \r
                antialias: false \r
            });\r
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
\r
            const scene = new THREE.Scene();\r
            const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);\r
            camera.position.z = 12;\r
\r
            const uniforms = {\r
                u_time: { value: 0 },\r
                u_resolution: { value: new THREE.Vector2() },\r
                u_color1: { value: new THREE.Color(0.0, 0.8, 0.7) }, // Cyan\r
                u_color2: { value: new THREE.Color(0.4, 0.0, 0.9) }  // Deep Purple\r
            };\r
\r
            const snoiseLogic = \`\r
                vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }\r
                float snoise(vec2 v){\r
                    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);\r
                    vec2 i  = floor(v + dot(v, C.yy) );\r
                    vec2 x0 = v -   i + dot(i, C.xx);\r
                    vec2 i1;\r
                    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);\r
                    vec4 x12 = x0.xyxy + C.xxzz;\r
                    x12.xy -= i1;\r
                    i = mod(i, 289.0);\r
                    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));\r
                    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);\r
                    m = m*m ; m = m*m ;\r
                    vec3 x = 2.0 * fract(p * C.www) - 1.0;\r
                    vec3 h = abs(x) - 0.5;\r
                    vec3 ox = floor(x + 0.5);\r
                    vec3 a0 = x - ox;\r
                    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );\r
                    vec3 g;\r
                    g.x  = a0.x  * x0.x  + h.x  * x0.y;\r
                    g.yz = a0.yz * x12.xz + h.yz * x12.yw;\r
                    return 130.0 * dot(m, g);\r
                }\r
            \`;\r
\r
            // --- Dark Background Shader Plane ---\r
            const bgMaterial = new THREE.ShaderMaterial({\r
                vertexShader: \`void main() { gl_Position = vec4(position, 1.0); }\`,\r
                fragmentShader: \`\r
                    uniform float u_time;\r
                    uniform vec2 u_resolution;\r
                    uniform vec3 u_color1;\r
                    uniform vec3 u_color2;\r
                    \${snoiseLogic}\r
                    void main() {\r
                        vec2 uv = gl_FragCoord.xy / u_resolution.xy;\r
                        uv.x *= u_resolution.x / u_resolution.y;\r
\r
                        vec3 baseColor = vec3(0.02, 0.02, 0.03);\r
                        vec2 st = uv * 0.5;\r
                        st += vec2(snoise(st + u_time * 0.04), snoise(st - u_time * 0.04)) * 0.4;\r
\r
                        float beam = smoothstep(0.2, 0.9, snoise(vec2(st.x + st.y * 2.0 - u_time * 0.1, u_time * 0.03)));\r
                        vec3 glow = mix(u_color1, u_color2, snoise(uv * 2.0 + u_time * 0.15) * 0.5 + 0.5);\r
\r
                        float dist = distance(gl_FragCoord.xy / u_resolution.xy, vec2(0.5));\r
                        float vignette = smoothstep(1.5, 0.1, dist);\r
                        \r
                        vec3 edgeColor = vec3(0.01, 0.01, 0.015);\r
                        vec3 colorGlow = mix(baseColor, glow, beam * 0.6);\r
\r
                        gl_FragColor = vec4(mix(edgeColor, colorGlow, vignette), 1.0);\r
                    }\r
                \`,\r
                uniforms,\r
                depthWrite: false,\r
                depthTest: false\r
            });\r
\r
            const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMaterial);\r
            bgMesh.position.z = -15;\r
            scene.add(bgMesh);\r
\r
            // --- Dark Glass Sphere Shader ---\r
            const glassMaterial = new THREE.ShaderMaterial({\r
                vertexShader: \`\r
                    varying vec3 vNormal;\r
                    void main() {\r
                        vNormal = normalize(normalMatrix * normal);\r
                        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\r
                    }\r
                \`,\r
                fragmentShader: \`\r
                    uniform float u_time;\r
                    uniform vec2 u_resolution;\r
                    uniform vec3 u_color1;\r
                    uniform vec3 u_color2;\r
                    varying vec3 vNormal;\r
                    \${snoiseLogic}\r
                    void main() {\r
                        vec2 uv = gl_FragCoord.xy / u_resolution.xy;\r
                        uv += vNormal.xy * 0.2; \r
                        uv.x *= u_resolution.x / u_resolution.y;\r
\r
                        vec3 baseColor = vec3(0.04, 0.04, 0.06);\r
                        vec2 st = uv * 0.6;\r
                        st += vec2(snoise(st + u_time * 0.06), snoise(st - u_time * 0.06)) * 0.35;\r
\r
                        float beam = smoothstep(0.1, 0.9, snoise(vec2(st.x + st.y * 1.8 - u_time * 0.12, u_time * 0.02)));\r
                        vec3 glow = mix(u_color1, u_color2, snoise(uv * 1.8 + u_time * 0.12) * 0.5 + 0.5);\r
\r
                        float fresnel = dot(vec3(0.0, 0.0, 1.0), vNormal);\r
                        fresnel = clamp(1.0 - fresnel, 0.0, 1.0);\r
                        fresnel = pow(fresnel, 2.5);\r
\r
                        vec3 finalColor = mix(baseColor, glow, clamp((beam * 0.5) + (fresnel * 0.8), 0.0, 1.0));\r
                        gl_FragColor = vec4(finalColor, 0.95);\r
                    }\r
                \`,\r
                uniforms,\r
                transparent: true\r
            });\r
\r
            const sphereGeo = new THREE.SphereGeometry(1, 64, 64);\r
            const spheres = [];\r
\r
            // Remixed Coordinates and scales\r
            const sphereData = [\r
                { scale: 4.2, x: 6.5, y: -1.2, z: -1.5, speed: 0.002 },   \r
                { scale: 1.8, x: -6.0, y: -4.0, z: 2.5, speed: 0.004 },  \r
                { scale: 1.1, x: -4.5, y: 4.2, z: -2.0, speed: 0.005 },  \r
                { scale: 0.75, x: 3.0, y: 5.5, z: 4.0, speed: 0.008 }      \r
            ];\r
\r
            sphereData.forEach(data => {\r
                const mesh = new THREE.Mesh(sphereGeo, glassMaterial);\r
                mesh.scale.set(data.scale, data.scale, data.scale);\r
                mesh.position.set(data.x, data.y, data.z);\r
                scene.add(mesh);\r
                spheres.push({\r
                    mesh,\r
                    baseY: data.y,\r
                    speed: data.speed,\r
                    offset: Math.random() * Math.PI * 2\r
                });\r
            });\r
\r
            // --- Viewport Dynamics ---\r
            let mouseX = 0, mouseY = 0;\r
            const windowHalfX = window.innerWidth / 2;\r
            const windowHalfY = window.innerHeight / 2;\r
            const coordDisplay = document.getElementById('coord-display');\r
\r
            document.addEventListener('mousemove', (event) => {\r
                mouseX = (event.clientX - windowHalfX);\r
                mouseY = (event.clientY - windowHalfY);\r
                if(coordDisplay) {\r
                    // Updating coordinates display format\r
                    coordDisplay.innerText = \`\${(event.clientX / window.innerWidth).toFixed(4)}, \${(event.clientY / window.innerHeight).toFixed(4)}\`;\r
                }\r
            });\r
\r
            const resize = () => {\r
                const width = window.innerWidth;\r
                const height = window.innerHeight;\r
                renderer.setSize(width, height);\r
                camera.aspect = width / height;\r
                camera.updateProjectionMatrix();\r
\r
                const dist = camera.position.z - bgMesh.position.z;\r
                const vFov = camera.fov * Math.PI / 180;\r
                const planeHeight = 2 * Math.tan(vFov / 2) * dist;\r
                bgMesh.scale.set(planeHeight * camera.aspect / 2, planeHeight / 2, 1);\r
                \r
                uniforms.u_resolution.value.set(width, height);\r
            };\r
\r
            window.addEventListener('resize', resize);\r
            resize();\r
\r
            let isAurora = false;\r
            const themeToggle = document.getElementById('theme-toggle');\r
            \r
            themeToggle.addEventListener('click', () => {\r
                isAurora = !isAurora;\r
                themeToggle.setAttribute('aria-checked', isAurora.toString());\r
                const thumb = document.getElementById('toggle-thumb');\r
                \r
                if(isAurora) {\r
                    thumb.style.transform = 'translateX(20px)';\r
                    thumb.style.backgroundColor = '#FF007F'; // Neon Pink\r
                    thumb.style.boxShadow = '0 0 8px #FF007F';\r
                    gsap.to(uniforms.u_color1.value, { r: 1.0, g: 0.0, b: 0.5, duration: 1.5 });\r
                    gsap.to(uniforms.u_color2.value, { r: 1.0, g: 0.3, b: 0.0, duration: 1.5 });\r
                } else {\r
                    thumb.style.transform = 'translateX(0px)';\r
                    thumb.style.backgroundColor = '#00FFCC'; // Cyan\r
                    thumb.style.boxShadow = '0 0 8px #00FFCC';\r
                    gsap.to(uniforms.u_color1.value, { r: 0.0, g: 0.8, b: 0.7, duration: 1.5 });\r
                    gsap.to(uniforms.u_color2.value, { r: 0.4, g: 0.0, b: 0.9, duration: 1.5 });\r
                }\r
            });\r
\r
            const clock = new THREE.Clock();\r
            const animate = () => {\r
                requestAnimationFrame(animate);\r
                const time = clock.getElapsedTime();\r
                \r
                uniforms.u_time.value = time;\r
\r
                camera.position.x += (mouseX * 0.005 - camera.position.x) * 0.05;\r
                camera.position.y += (-mouseY * 0.005 - camera.position.y) * 0.05;\r
                camera.lookAt(scene.position);\r
\r
                spheres.forEach(s => {\r
                    s.mesh.position.y = s.baseY + Math.sin(time * s.speed * 120 + s.offset) * 0.5;\r
                    s.mesh.rotation.x = time * s.speed * 18;\r
                    s.mesh.rotation.y = time * s.speed * 24;\r
                });\r
\r
                renderer.render(scene, camera);\r
            };\r
\r
            animate();\r
        };\r
\r
        const initUI = () => {\r
            gsap.registerPlugin(ScrollTrigger);\r
\r
            const tl = gsap.timeline({ \r
                scrollTrigger: {\r
                    trigger: "main",\r
                    start: "top 80%",\r
                },\r
                defaults: { ease: "power3.out" } \r
            });\r
\r
            gsap.set('.gsap-reveal-text', { y: 24, opacity: 0 });\r
            gsap.set('.gsap-reveal', { opacity: 0 });\r
            gsap.set('.masked-word', { y: "110%" });\r
\r
            tl.to('.gsap-reveal', { opacity: 1, duration: 1.2, delay: 0.2 })\r
              .to('.gsap-reveal-text', { y: 0, opacity: 1, duration: 1.0, stagger: 0.12 }, "-=1.0")\r
              .to('.masked-word', { y: "0%", duration: 1.0, stagger: 0.05 }, "-=0.8");\r
\r
            gsap.to('.scroll-line', {\r
                yPercent: 150,\r
                opacity: 0,\r
                repeat: -1,\r
                duration: 2.2,\r
                ease: "power2.inOut",\r
                onRepeat: function() { gsap.set(this.targets()[0], { yPercent: -100, opacity: 1 }); }\r
            });\r
        };\r
\r
        document.addEventListener('DOMContentLoaded', () => {\r
            initWebGL();\r
            initUI();\r
        });\r
    <\/script>\r
\r
</body>\r
</html>`,dr=`<!doctype html>\r
<html lang="en"><head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Vertex 9 Global Data</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&amp;display=swap" rel="stylesheet">\r
</head>\r
<body style="font-family: 'Inter', sans-serif; background-color: #0E100F; margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 1rem;" class="antialiased selection:bg-white/20 text-white">\r
\r
    <!-- Border Gradient Wrapper -->\r
    <div class="relative w-full max-w-[1440px] p-[1px] rounded-sm" style="background: linear-gradient(145deg, rgba(200,185,160,0.2) 0%, rgba(200,185,160,0.02) 40%, rgba(255,255,255,0) 100%);">\r
        \r
        <!-- Main Container -->\r
        <div class="relative w-full bg-[#0E100F] grid grid-cols-1 lg:grid-cols-3 min-h-[90vh] lg:min-h-[850px] border overflow-hidden border-white/5">\r
            \r
            <!-- Global Subtle Grain/Texture Overlay -->\r
            <div class="absolute inset-0 pointer-events-none z-40 mix-blend-overlay opacity-30" style="background-image: repeating-linear-gradient(45deg, rgba(200,185,160,0.05) 0px, rgba(200,185,160,0.05) 1px, transparent 1px, transparent 12px);"></div>\r
\r
            <!-- Corner Accents -->\r
            <div class="absolute -top-[1px] -left-[1px] w-5 h-5 border-t border-l border-[#C8B9A0]/40 z-50 pointer-events-none"></div>\r
            <div class="absolute -top-[1px] -right-[1px] w-5 h-5 border-t border-r border-[#C8B9A0]/40 z-50 pointer-events-none"></div>\r
            <div class="absolute -bottom-[1px] -left-[1px] w-5 h-5 border-b border-l border-[#C8B9A0]/40 z-50 pointer-events-none"></div>\r
            <div class="absolute -bottom-[1px] -right-[1px] w-5 h-5 border-b border-r border-[#C8B9A0]/40 z-50 pointer-events-none"></div>\r
\r
            <!-- Panel 1: Elegant Cream -->\r
            <div class="relative p-8 lg:p-12 flex flex-col justify-between overflow-hidden" style="background-color: #F4F1EB;">\r
                <div class="relative z-10">\r
                    <h1 class="text-3xl lg:text-4xl tracking-tight font-normal uppercase text-[#1C1F1D] leading-[1.15] mask-reveal pr-4">\r
                        REDEFINING THE SCALE OF MODERN CLOUD COMPUTING\r
                    </h1>\r
                    <div class="mt-8 flex items-start gap-3 text-[#1C1F1D]/80">\r
                        <iconify-icon icon="solar:monitor-linear" style="stroke-width: 1.5;" class="text-lg mt-0.5"></iconify-icon>\r
                        <p class="text-sm font-light max-w-[240px] leading-relaxed">\r
                            A network designed to elevate your stack, offering 99.99% uptime and 24/7 unwavering security.\r
                        </p>\r
                    </div>\r
                </div>\r
                \r
                <!-- Geometric Motif Grid -->\r
                <div id="motif-container" class="grid grid-cols-4 gap-6 mt-24 text-[#C8B9A0] opacity-40">\r
                    <!-- Populated by JS -->\r
                </div>\r
            </div>\r
\r
            <!-- Panel 2: Ambient Dark Canvas -->\r
            <div class="relative min-h-[450px] lg:min-h-full border-y lg:border-y-0 lg:border-x border-[#C8B9A0]/10" style="background-color: #121413;">\r
                <!-- WebGL Canvas for flowing water/silk effect -->\r
                <div id="webgl-canvas" class="absolute inset-0 w-full h-full"></div>\r
                \r
                <!-- Inner Depth Shadows -->\r
                <div class="absolute inset-0 pointer-events-none" style="box-shadow: inset 0 0 120px rgba(14, 16, 15, 0.9);"></div>\r
                \r
                <!-- Center Emblem -->\r
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none z-20 mix-blend-plus-lighter">\r
                    <svg viewBox="0 0 100 100" class="w-28 h-28 text-[#D1C5B4] fill-current drop-shadow-[0_0_20px_rgba(200,185,160,0.15)]">\r
                        <path d="M50 5 L95 50 L50 95 L5 50 Z" fill="none" stroke="currentColor" stroke-width="2"></path>\r
                        <path d="M50 20 L80 50 L50 80 L20 50 Z" class="opacity-40"></path>\r
                        <circle cx="50" cy="50" r="6"></circle>\r
                    </svg>\r
                </div>\r
                \r
                <!-- Bottom Indicator -->\r
                <div class="absolute bottom-8 left-8 text-[#D1C5B4]/50 flex items-center gap-3 z-20">\r
                     <iconify-icon icon="solar:shield-check-line-duotone" style="stroke-width: 1.5;" class="text-base"></iconify-icon>\r
                     <span class="text-xs tracking-widest uppercase font-light">Tier-4 Datacenters</span>\r
                </div>\r
            </div>\r
\r
            <!-- Panel 3: Warm Sand -->\r
            <div class="relative p-8 lg:p-12 flex flex-col justify-between" style="background-color: #B5AFA2;">\r
                <div>\r
                    <div class="flex items-start gap-4 text-[#1C1F1D]">\r
                        <svg viewBox="0 0 100 100" class="w-8 h-8 flex-shrink-0 fill-current mt-1">\r
                            <path d="M50 5 L95 50 L50 95 L5 50 Z" fill="none" stroke="currentColor" stroke-width="4"></path>\r
                            <circle cx="50" cy="50" r="15" class="opacity-60"></circle>\r
                        </svg>\r
                        <h2 class="text-3xl lg:text-4xl tracking-tight font-normal uppercase leading-[1.15] mask-reveal">\r
                            SCALABLE SYSTEMS WITH SUB-MILLISECOND DETAIL\r
                        </h2>\r
                    </div>\r
                    <p class="mt-8 text-sm text-[#1C1F1D]/80 font-light max-w-[240px] leading-relaxed">\r
                        Every element of our 300-node clusters is crafted to process 50 petabytes without a single fault.\r
                    </p>\r
                </div>\r
                \r
                <div class="mt-24 text-[#1C1F1D]">\r
                    <p class="text-xs mb-5 font-normal uppercase tracking-widest text-[#1C1F1D]/70 flex items-center gap-2">\r
                        <iconify-icon icon="solar:database-linear" style="stroke-width: 1.5;" class="text-base"></iconify-icon>\r
                        Analytics, storage, and computing\r
                    </p>\r
                    <h3 class="text-3xl lg:text-4xl tracking-tight font-normal uppercase leading-[1.15] mask-reveal">\r
                        AN ENGINE OF GROWTH ACROSS 12 GLOBAL REGIONS\r
                    </h3>\r
                </div>\r
            </div>\r
\r
        </div>\r
    </div>\r
\r
    <script>\r
        document.addEventListener('DOMContentLoaded', () => {\r
            // 1. Generate SVG Motif Grid for Panel 1\r
            const motifContainer = document.getElementById('motif-container');\r
            const svgMarkup = \`\r
                <svg viewBox="0 0 100 100" class="w-full aspect-square fill-current">\r
                    <polygon points="50,15 65,40 90,50 65,60 50,85 35,60 10,50 35,40" />\r
                    <circle cx="50" cy="50" r="8" class="opacity-30" />\r
                </svg>\r
            \`;\r
            // Add 12 instances for a 4x3 grid look\r
            for(let i=0; i<12; i++) {\r
                motifContainer.innerHTML += svgMarkup;\r
            }\r
\r
            // 2. GSAP Masked Reveal for Elegant Typography\r
            gsap.registerPlugin(ScrollTrigger);\r
            const revealElements = document.querySelectorAll('.mask-reveal');\r
            \r
            revealElements.forEach(el => {\r
                const text = el.innerText;\r
                el.innerHTML = '';\r
                const words = text.split(' ');\r
                \r
                words.forEach(word => {\r
                    if(word.trim() === '') return;\r
                    \r
                    const outer = document.createElement('span');\r
                    outer.className = 'inline-block overflow-hidden align-bottom mr-[0.25em] pb-1';\r
                    \r
                    const inner = document.createElement('span');\r
                    inner.className = 'inline-block translate-y-[110%] will-change-transform';\r
                    inner.innerText = word;\r
                    \r
                    outer.appendChild(inner);\r
                    el.appendChild(outer);\r
                });\r
\r
                gsap.to(el.querySelectorAll('span > span'), {\r
                    y: '0%',\r
                    duration: 1.4,\r
                    ease: 'power3.out',\r
                    stagger: 0.05,\r
                    scrollTrigger: {\r
                        trigger: el,\r
                        start: 'top 95%'\r
                    }\r
                });\r
            });\r
\r
            // 3. Three.js Gentle Flowing Silk/Water Animation\r
            function initThree() {\r
                const container = document.getElementById('webgl-canvas');\r
                if(!container || typeof THREE === 'undefined') return;\r
\r
                const scene = new THREE.Scene();\r
                const camera = new THREE.PerspectiveCamera(55, container.clientWidth / container.clientHeight, 0.1, 100);\r
                camera.position.set(0, -2, 9);\r
\r
                const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });\r
                renderer.setSize(container.clientWidth, container.clientHeight);\r
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
                container.appendChild(renderer.domElement);\r
\r
                const group = new THREE.Group();\r
                scene.add(group);\r
\r
                const numLines = 60;\r
                const pointsPerLine = 100;\r
                \r
                // Elegant warm neutrals\r
                const colorStart = new THREE.Color('#D1C5B4'); \r
                const colorEnd = new THREE.Color('#7A7B76');\r
\r
                for (let i = 0; i < numLines; i++) {\r
                    const points = [];\r
                    const xPos = (i - numLines / 2) * 0.22;\r
                    for (let j = 0; j < pointsPerLine; j++) {\r
                        const yPos = (j - pointsPerLine / 2) * 0.2;\r
                        points.push(new THREE.Vector3(xPos, yPos, 0));\r
                    }\r
                    const geometry = new THREE.BufferGeometry().setFromPoints(points);\r
                    \r
                    const color = new THREE.Color().lerpColors(colorStart, colorEnd, i / numLines);\r
\r
                    const material = new THREE.LineBasicMaterial({\r
                        color: color,\r
                        transparent: true,\r
                        opacity: 0.1 + (Math.random() * 0.25),\r
                        blending: THREE.AdditiveBlending\r
                    });\r
                    \r
                    const line = new THREE.Line(geometry, material);\r
                    group.add(line);\r
                }\r
\r
                // Tilt to create a flowing plane\r
                group.rotation.x = Math.PI / 3;\r
                group.rotation.z = -Math.PI / 8;\r
\r
                const clock = new THREE.Clock();\r
\r
                function animate() {\r
                    requestAnimationFrame(animate);\r
                    const time = clock.getElapsedTime() * 0.4; // Slower, more relaxed pace\r
\r
                    group.children.forEach((line, i) => {\r
                        const positions = line.geometry.attributes.position.array;\r
                        for (let j = 0; j < pointsPerLine; j++) {\r
                            const idx = j * 3;\r
                            const x = positions[idx];\r
                            const y = positions[idx + 1];\r
                            \r
                            // Smooth, rolling, gentle waves reminiscent of water or silk\r
                            const wave1 = Math.sin(y * 1.2 + time + x * 0.8) * 0.8;\r
                            const wave2 = Math.cos(x * 1.5 - time * 0.8 + y * 0.5) * 0.6;\r
                            \r
                            positions[idx + 2] = wave1 + wave2;\r
                        }\r
                        line.geometry.attributes.position.needsUpdate = true;\r
                    });\r
\r
                    renderer.render(scene, camera);\r
                }\r
                animate();\r
\r
                window.addEventListener('resize', () => {\r
                    if(container) {\r
                        camera.aspect = container.clientWidth / container.clientHeight;\r
                        camera.updateProjectionMatrix();\r
                        renderer.setSize(container.clientWidth, container.clientHeight);\r
                    }\r
                });\r
            }\r
            \r
            initThree();\r
        });\r
    <\/script>\r
\r
</body></html>`,pr=`<!doctype html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Void Field</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <link rel="preconnect" href="https://fonts.googleapis.com">\r
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;400&display=swap" rel="stylesheet">\r
</head>\r
<body class="antialiased text-purple-200 bg-[#08030c] min-h-screen relative overflow-x-hidden flex items-center justify-center p-4 lg:p-12" style="font-family: 'Inter', sans-serif;">\r
\r
    <!-- Background decorative text -->\r
    <div class="fixed top-[-5vh] left-[-10vw] text-[40vw] font-extralight tracking-tight text-purple-400/[0.03] select-none z-0 leading-none">\r
        042\r
    </div>\r
\r
    <!-- Container Lines Directive -->\r
    <div class="relative w-full max-w-[1100px] mx-auto z-10">\r
        <!-- Infinite Container Vertical Lines -->\r
        <div class="absolute top-[-100vh] bottom-[-100vh] left-0 w-px bg-purple-400/10 hidden md:block z-0"></div>\r
        <div class="absolute top-[-100vh] bottom-[-100vh] right-0 w-px bg-purple-400/10 hidden md:block z-0"></div>\r
        \r
        <!-- Container Corner Nodes (6px square) -->\r
        <div class="absolute top-0 left-[-2.5px] w-[6px] h-[6px] bg-purple-300 border border-purple-800 z-20 hidden md:block"></div>\r
        <div class="absolute top-0 right-[-2.5px] w-[6px] h-[6px] bg-purple-300 border border-purple-800 z-20 hidden md:block"></div>\r
        <div class="absolute bottom-0 left-[-2.5px] w-[6px] h-[6px] bg-purple-300 border border-purple-800 z-20 hidden md:block"></div>\r
        <div class="absolute bottom-0 right-[-2.5px] w-[6px] h-[6px] bg-purple-300 border border-purple-800 z-20 hidden md:block"></div>\r
\r
        <!-- Thin 16px Frame Brackets -->\r
        <div class="absolute top-[-16px] left-[-16px] w-[16px] h-[16px] border-t border-l border-purple-400/30 hidden md:block z-20"></div>\r
        <div class="absolute top-[-16px] right-[-16px] w-[16px] h-[16px] border-t border-r border-purple-400/30 hidden md:block z-20"></div>\r
        <div class="absolute bottom-[-16px] left-[-16px] w-[16px] h-[16px] border-b border-l border-purple-400/30 hidden md:block z-20"></div>\r
        <div class="absolute bottom-[-16px] right-[-16px] w-[16px] h-[16px] border-b border-r border-purple-400/30 hidden md:block z-20"></div>\r
\r
        <div class="py-12 lg:py-24 flex justify-center w-full">\r
            \r
            <!-- Main Hardware Housing (2.3:1 Aspect Ratio on lg) -->\r
            <div class="relative w-full lg:aspect-[2.3/1] rounded-[3rem] bg-[#130a1c] shadow-[0_10px_40px_rgba(0,0,0,0.8),_0_20px_80px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(216,180,254,0.15)] p-3 lg:p-5 flex flex-col">\r
                \r
                <!-- Premium Gradient Bezel Edge -->\r
                <div class="absolute inset-0 rounded-[3rem] shadow-[inset_0_2px_4px_rgba(216,180,254,0.05)] pointer-events-none z-10 border border-transparent" style="background: linear-gradient(135deg, rgba(216,180,254,0.15) 0%, rgba(216,180,254,0.02) 40%, transparent 100%) border-box; -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0); -webkit-mask-composite: destination-out; mask-composite: exclude;"></div>\r
\r
                <!-- Hardware Details (Screws/Rivets top/bottom) -->\r
                <div class="absolute top-3 left-1/4 w-3 h-3 rounded-full bg-black/90 shadow-[inset_0_1px_1px_rgba(216,180,254,0.2)] z-20"></div>\r
                <div class="absolute top-3 right-1/4 w-3 h-3 rounded-full bg-black/90 shadow-[inset_0_1px_1px_rgba(216,180,254,0.2)] z-20"></div>\r
                <div class="absolute bottom-3 left-1/4 w-3 h-3 rounded-full bg-black/90 shadow-[inset_0_1px_1px_rgba(216,180,254,0.2)] z-20"></div>\r
                <div class="absolute bottom-3 right-1/4 w-3 h-3 rounded-full bg-black/90 shadow-[inset_0_1px_1px_rgba(216,180,254,0.2)] z-20"></div>\r
\r
                <!-- Inner Housing / Shadow Box -->\r
                <div class="relative rounded-[2.5rem] bg-[#0a0510] overflow-hidden shadow-[inset_0_20px_50px_rgba(0,0,0,0.9)] border border-purple-400/5 z-10 flex-grow flex flex-col" style="background-image: repeating-linear-gradient(to right, #0a0510, #0a0510 6px, #10081a 6px, #10081a 10px);">\r
                    \r
                    <!-- Screen Area -->\r
                    <div class="relative m-4 lg:m-8 rounded-xl bg-[#0a0510] shadow-[inset_0_5px_20px_rgba(0,0,0,1)] overflow-hidden flex flex-col flex-grow min-h-[400px] lg:min-h-0">\r
                        \r
                        <!-- Premium Gradient Screen Border -->\r
                        <div class="absolute inset-0 rounded-xl pointer-events-none border border-transparent z-30" style="background: linear-gradient(180deg, rgba(216,180,254,0.15) 0%, rgba(216,180,254,0.02) 25%, rgba(0,0,0,0.8) 100%) border-box; -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0); -webkit-mask-composite: destination-out; mask-composite: exclude;"></div>\r
\r
                        <!-- WebGL Dot Matrix Layer -->\r
                        <canvas id="webgl-canvas" class="absolute inset-0 w-full h-full opacity-80 mix-blend-screen pointer-events-none z-0"></canvas>\r
\r
                        <!-- Screen Horizontal Corrugation Overlay -->\r
                        <div class="absolute inset-0 pointer-events-none z-10 opacity-40" style="background-image: repeating-linear-gradient(to bottom, transparent, transparent 18px, rgba(0,0,0,0.9) 18px, rgba(0,0,0,0.9) 20px);"></div>\r
\r
                        <!-- Faint Geometric Wireframe -->\r
                        <svg class="absolute right-0 top-0 h-full w-2/3 opacity-10 pointer-events-none z-10 stroke-purple-500" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                            <path d="M400 50 L550 150 L550 350 L400 450 L250 350 L250 150 Z" stroke-width="2"></path>\r
                            <path d="M400 50 L400 250 M250 150 L400 250 M550 150 L400 250 M400 450 L400 250 M250 350 L400 250 M550 350 L400 250" stroke-width="1"></path>\r
                            <circle cx="550" cy="150" r="40" stroke-width="2"></circle>\r
                        </svg>\r
\r
                        <!-- Content Container -->\r
                        <div class="relative z-20 flex flex-col h-full text-purple-100 w-full">\r
                            \r
                            <!-- Top Section -->\r
                            <div class="flex items-center px-6 lg:px-12 py-6 border-b border-purple-400/10 bg-gradient-to-r from-transparent to-black/60">\r
                                <div class="flex items-center gap-4 border-r border-purple-400/20 pr-8">\r
                                    <iconify-icon icon="solar:arrow-right-up-linear" class="text-4xl text-purple-400" style="stroke-width: 1.5px;"></iconify-icon>\r
                                    <div class="flex items-center gap-2">\r
                                        <div class="w-1 h-6 bg-purple-400/50"></div>\r
                                        <span class="text-3xl font-extralight tracking-tight">V-72</span>\r
                                    </div>\r
                                </div>\r
                                <div class="pl-8 text-xs font-normal uppercase tracking-widest opacity-70 leading-tight">\r
                                    Void<br>Protocol\r
                                </div>\r
                            </div>\r
\r
                            <!-- Middle Section (Data Band) -->\r
                            <div class="bg-purple-500/[0.03] text-purple-100 border-b border-purple-400/10 flex flex-col lg:flex-row relative backdrop-blur-sm">\r
                                \r
                                <!-- Inner layout grid -->\r
                                <div class="grid grid-cols-1 lg:grid-cols-12 w-full">\r
                                    <!-- Column 1: Core Telemetry -->\r
                                    <div class="lg:col-span-3 px-6 lg:px-12 py-6 flex items-center border-b lg:border-b-0 lg:border-r border-purple-400/10">\r
                                        <h2 class="text-3xl lg:text-4xl font-extralight tracking-tight leading-none masked-reveal">\r
                                            Quantum<br>Metric\r
                                        </h2>\r
                                    </div>\r
\r
                                    <!-- Column 2: Date -->\r
                                    <div class="lg:col-span-3 px-6 lg:px-8 py-6 flex items-center border-b lg:border-b-0 lg:border-r border-purple-400/10">\r
                                        <div class="flex items-start gap-1">\r
                                            <span class="text-4xl lg:text-5xl font-extralight tracking-tight">NET.42</span>\r
                                            <span class="text-sm font-extralight mt-1 opacity-70">.8192</span>\r
                                        </div>\r
                                        <iconify-icon icon="solar:double-alt-arrow-right-linear" class="ml-auto text-2xl opacity-40" style="stroke-width: 1.5px;"></iconify-icon>\r
                                    </div>\r
\r
                                    <!-- Column 3: Data Uplink -->\r
                                    <div class="lg:col-span-3 px-6 lg:px-8 py-6 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-purple-400/10">\r
                                        <div class="text-4xl lg:text-5xl font-extralight tracking-tight masked-reveal">72</div>\r
                                        <div class="text-xs font-normal uppercase tracking-widest mt-1 opacity-70">Link Status</div>\r
                                    </div>\r
\r
                                    <!-- Column 4: Cycles -->\r
                                    <div class="lg:col-span-3 px-6 lg:px-8 py-6 flex flex-col justify-center relative">\r
                                        <div class="flex items-center gap-3">\r
                                            <iconify-icon icon="solar:atom-linear" class="text-2xl opacity-40" style="stroke-width: 1.5px;"></iconify-icon>\r
                                            <div class="text-4xl lg:text-5xl font-extralight tracking-tight masked-reveal">1.059</div>\r
                                        </div>\r
                                        <div class="text-xs font-normal uppercase tracking-widest mt-1 ml-9 opacity-70">Phases</div>\r
                                    </div>\r
                                </div>\r
                            </div>\r
\r
                            <!-- Bottom Section -->\r
                            <div class="flex-grow flex items-end px-6 lg:px-12 py-8 lg:py-12 bg-gradient-to-t from-black/80 to-transparent relative">\r
                                <div class="flex items-end gap-8 w-full">\r
                                    <div class="text-8xl lg:text-9xl leading-none font-extralight tracking-tight opacity-90 masked-reveal text-purple-100" style="text-shadow: 0px 0px 20px rgba(216,180,254,0.2);">\r
                                        99\r
                                    </div>\r
                                    <div class="mb-4 lg:mb-8 flex flex-col gap-2">\r
                                        <div class="text-xs font-normal uppercase tracking-widest leading-tight opacity-70">\r
                                            System<br>Override\r
                                        </div>\r
                                        <iconify-icon icon="solar:target-linear" class="text-2xl opacity-50 text-purple-200" style="stroke-width: 1.5px;"></iconify-icon>\r
                                    </div>\r
                                </div>\r
\r
                                <!-- Bottom Edge Detailing -->\r
                                <div class="absolute bottom-0 left-0 w-full h-4 flex border-t border-purple-400/10">\r
                                    <div class="w-16 h-full bg-[#0e0716] border-r border-purple-400/10 flex items-center justify-center gap-1">\r
                                        <div class="w-1 h-1 bg-purple-400/30 rounded-full"></div>\r
                                        <div class="w-1 h-1 bg-purple-400/30 rounded-full"></div>\r
                                    </div>\r
                                    <div class="w-32 h-full bg-purple-400/5 border-r border-purple-400/10"></div>\r
                                    <!-- Striped hazard area -->\r
                                    <div class="w-48 h-full border-r border-purple-400/10" style="background-image: repeating-linear-gradient(45deg, rgba(216,180,254,0.05) 0, rgba(216,180,254,0.05) 4px, transparent 4px, transparent 8px);"></div>\r
                                    <div class="w-16 h-full bg-[#0e0716] border-r border-purple-400/10 flex items-center justify-center gap-1">\r
                                        <div class="w-1 h-1 bg-purple-400/30 rounded-full"></div>\r
                                        <div class="w-1 h-1 bg-purple-400/30 rounded-full"></div>\r
                                    </div>\r
                                    <div class="flex-grow h-full bg-purple-400/[0.02]"></div>\r
                                    <div class="w-16 h-full bg-[#0e0716] border-l border-purple-400/10 flex items-center justify-center gap-1">\r
                                        <div class="w-1 h-1 bg-purple-400/30 rounded-full"></div>\r
                                        <div class="w-1 h-1 bg-purple-400/30 rounded-full"></div>\r
                                    </div>\r
                                </div>\r
                            </div>\r
\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <!-- Scripts for WebGL and GSAP -->\r
    <script>\r
        // 1. Masked Reveal via GSAP (TranslateY 100% to 0% with power4.out)\r
        document.addEventListener("DOMContentLoaded", () => {\r
            gsap.registerPlugin(ScrollTrigger);\r
\r
            const revealElements = document.querySelectorAll('.masked-reveal');\r
            \r
            revealElements.forEach(el => {\r
                const text = el.innerHTML;\r
                const words = text.split(/<br>|\\s+/).filter(w => w.trim() !== '');\r
                el.innerHTML = '';\r
                \r
                words.forEach((word) => {\r
                    const wrapper = document.createElement('span');\r
                    wrapper.className = 'inline-block overflow-hidden align-bottom pb-1 -mb-1 mr-2';\r
                    \r
                    const inner = document.createElement('span');\r
                    inner.className = 'inline-block translate-y-[100%] opacity-0';\r
                    inner.innerHTML = word;\r
                    \r
                    if(text.includes(word + '<br>')) {\r
                        wrapper.appendChild(inner);\r
                        el.appendChild(wrapper);\r
                        el.appendChild(document.createElement('br'));\r
                    } else {\r
                        wrapper.appendChild(inner);\r
                        el.appendChild(wrapper);\r
                    }\r
                });\r
\r
                gsap.to(el.querySelectorAll('span > span'), {\r
                    y: "0%",\r
                    opacity: 1,\r
                    duration: 1.2,\r
                    ease: "power4.out",\r
                    stagger: 0.1,\r
                    scrollTrigger: {\r
                        trigger: el,\r
                        start: "top 90%",\r
                    }\r
                });\r
            });\r
        });\r
\r
        // 2. WebGL Dot-Matrix Terminal Shader\r
        const canvas = document.getElementById('webgl-canvas');\r
        const gl = canvas.getContext('webgl', { alpha: true, antialias: false });\r
\r
        if (gl) {\r
            const resize = () => {\r
                canvas.width = canvas.clientWidth;\r
                canvas.height = canvas.clientHeight;\r
                gl.viewport(0, 0, canvas.width, canvas.height);\r
            };\r
            window.addEventListener('resize', resize);\r
            resize();\r
\r
            const vertexShaderSource = \`\r
                attribute vec2 position;\r
                void main() {\r
                    gl_Position = vec4(position, 0.0, 1.0);\r
                }\r
            \`;\r
\r
            const fragmentShaderSource = \`\r
                precision highp float;\r
                uniform vec2 iResolution;\r
                uniform float iTime;\r
                uniform vec2 uMouse;\r
\r
                vec2 barrel(vec2 uv, float amt) {\r
                    vec2 cc = uv - 0.5;\r
                    float r = dot(cc, cc);\r
                    return uv + cc * r * amt;\r
                }\r
\r
                float rand(vec2 co) {\r
                    return fract(sin(dot(co, vec2(12.9898,78.233))) * 43758.5453);\r
                }\r
\r
                void main() {\r
                    vec2 uv = gl_FragCoord.xy / iResolution.xy;\r
                    \r
                    // Parallax drift based on uMouse\r
                    vec2 mouseOffset = (uMouse - 0.5) * 0.05;\r
                    uv += mouseOffset;\r
\r
                    // Barrel distortion curvature\r
                    uv = barrel(uv, 0.2);\r
\r
                    // Clamp edges\r
                    if(uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {\r
                        gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);\r
                        return;\r
                    }\r
\r
                    // Dot matrix resolution\r
                    vec2 gridCount = vec2(100.0, 100.0 * (iResolution.y / iResolution.x));\r
                    vec2 gridUv = fract(uv * gridCount);\r
                    vec2 id = floor(uv * gridCount);\r
\r
                    // Radial symmetry distance\r
                    vec2 cc = id / gridCount - 0.5;\r
                    float dist = length(cc);\r
                    \r
                    // Slow breathing pulse\r
                    float pulse = sin(iTime * 1.5 - dist * 10.0) * 0.5 + 0.5;\r
\r
                    // Dot formulation\r
                    float dotSize = 0.35 * pulse;\r
                    float d = length(gridUv - 0.5);\r
                    float circle = smoothstep(dotSize, dotSize - 0.05, d);\r
\r
                    // Digital scanlines\r
                    float scanline = sin(uv.y * 800.0) * 0.03;\r
\r
                    // Randomized flicker\r
                    float flicker = rand(vec2(iTime, id.y)) > 0.98 ? 0.4 : 1.0;\r
\r
                    // Base color compilation (Tinted Monotone Purple)\r
                    vec3 col = vec3(circle * pulse * flicker);\r
                    col -= scanline;\r
                    col *= vec3(0.7, 0.3, 1.0); // Purple tint\r
                    \r
                    // Vignette edge masking\r
                    col *= smoothstep(0.8, 0.2, dist);\r
\r
                    gl_FragColor = vec4(col, 1.0);\r
                }\r
            \`;\r
\r
            const compileShader = (type, source) => {\r
                const shader = gl.createShader(type);\r
                gl.shaderSource(shader, source);\r
                gl.compileShader(shader);\r
                return shader;\r
            };\r
\r
            const vertexShader = compileShader(gl.VERTEX_SHADER, vertexShaderSource);\r
            const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);\r
\r
            const program = gl.createProgram();\r
            gl.attachShader(program, vertexShader);\r
            gl.attachShader(program, fragmentShader);\r
            gl.linkProgram(program);\r
            gl.useProgram(program);\r
\r
            const positionBuffer = gl.createBuffer();\r
            gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);\r
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([\r
                -1.0, -1.0,  1.0, -1.0, -1.0,  1.0,\r
                -1.0,  1.0,  1.0, -1.0,  1.0,  1.0\r
            ]), gl.STATIC_DRAW);\r
\r
            const positionLocation = gl.getAttribLocation(program, "position");\r
            gl.enableVertexAttribArray(positionLocation);\r
            gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);\r
\r
            const iResLoc = gl.getUniformLocation(program, "iResolution");\r
            const iTimeLoc = gl.getUniformLocation(program, "iTime");\r
            const uMouseLoc = gl.getUniformLocation(program, "uMouse");\r
\r
            // Interactive pointer drift tracking\r
            let mouseX = 0.5, mouseY = 0.5;\r
            document.addEventListener('mousemove', (e) => {\r
                mouseX = e.clientX / window.innerWidth;\r
                mouseY = 1.0 - (e.clientY / window.innerHeight);\r
            });\r
\r
            const startTime = performance.now();\r
            const render = (time) => {\r
                const elapsedTime = (time - startTime) / 1000.0;\r
                \r
                gl.uniform2f(iResLoc, canvas.width, canvas.height);\r
                gl.uniform1f(iTimeLoc, elapsedTime);\r
                gl.uniform2f(uMouseLoc, mouseX, mouseY);\r
\r
                gl.drawArrays(gl.TRIANGLES, 0, 6);\r
                requestAnimationFrame(render);\r
            };\r
            requestAnimationFrame(render);\r
        }\r
    <\/script>\r
</body>\r
</html>`,gr=`<svg viewBox="0 0 512 512" aria-hidden="true">
  <defs>
    <mask id="threeui-intro-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512">
      <rect width="512" height="512" fill="#000"/>
      <circle cx="256" cy="256" r="208" fill="#fff"/>
      <g fill="none" stroke="#000" stroke-linecap="round" stroke-width="28">
        <path d="M36 178C112 252 184 264 260 196C336 128 404 114 482 180"/>
        <path d="M36 292C112 366 184 378 260 310C336 242 404 228 482 294"/>
      </g>
    </mask>
  </defs>
  <rect width="512" height="512" fill="#f5f5f7" mask="url(#threeui-intro-cut)"/>
</svg>`,fr=`<svg width="1600" height="300" viewBox="0 0 1600 300" fill="none" xmlns="http://www.w3.org/2000/svg">
  <text x="800" y="235" text-anchor="middle" fill="#F4F4F0" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="240" font-weight="900" letter-spacing="-8">SHADERS</text>
</svg>`,v={mode:"dark",hue:0,saturation:1,brightness:1},E={"rising-diagonal":{title:"Twelve Works in Slow Orbit",headline:["TWELVE WORKS","IN SLOW ORBIT"],headlineWidths:[1846,2e3],axis:25.5,phase:93,direction:1,field:"matte",palette:["#e9e5dd","#20232a","#c25a43","#2f5b4e","#d6cfc2","#3a4763","#dda45c","#14161a","#a7b3a4","#f3f1ec","#5a6670","#8c4b3f"],ink:{dark:["#8d949c","#ffffff","#20232a"],light:["#6b7280","#111827","#e9e5dd"]},type:{font:"sans",weight:"400",headlineSize:1.15,tracking:.1},motion:{spring:!0,ease:.42}},"falling-diagonal":{title:"Signal Lost, Image Holding",headline:["SIGNAL LOST","IMAGE HOLDING"],headlineWidths:[1622,1917],axis:-25.5,phase:87,direction:-1,field:"glitch",palette:["#0b0b12","#ff2f6d","#00e6ff","#13f28a","#f2f2f8","#7a1bff","#101018","#ff7a1a","#141a2e","#e01f52","#1a1a26","#0ac2d8"],ink:{dark:["#ff2f6d","#f2f2f8","#0b0b12"],light:["#c81049","#111827","#f2f2f8"]},type:{font:"sans",weight:"700",headlineSize:1.2,tracking:0},motion:{spring:!1,ease:.12}},"horizontal-sweep":{title:"Prints from the Flat Files",headline:["PRINTS FROM","THE FLAT FILES"],headlineWidths:[1506,1917],axis:0,phase:90,direction:1,field:"riso",palette:["#e0b64a","#b1512a","#6d7638","#ecdfc2","#2f6b66","#8a3a2b","#d69b3e","#3c4630","#c06e3a","#e6d3a8","#546d76","#7a4726"],ink:{dark:["#e0b64a","#f4e9d2","#6d2a16"],light:["#8a3a2b","#2b2018","#e0b64a"]},type:{font:"oldstyle",weight:"700",headlineSize:1.2,tracking:.03},motion:{spring:!1,ease:.9}},"vertical-loop":{title:"One Wall, Twelve Plates",headline:["ONE WALL","TWELVE PLATES"],headlineWidths:[1132,1840],axis:90,phase:0,direction:-1,field:"halftone",palette:["#12110f","#f2efe8","#1c1b18","#e4e0d7","#2b2a26","#d6d1c6","#0a0a09","#faf8f3","#1f1e1a","#eae6dd","#161513","#c0402c"],ink:{dark:["#c0402c","#f2efe8","#12110f"],light:["#c0402c","#12110f","#e4e0d7"]},type:{font:"didone",weight:"400",headlineSize:1.25,tracking:.06},motion:{spring:!1,ease:.55}}},A={serif:'"Times New Roman",Times,"Liberation Serif","Nimbus Roman",serif',didone:'Didot,"Bodoni 72","Bodoni MT","Playfair Display",Georgia,serif',oldstyle:'"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif',sans:'"Helvetica Neue",Helvetica,"Inter",Arial,system-ui,sans-serif'},ur=["400","700"],_={...v,variant:"rising-diagonal"};function hr(r,e){const n=e==="light"?"#f4f7fb":"#111318",i=e==="light"?["#60a5fa","#3b82f6","#2563eb"]:["#2563eb","#1d4ed8","#1e40af"];return r.replace("<title>Uploading — glowing border microinteraction</title>","<title>Thinking — glowing border microinteraction</title>").replace("<style>",`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300&display=swap" rel="stylesheet">
<style>`).replaceAll("#1d1d1d",n).replace("var word = 'Uploading'","var word = 'Thinking'").replace(`var FONT = '300 100px -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Inter, system-ui, "Segoe UI", Roboto, sans-serif';`,`var FONT = '300 100px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';`).replace(`      if(glyphs[i].ch === 'g') doubleStoreyG(c);
      else{`,"      {").replace("grd.addColorStop(0, '#2e3242');",`grd.addColorStop(0, '${i[0]}');`).replace("grd.addColorStop(0.55, '#2b2f3c');",`grd.addColorStop(0.55, '${i[1]}');`).replace("grd.addColorStop(1, '#272c36');",`grd.addColorStop(1, '${i[2]}');`).replaceAll("rgb(83,92,135)","rgb(219,234,254)").replaceAll("rgb(97,106,150)","rgb(239,246,255)").replace("rgb(133,141,189)","rgb(255,255,255)").replace("  var CX = 1024 - 22, CY = 1024 + 11.5;   /* button centre in the source recording */",`  var SCL = 0.49;                          /* hero button -> normal button */
  var CX = (1024 - 22)/SCL, CY = (1024 + 11.5)/SCL;`).replace("    k = S*dpr/REF;","    k = S*dpr/REF*SCL;").replace("  var PW = 976, PH = 345, PR = 100;","  var PW = 1010, PH = 345, PR = 100;").replace("  var TXT_W = 778, TXT_CAP = 120, TXT_BASE = 1093;",`  var TXT_W = 450, TXT_CAP = 79, TXT_BASE = CY + 38;
  var BR_R = 13, BR_SP = 40, BR_GAP = 78;   /* braille dot radius, cell pitch, gap to label */
  var BR_W = BR_SP + 2*BR_R, BR_SHIFT = (BR_W + BR_GAP)/2;
  /* the terminal 'dots' spinner, as raised-dot masks: bit 0..2 = left column top->bottom, 3..5 = right */
  var BRAILLE = [0x0B,0x19,0x39,0x38,0x3C,0x34,0x26,0x27,0x07,0x0F];
  var BR_STEPS = 30;                        /* three full spinner cycles per lap, so the loop still joins */`).replace("  var glyphs = [], fontPx = 169, tracking = 0, textX = 0;","  var glyphs = [], fontPx = 169, tracking = 0, textX = 0, brailleX = 0;").replace("    textX = (CX + 4)*k - TXT_W*k/2 + lead;",`    textX = (CX + 4)*k - TXT_W*k/2 + lead + BR_SHIFT*k;
    brailleX = (CX + 4)*k - (BR_W + BR_GAP + TXT_W)*k/2 + BR_R*k;`).replace("  function label(c, ph){",`  /* the spinner is drawn as dots rather than braille glyphs, so it never depends
     on a system face carrying the U+28xx block */
  function braille(c, ph){
    var mask = BRAILLE[Math.floor(ph*BR_STEPS) % BRAILLE.length];
    var cy = (CY - 1.5)*k, r = BR_R*k, sp = BR_SP*k;
    for(var b=0;b<6;b++){
      var on = (mask >> b) & 1;
      c.beginPath();
      c.arc(brailleX + (b < 3 ? 0 : sp), cy + ((b % 3) - 1)*sp, on ? r : r*0.7, 0, Math.PI*2);
      c.fillStyle = on ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.16)';
      c.fill();
    }
  }

  function label(c, ph){`).replace(`    plate(ctx);
    label(ctx, ph);`,`    plate(ctx);
    braille(ctx, ph);
    label(ctx, ph);`)}function mr(r,e){return e!=="dark"?r:r.replace("from-black/10 via-black/20 to-black/10","from-white/[0.16] via-white/[0.07] to-white/[0.16]").replace("text-black/60","text-white/70").replace("text-slate-600","text-slate-200").replace('stroke="#666"','stroke="#e5e7eb"').replace("hover:bg-slate-50","hover:bg-white/10")}function vr(r,e){return e!=="light"?r:r.replaceAll("#fffa","#111a").replaceAll("#fffd","#111d").replaceAll("#fff4","#1114").replaceAll("#fff3","#1113").replaceAll("#fff2","#1112")}const xr=/function buildLabels\(\)\{[\s\S]*?\n\}\n\nfunction resize/,br=/function buildHead\(\)\{[\s\S]*?\n\}\n\nfunction buildLabels/,wr=/function lin\(x,x0,y0,x1,y1,stops\)\{[\s\S]*?\n\];\n\nfunction roundRectPath/,yr=/    \/\* film grain \*\/\n[\s\S]*?\n    x\.restore\(\);\n    front\.push\(c\);/,kr=/var t0 = performance\.now\(\), tNow = 0, playing = true;[\s\S]*?window\.__play = function\(\)\{ t0 = performance\.now\(\) - tNow\*1000; playing = true; \};/,Sr=`function buildHead(){
  headLayer = mkc(Math.max(1,W), Math.max(1,H));
  var x = headLayer.getContext('2d');
  if (x.letterSpacing !== undefined) x.letterSpacing = (HEAD_TRACK*HEAD_CAP*HEAD_SIZE*K).toFixed(2)+'px';
  if (HEAD_STYLE === 'riso'){
    var off = 0.055*HEAD_CAP*HEAD_SIZE*K;
    headPass(x, off, off, HEAD_SHADOW);
  }
  headPass(x, 0, 0, null);
  if (HEAD_STYLE === 'glitch') headGlitch(x);
}

/* one setting of the two headline lines, optionally displaced and forced to
   a single colour, so a style can stack passes into its treatment */
function headPass(x, dx, dy, tint){
  for (var i=0;i<HEAD.length;i++){
    var h = HEAD[i];
    fitText(x, h.s, SANS, HEAD_WEIGHT, HEAD_CAP*HEAD_SIZE*K, d2sx(1481) + dx,
            d2sy(HEAD_MID + (h.top - HEAD_MID)*HEAD_SIZE) + dy, h.w*HEAD_SIZE*K, tint || h.fill);
  }
}

/* the headline as a picture that lost its signal: a few rows slip sideways
   and two colour channels sit out of register behind the letterforms */
function headGlitch(x){
  var w = headLayer.width, h = headLayer.height, i;
  var snap = mkc(w,h);
  snap.getContext('2d').drawImage(headLayer,0,0);
  var r = rng(0x2E51);
  var top = d2sy(HEAD_MID) - HEAD_CAP*HEAD_SIZE*K*2.1, span = HEAD_CAP*HEAD_SIZE*K*4.2;
  for (i=0;i<7;i++){
    var sy = Math.round(top + r()*span);
    var sh = Math.round((0.03 + r()*0.11)*HEAD_CAP*HEAD_SIZE*K);
    var dx = Math.round((r()-0.5)*0.08*w);
    x.clearRect(0,sy,w,sh);
    x.drawImage(snap, 0,sy,w,sh, dx,sy,w,sh);
  }
  var ghost = function(color){
    var g = mkc(w,h), gx = g.getContext('2d');
    gx.drawImage(snap,0,0);
    gx.globalCompositeOperation = 'source-in';
    gx.fillStyle = color; gx.fillRect(0,0,w,h);
    return g;
  };
  var off = 0.05*HEAD_CAP*HEAD_SIZE*K;
  x.save();
  /* the ghosts go under the letterforms, so the headline stays readable */
  x.globalCompositeOperation = 'destination-over';
  x.globalAlpha = 0.9;
  x.drawImage(ghost(HEAD_GHOST[0]), -off, 0);
  x.drawImage(ghost(HEAD_GHOST[1]), off, 0);
  x.restore();
}

function buildLabels`,Tr=`function fill(x,style){ x.fillStyle = style; x.fillRect(0,0,TS,TS); }

function rgbOf(hex){
  var v = parseInt(hex.slice(1),16);
  return [(v>>16)&255,(v>>8)&255,v&255];
}
function mixRGB(a,b,t){
  return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];
}
function cssRGB(c){
  return 'rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';
}
function luma(c){ return (c[0]*0.299 + c[1]*0.587 + c[2]*0.114)/255; }

/* value noise on a 64x64 lattice, smoothstep-interpolated and wrapped */
function noiseField(seed){
  var g = new Float32Array(4096), r = rng(seed), i;
  for (i=0;i<4096;i++) g[i] = r();
  return function(x,y){
    var x0 = Math.floor(x), y0 = Math.floor(y);
    var fx = x - x0, fy = y - y0;
    fx = fx*fx*(3-2*fx); fy = fy*fy*(3-2*fy);
    var ra = (y0 & 63)*64, rb = ((y0+1) & 63)*64, ca = x0 & 63, cb = (x0+1) & 63;
    var a = g[ra+ca], b = g[ra+cb], c = g[rb+ca], d = g[rb+cb];
    return a + (b-a)*fx + (c-a)*fy + (a-b-c+d)*fx*fy;
  };
}
function fbm(n,x,y,oct){
  var v = 0, amp = 0.5, f = 1, tot = 0, i;
  for (i=0;i<oct;i++){ v += amp*n(x*f,y*f); tot += amp; amp *= 0.5; f *= 2; }
  return v/tot;
}
function grain(x, alpha){
  x.save();
  x.globalCompositeOperation = 'overlay';
  x.globalAlpha = alpha;
  x.fillStyle = x.createPattern(grainTile,'repeat');
  x.fillRect(0,0,TS,TS);
  x.restore();
}

/* paint a low-resolution field, then blow it up over the whole tile: smooth
   for a matte plate, nearest wherever the noise has to keep its edges */
function fieldBuffer(N, shade){
  var buf = mkc(N,N), bx = buf.getContext('2d'), d = bx.createImageData(N,N), px, py, o, c;
  for (py=0;py<N;py++){
    for (px=0;px<N;px++){
      c = shade((px+0.5)/N, (py+0.5)/N, px, py);
      o = (py*N+px)*4;
      d.data[o] = c[0]|0; d.data[o+1] = c[1]|0; d.data[o+2] = c[2]|0;
      d.data[o+3] = c.length > 3 ? c[3]|0 : 255;
    }
  }
  bx.putImageData(d,0,0);
  return buf;
}
function blowUp(x, buf, smooth, alpha){
  x.save();
  x.imageSmoothingEnabled = smooth;
  if (alpha !== undefined) x.globalAlpha = alpha;
  x.drawImage(buf, 0, 0, TS, TS);
  x.restore();
}

/* matte — a museum plate: flat colour, one slow rise of noise across it,
   and grain fine enough to read as the surface rather than as an effect */
function paintMatte(x, base, i){
  var n = noiseField(0x2C41 + i*9176);
  var hi = mixRGB(base,[255,255,255],0.13), lo = mixRGB(base,[0,0,0],0.15);
  blowUp(x, fieldBuffer(160, function(u,v){
    var s = 0.5 + (fbm(n, u*6.5, v*6.5, 5) - 0.5)*1.9 + (v - 0.5)*0.07;
    s = s < 0 ? 0 : s > 1 ? 1 : s;
    return s < 0.5 ? mixRGB(lo, base, s*2) : mixRGB(base, hi, (s-0.5)*2);
  }), true);
  grain(x, 0.1);
}

/* glitch — a plate that lost the signal: flat blocks torn out of the
   neighbouring colours, rows slipped sideways, two channels off register */
function paintGlitch(x, base, i){
  var r = rng(0x51B7 + i*30011), k;
  fill(x, cssRGB(base));
  for (k=0;k<4;k++){
    x.fillStyle = cssRGB(rgbOf(PLATES[(i + 1 + ((r()*5)|0)) % PLATES.length]));
    x.fillRect(Math.round((r()-0.2)*TS), Math.round(r()*TS),
               Math.round((0.2 + r()*0.55)*TS), Math.round((0.04 + r()*0.2)*TS));
  }
  blowUp(x, fieldBuffer(64, function(){
    var w = r() < 0.5 ? 250 : 6;
    return [w,w,w, r() < 0.2 ? 200 : 0];
  }), false, 0.5);
  /* rows slip sideways, each one wrapped so no edge is ever left empty */
  var snap = mkc(TS,TS);
  snap.getContext('2d').drawImage(x.canvas,0,0);
  for (k=0;k<11;k++){
    var y0 = Math.round(r()*TS), h = Math.round((0.01 + r()*0.06)*TS);
    var dx = Math.round((r()-0.5)*0.36*TS);
    x.clearRect(0,y0,TS,h);
    x.drawImage(snap, 0,y0,TS,h, dx,y0,TS,h);
    x.drawImage(snap, 0,y0,TS,h, dx + (dx < 0 ? TS : -TS),y0,TS,h);
  }
  var channel = function(color){
    var g = mkc(TS,TS), gx = g.getContext('2d');
    gx.drawImage(x.canvas,0,0);
    gx.globalCompositeOperation = 'multiply';
    gx.fillStyle = color; gx.fillRect(0,0,TS,TS);
    return g;
  };
  var red = channel('#ff3050'), cyan = channel('#30e0ff');
  x.save();
  x.globalCompositeOperation = 'lighter';
  x.globalAlpha = 0.3;
  x.drawImage(red, -0.022*TS, 0);
  x.drawImage(cyan, 0.022*TS, 0);
  x.restore();
  x.save();
  x.fillStyle = 'rgba(0,0,0,0.22)';
  for (k=0;k<TS;k+=4) x.fillRect(0,k,TS,1);
  x.restore();
  grain(x, 0.24);
}

/* riso — the printed plate: a lit corner and a noise field quantised to
   three tones through an ordered dither, then scanlines and heavy grain */
var BAYER = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function paintRiso(x, base, i){
  var n = noiseField(0x77A3 + i*15731), k;
  var lo = mixRGB(base,[24,14,6],0.66), hi = mixRGB(base,[255,238,196],0.5);
  var cx = 0.22 + (i % 3)*0.28, cy = 0.2 + ((i/3)|0)*0.2;
  blowUp(x, fieldBuffer(100, function(u,v,px,py){
    var d = Math.sqrt((u-cx)*(u-cx) + (v-cy)*(v-cy));
    var s = (1 - d*1.25)*0.72 + fbm(n, u*3.2, v*3.2, 3)*0.52 - 0.1;
    var band = Math.floor(s*2.4 + (BAYER[(py & 3)*4 + (px & 3)] + 0.5)/16);
    return band <= 0 ? lo : band === 1 ? base : hi;
  }), false);
  x.save();
  x.fillStyle = 'rgba(28,14,4,0.18)';
  for (k=0;k<TS;k+=6) x.fillRect(0,k,TS,2);
  x.restore();
  grain(x, 0.22);
}

/* halftone — one ink on one stock, shaded only by the size of the dots on
   a screen rotated a few degrees further for every tile */
function paintHalftone(x, base, i){
  var n = noiseField(0x3F19 + i*21467), gx, gy;
  fill(x, cssRGB(base));
  var dot = luma(base) > 0.5 ? mixRGB(base,[0,0,0],0.88) : mixRGB(base,[255,255,255],0.9);
  var pitch = TS/30, a = (17 + (i % 4)*9)*Math.PI/180;
  var ca = Math.cos(a), sa = Math.sin(a), span = Math.ceil(TS/pitch);
  x.save();
  x.fillStyle = cssRGB(dot);
  x.translate(TS/2, TS/2);
  x.rotate(a);
  for (gy=-span;gy<=span;gy++){
    for (gx=-span;gx<=span;gx++){
      var wx = gx*pitch, wy = gy*pitch;
      var u = (wx*ca - wy*sa)/TS + 0.5, v = (wx*sa + wy*ca)/TS + 0.5;
      if (u < -0.1 || u > 1.1 || v < -0.1 || v > 1.1) continue;
      var s = fbm(n, u*2.7, v*2.7, 4)*0.95 + (0.55 - v)*0.5;
      var rad = pitch*0.66*(s < 0 ? 0 : s > 1 ? 1 : s);
      if (rad < 0.4) continue;
      x.beginPath(); x.arc(wx, wy, rad, 0, Math.PI*2); x.fill();
    }
  }
  x.restore();
  grain(x, 0.12);
}

var PAINTERS = { matte: paintMatte, glitch: paintGlitch, riso: paintRiso, halftone: paintHalftone };
var ART = (function(){
  var painter = PAINTERS[FIELD] || paintMatte, list = [], i;
  for (i=0;i<PLATES.length;i++){
    list.push((function(index){
      return function(x){ painter(x, rgbOf(PLATES[index]), index); };
    })(i));
  }
  return list;
})();

function roundRectPath`,Cr=`var tNow = 0, playing = true, hovering = false, rate = 0, vel = 0, settled = false, last = performance.now();

function setHover(state){
  if (hovering === state) return;
  hovering = state; settled = false;
  /* the host cannot see the pointer arrive over this frame, so tell it — it is
     the one that will see the pointer leave again */
  if (state && window.parent !== window){
    try { window.parent.postMessage({ threeuiPointerOver: true }, '*'); } catch (error) {}
  }
}
var root = document.documentElement;
root.addEventListener('pointerenter', function(){ setHover(true); });
root.addEventListener('pointermove',  function(){ setHover(true); });
root.addEventListener('pointerdown',  function(){ setHover(true); });
root.addEventListener('pointerleave', function(){ setHover(false); });
root.addEventListener('pointercancel',function(){ setHover(false); });
window.addEventListener('blur', function(){ setHover(false); });

function frame(now){
  var dt = Math.min(0.05, Math.max(0, (now - last)/1000));
  last = now;
  if (playing){
    if (SPRING){
      vel += (((hovering ? 1 : 0) - rate)*SPRING_K - vel*SPRING_D)*dt;
      rate += vel*dt;
    } else {
      rate += ((hovering ? 1 : 0) - rate) * (1 - Math.exp(-dt/EASE));
    }
    if (Math.abs(rate) > 0.0004 || Math.abs(vel) > 0.0004){
      tNow = ((tNow + dt*rate) % DUR + DUR) % DUR;
      render(tNow); settled = false;
    } else if (!settled){
      rate = 0; vel = 0; render(tNow); settled = true;
    }
  }
  requestAnimationFrame(frame);
}

/* font family, weight, and headline size arrive live so a control tick never
   rebuilds the document and repaints the twelve tile textures */
window.addEventListener('message', function(event){
  var runtime = event.data && event.data.threeuiRuntime;
  if (!runtime) return;
  if (typeof runtime.font === 'string') SANS = runtime.font;
  if (typeof runtime.weight === 'string') HEAD_WEIGHT = runtime.weight;
  if (typeof runtime.headlineSize === 'number' && runtime.headlineSize > 0){
    HEAD_SIZE = Math.max(0.6, Math.min(1.8, runtime.headlineSize));
  }
  if (typeof runtime.hover === 'number') setHover(runtime.hover > 0);
  buildHead(); settled = false; render(tNow);
});

window.addEventListener('resize', function(){ resize(); settled = false; render(tNow); });
resize();
render(tNow);
requestAnimationFrame(frame);

window.__DUR = DUR;
window.__seek = function(t){
  tNow = ((t % DUR) + DUR) % DUR;
  playing = false;
  render(tNow);
};
window.__play = function(){ last = performance.now(); playing = true; settled = false; };`;function H(r,e,n){const i=e==="light"?"#f4f7fb":"#000000",s=e==="light"?n.ink.light:n.ink.dark,o=A[n.type.font];return r.replace("<title>New Grainient Collection Added — motion</title>",`<title>${n.title} — motion</title>`).replace("html,body{margin:0;height:100%;background:#000;overflow:hidden}",`html,body{margin:0;height:100%;background:${i};overflow:hidden}`).replace("axis: 25.5,",`axis: ${n.axis},`).replace("phase: 93",`phase: ${n.phase}`).replace("  tile: 346,            /* tile side in ring units (R = a)               */",`  tile: 346,            /* tile width in ring units (R = a)              */
  aspect: 0.75,         /* tile height / width — a 4:3 landscape crop    */`).replace("  roundRectPath(ctx, TS, TS, TS*RING.radius);","  roundRectPath(ctx, TS, TS*RING.aspect, TS*RING.aspect*RING.radius);").replace(`var CAP = 142;          /* headline cap height */
var SMALL = 22;         /* small-label cap height */`,`var HEAD_CAP = 142;     /* authored headline cap height */
var HEAD_MID = 1093;    /* authored vertical centre of the two-line block */
var HEAD_SIZE = ${n.type.headlineSize};   /* headline size multiplier */
var HEAD_WEIGHT = '${n.type.weight}'; /* headline weight */
var HEAD_TRACK = ${n.type.tracking};   /* headline tracking, in cap heights */
var HEAD_STYLE = '${n.field}';
var HEAD_SHADOW = '${s[2]}';  /* riso: the plate under the ink */
var HEAD_GHOST = ['#ff2f6d','#00e6ff'];  /* glitch: the two channel ghosts */
var PLATES = ${JSON.stringify(n.palette)};
var FIELD = '${n.field}';       /* which painter shades the plates */
var EASE = ${n.motion.ease};        /* seconds for the orbit to reach hover speed */
var SPRING = ${n.motion.spring?1:0}, SPRING_K = 26, SPRING_D = 5.7;`).replace(`var SANS = '"Helvetica Neue",Helvetica,"Inter",Arial,system-ui,sans-serif';`,`var SANS = '${o}';`).replace("{ s:'NEW GRAINIENT',    top:930,  w:1370, fill:'#d0d0d0' }",`{ s:'${n.headline[0]}', top:930,  w:${n.headlineWidths[0]}, fill:'${s[0]}' }`).replace("{ s:'COLLECTION ADDED', top:1114, w:1775, fill:'#ffffff' }",`{ s:'${n.headline[1]}', top:1114, w:${n.headlineWidths[1]}, fill:'${s[1]}' }`).replace(' * Tile artwork — eleven grainy gradient "wallpapers"'," * Tile artwork — twelve flat plates under a procedural noise field").replace(wr,Tr).replace(yr,`    /* each field painter lays its own grain, at the weight its style wants */
    front.push(c);`).replace("y.fillStyle = 'rgba(6,8,18,0.75)';","y.fillStyle = 'rgba(10,12,24,0.45)';").replace(br,Sr).replace(xr,`function buildLabels(){
  /* the launch poster's corner marks and flanking notes are dropped; the
     layer stays so the compositing order below is untouched */
  labelLayer = mkc(1,1);
}

function resize`).replace("var spin = (t/DUR)*Math.PI*2;",`var spin = (t/DUR)*Math.PI*2*${n.direction};`).replace(`ctx.fillStyle = '#000';
  ctx.fillRect(0,0,W,H);`,`ctx.fillStyle = '${i}';
  ctx.fillRect(0,0,W,H);`).replace(kr,Cr)}function Er(r,e){const n=e==="light"?"[[8, 10, 15], [40, 48, 62], [85, 96, 116]]":"[[255, 255, 255], [226, 232, 240], [191, 205, 225]]";return r.replace("<title>Epilude — Footer</title>","<title>Shaders Particle Wordmark</title>").replace("aspect-ratio: 8.541554959785524;","aspect-ratio: 5.333333333333333;").replace(/var WORDMARK =[\s\S]*?"<\/svg>";/,`var WORDMARK = ${JSON.stringify(fr)};`).replace("var PALETTE = [[255, 255, 255], [226, 232, 240], [191, 205, 225]];",`var PALETTE = ${n};`).replace("a: 0.04 + 0.95 * band * Math.pow(flake, 1.8)","a: 0.14 + 0.86 * band * Math.pow(flake, 1.8)")}function Ar(r,e){const n=e==="light"?"#f4f7fb":"#000",i=e==="light"?"#172033":"#E8EEE9",s=e==="light"?"#536076":"#c9d4cc",o=e==="light"?"#315efb":"#7080ff";return r.replace("<title>Supreme Radio — Graphic Identity</title>","<title>ThreeUI — Audio Wordmark</title>").replaceAll("supreme radio","ThreeUI").replaceAll("#EA3927",o).replaceAll("#E8EEE9",i).replaceAll("#E3EDE5",i).replaceAll("#c9d4cc",s).replaceAll("#000",n).replace("var DUR = 20;","var DUR = 4.7;")}const t={expanse:{title:"Expanse Field shader background",source:N,background:"#07080b",targets:[{selector:"#glcanvas",role:"background"}]},starfield:{title:"Imaginie star portal",source:rr,background:"#0d0a12",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#0d0a12",invertBackground:!0},targets:[{selector:"#ambient-starfield",role:"background"},{selector:"#portal-stars",role:"background"},{selector:".holo-btn",role:"button"}]},performanceGaugesTachometer:{title:"Tachometer diagnostic gauge",source:y,background:"#000000",targets:[{selector:"#gauge-tachometer",role:"visual",fit:"contain-square"}]},performanceGaugesSpeedometer:{title:"Speedometer diagnostic gauge",source:y,background:"#000000",targets:[{selector:"#gauge-speedometer",role:"visual",fit:"contain-square"}]},performanceGaugesBoost:{title:"Turbo boost diagnostic gauge",source:y,background:"#000000",targets:[{selector:"#gauge-boost",role:"visual",fit:"contain-square"}]},performanceGaugesPower:{title:"EV power diagnostic gauge",source:y,background:"#000000",targets:[{selector:"#gauge-power",role:"visual",fit:"contain-square"}]},logicCore:{title:"Logic Core isometric field",source:or,background:"#050505",targets:[{selector:"#three-canvas-container",role:"background"}]},ignition:{title:"Ignition Button shader button",source:J,background:"#f0ede7",theme:{nativeMode:"light",lightBackground:"#f0ede7",darkBackground:"#121316",invertBackground:!0},targets:[{selector:"#bg-gl",role:"background"},{selector:"#btn",role:"button"}]},induction:{title:"Induction Button kinetic button",source:lr,background:"#050505",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#050505",invertBackground:!0},targets:[{selector:"#bg-canvas",role:"background"},{selector:"#btn",role:"button"}]},aetherisLabs:{title:"Aetheris Labs plasma button",source:q,background:"#020614",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#020614",invertBackground:!0},targets:[{selector:"#bg-gl",role:"background"},{selector:"#btn",role:"button"}]},tactile:{title:"Nexus tactile fluidics button",source:nr,background:"#03090d",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#03090d",invertBackground:!0},targets:[{selector:"#bg-canvas",role:"background"},{selector:"#btn",role:"button"}]},thinking:{title:"Thinking Button canvas animation",source:ir,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},transformSource:hr,targets:[{selector:"#stage",role:"button"}]},slidingTextCta:{title:"Sliding Text CTA button",source:tr,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},floatingDotsCta:{title:"Floating Dots CTA button",source:U,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},launchButton:{title:"Gradient Launch button",source:Q,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},dotBorderButton:{title:"Dot Border button",source:W,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},transformSource:vr,targets:[{selector:".component-wrapper .btn-wrapper",role:"button",preserveTransform:!0}]},gradientCta:{title:"Gradient CTA button",source:Z,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},spinningBorderButton:{title:"Spinning Border button",source:ar,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},glassmorphismCta:{title:"Glassmorphism CTA button",source:X,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper a",role:"button",preserveTransform:!0}]},generateButton:{title:"Generate button",source:V,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper .btn-wrapper",role:"button",preserveTransform:!0}]},gradientPillButton:{title:"Gradient Pill button",source:K,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},transformSource:mr,targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},gradientBeamCta:{title:"Gradient Beam CTA button",source:$,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},threeUIIntro:{title:"ThreeUI chromatic wordmark intro",source:G,background:"#000000",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#000000",invertBackground:!0},targets:[{selector:"#stage",role:"background"}],hiddenTargets:[".sr"],introWordmark:{sceneSelector:"#comp .scene:first-child",text:"ThreeUI",fontSize:130,endTime:1.7,holdTime:1.1,logoSvg:gr}},particleWordmark:{title:"Shaders particle wordmark",source:j,background:"#0c0c0d",theme:{lightBackground:"#f4f7fb",darkBackground:"#0c0c0d"},transformSource:Er,targets:[{selector:"#storm",role:"visual",fit:"wide-wordmark"}]},audioWordmark:{title:"ThreeUI audio wordmark",source:O,background:"#000000",theme:{lightBackground:"#f4f7fb",darkBackground:"#000000"},transformSource:Ar,targets:[{selector:"#stage",role:"visual",fit:"portrait-stage",preserveTransform:!0}]},galleryHeading:{title:"Gallery Heading canvas animation",source:Y,background:"#000000",theme:{lightBackground:"#f4f7fb",darkBackground:"#000000"},transformSource:(r,e)=>H(r,e,E[_.variant]),targets:[{selector:"#stage",role:"background"}]},dimensional:{title:"Vanguard dimensional architecture",source:cr,background:"#050608",targets:[{selector:"#webgl-canvas",role:"background"}]},cloud:{title:"Strata cloud migration field",source:sr,background:"#071010",targets:[{selector:"#c",role:"background"}]},vertex9:{title:"Vertex 9 global data field",source:dr,background:"#050505",targets:[{selector:"#webgl-canvas",role:"background"}]},topology:{title:"Nexus topology field",source:er,background:"#070707",targets:[{selector:"#animationCanvas",role:"background"}]},voidField:{title:"Void Field shader background",source:pr,background:"#030305",targets:[{selector:"#webgl-canvas",role:"background"}]}};function k(r,e,n){return Math.min(n,Math.max(e,r))}function I(r,e){return r.theme?.[`${e}Background`]??r.background}function _r(r,e){const n=I(r,e),i=r.theme?.invertBackground===!0&&r.theme.nativeMode!==e,s=r.transformSource?.(r.source,e)??r.source,o=JSON.stringify(r.targets).replace(/</g,"\\u003c"),u=JSON.stringify(r.hiddenTargets??[]).replace(/</g,"\\u003c"),x=JSON.stringify(r.introWordmark??null).replace(/</g,"\\u003c"),c=JSON.stringify(e),d=i?"filter: invert(1) hue-rotate(180deg) saturate(.92) brightness(1.02) !important;":"",h=r.introWordmark?`${r.introWordmark.sceneSelector} .tx { font-size: ${r.introWordmark.fontSize}px !important; }`:"",T=`<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${n} !important; color-scheme: ${e} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-hidden] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; ${d} }
[data-threeui-role="background"][data-threeui-fit="contain-square"] { position: absolute !important; top: 50% !important; right: auto !important; bottom: auto !important; left: 50% !important; width: min(100vw, 100vh) !important; height: min(100vw, 100vh) !important; aspect-ratio: 1 / 1 !important; transform: translate(-50%, -50%) !important; }
[data-threeui-role="button"] { position: relative !important; z-index: 2 !important; opacity: 1 !important; flex: none !important; }
[data-threeui-role="button"]:not([data-threeui-preserve-transform]) { transform: none !important; }
[data-threeui-role="visual"] { position: relative !important; z-index: 1 !important; width: min(100%, 1040px) !important; max-width: 1040px !important; max-height: 100% !important; margin: auto !important; padding: 24px !important; overflow: auto !important; opacity: 1 !important; filter: none !important; }
[data-threeui-role="visual"]:not([data-threeui-preserve-transform]) { transform: none !important; }
[data-threeui-role="visual"][data-threeui-fit="contain-square"] { flex: none !important; width: min(calc(100vw - 32px), calc(100vh - 32px)) !important; max-width: none !important; height: min(calc(100vw - 32px), calc(100vh - 32px)) !important; max-height: none !important; aspect-ratio: 1 / 1 !important; padding: 0 !important; overflow: hidden !important; }
[data-threeui-role="visual"][data-threeui-fit="wide-wordmark"] { width: min(calc(100vw - 48px), 1180px) !important; max-width: calc(100vw - 48px) !important; height: auto !important; max-height: none !important; aspect-ratio: 16 / 3 !important; padding: 0 !important; overflow: hidden !important; }
[data-threeui-role="visual"][data-threeui-fit="portrait-stage"] { position: absolute !important; top: 50% !important; right: auto !important; bottom: auto !important; left: 50% !important; width: 1080px !important; max-width: none !important; height: 1350px !important; max-height: none !important; padding: 0 !important; overflow: hidden !important; transform-origin: center !important; }
${h}
</style>`,b=`<script data-threeui-focus>
(function () {
  document.documentElement.dataset.sfMode = ${c};
  var isolated = false;
  function isolate() {
    if (isolated) return;
    var specs = ${o};
    var hiddenSelectors = ${u};
    var introWordmark = ${x};
    var roots = [];
    hiddenSelectors.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (element) {
        element.setAttribute('data-threeui-hidden', '');
        element.setAttribute('aria-hidden', 'true');
        if ('inert' in element) element.inert = true;
      });
    });
    specs.forEach(function (spec) {
      var element = document.querySelector(spec.selector);
      if (!element) return;
      element.setAttribute('data-threeui-role', spec.role);
      if (spec.fit) element.setAttribute('data-threeui-fit', spec.fit);
      if (spec.preserveTransform) element.setAttribute('data-threeui-preserve-transform', '');
      if (!roots.some(function (root) { return root.contains(element); })) roots.push(element);
    });
    if (introWordmark) {
      var introScene = document.querySelector(introWordmark.sceneSelector);
      var introText = introScene && introScene.querySelector('.tx');
      var introMark = introText && introText.querySelector('.mark');
      if (introText && introMark) {
        introMark.innerHTML = introWordmark.logoSvg;
        var introCharacters = Array.from(introText.children).filter(function (element) { return element !== introMark; });
        introCharacters.forEach(function (element, index) {
          element.textContent = introWordmark.text[index] === ' ' ? ' ' : (introWordmark.text[index] || '');
          element.style.display = index < introWordmark.text.length ? 'inline-block' : 'none';
        });
      }
      var introReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var introStartedAt = performance.now();
      function renderIntroWordmark(now) {
        if (typeof window.__seek !== 'function') return;
        if (introReducedMotion) {
          window.__seek(introWordmark.endTime);
          return;
        }
        var introCycle = introWordmark.endTime + introWordmark.holdTime;
        var introTime = ((now - introStartedAt) / 1000) % introCycle;
        window.__seek(Math.min(introTime, introWordmark.endTime));
        requestAnimationFrame(renderIntroWordmark);
      }
      requestAnimationFrame(renderIntroWordmark);
    }
    if (!roots.length) return;
    isolated = true;
    roots.forEach(function (root) {
      var placeholderLink = root.matches('a[href="#"]') ? root : root.querySelector('a[href="#"]');
      if (placeholderLink) placeholderLink.addEventListener('click', function (event) { event.preventDefault(); });
      document.body.appendChild(root);
    });
    Array.from(document.body.children).forEach(function (element) {
      if (roots.indexOf(element) !== -1) return;
      element.setAttribute('data-threeui-residual', '');
      element.setAttribute('aria-hidden', 'true');
      if ('inert' in element) element.inert = true;
    });
    document.body.setAttribute('data-threeui-ready', '');
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
  }
  function scheduleIsolation() { setTimeout(isolate, 100); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleIsolation, { once: true });
  else scheduleIsolation();
  window.addEventListener('load', isolate, { once: true });
})();
<\/script>`;return s.replace(/<\/head>/i,`${T}</head>`).replace(/<\/body>/i,`${b}</body>`)}function M({definition:r,mode:e=v.mode,hue:n=v.hue,saturation:i=v.saturation,brightness:s=v.brightness,runtime:o,trackPointerHover:u,className:x,style:c}){const d=m.useRef(null),h=e==="light"?"light":"dark",T=I(r,h),b=m.useMemo(()=>_r(r,h),[r,h]),R=k(n,-180,180),L=k(i,0,2),P=k(s,.35,1.65),D=R===0&&L===1&&P===1?void 0:`hue-rotate(${R}deg) saturate(${L}) brightness(${P})`;m.useEffect(()=>{const l=d.current;if(!u||!l)return;let p=!1;const g=()=>{p&&(p=!1,l.contentWindow?.postMessage({threeuiRuntime:{hover:0}},"*"))},F=f=>{f.source===l.contentWindow&&f.data?.threeuiPointerOver&&(p=!0)},z=f=>{if(!p)return;const w=l.getBoundingClientRect();(f.clientX<w.left||f.clientX>w.right||f.clientY<w.top||f.clientY>w.bottom)&&g()};return window.addEventListener("message",F),window.addEventListener("pointermove",z,!0),l.addEventListener("pointerleave",g),document.addEventListener("mouseleave",g),window.addEventListener("blur",g),()=>{window.removeEventListener("message",F),window.removeEventListener("pointermove",z,!0),l.removeEventListener("pointerleave",g),document.removeEventListener("mouseleave",g),window.removeEventListener("blur",g)}},[u]);const C=o?JSON.stringify(o):null;return m.useEffect(()=>{const l=d.current;if(!l||!C)return;const p=()=>l.contentWindow?.postMessage({threeuiRuntime:JSON.parse(C)},"*");return p(),l.addEventListener("load",p),()=>l.removeEventListener("load",p)},[C,b]),S.jsx("iframe",{ref:d,className:x,"data-mode":h,title:r.title,srcDoc:b,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:T,filter:D,...c}})}function a(r){return function(n){return S.jsx(M,{...n,definition:r})}}const zr=a(t.expanse),Br=a(t.starfield),B={tachometer:t.performanceGaugesTachometer,speedometer:t.performanceGaugesSpeedometer,boost:t.performanceGaugesBoost,power:t.performanceGaugesPower},Mr={...v,variant:"tachometer"};function Hr({variant:r=Mr.variant,...e}){const n=B[r]??B.tachometer;return S.jsx(M,{...e,definition:n})}const Ir=a(t.logicCore),Dr=a(t.ignition),qr=a(t.induction),Or=a(t.aetherisLabs),Wr=a(t.tactile),Rr=a(t.thinking),Gr=Rr,jr=a(t.slidingTextCta),Nr=a(t.floatingDotsCta),Ur=a(t.launchButton),Yr=a(t.dotBorderButton),Vr=a(t.gradientCta),Xr=a(t.spinningBorderButton),$r=a(t.glassmorphismCta),Zr=a(t.generateButton),Kr=a(t.gradientPillButton),Jr=a(t.gradientBeamCta),Qr=a(t.threeUIIntro),rn=a(t.particleWordmark),nn=a(t.audioWordmark);function Lr({variant:r=_.variant,font:e,weight:n,headlineSize:i,...s}){const o=E[r]??E[_.variant],u=m.useMemo(()=>({...t.galleryHeading,title:`${o.title} canvas animation`,transformSource:(c,d)=>H(c,d,o)}),[o]),x=m.useMemo(()=>{const c=o.type,d=n&&ur.includes(n)?n:c.weight;return{font:(e&&A[e])??A[c.font],weight:d,headlineSize:k(i??c.headlineSize,.6,1.8)}},[o,e,i,n]);return S.jsx(M,{...s,definition:u,runtime:x,trackPointerHover:!0})}const en=Lr,tn=a(t.dimensional),an=a(t.cloud),on=a(t.vertex9),sn=a(t.topology),ln=a(t.voidField);export{nn as AudioWordmark,an as CloudField,on as DataField,tn as DimensionalField,Yr as DotBorderButton,zr as ExpanseField,Nr as FloatingDotsCta,_ as GALLERY_HEADING_DEFAULTS,A as GALLERY_HEADING_FONTS,E as GALLERY_HEADING_VARIANTS,ur as GALLERY_HEADING_WEIGHTS,Lr as GalleryHeading,Zr as GenerateButton,$r as GlassmorphismCta,Jr as GradientBeamCta,en as GradientCollection,Vr as GradientCta,Kr as GradientPillButton,Dr as IgnitionButton,qr as InductionButton,Ur as LaunchButton,Ir as LogicCoreField,v as NEUFORM_ISOLATED_DEFAULTS,Mr as PERFORMANCE_GAUGES_DEFAULTS,rn as ParticleWordmark,Hr as PerformanceGauges,Or as PlasmaButton,jr as SlidingTextCta,Xr as SpinningBorderButton,Br as StarPortal,Wr as TactileButton,Rr as ThinkingButton,Qr as ThreeUIIntro,sn as TopologyField,Gr as UploadingButton,ln as VoidField};
