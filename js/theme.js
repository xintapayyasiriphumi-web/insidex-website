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

  // Footer: moonlit snowy ridge with pines, a lit cabin and one decorated tree
  const XM_PINE = `
    <symbol id="xm-pine" viewBox="0 0 40 60">
      <path fill="#0b221b" d="M20 20L37 47H3z"/>
      <path fill="#0e2a21" d="M20 10L33 31H7z"/>
      <path fill="#113226" d="M20 1L30 18H10z"/>
      <rect x="18" y="46" width="4" height="9" fill="#24170f"/>
      <path fill="#e8f0f6" d="M3 47h34l-2.4-2.6c-4 1.4-8.6.6-11.6 1.6-3.4-1.2-8.4-.4-12-1.8zM7 31h26l-2-2.4c-3.4 1.2-7 .4-9.6 1.4-2.8-1-6.6-.2-9.8-1.4zM10 18h20l-1.6-2c-2.8.9-5.6.3-7.8 1.1-2.4-.8-5-.2-7.6-1.1zM20 1l3.6 6.1c-1.2.8-2.4.3-3.6 1-1.2-.7-2.4-.2-3.6-1z"/>
    </symbol>`;
  const XM_SCENE = `
    <div class="xm-scene" aria-hidden="true">
      <svg viewBox="0 0 1200 170" preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          ${XM_PINE}
          <radialGradient id="xm-moonglow"><stop offset="0" stop-color="#f6ecd0" stop-opacity=".26"/><stop offset="1" stop-color="#f6ecd0" stop-opacity="0"/></radialGradient>
          <linearGradient id="xm-hill-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3d48"/><stop offset="1" stop-color="#0b1316"/></linearGradient>
          <linearGradient id="xm-hill-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4c58"/><stop offset=".45" stop-color="#121c21"/><stop offset="1" stop-color="#05090a"/></linearGradient>
        </defs>
        <circle cx="790" cy="48" r="48" fill="url(#xm-moonglow)"/>
        <circle cx="790" cy="48" r="16" fill="#f3e9cf"/>
        <circle cx="795" cy="44" r="14" fill="#e2d6b6" opacity=".35"/>
        <path fill="#0d1a17" d="M0 100C110 80 210 76 320 90S520 104 640 86 860 66 980 82 1130 98 1200 82V170H0z"/>
        <g opacity=".7">
          <use href="#xm-pine" x="70" y="60" width="20" height="30"/>
          <use href="#xm-pine" x="94" y="68" width="14" height="21"/>
          <use href="#xm-pine" x="340" y="68" width="16" height="24"/>
          <use href="#xm-pine" x="700" y="50" width="20" height="30"/>
          <use href="#xm-pine" x="724" y="57" width="14" height="21"/>
          <use href="#xm-pine" x="1040" y="62" width="18" height="27"/>
          <use href="#xm-pine" x="1062" y="71" width="13" height="20"/>
        </g>
        <path fill="url(#xm-hill-mid)" d="M0 124C140 108 260 112 380 120S620 130 760 116 1000 104 1120 116 1180 122 1200 118V170H0z"/>
        <path class="xm-crest" opacity=".4" d="M0 124C140 108 260 112 380 120S620 130 760 116 1000 104 1120 116 1180 122 1200 118"/>
        <g transform="translate(392 82) scale(1.25)">
          <rect x="24" y="0" width="5" height="10" fill="#1c1410"/>
          <rect x="2" y="12" width="36" height="20" fill="#1a120e"/>
          <path fill="#e9f1f7" d="M-4 14L20-1 44 14l-2.4 1.4c-2-.8-4 .3-6 0-2 .6-4-.4-6 .2-3 .5-6-.4-9 .2-3-.5-6 .3-9-.2-2 .4-4-.4-6 .2z"/>
          <rect class="xm-win" x="7" y="17" width="8" height="7" rx="1"/>
          <rect class="xm-win" x="24" y="17" width="8" height="7" rx="1"/>
          <path fill="#e9f1f7" d="M0 32h40l-1-2c-3 1-6 0-9 .6-4-.6-8 .3-12-.3-4 .6-8-.3-12 .2-2 .3-4-.2-6 0z"/>
        </g>
        <use href="#xm-pine" x="190" y="68" width="30" height="45"/>
        <use href="#xm-pine" x="218" y="82" width="20" height="30"/>
        <use href="#xm-pine" x="880" y="62" width="32" height="48"/>
        <g transform="translate(568 38) scale(1.333)">
          <use href="#xm-pine" x="0" y="0" width="48" height="72"/>
          <circle class="xm-tl" cx="19" cy="18" r="1.6" fill="#ff5a4f"/>
          <circle class="xm-tl" cx="29" cy="25" r="1.6" fill="#ffd166"/>
          <circle class="xm-tl" cx="14" cy="33" r="1.7" fill="#4ade80"/>
          <circle class="xm-tl" cx="25" cy="37" r="1.7" fill="#ff5a4f"/>
          <circle class="xm-tl" cx="35" cy="45" r="1.8" fill="#ffd166"/>
          <circle class="xm-tl" cx="10" cy="50" r="1.8" fill="#fff1d6"/>
          <circle class="xm-tl" cx="22" cy="52" r="1.8" fill="#4ade80"/>
          <path class="xm-star" fill="#ffd166" d="M24-6l2.2 4.5 5 .7-3.6 3.5.9 4.9L24 5.3l-4.5 2.3.9-4.9-3.6-3.5 5-.7z"/>
        </g>
        <g class="xm-gifts">
          <rect x="574" y="112" width="15" height="13" rx="1" fill="#dc2626"/><path fill="#f5c451" d="M580 112h3v13h-3zM574 117h15v2.6h-15z"/>
          <rect x="606" y="116" width="13" height="10" rx="1" fill="#15803d"/><path fill="#fca5a5" d="M611.2 116h2.6v10h-2.6z"/>
          <rect x="590" y="118" width="11" height="8" rx="1" fill="#f5c451"/><path fill="#b91c1c" d="M594.4 118h2.2v8h-2.2z"/>
        </g>
        <path fill="url(#xm-hill-front)" d="M0 146C170 136 330 140 480 146S760 154 930 142 1130 138 1200 144V170H0z"/>
        <path class="xm-crest" opacity=".7" d="M0 146C170 136 330 140 480 146S760 154 930 142 1130 138 1200 144"/>
        <use href="#xm-pine" x="20" y="86" width="40" height="60"/>
        <use href="#xm-pine" x="1110" y="80" width="44" height="66"/>
        <use href="#xm-pine" x="1150" y="102" width="28" height="42"/>
      </svg>
    </div>`;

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
  const CAP_SEL = '.hero-visual, .stats, .shelf-item.is-hot, .hero .btn-lg.btn-primary, .fab';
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
  let lightsEl = null;
  let lightsRO = null;
  let lightsW = 0;

  function layoutLights() {
    const W = Math.round(lightsEl.clientWidth);
    if (!W || W === lightsW) return;
    lightsW = W;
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
    const hang = small ? '' :
      `<span class="xm-hang xm-hang-l" style="left:${(seg * 0.5).toFixed(1)}px;top:${1 + sag}px"><i></i></span>` +
      `<span class="xm-hang xm-hang-r" style="left:${(W - seg * 0.5).toFixed(1)}px;top:${1 + sag}px"><i></i></span>`;
    lightsEl.innerHTML =
      `<svg class="xm-wire" viewBox="0 0 ${W} ${sag * 2 + 3}" preserveAspectRatio="none" focusable="false"><path d="${d}"/></svg>${hang}${bulbs}`;
  }

  function lights(on) {
    if (!on) {
      lightsRO?.disconnect();
      lightsRO = null;
      lightsEl?.remove();
      lightsEl = null;
      lightsW = 0;
      return;
    }
    const nav = document.getElementById('nav');
    if (!nav || lightsEl) return;
    lightsEl = document.createElement('div');
    lightsEl.className = 'xm-lights';
    lightsEl.setAttribute('aria-hidden', 'true');
    nav.appendChild(lightsEl);
    layoutLights();
    lightsRO = new ResizeObserver(() => requestAnimationFrame(() => lightsEl && layoutLights()));
    lightsRO.observe(lightsEl);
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
    document.querySelectorAll('.xm-scene, .xm-sash, .xm-bow').forEach(el => { if (!on) el.remove(); });
    if (!on) return;
    const footer = $('.footer');
    if (footer && !footer.querySelector(':scope > .xm-scene')) footer.insertAdjacentHTML('afterbegin', XM_SCENE);
    const frame = $('.hero .hv-frame');
    if (frame && !frame.querySelector('.xm-bow')) frame.insertAdjacentHTML('beforeend', XM_BOW);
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
