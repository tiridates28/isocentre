// Router, views, progress and quiz.
{
const PARTS = window.RT_PARTS, MODS = window.RT_MODULES, F = window.RT_FIGS, H = window.RT_H;
const main = document.getElementById('main'), side = document.getElementById('side');
const byId = Object.fromEntries(MODS.map(m => [m.id, m]));
const partOf = id => PARTS.find(p => p.id === id);
/* ---------- language ---------- */
const TR = (document.documentElement.lang || '').startsWith('tr');
const L = (en, tr) => TR ? tr : en;
const LV = v => TR ? ({Introductory: 'Giriş', Intermediate: 'Orta', Advanced: 'İleri'}[v] || v) : v;
const COURSE = L('Radiotherapy', 'Radyoterapi');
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
const dot = m => { const s = modScore(m); const cls = s.ok === s.n ? 'full' : s.done ? 'part' : ''; return `<i class="pd ${cls}" aria-label="${L(`${s.ok} of ${s.n} correct`, `${s.n} sorudan ${s.ok} doğru`)}"></i>`; };
const renderSide = cur => {
  const q = (document.getElementById('find')?.value || '').toLowerCase();
  side.querySelector('.toc').innerHTML = PARTS.map(p => {
    const ms = MODS.filter(m => m.part === p.id && (!q || (m.title + ' ' + m.lede).toLowerCase().includes(q)));
    if (!ms.length) return '';
    return `<div class="tp"><h3>${p.title}</h3>${ms.map(m => `<a href="#${m.id}" class="${m.id === cur ? 'cur' : ''}"${m.id === cur ? ' aria-current="page"' : ''}>${dot(m)}<span>${m.title}</span></a>`).join('')}</div>`;
  }).join('') || `<p class="mut">${L('No module matches.', 'Eşleşen modül yok.')}</p>`;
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
    <div class="exp" ${a != null ? '' : 'hidden'}><b>${a === q.a ? L('Correct.', 'Doğru.') : a != null ? L('Not quite.', 'Tam olarak doğru değil.') : ''}</b> ${q.e}</div></div>`;
};
main.addEventListener('click', e => {
  const b = e.target.closest('.q .opts button'); if (!b || b.closest('.quiz')) return;
  const box = b.closest('.q'), id = box.dataset.q, [mid, i] = id.split(':'), m = byId[mid], q = m.qs[+i];
  prog[id] = +b.dataset.k; save();
  box.outerHTML = qHTML(m, q, +i);
  const sc = modScore(m); const el = document.getElementById('qscore'); if (el) el.textContent = L(`${sc.ok} of ${sc.n} correct`, `${sc.n} sorudan ${sc.ok} doğru`);
  renderSide(mid);
});

/* ---------- worked examples ---------- */
const EX = window.RT_EXAMPLES || {};
const exHTML = (m, x, i) => `<div class="ex" data-n="0">
    <div class="exh"><span class="exn">${L('Example', 'Örnek')} ${i + 1}</span><h3>${x.t}</h3></div>
    <p class="exq">${x.q}</p>
    ${x.g && x.g.length ? `<div class="exg"><b>${L('Given', 'Verilenler')}</b><ul>${x.g.map(g => `<li>${g}</li>`).join('')}</ul></div>` : ''}
    <ol class="exs">${x.s.map(s => `<li hidden><span>${s}</span></li>`).join('')}</ol>
    <div class="exa" hidden><b>${L('Answer', 'Cevap')}</b> ${x.a}</div>
    <div class="exc"><button type="button" class="exnext">${L(`Show step 1 of ${x.s.length}`, `Adım 1 / ${x.s.length}`)}</button><button type="button" class="link exall">${L('Show full solution', 'Tüm çözümü gösterin')}</button><button type="button" class="link exhide" hidden>${L('Hide solution', 'Çözümü gizleyin')}</button></div>
  </div>`;
const exSection = m => { const xs = EX[m.id]; if (!xs || !xs.length) return '';
  return `<section class="wx"><div class="qh"><h2>${L('Worked examples', 'Çözümlü örnekler')}</h2><span class="mut">${L('Try each problem on paper first, then reveal the solution one step at a time.', 'Her problemi önce kâğıt üzerinde deneyin, sonra çözümü adım adım açın.')}</span></div>${xs.map((x, i) => exHTML(m, x, i)).join('')}</section>`; };
const exShow = (box, n) => {
  const steps = [...box.querySelectorAll('.exs li')], N = steps.length;
  n = Math.max(0, Math.min(n, N)); box.dataset.n = n;
  steps.forEach((li, k) => { li.hidden = k >= n; li.classList.toggle('new', k === n - 1); });
  box.querySelector('.exa').hidden = n < N;
  const nx = box.querySelector('.exnext'); nx.hidden = n >= N; nx.textContent = L(`Show step ${n + 1} of ${N}`, `Adım ${n + 1} / ${N}`);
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
  document.title = m.title + ` · ${COURSE} · Isocentre`;
  main.innerHTML = `<article class="mod">
    <header class="mh"><p class="crumb"><a href="#">${L('Course', 'Kurs')}</a> / ${p.title} · <span class="lvl lvl-${m.level.toLowerCase()}">${LV(m.level)}</span></p>
    <h1>${m.title}</h1><p class="lede">${m.lede}</p></header>
    <div class="figs">${m.figs.map(f => `<div class="fighost" data-fig="${f}"></div>`).join('')}</div>
    <div class="body">${m.sections.map(s => `<section><h2>${s.h}</h2>${s.t}</section>`).join('')}</div>
    <section class="eqs"><h2>${L('Key equations', 'Temel denklemler')}</h2>${eqCards(m)}</section>
    ${exSection(m)}
    <section class="qs"><div class="qh"><h2>${L('Check yourself', 'Kendinizi sınayın')}</h2><span id="qscore" class="mut">${L(`${sc.ok} of ${sc.n} correct`, `${sc.n} sorudan ${sc.ok} doğru`)}</span><button type="button" class="link" id="qreset">${L('Reset answers', 'Cevapları sıfırlayın')}</button></div>
    ${m.qs.map((q, i) => qHTML(m, q, i)).join('')}</section>
    <nav class="pn">${prev ? `<a href="#${prev.id}"><span>${L('Previous', 'Önceki')}</span>${prev.title}</a>` : '<span></span>'}${next ? `<a class="nx" href="#${next.id}"><span>${L('Next', 'Sonraki')}</span>${next.title}</a>` : `<a class="nx" href="#quiz"><span>${L('Finished?', 'Bitirdiniz mi?')}</span>${L('Take a mixed quiz', 'Karma teste geçin')}</a>`}</nav>
  </article>`;
  main.querySelectorAll('.fighost').forEach(h => { try { F[h.dataset.fig](h); } catch (err) { console.error(err); h.innerHTML = `<p class="mut">${L('This figure could not load.', 'Bu şekil yüklenemedi.')}</p>`; } });
  restore(main);
  document.getElementById('qreset').addEventListener('click', () => { m.qs.forEach((_, i) => delete prog[m.id + ':' + i]); save(); viewModule(m); renderSide(m.id); });
  math(main);
};

const viewHome = () => {
  document.title = `${COURSE} · Isocentre`;
  let ok = 0, n = 0; MODS.forEach(m => { const s = modScore(m); ok += s.ok; n += s.n; });
  const firstOpen = MODS.find(m => modScore(m).ok < m.qs.length) || MODS[0];
  main.innerHTML = `<section class="hero">
    <div class="hc"><h1>${L('Radiotherapy physics, from decay to IMRT', 'Radyoterapi fiziği: bozunmadan IMRT\'ye')}</h1>
    <p>${L(`A visual course for medical physics master's students. ${MODS.length} modules move from foundations to inverse planning and protons, each built around a live model you can change, with worked equations and questions.`, `Medikal fizik yüksek lisans öğrencileri için görsel bir kurs. ${MODS.length} modül, temellerden ters planlamaya ve protonlara uzanır; her biri değiştirebileceğiniz canlı bir model, çözümlü denklemler ve sorular üzerine kuruludur.`)}</p>
    <div class="cta"><a class="btn" href="#${firstOpen.id}">${ok ? L('Continue: ', 'Devam edin: ') + esc(firstOpen.title) : L('Start with module 1', '1. modülle başlayın')}</a><a class="btn ghost" href="#quiz">${L('Mixed quiz', 'Karma test')}</a></div>
    <div class="meter"><div><i style="width:${n ? 100 * ok / n : 0}%"></i></div><span>${L(`${ok} of ${n} questions answered correctly`, `${n} sorudan ${ok} tanesi doğru cevaplandı`)}</span></div></div>
    <a class="hv" href="#isodose" aria-label="${L('Open the isodose sandbox', 'İzodoz deneme alanını açın')}"><div id="heroplan"></div><span>${L('Four-field box, 6 MV. Open the planning sandbox →', 'Dört alanlı kutu, 6 MV. Planlama deneme alanını açın →')}</span></a>
  </section>
  <section class="map">${PARTS.map((p, pi) => `<div class="part"><h2><span>${L('Part', 'Bölüm')} ${pi + 1}</span>${p.title}</h2><div class="cards">${MODS.filter(m => m.part === p.id).map(m => { const s = modScore(m); return `<a class="card" href="#${m.id}"><span class="lvl lvl-${m.level.toLowerCase()}">${LV(m.level)}</span><b>${m.title}</b><small>${m.lede}</small><em class="cp"><i style="width:${100 * s.ok / s.n}%"></i></em></a>`; }).join('')}</div></div>`).join('')}</section>
  <section class="sup-home" aria-labelledby="sup-h"><div class="sup-card"><div class="cup" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24"><path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z M17 10h1.5a2.5 2.5 0 0 1 0 5H17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 2.5c-.8 1 .8 2 0 3M12 2.5c-.8 1 .8 2 0 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><div><p class="k">${L('Support Isocentre', 'Isocentre\'ı destekleyin')}</p><h2 id="sup-h">${L('Found this course useful?', 'Bu kursu faydalı buldunuz mu?')}</h2><p>${L('It stays free, with no ads and no sign-up. A coffee helps fund new modules, the radiobiology section and hosting.', 'Kurs ücretsiz, reklamsız ve kayıtsız kalacak. Bir kahve; yeni modüllere, radyobiyoloji bölümüne ve barındırma masraflarına destek olur.')}</p></div><div class="act"><a class="bmc" href="${esc((window.IsoTheme && IsoTheme.supportUrl) || '../#support')}" target="_blank" rel="noopener">${L('Buy me a coffee', 'Bize bir kahve ısmarlayın')} <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3h8v8M13 3 4 12" fill="none" stroke="currentColor" stroke-width="2"/></svg></a><span class="note">${L('Optional · opens Buy Me a Coffee', 'İsteğe bağlı · Buy Me a Coffee açılır')}</span></div></div></section>
  <footer class="foot mut">${TR ? `<p class="vals">Bağımsız · Paylaşımcı · Açık</p><p><b>Tunca Cem Yıldırım</b> ve <b>Şevin Ulusoy</b> tarafından, Yeditepe Üniversitesi medikal fizik öğrencileri olarak, herkesin özgürce öğrenebilmesi için yapay zekâ araçlarının yardımıyla hazırlanan açık erişimli bir proje. Standart radyoterapi fiziği kaynakları ile AAPM, IAEA, ICRU ve NCRP raporlarından yararlanılarak yazılmıştır. Modeller öğretim amacıyla basitleştirilmiştir. Yalnızca eğitim amaçlıdır, klinik kullanım için değildir.</p><p>İlerlemeniz yalnızca bu tarayıcıda saklanır. © 2026 Tunca Cem Yıldırım · <a href="../about/">Biz kimiz</a> · <a href="../terms/">Koşullar ve gizlilik</a></p>` : `<p class="vals">Independent · Shared · Open</p><p>An open-access project by <b>Tunca Cem Yıldırım</b> and <b>Şevin Ulusoy</b>, medical physics students at Yeditepe University, built with the help of AI tools so that anyone can learn freely. Written from standard radiotherapy physics references and AAPM, IAEA, ICRU and NCRP reports. Models are simplified for teaching. For education only, not for clinical use.</p><p>Your progress is saved in this browser only. © 2026 Tunca Cem Yıldırım · <a href="../about/">Who we are</a> · <a href="../terms/">Terms &amp; privacy</a></p>`}</footer>`;
  F.planner(document.getElementById('heroplan'), {mini: true, prefix: 'hp'});
};

const viewFormulas = () => {
  document.title = L('Formula sheet', 'Formül sayfası') + ` · ${COURSE} · Isocentre`;
  main.innerHTML = `<article class="mod"><header class="mh"><p class="crumb"><a href="#">${L('Course', 'Kurs')}</a> / ${L('Reference', 'Başvuru')}</p><h1>${L('Formula sheet', 'Formül sayfası')}</h1><p class="lede">${L('Every key equation in the course, in curriculum order: what each symbol means, its units, and when the formula applies. Select a module name to open it.', 'Kurstaki tüm temel denklemler, müfredat sırasıyla: her sembolün anlamı, birimi ve formülün ne zaman geçerli olduğu. Açmak için bir modül adını seçin.')}</p></header>
  ${PARTS.map(p => `<section class="fs"><h2>${p.title}</h2>${MODS.filter(m => m.part === p.id).map(m => `<div class="fsm"><a href="#${m.id}">${m.title}</a>${eqCards(m)}</div>`).join('')}</section>`).join('')}</article>`;
  math(main);
};

/* quiz */
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const viewQuiz = () => {
  document.title = L('Quiz', 'Test') + ` · ${COURSE} · Isocentre`;
  if (!quiz || quiz.over === 'setup') {
    const chosen = quiz?.parts || PARTS.map(p => p.id);
    main.innerHTML = `<article class="mod quiz"><header class="mh"><p class="crumb"><a href="#">${L('Course', 'Kurs')}</a> / ${L('Practice', 'Alıştırma')}</p><h1>${L('Mixed quiz', 'Karma test')}</h1><p class="lede">${L('Questions drawn at random from the parts you choose. Answers here do not change your module progress.', 'Seçtiğiniz bölümlerden rastgele seçilen sorular. Buradaki cevaplar modül ilerlemenizi değiştirmez.')}</p></header>
    <div class="qsetup"><h2>${L('Parts', 'Bölümler')}</h2><div class="chips big">${PARTS.map(p => `<label class="chip"><input type="checkbox" value="${p.id}" ${chosen.includes(p.id) ? 'checked' : ''}><span>${p.title}</span></label>`).join('')}</div>
    <h2>${L('Length', 'Uzunluk')}</h2><div class="seg" id="qz-n" data-v="10">${[5, 10, 20, 'All'].map(v => `<button type="button" data-v="${v}" aria-pressed="${v === 10}">${v === 'All' ? L('All', 'Tümü') : v}</button>`).join('')}</div>
    <p><button type="button" class="btn" id="qz-go">${L('Start quiz', 'Testi başlatın')}</button></p></div></article>`;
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
    main.innerHTML = `<article class="mod quiz"><header class="mh"><p class="crumb"><a href="#">${L('Course', 'Kurs')}</a> / ${L('Practice', 'Alıştırma')}</p><h1>${L(`${ok} of ${quiz.items.length} correct`, `${quiz.items.length} sorudan ${ok} doğru`)}</h1><p class="lede">${ok === quiz.items.length ? L('A clean sweep.', 'Hepsi doğru!') : L('Review the questions you missed, then open the module to revisit the figure.', 'Kaçırdığınız soruları gözden geçirin, sonra şekle tekrar bakmak için modülü açın.')}</p></header>
    <div class="score"><i style="width:${100 * ok / quiz.items.length}%"></i></div>
    ${wrong.map(([[mid, i], a]) => { const q = byId[mid].qs[i]; return `<div class="q done"><p class="qq">${q.q}</p><p><span class="wrongtxt">${L('Your answer', 'Cevabınız')}: ${q.o[a]}</span><br><span class="righttxt">${L('Correct', 'Doğru cevap')}: ${q.o[q.a]}</span></p><div class="exp">${q.e} <a href="#${mid}">${L('Open', 'Açın:')} “${byId[mid].title}” →</a></div></div>`; }).join('')}
    <p class="cta"><button type="button" class="btn" id="qz-again">${L('New quiz', 'Yeni test')}</button></p></article>`;
    main.querySelector('#qz-again').addEventListener('click', () => { quiz = {parts: quiz.parts, over: 'setup'}; viewQuiz(); });
    return;
  }
  const [mid, qi] = quiz.items[quiz.i], m = byId[mid], q = m.qs[qi], a = quiz.ans[quiz.i];
  main.innerHTML = `<article class="mod quiz"><header class="mh"><p class="crumb"><a href="#">${L('Course', 'Kurs')}</a> / ${L('Practice', 'Alıştırma')} · ${partOf(m.part).title}</p><h1>${L(`Question ${quiz.i + 1} of ${quiz.items.length}`, `Soru ${quiz.i + 1} / ${quiz.items.length}`)}</h1></header>
    <div class="score"><i style="width:${100 * quiz.i / quiz.items.length}%"></i></div>
    <div class="q big"><p class="qq">${q.q}</p><div class="opts">${q.o.map((o, k) => `<button type="button" data-k="${k}" class="${a != null ? (k === q.a ? 'right' : k === a ? 'wrong' : '') : ''}" ${a != null ? 'disabled' : ''}>${o}</button>`).join('')}</div>
    <div class="exp" ${a != null ? '' : 'hidden'}><b>${a === q.a ? L('Correct.', 'Doğru.') : L('Not quite.', 'Tam olarak doğru değil.')}</b> ${q.e} <span class="mut">${L('From', 'Kaynak:')} “${m.title}”.</span></div></div>
    <p class="cta">${a != null ? `<button type="button" class="btn" id="qz-next">${quiz.i + 1 < quiz.items.length ? L('Next question', 'Sonraki soru') : L('See results', 'Sonuçları görün')}</button>` : ''}<button type="button" class="link" id="qz-quit">${L('End quiz', 'Testi bitirin')}</button></p></article>`;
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
