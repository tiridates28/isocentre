// Shared helpers, physics models and figures for parts 1-2.
window.RT_FIGS = {};
window.RT_H = {};
{
const F = window.RT_FIGS, H = window.RT_H;
H.obs = [];
H.anims = [];

/* ---------- small utilities ---------- */
const $ = id => document.getElementById(id);
H.$ = $;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
H.clamp = clamp;
function fmt(v, dp) {
  if (!isFinite(v)) return '–';
  if (dp != null) return v.toFixed(dp);
  const a = Math.abs(v);
  return a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(1) : a >= 1 ? v.toFixed(2) : a >= 0.01 ? v.toFixed(3) : v.toExponential(2);
}
H.fmt = fmt;
function erf(x) {
  const s = Math.sign(x); x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return s * y;
}
H.erf = erf;
H.ncdf = z => 0.5 * (1 + erf(z / Math.SQRT2));
function interpLog(tab, x) { // tab: [[x,y]] increasing x, log-log interpolation
  if (x <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) {
    if (x <= tab[i][0]) {
      const [x0, y0] = tab[i - 1], [x1, y1] = tab[i];
      const f = Math.log(x / x0) / Math.log(x1 / x0);
      return Math.exp(Math.log(y0) + f * Math.log(y1 / y0));
    }
  }
  return tab[tab.length - 1][1];
}
H.interpLog = interpLog;
function interpLin(tab, x) {
  if (x <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) if (x <= tab[i][0]) {
    const [x0, y0] = tab[i - 1], [x1, y1] = tab[i];
    return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
  }
  return tab[tab.length - 1][1];
}
H.interpLin = interpLin;

/* resolved colours for canvas */
let probe;
H.col = v => {
  if (!probe) { probe = document.createElement('span'); probe.style.display = 'none'; document.body.appendChild(probe); }
  probe.style.color = v.startsWith('var') || v.startsWith('#') || v.startsWith('rgb') ? v : `var(${v})`;
  return getComputedStyle(probe).color;
};

/* ---------- control builders ---------- */
H.sl = (id, label, min, max, step, val, unit = '') =>
  `<label class="ctl"><span>${label}<output id="${id}-o"></output></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" data-u="${unit}"></label>`;
H.num = (id, label, val, step = 'any', unit = '') =>
  `<label class="ctl num"><span>${label}${unit ? ` <i>${unit}</i>` : ''}</span><input type="number" id="${id}" value="${val}" step="${step}" inputmode="decimal"></label>`;
H.sel = (id, label, opts, val) =>
  `<label class="ctl"><span>${label}</span><select id="${id}">${opts.map(([v, t]) => `<option value="${v}"${String(v) === String(val) ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`;
H.seg = (id, label, opts, val) =>
  `<div class="ctl"><span>${label}</span><div class="seg" id="${id}" data-v="${val}" role="radiogroup">${opts.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(val)}">${t}</button>`).join('')}</div></div>`;
H.chk = (id, label, on) =>
  `<label class="ctl chk"><input type="checkbox" id="${id}"${on ? ' checked' : ''}><span>${label}</span></label>`;
H.V = id => {
  const e = $(id); if (!e) return undefined;
  if (e.classList.contains('seg')) return e.dataset.v;
  if (e.type === 'checkbox') return e.checked;
  if (e.type === 'range' || e.type === 'number') return parseFloat(e.value);
  return e.value;
};
H.N = id => { const v = parseFloat(H.V(id)); return isFinite(v) ? v : 0; };
H.kv = arr => arr.map(([k, v, cls]) => `<div class="kv${cls ? ' ' + cls : ''}"><span>${k}</span><b>${v}</b></div>`).join('');
H.fig = (cls, controls, plot, cap) =>
  `<figure class="fig ${cls || ''}"><div class="fp">${plot}</div><div class="fc">${controls}</div>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;

function outs(host) {
  host.querySelectorAll('input[type=range]').forEach(r => {
    const o = $(r.id + '-o'); if (o && !r.dataset.custom) o.textContent = ' ' + r.value + (r.dataset.u ? ' ' + r.dataset.u : '');
  });
}
H.bind = (host, draw, watchEl) => {
  const run = () => { if (!host.isConnected) return; outs(host); try { draw(); } catch (err) { console.error(err); } };
  host.addEventListener('input', run);
  host.addEventListener('click', e => {
    const b = e.target.closest('.seg button');
    if (!b || !host.contains(b)) return;
    const g = b.parentNode; g.dataset.v = b.dataset.v;
    g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    g.dispatchEvent(new Event('input', {bubbles: true}));
  });
  const el = watchEl || host;
  let lastW = -1;
  const ro = new ResizeObserver(() => { const w = el.clientWidth; if (w !== lastW && lastW !== -1) { lastW = w; run(); } });
  ro.observe(el);
  H.obs.push(ro);
  setTimeout(() => { lastW = el.clientWidth; run(); }, 0);
  return run;
};
H.setSeg = (id, v) => {
  const g = $(id); if (!g) return;
  g.dataset.v = v;
  g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === String(v)));
};

/* ---------- SVG chart ---------- */
function ticks(a, b, n) {
  const r = b - a; if (r <= 0) return [a];
  const s0 = Math.pow(10, Math.floor(Math.log10(r / n))), m = r / n / s0;
  const s = s0 * (m > 5 ? 10 : m > 2 ? 5 : m > 1 ? 2 : 1);
  const out = [];
  for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + 1e-9; v += s) out.push(+v.toFixed(10));
  return out;
}
function logTicks(a, b) {
  const out = [];
  for (let p = Math.floor(Math.log10(a)); p <= Math.ceil(Math.log10(b)); p++) { const v = Math.pow(10, p); if (v >= a * 0.999 && v <= b * 1.001) out.push(v); }
  return out;
}
const tfmt = v => {
  const a = Math.abs(v);
  if (a !== 0 && (a < 0.001 || a >= 1e5)) { const p = Math.round(Math.log10(a)); return Math.abs(v - Math.pow(10, p)) < 1e-12 * a ? `10${sup(p)}` : v.toExponential(0); }
  return String(+v.toPrecision(4));
};
const sup = p => String(p).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'['0123456789-'.indexOf(c)]).join('');
let clipN = 0;
H.chart = (svg, o) => {
  const W = Math.max(260, svg.clientWidth || svg.parentNode.clientWidth || 600);
  const Ht = o.h || Math.round(clamp(W * 0.56, 230, 390));
  svg.setAttribute('viewBox', `0 0 ${W} ${Ht}`);
  svg.setAttribute('height', Ht);
  const hasLab = (o.series || []).some(s => s.lab && !s.labAt);
  const m = {l: 54, r: o.r != null ? o.r : (hasLab ? Math.min(110, Math.max(70, W * 0.16)) : 16), t: 12, b: 42};
  const [x0, x1] = o.x, [y0, y1] = o.y;
  const tx = v => o.xlog ? Math.log10(v) : v, ty = v => o.ylog ? Math.log10(v) : v;
  const pw = W - m.l - m.r, ph = Ht - m.t - m.b;
  const sx = v => m.l + (tx(v) - tx(x0)) / (tx(x1) - tx(x0)) * pw;
  const sy = v => m.t + ph - (ty(v) - ty(y0)) / (ty(y1) - ty(y0)) * ph;
  const ix = px => { const t = tx(x0) + (px - m.l) / pw * (tx(x1) - tx(x0)); return o.xlog ? Math.pow(10, t) : t; };
  const iy = py => { const t = ty(y0) + (m.t + ph - py) / ph * (ty(y1) - ty(y0)); return o.ylog ? Math.pow(10, t) : t; };
  const id = 'clp' + (++clipN);
  let s = `<defs><clipPath id="${id}"><rect x="${m.l}" y="${m.t}" width="${pw}" height="${ph}"/></clipPath></defs>`;
  const xt = o.xlog ? logTicks(x0, x1) : ticks(x0, x1, Math.max(3, Math.round(pw / 75)));
  const yt = o.ylog ? logTicks(y0, y1) : ticks(y0, y1, Math.max(3, Math.round(ph / 50)));
  if (o.bands) s += `<g clip-path="url(#${id})">${o.bands(sx, sy, m, W, Ht)}</g>`;
  xt.forEach(v => { const X = sx(v); s += `<line class="gr" x1="${X}" x2="${X}" y1="${m.t}" y2="${m.t + ph}"/><text class="tk" x="${X}" y="${m.t + ph + 16}" text-anchor="middle">${o.xf ? o.xf(v) : tfmt(v)}</text>`; });
  yt.forEach(v => { const Y = sy(v); s += `<line class="gr" x1="${m.l}" x2="${m.l + pw}" y1="${Y}" y2="${Y}"/><text class="tk" x="${m.l - 6}" y="${Y + 4}" text-anchor="end">${o.yf ? o.yf(v) : tfmt(v)}</text>`; });
  s += `<rect class="ax" x="${m.l}" y="${m.t}" width="${pw}" height="${ph}"/>`;
  if (o.xl) s += `<text class="al" x="${m.l + pw / 2}" y="${Ht - 6}" text-anchor="middle">${o.xl}</text>`;
  if (o.yl) s += `<text class="al" transform="translate(13 ${m.t + ph / 2}) rotate(-90)" text-anchor="middle">${o.yl}</text>`;
  s += `<g clip-path="url(#${id})">`;
  (o.vl || []).forEach(v => { if (v.x < Math.min(x0, x1) || v.x > Math.max(x0, x1)) return; const X = sx(v.x); s += `<line x1="${X}" x2="${X}" y1="${m.t}" y2="${m.t + ph}" stroke="${v.c || 'var(--mut)'}" stroke-dasharray="4 4" stroke-width="1.2"/>`; });
  (o.hl || []).forEach(v => { const Y = sy(v.y); s += `<line x1="${m.l}" x2="${m.l + pw}" y1="${Y}" y2="${Y}" stroke="${v.c || 'var(--mut)'}" stroke-dasharray="4 4" stroke-width="1.2"/>`; });
  const labs = [];
  (o.series || []).forEach(se => {
    const pts = se.d.filter(p => isFinite(p[0]) && isFinite(p[1]) && (!o.ylog || p[1] > 0) && (!o.xlog || p[0] > 0));
    if (pts.length < 2) return;
    const dd = pts.map((p, i) => (i ? 'L' : 'M') + sx(p[0]).toFixed(1) + ' ' + clamp(sy(p[1]), -5000, 5000).toFixed(1)).join('');
    if (se.fill) s += `<path d="${dd}L${sx(pts[pts.length - 1][0])} ${sy(o.ylog ? y0 : Math.max(y0, 0))}L${sx(pts[0][0])} ${sy(o.ylog ? y0 : Math.max(y0, 0))}Z" fill="${se.c}" opacity="${se.fill}" stroke="none"/>`;
    s += `<path d="${dd}" fill="none" stroke="${se.c}" stroke-width="${se.w || 2.4}" ${se.dash ? `stroke-dasharray="${se.dash}"` : ''} opacity="${se.op || 1}" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (se.lab) {
      let p = pts[pts.length - 1];
      if (se.labAt != null) { p = pts.reduce((a, b) => Math.abs(b[0] - se.labAt) < Math.abs(a[0] - se.labAt) ? b : a); }
      labs.push({x: sx(p[0]), y: clamp(sy(p[1]), m.t + 8, m.t + ph - 4), t: se.lab, c: se.c, inside: se.labAt != null, op: se.op});
    }
  });
  (o.pts || []).forEach(p => { s += `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="${p.r || 4.5}" fill="${p.c || 'var(--mag)'}" stroke="var(--bg)" stroke-width="1.5"/>`; });
  s += `</g>`;
  (o.vl || []).forEach(v => { if (!v.lab || v.x < Math.min(x0, x1) || v.x > Math.max(x0, x1)) return; const X = sx(v.x); const right = X < m.l + pw * 0.75; s += `<text class="lb" x="${X + (right ? 5 : -5)}" y="${m.t + 14 + (v.dy || 0)}" text-anchor="${right ? 'start' : 'end'}" fill="${v.c || 'var(--mut)'}">${v.lab}</text>`; });
  (o.hl || []).forEach(v => { if (!v.lab) return; s += `<text class="lb" x="${m.l + 6}" y="${sy(v.y) - 5}" fill="${v.c || 'var(--mut)'}">${v.lab}</text>`; });
  (o.pts || []).forEach(p => { if (!p.lab) return; const X = sx(p.x), right = X < m.l + pw * 0.7; s += `<text class="lb strong" x="${X + (right ? 8 : -8)}" y="${sy(p.y) - 8}" text-anchor="${right ? 'start' : 'end'}">${p.lab}</text>`; });
  // end labels with collision avoidance
  const ends = labs.filter(l => !l.inside).sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 15) ends[i].y = ends[i - 1].y + 15;
  ends.forEach(l => { s += `<text class="lb strong" x="${m.l + pw + 6}" y="${l.y + 4}" fill="${l.c}" opacity="${l.op && l.op < 0.6 ? 0.8 : 1}">${l.t}</text>`; });
  labs.filter(l => l.inside).forEach(l => { s += `<text class="lb strong halo" x="${l.x + 6}" y="${l.y - 7}" fill="${l.c}">${l.t}</text>`; });
  if (o.extra) s += o.extra(sx, sy, m, W, Ht);
  svg.innerHTML = s;
  return {sx, sy, ix, iy, m, W, H: Ht, pw, ph};
};
H.range = (a, b, n) => { const o = []; for (let i = 0; i <= n; i++) o.push(a + (b - a) * i / n); return o; };
H.logRange = (a, b, n) => { const o = []; for (let i = 0; i <= n; i++) o.push(a * Math.pow(b / a, i / n)); return o; };

/* ---------- photon beam teaching model ---------- */
const BEAMS = {
  co: {n: 'Co-60', dm: 0.5, mu: 0.0331, ds: 0.35, ssd: 80, pen: 0.55},
  x6: {n: '6 MV', dm: 1.5, mu: 0.0291, ds: 0.20, ssd: 100, pen: 0.22},
  x10: {n: '10 MV', dm: 2.5, mu: 0.0231, ds: 0.14, ssd: 100, pen: 0.25},
  x18: {n: '18 MV', dm: 3.2, mu: 0.0159, ds: 0.12, ssd: 100, pen: 0.28}
};
H.BEAMS = BEAMS;
const muEff = (b, fs) => b.mu * (1 - 0.3 * Math.log(clamp(fs, 2, 40) / 10));
H.muEff = muEff;
const buildup = (b, d, fs) => {
  const ds = Math.min(0.9, b.ds + 0.006 * (fs - 10));
  if (d >= b.dm) return 1;
  const t = Math.max(0, d) / b.dm;
  return ds + (1 - ds) * (1 - Math.pow(1 - t, 2.2));
};
H.tmr = (b, d, fs) => buildup(b, d, fs) * Math.exp(-muEff(b, fs) * Math.max(0, d - b.dm));
H.pdd = (b, d, fs, ssd) => 100 * H.tmr(b, d, fs) * Math.pow((ssd + b.dm) / (ssd + d), 2);
const energySeg = (id, val, keys = ['co', 'x6', 'x10', 'x18']) => H.seg(id, 'Beam', keys.map(k => [k, BEAMS[k].n]), val);
H.energySeg = energySeg;
const SER = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)'];
H.SER = SER;
const NOTE = '<p class="note">Teaching model fitted to typical published beam data. Use measured data from your own machine for clinical work.</p>';
H.NOTE = NOTE;

/* =========================================================
   PART 1
   ========================================================= */

/* Decay and equilibrium */
F.decay = host => {
  const tmap = v => Math.pow(10, v); // slider is log10(hours)
  host.innerHTML = H.fig('', `
    <div class="ctl"><span>Presets</span><div class="chips">
      <button type="button" data-p="66,6.02">Mo-99 → Tc-99m</button>
      <button type="button" data-p="252288,64.1">Sr-90 → Y-90</button>
      <button type="button" data-p="14016000,91.8">Ra-226 → Rn-222</button>
      <button type="button" data-p="2,6.02">Short parent</button></div></div>
    ${H.sl('dk1', 'Parent half-life', -0.5, 7.2, 0.01, Math.log10(66), '')}
    ${H.sl('dk2', 'Daughter half-life', -0.5, 4, 0.01, Math.log10(6.02), '')}
    <div class="ro" id="dk-ro"></div>`,
    `<svg id="dk-svg" class="chart" role="img" aria-label="Parent and daughter activity versus time"></svg>`,
    'Activities relative to the initial parent activity. Branching ratio taken as 1.');
  host.querySelector('.chips').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const [a, c] = b.dataset.p.split(',').map(Number);
    $('dk1').value = Math.log10(a); $('dk2').value = Math.log10(c);
    $('dk1').dispatchEvent(new Event('input', {bubbles: true}));
  });
  ['dk1', 'dk2'].forEach(i => $(i).dataset.custom = 1);
  const tlabel = h => h < 48 ? fmt(h) + ' h' : h < 24 * 730 ? fmt(h / 24) + ' d' : fmt(h / 8766) + ' y';
  const draw = () => {
    const T1 = tmap(H.N('dk1')), T2 = tmap(H.N('dk2'));
    $('dk1-o').textContent = ' ' + tlabel(T1); $('dk2-o').textContent = ' ' + tlabel(T2);
    const l1 = Math.LN2 / T1, l2 = Math.LN2 / T2;
    const same = Math.abs(l1 - l2) / l2 < 1e-3;
    const tmax = same ? 1 / l1 : Math.log(l2 / l1) / (l2 - l1);
    const xmax = Math.max(3 * tmax, 4 * Math.min(T1, T2));
    const ts = H.range(0, xmax, 240);
    const A1 = t => Math.exp(-l1 * t);
    const A2 = t => same ? l1 * t * Math.exp(-l1 * t) : l2 / (l2 - l1) * (Math.exp(-l1 * t) - Math.exp(-l2 * t));
    const sc = xmax > 24 * 730 ? 8766 : xmax > 96 ? 24 : 1, un = sc === 8766 ? 'years' : sc === 24 ? 'days' : 'hours';
    const ymax = Math.max(1, ...ts.map(A2)) * 1.12;
    H.chart($('dk-svg'), {
      x: [0, xmax / sc], y: [0, ymax], xl: `Time (${un})`, yl: 'Relative activity',
      series: [
        {d: ts.map(t => [t / sc, A1(t)]), c: SER[0], lab: 'Parent'},
        {d: ts.map(t => [t / sc, A2(t)]), c: SER[1], lab: 'Daughter'}
      ],
      vl: [{x: tmax / sc, lab: 't max', c: 'var(--mut)'}]
    });
    let kind, ratio = '–';
    if (T1 > 50 * T2) { kind = 'Secular equilibrium'; ratio = fmt(l2 / (l2 - l1), 3); }
    else if (T1 > T2) { kind = 'Transient equilibrium'; ratio = fmt(l2 / (l2 - l1), 3); }
    else kind = 'No equilibrium';
    $('dk-ro').innerHTML = H.kv([['Regime', kind, 'hl'], ['Daughter peaks at', tlabel(tmax)], ['Equilibrium A₂/A₁', ratio]]);
  };
  H.bind(host, draw);
};

/* X-ray spectrum */
F.spectrum = host => {
  const muAl = [[5, 193], [10, 26.2], [15, 7.96], [20, 3.44], [30, 1.128], [40, 0.5685], [50, 0.3681], [60, 0.2778], [80, 0.2018], [100, 0.1704], [150, 0.1378], [200, 0.1223]];
  host.innerHTML = H.fig('', `
    ${H.sl('sp-kv', 'Tube voltage', 40, 150, 1, 100, 'kVp')}
    ${H.sl('sp-al', 'Total filtration', 0, 8, 0.1, 2.5, 'mm Al')}
    <div class="ro" id="sp-ro"></div>`,
    `<svg id="sp-svg" class="chart" role="img" aria-label="X-ray energy fluence spectrum"></svg>`,
    'Energy fluence per keV. Dashed: unfiltered Kramers spectrum. Tungsten target.');
  const draw = () => {
    const kv = H.N('sp-kv'), al = H.N('sp-al') / 10; // cm
    const Es = H.range(5, kv, 300);
    const filt = E => Math.exp(-interpLog(muAl, E) * 2.699 * al);
    const lines = E => {
      if (kv <= 69.5) return 0;
      const a = 0.55 * Math.pow((kv - 69.5) / 69.5, 1.3);
      return a * Math.exp(-((E - 59.3) ** 2) / 1.2) + 0.25 * a * Math.exp(-((E - 67.2) ** 2) / 1.2);
    };
    const un = E => (kv - E) / kv; // normalized Kramers
    const tot = E => (un(E) + lines(E) * (1 - E / kv * 0.3)) * filt(E);
    const fil = Es.map(E => [E, tot(E)]);
    // mean photon energy
    let n = 0, ne = 0;
    fil.forEach(([E, p]) => { n += p / E; ne += p; });
    const mean = ne / n;
    const ymax = Math.max(0.3, Math.min(1.6, Math.max(...fil.map(p => p[1])) * 1.15));
    H.chart($('sp-svg'), {
      x: [0, 150], y: [0, ymax], xl: 'Photon energy (keV)', yl: 'Relative energy fluence',
      series: [
        {d: Es.map(E => [E, un(E)]), c: 'var(--mut)', dash: '5 5', w: 1.6},
        {d: fil, c: SER[0], lab: 'Filtered', fill: 0.14}
      ],
      vl: [{x: mean, lab: 'mean ' + mean.toFixed(0) + ' keV', c: SER[1]}, ...(kv > 69.5 ? [{x: 59.3, lab: 'Kα', c: SER[2], dy: 16}, {x: 67.2, lab: 'Kβ', c: SER[2], dy: 32}] : [])]
    });
    let tot0 = 0, tot1 = 0; Es.forEach(E => { tot0 += un(E); tot1 += tot(E); });
    $('sp-ro').innerHTML = H.kv([['Max energy', kv + ' keV'], ['Mean photon energy', mean.toFixed(1) + ' keV', 'hl'], ['Energy fluence vs unfiltered', (100 * tot1 / tot0).toFixed(0) + '%']]);
  };
  H.bind(host, draw);
};

/* Linac schematic */
F.linac = host => {
  const P = {
    mod: ['Modulator', 'Stores energy and delivers short high-voltage pulses (microseconds, a few hundred per second) to the RF source and the electron gun.'],
    rf: ['RF source', 'A magnetron (oscillator) or klystron (amplifier) produces about 3 GHz microwave pulses with MW peak power. Waveguides carry them, via a circulator, to the accelerating structure.'],
    gun: ['Electron gun', 'A heated cathode emits electrons, injected in pulses into the accelerating structure at about 50 keV (diode or triode gun).'],
    wg: ['Accelerating waveguide', 'A chain of resonant cavities. Electrons ride the RF field and gain energy, approaching the speed of light within the first cavities. Standing-wave or travelling-wave design.'],
    bend: ['Bending magnet', 'A 270° achromatic magnet turns the beam toward the patient and focuses electrons with slightly different energies to the same spot. An energy slit can be included.'],
    tgt: ['X-ray target', 'High-Z transmission target. Electrons produce forward-peaked bremsstrahlung. Retracted in electron mode.'],
    foil: ['Scattering foils', 'In electron mode, dual foils spread the narrow electron beam into a broad, uniform field.'],
    pc: ['Primary collimator', 'Fixed tungsten cone defining the largest possible field (typically a 50 cm diameter circle at isocentre).'],
    ff: ['Flattening filter', 'Conical filter, thick at the centre, that flattens the forward-peaked photon profile at about 10 cm depth. Removed for FFF beams.'],
    ic: ['Monitor ion chambers', 'Dual, independent, sealed transmission chambers. They count monitor units, terminate the beam and monitor dose rate, flatness and symmetry.'],
    jaw: ['Jaws', 'Upper and lower pairs of thick tungsten blocks (Y and X) define rectangular fields; independent jaws allow asymmetric fields and half-beam blocking.'],
    mlc: ['Multileaf collimator', 'Typically 80–160 leaves (5 mm or 2.5 mm at isocentre in the centre) shape conformal fields and modulate IMRT/VMAT fluence. Leaf ends are rounded or focused; interleaf leakage is a few percent or less.'],
    app: ['Electron applicator', 'A cone or open frame ending close to the skin; it limits air scatter. A custom low-melting-point alloy cut-out sets the final field shape.'],
    iso: ['Isocentre', 'The intersection of the gantry, collimator and couch rotation axes, usually 100 cm from the source. Mechanical and radiation isocentres should agree within about 1 mm.']
  };
  host.innerHTML = H.fig('wide', `
    ${H.seg('ln-mode', 'Mode', [['x', 'Photons'], ['e', 'Electrons']], 'x')}
    <div class="info" id="ln-info" aria-live="polite"></div>`,
    `<svg id="ln-svg" viewBox="0 0 810 470" class="diagram" role="img" aria-label="Schematic of a medical linear accelerator"></svg>`,
    'Select a component (click or tab to it, then press Enter). Not to scale.');
  let cur = 'wg';
  const draw = () => {
    const e = H.V('ln-mode') === 'e';
    const g = (id, inner) => `<g class="hot${cur === id ? ' on' : ''}" data-id="${id}" tabindex="0" role="button" aria-label="${P[id][0]}">${inner}</g>`;
    let s = `<defs><linearGradient id="beamx" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${e ? 'var(--c2)' : 'var(--yel)'}" stop-opacity=".75"/><stop offset="1" stop-color="${e ? 'var(--c2)' : 'var(--yel)'}" stop-opacity=".1"/></linearGradient>
      <linearGradient id="metal" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--m1)"/><stop offset="1" stop-color="var(--m2)"/></linearGradient></defs>`;
    // gantry body
    s += `<path d="M20 70 H640 a40 40 0 0 1 40 40 V250 a20 20 0 0 1 -20 20 H520 V140 H20 Z" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/>`;
    // beam fan
    const fanW = e ? 70 : 120, fanTop = e ? 228 : 236;
    s += `<path d="M600 ${fanTop} L${600 - fanW} 420 L${600 + fanW} 420 Z" fill="url(#beamx)"/>`;
    s += g('mod', `<rect x="34" y="18" width="120" height="40" rx="6" fill="url(#metal)" stroke="var(--ink)"/><text class="dl" x="94" y="43" text-anchor="middle">Modulator</text>`);
    s += g('rf', `<rect x="196" y="18" width="150" height="40" rx="6" fill="url(#metal)" stroke="var(--ink)"/><text class="dl" x="271" y="43" text-anchor="middle">Klystron / magnetron</text>`);
    s += `<path d="M154 38 H196" stroke="var(--ink)" stroke-width="2"/><path d="M271 58 V84" stroke="var(--c3)" stroke-width="6"/><text class="dl sm" x="280" y="76">RF</text>`;
    s += g('gun', `<rect x="40" y="88" width="56" height="36" rx="5" fill="url(#metal)" stroke="var(--ink)"/><text class="dl" x="68" y="110" text-anchor="middle">Gun</text>`);
    let cav = ''; for (let x = 120; x < 540; x += 22) cav += `<line x1="${x}" x2="${x}" y1="92" y2="120" stroke="var(--ink)" stroke-opacity=".35"/>`;
    s += g('wg', `<rect x="100" y="90" width="450" height="32" rx="6" fill="var(--wg)" stroke="var(--ink)"/>${cav}<text class="dl" x="325" y="141" text-anchor="middle">Accelerating waveguide</text>`);
    // electron path
    s += `<path d="M96 106 H560 C 640 106, 650 40, 600 40 C 550 40, 560 140, 600 160 V 196" fill="none" stroke="var(--mag)" stroke-width="3" stroke-dasharray="7 5"/>`;
    s += g('bend', `<circle cx="603" cy="92" r="46" fill="none" stroke="var(--ink)" stroke-width="12" stroke-opacity=".18"/><circle cx="603" cy="92" r="46" fill="none" stroke="var(--ink)" stroke-width="2"/><text class="dl" x="660" y="40">Bending magnet 270°</text>`);
    if (!e) s += g('tgt', `<rect x="586" y="196" width="28" height="8" fill="var(--c3)" stroke="var(--ink)"/><text class="dl" x="630" y="205">Target</text>`);
    s += g('pc', `<path d="M560 208 H590 L585 232 H560 Z M640 208 H610 L615 232 H640 Z" fill="url(#metal)" stroke="var(--ink)"/><text class="dl" x="650" y="226">Primary collimator</text>`);
    if (!e) s += g('ff', `<path d="M582 252 L600 236 L618 252 Z" fill="var(--c4)" stroke="var(--ink)"/><text class="dl" x="650" y="252">Flattening filter</text>`);
    else s += g('foil', `<line x1="584" x2="616" y1="212" y2="212" stroke="var(--c2)" stroke-width="3"/><line x1="580" x2="620" y1="248" y2="248" stroke="var(--c2)" stroke-width="3"/><text class="dl" x="650" y="252">Scattering foils</text>`);
    s += g('ic', `<rect x="570" y="262" width="60" height="14" rx="3" fill="var(--bg)" stroke="var(--ink)"/><line x1="575" x2="625" y1="269" y2="269" stroke="var(--ink)" stroke-dasharray="3 3"/><text class="dl" x="650" y="275">Monitor chambers</text>`);
    s += g('jaw', `<rect x="520" y="288" width="64" height="20" fill="url(#metal)" stroke="var(--ink)"/><rect x="616" y="288" width="64" height="20" fill="url(#metal)" stroke="var(--ink)"/><text class="dl" x="690" y="303">Jaws</text>`);
    let lv = ''; for (let i = 0; i < 7; i++) lv += `<rect x="${522 + i * 8}" y="${318}" width="7" height="18" fill="url(#metal)" stroke="var(--ink)" stroke-width=".7"/><rect x="${630 + i * 8}" y="318" width="7" height="18" fill="url(#metal)" stroke="var(--ink)" stroke-width=".7"/>`;
    if (!e) s += g('mlc', `${lv}<text class="dl" x="690" y="333">MLC</text>`);
    if (e) s += g('app', `<path d="M548 300 L548 405 L566 405 L566 310 Z M652 300 L652 405 L634 405 L634 310 Z" fill="url(#metal)" stroke="var(--ink)"/><text class="dl" x="672" y="380">Applicator</text>`);
    s += `<rect x="470" y="436" width="270" height="12" rx="4" fill="var(--soft)" stroke="var(--line)"/><text class="dl sm" x="480" y="465">Couch</text>`;
    s += g('iso', `<circle cx="600" cy="420" r="7" fill="none" stroke="var(--mag)" stroke-width="2"/><path d="M588 420 H612 M600 408 V432" stroke="var(--mag)" stroke-width="2"/><text class="dl" x="430" y="424">Isocentre</text>`);
    $('ln-svg').innerHTML = s;
    if ((e && ['tgt', 'ff', 'mlc'].includes(cur)) || (!e && ['foil', 'app'].includes(cur))) cur = 'wg';
    $('ln-info').innerHTML = `<b>${P[cur][0]}</b><p>${P[cur][1]}</p>`;
  };
  const pick = t => { const g = t.closest('.hot'); if (g) { cur = g.dataset.id; draw(); } };
  $('ln-svg').addEventListener('click', ev => pick(ev.target));
  $('ln-svg').addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); const id = ev.target.closest('.hot')?.dataset.id; pick(ev.target); if (id) $('ln-svg').querySelector(`[data-id="${id}"]`)?.focus(); } });
  H.bind(host, draw);
};

/* Attenuation */
F.attenuation = host => {
  host.innerHTML = H.fig('', `
    ${H.sl('at-mu', 'Linear attenuation coefficient μ', 0.02, 1, 0.01, 0.2, 'cm⁻¹')}
    ${H.sl('at-k', 'Broad-beam build-up (k in B = 1 + kμx)', 0, 1.5, 0.05, 0.6, '')}
    ${H.sl('at-x', 'Absorber thickness', 0, 40, 0.5, 10, 'cm')}
    ${H.chk('at-log', 'Logarithmic axis', false)}
    <div class="ro" id="at-ro"></div>`,
    `<svg id="at-svg" class="chart" role="img" aria-label="Transmission through an absorber"></svg>`,
    'Narrow beam: pure exponential. Broad beam: scattered photons add to the transmitted signal.');
  const draw = () => {
    const mu = H.N('at-mu'), k = H.N('at-k'), x = H.N('at-x'), lg = H.V('at-log');
    const hvl = Math.LN2 / mu, tvl = Math.LN10 / mu, xm = Math.max(5 * hvl, x * 1.1);
    const xs = H.range(0, xm, 200);
    const nb = t => Math.exp(-mu * t), bb = t => Math.min(1, (1 + k * mu * t) * Math.exp(-mu * t));
    H.chart($('at-svg'), {
      x: [0, xm], y: lg ? [Math.max(1e-4, nb(xm) * 0.5), 1] : [0, 1.05], ylog: lg, xl: 'Thickness (cm)', yl: 'Transmission I/I₀',
      series: [{d: xs.map(t => [t, nb(t)]), c: SER[0], lab: 'Narrow'}, {d: xs.map(t => [t, bb(t)]), c: SER[1], lab: 'Broad', dash: '6 4'}],
      vl: [{x: hvl, lab: 'HVL'}, {x: tvl, lab: 'TVL', dy: 16}],
      pts: [{x, y: nb(x)}]
    });
    $('at-ro').innerHTML = H.kv([['HVL', fmt(hvl) + ' cm'], ['TVL', fmt(tvl) + ' cm'], ['Narrow-beam transmission', (100 * nb(x)).toPrecision(3) + '%', 'hl'], ['Broad-beam transmission', (100 * bb(x)).toPrecision(3) + '%']]);
  };
  H.bind(host, draw);
};

/* Interaction dominance map */
F.dominance = host => {
  const pe = [[1, 0.0045], [6, 0.025], [8, 0.03], [13, 0.05], [20, 0.08], [30, 0.13], [50, 0.28], [82, 0.5], [100, 0.7]];
  const pp = [[1, 100], [3, 50], [6, 28], [8, 22], [13, 15], [20, 11], [30, 8.5], [50, 6.2], [82, 4.8], [100, 4.3]];
  host.innerHTML = H.fig('', `
    <p class="hint">Click anywhere on the map to identify the dominant interaction.</p>
    <div class="ro" id="dm-ro"></div>`,
    `<svg id="dm-svg" class="chart click" role="img" aria-label="Dominant photon interaction by energy and atomic number"></svg>`,
    'Lines mark where two processes are equally probable (approximate).');
  let sel = {E: 2, Z: 7.4};
  let sc;
  const zAt = (tab, E) => { // invert E(Z) to Z(E) by scan
    let best = null;
    for (let z = 1; z <= 100; z += 0.25) { const e = interpLog(tab.map(([a, b]) => [a, b]), z); if (best === null || Math.abs(Math.log(e / E)) < Math.abs(Math.log(best.e / E))) best = {z, e}; }
    return best.z;
  };
  const draw = () => {
    const zs = H.range(1, 100, 200);
    const peC = zs.map(z => [interpLog(pe, z), z]), ppC = zs.map(z => [interpLog(pp, z), z]);
    sc = H.chart($('dm-svg'), {
      x: [0.01, 100], y: [0, 100], xlog: true, xl: 'Photon energy (MeV)', yl: 'Atomic number Z of absorber', r: 16,
      xf: v => v >= 1 ? String(v) : String(v),
      series: [{d: peC, c: 'var(--ink)', w: 2.2}, {d: ppC, c: 'var(--ink)', w: 2.2}],
      hl: [{y: 7.4, lab: 'Soft tissue, Z ≈ 7.4', c: SER[1]}, {y: 82, lab: 'Lead, Z = 82', c: SER[1]}],
      vl: [{x: 0.06, lab: 'kV imaging', c: SER[3], dy: 40}, {x: 1.25, lab: 'Co-60', c: SER[3], dy: 40}],
      pts: [{x: sel.E, y: sel.Z, c: 'var(--mag)', r: 6}],
      extra: (sx, sy) => `<text class="rg" x="${sx(0.016)}" y="${sy(55)}">Photoelectric</text><text class="rg" x="${sx(0.25)}" y="${sy(30)}">Compton</text><text class="rg" x="${sx(18)}" y="${sy(70)}" text-anchor="middle">Pair</text>`
    });
    const zpe = interpLog(pe, sel.Z), zpp = interpLog(pp, sel.Z);
    const dom = sel.E < zpe ? 'Photoelectric effect' : sel.E > zpp ? 'Pair production' : 'Compton scattering';
    $('dm-ro').innerHTML = H.kv([['Energy', fmt(sel.E) + ' MeV'], ['Atomic number', sel.Z.toFixed(1)], ['Dominant', dom, 'hl']]);
  };
  $('dm-svg').addEventListener('click', ev => {
    if (!sc) return;
    const r = $('dm-svg').getBoundingClientRect(), k = sc.W / r.width;
    const px = (ev.clientX - r.left) * k, py = (ev.clientY - r.top) * k;
    sel = {E: clamp(sc.ix(px), 0.01, 100), Z: clamp(sc.iy(py), 1, 100)};
    draw();
  });
  H.bind(host, draw);
};

/* Compton kinematics */
F.compton = host => {
  host.innerHTML = H.fig('', `
    ${H.sl('cp-e', 'Incident photon energy', 0, 100, 0.5, 70, '')}
    ${H.sl('cp-t', 'Scattering angle θ', 0, 180, 1, 90, '°')}
    <div class="ro" id="cp-ro"></div>`,
    `<svg id="cp-svg" class="chart" role="img" aria-label="Compton scattered photon and electron energy versus angle"></svg>`,
    'Energy shared between the scattered photon and the recoil electron.');
  $('cp-e').dataset.custom = 1;
  const draw = () => {
    const E = 0.01 * Math.pow(10, H.N('cp-e') / 100 * 3.3), th = H.N('cp-t');
    $('cp-e-o').textContent = ' ' + fmt(E) + ' MeV';
    const a = E / 0.511;
    const hv = t => E / (1 + a * (1 - Math.cos(t * Math.PI / 180)));
    const ts = H.range(0, 180, 180);
    H.chart($('cp-svg'), {
      x: [0, 180], y: [0, E * 1.08], xl: 'Scattering angle θ (degrees)', yl: 'Energy (MeV)',
      series: [{d: ts.map(t => [t, hv(t)]), c: SER[0], lab: 'Photon hν′'}, {d: ts.map(t => [t, E - hv(t)]), c: SER[1], lab: 'Electron T'}],
      pts: [{x: th, y: hv(th)}, {x: th, y: E - hv(th), c: SER[1]}],
      vl: [{x: th}]
    });
    $('cp-ro').innerHTML = H.kv([['Scattered photon', fmt(hv(th)) + ' MeV', 'hl'], ['Recoil electron', fmt(E - hv(th)) + ' MeV'], ['Max electron energy (θ = 180°)', fmt(E * 2 * a / (1 + 2 * a)) + ' MeV']]);
  };
  H.bind(host, draw);
};

/* Kerma and dose */
F.kerma = host => {
  host.innerHTML = H.fig('', `
    ${H.sl('km-mu', 'Photon attenuation μ', 0.02, 0.1, 0.005, 0.05, 'cm⁻¹')}
    ${H.sl('km-r', 'Secondary electron range', 0.2, 4, 0.1, 1.5, 'cm')}
    <div class="ro" id="km-ro"></div>`,
    `<svg id="km-svg" class="chart" role="img" aria-label="Collision kerma and absorbed dose versus depth"></svg>`,
    'Simplified model: D(d) = K₀ μ′/(μ′−μ) (e^−μd − e^−μ′d), with μ′ = 4/range.');
  const draw = () => {
    const mu = H.N('km-mu'), R = H.N('km-r'), mp = 4 / R;
    const xm = Math.max(10, R * 6);
    const xs = H.range(0, xm, 240);
    const K = d => Math.exp(-mu * d), D = d => mp / (mp - mu) * (Math.exp(-mu * d) - Math.exp(-mp * d));
    const dmax = Math.log(mp / mu) / (mp - mu), beta = mp / (mp - mu);
    H.chart($('km-svg'), {
      x: [0, xm], y: [0, 1.1], xl: 'Depth (cm)', yl: 'Relative value',
      series: [{d: xs.map(d => [d, K(d)]), c: SER[1], lab: 'K col', dash: '6 4'}, {d: xs.map(d => [d, D(d)]), c: SER[0], lab: 'Dose'}],
      vl: [{x: dmax, lab: 'd max'}],
      bands: (sx, sy, m) => `<rect x="${sx(0)}" y="${m.t}" width="${sx(dmax) - sx(0)}" height="${sy(0) - m.t}" fill="var(--yel)" opacity=".22"/><text class="lb" x="${(sx(0) + sx(dmax)) / 2}" y="${sy(0.08)}" text-anchor="middle">build-up</text><text class="lb" x="${sx(Math.min(xm * 0.75, dmax + R * 3))}" y="${sy(0.08)}" text-anchor="middle">transient CPE</text>`
    });
    $('km-ro').innerHTML = H.kv([['d max', fmt(dmax) + ' cm', 'hl'], ['β = D/K col beyond d max', fmt(beta, 3)]]);
  };
  H.bind(host, draw);
};

/* TG-51 calculator */
F.tg51 = host => {
  host.innerHTML = H.fig('calc', `
    <div class="grid2">
    ${H.num('tg-m', 'Raw reading M raw', 20.15, 0.01, 'nC')}
    ${H.num('tg-t', 'Temperature', 21.5, 0.1, '°C')}
    ${H.num('tg-p', 'Pressure', 100.8, 0.1, 'kPa')}
    ${H.num('tg-pion', 'P ion', 1.003, 0.001)}
    ${H.num('tg-ppol', 'P pol', 1.001, 0.001)}
    ${H.num('tg-pel', 'P elec', 1.000, 0.001)}
    ${H.num('tg-n', 'N D,w (Co-60)', 5.394, 0.001, 'cGy/nC')}
    ${H.num('tg-kq', 'k Q', 0.992, 0.001)}
    ${H.num('tg-mu', 'Monitor units delivered', 100, 1, 'MU')}
    ${H.num('tg-pdd', 'PDD at 10 cm (SSD 100)', 66.5, 0.1, '%')}
    </div>`,
    `<div class="steps" id="tg-steps"></div>`,
    'Sample values for a Farmer-type chamber in a 6 MV beam, 10 × 10 cm², SSD 100 cm, chamber at 10 cm.');
  const draw = () => {
    const g = i => H.N(i);
    const ptp = (273.2 + g('tg-t')) / 295.2 * 101.33 / g('tg-p');
    const M = g('tg-m') * ptp * g('tg-pion') * g('tg-ppol') * g('tg-pel');
    const D10 = M * g('tg-kq') * g('tg-n');
    const perMU10 = D10 / g('tg-mu');
    const dmax = perMU10 / (g('tg-pdd') / 100);
    const dev = (dmax - 1) * 100;
    $('tg-steps').innerHTML = `
      <ol class="calc-steps">
        <li><span>Temperature–pressure correction</span><b>P TP = ${ptp.toFixed(4)}</b></li>
        <li><span>Fully corrected reading M = M raw · P TP · P ion · P pol · P elec</span><b>${M.toFixed(3)} nC</b></li>
        <li><span>Dose to water at 10 cm: M · k Q · N D,w</span><b>${D10.toFixed(2)} cGy</b></li>
        <li><span>Per monitor unit at 10 cm</span><b>${perMU10.toFixed(4)} cGy/MU</b></li>
        <li class="big"><span>Output at d max (÷ PDD)</span><b>${dmax.toFixed(4)} cGy/MU</b></li>
      </ol>
      <p class="verdict ${Math.abs(dev) <= 1 ? 'ok' : Math.abs(dev) <= 2 ? 'warn' : 'bad'}">Against the 1.000 cGy/MU standard: ${dev >= 0 ? '+' : ''}${dev.toFixed(2)}%. ${Math.abs(dev) <= 1 ? 'Within the 1% annual tolerance.' : Math.abs(dev) <= 2 ? 'Outside 1%: investigate and adjust.' : 'Large deviation: check the set-up before adjusting the machine.'}</p>`;
  };
  H.bind(host, draw);
};

/* =========================================================
   PART 2
   ========================================================= */

F.pdd = host => {
  host.innerHTML = H.fig('', `
    ${energySeg('pd-e', 'x6')}
    ${H.sl('pd-fs', 'Field size (square, at surface)', 3, 40, 1, 10, 'cm')}
    ${H.sl('pd-ssd', 'SSD', 70, 130, 5, 100, 'cm')}
    ${H.chk('pd-all', 'Compare all energies', true)}
    <div class="ro" id="pd-ro"></div>${NOTE}`,
    `<svg id="pd-svg" class="chart" role="img" aria-label="Percentage depth dose curves"></svg>`, '');
  const draw = () => {
    const k = H.V('pd-e'), b = BEAMS[k], fs = H.N('pd-fs'), ssd = H.N('pd-ssd'), all = H.V('pd-all');
    const ds = H.range(0, 30, 300);
    const series = [];
    if (all) Object.keys(BEAMS).forEach((kk, i) => { if (kk !== k) series.push({d: ds.map(d => [d, H.pdd(BEAMS[kk], d, fs, ssd)]), c: SER[i], w: 1.5, op: 0.45, lab: BEAMS[kk].n}); });
    const ki = Object.keys(BEAMS).indexOf(k);
    series.push({d: ds.map(d => [d, H.pdd(b, d, fs, ssd)]), c: SER[ki], w: 3.2, lab: b.n});
    H.chart($('pd-svg'), {x: [0, 30], y: [0, 110], xl: 'Depth in water (cm)', yl: 'PDD (%)', series, vl: [{x: b.dm, lab: 'd max'}], pts: [{x: 10, y: H.pdd(b, 10, fs, ssd), c: SER[ki]}]});
    const F_ = Math.pow((ssd + b.dm) / (100 + b.dm), 2) * Math.pow((100 + 10) / (ssd + 10), 2);
    $('pd-ro').innerHTML = H.kv([['d max', b.dm + ' cm'], ['PDD at 5 cm', H.pdd(b, 5, fs, ssd).toFixed(1) + '%'], ['PDD at 10 cm', H.pdd(b, 10, fs, ssd).toFixed(1) + '%', 'hl'], ['PDD at 20 cm', H.pdd(b, 20, fs, ssd).toFixed(1) + '%'], ['Surface dose', H.pdd(b, 0, fs, ssd).toFixed(0) + '%'], ['Mayneord F (10 cm, 100 → ' + ssd + ' cm)', F_.toFixed(3)]]);
  };
  H.bind(host, draw);
};

F.tmr = host => {
  host.innerHTML = H.fig('', `
    ${energySeg('tm-e', 'x6', ['x6', 'x10', 'x18'])}
    ${H.sl('tm-d', 'Depth of interest', 0, 30, 0.5, 10, 'cm')}
    <div class="ro" id="tm-ro"></div>${NOTE}`,
    `<svg id="tm-svg" class="chart" role="img" aria-label="TMR curves for several field sizes compared with PDD"></svg>`,
    'Solid: TMR for field sizes at depth. Dashed: PDD/100 for 10 × 10 cm² at SSD 100 cm.');
  const draw = () => {
    const b = BEAMS[H.V('tm-e')], d = H.N('tm-d');
    const ds = H.range(0, 30, 240);
    const fss = [5, 10, 20, 30];
    const series = fss.map((f, i) => ({d: ds.map(x => [x, H.tmr(b, x, f)]), c: SER[i], lab: f + ' × ' + f}));
    series.push({d: ds.map(x => [x, H.pdd(b, x, 10, 100) / 100]), c: 'var(--ink)', dash: '6 4', w: 1.8, lab: 'PDD 10×10'});
    H.chart($('tm-svg'), {x: [0, 30], y: [0, 1.1], xl: 'Depth (cm)', yl: 'TMR', series, vl: [{x: d}], pts: [{x: d, y: H.tmr(b, d, 10), c: SER[1]}, {x: d, y: H.pdd(b, d, 10, 100) / 100, c: 'var(--ink)'}]});
    const isl = Math.pow((100 + d) / (100 + b.dm), 2);
    $('tm-ro').innerHTML = H.kv([['TMR(' + d + ' cm, 10 × 10)', H.tmr(b, d, 10).toFixed(3), 'hl'], ['PDD/100', (H.pdd(b, d, 10, 100) / 100).toFixed(3)], ['Inverse-square term ((f+d)/(f+d m))²', isl.toFixed(3)]]);
  };
  H.bind(host, draw);
};

H.profile = (b, x, fs, d, fff, tilt) => {
  const W = fs * (100 + d) / 100, h = W / 2;
  const sg = b.pen + 0.025 * d;
  const E = 0.5 * (erf((x + h) / (sg * Math.SQRT2)) - erf((x - h) / (sg * Math.SQRT2)));
  let oa;
  if (fff) oa = 1 / (1 + (x / 16) ** 2);
  else { const hh = (0.05 - 0.004 * d) * Math.min(1, fs / 25); oa = 1 + hh * Math.min(1, (x / h) ** 2); }
  oa *= (1 + (tilt / 100) * x / h);
  const tail = 0.02 * Math.exp(-Math.max(0, Math.abs(x) - h) / 4);
  return oa * E + tail * (1 - E);
};
F.profile = host => {
  host.innerHTML = H.fig('', `
    ${energySeg('pf-e', 'x6')}
    ${H.sl('pf-fs', 'Field size at isocentre', 2, 40, 1, 20, 'cm')}
    ${H.sl('pf-d', 'Depth', 1.5, 30, 0.5, 10, 'cm')}
    ${H.sl('pf-t', 'Beam steering error', -4, 4, 0.5, 0, '%')}
    ${H.chk('pf-fff', 'Flattening filter free', false)}
    <div class="ro" id="pf-ro"></div>${NOTE}`,
    `<svg id="pf-svg" class="chart" role="img" aria-label="Off-axis dose profile"></svg>`, 'Profile normalized to the central axis. Shaded: central 80% of the field, where flatness is assessed.');
  const draw = () => {
    const b = BEAMS[H.V('pf-e')], fs = H.N('pf-fs'), d = H.N('pf-d'), fff = H.V('pf-fff'), t = H.N('pf-t');
    const W = fs * (100 + d) / 100, xm = W / 2 + 6;
    const xs = H.range(-xm, xm, 600);
    const pr = xs.map(x => [x, H.profile(b, x, fs, d, fff, t) / H.profile(b, 0, fs, d, fff, 0)]);
    const cross = (lv, side) => { // find x where profile crosses lv on side (-1 left, +1 right)
      const arr = side < 0 ? pr : pr.slice().reverse();
      for (let i = 1; i < arr.length; i++) if (arr[i][1] >= lv && arr[i - 1][1] < lv) { const [x0, y0] = arr[i - 1], [x1, y1] = arr[i]; return x0 + (lv - y0) * (x1 - x0) / (y1 - y0); }
      return NaN;
    };
    const l50 = cross(0.5, -1), r50 = cross(0.5, 1), w50 = r50 - l50;
    const pen = Math.abs(cross(0.8, -1) - cross(0.2, -1));
    const inner = pr.filter(p => Math.abs(p[0]) <= 0.4 * w50);
    const mx = Math.max(...inner.map(p => p[1])), mn = Math.min(...inner.map(p => p[1]));
    let sym = 0; inner.forEach(p => { if (p[0] > 0) { const v = H.profile(b, -p[0], fs, d, fff, t) / H.profile(b, 0, fs, d, fff, 0); sym = Math.max(sym, Math.abs(p[1] - v) * 100); } });
    H.chart($('pf-svg'), {
      x: [-xm, xm], y: [0, 1.15], xl: 'Off-axis distance (cm)', yl: 'Relative dose',
      series: [{d: pr, c: SER[0], w: 3}],
      bands: (sx, sy, m) => `<rect x="${sx(-0.4 * w50)}" y="${m.t}" width="${sx(0.4 * w50) - sx(-0.4 * w50)}" height="${sy(0) - m.t}" fill="var(--yel)" opacity=".16"/>`,
      hl: [{y: 0.8}, {y: 0.2}, {y: 0.5, lab: '50%'}]
    });
    $('pf-ro').innerHTML = H.kv([['Field width at 50%', w50.toFixed(1) + ' cm'], ['Penumbra 80–20%', (pen * 10).toFixed(1) + ' mm', 'hl'], [fff ? 'Unflatness (max/min, 80%)' : 'Flatness', fff ? (mx / mn).toFixed(2) : (100 * (mx - mn) / (mx + mn)).toFixed(1) + '%'], ['Symmetry (max point difference)', sym.toFixed(1) + '%']]);
  };
  H.bind(host, draw);
};

F.mucalc = host => {
  host.innerHTML = H.fig('calc', `
    ${H.seg('mu-mode', 'Set-up', [['sad', 'SAD (isocentric)'], ['ssd', 'SSD']], 'sad')}
    ${energySeg('mu-e', 'x6', ['x6', 'x10', 'x18'])}
    <div class="grid2">
    ${H.num('mu-dose', 'Prescribed dose', 200, 1, 'cGy')}
    ${H.num('mu-out', 'Reference output', 1.000, 0.001, 'cGy/MU')}
    ${H.num('mu-x', 'Field X', 12, 0.5, 'cm')}
    ${H.num('mu-y', 'Field Y', 15, 0.5, 'cm')}
    ${H.num('mu-d', 'Depth', 8, 0.5, 'cm')}
    ${H.num('mu-wf', 'Wedge factor', 1.000, 0.001)}
    ${H.num('mu-tf', 'Tray factor', 1.000, 0.001)}
    </div>${NOTE}`,
    `<div class="steps" id="mu-steps"></div>`,
    'Calibration: 1 cGy/MU at d max for 10 × 10 cm² at SSD 100 cm. Sc and Sp from a simple fitted model.');
  const draw = () => {
    const sad = H.V('mu-mode') === 'sad', b = BEAMS[H.V('mu-e')];
    const X = H.N('mu-x'), Y = H.N('mu-y'), d = H.N('mu-d');
    const eq = 2 * X * Y / (X + Y || 1);
    const Sc = 1 + 0.045 * Math.log(clamp(eq, 3, 40) / 10), Sp = 1 + 0.033 * Math.log(clamp(eq, 3, 40) / 10);
    const D = H.N('mu-dose'), out = H.N('mu-out'), wf = H.N('mu-wf'), tf = H.N('mu-tf');
    let dep, depName, isl = 1;
    if (sad) { dep = H.tmr(b, d, eq); depName = 'TMR'; isl = Math.pow((100 + b.dm) / 100, 2); }
    else { dep = H.pdd(b, d, eq, 100) / 100; depName = 'PDD/100'; }
    const MU = D / (out * Sc * Sp * dep * wf * tf * isl);
    $('mu-steps').innerHTML = `<ol class="calc-steps">
      <li><span>Equivalent square 2XY/(X+Y)</span><b>${eq.toFixed(1)} cm</b></li>
      <li><span>Collimator scatter S c</span><b>${Sc.toFixed(3)}</b></li>
      <li><span>Phantom scatter S p</span><b>${Sp.toFixed(3)}</b></li>
      <li><span>${depName} at ${d} cm (${b.n})</span><b>${dep.toFixed(3)}</b></li>
      ${sad ? `<li><span>Inverse-square to isocentre ((100 + d max)/100)²</span><b>${isl.toFixed(3)}</b></li>` : ''}
      <li><span>Wedge × tray</span><b>${(wf * tf).toFixed(3)}</b></li>
      <li class="big"><span>MU = ${D} / (${out} × ${Sc.toFixed(3)} × ${Sp.toFixed(3)} × ${dep.toFixed(3)}${sad ? ' × ' + isl.toFixed(3) : ''} × ${(wf * tf).toFixed(3)})</span><b>${isFinite(MU) ? MU.toFixed(0) : '–'} MU</b></li>
    </ol>`;
  };
  H.bind(host, draw);
};
}
