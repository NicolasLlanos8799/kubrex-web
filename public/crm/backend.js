/* Kubrex CRM · conexión con el sitio (Neon). Ofrece a la pantalla la interfaz de datos, usuario y archivos. */
(function () {
  'use strict';
  const EVERY = 15000;
  let state = null, resolveReady;
  const ready = new Promise(r => (resolveReady = r));
  const listeners = new Set();

  async function api(url, options = {}) {
    const r = await fetch(url, { ...options, headers: { 'x-crm': '1', ...options.headers }, cache: 'no-store' });
    if (r.status === 401) { location.href = '/login'; return new Promise(() => {}); }
    const body = r.status === 204 ? {} : await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(body.code || String(r.status)), { code: body.code || String(r.status) });
    return body;
  }

  // Avisa sólo a quien mira algo que cambió.
  function emit(l) {
    const docs = state.data[l.collection].filter(d => !l.id || d.id === l.id);
    const json = JSON.stringify(docs);
    if (json === l.last) return;
    l.last = json;
    const wrap = d => ({ id: d.id, exists: true, data: () => structuredClone(d.data), metadata: { fromCache: false } });
    l.next(l.id ? (docs[0] ? wrap(docs[0]) : { exists: false, data: () => undefined }) : { docs: docs.map(wrap), metadata: { fromCache: false } });
  }

  let loading = null, again = false;
  function refresh() {
    if (loading) { again = true; return loading; }
    loading = (async () => {
      do { again = false; state = await api('/api/crm'); listeners.forEach(emit); } while (again);
    })().finally(() => (loading = null));
    return loading;
  }

  function listen(collection, id, next, error) {
    const l = { collection, id, next };
    listeners.add(l);
    ready.then(() => emit(l)).catch(error);
    return () => listeners.delete(l);
  }

  async function change(op, collection, id, data) {
    await api('/api/crm', { method: 'POST', body: JSON.stringify({ op, collection, id, data }) });
    await refresh().catch(() => {});
  }
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(10)), b => b.toString(16).padStart(2, '0')).join('');
  const doc = (collection, id) => ({
    id,
    set: data => change('set', collection, id, data),
    update: data => change('update', collection, id, data),
    delete: () => change('delete', collection, id),
    onSnapshot: (next, error) => listen(collection, id, next, error)
  });
  const db = {
    doc: path => doc(...path.split('/')),
    collection: name => ({ doc: id => doc(name, id || newId()), onSnapshot: (next, error) => listen(name, null, next, error) })
  };

  const user = {
    id: async () => state.me.id,
    canEdit: async () => state.me.admin,
    can: async () => true,
    me: async () => state.me,
    profiles: async ids => Object.fromEntries(ids.map(id => [id, { name: state.profiles[id]?.name || '' }])),
    search: async q => {
      q = String(q || '').toLowerCase().trim();
      return q ? Object.entries(state.profiles).filter(([, p]) => p.name.toLowerCase().includes(q) || p.email.includes(q)).slice(0, 10).map(([id, p]) => ({ id, ...p })) : [];
    }
  };

  // Achica las fotos grandes del celular antes de subirlas.
  async function shrink(file) {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 600 * 1024) return file;
    try {
      const img = await createImageBitmap(file);
      const k = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = Object.assign(document.createElement('canvas'), { width: Math.round(img.width * k), height: Math.round(img.height * k) });
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.82));
      return blob && blob.size < file.size ? blob : file;
    } catch (e) { return file; }
  }
  const assets = {
    async upload(file) {
      const body = await shrink(file);
      if (body.size > 4 * 1024 * 1024) throw { msg: 'El archivo pesa más de 4 MB.' };
      return api('/api/crm/files', { method: 'POST', body });
    }
  };

  const mail = {
    invite: id => api('/api/crm/invite', { method: 'POST', body: JSON.stringify({ id }) }),
    status: () => api('/api/crm/gmail'),
    disconnect: () => api('/api/crm/gmail', { method: 'DELETE' })
  };

  window.claude = { use: async name => { await ready; return { db, user, assets, mail }[name]; } };

  // En el celular, "Más" despliega el resto de las secciones.
  const nav = document.querySelector('#nav');
  const more = Object.assign(document.createElement('button'), { type: 'button', className: 'more', textContent: 'Más' });
  more.style.order = 11;
  more.setAttribute('aria-expanded', 'false');
  nav.append(more);
  const setOpen = open => { nav.classList.toggle('open', open); more.setAttribute('aria-expanded', String(open)); };
  const markMore = () => more.classList.toggle('on', ['#franquicias', '#pagos', '#kpis', '#equipo', '#ajustes', '#arquitectos'].includes(location.hash));
  more.onclick = () => setOpen(!nav.classList.contains('open'));
  document.addEventListener('click', e => { if (e.target !== more) setOpen(false); });
  window.addEventListener('hashchange', markMore);
  markMore();

  // Menú de la cuenta.
  function accountMenu({ name, email }) {
    const el = (tag, props, ...children) => { const n = Object.assign(document.createElement(tag), props); n.append(...children); return n; };
    const logout = el('button', { type: 'button', textContent: 'Cerrar sesión' });
    logout.onclick = () => api('/api/crm/logout', { method: 'POST' }).then(() => (location.href = '/login'));
    const summary = el('summary', {},
      el('span', { className: 'ini', textContent: (name || email).trim().charAt(0).toUpperCase() }),
      el('span', { className: 'nm', textContent: name }));
    summary.setAttribute('aria-label', 'Tu cuenta');
    const menu = el('details', { className: 'acct' }, summary,
      el('div', { className: 'menu' },
        el('div', { className: 'who' }, el('strong', { textContent: name }), el('span', { textContent: email })),
        el('a', { href: '/', textContent: 'Ver la web' }),
        logout));
    // "Ver como" (sólo administradores) vive dentro del menú de la cuenta.
    menu.querySelector('.who').after(document.querySelector('#pv'));
    document.querySelector('header.band').append(menu);
    document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') menu.open = false; });
  }

  refresh().then(() => { accountMenu(state.me); resolveReady(); }, () => {
    const view = document.querySelector('#view');
    if (view) view.innerHTML = '<p class="note">No se pudo conectar con los datos. Revisá tu conexión y volvé a cargar la página.</p>';
  });
  const poll = () => { if (state && !document.hidden) refresh().catch(() => {}); };
  setInterval(poll, EVERY);
  document.addEventListener('visibilitychange', poll);
})();
