import{r,j as v}from"./index-CSieyLX5.js";const E=`<html lang="en" vid="0"><head vid="1">\r
    <meta charset="UTF-8" vid="2">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0" vid="3">\r
    <title vid="4">Organic Semantic Explorer</title>\r
    <style vid="5">\r
        :root {\r
            --bg-color: #030303;\r
            --text-color: #6a6a6a;\r
            --highlight-color: #e0e0e0;\r
            --organism-core: #ffffff;\r
            --organism-outer: #808080;\r
            --font-main: 'Helvetica Neue', Helvetica, Arial, sans-serif;\r
            --font-mono: 'Courier Prime', 'Courier New', monospace;\r
        }\r
\r
        body, html {\r
            margin: 0;\r
            padding: 0;\r
            width: 100%;\r
            height: 100%;\r
            background-color: var(--bg-color);\r
            color: var(--text-color);\r
            font-family: var(--font-main);\r
            overflow: hidden;\r
            cursor: none; \r
        }\r
\r
        \r
        #bio-layer {\r
            position: absolute;\r
            top: 0;\r
            left: 0;\r
            width: 100%;\r
            height: 100%;\r
            z-index: 1;\r
            \r
            filter: url('#liquid-filter') contrast(150%) brightness(100%);\r
            opacity: 0.9;\r
            pointer-events: none;\r
        }\r
\r
        \r
        .noise-overlay {\r
            position: absolute;\r
            top: 0;\r
            left: 0;\r
            width: 100%;\r
            height: 100%;\r
            pointer-events: none;\r
            z-index: 3;\r
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E");\r
            mix-blend-mode: overlay;\r
        }\r
\r
        \r
        .interface-layer {\r
            position: relative;\r
            z-index: 2;\r
            width: 100%;\r
            height: 100%;\r
            display: grid;\r
            grid-template-rows: auto 1fr;\r
            padding: 4rem 15%;\r
            box-sizing: border-box;\r
        }\r
\r
        \r
        .query-container {\r
            margin-bottom: 4rem;\r
            position: relative;\r
        }\r
\r
        .query-label {\r
            font-family: var(--font-mono);\r
            font-size: 0.75rem;\r
            text-transform: uppercase;\r
            letter-spacing: 0.1em;\r
            color: #444;\r
            margin-bottom: 1rem;\r
            display: block;\r
        }\r
\r
        .query-input {\r
            width: 100%;\r
            background: transparent;\r
            border: none;\r
            border-bottom: 1px solid #222;\r
            color: var(--highlight-color);\r
            font-size: 1.5rem;\r
            font-weight: 300;\r
            padding: 0.5rem 0;\r
            outline: none;\r
            font-family: var(--font-main);\r
            transition: border-color 0.5s ease;\r
        }\r
\r
        .query-input:focus {\r
            border-bottom: 1px solid #555;\r
        }\r
\r
        \r
        .journal-area {\r
            position: relative;\r
            width: 100%;\r
            height: 100%;\r
            font-size: 1.5rem;\r
            line-height: 1.8;\r
            font-weight: 300;\r
            color: #333; \r
            white-space: pre-wrap;\r
            outline: none;\r
            border: none;\r
            resize: none;\r
            background: transparent;\r
            overflow-y: auto;\r
            scrollbar-width: none;\r
        }\r
        \r
        .journal-area::-webkit-scrollbar {\r
            display: none;\r
        }\r
\r
        \r
        .word {\r
            position: relative;\r
            transition: color 1s ease, text-shadow 0.5s ease;\r
            cursor: text;\r
            z-index: 2;\r
        }\r
\r
        .word.active {\r
            color: var(--highlight-color);\r
            text-shadow: 0 0 10px rgba(255,255,255,0.2);\r
        }\r
\r
        .word.connected {\r
            color: #999;\r
        }\r
\r
        \r
        #cursor-follower {\r
            position: fixed;\r
            top: 0;\r
            left: 0;\r
            width: 20px;\r
            height: 20px;\r
            border: 1px solid rgba(255,255,255,0.3);\r
            border-radius: 50%;\r
            pointer-events: none;\r
            z-index: 10;\r
            transform: translate(-50%, -50%);\r
            transition: width 0.3s ease, height 0.3s ease;\r
            mix-blend-mode: exclusion;\r
        }\r
\r
        \r
        .status-hud {\r
            position: fixed;\r
            bottom: 2rem;\r
            right: 2rem;\r
            font-family: var(--font-mono);\r
            font-size: 0.7rem;\r
            color: #333;\r
            display: flex;\r
            flex-direction: column;\r
            align-items: flex-end;\r
            gap: 0.5rem;\r
            pointer-events: none;\r
        }\r
\r
        .status-dot {\r
            display: inline-block;\r
            width: 6px;\r
            height: 6px;\r
            background-color: #333;\r
            border-radius: 50%;\r
            margin-left: 8px;\r
            animation: pulse 4s infinite;\r
        }\r
\r
        @keyframes pulse {\r
            0% { opacity: 0.2; }\r
            50% { opacity: 1; }\r
            100% { opacity: 0.2; }\r
        }\r
\r
    </style>\r
</head>\r
<body vid="6">\r
\r
    \r
    \r
    <svg style="position: absolute; width: 0; height: 0;" vid="7">\r
        <defs vid="8">\r
            <filter id="liquid-filter" vid="9">\r
                <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" vid="10"></feGaussianBlur>\r
                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" vid="11"></feColorMatrix>\r
                \r
                <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" result="noise" vid="12"></feTurbulence>\r
                <feDisplacementMap in="goo" in2="noise" scale="20" xChannelSelector="R" yChannelSelector="G" vid="13"></feDisplacementMap>\r
                <feComposite in="SourceGraphic" operator="atop" vid="14"></feComposite>\r
            </filter>\r
        </defs>\r
    </svg>\r
\r
    <div class="noise-overlay" vid="15"></div>\r
    <canvas id="bio-layer" vid="16"></canvas>\r
\r
    <div class="interface-layer" vid="17">\r
        <div class="query-container" vid="18">\r
            <span class="query-label" vid="19">Active Organism // Query</span>\r
            <input type="text" class="query-input" value="Why do patterns repeat in isolation?" placeholder="Enter a theme to explore..." vid="20">\r
        </div>\r
\r
        <div class="journal-area" id="editor" contenteditable="true" spellcheck="false" vid="21">\r
The silence in this room feels heavy, not empty. I have been thinking about the structure of fungal networks, how they don't just grow; they search. They send out filaments into the dark, gambling energy on the possibility of sustenance.\r
\r
It feels like my own thoughts are doing the same. Branching out. Retracting.\r
\r
Yesterday I felt a disconnect between my intent and my action. A gap. The koji mold doesn't have gaps; it is a continuous stream of becoming. If I could map my anxiety like a mycelial network, would it look chaotic? Or would it reveal a geometry I am too close to see?\r
\r
We speak of "finding meaning" as if it is a hidden object, but perhaps meaning is just the friction of movement. The residue of the search itself.\r
\r
I am trying to be still. To let the organism settle.\r
        </div>\r
    </div>\r
\r
    <div class="status-hud" vid="22">\r
        <span vid="23">SUBSTRATE ANALYSIS: ACTIVE</span>\r
        <span vid="24">SEMANTIC DENSITY: 0.84 <span class="status-dot" vid="25"></span></span>\r
    </div>\r
\r
    <div id="cursor-follower" vid="26"></div>\r
\r
    <script vid="27">\r
        \r
\r
        const canvas = document.getElementById('bio-layer');\r
        const ctx = canvas.getContext('2d');\r
        const editor = document.getElementById('editor');\r
        const cursorFollower = document.getElementById('cursor-follower');\r
        \r
        let width, height;\r
        let mouse = { x: -1000, y: -1000 };\r
        let lastMouse = { x: -1000, y: -1000 };\r
        \r
        \r
        const config = {\r
            particleCount: 50,\r
            baseRadius: 15,\r
            viscosity: 0.08,\r
            wanderStrength: 0.5,\r
            connectionDist: 150,\r
            repelDist: 50,\r
            textAttractionRadius: 200\r
        };\r
\r
        let particles = [];\r
        let wordCoordinates = [];\r
\r
        \r
        function resize() {\r
            width = window.innerWidth;\r
            height = window.innerHeight;\r
            canvas.width = width;\r
            canvas.height = height;\r
            scanText();\r
        }\r
        window.addEventListener('resize', resize);\r
\r
        \r
        \r
        function scanText() {\r
            \r
            \r
            \r
            \r
            const text = editor.innerText;\r
            \r
            \r
            \r
            if (editor.dataset.processed === "true") {\r
                updateWordCoords();\r
                return;\r
            }\r
\r
            const words = text.split(/(\\s+)/); \r
            editor.innerHTML = '';\r
            words.forEach(word => {\r
                const span = document.createElement('span');\r
                span.textContent = word;\r
                if (word.trim().length > 0) {\r
                    span.className = 'word';\r
                }\r
                editor.appendChild(span);\r
            });\r
            editor.dataset.processed = "true";\r
            updateWordCoords();\r
        }\r
\r
        function updateWordCoords() {\r
            wordCoordinates = [];\r
            const spans = document.querySelectorAll('.word');\r
            spans.forEach(span => {\r
                const rect = span.getBoundingClientRect();\r
                wordCoordinates.push({\r
                    x: rect.left + rect.width / 2,\r
                    y: rect.top + rect.height / 2,\r
                    w: rect.width,\r
                    element: span,\r
                    active: false\r
                });\r
            });\r
        }\r
\r
        class Particle {\r
            constructor(x, y) {\r
                this.x = x;\r
                this.y = y;\r
                this.vx = (Math.random() - 0.5) * 2;\r
                this.vy = (Math.random() - 0.5) * 2;\r
                this.radius = config.baseRadius * (0.8 + Math.random() * 0.5);\r
                this.targetX = x;\r
                this.targetY = y;\r
                this.angle = Math.random() * Math.PI * 2;\r
            }\r
\r
            update() {\r
                \r
                this.angle += (Math.random() - 0.5) * 0.2;\r
                this.vx += Math.cos(this.angle) * config.wanderStrength;\r
                this.vy += Math.sin(this.angle) * config.wanderStrength;\r
\r
                \r
                this.vx *= 0.95;\r
                this.vy *= 0.95;\r
\r
                \r
                const dx = mouse.x - this.x;\r
                const dy = mouse.y - this.y;\r
                const dist = Math.sqrt(dx * dx + dy * dy);\r
\r
                if (dist < 400) {\r
                    this.vx += dx * 0.002;\r
                    this.vy += dy * 0.002;\r
                }\r
\r
                \r
                \r
                let closestDist = Infinity;\r
                let closestWord = null;\r
\r
                wordCoordinates.forEach(word => {\r
                    \r
                    const wdx = word.x - this.x;\r
                    const wdy = word.y - this.y;\r
                    const wDist = Math.sqrt(wdx * wdx + wdy * wdy);\r
                    \r
                    if (wDist < closestDist) {\r
                        closestDist = wDist;\r
                        closestWord = word;\r
                    }\r
                });\r
\r
                if (closestWord && closestDist < config.textAttractionRadius) {\r
                    \r
                    const wdx = closestWord.x - this.x;\r
                    const wdy = closestWord.y - this.y;\r
                    this.vx += wdx * 0.01;\r
                    this.vy += wdy * 0.01;\r
                    \r
                    \r
                    if (closestDist < 30) {\r
                        if (!closestWord.active) {\r
                            closestWord.element.classList.add('active');\r
                            closestWord.active = true;\r
                        }\r
                    } else if (closestDist > 60) {\r
                         if (closestWord.active) {\r
                            closestWord.element.classList.remove('active');\r
                            closestWord.active = false;\r
                        }\r
                    }\r
                }\r
\r
                \r
                this.x += this.vx;\r
                this.y += this.vy;\r
\r
                \r
                if (this.x < 0) this.x = width;\r
                if (this.x > width) this.x = 0;\r
                if (this.y < 0) this.y = height;\r
                if (this.y > height) this.y = 0;\r
            }\r
\r
            draw() {\r
                ctx.beginPath();\r
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);\r
                \r
                \r
                \r
                ctx.fillStyle = 'rgba(200, 200, 200, 0.8)'; \r
                ctx.fill();\r
            }\r
        }\r
\r
        \r
        function init() {\r
            resize();\r
            \r
            for (let i = 0; i < config.particleCount; i++) {\r
                particles.push(new Particle(width/2 + (Math.random()-0.5)*100, height/2 + (Math.random()-0.5)*100));\r
            }\r
            scanText(); \r
        }\r
\r
        \r
        function animate() {\r
            \r
            ctx.clearRect(0, 0, width, height);\r
\r
            \r
            \r
            ctx.strokeStyle = 'rgba(120, 120, 120, 0.15)';\r
            ctx.lineWidth = 4; \r
\r
            for (let i = 0; i < particles.length; i++) {\r
                let p1 = particles[i];\r
                p1.update();\r
                p1.draw();\r
\r
                for (let j = i + 1; j < particles.length; j++) {\r
                    let p2 = particles[j];\r
                    const dx = p1.x - p2.x;\r
                    const dy = p1.y - p2.y;\r
                    const dist = Math.sqrt(dx*dx + dy*dy);\r
\r
                    if (dist < config.connectionDist) {\r
                        ctx.beginPath();\r
                        ctx.moveTo(p1.x, p1.y);\r
                        \r
                        \r
                        ctx.lineTo(p2.x, p2.y);\r
                        ctx.stroke();\r
                    }\r
                }\r
            }\r
\r
            requestAnimationFrame(animate);\r
        }\r
\r
        \r
        window.addEventListener('mousemove', e => {\r
            mouse.x = e.clientX;\r
            mouse.y = e.clientY;\r
\r
            \r
            cursorFollower.style.transform = \`translate(\${e.clientX}px, \${e.clientY}px) scale(1)\`;\r
        });\r
\r
        \r
        document.querySelector('.query-input').addEventListener('input', () => {\r
            \r
            particles.forEach(p => {\r
                p.vx += (Math.random() - 0.5) * 5;\r
                p.vy += (Math.random() - 0.5) * 5;\r
            });\r
        });\r
\r
        \r
        editor.addEventListener('input', () => {\r
             \r
             \r
             \r
        });\r
\r
        \r
        init();\r
        animate();\r
\r
        \r
        setTimeout(scanText, 100);\r
\r
    <\/script>\r
\r
</body></html>`,i={text:"Codex",mode:"dark",size:1,opacity:1};function x(e,n,t){return Math.min(t,Math.max(n,e))}function M(e){const n=e==="light",t=n?"#f4f4f2":"#030303",o=n?"#989894":"#555555",l=n?"#151515":"#e0e0e0",d=n?"rgba(28, 28, 28, 0.78)":"rgba(200, 200, 200, 0.8)",s=n?"rgba(48, 48, 46, 0.14)":"rgba(120, 120, 120, 0.15)",h=`<style data-semantic-bloom-focus>
:root {
  --bg-color: ${t};
  --text-color: ${o};
  --highlight-color: ${l};
  --sf-semantic-size: 1;
}
html, body { background: ${t}; }
.query-container, .status-hud { display: none !important; }
.interface-layer {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(2rem, 8vw, 8rem);
}
.journal-area {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: auto;
  overflow: visible;
  color: ${o};
  font-size: clamp(4rem, calc(12vw * var(--sf-semantic-size)), 11rem);
  font-weight: 300;
  line-height: 1;
  letter-spacing: -0.065em;
  text-align: center;
  white-space: pre-wrap;
  caret-color: transparent;
}
.journal-area .word { display: inline-block; color: ${o}; }
#cursor-follower { display: none; border-color: ${n?"rgba(0,0,0,0.28)":"rgba(255,255,255,0.3)"}; }
@media (max-width: 640px) {
  .interface-layer { padding: 1.5rem; }
  .journal-area { font-size: clamp(3rem, calc(19vw * var(--sf-semantic-size)), 7rem); }
}
</style>`;return E.replace('<title vid="4">Organic Semantic Explorer</title>','<title vid="4">Semantic Bloom</title>').replace("</head>",`${h}</head>`).replace("ctx.fillStyle = 'rgba(200, 200, 200, 0.8)';",`ctx.fillStyle = '${d}';`).replace("ctx.strokeStyle = 'rgba(120, 120, 120, 0.15)';",`ctx.strokeStyle = '${s}';`).replace(`function animate() {
            
            ctx.clearRect(0, 0, width, height);`,`function animate() {
            window.__SEMANTIC_BLOOM_FRAME_PENDING = false;
            ctx.clearRect(0, 0, width, height);`).replace("requestAnimationFrame(animate);","if (!window.__SEMANTIC_BLOOM_PAUSED) { window.__SEMANTIC_BLOOM_FRAME_PENDING = true; requestAnimationFrame(animate); }").replace("</body>",`<script data-semantic-bloom-controls>
(function () {
  window.__SEMANTIC_BLOOM_PAUSED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.__SEMANTIC_BLOOM_FRAME_PENDING = false;

  function setText(value) {
    var next = typeof value === 'string' && value.trim() ? value.slice(0, 72) : 'Codex';
    editor.textContent = next;
    editor.dataset.processed = 'false';
    editor.setAttribute('contenteditable', 'false');
    scanText();
  }

  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'semantic-bloom-controls') return;
    var next = event.data.controls || {};
    if (typeof next.text === 'string') setText(next.text);
    if (Number.isFinite(next.size)) {
      document.documentElement.style.setProperty('--sf-semantic-size', String(Math.max(0.55, Math.min(1.6, next.size))));
      updateWordCoords();
    }
    var wasPaused = window.__SEMANTIC_BLOOM_PAUSED;
    window.__SEMANTIC_BLOOM_PAUSED = Boolean(next.paused);
    if (wasPaused && !window.__SEMANTIC_BLOOM_PAUSED && !window.__SEMANTIC_BLOOM_FRAME_PENDING && typeof animate === 'function') animate();
  });
})();
<\/script></body>`)}function C({text:e=i.text,mode:n=i.mode,size:t=i.size,opacity:o=i.opacity,className:l="",style:d}){const s=r.useRef(null),[h,m]=r.useState(!0),[y,w]=r.useState(()=>typeof document>"u"||!document.hidden),a=n==="light"?"light":"dark",p=r.useMemo(()=>M(a),[a]),f=!h||!y,u=r.useCallback(()=>{s.current?.contentWindow?.postMessage({type:"semantic-bloom-controls",controls:{text:e.trim()||i.text,size:x(t,.55,1.6),paused:f}},"*")},[f,t,e]);return r.useEffect(()=>{const c=s.current;if(!c||typeof IntersectionObserver>"u")return;const g=new IntersectionObserver(([b])=>m(b?.isIntersecting??!0));return g.observe(c),()=>g.disconnect()},[]),r.useEffect(()=>{if(typeof document>"u")return;const c=()=>w(!document.hidden);return document.addEventListener("visibilitychange",c),()=>document.removeEventListener("visibilitychange",c)},[]),r.useEffect(()=>{u()},[u,p]),v.jsx("div",{className:`threeui-background semantic-bloom semantic-bloom--${a}${l?` ${l}`:""}`,"data-mode":a,style:{background:a==="light"?"#f4f4f2":"#030303",pointerEvents:"auto",...d},children:v.jsx("iframe",{ref:s,title:`Semantic Bloom: ${e.trim()||i.text}`,srcDoc:p,sandbox:"allow-scripts",onLoad:u,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",border:0,background:"transparent",opacity:x(o,.1,1)}})})}export{i as SEMANTIC_BLOOM_DEFAULTS,C as SemanticBloom};
