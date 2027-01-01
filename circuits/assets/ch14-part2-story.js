/* 電路學 CH14 PART 2 故事（14.4 波德圖）—— 會動版（做法見 .claude/skills/live-story）
   謎題（課本 Example 14.3）：H = 200jω/[(jω + 2)(jω + 10)]，ω 從 0.1 到 1000 要代幾百個點才畫得出來？
   答案：取對數 → 乘法變加法，每個因子都是一條（或兩段）直線，轉角處改斜率就好。
   顏色：黃＝每一塊積木（直線近似）、青＝真正的曲線／箭頭、紅＝加起來的答案 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W) return;
  const { V, Ax, P, dot, arr, num, fx, g, tx, box, card, frac, axis, sweep, mix, clamp, run, go } = W;
  const cos = Math.cos, sin = Math.sin, l10 = Math.log10, pw = x => Math.pow(10, x), DEG = 180 / Math.PI;
  /* 橫軸：x = log10(ω) + 1，0～4 對應 ω = 0.1～1000 */
  const XT = [[0, '0.1'], [1, '1'], [2, '10'], [3, '100'], [4, '1000']], w = x => pw(x - 1), X = v => l10(v) + 1;
  const pA = a => x => -20 * Math.max(0, x - X(a)), pE = a => x => -10 * l10(1 + Math.pow(w(x) / a, 2)), oA = x => 20 * (x - 1), kA = k => () => 20 * l10(k);
  const fA = a => x => -clamp(45 * (x - X(a) + 1), 0, 90), fE = a => x => -Math.atan(w(x) / a) * DEG;
  const H3 = x => 20 + oA(x) + pA(2)(x) + pA(10)(x), E3 = x => 20 + oA(x) + pE(2)(x) + pE(10)(x), F3 = x => 90 + fA(2)(x) + fA(10)(x), G3 = x => 90 + fE(2)(x) + fE(10)(x);
  const wt = x => { const v = w(x); return v < 9.95 ? fx(v, 1) : String(Math.round(v)); };
  const pp = (o, more) => axis(o, Object.assign({ xt: XT, xl: ' ' }, more)) + tx(o.x + o.w + 14, Ax(o).py(0) - 9, 'ω', 'tm', 13);

  /* 1 */
  const a1 = { x: 70, y: 175, w: 320, h: 105, X: [0, 4], Y: [-20, 30] }, A1 = Ax(a1), N1 = 60;
  const s1 = V('要代幾百個點？', 'THE PUZZLE', {
    svg: g('a', tx(105, 134, 'H(ω) =', 't', 17) + frac(235, 128, '200jω', '(jω + 2)(jω + 10)', 'tr', 17)) + g('b', axis(a1, { yt: [[20]], yl: 'dB', xl: 'ω' }) + P('p', 'dc') + dot('d', 'dr', 5)) + g('b', num('n', 505, 180, 'tc', 17) + num('w', 505, 210, 't', 15)) + g('c', tx(505, 250, '0.1 到 1000', 't', 15) + tx(505, 272, '差了一萬倍', 'tr', 15)),
    p0: {}, end: 7.7, live: (q, p, t) => { const n = Math.min(N1, Math.floor((t % 9) / 7.5 * N1) + 1); let d = ''; for (let i = 0; i < n; i++) { const x = 4 * i / (N1 - 1); d += 'M' + (A1.px(x) - 2.2).toFixed(1) + ' ' + A1.py(E3(x)).toFixed(1) + 'a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0'; } q.d('p', d); const x = 4 * (n - 1) / (N1 - 1); q.dot('d', A1.px(x), A1.py(E3(x))); q.txt('n', '已經算了 ' + n + ' 個點'); q.txt('w', 'ω = ' + wt(x)); } },
    [['課本 Example 14.3：要畫這個轉移函數的頻率響應。', 'a'], ['14.2 的做法：一個頻率代一次，算大小、算相位。', 'b'], ['可是頻率範圍從 0.1 到 1000，差了一萬倍……', 'c'], ['有沒有不用代幾百個點、幾分鐘就畫完的方法？有：<b>波德圖</b>。', '']]);

  /* 2 */
  const s2 = V('先複習：分貝', 'RECAP: DECIBELS', {
    svg: g('a', '<path class="ln" style="stroke-width:1.4" d="M55 262 H330"/>' + P('b1', 'fy', ' style="fill-opacity:.6"') + num('t1', 85, 282, 'ty', 14)) + g('b', P('b2', 'fc', ' style="fill-opacity:.6"') + num('t2', 170, 282, 'tc', 14) + P('b3', 'fy', ' style="fill-opacity:.6"') + P('b4', 'fc', ' style="fill-opacity:.6"') + P('ar', 'li dl') + num('t3', 285, 282, 'tr', 14) + num('tt', 285, 118, 'tr', 15)) + card([['H_{dB} = 20 log|H|', 'tr', 17], ['log(A·B) = log A + log B', 't', 16], ['log(A/B) = log A - log B', 't', 16], ['乘、除 → 加、減', 'tr', 16]], { x: 365, y: 120, w: 250, lh: 40, p: 'q' }),
    p0: {}, end: 6.98, live: (q, p, t) => { const A = 6 + 4 * sin(t * .9), B = 2.5 + 1.2 * sin(t * .6 + 1), a = 20 * l10(A), b = 20 * l10(B), k = 4, R = (x, y, h) => 'M' + x + ' ' + y.toFixed(1) + 'h44v' + (-h).toFixed(1) + 'h-44z'; q.d('b1', R(63, 262, a * k)); q.d('b2', R(148, 262, b * k)); q.d('b3', R(263, 262, a * k)); q.d('b4', R(263, 262 - a * k, b * k)); q.d('ar', 'M192 ' + (262 - b * k / 2).toFixed(1) + 'H228L258 ' + (262 - a * k - b * k / 2).toFixed(1)); q.txt('t1', 'A = ' + fx(A)); q.txt('t2', 'B = ' + fx(B)); q.txt('t3', 'A × B = ' + fx(A * B)); q.txt('tt', fx(a) + ' + ' + fx(b) + ' = ' + fx(a + b) + ' dB'); } },
    [['14.3 學過：大小換成分貝，H<sub>dB</sub> = 20 log|H|。', 'a cc q1'], ['log 有個超好用的性質：相乘，變成<b>往上疊</b>。', 'b q2'], ['相除變相減。', 'q3'], ['所以一個「很多括號相乘相除」的 H，取 dB 後就變成一堆東西<b>相加</b>。', 'q4']]);

  /* 3 刻度變形 */
  const s3 = V('對數刻度：每格差 10 倍', 'LOG SCALE', {
    svg: g('a', '<path class="ln" d="M90 200 H560"/>' + ['0.1', '1', '10', '100', '1000'].map((s, i) => '<g data-l="k' + i + '"><path class="ln" d="M0 190 V210"/><g data-l="l' + i + '">' + tx(0, 232, s, 't', 15) + '</g></g>').join('') + dot('d', 'dr', 6) + num('w', 0, 175, 'tr', 15)) + g('b', '<path class="ly" d="M207 150 V142 H312 V150"/>' + tx(260, 132, '一個 decade（10 倍）', 'ty', 14)) + tx(325, 278, '一萬倍，一張紙放得下', 't', 15, 'c'),
    p0: { u: 0 }, k: 1.6, live: (q, p, t) => { const pos = v => mix(100 + v / 1000 * 425, 100 + 106 * X(v), p.u); [.1, 1, 10, 100, 1000].forEach((v, i) => { q.tr('k' + i, 'translate(' + pos(v).toFixed(1) + ',0)'); q.op('l' + i, i === 1 || i === 2 ? clamp(p.u * 3 - 1.6, 0, 1) : 1); }); const v = pw(-1 + 4 * sweep(t, 4, .8)), x = pos(v); q.dot('d', x, 200); q.m.w.setAttribute('x', x.toFixed(1)); q.txt('w', 'ω = ' + (v < 9.95 ? fx(v, 1) : Math.round(v))); } },
    [['普通刻度：0.1、1、10 全部擠在最左邊，看不到。', 'a'], ['把刻度拉開，讓每一格都<b>差 10 倍</b>。', '', '', { p: { u: 1 } }], ['每 10 倍叫一個 <b>decade</b>（十倍頻程）。', 'b'], ['這樣 0.1 到 1000 一萬倍的範圍，一張圖就放得下。', 'c']]);

  /* 4 */
  const a4 = { x: 90, y: 118, w: 330, h: 62, X: [0, 4], Y: [-20, 30] }, A4 = Ax(a4), b4 = { x: 90, y: 214, w: 330, h: 70, X: [0, 4], Y: [-90, 90] }, B4 = Ax(b4);
  const s4 = V('波德圖 = 兩張圖', 'BODE PLOTS', {
    svg: g('a', axis(a4, { yt: [[20]], xl: ' ' }) + run('m', 'r') + tx(520, 142, '大小（dB）', 'tr', 16) + tx(520, 164, '20 log|H|', 'tm', 14)) + g('b', axis(b4, { yt: [[90, '90°'], [-90, '−90°']], xl: 'ω' }) + run('f', 'y') + tx(520, 242, '相位（度）', 'ty', 16)) + g('c', P('v', 'li dl') + tx(520, 282, '橫軸都是對數頻率', 't', 14)),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 4, .8), x = 3.95 * u; go(q, 'm', A4, E3, 0, 3.95, u); go(q, 'f', B4, G3, 0, 3.95, u); q.d('v', 'M' + A4.px(x).toFixed(1) + ' 112V286'); } },
    [['一張畫<b>大小</b>：縱軸用 dB。', 'a'], ['一張畫<b>相位</b>：縱軸用度。', 'b'], ['兩張的橫軸都是對數頻率，合起來叫<b>波德圖</b>（Bode 發明的）。', 'c']]);

  /* 5 */
  const plane5 = (cx, cy, r) => '<path class="ln" style="stroke-width:1.3" d="M' + (cx - 18) + ' ' + cy + ' H' + (cx + r) + ' M' + cx + ' ' + (cy + 14) + ' V' + (cy - r + 10) + '"/>';
  const s5 = V('先化成標準式', 'STANDARD FORM', {
    svg: card([['200jω / [(jω + 2)(jω + 10)]', 't', 15], ['= 200jω / [2(1 + jω/2)·10(1 + jω/10)]', 't', 14], ['= 10jω / [(1 + jω/2)(1 + jω/10)]', 'tr', 15.5], ['每個括號都是「1 + jω/數字」', 't', 14.5]], { x: 40, y: 118, w: 320, lh: 42, p: 'q' }) + g('b', plane5(425, 270, 160) + '<path class="li" style="stroke-width:4;opacity:.35" d="M425 270 H495"/>' + P('up', 'li dl') + arr('z', 'c', 4) + tx(495, 290, '1', 't', 14) + num('w', 520, 112, 'tc', 15) + num('m', 0, 0, 'tc', 14)),
    p0: { a: 0 }, end: 3.93, live: (q, p, t) => { const v = pw(-.8 + 1.5 * (.5 - .5 * cos(t * .8))), y = 270 - 70 * v / 2; q.arr('z', 425, 270, 495, y); q.d('up', 'M495 270V' + y.toFixed(1)); q.txt('w', 'ω = ' + fx(v)); q.m.m.setAttribute('x', 540); q.m.m.setAttribute('y', Math.min(262, (270 + y) / 2 + 4).toFixed(1)); q.txt('m', 'jω/2'); } },
    [['第一步：每個括號都整理成「<b>1 + jω/數字</b>」。', 'cc q1'], ['(jω + 2) 提出一個 2，(jω + 10) 提出一個 10。', 'q2'], ['200 ÷ 20 = 10，常數就是 K = 10。', 'q3'], ['看右邊這支箭頭 1 + jω/2。低頻時它就是 1（0 dB），<b>乖乖不打擾</b>。', 'b q4'], ['ω 超過自己的「數字」以後，它才開始變長。', '']]);

  /* 四種積木小圖 */
  const mini = (y, h) => [0, 1, 2, 3].map(i => ({ x: 45 + i * 150, y, w: 100, h, X: [0, 4], Y: [-45, 45] })), qE = z => x => { const u = Math.pow(w(x) / 10, 2); return -10 * l10(Math.pow(1 - u, 2) + 4 * z * z * u); }, qA = x => -40 * Math.max(0, x - 2);
  const M6 = mini(125, 90), A6 = M6.map(Ax), F6 = [kA(10), oA, x => -pA(10)(x), x => clamp(qA(x), -45, 45)];
  const blocks = (rows, y) => [0, 1, 2, 3].map(i => g('c' + i, axis(M6[i], { xl: ' ' }) + run('f' + i, 'y') + rows[i].map((s, j) => tx(95 + i * 150, y + j * 24, s, j ? 'tm' : 't', j ? 13 : 14.5)).join(''))).join('');
  const goB = (q, t) => { const u = sweep(t, 2.8, .8); F6.forEach((f, i) => go(q, 'f' + i, A6[i], f, 0, i === 3 ? 3.1 : 3.95, u)); };
  const s6 = V('只有幾種積木', 'THE BUILDING BLOCKS', { svg: blocks([['常數 K', '水平線'], ['原點的 jω', '一條斜線'], ['1 + jω/z', '平的，再上坡'], ['二次', '平的，再大下坡']], 245) + tx(320, 302, '每一種都是直線 → 加起來', 'tr', 15, 'z'), p0: {}, live: (q, p, t) => goB(q, t) },
    [['標準式裡，不管 H 多複雜，只會出現這幾種「積木」。', 'c0 c1'], ['簡單零點、極點，還有二次的（課本說一共七種）。', 'c2 c3'], ['每種積木的波德圖都是<b>直線</b>，最後疊加起來就好。', 'z']]);

  /* 7 K */
  const a7 = { x: 85, y: 118, w: 330, h: 150, X: [0, 4], Y: [-20, 45] }, A7 = Ax(a7);
  const s7 = V('積木 1：常數 K', 'CONSTANT K', {
    svg: g('a', pp(a7, { yt: [[20], [40], [-20, '−20']], yl: 'dB' }) + run('k', 'y') + num('n', 520, 150, 'ty', 17) + num('d', 520, 178, 'ty', 17)) + tx(520, 235, '相位 0°', 't', 15, 'c') + tx(520, 258, 'K 是負的 → ±180°', 'tm', 14, 'c'),
    p0: { k: 0 }, live: (q, p, t) => { go(q, 'k', A7, () => 20 * p.k, 0, 3.95, sweep(t, 2.6, .8)); q.txt('n', 'K = ' + fx(pw(p.k), pw(p.k) < 9.9 && p.k > .01 ? 1 : 0)); q.txt('d', '20 log K = ' + fx(20 * p.k, 0) + ' dB'); } },
    [['常數 K：大小是 20 log K，一條<b>水平線</b>。K = 1 就是 0 dB。', 'a'], ['K = 10 → 整條抬到 20 dB，不管頻率多少都一樣。', '', '', { p: { k: 1 } }], ['相位 0°；如果 K 是負的，相位 ±180°。', 'c']]);

  /* 8 jω */
  const a8 = { x: 85, y: 118, w: 330, h: 165, X: [0, 4], Y: [-65, 65] }, A8 = Ax(a8);
  const s8 = V('積木 2：jω 和 1/jω', 'ZERO / POLE AT THE ORIGIN', {
    svg: g('a', pp(a8, { yt: [[40], [-40, '−40']], yl: 'dB' }) + run('z', 'y') + P('st', 'li dl') + tx(520, 140, 'jω：每 decade +20 dB', 'ty', 15)) + g('b', dot('o', 'dr', 6) + tx(520, 170, '紅點：ω = 1 時 0 dB', 'tr', 14)) + g('p', run('p', 'c') + tx(520, 210, '1/jω：每 decade −20 dB', 'tc', 15)) + tx(520, 250, '相位固定 +90° 或 −90°', 't', 15, 'c'),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 4, .8), x = 3.95 * u, k = Math.floor(x); go(q, 'z', A8, oA, 0, 3.95, u); go(q, 'p', A8, v => -oA(v), 0, 3.95, u); q.dot('o', A8.px(1), A8.py(0)); const s = Math.min(3, k); q.d('st', 'M' + A8.px(s) + ' ' + A8.py(oA(s)).toFixed(1) + 'H' + A8.px(s + 1) + 'V' + A8.py(oA(s + 1)).toFixed(1)); } },
    [['jω：|jω| = ω，取 20 log 就是一條斜線，<b>每 decade +20 dB</b>。', 'a'], ['它在 ω = 1 剛好是 0 dB（20 log 1 = 0）。', 'b'], ['1/jω 就是反過來：−20 dB/decade。', 'p'], ['相位一直是 +90°（或 −90°），跟頻率無關。', 'c']]);

  /* 9、10 簡單零點：左圖右箭頭 */
  const a9 = { x: 75, y: 125, w: 300, h: 140, X: [0, 4], Y: [-8, 42] }, A9 = Ax(a9), b9 = { x: 75, y: 125, w: 300, h: 140, X: [0, 4], Y: [0, 100] }, B9 = Ax(b9), z10 = x => -pA(10)(x), e10 = x => -pE(10)(x);
  const vec = q9 => (q, x) => { const v = w(x) / 10, k = 62 / Math.max(1, v / 1.9), X0 = 450, Y0 = 265; q.arr('z', X0, Y0, X0 + k, Y0 - k * v); q.d('up', 'M' + (X0 + k).toFixed(1) + ' ' + Y0 + 'V' + (Y0 - k * v).toFixed(1)); q.txt('l', '1'); q.m.l.setAttribute('x', (X0 + k / 2).toFixed(1)); q.txt('w', 'ω = ' + wt(x)); const an = Math.atan(v); q.d('an', 'M' + (X0 + 26) + ' ' + Y0 + 'A26 26 0 0 0 ' + (X0 + 26 * cos(an)).toFixed(1) + ' ' + (Y0 - 26 * sin(an)).toFixed(1)); if (q9) q.txt('dg', fx(an * DEG, 0) + '°'); };
  const vecSvg = '<path class="ln" style="stroke-width:1.3" d="M435 265 H560 M450 279 V138"/>' + P('up', 'li dl') + P('an', 'lr') + arr('z', 'c', 4) + num('l', 0, 284, 't', 13) + num('w', 535, 120, 't', 15) + num('dg', 540, 160, 'tr', 17), v1 = vec(false), v2 = vec(true);
  const s9 = V('積木 3：簡單零點', 'SIMPLE ZERO', {
    svg: g('a', pp(a9, { yt: [[20], [40]], yl: 'dB' }) + P('as', 'ly') + dot('d', 'dr', 5) + vecSvg) + tx(150, 232, '0 dB', 'ty', 14, 'b') + tx(268, 158, '+20 dB/decade', 'ty', 14, 'c', 'end') + g('d', P('ex', 'lc') + tx(236, 215, '差 3 dB', 'tc', 14, null, 'end')),
    p0: { x: .3, z: 0 }, k: 1.8, live: (q, p, t) => { const x = mix(p.x + .12 * sin(t * 1.5), 3.8 * sweep(t, 4.5, .8), p.z); q.d('as', A9.ln(z10, 0, 3.95)); q.d('ex', A9.ln(e10, 0, 3.95)); q.dot('d', A9.px(x), A9.py(e10(x))); v1(q, x); } },
    [['1 + jω/z（這裡 z = 10）。右邊的箭頭就是它。', 'a'], ['ω 遠小於 z：箭頭幾乎就是 1，<b>0 dB</b>。', 'b'], ['ω 遠大於 z：箭頭跟著 ω 一起變長，<b>+20 dB/decade</b>。', 'c', '', { p: { x: 3.4 } }], ['兩段在 ω = z 接起來，叫<b>轉角頻率</b>。真正的曲線在這裡差最多：3 dB。', 'd', '', { p: { x: 2 } }], ['從頭掃一次。', '', '', { p: { z: 1 } }]]);
  const s10 = V('簡單零點的相位', 'SIMPLE ZERO: PHASE', {
    svg: g('a', pp(b9, { yt: [[45, '45°'], [90, '90°']], yl: 'φ' }) + P('ex', 'lc') + dot('d', 'dr', 5) + vecSvg) + g('b', P('as', 'ly') + tx(225, 305, '黃：z/10 到 10z，每 decade +45°', 'ty', 14.5)),
    p0: {}, live: (q, p, t) => { const x = 3.9 * sweep(t, 4.5, .8), f = v => -fA(10)(v), e = v => -fE(10)(v); q.d('as', B9.ln(f, 0, 3.95)); q.d('ex', B9.ln(e, 0, 3.95)); q.dot('d', B9.px(x), B9.py(e(x))); v2(q, x); } },
    [['相位就是箭頭的<b>角度</b>：從 0° 爬到 90°。', 'a'], ['直線近似：z/10 以前 0°，轉角剛好 45°，10z 以後 90°。', 'b'], ['中間兩個 decade 斜著走，<b>每 decade 45°</b>。', '']]);

  /* 11 翻過來 */
  const a11 = { x: 70, y: 128, w: 235, h: 135, X: [0, 4], Y: [-42, 42] }, A11 = Ax(a11), b11 = { x: 365, y: 128, w: 235, h: 135, X: [0, 4], Y: [-95, 95] }, B11 = Ax(b11);
  const s11 = V('極點：整個翻過來', 'SIMPLE POLE', {
    svg: g('a', axis(a11, { yt: [[40], [-40, '−40']], yl: 'dB', xl: ' ' }) + P('m0', 'ly thin') + P('m', 'ly') + P('me', 'lc', ' style="stroke-width:1.6"') + dot('d', 'dr')) + g('b', tx(190, 295, '過了 p：−20 dB/decade', 'ty', 15)) + g('c', axis(b11, { yt: [[90, '90°'], [-90, '−90°']], yl: 'φ', xl: ' ' }) + P('f0', 'ly thin') + P('f', 'ly') + P('fe', 'lc', ' style="stroke-width:1.6"') + dot('d2', 'dr') + tx(482, 295, '每 decade −45°，到 −90°', 'ty', 15)),
    p0: { u: 1 }, k: 2, live: (q, p, t) => { const x = 3.95 * sweep(t, 3.4, .8), m = v => p.u * z10(v), e = v => p.u * e10(v), f = v => -p.u * fA(10)(v), fe = v => -p.u * fE(10)(v); q.d('m0', A11.ln(z10, 0, 3.95)); q.d('m', A11.ln(m, 0, 3.95)); q.d('me', A11.ln(e, 0, 3.95)); q.dot('d', A11.px(x), A11.py(e(x))); q.d('f0', B11.ln(v => -fA(10)(v), 0, 3.95)); q.d('f', B11.ln(f, 0, 3.95)); q.d('fe', B11.ln(fe, 0, 3.95)); q.dot('d2', B11.px(x), B11.py(fe(x))); } },
    [['先放剛剛的零點。極點是它的<b>倒數</b>。', 'a'], ['倒數取 dB 就是變號，整條翻下來：<b>−20 dB/decade</b>。', 'b', '', { p: { u: -1 } }], ['相位也翻：從 0° 掉到 −90°。記法：<b>零點往上、極點往下</b>。', 'c']]);

  /* 12 二次 */
  const a12 = { x: 80, y: 118, w: 330, h: 165, X: [0, 4], Y: [-85, 20] }, A12 = Ax(a12);
  const s12 = V('二次極點', 'QUADRATIC POLE', {
    svg: g('a', axis(a12, { yt: [[-40, '−40'], [-80, '−80']], yl: 'dB', xl: ' ' }) + P('as', 'ly') + tx(520, 140, '黃：直線近似', 'ty', 15) + tx(520, 162, '−40 dB/decade', 'ty', 15)) + g('b', run('e', 'c') + num('z', 520, 205, 'tc', 17)) + g('c', tx(520, 245, '當成兩個極點疊在 ω_n', 't', 14) + tx(520, 268, '相位總共掉 180°', 't', 14)),
    p0: { z: .7 }, live: (q, p, t) => { q.d('as', A12.ln(qA, 0, 3.95)); go(q, 'e', A12, qE(p.z), 0, 3.95, sweep(t, 3.4, .8), 260); q.txt('z', '阻尼 ζ = ' + fx(p.z, 2)); } },
    [['分母是 1 + j2ζω/ω<sub>n</sub> + (jω/ω<sub>n</sub>)<sup>2</sup>：高頻時像 (jω)<sup>2</sup>，<b>−40 dB/decade</b>。', 'a'], ['真正的曲線跟阻尼 ζ 有關。ζ 大：乖乖貼著直線。', 'b'], ['ζ 變小，在 ω<sub>n</sub> <b>冒出一個尖峰</b>。', '', '', { p: { z: .13 } }], ['畫直線時不管 ζ，當成兩個疊在 ω<sub>n</sub> 的極點。', 'c']]);

  /* 13 */
  const s13 = V('先整理一下', 'SUMMARY SO FAR', { svg: blocks([['K', '20 log K，相位 0°'], ['(jω)^{±1}', '±20 dB，相位 ±90°'], ['簡單零點／極點', '轉角後 ±20 dB'], ['二次（平方）', '轉角後 ±40 dB']], 245) + tx(320, 303, '零點 ↑　極點 ↓　最後全部相加', 'tr', 16, 'z'), p0: {}, live: (q, p, t) => goB(q, t) },
    [['先整理一下（課本表 14.3）。常數、原點的 jω：', 'c0 c1'], ['簡單零點、極點：一次轉 20 dB/decade，相位每 decade 45°。', 'c2'], ['二次或平方：一次轉 40 dB/decade，相位每 decade 90°。', 'c3'], ['零點讓線往上彎、極點往下彎，最後全部<b>加起來</b>。', 'z']]);

  /* 14、15 */
  const a14 = { x: 80, y: 112, w: 370, h: 172, X: [0, 4], Y: [-42, 62] }, A14 = Ax(a14), C14 = [kA(10), oA, pA(2), pA(10)], N14 = [['K = 10：+20 dB', 135], ['jω：一直上坡', 165], ['極點 2：ω = 2 往下', 195], ['極點 10：ω = 10 往下', 225]];
  const comp = c => C14.map((f, i) => '<g data-k="f' + i + '">' + P('c' + i, 'ly', ' style="stroke-width:' + (c ? 1.4 : 2.4) + (c ? ';opacity:.55' : '') + '"') + '</g>').join('');
  const goC = q => C14.forEach((f, i) => q.d('c' + i, A14.ln(f, 0, 3.95)));
  const s14 = V('回到謎題：一個一個畫', 'BACK TO THE PUZZLE', {
    svg: g('a', pp(a14, { yt: [[20], [40], [-20, '−20']], yl: 'dB' })) + comp(false) + g('a', P('v', 'li dl')) + N14.map((n, i) => g('f' + i, dot('d' + i, 'dy', 4.5) + tx(475, n[1], n[0], 'ty', 14.5, null, 'start'))).join(''),
    p0: {}, live: (q, p, t) => { goC(q); const x = 3.9 * sweep(t, 4, .8); q.d('v', 'M' + A14.px(x).toFixed(1) + ' 112V284'); C14.forEach((f, i) => { const v = f(x); q.dot('d' + i, A14.px(x), v > -42 && v < 62 ? A14.py(v) : -50); }); } },
    [['標準式：K = 10、一個 jω、兩個極點（轉角 2 和 10）。', 'a'], ['K = 10：20 dB 的水平線。', 'f0'], ['jω：+20 dB/decade 的斜線。', 'f1'], ['極點 2、極點 10：各自過了轉角往下 20 dB/decade。', 'f2 f3']]);
  const s15 = V('加起來', 'ADD THEM UP', {
    svg: g('a', pp(a14, { yt: [[20], [40], [-20, '−20']], yl: 'dB' })) + comp(true) + g('a', run('s', 'r', 3.6) + num('sl', 535, 150, 'tr', 17)) + g('e', P('ex', 'lc', ' style="stroke-width:1.6"') + tx(535, 195, '青：真正的曲線', 'tc', 14)) + tx(535, 235, '平的那段 26 dB', 't', 15, 'm'),
    p0: { a: 0, b: 0 }, live: (q, p, t) => { goC(q); const f = x => 20 + oA(x) + p.a * pA(2)(x) + p.b * pA(10)(x), u = sweep(t, 4, 1), x = 3.95 * u; go(q, 's', A14, f, 0, 3.95, u); q.d('ex', A14.ln(E3, 0, 3.95)); const s = 20 - (x > X(2) ? 20 * p.a : 0) - (x > 2 ? 20 * p.b : 0); q.txt('sl', Math.abs(s) < 1 ? '平的' : (s > 0 ? '+' : '−') + Math.abs(Math.round(s)) + ' dB/decade'); } },
    [['K 加 jω：先是一條<b>一路上坡</b>的線。', 'a f0 f1'], ['過了 ω = 2，第一個極點 −20 抵消：<b>變平</b>，停在 26 dB。', 'f2 m', '', { p: { a: 1 } }], ['過了 ω = 10，又一個極點：<b>−20 dB/decade</b>。', 'f3', '', { p: { b: 1 } }], ['三段直線就畫完了，而且跟真的很接近！', 'e']]);

  /* 16 */
  const a16 = { x: 85, y: 118, w: 340, h: 160, X: [0, 4], Y: [-100, 100] }, A16 = Ax(a16);
  const s16 = V('相位也是加起來', 'PHASE TOO', {
    svg: g('a', pp(a16, { yt: [[90, '90°'], [-90, '−90°']], yl: 'φ' }) + P('c0', 'ly', ' style="stroke-width:1.4;opacity:.6"') + P('c1', 'ly', ' style="stroke-width:1.4;opacity:.6"') + P('c2', 'ly', ' style="stroke-width:1.4;opacity:.6"') + tx(530, 140, 'jω：+90°', 'ty', 15) + tx(530, 166, '兩個極點：各掉 90°', 'ty', 15)) + g('b', run('s', 'r', 3.6) + P('ex', 'lc', ' style="stroke-width:1.6"') + tx(530, 215, '加起來', 'tr', 16) + tx(530, 240, '90° → −90°', 'tr', 16)),
    p0: { u: 0 }, k: 2, live: (q, p, t) => { q.d('c0', A16.ln(() => 90, 0, 3.95, 2)); q.d('c1', A16.ln(fA(2), 0, 3.95)); q.d('c2', A16.ln(fA(10), 0, 3.95)); go(q, 's', A16, x => 90 + p.u * (fA(2)(x) + fA(10)(x)), 0, 3.95, sweep(t, 3.6, 1)); q.d('ex', A16.ln(G3, 0, 3.95)); } },
    [['jω 給 +90°；兩個極點各自在 p/10～10p 往下掉 90°。', 'a'], ['加起來：從 90° 一路降到 −90°。', 'b', '', { p: { u: 1 } }]]);

  /* 17 */
  const a17 = { x: 80, y: 112, w: 350, h: 165, X: [0, 4], Y: [-45, 62] }, A17 = Ax(a17), P17 = [1, 5, 20], H17 = (x, k) => 40 * k + oA(x) + P17.reduce((s, a) => s + pA(a)(x), 0);
  const s17 = V('反過來：看圖寫 H', 'READ IT BACKWARDS', {
    svg: g('a', pp(a17, { yt: [[40], [-40, '−40']], yl: 'dB' }) + run('s', 'r', 3.4)) + g('b', P17.map((a, i) => dot('c' + i, 'dy', 6)).join('') + num('sl', 530, 135, 'tr', 16) + tx(530, 165, '往下彎：1、5、20', 'ty', 15)) + g('c', tx(530, 200, '抬高 40 dB → K = 100', 't', 14.5)) + g('d', frac(540, 250, '10^4s', '(s + 1)(s + 5)(s + 20)', 'tr', 14)),
    p0: { k: 1 }, k: 1.8, live: (q, p, t) => { const u = sweep(t, 4.2, .9), x = 3.95 * u; go(q, 's', A17, v => H17(v, p.k), 0, 3.95, u); P17.forEach((a, i) => q.dot('c' + i, A17.px(X(a)), A17.py(H17(X(a), p.k)))); const n = P17.filter(a => x > X(a)).length; q.txt('sl', ['現在 +20', '現在是平的', '現在 −20', '現在 −40'][n] + (n === 1 ? '' : ' dB/dec')); } },
    [['Example 14.6 反過來：給你圖，求 H。', 'a'], ['一開始 +20 → 原點有 jω；之後<b>每往下彎一次就是一個極點</b>（1、5、20）。', 'b'], ['沒有 K 的話，線在這裡。', '', '', { p: { k: 0 } }], ['實際抬高了 40 dB → 20 log K = 40，<b>K = 100</b>。', 'c', '', { p: { k: 1 } }], ['化回來：100 × 1 × 5 × 20 = 10<sup>4</sup>，完成。', 'd']]);

  /* 18 */
  const a18 = { x: 65, y: 115, w: 250, h: 130, X: [0, 4], Y: [-30, 45] }, A18 = Ax(a18);
  const s18 = V('恍然大悟', 'GOT IT', {
    svg: g('a', axis(a18, { xl: 'ω', yl: 'dB' }) + P('ex', 'lc', ' style="stroke-width:1.6"') + run('s', 'r', 3.4)) + card([['dB 把乘除變加減', 't', 15.5], ['每個因子一條直線', 't', 15.5], ['轉角處改斜率 ±20（±40）', 't', 15.5], ['+20 → 平的 26 dB → −20', 'tr', 15.5]], { x: 355, y: 106, w: 255, p: 'q' }),
    p0: {}, live: (q, p, t) => { q.d('ex', A18.ln(E3, 0, 3.95)); go(q, 's', A18, H3, 0, 3.95, sweep(t, 3, 1)); } },
    [['謎題解開：取 dB 之後，乘除變成加減。', 'a cc q1'], ['每個因子都是直線，只要在轉角頻率改斜率。', 'q2 q3'], ['Example 14.3 三段直線就畫完。下一頁：共振。', 'q4']]);

  W.mount('#story', { id: 'ch14p2', title: 'CH14 PART 2 波德圖', after: '#bdf', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18] });
})();
