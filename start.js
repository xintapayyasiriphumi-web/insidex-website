// โหลดสคริปต์ตามลำดับ ภาษาอื่นนอกจากไทยโหลดคำแปลเพิ่มจาก lang/ (ตั้งภาษาไว้ใน theme.js)
{
  const root = document.documentElement, files = document.currentScript.dataset.files.split(' ');
  if (root.lang !== 'th') { files.splice(1, 0, `lang/${root.lang}.js`, 'lang/translate.js'); setTimeout(() => root.classList.remove('tr'), 4000); }
  files.forEach((f, i) => { const s = document.createElement('script'); s.src = f; s.async = false; if (i === files.length - 1) s.onload = s.onerror = () => root.classList.remove('tr'); document.body.append(s); });
}
