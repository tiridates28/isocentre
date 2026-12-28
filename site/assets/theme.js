// Isocentre theme handling. Load in <head> without defer so the saved theme applies before first paint.
(() => {
  const THEMES = [
    {id: 'cherenkov', name: 'Cherenkov', note: 'Dark, with the blue glow of a reactor pool', bar: '#040812'},
    {id: 'phantom', name: 'Phantom', note: 'Light, like a water tank and film', bar: '#0b1a2e'},
    {id: 'hazard', name: 'Hazard', note: 'Lead grey with trefoil yellow', bar: '#0b0a09'}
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
      host.classList.add('thm-inline'); host.setAttribute('role', 'radiogroup'); host.setAttribute('aria-label', 'Theme');
      host.innerHTML = THEMES.map(t => `<button type="button" role="radio" aria-checked="${t.id === cur}" data-t="${t.id}"><span class="sw ${t.id}"></span>${t.name}</button>`).join('');
      host.addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (b) set(b.dataset.t); });
      return;
    }
    host.classList.add('thm');
    host.innerHTML = `<button type="button" aria-haspopup="true" aria-expanded="false" aria-label="Change theme">${icon}</button>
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
  const init = () => {
    document.querySelectorAll('[data-theme-menu]').forEach(build);
    document.querySelectorAll('a[data-support]').forEach(a => { a.href = SUPPORT_URL; a.target = '_blank'; a.rel = 'noopener'; });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.IsoTheme = {set, list: THEMES, supportUrl: SUPPORT_URL};
})();
