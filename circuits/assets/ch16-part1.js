/* 電路學 CH16 PART 1（16.2 元件模型）互動：#cv-mod 一階電路（電源的份、初值的份）；可改數字例題 16.1、16.3；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15; if (!E || !B) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, g, pm, live, M } = B, $ = id => document.getElementById(id);
  if ($('cv-mod')) {
    const s = { k: 'l', V: 10, x: 4, R: 5, T: 1 };
    const calc = () => { const L = s.k === 'l', fin = L ? s.V / s.R : s.V; return { L, fin, tau: s.T, f1: t => fin * (1 - Math.exp(-t / s.T)), f2: t => s.x * Math.exp(-t / s.T) }; };
    const st = Stage($('cv-mod'), { animate: false, ratio: .48, minH: 250, maxH: 330, draw(ctx, w, h) {
      const o = calc(), f = t => o.f1(t) + o.f2(t), hi = Math.max(1, o.fin, s.x) * 1.15, lo = Math.min(0, s.x, o.fin) * 1.15;
      const P = ax(ctx, { x: 42, y: 30, w: w - 62, h: h - 56, X: [0, 6], Y: [lo, hi], xt: [1, 2, 3, 4, 5], yt: [g(o.fin, 3), g(s.x, 3)].filter((v, i, z) => z.indexOf(v) === i).map(Number), yl: o.L ? 'i(t)（A）' : 'v(t)（V）' }).axes();
      P.line(o.f1, C['p-real'] || C.ink, 1.8, 0, 6, [6, 4]); P.line(o.f2, C['ink-3'], 1.8, 0, 6, [3, 3]); P.line(f, C.accent, 2.8); P.dot(0, s.x);
      labelCJK(ctx, w - 18, 13, '綠＝全部　長虛線＝電源的份　點線＝初值的份', C['ink-2'], 11, 'right');
      const l = o.L; setText('md-z', l ? 'sL = ' + g(s.R * s.T, 3) + 's' : '1/(sC) = ' + g(s.R / s.T, 3) + '/s'); $('md-q').innerHTML = M(l ? '電壓源 Li(0) = ' + g(s.R * s.T * s.x, 3) + ' V' : '電壓源 v(0)/s = ' + g(s.x, 3) + '/s'); $('md-e').innerHTML = M(l ? 'I = [[' + g(s.V) + '/s' + pm(s.R * s.T * s.x, 3) + '|' + g(s.R) + ' + ' + g(s.R * s.T, 3) + 's]]' : 'V = [[' + g(s.x) + '|s' + pm(1 / s.T, 3) + ']] + [[' + g(s.V / s.T, 3) + '|s(s' + pm(1 / s.T, 3) + ')]]'); setText('md-f', g(o.fin, 3) + (l ? ' A' : ' V'));
    } });
    B.seg('md-k', v => { s.k = v; st.redraw(); });
    [['V', 'md-v', ' V'], ['x', 'md-x', ''], ['R', 'md-r', ' Ω'], ['T', 'md-t', ' s']].forEach(([k, id, u]) => bindRange(id, v => g(v, 3) + u, v => { s[k] = v; st.redraw(); }));
  }

  live('#ex-1601', { title: '例題 · 零初值的 RLC 電路（課本 Example 16.1）', givens: [['e161-v', '步階電源', 1, 20, 1, 1, ' V'], ['e161-r', '右邊的電阻', 1, 10, .5, 5, ' Ω']],
    compute: q => { const V = q['e161-v'], R = q['e161-r'], b = 3 + R, c = 3 * R + 3, d = b * b / 4 - c; return { V, R, b, c, d, w: Math.sqrt(Math.abs(d)), a: b / 2 }; },
    question: (q, r) => '電源 ' + g(r.V) + 'u(t) V、1 Ω、1/3 F、' + g(r.R) + ' Ω、1 H，零初值。求電感電壓 v_o(t)。', questionEn: (q, r) => 'Find v_o(t) in the circuit with a ' + g(r.V) + 'u(t)-V source, 1 Ω, 1/3 F, ' + g(r.R) + ' Ω and 1 H, assuming zero initial conditions.',
    steps: (q, r) => [['Step 1　搬到 s 域。', 'u(t) → 1/s；1 H → s；1/3 F → 3/s', '電阻不變。'], ['Step 2　兩個網目。', '(1 + [[3|s]])I_1 - [[3|s]]I_2 = [[' + g(r.V) + '|s]]；-[[3|s]]I_1 + (s + ' + g(r.R) + ' + [[3|s]])I_2 = 0', '跟直流網目分析一模一樣。'], ['Step 3　V_o = sI_2。', 'V_o = [[' + g(3 * r.V) + '|s^2 + ' + g(r.b) + 's + ' + g(r.c) + ']]', ''], ['Step 4　看分母。', r.d < -1e-9 ? '(s + ' + g(r.a) + ')^2 + ' + g(r.w) + '^2' : r.d > 1e-9 ? '(s + ' + g(r.a - r.w) + ')(s + ' + g(r.a + r.w) + ')' : '(s + ' + g(r.a) + ')^2', r.d < -1e-9 ? '複數極點：會晃一下。' : '實數極點：不會晃。電阻大到約 6.46 Ω 就不晃了。']],
    answer: (q, r) => r.d < -1e-9 ? 'v_o(t) = ' + g(3 * r.V / r.w) + 'e^{-' + g(r.a) + 't} sin ' + g(r.w) + 't u(t) V' : r.d > 1e-9 ? 'v_o(t) = ' + g(1.5 * r.V / r.w) + '(e^{-' + g(r.a - r.w) + 't} - e^{-' + g(r.a + r.w) + 't})u(t) V' : 'v_o(t) = ' + g(3 * r.V) + 'te^{-' + g(r.a) + 't}u(t) V',
    draw: (ctx, w, h, q, r) => { const f = t => r.d < -1e-9 ? 3 * r.V / r.w * Math.exp(-r.a * t) * Math.sin(r.w * t) : r.d > 1e-9 ? 1.5 * r.V / r.w * (Math.exp(-(r.a - r.w) * t) - Math.exp(-(r.a + r.w) * t)) : 3 * r.V * t * Math.exp(-r.a * t); let hi = .05; for (let i = 0; i < 90; i++) hi = Math.max(hi, f(i / 30)); ax(ctx, { x: 46, y: 28, w: w - 66, h: h - 54, X: [0, 3], Y: [-hi * .15, hi * 1.2], xt: [1, 2, 3], yt: [Number(g(hi, 2))], yl: 'v_o(t)' }).axes().line(f); } });

  live('#ex-1603', { title: '例題 · 開關從 a 到 b（課本 Example 16.3 代數字）', givens: [['e163-i', 'I_o', 0, 6, .5, 4, ' A'], ['e163-v', 'V_o', -10, 20, 1, 10, ' V'], ['e163-r', 'R', 1, 10, 1, 5, ' Ω'], ['e163-l', 'L', .5, 10, .5, 5, ' H']],
    compute: q => { const I = q['e163-i'], V = q['e163-v'], R = q['e163-r'], L = q['e163-l']; return { I, V, R, L, f: V / R, k: I - V / R, p: R / L }; },
    question: (q, r) => 'RL 電路，電感原本有電流 ' + g(r.I) + ' A。t = 0 開關接到 ' + g(r.V) + ' V，R = ' + g(r.R) + ' Ω、L = ' + g(r.L) + ' H。求 i(t)。', questionEn: (q, r) => 'The switch moves from a to b at t = 0. The initial inductor current is ' + g(r.I) + ' A, V_o = ' + g(r.V) + ' V, R = ' + g(r.R) + ' Ω and L = ' + g(r.L) + ' H. Find i(t) for t > 0.',
    steps: (q, r) => [['Step 1　初值變電壓源。', 'Li(0) = ' + g(r.L * r.I) + ' V', '串在電感旁邊，推同方向。'], ['Step 2　一圈 KVL。', '(' + g(r.R) + ' + ' + g(r.L) + 's)I = [[' + g(r.V) + '|s]] + ' + g(r.L * r.I), ''], ['Step 3　拆開。', 'I = [[' + g(r.f) + '|s]]' + pm(r.k) + ' · [[1|s + ' + g(r.p) + ']]', '蓋住法。'], ['Step 4　檢查。', 'i(0) = ' + g(r.f + r.k) + ' A；i(∞) = ' + g(r.f) + ' A', Math.abs(r.k) < 1e-9 ? '一開始就在終點，所以完全沒有暫態。' : '時間常數 τ = L/R = ' + g(1 / r.p) + ' s。']],
    answer: (q, r) => 'i(t) = (' + g(r.f) + pm(r.k) + 'e^{-' + g(r.p) + 't})u(t) A',
    draw: (ctx, w, h, q, r) => { const f = t => r.f + r.k * Math.exp(-r.p * t), hi = Math.max(r.f, r.I, .5) * 1.2, lo = Math.min(0, r.f, r.I) * 1.2, T = Math.min(12, 5 / r.p); const P = ax(ctx, { x: 46, y: 28, w: w - 66, h: h - 54, X: [0, T], Y: [lo, hi], xt: [Number(g(1 / r.p, 3))], yt: [r.I, Number(g(r.f, 3))], yl: 'i(t)' }).axes(); P.line(() => r.f, C['ink-3'], 1.3, 0, T, [4, 4]); P.line(f); P.dot(0, r.I); } });

  const q = [
    { zh: 's 域裡，2 H 電感（零初值）的阻抗是？', en: 'In the s-domain, the impedance of a 2-H inductor (zero initial conditions) is:', o: [['2s', ''], ['2/s', ''], ['1/(2s)', ''], ['s/2', '']], e: 'sL。' },
    { zh: '0.5 F 電容的阻抗是？', en: 'The impedance of a 0.5-F capacitor is:', o: [['2/s', ''], ['0.5s', ''], ['s/2', ''], ['0.5/s', '']], e: '1/(0.5s) = 2/s。' },
    { zh: '電感串聯模型中，初值電壓源的大小是？', en: 'In the series model of an inductor, the initial-condition voltage source is:', o: [['Li(0^{-})', ''], ['i(0^{-})/s', ''], ['i(0^{-})/L', ''], ['sLi(0^{-})', '']], e: 'V = sLI - Li(0^{-})。' },
    { zh: '電容串聯模型中，初值電壓源的大小是？', en: 'In the series model of a capacitor, the initial-condition voltage source is:', o: [['v(0^{-})/s', ''], ['Cv(0^{-})', ''], ['v(0^{-})', ''], ['sv(0^{-})', '']], e: 'V = I/(sC) + v(0^{-})/s。' },
    { zh: '要寫節點方程，初值用哪種模型最方便？', en: 'For nodal analysis, the initial condition is best modeled as a:', o: [['並聯電流源', 'parallel current source'], ['串聯電壓源', 'series voltage source'], ['電阻', 'resistor'], ['不用管', 'nothing']], e: 'KCL 加電流，電流源直接加進去。' },
    { zh: '電容 0.1 F、v(0) = 5 V，並聯模型的電流源是？', en: 'For C = 0.1 F and v(0) = 5 V, the parallel current source is:', o: [['0.5', ''], ['5/s', ''], ['50', ''], ['0.5/s', '']], e: 'Cv(0) = 0.5。沒有 s，因為它在時域是一個脈衝。' },
    { zh: '電源 10e^{-t}u(t) 搬到 s 域是？', en: 'The source 10e^{-t}u(t) becomes:', o: [['10/(s + 1)', ''], ['10/s', ''], ['10s/(s + 1)', ''], ['10/(s - 1)', '']], e: '電源也要轉換。' },
    { zh: '電阻 5 Ω 搬到 s 域是？', en: 'A 5-Ω resistor in the s-domain is:', o: [['5', ''], ['5s', ''], ['5/s', ''], ['1/5', '']], e: '不變。' },
    { zh: '用拉普拉斯解電路，最後一步是？', en: 'The last step in applying the Laplace transform to a circuit is to:', o: [['反轉換回時域', 'take the inverse transform'], ['求極點', 'find the poles'], ['畫 s 平面', 'draw the s plane'], ['算功率', 'find the power']], e: '答案要是 t 的函數。' },
    { zh: '相依電源 3v_x 搬到 s 域是？', en: 'The dependent source 3v_x becomes:', o: [['3V_x(s)', ''], ['3V_x/s', ''], ['3sV_x', ''], ['3', '']], e: '比例關係不變。' }
  ]; q.end = ['全對！三種元件都認得了，去 PART 2 解電路。', '不錯，錯的多半是初值電源，再看一次那張對照表。', '先回故事把電感、電容各走一遍。']; B.Q(q);
})();
