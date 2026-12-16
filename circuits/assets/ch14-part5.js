/* ============================================================
   電路學 CH14 PART 5（14.9 尺度變換、14.12 應用）—— 互動模組、可改數字例題、測驗
   互動：#cv-sc（正規化 Butterworth → 實際元件：K_m 不動曲線、K_f 搬曲線）、#tt-pad（按鍵電話：按一顆鍵看兩個音、哪兩個帶通濾波器亮）
   可改數字例題：#ex-1414（尺度變換）、#ex-1417（收音機調諧）、#ex-1418（按鍵電話帶通）、#ex-1419（分頻網路）
   需要：app.js（__EE）、ch12.js（__CX、__ch12Quiz）
   ============================================================ */
(function () {
  'use strict';
  const E = window.__EE, X = window.__CX;
  if (!E || !X) return;
  const { C, Stage, label, labelCJK, liveExample } = E;
  const $ = id => document.getElementById(id), L10 = Math.log10, TAU = 2 * Math.PI;
  const setH = (id, v) => { const e = $(id); if (e) e.innerHTML = v; };
  const eng = (v, u) => { const a = Math.abs(v); const p = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'μ'], [1e-9, 'n'], [1e-12, 'p']].find(q => a >= q[0] * 0.9995) || [1e-12, 'p']; return X.g(v / p[0], 4) + ' ' + p[1] + u; };

  /* ── 互動 1：尺度變換 ── */
  (function sc() {
    const cv = $('cv-sc'); if (!cv) return;
    const g = { f: 50, r: 10 };
    const H = u => 0.5 / Math.sqrt(1 + Math.pow(u, 8));
    const st = Stage(cv, { animate: false, ratio: 0.42, minH: 200, maxH: 300, draw(ctx, w, h) {
      const fc = g.f * 1e3, Kf = TAU * fc, Km = g.r * 1e3;
      const lo = -1, hi = 7, x0 = 40, x1 = w - 16, y0 = 16, y1 = h - 30, XX = om => x0 + (L10(om) - lo) / (hi - lo) * (x1 - x0), YY = v => y1 - v / 0.55 * (y1 - y0);
      ctx.strokeStyle = C.line; ctx.lineWidth = 1;
      for (let l = lo; l <= hi; l += 2) { const x = XX(Math.pow(10, l)); ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); label(ctx, x, y1 + 15, '10' + String(l).replace(/./g, ch => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷' })[ch]), C['ink-3'], 10, 'center'); }
      label(ctx, x1, y1 - 6, 'ω (rad/s)', C['ink-3'], 10, 'right');
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      const line = (k, col, lw, dash) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.beginPath(); for (let i = 0; i <= 300; i++) { const om = Math.pow(10, lo + (hi - lo) * i / 300); const x = XX(om), y = YY(H(om / k)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]); };
      line(1, C['ink-3'], 1.8, [5, 4]); line(Kf, C.accent, 2.6);
      labelCJK(ctx, XX(1), YY(0.5) - 8, '原型 ω<sub>c</sub> = 1', C['ink-3'], 11, 'center');
      labelCJK(ctx, Math.min(XX(Kf), x1 - 60), YY(0.5) - 8, '縮放後 ω<sub>c</sub> = ' + X.g(Kf, 3), C.accent, 11, 'center', '700');
      setH('sc-kf', X.g(Kf, 4)); setH('sc-km', X.g(Km, 4));
      setH('sc-l1', eng(Km / Kf * 1.848, 'H')); setH('sc-l2', eng(Km / Kf * 0.765, 'H'));
      setH('sc-c1', eng(0.765 / (Km * Kf), 'F')); setH('sc-c2', eng(1.848 / (Km * Kf), 'F'));
    } });
    E.bindRange('sc-f', v => X.g(v, 3) + ' kHz', v => { g.f = v; st.redraw(); });
    E.bindRange('sc-r', v => X.g(v, 3) + ' kΩ', v => { g.r = v; st.redraw(); });
  })();

  /* ── 互動 2：按鍵電話 ── */
  (function tt() {
    const pad = $('tt-pad'); if (!pad) return;
    const lowF = [697, 770, 852, 941], hiF = [1209, 1336, 1477], keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
    pad.innerHTML = keys.map((k, i) => '<button type="button" class="btn tt-k dv-ui" data-i="' + i + '" style="min-width:56px;font-size:18px">' + k + '</button>').join('');
    pad.style.cssText = 'display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;margin:8px 0';
    let sel = 5;
    const cv = $('cv-tt');
    const st = Stage(cv, { animate: false, ratio: 0.36, minH: 170, maxH: 240, draw(ctx, w, h) {
      const r = Math.floor(sel / 3), c = sel % 3, fl = lowF[r], fh = hiF[c];
      const x0 = 30, x1 = w - 20, y1 = h - 34, y0 = 26, XX = f => x0 + (L10(f) - L10(600)) / (L10(1600) - L10(600)) * (x1 - x0);
      ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      const xs = XX(1070); ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(xs, y0 - 10); ctx.lineTo(xs, y1); ctx.stroke(); ctx.setLineDash([]);
      labelCJK(ctx, (x0 + xs) / 2, y0 - 8, '低頻群 → LP 濾波器', C['ink-3'], 11, 'center'); labelCJK(ctx, (xs + x1) / 2, y0 - 8, '高頻群 → HP 濾波器', C['ink-3'], 11, 'center');
      lowF.concat(hiF).forEach((f, i) => {
        const on = f === fl || f === fh, x = XX(f);
        ctx.fillStyle = on ? C.accent : C.line; const bh = on ? (y1 - y0 - 8) : 18; ctx.fillRect(x - 6, y1 - bh, 12, bh);
        label(ctx, x, y1 + 14, String(f), on ? C.accent : C['ink-3'], 10, 'center', on ? '700' : '400'); label(ctx, x, y1 + 26, 'BP' + (i + 1), on ? C.accent : C['ink-3'], 9.5, 'center');
      });
      setH('tt-out', '按「' + keys[sel] + '」：' + fl + ' Hz + ' + fh + ' Hz → BP' + (r + 1) + '、BP' + (c + 5) + ' 的偵測器有輸出');
      pad.querySelectorAll('.tt-k').forEach(b => b.classList.toggle('on', +b.dataset.i === sel));
    } });
    pad.addEventListener('click', e => { const b = e.target.closest('.tt-k'); if (!b) return; sel = +b.dataset.i; st.redraw(); });
  })();

  const curve = (ctx, w, h, fns, lo, hi, marks) => {
    const x0 = 40, x1 = w - 16, y0 = 16, y1 = h - 28, XX = f => x0 + (L10(f) - lo) / (hi - lo) * (x1 - x0), YY = v => y1 - v * (y1 - y0);
    ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.setLineDash([4, 4]); ctx.strokeStyle = C['ink-3']; ctx.beginPath(); ctx.moveTo(x0, YY(0.707)); ctx.lineTo(x1, YY(0.707)); ctx.stroke(); ctx.setLineDash([]);
    label(ctx, x0 - 5, YY(1) + 4, '1', C['ink-3'], 10, 'right'); label(ctx, x0 - 5, YY(0.707) + 4, '.707', C['ink-3'], 10, 'right');
    fns.forEach(([fn, col, lab]) => { ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath(); for (let i = 0; i <= 300; i++) { const f = Math.pow(10, lo + (hi - lo) * i / 300); const x = XX(f), y = YY(fn(f)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); if (lab) labelCJK(ctx, lab[0] === 'l' ? x0 + 6 : x1 - 6, y0 + (lab[1] || 10), lab.slice(2), col, 11, lab[0] === 'l' ? 'left' : 'right', '700'); });
    (marks || []).forEach(m => { const x = XX(m[0]); ctx.setLineDash([3, 3]); ctx.strokeStyle = C['ink-3']; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); ctx.setLineDash([]); labelCJK(ctx, x, y1 + 16, m[1], C.accent, 11, 'center', '700'); });
  };

  liveExample('#ex-1414', {
    title: '例題 · 尺度變換（課本 Example 14.14）',
    ratio: 0.3, minH: 140, maxH: 200,
    givens: [
      { id: 'b4-f', label: '要的截止頻率', min: 1, max: 200, step: 1, value: 50, fmt: v => v + ' kHz' },
      { id: 'b4-r', label: '電阻要換成', min: 0.1, max: 100, step: 0.1, value: 10, fmt: v => X.g(v, 3) + ' kΩ' }
    ],
    compute: g => { const Kf = TAU * g['b4-f'] * 1e3, Km = g['b4-r'] * 1e3; return { f: g['b4-f'], Kf, Km, L1: Km / Kf * 1.848, L2: Km / Kf * 0.765, C1: 0.765 / (Km * Kf), C2: 1.848 / (Km * Kf) }; },
    question: (g, r) => '把圖 14.48(a) 的正規化四階 Butterworth 低通（ω<sub>c</sub> = 1 rad/s、1 Ω）換成截止頻率 ' + r.f + ' kHz、電阻 ' + eng(r.Km, 'Ω') + '。',
    questionEn: (g, r) => 'Scale the normalized fourth-order Butterworth low-pass filter of Fig. 14.48(a) for a cutoff frequency of ' + r.f + ' kHz using ' + eng(r.Km, 'Ω') + ' resistors.',
    steps: (g, r) => [
      { t: 'Step 1　兩個因子。', eq: 'K<sub>f</sub> = 2π(' + r.f + ' × 10<sup>3</sup>)/1 = ' + X.g(r.Kf, 4) + '；K<sub>m</sub> = ' + X.g(r.Km, 4) },
      { t: 'Step 2　電感 L′ = (K<sub>m</sub>/K<sub>f</sub>)L。', eq: 'L′<sub>1</sub> = ' + eng(r.L1, 'H') + '、L′<sub>2</sub> = ' + eng(r.L2, 'H') },
      { t: 'Step 3　電容 C′ = C/(K<sub>m</sub>K<sub>f</sub>)。', eq: 'C′<sub>1</sub> = ' + eng(r.C1, 'F') + '、C′<sub>2</sub> = ' + eng(r.C2, 'F'), after: r.C1 < 10e-12 ? '電容小到幾 pF，跟電路板的雜散電容差不多，實際不好做；可以把電阻選小一點。' : r.L1 > 1 ? '電感超過 1 H，又大又重；可以把電阻選小一點（L ∝ K<sub>m</sub>）。' : '數值都在買得到的範圍。' }
    ],
    answer: (g, r) => 'R = ' + eng(r.Km, 'Ω') + '、L′ = ' + eng(r.L1, 'H') + '、' + eng(r.L2, 'H') + '、C′ = ' + eng(r.C1, 'F') + '、' + eng(r.C2, 'F')
  });

  liveExample('#ex-1417', {
    title: '例題 · 收音機的調諧電容（課本 Example 14.17）',
    ratio: 0.3, minH: 140, maxH: 200,
    givens: [
      { id: 'b7-l', label: 'L', min: 0.2, max: 10, step: 0.1, value: 1, fmt: v => X.g(v, 3) + ' μH' },
      { id: 'b7-a', label: '頻帶下限', min: 100, max: 1000, step: 10, value: 540, fmt: v => v + ' kHz' },
      { id: 'b7-b', label: '頻帶上限', min: 500, max: 3000, step: 10, value: 1600, fmt: v => v + ' kHz' }
    ],
    compute: g => { const L = g['b7-l'] * 1e-6, a = Math.min(g['b7-a'], g['b7-b']), b = Math.max(g['b7-a'], g['b7-b']), Cf = f => 1 / (4 * Math.PI * Math.PI * f * f * 1e6 * L); return { L, a, b, Chi: Cf(b), Clo: Cf(a), ratio: Cf(a) / Cf(b) }; },
    question: (g, r) => '並聯調諧電路 L = ' + X.g(r.L * 1e6, 3) + ' μH，要能從 ' + r.a + ' kHz 調到 ' + r.b + ' kHz，C 的範圍？',
    questionEn: (g, r) => 'A parallel tuner has L = ' + X.g(r.L * 1e6, 3) + ' μH. Find the range of C to tune from ' + r.a + ' kHz to ' + r.b + ' kHz.',
    steps: (g, r) => [
      { t: 'Step 1　公式。', eq: 'C = 1/(4π<sup>2</sup>f<sub>0</sub><sup>2</sup>L)' },
      { t: 'Step 2　上限頻率。', eq: 'f<sub>0</sub> = ' + r.b + ' kHz → C = ' + eng(r.Chi, 'F') },
      { t: 'Step 3　下限頻率。', eq: 'f<sub>0</sub> = ' + r.a + ' kHz → C = ' + eng(r.Clo, 'F'), after: '頻率差 ' + X.g(r.b / r.a, 3) + ' 倍，電容要差 ' + X.g(r.ratio, 3) + ' 倍（平方關係）。' }
    ],
    answer: (g, r) => 'C 從 ' + eng(r.Chi, 'F') + ' 到 ' + eng(r.Clo, 'F')
  });

  liveExample('#ex-1418', {
    title: '例題 · 按鍵電話的帶通濾波器（課本 Example 14.18）',
    ratio: 0.32, minH: 150, maxH: 210,
    givens: [
      { id: 'b8-k', label: '要設計第幾個（BP1～BP7）', min: 1, max: 7, step: 1, value: 2, fmt: v => 'BP' + v },
      { id: 'b8-r', label: 'R', min: 100, max: 2000, step: 50, value: 600, fmt: v => v + ' Ω' }
    ],
    compute: g => {
      const F = [697, 770, 852, 941, 1209, 1336, 1477], i = g['b8-k'] - 1, R = g['b8-r'];
      const grp = i < 4 ? [0, 3] : [4, 6], lo = i === grp[0] ? F[i] - (F[i + 1] - F[i]) : F[i - 1], hi = i === grp[1] ? F[i] + (F[i] - F[i - 1]) : F[i + 1];
      const B = TAU * (hi - lo), L = R / B, f0 = F[i], Cc = 1 / (4 * Math.PI * Math.PI * f0 * f0 * L);
      return { i, F, R, lo, hi, B, L, f0, Cc, edge: i === grp[0] || i === grp[1] };
    },
    question: (g, r) => '用 R = ' + r.R + ' Ω 和串聯 RLC，設計 BP' + (r.i + 1) + '（中心 ' + r.f0 + ' Hz）。',
    questionEn: (g, r) => 'Using R = ' + r.R + ' Ω and a series RLC circuit, design band-pass filter BP' + (r.i + 1) + ' (center ' + r.f0 + ' Hz).',
    steps: (g, r) => [
      { t: 'Step 1　頻寬：兩個鄰居之間。', eq: 'B = 2π(' + r.hi + ' − ' + r.lo + ') = ' + X.g(r.B, 4) + ' rad/s', after: r.edge ? '這是群組最邊邊的那一個，另一邊沒有鄰居：照課本 BP2、BP6 的取法類推，用同樣寬度往外推（自編）。' : '照 Example 14.18：通帶從左邊鄰居到右邊鄰居。' },
      { t: 'Step 2　L = R/B。', eq: 'L = ' + r.R + '/' + X.g(r.B, 4) + ' = ' + eng(r.L, 'H') },
      { t: 'Step 3　C = 1/(4π<sup>2</sup>f<sub>0</sub><sup>2</sup>L)。', eq: 'C = ' + eng(r.Cc, 'F') }
    ],
    answer: (g, r) => 'L = ' + eng(r.L, 'H') + '、C = ' + eng(r.Cc, 'F'),
    draw: (ctx, w, h, g, r) => { const p = { R: r.R, L: r.L, C: r.Cc }; curve(ctx, w, h, [[f => { const om = TAU * f; return p.R / Math.hypot(p.R, om * p.L - 1 / (om * p.C)); }, C.accent]], L10(500), L10(2000), r.F.map((f, i) => [f, i === r.i ? String(f) : ''])); }
  });

  liveExample('#ex-1419', {
    title: '例題 · 分頻網路（課本 Example 14.19）',
    ratio: 0.36, minH: 170, maxH: 230,
    givens: [
      { id: 'b9-r', label: '喇叭電阻', min: 2, max: 16, step: 1, value: 6, fmt: v => v + ' Ω' },
      { id: 'b9-f', label: '分頻點', min: 0.5, max: 10, step: 0.1, value: 2.5, fmt: v => X.g(v, 3) + ' kHz' }
    ],
    compute: g => { const R = g['b9-r'], fc = g['b9-f'] * 1e3; return { R, fc, Cc: 1 / (TAU * fc * R), L: R / (TAU * fc) }; },
    question: (g, r) => '分頻網路（圖 14.66），兩個喇叭都是 ' + r.R + ' Ω，分頻點 ' + X.g(r.fc / 1e3, 3) + ' kHz。求 C、L。',
    questionEn: (g, r) => 'In the crossover network of Fig. 14.66, each speaker is ' + r.R + ' Ω. Find C and L for a crossover frequency of ' + X.g(r.fc / 1e3, 3) + ' kHz.',
    steps: (g, r) => [
      { t: 'Step 1　高音那路（RC 高通）。', eq: 'C = 1/(2πf<sub>c</sub>R<sub>1</sub>) = ' + eng(r.Cc, 'F') },
      { t: 'Step 2　低音那路（RL 低通）。', eq: 'L = R<sub>2</sub>/(2πf<sub>c</sub>) = ' + eng(r.L, 'H') },
      { t: 'Step 3　檢查。', eq: 'f<sub>c</sub> 時兩路都剩 0.707（各 −3 dB）', after: '兩條曲線交在分頻點：低於它主要給 woofer，高於它主要給 tweeter。' }
    ],
    answer: (g, r) => 'C = ' + eng(r.Cc, 'F') + '、L = ' + eng(r.L, 'H'),
    draw: (ctx, w, h, g, r) => curve(ctx, w, h, [[f => (f / r.fc) / Math.hypot(1, f / r.fc), C.accent, 'r10H₁ 高音'], [f => 1 / Math.hypot(1, f / r.fc), C.ink, 'l10H₂ 低音']], L10(r.fc) - 2, L10(r.fc) + 2, [[r.fc, 'f<sub>c</sub>']])
  });

  if (window.__ch12Quiz) window.__ch12Quiz([
    { zh: '大小尺度變換（× K<sub>m</sub>）後，電容變成？', en: 'In magnitude scaling, a capacitor C becomes:', o: [['C/K<sub>m</sub>', 'C/K<sub>m</sub>'], ['K<sub>m</sub>C', 'K<sub>m</sub>C'], ['不變', 'unchanged'], ['C/K<sub>m</sub><sup>2</sup>', 'C/K<sub>m</sub><sup>2</sup>']], a: 0, e: 'Z<sub>C</sub> = 1/jωC 要變 K<sub>m</sub> 倍。' },
    { zh: '大小尺度變換後，共振頻率？', en: 'After magnitude scaling, the resonant frequency:', o: [['不變', 'is unchanged'], ['× K<sub>m</sub>', 'is multiplied by K<sub>m</sub>'], ['÷ K<sub>m</sub>', 'is divided by K<sub>m</sub>'], ['變 0', 'becomes zero']], a: 0, e: '1/√(K<sub>m</sub>L · C/K<sub>m</sub>)。' },
    { zh: '頻率尺度變換（× K<sub>f</sub>）後，R 變成？', en: 'In frequency scaling, a resistor R becomes:', o: [['不變', 'unchanged'], ['R/K<sub>f</sub>', 'R/K<sub>f</sub>'], ['K<sub>f</sub>R', 'K<sub>f</sub>R'], ['R/K<sub>f</sub><sup>2</sup>', 'R/K<sub>f</sub><sup>2</sup>']], a: 0, e: '電阻跟頻率無關。' },
    { zh: '同時做大小、頻率尺度，哪個不變？', en: 'When both magnitude- and frequency-scaled, which is unaffected?', o: [['品質因數 Q', 'quality factor'], ['電阻', 'resistor'], ['共振頻率', 'resonant frequency'], ['頻寬', 'bandwidth']], a: 0, e: 'Review Question 14.8。' },
    { zh: 'L′ = ？（兩種尺度都做）', en: 'With both scalings, L′ =', o: [['(K<sub>m</sub>/K<sub>f</sub>)L', '(K<sub>m</sub>/K<sub>f</sub>)L'], ['K<sub>m</sub>K<sub>f</sub>L', 'K<sub>m</sub>K<sub>f</sub>L'], ['L/(K<sub>m</sub>K<sub>f</sub>)', 'L/(K<sub>m</sub>K<sub>f</sub>)'], ['(K<sub>f</sub>/K<sub>m</sub>)L', '(K<sub>f</sub>/K<sub>m</sub>)L']], a: 0, e: '式 14.86。' },
    { zh: 'AM 收音機的調諧電路是哪一種共振？（課本圖 14.63）', en: 'The AM tuner in Fig. 14.63 is a ___ resonant circuit.', o: [['並聯', 'parallel'], ['串聯', 'series'], ['都不是', 'neither'], ['帶拒', 'band-stop']], a: 0, e: 'Example 14.17。' },
    { zh: '超外差收音機的中頻（IF）是？', en: 'The IF of a superheterodyne AM receiver is:', o: [['455 kHz', '455 kHz'], ['800 kHz', '800 kHz'], ['1255 kHz', '1255 kHz'], ['5 kHz', '5 kHz']], a: 0, e: '1255 − 800 = 455。' },
    { zh: '按鍵電話按一顆鍵會產生幾個弦波？', en: 'Pressing one touch-tone button generates how many sinusoids?', o: [['兩個（一高一低）', 'two'], ['一個', 'one'], ['三個', 'three'], ['七個', 'seven']], a: 0, e: '例：6 = 770 Hz + 1477 Hz。' },
    { zh: '分頻網路裡送給高音喇叭的是？', en: 'In a crossover network, the tweeter is fed through a:', o: [['高通濾波器', 'high-pass filter'], ['低通濾波器', 'low-pass filter'], ['帶拒濾波器', 'band-stop filter'], ['直接接', 'direct connection']], a: 0, e: 'RC 高通（式 14.87）。' },
    { zh: '分頻頻率的定義？', en: 'The crossover frequency is where:', o: [['高通、低通的截止頻率相同', 'both filters have the same cutoff'], ['兩個喇叭都沒聲音', 'both speakers are silent'], ['電流最大', 'current is maximum'], ['共振', 'resonance occurs']], a: 0, e: '圖 14.67：兩條曲線交在 ω<sub>c</sub>。' }
  ], ['CH14 讀完了！去章末練習題刷題。', '再玩一下尺度變換，看 K<sub>m</sub> 動不動曲線。', '先回故事模式看「食譜加倍」和「快轉」那幾幕。']);
})();
