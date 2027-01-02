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
const cost = p => p.free ? 'ฟรี' : baht(p.p);
const baht = n => '฿' + n.toLocaleString('en-US');
const url = p => p.out ? SHOP.discord : p.h || (p.id ? '?buy=' + p.id : SHOP.buy), link = p => ext(url(p));
const t_ = window.IX_T || (s => s);   // มีเฉพาะหน้าภาษาอื่น (lang/translate.js)
const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };

// นับคนเข้าเว็บให้หลังบ้าน (downloadx → แอดมิน → เว็บ insidex.online) ส่งแล้วไม่รอคำตอบ ระบบนับล่มก็ไม่กระทบหน้าเว็บ
// v = เลขสุ่มของเบราว์เซอร์นี้ ไม่ใช่ข้อมูลส่วนตัว  ไม่นับแอดมินที่ล็อกอินอยู่  เรื่องเดิมส่งครั้งเดียวต่อการเปิดหน้า
const sent = new Set(); let vid = store('ix_vid'); if (!/^[0-9a-f]{16}$/.test(vid)) { vid = Array.from(crypto.getRandomValues(new Uint8Array(8)), b => b.toString(16).padStart(2, '0')).join(''); store('ix_vid', vid); }
const hit = (k, t) => { const id = k + t; if (!t || sent.has(id) || navigator.webdriver) return; try { if (JSON.parse(store('ix_user'))?.is_admin) return; } catch {} sent.add(id);
  fetch(SHOP.base + '/api/visit', { method: 'POST', body: JSON.stringify({ v: vid, k, t: String(t) }), keepalive: true, credentials: 'omit' }).catch(() => {}); };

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
$('cats').innerHTML = SHOP.categories.map(c => `<a class="cat" data-cat="${esc(c.k)}"${c.live ? ' hidden' : ''} ${c.f ? `href="#products" data-f="${esc(c.f)}"` : ext(c.h)}>${c.photo ? `<img class="ph" src="${esc(c.photo)}" alt="" loading="lazy">${c.pin ? `<span class="pin" aria-hidden="true">${esc(c.pin)}</span>` : ''}` : `<span class="bxs">${c.boxes.map(b => `<img src="${esc(b)}" alt="" loading="lazy">`).join('')}</span>`}<div><b>${esc(c.t)}</b><span>${esc(c.p)}</span>${ic('arrow-right')}</div></a>`).join('');
$('orders').innerHTML = twice(SHOP.reviews.map(r => `<div class="o" style="${tone(r)}">${art(r)}<div><b>${esc(r.q)}</b><span>${esc(r.on)}</span><small>${ic('chat-quote')}${esc(r.by)}</small></div></div>`).join(''));
let cat = '';
const grid = f => {
  cat = f;
  $('grid').innerHTML = SHOP.products.filter(p => !f || p.c === f).map(p => `${p.file ? `<div style="${tone(p)}" class="pw wall wide">` : ''}<a style="${tone(p)}" class="p${p.wide && !p.file ? ' wide' : ''}${p.file ? ' wall' : ''}${p.out ? ' out' : ''}" ${link(p)}>${p.tag ? `<span class="hot">${esc(p.tag)}</span>` : ''}${art(p)}<div class="p-b"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><b>${cost(p)}${p.per ? `<small>${esc(p.per)}</small>` : ''}${p.was ? `<s>${baht(p.was)}</s>` : ''}</b><div class="p-m"><span class="ct">${esc(p.c)}</span><u></u>${p.out ? 'สินค้าหมด' : p.free ? 'โหลดไปใช้ได้เลย' : p.h ? 'กดใช้งานได้ทันที' : p.file ? 'จ่ายแล้วโหลดได้ทันที' : p.self ? 'โหลดแล้วใส่คีย์เองได้เลย' : 'ลงให้ผ่าน Remote'}</div><span class="p-c">${p.out ? 'ถามสต็อก' : p.free ? 'โหลดฟรี' + ic('download') : 'สั่งซื้อ' + ic('arrow-right')}</span></div></a>${p.file ? `<button class="zoom" data-zoom="${+p.id}" aria-label="ดูเต็มจอ ${esc(p.t)}"><span>${ic('arrows-fullscreen')}ดูเต็มจอ</span></button></div>` : ''}`).join('');
  all('button', $('chips')).forEach(b => { b.classList.toggle('on', b.dataset.f === f); b.setAttribute('aria-pressed', b.dataset.f === f); if (b.dataset.f === f) $('chips').scrollLeft = b.offsetLeft - $('chips').offsetLeft - 60; });   // จอแคบ: เลื่อนแท็บที่เลือกเข้ามาให้เห็น
};
const chips = () => $('chips').innerHTML = ['', ...new Set(SHOP.products.map(p => p.c))].map(c => `<button data-f="${esc(c)}">${esc(c || 'ทั้งหมด')}</button>`).join('');
chips();
grid('');
document.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) grid(b.dataset.f); const c = e.target.closest('[data-cat]'); hit('cat', c ? c.dataset.cat : b?.dataset.f && SHOP.products.find(p => p.c === b.dataset.f)?.ck); if (e.target.closest('[data-dl]')) hit('dl', 'prismx'); });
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
  const p = picks[i], buy = $('heroBuy'), label = p.out ? t_('ถามสต็อกใน Discord') : t_(`สั่งซื้อ ${esc(p.t)}`) + ic('arrow-right'); at = i; hero.style.cssText = tone(p);
  buy.href = url(p); buy.target = /^https?:/.test(url(p)) ? '_blank' : '';
  if (buy.dataset.l !== label) { const w = buy.offsetWidth, had = buy.dataset.l; buy.dataset.l = label; buy.innerHTML = `<span>${label}</span>`;
    if (had) { buy.animate([{ width: w + 'px' }, { width: buy.offsetWidth + 'px' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' }); buy.firstChild.animate([{ transform: 'translateY(12px)' }, { transform: 'none' }], { duration: 400, easing: 'ease-out' }); } }
  swapBox($('showBox'), `img/box/${p.big}.webp`, 'กล่อง ' + p.t, dir); // โหลดเฉพาะกล่องถัดไป จอแรกบนมือถือจะได้ไม่หนัก
  const next = () => { new Image().src = `img/box/${picks[(i + 1) % picks.length].big}.webp`; }; document.readyState === 'complete' ? next() : addEventListener('load', next, { once: true });
  tabs.forEach((b, n) => { const x = picks[n]; b.setAttribute('aria-pressed', n === i); b.querySelector('small').textContent = x.out ? 'สินค้าหมด' : baht(x.p) + (x.per || ''); });
};
tabs.forEach((b, i) => b.addEventListener('click', () => { clearInterval(timer); show(i, i < at ? -1 : 1); }));
for (const [e, v] of [['pointerenter', true], ['focusin', true], ['pointerleave', false], ['focusout', false]]) hero.addEventListener(e, () => hold = v);
show(0); timer = setInterval(() => hold || document.hidden || $('home').hidden || show((at + 1) % picks.length), 5000);

// ราคาและสต็อกจริงจากระบบร้าน ดึงไม่ได้ก็ใช้ราคาใน data.js
fetch(SHOP.api, { signal: AbortSignal.timeout?.(8000) }).then(r => r.ok ? r.json() : Promise.reject()).then(list => {
  for (const x of list) { let p = SHOP.products.find(p => p.id === x.id); if (!(x.price > 0)) continue;
    // สินค้าที่เพิ่มในระบบร้านแต่ยังไม่อยู่ใน data.js ให้ขึ้นเองด้วยโลโก้ร้านแทนรูปกล่อง
    if (!p) { if (!x.is_active) continue; SHOP.products.push(p = { id: x.id, t: String(x.name), d: String(x.description || ''), c: /pack/.test(x.category) ? 'Pack' : 'Setting', ck: /pack/.test(x.category) ? 'pack' : 'setting', img: '../logo-big', tone: 'athenax', ...SHOP.later[x.name] }); }
    p.p = +x.price; p.was = x.original_price > x.price ? +x.original_price : 0;
    p.out = !(+x.stock_count > 0) || (!x.is_active && !(x.release_at && Date.now() >= new Date(x.release_at)));
    if (p.file) p.per = p.out ? '' : `เหลือ ${+x.stock_count} ชิ้น`; }
  SHOP.categories.forEach((c, i) => { if (c.live) $('cats').children[i].hidden = !SHOP.products.some(p => p.c === c.f); });
  IX.live = true; chips(); grid(cat); show(at); if (view === 'prismx') paid($('page')); if (view === 'settings') { // อัปเดตราคาโดยคงตัวเลือกและตำแหน่งที่ลูกค้าเปิดอยู่
    const pg = $('page'), y = scrollY, keep = ['goal', 'k', 'v'].map(k => [k, all(`[data-${k}]`, pg).findIndex(b => b.getAttribute('aria-pressed') === 'true')]); route(true);
    for (const [k, i] of keep) all(`[data-${k}]`, pg)[i]?.click(); scrollTo({ top: y, behavior: 'instant' }); }
}).catch(() => {});

// ธีม
const flip = () => { const r = document.documentElement, t = r.classList.contains('dark') ? 'light' : 'dark'; r.className = t; try { localStorage.setItem('theme', t); } catch {} sun(); };
const sun = () => $('theme').innerHTML = ic(document.documentElement.classList.contains('dark') ? 'sun' : 'moon-stars');
sun(); $('theme').onclick = flip; all('[data-theme-btn]').forEach(b => b.onclick = flip);

// ภาษา: เลือกแล้วโหลดหน้าใหม่ในภาษานั้น
const lang = document.documentElement.lang; $('lang').textContent = lang.toUpperCase();
all('[data-lang]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.lang === lang); b.onclick = () => { if (b.dataset.lang !== lang) { store('ix_lang', b.dataset.lang); location.reload(); } }; });

// เมนูย่อย กล่องค้นหา เมนูมือถือ
const shut = () => all('.drop.open').forEach(d => { d.classList.remove('open'); d.querySelector('[data-drop]').setAttribute('aria-expanded', false); });
let back = null; const behind = v => all('header,main,footer,.pill').forEach(e => e.inert = v);
const open = id => { back = document.activeElement; shut(); $(id).classList.add('show'); $(id).inert = false; behind(true); document.body.classList.add('lock'); if (id === 'search') { $('q').value = ''; find(); setTimeout(() => $('q').focus(), 60); } else setTimeout(() => $(id).querySelector('button').focus(), 60); };
const close = () => { const o = all('.over.show'); if (!o.length) return; o.forEach(e => { e.classList.remove('show'); e.inert = true; }); behind(false); document.body.classList.remove('lock'); back?.focus({ preventScroll: true }); };
const find = () => { const q = $('q').value.trim().toLowerCase(), r = SHOP.products.filter(p => (p.t + ' ' + p.c + ' ' + p.d).toLowerCase().includes(q)).slice(0, q ? 20 : 5);
  $('results').innerHTML = r.length ? r.map(p => `<a ${link(p)}>${art(p)}<span>${esc(p.t)}<small>${esc(p.c)}</small></span><b>${p.out ? 'หมด' : cost(p)}</b></a>`).join('') : '<p>ไม่พบสินค้าที่ค้นหา ลองใช้คำอื่น</p>'; };
$('q').oninput = find;
document.addEventListener('click', e => {
  const d = e.target.closest('[data-drop]'), o = e.target.closest('[data-open]');
  if (d) { const p = d.parentElement, was = p.classList.contains('open'); shut(); if (!was) { p.classList.add('open'); d.setAttribute('aria-expanded', true); } return; }
  if (o) return open(o.dataset.open);
  if (e.target.closest('[data-close],#drawer a,#results a,#drawer [data-login]')) close();
  if (!e.target.closest('.notify')) shut();
});
document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if ($('wall').classList.contains('show')) close(); open('search'); } if (e.key === 'Escape') { close(); shut(); } });
// ===== ดูวอลเปเปอร์เต็มจอ =====
// รูปใน img/wall/ เป็นภาพเดียวกว้าง 1276 สูง 540: คอม 16:9 อยู่ซ้าย 960px มือถือ 9:16 อยู่ขวา 304px ตรงนี้ตัดมาโชว์ทีละแบบ
const wv = $('wall'), walls = () => SHOP.products.filter(p => p.file); let wAt = 0, wPh = false;
const wDraw = dir => {
  const l = walls(), p = l[wAt], f = document.createElement('div'), src = i => `img/box/${l[(i + l.length) % l.length].img}.webp`; wv.style.cssText = tone(p); wv.classList.toggle('ph', wPh);
  f.className = 'wv-f'; f.innerHTML = `<img src="${esc(src(wAt))}" alt="${esc(p.t)}" draggable="false">`; $('wvPic').replaceChildren(f);
  f.animate([{ opacity: 0, transform: dir ? `translateX(${dir * 60}px)` : 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
  $('wvT').textContent = p.t; $('wvP').innerHTML = `${cost(p)}${p.was ? `<s>${baht(p.was)}</s>` : ''}`;
  $('wvBuy').innerHTML = `<a class="key" ${link(p)}>${p.out ? 'ถามสต็อก' : 'สั่งซื้อ' + ic('arrow-right')}</a>`;
  all('[data-wv]', wv).forEach(b => b.setAttribute('aria-pressed', (b.dataset.wv === 'ph') === wPh)); all('[data-go]', wv).forEach(b => b.hidden = l.length < 2);
  new Image().src = src(wAt + 1); new Image().src = src(wAt - 1);
};
const wGo = d => { const n = walls().length; if (n < 2) return; wAt = (wAt + d + n) % n; wDraw(d); };
document.addEventListener('click', e => { const z = e.target.closest('[data-zoom]'); if (!z) return; wAt = walls().findIndex(p => p.id === +z.dataset.zoom); if (wAt < 0) return; wPh = innerWidth < innerHeight; wv.classList.remove('bare'); wDraw(0); open('wall'); });
all('[data-wv]', wv).forEach(b => b.onclick = () => { wPh = b.dataset.wv === 'ph'; wDraw(0); });
all('[data-go]', wv).forEach(b => b.onclick = () => wGo(+b.dataset.go));
document.addEventListener('keydown', e => { if (!wv.classList.contains('show')) return; wv.classList.remove('bare'); if (e.key === 'ArrowLeft') wGo(-1); if (e.key === 'ArrowRight') wGo(1); });
// ปัดซ้ายขวาเปลี่ยนรูป แตะรูปเฉยๆ ซ่อนหรือโชว์ปุ่ม
{ let x = null; const pic = $('wvPic'); pic.onpointerdown = e => { x = e.isPrimary && !e.button ? e.clientX : null; }; pic.onpointercancel = () => { x = null; };
  pic.onpointerup = e => { if (x === null || !e.isPrimary) return; const d = e.clientX - x; x = null; Math.abs(d) > 45 ? wGo(d < 0 ? 1 : -1) : Math.abs(d) < 10 && wv.classList.toggle('bare'); }; }
// เลื่อนลงแล้วเมนูหดเป็นแถบลอย กลับบนสุดแล้วขยาย (สองระยะกันกะพริบ)
const shrink = () => { const c = document.body.classList; c.toggle('scrolled', scrollY > (c.contains('scrolled') ? 16 : 70)); };
addEventListener('scroll', shrink, { passive: true }); shrink();

// เลื่อนถึงแล้วค่อยปรากฏ
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
all('.stats,.sec').forEach(s => { s.classList.add('rv'); io.observe(s); });

// ===== เพลง =====
// เล่นจากไฟล์ที่ song.file เริ่มตอนคลิกหรือแตะครั้งแรกตรงไหนก็ได้ (เบราว์เซอร์ห้ามเปิดเสียงก่อนผู้ใช้กด)
// ไม่นับลิงก์ที่เปิดแท็บใหม่ และถ้าลูกค้ากดหยุดเอง ครั้งหน้าจะไม่เล่นเองอีก  ไม่มีไฟล์ = ไม่มีปุ่มเพลง
const S = SHOP.song, au = S.file ? new Audio() : null, pill = $('pill'); pill.hidden = !au; let on = false;
const face = v => { on = v; pill.classList.toggle('playing', v); $('fab').innerHTML = ic(v ? 'pause-fill' : 'play-fill'); $('fab').setAttribute('aria-label', v ? 'หยุดเพลง' : 'เล่นเพลง'); };
// เสียง 0-100 จำค่าไว้ครั้งหน้า  iPhone ไม่ให้เว็บปรับระดับเสียง จึงเหลือปุ่มปิด/เปิดเสียงแทนแถบเลื่อน
const fixed = (() => { const a = new Audio(); a.volume = .5; return a.volume !== .5; })();
let vol = store('vol') === null ? S.volume : Math.min(100, Math.max(0, +store('vol') || 0)), last = vol || S.volume;
const loud = () => { if (au) { au.volume = vol / 100; au.muted = !vol; }
  $('vol').value = vol; $('vol').style.setProperty('--v', vol + '%'); $('mute').innerHTML = ic(vol > 50 ? 'volume-up-fill' : vol ? 'volume-down-fill' : 'volume-mute-fill');
  $('mute').setAttribute('aria-label', fixed ? (vol ? 'ปิดเสียง' : 'เปิดเสียง') : 'ปรับเสียงเพลง'); };
const setVol = v => { if (v) last = v; vol = v; store('vol', v); loud(); };
const slide = v => { pill.classList.toggle('open', v); $('vol').tabIndex = v ? 0 : -1; if (!fixed) $('mute').setAttribute('aria-expanded', v); };
const arm = () => { if (au && store('music') !== 'off') addEventListener('pointerup', first, true); }, disarm = () => removeEventListener('pointerup', first, true);
const start = () => au?.play().catch(arm), stop = () => au?.pause();
const first = e => { if (e.button > 0 || e.target.closest?.('a[target=_blank],#pill,[data-clip]')) return; disarm(); start(); };
if (au) { au.loop = true; au.preload = 'metadata'; au.src = S.file; au.onplay = () => face(true); au.onpause = () => face(false); au.onerror = () => { disarm(); pill.hidden = true; }; }
$('fab').onclick = () => { disarm(); store('music', on ? 'off' : 'on'); on ? stop() : start(); };
$('vol').oninput = e => setVol(+e.target.value);
$('mute').onclick = () => fixed ? setVol(vol ? 0 : last) : slide(!pill.classList.contains('open'));
addEventListener('pointerdown', e => { if (!e.target.closest?.('#pill')) slide(false); });
pill.onkeydown = e => { if (e.key === 'Escape') { slide(false); $('mute').focus(); } };
if (fixed) $('mute').removeAttribute('aria-expanded'); face(false); loud(); arm();
// เลื่อนลงแล้วหลบ ไม่บังราคาและปุ่มสั่งซื้อ เลื่อนขึ้นนิดเดียวก็กลับมา
{ let y0 = scrollY; addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - y0) < 8 && y > 80) return; pill.classList.toggle('away', y > 80 && y > y0); y0 = y; }, { passive: true }); }
// ===== หน้าในเว็บ: #/toolbox #/playbook #/guide #/settings #/showcase #/prismx =====
const prod = id => SHOP.products.find(p => p.id === id), P = PAGES;
const out = (t, h, k = '') => `<a class="key ${k}" ${ext(h)}>${t}</a>`;
const stage = (p, acts, extra = '') => `<section class="hero sub" style="${tone({ tone: p.tone })}"><div class="wrap hero-g"><div class="hero-in"><a class="back" href="#top">${ic('arrow-left')}หน้าแรก</a><h1 tabindex="-1">${esc(p.t)}</h1><p>${esc(p.d)}</p>${extra}<div class="hero-acts">${acts}</div></div><div class="stand"><span class="mark"></span><span class="pod"></span><div class="float"><img src="img/box/${esc(p.box)}.webp" alt="กล่อง ${esc(p.t)}"></div></div></div></section>`;
const plain = p => `<div class="wrap"><div class="sub-h"><a class="back" href="#top">${ic('arrow-left')}หน้าแรก</a><h1 tabindex="-1">${esc(p.t)}</h1><p>${esc(p.d)}</p></div>`;
const sec = (t, h, more = '') => `<section class="sec"><div class="sec-h"><h2>${esc(t)}</h2>${more}</div>${h}</section>`;
const acc = (l, n, html) => `<div class="ask one"><div>${l.map(([q, a], i) => `<details name="${n}"${i ? '' : ' open'}><summary>${esc(q)}<span class="pl">${ic('plus-lg')}</span></summary>${html ? `<div class="doc">${a}</div>` : `<p>${esc(a)}</p>`}</details>`).join('')}</div></div>`;
const info = l => `<div class="info2">${l.map(([i, t, d]) => `<div class="ic2">${ic(i)}<b>${esc(t)}</b><p>${esc(d)}</p></div>`).join('')}</div>`;
const list = l => `<ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const price = p => p ? `${baht(p.p)}${p.was ? ` <s>${baht(p.was)}</s>` : ''}` : 'สอบถามราคา';
// PRISMX: ชุดกรอบที่ขายมาจากระบบร้าน ยังไม่ตอบหรือปิดขาย = ไม่โชว์ แต่ปุ่มโหลดฟรีใช้ได้เสมอ
const paid = r => { const l = Object.keys(SHOP.later).filter(n => SHOP.later[n].self).map(n => SHOP.products.find(p => p.t === n)).filter(Boolean), s = r.querySelector('.sets'); s.closest('.sec').hidden = !l.length;
  s.innerHTML = l.map(x => `<a ${link(x)} style="${tone(x)}">${art(x)}<span><b>${esc(x.t)}</b><small>${esc(x.d)}</small><small>${x.out ? 'หมดชั่วคราว ถามใน Discord ได้' : 'จ่ายครั้งเดียว ได้คีย์ทันที'}</small></span><strong>${price(x)}</strong>${ic('arrow-right')}</a>`).join(''); };
const phone = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform);   // iPad บอกตัวเองว่าเป็น Mac
const VIEWS = {
  prismx: { html: () => { const p = P.prismx; return stage(p, phone ? `<button class="key" data-pclink>${ic('copy')}คัดลอกลิงก์ไปเปิดในคอม</button>` : out(`${ic('download')}โหลดฟรี`, SHOP.prismxDl).replace('<a ', '<a data-dl '), `<p class="need">${phone ? 'PRISMX ใช้ได้บนคอมเท่านั้น คัดลอกลิงก์นี้แล้วไปเปิดในคอมเพื่อโหลด' : esc(p.need)}</p>`)
      + `<div class="wrap">${sec('ตัวฟรีได้อะไรบ้าง', `<div class="tick">${p.points.map(([i, t]) => `<div>${ic(i)}<b>${esc(t)}</b></div>`).join('')}</div>`)}${sec('ตัวอย่างกรอบ', `<div class="frs">${p.frames.map(([f, t, k]) => `<figure><img src="img/frame/${f}.webp" alt="กรอบ ${esc(t)}" width="720" height="405" loading="lazy"><figcaption><b>${esc(t)}</b><span>${esc(k)}</span></figcaption></figure>`).join('')}</div><p class="sum">ดูภาพตัวอย่างครบทุกกรอบได้ในโปรแกรมก่อนซื้อ</p>`)}${sec('อยากได้กรอบเพิ่ม', '<div class="rows sets"></div>')}${sec('วิธีใช้', `<ol class="steps">${p.steps.map(([t, d]) => `<li><b>${esc(t)}</b><p>${esc(d)}</p></li>`).join('')}</ol>`)}${sec('คำถามเรื่อง PRISMX', acc(p.faq, 'px'))}</div>`; },
    on: r => { paid(r); const b = r.querySelector('[data-pclink]'), was = b?.innerHTML; if (b) b.onclick = async () => { const u = 'https://insidex.online/#/prismx'; try { await navigator.clipboard.writeText(u); b.innerHTML = ic('check2') + 'คัดลอกแล้ว'; setTimeout(() => b.innerHTML = was, 2500); } catch { r.querySelector('.need').textContent = u; } }; } },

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
        if (go) { stop(); const f = document.createElement('iframe'); f.title = d; f.allow = 'autoplay; encrypted-media; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`; box.replaceChildren(f); }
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
window.IX = Object.assign(window.IX || {}, { hit, $, all, esc, ic, ext, baht, tone, swapBox, open, close });
const siteTitle = document.title; addEventListener('hashchange', route); route(true);
const seen = () => hit('view', view || 'home'); addEventListener('hashchange', seen); seen();

}
