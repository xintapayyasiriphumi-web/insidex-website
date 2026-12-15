/* ══════════════════════════════════════════════════
   INSIDEX — Shop system
   Discord login → pick products → PromptPay QR → slip verify → license key
══════════════════════════════════════════════════ */

const API = 'https://cozy-healing-production-ee02.up.railway.app';
const LOGIN_URL = `${API}/auth/discord`;
const PROMPTPAY_ID = '0822099267';

const CATEGORY_ORDER = ['setting', 'v25', 'athenax-pack', 'pack', 'supportx'];
const CATEGORY_META = {
  setting:  { label: 'Standard' },
  v25:      { label: 'V2.5',      tone: 'is-accent' },
  'athenax-pack': { label: 'ATHENAX Pack', tone: 'is-accent' },
  pack:     { label: 'Pack V2.5', tone: 'is-accent' },
  supportx: { label: 'SupportX',  tone: 'is-gold' },
};
const SHOP_TABS = [
  { key: 'all',      label: 'ทั้งหมด',  cats: CATEGORY_ORDER },
  { key: 'standard', label: 'Standard', cats: ['setting'] },
  { key: 'v25',      label: 'V2.5',     cats: ['v25', 'pack'] },
  // packs stay hidden on the API until they have stock, so this tab shows only once one is for sale
  { key: 'athenax',  label: 'ATHENAX Pack', cats: ['athenax-pack'], hideEmpty: true },
  { key: 'supportx', label: 'SupportX', cats: ['supportx'] },
];
const STEP_HINTS = {
  1: 'เลือกสินค้าที่ต้องการ',
  2: 'สแกน QR แล้วแนบสลิปโอนเงิน',
  3: 'ชำระเงินสำเร็จ — รับ Key ได้เลย',
};
const CONFIRM_LABEL = '<svg class="i"><use href="#i-check"/></svg> ยืนยันการชำระเงิน';
const SKELETON_CARD = '<div class="sk-card"><div class="skeleton sk-img"></div><div class="sk-body"><div class="skeleton sk-line w-60"></div><div class="skeleton sk-line"></div><div class="skeleton sk-line w-30"></div></div></div>';

let currentUser = null;
let shopProducts = [];
let shopTab = 'all';
let shopStep = 1;
let selectedProducts = [];
let appliedPromo = null;
let qrTotal = 0;   // ยอดของ QR ที่แสดงอยู่ — ใช้ตั้งชื่อไฟล์ตอนบันทึก   // { code, label, subtotal, discount, total } จาก POST /shop/promo-code

/* ══ Auth ══
   OAuth เริ่มจากหน้านี้เสมอ: ก่อนออกไป Discord เขียน nonce ลง sessionStorage แล้ว
   callback ถึงจะยอมรับ ?user= — nonce รอดข้าม navigation ของแท็บเดิม แต่เว็บอื่น
   เขียนให้ไม่ได้ ลิงก์ ?user= ที่ส่งมาจากข้างนอกจึงไม่มี nonce และถูกทิ้ง
   (ไม่งั้นคนส่งลิงก์ยัด token ของตัวเองใส่เครื่องลูกค้าได้ แล้ว key ที่ลูกค้าจ่ายเงิน
   ซื้อจะไปเข้าบัญชีคนนั้น) */
const LOGIN_NONCE_KEY = 'ix_login';
// สินค้าที่เลือกไว้ก่อนออกไป Login — กลับมาแล้วเปิดคำสั่งซื้อเดิมให้ต่อเลย
// เก่าเกิน 10 นาที (เช่นกดยกเลิกที่ Discord แล้วมา Login ทีหลัง) ทิ้งไป ไม่เด้งร้านขึ้นมาเอง
const PENDING_ORDER_KEY = 'ix_pending_order';
const PENDING_ORDER_TTL = 10 * 60 * 1000;

function beginLogin() {
  let nonce;
  try { nonce = crypto.randomUUID(); } catch { nonce = `${Date.now()}.${Math.random()}`; }
  session.set(LOGIN_NONCE_KEY, nonce);
}

// ลิงก์ Login ทุกอัน — ปุ่มใน index.html และที่ render จาก JS — ผ่านทางนี้
document.addEventListener('click', e => {
  if (e.target.closest(`a[href^="${LOGIN_URL}"]`)) beginLogin();
});

/* รับแค่ field ที่ใช้จริงและบังคับชนิด — payload แปลกปลอมไม่ถูกเก็บลงเครื่อง
   avatar จำกัดเฉพาะ CDN ของ Discord, is_admin เป็น badge เท่านั้น (backend เช็คสิทธิ์จริงอยู่แล้ว) */
function sanitizeUser(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const text = (value, max) => (typeof value === 'string' && value.length <= max ? value : '');
  const username = text(raw.username, 100).trim();
  if (!username) return null;

  const token = typeof raw.token === 'string' && raw.token.length <= 1000 && !/[\s<>"']/.test(raw.token)
    ? raw.token
    : '';

  return {
    username,
    token,
    discord_id: /^\d{5,25}$/.test(raw.discord_id) ? String(raw.discord_id) : '',
    avatar: /^https:\/\/cdn\.discordapp\.com\/[\w./-]*$/.test(raw.avatar) ? raw.avatar : '',
    is_admin: !!raw.is_admin,
  };
}

function storeUser(user, welcome) {
  store.set('ix_user', JSON.stringify(user));
  setUser(user);
  if (welcome) toast(`ยินดีต้อนรับ ${user.username}!`, 'success');
  resumeOrder();
}

function resumeOrder() {
  const raw = session.get(PENDING_ORDER_KEY);
  if (!raw) return;
  session.remove(PENDING_ORDER_KEY);
  let ids = [];
  try {
    const { at, ids: saved } = JSON.parse(raw);
    if (Date.now() - Number(at) < PENDING_ORDER_TTL) ids = saved.map(Number).filter(Number.isInteger);
  } catch {}
  // one item: the buyer already chose it, so go straight on to payment
  if (ids.length === 1) openShopProduct(ids[0]);
  else if (ids.length) openShop(ids);
}

/* แลกโค้ดส่งต่อเป็นข้อมูล user — โค้ดใช้ได้ครั้งเดียว อายุ 2 นาที
   ทำให้ token 30 วันไม่ต้องเดินทางมาใน URL (ไม่ค้างใน history หรือ log ของ Cloudflare) */
async function exchangeLogin(code, welcome) {
  try {
    const res = await fetch(`${API}/auth/exchange`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ code }),
    });
    const user = res.ok ? sanitizeUser((await res.json()).user) : null;
    if (user) storeUser(user, welcome);
    else toast('Login ไม่สำเร็จ กดปุ่ม Login ใหม่อีกครั้ง', 'error');
  } catch {
    toast('ต่อกับเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง', 'error');
  }
}

function checkLogin() {
  const params = new URLSearchParams(location.search);
  const handoff = params.get('code');     // ทางใหม่: โค้ดส่งต่อใช้ครั้งเดียว
  const userParam = params.get('user');   // ทางเดิม: ข้อมูล user มาทั้งก้อนใน URL

  // Coming back from the Discord OAuth callback
  if (handoff || userParam) {
    const started = session.get(LOGIN_NONCE_KEY);
    session.remove(LOGIN_NONCE_KEY);                   // ใช้ได้ครั้งเดียว
    history.replaceState({}, '', location.pathname);   // ไม่ค้างใน URL แม้ payload จะถูกทิ้ง
    const welcome = params.get('login') === 'success';

    // ไม่ได้มาจากการกด Login ที่หน้านี้ → ทิ้ง ไม่แตะ session ที่ลูกค้ามีอยู่
    if (started && handoff) {
      exchangeLogin(handoff, welcome);                 // จบเองเมื่อ backend ตอบ
    } else if (started && userParam) {
      let user = null;
      try { user = sanitizeUser(JSON.parse(decodeURIComponent(userParam))); } catch {}
      if (user) { storeUser(user, welcome); return; }
    }
  }

  const saved = store.get('ix_user');
  if (saved) {
    let user = null;
    try { user = sanitizeUser(JSON.parse(saved)); } catch {}
    if (user) setUser(user);
    else store.remove('ix_user');
  }
}

function setUser(user) {
  currentUser = user;
  $('#loginBtn').hidden = true;
  $('#userBar').hidden = false;

  const avatar = $('#navAvatar');
  avatar.hidden = !user.avatar;
  if (user.avatar) {
    avatar.onerror = () => { avatar.hidden = true; };
    avatar.src = user.avatar;
  }
  $('#navUsername').textContent = user.username;
  const badge = $('#navBadge');
  badge.textContent = user.is_admin ? 'ADMIN' : 'MEMBER';
  badge.classList.toggle('admin', !!user.is_admin);

  $('#profileName').textContent = user.username;
  $('#profileId').textContent = `Discord: ${user.discord_id}`;
  $('#profileAvatar').innerHTML = user.avatar
    ? `<img src="${esc(user.avatar)}" alt="">`
    : esc((user.username || '?').slice(0, 2).toUpperCase());
  renderPayButtons();
}

async function doLogout() {
  try { await fetch(`${API}/auth/logout`, { method: 'POST', credentials: 'include' }); } catch {}
  store.remove('ix_user');
  currentUser = null;
  $('#loginBtn').hidden = false;
  $('#userBar').hidden = true;
  closeModal('modalUser');
  renderPayButtons();
  toast('ออกจากระบบแล้ว', 'info');
}

/* Entry point for every "buy" button on the page.
   Anyone can open the shop and build an order; Discord login is asked for at "ไปชำระเงิน",
   because the key is delivered to the buyer's Discord account. */
function buyNow(productId, pickId = null) {
  if (productId && currentUser) openShopProduct(productId);
  else openShop(pickId || productId);
}

/* ══ Products ══ */
async function fetchProducts() {
  const res = await fetch(`${API}/products`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function showProductSkeleton() {
  $('#productList').innerHTML = `<div class="pgrid">${SKELETON_CARD.repeat(4)}</div>`;
}

// A failed product load shows this with a retry that repeats the same open (same picks)
let retryShopOpen = () => openShop();
const SHOP_LOAD_FAILED = '<p class="shop-empty">โหลดสินค้าไม่สำเร็จ เช็กอินเทอร์เน็ตแล้วลองใหม่'
  + '<br><button class="btn btn-outline btn-xs" type="button" data-action="shop-retry">ลองใหม่</button></p>';
Actions['shop-retry'] = () => retryShopOpen();

// pick: one product id (a shelf card — opens on its tab, already in the order)
// or several (an order resumed after Login)
async function openShop(pick = null) {
  const pickIds = [].concat(pick ?? []).filter(Boolean);
  retryShopOpen = () => openShop(pick);
  openModal('modalShop');
  selectedProducts = [];
  shopTab = 'all';
  showShopStep(1);
  showProductSkeleton();
  try {
    shopProducts = await fetchProducts();
    const picks = pickIds.map(id => shopProducts.find(p => p.id === id)).filter(Boolean);
    if (picks.length === 1) {
      const tab = SHOP_TABS.find(t => t.key !== 'all' && t.cats.includes(catOf(picks[0])));
      if (tab) shopTab = tab.key;
    }
    selectedProducts = picks
      .filter(p => { const { soon, out } = productState(p); return !soon && !out; })
      .map(p => ({ id: p.id, name: p.name, price: p.price }));
    renderShopProducts();
    updateCheckoutBar();
    if (picks.length > selectedProducts.length) toast('สินค้าที่เลือกหมดชั่วคราวหรือยังไม่เปิดขาย', 'error');
    $('#productList .pcard.selected')?.scrollIntoView({ block: 'nearest' });
  } catch {
    $('#productList').innerHTML = SHOP_LOAD_FAILED;
  }
}

// Straight to payment for a single product (e.g. GOATX banner)
async function openShopProduct(productId) {
  retryShopOpen = () => openShopProduct(productId);
  openModal('modalShop');
  selectedProducts = [];
  showShopStep(1);
  showProductSkeleton();
  try {
    shopProducts = await fetchProducts();
    const p = shopProducts.find(x => x.id === productId);
    if (!p) { renderShopProducts(); toast('ไม่พบสินค้า', 'error'); return; }
    // never open payment for something that cannot be delivered
    const { soon, out } = productState(p);
    if (soon || out) { renderShopProducts(); updateCheckoutBar(); toast(soon ? 'สินค้านี้ยังไม่เปิดขาย' : 'สินค้านี้หมดชั่วคราว', 'error'); return; }
    startPayment([{ id: p.id, name: p.name, price: p.price }]);
  } catch {
    $('#productList').innerHTML = SHOP_LOAD_FAILED;   // was a toast over skeletons that never cleared
  }
}

function productState(p) {
  const release = p.release_at ? new Date(p.release_at).getTime() : null;
  const released = release !== null && Date.now() >= release;
  return { soon: !p.is_active && !released, out: p.stock_count <= 0 };
}

const isSelected = id => selectedProducts.some(p => p.id === id);

/* Promo: the API returns the price in effect as `price` and the normal one as `original_price`
   only while a promo runs — the backend decides, so nothing here knows promo dates or prices. */
const fmt = n => Number(n).toLocaleString();
const hasPromo = p => p.original_price > p.price;
// no promo but a struck price = a pack's bought-separately price (compare_price on the API)
const wasHtml = p => `<s class="price-was"><span class="sr-only">${p.promo ? 'ราคาปกติ' : 'ราคาซื้อแยก'} </span>฿${fmt(p.original_price)}</s>`;
const promoChipHtml = p => `<span class="chip chip-promo">ลด ฿${fmt(p.original_price - p.price)}</span>`;

// Pinned to the top of the product list as the best seller (Max Pack → v2.5)
const FEATURED_ID = 8;

function renderProductCard(p, hot = false) {
  const { soon, out } = productState(p);
  const gold = p.category === 'supportx';
  const selected = isSelected(p.id);
  const classes = ['pcard', hot && 'is-hot', gold && 'is-gold', soon && 'is-soon', out && !soon && 'is-out', selected && 'selected']
    .filter(Boolean).join(' ');
  const badge = hot
    ? '<span class="chip chip-hot pcard-badge"><svg class="i"><use href="#i-flame"/></svg>ยอดฮิต</span>'
    : gold ? '<span class="chip chip-gold pcard-badge">Limited</span>' : '';
  const media = p.image_url
    ? `<img class="pcard-img" src="${esc(p.image_url)}" alt="${esc(p.name)}" loading="lazy" decoding="async">`
    : `<div class="pcard-ph"><svg class="i"><use href="#${gold ? 'i-bulb' : 'i-gear'}"/></svg></div>`;
  const stock = soon ? 'SOON' : out ? 'OUT' : `${Number(p.stock_count) || 0} left`;

  return `
    <div class="${classes}" role="button" tabindex="${out && !soon ? -1 : 0}" aria-pressed="${selected}"
         data-action="select-product" data-id="${Number(p.id)}">
      ${badge}
      <span class="pcard-check"><svg class="i"><use href="#i-check"/></svg></span>
      ${soon ? '<span class="pcard-soon">COMING SOON</span>' : ''}
      ${media}
      <div class="pcard-body">
        <p class="pcard-name">${esc(p.name)}</p>
        <p class="pcard-desc">${esc(p.description || '')}</p>
        <div class="pcard-foot">
          <div class="pcard-pricebox">
            ${soon ? '<span class="pcard-price">เร็วๆ นี้</span>'   // no price until launch
              : `${hasPromo(p) ? `<span class="pcard-promo">${wasHtml(p)}${promoChipHtml(p)}</span>` : ''}
            <span class="pcard-price"><span class="cur">฿</span>${fmt(p.price)}</span>`}
          </div>
          <span class="pcard-stock${out ? ' empty' : ''}">${stock}</span>
        </div>
      </div>
    </div>`;
}

const catOf = p => CATEGORY_ORDER.includes(p.category) ? p.category : 'setting';

function renderShopProducts() {
  const featured = shopProducts.find(p => p.id === FEATURED_ID);

  // The featured product is pulled out of its group and pinned on top instead
  const grouped = {};
  for (const p of shopProducts) {
    if (p !== featured) (grouped[catOf(p)] ||= []).push(p);
  }
  const showsFeatured = tab => !!featured && tab.cats.includes(catOf(featured));
  const countOf = tab => tab.cats.reduce((n, c) => n + (grouped[c]?.length || 0), 0) + (showsFeatured(tab) ? 1 : 0);

  const tabsHtml = SHOP_TABS.filter(t => !t.hideEmpty || countOf(t) > 0).map(t => `
    <button class="shop-tab${t.key === shopTab ? ' active' : ''}" role="tab" aria-selected="${t.key === shopTab}"
            data-action="shop-tab" data-tab="${t.key}">${t.label}<span class="tab-count">${countOf(t)}</span></button>`
  ).join('');

  const activeTab = SHOP_TABS.find(t => t.key === shopTab) || SHOP_TABS[0];
  const cats = activeTab.cats.filter(c => grouped[c]?.length);
  const withLabels = shopTab === 'all' && cats.length > 1;
  const pinnedHtml = showsFeatured(activeTab)
    ? (withLabels ? '<p class="pgroup-label is-hot">ยอดฮิต</p>' : '') + renderProductCard(featured, true)
    : '';
  const cardsHtml = pinnedHtml + cats.map(c => {
    const meta = CATEGORY_META[c];
    const label = withLabels ? `<p class="pgroup-label ${meta.tone || ''}">${meta.label}</p>` : '';
    return label + grouped[c].map(p => renderProductCard(p)).join('');
  }).join('');

  $('#productList').innerHTML = `
    <div class="shop-tabs" role="tablist">${tabsHtml}</div>
    <div class="pgrid">${cardsHtml || '<p class="shop-empty">ไม่มีสินค้าในหมวดนี้</p>'}</div>`;
}

Actions['shop-tab'] = el => { shopTab = el.dataset.tab; renderShopProducts(); };

Actions['select-product'] = el => {
  const p = shopProducts.find(x => x.id === Number(el.dataset.id));
  if (!p) return;
  const { soon, out } = productState(p);
  if (soon) { toast('สินค้านี้ยังไม่พร้อมขาย', 'info'); return; }
  if (out) return;

  const i = selectedProducts.findIndex(x => x.id === p.id);
  if (i > -1) selectedProducts.splice(i, 1);
  else selectedProducts.push({ id: p.id, name: p.name, price: p.price });
  el.classList.toggle('selected', i === -1);
  el.setAttribute('aria-pressed', String(i === -1));
  updateCheckoutBar();
};

// ลบสินค้าจากสรุปคำสั่งซื้อ (เฉพาะตอนเลือกสินค้า — หน้าจ่ายเงินยอดผูกกับ QR แล้ว)
Actions['order-remove'] = el => {
  const id = Number(el.dataset.id);
  selectedProducts = selectedProducts.filter(p => p.id !== id);
  const card = $(`#productList .pcard[data-id="${id}"]`);
  if (card) { card.classList.remove('selected'); card.setAttribute('aria-pressed', 'false'); }
  updateCheckoutBar();
};

/* ══ Order summary (aside) ══
   ราคาที่แสดงมาจาก selectedProducts (ราคาที่ส่งไป backend) — ราคาปกติ/รูปดึงจาก shopProducts แค่ไว้แสดงผล */
function renderSummary() {
  const rows = selectedProducts.map(sel => ({ ...shopProducts.find(p => p.id === sel.id), ...sel }));
  const editable = shopStep === 1;

  $('#orderCount').textContent = `${rows.length} รายการ`;
  $('#orderItems').innerHTML = rows.length
    ? rows.map(p => {
        const gold = p.category === 'supportx';
        const thumb = p.image_url
          ? `<img src="${esc(p.image_url)}" alt="" loading="lazy" decoding="async">`
          : `<svg class="i"><use href="#${gold ? 'i-bulb' : 'i-gear'}"/></svg>`;
        const cat = CATEGORY_META[p.category]?.label || 'Standard';
        return `
          <li class="order-item">
            <span class="order-thumb">${thumb}</span>
            <span class="order-info">
              <span class="order-name">${esc(p.name)}</span>
              <span class="order-cat">${esc(cat)}</span>
            </span>
            <span class="order-price">
              ${hasPromo(p) ? `<s>฿${fmt(p.original_price)}</s>` : ''}฿${fmt(p.price)}
            </span>
            ${editable ? `<button class="order-remove" type="button" data-action="order-remove" data-id="${Number(p.id)}" aria-label="เอา ${esc(p.name)} ออก"><svg class="i"><use href="#i-x"/></svg></button>` : ''}
          </li>`;
      }).join('')
    : '<li class="order-empty"><svg class="i"><use href="#i-cart"/></svg>ยังไม่ได้เลือกสินค้า<small>แตะการ์ดสินค้าเพื่อเพิ่มลงคำสั่งซื้อ</small></li>';

  const subtotal = rows.reduce((sum, p) => sum + p.price, 0);
  const regular = rows.reduce((sum, p) => sum + (hasPromo(p) ? p.original_price : p.price), 0);
  const promoOff = editable ? 0 : (appliedPromo?.discount || 0);
  $('#orderSubtotal').textContent = `฿${fmt(regular)}`;
  $('#orderSaveRow').hidden = regular <= subtotal;
  $('#orderSave').textContent = `−฿${fmt(regular - subtotal)}`;
  $('#orderDiscountRow').hidden = !promoOff;
  $('#orderDiscount').textContent = `−฿${fmt(promoOff)}`;
  $('#orderTotal').textContent = `฿${fmt(appliedPromo && !editable ? appliedPromo.total : subtotal)}`;
  $('#buyBtn').disabled = !rows.length;
}

/* ══ Steps & checkout bar ══ */
function showShopStep(n) {
  shopStep = n;
  $('#checkout').dataset.step = n;
  [1, 2, 3].forEach(i => { $(`#shopStep${i}`).hidden = i !== n; });
  $('#shopBackBtn').hidden = n !== 2;

  $$('#shopSteps .step').forEach(el => {
    const s = Number(el.dataset.step);
    el.classList.toggle('active', s === n);
    el.classList.toggle('done', s < n);
    $('.step-dot', el).textContent = s < n ? '✓' : s;
  });
  $$('#shopSteps .step-line').forEach((el, i) => el.classList.toggle('done', i + 1 < n));
  $('#shopStepHint').textContent = STEP_HINTS[n] || '';
  $('#modalShop .modal-body').scrollTop = 0;
  $('#shopScroll').scrollTop = 0;   // มือถือ: ทั้งคอลัมน์เลื่อนรวมกัน
  updateCheckoutBar();
}

function updateCheckoutBar() {
  renderSummary();
  const bar = $('#shopStickyBar');
  const show = shopStep === 1 && selectedProducts.length > 0;
  bar.hidden = !show;
  if (!show) return;
  const total = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  $('#stickyCount').textContent = `${selectedProducts.length} รายการ`;
  $('#stickyTotal').innerHTML = `<span class="cur">฿</span>${total.toLocaleString()}`;
}

function backToProducts() {
  selectedProducts = [];
  showShopStep(1);
  renderShopProducts();
}
Actions['shop-back'] = backToProducts;

/* ══ Payment ══ */
const PAY_LABEL = 'ไปชำระเงิน <svg class="i"><use href="#i-arrow"/></svg>';

// Logged out: the pay buttons say they lead to Discord, and a note says why.
// The label span carries data-i18n so a later language switch (js/i18n.js) updates it too.
function renderPayButtons() {
  const lang = document.documentElement.lang;
  const label = TRANSLATIONS[lang]?.['shop.loginPay'] || TRANSLATIONS.th['shop.loginPay'];
  const loginLabel = `<svg class="i"><use href="#i-discord"/></svg> <span data-i18n="shop.loginPay">${esc(label)}</span>`;
  $$('[data-action="go-pay"]').forEach(btn => { btn.innerHTML = currentUser ? PAY_LABEL : loginLabel; });
  $('#coLoginNote').hidden = !!currentUser;
}

Actions['go-pay'] = () => {
  if (!selectedProducts.length) { toast('กรุณาเลือกสินค้า', 'error'); return; }
  if (!currentUser) {
    session.set(PENDING_ORDER_KEY, JSON.stringify({ at: Date.now(), ids: selectedProducts.map(p => p.id) }));
    beginLogin();
    location.href = LOGIN_URL;
    return;
  }
  startPayment([...selectedProducts]);
};

function startPayment(items) {
  selectedProducts = items;
  $('#qrLabel').textContent = items.map(p => p.name).join(' + ');
  resetSlip();
  setPromo(null);
  showShopStep(2);
}

// ยอดเปลี่ยน (เปิดหน้าจ่าย / ใช้โค้ด / ลบโค้ด) → อัปเดตยอด + สร้าง QR ใหม่
function renderPayment() {
  const subtotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  const total = appliedPromo ? appliedPromo.total : subtotal;
  $('#qrAmount').textContent = `฿${fmt(total)}`;
  const was = $('#qrWas');
  was.hidden = !appliedPromo;
  was.textContent = appliedPromo ? `฿${fmt(subtotal)}` : '';
  renderSummary();

  const img = $('#qrImg');
  const loading = $('#qrLoading');
  img.classList.remove('ready');
  loading.hidden = false;
  loading.innerHTML = '<span class="spinner"></span>GENERATING...';
  $('#qrInfo').hidden = true;
  $('#qrSave').hidden = true;
  qrTotal = total;

  img.onload = () => {
    loading.hidden = true;
    img.classList.add('ready');
    $('#qrInfo').hidden = false;
    $('#qrSave').hidden = false;
  };
  img.onerror = () => { loading.textContent = 'สร้าง QR ไม่สำเร็จ'; };
  try {
    img.src = qrDataURL(generatePromptPayPayload(PROMPTPAY_ID, total));
  } catch {
    img.onerror();
  }
}

// QR สร้างในเครื่องลูกค้า (js/vendor/qrcode.js) เป็น PNG — กดค้างเซฟลงเครื่องแล้วสแกนจากแอปธนาคารได้
function qrDataURL(text) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  const quiet = 4;                          // ขอบขาว 4 ช่องตามมาตรฐาน QR
  const count = qr.getModuleCount();
  const cell = Math.ceil(480 / (count + quiet * 2));
  const size = (count + quiet * 2) * cell;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#000';
  for (let r = 0; r < count; r++)
    for (let c = 0; c < count; c++)
      if (qr.isDark(r, c)) ctx.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
  return canvas.toDataURL('image/png');
}

// บันทึก QR ลงเครื่อง เพื่อเปิดแอปธนาคารแล้วสแกนจากรูป
// iPhone/iPad: เปิด share sheet ให้กด "บันทึกรูปภาพ" ลง Photos (ลิงก์ download จะไปลง Files ซึ่งแอปธนาคารเลือกไม่ได้)
// เครื่องอื่น: ดาวน์โหลดเป็นไฟล์ PNG
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function dataURLToFile(url, name) {
  const bin = atob(url.slice(url.indexOf(',') + 1));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new File([bytes], name, { type: 'image/png' });
}

const QR_SAVE_LABEL = '<svg class="i"><use href="#i-download"/></svg>บันทึก QR';
let qrSavedTimer;

// แจ้งว่าบันทึกสำเร็จ: toast + ปุ่มเปลี่ยนเป็น "บันทึกแล้ว" สักครู่
function qrSaved(btn) {
  toast('✓ บันทึก QR สำเร็จ — เปิดแอปธนาคารแล้วสแกนจากรูปได้เลย', 'success', 4000);
  btn.innerHTML = '<svg class="i"><use href="#i-check"/></svg>บันทึกแล้ว';
  btn.classList.add('saved');
  clearTimeout(qrSavedTimer);
  qrSavedTimer = setTimeout(() => { btn.innerHTML = QR_SAVE_LABEL; btn.classList.remove('saved'); }, 2500);
}

Actions['qr-save'] = async btn => {
  const img = $('#qrImg');
  if (!img.classList.contains('ready')) return;
  const file = dataURLToFile(img.src, `INSIDEX-QR-${qrTotal}.png`);
  if (isIOS && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      qrSaved(btn);
      return;
    } catch (err) {
      if (err.name === 'AbortError') return;   // ปิด share sheet เอง
    }
  }
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    qrSaved(btn);
  } catch {
    toast('บันทึก QR ไม่สำเร็จ — กดค้างที่รูป QR แล้วเลือกบันทึกรูปแทน', 'error', 4000);
  }
};

// EMVCo PromptPay payload with CRC16-CCITT checksum
function generatePromptPayPayload(phone, amount) {
  const field = (id, value) => `${id}${String(value.length).padStart(2, '0')}${value}`;
  const crc16 = str => {
    let crc = 0xFFFF;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
    }
    return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
  };

  const mobile = '0066' + phone.replace(/^0/, '');
  const payload =
    field('00', '01') +
    field('01', '12') +
    field('29', field('00', 'A000000677010111') + field('01', mobile)) +
    field('53', '764') +
    field('54', amount.toFixed(2)) +
    field('58', 'TH') +
    '6304';
  return payload + crc16(payload);
}

/* ยืนยันตัวตนตอนใช้โค้ด: cookie session (ถ้า browser ยอม) + token จากตอน login (Safari บล็อก cookie ข้ามเว็บ) */
const authHeaders = () => ({
  'Content-Type': 'application/json',
  ...(currentUser?.token ? { 'X-User-Token': currentUser.token } : {}),
});

/* ══ Promo code ══
   Backend คิดส่วนลด + เช็คสิทธิ์ แล้วคิดซ้ำอีกรอบตอน verify สลิป — ที่นี่แค่แสดงยอดและสร้าง QR ตามนั้น */
function setPromo(promo) {
  appliedPromo = promo;
  $('#promoRow').hidden = !!promo;
  $('#promoApplied').hidden = !promo;
  $('#promoMsg').textContent = '';
  $('#promoInput').removeAttribute('aria-invalid');
  if (promo) {
    $('#promoCode').textContent = promo.code;
    $('#promoDiscount').textContent = `ลด ฿${fmt(promo.discount)}`;
  } else {
    $('#promoInput').value = '';
  }
  renderPayment();
}

$('#promoForm').addEventListener('submit', async e => {
  e.preventDefault();
  const input = $('#promoInput');
  const msg = $('#promoMsg');
  const code = input.value.trim();
  if (!code) { input.focus(); return; }

  const btn = $('#promoBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner spinner-sm"></span>';
  msg.textContent = '';
  try {
    // สิทธิ์ใช้โค้ดนับจากคนที่ login ไว้ (ไม่ใช่ Discord ID ที่ส่งไป)
    const res = await fetch(`${API}/shop/promo-code`, {
      method: 'POST',
      credentials: 'include',
      headers: authHeaders(),
      body: JSON.stringify({ code, product_ids: selectedProducts.map(p => p.id) }),
    });
    const data = await res.json().catch(() => ({}));
    if (data.login) {
      msg.innerHTML = `${esc(data.error)} <a href="${LOGIN_URL}">Login ด้วย Discord</a>`;
      return;
    }
    if (!res.ok || !data.success) {
      msg.textContent = data.message || data.error || 'ใช้โค้ดไม่ได้';
      input.setAttribute('aria-invalid', 'true');
      return;
    }
    if ($('#slipInput').files.length) resetSlip();   // ยอดเปลี่ยน — สลิปที่แนบไว้ใช้ไม่ได้แล้ว
    setPromo(data);
    toast(`ใช้โค้ด ${data.code} แล้ว — ลด ฿${fmt(data.discount)}`, 'success');
  } catch {
    msg.textContent = 'เชื่อมต่อไม่สำเร็จ ลองใหม่อีกครั้ง';
  } finally {
    btn.disabled = false;
    btn.textContent = 'ใช้โค้ด';
  }
});

$('#promoInput').addEventListener('input', e => {
  e.target.removeAttribute('aria-invalid');
  $('#promoMsg').textContent = '';
});

Actions['promo-remove'] = () => {
  if ($('#slipInput').files.length) resetSlip();
  setPromo(null);
  $('#promoInput').focus();
};

/* ══ Slip upload & verify ══ */
const readAsDataURL = file => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = reject;
  reader.readAsDataURL(file);
});

// รูปสลิปจากมือถือมักใหญ่หลาย MB — ย่อด้านยาวเหลือ 1600px เป็น JPEG ก่อนส่ง (QR บนสลิปยังอ่านได้)
// รูปเล็กอยู่แล้ว หรือย่อไม่ได้ (เช่น HEIC บางเครื่อง) → ส่งไฟล์เดิม
const SLIP_MAX_SIDE = 1600;
const SLIP_KEEP_BYTES = 700 * 1024;
async function slipDataURL(file) {
  const original = await readAsDataURL(file);
  try {
    const img = new Image();
    img.src = original;
    await img.decode();
    const scale = Math.min(1, SLIP_MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    if (scale === 1 && file.size <= SLIP_KEEP_BYTES) return original;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';               // PNG โปร่งใส → พื้นขาว ไม่ใช่ดำ
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const small = canvas.toDataURL('image/jpeg', 0.85);
    return small.length < original.length ? small : original;
  } catch {
    return original;
  }
}

function resetSlip() {
  $('#slipInput').value = '';
  $('#slipPreview').hidden = true;
  $('#slipLabel').textContent = 'แนบสลิปโอนเงิน';
  $('#refundAgree').checked = false;
  const btn = $('#confirmSlipBtn');
  btn.disabled = false;
  btn.innerHTML = CONFIRM_LABEL;
}

// accept="image/*" เป็นแค่ตัวกรองของ file picker — เช็คจริงตอนเลือกไฟล์
const SLIP_MAX_BYTES = 20 * 1024 * 1024;

$('#slipInput').addEventListener('change', async e => {
  const file = e.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    resetSlip();
    toast('แนบได้แค่ไฟล์รูปเท่านั้น', 'error');
    return;
  }
  if (file.size > SLIP_MAX_BYTES) {
    resetSlip();
    toast('รูปใหญ่เกิน 20MB — ย่อรูปก่อนแนบ', 'error');
    return;
  }
  const preview = $('#slipPreview');
  preview.src = await readAsDataURL(file);
  preview.hidden = false;
  $('#slipLabel').textContent = `✓ ${file.name}`;
});

// Open the policy on top of the checkout (openModal would close the checkout)
Actions['shop-policy'] = (el, e) => {
  e.preventDefault();
  document.getElementById('modalPolicy').classList.add('open');
  syncScrollLock();
};

Actions['submit-slip'] = async btn => {
  if (!currentUser) { toast('กรุณา Login ก่อน', 'error'); return; }
  const file = $('#slipInput').files[0];
  if (!file) { toast('กรุณาแนบสลิปก่อน', 'error'); return; }
  if (!$('#refundAgree').checked) { toast('กรุณายอมรับนโยบายและข้อกำหนดก่อน', 'error'); return; }

  btn.disabled = true;
  btn.innerHTML = '<span class="spinner spinner-sm"></span> กำลัง verify...';
  try {
    const res = await fetch(`${API}/shop/buy-slip`, {
      method: 'POST',
      credentials: 'include',
      headers: authHeaders(),
      body: JSON.stringify({
        product_ids: selectedProducts.map(p => p.id),
        discord_id: currentUser.discord_id,
        slip_image: await slipDataURL(file),
        promo_code: appliedPromo?.code,
      }),
    });
    const data = await res.json();
    if (!data.success) {
      toast(data.error || 'เกิดข้อผิดพลาด', 'error');
      return;
    }
    showKeys(data);
    toast('ได้รับ Key แล้ว!', 'success', 5000);
  } catch {
    toast('เกิดข้อผิดพลาด', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = CONFIRM_LABEL;
  }
};

/* A pack's stock entry holds one key per program: "ATHENAX: ATHENAX-xxxx | SHX V2: SHXV2-yyyy".
   Each program gets its own row and COPY button, since each key goes into a different program.
   Any other key text is shown as it is. */
const PACK_KEY_PART = /^([A-Z0-9][A-Z0-9 .+]*): (\S+)$/;
function keyRow(key) {
  const parts = String(key).split(' | ').map(s => PACK_KEY_PART.exec(s));
  if (parts.length > 1 && parts.every(Boolean)) return parts.map(([, app, k]) => keyRowOne(k, app)).join('');
  return keyRowOne(key);
}

function keyRowOne(key, app = '') {
  return `
    <div class="key-row">
      ${app ? `<span class="key-app">${esc(app)}</span>` : ''}<code class="key-value">${esc(key)}</code>
      <button class="btn btn-outline btn-xs" data-action="copy" data-copy="${esc(key)}"><svg class="i"><use href="#i-copy"/></svg>COPY</button>
    </div>`;
}

function showKeys(data) {
  const products = data.products || [];
  $('#keyProductName').textContent = products.join(' + ');
  $('#keysList').innerHTML = (data.keys || []).map((key, i) => `
    <div class="key-item">
      <p class="key-label">${esc(products[i] || `KEY ${i + 1}`)}</p>
      ${keyRow(key)}
    </div>`).join('');
  showShopStep(3);
}

/* ══ Purchase history ══ */
async function openHistory() {
  if (!currentUser) return;
  openModal('modalHistory');
  const list = $('#historyList');
  list.innerHTML = '<div class="hist-sk"><div class="skeleton sk-line w-60"></div><div class="skeleton sk-line w-30"></div></div>'.repeat(3);

  try {
    // The backend answers from the login session cookie, never from a Discord ID in the URL
    const res = await fetch(`${API}/shop/history`, { credentials: 'include' });
    if (res.status === 401) {
      list.innerHTML = `
        <p class="shop-empty">กรุณา Login ใหม่เพื่อดูประวัติการซื้อ</p>
        <p class="shop-empty"><a class="btn btn-outline btn-xs" href="${LOGIN_URL}">Login ด้วย Discord</a></p>`;
      return;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.length) {
      list.innerHTML = '<p class="shop-empty">ยังไม่มีประวัติการซื้อ</p>';
      return;
    }
    list.innerHTML = data.map(p => {
      const d = new Date(p.created_at);
      const date = d.toLocaleDateString('th-TH', { day: '2-digit', month: '2-digit', year: '2-digit' });
      const time = d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
      return `
        <div class="hist-item">
          <div class="hist-top">
            <p class="hist-name">${esc(p.product_name)}</p>
            <span class="hist-date">${date} · ${time}</span>
          </div>
          ${keyRow(p.key)}
        </div>`;
    }).join('');
  } catch {
    list.innerHTML = '<p class="shop-empty">โหลดประวัติไม่สำเร็จ เช็กอินเทอร์เน็ตแล้วลองใหม่'
      + '<br><button class="btn btn-outline btn-xs" type="button" data-action="open-history">ลองใหม่</button></p>';
  }
}

/* ══ Product shelf (#shelf on the page) ══
   Built from the same /products list as the shop, so a new product, name or price shows up
   here without editing index.html. The HTML holds a copy of the cards for when the API fails. */
// title / sub are js/i18n.js keys (shelf.*), so the rows follow the language picker
const SHELF_GROUPS = [
  { title: 'shelf.setting', sub: 'shelf.settingSub', icon: 'i-gear', cats: ['v25', 'setting', 'supportx'], drift: true },
  { title: 'shelf.athenax', sub: 'shelf.athenaxSub', icon: 'i-box', cats: ['athenax-pack'] },
  { title: 'shelf.pack', sub: 'shelf.packSub', icon: 'i-box', cats: ['pack'] },
];
// The first row: the featured pick (HOT), whatever is on promo right now (SALE), the V2.5 update (NEW).
// Every label comes from the API's own data, so nothing here claims sales numbers.
const SHELF_PICKS = { title: 'shelf.picks', sub: 'shelf.picksSub', icon: 'i-flame' };

/* Each product's colour comes from its box art (css/brand.css [data-tone]).
   Packs are checked first because their names contain the single products. */
const SHELF_TONES = [
  [/aegis/i, 'aegis'], [/odyssey/i, 'odyssey'], [/olympus/i, 'olympus'], [/pantheon/i, 'pantheon'],
  [/max/i, 'max'], [/goat\s*pack/i, 'chrome'], [/elite/i, 'copper'],
  [/goat/i, 'goat'], [/plus/i, 'plus'], [/ultimate/i, 'ultimate'],
  [/shx/i, 'shx'], [/internet/i, 'net'], [/support/i, 'support'], [/athena/i, 'chrome'],
];
const toneOf = name => (SHELF_TONES.find(([re]) => re.test(name || '')) || [, ''])[1];

// badge: '' | 'hot' | 'sale' | 'new'
const SHELF_BADGES = {
  hot:  '<span class="shelf-badge is-hot"><svg class="i"><use href="#i-flame"/></svg>HOT</span>',
  sale: '<span class="shelf-badge is-sale">SALE</span>',
  new:  '<span class="shelf-badge is-new">V2.5</span>',
};

/* 3D boxes: assets/img/shop-3d/<name>.webp is the box cut out of the shop art (transparent, same
   640x640 canvas) and <name>-bg.webp the art with the box painted out and blurred. A product whose
   image has no cutout yet renders as the flat image, exactly as before. */
const SHELF_3D = new Set([
  'aegis-pack', 'athenax', 'elite-pack-v2-5', 'goat-pack-v2-5', 'goatx-v2-0', 'goatx-v2-5', 'internet-x',
  'max-pack-v2-5', 'odyssey-pack', 'olympus-pack', 'pantheon-pack', 'shx-v-2', 'shx-v2-5', 'supportx',
  'ultimatex-plus', 'ultimatex',
]);
const SHELF_3D_NAMED = new Set(['aegis-pack', 'odyssey-pack', 'olympus-pack', 'pantheon-pack']);   // <name>-text.webp
function shelfMedia(url) {
  const name = (url.match(/\/assets\/img\/shop\/([a-z0-9-]+)\.webp$/i) || [])[1];
  if (!name || !SHELF_3D.has(name)) return { cls: '', html: `<img src="${esc(url)}" alt="" width="640" height="640" loading="lazy" decoding="async">` };
  const base = `assets/img/shop-3d/${name}`;
  return {
    cls: ' is-3d',
    html: `<img class="shelf-bg" src="${base}-bg.webp" alt="" width="320" height="320" loading="lazy" decoding="async">`
      // ATHENAX packs: their printed name (AEGIS, ODYSSEY, …) stays sharp over the blurred backdrop
      + (SHELF_3D_NAMED.has(name) ? `<img class="shelf-text" src="${base}-text.webp" alt="" width="640" height="640" loading="lazy" decoding="async">` : '')
      + '<span class="shelf-shadow" aria-hidden="true"></span>'
      + `<img class="shelf-box" src="${base}.webp" alt="" width="640" height="640" loading="lazy" decoding="async">`,
  };
}

function renderShelfCard(p, badge = '') {
  const { soon, out } = productState(p);
  const tone = toneOf(p.name);
  const price = soon ? '<span class="shelf-note">เร็วๆ นี้</span>'
    : out ? '<span class="shelf-note">สินค้าหมด</span>'
    : `<span class="shelf-price">${hasPromo(p) ? wasHtml(p) : ''}฿${fmt(p.price)}</span>`;
  // the whole card is the button; this only shows that it can be bought
  const buy = soon || out ? '' : `<span class="btn btn-primary btn-sm shelf-buy" data-i18n="btn.order">${esc(tr('btn.order'))}</span>`;
  const media = p.image_url ? shelfMedia(p.image_url) : { cls: '', html: '<svg class="i"><use href="#i-gear"/></svg>' };
  const q = `${p.name} ${p.description || ''}`.toLowerCase();
  return `
        <button class="card card-hover shelf-item${out && !soon ? ' is-out' : ''}" data-action="buy" data-pick="${Number(p.id)}"${tone ? ` data-tone="${tone}"` : ''} data-q="${esc(q)}">
          <span class="shelf-img${media.cls}">${media.html}${SHELF_BADGES[badge] || ''}</span>
          <span class="shelf-label">${esc(p.name)}</span>
          <span class="shelf-desc">${esc(p.description || '')}</span>
          <span class="shelf-foot">${price}${buy}</span>
        </button>`;
}

function renderShelfRow(group, cards) {
  return `
      <div class="shelf-row"${group.drift ? ' data-drift' : ''}>
        <div class="shelf-row-head">
          <h3 class="shelf-group-title"><svg class="i"><use href="#${group.icon}"/></svg><span class="shelf-row-name" data-i18n="${group.title}">${esc(tr(group.title))}</span> <span class="shelf-row-sub" data-i18n="${group.sub}">${esc(tr(group.sub))}</span></h3>
          <div class="shelf-arrows">
            <button class="icon-btn" type="button" data-action="shelf-scroll" data-dir="-1" aria-label="เลื่อนซ้าย"><svg class="i"><use href="#i-chev-l"/></svg></button>
            <button class="icon-btn" type="button" data-action="shelf-scroll" data-dir="1" aria-label="เลื่อนขวา"><svg class="i"><use href="#i-chev-r"/></svg></button>
          </div>
        </div>
        <div class="shelf-track">${cards}</div>
      </div>`;
}

async function renderShelf() {
  const root = $('#shelf-groups');
  if (!root) return;
  let products;
  try { products = await fetchProducts(); } catch { return; }   // keep the HTML copy

  const rank = p => SHELF_GROUPS.flatMap(g => g.cats).indexOf(catOf(p));
  const sorted = [...products].sort((a, b) => rank(a) - rank(b) || a.id - b.id);
  const live = p => { const s = productState(p); return !s.soon && !s.out; };
  const picks = [
    ...sorted.filter(p => p.id === FEATURED_ID && live(p)).map(p => [p, 'hot']),
    ...sorted.filter(p => p.id !== FEATURED_ID && p.promo && live(p)).map(p => [p, 'sale']),
    ...sorted.filter(p => p.id !== FEATURED_ID && !p.promo && p.category === 'v25' && live(p)).map(p => [p, 'new']),
  ];
  root.innerHTML = (picks.length ? renderShelfRow(SHELF_PICKS, picks.map(([p, b]) => renderShelfCard(p, b)).join('')) : '')
    + SHELF_GROUPS.map(g => {
      const items = sorted.filter(p => g.cats.includes(catOf(p)));
      return items.length ? renderShelfRow(g, items.map(p => renderShelfCard(p)).join('')) : '';
    }).join('');
  setupShelfDrift();
  shelfFilter();
  heroPrices(products);
}

/* Prices written into the page outside the shelf (the hero's ATHENAX buy bar) follow the API too:
   the struck price only while a promo or pack price is live */
function heroPrices(products) {
  $$('[data-price-of]').forEach(el => {
    const p = products.find(x => x.id === Number(el.dataset.priceOf));
    if (!p) return;
    el.innerHTML = `${hasPromo(p) ? `${wasHtml(p)} ` : ''}฿${fmt(p.price)}`;
    el.removeAttribute('data-promo-end');
  });
}

/* Shelf rows scroll sideways; the arrows move one screen of cards and grey out at the ends */
function syncShelfArrows(row) {
  const t = $('.shelf-track', row);
  const [prev, next] = $$('.shelf-arrows button', row);
  if (!t || !prev) return;
  if (row.classList.contains('is-looping') && !shelfQuery) { prev.disabled = next.disabled = false; return; }   // a loop has no ends
  prev.disabled = t.scrollLeft < 4;
  next.disabled = t.scrollLeft + t.clientWidth > t.scrollWidth - 4;
}
const syncAllShelfArrows = () => $$('#shelf-groups .shelf-row').forEach(syncShelfArrows);
Actions['shelf-scroll'] = el => {
  const row = el.closest('.shelf-row');
  const t = $('.shelf-track', row);
  const dir = Number(el.dataset.dir);
  row.shelfDrift?.hold(dir);   // a drifting row pauses, and wraps before going back past its start
  t.scrollBy({ left: dir * t.clientWidth * .9, behavior: 'smooth' });
};

/* The Single settings row drifts on its own and loops, like the reviews row (js/main.js):
   hover, keyboard focus, a touch or an arrow press pauses it, and it carries on from wherever
   the visitor left it. The cards are cloned once so the loop has no seam; the copies stay
   clickable (they open the same checkout) but are hidden from screen readers and the Tab key.
   While a search is typed the copies hide and the row stands still. Not gated on
   prefers-reduced-motion, for the same reason as the reviews row: it is slow and pauses on use. */
const SHELF_DRIFT_SPEED = 26;   // px per second
function setupShelfDrift() {
  const row = $('#shelf-groups .shelf-row[data-drift]');
  const track = row && $('.shelf-track', row);
  if (!track || row.shelfDrift || track.children.length < 2) return;

  const cards = Array.from(track.children);
  cards.forEach(card => {
    const copy = card.cloneNode(true);
    copy.classList.add('is-copy');
    copy.setAttribute('aria-hidden', 'true');
    copy.tabIndex = -1;
    track.append(copy);
  });
  row.classList.add('is-looping');

  // width of one full set of cards = where the first copy starts
  const loopWidth = () => (track.children[cards.length]?.offsetLeft ?? 0) - cards[0].offsetLeft;
  const step = () => cards[0].offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0);
  let pos = track.scrollLeft, last = 0, holdUntil = 0;
  let hover = false, touch = false, focus = false, inView = false, touchTimer = 0;

  row.shelfDrift = {
    hold(dir) {
      holdUntil = performance.now() + 3000;
      const w = loopWidth();
      if (w > 0 && dir < 0 && track.scrollLeft < step()) track.scrollLeft += w;
    },
  };

  const tick = now => {
    if (!row.isConnected) return;   // the API re-render replaced this row
    const dt = last ? Math.min(now - last, 64) : 0;
    last = now;
    if (inView && !shelfQuery && !hover && !touch && !focus && now > holdUntil) {
      if (Math.abs(track.scrollLeft - pos) > 2) pos = track.scrollLeft;   // the visitor moved it
      pos += SHELF_DRIFT_SPEED * dt / 1000;
      const w = loopWidth();
      if (w > 0 && pos >= w) pos -= w;
      track.scrollLeft = pos;
    } else {
      pos = track.scrollLeft;
    }
    requestAnimationFrame(tick);
  };

  track.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
  track.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hover = false; });
  track.addEventListener('touchstart', () => { touch = true; clearTimeout(touchTimer); }, { passive: true });
  track.addEventListener('touchend', () => { touchTimer = setTimeout(() => { touch = false; }, 2500); }, { passive: true });
  row.addEventListener('focusin', () => { focus = true; });
  row.addEventListener('focusout', () => { focus = false; });
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }).observe(track);
  requestAnimationFrame(tick);
}
$('#shelf-groups')?.addEventListener('scroll', e => {
  if (e.target.classList?.contains('shelf-track')) syncShelfArrows(e.target.closest('.shelf-row'));
}, { capture: true, passive: true });
window.addEventListener('resize', syncAllShelfArrows);

/* 3D tilt: the box under the pointer leans toward it and lifts off its backdrop, the backdrop
   drifts the other way. Driven from JS (one delegated listener, one rAF loop that sleeps when
   nothing moves) because base.css flattens CSS transitions under prefers-reduced-motion, which
   is on for many customers. Touch screens get a still, lifted pose from CSS instead. */
(() => {
  const root = $('#shelf-groups');
  if (!root || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const MAX_X = 8, MAX_Y = 11;   // degrees
  const live = new Map();        // .shelf-img → { tx, ty, tl, x, y, l }
  let raf = 0;

  const paint = (img, st) => {
    const box = $('.shelf-box', img), bg = $('.shelf-bg', img), sh = $('.shelf-shadow', img);
    box.style.transform = `perspective(900px) rotateX(${st.x.toFixed(2)}deg) rotateY(${st.y.toFixed(2)}deg) scale(${(1 + .05 * st.l).toFixed(3)})`;
    bg.style.transform = `scale(1.12) translate(${(-st.y * .35).toFixed(2)}px, ${(st.x * .35).toFixed(2)}px)`;
    sh.style.opacity = (.55 + .45 * st.l).toFixed(2);
    sh.style.transform = `translate(${(-st.y * .9).toFixed(2)}px, ${(4 * st.l).toFixed(2)}px) scale(${(1 + .08 * st.l).toFixed(3)})`;
  };
  const frame = () => {
    raf = 0;
    live.forEach((st, img) => {
      const k = .16;
      st.x += (st.tx - st.x) * k; st.y += (st.ty - st.y) * k; st.l += (st.tl - st.l) * k;
      const done = Math.abs(st.tx - st.x) < .02 && Math.abs(st.ty - st.y) < .02 && Math.abs(st.tl - st.l) < .005;
      if (done) { st.x = st.tx; st.y = st.ty; st.l = st.tl; }
      if (img.isConnected) paint(img, st);
      if (done && st.tl === 0 || !img.isConnected) live.delete(img);
    });
    if (live.size) raf = requestAnimationFrame(frame);
  };
  const aim = (img, tx, ty, tl) => {
    const st = live.get(img) || { x: 0, y: 0, l: 0 };
    Object.assign(st, { tx, ty, tl });
    live.set(img, st);
    raf ||= requestAnimationFrame(frame);
  };

  let current = null;
  root.addEventListener('pointermove', e => {
    const img = e.target.closest?.('.shelf-item')?.querySelector('.shelf-img.is-3d');
    if (current && current !== img) aim(current, 0, 0, 0);
    current = img;
    if (!img) return;
    const r = img.getBoundingClientRect();
    const px = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1) - .5;
    const py = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1) - .5;
    aim(img, -py * 2 * MAX_X, px * 2 * MAX_Y, 1);
  }, { passive: true });
  root.addEventListener('pointerleave', () => { if (current) aim(current, 0, 0, 0); current = null; });
})();

/* Product search (nav + shelf head share one query): filters the cards, hides empty rows */
let shelfQuery = '';
function shelfFilter() {
  const root = $('#shelf-groups');
  if (!root) return;
  let any = false;
  $$('.shelf-row', root).forEach(row => {
    let n = 0;
    $$('.shelf-item', row).forEach(c => {
      const copy = c.classList.contains('is-copy');   // loop copies (setupShelfDrift) only show unfiltered
      const hit = !shelfQuery || (!copy && (c.dataset.q || c.textContent.toLowerCase()).includes(shelfQuery));
      c.hidden = !hit;
      if (!copy) n += hit;
    });
    row.hidden = n === 0; any ||= n > 0;
  });
  const empty = $('#shelfEmpty');
  if (empty) empty.hidden = any;
  syncAllShelfArrows();
}
$$('[data-shelf-search]').forEach(form => {
  const input = $('input', form);
  input.addEventListener('input', () => {
    shelfQuery = input.value.trim().toLowerCase();
    $$('[data-shelf-search] input').forEach(i => { if (i !== input) i.value = input.value; });
    shelfFilter();
  });
  // Enter → js/boot.js (registered before these deferred scripts, so an early Enter never reloads)
});
setupShelfDrift();   // the HTML copy of the rows drifts too, until the API re-render replaces it
shelfFilter();

/* ══ Actions ══ */
Actions.buy = (el, e) => {
  e.preventDefault();
  buyNow(el.dataset.product ? Number(el.dataset.product) : null, Number(el.dataset.pick) || null);
};
Actions['user-shop']    = () => openShop();
Actions['open-history'] = () => openHistory();
Actions.logout          = () => doLogout();

checkLogin();
renderPayButtons();
renderShelf();

/* Deep link from other INSIDEX pages: /?buy=<product id> goes to that product's checkout.
   Logged in → payment QR. Not yet → the order is filled in, then Discord login continues to payment. */
(() => {
  const id = Number(new URLSearchParams(location.search).get('buy'));
  if (!Number.isInteger(id) || id <= 0) return;
  history.replaceState({}, '', location.pathname + location.hash);
  buyNow(id, id);
})();
