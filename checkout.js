// ล็อกอิน สั่งซื้อ จ่ายเงิน รับคีย์ ใช้ระบบร้านเดิม (SHOP.base) ขั้นตอนเดียวกับ js/shop.js ของ insidex.online
// ราคาที่จ่ายมาจากระบบร้านเท่านั้น ดึงราคาไม่ได้ = ไม่เปิดให้จ่าย
{
const { $, all, esc, ic, baht, tone, swapBox } = IX;
const M = $('coM'), box = $('shop'), late = ms => { const c = new AbortController(); setTimeout(() => c.abort(), ms); return c.signal; };
// ทุกคำขอมีเวลาจำกัด ระบบร้านไม่ตอบจะได้ลองใหม่ได้ ตรวจสลิปให้เวลานานกว่าเพราะต้องรอธนาคาร
const api = IX.demo || ((path, opt = {}) => fetch(SHOP.base + path, { credentials: 'include', signal: late(path === '/shop/buy-slip' ? 90000 : 20000), ...opt, headers: { ...(opt.body ? { 'Content-Type': 'application/json' } : {}), ...(user?.token ? { 'X-User-Token': user.token } : {}) } }));
const mem = (s, k, v) => { try { return v === undefined ? s.getItem(k) : v === null ? s.removeItem(k) : s.setItem(k, v); } catch { return null; } };
const LS = (k, v) => mem(localStorage, k, v), SS = (k, v) => mem(sessionStorage, k, v);
let user = null, step = 0, cart = [], live = [], promo = null, slip = null, busy = false, tt, run = 0;
const toast = (t, bad) => { const e = $('toast'); e.textContent = t; e.className = 'toast show' + (bad ? ' bad' : ''); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('show'), 4500); };
const row = id => live.find(x => x.id === id), info = id => { const n = row(id)?.name; return SHOP.products.find(p => p.id === id) || (SHOP.later[n] && { id, t: n, ...SHOP.later[n] }); };
const sells = x => x && x.price > 0 && +x.stock_count > 0 && (x.is_active || x.release_at && Date.now() >= new Date(x.release_at));
const sum = () => cart.reduce((n, id) => n + +row(id).price, 0), due = () => promo ? promo.total : sum();
const head = (n, t) => { step = n; $('coT').textContent = t; $('coSteps').hidden = !n; all('li', $('coSteps')).forEach((l, i) => { l.className = i + 1 < n ? 'done' : i + 1 === n ? 'now' : ''; i + 1 === n ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current'); }); };
const paint = html => { M.innerHTML = (IX.demo ? '<p class="co-demo">โหมดทดลอง ไม่มีการตัดเงินและไม่ใช่คีย์จริง</p>' : '') + html; M.scrollTop = 0; $('co').querySelector('.co-b').scrollTop = 0; M.animate([{ opacity: 0, transform: 'translateX(26px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
const stage = id => { const p = info(id) || { img: '../logo-big', tone: 'athenax' }; $('co').style.cssText = tone({ tone: p.tone }); swapBox($('coBox'), `img/box/${p.img}.webp`, '', 1); };
const show = () => { if (!box.classList.contains('show')) IX.open('shop'); };
const thumb = id => `<span class="co-th" style="${tone(info(id) || { tone: 'athenax' })}"><img src="img/box/${esc((info(id) || { img: '../logo-big' }).img)}.webp" alt=""></span>`;
const name = id => info(id)?.t || row(id)?.name || 'สินค้า';
const self = t => !!SHOP.later[t]?.self;   // โปรแกรมที่ลูกค้าโหลดแล้วใส่คีย์เอง
const file = t => !!SHOP.later[t]?.file;   // ขายเป็นไฟล์ คีย์คือลิงก์โหลด
const getFile = '<p class="co-hint">ไฟล์ ZIP มี 6 ขนาด ทั้งคอมและมือถือ กดโหลดซ้ำได้จากประวัติการซื้อ</p>';
const getApp = () => `<p class="co-hint">แตกไฟล์ เปิด PRISMX เลือกกรอบที่ล็อกอยู่ กดปลดล็อก แล้วใส่คีย์ ใช้ได้กับคอม 1 เครื่อง</p><a class="key" href="${esc(SHOP.prismxDl || SHOP.discord)}" target="_blank" rel="noopener">${SHOP.prismxDl ? ic('download') + 'โหลด PRISMX' : ic('discord') + 'ขอไฟล์ PRISMX ใน Discord'}</a>`;
const wait = t => paint(`<div class="co-wait"><span class="spin"></span><p>${esc(t)}</p></div>`);

// ── 1. คำสั่งซื้อ ──
const buy = async ids => {
  ids = [].concat(ids);
  if (busy || step === 2 && ids.length === 1 && cart.length === 1 && cart[0] === ids[0]) return show();   // ปิดหน้าต่างระหว่างจ่าย กลับมาต่อที่เดิม
  ids.forEach(id => IX.hit('product', id));
  const me = ++run; promo = slip = null; cart = []; head(1, 'สั่งซื้อ'); stage(ids[0]); wait('กำลังเช็กราคาและสต็อก'); show();
  try { const r = await api('/products'); if (!r.ok) throw 0; const l = await r.json(); if (me !== run) return; live = l; }
  catch { if (me !== run) return; paint(`<div class="co-wait"><p>โหลดราคาไม่สำเร็จ เช็กอินเทอร์เน็ตแล้วลองใหม่</p><button class="key" data-co="retry">ลองใหม่</button></div>`); M.dataset.ids = ids.join(); return; }
  SS('ix_new_order', null); cart = ids.filter(id => sells(row(id)));
  if (cart.length < ids.length) toast('สินค้าที่เลือกหมดชั่วคราวหรือยังไม่เปิดขาย', true);
  order();
};
const order = () => {
  head(1, 'สั่งซื้อ'); promo = slip = null;
  const hasV2 = cart.some(id => row(id).name === 'PRISMX V2');   // V2 รวม V1 แล้ว ไม่ให้ซื้อซ้ำ
  if (hasV2 && cart.some(id => row(id).name === 'PRISMX V1')) { cart = cart.filter(id => row(id).name !== 'PRISMX V1'); toast('V2 รวม V1 แล้ว เอา V1 ออกให้'); }
  if (cart.length) stage(cart[0]);
  const more = live.filter(x => sells(x) && !cart.includes(x.id) && !(hasV2 && x.name === 'PRISMX V1'));
  paint(`<ul class="co-list">${cart.map(id => { const x = row(id); return `<li>${thumb(id)}<span><b>${esc(name(id))}</b><small>เหลือ ${esc(+x.stock_count)} ชิ้น</small></span><strong>${x.original_price > x.price ? `<s>${baht(+x.original_price)}</s>` : ''}${baht(+x.price)}</strong><button data-co="drop" data-id="${+id}" aria-label="เอา ${esc(name(id))} ออก">${ic('x-lg')}</button></li>`; }).join('') || '<li class="co-none">ยังไม่ได้เลือกสินค้า</li>'}</ul>
  ${more.length ? `<details class="co-more"${cart.length ? '' : ' open'}><summary>เพิ่มสินค้าอื่น<span class="pl">${ic('plus-lg')}</span></summary><div>${more.map(x => `<button data-co="add" data-id="${+x.id}">${thumb(x.id)}<span>${esc(name(x.id))}<small>${baht(+x.price)}</small></span></button>`).join('')}</div></details>` : ''}
  <div class="co-sum"><span>ยอดชำระ</span><b>${baht(sum())}</b></div>
  <button class="key" data-co="pay"${cart.length ? '' : ' disabled'}>${user ? `ไปจ่ายเงิน${ic('arrow-right')}` : `${ic('discord')}Login เพื่อจ่ายเงิน`}</button>
  ${user ? '' : '<p class="co-hint">คีย์จะผูกกับบัญชี Discord ของคุณ ล็อกอินแล้วกลับมาที่คำสั่งซื้อนี้ได้เลย</p>'}`);
};

// ── 2. จ่ายเงิน ──
const crc = s => { let c = 0xFFFF; for (let i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (let j = 0; j < 8; j++) c = c & 0x8000 ? c << 1 ^ 0x1021 : c << 1; } return (c & 0xFFFF).toString(16).toUpperCase().padStart(4, '0'); };
const promptpay = amount => { const f = (i, v) => i + String(v.length).padStart(2, '0') + v, s = f('00', '01') + f('01', '12') + f('29', f('00', 'A000000677010111') + f('01', '0066' + SHOP.promptpay.replace(/^0/, ''))) + f('53', '764') + f('54', amount.toFixed(2)) + f('58', 'TH') + '6304'; return s + crc(s); };
const lib = () => window.qrcode ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'vendor/qrcode.js'; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
const qr = text => { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(), c = Math.ceil(480 / (n + 8)), k = document.createElement('canvas'); k.width = k.height = (n + 8) * c; const g = k.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, k.width, k.width); g.fillStyle = '#000'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect((x + 4) * c, (y + 4) * c, c, c); return k.toDataURL('image/png'); };
const pay = async () => {
  if (!cart.length || busy) return;
  if (!user) return login();
  const me = ++run, before = sum(), ids = cart; wait('กำลังสร้าง QR');
  // เช็กล็อกอินก่อนโชว์ QR ระบบร้านรับสลิปเฉพาะคนที่ล็อกอินอยู่ ลูกค้าจะได้ไม่โอนก่อนแล้วค่อยรู้ว่าล็อกอินหมดอายุ
  try { const [r, , h] = await Promise.all([api('/products'), lib(), api('/shop/history').catch(() => null)]); if (me !== run) return; if (h?.status === 401) { setUser(null); order(); return toast('การล็อกอินหมดอายุ', true); } if (!r.ok) throw 0; const l = await r.json(); if (me !== run) return; live = l; }
  catch { if (me !== run) return; order(); return toast('สร้าง QR ไม่สำเร็จ ลองใหม่อีกครั้ง', true); }
  cart = ids.filter(id => sells(row(id)));
  if (cart.length < ids.length) { order(); return toast('มีสินค้าที่เพิ่งหมด เช็กรายการอีกครั้ง', true); }
  if (sum() !== before) { order(); return toast('ราคาเพิ่งเปลี่ยน เช็กยอดอีกครั้ง', true); }
  bill();
};
const bill = () => {
  head(2, 'จ่ายเงิน'); slip = null;
  const src = qr(IX.demo ? 'INSIDEX DEMO - NOT A PAYMENT QR' : promptpay(due()));
  paint(`<button class="back" data-co="back">${ic('arrow-left')}แก้ไขรายการ</button>
  <div class="co-pay"><div class="co-qr"><img src="${src}" alt="${IX.demo ? 'QR ตัวอย่าง สแกนจ่ายไม่ได้' : 'QR พร้อมเพย์ ยอด ' + baht(due())}" width="220" height="220"><a class="btn ghost" href="${src}" download="INSIDEX-QR-${due()}.png" data-co="save">${ic('download')}บันทึก QR</a></div>
  <div><small>ยอดที่ต้องโอน</small><p class="co-amt">${promo ? `<s>${baht(sum())}</s>` : ''}${baht(due())}</p><p class="co-names">${cart.map(id => esc(name(id))).join(' + ')}</p>
  <ol><li>สแกน QR ด้วยแอปธนาคาร</li><li>โอนให้ตรงยอด ห้ามปัดเศษ</li><li>แนบสลิปภายใน 30 นาที</li></ol></div></div>
  ${promo ? `<div class="co-code on"><span>${ic('tag')}โค้ด <b>${esc(promo.code)}</b> ลด ${baht(+promo.discount)}</span><button data-co="uncode" aria-label="ยกเลิกโค้ด">${ic('x-lg')}</button></div>` : `<form class="co-code" id="coCode"><input aria-label="โค้ดส่วนลด" placeholder="โค้ดส่วนลด (ใส่ก่อนโอน)" maxlength="40" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn ghost">ใช้โค้ด</button></form>`}<p class="co-err" role="status" aria-live="polite"></p>
  <label class="co-slip"><input type="file" accept="image/*" class="sr"><i class="bi bi-upload" aria-hidden="true"></i><span><b>แนบสลิปโอนเงิน</b><small>ไฟล์รูป ไม่เกิน 20MB</small></span></label>
  <div class="co-agree"><label><input type="checkbox" id="coOk"><span>ฉันอ่านและยอมรับนโยบายของร้าน</span></label><button data-co="policy">อ่านนโยบาย</button></div><div class="co-pol" hidden></div>
  <button class="key" data-co="send">${ic('check-lg')}ยืนยันการจ่ายเงิน</button>`);
};
const code = async f => {
  const v = f.querySelector('input').value.trim(), b = f.querySelector('button'), err = M.querySelector('.co-err'), me = run; if (!v) return f.querySelector('input').focus();
  b.disabled = true; err.textContent = '';
  try { const r = await api('/shop/promo-code', { method: 'POST', body: JSON.stringify({ code: v, product_ids: cart }) }), d = await r.json().catch(() => ({})); if (me !== run || step !== 2 || !f.isConnected) return;
    if (d.login) { err.innerHTML = `${esc(d.error)} <button data-login>Login อีกครั้ง</button>`; return; }
    if (!r.ok || !d.success || !(d.total >= 0)) { err.textContent = d.message || d.error || 'ใช้โค้ดไม่ได้'; return; }
    promo = d; bill(); toast(`ใช้โค้ดแล้ว ยอดใหม่ ${baht(+d.total)}`);
  } catch { err.textContent = 'เชื่อมต่อไม่สำเร็จ ลองใหม่อีกครั้ง'; } finally { b.disabled = false; }
};
const read = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });
// ย่อรูปสลิปใหญ่ให้ด้านยาวไม่เกิน 1600px ก่อนส่ง ย่อไม่ได้ก็ส่งไฟล์เดิม
const small = async f => { const src = await read(f); try { const i = new Image(); i.src = src; await i.decode(); const k = Math.min(1, 1600 / Math.max(i.naturalWidth, i.naturalHeight)); if (k === 1 && f.size < 7e5) return src; const c = document.createElement('canvas'); c.width = i.naturalWidth * k; c.height = i.naturalHeight * k; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); const o = c.toDataURL('image/jpeg', .85); return o.length < src.length ? o : src; } catch { return src; } };
const attach = async f => {
  const l = M.querySelector('.co-slip'); if (!f) return;
  if (!f.type.startsWith('image/') || f.size > 20 * 1024 * 1024) { slip = null; l.classList.remove('on'); l.querySelector('input').value = ''; return toast(f.type.startsWith('image/') ? 'รูปใหญ่เกิน 20MB' : 'แนบได้เฉพาะไฟล์รูป', true); }
  slip = f; l.classList.add('on'); l.querySelector('b').textContent = 'แนบสลิปแล้ว'; l.querySelector('small').textContent = f.name;
};
const send = async b => {
  if (busy) return;
  if (!slip) return toast('แนบสลิปก่อนยืนยัน', true);
  if (!$('coOk').checked) return toast('ติ๊กยอมรับนโยบายของร้านก่อน', true);
  const label = b.innerHTML; busy = true; M.inert = true; b.innerHTML = '<span class="spin"></span>กำลังตรวจสลิป อย่าปิดหน้านี้';
  try {
    const r = await api('/shop/buy-slip', { method: 'POST', body: JSON.stringify({ product_ids: cart, discord_id: user.discord_id, slip_image: await small(slip), promo_code: promo?.code }) }), d = await r.json();
    if (d.success) { keys(d); return show(); }
    if (d.login) M.querySelector('.co-err').innerHTML = `${esc(d.error)} <button data-login>Login อีกครั้ง</button>`; else M.querySelector('.co-err').textContent = d.message || d.error || 'ตรวจสลิปไม่ผ่าน ติดต่อทีมงานใน Discord พร้อมสลิป'; toast(d.message || d.error || 'ตรวจสลิปไม่ผ่าน', true);
  } catch { // ไม่รู้ว่าระบบรับสลิปไปแล้วหรือยัง ห้ามชวนให้โอนซ้ำ
    M.querySelector('.co-err').innerHTML = 'การเชื่อมต่อหลุดระหว่างตรวจสลิป อย่าโอนซ้ำ <button data-co="history">เช็กประวัติการซื้อ</button> ก่อน ถ้าไม่มีคีย์ให้กดยืนยันอีกครั้งด้วยสลิปเดิม';
  } finally { busy = false; M.inert = false; b.innerHTML = label; M.querySelector('.co-err:not(:empty)')?.scrollIntoView({ block: 'center' }); }
};

// ── 3. คีย์ ──
// แพ็กเก็บหลายคีย์ในช่องเดียว "ATHENAX: xxx | SHX V2: yyy" แยกเป็นแถวละโปรแกรม
const keyRows = k => { if (/^https:\/\/downloadx\.insidex\.online\/api\/wallpaper\/[\w-]+$/.test(k)) return `<div class="co-key"><a class="key" href="${esc(k)}" target="_blank" rel="noopener">${ic('download')}โหลดวอลเปเปอร์</a></div>`; const p = String(k).split(' | ').map(s => /^([A-Z0-9][A-Z0-9 .+]*): (\S+)$/.exec(s)); return (p.length > 1 && p.every(Boolean) ? p.map(m => [m[1], m[2]]) : [['', k]]).map(([t, v]) => `<div class="co-key">${t ? `<small>${esc(t)}</small>` : ''}<code>${esc(v)}</code><button class="btn ghost" data-copy="${esc(v)}">${ic('copy')}คัดลอก</button></div>`).join(''); };
const keys = d => {
  const names = d.products || [], own = names.filter(self).length, files = names.filter(file).length, team = !(own + files) || names.length > own + files;
  head(3, 'รับ Key'); $('toast').classList.remove('show'); slip = promo = null; cart = [];
  paint(`<div class="co-ok"><span>${ic('check-lg')}</span><h3 tabindex="-1">จ่ายเงินสำเร็จ</h3></div>${(d.keys || []).map((k, i) => `<div class="co-item"><b>${esc(d.products?.[i] || 'KEY ' + (i + 1))}</b>${keyRows(k)}</div>`).join('')}
  ${files ? getFile : ''}${own ? getApp() : ''}${team ? `<p class="co-hint">${own + files ? 'สินค้าอื่น: ' : ''}ส่งคีย์ให้แอดมินใน Discord ทีมงานจะ Remote เข้ามาลงให้ ดูคีย์ย้อนหลังได้ที่ประวัติการซื้อ</p><a class="key" href="${esc(SHOP.discord)}" target="_blank" rel="noopener">${ic('discord')}ไปที่ Discord</a>` : own ? '<p class="co-hint">ดูคีย์ย้อนหลังได้ที่ประวัติการซื้อ</p>' : ''}`);
  M.querySelector('h3').focus({ preventScroll: true });
};

// ── บัญชี ──
const clean = r => { const s = (v, n) => typeof v === 'string' && v.length <= n ? v : ''; const u = r && s(r.username, 100).trim(); return u ? { username: u, token: /[\s<>"']/.test(r.token) ? '' : s(r.token, 1000), discord_id: /^\d{5,25}$/.test(r.discord_id) ? String(r.discord_id) : '', avatar: /^https:\/\/cdn\.discordapp\.com\/[\w./-]*$/.test(r.avatar) ? r.avatar : '', is_admin: !!r.is_admin } : null; };
const face = () => all('[data-login]').forEach(b => { if (b.closest('.co')) return; b.innerHTML = user ? `${user.avatar ? `<img class="ava" src="${esc(user.avatar)}" alt="">` : ic('person')}<span>${esc(user.username)}</span>` : ic('discord') + 'Login'; b.setAttribute('aria-label', user ? 'บัญชีของ ' + user.username : 'Login ด้วย Discord'); });
const setUser = (u, save = true) => { user = u; if (save && !IX.demo) LS('ix_user', u ? JSON.stringify(u) : null); face(); };
const resume = () => { let o; try { o = JSON.parse(SS('ix_new_order')); } catch {} const ids = o && Date.now() - o.at < 6e5 && Array.isArray(o.ids) ? o.ids.map(Number).filter(Number.isInteger) : []; ids.length ? buy(ids) : SS('ix_new_order', null); };
// กันลิงก์ ?code= จากข้างนอก: สุ่มรหัสลับเก็บไว้ในแท็บนี้ ส่งแค่ SHA-256 ไปตอนเริ่มล็อกอิน แล้วส่งตัวจริงตอนแลก code ระบบร้านจึงรับเฉพาะ code ที่ออกให้แท็บนี้
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const login = async () => { if (cart.length && (step === 1 || step === 2)) SS('ix_new_order', JSON.stringify({ at: Date.now(), ids: cart })); SS('ix_pending_order', null); if (IX.demo) { setUser(clean(IX.demoUser)); toast('ล็อกอินจำลองแล้ว'); return SS('ix_new_order') ? resume() : account(); } const v = b64(crypto.getRandomValues(new Uint8Array(32))); SS('ix_login', v); location.href = SHOP.base + '/auth/discord?challenge=' + b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))); };
const account = () => { head(0, 'บัญชีของฉัน'); $('co').style.cssText = tone({ tone: 'athenax' }); swapBox($('coBox'), 'img/logo-big.webp', '', 1);
  paint(`<div class="co-me">${user.avatar ? `<img src="${esc(user.avatar)}" alt="">` : `<span>${ic('person')}</span>`}<div><b>${esc(user.username)}</b><small>Discord ${esc(user.discord_id)}</small></div><button class="btn ghost" data-co="logout">${ic('box-arrow-right')}ออกจากระบบ</button></div>${user.is_admin ? `<a class="btn ghost co-admin" href="https://downloadx.insidex.online/cloud/store" target="_blank" rel="noopener">${ic('bar-chart')}ดูหลังบ้านร้าน</a>` : ''}<h3>ประวัติการซื้อ</h3><div id="coHist"><div class="co-wait"><span class="spin"></span></div></div>`); show(); history_(); };
const history_ = async () => { const h = $('coHist'), me = ++run; try { const r = await api('/shop/history'); if (me !== run || !h.isConnected) return; if (r.status === 401) { h.innerHTML = '<p class="co-hint">การล็อกอินหมดอายุ</p><button class="key" data-co="again">Login อีกครั้ง</button>'; return; } if (!r.ok) throw 0; const l = await r.json();
  h.innerHTML = l.length ? l.map(x => `<div class="co-item"><b>${esc(x.product_name)}</b><small>${esc(new Date(x.created_at).toLocaleString({ en: 'en-GB', vi: 'vi-VN' }[document.documentElement.lang] || 'th-TH', { dateStyle: 'medium', timeStyle: 'short' }))}</small>${keyRows(x.key)}${self(x.product_name) ? getApp() : file(x.product_name) ? getFile : ''}</div>`).join('') : '<p class="co-hint">ยังไม่มีประวัติการซื้อ</p>'; } catch { if (me === run && h.isConnected) h.innerHTML = '<p class="co-hint">โหลดประวัติไม่สำเร็จ</p><button class="btn ghost" data-co="history">ลองใหม่</button>'; } };
const logout = async () => { try { await api('/auth/logout', { method: 'POST' }); } catch {} setUser(null); step = 0; IX.close(); toast('ออกจากระบบแล้ว'); };

const acts = { retry: () => buy(M.dataset.ids.split(',').map(Number)), pay, back: () => { if (!busy) order(); }, send, uncode: () => { promo = null; bill(); }, logout, again: login, history: () => user && !busy && account(),
  add: b => { cart.push(+b.dataset.id); order(); }, drop: b => { cart = cart.filter(x => x !== +b.dataset.id); order(); },
  policy: () => { const p = M.querySelector('.co-pol'); p.hidden = !p.hidden; if (!p.innerHTML) p.innerHTML = PAGES.policy.s.map(([t, l]) => `<h4>${esc(t)}</h4><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join(''); } };
// iPhone: ใช้แผ่นแชร์เพื่อบันทึกลงรูปภาพ เพราะลิงก์ดาวน์โหลดไปลง Files ซึ่งแอปธนาคารเปิดไม่ได้
const save = async (a, e) => { const ios = /iP(ad|hone|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1; if (!ios || !navigator.canShare) return toast('บันทึก QR แล้ว'); const s = atob(a.href.split(',')[1]), f = new File([Uint8Array.from(s, c => c.charCodeAt(0))], a.download, { type: 'image/png' }); if (!navigator.canShare({ files: [f] })) return; e.preventDefault(); try { await navigator.share({ files: [f] }); } catch {} };
document.addEventListener('click', async e => {
  const a = e.target.closest('a[href^="?buy="]'), b = e.target.closest('[data-co]'), l = e.target.closest('[data-login]'), c = e.target.closest('[data-copy]');
  if (a && !e.ctrlKey && !e.metaKey) { e.preventDefault(); if ($('search').classList.contains('show') || $('wall').classList.contains('show')) IX.close(); buy(+new URLSearchParams(a.search).get('buy')); }
  else if (l) user && !l.closest('.co') ? account() : login();
  else if (c) { let ok = true; try { await navigator.clipboard.writeText(c.dataset.copy); } catch { ok = false; getSelection().selectAllChildren(c.parentElement.querySelector('code')); } c.innerHTML = ok ? ic('check-lg') + 'คัดลอกแล้ว' : 'กด Ctrl+C'; }
  else if (b) b.dataset.co === 'save' ? save(b, e) : acts[b.dataset.co](b);
});
M.addEventListener('submit', e => { e.preventDefault(); code(e.target); });
M.addEventListener('change', e => { if (e.target.type === 'file') attach(e.target.files[0]); });
addEventListener('beforeunload', e => { if (busy) e.preventDefault(); });

// กลับจาก Discord / ลิงก์ ?buy=<id> จากเว็บอื่นของร้าน
const q = new URLSearchParams(location.search), got = q.get('code'), started = SS('ix_login'), id = Number(q.get('buy'));
try { setUser(IX.demo ? null : clean(JSON.parse(LS('ix_user'))), false); } catch { face(); }
if (got || q.get('error') || id) window.history.replaceState({}, '', location.pathname + location.hash);
if (got) { SS('ix_login', null);
  if (started) api('/auth/exchange', { method: 'POST', body: JSON.stringify({ code: got, verifier: started }) }).then(async r => { const u = r.ok && clean((await r.json()).user); if (!u) throw 0; setUser(u); toast('ยินดีต้อนรับ ' + u.username); resume(); }).catch(() => toast('Login ไม่สำเร็จ ลองใหม่อีกครั้ง', true));
} else if (q.get('error')) { SS('ix_login', null); toast('Login ไม่สำเร็จหรือถูกยกเลิก ลองใหม่อีกครั้ง', true); }
else if (Number.isInteger(id) && id > 0) buy(id); else if (user) resume();
}
