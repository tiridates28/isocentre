// Isocentre theme handling. Load in <head> without defer so the saved theme applies before first paint.
(() => {
  const TR = (document.documentElement.lang || '').toLowerCase().startsWith('tr');
  const THEMES = [
    {id: 'cherenkov', name: 'Cherenkov', note: TR ? 'Koyu, reaktör havuzunun mavi ışıltısıyla' : 'Dark, with the blue glow of a reactor pool', bar: '#040812'},
    {id: 'phantom', name: TR ? 'Fantom' : 'Phantom', note: TR ? 'Açık, su tankı ve film gibi' : 'Light, like a water tank and film', bar: '#0b1a2e'},
    {id: 'hazard', name: TR ? 'Tehlike' : 'Hazard', note: TR ? 'Kurşun grisi ve radyasyon sarısı' : 'Lead grey with trefoil yellow', bar: '#0b0a09'}
  ];
  const KEY = 'iso-theme';
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const valid = id => THEMES.some(t => t.id === id);
  const initial = valid(get()) ? get() : (matchMedia('(prefers-color-scheme: light)').matches ? 'phantom' : 'cherenkov');
  const apply = id => {
    document.documentElement.dataset.theme = id;
    const t = THEMES.find(x => x.id === id);
    let m = document.querySelector('meta[name=theme-color]');
    if (m && t) m.content = t.bar;
  };
  apply(initial);

  // On the two entry pages only, follow a language the visitor picked earlier with the switch.
  try {
    const want = localStorage.getItem('iso-lang'), path = location.pathname;
    if (want === 'tr' && !TR && /^\/(index\.html)?$/.test(path)) location.replace('/tr/');
    if (want === 'en' && TR && /^\/tr\/(index\.html)?$/.test(path)) location.replace('/');
  } catch (e) {}

  const set = id => {
    apply(id);
    try { localStorage.setItem(KEY, id); } catch (e) {}
    document.querySelectorAll('.thm li button, .thm-inline button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.t === id)));
    window.dispatchEvent(new CustomEvent('themechange', {detail: id}));
  };

  const icon = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 2a8 8 0 0 1 0 16Z" fill="currentColor"/></svg>';
  const build = host => {
    const cur = document.documentElement.dataset.theme;
    if (host.dataset.themeMenu === 'inline') {
      host.classList.add('thm-inline'); host.setAttribute('role', 'radiogroup'); host.setAttribute('aria-label', TR ? 'Tema' : 'Theme');
      host.innerHTML = THEMES.map(t => `<button type="button" role="radio" aria-checked="${t.id === cur}" data-t="${t.id}"><span class="sw ${t.id}"></span>${t.name}</button>`).join('');
      host.addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (b) set(b.dataset.t); });
      return;
    }
    host.classList.add('thm');
    host.innerHTML = `<button type="button" aria-haspopup="true" aria-expanded="false" aria-label="${TR ? 'Temayı değiştirin' : 'Change theme'}">${icon}</button>
      <ul role="menu" hidden>${THEMES.map(t => `<li role="none"><button type="button" role="menuitemradio" aria-checked="${t.id === cur}" data-t="${t.id}"><span class="sw ${t.id}"></span><span><b>${t.name}</b><small>${t.note}</small></span></button></li>`).join('')}</ul>`;
    const btn = host.firstElementChild, menu = host.querySelector('ul');
    const close = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', e => { e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute('aria-expanded', String(!menu.hidden)); if (!menu.hidden) menu.querySelector('[aria-checked=true]')?.focus(); });
    menu.addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (b) { set(b.dataset.t); close(); btn.focus(); } });
    document.addEventListener('click', e => { if (!host.contains(e.target)) close(); });
    host.addEventListener('keydown', e => {
      if (e.key === 'Escape') { close(); btn.focus(); }
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !menu.hidden) {
        e.preventDefault();
        const items = [...menu.querySelectorAll('button')], i = items.indexOf(document.activeElement);
        items[(i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length].focus();
      }
    });
  };
  // Support link: change only this line to point every Support button at your page.
  const SUPPORT_URL = 'https://buymeacoffee.com/tcy28';
  // Language switch (EN | TR), built from the page's <link rel="alternate" hreflang> tags.
  const LKEY = 'iso-lang';
  const alts = () => {
    const m = {};
    document.querySelectorAll('link[rel=alternate][hreflang]').forEach(l => {
      const h = l.getAttribute('hreflang'); if (h === 'x-default') return;
      try { m[h.slice(0, 2)] = new URL(l.href).pathname; } catch (e) {}
    });
    return m;
  };
  const buildLang = before => {
    const a = alts(); if (!a.en || !a.tr) return;
    const cur = TR ? 'tr' : 'en';
    const nav = document.createElement('nav');
    nav.className = 'lng'; nav.setAttribute('aria-label', TR ? 'Dil' : 'Language');
    nav.innerHTML = [['en', 'EN', 'English'], ['tr', 'TR', 'Türkçe']].map(([k, t, full]) =>
      k === cur ? `<span aria-current="true" title="${full}">${t}</span>` : `<a href="${a[k]}" hreflang="${k}" lang="${k}" title="${full}">${t}</a>`).join('');
    nav.addEventListener('click', e => {
      const l = e.target.closest('a[hreflang]'); if (!l) return;
      try { localStorage.setItem(LKEY, l.getAttribute('hreflang')); } catch (err) {}
      if (location.hash) { e.preventDefault(); location.href = l.getAttribute('href') + location.hash; }
    });
    before.parentNode.insertBefore(nav, before);
  };
  const init = () => {
    document.querySelectorAll('[data-theme-menu]:not([data-theme-menu=inline])').forEach(h => buildLang(h));
    document.querySelectorAll('[data-theme-menu]').forEach(build);
    document.querySelectorAll('a[data-support]').forEach(a => { a.href = SUPPORT_URL; a.target = '_blank'; a.rel = 'noopener'; });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.IsoTheme = {set, list: THEMES, supportUrl: SUPPORT_URL, lang: TR ? 'tr' : 'en'};
})();
