/* 工數期末④ 傅立葉轉換故事（會動版）
   謎題：A(ω)、B(ω) 兩張配方能不能合成一張？合成以後怎麼跟拉普拉斯這麼像？ */
(function () {
  'use strict';
  const W = window.__FL; if (!W) return;
  const { V, Ax, P, dot, arr, num, g, tx, box, card, axis, sweep, clamp, mix, fx, run, go, integ, PI } = W;
  const sin = Math.sin, cos = Math.cos, e = Math.exp, s1f = v => v.toFixed(1);
  const E1 = t => t < 0 ? 0 : e(-t), E2 = t => e(-Math.abs(t)), box10 = w => Math.abs(w) < 1e-5 ? 100 : 10 * sin(10 * w) / w;

  /* 1 */
  const a1 = { x: 50, y: 130, w: 220, h: 90, X: [0, 6], Y: [0, 1.25] }, A1 = Ax(a1), b1 = Object.assign({}, a1, { x: 360, Y: [0, .65] }), B1 = Ax(b1);
  const s1 = V('兩張配方好麻煩', 'THE QUESTION', {
    svg: g('a', axis(a1, { xl: 'ω', yl: 'A(ω)' }) + run('a', 'r') + tx(160, 255, '給 cos 用', 'tc', 15)) + g('b', axis(b1, { xl: 'ω', yl: 'B(ω)' }) + run('b', 'r') + tx(470, 255, '給 sin 用', 'tc', 15)) + tx(320, 292, '兩張 → 一張？', 't', 20, 'c'),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 3, .7); go(q, 'a', A1, w => 1 / (1 + w * w), 0, 6, u); go(q, 'b', B1, w => w / (1 + w * w), 0, 6, u); } },
    [['上一頁每題都要畫一張 A(ω)，給 cos 用。', 'a'], ['還要一張 B(ω)，給 sin 用。', 'b'], ['每次都要算兩遍。能不能<b>合成一張</b>？', 'c']]);

  /* 2 尤拉 */
  const C2 = [180, 200], R2 = 78;
  const s2 = V('一支箭頭，帶兩個資訊', "EULER'S FORMULA", {
    svg: g('a', '<circle class="disc" cx="180" cy="200" r="78"/><path class="ln2" d="M80 200 H285 M180 105 V295"/>') + g('b', P('x', 'lr', ' style="stroke-width:6"') + P('y', 'lr', ' style="stroke-width:6;stroke-dasharray:9 7"')) + g('a', arr('v', 'c', 4)) + tx(440, 140, 'e^{jθ}', 'tc', 28, 'a') + tx(440, 185, '= cos θ + j sin θ', 't', 20, 'b') + g('b', num('c', 440, 225, 'tr', 16) + num('s', 440, 252, 'tr', 16)),
    p0: {}, end: 7.76, live: (q, p, t) => { const a = .9 * t, x = 180 + R2 * cos(a), y = 200 - R2 * sin(a); q.arr('v', 180, 200, x, y); q.d('x', 'M180 200H' + s1f(x)); q.d('y', 'M' + s1f(x) + ' 200V' + s1f(y)); q.txt('c', '橫的 cos θ = ' + fx(cos(a), 2)); q.txt('s', '直的 sin θ = ' + fx(sin(a), 2)); } },
    [['期中用過的<b>尤拉公式</b>：e^{jθ} 就是一支轉圈的箭頭。', 'a'], ['它的橫向是 cos，縱向是 sin。', 'b'], ['<b>一支箭頭，一次帶兩個</b>。這就是合成一張的關鍵。'], ['j 只是記號，意思是「這份是直的」。']]);

  /* 3 兩支 */
  const s3 = V('一支正轉、一支倒轉', 'TWO SPINS MAKE A COSINE', {
    svg: g('a', '<circle class="disc" cx="190" cy="200" r="58"/><path class="ln2" d="M55 200 H325"/>' + arr('u', 'c', 3)) + g('b', arr('v', 'c', 3)) + g('c', P('ds', 'li dl') + arr('z', 'y', 5)) + tx(465, 150, 'e^{jωt}：正轉', 'tc', 17, 'a') + tx(465, 185, 'e^{-jωt}：倒轉', 'tc', 17, 'b') + tx(465, 225, '相加 = 2 cos ωt', 'ty', 18, 'c') + tx(465, 268, '倒轉 = 負的頻率', 't', 16, 'd'),
    p0: {}, end: 4.59, live: (q, p, t) => { const a = 1.5 * t, x = 58 * cos(a), y = 58 * sin(a); q.arr('u', 190, 200, 190 + x, 200 - y); q.arr('v', 190, 200, 190 + x, 200 + y); q.arr('z', 190, 200, 190 + 2 * x, 200); q.d('ds', 'M' + s1f(190 + x) + ' ' + s1f(200 - y) + 'L' + s1f(190 + 2 * x) + ' 200L' + s1f(190 + x) + ' ' + s1f(200 + y)); } },
    [['箭頭可以正著轉。', 'a'], ['也可以倒著轉，次方多一個負號。', 'b'], ['兩支加起來：上下抵消，只剩左右晃，就是 <b>cos</b>。', 'c'], ['所以等一下 ω 會從 <b>-∞</b> 開始：負的就是倒著轉。', 'd']]);

  /* 4 step1 */
  const a4 = { x: 60, y: 125, w: 510, h: 95, X: [-7, 7], Y: [-1.25, 1.25] }, A4 = Ax(a4);
  const s4 = V('第一步：把 A、B 塞回去', 'STEP ONE', {
    svg: g('a', axis(a4) + P('c', 'lc thin') + P('s', 'lc thin') + run('r', 'c')) + tx(320, 258, 'cos ωv cos ωt + sin ωv sin ωt', 't', 18, 'b') + tx(320, 293, '= cos(ωt - ωv) = cos ω(t - v)', 'tr', 18, 'c'),
    p0: { v: 0 }, k: 1.8, live: (q, p, t) => { const v = p.v; q.d('c', A4.ln(x => cos(v) * cos(x), -7, 7)); q.d('s', A4.ln(x => sin(v) * sin(x), -7, 7)); go(q, 'r', A4, x => cos(x - v), -7, 7, sweep(t, 3.2, .7)); } },
    [['把 A、B 的公式代回 f(t)。裡面的 t 先改叫 <b>v</b>，才不會搞混。', 'a'], ['會跑出 cos cos + sin sin，就是兩條淡的線相加。', 'b', '', { p: { v: 1.1 } }], ['加起來永遠是<b>一條 cos</b>，只是往右搬了 v。', 'c', '', { p: { v: 2.6 } }], ['這就是高中的<b>差角公式</b>。兩個變一個。']]);

  /* 5 step2 */
  const a5 = { x: 50, y: 125, w: 230, h: 95, X: [-6, 6], Y: [-1.25, 1.25] }, A5 = Ax(a5), b5 = Object.assign({}, a5, { x: 355 }), B5 = Ax(b5);
  const s5 = V('第二步：加一個 0', 'STEP TWO', {
    svg: g('a', axis(a5, { xl: 'ω' }) + P('ca', 'fr', ' style="fill-opacity:.4"') + P('c', 'lc') + tx(165, 250, 'cos：左右一樣', 't', 15) + tx(165, 276, '0～∞ → ½ × (-∞～∞)', 'tr', 15)) + g('b', axis(b5, { xl: 'ω' }) + P('sa', 'fr', ' style="fill-opacity:.4"') + P('s', 'lc') + num('n', 470, 250, 'tr', 15)) + tx(470, 278, 'cos + j sin = e^{jω(t-v)}', 't', 16, 'c'),
    p0: {}, live: (q, p, t) => { const z = 5.6 * Math.max(.01, sweep(t, 3, 1)); q.d('c', A5.ln(cos, -6, 6)); q.d('ca', A5.ar(cos, -z, z)); q.d('s', B5.ln(sin, -6, 6)); q.d('sa', B5.ar(sin, -z, z)); q.txt('n', '左 ' + fx(-(1 - cos(z)), 2) + '　右 ' + fx(1 - cos(z), 2) + '　→ 0'); } },
    [['換成看 ω。cos 是偶的，左右面積一樣，所以<b>兩邊都積，再乘 ½</b>。', 'a'], ['sin 是奇的，左右永遠抵消，<b>積起來是 0</b>。', 'b'], ['既然是 0，<b>偷偷加進來也沒差</b>。'], ['加了它，就湊成一支箭頭。A 和 B 合體！', 'c']]);

  /* 6 合體 */
  const a6 = { x: 55, y: 122, w: 210, h: 66, X: [-1.5, 6], Y: [0, 1.25] }, A6 = Ax(a6), b6 = { x: 375, y: 122, w: 210, h: 66, X: [-6, 6], Y: [0, 1.25] }, B6 = Ax(b6);
  const s6 = V('合體之後', 'FOURIER TRANSFORM', {
    svg: g('a', axis(a6, { yl: 'f(t)' }) + P('f', 'ly') + dot('fd', 'dy')) + W.arrow(290, 150, 350, 150, 'a') + g('a', axis(b6, { xl: 'ω', yl: '|F(ω)|' }) + run('F', 'r')) + tx(320, 236, 'F(ω) = ∫_{-∞}^{∞} f(t) e^{-jωt} dt', 'tr', 20, 'b') + tx(320, 284, 'f(t) = (1/2π) ∫_{-∞}^{∞} F(ω) e^{jωt} dω', 'ty', 20, 'c'),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 3, .8), x = -1.5 + 7.5 * u; q.d('f', A6.pl([[-1.5, 0], [0, 0]].concat(W.wave([[0, .01, 1]], 99, 0, .01), Array.from({ length: 60 }, (_, i) => [i / 10 + .01, e(-i / 10)])))); q.dot('fd', A6.px(x), A6.py(E1(x))); go(q, 'F', B6, w => 1 / Math.hypot(1, w), -6, 6, u); } },
    [['黃色是時間上的波，紅色是每個頻率要放多少。', 'a'], ['拆開叫<b>傅立葉轉換</b>：次方是<b>負</b>的，前面沒有係數。', 'b'], ['拼回去叫反轉換：次方是正的，前面有 <b>1/2π</b>。', 'c'], ['1/2π 是 1/π 乘上第二步那個 ½ 來的。']]);

  /* 7 接箭頭 */
  const O7 = [345, 150], K7 = 190, cum = (t, w) => { const d = 1 + w * w, c = e(-t) * cos(w * t), s = -e(-t) * sin(w * t), x = 1 - c, y = -s; return [(x + w * y) / d, (y - w * x) / d]; };
  const a7 = { x: 45, y: 125, w: 215, h: 60, X: [0, 5], Y: [0, 1.2] }, A7 = Ax(a7);
  const s7 = V('F(ω) 是一支箭頭', 'ADD UP THE LITTLE ARROWS', {
    svg: g('a', axis(a7) + run('f', 'y') + '<circle class="disc" cx="150" cy="252" r="40"/>' + arr('u', 'c', 3)) + g('b', '<path class="ln2" d="M335 150 H590 M345 110 V290"/>' + tx(596, 145, '實', 'ts', 13) + tx(330, 292, '虛', 'ts', 13) + P('tr', 'lr thin') + arr('F', 'r', 4)) + num('w', 480, 122, 'tc', 16) + num('v', 480, 285, 'tr', 15),
    p0: { w: 1 }, k: 1.5, live: (q, p, t, j) => { const w = p.w, T = 6 * Math.max(.01, sweep(t, 4, 1.6)), z = cum(T, w), a = -w * T, m = e(-T); go(q, 'f', A7, x => e(-x), 0, 5, Math.min(1, T / 5)); q.arr('u', 150, 252, 150 + 40 * m * cos(a), 252 - 40 * m * sin(a)); let d = ''; for (let i = 0; i <= 90; i++) { const c = cum(T * i / 90, w); d += (i ? 'L' : 'M') + s1f(O7[0] + K7 * c[0]) + ' ' + s1f(O7[1] - K7 * c[1]); } q.d('tr', d); q.arr('F', O7[0], O7[1], O7[0] + K7 * z[0], O7[1] - K7 * z[1]); q.txt('w', 'ω = ' + fx(w)); const n = cum(20, w); q.txt('v', j > 1 ? '終點 = ' + fx(n[0], 2) + (Math.abs(n[1]) < .005 ? '' : ' − j' + fx(-n[1], 2)) : ''); } },
    [['拿 e^{-t} 試。它乘上倒轉的箭頭：<b>一邊轉、一邊縮</b>。', 'a'], ['把每一刻的小箭頭<b>頭尾接起來</b>，這就是積分。', 'b'], ['接完停在哪裡，那支紅箭頭就是 <b>F(ω)</b>。'], ['ω 換大，轉得快，繞一繞就走不遠。', '', '', { p: { w: 3 } }], ['ω = 0 完全不轉，直直走到 1，就是總面積。', '', '', { p: { w: 0 } }]]);

  /* 8 橋 */
  const O8 = [80, 135], K8 = 210;
  const s8 = V('兩張配方和一張配方的橋', 'THE BRIDGE', {
    svg: g('a', '<path class="ln2" d="M70 135 H315 M80 112 V292"/>' + tx(322, 140, '實', 'ts', 13) + tx(66, 292, '虛', 'ts', 13) + P('tr', 'lr thin')) + g('b', P('x', 'lr', ' style="stroke-width:6"')) + g('c', P('y', 'lr', ' style="stroke-width:6;stroke-dasharray:9 7"')) + g('a', arr('F', 'r', 4)) + tx(470, 140, 'F(ω) = πA(ω) - jπB(ω)', 'tr', 19, 'a') + g('b', tx(470, 190, 'A = 實部 ÷ π', 't', 18) + num('a', 470, 214, 'tr', 14)) + g('c', tx(470, 254, 'B = -虛部 ÷ π', 't', 18) + num('n', 470, 278, 'tr', 14)),
    p0: {}, end: 5.24, live: (q, p, t) => { const w = 1.6 - 1.55 * cos(t * .6), d = 1 + w * w, x = O8[0] + K8 / d, y = O8[1] + K8 * w / d; let s = ''; for (let i = 0; i <= 60; i++) { const k = .05 + 3.1 * i / 60, c = 1 + k * k; s += (i ? 'L' : 'M') + s1f(O8[0] + K8 / c) + ' ' + s1f(O8[1] + K8 * k / c); } q.d('tr', s); q.arr('F', O8[0], O8[1], x, y); q.d('x', 'M80 135H' + s1f(x)); q.d('y', 'M' + s1f(x) + ' 135V' + s1f(y)); q.txt('a', 'πA = ' + fx(1 / d, 2)); q.txt('n', 'πB = ' + fx(w / d, 2)); } },
    [['e^{-jωt} = cos ωt - j sin ωt，拆開就看到 A 和 B。', 'a'], ['<b>橫的影子</b>（沒有 j）是 A 的。', 'b'], ['<b>直的影子</b>（有 j）是 B 的，而且要<b>加負號</b>。', 'c'], ['所以算一邊就好，另一邊用換的。']]);

  /* 9 例題 12 */
  const a9 = { x: 45, y: 125, w: 240, h: 60, X: [-16, 16], Y: [0, 6.5] }, A9 = Ax(a9), b9 = { x: 45, y: 222, w: 240, h: 72, X: [-1.3, 1.3], Y: [-26, 110] }, B9 = Ax(b9);
  const s9 = V('套一次：老師例題 12', 'EXAMPLE: A BLOCK', {
    svg: g('a', axis(a9, { xt: [[-10, '-10'], [10]] }) + P('f', 'ly') + dot('d', 'dy') + tx(196, 134, '5', 'ts', 11)) + g('b', axis(b9, { xl: 'ω' }) + run('F', 'r')) + card([['F(ω) = ∫_{-10}^{10} 5 e^{-jωt} dt', 't', 15.5], ['= j(5/ω)( e^{-j10ω} - e^{j10ω} )', 't', 15.5], ['= j(5/ω)( -2j sin 10ω )', 't', 15.5], ['= 10 sin 10ω / ω', 'tr', 17]], { x: 325, y: 122, w: 290, lh: 38, k: 'c', p: 'q' }),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 3, .8), x = -16 + 32 * u; q.d('f', A9.pl([[-16, 0], [-10, 0], [-10, 5], [10, 5], [10, 0], [16, 0]])); q.dot('d', A9.px(x), A9.py(Math.abs(x) < 10 ? 5 : 0)); go(q, 'F', B9, box10, -1.3, 1.3, u, 220); } },
    [['高 5、從 -10 到 10 的方塊。', 'a c q1'], ['指數積分，除以 -jω。1/(-j) = j，所以 j 跑到上面。', 'q2'], ['兩個指數相減，用尤拉：只剩 <b>-2j sin 10ω</b>。', 'q3'], ['j × (-2j) = 2。答案 <b>10 sin 10ω / ω</b>。', 'q4 b'], ['過橋：A = F ÷ π，沒有 j 所以 <b>B = 0</b>。']]);

  /* 10 陷阱 */
  const a10 = { x: 50, y: 125, w: 240, h: 62, X: [-10, 10], Y: [-6, 6] }, A10 = Ax(a10), b10 = Object.assign({}, a10, { y: 222, h: 62 }), B10 = Ax(b10);
  const s10 = V('這裡不能「積一半乘 2」', 'DO NOT HALVE IT', {
    svg: g('a', axis(a10, { xl: ' ' }) + P('ca', 'fr', ' style="fill-opacity:.4"') + P('c', 'lr') + tx(400, 140, 'cos 那份：左右一樣', 't', 15, null, 'start') + num('m', 400, 166, 'tr', 16, 'start')) + g('b', axis(b10, { xl: 't' }) + P('sa', 'fr', ' style="fill-opacity:.4"') + P('s', 'lr') + tx(400, 236, 'sin 那份：左右相反', 't', 15, null, 'start') + num('n', 400, 262, 'tr', 16, 'start')),
    p0: { h: 1 }, k: 2, live: (q, p, t) => { const w = .4, z = 9.95 * Math.max(.01, sweep(t, 3, 1)), L = -z * p.h, C = x => 5 * cos(w * x), S = x => 5 * sin(w * x); q.d('c', A10.ln(C, -10, 10)); q.d('ca', A10.ar(C, Math.min(L, -.01), z)); q.d('s', B10.ln(S, -10, 10)); q.d('sa', B10.ar(S, Math.min(L, -.01), z)); q.txt('m', '面積 = ' + fx(integ(C, L, z), 1)); q.txt('n', '面積 = ' + fx(integ(S, L, z), 1)); } },
    [['e^{-jωt} 裡面有兩份。cos 那份，左右一樣。', 'a'], ['sin 那份左右相反，<b>兩邊都積才會抵消成 0</b>。', 'b'], ['如果只積右半邊：sin 那份留下來了，答案就錯。', '', '', { p: { h: 0 } }], ['想偷懶，要先算 A(ω) 再過橋：<b>F = πA</b>。', '', '', { p: { h: 1 } }]]);

  /* 11 眼熟 */
  const a11 = { x: 45, y: 125, w: 235, h: 85, X: [-4, 4], Y: [0, 1.25] }, A11 = Ax(a11), b11 = Object.assign({}, a11, { x: 360 }), B11 = Ax(b11);
  const s11 = V('看起來很眼熟？', 'COMPARE WITH LAPLACE', {
    svg: g('a', axis(a11) + P('la', 'fr', ' style="fill-opacity:.4"') + P('l', 'ly') + dot('ld', 'dr') + tx(162, 246, '傅立葉', 't', 16) + tx(162, 282, '∫_{-∞}^{∞} f(t) e^{-jωt} dt', 'tr', 18)) + g('b', axis(b11) + P('ra', 'fr', ' style="fill-opacity:.4"') + P('r', 'ly') + dot('rd', 'dr') + tx(477, 246, '拉普拉斯', 't', 16) + tx(477, 282, '∫_0^{∞} f(t) e^{-st} dt', 'tr', 18)),
    p0: {}, live: (q, p, t) => { const x = -4 + 8 * sweep(t, 3.6, .8), y = Math.max(0, x); q.d('l', A11.ln(E2, -4, 4)); q.d('la', A11.ar(E2, -4, Math.max(-3.95, x))); q.dot('ld', A11.px(x), A11.py(E2(x))); q.d('r', B11.ln(E2, -4, 4)); q.d('ra', y > .02 ? B11.ar(E2, 0, y) : 'M0 0'); q.dot('rd', B11.px(y), B11.py(E2(y))); } },
    [['傅立葉轉換：從 <b>-∞</b> 開始掃，全部都看。', 'a'], ['拉普拉斯長得幾乎一樣，可是<b>從 0 開始</b>。', 'b'], ['左半邊有沒有東西，它<b>根本不知道</b>。'], ['第二個差別：次方一個是 jω，一個是 s。']]);

  /* 12 s = σ + jω */
  const a12 = { x: 305, y: 125, w: 285, h: 140, X: [0, 8], Y: [-1.2, 1.2] }, A12 = Ax(a12);
  const s12 = V('s 和 jω 差在會不會縮', 'S IS SIGMA PLUS J OMEGA', {
    svg: g('a', '<circle class="disc" cx="165" cy="195" r="68"/><path class="ln2" d="M70 195 H605"/>' + P('tr', 'lc thin') + arr('v', 'c', 4) + run('c', 'c')) + num('s', 320, 295, 'tc', 18),
    p0: { sg: .45 }, k: 1.6, live: (q, p, t) => { const w = 2, T = 8, z = T * sweep(t, 4.6, .6), m = e(-p.sg * z); let d = ''; for (let i = 0; i <= 70; i++) { const k = Math.max(0, z - 3) + Math.min(z, 3) * i / 70, n = 68 * e(-p.sg * k); d += (i ? 'L' : 'M') + s1f(165 + n * cos(w * k)) + ' ' + s1f(195 + n * sin(w * k)); } q.d('tr', d); q.arr('v', 165, 195, 165 + 68 * m * cos(w * z), 195 + 68 * m * sin(w * z)); go(q, 'c', A12, x => e(-p.sg * x) * cos(w * x), 0, T, z / T, 200); q.txt('s', 's = σ + jω，σ = ' + fx(p.sg, 2)); } },
    [['拉普拉斯的尺 e^{-st}：一邊轉、<b>一邊縮</b>。', 'a'], ['σ 管縮多快。把它調小……', '', '', { p: { sg: .15 } }], ['σ = 0 就不縮了，只剩轉，<b>s 變成 jω</b>。', '', '', { p: { sg: 0 } }], ['這就是傅立葉的尺。兩把尺是親戚。']]);

  /* 13 整理 */
  const a13 = { x: 45, y: 125, w: 215, h: 70, X: [-4, 4], Y: [0, 1.2] }, A13 = Ax(a13), b13 = Object.assign({}, a13, { y: 225, h: 62 }), B13 = Ax(b13);
  const dec = (A, L) => A.pl([[-4, 0], [0, 0], [0, 1]].concat(Array.from({ length: 50 }, (_, i) => [i * .08, e(-i * .08)])));
  const s13 = V('先整理一下：看左邊', 'CHECK T LESS THAN ZERO', {
    svg: g('a', axis(a13, { xl: ' ' }) + P('f1', 'ly') + dot('d1', 'dy') + tx(440, 145, 't &lt; 0 沒東西', 't', 17) + tx(440, 175, 'jω 和 s 直接互換', 'tr', 18)) + g('b', axis(b13) + P('f2', 'ly') + dot('d2', 'dy') + tx(440, 245, 't &lt; 0 有東西', 't', 17) + tx(440, 275, '不能換，要重算', 'tr', 18)),
    p0: {}, live: (q, p, t) => { const x = -4 + 8 * sweep(t, 3, .7); q.d('f1', dec(A13)); q.dot('d1', A13.px(x), A13.py(E1(x))); q.d('f2', B13.ln(E2, -4, 4)); q.dot('d2', B13.px(x), B13.py(E2(x))); } },
    [['左邊是空的：從 -∞ 積跟從 0 積<b>一樣</b>，只差符號，可以換。', 'a'], ['左邊有東西：拉普拉斯漏看一半，<b>不能換</b>。', 'b'], ['考試先看圖的左邊，就知道能不能偷懶。']]);

  /* 14 例題 13 */
  const a14 = { x: 45, y: 125, w: 240, h: 62, X: [-3, 5], Y: [0, 1.25] }, A14 = Ax(a14), b14 = { x: 45, y: 224, w: 240, h: 68, X: [0, 6], Y: [0, 1.25] }, B14 = Ax(b14);
  const s14 = V('左邊沒東西：可以互換', 'ONE SIDED', {
    svg: g('a', axis(a14) + P('ar', 'fr', ' style="fill-opacity:.35"') + P('f', 'ly') + dot('d', 'dy')) + g('b', axis(b14, { xl: 'ω', yl: '大小' }) + P('F', 'lr') + P('L', 'li dsh') + dot('e', 'dr')) + card([['∫_0^{∞} e^{-at} e^{-jωt} dt', 't', 16], ['F(ω) = 1/(a + jω)', 'tr', 18], ['F(s) = 1/(s + a)', 'tr', 18], ['jω ⇄ s', 't', 18]], { x: 335, y: 122, w: 270, lh: 40, k: 'c', p: 'q' }),
    p0: {}, live: (q, p, t) => { const x = -3 + 8 * sweep(t, 3, .8), h = w => 1 / Math.hypot(1, w), w = 6 * sweep(t, 3, .8); q.d('f', A14.pl([[-3, 0], [0, 0], [0, 1]].concat(Array.from({ length: 60 }, (_, i) => [i / 12, e(-i / 12)])))); q.d('ar', x > .05 ? A14.ar(x => e(-x), 0, x) : 'M0 0'); q.dot('d', A14.px(x), A14.py(E1(x))); q.d('F', B14.ln(h, 0, 6)); q.d('L', B14.ln(h, 0, 6)); q.dot('e', B14.px(w), B14.py(h(w))); } },
    [['老師例題 13：t &lt; 0 是 0，t &gt; 0 是 e^{-at}。', 'a c'], ['左邊空的，所以直接從 0 開始積。', 'q1'], ['兩個指數合起來積分，得 <b>1/(a + jω)</b>。', 'q2'], ['查 ℒ 表：e^{-at} 是 1/(s + a)。<b>一模一樣</b>。', 'q3 q4'], ['把 s = jω 代進去畫圖，兩條線完全重疊。', 'b']]);

  /* 15 例題 14 */
  const a15 = { x: 45, y: 135, w: 250, h: 110, X: [-4, 4], Y: [0, 1.2] }, A15 = Ax(a15);
  const s15 = V('左邊有東西：不能換', 'TWO SIDED', {
    svg: g('a', axis(a15) + P('f', 'ly') + dot('d', 'dy')) + g('b', P('l', 'fr', ' style="fill-opacity:.25"')) + g('c', P('r', 'fr', ' style="fill-opacity:.5"')) + card([['左半：1/(a - jω)', 't', 17], ['右半：1/(a + jω)', 't', 17], ['F(ω) = 2a/(a^2 + ω^2)', 'tr', 18], ['F(s) = 1/(s + a)', 'tr', 18]], { x: 335, y: 122, w: 270, lh: 40, k: 'cc', p: 'q' }),
    p0: {}, live: (q, p, t) => { const x = -4 + 8 * sweep(t, 3.2, .8); q.d('f', A15.ln(E2, -4, 4)); q.dot('d', A15.px(x), A15.py(E2(x))); q.d('l', A15.ar(E2, -4, clamp(x, -3.95, 0))); q.d('r', x > .02 ? A15.ar(E2, 0, x) : 'M0 0'); } },
    [['老師例題 14：左邊也有，兩邊都往下掉。', 'a'], ['左半邊是 e^{at}，積出來 1/(a - jω)。', 'b cc q1'], ['右半邊跟上一題一樣。', 'c q2'], ['通分相加，j <b>剛好抵消</b>。', 'q3'], ['拉普拉斯只看到右半，還是 1/(s + a)，<b>跟上一題同一個答案</b>！', 'q4']]);

  /* 16 對不起來 */
  const a16 = { x: 60, y: 125, w: 510, h: 130, X: [-6, 6], Y: [0, 2.3] }, A16 = Ax(a16);
  const s16 = V('硬換會怎樣？', 'WHAT IF YOU SWAP ANYWAY', {
    svg: g('a', axis(a16, { xl: 'ω', yl: '大小' }) + run('F', 'r')) + g('b', P('L', 'li dsh')) + num('n', 320, 294, 't', 17),
    p0: { m: 0 }, k: 1.6, live: (q, p, t, j) => { const o = w => 1 / Math.hypot(1, w), F = w => mix(o(w), 2 / (1 + w * w), p.m); go(q, 'F', A16, F, -6, 6, sweep(t, 3.2, .8)); q.d('L', A16.ln(o, -6, 6)); q.txt('n', p.m < .5 ? '紅：真的 F(ω)　虛線：s = jω 代進 F(s)' : '一個 2，一個 1，形狀也不一樣'); } },
    [['紅線是真的 F(ω)。先看左邊沒東西的。', 'a'], ['虛線是把 s = jω 代進 F(s)：<b>剛好蓋住</b>。', 'b'], ['換成兩邊都有的波：紅線變高變瘦，<b>對不起來</b>。', '', '', { p: { m: 1 } }], ['拉普拉斯少看了左半邊，差的就是那一半。']]);

  /* 17 */
  const s17 = V('最常掉的三個坑', 'COMMON MISTAKES', {
    svg: g('a', '<circle class="disc" cx="165" cy="200" r="62"/><path class="ln2" d="M75 200 H255 M165 112 V288"/>' + P('ds', 'li dl') + arr('u', 'c', 3) + arr('v', 'c', 3) + arr('z', 'r', 5)) + card([['sin θ = (e^{jθ} - e^{-jθ})/2j', 't', 17], ['1/j = -j，1/(-j) = j', 't', 17], ['1/2π 放在「拼回去」那條', 't', 16]], { x: 325, y: 135, w: 290, lh: 44, k: 'c', p: 'q' }),
    p0: {}, end: 5.99, live: (q, p, t) => { const a = 1.2 * t, x = 62 * cos(a), y = 62 * sin(a); q.arr('u', 165, 200, 165 + x, 200 - y); q.arr('v', 165, 200, 165 - x, 200 - y); q.arr('z', 165, 200, 165, 200 - 1.35 * y); q.d('ds', 'M' + s1f(165 + x) + ' ' + s1f(200 - y) + 'H' + s1f(165 - x)); } },
    [['正轉減倒轉，剩下<b>直的</b>。直的有 j，所以 sin 要除以 <b>2j</b>。', 'a c q1'], ['筆記 p.41 漏了那個 j，記得補。'], ['j 從下面搬上來會<b>變號</b>。', 'q2'], ['轉換本身前面沒有係數，反轉換才有 1/2π。', 'q3']]);

  /* 18 */
  const rw = i => ({ x: 45, y: 108 + i * 44, w: 120, h: 28, X: i === 3 ? [0, 8] : [-4, 4], Y: [0, 1.15] }), R = [0, 1, 2, 3].map(i => Ax(rw(i))), RF = [t => Math.abs(((t % 2) + 2) % 2 - 1) < .5 ? 0 : 1, t => Math.abs(t) < 1.2 ? 1 : 0, E2, t => e(-.5 * t)];
  const s18 = V('回頭解謎：四兄弟', 'THE FAMILY', {
    svg: [['會重複', '傅立葉級數', 'a_0、a_n、b_n'], ['不重複', '傅立葉積分', 'A(ω)、B(ω)'], ['不重複', '傅立葉轉換', 'F(ω)'], ['只看 t ≥ 0', '拉普拉斯', 'F(s)']].map((r, i) => g('k' + i, '<path class="ln2" d="M45 ' + (136 + i * 44) + ' H165"/>' + run('w' + i, 'y') + tx(228, 130 + i * 44, r[0], 'ts', 15) + tx(365, 130 + i * 44, r[1], 't', 18) + tx(520, 130 + i * 44, r[2], 'tr', 17))).join(''),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 3, .7); RF.forEach((f, i) => { const X = R[i].o.X; go(q, 'w' + i, R[i], f, X[0], X[1], u, 300); }); } },
    [['會重複，用<b>級數</b>。', 'k0'], ['只來一次，用<b>積分</b>，兩張配方。', 'k1'], ['兩張合成一支箭頭，就是<b>轉換</b>。解謎完成。', 'k2'], ['只看 t ≥ 0，是<b>拉普拉斯</b>。', 'k3']]);

  W.mount('#story', { id: 'em-fourier4', title: '傅立葉轉換', after: document.getElementById('story').dataset.after, afterLabel: '往下看重點與例題 ↓', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18] });
})();
