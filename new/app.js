window.IX = {};
{
const $ = id => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ic = n => `<i class="bi bi-${esc(n)}" aria-hidden="true"></i>`;
const ext = h => h ? `href="${esc(h)}"${/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ''}` : '';
const tone = p => { const t = SHOP.tones[(p.tone ? p : SHOP.products.find(x => x.img === p.img)).tone]; return `--b1:${t[0]};--b2:${t[1]}`; };
// เปลี่ยนกล่องแบบลื่น: กล่องเก่าเลื่อนหมุนออก กล่องใหม่เลื่อนเข้าอีกฝั่ง กดรัวได้ dir 1 = ไปทางซ้าย
const swapBox = async (host, src, alt, dir) => {
  if (host.dataset.src === src) return;
  const first = !host.dataset.src; host.dataset.src = src;
  const img = new Image(); img.src = src; img.alt = alt;
  if (first) return host.append(img);
  await img.decode().catch(() => {});
  if (host.dataset.src !== src) return;
  for (const old of [...host.children]) { const s = getComputedStyle(old), from = { opacity: s.opacity, transform: s.transform };
    old.getAnimations().forEach(x => x.cancel()); old.alt = '';
    old.animate([from, { opacity: 0, transform: `translateX(${-42 * dir}%) rotateY(${-50 * dir}deg) scale(.72)` }], { duration: 520, easing: 'cubic-bezier(.5,0,.75,.4)', fill: 'forwards' }).finished.then(() => old.remove(), () => {}); }
  host.append(img);
  img.animate([{ opacity: 0, transform: `translateX(${46 * dir}%) rotateY(${55 * dir}deg) scale(.72)` }, { opacity: 1, offset: .45 }, { opacity: 1, transform: 'translateX(0) rotateY(0deg) scale(1)' }], { duration: 850, delay: 130, easing: 'cubic-bezier(.16,.9,.25,1)', fill: 'backwards' });
};
const art = p => `<span class="pic" style="${tone(p)}"><img src="img/box/${esc(p.img)}.webp" alt="" loading="lazy"></span>`;
const baht = n => '฿' + n.toLocaleString('en-US');
const url = p => p.out ? SHOP.discord : p.h || (p.id ? '?buy=' + p.id : SHOP.buy), link = p => ext(url(p));
const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };

// ข้อความร้าน
all('[data-t]').forEach(e => { const v = SHOP[e.dataset.t]; if (e.tagName === 'H1') { const s = document.createElement('span'); s.textContent = v; e.append(s); } else e.textContent = v; });
all('[data-h]').forEach(e => { const h = e.href = SHOP[e.dataset.h]; if (/^https?:/.test(h)) { e.target = '_blank'; e.rel = 'noopener'; } });

// เมนู
$('links').innerHTML = SHOP.menu.map(m => m.sub
  ? `<li class="drop"><button class="link" data-drop aria-expanded="false">${ic(m.i)}${esc(m.t)}${ic('chevron-down')}</button><div class="menu">${m.sub.map(s => `<a ${ext(s.h)}>${ic(s.i)}<span><b>${esc(s.t)}</b><small>${esc(s.d)}</small></span></a>`).join('')}</div></li>`
  : `<li><a class="link${m.on ? ' on' : ''}" href="${esc(m.h)}">${ic(m.i)}${esc(m.t)}</a></li>`).join('');
$('sheet').innerHTML = SHOP.menu.flatMap(m => m.sub || [m]).map(m => `<a class="sheet-i${m.on ? ' on' : ''}" ${ext(m.h)}>${ic(m.i)}<span>${esc(m.t)}</span>${ic('chevron-right')}</a>`).join('');

// เนื้อหา
const twice = h => h + `<div class="dup" aria-hidden="true" inert>${h}</div>`;
$('ticker').innerHTML = twice(`<span>${esc(SHOP.desc)}</span>`.repeat(4));
$('stats').innerHTML = SHOP.stats.map(s => `<div class="stat">${ic(s.i)}<div><span>${esc(s.t)}</span><b>${esc(s.v)}</b><small>${esc(s.u)}</small></div></div>`).join('');
$('cats').innerHTML = SHOP.categories.map(c => `<a class="cat" ${c.f ? `href="#products" data-f="${esc(c.f)}"` : ext(c.h)}>${c.photo ? `<img class="ph" src="${esc(c.photo)}" alt="" loading="lazy">${c.pin ? `<span class="pin" aria-hidden="true">${esc(c.pin)}</span>` : ''}` : `<span class="bxs">${c.boxes.map(b => `<img src="${esc(b)}" alt="" loading="lazy">`).join('')}</span>`}<div><b>${esc(c.t)}</b><span>${esc(c.p)}</span>${ic('arrow-right')}</div></a>`).join('');
$('orders').innerHTML = twice(SHOP.reviews.map(r => `<div class="o" style="${tone(r)}">${art(r)}<div><b>${esc(r.q)}</b><span>${esc(r.on)}</span><small>${ic('chat-quote')}${esc(r.by)}</small></div></div>`).join(''));
let cat = '';
const grid = f => {
  cat = f;
  $('grid').innerHTML = SHOP.products.filter(p => !f || p.c === f).map(p => `<a style="${tone(p)}" class="p${p.wide ? ' wide' : ''}${p.out ? ' out' : ''}" ${link(p)}>${p.tag ? `<span class="hot">${esc(p.tag)}</span>` : ''}${art(p)}<div class="p-b"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><b>${baht(p.p)}${p.per ? `<small>${esc(p.per)}</small>` : ''}${p.was ? `<s>${baht(p.was)}</s>` : ''}</b><div class="p-m"><span class="ct">${esc(p.c)}</span><u></u>${p.out ? 'สินค้าหมด' : p.h ? 'กดใช้งานได้ทันที' : 'ลงให้ผ่าน Remote'}</div><span class="p-c">${p.out ? 'ถามสต็อก' : 'สั่งซื้อ' + ic('arrow-right')}</span></div></a>`).join('');
  all('button', $('chips')).forEach(b => { b.classList.toggle('on', b.dataset.f === f); b.setAttribute('aria-pressed', b.dataset.f === f); });
};
$('chips').innerHTML = ['', ...new Set(SHOP.products.map(p => p.c))].map(c => `<button data-f="${esc(c)}">${esc(c || 'ทั้งหมด')}</button>`).join('');
grid('');
document.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) grid(b.dataset.f); });
$('footcols').innerHTML = SHOP.footer.map(c => `<div><b>${esc(c.t)}</b><ul>${c.l.map(([t, i, h]) => `<li>${h === 'theme' ? `<button data-theme-btn>${ic(i)}${esc(t)}</button>` : h === 'search' ? `<button data-open="search">${ic(i)}${esc(t)}</button>` : `<a ${ext(h)}>${ic(i)}${esc(t)}</a>`}</li>`).join('')}</ul></div>`).join('');

$('faqs').innerHTML = SHOP.faq.map(([q, a], i) => `<details name="faq"${i ? '' : ' open'}><summary>${esc(q)}<span class="pl">${ic('plus-lg')}</span></summary><p>${esc(a)}</p></details>`).join('');
// เปิดคำถามไหน กล่องกับสีไฟเปลี่ยนตาม
const askShow = i => { const [, , img, t] = SHOP.faq[i]; $('ask').style.cssText = tone({ tone: t }); swapBox($('askBox'), `img/box/${img}.webp`, '', i < askAt ? -1 : 1); askAt = i; };
let askAt = 0;
all('details', $('faqs')).forEach((d, i) => d.addEventListener('toggle', () => d.open && askShow(i))); askShow(0);

// Discord: แสดงจำนวนสมาชิกก่อน ถ้าดึงยอดสดได้ค่อยเปลี่ยนเป็นคนออนไลน์
$('dcn').textContent = SHOP.members;
$('members').innerHTML = ['Support ตลอด 24/7', 'รับข่าวสารและอัปเดตก่อนใคร', 'ส่ง Key และรับ Setup ผ่าน Discord'].map(t => `<li><i class="bi bi-check-circle-fill p"></i><span>${t}</span></li>`).join('');
fetch(`https://discord.com/api/guilds/${SHOP.guild}/widget.json`).then(r => r.ok ? r.json() : Promise.reject()).then(d => {
  $('dcn').textContent = d.presence_count.toLocaleString('en-US'); $('dcl').textContent = 'คนออนไลน์';
}).catch(() => {});

// จอแรก: เวทีไฟ สลับสินค้าเด่นเอง หยุดเมื่อชี้หรือเลือกเอง
const picks = SHOP.products.filter(p => p.pick).sort((a, b) => a.pick - b.pick), hero = $('hero'); let at = 0, hold = false, timer;
$('tabs').innerHTML = picks.map(x => `<button style="${tone(x)}"><img src="img/box/${esc(x.img)}.webp" alt=""><span><b>${esc(x.t)}</b><small></small></span></button>`).join('');
const tabs = all('button', $('tabs')); $('heroBuy').rel = 'noopener';
const show = (i, dir = 1) => {
  const p = picks[i], buy = $('heroBuy'), label = p.out ? 'ถามสต็อกใน Discord' : `สั่งซื้อ ${esc(p.t)}${ic('arrow-right')}`; at = i; hero.style.cssText = tone(p);
  buy.href = url(p); buy.target = /^https?:/.test(url(p)) ? '_blank' : '';
  if (buy.dataset.l !== label) { const w = buy.offsetWidth, had = buy.dataset.l; buy.dataset.l = label; buy.innerHTML = `<span>${label}</span>`;
    if (had) { buy.animate([{ width: w + 'px' }, { width: buy.offsetWidth + 'px' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' }); buy.firstChild.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'ease-out' }); } }
  swapBox($('showBox'), `img/box/${p.big}.webp`, 'กล่อง ' + p.t, dir);
  tabs.forEach((b, n) => { const x = picks[n]; b.setAttribute('aria-pressed', n === i); b.querySelector('small').textContent = x.out ? 'สินค้าหมด' : baht(x.p) + (x.per || ''); });
};
tabs.forEach((b, i) => b.addEventListener('click', () => { clearInterval(timer); show(i, i < at ? -1 : 1); }));
addEventListener('load', () => picks.forEach(p => { new Image().src = `img/box/${p.big}.webp`; }));
for (const [e, v] of [['pointerenter', true], ['focusin', true], ['pointerleave', false], ['focusout', false]]) hero.addEventListener(e, () => hold = v);
show(0); timer = setInterval(() => hold || document.hidden || $('home').hidden || show((at + 1) % picks.length), 5000);

// ราคาและสต็อกจริงจากระบบร้าน ดึงไม่ได้ก็ใช้ราคาใน data.js
fetch(SHOP.api, { signal: AbortSignal.timeout?.(8000) }).then(r => r.ok ? r.json() : Promise.reject()).then(list => {
  for (const x of list) { let p = SHOP.products.find(p => p.id === x.id); if (!(x.price > 0)) continue;
    // สินค้าที่เพิ่มในระบบร้านแต่ยังไม่อยู่ใน data.js ให้ขึ้นเองด้วยโลโก้ร้านแทนรูปกล่อง
    if (!p) { if (!x.is_active) continue; SHOP.products.push(p = { id: x.id, t: String(x.name), d: String(x.description || ''), c: /pack/.test(x.category) ? 'Pack' : 'Setting', img: '../logo-big', tone: 'athenax' }); }
    p.p = +x.price; p.was = x.original_price > x.price ? +x.original_price : 0;
    p.out = !(+x.stock_count > 0) || (!x.is_active && !(x.release_at && Date.now() >= new Date(x.release_at))); }
  IX.live = true; grid(cat); show(at); if (view === 'settings') { // อัปเดตราคาโดยคงตัวเลือกและตำแหน่งที่ลูกค้าเปิดอยู่
    const pg = $('page'), y = scrollY, keep = ['goal', 'k', 'v'].map(k => [k, all(`[data-${k}]`, pg).findIndex(b => b.getAttribute('aria-pressed') === 'true')]); route(true);
    for (const [k, i] of keep) all(`[data-${k}]`, pg)[i]?.click(); scrollTo({ top: y, behavior: 'instant' }); }
}).catch(() => {});

// ธีม
const flip = () => { const r = document.documentElement, t = r.classList.contains('dark') ? 'light' : 'dark'; r.className = t; try { localStorage.setItem('theme', t); } catch {} sun(); };
const sun = () => $('theme').innerHTML = ic(document.documentElement.classList.contains('dark') ? 'sun' : 'moon-stars');
sun(); $('theme').onclick = flip; all('[data-theme-btn]').forEach(b => b.onclick = flip);

// เมนูย่อย กล่องค้นหา เมนูมือถือ
const shut = () => all('.drop.open').forEach(d => { d.classList.remove('open'); d.querySelector('[data-drop]').setAttribute('aria-expanded', false); });
let back = null; const behind = v => all('header,main,footer,.fab').forEach(e => e.inert = v);
const open = id => { back = document.activeElement; shut(); $(id).classList.add('show'); $(id).inert = false; behind(true); document.body.classList.add('lock'); if (id === 'search') { $('q').value = ''; find(); setTimeout(() => $('q').focus(), 60); } else setTimeout(() => $(id).querySelector('button').focus(), 60); };
const close = () => { const o = all('.over.show'); if (!o.length) return; o.forEach(e => { e.classList.remove('show'); e.inert = true; }); behind(false); document.body.classList.remove('lock'); back?.focus({ preventScroll: true }); };
const find = () => { const q = $('q').value.trim().toLowerCase(), r = SHOP.products.filter(p => (p.t + ' ' + p.c + ' ' + p.d).toLowerCase().includes(q)).slice(0, q ? 20 : 5);
  $('results').innerHTML = r.length ? r.map(p => `<a ${link(p)}>${art(p)}<span>${esc(p.t)}<small>${esc(p.c)}</small></span><b>${p.out ? 'หมด' : baht(p.p)}</b></a>`).join('') : '<p>ไม่พบสินค้าที่ค้นหา ลองใช้คำอื่น</p>'; };
$('q').oninput = find;
document.addEventListener('click', e => {
  const d = e.target.closest('[data-drop]'), o = e.target.closest('[data-open]');
  if (d) { const p = d.parentElement, was = p.classList.contains('open'); shut(); if (!was) { p.classList.add('open'); d.setAttribute('aria-expanded', true); } return; }
  if (o) return open(o.dataset.open);
  if (e.target.closest('[data-close],#drawer a,#results a,#drawer [data-login]')) close();
  if (!e.target.closest('.notify')) shut();
});
document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open('search'); } if (e.key === 'Escape') { close(); shut(); } });
// เลื่อนลงแล้วเมนูหดเป็นแถบลอย กลับบนสุดแล้วขยาย (สองระยะกันกะพริบ)
const shrink = () => { const c = document.body.classList; c.toggle('scrolled', scrollY > (c.contains('scrolled') ? 16 : 70)); };
addEventListener('scroll', shrink, { passive: true }); shrink();

// เลื่อนถึงแล้วค่อยปรากฏ
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
all('.stats,.sec').forEach(s => { s.classList.add('rv'); io.observe(s); });

// ===== เพลง =====
// เตรียมตัวเล่น YouTube ไว้ก่อน แล้วสั่งเล่นตอนคลิกหรือแตะครั้งแรกตรงไหนก็ได้ของหน้า (เบราว์เซอร์ห้ามเปิดเสียงก่อนผู้ใช้กด)
// ไม่นับลิงก์ที่เปิดแท็บใหม่ และถ้าลูกค้ากดหยุดเอง ครั้งหน้าจะไม่เล่นเองอีก
const S = SHOP.song, au = S.file ? new Audio() : null; let fr = null, ready = false, want = false, on = false, dead = false, hint = 0;
// มีไฟล์เพลง (song.file) = เล่นจากไฟล์ ไม่มีวิดีโอหรือชื่อเพลงบนหน้า / ไม่มีไฟล์ = ตัวเล่น YouTube ขนาดเล็กสุดที่กติกายอม (200x200 ห้ามซ่อน)
if (au) { au.loop = true; au.preload = 'auto'; au.src = S.file; au.volume = S.volume / 100; au.onplay = () => face(true); au.onpause = () => face(false); au.onerror = () => { dead = true; face(false); }; }
const say = (func, args = []) => fr?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
// กล่องเพลงต้องเห็นตลอดที่เล่น (กติกาของ YouTube)
const panel = v => { if (au) v = false; $('music').classList.toggle('show', v); $('music').inert = !v; };
const face = v => { on = v; $('fab').classList.toggle('playing', v); $('fab').setAttribute('aria-label', v ? 'หยุดเพลง' : 'เล่นเพลง'); };
const broken = () => { if (au) return; dead = true; fr?.remove(); fr = null; face(false); $('screen').innerHTML = `<p>หน้านี้เปิดตัวเล่นเพลงไม่ได้<br><a class="btn solid" ${ext('https://www.youtube.com/watch?v=' + S.id)}>${ic('youtube')}ฟังบน YouTube</a></p>`; if (want) panel(true); };
const load = () => {
  if (au || fr || dead) return;
  fr = document.createElement('iframe'); fr.title = 'เพลงประกอบ'; fr.allow = 'autoplay; encrypted-media; fullscreen'; fr.referrerPolicy = 'strict-origin-when-cross-origin';
  fr.src = `https://www.youtube-nocookie.com/embed/${S.id}?enablejsapi=1&playsinline=1&rel=0&controls=0&iv_load_policy=3&loop=1&playlist=${S.id}&origin=${encodeURIComponent(location.origin)}`;
  const f = fr, hello = () => f.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*'); let n = 0;
  f.onload = () => { hello(); const t = setInterval(() => { if (ready || dead) return clearInterval(t); if (++n > 24) { clearInterval(t); return broken(); } hello(); }, 500); };
  $('screen').append(f);
};
const start = () => { want = true; if (au) { au.play().catch(() => { want = false; if (store('music') !== 'off') addEventListener('pointerup', first, true); }); return; } panel(true); if (dead) return broken(); load(); if (!ready) return; say('setVolume', [S.volume]); say('playVideo'); };
const stop = () => { want = false; clearTimeout(hint); au?.pause(); say('pauseVideo'); face(false); };
addEventListener('message', e => {
  if (!fr || e.source !== fr.contentWindow || !/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
  let d; try { d = JSON.parse(e.data); } catch { return; }
  if (d.event === 'onError') return broken();
  if (!ready && /^(onReady|initialDelivery|infoDelivery)$/.test(d.event)) { ready = true; if (want) start(); }
  const s = d.info?.playerState; if (s === 1) { clearTimeout(hint); want = true; face(true); } else if (s === 2 || s === 0) face(false);
});
const press = () => { disarm(); if (on || want && !dead) { stop(); store('music', 'off'); } else { store('music', 'on'); start(); } };
$('fab').onclick = press; $('mClose').onclick = () => { disarm(); stop(); panel(false); store('music', 'off'); };
const first = e => { const a = e.target.closest?.('a[target=_blank]'); if (a || e.button > 0 || e.target.closest?.('#fab,#mClose,[data-clip]')) return; disarm(); start(); };
const disarm = () => removeEventListener('pointerup', first, true);
if (store('music') !== 'off') addEventListener('pointerup', first, true);
// ===== หน้าในเว็บ: #/toolbox #/playbook #/guide #/settings #/showcase =====
const prod = id => SHOP.products.find(p => p.id === id), P = PAGES;
const out = (t, h, k = '') => `<a class="key ${k}" ${ext(h)}>${t}</a>`;
const stage = (p, acts, extra = '') => `<section class="hero sub" style="${tone({ tone: p.tone })}"><div class="wrap hero-g"><div class="hero-in"><a class="back" href="#top">${ic('arrow-left')}หน้าแรก</a><h1 tabindex="-1">${esc(p.t)}</h1><p>${esc(p.d)}</p>${extra}<div class="hero-acts">${acts}</div></div><div class="stand"><span class="mark"></span><span class="pod"></span><div class="float"><img src="img/box/${esc(p.box)}.webp" alt="กล่อง ${esc(p.t)}"></div></div></div></section>`;
const plain = p => `<div class="wrap"><div class="sub-h"><a class="back" href="#top">${ic('arrow-left')}หน้าแรก</a><h1 tabindex="-1">${esc(p.t)}</h1><p>${esc(p.d)}</p></div>`;
const sec = (t, h, more = '') => `<section class="sec"><div class="sec-h"><h2>${esc(t)}</h2>${more}</div>${h}</section>`;
const acc = (l, n, html) => `<div class="ask one"><div>${l.map(([q, a], i) => `<details name="${n}"${i ? '' : ' open'}><summary>${esc(q)}<span class="pl">${ic('plus-lg')}</span></summary>${html ? `<div class="doc">${a}</div>` : `<p>${esc(a)}</p>`}</details>`).join('')}</div></div>`;
const info = l => `<div class="info2">${l.map(([i, t, d]) => `<div class="ic2">${ic(i)}<b>${esc(t)}</b><p>${esc(d)}</p></div>`).join('')}</div>`;
const list = l => `<ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const price = p => p ? `${baht(p.p)}${p.was ? ` <s>${baht(p.was)}</s>` : ''}` : 'สอบถามราคา';
const VIEWS = {
  policy: { html: () => `${plain(P.policy)}<div class="setg pol">${P.policy.s.map(([t, l]) => `<div><h3>${esc(t)}</h3>${list(l)}</div>`).join('')}</div></div>`, on() {} },

  toolbox: { html: () => { const p = P.toolbox; return stage(p, out('', p.pay), '<div class="plans" role="group" aria-label="เลือกแพ็กเกจ">' + p.plans.map(([t, n, d, tag], i) => `<button data-plan="${i}"><span>${esc(t)}${tag ? `<em>${esc(tag)}</em>` : ''}</span><b>${baht(n)}</b><small>${esc(d)}</small></button>`).join('') + '</div>')
      + `<div class="wrap">${sec('ทำอะไรได้บ้าง', `<div class="tick">${p.points.map(([i, t]) => `<div>${ic(i)}<b>${esc(t)}</b></div>`).join('')}</div>`)}${sec('ซื้อแล้วได้คีย์ทันที', `<ol class="steps">${p.steps.map(([t, d]) => `<li><b>${esc(t)}</b><p>${esc(d)}</p></li>`).join('')}</ol><div class="note">${list(p.notes)}<a class="btn ghost" ${ext(p.rekey)}>${ic('key')}Rekey ย้ายเครื่อง</a></div>`)}</div>`; },
    on: r => { const pick = i => { all('[data-plan]', r).forEach((b, n) => b.setAttribute('aria-pressed', n === i)); const [t, n] = P.toolbox.plans[i]; r.querySelector('.hero-acts .key').innerHTML = `ซื้อ ${esc(t)} · ${baht(n)}${ic('arrow-right')}`; }; all('[data-plan]', r).forEach((b, i) => b.onclick = () => pick(i)); pick(0); } },

  playbook: { html: () => { const p = P.playbook; return stage(p, out(`${ic('discord')}สั่งซื้อ ${baht(p.p)}`, SHOP.discord) + out(`${ic('book')}อ่านคู่มือ`, '#/guide', 'dark'))
      + `<div class="wrap"><section class="stats">${p.stats.map(([v, t]) => `<div class="stat"><div><span>${esc(t)}</span><b>${esc(v)}</b></div></div>`).join('')}</section>`
      + sec('ปรับทุกอย่างที่มีผลกับ FPS', `<div class="setg">${p.feats.map(([i, t, l]) => `<div>${ic(i)}<h3>${esc(t)}</h3>${list(l)}</div>`).join('')}</div>`)
      + sec('INSIDEX Toolbox แถมให้ในตัว', `<div class="shots"><div class="chips">${p.shots.map(([, t], i) => `<button data-shot="${i}">${esc(t)}</button>`).join('')}</div><figure><div class="shot"></div><figcaption></figcaption></figure></div>`)
      + sec('ต่างกันตรงไหน', `<div class="tbl"><table><tr><th>หัวข้อ</th><th>Windows ปกติ</th><th>INSIDEXPLAYBOOK</th></tr>${p.cmp.map(([a, b, c]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('')}</table></div>`)
      + sec('เช็กก่อนสั่งซื้อ', info(p.req)) + sec(`อัปเดตล่าสุด ${p.ver[0]}`, `<div class="note">${list(p.ver[2])}<a class="btn ghost" ${ext(SHOP.discord)}>${ic('discord')}รับตัวอัปเดต</a></div>`, `<span class="see">${esc(p.ver[1])}</span>`)
      + sec('คำถามเรื่อง PLAYBOOK', acc(p.faq, 'pb')) + '</div>'; },
    on: r => { const pick = i => { const [f, , d] = P.playbook.shots[i]; all('[data-shot]', r).forEach((b, n) => { b.classList.toggle('on', n === i); b.setAttribute('aria-pressed', n === i); }); const im = new Image(); im.src = `img/page/${f}.webp`; im.alt = d; r.querySelector('.shot').replaceChildren(im); im.animate([{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease-out' }); r.querySelector('figcaption').textContent = d; }; all('[data-shot]', r).forEach((b, i) => b.onclick = () => pick(i)); pick(0); } },

  guide: { html: () => `${plain(P.guide)}<div class="toc">${P.guide.s.map(([t], i) => `<button data-toc="${i}">${esc(t)}</button>`).join('')}</div>${acc(P.guide.s, 'gd', true)}<div class="end">${out(`${ic('discord')}ถามทีมงานใน Discord`, SHOP.discord)}${out('กลับหน้า PLAYBOOK', '#/playbook', 'dark')}</div></div>`,
    on: r => { all('pre', r).forEach(p => { const w = document.createElement('div'), b = document.createElement('button'), code = p.textContent; w.className = 'code'; p.replaceWith(w); b.textContent = 'คัดลอก'; b.onclick = async () => { let ok = true; try { await navigator.clipboard.writeText(code); } catch { ok = false; getSelection().selectAllChildren(p); } b.textContent = ok ? 'คัดลอกแล้ว' : 'เลือกไว้แล้ว กด Ctrl+C'; setTimeout(() => b.textContent = 'คัดลอก', 2500); }; w.append(p, b); });
      all('table', r).forEach(t => { const w = document.createElement('div'); w.className = 'tbl'; t.replaceWith(w); w.append(t); });
      const ds = all('details', r); all('[data-toc]', r).forEach((b, i) => b.onclick = () => { ds[i].open = true; requestAnimationFrame(() => ds[i].scrollIntoView({ block: 'start' })); ds[i].querySelector('summary').focus({ preventScroll: true }); }); } },

  settings: { html: () => { const p = P.settings; return plain(p) + `<div class="ask pick"><div class="ask-l"><div class="ask-s"><span class="ask-p"></span><div class="bx"></div></div><h2></h2><p class="why"></p><b class="pr"></b><div class="hero-acts"></div></div><div class="goals" role="group" aria-label="อยากแก้เรื่องอะไร">${p.goals.map(([t, d]) => `<button data-goal><b>${esc(t)}</b><small>${esc(d)}</small></button>`).join('')}</div></div>`
      + `<section class="sec" id="list"><div class="sec-h"><h2>ปรับอะไรให้บ้าง</h2><div class="chips vers"></div></div><div class="chips prods">${Object.entries(p.list).map(([k, x]) => `<button data-k="${k}">${esc(x.t)}</button>`).join('')}</div><p class="sum"></p><div class="setg"></div></section>`
      + sec('แพ็กรวม', `<div class="rows">${p.packs.map(([t, d, id, again]) => { const x = prod(id); return `<a ${link(x)} style="${tone(x)}">${art(x)}<span><b>${esc(t)}</b><small>${esc(d)}</small><small>ลูกค้าเดิมปรับรอบ 2 ${baht(again)}</small></span><strong>${price(x)}</strong>${ic('arrow-right')}</a>`; }).join('')}</div><p class="sum">${esc(p.extra)}</p>`) + '</div>'; },
    on: r => { const p = P.settings, q = s => r.querySelector(s); let g0 = 0;
      const ver = (k, v) => { const x = p.list[k], d = x.v[v], own = Object.values(d.s).join('|').split('|').length, base = d.base ? Object.values(x.v[d.base].s).join('|').split('|').length : 0, buy = prod(x.id);
        all('[data-k]', r).forEach(b => { b.classList.toggle('on', b.dataset.k === k); b.setAttribute('aria-pressed', b.dataset.k === k); });
        q('.vers').innerHTML = Object.keys(x.v).length > 1 ? Object.keys(x.v).map(n => `<button data-v="${n}" class="${n === v ? 'on' : ''}" aria-pressed="${n === v}">${n}</button>`).join('') : '';
        all('[data-v]', r).forEach(b => b.onclick = () => ver(k, b.dataset.v));
        q('#list .sum').innerHTML = `<b>${esc(x.t)} ${esc(v)}</b>${own + base === d.n ? ` · ${d.n} features` : ''}${d.base ? ` · มีทุกอย่างของ ${d.base} และเพิ่มรายการด้านล่าง` : ''}${x.note ? ` · ${esc(x.note)}` : ''}`;
        q('#list .setg').innerHTML = Object.entries(d.s).map(([t, l]) => `<div><h3>${esc(t)}</h3>${list(l.split('|'))}</div>`).join(''); };
      const goal = i => { const [, , id, k, why] = p.goals[i], x = prod(id), l = p.list[k]; all('[data-goal]', r).forEach((b, n) => b.setAttribute('aria-pressed', n === i));
        q('.pick').style.cssText = tone({ tone: x ? x.tone : 'chrome' }); swapBox(q('.bx'), x ? `img/box/${x.img}.webp` : 'img/logo-big.webp', '', i < g0 ? -1 : 1); g0 = i;
        q('.pick h2').textContent = x ? x.t : l.t; q('.why').textContent = why; q('.pr').innerHTML = price(x);
        q('.pick .hero-acts').innerHTML = `<a class="key" ${x ? link(x) : ext(SHOP.discord)}>${x && !x.out ? 'สั่งซื้อ' + ic('arrow-right') : 'ถามใน Discord'}</a>` + (k ? '<button class="key dark" data-see>ดู settings</button>' : '');
        if (k) { ver(k, Object.keys(p.list[k].v)[0]); q('[data-see]').onclick = () => q('#list').scrollIntoView(); } };
      all('[data-k]', r).forEach(b => b.onclick = () => ver(b.dataset.k, Object.keys(p.list[b.dataset.k].v)[0])); all('[data-goal]', r).forEach((b, i) => b.onclick = () => goal(i)); goal(0); } },

  showcase: { html: () => { const p = P.showcase; return plain(p) + `<div class="cine" style="${tone({ tone: 'athenax' })}"><div><div class="play"></div><div class="cap"><b></b><a class="btn ghost">${ic('youtube')}ดูบน YouTube</a></div></div><div class="clips">${p.clips.map(([, im, t, d, n]) => `<button data-clip><img src="img/clip/${im}-s.webp" alt=""><span><b>${esc(t)}</b><small>${esc(d)}</small></span><em>${n}</em></button>`).join('')}</div></div><div class="end">${out(`ดูสินค้าทั้งหมด${ic('arrow-right')}`, '#products')}</div></div>`; },
    on: r => { const box = r.querySelector('.play');
      const pick = (i, go) => { const [id, im, t, d] = P.showcase.clips[i]; all('.clips button', r).forEach((b, n) => b.setAttribute('aria-pressed', n === i)); r.querySelector('.cap b').textContent = `${t} · ${d}`; const y = r.querySelector('.cap a'); y.href = `https://www.youtube.com/watch?v=${id}`; y.target = '_blank'; y.rel = 'noopener';
        if (go) { if (on || want) { stop(); panel(false); } const f = document.createElement('iframe'); f.title = d; f.allow = 'autoplay; encrypted-media; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`; box.replaceChildren(f); }
        else { box.innerHTML = `<img src="img/clip/${im}.webp" alt=""><button class="big" data-clip aria-label="เล่นคลิป ${esc(d)}">${ic('play-fill')}</button>`; box.querySelector('button').onclick = () => pick(i, true); } };
      all('.clips button', r).forEach((b, i) => b.onclick = () => pick(i, true)); pick(0); } },
};
let view = '';
const route = first => {
  const v = (location.hash.match(/^#\/(\w+)$/) || [])[1] || '', known = Object.hasOwn(VIEWS, v), pg = $('page'), was = view; view = known ? v : '';
  $('home').hidden = known; pg.hidden = !known; document.title = (known ? P[v].t + ' · ' : '') + siteTitle;
  all('#links .link,#sheet .sheet-i').forEach(a => { const h = a.getAttribute('href'); a.classList.toggle('on', known ? h === '#/' + v : h === '#top'); });
  if (known) { pg.innerHTML = VIEWS[v].html(); VIEWS[v].on(pg); scrollTo({ top: 0, behavior: 'instant' }); if (first !== true) pg.querySelector('h1').focus({ preventScroll: true }); }
  else { pg.innerHTML = ''; if (was) { const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); t && t.id !== 'top' ? t.scrollIntoView({ behavior: 'instant' }) : scrollTo({ top: 0, behavior: 'instant' }); } }
};
window.IX = Object.assign(window.IX || {}, { $, all, esc, ic, ext, baht, tone, swapBox, open, close });
const siteTitle = document.title; addEventListener('hashchange', route); route(true);

face(false);
document.readyState === 'complete' ? load() : addEventListener('load', load);
}
