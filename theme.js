try { if (localStorage.getItem('theme') === 'light') document.documentElement.className = 'light'; } catch {}
// ภาษา: ที่เคยเลือกไว้ (ช่องเดียวกับเว็บเดิม) ไม่งั้นเครื่องภาษาเวียดนามขึ้นเวียดนาม ที่เหลือขึ้นไทย
{ let l = ''; try { l = localStorage.getItem('ix_lang'); } catch {}
  if (!['th', 'en', 'vi'].includes(l)) l = /^vi\b/i.test(navigator.language) ? 'vi' : 'th';
  document.documentElement.lang = l; if (l !== 'th') document.documentElement.classList.add('tr'); }
