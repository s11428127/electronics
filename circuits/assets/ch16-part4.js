/* 電路學 CH16 PART 4（16.5 狀態變數）互動：#cv-sv 狀態軌跡（Example 16.10 的電路）；可改數字例題 16.10、16.12；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15; if (!E || !B) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, g, pm, live, M } = B, $ = id => document.getElementById(id), e = Math.exp;
  /* v′ = −v/RC + i/C，i′ = −v/L + Vs/L */
  function sim(R, L, Cc, V, v0, i0, T, n) { const o = [[0, v0, i0]]; let v = v0, i = i0; const h = T / n, f = (a, b) => [(-a / R + b) / Cc, (V - a) / L]; for (let k = 1; k <= n; k++) { const a = f(v, i), b = f(v + a[0] * h / 2, i + a[1] * h / 2); v += b[0] * h; i += b[1] * h; o.push([k * h, v, i]); } return o; }
  if ($('cv-sv')) {
    const s = { R: 1, V: 4, v: 0, i: 0 };
    const st = Stage($('cv-sv'), { animate: true, ratio: .5, minH: 270, maxH: 350, draw(ctx, w, h) {
      const d = sim(s.R, .5, .25, s.V, s.v, s.i, 5, 700), wd = (w - 96) / 2, u = Math.min(1, (performance.now() / 1000 % 5.5) / 4.5), n = Math.max(2, Math.round(u * 700)), hi = Math.max(1, ...d.map(p => Math.max(p[1], p[2]))) * 1.12, lo = Math.min(0, ...d.map(p => Math.min(p[1], p[2]))) * 1.12, th = d.filter((p, k) => k % 4 === 0);
      const P1 = ax(ctx, { x: 34, y: 34, w: wd, h: h - 60, X: [0, 5], Y: [lo, hi], xt: [1, 2, 3, 4], yt: [s.V], yl: 'v、i' }).axes();
      const V = C.ink, q = d.slice(0, n); P1.poly(th.map(p => [p[0], p[1]]), C['ink-3'], 1); P1.poly(th.map(p => [p[0], p[2]]), C['ink-3'], 1); P1.poly(q.map(p => [p[0], p[1]]), V, 2.4); P1.poly(q.map(p => [p[0], p[2]]), C.accent, 2.4); const z = d[n - 1]; P1.dot(z[0], z[1], V); P1.dot(z[0], z[2]);
      const P2 = ax(ctx, { x: 80 + wd, y: 34, w: wd - 6, h: h - 60, X: [lo, hi], Y: [lo, hi], xt: [], yt: [], xl: 'v', yl: 'i（軌跡）' }).axes(); P2.poly(th.map(p => [p[1], p[2]]), C['ink-3'], 1); P2.poly(q.map(p => [p[1], p[2]]), C.ink, 2.4); P2.dot(z[1], z[2]);
      labelCJK(ctx, 40, 12, '左：黑＝v　綠＝i　　右：把 (v, i) 當成一個點，看它怎麼走', C['ink-2'], 11, 'left');
    } });
    const up = () => { const a = 2 / s.R, d = a * a - 8; $('sv-A').innerHTML = M('v′ = -' + g(4 / s.R, 3) + 'v + 4i'); $('sv-B').innerHTML = M('i′ = -2v + ' + g(2 * s.V)); setText('sv-p', d < 0 ? g(-a, 3) + ' ± j' + g(Math.sqrt(-d), 3) : g(-a + Math.sqrt(d), 3) + '、' + g(-a - Math.sqrt(d), 3)); setText('sv-e', 'v = ' + g(s.V) + ' V、i = ' + g(s.V / s.R, 3) + ' A'); };
    [['R', 'sv-r', ' Ω'], ['V', 'sv-v', ' V'], ['v', 'sv-v0', ' V'], ['i', 'sv-i0', ' A']].forEach(([k, id, u]) => bindRange(id, v => g(v, 3) + u, v => { s[k] = v; up(); st.redraw && st.redraw(); }));
    up();
  }

  live('#ex-1610', { title: '例題 · 從電路寫狀態模型（課本 Example 16.10）', givens: [['e1610-r', 'R', .5, 5, .5, 1, ' Ω'], ['e1610-c', 'C', .05, 1, .05, .25, ' F'], ['e1610-l', 'L', .1, 2, .1, .5, ' H']],
    compute: q => { const R = q['e1610-r'], c = q['e1610-c'], L = q['e1610-l']; return { R, c, L, a: 1 / R / c, b: 1 / c, d: 1 / L, n: 1 / (R * L * c), w: 1 / (L * c) }; },
    question: (q, r) => '電源 v_s 串電感 L = ' + g(r.L) + ' H，後面 R = ' + g(r.R) + ' Ω 和 C = ' + g(r.c) + ' F 並聯。輸出是電阻電流 i_x。寫出狀態模型並求 H = I_x/V_s。', questionEn: (q, r) => 'Find the state-space representation of the circuit and the transfer function when v_s is the input and i_x is the output. R = ' + g(r.R) + ' Ω, C = ' + g(r.c) + ' F, L = ' + g(r.L) + ' H.',
    steps: (q, r) => [['Step 1　狀態變數。', 'v（電容電壓）、i（電感電流）', '會存能量的元件。'], ['Step 2　電容節點 KCL。', 'i = i_x + C v′ ⇒ v′ = -' + g(r.a) + 'v + ' + g(r.b) + 'i', 'i_x = v/R。'], ['Step 3　電感迴圈 KVL。', 'v_s = L i′ + v ⇒ i′ = -' + g(r.d) + 'v + ' + g(r.d) + 'v_s', ''], ['Step 4　輸出。', 'i_x = ' + g(1 / r.R) + 'v', '沒有微分的就是輸出方程。'], ['Step 5　代 H = C(sI - A)^{-1}B。', '分母 = s(s + ' + g(r.a) + ') + ' + g(r.w), 'A 的行列式。']],
    answer: (q, r) => 'H(s) = [[' + g(r.n) + '|s^2 + ' + g(r.a) + 's + ' + g(r.w) + ']]',
    draw: (ctx, w, h, q, r) => { const T = 6, d = sim(r.R, r.L, r.c, 1, 0, 0, T, 1500).filter((p, k) => k % 6 === 0), hi = Math.max(...d.map(p => p[1] / r.R)) * 1.2, lo = Math.min(0, ...d.map(p => p[1] / r.R)); ax(ctx, { x: 48, y: 28, w: w - 68, h: h - 54, X: [0, T], Y: [lo * 1.2, hi], xt: [1, 2, 3, 4, 5], yt: [Number(g(1 / r.R, 3))], yl: 'i_x(t)，v_s = u(t)' }).axes().poly(d.map(p => [p[0], p[1] / r.R])); } });

  live('#ex-1612', { title: '例題 · 微分方程 → 狀態模型（課本 Example 16.12）', givens: [['e1612-a', 'y′ 的係數', 0, 10, 1, 3, ''], ['e1612-b', 'y 的係數', 1, 20, 1, 2, ''], ['e1612-k', 'z 的係數', 1, 10, 1, 5, '']],
    compute: q => ({ a: q['e1612-a'], b: q['e1612-b'], k: q['e1612-k'] }),
    question: (q, r) => 'y″ + ' + g(r.a) + 'y′ + ' + g(r.b) + 'y = ' + g(r.k) + 'z(t)。求狀態模型和轉移函數。', questionEn: (q, r) => 'The output y(t) and input z(t) satisfy y″ + ' + g(r.a) + 'y′ + ' + g(r.b) + 'y = ' + g(r.k) + 'z(t). Find the state model and the transfer function.',
    steps: (q, r) => [['Step 1　取兩個狀態。', 'x_1 = y、x_2 = y′', '二階就兩個。'], ['Step 2　第一條直接抄。', 'ẋ_1 = x_2', ''], ['Step 3　第二條用原式。', 'ẋ_2 = -' + g(r.b) + 'x_1 - ' + g(r.a) + 'x_2 + ' + g(r.k) + 'z', '把 y″ 留左邊，其他搬過去變號。'], ['Step 4　輸出。', 'y = x_1', '']],
    answer: (q, r) => 'H(s) = [[' + g(r.k) + '|s^2 + ' + g(r.a) + 's + ' + g(r.b) + ']]',
    draw: (ctx, w, h, q, r) => { let x = 0, v = 0; const p = [[0, 0]], dt = .004; for (let i = 1; i <= 2000; i++) { const f = (a, b) => r.k - r.a * b - r.b * a, xm = x + v * dt / 2, vm = v + f(x, v) * dt / 2; x += vm * dt; v += f(xm, vm) * dt; if (i % 8 === 0) p.push([i * dt, x]); } const hi = Math.max(...p.map(q => q[1])) * 1.2; ax(ctx, { x: 48, y: 28, w: w - 68, h: h - 54, X: [0, 8], Y: [-hi * .06, hi], xt: [2, 4, 6], yt: [Number(g(r.k / r.b, 3))], yl: 'y(t)，z = u(t)' }).axes().poly(p); } });

  const q = [
    { zh: '電路裡，狀態變數通常選？', en: 'The state variables of a circuit are usually:', o: [['電感電流和電容電壓', 'inductor currents and capacitor voltages'], ['電阻電壓', 'resistor voltages'], ['電源', 'the sources'], ['節點的功率', 'nodal powers']], e: '有記憶的元件。' },
    { zh: '哪一條是狀態方程？', en: 'Which one is the state equation?', o: [['ẋ = Ax + Bz', ''], ['y = Cx + Dz', ''], ['H = Y/Z', ''], ['V = ZI', '']], e: 'RQ 16.9。' },
    { zh: '有 2 個電容、1 個電感（彼此獨立），狀態變數有幾個？', en: 'A circuit with 2 capacitors and 1 inductor (all independent) has how many state variables?', o: [['3', ''], ['2', ''], ['1', ''], ['6', '']], e: '一個儲能元件一個。' },
    { zh: 'v′ 要從哪個方程來？', en: 'v′ of a capacitor comes from:', o: [['電容節點的 KCL', 'KCL at the capacitor node'], ['含電感迴圈的 KVL', 'KVL with the inductor'], ['功率平衡', 'power balance'], ['戴維寧', 'Thevenin']], e: 'i = C dv/dt。' },
    { zh: 'y = 3x_1 - 2x_2 + z，矩陣 D = ？', en: 'For y = 3x_1 - 2x_2 + z, D =', o: [['1', ''], ['0', ''], ['[3 -2]', ''], ['-2', '']], e: 'z 的係數，RQ 16.10。' },
    { zh: 'H(s) 的極點由哪個矩陣決定？', en: 'The poles of H(s) are determined by:', o: [['A', ''], ['B', ''], ['C', ''], ['D', '']], e: '|sI - A| = 0。' },
    { zh: 'y‴ + 2y″ + y = z 要幾個狀態變數？', en: 'y‴ + 2y″ + y = z needs how many state variables?', o: [['3', ''], ['2', ''], ['1', ''], ['4', '']], e: '幾階就幾個。' },
    { zh: 'x_1 = y、x_2 = y′，第一條狀態方程是？', en: 'With x_1 = y and x_2 = y′, the first state equation is:', o: [['ẋ_1 = x_2', ''], ['ẋ_1 = x_1', ''], ['ẋ_2 = x_1', ''], ['x_1 = ẋ_2', '']], e: '照定義抄。' },
    { zh: '狀態方程的右邊可以出現 ż 嗎？', en: 'Can ż appear on the right side of a state equation?', o: [['不行，要重新選狀態變數', 'No, redefine the state variables'], ['可以', 'Yes'], ['只有一階可以', 'Only first order'], ['要乘 s', 'Multiply by s']], e: 'Problem 16.92 的陷阱：讓 x_2 = y′ - z。' },
    { zh: '換一個輸出，要改哪些矩陣？', en: 'If only the output changes, which matrices change?', o: [['C 和 D', 'C and D'], ['A 和 B', 'A and B'], ['只有 A', 'only A'], ['全部', 'all']], e: '電路沒變，A、B 就沒變。Problem 16.88 和 16.90。' }
  ]; q.end = ['全對！寫狀態方程就是兩條 KCL／KVL。', '不錯，錯的題回去看「哪條式子給哪個點」。', '先回故事看一次 Example 16.10。']; B.Q(q);
})();
