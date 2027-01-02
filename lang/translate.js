// แปลหน้าเว็บจากไทยตามคู่คำใน lang/<ภาษา>.js  โค้ดส่วนอื่นเขียนเป็นไทยอย่างเดียว หน้าภาษาไทยไม่โหลดไฟล์นี้
{
const D = window.IX_LANG || {}, thai = /[ก-ฺเ-๙]/, norm = s => s.replace(/\u2060/g, '').replace(/\s+/g, ' ').trim();
const rules = Object.entries(D).filter(([k]) => k.includes('{')).map(([k, v]) => [new RegExp('^' + k.split(/\{\w\}/).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)') + '$'), k.match(/\{\w\}/g), v]);
const find = s => {
  if (!thai.test(s)) return s;
  if (Object.hasOwn(D, s)) return D[s];
  if (s.includes('· ')) return s.split('· ').map(x => x.trim() ? find(x.trim()) : '').join(' · ').trimStart();
  for (const [re, keys, v] of rules) { const m = re.exec(s); if (m) return keys.reduce((t, k, i) => t.replace(k, () => find(m[i + 1])), v); }
  return s;
};
const tr = s => thai.test(s) ? s.match(/^\s*/)[0] + find(norm(s)) + s.match(/\s*$/)[0] : s;
window.IX_T = tr;
// ข้อมูลร้านแปลก่อนวาดหน้า เพื่อให้ค้นหาเป็นภาษานั้นได้
SHOP.reviews.forEach(r => { r.by += ' · ' + tr('แปลจากภาษาไทย'); });
const deep = o => { for (const k in o) if (typeof o[k] === 'string') o[k] = tr(o[k]); else if (o[k] && typeof o[k] === 'object') deep(o[k]); };
deep(SHOP);
// ข้อความที่เหลือแปลตอนขึ้นหน้า ก่อนเบราว์เซอร์วาดภาพ ไม่แตะโค้ดและคีย์
const attrs = ['aria-label', 'alt', 'placeholder', 'title'], skip = 'script,style,pre,code';
const text = n => { if (!thai.test(n.data) || n.parentElement?.closest(skip)) return; const t = tr(n.data); if (t !== n.data) n.data = t; };
const attr = e => { for (const a of attrs) { const v = e.getAttribute(a); if (v && thai.test(v)) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } };
const walk = n => { if (n.nodeType === 3) return text(n); if (n.nodeType !== 1) return; attr(n); n.querySelectorAll('[aria-label],[alt],[placeholder],[title]').forEach(attr);
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); while (w.nextNode()) text(w.currentNode); };
walk(document.documentElement);
new MutationObserver(l => { for (const m of l) m.type === 'childList' ? m.addedNodes.forEach(walk) : m.type === 'attributes' ? attr(m.target) : text(m.target); }).observe(document, { subtree: true, childList: true, characterData: true, attributeFilter: attrs });
}
