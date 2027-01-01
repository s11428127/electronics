/* 電路學 CH19 PART 3 故事（19.4 h、g 參數）—— 會動版
   主線 Example 19.5：T 型 2、6、3 Ω → h = [4 2/3; -2/3 1/9]；g 用 Example 19.7；戴維寧用 Example 19.6
   顏色：黃＝加上去的；青＝電流、短路線；紅＝答案 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W || !W.X9) return;
  const { V, Ax, P, dot, arr, num, fx, g, tx, box, card, frac, el, wire, flow, axis, sweep, clamp, run, go, plane, knob } = W, { cs, pm, recap, trap, fin, hz } = W.X, { tn, pn, bb, mat, sq, L, bar, setBar, o1, T, B } = W.X9;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs;
  const R = ['2 Ω', '6 Ω', '3 Ω'];
  const s1 = V('電晶體：左邊一點點，右邊一大堆', 'THE PUZZLE', {
    svg: bb('a', '電晶體', { w: 170 }) + flow('i', [[110, 163], [235, 163]], 3, 'y', 4) + ['0', '1', '2'].map((s, i) => flow('o' + s, [[530, 156 + i * 7], [405, 156 + i * 7]], 7, 'c', 4)).join('') + g('a', tx(170, 143, '0.01 mA', 'ty', 16) + tx(470, 137, '1 mA', 'tc', 18)) + tx(320, 296, '開路、短路都不好量，怎麼辦？', 't', 17, 'b'),
    p0: {}, live: (q, p, t) => { q.flow('i', t * 30); ['0', '1', '2'].forEach((s, i) => q.flow('o' + s, t * 95 + i * 9)); } },
    [['電晶體也是一個雙埠。左邊進一點點電流，右邊就跑一大堆。', 'a'], ['可是它 z 不好量，y 也不好量。', 'b']]);
  const s2 = V('比喻：水龍頭', 'ANALOGY: A FAUCET', {
    svg: g('a', knob('k', 170, 165, 34) + '<path class="ln2" style="stroke-width:3" d="M204 200 H330 Q360 200 360 230 V240 M204 172 H345 Q392 172 392 220 V240"/>') + '<rect data-l="w" class="fc" x="362" y="242" width="28" rx="6" style="fill-opacity:.55"/>' + tx(170, 246, '輕輕轉', 'ty', 17, 'a') + tx(470, 270, '一大股水', 'tc', 17, 'a') + g('b', tx(500, 150, '左邊像「電阻」', 'ty', 17) + tx(500, 182, '右邊像「水流」', 'tc', 17)),
    p0: {}, end: 5.61, live: (q, p, t) => { const u = .5 + .5 * sin(t * 1.4); q.knob('k', -30 + 60 * u); const m = q.m.w; if (m) { m.setAttribute('height', (14 + 42 * u).toFixed(1)); m.setAttribute('width', (8 + 20 * u).toFixed(1)); m.setAttribute('x', (376 - (8 + 20 * u) / 2).toFixed(1)); } } },
    [['手輕輕一轉，水就大大變化。', 'a'], ['兩邊個性不同，那就<b>左邊用 z 的寫法、右邊用 y 的寫法</b>。', 'b']]);
  const s3 = V('混搭：hybrid', 'MIX THEM', {
    svg: '<g data-l="L"><rect class="card" x="150" y="140" width="165" height="110" rx="14" style="stroke:var(--v-y);stroke-width:2.2"/>' + tx(232, 188, '左半：z 的寫法', 'ty', 17) + tx(232, 220, 'V_1 = …', 't', 18) + '</g><g data-l="R"><rect class="card" x="325" y="140" width="165" height="110" rx="14" style="stroke:var(--v-c);stroke-width:2.2"/>' + tx(408, 188, '右半：y 的寫法', 'tc', 17) + tx(408, 220, 'I_2 = …', 't', 18) + '</g>' + tx(320, 292, 'h = hybrid（混合）', 'tr', 19, 'b'),
    p0: { u: 0 }, live: (q, p, t) => { const k = 80 * (1 - p.u) + 2.5 * sin(t * 2.4); q.tr('L', 'translate(' + (-k).toFixed(1) + ',0)'); q.tr('R', 'translate(' + k.toFixed(1) + ',0)'); } },
    [['左邊拿 z 的第一條，右邊拿 y 的第二條。', ''], ['合在一起，就叫 h 參數。', 'b', '', { p: { u: 1 } }]]);
  const s4 = V('兩條方程，四種單位', 'THE h EQUATIONS', {
    svg: g('a', tx(320, 150, 'V_1 = h_{11}I_1 + h_{12}V_2', 't', 23) + tx(320, 200, 'I_2 = h_{21}I_1 + h_{22}V_2', 't', 23)) + '<rect data-l="u" class="fr" width="46" height="36" rx="9"/>' + ['Ω　阻抗', '倍　電壓比', '倍　電流比', 'S　導納'].map((s, i) => g('b', '<g data-l="n' + i + '">' + tx(98 + i * 148, 262, ['h_{11}', 'h_{12}', 'h_{21}', 'h_{22}'][i], 'tr', 18) + tx(98 + i * 148, 288, s, 't', 15.5) + '</g>')).join(''),
    p0: {}, end: 5.59, live: (q, p, t) => { const a = (t / 1.4) % 4, k = Math.floor(a), X = [273, 361, 270, 359, 273], Y = [126, 126, 176, 176, 126], u = sq(clamp((a - k - .4) / .6, 0, 1)), m = q.m.u; if (m) { m.setAttribute('x', (X[k] + (X[k + 1] - X[k]) * u - 6).toFixed(1)); m.setAttribute('y', (Y[k] + (Y[k + 1] - Y[k]) * u).toFixed(1)); } for (let i = 0; i < 4; i++) q.op('n' + i, .35 + .65 * clamp(1.6 - abs(a - i - .3) * 1.4, 0, 1) + clamp((a - 3.6) * 3, 0, 1)); } },
    [['等號左邊：<b>V<sub>1</sub> 和 I<sub>2</sub></b>。', 'a'], ['四個數字的單位都不一樣，所以才叫混合。', 'b']]);
  const s5 = V('Example 19.5：右邊短路', 'MEASURE h_11', {
    svg: tn('a', R, { l: 'src', ls: 'I_1', r: 'short' }) + flow('f1', L.tl, 9, 'y', 4) + flow('f2', L.tt, 24, 'c', 4) + g('b', tx(570, 165, '2 + 3∥6', 't', 17) + tx(570, 195, '= 4 Ω', 'tr', 20) + tx(570, 228, 'h_{11}', 'tr', 19)),
    p0: {}, live: (q, p, t) => { q.flow('f1', t * 35); q.flow('f2', t * 70); } },
    [['讓 V<sub>2</sub> = 0：右邊接一條線。左邊灌 I<sub>1</sub>。', 'a'], ['3 和 6 變成並聯，再加 2。', 'b']]);
  const s6 = V('同一張圖，看電流怎麼分', 'MEASURE h_21', {
    svg: tn('a', R, { l: 'src', ls: 'I_1', r: 'short' }) + flow('f1', L.tl, 9, 'y', 4) + flow('f2', L.tt, 24, 'c', 4) + g('b', tx(285, 235, '1 份', 'ty', 17) + tx(410, 185, '2 份', 'tc', 17)) + g('c', tx(568, 165, '往外流', 't', 16) + tx(568, 198, 'h_{21} = -2/3', 'tr', 20)),
    p0: {}, live: (q, p, t) => { q.flow('f1', t * 35); q.flow('f2', t * 70); } },
    [['電流到中間分兩路。', 'a'], ['3 Ω 比較好走，走 2 份；6 Ω 走 1 份。', 'b'], ['往外流，跟 I<sub>2</sub> 反向，<b>所以是負的</b>。', 'c']]);
  const s7 = V('換左邊開路', 'MEASURE h_12, h_22', {
    svg: tn('a', R, { r: 'vs', rs: 'V_2', dim: [0] }) + flow('f', L.tr, 14, 'c', 4.2) + tx(235, 182, '沒電流', 'ts', 15, 'a') + g('b', tx(78, 160, 'V_1 = 6 Ω 分到的', 't', 15) + tx(78, 192, 'h_{12} = 2/3', 'tr', 19)) + g('c', tx(78, 230, 'h_{22} = 1/9 S', 'tr', 19)),
    p0: {}, live: (q, p, t) => q.flow('f', t * 70) },
    [['讓 I<sub>1</sub> = 0：左邊放空。右邊加 V<sub>2</sub>。', 'a'], ['分壓：6 ÷ (6 + 3)。', 'b'], ['右邊看進去 9 Ω，導納就是 1/9。', 'c']]);
  const s8 = recap('先整理一下', 'WHAT WE HAVE SO FAR', [['右邊短路', 'h_{11}（輸入阻抗）　h_{21}（電流放大）', 'y'], ['左邊開路', 'h_{12}（電壓回授）　h_{22}（輸出導納）', 'c'], ['記法', '右短、左開', 'r']], ['V<sub>2</sub> = 0，剩 I<sub>1</sub> 那欄。', 'I<sub>1</sub> = 0，剩 V<sub>2</sub> 那欄。', '兩個動作，四個答案。'], { x: 205, fs: 16.5 });
  const HM = k => g(k, el('z', 60, 150, 200, 150, 'h_{11}', { c: 'y', ly: -22 }) + pm(200, 150, 200, 265, 'h_{12}V_2', { c: 'y', lx: -24, a: 'end' }) + wire('M60 265 H200') + o1(60, 150) + o1(60, 265)) , HR = k => g(k, cs(400, 150, 265, 'h_{21}I_1', { c: 'c', lx: 24 }) + el('z', 520, 150, 520, 265, 'h_{22}', { c: 'c' }) + wire('M400 150 H590 M400 265 H590') + o1(590, 150) + o1(590, 265));
  const s9 = V('把兩條方程畫成電路', 'THE h MODEL', {
    svg: HM('a') + HR('b') + g('a', flow('l', [[60, 150], [200, 150], [200, 265], [60, 265]], 9, 'y')) + g('b', flow('r', [[590, 150], [400, 150], [400, 265], [590, 265]], 10, 'c')) + tx(130, 295, '第一條是 KVL → 串聯', 'ty', 16, 'a') + tx(495, 295, '第二條是 KCL → 並聯', 'tc', 16, 'b'),
    p0: {}, live: (q, p, t) => { q.flow('l', t * 50); q.flow('r', t * 65); } },
    [['V<sub>1</sub> = 兩個電壓相加，所以<b>串聯</b>。', 'a'], ['I<sub>2</sub> = 兩個電流相加，所以<b>並聯</b>。', 'b']]);
  const a10 = { x: 60, y: 135, w: 210, h: 130, X: [0, 4], Y: [-1.2, 1.2] }, A10 = Ax(a10), b10 = { x: 370, y: 135, w: 210, h: 130, X: [0, 4], Y: [-1.2, 1.2] }, B10 = Ax(b10);
  const s10 = V('h₂₁ 大，就是放大', 'CURRENT GAIN', {
    svg: g('a', axis(a10, { yl: 'I_1' }) + run('i', 'y')) + g('b', axis(b10, { yl: 'I_2' }) + run('o', 'r')) + g('b', num('n', 320, 290, 'tr', 18)) + g('a', arr('w', 'c') + tx(320, 178, '× h_{21}', 'tc', 17)),
    p0: {}, end: 6.28, live: (q, p, t) => { const k = 1 + 7 * (.5 - .5 * cos(t * .5)), f = x => .13 * sin(4 * (x + t * .6)); go(q, 'i', A10, f, 0, 4, 1); go(q, 'o', B10, x => k * f(x), 0, 4, 1); q.arr('w', 292 + 4 * sin(t * 4), 200, 348 + 4 * sin(t * 4), 200); q.txt('n', 'h₂₁ = ' + (k * 12.5).toFixed(0)); } },
    [['左邊小小的波，', 'a'], ['乘上 h<sub>21</sub> 就變大。<b>電晶體規格書的 β 就是它</b>。', 'b']]);
  const s11 = V('理想變壓器終於有參數了', 'THE IDEAL TRANSFORMER', {
    svg: g('a', '<g class="ln"><path d="M60 145 H170 V160"/><path d="M60 262 H170 V248"/><path d="M370 145 H270 V160"/><path d="M370 262 H270 V248"/><path d="M170 160 ' + 'a7 7 0 0 1 0 14.6 '.repeat(6) + '"/><path d="M270 160 ' + 'a7 7 0 0 0 0 14.6 '.repeat(6) + '"/><path d="M212 160 V248 M228 160 V248"/></g>' + tx(220, 138, '1 : 2', 't', 17) + flow('l', [[60, 145], [170, 145]], 4, 'y', 4.5) + flow('r', [[270, 145], [370, 145]], 3, 'c', 4.5)) + g('b', tx(505, 160, 'V_1 = 0.5V_2', 't', 19) + tx(505, 194, 'I_2 = -0.5I_1', 't', 19)) + g('c', tx(420, 256, '[h] =', 't', 19) + mat(460, 216, [['0', '0.5'], ['-0.5', '0']], 62, 'tr', null, 19)),
    p0: {}, live: (q, p, t) => { q.flow('l', t * 70); q.flow('r', t * 35); } },
    [['變壓器給的是電壓比、電流比。', 'a'], ['剛好就是 h 的兩條。', 'b'], ['沒有 z，<b>但是有 h</b>。', 'c']]);
  const s12 = V('互易的條件多一個負號', 'RECIPROCAL IN h', {
    svg: g('a', tx(180, 202, '[h] =', 't', 22) + mat(230, 160, [['4', '2/3'], ['-2/3', '1/9']], 80, [['t', 'tr'], ['tr', 't']], null, 21)) + '<ellipse data-l="c1" class="lr" cx="350" cy="177" rx="30" ry="16"/><ellipse data-l="c2" class="lr" cx="270" cy="211" rx="30" ry="16"/>' + tx(500, 202, 'h_{12} = -h_{21}', 'tr', 21, 'b'),
    p0: {}, live: (q, p, t) => ['c1', 'c2'].forEach((n, i) => q.m[n] && q.m[n].setAttribute('rx', (31 + 5 * sin(t * 3 + i * Math.PI)).toFixed(1))) },
    [['剛剛的答案擺在一起看。', 'a'], ['大小一樣、<b>差一個負號</b>。選擇題最愛考。', 'b']]);
  const s13 = V('g：整個左右對調', 'INVERSE HYBRID', {
    svg: '<g data-l="A"><rect class="card" x="-105" y="-48" width="210" height="96" rx="14" style="stroke:var(--v-y);stroke-width:2.2"/>' + tx(0, -12, '左：串聯（V）', 'ty', 17) + tx(0, 20, '右：並聯（I）', 'tc', 17) + '</g><g data-l="D"><rect class="card" x="-105" y="-48" width="210" height="96" rx="14" style="stroke:var(--v-r);stroke-width:2.2"/>' + tx(0, -12, '左：並聯（I）', 'tc', 17) + tx(0, 20, '右：串聯（V）', 'ty', 17) + '</g>' + tx(170, 262, 'h', 't', 24, 'a') + tx(470, 262, 'g', 'tr', 24, 'b') + tx(320, 296, 'I_1 = g_{11}V_1 + g_{12}I_2　　V_2 = g_{21}V_1 + g_{22}I_2', 't', 16.5, 'b'),
    p0: { u: 0 }, live: (q, p, t) => { q.tr('A', 'translate(170,' + (185 + 3 * sin(t * 2)).toFixed(1) + ')'); q.tr('D', 'translate(' + (170 + 300 * p.u).toFixed(1) + ',' + (185 - 3 * sin(t * 2)).toFixed(1) + ') scale(' + (.3 + .7 * p.u).toFixed(3) + ',1)'); q.op('D', p.u * 1.4); } },
    [['h 是左串右並。', 'a'], ['g 剛好相反：<b>左並右串</b>。量的時候也相反：右開、左短。', 'b', '', { p: { u: 1 } }]]);
  const s14 = V('g 也能用在 s 域：Example 19.7', 'g IN THE s-DOMAIN', {
    svg: g('a', el('l', 150, 145, 320, 145, 's') + el('r', 320, 145, 320, 262, '1') + el('c', 320, 145, 490, 145, '1/s') + wire('M150 262 H490') + pm(150, 145, 150, 262, 'V_1', { c: 'y', lx: -24, a: 'end' }) + o1(490, 145) + o1(490, 262)) + flow('f', L.tl, 14, 'y', 4.2) + g('b', tx(568, 140, 'g_{11} =', 't', 17) + frac(568, 178, '1', 's + 1', 'tr', 17)) + g('c', tx(568, 222, 'g_{21} =', 't', 17) + frac(568, 262, '1', 's + 1', 'tr', 17)),
    p0: {}, live: (q, p, t) => q.flow('f', 70 * (t + .5 * sin(t * 2))) },
    [['右邊開路，左邊加 V<sub>1</sub>。元件換成 s 域的樣子。', 'a'], ['電流 = 電壓 ÷ (s + 1)。', 'b'], ['V<sub>2</sub> 是 1 Ω 分到的電壓。跟 CH16 的 H(s) 同一件事。', 'c']]);
  const s15 = V('給 h，求戴維寧：Example 19.6', 'THEVENIN', {
    svg: '<g data-l="bx">' + bb(null, '[h]', { x: 250, w: 100, x1: 80, x2: 380, end: 0 }) + pm(80, 163, 80, 237, '60 V', { c: 'y', lx: -22, a: 'end' }) + '</g>' + g('b', '<path class="ln2" d="M420 200 H465 m-9 -7 l9 7 l-9 7"/>') + g('b', pm(505, 163, 505, 237, '', { c: 'r' }) + el('r', 505, 163, 610, 163, '51.46 Ω', { c: 'r' }) + wire('M505 237 H610') + tx(565, 206, '-29.69 V', 'tr', 16)) + o1(380, 163) + o1(380, 237) + tx(320, 295, '電源短路求 Z_{Th}，輸出開路求 V_{Th}', 't', 17, 'a') + flow('f', [[80, 237], [80, 163], [200, 163]], 6, 'y'),
    p0: {}, live: (q, p, t) => q.flow('f', t * 50) },
    [['不管盒子裡多複雜，從右邊看都是一顆電源＋一顆電阻。', 'a'], ['照 CH4 的兩步，代 h 的兩條。負號代表<b>輸出反相</b>。', 'b']]);
  const s16 = trap('三個坑', 'COMMON MISTAKES', [['h_{12} = h_{21}', 'h_{12} = -h_{21}'], ['h_{11} 用開路量', 'h_{11} 用短路量'], ['h_{22} 單位寫 Ω', 'h_{22} 是 S']], ['互易時差一個負號。', '看方程：要讓 V<sub>2</sub> 消失。', '右半邊是 y 的寫法。']);
  const s17 = fin('帶走這三句', 'TAKE HOME', [['h', '左串右並'], ['右短左開', '各量兩個'], ['g', '全部相反']], '下一頁：從右邊推左邊', ['兩邊個性不同，就混著寫。', 'h<sub>21</sub> 就是電流放大。', '例題往下滑。']);
  W.mount('#story', { id: 'ch19p3', title: 'h 和 g 參數', after: '#hp', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17] });
})();
