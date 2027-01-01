/* 電路學 CH14 PART 3 故事（14.5 串聯共振、14.6 並聯共振）—— 會動版（做法見 .claude/skills/live-story）
   謎題（課本 Example 14.7）：電源只有 20 V，共振時電感上卻有 500 V？
   答案：共振時 Z = R → 電流 = 20/2 = 10 A；電感電壓 = 10 × ω₀L = 10 × 50 = 500 V = QV_m，電容上也有 500 V，兩個反相抵消。
   顏色：黃＝電壓、青＝電流、紅＝結果（剩下的電抗、尖峰、功率），墨色＝元件、電抗 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W) return;
  const { V, Ax, P, dot, arr, num, fx, g, tx, box, card, el, wire, flow, knob, axis, sweep, mix, clamp, run, go } = W;
  const cos = Math.cos, sin = Math.sin, PI = Math.PI, sq = Math.sqrt;
  const I = Q => u => u < .01 ? 0 : 1 / sq(1 + Q * Q * Math.pow(u - 1 / u, 2)), ph = (u, Q) => Math.atan(Q * (u - 1 / u));
  /* 串聯 RLC：左上角 (x, 150)，寬 270、高 120；電流點走一圈 */
  const loop = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  const ser = (x, y, n) => el('vs', x, y, x, y + 115, '', {}) + el('r', x, y, x + 85, y, 'R') + el('l', x + 85, y, x + 175, y, 'L') + el('c', x + 175, y, x + 260, y, 'C') + wire('M' + (x + 260) + ' ' + y + ' V' + (y + 115) + ' H' + x) + '<g data-l="fg">' + flow(n || 'i', loop(x, y, 260, 115), 22, 'c', 3.8) + '</g>';
  /* 交流電流：點來回晃 */
  const ac = (q, n, t, a, w) => q.flow(n, a * sin(t * (w || 4)));
  const bar = (x, y0, h, wd) => 'M' + x + ' ' + y0 + 'h' + wd + 'v' + (-Math.max(.5, h)).toFixed(1) + 'h' + (-wd) + 'z';

  /* 1 */
  const s1 = V('20 V 的電源，500 V 的電感？', 'THE PUZZLE', {
    svg: g('a', ser(65, 150) + tx(98, 212, '20 V', 'ty', 15, null, 'start')) + g('b', tx(195, 292, 'R = 2 Ω、L = 1 mH、C = 0.4 μF', 't', 14)) + g('c', '<path class="ln" style="stroke-width:1.4" d="M400 280 H610"/>' + P('b1', 'fy', ' style="fill-opacity:.7"') + tx(438, 298, '電源', 't', 13.5) + tx(438, 262, '20 V', 'ty', 14)) + g('d', P('b2', 'fy', ' style="fill-opacity:.7"') + tx(550, 298, '電感', 't', 13.5) + num('v', 550, 0, 'tr', 17)),
    p0: { h: 0 }, k: 1.6, live: (q, p, t) => { ac(q, 'i', t, 10); q.d('b1', bar(416, 280, 6, 44)); const h = p.h * 145 * (.97 + .03 * sin(t * 6)); q.d('b2', bar(528, 280, h, 44)); q.m.v.setAttribute('y', (272 - h).toFixed(1)); q.txt('v', Math.round(500 * p.h) + ' V'); } },
    [['課本 Example 14.7：串聯 RLC，電源振幅 20 V。', 'a'], ['R = 2 Ω、L = 1 mH、C = 0.4 μF。', 'b'], ['頻率調到 50 krad/s，量電感兩端……', 'c'], ['<b>500 V</b>，電源的 25 倍！能量是從哪裡來的？', 'd', '', { p: { h: 1 } }]]);

  /* 2 電抗箭頭 */
  const X0 = 175, Y0 = 205;
  const reactSvg = '<path class="ln2" d="M85 205 H285 M175 112 V300"/>';
  const react = (q, u) => { const l = 42 * u, c = 42 / u; q.arr('xl', 130, Y0, 130, Y0 - l); q.arr('xc', 175, Y0, 175, Y0 + c); q.arr('xn', 230, Y0, 230, Y0 - (l - c)); q.dot('xd', 230, Y0); q.txt('w', 'ω = ' + fx(u, 2) + ' ω₀'); };
  const s2 = V('先複習：L 和 C 方向相反', 'RECAP: REACTANCE', {
    svg: reactSvg + g('a', arr('xl', 'i', 4) + tx(118, 158, 'ωL', 't', 14, null, 'end')) + g('b', arr('xc', 'i', 4) + tx(163, 262, '1/ωC', 't', 14, null, 'end')) + g('c', arr('xn', 'r', 5) + dot('xd', 'dr', 4) + tx(244, 200, '剩下的', 'tr', 14, null, 'start') + num('w', 175, 108, 't', 14)) + card([['電感：Z = jωL（往上）', 't', 15.5], ['電容：Z = -j/ωC（往下）', 't', 15.5], ['加起來：j(ωL - 1/ωC)', 'tr', 16], ['有可能剛好變 0！', 'tr', 16]], { x: 330, y: 125, w: 280, lh: 38, p: 'q' }),
    p0: {}, end: 6.98, live: (q, p, t) => react(q, Math.pow(2, .95 * sin(t * .9))) },
    [['CH9 的阻抗：電感是 +j，頻率越高越大。', 'a cc q1'], ['電容是 −j，跟電感<b>方向相反</b>，頻率越高越小。', 'b q2'], ['串起來，剩下的是 ωL − 1/ωC（紅色）。', 'c q3'], ['兩個一大一小……看紅箭頭，<b>有一瞬間剛好是 0</b>！', 'q4']]);

  /* 3 鞦韆 */
  const swing = (x, n) => '<path class="ln" d="M' + (x - 55) + ' 275 L' + (x - 30) + ' 118 H' + (x + 30) + ' L' + (x + 55) + ' 275" style="opacity:.45"/><g data-l="' + n + '"><path class="ln" d="M' + x + ' 118 V232"/><path class="ln" style="stroke-width:5" d="M' + (x - 16) + ' 234 H' + (x + 16) + '"/><circle class="dy" cx="' + x + '" cy="207" r="11"/><path class="ly" style="stroke-width:6" d="M' + x + ' 219 V230"/></g>';
  const s3 = V('比喻：盪鞦韆', 'ANALOGY: A SWING', {
    svg: g('a', swing(180, 's1') + arr('p1', 'r', 4) + tx(180, 298, '照它的節奏推', 'tr', 15)) + g('b', swing(460, 's2') + arr('p2', 'r', 4) + tx(460, 298, '節奏亂推', 't', 15)),
    p0: {}, end: 6.38, live: (q, p, t) => { const T = t % 10, w = 3.2, A = Math.min(44, 6 + T * 6.5), a = A * sin(w * T); q.tr('s1', 'rotate(' + a.toFixed(1) + ' 180 118)'); const v = cos(w * T); if (v > .8) q.arr('p1', 82 + 18 * v, 190, 112 + 18 * v, 190); else q.arr('p1', 0, 0, 0, 0); const b = 9 * sin(w * T) - 8 * sin(w * 1.6 * T); q.tr('s2', 'rotate(' + b.toFixed(1) + ' 460 118)'); const z = sin(w * 1.6 * T); if (z > .75) q.arr('p2', 362 + 18 * z, 190, 392 + 18 * z, 190); else q.arr('p2', 0, 0, 0, 0); } },
    [['盪鞦韆：每個鞦韆都有自己的節奏。照它的節奏推，輕輕推也越盪越高。', 'a'], ['這就是<b>共振</b>。', ''], ['節奏不對，用力推也盪不高。電路裡的 L、C 也有自己「最喜歡」的頻率。', 'b']]);

  /* 4 */
  const a4 = { x: 90, y: 118, w: 330, h: 160, X: [0, 2.3], Y: [0, 2.2] }, A4 = Ax(a4);
  const s4 = V('兩條電抗交在一點', 'WHERE THEY MEET', {
    svg: g('a', axis(a4, { xl: 'ω', yl: '電抗大小' }) + P('l', 'li') + dot('dl', 'di', 5) + tx(414, 134, 'ωL', 't', 15, null, 'end')) + g('b', P('c', 'li', ' style="stroke-dasharray:7 6"') + dot('dc', 'di', 5) + tx(180, 134, '1/ωC', 't', 15, null, 'start')) + g('c', P('gap', 'lr') + dot('x', 'dr', 7) + P('v', 'li dl') + tx(A4.px(1), 297, 'ω₀', 'tr', 16)) + g('a', knob('kn', 530, 180, 34) + tx(530, 245, '頻率旋鈕', 'tm', 13.5) + num('w', 530, 270, 't', 14)),
    p0: { s: 0 }, end: 6.98, live: (q, p, t) => { const u = mix(1.15 + .8 * sin(t * .9), 1, p.s); q.d('l', A4.ln(x => x, 0, 2.15)); q.d('c', A4.ln(x => 1 / Math.max(.01, x), .455, 2.25)); q.dot('dl', A4.px(u), A4.py(Math.min(2.2, u))); q.dot('dc', A4.px(u), A4.py(Math.min(2.2, 1 / u))); q.d('gap', 'M' + A4.px(u).toFixed(1) + ' ' + A4.py(Math.min(2.2, u)).toFixed(1) + 'V' + A4.py(Math.min(2.2, 1 / u)).toFixed(1)); q.dot('x', A4.px(1), A4.py(1)); q.m.x.setAttribute('r', (7 + 1.6 * sin(t * 4)).toFixed(1)); q.d('v', 'M' + A4.px(1) + ' ' + A4.py(1) + 'V' + A4.py(0)); q.knob('kn', (u - 1) * 130); q.txt('w', 'ω = ' + fx(u, 2) + ' ω₀'); } },
    [['轉頻率旋鈕。電感的電抗 ωL：頻率越高越大。', 'a'], ['電容的電抗 1/ωC：頻率越高越小。', 'b'], ['紅色是兩個的差距。', 'c'], ['差距變 0 的地方，叫<b>共振頻率 ω₀</b>。', '', '', { p: { s: 1 } }]]);

  /* 5 */
  const s5 = V('共振頻率', 'RESONANT FREQUENCY', {
    svg: reactSvg + arr('xl', 'i', 4) + arr('xc', 'i', 4) + arr('xn', 'r', 5) + dot('xd', 'dr', 5) + tx(118, 158, 'ωL', 't', 14, 'a', 'end') + tx(163, 262, '1/ωC', 't', 14, 'a', 'end') + g('a', num('w', 175, 108, 't', 14)) + card([['虛部：ωL - 1/ωC = 0', 't', 16], ['ω₀ = 1/√(LC)', 'tr', 19], ['f₀ = 1/(2π√(LC))', 't', 16], ['Ex 14.7：50 krad/s', 'tr', 16]], { x: 330, y: 125, w: 280, lh: 38, p: 'q' }),
    p0: { u: 1.7 }, k: 1.6, live: (q, p, t) => react(q, p.u * (1 + (p.u > 1.05 ? .1 : 0) * sin(t * 2)) * (p.u <= 1.05 ? 1 + .012 * sin(t * 3) : 1)) },
    [['<b>共振</b>：阻抗（轉移函數）的虛部 = 0。把頻率轉到紅箭頭消失。', 'a cc q1', '', { p: { u: 1 } }], ['解出來 ω₀ = 1/√(LC)，跟 R 無關。', 'q2'], ['換成 Hz 要除以 2π。', 'q3'], ['謎題的電路：1/√(10<sup>−3</sup> × 0.4 × 10<sup>−6</sup>) = 50 krad/s，就是題目調的那個。', 'q4']]);

  /* 6 */
  const a6 = { x: 60, y: 125, w: 290, h: 150, X: [0, 6], Y: [-1.15, 1.15] }, A6 = Ax(a6);
  const s6 = V('共振時發生什麼事', 'AT RESONANCE', {
    svg: g('a', '<path class="ln2" d="M60 200 H355"/>' + P('v', 'ly') + P('i', 'lc') + dot('dv', 'dy') + dot('di', 'dc') + tx(75, 116, '黃：電壓', 'ty', 14, null, 'start') + tx(175, 116, '青：電流', 'tc', 14, null, 'start') + num('w', 330, 116, 't', 14)) + card([['Z = R，最小', 't', 16], ['V 和 I 同相，pf = 1', 't', 16], ['電流最大 20/2 = 10 A', 'tc', 16], ['L、C 的電壓可以很大', 'tr', 16]], { x: 385, y: 125, w: 230, lh: 38, p: 'q' }),
    p0: { u: .6 }, k: 1.6, live: (q, p, t) => { const w = 2.4, m = I(1.4)(p.u), f = ph(p.u, 1.4), v = x => .95 * sin(w * (x - t)), i = x => .85 * m * sin(w * (x - t) + f); q.d('v', A6.ln(v, 0, 5.95)); q.d('i', A6.ln(i, 0, 5.95)); q.dot('dv', A6.px(5.95), A6.py(v(5.95))); q.dot('di', A6.px(5.95), A6.py(i(5.95))); q.txt('w', 'ω = ' + fx(p.u, 2) + ' ω₀'); } },
    [['還沒共振：電流又小、又跟電壓對不齊。', 'a'], ['轉到 ω₀。虛部沒了，Z 只剩 R：串聯的 LC 像一條<b>短路線</b>。', 'cc q1', '', { p: { u: 1 } }], ['只剩電阻，電壓和電流<b>同相</b>，功率因數 1。', 'q2'], ['|Z| 最小 → 電流最大：20 V ÷ 2 Ω = 10 A。', 'q3'], ['還有一件怪事：L、C 上的電壓可以比電源大很多——等一下解謎。', 'q4']]);

  /* 7 */
  const a7 = { x: 80, y: 125, w: 320, h: 145, X: [0, 2], Y: [0, 1.15] }, A7 = Ax(a7), f7 = I(4);
  const s7 = V('掃頻率：電流的曲線', 'THE RESPONSE CURVE', {
    svg: g('a', axis(a7, { xl: 'ω', yl: '|I|' }) + run('c', 'c') + knob('kn', 530, 165, 32) + tx(530, 225, '頻率旋鈕', 'tm', 13.5) + '<g data-l="fg">' + flow('i', [[455, 262], [605, 262]], 10, 'c', 4) + '</g>' + tx(530, 292, '電流大小', 'tc', 14)) + g('b', P('pk', 'li dl') + tx(A7.px(1), 290, 'ω₀', 'tr', 16) + tx(A7.px(1), 114, '最高 V_m/R', 'tr', 14)),
    p0: { z: 1 }, live: (q, p, t) => { const u = sweep(t, 5, .8), x = .02 + 1.96 * u; go(q, 'c', A7, f7, .02, 1.98, u, 220); q.knob('kn', (x - 1) * 130); q.d('pk', 'M' + A7.px(1) + ' ' + A7.py(1) + 'V' + A7.py(0)); q.flow('i', (3 + 20 * f7(x)) * sin(t * 5)); q.op('fg', .15 + .85 * f7(x)); } },
    [['慢慢轉頻率，看電流多大。', 'a'], ['在 ω₀ 最高，剛好 V<sub>m</sub>/R。', 'b'], ['往兩邊走，虛部變大，電流變小——<b>一座山</b>。', '']]);

  /* 8 半功率 */
  const Q8 = 2.5, a8 = 1 / (2 * Q8), u1 = -a8 + sq(a8 * a8 + 1), u2 = a8 + sq(a8 * a8 + 1), f8 = I(Q8);
  const s8 = V('半功率頻率', 'HALF-POWER FREQUENCIES', {
    svg: g('a', axis(a7, { xl: 'ω', yl: '|I|' }) + P('c', 'lc') + dot('d', 'dr', 6) + '<path class="ln" style="stroke-width:1.4" d="M470 275 H600"/>' + P('bi', 'fc', ' style="fill-opacity:.65"') + P('bp', 'fr', ' style="fill-opacity:.65"') + num('ti', 502, 0, 'tc', 14) + num('tp', 567, 0, 'tr', 14) + tx(502, 293, '電流', 'tc', 13.5) + tx(567, 293, '功率', 'tr', 13.5)) + g('b', P('h', 'li dl') + tx(74, A7.py(.707) + 4, '0.707', 'tm', 12, null, 'end') + tx(A7.px(u1), 288, 'ω₁', 'tr', 15) + tx(A7.px(u2), 288, 'ω₂', 'tr', 15)) + g('c', P('bw', 'lr') + tx(A7.px(1), A7.py(.707) + 30, 'B', 'tr', 17)),
    p0: { u: 1 }, k: 2, end: j => j === 2 ? 5.24 : 3.2, live: (q, p, t, j) => { const x = j === 2 ? mix(u1, u2, .5 + .5 * sin(t * 1.5)) : p.u, m = f8(x); q.d('c', A7.ln(f8, .02, 1.98, 200)); q.dot('d', A7.px(x), A7.py(m)); q.d('bi', bar(482, 275, 140 * m, 40)); q.d('bp', bar(547, 275, 140 * m * m, 40)); q.m.ti.setAttribute('y', (268 - 140 * m).toFixed(1)); q.m.tp.setAttribute('y', (268 - 140 * m * m).toFixed(1)); q.txt('ti', fx(m, 2)); q.txt('tp', fx(m * m, 2)); const Y = A7.py(.707); q.d('h', 'M' + A7.px(0) + ' ' + Y + 'H' + A7.px(u2) + 'M' + A7.px(u1).toFixed(1) + ' ' + Y + 'V' + A7.py(0) + 'M' + A7.px(u2).toFixed(1) + ' ' + Y + 'V' + A7.py(0)); q.d('bw', 'M' + A7.px(u1).toFixed(1) + ' ' + (Y + 9) + 'H' + A7.px(u2).toFixed(1)); } },
    [['功率跟電流的<b>平方</b>走。山頂：電流 1，功率 1。', 'a'], ['電流剩 0.707 倍時，功率剛好剩<b>一半</b>。山的兩邊各有一個：ω₁、ω₂，叫<b>半功率頻率</b>（就是 −3 dB）。', 'b', '', { p: { u: u1 } }], ['兩個的距離叫<b>頻寬</b> B = ω₂ − ω₁：山有多寬。', 'c']]);

  /* 9 */
  const a9 = { x: 70, y: 125, w: 240, h: 145, X: [0, 2], Y: [0, 1.15] }, A9 = Ax(a9);
  const s9 = V('頻寬怎麼算', 'BANDWIDTH', {
    svg: g('a', axis(a9, { xl: 'ω', yl: '|I|/最大值' }) + P('c', 'lc') + P('h', 'lr') + dot('d1', 'dr') + dot('d2', 'dr') + num('r', 190, 300, 't', 15)) + card([['半功率：|Z| = √2 R', 't', 15], ['ω_1、ω_2 = ∓R/2L + √((R/2L)^2 + 1/LC)', 't', 13], ['B = ω_2 - ω_1 = R/L', 'tr', 18], ['ω₀ = √(ω_1ω_2)', 't', 15], ['Ex 14.7：B = 2 krad/s', 'tr', 15]], { x: 345, y: 118, w: 275, lh: 34, p: 'q' }),
    p0: { r: .25, z: 0 }, end: 4.83, live: (q, p, t) => { const r = mix(p.r, .45 + .3 * sin(t * 1.3), p.z), k = r / 2, a = -k + sq(k * k + 1), b = k + sq(k * k + 1); q.d('c', A9.ln(I(1 / r), .02, 1.98, 220)); q.d('h', 'M' + A9.px(a).toFixed(1) + ' ' + A9.py(.707).toFixed(1) + 'H' + A9.px(b).toFixed(1)); q.dot('d1', A9.px(a), A9.py(.707)); q.dot('d2', A9.px(b), A9.py(.707)); q.txt('r', 'R ' + (r > .5 ? '大 → 寬' : r < .3 ? '小 → 窄' : '變大變小')); } },
    [['半功率 = 電流 ÷ √2 = 阻抗變 √2 倍。', 'a cc q1', '', { p: { z: 1 } }], ['解二次方程得到兩個頻率（式 14.33）。', 'q2'], ['相減：<b>B = R/L</b>（只適用串聯 RLC）。R 越大，山越寬。', 'q3'], ['共振頻率是兩個半功率頻率的幾何平均。', 'q4'], ['謎題的電路：2/10<sup>−3</sup> = 2 krad/s。', 'q5']]);

  /* 10 Q */
  const s10 = V('品質因數 Q：山有多尖', 'QUALITY FACTOR', {
    svg: g('a', axis(a7, { xl: 'ω', yl: '|I|' }) + P('g1', 'lc thin') + P('g2', 'lc thin') + run('c', 'c') + num('q', 530, 160, 'tr', 22) + num('w', 530, 195, 't', 15)) + g('b', tx(530, 235, 'Q = ω₀/B', 'tr', 19)),
    p0: { q: 1.2 }, k: 1.8, live: (q, p, t) => { q.d('g1', A7.ln(I(1.2), .02, 1.98, 200)); q.d('g2', p.q > 3 ? A7.ln(I(4), .02, 1.98, 200) : 'M0 0'); go(q, 'c', A7, I(p.q), .02, 1.98, sweep(t, 3.6, .8), 400); q.txt('q', 'Q = ' + fx(p.q)); q.txt('w', p.q < 2 ? '寬、鈍' : p.q < 8 ? '窄一點' : '又窄又尖'); } },
    [['同樣的 ω₀，山可以很寬……', 'a'], ['也可以比較窄……', '', '', { p: { q: 4 } }], ['或很尖。', '', '', { p: { q: 15 } }], ['描述「多尖」的數字叫<b>品質因數 Q</b> = ω₀/B。越大越挑頻率。', 'b']]);

  /* 11 能量 */
  const s11 = V('Q 的公式', 'Q FORMULAS', {
    svg: g('a', '<path class="ln" style="stroke-width:1.4" d="M60 270 H300"/>' + P('el', 'fc', ' style="fill-opacity:.7"') + P('ec', 'fy', ' style="fill-opacity:.7"') + P('er', 'fr', ' style="fill-opacity:.7"') + tx(100, 290, 'L 存的', 'tc', 14) + tx(180, 290, 'C 存的', 'ty', 14) + tx(260, 290, 'R 燒掉的', 'tr', 14)) + card([['Q = 2π × 存的 ÷ 每週期燒的', 't', 14.5], ['串聯：Q = ω₀L/R', 'tr', 17], ['Q = ω₀/B', 'tr', 17], ['Ex 14.7：50/2 = 25', 't', 15.5], ['高 Q：ω_1、ω_2 ≈ ω₀ ∓ B/2', 't', 14.5]], { x: 335, y: 118, w: 280, lh: 34, p: 'q' }),
    p0: { r: .35 }, live: (q, p, t) => { const a = t * 2.6, s = sin(a) * sin(a); q.d('el', bar(78, 270, 140 * s, 44)); q.d('ec', bar(158, 270, 140 * (1 - s), 44)); q.d('er', bar(238, 270, 140 * p.r * (.9 + .1 * sin(a * 2)), 44)); } },
    [['L 和 C 把能量丟來丟去，R 一直偷偷燒掉一點。Q 就是<b>存的跟燒掉的比</b>。', 'a cc q1'], ['串聯 RLC：Q = ω₀L/R = 1/(ω₀CR)。R 越小，燒越少，Q 越大。', 'q2', '', { p: { r: .06 } }], ['也等於 ω₀/B。', 'q3'], ['謎題的電路 Q = 25，是高 Q 電路（Q ≥ 10）。', 'q4'], ['高 Q 時，兩個半功率頻率幾乎對稱，直接 ω₀ ∓ B/2。', 'q5']]);

  /* 12 */
  const s12 = V('先整理一下', 'SUMMARY SO FAR', {
    svg: g('a', axis(a7, { xl: 'ω', yl: '|I|' }) + run('c', 'c') + P('v', 'li dl') + tx(A7.px(1), 290, 'ω₀', 'tr', 16)) + g('b', P('h', 'lr') + tx(A7.px(u1) - 14, 290, 'ω₁', 'tr', 15) + tx(A7.px(u2) + 14, 290, 'ω₂', 'tr', 15) + tx(A7.px(u2) + 14, A7.py(.707) + 5, 'B', 'tr', 16)) + tx(420, 150, 'ω₀ = 1/√(LC)', 't', 17, 'a', 'start') + tx(420, 186, 'B = ω₂ − ω₁ = R/L', 't', 17, 'b', 'start') + tx(420, 222, 'Q = ω₀/B = ω₀L/R', 't', 17, 'c', 'start') + tx(420, 262, '（R/L、ω₀L/R 只給串聯）', 'tm', 13.5, 'd', 'start'),
    p0: {}, live: (q, p, t) => { const Y = A7.py(.707); go(q, 'c', A7, f8, .02, 1.98, sweep(t, 3.4, .8), 220); q.d('v', 'M' + A7.px(1) + ' ' + A7.py(1) + 'V' + A7.py(0)); q.d('h', 'M' + A7.px(u1).toFixed(1) + ' ' + Y.toFixed(1) + 'H' + A7.px(u2).toFixed(1)); } },
    [['先整理一下。共振頻率：山頂在哪。', 'a'], ['半功率頻率、頻寬：山有多寬。', 'b'], ['品質因數：山有多尖。', 'c'], ['一個共振電路就用這<b>五個數字</b>描述：ω₀、ω₁、ω₂、B、Q。', 'd']]);

  /* 13 解謎 */
  const a13 = { x: 60, y: 110, w: 300, h: 168, X: [0, 6], Y: [-560, 560] }, A13 = Ax(a13);
  const s13 = V('解謎：500 V 從哪來', 'SOLVING THE PUZZLE', {
    svg: g('a', '<path class="ln2" d="M60 194 H365"/>' + P('r', 'lr', ' style="stroke-width:3.4"') + dot('dr', 'dr') + tx(95, 302, '電源 20 V', 'tr', 14)) + g('b', P('l', 'ly') + dot('dl', 'dy') + tx(200, 302, '實線 V_L', 'ty', 14)) + g('c', P('c', 'ly', ' style="stroke-dasharray:8 6"') + dot('dc', 'dy') + tx(300, 302, '虛線 V_C', 'ty', 14)) + card([['I = 20/2 = 10 A', 'tc', 16], ['V_L = 10 × 50 = 500 V', 'ty', 16], ['V_C = 500 V，方向相反', 'ty', 15], ['V_L + V_C = 0', 'tr', 17]], { x: 390, y: 122, w: 228, lh: 38, p: 'q' }),
    p0: { a: 0 }, k: 1.8, live: (q, p, t) => { const w = 2.2, l = x => -500 * p.a * sin(w * (x - t * .8)), c = x => -l(x), r = x => 20 * cos(w * (x - t * .8)), E = 5.95; q.d('l', A13.ln(l, 0, E)); q.d('c', A13.ln(c, 0, E)); q.d('r', A13.ln(r, 0, E)); q.dot('dl', A13.px(E), A13.py(l(E))); q.dot('dc', A13.px(E), A13.py(c(E))); q.dot('dr', A13.px(E), A13.py(r(E))); } },
    [['共振時電流 10 A，電阻上剛好是全部的 20 V（紅色小波）。', 'a cc q1'], ['電感上：10 A × ω₀L（50 Ω）= <b>500 V</b>，就是 Q × 電源。', 'b q2', '', { p: { a: 1 } }], ['電容上也是 500 V，但方向<b>相反</b>：一個在山頂，另一個在谷底。', 'c q3'], ['兩個加起來永遠是 0，電源完全看不到它們。', 'q4'], ['能量在 L 和 C 之間來回搬，電源只要補電阻燒掉的那一點。', '']]);

  /* 14 並聯 */
  const s14 = V('並聯 RLC：對偶', 'PARALLEL RLC', {
    svg: g('a', wire('M80 130 H380 M80 260 H380') + '<path class="ln" d="M80 130 V178 M80 212 V260"/><circle class="ln" cx="80" cy="195" r="17"/><path class="lc" d="M80 206 V186 m-5 6 l5 -7 l5 7"/>' + tx(52, 200, 'I_s', 'tc', 15, null, 'end') + el('r', 180, 130, 180, 260, 'R') + el('l', 280, 130, 280, 260, 'L', { lx: -50, a: 'end' }) + el('c', 380, 130, 380, 260, 'C', { lx: -48, a: 'end' }) + '<g data-l="f1">' + flow('m', [[80, 260], [80, 130], [180, 130], [180, 260], [80, 260]], 14, 'c', 3.8) + '</g>') + g('c', '<g data-l="f2">' + flow('n', loop(280, 130, 100, 130), 14, 'r', 3.8) + '</g>' + tx(330, 285, 'L、C 自己繞圈', 'tr', 14)) + g('b', tx(520, 145, 'Y = 1/R + j(ωC − 1/ωL)', 't', 15.5) + tx(520, 178, '虛部 = 0', 't', 15) + tx(520, 210, 'ω₀ = 1/√(LC)', 'tr', 18)) + tx(520, 252, '電壓最大 = I_mR', 'ty', 16, 'c'),
    p0: {}, live: (q, p, t) => { q.flow('m', 26 * sin(t * 3)); q.flow('n', 60 * cos(t * 3)); } },
    [['把 R、L、C 改成並聯，用電流源推。', 'a'], ['並聯看<b>導納</b>：虛部 = 0，一樣得到 ω₀ = 1/√(LC)。', 'b'], ['共振時 L、C 的電流<b>自己繞圈</b>，電源的電流全部走 R，電壓最大。', 'c']]);

  /* 15 對照 */
  const a15 = x => ({ x, y: 122, w: 200, h: 68, X: [0, 2], Y: [0, 1.15] }), A15 = Ax(a15(80)), B15 = Ax(a15(365));
  const s15 = V('串聯、並聯對照', 'SERIES VS PARALLEL', {
    svg: g('a', axis(a15(80), { xl: ' ' }) + axis(a15(365), { xl: ' ' }) + P('s', 'lc') + P('p', 'ly') + tx(195, 112, '串聯：看電流', 'tc', 14, null, 'start') + tx(480, 112, '並聯：看電壓', 'ty', 14, null, 'start') + num('r', 322, 160, 't', 15)) + g('b', tx(180, 220, 'Q = ω₀L/R', 't', 16) + tx(465, 220, 'Q = R/(ω₀L)', 't', 16)) + g('c', tx(180, 250, 'B = R/L', 't', 16) + tx(465, 250, 'B = 1/(RC)', 't', 16)) + g('d', tx(180, 282, 'V_L = V_C = QV_m', 'ty', 16) + tx(465, 282, 'I_L = I_C = QI_m', 'tc', 16)),
    p0: {}, end: 5.71, live: (q, p, t) => { const r = Math.pow(2, 1.6 * sin(t * 1.1)); q.d('s', A15.ln(I(3.2 / r), .02, 1.98, 260)); q.d('p', B15.ln(I(3.2 * r), .02, 1.98, 260)); q.txt('r', r > 1.3 ? 'R 大' : r < .77 ? 'R 小' : 'R'); } },
    [['並聯是串聯的<b>對偶</b>：R → 1/R、L ↔ C 互換。R 變大：一個變寬、一個變尖。', 'a'], ['並聯的 Q = R/(ω₀L)：R <b>越大</b>越尖（串聯剛好相反）。', 'b'], ['頻寬 B = 1/RC。', 'c'], ['串聯放大電壓、並聯放大電流（課本表 14.4）。', 'd']]);

  /* 16 */
  const s16 = V('Example 14.8：超級尖', 'A VERY HIGH Q', {
    svg: g('a', axis(a9, { xl: 'ω', yl: '|V|' }) + run('c', 'y')) + tx(190, 298, '頻寬只有共振頻率的 1/1600', 'tr', 14, 'd') + card([['R = 8 kΩ、L = 0.2 mH、C = 8 μF', 't', 13.5], ['ω₀ = 1/√(LC) = 25 krad/s', 't', 15], ['Q = 8000/5 = 1600', 'tr', 17], ['B = ω₀/Q = 15.6 rad/s', 't', 15.5], ['ω_1、ω_2 = 25,000 ∓ 7.8', 't', 15]], { x: 345, y: 118, w: 270, lh: 34, p: 'q' }),
    p0: { q: 2 }, k: 1.6, live: (q, p, t) => go(q, 'c', A9, I(p.q), .5, 1.5, sweep(t, 3, .8), 800) },
    [['Example 14.8：並聯 RLC。', 'a cc q1'], ['共振頻率 25 krad/s。', 'q2'], ['R 很大 → Q = 1600，超高！山變成一根針。', 'q3', '', { p: { q: 120 } }], ['頻寬只有 15.6 rad/s，兩個半功率頻率差一點點。', 'q4 q5 d']]);

  /* 17 */
  const a17 = { x: 75, y: 122, w: 255, h: 150, X: [0, 4], Y: [-.2, .3] }, A17 = Ax(a17), y17 = w => .1 * w - 2 * w / (4 + 4 * w * w);
  const s17 = V('不是標準 RLC 呢？', 'OTHER RESONANT CIRCUITS', {
    svg: g('a', axis(a17, { xt: [[1], [2], [3], [4]], xl: 'ω', yl: 'Im(Y)' }) + P('c', 'li') + dot('d', 'dr', 7) + num('n', 205, 298, 'tr', 15)) + g('x', dot('w', 'dy', 5) + tx(A17.px(2.24) - 10, 190, '2.24 ✗', 'ty', 14, null, 'end')) + card([['定義不變：虛部 = 0', 'tr', 16], ['Y = jω0.1 + 1/10 + 1/(2 + jω2)', 't', 14], ['0.1ω - 2ω/(4 + 4ω^2) = 0', 't', 15], ['ω₀ = 2 rad/s', 'tr', 18]], { x: 360, y: 120, w: 255, lh: 38, title: 'Example 14.9', p: 'q' }),
    p0: { u: .8 }, k: 1.4, live: (q, p, t) => { const x = p.u + (p.u < 1.9 ? .15 * sin(t * 2) : 0); q.d('c', A17.ln(y17, 0, 3.95)); q.dot('d', A17.px(x), A17.py(y17(x))); q.dot('w', A17.px(2.24), A17.py(y17(2.24))); q.txt('n', 'ω = ' + fx(x) + '，虛部 ' + fx(y17(x), 2)); q.m.d.setAttribute('r', (6.5 + 1.2 * sin(t * 4)).toFixed(1)); } },
    [['電感串了一顆電阻，就不是標準的並聯 RLC 了。', 'a'], ['回到定義：<b>輸入阻抗（導納）的虛部 = 0</b>。', 'cc q1'], ['寫出導納、有理化、令虛部 = 0。', 'q2 q3'], ['找它<b>穿過 0 的地方</b>：2 rad/s。', 'q4', '', { p: { u: 2 } }], ['直接套 1/√(LC) 會得到 2.24，那裡虛部不是 0。公式不能亂套。', 'x']]);

  /* 18 */
  const s18 = V('恍然大悟', 'GOT IT', {
    svg: g('a', ser(60, 135) + tx(190, 200, '10 A', 'tc', 18)) + card([['共振 = L、C 抵消，只剩 R', 't', 15.5], ['電感 500 V = Q × 20 V', 'ty', 15.5], ['電容也 500 V，方向相反', 'ty', 15.5], ['Q 越大越尖，越會選台', 'tr', 15.5]], { x: 360, y: 106, w: 255, p: 'q' }),
    p0: {}, live: (q, p, t) => ac(q, 'i', t, 34, 3) },
    [['謎題解開：共振時 L、C 的電抗抵消，Z = R，電流 10 A。', 'a cc q1'], ['電感上 Q × 電源 = 500 V，電容上一樣大但反相，加起來是 0。', 'q2 q3'], ['Q 越大越會挑頻率。下一頁：用這個做濾波器。', 'q4']]);

  W.mount('#story', { id: 'ch14p3', title: 'CH14 PART 3 共振', after: '#sr', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18] });
})();
