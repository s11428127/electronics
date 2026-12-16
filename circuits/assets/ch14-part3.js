/* ============================================================
   電路學 CH14 PART 3（14.5 串聯共振、14.6 並聯共振）—— 互動模組、可改數字例題、測驗
   互動：#cv-rs（串聯：|I| vs ω、半功率點、頻寬）、#cv-rp（並聯：|V| vs ω，對偶）
   可改數字例題：#ex-147（Example 14.7）、#ex-148（Example 14.8）、#ex-149（Example 14.9 型：R 並 C 並 (r + L)）
   需要：app.js（__EE）、ch12.js（__CX、__ch12Quiz）
   ============================================================ */
(function () {
  'use strict';
  const E = window.__EE, X = window.__CX;
  if (!E || !X) return;
  const { C, Stage, label, labelCJK, liveExample, setText } = E;
  const $ = id => document.getElementById(id);
  const kfmt = w => w >= 1e3 ? X.g(w / 1e3, 4) + ' krad/s' : X.g(w, 4) + ' rad/s';

  /* 串聯／並聯的五個數字 */
  function par5(mode, R, L, Cc) {
    const w0 = 1 / Math.sqrt(L * Cc);
    if (mode === 's') { const a = R / (2 * L), r = Math.sqrt(a * a + w0 * w0); return { w0, w1: -a + r, w2: a + r, B: R / L, Q: w0 * L / R }; }
    const a = 1 / (2 * R * Cc), r = Math.sqrt(a * a + w0 * w0); return { w0, w1: -a + r, w2: a + r, B: 1 / (R * Cc), Q: R / (w0 * L) };
  }
  /* 串聯：|I|/Imax = R/|Z|；並聯：|V|/Vmax = (1/R)/|Y| */
  const resp = (mode, R, L, Cc, w) => mode === 's' ? R / Math.hypot(R, w * L - 1 / (w * Cc)) : (1 / R) / Math.hypot(1 / R, w * Cc - 1 / (w * L));

  function curvePlot(ctx, w, h, mode, R, L, Cc, cur, extra) {
    const p = par5(mode, R, L, Cc), x0 = 40, x1 = w - 16, y0 = 22, y1 = h - 34, wm = 2 * p.w0;
    const XX = om => x0 + om / wm * (x1 - x0), YY = v => y1 - v * (y1 - y0);
    ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0 - 6); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
    label(ctx, x0 - 5, YY(1) + 4, '1', C['ink-3'], 10, 'right'); label(ctx, x0 - 5, YY(0.707) + 4, '.707', C['ink-3'], 10, 'right');
    labelCJK(ctx, x0 + 4, y0 - 8, mode === 's' ? '|I| / (V<sub>m</sub>/R)' : '|V| / (I<sub>m</sub>R)', C['ink-3'], 11, 'left');
    ctx.setLineDash([4, 4]); ctx.strokeStyle = C['ink-3']; ctx.beginPath(); ctx.moveTo(x0, YY(0.707)); ctx.lineTo(x1, YY(0.707)); ctx.stroke(); ctx.setLineDash([]);
    if (extra) extra.forEach(e => { ctx.strokeStyle = C['ink-3']; ctx.lineWidth = 1.4; ctx.beginPath(); for (let i = 1; i <= 300; i++) { const om = wm * i / 300; const v = resp(mode, e.R, e.L, e.C, om); const x = XX(om), y = YY(v); i > 1 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); });
    ctx.strokeStyle = C.accent; ctx.lineWidth = 2.6; ctx.beginPath();
    for (let i = 1; i <= 400; i++) { const om = wm * i / 400, v = resp(mode, R, L, Cc, om); const x = XX(om), y = YY(v); i > 1 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    const narrow = XX(p.w2) - XX(p.w1) < 44;
    [['ω₁', p.w1], ['ω₀', p.w0], ['ω₂', p.w2]].forEach(([s, om], i) => { if (om <= 0 || om >= wm || (narrow && i !== 1)) return; const x = XX(om); ctx.strokeStyle = C.line; ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y1 + 4); ctx.stroke(); label(ctx, x + (i === 0 ? -6 : i === 2 ? 6 : 0), y1 + 16, s, i === 1 ? C.ink : C['ink-3'], 11, i === 0 ? 'right' : i === 2 ? 'left' : 'center', i === 1 ? '700' : '400'); });
    if (p.w2 < wm) { const xa = XX(p.w1), xb = XX(p.w2), y = YY(0.707) - 8; ctx.strokeStyle = C.accent; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(xb, y); ctx.stroke(); labelCJK(ctx, (xa + xb) / 2, y - 5, 'B', C.accent, 12, 'center', '700'); }
    label(ctx, x1, y1 + 28, '2ω₀', C['ink-3'], 10, 'right');
    if (cur) { const v = resp(mode, R, L, Cc, cur), x = XX(cur); if (x < x1) { ctx.setLineDash([3, 3]); ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, YY(v)); ctx.stroke(); ctx.setLineDash([]); E.disc(ctx, x, YY(v), 5, C.ink, C.surface); } }
    return p;
  }

  function bench(id, mode, cfg) {
    const cv = $(id); if (!cv) return;
    const g = Object.assign({}, cfg.def); let cmp = false;
    const st = Stage(cv, { animate: false, ratio: 0.5, minH: 240, maxH: 360, draw(ctx, w, h) {
      const L = g.L * cfg.lu, Cc = g.C * cfg.cu, R = g.R * cfg.ru, p0 = par5(mode, R, L, Cc), cur = p0.w0 * g.x;
      const extra = cmp ? [{ R: R * 4, L, C: Cc }, { R: R / 4, L, C: Cc }] : null;
      const p = curvePlot(ctx, w, h, mode, R, L, Cc, cur, extra);
      if (cmp) labelCJK(ctx, w - 18, 30, mode === 's' ? '灰線：R × 4（較寬）、R ÷ 4（較尖）' : '灰線：R × 4（較尖）、R ÷ 4（較寬）', C['ink-3'], 11, 'right');
      setText(cfg.k + '-w0', kfmt(p.w0)); setText(cfg.k + '-b', kfmt(p.B)); setText(cfg.k + '-q', X.g(p.Q, 4));
      setText(cfg.k + '-w12', kfmt(p.w1) + '、' + kfmt(p.w2));
      setText(cfg.k + '-x', X.g(resp(mode, R, L, Cc, cur), 3) + '（ω = ' + X.g(g.x, 3) + 'ω₀）');
    } });
    ['R', 'L', 'C', 'x'].forEach(k => E.bindRange(cfg.k + '-' + k.toLowerCase() + 's', v => k === 'x' ? X.g(v, 3) + ' ω₀' : X.g(v, 3) + ' ' + cfg.unit[k], v => { g[k] = v; st.redraw(); }));
    const b = $(cfg.k + '-cmp'); if (b) b.addEventListener('click', () => { cmp = !cmp; b.textContent = cmp ? '隱藏比較' : '比較：R 變 4 倍／變 1/4'; st.redraw(); });
  }
  bench('cv-rs', 's', { k: 'rs', def: { R: 2, L: 1, C: 0.4, x: 1 }, ru: 1, lu: 1e-3, cu: 1e-6, unit: { R: 'Ω', L: 'mH', C: 'μF' } });
  bench('cv-rp', 'p', { k: 'rp', def: { R: 8, L: 0.2, C: 8, x: 1 }, ru: 1e3, lu: 1e-3, cu: 1e-6, unit: { R: 'kΩ', L: 'mH', C: 'μF' } });

  /* ── Example 14.7 ── */
  liveExample('#ex-147', {
    title: '例題 · 串聯 RLC 的五個數字（課本 Example 14.7）',
    ratio: 0.42, minH: 190, maxH: 260,
    givens: [
      { id: 'e7-r', label: 'R', min: 0.5, max: 50, step: 0.5, value: 2, fmt: v => X.g(v, 3) + ' Ω' },
      { id: 'e7-l', label: 'L', min: 0.1, max: 10, step: 0.1, value: 1, fmt: v => X.g(v, 3) + ' mH' },
      { id: 'e7-c', label: 'C', min: 0.1, max: 5, step: 0.05, value: 0.4, fmt: v => X.g(v, 3) + ' μF' },
      { id: 'e7-v', label: 'V<sub>m</sub>', min: 1, max: 100, step: 1, value: 20, fmt: v => v + ' V' }
    ],
    compute: g => { const R = g['e7-r'], L = g['e7-l'] * 1e-3, Cc = g['e7-c'] * 1e-6, V = g['e7-v'], p = par5('s', R, L, Cc); return Object.assign({ R, L, Cc, V, I0: V / R, I1: V / R / Math.SQRT2, VL: p.Q * V }, p); },
    question: (g, r) => '串聯 RLC：R = ' + X.g(r.R, 3) + ' Ω、L = ' + X.g(r.L * 1e3, 3) + ' mH、C = ' + X.g(r.Cc * 1e6, 3) + ' μF，電源 ' + r.V + ' sin ωt V。求 ω<sub>0</sub>、ω<sub>1</sub>、ω<sub>2</sub>、Q、B，以及 ω<sub>0</sub>、ω<sub>1</sub> 時的電流大小。',
    questionEn: (g, r) => 'A series RLC circuit has R = ' + X.g(r.R, 3) + ' Ω, L = ' + X.g(r.L * 1e3, 3) + ' mH, C = ' + X.g(r.Cc * 1e6, 3) + ' μF, driven by ' + r.V + ' sin ωt V. Find ω<sub>0</sub>, ω<sub>1</sub>, ω<sub>2</sub>, Q, B, and the current amplitude at ω<sub>0</sub> and ω<sub>1</sub>.',
    steps: (g, r) => [
      { t: 'Step 1　共振頻率。', eq: 'ω<sub>0</sub> = 1/√(LC) = ' + kfmt(r.w0) },
      { t: 'Step 2　頻寬、Q。', eq: 'B = R/L = ' + kfmt(r.B) + '；Q = ω<sub>0</sub>/B = ' + X.g(r.Q, 4) },
      { t: 'Step 3　半功率頻率（式 14.33）。', eq: 'ω<sub>1,2</sub> = ∓R/2L + √((R/2L)<sup>2</sup> + 1/LC) = ' + kfmt(r.w1) + '、' + kfmt(r.w2), after: r.Q >= 10 ? 'Q ≥ 10：也可以用 ω<sub>0</sub> ∓ B/2 = ' + kfmt(r.w0 - r.B / 2) + '、' + kfmt(r.w0 + r.B / 2) + '，差很少。' : 'Q &lt; 10：<b>不能</b>用 ω<sub>0</sub> ∓ B/2（會得到 ' + kfmt(r.w0 - r.B / 2) + '、' + kfmt(r.w0 + r.B / 2) + '，誤差大），一定要用公式。' },
      { t: 'Step 4　電流。', eq: 'I(ω<sub>0</sub>) = V<sub>m</sub>/R = ' + X.g(r.I0, 4) + ' A；I(ω<sub>1</sub>) = I(ω<sub>2</sub>) = V<sub>m</sub>/(√2R) = ' + X.g(r.I1, 4) + ' A' },
      { t: 'Step 5　共振時電感電壓。', eq: '|V<sub>L</sub>| = QV<sub>m</sub> = ' + X.g(r.VL, 4) + ' V', after: r.Q > 1 ? '比電源 ' + r.V + ' V 大 ' + X.g(r.Q, 3) + ' 倍！電容上也一樣大，兩個剛好反相抵消。' : 'Q &lt; 1：電感電壓比電源還小。' }
    ],
    answer: (g, r) => 'ω<sub>0</sub> = ' + kfmt(r.w0) + '、ω<sub>1</sub> = ' + kfmt(r.w1) + '、ω<sub>2</sub> = ' + kfmt(r.w2) + '、Q = ' + X.g(r.Q, 4) + '、B = ' + kfmt(r.B) + '；I = ' + X.g(r.I0, 4) + ' A、' + X.g(r.I1, 4) + ' A',
    draw: (ctx, w, h, g, r) => curvePlot(ctx, w, h, 's', r.R, r.L, r.Cc)
  });

  /* ── Example 14.8 ── */
  liveExample('#ex-148', {
    title: '例題 · 並聯 RLC（課本 Example 14.8）',
    ratio: 0.42, minH: 190, maxH: 260,
    givens: [
      { id: 'e8-r', label: 'R', min: 0.1, max: 20, step: 0.1, value: 8, fmt: v => X.g(v, 3) + ' kΩ' },
      { id: 'e8-l', label: 'L', min: 0.05, max: 2, step: 0.05, value: 0.2, fmt: v => X.g(v, 3) + ' mH' },
      { id: 'e8-c', label: 'C', min: 0.5, max: 20, step: 0.5, value: 8, fmt: v => X.g(v, 3) + ' μF' }
    ],
    compute: g => { const R = g['e8-r'] * 1e3, L = g['e8-l'] * 1e-3, Cc = g['e8-c'] * 1e-6, p = par5('p', R, L, Cc); return Object.assign({ R, L, Cc, P0: 100 / (2 * R) * 1e3, P1: 100 / (4 * R) * 1e3 }, p); },
    question: (g, r) => '並聯 RLC（電源 10 sin ωt V）：R = ' + X.g(r.R / 1e3, 3) + ' kΩ、L = ' + X.g(r.L * 1e3, 3) + ' mH、C = ' + X.g(r.Cc * 1e6, 3) + ' μF。求 ω<sub>0</sub>、Q、B、ω<sub>1</sub>、ω<sub>2</sub>，以及共振和半功率時消耗的功率。',
    questionEn: (g, r) => 'In a parallel RLC circuit driven by 10 sin ωt V, R = ' + X.g(r.R / 1e3, 3) + ' kΩ, L = ' + X.g(r.L * 1e3, 3) + ' mH, C = ' + X.g(r.Cc * 1e6, 3) + ' μF. Calculate ω<sub>0</sub>, Q, B, ω<sub>1</sub>, ω<sub>2</sub>, and the power at resonance and at the half-power frequencies.',
    steps: (g, r) => [
      { t: 'Step 1　共振頻率。', eq: 'ω<sub>0</sub> = 1/√(LC) = ' + kfmt(r.w0), after: '跟串聯同一個公式。' },
      { t: 'Step 2　品質因數。', eq: 'Q = R/(ω<sub>0</sub>L) = ' + X.g(r.Q, 4), after: '並聯：R 越大 Q 越大；把 R 拉大看看曲線變尖。' },
      { t: 'Step 3　頻寬。', eq: 'B = ω<sub>0</sub>/Q = 1/RC = ' + kfmt(r.B) },
      { t: 'Step 4　半功率頻率。', eq: 'ω<sub>1</sub> = ' + kfmt(r.w1) + '、ω<sub>2</sub> = ' + kfmt(r.w2), after: r.Q >= 10 ? '高 Q：差不多就是 ω<sub>0</sub> ∓ B/2。' : 'Q &lt; 10：用式 14.45 算，不是對稱的。' },
      { t: 'Step 5　功率。', eq: 'P(ω<sub>0</sub>) = V<sub>m</sub><sup>2</sup>/2R = ' + X.g(r.P0, 4) + ' mW；P(ω<sub>1</sub>) = P(ω<sub>2</sub>) = ' + X.g(r.P1, 4) + ' mW', after: '共振時 LC 像斷路，電流全部走 R。' }
    ],
    answer: (g, r) => 'ω<sub>0</sub> = ' + kfmt(r.w0) + '、Q = ' + X.g(r.Q, 4) + '、B = ' + kfmt(r.B) + '、ω<sub>1</sub> = ' + kfmt(r.w1) + '、ω<sub>2</sub> = ' + kfmt(r.w2) + '；P = ' + X.g(r.P0, 4) + ' mW、' + X.g(r.P1, 4) + ' mW',
    draw: (ctx, w, h, g, r) => curvePlot(ctx, w, h, 'p', r.R, r.L, r.Cc)
  });

  /* ── Example 14.9 型 ── */
  liveExample('#ex-149', {
    title: '例題 · 電感串了電阻的共振（課本 Example 14.9）',
    ratio: 0.36, minH: 170, maxH: 230,
    givens: [
      { id: 'e9-c', label: 'C', min: 0.02, max: 0.5, step: 0.01, value: 0.1, fmt: v => X.g(v, 3) + ' F' },
      { id: 'e9-l', label: 'L', min: 0.5, max: 5, step: 0.1, value: 2, fmt: v => X.g(v, 3) + ' H' },
      { id: 'e9-r', label: '跟 L 串聯的 r', min: 0, max: 6, step: 0.1, value: 2, fmt: v => X.g(v, 3) + ' Ω' }
    ],
    compute: g => { const Cc = g['e9-c'], L = g['e9-l'], r = g['e9-r'], d = 1 / (L * Cc) - r * r / (L * L); return { Cc, L, r, d, w0: d > 0 ? Math.sqrt(d) : NaN, wi: 1 / Math.sqrt(L * Cc), lim: Math.sqrt(L / Cc) }; },
    question: (g, r) => '電流源並聯三支：C = ' + X.g(r.Cc, 3) + ' F、10 Ω、以及 L = ' + X.g(r.L, 3) + ' H 串 r = ' + X.g(r.r, 3) + ' Ω。求共振頻率。',
    questionEn: (g, r) => 'A current source drives three parallel branches: C = ' + X.g(r.Cc, 3) + ' F, 10 Ω, and L = ' + X.g(r.L, 3) + ' H in series with r = ' + X.g(r.r, 3) + ' Ω. Find the resonant frequency.',
    steps: (g, r) => [
      { t: 'Step 1　輸入導納。', eq: 'Y = jωC + 1/10 + 1/(r + jωL) = 1/10 + jωC + (r − jωL)/(r<sup>2</sup> + ω<sup>2</sup>L<sup>2</sup>)' },
      { t: 'Step 2　虛部 = 0。', eq: 'ωC = ωL/(r<sup>2</sup> + ω<sup>2</sup>L<sup>2</sup>) ⟹ r<sup>2</sup> + ω<sup>2</sup>L<sup>2</sup> = L/C', after: '10 Ω 是實數，不影響共振頻率。' },
      { t: 'Step 3　解。', eq: 'ω<sub>0</sub><sup>2</sup> = 1/LC − r<sup>2</sup>/L<sup>2</sup> = ' + X.g(1 / (r.L * r.Cc), 4) + ' − ' + X.g(r.r * r.r / (r.L * r.L), 4) + ' = ' + X.g(r.d, 4), after: r.d > 0 ? '' : 'r 太大（r<sup>2</sup> ≥ L/C）：虛部永遠不會等於 0，<b>沒有共振</b>。' },
      { t: 'Step 4　比較。', eq: r.d > 0 ? 'ω<sub>0</sub> = ' + X.g(r.w0, 4) + ' rad/s；1/√(LC) = ' + X.g(r.wi, 4) + ' rad/s' : '沒有共振（r 要小於 √(L/C) = ' + X.g(r.lim, 3) + ' Ω）', after: r.r === 0 ? 'r = 0 時兩個剛好一樣：就是標準的並聯 RLC。' : '電感串了電阻，共振頻率比 1/√(LC) 低。' }
    ],
    answer: (g, r) => r.d > 0 ? 'ω<sub>0</sub> = ' + X.g(r.w0, 4) + ' rad/s' : '沒有共振',
    draw: (ctx, w, h, g, r) => {
      const x0 = 40, x1 = w - 16, y0 = 18, y1 = h - 28, wm = r.wi * 2;
      const im = om => om * r.Cc - om * r.L / (r.r * r.r + om * om * r.L * r.L);
      let mx = 0; for (let i = 1; i <= 200; i++) mx = Math.max(mx, Math.abs(im(wm * i / 200)));
      const XX = om => x0 + om / wm * (x1 - x0), YY = v => (y0 + y1) / 2 - v / mx * (y1 - y0) / 2;
      ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.moveTo(x0, YY(0)); ctx.lineTo(x1, YY(0)); ctx.stroke();
      ctx.strokeStyle = C.accent; ctx.lineWidth = 2.4; ctx.beginPath(); for (let i = 1; i <= 300; i++) { const om = wm * i / 300; const x = XX(om), y = YY(im(om)); i > 1 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      labelCJK(ctx, x0 + 4, y0 + 10, 'Im(Y)', C['ink-3'], 11, 'left');
      if (r.d > 0) { E.disc(ctx, XX(r.w0), YY(0), 5, C.accent, C.surface); labelCJK(ctx, XX(r.w0), YY(0) + 18, 'ω₀ = ' + X.g(r.w0, 3), C.accent, 12, 'center', '700'); }
      ctx.setLineDash([3, 3]); ctx.strokeStyle = C['ink-3']; ctx.beginPath(); ctx.moveTo(XX(r.wi), y0); ctx.lineTo(XX(r.wi), y1); ctx.stroke(); ctx.setLineDash([]); label(ctx, XX(r.wi) + 4, y0 + 10, '1/√LC', C['ink-3'], 10, 'left');
    }
  });

  if (window.__ch12Quiz) window.__ch12Quiz([
    { zh: '共振的條件是？', en: 'Resonance occurs when:', o: [['轉移函數的虛部 = 0', 'the imaginary part of the transfer function is zero'], ['實部 = 0', 'the real part is zero'], ['R = 0', 'R = 0'], ['ω = 0', 'ω = 0']], a: 0, e: '電感、電容的電抗互相抵消。' },
    { zh: '串聯 RLC 共振時，阻抗？', en: 'At resonance, the impedance of a series RLC circuit is:', o: [['R（最小）', 'R (minimum)'], ['無限大', 'infinite'], ['0', 'zero'], ['jωL', 'jωL']], a: 0, e: 'LC 串聯像短路。' },
    { zh: '串聯共振時電感電壓的大小？', en: 'At series resonance, |V<sub>L</sub>| equals:', o: [['QV<sub>m</sub>', 'QV<sub>m</sub>'], ['V<sub>m</sub>', 'V<sub>m</sub>'], ['V<sub>m</sub>/Q', 'V<sub>m</sub>/Q'], ['0', '0']], a: 0, e: '可以比電源大很多。' },
    { zh: '半功率頻率時，串聯電路的電流是最大值的？', en: 'At the half-power frequencies the current is ___ of its maximum.', o: [['0.707 倍', '0.707'], ['0.5 倍', '0.5'], ['0.25 倍', '0.25'], ['一樣', 'the same']], a: 0, e: '功率 ∝ I²，一半功率 → 1/√2。' },
    { zh: '兩個半功率頻率的差叫？', en: 'The difference between the half-power frequencies is called the:', o: [['頻寬', 'bandwidth'], ['品質因數', 'quality factor'], ['共振頻率', 'resonant frequency'], ['截止頻率', 'cutoff frequency']], a: 0, e: 'Review Question 14.5。' },
    { zh: 'ω<sub>0</sub> 跟 ω<sub>1</sub>、ω<sub>2</sub> 的關係？', en: 'ω<sub>0</sub> relates to ω<sub>1</sub>, ω<sub>2</sub> as:', o: [['ω<sub>0</sub> = √(ω<sub>1</sub>ω<sub>2</sub>)', 'geometric mean'], ['ω<sub>0</sub> = (ω<sub>1</sub> + ω<sub>2</sub>)/2', 'arithmetic mean'], ['ω<sub>0</sub> = ω<sub>2</sub> − ω<sub>1</sub>', 'the difference'], ['ω<sub>0</sub> = ω<sub>1</sub>ω<sub>2</sub>', 'the product']], a: 0, e: '幾何平均（式 14.34）。' },
    { zh: '串聯 RLC 中哪個 Q 的共振曲線最陡？', en: 'Which Q gives the steepest response near resonance?', o: [['Q = 20', 'Q = 20'], ['Q = 12', 'Q = 12'], ['Q = 8', 'Q = 8'], ['Q = 4', 'Q = 4']], a: 0, e: 'Review Question 14.6：Q 越大越尖。' },
    { zh: '並聯 RLC 的頻寬 B 跟 R 成正比？', en: 'In a parallel RLC circuit, B is directly proportional to R.', o: [['錯（B = 1/RC，反比）', 'False (B = 1/RC)'], ['對', 'True'], ['跟 R 無關', 'independent of R'], ['跟 R² 成正比', 'proportional to R²']], a: 0, e: 'Review Question 14.7。' },
    { zh: '並聯共振時，LC 並聯像？', en: 'At parallel resonance, the parallel LC combination acts like:', o: [['斷路', 'an open circuit'], ['短路', 'a short circuit'], ['一個電阻', 'a resistor'], ['電流源', 'a current source']], a: 0, e: '電流全部走 R。' },
    { zh: '高 Q（Q ≥ 10）時，ω<sub>1</sub> 可以近似為？', en: 'For Q ≥ 10, ω<sub>1</sub> ≈', o: [['ω<sub>0</sub> − B/2', 'ω<sub>0</sub> − B/2'], ['ω<sub>0</sub> − B', 'ω<sub>0</sub> − B'], ['ω<sub>0</sub>/2', 'ω<sub>0</sub>/2'], ['B/2', 'B/2']], a: 0, e: '式 14.40、14.49。' }
  ], ['共振會了！下一頁：濾波器。', '再拉一下 R 看曲線變尖變鈍，記住串聯、並聯剛好相反。', '先回故事模式看「鞦韆」和「對偶」那幾幕。']);
})();
