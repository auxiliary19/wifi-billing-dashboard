import{r as t,j as L}from"./index-CSieyLX5.js";const R=`<!doctype html>\r
<html lang="en" data-theme="dark" data-theme-mode="system">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<title>Brand orbs — Thinking orbs for twenty-three marks</title>\r
<meta name="description" content="A macOS-style specimen library for twenty-three animated brand orbs.">\r
<script>\r
  (() => {\r
    let mode = "system";\r
    try { mode = localStorage.getItem("brand-orbs-theme-mode") || "system"; } catch (_) {}\r
    if (!/^(system|light|dark)$/.test(mode)) mode = "system";\r
    document.documentElement.dataset.themeMode = mode;\r
    document.documentElement.dataset.theme = mode === "system"\r
      ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")\r
      : mode;\r
  })();\r
<\/script>\r
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230A0B0D'/%3E%3Cg fill='%23ECE9E0'%3E%3Ccircle cx='16' cy='7' r='1.5'/%3E%3Ccircle cx='24' cy='16' r='1.5'/%3E%3Ccircle cx='16' cy='25' r='1.5'/%3E%3Ccircle cx='8' cy='16' r='1.5'/%3E%3C/g%3E%3C/svg%3E">\r
<link rel="preconnect" href="https://fonts.googleapis.com">\r
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&amp;display=swap" rel="stylesheet">\r
<style>\r
  :root{\r
    --page:#DAD7CC;\r
    --wall:#E4E1D7;\r
    --surface:#ECE9E0;\r
    --text:#131110;\r
    --muted:#57544A;\r
    --faint:#8B877A;\r
    --stroke:#232320;\r
    --line-1:rgba(35,35,32,.085);\r
    --line-2:rgba(35,35,32,.17);\r
    --line-3:rgba(35,35,32,.30);\r
    --tint:rgba(35,35,32,.035);\r
    --hover:rgba(35,35,32,.055);\r
    --card:rgba(35,35,32,.032);\r
    --pill-fill:#F7F4EC;\r
    --pill-stroke:rgba(35,35,32,.16);\r
    --pill-fg:#171613;\r
    --pill-inner:rgba(35,35,32,.025);\r
    --shimmer-base:rgba(19,17,16,.46);\r
    --shimmer-highlight:#131110;\r
    --orb-filter:invert(1) hue-rotate(180deg) contrast(1.04) saturate(.92);\r
    --app-icon-a:#F7F4EC;\r
    --app-icon-b:#DAD5C9;\r
    --app-icon-ink:#171613;\r
    --glass:rgba(236,233,224,.92);\r
    --mode-track:rgba(35,35,32,.055);\r
    --mode-active:#0B0B0A;\r
    --mode-active-fg:#ECE9E0;\r
    --elev:0 1px 2px rgba(35,35,32,.05),\r
           0 8px 18px -4px rgba(35,35,32,.08),\r
           0 24px 48px -12px rgba(35,35,32,.12),\r
           0 56px 104px -28px rgba(35,35,32,.20);\r
    --shimmer-band:400%;\r
    --shimmer-dur:2s;\r
    --shimmer-ease:linear;\r
    color-scheme:light;\r
  }\r
  :root[data-theme="dark"]{\r
    --page:#050608;\r
    --wall:#0A0B0D;\r
    --surface:#101113;\r
    --text:#F7F8F8;\r
    --muted:#8A8F98;\r
    --faint:#62666D;\r
    --stroke:rgba(255,255,255,.44);\r
    --line-1:rgba(255,255,255,.035);\r
    --line-2:rgba(255,255,255,.075);\r
    --line-3:rgba(255,255,255,.13);\r
    --tint:rgba(255,255,255,.026);\r
    --hover:rgba(255,255,255,.045);\r
    --card:rgba(255,255,255,.024);\r
    --pill-fill:rgba(5,6,8,.72);\r
    --pill-stroke:rgba(255,255,255,.08);\r
    --pill-fg:#F8F8F8;\r
    --pill-inner:rgba(255,255,255,.012);\r
    --shimmer-base:rgba(251,251,251,.5);\r
    --shimmer-highlight:#FFF;\r
    --orb-filter:none;\r
    --app-icon-a:#161616;\r
    --app-icon-b:#0B0B0B;\r
    --app-icon-ink:#E8E8E8;\r
    --glass:rgba(10,11,12,.92);\r
    --mode-track:rgba(255,255,255,.045);\r
    --mode-active:#EDEEF0;\r
    --mode-active-fg:#0A0B0D;\r
    --elev:0 1px 2px rgba(0,0,0,.55),\r
           0 8px 18px -4px rgba(0,0,0,.60),\r
           0 24px 48px -12px rgba(0,0,0,.68),\r
           0 56px 104px -28px rgba(0,0,0,.80);\r
    color-scheme:dark;\r
  }\r
  *{margin:0;padding:0;box-sizing:border-box}\r
  html{background:var(--page);scroll-behavior:smooth}\r
  body{\r
    font-family:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;\r
    color:var(--text);\r
    background:var(--page);\r
    -webkit-font-smoothing:antialiased;\r
    min-height:100vh;\r
    transition:background .45s ease,color .45s ease;\r
  }\r
  button{font:inherit;color:inherit}\r
  button:focus-visible,a:focus-visible{outline:2px solid var(--stroke);outline-offset:3px}\r
  .menubar{\r
    position:fixed;inset:0 0 auto;z-index:20;height:28px;\r
    display:flex;align-items:center;gap:17px;padding:0 14px;\r
    background:var(--glass);border-bottom:.5px solid var(--line-2);\r
    -webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);\r
    font-size:11px;letter-spacing:.085em;color:var(--muted);\r
    transition:background .45s ease,border-color .45s ease;\r
  }\r
  .menu-mark{width:11px;height:11px;border-radius:3px 3px 3px 1px;background:var(--text);transform:rotate(-8deg);flex:none}\r
  .menu-app{color:var(--text);font-weight:700;letter-spacing:.12em}\r
  .menu-spacer{margin-left:auto}\r
  .menu-right{display:flex;align-items:center;gap:10px;min-width:0;flex:none}\r
  .menu-status{display:flex;align-items:center;gap:13px}\r
  .menu-status svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}\r
  .menu-clock{color:var(--text);font-variant-numeric:tabular-nums;white-space:nowrap}\r
  .github-stats{\r
    height:25px;padding:0 7px;display:flex;align-items:center;gap:6px;flex:none;\r
    border:.5px solid var(--line-2);border-radius:5px;background:var(--mode-track);\r
    color:var(--muted);text-decoration:none;font-variant-numeric:tabular-nums;\r
    transition:background .2s ease,color .2s ease,border-color .2s ease;\r
  }\r
  .github-stats:hover{background:var(--hover);border-color:var(--line-3);color:var(--text)}\r
  .github-stats:active{transform:translateY(1px)}\r
  .github-mark{width:14px;height:14px;fill:currentColor;flex:none}\r
  .github-star{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linejoin:round;flex:none}\r
  .theme-switcher{\r
    display:grid;grid-template-columns:repeat(3,22px);gap:2px;padding:2px;\r
    border:.5px solid var(--line-2);border-radius:5px;background:var(--mode-track);flex:none;\r
  }\r
  .theme-option{\r
    width:22px;height:20px;padding:0;border:0;border-radius:3px;background:transparent;\r
    display:grid;place-items:center;color:var(--muted);cursor:pointer;\r
    transition:background .2s ease,color .2s ease,transform .12s ease;\r
  }\r
  .theme-option svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round}\r
  .theme-option .system-half{fill:currentColor;stroke:none}\r
  .theme-option:hover{color:var(--text);background:var(--hover)}\r
  .theme-option[aria-pressed="true"]{background:var(--mode-active);color:var(--mode-active-fg)}\r
  .theme-option:active{transform:translateY(1px)}\r
  .workspace{padding:68px 20px 46px}\r
  .app-window{\r
    width:min(100%,960px);margin:0 auto;background:var(--surface);\r
    border:.5px solid var(--line-3);border-radius:10px;overflow:hidden;\r
    box-shadow:var(--elev);\r
    transition:background .45s ease,border-color .45s ease,box-shadow .45s ease;\r
  }\r
  .window-bar{\r
    height:38px;display:flex;align-items:center;gap:12px;padding:0 11px;\r
    border-bottom:.5px solid var(--line-2);background:var(--surface);\r
    transition:background .45s ease,border-color .45s ease;\r
  }\r
  .traffic-lights{display:flex;gap:6px;flex:none}\r
  .traffic-light{width:9px;height:9px;border-radius:50%;border:.5px solid var(--stroke);opacity:.55}\r
  .window-title{font-size:11px;letter-spacing:.13em;color:var(--muted);white-space:nowrap}\r
  .window-toolbar{\r
    min-height:39px;display:flex;align-items:center;gap:11px;padding:0 14px;\r
    border-bottom:.5px solid var(--line-1);background:var(--tint);color:var(--faint);\r
    font-size:11px;letter-spacing:.12em;\r
  }\r
  .toolbar-nav{display:flex;gap:9px;color:var(--muted)}\r
  .toolbar-nav svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}\r
  .toolbar-divider{width:.5px;height:15px;background:var(--line-2)}\r
  .toolbar-path{display:flex;align-items:center;gap:7px;color:var(--muted)}\r
  .toolbar-path svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linejoin:round}\r
  .toolbar-meta{margin-left:auto;white-space:nowrap}\r
  .window-content{padding:50px 48px 58px}\r
  .hero{display:flex;align-items:center;gap:22px;padding:2px 0 6px}\r
  .hero-copy{min-width:0}\r
  .eyebrow{display:block;margin-bottom:9px;font-size:11px;letter-spacing:.16em;color:var(--faint)}\r
  h1{font-size:25px;font-weight:600;letter-spacing:-.045em;line-height:1.1}\r
  .sub{margin-top:9px;max-width:690px;font-size:11px;line-height:1.8;color:var(--muted);text-wrap:pretty}\r
  .sub a{color:var(--text);text-decoration:none;border-bottom:.5px solid var(--line-3)}\r
  .sub a:hover{border-color:var(--text)}\r
  /* ---------- header ---------- */\r
  .app-icon{\r
    position:relative;width:58px;height:58px;border-radius:15px;flex:none;\r
    background:linear-gradient(180deg,var(--app-icon-a),var(--app-icon-b));\r
    box-shadow:inset 0 0 0 .5px var(--line-2),inset 0 1px 0 rgba(255,255,255,.09),0 12px 28px rgba(0,0,0,.14);\r
    display:flex;align-items:center;justify-content:center;\r
    transition:background .45s ease,box-shadow .45s ease;\r
  }\r
  .app-icon g{fill:var(--app-icon-ink);transition:fill .45s ease}\r
  .app-icon::after{\r
    content:"";position:absolute;inset:-20px;border-radius:50%;\r
    background:radial-gradient(closest-side,rgba(255,255,255,.05),transparent 72%);\r
    pointer-events:none;\r
  }\r
  /* ---------- grid ---------- */\r
  .grid{\r
    margin-top:36px;\r
    display:grid;grid-template-columns:repeat(2,minmax(0,412px));gap:12px;\r
    width:100%;\r
  }\r
  .card{\r
    position:relative;height:294px;border:.5px solid var(--line-1);border-radius:7px;background:var(--card);\r
    display:flex;align-items:center;justify-content:center;\r
    overflow:hidden;transition:background .2s ease,border-color .2s ease;\r
  }\r
  .card:hover{background:var(--hover);border-color:var(--line-2)}\r
  .brand-tag{\r
    position:absolute;top:17px;left:18px;\r
    display:flex;align-items:center;gap:8px;\r
    color:var(--muted);\r
  }\r
  .brand-tag svg{width:14px;height:14px;fill:currentColor;opacity:.9}\r
  .brand-tag span{font-size:11px;font-weight:500;letter-spacing:.12em;text-transform:uppercase}\r
  .concept{\r
    position:absolute;bottom:16px;right:18px;\r
    font-size:11px;color:var(--faint);letter-spacing:.09em;text-transform:uppercase;\r
  }\r
  .section-label{\r
    margin-top:48px;padding-top:17px;border-top:.5px solid var(--line-1);\r
    font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--faint);\r
  }\r
  .section-label+.grid{margin-top:14px}\r
  /* ---------- pills ---------- */\r
  .pill{\r
    display:inline-flex;align-items:center;gap:12px;\r
    min-width:270px;height:74px;padding:0 32px 0 9px;\r
    border-radius:999px;background:var(--pill-fill);\r
    box-shadow:inset 0 0 0 1px var(--pill-stroke),inset 0 0 50px 0 var(--pill-inner);\r
    color:var(--pill-fg);font-size:18px;line-height:24px;\r
    cursor:default;white-space:nowrap;\r
    transition:background .45s ease,box-shadow .45s ease,color .45s ease;\r
  }\r
  .pill canvas{width:56px;height:56px;display:block;filter:var(--orb-filter);transition:filter .45s ease}\r
  .minis{\r
    margin-top:46px;padding-top:24px;border-top:.5px solid var(--line-1);\r
    display:flex;flex-wrap:wrap;justify-content:flex-start;gap:8px;\r
  }\r
  .pill.mini{\r
    min-width:0;height:36px;padding:0 14px 0 8px;gap:8px;\r
    font-size:12px;line-height:14px;\r
  }\r
  .pill.mini canvas{width:20px;height:20px}\r
  footer{\r
    margin-top:42px;padding-top:18px;border-top:.5px solid var(--line-1);\r
    font-size:11px;color:var(--faint);text-align:left;line-height:1.8;letter-spacing:.07em;\r
  }\r
  footer a{color:var(--muted);text-decoration:none;border-bottom:.5px solid var(--line-2)}\r
  footer a:hover{color:var(--text);border-color:var(--text)}\r
  /* label shimmer — a highlight band sweeps the text, as on the reference */\r
  .t-shimmer{position:relative;display:inline-block;color:var(--shimmer-base)}\r
  .t-shimmer::before{\r
    content:attr(data-text);\r
    position:absolute;inset:0;pointer-events:none;\r
    background-image:linear-gradient(90deg,transparent 0%,transparent 40%,var(--shimmer-highlight) 50%,transparent 60%,transparent 100%);\r
    background-size:var(--shimmer-band) 100%;\r
    background-repeat:no-repeat;\r
    -webkit-background-clip:text;background-clip:text;\r
    color:transparent;-webkit-text-fill-color:transparent;\r
    animation:t-shimmer var(--shimmer-dur) var(--shimmer-ease) infinite;\r
  }\r
  @keyframes t-shimmer{0%{background-position:100% 0}to{background-position:0% 0}}\r
  @media (prefers-reduced-motion:reduce){.t-shimmer::before{animation:none!important}}\r
\r
  /* zoom / debug mode */\r
  body.zoom-mode>*:not(.zoom-stage){display:none}\r
  .zoom-stage{display:flex;align-items:center;justify-content:center;min-height:100vh}\r
  @media (max-width:900px){\r
    .grid{grid-template-columns:minmax(0,1fr)}\r
    .window-content{padding:38px 28px 44px}\r
  }\r
  @media (max-width:760px){\r
    .menu-item{display:none}\r
  }\r
  @media (max-width:650px){\r
    .menu-clock{display:none}\r
  }\r
  @media (max-width:520px){\r
    .menubar{gap:10px}\r
    .menu-status{display:none}\r
    .workspace{padding:46px 0 0}\r
    .app-window{border-left:0;border-right:0;border-bottom:0;border-radius:0}\r
    .window-title{display:none}\r
    .window-toolbar{padding:0 12px}\r
    .toolbar-meta{display:none}\r
    .window-content{padding:34px 16px 40px}\r
    .hero{align-items:flex-start;gap:16px}\r
    .app-icon{width:50px;height:50px;border-radius:13px}\r
    .app-icon svg{width:29px;height:29px}\r
    h1{font-size:22px}\r
    .sub{font-size:11px;line-height:1.7}\r
    .card{height:280px}\r
  }\r
  @media (prefers-reduced-motion:reduce){\r
    html{scroll-behavior:auto}\r
    *{transition-duration:.01ms!important}\r
  }\r
</style>\r
</head>\r
<body>\r
\r
  <nav class="menubar" aria-label="Application menu">\r
    <span class="menu-mark" aria-hidden="true"></span>\r
    <span class="menu-app">BRAND ORBS</span>\r
    <span class="menu-item">FILE</span>\r
    <span class="menu-item">EDIT</span>\r
    <span class="menu-item">VIEW</span>\r
    <span class="menu-item">WINDOW</span>\r
    <span class="menu-spacer"></span>\r
    <span class="menu-right">\r
      <span class="menu-status">\r
        <svg viewBox="0 0 24 24" aria-label="Wi-Fi"><path d="M2.5 8.5a15 15 0 0 1 19 0M5.5 12a10.5 10.5 0 0 1 13 0M8.5 15.4a6 6 0 0 1 7 0"/><circle cx="12" cy="19" r="1.1" fill="currentColor" stroke="none"/></svg>\r
        <svg viewBox="0 0 34 24" aria-label="Battery"><rect x="1.5" y="7" width="26" height="10" rx="3"/><path d="M30 11v2"/><rect x="4" y="9.4" width="16" height="5.2" rx="1.6" fill="currentColor" stroke="none"/></svg>\r
        <time class="menu-clock" id="menu-clock"></time>\r
      </span>\r
      <a class="github-stats" id="github-stats-link" href="https://github.com/Jakubantalik/thinking-orbs" target="_blank" rel="noopener noreferrer" aria-label="Thinking Orbs on GitHub, 2,210 stars">\r
        <svg class="github-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>\r
        <svg class="github-star" viewBox="0 0 20 20" aria-hidden="true"><path d="m10 2.6 2.17 4.4 4.86.71-3.52 3.43.83 4.84L10 13.7l-4.34 2.28.83-4.84-3.52-3.43L7.83 7z"/></svg>\r
        <span id="github-stars">2,210</span>\r
      </a>\r
      <span class="theme-switcher" role="group" aria-label="Appearance">\r
        <button class="theme-option" type="button" data-theme-mode="system" aria-label="Use system appearance" aria-pressed="true" title="System">\r
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6.4"/><path class="system-half" d="M10 3.6a6.4 6.4 0 0 0 0 12.8z"/></svg>\r
        </button>\r
        <button class="theme-option" type="button" data-theme-mode="light" aria-label="Use light appearance" aria-pressed="false" title="Light">\r
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="2.8"/><path d="M10 2.4v1.4M10 16.2v1.4M2.4 10h1.4M16.2 10h1.4M4.62 4.62l1 1M14.38 14.38l1 1M15.38 4.62l-1 1M5.62 14.38l-1 1"/></svg>\r
        </button>\r
        <button class="theme-option" type="button" data-theme-mode="dark" aria-label="Use dark appearance" aria-pressed="false" title="Dark">\r
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M15.8 12.4A6.5 6.5 0 0 1 7.6 4.2 6.5 6.5 0 1 0 15.8 12.4Z"/></svg>\r
        </button>\r
      </span>\r
    </span>\r
  </nav>\r
\r
  <main class="workspace">\r
    <section class="app-window" aria-labelledby="page-title">\r
      <header class="window-bar">\r
        <span class="traffic-lights" aria-hidden="true">\r
          <span class="traffic-light"></span><span class="traffic-light"></span><span class="traffic-light"></span>\r
        </span>\r
        <span class="window-title">BRAND ORBS — SPECIMEN LIBRARY</span>\r
      </header>\r
      <div class="window-toolbar" aria-hidden="true">\r
        <span class="toolbar-nav">\r
          <svg viewBox="0 0 24 24"><path d="m14 5-7 7 7 7"/></svg>\r
          <svg viewBox="0 0 24 24" style="opacity:.35"><path d="m10 5 7 7-7 7"/></svg>\r
        </span>\r
        <span class="toolbar-divider"></span>\r
        <span class="toolbar-path">\r
          <svg viewBox="0 0 24 24"><path d="M3 6.5h7l2-2h3l2 2h4v12H3z"/></svg>\r
          LIBRARY / BRAND ORBS\r
        </span>\r
        <span class="toolbar-meta">ANIMATED SPECIMENS</span>\r
      </div>\r
      <div class="window-content">\r
\r
  <header class="hero">\r
\r
  <div class="app-icon" aria-hidden="true">\r
    <svg width="34" height="34" viewBox="0 0 34 34">\r
      <g fill="#e8e8e8">\r
        <circle cx="17" cy="5.5" r="1.15"/><circle cx="22.75" cy="7.04" r="1.15"/>\r
        <circle cx="26.96" cy="11.25" r="1.15"/><circle cx="28.5" cy="17" r="1.15"/>\r
        <circle cx="26.96" cy="22.75" r="1.15"/><circle cx="22.75" cy="26.96" r="1.15"/>\r
        <circle cx="17" cy="28.5" r="1.15"/><circle cx="11.25" cy="26.96" r="1.15"/>\r
        <circle cx="7.04" cy="22.75" r="1.15"/><circle cx="5.5" cy="17" r="1.15"/>\r
        <circle cx="7.04" cy="11.25" r="1.15"/><circle cx="11.25" cy="7.04" r="1.15"/>\r
      </g>\r
    </svg>\r
  </div>\r
\r
    <div class="hero-copy">\r
      <span class="eyebrow">SPECIMEN ARCHIVE / 01</span>\r
      <h1 id="page-title">Brand orbs</h1>\r
      <p class="sub">One orb language, twenty-three marks — each as an orb and as a book — inspired by <a href="https://orbs.jakubantalik.com/" target="_blank" rel="noopener">Thinking&nbsp;orbs</a></p>\r
    </div>\r
  </header>\r
\r
  <div class="grid">\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg>\r
        <span>Claude Code</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="claude" data-size="56"></canvas><span class="t-shimmer" data-text="Thinking&hellip;">Thinking&hellip;</span></div>\r
      <div class="concept">spark burst</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></svg>\r
        <span>OpenAI</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="openai" data-size="56"></canvas><span class="t-shimmer" data-text="Reasoning&hellip;">Reasoning&hellip;</span></div>\r
      <div class="concept">bloom</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="8.2"/><path d="M9 8.7 12.3 12 9 15.3"/><path d="M13.7 15.3h3.5"/></svg>\r
        <span>Codex</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="codex" data-size="56"></canvas><span class="t-shimmer" data-text="Coding&hellip;">Coding&hellip;</span></div>\r
      <div class="concept">prompt blob</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23"/></svg>\r
        <span>Cursor</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="cursor" data-size="56"></canvas><span class="t-shimmer" data-text="Tab, tab, tab&hellip;">Tab, tab, tab&hellip;</span></div>\r
      <div class="concept">the cursor</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"/></svg>\r
        <span>Gemini</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="gemini" data-size="56"></canvas><span class="t-shimmer" data-text="Dreaming&hellip;">Dreaming&hellip;</span></div>\r
      <div class="concept">twinkle</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></svg>\r
        <span>Figma</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="figma" data-size="56"></canvas><span class="t-shimmer" data-text="Designing&hellip;">Designing&hellip;</span></div>\r
      <div class="concept">swatch morph</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"/></svg>\r
        <span>Framer</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="framer" data-size="56"></canvas><span class="t-shimmer" data-text="Publishing&hellip;">Publishing&hellip;</span></div>\r
      <div class="concept">the f</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.3"><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="10.6" ry="4.05"/><ellipse cx="12" cy="12" rx="10.6" ry="4.05" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10.6" ry="4.05" transform="rotate(120 12 12)"/></svg>\r
        <span>React</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="react" data-size="56"></canvas><span class="t-shimmer" data-text="Rendering&hellip;">Rendering&hellip;</span></div>\r
      <div class="concept">the atom</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M13.543 3.41c4.114 2.47 6.545 7.162 5.549 11.131-.024.093-.05.181-.076.272l.002.001c2.062 2.538 1.5 5.258 1.236 4.745-1.072-2.086-3.066-1.568-4.088-1.043a6.803 6.803 0 0 1-.281.158l-.02.012-.002.002c-2.115 1.123-4.957 1.205-7.812-.022a12.568 12.568 0 0 1-5.64-4.838c.649.48 1.35.902 2.097 1.252 3.019 1.414 6.051 1.311 8.197-.002C9.651 12.73 7.101 9.67 5.146 7.191a10.628 10.628 0 0 1-1.005-1.384c2.34 2.142 6.038 4.83 7.365 5.576C8.69 8.408 6.208 4.743 6.324 4.86c4.436 4.47 8.528 6.996 8.528 6.996.154.085.27.154.36.213.085-.215.16-.437.224-.668.708-2.588-.09-5.548-1.893-7.992z"/></svg>\r
        <span>Swift</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="swift" data-size="56"></canvas><span class="t-shimmer" data-text="Building&hellip;">Building&hellip;</span></div>\r
      <div class="concept">the bird</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 44 44" style="fill:none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M14 12H24C29.5228 12 34 16.4772 34 22C34 27.5228 29.5228 32 24 32H14V12Z"/><path d="M30.3581 14.3347C28.6503 12.9333 26.6553 12.0237 24.2764 12L14.2469 22L24.2764 32C26.6552 31.9762 28.6503 31.041 30.3581 29.6397C30.3166 29.5982 27.6374 27.0121 26.6669 26.0446C25.6965 25.0772 23.2779 22.7255 22.5501 22C22.5501 22 30.3166 14.3762 30.3581 14.3347Z"/></svg>\r
        <span>DesignCode</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="designcode" data-size="56"></canvas><span class="t-shimmer" data-text="Learning&hellip;">Learning&hellip;</span></div>\r
      <div class="concept">the monogram</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><circle cx="10.18" cy="1.93" r="0.72"/><circle cx="12.59" cy="3.53" r="0.60"/><circle cx="13.38" cy="5.12" r="0.55"/><circle cx="12.51" cy="6.86" r="0.55"/><circle cx="9.72" cy="8.27" r="0.55"/><circle cx="7.21" cy="10.06" r="0.55"/><circle cx="4.98" cy="12.02" r="0.60"/><circle cx="4.07" cy="13.71" r="0.59"/><circle cx="19.09" cy="13.43" r="0.55"/><circle cx="9.94" cy="15.30" r="0.55"/><circle cx="18.31" cy="15.16" r="0.55"/><circle cx="7.49" cy="17.12" r="0.60"/><circle cx="15.71" cy="16.85" r="0.55"/><circle cx="3.19" cy="18.74" r="0.55"/><circle cx="16.59" cy="18.54" r="0.55"/><circle cx="4.00" cy="20.44" r="0.55"/><circle cx="22.50" cy="20.24" r="0.55"/><circle cx="21.72" cy="21.98" r="0.55"/></svg>\r
        <span>Aura</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="aura" data-size="56"></canvas><span class="t-shimmer" data-text="Building&hellip;">Building&hellip;</span></div>\r
      <div class="concept">the dot field</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.5"><ellipse cx="16.40" cy="12.00" rx="4.6" ry="2.9" transform="rotate(0.0 12 12)"/><ellipse cx="14.20" cy="15.81" rx="4.6" ry="2.9" transform="rotate(60.0 12 12)"/><ellipse cx="9.80" cy="15.81" rx="4.6" ry="2.9" transform="rotate(120.0 12 12)"/><ellipse cx="7.60" cy="12.00" rx="4.6" ry="2.9" transform="rotate(180.0 12 12)"/><ellipse cx="9.80" cy="8.19" rx="4.6" ry="2.9" transform="rotate(240.0 12 12)"/><ellipse cx="14.20" cy="8.19" rx="4.6" ry="2.9" transform="rotate(300.0 12 12)"/></svg>\r
        <span>DreamCut</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="dreamcut" data-size="56"></canvas><span class="t-shimmer" data-text="Cutting&hellip;">Cutting&hellip;</span></div>\r
      <div class="concept">petal bloom</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="2.6" y="4" width="18.8" height="16" rx="2.2"/><path d="M2.6 8.6h18.8M9 8.6V20"/></svg>\r
        <span>UI</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="ui" data-size="56"></canvas><span class="t-shimmer" data-text="Composing&hellip;">Composing&hellip;</span></div>\r
      <div class="concept">the panel</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 17.5c4 0 6-11 9-11s5 5.5 9 5.5"/><circle cx="3" cy="17.5" r="1.9"/><circle cx="12" cy="6.6" r="1.9"/><circle cx="21" cy="12" r="1.9"/></svg>\r
        <span>UX</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="ux" data-size="56"></canvas><span class="t-shimmer" data-text="Mapping&hellip;">Mapping&hellip;</span></div>\r
      <div class="concept">the journey</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63"/></svg>\r
        <span>CSS</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="css" data-size="56"></canvas><span class="t-shimmer" data-text="Styling&hellip;">Styling&hellip;</span></div>\r
      <div class="concept">the letters</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M1.1 6.05C.486 6.05 0 6.53 0 7.13A1.08 1.08 0 0 0 1.1 8.21C1.72 8.21 2.21 7.73 2.21 7.13C2.21 6.53 1.72 6.05 1.1 6.05M8.71 6.07C5.35 6.07 3.25 8.36 3.25 12C3.25 15.67 5.35 17.95 8.71 17.95C12.05 17.95 14.16 15.67 14.16 12C14.16 8.36 12.05 6.07 8.71 6.07M19.55 6.07C17.05 6.07 15.27 7.45 15.27 9.5C15.27 11.13 16.28 12.15 18.4 12.64L19.89 13C21.34 13.33 21.93 13.81 21.93 14.64C21.93 15.6 20.96 16.28 19.58 16.28C18.17 16.28 17.11 15.59 17 14.53H15C15.08 16.65 16.82 17.95 19.46 17.95C22.25 17.95 24 16.58 24 14.4C24 12.69 23 11.72 20.68 11.19L19.35 10.89C17.94 10.55 17.36 10.1 17.36 9.34C17.36 8.38 18.24 7.74 19.54 7.74C20.85 7.74 21.75 8.39 21.85 9.46H23.81C23.76 7.44 22.09 6.07 19.55 6.07M8.71 7.82C10.75 7.82 12.06 9.45 12.06 12C12.06 14.57 10.75 16.2 8.71 16.2C6.65 16.2 5.35 14.57 5.35 12C5.35 9.45 6.65 7.82 8.71 7.82M.111 9.31V17.76H2.1V9.31H.11Z"/></svg>\r
        <span>iOS</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="ios" data-size="56"></canvas><span class="t-shimmer" data-text="Shipping&hellip;">Shipping&hellip;</span></div>\r
      <div class="concept">the wordmark</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 128 128" style="fill:none" stroke="currentColor" stroke-width="9" stroke-linejoin="round"><path d="M111.571 49.9795L84 64.7156L112.332 77.9309 M107.889 87.5876L77.9727 78.5118L88.6616 107.89 M78.6897 111.575L63.9536 84.0035L50.7383 112.335 M41.0796 107.89L50.1554 77.9739L20.7773 88.6627 M17.0924 78.6912L44.6636 63.9551L16.332 50.7398 M20.7812 41.0833L50.697 50.1591L40.0081 20.781 M49.9766 17.0959L64.7127 44.6672L77.928 16.3356 M87.5875 20.7808L78.5117 50.6965L107.89 40.0077"/></svg>\r
        <span>Neuform</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="neuform" data-size="56"></canvas><span class="t-shimmer" data-text="Forming&hellip;">Forming&hellip;</span></div>\r
      <div class="concept">eight chevrons</div>\r
    </div>\r
\r
  </div>\r
\r
  <p class="section-label">Social</p>\r
  <div class="grid">\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>\r
        <span>GitHub</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="github" data-size="56"></canvas><span class="t-shimmer" data-text="Committing&hellip;">Committing&hellip;</span></div>\r
      <div class="concept">the octocat</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg>\r
        <span>X</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="x" data-size="56"></canvas><span class="t-shimmer" data-text="Posting&hellip;">Posting&hellip;</span></div>\r
      <div class="concept">the x</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>\r
        <span>Instagram</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="instagram" data-size="56"></canvas><span class="t-shimmer" data-text="Sharing&hellip;">Sharing&hellip;</span></div>\r
      <div class="concept">the camera</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>\r
        <span>Threads</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="threads" data-size="56"></canvas><span class="t-shimmer" data-text="Threading&hellip;">Threading&hellip;</span></div>\r
      <div class="concept">the loop</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>\r
        <span>LinkedIn</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="linkedin" data-size="56"></canvas><span class="t-shimmer" data-text="Connecting&hellip;">Connecting&hellip;</span></div>\r
      <div class="concept">the in</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.4"/><path d="M3.2 6.6 12 13.4l8.8-6.8"/></svg>\r
        <span>Email</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="email" data-size="56"></canvas><span class="t-shimmer" data-text="Sending&hellip;">Sending&hellip;</span></div>\r
      <div class="concept">the envelope</div>\r
    </div>\r
\r
  </div>\r
\r
  <p class="section-label">Books</p>\r
  <div class="grid">\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg>\r
        <span>Claude Code</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="claudebook" data-size="56"></canvas><span class="t-shimmer" data-text="Thinking&hellip;">Thinking&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></svg>\r
        <span>OpenAI</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="openaibook" data-size="56"></canvas><span class="t-shimmer" data-text="Reasoning&hellip;">Reasoning&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="8.2"/><path d="M9 8.7 12.3 12 9 15.3"/><path d="M13.7 15.3h3.5"/></svg>\r
        <span>Codex</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="codexbook" data-size="56"></canvas><span class="t-shimmer" data-text="Coding&hellip;">Coding&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23"/></svg>\r
        <span>Cursor</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="cursorbook" data-size="56"></canvas><span class="t-shimmer" data-text="Tab, tab, tab&hellip;">Tab, tab, tab&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"/></svg>\r
        <span>Gemini</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="geminibook" data-size="56"></canvas><span class="t-shimmer" data-text="Dreaming&hellip;">Dreaming&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></svg>\r
        <span>Figma</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="figmabook" data-size="56"></canvas><span class="t-shimmer" data-text="Designing&hellip;">Designing&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"/></svg>\r
        <span>Framer</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="framerbook" data-size="56"></canvas><span class="t-shimmer" data-text="Publishing&hellip;">Publishing&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.3"><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="10.6" ry="4.05"/><ellipse cx="12" cy="12" rx="10.6" ry="4.05" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10.6" ry="4.05" transform="rotate(120 12 12)"/></svg>\r
        <span>React</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="reactbook" data-size="56"></canvas><span class="t-shimmer" data-text="Rendering&hellip;">Rendering&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M13.543 3.41c4.114 2.47 6.545 7.162 5.549 11.131-.024.093-.05.181-.076.272l.002.001c2.062 2.538 1.5 5.258 1.236 4.745-1.072-2.086-3.066-1.568-4.088-1.043a6.803 6.803 0 0 1-.281.158l-.02.012-.002.002c-2.115 1.123-4.957 1.205-7.812-.022a12.568 12.568 0 0 1-5.64-4.838c.649.48 1.35.902 2.097 1.252 3.019 1.414 6.051 1.311 8.197-.002C9.651 12.73 7.101 9.67 5.146 7.191a10.628 10.628 0 0 1-1.005-1.384c2.34 2.142 6.038 4.83 7.365 5.576C8.69 8.408 6.208 4.743 6.324 4.86c4.436 4.47 8.528 6.996 8.528 6.996.154.085.27.154.36.213.085-.215.16-.437.224-.668.708-2.588-.09-5.548-1.893-7.992z"/></svg>\r
        <span>Swift</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="swiftbook" data-size="56"></canvas><span class="t-shimmer" data-text="Building&hellip;">Building&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 44 44" style="fill:none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M14 12H24C29.5228 12 34 16.4772 34 22C34 27.5228 29.5228 32 24 32H14V12Z"/><path d="M30.3581 14.3347C28.6503 12.9333 26.6553 12.0237 24.2764 12L14.2469 22L24.2764 32C26.6552 31.9762 28.6503 31.041 30.3581 29.6397C30.3166 29.5982 27.6374 27.0121 26.6669 26.0446C25.6965 25.0772 23.2779 22.7255 22.5501 22C22.5501 22 30.3166 14.3762 30.3581 14.3347Z"/></svg>\r
        <span>DesignCode</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="designcodebook" data-size="56"></canvas><span class="t-shimmer" data-text="Learning&hellip;">Learning&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><circle cx="10.18" cy="1.93" r="0.72"/><circle cx="12.59" cy="3.53" r="0.60"/><circle cx="13.38" cy="5.12" r="0.55"/><circle cx="12.51" cy="6.86" r="0.55"/><circle cx="9.72" cy="8.27" r="0.55"/><circle cx="7.21" cy="10.06" r="0.55"/><circle cx="4.98" cy="12.02" r="0.60"/><circle cx="4.07" cy="13.71" r="0.59"/><circle cx="19.09" cy="13.43" r="0.55"/><circle cx="9.94" cy="15.30" r="0.55"/><circle cx="18.31" cy="15.16" r="0.55"/><circle cx="7.49" cy="17.12" r="0.60"/><circle cx="15.71" cy="16.85" r="0.55"/><circle cx="3.19" cy="18.74" r="0.55"/><circle cx="16.59" cy="18.54" r="0.55"/><circle cx="4.00" cy="20.44" r="0.55"/><circle cx="22.50" cy="20.24" r="0.55"/><circle cx="21.72" cy="21.98" r="0.55"/></svg>\r
        <span>Aura</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="aurabook" data-size="56"></canvas><span class="t-shimmer" data-text="Building&hellip;">Building&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.5"><ellipse cx="16.40" cy="12.00" rx="4.6" ry="2.9" transform="rotate(0.0 12 12)"/><ellipse cx="14.20" cy="15.81" rx="4.6" ry="2.9" transform="rotate(60.0 12 12)"/><ellipse cx="9.80" cy="15.81" rx="4.6" ry="2.9" transform="rotate(120.0 12 12)"/><ellipse cx="7.60" cy="12.00" rx="4.6" ry="2.9" transform="rotate(180.0 12 12)"/><ellipse cx="9.80" cy="8.19" rx="4.6" ry="2.9" transform="rotate(240.0 12 12)"/><ellipse cx="14.20" cy="8.19" rx="4.6" ry="2.9" transform="rotate(300.0 12 12)"/></svg>\r
        <span>DreamCut</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="dreamcutbook" data-size="56"></canvas><span class="t-shimmer" data-text="Cutting&hellip;">Cutting&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>\r
        <span>GitHub</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="githubbook" data-size="56"></canvas><span class="t-shimmer" data-text="Committing&hellip;">Committing&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg>\r
        <span>X</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="xbook" data-size="56"></canvas><span class="t-shimmer" data-text="Posting&hellip;">Posting&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>\r
        <span>Instagram</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="instagrambook" data-size="56"></canvas><span class="t-shimmer" data-text="Sharing&hellip;">Sharing&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>\r
        <span>Threads</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="threadsbook" data-size="56"></canvas><span class="t-shimmer" data-text="Threading&hellip;">Threading&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>\r
        <span>LinkedIn</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="linkedinbook" data-size="56"></canvas><span class="t-shimmer" data-text="Connecting&hellip;">Connecting&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.4"/><path d="M3.2 6.6 12 13.4l8.8-6.8"/></svg>\r
        <span>Email</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="emailbook" data-size="56"></canvas><span class="t-shimmer" data-text="Sending&hellip;">Sending&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="2.6" y="4" width="18.8" height="16" rx="2.2"/><path d="M2.6 8.6h18.8M9 8.6V20"/></svg>\r
        <span>UI</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="uibook" data-size="56"></canvas><span class="t-shimmer" data-text="Composing&hellip;">Composing&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 17.5c4 0 6-11 9-11s5 5.5 9 5.5"/><circle cx="3" cy="17.5" r="1.9"/><circle cx="12" cy="6.6" r="1.9"/><circle cx="21" cy="12" r="1.9"/></svg>\r
        <span>UX</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="uxbook" data-size="56"></canvas><span class="t-shimmer" data-text="Mapping&hellip;">Mapping&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63"/></svg>\r
        <span>CSS</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="cssbook" data-size="56"></canvas><span class="t-shimmer" data-text="Styling&hellip;">Styling&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24"><path d="M1.1 6.05C.486 6.05 0 6.53 0 7.13A1.08 1.08 0 0 0 1.1 8.21C1.72 8.21 2.21 7.73 2.21 7.13C2.21 6.53 1.72 6.05 1.1 6.05M8.71 6.07C5.35 6.07 3.25 8.36 3.25 12C3.25 15.67 5.35 17.95 8.71 17.95C12.05 17.95 14.16 15.67 14.16 12C14.16 8.36 12.05 6.07 8.71 6.07M19.55 6.07C17.05 6.07 15.27 7.45 15.27 9.5C15.27 11.13 16.28 12.15 18.4 12.64L19.89 13C21.34 13.33 21.93 13.81 21.93 14.64C21.93 15.6 20.96 16.28 19.58 16.28C18.17 16.28 17.11 15.59 17 14.53H15C15.08 16.65 16.82 17.95 19.46 17.95C22.25 17.95 24 16.58 24 14.4C24 12.69 23 11.72 20.68 11.19L19.35 10.89C17.94 10.55 17.36 10.1 17.36 9.34C17.36 8.38 18.24 7.74 19.54 7.74C20.85 7.74 21.75 8.39 21.85 9.46H23.81C23.76 7.44 22.09 6.07 19.55 6.07M8.71 7.82C10.75 7.82 12.06 9.45 12.06 12C12.06 14.57 10.75 16.2 8.71 16.2C6.65 16.2 5.35 14.57 5.35 12C5.35 9.45 6.65 7.82 8.71 7.82M.111 9.31V17.76H2.1V9.31H.11Z"/></svg>\r
        <span>iOS</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="iosbook" data-size="56"></canvas><span class="t-shimmer" data-text="Shipping&hellip;">Shipping&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 128 128" style="fill:none" stroke="currentColor" stroke-width="9" stroke-linejoin="round"><path d="M111.571 49.9795L84 64.7156L112.332 77.9309 M107.889 87.5876L77.9727 78.5118L88.6616 107.89 M78.6897 111.575L63.9536 84.0035L50.7383 112.335 M41.0796 107.89L50.1554 77.9739L20.7773 88.6627 M17.0924 78.6912L44.6636 63.9551L16.332 50.7398 M20.7812 41.0833L50.697 50.1591L40.0081 20.781 M49.9766 17.0959L64.7127 44.6672L77.928 16.3356 M87.5875 20.7808L78.5117 50.6965L107.89 40.0077"/></svg>\r
        <span>Neuform</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="neuformbook" data-size="56"></canvas><span class="t-shimmer" data-text="Forming&hellip;">Forming&hellip;</span></div>\r
      <div class="concept">mark on cover</div>\r
    </div>\r
\r
  </div>\r
\r
  <p class="section-label">Studies</p>\r
  <div class="grid">\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2.6 20.4 7.4v9.2L12 21.4 3.6 16.6V7.4z"/><path d="M12 21.4V12M3.6 7.4 12 12l8.4-4.6"/></svg>\r
        <span>Cube</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="cube" data-size="56"></canvas><span class="t-shimmer" data-text="Compiling&hellip;">Compiling&hellip;</span></div>\r
      <div class="concept">face sweep</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8.8"/><path d="M4.1 9.2h15.8M4.1 14.8h15.8"/></svg>\r
        <span>Blue orb</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="orb" data-size="56"></canvas><span class="t-shimmer" data-text="Syncing&hellip;">Syncing&hellip;</span></div>\r
      <div class="concept">band shift</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M7 3.2v14.2l3.4-3 2.1 4.6 2.2-1-2.1-4.6 4.5-.4z"/></svg>\r
        <span>Pointer</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="pointer" data-size="56"></canvas><span class="t-shimmer" data-text="Clicking&hellip;">Clicking&hellip;</span></div>\r
      <div class="concept">click ripple</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3.4"/><ellipse cx="12" cy="12" rx="3.4" ry="9"/></svg>\r
        <span>Sphere</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="sphere" data-size="56"></canvas><span class="t-shimmer" data-text="Spinning&hellip;">Spinning&hellip;</span></div>\r
      <div class="concept">blossom knot</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.4"><ellipse cx="16.20" cy="12.00" rx="4.3" ry="2.7" transform="rotate(0 12 12)"/><ellipse cx="14.10" cy="15.64" rx="4.3" ry="2.7" transform="rotate(60 12 12)"/><ellipse cx="9.90" cy="15.64" rx="4.3" ry="2.7" transform="rotate(120 12 12)"/><ellipse cx="7.80" cy="12.00" rx="4.3" ry="2.7" transform="rotate(180 12 12)"/><ellipse cx="9.90" cy="8.36" rx="4.3" ry="2.7" transform="rotate(240 12 12)"/><ellipse cx="14.10" cy="8.36" rx="4.3" ry="2.7" transform="rotate(300 12 12)"/><circle cx="12" cy="12" r="1.2"/></svg>\r
        <span>Flower</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="flower" data-size="56"></canvas><span class="t-shimmer" data-text="Blooming&hellip;">Blooming&hellip;</span></div>\r
      <div class="concept">tapered petals</div>\r
    </div>\r
\r
    <div class="card">\r
      <div class="brand-tag">\r
        <svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 4.6h6.4a2 2 0 0 1 2 2v12.8a1.6 1.6 0 0 0-1.6-1.6H4z"/><path d="M20 4.6h-6.4a2 2 0 0 0-2 2v12.8a1.6 1.6 0 0 1 1.6-1.6H20z"/></svg>\r
        <span>Book</span>\r
      </div>\r
      <div class="pill"><canvas data-mode="book" data-size="56"></canvas><span class="t-shimmer" data-text="Reading&hellip;">Reading&hellip;</span></div>\r
      <div class="concept">open cover</div>\r
    </div>\r
\r
\r
  </div>\r
\r
  <div class="minis">\r
    <div class="pill mini"><canvas data-mode="claude" data-size="20"></canvas><span class="t-shimmer" data-text="Thinking&hellip;">Thinking&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="openai" data-size="20"></canvas><span class="t-shimmer" data-text="Reasoning&hellip;">Reasoning&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="codex" data-size="20"></canvas><span class="t-shimmer" data-text="Coding&hellip;">Coding&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="cursor" data-size="20"></canvas><span class="t-shimmer" data-text="Tab, tab, tab&hellip;">Tab, tab, tab&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="gemini" data-size="20"></canvas><span class="t-shimmer" data-text="Dreaming&hellip;">Dreaming&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="react" data-size="20"></canvas><span class="t-shimmer" data-text="Rendering&hellip;">Rendering&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="swift" data-size="20"></canvas><span class="t-shimmer" data-text="Building&hellip;">Building&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="figma" data-size="20"></canvas><span class="t-shimmer" data-text="Designing&hellip;">Designing&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="framer" data-size="20"></canvas><span class="t-shimmer" data-text="Publishing&hellip;">Publishing&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="designcode" data-size="20"></canvas><span class="t-shimmer" data-text="Learning&hellip;">Learning&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="aura" data-size="20"></canvas><span class="t-shimmer" data-text="Building&hellip;">Building&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="dreamcut" data-size="20"></canvas><span class="t-shimmer" data-text="Cutting&hellip;">Cutting&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="github" data-size="20"></canvas><span class="t-shimmer" data-text="Committing&hellip;">Committing&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="x" data-size="20"></canvas><span class="t-shimmer" data-text="Posting&hellip;">Posting&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="instagram" data-size="20"></canvas><span class="t-shimmer" data-text="Sharing&hellip;">Sharing&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="threads" data-size="20"></canvas><span class="t-shimmer" data-text="Threading&hellip;">Threading&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="linkedin" data-size="20"></canvas><span class="t-shimmer" data-text="Connecting&hellip;">Connecting&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="email" data-size="20"></canvas><span class="t-shimmer" data-text="Sending&hellip;">Sending&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="ui" data-size="20"></canvas><span class="t-shimmer" data-text="Composing&hellip;">Composing&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="ux" data-size="20"></canvas><span class="t-shimmer" data-text="Mapping&hellip;">Mapping&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="css" data-size="20"></canvas><span class="t-shimmer" data-text="Styling&hellip;">Styling&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="ios" data-size="20"></canvas><span class="t-shimmer" data-text="Shipping&hellip;">Shipping&hellip;</span></div>\r
    <div class="pill mini"><canvas data-mode="neuform" data-size="20"></canvas><span class="t-shimmer" data-text="Forming&hellip;">Forming&hellip;</span></div>\r
  </div>\r
\r
  <footer>\r
    Twenty-three marks, one particle language.<br>\r
    Brand Orbs by <a href="https://github.com/MengTo" target="_blank" rel="noopener noreferrer">Meng To</a>. Inspired by <a href="https://orbs.jakubantalik.com/" target="_blank" rel="noopener noreferrer">Thinking Orbs</a>. <a href="https://github.com/Jakubantalik/thinking-orbs" target="_blank" rel="noopener noreferrer">View the project on GitHub</a>.\r
  </footer>\r
\r
      </div>\r
    </section>\r
  </main>\r
\r
<script>\r
(() => {\r
  "use strict";\r
  const root = document.documentElement;\r
  const themeButtons = [...document.querySelectorAll(".theme-option")];\r
  const systemPreference = matchMedia("(prefers-color-scheme: dark)");\r
  const clock = document.getElementById("menu-clock");\r
  const githubStars = document.getElementById("github-stars");\r
  const githubLink = document.getElementById("github-stats-link");\r
\r
  function resolvedTheme(mode) {\r
    return mode === "system" ? (systemPreference.matches ? "dark" : "light") : mode;\r
  }\r
\r
  function applyThemeMode(mode, persist = true) {\r
    root.dataset.themeMode = mode;\r
    root.dataset.theme = resolvedTheme(mode);\r
    themeButtons.forEach(button => button.setAttribute("aria-pressed", button.dataset.themeMode === mode ? "true" : "false"));\r
    if (persist) {\r
      try { localStorage.setItem("brand-orbs-theme-mode", mode); } catch (_) {}\r
    }\r
  }\r
\r
  let saved = root.dataset.themeMode || "system";\r
  if (!/^(system|light|dark)$/.test(saved)) saved = "system";\r
  applyThemeMode(saved, false);\r
  themeButtons.forEach(button => button.addEventListener("click", () => applyThemeMode(button.dataset.themeMode)));\r
  systemPreference.addEventListener("change", () => {\r
    if (root.dataset.themeMode === "system") applyThemeMode("system", false);\r
  });\r
\r
  const formatClock = () => {\r
    clock.textContent = new Intl.DateTimeFormat(undefined, {\r
      weekday: "short", day: "2-digit", month: "short",\r
      hour: "2-digit", minute: "2-digit", hour12: false\r
    }).format(new Date()).replace(",", "").toUpperCase();\r
  };\r
  formatClock();\r
  setInterval(formatClock, 30000);\r
\r
  fetch("https://api.github.com/repos/Jakubantalik/thinking-orbs", {\r
    headers: { Accept: "application/vnd.github+json" }\r
  })\r
    .then(response => response.ok ? response.json() : Promise.reject())\r
    .then(repo => {\r
      if (!Number.isFinite(repo.stargazers_count)) return;\r
      const stars = new Intl.NumberFormat("en-US").format(repo.stargazers_count);\r
      githubStars.textContent = stars;\r
      githubLink.setAttribute("aria-label", \`Thinking Orbs on GitHub, \${stars} stars\`);\r
    })\r
    .catch(() => {});\r
})();\r
<\/script>\r
\r
<script>\r
(() => {\r
  "use strict";\r
  const TAU = Math.PI * 2;\r
  const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;\r
  const smooth = v => { v = clamp01(v); return v * v * (3 - 2 * v); };\r
  const lerp = (a, b, m) => a + (b - a) * m;\r
\r
  /* deterministic hash noise (ported from the reference orb engine) */\r
  const hash = (x, y) => { const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return n - Math.floor(n); };\r
  const vnoise = (x, y) => {\r
    const xi = Math.floor(x), yi = Math.floor(y);\r
    let fx = x - xi, fy = y - yi;\r
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);\r
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);\r
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;\r
  };\r
\r
  /* fibonacci sphere point i of n → [x,y,z] on unit sphere */\r
  const fib = (i, n) => {\r
    const ga = Math.PI * (3 - Math.sqrt(5));\r
    const y = 1 - 2 * (i + .5) / n;\r
    const r = Math.sqrt(Math.max(0, 1 - y * y));\r
    const th = i * ga;\r
    return [r * Math.cos(th), y, r * Math.sin(th)];\r
  };\r
\r
  /* yaw+tilt rotation and orthographic projection: returns (x,y,z)→[px,py,zdepth] */\r
  const proj = (yaw, tilt, cx, cy, s) => {\r
    const st = Math.sin(tilt), ct = Math.cos(tilt);\r
    const sy = Math.sin(yaw), cyw = Math.cos(yaw);\r
    return (x, y, z) => {\r
      const px = x * cyw + z * sy, pz = -x * sy + z * cyw;\r
      const py = y * ct - pz * st, z2 = y * st + pz * ct;\r
      return [cx + px * s, cy - py * s, z2];\r
    };\r
  };\r
\r
  /* dot radius scale for a given canvas size (reference: (size/300)^.6) */\r
  const rscale = S => Math.pow(S / 300, .6);\r
\r
  /* painter: z-sorted brand-tinted dots.\r
     dot: {x,y,z,r,v (brightness 0..1),a,c (optional [r,g,b] accent)} */\r
  function paint(ctx, dots, accent, sat, rMin) {\r
    dots.sort((a, b) => a.z - b.z);\r
    for (const d of dots) {\r
      const al = d.a ?? 1;\r
      if (al < .02) continue;\r
      const v = clamp01(d.v);\r
      const g = v * 255;\r
      const acc = d.c || accent;\r
      const st = d.c ? .95 : sat;\r
      let r = g, gg = g, b = g;\r
      if (acc && st) {\r
        const lift = Math.min(1, v * 1.12);\r
        r = g * (1 - st) + acc[0] * lift * st;\r
        gg = g * (1 - st) + acc[1] * lift * st;\r
        b = g * (1 - st) + acc[2] * lift * st;\r
      }\r
      if (v > .85) { const w = (v - .85) / .15 * .45; r += (255 - r) * w; gg += (255 - gg) * w; b += (255 - b) * w; }\r
      ctx.fillStyle = \`rgba(\${r | 0},\${gg | 0},\${b | 0},\${al})\`;\r
      ctx.beginPath();\r
      ctx.arc(d.x, d.y, Math.max(rMin, d.r), 0, TAU);\r
      ctx.fill();\r
    }\r
  }\r
\r
  /* ============ CLAUDE — spark burst ============ */\r
  function drawClaude(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .84;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const yaw = .32 * Math.sin(t * .5), tilt = .3 + .17 * Math.sin(t * .33);\r
    const p = proj(yaw, tilt, cx, cy, R);\r
    const spin = t * .17;\r
    const rays = o.mini ? 8 : 11;\r
    const perRay = o.mini ? 4 : 6;\r
    const dots = [];\r
    /* ghost silhouette ring */\r
    const gh = o.mini ? 10 : 22;\r
    for (let i = 0; i < gh; i++) {\r
      const a = i / gh * TAU + t * .05;\r
      const [x, y, z] = p(Math.cos(a), Math.sin(a), 0);\r
      dots.push({ x, y, z, r: .8 * rs, v: .22, a: .1 + .1 * ((z + 1) / 2) });\r
    }\r
    for (let k = 0; k < rays; k++) {\r
      const baseA = k / rays * TAU + (hash(k, 3.1) - .5) * .3 + spin;\r
      const baseL = .62 + .38 * hash(k, 7.7);\r
      const pulse = .5 + .5 * Math.sin(t * 1.7 - k * 1.13);\r
      const L = baseL * (.8 + .28 * pulse * pulse);\r
      for (let j = 0; j < perRay; j++) {\r
        const f = (j + .8) / perRay;\r
        const rr = .14 + f * (L - .14);\r
        const [x, y, z] = p(Math.cos(baseA) * rr, Math.sin(baseA) * rr, 0);\r
        const dep = (z + 1) / 2;\r
        dots.push({\r
          x, y, z,\r
          r: (.75 + 1.35 * (1 - f * .45) + .5 * dep) * rs,\r
          v: .38 + .38 * f + .22 * pulse * f,\r
          a: .55 + .45 * f\r
        });\r
      }\r
    }\r
    /* core */\r
    const [x0, y0, z0] = p(0, 0, 0);\r
    dots.push({ x: x0, y: y0, z: z0 + .01, r: 1.5 * rs, v: .92 });\r
    paint(ctx, dots, o.accent, .85, .3);\r
  }\r
\r
  /* ============ SPHERE (study) — blossom knot ============ */\r
  function drawSphere(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .8;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(t * .26, .35 + .08 * Math.sin(t * .4), cx, cy, R);\r
    const rings = 6, phi = 1.13; /* ring plane tilt from vertical axis */\r
    const ghostN = o.mini ? 10 : 32;\r
    const runners = o.mini ? 1 : 2;\r
    const dots = [];\r
    for (let i = 0; i < rings; i++) {\r
      const a = i / rings * TAU;\r
      /* ring normal, arranged with 6-fold symmetry */\r
      const nx = Math.sin(phi) * Math.cos(a), ny = Math.cos(phi), nz = Math.sin(phi) * Math.sin(a);\r
      /* orthonormal basis in ring plane */\r
      let ux = -nz, uy = 0, uz = nx;\r
      const ul = Math.hypot(ux, uz) || 1; ux /= ul; uz /= ul;\r
      const vx = ny * uz - nz * uy, vy = nz * ux - nx * uz, vz = nx * uy - ny * ux;\r
      const rad = .74;\r
      for (let j = 0; j < ghostN; j++) {\r
        const th = j / ghostN * TAU;\r
        const gx = (ux * Math.cos(th) + vx * Math.sin(th)) * rad;\r
        const gy = (uy * Math.cos(th) + vy * Math.sin(th)) * rad;\r
        const gz = (uz * Math.cos(th) + vz * Math.sin(th)) * rad;\r
        const [x, y, z] = p(gx, gy, gz);\r
        const dep = (z + 1) / 2;\r
        dots.push({ x, y, z, r: (.65 + 1 * dep) * rs, v: .4 + .45 * dep, a: .4 + .6 * dep });\r
      }\r
      for (let m = 0; m < runners; m++) {\r
        const th = t * (i % 2 ? -.9 : .9) + i * 1.05 + m / runners * TAU;\r
        const gx = (ux * Math.cos(th) + vx * Math.sin(th)) * rad;\r
        const gy = (uy * Math.cos(th) + vy * Math.sin(th)) * rad;\r
        const gz = (uz * Math.cos(th) + vz * Math.sin(th)) * rad;\r
        const [x, y, z] = p(gx, gy, gz);\r
        const dep = (z + 1) / 2;\r
        dots.push({ x, y, z, r: (1.2 + 1.5 * dep) * rs, v: .78 + .22 * dep });\r
      }\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ CURSOR — the pointer ============ */\r
  const mkArrow = (pts, ox, oy, sc) => pts.map(([x, y]) => [(x - ox) * sc, (y - oy) * sc]);\r
  /* the arrow inside the Cursor logo, traced from its own path (viewBox 24), tip first.\r
     two long edges (18.55 / 18.90) and two short ones (10.80 / 10.93) — the logo's own proportions */\r
  const ARROW_CLEAN = mkArrow([[21.207, 6.338], [12.11, 22.9], [11.95, 12.1], [2.657, 6.338]], 12, 12, .08426);\r
  /* the cube silhouette that frames it — same transform, so the two nest exactly as they do in the logo */\r
  const CURSOR_HEX = mkArrow([[12, .131], [22.528, 6.19], [22.528, 17.81], [12, 23.866], [1.471, 17.81], [1.471, 6.19]], 12, 12, .08426);\r
  /* study: the classic pointer, tail leg and all */\r
  const ARROW_LEG = mkArrow([[0, 0], [0, 17], [4, 13], [7, 19.5], [10, 18], [7, 12], [12, 12]], 5.7, 11.6, .086);\r
  function perimeter(pts) {\r
    const n = pts.length, seg = [];\r
    let L = 0;\r
    for (let i = 0; i < n; i++) {\r
      const a = pts[i], b = pts[(i + 1) % n];\r
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);\r
      seg.push(l); L += l;\r
    }\r
    return u => {\r
      let d = (((u % 1) + 1) % 1) * L, i = 0;\r
      while (d > seg[i] && i < n - 1) { d -= seg[i]; i++; }\r
      const a = pts[i], b = pts[(i + 1) % n], f = seg[i] ? d / seg[i] : 0;\r
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];\r
    };\r
  }\r
  const cleanPath = perimeter(ARROW_CLEAN), legPath = perimeter(ARROW_LEG), hexPath = perimeter(CURSOR_HEX);\r
  function inPoly(pts, x, y) {\r
    let hit = false;\r
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {\r
      const [xi, yi] = pts[i], [xj, yj] = pts[j];\r
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) hit = !hit;\r
    }\r
    return hit;\r
  }\r
  function drawArrowOrb(ctx, S, t, o, rot, pts, path, opt) {\r
    const { span, fill, wob, frame, framePath } = opt;\r
    const cs = Math.cos(rot), sn = Math.sin(rot);\r
    const rp = (x, y) => [x * cs - y * sn, x * sn + y * cs];\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .84;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const w = wob ?? 1;   /* keep the official mark close to the flat logo silhouette */\r
    const p = proj(.26 * w * Math.sin(t * .5), (.3 + .12 * Math.sin(t * .35)) * w, cx, cy, R);\r
    /* click cycle */\r
    const beat = 2.4, c = ((t / beat) % 1 + 1) % 1;\r
    const press = c < .14 ? Math.sin(c / .14 * Math.PI) : 0;\r
    const scale = 1 - .09 * press;\r
    /* one dot every fixed step of edge length, so every line is an even queue */\r
    let per = 0;\r
    for (let i = 0; i < pts.length; i++) {\r
      const a = pts[i], b = pts[(i + 1) % pts.length];\r
      per += Math.hypot(b[0] - a[0], b[1] - a[1]);\r
    }\r
    const N = Math.max(8, Math.round(per / (o.mini ? .4 : .152)));\r
    const dots = [];\r
    const tip = rp(pts[0][0], pts[0][1]);\r
    for (let i = 0; i < N; i++) {\r
      const [ax0, ay0] = path((i + .5) / N);\r
      const [ax, ay] = rp(ax0, ay0);\r
      const [x, y, z] = p(ax * scale, -ay * scale, 0);\r
      const dep = (z + 1) / 2;\r
      const tipNear = Math.max(0, 1 - Math.hypot(ax - tip[0], ay - tip[1]) / span);\r
      dots.push({\r
        x, y, z,\r
        r: (.85 + 1.05 * dep + .7 * tipNear) * rs,\r
        v: .58 + .26 * tipNear + .14 * dep + .12 * press\r
      });\r
    }\r
    /* interior lattice so the mark reads as a solid pointer, not an outline */\r
    if (fill && !o.mini) {\r
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;\r
      for (const [px, py] of pts) { x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); }\r
      const gap = .17;\r
      for (let gy = y0 + gap * .5; gy < y1; gy += gap) {\r
        for (let gx = x0 + gap * .5; gx < x1; gx += gap) {\r
          if (!inPoly(pts, gx, gy)) continue;\r
          const [ax, ay] = rp(gx, gy);\r
          const [x, y, z] = p(ax * scale, -ay * scale, .03);\r
          const dep = (z + 1) / 2;\r
          const tipNear = Math.max(0, 1 - Math.hypot(ax - tip[0], ay - tip[1]) / span);\r
          dots.push({ x, y, z, r: (.72 + .8 * dep) * rs, v: .43 + .16 * dep + .18 * tipNear, a: .85 });\r
        }\r
      }\r
    }\r
    /* the cube outline, its own even queue of dots, sat behind the arrow */\r
    if (frame) {\r
      let fper = 0;\r
      for (let i = 0; i < frame.length; i++) {\r
        const a = frame[i], b = frame[(i + 1) % frame.length];\r
        fper += Math.hypot(b[0] - a[0], b[1] - a[1]);\r
      }\r
      const FN = Math.max(6, Math.round(fper / (o.mini ? .44 : .152)));\r
      for (let i = 0; i < FN; i++) {\r
        const [fx0, fy0] = framePath((i + .5) / FN);\r
        const [fx, fy] = rp(fx0, fy0);\r
        const [x, y, z] = p(fx * scale, -fy * scale, -.05);\r
        const dep = (z + 1) / 2;\r
        dots.push({ x, y, z, r: (.78 + .68 * dep) * rs, v: .46 + .16 * dep, a: .8 });\r
      }\r
    }\r
    /* click ripple expanding from the tip */\r
    const rip = c < .5 ? c / .5 : 0;\r
    if (rip > 0 && !o.mini) {\r
      const rr = .22 + .72 * rip, Nr = 14;\r
      for (let i = 0; i < Nr; i++) {\r
        const a = i / Nr * TAU;\r
        const [x, y, z] = p(tip[0] + Math.cos(a) * rr, -(tip[1] + Math.sin(a) * rr), -.05);\r
        dots.push({ x, y, z, r: .7 * rs, v: .62, a: (1 - rip) * .5 });\r
      }\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
  /* official: pointing right and a little up, like the logo */\r
  function drawCursor(ctx, S, t, o) {\r
    drawArrowOrb(ctx, S, t, o, 0, ARROW_CLEAN, cleanPath,\r
      { span: 1.5, fill: true, wob: .5, frame: CURSOR_HEX, framePath: hexPath });\r
  }\r
  /* study: the original up-left pointer */\r
  function drawPointer(ctx, S, t, o) { drawArrowOrb(ctx, S, t, o, 0, ARROW_LEG, legPath, { span: 1.05 }); }\r
\r
  /* ============ CUBE (study) — face sweep ============ */\r
  const CUBE_V = [];\r
  for (let i = 0; i < 8; i++) CUBE_V.push([(i & 1 ? 1 : -1), (i & 2 ? 1 : -1), (i & 4 ? 1 : -1)]);\r
  const CUBE_E = [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];\r
  const CUBE_F = [[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]];\r
  const CUBE_PATH = [0,1,3,2,6,7,5,4]; /* gray-code loop over vertices */\r
  function drawCube(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .8;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.63 + t * .38, .6155 + .06 * Math.sin(t * .5), cx, cy, R);\r
    const h = .62;\r
    const perEdge = o.mini ? 4 : 8;\r
    /* face sweep: one face pulses at a time */\r
    const cyc = t * .55;\r
    const face = Math.floor(cyc % 6);\r
    const pulse = Math.sin(clamp01(cyc % 1) * Math.PI);\r
    const inFace = CUBE_F[face];\r
    const dots = [];\r
    for (const [a, b] of CUBE_E) {\r
      const hot = inFace.includes(a) && inFace.includes(b) ? pulse : 0;\r
      const A = CUBE_V[a], B = CUBE_V[b];\r
      for (let j = 0; j < perEdge; j++) {\r
        const f = (j + .5) / perEdge;\r
        const [x, y, z] = p(lerp(A[0], B[0], f) * h, lerp(A[1], B[1], f) * h, lerp(A[2], B[2], f) * h);\r
        const dep = (z + 1) / 2;\r
        dots.push({\r
          x, y, z,\r
          r: (.8 + 1.5 * dep + .5 * hot) * rs,\r
          v: .42 + .44 * dep + .28 * hot,\r
          a: .55 + .45 * dep\r
        });\r
      }\r
    }\r
    /* corner anchors */\r
    for (const V of CUBE_V) {\r
      const [x, y, z] = p(V[0] * h, V[1] * h, V[2] * h);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: (1.2 + 1.5 * dep) * rs, v: .52 + .4 * dep });\r
    }\r
    /* the runner "cursor" walking the edges */\r
    const walk = t * .8;\r
    const seg = Math.floor(walk % 8), fseg = walk % 1;\r
    const A = CUBE_V[CUBE_PATH[seg]], B = CUBE_V[CUBE_PATH[(seg + 1) % 8]];\r
    for (let k = 0; k < 4; k++) {\r
      const f = clamp01(fseg - k * .09);\r
      const [x, y, z] = p(lerp(A[0], B[0], f) * h, lerp(A[1], B[1], f) * h, lerp(A[2], B[2], f) * h);\r
      dots.push({ x, y, z: z + .02, r: (1.7 - k * .3) * rs, v: .96 - k * .17, a: 1 - k * .2 });\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ GEMINI — astroid twinkle ============ */\r
  function drawGemini(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .84;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const yaw = .3 * Math.sin(t * .45), tilt = .32 + .14 * Math.sin(t * .28);\r
    const p = proj(yaw, tilt, cx, cy, R);\r
    const rotW = .14 * Math.sin(t * .9);          /* twinkle wobble */\r
    const scale = .88 + .12 * Math.sin(t * 1.8);  /* twinkle breath */\r
    const N = o.mini ? 22 : 58;\r
    const dots = [];\r
    const cBlue = [64, 148, 255], cPurple = [176, 118, 240], cPink = [225, 118, 178];\r
    const grad = py => {\r
      /* vertical gradient: top blue → mid purple → bottom pink (screen up = +py) */\r
      const gpos = clamp01((1 - py) / 2);\r
      return gpos < .5\r
        ? [lerp(cBlue[0], cPurple[0], gpos * 2), lerp(cBlue[1], cPurple[1], gpos * 2), lerp(cBlue[2], cPurple[2], gpos * 2)]\r
        : [lerp(cPurple[0], cPink[0], gpos * 2 - 1), lerp(cPurple[1], cPink[1], gpos * 2 - 1), lerp(cPurple[2], cPink[2], gpos * 2 - 1)];\r
    };\r
    for (let i = 0; i < N; i++) {\r
      const th = i / N * TAU + rotW;\r
      const c3 = Math.cos(th), s3 = Math.sin(th);\r
      const px = c3 * c3 * c3 * scale, py = s3 * s3 * s3 * scale;\r
      const [x, y, z] = p(px, py, 0);\r
      const dep = (z + 1) / 2;\r
      const tip = Math.pow(Math.abs(px) + Math.abs(py), 1.6); /* brighter near the 4 points */\r
      dots.push({\r
        x, y, z,\r
        r: (.7 + 1.1 * dep + .9 * tip) * rs,\r
        v: .48 + .32 * tip + .2 * dep,\r
        c: grad(py)\r
      });\r
    }\r
    /* inner echo star for body */\r
    const Ni = o.mini ? 0 : N >> 1;\r
    for (let i = 0; i < Ni; i++) {\r
      const th = i / Ni * TAU - rotW * .6;\r
      const c3 = Math.cos(th), s3 = Math.sin(th);\r
      const px = c3 * c3 * c3 * scale * .48, py = s3 * s3 * s3 * scale * .48;\r
      const [x, y, z] = p(px, py, .04);\r
      dots.push({ x, y, z, r: .85 * rs, v: .52, a: .8, c: grad(py * 2) });\r
    }\r
    /* orbiting satellite sparkles */\r
    if (!o.mini) for (let k = 0; k < 3; k++) {\r
      const a = t * (k % 2 ? -.5 : .65) + k * 2.1;\r
      const rr = .95 + .1 * Math.sin(t * 1.3 + k * 2);\r
      const [x, y, z] = p(Math.cos(a) * rr, Math.sin(a) * rr, .25 * Math.sin(t * .7 + k * 3));\r
      const tw = .5 + .5 * Math.sin(t * 3 + k * 2.4);\r
      dots.push({ x, y, z, r: (.6 + .9 * tw) * rs, v: .85, a: .25 + .6 * tw, c: k === 0 ? cBlue : k === 1 ? cPurple : cPink });\r
    }\r
    /* core glimmer */\r
    const [x0, y0, z0] = p(0, 0, 0);\r
    dots.push({ x: x0, y: y0, z: z0 + .01, r: (1.1 + .5 * Math.sin(t * 2.2)) * rs, v: .9, c: cPurple });\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ FIGMA — swatch morph ============ */\r
  const FIGMA_COLS = [\r
    [242, 78, 30],   /* L-top  */\r
    [255, 114, 98],  /* R-top  */\r
    [162, 89, 255],  /* L-mid  */\r
    [26, 188, 254],  /* R-mid  */\r
    [10, 207, 131]   /* L-bot  */\r
  ];\r
  const FIGMA_POS = [[-.21, -.42], [.21, -.42], [-.21, 0], [.21, 0], [-.21, .42]];\r
  function drawFigma(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .8;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const per = o.mini ? 6 : 13;       /* dots per swatch */\r
    const N = per * 5;\r
    /* cycle: sphere → logo → sphere */\r
    const T = 7, u = ((t * .9) % T + T) % T;\r
    let m; /* 0 = sphere, 1 = logo */\r
    if (u < 2.8) m = 0;\r
    else if (u < 3.7) m = smooth((u - 2.8) / .9);\r
    else if (u < 5.6) m = 1;\r
    else if (u < 6.5) m = 1 - smooth((u - 5.6) / .9);\r
    else m = 0;\r
    const p = proj(t * .5, .32 + .1 * Math.sin(t * .35), cx, cy, R);\r
    const dots = [];\r
    for (let i = 0; i < N; i++) {\r
      const grp = i % 5;\r
      const idx = (i / 5) | 0;\r
      /* sphere home */\r
      const f = fib(i, N);\r
      const [sx, sy, sz] = p(f[0], f[1], f[2]);\r
      /* logo home: tight sunflower disc per swatch, face-on */\r
      const ring = .155 * Math.sqrt((idx + .5) / per);\r
      const ang = idx * 2.399963 + grp * 1.2;\r
      const bob = .008 * Math.sin(t * 1.6 + grp * 1.3);\r
      const lx = cx + (FIGMA_POS[grp][0] + Math.cos(ang) * ring) * R * 1.05;\r
      const ly = cy + (FIGMA_POS[grp][1] + bob + Math.sin(ang) * ring) * R * 1.05;\r
      const x = lerp(sx, lx, m), y = lerp(sy, ly, m), z = lerp(sz, grp * .05 - .1, m);\r
      const dep = (z + 1) / 2;\r
      dots.push({\r
        x, y, z,\r
        r: (.8 + 1.4 * lerp(dep, .85, m)) * rs,\r
        v: lerp(.45 + .48 * dep, .85, m),\r
        c: FIGMA_COLS[grp]\r
      });\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ REACT — the atom ============ */\r
  function drawReact(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .92;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.1 * Math.sin(t * .4), .12 * Math.sin(t * .33), cx, cy, R);\r
    const spin = t * .26, rx = .94, ry = .345;\r
    const per = o.mini ? 20 : 56;\r
    const dots = [];\r
    for (let k = 0; k < 3; k++) {\r
      const a0 = spin + k * Math.PI / 3;\r
      const ca = Math.cos(a0), sa = Math.sin(a0);\r
      const ring = th => {\r
        const ex = Math.cos(th) * rx, ey = Math.sin(th) * ry;\r
        return [ex * ca - ey * sa, ex * sa + ey * ca];\r
      };\r
      for (let i = 0; i < per; i++) {\r
        const th = i / per * TAU;\r
        const [gx, gy] = ring(th);\r
        const [x, y, z] = p(gx, gy, 0);\r
        /* a highlight travels each orbit so the flat mark still breathes */\r
        const ph = ((th / TAU - t * .19 - k * .33) % 1 + 1) % 1;\r
        const crest = Math.exp(-Math.pow(ph - .5, 2) / .022);\r
        dots.push({ x, y, z: z + crest * .01, r: (.95 + .6 * crest) * rs, v: .66 + .3 * crest, a: .85 + .15 * crest });\r
      }\r
      const eth = t * (k % 2 ? -1.15 : 1.3) + k * 2.1;\r
      const [ex2, ey2] = ring(eth);\r
      const [x2, y2, z2] = p(ex2, ey2, .04);\r
      dots.push({ x: x2, y: y2, z: z2 + .02, r: 1.9 * rs, v: .95 });\r
    }\r
    /* nucleus */\r
    const nN = o.mini ? 3 : 7;\r
    for (let i = 0; i < nN; i++) {\r
      const a = i / nN * TAU, rr = i ? .085 : 0;\r
      const [x, y, z] = p(Math.cos(a) * rr, Math.sin(a) * rr, .05);\r
      dots.push({ x, y, z: z + .03, r: 1.5 * rs, v: .9 });\r
    }\r
    paint(ctx, dots, o.accent, .88, .3);\r
  }\r
\r
  /* ============ SWIFT — the bird ============ */\r
  const OPENAI_PATH = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z";\r
  const SWIFT_PATH = "M13.543 3.41c4.114 2.47 6.545 7.162 5.549 11.131-.024.093-.05.181-.076.272l.002.001c2.062 2.538 1.5 5.258 1.236 4.745-1.072-2.086-3.066-1.568-4.088-1.043a6.803 6.803 0 0 1-.281.158l-.02.012-.002.002c-2.115 1.123-4.957 1.205-7.812-.022a12.568 12.568 0 0 1-5.64-4.838c.649.48 1.35.902 2.097 1.252 3.019 1.414 6.051 1.311 8.197-.002C9.651 12.73 7.101 9.67 5.146 7.191a10.628 10.628 0 0 1-1.005-1.384c2.34 2.142 6.038 4.83 7.365 5.576C8.69 8.408 6.208 4.743 6.324 4.86c4.436 4.47 8.528 6.996 8.528 6.996.154.085.27.154.36.213.085-.215.16-.437.224-.668.708-2.588-.09-5.548-1.893-7.992z";\r
  const maskCache = new Map();\r
  /* sample a real logo path into a dot lattice, normalised on its own bounding box */\r
  function pathDots(key, d, N, vb, strokeW, inv, rc) {\r
    const ck = key + "-" + N + "-" + (inv || "") + (rc ? "-rc" : "");\r
    if (maskCache.has(ck)) return maskCache.get(ck);\r
    const px = 200, c = document.createElement("canvas");\r
    c.width = c.height = px;\r
    const g = c.getContext("2d");\r
    g.setTransform(px / (vb || 24), 0, 0, px / (vb || 24), 0, 0);\r
    if (strokeW) {\r
      g.strokeStyle = "#fff"; g.lineWidth = strokeW; g.lineJoin = "round"; g.lineCap = "round";\r
      g.stroke(new Path2D(d));\r
    } else {\r
      g.fillStyle = "#fff";\r
      g.fill(new Path2D(d));\r
    }\r
    const img = g.getImageData(0, 0, px, px).data;\r
    let x0 = px, x1 = -1, y0 = px, y1 = -1;\r
    for (let j = 0; j < px; j++) for (let i = 0; i < px; i++)\r
      if (img[(j * px + i) * 4 + 3] > 128) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }\r
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, m = Math.max(x1 - x0, y1 - y0);\r
    const pts = [];\r
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {\r
      const sx = mx + ((i + .5) / N * 2 - 1) * m / 2, sy = my + ((j + .5) / N * 2 - 1) * m / 2;\r
      const ix = Math.round(sx), iy = Math.round(sy);\r
      if (ix < 0 || iy < 0 || ix >= px || iy >= px) continue;\r
      const on = img[(iy * px + ix) * 4 + 3] > 128;\r
      const nx = (sx - mx) / (m / 2), ny = (sy - my) / (m / 2);\r
      if (inv) {\r
        /* the mark is the hole: keep empty pixels that sit inside the outer silhouette */\r
        if (on) continue;\r
        if (inv === "circle" && Math.hypot(nx, ny) > .96) continue;\r
        if (inv === "box" && Math.pow(Math.abs(nx), 4) + Math.pow(Math.abs(ny), 4) > Math.pow(.9, 4)) continue;\r
      } else if (!on) continue;\r
      pts.push([nx, ny]);\r
    }\r
    /* a mark carried as a hole is normalised against the outer silhouette, so it can sit\r
       off-centre in the frame; recentre it on its own bounds */\r
    if (rc && pts.length) {\r
      let ax0 = 1e9, ax1 = -1e9, ay0 = 1e9, ay1 = -1e9;\r
      for (const [qx, qy] of pts) {\r
        if (qx < ax0) ax0 = qx; if (qx > ax1) ax1 = qx;\r
        if (qy < ay0) ay0 = qy; if (qy > ay1) ay1 = qy;\r
      }\r
      const ox = (ax0 + ax1) / 2, oy = (ay0 + ay1) / 2;\r
      for (const q of pts) { q[0] -= ox; q[1] -= oy; }\r
    }\r
    maskCache.set(ck, pts);\r
    return pts;\r
  }\r
\r
  /* ---------- marks sampled straight from each brand's own logo path ---------- */\r
  const MARK_PATHS = {\r
    github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",\r
    x: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",\r
    instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",\r
    threads: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z",\r
    linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",\r
    css: "M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63",\r
    ios: "M1.1 6.05C.486 6.05 0 6.53 0 7.13A1.08 1.08 0 0 0 1.1 8.21C1.72 8.21 2.21 7.73 2.21 7.13C2.21 6.53 1.72 6.05 1.1 6.05M8.71 6.07C5.35 6.07 3.25 8.36 3.25 12C3.25 15.67 5.35 17.95 8.71 17.95C12.05 17.95 14.16 15.67 14.16 12C14.16 8.36 12.05 6.07 8.71 6.07M19.55 6.07C17.05 6.07 15.27 7.45 15.27 9.5C15.27 11.13 16.28 12.15 18.4 12.64L19.89 13C21.34 13.33 21.93 13.81 21.93 14.64C21.93 15.6 20.96 16.28 19.58 16.28C18.17 16.28 17.11 15.59 17 14.53H15C15.08 16.65 16.82 17.95 19.46 17.95C22.25 17.95 24 16.58 24 14.4C24 12.69 23 11.72 20.68 11.19L19.35 10.89C17.94 10.55 17.36 10.1 17.36 9.34C17.36 8.38 18.24 7.74 19.54 7.74C20.85 7.74 21.75 8.39 21.85 9.46H23.81C23.76 7.44 22.09 6.07 19.55 6.07M8.71 7.82C10.75 7.82 12.06 9.45 12.06 12C12.06 14.57 10.75 16.2 8.71 16.2C6.65 16.2 5.35 14.57 5.35 12C5.35 9.45 6.65 7.82 8.71 7.82M.111 9.31V17.76H2.1V9.31H.11Z",\r
    neuform: "M111.571 49.9795L84 64.7156L112.332 77.9309 M107.889 87.5876L77.9727 78.5118L88.6616 107.89 M78.6897 111.575L63.9536 84.0035L50.7383 112.335 M41.0796 107.89L50.1554 77.9739L20.7773 88.6627 M17.0924 78.6912L44.6636 63.9551L16.332 50.7398 M20.7812 41.0833L50.697 50.1591L40.0081 20.781 M49.9766 17.0959L64.7127 44.6672L77.928 16.3356 M87.5875 20.7808L78.5117 50.6965L107.89 40.0077",\r
    designcode: "M14 12H24C29.5228 12 34 16.4772 34 22C34 27.5228 29.5228 32 24 32H14V12Z M30.3581 14.3347C28.6503 12.9333 26.6553 12.0237 24.2764 12L14.2469 22L24.2764 32C26.6552 31.9762 28.6503 31.041 30.3581 29.6397C30.3166 29.5982 27.6374 27.0121 26.6669 26.0446C25.6965 25.0772 23.2779 22.7255 22.5501 22C22.5501 22 30.3166 14.3762 30.3581 14.3347Z"\r
  };\r
  /* one driver for every sampled mark; each brand is just a config */\r
  function drawMark(ctx, S, t, o, cfg) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * (cfg.fit ?? .88);\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.15 * Math.sin(t * .4), .13 * Math.sin(t * .31), cx, cy, R);\r
    const pts = pathDots(cfg.key, MARK_PATHS[cfg.key], o.mini ? (cfg.nMini ?? 12) : (cfg.n ?? 26), cfg.vb, cfg.stroke, cfg.invert, cfg.recenter);\r
    const wave = (((t * (cfg.speed ?? .4)) % 1 + 1) % 1) * 2.4 - 1.2;\r
    const dots = [];\r
    for (const [gx, gy] of pts) {\r
      let crest;\r
      if (cfg.motion === "scan") crest = Math.exp(-Math.pow(gy - wave, 2) / .05);\r
      else if (cfg.motion === "sweep") {\r
        const ph = ((Math.atan2(gy, gx) / TAU + .5 - t * .3) % 1 + 1) % 1;\r
        crest = Math.exp(-Math.pow(ph - .5, 2) / .014);\r
      } else crest = Math.exp(-Math.pow((gx - gy) * .5 - wave, 2) / .05);\r
      const [x, y, z] = p(gx, -gy, 0);\r
      const dep = (z + 1) / 2;\r
      const d = { x, y, z, r: (.78 + .72 * dep + .45 * crest) * rs, v: (cfg.v ?? .58) + .15 * dep + .3 * crest };\r
      if (cfg.grad) {\r
        const m = clamp01((gy + 1) / 2);\r
        d.c = [lerp(cfg.grad[0][0], cfg.grad[1][0], m),\r
               lerp(cfg.grad[0][1], cfg.grad[1][1], m),\r
               lerp(cfg.grad[0][2], cfg.grad[1][2], m)];\r
      }\r
      dots.push(d);\r
    }\r
    paint(ctx, dots, cfg.accent ?? null, cfg.accent ? .9 : 0, .3);\r
  }\r
  const mk = cfg => (ctx, S, t, o) => drawMark(ctx, S, t, o, cfg);\r
\r
  /* walk a real path at uniform arc length, so its lines come out as even dot runs */\r
  const walkCache = new Map();\r
  function pathWalk(key, d, spacing, ox, oy, sc) {\r
    const ck = "w" + key + "-" + spacing;\r
    if (walkCache.has(ck)) return walkCache.get(ck);\r
    const NS = "http://www.w3.org/2000/svg";\r
    const svg = document.createElementNS(NS, "svg");\r
    svg.setAttribute("width", "0");\r
    svg.setAttribute("height", "0");\r
    svg.style.cssText = "position:absolute;left:-9999px;top:0";\r
    document.body.appendChild(svg);\r
    const pts = [];\r
    for (const sub of d.split(/(?=M)/)) {          /* every subpath gets its own even queue */\r
      if (!sub.trim()) continue;\r
      const el = document.createElementNS(NS, "path");\r
      el.setAttribute("d", sub);\r
      svg.appendChild(el);\r
      const L = el.getTotalLength();\r
      if (!L) continue;\r
      const n = Math.max(2, Math.round(L / spacing));\r
      for (let i = 0; i < n; i++) {\r
        const q = el.getPointAtLength((i + .5) / n * L);\r
        pts.push([(q.x - ox) * sc, (q.y - oy) * sc]);\r
      }\r
    }\r
    svg.remove();\r
    walkCache.set(ck, pts);\r
    return pts;\r
  }\r
\r
  /* ============ DESIGNCODE — monogram in a dot field ============ */\r
  /* geometry is static, so build it once per size: the disc, minus a clearance\r
     around the monogram, plus the monogram itself. Normalised on the logo's own\r
     disc (centre 22,22 r 22 of its 44 viewBox) so the proportions are the logo's. */\r
  const dcCache = new Map();\r
  function dcGeom(mini) {\r
    const ck = mini ? "m" : "s";\r
    if (dcCache.has(ck)) return dcCache.get(ck);\r
    /* the monogram, walked evenly along its own outlines (logo's disc: centre 22,22 r 22 of 44) */\r
    const mark = pathWalk("designcode", MARK_PATHS.designcode, mini ? 3.1 : 1.5, 22, 22, 1 / 22);\r
    /* the disc of dots behind it, kept clear of the lines */\r
    const fg = mini ? .26 : .12, cl = mini ? .17 : .105, cl2 = cl * cl;\r
    const field = [];\r
    for (let gy = -1; gy <= 1; gy += fg) {\r
      for (let gx = -1; gx <= 1; gx += fg) {\r
        if (Math.hypot(gx, gy) > .97) continue;\r
        let near = false;\r
        for (const [mx2, my2] of mark) {\r
          const dx = gx - mx2, dy = gy - my2;\r
          if (dx * dx + dy * dy < cl2) { near = true; break; }\r
        }\r
        if (!near) field.push([gx, gy]);\r
      }\r
    }\r
    const geom = { mark, field };\r
    dcCache.set(ck, geom);\r
    return geom;\r
  }\r
  function drawDesignCode(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .82;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.12 * Math.sin(t * .38), .12 * Math.sin(t * .29), cx, cy, R);\r
    const { mark, field } = dcGeom(o.mini);\r
    const wave = (((t * .3) % 1 + 1) % 1) * 2.3 - 1.15;\r
    const dots = [];\r
    for (const [gx, gy] of field) {\r
      const [x, y, z] = p(gx, -gy, 0);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: (.7 + .58 * dep) * rs, v: .3 + .1 * dep, a: .82 });\r
    }\r
    for (const [gx, gy] of mark) {\r
      const crest = Math.exp(-Math.pow(gy - wave, 2) / .06);\r
      const [x, y, z] = p(gx, -gy, .05);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: (.9 + .75 * dep + .3 * crest) * rs, v: .78 + .1 * dep + .18 * crest });\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ AURA — the logo's own dot field ============ */\r
  /* [x, y, radius] for each circle in the Aura mark, normalised on its bounding box */\r
  const AURA_DOTS = [[-0.173, -0.959, 0.065], [-0.015, -0.963, 0.061], [0.138, -0.971, 0.052], [-0.264, -0.803, 0.059], [-0.103, -0.804, 0.058], [0.056, -0.807, 0.055], [0.207, -0.817, 0.044], [-0.336, -0.636, 0.064], [-0.172, -0.634, 0.067], [-0.012, -0.636, 0.064], [0.131, -0.655, 0.045], [0.284, -0.664, 0.036], [-0.417, -0.47, 0.068], [-0.291, -0.507, 0.032], [-0.143, -0.52, 0.018], [0.049, -0.49, 0.048], [0.201, -0.5, 0.038], [0.357, -0.506, 0.033], [-0.499, -0.313, 0.064], [-0.375, -0.351, 0.025], [-0.217, -0.355, 0.021], [0.131, -0.331, 0.045], [0.285, -0.339, 0.037], [0.439, -0.346, 0.03], [-0.589, -0.157, 0.058], [-0.456, -0.185, 0.03], [-0.298, -0.19, 0.025], [0.207, -0.17, 0.045], [0.361, -0.178, 0.036], [0.513, -0.187, 0.027], [-0.669, 0.002, 0.055], [-0.534, -0.024, 0.029], [0.291, -0.009, 0.043], [0.45, -0.012, 0.041], [0.598, -0.026, 0.026], [-0.755, 0.163, 0.054], [-0.611, 0.146, 0.036], [-0.457, 0.137, 0.028], [0.36, 0.145, 0.035], [0.523, 0.146, 0.036], [0.675, 0.136, 0.026], [-0.836, 0.322, 0.05], [-0.681, 0.315, 0.043], [-0.524, 0.31, 0.039], [-0.355, 0.316, 0.045], [-0.196, 0.314, 0.043], [-0.038, 0.31, 0.038], [0.117, 0.303, 0.032], [0.265, 0.289, 0.018], [0.442, 0.304, 0.032], [0.601, 0.301, 0.03], [0.759, 0.297, 0.025], [-0.924, 0.48, 0.047], [-0.765, 0.477, 0.044], [-0.588, 0.492, 0.058], [-0.43, 0.488, 0.055], [-0.3, 0.456, 0.023], [-0.118, 0.476, 0.043], [0.035, 0.468, 0.035], [0.197, 0.467, 0.034], [0.353, 0.462, 0.028], [0.516, 0.463, 0.029], [0.677, 0.462, 0.029], [0.832, 0.455, 0.022], [-1.0, 0.643, 0.048], [-0.839, 0.642, 0.047], [-0.675, 0.645, 0.05], [-0.527, 0.631, 0.035], [0.123, 0.632, 0.037], [0.277, 0.625, 0.029], [0.437, 0.623, 0.028], [0.599, 0.623, 0.028], [0.757, 0.619, 0.024], [0.918, 0.618, 0.023], [-0.92, 0.808, 0.051], [-0.762, 0.804, 0.047], [0.357, 0.79, 0.033], [0.517, 0.787, 0.03], [0.676, 0.785, 0.028], [0.835, 0.782, 0.024], [1.0, 0.785, 0.028], [-0.995, 0.971, 0.053], [-0.835, 0.97, 0.051], [0.604, 0.951, 0.033], [0.761, 0.947, 0.028], [0.926, 0.95, 0.031]];\r
  function drawAura(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .63;\r
    const rs = rscale(S) * (o.mini ? 1.7 : 1);\r
    const p = proj(.14 * Math.sin(t * .36), .12 * Math.sin(t * .28), cx, cy, R);\r
    /* an aura travels outward through the field */\r
    const ring = (((t * .32) % 1 + 1) % 1) * 2.2 - .2;\r
    const dots = [];\r
    const step = o.mini ? 2 : 1;\r
    for (let i = 0; i < AURA_DOTS.length; i += step) {\r
      const [gx, gy, gr] = AURA_DOTS[i];\r
      const d0 = Math.hypot(gx, gy);\r
      const glow = Math.exp(-Math.pow(d0 - ring, 2) / .045);\r
      const [x, y, z] = p(gx, -gy, 0);\r
      const dep = (z + 1) / 2;\r
      dots.push({\r
        x, y, z,\r
        r: Math.max(.4, gr * R * .92) + (.25 * dep + .5 * glow) * rs,\r
        v: .5 + .12 * dep + .36 * glow\r
      });\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ FLOWER (study) — tapered petal bloom ============ */\r
  function drawFlower(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .92;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.12 * Math.sin(t * .34), .12 * Math.sin(t * .27), cx, cy, R);\r
    const petals = 6, spin = t * .15;\r
    const open = .9 + .1 * Math.sin(t * .8);           /* the bloom breathes */\r
    const a = .42, b = .335;                           /* petal half-length / half-width */\r
    const mid = .53 * open;                            /* petal centre, measured from the middle */\r
    const gap = o.mini ? .17 : .076;\r
    const dots = [];\r
    for (let k = 0; k < petals; k++) {\r
      const th = spin + k / petals * TAU;\r
      const ca = Math.cos(th), sa = Math.sin(th);\r
      const lean = .5 + .5 * Math.sin(t * .9 + k * 1.05);\r
      for (let u = -a; u <= a; u += gap) {\r
        /* teardrop: pinched toward the centre, full at the outer end */\r
        const bw = b * (.5 + .5 * (u + a) / (2 * a));\r
        for (let v = -bw; v <= bw; v += gap) {\r
          const q = Math.pow(Math.abs(u / a), 2.8) + Math.pow(Math.abs(v / bw), 2.4);\r
          if (q > 1) continue;\r
          const rad = mid + u;\r
          const gx = rad * ca - v * sa, gy = rad * sa + v * ca;\r
          const [x, y, z] = p(gx, -gy, .05 * (1 - q));\r
          const dep = (z + 1) / 2;\r
          const rim = clamp01(q);\r
          dots.push({\r
            x, y, z,\r
            r: (.68 + .6 * dep + .3 * rim) * rs,\r
            v: .48 + .13 * dep + .26 * rim + .1 * lean,\r
            a: .7 + .24 * rim\r
          });\r
        }\r
      }\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ DREAMCUT — the blossom ============ */\r
  function drawDreamCut(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .88;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.11 * Math.sin(t * .33), .11 * Math.sin(t * .26), cx, cy, R);\r
    const petals = 6, spin = t * .14;\r
    const breathe = 1 + .04 * Math.sin(t * .9);\r
    /* six round lobes, spaced so they overlap into a scalloped blossom */\r
    const d = .46 * breathe, rp = .41 * breathe, hole = .11;\r
    const pc = [];\r
    for (let k = 0; k < petals; k++) {\r
      const th = spin + k / petals * TAU;\r
      pc.push([Math.cos(th) * d, Math.sin(th) * d]);\r
    }\r
    const gap = o.mini ? .2 : .1;\r
    const glow = (((t * .3) % 1 + 1) % 1) * TAU;      /* a highlight travels round the bloom */\r
    const dots = [];\r
    const lit = (gx, gy) => .5 + .5 * Math.cos(Math.atan2(gy, gx) - glow);\r
    /* dim fill: the union of the six lobes */\r
    for (let gy = -1; gy <= 1; gy += gap) {\r
      for (let gx = -1; gx <= 1; gx += gap) {\r
        if (Math.hypot(gx, gy) < hole) continue;       /* the dark centre */\r
        let bd = 9;\r
        for (let k = 0; k < petals; k++) {\r
          const dd = Math.hypot(gx - pc[k][0], gy - pc[k][1]);\r
          if (dd < bd) bd = dd;\r
        }\r
        if (bd > rp) continue;\r
        const [x, y, z] = p(gx, -gy, .03);\r
        const dep = (z + 1) / 2;\r
        const l = lit(gx, gy);\r
        dots.push({ x, y, z, r: (.58 + .45 * dep) * rs, v: .27 + .09 * dep + .15 * l * l, a: .66 });\r
      }\r
    }\r
    /* each petal's own edge, so the six lobes read as petals and not one blob */\r
    const per = o.mini ? 10 : 26;\r
    for (let k = 0; k < petals; k++) {\r
      for (let i = 0; i < per; i++) {\r
        const a = i / per * TAU;\r
        const gx = pc[k][0] + Math.cos(a) * rp, gy = pc[k][1] + Math.sin(a) * rp;\r
        if (Math.hypot(gx, gy) < hole) continue;\r
        const [x, y, z] = p(gx, -gy, .06);\r
        const dep = (z + 1) / 2;\r
        const l = lit(gx, gy);\r
        dots.push({ x, y, z, r: (.88 + .78 * dep) * rs, v: .66 + .12 * dep + .26 * l * l });\r
      }\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ EMAIL — the envelope, flap lifting ============ */\r
  function drawEmail(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .8;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.14 * Math.sin(t * .4), .14 * Math.sin(t * .3), cx, cy, R);\r
    /* gy runs downward here, so -h is the top edge */\r
    const w = .88, h = .6, r = .24;\r
    /* opens, holds, shuts again */\r
    const cyc = ((t * .3) % 1 + 1) % 1;\r
    const lift = smooth(Math.sin(clamp01(cyc * 1.5) * Math.PI));\r
    /* the letter only shows once the flap has actually lifted */\r
    const show = clamp01((lift - .2) / .3);\r
    const step = o.mini ? .28 : .128;                 /* spaced like the cube's edges */\r
    const dots = [];\r
    /* one dot, cube-weighted: bigger and brighter as it comes forward */\r
    const dot = (gx, gy, z0, v, mul) => {\r
      const [x, y, z] = p(gx, -gy, z0 || 0);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: (.82 + 1.5 * dep) * rs, v: v + .44 * dep, a: (.62 + .38 * dep) * (mul ?? 1) });\r
    };\r
    const node = (gx, gy, z0, mul) => {              /* the cube's brighter corner anchors */\r
      const [x, y, z] = p(gx, -gy, z0 || 0);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: (1.22 + 1.5 * dep) * rs, v: .62 + .4 * dep, a: (.68 + .32 * dep) * (mul ?? 1) });\r
    };\r
    const line = (ax, ay, bx, by, v, z0, mul) => {\r
      const L = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.round(L / step));\r
      for (let i = 0; i <= n; i++) {\r
        const f = i / n;\r
        dot(ax + (bx - ax) * f, ay + (by - ay) * f, z0, v, mul);\r
      }\r
    };\r
    /* rounded envelope body, walked at even spacing */\r
    const body = [];\r
    const arc = (ax, ay, a0, a1) => {\r
      for (let i = 0; i <= 5; i++) {\r
        const a = a0 + (a1 - a0) * i / 5;\r
        body.push([ax + Math.cos(a) * r, ay + Math.sin(a) * r]);\r
      }\r
    };\r
    body.push([-w + r, -h], [w - r, -h]);\r
    arc(w - r, -h + r, -Math.PI / 2, 0);\r
    body.push([w, h - r]);\r
    arc(w - r, h - r, 0, Math.PI / 2);\r
    body.push([-w + r, h]);\r
    arc(-w + r, h - r, Math.PI / 2, Math.PI);\r
    body.push([-w, -h + r]);\r
    arc(-w + r, -h + r, Math.PI, Math.PI * 1.5);\r
    let per = 0;\r
    for (let i = 0; i < body.length; i++) {\r
      const a = body[i], b = body[(i + 1) % body.length];\r
      per += Math.hypot(b[0] - a[0], b[1] - a[1]);\r
    }\r
    const bodyPath = perimeter(body);\r
    const N = Math.max(8, Math.round(per / step));\r
    for (let i = 0; i < N; i++) {\r
      const [gx, gy] = bodyPath((i + .5) / N);\r
      dot(gx, gy, 0, .5);\r
    }\r
    /* anchors where the four corners turn */\r
    const kx = w - r * .3, ky = h - r * .3;\r
    node(-kx, -ky); node(kx, -ky); node(kx, ky); node(-kx, ky);\r
    /* the letter: hidden while shut, rising into view as the flap opens */\r
    if (show > .02) {\r
      const lw = w * .6, lh = h * .62, lr = .1, lz = -.06;\r
      const ly = 0;                                 /* sits centred; the flap does the revealing */\r
      line(-lw + lr, ly - lh, lw - lr, ly - lh, .56, lz, show);\r
      line(-lw + lr, ly + lh, lw - lr, ly + lh, .56, lz, show);\r
      line(-lw, ly - lh + lr, -lw, ly + lh - lr, .56, lz, show);\r
      line(lw, ly - lh + lr, lw, ly + lh - lr, .56, lz, show);\r
      if (!o.mini) {                                  /* a couple of written lines */\r
        line(-lw * .55, ly - lh * .3, lw * .55, ly - lh * .3, .5, lz, show);\r
        line(-lw * .55, ly + lh * .12, lw * .28, ly + lh * .12, .5, lz, show);\r
      }\r
      node(-lw, ly - lh, lz, show); node(lw, ly - lh, lz, show);\r
    }\r
    /* the flap: creased along the top edge, dipping in when shut, swinging up when open */\r
    const apex = lerp(.34 * h, -1.5 * h, lift);\r
    const fx = w - r * .4, fy = -h + r * .1;\r
    line(-fx, fy, 0, apex, .6, .07);\r
    line(fx, fy, 0, apex, .6, .07);\r
    node(0, apex, .08);\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ OPENAI — the rosette, blooming ============ */\r
  function drawOpenAI(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .9;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.12 * Math.sin(t * .38), .12 * Math.sin(t * .29), cx, cy, R);\r
    const pts = pathDots("openai", OPENAI_PATH, o.mini ? 14 : 34);\r
    /* furls shut and opens again; the outer petals swirl further than the middle */\r
    const cyc = ((t * .28) % 1 + 1) % 1;\r
    const open = smooth(Math.sin(cyc * Math.PI));\r
    const scl = .5 + .5 * open;\r
    const dots = [];\r
    for (const [gx0, gy0] of pts) {\r
      const r0 = Math.hypot(gx0, gy0), th = Math.atan2(gy0, gx0);\r
      const a = th + (1 - open) * 1.5 * r0 + t * .1;\r
      const rr = r0 * scl;\r
      const [x, y, z] = p(Math.cos(a) * rr, -Math.sin(a) * rr, 0);\r
      const dep = (z + 1) / 2;\r
      dots.push({\r
        x, y, z,\r
        r: (.78 + .7 * dep + .4 * r0 * open) * rs,\r
        v: .5 + .16 * dep + .28 * r0 * open\r
      });\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ NEUFORM — eight chevrons ============ */\r
  function drawNeuform(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .88;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.13 * Math.sin(t * .36), .12 * Math.sin(t * .28), cx, cy, R);\r
    /* the mark is drawn in strokes, so walk it evenly rather than sampling a fill */\r
    const pts = pathWalk("neuform", MARK_PATHS.neuform, o.mini ? 6.5 : 2.9, 64, 64, 1 / 64);\r
    const spin = t * .12, cs = Math.cos(spin), sn = Math.sin(spin);\r
    /* light pushes outward through the eight arms */\r
    const wave = (((t * .34) % 1 + 1) % 1) * 1.55 - .1;\r
    const dots = [];\r
    for (const [gx0, gy0] of pts) {\r
      const gx = gx0 * cs - gy0 * sn, gy = gx0 * sn + gy0 * cs;\r
      const rr = Math.hypot(gx, gy);\r
      const crest = Math.exp(-Math.pow(rr - wave, 2) / .035);\r
      const [x, y, z] = p(gx, -gy, 0);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: (.8 + .7 * dep + .55 * crest) * rs, v: .48 + .14 * dep + .34 * crest });\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ UI — the panel ============ */\r
  function drawUI(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .84;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.15 * Math.sin(t * .34), .14 * Math.sin(t * .27), cx, cy, R);\r
    const step = o.mini ? .3 : .13;\r
    const dots = [];\r
    const dot = (gx, gy, v, mul) => {\r
      const [x, y, z] = p(gx, -gy, 0);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: (.8 + 1.45 * dep) * rs, v: v + .42 * dep, a: (.6 + .4 * dep) * (mul ?? 1) });\r
    };\r
    const line = (ax, ay, bx, by, v, mul) => {\r
      const L = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.round(L / step));\r
      for (let i = 0; i <= n; i++) {\r
        const f = i / n;\r
        dot(ax + (bx - ax) * f, ay + (by - ay) * f, v, mul);\r
      }\r
    };\r
    const w = .84, h = .64, r = .16, bar = -h + .3, side = -w + .42;\r
    /* the window frame */\r
    line(-w + r, -h, w - r, -h, .5); line(-w + r, h, w - r, h, .5);\r
    line(-w, -h + r, -w, h - r, .5); line(w, -h + r, w, h - r, .5);\r
    for (const [ax, ay, a0] of [[w - r, -h + r, -Math.PI / 2], [w - r, h - r, 0], [-w + r, h - r, Math.PI / 2], [-w + r, -h + r, Math.PI]])\r
      for (let i = 0; i <= 4; i++) {\r
        const a = a0 + i / 4 * (Math.PI / 2);\r
        dot(ax + Math.cos(a) * r, ay + Math.sin(a) * r, .5);\r
      }\r
    line(-w, bar, w, bar, .46);                      /* title bar */\r
    line(side, bar, side, h, .42);                   /* sidebar */\r
    if (!o.mini) { dot(-w + .17, -h + .15, .8); dot(-w + .3, -h + .15, .8); }\r
    /* content rows light up in turn, like a panel filling in */\r
    const rows = o.mini ? 2 : 3;\r
    for (let i = 0; i < rows; i++) {\r
      const yy = bar + .22 + i * .24;\r
      const pulse = .5 + .5 * Math.sin(t * 1.5 - i * 1.1);\r
      line(side + .16, yy, w - .16 - (i === rows - 1 ? .28 : 0), yy, .36 + .3 * pulse);\r
    }\r
    /* and a nav item on the sidebar */\r
    if (!o.mini) for (let i = 0; i < 2; i++) {\r
      const yy = bar + .28 + i * .3;\r
      line(-w + .14, yy, side - .12, yy, .34 + .22 * (.5 + .5 * Math.sin(t * 1.5 - i * 1.1 - .6)));\r
    }\r
    paint(ctx, dots, o.accent, .86, .3);\r
  }\r
\r
  /* ============ UX — the journey ============ */\r
  const uxCurve = u => [-.82 + 1.64 * u, .40 * Math.cos(u * Math.PI) - .17 * Math.sin(u * TAU)];\r
  function drawUX(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .86;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.15 * Math.sin(t * .33), .14 * Math.sin(t * .26), cx, cy, R);\r
    const dots = [];\r
    const dot = (gx, gy, v, size, mul) => {\r
      const [x, y, z] = p(gx, -gy, 0);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: ((size ?? .8) + 1.4 * dep) * rs, v: v + .4 * dep, a: (.6 + .4 * dep) * (mul ?? 1) });\r
    };\r
    /* the path itself, evenly spaced */\r
    const N = o.mini ? 13 : 34;\r
    for (let i = 0; i <= N; i++) {\r
      const u = i / N, q = uxCurve(u);\r
      /* a traveller runs the route */\r
      const head = (((t * .32) % 1 + 1) % 1);\r
      const d = Math.abs(u - head);\r
      const crest = Math.exp(-d * d / .006);\r
      dot(q[0], q[1], .38 + .38 * crest, .78 + .5 * crest);\r
    }\r
    /* waypoints along the way */\r
    for (const u of (o.mini ? [.5] : [.06, .5, .94])) {\r
      const q = uxCurve(u);\r
      const ring = o.mini ? 5 : 9, rr = .13;\r
      for (let i = 0; i < ring; i++) {\r
        const a = i / ring * TAU;\r
        dot(q[0] + Math.cos(a) * rr, q[1] + Math.sin(a) * rr, .58, .78);\r
      }\r
    }\r
    /* an arrowhead where the route ends */\r
    if (!o.mini) {\r
      const e = uxCurve(1), b = uxCurve(.93);\r
      const ang = Math.atan2(e[1] - b[1], e[0] - b[0]);\r
      for (const s2 of [-1, 1]) for (let i = 1; i <= 3; i++) {\r
        const a = ang + Math.PI + s2 * .62, f = i / 3 * .2;\r
        dot(e[0] + Math.cos(a) * f, e[1] + Math.sin(a) * f, .66);\r
      }\r
    }\r
    paint(ctx, dots, o.accent, .86, .3);\r
  }\r
\r
  /* ============ CODEX — prompt blob ============ */\r
  const CODEX_CHEV = [[-.30, -.34], [.07, 0], [-.30, .34]];   /* the '>' , y down */\r
  const CODEX_BAR = [[.11, .30], [.43, .30]];                 /* the '_' */\r
  function segDist(px, py, ax, ay, bx, by) {\r
    const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;\r
    let u = L2 ? ((px - ax) * dx + (py - ay) * dy) / L2 : 0;\r
    u = u < 0 ? 0 : u > 1 ? 1 : u;\r
    return Math.hypot(px - (ax + dx * u), py - (ay + dy * u));\r
  }\r
  function drawCodex(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .92;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(.13 * Math.sin(t * .42), .13 * Math.sin(t * .31), cx, cy, R);\r
    const lobes = 6, spin = t * .2;\r
    const amp = .1 + .03 * Math.sin(t * 1.15);\r
    const rad = th => .76 * (1 + amp * Math.cos(lobes * (th - spin)));\r
    /* the underscore blinks like a terminal caret */\r
    const ph = ((t / 1.15) % 1 + 1) % 1;\r
    const blink = ph < .58 ? 1 : ph < .68 ? 1 - (ph - .58) / .1 : ph < .9 ? 0 : (ph - .9) / .1;\r
    const light = [186, 186, 252], deep = [104, 96, 246];\r
    const dots = [];\r
    const gap = o.mini ? .28 : .112;\r
    const clr = o.mini ? .1 : .108;\r
    const chevD = (x, y) => Math.min(\r
      segDist(x, y, CODEX_CHEV[0][0], CODEX_CHEV[0][1], CODEX_CHEV[1][0], CODEX_CHEV[1][1]),\r
      segDist(x, y, CODEX_CHEV[1][0], CODEX_CHEV[1][1], CODEX_CHEV[2][0], CODEX_CHEV[2][1]));\r
    const barD = (x, y) => segDist(x, y, CODEX_BAR[0][0], CODEX_BAR[0][1], CODEX_BAR[1][0], CODEX_BAR[1][1]);\r
    for (let gy = -1; gy <= 1; gy += gap) {\r
      for (let gx = -1; gx <= 1; gx += gap) {\r
        const d = Math.hypot(gx, gy);\r
        if (!d || d > rad(Math.atan2(gy, gx))) continue;\r
        if (chevD(gx, gy) < clr || barD(gx, gy) < clr * .92) continue;   /* leave room for the glyphs */\r
        const [x, y, z] = p(gx, -gy, 0);\r
        const dep = (z + 1) / 2, m = clamp01((gy + .85) / 1.7);\r
        dots.push({\r
          x, y, z, r: (.9 + 1.05 * dep) * rs, a: .95,\r
          v: .8 - .12 * m,\r
          c: [lerp(light[0], deep[0], m), lerp(light[1], deep[1], m), lerp(light[2], deep[2], m)]\r
        });\r
      }\r
    }\r
    /* the prompt itself, in white */\r
    const step = o.mini ? .13 : .052;\r
    const glyph = (ax, ay, bx, by, alpha) => {\r
      const L = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.round(L / step));\r
      for (let i = 0; i <= n; i++) {\r
        const f = i / n, gx = ax + (bx - ax) * f, gy = ay + (by - ay) * f;\r
        const [x, y, z] = p(gx, -gy, .06);\r
        dots.push({ x, y, z, r: (1.15 + 1.1 * ((z + 1) / 2)) * rs, v: .97, a: alpha, c: [255, 255, 255] });\r
      }\r
    };\r
    glyph(CODEX_CHEV[0][0], CODEX_CHEV[0][1], CODEX_CHEV[1][0], CODEX_CHEV[1][1], 1);\r
    glyph(CODEX_CHEV[1][0], CODEX_CHEV[1][1], CODEX_CHEV[2][0], CODEX_CHEV[2][1], 1);\r
    if (blink > .02) glyph(CODEX_BAR[0][0], CODEX_BAR[0][1], CODEX_BAR[1][0], CODEX_BAR[1][1], blink);\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  /* ============ SWIFT — the bird ============ */\r
  function drawSwift(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .88;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    /* a slow bank, as if riding an updraft */\r
    const p = proj(.2 * Math.sin(t * .43), .18 * Math.sin(t * .31) - .04, cx, cy, R);\r
    const pts = pathDots("swift", SWIFT_PATH, o.mini ? 11 : 27);\r
    const bob = .035 * Math.sin(t * .95);\r
    const wave = (((t * .4) % 1 + 1) % 1) * 2.4 - 1.2;\r
    const dots = [];\r
    for (const [gx, gy] of pts) {\r
      /* crest sweeps tail-to-beak along the bird's diagonal */\r
      const u = (gx - gy) * .5;\r
      const crest = Math.exp(-Math.pow(u - wave, 2) / .05);\r
      const [x, y, z] = p(gx, -gy + bob, 0);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: (.75 + .8 * dep + .45 * crest) * rs, v: .6 + .16 * dep + .26 * crest });\r
    }\r
    paint(ctx, dots, o.accent, .92, .3);\r
  }\r
\r
  /* ============ FRAMER — letter morph ============ */\r
  const FRAMER_PTS = (() => {\r
    /* dot fill of the logo's three sections; each one carries its own diagonal (viewBox 24) */\r
    const pts = [], g = 1.72;\r
    for (let y = .9; y <= 7.4; y += g)                    /* top: left edge runs down to (12,8) */\r
      for (let x = 4 + y; x <= 19.4; x += g) pts.push([x, y, 0]);\r
    for (let y = 8.9; y <= 15.4; y += g)                  /* middle: right edge runs out to (20,16) */\r
      for (let x = 4.9; x <= 12 + (y - 8); x += g) pts.push([x, y, 1]);\r
    for (let y = 16.9; y <= 23.4; y += g)                 /* bottom: left edge runs down to (12,24) */\r
      for (let x = 4 + (y - 16); x <= 11.9; x += g) pts.push([x, y, 2]);\r
    return pts;\r
  })();\r
  function drawFramer(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .8;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const list = o.mini ? FRAMER_PTS.filter((_, i) => i % 2 === 0) : FRAMER_PTS;\r
    const N = list.length;\r
    /* cycle: sphere -> letter -> sphere (phase-shifted against the Figma orb) */\r
    const T = 7, u = (((t * .9 + 3.5) % T) + T) % T;\r
    let m;\r
    if (u < 2.8) m = 0;\r
    else if (u < 3.7) m = smooth((u - 2.8) / .9);\r
    else if (u < 5.6) m = 1;\r
    else if (u < 6.5) m = 1 - smooth((u - 5.6) / .9);\r
    else m = 0;\r
    const p = proj(t * .5, .32 + .1 * Math.sin(t * .35), cx, cy, R);\r
    const dots = [];\r
    for (let i = 0; i < N; i++) {\r
      const [lx0, ly0, sec] = list[i];\r
      const f = fib(i, N);\r
      const [sx, sy, sz] = p(f[0], f[1], f[2]);\r
      const sway = .012 * Math.sin(t * 1.4 + sec * 2.1) * (sec === 1 ? -1 : 1);\r
      const lx = cx + ((lx0 - 12) / 12 * .95 + sway) * R * 1.02;\r
      const ly = cy + ((ly0 - 12) / 12 * .95) * R * 1.02;\r
      const x = lerp(sx, lx, m), y = lerp(sy, ly, m), z = lerp(sz, sec * .05 - .08, m);\r
      const dep = (z + 1) / 2;\r
      dots.push({\r
        x, y, z,\r
        r: (.8 + 1.35 * lerp(dep, .85, m)) * rs,\r
        v: lerp(.42 + .48 * dep, .87, m)\r
      });\r
    }\r
    paint(ctx, dots, o.accent, .9, .3);\r
  }\r
\r
  /* ============ BLUE ORB (study) — band shift ============ */\r
  function drawBands(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .8;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    const p = proj(t * .08, .35, cx, cy, R);\r
    const perRing = o.mini ? 14 : 22;\r
    const bands = [-.58, 0, .58];\r
    const sub = o.mini ? [0] : [-.09, 0, .09];\r
    /* eased 90-degree snap every few beats, alternating direction per band */\r
    const beat = 2.4, w = t / beat, step = Math.floor(w), f = w - step;\r
    const snapped = step + smooth(clamp01(f * 2.2));\r
    const snapPulse = Math.sin(clamp01(f * 2.2) * Math.PI);\r
    const dots = [];\r
    for (let b = 0; b < 3; b++) {\r
      const dir = b % 2 ? -1 : 1;\r
      const phase = dir * (snapped * Math.PI / 2 + t * .18) + b * .8;\r
      const hot = (step % 3 === b ? 1 : .25) * snapPulse;\r
      for (const so of sub) {\r
        const yy = bands[b] + so;\r
        const rad = Math.sqrt(Math.max(0, 1 - yy * yy)) * .96;\r
        for (let j = 0; j < perRing; j++) {\r
          const th = j / perRing * TAU + phase;\r
          const [x, y, z] = p(Math.cos(th) * rad, yy, Math.sin(th) * rad);\r
          const dep = (z + 1) / 2;\r
          dots.push({\r
            x, y, z,\r
            r: (.7 + 1.5 * dep + .45 * hot) * rs,\r
            v: .4 + .48 * dep + .16 * hot,\r
            a: .45 + .55 * dep\r
          });\r
        }\r
      }\r
    }\r
    paint(ctx, dots, o.accent, .9, .3);\r
  }\r
\r
  /* ============ BOOK COVERS (study) — a closed book with a mark stamped on it ============ */\r
  /* the mark is laid onto the cover plane, so it takes the book's perspective */\r
  function drawBookCover(ctx, S, t, o, cfg) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .9;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    /* a gentle three-quarter that drifts, so the cover turns through the light */\r
    const yaw = .55 + .13 * Math.sin(t * .28);\r
    const p = proj(yaw, .34 + .06 * Math.sin(t * .41), cx, cy, R);\r
    const w = .54, h = .72, d = .15;          /* half width / height / half thickness */\r
    const gapE = o.mini ? .33 : .155;         /* the cube's dot step */\r
    const dots = [];\r
    const dot = (gx, gy, gz, v, mul, col) => {\r
      const [x, y, z] = p(gx, gy, gz);\r
      const dep = (z + 1) / 2;\r
      const q = { x, y, z, r: (.8 + 1.5 * dep) * rs, v: v + .44 * dep, a: (.58 + .42 * dep) * (mul ?? 1) };\r
      if (col) q.c = col;\r
      dots.push(q);\r
    };\r
    const node = (gx, gy, gz, mul) => {\r
      const [x, y, z] = p(gx, gy, gz);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: (1.2 + 1.5 * dep) * rs, v: .52 + .4 * dep, a: (.62 + .38 * dep) * (mul ?? 1) });\r
    };\r
    const edge = (a, b, v, mul) => {\r
      const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);\r
      const k = Math.max(2, Math.round(L / gapE));\r
      for (let i = 0; i < k; i++) {\r
        const f = (i + .5) / k;\r
        dot(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, v, mul);\r
      }\r
    };\r
    /* the closed slab */\r
    const V = [];\r
    for (const sx of [-w, w]) for (const sy of [-h, h]) for (const sz of [-d, d]) V.push([sx, sy, sz]);\r
    const ix = (a, b, c) => (a ? 4 : 0) + (b ? 2 : 0) + (c ? 1 : 0);\r
    const E = [];\r
    for (const a of [0, 1]) for (const b of [0, 1]) E.push([ix(a, b, 0), ix(a, b, 1)]);\r
    for (const a of [0, 1]) for (const c of [0, 1]) E.push([ix(a, 0, c), ix(a, 1, c)]);\r
    for (const b of [0, 1]) for (const c of [0, 1]) E.push([ix(0, b, c), ix(1, b, c)]);\r
    for (const [i, j] of E) edge(V[i], V[j], .45);\r
    for (const q of V) node(q[0], q[1], q[2]);\r
    /* page edges along the fore-edge, away from the spine */\r
    if (!o.mini) for (const pz of [-d * .5, 0, d * .5])\r
      edge([w, -h * .9, pz], [w, h * .9, pz], .34);\r
    /* the mark, stamped on the front cover */\r
    const front = d + .02, sp = w * .78;\r
    /* as the book turns, a highlight rakes across the cover */\r
    for (const [u, v, weight, col] of cfg.marks(t, o)) {\r
      const rake = .55 + .45 * Math.cos(u * 2.1 - yaw * 3.4);\r
      dot(u * sp, -v * sp, front, (cfg.base ?? .5) * weight + .26 * weight * rake, 1, col || cfg.col);\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
  /* Claude's spark burst, flattened onto the cover */\r
  const claudeCoverMarks = (t, o) => {\r
    const out = [], rays = o.mini ? 8 : 11, per = o.mini ? 3 : 5;\r
    for (let k = 0; k < rays; k++) {\r
      const a = k / rays * TAU + t * .1 + (hash(k, 3.1) - .5) * .28;\r
      const pulse = .5 + .5 * Math.sin(t * 1.7 - k * 1.13);\r
      const L = (.6 + .38 * hash(k, 7.7)) * (.82 + .24 * pulse * pulse);\r
      for (let j = 0; j < per; j++) {\r
        const f = (j + .8) / per;\r
        out.push([Math.cos(a) * L * f, Math.sin(a) * L * f, .62 + .3 * f + .2 * pulse]);\r
      }\r
    }\r
    out.push([0, 0, 1.25]);\r
    return out;\r
  };\r
  /* OpenAI's rosette, stamped still like a foil block */\r
  const openaiCoverMarks = (t, o) => {\r
    const pts = pathDots("openai", OPENAI_PATH, o.mini ? 10 : 17);\r
    const breathe = 1 + .02 * Math.sin(t * .8);\r
    return pts.map(([gx, gy]) => [gx * .78 * breathe, gy * .78 * breathe, .9]);\r
  };\r
\r
  /* ---- 2-D mark geometry for the book covers: still stamps, built once and cached ---- */\r
  const coverCache = new Map();\r
  const cov = (key, build) => {\r
    if (!coverCache.has(key)) coverCache.set(key, build());\r
    return coverCache.get(key);\r
  };\r
  /* lay dots along a segment */\r
  const covSeg = (out, ax, ay, bx, by, step, w, col) => {\r
    const L = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.round(L / step));\r
    for (let i = 0; i <= n; i++) {\r
      const f = i / n;\r
      out.push([ax + (bx - ax) * f, ay + (by - ay) * f, w, col]);\r
    }\r
  };\r
  /* sample a real logo path straight onto the cover */\r
  const covPath = (key, d, N, sc, vb, stroke, inv, rc) =>\r
    pathDots("cov" + key, d, N, vb, stroke, inv, rc).map(([x, y]) => [x * sc, y * sc, .92]);\r
\r
  const COVER_MARKS = {\r
    openai: () => cov("openai", () => covPath("openai", OPENAI_PATH, 17, .78)),\r
    swift: () => cov("swift", () => covPath("swift", SWIFT_PATH, 16, .8)),\r
    github: () => cov("github", () => covPath("github", MARK_PATHS.github, 18, .8, 24, 0, "circle", 1)),\r
    linkedin: () => cov("linkedin", () => covPath("linkedin", MARK_PATHS.linkedin, 18, .76, 24, 0, "box", 1)),\r
    x: () => cov("x", () => covPath("x", MARK_PATHS.x, 16, .72)),\r
    instagram: () => cov("instagram", () => covPath("instagram", MARK_PATHS.instagram, 17, .78)),\r
    threads: () => cov("threads", () => covPath("threads", MARK_PATHS.threads, 17, .78)),\r
    designcode: () => cov("designcode", () =>\r
      pathWalk("dcCover", MARK_PATHS.designcode, 1.9, 22, 22, 1 / 22).map(([x, y]) => [x * 1.55, y * 1.55, .95])),\r
    framer: () => cov("framer", () =>\r
      FRAMER_PTS.map(([x, y]) => [(x - 12) / 12 * .78, (y - 12) / 12 * .78, .92])),\r
    aura: () => cov("aura", () =>\r
      AURA_DOTS.map(([x, y, r]) => [x * .82, y * .82, .6 + 5 * r])),\r
    css: () => cov("css", () => covPath("css", MARK_PATHS.css, 19, .8, 24, 0, "box", 1)),\r
    ios: () => cov("ios", () => covPath("ios", MARK_PATHS.ios, 20, .86)),\r
    neuform: () => cov("neuform", () =>\r
      pathWalk("nfCover", MARK_PATHS.neuform, 3.1, 64, 64, 1 / 64).map(([x, y]) => [x * .84, y * .84, .95])),\r
    ui: () => cov("ui", () => {\r
      const o = [], w = .74, h = .56, bar = -h + .26, side = -w + .36;\r
      covSeg(o, -w, -h, w, -h, .1, .92); covSeg(o, w, -h, w, h, .1, .92);\r
      covSeg(o, w, h, -w, h, .1, .92); covSeg(o, -w, h, -w, -h, .1, .92);\r
      covSeg(o, -w, bar, w, bar, .1, .9);\r
      covSeg(o, side, bar, side, h, .1, .86);\r
      for (let i = 0; i < 3; i++) covSeg(o, side + .14, bar + .2 + i * .2, w - .14, bar + .2 + i * .2, .1, .8);\r
      return o;\r
    }),\r
    ux: () => cov("ux", () => {\r
      const o = [];\r
      for (let i = 0; i <= 30; i++) { const q = uxCurve(i / 30); o.push([q[0] * .82, q[1] * .82, .9]); }\r
      for (const u of [.06, .5, .94]) {\r
        const q = uxCurve(u);\r
        for (let i = 0; i < 9; i++) {\r
          const a = i / 9 * TAU;\r
          o.push([(q[0] + Math.cos(a) * .13) * .82, (q[1] + Math.sin(a) * .13) * .82, 1]);\r
        }\r
      }\r
      return o;\r
    }),\r
    codex: () => cov("codex", () => {\r
      const o = [];\r
      covSeg(o, -.4, -.44, .1, 0, .075, .95);          /* the '>' */\r
      covSeg(o, .1, 0, -.4, .44, .075, .95);\r
      covSeg(o, .17, .4, .62, .4, .075, .95);          /* the '_' */\r
      return o;\r
    }),\r
    cursor: () => cov("cursor", () => {\r
      const o = [], P = ARROW_CLEAN;\r
      for (let i = 0; i < P.length; i++) {\r
        const a = P[i], b = P[(i + 1) % P.length];\r
        covSeg(o, a[0] * .58, a[1] * .58, b[0] * .58, b[1] * .58, .07, .95);\r
      }\r
      return o;\r
    }),\r
    gemini: () => cov("gemini", () => {\r
      const o = [], N = 44;\r
      for (let i = 0; i < N; i++) {\r
        const th = i / N * TAU, c = Math.cos(th), sn = Math.sin(th);\r
        o.push([c * c * c * .82, sn * sn * sn * .82, .95]);\r
      }\r
      return o;\r
    }),\r
    figma: () => cov("figma", () => {\r
      const o = [];\r
      FIGMA_POS.forEach(([px, py], g) => {\r
        for (let i = 0; i < 15; i++) {\r
          const ring = .175 * Math.sqrt((i + .5) / 15), a = i * 2.399963 + g * 1.2;\r
          o.push([px * 1.62 + Math.cos(a) * ring, py * 1.62 + Math.sin(a) * ring, .98, FIGMA_COLS[g]]);\r
        }\r
      });\r
      return o;\r
    }),\r
    react: () => cov("react", () => {\r
      const o = [], rx = .84, ry = .3, per = 26;\r
      for (let k = 0; k < 3; k++) {\r
        const a0 = k * Math.PI / 3, ca = Math.cos(a0), sa = Math.sin(a0);\r
        for (let i = 0; i < per; i++) {\r
          const th = i / per * TAU, ex = Math.cos(th) * rx, ey = Math.sin(th) * ry;\r
          o.push([ex * ca - ey * sa, ex * sa + ey * ca, .9]);\r
        }\r
      }\r
      o.push([0, 0, 1.15]);\r
      return o;\r
    }),\r
    dreamcut: () => cov("dreamcut", () => {\r
      const o = [], petals = 6, d = .44, rp = .39, hole = .1;\r
      const pc = [];\r
      for (let k = 0; k < petals; k++) {\r
        const th = k / petals * TAU;\r
        pc.push([Math.cos(th) * d, Math.sin(th) * d]);\r
      }\r
      for (let gy = -.9; gy <= .9; gy += .135) {          /* dim fill */\r
        for (let gx = -.9; gx <= .9; gx += .135) {\r
          if (Math.hypot(gx, gy) < hole) continue;\r
          let bd = 9;\r
          for (const q of pc) { const dd = Math.hypot(gx - q[0], gy - q[1]); if (dd < bd) bd = dd; }\r
          if (bd > rp) continue;\r
          o.push([gx, gy, .58]);\r
        }\r
      }\r
      for (const q of pc) {                                /* each petal's own edge */\r
        for (let i = 0; i < 24; i++) {\r
          const a = i / 24 * TAU;\r
          const px = q[0] + Math.cos(a) * rp, py = q[1] + Math.sin(a) * rp;\r
          if (Math.hypot(px, py) < hole) continue;\r
          o.push([px, py, 1]);\r
        }\r
      }\r
      return o;\r
    }),\r
    email: () => cov("email", () => {\r
      const o = [], w = .74, h = .5;\r
      covSeg(o, -w, -h, w, -h, .085, .92);\r
      covSeg(o, w, -h, w, h, .085, .92);\r
      covSeg(o, w, h, -w, h, .085, .92);\r
      covSeg(o, -w, h, -w, -h, .085, .92);\r
      covSeg(o, -w, -h, 0, h * .34, .085, .95);        /* the flap */\r
      covSeg(o, w, -h, 0, h * .34, .085, .95);\r
      return o;\r
    })\r
  };\r
  const COVER_COL = {\r
    css: [156, 116, 224], ios: [214, 214, 224], ui: [130, 200, 240], ux: [240, 190, 120],\r
    claude: [222, 132, 100], codex: [176, 176, 250], gemini: [186, 132, 246],\r
    framer: [80, 140, 255], react: [120, 224, 250], swift: [242, 118, 88],\r
    designcode: [180, 224, 238], instagram: [228, 118, 156], linkedin: [80, 148, 226]\r
  };\r
  /* one book per mark */\r
  const bookOf = key => (c, S, t, o) => drawBookCover(c, S, t, o, {\r
    marks: key === "claude" ? claudeCoverMarks\r
         : key === "openai" ? openaiCoverMarks\r
         : (tt, oo) => COVER_MARKS[key](tt, oo),\r
    col: COVER_COL[key],\r
    base: .5\r
  });\r
\r
  /* ============ BOOK (study) — open book, cube-style wireframe ============ */\r
  function drawBook(ctx, S, t, o) {\r
    const cx = S / 2, cy = S / 2, R = S / 2 * .84;\r
    const rs = rscale(S) * (o.mini ? 1.8 : 1);\r
    /* a three-quarter view like the cube's, drifting */\r
    const p = proj(.4 + .14 * Math.sin(t * .28), .66 + .05 * Math.sin(t * .44), cx, cy, R);\r
    const h = .58, Lp = .92;                   /* page half-height / page width, sized so edges carry the cube's dot count */\r
    /* the cube spaces 8 dots along a 1.24 edge; match that step so every line here is even */\r
    const gapE = o.mini ? .33 : .155;\r
    const dots = [];\r
    const dot = (gx, gy, gz, v, mul) => {\r
      const [x, y, z] = p(gx, gy, gz);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: (.8 + 1.5 * dep) * rs, v: v + .44 * dep, a: (.55 + .45 * dep) * (mul ?? 1) });\r
    };\r
    const node = (gx, gy, gz, mul) => {        /* the cube's brighter corner anchors */\r
      const [x, y, z] = p(gx, gy, gz);\r
      const dep = (z + 1) / 2;\r
      dots.push({ x, y, z, r: (1.2 + 1.5 * dep) * rs, v: .52 + .4 * dep, a: (.6 + .4 * dep) * (mul ?? 1) });\r
    };\r
    const edge = (a, b, v, mul) => {\r
      const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);\r
      const k = Math.max(2, Math.round(L / gapE));   /* count follows length, so spacing stays constant */\r
      for (let i = 0; i < k; i++) {\r
        const f = (i + .5) / k;\r
        dot(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, v, mul);\r
      }\r
    };\r
    /* the two halves breathe between flat-open and tented */\r
    const lift = .17 + .19 * (.5 + .5 * Math.sin(t * .5));\r
    /* one half, standing off the spine at angle th (measured in the x-z plane) */\r
    const leaf = (th, v, mul) => {\r
      const ex = Math.cos(th) * Lp, ez = Math.sin(th) * Lp;\r
      edge([0, -h, 0], [ex, -h, ez], v, mul);\r
      edge([ex, -h, ez], [ex, h, ez], v, mul);\r
      edge([ex, h, ez], [0, h, 0], v, mul);\r
      node(ex, -h, ez, mul);\r
      node(ex, h, ez, mul);\r
    };\r
    leaf(lift, .42);                            /* right half */\r
    leaf(Math.PI - lift, .42);                  /* left half */\r
    /* the spine, and its anchors */\r
    edge([0, -h, 0], [0, h, 0], .6);\r
    node(0, -h, 0); node(0, h, 0);\r
    /* page edges stacked on each half */\r
    if (!o.mini) for (const f of [.4, .64, .86]) {\r
      for (const th of [lift, Math.PI - lift]) {\r
        const ex = Math.cos(th) * Lp * f, ez = Math.sin(th) * Lp * f;\r
        edge([ex, -h * .93, ez], [ex, h * .93, ez], .32);\r
      }\r
    }\r
    /* now and then a page sweeps over from one side to the other */\r
    const cyc = ((t * .24) % 1 + 1) % 1;\r
    if (cyc < .5) {\r
      const tau = smooth(cyc / .5);\r
      const th = lerp(lift, Math.PI - lift, tau);\r
      const fade = Math.sin(tau * Math.PI) * .55 + .45;\r
      leaf(th, .66, fade);\r
    }\r
    paint(ctx, dots, null, 0, .3);\r
  }\r
\r
  const MODES = {\r
    claude: { draw: drawClaude, accent: [217, 119, 87], speed: 1, staticT: 1.4 },\r
    openai: { draw: drawOpenAI, accent: null, speed: 1, staticT: .8 },\r
    cursor: { draw: drawCursor, accent: null, speed: 1, staticT: 1 },\r
    gemini: { draw: drawGemini, accent: null, speed: 1, staticT: .9 },\r
    figma:  { draw: drawFigma,  accent: null, speed: 1, staticT: 5 },\r
    framer: { draw: drawFramer, accent: [51, 119, 255], speed: 1, staticT: 1.1 },\r
    codex:  { draw: drawCodex,  accent: null, speed: 1, staticT: .4 },\r
    react:  { draw: drawReact,  accent: [97, 218, 251], speed: 1, staticT: 1.2 },\r
    sphere: { draw: drawSphere, accent: null, speed: 1, staticT: .8 },\r
    css:    { draw: mk({ key: "css", n: 30, nMini: 13, motion: "scan", speed: .34, invert: "box", accent: [150, 110, 220], v: .66, fit: 1.02 }), accent: null, speed: 1, staticT: 1.2 },\r
    ios:    { draw: mk({ key: "ios", n: 30, nMini: 13, motion: "diag", fit: .78, v: .64 }), accent: null, speed: 1, staticT: 1.1 },\r
    neuform: { draw: drawNeuform, accent: null, speed: 1, staticT: 1.5 },\r
    ui:     { draw: drawUI,     accent: [130, 200, 240], speed: 1, staticT: 1.2 },\r
    ux:     { draw: drawUX,     accent: [240, 190, 120], speed: 1, staticT: 1.6 },\r
    designcode: { draw: drawDesignCode, accent: null, speed: 1, staticT: 1.3 },\r
    aura:   { draw: drawAura,     accent: null, speed: 1, staticT: 1.5 },\r
    dreamcut: { draw: drawDreamCut, accent: null, speed: 1, staticT: 1.2 },\r
    swift:  { draw: drawSwift,  accent: [240, 81, 56], speed: 1, staticT: .9 },\r
    github: { draw: mk({ key: "github", n: 30, nMini: 13, motion: "diag", invert: "circle", recenter: true, v: .62 }), accent: null, speed: 1, staticT: 1.1 },\r
    x:      { draw: mk({ key: "x", n: 30, nMini: 12, motion: "sweep", fit: .70, v: .64 }), accent: null, speed: 1, staticT: 1.1 },\r
    instagram: { draw: mk({ key: "instagram", n: 28, nMini: 13, motion: "sweep", fit: .74,\r
      grad: [[151, 78, 200], [250, 140, 70]], v: .68 }), accent: null, speed: 1, staticT: 1.4 },\r
    threads: { draw: mk({ key: "threads", n: 30, nMini: 13, motion: "sweep", fit: .74, v: .64 }), accent: null, speed: 1, staticT: 1.2 },\r
    linkedin: { draw: mk({ key: "linkedin", n: 30, nMini: 13, motion: "scan", speed: .38, invert: "box", accent: [40, 130, 220], v: .66 }), accent: null, speed: 1, staticT: 1.2 },\r
    email:  { draw: drawEmail,  accent: null, speed: 1, staticT: 1.2 },\r
    flower: { draw: drawFlower,  accent: null, speed: 1, staticT: 1.2 },\r
    book:   { draw: drawBook,    accent: null, speed: 1, staticT: .52 },\r
    claudebook:   { draw: bookOf("claude"), accent: null, speed: 1, staticT: 1.3 },\r
    openaibook:   { draw: bookOf("openai"), accent: null, speed: 1, staticT: 1.3 },\r
    codexbook:    { draw: bookOf("codex"), accent: null, speed: 1, staticT: 1.3 },\r
    cursorbook:   { draw: bookOf("cursor"), accent: null, speed: 1, staticT: 1.3 },\r
    geminibook:   { draw: bookOf("gemini"), accent: null, speed: 1, staticT: 1.3 },\r
    figmabook:    { draw: bookOf("figma"), accent: null, speed: 1, staticT: 1.3 },\r
    framerbook:   { draw: bookOf("framer"), accent: null, speed: 1, staticT: 1.3 },\r
    reactbook:    { draw: bookOf("react"), accent: null, speed: 1, staticT: 1.3 },\r
    swiftbook:    { draw: bookOf("swift"), accent: null, speed: 1, staticT: 1.3 },\r
    designcodebook: { draw: bookOf("designcode"), accent: null, speed: 1, staticT: 1.3 },\r
    aurabook:     { draw: bookOf("aura"), accent: null, speed: 1, staticT: 1.3 },\r
    dreamcutbook: { draw: bookOf("dreamcut"), accent: null, speed: 1, staticT: 1.3 },\r
    githubbook:   { draw: bookOf("github"), accent: null, speed: 1, staticT: 1.3 },\r
    xbook:        { draw: bookOf("x"), accent: null, speed: 1, staticT: 1.3 },\r
    instagrambook: { draw: bookOf("instagram"), accent: null, speed: 1, staticT: 1.3 },\r
    threadsbook:  { draw: bookOf("threads"), accent: null, speed: 1, staticT: 1.3 },\r
    linkedinbook: { draw: bookOf("linkedin"), accent: null, speed: 1, staticT: 1.3 },\r
    emailbook:    { draw: bookOf("email"), accent: null, speed: 1, staticT: 1.3 },\r
    uibook:       { draw: bookOf("ui"), accent: null, speed: 1, staticT: 1.3 },\r
    uxbook:       { draw: bookOf("ux"), accent: null, speed: 1, staticT: 1.3 },\r
    cssbook:      { draw: bookOf("css"), accent: null, speed: 1, staticT: 1.3 },\r
    iosbook:      { draw: bookOf("ios"), accent: null, speed: 1, staticT: 1.3 },\r
    neuformbook:  { draw: bookOf("neuform"), accent: null, speed: 1, staticT: 1.3 },\r
    cube:   { draw: drawCube,   accent: null, speed: 1, staticT: 2.6 },\r
    orb:    { draw: drawBands,  accent: [64, 122, 255], speed: 1, staticT: .5 },\r
    pointer:{ draw: drawPointer, accent: null, speed: 1, staticT: 1 }\r
  };\r
\r
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;\r
  const dpr = Math.min(2, devicePixelRatio || 1);\r
  const anims = [];\r
\r
  function boot(canvas) {\r
    const mode = MODES[canvas.dataset.mode];\r
    if (!mode) return;\r
    const S = +canvas.dataset.size || 56;\r
    canvas.width = Math.round(S * dpr);\r
    canvas.height = Math.round(S * dpr);\r
    const ctx = canvas.getContext("2d");\r
    const o = { mini: S < 32, accent: mode.accent };\r
    const frame = t => {\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      ctx.clearRect(0, 0, S, S);\r
      mode.draw(ctx, S, t * mode.speed * (o.mini ? 1.25 : 1), o);\r
    };\r
    if (reduced) { frame(mode.staticT); return; }\r
    anims.push({ canvas, frame, visible: true });\r
    frame(performance.now() / 1e3);\r
  }\r
\r
  /* zoom/debug mode: ?zoom=claude&size=480&t=2.5 */\r
  const q = new URLSearchParams(location.search);\r
  if (q.get("zoom")) {\r
    document.body.classList.add("zoom-mode");\r
    const stage = document.createElement("div");\r
    stage.className = "zoom-stage";\r
    const c = document.createElement("canvas");\r
    c.dataset.mode = q.get("zoom");\r
    c.dataset.size = q.get("size") || 480;\r
    c.style.width = c.dataset.size + "px";\r
    c.style.height = c.dataset.size + "px";\r
    stage.appendChild(c);\r
    document.body.appendChild(stage);\r
    if (q.get("t")) {\r
      const mode = MODES[c.dataset.mode], S = +c.dataset.size;\r
      c.width = S * dpr; c.height = S * dpr;\r
      const ctx = c.getContext("2d");\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      mode.draw(ctx, S, +q.get("t"), { mini: false, accent: mode.accent });\r
    } else boot(c);\r
  } else {\r
    document.querySelectorAll("canvas[data-mode]").forEach(boot);\r
  }\r
\r
  if (!reduced && anims.length) {\r
    const io = new IntersectionObserver(entries => {\r
      for (const e of entries) {\r
        const a = anims.find(a => a.canvas === e.target);\r
        if (a) a.visible = e.isIntersecting;\r
      }\r
    });\r
    anims.forEach(a => io.observe(a.canvas));\r
    window.__orbFrames = 0;\r
    let usingTimer = false, timerId = 0;\r
    const tick = () => {\r
      window.__orbFrames++;\r
      const t = performance.now() / 1e3;\r
      if (document.visibilityState !== "hidden")\r
        for (const a of anims) if (a.visible) a.frame(t);\r
      if (!usingTimer) requestAnimationFrame(tick);\r
    };\r
    requestAnimationFrame(tick);\r
    /* watchdog: some throttled webviews never fire rAF — fall back to a timer */\r
    setTimeout(() => {\r
      if (window.__orbFrames === 0) {\r
        usingTimer = true;\r
        timerId = setInterval(tick, 33);\r
      }\r
    }, 400);\r
  }\r
})();\r
<\/script>\r
</body>\r
</html>\r
`,B=["claude","openai","codex","cursor","gemini","figma","framer","react","swift","designcode","aura","dreamcut","ui","ux","css","ios","neuform","github","x","instagram","threads","linkedin","email"],T=["small","medium"],i={variant:"claude",size:"medium",mode:"dark",speed:1,paused:!1},P={small:20,medium:56},w={claude:"Claude Code",openai:"OpenAI",codex:"Codex",cursor:"Cursor",gemini:"Gemini",figma:"Figma",framer:"Framer",react:"React",swift:"Swift",designcode:"DesignCode",aura:"Aura",dreamcut:"DreamCut",ui:"UI",ux:"UX",css:"CSS",ios:"iOS",neuform:"Neuform",github:"GitHub",x:"X",instagram:"Instagram",threads:"Threads",linkedin:"LinkedIn",email:"Email"};function O(n,a,r){return Math.min(r,Math.max(a,n))}function b(){if(typeof document>"u"||typeof window>"u")return"dark";const n=document.documentElement.dataset.theme??document.documentElement.dataset.scheme;return n==="light"||n==="dark"?n:document.documentElement.classList.contains("light")?"light":document.documentElement.classList.contains("dark")||window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function _(n){const[a,r]=t.useState(b);return t.useEffect(()=>{if(!n||typeof document>"u"||typeof window>"u")return;const o=window.matchMedia("(prefers-color-scheme: dark)"),e=()=>r(b()),s=new MutationObserver(e);return s.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-scheme","data-theme"]}),o.addEventListener("change",e),e(),()=>{s.disconnect(),o.removeEventListener("change",e)}},[n]),a}function D(n){return[...n.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].at(-1)?.[1]??""}const H=D(R).replace(/<\/script/gi,"<\\/script");function j(n,a,r){const o=r==="light"?"#dad7cc":"#050608",e=r==="light"?"invert(1) hue-rotate(180deg) contrast(1.04) saturate(.92)":"none",s=P[a],d=JSON.stringify(n).replace(/</g,"\\u003c"),p=`<script data-brand-orbs-controls>
(function () {
  var nativeNow = performance.now.bind(performance);
  var last = nativeNow();
  var virtual = last;
  var controls = { speed: 1, paused: false };
  window.__BRAND_ORB_PAUSED = false;
  performance.now = function () {
    var real = nativeNow();
    if (!controls.paused) virtual += (real - last) * controls.speed;
    last = real;
    return virtual;
  };
  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'brand-orbs-controls') return;
    var next = event.data.controls || {};
    if (Number.isFinite(next.speed)) controls.speed = Math.max(.1, Math.min(3, next.speed));
    controls.paused = Boolean(next.paused);
    window.__BRAND_ORB_PAUSED = controls.paused;
  });
})();
<\/script>`,c=H.replace('if (document.visibilityState !== "hidden")','if (document.visibilityState !== "hidden" && !window.__BRAND_ORB_PAUSED)');return`<!doctype html>
<html lang="en" data-theme="${r}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${w[n]} Brand Orb</title>
<style>
html, body { width: 100%; height: 100%; margin: 0; overflow: hidden; background: ${o}; }
body { display: grid; place-items: center; }
canvas { display: block; width: ${s}px; height: ${s}px; filter: ${e}; }
</style>
${p}
</head>
<body>
<canvas data-mode=${d} data-size="${s}" aria-hidden="true"></canvas>
<script>${c}<\/script>
</body>
</html>`}function N({variant:n=i.variant,size:a=i.size,mode:r=i.mode,speed:o=i.speed,paused:e=i.paused,"aria-label":s,className:d,style:p}){const c=t.useRef(null),[k,M]=t.useState(!0),[z,C]=t.useState(()=>typeof document>"u"||!document.hidden),S=_(r==="auto"),h=r==="auto"?S:r,g=B.includes(n)?n:i.variant,m=T.includes(a)?a:i.size,x=O(o,.1,3),u=e||!k||!z,f=t.useMemo(()=>j(g,m,h),[h,m,g]),A=h==="light"?"#dad7cc":"#050608",v=t.useCallback(()=>{c.current?.contentWindow?.postMessage({type:"brand-orbs-controls",controls:{speed:x,paused:u}},"*")},[u,x]);return t.useEffect(()=>{const l=c.current;if(!l||typeof IntersectionObserver>"u")return;const y=new IntersectionObserver(([E])=>M(E?.isIntersecting??!0));return y.observe(l),()=>y.disconnect()},[]),t.useEffect(()=>{if(typeof document>"u")return;const l=()=>C(!document.hidden);return document.addEventListener("visibilitychange",l),()=>document.removeEventListener("visibilitychange",l)},[]),t.useEffect(()=>{v()},[v,f]),L.jsx("iframe",{ref:c,className:d,title:s??`${w[g]} animated brand orb`,srcDoc:f,sandbox:"allow-scripts",loading:"eager",onLoad:v,style:{display:"block",width:"100%",height:"100%",border:0,background:A,...p}})}export{i as BRAND_ORBS_DEFAULTS,T as BRAND_ORB_SIZES,B as BRAND_ORB_VARIANTS,N as BrandOrbs};
