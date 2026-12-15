/* ══════════════════════════════════════════════════
   INSIDEX — Site theme (default / halloween / christmas)
   The <head> script (js/boot.js) sets data-theme before first paint (?theme= preview,
   else the last theme the API returned, plus the seasonal date window). This confirms
   it with GET /api/site-config: an explicit API theme wins, otherwise the season
   decides (Christmas 1 Dec → 1 Jan), otherwise default. Nothing here blocks page load.
══════════════════════════════════════════════════ */

(() => {
  const THEMES = ['default', 'halloween', 'christmas'];
  const THEME_COLOR = { default: '#09080d', halloween: '#0a0608', christmas: '#05090a' };
  const API_TIMEOUT_MS = 3000;
  const root = document.documentElement;

  // Inline SVG only — no images, no libraries
  const HALLOWEEN_DECO = `
    <div class="hx-deco" data-deco="halloween" aria-hidden="true">
      <svg class="hx-web" viewBox="0 0 120 130" focusable="false">
        <path class="hx-strands" d="M0 0L118 0M0 0L109 45.2M0 0L83.4 83.4M0 0L45.2 109M0 0L0 118M32 0Q27 5.4 29.6 12.2Q22.9 15.3 22.6 22.6Q15.3 22.9 12.2 29.6Q5.4 27 0 32M62 0Q52.3 10.4 57.3 23.7Q44.3 29.6 43.8 43.8Q29.6 44.3 23.7 57.3Q10.4 52.3 0 62M92 0Q77.6 15.4 85 35.2Q65.8 44 65.1 65.1Q44 65.8 35.2 85Q15.4 77.6 0 92M65.1 65.1V97"/>
        <g class="hx-spider">
          <circle cx="65.1" cy="99.5" r="3"/>
          <ellipse cx="65.1" cy="106" rx="4.5" ry="5.5"/>
          <path fill="none" d="M61 103l-6-4M61 106h-7M61 109l-6 4M69.2 103l6-4M69.2 106h7M69.2 109l6 4"/>
        </g>
      </svg>
      <svg class="hx-bats" viewBox="0 0 160 90" focusable="false">
        <defs>
          <symbol id="hx-bat" viewBox="0 0 64 32">
            <path d="M32 13L29.5 8.5L29 12.5C24 8.5 14 6.5 4 9.5C9 11.5 11 15 11 18.5C14.5 16.5 18.5 17 20.5 20C22 17.5 25 17 27.5 18.5L32 24L36.5 18.5C39 17 42 17.5 43.5 20C45.5 17 49.5 16.5 53 18.5C53 15 55 11.5 60 9.5C50 6.5 40 8.5 35 12.5L34.5 8.5Z"/>
          </symbol>
        </defs>
        <circle class="hx-moon" cx="112" cy="38" r="26"/>
        <use class="hx-bat" href="#hx-bat" x="14" y="12" width="48" height="24"/>
        <use class="hx-bat" href="#hx-bat" x="78" y="54" width="32" height="16"/>
        <use class="hx-bat" href="#hx-bat" x="124" y="6" width="26" height="13"/>
      </svg>
      <svg class="hx-pumpkin" viewBox="0 0 64 58" focusable="false">
        <path fill="#4d7c0f" d="M30 12c0-4 1-8 4-10l3 2c-2 2-3 5-3 8z"/>
        <ellipse cx="20" cy="36" rx="15" ry="18" fill="#c2410c"/>
        <ellipse cx="44" cy="36" rx="15" ry="18" fill="#c2410c"/>
        <ellipse cx="32" cy="35" rx="15" ry="20" fill="#f97316"/>
        <path fill="#1c0a02" d="M20 31l5-7 5 7zM34 31l5-7 5 7zM18 41c4 7 24 7 28 0l-4 2-3.5-3-3.5 3-3.5-3-3.5 3-3.5-3-3.5 3-3-2z"/>
      </svg>
    </div>`;

  // Christmas: the canvas is the snowfall (js below); the scene, lights and bow are added per host
  const CHRISTMAS_DECO = `
    <div class="xm-deco" data-deco="christmas" aria-hidden="true">
      <canvas class="xm-snowfall"></canvas>
    </div>`;

  // Footer: a quiet snowy horizon — two ridges, a few pines and one lit tree in the middle.
  // The ridges stretch to any width (preserveAspectRatio="none", fixed 96px height, so a
  // viewBox y is a pixel); each tree is its own small SVG pinned to the ridge at a % of the
  // width, so nothing is ever cropped or squashed.
  const XM_PINE = `
    <symbol id="xm-pine" viewBox="0 0 40 60">
      <path fill="#0b221b" d="M20 20L37 47H3z"/>
      <path fill="#0e2a21" d="M20 10L33 31H7z"/>
      <path fill="#113226" d="M20 1L30 18H10z"/>
      <rect x="18" y="46" width="4" height="9" fill="#24170f"/>
      <path fill="#e8f0f6" d="M3 47h34l-2.4-2.6c-4 1.4-8.6.6-11.6 1.6-3.4-1.2-8.4-.4-12-1.8zM7 31h26l-2-2.4c-3.4 1.2-7 .4-9.6 1.4-2.8-1-6.6-.2-9.8-1.4zM10 18h20l-1.6-2c-2.8.9-5.6.3-7.8 1.1-2.4-.8-5-.2-7.6-1.1zM20 1l3.6 6.1c-1.2.8-2.4.3-3.6 1-1.2-.7-2.4-.2-3.6-1z"/>
    </symbol>`;
  // [left %, width px, ridge y at that x]
  const XM_PINES = [[6, 26, 60.2], [9, 16, 58.5], [25, 20, 53.9], [75, 18, 66], [93, 28, 60.6], [96, 17, 58.6]];
  const xmTree = (left, w, y, inner, vb = '0 0 40 60') =>
    `<svg class="xm-p" viewBox="${vb}" style="left:${left}%;bottom:${(97 - y).toFixed(1)}px;--w:${w}px" focusable="false">${inner}</svg>`;
  const XM_SCENE = `
    <div class="xm-scene" aria-hidden="true">
      <svg class="xm-hills" viewBox="0 0 1200 96" preserveAspectRatio="none" focusable="false">
        <defs>
          ${XM_PINE}
          <linearGradient id="xm-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26343d"/><stop offset="1" stop-color="#05090a"/></linearGradient>
        </defs>
        <path fill="#0c1715" d="M0 52C260 34 520 38 760 46S1060 40 1200 36V96H0z"/>
        <path fill="url(#xm-hill)" d="M0 64C240 50 420 52 600 60S960 70 1200 56V96H0z"/>
        <path class="xm-crest" d="M0 64C240 50 420 52 600 60S960 70 1200 56"/>
      </svg>
      ${XM_PINES.map(([l, w, y]) => xmTree(l, w, y, '<use href="#xm-pine"/>')).join('')}
      ${xmTree(50, 46, 60, `
        <use href="#xm-pine" width="48" height="72"/>
        <circle class="xm-tl" cx="19" cy="18" r="1.6" fill="#ff5a4f"/>
        <circle class="xm-tl" cx="29" cy="26" r="1.6" fill="#ffd166"/>
        <circle class="xm-tl" cx="15" cy="34" r="1.7" fill="#4ade80"/>
        <circle class="xm-tl" cx="33" cy="44" r="1.8" fill="#ff5a4f"/>
        <circle class="xm-tl" cx="11" cy="50" r="1.8" fill="#ffd166"/>
        <circle class="xm-tl" cx="24" cy="52" r="1.8" fill="#fff1d6"/>
        <path class="xm-star" fill="#ffd166" d="M24-6l2.2 4.5 5 .7-3.6 3.5.9 4.9L24 5.3l-4.5 2.3.9-4.9-3.6-3.5 5-.7z"/>`, '0 -8 48 80')}
    </div>`;

  // Discord card banner: a snow ridge along the bottom edge, the logo sits on it
  const XM_BANNER_RIDGE = `
    <svg class="xm-bridge" viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path fill="#0f1a1a" d="M0 16C70 8 130 10 200 15S330 20 400 10V26H0z"/>
      <path class="xm-crest" d="M0 16C70 8 130 10 200 15S330 20 400 10"/>
    </svg>`;

  // Hero banner: a satin sash across the top-right corner with a bow on it (inside the frame)
  const XM_BOW = `
    <span class="xm-sash" aria-hidden="true"></span>
    <svg class="xm-bow" viewBox="0 0 120 96" aria-hidden="true" focusable="false">
      <path fill="#991b1b" d="M55 44C49 59 41 72 32 87l11-4 4 10c6-16 10-31 14-47z"/>
      <path fill="#b91c1c" d="M65 44c6 15 14 28 23 43l-11-4-4 10c-6-16-10-31-14-47z"/>
      <path fill="#dc2626" stroke="#f5c451" stroke-width="1.4" d="M60 42C40 10 6 8 9 31c2 18 31 19 51 11z"/>
      <path fill="#dc2626" stroke="#f5c451" stroke-width="1.4" d="M60 42c20-32 54-34 51-11-2 18-31 19-51 11z"/>
      <path fill="#7f1d1d" opacity=".75" d="M60 42C45 25 24 21 21 31c4 8 22 13 39 11zM60 42c15-17 36-21 39-11-4 8-22 13-39 11z"/>
      <path fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="2" stroke-linecap="round" d="M18 21c8-8 19-6 27 3M102 21c-8-8-19-6-27 3"/>
      <ellipse cx="60" cy="43" rx="10" ry="9" fill="#ef4444" stroke="#f5c451" stroke-width="1.4"/>
      <ellipse cx="57" cy="40" rx="3.6" ry="2.4" fill="#fff" opacity=".4"/>
    </svg>`;

  const DECO = { halloween: HALLOWEEN_DECO, christmas: CHRISTMAS_DECO };

  // Christmas: snow resting on the top edge of a few landmarks only (not every card).
  // Hosts that clip their overflow (the cap sits above the edge) or are not positioned are left bare.
  const CAP_SEL = '.hero-visual, .stats, .fab';   // buttons clip their overflow now (the light sweep), so no caps there
  let capCount = 0;
  let capObserver = null;

  function capHost(el) {
    if (el.querySelector(':scope > .xm-cap')) return;
    const cs = getComputedStyle(el);
    if (cs.position === 'static' || cs.overflowY !== 'visible') return;
    const n = capCount++;
    const cap = document.createElement('span');
    cap.className = n % 3 === 1 ? 'xm-cap xm-alt' : 'xm-cap';
    cap.setAttribute('aria-hidden', 'true');
    cap.style.setProperty('--xm-shift', `${(n * 37) % 96}px`);   // so neighbours never share a profile
    cap.appendChild(document.createElement('i'));
    el.appendChild(cap);
  }

  function addCaps(scope) {
    if (scope.matches?.(CAP_SEL)) capHost(scope);
    scope.querySelectorAll?.(CAP_SEL).forEach(capHost);
  }

  function snowCaps(on) {
    if (!on) {
      capObserver?.disconnect();
      capObserver = null;
      document.querySelectorAll('.xm-cap').forEach(el => el.remove());
      return;
    }
    if (capObserver) return;
    addCaps(document.body);
    // Cards the shop renders later (product grid, checkout) get theirs on the next frame
    let pending = [];
    let queued = false;
    capObserver = new MutationObserver(list => {
      for (const m of list) m.addedNodes.forEach(node => { if (node.nodeType === 1 && !node.classList.contains('xm-cap')) pending.push(node); });
      if (!pending.length || queued) return;
      queued = true;
      requestAnimationFrame(() => {
        const nodes = pending;
        pending = [];
        queued = false;
        nodes.forEach(node => { if (node.isConnected) addCaps(node); });
      });
    });
    capObserver.observe(document.body, { childList: true, subtree: true });
  }

  // ── String lights hanging under the nav ──
  // One wire scalloped between hooks, a bulb at the bottom of each scallop. Rebuilt when the
  // width changes so the spacing stays even; two big baubles hang off the ends on wide screens.
  // Two strings: the nav (full width, with the baubles) and the Discord card banner (short).
  const LIGHT_HOSTS = [
    { sel: '#nav', hang: true },
    { sel: '#discWidget .dw-banner', hang: false },
  ];
  let lightsRO = null;

  function layoutLights(el) {
    const W = Math.round(el.clientWidth);
    if (!W || String(W) === el.dataset.w) return;
    el.dataset.w = W;
    const small = W < 700;
    const n = Math.max(6, Math.round(W / (small ? 42 : 58)));
    const seg = W / n;
    const sag = small ? 7 : 10;
    let d = 'M0 1';
    let bulbs = '';
    for (let i = 0; i < n; i++) {
      const xm = seg * (i + 0.5);
      d += ` Q${xm.toFixed(1)} ${1 + sag * 2} ${(seg * (i + 1)).toFixed(1)} 1`;
      const tilt = (i % 2 ? 1 : -1) * (5 + (i * 7) % 9);
      const delay = -((i % 4) * 0.8 + (i * 0.37) % 0.6);
      bulbs += `<i class="xm-bulb xm-c${i % 4}" style="left:${xm.toFixed(1)}px;top:${1 + sag}px;--tilt:${tilt}deg;--d:${delay.toFixed(2)}s"></i>`;
    }
    const hang = small || el.dataset.hang !== '1' ? '' :
      `<span class="xm-hang xm-hang-l" style="left:${(seg * 0.5).toFixed(1)}px;top:${1 + sag}px"><i></i></span>` +
      `<span class="xm-hang xm-hang-r" style="left:${(W - seg * 0.5).toFixed(1)}px;top:${1 + sag}px"><i></i></span>`;
    el.innerHTML =
      `<svg class="xm-wire" viewBox="0 0 ${W} ${sag * 2 + 3}" preserveAspectRatio="none" focusable="false"><path d="${d}"/></svg>${hang}${bulbs}`;
  }

  function lights(on) {
    if (!on) {
      lightsRO?.disconnect();
      lightsRO = null;
      document.querySelectorAll('.xm-lights').forEach(el => el.remove());
      return;
    }
    if (lightsRO) return;
    lightsRO = new ResizeObserver(entries => requestAnimationFrame(() =>
      entries.forEach(e => e.target.isConnected && layoutLights(e.target))));
    LIGHT_HOSTS.forEach(({ sel, hang }) => {
      const host = $(sel);
      if (!host || host.querySelector(':scope > .xm-lights')) return;
      const el = document.createElement('div');
      el.className = 'xm-lights';
      el.dataset.hang = hang ? '1' : '0';
      el.setAttribute('aria-hidden', 'true');
      host.appendChild(el);
      layoutLights(el);
      lightsRO.observe(el);
    });
  }

  // ── Snowfall: one canvas, flakes at three depths ──
  // Far flakes are small, slow and faint; near ones are larger soft discs that drift more.
  // Falls for everyone (a frozen page reads as broken), but half as dense under reduced motion.
  // Stops drawing while the tab is hidden.
  let snowStop = null;

  function snowfall(on) {
    if (!on) { snowStop?.(); snowStop = null; return; }
    const canvas = $('.xm-snowfall');
    if (!canvas || snowStop) return;
    const ctx = canvas.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // A soft white dot, drawn once and stamped for every flake
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 32;
    const sctx = sprite.getContext('2d');
    const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.45, 'rgba(255,255,255,.85)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 32, 32);

    let w = 0, h = 0, raf = 0, last = 0;
    const flakes = [];
    const make = (f, anywhere) => {
      const z = Math.random();                   // 0 far → 1 near
      f.z = z;
      f.r = 0.7 + z * z * 3.2;
      f.x = Math.random() * w;
      f.y = anywhere ? Math.random() * h : -f.r * 3;
      f.vy = 14 + z * 46 + Math.random() * 8;
      f.ph = Math.random() * 6.283;
      f.sp = 0.35 + Math.random() * 0.7;
      f.amp = 4 + z * 20;
      f.a = 0.28 + z * 0.6;
      return f;
    };
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(160, (w * h) / 9500) * (reduce ? 0.5 : 1));
      while (flakes.length < target) flakes.push(make({}, true));
      flakes.length = target;
    };
    const frame = t => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, last ? (t - last) / 1000 : 0);
      last = t;
      const wind = Math.sin(t / 9000) * 12 + Math.sin(t / 3100) * 4;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.ph += f.sp * dt;
        f.x += wind * (0.3 + f.z) * dt;
        if (f.y > h + 10) make(f, false);
        if (f.x < -20) f.x += w + 40; else if (f.x > w + 20) f.x -= w + 40;
        const s = f.r * 2.6;
        ctx.globalAlpha = f.a;
        ctx.drawImage(sprite, f.x + Math.sin(f.ph) * f.amp - s / 2, f.y - s / 2, s, s);
      }
    };
    const run = () => { cancelAnimationFrame(raf); last = 0; if (!document.hidden) raf = requestAnimationFrame(frame); };
    size();
    run();
    addEventListener('resize', size);
    document.addEventListener('visibilitychange', run);
    snowStop = () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', size);
      document.removeEventListener('visibilitychange', run);
    };
  }

  // ── Footer scene + hero bow ──
  function setPieces(on) {
    document.querySelectorAll('.xm-scene, .xm-sash, .xm-bow, .xm-bridge').forEach(el => { if (!on) el.remove(); });
    if (!on) return;
    const footer = $('.footer');
    if (footer && !footer.querySelector(':scope > .xm-scene')) footer.insertAdjacentHTML('afterbegin', XM_SCENE);
    const frame = $('.hero .hv-frame');
    if (frame && !frame.querySelector('.xm-bow')) frame.insertAdjacentHTML('beforeend', XM_BOW);
    const banner = $('#discWidget .dw-banner');
    if (banner && !banner.querySelector('.xm-bridge')) banner.insertAdjacentHTML('beforeend', XM_BANNER_RIDGE);
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    $('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
    // One decoration layer at a time; appended last so it paints above .page-bg (both fixed at z-index -1)
    document.querySelectorAll('[data-deco]').forEach(el => { if (el.dataset.deco !== theme) el.remove(); });
    if (DECO[theme] && !$(`[data-deco="${theme}"]`)) document.body.insertAdjacentHTML('beforeend', DECO[theme]);
    const xmas = theme === 'christmas';
    snowCaps(xmas);
    snowfall(xmas);
    lights(xmas);
    setPieces(xmas);
  }

  // ?theme=halloween|christmas|default → preview this page load only: no API call, nothing cached
  const preview = new URLSearchParams(location.search).get('theme');
  if (THEMES.includes(preview)) { applyTheme(preview); return; }

  applyTheme(THEMES.includes(root.dataset.theme) ? root.dataset.theme : window.ixResolveTheme(null));

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), API_TIMEOUT_MS);
  fetch(`${API}/api/site-config`, { signal: ctrl.signal })
    .then(res => res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`)))
    .then(cfg => {
      // Cache the API's own answer (not the resolved one) so boot.js can re-apply the season next load
      const apiTheme = THEMES.includes(cfg?.theme) ? cfg.theme : 'default';
      store.set('ix_theme', apiTheme);
      applyTheme(window.ixResolveTheme(apiTheme));
    })
    .catch(() => {
      store.remove('ix_theme');
      applyTheme(window.ixResolveTheme(null));
    })
    .finally(() => clearTimeout(timer));
})();
