// Router, views, progress and quiz.
{
const PARTS = window.RT_PARTS, MODS = window.RT_MODULES, F = window.RT_FIGS, H = window.RT_H;
const main = document.getElementById('main'), side = document.getElementById('side');
const byId = Object.fromEntries(MODS.map(m => [m.id, m]));
const partOf = id => PARTS.find(p => p.id === id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

/* ---------- state ---------- */
let prog = {}, vals = {}, quiz = null;
const load = () => { try { prog = JSON.parse(localStorage.getItem('rt-progress') || '{}'); vals = JSON.parse(localStorage.getItem('rt-vals') || '{}'); } catch (e) { prog = {}; vals = {}; } };
const save = () => { try { localStorage.setItem('rt-progress', JSON.stringify(prog)); localStorage.setItem('rt-vals', JSON.stringify(vals)); } catch (e) {} };
const modScore = m => { let ok = 0, done = 0; m.qs.forEach((q, i) => { const a = prog[m.id + ':' + i]; if (a != null) { done++; if (a === q.a) ok++; } }); return {ok, done, n: m.qs.length}; };

/* ---------- math ---------- */
const math = el => {
  if (typeof window.renderMathInElement !== 'function') return;
  try { window.renderMathInElement(el, {delimiters: [{left: '\\[', right: '\\]', display: true}, {left: '\\(', right: '\\)', display: false}], throwOnError: false}); } catch (e) {}
};

/* ---------- sidebar ---------- */
const dot = m => { const s = modScore(m); const cls = s.ok === s.n ? 'full' : s.done ? 'part' : ''; return `<i class="pd ${cls}" aria-label="${s.ok} of ${s.n} correct"></i>`; };
const renderSide = cur => {
  const q = (document.getElementById('find')?.value || '').toLowerCase();
  side.querySelector('.toc').innerHTML = PARTS.map(p => {
    const ms = MODS.filter(m => m.part === p.id && (!q || (m.title + ' ' + m.lede).toLowerCase().includes(q)));
    if (!ms.length) return '';
    return `<div class="tp"><h3>${p.title}</h3>${ms.map(m => `<a href="#${m.id}" class="${m.id === cur ? 'cur' : ''}"${m.id === cur ? ' aria-current="page"' : ''}>${dot(m)}<span>${m.title}</span></a>`).join('')}</div>`;
  }).join('') || '<p class="mut">No module matches.</p>';
};
document.getElementById('find').addEventListener('input', () => renderSide(location.hash.slice(1)));

/* ---------- clean-up between views ---------- */
const cleanup = () => { H.obs.forEach(o => o.disconnect()); H.obs = []; H.anims.forEach(f => f()); H.anims = []; };

/* ---------- control value memory ---------- */
main.addEventListener('input', e => {
  const t = e.target; if (!t.id || t.closest('.quiz')) return;
  vals[t.id] = t.classList.contains('seg') ? t.dataset.v : t.type === 'checkbox' ? t.checked : t.value;
  save();
});
const restorePass = root => {
  const ch = [];
  root.querySelectorAll('[id]').forEach(el => {
    if (!(el.id in vals)) return;
    const v = vals[el.id];
    if (el.classList.contains('seg')) { H.setSeg(el.id, v); ch.push(el); }
    else if (el.tagName === 'INPUT' && el.type === 'checkbox') { el.checked = !!v; ch.push(el); }
    else if (el.tagName === 'INPUT' || el.tagName === 'SELECT') { el.value = v; ch.push(el); }
  });
  return ch;
};
const restore = root => {
  restorePass(root).filter(e => e.tagName === 'SELECT').forEach(e => e.dispatchEvent(new Event('change', {bubbles: true})));
  restorePass(root).filter(e => e.tagName === 'INPUT' && e.type === 'range').forEach(e => e.dispatchEvent(new Event('change', {bubbles: true})));
};

/* ---------- questions ---------- */
const qHTML = (m, q, i) => {
  const id = m.id + ':' + i, a = prog[id];
  return `<div class="q${a != null ? ' done' : ''}" data-q="${id}">
    <p class="qq"><b>${i + 1}.</b> ${q.q}</p>
    <div class="opts">${q.o.map((o, k) => `<button type="button" data-k="${k}" class="${a != null ? (k === q.a ? 'right' : k === a ? 'wrong' : '') : ''}" ${a != null ? 'disabled' : ''}>${o}</button>`).join('')}</div>
    <div class="exp" ${a != null ? '' : 'hidden'}><b>${a === q.a ? 'Correct.' : a != null ? 'Not quite.' : ''}</b> ${q.e}</div></div>`;
};
main.addEventListener('click', e => {
  const b = e.target.closest('.q .opts button'); if (!b || b.closest('.quiz')) return;
  const box = b.closest('.q'), id = box.dataset.q, [mid, i] = id.split(':'), m = byId[mid], q = m.qs[+i];
  prog[id] = +b.dataset.k; save();
  box.outerHTML = qHTML(m, q, +i);
  const sc = modScore(m); const el = document.getElementById('qscore'); if (el) el.textContent = `${sc.ok} of ${sc.n} correct`;
  renderSide(mid);
});

/* ---------- worked examples ---------- */
const EX = window.RT_EXAMPLES || {};
const exHTML = (m, x, i) => `<div class="ex" data-n="0">
    <div class="exh"><span class="exn">Example ${i + 1}</span><h3>${x.t}</h3></div>
    <p class="exq">${x.q}</p>
    ${x.g && x.g.length ? `<div class="exg"><b>Given</b><ul>${x.g.map(g => `<li>${g}</li>`).join('')}</ul></div>` : ''}
    <ol class="exs">${x.s.map(s => `<li hidden><span>${s}</span></li>`).join('')}</ol>
    <div class="exa" hidden><b>Answer</b> ${x.a}</div>
    <div class="exc"><button type="button" class="exnext">Show step 1 of ${x.s.length}</button><button type="button" class="link exall">Show full solution</button><button type="button" class="link exhide" hidden>Hide solution</button></div>
  </div>`;
const exSection = m => { const xs = EX[m.id]; if (!xs || !xs.length) return '';
  return `<section class="wx"><div class="qh"><h2>Worked examples</h2><span class="mut">Try each problem on paper first, then reveal the solution one step at a time.</span></div>${xs.map((x, i) => exHTML(m, x, i)).join('')}</section>`; };
const exShow = (box, n) => {
  const steps = [...box.querySelectorAll('.exs li')], N = steps.length;
  n = Math.max(0, Math.min(n, N)); box.dataset.n = n;
  steps.forEach((li, k) => { li.hidden = k >= n; li.classList.toggle('new', k === n - 1); });
  box.querySelector('.exa').hidden = n < N;
  const nx = box.querySelector('.exnext'); nx.hidden = n >= N; nx.textContent = `Show step ${n + 1} of ${N}`;
  box.querySelector('.exall').hidden = n >= N;
  box.querySelector('.exhide').hidden = n === 0;
};
main.addEventListener('click', e => {
  const b = e.target.closest('.ex button'); if (!b) return;
  const box = b.closest('.ex'), n = +box.dataset.n;
  if (b.classList.contains('exnext')) exShow(box, n + 1);
  else if (b.classList.contains('exall')) exShow(box, Infinity);
  else if (b.classList.contains('exhide')) { exShow(box, 0); box.querySelector('.exnext').focus(); }
});

/* ---------- views ---------- */
/* formula cards: name, equation, symbols, when to use */
const FX = window.RT_FORMULAS || {};
const eqCards = m => FX[m.id] ? `<div class="fxgrid">${FX[m.id].map(x => `<div class="fx"><h3>${x.n}</h3><div class="fxe">\\[${x.f}\\]</div>${x.w && x.w.length ? `<dl>${x.w.map(([k, v]) => `<div><dt>\\(${k}\\)</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}${x.u ? `<p class="fxu">${x.u}</p>` : ''}</div>`).join('')}</div>`
  : `<div class="eqgrid">${m.eqs.map(e => `<div class="eq">\\[${e}\\]</div>`).join('')}</div>`;
const viewModule = m => {
  const idx = MODS.indexOf(m), prev = MODS[idx - 1], next = MODS[idx + 1], p = partOf(m.part), sc = modScore(m);
  document.title = m.title + ' · Radiotherapy · Isocentre';
  main.innerHTML = `<article class="mod">
    <header class="mh"><p class="crumb"><a href="#">Course</a> / ${p.title} · <span class="lvl lvl-${m.level.toLowerCase()}">${m.level}</span></p>
    <h1>${m.title}</h1><p class="lede">${m.lede}</p></header>
    <div class="figs">${m.figs.map(f => `<div class="fighost" data-fig="${f}"></div>`).join('')}</div>
    <div class="body">${m.sections.map(s => `<section><h2>${s.h}</h2>${s.t}</section>`).join('')}</div>
    <section class="eqs"><h2>Key equations</h2>${eqCards(m)}</section>
    ${exSection(m)}
    <section class="qs"><div class="qh"><h2>Check yourself</h2><span id="qscore" class="mut">${sc.ok} of ${sc.n} correct</span><button type="button" class="link" id="qreset">Reset answers</button></div>
    ${m.qs.map((q, i) => qHTML(m, q, i)).join('')}</section>
    <nav class="pn">${prev ? `<a href="#${prev.id}"><span>Previous</span>${prev.title}</a>` : '<span></span>'}${next ? `<a class="nx" href="#${next.id}"><span>Next</span>${next.title}</a>` : `<a class="nx" href="#quiz"><span>Finished?</span>Take a mixed quiz</a>`}</nav>
  </article>`;
  main.querySelectorAll('.fighost').forEach(h => { try { F[h.dataset.fig](h); } catch (err) { console.error(err); h.innerHTML = '<p class="mut">This figure could not load.</p>'; } });
  restore(main);
  document.getElementById('qreset').addEventListener('click', () => { m.qs.forEach((_, i) => delete prog[m.id + ':' + i]); save(); viewModule(m); renderSide(m.id); });
  math(main);
};

const viewHome = () => {
  document.title = 'Radiotherapy · Isocentre';
  let ok = 0, n = 0; MODS.forEach(m => { const s = modScore(m); ok += s.ok; n += s.n; });
  const firstOpen = MODS.find(m => modScore(m).ok < m.qs.length) || MODS[0];
  main.innerHTML = `<section class="hero">
    <div class="hc"><h1>Radiotherapy physics, from decay to IMRT</h1>
    <p>A visual course for medical physics master's students. ${MODS.length} modules move from foundations to inverse planning and protons, each built around a live model you can change, with worked equations and questions.</p>
    <div class="cta"><a class="btn" href="#${firstOpen.id}">${ok ? 'Continue: ' + esc(firstOpen.title) : 'Start with module 1'}</a><a class="btn ghost" href="#quiz">Mixed quiz</a></div>
    <div class="meter"><div><i style="width:${n ? 100 * ok / n : 0}%"></i></div><span>${ok} of ${n} questions answered correctly</span></div></div>
    <a class="hv" href="#isodose" aria-label="Open the isodose sandbox"><div id="heroplan"></div><span>Four-field box, 6 MV. Open the planning sandbox →</span></a>
  </section>
  <section class="map">${PARTS.map((p, pi) => `<div class="part"><h2><span>Part ${pi + 1}</span>${p.title}</h2><div class="cards">${MODS.filter(m => m.part === p.id).map(m => { const s = modScore(m); return `<a class="card" href="#${m.id}"><span class="lvl lvl-${m.level.toLowerCase()}">${m.level}</span><b>${m.title}</b><small>${m.lede}</small><em class="cp"><i style="width:${100 * s.ok / s.n}%"></i></em></a>`; }).join('')}</div></div>`).join('')}</section>
  <section class="sup-home" aria-labelledby="sup-h"><div class="sup-card"><div class="cup" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24"><path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z M17 10h1.5a2.5 2.5 0 0 1 0 5H17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 2.5c-.8 1 .8 2 0 3M12 2.5c-.8 1 .8 2 0 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><div><p class="k">Support Isocentre</p><h2 id="sup-h">Found this course useful?</h2><p>It stays free, with no ads and no sign-up. A coffee helps fund new modules, the radiobiology section and hosting.</p></div><div class="act"><a class="bmc" href="${esc((window.IsoTheme && IsoTheme.supportUrl) || '../#support')}" target="_blank" rel="noopener">Buy me a coffee <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3h8v8M13 3 4 12" fill="none" stroke="currentColor" stroke-width="2"/></svg></a><span class="note">Optional · opens Buy Me a Coffee</span></div></div></section>
  <footer class="foot mut"><p class="vals">Independent · Shared · Open</p><p>An open-access project by <b>Tunca Cem Yıldırım</b> and <b>Şevin Ulusoy</b>, medical physics students at Yeditepe University, built with the help of AI tools so that anyone can learn freely. Written from standard radiotherapy physics references and AAPM, IAEA, ICRU and NCRP reports. Models are simplified for teaching. For education only, not for clinical use.</p><p>Your progress is saved in this browser only. © 2026 Tunca Cem Yıldırım · <a href="../about/">Who we are</a> · <a href="../terms/">Terms &amp; privacy</a></p></footer>`;
  F.planner(document.getElementById('heroplan'), {mini: true, prefix: 'hp'});
};

const viewFormulas = () => {
  document.title = 'Formula sheet · Radiotherapy · Isocentre';
  main.innerHTML = `<article class="mod"><header class="mh"><p class="crumb"><a href="#">Course</a> / Reference</p><h1>Formula sheet</h1><p class="lede">Every key equation in the course, in curriculum order: what each symbol means, its units, and when the formula applies. Select a module name to open it.</p></header>
  ${PARTS.map(p => `<section class="fs"><h2>${p.title}</h2>${MODS.filter(m => m.part === p.id).map(m => `<div class="fsm"><a href="#${m.id}">${m.title}</a>${eqCards(m)}</div>`).join('')}</section>`).join('')}</article>`;
  math(main);
};

/* quiz */
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const viewQuiz = () => {
  document.title = 'Quiz · Radiotherapy · Isocentre';
  if (!quiz || quiz.over === 'setup') {
    const chosen = quiz?.parts || PARTS.map(p => p.id);
    main.innerHTML = `<article class="mod quiz"><header class="mh"><p class="crumb"><a href="#">Course</a> / Practice</p><h1>Mixed quiz</h1><p class="lede">Questions drawn at random from the parts you choose. Answers here do not change your module progress.</p></header>
    <div class="qsetup"><h2>Parts</h2><div class="chips big">${PARTS.map(p => `<label class="chip"><input type="checkbox" value="${p.id}" ${chosen.includes(p.id) ? 'checked' : ''}><span>${p.title}</span></label>`).join('')}</div>
    <h2>Length</h2><div class="seg" id="qz-n" data-v="10">${[5, 10, 20, 'All'].map(v => `<button type="button" data-v="${v}" aria-pressed="${v === 10}">${v}</button>`).join('')}</div>
    <p><button type="button" class="btn" id="qz-go">Start quiz</button></p></div></article>`;
    main.querySelector('#qz-n').addEventListener('click', e => { const b = e.target.closest('button'); if (b) H.setSeg('qz-n', b.dataset.v); });
    main.querySelector('#qz-go').addEventListener('click', () => {
      const parts = [...main.querySelectorAll('.qsetup input:checked')].map(i => i.value);
      let pool = []; MODS.filter(m => parts.includes(m.part)).forEach(m => m.qs.forEach((q, i) => pool.push([m.id, i])));
      if (!pool.length) return;
      const nv = H.V('qz-n'); pool = shuffle(pool); if (nv !== 'All') pool = pool.slice(0, +nv);
      quiz = {parts, items: pool, i: 0, ans: [], over: false};
      viewQuiz();
    });
    return;
  }
  if (quiz.i >= quiz.items.length) {
    const ok = quiz.ans.filter((a, k) => { const [mid, i] = quiz.items[k]; return a === byId[mid].qs[i].a; }).length;
    const wrong = quiz.items.map((it, k) => [it, quiz.ans[k]]).filter(([[mid, i], a]) => a !== byId[mid].qs[i].a);
    main.innerHTML = `<article class="mod quiz"><header class="mh"><p class="crumb"><a href="#">Course</a> / Practice</p><h1>${ok} of ${quiz.items.length} correct</h1><p class="lede">${ok === quiz.items.length ? 'A clean sweep.' : 'Review the questions you missed, then open the module to revisit the figure.'}</p></header>
    <div class="score"><i style="width:${100 * ok / quiz.items.length}%"></i></div>
    ${wrong.map(([[mid, i], a]) => { const q = byId[mid].qs[i]; return `<div class="q done"><p class="qq">${q.q}</p><p><span class="wrongtxt">Your answer: ${q.o[a]}</span><br><span class="righttxt">Correct: ${q.o[q.a]}</span></p><div class="exp">${q.e} <a href="#${mid}">Open “${byId[mid].title}” →</a></div></div>`; }).join('')}
    <p class="cta"><button type="button" class="btn" id="qz-again">New quiz</button></p></article>`;
    main.querySelector('#qz-again').addEventListener('click', () => { quiz = {parts: quiz.parts, over: 'setup'}; viewQuiz(); });
    return;
  }
  const [mid, qi] = quiz.items[quiz.i], m = byId[mid], q = m.qs[qi], a = quiz.ans[quiz.i];
  main.innerHTML = `<article class="mod quiz"><header class="mh"><p class="crumb"><a href="#">Course</a> / Practice · ${partOf(m.part).title}</p><h1>Question ${quiz.i + 1} of ${quiz.items.length}</h1></header>
    <div class="score"><i style="width:${100 * quiz.i / quiz.items.length}%"></i></div>
    <div class="q big"><p class="qq">${q.q}</p><div class="opts">${q.o.map((o, k) => `<button type="button" data-k="${k}" class="${a != null ? (k === q.a ? 'right' : k === a ? 'wrong' : '') : ''}" ${a != null ? 'disabled' : ''}>${o}</button>`).join('')}</div>
    <div class="exp" ${a != null ? '' : 'hidden'}><b>${a === q.a ? 'Correct.' : 'Not quite.'}</b> ${q.e} <span class="mut">From “${m.title}”.</span></div></div>
    <p class="cta">${a != null ? `<button type="button" class="btn" id="qz-next">${quiz.i + 1 < quiz.items.length ? 'Next question' : 'See results'}</button>` : ''}<button type="button" class="link" id="qz-quit">End quiz</button></p></article>`;
  main.querySelectorAll('.opts button').forEach(b => b.addEventListener('click', () => { quiz.ans[quiz.i] = +b.dataset.k; viewQuiz(); }));
  main.querySelector('#qz-next')?.addEventListener('click', () => { quiz.i++; viewQuiz(); window.scrollTo(0, 0); });
  main.querySelector('#qz-quit').addEventListener('click', () => { quiz = {parts: quiz.parts, over: 'setup'}; viewQuiz(); });
  math(main);
};

/* ---------- router ---------- */
const route = () => {
  cleanup();
  const h = location.hash.slice(1);
  document.body.classList.remove('nav-open');
  if (byId[h]) viewModule(byId[h]);
  else if (h === 'quiz') viewQuiz();
  else if (h === 'formulas') viewFormulas();
  else viewHome();
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('cur', a.getAttribute('href') === '#' + h || (a.getAttribute('href') === '#' && !h)));
  renderSide(h);
  window.scrollTo(0, 0);
  main.focus({preventScroll: true});
};
window.addEventListener('hashchange', route);
document.getElementById('menu').addEventListener('click', () => document.body.classList.toggle('nav-open'));
document.getElementById('scrim').addEventListener('click', () => document.body.classList.remove('nav-open'));

const hot = window.claude?.hot;
const start = d => {
  load();
  if (d && d.prog) { prog = Object.assign({}, prog, d.prog); vals = Object.assign({}, vals, d.vals || {}); }
  hot?.snapshot?.(() => ({prog, vals}));
  route();
};
if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
}
