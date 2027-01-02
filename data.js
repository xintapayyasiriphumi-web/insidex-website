// ข้อมูลร้านทั้งหมดอยู่ไฟล์นี้ไฟล์เดียว (ราคาและตัวเลขจาก insidex.online วันที่ 2 ม.ค. 2027)
const DC = 'https://discord.gg/7thT8xaRpw', BUY = '#products';
const SHOP = {
  name: 'INSIDEX',
  site: 'https://insidex.online',
  desc: 'Setting เพิ่ม FPS ลดดีเลย์, ReShade, Mode และ Windows สำหรับเกมเม⁠อร์ ทีมงานลงให้ถึงเครื่องผ่าน Remote',
  members: '6,997',          // ใช้ตอนที่ดึงยอดออนไลน์จาก Discord ไม่ได้
  guild: '1400021255528382526',
  discord: DC, buy: BUY,
  base: 'https://cozy-healing-production-ee02.up.railway.app',       // ระบบร้าน: ล็อกอิน ตรวจสลิป ส่งคีย์
  api: 'https://cozy-healing-production-ee02.up.railway.app/products',  // ราคาและสต็อกจริง ถ้าดึงไม่ได้ใช้ราคาในไฟล์นี้ (แต่จะจ่ายเงินไม่ได้)
  promptpay: '0822099267',

  menu: [
    { t: 'หน้าแรก', i: 'house-door', h: '#top', on: true },
    { t: 'สินค้าทั้งหมด', i: 'bag', h: '#products' },
    { t: 'หมวดหมู่', i: 'grid', h: '#categories' },
    { t: 'รีวิว', i: 'star', h: '#reviews' },
    { t: 'บริการ', i: 'lightning-charge', sub: [
      { t: 'Toolbox Premium', d: 'รวมเครื่องมือ Optimize เริ่ม ฿199/เดือน', i: 'tools', h: '#/toolbox' },
      { t: 'INSIDEXPLAYBOOK', d: 'Custom Windows สำหรับเล่นเกม', i: 'windows', h: '#/playbook' },
      { t: 'Setting Info', d: 'ช่วยเลือก และดูว่าแต่ละตัวปรับอะไร', i: 'sliders', h: '#/settings' } ] },
    { t: 'อื่นๆ', i: 'three-dots', sub: [
      { t: 'Setting Showcase', d: 'ดูคลิปผลลัพธ์จริงจากทางร้าน', i: 'play-btn', h: '#/showcase' },
      { t: 'คู่มือ PLAYBOOK', d: 'วิธีใช้ และวิธีแก้ FiveM Error', i: 'book', h: '#/guide' },
      { t: 'คำถามที่พบบ่อย', d: 'การลง Setup ความปลอดภัย การชำระเงิน', i: 'question-circle', h: '#faq' },
      { t: 'Discord', d: 'เปิด Ticket คุยกับทีมงาน 24/7', i: 'discord', h: DC } ] },
  ],

  stats: [
    { t: 'ออเดอร์ที่ลงให้ลูกค้า', v: '4,399+', u: '', i: 'cart3' },
    { t: 'จาก 1,366 รีวิว', v: '4.9', u: 'คะแนน', i: 'star' },
    { t: 'สมาชิก Discord', v: '6,997', u: 'คน', i: 'people' },
    { t: 'ลง Setup ผ่าน Remote', v: '3–5 นาที', u: '', i: 'stopwatch' },
  ],

  // k = ชื่อหมวดที่ใช้นับในหลังบ้าน (ไม่แปล), f = ตัวกรองสินค้าที่จะเปิดเมื่อกด, h = ลิงก์ออกไปข้างนอก
  categories: [
    { k: 'setting', t: 'Setting', p: 'เริ่ม ฿179', f: 'Setting', boxes: ['img/box/shx-v2-5.webp', 'img/box/goatx-v2-5.webp', 'img/box/ultimatex-plus.webp'] },
    { k: 'reshade', t: 'ReShade', p: '฿39', h: DC, photo: 'img/reshade.webp' },
    { k: 'road', t: 'Mode ถนน', p: '฿69–99', h: DC, photo: 'img/mode-road.webp', pin: 'ม็อดถนน' },
    { k: 'windows', t: 'Windows', p: '฿129–399', h: '#/playbook', boxes: ['img/box/insidexplaybook.webp'] },
    { k: 'wallpaper', t: 'Wallpaper', p: '฿50', f: 'Wallpaper', photo: 'img/wall/cat.webp', live: 1 },   // live = โชว์เมื่อมีสินค้าหมวดนี้เปิดขายแล้ว
  ],

  // สีใบมีดหลังกล่องสินค้า [สว่าง, เข้ม] ชุดเดียวกับ insidex.online
  tones: {
    athenax: ['#8454fc', '#5b2fd0'],
    goat: ['#c4121f', '#740912'],
    max: ['#d9a514', '#8a6206'],
    plus: ['#2f9fc4', '#14566f'],
    shx: ['#c9bd0c', '#777004'],
    ultimate: ['#a89a12', '#5c5406'],
    net: ['#1fa04c', '#0d5727'],
    chrome: ['#9a9fa8', '#555962'],
    copper: ['#c8622c', '#6f3112'],
    pink: ['#ff2fa8', '#7a0a4c'],
    cyan: ['#19c9c0', '#06525a'],
  },
  // คำถาม, คำตอบ, รูปกล่องที่โชว์คู่กัน, สีไฟ
  faq: [
    ['ทีมงานลง Setup ให้ยังไง?', 'หลังสั่งซื้อ ทีมงานจะนัด Remote เข้าเครื่องผ่าน Ultraviewer แล้วลง Setup ให้โดยตรง แค่เปิดเครื่องทิ้งไว้ ใช้เวลาประมาณ 3–5 นาที', 'athenax', 'athenax'],
    ['ซื้อแล้วใช้ได้นานแค่ไหน?', 'สินค้าส่วนใหญ่เป็น Lifetime ซื้อครั้งเดียวใช้ได้ตลอด ถ้าไม่ได้ไปลง Setting ของร้านอื่นแล้วค่าเกิดการทับกัน', 'goatx-v2-5', 'goat'],
    ['ปลอดภัยไหม? โดน Ban ได้ไหม?', 'Setting และ ReShade ไม่ใช่โปรแกรมโกง แต่กฎของแต่ละเกมและเซิร์ฟเวอร์ต่างกัน เช็กกฎก่อนใช้ ReShade ได้เลย ส่วน INSIDEXPLAYBOOK เป็นชุดปรับแต่งที่ลงบน Windows ของคุณ Windows Defender ยังอยู่', 'insidexplaybook', 'athenax'],
    ['รองรับเกมอะไรบ้าง?', 'ใช้ได้กับเกม PC ส่วนใหญ่ ถ้าเล่น Valorant หรือ FACEIT บอกแอดมินก่อนลง เพราะตัวกันโกงอาจบังคับค่าบางอย่างใน Windows และ BIOS', 'ultimatex-plus', 'plus'],
    ['ชำระเงินช่องทางไหนได้บ้าง?', 'จ่ายบนเว็บนี้ได้เลย หรือติดต่อใน Discord รองรับทุกธนาคารในไทย PromptPay และ TrueMoney Wallet', 'max-pack-v2-5', 'max'],
  ],

  // id = เลขสินค้าในระบบร้าน, wide = การ์ดกว้าง
  // c = หมวด, was = ราคาซื้อแยก, tag = ป้ายมุมการ์ด, pick = ลำดับบนจอแรก, big = รูปกล่องใหญ่
  products: [
    { id: 8, t: 'MAX PACK V2.5', d: 'GOATX + ULTIMATEX + PLUS รุ่น V2.5 ครบ 3 ตัว', c: 'Pack', p: 1708, img: 'max-pack-v2-5', tone: 'max', wide: 1, tag: 'HOT', pick: 3, big: 'hero-max' },
    { id: 5, t: 'GOATX V2.5', d: 'ทำมาเพื่อ FiveM โดยเฉพาะ', c: 'Setting', p: 648, img: 'goatx-v2-5', tone: 'goat', pick: 2, big: 'hero-goatx' },
    { id: 13, t: 'ATHENAX', d: 'โปรแกรมปรับแต่ง 28 ค่า', c: 'Setting', p: 479, img: 'athenax', tone: 'athenax', pick: 1, big: 'hero-athenax' },
    { id: 2, t: 'ULTIMATEX PLUS', d: 'เน้นเมาส์และภาพที่ลื่นขึ้น', c: 'Setting', p: 629, img: 'ultimatex-plus', tone: 'plus' },
    { id: 7, t: 'SHX V2.5', d: 'เน้นเน็ตและปิง', c: 'Setting', p: 488, img: 'shx-v2-5', tone: 'shx' },
    { id: 9, t: 'GOAT PACK V2.5', d: 'GOATX + ULTIMATEX รุ่น V2.5', c: 'Pack', p: 1267, img: 'goat-pack-v2-5', tone: 'chrome' },
    { id: 10, t: 'ELITE PACK V2.5', d: 'ULTIMATEX + PLUS รุ่น V2.5', c: 'Pack', p: 1298, img: 'elite-pack-v2-5', tone: 'copper' },
    { t: 'TOOLBOX PREMIUM', d: 'รวมเครื่องมือ Optimize ไว้ในโปรแกรมเดียว กดใช้เองได้ทันที', c: 'โปรแกรม', p: 199, per: '/เดือน', img: 'hero-toolbox', tone: 'athenax', wide: 1, h: '#/toolbox', pick: 4, big: 'hero-toolbox' },
    { t: 'PRISMX ฟรี', d: 'โปรแกรมใส่กรอบและโทนสีให้ Roblox', c: 'PRISMX', p: 0, free: 1, img: 'prismx-free', tone: 'athenax', h: '#/prismx' },
    { id: 3, t: 'ULTIMATEX', d: 'เน้นให้ Windows เบาขึ้น', c: 'Setting', p: 399, img: 'ultimatex', tone: 'ultimate' },
    { id: 12, t: 'INTERNET X', d: 'Setting สำหรับเน็ตโดยเฉพาะ', c: 'Setting', p: 179, img: 'internet-x', tone: 'net' },
    { id: 14, t: 'AEGIS PACK', d: 'ATHENAX + SHX V2', c: 'Pack', p: 699, was: 788, img: 'aegis-pack', tone: 'plus' },
    { id: 15, t: 'ODYSSEY PACK', d: 'ATHENAX + GOATX V2', c: 'Pack', p: 799, was: 888, img: 'odyssey-pack', tone: 'goat' },
    { id: 16, t: 'OLYMPUS PACK', d: 'ATHENAX + MAX PACK V2', c: 'Pack', p: 1199, was: 1358, img: 'olympus-pack', tone: 'max' },
    { id: 17, t: 'PANTHEON PACK', d: 'ATHENAX + MAX PACK V2.5', c: 'Pack', p: 1999, was: 2167, img: 'pantheon-pack', tone: 'athenax' },
    { id: 11, t: 'SUPPORTX', d: 'ลง Setting + OS ผ่าน Remote และดูแลเครื่องครบจบ', c: 'Setting', p: 7999, img: 'supportx', tone: 'max', wide: 1 },
    { id: 1, t: 'GOATX V2.0', d: 'GOATX รุ่น V2.0', c: 'รุ่นก่อน', p: 429, img: 'goatx-v2-0', tone: 'goat' },
    { id: 4, t: 'SHX V.2', d: 'ตัวเริ่มต้นของสาย SHX', c: 'รุ่นก่อน', p: 309, img: 'shx-v-2', tone: 'shx' },
  ],

  // สินค้าที่โชว์เฉพาะตอนเปิดขายในระบบร้านแล้ว จับคู่ด้วยชื่อ เลขสินค้ากับราคามาจากระบบร้าน
  // self = ลูกค้าโหลดโปรแกรมแล้วใส่คีย์เอง ไม่ต้อง Remote
  // file = ขายเป็นไฟล์ คีย์ที่ได้คือลิงก์โหลด รูปตัวอย่างใน img/wall/ ต้องติดลายน้ำเสมอ ขนาด 1276x540 (คอม 960 ซ้าย เว้น 12 มือถือ 304 ขวา) เพราะหน้าดูเต็มจอตัดตามตำแหน่งนี้
  later: {
    'PRISMX V1': { d: 'กรอบตกแต่งจอ Roblox 10 แบบ', c: 'PRISMX', img: 'prismx-v1', tone: 'pink', self: 1 },
    'PRISMX V2': { d: 'กรอบตกแต่งจอ Roblox 35 แบบ รวม V1 แล้ว', c: 'PRISMX', img: 'prismx-v2', tone: 'cyan', self: 1 },
    'Wallpaper No Calm': { t: 'NO CALM', d: 'คลื่นยักษ์กับพระอาทิตย์นีออน · 4K คอมและมือถือ', c: 'Wallpaper', img: '../wall/no-calm', tone: 'pink', file: 1, wide: 1 },
    'Wallpaper Fallen': { t: 'FALLEN', d: 'เทวดาตกสวรรค์ ตาแดงเรืองแสง · 4K คอมและมือถือ', c: 'Wallpaper', img: '../wall/fallen', tone: 'goat', file: 1, wide: 1 },
    'Wallpaper Abyss': { t: 'ABYSS', d: 'กะโหลกสายฟ้าสีน้ำเงิน · 4K คอมและมือถือ', c: 'Wallpaper', img: '../wall/abyss', tone: 'plus', file: 1, wide: 1 },
    'Wallpaper Crescent': { t: 'CRESCENT', d: 'ซามูไรหน้าพระอาทิตย์แดง · 4K คอมและมือถือ', c: 'Wallpaper', img: '../wall/crescent', tone: 'goat', file: 1, wide: 1 },
    'Wallpaper Bone King': { t: 'BONE KING', d: 'โครงกระดูกกับดอกลิลลี่ · 4K คอมและมือถือ', c: 'Wallpaper', img: '../wall/bone-king', tone: 'chrome', file: 1, wide: 1 },
    'Wallpaper Ryu': { t: 'RYU', d: 'มังกรดำบนพื้นแดง · 4K คอมและมือถือ', c: 'Wallpaper', img: '../wall/ryu', tone: 'goat', file: 1, wide: 1 },
    "Wallpaper Don't Look": { t: "DON'T LOOK", d: 'เมดูซ่าแนวนีออน · 4K คอมและมือถือ', c: 'Wallpaper', img: '../wall/dont-look', tone: 'athenax', file: 1, wide: 1 },
    'Wallpaper Starless': { t: 'STARLESS', d: 'ดาวโครเมียมกลางอวกาศ · 4K คอมและมือถือ', c: 'Wallpaper', img: '../wall/starless', tone: 'chrome', file: 1, wide: 1 },
    'Wallpaper No Sleep': { t: 'NO SLEEP', d: 'Jibi สายสตรีทสำหรับคนเล่นเกมดึก · 4K คอมและมือถือ', c: 'Wallpaper', img: '../wall/no-sleep', tone: 'goat', file: 1, wide: 1 },
    'Wallpaper Bloom': { t: 'BLOOM', d: 'กุหลาบสีชมพูโทนหวาน · 4K คอมและมือถือ', c: 'Wallpaper', img: '../wall/bloom', tone: 'pink', file: 1, wide: 1 },
  },
  prismxDl: 'https://github.com/xintapayyasiriphumi-web/insidex-website/releases/download/prismx-v1.0.1/PRISMX-1.0.1.zip',   // ลิงก์โหลด PRISMX ว่าง = ให้ลูกค้าขอไฟล์ใน Discord

  // รีวิวจริงจาก insidex.online
  reviews: [
    { q: 'ช่วยลดการกระตุก เล่นลื่นมากๆครับ ลั่นๆ', by: 'Hurricane WanMark', on: 'INTERNETX', img: 'internet-x' },
    { q: 'ดีมากครับเล่นง่ายขึ้นเยอะเลย', by: 'Shock', on: 'ULTIMATEX', img: 'ultimatex' },
    { q: 'บริการดีมากกครับทำงานไวมากก', by: 'vancedekhere', on: 'ULTIMATEX · PLUS V2.5', img: 'elite-pack-v2-5' },
    { q: 'ลั่นมากหัวแข็งโป๊ก', by: 'onethousandninenineseven', on: 'MAX PACK V2.5', img: 'max-pack-v2-5' },
    { q: 'โครตลั่น', by: 'Run', on: 'GOATX V2.5', img: 'goatx-v2-5' },
  ],

  // เพลง: วางไฟล์ MP3 ที่ได้รับอนุญาตใน audio/ แล้วใส่ชื่อที่ file เช่น 'audio/song.mp3'  ถ้าว่าง = ไม่มีเพลงและไม่มีปุ่มเพลง
  // volume = เสียงเริ่มต้น 0-100
  song: { file: 'audio/song.mp3', volume: 90 },

  footer: [
    { t: 'ร้านค้า', l: [['หน้าแรก', 'house-door', '#top'], ['สินค้าทั้งหมด', 'bag', '#products'], ['หมวดหมู่', 'grid', '#categories'], ['Toolbox Premium', 'tools', '#/toolbox'], ['PRISMX โหลดฟรี', 'palette', '#/prismx'], ['INSIDEXPLAYBOOK', 'windows', '#/playbook']] },
    { t: 'ติดตามร้าน', l: [['TikTok', 'tiktok', 'https://www.tiktok.com/@shxrkcxy'], ['Facebook', 'facebook', 'https://www.facebook.com/insidex.online'], ['Instagram', 'instagram', 'https://www.instagram.com/insidexstore.official/'], ['YouTube', 'youtube', 'https://www.youtube.com/@shxcry']] },
    { t: 'ช่วยเหลือ', l: [['ติดต่อทีมงาน', 'headset', DC], ['คำถามที่พบบ่อย', 'question-circle', '#faq'], ['นโยบายและข้อตกลง', 'file-text', '#/policy'], ['ค้นหาสินค้า', 'search', 'search'], ['เปลี่ยนธีม', 'circle-half', 'theme']] },
  ],
};
// ชื่อหมวดที่ใช้นับในหลังบ้าน ใส่ก่อนแปลภาษา ทุกภาษาจึงนับเป็นหมวดเดียวกัน
{ const k = { Pack: 'pack', Setting: 'setting', 'โปรแกรม': 'program', PRISMX: 'prismx', Wallpaper: 'wallpaper', 'รุ่นก่อน': 'old' }; [...SHOP.products, ...Object.values(SHOP.later)].forEach(p => p.ck = k[p.c]); }
