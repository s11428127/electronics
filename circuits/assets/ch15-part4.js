/* 電路學 CH15 PART 4（15.6 解微積分方程）互動：#cv-ode 二階方程（初值、輸入）；可改數字例題 15.15、15.16；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15; if (!E || !B) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, g, pm, live } = B;
  const $ = id => document.getElementById(id);

  /* y″ + ay′ + by = c，y(0) = p、y′(0) = v 的精確解 */
  function sol(a, b, c, p, v) {
    const ys = c / b, A = p - ys, d = a * a / 4 - b, al = a / 2;
    if (Math.abs(d) < 1e-9) return { k: '重根', r: g(-al) + '（兩次）', f: t => ys + (A + (v + al * A) * t) * Math.exp(-al * t), ys };
    if (d > 0) { const q = Math.sqrt(d), s1 = -al + q, s2 = -al - q, K1 = (v - s2 * A) / (s1 - s2); return { k: '兩個實根', r: g(s1, 3) + '、' + g(s2, 3), f: t => ys + K1 * Math.exp(s1 * t) + (A - K1) * Math.exp(s2 * t), ys, s1, s2, K1, K2: A - K1 }; }
    const w = Math.sqrt(-d); return { k: a ? '複數根' : '純虛數', r: (a ? g(-al, 3) + ' ' : '') + '± j' + g(w, 3), f: t => ys + Math.exp(-al * t) * (A * Math.cos(w * t) + (v + al * A) / w * Math.sin(w * t)), ys };
  }
  if ($('cv-ode')) {
    const s = { a: 6, b: 8, c: 2, p: 1, v: -2 };
    const st = Stage($('cv-ode'), { animate: false, ratio: .5, minH: 260, maxH: 340, draw(ctx, w, h) {
      const o = sol(s.a, s.b, s.c, s.p, s.v), nat = t => o.f(t) - o.ys; let lo = Math.min(0, o.ys), hi = Math.max(.5, o.ys); for (let i = 0; i <= 200; i++) { const t = i / 40; [o.f(t), nat(t)].forEach(q => { lo = Math.min(lo, q); hi = Math.max(hi, q); }); }
      const m = (hi - lo) * .1, P = ax(ctx, { x: 38, y: 28, w: w - 56, h: h - 52, X: [0, 5], Y: [lo - m * (lo < 0), hi + m], xt: [1, 2, 3, 4, 5], yt: [Math.round(s.p * 100) / 100, Math.round(o.ys * 100) / 100].filter((v, i, z) => z.indexOf(v) === i), yl: 'v(t)' }).axes();
      P.line(() => o.ys, C.ink, 1.4, 0, 5, [6, 4]); P.line(nat, C['ink-3'], 1.5, 0, 5, [3, 3]); P.line(o.f, C.accent, 2.8); P.dot(0, s.p);
      labelCJK(ctx, w - 18, 13, '綠＝全部　黑虛線＝強迫　灰點線＝自然', C['ink-2'], 11, 'right');
      setText('od-k', o.k); setText('od-r', o.r); setText('od-i', g(o.ys, 3)); $('od-e').innerHTML = 'v″' + (s.a ? ' + ' + g(s.a) + 'v′' : '') + ' + ' + g(s.b) + 'v = ' + g(s.c) + 'u(t)';
    } });
    [['a', 'od-a'], ['b', 'od-b'], ['c', 'od-c'], ['p', 'od-p'], ['v', 'od-v']].forEach(([k, id]) => bindRange(id, v => g(v, 3), v => { s[k] = v; st.redraw(); }));
  }

  live('#ex-1515', { title: '例題 · 二階微分方程（課本 Example 15.15）', givens: [['e15-c', '輸入', 0, 16, 1, 2], ['e15-p', 'v(0)', -3, 3, 1, 1], ['e15-v', 'v′(0)', -6, 6, 1, -2]],
    compute: q => { const c = q['e15-c'], p = q['e15-p'], v = q['e15-v'], N = s => p * s * s + (v + 6 * p) * s + c; return { c, p, v, m: v + 6 * p, A: c / 8, B: N(-2) / -4, K: N(-4) / 8 }; },
    question: (q, r) => '解 v″ + 6v′ + 8v = ' + r.c + 'u(t)，v(0) = ' + r.p + '、v′(0) = ' + r.v + '。', questionEn: (q, r) => 'Use the Laplace transform to solve v″ + 6v′ + 8v = ' + r.c + 'u(t) subject to v(0) = ' + r.p + ', v′(0) = ' + r.v + '.',
    steps: (q, r) => [['Step 1　每一項轉換。', '[s^2V - s(' + r.p + ') - (' + r.v + ')] + 6[sV - (' + r.p + ')] + 8V = [[' + r.c + '|s]]', '初值直接代進去。'], ['Step 2　V 留左邊，其他搬右邊。', '(s^2 + 6s + 8)V = ' + r.p + 's' + pm(r.m) + ' + [[' + r.c + '|s]]', r.p === 0 && r.v === 0 ? '初值都是 0：右邊只剩輸入。' : ''], ['Step 3　因式分解。', 'V = [[' + (r.p === 1 ? '' : r.p) + 's^2' + pm(r.m) + 's + ' + r.c + '|s(s + 2)(s + 4)]]', '極點 0（輸入給的）、-2、-4（方程自己的）。'], ['Step 4　蓋住法。', 'A = ' + g(r.A) + '、B = ' + g(r.B) + '、C = ' + g(r.K), '代 0、-2、-4。'], ['Step 5　檢查初值。', 'A + B + C = ' + g(r.A + r.B + r.K) + ' = v(0)', r.c === 0 ? '輸入是 0：只剩自然響應，最後回到 0。' : '最後停在 A = ' + g(r.A) + '。']],
    answer: (q, r) => 'v(t) = (' + g(r.A) + pm(r.B) + 'e^{-2t}' + pm(r.K) + 'e^{-4t})u(t)',
    draw: (ctx, w, h, q, r) => { const f = t => r.A + r.B * Math.exp(-2 * t) + r.K * Math.exp(-4 * t); let lo = 0, hi = .3; for (let i = 0; i < 80; i++) { lo = Math.min(lo, f(i / 20)); hi = Math.max(hi, f(i / 20)); } const P = ax(ctx, { x: 40, y: 28, w: w - 60, h: h - 52, X: [0, 4], Y: [lo * 1.1, hi * 1.15], xt: [1, 2, 3, 4], yt: [r.p], yl: 'v(t)' }).axes(); P.line(() => r.A, C['ink-3'], 1.3, 0, 4, [4, 4]); P.line(f); P.dot(0, r.p); } });

  live('#ex-1516', { title: '例題 · 微積分方程（課本 Example 15.16）', givens: [['e16-c', '輸入', 0, 10, 1, 1], ['e16-p', 'y(0)', -3, 5, 1, 2]],
    compute: q => { const c = q['e16-c'], p = q['e16-p']; return { c, p, A: -2 * p + c, B: 3 * p - c }; },
    question: (q, r) => '解 [[dy|dt]] + 5y + 6 ∫_{0}^{t} y dτ = ' + r.c + 'u(t)，y(0) = ' + r.p + '。', questionEn: (q, r) => 'Solve dy/dt + 5y + 6 ∫_{0}^{t} y dτ = ' + r.c + 'u(t), y(0) = ' + r.p + '.',
    steps: (q, r) => [['Step 1　轉換。', 'sY - (' + r.p + ') + 5Y + [[6|s]]Y = [[' + r.c + '|s]]', '微分乘 s 減初值；積分除以 s。'], ['Step 2　兩邊同乘 s。', '(s^2 + 5s + 6)Y = ' + r.p + 's + ' + r.c, '分母的 s 全部不見。'], ['Step 3　拆開。', 'Y = [[' + r.p + 's + ' + r.c + '|(s + 2)(s + 3)]]；A = ' + g(r.A) + '、B = ' + g(r.B), '代 -2、-3。'], ['Step 4　檢查。', 'y(0) = A + B = ' + g(r.A + r.B), '最後一定回到 0：積分項還在，y 不能一直有值，不然面積會無限大。']],
    answer: (q, r) => 'y(t) = (' + g(r.A) + 'e^{-2t}' + pm(r.B) + 'e^{-3t})u(t)',
    draw: (ctx, w, h, q, r) => { const f = t => r.A * Math.exp(-2 * t) + r.B * Math.exp(-3 * t); let lo = -.1, hi = .3; for (let i = 0; i < 80; i++) { lo = Math.min(lo, f(i / 26)); hi = Math.max(hi, f(i / 26)); } const P = ax(ctx, { x: 40, y: 28, w: w - 60, h: h - 52, X: [0, 3], Y: [lo * 1.15, hi * 1.15], xt: [1, 2, 3], yt: [r.p], yl: 'y(t)' }).axes(); P.line(f); P.dot(0, r.p); } });

  const q = [
    { zh: 'v″ 的轉換是？', en: 'The Laplace transform of v″ is:', o: [['s^2V - sv(0) - v′(0)', ''], ['s^2V - v(0) - sv′(0)', ''], ['s^2V + sv(0) + v′(0)', ''], ['s^2V', '']], e: 'v(0) 陪 s，v′(0) 單獨。' },
    { zh: '∫_{0}^{t} y dτ 的轉換是？', en: 'The Laplace transform of the integral of y from 0 to t is:', o: [['Y(s)/s', ''], ['sY(s)', ''], ['Y(s) - y(0)', ''], ['Y(s)/s^2', '']], e: '積分 = 除以 s。' },
    { zh: '用拉普拉斯解微分方程，初始條件什麼時候代？', en: 'When are the initial conditions used in the Laplace method?', o: [['一開始轉換微分時', 'when transforming the derivatives'], ['最後求常數時', 'at the end, to find constants'], ['不用代', 'never'], ['查表時', 'during table look-up']], e: '這是它比古典解法方便的地方。' },
    { zh: 'y′ + 3y = 0，y(0) = 4，Y(s) = ？', en: 'If y′ + 3y = 0 and y(0) = 4, then Y(s) =', o: [['4/(s + 3)', ''], ['4s/(s + 3)', ''], ['3/(s + 4)', ''], ['-4/(s + 3)', '']], e: 'sY - 4 + 3Y = 0。' },
    { zh: '方程裡有積分項，轉換後通常先做什麼？', en: 'After transforming an equation with an integral term, a good first move is to:', o: [['兩邊同乘 s', 'multiply both sides by s'], ['兩邊微分', 'differentiate both sides'], ['令 s = 0', 'set s = 0'], ['配方', 'complete the square']], e: '把 1/s 清掉。' },
    { zh: '方程 v″ + 4v = 0 的響應會？', en: 'The response of v″ + 4v = 0:', o: [['大小不變地晃', 'oscillates without decay'], ['慢慢衰減', 'decays'], ['一直變大', 'grows'], ['馬上變 0', 'is zero']], e: '極點 ±j2，沒有 v′ 那一項（沒有電阻）就不衰減。' },
    { zh: '跟輸入形狀一樣的那部分響應叫？', en: 'The part of the response that has the form of the input is the:', o: [['強迫響應', 'forced response'], ['自然響應', 'natural response'], ['脈衝響應', 'impulse response'], ['暫態', 'transient']], e: '自然響應由方程自己的極點決定。' },
    { zh: '輸入 δ(t) 在 s 域是？', en: 'An input δ(t) appears in the s-domain as:', o: [['1', ''], ['1/s', ''], ['s', ''], ['0', '']], e: 'Problem 15.52 就用到。' },
    { zh: 'v″ + 5v′ + 6v = 0 的自然響應形式是？', en: 'The natural response of v″ + 5v′ + 6v = 0 has the form:', o: [['Ae^{-2t} + Be^{-3t}', ''], ['Ae^{2t} + Be^{3t}', ''], ['(A + Bt)e^{-5t}', ''], ['A cos 5t + B sin 6t', '']], e: 's^2 + 5s + 6 = (s + 2)(s + 3)。' },
    { zh: '算出 y(t) = 3e^{-t} - e^{-2t}，題目 y(0) = 1，對嗎？', en: 'You find y(t) = 3e^{-t} - e^{-2t}, but y(0) = 1 was given. Is it right?', o: [['錯，y(0) = 2，要回去檢查', 'No, y(0) = 2, so recheck'], ['對', 'Yes'], ['看不出來', 'Cannot tell'], ['對，因為 y(∞) = 0', 'Yes, since y(∞) = 0']], e: '代 t = 0：3 - 1 = 2 ≠ 1。5 秒就抓到錯。' }
  ]; q.end = ['全對！CH15 走完了，去章末練習題驗收。', '不錯，錯的多半是初值的正負號，再看一次式 15.76 那步。', '先回故事把「四步驟」走一遍。']; B.Q(q);
})();
