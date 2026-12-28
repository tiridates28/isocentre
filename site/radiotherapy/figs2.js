// Figures for parts 3-7.
{
const F = window.RT_FIGS, H = window.RT_H;
const $ = H.$, fmt = H.fmt, clamp = H.clamp, erf = H.erf, SER = H.SER, BEAMS = H.BEAMS;

/* ---------- isodose colour wash ---------- */
const ISO = [[107, '#d7191c'], [100, '#f47b20'], [95, '#f2c500'], [80, '#2ca25f'], [50, '#21a0d2'], [20, '#3c50b4']];
H.ISO = ISO;
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const ISOrgb = ISO.map(([v, c]) => [v, hex(c)]);
function paintDose(ctx, dose, nx, ny, W, Hh, levels) {
  levels = levels || ISOrgb;
  const off = document.createElement('canvas'); off.width = nx; off.height = ny;
  const oc = off.getContext('2d'), img = oc.createImageData(nx, ny);
  const band = new Int8Array(nx * ny);
  for (let i = 0; i < nx * ny; i++) { const v = dose[i]; let b = -1; for (let k = 0; k < levels.length; k++) if (v >= levels[k][0]) { b = k; break; } band[i] = b; }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const p = j * nx + i, b = band[p]; if (b < 0) continue;
    const edge = (i + 1 < nx && band[p + 1] !== b) || (j + 1 < ny && band[p + nx] !== b) || (i > 0 && band[p - 1] < b) || (j > 0 && band[p - nx] < b);
    const c = levels[b][1];
    img.data[p * 4] = c[0]; img.data[p * 4 + 1] = c[1]; img.data[p * 4 + 2] = c[2]; img.data[p * 4 + 3] = edge ? 255 : 95;
  }
  oc.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(off, 0, 0, W, Hh);
}
H.paintDose = paintDose;
function setupCanvas(cv, aspect) {
  const W = Math.max(260, cv.parentNode.clientWidth), Hh = Math.round(W * aspect), dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * dpr; cv.height = Hh * dpr; cv.style.width = W + 'px'; cv.style.height = Hh + 'px';
  const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, Hh);
  return {ctx, W, H: Hh};
}
H.setupCanvas = setupCanvas;
const isoKey = () => `<div class="isokey">${ISO.map(([v, c]) => `<span style="--k:${c}">${v}%</span>`).join('')}</div>`;

/* =========================================================
   PART 3
   ========================================================= */
const PRESETS = {
  single: {n: 'Single AP', b: [{g: 0}]},
  apa: {n: 'AP / PA', b: [{g: 0}, {g: 180}]},
  lat: {n: 'Opposed laterals', b: [{g: 90}, {g: 270}]},
  three: {n: 'Three-field', b: [{g: 0}, {g: 90}, {g: 270}]},
  box: {n: 'Four-field box', b: [{g: 0}, {g: 90}, {g: 180}, {g: 270}]},
  wedge: {n: 'Wedged pair 90°', b: [{g: 0, wa: 45, wf: false}, {g: 90, wa: 45, wf: true}]}
};
F.planner = (host, opts = {}) => {
  const mini = !!opts.mini, P = opts.prefix || 'pl';
  const A = 17, B = 12, XW = 40, YH = 28; // ellipse semi-axes and view (cm)
  if (mini) {
    host.innerHTML = `<div class="planmini"><canvas id="${P}-cv" aria-label="Four-field box isodose distribution"></canvas></div>`;
  } else {
    host.innerHTML = H.fig('wide plan', `
      ${H.sel(P + '-pre', 'Beam arrangement', Object.entries(PRESETS).map(([k, v]) => [k, v.n]), 'box')}
      ${H.energySeg(P + '-e', 'x6')}
      ${H.sl(P + '-fs', 'Field size at isocentre', 4, 25, 1, 10, 'cm')}
      <div id="${P}-beams" class="beams"></div>
      <div class="ro" id="${P}-ro"></div>`,
      `<div class="canvaswrap"><canvas id="${P}-cv" role="img" aria-label="Isodose distribution in an elliptical phantom"></canvas></div>${isoKey()}`,
      'Axial view from the feet: anterior up, patient left on the right. Normalized to 100% at the isocentre. Dashed circle: a 4 cm radius target.');
  }
  let beams = PRESETS.box.b.map(x => ({w: 1, wa: 0, wf: false, ...x}));
  const beamUI = () => {
    $(P + '-beams').innerHTML = beams.map((bm, i) => `<div class="beam"><b>Beam ${i + 1}</b>
      ${H.sl(`${P}-g${i}`, 'Gantry', 0, 355, 5, bm.g, '°')}
      ${H.sl(`${P}-w${i}`, 'Weight', 0, 2, 0.05, bm.w, '')}
      <div class="row2">${H.sel(`${P}-wa${i}`, 'Wedge', [[0, 'None'], [15, '15°'], [30, '30°'], [45, '45°'], [60, '60°']], bm.wa || 0)}${H.chk(`${P}-wf${i}`, 'Flip heel', bm.wf)}</div></div>`).join('');
  };
  if (!mini) {
    beamUI();
    $(P + '-pre').addEventListener('change', () => { beams = PRESETS[H.V(P + '-pre')].b.map(x => ({w: 1, wa: 0, wf: false, ...x})); beamUI(); });
  }
  const read = () => {
    if (mini) return {b: BEAMS.x6, fs: 10, beams};
    beams = beams.map((bm, i) => ({g: H.N(`${P}-g${i}`), w: H.N(`${P}-w${i}`), wa: H.N(`${P}-wa${i}`), wf: H.V(`${P}-wf${i}`)}));
    return {b: BEAMS[H.V(P + '-e')], fs: H.N(P + '-fs'), beams};
  };
  const doseAt = (x, y, st) => {
    let tot = 0;
    if ((x / A) ** 2 + (y / B) ** 2 > 1) return 0;
    for (const bm of st.beams) {
      if (bm.w <= 0) continue;
      const th = bm.g * Math.PI / 180, sx = 100 * Math.sin(th), sy = 100 * Math.cos(th);
      const ux = -Math.sin(th), uy = -Math.cos(th), nx = Math.cos(th), ny = -Math.sin(th);
      const vx = x - sx, vy = y - sy;
      const s = vx * ux + vy * uy;
      if (s <= 0) continue;
      const perp = vx * nx + vy * ny, xi = perp * 100 / s;
      // ray-ellipse entry
      const dx = vx, dy = vy;
      const a = (dx / A) ** 2 + (dy / B) ** 2, bq = 2 * (sx * dx / A ** 2 + sy * dy / B ** 2), c = (sx / A) ** 2 + (sy / B) ** 2 - 1;
      const disc = bq * bq - 4 * a * c; if (disc < 0) continue;
      const t1 = (-bq - Math.sqrt(disc)) / (2 * a);
      const L = Math.hypot(dx, dy), depth = Math.max(0, (1 - t1) * L);
      const h = st.fs / 2, sg = st.b.pen + 0.025 * depth;
      const E = 0.5 * (erf((xi + h) / (sg * Math.SQRT2)) - erf((xi - h) / (sg * Math.SQRT2))) + 0.02 * Math.exp(-Math.max(0, Math.abs(xi) - h) / 4);
      let wedge = 1;
      if (bm.wa) wedge = Math.exp(-(bm.wf ? -1 : 1) * 0.04 * Math.tan(bm.wa * Math.PI / 180) * xi);
      tot += bm.w * H.tmr(st.b, depth, st.fs) * (100 / s) ** 2 * E * wedge;
    }
    return tot;
  };
  const draw = () => {
    const st = read();
    const cv = $(P + '-cv'), {ctx, W, H: Hh} = setupCanvas(cv, YH / XW);
    const nx = Math.min(mini ? 160 : 240, Math.round(W / 2)), ny = Math.round(nx * YH / XW);
    const dose = new Float32Array(nx * ny);
    const norm = doseAt(0, 0, st) || 1;
    let mx = 0, mxx = 0, mxy = 0;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = -XW / 2 + (i + 0.5) * XW / nx, y = YH / 2 - (j + 0.5) * YH / ny;
      const v = 100 * doseAt(x, y, st) / norm; dose[j * nx + i] = v;
      if (v > mx) { mx = v; mxx = x; mxy = y; }
    }
    const px = x => (x + XW / 2) / XW * W, py = y => (YH / 2 - y) / YH * Hh, k = W / XW;
    ctx.fillStyle = H.col('--phantom'); ctx.beginPath(); ctx.ellipse(px(0), py(0), A * k, B * k, 0, 0, 2 * Math.PI); ctx.fill();
    paintDose(ctx, dose, nx, ny, W, Hh);
    ctx.strokeStyle = H.col('--ink'); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(px(0), py(0), A * k, B * k, 0, 0, 2 * Math.PI); ctx.stroke();
    ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(px(0), py(0), 4 * k, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
    // beam axes
    ctx.font = '600 13px ' + getComputedStyle(document.body).fontFamily;
    st.beams.forEach((bm, i) => {
      if (bm.w <= 0) return;
      const th = bm.g * Math.PI / 180, ex = 30 * Math.sin(th), ey = 30 * Math.cos(th);
      ctx.strokeStyle = H.col('--mut'); ctx.lineWidth = 1; ctx.setLineDash([2, 4]);
      ctx.beginPath(); ctx.moveTo(px(ex), py(ey)); ctx.lineTo(px(0), py(0)); ctx.stroke(); ctx.setLineDash([]);
      const lx = clamp(px(Math.sin(th) * (A + 1.2)) - 8, 6, W - 48), ly = clamp(py(Math.cos(th) * (B + 1.2)) + 5, 16, Hh - 6);
      if (!mini) { ctx.fillStyle = H.col('--ink'); ctx.fillText(`${i + 1}${bm.wa ? ' W' + bm.wa : ''}`, lx, ly); }
    });
    // hotspot
    ctx.strokeStyle = H.col('--ink'); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px(mxx) - 6, py(mxy) - 6); ctx.lineTo(px(mxx) + 6, py(mxy) + 6); ctx.moveTo(px(mxx) + 6, py(mxy) - 6); ctx.lineTo(px(mxx) - 6, py(mxy) + 6); ctx.stroke();
    if (!mini) {
      // coverage of target circle
      let n = 0, cov = 0, mn = 1e9;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = -XW / 2 + (i + 0.5) * XW / nx, y = YH / 2 - (j + 0.5) * YH / ny; if (x * x + y * y <= 16) { n++; const v = dose[j * nx + i]; if (v >= 95) cov++; mn = Math.min(mn, v); } }
      $(P + '-ro').innerHTML = H.kv([['Maximum (×)', mx.toFixed(0) + '%', 'hl'], ['Target minimum', mn.toFixed(0) + '%'], ['Target ≥ 95%', (100 * cov / n).toFixed(0) + '%']]);
    }
  };
  if (mini) { let lw = -1; const ro = new ResizeObserver(() => { if (host.clientWidth !== lw) { lw = host.clientWidth; draw(); } }); ro.observe(host); H.obs.push(ro); }
  else H.bind(host, draw);
};

/* Inhomogeneity */
F.hetero = host => {
  host.innerHTML = H.fig('', `
    ${H.energySeg('ht-e', 'x6', ['x6', 'x10', 'x18'])}
    ${H.sl('ht-s', 'Slab starts at', 2, 12, 0.5, 4, 'cm')}
    ${H.sl('ht-t', 'Slab thickness', 0, 12, 0.5, 8, 'cm')}
    ${H.sl('ht-r', 'Slab relative density', 0.05, 2, 0.05, 0.25, '')}
    <div class="ro" id="ht-ro"></div>${H.NOTE}`,
    `<svg id="ht-svg" class="chart" role="img" aria-label="Depth dose with a low or high density slab"></svg>`,
    'Equivalent path length correction: primary attenuation only. Density 0.25 ≈ lung, 1.85 ≈ cortical bone.');
  const draw = () => {
    const b = BEAMS[H.V('ht-e')], s0 = H.N('ht-s'), t = H.N('ht-t'), r = H.N('ht-r');
    const deff = z => z < s0 ? z : z < s0 + t ? s0 + r * (z - s0) : s0 + r * t + (z - s0 - t);
    const D = z => 100 * H.tmr(b, deff(z), 10) * Math.pow((100 + b.dm) / (100 + z), 2);
    const zs = H.range(0, 30, 300);
    const zp = Math.min(29, s0 + t + 3);
    H.chart($('ht-svg'), {
      x: [0, 30], y: [0, 115], xl: 'Depth (cm)', yl: 'PDD (%)',
      series: [{d: zs.map(z => [z, H.pdd(b, z, 10, 100)]), c: 'var(--mut)', dash: '6 4', w: 1.8, lab: 'Water'}, {d: zs.map(z => [z, D(z)]), c: SER[0], lab: 'With slab'}],
      bands: (sx, sy, m) => `<rect x="${sx(s0)}" y="${m.t}" width="${sx(s0 + t) - sx(s0)}" height="${sy(0) - m.t}" fill="${r < 1 ? 'var(--c2)' : 'var(--c3)'}" opacity=".16"/><text class="lb" x="${(sx(s0) + sx(s0 + t)) / 2}" y="${m.t + 16}" text-anchor="middle">${r < 1 ? 'low density' : 'high density'}</text>`,
      pts: [{x: zp, y: D(zp)}]
    });
    $('ht-ro').innerHTML = H.kv([['Radiological depth at ' + zp.toFixed(1) + ' cm', deff(zp).toFixed(1) + ' cm'], ['Correction factor there', (D(zp) / H.pdd(b, zp, 10, 100)).toFixed(3), 'hl']]);
  };
  H.bind(host, draw);
};

/* Target volumes */
F.volumes = host => {
  host.innerHTML = H.fig('', `
    ${H.sl('vo-ctv', 'GTV → CTV margin', 0, 15, 1, 5, 'mm')}
    ${H.sl('vo-mot', 'Respiratory motion amplitude (SI)', 0, 25, 1, 8, 'mm')}
    ${H.sl('vo-S', 'Systematic error Σ', 0, 6, 0.5, 2, 'mm')}
    ${H.sl('vo-s', 'Random error σ', 0, 6, 0.5, 3, 'mm')}
    <div class="ro" id="vo-ro"></div>`,
    `<svg id="vo-svg" viewBox="0 0 620 400" class="diagram" role="img" aria-label="Nested target volumes and organ at risk"></svg>`,
    'Coronal sketch (superior up). PTV margin from the van Herk recipe, PRV margin 1.3Σ + 0.5σ.');
  const draw = () => {
    const m1 = H.N('vo-ctv'), mot = H.N('vo-mot'), S = H.N('vo-S'), s = H.N('vo-s');
    const M = 2.5 * S + 0.7 * s, Mp = 1.3 * S + 0.5 * s;
    const k = 3.6, cx = 230, cy = 200; // px per mm
    const g = [16, 12]; // GTV radii mm (x,y)
    const ctv = [g[0] + m1, g[1] + m1], itv = [ctv[0], ctv[1] + mot / 2], ptv = [itv[0] + M, itv[1] + M];
    const ox = 46, orr = 6, prv = orr + Mp; // OAR centre mm right of centre
    const overlap = ptv[0] > ox - prv;
    const el = (r, fill, stroke, dash, lab, ly) => `<ellipse cx="${cx}" cy="${cy}" rx="${r[0] * k}" ry="${r[1] * k}" fill="${fill}" stroke="${stroke}" stroke-width="2.2" ${dash ? `stroke-dasharray="${dash}"` : ''}/>` + (lab ? `<text class="dl" x="${cx - 6}" y="${cy - r[1] * k + ly}" text-anchor="middle" fill="${stroke}">${lab}</text>` : '');
    let o = '';
    o += el(ptv, 'var(--c1)', 'var(--c1)', '', '', 0).replace('fill="var(--c1)"', 'fill="var(--c1)" fill-opacity=".10"');
    o += el(ptv, 'none', 'var(--c1)', '', 'PTV', 16);
    o += el(itv, 'none', 'var(--c4)', '6 4', mot > 0 ? 'ITV' : '', 16);
    o += el(ctv, 'none', 'var(--c2)', '', 'CTV', mot > 0 ? 34 : 16);
    o += el(g, 'var(--c3)', 'var(--c3)', '', '', 0).replace('fill="var(--c3)"', 'fill="var(--c3)" fill-opacity=".35"');
    o += `<text class="dl" x="${cx}" y="${cy + 5}" text-anchor="middle">GTV</text>`;
    o += `<circle cx="${cx + ox * k}" cy="${cy}" r="${prv * k}" fill="${overlap ? 'var(--yel)' : 'none'}" fill-opacity=".35" stroke="var(--mut)" stroke-width="2" stroke-dasharray="4 4"/>`;
    o += `<circle cx="${cx + ox * k}" cy="${cy}" r="${orr * k}" fill="var(--mut)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.5"/>`;
    o += `<text class="dl" x="${cx + ox * k}" y="${cy + 4}" text-anchor="middle">OAR</text><text class="dl" x="${cx + ox * k}" y="${cy - prv * k - 8}" text-anchor="middle">PRV</text>`;
    o += `<path d="M24 40 V100 M18 52 L24 40 L30 52" stroke="var(--mut)" stroke-width="2" fill="none"/><text class="dl sm" x="36" y="50">superior</text>`;
    o += `<line x1="24" x2="${24 + 10 * k}" y1="380" y2="380" stroke="var(--ink)" stroke-width="3"/><text class="dl sm" x="${30 + 10 * k}" y="384">10 mm</text>`;
    $('vo-svg').innerHTML = o;
    const vol = r => 4 / 3 * Math.PI * r[0] * r[1] * r[0] / 1000; // cc, z radius = x radius
    $('vo-ro').innerHTML = H.kv([['PTV margin 2.5Σ + 0.7σ', M.toFixed(1) + ' mm', 'hl'], ['PRV margin', Mp.toFixed(1) + ' mm'], ['GTV → PTV volume', vol(g).toFixed(0) + ' → ' + vol(ptv).toFixed(0) + ' cc'], ['PTV overlaps PRV', overlap ? 'Yes: trade-off needed' : 'No', overlap ? 'warn' : '']]);
  };
  H.bind(host, draw);
};

/* Field matching */
F.matching = host => {
  host.innerHTML = H.fig('', `
    ${H.sl('fm-l1', 'Field 1 length', 5, 40, 1, 20, 'cm')}
    ${H.sl('fm-l2', 'Field 2 length', 5, 40, 1, 30, 'cm')}
    ${H.sl('fm-ssd', 'SSD (both)', 80, 120, 5, 100, 'cm')}
    ${H.sl('fm-d', 'Match depth', 1, 15, 0.5, 5, 'cm')}
    <div class="ro" id="fm-ro"></div>`,
    `<svg id="fm-svg" class="chart" role="img" aria-label="Two diverging fields matched at depth"></svg>`,
    'Side view. Overlap of the two fields is darker; the unirradiated triangle sits above the match depth.');
  const draw = () => {
    const L1 = H.N('fm-l1'), L2 = H.N('fm-l2'), f = H.N('fm-ssd'), d = H.N('fm-d');
    const S = L1 / 2 * d / f + L2 / 2 * d / f;
    // field 1 centred left, field 2 right; inner edges separated by S at skin
    const c1 = -S / 2 - L1 / 2, c2 = S / 2 + L2 / 2;
    const edge = (c, L, side, z) => c + side * (L / 2) * (f + z) / f;
    const zmax = 20, xmin = c1 - L1 / 2 - 4, xmax = c2 + L2 / 2 + 4;
    H.chart($('fm-svg'), {
      x: [xmin, xmax], y: [zmax, -3], xl: 'Position along the patient (cm)', yl: 'Depth (cm)', r: 16,
      bands: (sx, sy) => {
        const poly = (c, L) => `${sx(edge(c, L, -1, -3))},${sy(-3)} ${sx(edge(c, L, 1, -3))},${sy(-3)} ${sx(edge(c, L, 1, zmax))},${sy(zmax)} ${sx(edge(c, L, -1, zmax))},${sy(zmax)}`;
        return `<rect x="${sx(xmin)}" y="${sy(0)}" width="${sx(xmax) - sx(xmin)}" height="${sy(zmax) - sy(0)}" fill="var(--phantom)"/>
        <polygon points="${poly(c1, L1)}" fill="var(--c4)" opacity=".28"/><polygon points="${poly(c2, L2)}" fill="var(--c1)" opacity=".28"/>
        <line x1="${sx(xmin)}" x2="${sx(xmax)}" y1="${sy(0)}" y2="${sy(0)}" stroke="var(--ink)" stroke-width="2"/>
        <line x1="${sx(xmin)}" x2="${sx(xmax)}" y1="${sy(d)}" y2="${sy(d)}" stroke="var(--mut)" stroke-dasharray="4 4"/>
        <circle cx="${sx(edge(c1, L1, 1, d))}" cy="${sy(d)}" r="5" fill="var(--yel)" stroke="var(--ink)"/>
        <text class="lb strong" x="${sx(c1)}" y="${sy(-1.4)}" text-anchor="middle">Field 1</text><text class="lb strong" x="${sx(c2)}" y="${sy(-1.4)}" text-anchor="middle">Field 2</text>
        <text class="lb" x="${sx(xmax) - 6}" y="${sy(d) - 6}" text-anchor="end">match depth</text>`;
      }
    });
    $('fm-ro').innerHTML = H.kv([['Skin gap S', S.toFixed(2) + ' cm', 'hl'], ['Field 1 contribution', (L1 / 2 * d / f).toFixed(2) + ' cm'], ['Field 2 contribution', (L2 / 2 * d / f).toFixed(2) + ' cm']]);
  };
  H.bind(host, draw);
};

/* =========================================================
   PART 4
   ========================================================= */
const eModel = E => {
  const R90 = E / 3.2, R50 = E / 2.33, w = (R50 - R90) / 2.197, ds = 0.74 + 0.009 * E, tail = Math.max(0.005, 0.0025 * E - 0.005);
  const raw = d => {
    const S = 1 / (1 + Math.exp((d - R50) / w));
    const Bf = ds + (1 - ds) * (1 - Math.exp(-d / (0.2 * R90)));
    return Bf * S + tail * (1 - S) * Math.exp(-0.03 * Math.max(0, d - R50));
  };
  let mx = 0; for (let d = 0; d < R50; d += 0.01) mx = Math.max(mx, raw(d));
  return {f: d => 100 * raw(d) / mx, tail: 100 * tail / mx};
};
F.electron = host => {
  const ES = [6, 9, 12, 16, 20];
  host.innerHTML = H.fig('', `
    ${H.seg('el-e', 'Energy', ES.map(e => [e, e + ' MeV']), 12)}
    ${H.sl('el-b', 'Bolus thickness', 0, 2, 0.5, 0, 'cm')}
    <div class="ro" id="el-ro"></div>${H.NOTE}`,
    `<svg id="el-svg" class="chart" role="img" aria-label="Electron depth dose curves"></svg>`, 'Depths measured from the skin surface (under the bolus).');
  const draw = () => {
    const E = +H.V('el-e'), bo = H.N('el-b');
    const ds = H.range(0, 12, 480);
    const series = ES.filter(e => e !== E).map(e => ({d: ds.map(d => [d, eModel(e).f(d)]), c: 'var(--mut)', w: 1.3, op: 0.5}));
    const m = eModel(E);
    const f = d => m.f(d + bo);
    series.push({d: ds.map(d => [d, f(d)]), c: SER[0], w: 3.2, lab: E + ' MeV'});
    // distal depths
    const dd = lv => { let last = NaN; for (let d = 0; d < 14; d += 0.005) if (m.f(d) >= lv && m.f(d + 0.005) < lv) last = d; return last; };
    const R90 = dd(90), R80 = dd(80), R50 = dd(50);
    const slope = (m.f(R50 + 0.05) - m.f(R50 - 0.05)) / 0.1;
    const Rp = R50 + (m.tail - 50) / slope;
    H.chart($('el-svg'), {x: [0, 12], y: [0, 110], xl: 'Depth (cm)', yl: 'PDD (%)', series, vl: [{x: R90 - bo, lab: 'R90'}, {x: Rp - bo, lab: 'Rp', dy: 16}]});
    $('el-ro').innerHTML = H.kv([['R90', (R90 - bo).toFixed(1) + ' cm', 'hl'], ['R80', (R80 - bo).toFixed(1) + ' cm'], ['R50', (R50 - bo).toFixed(1) + ' cm'], ['Rp', (Rp - bo).toFixed(1) + ' cm'], ['Skin dose', f(0).toFixed(0) + '%'], ['Ē₀ = 2.33 R50', (2.33 * R50).toFixed(1) + ' MeV']]);
  };
  H.bind(host, draw);
};

const SOURCES = {
  ir: {n: 'Ir-192', T: 73.8, E: '0.38 MeV (mean)', g: r => 1 + 0.01 * (r - 1) - 0.0035 * (r - 1) ** 2, use: 'HDR/PDR afterloading'},
  i125: {n: 'I-125', T: 59.4, E: '0.028 MeV', g: r => Math.exp(-0.205 * (r - 1) - 0.006 * (r - 1) ** 2), use: 'Permanent prostate seeds, eye plaques'},
  pd: {n: 'Pd-103', T: 17.0, E: '0.021 MeV', g: r => Math.exp(-0.55 * (r - 1)), use: 'Permanent seeds'},
  cs: {n: 'Cs-137', T: 30.2 * 365.25, E: '0.662 MeV', g: r => 1 - 0.004 * (r - 1), use: 'Historic LDR intracavitary'},
  co: {n: 'Co-60', T: 5.27 * 365.25, E: '1.25 MeV (mean)', g: r => 1 - 0.012 * (r - 1), use: 'HDR afterloading, teletherapy'}
};
F.brachy = host => {
  host.innerHTML = H.fig('', `
    ${H.seg('br-s', 'Source', Object.entries(SOURCES).map(([k, v]) => [k, v.n]), 'ir')}
    ${H.num('br-a', 'Initial air-kerma strength', 40800, 100, 'U')}
    ${H.sl('br-t', 'Elapsed time', 0, 365, 1, 30, 'days')}
    <div class="ro" id="br-ro"></div>`,
    `<svg id="br-svg" class="chart" role="img" aria-label="Dose rate versus distance for brachytherapy sources"></svg>`,
    'Relative dose rate on the transverse axis, normalized at 1 cm. Point-source geometry; radial dose functions are approximate fits.');
  const draw = () => {
    const k = H.V('br-s'), S = SOURCES[k], t = H.N('br-t'), A0 = H.N('br-a');
    const rs = H.logRange(0.5, 8, 160);
    const series = [{d: rs.map(r => [r, 1 / r ** 2]), c: 'var(--mut)', dash: '6 4', w: 1.8, lab: '1/r² only'}];
    Object.entries(SOURCES).forEach(([kk, s], i) => { if (kk === 'cs' || kk === 'co') return; series.push({d: rs.map(r => [r, s.g(r) / r ** 2]), c: SER[i], w: kk === k ? 3.2 : 1.6, op: kk === k ? 1 : 0.6, lab: s.n}); });
    H.chart($('br-svg'), {x: [0.5, 8], y: [0.004, 5], xlog: true, ylog: true, xl: 'Distance r (cm)', yl: 'Relative dose rate', series, xf: v => String(v)});
    const rem = Math.exp(-Math.LN2 * t / S.T);
    $('br-ro').innerHTML = H.kv([['Half-life', S.T > 1000 ? (S.T / 365.25).toFixed(2) + ' y' : S.T + ' d'], ['Photon energy', S.E], ['Strength after ' + t + ' d', (A0 * rem).toFixed(0) + ' U', 'hl'], ['Remaining', (100 * rem).toFixed(1) + '%'], ['g(r) at 5 cm', S.g(5).toFixed(2)], ['Typical use', S.use]]);
  };
  H.bind(host, draw);
};

F.hdr = host => {
  const N = 10, step = 0.5, x0 = -(N - 1) * step / 2;
  const XW = 10, YH = 6;
  host.innerHTML = H.fig('wide', `
    <div class="ctl"><span>Dwell times (s)</span><div class="dwells">${Array.from({length: N}, (_, i) => `<label><input type="range" id="hd-t${i}" min="0" max="20" step="0.5" value="10" orient="vertical" aria-label="Dwell ${i + 1} time"><output id="hd-t${i}-o"></output></label>`).join('')}</div></div>
    <div class="chips"><button type="button" id="hd-eq">Equal times</button><button type="button" id="hd-opt" class="primary">Optimize to points</button></div>
    <div class="ro" id="hd-ro"></div>`,
    `<div class="canvaswrap"><canvas id="hd-cv" role="img" aria-label="HDR isodose around a catheter"></canvas></div><div class="isokey">${[[200, '#8b0000'], [150, '#d7191c'], [100, '#f2c500'], [50, '#21a0d2']].map(([v, c]) => `<span style="--k:${c}">${v}%</span>`).join('')}</div>`,
    'Single catheter, 10 dwell positions 5 mm apart. Crosses: reference points 1 cm from the catheter, where the dose is prescribed (100%).');
  for (let i = 0; i < N; i++) $(`hd-t${i}`).dataset.custom = 1;
  const refs = Array.from({length: N}, (_, i) => [x0 + i * step, 1]);
  const doseAt = (x, y, t) => { let s = 0; for (let i = 0; i < N; i++) { const dx = x - (x0 + i * step); s += t[i] / (dx * dx + y * y + 0.004); } return s; };
  const times = () => Array.from({length: N}, (_, i) => H.N(`hd-t${i}`));
  const setTimes = t => { t.forEach((v, i) => { $(`hd-t${i}`).value = v; }); $('hd-t0').dispatchEvent(new Event('input', {bubbles: true})); };
  $('hd-eq').addEventListener('click', () => setTimes(Array(N).fill(10)));
  $('hd-opt').addEventListener('click', () => {
    let t = Array(N).fill(1);
    for (let it = 0; it < 800; it++) {
      const d = refs.map(([x, y]) => doseAt(x, y, t));
      t = t.map((ti, i) => { let num = 0, den = 0; refs.forEach(([x, y], j) => { const a = 1 / ((x - (x0 + i * step)) ** 2 + y * y + 0.004); num += a; den += a * d[j]; }); return ti * num / den; });
    }
    const mx = Math.max(...t); setTimes(t.map(v => Math.round(20 * v / mx * 2) / 2));
  });
  const draw = () => {
    const t = times();
    t.forEach((v, i) => { $(`hd-t${i}-o`).textContent = v; });
    const rd = refs.map(([x, y]) => doseAt(x, y, t));
    const pres = rd.reduce((a, b) => a + b, 0) / N || 1;
    const cv = $('hd-cv'), {ctx, W, H: Hh} = setupCanvas(cv, YH / XW);
    const nx = Math.min(300, Math.round(W / 2)), ny = Math.round(nx * YH / XW);
    const dose = new Float32Array(nx * ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = -XW / 2 + (i + 0.5) * XW / nx, y = YH / 2 - (j + 0.5) * YH / ny; dose[j * nx + i] = 100 * doseAt(x, y, t) / pres; }
    ctx.fillStyle = H.col('--phantom'); ctx.fillRect(0, 0, W, Hh);
    paintDose(ctx, dose, nx, ny, W, Hh, [[200, hex('#8b0000')], [150, hex('#d7191c')], [100, hex('#f2c500')], [50, hex('#21a0d2')]]);
    const px = x => (x + XW / 2) / XW * W, py = y => (YH / 2 - y) / YH * Hh;
    ctx.strokeStyle = H.col('--ink'); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px(-XW / 2), py(0)); ctx.lineTo(px(x0 + (N - 1) * step + 0.4), py(0)); ctx.stroke();
    const tm = Math.max(...t, 0.01);
    for (let i = 0; i < N; i++) { ctx.fillStyle = H.col('--mag'); ctx.beginPath(); ctx.arc(px(x0 + i * step), py(0), 2 + 5 * t[i] / tm, 0, 2 * Math.PI); ctx.fill(); }
    ctx.strokeStyle = H.col('--ink'); ctx.lineWidth = 1.5;
    refs.forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(px(x) - 4, py(y) - 4); ctx.lineTo(px(x) + 4, py(y) + 4); ctx.moveTo(px(x) + 4, py(y) - 4); ctx.lineTo(px(x) - 4, py(y) + 4); ctx.stroke(); });
    const rel = rd.map(v => 100 * v / pres);
    $('hd-ro').innerHTML = H.kv([['Reference points range', Math.min(...rel).toFixed(0) + '–' + Math.max(...rel).toFixed(0) + '%', 'hl'], ['Total dwell time', t.reduce((a, b) => a + b, 0).toFixed(1) + ' s'], ['End/centre time ratio', (t[0] / (t[4] || 1)).toFixed(2)]]);
  };
  H.bind(host, draw);
};

/* =========================================================
   PART 5
   ========================================================= */
F.shield = host => {
  const TVL = {6: [37, 33], 10: [41, 37], 15: [44, 41], 18: [45, 43]};
  host.innerHTML = H.fig('', `
    <div class="grid2">
    ${H.sel('sh-p', 'Area beyond barrier', [['0.1', 'Controlled (0.1 mSv/wk)'], ['0.02', 'Uncontrolled (0.02 mSv/wk)']], '0.02')}
    ${H.sel('sh-e', 'Beam energy', [[6, '6 MV'], [10, '10 MV'], [15, '15 MV'], [18, '18 MV']], 10)}
    ${H.num('sh-w', 'Workload W', 450, 10, 'Gy/wk')}
    ${H.sel('sh-u', 'Use factor U', [['0.25', '0.25 (one of four primary directions)'], ['1', '1'], ['0.5', '0.5']], '0.25')}
    ${H.sel('sh-t', 'Occupancy T', [['1', '1 (offices, labs)'], ['0.5', '1/2 (adjacent treatment room)'], ['0.2', '1/5 (corridors)'], ['0.125', '1/8 (doors)'], ['0.05', '1/20 (toilets, lounges)'], ['0.025', '1/40 (outdoor, stairways)']], '1')}
    ${H.num('sh-d', 'Distance target → point', 7, 0.1, 'm')}
    </div>
    <div class="ro" id="sh-ro"></div>`,
    `<svg id="sh-svg" class="chart" role="img" aria-label="Transmission versus concrete thickness"></svg>`,
    'Ordinary concrete (2.35 g/cm³), primary barrier TVLs from NCRP 151. Educational sizing only.');
  const draw = () => {
    const P = +H.V('sh-p') / 1000, [t1, te] = TVL[H.V('sh-e')], W = H.N('sh-w'), U = +H.V('sh-u'), T = +H.V('sh-t'), d = H.N('sh-d');
    const B = P * d * d / (W * U * T), n = -Math.log10(B), th = n <= 1 ? n * t1 : t1 + (n - 1) * te;
    const Tr = x => x <= t1 ? Math.pow(10, -x / t1) : Math.pow(10, -(1 + (x - t1) / te));
    const xm = Math.max(300, th * 1.15);
    const xs = H.range(0, xm, 200);
    H.chart($('sh-svg'), {x: [0, xm], y: [1e-9, 1], ylog: true, xl: 'Concrete thickness (cm)', yl: 'Transmission', series: [{d: xs.map(x => [x, Tr(x)]), c: SER[0]}], hl: [{y: B, lab: 'required B', c: SER[2]}], vl: [{x: th, lab: th.toFixed(0) + ' cm', c: SER[2]}], pts: [{x: th, y: B, c: SER[2]}]});
    $('sh-ro').innerHTML = H.kv([['Required transmission B', B.toExponential(2)], ['Number of TVLs', n.toFixed(2)], ['Concrete thickness', th.toFixed(0) + ' cm', 'hl']]);
  };
  H.bind(host, draw);
};

F.qa = host => {
  const R = [
    ['Daily', 'X-ray and electron output constancy', '3%', '3%'],
    ['Daily', 'Laser localization', '2 mm', '1 mm'],
    ['Daily', 'Optical distance indicator at isocentre', '2 mm', '2 mm'],
    ['Daily', 'Collimator size indicator', '2 mm', '1 mm'],
    ['Daily', 'Door interlock, beam-on indicator, AV monitoring', 'Functional', 'Functional'],
    ['Daily', 'Imaging and treatment coordinate coincidence (kV/MV)', '≤ 2 mm', '≤ 1 mm'],
    ['Monthly', 'Output constancy (photon and electron)', '2%', '2%'],
    ['Monthly', 'Backup monitor chamber constancy', '2%', '2%'],
    ['Monthly', 'Photon and electron beam profile constancy', '1%', '1%'],
    ['Monthly', 'Light/radiation field coincidence', '2 mm or 1% per side', '2 mm or 1% per side'],
    ['Monthly', 'Gantry and collimator angle indicators', '1°', '1°'],
    ['Monthly', 'Jaw position indicators', '2 mm', '2 mm'],
    ['Monthly', 'Wedge factor constancy', '2%', '2%'],
    ['Monthly', 'Treatment couch position indicators', '2 mm / 1°', '1 mm / 0.5°'],
    ['Monthly', 'Laser localization', '±1 mm', '< ±1 mm'],
    ['Annual', 'Output calibration (TG-51 / TRS-398)', '±1% absolute', '±1% absolute'],
    ['Annual', 'Photon flatness and symmetry change from baseline', '1%', '1%'],
    ['Annual', 'PDD/TMR and electron R50 constancy', '1% / 1 mm', '1% / 1 mm'],
    ['Annual', 'Output factor spot checks (photon, electron applicators)', '2%', '2%'],
    ['Annual', 'MU linearity (≥ 5 MU)', '±2%', '±2%'],
    ['Annual', 'Collimator, gantry, couch rotation isocentre', '±1 mm from baseline', '±1 mm from baseline'],
    ['Annual', 'Radiation and mechanical isocentre coincidence', '±2 mm from baseline', '±1 mm from baseline']
  ];
  host.innerHTML = H.fig('wide qa', `
    ${H.seg('qa-f', 'Frequency', [['All', 'All'], ['Daily', 'Daily'], ['Monthly', 'Monthly'], ['Annual', 'Annual']], 'All')}
    <div class="gamma"><b>Gamma index check</b>
    <div class="grid2">${H.num('qa-dd', 'Dose difference', 2, 0.1, '%')}${H.num('qa-dta', 'Distance', 1, 0.1, 'mm')}${H.num('qa-cd', 'Criterion ΔD', 3, 0.5, '%')}${H.num('qa-cr', 'Criterion Δd', 2, 0.5, 'mm')}</div>
    <div class="ro" id="qa-ro"></div></div>`,
    `<div class="scroll"><table class="stack" id="qa-tab"><thead><tr><th>Frequency</th><th>Test</th><th>Tolerance</th><th>SRS/SBRT</th></tr></thead><tbody></tbody></table></div>`,
    'Summarized from AAPM TG-142 (2009). Check the full report and your local protocol before use.');
  const draw = () => {
    const f = H.V('qa-f');
    host.querySelector('#qa-tab tbody').innerHTML = R.filter(r => f === 'All' || r[0] === f).map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('');
    const g = Math.sqrt((H.N('qa-dd') / H.N('qa-cd')) ** 2 + (H.N('qa-dta') / H.N('qa-cr')) ** 2);
    $('qa-ro').innerHTML = H.kv([['γ', isFinite(g) ? g.toFixed(2) : '–', g <= 1 ? 'hl' : 'warn'], ['Result', g <= 1 ? 'Pass' : 'Fail']]);
  };
  H.bind(host, draw);
};

/* =========================================================
   PART 6
   ========================================================= */
F.algos = host => {
  const A = [
    ['Correction-based (EPL, Batho)', 5, 1.5, 'Measured data + ray-trace density scaling'],
    ['Pencil beam (1D density scaling)', 4.5, 2, 'Kernels scaled along depth only'],
    ['AAA (analytical anisotropic)', 4, 3.4, 'Pencil kernels with lateral density scaling'],
    ['Collapsed cone convolution/superposition', 3.5, 4, 'Point kernels along cones, 3D scaling'],
    ['Grid-based Boltzmann solver', 3, 4.7, 'Deterministic transport equation'],
    ['Monte Carlo', 1.5, 5, 'Stochastic particle histories']
  ];
  host.innerHTML = H.fig('wide', `${H.seg('al-k', 'Compare', [['acc', 'Accuracy in heterogeneity'], ['spd', 'Calculation speed']], 'acc')}`,
    `<div class="bars" id="al-bars"></div>`, 'Qualitative ranking (5 = best) for typical clinical photon calculations.');
  const draw = () => {
    const k = H.V('al-k') === 'acc' ? 2 : 1;
    $('al-bars').innerHTML = A.map(a => `<div class="bar"><div class="bl"><b>${a[0]}</b><span>${a[3]}</span></div><div class="bt"><i style="width:${a[k] * 20}%"></i></div><em>${a[k].toFixed(1)}</em></div>`).join('');
  };
  H.bind(host, draw);
};

/* IMRT optimizer */
F.imrt = host => {
  const NX = 64, L = 32, dx = L / NX, R = 14, NB = 7, NL = 15;
  host.innerHTML = H.fig('wide plan', `
    ${H.seg('im-m', 'Plan', [['crt', '3D conformal'], ['imrt', 'IMRT (inverse)']], 'imrt')}
    ${H.sl('im-l', 'Spinal cord priority λ', 0, 30, 1, 10, '')}
    <div class="chips"><button type="button" id="im-run" class="primary">Re-optimize</button><span id="im-it" class="mut"></span></div>
    <div class="ro" id="im-ro"></div>`,
    `<div class="duo"><div class="canvaswrap"><canvas id="im-cv" role="img" aria-label="IMRT dose distribution around a concave target"></canvas>${isoKey()}</div><svg id="im-dvh" class="chart" role="img" aria-label="Dose volume histogram"></svg></div>`,
    'Seven equally spaced 6 MV beams, 15 beamlets of 1 cm each. Target: a C-shaped volume wrapping the spinal cord. Doses normalized to the target median.');
  // geometry
  const cord = [0, -5], cordR = 2;
  const type = new Int8Array(NX * NX); // 0 outside, 1 normal, 2 target, 3 cord
  const cx = i => -L / 2 + (i + 0.5) * dx;
  for (let j = 0; j < NX; j++) for (let i = 0; i < NX; i++) {
    const x = cx(i), y = -cx(j), p = j * NX + i;
    if (x * x + y * y > R * R) continue;
    const ddx = x - cord[0], ddy = y - cord[1], r = Math.hypot(ddx, ddy), ang = Math.atan2(ddx, ddy) * 180 / Math.PI;
    if (r <= cordR) type[p] = 3;
    else if (r >= 3.2 && r <= 7.5 && Math.abs(ang) <= 115) type[p] = 2;
    else type[p] = 1;
  }
  // dose influence matrix
  const Am = [];
  const b6 = BEAMS.x6;
  for (let bi = 0; bi < NB; bi++) {
    const th = bi * 2 * Math.PI / NB, sx = 100 * Math.sin(th), sy = 100 * Math.cos(th), ux = -Math.sin(th), uy = -Math.cos(th), nx = Math.cos(th), ny = -Math.sin(th);
    for (let li = 0; li < NL; li++) {
      const xc = -7 + li, idx = [], val = [];
      for (let p = 0; p < NX * NX; p++) {
        if (!type[p]) continue;
        const x = cx(p % NX), y = -cx(Math.floor(p / NX));
        const vx = x - sx, vy = y - sy, s = vx * ux + vy * uy, xi = (vx * nx + vy * ny) * 100 / s;
        if (Math.abs(xi - xc) > 2.5) continue;
        const a = vx * vx + vy * vy, bq = 2 * (sx * vx + sy * vy), c = sx * sx + sy * sy - R * R, disc = bq * bq - 4 * a * c;
        const t1 = (-bq - Math.sqrt(Math.max(0, disc))) / (2 * a), depth = (1 - t1) * Math.sqrt(a);
        const lat = 0.5 * (erf((xi - xc + 0.5) / (0.35 * Math.SQRT2)) - erf((xi - xc - 0.5) / (0.35 * Math.SQRT2)));
        const v = lat * H.tmr(b6, depth, 10) * (100 / s) ** 2;
        if (v > 1e-3) { idx.push(p); val.push(v); }
      }
      Am.push({idx: Int32Array.from(idx), val: Float32Array.from(val)});
    }
  }
  const K = Am.length;
  const dose = w => { const D = new Float32Array(NX * NX); for (let k = 0; k < K; k++) { const wk = w[k]; if (!wk) continue; const a = Am[k]; for (let q = 0; q < a.idx.length; q++) D[a.idx[q]] += wk * a.val[q]; } return D; };
  // conformal: open beamlets that see the target
  const crtW = new Float64Array(K);
  for (let k = 0; k < K; k++) { const a = Am[k]; let hit = 0; for (let q = 0; q < a.idx.length; q++) if (type[a.idx[q]] === 2 && a.val[q] > 0.3) { hit = 1; break; } crtW[k] = hit; }
  let w = Float64Array.from(crtW), iter = 0, raf = 0;
  const stats = D => {
    const tv = [], cv = []; for (let p = 0; p < NX * NX; p++) { if (type[p] === 2) tv.push(D[p]); else if (type[p] === 3) cv.push(D[p]); }
    tv.sort((a, b) => a - b); const med = tv[Math.floor(tv.length / 2)] || 1;
    return {med, tv, cv};
  };
  const step = lam => {
    const D = dose(w);
    const st = stats(D), s = 1 / st.med;
    // residuals in normalized units
    const r = new Float32Array(NX * NX), c = new Float32Array(NX * NX);
    for (let p = 0; p < NX * NX; p++) {
      const d = D[p] * s, t = type[p];
      if (t === 2) { r[p] = d - 1; c[p] = 1; }
      else if (t === 3 && d > 0.3) { r[p] = d - 0.3; c[p] = lam; }
      else if (t === 1 && d > 0.55) { r[p] = d - 0.55; c[p] = 0.15; }
    }
    const g = new Float64Array(K);
    for (let k = 0; k < K; k++) { const a = Am[k]; let sum = 0; for (let q = 0; q < a.idx.length; q++) { const p = a.idx[q]; if (c[p]) sum += c[p] * r[p] * a.val[q]; } g[k] = sum * s; if (w[k] <= 0 && g[k] > 0) g[k] = 0; }
    const Dg = dose(g);
    let num = 0, den = 0; for (let p = 0; p < NX * NX; p++) if (c[p]) { const dg = Dg[p] * s; num += c[p] * r[p] * dg; den += c[p] * dg * dg; }
    const al = den > 0 ? num / den : 0;
    for (let k = 0; k < K; k++) w[k] = Math.max(0, w[k] - al * g[k]);
  };
  const run = () => {
    cancelAnimationFrame(raf); w = Float64Array.from(crtW); iter = 0;
    const lam = H.N('im-l');
    const tick = () => {
      if (!$('im-cv')) return;
      for (let i = 0; i < 6; i++) { step(lam); iter++; }
      render();
      if (iter < 120) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };
  H.anims.push(() => cancelAnimationFrame(raf));
  const render = () => {
    const imrt = H.V('im-m') === 'imrt';
    const ww = imrt ? w : crtW;
    const D = dose(ww), st = stats(D), s = 100 / st.med;
    const cvs = $('im-cv'); if (!cvs) return;
    const {ctx, W, H: Hh} = setupCanvas(cvs, 1);
    const d2 = new Float32Array(NX * NX); for (let p = 0; p < NX * NX; p++) d2[p] = D[p] * s;
    ctx.fillStyle = H.col('--phantom'); ctx.beginPath(); ctx.arc(W / 2, Hh / 2, R / L * W, 0, 2 * Math.PI); ctx.fill();
    paintDose(ctx, d2, NX, NX, W, Hh);
    const px = x => (x + L / 2) / L * W, py = y => (L / 2 - y) / L * Hh;
    ctx.strokeStyle = H.col('--ink'); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(W / 2, Hh / 2, R / L * W, 0, 2 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(px(cord[0]), py(cord[1]), cordR / L * W, 0, 2 * Math.PI); ctx.stroke();
    ctx.setLineDash([4, 3]); ctx.beginPath();
    const a0 = (-115 - 90) * Math.PI / 180, a1 = (115 - 90) * Math.PI / 180;
    ctx.arc(px(cord[0]), py(cord[1]), 7.5 / L * W, a0, a1); ctx.arc(px(cord[0]), py(cord[1]), 3.2 / L * W, a1, a0, true); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = H.col('--ink'); ctx.font = '600 13px ' + getComputedStyle(document.body).fontFamily;
    ctx.fillText('cord', px(cord[0]) - 13, py(cord[1]) + 4);
    // DVH
    const dvh = arr => { const xs = H.range(0, 130, 130); return xs.map(x => [x, 100 * arr.filter(v => v * s >= x).length / (arr.length || 1)]); };
    const body = []; for (let p = 0; p < NX * NX; p++) if (type[p] === 1) body.push(D[p]);
    H.chart($('im-dvh'), {x: [0, 130], y: [0, 105], xl: 'Dose (% of target median)', yl: 'Volume (%)', h: Math.round(clamp(W * 0.8, 220, 340)), series: [{d: dvh(st.tv), c: SER[0], lab: 'Target'}, {d: dvh(st.cv), c: SER[3], lab: 'Cord'}, {d: dvh(body), c: 'var(--mut)', lab: 'Normal', w: 1.8}]});
    const tvS = st.tv.map(v => v * s), cvS = st.cv.map(v => v * s).sort((a, b) => a - b);
    const D95 = tvS[Math.floor(tvS.length * 0.05)];
    const muRel = ww.reduce((a, b) => a + b, 0) / st.med / (crtW.reduce((a, b) => a + b, 0) / stats(dose(crtW)).med);
    $('im-ro').innerHTML = H.kv([['Target D95', D95.toFixed(0) + '%', 'hl'], ['Cord max', cvS[cvS.length - 1].toFixed(0) + '%'], ['Cord mean', (cvS.reduce((a, b) => a + b, 0) / cvS.length).toFixed(0) + '%'], ['Relative MU', muRel.toFixed(2) + ' ×']]);
    $('im-it').textContent = imrt ? `Iteration ${iter}` : '';
  };
  $('im-run').addEventListener('click', () => { H.setSeg('im-m', 'imrt'); run(); });
  $('im-l').addEventListener('change', run);
  const rerender = H.bind(host, render, $('im-cv').parentNode);
  run();
};

/* DVH */
F.dvh = host => {
  host.innerHTML = H.fig('', `
    ${H.sl('dv-n', 'PTV median dose', 95, 108, 0.5, 101.5, '% of Rx')}
    ${H.sl('dv-h', 'PTV dose spread (SD)', 0.5, 8, 0.25, 2, '%')}
    ${H.sl('dv-f', 'Lung volume near PTV', 0, 30, 1, 10, '%')}
    ${H.sl('dv-m', 'Lung low-dose bath (mean of tail)', 1, 15, 0.5, 6, 'Gy')}
    <div class="ro" id="dv-ro"></div>`,
    `<svg id="dv-svg" class="chart" role="img" aria-label="Cumulative dose volume histogram"></svg>`,
    'Synthetic plan, prescription 60 Gy. Cumulative DVHs.');
  const Rx = 60;
  const draw = () => {
    const mu = Rx * H.N('dv-n') / 100, sd = Rx * H.N('dv-h') / 100, f = H.N('dv-f') / 100, m = H.N('dv-m');
    const Vp = D => 100 * (1 - H.ncdf((D - mu) / sd));
    const Vl = D => 100 * (f * (1 - H.ncdf((D - 48) / 8)) + (1 - f) * Math.exp(-D / m));
    const Dx = (V, x) => { let lo = 0, hi = 90; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (V(md) > x) lo = md; else hi = md; } return lo; };
    const xs = H.range(0, 80, 320);
    const D98 = Dx(Vp, 98), D95 = Dx(Vp, 95), D50 = Dx(Vp, 50), D2 = Dx(Vp, 2);
    let mean = 0; for (let D = 0; D < 90; D += 0.1) mean += Vl(D) / 100 * 0.1;
    H.chart($('dv-svg'), {x: [0, 80], y: [0, 105], xl: 'Dose (Gy)', yl: 'Volume (%)',
      series: [{d: xs.map(D => [D, Vp(D)]), c: SER[0], lab: 'PTV'}, {d: xs.map(D => [D, Vl(D)]), c: SER[1], lab: 'Lung'}],
      vl: [{x: Rx, lab: 'Rx 60 Gy'}, {x: 20, lab: 'V20', c: SER[1], dy: 16}], hl: [{y: 95}], pts: [{x: D95, y: 95}, {x: 20, y: Vl(20), c: SER[1]}]});
    $('dv-ro').innerHTML = H.kv([['PTV D95', D95.toFixed(1) + ' Gy', D95 >= 57 ? 'hl' : 'warn'], ['PTV D98 / D2', D98.toFixed(1) + ' / ' + D2.toFixed(1) + ' Gy'], ['HI (ICRU 83)', ((D2 - D98) / D50).toFixed(3)], ['V95% (57 Gy)', Vp(57).toFixed(1) + '%'], ['Lung V20', Vl(20).toFixed(1) + '%', Vl(20) > 35 ? 'warn' : ''], ['Mean lung dose', mean.toFixed(1) + ' Gy', mean > 20 ? 'warn' : '']]);
  };
  H.bind(host, draw);
};

F.srs = host => {
  host.innerHTML = H.fig('', `
    <div class="grid2">
    ${H.num('sr-tv', 'Target volume TV', 2.0, 0.1, 'cc')}
    ${H.num('sr-piv', 'Prescription isodose volume PIV', 2.4, 0.1, 'cc')}
    ${H.num('sr-ov', 'TV covered by PIV (TV PIV)', 1.9, 0.1, 'cc')}
    ${H.num('sr-p50', 'Half-prescription isodose volume', 7.0, 0.1, 'cc')}
    </div><div class="ro" id="sr-ro"></div>`,
    `<svg id="sr-svg" viewBox="0 0 420 260" class="diagram" role="img" aria-label="Overlap of target and prescription isodose volumes"></svg>`,
    'Areas are drawn proportional to volumes. Typical SRS goals: Paddick CI close to 1, GI below about 3.');
  const lens = (r1, r2, d) => { if (d >= r1 + r2) return 0; if (d <= Math.abs(r1 - r2)) return Math.PI * Math.min(r1, r2) ** 2; const a = r1 * r1 * Math.acos((d * d + r1 * r1 - r2 * r2) / (2 * d * r1)), b = r2 * r2 * Math.acos((d * d + r2 * r2 - r1 * r1) / (2 * d * r2)); return a + b - 0.5 * Math.sqrt((-d + r1 + r2) * (d + r1 - r2) * (d - r1 + r2) * (d + r1 + r2)); };
  const draw = () => {
    const TV = H.N('sr-tv'), PIV = H.N('sr-piv'), OV = Math.min(H.N('sr-ov'), TV, PIV), P50 = H.N('sr-p50');
    const sc = 3000 / Math.max(TV, PIV, P50 / 2.2, 0.01);
    const r1 = Math.sqrt(TV * sc / Math.PI), r2 = Math.sqrt(PIV * sc / Math.PI), r3 = Math.sqrt(P50 * sc / Math.PI);
    let lo = 0, hi = r1 + r2; const tgt = OV * sc;
    for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (lens(r1, r2, md) > tgt) lo = md; else hi = md; }
    const d = (lo + hi) / 2, cx = 210, cy = 130;
    $('sr-svg').innerHTML = `<circle cx="${cx + d / 2}" cy="${cy}" r="${Math.min(r3, 125)}" fill="var(--c2)" fill-opacity=".08" stroke="var(--c2)" stroke-dasharray="4 4"/>
      <circle cx="${cx - d / 2}" cy="${cy}" r="${r1}" fill="var(--c3)" fill-opacity=".35" stroke="var(--c3)" stroke-width="2"/>
      <circle cx="${cx + d / 2}" cy="${cy}" r="${r2}" fill="var(--c1)" fill-opacity=".18" stroke="var(--c1)" stroke-width="2"/>
      <text class="dl" x="${cx - d / 2 - r1 * 0.5}" y="${cy + 4}" text-anchor="middle">TV</text><text class="dl" x="${cx + d / 2 + r2 * 0.5}" y="${cy + 4}" text-anchor="middle">PIV</text><text class="dl sm" x="${cx + d / 2}" y="${Math.max(14, cy - Math.min(r3, 125) + 14)}" text-anchor="middle">50% isodose</text>`;
    const pad = OV * OV / (TV * PIV);
    $('sr-ro').innerHTML = H.kv([['Paddick CI', pad.toFixed(2), 'hl'], ['RTOG CI (PIV/TV)', (PIV / TV).toFixed(2)], ['Gradient index', (P50 / PIV).toFixed(2)], ['Coverage', (100 * OV / TV).toFixed(0) + '%'], ['Selectivity', (100 * OV / PIV).toFixed(0) + '%']]);
  };
  H.bind(host, draw);
};

/* Protons */
F.proton = host => {
  host.innerHTML = H.fig('', `
    ${H.sl('pr-e', 'Beam energy', 70, 230, 5, 150, 'MeV')}
    ${H.sl('pr-m', 'SOBP modulation width', 0, 12, 0.5, 6, 'cm')}
    ${H.chk('pr-x', 'Compare 6 MV photons', true)}
    ${H.chk('pr-p', 'Show individual peaks', true)}
    <div class="ro" id="pr-ro"></div>`,
    `<svg id="pr-svg" class="chart" role="img" aria-label="Proton Bragg peak and spread-out Bragg peak"></svg>`,
    'Analytical sketch: stopping power ∝ (R − z)^−0.43, Gaussian range straggling, 1.2%/cm fluence loss. Not a clinical model.');
  const bragg = (R, zs) => {
    const sg = Math.sqrt((0.012 * Math.pow(R, 0.935)) ** 2 + (0.008 * R) ** 2);
    const us = H.range(-3, 3, 48), gw = us.map(u => Math.exp(-u * u / 2));
    return zs.map(z => {
      let s = 0;
      us.forEach((u, k) => { const r = R + u * sg; if (r > z) s += gw[k] * Math.pow(Math.max(r - z, 0.03), -0.435) * (1 + 0.012 * (r - z)) / (1 + 0.012 * r); });
      return s;
    });
  };
  const draw = () => {
    const E = H.N('pr-e'), M = H.N('pr-m'), R0 = 0.0022 * Math.pow(E, 1.77);
    const zmax = Math.max(12, R0 + 4), zs = H.range(0, zmax, 400);
    const series = [];
    let main, nLayers = 1, comps = [];
    if (M < 0.25) {
      const b = bragg(R0, zs), mx = Math.max(...b); main = b.map(v => v / mx);
    } else {
      const rs = []; for (let r = R0; r >= R0 - M - 1e-6 && r > 0.5; r -= 0.25) rs.push(r);
      nLayers = rs.length;
      const Bs = rs.map(r => bragg(r, zs));
      const plat = zs.map((z, i) => z >= R0 - M && z <= R0 - 0.15 ? i : -1).filter(i => i >= 0);
      let w = rs.map(() => 1);
      for (let it = 0; it < 250; it++) {
        const D = zs.map((_, i) => Bs.reduce((s, B, k) => s + w[k] * B[i], 0));
        w = w.map((wk, k) => { let num = 0, den = 0; plat.forEach(i => { num += Bs[k][i]; den += Bs[k][i] * D[i]; }); return den > 0 ? wk * num / den : wk; });
      }
      const D = zs.map((_, i) => Bs.reduce((s, B, k) => s + w[k] * B[i], 0));
      const pm = plat.reduce((s, i) => s + D[i], 0) / plat.length;
      main = D.map(v => v / pm);
      comps = Bs.map((B, k) => B.map(v => w[k] * v / pm));
    }
    if (H.V('pr-p') && comps.length) comps.forEach(c => series.push({d: zs.map((z, i) => [z, c[i]]), c: SER[0], w: 1, op: 0.3}));
    if (H.V('pr-x')) series.push({d: zs.map(z => [z, H.pdd(BEAMS.x6, z, 10, 100) / 100]), c: 'var(--mut)', dash: '6 4', w: 1.8, lab: '6 MV'});
    series.push({d: zs.map((z, i) => [z, main[i]]), c: SER[0], w: 3.2, lab: M < 0.25 ? 'Pristine' : 'SOBP'});
    // distal 80-20
    let z80 = NaN, z20 = NaN; for (let i = zs.length - 2; i > 0; i--) { if (isNaN(z20) && main[i] >= 0.2 && main[i + 1] < 0.2) z20 = zs[i]; if (isNaN(z80) && main[i] >= 0.8 && main[i + 1] < 0.8) z80 = zs[i]; }
    const ymax = Math.max(1.15, Math.min(1.6, Math.max(...main) * 1.08));
    H.chart($('pr-svg'), {x: [0, zmax], y: [0, ymax], xl: 'Depth in water (cm)', yl: 'Relative dose', series, vl: [{x: R0, lab: 'R = ' + R0.toFixed(1) + ' cm'}]});
    $('pr-ro').innerHTML = H.kv([['Range (Bragg–Kleeman)', R0.toFixed(1) + ' cm', 'hl'], ['Entrance / ' + (M < 0.25 ? 'peak' : 'plateau'), (main[0] / Math.max(...main.slice(0, -5))).toFixed(2)], ['Distal fall-off 80–20%', ((z20 - z80) * 10).toFixed(1) + ' mm'], ['Energy layers', String(nLayers)]]);
  };
  H.bind(host, draw);
};

/* =========================================================
   PART 7
   ========================================================= */
F.lq = host => {
  host.innerHTML = H.fig('', `
    ${H.sl('lq-a', 'α', 0.05, 0.6, 0.01, 0.3, 'Gy⁻¹')}
    ${H.sl('lq-ab', 'α/β', 1, 20, 0.5, 10, 'Gy')}
    ${H.sl('lq-d', 'Dose per fraction', 1, 10, 0.5, 2, 'Gy')}
    <div class="ro" id="lq-ro"></div>`,
    `<svg id="lq-svg" class="chart" role="img" aria-label="Cell survival curves"></svg>`,
    'Fractionated curve assumes full repair between fractions and no repopulation.');
  const draw = () => {
    const a = H.N('lq-a'), ab = H.N('lq-ab'), b = a / ab, d = H.N('lq-d');
    const xs = H.range(0, 20, 200);
    const S1 = D => Math.exp(-a * D - b * D * D), Sf = D => Math.exp(-a * D - b * d * D);
    H.chart($('lq-svg'), {x: [0, 20], y: [1e-6, 1], ylog: true, xl: 'Total dose (Gy)', yl: 'Surviving fraction',
      series: [{d: xs.map(D => [D, S1(D)]), c: SER[3], lab: 'Single dose'}, {d: xs.map(D => [D, Sf(D)]), c: SER[0], lab: d + ' Gy/fx'}], vl: [{x: ab, lab: 'D = α/β'}]});
    $('lq-ro').innerHTML = H.kv([['β', b.toFixed(4) + ' Gy⁻²'], ['SF at ' + d + ' Gy', S1(d).toFixed(3), 'hl'], ['SF2', S1(2).toFixed(3)]]);
  };
  H.bind(host, draw);
};

F.bed = host => {
  const PRE = [['60 Gy / 30', 30, 2], ['40 Gy / 15', 15, 2.67], ['26 Gy / 5', 5, 5.2], ['36.25 Gy / 5', 5, 7.25], ['48 Gy / 4', 4, 12], ['54 Gy / 3', 3, 18]];
  host.innerHTML = H.fig('', `
    <div class="grid2">${H.num('bd-n', 'Number of fractions n', 30, 1)}${H.num('bd-d', 'Dose per fraction d', 2, 0.01, 'Gy')}</div>
    ${H.sl('bd-ab', 'α/β of tissue of interest', 1, 20, 0.5, 10, 'Gy')}
    <div class="ctl"><span>Schedules</span><div class="chips">${PRE.map(p => `<button type="button" data-n="${p[1]}" data-d="${p[2]}">${p[0]}</button>`).join('')}</div></div>
    <div class="ro" id="bd-ro"></div>`,
    `<div class="bars" id="bd-bars"></div>`,
    'EQD2 of common schedules at the chosen α/β (bars) and at α/β = 3 Gy for late effects (marker).');
  host.querySelector('.chips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $('bd-n').value = b.dataset.n; $('bd-d').value = b.dataset.d; $('bd-n').dispatchEvent(new Event('input', {bubbles: true})); });
  const draw = () => {
    const n = H.N('bd-n'), d = H.N('bd-d'), ab = H.N('bd-ab');
    const bed = (n, d, ab) => n * d * (1 + d / ab), eqd = (n, d, ab) => bed(n, d, ab) / (1 + 2 / ab);
    $('bd-ro').innerHTML = H.kv([['Total dose', (n * d).toFixed(1) + ' Gy'], ['BED', bed(n, d, ab).toFixed(1) + ' Gy', 'hl'], ['EQD2', eqd(n, d, ab).toFixed(1) + ' Gy'], ['EQD2 at α/β = 3', eqd(n, d, 3).toFixed(1) + ' Gy']]);
    const rows = [...PRE.map(p => [p[0], p[1], p[2]]), ['Your schedule', n, d]];
    const mx = Math.max(...rows.map(r => Math.max(eqd(r[1], r[2], ab), eqd(r[1], r[2], 3)))) * 1.05;
    $('bd-bars').innerHTML = rows.map(r => { const e1 = eqd(r[1], r[2], ab), e3 = eqd(r[1], r[2], 3); return `<div class="bar${r[0] === 'Your schedule' ? ' me' : ''}"><div class="bl"><b>${r[0]}</b><span>${r[1]} × ${(+r[2]).toFixed(2)} Gy</span></div><div class="bt"><i style="width:${100 * e1 / mx}%"></i><u style="left:${100 * e3 / mx}%" title="α/β = 3"></u></div><em>${e1.toFixed(0)} / ${e3.toFixed(0)}</em></div>`; }).join('');
  };
  H.bind(host, draw);
};

F.tcp = host => {
  host.innerHTML = H.fig('', `
    ${H.sl('tc-dt', 'Tumour D50', 40, 90, 1, 62, 'Gy')}
    ${H.sl('tc-gt', 'Tumour γ50', 1, 4, 0.1, 2, '')}
    ${H.sl('tc-dn', 'Normal tissue D50', 50, 120, 1, 82, 'Gy')}
    ${H.sl('tc-gn', 'Normal tissue γ50', 1, 5, 0.1, 3, '')}
    ${H.sl('tc-rx', 'Prescribed dose', 30, 110, 1, 66, 'Gy')}
    <div class="ro" id="tc-ro"></div>`,
    `<svg id="tc-svg" class="chart" role="img" aria-label="TCP and NTCP curves"></svg>`, 'Logistic dose–response curves (EQD2).');
  const draw = () => {
    const P = (D, D50, g) => D <= 0 ? 0 : 1 / (1 + Math.pow(D50 / D, 4 * g));
    const dt = H.N('tc-dt'), gt = H.N('tc-gt'), dn = H.N('tc-dn'), gn = H.N('tc-gn'), rx = H.N('tc-rx');
    const xs = H.range(0, 130, 260);
    const Pp = D => P(D, dt, gt) * (1 - P(D, dn, gn));
    let best = 0, bd = 0; xs.forEach(D => { const v = Pp(D); if (v > best) { best = v; bd = D; } });
    H.chart($('tc-svg'), {x: [0, 130], y: [0, 1.05], xl: 'Dose (Gy)', yl: 'Probability',
      series: [{d: xs.map(D => [D, P(D, dt, gt)]), c: SER[1], lab: 'TCP'}, {d: xs.map(D => [D, P(D, dn, gn)]), c: SER[2], lab: 'NTCP'}, {d: xs.map(D => [D, Pp(D)]), c: SER[0], lab: 'P+', fill: 0.12}],
      vl: [{x: rx, lab: 'Rx'}, {x: bd, lab: 'optimum', c: SER[0], dy: 16}], pts: [{x: rx, y: Pp(rx)}]});
    $('tc-ro').innerHTML = H.kv([['TCP', (100 * P(rx, dt, gt)).toFixed(0) + '%'], ['NTCP', (100 * P(rx, dn, gn)).toFixed(0) + '%'], ['P+ (uncomplicated control)', (100 * Pp(rx)).toFixed(0) + '%', 'hl'], ['Optimal dose', bd.toFixed(0) + ' Gy']]);
  };
  H.bind(host, draw);
};
}
