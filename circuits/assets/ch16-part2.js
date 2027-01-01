/* 電路學 CH16 PART 2（16.3 電路分析）互動：#cv-sup 三塊疊加（Example 16.4、16.5）；可改數字例題 16.4、電容放電 RLC；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15; if (!E || !B) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, g, pm, live, M } = B, $ = id => document.getElementById(id), e = Math.exp;
  /* V = (3Vs − 10 i0 + v0 s)/((s + 1)(s + 2)) */
  const prt = { s: V => t => 3 * V * (e(-t) - e(-2 * t)), i: i => t => -10 * i * (e(-t) - e(-2 * t)), v: v => t => v * (2 * e(-2 * t) - e(-t)) };
  if ($('cv-sup')) {
    const s = { V: 10, i: -1, v: 5 };
    const st = Stage($('cv-sup'), { animate: false, ratio: .5, minH: 260, maxH: 340, draw(ctx, w, h) {
      const a = prt.s(s.V), b = prt.i(s.i), c = prt.v(s.v), f = t => a(t) + b(t) + c(t); let lo = -.5, hi = .5; for (let i = 0; i <= 100; i++) [a, b, c, f].forEach(q => { const v = q(i / 20); lo = Math.min(lo, v); hi = Math.max(hi, v); });
      const P = ax(ctx, { x: 42, y: 30, w: w - 62, h: h - 56, X: [0, 5], Y: [lo * 1.15, hi * 1.15], xt: [1, 2, 3, 4, 5], yt: [s.v], yl: 'v(t)（V）' }).axes();
      P.line(a, C['p-real'] || C.ink, 1.7, 0, 5, [7, 4]); P.line(b, C['ink-3'], 1.7, 0, 5, [2, 3]); P.line(c, C['ink-2'], 1.7, 0, 5, [4, 3]); P.line(f, C.accent, 2.8); P.dot(0, s.v);
      labelCJK(ctx, w - 18, 13, '綠＝全部　虛線＝三塊各自的份', C['ink-2'], 11, 'right');
      const A = 3 * s.V - 10 * s.i - s.v, D = -(3 * s.V - 10 * s.i - 2 * s.v);
      $('sp-1').innerHTML = M(g(3 * s.V) + '(e^{-t} - e^{-2t})'); $('sp-2').innerHTML = M(g(-10 * s.i) + '(e^{-t} - e^{-2t})'); $('sp-3').innerHTML = M(g(s.v) + '(2e^{-2t} - e^{-t})'); $('sp-t').innerHTML = M(g(A) + 'e^{-t}' + pm(D) + 'e^{-2t} V');
    } });
    [['V', 'sp-v', ' V'], ['i', 'sp-i', ' A'], ['v', 'sp-c', ' V']].forEach(([k, id, u]) => bindRange(id, v => g(v, 3) + u, v => { s[k] = v; st.redraw(); }));
  }

  live('#ex-1604', { title: '例題 · 兩個初值的節點法（課本 Example 16.4）', givens: [['e164-s', '電源 v_s', 0, 20, 1, 10, 'u(t) V'], ['e164-i', 'i(0)', -3, 3, .5, -1, ' A'], ['e164-v', 'v(0)', -10, 10, 1, 5, ' V']],
    compute: q => { const V = q['e164-s'], i = q['e164-i'], v = q['e164-v'], n = 3 * V - 10 * i; return { V, i, v, n, A: n - v, B: 2 * v - n }; },
    question: (q, r) => 'v_s = ' + g(r.V) + 'u(t) V 串 10/3 Ω，後面 5 H 和 0.1 F 並聯。i(0) = ' + g(r.i) + ' A（往下）、v(0) = ' + g(r.v) + ' V。求 t &gt; 0 的 v(t)。', questionEn: (q, r) => 'Find v(t) for t > 0. Let v_s(t) = ' + g(r.V) + 'u(t) V and assume that, at t = 0, ' + g(r.i) + ' A flows through the inductor and +' + g(r.v) + ' V is across the capacitor.',
    steps: (q, r) => [['Step 1　初值換成電流源（要寫 KCL）。', '電感：[[' + g(r.i) + '|s]] 往下；電容：Cv(0) = ' + g(.1 * r.v) + ' 往上', ''], ['Step 2　節點 V 寫 KCL。', '[[' + g(r.V) + '/s - V|10/3]] = [[V|5s]] + [[' + g(r.i) + '|s]] + 0.1sV - ' + g(.1 * r.v), ''], ['Step 3　同乘 10s，整理。', '(s^2 + 3s + 2)V = ' + g(r.v) + 's' + pm(r.n), ''], ['Step 4　蓋住法。', 'V = [[' + g(r.A) + '|s + 1]]' + pm(r.B) + ' · [[1|s + 2]]', '檢查：' + g(r.A) + pm(r.B) + ' = ' + g(r.v) + ' = v(0)。']],
    answer: (q, r) => 'v(t) = (' + g(r.A) + 'e^{-t}' + pm(r.B) + 'e^{-2t})u(t) V',
    draw: (ctx, w, h, q, r) => { const f = t => r.A * e(-t) + r.B * e(-2 * t); let lo = -.3, hi = .3; for (let i = 0; i < 90; i++) { const v = f(i / 18); lo = Math.min(lo, v); hi = Math.max(hi, v); } const P = ax(ctx, { x: 46, y: 28, w: w - 66, h: h - 54, X: [0, 5], Y: [lo * 1.15, hi * 1.15], xt: [1, 2, 3, 4], yt: [r.v], yl: 'v(t)' }).axes(); P.line(f); P.dot(0, r.v); } });

  live('#ex-1620', { title: '例題 · 充飽的電容放電（Problem 16.20 型）', givens: [['e20-v', 'v_C(0)', 2, 40, 1, 16, ' V'], ['e20-r', 'R', 10, 200, 5, 100, ' Ω'], ['e20-l', 'L', .5, 5, .5, 2.5, ' H']],
    compute: q => { const V = q['e20-v'], R = q['e20-r'], L = q['e20-l'], a = R / 2 / L, w0 = 1000 / L, d = a * a - w0; return { V, R, L, a, w0, d, w: Math.sqrt(Math.abs(d)), k: V / L }; },
    question: (q, r) => '開關打開後，充到 ' + g(r.V) + ' V 的 1 mF 電容對 R = ' + g(r.R) + ' Ω、L = ' + g(r.L) + ' H 放電。求放電電流 i(t)。', questionEn: (q, r) => 'After the switch opens, a 1-mF capacitor charged to ' + g(r.V) + ' V discharges through R = ' + g(r.R) + ' Ω and L = ' + g(r.L) + ' H. Find the discharge current i(t).',
    steps: (q, r) => [['Step 1　電容初值變電壓源。', '[[v(0)|s]] = [[' + g(r.V) + '|s]]', '寫 KVL，用串聯模型。'], ['Step 2　一圈。', '(' + g(r.R) + ' + ' + g(r.L) + 's + [[1000|s]])I = [[' + g(r.V) + '|s]]', ''], ['Step 3　同乘 s、除以 L。', 'I = [[' + g(r.k) + '|s^2 + ' + g(2 * r.a) + 's + ' + g(r.w0) + ']]', ''], ['Step 4　看判別式。', 'α^2 - ω_0^2 = ' + g(r.d), r.d < -1e-6 ? '負的：欠阻尼，會晃。' : r.d > 1e-6 ? '正的：過阻尼，慢慢爬。' : '剛好 0：臨界阻尼，多一個 t。']],
    answer: (q, r) => r.d < -1e-6 ? 'i(t) = ' + g(r.k / r.w) + 'e^{-' + g(r.a) + 't} sin ' + g(r.w) + 't u(t) A' : r.d > 1e-6 ? 'i(t) = ' + g(r.k / 2 / r.w) + '(e^{-' + g(r.a - r.w) + 't} - e^{-' + g(r.a + r.w) + 't})u(t) A' : 'i(t) = ' + g(r.k) + 'te^{-' + g(r.a) + 't}u(t) A',
    draw: (ctx, w, h, q, r) => { const f = t => r.d < -1e-6 ? r.k / r.w * e(-r.a * t) * Math.sin(r.w * t) : r.d > 1e-6 ? r.k / 2 / r.w * (e(-(r.a - r.w) * t) - e(-(r.a + r.w) * t)) : r.k * t * e(-r.a * t); let lo = 0, hi = .01; for (let i = 0; i < 120; i++) { const v = f(i / 200); lo = Math.min(lo, v); hi = Math.max(hi, v); } ax(ctx, { x: 50, y: 28, w: w - 70, h: h - 54, X: [0, .6], Y: [lo * 1.2, hi * 1.2], xt: [.2, .4, .6], yt: [Number(g(hi, 2))], yl: 'i(t)（A）' }).axes().line(f); } });

  const q = [
    { zh: 't < 0 直流很久，電感可以看成？', en: 'Under dc steady state for t < 0, an inductor acts as a:', o: [['短路', 'short circuit'], ['斷路', 'open circuit'], ['1 Ω 電阻', '1-Ω resistor'], ['電壓源', 'voltage source']], e: '電流不變，電感電壓是 0。' },
    { zh: '開關打開的瞬間，哪個量不會跳？', en: 'Which quantity cannot jump at the switching instant?', o: [['電容電壓', 'capacitor voltage'], ['電阻電流', 'resistor current'], ['電感電壓', 'inductor voltage'], ['電容電流', 'capacitor current']], e: '電容電壓、電感電流不能跳。' },
    { zh: 's 域可以用戴維寧定理嗎？', en: 'Can Thevenin\'s theorem be used in the s-domain?', o: [['可以', 'Yes'], ['不行', 'No'], ['只有直流可以', 'Only for dc'], ['只有沒電感時可以', 'Only without inductors']], e: '線性電路的方法全部能用。' },
    { zh: 'Example 16.5 用疊加，總共分成幾塊？', en: 'In Example 16.5, superposition uses how many sources?', o: [['3（電源、i(0)、v(0)）', '3'], ['1', '1'], ['2', '2'], ['4', '4']], e: '初值也當成電源。' },
    { zh: '算出 V(s) = 6/[(s + 1)(s + 2)]，v(t) = ？', en: 'If V(s) = 6/[(s + 1)(s + 2)], then v(t) =', o: [['6(e^{-t} - e^{-2t})u(t)', ''], ['6(e^{-t} + e^{-2t})u(t)', ''], ['6e^{-3t}u(t)', ''], ['6te^{-t}u(t)', '']], e: '蓋住法：6/1、6/(-1)。' },
    { zh: '有開關的題目，最先要做的是？', en: 'In a switching problem, the first thing to do is:', o: [['求初值', 'find the initial conditions'], ['畫波德圖', 'draw a Bode plot'], ['求 H(s)', 'find H(s)'], ['反轉換', 'invert']], e: 'v_C(0)、i_L(0)。' },
    { zh: 's 域解出來的響應是？', en: 'The response obtained from the s-domain method is the:', o: [['全響應（暫態＋穩態）', 'complete response'], ['只有穩態', 'steady state only'], ['只有暫態', 'transient only'], ['只有最大值', 'peak value only']], e: '一次全部出來。' },
    { zh: 'V(s) 的極點是 -3 ± j4，v(t) 會？', en: 'If V(s) has poles at -3 ± j4, v(t) will:', o: [['一邊晃一邊衰減', 'oscillate while decaying'], ['一直變大', 'grow'], ['固定', 'stay constant'], ['不晃、直接衰減', 'decay without oscillation']], e: '實部 -3 管衰減，虛部 4 管晃。' },
    { zh: '要把 10/s 串 5 Ω 換成電流源，大小是？', en: 'A source 10/s in series with 5 Ω transforms to a current source of:', o: [['2/s 並聯 5 Ω', '2/s in parallel with 5 Ω'], ['50/s 並聯 5 Ω', '50/s'], ['2/s 串聯 5 Ω', '2/s in series'], ['10/s', '']], e: '電源轉換照舊。' },
    { zh: '算完 v(t)，最快的檢查是？', en: 'The quickest check of v(t) is to:', o: [['代 t = 0 看是不是等於 v(0)', 'compare v at t = 0 with v(0)'], ['再算一次', 'repeat the work'], ['微分三次', 'differentiate three times'], ['畫 s 平面', 'draw the s plane']], e: '再看 t → ∞ 合不合理。' }
  ]; q.end = ['全對！開關題不怕了。', '不錯，錯的題回去看「先求初值」那一段。', '先回故事走一遍 Example 16.4。']; B.Q(q);
})();
