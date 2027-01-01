/* 電路學 CH15 PART 2 故事（15.4 反轉換）—— 會動版（做法見 .claude/skills/live-story）
   謎題（Example 15.9）：F(s) = (s² + 12)/[s(s + 2)(s + 3)]，轉換表查不到，怎麼變回 2 - 8e^{-2t} + 7e^{-3t}？ → 拆成三個小分式，用蓋住法。
   顏色：黃＝時域訊號、青＝還沒確定／拿來乘的、紅＝極點、算出來的係數 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W) return;
  const { V, Ax, P, dot, arr, num, drag, fx, sj, g, tx, arrow, box, card, frac, axis, sweep, mix, clamp, ease, plane, pole } = W;
  const e = Math.exp, cos = Math.cos, sin = Math.sin;
  const f9 = t => 2 - 8 * e(-2 * t) + 7 * e(-3 * t);
  /* 一條線：淡底線＋粗線跑過去＋點 */
  const run = (n, c) => P(n + 'a', 'l' + c + ' thin') + P(n + 'w', 'l' + c) + dot(n + 'd', 'd' + c, 4.5);
  const go = (q, n, A, f, T, u) => { const z = Math.max(.02, T * u); q.d(n + 'a', A.ln(f, 0, T)); q.d(n + 'w', A.ln(f, 0, z)); q.dot(n + 'd', A.px(z), A.py(clamp(f(z), A.o.Y[0], A.o.Y[1]))); };

  /* 1 */
  const a1 = { x: 70, y: 195, w: 250, h: 92, X: [0, 3], Y: [0, 2.2] }, A1 = Ax(a1), rows = ['1/s', '1/(s + a)', 'ω/(s^2 + ω^2)', 's/(s^2 + ω^2)'];
  const s1 = V('表上查不到的分式', 'THE PUZZLE', {
    svg: g('a', tx(100, 137, 'F(s) =', 't', 17) + frac(235, 131, 's^2 + 12', 's(s + 2)(s + 3)', 'tr', 17)) +
      g('b', '<rect class="card" x="400" y="112" width="190" height="182" rx="12" filter="url(#st-sh)"/>' + tx(495, 134, '轉換表', 'ts', 13) + '<rect data-l="sc" class="fc" x="410" y="142" width="170" height="30" rx="8"/>' + rows.map((r, i) => tx(480, 163 + i * 34, r, 't', 15)).join('') + rows.map((r, i) => '<g data-l="x' + i + '">' + tx(566, 163 + i * 34, '✗', 'tr', 15) + '</g>').join('')) +
      g('c', axis(a1, { xt: [[1], [2], [3]], yt: [[2]] }) + run('f', 'y') + tx(215, 258, '2 - 8e^{-2t} + 7e^{-3t}', 'ty', 15)),
    p0: {}, end: 3.9, live: (q, p, t) => { const i = Math.floor(t / .8) % 5, k = Math.min(3, i); q.tr('sc', 'translate(0,' + (34 * k) + ')'); [0, 1, 2, 3].forEach(n => q.op('x' + n, n < i || i === 4 ? 1 : 0)); go(q, 'f', A1, f9, 2.95, sweep(t, 2.6, 1)); } },
    [['課本 Example 15.9。算完 s 域，剩這個分式。', 'a'], ['要翻回時域，一條一條對，<b>表上沒有它</b>。', 'b'], ['答案卻長這麼整齊。2、−8、7 是怎麼來的？', 'c']]);

  /* 2 */
  const c2 = i => ({ x: 48 + i * 150, y: 175, w: 95, h: 72, X: [0, 4], Y: [-1.1, 1.25] }), C2 = [0, 1, 2, 3].map(i => Ax(c2(i))), F2 = [() => 1, x => e(-.9 * x), x => sin(3 * x), x => cos(3 * x)];
  const s2 = V('先複習：表倒過來查', 'RECAP: THE TABLE', {
    svg: [0, 1, 2, 3].map(i => g('c' + i, frac(95 + i * 150, 122, ['1', '1', 'ω', 's'][i], ['s', 's + a', 's^2 + ω^2', 's^2 + ω^2'][i], 'tr', 15) + arrow(95 + i * 150, 146, 95 + i * 150, 164, null) + axis(c2(i), { xl: ' ' }) + run('f' + i, 'y') + tx(95 + i * 150, 272, ['1', 'e^{-at}', 'sin ωt', 'cos ωt'][i], 'ty', 15))).join('') + tx(320, 303, '表上都是「小分式」', 't', 15, 'z'),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 2.6, .8); F2.forEach((f, i) => go(q, 'f' + i, C2[i], f, 3.9, u)); } },
    [['上一頁的表，倒過來就是反轉換。1/s 變回 1。', 'c0'], ['1/(s + a) 變回指數。', 'c1'], ['弦波也一樣。', 'c2 c3'], ['但你發現了嗎？表上都是<b>小分式</b>。', 'z']]);

  /* 3 樂高：一條 5/6 拆成 1/2 + 1/3 */
  const s3 = V('比喻：把大樂高拆回小塊', 'ANALOGY', {
    svg: g('a', ['c', 'y', 'r'].map((c, i) => '<g data-l="b' + i + '"><rect class="f' + c + '" style="fill-opacity:.55" x="' + (250 + i * 48) + '" y="135" width="46" height="52" rx="6"/><circle class="d' + c + '" cx="' + (273 + i * 48) + '" cy="131" r="8"/></g>').join('')) + g('b', [0, 1, 2].map(i => tx(143 + i * 177, 212, '查得到 ✓', 'tm', 13)).join('')) +
      g('c', '<g data-l="h1"><rect class="fy" style="fill-opacity:.5" x="195" y="240" width="150" height="26" rx="5"/>' + tx(270, 258, '1/2', 't', 14) + '</g><g data-l="h2"><rect class="fc" style="fill-opacity:.5" x="345" y="240" width="100" height="26" rx="5"/>' + tx(395, 258, '1/3', 't', 14) + '</g>' + tx(320, 294, '5/6 = 1/2 + 1/3，國小就拆過了', 't', 15)),
    p0: { u: 0 }, k: 2.4, live: (q, p, t, j) => { const w = 2.5 * sin(t * 2.4); [0, 1, 2].forEach(i => q.tr('b' + i, 'translate(' + ((i - 1) * 129 * p.u).toFixed(1) + ',' + (w * (i % 2 ? -1 : 1) * p.u).toFixed(1) + ')')); const h = j > 1 ? (1 - cos(t * 1.8)) * 14 : 0; q.tr('h1', 'translate(' + (-h).toFixed(1) + ',0)'); q.tr('h2', 'translate(' + h.toFixed(1) + ',0)'); } },
    [['一塊認不出來的大樂高。', 'a'], ['拆成幾塊認得的小塊，每一塊都查得到。', 'b', '', { p: { u: 1 } }], ['分數也能拆：5/6 = 1/2 + 1/3。這招叫<b>部分分式</b>。', 'c']]);

  /* 4 */
  const a4 = { x: 55, y: 122, w: 205, h: 118, X: [-4, 1], Y: [-2, 2] }, A4 = Ax(a4), c4 = i => ({ x: 340, y: 116 + i * 50, w: 150, h: 34, X: [0, 3], Y: [0, 1.15] }), C4 = [0, 1, 2].map(i => Ax(c4(i))), P4 = [0, -2, -3];
  const s4 = V('拆成幾塊？看分母', 'ONE TERM PER POLE', {
    svg: g('a', plane(a4, A4) + [0, 1, 2].map(i => pole('p' + i)).join('') + ['0', '−2', '−3'].map((s, i) => tx(A4.px(P4[i]) + (i ? 0 : 13), 204, s, 'tr', 13)).join('')) + g('b', [0, 1, 2].map(i => axis(c4(i), { xl: ' ' }) + run('f' + i, 'y') + tx(510, 142 + i * 50, ['A', 'Be^{-2t}', 'Ce^{-3t}'][i], 'ty', 15, null, 'start') + P('ln' + i, 'li dl')).join('')) + g('c', tx(320, 296, 'F(s) = A/s + B/(s + 2) + C/(s + 3)', 'tr', 17)),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 2.4, .8); [0, 1, 2].forEach(i => { q.pole('p' + i, A4.px(P4[i]), A4.py(0)); go(q, 'f' + i, C4[i], x => e(P4[i] * x), 2.95, u); q.d('ln' + i, 'M' + A4.px(P4[i]) + ' ' + (A4.py(0) - 10) + 'L' + A4.px(P4[i]) + ' ' + (125 + i * 8) + 'H300L332 ' + (133 + i * 50)); }); } },
    [['讓分母變 0 的數，就是極點。這裡有 0、−2、−3 三個。', 'a'], ['一個極點，<b>管一條波</b>。', 'b'], ['所以拆三塊，上面先放 A、B、C。', 'c'], ['長相都知道了，現在只差 <b>A、B、C 是多少</b>。', '']]);

  /* 5 蓋住法求 A */
  const a5 = { x: 350, y: 125, w: 230, h: 145, X: [-.5, 3], Y: [0, 3.6] }, A5 = Ax(a5), g5 = s => (s * s + 12) / ((s + 2) * (s + 3));
  const s5 = V('蓋住法：先求 A', 'THE COVER-UP METHOD', {
    svg: g('a', tx(170, 142, 's^2 + 12', 'tr', 19) + '<path class="lr" style="stroke-width:1.6" d="M85 153 H258"/>' + tx(105, 178, 's', 'tr', 19) + tx(160, 178, '(s + 2)', 'tr', 19) + tx(224, 178, '(s + 3)', 'tr', 19)) + g('b', '<g data-l="fg"><rect class="ink" x="92" y="158" width="26" height="62" rx="12" opacity=".88"/><rect class="card" x="97" y="162" width="16" height="13" rx="6" opacity=".85"/></g>') +
      g('c', axis(a5, { xt: [[0], [1], [2], [3]], yt: [[2]], xl: 's', yl: '剩下的' }) + P('w', 'lc') + P('v', 'li dl') + dot('d', 'dr', 6) + num('s', 190, 252, 'tc', 17)) + num('F', 190, 282, 'tr', 17),
    p0: { s: 2.6, c: 0 }, k: 2, live: (q, p, t, j) => { q.tr('fg', 'translate(0,' + ((1 - p.c) * 34 + 1.5 * sin(t * 3)).toFixed(1) + ')'); q.op('fg', p.c * 1.6); const v = g5(p.s), x = A5.px(p.s), y = A5.py(v); q.d('w', A5.ln(g5, -.5, 2.95)); q.dot('d', x, y); q.d('v', 'M' + x.toFixed(1) + ' ' + A5.py(0) + 'V' + y.toFixed(1) + 'H' + A5.px(0)); q.txt('s', 's = ' + fx(p.s)); q.txt('F', j > 1 ? '剩下的 = ' + fx(v, 2) : ''); } },
    [['想求 A？A 在 1/s 上面。', 'a'], ['用手指把分母的 <b>s 蓋住</b>。', 'b', '', { p: { c: 1 } }], ['剩下的部分，是一條隨 s 變的曲線。', 'c'], ['讓 s 滑到「讓它變 0 的數」：s = 0。', '', '', { p: { s: 0 } }], ['停在 12 ÷ 6 = <b>2</b>。A = 2，第一個數字出來了！', '']]);

  /* 6 */
  const a6 = { x: 75, y: 130, w: 200, h: 130, X: [-2.8, 0], Y: [-16, 0] }, A6 = Ax(a6), b6 = { x: 385, y: 130, w: 200, h: 130, X: [-5, -2], Y: [0, 16] }, B6 = Ax(b6), gB = s => (s * s + 12) / (s * (s + 3)), gC = s => (s * s + 12) / (s * (s + 2));
  const s6 = V('同一招，再用兩次', 'B AND C', {
    svg: g('a', axis(a6, { xl: ' ', yt: [[-8, '−8']] }) + P('w', 'lc') + P('v', 'li dl') + dot('d', 'dr', 6) + tx(170, 116, 'B：蓋住 (s + 2)', 't', 15)) + num('sb', 175, 290, 'tr', 15) + g('b', axis(b6, { xl: ' ', yt: [[7]] }) + P('w2', 'lc') + P('v2', 'li dl') + dot('d2', 'dr', 6) + tx(485, 116, 'C：蓋住 (s + 3)', 't', 15)) + num('sc', 485, 290, 'tr', 15),
    p0: { b: -.8, c: -4.7 }, k: 2, live: (q, p, t, j) => { q.d('w', A6.ln(gB, -2.75, -.25, 200)); q.d('w2', B6.ln(gC, -5, -2.3, 200)); [['d', 'v', A6, p.b, gB, 'sb', 0], ['d2', 'v2', B6, p.c, gC, 'sc', 2]].forEach(a => { const [d, v, A, s, f, n, k] = a, x = A.px(s), y = A.py(clamp(f(s), A.o.Y[0], A.o.Y[1])); q.dot(d, x, y); q.d(v, 'M' + x.toFixed(1) + ' ' + A.py(0) + 'V' + y.toFixed(1) + 'H' + A.px(A.o.X[n === 'sb' ? 1 : 0])); q.txt(n, j >= k ? 's = ' + fx(s) + '，剩下 ' + fx(f(s)) : ''); }); } },
    [['B 的位置是 (s + 2)。蓋住它，剩下的又是一條曲線。', 'a'], ['滑到 s = −2，停在 <b>−8</b>。', '', '', { p: { b: -2 } }], ['C 蓋住 (s + 3)。', 'b'], ['滑到 s = −3，停在 <b>7</b>。', '', '', { p: { c: -3 } }], ['記法：<b>蓋誰，就代讓誰變 0 的數</b>。', '']]);

  /* 7 */
  const a7 = { x: 70, y: 118, w: 280, h: 170, X: [0, 3], Y: [-8.5, 7.5] }, A7 = Ax(a7);
  const s7 = V('恍然大悟', 'THE PUZZLE SOLVED', {
    svg: g('a', axis(a7, { xt: [[1], [2], [3]], yt: [[2], [7], [-8, '−8']] }) + P('c1', 'li dl')) + g('b', P('c2', 'li dl')) + g('c', P('c3', 'li dl')) + g('a', run('f', 'y')) + card([['2 - 8e^{-2t} + 7e^{-3t}', 'ty', 16], ['檢查 t = 0：', 't', 14], ['2 - 8 + 7 = 1 ✓', 'tr', 15]], { x: 385, y: 140, w: 225, k: 'd', p: 'q' }),
    p0: { b: 0, c: 0 }, live: (q, p, t) => { q.d('c1', A7.ln(() => 2, 0, 2.95)); q.d('c2', A7.ln(x => -8 * p.b * e(-2 * x), 0, 2.95)); q.d('c3', A7.ln(x => 7 * p.c * e(-3 * x), 0, 2.95)); go(q, 'f', A7, x => 2 - 8 * p.b * e(-2 * x) + 7 * p.c * e(-3 * x), 2.95, sweep(t, 2.6, 1)); } },
    [['三塊疊起來看。第一塊，固定是 2。', 'a'], ['加上 −8e<sup>−2t</sup>：開頭整個被拉下去。', 'b', '', { p: { b: 1 } }], ['再加 7e<sup>−3t</sup>：開頭又被拉回來。這就是 f(t)。', 'c d q1', '', { p: { c: 1 } }], ['代 t = 0 檢查：1，跟<b>初值定理</b>算的一樣。', 'q2 q3']]);

  /* 8 */
  const s8 = V('為什麼蓋住就對？', 'WHY IT WORKS', {
    svg: g('a', '<path class="ln" d="M60 205 H300" style="stroke-width:1.4"/>' + P('b1', 'fr', ' style="fill-opacity:.6"') + P('b2', 'fc', ' style="fill-opacity:.6"') + P('b3', 'fc', ' style="fill-opacity:.6"') + tx(100, 292, 'A', 'tr', 15) + tx(180, 292, 's·B/(s + 2)', 'tc', 13) + tx(262, 292, 's·C/(s + 3)', 'tc', 13) + num('s', 180, 118, 't', 17)) + card(['F = A/s + B/(s + 2) + C/(s + 3)', '兩邊同乘 s：', ['sF = A + s·[ 其他兩塊 ]', 't', 15], ['s = 0：只剩 A', 'tr', 16]], { x: 330, y: 130, w: 285, p: 'q' }),
    p0: { s: 1.6 }, k: 1.6, live: (q, p, t) => { const s = p.s + (p.s > .3 ? .25 * sin(t * 2) : 0), v = [2, -8 * s / (s + 2), 7 * s / (s + 3)]; v.forEach((y, i) => { const x = 82 + i * 80, Y = 205 - y * 17; q.d('b' + (i + 1), 'M' + x + ' 205H' + (x + 38) + 'V' + Y.toFixed(1) + 'H' + x + 'Z'); }); q.txt('s', 's = ' + fx(s, 1)); } },
    [['不是魔術。這是拆開的樣子。', 'cc q1'], ['兩邊同乘 s，A 的分母就不見了，其他兩塊前面多一個 s。', 'a q2 q3'], ['讓 s 變 0，其他兩塊都被乘到 0，<b>只剩 A</b>。', 'q4', '', { p: { s: 0 } }], ['「蓋住」就是乘掉的意思。這個 A 正式名稱叫<b>留數</b>。', '']]);

  /* 9 */
  const a9 = { x: 75, y: 125, w: 240, h: 150, X: [0, 40], Y: [0, 3.5] }, A9 = Ax(a9), g9 = s => 3 - 11 / (s + 4);
  const s9 = V('分子太大：先除', 'LONG DIVISION FIRST', {
    svg: g('a', axis(a9, { xt: [[20], [40]], yt: [[3]], xl: 's', yl: '(3s + 1)/(s + 4)' }) + run('f', 'r')) + g('b', P('l3', 'li dl') + P('gap', 'lc') + num('gp', 235, 240, 'tc', 14)) + card([['3s + 1 = 3(s + 4) - 11', 't', 15.5], ['= 3 - 11/(s + 4)', 'tr', 17], ['⇒ 3δ(t) - 11e^{-4t}', 'ty', 16.5]], { x: 350, y: 140, w: 260, lh: 40, p: 'q', title: 'Problem 15.27(b)' }),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 3.4, .9), s = 39.5 * u; go(q, 'f', A9, g9, 39.5, u); q.d('l3', A9.ln(() => 3, 0, 39.5, 2)); q.d('gap', 'M' + A9.px(s).toFixed(1) + ' ' + A9.py(3) + 'V' + A9.py(g9(s)).toFixed(1)); q.txt('gp', '還差 ' + fx(11 / (s + 4), 1)); } },
    [['有一種要小心：上下都是一次。s 再大，它也不會變 0。', 'a'], ['它會停在 3。這個 3 是「<b>整數部分</b>」，要先拿出來。', 'b'], ['像 7/3 先寫成 2 又 1/3，這裡也先除。', 'cc q1'], ['剩下的 −11/(s + 4) 就正常了。', 'q2'], ['單獨的 3 變回 <b>3δ(t)</b>，因為 δ ⇔ 1。', 'q3']]);

  /* 10 */
  const a10 = { x: 60, y: 135, w: 330, h: 130, X: [0, 9.4], Y: [0, 1.25] }, A10 = Ax(a10);
  const s10 = V('有 e 的 −as 次方：最後再延遲', 'DELAYED TRANSFORMS', {
    svg: g('b', axis(a10, { xt: [[0], [2], [4], [6], [8]], yt: [[1]] }) + P('f', 'ly') + P('ar', 'fy') + num('l', 0, 0, 'ty', 14)) + g('a', '<g data-l="ex">' + tx(450, 135, 'e^{-6s} ·', 'tc', 19) + '</g>' + frac(525, 129, '1', 's + 2', 'tr', 17)) + tx(500, 195, 'e^{-2t}', 'ty', 18, 'c') + tx(500, 235, 't　→　t - 6', 't', 16, 'd') + tx(500, 275, 'e^{-2(t - 6)}u(t - 6)', 'ty', 17, 'f'),
    p0: { a: 0 }, k: 1.8, live: (q, p, t, j) => { const F = x => x < p.a ? 0 : e(-2 * (x - p.a)), X = A10.px(p.a), d = A10.ln(x => e(-2 * (x - p.a)), p.a, 9.3); q.d('f', 'M' + A10.px(0) + ' ' + A10.py(0) + 'H' + X.toFixed(1) + d.replace('M', 'L')); q.d('ar', A10.ar(F, p.a, 9.3)); const l = q.m.l; l.setAttribute('x', X + 42); l.setAttribute('y', 150); q.txt('l', p.a > .1 ? '晚 ' + fx(p.a) + ' 秒' : ''); q.op('ex', j === 1 || j === 2 ? .25 : .75 + .25 * sin(t * 3)); } },
    [['分式前面黏著 e<sup>−6s</sup> 怎麼辦？', 'a'], ['先當作沒看到，剩下的照常轉。', 'b c'], ['最後讓它整條<b>晚 6 秒</b>。', '', '', { p: { a: 6 } }], ['寫法：<b>每一個 t</b> 都換成 t − 6。', 'd'], ['u 裡面的 t 也要換，很多人漏掉。', 'f']]);

  /* 11 */
  const a11 = i => ({ x: 50 + i * 200, y: 118, w: 130, h: 72, X: [-4, 1.4], Y: [-2, 2] }), A11 = [0, 1, 2].map(i => Ax(a11(i))), b11 = i => ({ x: 55 + i * 200, y: 208, w: 125, h: 48, X: [0, 4], Y: [-.85, 1.1] }), B11 = [0, 1, 2].map(i => Ax(b11(i)));
  const s11 = V('先整理一下：極點有三種', 'THREE KINDS OF POLES', {
    svg: [0, 1, 2].map(i => g('c' + i, plane(a11(i), A11[i]) + pole('p' + i) + pole('r' + i) + '<path class="ln2" d="M' + (50 + i * 200) + ' ' + B11[i].py(0).toFixed(1) + ' h135"/>' + run('f' + i, 'y') + tx(115 + i * 200, 278, ['單極點', '重極點', '複數極點'][i], 't', 15) + tx(115 + i * 200, 300, ['一個根一塊', '每個次方一塊', '上面放 Bs + C'][i], 'tm', 13))).join(''),
    p0: { m: 0, z: 0 }, k: 2, live: (q, p, t) => { const A = A11, y0 = A[0].py(0), m = p.m, z = p.z; q.pole('p0', A[0].px(-1), y0); q.pole('r0', A[0].px(-2.4), y0); q.pole('p1', A[1].px(mix(-.8, -2, m)), y0); q.pole('r1', A[1].px(mix(-3.2, -2, m)), y0); q.pole('p2', A[2].px(mix(-.8, -1.6, Math.min(1, z * 2))), A[2].py(1.3 * clamp(z * 2 - 1, 0, 1))); q.pole('r2', A[2].px(mix(-2.6, -1.6, Math.min(1, z * 2))), A[2].py(-1.3 * clamp(z * 2 - 1, 0, 1)));
      const u = sweep(t, 2.6, .8); [x => e(-1.1 * x), x => 2.6 * x * e(-1.5 * x), x => e(-.8 * x) * cos(4.5 * x)].forEach((f, i) => go(q, 'f' + i, B11[i], f, 3.9, u)); } },
    [['分母的根都不同，剛剛學會了。', 'c0'], ['兩個根撞在一起：<b>重極點</b>。', 'c1', '', { p: { m: 1 } }], ['撞上以後往上下跑，離開橫軸：<b>複數極點</b>。', 'c2', '', { p: { z: 1 } }], ['後面這兩種，接下來一個一個看。', '']]);

  /* 12 */
  const a12 = { x: 70, y: 118, w: 250, h: 72, X: [0, 3], Y: [0, 1.15] }, A12 = Ax(a12), b12 = { x: 70, y: 215, w: 250, h: 70, X: [0, 3], Y: [0, .21] }, B12 = Ax(b12);
  const s12 = V('重極點：會多一個 t', 'REPEATED POLES', {
    svg: g('a', axis(a12, { xl: ' ', yt: [[1]] }) + P('f', 'ly') + tx(88, 126, 'e^{-2t}', 'ty', 14, null, 'start')) + g('b', P('r', 'lc') + tx(205, 128, 't', 'tc', 15) + axis(b12, { xt: [[1], [2], [3]] }) + run('m', 'r') + P('v', 'li dl') + tx(215, 232, 'te^{-2t}', 'tr', 15)) + card([['1/(s + 2)　⇔　e^{-2t}', 'ty', 16], ['1/(s + 2)^2　⇔　te^{-2t}', 'tr', 16]], { x: 355, y: 135, w: 255, k: 'c', p: 'q', lh: 40 }) + tx(482, 262, '先被 t 往上推，再被 e 壓下來', 't', 14, 'b'),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 3, .8), x = 2.95 * u; q.d('f', A12.ln(z => e(-2 * z), 0, 2.95)); q.d('r', A12.ln(z => z, 0, 1.14)); go(q, 'm', B12, z => z * e(-2 * z), 2.95, u); q.d('v', 'M' + A12.px(x).toFixed(1) + ' 112V' + B12.py(0)); } },
    [['一次方，就是單純衰減。', 'a c q1'], ['平方的，會<b>多乘一個 t</b>：先上去，再下來。', 'b q2']]);

  /* 13 */
  const a13 = { x: 65, y: 120, w: 200, h: 160, X: [0, 4], Y: [-14, 3] }, A13 = Ax(a13);
  const s13 = V('重極點：兩塊都要放', 'DO NOT FORGET ONE', {
    svg: g('a', axis(a13, { yt: [[-13, '−13']], yl: 'v(t)' }) + run('f', 'y') + num('v0', 175, 262, 'tr', 14)) + card([['V = (10s^2 + 4)/[s(s + 1)(s + 2)^2]', 't', 14.5], ['A/s + B/(s + 1) + C/(s + 2)^2 + D/(s + 2)', 't', 14], ['A = 1、B = -14、C = 22（蓋住法）', 't', 14], ['s^3 的係數：1 - 14 + D = 0', 't', 14.5], ['D = 13', 'tr', 17]], { x: 300, y: 108, w: 320, lh: 34, p: 'q', title: 'Example 15.10' }),
    p0: { d: 0 }, k: 2, live: (q, p, t) => { go(q, 'f', A13, x => 1 - 14 * e(-x) + 22 * x * e(-2 * x) + 13 * p.d * e(-2 * x), 3.95, sweep(t, 2.8, 1)); q.txt('v0', 'v(0) = ' + fx(-13 + 13 * p.d)); } },
    [['分母有 (s + 2)<sup>2</sup>。', 'cc q1'], ['平方放一塊，<b>一次也要放一塊</b>。', 'q2'], ['前三個照樣用蓋住法。', 'q3 a'], ['如果忘了 D，畫出來從 −13 開始。可是這題要從 0 開始。', ''], ['D 蓋不出來，改用比係數：左邊沒有 s<sup>3</sup>，右邊加起來要是 0。', 'q4'], ['D = 13，起點就回到 0 了。課本用微分，答案一樣。', 'q5', '', { p: { d: 1 } }]]);

  /* 14 */
  const a14 = { x: 60, y: 122, w: 190, h: 155, X: [-6, 2], Y: [-4.8, 4.8] }, A14 = Ax(a14), b14 = { x: 320, y: 122, w: 280, h: 140, X: [0, 6], Y: [-1.1, 1.1] }, B14 = Ax(b14);
  const s14 = V('複數極點：會晃的', 'COMPLEX POLES', {
    svg: g('a', plane(a14, A14) + pole('p') + pole('r') + num('s', 155, 300, 'tr', 15)) + g('b', '<path class="ln2" d="M320 192 H610"/>' + P('e1', 'li dl') + P('e2', 'li dl') + run('f', 'y') + tx(460, 290, '波形（時間放慢看）', 'ts', 12.5)),
    p0: { sg: -4, om: 3 }, live: (q, p, t) => { q.pole('p', A14.px(p.sg), A14.py(p.om)); q.pole('r', A14.px(p.sg), A14.py(-p.om)); q.txt('s', fx(p.sg) .replace('.0', '') + ' ± j' + fx(p.om).replace('.0', '')); const k = p.sg * .15; go(q, 'f', B14, x => e(k * x) * cos(p.om * 1.1 * x), 5.95, sweep(t, 3.2, .8)); q.d('e1', B14.ln(x => e(k * x), 0, 5.95)); q.d('e2', B14.ln(x => -e(k * x), 0, 5.95)); } },
    [['s<sup>2</sup> + 8s + 25 的根是 −4 ± j3，一上一下兩個。', 'a'], ['這種根對應的波形：<b>一邊晃，一邊變小</b>。', 'b'], ['往右移，消失得慢：<b>−4 管多快消失</b>。', '', '', { p: { sg: -1.4 } }], ['往中間靠，晃得慢：<b>3 管晃多快</b>。', '', '', { p: { sg: -1.4, om: 1.2 } }], ['記住這個形狀，接下來把它算出來。', '', '', { p: { sg: -4, om: 3 } }]]);

  /* 15 配方：拼正方形 */
  const s15 = V('國中的配方法回來了', 'COMPLETING THE SQUARE', {
    svg: g('a', '<rect class="fy" style="fill-opacity:.5" x="80" y="118" width="100" height="100"/>' + tx(130, 174, 's^2', 't', 18) + P('h1', 'fc', ' style="fill-opacity:.5;stroke:var(--v-c)"') + P('h2', 'fc', ' style="fill-opacity:.5;stroke:var(--v-c)"') + num('l1', 0, 0, 'tc', 14) + num('l2', 0, 0, 'tc', 14)) + g('c', '<rect class="fr" style="fill-opacity:.55" x="184" y="222" width="42" height="42"/>' + tx(205, 249, '16', 'tr', 14)) + g('d', '<rect data-l="nine" class="fr" style="fill-opacity:.55" x="262" y="222" width="32" height="32"/>' + tx(278, 243, '9', 'tr', 14)) +
      card([['s^2 + 8s + 25', 't', 16], ['8 的一半是 4', 't', 15], ['(s + 4)^2 用掉 16', 't', 15], ['還剩 25 - 16 = 9 = 3^2', 't', 15], ['(s + 4)^2 + 3^2', 'tr', 18]], { x: 350, y: 112, w: 250, lh: 34, p: 'q' }),
    p0: { u: 0 }, k: 2, live: (q, p, t) => { const u = p.u, R = (x, y, w, h) => 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h' + w.toFixed(1) + 'v' + h.toFixed(1) + 'h' + (-w).toFixed(1) + 'z', b = (1 - u) * 2 * sin(t * 2.5); q.d('h1', R(184, 118 + b, 42, 100)); const x = mix(228, 80, u), y = mix(118, 222, u) + b, w = mix(42, 100, u), h = mix(100, 42, u); q.d('h2', R(x, y, w, h)); [['l1', 205, 172], ['l2', x + w / 2, y + h / 2 + 5]].forEach(a => { q.m[a[0]].setAttribute('x', a[1]); q.m[a[0]].setAttribute('y', a[2] + b); q.txt(a[0], '4s'); }); const n = q.m.nine; if (n) n.setAttribute('transform', 'translate(0,' + (2 * sin(t * 2.5)).toFixed(1) + ')'); } },
    [['表上要 (s + α)<sup>2</sup> + β<sup>2</sup> 的樣子。先把 s<sup>2</sup> 和 8s 畫成積木。', 'a cc q1'], ['8s 切一半，一片搬到下面。', 'q2', '', { p: { u: 1 } }], ['差一個角就是正方形，要補 16。', 'c q3'], ['25 拿 16 去補，還剩 9，就是 3<sup>2</sup>。', 'd q4'], ['湊好了：<b>α = 4、β = 3</b>，跟極點 −4 ± j3 一樣。', 'q5']]);

  /* 16 */
  const a16 = { x: 70, y: 125, w: 230, h: 150, X: [0, 1.5], Y: [-2.2, .5] }, A16 = Ax(a16);
  const s16 = V('分子也要湊', 'MATCH THE NUMERATOR', {
    svg: g('a', axis(a16, { yt: [[-2, '−2']], xt: [[1]] }) + run('f', 'y')) + g('b', P('c1', 'li dl')) + g('c', P('c2', 'li dl')) + card([['-(2s + 10) / [(s + 4)^2 + 3^2]', 't', 15], ['cos 的：-2(s + 4) = -2s - 8', 't', 15], ['還差 -2 = -(2/3) × 3', 't', 15], ['-2e^{-4t}cos 3t', 'ty', 16], ['　- (2/3)e^{-4t}sin 3t', 'ty', 16]], { x: 335, y: 108, w: 280, lh: 34, p: 'q', title: 'Example 15.11' }),
    p0: { a: 0, b: 0 }, live: (q, p, t) => { const c = x => -2 * p.a * e(-4 * x) * cos(3 * x), s = x => -2 / 3 * p.b * e(-4 * x) * sin(3 * x); go(q, 'f', A16, x => c(x) + s(x), 1.48, sweep(t, 2.4, 1)); q.d('c1', A16.ln(c, 0, 1.48)); q.d('c2', A16.ln(s, 0, 1.48)); } },
    [['cos 的分子要 <b>(s + 4)</b>，sin 的分子要 <b>3</b>。', 'cc q1'], ['先拿一份 (s + 4) 出來，得到 cos 那塊。', 'a b q2 q4', '', { p: { a: 1 } }], ['剩下的 −2，寫成幾個 3，得到 sin 那塊。', 'c q3 q5', '', { p: { b: 1 } }], ['兩塊加起來，完成。全程沒用到 j。', '']]);

  /* 17 */
  const a17 = { x: 60, y: 118, w: 220, h: 165, X: [-1.6, .9], Y: [-5, 5] }, A17 = Ax(a17), b17 = { x: 345, y: 118, w: 260, h: 140, X: [0, 6], Y: [-1.5, 1.5] }, B17 = Ax(b17);
  const s17 = V('極點的位置，就是波形的長相', 'POLES TELL THE STORY', {
    svg: g('a', plane(a17, A17) + pole('p') + pole('r') + '<path class="ln2" d="M345 188 H612"/>' + run('f', 'y') + '<rect data-l="hit" class="grab" x="46" y="100" width="250" height="200" fill="transparent"/>') + num('w', 475, 286, 't', 17),
    p0: { sg: -.7, om: 0 }, setup: (q, h) => drag(q, h, A17, { x: a17.X, y: a17.Y }),
    live: (q, p, t) => { const m = Math.min(1, 1.45 / e(p.sg * 5.95)); q.pole('p', A17.px(p.sg), A17.py(p.om)); q.pole('r', A17.px(p.sg), A17.py(-p.om)); go(q, 'f', B17, x => m * e(p.sg * x) * cos(p.om * x), 5.95, sweep(t, 3, .7)); const L = p.sg < -.04, R = p.sg > .04, o = Math.abs(p.om) > .3; q.txt('w', R ? '爆掉' : L ? (o ? '一邊晃，一邊衰減' : '單純衰減') : (o ? '一直晃' : '停在常數')); } },
    [['左邊、在橫軸上：衰減。', 'a'], ['左邊、離開橫軸：一邊晃，一邊衰減。', '', '', { p: { sg: -.5, om: 3 } }], ['在直軸上：一直晃。', '', '', { p: { sg: 0, om: 3 } }], ['在右邊：爆掉。', '', '', { p: { sg: .35, om: 3 } }], ['換你：<b>用手指拖那個 ✕</b>，波形會跟著變。', '', '', { p: { sg: -.4, om: 4 } }]]);

  /* 18 */
  const a18 = { x: 60, y: 115, w: 220, h: 140, X: [0, 3], Y: [-8.5, 7.5] }, A18 = Ax(a18);
  const s18 = V('反轉換三步驟', 'RECAP', {
    svg: g('a', axis(a18, {}) + P('c1', 'li dl') + P('c2', 'li dl') + P('c3', 'li dl') + run('f', 'y')) + card([['① 分子次數太大 ⇒ 先除', 't', 15], ['② 看極點拆：單、重、複', 't', 15], ['③ 查表，代 t = 0 檢查', 't', 15], ['有 e^{-as} 的，最後才延遲', 'tr', 15]], { x: 320, y: 108, w: 285, p: 'q' }),
    p0: {}, live: (q, p, t) => { q.d('c1', A18.ln(() => 2, 0, 2.95)); q.d('c2', A18.ln(x => -8 * e(-2 * x), 0, 2.95)); q.d('c3', A18.ln(x => 7 * e(-3 * x), 0, 2.95)); go(q, 'f', A18, f9, 2.95, sweep(t, 2.6, 1)); } },
    [['先看次數，再看極點。', 'a cc q1 q2'], ['查表、檢查。', 'q3 q4'], ['下一頁：摺積。', '']]);

  W.mount('#story', { id: 'ch15p2', title: '反拉普拉斯轉換', after: '#simple', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18] });
})();
