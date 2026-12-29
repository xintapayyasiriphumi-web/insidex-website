/* ══════════════════════════════════════════════════
   INSIDEX — Discord live widget (public widget.json API)
══════════════════════════════════════════════════ */

(() => {
  const GUILD_ID = '1400021255528382526';
  const list = $('#discMembersList');
  const onlineEl = $('#discWidgetOnline');
  const box = $('#discWidget');
  if (!list) return;

  const statusClass = s => (s === 'idle' || s === 'dnd') ? s : 'online';

  const ROWS = 6;
  const OURS = /fivem|gta|grand theft|valorant|counter-strike/i;

  // A few people, not the whole list: names with real letters, those in a game first
  // (the games the shop tunes for ahead of the rest)
  function pick(all) {
    const named = all.filter(m => /[\p{L}\p{N}]{2}/u.test(m.username || ''));
    const pool = named.length ? named : all;
    const rank = m => (OURS.test(m.game?.name || '') ? 0 : m.game?.name ? 1 : 2);
    return [...pool].sort((a, b) => rank(a) - rank(b)).slice(0, ROWS);
  }

  function memberHtml(m) {
    const initials = esc((m.username || '??').slice(0, 2).toUpperCase());
    const avatar = m.avatar_url ? `<img src="${esc(m.avatar_url)}" alt="" loading="lazy">` : '';
    return `
      <li>
        <span class="dw-avatar">
          <span class="dw-initials">${initials}</span>${avatar}
          <span class="dw-status ${statusClass(m.status)}"></span>
        </span>
        <b>${esc(m.username)}</b>${m.game?.name ? `<span class="bl-online-game">${esc(m.game.name)}</span>` : ''}
      </li>`;
  }

  // Broken avatar → fall back to the initials underneath
  list.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.remove(); }, true);

  // A page opened in a background tab skipped the first load and showed "Connecting..."
  // until the next minute's poll; a hung request showed it forever. Now: a 10 s timeout,
  // and a load as soon as the tab is shown if the last one is older than the poll interval.
  const POLL = 60000;
  let loadedAt = 0;

  // state: 'loading' | 'ok' | 'error' — the text is drawn from it in the page language,
  // and drawn again when the visitor switches language (ix:lang from js/i18n.js)
  let state = 'loading';
  let online = 0;
  let hasMembers = false;

  // No answer or nobody listed: the list goes away and the copy and button stand alone
  function renderText() {
    box.hidden = state === 'error' || (state === 'ok' && !hasMembers);
    onlineEl.textContent = state === 'ok' ? tr('dw.online', { n: online.toLocaleString() }) : tr('dw.loading');
  }

  async function load() {
    if (document.hidden) return;
    loadedAt = Date.now();
    try {
      const signal = typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(10000) : undefined;
      const res = await fetch(`https://discord.com/api/guilds/${GUILD_ID}/widget.json`, { signal, cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const members = data.members || [];
      online = data.presence_count || members.length || 0;
      hasMembers = members.length > 0;
      state = 'ok';
      if (hasMembers) list.innerHTML = pick(members).map(memberHtml).join('');
    } catch {
      if (state !== 'ok') state = 'error';   // a missed poll keeps the last list
    }
    renderText();
  }

  // Total members: widget.json has no member count, but the server's permanent invite does
  // (approximate_member_count, refreshed by Discord about every 5 min, CORS-open).
  // Every [data-disc-members] shows it; the last good value is kept for the next visit,
  // and if Discord does not answer the number already on the page stays.
  // Both calls skip the browser cache: Discord caches 5 min and echoes the caller's origin
  // without Vary: Origin, so a reply cached on www.insidex.online is refused on insidex.online.
  const INVITE = '7thT8xaRpw';
  const MEMBERS_POLL = 300000;
  let members = Number(store.get('ix_disc_members')) || 0;
  let membersAt = 0;

  function renderMembers() {
    if (members > 0) $$('[data-disc-members]').forEach(el => { el.textContent = members.toLocaleString(); });
  }

  async function loadMembers() {
    if (document.hidden) return;
    membersAt = Date.now();
    try {
      const signal = typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(10000) : undefined;
      const res = await fetch(`https://discord.com/api/v10/invites/${INVITE}?with_counts=true`, { signal, cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const n = data.guild?.id === GUILD_ID ? data.approximate_member_count : 0;
      if (n > 0) {
        members = n;
        store.set('ix_disc_members', String(n));
      }
    } catch { /* keep the last number */ }
    renderMembers();
  }

  renderText();
  renderMembers();
  document.addEventListener('ix:lang', () => { renderText(); renderMembers(); });

  load();
  loadMembers();
  setInterval(load, POLL);
  setInterval(loadMembers, MEMBERS_POLL);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    if (Date.now() - loadedAt >= POLL) load();
    if (Date.now() - membersAt >= MEMBERS_POLL) loadMembers();
  });
})();
