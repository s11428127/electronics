/* 電路學 CH19 PART 4（19.5 傳輸參數）互動：#cv-t 換負載看輸入阻抗；可改數字例題 19.8、19.9；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15, K = window.__L19; if (!E || !B || !K) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, g, pm, live, M } = B, $ = id => document.getElementById(id);
  if ($('cv-t')) {
    const s = { l: 10, a: 4, b: 30, c: .1, d: 1.5 };
    const st = Stage($('cv-t'), { animate: false, ratio: .46, minH: 250, maxH: 330, draw(ctx, w, h) {
      const f = z => (s.a * z + s.b) / (s.c * z + s.d), lo = s.b / s.d, hi = s.a / s.c, m = Math.max(lo, hi) * 1.2, P = ax(ctx, { x: 52, y: 32, w: w - 76, h: h - 60, X: [0, 100], Y: [0, m], xt: [20, 40, 60, 80, 100], yt: [Number(g(lo, 3)), Number(g(hi, 3))], xl: '負載（Ω）', yl: 'Z_in（Ω）' }).axes();
      P.line(() => hi, C['ink-3'], 1.4, 0, 100, [5, 5]); P.line(f, C.accent, 2.8); P.dot(s.l, f(s.l)); labelCJK(ctx, w - 24, P.PY(hi) - 10, '開路：A/C', C['ink-2'], 11, 'right');
    } });
    const up = () => { setText('t-1', '(' + g(s.a) + '×' + g(s.l) + ' + ' + g(s.b) + ')/(' + g(s.c) + '×' + g(s.l) + ' + ' + g(s.d) + ')'); setText('t-2', g((s.a * s.l + s.b) / (s.c * s.l + s.d)) + ' Ω'); setText('t-3', 'B/D = ' + g(s.b / s.d) + ' Ω'); setText('t-4', 'A/C = ' + g(s.a / s.c) + ' Ω'); };
    [['l', 't-l', ' Ω'], ['a', 't-a', ''], ['b', 't-b', ' Ω']].forEach(([k, id, u]) => bindRange(id, v => g(v) + u, v => { s[k] = v; up(); st.redraw(); })); up();
  }
  live('#ex-1908', { title: '例題 · 求 ABCD（課本 Example 19.8）', givens: [['e198-a', '串聯電阻', 0, 50, 5, 10, ' Ω'], ['e198-m', '並聯電阻', 10, 50, 5, 20, ' Ω'], ['e198-k', '相依電源 k·I₁ 的 k', 0, 8, 1, 3, '']],
    compute: q => { const a = q['e198-a'], m = q['e198-m'], k = q['e198-k']; return { a, m, k, A: (a + m) / (m - k), C: 1 / (m - k), B: (a + k) * m / (m - k), D: m / (m - k) }; },
    question: (q, r) => '左串 ' + g(r.a) + ' Ω、中間 ' + g(r.m) + ' Ω、右邊串一顆相依電壓源 ' + g(r.k) + 'I_1（＋在左）。求傳輸參數。', questionEn: (q, r) => 'Find the transmission parameters: series ' + g(r.a) + ' Ω, shunt ' + g(r.m) + ' Ω, and a series dependent voltage source ' + g(r.k) + 'I_1 (+ on the left).',
    steps: (q, r) => [['Step 1　右邊開路。', 'V_1 = ' + g(r.a + r.m) + 'I_1；V_2 = ' + g(r.m) + 'I_1 - ' + g(r.k) + 'I_1 = ' + g(r.m - r.k) + 'I_1', ''], ['Step 2　A、C。', 'A = [[' + g(r.a + r.m) + '|' + g(r.m - r.k) + ']] = ' + g(r.A) + '；C = [[1|' + g(r.m - r.k) + ']] = ' + g(r.C) + ' S', ''], ['Step 3　右邊短路。', '中間 = ' + g(r.k) + 'I_1；V_1 = ' + g(r.a + r.k) + 'I_1；-I_2 = (1 - [[' + g(r.k) + '|' + g(r.m) + ']])I_1', ''], ['Step 4　B、D。', 'B = ' + g(r.B) + ' Ω；D = ' + g(r.D), r.k ? 'AD - BC = ' + g(r.A * r.D - r.B * r.C) + '，不是 1：有相依電源，不互易。' : 'k = 0：AD - BC = ' + g(r.A * r.D - r.B * r.C) + ' ✓ 互易。']],
    answer: (q, r) => 'A = ' + g(r.A) + '，B = ' + g(r.B) + ' Ω，C = ' + g(r.C) + ' S，D = ' + g(r.D) });
  live('#ex-1909', { title: '例題 · 給 T，求最大功率（課本 Example 19.9）', givens: [['e199-v', '電源', 10, 100, 5, 50, ' V'], ['e199-r', 'R_s', 0, 50, 5, 10, ' Ω'], ['e199-a', 'A', 1, 8, .5, 4, ''], ['e199-b', 'B', 5, 60, 5, 20, ' Ω']],
    compute: q => { const V = q['e199-v'], R = q['e199-r'], A = q['e199-a'], B = q['e199-b'], k = A + .1 * R, n = B + 2 * R; return { V, R, A, B, k, n, Z: n / k, v: V / k, P: (V / k) * (V / k) / 4 / (n / k) }; },
    question: (q, r) => 'A = ' + g(r.A) + '、B = ' + g(r.B) + ' Ω、C = 0.1 S、D = 2。左邊接 ' + g(r.V) + ' V 串 ' + g(r.R) + ' Ω，右邊接可變負載。求最大功率時的 R_L 和功率。', questionEn: (q, r) => 'The ABCD parameters are A = ' + g(r.A) + ', B = ' + g(r.B) + ' Ω, C = 0.1 S, D = 2. The source is ' + g(r.V) + ' V with ' + g(r.R) + ' Ω. Find R_L for maximum power transfer and the maximum power.',
    steps: (q, r) => [['Step 1　電源短路：V_1 = -' + g(r.R) + 'I_1。', '-' + g(r.R) + '(0.1V_2 - 2I_2) = ' + g(r.A) + 'V_2 - ' + g(r.B) + 'I_2', '兩條合成一條。'], ['Step 2　整理。', g(r.k) + 'V_2 = ' + g(r.n) + 'I_2 ⇒ Z_{Th} = ' + g(r.Z) + ' Ω', ''], ['Step 3　I_2 = 0。', g(r.V) + ' = ' + g(r.k) + 'V_2 ⇒ V_{Th} = ' + g(r.v) + ' V', ''], ['Step 4　最大功率。', 'P = [[V_{Th}^2|4R_L]] = ' + g(r.P) + ' W', '圖上的最高點就在 R_L = Z_{Th}。']],
    answer: (q, r) => 'R_L = ' + g(r.Z) + ' Ω，P_{max} = ' + g(r.P) + ' W',
    draw: (ctx, w, h, q, r) => { const f = x => r.v * r.v * x / (r.Z + x) / (r.Z + x), P = ax(ctx, { x: 52, y: 28, w: w - 76, h: h - 56, X: [0, 40], Y: [0, r.P * 1.25], xt: [10, 20, 30, 40], yt: [Number(g(r.P, 3))], xl: 'R_L', yl: 'P（W）' }).axes(); P.line(f); P.dot(Math.min(40, r.Z), f(Math.min(40, r.Z))); } });
  const q = [
    { zh: '傳輸參數的第一條方程是？', en: 'The first transmission equation is:', o: [['V_1 = AV_2 - BI_2', ''], ['V_1 = AI_1 + BI_2', ''], ['V_2 = AV_1 + BI_1', ''], ['I_1 = AV_2 - BI_2', '']], e: '左邊用右邊表示，電流用 -I_2。' },
    { zh: '為什麼用 -I_2？', en: 'Why is -I_2 used?', o: [['把電流看成流出網路，串級才順', 'the current is taken as leaving the network'], ['印錯了', 'a misprint'], ['因為 V_2 是負的', 'V_2 is negative'], ['因為交流', 'because of ac']], e: '上一級流出 = 下一級流進。' },
    { zh: '求 A、C 時輸出端要？', en: 'To find A and C, the output port is:', o: [['開路', 'open-circuited'], ['短路', 'short-circuited'], ['接負載', 'loaded'], ['接電源', 'driven']], e: '讓 I_2 = 0。' },
    { zh: 'B 的單位？', en: 'The unit of B is:', o: [['Ω', ''], ['S', ''], ['沒有單位', 'dimensionless'], ['V', '']], e: 'V_1/(-I_2)。' },
    { zh: '互易的條件？', en: 'The network is reciprocal if:', o: [['AD - BC = 1', ''], ['A = D', ''], ['AD = BC', ''], ['B = C', '']], e: '算完一定要驗。' },
    { zh: '只有一顆並聯 10 Ω，B = ？', en: 'For a single 10-Ω shunt element, B =', o: [['0', ''], ['10', ''], ['0.1', ''], ['沒定義', 'undefined']], e: '右邊短路，V_1 也是 0。RQ 19.5。' },
    { zh: '只有一顆串聯 Z，C = ？', en: 'For a single series impedance Z, C =', o: [['0', ''], ['1/Z', ''], ['Z', ''], ['1', '']], e: '右邊開路沒電流，I_1 = 0。' },
    { zh: '輸出短路時 Z_{in} = ？', en: 'With the output shorted, Z_{in} =', o: [['B/D', ''], ['A/C', ''], ['A/B', ''], ['D/B', '']], e: 'Problem 19.48(a)。' },
    { zh: 'A = 1.5、D = 2.5、B = 11 Ω，互易，C = ？', en: 'If A = 1.5, D = 2.5, B = 11 Ω and the network is reciprocal, C =', o: [['0.25 S', ''], ['0.34 S', ''], ['2.5 S', ''], ['0.09 S', '']], e: 'C = (3.75 - 1)/11。Practice 19.8。' },
    { zh: 't 參數（a、b、c、d）是？', en: 'The t parameters:', o: [['用輸入端表示輸出端', 'express the output variables in terms of the input'], ['用輸出端表示輸入端', 'express the input variables in terms of the output'], ['就是 T 的倒數', 'are 1/T element by element'], ['沒有單位', 'are all dimensionless']], e: '傳輸參數反過來。' }
  ]; q.end = ['全對！CH19 前半結束。', '不錯，錯的回去看「開路 A、C，短路 B、D」。', '先回故事看一次 Example 19.8。']; B.Q(q);
})();
