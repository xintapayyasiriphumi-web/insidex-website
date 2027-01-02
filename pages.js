// เนื้อหาหน้า Toolbox, PLAYBOOK, คู่มือ, Setting Info, Showcase
// ที่มา: downloadx / playbook / settinginfo / insidex.online วันที่ 2 ม.ค. 2027
const PAGES = {
  toolbox: {
    t: 'Toolbox Premium', box: 'hero-toolbox', tone: 'athenax',
    d: 'รวมทุกเครื่องมือ Optimize ไว้ในโปรแกรมเดียว กดใช้งานได้ทันทีโดยไม่ต้องตั้งค่าเอง',
    pay: 'https://downloadx.insidex.online/cloud/#toolbox', rekey: 'https://downloadx.insidex.online/cloud/#rekey-toolbox',
    plans: [['1 เดือน', 199, 'ต่ออายุได้ทุกเดือน'], ['3 เดือน', 549, 'เฉลี่ย ฿183 / เดือน'], ['1 ปี', 1990, 'เฉลี่ย ฿166 / เดือน', 'คุ้มสุด'], ['ถาวร', 3550, 'จ่ายครั้งเดียว ใช้ได้ถาวร']],
    points: [['speedometer2', 'เพิ่ม FPS และ Gaming Mode'], ['wifi', 'ปรับเน็ตและปิง'], ['trash3', 'ล้างไฟล์ขยะและ Log'], ['sliders', 'จัดการ Bloatware และ Startup'], ['floppy', 'บันทึกและโหลดโปรไฟล์'], ['arrow-repeat', 'อัปเดตฟรีตลอดอายุการใช้งาน']],
    steps: [['สแกนจ่ายผ่าน PromptPay', 'เลือกแพ็กเกจแล้วสแกน QR ในหน้า INSIDEX CLOUD'], ['อัปโหลดสลิปภายใน 30 นาที', 'ได้คีย์และสิทธิ์โหลดโปรแกรมทันที'], ['โหลดโปรแกรมแล้วใส่คีย์', 'คีย์ผูกกับเครื่องแรกที่ใช้']],
    notes: ['วันใช้งานเริ่มนับตอนใส่คีย์ครั้งแรก ซื้อล่วงหน้าได้ ไม่เสียวัน', 'ซื้อซ้ำได้คีย์ใหม่ ใส่คีย์ใหม่เมื่อคีย์เดิมหมดอายุ', 'เปลี่ยนคอมหรือลง Windows ใหม่ ใช้ Rekey ย้ายคีย์ไปเครื่องใหม่ได้'],
  },

  prismx: {
    t: 'PRISMX', box: 'prismx-free', tone: 'athenax',
    d: 'ใส่กรอบและโทนสีให้จอ Roblox วาดทับจากข้างนอก ไม่แก้ไฟล์เกม',
    need: 'Windows 10 (2004 ขึ้นไป) หรือ 11 แบบ 64-bit · ไฟล์ราว 125 MB',
    points: [['image', 'กรอบ INSIDEX 1 แบบ'], ['palette', 'โทนสี 5 แบบ'], ['sliders', 'ปรับสีเองและบันทึกไว้ได้'], ['filetype-png', 'ใส่กรอบ PNG ของตัวเองได้'], ['controller', 'กด Home ในเกมเพื่อเปิดแผงปรับ'], ['key', 'ตัวฟรีไม่ต้องใช้คีย์']],
    frames: [['insidex', 'INSIDEX', 'ฟรี'], ['night-moth', 'Night Moth', 'V1'], ['chrome-star', 'Chrome Star', 'V1'], ['neon-alley', 'Neon Alley', 'V2'], ['insert-coin', 'Insert Coin', 'V2'], ['petal-storm', 'Petal Storm', 'V2']],
    steps: [['โหลดแล้วแตกไฟล์', 'คลิกขวาที่ไฟล์ zip แล้วเลือกแตกไฟล์ทั้งหมด'], ['เปิด PRISMX', 'เลือกกรอบและโทนสีที่ชอบ'], ['เข้า Roblox', 'กรอบขึ้นเอง กด Home เมื่ออยากปรับ']],
    faq: [
      ['Windows ขึ้นหน้าต่างสีฟ้าเตือนตอนเปิด ทำยังไง?', 'โปรแกรมยังไม่มีใบรับรองผู้พัฒนา Windows จึงเตือนครั้งแรก ถ้าโหลดจากหน้านี้ กด More info แล้วกด Run anyway'],
      ['ใช้แล้วโดนแบนไหม?', 'PRISMX วาดทับหน้าจอจากข้างนอก ไม่แก้ไฟล์เกมและไม่ใช่โปรแกรมโกง แต่ร้านรับประกันแทน Roblox ไม่ได้ PRISMX ไม่ได้เกี่ยวข้องกับ Roblox'],
      ['ใช้บนมือถือได้ไหม?', 'ยังไม่ได้ ใช้ได้กับ Roblox บนคอมที่เป็น Windows เท่านั้น'],
      ['คีย์ V1 กับ V2 ใช้ได้กี่เครื่อง?', 'คีย์ 1 อันใช้ได้กับคอม 1 เครื่อง จ่ายครั้งเดียว ถ้าย้ายเครื่องหรือลง Windows ใหม่ ติดต่อทีมงานใน Discord'],
    ],
  },

  playbook: {
    t: 'INSIDEXPLAYBOOK', box: 'insidexplaybook', tone: 'athenax', p: 399,
    d: 'Windows ที่เหลือแต่สิ่งที่คุณใช้จริง ตัด bloatware ปิด telemetry ปรับ CPU, GPU และ Network มาเพื่อ FiveM โดยเฉพาะ',
    stats: [['34', 'แอปที่ถูกลบ'], ['9', 'ชุดการปรับแต่ง'], ['16', 'คำสั่งเมนูคลิกขวา'], ['15 นาที', 'เวลาติดตั้ง']],
    feats: [
      ['cpu', 'CPU & Memory', ['Priority ให้เกมที่กำลังเล่น', 'ล็อก kernel ไว้ใน RAM', 'Page file ให้ Windows จัดการเอง', 'ปิด hibernation คืนพื้นที่ดิสก์']],
      ['gpu-card', 'GPU', ['HAGS ให้ GPU จัดการหน่วยความจำเอง', 'MSI Mode ลด interrupt latency', 'MMCSS โปรไฟล์สำหรับเกม', 'INSIDEX TURBO MODE power plan']],
      ['ethernet', 'Network', ['ปิด Nagle Algorithm', 'ปรับ TCP stack', 'ปิด Interrupt Moderation ของการ์ดแลน', 'MSI Mode สำหรับการ์ดแลน']],
      ['controller', 'FiveM', ['ตั้งเกมให้ใช้การ์ดจอแยกอัตโนมัติ', 'ปิด Game Bar และ DVR', 'ปิด mouse acceleration', 'ติดตั้ง Visual C++ ให้อัตโนมัติ']],
      ['device-ssd', 'Storage', ['เปิด TRIM ตามรอบ', 'ปิดการบันทึกเวลาเข้าถึงไฟล์', 'ปิด Prefetch และ SysMain', 'ล้าง cache ที่ไม่จำเป็น']],
      ['shield-lock', 'Privacy', ['ปิด telemetry ทุกระดับ', 'ปิด Cortana และ Location', 'Windows Update ไม่รีสตาร์ทกลางเกม', 'ปิด scheduled task ที่เก็บข้อมูล 13 ตัว']],
    ],
    shots: [
      ['toolbox-home-th', 'หน้าเครื่องนี้', 'ดู CPU, RAM และ Disk แบบเรียลไทม์ใน INSIDEX Toolbox 2.0'],
      ['toolbox-optimize-th', 'หน้าปรับแต่ง', 'เปิด-ปิดการปรับแต่งเองทีหลังได้ ไม่ต้องแก้ registry'],
      ['context-menu', 'เมนูคลิกขวา', '16 คำสั่ง แบ่ง 4 กลุ่ม คลิกขวาบน desktop ได้เลย'],
    ],
    cmp: [['แอปที่ติดมาด้วย', '30+ ตัว', 'ลบออกหมด'], ['Telemetry', 'เปิดอยู่', 'ปิดทุกชั้น'], ['Power plan', 'Balanced', 'INSIDEX TURBO MODE'], ['Mouse acceleration', 'เปิดอยู่', 'ปิด'], ['Xbox Game Bar / DVR', 'อัดวิดีโอเบื้องหลัง', 'ปิด'], ['Windows Update', 'รีสตาร์ทเองกลางเกมได้', 'Pro แจ้งก่อนโหลด, Home ไม่รีสตาร์ทช่วง 10:00–04:00'], ['Visual C++ สำหรับ FiveM', 'ต้องลงเอง', 'ลงให้อัตโนมัติ'], ['Defender สแกนไฟล์เกม', 'สแกนตอนเล่น', 'ยกเว้นโฟลเดอร์เกมให้แล้ว'], ['เครื่องมือปรับแต่ง', 'ไม่มี', 'INSIDEX Toolbox']],
    req: [
      ['windows', 'Windows ที่รองรับ', 'Windows 10 21H2 / 22H2 และ Windows 11 21H2 – 25H2 เช็กด้วยการกด Win+R แล้วพิมพ์ winver'],
      ['pc-display', 'เตรียมเครื่อง', 'ต่อเน็ตได้ พื้นที่ว่าง 20 GB ขึ้นไป ถอน antivirus ตัวอื่นออกก่อน โน้ตบุ๊กเสียบสายชาร์จ'],
      ['exclamation-triangle', 'ลงทับ Windows แต่งไม่ได้', 'ลงทับ Windows ปกติได้ แต่ลงทับ AtlasOS, ReviOS หรือ Windows แต่งตัวอื่นไม่ได้ ต้องล้างเครื่องก่อน ยกเว้น KernelOS ที่ทีมงานลงคู่ให้เอง'],
      ['shield-check', 'Windows Defender ยังอยู่ครบ', 'แค่ยกเว้นโฟลเดอร์เกมไม่ให้สแกนตอนเล่น ไฟล์ส่วนอื่นยังถูกป้องกันเหมือนเดิม'],
    ],
    ver: ['v1.5.4', '17 ธ.ค. 2569', ['กดเมนูคลิกขวาแล้วขึ้นการ์ดโหลด INSIDEX ไม่มีหน้าต่าง PowerShell แวบ', 'กด Ctrl+Alt+F สองครั้ง ปิด FiveM ที่ค้างได้แม้มองไม่เห็นหน้าจอ', 'INSIDEX Toolbox 2.0 เปิดเร็วขึ้นจาก 1.0 วินาที เหลือ 0.4 วินาที', 'Steam และโปรแกรมอัดจอ จับภาพเกมแบบ Fullscreen ได้แล้ว', 'เครื่องที่ลง v1.4.0 – v1.5.3 อัปเดตได้โดยไม่ต้องลง Windows ใหม่']],
    faq: [
      ['INSIDEXPLAYBOOK เป็น Windows เถื่อนหรือเปล่า?', 'ไม่ใช่ เป็นชุดปรับแต่งที่รันทับ Windows แท้ของคุณเอง ตัว Windows ยังเป็นของ Microsoft เหมือนเดิม'],
      ['โปรแกรมที่ใช้อยู่จะยังใช้ได้ไหม?', 'ใช้ได้ปกติ ทั้ง Discord, Chrome, Steam, OBS และโปรแกรมทั่วไป ลบเฉพาะแอปที่ Microsoft ติดมากับ Windows'],
      ['ถ้าอยากปริ้นงานต้องทำยังไง?', 'เปิด INSIDEX Toolbox ไปที่หน้าปรับแต่ง แล้วเปิดสวิตช์ Printer Services ใช้ได้ทันทีไม่ต้องรีสตาร์ท'],
      ['อยากกลับไปใช้ Windows ปกติทำได้ไหม?', 'ต้องลง Windows ใหม่ เพราะ component ของ Windows ถูกลบออกจริง ไม่ได้แค่ปิดไว้ ควรสำรองไฟล์สำคัญก่อนติดตั้งเสมอ'],
      ['เปลี่ยนคอมใหม่ ใช้ key เดิมได้ไหม?', 'key ของ Toolbox ผูกกับเครื่องไว้ ถ้าเปลี่ยนคอมหรือลง Windows ใหม่ ทักมาที่ Discord แอดมินรีเซ็ตให้ได้'],
      ['ติดตั้งเองได้หรือต้องให้แอดมินลง?', 'ปกติแอดมินลงให้ผ่าน Remote เพราะมีขั้นตอนที่ต้องเช็กก่อนหลายอย่าง ถ้าอยากลงเองก็ได้ มีคู่มือให้'],
      ['ยังได้อัปเดต Windows ไหม?', 'ได้ ทั้งตัวแก้ช่องโหว่และไดรเวอร์ Windows Pro แจ้งก่อนโหลด ส่วน Windows Home ยังอัปเดตเอง แต่ไม่รีสตาร์ทเองช่วง 10:00–04:00'],
    ],
  },

  showcase: {
    t: 'Setting Showcase', d: 'ดูผลลัพธ์จริงจากทางร้าน',
    clips: [['woKB168nZzY', 'plus-1', 'ULTIMATEX + PLUS', 'ในยุคที่โปรแกรมช่วยเล่นถูกกว่า Setting', '2:28'], ['UpA3W2p5-gU', 'goatx', 'GOATX', 'ลอง Setting GOATX', '3:52'], ['L9vBNf6GiM0', 'plus-2', 'ULTIMATEX + PLUS', 'ไม่มีโอกาส ก็ให้สร้างมันขึ้นมา', '4:27'], ['S3UemzzmksQ', 'ultimatex', 'ULTIMATEX', 'สู้แบบหมาจนตรอก', '4:10']],
  },

  settings: {
    t: 'Setting Info', d: 'บอกเราว่าอยากแก้เรื่องอะไร แล้วดูตัวที่เหมาะกับเครื่องคุณ',
    // โจทย์, คำอธิบาย, เลขสินค้า (0 = ถามใน Discord), รายการ settings, เหตุผล
    goals: [
      ['เล่น FiveM เป็นหลัก', 'อยากได้ FPS สูงสุด', 5, 'goatx', 'ออกแบบเฉพาะ FiveM มี IRQ Priority, FiveM High Priority และ NVIDIA Reflex'],
      ['เมาส์หน่วง ภาพไม่ลื่น', 'ปรับการตอบสนอง', 2, 'plus', 'ดูแลเครือข่ายและระบบควบคุมฮาร์ดแวร์ ราคานี้คือรุ่น v1 ส่วนรุ่น v2.5 มีในแพ็ก'],
      ['อยากให้ Windows เบาขึ้น', 'เน้นตัวระบบ', 3, 'ultimatex', 'เคลียร์ลึกระดับ Windows Kernel และ OS ราคานี้คือรุ่น v1 ส่วนรุ่น v2.5 มีในแพ็ก'],
      ['ปิงไม่นิ่ง', 'เน้นเน็ตอย่างเดียว', 7, 'shx', 'เน้น DNS, TCP/IP Stack, QoS และ FiveM Cache'],
      ['เอาครบทุกอย่าง', 'ตัวขายดีของร้าน', 8, '', 'GOATX + ULTIMATEX + ULTIMATEX PLUS รุ่น v2.5 ครบในแพ็กเดียว รวม 103 features'],
      ['เครื่องสเปกน้อย', 'หรือลองครั้งแรก', 0, 'stdx', 'STDX ชุดพื้นฐานสำหรับเริ่มต้น สอบถามราคาที่ Discord'],
    ],
    packs: [['MAX PACK V2.5', 'GOATX 39 + ULTIMATEX 29 + PLUS 35 รวม 103 features', 8, 399], ['GOAT PACK V2.5', 'GOATX 39 + ULTIMATEX 29 รวม 68 features', 9, 319], ['ELITE PACK V2.5', 'ULTIMATEX 29 + PLUS 35 รวม 64 features', 10, 350], ['AEGIS PACK', 'ATHENAX + SHX V2', 14, 408], ['ODYSSEY PACK', 'ATHENAX + GOATX V2', 15, 468], ['OLYMPUS PACK', 'ATHENAX + MAX PACK V2', 16, 539], ['PANTHEON PACK', 'ATHENAX + MAX PACK V2.5', 17, 599]],
    extra: 'มี GOATX, ULTIMATEX หรือ MAX PACK อยู่แล้ว เพิ่ม ATHENAX ได้ในราคาลูกค้าเดิม ฿459 และซื้อแพ็กไหนก็เพิ่ม INTERNET X ได้ ฿179',
    // หมวด: รายการคั่นด้วย |   n = จำนวน features ที่ร้านประกาศ
    list: {
      goatx: { t: 'GOATX', img: 'goatx-v2-5', id: 5, v: {
        'v2.5': { n: 39, s: { 'CPU & Scheduling': 'CPU Priority & Scheduling Override|IRQ Priority Boost|Multimedia Game Process Profile|FiveM & GTA5 High CPU Priority|Audio Latency Tuning (MMCSS)', FiveM: 'FiveM I/O Priority & Scheduler Hint|FiveM Stream & Shader Cache Wipe', Input: 'Keyboard Response Tuning|Raw Mouse Input (No Acceleration)|USB Selective Suspend Off', 'GPU & Display': 'Game DVR Overlays Off|Fullscreen Optimizations Off|GPU Stability & TDR Tuning|GPU Driver Tweaks (NVIDIA / AMD)|Prefetch Calibration & NVIDIA Low Latency|Hardware-Accelerated GPU Scheduling|DirectX Shader Cache Settings', Network: 'Low-Latency TCP Stack|NIC Power Management Off|Windows P2P Delivery Off', 'Memory & Storage': 'RAM Reservation for FiveM|Pagefile Optimization & 1ms Timer|SysMain (Superfetch) Off|Large Page Support|NTFS Last Access Time Off', 'Power & Boot': 'Ultimate Performance Power Plan|Hibernation Off|HPET Disable|BCDEdit Dynamic Tick Off', 'Windows Services & Cleanup': 'Temp File Cleanup|Windows Visual Effects Off|Search Indexer Off|Telemetry & DiagTrack Off|Xbox Services Off|Windows Error Reporting Off|Windows Tips & Feedback Off|Background Apps Off|Storage Sense Off|Print Spooler Off' } },
        v1: { n: 25, s: { 'KeyAuth & Verification': 'Hardware ID Verification System|License Authentication & Session Management|Auto Hardware Profile Detection (CPU / GPU / RAM)|FiveM Process Detection & Safety Check', 'CPU & Scheduling': 'CPU Thread Priority Optimization|Core Parking Management|System Timer Resolution Enhancement|FiveM Process Priority Boost|Multimedia Scheduling Profile (Gaming)|Keyboard Input Latency Reduction', GPU: 'Hardware-Accelerated GPU Scheduling|GPU Timeout Detection Recovery Tuning|GPU Driver Performance Optimization', Network: 'Network Adapter Buffer Optimization|TCP/IP Latency Reduction|TCP Stack Performance Tuning|Bandwidth Allocation Optimization', 'Memory & Storage': 'RAM Allocation Priority for FiveM|Prefetch & Cache Optimization|Filesystem Access Timestamp Optimization|Temporary File Cleanup', 'System & Services': 'Game Bar & Recording Services Disable|Fullscreen Exclusive Mode Optimization|High Performance Power Plan Activation|System Hibernate Disable|Visual Performance Mode|USB Power Management Optimization|Storage Maintenance Disable|Background System Notifications Disable|Background App Process Reduction' } } } },
      ultimatex: { t: 'ULTIMATEX', img: 'ultimatex', id: 3, v: {
        'v2.5': { n: 29, s: { 'CPU & Scheduling': 'Game Mode|Core Parking Cap|MMCSS Gaming Profile|System Timer Resolution', 'GPU & Display': 'Hardware-Accelerated GPU Scheduling|DWM / Visual Effects Cleanup|DirectX Shader Cache|GPU TDR Settings|GPU Driver Latency Tweaks|Game Bar & Xbox DVR Off', 'Memory & Storage': 'Memory Compression Off|Large Pages|Prefetch Tuning|NTFS Last Access Time Off|Disk Write Cache|Pagefile Optimization', 'Power & Boot': 'Ultimate Performance Power Plan|USB Selective Suspend Off|BCD Boot Optimization', 'Windows Services & Cleanup': 'Storage Sense Off|Crash Dump Off|Windows Error Reporting Off|Telemetry & DiagTrack Off|Print Spooler Off|Xbox Services Off|Search Indexer Off|Windows Timeline Off|Startup & App Launch Tuning|Temp File Cleanup' } },
        'v1.5': { n: 21, base: 'v1', s: { 'เพิ่มใหม่ใน v1.5': 'CPU Interrupt Affinity Tuning|GPU Power State Management|System Memory Commit Optimization|Background Process Scheduler Override|I/O Request Priority Tuning|Hardware Event Response Optimization' } },
        v1: { n: 15, s: { 'Optimization Presets': 'Multi-mode Preset System (4 Profiles)', 'Hardware & GPU': 'Auto Hardware Profile Detection (CPU / GPU / RAM)|GPU Shader Cache Deep Cleanup|Hardware-Accelerated GPU Scheduling|GPU Timeout Detection Recovery Tuning', Services: 'Background Gaming Services Disable|Telemetry & Diagnostics Services Disable|Game Bar Disable|Temporary File Cleanup', System: 'Network Basic Optimization|High Performance Power Plan|Visual Performance Mode|Filesystem Optimization|Boot Delay Reduction|Prefetch & Cache Tuning|System Memory Service Optimization|Activity History Disable|USB Power Management Optimization' } } } },
      plus: { t: 'ULTIMATEX PLUS', img: 'ultimatex-plus', id: 2, v: {
        'v2.5': { n: 35, s: { 'CPU & Scheduling': 'Game Mode|MMCSS Gaming Profile|Core Parking Cap|System Timer Resolution', 'GPU & Display': 'Hardware-Accelerated GPU Scheduling|DWM / Visual Effects Cleanup|GPU TDR Settings|GPU Driver Latency Tweaks|Game Bar & Xbox DVR Off', Network: 'Nagle Algorithm Off|TCP Stack Tuning|DNS Optimization (Cloudflare)|IPv6 Off|Winsock & Network Cache Reset|NIC Power Management Off', 'Memory & Storage': 'Memory Compression Off|Large Pages|Prefetch / Superfetch Tuning|Pagefile Optimization|NTFS Last Access Time Off|Disk I/O & AHCI Power', 'Power & Boot': 'Ultimate Performance Power Plan|BCD Boot Optimization|USB Selective Suspend Off', 'Windows Services & Cleanup': 'Xbox Services Off|Telemetry & DiagTrack Off|Windows Error Reporting Off|Crash Dump Off|Print Spooler Off|Search Indexer Off|Storage Sense Off|Windows Timeline Off|Startup & App Close Speed|Temp File Cleanup|Scheduled Maintenance Tasks Off' } },
        'v1.5': { n: 29, base: 'v1', s: { 'เพิ่มใหม่ใน v1.5': 'Kernel-Level Memory Pool Optimization|DPC Latency Reduction|Network Stack Deep Tuning|GPU Preemption Control|CPU Cache Line Optimization|System Call Overhead Reduction|Storage Controller Response Tuning' } },
        v1: { n: 22, s: { 'Authentication & Logging': 'Hardware ID Verification System|Usage Activity Logging|Admin Privilege Verification', 'Hardware & GPU': 'Auto Hardware Profile Detection (CPU / GPU / RAM)|GPU Shader Cache Deep Cleanup|GPU Timeout Detection Recovery Tuning', Optimization: 'HPET Timer Management|Multimedia Scheduling Profile (Gaming)|Mouse Input Precision Enhancement|Process Priority Management|Background App Reduction|Fullscreen Exclusive Mode Optimization|Multi-mode Preset System (4 Profiles)', 'Network & Services': 'Network Basic Optimization|Background Gaming Services Disable|Game Bar Disable|High Performance Power Plan|Filesystem Optimization|Boot Delay Reduction|Activity History Disable' } } } },
      shx: { t: 'SHX', img: 'shx-v2-5', id: 7, v: {
        'v2.5': { n: 19, s: { Network: 'DNS via Cloudflare|IPv6 Off|Nagle Algorithm Off (Global & Per Adapter)|Low-Latency TCP Stack|QoS Bandwidth Reservation Removal|Media Player Network Sharing Off|Network Cache Flush', 'CPU & Scheduling': 'Power Throttling Off|Explorer Priority Lowering|Startup Delay Removal', 'Memory & Storage': 'Kernel Kept in RAM (Paging Executive)|NTFS Short Name Creation Off|Disk Write Cache & AHCI Power', FiveM: 'FiveM UI & Browser Cache Wipe', 'Windows Services & Cleanup': 'Memory Dump Off|Windows Timeline & Activity History Off|Remote Desktop & Remote Registry Off|Remote Assistance Off|Fast Shutdown & Hung App Timeout' } },
        v1: { n: 13, s: { 'Network Core': 'DNS Fast Routing Optimization|IPv6 Protocol Management|TCP/IP Packet Latency Reduction|TCP Stack Performance Tuning|Bandwidth Allocation Optimization|DNS & ARP Cache Flush', System: 'Background Update Service Management|CPU Power Throttle Reduction|Remote Access Service Disable|Boot Delay Reduction|Filesystem Short-name Optimization|Disk Write Performance Enhancement|FiveM Browser Cache Cleanup' } } } },
      athenax: { t: 'ATHENAX', img: 'athenax', id: 13, note: 'แอดมินลงให้ และเลือกเปิดค่าตามเครื่อง ลงเสร็จโปรแกรมลบตัวเอง', v: {
        v1: { n: 28, s: { 'ดีเลย์ (Latency)': 'ให้เกมที่เปิดอยู่ได้เวลา CPU ก่อน (Win32PrioritySeparation)|ปิด Network Throttling ของ Multimedia Class Scheduler|ปิด Interrupt Moderation ของการ์ดเน็ต|Timer Resolution มีผลทั้งระบบ (Windows 11 ขึ้นไป)', 'อินพุต (Input)': 'กันโปรแกรมอื่นแย่งหน้าจอระหว่างเล่น|ตั้งขนาดคิวข้อมูลเมาส์และคีย์บอร์ด|ปิด Enhance pointer precision|ปิด USB selective suspend', 'กราฟิก (Graphics)': 'เปิด Hardware-accelerated GPU scheduling|ไม่ให้ Windows ล้าง DirectX Shader Cache อัตโนมัติ|FiveM Fullscreen ใช้รีเฟรชเรตสูงสุดของจอ|เปิด Game Mode และปิดการอัดวิดีโอเบื้องหลัง', 'พลังงาน (Power)': 'CPU Boost แบบ Aggressive|ปิด Core Parking ให้ทุกคอร์พร้อมใช้|ปิด Power Throttling ของ Windows|กำหนดสถานะ CPU ขั้นต่ำ', 'บริการ (Services)': 'ปิดแอปเบื้องหลังของ Windows Store|Telemetry ต่ำสุด และปิดบริการ DiagTrack|ปิดบริการ Windows Search (ค้นหาไฟล์จะช้าลง)|Delivery Optimization ไม่แชร์ P2P', 'อาวุธ X1–X8': 'X1 FURY ให้ FiveM ได้ CPU ก่อนโปรแกรมอื่น|X2 REACH ปิดการประหยัดไฟช่อง PCIe|X3 IMPACT ความเร็วเมาส์ Windows 6/11 (1:1)|X4 DUEL ลดความสำคัญแอปเบื้องหลัง|X5 CROWN ล้าง Standby memory คืน RAM|X6 HUNT ให้ FiveM ใช้การ์ดจอแบบ High performance|X7 WRECK NVIDIA Low Latency และ Power สูงสุด|X8 LOCK ให้ FiveM อ่านเขียนไฟล์ก่อนโปรแกรมอื่น' } } } },
      net: { t: 'INTERNET X', img: 'internet-x', id: 12, v: { v1: { n: 1, s: { Network: 'ปรับ UDP เฉพาะ FiveM เลือกได้ 3 ระดับ' } } } },
      stdx: { t: 'STDX', img: '', id: 0, v: { v1: { n: 20, s: { 'GPU & Visual': 'Hardware-Accelerated GPU Scheduling|GPU Timeout Detection Recovery Tuning|Game Bar & Recording Services Disable|Fullscreen Exclusive Mode Optimization|Visual Performance Mode|DirectX Cache Optimization', 'CPU & Power': 'CPU Thread Scheduling Optimization|Core Activity Management|System Timer Resolution Enhancement|Multimedia Scheduling Profile (Gaming)|High Performance Power Plan', Memory: 'Prefetch & Cache Optimization|System Memory Service Optimization|Activity History Disable', 'System & UI': 'Raw Mouse Input Enhancement|USB Power Management Optimization|Boot Delay Reduction|Temporary File Cleanup|Filesystem Optimization|Background System Notifications Disable' } } } },
    },
  },

  // คู่มือ: [หัวข้อ, HTML]  โค้ดใน <pre> ต้องตรงกับต้นฉบับทุกตัว
  guide: { t: 'คู่มือ INSIDEXPLAYBOOK', d: 'ข้อควรรู้ก่อนติดตั้งและวิธีใช้งาน อ่านให้ครบก่อนตัดสินใจ', s: [
    ['INSIDEXPLAYBOOK คืออะไร', `<p>ไม่ใช่ Windows เถื่อน และไม่ใช่ Windows ที่โหลดมาแล้วใช้เลย เป็น<b>ชุดปรับแต่ง (playbook)</b> ที่รันทับ Windows แท้ของคุณผ่านโปรแกรม AME Wizard ตัว Windows ยังเป็นของ Microsoft เหมือนเดิม</p>`],
    ['ก่อนติดตั้ง', `<p class="warn">ลงทับ Windows ปกติได้ แต่ลงทับ AtlasOS, ReviOS หรือ playbook อื่นไม่ได้ ถ้าฝืนลง ระบบมีโอกาสสูงที่จะบูตไม่ขึ้น ต้องล้างเครื่องลง Windows ใหม่ก่อน ยกเว้น KernelOS ที่ทีมงาน INSIDEX ลงคู่ให้เอง</p>
<table><tr><th>Windows</th><th>Build</th></tr><tr><td>10 21H2 / 22H2</td><td>19044 / 19045</td></tr><tr><td>11 21H2 – 25H2</td><td>22000 / 22621 / 22631 / 26100 / 26120 / 26200</td></tr></table>
<p>เช็กเวอร์ชัน: กด <code>Win + R</code> แล้วพิมพ์ <code>winver</code></p>
<ul><li>ต่อ internet ได้</li><li>ถอน antivirus ตัวอื่นออกให้หมด (Malwarebytes, Avast, Kaspersky, 360 ฯลฯ)</li><li>พื้นที่ว่างในไดรฟ์ C: อย่างน้อย 20 GB</li><li>สำรองไฟล์สำคัญไว้ก่อน</li><li>โน้ตบุ๊กต้องเสียบสายชาร์จ</li></ul>`],
    ['ระหว่างติดตั้ง', `<ul><li>ใช้เวลาประมาณ 15 นาที</li><li>AME Wizard จะขอให้ปิด Windows Defender ชั่วคราว ต้องยอมจึงจะรันต่อได้ เปิดกลับได้หลังติดตั้งเสร็จ</li><li>ห้ามปิดเครื่องหรือปิดโปรแกรมกลางคัน</li><li>เครื่องจะ restart เมื่อเสร็จ</li></ul>`],
    ['สิ่งที่เปลี่ยนไป', `<h4>ถูกลบออก</h4><p>Xbox App, Cortana, OneDrive, Bing Weather / News, Skype, Teams, Solitaire, Maps, 3D Viewer</p>
<h4>ถูกปิด</h4><ul><li>Telemetry และการส่งข้อมูลกลับ Microsoft</li><li>Location Services</li><li>Xbox Game Bar และการอัดวิดีโอในเกม เปิดกลับได้</li><li>Core Isolation / Memory Integrity ทำให้ WSL, Docker, Windows Sandbox ใช้ไม่ได้</li><li>Hibernation (Sleep ยังใช้ได้ปกติ)</li><li>Mouse acceleration</li></ul>
<h4>ถูกเปลี่ยน</h4><ul><li>Power plan เป็น INSIDEX TURBO MODE V1.0</li><li>Page file ให้ Windows จัดการเอง</li><li>ธีมเป็น Dark mode และ wallpaper INSIDEX</li></ul>`],
    ['Windows Defender', `<p>เราไม่ได้ลบ Defender เครื่องยังมี antivirus ใช้งานได้เหมือนเดิม แค่ยกเว้นโฟลเดอร์เกมไม่ให้สแกนระหว่างเล่น ได้แก่ FiveM, CitizenFX, GTA V ทุกไดรฟ์, Rockstar Games Launcher และ INSIDEX Tool</p>
<p class="warn">โฟลเดอร์เกมที่ยกเว้นไว้จะไม่ถูกสแกน อย่าโหลด mod หรือ script จากแหล่งที่ไม่น่าเชื่อถือมาวางในนั้น</p><p>เช็กสถานะได้ที่ Settings → Privacy &amp; security → Windows Security</p>`],
    ['Windows Update', `<ul><li><b>Windows Pro:</b> แจ้งก่อนโหลดอัปเดต กดลงเองเมื่อพร้อม</li><li><b>Windows Home:</b> ยังอัปเดตเอง แต่ไม่รีสตาร์ทเองช่วง 10:00–04:00</li></ul><p>อัปเดตบางตัวอาจ reset ค่าที่ปรับไว้ ถ้ารู้สึกช้าลง เปิด INSIDEX Toolbox → ปรับแต่ง แล้วเปิดสวิตช์ที่ถูกปิดไปกลับ</p>`],
    ['Game Bar และการอัดคลิปเกม', `<p>Game Bar และ Game DVR ถูกปิดไว้ เพราะอัดวิดีโออยู่เบื้องหลังตลอดเวลา ทำให้ FPS ตก กด Win + G จึงไม่ขึ้น</p>
<table><tr><th>วิธีอัดคลิป</th><th>ผลต่อ FPS</th></tr><tr><td>NVIDIA App / ShadowPlay</td><td>เกือบไม่มีผล แนะนำ</td></tr><tr><td>AMD Adrenalin</td><td>เกือบไม่มีผล แนะนำ</td></tr><tr><td>OBS Studio</td><td>น้อย ตั้งค่าได้ละเอียด</td></tr><tr><td>เปิด Game Bar กลับ</td><td>FPS ตกกลับมาเหมือนเดิม</td></tr></table>
<p>ถ้าจะเปิดกลับ: Settings → Gaming → Xbox Game Bar → เปิด แล้วไปที่ Gaming → Captures → เปิด "Record what happened"</p>`],
    ['Core Isolation, Valorant และ FACEIT', `<p>ถูกปิดเพื่อลดภาระ CPU โปรแกรมพวกนี้จึงใช้ไม่ได้: WSL, Docker Desktop, Windows Sandbox, VMware / VirtualBox บางโหมด และ emulator บางตัว เปิดกลับใน PowerShell as Administrator แล้ว restart:</p>
<pre>bcdedit /set hypervisorlaunchtype auto</pre>
<h4>เล่น Valorant หรือ FACEIT</h4><p>แจ้งแอดมินก่อนติดตั้ง และต้องเปิด Secure Boot, TPM 2.0 กับ Virtualization ใน BIOS ตัวกันโกงบังคับ Memory Integrity กับบางบัญชี ถ้าเกมไม่ขอ ไม่ต้องเปิด ถ้าขอ ให้รันครบทุกบรรทัดแล้ว restart:</p>
<pre>manage-bde -protectors -disable C: -RebootCount 1
bcdedit /set hypervisorlaunchtype auto
reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\DeviceGuard" /v EnableVirtualizationBasedSecurity /t REG_DWORD /d 1 /f
reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\DeviceGuard\\Scenarios\\HypervisorEnforcedCodeIntegrity" /v Enabled /t REG_DWORD /d 1 /f</pre>
<p>บรรทัดแรกพัก BitLocker ไว้ 1 รอบรีสตาร์ท ถ้าเครื่องไม่ได้ใช้ BitLocker จะขึ้น error ข้ามได้เลย เช็กผลที่ Windows Security → Device security → Core isolation → Memory integrity ต้องเป็น On เปิดแล้ว FPS อาจลดลงบ้าง และอัปเดต PLAYBOOK แล้วอาจต้องทำซ้ำ</p>`],
    ['INSIDEX Toolbox', `<p>อยู่บน Desktop เปิดครั้งแรกใส่ license key แล้วกด Login ครั้งเดียวพอ key ผูกกับเครื่องนี้เท่านั้น ถ้าเปลี่ยนคอมหรือลง Windows ใหม่ ต้องติดต่อร้านเพื่อ reset</p>
<table><tr><th>หน้า</th><th>ใช้ทำอะไร</th></tr><tr><td>เครื่องนี้</td><td>ดู CPU / RAM / Disk แบบ real-time</td></tr><tr><td>ปรับแต่ง</td><td>เปิด-ปิดการปรับแต่ง printer และสลับโหมด Gaming / Normal</td></tr><tr><td>ล้างไฟล์</td><td>ล้างไฟล์ชั่วคราว แคช และถังขยะ</td></tr><tr><td>FiveM</td><td>Boost โปรเซส FiveM, หยุดแอปเบื้องหลัง, ล้าง DNS และรีเซ็ต Winsock</td></tr><tr><td>ติดตั้ง</td><td>เปิดหน้าดาวน์โหลดทางการของโปรแกรมที่ใช้บ่อย</td></tr><tr><td>เครื่องมือ</td><td>เปิด Task Manager, Device Manager, Performance Options</td></tr><tr><td>License</td><td>ดูคีย์และเครื่องที่คีย์ผูกอยู่</td></tr></table>`],
    ['เมนูคลิกขวา 16 คำสั่ง', `<p>คลิกขวาที่พื้นที่ว่างบน Desktop → INSIDEX</p>
<table><tr><th>เมนู</th><th>ใช้ตอนไหน</th></tr><tr><td>INSIDEX TURBO MODE</td><td>ก่อนเล่นเกม</td></tr><tr><td>Balanced Power</td><td>ตอนไม่เล่นเกม ประหยัดไฟ</td></tr><tr><td>Launch FiveM</td><td>เปิดเกมเร็ว ๆ</td></tr><tr><td>Close FiveM (force)</td><td>FiveM ค้าง ปิดไม่ลง</td></tr><tr><td>Clear FiveM Cache</td><td>FiveM มีปัญหาหรือโหลดช้า</td></tr><tr><td>Open FiveM Folder</td><td>เปิดโฟลเดอร์ FiveM</td></tr><tr><td>Apply Game Settings Now</td><td>ลงเกมใหม่แล้วอยากให้ปรับค่าเกมทันที</td></tr><tr><td>Clear RAM</td><td>เครื่องอืด RAM เต็ม</td></tr><tr><td>Clear Temp Files</td><td>คืนพื้นที่ดิสก์</td></tr><tr><td>Flush DNS</td><td>เข้าเซิร์ฟไม่ได้หรือเน็ตมีปัญหา</td></tr><tr><td>Open INSIDEX Toolbox</td><td>เปิดโปรแกรม</td></tr><tr><td>Task Manager</td><td>ดู process</td></tr><tr><td>Startup Apps</td><td>ปิดโปรแกรมที่เปิดพร้อมเครื่อง</td></tr><tr><td>Display Settings</td><td>ตั้งค่าจอ</td></tr><tr><td>Graphics Settings</td><td>ตั้งค่ากราฟิกของ Windows</td></tr><tr><td>Restart Explorer</td><td>taskbar ค้างหรือไอคอนหาย</td></tr></table>`],
    ['FiveM Error 506 / 183 / 133', `<p>ไม่ได้เกิดจาก INSIDEXPLAYBOOK เป็นปัญหาฝั่ง Rockstar Games Launcher หลัง Social Club อัปเดตตัวเองแล้วบันทึกข้อมูลลงเครื่องผิดพลาด</p>
<table><tr><th>Error</th><th>ความหมาย</th></tr><tr><td>506</td><td>FiveM หา Launcher เจอ แต่เชื่อมต่อไม่ได้</td></tr><tr><td>183</td><td>Launcher กับ FiveM รันคนละระดับสิทธิ์</td></tr><tr><td>133</td><td>Launcher ต่อ server ของ Rockstar ไม่ได้</td></tr></table>
<h4>1. ห้ามเปิดอะไรด้วย Run as administrator</h4><p>เช็กว่ามีค่าค้างอยู่ไหม (PowerShell as Administrator):</p>
<pre>foreach ($k in @('HKCU:\\Software\\Microsoft\\Windows NT\\CurrentVersion\\AppCompatFlags\\Layers','HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\AppCompatFlags\\Layers')) { if (Test-Path $k) { $p = Get-ItemProperty $k; (Get-Item $k).Property | ForEach-Object { "{0}  =  {1}" -f $_, $p.$_ } } }</pre>
<p>ถ้าเจอบรรทัดที่มีคำว่า <code>RUNASADMIN</code> คู่กับไฟล์ของ Rockstar หรือ Steam ให้ลบทิ้ง เช่น:</p>
<pre>Remove-ItemProperty -Path 'HKCU:\\Software\\Microsoft\\Windows NT\\CurrentVersion\\AppCompatFlags\\Layers' -Name 'C:\\Program Files\\Rockstar Games\\Launcher\\LauncherPatcher.exe' -Force</pre>
<p class="warn">ห้ามลบบรรทัดที่เป็นชื่อไฟล์เปล่า ๆ ได้แก่ GTA5.exe, FiveM.exe, FiveM_GTAProcess.exe, CitizenFX.exe ที่มีค่า DISABLEDXMAXIMIZEDWINDOWEDMODE เพราะช่วยเรื่อง FPS</p>
<h4>2. ล้างแคช ROS ของ FiveM</h4>
<pre>Stop-Process -Name FiveM,FiveM_GTAProcess,CitizenFX,GTA5,Launcher,LauncherPatcher,RockstarService,SocialClubHelper,RockstarSteamHelper -Force -ErrorAction SilentlyContinue; Get-ChildItem "$env:LOCALAPPDATA\\FiveM\\FiveM.app\\data\\game-storage" -Filter "ros_launcher*" -Directory -ErrorAction SilentlyContinue | Remove-Item -Recurse -Force</pre>
<h4>3. ล้างการตั้งค่าของ Launcher</h4><p>ต้องล็อกอิน Launcher ใหม่ ไม่กระทบเซฟเกม</p>
<pre>Remove-Item "$env:LOCALAPPDATA\\Rockstar Games\\Launcher" -Recurse -Force -ErrorAction SilentlyContinue</pre>
<h4>4. เปิดตามลำดับ</h4><p>Steam → Rockstar Games Launcher (ล็อกอินให้ติด) → FiveM</p>
<h4>ถ้ายังไม่หาย เช็กชื่อผู้ใช้ Windows</h4><p>ชื่อผู้ใช้ภาษาไทยทำให้ Rockstar Launcher พังได้ ทดสอบโดยไปที่ Settings → Accounts → Other users → Add account ตั้งชื่อภาษาอังกฤษ เปลี่ยนสิทธิ์เป็น Administrator แล้ว log in เข้า account ใหม่ ถ้าเล่นได้ แปลว่าเป็นเพราะชื่อผู้ใช้</p>
<h4>สิ่งที่ INSIDEXPLAYBOOK ไม่ได้ทำ</h4><p>ไม่ได้ปิด Windows Firewall ไม่ได้เปลี่ยน DNS ไม่ได้บล็อกโดเมนของ Rockstar และไม่ได้ปิด service ของ Rockstar หรือ Steam</p>`],
    ['FiveM ROS ID verification failed', `<p>FiveM ตรวจสิทธิ์ GTA V ของบัญชี Rockstar ที่ล็อกอินอยู่ไม่ผ่าน สาเหตุหนึ่งคือมีมากกว่าหนึ่งบัญชีแล้วล็อกอินผิดตัว ยังไม่ต้องลงเกมหรือ Windows ใหม่</p>
<h4>1. ดูบัญชีที่ FiveM ใช้</h4><p>ปิด FiveM, GTA V และ Rockstar Launcher ให้หมด เปิด FiveM ให้ขึ้น error แล้ววางคำสั่งนี้ใน PowerShell แบบปกติ คำสั่งแค่อ่านข้อมูล</p>
<pre>$d = [Environment]::GetFolderPath('MyDocuments')
(Select-String "$d\\Rockstar Games\\Launcher\\launcher.log" -Pattern 'Gamer:').Line</pre>
<p>ดูบรรทัดล่างสุด จดชื่อหลัง <code>Gamer</code> และตัวเลขหลัง <code>handle=SC</code></p>
<h4>2. ดูบัญชีที่ GTA V ใช้</h4><p>ปิดทั้งสามโปรแกรมอีกครั้ง เปิด GTA V จากร้านที่ซื้อ เข้าโหมดเนื้อเรื่อง ออกจากเกม แล้ววางคำสั่งเดิม</p>
<table><tr><th>ผลที่ได้</th><th>ทำต่อ</th></tr><tr><td>ตัวเลขไม่ตรงกัน</td><td>เปลี่ยนไปใช้บัญชีที่ GTA V ใช้</td></tr><tr><td>ตัวเลขตรงกัน</td><td>ถ้ามีบัญชีอื่นที่ใช้ตอนซื้อเกม ให้ใช้บัญชีนั้น ถ้าไม่มี ทำต่อด้วยบัญชีเดิม</td></tr><tr><td>ไม่มีข้อมูล</td><td>ถ่ายรูปหน้าจอส่งมาที่ Discord ร้าน</td></tr></table>
<h4>3. ล็อกอินบัญชีที่ถูกต้อง</h4><p>เปิด Rockstar Games Launcher → รูปโปรไฟล์ → Sign Out แล้วล็อกอินใหม่ จากนั้นทดสอบเข้า GTA V โหมดเนื้อเรื่อง</p>
<p class="warn">ถ้าขึ้นชื่ออื่น หรือให้ผูกบัญชี (Link) อย่าเพิ่งกดยืนยัน เพราะอาจแก้กลับยาก ให้ถ่ายรูปส่งมาที่ร้านก่อน</p>
<h4>4. ล้างข้อมูลยืนยันตัวตนเก่า</h4><p>ปิด GTA V และ Launcher ให้หมด แล้ววางคำสั่งนี้ใน PowerShell แบบปกติ ไม่ลบเซฟเกม แต่อาจต้องล็อกอินใหม่</p>
<pre>Remove-Item "$env:LOCALAPPDATA\\DigitalEntitlements" -Recurse -Force -ea 0
Remove-Item "$env:APPDATA\\CitizenFX\\ros_id.dat" -Force -ea 0</pre>
<h4>5. เปิด FiveM</h4><p>เปิดร้านที่ซื้อเกมและ Rockstar Launcher ค้างไว้ ปิด VPN แล้วเปิด FiveM ถ้ายังไม่หาย ส่งรูปผลคำสั่งทั้งสองรอบมาที่ร้านโดยตรง อย่าโพสต์ในที่สาธารณะ และไม่ต้องส่งรหัสผ่าน</p>`],
    ['ปัญหาที่พบบ่อย', `<table><tr><th>อาการ</th><th>วิธีแก้</th></tr><tr><td>ปริ้นงานไม่ได้</td><td>Toolbox → ปรับแต่ง → เปิด Printer Services</td></tr><tr><td>ลงโปรแกรมแล้วโดนเตือน</td><td>กด More info → Run anyway ถ้ามั่นใจแหล่งที่มา</td></tr><tr><td>Taskbar ค้าง ไอคอนหาย</td><td>คลิกขวา → INSIDEX → Restart Explorer</td></tr><tr><td>FiveM เข้าไม่ได้</td><td>INSIDEX → Clear FiveM Cache แล้ว Flush DNS</td></tr><tr><td>FiveM ค้าง ปิดไม่ลง</td><td>INSIDEX → Close FiveM (force)</td></tr><tr><td>Rockstar Launcher ค้าง FiveM ไม่เปิด</td><td>ปิด Controlled Folder Access: Windows Security → Virus &amp; threat protection → Ransomware protection</td></tr><tr><td>Toolbox ขอ key ใหม่</td><td>ติดต่อร้าน อาจเป็นเพราะเปลี่ยน hardware</td></tr><tr><td>เครื่องอืดหลังผ่านไปนาน</td><td>Toolbox → ล้างไฟล์ → สแกนแล้วลบ</td></tr><tr><td>อยากได้อนิเมชันกลับมา</td><td>Settings → System → About → Advanced system settings → Performance</td></tr></table><p>แจ้งปัญหาที่ Discord ร้าน พร้อมบอกอาการ, Windows build และ screenshot ถ้ามี</p>`],
  ] },
};

// นโยบายและข้อตกลง คัดลอกจาก insidex.online ทุกข้อ
PAGES.policy = { t: 'นโยบายและข้อตกลงการใช้งาน', d: 'อัปเดตล่าสุด มกราคม 2027', s: [
 [
  "การซื้อและชำระเงิน",
  [
   "สินค้าทุกประเภทเป็น สินค้าดิจิทัล (Digital Product) ส่งมอบผ่าน License Key ทาง Discord",
   "ราคาสินค้าแสดงเป็นสกุลเงินบาท (฿) และอาจเปลี่ยนแปลงได้โดยไม่แจ้งล่วง⁠หน้า",
   "การชำระเงินผ่านช่องทางที่ร้านกำหนดเท่านั้น และต้องแจ้งสลิปยืนยันทุกครั้ง",
   "กรุณาติดต่อผ่าน Discord Server อย่างเป็นทางการ: discord.gg/7thT8xaRpw"
  ]
 ],
 [
  "นโยบายการคืนเงิน",
  [
   "ไม่รับคืนเงินทุกกรณี เนื่องจากเมื่อชำระเงินสำเร็จ ระบบจะแสดง License Key ให้ลูกค้าทันที ถือว่าสินค้าได้ส่งมอบแล้ว",
   "หากสินค้ามีปัญหาจากทางร้าน ทีมงานจะดำเนินการแก้ไขหรือชดเชยตามที่เห็นสมควร",
   "ปัญหาจากความเข้ากันไม่ได้ของฮาร์ดแวร์หรือการตั้งค่าของลูกค้าไม่ถือเป็นข้อบกพร่องของสินค้า"
  ]
 ],
 [
  "ใบอนุญาตและสิทธิ์การใช้⁠งาน",
  [
   "License Key 1 key ต่อ 1 เครื่องเท่านั้น ผูกกับ HWID (Hardware ID) ของเครื่องที่ใช้",
   "ห้ามแบ่งปัน, ขายต่อ, หรือโอน License Key ให้ผู้อื่นโดยเด็ด⁠ขาด",
   "การเปลี่ยนเครื่องใหม่ อาจมีค่าธรรมเนียม HWID Reset ตามนโยบายของแต่ละผลิตภัณฑ์",
   "ห้าม Reverse Engineer, Decompile หรือดัดแปลงสินค้าในทุกรูปแบบ",
   "ห้ามนำสินค้าไปสร้างผลิตภัณฑ์อื่น, คัดลอก หรือเผยแพร่โดยไม่ได้รับอนุญาต"
  ]
 ],
 [
  "ข้อห้ามการใช้⁠งาน",
  [
   "ห้ามใช้สินค้าเพื่อวัตถุประสงค์ที่ผิดกฎหมายหรือผิดข้อ⁠ตกลงของผู้ให้บริการเกม",
   "ห้ามใช้สินค้าในสภาพแวดล้อม Anti-Cheat ระดับ Kernel ที่ไม่รองรับ",
   "ผลลัพธ์อาจแตกต่างกันตามสเปคเครื่องและการตั้งค่าเริ่มต้นของแต่ละระบบ"
  ]
 ],
 [
  "การสนับสนุน (Support)",
  [
   "Support ให้บริการผ่าน Discord Server เท่านั้น ไม่รับผ่านช่องทางอื่น",
   "เวลาตอบกลับโดยประมาณ 1–24 ชั่วโมง ขึ้นอยู่กับช่วงเวลา",
   "กรุณาแจ้งปัญหาพร้อมหลักฐาน (สกรีนช็อต/วิดีโอ) เพื่อการแก้ไขที่รวดเร็ว",
   "ฟีเจอร์อัปเดตฟรีตลอดอายุการใช้⁠งานสำหรับผลิตภัณฑ์ที่ระบุ"
  ]
 ],
 [
  "ข้อมูลการเข้าชมเว็บ",
  [
   "เว็บนับจำนวนคนเข้าชม หน้าและสินค้าที่เปิดดู ด้วยเลขสุ่มของเบราว์เซอร์ ไม่ผูกกับชื่อหรือบัญชี และไม่เก็บ IP ไว้กับข้อมูลนี้",
   "ข้อมูลนี้ใช้ดูภาพรวมของร้านเท่านั้น และลบเมื่อเก่ากว่า 180 วัน"
  ]
 ],
 [
  "ข้อจำกัดความรับผิดชอบ",
  [
   "ร้าน INSIDEX ไม่รับผิดชอบต่อความเสียหายใด ๆ ที่อาจเกิดจากการใช้⁠งานสินค้า",
   "ผู้ใช้ยอมรับความเสี่ยงในการใช้⁠งานด้วยตนเอง",
   "ร้านไม่รับประกันว่าสินค้าจะทำงานได้กับทุกระบบหรือทุกเวอร์ชันของ Windows",
   "ร้านสงวนสิทธิ์ในการระงับ License โดยไม่แจ้งล่วง⁠หน้า หากตรวจพบการละเมิดข้อ⁠ตกลง"
  ]
 ],
 [
  "การเปลี่ยนแปลงข้อ⁠ตกลง",
  [
   "ร้าน INSIDEX สงวนสิทธิ์ในการแก้ไขหรือเปลี่ยนแปลงข้อ⁠ตกลงนี้ได้ทุกเมื่อ การใช้⁠งานสินค้าต่อไปหลังจากมีการเปลี่ยนแปลงถือว่ายอมรับข้อ⁠ตกลงฉบับใหม่"
  ]
 ]
] };
