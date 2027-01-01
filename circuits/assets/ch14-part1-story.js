/* 電路學 CH14 PART 1 故事（14.1～14.3 轉移函數、零極點、分貝）—— 會動版（做法見 .claude/skills/live-story）
   謎題（課本 Example 14.1）：同一個 RC 電路，只改頻率，輸出從 100% 掉到 1%？
   答案：H(ω) = 1/(1 + jω/ω₀)，電容的阻抗跟著頻率變；100 倍頻率 → 1% = −40 dB
   顏色：黃＝輸入電壓、紅＝輸出（結果）、青＝電流／工具 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W) return;
  const { V, Ax, P, dot, arr, num, fx, g, tx, box, card, frac, el, wire, flow, knob, pole, plane, axis, sweep, mix, clamp, run, go } = W;
  const cos = Math.cos, sin = Math.sin, PI = Math.PI, sq = Math.sqrt, pw = x => Math.pow(10, x), l10 = Math.log10, DEG = 180 / PI;
  const lo = u => 1 / sq(1 + u * u), hi = u => u / sq(1 + u * u), pct = m => (m < .095 ? fx(m * 100, 1) : String(Math.round(m * 100))).replace('.0', '') + '%';
  const rect = (x, y, w, h) => 'M' + x.toFixed(1) + ' ' + y + 'h' + w + 'v' + (-Math.max(.5, h)).toFixed(1) + 'h' + (-w) + 'z';
  const loop = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  const sine = (x0, w, y, a, per, t, ph) => { let d = ''; for (let i = 0; i <= 150; i++) { const x = i / 150; d += (i ? 'L' : 'M') + (x0 + w * x).toFixed(1) + ' ' + (y - a * sin(x * per * 2 * PI - t * 3.2 + (ph || 0))).toFixed(1); } return d; };
  const rc = el('vs', 75, 150, 75, 265, '') + tx(53, 212, 'V_i', 'ty', 15, null, 'end') + el('r', 75, 150, 195, 150, 'R') + wire('M195 150 H255 M75 265 H255') + el('c', 205, 150, 205, 265, 'C', { lx: -44, a: 'end' }) + '<path class="lr" style="stroke-width:1.6" d="M259 150 h8 V265 h-8"/>' + tx(275, 212, 'V_o', 'tr', 15, null, 'start') + '<g>' + flow('i', loop(75, 150, 130, 115), 14, 'c', 3.8) + '</g>';

  /* 1 */
  const s1 = V('同一個電路，輸出差 100 倍', 'THE PUZZLE', {
    svg: g('a', rc) + g('b', '<path class="ln2" d="M350 150 H600 M350 232 H600"/>' + P('wi', 'ly') + tx(475, 116, '輸入：大小固定', 'ty', 14) + P('wo', 'lr') + num('w', 165, 298, 'tc', 15)) + g('c', num('m', 475, 292, 'tr', 18)),
    p0: { x: -1 }, k: 1.6, live: (q, p, t, j) => { const x = p.x + (j === 1 ? 0 : 0), u = pw(x), m = lo(u), per = mix(1.5, 11, (x + 1) / 3), ph = -Math.atan(u); q.d('wi', sine(350, 245, 150, 26, per, t)); q.d('wo', sine(350, 245, 232, 26 * m, per, t, ph)); q.flow('i', 22 * hi(u) * sin(t * 4)); q.txt('w', '頻率 = ' + (u < 9.5 ? fx(u, 1) : Math.round(u)) + ' ω₀'); q.txt('m', '輸出剩 ' + pct(m)); } },
    [['課本 Example 14.1：一個電阻、一個電容。', 'a'], ['輸入的弦波大小固定，只改頻率。', 'b'], ['頻率 = ω₀ 時，輸出剩 71%。', 'c', '', { p: { x: 0 } }], ['頻率拉到 100 倍，輸出只剩 <b>1%</b>。電路沒換，為什麼差這麼多？', '', '', { p: { x: 2 } }]]);

  /* 2 */
  const a2 = { x: 75, y: 120, w: 290, h: 155, X: [0, 3], Y: [0, 3] }, A2 = Ax(a2);
  const s2 = V('先複習：阻抗跟頻率有關', 'RECAP: IMPEDANCE', {
    svg: g('a', axis(a2, { xl: 'ω', yl: '阻抗大小' }) + P('r', 'ly') + dot('dr', 'dy', 5) + tx(430, 145, 'R：不變', 'ty', 16, null, 'start')) + g('b', P('l', 'lc') + dot('dl', 'dc', 5) + tx(430, 185, 'ωL：越來越大', 'tc', 16, null, 'start')) + g('c', P('c', 'lr') + dot('dc', 'dr', 5) + tx(430, 225, '1/ωC：越來越小', 'tr', 16, null, 'start')) + g('a', P('v', 'li dl') + num('w', 500, 275, 't', 15)),
    p0: {}, end: 5.24, live: (q, p, t) => { const u = 1.5 + 1.1 * sin(t * .9); q.d('r', A2.ln(() => 1.4, 0, 2.95, 2)); q.d('l', A2.ln(x => x, 0, 2.95, 2)); q.d('c', A2.ln(x => 1 / Math.max(.05, x), .34, 2.95)); q.dot('dr', A2.px(u), A2.py(1.4)); q.dot('dl', A2.px(u), A2.py(u)); q.dot('dc', A2.px(u), A2.py(1 / u)); q.d('v', 'M' + A2.px(u).toFixed(1) + ' 125V275'); q.txt('w', u > 1.5 ? '頻率高' : '頻率低'); } },
    [['CH9 學過：每個元件都有一個阻抗。電阻不管頻率。', 'a'], ['電感的阻抗 ωL：頻率越高越大。', 'b'], ['電容的阻抗 1/ωC：頻率越高越<b>小</b>。', 'c'], ['所以同一個電路，換頻率就等於<b>換了元件值</b>。', '']]);

  /* 3 */
  const a3 = { x: 355, y: 125, w: 240, h: 140, X: [-1.5, 1.5], Y: [0, 1.15] }, A3 = Ax(a3), L = x => lo(pw(x));
  const s3 = V('頻率響應', 'FREQUENCY RESPONSE', {
    svg: g('a', knob('kn', 110, 185, 38) + tx(110, 252, '頻率旋鈕', 'tm', 13.5) + '<path class="ln2" d="M180 150 H320 M180 225 H320"/>' + P('wi', 'ly') + P('wo', 'lr') + tx(250, 275, '黃進去，紅出來', 't', 14)) + g('a', axis(a3, { left: 1, xl: '頻率', yl: '輸出大小' }) + P('h', 'lr') + dot('d', 'dr', 6)) + tx(475, 298, '等化器、收音機都是它', 't', 14.5, 'b'),
    p0: {}, live: (q, p, t) => { const s = sweep(t, 5, 1), x = -1.45 + 2.9 * s, m = L(x), per = mix(1, 6, s); q.d('wi', sine(180, 140, 150, 24, per, t)); q.d('wo', sine(180, 140, 225, 24 * m, per, t)); q.d('h', A3.ln(L, -1.5, x)); q.dot('d', A3.px(x), A3.py(m)); q.knob('kn', x * 90); } },
    [['CH14 的主角：<b>頻率響應</b>。頻率從低轉到高，把輸出大小一路畫下來。', 'a'], ['音響的等化器，就是在調「不同頻率放大多少」。', 'b'], ['收音機、電話靠<b>濾波器</b>，把不要的頻率擋掉。', '']]);

  /* 4 */
  const s4 = V('轉移函數 H(ω)', 'TRANSFER FUNCTION', {
    svg: g('a', wire('M185 190 H250 M390 190 H455') + flow('f1', [[185, 190], [250, 190]], 3, 'y', 4) + flow('f2', [[390, 190], [455, 190]], 3, 'r', 4) + box(250, 155, 140, 70, 'H(ω)', null, 'c', 22) + '<circle class="ln2" cx="110" cy="190" r="62"/><circle class="ln2" cx="530" cy="190" r="62"/>' + arr('x', 'y', 4.5) + arr('y', 'r', 4.5) + tx(110, 276, '輸入 X', 'ty', 15) + tx(530, 276, '輸出 Y', 'tr', 15)) + g('b', tx(320, 262, 'H(ω) = Y / X', 'tr', 19)) + g('c', P('gh', 'ly dl') + num('m', 320, 292, 't', 14.5)),
    p0: {}, end: 6.98, live: (q, p, t) => { const u = 1.05 + .85 * sin(t * .9), m = lo(u), f = Math.atan(u), a = t * 1.6, c = (x, r, b) => [x + r * cos(b), 190 - r * sin(b)]; q.arr('x', 110, 190, ...c(110, 58, a)); q.arr('y', 530, 190, ...c(530, 58 * m, a - f)); const e = c(530, 58, a); q.d('gh', 'M530 190L' + e[0].toFixed(1) + ' ' + e[1].toFixed(1)); q.txt('m', '變 ' + fx(m, 2) + ' 倍，慢 ' + Math.round(f * DEG) + '°'); q.flow('f1', t * 30); q.flow('f2', t * 30); } },
    [['把電路看成一個黑盒子：左邊進一個相量，右邊出來一個相量。', 'a'], ['<b>轉移函數</b> H(ω) = 輸出 ÷ 輸入（初始條件為零）。', 'b'], ['每一個頻率，它都告訴你：<b>變幾倍、轉幾度</b>。', 'c']]);

  /* 5 */
  const kind = (k, x, y, a, b, s, c1, c2, n) => g(k, flow('p' + n, [[x - 115, y], [x - 30, y]], 4, c1, 4) + flow('o' + n, [[x + 30, y], [x + 115, y]], 4, c2, 4) + box(x - 30, y - 24, 60, 48, 'H', null, '', 18) + tx(x - 85, y - 16, a, 't' + c1, 16) + tx(x + 85, y - 16, b, 't' + c2, 16) + tx(x, y + 46, s, 't', 15));
  const s5 = V('四種轉移函數', 'FOUR KINDS', {
    svg: kind('a', 170, 150, 'V_i', 'V_o', '電壓增益 V_o/V_i', 'y', 'y', 1) + kind('b', 470, 150, 'I_i', 'I_o', '電流增益 I_o/I_i', 'c', 'c', 2) + kind('c', 170, 250, 'I_i', 'V_o', '轉移阻抗 V_o/I_i（Ω）', 'c', 'y', 3) + kind('d', 470, 250, 'V_i', 'I_o', '轉移導納 I_o/V_i（S）', 'y', 'c', 4),
    p0: {}, live: (q, p, t) => [1, 2, 3, 4].forEach(n => { q.flow('p' + n, t * 32); q.flow('o' + n, t * 32); }) },
    [['黃色是電壓、青色是電流。電壓進、電壓出：<b>電壓增益</b>。', 'a'], ['電流進、電流出：<b>電流增益</b>。', 'b'], ['電流進、電壓出：V/I，單位是 Ω，叫<b>轉移阻抗</b>。', 'c'], ['電壓進、電流出：I/V，叫<b>轉移導納</b>。', 'd']]);

  /* 6 */
  const s6 = V('Example 14.1：分壓', 'EXAMPLE 14.1', {
    svg: g('a', rc + tx(165, 298, 'C → 1/(jωC)', 'tc', 16)) + card([['分壓：看 C 佔多少', 't', 16], ['H = (1/jωC) / (R + 1/jωC)', 't', 15.5], ['上下同乘 jωC', 'tm', 14.5], ['H(ω) = 1/(1 + jωRC)', 'tr', 18]], { x: 340, y: 122, w: 275, lh: 38, p: 'q' }),
    p0: {}, live: (q, p, t) => q.flow('i', 20 * sin(t * 3.5)) },
    [['求法跟 CH9 一樣：先換成頻域，R 不變、C 換成 1/jωC。', 'a'], ['輸出在電容上，用<b>分壓</b>。', 'cc q1 q2'], ['分子分母同乘 jωC：H(ω) = 1/(1 + jωRC)。', 'q3 q4']]);

  /* 7 */
  const s7 = V('大小與相位', 'MAGNITUDE AND PHASE', {
    svg: g('a', '<path class="ln" style="stroke-width:1.3" d="M60 265 H300 M80 280 V118"/>' + P('up', 'lr') + P('ba', 'ly', ' style="stroke-width:4"') + arr('z', 'c', 4.5) + tx(125, 285, '1', 'ty', 16) + num('h', 180, 0, 'tr', 15, 'start') + num('u', 255, 125, 't', 15)) + g('c', P('an', 'li') + num('dg', 255, 148, 't', 15)) + card([['ω₀ = 1/RC', 'tc', 16.5], ['H = 1/(1 + jω/ω₀)', 't', 16], ['|H| = 1/√(1 + (ω/ω₀)^2)', 'tr', 16], ['φ = -tan^{-1}(ω/ω₀)', 'tr', 16]], { x: 345, y: 122, w: 270, lh: 38, p: 'q' }),
    p0: {}, end: 6.98, live: (q, p, t) => { const u = .85 + .7 * sin(t * .9), S = 90, y = 265 - S * u, a = Math.atan(u); q.arr('z', 80, 265, 80 + S, y); q.d('ba', 'M80 265H170'); q.d('up', 'M170 265V' + y.toFixed(1)); q.m.h.setAttribute('y', Math.min(255, (265 + y) / 2 + 5).toFixed(1)); q.m.h.style.textAnchor = 'start'; q.txt('h', 'ω/ω₀'); q.txt('u', '|H| = 1/' + fx(sq(1 + u * u), 2)); q.d('an', 'M112 265A32 32 0 0 0 ' + (80 + 32 * cos(a)).toFixed(1) + ' ' + (265 - 32 * sin(a)).toFixed(1)); q.txt('dg', '角度 ' + Math.round(a * DEG) + '°'); } },
    [['把 RC 寫成一個特別的頻率 ω₀ = 1/RC。左邊青色箭頭就是<b>分母</b>。', 'a cc q1 q2'], ['頻率越高，箭頭越長。H 的大小 = 1 ÷ 箭頭長，所以越來越小。', 'q3'], ['相位 = 負的箭頭角度。', 'c q4']]);

  /* 8 */
  const a8 = { x: 75, y: 120, w: 340, h: 66, X: [0, 5], Y: [0, 1.1] }, A8 = Ax(a8), b8 = { x: 75, y: 218, w: 340, h: 62, X: [0, 5], Y: [-95, 0] }, B8 = Ax(b8), ph8 = x => -Math.atan(x) * DEG;
  const s8 = V('畫出來', 'PLOT IT', {
    svg: g('a', axis(a8, { xl: ' ', yl: '|H|', yt: [[1]] }) + P('h', 'lr') + dot('dh', 'dr', 6) + axis(b8, { xl: ' ', yl: 'φ', yt: [[-90, '−90°']] }) + P('f', 'lc') + dot('df', 'dc', 6) + P('v', 'li dl') + num('w', 525, 150, 't', 17) + num('m', 525, 190, 'tr', 17) + num('p', 525, 225, 'tc', 17)) + tx(525, 270, '低頻過、高頻擋 = 低通', 't', 14.5, 'b'),
    p0: { x: 0 }, k: 1.8, live: (q, p, t, j) => { const x = j === 3 ? 4.9 * sweep(t, 4, 1) : clamp(p.x + .06 * sin(t * 3), 0, 4.95); q.d('h', A8.ln(lo, 0, 4.95)); q.d('f', B8.ln(ph8, 0, 4.95)); q.dot('dh', A8.px(x), A8.py(lo(x))); q.dot('df', B8.px(x), B8.py(ph8(x))); q.d('v', 'M' + A8.px(x).toFixed(1) + ' 120V280'); q.txt('w', 'ω = ' + fx(x) + ' ω₀'); q.txt('m', '|H| = ' + fx(lo(x), 2)); q.txt('p', 'φ = ' + fx(ph8(x), 0) + '°'); } },
    [['代三個關鍵頻率。ω = 0：電容斷路，輸出 = 輸入。', 'a'], ['ω = ω₀：|H| = 1/√2 = 0.707、相位 −45°。', '', '', { p: { x: 1 } }], ['ω 很大：電容短路，輸出 → 0、相位 → −90°。', '', '', { p: { x: 4.8 } }], ['從頭掃一次。低頻過、高頻擋：<b>低通</b>。', 'b']]);

  /* 9 */
  const a9 = { x: 70, y: 125, w: 240, h: 135, X: [-1.5, 1.5], Y: [0, 1.15] }, A9 = Ax(a9);
  const s9 = V('先整理一下', 'SO FAR', {
    svg: g('a', axis(a9, { left: 1, xl: 'ω', yl: '|H|' }) + run('h', 'r')) + card([['H = 輸出 ÷ 輸入', 'tr', 17], ['C 換 1/jωC、L 換 jωL', 't', 15.5], ['分壓、分流、節點法都能用', 't', 15.5], ['形狀由零點、極點決定', 'tc', 15.5]], { x: 355, y: 120, w: 260, lh: 38, p: 'q' }),
    p0: {}, live: (q, p, t) => go(q, 'h', A9, L, -1.5, 1.5, sweep(t, 3, .8)) },
    [['先整理一下。轉移函數就是輸出 ÷ 輸入。', 'a cc q1'], ['求法完全是 CH9、CH10 的工具。', 'q2 q3'], ['接下來看 H 的「形狀」由什麼決定：<b>零點</b>和<b>極點</b>。', 'q4']]);

  /* 10 */
  const a10 = { x: 60, y: 120, w: 340, h: 155, X: [-5, 2], Y: [0, 4] }, A10 = Ax(a10), h10 = s => Math.min(4, Math.abs((s + 1) / (Math.abs(s + 3) < .001 ? .001 : s + 3)));
  const circ = (x, y, k) => g(k, '<circle class="lc" cx="' + x + '" cy="' + y + '" r="7"/>');
  const s10 = V('零點與極點', 'ZEROS AND POLES', {
    svg: g('a', axis(a10, { left: 1, xt: [[-3, '−3'], [-1, '−1'], [0]], xl: 's', yl: '|H|' }) + P('h1', 'lr') + P('h2', 'lr') + dot('d', 'dr', 6) + frac(510, 145, 's + 1', 's + 3', 'tr', 18)) + circ(A10.px(-1), A10.py(0), 'b') + tx(510, 205, '○ 零點 −1：H = 0', 'tc', 16, 'b') + g('c', P('asy', 'li dl') + pole('x') + tx(510, 240, '× 極點 −3：H 衝天', 'tr', 16)) + tx(510, 278, 's 就是 jω', 't', 15, 'd'),
    p0: { s: 1.5, z: 1 }, k: 1.8, live: (q, p, t) => { const s = mix(clamp(p.s + .1 * sin(t * 3), -4.9, 1.9), 1.9 - 6.8 * sweep(t, 5, .6), p.z); q.d('h1', A10.ln(h10, -4.95, -3.68)); q.d('h2', A10.ln(h10, -2.6, 1.95)); q.dot('d', A10.px(s), A10.py(h10(s))); q.pole('x', A10.px(-3), A10.py(0)); q.d('asy', 'M' + A10.px(-3) + ' 120V275'); } },
    [['把 H 寫成「分子 ÷ 分母」。讓 s 從右邊走到左邊，看 H 多大。', 'a'], ['走到分子 = 0 的地方，H 掉到 0：這叫<b>零點</b>。', 'b', '', { p: { s: -1, z: 0 } }], ['走到分母 = 0 的地方，H 衝到無限大：這叫<b>極點</b>。', 'c', '', { p: { s: -2.62 } }], ['為了少寫 j，先把 jω 寫成 s，比較好因式分解。', 'd', '', { p: { z: 1 } }]]);

  /* 11 */
  const b11 = { x: 60, y: 125, w: 230, h: 140, X: [-3, 1], Y: [-1.6, 1.6] }, B11 = Ax(b11);
  const s11 = V('Example 14.2', 'EXAMPLE 14.2', {
    svg: g('a', '<path class="ln" d="M60 150 V190 M60 226 V265"/><circle class="ln" cx="60" cy="208" r="17"/><path class="lc" d="M60 219 V198 m-5 6 l5 -7 l5 7"/>' + wire('M60 150 H290 M60 265 H290') + el('r', 175, 150, 175, 205, '4 Ω', { lx: -46, a: 'end' }) + el('l', 175, 205, 175, 265, '2 H', { lx: -46, a: 'end' }) + el('c', 290, 150, 290, 265, '0.5 F', { lx: -44, a: 'end' }) + flow('f1', [[60, 265], [60, 150], [175, 150], [175, 265], [60, 265]], 12, 'c', 3.6) + flow('f2', [[175, 150], [290, 150], [290, 265], [175, 265]], 10, 'r', 3.8) + tx(304, 170, 'I_o', 'tr', 16, null, 'start')) + g('p', plane(b11, B11) + [0, -2].map(v => '<circle class="lc" cx="' + B11.px(v) + '" cy="' + B11.py(0) + '" r="7"/>' + tx(B11.px(v) + (v ? 0 : 12), 222, v ? '−2' : '0', 'tc', 14)).join('')) + g('x', pole('x1') + pole('x2') + tx(B11.px(-1), 222, '−1', 'tr', 14)) + card([['分流：I_o 走電容那條', 't', 15], ['I_o/I_i = s(s + 2)/(s^2 + 2s + 1)', 'tr', 14], ['零點：0、−2', 'tc', 16.5], ['極點：(s + 1)^2 → −1（二重）', 'tr', 14.5]], { x: 345, y: 122, w: 272, lh: 38, p: 'q' }),
    p0: { d: .7 }, k: 1.3, live: (q, p, t) => { q.flow('f1', 16 * sin(t * 3)); q.flow('f2', 16 * sin(t * 3)); const d = Math.max(p.d, .035 + .035 * sin(t * 4)); q.pole('x1', B11.px(-1 - d), B11.py(0)); q.pole('x2', B11.px(-1 + d), B11.py(0)); } },
    [['Example 14.2：電流源接兩條並聯的路，I<sub>o</sub> 走電容那條。用分流。', 'a cc q1'], ['把 jω 換成 s，整理成多項式。', 'q2'], ['分子 s(s + 2)：零點 0 和 −2，用 <b>○</b> 畫。', 'p q3', 'a'], ['分母 (s + 1)²：兩個極點疊在 −1，叫<b>二重極點</b>，用 <b>×</b> 畫。', 'x q4', '', { p: { d: 0 } }]]);

  /* 12 */
  const V12 = [1, 10, 100, 1000];
  const s12 = V('數字差太多：用對數', 'WHY LOGARITHMS', {
    svg: g('a', '<path class="ln" style="stroke-width:1.4" d="M60 275 H370"/>' + P('b', 'fc', ' style="fill-opacity:.65"') + V12.map((v, i) => tx(100 + i * 76, 296, String(v), 't', 15)).join('')) + g('b', V12.map((v, i) => num('n' + i, 100 + i * 76, 0, 'tc', 14)).join('')) + tx(500, 165, '每差 10 倍', 't', 16, 'b') + tx(500, 190, '就高同樣一格', 'tr', 17, 'b') + g('c', tx(500, 235, 'log(A × B)', 't', 17) + tx(500, 262, '= log A + log B', 'tr', 17)),
    p0: { u: 0 }, k: 1.5, live: (q, p, t) => { let d = ''; const hh = V12.map((v, i) => mix(v / 1000 * 140, 8 + i * 44, p.u) * (1 + .03 * sin(t * 2.5 - i * .8))); hh.forEach((h, i) => { d += rect(78 + i * 76, 275, 44, h); q.m['n' + i].setAttribute('y', (267 - h).toFixed(1)); q.txt('n' + i, '10' + '⁰¹²³'[i]); }); q.d('b', d); } },
    [['14.3：頻率響應的數字常常差好幾個數量級。1、10 矮到看不見。', 'a'], ['取對數：<b>每差 10 倍就高同樣一格</b>，全部看得見。', 'b', '', { p: { u: 1 } }], ['而且乘法變加法：串起來的電路，增益直接相加。', 'c']]);

  /* 13 */
  const s13 = V('貝爾與分貝', 'BEL AND DECIBEL', {
    svg: g('a', '<path class="ln" style="stroke-width:1.4" d="M70 270 H290"/>' + P('b1', 'fy', ' style="fill-opacity:.7"') + P('b2', 'fr', ' style="fill-opacity:.75"') + tx(125, 292, 'P_1', 'ty', 16) + tx(235, 292, 'P_2', 'tr', 16) + num('r', 180, 118, 't', 16)) + g('b', num('d', 480, 262, 'tr', 24)) + card([['貝爾 = log(P_2/P_1)', 't', 16], ['分貝 = 10 log(P_2/P_1)', 'tr', 17]], { x: 350, y: 128, w: 260, lh: 42, p: 'q' }),
    p0: { x: .6, z: 0 }, k: 1.8, end: 5.24, live: (q, p, t) => { const x = p.x + (p.z ? 0 : .3 * sin(t * 1.2)), r = pw(x) * (1 + (p.z ? .0 : 0)), h = 30; q.d('b1', rect(95, 270, 60, h * 1)); q.d('b2', rect(205, 270, 60, Math.min(140, h * r) * (1 + .012 * sin(t * 5)))); q.txt('r', 'P₂ = ' + fx(r, r < 1 ? 2 : 1) + ' × P₁'); const d = 10 * x; q.txt('d', (d > .05 ? '+' : '') + fx(d, Math.abs(d) < 9.5 ? 1 : 0) + ' dB'); } },
    [['最早的單位叫<b>貝爾</b>（紀念發明電話的貝爾），比兩個功率的大小。', 'a cc q1'], ['貝爾太大，常用十分之一：<b>分貝</b> dB。', 'b q2'], ['功率變 2 倍 ≈ <b>+3 dB</b>。', '', '', { p: { x: .30103, z: 1 } }], ['變一半 ≈ <b>−3 dB</b>：倒過來，就是加個負號。', '', '', { p: { x: -.30103 } }]]);

  /* 14 */
  const s14 = V('電壓、電流用 20', 'WHY 20 FOR VOLTAGE', {
    svg: g('a', P('sq', 'fr', ' style="fill-opacity:.45"') + P('gr', 'ln2') + P('sd', 'ly', ' style="stroke-width:5"') + num('v', 0, 292, 'ty', 16) + num('ar', 245, 150, 'tr', 16, 'start') + tx(75, 118, '面積 = 功率', 'tr', 14.5, null, 'start')) + card([['P = V^2/R', 't', 17], ['10 log(V_2/V_1)^2', 't', 16], ['= 20 log(V_2/V_1)', 'tr', 17.5], ['功率 × 10，電壓電流 × 20', 'tr', 15]], { x: 350, y: 122, w: 265, lh: 38, p: 'q' }),
    p0: {}, end: 4.9, live: (q, p, t) => { const c = (t % 5), v = c < 1 ? 1 : c < 2 ? 1 + (c - 1) : c < 3.4 ? 2 : c < 4.4 ? 2 + (c - 3.4) : 3, S = 46, w = S * v; q.d('sq', rect(75, 272, w, w)); let d = ''; for (let i = 0; i <= Math.floor(v + .01); i++) d += 'M' + (75 + S * i) + ' 272v' + (-w).toFixed(1) + 'M75 ' + (272 - S * i) + 'h' + w.toFixed(1); q.d('gr', d); q.d('sd', 'M75 272H' + (75 + w).toFixed(1)); q.m.v.setAttribute('x', (75 + w / 2).toFixed(1)); q.txt('v', '電壓 × ' + fx(v)); q.m.ar.style.textAnchor = 'start'; q.txt('ar', '功率 × ' + fx(v * v)); } },
    [['功率跟電壓的<b>平方</b>成正比。電壓 2 倍，功率 4 倍。', 'a cc q1'], ['平方提到 log 外面變成 2 倍，10 就變 <b>20</b>。', 'q2 q3'], ['記：功率比 × 10、電壓或電流比 × 20。', 'q4'], ['分貝是「同一種量」的比，所以用在電壓增益、電流增益。', '']]);

  /* 15 */
  const R15 = [[.01, '0.01', '−40'], [.1, '0.1', '−20'], [1, '1', '0'], [10, '10', '+20'], [100, '100', '+40']], X15 = v => 320 + l10(v) * 115;
  const s15 = V('常用換算', 'HANDY VALUES', {
    svg: g('a', '<path class="ln" d="M70 200 H570"/>' + R15.map(r => '<path class="ln" d="M' + X15(r[0]) + ' 192 V208"/>' + tx(X15(r[0]), 178, r[1], 'ty', 16) + tx(X15(r[0]), 234, r[2], 'tr', 17)).join('') + tx(320, 128, '黃：電壓變幾倍', 'ty', 15) + tx(320, 262, '紅：dB', 'tr', 15) + dot('d', 'dr', 8)) + g('c', tx(320, 296, '0.707 → −3 dB（功率剩一半）', 'tr', 17) + '<path class="lc" d="M' + X15(.707).toFixed(1) + ' 186 V214"/>'),
    p0: { x: 0, z: 1 }, k: 2.4, live: (q, p, t) => { const k = [-2, -1, 0, 1, 2, 1, 0, -1], n = t * .9, i = Math.floor(n) % 8, f = clamp((n % 1) * 2, 0, 1), x = mix(p.x, mix(k[i], k[(i + 1) % 8], f * f * (3 - 2 * f)), p.z), hop = p.z * Math.sin(PI * f) * 0; q.dot('d', X15(pw(x)), 200 - hop); q.m.d.setAttribute('r', (8 + 1.5 * sin(t * 4)).toFixed(1)); } },
    [['電壓增益：每乘 10，就加 <b>20 dB</b>；除 10，減 20 dB。', 'a'], ['比值 1 是 0 dB：沒有變大也沒有變小。', '', '', { p: { z: 0, x: 0 } }], ['注意這個：0.707 = 1/√2 → <b>−3 dB</b>，功率剛好一半。', 'c', '', { p: { x: -.1505 } }], ['謎題的 1%，就是 <b>−40 dB</b>。', '', '', { p: { x: -2 } }]]);

  /* 16 */
  const a16 = { x: 75, y: 130, w: 320, h: 130, X: [0, 1], Y: [0, 1.15] }, A16 = Ax(a16);
  const s16 = V('⛳ 考試範圍到這裡', 'END OF EXAM SCOPE', {
    svg: g('a', axis(a16, { xl: 'ω', yl: '|H|' }) + P('c', 'lr') + dot('d', 'dr', 6) + tx(510, 160, '期中考：到 14.3', 't', 17)) + g('b', tx(510, 200, '換成 dB', 'tr', 16) + tx(510, 226, '＋對數刻度', 'tc', 16) + tx(510, 258, '= 波德圖', 'tr', 19)),
    p0: { u: 0 }, k: 1.4, live: (q, p, t) => { const f = z => { const w = pw(-1.5 + 3.5 * z), lin = z * 12, h1 = lo(lin), h2 = clamp(1 + 20 * l10(lo(w)) / 44, 0, 1.1); return mix(h1, h2, p.u); }, z = sweep(t, 3.4, .8); q.d('c', A16.ln(f, 0, 1, 160)); q.dot('d', A16.px(z), A16.py(f(z))); } },
    [['<b>期中考的範圍到 14.3 為止。</b>14.4 以後是期末考。', 'a'], ['下一節：把 |H| 用 dB、頻率用對數畫，彎彎的線就變成<b>直線</b>。', 'b', '', { p: { u: 1 } }]]);

  /* 17 */
  const a17 = { x: 65, y: 115, w: 250, h: 125, X: [-1, 2], Y: [-45, 5] }, A17 = Ax(a17), d17 = x => 20 * l10(lo(pw(x)));
  const s17 = V('恍然大悟', 'GOT IT', {
    svg: g('a', axis(a17, { left: 1, yt: [[-40, '−40']], xl: ' ', yl: 'dB' }) + run('c', 'r') + tx(A17.px(0), 262, 'ω₀', 't', 14) + tx(A17.px(1.85), 262, '100 ω₀', 't', 14)) + card([['頻率變 → 電容阻抗變', 'tc', 16], ['H = 1/(1 + jωRC)', 't', 16], ['ω₀：0.707 = −3 dB', 't', 16], ['100 倍：1% = −40 dB', 'tr', 16.5]], { x: 355, y: 106, w: 255, p: 'q' }),
    p0: {}, live: (q, p, t) => go(q, 'c', A17, d17, -1, 2, sweep(t, 3, 1)) },
    [['謎題解開：輸入沒變，是<b>電容的阻抗</b>跟著頻率變了。', 'a cc q1 q2'], ['ω₀ = 1/RC 就是輸出掉到 0.707，也就是 −3 dB 的地方。', 'q3'], ['頻率 100 倍，輸出 1%，就是 −40 dB。', 'q4']]);

  W.mount('#story', { id: 'ch14p1', title: 'CH14 PART 1 轉移函數與分貝', after: '#tf', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17] });
})();
