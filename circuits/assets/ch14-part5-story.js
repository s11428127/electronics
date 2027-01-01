/* 電路學 CH14 PART 5 故事（14.9 尺度變換、14.12 應用）—— 會動版（做法見 .claude/skills/live-story）
   謎題（課本 Example 14.14）：四階 Butterworth 低通用 1 Ω、1.848 H、0.765 F，截止 1 rad/s → 要變成 50 kHz、10 kΩ
   答案：K_f = π×10⁵、K_m = 10⁴ → 58.82 mH、24.35 mH、243.5 pF、588.2 pF
   顏色：青＝K_m／工具、黃＝K_f／進來的訊號、紅＝結果 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W) return;
  const { V, Ax, P, dot, arr, num, fx, g, tx, box, card, el, wire, flow, knob, axis, sweep, mix, clamp, run, go } = W;
  const cos = Math.cos, sin = Math.sin, PI = Math.PI, sq = Math.sqrt, pw = x => Math.pow(10, x), l10 = Math.log10;
  const lo = u => 1 / sq(1 + u * u), hi = u => u / sq(1 + u * u), bp = Q => u => 1 / sq(1 + Q * Q * Math.pow(u - 1 / u, 2)), bw4 = u => 1 / sq(1 + Math.pow(u, 8));
  const rect = (x, y, w, h) => 'M' + x.toFixed(1) + ' ' + y + 'h' + w + 'v' + (-Math.max(.5, h)).toFixed(1) + 'h' + (-w) + 'z';
  const eng = (v, u) => { if (v >= .1 && v < .9995) return fx(v, 3) + ' ' + u; const T = [[1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'μ'], [1e-9, 'n'], [1e-12, 'p']], k = T.find(a => v >= a[0] * .9995) || T[5], x = v / k[0]; return (x >= 100 ? x.toFixed(1) : x >= 10 ? x.toFixed(2) : x >= 1.0005 ? x.toFixed(3) : fx(x, 0)).replace(/\.0+$/, '') + ' ' + k[1] + u; };
  const setY = (q, n, y) => q.m[n].setAttribute('y', y.toFixed(1));

  /* 四階電路 */
  const lad = '<g data-l="lg">' + el('vs', 65, 160, 65, 265, '') + el('r', 65, 160, 145, 160, '') + el('l', 155, 160, 265, 160, '') + el('l', 275, 160, 385, 160, '') + el('c', 150, 160, 150, 265, '') + el('c', 270, 160, 270, 265, '') + el('r', 395, 160, 395, 265, '') + wire('M145 160 H155 M265 160 H275 M385 160 H395 M65 265 H395') + '</g>' + num('r1', 105, 138, 't', 13.5) + num('l1', 210, 138, 't', 13.5) + num('l2', 330, 138, 't', 13.5) + num('c1', 172, 208, 't', 13.5, 'start') + num('c2', 292, 208, 't', 13.5, 'start') + num('r2', 414, 208, 't', 13.5, 'start');
  const vals = (q, a, b) => { const m = pw(4 * a), f = Math.pow(PI * 1e5, b); ['c1', 'c2', 'r2'].forEach(n => { if (q.m[n]) q.m[n].setAttribute('text-anchor', 'start'); if (q.m[n]) q.m[n].style.textAnchor = 'start'; }); q.txt('r1', eng(m, 'Ω')); q.txt('r2', eng(m, 'Ω')); q.txt('l1', eng(1.848 * m / f, 'H')); q.txt('l2', eng(.765 * m / f, 'H')); q.txt('c1', eng(.765 / (m * f), 'F')); q.txt('c2', eng(1.848 / (m * f), 'F')); };
  const can = (x, y) => '<path class="fc" style="fill-opacity:.55" d="M' + (x - 36) + ' ' + (y - 55) + ' V' + (y + 50) + ' a36 11 0 0 0 72 0 V' + (y - 55) + ' z"/><ellipse class="lc" style="stroke-width:1.6" cx="' + x + '" cy="' + (y - 55) + '" rx="36" ry="11"/><path class="ln" d="M' + (x - 12) + ' ' + (y - 58) + ' v-16 M' + (x + 12) + ' ' + (y - 58) + ' v-16"/>';
  const s1 = V('0.765 法拉的電容？', 'THE PUZZLE', {
    svg: g('a', lad) + g('b', tx(230, 295, '截止頻率 1 rad/s', 't', 15)) + g('c', '<g data-l="can">' + can(545, 205) + '</g>' + tx(545, 212, '0.765 F', 't', 15) + tx(545, 290, '像汽水罐', 'tr', 15)),
    p0: {}, live: (q, p, t) => { vals(q, 0, 0); q.tr('can', 'translate(545 205) scale(' + (1 + .05 * sin(t * 3)).toFixed(3) + ') translate(-545 -205)'); q.op('lg', .85 + .15 * sin(t * 2)); } },
    [['課本 Example 14.14：一個四階 Butterworth 低通濾波器。', 'a'], ['元件是 1 Ω、1.848 H、0.765 F……截止頻率 1 rad/s。', 'b'], ['0.765 <b>法拉</b>的電容像汽水罐。而且我們要的是 50 kHz、10 kΩ，怎麼辦？', 'c']]);

  /* 2 阻抗條 */
  const bars = (y) => '<path class="ln" style="stroke-width:1.4" d="M70 ' + y + ' H400"/>' + ['r', 'l', 'c'].map((k, i) => g(k, P('g' + k, 'fi', ' style="fill:currentColor;fill-opacity:.1"') + P('b' + k, ['fy', 'fc', 'fr'][i], ' style="fill-opacity:.65"') + num('t' + k, 125 + i * 110, 0, ['ty', 'tc', 'tr'][i], 15) + tx(125 + i * 110, y + 21, ['電阻', '電感', '電容'][i], 't', 15))).join('');
  const goBars = (q, y, z, lab, ghost) => ['r', 'l', 'c'].forEach((k, i) => { const x = 100 + i * 110; q.d('b' + k, rect(x, y, 50, z[i])); q.d('g' + k, ghost ? rect(x, y, 50, ghost[i]) : 'M0 0'); setY(q, 't' + k, y - z[i] - 8); q.txt('t' + k, lab[i]); });
  const s2 = V('先複習：三種阻抗', 'RECAP: IMPEDANCE', {
    svg: bars(265) + g('r', num('w', 235, 116, 't', 14)) + g('r', tx(515, 150, 'Z_R = R', 'ty', 17)) + g('l', tx(515, 185, 'Z_L = jωL', 'tc', 17)) + g('c', tx(515, 220, 'Z_C = 1/(jωC)', 'tr', 17)) + g('d', tx(515, 258, '三根的比例不變', 't', 15) + tx(515, 282, '→ 濾波效果不變', 't', 15)),
    p0: {}, end: 7.14, live: (q, p, t) => { const u = Math.pow(1.75, sin(t * 1.1)); goBars(q, 265, [62, 62 * u, 62 / u], ['不變', u > 1 ? '變大' : '變小', u > 1 ? '變小' : '變大']); q.txt('w', '頻率 ω = ' + fx(u, 2)); } },
    [['電阻的阻抗就是 R，跟頻率無關。', 'r'], ['電感：頻率高，阻抗大。', 'l'], ['電容：頻率高，阻抗小。', 'c'], ['只要三根的<b>比例</b>不變，電路的轉移函數就一樣。這就是縮放的祕密。', 'd']]);

  /* 3 比喻 */
  const s3 = V('比喻：食譜加倍、錄音快轉', 'ANALOGY', {
    svg: g('a', '<path class="ln" d="M75 215 H265 M95 215 V255 a12 12 0 0 0 12 12 H233 a12 12 0 0 0 12 -12 V215"/>' + [0, 1, 2].map(i => '<g data-l="f' + i + '"><circle class="d' + 'ycr'[i] + '" cx="' + (120 + i * 50) + '" cy="215" r="14"/></g>').join('') + tx(170, 295, '材料全部 × 倍：味道一樣', 't', 15)) + g('b', '<path class="ln2" d="M365 190 H600"/>' + P('w', 'ly') + num('s', 482, 130, 'ty', 16) + tx(482, 270, '旋律一樣，音調往上搬', 't', 15)) + g('c', tx(170, 120, '大小尺度 K_m', 'tc', 17) + tx(482, 295, '頻率尺度 K_f', 'ty', 17)),
    p0: {}, end: 4.9, live: (q, p, t) => { const k = 1 + .45 * (.5 - .5 * cos(t * 1.6)); [0, 1, 2].forEach(i => q.tr('f' + i, 'translate(' + (120 + i * 50) + ' 200) scale(' + (k * [1, .7, .85][i]).toFixed(2) + ') translate(' + (-120 - i * 50) + ' -215)')); const f = t % 5 < 2.5 ? 1 : 2; let d = ''; for (let i = 0; i <= 160; i++) { const x = i / 160; d += (i ? 'L' : 'M') + (365 + 230 * x).toFixed(1) + ' ' + (190 - 34 * (.65 * sin(x * f * 14 - t * 3 * f) + .35 * sin(x * f * 28 - t * 6 * f))).toFixed(1); } q.d('w', d); q.txt('s', f === 1 ? '原速' : '快轉 2 倍'); } },
    [['食譜要煮 10 人份：每樣材料都乘 10，<b>味道不變</b>。', 'a'], ['錄音快轉兩倍：旋律一樣，只是整個音調<b>往上搬</b>。', 'b'], ['電路也有這兩招：阻抗全部放大、頻率全部搬家。', 'c']]);

  /* 4 K_m */
  const s4 = V('大小尺度 K_m', 'MAGNITUDE SCALING', {
    svg: g('a', bars(265).replace(/data-k="[rlc]"/g, 'data-k="a"')) + card([['每個阻抗都 × K_m', 'tc', 16], ["R' = K_mR", 't', 16], ["L' = K_mL", 't', 16], ["C' = C/K_m（除！）", 'tr', 16], ["ω₀' = ω₀，不變", 't', 16]], { x: 420, y: 118, w: 200, lh: 34, p: 'q' }),
    p0: { m: 1 }, k: 1.6, live: (q, p, t) => { const b = [40, 56, 30], m = p.m * (1 + .015 * sin(t * 3)); goBars(q, 265, b.map(v => v * m), ['× ' + fx(p.m), '× ' + fx(p.m), '× ' + fx(p.m)], b); } },
    [['大小尺度：每個元件的<b>阻抗</b>都乘 K<sub>m</sub>，頻率不動。', 'a cc q1', '', { p: { m: 2.3 } }], ['電阻、電感直接乘。', 'q2 q3'], ['電容在分母。阻抗要變大，C 反而要<b>除</b>以 K<sub>m</sub>。', 'q4'], ['一個乘一個除，LC 沒變，所以 ω₀ 不變；電壓增益也不變。', 'q5']]);

  /* 5 K_f */
  const a5 = { x: 65, y: 125, w: 320, h: 130, X: [-1, 6], Y: [0, 1.15] }, A5 = Ax(a5), Bw = s => x => bw4(pw(x - s));
  const s5 = V('頻率尺度 K_f', 'FREQUENCY SCALING', {
    svg: g('a', axis(a5, { xt: [[0, '1'], [2, '100'], [4, '10k']], xl: 'ω', yl: '|H|', left: 1 }) + P('g', 'ly thin') + P('c', 'lr') + dot('d', 'dy', 6) + P('v', 'li dl')) + g('b', num('k', 225, 302, 'ty', 16)) + card([['ω 乘 K_f，阻抗要一樣', 'ty', 15.5], ["R' = R", 't', 16], ["L' = L/K_f", 't', 16], ["C' = C/K_f", 't', 16], ["ω' = K_fω", 'tr', 17]], { x: 415, y: 118, w: 205, lh: 34, p: 'q' }),
    p0: { s: 0 }, k: 2.2, live: (q, p, t) => { q.d('g', A5.ln(Bw(0), -1, 6, 260)); q.d('c', A5.ln(Bw(p.s), -1, 6, 300)); q.dot('d', A5.px(p.s), A5.py(.707)); q.m.d.setAttribute('r', (6 + 1.3 * sin(t * 4)).toFixed(1)); q.d('v', 'M' + A5.px(p.s).toFixed(1) + ' ' + A5.py(.707) + 'V' + A5.py(0)); q.txt('k', '搬了 ' + (p.s < .02 ? '1' : p.s > 4 ? Math.round(pw(p.s) / 1000) + ' k' : Math.round(pw(p.s))) + ' 倍'); } },
    [['原本的頻率響應，截止在 1 rad/s。', 'a'], ['頻率尺度：把整條曲線<b>搬到 K<sub>f</sub> 倍</b>的地方，形狀不變。', 'b cc q1', '', { p: { s: 4 } }], ['電阻不用動。', 'q2'], ['jωL：ω 變 K<sub>f</sub> 倍，L 就要除以 K<sub>f</sub>；電容同理。', 'q3 q4 q5']]);

  /* 6 */
  const a6 = { x: 65, y: 120, w: 330, h: 150, X: [0, 4.4], Y: [0, 1.15] }, A6 = Ax(a6), Q6 = 3;
  const s6 = V('頻率尺度後什麼變了', 'WHAT CHANGES', {
    svg: g('a', axis(a6, { xt: [[1], [2], [3], [4]], xl: 'ω', yl: '|H|' }) + P('g', 'ly thin') + P('c', 'lc') + P('b', 'lr') + dot('d', 'dr', 6)) + g('a', num('w', 515, 150, 't', 17) + num('bw', 515, 185, 'tr', 17)) + g('b', num('q', 515, 225, 'tc', 19)) + tx(515, 262, '形狀一樣，刻度換了', 't', 14.5, 'c'),
    p0: { k: 1 }, k: 2, live: (q, p, t) => { const k = p.k * (1 + .008 * sin(t * 3)), z = 1 / (2 * Q6), w1 = k * (-z + sq(z * z + 1)), w2 = k * (z + sq(z * z + 1)); q.d('g', A6.ln(x => bp(Q6)(Math.max(.01, x)), 0, 4.3, 260)); q.d('c', A6.ln(x => bp(Q6)(Math.max(.01, x) / k), 0, 4.3, 260)); q.d('b', 'M' + A6.px(w1).toFixed(1) + ' ' + A6.py(.707).toFixed(1) + 'H' + A6.px(w2).toFixed(1)); q.dot('d', A6.px(k), A6.py(1)); q.txt('w', 'ω₀ = ' + fx(p.k, 2)); q.txt('bw', 'B = ' + fx(p.k / Q6, 2)); q.txt('q', 'Q = ω₀/B = 3'); } },
    [['拿一座帶通的山來搬。', 'a'], ['共振頻率、頻寬都跟著<b>乘 K<sub>f</sub></b>。', '', '', { p: { k: 3 } }], ['品質因數 Q = ω₀/B：上下都乘，<b>不變</b>。', 'b'], ['曲線形狀完全一樣，只是換了頻率的刻度。', 'c']]);

  /* 7 */
  const s7 = V('兩招一起用', 'BOTH AT ONCE', {
    svg: g('a', axis(a5, { xl: 'ω', yl: '|Z|', left: 1 }) + P('g', 'ly thin') + P('c', 'lr') + dot('d', 'dr', 6)) + g('b', arr('u', 'c', 3.5) + tx(A5.px(-.4) + 1, 236, 'K_m', 'tc', 15)) + g('c', arr('v', 'y', 3.5) + tx(A5.px(1.8), 285, 'K_f', 'ty', 15)) + card([["R' = K_mR", 't', 16], ["L' = (K_m/K_f)L", 't', 16], ["C' = C/(K_mK_f)", 'tr', 16], ["ω' = K_fω", 't', 16]], { x: 415, y: 120, w: 205, lh: 38, title: '式 14.86', p: 'q' }),
    p0: { m: 0, f: 0 }, k: 1.8, live: (q, p, t) => { const Z = (m, s) => x => mix(.35, 1, m) * bw4(pw(x - s)), b = .02 * sin(t * 3); q.d('g', A5.ln(Z(0, 0), -1, 6, 260)); q.d('c', A5.ln(Z(p.m + b, p.f), -1, 6, 300)); const y0 = A5.py(.35), y1 = A5.py(mix(.35, 1, p.m)); q.arr('u', A5.px(-.4), y0, A5.px(-.4), y1); q.arr('v', A5.px(0), 268, A5.px(p.f), 268); q.dot('d', A5.px(p.f), A5.py(.707 * mix(.35, 1, p.m + b))); } },
    [['先用大小尺度把阻抗<b>抬高</b>。電阻只吃這一招。', 'a b cc q1', '', { p: { m: 1 } }], ['再用頻率尺度<b>往右搬</b>。電感：大小乘、頻率除。', 'c q2', '', { p: { f: 3.6 } }], ['電容最特別：<b>兩個都除</b>。', 'q3'], ['只要其中一種，就把另一個設成 1。', 'q4']]);

  /* 8 */
  const s8 = V('先整理一下', 'SUMMARY SO FAR', {
    svg: g('a', axis(a6, { xl: ' ' }) + run('c', 'r') + P('g', 'ly thin')) + card([['R：× K_m', 't', 16], ['L：× K_m，÷ K_f', 't', 16], ['C：÷ K_m，÷ K_f', 'tr', 16], ['ω₀、B：× K_f', 'ty', 16], ['Q：都不變', 'tc', 16]], { x: 420, y: 118, w: 200, lh: 34, p: 'q' }),
    p0: {}, end: 3.49, live: (q, p, t) => { const k = 1 + 2 * (.5 - .5 * cos(t * .9)); q.d('g', A6.ln(x => bp(Q6)(Math.max(.01, x)), 0, 4.3, 260)); go(q, 'c', A6, x => bp(Q6)(Math.max(.01, x) / k), 0, 4.3, 1, 260); q.dot('cd', A6.px(k), A6.py(1)); } },
    [['先整理一下。三種元件怎麼變：', 'a cc q1 q2'], ['電容兩個都除，最容易錯。', 'q3'], ['頻率相關的量只跟 K<sub>f</sub> 有關；Q 兩招都不變（Review Question 14.8）。', 'q4 q5']]);

  /* 9 解謎 */
  const s9 = V('解謎：變成真的電路', 'SOLVING THE PUZZLE', {
    svg: g('a', lad) + g('a', '<g data-l="can">' + can(545, 215) + '</g>' + num('cv', 545, 298, 'tr', 15)) + tx(230, 297, 'K_m = 10^4', 'tc', 16, 'b') + tx(230, 118, 'K_f = 2π × 50 k = π × 10^5', 'ty', 15, 'c'),
    p0: { a: 0, b: 0 }, k: 2.4, live: (q, p, t) => { vals(q, p.a, p.b); const z = mix(1, .16, (p.a * 4 + p.b * 5.5) / 9.5) * (1 + .03 * sin(t * 3)); q.tr('can', 'translate(545 265) scale(' + z.toFixed(3) + ') translate(-545 -265)'); q.txt('cv', q.m.c1.textContent); q.op('lg', .85 + .15 * sin(t * 2)); } },
    [['回到謎題。盯著電路上的數字看。', 'a'], ['1 Ω → 10 kΩ：<b>K<sub>m</sub> = 10<sup>4</sup></b>。電感變大、電容變小。', 'b', '', { p: { a: 1 } }], ['1 rad/s → 50 kHz：<b>K<sub>f</sub> = π × 10<sup>5</sup></b>。電感、電容一起變小。', 'c', '', { p: { b: 1 } }], ['汽水罐變成 243.5 pF，全部買得到！形狀一樣，搬到 50 kHz。', '']]);

  /* 10 收音機 */
  const ST = [560, 640, 710, 800, 880, 960, 1050, 1140, 1230, 1330, 1420, 1540], a10 = { x: 60, y: 125, w: 350, h: 140, X: [500, 1640], Y: [0, 1.15] }, A10 = Ax(a10);
  const s10 = V('應用 1：收音機選台', 'RADIO RECEIVER', {
    svg: g('a', axis(a10, { xt: [[540], [1000], [1600, '1600 kHz']], xl: ' ' }) + P('s', 'fy', ' style="fill-opacity:.4"') ) + g('b', P('o', 'fr', ' style="fill-opacity:.85"') + P('h', 'lc') + knob('kn', 525, 165, 36) + tx(525, 224, '轉旋鈕 = 改電容', 'tm', 13.5) + num('f', 525, 250, 'tr', 16) + num('c', 525, 276, 'tc', 16)) + tx(235, 300, 'C = 1/(4π^2f₀^2L)，L = 1 μH', 't', 15, 'c'),
    p0: {}, end: j => j >= 2 ? 4.5 : 6.73, live: (q, p, t, j) => { const f = j >= 2 ? (t % 6 < 3 ? mix(1600, 540, clamp((t % 6) / 1.2, 0, 1)) : mix(540, 1600, clamp((t % 6 - 3) / 1.2, 0, 1))) : 1070 + 520 * sin(t * .7), H = x => bp(11)(x / f); let a = '', b = ''; ST.forEach((s, i) => { const h = (.55 + .3 * Math.abs(sin(t * (3 + i * .3) + i))) * 121; a += rect(A10.px(s) - 5, A10.py(0), 10, h); if (H(s) > .3) b += rect(A10.px(s) - 5, A10.py(0), 10, h * H(s)); }); q.d('s', a); q.d('o', b || 'M0 0'); q.d('h', A10.ln(H, 505, 1635, 320)); q.knob('kn', (f - 1070) / 530 * 130); q.txt('f', Math.round(f) + ' kHz'); q.txt('c', 'C = ' + fx(1e9 / (4 * PI * PI * f * f * 1e6 * 1e-6), 1) + ' nF'); } },
    [['第一個應用：收音機。天線收到的是上千個電台混在一起。', 'a'], ['用共振電路當帶通，只讓一個過。<b>轉旋鈕就是在改電容</b>。', 'b'], ['Example 14.17：540 kHz 要 86.9 nF，1600 kHz 要 9.9 nF。', 'c']]);

  /* 11 超外差 */
  const s11 = V('超外差：先轉成 455 kHz', 'SUPERHETERODYNE', {
    svg: g('a', flow('i', [[15, 174], [205, 174]], 7, 'y', 3.6) + box(45, 150, 90, 48, '選台放大', null, 'y', 15) + num('f', 90, 135, 'ty', 14.5)) + g('b', box(185, 150, 80, 48, '混頻', null, 'c', 16) + box(175, 240, 100, 44, '本地振盪', null, '', 15) + wire('M225 240 V198') + num('l', 290, 268, 't', 14.5, 'start')) + g('c', wire('M265 174 H320') + box(320, 150, 110, 48, '455 kHz 放大', null, 'r', 15) + flow('o', [[265, 174], [320, 174]], 3, 'r', 3.6) + num('d', 375, 135, 'tr', 14.5)) + g('d', wire('M430 174 H470 M550 174 H570') + box(470, 150, 80, 48, '檢波', null, '', 16) + '<path class="ln" d="M570 162 h12 l18 -16 v56 l-18 -16 h-12 z"/>' + P('sn', 'lr')),
    p0: {}, end: j => j >= 2 ? 7.9 : 3.2, live: (q, p, t, j) => { const f = j >= 2 ? [800, 1000, 1400, 620][Math.floor(t / 2) % 4] : 800; q.flow('i', t * 50); q.flow('o', t * 30); q.txt('f', f + ' kHz'); q.txt('l', f + 455 + ' kHz'); q.m.l.style.textAnchor = 'start'; q.txt('d', f + 455 + ' − ' + f + ' = 455'); const r = 8 + (t * 26) % 14; q.d('sn', 'M' + (602 + r * .3).toFixed(1) + ' ' + (174 - r).toFixed(1) + 'q' + (r * .5).toFixed(1) + ' ' + r.toFixed(1) + ' 0 ' + (2 * r).toFixed(1)); } },
    [['實際的 AM 收音機叫<b>超外差</b>（課本圖 14.62）。選到 800 kHz，先放大。', 'a'], ['跟本地振盪器的 1255 kHz 混在一起，會得到和、差兩個頻率。', 'b'], ['只取差頻 <b>455 kHz</b>。換台時振盪器跟著調，差<b>永遠是 455</b>。', 'c'], ['最後檢波取出聲音，放大推喇叭。後面的電路只要做好一個頻率就行。', 'd']]);

  /* 12 按鍵 */
  const FR = [697, 770, 852, 941], FC = [1209, 1336, 1477], KEY = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  const s12 = V('應用 2：按鍵電話', 'TOUCH-TONE', {
    svg: g('a', '<path class="fr" data-l="hk" style="fill-opacity:.35" d="M0 0"/>' + KEY.map((k, i) => '<rect class="ln" style="stroke-width:1.5" x="' + (110 + (i % 3) * 56) + '" y="' + (128 + Math.floor(i / 3) * 43) + '" width="46" height="34" rx="7"/>' + tx(133 + (i % 3) * 56, 151 + Math.floor(i / 3) * 43, k, 't', 16)).join('')) + g('b', FR.map((f, i) => tx(98, 151 + i * 43, String(f), 'tc', 13.5, null, 'end')).join('') + FC.map((f, i) => tx(133 + i * 56, 119, String(f), 'ty', 13.5)).join('')) + g('c', '<path class="ln2" d="M330 145 H600 M330 195 H600 M330 262 H600"/>' + P('w1', 'lc', ' style="stroke-width:2"') + P('w2', 'ly', ' style="stroke-width:2"') + P('w3', 'lr') + num('n1', 465, 123, 'tc', 13.5) + num('n2', 465, 174, 'ty', 13.5) + num('n3', 465, 226, 'tr', 13.5)),
    p0: {}, end: j => j >= 2 ? 3.2 : 7.7, live: (q, p, t, j) => { const k = j >= 2 ? 5 : [0, 4, 8, 9, 2, 7][Math.floor(t / 1.3) % 6], r = Math.floor(k / 3), c = k % 3, f1 = FR[r], f2 = FC[c]; q.d('hk', 'M' + (110 + c * 56) + ' ' + (128 + r * 43) + 'h46v34h-46z'); let a = '', b = '', s = ''; for (let i = 0; i <= 180; i++) { const x = i / 180, X = (330 + 265 * x).toFixed(1), A = sin(x * f1 / 26 - t * 4), B = sin(x * f2 / 26 - t * 4 * f2 / f1), m = i ? 'L' : 'M'; a += m + X + ' ' + (145 - 13 * A).toFixed(1); b += m + X + ' ' + (195 - 13 * B).toFixed(1); s += m + X + ' ' + (262 - 14 * (A + B)).toFixed(1); } q.d('w1', a); q.d('w2', b); q.d('w3', s); q.txt('n1', f1 + ' Hz'); q.txt('n2', f2 + ' Hz'); q.txt('n3', '電話線上：兩個混在一起'); } },
    [['第二個應用：按鍵電話。12 顆鍵排成 4 列 3 行。', 'a'], ['每一列一個低頻，每一行一個高頻。', 'b'], ['按一顆鍵 = 同時送出兩個音。按 <b>6</b>：770 Hz + 1477 Hz。', 'c']]);

  /* 13 */
  const DET = FR.concat(FC), dY = i => i < 4 ? 115 + i * 27 : 226 + (i - 4) * 27;
  const s13 = V('電話局怎麼聽出你按哪顆', 'HOW IT IS DECODED', {
    svg: g('a', '<path class="ln2" d="M30 200 H125"/>' + P('w', 'lr') + tx(78, 245, '混在一起', 'tr', 14)) + g('b', wire('M125 200 H145 V155 H170 M145 200 V252 H170') + box(170, 134, 80, 42, '低通', null, 'c', 16) + box(170, 231, 80, 42, '高通', null, 'y', 16) + flow('f1', [[125, 200], [145, 200], [145, 155], [170, 155]], 4, 'c', 3.4) + flow('f2', [[125, 200], [145, 200], [145, 252], [170, 252]], 4, 'y', 3.4)) + g('c', DET.map((f, i) => '<path class="ln2" d="M250 ' + (i < 4 ? 155 : 252) + ' L300 ' + dY(i) + '"/>' + '<rect class="ln" style="stroke-width:1.4" x="300" y="' + (dY(i) - 11) + '" width="105" height="22" rx="6"/>' + tx(352, dY(i) + 5, '帶通 ' + f, 't', 13)).join('')) + g('c', DET.map((f, i) => dot('L' + i, i === 1 || i === 6 ? 'dr' : 'di', 7)).join('')) + tx(530, 195, '770 + 1477', 'tr', 18, 'd') + tx(530, 225, '→ 你按了 6', 'tr', 18, 'd'),
    p0: {}, live: (q, p, t) => { let d = ''; for (let i = 0; i <= 90; i++) { const x = i / 90; d += (i ? 'L' : 'M') + (30 + 92 * x).toFixed(1) + ' ' + (200 - 13 * (sin(x * 14 - t * 4) + sin(x * 27 - t * 7.7))).toFixed(1); } q.d('w', d); q.flow('f1', t * 40); q.flow('f2', t * 40); DET.forEach((f, i) => { const on = i === 1 || i === 6; q.dot('L' + i, 425, dY(i)); q.op('L' + i, on ? .65 + .35 * sin(t * 8) : .12); }); } },
    [['電話局收到兩個音混在一起。', 'a'], ['低通、高通先把低的一群、高的一群分開。', 'b'], ['再用七個<b>帶通濾波器</b>，每個只讓一個音過。', 'c'], ['哪兩個亮起來，就知道你按哪顆鍵。', 'd']]);

  /* 14 */
  const a14 = { x: 60, y: 125, w: 300, h: 140, X: [600, 960], Y: [0, 1.15] }, A14 = Ax(a14), NB = [697, 770, 852];
  const s14 = V('Example 14.18：設計 BP2', 'DESIGNING BP2', {
    svg: g('a', axis(a14, { xt: [[697], [770], [852]], xl: 'Hz' }) + P('b', 'fy', ' style="fill-opacity:.45"') + P('m', 'fr', ' style="fill-opacity:.8"')) + g('b', P('h', 'lc') + P('bw', 'lr')) + card([['R = 600 Ω（電話標準）', 't', 15.5], ['B = 2π(852 - 697) = 973.89', 't', 15], ['L = R/B = 0.616 H', 'tr', 16.5], ['C = 1/(ω₀^2L) = 69.36 nF', 'tr', 16]], { x: 390, y: 122, w: 230, lh: 38, p: 'q' }),
    p0: { q: 1.6, f: 850 }, k: 1.8, live: (q, p, t) => { const H = f => bp(p.q)(f / p.f); q.d('h', A14.ln(H, 602, 958, 240)); let a = '', b = 'M0 0'; NB.forEach((f, i) => { const h = 112 * (.9 + .1 * sin(t * (4 + i))); if (i === 1) { a += rect(A14.px(f) - 8, A14.py(0), 16, h); b = rect(A14.px(f) - 8, A14.py(0), 16, h * H(f)); } else a += rect(A14.px(f) - 8, A14.py(0), 16, h); }); q.d('b', a); q.d('m', b); const k = 1 / (2 * p.q), w = s => clamp(p.f * (s * k + sq(k * k + 1)), 602, 958); q.d('bw', 'M' + A14.px(w(-1)).toFixed(1) + ' ' + A14.py(.707).toFixed(1) + 'H' + A14.px(w(1)).toFixed(1)); } },
    [['BP2 要讓 770 Hz 過、擋隔壁兩個音。電話電路標準用 600 Ω。', 'a cc q1'], ['先放一座帶通的山。頻寬取兩個鄰居之間：973.89 rad/s。', 'b q2'], ['串聯 RLC：B = R/L → <b>L = 0.616 H</b>。寬度對了。', 'q3', '', { p: { q: 4.97 } }], ['ω₀ 決定 C：<b>69.36 nF</b>。山頂對準 770。就是 PART 4 的套路。', 'q4', '', { p: { f: 770 } }]]);

  /* 15、16 分頻 */
  const spk = (x, y, k, n) => '<path class="ln" d="M' + x + ' ' + (y - 14 * k) + ' h' + 14 * k + ' v' + 28 * k + ' h' + -14 * k + ' z"/><g data-l="' + n + '"><path class="l' + (n === 'tw' ? 'c' : 'y') + '" d="M' + (x + 14 * k) + ' ' + (y - 14 * k) + ' l' + 20 * k + ' ' + -16 * k + ' v' + 60 * k + ' l' + -20 * k + ' ' + -16 * k + '"/></g>';
  const a15 = { x: 385, y: 130, w: 205, h: 115, X: [-1.5, 1.5], Y: [0, 1.15] }, A15 = Ax(a15);
  const xo = g('a', '<circle class="ln" cx="45" cy="205" r="17"/><path class="ly" style="stroke-width:1.8" d="M36 205 q4.5 -8 9 0 t9 0"/>' + wire('M62 205 H90 V150 H115 M90 205 V260 H115') + tx(45, 245, '擴大機', 't', 13.5)) + g('b', el('c', 115, 150, 205, 150, 'C') + wire('M205 150 H235') + spk(235, 150, .8, 'tw') + tx(285, 155, '高音', 'tc', 15, null, 'start') + flow('f1', [[90, 205], [90, 150], [235, 150]], 8, 'c', 3.4)) + g('c', el('l', 115, 260, 205, 260, 'L') + wire('M205 260 H235') + spk(235, 260, 1.15, 'wo') + tx(295, 265, '低音', 'ty', 15, null, 'start') + flow('f2', [[90, 205], [90, 260], [235, 260]], 8, 'y', 4.4));
  const goX = (q, t) => { q.flow('f1', 5 * sin(t * 22)); q.flow('f2', 16 * sin(t * 4)); q.tr('tw', 'translate(' + (1.8 * sin(t * 30)).toFixed(1) + ' 0)'); q.tr('wo', 'translate(' + (5 * sin(t * 6)).toFixed(1) + ' 0)'); };
  const s15 = V('應用 3：分頻網路', 'CROSSOVER NETWORK', {
    svg: xo + g('b', axis(a15, { left: 1, xl: 'f', yl: '|H|' }) + run('h', 'c')) + g('c', run('l', 'y') + P('v', 'li dl') + tx(A15.px(0), 268, '分頻點', 'tr', 15)),
    p0: {}, live: (q, p, t) => { goX(q, t); const u = sweep(t, 3, 1); go(q, 'h', A15, x => hi(pw(x)), -1.5, 1.5, u); go(q, 'l', A15, x => lo(pw(x)), -1.5, 1.5, u); q.d('v', 'M' + A15.px(0) + ' ' + A15.py(.707) + 'V' + A15.py(0)); } },
    [['第三個應用：音響。一個喇叭很難把低音、高音都放好，所以分成兩路。', 'a'], ['上面 C 串<b>高音</b>喇叭：高通，只讓高頻過。', 'b'], ['下面 L 串<b>低音</b>喇叭：低通。兩個截止頻率設成一樣，叫分頻點。', 'c']]);
  const s16 = V('Example 14.19：分頻點 2.5 kHz', 'CROSSOVER AT 2.5 kHz', {
    svg: xo.replace(/data-k="[bc]"/g, 'data-k="a"') + card([['喇叭都當 6 Ω', 't', 15.5], ['ω_c = 2π × 2500', 't', 15.5], ['C = 1/(ω_cR_1) = 10.61 μF', 'tc', 15.5], ['L = R_2/ω_c = 382 μH', 'ty', 16]], { x: 365, y: 122, w: 250, lh: 38, p: 'q' }),
    p0: {}, live: (q, p, t) => goX(q, t) },
    [['課本 Example 14.19：喇叭都當成 6 Ω 的電阻，分頻點 2.5 kHz。', 'a cc q1 q2'], ['高通 ω<sub>c</sub> = 1/R₁C → <b>C = 10.61 μF</b>。', 'q3'], ['低通 ω<sub>c</sub> = R₂/L → <b>L = 382 μH</b>。', 'q4']]);

  /* 17 */
  const a17 = { x: 60, y: 115, w: 270, h: 125, X: [-1, 6], Y: [0, 1.15] }, A17 = Ax(a17);
  const s17 = V('恍然大悟', 'GOT IT', {
    svg: g('a', axis(a17, { xl: 'ω', left: 1 }) + P('g', 'ly thin') + P('c', 'lr') + dot('d', 'dy', 6)) + card([['法拉級 → pF 級', 'tr', 17], ['用 1 Ω、1 rad/s 先算好', 't', 15.5], ['最後再縮放到真的值', 't', 15.5]], { x: 365, y: 112, w: 250, lh: 38, p: 'q' }),
    p0: {}, end: 3.2, live: (q, p, t) => { const s = 5.5 * clamp((t % 5) / 2.6, 0, 1); q.d('g', A17.ln(Bw(0), -1, 6, 240)); q.d('c', A17.ln(Bw(s), -1, 6, 280)); q.dot('d', A17.px(s), A17.py(.707)); } },
    [['謎題解開：兩個尺度一起用，法拉級的電容變成 pF 級。', 'a cc q1'], ['設計時用 1 Ω、1 rad/s 好算，最後再縮放。', 'q2 q3'], ['CH14 讀完了！去章末題刷題吧。', '']]);

  W.mount('#story', { id: 'ch14p5', title: 'CH14 PART 5 尺度變換與應用', after: '#scl', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17] });
})();
