import{j as h,r as y}from"./index-CSieyLX5.js";const k=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>AEONIX — Compute scaled in the void</title>\r
    \r
    <!-- Fonts: Thinner weights as requested (Syncopate 600 instead of 700, Space Grotesk 400/500/600, Inter 400/500) -->\r
    <link rel="preconnect" href="https://fonts.googleapis.com">\r
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Space+Grotesk:wght@400;500;600&family=Syncopate:wght@400;600&display=swap" rel="stylesheet">\r
    \r
    <!-- Tailwind CSS -->\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script>\r
        tailwind.config = {\r
            theme: {\r
                extend: {\r
                    fontFamily: {\r
                        sans: ['Inter', 'system-ui', 'sans-serif'],\r
                        display: ['Space Grotesk', 'sans-serif'],\r
                        brand: ['Syncopate', 'sans-serif'],\r
                    },\r
                    colors: {\r
                        ink: '#080503',\r
                        ash: { DEFAULT: '#d2c3b4', dim: '#8c7d6f', faint: '#5d5249' },\r
                        ember: { DEFAULT: '#ff5a1e', hot: '#ff8a3a', gold: '#ffcf86' },\r
                        crimson: '#c11d12',\r
                    }\r
                }\r
            }\r
        }\r
    <\/script>\r
    \r
    <!-- Iconify -->\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
</head>\r
<body class="bg-ink font-sans text-ash overflow-hidden relative h-screen w-screen selection:bg-ember/30 selection:text-white">\r
\r
    <!-- Deep Forge Ground Layer -->\r
    <div class="ground fixed inset-0 z-0 pointer-events-none" \r
         style="background: radial-gradient(60% 60% at 60% 47%, rgba(255,80,24,0.30) 0%, rgba(200,40,12,0.10) 30%, rgba(8,5,3,0) 58%), radial-gradient(120% 90% at 14% 116%, rgba(255,90,26,0.22) 0%, rgba(8,5,3,0) 52%), radial-gradient(140% 130% at 50% 50%, rgba(20,10,6,0) 38%, rgba(4,2,1,0.74) 100%), linear-gradient(180deg,#0b0604 0%,#080403 100%);">\r
    </div>\r
\r
    <!-- Aura Asset Image Layer -->\r
    <div class="fixed inset-0 z-[1] pointer-events-none opacity-[0.12] mix-blend-screen bg-cover bg-center" \r
         style="background-image: url('https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/fa51902b-c2a4-4c33-a96e-a8f1ef67edc6_3840w.jpg');">\r
    </div>\r
\r
    <!-- Breathing Core Overlay -->\r
    <div class="core fixed z-[1] left-[50%] lg:left-[60%] top-[38%] lg:top-[47%] w-[50vmax] lg:w-[34vmax] h-[50vmax] lg:h-[34vmax] -translate-x-1/2 -translate-y-1/2 pointer-events-none mix-blend-screen will-change-transform"\r
         style="background: radial-gradient(circle,rgba(255,150,70,0.42) 0%,rgba(255,70,20,0.16) 28%,rgba(190,30,10,0.05) 48%,rgba(8,5,3,0) 66%);">\r
    </div>\r
\r
    <!-- Rotating Ember Ring -->\r
    <div class="ring fixed z-[1] left-[50%] lg:left-[60%] top-[38%] lg:top-[47%] w-[45vmax] lg:w-[30vmax] h-[45vmax] lg:h-[30vmax] -translate-x-1/2 -translate-y-1/2 pointer-events-none mix-blend-screen rounded-full will-change-transform opacity-0"\r
         style="background: conic-gradient(from 0deg,rgba(255,120,40,0) 0deg,rgba(255,140,55,0.18) 60deg,rgba(255,90,30,0) 130deg,rgba(255,150,70,0.12) 220deg,rgba(255,90,30,0) 300deg,rgba(255,120,40,0) 360deg); -webkit-mask: radial-gradient(circle,transparent 60%,#000 61%,#000 70%,transparent 72%); mask: radial-gradient(circle,transparent 60%,#000 61%,#000 70%,transparent 72%);">\r
    </div>\r
\r
    <!-- WebGL Canvas for Particle Storm -->\r
    <canvas id="gl" class="fixed inset-0 z-[2] w-full h-full block pointer-events-none mix-blend-screen"></canvas>\r
\r
    <!-- Grain Texture Overlay -->\r
    <div class="grain fixed inset-0 z-[3] pointer-events-none opacity-5"\r
         style="background-image: url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E&quot;);">\r
    </div>\r
\r
    <!-- Readability Scrim -->\r
    <div class="scrim fixed inset-0 z-[3] pointer-events-none bg-gradient-to-b lg:bg-gradient-to-r from-ink/90 lg:from-ink/85 via-ink/40 lg:via-ink/55 to-ink/65 lg:to-transparent"\r
         style="background: linear-gradient(100deg,rgba(6,3,2,0.86) 0%,rgba(6,3,2,0.55) 28%,rgba(6,3,2,0) 56%);">\r
    </div>\r
\r
    <!-- Frame Ticks (Crosshairs) -->\r
    <span class="frame-tick absolute z-[4] w-3.5 h-3.5 border border-ember/20 pointer-events-none opacity-0 top-[18px] left-[18px] border-r-0 border-b-0"></span>\r
    <span class="frame-tick absolute z-[4] w-3.5 h-3.5 border border-ember/20 pointer-events-none opacity-0 top-[18px] right-[18px] border-l-0 border-b-0"></span>\r
    <span class="frame-tick absolute z-[4] w-3.5 h-3.5 border border-ember/20 pointer-events-none opacity-0 bottom-[18px] left-[18px] border-r-0 border-t-0"></span>\r
    <span class="frame-tick absolute z-[4] w-3.5 h-3.5 border border-ember/20 pointer-events-none opacity-0 bottom-[18px] right-[18px] border-l-0 border-t-0"></span>\r
\r
    <!-- Floating HUD Readout -->\r
    <div class="coretemp hidden lg:block fixed z-[4] right-[clamp(20px,9vw,140px)] top-[clamp(96px,21vh,200px)] text-right pointer-events-none opacity-0">\r
        <div class="k font-display text-[10px] tracking-[0.28em] uppercase text-ash-faint mb-1.5 flex items-center gap-2 justify-end">\r
            <span class="pip w-1.5 h-1.5 rounded-full bg-ember-hot" style="box-shadow: 0 0 10px 1px #ff5a1e;"></span>\r
            Core temp\r
        </div>\r
        <div class="v font-brand font-semibold text-[clamp(26px,3vw,40px)] leading-[0.9] text-[#fff2e2] tracking-[0.01em]">\r
            <span data-count="82" data-dec="0">0</span><small class="font-display text-[0.42em] text-ember-hot tracking-[0.06em] ml-1 font-medium">°C</small>\r
        </div>\r
    </div>\r
\r
    <!-- Main UI Shell -->\r
    <div class="shell relative z-[4] h-dvh h-screen flex flex-col w-full max-w-[1320px] mx-auto px-5 lg:px-[52px]">\r
        \r
        <!-- Navigation -->\r
        <nav class="pt-[clamp(20px,3.2vh,30px)]">\r
            <div class="nav-row flex items-center justify-between gap-5">\r
                <div class="brand flex items-center opacity-0">\r
                    <span class="wordmark font-brand font-semibold text-[15px] lg:text-[18px] tracking-[0.24em] lg:tracking-[0.30em] text-[#fff4e8] uppercase pl-[0.04em]">Aeonix</span>\r
                </div>\r
                <div class="nav-links hidden lg:flex items-center gap-[30px]">\r
                    <a href="#" class="text-[12.5px] tracking-[0.02em] text-ash-dim hover:text-[#fff1e2] relative transition-colors duration-300 opacity-0 after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-ember-hot after:transition-all hover:after:w-full">Platform</a>\r
                    <a href="#" class="text-[12.5px] tracking-[0.02em] text-ash-dim hover:text-[#fff1e2] relative transition-colors duration-300 opacity-0 after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-ember-hot after:transition-all hover:after:w-full">Infrastructure</a>\r
                    <a href="#" class="text-[12.5px] tracking-[0.02em] text-ash-dim hover:text-[#fff1e2] relative transition-colors duration-300 opacity-0 after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-ember-hot after:transition-all hover:after:w-full">Models</a>\r
                    <a href="#" class="text-[12.5px] tracking-[0.02em] text-ash-dim hover:text-[#fff1e2] relative transition-colors duration-300 opacity-0 after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-ember-hot after:transition-all hover:after:w-full">Security</a>\r
                    <a href="#" class="text-[12.5px] tracking-[0.02em] text-ash-dim hover:text-[#fff1e2] relative transition-colors duration-300 opacity-0 after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-ember-hot after:transition-all hover:after:w-full">Contact</a>\r
                </div>\r
                <a href="#" class="nav-cta inline-flex items-center gap-[9px] text-[12.5px] font-medium tracking-[0.02em] text-[#1a0a04] px-[17px] py-2.5 rounded-full whitespace-nowrap opacity-0 transition-all duration-300 hover:-translate-y-[1px]"\r
                   style="background: linear-gradient(180deg,#ffcf86,#ff7a2a); box-shadow: 0 4px 22px -6px rgba(255,100,40,0.7);">\r
                    <b class="w-1.5 h-1.5 rounded-full bg-[#3a1202] inline-block"></b>Deploy cluster\r
                </a>\r
            </div>\r
        </nav>\r
\r
        <!-- Main Content -->\r
        <main class="flex-1 flex items-end pb-5 lg:pb-[clamp(28px,5vh,58px)] min-h-0">\r
            <div class="grid w-full grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-6 lg:gap-[clamp(28px,5vw,72px)] items-end">\r
                \r
                <div class="lead max-w-[780px]">\r
                    <div class="eyebrow flex items-center gap-3.5 mb-[clamp(18px,3vh,30px)]">\r
                        <span class="rule h-px w-0" style="background: linear-gradient(90deg, #ff5a1e, rgba(255,120,50,0));"></span>\r
                        <span class="tag font-display text-[11px] tracking-[0.3em] uppercase text-ember-hot whitespace-nowrap opacity-0">Hyperscale Compute</span>\r
                        <span class="ver text-[11px] tracking-[0.18em] text-ash-faint opacity-0">/ cluster v2.4</span>\r
                    </div>\r
                    \r
                    <h1 class="font-display font-medium text-[clamp(34px,12vw,52px)] lg:text-[clamp(40px,7.4vw,100px)] leading-[0.95] tracking-tight text-[#fff6ec] text-balance">\r
                        <span class="block">\r
                            <span class="inline-block overflow-hidden"><span class="word-reveal inline-block will-change-transform pr-2 lg:pr-3">Compute</span></span>\r
                            <span class="inline-block overflow-hidden"><span class="word-reveal inline-block will-change-transform">scaled</span></span>\r
                        </span>\r
                        <span class="block">\r
                            <span class="inline-block overflow-hidden"><span class="word-reveal inline-block will-change-transform pr-2 lg:pr-3">in</span></span>\r
                            <span class="inline-block overflow-hidden"><span class="word-reveal inline-block will-change-transform pr-2 lg:pr-3">the</span></span>\r
                            <span class="inline-block overflow-hidden"><span class="word-reveal inline-block will-change-transform grad bg-clip-text text-transparent" style="background-image: linear-gradient(96deg,#ff7a2a 0%,#ffcf86 46%,#ff4d18 100%);">void.</span></span>\r
                        </span>\r
                    </h1>\r
                    \r
                    <p class="sub mt-[clamp(14px,3vh,26px)] max-w-[500px] text-[clamp(14px,1.15vw,16px)] leading-[1.62] text-ash-dim opacity-0">\r
                        <b class="text-[#ead9c8] font-medium">Aeonix</b> orchestrates the hyperscale infrastructure where neural networks are \r
                        trained, deployed, and monitored under controlled precision. Distributed compute, \r
                        live latency mapping, and parameter tuning traced down to the tensor.\r
                    </p>\r
                    \r
                    <div class="actions flex items-center gap-4 mt-[clamp(18px,3.6vh,36px)] flex-wrap">\r
                        <a href="#" class="btn btn-prime inline-flex items-center gap-2.5 rounded-full px-6 py-[13px] text-[13.5px] font-medium tracking-[0.01em] text-[#1a0a04] transition-all duration-300 hover:-translate-y-0.5 group"\r
                           style="background: linear-gradient(180deg,#ffcf86,#ff7322); box-shadow: 0 8px 30px -8px rgba(255,100,40,0.65);">\r
                            Start a cluster\r
                            <iconify-icon icon="solar:arrow-right-linear" class="text-lg transition-transform duration-300 group-hover:translate-x-1" style="stroke-width: 1.5;"></iconify-icon>\r
                        </a>\r
                        \r
                        <!-- Gradient Border Treatment -->\r
                        <div class="relative p-[1px] rounded-full bg-gradient-to-b from-ember/40 to-transparent group hover:from-ember/70 transition-colors duration-300 opacity-0 btn-ghost-wrap">\r
                            <a href="#" class="btn btn-ghost flex items-center gap-2.5 rounded-full px-6 py-[13px] text-[13.5px] font-medium tracking-[0.01em] text-ash bg-ink transition-colors duration-300 hover:text-[#fff1e2]">\r
                                Model registry\r
                            </a>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <aside class="rail relative w-full lg:w-[236px] flex flex-col grid grid-cols-2 lg:flex gap-x-[18px] gap-y-1.5 lg:gap-0 lg:pl-[22px] pt-[18px] lg:pt-0">\r
                    <!-- Gradient Border Treatments -->\r
                    <div class="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/20 via-white/5 to-transparent hidden lg:block"></div>\r
                    <div class="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-white/20 via-white/5 to-transparent lg:hidden"></div>\r
                    \r
                    <div class="rail-head col-span-2 lg:col-span-1 flex items-center gap-2 mb-0.5 lg:mb-[18px] opacity-0">\r
                        <span class="dot w-1.5 h-1.5 rounded-full bg-ember-hot" style="box-shadow: 0 0 9px 1px #ff5a1e;"></span>\r
                        <span class="lbl font-display text-[10.5px] tracking-[0.26em] uppercase text-ash-faint">Cluster telemetry</span>\r
                    </div>\r
                    \r
                    <div class="metric py-2 lg:py-[13px] border-b-0 lg:border-b border-white/5 opacity-0">\r
                        <div class="k text-[10.5px] tracking-[0.16em] uppercase text-ash-faint mb-1.5">Peak latency</div>\r
                        <div class="v font-display text-[25px] font-medium text-[#fff2e2] leading-none flex items-baseline gap-1">\r
                            <span data-count="12" data-dec="0">0</span><small class="text-[12px] text-ember-hot font-medium tracking-[0.02em]">ms</small>\r
                        </div>\r
                    </div>\r
                    \r
                    <div class="metric py-2 lg:py-[13px] border-b-0 lg:border-b border-white/5 opacity-0">\r
                        <div class="k text-[10.5px] tracking-[0.16em] uppercase text-ash-faint mb-1.5">Daily requests</div>\r
                        <div class="v font-display text-[25px] font-medium text-[#fff2e2] leading-none flex items-baseline gap-1">\r
                            <span data-count="4.2" data-dec="1">0.0</span><small class="text-[12px] text-ember-hot font-medium tracking-[0.02em]">B</small>\r
                        </div>\r
                    </div>\r
                    \r
                    <div class="metric py-2 lg:py-[13px] border-b-0 lg:border-b border-white/5 opacity-0">\r
                        <div class="k text-[10.5px] tracking-[0.16em] uppercase text-ash-faint mb-1.5">Active nodes</div>\r
                        <div class="v font-display text-[25px] font-medium text-[#fff2e2] leading-none flex items-baseline gap-1">\r
                            <span data-count="1024" data-dec="0">0</span>\r
                        </div>\r
                    </div>\r
                    \r
                    <div class="metric py-2 lg:py-[13px] opacity-0">\r
                        <div class="k text-[10.5px] tracking-[0.16em] uppercase text-ash-faint mb-1.5">Uptime</div>\r
                        <div class="v font-display text-[25px] font-medium text-[#fff2e2] leading-none flex items-baseline gap-1">\r
                            <span data-count="99.99" data-dec="2">0.00</span><small class="text-[12px] text-ember-hot font-medium tracking-[0.02em]">%</small>\r
                        </div>\r
                    </div>\r
                    \r
                    <div class="meter hidden lg:block mt-[18px] opacity-0 col-span-2">\r
                        <div class="mlbl flex justify-between text-[10px] tracking-[0.14em] uppercase text-ash-faint mb-2">\r
                            <span>Compute load</span><span>stable</span>\r
                        </div>\r
                        <div class="bars flex gap-[3px] h-[30px] items-end" id="bars">\r
                            <!-- Bars injected by JS -->\r
                        </div>\r
                    </div>\r
                </aside>\r
            </div>\r
        </main>\r
\r
        <!-- Footer Status -->\r
        <footer class="pb-[clamp(16px,2.6vh,24px)]">\r
            <div class="status relative flex items-center justify-between gap-[18px] pt-[14px] opacity-0">\r
                <!-- Gradient Border Treatment -->\r
                <div class="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-white/20 via-white/5 to-transparent"></div>\r
                \r
                <div class="left flex items-center gap-5 flex-wrap">\r
                    <span class="pill flex items-center gap-2 text-[11px] tracking-[0.04em] text-ash-dim">\r
                        <span class="gd w-1.5 h-1.5 rounded-full bg-[#ffb347]" style="box-shadow: 0 0 8px 1px rgba(255,150,60,0.7);"></span>\r
                        All clusters nominal\r
                    </span>\r
                    <span class="pill flex items-center gap-2 text-[11px] tracking-[0.04em] text-ash-dim">\r
                        3 regions · edge + hyperscale\r
                    </span>\r
                </div>\r
                <div class="right hidden md:block font-display text-[11px] tracking-[0.18em] uppercase text-ash-faint whitespace-nowrap">\r
                    Trained by data, proven by scale\r
                </div>\r
            </div>\r
        </footer>\r
    </div>\r
\r
    <!-- Scripts -->\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"><\/script>\r
    \r
    <script>\r
        const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
        gsap.registerPlugin(ScrollTrigger);\r
\r
        /* ============ EMBER STORM VORTEX (WebGL / Three.js) ============ */\r
        (function(){\r
            const canvas = document.getElementById('gl');\r
            if(!window.THREE) return;\r
            const RES = 0.5;\r
            let renderer;\r
            try{\r
                renderer = new THREE.WebGLRenderer({canvas, antialias:false, alpha:true, powerPreference:'high-performance'});\r
            }catch(e){ return; }\r
            renderer.setPixelRatio(1);\r
            renderer.setClearColor(0x000000, 0);\r
\r
            const scene = new THREE.Scene();\r
            const camera = new THREE.OrthographicCamera(-1,1,1,-1,0,1);\r
\r
            const COUNT = 12000;\r
            const seeds = new Float32Array(COUNT);\r
            const angs  = new Float32Array(COUNT);\r
            const rads  = new Float32Array(COUNT);\r
            for(let i=0;i<COUNT;i++){\r
                seeds[i] = Math.random();\r
                angs[i]  = Math.random()*Math.PI*2.0;\r
                rads[i]  = Math.sqrt(Math.random());\r
            }\r
            const geo = new THREE.BufferGeometry();\r
            geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(COUNT*3), 3));\r
            geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));\r
            geo.setAttribute('aAng',  new THREE.BufferAttribute(angs, 1));\r
            geo.setAttribute('aRad',  new THREE.BufferAttribute(rads, 1));\r
\r
            const uniforms = {\r
                uTime:   { value: 0 },\r
                uScale:  { value: 1 },\r
                uAspect: { value: 1.6 },\r
            };\r
\r
            const mat = new THREE.ShaderMaterial({\r
                uniforms,\r
                transparent:true,\r
                depthTest:false,\r
                depthWrite:false,\r
                blending:THREE.AdditiveBlending,\r
                vertexShader:\`\r
                    attribute float aSeed;\r
                    attribute float aAng;\r
                    attribute float aRad;\r
                    uniform float uTime;\r
                    uniform float uScale;\r
                    uniform float uAspect;\r
                    varying float vHeat;\r
                    varying float vFlick;\r
                    varying float vCore;\r
                    float hash(float n){ return fract(sin(n*12.9898)*43758.5453); }\r
                    void main(){\r
                        float life = hash(aSeed*7.31);\r
                        float u = fract(uTime*(0.045 + life*0.06) + aSeed);\r
                        float rmax = 0.58 + aRad*0.48;\r
                        float r = max(rmax*(1.0 - u*0.82), 0.018);\r
                        float omega = (0.55 + life*0.55) / (r*0.9 + 0.12);\r
                        float spiral = (rmax - r)*5.2;\r
                        float theta = aAng + uTime*omega*0.34 + spiral;\r
                        float t1 = sin(theta*3.0 + aSeed*10.0 + uTime*0.8);\r
                        float t2 = sin(r*9.0 - uTime*1.1 + aSeed*4.0);\r
                        r += t1*0.022 + t2*0.016;\r
                        float cx = 0.20, cy = 0.06;\r
                        float x = cx + (cos(theta)*r)/uAspect;\r
                        float y = cy + sin(theta)*r;\r
                        y += u*0.11 + sin(uTime*5.0 + aSeed*30.0)*0.006;\r
                        x += sin(uTime*3.3 + aSeed*22.0)*0.004/uAspect;\r
\r
                        vCore  = 1.0 - smoothstep(0.0, 0.17, r);\r
                        vHeat  = clamp(pow(1.0-u, 1.3) * (0.5 + 0.5*(1.0-r)), 0.0, 1.0);\r
                        vFlick = 0.55 + 0.45*sin(uTime*9.0 + aSeed*40.0);\r
                        float sz = (0.7 + hash(aSeed*12.3)*2.7) * (0.45 + vHeat*1.55 + vCore*1.4);\r
                        gl_Position = vec4(x, y, 0.0, 1.0);\r
                        gl_PointSize = sz * uScale;\r
                    }\r
                \`,\r
                fragmentShader:\`\r
                    precision mediump float;\r
                    varying float vHeat;\r
                    varying float vFlick;\r
                    varying float vCore;\r
                    void main(){\r
                        vec2 p = gl_PointCoord*2.0 - 1.0;\r
                        float d = dot(p,p);\r
                        if(d>1.0) discard;\r
                        float core = (1.0-d); core *= core;\r
                        vec3 crimson = vec3(0.72,0.10,0.03);\r
                        vec3 amber   = vec3(1.0,0.55,0.12);\r
                        vec3 white   = vec3(1.0,0.93,0.78);\r
                        vec3 c = mix(crimson, amber, vHeat);\r
                        c = mix(c, white, vCore*0.85);\r
                        float a = core*(0.28 + 0.85*vHeat)*vFlick + core*vCore*0.55;\r
                        gl_FragColor = vec4(c*(1.0 + vHeat*0.5 + vCore*0.7), a);\r
                    }\r
                \`\r
            });\r
\r
            const points = new THREE.Points(geo, mat);\r
            points.frustumCulled = false;\r
            scene.add(points);\r
\r
            function resize(){\r
                const w = window.innerWidth, h = window.innerHeight;\r
                renderer.setSize(Math.round(w*RES), Math.round(h*RES), false);\r
                canvas.style.width = w+'px';\r
                canvas.style.height = h+'px';\r
                uniforms.uAspect.value = Math.max(0.6, w/h);\r
                uniforms.uScale.value = Math.max(0.6, (h*RES)/900);\r
            }\r
            resize();\r
            window.addEventListener('resize', resize);\r
\r
            let raf=0, running=true, last=performance.now();\r
            function frame(now){\r
                if(!running) return;\r
                const dt = Math.min(0.05,(now-last)/1000); last=now;\r
                uniforms.uTime.value += dt;\r
                renderer.render(scene,camera);\r
                raf=requestAnimationFrame(frame);\r
            }\r
            if(REDUCED){\r
                uniforms.uTime.value = 9.1;\r
                renderer.render(scene,camera);\r
            } else {\r
                raf=requestAnimationFrame(frame);\r
            }\r
            document.addEventListener('visibilitychange',()=>{\r
                if(document.hidden){ running=false; cancelAnimationFrame(raf); }\r
                else if(!REDUCED){ running=true; last=performance.now(); raf=requestAnimationFrame(frame); }\r
            });\r
        })();\r
\r
        /* ============ LIVING COMPUTATIONAL-LOAD METER ============ */\r
        (function(){\r
            const host = document.getElementById('bars');\r
            if(!host) return;\r
            const N=22, bars=[];\r
            for(let i=0;i<N;i++){ \r
                const b=document.createElement('i'); \r
                b.className = "flex-1 rounded-sm opacity-85 origin-bottom";\r
                b.style.background = "linear-gradient(180deg, #ffcf86, #c11d12)";\r
                b.style.transform = "scaleY(0.3)";\r
                host.appendChild(b); \r
                bars.push(b); \r
            }\r
            if(REDUCED){ bars.forEach((b,i)=>b.style.transform='scaleY('+(0.35+Math.abs(Math.sin(i*0.7))*0.55).toFixed(2)+')'); return; }\r
            let t=0, acc=0, prev=performance.now();\r
            function tick(now){\r
                acc += now-prev; prev=now;\r
                if(acc>=110){\r
                    acc=0; t+=0.18;\r
                    for(let i=0;i<N;i++){\r
                        const v = 0.30 + 0.55*Math.abs(Math.sin(t + i*0.55) * Math.cos(t*0.6 - i*0.3));\r
                        bars[i].style.transform = 'scaleY('+v.toFixed(2)+')';\r
                    }\r
                }\r
                requestAnimationFrame(tick);\r
            }\r
            requestAnimationFrame(tick);\r
        })();\r
\r
        /* ============ COUNT-UP TELEMETRY ============ */\r
        function runCounters(){\r
            document.querySelectorAll('[data-count]').forEach(el=>{\r
                const target=parseFloat(el.dataset.count), dec=parseInt(el.dataset.dec||'0');\r
                if(REDUCED){ el.textContent=target.toFixed(dec); return; }\r
                const t0=performance.now(), dur=1500;\r
                function step(t){\r
                    const p=Math.min(1,(t-t0)/dur);\r
                    const e=1-Math.pow(1-p,3);\r
                    el.textContent=(target*e).toFixed(dec);\r
                    if(p<1) requestAnimationFrame(step);\r
                }\r
                requestAnimationFrame(step);\r
            });\r
        }\r
\r
        /* ============ ENTRANCE CHOREOGRAPHY ============ */\r
        (function(){\r
            if(REDUCED || !window.gsap){\r
                document.querySelectorAll('.brand,.nav-links a,.nav-cta,.eyebrow .tag,.eyebrow .ver,.sub,.rail-head,.metric,.meter,.status,.frame-tick,.coretemp,.ring,.btn-prime,.btn-ghost-wrap')\r
                    .forEach(e=>{e.style.opacity=1; e.style.transform='none'});\r
                document.querySelectorAll('.word-reveal').forEach(e=>e.style.transform='none');\r
                document.querySelector('.eyebrow .rule').style.width='34px';\r
                runCounters();\r
                return;\r
            }\r
            \r
            const tl = gsap.timeline({defaults:{ease:'power3.out'}});\r
            tl.to('.frame-tick',{opacity:1,duration:.4,stagger:.05},0);\r
            tl.fromTo('.brand',{y:-12,opacity:0},{y:0,opacity:1,duration:.6},.1);\r
            \r
            // Masked staggered word reveal hooked to ScrollTrigger\r
            gsap.fromTo('.word-reveal', \r
                {yPercent:115},\r
                {yPercent:0, duration:.9, ease:'power4.out', stagger:.08, scrollTrigger: { trigger: 'h1', start: "top 95%" }}\r
            );\r
            \r
            tl.to('.eyebrow .rule',{width:34,duration:.5},.3)\r
              .fromTo('.eyebrow .tag',{x:-10,opacity:0},{x:0,opacity:1,duration:.45},.42)\r
              .to('.eyebrow .ver',{opacity:1,duration:.45},.55);\r
              \r
            tl.fromTo('.nav-links a',{y:-8,opacity:0},{y:0,opacity:1,duration:.5,stagger:.06},.45)\r
              .fromTo('.nav-cta',{scale:.8,opacity:0},{scale:1,opacity:1,duration:.5,ease:'back.out(2)'},.5);\r
              \r
            tl.to('.ring',{opacity:1,duration:1.0},.4);\r
            tl.fromTo('.coretemp',{opacity:0,x:18},{opacity:1,x:0,duration:.7},.6);\r
            tl.fromTo('.sub',{opacity:0,y:14,filter:'blur(6px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.7},.72);\r
            \r
            tl.fromTo(['.btn-prime','.btn-ghost-wrap'],{opacity:0,y:16},{opacity:1,y:0,duration:.55,stagger:.09},.84);\r
            \r
            tl.to('.rail-head',{opacity:1,duration:.45},.55)\r
              .fromTo('.metric',{x:18,opacity:0},{x:0,opacity:1,duration:.5,stagger:.09,onStart:runCounters},.62)\r
              .to('.meter',{opacity:1,duration:.45},1.0);\r
              \r
            tl.fromTo('.status',{y:10,opacity:0},{y:0,opacity:1,duration:.55},.95);\r
\r
            // Ambient breathing animations\r
            gsap.to('.core',{filter:'brightness(1.35)',duration:2.4,repeat:-1,yoyo:true,ease:'sine.inOut'});\r
            gsap.to('.ring',{rotation:360,duration:46,repeat:-1,ease:'none',transformOrigin:'50% 50%'});\r
            gsap.to('.rail-head .dot',{opacity:.35,duration:.9,repeat:-1,yoyo:true,ease:'sine.inOut'});\r
            gsap.to('.coretemp .pip',{opacity:.3,duration:.7,repeat:-1,yoyo:true,ease:'sine.inOut'});\r
        })();\r
    <\/script>\r
</body>\r
</html>`,_=`<!doctype html>\r
<html lang="en"><head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Aura UI Builder</title>\r
    \r
    <!-- Fonts -->\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&amp;display=swap" rel="stylesheet">\r
    \r
    <!-- Tailwind CSS -->\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    \r
    <!-- Iconify -->\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    \r
    <!-- GSAP -->\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    \r
    <!-- Three.js -->\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>\r
<link id="all-fonts-link-font-geist" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&amp;display=swap"><style id="all-fonts-style-font-geist">.font-geist { font-family: 'Geist', sans-serif !important; }</style></head>\r
<body class="antialiased min-h-screen flex flex-col relative overflow-x-hidden bg-[#030305] text-white selection:bg-[#2640D9]/40 selection:text-white" style="font-family: 'Inter', sans-serif;">\r
\r
    <!-- WebGL Background Canvas Layer -->\r
    <canvas id="bg-canvas" class="fixed inset-0 z-0 pointer-events-none w-full h-full"></canvas>\r
    \r
    <!-- Texture Layer: Grain Overlay -->\r
    <div class="fixed inset-0 z-0 pointer-events-none opacity-[0.08]" style="mix-blend-mode: overlay; background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E');"></div>\r
    \r
    <!-- Texture Layer: Blueprint Grid -->\r
    <div class="fixed inset-0 z-0 pointer-events-none opacity-20" style="background-image: repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 12px);"></div>\r
\r
    <!-- Navigation -->\r
    <nav class="w-full flex items-center justify-between py-6 px-8 relative z-10">\r
        <div class="flex items-center gap-8">\r
            <a href="#" class="flex items-center gap-2 text-[#EDEDED] font-normal font-geist">\r
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                    <path d="M0 0H16V8H8L16 16H0V0Z" fill="white"></path>\r
                </svg>\r
                Aura\r
            </a>\r
            <div class="hidden md:flex items-center gap-6 text-sm text-[#A3A3A3] font-light">\r
                <a href="#" class="hover:text-[#EDEDED] transition-colors font-geist">Product</a>\r
                <a href="#" class="hover:text-[#EDEDED] transition-colors font-geist">Integrations</a>\r
                <a href="#" class="hover:text-[#EDEDED] transition-colors font-geist">Resources</a>\r
                <a href="#" class="hover:text-[#EDEDED] transition-colors font-geist">Enterprise</a>\r
                <a href="#" class="hover:text-[#EDEDED] transition-colors font-geist">Pricing</a>\r
            </div>\r
        </div>\r
        <div>\r
            <div class="w-8 h-8 rounded-full bg-[#2640D9] flex items-center justify-center text-xs text-white font-normal shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.2),0px_1px_0px_0px_rgba(25,28,33,0.04),0px_0px_0px_1px_rgba(25,28,33,0.12)] font-geist">\r
                AL\r
            </div>\r
        </div>\r
    </nav>\r
\r
    <!-- Main Content -->\r
    <main class="flex-grow flex flex-col items-center pt-24 px-4 relative z-10 w-full max-w-[1400px] mx-auto">\r
        \r
        <!-- Hero Text -->\r
        <div class="text-center mb-12 max-w-2xl">\r
            <h1 id="hero-title" class="text-5xl md:text-6xl font-normal tracking-tight leading-tight mb-4 flex flex-col items-center justify-center">\r
                <div class="flex flex-wrap justify-center gap-[0.25em]">\r
                    <span class="inline-block overflow-hidden align-bottom text-white"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">The</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom text-white"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">intelligent</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom text-white"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">design</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom text-white"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">system</span></span>\r
                </div>\r
                <div class="flex flex-wrap justify-center gap-[0.25em] text-[#A3A3A3]">\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">for</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">industry-leading</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">creators</span></span>\r
                </div>\r
            </h1>\r
            <p class="text-lg text-[#A3A3A3] font-light opacity-0 font-geist" id="hero-subtitle">\r
                Architect and scale beautiful digital experiences with absolute control.\r
            </p>\r
        </div>\r
\r
        <!-- Glowing Prompt Box -->\r
        <div class="w-full max-w-3xl relative mb-8 group" id="prompt-container">\r
            <!-- Atmospheric Glow -->\r
            <div class="absolute -inset-1 bg-gradient-to-r from-[#2640D9] via-[#6633E6] to-[#2640D9] rounded-2xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-700"></div>\r
            \r
            <!-- Premium Surface with Border Gradient -->\r
            <div class="relative p-[1px] rounded-[18px] bg-gradient-to-b from-[#6633E6] via-[#2640D9] to-[#030305] shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)]">\r
                \r
                <div class="bg-gradient-to-b from-[#0A0A14] to-[#030305] rounded-[17px] flex flex-col overflow-hidden" style="box-shadow: inset 0 2px 10px rgba(102,51,230,0.1), inset 0 -4px 10px rgba(0,0,0,0.8);">\r
                    \r
                    <textarea class="w-full bg-transparent text-[#EDEDED] placeholder:text-[#A3A3A3]/50 p-6 min-h-[140px] resize-none outline-none text-lg font-light" placeholder="Create a minimalist dashboard for a next-gen crypto wallet..."></textarea>\r
\r
                    <div class="flex items-center justify-between px-4 py-3 border-t border-[#2640D9]/30 bg-[#030305]/80 backdrop-blur-sm">\r
                        \r
                        <button class="flex items-center gap-2 text-sm text-[#A3A3A3] hover:text-white transition-colors px-2 py-1 rounded-md hover:bg-white/5 font-light font-geist">\r
                            Model v4\r
                            <iconify-icon icon="solar:alt-arrow-down-linear" width="16" height="16" stroke-width="1.5"></iconify-icon>\r
                        </button>\r
\r
                        <button class="w-8 h-8 rounded-full bg-[#2640D9] flex items-center justify-center text-white hover:bg-[#3B54E6] transition-colors shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.2),0px_1px_0px_0px_rgba(25,28,33,0.04),0px_0px_0px_1px_rgba(25,28,33,0.12)]">\r
                            <iconify-icon icon="solar:arrow-up-linear" width="18" height="18" stroke-width="1.5"></iconify-icon>\r
                        </button>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Suggestion Pills -->\r
        <div class="flex flex-wrap justify-center gap-3 mb-16 opacity-0" id="suggestion-pills">\r
            <button class="px-4 py-2 rounded-full border border-[#262626] bg-[#161616]/50 text-sm text-[#A3A3A3] hover:text-white hover:border-[#A3A3A3]/50 transition-all backdrop-blur-md font-light font-geist">Build a SaaS landing page</button>\r
            <button class="px-4 py-2 rounded-full border border-[#262626] bg-[#161616]/50 text-sm text-[#A3A3A3] hover:text-white hover:border-[#A3A3A3]/50 transition-all backdrop-blur-md font-light font-geist">Draft a mobile app UI</button>\r
            <button class="px-4 py-2 rounded-full border border-[#262626] bg-[#161616]/50 text-sm text-[#A3A3A3] hover:text-white hover:border-[#A3A3A3]/50 transition-all backdrop-blur-md font-light font-geist">Design a newsletter template</button>\r
            <button class="px-4 py-2 rounded-full border border-[#262626] bg-[#161616]/50 text-sm text-[#A3A3A3] hover:text-white hover:border-[#A3A3A3]/50 transition-all backdrop-blur-md font-light font-geist">Write API documentation</button>\r
        </div>\r
\r
        <a href="#mock-app" class="flex items-center gap-2 text-sm text-[#A3A3A3] hover:text-white transition-colors mb-12 opacity-0 font-light font-geist" id="explore-link">\r
            Explore the builder\r
            <iconify-icon icon="solar:arrow-down-linear" width="16" height="16" stroke-width="1.5"></iconify-icon>\r
        </a>\r
\r
        <!-- Mock App Interface -->\r
        <div id="mock-app" class="w-full mt-8 rounded-t-2xl overflow-hidden flex flex-col shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] min-h-[600px] opacity-0 translate-y-12 bg-gradient-to-b from-[#161616cc] to-[#0c0c0ce6] backdrop-blur-[12px] border-t border-t-white/10 border-x border-x-white/5 border-b border-b-black/50" style="box-shadow: inset 0 1px 0 0 rgba(255,255,255,0.05);">\r
            \r
            <header class="h-14 border-b border-[#262626] flex items-center justify-between px-4 bg-[#111111]">\r
                <div class="flex items-center gap-2">\r
                    <button class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-white font-light bg-gradient-to-b from-[#262626] to-[#161616] border-t border-t-[#3a3a3a] border-b border-b-black border-x border-x-[#222] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.5)] transition-all duration-100 active:bg-[#111] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] active:border-t-[#111] font-geist">\r
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                            <path d="M0 0H16V8H8L16 16H0V0Z" fill="currentColor"></path>\r
                        </svg>\r
                        Environment\r
                        <iconify-icon icon="solar:alt-arrow-down-linear" width="14" height="14" stroke-width="1.5" class="text-[#A3A3A3]"></iconify-icon>\r
                    </button>\r
                    <div class="w-[1px] h-4 bg-[#262626] mx-2"></div>\r
                    <div class="flex items-center gap-1">\r
                        <button class="w-8 h-8 flex items-center justify-center text-[#A3A3A3] hover:text-white hover:bg-[#161616] rounded-md transition-colors"><iconify-icon icon="solar:add-circle-linear" width="20" height="20" stroke-width="1.5"></iconify-icon></button>\r
                        <button class="w-8 h-8 flex items-center justify-center text-[#A3A3A3] hover:text-white hover:bg-[#161616] rounded-md transition-colors"><iconify-icon icon="solar:maximize-square-linear" width="20" height="20" stroke-width="1.5"></iconify-icon></button>\r
                        <button class="w-8 h-8 flex items-center justify-center text-[#A3A3A3] hover:text-white hover:bg-[#161616] rounded-md transition-colors"><iconify-icon icon="solar:text-square-linear" width="20" height="20" stroke-width="1.5"></iconify-icon></button>\r
                        <button class="w-8 h-8 flex items-center justify-center text-[#A3A3A3] hover:text-white hover:bg-[#161616] rounded-md transition-colors"><iconify-icon icon="solar:pen-linear" width="20" height="20" stroke-width="1.5"></iconify-icon></button>\r
                    </div>\r
                </div>\r
\r
                <div class="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 text-sm text-[#A3A3A3] font-light">\r
                    <span class="text-white font-geist">Draft</span>\r
                    <span class="font-geist">·</span>\r
                    <span class="flex items-center gap-1 bg-[#222] px-2 py-0.5 rounded text-xs font-geist"><iconify-icon icon="solar:link-linear" width="12" height="12" stroke-width="1.5"></iconify-icon> main</span>\r
                </div>\r
\r
                <div class="flex items-center gap-3">\r
                    <div class="flex items-center -space-x-2 mr-2">\r
                        <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/2f563338-39fa-47ea-9761-658d4f3f84db_1600w.jpg" alt="User" class="w-7 h-7 rounded-full border border-[#111] object-cover">\r
                        <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4f5668c5-fc4a-44e0-bc5e-a664189d3c31_1600w.jpg" alt="User" class="w-7 h-7 rounded-full border border-[#111] object-cover">\r
                        <div class="w-7 h-7 rounded-full border border-[#111] bg-[#222] flex items-center justify-center text-xs text-[#A3A3A3] z-10 font-light font-geist">+12</div>\r
                    </div>\r
                    <button class="w-8 h-8 flex items-center justify-center text-[#A3A3A3] bg-[#222] rounded-md hover:text-white transition-colors shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]"><iconify-icon icon="solar:play-linear" width="16" height="16" stroke-width="1.5"></iconify-icon></button>\r
                    <button class="px-3 py-1.5 rounded-md text-sm text-white font-light bg-gradient-to-b from-[#262626] to-[#161616] border-t border-t-[#3a3a3a] border-b border-b-black border-x border-x-[#222] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.5)] transition-all duration-100 active:bg-[#111] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] active:border-t-[#111] font-geist">Export</button>\r
                    <button class="px-4 py-1.5 rounded-md bg-[#2640D9] hover:bg-[#3B54E6] text-sm text-white font-normal shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.2),0px_1px_0px_0px_rgba(25,28,33,0.04),0px_0px_0px_1px_rgba(25,28,33,0.12)] transition-colors font-geist">Publish</button>\r
                </div>\r
            </header>\r
\r
            <div class="flex-grow flex bg-[#0A0A0A]">\r
                <aside class="w-64 border-r border-[#262626] flex flex-col bg-[#111111]">\r
                    <div class="flex items-center p-2 border-b border-[#262626] text-xs font-light">\r
                        <button class="px-3 py-1.5 bg-[#222] text-white rounded shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] font-geist">Pages</button>\r
                        <button class="px-3 py-1.5 text-[#A3A3A3] hover:text-white font-geist">Layers</button>\r
                        <button class="px-3 py-1.5 text-[#A3A3A3] hover:text-white font-geist">Assets</button>\r
                    </div>\r
                    <div class="p-3">\r
                        <div class="relative bg-[#0a0a0a] shadow-[inset_0_2px_4px_rgba(0,0,0,0.5),inset_0_0_0_1px_#222] rounded-md flex items-center px-3 py-1.5 mb-4">\r
                            <iconify-icon icon="solar:magnifer-linear" width="14" height="14" stroke-width="1.5" class="text-[#A3A3A3] absolute"></iconify-icon>\r
                            <input type="text" placeholder="Search..." class="bg-transparent w-full pl-6 text-sm text-white placeholder:text-[#A3A3A3] outline-none font-light">\r
                        </div>\r
                        \r
                        <div class="flex items-center justify-between text-xs font-normal text-white mb-2 px-1 font-geist">\r
                            Pages\r
                            <button class="text-[#A3A3A3] hover:text-white"><iconify-icon icon="solar:add-square-linear" width="14" height="14" stroke-width="1.5"></iconify-icon></button>\r
                        </div>\r
                        \r
                        <div class="space-y-0.5">\r
                            <div class="flex items-center gap-2 px-2 py-1.5 bg-[#222] rounded-md text-sm text-white cursor-pointer shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] font-light font-geist">\r
                                <iconify-icon icon="solar:home-2-linear" width="16" height="16" stroke-width="1.5" class="text-[#A3A3A3]"></iconify-icon>\r
                                Home\r
                            </div>\r
                            <div class="flex items-center gap-2 px-2 py-1.5 text-sm text-[#A3A3A3] hover:text-white cursor-pointer font-light font-geist">\r
                                <iconify-icon icon="solar:alt-arrow-down-linear" width="12" height="12" stroke-width="1.5"></iconify-icon>\r
                                <iconify-icon icon="solar:document-linear" width="16" height="16" stroke-width="1.5"></iconify-icon>\r
                                /components\r
                            </div>\r
                            <div class="flex items-center gap-2 px-2 py-1.5 pl-8 text-sm text-[#A3A3A3] hover:text-white cursor-pointer font-light font-geist">\r
                                <iconify-icon icon="solar:database-linear" width="16" height="16" stroke-width="1.5"></iconify-icon>\r
                                Active Projects\r
                            </div>\r
                        </div>\r
                    </div>\r
                </aside>\r
\r
                <div class="flex-grow flex flex-col items-center p-8 overflow-hidden relative">\r
                    <div class="w-full max-w-4xl flex items-center justify-between bg-[#161616] border border-[#262626] rounded-t-lg px-4 py-2 border-b-0 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06)] bg-gradient-to-b from-[#262626] to-[#161616] border-t-[#3a3a3a] border-x-[#222]">\r
                        <div class="flex items-center gap-2 text-xs text-[#A3A3A3] font-light">\r
                            <iconify-icon icon="solar:monitor-linear" width="14" height="14" stroke-width="1.5"></iconify-icon>\r
                            <span class="text-white font-geist">Desktop</span>\r
                            <span class="font-geist">1440</span>\r
                        </div>\r
                        <button class="w-6 h-6 flex items-center justify-center text-[#A3A3A3] hover:text-white bg-[#222] rounded shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]"><iconify-icon icon="solar:add-linear" width="14" height="14" stroke-width="1.5"></iconify-icon></button>\r
                    </div>\r
\r
                    <div class="w-full max-w-4xl flex-grow border border-t-0 border-[#262626] bg-black relative overflow-hidden flex flex-col">\r
                        <div class="flex items-center justify-between p-6">\r
                            <div class="text-white font-normal text-sm tracking-tight font-geist">Aura™</div>\r
                            <div class="flex gap-6 text-xs text-[#A3A3A3] font-light">\r
                                <span class="hover:text-white cursor-pointer font-geist">Product</span>\r
                                <span class="hover:text-white cursor-pointer font-geist">Services</span>\r
                                <span class="hover:text-white cursor-pointer font-geist">About</span>\r
                                <span class="hover:text-white cursor-pointer font-geist">Help</span>\r
                            </div>\r
                            <div class="text-xs text-white border-b border-white pb-0.5 cursor-pointer font-light font-geist">Contact</div>\r
                        </div>\r
\r
                        <div class="flex-grow flex items-center justify-center relative">\r
                            <h2 class="text-[12vw] leading-none text-white absolute bottom-0 translate-y-1/4 font-geist font-light tracking-tighter">AURA</h2>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <aside class="w-80 border-l border-[#262626] flex flex-col bg-[#111111]">\r
                    <div class="flex items-center p-2 border-b border-[#262626] text-xs font-light">\r
                        <button class="px-3 py-1.5 bg-[#222] text-white rounded shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] font-geist">Copilot</button>\r
                        <button class="px-3 py-1.5 text-[#A3A3A3] hover:text-white font-geist">Properties</button>\r
                    </div>\r
                    \r
                    <div class="p-4 space-y-4">\r
                        <div class="flex items-center gap-2">\r
                            <div class="flex-grow flex items-center justify-between px-3 py-2 rounded-md cursor-pointer text-sm text-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06)] bg-gradient-to-b from-[#262626] to-[#161616] border-t border-t-[#3a3a3a] border-b border-b-black border-x border-x-[#222] font-light font-geist">\r
                                Add Navigation Bar\r
                                <iconify-icon icon="solar:alt-arrow-down-linear" width="14" height="14" stroke-width="1.5" class="text-[#A3A3A3]"></iconify-icon>\r
                            </div>\r
                            <button class="w-9 h-9 flex items-center justify-center rounded-md text-[#A3A3A3] hover:text-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06)] bg-gradient-to-b from-[#262626] to-[#161616] border-t border-t-[#3a3a3a] border-b border-b-black border-x border-x-[#222]"><iconify-icon icon="solar:add-linear" width="16" height="16" stroke-width="1.5"></iconify-icon></button>\r
                        </div>\r
\r
                        <div class="bg-[#1A1A1A] rounded-xl border border-[#262626] p-4 flex flex-col gap-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),_0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048)]">\r
                            <p class="text-sm text-[#EDEDED] leading-relaxed font-light font-geist">\r
                                Generate an animated hero section and craft a short tagline for Aura.\r
                            </p>\r
                            \r
                            <div class="flex items-center justify-between mt-2">\r
                                <div class="flex items-center gap-2">\r
                                    <div class="w-10 h-10 rounded bg-[#222] border border-[#262626] overflow-hidden">\r
                                        <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg" class="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all" alt="thumb">\r
                                    </div>\r
                                    <div class="w-10 h-10 rounded bg-[#222] border border-[#262626] overflow-hidden">\r
                                        <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/e534354d-c5f2-4399-a1d9-2f50338e8c47_1600w.jpg" class="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all" alt="thumb">\r
                                    </div>\r
                                    <div class="w-10 h-10 rounded bg-[#222] border border-[#262626] overflow-hidden">\r
                                        <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/d14dc069-558a-4c51-8aad-5cc237f9b61d_1600w.jpg" class="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all" alt="thumb">\r
                                    </div>\r
                                </div>\r
                                <button class="w-7 h-7 flex items-center justify-center rounded-full bg-[#2A2A2A] text-[#A3A3A3] hover:text-white transition-colors">\r
                                    <iconify-icon icon="solar:reply-outline" width="14" height="14" stroke-width="1.5"></iconify-icon>\r
                                </button>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </aside>\r
            </div>\r
        </div>\r
    </main>\r
\r
    <script>\r
        // GSAP Animations with ScrollTrigger for masked reveal\r
        document.addEventListener("DOMContentLoaded", () => {\r
            gsap.registerPlugin(ScrollTrigger);\r
\r
            const tl = gsap.timeline({\r
                scrollTrigger: {\r
                    trigger: '#hero-title',\r
                    start: 'top 85%'\r
                }\r
            });\r
\r
            tl.to('.reveal-text', {\r
                y: '0%',\r
                duration: 1,\r
                ease: 'power4.out',\r
                stagger: 0.05\r
            });\r
\r
            tl.to('#hero-subtitle', {\r
                opacity: 1,\r
                duration: 0.8,\r
                ease: 'power2.out'\r
            }, "-=0.6");\r
\r
            tl.fromTo('#prompt-container', \r
                { opacity: 0, scale: 0.95, y: 20 },\r
                { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'back.out(1.2)' },\r
                "-=0.4"\r
            );\r
\r
            tl.to('#suggestion-pills', {\r
                opacity: 1,\r
                duration: 0.5\r
            }, "-=0.2");\r
            \r
            tl.fromTo('#suggestion-pills button',\r
                { opacity: 0, y: 10 },\r
                { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out' },\r
                "-=0.5"\r
            );\r
\r
            tl.to('#explore-link', {\r
                opacity: 1,\r
                duration: 0.5\r
            }, "-=0.2");\r
\r
            gsap.to('#mock-app', {\r
                scrollTrigger: {\r
                    trigger: '#mock-app',\r
                    start: 'top 85%',\r
                    end: 'top 50%',\r
                    scrub: 1,\r
                },\r
                opacity: 1,\r
                y: 0,\r
                duration: 1,\r
                ease: 'power3.out'\r
            });\r
        });\r
\r
        // WebGL Dynamic Fluid Fragment Shader Background\r
        const canvas = document.querySelector('#bg-canvas');\r
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false });\r
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
        renderer.setSize(window.innerWidth, window.innerHeight);\r
\r
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);\r
        const scene = new THREE.Scene();\r
\r
        const geometry = new THREE.PlaneGeometry(2, 2);\r
\r
        const vertexShader = \`\r
            void main() {\r
                gl_Position = vec4(position, 1.0);\r
            }\r
        \`;\r
\r
        const fragmentShader = \`\r
            uniform float u_time;\r
            uniform vec2 u_resolution;\r
\r
            // Compact 2D Simplex Noise\r
            vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }\r
            vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }\r
            vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }\r
            \r
            float snoise(vec2 v) {\r
                const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);\r
                vec2 i  = floor(v + dot(v, C.yy));\r
                vec2 x0 = v -   i + dot(i, C.xx);\r
                vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);\r
                vec4 x12 = x0.xyxy + C.xxzz;\r
                x12.xy -= i1;\r
                i = mod289(i);\r
                vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));\r
                vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);\r
                m = m*m;\r
                m = m*m;\r
                vec3 x = 2.0 * fract(p * C.www) - 1.0;\r
                vec3 h = abs(x) - 0.5;\r
                vec3 ox = floor(x + 0.5);\r
                vec3 a0 = x - ox;\r
                m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);\r
                vec3 g;\r
                g.x  = a0.x  * x0.x  + h.x  * x0.y;\r
                g.yz = a0.yz * x12.xz + h.yz * x12.yw;\r
                return 130.0 * dot(m, g);\r
            }\r
\r
            void main() {\r
                vec2 uv = gl_FragCoord.xy / u_resolution.xy;\r
                uv.x *= u_resolution.x / u_resolution.y;\r
\r
                vec3 baseColor = vec3(0.012, 0.012, 0.02);\r
                vec2 st = uv * 0.7;\r
                st += vec2(snoise(st + u_time * 0.05), snoise(st - u_time * 0.05)) * 0.3;\r
\r
                float beam = smoothstep(0.1, 0.8, snoise(vec2(st.x + st.y * 1.5 - u_time * 0.15, u_time * 0.02)));\r
                vec3 glow = mix(vec3(0.15, 0.25, 0.85), vec3(0.4, 0.2, 0.9), snoise(uv * 1.5 + u_time * 0.1) * 0.5 + 0.5);\r
\r
                gl_FragColor = vec4(baseColor + (glow * beam * 0.7), 1.0);\r
            }\r
        \`;\r
\r
        const uniforms = {\r
            u_time: { value: 0.0 },\r
            u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }\r
        };\r
\r
        const material = new THREE.ShaderMaterial({\r
            vertexShader: vertexShader,\r
            fragmentShader: fragmentShader,\r
            uniforms: uniforms\r
        });\r
\r
        const mesh = new THREE.Mesh(geometry, material);\r
        scene.add(mesh);\r
\r
        const clock = new THREE.Clock();\r
        function animate() {\r
            uniforms.u_time.value = clock.getElapsedTime();\r
            renderer.render(scene, camera);\r
            requestAnimationFrame(animate);\r
        }\r
        animate();\r
\r
        window.addEventListener('resize', () => {\r
            renderer.setSize(window.innerWidth, window.innerHeight);\r
            uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);\r
        });\r
    <\/script>\r
\r
</body></html>`,A=`<!doctype html>\r
<html lang="en-GB">\r
<head>\r
  <meta charset="utf-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\r
  <title>Glassblown neon</title>\r
  <style>\r
    html, body {\r
      margin: 0;\r
      width: 100%;\r
      height: 100%;\r
      overflow: hidden;\r
      background: transparent;\r
    }\r
    #board {\r
      position: relative;\r
      width: min(100%, 1040px);\r
      aspect-ratio: 16 / 9;\r
      margin: 0 auto;\r
      background: transparent;\r
      border: 0;\r
      box-shadow: none;\r
    }\r
    #neon {\r
      display: block;\r
      width: 100%;\r
      height: 100%;\r
    }\r
    h1 {\r
      position: absolute;\r
      width: 1px;\r
      height: 1px;\r
      padding: 0;\r
      margin: -1px;\r
      overflow: hidden;\r
      clip: rect(0, 0, 0, 0);\r
      white-space: nowrap;\r
      border: 0;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div id="board">\r
    <canvas id="neon" aria-hidden="true"></canvas>\r
    <h1>Glass blown</h1>\r
  </div>\r
\r
  <script>\r
    (function () {\r
      'use strict';\r
\r
      var board = document.getElementById('board');\r
      var cv = document.getElementById('neon');\r
      if (!board || !cv || !cv.getContext) return;\r
      var ctx = cv.getContext('2d');\r
      if (!ctx) return;\r
\r
      var reduce = false;\r
      try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}\r
\r
      var P = Math.PI;\r
      var GLYPHS = {\r
        G: { w: 0.88, sub: [\r
          { c: [['M', 0.7946, 0.2320], ['E', 0.44, 0.50, 0.42, 0.50, -0.18 * P, -1.87 * P, 1], ['Q', 0.902, 0.606, 0.860, 0.492], ['L', 0.470, 0.492]] }\r
        ]},\r
        L: { w: 0.60, sub: [\r
          { c: [['M', 0.09, 0.00], ['L', 0.09, 0.66], ['R', 0.09, 1.00, 0.60, 1.00, 0.20], ['L', 0.575, 1.00]] }\r
        ]},\r
        A: { w: 0.90, sub: [\r
          { c: [['M', 0.040, 1.00], ['R', 0.450, 0.00, 0.860, 1.00, 0.105], ['L', 0.860, 1.00]] },\r
          { c: [['M', 0.174, 0.665], ['L', 0.726, 0.665]] }\r
        ]},\r
        S: { w: 0.74, sub: [\r
          { c: [['M', 0.5880, 0.0478], ['E', 0.40, 0.25, 0.32, 0.25, -0.30 * P, 0.50 * P, 1], ['E', 0.40, 0.75, 0.32, 0.25, -0.50 * P, 0.86 * P, 0]] }\r
        ]},\r
        B: { w: 0.74, sub: [\r
          { c: [['M', 0.09, 0.00], ['L', 0.09, 1.00]] },\r
          { c: [['M', 0.09, 0.00], ['L', 0.28, 0.00], ['E', 0.28, 0.25, 0.34, 0.25, -0.50 * P, 0.50 * P, 0], ['L', 0.09, 0.50]] },\r
          { c: [['M', 0.09, 0.50], ['L', 0.30, 0.50], ['E', 0.30, 0.75, 0.38, 0.25, -0.50 * P, 0.50 * P, 0], ['L', 0.09, 1.00]] }\r
        ]},\r
        O: { w: 0.90, sub: [\r
          { closed: 1, c: [['M', 0.46, 0.00], ['E', 0.46, 0.50, 0.42, 0.50, -0.50 * P, 1.50 * P, 0]] }\r
        ]},\r
        W: { w: 1.09, sub: [\r
          { c: [['M', 0.030, 0.00], ['R', 0.240, 1.00, 0.545, 0.30, 0.070], ['R', 0.545, 0.30, 0.850, 1.00, 0.070], ['R', 0.850, 1.00, 1.060, 0.00, 0.070], ['L', 1.060, 0.00]] }\r
        ]},\r
        N: { w: 0.88, sub: [\r
          { c: [['M', 0.08, 1.00], ['R', 0.08, 0.00, 0.84, 1.00, 0.075], ['R', 0.84, 1.00, 0.84, 0.00, 0.075], ['L', 0.84, 0.00]] }\r
        ]}\r
      };\r
\r
      var LINES = ['GLASS', 'BLOWN'];\r
      var MINGAP = 0.17, LINEGAP = 0.46;\r
      var FLICK = { line: 1, i: 3 };\r
      var ELECTRODES = [\r
        { line: 0, i: 0, p: [0.7946, 0.2320], a: -0.95 },\r
        { line: 0, i: 4, p: [0.1100, 0.8560], a: 2.45 },\r
        { line: 1, i: 0, p: [0.0900, 1.0000], a: 2.60 },\r
        { line: 1, i: 4, p: [0.8400, 0.0000], a: -1.45 }\r
      ];\r
\r
      function mk(w, h) {\r
        var c = document.createElement('canvas');\r
        c.width = Math.max(1, Math.round(w));\r
        c.height = Math.max(1, Math.round(h));\r
        return c;\r
      }\r
      function emit(x, sp, ox, oy, s) {\r
        var cs = sp.c;\r
        for (var i = 0; i < cs.length; i++) {\r
          var c = cs[i], k = c[0];\r
          if (k === 'M') x.moveTo(ox + c[1] * s, oy + c[2] * s);\r
          else if (k === 'L') x.lineTo(ox + c[1] * s, oy + c[2] * s);\r
          else if (k === 'Q') x.quadraticCurveTo(ox + c[1] * s, oy + c[2] * s, ox + c[3] * s, oy + c[4] * s);\r
          else if (k === 'R') x.arcTo(ox + c[1] * s, oy + c[2] * s, ox + c[3] * s, oy + c[4] * s, c[5] * s);\r
          else if (k === 'E') x.ellipse(ox + c[1] * s, oy + c[2] * s, c[3] * s, c[4] * s, 0, c[5], c[6], !!c[7]);\r
        }\r
      }\r
      function trace(x, items) {\r
        x.beginPath();\r
        for (var i = 0; i < items.length; i++) {\r
          var it = items[i], sub = it.g.sub;\r
          for (var j = 0; j < sub.length; j++) emit(x, sub[j], it.ox, it.oy, it.s);\r
        }\r
      }\r
      function endsOf(sp) {\r
        if (sp.closed) return [];\r
        var a = sp.c[0], last = sp.c[sp.c.length - 1], b = null;\r
        if (last[0] === 'L' || last[0] === 'M') b = [last[1], last[2]];\r
        else if (last[0] === 'Q') b = [last[3], last[4]];\r
        else if (last[0] === 'E') b = [last[1] + last[3] * Math.cos(last[6]), last[2] + last[4] * Math.sin(last[6])];\r
        var out = [[a[1], a[2]]];\r
        if (b) out.push(b);\r
        return out;\r
      }\r
      function scaleItems(items, k) {\r
        return items.map(function (it) { return { g: it.g, ox: it.ox * k, oy: it.oy * k, s: it.s * k }; });\r
      }\r
\r
      function strokePass(x, items, w, blur, col, alpha, additive) {\r
        x.save();\r
        x.lineCap = 'round'; x.lineJoin = 'round';\r
        if (blur > 0.25) { try { x.filter = 'blur(' + blur.toFixed(2) + 'px)'; } catch (e) {} }\r
        if (additive !== false) x.globalCompositeOperation = 'lighter';\r
        x.globalAlpha = (alpha == null) ? 1 : alpha;\r
        x.lineWidth = w; x.strokeStyle = col;\r
        trace(x, items); x.stroke();\r
        x.restore();\r
      }\r
\r
      var SPILL_S = 0.34, BLOOM_S = 0.5;\r
\r
      function buildSpill(items, cap, W, H) {\r
        var c = mk(W * SPILL_S, H * SPILL_S), x = c.getContext('2d');\r
        var it = scaleItems(items, SPILL_S), k = cap * SPILL_S;\r
        strokePass(x, it, k * 0.62, k * 0.30, 'rgba(255,22,118,1)', 0.115);\r
        strokePass(x, it, k * 0.42, k * 0.11, 'rgba(255,40,140,1)', 0.20);\r
        return c;\r
      }\r
      function buildBloom(items, tube, W, H) {\r
        var c = mk(W * BLOOM_S, H * BLOOM_S), x = c.getContext('2d');\r
        var it = scaleItems(items, BLOOM_S), t = tube * BLOOM_S;\r
        strokePass(x, it, t * 2.60, t * 1.75, 'rgba(255,40,146,1)', 0.30);\r
        strokePass(x, it, t * 1.34, t * 0.58, 'rgba(255,100,188,1)', 0.48);\r
        return c;\r
      }\r
      function paintCore(x, items, tube) {\r
        strokePass(x, items, tube * 0.88, tube * 0.10, '#ff2a96', 1);\r
        strokePass(x, items, tube * 0.54, tube * 0.06, '#ff8ed2', 1);\r
        strokePass(x, items, tube * 0.24, tube * 0.035, '#fff4fb', 1);\r
      }\r
      function buildSpec(items, tube, W, H) {\r
        var c = mk(W, H), x = c.getContext('2d');\r
        x.save();\r
        x.translate(-tube * 0.02, -tube * 0.25);\r
        x.lineCap = 'round'; x.lineJoin = 'round';\r
        x.lineWidth = tube * 0.17; x.strokeStyle = 'rgba(255,240,250,.52)';\r
        try { x.filter = 'blur(' + (tube * 0.11).toFixed(2) + 'px)'; } catch (e) {}\r
        trace(x, items); x.stroke();\r
        x.restore();\r
        x.globalCompositeOperation = 'destination-in';\r
        x.lineCap = 'round'; x.lineJoin = 'round';\r
        x.lineWidth = tube * 0.66; x.strokeStyle = '#fff';\r
        trace(x, items); x.stroke();\r
        return c;\r
      }\r
\r
      function tips(x, items, tube) {\r
        x.save();\r
        x.globalCompositeOperation = 'source-over';\r
        for (var i = 0; i < items.length; i++) {\r
          var it = items[i], sub = it.g.sub;\r
          for (var j = 0; j < sub.length; j++) {\r
            var e = endsOf(sub[j]);\r
            for (var m = 0; m < e.length; m++) {\r
              var px = it.ox + e[m][0] * it.s, py = it.oy + e[m][1] * it.s;\r
              x.beginPath(); x.arc(px, py, tube * 0.47, 0, P * 2);\r
              x.fillStyle = '#33101f'; x.fill();\r
              x.beginPath(); x.arc(px, py, tube * 0.47, 0, P * 2);\r
              x.lineWidth = 1; x.strokeStyle = 'rgba(255,150,205,.20)'; x.stroke();\r
              x.beginPath(); x.arc(px - tube * 0.06, py - tube * 0.10, tube * 0.20, 0, P * 2);\r
              x.fillStyle = 'rgba(255,205,235,.14)'; x.fill();\r
            }\r
          }\r
        }\r
        x.restore();\r
      }\r
\r
      function electrodes(x, list, tube) {\r
        x.save();\r
        for (var i = 0; i < list.length; i++) {\r
          var e = list[i], cx = e.x, cy = e.y, a = e.a;\r
          var sx = cx + Math.cos(a) * tube * 1.55, sy = cy + Math.sin(a) * tube * 1.55;\r
          x.beginPath(); x.moveTo(cx, cy); x.lineTo(sx, sy);\r
          x.lineCap = 'round'; x.lineWidth = tube * 0.46; x.strokeStyle = '#120a10'; x.stroke();\r
          x.beginPath(); x.arc(sx, sy, tube * 0.40, 0, P * 2);\r
          x.fillStyle = '#0b0509'; x.fill();\r
          x.beginPath(); x.arc(cx, cy, tube * 0.80, 0, P * 2);\r
          x.fillStyle = '#180a12'; x.fill();\r
          x.beginPath(); x.arc(cx, cy, tube * 0.80, 0, P * 2);\r
          x.lineWidth = 1.4; x.strokeStyle = 'rgba(214,120,164,.30)'; x.stroke();\r
          var g = x.createRadialGradient(cx, cy, 0, cx, cy, tube * 1.25);\r
          g.addColorStop(0, 'rgba(255,226,244,.95)');\r
          g.addColorStop(0.24, 'rgba(255,90,180,.62)');\r
          g.addColorStop(1, 'rgba(255,50,150,0)');\r
          x.globalCompositeOperation = 'lighter';\r
          x.beginPath(); x.arc(cx, cy, tube * 1.25, 0, P * 2);\r
          x.fillStyle = g; x.fill();\r
          x.globalCompositeOperation = 'source-over';\r
        }\r
        x.restore();\r
      }\r
\r
      var W = 0, H = 0, cap = 0, tube = 0;\r
      var BASE = null, WLIT = null, dirty = { x: 0, y: 0, w: 0, h: 0 };\r
\r
      function layout() {\r
        var lines = [], maxW = 0, i, j;\r
        for (i = 0; i < LINES.length; i++) {\r
          var s = LINES[i], sum = 0, gl = [];\r
          for (j = 0; j < s.length; j++) { var g = GLYPHS[s[j]]; gl.push(g); sum += g.w; }\r
          lines.push({ gl: gl, sum: sum });\r
          maxW = Math.max(maxW, sum + (gl.length - 1) * MINGAP);\r
        }\r
        var blockW = maxW, blockH = 2 + LINEGAP;\r
        cap = Math.min((W - W * 0.12) / blockW, (H - H * 0.18) / blockH);\r
        cap = Math.max(10, cap);\r
        tube = cap * 0.105;\r
        var x0 = (W - blockW * cap) / 2;\r
        var y0 = (H - blockH * cap) * 0.48;\r
\r
        var items = [], flick = null, elec = [];\r
        for (i = 0; i < lines.length; i++) {\r
          var L = lines[i];\r
          var gap = (blockW - L.sum) / (L.gl.length - 1);\r
          var pen = x0, top = y0 + i * (1 + LINEGAP) * cap;\r
          for (j = 0; j < L.gl.length; j++) {\r
            var it = { g: L.gl[j], ox: pen, oy: top, s: cap, line: i, i: j };\r
            items.push(it);\r
            if (i === FLICK.line && j === FLICK.i) flick = it;\r
            for (var e = 0; e < ELECTRODES.length; e++) {\r
              var E = ELECTRODES[e];\r
              if (E.line === i && E.i === j) elec.push({ x: pen + E.p[0] * cap, y: top + E.p[1] * cap, a: E.a });\r
            }\r
            pen += L.gl[j].w * cap + gap;\r
          }\r
        }\r
        return { items: items, flick: flick, elec: elec };\r
      }\r
\r
      function bake() {\r
        var L = layout();\r
        var items = L.items, flick = L.flick;\r
        var steady = items.filter(function (it) { return it !== flick; });\r
        var one = flick ? [flick] : [];\r
\r
        var base = mk(W, H), b = base.getContext('2d');\r
        b.clearRect(0, 0, W, H);\r
        b.globalCompositeOperation = 'lighter';\r
        b.drawImage(buildSpill(steady, cap, W, H), 0, 0, W, H);\r
        b.drawImage(buildBloom(steady, tube, W, H), 0, 0, W, H);\r
        b.globalCompositeOperation = 'source-over';\r
\r
        var tl = mk(W, H), t = tl.getContext('2d');\r
        strokePass(t, items, tube, 0, '#3d162a', 1, false);\r
        strokePass(t, items, tube * 0.70, 0, '#280c1a', 1, false);\r
        paintCore(t, steady, tube);\r
        t.globalCompositeOperation = 'lighter';\r
        t.drawImage(buildSpec(items, tube, W, H), 0, 0);\r
        t.globalCompositeOperation = 'source-over';\r
        tips(t, items, tube);\r
        electrodes(t, L.elec, tube);\r
        b.drawImage(tl, 0, 0);\r
        BASE = base;\r
\r
        var lit = mk(W, H), w = lit.getContext('2d');\r
        if (one.length) {\r
          w.globalCompositeOperation = 'lighter';\r
          w.drawImage(buildSpill(one, cap, W, H), 0, 0, W, H);\r
          w.drawImage(buildBloom(one, tube, W, H), 0, 0, W, H);\r
          w.globalCompositeOperation = 'source-over';\r
          paintCore(w, one, tube);\r
          w.globalCompositeOperation = 'destination-out';\r
          var sub = one[0].g.sub;\r
          for (var j = 0; j < sub.length; j++) {\r
            var e = endsOf(sub[j]);\r
            for (var m = 0; m < e.length; m++) {\r
              w.beginPath();\r
              w.arc(one[0].ox + e[m][0] * one[0].s, one[0].oy + e[m][1] * one[0].s, tube * 0.47, 0, P * 2);\r
              w.fill();\r
            }\r
          }\r
          w.globalCompositeOperation = 'source-over';\r
          var pad = cap * 1.35;\r
          var bx = one[0].ox - pad, by = one[0].oy - pad;\r
          var bw2 = one[0].g.w * cap + pad * 2, bh2 = cap + pad * 2;\r
          dirty.x = Math.max(0, Math.floor(bx));\r
          dirty.y = Math.max(0, Math.floor(by));\r
          dirty.w = Math.min(W - dirty.x, Math.ceil(bw2));\r
          dirty.h = Math.min(H - dirty.y, Math.ceil(bh2));\r
        } else {\r
          dirty = { x: 0, y: 0, w: 0, h: 0 };\r
        }\r
        WLIT = lit;\r
      }\r
\r
      function compose(f) {\r
        if (!BASE) return;\r
        if (dirty.w > 0 && composed) {\r
          ctx.globalCompositeOperation = 'source-over';\r
          ctx.globalAlpha = 1;\r
          ctx.clearRect(dirty.x, dirty.y, dirty.w, dirty.h);\r
          ctx.drawImage(BASE, dirty.x, dirty.y, dirty.w, dirty.h, dirty.x, dirty.y, dirty.w, dirty.h);\r
          if (f > 0.002) {\r
            ctx.globalCompositeOperation = 'lighter';\r
            ctx.globalAlpha = f;\r
            ctx.drawImage(WLIT, dirty.x, dirty.y, dirty.w, dirty.h, dirty.x, dirty.y, dirty.w, dirty.h);\r
          }\r
        } else {\r
          ctx.globalCompositeOperation = 'source-over';\r
          ctx.globalAlpha = 1;\r
          ctx.clearRect(0, 0, W, H);\r
          ctx.drawImage(BASE, 0, 0);\r
          if (f > 0.002 && WLIT) {\r
            ctx.globalCompositeOperation = 'lighter';\r
            ctx.globalAlpha = f;\r
            ctx.drawImage(WLIT, 0, 0);\r
          }\r
          composed = true;\r
        }\r
        ctx.globalCompositeOperation = 'source-over';\r
        ctx.globalAlpha = 1;\r
        lastF = f;\r
      }\r
      var composed = false, lastF = -1;\r
\r
      var fseed = 0x1981;\r
      function frnd() { fseed = (fseed * 1103515245 + 12345) >>> 0; return fseed / 4294967296; }\r
      var ev = null, clock = 0;\r
\r
      function nextEvent(after) {\r
        var segs = [], n = 1 + (frnd() < 0.42 ? 1 : 0);\r
        for (var i = 0; i < n; i++) {\r
          segs.push({ d: 0.20 + frnd() * 0.26, v: 0.22 + frnd() * 0.40 });\r
          segs.push({ d: 0.24 + frnd() * 0.34, v: 1 });\r
        }\r
        var total = 0;\r
        for (var j = 0; j < segs.length; j++) total += segs[j].d;\r
        return { t0: after + 5.6 + frnd() * 7.2, dur: total, segs: segs };\r
      }\r
      function level(t) {\r
        if (!ev) ev = nextEvent(4.2);\r
        while (t > ev.t0 + ev.dur) ev = nextEvent(ev.t0 + ev.dur);\r
        if (t < ev.t0) return 1;\r
        var u = t - ev.t0, prev = 1;\r
        for (var i = 0; i < ev.segs.length; i++) {\r
          var s = ev.segs[i];\r
          if (u < s.d) {\r
            var p = u / s.d;\r
            p = p * p * (3 - 2 * p);\r
            return prev + (s.v - prev) * p;\r
          }\r
          u -= s.d; prev = s.v;\r
        }\r
        return 1;\r
      }\r
\r
      function resize() {\r
        var w = Math.round(board.clientWidth), h = Math.round(board.clientHeight);\r
        if (!w || !h) return false;\r
        if (w === W && h === H) return false;\r
        W = w; H = h;\r
        cv.width = W; cv.height = H;\r
        bake();\r
        composed = false;\r
        compose(reduce ? 1 : level(clock));\r
        return true;\r
      }\r
\r
      var raf = 0, last = 0, visible = true, shown = true;\r
      function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }\r
      function tick(now) {\r
        raf = requestAnimationFrame(tick);\r
        var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;\r
        last = now;\r
        clock += dt;\r
        var f = level(clock);\r
        if (Math.abs(f - lastF) > 0.008) compose(f);\r
      }\r
      function start() {\r
        if (reduce || raf || !visible || !shown) return;\r
        last = 0;\r
        raf = requestAnimationFrame(tick);\r
      }\r
\r
      if (!resize()) {\r
        requestAnimationFrame(function () { resize(); });\r
      }\r
\r
      var rt = 0;\r
      window.addEventListener('resize', function () {\r
        clearTimeout(rt);\r
        rt = setTimeout(function () { if (resize()) {} }, 180);\r
      });\r
\r
      document.addEventListener('visibilitychange', function () {\r
        shown = !document.hidden;\r
        if (shown) start(); else stop();\r
      });\r
\r
      if ('IntersectionObserver' in window) {\r
        var io = new IntersectionObserver(function (es) {\r
          visible = es[0].isIntersecting;\r
          if (visible) start(); else stop();\r
        }, { threshold: 0.01 });\r
        io.observe(board);\r
      } else {\r
        start();\r
      }\r
      if (!reduce) start();\r
    })();\r
  <\/script>\r
</body>\r
</html>\r
`,E=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="UTF-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1.0">\r
<title>Julian Vance — Digital Craftsman</title>\r
<script src="https://cdn.tailwindcss.com"><\/script>\r
<script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>\r
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"><\/script>\r
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"><\/script>\r
<link rel="preconnect" href="https://fonts.googleapis.com">\r
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Newsreader:ital,opsz,wght@1,6..72,300;1,6..72,400&display=swap" rel="stylesheet">\r
</head>\r
<body class="bg-[#09090b] text-white antialiased bg-fixed" style="font-family:'Inter',ui-sans-serif,system-ui,sans-serif;">\r
\r
  <!-- WebGL Nebula Background -->\r
  <canvas id="bg-canvas" class="fixed inset-0 w-full h-full pointer-events-none" style="z-index:0;"></canvas>\r
\r
  <!-- Grain overlay -->\r
  <div class="fixed inset-0 pointer-events-none" style="z-index:1; opacity:0.08; mix-blend-mode:overlay; background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22/%3E%3C/filter%3E%3Crect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22/%3E%3C/svg%3E');"></div>\r
\r
  <!-- Soft readability vignette -->\r
  <div class="fixed inset-0 pointer-events-none" style="z-index:1; background:radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(9,9,11,0.65) 100%);"></div>\r
\r
  <!-- Page -->\r
  <main class="relative flex flex-col justify-between" style="z-index:10; min-height:140vh;">\r
\r
    <!-- Header containing Nav, CTA, Tagline, and Subheading -->\r
    <header class="px-6 sm:px-12 pt-8 sm:pt-10 flex flex-col gap-10 sm:gap-14">\r
      \r
      <!-- Header Navigation & CTA -->\r
      <div class="flex items-center justify-between w-full">\r
        <nav aria-label="Primary navigation" class="flex items-center gap-5 sm:gap-8 text-xs sm:text-sm font-medium uppercase tracking-widest text-neutral-300">\r
          <span class="inline-flex overflow-hidden"><a href="#" class="header-word inline-block will-change-transform hover:text-indigo-400 transition-colors" style="transition-duration:150ms;">Work</a></span>\r
          <span class="inline-flex overflow-hidden"><a href="#" class="header-word inline-block will-change-transform hover:text-indigo-400 transition-colors" style="transition-duration:150ms;">Experiments</a></span>\r
          <span class="inline-flex overflow-hidden"><a href="#" class="header-word inline-block will-change-transform hover:text-indigo-400 transition-colors" style="transition-duration:150ms;">Journal</a></span>\r
        </nav>\r
\r
        <div class="inline-flex overflow-hidden rounded-full p-[1px] bg-gradient-to-r from-indigo-500/40 via-purple-500/40 to-indigo-500/40 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)] header-word will-change-transform">\r
          <a href="#" class="px-4 py-1.5 sm:px-5 sm:py-2 rounded-full bg-gradient-to-b from-[#2a2a2e] to-[#09090b] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),inset_0_-1px_1px_rgba(0,0,0,0.6)] text-xs sm:text-sm font-medium text-white hover:from-[#323236] hover:to-[#121216] transition-colors flex items-center gap-1.5 sm:gap-2 drop-shadow-sm">\r
            Start Project\r
            <iconify-icon icon="solar:arrow-right-up-linear" width="16" height="16" stroke-width="1.5"></iconify-icon>\r
          </a>\r
        </div>\r
      </div>\r
\r
      <!-- Tagline & Subheading -->\r
      <div class="flex flex-col gap-3">\r
        <p id="tagline-container" class="text-xs sm:text-sm font-light text-neutral-200 leading-relaxed max-w-xs">\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">Creative</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">developer,</span></span>\r
          <br>\r
          <em style="font-family:'Newsreader',serif;" class="italic">\r
            <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">crafting</span></span>\r
            <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">digital</span></span>\r
            <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">spaces</span></span>\r
            <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">with</span></span>\r
            <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">intent,</span></span>\r
          </em>\r
          <br>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">merging</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">form</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">and</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">function.</span></span>\r
        </p>\r
\r
        <p id="subheading-container" class="text-xs sm:text-sm font-light text-neutral-400 leading-relaxed max-w-sm mt-2">\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">Specializing</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">in</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">kinetic</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">interfaces</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">and</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">highly</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">interactive</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">web</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">experiences.</span></span>\r
        </p>\r
      </div>\r
    </header>\r
\r
    <!-- Giant name -->\r
    <section aria-label="Introduction" class="flex-1 flex items-end sm:items-center">\r
      <h1 class="w-full flex flex-col lg:flex-row lg:items-baseline lg:justify-between px-6 sm:px-12 gap-2 lg:gap-8 select-none tracking-tight">\r
        <span class="block overflow-hidden pb-2 lg:pb-6">\r
          <span id="name-first" class="block font-normal text-neutral-100 will-change-transform" style="font-size:clamp(4rem,16vw,15rem); line-height:0.95;">Julian</span>\r
        </span>\r
        <span class="block overflow-visible">\r
          <span class="block overflow-hidden pb-4 lg:pb-8 -mb-4 lg:-mb-8">\r
            <span id="name-last" class="block italic pr-2 will-change-transform" style="font-family:'Newsreader',serif; font-weight:300; font-size:clamp(4.25rem,17vw,16rem); line-height:0.95; background:linear-gradient(100deg,#818cf8 0%,#c084fc 45%,#e2e8f0 80%); -webkit-background-clip:text; background-clip:text; color:transparent;">Vance<span style="background:linear-gradient(100deg,#cbd5e1,#f1f5f9); -webkit-background-clip:text; background-clip:text; color:transparent;">.</span></span>\r
          </span>\r
        </span>\r
      </h1>\r
    </section>\r
\r
    <!-- Bottom bar with Gradient Border -->\r
    <footer class="relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent">\r
      <div class="flex flex-col sm:flex-row items-center sm:items-center justify-between px-6 sm:px-12 py-5 sm:py-6 gap-4 sm:gap-0">\r
\r
        <div class="flex items-center gap-2 text-xs sm:text-sm font-medium uppercase" style="letter-spacing:0.1em;">\r
          <span class="inline-flex overflow-hidden"><iconify-icon icon="solar:arrow-right-linear" width="16" height="16" aria-hidden="true" class="footer-word block will-change-transform"></iconify-icon></span>\r
          <span class="inline-flex overflow-hidden"><span class="footer-word inline-block will-change-transform">V8.0</span></span>\r
        </div>\r
\r
        <nav aria-label="Social links" class="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium uppercase text-neutral-200" style="letter-spacing:0.1em;">\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">Github</span>\r
          </a>\r
          <span class="text-neutral-600 font-light inline-flex overflow-hidden">\r
            <span class="footer-word inline-block will-change-transform">/</span>\r
          </span>\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">Twitter</span>\r
          </a>\r
          <span class="text-neutral-600 font-light inline-flex overflow-hidden">\r
            <span class="footer-word inline-block will-change-transform">/</span>\r
          </span>\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">LinkedIn</span>\r
          </a>\r
        </nav>\r
\r
        <nav aria-label="Secondary links" class="flex items-center gap-5 sm:gap-8 text-xs sm:text-sm font-medium uppercase" style="letter-spacing:0.1em;">\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">Home</span>\r
          </a>\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">Archive</span>\r
          </a>\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">Contact</span>\r
          </a>\r
        </nav>\r
\r
      </div>\r
    </footer>\r
  </main>\r
\r
  <script>\r
    // ---------- WebGL indigo nebula background ----------\r
    (function () {\r
      const canvas = document.getElementById('bg-canvas');\r
      const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false });\r
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
      renderer.setSize(window.innerWidth, window.innerHeight);\r
\r
      const scene = new THREE.Scene();\r
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);\r
\r
      const uniforms = {\r
        u_time: { value: 0 },\r
        u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },\r
        u_mouse: { value: new THREE.Vector2(0.5, 0.5) }\r
      };\r
\r
      const fragmentShader = \`\r
        precision highp float;\r
        uniform float u_time;\r
        uniform vec2 u_resolution;\r
        uniform vec2 u_mouse;\r
\r
        vec3 mod289(vec3 x){return x - floor(x*(1.0/289.0))*289.0;}\r
        vec2 mod289(vec2 x){return x - floor(x*(1.0/289.0))*289.0;}\r
        vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}\r
        float snoise(vec2 v){\r
          const vec4 C = vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);\r
          vec2 i = floor(v + dot(v, C.yy));\r
          vec2 x0 = v - i + dot(i, C.xx);\r
          vec2 i1 = (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);\r
          vec4 x12 = x0.xyxy + C.xxzz;\r
          x12.xy -= i1;\r
          i = mod289(i);\r
          vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));\r
          vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);\r
          m = m*m; m = m*m;\r
          vec3 x = 2.0 * fract(p * C.www) - 1.0;\r
          vec3 h = abs(x) - 0.5;\r
          vec3 ox = floor(x + 0.5);\r
          vec3 a0 = x - ox;\r
          m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);\r
          vec3 g;\r
          g.x = a0.x * x0.x + h.x * x0.y;\r
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;\r
          return 130.0 * dot(m, g);\r
        }\r
        float fbm(vec2 p){\r
          float v = 0.0; float a = 0.55;\r
          for(int i=0;i<4;i++){ v += a*snoise(p); p *= 2.05; a *= 0.5; }\r
          return v;\r
        }\r
\r
        void main(){\r
          vec2 uv = gl_FragCoord.xy / u_resolution.xy;\r
          vec2 p = uv;\r
          p.x *= u_resolution.x / u_resolution.y;\r
\r
          float t = u_time * 0.05;\r
          vec2 drift = (u_mouse - 0.5) * 0.12;\r
\r
          // warp coordinates for fluid motion\r
          vec2 st = p * 0.85 + drift;\r
          st += vec2(fbm(st + t), fbm(st - t)) * 0.35;\r
\r
          vec3 col = vec3(0.005, 0.005, 0.012); // deep zinc base\r
\r
          // main indigo mass, weighted to the right / upper-right\r
          vec2 c1 = vec2(u_resolution.x / u_resolution.y * 0.62, 0.85) + drift;\r
          float d1 = length(p - c1);\r
          float n1 = fbm(st * 1.4 + t * 2.0);\r
          float mass = smoothstep(1.15, 0.05, d1 + n1 * 0.32);\r
\r
          // vertical sweeping tongue of light\r
          float tongue = smoothstep(0.55, 0.02, abs(p.x - (u_resolution.x/u_resolution.y*0.58) - n1*0.22)) * smoothstep(1.2, 0.1, abs(uv.y - 0.55));\r
\r
          // secondary far-right glow\r
          vec2 c2 = vec2(u_resolution.x / u_resolution.y * 1.05, 0.5);\r
          float d2 = length(p - c2);\r
          float mass2 = smoothstep(0.9, 0.0, d2 + fbm(st*1.1 - t)*0.25);\r
\r
          vec3 deepIndigo = vec3(0.05, 0.02, 0.15);\r
          vec3 purple = vec3(0.2, 0.1, 0.6);\r
          vec3 hotViolet = vec3(0.5, 0.3, 1.0);\r
\r
          col = mix(col, deepIndigo, clamp(mass*0.9 + mass2*0.7, 0.0, 1.0));\r
          col = mix(col, purple, clamp(mass*mass*1.1 + mass2*0.55, 0.0, 1.0));\r
          col += hotViolet * tongue * mass * 0.85;\r
\r
          // breathing pulse\r
          float pulse = 0.92 + 0.08 * sin(u_time * 0.4);\r
          col *= pulse;\r
\r
          // vignette\r
          float vig = smoothstep(1.6, 0.35, length(uv - vec2(0.45, 0.5)));\r
          col *= mix(0.55, 1.0, vig);\r
\r
          // keep left side dark for the sans name\r
          col *= mix(0.35, 1.0, smoothstep(0.0, 0.55, uv.x));\r
\r
          gl_FragColor = vec4(col, 1.0);\r
        }\r
      \`;\r
\r
      const material = new THREE.ShaderMaterial({\r
        uniforms: uniforms,\r
        vertexShader: 'void main(){ gl_Position = vec4(position, 1.0); }',\r
        fragmentShader: fragmentShader\r
      });\r
\r
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));\r
\r
      const mouseTarget = { x: 0.5, y: 0.5 };\r
      window.addEventListener('pointermove', function (e) {\r
        mouseTarget.x = e.clientX / window.innerWidth;\r
        mouseTarget.y = 1.0 - e.clientY / window.innerHeight;\r
      });\r
\r
      window.addEventListener('resize', function () {\r
        renderer.setSize(window.innerWidth, window.innerHeight);\r
        uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);\r
      });\r
\r
      const clock = new THREE.Clock();\r
      (function animate() {\r
        requestAnimationFrame(animate);\r
        uniforms.u_time.value = clock.getElapsedTime();\r
        uniforms.u_mouse.value.x += (mouseTarget.x - uniforms.u_mouse.value.x) * 0.03;\r
        uniforms.u_mouse.value.y += (mouseTarget.y - uniforms.u_mouse.value.y) * 0.03;\r
        renderer.render(scene, camera);\r
      })();\r
    })();\r
\r
    // ---------- GSAP entrance choreography & ScrollTrigger ----------\r
    (function () {\r
      gsap.registerPlugin(ScrollTrigger);\r
\r
      gsap.set('#name-first, #name-last', { yPercent: 110 });\r
      gsap.set('.header-word, .tagline-word, .subheading-word, .footer-word', { yPercent: 110 });\r
\r
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });\r
\r
      // Header Navigation and CTA reveal immediately on load, followed by the Name\r
      tl.to('.header-word', { yPercent: 0, duration: 1.0, stagger: 0.04 }, 0.1)\r
        .to('#name-first', { yPercent: 0, duration: 1.4 }, 0.2)\r
        .to('#name-last', { yPercent: 0, duration: 1.4 }, 0.38);\r
\r
      // Masked staggered word reveal on scroll (Tagline)\r
      gsap.to('.tagline-word', {\r
        scrollTrigger: {\r
          trigger: '#tagline-container',\r
          start: 'top 95%'\r
        },\r
        yPercent: 0,\r
        duration: 1.0,\r
        stagger: 0.04,\r
        ease: 'power4.out'\r
      });\r
\r
      // Masked staggered word reveal on scroll (Subheading)\r
      gsap.to('.subheading-word', {\r
        scrollTrigger: {\r
          trigger: '#subheading-container',\r
          start: 'top 95%'\r
        },\r
        yPercent: 0,\r
        duration: 1.0,\r
        stagger: 0.03,\r
        ease: 'power4.out'\r
      });\r
\r
      // Masked staggered word reveal on scroll (Footer)\r
      gsap.to('.footer-word', {\r
        scrollTrigger: {\r
          trigger: 'footer',\r
          start: 'top 95%'\r
        },\r
        yPercent: 0,\r
        duration: 0.9,\r
        stagger: 0.03,\r
        ease: 'power4.out'\r
      });\r
    })();\r
  <\/script>\r
</body>\r
</html>`,S=`<!doctype html>\r
<html lang="en">\r
<head>\r
  <meta charset="utf-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\r
  <title>Kinetic Lathe</title>\r
  <link rel="preconnect" href="https://fonts.googleapis.com">\r
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">\r
  <style>\r
    :root {\r
      --ground: #ded6c2;\r
      --ground2: #d3cab3;\r
      --sheet: #f5efdf;\r
      --sheet2: #efe7d3;\r
      --ink: #1f3a30;\r
      --ink-6: rgba(31, 58, 48, 0.62);\r
      --ink-4: rgba(31, 58, 48, 0.44);\r
      --rule: rgba(31, 58, 48, 0.22);\r
    }\r
\r
    * { box-sizing: border-box; }\r
\r
    html, body {\r
      width: 100%;\r
      height: 100%;\r
      margin: 0;\r
      overflow: hidden;\r
      background:\r
        radial-gradient(118% 92% at 50% 0%, #e6dfcd 0%, var(--ground) 52%, var(--ground2) 100%);\r
      color: var(--ink);\r
      font-family: "Cormorant Garamond", Didot, "Times New Roman", serif;\r
      -webkit-font-smoothing: antialiased;\r
    }\r
\r
    main {\r
      width: 100%;\r
      height: 100%;\r
      display: grid;\r
      place-items: center;\r
      padding: clamp(12px, 3vmin, 28px);\r
    }\r
\r
    #cert {\r
      position: relative;\r
      width: min(100%, 720px);\r
      aspect-ratio: 1.08 / 1;\r
      max-height: min(100%, 720px);\r
      display: flex;\r
      flex-direction: column;\r
      align-items: center;\r
      justify-content: center;\r
      gap: clamp(10px, 2.4vmin, 18px);\r
      padding: clamp(16px, 4vmin, 36px);\r
      border-radius: 3px;\r
      background:\r
        repeating-linear-gradient(0deg, rgba(31, 58, 48, 0.045) 0 0.5px, transparent 0.5px 6px),\r
        linear-gradient(168deg, #f8f3e6 0%, var(--sheet) 40%, var(--sheet2) 100%);\r
      box-shadow:\r
        0 0 0 1px rgba(31, 58, 48, 0.13),\r
        0 1px 0 rgba(255, 255, 255, 0.55) inset,\r
        0 30px 60px -34px rgba(22, 38, 28, 0.62),\r
        0 3px 8px rgba(22, 38, 28, 0.09);\r
    }\r
\r
    #plate {\r
      position: absolute;\r
      inset: 0;\r
      width: 100%;\r
      height: 100%;\r
      display: block;\r
      border-radius: inherit;\r
      pointer-events: none;\r
    }\r
\r
    .face {\r
      position: relative;\r
      z-index: 1;\r
      display: flex;\r
      flex-direction: column;\r
      align-items: center;\r
      gap: clamp(10px, 2.2vmin, 16px);\r
      width: min(100%, 420px);\r
      text-align: center;\r
    }\r
\r
    .mark {\r
      font-family: "IBM Plex Mono", ui-monospace, monospace;\r
      font-size: clamp(9px, 1.7vmin, 11px);\r
      letter-spacing: 0.24em;\r
      text-transform: uppercase;\r
      color: var(--ink-4);\r
    }\r
\r
    h1 {\r
      margin: 0;\r
      font-size: clamp(22px, 4.8vmin, 34px);\r
      font-weight: 500;\r
      letter-spacing: 0.02em;\r
      line-height: 1;\r
    }\r
\r
    h1 em {\r
      font-style: normal;\r
      color: var(--ink-6);\r
    }\r
\r
    #medal {\r
      position: relative;\r
      width: min(58vmin, 280px);\r
      height: min(58vmin, 280px);\r
      border-radius: 50%;\r
      flex: none;\r
    }\r
\r
    #rosette,\r
    #drift {\r
      position: absolute;\r
      inset: 0;\r
      width: 100%;\r
      height: 100%;\r
      display: block;\r
      pointer-events: none;\r
    }\r
\r
    .caption {\r
      font-family: "IBM Plex Mono", ui-monospace, monospace;\r
      font-size: clamp(9px, 1.7vmin, 11px);\r
      letter-spacing: 0.22em;\r
      text-transform: uppercase;\r
      color: var(--ink-4);\r
    }\r
\r
    @media (max-width: 520px), (max-height: 560px) {\r
      #cert {\r
        aspect-ratio: auto;\r
        height: 100%;\r
        max-height: none;\r
      }\r
\r
      #medal {\r
        width: min(62vmin, 240px);\r
        height: min(62vmin, 240px);\r
      }\r
    }\r
  </style>\r
</head>\r
<body>\r
  <main>\r
    <article id="cert" aria-label="Kinetic Lathe certificate">\r
      <canvas id="plate" aria-hidden="true"></canvas>\r
      <div class="face">\r
        <div class="mark">Kinetic Lathe</div>\r
        <figure id="medal">\r
          <canvas id="rosette" aria-hidden="true"></canvas>\r
          <canvas id="drift" aria-hidden="true"></canvas>\r
        </figure>\r
        <h1>Matrix 92 · Cam <em id="barName">C</em></h1>\r
        <div class="caption">Primary cam · <span id="capBar">C</span></div>\r
      </div>\r
    </article>\r
  </main>\r
<script>\r
(() => {\r
  "use strict";\r
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;\r
  const TAU = Math.PI * 2;\r
  const INK = "rgba(31,58,48,";\r
  const ink = (a) => INK + a + ")";\r
  const SUB = "#f5efdf";\r
\r
  const cert = document.getElementById("cert");\r
  const medal = document.getElementById("medal");\r
  const cPlate = document.getElementById("plate");\r
  const cRose = document.getElementById("rosette");\r
  const cDrift = document.getElementById("drift");\r
  const ctxP = cPlate.getContext("2d");\r
  const ctxR = cRose.getContext("2d");\r
  const ctxD = cDrift.getContext("2d");\r
  if (!ctxP || !ctxR || !ctxD) return;\r
\r
  const BARS = [\r
    { id: "A", m: 7, m2: 13, m3: 9 },\r
    { id: "B", m: 9, m2: 15, m3: 12 },\r
    { id: "C", m: 11, m2: 19, m3: 14 },\r
    { id: "D", m: 15, m2: 23, m3: 18 },\r
  ];\r
  let sel = 2;\r
\r
  function fit(canvas, ctx, w, h) {\r
    const S = Math.min(window.devicePixelRatio || 1, 2);\r
    const W = Math.max(2, Math.round(w * S));\r
    const H = Math.max(2, Math.round(h * S));\r
    if (canvas.width !== W || canvas.height !== H) {\r
      canvas.width = W;\r
      canvas.height = H;\r
    }\r
    ctx.setTransform(S, 0, 0, S, 0, 0);\r
    ctx.clearRect(0, 0, w, h);\r
  }\r
\r
  function circleOutline(cx, cy, r, samples) {\r
    const pts = new Array(samples);\r
    for (let i = 0; i < samples; i++) {\r
      const th = (i / samples) * TAU;\r
      pts[i] = [cx + Math.cos(th) * r, cy + Math.sin(th) * r];\r
    }\r
    return pts;\r
  }\r
\r
  function rectOutline(x, y, w, h, r) {\r
    const pts = [];\r
    const push = (px, py) => {\r
      const l = pts[pts.length - 1];\r
      if (l && Math.abs(l[0] - px) < 1e-4 && Math.abs(l[1] - py) < 1e-4) return;\r
      pts.push([px, py]);\r
    };\r
    const seg = (x0, y0, xe, ye) => {\r
      const n = Math.max(2, Math.round(Math.hypot(xe - x0, ye - y0) / 4));\r
      for (let i = 0; i <= n; i++) push(x0 + ((xe - x0) * i) / n, y0 + ((ye - y0) * i) / n);\r
    };\r
    const arc = (cx, cy, a0, a1) => {\r
      const n = Math.max(7, Math.round((Math.abs(a1 - a0) * r) / 1.6));\r
      for (let i = 0; i <= n; i++) {\r
        const a = a0 + ((a1 - a0) * i) / n;\r
        push(cx + Math.cos(a) * r, cy + Math.sin(a) * r);\r
      }\r
    };\r
    const x1 = x + w;\r
    const y1 = y + h;\r
    const HP = Math.PI / 2;\r
    seg(x + r, y, x1 - r, y);\r
    arc(x1 - r, y + r, -HP, 0);\r
    seg(x1, y + r, x1, y1 - r);\r
    arc(x1 - r, y1 - r, 0, HP);\r
    seg(x1 - r, y1, x + r, y1);\r
    arc(x + r, y1 - r, HP, Math.PI);\r
    seg(x, y1 - r, x, y + r);\r
    arc(x + r, y + r, Math.PI, Math.PI * 1.5);\r
    return pts;\r
  }\r
\r
  function rail(pts, M) {\r
    const nP = pts.length;\r
    const cum = new Float64Array(nP + 1);\r
    for (let i = 1; i <= nP; i++) {\r
      const p = pts[i % nP];\r
      const q = pts[i - 1];\r
      cum[i] = cum[i - 1] + Math.hypot(p[0] - q[0], p[1] - q[1]);\r
    }\r
    const L = cum[nP];\r
    const out = new Array(M);\r
    let j = 0;\r
    for (let i = 0; i < M; i++) {\r
      const target = (i / M) * L;\r
      while (j < nP - 1 && cum[j + 1] < target) j++;\r
      const seg = cum[j + 1] - cum[j] || 1;\r
      const u = (target - cum[j]) / seg;\r
      const p = pts[j];\r
      const q = pts[(j + 1) % nP];\r
      out[i] = [\r
        p[0] + (q[0] - p[0]) * u,\r
        p[1] + (q[1] - p[1]) * u,\r
        (q[1] - p[1]) / seg,\r
        -(q[0] - p[0]) / seg,\r
      ];\r
    }\r
    return out;\r
  }\r
\r
  function band(ctx, r, o) {\r
    const M = r.length;\r
    ctx.lineWidth = o.lw;\r
    ctx.strokeStyle = ink(o.alpha);\r
    ctx.beginPath();\r
    for (let k = 0; k < o.K; k++) {\r
      const ph = (o.phase || 0) + (k / o.K) * TAU;\r
      for (let i = 0; i <= M; i++) {\r
        const p = r[i % M];\r
        const u = (i % M) / M;\r
        const off = o.amp * Math.sin(o.waves * u * TAU + ph);\r
        const x = p[0] + p[2] * off;\r
        const y = p[1] + p[3] * off;\r
        if (i) ctx.lineTo(x, y);\r
        else ctx.moveTo(x, y);\r
      }\r
    }\r
    ctx.stroke();\r
  }\r
\r
  function railLine(ctx, r, off, alpha, lw) {\r
    const M = r.length;\r
    ctx.lineWidth = lw;\r
    ctx.strokeStyle = ink(alpha);\r
    ctx.beginPath();\r
    for (let i = 0; i <= M; i++) {\r
      const p = r[i % M];\r
      const x = p[0] + p[2] * off;\r
      const y = p[1] + p[3] * off;\r
      if (i) ctx.lineTo(x, y);\r
      else ctx.moveTo(x, y);\r
    }\r
    ctx.stroke();\r
  }\r
\r
  function rosette(ctx, cx, cy, o) {\r
    const n = o.n;\r
    const pts = o.pts;\r
    const m = o.m;\r
    const d = o.d;\r
    const dir = o.dir || 1;\r
    const shrink = o.shrink === undefined ? 0.06 : o.shrink;\r
    ctx.lineWidth = o.lw;\r
    ctx.strokeStyle = ink(o.alpha);\r
    ctx.lineJoin = "round";\r
    ctx.beginPath();\r
    for (let k = 0; k < n; k++) {\r
      const f = k / n;\r
      const phi = (o.phase || 0) + dir * f * TAU;\r
      const a = o.A * (1 - shrink * f);\r
      for (let i = 0; i <= pts; i++) {\r
        const t = (i / pts) * TAU;\r
        const x = cx + a * Math.cos(t) + d * Math.cos(m * t + phi);\r
        const y = cy + a * Math.sin(t) - d * Math.sin(m * t + phi);\r
        if (i) ctx.lineTo(x, y);\r
        else ctx.moveTo(x, y);\r
      }\r
    }\r
    ctx.stroke();\r
  }\r
\r
  function waveField(ctx, w, h) {\r
    ctx.lineWidth = 0.5;\r
    ctx.strokeStyle = ink(0.075);\r
    const pitch = 6.2;\r
    const N = Math.ceil(h / pitch) + 2;\r
    const step = 7;\r
    ctx.beginPath();\r
    for (let i = 0; i < N; i++) {\r
      const y0 = i * pitch - 3;\r
      const ph = i * 0.44;\r
      for (let x = 0; x <= w; x += step) {\r
        const y =\r
          y0 +\r
          3.3 * Math.sin(x * 0.0139 + ph) +\r
          1.9 * Math.sin(x * 0.0327 - ph * 1.7) +\r
          0.9 * Math.sin(x * 0.0715 + ph * 0.6);\r
        if (x) ctx.lineTo(x, y);\r
        else ctx.moveTo(x, y);\r
      }\r
    }\r
    ctx.stroke();\r
  }\r
\r
  function rand32(a) {\r
    return function () {\r
      a |= 0;\r
      a = (a + 0x6d2b79f5) | 0;\r
      let t = Math.imul(a ^ (a >>> 15), 1 | a);\r
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;\r
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\r
    };\r
  }\r
\r
  function drawPlate() {\r
    const w = cert.clientWidth;\r
    const h = cert.clientHeight;\r
    if (!w || !h) return;\r
    fit(cPlate, ctxP, w, h);\r
    ctxP.fillStyle = SUB;\r
    ctxP.fillRect(0, 0, w, h);\r
\r
    let g = ctxP.createRadialGradient(w * 0.28, h * 0.16, 8, w * 0.28, h * 0.16, Math.max(w, h) * 0.95);\r
    g.addColorStop(0, "rgba(255,252,240,.85)");\r
    g.addColorStop(1, "rgba(255,252,240,0)");\r
    ctxP.fillStyle = g;\r
    ctxP.fillRect(0, 0, w, h);\r
    g = ctxP.createRadialGradient(w * 0.88, h * 0.94, 8, w * 0.88, h * 0.94, Math.max(w, h) * 0.85);\r
    g.addColorStop(0, ink(0.06));\r
    g.addColorStop(1, ink(0));\r
    ctxP.fillStyle = g;\r
    ctxP.fillRect(0, 0, w, h);\r
\r
    const rnd = rand32(4409);\r
    for (let i = 0; i < 1100; i++) {\r
      ctxP.fillStyle = ink(0.018 + rnd() * 0.05);\r
      ctxP.fillRect(rnd() * w, rnd() * h, 1, rnd() < 0.12 ? 2 : 1);\r
    }\r
\r
    waveField(ctxP, w, h);\r
\r
    const narrow = w < 520;\r
    const inset = narrow ? 7 : 10;\r
    const half = narrow ? 3.1 : 3.8;\r
    const br = rail(\r
      rectOutline(inset + half, inset + half, w - 2 * (inset + half), h - 2 * (inset + half), narrow ? 5 : 7),\r
      narrow ? 760 : 1240,\r
    );\r
    band(ctxP, br, { amp: half, waves: narrow ? 54 : 116, K: 9, alpha: 0.3, lw: 0.5 });\r
    railLine(ctxP, br, -half - 1.9, 0.34, 0.6);\r
    railLine(ctxP, br, half + 1.9, 0.3, 0.5);\r
    railLine(ctxP, br, half + 4.4, 0.13, 0.5);\r
  }\r
\r
  function drawRosettes() {\r
    const w = medal.clientWidth;\r
    const h = medal.clientHeight;\r
    if (!w || !h) return;\r
    fit(cRose, ctxR, w, h);\r
    const cx = w / 2;\r
    const cy = h / 2;\r
    const R = Math.min(w, h) / 2;\r
    const bar = BARS[sel];\r
    const small = R < 130;\r
\r
    const g = ctxR.createRadialGradient(cx, cy, R * 0.06, cx, cy, R);\r
    g.addColorStop(0, "rgba(249,245,234,.92)");\r
    g.addColorStop(0.76, "rgba(249,245,234,.84)");\r
    g.addColorStop(1, "rgba(249,245,234,0)");\r
    ctxR.fillStyle = g;\r
    ctxR.beginPath();\r
    ctxR.arc(cx, cy, R, 0, TAU);\r
    ctxR.fill();\r
\r
    const ring = rail(circleOutline(cx, cy, R * 0.93, 640), small ? 460 : 620);\r
    band(ctxR, ring, { amp: R * 0.036, waves: (bar.m + 1) * 5, K: 7, alpha: 0.3, lw: 0.5 });\r
    railLine(ctxR, ring, -R * 0.036 - 1.8, 0.34, 0.6);\r
    railLine(ctxR, ring, R * 0.036 + 1.8, 0.28, 0.5);\r
\r
    rosette(ctxR, cx, cy, {\r
      A: R * 0.655,\r
      d: R * 0.215,\r
      m: bar.m,\r
      n: small ? 44 : 58,\r
      pts: small ? 340 : 470,\r
      alpha: 0.42,\r
      lw: 0.5,\r
      shrink: 0.035,\r
      phase: 0.2,\r
    });\r
    rosette(ctxR, cx, cy, {\r
      A: R * 0.335,\r
      d: R * 0.115,\r
      m: bar.m2,\r
      n: small ? 34 : 44,\r
      pts: small ? 280 : 380,\r
      alpha: 0.38,\r
      lw: 0.5,\r
      dir: -1,\r
      shrink: 0.05,\r
      phase: 0.9,\r
    });\r
\r
    ctxR.beginPath();\r
    ctxR.arc(cx, cy, R * 0.07, 0, TAU);\r
    ctxR.fillStyle = "rgba(249,245,234,.86)";\r
    ctxR.fill();\r
    ctxR.lineWidth = 0.6;\r
    ctxR.strokeStyle = ink(0.32);\r
    ctxR.stroke();\r
    ctxR.beginPath();\r
    ctxR.arc(cx, cy, R * 0.04, 0, TAU);\r
    ctxR.strokeStyle = ink(0.24);\r
    ctxR.lineWidth = 0.5;\r
    ctxR.stroke();\r
  }\r
\r
  let phase = 0;\r
  function drawDrift() {\r
    const w = medal.clientWidth;\r
    const h = medal.clientHeight;\r
    if (!w || !h) return;\r
    fit(cDrift, ctxD, w, h);\r
    const cx = w / 2;\r
    const cy = h / 2;\r
    const R = Math.min(w, h) / 2;\r
    const bar = BARS[sel];\r
    const small = R < 130;\r
    rosette(ctxD, cx, cy, {\r
      A: R * 0.515,\r
      d: R * 0.165,\r
      m: bar.m3,\r
      n: small ? 26 : 34,\r
      pts: small ? 240 : 320,\r
      alpha: 0.3,\r
      lw: 0.5,\r
      shrink: 0.03,\r
      phase,\r
    });\r
  }\r
\r
  const elBarName = document.getElementById("barName");\r
  const elCapBar = document.getElementById("capBar");\r
\r
  function paintLabels() {\r
    const b = BARS[sel];\r
    elBarName.textContent = b.id;\r
    elCapBar.textContent = b.id;\r
  }\r
\r
  function drawAll() {\r
    drawPlate();\r
    drawRosettes();\r
    drawDrift();\r
  }\r
\r
  paintLabels();\r
  drawAll();\r
\r
  let timer = 0;\r
  let onScreen = true;\r
  let camTimer = 0;\r
\r
  function tick() {\r
    timer = 0;\r
    phase += 0.019;\r
    if (phase > TAU) phase -= TAU;\r
    drawDrift();\r
    schedule();\r
  }\r
\r
  function schedule() {\r
    if (timer || reduce || !onScreen || document.hidden) return;\r
    timer = setTimeout(tick, 140);\r
  }\r
\r
  function halt() {\r
    if (timer) {\r
      clearTimeout(timer);\r
      timer = 0;\r
    }\r
  }\r
\r
  function cycleCam() {\r
    if (reduce || document.hidden || !onScreen) return;\r
    sel = (sel + 1) % BARS.length;\r
    paintLabels();\r
    drawRosettes();\r
    drawDrift();\r
  }\r
\r
  if ("IntersectionObserver" in window) {\r
    new IntersectionObserver(\r
      (entries) => {\r
        onScreen = entries[0].isIntersecting;\r
        if (onScreen) schedule();\r
        else halt();\r
      },\r
      { threshold: 0.02 },\r
    ).observe(cert);\r
  } else {\r
    schedule();\r
  }\r
\r
  document.addEventListener("visibilitychange", () => {\r
    if (document.hidden) halt();\r
    else schedule();\r
  });\r
  window.addEventListener("pagehide", halt);\r
\r
  let rt = 0;\r
  window.addEventListener("resize", () => {\r
    clearTimeout(rt);\r
    rt = setTimeout(drawAll, 120);\r
  });\r
\r
  if (!reduce) camTimer = setInterval(cycleCam, 4200);\r
  schedule();\r
\r
  if (document.fonts && document.fonts.ready) {\r
    document.fonts.ready.then(drawAll).catch(() => {});\r
  }\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,T=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">\r
    <title>Lumina Weavers · Kinetic Textiles, Kyoto</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
</head>\r
<body class="text-[#e8dcc4] overflow-hidden antialiased selection:bg-[#b02330] selection:text-white font-serif" style="background: radial-gradient(120% 100% at 50% 30%, #2a1113 0%, #1a0a0c 55%, #0f0607 100%); height: 100dvh; width: 100vw;">\r
\r
    <!-- Aura Asset Background -->\r
    <div class="fixed inset-0 pointer-events-none z-0 bg-cover bg-center opacity-[0.15] mix-blend-screen" style="background-image: url('https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/fa51902b-c2a4-4c33-a96e-a8f1ef67edc6_1600w.jpg');"></div>\r
\r
    <!-- Stage / Background -->\r
    <div class="fixed inset-0 overflow-hidden z-0">\r
        <canvas id="cloth" class="absolute inset-0 w-full h-full block pointer-events-none"></canvas>\r
        <div class="absolute inset-0 pointer-events-none" style="background: radial-gradient(90% 80% at 50% 46%, transparent 55%, rgba(10,5,6,.72) 100%);"></div>\r
    </div>\r
\r
    <!-- UI Overlay -->\r
    <div class="absolute inset-0 z-10 flex flex-col p-6 md:p-12 pointer-events-none font-sans">\r
        \r
        <!-- Header -->\r
        <header class="flex justify-between items-center w-full pointer-events-auto">\r
            <div class="overflow-hidden">\r
                <div class="reveal-item opacity-0 translate-y-8 text-xs tracking-[0.28em] uppercase text-[#b99a8f] font-medium">\r
                    Est. 2024 · Kyoto, Japan\r
                </div>\r
            </div>\r
            <nav class="hidden md:flex gap-8">\r
                <div class="overflow-hidden">\r
                    <a href="#library" class="reveal-item block opacity-0 translate-y-8 text-xs tracking-widest uppercase text-[#e8dcc4]/80 hover:text-white transition-colors duration-300">Material Library</a>\r
                </div>\r
                <div class="overflow-hidden">\r
                    <a href="#trade" class="reveal-item block opacity-0 translate-y-8 text-xs tracking-widest uppercase text-[#e8dcc4]/80 hover:text-white transition-colors duration-300">Partnerships</a>\r
                </div>\r
                <div class="overflow-hidden">\r
                    <a href="#mill" class="reveal-item block opacity-0 translate-y-8 text-xs tracking-widest uppercase text-[#e8dcc4]/80 hover:text-white transition-colors duration-300">The Studio</a>\r
                </div>\r
            </nav>\r
        </header>\r
\r
        <!-- Footer / Content -->\r
        <div class="mt-auto flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8 pointer-events-auto w-full">\r
            \r
            <div class="max-w-md space-y-6">\r
                <div>\r
                    <p class="word-reveal text-sm md:text-base leading-relaxed text-[#e8dcc4]/90">\r
                        <strong class="text-white font-semibold block mb-1 text-base md:text-lg tracking-tight font-serif">Kinetic textiles, rendered to order.</strong>\r
                        Every meter is simulated on bespoke kinetic engines. Digital threads, authentic physics, designed for infinite virtual environments.\r
                    </p>\r
                </div>\r
                \r
                <div class="overflow-hidden pt-2">\r
                    <div class="reveal-item opacity-0 translate-y-8 inline-block rounded-sm p-[1px] bg-gradient-to-b from-white/30 via-[#e03848]/30 to-[#7c1622]/10 shadow-[0_10px_30px_rgba(124,22,34,0.4)] transition-transform duration-300 hover:-translate-y-0.5 group">\r
                        <a href="#commission" class="flex items-center gap-3 bg-[#b02330] group-hover:bg-[#961c27] text-white px-6 py-3 rounded-[1px] text-sm font-semibold tracking-wide transition-colors relative overflow-hidden">\r
                            <span class="relative z-10">Commission a textile</span>\r
                            <iconify-icon icon="solar:arrow-right-linear" width="18" class="relative z-10 transition-transform group-hover:translate-x-1"></iconify-icon>\r
                            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>\r
                        </a>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <div class="text-left sm:text-right mt-8 sm:mt-0">\r
                <div class="word-reveal text-xs tracking-[0.24em] uppercase text-[#b99a8f] leading-[1.9] font-medium">\r
                    Vector &amp; matrix<br>\r
                    No. 42 azure thread<br>\r
                    Node 7 · Grid 2024\r
                </div>\r
            </div>\r
\r
        </div>\r
    </div>\r
\r
    <script>\r
        // --- GSAP Animation ---\r
        document.addEventListener("DOMContentLoaded", () => {\r
            gsap.registerPlugin(ScrollTrigger);\r
            \r
            // Standard reveals\r
            gsap.to(".reveal-item", {\r
                y: 0,\r
                opacity: 1,\r
                duration: 1.2,\r
                stagger: 0.1,\r
                ease: "power3.out",\r
                delay: 0.2\r
            });\r
\r
            // Masked Word Reveal implementation\r
            document.querySelectorAll('.word-reveal').forEach(node => {\r
                function wrapWords(el) {\r
                    const childNodes = Array.from(el.childNodes);\r
                    childNodes.forEach(child => {\r
                        if (child.nodeType === 3) {\r
                            const words = child.nodeValue.split(/(\\s+)/);\r
                            const fragment = document.createDocumentFragment();\r
                            words.forEach(word => {\r
                                if (word.trim().length > 0) {\r
                                    const wrapper = document.createElement('span');\r
                                    wrapper.className = 'inline-flex overflow-hidden pb-1 -mb-1';\r
                                    const inner = document.createElement('span');\r
                                    inner.className = 'word-anim translate-y-[110%] opacity-0 inline-block';\r
                                    inner.textContent = word;\r
                                    wrapper.appendChild(inner);\r
                                    fragment.appendChild(wrapper);\r
                                } else {\r
                                    fragment.appendChild(document.createTextNode(word));\r
                                }\r
                            });\r
                            el.replaceChild(fragment, child);\r
                        } else if (child.nodeType === 1) {\r
                            wrapWords(child);\r
                        }\r
                    });\r
                }\r
                wrapWords(node);\r
\r
                // ScrollTrigger staggered reveal\r
                gsap.to(node.querySelectorAll('.word-anim'), {\r
                    y: 0,\r
                    opacity: 1,\r
                    duration: 0.9,\r
                    stagger: 0.02,\r
                    ease: "power4.out",\r
                    delay: 0.3,\r
                    scrollTrigger: {\r
                        trigger: node,\r
                        start: "top 95%",\r
                    }\r
                });\r
            });\r
        });\r
\r
        // --- Three.js Cloth Simulation ---\r
        (() => {\r
            const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;\r
            const canvas = document.getElementById('cloth');\r
            if (!window.THREE) return;\r
\r
            // Generate Woven Texture\r
            function makeClothTexture() {\r
                const W = 1280, H = 800;\r
                const c = document.createElement('canvas'); \r
                c.width = W; \r
                c.height = H;\r
                const x = c.getContext('2d');\r
                \r
                // Ivory ground gradient\r
                const g = x.createLinearGradient(0, 0, 0, H);\r
                g.addColorStop(0, '#efe6d4'); \r
                g.addColorStop(0.5, '#e9dfca'); \r
                g.addColorStop(1, '#e3d7bf');\r
                x.fillStyle = g; \r
                x.fillRect(0, 0, W, H);\r
\r
                // Crimson hem border\r
                x.strokeStyle = '#a5202c'; \r
                x.lineWidth = 10;\r
                x.strokeRect(46, 46, W-92, H-92);\r
                x.lineWidth = 3; \r
                x.strokeStyle = '#7c1622';\r
                x.strokeRect(66, 66, W-132, H-132);\r
\r
                // Typography\r
                x.fillStyle = '#a5202c';\r
                x.font = 'bold 78px Georgia, "Times New Roman", serif';\r
                x.textAlign = 'center'; \r
                x.textBaseline = 'middle';\r
                x.fillText('L W', W/2, 190);\r
                \r
                x.font = 'normal 20px "Helvetica Neue", Arial, sans-serif';\r
                x.fillStyle = '#7c1622';\r
                x.fillText('· KYOTO ·', W/2, 246);\r
\r
                x.fillStyle = '#9e1e2a';\r
                x.font = 'bold 118px Georgia, "Times New Roman", serif';\r
                x.fillText('LUMINA', W/2, 400);\r
                x.fillText('WEAVERS', W/2, 520);\r
\r
                x.fillStyle = '#7c1622';\r
                x.font = '600 30px "Helvetica Neue", Arial, sans-serif';\r
                x.fillText('K I N E T I C   T E X T I L E S   ·   2 0 2 4', W/2, 626);\r
\r
                // Weave overlay (Thread grid)\r
                x.globalAlpha = 1;\r
                for(let yy=0; yy<H; yy+=3){\r
                    x.strokeStyle = 'rgba(60,30,20,0.05)'; \r
                    x.lineWidth = 1;\r
                    x.beginPath(); x.moveTo(0,yy+.5); x.lineTo(W,yy+.5); x.stroke();\r
                }\r
                for(let xx=0; xx<W; xx+=3){\r
                    x.strokeStyle = 'rgba(255,250,235,0.06)'; \r
                    x.lineWidth = 1;\r
                    x.beginPath(); x.moveTo(xx+.5,0); x.lineTo(xx+.5,H); x.stroke();\r
                }\r
\r
                // Fabric Slub Noise\r
                const id = x.getImageData(0, 0, W, H), d = id.data;\r
                for(let i=0; i<d.length; i+=4){\r
                    const n = (Math.random()*2-1)*10;\r
                    d[i]+=n; d[i+1]+=n; d[i+2]+=n;\r
                }\r
                x.putImageData(id, 0, 0);\r
\r
                const tex = new THREE.CanvasTexture(c);\r
                tex.anisotropy = 4; \r
                tex.colorSpace = THREE.SRGBColorSpace;\r
                return tex;\r
            }\r
\r
            // Scene Setup\r
            const scene = new THREE.Scene();\r
            const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });\r
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
            let camera;\r
\r
            const BW = 4.4, BH = 2.75; \r
            const GX = 40, GY = 26;\r
            const geo = new THREE.PlaneGeometry(BW, BH, GX, GY);\r
            const mat = new THREE.MeshPhongMaterial({\r
                map: makeClothTexture(), \r
                side: THREE.DoubleSide,\r
                shininess: 6, \r
                specular: 0x2a1410, \r
                color: 0xffffff\r
            });\r
            const mesh = new THREE.Mesh(geo, mat); \r
            scene.add(mesh);\r
\r
            // Lighting\r
            scene.add(new THREE.AmbientLight(0xffe9d0, 0.62));\r
            const key = new THREE.DirectionalLight(0xfff0dc, 1.15); \r
            key.position.set(-3, 3.5, 3.2); \r
            scene.add(key);\r
            const rim = new THREE.DirectionalLight(0xb02330, 0.42); \r
            rim.position.set(3, -1.5, 2.0); \r
            scene.add(rim);\r
\r
            // Verlet Physics Data\r
            const pos = geo.attributes.position;\r
            const N = (GX + 1) * (GY + 1);\r
            const cur = new Float32Array(N * 3), prev = new Float32Array(N * 3), rest = new Float32Array(N * 3);\r
            const pinned = new Uint8Array(N);\r
            \r
            for(let i=0; i<N; i++){\r
                const ax = pos.getX(i), ay = pos.getY(i), az = 0;\r
                cur[i*3] = prev[i*3] = rest[i*3] = ax;\r
                cur[i*3+1] = prev[i*3+1] = rest[i*3+1] = ay;\r
                cur[i*3+2] = prev[i*3+2] = rest[i*3+2] = az;\r
            }\r
            \r
            for(let ix=0; ix<=GX; ix++){ pinned[ix] = 1; }\r
            const idx = (ix, iy) => ix + iy * (GX + 1);\r
\r
            const restH = BW / GX, restV = BH / GY;\r
            const GRAV = -3.1, DAMP = 0.985, DT = 0.016;\r
\r
            function wind(ix, iy, t) {\r
                const cx = ix / GX, cy = iy / GY;\r
                const travel = t * 1.7 - cy * 4.2;\r
                const gust = 0.6 + 0.42 * Math.sin(t * 0.6) + 0.18 * Math.sin(t * 1.9 + 1.3);\r
                const amp = 4.3 * cy;\r
                const fz = (Math.sin(travel + cx * 3.3) + 0.5 * Math.sin(travel * 1.7 + cx * 6.0)) * amp * gust;\r
                const fx = Math.sin(t * 0.9 + cy * 2.2) * 0.6 * cy;\r
                const fy = -0.4 * cy;\r
                return [fx, fy, fz];\r
            }\r
\r
            function step(t) {\r
                for(let iy=0; iy<=GY; iy++){\r
                    for(let ix=0; ix<=GX; ix++){\r
                        const i = idx(ix, iy);\r
                        if(pinned[i]) continue;\r
                        const [fx, fy, fz] = wind(ix, iy, t);\r
                        for(let k=0; k<3; k++){\r
                            const j = i * 3 + k;\r
                            const a = (k===0 ? fx : k===1 ? (fy+GRAV) : fz);\r
                            const v = (cur[j] - prev[j]) * DAMP;\r
                            prev[j] = cur[j];\r
                            cur[j] = cur[j] + v + a * DT * DT;\r
                        }\r
                    }\r
                }\r
                \r
                for(let it=0; it<3; it++){\r
                    for(let iy=0; iy<=GY; iy++){\r
                        for(let ix=0; ix<GX; ix++){ solve(idx(ix,iy), idx(ix+1,iy), restH); }\r
                    }\r
                    for(let iy=0; iy<GY; iy++){\r
                        for(let ix=0; ix<=GX; ix++){ solve(idx(ix,iy), idx(ix,iy+1), restV); }\r
                    }\r
                }\r
                \r
                for(let ix=0; ix<=GX; ix++){\r
                    const i = ix;\r
                    cur[i*3] = rest[i*3]; cur[i*3+1] = rest[i*3+1]; cur[i*3+2] = rest[i*3+2];\r
                    prev[i*3] = rest[i*3]; prev[i*3+1] = rest[i*3+1]; prev[i*3+2] = rest[i*3+2];\r
                }\r
            }\r
\r
            function solve(a, b, rl) {\r
                const ax = cur[a*3], ay = cur[a*3+1], az = cur[a*3+2];\r
                const bx = cur[b*3], by = cur[b*3+1], bz = cur[b*3+2];\r
                let dx = bx - ax, dy = by - ay, dz = bz - az;\r
                const d = Math.sqrt(dx*dx + dy*dy + dz*dz) || 1e-6;\r
                const diff = (d - rl) / d * 0.5;\r
                dx *= diff; dy *= diff; dz *= diff;\r
                \r
                const pa = pinned[a], pb = pinned[b];\r
                if(!pa && !pb){ \r
                    cur[a*3]+=dx; cur[a*3+1]+=dy; cur[a*3+2]+=dz; \r
                    cur[b*3]-=dx; cur[b*3+1]-=dy; cur[b*3+2]-=dz; \r
                }\r
                else if(pa && !pb){ cur[b*3]-=dx*2; cur[b*3+1]-=dy*2; cur[b*3+2]-=dz*2; }\r
                else if(!pa && pb){ cur[a*3]+=dx*2; cur[a*3+1]+=dy*2; cur[a*3+2]+=dz*2; }\r
            }\r
\r
            function commit() {\r
                for(let i=0; i<N; i++){ pos.setXYZ(i, cur[i*3], cur[i*3+1], cur[i*3+2]); }\r
                pos.needsUpdate = true;\r
                geo.computeVertexNormals();\r
            }\r
\r
            function fit() {\r
                const w = window.innerWidth, h = window.innerHeight;\r
                renderer.setSize(w, h, false);\r
                const aspect = w / h;\r
                camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 100);\r
                const vFit = (BH/2) / Math.tan(42 * Math.PI / 360);\r
                const hFit = (BW/2) / Math.tan(42 * Math.PI / 360) / aspect;\r
                camera.position.set(0, 0.05, Math.max(vFit, hFit) * 1.16 + 0.4);\r
                camera.lookAt(0, 0, 0);\r
            }\r
            \r
            window.addEventListener('resize', fit); \r
            fit();\r
\r
            let running = false, raf = 0, t = 0;\r
            function loop() {\r
                if(!running) return;\r
                t += DT; \r
                step(t); \r
                commit();\r
                renderer.render(scene, camera);\r
                raf = requestAnimationFrame(loop);\r
            }\r
            \r
            function start() { if(running)return; running=true; raf=requestAnimationFrame(loop); }\r
            function stop() { running=false; cancelAnimationFrame(raf); }\r
\r
            if(reduce) {\r
                for(let s=0; s<220; s++) step(s*DT);\r
                commit(); \r
                renderer.render(scene, camera);\r
            } else {\r
                for(let s=0; s<40; s++) step(s*DT);\r
                t = 40 * DT;\r
                start();\r
                document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());\r
            }\r
        })();\r
    <\/script>\r
</body>\r
</html>`,C=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Nexus - Unified Ecosystem</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <!-- GSAP for Animations -->\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
</head>\r
<body class="bg-black text-white font-sans min-h-screen overflow-x-hidden antialiased selection:bg-red-500/30 flex flex-col relative" style="font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">\r
\r
    <!-- WebGL Background -->\r
    <canvas id="glcanvas" class="fixed inset-0 w-full h-full -z-20"></canvas>\r
\r
    <!-- Overlay structural lines to match reference -->\r
    <div class="fixed inset-0 pointer-events-none -z-10 w-full h-full">\r
        <!-- Thin angled lines behind logo area -->\r
        <div class="absolute top-0 left-0 w-[600px] h-[600px] border-l border-t border-white/5 origin-top-left rotate-[15deg] translate-x-[-100px] translate-y-[-100px]"></div>\r
        <div class="absolute top-0 left-0 w-[800px] h-[800px] border-l border-white/5 origin-top-left rotate-[-25deg] translate-x-[200px] translate-y-[-50px]"></div>\r
        <!-- Horizontal grid line -->\r
        <div class="absolute top-[20%] w-full border-t border-white/5"></div>\r
    </div>\r
\r
    <!-- Main Content Layout -->\r
    <div class="flex-1 flex flex-col relative z-10 w-full max-w-[1600px] mx-auto min-h-screen border-l border-r border-white/10">\r
        \r
        <!-- Hero Section -->\r
        <main class="flex-1 flex flex-col lg:flex-row items-center lg:items-center justify-between px-8 sm:px-16 lg:px-24 py-24 lg:py-0 relative">\r
            \r
            <!-- Left: Logo & Title -->\r
            <div class="flex items-center gap-6 group cursor-default w-full lg:w-1/2 mb-20 lg:mb-0">\r
                <!-- Abstract Geometric Icon -->\r
                <svg width="72" height="72" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="text-white transform group-hover:scale-105 transition-transform duration-500 ease-out" style="flex-shrink: 0;">\r
                    <path d="M10 20 L50 40 L90 10 L80 50 L95 85 L50 60 L15 90 L25 50 Z" fill="currentColor"/>\r
                    <path d="M50 40 L50 60" stroke="black" stroke-width="2"/>\r
                    <path d="M10 20 L50 60" stroke="black" stroke-width="2"/>\r
                </svg>\r
                \r
                <!-- Masked Reveal Title -->\r
                <h1 class="text-7xl sm:text-8xl lg:text-9xl font-semibold tracking-tighter lowercase leading-none flex flex-wrap gap-x-4 gap-y-2 reveal-text">\r
                    <span class="inline-block overflow-hidden pt-2">\r
                        <span class="reveal-word inline-block translate-y-[120%] pb-2">nexus</span>\r
                    </span>\r
                    <span class="inline-block overflow-hidden pt-2">\r
                        <span class="reveal-word inline-block translate-y-[120%] pb-2">flow</span>\r
                    </span>\r
                </h1>\r
            </div>\r
\r
            <!-- Right: Input & Social Proof -->\r
            <div class="w-full lg:w-1/2 flex flex-col items-start lg:items-end relative">\r
                <!-- Offset Input Container -->\r
                <div class="relative group w-full max-w-md">\r
                    <!-- Stylized Shadow/Offset with subtle gradient -->\r
                    <div class="absolute inset-0 bg-gradient-to-br from-[#A63A29] to-[#732215] translate-x-3 translate-y-3 transition-transform duration-300 ease-out group-hover:translate-x-4 group-hover:translate-y-4"></div>\r
                    \r
                    <!-- Input Box with Premium Gradient Border Treatment -->\r
                    <div class="relative z-10 p-[1px] bg-gradient-to-r from-white/40 via-white/10 to-white/30">\r
                        <div class="bg-white flex items-center justify-between p-1 w-full h-[60px] sm:h-[72px]">\r
                            <input type="email" placeholder="Join the waitlist..." class="w-full h-full bg-transparent text-black outline-none px-6 text-base sm:text-lg font-medium placeholder:text-gray-500 placeholder:font-normal" />\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Users Proof -->\r
                <div class="flex flex-row items-center gap-4 mt-10 mr-2">\r
                    <span class="text-sm font-medium tracking-wide">5,102+ early adopters</span>\r
                    <div class="flex -space-x-3">\r
                        <!-- Avatars with Gradient Borders -->\r
                        <div class="w-8 h-8 rounded-full p-[2px] bg-gradient-to-br from-white/50 to-white/10 bg-black shadow-sm">\r
                            <img class="w-full h-full rounded-full object-cover" src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/2f563338-39fa-47ea-9761-658d4f3f84db_1600w.jpg" alt="User avatar">\r
                        </div>\r
                        <div class="w-8 h-8 rounded-full p-[2px] bg-gradient-to-br from-white/50 to-white/10 bg-black shadow-sm">\r
                            <img class="w-full h-full rounded-full object-cover" src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4f5668c5-fc4a-44e0-bc5e-a664189d3c31_1600w.jpg" alt="User avatar">\r
                        </div>\r
                        <div class="w-8 h-8 rounded-full p-[2px] bg-gradient-to-br from-white/50 to-white/10 bg-black shadow-sm">\r
                            <img class="w-full h-full rounded-full object-cover" src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/eca707cc-a5b7-439a-b4fd-247f6106c2e1_1600w.jpg" alt="User avatar">\r
                        </div>\r
                        <div class="w-8 h-8 rounded-full p-[2px] bg-gradient-to-br from-white/50 to-white/10 bg-black shadow-sm">\r
                            <img class="w-full h-full rounded-full object-cover" src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/77415a2e-dcbc-4748-a29d-fced4821881a_1600w.jpg" alt="User avatar">\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
            \r
        </main>\r
\r
        <!-- Structural Horizontal Divider -->\r
        <div class="w-full border-t border-white/20"></div>\r
\r
        <!-- Footer Section -->\r
        <footer class="w-full grid grid-cols-1 lg:grid-cols-12 min-h-[300px]">\r
            \r
            <!-- Footer Left: Brand & Desc -->\r
            <div class="lg:col-span-4 p-8 sm:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-white/20 flex flex-col gap-6">\r
                <div class="flex items-center gap-3">\r
                    <svg width="24" height="24" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="text-white">\r
                        <path d="M10 20 L50 40 L90 10 L80 50 L95 85 L50 60 L15 90 L25 50 Z" fill="currentColor"/>\r
                    </svg>\r
                    <span class="text-base font-semibold tracking-tight">Nexus</span>\r
                </div>\r
                <p class="text-sm text-gray-400 leading-relaxed max-w-[280px]">\r
                    Your unified ecosystem to synchronize thoughts, maintain momentum, and build effortlessly.\r
                </p>\r
            </div>\r
\r
            <!-- Footer Right: Links -->\r
            <div class="lg:col-span-8 p-8 sm:p-12 lg:p-16 grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-8">\r
                <!-- Column 1 -->\r
                <div class="flex flex-col gap-5">\r
                    <h3 class="text-sm font-semibold tracking-tight text-white mb-1">Product</h3>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Capabilities</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Mechanism</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Plans</a>\r
                </div>\r
                \r
                <!-- Column 2 -->\r
                <div class="flex flex-col gap-5">\r
                    <h3 class="text-sm font-semibold tracking-tight text-white mb-1">Company</h3>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Our Story</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Join Us</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Get in Touch</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Media</a>\r
                </div>\r
\r
                <!-- Column 3 -->\r
                <div class="flex flex-col gap-5">\r
                    <h3 class="text-sm font-semibold tracking-tight text-white mb-1">Resources</h3>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Support</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Changelog</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Documentation</a>\r
                </div>\r
            </div>\r
\r
        </footer>\r
    </div>\r
\r
    <!-- Scripts -->\r
    <script>\r
        // --- WebGL Background Animation ---\r
        const canvas = document.getElementById('glcanvas');\r
        const gl = canvas.getContext('webgl');\r
\r
        if (!gl) {\r
            console.error('WebGL not supported');\r
        } else {\r
            // Resize handler\r
            function resize() {\r
                canvas.width = window.innerWidth;\r
                canvas.height = window.innerHeight;\r
                gl.viewport(0, 0, canvas.width, canvas.height);\r
            }\r
            window.addEventListener('resize', resize);\r
            resize();\r
\r
            // Vertex Shader\r
            const vsSource = \`\r
                attribute vec4 aVertexPosition;\r
                void main() {\r
                    gl_Position = aVertexPosition;\r
                }\r
            \`;\r
\r
            // Fragment Shader (Halftone Flow)\r
            const fsSource = \`\r
                precision highp float;\r
                uniform vec2 u_resolution;\r
                uniform float u_time;\r
\r
                mat2 rot(float a) {\r
                    float s = sin(a), c = cos(a);\r
                    return mat2(c, -s, s, c);\r
                }\r
\r
                void main() {\r
                    vec2 uv = gl_FragCoord.xy / u_resolution.xy;\r
                    vec2 p = uv * 2.0 - 1.0;\r
                    p.x *= u_resolution.x / u_resolution.y;\r
\r
                    vec2 flow_uv = p;\r
                    float time = u_time * 0.4;\r
                    \r
                    for(float i = 1.0; i < 4.0; i++) {\r
                        flow_uv *= rot(time * 0.1);\r
                        flow_uv.x += sin(flow_uv.y * 2.0 * i + time) * 0.5;\r
                        flow_uv.y += cos(flow_uv.x * 1.5 * i - time * 0.8) * 0.5;\r
                    }\r
\r
                    float intensity = sin(flow_uv.x * 2.0 + flow_uv.y * 3.0) * 0.5 + 0.5;\r
                    \r
                    vec3 col_dark = vec3(0.02, 0.0, 0.0);\r
                    vec3 col_red = vec3(0.8, 0.1, 0.05);\r
                    vec3 col_bright = vec3(1.0, 0.6, 0.2);\r
                    \r
                    vec3 fluid_color = mix(col_dark, col_red, smoothstep(0.2, 0.6, intensity));\r
                    fluid_color = mix(fluid_color, col_bright, smoothstep(0.7, 1.0, intensity));\r
\r
                    float gridSize = 6.0; \r
                    vec2 grid_uv = gl_FragCoord.xy / gridSize;\r
                    vec2 cell_uv = fract(grid_uv) - 0.5;\r
                    \r
                    float dist = length(cell_uv);\r
                    float radius = intensity * 0.45; \r
                    float dot_mask = smoothstep(radius, radius - 0.1, dist);\r
                    \r
                    vec3 final_color = mix(vec3(0.0), fluid_color, dot_mask);\r
                    final_color += fluid_color * 0.15;\r
\r
                    gl_FragColor = vec4(final_color, 1.0);\r
                }\r
            \`;\r
\r
            function compileShader(gl, type, source) {\r
                const shader = gl.createShader(type);\r
                gl.shaderSource(shader, source);\r
                gl.compileShader(shader);\r
                if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {\r
                    console.error(gl.getShaderInfoLog(shader));\r
                    gl.deleteShader(shader);\r
                    return null;\r
                }\r
                return shader;\r
            }\r
\r
            const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vsSource);\r
            const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);\r
\r
            const program = gl.createProgram();\r
            gl.attachShader(program, vertexShader);\r
            gl.attachShader(program, fragmentShader);\r
            gl.linkProgram(program);\r
            gl.useProgram(program);\r
\r
            const positions = new Float32Array([\r
                -1.0,  1.0,\r
                 1.0,  1.0,\r
                -1.0, -1.0,\r
                 1.0, -1.0,\r
            ]);\r
            const positionBuffer = gl.createBuffer();\r
            gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);\r
            gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);\r
\r
            const positionLocation = gl.getAttribLocation(program, "aVertexPosition");\r
            gl.enableVertexAttribArray(positionLocation);\r
            gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);\r
\r
            const resolutionLocation = gl.getUniformLocation(program, "u_resolution");\r
            const timeLocation = gl.getUniformLocation(program, "u_time");\r
\r
            let startTime = Date.now();\r
            function render() {\r
                gl.uniform2f(resolutionLocation, canvas.width, canvas.height);\r
                gl.uniform1f(timeLocation, (Date.now() - startTime) / 1000.0);\r
                \r
                gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);\r
                requestAnimationFrame(render);\r
            }\r
            render();\r
        }\r
\r
        // --- GSAP ScrollTrigger Masked Word Reveal ---\r
        document.addEventListener("DOMContentLoaded", (event) => {\r
            gsap.registerPlugin(ScrollTrigger);\r
\r
            gsap.to(".reveal-word", {\r
                y: "0%",\r
                duration: 1.2,\r
                stagger: 0.15,\r
                ease: "power4.out",\r
                scrollTrigger: {\r
                    trigger: ".reveal-text",\r
                    start: "top 90%",\r
                }\r
            });\r
        });\r
    <\/script>\r
</body>\r
</html>`,d={hue:0,saturation:1,brightness:1},a={neon:{title:"Animated neon typography",source:A,background:r=>r==="light"?"#f4f4f2":"#090909",targets:[{selector:"#board",role:"ui",width:"1040px"}],presentation:"animated-typography"},luminaWeaversCloth:{title:"Woven Cloth kinetic textile",source:T,background:"#16090b",targets:[{selector:"body > div.fixed.inset-0.overflow-hidden.z-0",role:"background"}],presentation:"woven-cloth-label"},julianVanceNebula:{title:"Julian Vance nebula background",source:E,background:"#09090b",targets:[{selector:"#bg-canvas",role:"background"}]},fluid:{title:"Aura UI fluid background",source:_,background:"#030306",targets:[{selector:"#bg-canvas",role:"background"}]},nexusUnifiedFlow:{title:"Nexus unified halftone flow",source:C,background:"#000000",targets:[{selector:"#glcanvas",role:"background"}]},emberStorm:{title:"Aeonix ember storm",source:k,background:"#080503",targets:[{selector:"#gl",role:"background"}]},engravedCertificate:{title:"Kinetic Lathe certificate",source:S,background:"#ded6c2",targets:[{selector:"#cert",role:"ui",width:"720px"}]}};function p(r,n,e){return Math.min(e,Math.max(n,r))}function u(r,n,e){if(!r.includes(n))throw new Error(`Neuform source adapter could not find: ${n}`);return r.replace(n,e)}function P(r){return[["return { t0: after + 5.6 + frnd() * 7.2, dur: total, segs: segs };","return { t0: after + 1.25 + frnd() * 1.75, dur: total, segs: segs };"],["if (!ev) ev = nextEvent(4.2);","if (!ev) ev = nextEvent(0.55);"],["cap = Math.min((W - W * 0.12) / blockW, (H - H * 0.18) / blockH);","cap = Math.min((W - W * 0.20) / blockW, (H - H * 0.28) / blockH);"],["var y0 = (H - blockH * cap) * 0.48;","var y0 = (H - blockH * cap) / 2;"]].reduce((n,[e,t])=>u(n,e,t),r)}function R(r){return[["x.fillText('L W', W/2, 190);","x.fillText('W C', W/2, 190);"],["x.fillText('· KYOTO ·', W/2, 246);","x.fillText('· WOVEN CLOTH ·', W/2, 246);"],["x.fillText('LUMINA', W/2, 400);","x.fillText('WOVEN', W/2, 400);"],["x.fillText('WEAVERS', W/2, 520);","x.fillText('CLOTH', W/2, 520);"],["x.fillText('K I N E T I C   T E X T I L E S   ·   2 0 2 4', W/2, 626);","x.fillText('T E X T I L E   S I M U L A T I O N', W/2, 626);"]].reduce((n,[e,t])=>u(n,e,t),r)}function b(r,n){return typeof r.background=="function"?r.background(n):r.background}function M(r,n){const e=JSON.stringify(r.targets).replace(/</g,"\\u003c"),t=b(r,n),s=n==="light"?"grayscale(1) invert(1) contrast(1.08)":"grayscale(1) contrast(1.08)",l=r.presentation==="animated-typography"?`
@keyframes sf-neon-type-breathe {
  0%, 100% { transform: translate3d(0, 3px, 0) scale(0.988); opacity: 0.88; }
  45% { transform: translate3d(0, -3px, 0) scale(1); opacity: 1; }
  68% { transform: translate3d(0, 0, 0) scale(0.996); opacity: 0.96; }
}
#board { overflow: visible !important; }
#neon {
  transform-origin: 50% 52%;
  animation: sf-neon-type-breathe 5.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  filter: ${s};
  will-change: transform, opacity;
}
@media (prefers-reduced-motion: reduce) {
  #neon { animation: none !important; transform: none !important; opacity: 1 !important; }
}
`:"",c=`<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${t} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; }
[data-threeui-role="ui"] { position: relative !important; z-index: 1 !important; width: min(calc(100% - 32px), var(--threeui-target-width, 1040px)) !important; max-width: none !important; max-height: calc(100% - 32px) !important; margin: auto !important; overflow: auto !important; opacity: 1 !important; transform: none !important; filter: none !important; flex: none !important; box-sizing: border-box !important; }
${l}
</style>`,o=`<script data-threeui-focus>
(function () {
  var isolated = false;
  function isolate() {
    if (isolated) return;
    var specs = ${e};
    var roots = [];
    specs.forEach(function (spec) {
      var element = document.querySelector(spec.selector);
      if (!element) return;
      element.setAttribute('data-threeui-role', spec.role);
      if (spec.width) element.style.setProperty('--threeui-target-width', spec.width);
      if (!roots.some(function (root) { return root.contains(element); })) roots.push(element);
    });
    if (!roots.length) return;
    isolated = true;
    roots.forEach(function (root) { document.body.appendChild(root); });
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
<\/script>`;return(r.presentation==="animated-typography"?P(r.source):r.presentation==="woven-cloth-label"?R(r.source):r.source).replace(/<\/head>/i,`${c}</head>`).replace(/<\/body>/i,`${o}</body>`)}function j({definition:r,mode:n="dark",hue:e=d.hue,saturation:t=d.saturation,brightness:s=d.brightness,className:l,style:c}){const o=n==="light"?"light":"dark",x=b(r,o),v=y.useMemo(()=>M(r,o),[r,o]),f=p(e,-180,180),g=p(t,0,2),m=p(s,.35,1.65),w=f===0&&g===1&&m===1?void 0:`hue-rotate(${f}deg) saturate(${g}) brightness(${m})`;return h.jsx("iframe",{className:l,"data-mode":o,title:r.title,srcDoc:v,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:x,filter:w,...c}})}function i(r){return function(e){return h.jsx(j,{...e,definition:r})}}const H=i(a.neon),W=i(a.luminaWeaversCloth),I=i(a.julianVanceNebula),z=i(a.fluid),D=i(a.nexusUnifiedFlow),F=i(a.emberStorm),B=i(a.engravedCertificate);export{F as EmberStorm,B as EngravedCertificate,z as FluidFieldBackground,D as HalftoneFlow,d as NEUFORM_CRAFT_DEFAULTS,I as NebulaBackground,H as NeonTypography,W as WovenCloth};
