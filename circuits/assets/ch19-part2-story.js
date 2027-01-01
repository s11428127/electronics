/* 電路學 CH19 PART 2 故事（19.3 y 參數）—— 會動版
   主線 Example 19.3：Π 型 4、2、8 Ω → y = [0.75 -0.5; -0.5 0.625]；相依電源用 Example 19.4
   顏色：黃＝加上去的電壓；青＝電流、短路線；紅＝答案 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W || !W.X9) return;
  const { V, Ax, P, dot, arr, num, fx, g, tx, box, card, frac, el, wire, flow, axis, sweep, clamp, run, go, plane, knob } = W, { cs, pm, recap, trap, fin, hz } = W.X, { tn, pn, bb, mat, sq, L, bar, setBar, o1, T, B } = W.X9;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs;
  const R = ['4 Ω', '2 Ω', '8 Ω'];
  const s1 = V('這個盒子，z 量不出來', 'THE PUZZLE', {
    svg: g('a', el('r', 150, 145, 490, 145, '10 Ω') + wire('M150 262 H490') + o1(490, 145) + o1(490, 262)) + g('a', cs(150, 145, 262, 'I_1', { up: 1, c: 'y', lx: -24, a: 'end' }) + flow('f', [[150, 145], [490, 145]], 8, 'y', 4.5)) + g('b', '<g data-l="x"><path class="lr" style="stroke-width:5" d="M473 186 l34 34 M507 186 l-34 34"/></g>') + tx(320, 215, '沒有路回來 → I_1 = 0', 'tr', 18, 'b'),
    p0: { s: 1 }, live: (q, p, t) => { q.flow('f', p.s > .05 ? t * 60 * p.s : 3 * sin(t * 20)); q.op('f', .25 + .75 * p.s); q.tr('x', 'translate(' + (3 * sin(t * 9)).toFixed(1) + ',0)'); } },
    [['裡面只有一顆 10 Ω，橫著接。', 'a'], ['右邊放空，電流根本走不過去。<b>z 量不到</b>。', 'b', '', { p: { s: 0 } }]]);
  const s2 = V('比喻：水管接回來', 'ANALOGY: CLOSE THE LOOP', {
    svg: g('a', '<path class="ln2" style="stroke-width:16;opacity:.16" d="M110 150 H530 V260 H110 Z"/><path class="lc" style="stroke-width:2" d="M110 141 H539 V269 H101 V141 H110"/>' + '<circle class="card" cx="110" cy="205" r="30" style="stroke:var(--v-y);stroke-width:2.4"/><g data-l="w"><path class="ly" style="stroke-width:4" d="M110 185 V225 M90 205 H130"/></g>') + flow('f', [[110, 150], [530, 150], [530, 260], [110, 260], [110, 150]], 20, 'c', 5) + '<g data-l="lid"><path class="lr" style="stroke-width:7" d="M530 188 V222"/></g>' + tx(320, 210, '把出口接回來，水就會流', 't', 18, 'b'),
    p0: { s: 0 }, live: (q, p, t) => { q.flow('f', t * 75 * p.s + 1.5 * sin(t * 12) * (1 - p.s)); q.tr('w', 'rotate(' + (t * 160 * (.15 + p.s)).toFixed(1) + ' 110 205)'); q.op('lid', 1 - p.s); } },
    [['水管出口塞住，泵再推也不會流。', 'a'], ['出口<b>直接接回來</b>，就量得到流量了。電路叫做短路。', 'b', '', { p: { s: 1 } }]]);
  const s3 = V('反過來問：給電壓，問電流', 'I FROM V', {
    svg: g('a', knob('k1', 110, 170, 28) + knob('k2', 110, 255, 28) + tx(174, 176, 'V_1', 'ty', 19) + tx(174, 261, 'V_2', 'tc', 19)) + g('b', bar('A', 290, 'I_1') + bar('B', 390, 'I_2')) + g('c', tx(535, 150, 'I_1 = y_{11}V_1 + y_{12}V_2', 't', 17) + tx(535, 190, 'I_2 = y_{21}V_1 + y_{22}V_2', 't', 17) + tx(535, 232, '四個 y，單位 S', 'tr', 17)),
    p0: {}, end: 5.71, live: (q, p, t) => { const a = .55 + .45 * sin(t * 1.1), b = .55 + .45 * sin(t * .7 + 2); q.knob('k1', -120 + 240 * a); q.knob('k2', -120 + 240 * b); setBar(q, 'A', 78 * a, 40 * b); setBar(q, 'B', 40 * a, 64 * b); } },
    [['上一頁轉電流、看電壓。這次<b>反過來</b>。', 'a'], ['電流也是兩份疊起來。', 'b'], ['y 是導納，1 ÷ Ω，單位 S。', 'c']]);
  const s4 = V('讓 V = 0 就是接一條線', 'SHORT CIRCUIT', {
    svg: pn('a', R, { l: 'vs', ls: 'V_1' }) + '<g data-l="s"><path class="lc" style="stroke-width:4" d="M490 145 V262"/></g>' + tx(560, 208, 'V_2 = 0', 'tc', 18, 'b') + flow('f', L.pl, 9, 'y', 4),
    p0: { u: 0 }, live: (q, p, t) => { q.tr('s', 'translate(' + (120 * (1 - p.u)).toFixed(1) + ',' + (-26 * (1 - p.u)).toFixed(1) + ') rotate(' + (30 * (1 - p.u)).toFixed(1) + ' 490 145)'); q.op('s', clamp(p.u * 2, 0, 1)); q.flow('f', t * 60); } },
    [['Example 19.3，Π 型電路。', 'a'], ['拿一條線把右邊兩個接頭接起來，<b>V<sub>2</sub> 就是 0</b>。', 'b', '', { p: { u: 1 } }]]);
  const s5 = V('被短路的電阻消失', 'THE 8 Ω DISAPPEARS', {
    svg: pn('a', R, { l: 'vs', ls: 'V_1', r: 'short', dim: [2] }) + flow('f', L.pm, 17, 'c', 4.2) + tx(360, 210, '跳過', 'ts', 15, 'b') + g('b', '<path data-l="j" class="lr dl" style="stroke-width:2.4;opacity:1" d="M370 145 Q405 178 440 145"/>'),
    p0: {}, live: (q, p, t) => { q.flow('f', t * 75); q.d('j', 'M368 136 Q405 ' + (100 + 6 * sin(t * 4)).toFixed(1) + ' 442 136'); } },
    [['電流走到 8 Ω 前面，', 'a'], ['旁邊就有一條空的線，誰還走 8 Ω？<b>當它不存在。</b>', 'b']]);
  const s6 = V('從左邊看進去', 'MEASURE y_11', {
    svg: pn('a', R, { l: 'vs', ls: 'V_1', r: 'short', dim: [2] }) + flow('f1', L.pl, 6, 'y', 4.2) + flow('f2', L.pm, 17, 'c', 4.2) + g('b', tx(565, 160, '[[1|4]]', 't', 4) + frac(545, 165, '1', '4', 'ty', 17) + tx(568, 171, '+', 't', 17) + frac(592, 165, '1', '2', 'tc', 17)) + g('c', tx(568, 222, 'y_{11}', 'tr', 19) + tx(568, 250, '= 0.75 S', 'tr', 19)),
    p0: {}, live: (q, p, t) => { q.flow('f1', t * 45); q.flow('f2', t * 90); } },
    [['V<sub>1</sub> 的電流分兩條路：4 Ω 一條、2 Ω 一條。', 'a'], ['並聯用<b>導納相加</b>，不用算分數並聯。', 'b'], ['這就是 y<sub>11</sub>。', 'c']]);
  const s7 = V('為什麼 y₂₁ 是負的', 'WHY NEGATIVE', {
    svg: pn('a', R, { l: 'vs', ls: 'V_1', r: 'short', dim: [2] }) + flow('f2', L.pm, 17, 'c', 4.2) + g('b', arr('i', 'y') + tx(560, 128, 'I_2 規定往裡', 'ty', 16)) + g('b', arr('r', 'c') + tx(560, 212, '實際往外', 'tc', 16)) + tx(320, 296, 'I_2 = -V_1/2　→　y_{21} = -0.5 S', 'tr', 19, 'c'),
    p0: {}, live: (q, p, t) => { q.flow('f2', t * 80); const k = 5 * sin(t * 4); q.arr('i', 482 - k, 126, 425 - k, 126); q.arr('r', 508, 175 + k, 508, 232 + k); } },
    [['V<sub>1</sub> 全部壓在 2 Ω 上，電流是 V<sub>1</sub>/2。', 'a'], ['它從右邊<b>流出去</b>，可是 I<sub>2</sub> 規定是流進來。', 'b'], ['方向相反，所以是負的。', 'c']]);
  const s8 = V('換邊再來一次', 'NOW SHORT PORT 1', {
    svg: pn('a', R, { l: 'short', r: 'vs', rs: 'V_2', dim: [0] }) + flow('f1', L.pr, 6, 'y', 4.2) + flow('f2', L.pw, 17, 'c', 4.2) + g('b', tx(80, 148, 'y_{22} =', 't', 17) + frac(50, 190, '1', '8', 'ty', 16) + tx(74, 196, '+', 't', 16) + frac(98, 190, '1', '2', 'tc', 16) + tx(76, 236, '= 0.625 S', 'tr', 17)) + tx(320, 296, 'y_{12} = -0.5 S', 'tr', 19, 'c'),
    p0: {}, live: (q, p, t) => { q.flow('f1', t * 30); q.flow('f2', t * 80); } },
    [['左邊短路，換 4 Ω 消失。', 'a'], ['8 Ω 和 2 Ω 並聯，導納相加。', 'b'], ['另一個還是 −1/2。沒有相依電源，兩個一樣。', 'c']]);
  const s9 = recap('先整理一下', 'WHAT WE HAVE SO FAR', [['z', '放空一邊（I = 0），V ÷ I，Ω', 'y'], ['y', '短路一邊（V = 0），I ÷ V，S', 'c'], ['共同點', '讓一個量變 0，剩一項就能相除', 'r']], ['上一頁：開路。', '這一頁：短路。', '其實是同一招。'], { x: 190, fs: 16.5 });
  const s10 = V('Π 型：用眼睛讀', 'READ IT DIRECTLY', {
    svg: pn('a', ['y_{11} + y_{12}', '-y_{12}', 'y_{22} + y_{12}'], { c: ['y', 'r', 'c'] }) + '<rect data-l="h" class="fr" x="262" y="118" width="116" height="52" rx="12"/><rect data-l="v" class="fy" x="210" y="150" width="50" height="106" rx="12"/>' + tx(320, 296, '橫的 + 左邊 = y_{11}　　橫的 + 右邊 = y_{22}', 't', 17, 'b'),
    p0: {}, live: (q, p, t) => { q.op('h', .25 + .75 * sq(t / .9)); q.op('v', .25 + .75 * sq(t / .9 + 1)); } },
    [['Π 型就是 y 的 T 型。<b>橫的那顆 = −y<sub>12</sub></b>。', 'a'], ['看到 Π 型直接加。記得加的是導納。', 'b']]);
  const s11 = V('z 和 y 差一個反矩陣', 'INVERSE OF EACH OTHER', {
    svg: g('a', '<g data-l="ly">' + tx(75, 200, '[y] =', 't', 20) + '</g>' + '<path class="ln" d="M127 158 h-7 v78 h7 M303 158 h7 v78 h-7"/>' + '<g data-l="A">' + tx(0, 0, '0.75', 'tc', 19) + '</g><g data-l="D">' + tx(0, 0, '0.625', 'tc', 19) + '</g><g data-l="B1">' + tx(0, 0, '-0.5', 'ty', 19) + '</g><g data-l="B2">' + tx(0, 0, '0.5', 'ty', 19) + '</g><g data-l="C1">' + tx(0, 0, '-0.5', 'ty', 19) + '</g><g data-l="C2">' + tx(0, 0, '0.5', 'ty', 19) + '</g>') + g('d', tx(470, 172, '÷ 行列式', 't', 16) + tx(470, 205, '0.75 × 0.625 - 0.25', 't', 17) + tx(470, 238, '= 0.21875', 'tr', 18)) + tx(320, 290, '[z] = 左邊這個 ÷ 0.21875', 'tr', 18, 'd') + tx(320, 126, '主對角對調、另外兩個變號', 't', 16, 'b'),
    p0: { u: 0, w: 0 }, k: 2, live: (q, p, t) => { const u = p.u, X = [165, 262], Y = [186, 222], a = Math.PI * u, mv = (n, x, y) => q.tr(n, 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')'), b = (1 + .06 * sin(t * 3)).toFixed(3); mv('A', X[0] + 97 * u, Y[0] + 36 * u - 15 * sin(a)); mv('D', X[1] - 97 * u, Y[1] - 36 * u + 15 * sin(a)); ['B1', 'B2'].forEach(n => q.tr(n, 'translate(' + X[1] + ',' + Y[0] + ') scale(' + b + ')')); ['C1', 'C2'].forEach(n => q.tr(n, 'translate(' + X[0] + ',' + Y[1] + ') scale(' + b + ')')); q.op('ly', 1 - p.w); q.op('B1', 1 - p.w); q.op('C1', 1 - p.w); q.op('B2', p.w); q.op('C2', p.w); } },
    [['有了 y 想要 z，用上一章的口訣。', 'a'], ['對調、變號。', 'b', '', { p: { u: 1, w: 1 } }], ['除以行列式。<b>不能一格一格倒數</b>。', 'd', '', { p: { u: 1, w: 1 } }]]);
  const CK = (k, V1) => g(k, el('r', 60, 160, 210, 160, '8 Ω') + el('r', 210, 160, 210, 270, '2 Ω') + el('r', 210, 160, 370, 160, '4 Ω', { ly: 38 }) + wire('M60 270 H370 M210 160 V118 H268 M312 118 H370 V160') + '<path class="ln" style="stroke:var(--v-r)" d="M268 118 L290 100 L312 118 L290 136 Z M280 118 H301 m-6 -4 l6 4 l-6 4"/>' + tx(340, 108, '2I_1', 'tr', 16) + (V1 ? pm(60, 160, 60, 270, 'V_1', { c: 'y', lx: 24 }) + '<path class="lc" style="stroke-width:3.2" d="M370 160 V270"/>' : ''));
  const s12 = V('裡面有相依電源：Example 19.4', 'DEPENDENT SOURCE', {
    svg: CK('a', 1) + flow('f', [[60, 160], [210, 160]], 5, 'c', 4.2) + flow('g', [[210, 160], [210, 118], [370, 118], [370, 160]], 7, 'r', 4.2) + tx(505, 160, '左邊進 I_1，', 'tc', 18, 'a') + tx(505, 190, '它就抽走 2I_1', 'tr', 18, 'a') + tx(505, 240, 'Π 型公式不能用', 't', 17, 'b'),
    p0: {}, live: (q, p, t) => { q.flow('f', t * 45); q.flow('g', t * 90); } },
    [['這顆電源會看 I<sub>1</sub> 的臉色。', 'a'], ['不能用眼睛讀了，老實寫 KCL。', 'b']]);
  const s13 = V('全部用 V_o 表示', 'ONE UNKNOWN', {
    svg: CK('a', 1) + '<circle data-l="n" class="lr" cx="210" cy="160" r="10"/>' + tx(186, 142, 'V_o', 'tr', 17, 'a') + card([['I_1 = 2I_1 + V_o/2 + V_o/4', 't', 15.5], ['⇒ I_1 = -0.75V_o', 'tc', 17], ['V_1 = V_o + 8I_1 = -5V_o', 't', 15.5], ['y_{11} = 0.75/5 = 0.15 S', 'tr', 17]], { x: 400, y: 112, w: 226, lh: 38, p: 'q', k: 'b' }),
    p0: {}, live: (q, p, t) => q.m.n && q.m.n.setAttribute('r', (9 + 3.5 * sin(t * 4)).toFixed(1)) },
    [['看中間這一點。', 'a'], ['流進來的 = 三條流出去的。', 'b q1 q2'], ['左邊電壓也用 V<sub>o</sub> 寫。', 'q3'], ['相除，<b>V<sub>o</sub> 自己約掉</b>。', 'q4']]);
  const s14 = V('這次兩個不一樣', 'NOT RECIPROCAL', {
    svg: g('a', tx(130, 196, '[y] =', 't', 22) + mat(175, 155, [['0.15', '-0.05'], ['-0.25', '0.25']], 78, [['t', 'tr'], ['tr', 't']], null, 20) + tx(350, 196, 'S', 't', 19)) + '<ellipse data-l="c1" class="lr" cx="292" cy="172" rx="30" ry="16"/><ellipse data-l="c2" class="lr" cx="214" cy="206" rx="30" ry="16"/>' + g('b', tx(500, 165, 'y_{12} ≠ y_{21}', 'tr', 21) + tx(500, 200, '不互易', 't', 18)),
    p0: {}, live: (q, p, t) => { ['c1', 'c2'].forEach((n, i) => q.m[n] && q.m[n].setAttribute('rx', (31 + 5 * sin(t * 3 + i * Math.PI)).toFixed(1))); } },
    [['另一邊照做，四個都有了。', 'a'], ['有相依電源，兩個方向推起來不一樣。', 'b']]);
  const s15 = V('回頭看：那顆 10 Ω', 'BACK TO THE PUZZLE', {
    svg: g('a', el('r', 150, 145, 490, 145, '10 Ω') + wire('M150 262 H490') + pm(150, 145, 150, 262, 'V_1', { c: 'y', lx: -24, a: 'end' }) + '<path class="lc" style="stroke-width:3.4" d="M490 145 V262"/>') + flow('f', L.tt, 18, 'c', 4.4) + g('b', tx(320, 212, 'y_{11} = 0.1 S　　y_{21} = -0.1 S', 'tr', 19)),
    p0: {}, live: (q, p, t) => q.flow('f', t * 70) },
    [['短路之後，電流有路回來了。', 'a'], ['沒有 z 的盒子，<b>有 y</b>。', 'b']]);
  const s16 = trap('三個坑', 'COMMON MISTAKES', [['y_{11} = 1/z_{11}', '整個矩陣一起反'], ['y_{21} 寫成正的', '流出去 → 負的'], ['8 Ω 還拿來並聯', '被短路就消失']], ['一格一格倒數是錯的。', '純電阻電路的 y<sub>12</sub>、y<sub>21</sub> 都是負的。', '短路那邊並聯的電阻不算。']);
  const s17 = fin('帶走這三句', 'TAKE HOME', [['短路', '讓一個 V = 0'], ['相除', 'I ÷ V'], ['Π 型', '橫的 = -y_{12}']], '下一頁：一邊開路、一邊短路', ['放空量不到，就短路。', 'T 型用 z、Π 型用 y。', '例題往下滑。']);
  W.mount('#story', { id: 'ch19p2', title: 'y 參數', after: '#yp', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17] });
})();
