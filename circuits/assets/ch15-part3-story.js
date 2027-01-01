/* 電路學 CH15 PART 3 故事（15.5 摺積）—— 會動版（做法見 .claude/skills/live-story）
   謎題（Example 15.12）：兩個方波「摺」在一起，為什麼變成梯形？ → 翻面、推過去、看重疊面積。
   顏色：黃＝在動的那個（輸入、窗戶）、青＝不動的那個、紅＝重疊面積和答案 y(t) */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W) return;
  const { V, Ax, P, dot, arr, num, fx, g, tx, arrow, box, card, axis, sweep, mix, clamp, flow } = W;
  const e = Math.exp, cos = Math.cos, sin = Math.sin;
  const run = (n, c) => P(n + 'a', 'l' + c + ' thin') + P(n + 'w', 'l' + c) + dot(n + 'd', 'd' + c, 4.5);
  const go = (q, n, A, f, T, u) => { const z = Math.max(.02, T * u); q.d(n + 'a', A.ln(f, 0, T, 220)); q.d(n + 'w', A.ln(f, 0, z, 220)); q.dot(n + 'd', A.px(z), A.py(f(z))); };
  const X1 = [[0, 0], [0, 2], [1, 2], [1, 0]], X2 = [[1, 0], [1, 1], [3, 1], [3, 0]], Y = [[0, 0], [1, 0], [2, 2], [3, 2], [4, 0], [4.7, 0]], yv = t => t < 1 || t > 4 ? 0 : t < 2 ? 2 * (t - 1) : t < 3 ? 2 : 2 * (4 - t);

  /* 推窗戶：上圖 λ、下圖 y(t)。黃窗右邊緣在 T */
  const TA = { x: 80, y: 112, w: 420, h: 78, X: [-1.5, 4.8], Y: [0, 2.3] }, A = Ax(TA), TB = { x: 180, y: 226, w: 320, h: 62, X: [0, 4.8], Y: [0, 2.3] }, B = Ax(TB);
  const slideSvg = low => axis(TA, { xt: [[-1, '−1'], [0], [1], [2], [3], [4]], xl: 'λ' }) + '<path class="fc" d="' + A.pl(X2) + 'Z"/><path class="lc" d="' + A.pl(X2) + '"/>' + P('ov', 'fr', ' style="fill-opacity:.5"') + P('w', 'ly') + (low ? axis(TB, { yt: [[2]], yl: 'y(t)', xl: 't' }) + P('ya', 'lr thin') + P('yw', 'lr') + P('v', 'li dl') + dot('yd', 'dr') : '');
  const slide = (q, T) => { const a = Math.max(1, T - 1), b = Math.min(3, T); q.d('w', A.pl([[T - 1, 0], [T - 1, 2], [T, 2], [T, 0]].map(p => [Math.max(-1.5, p[0]), p[1]]))); q.d('ov', b > a ? A.pl([[a, 0], [a, 2], [b, 2], [b, 0]]) + 'Z' : 'M0 0'); const t = clamp(T, 0, 4.7); q.d('ya', B.pl(Y)); q.d('yw', B.pl(Y.filter(p => p[0] < t).concat([[t, yv(t)]]))); q.dot('yd', B.px(t), B.py(yv(t))); q.d('v', T >= 0 ? 'M' + A.px(t).toFixed(1) + ' ' + A.py(0) + 'V' + B.py(yv(t)).toFixed(1) : 'M0 0'); q.txt('t', 't = ' + fx(t)); q.txt('ar', '面積 = ' + fx(yv(t))); };
  const lab = num('t', 565, 145, 't', 17) + num('ar', 565, 172, 'tr', 15);

  /* 電路版：x(λ) 是 0～d 的方波，h = e^{-t} */
  const E1 = { x: 70, y: 150, w: 350, h: 95, X: [0, 5], Y: [0, 1.25] }, EA = Ax(E1);
  const conv = (q, A, T, d) => { const h = l => e(-(T - l)), m = Math.min(T, d); q.d('x', A.pl([[0, 0], [0, 1], [d, 1], [d, 0]])); q.d('h', A.ln(h, 0, Math.max(.01, T))); q.d('m', T > .02 ? A.ar(h, 0, Math.max(.01, m)) : 'M0 0'); q.d('hv', 'M' + A.px(T).toFixed(1) + ' ' + A.py(0) + 'V' + A.py(1)); };

  /* 1 */
  const a1 = { x: 50, y: 135, w: 130, h: 100, X: [0, 3.4], Y: [0, 2.4] }, b1 = { x: 245, y: 135, w: 130, h: 100, X: [0, 3.4], Y: [0, 2.4] }, c1 = { x: 445, y: 135, w: 150, h: 100, X: [0, 4.8], Y: [0, 2.4] }, C1 = Ax(c1);
  const s1 = V('兩個方波，變成一個梯形？', 'THE PUZZLE', {
    svg: g('a', axis(a1, { xt: [[0], [1]], yt: [[2]], yl: 'x_1(t)' }) + '<path class="ly" d="' + Ax(a1).pl(X1) + '"/>' + tx(212, 195, '*', 't', 26) + axis(b1, { xt: [[0], [1], [3]], yt: [[1]], yl: 'x_2(t)' }) + '<path class="lc" d="' + Ax(b1).pl(X2) + '"/>') + tx(408, 195, '=', 't', 22, 'b') + g('b', axis(c1, { xt: [[1], [2], [3], [4]], yt: [[2]], yl: 'y(t)' }) + run('y', 'r')),
    p0: {}, live: (q, p, t) => go(q, 'y', C1, yv, 4.7, sweep(t, 2.8, 1)) },
    [['課本 Example 15.12：兩個方波，中間是一個星號 *。', 'a'], ['結果是<b>梯形</b>。明明兩個都是直上直下的。', 'b'], ['這個 * 不是相乘，叫做<b>摺積</b>。它在做什麼？', '']]);

  /* 2 */
  const s2 = V('先複習：轉移函數', 'RECAP: H(s)', {
    svg: '<g data-l="fg">' + flow('f', [[60, 190], [580, 190]], 14, 'y', 3.6) + '</g>' + box(55, 160, 120, 60, 'X(s)', 'a', 'y', 18) + g('a', '<path class="ln" d="M180 190 H245" style="opacity:.35"/>') + box(250, 148, 140, 84, 'H(s)', 'a', 'c', 20) + g('b', '<path class="ln" d="M395 190 H460" style="opacity:.35"/>') + box(465, 160, 120, 60, 'Y(s)', 'b', 'r', 18) + tx(320, 280, 'Y(s) = H(s)·X(s)　在 s 域，只是相乘', 'tr', 16.5, 'c'),
    p0: {}, live: (q, p, t, j) => { q.flow('f', t * 70); Array.prototype.forEach.call(q.m.f.children, c => { c.style.opacity = +c.getAttribute('cx') > 250 && !j ? 0 : 1; }); } },
    [['CH14：輸入 X 進去系統 H，', 'a'], ['出來 Y。', 'b'], ['在 s 域就是<b>相乘</b>。那在平常的時間世界呢？', 'c']]);

  /* 3 敲鐘 */
  const a3 = { x: 330, y: 135, w: 260, h: 130, X: [0, 5], Y: [0, 1.3] }, A3 = Ax(a3);
  const s3 = V('敲一下鐘', 'STRIKE THE BELL', {
    svg: g('a', '<path class="ln2" d="M90 120 H230"/><g data-l="bell"><path class="fy" style="fill-opacity:.45;stroke:var(--v-y);stroke-width:2" d="M160 120 v14 c-34 4 -34 50 -46 76 h92 c-12 -26 -12 -72 -46 -76"/><circle class="dy" cx="160" cy="220" r="8"/></g><g data-l="ham"><rect class="ink" x="62" y="165" width="26" height="18" rx="4"/><path class="li" style="stroke-width:4" d="M75 183 V240"/></g>' + P('w1', 'ly') + P('w2', 'ly') + tx(160, 285, '輸入 δ(t)：敲一下', 'ty', 15)) + g('b', axis(a3, { xt: [[0]], yl: 'h(t)' }) + run('h', 'c') + tx(470, 165, '「噹——」慢慢消失', 'tc', 14)) + tx(465, 298, 'h(t)：脈衝響應', 'tc', 15, 'c'),
    p0: {}, end: 4.5, live: (q, p, t) => { const T = t % 4.6, u = T - .3, k = u > 0 ? e(-u * .9) : 0; q.tr('ham', 'translate(' + (T < .3 ? T / .3 * 26 : 26 * Math.max(0, 1 - (T - .3) * 2)).toFixed(1) + ',0)'); q.tr('bell', 'rotate(' + (7 * k * sin(u * 11)).toFixed(2) + ' 160 120)'); [18, 32].forEach((r, i) => { q.d('w' + (i + 1), 'M' + (218 + r) + ' 160q10 22 0 44'); q.op('w' + (i + 1), k * (.6 + .4 * sin(u * 14 - i))); }); go(q, 'h', A3, x => e(-x * .9), 4.9, clamp(u / 4.2, 0, 1)); } },
    [['拿槌子敲鐘一下。輸入就是 δ(t)。', 'a'], ['「噹——」慢慢消失。這個反應叫 <b>h(t)</b>。', 'b'], ['δ 在 s 域是 1，所以 Y = H。<b>h(t) 就是 H(s) 翻回時域</b>，叫脈衝響應。', 'c']]);

  /* 4 */
  const a4 = { x: 70, y: 125, w: 500, h: 155, X: [0, 7], Y: [0, 2.1] }, A4 = Ax(a4), h4 = u => u < 0 ? 0 : e(-u * .8);
  const s4 = V('連敲三下', 'THREE STRIKES', {
    svg: g('a', axis(a4, { xt: [[0], [1], [2]], yl: '聲音大小' }) + [0, 1, 2].map(i => P('c' + i, 'lc', ' style="stroke-width:1.8"')).join('') + P('v', 'li dl')) + g('z', P('za', 'lr thin') + P('zw', 'lr', ' style="stroke-width:3.4"') + dot('zd', 'dr', 6) + tx(480, 150, '紅：你現在聽到的', 'tr', 15)),
    p0: { b: 0, c: 0 }, live: (q, p, t) => { const T = 6.9 * sweep(t, 5, 1), k = [1, p.b, p.c], f = x => k.reduce((s, m, i) => s + m * h4(x - i), 0); k.forEach((m, i) => q.d('c' + i, m > .02 && T > i ? A4.ln(x => m * h4(x - i), i, Math.max(i + .01, T)) : 'M0 0')); q.d('za', A4.ln(f, 0, 6.9, 420)); q.d('zw', A4.ln(f, 0, Math.max(.02, T), 420)); q.dot('zd', A4.px(T), A4.py(f(T))); q.d('v', 'M' + A4.px(T).toFixed(1) + ' ' + A4.py(0) + 'V' + A4.py(f(T)).toFixed(1)); } },
    [['第 0 秒敲一下。', 'a'], ['還沒停，第 1 秒又敲一下。', '', '', { p: { b: 1 } }], ['第 2 秒再敲一下。', '', '', { p: { c: 1 } }], ['你現在聽到的，是<b>每一下還沒消失的部分，全部加起來</b>。', 'z'], ['這就是摺積。真的，就這樣。', '']]);

  /* 5 切片 */
  const a5 = { x: 65, y: 115, w: 250, h: 60, X: [0, 4], Y: [0, 1.2] }, A5 = Ax(a5), b5 = { x: 65, y: 205, w: 250, h: 80, X: [0, 4], Y: [0, 1.05] }, B5 = Ax(b5), N5 = 16;
  const s5 = V('任何輸入，都是很多下敲擊', 'SLICE THE INPUT', {
    svg: g('a', axis(a5, { xt: [[0], [2]], yl: 'x(t)' }) + '<path class="ly" d="' + A5.pl([[0, 0], [0, 1], [2, 1], [2, 0]]) + '"/>') + g('b', P('gr', 'ly', ' style="stroke-width:1"') + P('on', 'fy', ' style="fill-opacity:.75"')) + g('d', axis(b5, { yl: 'y(t)' }) + P('rs', 'lc', ' style="stroke-width:1.2;opacity:.6"') + P('sm', 'lr')) + card([['第 λ 秒那一片', 't', 15], ['大小：x(λ) dλ', 'ty', 15], ['反應：x(λ) dλ · h(t - λ)', 'tc', 15], ['全部加起來 ⇒ 積分', 'tr', 15]], { x: 350, y: 125, w: 262, k: 'c', p: 'q' }),
    p0: {}, end: 4.95, live: (q, p, t) => { const d = 2 / N5, n = Math.min(N5, Math.floor((t % 5) / 5 * (N5 + 6)) + 1); let s = ''; for (let i = 1; i < N5; i++) s += 'M' + A5.px(i * d).toFixed(1) + ' ' + A5.py(0) + 'V' + A5.py(1); q.d('gr', s); q.d('on', A5.pl([[(n - 1) * d, 0], [(n - 1) * d, 1], [n * d, 1], [n * d, 0]]) + 'Z'); let r = ''; const H = (x, i) => x < i * d ? 0 : d * e(-(x - i * d)); for (let i = 0; i < n; i++) r += B5.ln(x => H(x, i), i * d, 3.95, 50); q.d('rs', r); q.d('sm', B5.ln(x => { let z = 0; for (let i = 0; i < n; i++) z += H(x, i); return z; }, 0, 3.95, 200)); } },
    [['方波不是一下一下敲的，怎麼辦？', 'a'], ['切成很多小片，每一片當作<b>輕輕敲一下</b>。', 'b'], ['第 λ 秒那片，力道是 x(λ)dλ。', 'c q1 q2'], ['它的反應晚 λ 秒才開始，所以是 h(t − λ)。看下面的青線。', 'd q3'], ['全部加起來（紅線），就是積分。', 'q4']]);

  /* 6 公式 */
  const a6 = { x: 90, y: 178, w: 400, h: 85, X: [0, 5], Y: [0, 1.25] }, A6 = Ax(a6);
  const s6 = V('摺積的公式', 'THE CONVOLUTION INTEGRAL', {
    svg: box(120, 104, 400, 46, 'y(t) = ∫₀^{t} x(λ) h(t - λ) dλ', 'a', 'r', 19) + g('a', axis(a6, { xl: 'λ' }) + P('m', 'fr', ' style="fill-opacity:.45"') + P('x', 'ly') + P('h', 'lc') + P('hv', 'lc')) + g('b', dot('l', 'dy', 5) + num('ll', 0, 283, 'ty', 14)) + g('c', num('tt', 0, 283, 'tc', 14)) + tx(560, 205, '紅色面積', 'tr', 14, 'a') + tx(560, 225, '= y(t)', 'tr', 15, 'a'),
    p0: {}, live: (q, p, t, j) => { const T = .4 + 2.4 * sweep(t, 5, .8); conv(q, A6, T, 2); const l = Math.min(T, 2) * (.5 + .5 * sin(t * 1.6)); q.dot('l', A6.px(l), A6.py(0)); const L = q.m.ll, K = q.m.tt; if (L) L.setAttribute('x', A6.px(l).toFixed(1)); if (K) K.setAttribute('x', (A6.px(T) + (j > 1 ? Math.max(0, 40 - A6.px(T) + A6.px(l)) : 0)).toFixed(1)); q.txt('ll', 'λ'); q.txt('tt', 't＝現在'); } },
    [['寫成一條，就是課本的公式。', 'a'], ['<b>λ</b> 是「那一下是什麼時候敲的」，從頭掃到尾。', 'b'], ['<b>t</b> 是「我現在站在幾點聽」，積分時當常數。', 'c'], ['還沒敲的不會有聲音，所以只要積到 t。這叫<b>因果</b>。', '']]);

  /* 7 */
  const a7 = { x: 60, y: 118, w: 210, h: 62, X: [-1, 4], Y: [0, 1.3] }, A7 = Ax(a7), b7 = { x: 102, y: 212, w: 168, h: 70, X: [0, 4], Y: [0, 4.2] }, B7 = Ax(b7);
  const s7 = V('在 s 域，它就是相乘', 'MULTIPLICATION IN s', {
    svg: g('a', axis(a7, { xl: 'λ' }) + P('x', 'lc') + P('m', 'fr', ' style="fill-opacity:.45"') + P('w', 'ly') + tx(80, 114, 'u * u', 't', 15) + axis(b7, { yl: 'y(t)' }) + run('y', 'r')) + box(330, 112, 270, 52, 'x(t) * h(t)　⇔　X(s)·H(s)', 'b', 'r', 17) + card([['u * u ⇒ (1/s)(1/s) = 1/s^2 ⇒ t', 't', 15], ['F_1F_2 翻回來是摺積', 'tr', 15], ['不是 f_1 × f_2', 'tr', 15]], { x: 330, y: 180, w: 270, k: 'c', p: 'q', lh: 34 }),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 3, .8), T = 3.9 * u; q.d('x', 'M' + A7.px(-1) + ' ' + A7.py(0) + 'H' + A7.px(0) + 'V' + A7.py(1) + 'H' + A7.px(3.95)); q.d('w', 'M' + A7.px(-1) + ' ' + A7.py(1.12) + 'H' + A7.px(T).toFixed(1) + 'V' + A7.py(0)); q.d('m', T > .02 ? A7.ar(() => 1, 0, T, 2) : 'M0 0'); go(q, 'y', B7, x => x, 3.9, u); } },
    [['兩個步階摺起來：重疊越來越多，答案是一條斜坡。', 'a'], ['在 s 域就是<b>相乘</b>。這是它最值錢的地方。', 'b'], ['1/s 乘 1/s = 1/s<sup>2</sup>，就是 t。跟左邊一樣。', 'c q1'], ['反過來也要小心：兩個分式相乘，翻回來是<b>摺積</b>。', 'q2 q3']]);

  /* 8 */
  const a8 = { x: 65, y: 130, w: 260, h: 140, X: [0, 6], Y: [0, 2.2] }, A8 = Ax(a8), x8 = u => u < 0 || u > 2 ? 0 : u < 1 ? 1.6 * u : 1.6 * (2 - u), i8 = u => u < 0 ? 0 : u < 1 ? .8 * u * u : u < 2 ? 1.6 - .8 * (2 - u) * (2 - u) : 1.6;
  const s8 = V('兩個好用的特例', 'TWO SPECIAL CASES', {
    svg: g('a', axis(a8, { xt: [[1], [2], [3], [4], [5]] }) + P('x0', 'ly thin') + P('fl', 'fy') + '<g data-l="s1">' + P('xs', 'ly') + arr('d', 'c', 3) + '</g><g data-l="s2">' + run('i', 'r') + '</g>') + num('l', 195, 309, 't', 13.5) + card([['x(t) * δ(t) = x(t)', 't', 16], ['x(t) * δ(t - 3) = x(t - 3)', 't', 16], ['x(t) * u(t) = 從 0 積到 t', 'tr', 16], ['x * h = h * x（可以換）', 't', 15]], { x: 355, y: 125, w: 255, p: 'q', lh: 38 }),
    p0: { a: 0, m: 0 }, k: 2.2, live: (q, p, t) => { q.d('x0', A8.ln(x8, 0, 2)); q.d('xs', A8.ln(x => x8(x - p.a), p.a, p.a + 2)); q.arr('d', A8.px(p.a), A8.py(0), A8.px(p.a), A8.py(1 + .06 * sin(t * 4))); q.op('s1', 1 - p.m); q.op('s2', p.m); const u = sweep(t, 2.8, .8); go(q, 'i', A8, i8, 5.9, u); q.d('fl', p.m > .5 ? A8.ar(x8, 0, Math.min(2, 5.9 * u)) : 'M0 0'); q.txt('l', p.m > .5 ? '黃色面積一路累積＝紅線' : p.a > .1 ? '青色 δ 在哪，波就搬到哪' : '青色是 δ'); } },
    [['跟 δ 摺積：<b>原封不動</b>。', 'a cc q1'], ['跟晚 3 秒的 δ：整個<b>晚 3 秒</b>。', 'q2', '', { p: { a: 3 } }], ['跟步階摺積：<b>就是積分</b>（因為乘 1/s）。', 'q3', '', { p: { a: 0, m: 1 } }], ['順序可以換，所以挑簡單的那個動手。', 'q4']]);

  /* 9 */
  const s9 = V('先整理一下', 'SUMMARY SO FAR', {
    svg: flow('u', [[210, 200], [285, 200], [285, 147], [330, 147]], 5, 'c') + flow('d', [[210, 200], [285, 200], [285, 247], [330, 247]], 5, 'y') + g('a', '<rect class="card" x="45" y="168" width="165" height="64" rx="12" filter="url(#st-sh)"/>' + tx(127, 195, '摺積', 't', 17) + tx(127, 218, '每一片的反應加起來', 'tm', 13)) + box(335, 120, 265, 54, '給公式 ⇒ 去 s 域相乘', 'b', 'c', 17) + box(335, 220, 265, 54, '給圖形 ⇒ 圖解四動作', 'c', 'y', 17) + tx(467, 300, '翻面 → 平移 → 相乘 → 算面積', 'tr', 15, 'd'),
    p0: {}, live: (q, p, t, j) => { q.flow('u', t * 45); q.flow('d', t * 45); q.op('u', j > 0 ? 1 : 0); q.op('d', j > 1 ? 1 : 0); } },
    [['觀念就是「加起來」。', 'a'], ['題目給公式，去 s 域乘一乘最快。', 'b'], ['題目給<b>圖形</b>，就用圖解。', 'c'], ['四個動作，接下來一個一個看。', 'd']]);

  /* 10 翻面 */
  const s10 = V('動作一：翻面', 'FOLDING', {
    svg: g('a', '<path class="ln" style="stroke-width:1.4" d="M120 260 H530 M320 268 V118"/>' + tx(536, 278, 'λ', 'tm', 13) + tx(320, 286, '0', 'ts', 12) + '<path class="ly thin" d="M320 260 L440 150 V260"/>' + P('fl', 'fy', ' style="fill-opacity:.4"') + P('tr', 'ly') + num('l', 0, 138, 'ty', 16)) + g('b', P('ax', 'li dl') + tx(320, 303, '像翻書一樣，左右相反', 't', 14)),
    p0: { u: 0 }, k: 1.8, live: (q, p, t, j) => { const c = cos(Math.PI * p.u), x = 320 + 120 * c, d = 'M320 260L' + x.toFixed(1) + ' ' + (150 - 14 * sin(Math.PI * p.u)).toFixed(1) + 'V260Z'; q.d('fl', d); q.d('tr', d); q.d('ax', 'M320 262V112'); q.m.l.setAttribute('x', x.toFixed(1)); q.txt('l', c > 0 ? 'h(λ)' : 'h(−λ)'); if (j > 1) q.op('fl', .7 + .3 * sin(t * 3)); } },
    [['拿一張圖，', 'a'], ['對著中間那條線<b>左右翻面</b>。', 'b', '', { p: { u: 1 } }], ['為什麼要翻？因為<b>最早敲的那一下，到現在已經響最久</b>。', '']]);

  /* 11 推 */
  const s11 = V('動作二：推過去', 'DISPLACEMENT', {
    svg: g('a', slideSvg(false) + tx(A.px(2.45), 180, 'x_2 不動', 'tc', 13) + num('wl', 0, 108, 'ty', 13)) + g('c', P('ar', 'ly') + tx(300, 262, '黃框往右推，右邊緣就是 t', 'ty', 15) + num('t', 565, 145, 't', 17)),
    p0: { T: 0, z: 0 }, k: 1.6, end: 4.19, live: (q, p, t) => { const T = p.T + p.z * (.35 * sin(t * 1.5)); slide(q, T); q.m.wl.setAttribute('x', Math.max(140, A.px(T - .5)).toFixed(1)); q.txt('wl', 'x₁'); const X = A.px(T); q.d('ar', 'M' + (X - 30).toFixed(1) + ' 222H' + (X + 10).toFixed(1) + 'm-8 -6l8 6l-8 6'); } },
    [['x<sub>2</sub> 放著不動。翻好的 x<sub>1</sub> 從左邊準備。', 'a'], ['讓 t 慢慢變大，黃框就<b>往右推</b>。', 'c', '', { p: { T: 1.5 } }], ['一直推，像推一扇窗戶過去。', '', '', { p: { T: 2.6 } }], ['推到哪裡，就停下來看：<b>跟 x<sub>2</sub> 重疊了多少？</b>', '', '', { p: { z: 1 } }]]);

  /* 12～15 四段 */
  const seg = (title, en, lo, hi, p0, steps, f) => V(title, en, { svg: g('a', slideSvg(true) + lab) + (f ? tx(560, 262, f, 'tr', 15, 'f') : ''), p0: Object.assign({ z: 0 }, p0), k: 2, live: (q, p, t) => { const u = sweep(t, 2.6, .6); slide(q, mix(p.T, mix(lo, hi, u), p.z)); } }, steps);
  const s12 = seg('t 小於 1：還沒碰到', 'NO OVERLAP', 0, 1, { T: 0 }, [['動作三、四：相乘、算面積。先看 t = 0.6。', 'a', '', { p: { T: .6 } }], ['沒有重疊，乘起來是 0，<b>y = 0</b>。', 'f', '', { p: { z: 1 } }]], 'y = 0');
  const s13 = seg('t 在 1 到 2：慢慢進來', 'ENTERING', 1, 2, { T: 1 }, [['t = 1.3，進來 0.3。紅色面積 = 2 × 1 × 0.3。', 'a', '', { p: { T: 1.3 } }], ['t = 1.7，進來 0.7，面積變大。', '', '', { p: { T: 1.7 } }], ['重疊從 1 到 t，所以 <b>y = 2(t − 1)</b>，一條往上的斜線。', 'f', '', { p: { z: 1 } }]], 'y = 2(t - 1)');
  const s14 = seg('t 在 2 到 3：整個在裡面', 'FULLY INSIDE', 2, 3, { T: 2 }, [['黃框整個進去了。', 'a', '', { p: { T: 2.2 } }], ['再推，重疊寬度還是 1，面積不變。', '', '', { p: { T: 2.8 } }], ['<b>y = 2</b>，平的。', 'f', '', { p: { z: 1 } }]], 'y = 2');
  const s15 = seg('t 在 3 到 4：慢慢離開', 'LEAVING', 3, 4, { T: 3 }, [['右邊超出去了，重疊剩 t − 1 到 3。', 'a', '', { p: { T: 3.4 } }], ['越推越少。', '', '', { p: { T: 3.9 } }], ['<b>y = 2(4 − t)</b>，往下的斜線。', 'f', '', { p: { z: 1 } }]], 'y = 2(4 - t)');

  /* 16 */
  const s16 = V('恍然大悟：梯形是推出來的', 'THE PUZZLE SOLVED', {
    svg: g('a', slideSvg(true) + lab) + g('b', tx(B.px(1.3), 244, '進來', 'tr', 13, null, 'end') + tx(B.px(2.5), 262, '在裡面', 'tr', 13) + tx(B.px(3.7), 244, '離開', 'tr', 13, null, 'start')) + g('c', tx(565, 236, '總寬度', 't', 14) + tx(565, 258, '1 + 2 = 3 秒', 'tr', 15)),
    p0: {}, live: (q, p, t) => slide(q, 4.7 * sweep(t, 6, .8)) },
    [['從頭推到尾一次。底下就是謎題的梯形。', 'a'], ['進來、在裡面、離開，剛好三段。', 'b'], ['檢查：總寬度 = 兩個<b>寬度相加</b>。兩個一樣寬，就變三角形。', 'c']]);

  /* 17 RL */
  const a17 = { x: 70, y: 112, w: 330, h: 72, X: [0, 5], Y: [0, 1.25] }, A17 = Ax(a17), b17 = { x: 70, y: 214, w: 330, h: 72, X: [0, 5], Y: [0, 1.05] }, B17 = Ax(b17), y17 = x => x < 2 ? 1 - e(-x) : (e(2) - 1) * e(-x);
  const s17 = V('換成電路：RL 吃一個方波', 'A REAL CIRCUIT', {
    svg: g('a', axis(a17, { xt: [[2], [4]], xl: 'λ' }) + P('m', 'fr', ' style="fill-opacity:.45"') + P('x', 'ly') + P('h', 'lc') + P('hv', 'lc') + axis(b17, { xt: [], yl: 'i(t)' }) + run('y', 'r')) + tx(520, 135, '黃：2 秒的方波', 'ty', 14.5, 'a') + tx(520, 162, '青：h(t) = e^{-t}', 'tc', 14.5, 'a') + g('b', tx(520, 212, '充電', 't', 15) + tx(520, 234, '1 - e^{-t}', 'tr', 16)) + g('c', tx(520, 266, '放電', 't', 15) + tx(520, 288, '(e^2 - 1)e^{-t}', 'tr', 16)),
    p0: { a: 0, b: 1 }, k: 9, live: (q, p, t) => { const T = mix(p.a * 4.9, p.b * 4.9, sweep(t, 3.4, .8)); conv(q, A17, T, 2); go(q, 'y', B17, y17, 4.9, T / 4.9); } },
    [['Example 15.14：電流源給 2 秒的方波，系統是 h(t) = e<sup>−t</sup>。', 'a'], ['前 2 秒，重疊面積一直變大：<b>充電</b>。', 'b', '', { p: { b: .408 } }], ['方波結束後，面積變小：<b>放電</b>。跟 CH7 算的一模一樣！', 'c', '', { p: { a: .408, b: 1 } }]]);

  /* 18 */
  const a18 = { x: 50, y: 118, w: 235, h: 60, X: [-1.5, 4.8], Y: [0, 2.3] }, A18 = Ax(a18), b18 = { x: 106, y: 205, w: 179, h: 56, X: [0, 4.8], Y: [0, 2.3] }, B18 = Ax(b18);
  const s18 = V('摺積，三句話', 'RECAP', {
    svg: g('a', axis(a18, { xl: ' ' }) + '<path class="lc" d="' + A18.pl(X2) + '"/>' + P('ov', 'fr', ' style="fill-opacity:.5"') + P('w', 'ly') + axis(b18, {}) + run('y', 'r')) + card([['每一片的反應，全部加起來', 't', 15], ['翻面、平移、相乘、算面積', 't', 15], ['s 域：直接相乘', 'tr', 16], ['分段點：邊緣碰到轉折時', 't', 15]], { x: 325, y: 108, w: 285, p: 'q' }),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 4.5, .8), T = 4.7 * u, a = Math.max(1, T - 1), b = Math.min(3, T); q.d('w', A18.pl([[T - 1, 0], [T - 1, 2], [T, 2], [T, 0]])); q.d('ov', b > a ? A18.pl([[a, 0], [a, 2], [b, 2], [b, 0]]) + 'Z' : 'M0 0'); go(q, 'y', B18, yv, 4.7, u); } },
    [['觀念：加起來。', 'a cc q1'], ['作法：推窗戶，或去 s 域相乘。', 'q2 q3 q4'], ['下一頁：解方程。', '']]);

  W.mount('#story', { id: 'ch15p3', title: '摺積', after: '#conv', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18] });
})();
