/* ══════════════════════════════════════════════════
   INSIDEX — Hero product switcher + Jibi's advice (css/blade.css)
   Loads after shop.js: uses its product list, prices and Actions.buy.
══════════════════════════════════════════════════ */

/* ── Hero: four products, one shown at a time ── */
(() => {
  const stage = $('#blStage');
  const tabs = $$('#blTabs .bl-tab');
  const scenes = $$('.bl-scene', stage);
  let cur = 0;

  const load = s => {
    const img = $('img[data-src]', s);
    if (img) { img.src = img.dataset.src; img.removeAttribute('data-src'); }
  };
  // the three hidden boxes load once the page itself is done, so the first view stays light
  if (document.readyState === 'complete') scenes.forEach(load);
  else window.addEventListener('load', () => scenes.forEach(load), { once: true });

  // light across the blades: once the box has landed, on every product change, then every 7 seconds
  // while the hero is on screen. Under reduced motion it only answers the load and the taps.
  let timer;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  function light() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (calm.matches) return;
      light();
    }, 7000);
    if (document.hidden || stage.getBoundingClientRect().bottom < 80) return;
    stage.classList.remove('is-lit');
    void stage.offsetWidth;   // restart the animation
    stage.classList.add('is-lit');
  }
  light();

  function show(i) {
    if (i === cur) return;
    cur = i;
    load(scenes[i]);
    stage.dataset.blade = scenes[i].dataset.blade;   // blades keep still, only their colour changes
    light();
    scenes.forEach((s, j) => {
      s.classList.toggle('is-on', j === i);
      s.classList.toggle('is-in', j === i);
      s.inert = j !== i;
    });
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(j === i)); t.tabIndex = j === i ? 0 : -1; });
  }
  tabs.forEach((t, i) => t.addEventListener('click', () => show(i)));
  $('#blTabs').addEventListener('keydown', e => {
    const n = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    show((n + tabs.length) % tabs.length);
    tabs[cur].focus();
  });
})();

/* ── Jibi: pick a problem, get one product ── */
(() => {
  const PICKS = [5, 2, 3, 7, 8];   // product id per question (js/i18n.js bl.q0… / bl.a0…)
  const POSES = ['fivem', 'mouse', 'windows', 'ping', 'all'].map(n => `assets/img/jibi/${n}.webp`);   // Jibi per question
  let cur = 0;
  // The previous box and its blades lie over the new ones and fade out. Name, price and button change at once.
  async function fadeBox(old, tone, now) {
    const src = el => $('img', el)?.getAttribute('src');
    if (!old || !src(old) || src(old) === src(now)) return;
    $$('.is-out', old).forEach(e => e.remove());
    old.classList.add('is-out');
    old.dataset.blade = tone;
    old.setAttribute('aria-hidden', 'true');
    now.append(old);
    const next = new Image();
    next.src = src(now);
    await next.decode().catch(() => {});
    old.classList.add('is-fading');
    setTimeout(() => old.remove(), 400);
  }
  function render() {
    const p = shelfProducts.find(x => x.id === PICKS[cur]);
    if (!p) return;   // API down: the HTML copy stays
    const { soon, out } = productState(p);
    const card = $('#blAnswer'), old = $('.shelf-img', card), tone = card.dataset.blade;
    card.dataset.blade = toneOf(p.name);
    card.innerHTML = `<span class="shelf-img">${shelfMedia(p)}</span>
      <p class="bl-answer-name">${esc(shelfName(p))}</p>
      <p class="bl-answer-why" data-i18n="bl.a${cur}">${esc(tr(`bl.a${cur}`))}</p>
      <div class="shelf-foot">${shelfPrice(p)}${soon || out ? '' : `<button class="btn btn-primary btn-sm" type="button" data-action="buy" data-pick="${Number(p.id)}"><span data-i18n="btn.order">${esc(tr('btn.order'))}</span></button>`}</div>`;
    fadeBox(old, tone, $('.shelf-img', card));
  }
  // The old pose fades out over the new one fading in. Waits for the picture, and only the last tap counts.
  async function pose(src) {
    const img = $('#blJibi'), next = new Image();
    next.src = src;
    await next.decode().catch(() => {});
    if (POSES[cur] !== src || img.getAttribute('src') === src) return;
    $$('.bl-jibi .is-out').forEach(e => e.remove());
    const old = img.cloneNode();
    old.removeAttribute('id');
    old.loading = 'eager';
    old.alt = '';
    old.className = 'is-out';
    img.after(old);
    img.src = src;
    img.classList.remove('is-in');
    void img.offsetWidth;   // restart the fade
    img.classList.add('is-in');
    setTimeout(() => old.remove(), 400);
  }
  Actions.jibi = el => {
    cur = Number(el.dataset.i);
    $$('#blChoices button').forEach(b => b.setAttribute('aria-pressed', String(b === el)));
    pose(POSES[cur]);
    if (!shelfProducts.length) { openShop(PICKS[cur]); return; }   // no list yet: the shop has its own retry
    render();
  };
  // the first pose is lazy; once it is wanted, fetch the others so a tap swaps at once
  const jibi = $('#blJibi');
  const rest = () => POSES.slice(1).forEach(src => { new Image().src = src; });
  if (jibi.complete && jibi.naturalWidth) rest();
  else jibi.addEventListener('load', rest, { once: true });
  document.addEventListener('ix:products', render);
  render();   // the list may have arrived before this file did
})();
