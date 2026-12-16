/* ============================================================
   電路學 CH14 PART 4（14.7 被動濾波器、14.8 主動濾波器）—— 互動模組、可改數字例題、測驗
   互動：#cv-pf（四種被動濾波器：|H| vs ω，理想形狀對照）、#cv-af（主動濾波器：增益 dB vs ω，可以 > 0 dB）
   可改數字例題：#ex-1410（二階低通截止頻率）、#ex-1411（帶拒設計）、#ex-1412（主動低通設計）、#ex-1413（主動帶通設計）
   需要：app.js（__EE）、ch12.js（__CX、__ch12Quiz）、ch14-ex4.js（__F14 電路圖）
   ============================================================ */
(function () {
  'use strict';
  const E = window.__EE, X = window.__CX;
  if (!E || !X) return;
  const { C, Stage, label, labelCJK, liveExample } = E;
  const setText = (id, v) => { const e = document.getElementById(id); if (e) e.innerHTML = v; };
  const $ = id => document.getElementById(id), L10 = Math.log10;
  const kfmt = w => w >= 1e3 ? X.g(w / 1e3, 4) + ' krad/s' : X.g(w, 4) + ' rad/s';

  /* 被動濾波器的 |H|（R 串 L、C 的那幾種） */
  const HP = {
    lp: (w, p) => 1 / Math.hypot(1, w * p.R * p.C),
    hp: (w, p) => { const x = w * p.R * p.C; return x / Math.hypot(1, x); },
    bp: (w, p) => p.R / Math.hypot(p.R, w * p.L - 1 / (w * p.C)),
    bs: (w, p) => { const x = w * p.L - 1 / (w * p.C); return Math.abs(x) / Math.hypot(p.R, x); }
  };
  const NAME = { lp: '低通（RC，輸出在 C）', hp: '高通（RC，輸出在 R）', bp: '帶通（串聯 RLC，輸出在 R）', bs: '帶拒（串聯 RLC，輸出在 LC）' };
  const TAB = { lp: ['1', '0', 'H(ω<sub>c</sub>) = 0.707'], hp: ['0', '1', 'H(ω<sub>c</sub>) = 0.707'], bp: ['0', '0', 'H(ω<sub>0</sub>) = 1'], bs: ['1', '1', 'H(ω<sub>0</sub>) = 0'] };

  (function pf() {
    const cv = $('cv-pf'); if (!cv) return;
    const ks = ['lp', 'hp', 'bp', 'bs']; let k = 0; const g = { R: 1, L: 10, C: 1 };
    const fig = $('pf-fig');
    const st = Stage(cv, { animate: false, ratio: 0.5, minH: 230, maxH: 340, draw(ctx, w, h) {
      const t = ks[k], p = { R: g.R * 1e3, L: g.L * 1e-3, C: g.C * 1e-6 };
      const wc = t === 'lp' || t === 'hp' ? 1 / (p.R * p.C) : 1 / Math.sqrt(p.L * p.C), lo = L10(wc) - 2, hi = L10(wc) + 2;
      const x0 = 40, x1 = w - 16, y0 = 22, y1 = h - 34, XX = om => x0 + (L10(om) - lo) / (hi - lo) * (x1 - x0), YY = v => y1 - v * (y1 - y0);
      ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0 - 6); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      label(ctx, x0 - 5, YY(1) + 4, '1', C['ink-3'], 10, 'right'); label(ctx, x0 - 5, YY(0.707) + 4, '.707', C['ink-3'], 10, 'right');
      ctx.setLineDash([4, 4]); ctx.strokeStyle = C['ink-3']; ctx.beginPath(); ctx.moveTo(x0, YY(0.707)); ctx.lineTo(x1, YY(0.707)); ctx.stroke(); ctx.setLineDash([]);
      /* 理想 */
      let a = wc, b = wc; if (t === 'bp' || t === 'bs') { const B = p.R / p.L, r = Math.sqrt(B * B / 4 + wc * wc); a = r - B / 2; b = r + B / 2; }
      const ideal = om => t === 'lp' ? (om < wc ? 1 : 0) : t === 'hp' ? (om > wc ? 1 : 0) : t === 'bp' ? (om > a && om < b ? 1 : 0) : (om > a && om < b ? 0 : 1);
      ctx.strokeStyle = C['ink-3']; ctx.lineWidth = 1.6; ctx.beginPath(); for (let i = 0; i <= 400; i++) { const om = Math.pow(10, lo + (hi - lo) * i / 400); const x = XX(om), y = YY(ideal(om)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      ctx.strokeStyle = C.accent; ctx.lineWidth = 2.6; ctx.beginPath(); for (let i = 0; i <= 400; i++) { const om = Math.pow(10, lo + (hi - lo) * i / 400); const x = XX(om), y = YY(HP[t](om, p)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      [[-2, '0.01'], [-1, '0.1'], [0, t === 'lp' || t === 'hp' ? 'ω<sub>c</sub>' : 'ω<sub>0</sub>'], [1, '10'], [2, '100']].forEach(([d, s]) => labelCJK(ctx, XX(Math.pow(10, L10(wc) + d)), y1 + 16, s, d ? C['ink-3'] : C.ink, 11, 'center', d ? '400' : '700'));
      labelCJK(ctx, x1, y0, '灰：理想　藍：實際', C['ink-3'], 11, 'right');
      $('pf-kind').textContent = '濾波器：' + NAME[t];
      setText('pf-wc', (t === 'lp' || t === 'hp' ? 'ω<sub>c</sub> = 1/RC = ' : 'ω<sub>0</sub> = 1/√(LC) = ') + kfmt(wc));
      setText('pf-tab', 'H(0) = ' + TAB[t][0] + '、H(∞) = ' + TAB[t][1] + '、' + TAB[t][2]);
      setText('pf-b', t === 'bp' || t === 'bs' ? 'B = R/L = ' + kfmt(p.R / p.L) + '、Q = ' + X.g(wc * p.L / p.R, 3) : '—');
      if (fig && window.__F14) fig.innerHTML = window.__F14[t];
      ['pf-ls'].forEach(id => { const c = $(id); if (c) c.closest('.ctrl').style.display = t === 'bp' || t === 'bs' ? '' : 'none'; });
    } });
    E.bindRange('pf-rs', v => X.g(v, 3) + ' kΩ', v => { g.R = v; st.redraw(); });
    E.bindRange('pf-ls', v => X.g(v, 3) + ' mH', v => { g.L = v; st.redraw(); });
    E.bindRange('pf-cs', v => X.g(v, 3) + ' μF', v => { g.C = v; st.redraw(); });
    $('pf-kind').addEventListener('click', () => { k = (k + 1) % 4; st.redraw(); });
  })();

  (function af() {
    const cv = $('cv-af'); if (!cv) return;
    const ks = ['lp', 'hp', 'bp']; let k = 0; const g = { K: 4, f1: 250, f2: 3000 };
    const fig = $('af-fig');
    const Hm = (t, w) => { const w1 = 2 * Math.PI * g.f1, w2 = 2 * Math.PI * g.f2; if (t === 'lp') return g.K / Math.hypot(1, w / w2); if (t === 'hp') return g.K * (w / w1) / Math.hypot(1, w / w1); return g.K * (w / w1) / (Math.hypot(1, w / w1) * Math.hypot(1, w / w2)); };
    const st = Stage(cv, { animate: false, ratio: 0.5, minH: 230, maxH: 340, draw(ctx, w, h) {
      const t = ks[k], lo = 0, hi = 5, ymin = -40, ymax = 40;
      const x0 = 40, x1 = w - 16, y0 = 16, y1 = h - 30, XX = f => x0 + (L10(f) - lo) / (hi - lo) * (x1 - x0), YY = v => y1 - (v - ymin) / (ymax - ymin) * (y1 - y0);
      ctx.strokeStyle = C.line; ctx.lineWidth = 1;
      for (let l = lo; l <= hi; l++) { const x = XX(Math.pow(10, l)); ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); label(ctx, x, y1 + 15, ['1', '10', '100', '1k', '10k', '100k'][l] + (l === 0 ? ' Hz' : ''), C['ink-3'], 10, 'center'); }
      for (let v = ymin; v <= ymax; v += 20) { const y = YY(v); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.lineWidth = v === 0 ? 1.8 : 1; ctx.stroke(); ctx.lineWidth = 1; label(ctx, x0 - 5, y + 4, (v < 0 ? '−' + (-v) : v) + '', C['ink-3'], 10, 'right'); }
      labelCJK(ctx, x0 + 4, y0 + 10, '增益 dB', C['ink-3'], 10, 'left');
      ctx.strokeStyle = C.accent; ctx.lineWidth = 2.6; ctx.beginPath(); for (let i = 0; i <= 300; i++) { const f = Math.pow(10, lo + (hi - lo) * i / 300); const x = XX(f), y = YY(Math.max(ymin, 20 * L10(Hm(t, 2 * Math.PI * f)))); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      labelCJK(ctx, x0 + 6, YY(0) + 14, '0 dB = 增益 1（被動濾波器最多到這裡）', C['ink-3'], 10.5, 'left');
      const pk = t === 'bp' ? Hm(t, 2 * Math.PI * Math.sqrt(g.f1 * g.f2)) : g.K;
      $('af-kind').textContent = '濾波器：' + ['主動低通（設 f₂）', '主動高通（設 f₁）', '主動帶通（低通＋高通＋反相器）'][k];
      setText('af-g', X.g(pk, 3) + ' 倍 = ' + X.g(20 * L10(pk), 3) + ' dB');
      setText('af-fc', t === 'lp' ? 'f<sub>c</sub> = ' + X.g(g.f2, 4) + ' Hz' : t === 'hp' ? 'f<sub>c</sub> = ' + X.g(g.f1, 4) + ' Hz' : 'f<sub>1</sub> = ' + X.g(g.f1, 4) + '、f<sub>2</sub> = ' + X.g(g.f2, 4) + ' Hz、f<sub>0</sub> = ' + X.g(Math.sqrt(g.f1 * g.f2), 4) + ' Hz');
      if (fig && window.__F14) fig.innerHTML = window.__F14[['alp', 'ahp', 'abp'][k]];
      $('af-f1').closest('.ctrl').style.display = t === 'lp' ? 'none' : ''; $('af-f2').closest('.ctrl').style.display = t === 'hp' ? 'none' : '';
    } });
    E.bindRange('af-k', v => X.g(v, 3) + ' 倍', v => { g.K = v; st.redraw(); });
    E.bindRange('af-f1', v => X.g(Math.pow(10, v), 3) + ' Hz', v => { g.f1 = Math.pow(10, v); st.redraw(); });
    E.bindRange('af-f2', v => X.g(Math.pow(10, v), 3) + ' Hz', v => { g.f2 = Math.pow(10, v); st.redraw(); });
    $('af-kind').addEventListener('click', () => { k = (k + 1) % 3; st.redraw(); });
  })();

  const curve = (ctx, w, h, fn, lo, hi, mark, ymax) => {
    const x0 = 40, x1 = w - 16, y0 = 16, y1 = h - 28, Y = ymax || 1, XX = om => x0 + (L10(om) - lo) / (hi - lo) * (x1 - x0), YY = v => y1 - v / Y * (y1 - y0);
    ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.setLineDash([4, 4]); ctx.strokeStyle = C['ink-3']; ctx.beginPath(); ctx.moveTo(x0, YY(0.707 * Y)); ctx.lineTo(x1, YY(0.707 * Y)); ctx.stroke(); ctx.setLineDash([]);
    label(ctx, x0 - 5, YY(Y) + 4, X.g(Y, 3), C['ink-3'], 10, 'right'); label(ctx, x0 - 5, YY(0.707 * Y) + 4, X.g(0.707 * Y, 3), C['ink-3'], 10, 'right');
    ctx.strokeStyle = C.accent; ctx.lineWidth = 2.6; ctx.beginPath(); for (let i = 0; i <= 300; i++) { const om = Math.pow(10, lo + (hi - lo) * i / 300); const x = XX(om), y = YY(Math.min(Y * 1.05, fn(om))); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    (mark || []).forEach(m => { E.disc(ctx, XX(m[0]), YY(fn(m[0])), 5, C.accent, C.surface); labelCJK(ctx, XX(m[0]), y1 + 16, m[1], C.accent, 11, 'center', '700'); });
  };

  liveExample('#ex-1410', {
    title: '例題 · 二階低通的截止頻率（課本 Example 14.10）',
    ratio: 0.36, minH: 170, maxH: 230,
    givens: [
      { id: 'a0-r', label: 'R', min: 0.2, max: 10, step: 0.1, value: 2, fmt: v => X.g(v, 3) + ' kΩ' },
      { id: 'a0-l', label: 'L', min: 0.2, max: 5, step: 0.1, value: 2, fmt: v => X.g(v, 3) + ' H' },
      { id: 'a0-c', label: 'C', min: 0.2, max: 10, step: 0.1, value: 2, fmt: v => X.g(v, 3) + ' μF' }
    ],
    compute: g => {
      const R = g['a0-r'] * 1e3, L = g['a0-l'], Cc = g['a0-c'] * 1e-6, a = L * L * Cc * Cc, b = L * L / (R * R) - 2 * L * Cc, x = (-b + Math.sqrt(b * b + 4 * a)) / (2 * a);
      return { R, L, Cc, a, b, x, wc: Math.sqrt(x), w0: 1 / Math.sqrt(L * Cc), H: om => R / Math.hypot(R - om * om * R * L * Cc, om * L) };
    },
    question: (g, r) => 'L 串聯、後面 R ∥ C（圖 14.39），R = ' + X.g(r.R / 1e3, 3) + ' kΩ、L = ' + X.g(r.L, 3) + ' H、C = ' + X.g(r.Cc * 1e6, 3) + ' μF。求截止頻率。',
    questionEn: (g, r) => 'For the filter of Fig. 14.39 with R = ' + X.g(r.R / 1e3, 3) + ' kΩ, L = ' + X.g(r.L, 3) + ' H, C = ' + X.g(r.Cc * 1e6, 3) + ' μF, find the cutoff frequency.',
    steps: (g, r) => [
      { t: 'Step 1　轉移函數。', eq: 'H(ω) = R/(−ω<sup>2</sup>RLC + jωL + R)，H(0) = 1、H(∞) = 0 → 低通' },
      { t: 'Step 2　令 H<sup>2</sup> = 1/2。', eq: '(1 − ω<sub>c</sub><sup>2</sup>LC)<sup>2</sup> + (ω<sub>c</sub>L/R)<sup>2</sup> = 2' },
      { t: 'Step 3　展開成 x = ω<sub>c</sub><sup>2</sup> 的二次式。', eq: '(LC)<sup>2</sup>x<sup>2</sup> + (L<sup>2</sup>/R<sup>2</sup> − 2LC)x − 1 = 0：' + X.g(r.a, 4) + 'x<sup>2</sup> + (' + X.g(r.b, 4) + ')x − 1 = 0' },
      { t: 'Step 4　取正根。', eq: 'x = ' + X.g(r.x, 4) + ' ⟹ ω<sub>c</sub> = ' + X.g(r.wc, 4) + ' rad/s', after: '對照：1/√(LC) = ' + X.g(r.w0, 4) + ' rad/s。' + (r.wc > r.w0 ? 'R 大（阻尼小），截止頻率比 1/√(LC) 還高，曲線在轉角附近會鼓起來。' : 'R 小（阻尼大），截止頻率比 1/√(LC) 低。') }
    ],
    answer: (g, r) => '二階低通，ω<sub>c</sub> ≈ ' + X.g(r.wc, 4) + ' rad/s',
    draw: (ctx, w, h, g, r) => curve(ctx, w, h, r.H, L10(r.wc) - 2, L10(r.wc) + 1.5, [[r.wc, 'ω<sub>c</sub>']], Math.max(1, ...[0.5, 0.8, 1, 1.2].map(k => r.H(r.w0 * k))))
  });

  liveExample('#ex-1411', {
    title: '例題 · 設計帶拒濾波器（課本 Example 14.11）',
    ratio: 0.34, minH: 160, maxH: 220,
    givens: [
      { id: 'a1-f', label: '要擋掉的頻率 f<sub>0</sub>', min: 50, max: 2000, step: 10, value: 200, fmt: v => v + ' Hz' },
      { id: 'a1-b', label: '頻寬（Hz）', min: 5, max: 500, step: 5, value: 100, fmt: v => v + ' Hz' },
      { id: 'a1-r', label: 'R', min: 10, max: 1000, step: 10, value: 150, fmt: v => v + ' Ω' }
    ],
    compute: g => { const f0 = g['a1-f'], Bh = g['a1-b'], R = g['a1-r'], B = 2 * Math.PI * Bh, L = R / B, w0 = 2 * Math.PI * f0, Cc = 1 / (w0 * w0 * L); return { f0, Bh, R, B, L, w0, Cc, Q: f0 / Bh }; },
    question: (g, r) => '帶拒濾波器（圖 14.37）要擋掉 ' + r.f0 + ' Hz，頻寬 ' + r.Bh + ' Hz，R = ' + r.R + ' Ω。求 L、C。',
    questionEn: (g, r) => 'The band-stop filter in Fig. 14.37 is to reject a ' + r.f0 + '-Hz sinusoid with a bandwidth of ' + r.Bh + ' Hz. Take R = ' + r.R + ' Ω and find L and C.',
    steps: (g, r) => [
      { t: 'Step 1　頻寬換 rad/s。', eq: 'B = 2π(' + r.Bh + ') = ' + X.g(r.B, 4) + ' rad/s' },
      { t: 'Step 2　L = R/B。', eq: 'L = ' + r.R + '/' + X.g(r.B, 4) + ' = ' + X.g(r.L, 4) + ' H' },
      { t: 'Step 3　C = 1/(ω<sub>0</sub><sup>2</sup>L)。', eq: 'ω<sub>0</sub> = 2π(' + r.f0 + ') = ' + X.g(r.w0, 4) + ' rad/s；C = ' + X.g(r.Cc * 1e6, 4) + ' μF' },
      { t: 'Step 4　看一下 Q。', eq: 'Q = f<sub>0</sub>/B = ' + X.g(r.Q, 3), after: r.Q >= 10 ? '高 Q：缺口很窄，只挖掉 ' + r.f0 + ' Hz 附近。' : 'Q 不大：缺口很寬，連旁邊的頻率也會被削弱。' }
    ],
    answer: (g, r) => 'L = ' + X.g(r.L, 4) + ' H、C = ' + X.g(r.Cc * 1e6, 4) + ' μF',
    draw: (ctx, w, h, g, r) => curve(ctx, w, h, om => HP.bs(om, { R: r.R, L: r.L, C: r.Cc }), L10(r.w0) - 1.5, L10(r.w0) + 1.5, [[r.w0, r.f0 + ' Hz']])
  });

  liveExample('#ex-1412', {
    title: '例題 · 設計主動低通（課本 Example 14.12）',
    ratio: 0.32, minH: 150, maxH: 210,
    givens: [
      { id: 'a2-k', label: '直流增益', min: 1, max: 20, step: 0.5, value: 4, fmt: v => X.g(v, 3) },
      { id: 'a2-f', label: '轉角頻率', min: 50, max: 5000, step: 50, value: 500, fmt: v => v + ' Hz' },
      { id: 'a2-c', label: '自己選 C<sub>f</sub>', min: 0.01, max: 1, step: 0.01, value: 0.2, fmt: v => X.g(v, 3) + ' μF' }
    ],
    compute: g => { const K = g['a2-k'], f = g['a2-f'], Cf = g['a2-c'] * 1e-6, Rf = 1 / (2 * Math.PI * f * Cf); return { K, f, Cf, Rf, Ri: Rf / K }; },
    question: (g, r) => '設計主動低通（圖 14.42）：直流增益 ' + X.g(r.K, 3) + '、轉角頻率 ' + r.f + ' Hz，選 C<sub>f</sub> = ' + X.g(r.Cf * 1e6, 3) + ' μF。',
    questionEn: (g, r) => 'Design an active low-pass filter with a dc gain of ' + X.g(r.K, 3) + ' and a corner frequency of ' + r.f + ' Hz, using C<sub>f</sub> = ' + X.g(r.Cf * 1e6, 3) + ' μF.',
    steps: (g, r) => [
      { t: 'Step 1　轉角頻率決定 R<sub>f</sub>。', eq: 'R<sub>f</sub> = 1/(2πf<sub>c</sub>C<sub>f</sub>) = ' + X.g(r.Rf / 1e3, 4) + ' kΩ', after: '式 14.61：ω<sub>c</sub> = 1/R<sub>f</sub>C<sub>f</sub>，跟 R<sub>i</sub> 無關。' },
      { t: 'Step 2　增益決定 R<sub>i</sub>。', eq: 'R<sub>i</sub> = R<sub>f</sub>/K = ' + X.g(r.Ri / 1e3, 4) + ' kΩ', after: r.Ri < 100 ? 'R<sub>i</sub> 太小（不到 100 Ω），換一個比較小的 C<sub>f</sub> 讓電阻變大比較實際。' : '直流增益 −R<sub>f</sub>/R<sub>i</sub>（反相）。' }
    ],
    answer: (g, r) => 'R<sub>f</sub> = ' + X.g(r.Rf / 1e3, 4) + ' kΩ、R<sub>i</sub> = ' + X.g(r.Ri / 1e3, 4) + ' kΩ'
  });

  liveExample('#ex-1413', {
    title: '例題 · 設計主動帶通（課本 Example 14.13）',
    ratio: 0.36, minH: 170, maxH: 230,
    givens: [
      { id: 'a3-1', label: 'f<sub>1</sub>（下）', min: 20, max: 2000, step: 10, value: 250, fmt: v => v + ' Hz' },
      { id: 'a3-2', label: 'f<sub>2</sub>（上）', min: 500, max: 20000, step: 100, value: 3000, fmt: v => v + ' Hz' },
      { id: 'a3-k', label: '通帶增益 K', min: 1, max: 50, step: 1, value: 10, fmt: v => v },
      { id: 'a3-r', label: 'R', min: 1, max: 100, step: 1, value: 20, fmt: v => v + ' kΩ' }
    ],
    compute: g => {
      let f1 = g['a3-1'], f2 = g['a3-2']; if (f1 > f2) [f1, f2] = [f2, f1];
      const K = g['a3-k'], R = g['a3-r'] * 1e3, C2 = 1 / (2 * Math.PI * f1 * R), C1 = 1 / (2 * Math.PI * f2 * R), ratio = K * (f1 + f2) / f2;
      return { f1, f2, K, R, C1, C2, ratio, Rf: ratio * 10, f0: Math.sqrt(f1 * f2) };
    },
    question: (g, r) => '用圖 14.45 設計帶通：' + r.f1 + '～' + r.f2 + ' Hz 通過、K = ' + r.K + '，R = ' + X.g(r.R / 1e3, 3) + ' kΩ。',
    questionEn: (g, r) => 'Design a band-pass filter in the form of Fig. 14.45 to pass ' + r.f1 + ' to ' + r.f2 + ' Hz with K = ' + r.K + '. Select R = ' + X.g(r.R / 1e3, 3) + ' kΩ.',
    steps: (g, r) => [
      { t: 'Step 1　高通設下截止。', eq: 'C<sub>2</sub> = 1/(2πf<sub>1</sub>R) = ' + X.g(r.C2 * 1e9, 4) + ' nF' },
      { t: 'Step 2　低通設上截止。', eq: 'C<sub>1</sub> = 1/(2πf<sub>2</sub>R) = ' + X.g(r.C1 * 1e9, 4) + ' nF' },
      { t: 'Step 3　增益比。', eq: 'R<sub>f</sub>/R<sub>i</sub> = K(f<sub>1</sub> + f<sub>2</sub>)/f<sub>2</sub> = ' + X.g(r.ratio, 4), after: r.f2 / r.f1 < 5 ? 'f<sub>1</sub>、f<sub>2</sub> 太接近：兩級互相拉低，R<sub>f</sub>/R<sub>i</sub> 要比 K 大很多才補得回來。' : '頻帶夠寬，R<sub>f</sub>/R<sub>i</sub> 只比 K 大一點。' },
      { t: 'Step 4　選 R<sub>i</sub> = 10 kΩ。', eq: 'R<sub>f</sub> = ' + X.g(r.Rf, 4) + ' kΩ' }
    ],
    answer: (g, r) => 'C<sub>2</sub> = ' + X.g(r.C2 * 1e9, 4) + ' nF、C<sub>1</sub> = ' + X.g(r.C1 * 1e9, 4) + ' nF、R<sub>i</sub> = 10 kΩ、R<sub>f</sub> = ' + X.g(r.Rf, 4) + ' kΩ',
    draw: (ctx, w, h, g, r) => { const fn = f => r.ratio * (f / r.f1) / (Math.hypot(1, f / r.f1) * Math.hypot(1, f / r.f2)); curve(ctx, w, h, fn, L10(r.f1) - 1.3, L10(r.f2) + 1.3, [[r.f1, 'f<sub>1</sub>'], [r.f2, 'f<sub>2</sub>']], r.K); }
  });

  if (window.__ch12Quiz) window.__ch12Quiz([
    { zh: '濾波器是？', en: 'A filter is a circuit designed to:', o: [['讓想要的頻率過、擋掉其他的', 'pass desired frequencies and reject others'], ['放大所有頻率', 'amplify all frequencies'], ['把交流變直流', 'convert ac to dc'], ['產生弦波', 'generate sinusoids']], a: 0, e: '式子的定義。' },
    { zh: 'RC 電路輸出取在電容上是？', en: 'An RC circuit with the output across the capacitor is a:', o: [['低通', 'low-pass filter'], ['高通', 'high-pass filter'], ['帶通', 'band-pass filter'], ['帶拒', 'band-stop filter']], a: 0, e: '高頻電容短路，輸出 → 0。' },
    { zh: '低通、高通的截止頻率 ω<sub>c</sub> = ？（RC）', en: 'For the RC low-pass and high-pass filters, ω<sub>c</sub> =', o: [['1/RC', '1/RC'], ['RC', 'RC'], ['1/√(RC)', '1/√(RC)'], ['R/C', 'R/C']], a: 0, e: '式 14.51、14.53。' },
    { zh: '截止頻率時 |H| 是最大值的？', en: 'At the cutoff frequency, |H| is ___ of its maximum.', o: [['70.71%', '70.71%'], ['50%', '50%'], ['0', '0'], ['100%', '100%']], a: 0, e: '功率剩一半。' },
    { zh: '串聯 RLC 輸出取在 LC 上是？', en: 'A series RLC with the output taken across the LC combination is a:', o: [['帶拒', 'band-stop filter'], ['帶通', 'band-pass filter'], ['低通', 'low-pass filter'], ['高通', 'high-pass filter']], a: 0, e: '共振時 LC 短路，輸出 0。' },
    { zh: '收音機選一個電台要用？', en: 'To select one particular radio station, use a:', o: [['帶通', 'band-pass filter'], ['低通', 'low-pass filter'], ['高通', 'high-pass filter'], ['帶拒', 'band-stop filter']], a: 0, e: 'Review Question 14.9。' },
    { zh: '被動濾波器的最大增益？', en: 'The maximum gain of a passive filter is:', o: [['1', 'unity'], ['可以無限大', 'unlimited'], ['10', '10'], ['0', '0']], a: 0, e: '要大於 1 得用主動濾波器。' },
    { zh: '主動低通濾波器的轉角頻率 ω<sub>c</sub> = ？', en: 'For the active low-pass filter, ω<sub>c</sub> =', o: [['1/(R<sub>f</sub>C<sub>f</sub>)', '1/(RfCf)'], ['1/(R<sub>i</sub>C<sub>f</sub>)', '1/(RiCf)'], ['R<sub>f</sub>/R<sub>i</sub>', 'Rf/Ri'], ['1/(R<sub>i</sub>C<sub>i</sub>)', '1/(RiCi)']], a: 0, e: '跟 R<sub>i</sub> 無關。' },
    { zh: '主動濾波器的缺點？', en: 'A drawback of active filters is that they:', o: [['頻率太高（約 100 kHz 以上）就不行', 'perform poorly above about 100 kHz'], ['需要很大的電感', 'need bulky inductors'], ['不能放大', 'cannot provide gain'], ['不能串接', 'cannot be cascaded']], a: 0, e: '也比較不可靠、不穩定。' },
    { zh: 'RC 低通從 dc 到 40 kHz，負載電壓最大在？', en: 'An RC low-pass filter driven from 0 to 40 kHz gives the maximum load voltage at:', o: [['dc', 'dc'], ['10 kHz', '10 kHz'], ['20 kHz', '20 kHz'], ['40 kHz', '40 kHz']], a: 0, e: 'Review Question 14.10：低通在 dc 最大。' }
  ], ['濾波器會了！下一頁：尺度變換和應用。', '再切一下四種被動濾波器，看理想和實際差在哪。', '先回故事模式看「篩子」和「四種濾波器」那幾幕。']);
})();
