import{j as M,r as b}from"./index-CSieyLX5.js";const V=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8" />\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\r
    <title>Lumira - Advanced Analytics</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <!-- GSAP for Masked Reveal -->\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
</head>\r
\r
<body class="relative min-h-screen overflow-x-hidden flex flex-col font-sans text-[#F2F4FB] bg-[#070914] selection:bg-[#7FC4FF]/30 selection:text-[#7FC4FF]">\r
\r
    <!-- WebGL Constellation Canvas Shell & Depth Overlay -->\r
    <div class="fixed inset-0 -z-20 pointer-events-none bg-[radial-gradient(ellipse_at_center,_#0E1222_0%,_#070914_100%)]"></div>\r
    <div class="fixed inset-0 -z-10 pointer-events-none">\r
        <canvas id="constellationCanvas" class="w-full h-full"></canvas>\r
    </div>\r
    <div class="fixed inset-0 -z-10 pointer-events-none bg-gradient-to-b from-transparent via-[#0E1222]/40 to-[#070914] opacity-80"></div>\r
\r
    <!-- Header (Elevated Glassy UI) -->\r
    <nav class="w-full relative z-20 bg-[#0E1222]/40 backdrop-blur-md border-b border-[#1C2236] shadow-[0_2px_8px_rgba(0,0,0,0.30)]">\r
        <div class="flex justify-between items-center py-5 px-6 md:px-12 max-w-[90rem] mx-auto">\r
            \r
            <!-- Brand -->\r
            <div class="flex items-center gap-2 text-[#F2F4FB]">\r
                <div class="relative h-8 w-8 bg-transparent border border-[#1C2236] flex items-center justify-center rounded-md" style="box-shadow: 0 2px 8px rgba(0,0,0,0.30);">\r
                    <span class="h-2 w-2 rounded-full bg-[#E6C879]" style="box-shadow: 0 0 12px rgba(230,200,121,0.6);"></span>\r
                </div>\r
                <span class="text-xl font-thin tracking-tight uppercase ml-1">Lumira</span>\r
            </div>\r
\r
            <div class="hidden md:flex items-center gap-10 text-xs font-normal uppercase text-[#9AA3BC] tracking-widest">\r
                <a href="#" class="hover:text-[#F2F4FB] transition-colors hover:shadow-[0_0_8px_rgba(127,196,255,0.4)]">Features</a>\r
                <a href="#" class="hover:text-[#F2F4FB] transition-colors hover:shadow-[0_0_8px_rgba(127,196,255,0.4)]">Use Cases</a>\r
                <a href="#" class="hover:text-[#F2F4FB] transition-colors hover:shadow-[0_0_8px_rgba(127,196,255,0.4)]">Developers</a>\r
                <a href="#" class="hover:text-[#F2F4FB] transition-colors hover:shadow-[0_0_8px_rgba(127,196,255,0.4)]">Pricing</a>\r
            </div>\r
\r
            <!-- Gradient Border Shell CTA -->\r
            <div class="p-[1px] rounded-full bg-gradient-to-br from-[#E6C879]/30 to-transparent">\r
                <a href="#" class="block bg-[#0E1222]/80 backdrop-blur-sm text-[#E6C879] px-6 py-2.5 rounded-full text-xs font-normal uppercase tracking-widest hover:bg-[#E6C879] hover:text-[#0E1222] transition-colors">\r
                    Get Access\r
                </a>\r
            </div>\r
        </div>\r
    </nav>\r
\r
    <!-- Main Content -->\r
    <main class="flex-grow flex flex-col items-center justify-center relative z-10 px-6 pt-24 pb-28 md:pt-32 lg:pt-40">\r
\r
        <div class="max-w-5xl mx-auto w-full flex flex-col items-center text-center">\r
\r
            <!-- Trust Indicators -->\r
            <div class="flex items-center gap-4 mb-12 fade-in-up" style="opacity: 0; transform: translateY(24px); transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);">\r
                <div class="flex -space-x-3">\r
                    <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/2f563338-39fa-47ea-9761-658d4f3f84db_1600w.jpg" alt="User 1" class="w-12 h-12 rounded-full border border-[#1C2236] object-cover relative z-30 opacity-80 mix-blend-luminosity">\r
                    <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4f5668c5-fc4a-44e0-bc5e-a664189d3c31_1600w.jpg" alt="User 2" class="w-12 h-12 rounded-full border border-[#1C2236] object-cover relative z-20 opacity-80 mix-blend-luminosity">\r
                    <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/eca707cc-a5b7-439a-b4fd-247f6106c2e1_1600w.jpg" alt="User 3" class="w-12 h-12 rounded-full border border-[#1C2236] object-cover relative z-10 opacity-80 mix-blend-luminosity">\r
                </div>\r
\r
                <div class="flex flex-col items-start gap-1">\r
                    <div class="flex items-center text-[#E6C879] text-lg">\r
                        <iconify-icon icon="solar:star-linear" stroke-width="1.5"></iconify-icon>\r
                        <iconify-icon icon="solar:star-linear" stroke-width="1.5"></iconify-icon>\r
                        <iconify-icon icon="solar:star-linear" stroke-width="1.5"></iconify-icon>\r
                        <iconify-icon icon="solar:star-linear" stroke-width="1.5"></iconify-icon>\r
                        <iconify-icon icon="solar:star-linear" stroke-width="1.5"></iconify-icon>\r
                    </div>\r
                    <span class="text-xs font-normal uppercase text-[#9AA3BC] tracking-widest">Trusted by 10,000+ data teams</span>\r
                </div>\r
            </div>\r
\r
            <!-- Headline (Ultralight System Display - GSAP Masked Reveal) -->\r
            <h1 class="masked-reveal text-5xl md:text-7xl lg:text-8xl font-thin tracking-tight text-[#F2F4FB] text-center leading-tight max-w-5xl cursor-default">\r
                Uncover hidden patterns<br />with intelligent analytics\r
            </h1>\r
\r
            <!-- Subheadline (GSAP Masked Reveal) -->\r
            <p class="masked-reveal mt-8 text-lg md:text-xl text-[#9AA3BC] max-w-2xl font-normal leading-relaxed">\r
                Lumira synthesizes complex datasets, disparate sources, and endless metrics into actionable, automated insights that guide your decisions.\r
            </p>\r
\r
            <!-- Chunky CTAs to Refined Border Shells -->\r
            <div class="flex flex-col sm:flex-row items-center gap-6 mt-14 w-full justify-center fade-in-up" style="opacity: 0; transform: translateY(24px); transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1) 0.5s;">\r
                \r
                <div class="p-[1px] rounded-full bg-gradient-to-br from-[#E6C879]/40 to-transparent w-full sm:w-auto" style="box-shadow: 0 16px 40px rgba(0,0,0,0.36);">\r
                    <a href="#" class="w-full sm:w-auto bg-[#E6C879] text-[#0E1222] px-12 py-4 rounded-full font-medium text-xs uppercase tracking-widest hover:bg-[#E6C879]/90 transition-colors flex items-center justify-center">\r
                        Get Access\r
                    </a>\r
                </div>\r
\r
                <div class="p-[1px] rounded-full bg-gradient-to-br from-[#E6C879]/16 to-transparent w-full sm:w-auto" style="box-shadow: 0 2px 8px rgba(0,0,0,0.30);">\r
                    <a href="#" class="w-full sm:w-auto bg-[#0E1222]/60 backdrop-blur-md text-[#F2F4FB] px-10 py-4 rounded-full font-medium text-xs uppercase tracking-widest hover:bg-[#1C2236]/80 transition-colors flex items-center justify-center gap-2 group">\r
                        Explore Demo\r
                        <iconify-icon icon="solar:arrow-right-linear" class="text-xl text-[#7FC4FF] opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" stroke-width="1.5"></iconify-icon>\r
                    </a>\r
                </div>\r
\r
            </div>\r
        </div>\r
\r
        <!-- Logos Section -->\r
        <div class="w-full mt-28 md:mt-32 max-w-6xl mx-auto flex flex-col items-center fade-in-up" style="opacity: 0; transform: translateY(24px); transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1) 0.6s;">\r
            <p class="text-xs font-normal text-[#5C668A] mb-12 tracking-widest uppercase">Powering data-driven enterprises</p>\r
\r
            <div class="flex flex-wrap justify-center items-center gap-10 md:gap-16">\r
\r
                <div class="flex items-center gap-2 text-xl font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    <iconify-icon icon="solar:box-linear" stroke-width="1.5"></iconify-icon>\r
                    Quantus\r
                </div>\r
\r
                <div class="flex items-center gap-2 text-lg font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    <iconify-icon icon="solar:globus-linear" class="text-xl" stroke-width="1.5"></iconify-icon>\r
                    NexusData\r
                </div>\r
\r
                <div class="flex items-center gap-2 text-xl font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    OmniStream\r
                </div>\r
\r
                <div class="flex items-center gap-2 text-lg font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    <iconify-icon icon="solar:routing-2-linear" class="text-xl" stroke-width="1.5"></iconify-icon>\r
                    Veridian\r
                </div>\r
\r
                <div class="flex items-center gap-2 text-lg font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    <iconify-icon icon="solar:letter-linear" class="text-xl" stroke-width="1.5"></iconify-icon>\r
                    ApexMetrics\r
                </div>\r
\r
                <div class="hidden lg:flex items-center gap-2 text-xl font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    Zenith\r
                </div>\r
\r
            </div>\r
        </div>\r
\r
    </main>\r
\r
    <script>\r
        // WebGL Drifting Nodes & Network Logic\r
        const canvas = document.getElementById('constellationCanvas');\r
        const ctx = canvas.getContext('2d');\r
        let width, height;\r
        let nodes = [];\r
        const LINK = 160; \r
        const MAX_NODES = window.innerWidth < 768 ? 40 : 85;\r
        let pointer = { x: -1000, y: -1000 };\r
\r
        function resize() {\r
            const dpr = Math.min(window.devicePixelRatio || 1, 2);\r
            width = window.innerWidth;\r
            height = window.innerHeight;\r
            canvas.width = Math.max(1, Math.floor(width * dpr));\r
            canvas.height = Math.max(1, Math.floor(height * dpr));\r
            canvas.style.width = width + 'px';\r
            canvas.style.height = height + 'px';\r
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
            ctx.imageSmoothingEnabled = false;\r
        }\r
        \r
        window.addEventListener('resize', () => {\r
            resize();\r
            initNodes();\r
        });\r
        resize();\r
\r
        function initNodes() {\r
            nodes = [];\r
            for(let i=0; i<MAX_NODES; i++) {\r
                nodes.push({\r
                    x: Math.random() * width,\r
                    y: Math.random() * height,\r
                    vx: (Math.random() - 0.5) * 0.3,\r
                    vy: (Math.random() - 0.5) * 0.3,\r
                    radius: Math.random() * 2.4 + 1.8\r
                });\r
            }\r
        }\r
        initNodes();\r
\r
        // Pointer gravity tracker\r
        document.addEventListener('mousemove', e => {\r
            pointer.x = e.clientX;\r
            pointer.y = e.clientY;\r
        });\r
\r
        // Clear pointer on leave\r
        document.addEventListener('mouseleave', () => {\r
            pointer.x = -1000;\r
            pointer.y = -1000;\r
        });\r
\r
        function dist(a, b) {\r
            return Math.hypot(a.x - b.x, a.y - b.y);\r
        }\r
\r
        // Render Loop\r
        function animateCanvas() {\r
            ctx.clearRect(0, 0, width, height);\r
            ctx.lineCap = 'butt';\r
            ctx.lineJoin = 'miter';\r
            \r
            // Draw Links first so nodes sit crisp on top\r
            ctx.strokeStyle = '#E6C879';\r
            ctx.lineWidth = 1;\r
            for (let i = 0; i < nodes.length; i++) {\r
                for (let j = i + 1; j < nodes.length; j++) {\r
                    const d = dist(nodes[i], nodes[j]);\r
                    if (d < LINK) {\r
                        ctx.globalAlpha = 0.22 + (1 - d/LINK) * 0.55;\r
                        ctx.beginPath();\r
                        ctx.moveTo(nodes[i].x, nodes[i].y);\r
                        ctx.lineTo(nodes[j].x, nodes[j].y);\r
                        ctx.stroke();\r
                    }\r
                }\r
            }\r
\r
            nodes.forEach(node => {\r
                node.x += node.vx;\r
                node.y += node.vy;\r
                \r
                // Bounce off edges\r
                if(node.x < 0 || node.x > width) node.vx *= -1;\r
                if(node.y < 0 || node.y > height) node.vy *= -1;\r
\r
                // Gentle Pointer gravity\r
                const pd = dist(node, pointer);\r
                if(pd < 220) {\r
                    node.x -= (node.x - pointer.x) * 0.005;\r
                    node.y -= (node.y - pointer.y) * 0.005;\r
                }\r
                \r
                // Draw Node (Pale Gold) — core + soft halo so particles read at retina scale\r
                const pulse = 0.78 + Math.sin(Date.now() * 0.001 + node.x) * 0.22;\r
                ctx.fillStyle = '#E6C879';\r
                ctx.globalAlpha = pulse * 0.28;\r
                ctx.beginPath();\r
                ctx.arc(node.x, node.y, node.radius * 2.4, 0, Math.PI * 2);\r
                ctx.fill();\r
                ctx.globalAlpha = pulse;\r
                ctx.beginPath();\r
                ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);\r
                ctx.fill();\r
            });\r
\r
            ctx.globalAlpha = 1;\r
            requestAnimationFrame(animateCanvas);\r
        }\r
        \r
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
        if (!prefersReducedMotion) {\r
            animateCanvas();\r
        }\r
\r
        // --- Intersection Observer for structural fade-ins ---\r
        document.addEventListener('DOMContentLoaded', () => {\r
            const observer = new IntersectionObserver((entries) => {\r
                entries.forEach(entry => {\r
                    if (entry.isIntersecting) {\r
                        entry.target.style.opacity = '1';\r
                        entry.target.style.transform = 'translateY(0)';\r
                        observer.unobserve(entry.target);\r
                    }\r
                });\r
            }, { threshold: 0.1 });\r
\r
            document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));\r
        });\r
\r
        // --- GSAP Masked Staggered Word Reveal ---\r
        document.addEventListener('DOMContentLoaded', () => {\r
            if (typeof gsap !== 'undefined' && !prefersReducedMotion) {\r
                gsap.registerPlugin(ScrollTrigger);\r
                \r
                const revealElements = document.querySelectorAll('.masked-reveal');\r
                \r
                revealElements.forEach(el => {\r
                    // Non-destructive split that respects <br> tags\r
                    const html = el.innerHTML;\r
                    const fragments = html.split(/(<br\\s*\\/?>|\\s+)/);\r
                    el.innerHTML = '';\r
                    \r
                    fragments.forEach(frag => {\r
                        if (/<br/i.test(frag)) {\r
                            el.appendChild(document.createElement('br'));\r
                        } else if (frag.trim() !== '') {\r
                            const wrapper = document.createElement('span');\r
                            wrapper.style.cssText = 'overflow: hidden; display: inline-block; vertical-align: bottom; padding-top: 0.1em; margin-top: -0.1em;';\r
                            \r
                            const inner = document.createElement('span');\r
                            inner.className = 'reveal-word';\r
                            inner.style.cssText = 'display: inline-block; transform: translateY(110%); will-change: transform;';\r
                            inner.innerHTML = frag;\r
                            \r
                            wrapper.appendChild(inner);\r
                            el.appendChild(wrapper);\r
                        } else {\r
                            // Preserve spaces\r
                            el.appendChild(document.createTextNode(frag));\r
                        }\r
                    });\r
\r
                    // Trigger the animation\r
                    gsap.to(el.querySelectorAll('.reveal-word'), {\r
                        y: '0%',\r
                        duration: 1.2,\r
                        ease: 'power4.out',\r
                        stagger: 0.04,\r
                        scrollTrigger: {\r
                            trigger: el,\r
                            start: 'top 90%',\r
                        }\r
                    });\r
                });\r
            }\r
        });\r
    <\/script>\r
</body>\r
</html>`,J=`<!doctype html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Zenith Compute Network</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Playfair+Display:wght@400&display=swap" rel="stylesheet">\r
</head>\r
<body class="bg-[#030509] min-h-screen flex items-center justify-center p-4 md:p-12 font-sans antialiased text-[#FFFFFF] overflow-x-hidden selection:bg-[#60A5FA] selection:text-[#030509]">\r
\r
    <!-- Gradient Border Shell Technique -->\r
    <div class="w-full max-w-[1440px] shadow-[0px_100px_80px_rgba(0,0,0,0.12),_0px_41.8px_33.4px_rgba(0,0,0,0.086),_0px_22.3px_17.9px_rgba(0,0,0,0.07)]" style="display:inline-block; padding:1px; border-radius:24px; background:linear-gradient(to right bottom, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.03), rgba(0, 0, 0, 0));">\r
        \r
        <!-- Main Inner Surface -->\r
        <div class="relative w-full flex flex-col md:flex-row overflow-hidden min-h-[600px] md:min-h-[650px]" style="background:#030509; border-radius:23px; box-shadow:rgba(255, 255, 255, 0.02) 0px 0px 40px 0px inset;">\r
            \r
            <!-- Canvas Particle System Background Field -->\r
            <canvas id="particle-canvas" class="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-100"></canvas>\r
\r
            <!-- Matte Noise Texture Overlay -->\r
            <div class="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none z-10" style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E');"></div>\r
\r
            <!-- Left Column: Copy & Controls -->\r
            <div class="w-full md:w-[38%] px-8 lg:px-16 py-10 md:py-14 flex flex-col justify-between relative z-20 shrink-0 border-r border-white/5">\r
                \r
                <!-- Lineart Detail: Corner Brackets -->\r
                <div class="absolute top-6 left-6 w-3 h-3 border-t border-l border-white/20"></div>\r
                <div class="absolute top-6 right-6 w-3 h-3 border-t border-r border-white/20"></div>\r
                <div class="absolute bottom-6 left-6 w-3 h-3 border-b border-l border-white/20"></div>\r
                <div class="absolute bottom-6 right-6 w-3 h-3 border-b border-r border-white/20"></div>\r
\r
                <!-- Top Badge -->\r
                <div class="fade-in-el opacity-0 inline-flex items-center gap-2 px-3 py-1 text-xs font-light tracking-widest uppercase mb-16 border border-white/10 text-[#60A5FA] rounded-full w-max bg-white/5 backdrop-blur-sm">\r
                    <iconify-icon icon="solar:server-square-linear" stroke-width="1.5" class="text-sm"></iconify-icon>\r
                    ZENITH COMPUTE\r
                </div>\r
\r
                <!-- Heading (Playfair Display) -->\r
                <div>\r
                    <h1 id="hero-heading" class="text-5xl md:text-7xl tracking-tight text-[#FFFFFF] mb-6 leading-none opacity-0 font-light" style="font-family: 'Playfair Display', serif;">\r
                        Infinite execution threads.<br>The cognitive backbone.\r
                    </h1>\r
\r
                    <!-- Body Text -->\r
                    <p class="fade-in-el opacity-0 text-[#9CA3AF] text-lg leading-relaxed max-w-[320px] font-light mb-8" style="font-family: 'Inter', sans-serif;">\r
                        An autonomous state-management protocol synchronizing distributed workloads across edge micro-clusters and centralized servers. Adjust the target environment to refine processing speed.\r
                    </p>\r
                    \r
                    <!-- Primary Action Button -->\r
                    <button class="fade-in-el opacity-0 bg-[#60A5FA] text-[#030509] px-8 py-3.5 rounded-full text-sm font-light w-max hover:bg-blue-300 transition-colors flex items-center gap-2" style="font-family: 'Inter', sans-serif;">\r
                        Provision Network\r
                        <iconify-icon icon="solar:cpu-linear" stroke-width="1.5" class="text-lg"></iconify-icon>\r
                    </button>\r
                </div>\r
\r
                <!-- Custom Slider Control -->\r
                <div class="fade-in-el opacity-0 mt-16 pt-8 w-full relative">\r
                    <!-- Track Line -->\r
                    <div class="w-full h-[1px] bg-white/10 relative">\r
                        <!-- Thumb / Active Indicator -->\r
                        <div class="absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#60A5FA] rounded-full shadow-[0_0_12px_rgba(96,165,250,0.6)]"></div>\r
                    </div>\r
                    \r
                    <!-- Labels -->\r
                    <div class="flex justify-between mt-4 w-full" style="font-family: 'Inter', sans-serif;">\r
                        <span class="text-xs font-light tracking-widest uppercase text-white/30 transition-colors hover:text-[#60A5FA] cursor-pointer">Local</span>\r
                        <span class="text-xs font-light tracking-widest uppercase text-white/30 transition-colors hover:text-[#60A5FA] cursor-pointer">Edge</span>\r
                        <span class="text-xs font-light tracking-widest uppercase text-[#60A5FA] cursor-default">Ring</span>\r
                        <span class="text-xs font-light tracking-widest uppercase text-white/30 transition-colors hover:text-[#60A5FA] cursor-pointer">Core</span>\r
                        <span class="text-xs font-light tracking-widest uppercase text-white/30 transition-colors hover:text-[#60A5FA] cursor-pointer">Cloud</span>\r
                    </div>\r
                </div>\r
\r
            </div>\r
\r
            <!-- Right Column: Media Frame -->\r
            <div class="w-full md:w-[62%] relative bg-transparent overflow-hidden min-h-[400px] md:min-h-0 border-t md:border-t-0 border-white/5 pointer-events-none" style="transform-style: preserve-3d;">\r
                \r
                <!-- Deep Integration Gradients -->\r
                <div class="absolute inset-0 z-30 pointer-events-none bg-gradient-to-r from-[#030509] via-transparent to-transparent opacity-90"></div>\r
                <div class="absolute inset-0 z-30 pointer-events-none bg-gradient-to-t from-[#030509] via-[#030509]/30 to-transparent opacity-80"></div>\r
                \r
                <!-- Glassmorphism Floating Logic Card -->\r
                <div id="floating-card" class="absolute top-[25%] right-[12%] z-40 bg-white/[0.03] backdrop-blur-xl border border-[#60A5FA]/20 p-5 rounded-2xl shadow-[0_22px_40px_rgba(0,0,0,0.4)] w-[220px] text-[#60A5FA] pointer-events-auto">\r
                    <div class="flex items-center gap-3 mb-4">\r
                        <div class="w-8 h-8 rounded-full bg-[#60A5FA]/10 border border-[#60A5FA]/20 text-[#60A5FA] flex items-center justify-center">\r
                            <iconify-icon icon="solar:transfer-horizontal-linear" stroke-width="1.5"></iconify-icon>\r
                        </div>\r
                        <span class="text-xs uppercase tracking-widest font-light" style="font-family: 'Inter', sans-serif;">Throughput</span>\r
                    </div>\r
                    <div class="text-3xl leading-9 tracking-tighter mb-1" style="font-family: 'Inter', sans-serif;">128.6 PB/s</div>\r
                    <div class="text-xs uppercase tracking-widest text-[#60A5FA]/60" style="font-family: 'Inter', sans-serif;">Sync Efficiency</div>\r
                </div>\r
\r
            </div>\r
        </div>\r
    </div>\r
\r
    <script>\r
        document.addEventListener("DOMContentLoaded", () => {\r
            gsap.registerPlugin(ScrollTrigger);\r
\r
            // --- ASCII Particle System Implementation ---\r
            const canvas = document.getElementById('particle-canvas');\r
            const ctx = canvas.getContext('2d');\r
\r
            let width, height;\r
            let nodes = [];\r
            let beams = [];\r
            const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*()'.split('');\r
            let mouse = { x: -1000, y: -1000 };\r
\r
            function resize() {\r
                width = canvas.clientWidth;\r
                height = canvas.clientHeight;\r
                const dpr = window.devicePixelRatio || 1;\r
                canvas.width = width * dpr;\r
                canvas.height = height * dpr;\r
                ctx.scale(dpr, dpr);\r
            }\r
\r
            window.addEventListener('resize', () => {\r
                resize();\r
                initParticles();\r
            });\r
\r
            window.addEventListener('mousemove', e => {\r
                const rect = canvas.getBoundingClientRect();\r
                mouse.x = e.clientX - rect.left;\r
                mouse.y = e.clientY - rect.top;\r
            });\r
\r
            function initParticles() {\r
                nodes = Array.from({ length: 90 }).map(() => ({\r
                    x: Math.random() * width,\r
                    y: Math.random() * height,\r
                    vy: (Math.random() * 0.4) + 0.1,\r
                    char: chars[Math.floor(Math.random() * chars.length)]\r
                }));\r
\r
                beams = Array.from({ length: 25 }).map(() => ({\r
                    x: Math.random() * width,\r
                    y: Math.random() * height,\r
                    length: Math.random() * 100 + 50,\r
                    speed: (Math.random() * 6) + 3,\r
                    opacity: Math.random() * 0.5 + 0.3\r
                }));\r
            }\r
\r
            resize();\r
            initParticles();\r
\r
            function draw() {\r
                ctx.clearRect(0, 0, width, height);\r
\r
                // 1. Upward Beams (Fast)\r
                beams.forEach(b => {\r
                    b.y -= b.speed;\r
                    if (b.y + b.length < 0) {\r
                        b.y = height + 100;\r
                        b.x = Math.random() * width;\r
                    }\r
                    let g = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.length);\r
                    g.addColorStop(0, \`rgba(96, 165, 250, \${b.opacity})\`);\r
                    g.addColorStop(1, 'transparent');\r
                    ctx.strokeStyle = g;\r
                    ctx.lineWidth = 1.5;\r
                    ctx.beginPath();\r
                    ctx.moveTo(b.x, b.y);\r
                    ctx.lineTo(b.x, b.y + b.length);\r
                    ctx.stroke();\r
                });\r
\r
                // 2. Interactive Nodes (ASCII)\r
                ctx.font = '12px monospace';\r
                ctx.textAlign = 'center';\r
                ctx.textBaseline = 'middle';\r
                \r
                // Proximity Lines\r
                ctx.lineWidth = 0.5;\r
                for(let i = 0; i < nodes.length; i++) {\r
                    let n1 = nodes[i];\r
                    for(let j = i + 1; j < nodes.length; j++) {\r
                        let n2 = nodes[j];\r
                        let d = Math.hypot(n1.x - n2.x, n1.y - n2.y);\r
                        if(d < 120) {\r
                            ctx.strokeStyle = \`rgba(156, 163, 175, \${0.15 * (1 - d/120)})\`;\r
                            ctx.beginPath();\r
                            ctx.moveTo(n1.x, n1.y);\r
                            ctx.lineTo(n2.x, n2.y);\r
                            ctx.stroke();\r
                        }\r
                    }\r
                }\r
\r
                nodes.forEach(n => {\r
                    n.y += n.vy; // Slow drift\r
                    if(n.y > height + 20) {\r
                        n.y = -20;\r
                        n.x = Math.random() * width;\r
                    }\r
\r
                    let dist = Math.hypot(mouse.x - n.x, mouse.y - n.y);\r
\r
                    // Dynamic Character Swap\r
                    if (dist < 180 || Math.random() > 0.98) n.char = chars[Math.floor(Math.random() * chars.length)];\r
\r
                    // Mouse Connection\r
                    if (dist < 180) {\r
                        ctx.strokeStyle = \`rgba(96, 165, 250, \${0.5 * (1 - dist/180)})\`;\r
                        ctx.beginPath(); \r
                        ctx.moveTo(n.x, n.y); \r
                        ctx.lineTo(mouse.x, mouse.y); \r
                        ctx.stroke();\r
                    }\r
\r
                    ctx.fillStyle = dist < 180 ? '#60A5FA' : 'rgba(156, 163, 175, 0.4)';\r
                    ctx.fillText(n.char, n.x, n.y);\r
                });\r
\r
                requestAnimationFrame(draw);\r
            }\r
            draw();\r
\r
            // --- GSAP Timeline Reveals ---\r
            const heading = document.getElementById('hero-heading');\r
            \r
            // Staggered vertical masked word setup\r
            const words = heading.innerHTML.trim().split(/(<br\\s*\\/?>|\\s+)/).filter(w => w.trim().length > 0 || w.toLowerCase().includes('<br'));\r
            let newHTML = '';\r
            words.forEach(word => {\r
                if(word.toLowerCase().includes('<br')) {\r
                    newHTML += '<br/>';\r
                } else if (word.trim() !== '') {\r
                    newHTML += \`<span class="inline-block overflow-hidden align-bottom pb-1 -mb-1"><span class="reveal-word inline-block translate-y-full opacity-0">\${word}</span></span> \`;\r
                }\r
            });\r
            heading.innerHTML = newHTML;\r
            heading.style.opacity = 1;\r
\r
            const tl = gsap.timeline({ \r
                scrollTrigger: {\r
                    trigger: heading,\r
                    start: "top 85%"\r
                },\r
                delay: 0.1 \r
            });\r
\r
            tl.to('.reveal-word', {\r
                y: 0,\r
                opacity: 1,\r
                duration: 1.2,\r
                stagger: 0.04,\r
                ease: "power4.out"\r
            }, 0);\r
\r
            tl.to('.fade-in-el', {\r
                opacity: 1,\r
                y: 0,\r
                duration: 1,\r
                stagger: 0.15,\r
                ease: "power3.out"\r
            }, 0.6);\r
\r
            // Canvas Timeline Integration\r
            tl.to(canvas, { opacity: 1, duration: 2, ease: "power2.inOut" }, 0.2);\r
\r
            // Floating Logic independent 3D shifts\r
            gsap.to('#floating-card', {\r
                y: "-=12",\r
                rotationX: 4,\r
                rotationY: -4,\r
                duration: 4,\r
                yoyo: true,\r
                repeat: -1,\r
                ease: "sine.inOut"\r
            });\r
        });\r
    <\/script>\r
</body>\r
</html>`,K=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Omnichannel Data Intelligence</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400&display=swap" rel="stylesheet">\r
</head>\r
<body class="font-sans antialiased text-white m-0 p-0 h-screen w-full flex flex-col overflow-hidden selection:bg-blue-500/30 bg-black relative" style="font-family: 'Inter', sans-serif;">\r
\r
    <!-- Background Image Stage -->\r
    <div class="absolute inset-0 z-0 bg-[url('https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/fa51902b-c2a4-4c33-a96e-a8f1ef67edc6_3840w.jpg')] bg-cover bg-center bg-no-repeat opacity-40 mix-blend-screen"></div>\r
    \r
    <!-- Directional Tonal Washes for Readability -->\r
    <div class="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>\r
    <div class="absolute inset-0 z-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent"></div>\r
\r
    <!-- Visible Structural Grid Scaffold -->\r
    <div class="absolute inset-0 z-10 pointer-events-none flex justify-center w-full">\r
        <div class="w-full max-w-7xl h-full grid grid-cols-1 md:grid-cols-4 border-x border-white/5 divide-y-0 md:divide-x divide-white/5 relative">\r
            <!-- Structural Line Markers -->\r
            <div class="hidden md:block absolute top-[20%] -left-1 w-2 h-[1px] bg-white/30"></div>\r
            <div class="hidden md:block absolute top-[20%] -right-1 w-2 h-[1px] bg-white/30"></div>\r
            <div class="hidden md:block absolute bottom-[35%] -left-1 w-2 h-[1px] bg-white/30"></div>\r
            <div class="hidden md:block absolute bottom-[35%] -right-1 w-2 h-[1px] bg-white/30"></div>\r
            <!-- Grid columns -->\r
            <div class="relative"><div class="absolute top-0 right-0 w-[1px] h-4 bg-white/20"></div></div>\r
            <div class="hidden md:block relative"><div class="absolute top-0 right-0 w-[1px] h-4 bg-white/20"></div></div>\r
            <div class="hidden md:block relative"><div class="absolute top-0 right-0 w-[1px] h-4 bg-white/20"></div></div>\r
            <div class="hidden md:block"></div>\r
        </div>\r
    </div>\r
\r
    <!-- Controls Box (Top Right Anchored) -->\r
    <div class="absolute top-6 right-6 md:top-8 md:right-8 z-40 flex gap-3">\r
        <!-- Gradient Border Treatment Applied via wrapper -->\r
        <div class="w-10 h-10 rounded p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent">\r
            <button id="pauseBtn" class="w-full h-full rounded bg-black/40 backdrop-blur-md flex items-center justify-center text-[#6a9ded] hover:bg-white/10 transition-all cursor-pointer outline-none focus:ring-1 focus:ring-[#6a9ded]/50 group" aria-label="Pause Animation">\r
                <iconify-icon icon="solar:pause-linear" width="18" height="18" stroke-width="1.5" class="group-hover:scale-110 transition-transform"></iconify-icon>\r
            </button>\r
        </div>\r
        <div class="w-10 h-10 rounded p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent">\r
            <button class="w-full h-full rounded bg-black/40 backdrop-blur-md flex items-center justify-center text-[#6a9ded] hover:bg-white/10 transition-all cursor-pointer outline-none focus:ring-1 focus:ring-[#6a9ded]/50 group" aria-label="Settings">\r
                <iconify-icon icon="solar:settings-linear" width="18" height="18" stroke-width="1.5" class="group-hover:rotate-90 transition-transform duration-500"></iconify-icon>\r
            </button>\r
        </div>\r
    </div>\r
\r
    <!-- Additive Canvas Overlay -->\r
    <canvas id="particle-canvas" class="absolute inset-0 w-full h-full z-20 pointer-events-none"></canvas>\r
\r
    <!-- Anchored Content Overlay low in viewport -->\r
    <main class="relative z-30 flex-grow w-full flex flex-col justify-end pb-12 md:pb-24">\r
        <div class="w-full max-w-7xl mx-auto px-6 md:px-8">\r
            <div class="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 items-end">\r
                \r
                <!-- Primary Headline Block -->\r
                <header class="md:col-span-2 flex flex-col gap-6">\r
                    <h1 class="text-4xl md:text-5xl font-extralight tracking-tight leading-tight text-white drop-shadow-lg">\r
                        <span class="inline-block overflow-hidden align-bottom"><span class="inline-block gsap-word translate-y-full">Omnichannel</span></span> <br>\r
                        <span class="text-white/60">\r
                            <span class="inline-block overflow-hidden align-bottom"><span class="inline-block gsap-word translate-y-full">Data</span></span>\r
                            <span class="inline-block overflow-hidden align-bottom"><span class="inline-block gsap-word translate-y-full">Intelligence</span></span>\r
                        </span>\r
                    </h1>\r
                    <p id="split-text-target" class="text-sm md:text-base font-extralight text-white/50 max-w-sm leading-relaxed tracking-wide">\r
                        Empowering next-generation analytics platforms with real-time distributed insights and secure, scalable hybrid-cloud processing architectures.\r
                    </p>\r
                </header>\r
\r
                <!-- Secondary Framed Grid Lane (Stats) with Premium Gradient Border -->\r
                <div class="md:col-span-2 relative p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent backdrop-blur-sm">\r
                    <!-- Corner structural crosses -->\r
                    <div class="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 border-t border-l border-white/40 z-10"></div>\r
                    <div class="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 border-t border-r border-white/40 z-10"></div>\r
                    <div class="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 border-b border-l border-white/40 z-10"></div>\r
                    <div class="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 border-b border-r border-white/40 z-10"></div>\r
\r
                    <!-- Grid Layout for Stats inside Gradient Wrapper -->\r
                    <div class="grid grid-cols-2 gap-px bg-white/5 w-full h-full relative z-0">\r
                        <!-- Stat 1 -->\r
                        <div class="bg-black/60 p-6 flex flex-col gap-2 hover:bg-black/40 transition-colors">\r
                            <span class="text-3xl font-extralight tracking-tight text-[#6a9ded] overflow-hidden"><span class="inline-block gsap-word translate-y-full">120+</span></span>\r
                            <span class="text-xs font-light uppercase tracking-widest text-white/40 leading-tight">Edge<br>Nodes</span>\r
                        </div>\r
\r
                        <!-- Stat 2 -->\r
                        <div class="bg-black/60 p-6 flex flex-col gap-2 hover:bg-black/40 transition-colors">\r
                            <span class="text-3xl font-extralight tracking-tight text-[#6a9ded] overflow-hidden"><span class="inline-block gsap-word translate-y-full">5.2P</span></span>\r
                            <span class="text-xs font-light uppercase tracking-widest text-white/40 leading-tight">Data<br>Indexed</span>\r
                        </div>\r
\r
                        <!-- Stat 3 -->\r
                        <div class="bg-black/60 p-6 flex flex-col gap-2 hover:bg-black/40 transition-colors">\r
                            <span class="text-3xl font-extralight tracking-tight text-[#6a9ded] overflow-hidden"><span class="inline-block gsap-word translate-y-full">&lt;10ms</span></span>\r
                            <span class="text-xs font-light uppercase tracking-widest text-white/40 leading-tight">Query<br>Latency</span>\r
                        </div>\r
\r
                        <!-- Stat 4 -->\r
                        <div class="bg-black/60 p-6 flex flex-col gap-2 hover:bg-black/40 transition-colors">\r
                            <span class="text-3xl font-extralight tracking-tight text-[#6a9ded] overflow-hidden"><span class="inline-block gsap-word translate-y-full">3.4B+</span></span>\r
                            <span class="text-xs font-light uppercase tracking-widest text-white/40 leading-tight">Event<br>Triggers</span>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
            </div>\r
        </div>\r
    </main>\r
\r
    <script>\r
        // Set up the masked text reveal dynamically for the paragraph text\r
        const p = document.getElementById('split-text-target');\r
        const text = p.innerText.trim();\r
        const words = text.split(/\\s+/);\r
        p.innerHTML = '';\r
        words.forEach(word => {\r
            p.innerHTML += \`<span class="inline-block overflow-hidden align-bottom pb-1"><span class="inline-block gsap-word translate-y-full">\${word}</span></span> \`;\r
        });\r
\r
        // Initialize GSAP ScrollTrigger for masked reveal\r
        gsap.registerPlugin(ScrollTrigger);\r
        gsap.to('.gsap-word', {\r
            y: "0%",\r
            duration: 0.9,\r
            ease: "power4.out",\r
            stagger: 0.04,\r
            scrollTrigger: {\r
                trigger: "main",\r
                start: "top 95%"\r
            }\r
        });\r
\r
        // Canvas Particle Network (Original logic preserved)\r
        const canvas = document.getElementById('particle-canvas');\r
        const ctx = canvas.getContext('2d');\r
        const pauseBtn = document.getElementById('pauseBtn');\r
        let isPaused = false;\r
\r
        let width, height;\r
        let particles = [];\r
        const particleCount = 200;\r
        const speedMultiplier = 1.1;\r
\r
        let originX, originY;\r
\r
        function resize() {\r
            const dpr = Math.min(window.devicePixelRatio || 1, 2);\r
            width = window.innerWidth;\r
            height = window.innerHeight;\r
            canvas.width = Math.max(1, Math.floor(width * dpr));\r
            canvas.height = Math.max(1, Math.floor(height * dpr));\r
            canvas.style.width = width + 'px';\r
            canvas.style.height = height + 'px';\r
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
            ctx.imageSmoothingEnabled = false;\r
            originX = width / 2;\r
            originY = height * 0.7; // Lowered slightly to fit grid stage better\r
        }\r
\r
        class Particle {\r
            constructor() {\r
                this.reset();\r
                this.z = Math.random() * 1000;\r
            }\r
\r
            reset() {\r
                const angle = Math.random() * Math.PI * 2;\r
                const radius = Math.random() * 600;\r
                \r
                this.x = Math.cos(angle) * radius;\r
                this.y = (Math.sin(angle) * radius) - 150; \r
                \r
                this.z = 1000; \r
                this.speed = (Math.random() * 2 + 1) * speedMultiplier;\r
                \r
                // Restrained blue and white hues for technical atmosphere\r
                const hue = Math.random() > 0.5 ? '200, 220, 255' : '106, 157, 237';\r
                this.color = \`rgb(\${hue})\`;\r
                this.length = Math.random() * 2 + 0.5;\r
            }\r
\r
            update() {\r
                this.z -= this.speed;\r
                if (this.z <= 0) {\r
                    this.reset();\r
                }\r
            }\r
\r
            draw() {\r
                const fov = 300; \r
                \r
                const scale = fov / this.z;\r
                const px = originX + this.x * scale;\r
                const py = originY + this.y * scale;\r
\r
                const prevZ = this.z + this.speed * this.length;\r
                const prevScale = fov / prevZ;\r
                const prevPx = originX + this.x * prevScale;\r
                const prevPy = originY + this.y * prevScale;\r
\r
                let opacity = 1 - (this.z / 1000);\r
                if (this.z < 100) opacity = this.z / 100; \r
                if (opacity < 0) opacity = 0;\r
\r
                ctx.beginPath();\r
                ctx.moveTo(prevPx, prevPy);\r
                ctx.lineTo(px, py);\r
                \r
                ctx.strokeStyle = this.color.replace('rgb', 'rgba').replace(')', \`, \${opacity * 0.9})\`);\r
                // Hairline strokes stay crisp under retina DPR scaling\r
                ctx.lineWidth = Math.max(0.25, (1 - (this.z / 1000)) * 0.4);\r
                ctx.lineCap = 'butt';\r
                ctx.lineJoin = 'miter';\r
                \r
                ctx.stroke();\r
            }\r
        }\r
\r
        function init() {\r
            resize();\r
            window.addEventListener('resize', resize);\r
            for (let i = 0; i < particleCount; i++) {\r
                particles.push(new Particle());\r
            }\r
            animate();\r
        }\r
\r
        function animate() {\r
            requestAnimationFrame(animate);\r
\r
            if (!isPaused) {\r
                // Faster fade keeps streaks sharp instead of smeared\r
                ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';\r
                ctx.fillRect(0, 0, width, height);\r
\r
                particles.forEach(p => {\r
                    p.update();\r
                    p.draw();\r
                });\r
            }\r
        }\r
\r
        pauseBtn.addEventListener('click', () => {\r
            isPaused = !isPaused;\r
            const icon = pauseBtn.querySelector('iconify-icon');\r
            if (isPaused) {\r
                icon.setAttribute('icon', 'solar:play-linear');\r
            } else {\r
                icon.setAttribute('icon', 'solar:pause-linear');\r
            }\r
        });\r
\r
        init();\r
    <\/script>\r
</body>\r
</html>`,Z=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Quantum Flux</title>\r
    \r
    <!-- Tailwind & Iconify -->\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    \r
    <!-- Fonts -->\r
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600&display=swap" rel="stylesheet">\r
    \r
    <!-- GSAP Core & ScrollTrigger -->\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    \r
    <!-- Three.js Import Map -->\r
    <script type="importmap">\r
    {\r
        "imports": {\r
            "three": "https://unpkg.com/three@0.160.0/build/three.module.js",\r
            "three/addons/": "https://unpkg.com/three@0.160.0/examples/jsm/"\r
        }\r
    }\r
    <\/script>\r
</head>\r
<body class="bg-[#050505] text-white selection:bg-white selection:text-black font-extralight overflow-x-hidden relative" style="font-family: 'Space Grotesk', sans-serif;">\r
\r
    <!-- Loading Overlay -->\r
    <div id="loader" class="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] transition-opacity duration-1000">\r
        <div class="flex flex-col items-center gap-4">\r
            <div class="h-px w-24 bg-neutral-800 overflow-hidden relative">\r
                <div id="shimmer-bar" class="absolute inset-y-0 left-0 bg-white w-full -translate-x-full"></div>\r
            </div>\r
            <p class="text-xs uppercase tracking-[0.2em] text-neutral-500 font-light">\r
                Booting Sequence\r
            </p>\r
        </div>\r
    </div>\r
\r
    <!-- 3D Canvas Container -->\r
    <div class="fixed inset-0 z-0">\r
        <canvas id="webgl-canvas" class="w-full h-full outline-none cursor-auto"></canvas>\r
    </div>\r
\r
    <!-- Container Lines & Corner Squares -->\r
    <div class="fixed inset-y-6 inset-x-6 md:inset-y-12 md:inset-x-12 border-x border-white/10 pointer-events-none z-10 flex flex-col justify-between">\r
        <!-- Top Left -->\r
        <div class="absolute top-0 -translate-y-1/2 -left-[3px] w-1.5 h-1.5 bg-neutral-900 border border-neutral-500 rounded-none"></div>\r
        <!-- Top Right -->\r
        <div class="absolute top-0 -translate-y-1/2 -right-[3px] w-1.5 h-1.5 bg-neutral-900 border border-neutral-500 rounded-none"></div>\r
        <!-- Bottom Left -->\r
        <div class="absolute bottom-0 translate-y-1/2 -left-[3px] w-1.5 h-1.5 bg-neutral-900 border border-neutral-500 rounded-none"></div>\r
        <!-- Bottom Right -->\r
        <div class="absolute bottom-0 translate-y-1/2 -right-[3px] w-1.5 h-1.5 bg-neutral-900 border border-neutral-500 rounded-none"></div>\r
    </div>\r
\r
    <!-- Scrollable UI Overlay -->\r
    <div class="relative z-20 flex flex-col min-h-[160vh] pointer-events-none">\r
        \r
        <!-- Fixed Navigation -->\r
        <header class="fixed top-6 md:top-12 left-6 right-6 md:left-12 md:right-12 px-6 py-6 flex justify-between items-center pointer-events-auto opacity-0 nav-item z-30">\r
            <div class="flex items-center gap-3 group cursor-pointer">\r
                <div class="w-8 h-8 rounded-none border border-neutral-800 flex items-center justify-center bg-[#050505] group-hover:border-neutral-400 transition-colors duration-300">\r
                    <span class="font-light text-xs tracking-tighter text-white">Q</span>\r
                </div>\r
                <span class="text-xs font-light tracking-widest text-neutral-400 group-hover:text-white transition-colors uppercase glitch-target">\r
                    Quantum\r
                </span>\r
            </div>\r
\r
            <nav class="hidden md:flex items-center gap-10 px-8 py-3 rounded-none" style="background: rgba(255, 255, 255, 0.02); backdrop-filter: blur(8px); border: 1px solid transparent; background-clip: padding-box, border-box; background-image: linear-gradient(#050505, #050505), linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.02) 100%);">\r
                <a href="#" class="uppercase tracking-widest text-neutral-500 hover:text-white transition-colors text-xs font-light">Topology</a>\r
                <a href="#" class="uppercase tracking-widest text-neutral-500 hover:text-white transition-colors text-xs font-light">Matrix</a>\r
                <a href="#" class="uppercase tracking-widest text-neutral-500 hover:text-white transition-colors text-xs font-light">Protocol</a>\r
            </nav>\r
\r
            <button class="group flex items-center gap-3 px-5 py-2.5 rounded-none transition-all duration-300" style="background: linear-gradient(#050505, #050505) padding-box, linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05)) border-box; border: 1px solid transparent;">\r
                <span class="text-xs font-light tracking-widest uppercase text-neutral-400 group-hover:text-white">Connect</span>\r
                <iconify-icon icon="solar:arrow-right-linear" width="14" class="text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all"></iconify-icon>\r
            </button>\r
        </header>\r
\r
        <!-- Main Content Area -->\r
        <main class="flex-grow flex flex-col pt-[35vh] pb-[40vh] px-12 md:px-24 pointer-events-none relative z-20 w-full max-w-6xl mx-auto scroll-trigger-area">\r
            <div class="space-y-12">\r
                <!-- Status Tagline -->\r
                <div class="overflow-hidden">\r
                    <div class="flex items-center gap-3 mask-word translate-y-full inline-flex">\r
                        <span class="flex h-1.5 w-1.5 rounded-none bg-neutral-300 shadow-[0_0_8px_rgba(255,255,255,0.6)]"></span>\r
                        <p class="text-xs uppercase tracking-[0.25em] text-neutral-400 font-extralight">\r
                            Neural Node: Active\r
                        </p>\r
                    </div>\r
                </div>\r
\r
                <!-- Headline with Staggered Masked Reveal -->\r
                <div class="max-w-4xl flex flex-wrap gap-x-6 gap-y-2">\r
                    <span class="inline-block overflow-hidden pb-2"><span class="mask-word inline-block translate-y-[110%] text-5xl md:text-7xl lg:text-8xl font-extralight tracking-tight leading-[1] text-white glitch-target">Dynamic</span></span>\r
                    <span class="inline-block overflow-hidden pb-2"><span class="mask-word inline-block translate-y-[110%] text-5xl md:text-7xl lg:text-8xl font-extralight tracking-tight leading-[1] text-white glitch-target">Resonance</span></span>\r
                    <span class="inline-block overflow-hidden pb-2"><span class="mask-word inline-block translate-y-[110%] text-5xl md:text-7xl lg:text-8xl font-extralight tracking-tight leading-[1] text-transparent bg-clip-text bg-gradient-to-r from-neutral-400 to-neutral-700 glitch-target">Field.</span></span>\r
                </div>\r
\r
                <!-- Description -->\r
                <div class="overflow-hidden max-w-lg">\r
                    <p class="mask-word translate-y-[110%] inline-block text-sm md:text-base text-neutral-500 leading-relaxed font-extralight">\r
                        An autonomous volumetric simulation powered by algorithmic dispersion and real-time data flow.\r
                    </p>\r
                </div>\r
\r
                <!-- CTA Actions -->\r
                <div class="overflow-hidden pt-6">\r
                    <div class="mask-word translate-y-[110%] flex flex-wrap gap-5 pointer-events-auto">\r
                        <button class="relative group px-8 py-3.5 bg-white text-black rounded-none overflow-hidden">\r
                            <div class="absolute inset-0 bg-neutral-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>\r
                            <div class="relative flex items-center gap-3">\r
                                <span class="text-xs uppercase tracking-widest font-light text-black">Initialize</span>\r
                                <iconify-icon icon="solar:play-linear" width="16"></iconify-icon>\r
                            </div>\r
                        </button>\r
\r
                        <button class="group px-8 py-3.5 rounded-none transition-colors backdrop-blur-sm" style="background: linear-gradient(rgba(255,255,255,0.02), rgba(255,255,255,0.02)) padding-box, linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%) border-box; border: 1px solid transparent;">\r
                            <div class="flex items-center gap-3">\r
                                <span class="text-xs uppercase tracking-widest font-light text-neutral-400 group-hover:text-white transition-colors">System Specs</span>\r
                                <iconify-icon icon="solar:document-linear" width="16" class="text-neutral-500 group-hover:text-white transition-colors"></iconify-icon>\r
                            </div>\r
                        </button>\r
                    </div>\r
                </div>\r
            </div>\r
        </main>\r
\r
        <!-- Fixed Footer -->\r
        <footer class="fixed bottom-6 md:bottom-12 left-6 right-6 md:left-12 md:right-12 pointer-events-auto nav-item opacity-0 px-6 py-6 grid grid-cols-3 items-end z-30">\r
            <div class="flex flex-col gap-2">\r
                <span class="text-[10px] uppercase tracking-widest text-neutral-600 font-light">Telemetry</span>\r
                <span id="coords" class="text-xs font-mono text-neutral-300 font-extralight">0.00.0.00.00</span>\r
            </div>\r
\r
            <div class="hidden sm:flex flex-col gap-2 items-center">\r
                <span class="text-[10px] uppercase tracking-[0.2em] text-neutral-600 font-light">Scroll to traverse</span>\r
                <div class="w-px h-8 bg-gradient-to-b from-neutral-600 to-transparent"></div>\r
            </div>\r
            \r
            <div class="flex gap-6 justify-self-end">\r
                <a href="#" class="text-neutral-600 hover:text-white transition-colors">\r
                    <iconify-icon icon="solar:link-linear" width="18"></iconify-icon>\r
                </a>\r
                <a href="#" class="text-neutral-600 hover:text-white transition-colors">\r
                    <iconify-icon icon="solar:maximize-square-linear" width="18"></iconify-icon>\r
                </a>\r
            </div>\r
        </footer>\r
    </div>\r
\r
    <!-- Main Logic & Interactions -->\r
    <script type="module">\r
        import * as THREE from 'three';\r
        import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';\r
        import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';\r
        import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';\r
\r
        // Register GSAP ScrollTrigger\r
        gsap.registerPlugin(ScrollTrigger);\r
\r
        // --- Configuration (Monotone) ---\r
        const config = {\r
            colors: {\r
                bg: 0x050505,\r
                primary: 0xdddddd, \r
                secondary: 0x555555\r
            }\r
        };\r
\r
        // --- Scene Setup ---\r
        const canvas = document.querySelector('#webgl-canvas');\r
        const scene = new THREE.Scene();\r
        scene.background = new THREE.Color(config.colors.bg);\r
        scene.fog = new THREE.FogExp2(config.colors.bg, 0.04);\r
\r
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);\r
        camera.position.z = 7;\r
\r
        const renderer = new THREE.WebGLRenderer({\r
            canvas: canvas,\r
            antialias: false,\r
            powerPreference: "high-performance",\r
            alpha: false\r
        });\r
        renderer.setSize(window.innerWidth, window.innerHeight);\r
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
        renderer.toneMapping = THREE.ACESFilmicToneMapping;\r
        renderer.toneMappingExposure = 1.0;\r
\r
        // --- Objects Container ---\r
        const mainGroup = new THREE.Group();\r
        scene.add(mainGroup);\r
\r
        // --- 1. Vortex Particle Field (Smaller Dots) ---\r
        const vortexCount = 9500;\r
        const vortexPositions = new Float32Array(vortexCount * 3);\r
        const vortexRadius = new Float32Array(vortexCount);\r
        const vortexAngle = new Float32Array(vortexCount);\r
        const vortexHeight = new Float32Array(vortexCount);\r
        const vortexSpeed = new Float32Array(vortexCount);\r
\r
        for (let i = 0; i < vortexCount; i++) {\r
            const i3 = i * 3;\r
            const y = (Math.random() - 0.5) * 7.5;\r
            const funnel = 0.4 + Math.abs(y) * 0.2;\r
            const r = (0.1 + Math.pow(Math.random(), 1.5) * 2.5) * funnel;\r
            const a = Math.random() * Math.PI * 2;\r
\r
            vortexHeight[i] = y;\r
            vortexRadius[i] = r;\r
            vortexAngle[i] = a;\r
            vortexSpeed[i] = 0.5 + Math.random() * 0.8;\r
\r
            vortexPositions[i3] = Math.cos(a) * r;\r
            vortexPositions[i3 + 1] = y;\r
            vortexPositions[i3 + 2] = Math.sin(a) * r;\r
        }\r
\r
        const vortexGeometry = new THREE.BufferGeometry();\r
        vortexGeometry.setAttribute('position', new THREE.BufferAttribute(vortexPositions, 3));\r
        const vortexMaterial = new THREE.PointsMaterial({\r
            size: 0.006, // Smaller dots requested\r
            color: config.colors.primary,\r
            transparent: true,\r
            opacity: 0.6,\r
            blending: THREE.AdditiveBlending,\r
            depthWrite: false\r
        });\r
        const vortexPoints = new THREE.Points(vortexGeometry, vortexMaterial);\r
        mainGroup.add(vortexPoints);\r
\r
        // --- 2. Spiral Guides ---\r
        function createSpiralLine(turnOffset, color) {\r
            const spiralPoints = [];\r
            const pointCount = 400;\r
            for (let i = 0; i < pointCount; i++) {\r
                const t = i / (pointCount - 1);\r
                const angle = t * Math.PI * 14 + turnOffset;\r
                const radius = 0.2 + t * 2.8;\r
                const y = (0.5 - t) * 6.0;\r
                spiralPoints.push(new THREE.Vector3(\r
                    Math.cos(angle) * radius,\r
                    y,\r
                    Math.sin(angle) * radius\r
                ));\r
            }\r
            const spiralGeometry = new THREE.BufferGeometry().setFromPoints(spiralPoints);\r
            const spiralMaterial = new THREE.LineBasicMaterial({\r
                color,\r
                transparent: true,\r
                opacity: 0.15,\r
                blending: THREE.AdditiveBlending\r
            });\r
            return new THREE.Line(spiralGeometry, spiralMaterial);\r
        }\r
\r
        const spiralLineA = createSpiralLine(0, config.colors.secondary);\r
        const spiralLineB = createSpiralLine(Math.PI, config.colors.primary);\r
        mainGroup.add(spiralLineA);\r
        mainGroup.add(spiralLineB);\r
\r
        // --- 3. Ambient Particles ---\r
        const particlesGeometry = new THREE.BufferGeometry();\r
        const particlesCount = 300;\r
        const posArray = new Float32Array(particlesCount * 3);\r
        for(let i = 0; i < particlesCount * 3; i++) {\r
            posArray[i] = (Math.random() - 0.5) * 12;\r
        }\r
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));\r
        const particlesMaterial = new THREE.PointsMaterial({\r
            size: 0.008,\r
            color: config.colors.secondary,\r
            transparent: true,\r
            opacity: 0.4,\r
            blending: THREE.AdditiveBlending\r
        });\r
        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);\r
        scene.add(particlesMesh);\r
\r
        // --- Post Processing ---\r
        const renderScene = new RenderPass(scene, camera);\r
        const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.0, 0.4, 0.85);\r
        bloomPass.strength = 0.6;\r
        bloomPass.radius = 0.3;\r
        bloomPass.threshold = 0.2;\r
\r
        const composer = new EffectComposer(renderer);\r
        composer.addPass(renderScene);\r
        composer.addPass(bloomPass);\r
\r
        // --- Interactions & Animation State ---\r
        let mouseX = 0, mouseY = 0;\r
        let targetX = 0, targetY = 0;\r
        let windowHalfX = window.innerWidth / 2;\r
        let windowHalfY = window.innerHeight / 2;\r
\r
        document.addEventListener('mousemove', (event) => {\r
            mouseX = (event.clientX - windowHalfX);\r
            mouseY = (event.clientY - windowHalfY);\r
            \r
            // Coordinates Update\r
            const xVal = (event.clientX / window.innerWidth).toFixed(2);\r
            const yVal = (event.clientY / window.innerHeight).toFixed(2);\r
            document.getElementById('coords').innerText = \`\${xVal}.\${yVal}.00\`;\r
        });\r
\r
        // --- Animation Loop ---\r
        const clock = new THREE.Clock();\r
\r
        function animate() {\r
            const elapsedTime = clock.getElapsedTime();\r
\r
            targetX = mouseX * 0.001;\r
            targetY = mouseY * 0.0008;\r
\r
            mainGroup.rotation.y += 0.002;\r
            mainGroup.rotation.y += 0.03 * (targetX - mainGroup.rotation.y);\r
            mainGroup.rotation.x += 0.03 * (targetY - mainGroup.rotation.x);\r
\r
            const positions = vortexGeometry.attributes.position.array;\r
            for (let i = 0; i < vortexCount; i++) {\r
                const i3 = i * 3;\r
                const spin = elapsedTime * vortexSpeed[i] * 0.5 + vortexHeight[i] * 0.5;\r
                const angle = vortexAngle[i] + spin;\r
                const pulse = Math.sin(elapsedTime * 1.2 + i * 0.01) * 0.05;\r
                const radius = vortexRadius[i] + pulse;\r
\r
                positions[i3] = Math.cos(angle) * radius;\r
                positions[i3 + 1] = vortexHeight[i] + Math.sin(elapsedTime + i * 0.02) * 0.03;\r
                positions[i3 + 2] = Math.sin(angle) * radius;\r
            }\r
            vortexGeometry.attributes.position.needsUpdate = true;\r
\r
            spiralLineA.rotation.y = elapsedTime * 0.15;\r
            spiralLineB.rotation.y = -elapsedTime * 0.12;\r
\r
            particlesMesh.rotation.y = elapsedTime * 0.03;\r
            particlesMesh.rotation.x = -mouseY * 0.0001;\r
\r
            composer.render();\r
            requestAnimationFrame(animate);\r
        }\r
\r
        // --- Resize ---\r
        window.addEventListener('resize', () => {\r
            camera.aspect = window.innerWidth / window.innerHeight;\r
            camera.updateProjectionMatrix();\r
            renderer.setSize(window.innerWidth, window.innerHeight);\r
            composer.setSize(window.innerWidth, window.innerHeight);\r
            windowHalfX = window.innerWidth / 2;\r
            windowHalfY = window.innerHeight / 2;\r
        });\r
\r
        // --- Init & GSAP Animations ---\r
        window.onload = () => {\r
            animate();\r
\r
            // Loader Shimmer loop\r
            gsap.to("#shimmer-bar", { x: "100%", duration: 1.5, repeat: -1, ease: "power1.inOut" });\r
\r
            const tl = gsap.timeline();\r
\r
            // 1. Loader Exit & Nav Enter\r
            tl.to("#loader", {\r
                opacity: 0,\r
                duration: 1.0,\r
                onComplete: () => { document.getElementById("loader").style.display = "none"; }\r
            })\r
            .from(mainGroup.scale, { x: 0.6, y: 0.6, z: 0.6, duration: 2.0, ease: "power3.out" }, "-=0.5")\r
            .to(".nav-item", { opacity: 1, y: 0, duration: 1.2, stagger: 0.15, ease: "power2.out" }, "-=1.5");\r
\r
            // 2. ScrollTrigger Masked Staggered Word Reveal\r
            gsap.to(".mask-word", {\r
                scrollTrigger: {\r
                    trigger: ".scroll-trigger-area",\r
                    start: "top 80%",\r
                },\r
                y: 0,\r
                duration: 1.4,\r
                stagger: 0.1,\r
                ease: "power4.out"\r
            });\r
        };\r
    <\/script>\r
\r
    <!-- JS based Glitch Effect to avoid arbitrary style tags -->\r
    <script>\r
        (function(){\r
            const targets = document.querySelectorAll('.glitch-target');\r
            let lastX = 0, lastY = 0, lastTime = 0;\r
            \r
            document.addEventListener('mousemove', e => {\r
                const now = Date.now(), dt = now - lastTime;\r
                if (dt > 40) {\r
                    const dx = e.clientX - lastX, dy = e.clientY - lastY;\r
                    const speed = Math.sqrt(dx * dx + dy * dy) / dt;\r
                    \r
                    if (speed > 2.0) {\r
                        targets.forEach(el => {\r
                            if (!el.dataset.animating) {\r
                                el.dataset.animating = "true";\r
                                gsap.to(el, {\r
                                    x: () => (Math.random() - 0.5) * 4,\r
                                    y: () => (Math.random() - 0.5) * 2,\r
                                    textShadow: "2px 0 rgba(255,255,255,0.4), -2px 0 rgba(100,100,100,0.4)",\r
                                    duration: 0.05,\r
                                    yoyo: true,\r
                                    repeat: 3,\r
                                    onComplete: () => {\r
                                        gsap.set(el, { x: 0, y: 0, textShadow: "none" });\r
                                        setTimeout(() => el.dataset.animating = "", 200);\r
                                    }\r
                                });\r
                            }\r
                        });\r
                    }\r
                    lastX = e.clientX; lastY = e.clientY; lastTime = now;\r
                }\r
            });\r
        })();\r
    <\/script>\r
</body>\r
</html>`,Q=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>AEON // Portal</title>\r
    \r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400&family=JetBrains+Mono:wght@300;400&display=swap" rel="stylesheet">\r
</head>\r
<body style="\r
    --bg-base: #020202; \r
    --bg-surface-1: rgba(255, 255, 255, 0.015); \r
    --bg-surface-2: rgba(255, 255, 255, 0.04); \r
    --bg-surface-3: rgba(255, 255, 255, 0.08);\r
    --text-primary: #F4F4F5; \r
    --text-secondary: #A3A3A3; \r
    --text-accent: #020202; \r
    --text-tech: #666666;\r
    --bg-accent: #F4F4F5; \r
    --bg-accent-active: #22C55E;\r
    --border-glow: rgba(255, 255, 255, 0.08);\r
    --glow-color: 255, 255, 255;\r
    background-color: var(--bg-base); \r
    color: var(--text-primary);\r
    transition: background-color 0.8s cubic-bezier(0.16, 1, 0.3, 1), color 0.8s cubic-bezier(0.16, 1, 0.3, 1);\r
" class="font-['Inter'] min-h-screen overflow-hidden flex items-center justify-center antialiased selection:bg-[var(--bg-surface-3)] selection:text-[var(--text-primary)]">\r
\r
    <!-- Ambient Background -->\r
    <div id="webgl-container" class="absolute inset-0 z-0 pointer-events-none opacity-80 mix-blend-screen"></div>\r
\r
    <!-- Structural Framing -->\r
    <div class="fixed inset-4 lg:inset-8 pointer-events-none z-0 border border-[var(--border-glow)] hidden lg:block transition-colors duration-700">\r
        <!-- Corner Registration Marks -->\r
        <div class="absolute -top-[1px] -left-[1px] w-3 h-3 border-t border-l border-[var(--text-secondary)] transition-colors duration-500"></div>\r
        <div class="absolute -top-[1px] -right-[1px] w-3 h-3 border-t border-r border-[var(--text-secondary)] transition-colors duration-500"></div>\r
        <div class="absolute -bottom-[1px] -left-[1px] w-3 h-3 border-b border-l border-[var(--text-secondary)] transition-colors duration-500"></div>\r
        <div class="absolute -bottom-[1px] -right-[1px] w-3 h-3 border-b border-r border-[var(--text-secondary)] transition-colors duration-500"></div>\r
        \r
        <!-- Precision Grid Lines -->\r
        <div class="absolute top-0 bottom-0 left-1/3 w-[1px] bg-gradient-to-b from-transparent via-[var(--border-glow)] to-transparent opacity-20"></div>\r
        <div class="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--border-glow)] to-transparent opacity-10"></div>\r
    </div>\r
\r
    <!-- Interface Controls -->\r
    <div class="absolute top-6 lg:top-12 right-6 lg:right-12 z-20 flex items-center gap-6">\r
        <div class="font-['JetBrains_Mono'] text-xs text-[var(--text-tech)] tracking-widest uppercase transition-colors duration-500 hidden sm:block">SYS-2.9</div>\r
        <button id="themeToggleBtn" class="h-8 px-4 border border-[var(--border-glow)] bg-[var(--bg-surface-1)] hover:bg-[var(--bg-surface-2)] text-[var(--text-primary)] backdrop-blur-md flex items-center gap-2 transition-all duration-300 text-xs font-light tracking-wide rounded-sm">\r
            <iconify-icon id="themeIcon" icon="solar:moon-linear" stroke-width="1.5" class="text-sm"></iconify-icon>\r
            <span id="themeText">DARK</span>\r
        </button>\r
    </div>\r
\r
    <!-- Metadata Labels -->\r
    <div class="absolute top-12 left-8 lg:top-16 lg:left-16 z-10 font-['JetBrains_Mono'] text-xs tracking-widest text-[var(--text-tech)] uppercase transition-colors duration-500 hidden sm:block">\r
        NEURAL.NET // ACTIVE\r
    </div>\r
    <div style="transform: translateY(-50%) rotate(90deg); transform-origin: center right;" class="absolute top-1/2 right-8 lg:right-12 z-10 font-['JetBrains_Mono'] text-xs tracking-widest text-[var(--text-tech)] uppercase flex items-center gap-4 transition-colors duration-500 hidden xl:flex">\r
        <span class="opacity-40">[</span>\r
        <span>PRT</span>\r
        <span class="opacity-40">=</span>\r
        <span>ECHO-9</span>\r
        <span class="opacity-40">]</span>\r
    </div>\r
\r
    <!-- Remixed Layout: Typographic Hero + Interactive Section -->\r
    <div class="relative z-10 w-full max-w-[1440px] min-h-screen flex flex-col lg:flex-row items-center justify-center lg:justify-between px-6 lg:px-24 py-24 gap-16 lg:gap-8">\r
        \r
        <!-- Hero Section -->\r
        <div class="w-full lg:w-1/2 flex flex-col gap-6 lg:pr-12">\r
            <div class="font-['JetBrains_Mono'] text-xs text-[var(--text-secondary)] tracking-widest uppercase flex items-center gap-3">\r
                <div class="w-1.5 h-1.5 rounded-full bg-[var(--bg-accent-active)] animate-pulse"></div>\r
                <span class="block overflow-hidden"><span class="block masked-word translate-y-full opacity-0">Authorization Pending</span></span>\r
            </div>\r
            \r
            <h1 class="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tighter font-extralight leading-[0.95] text-[var(--text-primary)] uppercase">\r
                <span class="block overflow-hidden pb-2"><span class="block masked-word translate-y-full opacity-0">Establish</span></span>\r
                <span class="block overflow-hidden pb-2"><span class="block masked-word translate-y-full opacity-0">Connection</span></span>\r
            </h1>\r
            \r
            <p class="text-sm lg:text-base font-extralight text-[var(--text-secondary)] leading-relaxed max-w-md mt-4">\r
                <span class="block overflow-hidden"><span class="block masked-word translate-y-full opacity-0">Restricted network sector. Verify your identity via biometric uplink to access the centralized mainframe and quantum datasets.</span></span>\r
            </p>\r
        </div>\r
\r
        <!-- Second Section (Interactive Card) -->\r
        <div class="w-full max-w-[420px] lg:w-1/2 flex justify-center lg:justify-end">\r
            \r
            <!-- Structural Shell with Gradient Border -->\r
            <div class="relative w-full rounded-sm p-[1px] bg-gradient-to-br from-[var(--border-glow)] via-transparent to-[var(--border-glow)] group">\r
                \r
                <div class="w-full rounded-sm bg-[var(--bg-surface-1)] backdrop-blur-2xl p-8 lg:p-10 flex flex-col gap-8 transition-colors duration-500 shadow-2xl shadow-black/40">\r
                    \r
                    <!-- Card Header -->\r
                    <div class="flex flex-col gap-2">\r
                        <div class="font-['JetBrains_Mono'] text-xs text-[var(--text-primary)] border border-[var(--border-glow)] bg-[var(--bg-surface-2)] px-3 py-1 self-start mb-2 tracking-widest uppercase rounded-sm transition-colors duration-500">IDENTITY.CHECK</div>\r
                        <h2 class="text-2xl tracking-tight font-light text-[var(--text-primary)]">\r
                            <span class="block overflow-hidden"><span class="block masked-word translate-y-full opacity-0">Authentication</span></span>\r
                        </h2>\r
                    </div>\r
\r
                    <!-- Alternate Methods Grid -->\r
                    <div class="grid grid-cols-3 gap-3">\r
                        <button class="h-12 rounded-sm bg-[var(--bg-surface-2)] hover:bg-[var(--text-primary)] text-[var(--text-primary)] hover:text-[var(--text-accent)] flex items-center justify-center transition-all duration-300 border border-[var(--border-glow)] group/btn" aria-label="Biometric Scan">\r
                            <iconify-icon icon="solar:fingerprint-linear" stroke-width="1.5" class="text-xl transition-transform duration-300 group-hover/btn:scale-110"></iconify-icon>\r
                        </button>\r
                        <button class="h-12 rounded-sm bg-[var(--bg-surface-2)] hover:bg-[var(--text-primary)] text-[var(--text-primary)] hover:text-[var(--text-accent)] flex items-center justify-center transition-all duration-300 border border-[var(--border-glow)] group/btn" aria-label="Hardware Token">\r
                            <iconify-icon icon="solar:smartphone-linear" stroke-width="1.5" class="text-xl transition-transform duration-300 group-hover/btn:scale-110"></iconify-icon>\r
                        </button>\r
                        <button class="h-12 rounded-sm bg-[var(--bg-surface-2)] hover:bg-[var(--text-primary)] text-[var(--text-primary)] hover:text-[var(--text-accent)] flex items-center justify-center transition-all duration-300 border border-[var(--border-glow)] group/btn" aria-label="Neural Passkey">\r
                            <iconify-icon icon="solar:shield-keyhole-linear" stroke-width="1.5" class="text-xl transition-transform duration-300 group-hover/btn:scale-110"></iconify-icon>\r
                        </button>\r
                    </div>\r
\r
                    <!-- Divider -->\r
                    <div class="flex items-center gap-4 text-[var(--text-tech)] font-['JetBrains_Mono'] text-xs tracking-widest uppercase">\r
                        <div class="flex-1 h-[1px] bg-[var(--border-glow)] transition-colors duration-500"></div>\r
                        <span>FALLBACK PROTOCOL</span>\r
                        <div class="flex-1 h-[1px] bg-[var(--border-glow)] transition-colors duration-500"></div>\r
                    </div>\r
\r
                    <!-- Input Fields -->\r
                    <div class="flex flex-col gap-5">\r
                        <div class="relative flex flex-col gap-2">\r
                            <label class="font-['JetBrains_Mono'] text-xs font-light text-[var(--text-secondary)] uppercase tracking-widest transition-colors duration-500">AGENT_ALIAS</label>\r
                            <input type="text" placeholder="agent.name@aeon.net" autocomplete="username" class="w-full px-4 h-12 border border-[var(--border-glow)] outline-none rounded-sm bg-[var(--bg-surface-1)] text-[var(--text-primary)] font-['Inter'] text-sm transition-all duration-300 focus:bg-[var(--bg-surface-2)] focus:border-[var(--text-secondary)] placeholder-[var(--text-tech)] font-light">\r
                        </div>\r
                        <div class="relative flex flex-col gap-2">\r
                            <label class="font-['JetBrains_Mono'] text-xs font-light text-[var(--text-secondary)] uppercase tracking-widest transition-colors duration-500">ACCESS_CODE</label>\r
                            <input type="password" placeholder="••••••••••••" autocomplete="current-password" class="w-full px-4 h-12 border border-[var(--border-glow)] outline-none rounded-sm bg-[var(--bg-surface-1)] text-[var(--text-primary)] font-['Inter'] text-sm transition-all duration-300 focus:bg-[var(--bg-surface-2)] focus:border-[var(--text-secondary)] placeholder-[var(--text-tech)] font-light">\r
                        </div>\r
                    </div>\r
\r
                    <!-- Primary Action -->\r
                    <button class="h-14 mt-4 rounded-sm bg-[var(--bg-accent)] text-[var(--text-accent)] font-medium text-xs tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-500 hover:bg-[var(--bg-accent-active)] hover:text-white group/submit relative overflow-hidden">\r
                        <span class="relative z-10 flex items-center gap-2">\r
                            INITIATE LINK \r
                            <iconify-icon icon="solar:arrow-right-linear" stroke-width="1.5" class="text-base transition-transform duration-300 group-hover/submit:translate-x-1"></iconify-icon>\r
                        </span>\r
                    </button>\r
\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <script>\r
        // GSAP Masked Reveal Directive\r
        document.addEventListener("DOMContentLoaded", () => {\r
            gsap.registerPlugin(ScrollTrigger);\r
            \r
            gsap.to(".masked-word", {\r
                y: "0%",\r
                opacity: 1,\r
                duration: 1.2,\r
                ease: "power4.out",\r
                stagger: 0.1,\r
                delay: 0.1\r
            });\r
        });\r
\r
        // Theme Toggling Logic\r
        const body = document.body;\r
        const themeBtn = document.getElementById('themeToggleBtn');\r
        const themeIcon = document.getElementById('themeIcon');\r
        const themeText = document.getElementById('themeText');\r
        let isDark = true;\r
\r
        const themes = {\r
            dark: {\r
                '--bg-base': '#020202',\r
                '--bg-surface-1': 'rgba(255, 255, 255, 0.015)',\r
                '--bg-surface-2': 'rgba(255, 255, 255, 0.04)',\r
                '--bg-surface-3': 'rgba(255, 255, 255, 0.08)',\r
                '--text-primary': '#F4F4F5',\r
                '--text-secondary': '#A3A3A3',\r
                '--text-accent': '#020202',\r
                '--text-tech': '#666666',\r
                '--bg-accent': '#F4F4F5',\r
                '--bg-accent-active': '#22C55E',\r
                '--border-glow': 'rgba(255, 255, 255, 0.08)',\r
                '--glow-color': '255, 255, 255',\r
                shaderCore: '#FFFFFF',\r
                shaderFringe: '#1e3a8a'\r
            },\r
            light: {\r
                '--bg-base': '#F4F4F5',\r
                '--bg-surface-1': 'rgba(0, 0, 0, 0.02)',\r
                '--bg-surface-2': 'rgba(0, 0, 0, 0.05)',\r
                '--bg-surface-3': 'rgba(0, 0, 0, 0.1)',\r
                '--text-primary': '#020202',\r
                '--text-secondary': '#666666',\r
                '--text-accent': '#FFFFFF',\r
                '--text-tech': '#A3A3A3',\r
                '--bg-accent': '#020202',\r
                '--bg-accent-active': '#16A34A',\r
                '--border-glow': 'rgba(0, 0, 0, 0.08)',\r
                '--glow-color': '0, 0, 0',\r
                shaderCore: '#020202',\r
                shaderFringe: '#94a3b8'\r
            }\r
        };\r
\r
        themeBtn.addEventListener('click', () => {\r
            isDark = !isDark;\r
            const currentTheme = isDark ? themes.dark : themes.light;\r
\r
            for (const [key, value] of Object.entries(currentTheme)) {\r
                if (key.startsWith('--')) {\r
                    body.style.setProperty(key, value);\r
                }\r
            }\r
\r
            if (isDark) {\r
                themeIcon.setAttribute('icon', 'solar:moon-linear');\r
                themeText.textContent = 'DARK';\r
            } else {\r
                themeIcon.setAttribute('icon', 'solar:sun-linear');\r
                themeText.textContent = 'LIGHT';\r
            }\r
\r
            if (typeof material !== 'undefined') {\r
                material.uniforms.u_colorCore.value = new THREE.Color(currentTheme.shaderCore);\r
                material.uniforms.u_colorFringe.value = new THREE.Color(currentTheme.shaderFringe);\r
                material.uniforms.u_isLightMode.value = isDark ? 0.0 : 1.0;\r
            }\r
        });\r
\r
        // Ambient WebGL Background\r
        const container = document.getElementById('webgl-container');\r
        const scene = new THREE.Scene();\r
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);\r
        camera.position.z = 1;\r
\r
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });\r
        renderer.setSize(window.innerWidth, window.innerHeight);\r
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
        container.appendChild(renderer.domElement);\r
\r
        const geometry = new THREE.PlaneGeometry(2, 2);\r
\r
        const vertexShader = \`\r
            varying vec2 vUv;\r
            void main() {\r
                vUv = uv;\r
                gl_Position = vec4(position, 1.0);\r
            }\r
        \`;\r
\r
        const fragmentShader = \`\r
            uniform float u_time;\r
            uniform vec2 u_resolution;\r
            uniform vec2 u_mouse;\r
            uniform vec3 u_colorCore;\r
            uniform vec3 u_colorFringe;\r
            uniform float u_isLightMode;\r
            varying vec2 vUv;\r
\r
            vec2 hash( vec2 p ) {\r
                p = vec2( dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3)) );\r
                return -1.0 + 2.0*fract(sin(p)*43758.5453123);\r
            }\r
            float noise( in vec2 p ) {\r
                const float K1 = 0.366025404;\r
                const float K2 = 0.211324865;\r
                vec2 i = floor( p + (p.x+p.y)*K1 );\r
                vec2 a = p - i + (i.x+i.y)*K2;\r
                vec2 o = (a.x>a.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);\r
                vec2 b = a - o + K2;\r
                vec2 c = a - 1.0 + 2.0*K2;\r
                vec3 h = max( 0.5-vec3(dot(a,a), dot(b,b), dot(c,c) ), 0.0 );\r
                vec3 n = h*h*h*h*vec3( dot(a,hash(i+0.0)), dot(b,hash(i+o)), dot(c,hash(i+1.0)));\r
                return dot( n, vec3(70.0) );\r
            }\r
\r
            float sdArc(vec2 p, vec2 center, float radius, float width, float warp) {\r
                p.y += sin(p.x * 2.0 + u_time * 0.3) * warp;\r
                p.x += noise(p * 1.5 + u_time * 0.1) * (warp * 0.8);\r
                float d = length(p - center) - radius;\r
                return abs(d) - width;\r
            }\r
\r
            void main() {\r
                vec2 uv = gl_FragCoord.xy / u_resolution.xy;\r
                vec2 st = uv;\r
                st.x *= u_resolution.x / u_resolution.y;\r
                \r
                vec2 mouseOffset = (u_mouse - 0.5) * 0.05;\r
                st += mouseOffset;\r
\r
                // Center organic form behind the content area\r
                vec2 center = vec2(0.5, 0.5);\r
                \r
                float d1 = sdArc(st, center, 0.6, 0.02, 0.15);\r
                float d2 = sdArc(st, center, 0.65, 0.06, 0.2);\r
                \r
                float coreGlow = exp(-d1 * 30.0);\r
                float fringeGlow = exp(-d2 * 10.0);\r
                float wash = smoothstep(1.5, -0.5, length(st - center)) * 0.15;\r
\r
                vec3 finalColor = vec3(0.0);\r
                finalColor += u_colorCore * coreGlow;\r
                finalColor += u_colorFringe * fringeGlow;\r
                finalColor += u_colorFringe * wash * (sin(u_time * 0.5) * 0.2 + 0.8);\r
\r
                float alpha = clamp(coreGlow + fringeGlow + wash, 0.0, 1.0);\r
                finalColor = vec3(1.0) - exp(-finalColor * 1.5);\r
                \r
                if(u_isLightMode > 0.5) {\r
                    alpha = clamp((coreGlow * 1.2 + fringeGlow + wash * 0.4), 0.0, 0.4);\r
                }\r
\r
                gl_FragColor = vec4(finalColor, alpha * 0.6);\r
            }\r
        \`;\r
\r
        const material = new THREE.ShaderMaterial({\r
            vertexShader,\r
            fragmentShader,\r
            uniforms: {\r
                u_time: { value: 0.0 },\r
                u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },\r
                u_mouse: { value: new THREE.Vector2(0.5, 0.5) },\r
                u_colorCore: { value: new THREE.Color(themes.dark.shaderCore) },\r
                u_colorFringe: { value: new THREE.Color(themes.dark.shaderFringe) },\r
                u_isLightMode: { value: 0.0 }\r
            },\r
            transparent: true,\r
            blending: THREE.AdditiveBlending \r
        });\r
\r
        const mesh = new THREE.Mesh(geometry, material);\r
        scene.add(mesh);\r
\r
        let targetMouse = new THREE.Vector2(0.5, 0.5);\r
        document.addEventListener('mousemove', (e) => {\r
            targetMouse.x = e.clientX / window.innerWidth;\r
            targetMouse.y = 1.0 - (e.clientY / window.innerHeight); \r
        });\r
\r
        const clock = new THREE.Clock();\r
        function animate() {\r
            requestAnimationFrame(animate);\r
            material.uniforms.u_time.value = clock.getElapsedTime();\r
            material.uniforms.u_mouse.value.lerp(targetMouse, 0.03);\r
            renderer.render(scene, camera);\r
        }\r
        animate();\r
\r
        window.addEventListener('resize', () => {\r
            const width = window.innerWidth;\r
            const height = window.innerHeight;\r
            renderer.setSize(width, height);\r
            material.uniforms.u_resolution.value.set(width, height);\r
        });\r
    <\/script>\r
</body>\r
</html>`,rr=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="UTF-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1.0">\r
<title>Flow Field with Particle Trails</title>\r
<style>\r
  * { margin: 0; padding: 0; box-sizing: border-box; }\r
  html, body { width: 100%; height: 100%; overflow: hidden; background: #0a0a0a; }\r
  canvas { display: block; width: 100vw; height: 100vh; }\r
  .label {\r
    position: fixed;\r
    top: 20px;\r
    left: 24px;\r
    font-family: 'SF Mono', 'Fira Code', 'Cascadia Code', monospace;\r
    font-size: 11px;\r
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
<div class="label">Flow Field</div>\r
<canvas id="canvas"></canvas>\r
<script>\r
// ─────────────────────────────────────────────\r
// Simplex Noise (compact implementation)\r
// Based on Stefan Gustavson's simplex noise\r
// ─────────────────────────────────────────────\r
const SimplexNoise = (function() {\r
  const F2 = 0.5 * (Math.sqrt(3) - 1);\r
  const G2 = (3 - Math.sqrt(3)) / 6;\r
  const F3 = 1 / 3;\r
  const G3 = 1 / 6;\r
\r
  const grad3 = [\r
    [1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],\r
    [1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],\r
    [0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]\r
  ];\r
\r
  function SimplexNoise(seed) {\r
    this.perm = new Uint8Array(512);\r
    this.permMod12 = new Uint8Array(512);\r
    const p = new Uint8Array(256);\r
    // Seed-based permutation\r
    seed = seed || Math.random() * 65536;\r
    for (let i = 0; i < 256; i++) p[i] = i;\r
    for (let i = 255; i > 0; i--) {\r
      seed = (seed * 16807 + 0) % 2147483647;\r
      const j = seed % (i + 1);\r
      const tmp = p[i];\r
      p[i] = p[j];\r
      p[j] = tmp;\r
    }\r
    for (let i = 0; i < 512; i++) {\r
      this.perm[i] = p[i & 255];\r
      this.permMod12[i] = this.perm[i] % 12;\r
    }\r
  }\r
\r
  SimplexNoise.prototype.noise2D = function(xin, yin) {\r
    const perm = this.perm, permMod12 = this.permMod12;\r
    let n0, n1, n2;\r
    const s = (xin + yin) * F2;\r
    const i = Math.floor(xin + s);\r
    const j = Math.floor(yin + s);\r
    const t = (i + j) * G2;\r
    const X0 = i - t, Y0 = j - t;\r
    const x0 = xin - X0, y0 = yin - Y0;\r
    let i1, j1;\r
    if (x0 > y0) { i1 = 1; j1 = 0; }\r
    else { i1 = 0; j1 = 1; }\r
    const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2;\r
    const x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2;\r
    const ii = i & 255, jj = j & 255;\r
    let t0 = 0.5 - x0*x0 - y0*y0;\r
    if (t0 < 0) n0 = 0;\r
    else { t0 *= t0; const gi = permMod12[ii + perm[jj]]; n0 = t0 * t0 * (grad3[gi][0]*x0 + grad3[gi][1]*y0); }\r
    let t1 = 0.5 - x1*x1 - y1*y1;\r
    if (t1 < 0) n1 = 0;\r
    else { t1 *= t1; const gi = permMod12[ii + i1 + perm[jj + j1]]; n1 = t1 * t1 * (grad3[gi][0]*x1 + grad3[gi][1]*y1); }\r
    let t2 = 0.5 - x2*x2 - y2*y2;\r
    if (t2 < 0) n2 = 0;\r
    else { t2 *= t2; const gi = permMod12[ii + 1 + perm[jj + 1]]; n2 = t2 * t2 * (grad3[gi][0]*x2 + grad3[gi][1]*y2); }\r
    return 70 * (n0 + n1 + n2);\r
  };\r
\r
  SimplexNoise.prototype.noise3D = function(xin, yin, zin) {\r
    const perm = this.perm, permMod12 = this.permMod12;\r
    let n0, n1, n2, n3;\r
    const s = (xin + yin + zin) * F3;\r
    const i = Math.floor(xin + s), j = Math.floor(yin + s), k = Math.floor(zin + s);\r
    const t = (i + j + k) * G3;\r
    const X0 = i - t, Y0 = j - t, Z0 = k - t;\r
    const x0 = xin - X0, y0 = yin - Y0, z0 = zin - Z0;\r
    let i1, j1, k1, i2, j2, k2;\r
    if (x0 >= y0) {\r
      if (y0 >= z0) { i1=1;j1=0;k1=0;i2=1;j2=1;k2=0; }\r
      else if (x0 >= z0) { i1=1;j1=0;k1=0;i2=1;j2=0;k2=1; }\r
      else { i1=0;j1=0;k1=1;i2=1;j2=0;k2=1; }\r
    } else {\r
      if (y0 < z0) { i1=0;j1=0;k1=1;i2=0;j2=1;k2=1; }\r
      else if (x0 < z0) { i1=0;j1=1;k1=0;i2=0;j2=1;k2=1; }\r
      else { i1=0;j1=1;k1=0;i2=1;j2=1;k2=0; }\r
    }\r
    const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;\r
    const x2 = x0 - i2 + 2*G3, y2 = y0 - j2 + 2*G3, z2 = z0 - k2 + 2*G3;\r
    const x3 = x0 - 1 + 3*G3, y3 = y0 - 1 + 3*G3, z3 = z0 - 1 + 3*G3;\r
    const ii = i & 255, jj = j & 255, kk = k & 255;\r
    let t0 = 0.6 - x0*x0 - y0*y0 - z0*z0;\r
    if (t0 < 0) n0 = 0;\r
    else { t0 *= t0; const gi = permMod12[ii+perm[jj+perm[kk]]]; n0 = t0*t0*(grad3[gi][0]*x0+grad3[gi][1]*y0+grad3[gi][2]*z0); }\r
    let t1 = 0.6 - x1*x1 - y1*y1 - z1*z1;\r
    if (t1 < 0) n1 = 0;\r
    else { t1 *= t1; const gi = permMod12[ii+i1+perm[jj+j1+perm[kk+k1]]]; n1 = t1*t1*(grad3[gi][0]*x1+grad3[gi][1]*y1+grad3[gi][2]*z1); }\r
    let t2 = 0.6 - x2*x2 - y2*y2 - z2*z2;\r
    if (t2 < 0) n2 = 0;\r
    else { t2 *= t2; const gi = permMod12[ii+i2+perm[jj+j2+perm[kk+k2]]]; n2 = t2*t2*(grad3[gi][0]*x2+grad3[gi][1]*y2+grad3[gi][2]*z2); }\r
    let t3 = 0.6 - x3*x3 - y3*y3 - z3*z3;\r
    if (t3 < 0) n3 = 0;\r
    else { t3 *= t3; const gi = permMod12[ii+1+perm[jj+1+perm[kk+1]]]; n3 = t3*t3*(grad3[gi][0]*x3+grad3[gi][1]*y3+grad3[gi][2]*z3); }\r
    return 32 * (n0 + n1 + n2 + n3);\r
  };\r
\r
  return SimplexNoise;\r
})();\r
\r
// ─────────────────────────────────────────────\r
// Flow Field Renderer\r
// ─────────────────────────────────────────────\r
(function() {\r
  const canvas = document.getElementById('canvas');\r
  const ctx = canvas.getContext('2d');\r
  const noise = new SimplexNoise(42);\r
  const dpr = window.devicePixelRatio || 1;\r
\r
  let W, H;\r
\r
  function resize() {\r
    W = window.innerWidth;\r
    H = window.innerHeight;\r
    canvas.width = W * dpr;\r
    canvas.height = H * dpr;\r
    canvas.style.width = W + 'px';\r
    canvas.style.height = H + 'px';\r
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
    // Fill with background on resize to avoid flash\r
    ctx.fillStyle = '#0a0a0a';\r
    ctx.fillRect(0, 0, W, H);\r
  }\r
\r
  window.addEventListener('resize', resize);\r
  resize();\r
\r
  // ── Mouse tracking ──\r
  const mouse = { x: -9999, y: -9999, active: false };\r
  window.addEventListener('mousemove', function(e) {\r
    mouse.x = e.clientX;\r
    mouse.y = e.clientY;\r
    mouse.active = true;\r
  });\r
  window.addEventListener('mouseleave', function() {\r
    mouse.active = false;\r
  });\r
\r
  // ── Color palette ──\r
  // Warm tones: amber, gold, coral, with variations\r
  const palette = [\r
    { r: 200, g: 149, b: 108 }, // amber  #c8956c\r
    { r: 212, g: 165, b: 116 }, // gold   #d4a574\r
    { r: 224, g: 120, b: 80  }, // coral  #e07850\r
    { r: 190, g: 130, b: 90  }, // dark amber\r
    { r: 230, g: 180, b: 140 }, // light gold\r
    { r: 210, g: 100, b: 70  }, // deep coral\r
    { r: 180, g: 160, b: 120 }, // muted gold\r
  ];\r
\r
  function lerpColor(a, b, t) {\r
    return {\r
      r: a.r + (b.r - a.r) * t,\r
      g: a.g + (b.g - a.g) * t,\r
      b: a.b + (b.b - a.b) * t\r
    };\r
  }\r
\r
  function getColor(noiseVal) {\r
    // Map noise [-1,1] to palette index\r
    const t = (noiseVal + 1) * 0.5; // 0..1\r
    const idx = t * (palette.length - 1);\r
    const i = Math.floor(idx);\r
    const f = idx - i;\r
    const a = palette[Math.min(i, palette.length - 1)];\r
    const b = palette[Math.min(i + 1, palette.length - 1)];\r
    return lerpColor(a, b, f);\r
  }\r
\r
  // ── Particles ──\r
  const PARTICLE_COUNT = 2500;\r
  let NOISE_SCALE = 0.0025;\r
  let SPEED = 1.2;\r
  const MOUSE_RADIUS = 150;\r
  const MOUSE_FORCE = 2.5;\r
\r
  const particles = [];\r
\r
  function createParticle() {\r
    return {\r
      x: Math.random() * W,\r
      y: Math.random() * H,\r
      speed: 0.4 + Math.random() * 1.0,\r
      alpha: 0.15 + Math.random() * 0.55,\r
      size: 0.5 + Math.random() * 1.5\r
    };\r
  }\r
\r
  for (let i = 0; i < PARTICLE_COUNT; i++) {\r
    particles.push(createParticle());\r
  }\r
\r
  // ── Animation ──\r
  let time = 0;\r
\r
  function draw() {\r
    // Fade previous frame with dark overlay — creates trailing effect\r
    ctx.fillStyle = 'rgba(10, 10, 10, 0.03)';\r
    ctx.fillRect(0, 0, W, H);\r
\r
    time += 0.0008;\r
\r
    for (let i = 0; i < PARTICLE_COUNT; i++) {\r
      const p = particles[i];\r
\r
      // Sample noise field at particle position with time evolution\r
      const nx = p.x * NOISE_SCALE;\r
      const ny = p.y * NOISE_SCALE;\r
      const angle = noise.noise3D(nx, ny, time) * Math.PI * 2;\r
\r
      // Secondary noise for color variation\r
      const colorNoise = noise.noise3D(nx * 1.5 + 100, ny * 1.5 + 100, time * 0.5);\r
\r
      // Velocity from flow field\r
      let vx = Math.cos(angle) * p.speed * SPEED;\r
      let vy = Math.sin(angle) * p.speed * SPEED;\r
\r
      // Mouse interaction — gentle push away\r
      if (mouse.active) {\r
        const dx = p.x - mouse.x;\r
        const dy = p.y - mouse.y;\r
        const dist = Math.sqrt(dx * dx + dy * dy);\r
        if (dist < MOUSE_RADIUS && dist > 0) {\r
          const force = (1 - dist / MOUSE_RADIUS) * MOUSE_FORCE;\r
          vx += (dx / dist) * force;\r
          vy += (dy / dist) * force;\r
        }\r
      }\r
\r
      // Store previous position for line drawing\r
      const px = p.x;\r
      const py = p.y;\r
\r
      // Update position\r
      p.x += vx;\r
      p.y += vy;\r
\r
      // Draw particle trail segment\r
      const color = getColor(colorNoise);\r
      ctx.beginPath();\r
      ctx.moveTo(px, py);\r
      ctx.lineTo(p.x, p.y);\r
      ctx.strokeStyle = 'rgba(' + Math.round(color.r) + ',' + Math.round(color.g) + ',' + Math.round(color.b) + ',' + p.alpha + ')';\r
      ctx.lineWidth = p.size;\r
      ctx.stroke();\r
\r
      // Respawn if offscreen\r
      if (p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) {\r
        p.x = Math.random() * W;\r
        p.y = Math.random() * H;\r
      }\r
    }\r
\r
    requestAnimationFrame(draw);\r
  }\r
\r
  // Initial fill\r
  ctx.fillStyle = '#0a0a0a';\r
  ctx.fillRect(0, 0, W, H);\r
\r
  requestAnimationFrame(draw);\r
\r
  window.addEventListener('message', function(e) {\r
    if (e.data && e.data.type === 'param') {\r
      switch (e.data.name) {\r
        case 'SPEED': SPEED = e.data.value; break;\r
        case 'NOISE_SCALE': NOISE_SCALE = e.data.value; break;\r
      }\r
    }\r
  });\r
})();\r
<\/script>\r
<script defer src="https://static.cloudflareinsights.com/beacon.min.js/v8c78df7c7c0f484497ecbca7046644da1771523124516" integrity="sha512-8DS7rgIrAmghBFwoOTujcf6D9rXvH8xm8JQ1Ja01h9QX8EzXldiszufYa4IFfKdLUKTTrnSFXLDkUEOTrZQ8Qg==" data-cf-beacon='{"version":"2024.11.0","token":"216c03e5eb1b42998a91f716785010f9","r":1,"server_timing":{"name":{"cfCacheStatus":true,"cfEdge":true,"cfExtPri":true,"cfL4":true,"cfOrigin":true,"cfSpeedBrain":true},"location_startswith":null}}' crossorigin="anonymous"><\/script>\r
</body>\r
</html>\r
`,er=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Aegis Security - Remixed Bento</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>\r
    <link rel="preconnect" href="https://fonts.googleapis.com">\r
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Space+Mono&display=swap" rel="stylesheet">\r
</head>\r
<body class="bg-[#111111] text-black antialiased min-h-screen flex items-center justify-center p-4 md:p-8 lg:p-12 overflow-x-hidden selection:bg-yellow-300 selection:text-black" style="font-family: 'Space Mono', monospace;">\r
\r
    <!-- Bento Grid Container -->\r
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 w-full max-w-5xl mx-auto min-h-[85vh] py-8">\r
        \r
        <!-- Card 1: Grainy / Light (Black Globe) -->\r
        <article class="col-span-1 relative w-full h-[500px] md:h-auto min-h-[450px] rounded-[2rem] flex flex-col justify-between p-8 overflow-hidden shadow-2xl border border-transparent" style="background: linear-gradient(#f4f4f0, #f4f4f0) padding-box, linear-gradient(135deg, #ffffff 0%, #d1d5db 100%) border-box;">\r
            <!-- Noise Overlay -->\r
            <div class="absolute inset-0 z-10 pointer-events-none opacity-[0.15]" style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E'); mix-blend-mode: multiply;"></div>\r
            \r
            <!-- WebGL Background -->\r
            <div class="absolute inset-0 z-0 top-1/4">\r
                <canvas id="webgl-lines" class="w-full h-full opacity-60"></canvas>\r
            </div>\r
\r
            <!-- Header -->\r
            <header class="relative z-20 flex justify-between items-center text-sm tracking-tight font-normal">\r
                <div class="flex items-center gap-1.5">\r
                    <iconify-icon icon="solar:shield-network-linear" width="20" height="20" style="stroke-width: 1.5;"></iconify-icon>\r
                    <span>aegis</span>\r
                </div>\r
                <span class="text-xs opacity-50 uppercase tracking-widest">Sector.01</span>\r
            </header>\r
\r
            <!-- Main Content -->\r
            <main class="relative z-20 mt-auto">\r
                <h2 class="text-3xl md:text-4xl tracking-tight leading-[1.1] mb-4 masked-reveal">\r
                    Absolute stealth.<br>Zero presence.\r
                </h2>\r
                <p class="text-xs leading-relaxed font-sans max-w-[220px] text-black/70 masked-reveal" style="font-family: 'Inter', sans-serif;">\r
                    Your network footprint.<br>Entirely eradicated.\r
                </p>\r
            </main>\r
        </article>\r
\r
        <!-- Card 2: Yellow Grid + Aura Asset Image -->\r
        <article class="col-span-1 relative w-full h-[500px] md:h-auto min-h-[450px] rounded-[2rem] flex flex-col justify-between p-8 overflow-hidden shadow-2xl border border-transparent" style="background: linear-gradient(#FDE047, #FDE047) padding-box, linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(202,138,4,0.4) 100%) border-box;">\r
            \r
            <!-- Aura Asset Image Background -->\r
            <div class="absolute inset-0 z-0 opacity-40 mix-blend-multiply pointer-events-none">\r
                <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/724142aa-44a6-48d3-9cf3-761e00d05b78_1600w.jpg" class="w-full h-full object-cover" alt="Futuristic Deconstructed Pyramid">\r
            </div>\r
\r
            <!-- Grid Background Overlay -->\r
            <div class="absolute inset-0 z-0 opacity-[0.15] pointer-events-none" style="background-image: linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px); background-size: 1.5rem 1.5rem;"></div>\r
\r
            <!-- Header -->\r
            <header class="relative z-20 flex justify-between items-center text-sm tracking-tight font-normal">\r
                <div class="flex items-center gap-1.5">\r
                    <iconify-icon icon="solar:shield-network-linear" width="20" height="20" style="stroke-width: 1.5;"></iconify-icon>\r
                    <span>aegis</span>\r
                </div>\r
                <span class="text-xs opacity-50 uppercase tracking-widest">Sector.02</span>\r
            </header>\r
\r
            <!-- Main Content -->\r
            <main class="relative z-20 mt-auto">\r
                <h2 class="text-3xl md:text-4xl tracking-tight leading-[1.1] masked-reveal">\r
                    Adaptive shields.<br>Total autonomy.\r
                </h2>\r
            </main>\r
        </article>\r
\r
        <!-- Card 3: Black Halftone -->\r
        <article class="col-span-1 md:col-span-2 relative w-full h-[450px] md:h-[350px] rounded-[2rem] flex flex-col md:flex-row justify-between p-8 overflow-hidden text-white shadow-2xl border border-transparent" style="font-family: 'Inter', sans-serif; background: linear-gradient(#0A0A0A, #0A0A0A) padding-box, linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%) border-box;">\r
            \r
            <!-- WebGL Halftone Background -->\r
            <div class="absolute inset-0 z-0 md:left-1/3 pointer-events-none">\r
                <canvas id="webgl-halftone" class="w-full h-full"></canvas>\r
            </div>\r
\r
            <!-- Header (Left on desktop) -->\r
            <header class="relative z-20 flex md:flex-col justify-between md:justify-start items-center md:items-start text-sm tracking-tight font-normal text-white/90 gap-4" style="font-family: 'Space Mono', monospace;">\r
                <div class="flex items-center gap-1.5">\r
                    <iconify-icon icon="solar:shield-network-linear" width="20" height="20" class="text-yellow-400" style="stroke-width: 1.5;"></iconify-icon>\r
                    <span>aegis</span>\r
                </div>\r
                <span class="text-xs opacity-50 uppercase tracking-widest">Sector.03</span>\r
            </header>\r
\r
            <!-- Main Content (Right on desktop) -->\r
            <main class="relative z-20 mt-auto md:mt-0 md:self-end md:text-right max-w-md w-full">\r
                <h2 class="text-4xl md:text-5xl tracking-tight leading-[1.1] font-normal mb-4 md:mb-6 uppercase masked-reveal">\r
                    Quantum<br>Core.\r
                </h2>\r
                <p class="text-xs leading-relaxed text-white/70 md:ml-auto md:max-w-[240px] masked-reveal" style="font-family: 'Space Mono', monospace;">\r
                    Next-gen cryptography<br>for modern infrastructure.\r
                </p>\r
            </main>\r
        </article>\r
\r
    </div>\r
\r
    <script>\r
        // GSAP ScrollTrigger Setup\r
        gsap.registerPlugin(ScrollTrigger);\r
\r
        // Utility: Split text into words and wrap for masking\r
        function wrapWords(element) {\r
            const text = element.innerHTML;\r
            const words = text.split(/(<br>|\\s+)/).filter(Boolean);\r
            element.innerHTML = '';\r
            \r
            words.forEach(word => {\r
                if (word === '<br>') {\r
                    element.appendChild(document.createElement('br'));\r
                    return;\r
                }\r
                if (word.trim() === '') {\r
                    element.appendChild(document.createTextNode(' '));\r
                    return;\r
                }\r
\r
                const outerSpan = document.createElement('span');\r
                outerSpan.style.display = 'inline-block';\r
                outerSpan.style.overflow = 'hidden';\r
                outerSpan.style.verticalAlign = 'bottom';\r
                outerSpan.style.paddingBottom = '0.1em'; // Prevent clipping on descenders\r
\r
                const innerSpan = document.createElement('span');\r
                innerSpan.style.display = 'inline-block';\r
                innerSpan.innerHTML = word;\r
                innerSpan.classList.add('reveal-target');\r
                innerSpan.style.transform = 'translateY(110%)';\r
                innerSpan.style.willChange = 'transform';\r
\r
                outerSpan.appendChild(innerSpan);\r
                element.appendChild(outerSpan);\r
            });\r
        }\r
\r
        // Apply masking structure and animation\r
        document.querySelectorAll('.masked-reveal').forEach(el => {\r
            wrapWords(el);\r
            \r
            gsap.to(el.querySelectorAll('.reveal-target'), {\r
                scrollTrigger: {\r
                    trigger: el,\r
                    start: "top 90%",\r
                    toggleActions: "play none none reverse"\r
                },\r
                y: "0%",\r
                duration: 0.85,\r
                ease: "power4.out",\r
                stagger: 0.04\r
            });\r
        });\r
\r
        /* --- WebGL Section 1: Abstract Lines --- */\r
        const initLinesWebGL = () => {\r
            const canvas = document.getElementById('webgl-lines');\r
            if(!canvas) return;\r
            const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });\r
            const scene = new THREE.Scene();\r
            const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);\r
            \r
            const resize = () => {\r
                const parent = canvas.parentElement;\r
                const width = parent.clientWidth;\r
                const height = parent.clientHeight;\r
                renderer.setSize(width, height);\r
                camera.aspect = width / height;\r
                camera.updateProjectionMatrix();\r
            };\r
            window.addEventListener('resize', resize);\r
            resize();\r
\r
            camera.position.z = 4.5;\r
\r
            const group = new THREE.Group();\r
            scene.add(group);\r
\r
            const material = new THREE.LineBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.85 }); \r
            const particlesCount = 200;\r
            \r
            const geometry = new THREE.BufferGeometry();\r
            const positions = new Float32Array(particlesCount * 3);\r
            \r
            for(let i = 0; i < particlesCount * 3; i+=3) {\r
                const r = 2.5;\r
                const theta = Math.random() * Math.PI * 2;\r
                const phi = Math.acos((Math.random() * 2) - 1);\r
                \r
                positions[i] = r * Math.sin(phi) * Math.cos(theta);\r
                positions[i+1] = r * Math.sin(phi) * Math.sin(theta);\r
                positions[i+2] = r * Math.cos(phi);\r
            }\r
            \r
            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));\r
            \r
            const index = [];\r
            for (let i = 0; i < particlesCount; i++) {\r
                for (let j = i + 1; j < particlesCount; j++) {\r
                    const dx = positions[i*3] - positions[j*3];\r
                    const dy = positions[i*3+1] - positions[j*3+1];\r
                    const dz = positions[i*3+2] - positions[j*3+2];\r
                    const distSq = dx*dx + dy*dy + dz*dz;\r
                    if (distSq < 1.2) { \r
                        index.push(i, j);\r
                    }\r
                }\r
            }\r
            geometry.setIndex(index);\r
            \r
            const lines = new THREE.LineSegments(geometry, material);\r
            group.add(lines);\r
\r
            const animate = () => {\r
                requestAnimationFrame(animate);\r
                group.rotation.y += 0.002;\r
                group.rotation.x += 0.001;\r
                renderer.render(scene, camera);\r
            };\r
            animate();\r
        };\r
\r
        /* --- WebGL Section 3: Animated Halftone --- */\r
        const initHalftoneWebGL = () => {\r
            const canvas = document.getElementById('webgl-halftone');\r
            if(!canvas) return;\r
            const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });\r
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));\r
            renderer.setClearColor(0x0A0A0A, 1);\r
            const scene = new THREE.Scene();\r
            const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);\r
            \r
            const resize = () => {\r
                const parent = canvas.parentElement;\r
                const width = Math.max(1, (parent && parent.clientWidth) || window.innerWidth || canvas.clientWidth || 1);\r
                const height = Math.max(1, (parent && parent.clientHeight) || window.innerHeight || canvas.clientHeight || 1);\r
                renderer.setSize(width, height, false);\r
                canvas.style.width = '100%';\r
                canvas.style.height = '100%';\r
                const aspect = width / height;\r
                camera.left = -aspect;\r
                camera.right = aspect;\r
                camera.bottom = -1;\r
                camera.top = 1;\r
                camera.updateProjectionMatrix();\r
            };\r
            window.addEventListener('resize', resize);\r
            resize();\r
            camera.position.z = 1;\r
\r
            const gridSize = 20;\r
            const geometry = new THREE.BufferGeometry();\r
            const positions = [];\r
            const scales = [];\r
\r
            for (let x = -gridSize; x <= gridSize; x++) {\r
                for (let y = -gridSize; y <= gridSize; y++) {\r
                    positions.push(x * 0.15, y * 0.15, 0);\r
                    scales.push(1); \r
                }\r
            }\r
\r
            geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));\r
            geometry.setAttribute('scale', new THREE.Float32BufferAttribute(scales, 1));\r
\r
            const material = new THREE.ShaderMaterial({\r
                uniforms: {\r
                    time: { value: 0 },\r
                    color1: { value: new THREE.Color(0xFBBF24) }, \r
                    color2: { value: new THREE.Color(0xFFFFFF) }\r
                },\r
                vertexShader: \`\r
                    attribute float scale;\r
                    varying vec2 vUv;\r
                    varying float vScale;\r
                    uniform float time;\r
                    \r
                    void main() {\r
                        vUv = position.xy;\r
                        float dist = length(position.xy);\r
                        float animatedScale = scale * (sin(dist * 6.0 - time * 2.5) * 0.5 + 0.5);\r
                        vScale = animatedScale;\r
                        \r
                        gl_PointSize = animatedScale * 5.0; \r
                        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\r
                    }\r
                \`,\r
                fragmentShader: \`\r
                    uniform vec3 color1;\r
                    uniform vec3 color2;\r
                    varying vec2 vUv;\r
                    varying float vScale;\r
                    \r
                    void main() {\r
                        vec2 coord = gl_PointCoord - vec2(0.5);\r
                        if(length(coord) > 0.5) discard;\r
                        \r
                        vec3 finalColor = mix(color2, color1, (vUv.y + 1.0) * 0.5);\r
                        gl_FragColor = vec4(finalColor, vScale * 0.9);\r
                    }\r
                \`,\r
                transparent: true\r
            });\r
\r
            const points = new THREE.Points(geometry, material);\r
            scene.add(points);\r
\r
            const clock = new THREE.Clock();\r
            const animate = () => {\r
                requestAnimationFrame(animate);\r
                material.uniforms.time.value = clock.getElapsedTime();\r
                renderer.render(scene, camera);\r
            };\r
            animate();\r
        };\r
\r
        // Initialize WebGL instances\r
        initLinesWebGL();\r
        initHalftoneWebGL();\r
    <\/script>\r
</body>\r
</html>`,z=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Network Diagnostics</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <!-- GSAP & ScrollTrigger for Masked Reveal -->\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400&family=JetBrains+Mono:wght@200;300;400&display=swap" rel="stylesheet">\r
    <style>\r
        /* Essential mask utility for inner gradient borders */\r
        .mask-border {\r
            -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);\r
            mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);\r
            -webkit-mask-composite: destination-out;\r
            mask-composite: exclude;\r
        }\r
    </style>\r
</head>\r
<body class="bg-[#020804] text-white/90 antialiased min-h-screen flex items-center justify-center p-6 md:p-12 selection:bg-[#34d399]/20 font-sans relative overflow-hidden">\r
\r
    <!-- Aura Asset Image Background Layer -->\r
    <div class="absolute inset-0 z-0 opacity-20 bg-[url('https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/fa51902b-c2a4-4c33-a96e-a8f1ef67edc6_1600w.jpg')] bg-cover bg-center pointer-events-none mix-blend-screen"></div>\r
\r
    <!-- WebGL-style Lines & Particles Background -->\r
    <canvas id="bg-waves" class="absolute inset-0 z-0 pointer-events-none opacity-40"></canvas>\r
\r
    <main id="main-container" class="max-w-7xl w-full relative bg-white/[0.04] p-px z-10 backdrop-blur-sm shadow-2xl shadow-[#34d399]/5 rounded-sm">\r
        \r
        <div id="flashlight" class="absolute inset-0 z-0 opacity-0 transition-opacity duration-300 pointer-events-none" style="background: radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(52,211,153,0.08), transparent 40%);"></div>\r
\r
        <!-- Corner Accents -->\r
        <div class="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 border border-[#34d399]/30 bg-[#020804] z-30"></div>\r
        <div class="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 border border-[#34d399]/30 bg-[#020804] z-30"></div>\r
        <div class="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 border border-[#34d399]/30 bg-[#020804] z-30"></div>\r
        <div class="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 border border-[#34d399]/30 bg-[#020804] z-30"></div>\r
\r
        <!-- Horizontal Shooting Line -->\r
        <div class="hidden md:block absolute -top-px left-0 right-0 h-px overflow-hidden z-20 pointer-events-none">\r
            <div id="shoot-h" class="absolute top-0 left-0 w-64 h-full bg-gradient-to-r from-transparent via-[#34d399]/80 to-transparent"></div>\r
        </div>\r
\r
        <div class="grid grid-cols-1 md:grid-cols-3 gap-y-px md:gap-x-px relative z-10">\r
            \r
            <article class="relative flex flex-col py-12 md:p-12 bg-[#020804]/90 backdrop-blur-md">\r
                <!-- Border Gradient Overlay -->\r
                <div class="absolute inset-0 border border-transparent bg-[linear-gradient(to_bottom,rgba(52,211,153,0.35),transparent)] mask-border pointer-events-none z-20"></div>\r
\r
                <header class="text-xs text-white/40 mb-16 uppercase tracking-widest font-mono flex items-center gap-3 font-extralight">\r
                    <iconify-icon icon="solar:cpu-linear" stroke-width="1.5" class="text-sm text-[#34d399] drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]"></iconify-icon>\r
                    CORE-X\r
                </header>\r
                <div class="flex-grow flex items-center justify-center mb-16 relative h-56 w-full">\r
                    <canvas id="canvas-layers" class="absolute inset-0 w-full h-full" style="touch-action: none;"></canvas>\r
                </div>\r
                <div>\r
                    <h3 class="text-lg font-extralight tracking-tight mb-3 text-white/90 flex items-center">\r
                        <span class="typewriter" data-text="Neural Synchrony"></span><span class="animate-pulse inline-block w-1 h-4 bg-[#34d399]/80 ml-2 shadow-[0_0_8px_rgba(52,211,153,0.6)]"></span>\r
                    </h3>\r
                    <p class="text-sm text-white/40 leading-relaxed font-extralight reveal-text">Optimized for zero-latency cognitive routing, maintaining absolute parity across decentralized processing nodes.</p>\r
                </div>\r
            </article>\r
\r
            <article class="relative flex flex-col py-12 md:p-12 bg-[#020804]/90 backdrop-blur-md">\r
                <!-- Border Gradient Overlay -->\r
                <div class="absolute inset-0 border border-transparent bg-[linear-gradient(to_bottom,rgba(52,211,153,0.35),transparent)] mask-border pointer-events-none z-20"></div>\r
                \r
                <div class="hidden md:block absolute top-0 bottom-0 -left-px w-px overflow-hidden z-20 pointer-events-none">\r
                    <div id="shoot1" class="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-transparent via-[#34d399]/70 to-transparent"></div>\r
                </div>\r
                \r
                <header class="text-xs text-white/40 mb-16 uppercase tracking-widest font-mono flex items-center gap-3 font-extralight">\r
                    <iconify-icon icon="solar:server-square-linear" stroke-width="1.5" class="text-sm text-[#34d399] drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]"></iconify-icon>\r
                    LINK-Y\r
                </header>\r
                <div class="flex-grow flex items-center justify-center mb-16 relative h-56 w-full">\r
                    <canvas id="canvas-nodes" class="absolute inset-0 w-full h-full" style="touch-action: none;"></canvas>\r
                </div>\r
                <div>\r
                    <h3 class="text-lg font-extralight tracking-tight mb-3 text-white/90 flex items-center">\r
                        <span class="typewriter" data-text="Fluid Topologies"></span><span class="animate-pulse inline-block w-1 h-4 bg-[#34d399]/80 ml-2 shadow-[0_0_8px_rgba(52,211,153,0.6)]"></span>\r
                    </h3>\r
                    <p class="text-sm text-white/40 leading-relaxed font-extralight reveal-text">Self-healing network architectures that dynamically adjust vectors to circumvent bottlenecks and systemic anomalies.</p>\r
                </div>\r
            </article>\r
\r
            <article class="relative flex flex-col py-12 md:p-12 bg-[#020804]/90 backdrop-blur-md">\r
                <!-- Border Gradient Overlay -->\r
                <div class="absolute inset-0 border border-transparent bg-[linear-gradient(to_bottom,rgba(52,211,153,0.35),transparent)] mask-border pointer-events-none z-20"></div>\r
\r
                <div class="hidden md:block absolute top-0 bottom-0 -left-px w-px overflow-hidden z-20 pointer-events-none">\r
                    <div id="shoot2" class="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent via-[#34d399]/60 to-transparent"></div>\r
                </div>\r
                <div class="hidden md:block absolute top-0 bottom-0 -right-px w-px overflow-hidden z-20 pointer-events-none">\r
                    <div id="shoot3" class="absolute top-0 left-0 w-full h-56 bg-gradient-to-b from-transparent via-[#34d399]/70 to-transparent"></div>\r
                </div>\r
\r
                <header class="text-xs text-white/40 mb-16 uppercase tracking-widest font-mono flex items-center gap-3 font-extralight">\r
                    <iconify-icon icon="solar:network-linear" stroke-width="1.5" class="text-sm text-[#34d399] drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]"></iconify-icon>\r
                    GRID-Z\r
                </header>\r
                <div class="flex-grow flex items-center justify-center mb-16 relative h-56 w-full">\r
                    <canvas id="canvas-flow" class="absolute inset-0 w-full h-full" style="touch-action: none;"></canvas>\r
                </div>\r
                <div>\r
                    <h3 class="text-lg font-extralight tracking-tight mb-3 text-white/90 flex items-center">\r
                        <span class="typewriter" data-text="Elastic Matrices"></span><span class="animate-pulse inline-block w-1 h-4 bg-[#34d399]/80 ml-2 shadow-[0_0_8px_rgba(52,211,153,0.6)]"></span>\r
                    </h3>\r
                    <p class="text-sm text-white/40 leading-relaxed font-extralight reveal-text">Responsive structural frameworks that instantly allocate computational mass during spikes and retract to preserve efficiency.</p>\r
                </div>\r
            </article>\r
\r
        </div>\r
    </main>\r
\r
    <script>\r
        // WebGL-style Background (Lines & Particles)\r
        const bgCanvas = document.getElementById('bg-waves');\r
        const bgCtx = bgCanvas.getContext('2d', { alpha: true });\r
        let bw, bh, bgT = 0;\r
        const resizeBg = () => {\r
            bw = window.innerWidth; bh = window.innerHeight;\r
            bgCanvas.width = bw; bgCanvas.height = bh;\r
        };\r
        window.addEventListener('resize', resizeBg);\r
        resizeBg();\r
\r
        const drawBg = () => {\r
            bgT += 0.012;\r
            bgCtx.clearRect(0, 0, bw, bh);\r
            bgCtx.save();\r
            bgCtx.translate(bw / 2, bh / 2 + 150);\r
            \r
            const cols = 32, rows = 22, sp = 65;\r
            bgCtx.lineWidth = 1;\r
            \r
            for(let z = 0; z < rows; z++) {\r
                for(let x = 0; x < cols; x++) {\r
                    const px = (x - cols/2) * sp;\r
                    const pz = z * sp;\r
                    const scale = 800 / (800 + pz);\r
                    const sx = px * scale;\r
                    const y = Math.sin(x * 0.3 + bgT) * Math.cos(z * 0.3 + bgT) * 60;\r
                    const sy = (y + 50) * scale - 200;\r
\r
                    bgCtx.fillStyle = \`rgba(52,211,153, \${0.7 * scale})\`;\r
                    bgCtx.beginPath();\r
                    bgCtx.arc(sx, sy, 1.2 * scale, 0, Math.PI*2);\r
                    bgCtx.fill();\r
\r
                    if (x > 0) {\r
                        const pxL = (x - 1 - cols/2) * sp;\r
                        const sxL = pxL * scale;\r
                        const yL = Math.sin((x - 1) * 0.3 + bgT) * Math.cos(z * 0.3 + bgT) * 60;\r
                        const syL = (yL + 50) * scale - 200;\r
                        bgCtx.strokeStyle = \`rgba(52,211,153, \${0.12 * scale})\`;\r
                        bgCtx.beginPath();\r
                        bgCtx.moveTo(sx, sy); bgCtx.lineTo(sxL, syL);\r
                        bgCtx.stroke();\r
                    }\r
                    if (z > 0) {\r
                        const pzU = (z - 1) * sp;\r
                        const scaleU = 800 / (800 + pzU);\r
                        const sxU = px * scaleU;\r
                        const yU = Math.sin(x * 0.3 + bgT) * Math.cos((z - 1) * 0.3 + bgT) * 60;\r
                        const syU = (yU + 50) * scaleU - 200;\r
                        bgCtx.strokeStyle = \`rgba(52,211,153, \${0.12 * scale})\`;\r
                        bgCtx.beginPath();\r
                        bgCtx.moveTo(sx, sy); bgCtx.lineTo(sxU, syU);\r
                        bgCtx.stroke();\r
                    }\r
                }\r
            }\r
            bgCtx.restore();\r
            requestAnimationFrame(drawBg);\r
        };\r
        drawBg();\r
\r
        // Interactive & Shooting Lines\r
        const mainEl = document.getElementById('main-container');\r
        const flash = document.getElementById('flashlight');\r
        const s1 = document.getElementById('shoot1'), s2 = document.getElementById('shoot2');\r
        const s3 = document.getElementById('shoot3'), sh = document.getElementById('shoot-h');\r
        let pos1 = -200, pos2 = -400, pos3 = -300, posH = -300;\r
\r
        mainEl.addEventListener('mousemove', (e) => {\r
            const rect = mainEl.getBoundingClientRect();\r
            flash.style.setProperty('--x', \`\${e.clientX - rect.left}px\`);\r
            flash.style.setProperty('--y', \`\${e.clientY - rect.top}px\`);\r
            flash.style.opacity = '1';\r
        });\r
        mainEl.addEventListener('mouseleave', () => flash.style.opacity = '0');\r
\r
        const animateShoots = () => {\r
            const h = mainEl.offsetHeight || 1000, w = mainEl.offsetWidth || 1200;\r
            pos1 += 2.5; pos2 += 1.8; pos3 += 3; posH += 3.5;\r
            if (pos1 > h) pos1 = -200;\r
            if (pos2 > h) pos2 = -200;\r
            if (pos3 > h) pos3 = -200;\r
            if (posH > w) posH = -300;\r
            if (s1) s1.style.transform = \`translateY(\${pos1}px)\`;\r
            if (s2) s2.style.transform = \`translateY(\${pos2}px)\`;\r
            if (s3) s3.style.transform = \`translateY(\${pos3}px)\`;\r
            if (sh) sh.style.transform = \`translateX(\${posH}px)\`;\r
            requestAnimationFrame(animateShoots);\r
        };\r
        animateShoots();\r
\r
        // Typewriter Effect\r
        document.querySelectorAll('.typewriter').forEach(el => {\r
            const text = el.getAttribute('data-text');\r
            let i = 0, isDeleting = false;\r
            const type = () => {\r
                i += isDeleting ? -1 : 1;\r
                el.textContent = text.substring(0, i);\r
                let delay = isDeleting ? 30 : 80;\r
                if (!isDeleting && i === text.length) { delay = 4000; isDeleting = true; }\r
                else if (isDeleting && i === 0) { delay = 1500; isDeleting = false; }\r
                setTimeout(type, delay);\r
            };\r
            type();\r
        });\r
\r
        // GSAP Masked Staggered Word Reveal \r
        gsap.registerPlugin(ScrollTrigger);\r
        document.querySelectorAll('.reveal-text').forEach((el) => {\r
            const words = el.innerText.split(' ');\r
            el.innerHTML = '';\r
            words.forEach(word => {\r
                const wrapper = document.createElement('span');\r
                wrapper.className = 'inline-block overflow-hidden mr-[0.25em] align-bottom leading-tight';\r
                const inner = document.createElement('span');\r
                inner.className = 'inline-block translate-y-full will-change-transform';\r
                inner.innerText = word;\r
                wrapper.appendChild(inner);\r
                el.appendChild(wrapper);\r
            });\r
\r
            gsap.to(el.querySelectorAll('.will-change-transform'), {\r
                y: 0,\r
                ease: "power4.out",\r
                duration: 0.8,\r
                stagger: 0.02,\r
                scrollTrigger: {\r
                    trigger: el,\r
                    start: "top 95%",\r
                }\r
            });\r
        });\r
\r
        // 3D Canvas Utilities\r
        const projectIso = (x, y, z) => {\r
            const angle = Math.PI / 6; \r
            return { x: (x - z) * Math.cos(angle), y: y + (x + z) * Math.sin(angle) };\r
        };\r
\r
        const setupCanvas = (id, renderFn) => {\r
            const canvas = document.getElementById(id);\r
            const ctx = canvas.getContext('2d', { alpha: true });\r
            let w, h, time = 0;\r
            const resize = () => {\r
                const rect = canvas.parentElement.getBoundingClientRect();\r
                w = rect.width; h = rect.height;\r
                const dpr = window.devicePixelRatio || 1;\r
                canvas.width = w * dpr; canvas.height = h * dpr;\r
                ctx.scale(dpr, dpr);\r
            };\r
            window.addEventListener('resize', resize);\r
            resize();\r
            const loop = () => {\r
                time += 0.015;\r
                ctx.clearRect(0, 0, w, h);\r
                ctx.save();\r
                ctx.translate(w / 2, h / 2 + 5);\r
                renderFn(ctx, time);\r
                ctx.restore();\r
                requestAnimationFrame(loop);\r
            };\r
            loop();\r
        };\r
\r
        // Card 1: Fixed Cropping\r
        setupCanvas('canvas-layers', (ctx, t) => {\r
            const size = 42, layers = 5, gap = 20;\r
            ctx.lineWidth = 1;\r
            for (let i = layers - 1; i >= 0; i--) {\r
                const yOff = i * gap - (layers * gap) / 2 + Math.sin(t + i * 0.4) * 4;\r
                const p1 = projectIso(-size, yOff, -size), p2 = projectIso(size, yOff, -size);\r
                const p3 = projectIso(size, yOff, size), p4 = projectIso(-size, yOff, size);\r
\r
                ctx.beginPath();\r
                ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);\r
                ctx.lineTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y); ctx.closePath();\r
                \r
                ctx.fillStyle = '#020804'; ctx.fill();\r
                ctx.strokeStyle = i === 0 ? 'rgba(52,211,153,0.8)' : 'rgba(52,211,153,0.15)';\r
                ctx.stroke();\r
\r
                if (i === 0) {\r
                    ctx.save();\r
                    const center = projectIso(0, yOff, 0);\r
                    ctx.translate(center.x, center.y); ctx.scale(1, 0.5);\r
                    const sqSize = size * 0.55;\r
                    ctx.beginPath(); ctx.rect(-sqSize, -sqSize, sqSize * 2, sqSize * 2);\r
                    ctx.strokeStyle = 'rgba(52,211,153,0.4)'; ctx.stroke();\r
                    ctx.clip();\r
                    for(let j = -sqSize; j < sqSize; j += 4) {\r
                        ctx.beginPath(); ctx.moveTo(-sqSize, j); ctx.lineTo(sqSize, j);\r
                        ctx.strokeStyle = 'rgba(52,211,153,0.2)'; ctx.stroke();\r
                    }\r
                    ctx.restore();\r
                }\r
                \r
                if (i < layers - 1) {\r
                    const nextY = (i+1) * gap - (layers * gap) / 2 + Math.sin(t + (i+1) * 0.4) * 4;\r
                    const p1Next = projectIso(-size, nextY, -size), p3Next = projectIso(size, nextY, size);\r
                    ctx.beginPath(); ctx.setLineDash([2, 2]);\r
                    ctx.moveTo(p1.x, p1.y); ctx.lineTo(p1Next.x, p1Next.y);\r
                    ctx.moveTo(p3.x, p3.y); ctx.lineTo(p3Next.x, p3Next.y);\r
                    ctx.strokeStyle = 'rgba(52,211,153,0.1)'; ctx.stroke();\r
                    ctx.setLineDash([]);\r
                }\r
            }\r
        });\r
\r
        // Card 2\r
        const drawCube = (ctx, x, y, z, s, colorStr) => {\r
            const pts = [\r
                projectIso(x-s, y-s, z-s), projectIso(x+s, y-s, z-s), projectIso(x+s, y-s, z+s), projectIso(x-s, y-s, z+s),\r
                projectIso(x-s, y+s, z-s), projectIso(x+s, y+s, z-s), projectIso(x+s, y+s, z+s), projectIso(x-s, y+s, z+s)\r
            ];\r
            ctx.strokeStyle = colorStr; ctx.lineWidth = 1;\r
            ctx.beginPath();\r
            ctx.moveTo(pts[0].x, pts[0].y); ctx.lineTo(pts[1].x, pts[1].y); ctx.lineTo(pts[2].x, pts[2].y); ctx.lineTo(pts[3].x, pts[3].y); ctx.closePath();\r
            ctx.moveTo(pts[4].x, pts[4].y); ctx.lineTo(pts[5].x, pts[5].y); ctx.lineTo(pts[6].x, pts[6].y); ctx.lineTo(pts[7].x, pts[7].y); ctx.closePath();\r
            ctx.moveTo(pts[0].x, pts[0].y); ctx.lineTo(pts[4].x, pts[4].y);\r
            ctx.moveTo(pts[1].x, pts[1].y); ctx.lineTo(pts[5].x, pts[5].y);\r
            ctx.moveTo(pts[2].x, pts[2].y); ctx.lineTo(pts[6].x, pts[6].y);\r
            ctx.moveTo(pts[3].x, pts[3].y); ctx.lineTo(pts[7].x, pts[7].y);\r
            ctx.stroke();\r
        };\r
\r
        setupCanvas('canvas-nodes', (ctx, t) => {\r
            const s = 22, float = Math.sin(t) * 4;\r
            drawCube(ctx, -35, -float, -35, s, 'rgba(52,211,153,0.15)');\r
            drawCube(ctx, 35, float, -35, s, 'rgba(52,211,153,0.15)');\r
            drawCube(ctx, -35, float, 35, s, 'rgba(52,211,153,0.15)');\r
            drawCube(ctx, 35, -float, 35, s, 'rgba(52,211,153,0.15)');\r
            drawCube(ctx, 0, Math.cos(t)*6 - 15, 0, s*0.9, 'rgba(52,211,153,0.6)'); \r
        });\r
\r
        // Card 3\r
        setupCanvas('canvas-flow', (ctx, t) => {\r
            const size = 65, segments = 22, step = (size * 2) / segments;\r
            ctx.lineWidth = 1;\r
            const getH = (x, z) => {\r
                const dist = Math.sqrt(x*x + z*z);\r
                const peak = Math.max(0, 45 - dist * 1.1);\r
                const wave = Math.sin(x*0.2 + t*1.5) * Math.cos(z*0.2 + t*1.5) * 5;\r
                return -peak - wave + 15;\r
            };\r
\r
            for (let z = -size; z < size; z += step) {\r
                for (let x = -size; x < size; x += step) {\r
                    const y1 = getH(x, z), y2 = getH(x + step, z);\r
                    const y3 = getH(x + step, z + step), y4 = getH(x, z + step);\r
                    const p1 = projectIso(x, y1, z), p2 = projectIso(x + step, y2, z);\r
                    const p3 = projectIso(x + step, y3, z + step), p4 = projectIso(x, y4, z + step);\r
\r
                    ctx.beginPath();\r
                    ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);\r
                    ctx.lineTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y); ctx.closePath();\r
                    ctx.fillStyle = '#020804'; ctx.fill();\r
\r
                    const heightRatio = Math.max(0, (-y1) / 30);\r
                    const alpha = 0.05 + heightRatio * 0.4;\r
                    ctx.strokeStyle = heightRatio > 0.6 ? \`rgba(52,211,153,\${alpha + 0.3})\` : \`rgba(52,211,153,\${alpha + 0.05})\`;\r
                    ctx.stroke();\r
                }\r
            }\r
        });\r
    <\/script>\r
</body>\r
</html>`,nr=`<!doctype html>\r
<html lang="en" data-autofocus-guard-installed="1"><head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Vanguard Security - Intelligence</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <!-- GSAP for Masked Reveal -->\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
<style>*, ::before, ::after{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgb(59 130 246 / 0.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgb(59 130 246 / 0.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }/* ! tailwindcss v3.4.17 | MIT License | https://tailwindcss.com */*,::after,::before{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}::after,::before{--tw-content:''}:host,html{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0px}.top-0{top:0px}.z-0{z-index:0}.z-50{z-index:50}.z-10{z-index:10}.mx-4{margin-left:1rem;margin-right:1rem}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.mt-2{margin-top:0.5rem}.mt-auto{margin-top:auto}.flex{display:flex}.grid{display:grid}.h-1{height:0.25rem}.h-32{height:8rem}.h-\\[65vh\\]{height:65vh}.h-full{height:100%}.min-h-screen{min-height:100vh}.min-h-\\[500px\\]{min-height:500px}.w-full{width:100%}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-7xl{max-width:80rem}.max-w-\\[40px\\]{max-width:40px}.grid-cols-1{grid-template-columns:repeat(1, minmax(0, 1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.items-end{align-items:flex-end}.items-center{align-items:center}.items-baseline{align-items:baseline}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1\\.5{gap:0.375rem}.gap-2{gap:0.5rem}.gap-3{gap:0.75rem}.gap-6{gap:1.5rem}.gap-\\[2px\\]{gap:2px}.overflow-hidden{overflow:hidden}.rounded{border-radius:0.25rem}.rounded-md{border-radius:0.375rem}.rounded-sm{border-radius:0.125rem}.rounded-xl{border-radius:0.75rem}.border-b{border-bottom-width:1px}.border-white\\/5{border-color:rgb(255 255 255 / 0.05)}.bg-\\[\\#0a0a0a\\]{--tw-bg-opacity:1;background-color:rgb(10 10 10 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0a0a0a\\]\\/80{background-color:rgb(10 10 10 / 0.8)}.bg-\\[\\#1a1a1a\\]{--tw-bg-opacity:1;background-color:rgb(26 26 26 / var(--tw-bg-opacity, 1))}.bg-blue-600{--tw-bg-opacity:1;background-color:rgb(37 99 235 / var(--tw-bg-opacity, 1))}.bg-\\[\\#121212\\]{--tw-bg-opacity:1;background-color:rgb(18 18 18 / var(--tw-bg-opacity, 1))}.bg-blue-500\\/80{background-color:rgb(59 130 246 / 0.8)}.bg-purple-500\\/80{background-color:rgb(168 85 247 / 0.8)}.bg-slate-500{--tw-bg-opacity:1;background-color:rgb(100 116 139 / var(--tw-bg-opacity, 1))}.p-6{padding:1.5rem}.px-1\\.5{padding-left:0.375rem;padding-right:0.375rem}.px-3{padding-left:0.75rem;padding-right:0.75rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.py-0\\.5{padding-top:0.125rem;padding-bottom:0.125rem}.py-1\\.5{padding-top:0.375rem;padding-bottom:0.375rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-12{padding-top:3rem;padding-bottom:3rem}.pt-16{padding-top:4rem}.pt-6{padding-top:1.5rem}.text-center{text-align:center}.font-sans{font-family:ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"}.text-base{font-size:1rem;line-height:1.5rem}.text-xs{font-size:0.75rem;line-height:1rem}.text-5xl{font-size:3rem;line-height:1}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:0.875rem;line-height:1.25rem}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.font-light{font-weight:300}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-0.025em}.tracking-wide{letter-spacing:0.025em}.text-slate-200{--tw-text-opacity:1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity:1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity:1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity:1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity:1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-80{opacity:0.8}.backdrop-blur-md{--tw-backdrop-blur:blur(12px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition-colors{transition-property:color, background-color, border-color, fill, stroke, -webkit-text-decoration-color;transition-property:color, background-color, border-color, text-decoration-color, fill, stroke;transition-property:color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color;transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1);transition-duration:150ms}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1);transition-duration:150ms}.duration-300{transition-duration:300ms}.selection\\:bg-blue-500\\/30 *::selection{background-color:rgb(59 130 246 / 0.3)}.selection\\:bg-blue-500\\/30::selection{background-color:rgb(59 130 246 / 0.3)}.before\\:absolute::before{content:var(--tw-content);position:absolute}.before\\:inset-0::before{content:var(--tw-content);inset:0px}.before\\:-z-10::before{content:var(--tw-content);z-index:-10}.before\\:rounded-md::before{content:var(--tw-content);border-radius:0.375rem}.before\\:rounded-xl::before{content:var(--tw-content);border-radius:0.75rem}.before\\:bg-gradient-to-b::before{content:var(--tw-content);background-image:linear-gradient(to bottom, var(--tw-gradient-stops))}.before\\:from-white\\/20::before{content:var(--tw-content);--tw-gradient-from:rgb(255 255 255 / 0.2) var(--tw-gradient-from-position);--tw-gradient-to:rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to)}.before\\:from-white\\/15::before{content:var(--tw-content);--tw-gradient-from:rgb(255 255 255 / 0.15) var(--tw-gradient-from-position);--tw-gradient-to:rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to)}.before\\:to-transparent::before{content:var(--tw-content);--tw-gradient-to:transparent var(--tw-gradient-to-position)}.before\\:p-\\[1px\\]::before{content:var(--tw-content);padding:1px}.before\\:transition-colors::before{content:var(--tw-content);transition-property:color, background-color, border-color, fill, stroke, -webkit-text-decoration-color;transition-property:color, background-color, border-color, text-decoration-color, fill, stroke;transition-property:color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color;transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1);transition-duration:150ms}.before\\:duration-500::before{content:var(--tw-content);transition-duration:500ms}.before\\:\\[mask-composite\\:exclude\\]::before{content:var(--tw-content);-webkit-mask-composite:xor;mask-composite:exclude}.before\\:\\[mask\\:linear-gradient\\(\\#fff_0_0\\)_content-box\\2c linear-gradient\\(\\#fff_0_0\\)\\]::before{content:var(--tw-content);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)}.hover\\:bg-\\[\\#222\\]:hover{--tw-bg-opacity:1;background-color:rgb(34 34 34 / var(--tw-bg-opacity, 1))}.hover\\:before\\:from-white\\/25:hover::before{content:var(--tw-content);--tw-gradient-from:rgb(255 255 255 / 0.25) var(--tw-gradient-from-position);--tw-gradient-to:rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to)}.group:hover .group-hover\\:opacity-100{opacity:1}@media (min-width: 768px){.md\\:grid-cols-2{grid-template-columns:repeat(2, minmax(0, 1fr))}.md\\:text-7xl{font-size:4.5rem;line-height:1}.md\\:text-xl{font-size:1.25rem;line-height:1.75rem}}@media (min-width: 1024px){.lg\\:grid-cols-3{grid-template-columns:repeat(3, minmax(0, 1fr))}.lg\\:text-2xl{font-size:1.5rem;line-height:2rem}.lg\\:text-8xl{font-size:6rem;line-height:1}}</style><meta name="disabled-font-classes" content="font-inter,font-roboto,font-poppins,font-playfair,font-merriweather,font-bricolage,font-work-sans,font-pt-serif,font-space-mono,font-cormorant,font-newsreader,font-dm-sans,font-oswald,font-geist-mono,font-space-grotesk,font-montserrat,font-quicksand,font-google-sans-flex,font-nunito,font-geist,font-jakarta,font-instrument-serif"><link id="all-fonts-link-font-manrope" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&amp;display=swap"><style id="all-fonts-style-font-manrope">.font-manrope { font-family: 'Manrope', sans-serif !important; }</style></head>\r
<body class="bg-[#0a0a0a] text-slate-200 min-h-screen selection:bg-blue-500/30 antialiased font-sans">\r
\r
    <!-- Header -->\r
    <header class="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">\r
        <div class="flex items-center gap-2">\r
            <span class="text-base text-white tracking-tight font-medium font-sans">Vanguard</span>\r
            <span class="bg-blue-600 text-white text-xs px-1.5 py-0.5 rounded tracking-wide font-sans">Security</span>\r
        </div>\r
        <button class="relative flex items-center gap-1.5 bg-[#1a1a1a] hover:bg-[#222] transition-colors text-slate-300 text-xs px-3 py-1.5 rounded-md z-0 before:absolute before:inset-0 before:-z-10 before:rounded-md before:p-[1px] before:bg-gradient-to-b before:from-white/20 before:to-transparent before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[mask-composite:exclude] before:[WebkitMaskComposite:xor] font-sans">\r
            <iconify-icon icon="solar:alt-arrow-left-linear" stroke-width="1.5"></iconify-icon>\r
            Back to Portal\r
        </button>\r
    </header>\r
\r
    <!-- Hero Section with Canvas Animation & Aura Background -->\r
    <section class="relative w-full h-[65vh] min-h-[500px] flex items-center justify-center overflow-hidden border-b border-white/5 pt-16">\r
        <!-- Aura Abstract Asset Image Background -->\r
        <div class="absolute inset-0 z-0 opacity-20 mix-blend-screen bg-[url('https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/fa51902b-c2a4-4c33-a96e-a8f1ef67edc6_3840w.jpg')] bg-cover bg-center"></div>\r
        \r
        <!-- WebGL/Canvas Background -->\r
        <canvas id="particle-canvas" class="absolute inset-0 z-0 w-full h-full opacity-80" width="1519" height="715"></canvas>\r
        \r
        <!-- Hero Content -->\r
        <div class="relative z-10 text-center mx-4 max-w-4xl w-full">\r
            <h1 class="reveal-text text-5xl md:text-7xl lg:text-8xl text-white tracking-tight leading-tight mb-6 font-manrope font-light">\r
                Autonomous Cyber<br>Immunity\r
            </h1>\r
            <p class="reveal-text text-lg md:text-xl lg:text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-manrope font-light">\r
                Securing global infrastructure through AI-driven threat intelligence and proactive zero-day neutralization.\r
            </p>\r
        </div>\r
    </section>\r
\r
    <!-- Content Grid Section -->\r
    <section class="max-w-7xl mx-auto px-6 py-12">\r
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">\r
            \r
            <!-- Card 1 -->\r
            <div class="relative bg-[#121212] rounded-xl p-6 h-full flex flex-col group z-0 before:absolute before:inset-0 before:-z-10 before:rounded-xl before:p-[1px] before:bg-gradient-to-b before:from-white/15 hover:before:from-white/25 before:to-transparent before:transition-colors before:duration-500 before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[mask-composite:exclude] before:[WebkitMaskComposite:xor]">\r
                <div class="mb-4">\r
                    <h3 class="reveal-text text-base text-white tracking-tight flex items-baseline gap-2 font-medium font-sans">\r
                        Sentinel Protocol <span class="text-xs text-slate-500 font-normal font-sans">(Threat Detection)</span>\r
                    </h3>\r
                    <p class="text-sm text-slate-400 mt-2 leading-relaxed font-normal font-sans">\r
                        Deep learning algorithms monitoring data streams to isolate vulnerabilities before they manifest.\r
                    </p>\r
                </div>\r
                \r
                <!-- Animated Dot Chart -->\r
                <div class="mt-auto pt-6 flex items-end gap-3 h-32 opacity-80 group-hover:opacity-100 transition-opacity">\r
                    <!-- Bars -->\r
                    <div class="chart-col flex flex-col-reverse gap-[2px] w-full max-w-[40px]">\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                    </div>\r
                    <div class="chart-col flex flex-col-reverse gap-[2px] w-full max-w-[40px]">\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                    </div>\r
                    <div class="chart-col flex flex-col-reverse gap-[2px] w-full max-w-[40px]">\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-slate-500 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- Card 2 -->\r
            <div class="relative bg-[#121212] rounded-xl p-6 h-full flex flex-col group z-0 before:absolute before:inset-0 before:-z-10 before:rounded-xl before:p-[1px] before:bg-gradient-to-b before:from-white/15 hover:before:from-white/25 before:to-transparent before:transition-colors before:duration-500 before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[mask-composite:exclude] before:[WebkitMaskComposite:xor]">\r
                <div class="mb-4">\r
                    <h3 class="reveal-text text-base text-white tracking-tight flex items-baseline gap-2 font-medium font-sans">\r
                        Nexus Guardian <span class="text-xs text-slate-500 font-normal font-sans">(Node Security)</span>\r
                    </h3>\r
                    <p class="text-sm text-slate-400 mt-2 leading-relaxed font-normal font-sans">\r
                        Heuristic analysis tracking process execution and memory states to halt malicious payloads instantly.\r
                    </p>\r
                </div>\r
                \r
                <!-- Animated Dot Chart (Purple tint) -->\r
                <div class="mt-auto pt-6 flex items-end gap-3 h-32 opacity-80 group-hover:opacity-100 transition-opacity">\r
                    <div class="chart-col flex flex-col-reverse gap-[2px] w-full max-w-[40px]">\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                    </div>\r
                    <div class="chart-col flex flex-col-reverse gap-[2px] w-full max-w-[40px]">\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                    </div>\r
                    <div class="chart-col flex flex-col-reverse gap-[2px] w-full max-w-[40px]">\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-purple-500/80 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- Card 3 -->\r
            <div class="relative bg-[#121212] rounded-xl p-6 h-full flex flex-col group z-0 before:absolute before:inset-0 before:-z-10 before:rounded-xl before:p-[1px] before:bg-gradient-to-b before:from-white/15 hover:before:from-white/25 before:to-transparent before:transition-colors before:duration-500 before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[mask-composite:exclude] before:[WebkitMaskComposite:xor]">\r
                <div class="mb-4">\r
                    <h3 class="reveal-text text-base text-white tracking-tight flex items-baseline gap-2 font-medium font-sans">\r
                        Aether Monitor <span class="text-xs text-slate-500 font-normal font-sans">(Cloud Defense)</span>\r
                    </h3>\r
                    <p class="text-sm text-slate-400 mt-2 leading-relaxed font-normal font-sans">\r
                        Continuous validation of distributed environments and access controls to maintain absolute state integrity.\r
                    </p>\r
                </div>\r
                \r
                <!-- Animated Dot Chart (Blue tint) -->\r
                <div class="mt-auto pt-6 flex items-end gap-3 h-32 opacity-80 group-hover:opacity-100 transition-opacity">\r
                    <div class="chart-col flex flex-col-reverse gap-[2px] w-full max-w-[40px]">\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 0.15;"></div>\r
                    </div>\r
                    <div class="chart-col flex flex-col-reverse gap-[2px] w-full max-w-[40px]">\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                        <div class="chart-dot w-full h-1 bg-blue-500/80 rounded-sm transition-opacity duration-300" style="opacity: 1;"></div>\r
                    </div>\r
                </div>\r
            </div>\r
\r
        </div>\r
    </section>\r
\r
    <!-- Scripts -->\r
    <script>\r
        document.addEventListener("DOMContentLoaded", () => {\r
            // Text Masked Reveal with GSAP Split Logic\r
            document.querySelectorAll('.reveal-text').forEach(el => {\r
                const html = el.innerHTML;\r
                const newHtml = html.split(/(<br\\s*\\/?>|\\s+)/).map(part => {\r
                    if (part.match(/<br/i)) return part;\r
                    if (part.trim() === '') return part; \r
                    return \`<span style="display:inline-block; overflow:hidden; vertical-align:top;"><span class="reveal-word" style="display:inline-block; transform:translateY(100%); opacity:0;">\${part}</span></span>\`;\r
                }).join('');\r
                el.innerHTML = newHtml;\r
            });\r
\r
            gsap.registerPlugin(ScrollTrigger);\r
            gsap.utils.toArray('.reveal-text').forEach(el => {\r
                gsap.to(el.querySelectorAll('.reveal-word'), {\r
                    y: '0%',\r
                    opacity: 1,\r
                    duration: 0.8,\r
                    stagger: 0.04,\r
                    ease: 'power3.out',\r
                    scrollTrigger: {\r
                        trigger: el,\r
                        start: 'top 90%'\r
                    }\r
                });\r
            });\r
\r
            // Chart Animation Logic\r
            setInterval(() => {\r
                document.querySelectorAll('.chart-col').forEach(col => {\r
                    const dots = col.querySelectorAll('.chart-dot');\r
                    const activeCount = Math.floor(Math.random() * (dots.length + 1));\r
                    dots.forEach((dot, index) => {\r
                        dot.style.opacity = index < activeCount ? '1' : '0.15';\r
                    });\r
                });\r
            }, 600);\r
\r
            // Canvas Background Logic\r
            const canvas = document.getElementById('particle-canvas');\r
            if (canvas) {\r
                const ctx = canvas.getContext('2d');\r
                let width, height;\r
                \r
                const spacing = 16;\r
                const dotRadius = 1.5;\r
                let time = 0;\r
\r
                function resize() {\r
                    width = canvas.width = canvas.offsetWidth;\r
                    height = canvas.height = canvas.offsetHeight;\r
                }\r
                \r
                window.addEventListener('resize', resize);\r
                resize();\r
\r
                function draw() {\r
                    ctx.clearRect(0, 0, width, height);\r
                    \r
                    const cols = Math.floor(width / spacing);\r
                    const rows = Math.floor(height / spacing);\r
                    \r
                    const offsetX = (width - cols * spacing) / 2;\r
                    const offsetY = (height - rows * spacing) / 2;\r
\r
                    for (let i = 0; i <= cols; i++) {\r
                        for (let j = 0; j <= rows; j++) {\r
                            const x = offsetX + i * spacing;\r
                            const y = offsetY + j * spacing;\r
                            \r
                            const nx = i * 0.1;\r
                            const ny = j * 0.1;\r
                            \r
                            const wave1 = Math.sin(nx + time * 0.5) * Math.cos(ny - time * 0.3);\r
                            const wave2 = Math.sin(nx * 0.5 - ny * 0.5 + time * 0.8);\r
                            const value = wave1 + wave2;\r
\r
                            if (value > 0.1) {\r
                                ctx.beginPath();\r
                                ctx.arc(x, y, dotRadius, 0, Math.PI * 2);\r
\r
                                const highlightCheck = Math.sin(i * 12.34) * Math.cos(j * 56.78);\r
                                \r
                                if (highlightCheck > 0.98) {\r
                                    ctx.fillStyle = '#3b82f6'; // Blue highlight\r
                                } else if (highlightCheck < -0.98) {\r
                                    ctx.fillStyle = '#8b5cf6'; // Purple highlight\r
                                } else {\r
                                    const alpha = Math.min(0.6, (value - 0.1) * 0.8);\r
                                    ctx.fillStyle = \`rgba(148, 163, 184, \${alpha})\`;\r
                                }\r
                                \r
                                ctx.fill();\r
                            }\r
                        }\r
                    }\r
                    \r
                    time += 0.02;\r
                    requestAnimationFrame(draw);\r
                }\r
                \r
                draw();\r
            }\r
        });\r
    <\/script>\r
\r
</body></html>`,tr=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Skeuomorphic Toggle UI - Blue Remix</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
</head>\r
<body class="bg-slate-50 flex items-center justify-center min-h-screen p-4 antialiased" style="background-image: linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px); background-size: 120px 120px; background-position: center center;">\r
\r
    <!-- Card Container with Premium Gradient Border -->\r
    <div id="toggle-card" class="relative rounded-[2rem] w-full max-w-[380px] shadow-[0_25px_50px_-12px_rgba(15,23,42,0.12)] p-[1px] bg-gradient-to-b from-slate-200/80 via-slate-100/50 to-slate-50/20 z-10">\r
        \r
        <div class="bg-white rounded-[calc(2rem-1px)] w-full h-full overflow-hidden flex flex-col relative">\r
            \r
            <!-- Top Section: 3D Environment -->\r
            <div class="relative h-64 w-full flex items-center justify-center overflow-hidden" style="background: radial-gradient(circle at 50% 50%, #f0f7ff 0%, #ffffff 80%);">\r
                \r
                <!-- Light Rays -->\r
                <div class="absolute inset-0 pointer-events-none opacity-40" style="background: repeating-conic-gradient(from 0deg at 50% -10%, rgba(59, 130, 246, 0.04) 0deg, transparent 4deg, transparent 8deg, rgba(59, 130, 246, 0.04) 12deg);"></div>\r
\r
                <!-- Soft Overlay Shadows -->\r
                <div class="absolute inset-0 pointer-events-none" style="box-shadow: inset 0 20px 40px -10px rgba(0,0,0,0.04), inset 0 -20px 40px -10px rgba(59, 130, 246, 0.05);"></div>\r
\r
                <!-- Simulated WebGL Waves / Ripples -->\r
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none">\r
                    <!-- Ambient Wave Base -->\r
                    <div class="absolute bottom-0 w-full h-32" style="background: radial-gradient(ellipse at 50% 100%, rgba(59, 130, 246, 0.08) 0%, transparent 70%);"></div>\r
                    \r
                    <!-- Outer Ripple -->\r
                    <div class="absolute w-[320px] h-[160px] rounded-[80px]" style="border: 1px solid rgba(96, 165, 250, 0.05); box-shadow: 0 0 30px rgba(96, 165, 250, 0.06), inset 0 0 20px rgba(96, 165, 250, 0.03);"></div>\r
                    <!-- Middle Ripple -->\r
                    <div class="absolute w-[260px] h-[120px] rounded-[60px]" style="border: 1px solid rgba(96, 165, 250, 0.12); box-shadow: 0 0 20px rgba(96, 165, 250, 0.1), inset 0 0 15px rgba(96, 165, 250, 0.05);"></div>\r
                    <!-- Inner Ripple -->\r
                    <div class="absolute w-[220px] h-[90px] rounded-[45px]" style="border: 1px solid rgba(96, 165, 250, 0.2); box-shadow: 0 0 15px rgba(96, 165, 250, 0.18), inset 0 0 10px rgba(96, 165, 250, 0.1);"></div>\r
                </div>\r
\r
                <!-- Dotted Pattern Arc -->\r
                <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[120px] pointer-events-none" style="mask-image: radial-gradient(circle at bottom, transparent 50px, black 51px); -webkit-mask-image: radial-gradient(circle at bottom, transparent 50px, black 51px);">\r
                    <div class="w-full h-full opacity-40" style="background-image: radial-gradient(rgba(59, 130, 246, 0.7) 1.5px, transparent 1.5px); background-size: 8px 8px; mask-image: linear-gradient(to bottom, black, transparent); -webkit-mask-image: linear-gradient(to bottom, black, transparent);"></div>\r
                </div>\r
\r
                <!-- Skeuomorphic Toggle Control -->\r
                <div id="skeuomorphic-toggle" role="switch" aria-checked="true" tabindex="0" class="relative z-10 w-48 h-16 rounded-full p-1.5 cursor-pointer select-none" style="background: repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px), linear-gradient(180deg, #dbeafe 0%, #93c5fd 100%); box-shadow: inset 0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 4px rgba(255,255,255,0.7), 0 0 0 6px rgba(239, 246, 255, 0.8), 0 0 25px 5px rgba(96, 165, 250, 0.4); border: 1px solid #60a5fa; transition: background 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;">\r
                    <div id="skeuomorphic-thumb" class="absolute top-1.5 left-1.5 w-[116px] h-[calc(100%-0.75rem)] rounded-full flex items-center justify-center" style="background: linear-gradient(180deg, #ffffff 0%, #f4f8ff 100%); box-shadow: 0 10px 20px -4px rgba(37, 99, 235, 0.3), 0 4px 6px -2px rgba(0,0,0,0.04), inset 0 3px 4px rgba(255,255,255,1), inset 0 -2px 4px rgba(96, 165, 250, 0.2); border: 1px solid #e0edfa; transform: translateX(64px); transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;">\r
                        <span class="text-sm font-normal text-slate-800 tracking-wide" style="text-shadow: 0 1px 1px rgba(255,255,255,0.9); transition: color 0.35s ease, opacity 0.35s ease;">Live Sync</span>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- Bottom Section: Content -->\r
            <div class="p-7 pb-9 bg-white z-20 relative">\r
                <!-- Icon -->\r
                <div class="w-8 h-8 rounded-[0.6rem] mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #60a5fa 0%, #2563eb 100%); box-shadow: inset 0 2px 2px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.1), 0 4px 8px -2px rgba(37, 99, 235, 0.4); border: 1px solid #1d4ed8;">\r
                    <iconify-icon icon="solar:server-square-linear" class="text-white text-base" style="filter: drop-shadow(0 1px 1px rgba(0,0,0,0.2));"></iconify-icon>\r
                </div>\r
                \r
                <!-- Text -->\r
                <h2 class="text-xl font-normal tracking-tight text-slate-900 mb-1.5 mask-reveal">Real-time Updates</h2>\r
                <p class="text-sm text-slate-500 leading-relaxed mask-reveal">Seamless background integration keeps everything current.</p>\r
            </div>\r
            \r
        </div>\r
    </div>\r
\r
    <script>\r
        (function () {\r
            var toggle = document.getElementById('skeuomorphic-toggle');\r
            var thumb = document.getElementById('skeuomorphic-thumb');\r
            var label = thumb && thumb.querySelector('span');\r
            if (!toggle || !thumb) return;\r
\r
            var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px), linear-gradient(180deg, #dbeafe 0%, #93c5fd 100%)';\r
            var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px), linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%)';\r
            var ON_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 4px rgba(255,255,255,0.7), 0 0 0 6px rgba(239, 246, 255, 0.8), 0 0 25px 5px rgba(96, 165, 250, 0.4)';\r
            var OFF_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.12), inset 0 -2px 4px rgba(255,255,255,0.55), 0 0 0 6px rgba(241, 245, 249, 0.9), 0 0 18px 2px rgba(148, 163, 184, 0.25)';\r
            var ON_BORDER = '#60a5fa';\r
            var OFF_BORDER = '#94a3b8';\r
            var ON_THUMB_SHADOW = '0 10px 20px -4px rgba(37, 99, 235, 0.3), 0 4px 6px -2px rgba(0,0,0,0.04), inset 0 3px 4px rgba(255,255,255,1), inset 0 -2px 4px rgba(96, 165, 250, 0.2)';\r
            var OFF_THUMB_SHADOW = '0 8px 16px -4px rgba(15, 23, 42, 0.18), 0 3px 5px -2px rgba(0,0,0,0.05), inset 0 3px 4px rgba(255,255,255,1), inset 0 -2px 4px rgba(148, 163, 184, 0.25)';\r
\r
            function travel() {\r
                return Math.max(0, toggle.clientWidth - thumb.clientWidth - 12);\r
            }\r
\r
            function apply(on) {\r
                toggle.setAttribute('aria-checked', on ? 'true' : 'false');\r
                toggle.style.background = on ? ON_BG : OFF_BG;\r
                toggle.style.boxShadow = on ? ON_SHADOW : OFF_SHADOW;\r
                toggle.style.borderColor = on ? ON_BORDER : OFF_BORDER;\r
                thumb.style.transform = 'translateX(' + (on ? travel() : 0) + 'px)';\r
                thumb.style.boxShadow = on ? ON_THUMB_SHADOW : OFF_THUMB_SHADOW;\r
                if (label) {\r
                    label.style.opacity = on ? '1' : '0.72';\r
                    label.style.color = on ? '#1e293b' : '#475569';\r
                }\r
            }\r
\r
            function flip() {\r
                apply(toggle.getAttribute('aria-checked') !== 'true');\r
            }\r
\r
            apply(true);\r
            toggle.addEventListener('click', flip);\r
            toggle.addEventListener('keydown', function (e) {\r
                if (e.key === 'Enter' || e.key === ' ') {\r
                    e.preventDefault();\r
                    flip();\r
                }\r
            });\r
            window.addEventListener('resize', function () {\r
                apply(toggle.getAttribute('aria-checked') === 'true');\r
            });\r
        })();\r
\r
        document.addEventListener("DOMContentLoaded", () => {\r
            if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;\r
            gsap.registerPlugin(ScrollTrigger);\r
            \r
            document.querySelectorAll('.mask-reveal').forEach(el => {\r
                const text = el.innerText;\r
                el.innerHTML = '';\r
                \r
                text.split(/(\\s+)/).forEach(part => {\r
                    if (!part.trim()) {\r
                        el.appendChild(document.createTextNode(part));\r
                        return;\r
                    }\r
                    \r
                    const wrapper = document.createElement('span');\r
                    wrapper.style.display = 'inline-block';\r
                    wrapper.style.overflow = 'hidden';\r
                    wrapper.style.verticalAlign = 'bottom';\r
                    \r
                    const inner = document.createElement('span');\r
                    inner.innerText = part;\r
                    inner.style.display = 'inline-block';\r
                    inner.className = 'reveal-word';\r
                    inner.style.transform = 'translateY(110%)';\r
                    inner.style.opacity = '0';\r
                    \r
                    wrapper.appendChild(inner);\r
                    el.appendChild(wrapper);\r
                });\r
                \r
                gsap.to(el.querySelectorAll('.reveal-word'), {\r
                    y: '0%',\r
                    opacity: 1,\r
                    duration: 0.6,\r
                    stagger: 0.04,\r
                    ease: 'power3.out',\r
                    scrollTrigger: {\r
                        trigger: el,\r
                        start: 'top 95%',\r
                    }\r
                });\r
            });\r
        });\r
    <\/script>\r
</body>\r
</html>`,ar=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Quantum Matrix State</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <link rel="preconnect" href="https://fonts.googleapis.com">\r
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
    <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Geist:wght@300;400&family=Gloock&display=swap" rel="stylesheet">\r
</head>\r
<body class="bg-[#050505] text-white h-screen w-screen overflow-hidden relative selection:bg-white/20 selection:text-white">\r
    \r
    <!-- WebGL Background Canvas -->\r
    <canvas id="glcanvas" class="absolute inset-0 z-0 w-full h-full"></canvas>\r
\r
    <!-- Aura Asset Image Overlay (Mix Blend Texture) -->\r
    <div class="absolute inset-0 z-10 opacity-30 mix-blend-screen pointer-events-none bg-[url('https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/fa51902b-c2a4-4c33-a96e-a8f1ef67edc6_1600w.jpg')] bg-cover bg-center"></div>\r
\r
    <!-- Structural Framing Lines with Corner Squares -->\r
    <div class="absolute inset-6 md:inset-12 border border-white/10 pointer-events-none z-20 transition-all duration-1000 fade-target" style="opacity: 0;">\r
        <div class="absolute -top-1 -left-1 w-2 h-2 border border-white/30 bg-[#050505]"></div>\r
        <div class="absolute -top-1 -right-1 w-2 h-2 border border-white/30 bg-[#050505]"></div>\r
        <div class="absolute -bottom-1 -left-1 w-2 h-2 border border-white/30 bg-[#050505]"></div>\r
        <div class="absolute -bottom-1 -right-1 w-2 h-2 border border-white/30 bg-[#050505]"></div>\r
    </div>\r
\r
    <!-- Main Content Overlay -->\r
    <main class="absolute inset-0 z-30 p-12 md:p-20 flex flex-col justify-between pointer-events-none">\r
        \r
        <!-- Top Row: Editorial Grid Metadata -->\r
        <header class="grid grid-cols-2 md:grid-cols-3 w-full gap-8 fade-target transition-all duration-1000 ease-out font-['DM_Mono'] uppercase" style="opacity: 0; transform: translateY(10px);">\r
            <div class="flex flex-col gap-2 text-xs text-gray-500 tracking-widest font-light">\r
                <span class="text-gray-200">SYSTEM — 09</span>\r
                <span>NETWORK UPLINK</span>\r
            </div>\r
            <div class="hidden md:flex flex-col gap-2 text-xs text-gray-500 tracking-widest font-light text-center">\r
                <span class="text-gray-200">PING 1.2MS</span>\r
                <span>SYNC COMPLETE</span>\r
            </div>\r
            <div class="flex flex-col gap-2 text-xs text-gray-500 tracking-widest font-light text-right">\r
                <span class="text-gray-200">SECURITY</span>\r
                <span>SECURED</span>\r
            </div>\r
        </header>\r
\r
        <!-- Middle: Dashboard Layout -->\r
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center w-full gap-12 md:gap-8 fade-target transition-all duration-1000 ease-out flex-1 mt-12 md:mt-0" style="opacity: 0; transform: translateY(10px);">\r
            \r
            <!-- Left: Title & Context -->\r
            <section class="flex-shrink-0 z-40 pointer-events-auto">\r
                <h2 class="font-['Gloock'] text-5xl md:text-7xl font-normal tracking-tight text-white leading-none uppercase">\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">QUANTUM</span></span><br>\r
                    <span class="inline-block overflow-hidden align-bottom italic text-gray-300 pr-4"><span class="reveal-word inline-block translate-y-full">MATRIX</span></span>\r
                </h2>\r
                <p class="font-['Geist'] text-sm text-gray-400 mt-6 max-w-xs font-light leading-relaxed">\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">Continuous</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">monitoring</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">of</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">decentralized</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">server</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">arrays.</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">All</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">telemetry</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">data</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">is</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">perfectly</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">synchronized</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">across</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">the</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">global</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">infrastructure</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-word inline-block translate-y-full">network.</span></span>\r
                </p>\r
            </section>\r
\r
            <!-- Right: Telemetry Grid -->\r
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl pointer-events-auto font-['Geist'] z-40">\r
                <!-- Metric Card 1 -->\r
                <div class="p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent h-full">\r
                    <div class="bg-[#050505]/70 backdrop-blur-md p-5 flex flex-col gap-4 hover:bg-white/5 transition-colors duration-500 h-full">\r
                        <div class="flex justify-between items-center text-xs font-['DM_Mono'] text-gray-400 tracking-widest uppercase">\r
                            <span>Bandwidth</span>\r
                            <iconify-icon icon="solar:graph-up-linear" stroke-width="1.5" class="text-base text-gray-200"></iconify-icon>\r
                        </div>\r
                        <div class="text-3xl font-normal tracking-tight text-white">142.8<span class="text-sm text-gray-500 ml-1 font-light">GB/s</span></div>\r
                        <div class="w-full h-0.5 bg-white/10 mt-2">\r
                            <div class="h-full bg-gray-300 w-[88%]"></div>\r
                        </div>\r
                    </div>\r
                </div>\r
                \r
                <!-- Metric Card 2 -->\r
                <div class="p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent h-full">\r
                    <div class="bg-[#050505]/70 backdrop-blur-md p-5 flex flex-col gap-4 hover:bg-white/5 transition-colors duration-500 h-full">\r
                        <div class="flex justify-between items-center text-xs font-['DM_Mono'] text-gray-400 tracking-widest uppercase">\r
                            <span>Server Uplinks</span>\r
                            <iconify-icon icon="solar:server-square-linear" stroke-width="1.5" class="text-base text-gray-200"></iconify-icon>\r
                        </div>\r
                        <div class="text-3xl font-normal tracking-tight text-white">8,192</div>\r
                        <div class="flex items-end gap-1 h-4 mt-2 opacity-70">\r
                            <div class="w-full bg-white/20 h-1/2"></div>\r
                            <div class="w-full bg-white/40 h-3/4"></div>\r
                            <div class="w-full bg-white/30 h-1/3"></div>\r
                            <div class="w-full bg-white/60 h-full"></div>\r
                            <div class="w-full bg-white/50 h-2/3"></div>\r
                            <div class="w-full bg-white/80 h-[90%]"></div>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Metric Card 3 -->\r
                <div class="p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent h-full">\r
                    <div class="bg-[#050505]/70 backdrop-blur-md p-5 flex flex-col gap-4 hover:bg-white/5 transition-colors duration-500 h-full">\r
                        <div class="flex justify-between items-center text-xs font-['DM_Mono'] text-gray-400 tracking-widest uppercase">\r
                            <span>Health</span>\r
                            <div class="w-1.5 h-1.5 rounded-full bg-gray-200 animate-pulse"></div>\r
                        </div>\r
                        <div class="text-xl font-normal tracking-tight text-gray-200 leading-snug mt-auto">\r
                            Systems nominal across all primary regions.\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Metric Card 4 -->\r
                <div class="p-[1px] bg-gradient-to-br from-white/30 via-white/5 to-transparent h-full">\r
                    <div class="bg-[#050505]/70 backdrop-blur-md p-5 flex flex-col gap-4 hover:bg-white/5 transition-colors duration-500 h-full">\r
                        <div class="flex justify-between items-center text-xs font-['DM_Mono'] text-gray-400 tracking-widest uppercase">\r
                            <span>Firewalls</span>\r
                            <iconify-icon icon="solar:shield-check-linear" stroke-width="1.5" class="text-base text-gray-200"></iconify-icon>\r
                        </div>\r
                        <div class="flex flex-wrap gap-2 mt-auto font-['DM_Mono']">\r
                            <span class="text-xs border border-white/10 px-2 py-1 text-gray-300">AES-256</span>\r
                            <span class="text-xs border border-white/10 px-2 py-1 text-gray-300">BIOMETRIC</span>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Bottom Row: Status Footer -->\r
        <footer class="w-full flex justify-between items-end fade-target transition-all duration-1000 ease-out mt-8" style="opacity: 0; transform: translateY(10px);">\r
            <div class="flex items-center gap-3 text-xs text-gray-500 tracking-widest font-['DM_Mono'] uppercase font-light">\r
                <iconify-icon icon="solar:radar-linear" stroke-width="1.5" class="text-lg text-gray-200"></iconify-icon>\r
                <span class="hidden md:inline">MONITORING SECTORS</span>\r
            </div>\r
            <div class="flex flex-col gap-2 text-xs text-gray-500 tracking-widest font-['DM_Mono'] uppercase font-light text-right">\r
                <span class="text-gray-200">ROOT.USER</span>\r
                <span>SESSION ACTIVE</span>\r
            </div>\r
        </footer>\r
    </main>\r
\r
    <!-- UI Animation Logic -->\r
    <script>\r
        window.addEventListener('load', () => {\r
            gsap.registerPlugin(ScrollTrigger);\r
\r
            // Initial UI fade\r
            document.querySelectorAll('.fade-target').forEach((el, i) => {\r
                setTimeout(() => {\r
                    el.style.opacity = '1';\r
                    el.style.transform = 'translateY(0)';\r
                }, i * 150 + 100);\r
            });\r
\r
            // Masked word reveal\r
            gsap.to('.reveal-word', {\r
                scrollTrigger: {\r
                    trigger: '.reveal-word',\r
                    start: 'top 95%',\r
                },\r
                y: '0%',\r
                duration: 0.8,\r
                stagger: 0.03,\r
                ease: 'power4.out',\r
                delay: 0.3\r
            });\r
        });\r
    <\/script>\r
\r
    <!-- WebGL Logic -->\r
    <script>\r
        const canvas = document.getElementById('glcanvas');\r
        const gl = canvas.getContext('webgl');\r
\r
        let mouseX = -1000, mouseY = -1000;\r
        let lastMouseMove = 0;\r
        let currentMouseActive = 0.0;\r
\r
        window.addEventListener('mousemove', (e) => {\r
            mouseX = e.clientX;\r
            mouseY = canvas.clientHeight - e.clientY;\r
            lastMouseMove = Date.now();\r
        });\r
\r
        const vsSource = \`\r
            attribute vec4 aVertexPosition;\r
            void main() {\r
                gl_Position = aVertexPosition;\r
            }\r
        \`;\r
\r
        const fsSource = \`\r
            precision highp float;\r
            uniform vec2 u_resolution;\r
            uniform float u_time;\r
            uniform vec2 u_mouse;\r
            uniform float u_mouseActive;\r
\r
            float hash(float n) { return fract(sin(n)*753.5453123); }\r
            float noise(float x) {\r
                float i = floor(x);\r
                float f = fract(x);\r
                f = f*f*(3.0-2.0*f);\r
                return mix(hash(i), hash(i+1.0), f);\r
            }\r
\r
            vec2 sdLine(vec2 p, vec2 a, vec2 b) {\r
                vec2 pa = p - a, ba = b - a;\r
                float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);\r
                return vec2(length(pa - ba * h), h);\r
            }\r
\r
            float lightning(vec2 uv, vec2 a, vec2 b, float t) {\r
                vec2 ab = b - a;\r
                float len = length(ab);\r
                if(len < 0.01) return 0.0;\r
                vec2 dir = ab / len;\r
                \r
                vec2 pa = uv - a;\r
                float h = clamp(dot(pa, dir) / len, 0.0, 1.0);\r
                float dist = length(pa - dir * (h * len));\r
                \r
                float env = sin(h * 3.1415);\r
                \r
                float offset = (noise(h * 25.0 - t * 35.0) - 0.5) * 0.08 * env;\r
                offset += (noise(h * 70.0 + t * 50.0) - 0.5) * 0.02 * env;\r
                \r
                float d = abs(dist + offset);\r
                \r
                return (0.0002 / (d + 0.0002) + 0.00001 / (d*d + 0.00001)) * env;\r
            }\r
\r
            void main() {\r
                vec2 uv = gl_FragCoord.xy / u_resolution.xy;\r
                uv = uv * 2.0 - 1.0;\r
                uv.x *= u_resolution.x / u_resolution.y;\r
\r
                vec2 mouseUV = u_mouse / u_resolution.xy;\r
                mouseUV = mouseUV * 2.0 - 1.0;\r
                mouseUV.x *= u_resolution.x / u_resolution.y;\r
\r
                vec2 center = vec2(-0.8, -0.2);\r
                center.x += sin(u_time * 0.4) * 0.03;\r
                center.y += cos(u_time * 0.3) * 0.03;\r
\r
                vec2 dirUp = normalize(vec2(0.15, 1.0));\r
                vec2 dirRight = normalize(vec2(1.0, -0.25));\r
                vec2 dirDownLeft = normalize(vec2(-0.8, -0.6));\r
\r
                vec2 l1 = sdLine(uv, center, center + dirUp * 5.0);\r
                vec2 l2 = sdLine(uv, center, center + dirRight * 5.0);\r
                vec2 l3 = sdLine(uv, center, center + dirDownLeft * 5.0);\r
\r
                float intensity = 0.006;\r
                float glow = intensity / (l1.x + 0.001) +\r
                             intensity / (l2.x + 0.001) +\r
                             (intensity * 0.4) / (l3.x + 0.001);\r
\r
                float pulse1 = smoothstep(0.1, 0.0, abs(l1.y - fract(u_time * 0.4))) * 0.03 / (l1.x + 0.001);\r
                float pulse2 = smoothstep(0.1, 0.0, abs(l2.y - fract(u_time * 0.5 + 0.3))) * 0.03 / (l2.x + 0.001);\r
                float pulse3 = smoothstep(0.1, 0.0, abs(l3.y - fract(u_time * 0.3 + 0.7))) * 0.015 / (l3.x + 0.001);\r
                glow += pulse1 + pulse2 + pulse3;\r
\r
                vec2 p1 = center + dirUp * clamp(dot(mouseUV - center, dirUp), 0.0, 5.0);\r
                vec2 p2 = center + dirRight * clamp(dot(mouseUV - center, dirRight), 0.0, 5.0);\r
                vec2 p3 = center + dirDownLeft * clamp(dot(mouseUV - center, dirDownLeft), 0.0, 5.0);\r
                \r
                float lgt1 = lightning(uv, p1, mouseUV, u_time);\r
                float lgt2 = lightning(uv, p2, mouseUV, u_time + 10.0);\r
                float lgt3 = lightning(uv, p3, mouseUV, u_time + 20.0);\r
                \r
                float flicker = step(0.1, noise(u_time * 60.0)) * (noise(u_time * 150.0) * 0.8 + 0.2);\r
                \r
                float d1 = length(mouseUV - p1);\r
                float d2 = length(mouseUV - p2);\r
                float d3 = length(mouseUV - p3);\r
                \r
                glow += lgt1 * smoothstep(2.0, 0.0, d1) * u_mouseActive * flicker;\r
                glow += lgt2 * smoothstep(2.0, 0.0, d2) * u_mouseActive * flicker;\r
                glow += lgt3 * smoothstep(2.0, 0.0, d3) * u_mouseActive * flicker;\r
\r
                float distToCenter = length(uv - center);\r
                glow += 0.04 / (distToCenter + 0.01);\r
\r
                vec3 baseColor = vec3(0.6, 0.75, 1.0);\r
                vec3 finalColor = baseColor * glow;\r
\r
                finalColor *= 0.85 + 0.15 * sin(u_time * 2.0 - distToCenter * 8.0);\r
\r
                float vignette = 1.0 - smoothstep(0.4, 2.0, length(uv));\r
                finalColor *= vignette;\r
\r
                float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);\r
                finalColor += n * 0.02;\r
\r
                gl_FragColor = vec4(finalColor, 1.0);\r
            }\r
        \`;\r
\r
        function createShader(gl, type, source) {\r
            const shader = gl.createShader(type);\r
            gl.shaderSource(shader, source);\r
            gl.compileShader(shader);\r
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;\r
            return shader;\r
        }\r
\r
        const shaderProgram = gl.createProgram();\r
        gl.attachShader(shaderProgram, createShader(gl, gl.VERTEX_SHADER, vsSource));\r
        gl.attachShader(shaderProgram, createShader(gl, gl.FRAGMENT_SHADER, fsSource));\r
        gl.linkProgram(shaderProgram);\r
\r
        const programInfo = {\r
            program: shaderProgram,\r
            attribLocations: { vertexPosition: gl.getAttribLocation(shaderProgram, 'aVertexPosition') },\r
            uniformLocations: {\r
                resolution: gl.getUniformLocation(shaderProgram, 'u_resolution'),\r
                time: gl.getUniformLocation(shaderProgram, 'u_time'),\r
                mouse: gl.getUniformLocation(shaderProgram, 'u_mouse'),\r
                mouseActive: gl.getUniformLocation(shaderProgram, 'u_mouseActive'),\r
            },\r
        };\r
\r
        const positionBuffer = gl.createBuffer();\r
        gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);\r
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([1.0, 1.0, -1.0, 1.0, 1.0, -1.0, -1.0, -1.0]), gl.STATIC_DRAW);\r
\r
        let startTime = Date.now();\r
\r
        function render() {\r
            if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {\r
                canvas.width = canvas.clientWidth;\r
                canvas.height = canvas.clientHeight;\r
            }\r
            gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);\r
            gl.useProgram(programInfo.program);\r
\r
            gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);\r
            gl.vertexAttribPointer(programInfo.attribLocations.vertexPosition, 2, gl.FLOAT, false, 0, 0);\r
            gl.enableVertexAttribArray(programInfo.attribLocations.vertexPosition);\r
\r
            let timeSinceMove = Date.now() - lastMouseMove;\r
            let targetActive = timeSinceMove < 150 ? 1.0 : Math.max(0.0, 1.0 - (timeSinceMove - 150) / 350.0);\r
            currentMouseActive += (targetActive - currentMouseActive) * 0.15;\r
\r
            gl.uniform2f(programInfo.uniformLocations.resolution, gl.canvas.width, gl.canvas.height);\r
            gl.uniform1f(programInfo.uniformLocations.time, (Date.now() - startTime) * 0.001);\r
            gl.uniform2f(programInfo.uniformLocations.mouse, mouseX, mouseY);\r
            gl.uniform1f(programInfo.uniformLocations.mouseActive, currentMouseActive);\r
\r
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);\r
            requestAnimationFrame(render);\r
        }\r
        requestAnimationFrame(render);\r
    <\/script>\r
</body>\r
</html>`,ir=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Nexus Gateway</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <link rel="preconnect" href="https://fonts.googleapis.com">\r
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300&display=swap" rel="stylesheet">\r
</head>\r
<body class="bg-black text-slate-300 antialiased min-h-screen flex flex-col selection:bg-slate-700 selection:text-white relative" style="font-family: 'Inter', sans-serif;">\r
\r
    <!-- Global Dither Overlay -->\r
    <div class="fixed inset-0 z-50 pointer-events-none opacity-[0.15]" style="background-image: url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%202%202%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%221%22%20y%3D%221%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E'); background-size: 2px 2px;"></div>\r
\r
    <!-- Visualization Background -->\r
    <div class="fixed inset-0 z-0 overflow-hidden bg-black">\r
        <div class="absolute inset-0 z-0 opacity-10" style="background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.01) 0%, rgba(0, 0, 0, 0) 80%);"></div>\r
        <canvas id="flow-canvas" class="absolute inset-0 w-full h-full z-10"></canvas>\r
    </div>\r
\r
    <!-- Main Content -->\r
    <main class="flex-grow flex flex-col items-center justify-center relative z-30 px-6 py-12 min-h-screen w-full">\r
        \r
        <!-- Premium Login Card with Hover Border Gradient -->\r
        <div class="max-w-md w-full bg-black/95 backdrop-blur-xl rounded-2xl p-7 md:p-8 shadow-2xl flex flex-col relative group">\r
            \r
            <!-- Base Border -->\r
            <div class="absolute inset-0 border border-white/[0.04] rounded-2xl pointer-events-none transition-colors duration-500 group-hover:border-transparent"></div>\r
            \r
            <!-- Hover Gradient Border -->\r
            <div class="absolute inset-0 p-[1px] bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.15),transparent)] [mask-image:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] [-webkit-mask-composite:xor] pointer-events-none rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>\r
\r
            <!-- Header Text -->\r
            <div class="text-center mb-8 w-full relative z-20">\r
                <div class="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-black/50 border border-slate-700/50 mb-6 shadow-inner">\r
                    <iconify-icon icon="solar:cpu-bolt-linear" width="24" height="24" stroke-width="1.5" class="text-slate-200"></iconify-icon>\r
                </div>\r
                <h1 id="reveal-title" class="text-3xl md:text-4xl font-thin tracking-tight text-white leading-tight mb-3 uppercase flex flex-wrap justify-center gap-x-2">\r
                    <span class="overflow-hidden inline-block pt-1"><span class="reveal-word inline-block translate-y-[120%]">Nexus</span></span>\r
                    <span class="overflow-hidden inline-block pt-1"><span class="reveal-word inline-block translate-y-[120%]">Gateway</span></span>\r
                </h1>\r
                <p class="text-sm text-slate-500 font-extralight leading-relaxed">\r
                    Verify identity to initialize secure connection with the primary framework. Oversee active protocols and routing.\r
                </p>\r
            </div>\r
\r
            <!-- Form -->\r
            <form class="space-y-5 relative z-20">\r
                <div>\r
                    <label for="identifier" class="text-xs font-light text-slate-400 mb-1.5 block uppercase tracking-widest">Operative ID</label>\r
                    <div class="relative rounded-lg bg-black/80 group/input">\r
                        <div class="absolute inset-0 border border-slate-800/80 rounded-lg pointer-events-none transition-colors duration-300 group-hover/input:border-transparent focus-within:border-transparent"></div>\r
                        <div class="absolute inset-0 p-[1px] bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.25),transparent)] [mask-image:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] [-webkit-mask-composite:xor] pointer-events-none rounded-lg opacity-0 group-hover/input:opacity-100 focus-within:opacity-100 transition-opacity duration-300 z-10"></div>\r
                        <input type="text" id="identifier" class="relative w-full bg-transparent px-3 py-2 text-sm text-slate-200 focus:outline-none z-20 placeholder-slate-700 font-extralight" placeholder="operative@nexus.net">\r
                    </div>\r
                </div>\r
                <div>\r
                    <div class="flex justify-between items-center mb-1.5">\r
                        <label for="key" class="text-xs font-light text-slate-400 block uppercase tracking-widest">Security Key</label>\r
                        <a href="#" class="text-xs font-extralight text-slate-400 hover:text-white transition-colors underline decoration-slate-700 underline-offset-2">Recover access</a>\r
                    </div>\r
                    <div class="relative rounded-lg bg-black/80 group/input">\r
                        <div class="absolute inset-0 border border-slate-800/80 rounded-lg pointer-events-none transition-colors duration-300 group-hover/input:border-transparent focus-within:border-transparent"></div>\r
                        <div class="absolute inset-0 p-[1px] bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.25),transparent)] [mask-image:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] [-webkit-mask-composite:xor] pointer-events-none rounded-lg opacity-0 group-hover/input:opacity-100 focus-within:opacity-100 transition-opacity duration-300 z-10"></div>\r
                        <input type="password" id="key" class="relative w-full bg-transparent pl-3 pr-10 py-2 text-sm text-slate-200 focus:outline-none z-20 placeholder-slate-700 font-extralight" placeholder="••••••••">\r
                        <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-white transition-colors z-30" aria-label="Toggle visibility">\r
                            <iconify-icon icon="solar:eye-linear" width="16" height="16" stroke-width="1.5"></iconify-icon>\r
                        </button>\r
                    </div>\r
                </div>\r
                <div class="flex items-center gap-2 pt-1">\r
                    <div class="relative flex items-center justify-center w-4 h-4">\r
                        <input type="checkbox" id="session" class="peer appearance-none w-4 h-4 border border-slate-700 rounded bg-black/50 checked:bg-slate-300 checked:border-slate-300 cursor-pointer transition-colors">\r
                        <iconify-icon icon="solar:check-linear" width="12" height="12" stroke-width="1.5" class="absolute text-black opacity-0 peer-checked:opacity-100 pointer-events-none"></iconify-icon>\r
                    </div>\r
                    <label for="session" class="text-xs font-extralight text-slate-400 cursor-pointer select-none uppercase tracking-wider">Maintain persistent uplink</label>\r
                </div>\r
                \r
                <!-- Primary Button -->\r
                <button type="submit" class="w-full bg-[#0a0a0a] hover:bg-[#111] text-white text-sm font-light py-2.5 rounded-lg transition-all mt-2 uppercase tracking-widest relative group/btn shadow-[0_0_20px_rgba(255,255,255,0.03)] hover:shadow-[0_0_25px_rgba(255,255,255,0.06)]">\r
                    <div class="absolute inset-0 border border-white/10 rounded-lg pointer-events-none transition-colors duration-300 group-hover/btn:border-transparent"></div>\r
                    <div class="absolute inset-0 p-[1px] bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.4),transparent)] [mask-image:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] [-webkit-mask-composite:xor] pointer-events-none rounded-lg opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 z-10"></div>\r
                    <span class="relative z-20">Initialize Uplink</span>\r
                </button>\r
            </form>\r
\r
            <!-- Divider -->\r
            <div class="relative flex items-center py-6 z-20">\r
                <div class="flex-grow border-t border-slate-800/60"></div>\r
                <span class="flex-shrink-0 px-4 text-xs font-extralight text-slate-600 uppercase tracking-widest">Alternative Auth</span>\r
                <div class="flex-grow border-t border-slate-800/60"></div>\r
            </div>\r
\r
            <!-- Alternative Options -->\r
            <div class="grid grid-cols-2 gap-3 z-20">\r
                <button type="button" class="relative flex items-center justify-center gap-2 w-full bg-black/40 hover:bg-slate-900 rounded-lg py-2.5 text-sm text-slate-400 hover:text-slate-200 transition-colors font-extralight group/alt">\r
                    <div class="absolute inset-0 border border-slate-800/80 rounded-lg pointer-events-none transition-colors duration-300 group-hover/alt:border-transparent"></div>\r
                    <div class="absolute inset-0 p-[1px] bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.25),transparent)] [mask-image:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] [-webkit-mask-composite:xor] pointer-events-none rounded-lg opacity-0 group-hover/alt:opacity-100 transition-opacity duration-300 z-10"></div>\r
                    <span class="relative z-20 flex items-center gap-2"><iconify-icon icon="solar:buildings-linear" width="18" height="18" stroke-width="1.5"></iconify-icon> Corporate SSO</span>\r
                </button>\r
                <button type="button" class="relative flex items-center justify-center gap-2 w-full bg-black/40 hover:bg-slate-900 rounded-lg py-2.5 text-sm text-slate-400 hover:text-slate-200 transition-colors font-extralight group/alt">\r
                    <div class="absolute inset-0 border border-slate-800/80 rounded-lg pointer-events-none transition-colors duration-300 group-hover/alt:border-transparent"></div>\r
                    <div class="absolute inset-0 p-[1px] bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.25),transparent)] [mask-image:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] [-webkit-mask-composite:xor] pointer-events-none rounded-lg opacity-0 group-hover/alt:opacity-100 transition-opacity duration-300 z-10"></div>\r
                    <span class="relative z-20 flex items-center gap-2"><iconify-icon icon="solar:code-circle-linear" width="18" height="18" stroke-width="1.5"></iconify-icon> Git Auth</span>\r
                </button>\r
            </div>\r
        </div>\r
\r
        <!-- Social Proof -->\r
        <div class="mt-8 flex flex-col items-center gap-4 relative z-20">\r
            <div class="flex -space-x-2">\r
                <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/2f563338-39fa-47ea-9761-658d4f3f84db_800w.jpg" alt="Active Node" class="w-10 h-10 rounded-full border border-slate-800 bg-black object-cover shadow-lg">\r
                <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4f5668c5-fc4a-44e0-bc5e-a664189d3c31_800w.jpg" alt="Active Node" class="w-10 h-10 rounded-full border border-slate-800 bg-black object-cover shadow-lg">\r
                <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/eca707cc-a5b7-439a-b4fd-247f6106c2e1_800w.jpg" alt="Active Node" class="w-10 h-10 rounded-full border border-slate-800 bg-black object-cover shadow-lg">\r
                <div class="w-10 h-10 rounded-full border border-slate-700 bg-slate-900 flex items-center justify-center text-xs text-slate-300 font-extralight shadow-lg">+</div>\r
            </div>\r
            <p class="text-xs text-slate-600 font-extralight uppercase tracking-widest">Validated by distributed consensus nodes</p>\r
        </div>\r
\r
    </main>\r
\r
    <script>\r
        document.addEventListener('DOMContentLoaded', () => {\r
            // GSAP Masked Reveal for Heading\r
            gsap.registerPlugin(ScrollTrigger);\r
            gsap.to(".reveal-word", {\r
                y: "0%",\r
                duration: 1.2,\r
                ease: "power4.out",\r
                stagger: 0.15,\r
                scrollTrigger: {\r
                    trigger: "#reveal-title",\r
                    start: "top 95%",\r
                }\r
            });\r
\r
            // Flow Canvas Animation\r
            const canvas = document.getElementById('flow-canvas');\r
            const ctx = canvas.getContext('2d');\r
            \r
            let width, height;\r
            let explosions = [];\r
\r
            function resize() {\r
                const dpr = window.devicePixelRatio || 1;\r
                width = window.innerWidth;\r
                height = window.innerHeight;\r
                canvas.width = width * dpr;\r
                canvas.height = height * dpr;\r
                ctx.scale(dpr, dpr);\r
            }\r
            window.addEventListener('resize', resize);\r
            resize();\r
\r
            window.addEventListener('click', (e) => {\r
                explosions.push({ x: e.clientX, y: e.clientY, radius: 0, life: 1 });\r
            });\r
\r
            const paths = [];\r
            const numPaths = 80;\r
            \r
            for(let i = 0; i < numPaths; i++) {\r
                paths.push({\r
                    isLeft: i % 2 === 0,\r
                    startY: (i / numPaths) * height * 1.4 - height * 0.2,\r
                    particles: [{\r
                        t: Math.random(),\r
                        speed: 0.0015 + Math.random() * 0.002\r
                    }]\r
                });\r
            }\r
\r
            function getBezierPoint(t, p0, p1, p2, p3) {\r
                const u = 1 - t;\r
                return {\r
                    x: u**3 * p0.x + 3 * u**2 * t * p1.x + 3 * u * t**2 * p2.x + t**3 * p3.x,\r
                    y: u**3 * p0.y + 3 * u**2 * t * p1.y + 3 * u * t**2 * p2.y + t**3 * p3.y\r
                };\r
            }\r
\r
            function render() {\r
                ctx.clearRect(0, 0, width, height);\r
                const centerX = width / 2;\r
                const centerY = height / 2;\r
\r
                explosions.forEach(exp => {\r
                    exp.radius += 15;\r
                    exp.life -= 0.015;\r
                });\r
                explosions = explosions.filter(exp => exp.life > 0);\r
\r
                paths.forEach(path => {\r
                    const p0 = { x: path.isLeft ? 0 : width, y: path.startY };\r
                    const p1 = { x: path.isLeft ? centerX * 0.5 : width - centerX * 0.5, y: path.startY };\r
                    const p2 = { x: path.isLeft ? centerX * 0.8 : width - centerX * 0.8, y: centerY };\r
                    const p3 = { x: centerX, y: centerY };\r
\r
                    ctx.beginPath();\r
                    ctx.moveTo(p0.x, p0.y);\r
                    ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);\r
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';\r
                    ctx.lineWidth = 1.2;\r
                    ctx.setLineDash([1, 4]);\r
                    ctx.stroke();\r
                    ctx.setLineDash([]);\r
\r
                    path.particles.forEach(p => {\r
                        p.t += p.speed;\r
                        if (p.t > 1) {\r
                            p.t = 0;\r
                            path.startY += (Math.random() - 0.5) * 10;\r
                        }\r
\r
                        let pos = getBezierPoint(p.t, p0, p1, p2, p3);\r
\r
                        let dxTotal = 0, dyTotal = 0;\r
                        explosions.forEach(exp => {\r
                            let dx = pos.x - exp.x;\r
                            let dy = pos.y - exp.y;\r
                            let dist = Math.hypot(dx, dy);\r
                            if (dist < exp.radius + 120 && dist > exp.radius - 120) {\r
                                let force = (1 - Math.abs(dist - exp.radius) / 120) * exp.life;\r
                                dxTotal += (dx / dist) * force * 80;\r
                                dyTotal += (dy / dist) * force * 80;\r
                            }\r
                        });\r
                        \r
                        pos.x += dxTotal;\r
                        pos.y += dyTotal;\r
\r
                        ctx.fillStyle = \`rgba(255, 255, 255, 0.7)\`;\r
                        ctx.fillRect(pos.x - 1.5, pos.y - 1.5, 3, 3);\r
                    });\r
                });\r
                \r
                requestAnimationFrame(render);\r
            }\r
            \r
            render();\r
        });\r
    <\/script>\r
</body>\r
</html>`,sr=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Global Connectivity Nexus</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
</head>\r
<body class="font-sans antialiased text-blue-950 min-h-screen flex flex-col" style="background: linear-gradient(180deg, rgba(240,244,248,0.92) 0%, rgba(225,234,244,0.92) 40%, rgba(196,217,239,0.92) 80%, rgba(166,200,234,0.92) 100%), url('https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/e534354d-c5f2-4399-a1d9-2f50338e8c47_1600w.jpg') center/cover no-repeat fixed; background-blend-mode: normal;">\r
\r
    <!-- Main Structural Container -->\r
    <div class="max-w-6xl mx-auto w-full flex-grow flex flex-col border-x border-transparent relative bg-white/20 backdrop-blur-[2px]" style="border-image: linear-gradient(to bottom, rgba(147,197,253,0.1), rgba(147,197,253,0.7), rgba(147,197,253,0.1)) 1;">\r
        \r
        <!-- Top Corner Squares -->\r
        <div class="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
        <div class="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
\r
        <!-- Header Section -->\r
        <header class="pt-24 pb-20 px-6 text-center border-b border-transparent relative z-10" style="border-image: linear-gradient(to right, rgba(147,197,253,0.1), rgba(147,197,253,0.7), rgba(147,197,253,0.1)) 1;">\r
            <h1 id="reveal-title" class="text-5xl md:text-6xl font-normal tracking-tight text-blue-950 max-w-3xl mx-auto leading-tight">\r
                The nexus of <br> global connectivity\r
            </h1>\r
            \r
            <!-- Header Bottom Corner Squares -->\r
            <div class="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
            <div class="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
        </header>\r
\r
        <!-- Stats Section -->\r
        <section class="border-b border-transparent relative z-10 bg-white/10" style="border-image: linear-gradient(to right, rgba(147,197,253,0.1), rgba(147,197,253,0.7), rgba(147,197,253,0.1)) 1;">\r
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-blue-300/40 text-center">\r
                \r
                <div class="flex flex-col items-center justify-center space-y-3 py-14 px-6 relative">\r
                    <div class="text-4xl font-normal text-blue-950 tracking-tight">150+</div>\r
                    <div class="text-sm text-blue-800/70 max-w-[160px] leading-relaxed">\r
                        countries integrated worldwide\r
                    </div>\r
                    <!-- Internal Grid Intersection Square -->\r
                    <div class="hidden lg:block absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
                </div>\r
\r
                <div class="flex flex-col items-center justify-center space-y-3 py-14 px-6 relative">\r
                    <div class="text-4xl font-normal text-blue-800/90 tracking-tight">\r
                        <span class="text-blue-500/80 font-light mr-1">$</span>3.1T\r
                    </div>\r
                    <div class="text-sm text-blue-800/70 max-w-[160px] leading-relaxed">\r
                        annual transfer volume\r
                    </div>\r
                    <!-- Internal Grid Intersection Square -->\r
                    <div class="hidden lg:block absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
                </div>\r
\r
                <div class="flex flex-col items-center justify-center space-y-3 py-14 px-6 relative">\r
                    <div class="text-4xl font-normal text-blue-800/80 tracking-tight">99.999%</div>\r
                    <div class="text-sm text-blue-800/70 max-w-[160px] leading-relaxed">\r
                        infrastructure reliability\r
                    </div>\r
                    <!-- Internal Grid Intersection Square -->\r
                    <div class="hidden lg:block absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
                </div>\r
\r
                <div class="flex flex-col items-center justify-center space-y-3 py-14 px-6">\r
                    <div class="text-4xl font-normal text-blue-700/80 tracking-tight">850M+</div>\r
                    <div class="text-sm text-blue-800/70 max-w-[160px] leading-relaxed">\r
                        verified digital identities\r
                    </div>\r
                </div>\r
\r
            </div>\r
            \r
            <!-- Stats Bottom Corner Squares -->\r
            <div class="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
            <div class="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
        </section>\r
\r
        <!-- Animation Section -->\r
        <main class="flex-grow relative overflow-hidden min-h-[500px]">\r
            \r
            <!-- Controls -->\r
            <div class="absolute top-6 right-6 flex gap-2 z-20">\r
                <button id="pauseBtn" class="w-8 h-8 flex items-center justify-center bg-white/40 hover:bg-white/60 backdrop-blur-md border border-blue-300/40 rounded text-blue-800 transition-all cursor-pointer" aria-label="Pause animation">\r
                    <iconify-icon icon="solar:pause-linear" width="16" height="16" style="stroke-width: 1.5;"></iconify-icon>\r
                </button>\r
                <button class="w-8 h-8 flex items-center justify-center bg-white/40 hover:bg-white/60 backdrop-blur-md border border-blue-300/40 rounded text-blue-800 transition-all cursor-pointer" aria-label="Settings">\r
                    <iconify-icon icon="solar:settings-linear" width="16" height="16" style="stroke-width: 1.5;"></iconify-icon>\r
                </button>\r
            </div>\r
\r
            <!-- Canvas Container -->\r
            <canvas id="networkCanvas" class="absolute inset-0 w-full h-full block z-0"></canvas>\r
            \r
            <!-- Bottom Corner Squares -->\r
            <div class="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
            <div class="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
        </main>\r
    </div>\r
\r
    <script>\r
        // Background Canvas Animation\r
        const canvas = document.getElementById('networkCanvas');\r
        const ctx = canvas.getContext('2d', { alpha: true });\r
        let width, height;\r
        let particles = [];\r
        let isPlaying = true;\r
        let animationFrameId;\r
\r
        function resize() {\r
            width = canvas.clientWidth;\r
            height = canvas.clientHeight;\r
            canvas.width = width * window.devicePixelRatio;\r
            canvas.height = height * window.devicePixelRatio;\r
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);\r
            initParticles();\r
        }\r
\r
        class Particle {\r
            constructor() {\r
                this.reset(true);\r
            }\r
\r
            reset(initial = false) {\r
                this.angle = Math.PI + (Math.random() * Math.PI); \r
                if (Math.random() > 0.3) {\r
                    this.angle = Math.PI * 1.25 + (Math.random() * Math.PI * 0.5);\r
                }\r
\r
                this.speed = 0.5 + Math.random() * 2.5;\r
                this.distance = initial ? Math.random() * (height * 1.2) : Math.random() * 50;\r
                this.maxLength = 20 + Math.random() * 180;\r
                this.length = 0;\r
                this.alpha = 0;\r
            }\r
\r
            update() {\r
                this.distance += this.speed;\r
                this.length = Math.min(this.maxLength, this.distance * 0.8);\r
                \r
                const normalizedDist = this.distance / (height * 1.2);\r
                this.alpha = Math.min(1, this.distance / 100) * Math.max(0, 1 - normalizedDist);\r
\r
                if (this.distance > height * 1.5) {\r
                    this.reset();\r
                }\r
            }\r
\r
            draw() {\r
                const originX = width / 2;\r
                const originY = height + 50;\r
\r
                const startX = originX + Math.cos(this.angle) * this.distance;\r
                const startY = originY + Math.sin(this.angle) * this.distance;\r
                const endX = originX + Math.cos(this.angle) * (this.distance + this.length);\r
                const endY = originY + Math.sin(this.angle) * (this.distance + this.length);\r
\r
                const distRatio = Math.min(1, this.distance / height);\r
                const hue = 220 + (distRatio * 15);\r
                const lightness = 15 + (distRatio * 35);\r
                \r
                const color = \`hsla(\${hue}, 90%, \${lightness}%, \${this.alpha})\`;\r
                const tailColor = \`hsla(\${hue}, 90%, \${Math.max(5, lightness - 15)}%, \${this.alpha * 0.05})\`;\r
\r
                ctx.beginPath();\r
                const gradient = ctx.createLinearGradient(startX, startY, endX, endY);\r
                gradient.addColorStop(0, tailColor);\r
                gradient.addColorStop(1, color);\r
                \r
                ctx.moveTo(startX, startY);\r
                ctx.lineTo(endX, endY);\r
                ctx.strokeStyle = gradient;\r
                ctx.lineWidth = 0.5 + (distRatio * 2);\r
                ctx.stroke();\r
\r
                ctx.beginPath();\r
                ctx.arc(endX, endY, 0.5 + (distRatio * 1.5), 0, Math.PI * 2);\r
                ctx.fillStyle = \`hsla(\${hue}, 100%, \${lightness + 20}%, \${this.alpha * 1.5})\`;\r
                ctx.fill();\r
            }\r
        }\r
\r
        function initParticles() {\r
            particles = [];\r
            const particleCount = window.innerWidth < 768 ? 150 : 400;\r
            for(let i=0; i<particleCount; i++) {\r
                particles.push(new Particle());\r
            }\r
        }\r
\r
        function animate() {\r
            if (!isPlaying) return;\r
            ctx.clearRect(0, 0, width, height);\r
            particles.forEach(p => {\r
                p.update();\r
                p.draw();\r
            });\r
            animationFrameId = requestAnimationFrame(animate);\r
        }\r
\r
        window.addEventListener('resize', () => {\r
            cancelAnimationFrame(animationFrameId);\r
            resize();\r
            if(isPlaying) animate();\r
        });\r
\r
        resize();\r
        animate();\r
\r
        const pauseBtn = document.getElementById('pauseBtn');\r
        pauseBtn.addEventListener('click', () => {\r
            isPlaying = !isPlaying;\r
            if (isPlaying) {\r
                pauseBtn.innerHTML = '<iconify-icon icon="solar:pause-linear" width="16" height="16" style="stroke-width: 1.5;"></iconify-icon>';\r
                animate();\r
            } else {\r
                pauseBtn.innerHTML = '<iconify-icon icon="solar:play-linear" width="16" height="16" style="stroke-width: 1.5;"></iconify-icon>';\r
                cancelAnimationFrame(animationFrameId);\r
            }\r
        });\r
\r
        // GSAP Masked Text Reveal\r
        document.addEventListener("DOMContentLoaded", (event) => {\r
            gsap.registerPlugin(ScrollTrigger);\r
            \r
            const titleEl = document.getElementById('reveal-title');\r
            if (titleEl) {\r
                const lines = titleEl.innerHTML.split(/<br\\s*\\/?>/i);\r
                titleEl.innerHTML = '';\r
                \r
                lines.forEach((line, index) => {\r
                    const words = line.split(' ');\r
                    words.forEach((word) => {\r
                        if (word.trim() !== '') {\r
                            const wrapper = document.createElement('span');\r
                            wrapper.className = 'inline-block overflow-hidden align-bottom';\r
                            wrapper.style.paddingBottom = '0.1em'; \r
                            wrapper.style.marginBottom = '-0.1em';\r
                            \r
                            const inner = document.createElement('span');\r
                            inner.className = 'inline-block reveal-text';\r
                            inner.style.transform = 'translateY(110%)';\r
                            inner.innerHTML = word;\r
                            \r
                            wrapper.appendChild(inner);\r
                            titleEl.appendChild(wrapper);\r
                            titleEl.appendChild(document.createTextNode(' '));\r
                        }\r
                    });\r
                    if (index < lines.length - 1) {\r
                        titleEl.appendChild(document.createElement('br'));\r
                    }\r
                });\r
\r
                gsap.to('.reveal-text', {\r
                    y: 0,\r
                    ease: 'power4.out',\r
                    duration: 1.2,\r
                    stagger: 0.08,\r
                    scrollTrigger: {\r
                        trigger: '#reveal-title',\r
                        start: 'top 90%',\r
                    }\r
                });\r
            }\r
        });\r
    <\/script>\r
</body>\r
</html>`,or=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>System Interface</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
</head>\r
<body class="bg-[#0a0a0c] text-zinc-400 font-mono min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden selection:bg-zinc-800 selection:text-white">\r
    \r
    <!-- Aura Asset Background Image -->\r
    <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/fa51902b-c2a4-4c33-a96e-a8f1ef67edc6_1600w.jpg" \r
         class="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-screen pointer-events-none z-0" \r
         alt="">\r
\r
    <!-- WebGL-simulated Background Animation -->\r
    <canvas id="bg-canvas" class="absolute inset-0 z-0 pointer-events-none"></canvas>\r
\r
    <!-- Main UI Container -->\r
    <main class="relative z-10 w-full max-w-2xl flex flex-col gap-12 sm:gap-20">\r
\r
        <!-- PANEL 1: CORE (Red/Orange) -->\r
        <section class="relative group">\r
            <!-- Border Gradient Skill Application -->\r
            <div class="absolute -inset-[1px] rounded-lg bg-gradient-to-r from-[#c87a65]/40 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-700" style="mask-image: linear-gradient(black, black); -webkit-mask-image: -webkit-linear-gradient(black, black);"></div>\r
            \r
            <div class="relative bg-[#0a0a0c] rounded-lg p-2 flex flex-col gap-4 text-[#c87a65]">\r
                \r
                <!-- Top Row -->\r
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-[#c87a65]/20 pb-2">\r
                    <h1 class="gsap-reveal text-3xl sm:text-4xl tracking-tight font-medium uppercase animate-pulse" style="animation-duration: 4s;">[ CORE ]</h1>\r
                    <div class="flex gap-6 text-xs tracking-wider">\r
                        <div class="flex flex-col gap-1">\r
                            <span>CONF.SYS</span>\r
                            <span class="opacity-70">RESTART</span>\r
                            <span class="opacity-70">SLEEP</span>\r
                        </div>\r
                        <div class="flex flex-col gap-1">\r
                            <span>BUILD_11</span>\r
                            <span class="opacity-70">ANALYZE</span>\r
                            <span class="opacity-70">INPUT NEEDED</span>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Middle Row -->\r
                <div class="flex flex-col sm:flex-row justify-between items-start gap-6">\r
                    <!-- Dot Matrix -->\r
                    <div class="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1 opacity-80" id="matrix-1">\r
                        <!-- Populated by JS for brevity -->\r
                    </div>\r
                    \r
                    <!-- Right Controls -->\r
                    <div class="flex flex-col gap-2 min-w-[200px]">\r
                        <div class="flex items-center justify-between border-b border-[#c87a65]/20 pb-1">\r
                            <div class="flex items-center gap-2">\r
                                <div class="w-3 h-3 rounded-full bg-[#c87a65] animate-ping" style="animation-duration: 3s;"></div>\r
                                <span class="text-lg tracking-widest">++</span>\r
                            </div>\r
                            <span class="text-xs">HASH: 0x3C9A</span>\r
                        </div>\r
                        <div class="flex items-center justify-between text-xs pt-1">\r
                            <span>2B-44 - TEMP: 61°C</span>\r
                            <div class="w-8 h-3 rounded-full border border-[#c87a65]/50 flex items-center p-[1px]">\r
                                <div class="w-2 h-full bg-[#c87a65] rounded-full"></div>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </section>\r
\r
        <!-- PANEL 2: SECURE (Green) -->\r
        <section class="relative group">\r
            <!-- Border Gradient Skill Application -->\r
            <div class="absolute -inset-[1px] rounded-lg bg-gradient-to-l from-[#7a9f65]/40 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-700" style="mask-image: linear-gradient(black, black); -webkit-mask-image: -webkit-linear-gradient(black, black);"></div>\r
            \r
            <div class="relative bg-[#0a0a0c] rounded-lg p-2 flex flex-col gap-3 text-[#7a9f65]">\r
                \r
                <!-- Ruler -->\r
                <div class="relative w-full h-4 border-t border-[#7a9f65]/30 flex justify-between">\r
                    <div class="w-px h-2 bg-[#7a9f65]/50"></div>\r
                    <div class="w-px h-1 bg-[#7a9f65]/30"></div>\r
                    <div class="w-px h-2 bg-[#7a9f65]/50"></div>\r
                    <div class="w-px h-1 bg-[#7a9f65]/30"></div>\r
                    <div class="w-px h-2 bg-[#7a9f65]/50"></div>\r
                    <div class="w-px h-1 bg-[#7a9f65]/30"></div>\r
                    <div class="w-px h-2 bg-[#7a9f65]/50"></div>\r
                </div>\r
\r
                <div class="flex flex-col sm:flex-row justify-between items-end gap-6">\r
                    <!-- Large Dot Pattern -->\r
                    <div class="flex flex-col gap-2 opacity-90">\r
                        <div class="flex gap-2"><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current opacity-20"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current opacity-20"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current"></div></div>\r
                        <div class="flex gap-2"><div class="w-2 h-2 rounded-full bg-current opacity-20"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current opacity-20"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current opacity-20"></div><div class="w-2 h-2 rounded-full bg-current"></div></div>\r
                        <div class="flex gap-2"><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current opacity-20"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current opacity-20"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current"></div><div class="w-2 h-2 rounded-full bg-current opacity-20"></div></div>\r
                    </div>\r
\r
                    <!-- Info Box & Title -->\r
                    <div class="flex flex-col items-end gap-2 w-full sm:w-auto">\r
                        <div class="flex items-stretch gap-2">\r
                            <div class="border border-[#7a9f65]/30 p-2 text-xs flex flex-col justify-center min-w-[120px]">\r
                                <span>APPROVED</span>\r
                                <span class="opacity-70">ID: X7-44</span>\r
                                <span class="opacity-70">SEQ: #0933</span>\r
                            </div>\r
                            <div class="border border-[#7a9f65]/30 p-2 flex items-center justify-center">\r
                                <iconify-icon icon="solar:clock-circle-linear" class="text-xl"></iconify-icon>\r
                            </div>\r
                            <!-- Logo Box -->\r
                            <div class="w-12 h-12 bg-[#7a9f65] relative overflow-hidden flex-shrink-0">\r
                                <div class="absolute w-16 h-4 bg-[#0a0a0c] -rotate-45 top-4 -left-2"></div>\r
                            </div>\r
                        </div>\r
                        <h2 class="gsap-reveal text-2xl sm:text-3xl tracking-tight font-medium uppercase">SECURE</h2>\r
                    </div>\r
                </div>\r
\r
                <!-- Bottom Text -->\r
                <div class="flex flex-col sm:flex-row justify-between text-xs mt-2 opacity-80">\r
                    <span>LOADING <span class="animate-pulse">...</span></span>\r
                    <span>//KEY: <span class="text-white opacity-90">0x7B11</span>//</span>\r
                </div>\r
                <div class="text-xs opacity-70">\r
                    SYNCING - ID: 88-K - DATA DROP: 0.2% SECTOR 9\r
                </div>\r
            </div>\r
        </section>\r
\r
        <!-- PANEL 3: 909 (Purple/Blue) -->\r
        <section class="relative group">\r
            <!-- Border Gradient Skill Application -->\r
            <div class="absolute -inset-[1px] rounded-lg bg-gradient-to-t from-[#756a9f]/40 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-700" style="mask-image: linear-gradient(black, black); -webkit-mask-image: -webkit-linear-gradient(black, black);"></div>\r
            \r
            <div class="relative bg-[#0a0a0c] rounded-lg p-2 flex flex-col gap-4 text-[#756a9f]">\r
                \r
                <div class="flex flex-col sm:flex-row items-center justify-between gap-8">\r
                    \r
                    <!-- Left: Node Diagram -->\r
                    <div class="relative w-32 h-16 flex-shrink-0 hidden sm:block">\r
                        <!-- Lines -->\r
                        <div class="absolute top-2 left-2 w-20 h-px bg-[#756a9f]/50"></div>\r
                        <div class="absolute top-10 left-6 w-16 h-px bg-[#756a9f]/50"></div>\r
                        <div class="absolute top-2 left-22 w-px h-8 bg-[#756a9f]/50 rotate-45 origin-top-left"></div>\r
                        <div class="absolute top-10 left-6 w-px h-6 bg-[#756a9f]/50 -rotate-45 origin-top-left"></div>\r
                        \r
                        <!-- Nodes -->\r
                        <div class="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full border border-[#756a9f] bg-[#0a0a0c]"></div>\r
                        <div class="absolute top-1.5 left-21.5 w-1.5 h-1.5 rounded-full border border-[#756a9f] bg-[#0a0a0c]"></div>\r
                        <div class="absolute top-9.5 left-5.5 w-1.5 h-1.5 rounded-full border border-[#756a9f] bg-[#0a0a0c]"></div>\r
                        <div class="absolute top-9.5 left-21.5 w-1.5 h-1.5 rounded-full border border-[#756a9f] bg-[#0a0a0c]"></div>\r
                        <div class="absolute top-14.5 left-1.5 w-1.5 h-1.5 rounded-full border border-[#756a9f] bg-[#0a0a0c]"></div>\r
                        \r
                        <!-- Arrows -->\r
                        <div class="absolute top-5 left-0 flex items-center gap-1">\r
                            <iconify-icon icon="solar:alt-arrow-right-linear" class="text-lg"></iconify-icon>\r
                            <div class="w-8 h-px bg-[#756a9f]"></div>\r
                        </div>\r
                    </div>\r
\r
                    <!-- Middle: Title -->\r
                    <div class="flex items-center gap-4">\r
                        <div class="flex items-center gap-1 sm:hidden">\r
                            <iconify-icon icon="solar:alt-arrow-right-linear" class="text-lg"></iconify-icon>\r
                            <div class="w-8 h-px bg-[#756a9f]"></div>\r
                        </div>\r
                        <h3 class="gsap-reveal text-5xl sm:text-6xl tracking-tight font-normal">909</h3>\r
                    </div>\r
\r
                    <!-- Right: Info & Circle -->\r
                    <div class="flex items-center gap-6">\r
                        <div class="flex flex-col text-xs">\r
                            <span>SECURITY-NET</span>\r
                            <span class="opacity-70">ACTIVE</span>\r
                            <span class="opacity-70">STAT: 0xBB02</span>\r
                            <div class="flex gap-1 mt-1">\r
                                <div class="w-1.5 h-1.5 rounded-full border border-current"></div>\r
                                <div class="w-1.5 h-1.5 rounded-full border border-current"></div>\r
                                <div class="w-1.5 h-1.5 rounded-full border border-current bg-current"></div>\r
                            </div>\r
                        </div>\r
                        \r
                        <!-- Circular Dots -->\r
                        <div class="relative w-12 h-12 animate-spin" style="animation-duration: 10s; animation-timing-function: linear;">\r
                            <div class="absolute inset-0" id="circle-dots">\r
                                <!-- Populated by JS -->\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Bottom Text -->\r
                <div class="text-center sm:text-left text-xs flex flex-col sm:flex-row sm:justify-center gap-2 sm:gap-8 mt-2 opacity-80">\r
                    <span>UPLINK STATUS - <span class="text-white opacity-90">ONLINE</span></span>\r
                    <span>POWER: 48V - DRAW: 1.8A</span>\r
                </div>\r
            </div>\r
        </section>\r
\r
    </main>\r
\r
    <script>\r
        // GSAP Masked Staggered Reveal Logic\r
        gsap.registerPlugin(ScrollTrigger);\r
        document.querySelectorAll('.gsap-reveal').forEach(el => {\r
            const text = el.innerText;\r
            const words = text.split(' ');\r
            el.innerHTML = '';\r
            words.forEach((word, i) => {\r
                const outer = document.createElement('span');\r
                // Ensure overflow hidden and adjust alignment\r
                outer.className = 'inline-block overflow-hidden pb-1 -mb-1 align-bottom';\r
                const inner = document.createElement('span');\r
                inner.className = 'inline-block translate-y-[120%]';\r
                inner.innerText = word + (i < words.length - 1 ? '\\u00A0' : '');\r
                outer.appendChild(inner);\r
                el.appendChild(outer);\r
                \r
                gsap.to(inner, {\r
                    y: "0%",\r
                    duration: 0.8,\r
                    ease: "power3.out",\r
                    delay: i * 0.1,\r
                    scrollTrigger: {\r
                        trigger: el,\r
                        start: "top 95%",\r
                    }\r
                });\r
            });\r
        });\r
\r
        // Populate Matrix 1\r
        const matrixContainer = document.getElementById('matrix-1');\r
        let matrixHTML = '';\r
        for(let i=0; i<80; i++) {\r
            const isFilled = Math.random() > 0.6;\r
            const isDim = Math.random() > 0.5;\r
            matrixHTML += \`<div class="w-1.5 h-1.5 rounded-full border border-current \${isFilled ? 'bg-current' : ''} \${isDim ? 'opacity-30' : ''}"></div>\`;\r
        }\r
        matrixContainer.innerHTML = matrixHTML;\r
\r
        // Populate Circle Dots\r
        const circleContainer = document.getElementById('circle-dots');\r
        let circleHTML = '';\r
        for(let i=0; i<12; i++) {\r
            const angle = (i * 30) * (Math.PI / 180);\r
            const x = 24 + 20 * Math.cos(angle) - 3; // center 24, radius 20, offset half width\r
            const y = 24 + 20 * Math.sin(angle) - 3;\r
            const isFilled = i % 3 === 0;\r
            circleHTML += \`<div class="absolute w-1.5 h-1.5 rounded-full border border-current \${isFilled ? 'bg-current' : ''}" style="left: \${x}px; top: \${y}px;"></div>\`;\r
        }\r
        circleContainer.innerHTML = circleHTML;\r
\r
        // WebGL-simulated Canvas Animation\r
        const canvas = document.getElementById('bg-canvas');\r
        const ctx = canvas.getContext('2d');\r
        let width, height;\r
        let particles = [];\r
\r
        function initCanvas() {\r
            const dpr = Math.min(window.devicePixelRatio || 1, 2);\r
            width = window.innerWidth;\r
            height = window.innerHeight;\r
            canvas.width = Math.max(1, Math.floor(width * dpr));\r
            canvas.height = Math.max(1, Math.floor(height * dpr));\r
            canvas.style.width = width + 'px';\r
            canvas.style.height = height + 'px';\r
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
            ctx.imageSmoothingEnabled = false;\r
            particles = [];\r
            const numParticles = window.innerWidth < 640 ? 30 : 70;\r
            for (let i = 0; i < numParticles; i++) {\r
                particles.push({\r
                    x: Math.random() * width,\r
                    y: Math.random() * height,\r
                    vx: (Math.random() - 0.5) * 0.5,\r
                    vy: (Math.random() - 0.5) * 0.5\r
                });\r
            }\r
        }\r
\r
        function drawLines() {\r
            ctx.clearRect(0, 0, width, height);\r
            ctx.lineWidth = 1;\r
            ctx.lineCap = 'butt';\r
            ctx.lineJoin = 'miter';\r
            \r
            for (let i = 0; i < particles.length; i++) {\r
                let p = particles[i];\r
                p.x += p.vx;\r
                p.y += p.vy;\r
\r
                if (p.x < 0 || p.x > width) p.vx *= -1;\r
                if (p.y < 0 || p.y > height) p.vy *= -1;\r
\r
                for (let j = i + 1; j < particles.length; j++) {\r
                    let p2 = particles[j];\r
                    let dx = p.x - p2.x;\r
                    let dy = p.y - p2.y;\r
                    let dist = Math.sqrt(dx * dx + dy * dy);\r
\r
                    if (dist < 120) {\r
                        ctx.beginPath();\r
                        ctx.strokeStyle = \`rgba(255, 255, 255, \${0.28 + (1 - dist / 120) * 0.42})\`;\r
                        ctx.moveTo(p.x, p.y);\r
                        ctx.lineTo(p2.x, p2.y);\r
                        ctx.stroke();\r
                    }\r
                }\r
\r
                ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';\r
                ctx.fillRect(p.x - 0.75, p.y - 0.75, 1.5, 1.5);\r
            }\r
            requestAnimationFrame(drawLines);\r
        }\r
\r
        window.addEventListener('resize', initCanvas);\r
        initCanvas();\r
        drawLines();\r
    <\/script>\r
</body>\r
</html>`,lr=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Nexus / Systems</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">\r
    <style>\r
        body {\r
            font-family: 'Inter', sans-serif;\r
            background-color: #050505;\r
        }\r
        .font-mono {\r
            font-family: 'JetBrains Mono', monospace;\r
        }\r
    </style>\r
</head>\r
<body class="text-zinc-300 min-h-screen flex flex-col overflow-x-hidden selection:bg-white/20 antialiased">\r
\r
    <!-- Navbar / Top Brand -->\r
    <nav class="w-full relative z-20">\r
        <!-- Gradient Border Bottom -->\r
        <div class="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>\r
        <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">\r
            <div class="flex items-center gap-2 text-sm tracking-tight font-medium text-white">\r
                <iconify-icon icon="solar:atom-linear" width="20"></iconify-icon>\r
                <span>NEXUS / CORE</span>\r
            </div>\r
            <div class="flex items-center gap-6 text-xs font-mono text-zinc-500">\r
                <span class="hidden sm:block reveal-text">BUILD.v7.2.1</span>\r
                <span class="flex items-center gap-2 text-zinc-400">\r
                    <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>\r
                    <span class="reveal-text">ACTIVE</span>\r
                </span>\r
            </div>\r
        </div>\r
    </nav>\r
\r
    <!-- Main Layout with Vertical Container Lines -->\r
    <main class="flex-grow w-full max-w-7xl mx-auto relative grid grid-cols-1 lg:grid-cols-3">\r
        \r
        <!-- Gradient Container Borders -->\r
        <div class="absolute inset-y-0 left-0 w-[1px] bg-gradient-to-b from-white/10 via-white/5 to-transparent z-20"></div>\r
        <div class="absolute inset-y-0 right-0 w-[1px] bg-gradient-to-b from-white/10 via-white/5 to-transparent z-20"></div>\r
\r
        <!-- Decoration: Corner Squares for Container Lines -->\r
        <div class="absolute -top-[1px] -left-[3px] w-[5px] h-[5px] bg-white z-20"></div>\r
        <div class="absolute -top-[1px] -right-[3px] w-[5px] h-[5px] bg-white z-20"></div>\r
        <div class="absolute -bottom-[1px] -left-[3px] w-[5px] h-[5px] bg-white z-20"></div>\r
        <div class="absolute -bottom-[1px] -right-[3px] w-[5px] h-[5px] bg-white z-20"></div>\r
\r
        <!-- Section 01: Hypercube -->\r
        <div class="group relative p-8 lg:p-10 flex flex-col justify-between h-[600px] lg:h-[800px] overflow-hidden">\r
            <!-- Background Image Aura Asset -->\r
            <div class="absolute inset-0 z-0 opacity-[0.08] mix-blend-screen transition-opacity duration-1000 group-hover:opacity-[0.2]" style="background-image: url('https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg'); background-size: cover; background-position: center;"></div>\r
            \r
            <!-- Gradient Divider Right -->\r
            <div class="hidden lg:block absolute inset-y-0 right-0 w-[1px] bg-gradient-to-b from-white/10 via-white/5 to-transparent z-20"></div>\r
            <!-- Gradient Divider Bottom (Mobile) -->\r
            <div class="block lg:hidden absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-20"></div>\r
\r
            <!-- Header -->\r
            <div class="relative z-10 flex justify-between items-start font-mono text-xs text-zinc-500 uppercase tracking-widest">\r
                <span class="text-zinc-300 font-medium font-sans reveal-text">Prismatic Core</span>\r
                <span class="reveal-text">01//</span>\r
            </div>\r
            \r
            <!-- Description Top -->\r
            <p class="relative z-10 mt-8 text-xs text-zinc-400 leading-relaxed max-w-[280px] reveal-text">\r
                The foundational structure processes raw data streams, organizing chaotic inputs into structured geometric architectures.\r
            </p>\r
\r
            <!-- Visual (Canvas) -->\r
            <div data-wireframe-visual class="relative z-10 flex-grow flex items-center justify-center py-12">\r
                <canvas id="canvas1" class="w-full max-w-[300px] aspect-square opacity-80 mix-blend-screen"></canvas>\r
                <!-- Axis Labels -->\r
                <span class="absolute left-0 top-1/2 text-[10px] text-zinc-700 font-mono -translate-y-1/2 reveal-text">Input</span>\r
                <span class="absolute right-0 top-1/2 text-[10px] text-zinc-700 font-mono -translate-y-1/2 reveal-text">Output</span>\r
            </div>\r
\r
            <!-- Footer -->\r
            <div class="relative z-10 space-y-6">\r
                <div class="pt-4 relative">\r
                    <div class="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-white/10 to-transparent"></div>\r
                    <h3 class="text-sm font-medium text-white mb-2 reveal-text">Sequence: Alpha</h3>\r
                    <p class="text-xs text-zinc-500 leading-relaxed reveal-text">\r
                        Nexus enables the synthesis of physical and virtual environments, unlocking realms previously hidden from standard view.\r
                    </p>\r
                </div>\r
                <!-- Mini Grid Decor -->\r
                <div class="flex justify-end">\r
                    <div class="grid grid-cols-4 grid-rows-3 gap-[1px] bg-[#1a1a1c] border border-[#1a1a1c] w-24 h-16 opacity-50">\r
                        <div class="bg-[#09090b]"></div><div class="bg-[#09090b]"></div><div class="bg-[#09090b]"></div><div class="bg-[#09090b]"></div>\r
                        <div class="bg-[#09090b]"></div><div class="bg-[#09090b]"></div><div class="bg-[#09090b] flex items-center justify-center"><div class="w-1 h-1 bg-white rounded-full"></div></div><div class="bg-[#09090b]"></div>\r
                        <div class="bg-[#09090b]"></div><div class="bg-[#09090b]"></div><div class="bg-[#09090b]"></div><div class="bg-[#09090b]"></div>\r
                    </div>\r
                </div>\r
                <div class="flex justify-between items-end font-mono text-[10px] text-zinc-600">\r
                    <span class="reveal-text">Nexus.sys</span>\r
                    <span class="reveal-text">V-00.XX.1024</span>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Section 02: Logic Cylinders -->\r
        <div class="group relative p-8 lg:p-10 flex flex-col justify-between h-[600px] lg:h-[800px] overflow-hidden">\r
            <!-- Background Image Aura Asset -->\r
            <div class="absolute inset-0 z-0 opacity-[0.08] mix-blend-screen transition-opacity duration-1000 group-hover:opacity-[0.2]" style="background-image: url('https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/e534354d-c5f2-4399-a1d9-2f50338e8c47_1600w.jpg'); background-size: cover; background-position: center;"></div>\r
            \r
            <!-- Gradient Divider Right -->\r
            <div class="hidden lg:block absolute inset-y-0 right-0 w-[1px] bg-gradient-to-b from-white/10 via-white/5 to-transparent z-20"></div>\r
            <!-- Gradient Divider Bottom (Mobile) -->\r
            <div class="block lg:hidden absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-20"></div>\r
\r
            <div class="relative z-10 flex justify-between items-start font-mono text-xs text-zinc-500 uppercase tracking-widest">\r
                <span class="text-zinc-300 font-medium font-sans reveal-text">Cognitive Mesh</span>\r
                <span class="reveal-text">02//</span>\r
            </div>\r
\r
            <p class="relative z-10 mt-8 text-xs text-zinc-400 leading-relaxed max-w-[280px] reveal-text">\r
                Data flow stems from legacy nodes. An interface born from overlapping algorithms and encrypted keys.\r
            </p>\r
\r
            <div data-wireframe-visual class="relative z-10 flex-grow flex items-center justify-center py-12">\r
                <canvas id="canvas2" class="w-full max-w-[300px] aspect-square opacity-80 mix-blend-screen"></canvas>\r
                <!-- Floating Glyphs -->\r
                <div class="absolute inset-0 flex items-center justify-center gap-16 pointer-events-none">\r
                    <iconify-icon icon="solar:code-scan-linear" class="text-white/20 text-4xl animate-[pulse_4s_ease-in-out_infinite]"></iconify-icon>\r
                    <iconify-icon icon="solar:database-linear" class="text-white/20 text-4xl animate-[pulse_4s_ease-in-out_infinite] animation-delay-2000"></iconify-icon>\r
                </div>\r
            </div>\r
\r
            <div class="relative z-10 space-y-6">\r
                <div class="text-right">\r
                    <p class="text-xs text-zinc-500 leading-relaxed max-w-[240px] ml-auto reveal-text">\r
                        Within Nexus, metrics are redefined: bridging analytical processing and immersive interaction. The ultimate signature of digital evolution.\r
                    </p>\r
                </div>\r
                <div class="relative flex justify-between items-end font-mono text-[10px] text-zinc-600 pt-12">\r
                    <div class="absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>\r
                    <span class="reveal-text">Nexus.sys</span>\r
                    <span class="reveal-text">SYS.MEM.OVERFLOW</span>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Section 03: Esoteric Sphere -->\r
        <div class="group relative p-8 lg:p-10 flex flex-col justify-between h-[600px] lg:h-[800px] overflow-hidden">\r
            <!-- Background Image Aura Asset -->\r
            <div class="absolute inset-0 z-0 opacity-[0.08] mix-blend-screen transition-opacity duration-1000 group-hover:opacity-[0.2]" style="background-image: url('https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/fa51902b-c2a4-4c33-a96e-a8f1ef67edc6_1600w.jpg'); background-size: cover; background-position: center;"></div>\r
\r
            <div class="relative z-10 flex justify-between items-start font-mono text-xs text-zinc-500 uppercase tracking-widest">\r
                <span class="text-zinc-300 font-medium font-sans reveal-text">Kinetic Frequency</span>\r
                <span class="reveal-text">03//</span>\r
            </div>\r
\r
            <p class="relative z-10 mt-8 text-xs text-zinc-400 leading-relaxed max-w-[280px] reveal-text">\r
                "Frequency" denotes the synchronization of fragmented data packets, individuals, or systems oscillating at parallel states.\r
            </p>\r
\r
            <div data-wireframe-visual class="relative z-10 flex-grow flex items-center justify-center py-12">\r
                <canvas id="canvas3" class="w-full max-w-[300px] aspect-square opacity-80 mix-blend-screen"></canvas>\r
            </div>\r
\r
            <div class="relative z-10 space-y-6">\r
                 <div class="pt-4 relative">\r
                    <div class="absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>\r
                    <h3 class="text-sm font-medium text-white mb-2 reveal-text">State: Synchronized</h3>\r
                    <p class="text-xs text-zinc-500 leading-relaxed reveal-text">\r
                        Frequency: Data equals the juncture between pure logic and tactile feedback. Tuning to optimal processing bandwidths.\r
                    </p>\r
                </div>\r
                <div class="flex justify-between items-end font-mono text-[10px] text-zinc-600">\r
                    <div class="flex gap-2">\r
                        <span class="w-2 h-2 rounded-full border border-zinc-700"></span>\r
                        <span class="w-2 h-2 rounded-full border border-zinc-700 bg-white/20"></span>\r
                        <span class="w-2 h-2 rounded-full border border-zinc-700"></span>\r
                    </div>\r
                    <span class="reveal-text">Nexus.sys</span>\r
                </div>\r
            </div>\r
        </div>\r
    </main>\r
\r
    <!-- Bottom Interface Bar -->\r
    <footer class="w-full relative z-20 bg-[#09090b]">\r
        <div class="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>\r
        <div class="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between font-mono text-[10px] text-zinc-600 uppercase">\r
            <div class="flex items-center gap-4">\r
                <span class="reveal-text">Ping: 2ms</span>\r
                <span class="hidden sm:inline reveal-text">Cipher: RSA-4096</span>\r
            </div>\r
            <div class="flex items-center gap-4">\r
                <a href="#" class="hover:text-white transition-colors">Privacy</a>\r
                <a href="#" class="hover:text-white transition-colors">Terms</a>\r
                <a href="#" class="hover:text-white transition-colors">Doctrine</a>\r
            </div>\r
        </div>\r
    </footer>\r
\r
    <!-- WebGL-like Canvas Animation Script & GSAP Reveal -->\r
    <script>\r
        // GSAP ScrollTrigger Text Reveal\r
        gsap.registerPlugin(ScrollTrigger);\r
        \r
        document.querySelectorAll('.reveal-text').forEach(el => {\r
            const text = el.innerText.trim();\r
            const words = text.split(/\\s+/);\r
            el.innerHTML = words.map(word => \r
                \`<span style="overflow: hidden; display: inline-block; vertical-align: top;"><span style="display: inline-block; transform: translateY(100%);" class="reveal-word">\${word}</span></span>\`\r
            ).join(' ');\r
\r
            gsap.to(el.querySelectorAll('.reveal-word'), {\r
                y: '0%',\r
                duration: 0.8,\r
                stagger: 0.03,\r
                ease: 'power3.out',\r
                scrollTrigger: {\r
                    trigger: el,\r
                    start: 'top 95%',\r
                    toggleActions: 'play none none none'\r
                }\r
            });\r
        });\r
\r
        // Wireframe Engine\r
        class WireframeEngine {\r
            constructor(canvasId, shapeType) {\r
                this.canvas = document.getElementById(canvasId);\r
                this.ctx = this.canvas.getContext('2d');\r
                this.width = this.canvas.offsetWidth;\r
                this.height = this.canvas.offsetHeight;\r
                this.canvas.width = this.width * 2; \r
                this.canvas.height = this.height * 2;\r
                this.ctx.scale(2, 2);\r
                this.cx = this.width / 2;\r
                this.cy = this.height / 2;\r
                this.shapeType = shapeType;\r
                \r
                this.points = [];\r
                this.edges = [];\r
                this.angleX = 0;\r
                this.angleY = 0;\r
                \r
                this.initShape();\r
                this.animate();\r
            }\r
\r
            initShape() {\r
                if (this.shapeType === 'cube') {\r
                    const s = 80;\r
                    this.points.push({x: s, y: s, z: s}, {x: -s, y: -s, z: s}, {x: -s, y: s, z: -s}, {x: s, y: -s, z: -s});\r
                    this.points.push({x: -s, y: -s, z: -s}, {x: s, y: s, z: -s}, {x: s, y: -s, z: s}, {x: -s, y: s, z: s});\r
                    this.edges.push([0,1], [0,2], [0,3], [1,2], [1,3], [2,3]);\r
                    this.edges.push([4,5], [4,6], [4,7], [5,6], [5,7], [6,7]);\r
                } else if (this.shapeType === 'cylinders') {\r
                    const r = 70;\r
                    const segments = 24;\r
                    for(let i=0; i<segments; i++) {\r
                        const theta = (i/segments) * Math.PI * 2;\r
                        this.points.push({ x: Math.cos(theta)*r, y: Math.sin(theta)*r, z: -30 });\r
                        this.points.push({ x: Math.cos(theta)*r, y: Math.sin(theta)*r, z: 30 });\r
                        let next = (i+1)%segments;\r
                        this.edges.push([i*2, next*2], [i*2+1, next*2+1], [i*2, i*2+1]);\r
                    }\r
                     let offset = this.points.length;\r
                     for(let i=0; i<segments; i++) {\r
                        const theta = (i/segments) * Math.PI * 2;\r
                        this.points.push({ x: Math.cos(theta)*r, y: -30, z: Math.sin(theta)*r });\r
                        this.points.push({ x: Math.cos(theta)*r, y: 30, z: Math.sin(theta)*r });\r
                        let next = (i+1)%segments;\r
                        this.edges.push([offset + i*2, offset + next*2], [offset + i*2+1, offset + next*2+1], [offset + i*2, offset + i*2+1]);\r
                    }\r
                } else if (this.shapeType === 'sphere') {\r
                    const t = (1.0 + Math.sqrt(5.0)) / 2.0;\r
                    const s = 50; \r
                    const p = [\r
                        [-1,  t,  0], [ 1,  t,  0], [-1, -t,  0], [ 1, -t,  0],\r
                        [ 0, -1,  t], [ 0,  1,  t], [ 0, -1, -t], [ 0,  1, -t],\r
                        [ t,  0, -1], [ t,  0,  1], [-t,  0, -1], [-t,  0,  1]\r
                    ];\r
                    p.forEach(v => this.points.push({x: v[0]*s, y: v[1]*s, z: v[2]*s}));\r
                    for(let i=0; i<this.points.length; i++){\r
                        for(let j=i+1; j<this.points.length; j++){\r
                            let d = Math.hypot(this.points[i].x - this.points[j].x, this.points[i].y - this.points[j].y, this.points[i].z - this.points[j].z);\r
                            if(d < s*2.1) this.edges.push([i,j]);\r
                        }\r
                    }\r
                     p.forEach(v => this.points.push({x: v[0]*s*0.5, y: v[1]*s*0.5, z: v[2]*s*0.5}));\r
                     let off = 12;\r
                     for(let i=0; i<12; i++){\r
                        for(let j=i+1; j<12; j++){\r
                            let d = Math.hypot(this.points[off+i].x - this.points[off+j].x, this.points[off+i].y - this.points[off+j].y, this.points[off+i].z - this.points[off+j].z);\r
                            if(d < s*1.1) this.edges.push([off+i,off+j]);\r
                        }\r
                        this.edges.push([i, off+i]); \r
                     }\r
                }\r
            }\r
\r
            project(p) {\r
                let x = p.x * Math.cos(this.angleY) - p.z * Math.sin(this.angleY);\r
                let z = p.z * Math.cos(this.angleY) + p.x * Math.sin(this.angleY);\r
                let y = p.y * Math.cos(this.angleX) - z * Math.sin(this.angleX);\r
                z = z * Math.cos(this.angleX) + p.y * Math.sin(this.angleX);\r
                \r
                let fov = 400;\r
                let scale = fov / (fov + z);\r
                return { x: x * scale + this.cx, y: y * scale + this.cy, z: z };\r
            }\r
\r
            animate() {\r
                this.ctx.clearRect(0, 0, this.width, this.height);\r
                this.angleY += 0.005;\r
                this.angleX += 0.002;\r
                \r
                this.ctx.lineWidth = 0.8;\r
\r
                let projected = this.points.map(p => this.project(p));\r
\r
                this.edges.forEach(e => {\r
                    let p1 = projected[e[0]];\r
                    let p2 = projected[e[1]];\r
                    let depth = (p1.z + p2.z) / 2;\r
                    let alpha = Math.max(0.1, (1 - (depth / 200)));\r
                    \r
                    this.ctx.beginPath();\r
                    this.ctx.moveTo(p1.x, p1.y);\r
                    this.ctx.lineTo(p2.x, p2.y);\r
                    this.ctx.strokeStyle = \`rgba(255, 255, 255, \${alpha * 0.4})\`;\r
                    this.ctx.stroke();\r
                });\r
\r
                projected.forEach(p => {\r
                    let alpha = Math.max(0.1, (1 - (p.z / 200)));\r
                    if (alpha > 0.5) {\r
                        this.ctx.fillStyle = \`rgba(255, 255, 255, \${alpha})\`;\r
                        this.ctx.fillRect(p.x-1, p.y-1, 2, 2);\r
                    }\r
                });\r
\r
                requestAnimationFrame(() => this.animate());\r
            }\r
        }\r
\r
        window.onload = () => {\r
            new WireframeEngine('canvas1', 'cube');\r
            new WireframeEngine('canvas2', 'cylinders');\r
            new WireframeEngine('canvas3', 'sphere');\r
        };\r
    <\/script>\r
</body>\r
</html>`,cr=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Cyber Defenses</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
    <link rel="preconnect" href="https://fonts.googleapis.com">\r
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Mono:wght@300;400&family=Plus+Jakarta+Sans:wght@300;400&display=swap" rel="stylesheet">\r
</head>\r
<body class="bg-[#030303] min-h-screen flex flex-col items-center justify-center overflow-hidden text-white relative antialiased selection:bg-red-500/30" style="font-family: 'Plus Jakarta Sans', sans-serif;">\r
    \r
    <!-- Canvas for background line animation -->\r
    <canvas id="bg-canvas" class="absolute inset-0 z-0 opacity-50 pointer-events-none"></canvas>\r
\r
    <!-- Ambient background glow -->\r
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-[800px] h-[500px] bg-red-600/10 rounded-full blur-[150px] pointer-events-none z-0"></div>\r
\r
    <main class="relative z-10 flex flex-col items-center justify-center w-full min-h-screen max-w-7xl mx-auto px-4 sm:px-6">\r
        \r
        <!-- 3D Card Carousel -->\r
        <div class="relative flex items-center justify-center w-full h-[400px] sm:h-[650px]" style="perspective: 1200px;">\r
            <div id="carousel" class="relative w-full h-full flex items-center justify-center" style="transform-style: preserve-3d;">\r
                \r
                <!-- Left Cards -->\r
                <div class="card absolute w-32 sm:w-64 h-[230px] sm:h-[422px] rounded-xl z-0 bg-gradient-to-r from-[#0a0202] to-[#1f0505] border border-red-900/10 cursor-pointer pointer-events-auto" style="transform: translateX(-180%) translateZ(-400px) rotateY(35deg); opacity: 0.15; box-shadow: inset 0 0 20px rgba(0,0,0,0.8);"></div>\r
                <div class="card absolute w-32 sm:w-64 h-[230px] sm:h-[422px] rounded-xl z-10 bg-gradient-to-r from-[#140303] to-[#3d0a0a] border border-red-900/20 cursor-pointer pointer-events-auto" style="transform: translateX(-120%) translateZ(-250px) rotateY(25deg); opacity: 0.4; box-shadow: inset 0 0 20px rgba(0,0,0,0.5);"></div>\r
                <div class="card absolute w-32 sm:w-64 h-[230px] sm:h-[422px] rounded-xl z-20 bg-gradient-to-r from-[#290606] to-[#6b1111] border border-red-700/30 cursor-pointer pointer-events-auto" style="transform: translateX(-60%) translateZ(-100px) rotateY(15deg); opacity: 0.7; box-shadow: inset 0 0 20px rgba(0,0,0,0.3);"></div>\r
\r
                <!-- Right Cards -->\r
                <div class="card absolute w-32 sm:w-64 h-[230px] sm:h-[422px] rounded-xl z-0 bg-gradient-to-l from-[#0a0202] to-[#1f0505] border border-red-900/10 cursor-pointer pointer-events-auto" style="transform: translateX(180%) translateZ(-400px) rotateY(-35deg); opacity: 0.15; box-shadow: inset 0 0 20px rgba(0,0,0,0.8);"></div>\r
                <div class="card absolute w-32 sm:w-64 h-[230px] sm:h-[422px] rounded-xl z-10 bg-gradient-to-l from-[#140303] to-[#3d0a0a] border border-red-900/20 cursor-pointer pointer-events-auto" style="transform: translateX(120%) translateZ(-250px) rotateY(-25deg); opacity: 0.4; box-shadow: inset 0 0 20px rgba(0,0,0,0.5);"></div>\r
                <div class="card absolute w-32 sm:w-64 h-[230px] sm:h-[422px] rounded-xl z-20 bg-gradient-to-l from-[#290606] to-[#6b1111] border border-red-700/30 cursor-pointer pointer-events-auto" style="transform: translateX(60%) translateZ(-100px) rotateY(-15deg); opacity: 0.7; box-shadow: inset 0 0 20px rgba(0,0,0,0.3);"></div>\r
\r
                <!-- Center Active Card -->\r
                <div class="card absolute w-36 sm:w-72 h-[269px] sm:h-[461px] bg-gradient-to-br from-[#ff4747] to-[#cc0000] rounded-xl flex items-center justify-center z-30 border border-red-300/40 overflow-hidden cursor-pointer pointer-events-auto" style="transform: translateZ(50px); box-shadow: 0 0 80px 15px rgba(220, 38, 38, 0.35), inset 0 0 30px rgba(255,255,255,0.15);">\r
                    <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/fa51902b-c2a4-4c33-a96e-a8f1ef67edc6_1600w.jpg" class="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply pointer-events-none" alt="Abstract Pattern">\r
                    <div class="relative flex w-full h-full pointer-events-none" style="background-image: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%), repeating-linear-gradient(-45deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 2px, transparent 2px, transparent 12px);">\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Typography Section (Overlayed) -->\r
        <div class="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-40" id="hero-text">\r
            \r
            <!-- Monospaced Technical Badge -->\r
            <div id="hero-badge" class="opacity-0 flex items-center gap-3 px-4 py-2 rounded-full bg-[#1a0505]/80 backdrop-blur-md text-red-400 text-xs font-light tracking-widest uppercase mb-8" style="font-family: 'DM Mono', monospace; box-shadow: 0 0 20px rgba(220,38,38,0.15); border: 1px solid transparent; background-clip: padding-box, border-box; background-origin: padding-box, border-box; background-image: linear-gradient(#1a0505, #1a0505), linear-gradient(to right, rgba(153,27,27,0.6), rgba(239,68,68,0.3));">\r
                <iconify-icon icon="solar:radar-linear" width="16" height="16" stroke-width="1.5"></iconify-icon>\r
                <span>Continuous Network Surveillance</span>\r
            </div>\r
            \r
            <!-- Elegant Serif Headline -->\r
            <h1 class="text-5xl sm:text-7xl md:text-8xl font-light tracking-tight text-[#f5f5f5] leading-none max-w-5xl flex flex-col items-center gap-y-2 sm:gap-y-4" style="font-family: 'Cormorant Garamond', serif; text-shadow: 0 10px 40px rgba(0,0,0,0.9);">\r
                <div class="flex flex-wrap justify-center gap-x-3 sm:gap-x-4">\r
                    <span class="inline-flex overflow-hidden pb-1 sm:pb-2"><span class="word translate-y-[120%] inline-block">Expose</span></span>\r
                    <span class="inline-flex overflow-hidden pb-1 sm:pb-2"><span class="word translate-y-[120%] inline-block">hidden</span></span>\r
                    <span class="inline-flex overflow-hidden pb-1 sm:pb-2"><span class="word translate-y-[120%] inline-block">vulnerabilities</span></span>\r
                </div>\r
                <div class="flex flex-wrap justify-center gap-x-3 sm:gap-x-4 italic text-red-100">\r
                    <span class="inline-flex overflow-hidden pb-1 sm:pb-2"><span class="word translate-y-[120%] inline-block">within</span></span>\r
                    <span class="inline-flex overflow-hidden pb-1 sm:pb-2"><span class="word translate-y-[120%] inline-block">your</span></span>\r
                    <span class="inline-flex overflow-hidden pb-1 sm:pb-2"><span class="word translate-y-[120%] inline-block">cloud</span></span>\r
                    <span class="inline-flex overflow-hidden pb-1 sm:pb-2"><span class="word translate-y-[120%] inline-block">infrastructure</span></span>\r
                </div>\r
            </h1>\r
\r
            <!-- Clean Sans-Serif CTA -->\r
            <button id="hero-button" class="opacity-0 group relative mt-10 sm:mt-14 px-8 py-4 rounded-lg text-sm font-light text-white transition-all active:scale-95 pointer-events-auto flex items-center justify-center bg-red-600 border border-red-500/50 overflow-hidden" style="font-family: 'Plus Jakarta Sans', sans-serif;">\r
                <span class="absolute inset-0 w-full h-full bg-red-500 transition-all duration-500 ease-out [clip-path:circle(0%_at_50%_50%)] group-hover:[clip-path:circle(150%_at_50%_50%)] z-0"></span>\r
                <span class="relative z-10 flex items-center gap-2">\r
                    Start Threat Assessment\r
                    <iconify-icon icon="solar:arrow-right-linear" width="18" height="18" stroke-width="1.5"></iconify-icon>\r
                </span>\r
            </button>\r
        </div>\r
    </main>\r
\r
    <script>\r
        // Background Canvas Animation\r
        const canvas = document.getElementById('bg-canvas');\r
        const ctx = canvas.getContext('2d');\r
        let width, height;\r
        let particles = [];\r
\r
        function initCanvas() {\r
            const dpr = Math.min(window.devicePixelRatio || 1, 2);\r
            width = window.innerWidth;\r
            height = window.innerHeight;\r
            canvas.width = Math.max(1, Math.floor(width * dpr));\r
            canvas.height = Math.max(1, Math.floor(height * dpr));\r
            canvas.style.width = width + 'px';\r
            canvas.style.height = height + 'px';\r
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
            ctx.imageSmoothingEnabled = false;\r
            particles = [];\r
            const particleCount = window.innerWidth < 768 ? 40 : 100;\r
            \r
            for(let i = 0; i < particleCount; i++) {\r
                particles.push({\r
                    x: Math.random() * width,\r
                    y: Math.random() * height,\r
                    baseLength: Math.random() * 80 + 20,\r
                    speedY: Math.random() * 0.8 + 0.2,\r
                    baseOpacity: Math.random() * 0.2 + 0.05\r
                });\r
            }\r
        }\r
\r
        window.addEventListener('resize', initCanvas);\r
        initCanvas();\r
\r
        function animateCanvas() {\r
            ctx.clearRect(0, 0, width, height);\r
            const centerX = width / 2;\r
            const centerY = height / 2;\r
            ctx.lineCap = 'butt';\r
            ctx.lineJoin = 'miter';\r
            \r
            particles.forEach(p => {\r
                const distFromCenterX = Math.abs(p.x - centerX);\r
                const distFromCenterY = Math.abs(p.y - centerY);\r
                \r
                const proximityX = Math.max(0, 1 - (distFromCenterX / (width / 2)));\r
                const proximityY = Math.max(0, 1 - (distFromCenterY / (height / 2)));\r
                const centerProximity = proximityX * (0.4 + proximityY * 0.6);\r
                \r
                const currentLength = p.baseLength * (1 + centerProximity * 4); \r
                \r
                const currentOpacity = Math.min(1.0, p.baseOpacity + (centerProximity * 2.0));\r
                const brightness = Math.floor(centerProximity * 180);\r
                \r
                ctx.beginPath();\r
                const grad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + currentLength);\r
                grad.addColorStop(0, \`rgba(220, 38, 38, 0)\`);\r
                grad.addColorStop(0.5, \`rgba(255, \${38 + brightness}, \${38 + brightness}, \${currentOpacity})\`);\r
                grad.addColorStop(1, \`rgba(220, 38, 38, 0)\`);\r
                \r
                ctx.strokeStyle = grad;\r
                ctx.lineWidth = 0.5;\r
                ctx.moveTo(p.x, p.y);\r
                ctx.lineTo(p.x, p.y + currentLength);\r
                ctx.stroke();\r
\r
                p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5);\r
                \r
                if(p.y + currentLength < 0) {\r
                    p.y = height;\r
                    p.x = Math.random() * width;\r
                }\r
            });\r
            requestAnimationFrame(animateCanvas);\r
        }\r
        animateCanvas();\r
\r
        // 3D Cards Floating, Mouse Tracking & Hover Animation\r
        const carousel = document.getElementById('carousel');\r
        const cards = document.querySelectorAll('.card');\r
        let time = 0;\r
        let targetRotateY = 0;\r
        let currentRotateY = 0;\r
\r
        cards.forEach(card => {\r
            card.addEventListener('mouseenter', () => card.isHovered = true);\r
            card.addEventListener('mouseleave', () => card.isHovered = false);\r
            card.hoverAmt = 0;\r
        });\r
\r
        window.addEventListener('mousemove', (e) => {\r
            const x = (e.clientX / window.innerWidth) - 0.5;\r
            targetRotateY = x * 40; \r
        });\r
\r
        function animateCards() {\r
            time += 0.015;\r
            currentRotateY += (targetRotateY - currentRotateY) * 0.08;\r
            carousel.style.transform = \`rotateY(\${currentRotateY}deg)\`;\r
\r
            cards.forEach((card, index) => {\r
                if(!card.dataset.baseTransform) {\r
                    card.dataset.baseTransform = card.style.transform;\r
                    const match = card.dataset.baseTransform.match(/translateX\\(([^)]+)\\)/);\r
                    card.directionX = match ? parseFloat(match[1]) : 0;\r
                }\r
                \r
                const targetHover = card.isHovered ? 1 : 0;\r
                card.hoverAmt += (targetHover - card.hoverAmt) * 0.15;\r
                \r
                const hoverZ = card.hoverAmt * 60;\r
                const hoverY = card.hoverAmt * -20;\r
                let hoverX = 0;\r
                \r
                if (card.directionX < 0) hoverX = card.hoverAmt * -40;\r
                else if (card.directionX > 0) hoverX = card.hoverAmt * 40;\r
\r
                const offset = Math.sin(time + (index * 0.5)) * 8;\r
                \r
                card.style.transform = \`\${card.dataset.baseTransform} translateX(\${hoverX}px) translateY(\${offset + hoverY}px) translateZ(\${hoverZ}px)\`;\r
            });\r
            requestAnimationFrame(animateCards);\r
        }\r
        animateCards();\r
\r
        // Entrance Animation with GSAP Masked Reveal\r
        gsap.registerPlugin(ScrollTrigger);\r
\r
        setTimeout(() => {\r
            // Animate headline words in a masked stagger\r
            gsap.to('.word', {\r
                y: "0%",\r
                duration: 1.2,\r
                stagger: 0.06,\r
                ease: "power4.out",\r
                scrollTrigger: {\r
                    trigger: "#hero-text",\r
                    start: "top 90%"\r
                }\r
            });\r
\r
            // Fade in and float up the badge and button sequentially\r
            gsap.fromTo(['#hero-badge', '#hero-button'], \r
                { opacity: 0, y: 20 },\r
                { opacity: 1, y: 0, duration: 1, stagger: 0.3, ease: "power3.out", delay: 0.4 }\r
            );\r
        }, 150);\r
    <\/script>\r
</body>\r
</html>`,dr=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>System Override</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
</head>\r
<body class="bg-zinc-900 text-orange-500 font-mono w-full h-screen overflow-hidden relative select-none flex items-center justify-center">\r
\r
    <!-- Aura Asset Background Image (Subtle) -->\r
    <div class="absolute inset-0 z-[-1] opacity-30 mix-blend-screen bg-cover bg-center" style="background-image: url('https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/fa51902b-c2a4-4c33-a96e-a8f1ef67edc6_1600w.jpg');"></div>\r
\r
    <!-- Dither / Noise Overlay -->\r
    <div class="pointer-events-none absolute inset-0 z-50 opacity-[0.06] mix-blend-screen" style="background-image: url('data:image/svg+xml;utf8,%3Csvg viewBox=%220 0 2 2%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Crect width=%221%22 height=%221%22 fill=%22%23f97316%22/%3E%3Crect x=%221%22 y=%221%22 width=%221%22 height=%221%22 fill=%22%23f97316%22/%3E%3C/svg%3E'); background-size: 2px 2px;"></div>\r
\r
    <!-- WebGL-style Block by Block Animation Canvas -->\r
    <canvas id="grid-canvas" class="absolute inset-0 z-0 opacity-50" aria-hidden="true"></canvas>\r
\r
    <!-- Viewport Corner Markers -->\r
    <div class="absolute top-4 left-4 w-4 h-4 border-t border-l border-orange-500/50 z-10"></div>\r
    <div class="absolute top-4 right-4 w-4 h-4 border-t border-r border-orange-500/50 z-10"></div>\r
    <div class="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-orange-500/50 z-10"></div>\r
    <div class="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-orange-500/50 z-10"></div>\r
\r
    <!-- Background Telemetry Text -->\r
    <div class="absolute top-8 left-8 text-xs font-thin opacity-60 tracking-widest flex flex-col gap-1 z-10 hidden sm:flex">\r
        <span>SYNC_PHASE: <span id="log-frame">000000</span></span>\r
        <span>SYS_OVERRIDE_SEQ: [ ACTIVE ]</span>\r
        <span>ROUTE_MAP: TRACING</span>\r
        <span>CRIT_ALERT:</span>\r
        <span class="text-orange-600 animate-pulse">> ERR_TIMEOUT</span>\r
        <span id="typewriter" class="text-orange-400"></span>\r
    </div>\r
\r
    <div class="absolute bottom-8 right-8 text-xs font-thin opacity-60 tracking-widest text-right z-10 hidden sm:block">\r
        <span id="log-mem">REG_ADDR: 0xFA48B2</span><br>\r
        <span>STATE: OVERRIDING</span>\r
    </div>\r
\r
    <!-- Main Content Container -->\r
    <main class="relative z-20 w-full max-w-5xl h-full flex items-center justify-center px-4 sm:px-16">\r
        \r
        <!-- Container Lines & Mini Squares -->\r
        <div class="absolute inset-y-12 left-8 w-px bg-gradient-to-b from-transparent via-orange-500/30 to-transparent hidden sm:block"></div>\r
        <div class="absolute inset-y-12 right-8 w-px bg-gradient-to-b from-transparent via-orange-500/30 to-transparent hidden sm:block"></div>\r
        <div class="absolute top-1/4 left-[30px] w-1.5 h-1.5 border border-orange-500/80 hidden sm:block"></div>\r
        <div class="absolute bottom-1/4 left-[30px] w-1.5 h-1.5 border border-orange-500/80 hidden sm:block"></div>\r
        <div class="absolute top-1/3 right-[30px] w-1.5 h-1.5 border border-orange-500/80 hidden sm:block"></div>\r
        <div class="absolute bottom-1/3 right-[30px] w-1.5 h-1.5 border border-orange-500/80 hidden sm:block"></div>\r
\r
        <!-- The Main Orange Block (Gradient Border for Premium Surface) -->\r
        <div class="p-[1px] bg-gradient-to-br from-orange-300 via-orange-600/70 to-orange-900/40 relative w-full shadow-[0_0_50px_rgba(249,115,22,0.15)]">\r
            \r
            <div class="relative w-full h-40 sm:h-48 bg-[#f97316] flex items-center transition-all duration-100">\r
                \r
                <!-- Top Left Tab -->\r
                <div class="absolute -top-6 left-0 h-6 w-24 bg-[#f97316] flex items-center justify-between px-2 text-xs font-normal text-zinc-800 tracking-widest border-b border-zinc-800">\r
                    <span>TIMEOUT</span>\r
                    <div class="w-1.5 h-1.5 bg-zinc-800"></div>\r
                </div>\r
\r
                <!-- Right Edge Extrusions & Cutouts -->\r
                <div class="absolute -top-3 right-0 h-3 w-10 sm:w-16 bg-[#f97316]">\r
                    <div class="absolute top-1 right-1 w-1 h-1 bg-zinc-800"></div>\r
                </div>\r
                <div class="absolute -bottom-3 right-0 h-3 w-10 sm:w-16 bg-[#f97316]">\r
                    <div class="absolute bottom-1 right-1 w-1 h-1 bg-zinc-800"></div>\r
                </div>\r
\r
                <!-- Left Edge Middle Cutout -->\r
                <div class="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-4 bg-zinc-800 border-r border-[#f97316]/50"></div>\r
                <!-- Right Edge Middle Cutout -->\r
                <div class="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-6 bg-zinc-800"></div>\r
\r
                <!-- Inner Layout -->\r
                <div class="flex w-full h-full px-4 sm:px-8">\r
                    \r
                    <!-- Left Section: Warning & Text -->\r
                    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-center gap-4 sm:gap-6 w-full sm:w-1/2 border-zinc-800/30 sm:border-r pr-0 sm:pr-6 relative gs-reveal-container">\r
                        <!-- Subtle animated background highlight in left section -->\r
                        <div class="absolute inset-0 bg-white/5 opacity-0 animate-[pulse_4s_ease-in-out_infinite]" style="animation-direction: alternate;"></div>\r
                        \r
                        <iconify-icon icon="solar:round-transfer-horizontal-linear" class="text-zinc-800 text-5xl sm:text-7xl shrink-0 animate-spin-slow relative z-10" style="stroke-width: 1.5px; animation: spin 4s linear infinite;"></iconify-icon>\r
                        <div class="flex flex-col relative z-10 pt-1">\r
                            <h1 class="text-zinc-800 text-3xl sm:text-5xl font-light tracking-tight leading-[0.85] uppercase overflow-hidden pb-1">\r
                                <span class="block gs-reveal">System</span>\r
                            </h1>\r
                            <h2 class="text-zinc-800 text-3xl sm:text-5xl font-thin tracking-tight leading-[0.85] uppercase mt-1 overflow-hidden pb-1">\r
                                <span class="block gs-reveal">Override</span>\r
                            </h2>\r
                        </div>\r
                    </div>\r
\r
                    <!-- Right Section: Data Matrix -->\r
                    <div class="hidden sm:flex flex-1 relative items-center justify-end pl-6">\r
                        <!-- Crosshairs / Guides -->\r
                        <div class="absolute inset-x-6 top-1/2 h-px bg-zinc-800/20 -translate-y-1/2"></div>\r
                        <div class="absolute inset-y-8 right-32 w-px bg-zinc-800/20"></div>\r
                        <div class="absolute inset-y-8 right-12 w-px bg-zinc-800/20"></div>\r
\r
                        <!-- Data Grid Blocks -->\r
                        <div class="flex gap-4 sm:gap-6 relative z-10">\r
                            <!-- Block Group 1 -->\r
                            <div class="grid grid-cols-2 gap-1.5 h-fit">\r
                                <div class="w-5 h-5 bg-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"></div>\r
                                <div class="w-5 h-5 bg-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"></div>\r
                                <div class="w-5 h-5 bg-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"></div>\r
                                <div class="w-5 h-5 bg-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"></div>\r
                            </div>\r
                            \r
                            <!-- Block Group 2 (Offset) -->\r
                            <div class="grid grid-cols-2 gap-1.5 h-fit mt-8">\r
                                <div class="w-5 h-5 bg-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"></div>\r
                                <div class="w-5 h-5 bg-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)] opacity-20 animate-pulse"></div>\r
                                <div class="w-5 h-5 bg-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"></div>\r
                                <div class="w-5 h-5 bg-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"></div>\r
                            </div>\r
\r
                            <div class="w-2"></div>\r
\r
                            <!-- Block Group 3 (Top aligned, missing piece blinking to suggest retry) -->\r
                            <div class="grid grid-cols-2 gap-1.5 h-fit">\r
                                <div class="w-5 h-5 bg-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"></div>\r
                                <div class="w-5 h-5 bg-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"></div>\r
                                <div class="w-5 h-5 bg-transparent border border-zinc-800 relative animate-pulse">\r
                                    <div class="absolute inset-x-1 top-1/2 h-px bg-zinc-800"></div>\r
                                    <div class="absolute inset-y-1 left-1/2 w-px bg-zinc-800"></div>\r
                                </div>\r
                                <div class="w-5 h-5 bg-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"></div>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Bottom Left Micro Details -->\r
                <div class="absolute bottom-2 left-4 flex gap-2 items-center text-zinc-800">\r
                    <iconify-icon icon="solar:server-square-linear" class="text-lg opacity-80" style="stroke-width: 1.5px;"></iconify-icon>\r
                    <div class="flex flex-col">\r
                        <span class="text-xs tracking-widest opacity-80 uppercase font-light leading-none">AUTH_NODE // ACCESS DENIED</span>\r
                        <span class="text-xs tracking-widest opacity-60 uppercase font-thin mt-1">EXECUTING BYPASS PROTOCOL...</span>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
    </main>\r
\r
    <script>\r
        // GSAP ScrollTrigger Masked Reveal\r
        gsap.registerPlugin(ScrollTrigger);\r
        gsap.from(".gs-reveal", {\r
            y: "120%",\r
            duration: 1.2,\r
            stagger: 0.15,\r
            ease: "power4.out",\r
            scrollTrigger: {\r
                trigger: ".gs-reveal-container",\r
                start: "top 95%",\r
            }\r
        });\r
\r
        // WebGL-style Block by Block Animation (Simulated in 2D for constraints)\r
        const canvas = document.getElementById('grid-canvas');\r
        const ctx = canvas.getContext('2d');\r
        let width, height, time = 0;\r
\r
        function resize() {\r
            width = canvas.width = window.innerWidth;\r
            height = canvas.height = window.innerHeight;\r
        }\r
        window.addEventListener('resize', resize);\r
        resize();\r
\r
        function draw() {\r
            ctx.clearRect(0, 0, width, height);\r
            time += 0.04;\r
\r
            const blockSize = 48;\r
            const blockGap = 2;\r
            const pitch = blockSize + blockGap;\r
            const cols = Math.ceil(width / pitch);\r
            const rows = Math.ceil(height / pitch);\r
\r
            const centerX = cols / 2;\r
            const centerY = rows / 2;\r
\r
            for (let i = 0; i < cols; i++) {\r
                for (let j = 0; j < rows; j++) {\r
                    const dist = Math.sqrt(Math.pow(i - centerX, 2) + Math.pow(j - centerY, 2));\r
                    const wave = Math.sin(time - dist * 0.4);\r
                    \r
                    if (wave > 0) {\r
                        const alpha = wave * 0.15; \r
                        ctx.fillStyle = \`rgba(249, 115, 22, \${alpha})\`;\r
                        \r
                        // Block scaling for "Z-depth" pulsing feel\r
                        const scale = wave * 0.7 + 0.3;\r
                        const size = blockSize * scale;\r
                        const offset = (pitch - size) / 2;\r
                        \r
                        ctx.fillRect(i * pitch + offset, j * pitch + offset, size, size);\r
                    }\r
                }\r
            }\r
            requestAnimationFrame(draw);\r
        }\r
        draw();\r
\r
        // Simulate telemetry data updates\r
        setInterval(() => {\r
            const frameLog = document.getElementById('log-frame');\r
            const memLog = document.getElementById('log-mem');\r
            if (frameLog) frameLog.innerText = Math.floor(Math.random() * 999999).toString().padStart(6, '0');\r
            if (memLog) {\r
                const hex = Math.floor(Math.random() * 16777215).toString(16).toUpperCase();\r
                memLog.innerText = \`REG_ADDR: 0x\${hex}\`;\r
            }\r
        }, 150);\r
\r
        // Typewriter Animation Logic\r
        const typewriterElement = document.getElementById('typewriter');\r
        if (typewriterElement) {\r
            const phrases = ["> INITIATING BYPASS...", "> FLUSHING REGISTERS...", "> TIMEOUT: RETRYING..."];\r
            let phraseIdx = 0;\r
            let charIdx = 0;\r
            let isDeleting = false;\r
            \r
            function type() {\r
                const currentPhrase = phrases[phraseIdx];\r
                if (isDeleting) {\r
                    charIdx--;\r
                } else {\r
                    charIdx++;\r
                }\r
                \r
                typewriterElement.innerText = currentPhrase.substring(0, charIdx) + "_";\r
                \r
                let speed = isDeleting ? 30 : 60;\r
                \r
                if (!isDeleting && charIdx === currentPhrase.length) {\r
                    speed = 2000;\r
                    isDeleting = true;\r
                } else if (isDeleting && charIdx === 0) {\r
                    isDeleting = false;\r
                    phraseIdx = (phraseIdx + 1) % phrases.length;\r
                    speed = 500;\r
                }\r
                \r
                setTimeout(type, speed);\r
            }\r
            type();\r
        }\r
    <\/script>\r
</body>\r
</html>`,pr=`<!DOCTYPE html>\r
<html lang="en" class="scroll-smooth">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>NexusNode Infrastructure</title>\r
    <script src="https://cdn.tailwindcss.com"><\/script>\r
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"><\/script>\r
    <!-- GSAP & ScrollTrigger for Masked Reveal -->\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"><\/script>\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"><\/script>\r
</head>\r
<body class="bg-black text-white font-sans min-h-screen relative overflow-x-hidden selection:bg-white/20 selection:text-white font-light" style="background-color: #000; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">\r
\r
    <!-- WebGL Background Container -->\r
    <div class="fixed inset-0 z-0 pointer-events-none">\r
        <canvas id="topo-canvas" class="w-full h-full"></canvas>\r
        <!-- Gradient overlay to fade bottom and top for text readability -->\r
        <div class="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black z-10"></div>\r
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)] opacity-90 z-10"></div>\r
    </div>\r
\r
    <!-- Main Content -->\r
    <main class="relative z-20 flex flex-col min-h-screen">\r
        \r
        <!-- Navigation -->\r
        <header class="container mx-auto px-6 py-6 flex items-center justify-between reveal opacity-0 translate-y-4 transition-all duration-1000 ease-out">\r
            <div class="flex items-center gap-2 text-white hover:text-neutral-300 transition-colors cursor-pointer">\r
                <iconify-icon icon="solar:radar-linear" width="24"></iconify-icon>\r
                <span class="font-light text-sm tracking-tight">NexusNode</span>\r
            </div>\r
            <nav class="hidden md:flex items-center gap-8 text-sm text-neutral-400 font-extralight">\r
                <a href="#" class="hover:text-white transition-colors">Compute Clusters</a>\r
                <a href="#" class="hover:text-white transition-colors">Observability</a>\r
                <a href="#" class="hover:text-white transition-colors">Throughput</a>\r
                <a href="#" class="hover:text-white transition-colors">Consensus</a>\r
            </nav>\r
            <div class="flex items-center gap-4">\r
                <a href="#" class="hidden md:block text-sm text-neutral-400 font-extralight hover:text-white transition-colors">Sign In</a>\r
                <button class="bg-white text-black px-4 py-2 rounded-full text-sm font-light hover:bg-neutral-200 transition-colors">\r
                    Get Started\r
                </button>\r
            </div>\r
        </header>\r
\r
        <!-- Hero Section -->\r
        <section class="flex-grow flex flex-col items-center justify-center text-center px-6 py-24 md:py-32">\r
            <div class="max-w-4xl mx-auto flex flex-col items-center">\r
                \r
                <!-- Pill Badge -->\r
                <div class="reveal opacity-0 translate-y-4 transition-all duration-1000 ease-out inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">\r
                    <span class="flex h-2 w-2 relative">\r
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>\r
                        <span class="relative inline-flex rounded-full h-2 w-2 bg-white"></span>\r
                    </span>\r
                    <span class="text-xs font-extralight text-neutral-300 tracking-wide uppercase">Nexus OS v4.2 deployment ready</span>\r
                    <iconify-icon icon="solar:alt-arrow-right-linear" width="14" class="text-neutral-500"></iconify-icon>\r
                </div>\r
\r
                <h1 class="mask-container text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-white leading-[1.1]">\r
                    <span class="overflow-hidden inline-block align-bottom pb-2"><span class="mask-word inline-block opacity-0 translate-y-[120%]">Orchestrate</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-2"><span class="mask-word inline-block opacity-0 translate-y-[120%]">the</span></span>\r
                    <br class="hidden md:block" />\r
                    <span class="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-600 font-extralight inline-block">\r
                        <span class="overflow-hidden inline-block align-bottom pb-2"><span class="mask-word inline-block opacity-0 translate-y-[120%]">neural</span></span>\r
                        <span class="overflow-hidden inline-block align-bottom pb-2"><span class="mask-word inline-block opacity-0 translate-y-[120%]">compute</span></span>\r
                        <span class="overflow-hidden inline-block align-bottom pb-2"><span class="mask-word inline-block opacity-0 translate-y-[120%]">fabric.</span></span>\r
                    </span>\r
                </h1>\r
                \r
                <p class="mask-container mt-6 text-lg md:text-xl text-neutral-400 max-w-2xl leading-relaxed font-extralight">\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">Provision</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">ultra-low</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">latency</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">inference</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">nodes</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">with</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">zero</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">configuration.</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">Enterprise-grade</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">AI</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">infrastructure</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">built</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">for</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">real-time</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">model</span></span>\r
                    <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">serving.</span></span>\r
                </p>\r
                \r
                <div class="reveal opacity-0 translate-y-4 transition-all duration-1000 ease-out delay-300 mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">\r
                    <button class="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-full text-sm font-light hover:bg-neutral-200 transition-colors group">\r
                        Launch Workspace\r
                        <iconify-icon icon="solar:transfer-horizontal-linear" width="18" class="group-hover:translate-x-0.5 transition-transform"></iconify-icon>\r
                    </button>\r
                    <button class="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-light text-white border border-white/20 hover:bg-white/5 transition-colors">\r
                        View Documentation\r
                    </button>\r
                </div>\r
            </div>\r
        </section>\r
\r
        <!-- Features Matrix with Subtler Gradient Borders -->\r
        <section class="container mx-auto px-6 py-24 pb-32">\r
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 reveal opacity-0 translate-y-4 transition-all duration-1000 ease-out delay-300">\r
                \r
                <!-- Feature Card 1 -->\r
                <div class="group relative rounded-2xl p-[1px] bg-gradient-to-br from-white/20 via-white/5 to-white/10 overflow-hidden shadow-2xl shadow-white/5">\r
                    <div class="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>\r
                    <div class="relative h-full bg-[#050505] rounded-[15px] p-8 flex flex-col gap-4 z-10">\r
                        <div class="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white mb-2">\r
                            <iconify-icon icon="solar:scanner-linear" width="20"></iconify-icon>\r
                        </div>\r
                        <h3 class="mask-container text-xl font-light tracking-tight text-white">\r
                            <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">Homomorphic</span></span>\r
                            <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">Encryption</span></span>\r
                        </h3>\r
                        <p class="text-sm text-neutral-400 font-extralight leading-relaxed">Cryptographic isolation guaranteeing absolute data privacy during active model inference across edge nodes.</p>\r
                    </div>\r
                </div>\r
\r
                <!-- Feature Card 2 -->\r
                <div class="group relative rounded-2xl p-[1px] bg-gradient-to-br from-white/20 via-white/5 to-white/10 overflow-hidden shadow-2xl shadow-white/5">\r
                    <div class="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>\r
                    <div class="relative h-full bg-[#050505] rounded-[15px] p-8 flex flex-col gap-4 z-10">\r
                        <div class="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white mb-2">\r
                            <iconify-icon icon="solar:cpu-bolt-linear" width="20"></iconify-icon>\r
                        </div>\r
                        <h3 class="mask-container text-xl font-light tracking-tight text-white">\r
                            <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">Serverless</span></span>\r
                            <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">GPUs</span></span>\r
                        </h3>\r
                        <p class="text-sm text-neutral-400 font-extralight leading-relaxed">On-demand distributed compute layers. Elastic scaling powered by decentralized tensor processing units.</p>\r
                    </div>\r
                </div>\r
\r
                <!-- Feature Card 3 -->\r
                <div class="group relative rounded-2xl p-[1px] bg-gradient-to-br from-white/20 via-white/5 to-white/10 overflow-hidden shadow-2xl shadow-white/5">\r
                    <div class="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>\r
                    <div class="relative h-full bg-[#050505] rounded-[15px] p-8 flex flex-col gap-4 z-10">\r
                        <div class="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white mb-2">\r
                            <iconify-icon icon="solar:server-square-linear" width="20"></iconify-icon>\r
                        </div>\r
                        <h3 class="mask-container text-xl font-light tracking-tight text-white">\r
                            <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">Global</span></span>\r
                            <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">State</span></span>\r
                            <span class="overflow-hidden inline-block align-bottom pb-1"><span class="mask-word inline-block opacity-0 translate-y-[120%]">Sync</span></span>\r
                        </h3>\r
                        <p class="text-sm text-neutral-400 font-extralight leading-relaxed">Distributed vector database integration. Access and mutate embedding states with sub-millisecond precision.</p>\r
                    </div>\r
                </div>\r
\r
            </div>\r
        </section>\r
\r
    </main>\r
\r
    <!-- Interactions & WebGL Implementation -->\r
    <script>\r
        // Native Reveal Animations Trigger\r
        setTimeout(() => {\r
            document.querySelectorAll('.reveal').forEach(el => {\r
                el.classList.remove('opacity-0', 'translate-y-4');\r
            });\r
        }, 100);\r
\r
        // GSAP Masked Reveal Implementation\r
        gsap.registerPlugin(ScrollTrigger);\r
        document.querySelectorAll('.mask-container').forEach(container => {\r
            const words = container.querySelectorAll('.mask-word');\r
            gsap.to(words, {\r
                scrollTrigger: {\r
                    trigger: container,\r
                    start: "top 95%",\r
                },\r
                y: "0%",\r
                opacity: 1,\r
                duration: 1.1,\r
                stagger: 0.05,\r
                ease: "power4.out",\r
                delay: 0.1\r
            });\r
        });\r
\r
        // WebGL Topography\r
        const canvas = document.getElementById('topo-canvas');\r
        const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false });\r
\r
        if (gl) {\r
            const vsSource = \`\r
                attribute vec2 a_position;\r
                void main() { gl_Position = vec4(a_position, 0.0, 1.0); }\r
            \`;\r
\r
            const fsSource = \`\r
                precision highp float;\r
                uniform vec2 u_resolution;\r
                uniform float u_time;\r
                uniform float u_dpr;\r
\r
                vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }\r
                float snoise(vec2 v){\r
                    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);\r
                    vec2 i  = floor(v + dot(v, C.yy) );\r
                    vec2 x0 = v -   i + dot(i, C.xx);\r
                    vec2 i1; i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);\r
                    vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;\r
                    i = mod(i, 289.0);\r
                    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));\r
                    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);\r
                    m = m*m; m = m*m;\r
                    vec3 x = 2.0 * fract(p * C.www) - 1.0;\r
                    vec3 h = abs(x) - 0.5; vec3 ox = floor(x + 0.5);\r
                    vec3 a0 = x - ox; m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );\r
                    vec3 g; g.x  = a0.x  * x0.x  + h.x  * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;\r
                    return 130.0 * dot(m, g);\r
                }\r
\r
                void main() {\r
                    vec2 st = gl_FragCoord.xy / u_resolution.xy;\r
                    st.x *= u_resolution.x / u_resolution.y;\r
\r
                    // 1px physical grid rendering\r
                    float gridSize = 48.0 * u_dpr;\r
                    vec2 gridSt = gl_FragCoord.xy / gridSize;\r
                    vec2 gridFract = fract(gridSt);\r
                    float lineThickness = 1.0 / gridSize;\r
                    float gridLines = step(1.0 - lineThickness, gridFract.x) + step(1.0 - lineThickness, gridFract.y);\r
                    gridLines = clamp(gridLines, 0.0, 1.0) * 0.12; \r
\r
                    // Ultra-thin Topographic Lines\r
                    float noiseScale = 1.4;\r
                    vec2 noisePos = st * noiseScale + vec2(u_time * 0.015, u_time * 0.025);\r
                    float n = snoise(noisePos) * 0.5 + 0.5;\r
                    float numBands = 10.0;\r
                    float bandVal = n * numBands;\r
                    float triangleWave = abs(fract(bandVal) - 0.5) * 2.0; \r
                    \r
                    // Thinner smoothstep constraint for fine industrial aesthetic\r
                    float topoLines = smoothstep(0.02, 0.00, triangleWave) * 0.45;\r
\r
                    vec3 color = vec3(0.0);\r
                    color += vec3(1.0) * gridLines;\r
                    color += vec3(1.0) * topoLines;\r
\r
                    gl_FragColor = vec4(color, 1.0);\r
                }\r
            \`;\r
\r
            function createShader(gl, type, source) {\r
                const shader = gl.createShader(type);\r
                gl.shaderSource(shader, source);\r
                gl.compileShader(shader);\r
                return shader;\r
            }\r
\r
            const vertexShader = createShader(gl, gl.VERTEX_SHADER, vsSource);\r
            const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fsSource);\r
            const program = gl.createProgram();\r
            gl.attachShader(program, vertexShader);\r
            gl.attachShader(program, fragmentShader);\r
            gl.linkProgram(program);\r
            gl.useProgram(program);\r
\r
            const positionBuffer = gl.createBuffer();\r
            gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);\r
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);\r
\r
            const positionLocation = gl.getAttribLocation(program, "a_position");\r
            gl.enableVertexAttribArray(positionLocation);\r
            gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);\r
\r
            const resolutionLocation = gl.getUniformLocation(program, "u_resolution");\r
            const timeLocation = gl.getUniformLocation(program, "u_time");\r
            const dprLocation = gl.getUniformLocation(program, "u_dpr");\r
\r
            function resizeCanvas() {\r
                const dpr = window.devicePixelRatio || 1;\r
                canvas.width = window.innerWidth * dpr;\r
                canvas.height = window.innerHeight * dpr;\r
                gl.viewport(0, 0, canvas.width, canvas.height);\r
                gl.uniform2f(resolutionLocation, canvas.width, canvas.height);\r
                gl.uniform1f(dprLocation, dpr);\r
            }\r
\r
            window.addEventListener('resize', resizeCanvas);\r
            resizeCanvas();\r
\r
            let startTime = performance.now();\r
            function render(time) {\r
                gl.uniform1f(timeLocation, (time - startTime) * 0.001);\r
                gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);\r
                requestAnimationFrame(render);\r
            }\r
            requestAnimationFrame(render);\r
        }\r
    <\/script>\r
</body>\r
</html>`,d={mode:"dark",speed:1,size:1,gap:2,length:1,density:1,strokeWidth:1,opacity:1,hue:0,saturation:1,brightness:1},p="#eef1f6";function h(r,e,n){return Math.min(n,Math.max(e,r))}function c(r,e,n=1){return Math.max(n,Math.round(r*e))}function gr(r){return r==="cylinders"||r==="sphere"?r:"cube"}function u(r,e=3){const n=Number(r).toFixed(e);return n.includes(".")?n:`${n}.0`}function hr(r,e="dark"){return r==null?e:r==="light"||r===1||r==="1"?"light":"dark"}function O(){if(typeof document>"u"||typeof window>"u")return"dark";const r=document.documentElement,e=r.dataset.scheme??r.dataset.theme;return e==="light"||e==="dark"?e:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function ur(r){const[e,n]=b.useState(O);return b.useEffect(()=>{if(!r||typeof document>"u"||typeof window>"u")return;const t=document.documentElement,i=window.matchMedia("(prefers-color-scheme: dark)"),a=()=>n(O()),s=new MutationObserver(a);return s.observe(t,{attributes:!0,attributeFilter:["data-scheme","data-theme"]}),i.addEventListener("change",a),a(),()=>{s.disconnect(),i.removeEventListener("change",a)}},[r]),e}function D(r,e){return typeof r=="function"?r(e):r}const E=`
[data-threeui-role="ui"].flex-grow {
  flex: none !important;
  width: min(calc(100% - 32px), var(--threeui-target-width, 360px)) !important;
  height: auto !important;
  min-height: 0 !important;
  max-height: calc(100% - 32px) !important;
  aspect-ratio: 1 / 1 !important;
  margin: 0 !important;
  overflow: hidden !important;
}
[data-threeui-role="ui"] > canvas {
  position: absolute !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
}
`;function T(r,{mode:e}){let n=r.replaceAll("time += 0.015;","time += 0.015 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return e==="light"&&(n=n.replaceAll("ctx.fillStyle = '#020804';",`ctx.fillStyle = '${p}';`).replaceAll("rgba(52,211,153,","rgba(4,120,87,")),n}const o={constellationField:{title:"Constellation Field",source:V,supportsMode:!0,background:r=>r==="light"?p:"#070914",targets:[{selector:"#constellationCanvas",role:"background"}],patch(r,{size:e,length:n,density:t,strokeWidth:i,mode:a}){let s=r.replace("const LINK = 160;",`const LINK = ${Math.round(160*n)};`).replace("const MAX_NODES = window.innerWidth < 768 ? 40 : 85;",`const MAX_NODES = window.innerWidth < 768 ? ${c(40,t,8)} : ${c(85,t,12)};`).replace("radius: Math.random() * 2.4 + 1.8",`radius: (Math.random() * 2.4 + 1.8) * ${e}`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number(Math.max(.25,i).toFixed(2))};`).replace("node.x += node.vx;","node.x += node.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("node.y += node.vy;","node.y += node.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return a==="light"&&(s=s.replace("ctx.strokeStyle = '#E6C879';","ctx.strokeStyle = '#8B6914';").replace("ctx.fillStyle = '#E6C879';","ctx.fillStyle = '#8B6914';")),s}},particleDrift:{title:"Particle Drift",source:J,supportsMode:!0,background:r=>r==="light"?p:"#030509",targets:[{selector:"#particle-canvas",role:"background"}],patch(r,{size:e,length:n,density:t,mode:i}){const a=Math.round(120*n),s=i==="light"?.22:.15;let g=r.replace("Array.from({ length: 90 })",`Array.from({ length: ${c(90,t,12)} })`).replace("Array.from({ length: 25 })",`Array.from({ length: ${c(25,t,4)} })`).replace("length: Math.random() * 100 + 50,",`length: (Math.random() * 100 + 50) * ${n},`).replace("n.y += n.vy; // Slow drift","n.y += n.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1); // Slow drift").replace("b.y -= b.speed;","b.y -= b.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if(d < 120) {",`if(d < ${a}) {`).replace("0.15 * (1 - d/120)",`${s} * (1 - d/${a})`).replace("ctx.lineWidth = 1.5;",`ctx.lineWidth = ${Number((1.5*e).toFixed(2))};`);return i==="light"&&(g=g.replaceAll("rgba(96, 165, 250,","rgba(37, 99, 235,").replaceAll("rgba(156, 163, 175,","rgba(36, 48, 68,").replace("ctx.fillStyle = dist < 180 ? '#60A5FA' : 'rgba(36, 48, 68, 0.4)';","ctx.fillStyle = dist < 180 ? '#2563EB' : 'rgba(36, 48, 68, 0.55)';")),g}},particleNetwork:{title:"Particle Network",source:K,supportsMode:!0,background:r=>r==="light"?p:"#05070d",targets:[{selector:"#particle-canvas",role:"background"}],patch(r,{size:e,length:n,density:t,mode:i}){let a=r.replace("const particleCount = 200;",`const particleCount = ${c(200,t,40)};`).replace("this.length = Math.random() * 2 + 0.5;",`this.length = (Math.random() * 2 + 0.5) * ${n};`).replace("this.z -= this.speed;","this.z -= this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const fov = 300;",`const fov = ${Math.round(300/Math.max(.4,e))};`);return i==="light"&&(a=a.replace("ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';","ctx.fillStyle = 'rgba(238, 241, 246, 0.55)';").replace("const hue = Math.random() > 0.5 ? '200, 220, 255' : '106, 157, 237';","const hue = Math.random() > 0.5 ? '36, 48, 68' : '37, 99, 235';")),a}},fluxVortex:{title:"Flux Vortex",source:Z,background:"#050505",targets:[{selector:"#webgl-canvas",role:"background"}],patch(r,{size:e,density:n}){return r.replace("const vortexCount = 9500;",`const vortexCount = ${c(9500,n,1200)};`).replace("const particlesCount = 300;",`const particlesCount = ${c(300,n,40)};`).replace("size: 0.006, // Smaller dots requested",`size: ${Number((.006*e).toFixed(4))}, // Smaller dots requested`).replace("size: 0.008,",`size: ${Number((.008*e).toFixed(4))},`)}},portalField:{title:"Portal Field",source:Q,background:"#05060a",targets:[{selector:"#webgl-container",role:"background"}],patch(r,{size:e,length:n}){return r.replace("float d1 = sdArc(st, center, 0.6, 0.02, 0.15);",`float d1 = sdArc(st, center, ${u(.6*n,3)}, ${u(.02*e,4)}, 0.15);`).replace("float d2 = sdArc(st, center, 0.65, 0.06, 0.2);",`float d2 = sdArc(st, center, ${u(.65*n,3)}, ${u(.06*e,4)}, 0.2);`)}},flowField:{title:"Flow Field",source:rr,background:"#0a0a0a",targets:[{selector:"#canvas",role:"background"}],patch(r,{size:e,length:n,density:t}){return r.replace(/<script defer src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js[^>]*><\/script>/,"").replace("const PARTICLE_COUNT = 2500;",`const PARTICLE_COUNT = ${c(2500,t,300)};`).replace("let NOISE_SCALE = 0.0025;",`let NOISE_SCALE = ${Number((.0025/n).toFixed(6))};`).replace("time += 0.0008;","time += 0.0008 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vx = Math.cos(angle) * p.speed * SPEED;","let vx = Math.cos(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vy = Math.sin(angle) * p.speed * SPEED;","let vy = Math.sin(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("ctx.lineWidth = p.size;",`ctx.lineWidth = p.size * ${Number(e.toFixed(3))};`)}},amberHalftone:{title:"Amber Halftone",source:er,supportsMode:!0,background:r=>r==="light"?p:"#0A0A0A",targets:[{selector:"#webgl-halftone",role:"background"}],patch(r,{size:e,length:n,density:t,mode:i}){const a=Number((.085/Math.max(.25,t)).toFixed(4)),s=Math.max(12,Math.ceil(2.8/a)),g=Number((9*e).toFixed(2)),x=Number((6*n).toFixed(2));let f=r.replace("const gridSize = 20;",`const gridSize = ${s};`).replace("positions.push(x * 0.15, y * 0.15, 0);",`positions.push(x * ${a}, y * ${a}, 0);`).replace("float animatedScale = scale * (sin(dist * 6.0 - time * 2.5) * 0.5 + 0.5);",`float animatedScale = scale * (sin(dist * ${u(x,2)} - time * 2.5) * 0.5 + 0.5);`).replace("gl_PointSize = animatedScale * 5.0;",`gl_PointSize = animatedScale * ${u(g,2)};`).replace("material.uniforms.time.value = clock.getElapsedTime();","material.uniforms.time.value = clock.getElapsedTime() * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return i==="light"&&(f=f.replace("renderer.setClearColor(0x0A0A0A, 1);","renderer.setClearColor(0xeef1f6, 1);").replace("color1: { value: new THREE.Color(0xFBBF24) },","color1: { value: new THREE.Color(0xB45309) },").replace("color2: { value: new THREE.Color(0xFFFFFF) }","color2: { value: new THREE.Color(0x1a1f2a) }")),f}},diagnosticsLayers:{title:"Layered Planes",source:z,supportsMode:!0,background:r=>r==="light"?p:"#020804",targets:[{selector:"#main-container article:nth-of-type(1) .flex-grow",role:"ui",width:"360px"}],focusCss:E,patch:T},diagnosticsNodes:{title:"Node Cubes",source:z,supportsMode:!0,background:r=>r==="light"?p:"#020804",targets:[{selector:"#main-container article:nth-of-type(2) .flex-grow",role:"ui",width:"360px"}],focusCss:E,patch:T},diagnosticsFlow:{title:"Flowing Mesh",source:z,supportsMode:!0,background:r=>r==="light"?p:"#020804",targets:[{selector:"#main-container article:nth-of-type(3) .flex-grow",role:"ui",width:"360px"}],focusCss:E,patch:T},signalParticles:{title:"Signal Particles",source:nr,supportsMode:!0,background:r=>r==="light"?p:"#0a0a0a",targets:[{selector:"#particle-canvas",role:"background"}],patch(r,{size:e,length:n,mode:t}){let i=r.replace("const spacing = 16;",`const spacing = ${Math.max(6,Math.round(16/Math.max(.35,n)))};`).replace("const dotRadius = 1.5;",`const dotRadius = ${Number((1.5*e).toFixed(2))};`).replace("time += 0.02;","time += 0.02 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return t==="light"&&(i=i.replace("ctx.fillStyle = '#3b82f6'; // Blue highlight","ctx.fillStyle = '#1d4ed8'; // Blue highlight").replace("ctx.fillStyle = '#8b5cf6'; // Purple highlight","ctx.fillStyle = '#5b21b6'; // Purple highlight").replace("ctx.fillStyle = `rgba(148, 163, 184, ${alpha})`;","ctx.fillStyle = `rgba(36, 48, 68, ${alpha})`;")),i}},skeuomorphicToggle:{title:"Skeuomorphic Toggle",source:tr,supportsMode:!0,defaultMode:"auto",background:r=>r==="light"?"#f8fafc":"#0b1220",targets:[{selector:"#skeuomorphic-toggle",role:"ui",width:"192px"}],focusCss:`
#skeuomorphic-toggle {
  width: 12rem !important;
  height: 4rem !important;
  margin: auto !important;
  overflow: visible !important;
  max-height: none !important;
}
`,patch(r,{mode:e}){return e!=="dark"?r:r.replace("var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px), linear-gradient(180deg, #dbeafe 0%, #93c5fd 100%)';","var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.035) 2px, rgba(255,255,255,0.035) 4px), linear-gradient(180deg, #1e3a8a 0%, #172554 100%)';").replace("var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px), linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%)';","var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.025) 2px, rgba(255,255,255,0.025) 4px), linear-gradient(180deg, #1e293b 0%, #0f172a 100%)';").replace("var ON_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 4px rgba(255,255,255,0.7), 0 0 0 6px rgba(239, 246, 255, 0.8), 0 0 25px 5px rgba(96, 165, 250, 0.4)';","var ON_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.52), inset 0 -2px 4px rgba(147,197,253,0.24), 0 0 0 6px rgba(15,23,42,0.96), 0 0 26px 5px rgba(59,130,246,0.42)';").replace("var OFF_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.12), inset 0 -2px 4px rgba(255,255,255,0.55), 0 0 0 6px rgba(241, 245, 249, 0.9), 0 0 18px 2px rgba(148, 163, 184, 0.25)';","var OFF_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.56), inset 0 -2px 4px rgba(148,163,184,0.12), 0 0 0 6px rgba(15,23,42,0.96), 0 0 18px 2px rgba(30,64,175,0.2)';").replace("var ON_BORDER = '#60a5fa';","var ON_BORDER = '#3b82f6';").replace("var OFF_BORDER = '#94a3b8';","var OFF_BORDER = '#334155';").replace("background: linear-gradient(180deg, #ffffff 0%, #f4f8ff 100%);","background: linear-gradient(180deg, #e2e8f0 0%, #94a3b8 100%);").replace("border: 1px solid #e0edfa;","border: 1px solid #64748b;")}},matrixField:{title:"Matrix Field",source:ar,background:"#000000",targets:[{selector:"#glcanvas",role:"background"}],patch(r,{size:e,length:n}){return r.replace("float intensity = 0.006;",`float intensity = ${u(.006*e*n,5)};`)}},gatewayFlow:{title:"Gateway Flow",source:ir,supportsMode:!0,background:r=>r==="light"?p:"#000000",targets:[{selector:"#flow-canvas",role:"background"}],patch(r,{size:e,density:n,mode:t}){let i=r.replace("const numPaths = 80;",`const numPaths = ${c(80,n,12)};`).replace("p.t += p.speed;","p.t += p.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 1.2;",`ctx.lineWidth = ${Number((1.2*e).toFixed(2))};`);return t==="light"&&(i=i.replace("ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';","ctx.strokeStyle = 'rgba(26, 31, 42, 0.4)';").replace("ctx.fillStyle = `rgba(255, 255, 255, 0.7)`;","ctx.fillStyle = `rgba(26, 31, 42, 0.75)`;")),i}},connectivityGraph:{title:"Connectivity Graph",source:sr,supportsMode:!0,defaultMode:"light",background:r=>r==="light"?"#c4d9ef":"#0a1220",targets:[{selector:"#networkCanvas",role:"background"}],patch(r,{size:e,length:n,density:t,mode:i}){let a=r.replace("const particleCount = window.innerWidth < 768 ? 150 : 400;",`const particleCount = window.innerWidth < 768 ? ${c(150,t,30)} : ${c(400,t,60)};`).replace("this.maxLength = 20 + Math.random() * 180;",`this.maxLength = (20 + Math.random() * 180) * ${n};`).replace("this.distance += this.speed;","this.distance += this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5 + (distRatio * 2);",`ctx.lineWidth = (0.5 + (distRatio * 2)) * ${e};`);return i==="dark"&&(a=a.replace("const lightness = 15 + (distRatio * 35);","const lightness = 58 + (distRatio * 28);").replace("const tailColor = `hsla(${hue}, 90%, ${Math.max(5, lightness - 15)}%, ${this.alpha * 0.05})`;","const tailColor = `hsla(${hue}, 90%, ${Math.max(40, lightness - 15)}%, ${this.alpha * 0.08})`;")),a}},interfaceLines:{title:"Interface Lines",source:or,supportsMode:!0,background:r=>r==="light"?p:"#050505",targets:[{selector:"#bg-canvas",role:"background"}],patch(r,{size:e,length:n,density:t,mode:i}){const a=Math.round(120*n);let s=r.replace("const numParticles = window.innerWidth < 640 ? 30 : 70;",`const numParticles = window.innerWidth < 640 ? ${c(30,t,8)} : ${c(70,t,12)};`).replace("p.x += p.vx;","p.x += p.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("p.y += p.vy;","p.y += p.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if (dist < 120)",`if (dist < ${a})`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number((1*e).toFixed(2))};`);return i==="light"?s=s.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(26, 31, 42, \${0.28 + (1 - dist / ${a}) * 0.42})\`;`).replace("ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';","ctx.fillStyle = 'rgba(26, 31, 42, 0.85)';"):s=s.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(255, 255, 255, \${0.28 + (1 - dist / ${a}) * 0.42})\`;`),s}},wireframeForms:{title:"Wireframe Forms",source:lr,supportsMode:!0,background:r=>r==="light"?p:"#050505",targets:[{selector:"main",role:"ui",width:"1040px"}],focusCss:`
main {
  display: flex !important;
  flex-direction: row !important;
  flex-wrap: wrap !important;
  align-items: center !important;
  justify-content: center !important;
  gap: clamp(1rem, 3vw, 2.5rem) !important;
  height: auto !important;
  min-height: 0 !important;
  padding: 1.5rem !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  grid-template-columns: none !important;
}
main > .absolute { display: none !important; }
main > .group {
  height: auto !important;
  min-height: 0 !important;
  padding: 0 !important;
  overflow: visible !important;
  background: transparent !important;
  flex: 0 0 auto !important;
  width: min(72vw, 480px) !important;
}
main > .group:not([data-wireframe-selected]) { display: none !important; }
main > .group > :not([data-wireframe-visual]) { display: none !important; }
main > .group > [data-wireframe-visual] {
  padding: 0 !important;
  flex-grow: 0 !important;
  width: 100% !important;
  aspect-ratio: 1 !important;
}
main > .group > [data-wireframe-visual] > :not(canvas) { display: none !important; }
#canvas1, #canvas2, #canvas3 {
  width: 100% !important;
  max-width: none !important;
  height: 100% !important;
  opacity: 1 !important;
  mix-blend-mode: normal !important;
}
`,patch(r,{variant:e,size:n,length:t,mode:i}){const a=gr(e),s={cube:"<!-- Section 01: Hypercube -->",cylinders:"<!-- Section 02: Logic Cylinders -->",sphere:"<!-- Section 03: Esoteric Sphere -->"}[a];let g=r.replace(`${s}
        <div class="group`,`${s}
        <div data-wireframe-selected="${a}" class="group`).replace("this.angleY += 0.005;","this.angleY += 0.005 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("this.angleX += 0.002;","this.angleX += 0.002 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const s = 80;",`const s = ${Math.round(80*t)};`).replace("const r = 70;",`const r = ${Math.round(70*t)};`).replace("const s = 50; ",`const s = ${Math.round(50*t)}; `).replace("this.ctx.lineWidth = 0.8;",`this.ctx.lineWidth = ${Number((.8*n).toFixed(2))};`);return i==="light"&&(g=g.replace("this.ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.4})`;","this.ctx.strokeStyle = `rgba(26, 31, 42, ${alpha * 0.45})`;").replace("this.ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;","this.ctx.fillStyle = `rgba(26, 31, 42, ${alpha})`;")),g}},defenseLines:{title:"Defense Lines",source:cr,supportsMode:!0,background:r=>r==="light"?"#f4ecec":"#120303",targets:[{selector:"#bg-canvas",role:"background"}],patch(r,{size:e,length:n,density:t,mode:i}){let a=r.replace("const particleCount = window.innerWidth < 768 ? 40 : 100;",`const particleCount = window.innerWidth < 768 ? ${c(40,t,8)} : ${c(100,t,16)};`).replace("baseLength: Math.random() * 80 + 20,",`baseLength: (Math.random() * 80 + 20) * ${n},`).replace("p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5);","p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5) * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5;",`ctx.lineWidth = ${Number((.5*e).toFixed(2))};`);return i==="light"&&(a=a.replaceAll("rgba(220, 38, 38, 0)","rgba(153, 27, 27, 0)").replace("grad.addColorStop(0.5, `rgba(255, ${38 + brightness}, ${38 + brightness}, ${currentOpacity})`);","grad.addColorStop(0.5, `rgba(185, ${20 + brightness * 0.55}, ${20 + brightness * 0.55}, ${currentOpacity})`);")),a}},overrideGrid:{title:"Override Grid",source:dr,supportsMode:!0,background:r=>r==="light"?p:"#050505",targets:[{selector:"#grid-canvas",role:"background"}],patch(r,{size:e,gap:n,mode:t}){const i=Math.max(8,Math.round(e)),a=Math.max(0,Math.round(n));let s=r.replace("const blockSize = 48;",`const blockSize = ${i};`).replace("const blockGap = 2;",`const blockGap = ${a};`).replace("time += 0.04;","time += 0.04 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return t==="light"&&(s=s.replace("ctx.fillStyle = `rgba(249, 115, 22, ${alpha})`;","ctx.fillStyle = `rgba(194, 65, 12, ${alpha * 1.35})`;")),s}},topoField:{title:"Topo Field",source:pr,supportsMode:!0,background:r=>r==="light"?p:"#000000",targets:[{selector:"#topo-canvas",role:"background"}],patch(r,{length:e,density:n,mode:t}){let i=r.replace("float noiseScale = 1.4;",`float noiseScale = ${u(1.4*e,3)};`).replace("float numBands = 10.0;",`float numBands = ${u(10*n,2)};`);return t==="light"&&(i=i.replace("gridLines = clamp(gridLines, 0.0, 1.0) * 0.12;","gridLines = clamp(gridLines, 0.0, 1.0) * 0.55;").replace("float topoLines = smoothstep(0.02, 0.00, triangleWave) * 0.45;","float topoLines = smoothstep(0.03, 0.00, triangleWave) * 0.95;").replace(`vec3 color = vec3(0.0);
                    color += vec3(1.0) * gridLines;
                    color += vec3(1.0) * topoLines;`,`vec3 paper = vec3(0.933, 0.945, 0.965);
                    vec3 ink = vec3(0.12, 0.14, 0.18);
                    float lines = clamp(gridLines + topoLines, 0.0, 1.0);
                    vec3 color = mix(paper, ink, lines);`)),i}}};function fr(r,e){const n=e.mode,t=D(r.background,n),i=JSON.stringify(r.targets).replace(/</g,"\\u003c"),a=JSON.stringify({mode:n,speed:e.speed,size:e.size,gap:e.gap,length:e.length,density:e.density,strokeWidth:e.strokeWidth,opacity:e.opacity}).replace(/</g,"\\u003c"),s=r.patch?r.patch(r.source,{variant:e.variant,size:e.size,gap:e.gap,length:e.length,density:e.density,strokeWidth:e.strokeWidth,mode:n}):r.source,g=`<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${t} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; }
[data-threeui-role="ui"] { position: relative !important; z-index: 1 !important; width: min(calc(100% - 32px), var(--threeui-target-width, 1040px)) !important; max-width: none !important; max-height: calc(100% - 32px) !important; margin: auto !important; overflow: auto !important; opacity: 1 !important; transform: none !important; filter: none !important; flex: none !important; box-sizing: border-box !important; }
${r.focusCss??""}
</style>`,x=`<script data-threeui-controls>
(function () {
  var controls = ${a};
  window.__SF_CONTROLS = controls;
  var origin = performance.now();
  var virtual = 0;
  var last = origin;
  var performanceNow = performance.now.bind(performance);
  var dateNow = Date.now.bind(Date);
  var dateOrigin = dateNow();
  performance.now = function () {
    var real = performanceNow();
    virtual += (real - last) * (controls.speed || 1);
    last = real;
    return origin + virtual;
  };
  Date.now = function () {
    return dateOrigin + (performance.now() - origin);
  };
  var raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = function (callback) {
    return raf(function () {
      callback(performance.now());
    });
  };
  function applyVisual() {
    var opacity = controls.opacity == null ? 1 : controls.opacity;
    var size = controls.size == null ? 1 : controls.size;
    Array.prototype.forEach.call(document.querySelectorAll('[data-threeui-role]'), function (element) {
      element.style.opacity = String(opacity);
      if (element.getAttribute('data-threeui-role') === 'ui') {
        element.style.transform = 'scale(' + size + ')';
        element.style.transformOrigin = 'center center';
      }
    });
  }
  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'threeui-controls') return;
    var next = event.data.controls || {};
    Object.keys(next).forEach(function (key) { controls[key] = next[key]; });
    applyVisual();
  });
  window.__SF_APPLY_CONTROLS = applyVisual;
})();
<\/script>`,f=`<script data-threeui-focus>
(function () {
  var isolated = false;
  function isolate() {
    if (isolated) return;
    var specs = ${i};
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
    if (window.__SF_APPLY_CONTROLS) window.__SF_APPLY_CONTROLS();
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
  }
  function scheduleIsolation() { setTimeout(isolate, 100); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleIsolation, { once: true });
  else scheduleIsolation();
  window.addEventListener('load', isolate, { once: true });
})();
<\/script>`;return s.replace(/<head([^>]*)>/i,`<head$1>${x}${g}`).replace(/<\/body>/i,`${f}</body>`)}function H({definition:r,variant:e="cube",mode:n,speed:t=d.speed,size:i=d.size,gap:a=d.gap,length:s=d.length,density:g=d.density,strokeWidth:x=d.strokeWidth,opacity:f=d.opacity,hue:N=d.hue,saturation:G=d.saturation,brightness:W=d.brightness,className:Y,style:$}){const _=b.useRef(null),C=n??r.defaultMode??d.mode,U=ur(C==="auto"),m=C==="auto"?U:hr(C,d.mode),q=D(r.background,m),A=h(t,0,3),v=h(i,.05,200),w=h(a,0,64),y=h(s,.35,2.5),k=h(g,.25,2.5),S=h(x,.25,8),j=h(f,.05,1),F=h(N,-180,180),L=h(G,0,2),P=h(W,.35,1.65),R=b.useMemo(()=>fr(r,{variant:e,mode:m,speed:d.speed,size:v,gap:w,length:y,density:k,strokeWidth:S,opacity:d.opacity}),[r,m,k,w,y,v,S,e]);b.useEffect(()=>{const I=_.current?.contentWindow;I&&I.postMessage({type:"threeui-controls",controls:{mode:m,speed:A,size:v,gap:w,length:y,density:k,strokeWidth:S,opacity:j}},"*")},[m,k,w,y,j,v,A,S,R]);const X=F===0&&L===1&&P===1?void 0:`hue-rotate(${F}deg) saturate(${L}) brightness(${P})`;return M.jsx("iframe",{ref:_,className:Y,title:r.title,srcDoc:R,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:q,filter:X,...$}})}function l(r){return function(n){return M.jsx(H,{...n,definition:r})}}const br=l(o.constellationField),vr=l(o.particleDrift),wr=l(o.particleNetwork),yr=l(o.fluxVortex),kr=l(o.portalField),Sr=l(o.flowField),Cr=l(o.amberHalftone),B={layers:o.diagnosticsLayers,nodes:o.diagnosticsNodes,flow:o.diagnosticsFlow},xr={...d,variant:"layers"};function zr({variant:r=xr.variant,...e}){const n=B[r]??B.layers;return M.jsx(H,{...e,definition:n})}const Er=l(o.signalParticles),Tr=l(o.skeuomorphicToggle),Mr=l(o.matrixField),_r=l(o.gatewayFlow),Ar=l(o.connectivityGraph),jr=l(o.interfaceLines),Fr=l(o.wireframeForms),Lr=l(o.defenseLines),Pr=l(o.overrideGrid),Rr=l(o.topoField);export{Cr as AmberHalftone,Ar as ConnectivityGraph,br as ConstellationField,xr as DIAGNOSTICS_PANEL_DEFAULTS,Lr as DefenseLines,zr as DiagnosticsPanel,Sr as FlowField,yr as FluxVortex,_r as GatewayFlow,jr as InterfaceLines,Mr as MatrixField,d as NEUFORM_BATCH_DEFAULTS,Pr as OverrideGrid,vr as ParticleDrift,wr as ParticleNetwork,kr as PortalField,Er as SignalParticles,Tr as SkeuomorphicToggle,Rr as TopoField,Fr as WireframeForms};
