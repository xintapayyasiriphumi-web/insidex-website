/* ══════════════════════════════════════════════════
   INSIDEX — Translations (TH / EN / VI)
   data-i18n="key"      → replaces textContent
   data-i18n-html="key" → replaces innerHTML (trusted strings below only)
══════════════════════════════════════════════════ */

const TRANSLATIONS = {
  th: {
    'nav.products':'สินค้า','nav.shelf':'หมวดหมู่','nav.about':'เกี่ยวกับ',
    'nav.reviews':'รีวิว','nav.community':'ชุมชน','nav.login':'Login Discord',
    'hero.title':'<span class="nw">Setting เพิ่ม FPS</span> <span class="nw">และลดดีเลย์</span> <span class="nw hl">สำหรับคอมเล่นเกม</span>',
    'hero.desc':'มี ReShade, Mode และ Windows สำหรับเกมเมอร์ด้วย ทีมงานลงให้ถึงเครื่องผ่าน Remote ไม่ต้องทำเอง ราคาเริ่มต้น ฿39',
    'hero.buy':'ซื้อสินค้า','hero.view':'ดูสินค้า ↓',
    'stat.customers':'ลูกค้าที่พึงพอใจ','stat.categories':'หมวดสินค้า',
    'stat.support':'Support ตลอดเวลา','stat.remote':'ลง Setup ผ่าน Remote',
    'sec.productsTitle':'สินค้าของเรา',
    'sec.productsDesc':'เลือกสรรสินค้าคุณภาพสูงเพื่อยกระดับประสบการณ์การเล่นเกมของคุณ — ทุกอย่างลงให้โดยตรง',
    'sec.shelfTitle':'ชั้นวางสินค้า',
    'sec.shelfDesc':'กดที่สินค้าเพื่อสั่งซื้อ — ชื่อและราคาตรงกับหน้าร้าน',
    'sec.aboutTitle':'ทำไมต้อง INSIDEX?',
    'sec.aboutDesc':'เราคือร้านที่ให้บริการสินค้าดิจิทัลสำหรับนักเล่นเกมโดยเฉพาะ ทุกสินค้าผ่านการทดสอบและพัฒนา — ทีมงานลง Setup ให้คุณโดยตรง ไม่ต้องทำเอง',
    'value.title':'พร้อมดูแลคุณ<br>ทุกขั้นตอน',
    'value.supportDesc':'ทีมงานพร้อมช่วยเหลือตลอดเวลา','value.priceTitle':'ราคาคุ้มค่า',
    'value.priceDesc':'สินค้าคุณภาพในราคาที่เข้าถึงได้','value.setupTitle':'ลงให้โดยตรง',
    'value.setupDesc':'ทีมงาน Setup ให้คุณ ไม่ต้องทำเอง','value.custTitle':'ลูกค้า 4,399+',
    'value.custDesc':'ไว้วางใจเราตลอดหลายเดือนที่ผ่านมา',
    'sec.toolboxEye':'ซอฟต์แวร์เรือธง','sec.toolboxTitle':'INSIDEX Toolbox Premium',
    'sec.toolboxDesc':'รวมทุกเครื่องมือ Optimize ไว้ในโปรแกรมเดียว กดใช้งานได้ทันทีโดยไม่ต้องตั้งค่าเอง',
    'sec.showcaseDesc':'ดูผลลัพธ์จริงจากทางร้าน — เลื่อนซ้าย/ขวาหรือลากเพื่อดูคลิปทั้งหมด',
    'btn.order':'สั่งซื้อ',
    'sec.reviewsEye':'รีวิวจากลูกค้าจริง','sec.reviewsTitle':'เสียงจากลูกค้า<br>4,399+ คน',
    'faq.title':'คำถาม<br>ที่พบบ่อย','faq.desc':'มีข้อสงสัยเพิ่มเติม? ติดต่อทีมงานผ่าน Discord ได้เลย พร้อม Support 24/7',
    'faq.cta':'ถามเพิ่มเติมใน Discord',
    'faq.q1':'ทีมงานลง Setup ให้ยังไง?','faq.q2':'ซื้อแล้วใช้ได้นานแค่ไหน?',
    'faq.q3':'ปลอดภัยไหม? โดน Ban ได้ไหม?','faq.q4':'รองรับเกมอะไรบ้าง?',
    'faq.q5':'ชำระเงินผ่านช่องทางไหนได้บ้าง?','faq.q6':'ถ้ามีปัญหาหลังลง Setup จะทำยังไง?',
    'faq.a1':'หลังจากสั่งซื้อแล้ว ทีมงานจะนัด Remote เข้าเครื่องผ่าน Ultraviewer แล้วลง Setup ให้โดยตรง คุณไม่ต้องทำอะไรเองเลย แค่เปิดเครื่องทิ้งไว้ก็พอ ใช้เวลาประมาณ 3-5 นาที',
    'faq.a2':'สินค้าส่วนใหญ่เป็น Lifetime — ซื้อครั้งเดียวใช้ได้ตลอด ถ้าไม่ได้ไปลง Setting ของร้านอื่นแล้วค่าเกิดการทับกัน',
    'faq.a3':'Setting และ ReShade ไม่ใช่โปรแกรมโกง แต่กฎของแต่ละเกมและเซิร์ฟเวอร์ต่างกัน เช็กกฎก่อนใช้ ReShade ได้เลย ส่วน INSIDEXPLAYBOOK เป็นชุดปรับแต่งที่ลงบน Windows ของคุณ Windows Defender ยังอยู่ ส่วน Windows แต่งตัวอื่นมีข้อจำกัดต่างกัน ถามแอดมินก่อนลงได้ครับ',
    'faq.a4':'ใช้ได้กับเกม PC ส่วนใหญ่ ถ้าเล่น Valorant หรือ FACEIT บอกแอดมินก่อนลง เพราะตัวกันโกงอาจบังคับค่าบางอย่างใน Windows และ BIOS ส่วน ReShade ใช้ได้กับเกมส่วนใหญ่ที่เป็น DirectX',
    'faq.a5':'ชำระผ่านร้านค้า insidex.online หรือติดต่อผ่าน Discord โดยตรง รองรับ ทุกธนาคารในไทย, PromptPay, TrueMoney Wallet และช่องทางอื่นๆ',
    'faq.a6':'ทีมงานพร้อม Support ใน Discord ตลอด 24/7 ถ้ามีปัญหาหลัง Setup สามารถแจ้งได้เลย ทีมงานจะ Remote เข้ามาแก้ไขให้โดยไม่มีค่าใช้จ่ายเพิ่มเติม',
    'disc.title':'เข้าร่วม<br><span class="text-gradient">INSIDEX</span> Community',
    'disc.desc':'พูดคุย รับข่าวสาร และ Support 24/7 — มีสมาชิกกว่า <strong data-disc-members>6,902</strong> คน',
    'disc.bullet1':'Support ตลอด 24/7','disc.bullet2':'รับข่าวสารและ Update ก่อนใคร',
    'disc.bullet3':'ส่ง Key และรับ Setup ผ่าน Discord',
    'modal.buy':'ซื้อสินค้า','modal.history':'ประวัติการซื้อ','modal.logout':'ออกจากระบบ',
    'disc.members':'สมาชิก','disc.onlineNow':'ออนไลน์ตอนนี้',
    'dw.label':'Online members','dw.loading':'กำลังโหลด...','dw.connecting':'Connecting...',
    'dw.online':'{n} คนออนไลน์','dw.none':'ไม่มีสมาชิกออนไลน์','dw.unavailable':'Widget ไม่พร้อมใช้งาน',
    'shop.loginPay':'Login เพื่อชำระเงิน',
    'shop.loginNote':'Key ส่งเข้า Discord ของคุณ — Login แล้วกลับมาที่คำสั่งซื้อนี้ได้เลย',
    // Storefront (2026-12-15 redesign)
    'hero.announce':'ใหม่: ATHENAX วางขายแล้ว',
    'hero.trust1':'ลงให้ถึงเครื่องผ่าน Remote','hero.trust2':'Support ทาง Discord 24/7',
    'hero.trust3':'<strong>5.0</strong> จากรีวิวลูกค้า','stat.rating':'คะแนนรีวิว',
    'tile.settingSub':'เพิ่ม FPS · ลด Input Lag','tile.settingGo':'ดูสินค้า',
    'tile.osSub':'INSIDEXPLAYBOOK เบา เร็ว ไม่มี Bloatware','tile.osGo':'ไปที่ INSIDEXPLAYBOOK',
    'tile.tbxSub':'Optimize ครบในโปรแกรมเดียว','tile.tbxGo':'เริ่ม ฿199/เดือน',
    'tile.discSub':'ติดต่อทีมงาน · เปิด Ticket','tile.discGo':'เข้า Discord',
    'shelf.picks':'แนะนำ','shelf.picksSub':'ตัวขายดี ของลดราคา และอัปเดตใหม่',
    'shelf.setting':'Setting รายตัว','shelf.settingSub':'เลือกตัวที่ใช่สำหรับเครื่องคุณ',
    'shelf.athenax':'ATHENAX Pack','shelf.athenaxSub':'ATHENAX + Setting ในชุดเดียว ถูกกว่าซื้อแยก',
    'shelf.pack':'Pack V2.5','shelf.packSub':'รวมหลายตัว คุ้มกว่า',
    'shelf.search':'ค้นหาสินค้า เช่น GOATX, Pack',
    'shelf.empty':'ไม่พบสินค้าที่ค้นหา ลองพิมพ์ชื่ออื่น เช่น GOATX หรือ Pack',
  },
  en: {
    'nav.products':'Products','nav.shelf':'Categories','nav.about':'About',
    'nav.reviews':'Reviews','nav.community':'Community','nav.login':'Login Discord',
    'hero.title':'FPS and input‑lag settings <span class="hl">for gaming PCs</span>',
    'hero.desc':'Plus ReShade, mods and a gaming build of Windows. Our team installs it on your PC over remote, so there is nothing to set up yourself. From ฿39.',
    'hero.buy':'Buy Products','hero.view':'View Products ↓',
    'stat.customers':'Satisfied Customers','stat.categories':'Categories',
    'stat.support':'24/7 Support','stat.remote':'Remote setup by our team',
    'sec.productsTitle':'Our Products',
    'sec.productsDesc':'Premium products to elevate your gaming experience — everything installed directly for you.',
    'sec.shelfTitle':'Product Shelf',
    'sec.shelfDesc':'Tap a product to order it — names and prices match the shop.',
    'sec.aboutTitle':'Why INSIDEX?',
    'sec.aboutDesc':'We are a digital product store exclusively for gamers. All products are tested and developed — our team installs Setup directly for you, no need to do it yourself.',
    'value.title':'Ready to support you<br>every step of the way',
    'value.supportDesc':'Our team is ready to help anytime','value.priceTitle':'Great Value',
    'value.priceDesc':'Quality products at accessible prices','value.setupTitle':'Direct Installation',
    'value.setupDesc':'Our team sets up for you — no need to do it yourself','value.custTitle':'4,399+ Customers',
    'value.custDesc':'Trusting us over the past several months',
    'sec.toolboxEye':'Flagship Software','sec.toolboxTitle':'INSIDEX Toolbox Premium',
    'sec.toolboxDesc':'All optimization tools in one program. Ready to use instantly without manual setup.',
    'sec.showcaseDesc':'See real results from our store — swipe left/right or drag to view all clips.',
    'btn.order':'Order Now',
    'sec.reviewsEye':'Real Customer Reviews','sec.reviewsTitle':'Voices from<br>4,399+ Customers',
    'faq.title':'Frequently<br>Asked Questions','faq.desc':'Have more questions? Contact our team on Discord. Support 24/7.',
    'faq.cta':'Ask more on Discord',
    'faq.q1':'How does the team install Setup?','faq.q2':'How long can I use after purchasing?',
    'faq.q3':'Is it safe? Can I get banned?','faq.q4':'What games are supported?',
    'faq.q5':'What payment methods are available?','faq.q6':'What if there\'s a problem after Setup?',
    'faq.a1':'After purchasing, our team will schedule a remote session via Ultraviewer and install Setup directly. You don\'t need to do anything — just leave your PC on. Takes about 3-5 minutes.',
    'faq.a2':'Most products are Lifetime — buy once, use forever, as long as you don\'t install conflicting settings from another store.',
    'faq.a3':'Settings and ReShade are not cheats, but every game and server has its own rules, so check them before using ReShade. INSIDEXPLAYBOOK is a set of tweaks applied to your own Windows, and Windows Defender stays in place. Other custom Windows builds have different limits, so ask us before installing one.',
    'faq.a4':'They work with most PC games. If you play Valorant or FACEIT, tell us before installing, because their anti-cheat may require certain Windows and BIOS settings. ReShade supports most DirectX games.',
    'faq.a5':'Pay through insidex.online or contact Discord directly. We support all Thai banks, PromptPay, TrueMoney Wallet, and other channels.',
    'faq.a6':'Our team provides 24/7 Support on Discord. If there\'s an issue after Setup, just let us know. The team will remote in to fix it at no extra charge.',
    'disc.title':'Join the<br><span class="text-gradient">INSIDEX</span> Community',
    'disc.desc':'Chat, get news & 24/7 Support — over <strong data-disc-members>6,902</strong> members',
    'disc.bullet1':'24/7 Support','disc.bullet2':'Get news & updates before anyone else',
    'disc.bullet3':'Send Key and receive Setup via Discord',
    'modal.buy':'Buy Products','modal.history':'Purchase History','modal.logout':'Log Out',
    'disc.members':'Members','disc.onlineNow':'Online now',
    'dw.label':'Online members','dw.loading':'Loading...','dw.connecting':'Connecting...',
    'dw.online':'{n} online','dw.none':'No members online','dw.unavailable':'Widget unavailable',
    'shop.loginPay':'Log in to pay',
    'shop.loginNote':'Your key is sent to your Discord — after logging in you come back to this order',
    // Storefront (2026-12-15 redesign)
    'hero.announce':'New: ATHENAX is out',
    'hero.trust1':'Installed on your PC over remote','hero.trust2':'24/7 support on Discord',
    'hero.trust3':'<strong>5.0</strong> from customer reviews','stat.rating':'Review score',
    'tile.settingSub':'More FPS · less input lag','tile.settingGo':'View products',
    'tile.osSub':'INSIDEXPLAYBOOK: light, fast, no bloatware','tile.osGo':'Go to INSIDEXPLAYBOOK',
    'tile.tbxSub':'Every optimisation in one app','tile.tbxGo':'From ฿199/month',
    'tile.discSub':'Talk to the team · open a ticket','tile.discGo':'Join Discord',
    'shelf.picks':'Recommended','shelf.picksSub':'Best seller, deals and the new update',
    'shelf.setting':'Single settings','shelf.settingSub':'Pick the one for your PC',
    'shelf.athenax':'ATHENAX Pack','shelf.athenaxSub':'ATHENAX + a setting in one pack, cheaper than buying separately',
    'shelf.pack':'Pack V2.5','shelf.packSub':'Several in one, better value',
    'shelf.search':'Search products, e.g. GOATX, Pack',
    'shelf.empty':'No products match. Try another name, like GOATX or Pack.',
  },
  vi: {
    'nav.products':'Sản phẩm','nav.shelf':'Danh mục','nav.about':'Giới thiệu',
    'nav.reviews':'Đánh giá','nav.community':'Cộng đồng','nav.login':'Login Discord',
    'hero.title':'Setting tăng FPS và giảm độ trễ <span class="hl">cho PC chơi game</span>',
    'hero.desc':'Có cả ReShade, Mode và Windows cho game thủ. Đội ngũ cài đặt từ xa lên máy của bạn, không cần tự làm. Giá từ ฿39.',
    'hero.buy':'Mua sản phẩm','hero.view':'Xem sản phẩm ↓',
    'stat.customers':'Khách hàng hài lòng','stat.categories':'Danh mục',
    'stat.support':'Hỗ trợ 24/7','stat.remote':'Cài đặt từ xa',
    'sec.productsTitle':'Sản phẩm của chúng tôi',
    'sec.productsDesc':'Sản phẩm chất lượng cao nâng cao trải nghiệm gaming của bạn — tất cả được cài đặt trực tiếp.',
    'sec.shelfTitle':'Kệ sản phẩm',
    'sec.shelfDesc':'Nhấn vào sản phẩm để đặt mua — tên và giá khớp với cửa hàng.',
    'sec.aboutTitle':'Tại sao chọn INSIDEX?',
    'sec.aboutDesc':'Chúng tôi là cửa hàng sản phẩm kỹ thuật số dành riêng cho game thủ. Tất cả sản phẩm đã được kiểm tra — đội ngũ cài đặt trực tiếp cho bạn, không cần tự làm.',
    'value.title':'Sẵn sàng hỗ trợ bạn<br>mọi bước đi',
    'value.supportDesc':'Đội ngũ sẵn sàng hỗ trợ bạn mọi lúc','value.priceTitle':'Giá trị tuyệt vời',
    'value.priceDesc':'Sản phẩm chất lượng với giá cả phải chăng','value.setupTitle':'Cài đặt trực tiếp',
    'value.setupDesc':'Đội ngũ cài đặt cho bạn — không cần tự làm','value.custTitle':'4,399+ Khách hàng',
    'value.custDesc':'Tin tưởng chúng tôi trong nhiều tháng qua',
    'sec.toolboxEye':'Phần mềm chủ lực','sec.toolboxTitle':'INSIDEX Toolbox Premium',
    'sec.toolboxDesc':'Tất cả công cụ tối ưu trong một chương trình. Sử dụng ngay mà không cần cài đặt thủ công.',
    'sec.showcaseDesc':'Xem kết quả thực từ cửa hàng — vuốt trái/phải hoặc kéo để xem tất cả clip.',
    'btn.order':'Đặt mua',
    'sec.reviewsEye':'Đánh giá từ khách hàng thực','sec.reviewsTitle':'Tiếng nói từ<br>4,399+ khách hàng',
    'faq.title':'Câu hỏi<br>thường gặp','faq.desc':'Còn câu hỏi? Liên hệ đội ngũ qua Discord. Hỗ trợ 24/7.',
    'faq.cta':'Hỏi thêm trên Discord',
    'faq.q1':'Đội ngũ cài Setup như thế nào?','faq.q2':'Sau khi mua dùng được bao lâu?',
    'faq.q3':'Có an toàn không? Có bị ban không?','faq.q4':'Hỗ trợ những game nào?',
    'faq.q5':'Có thể thanh toán qua những kênh nào?','faq.q6':'Nếu có vấn đề sau khi cài Setup thì làm sao?',
    'faq.a1':'Sau khi mua, đội ngũ sẽ lên lịch kết nối từ xa qua Ultraviewer và cài Setup trực tiếp. Bạn không cần làm gì — chỉ cần để máy tính bật. Mất khoảng 3-5 phút.',
    'faq.a2':'Hầu hết sản phẩm là Lifetime — mua một lần dùng mãi mãi, miễn là bạn không cài setting của cửa hàng khác gây xung đột.',
    'faq.a3':'Setting và ReShade không phải là phần mềm gian lận, nhưng mỗi game và máy chủ có quy định riêng, hãy kiểm tra trước khi dùng ReShade. INSIDEXPLAYBOOK là bộ tinh chỉnh cài trên Windows của bạn và Windows Defender vẫn còn. Các bản Windows tùy chỉnh khác có giới hạn khác nhau, hãy hỏi chúng tôi trước khi cài.',
    'faq.a4':'Dùng được với hầu hết game PC. Nếu bạn chơi Valorant hoặc FACEIT, hãy báo cho chúng tôi trước khi cài, vì hệ thống chống gian lận có thể yêu cầu một số thiết lập trong Windows và BIOS. ReShade hỗ trợ hầu hết game DirectX.',
    'faq.a5':'Thanh toán qua insidex.online hoặc liên hệ Discord trực tiếp. Hỗ trợ tất cả ngân hàng Thái Lan, PromptPay, TrueMoney Wallet và các kênh khác.',
    'faq.a6':'Đội ngũ hỗ trợ 24/7 trên Discord. Nếu có vấn đề sau khi cài Setup, cứ thông báo là xong. Đội ngũ sẽ kết nối từ xa để sửa miễn phí.',
    'disc.title':'Tham gia<br><span class="text-gradient">INSIDEX</span> Community',
    'disc.desc':'Trò chuyện, nhận tin tức & hỗ trợ 24/7 — có hơn <strong data-disc-members>6,902</strong> thành viên',
    'disc.bullet1':'Hỗ trợ 24/7','disc.bullet2':'Nhận tin tức & cập nhật trước mọi người',
    'disc.bullet3':'Gửi Key và nhận Setup qua Discord',
    'modal.buy':'Mua sản phẩm','modal.history':'Lịch sử mua hàng','modal.logout':'Đăng xuất',
    'disc.members':'Thành viên','disc.onlineNow':'Đang trực tuyến',
    'dw.label':'Thành viên trực tuyến','dw.loading':'Đang tải...','dw.connecting':'Đang kết nối...',
    'dw.online':'{n} đang trực tuyến','dw.none':'Không có thành viên trực tuyến','dw.unavailable':'Widget không khả dụng',
    'shop.loginPay':'Đăng nhập để thanh toán',
    'shop.loginNote':'Key được gửi vào Discord của bạn — đăng nhập xong sẽ quay lại đơn hàng này',
    // Storefront (2026-12-15 redesign)
    'hero.announce':'Mới: ATHENAX đã mở bán',
    'hero.trust1':'Cài đặt tận máy qua Remote','hero.trust2':'Hỗ trợ 24/7 qua Discord',
    'hero.trust3':'<strong>5.0</strong> từ đánh giá khách hàng','stat.rating':'Điểm đánh giá',
    'tile.settingSub':'Tăng FPS · giảm Input Lag','tile.settingGo':'Xem sản phẩm',
    'tile.osSub':'INSIDEXPLAYBOOK nhẹ, nhanh, không bloatware','tile.osGo':'Đến INSIDEXPLAYBOOK',
    'tile.tbxSub':'Tối ưu trọn gói trong một ứng dụng','tile.tbxGo':'Từ ฿199/tháng',
    'tile.discSub':'Liên hệ đội ngũ · mở Ticket','tile.discGo':'Vào Discord',
    'shelf.picks':'Đề xuất','shelf.picksSub':'Bán chạy, giảm giá và bản cập nhật mới',
    'shelf.setting':'Setting lẻ','shelf.settingSub':'Chọn bản phù hợp với máy bạn',
    'shelf.athenax':'ATHENAX Pack','shelf.athenaxSub':'ATHENAX + Setting trong một gói, rẻ hơn mua lẻ',
    'shelf.pack':'Pack V2.5','shelf.packSub':'Nhiều bản trong một, tiết kiệm hơn',
    'shelf.search':'Tìm sản phẩm, ví dụ GOATX, Pack',
    'shelf.empty':'Không tìm thấy sản phẩm. Thử tên khác, ví dụ GOATX hoặc Pack.',
  },
};

function setLang(lang) {
  const dict = TRANSLATIONS[lang];
  if (!dict) return;
  store.set('ix_lang', lang);
  document.documentElement.lang = lang;
  $$('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
  $$('[data-i18n]').forEach(el => {
    const text = dict[el.dataset.i18n];
    if (text !== undefined) el.textContent = text;
  });
  $$('[data-i18n-html]').forEach(el => {
    const html = dict[el.dataset.i18nHtml];
    if (html !== undefined) el.innerHTML = html;
  });
  $$('[data-i18n-ph]').forEach(el => {
    const text = dict[el.dataset.i18nPh];
    if (text !== undefined) el.placeholder = text;
  });
  // Text that scripts write at runtime (Discord widget, …) re-renders on this
  document.dispatchEvent(new CustomEvent('ix:lang', { detail: lang }));
}

// A string in the current page language, falling back to Thai; {name} placeholders filled from vars
function tr(key, vars = {}) {
  const text = TRANSLATIONS[document.documentElement.lang]?.[key] ?? TRANSLATIONS.th[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}

Actions.lang = el => setLang(el.dataset.lang);

setLang(store.get('ix_lang') || 'th');
