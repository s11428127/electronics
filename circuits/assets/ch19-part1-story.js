/* 電路學 CH19 PART 1 故事（19.1–19.2 z 參數）—— 會動版（做法見 .claude/skills/live-story）
   主線 Example 19.1：T 型 20、40、30 Ω → z = [60 40; 40 70]；接上外面用 Example 19.2
   顏色：黃＝灌進去的電流；青＝電流／網路；紅＝答案 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W || !W.X9) return;
  const { V, Ax, P, dot, arr, num, fx, g, tx, box, card, frac, el, wire, flow, axis, sweep, clamp, run, go, plane, knob } = W, { cs, pm, recap, trap, fin, hz } = W.X, { tn, pn, bb, mat, sq, L, bar, setBar, o1, T, B } = W.X9;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs;
  const s1 = V('盒子拆不開', 'THE PUZZLE', {
    svg: bb('a', '?', { fs: 46 }) + g('a', flow('i1', [[110, 163], [245, 163]], 4, 'y', 4.5) + flow('i2', [[530, 163], [395, 163]], 4, 'y', 4.5)) + tx(320, 295, '只摸得到四個接頭', 't', 17, 'b'),
    p0: {}, live: (q, p, t) => { q.flow('i1', t * 55); q.flow('i2', t * 40); } },
    [['一個封死的盒子，裡面不知道怎麼接。', 'a'], ['只能碰外面四個接頭。<b>要怎麼描述它？</b>', 'b']]);
  const s2 = V('比喻：試吃一台販賣機', 'ANALOGY', {
    svg: g('a', '<rect class="card" x="230" y="112" width="180" height="172" rx="14" style="stroke:var(--v-c);stroke-width:2.2"/><rect class="fc" x="250" y="130" width="140" height="70" rx="8"/><circle data-l="lamp" class="dy" cx="320" cy="165" r="12"/>' + tx(320, 228, '投幣　　取貨', 'ts', 14) + dot('coin', 'dy', 9) + '<rect data-l="can" class="dr" x="-9" y="-13" width="18" height="26" rx="4"/>') + tx(120, 215, '丟多少', 'ty', 17, 'a') + tx(520, 215, '出多少', 'tr', 17, 'a') + tx(320, 303, '', 't', 12),
    p0: {}, end: 2.2, live: (q, p, t) => { const u = (t % 2.4) / 2.4; q.dot('coin', 90 + 190 * clamp(u * 2.4, 0, 1), 250 - 40 * sin(Math.PI * clamp(u * 2.4, 0, 1))); q.tr('can', 'translate(' + (365 + 190 * clamp(u * 2.4 - 1.2, 0, 1)).toFixed(1) + ',252)'); q.op('can', u > .5 ? 1 : 0); q.op('lamp', .3 + .7 * abs(sin(t * 4))); } },
    [['販賣機也不用拆開。', 'a'], ['丟一點進去，看它吐什麼，就<b>知道它的規則</b>。', '']]);
  const s3 = V('一對接頭 = 一個埠', 'PORT', {
    svg: bb('a', '電路', { x: 400, w: 200, x1: 160, x2: 500 }).replace(/H500/g, 'H500') + flow('f', [[150, 163], [300, 163], [330, 163], [330, 237], [300, 237], [150, 237]], 10, 'y', 4.5) + g('b', arr('u', 'y') + arr('d', 'y') + tx(110, 169, '進 I', 'ty', 17) + tx(110, 243, '出 I', 'ty', 17)) + g('c', '<path class="lr" d="M146 158 h-12 v84 h12" transform="translate(-66 0)"/>' + tx(38, 206, '埠', 'tr', 22)),
    p0: {}, live: (q, p, t) => { q.flow('f', t * 60); const k = 5 * sin(t * 4); q.arr('u', 185 + k, 148, 232 + k, 148); q.arr('d', 232 - k, 254, 185 - k, 254); } },
    [['電流從上面進去，繞一圈從下面出來。', 'a'], ['進去多少，出來就多少。', 'b'], ['這一對接頭叫<b>埠（port）</b>。插座就是一個埠。', 'c']]);
  const s4 = V('兩個埠，四個量', 'TWO-PORT', {
    svg: bb('a', ['雙埠', '網路']) + g('b', arr('i1', 'y') + arr('i2', 'y') + tx(175, 132, 'I_1', 'ty', 18) + tx(465, 132, 'I_2', 'ty', 18)) + g('c', tx(78, 172, '+', 'tr', 18) + tx(78, 206, 'V_1', 'tr', 19) + tx(78, 242, '−', 'tr', 18) + tx(564, 172, '+', 'tr', 18) + tx(564, 206, 'V_2', 'tr', 19) + tx(564, 242, '−', 'tr', 18)) + tx(320, 295, '兩個 I 都是「流進去」', 'ty', 17, 'd'),
    p0: {}, live: (q, p, t) => { const k = 6 * sin(t * 4); q.arr('i1', 140 + k, 148, 205 + k, 148); q.arr('i2', 500 - k, 148, 435 - k, 148); } },
    [['左邊一個埠、右邊一個埠。', 'a'], ['兩邊各有電流。', 'b'], ['兩邊各有電壓。', 'c'], ['注意方向：<b>I<sub>2</sub> 也是流進盒子</b>。', 'd']]);
  const s5 = V('電壓由兩邊的電流決定', 'V FROM I', {
    svg: g('a', knob('k1', 110, 170, 28) + knob('k2', 110, 255, 28) + tx(172, 176, 'I_1', 'ty', 19) + tx(172, 261, 'I_2', 'tc', 19)) + g('b', bar('A', 290, 'V_1') + bar('B', 390, 'V_2')) + g('c', tx(535, 150, 'V_1 = z_{11}I_1 + z_{12}I_2', 't', 17) + tx(535, 190, 'V_2 = z_{21}I_1 + z_{22}I_2', 't', 17) + tx(535, 232, '四個 z，單位 Ω', 'tr', 17)),
    p0: {}, end: 5.71, live: (q, p, t) => { const a = .55 + .45 * sin(t * 1.1), b = .55 + .45 * sin(t * .7 + 2); q.knob('k1', -120 + 240 * a); q.knob('k2', -120 + 240 * b); setBar(q, 'A', 70 * a, 48 * b); setBar(q, 'B', 48 * a, 80 * b); } },
    [['轉兩顆旋鈕：左邊的電流、右邊的電流。', 'a'], ['每一邊的電壓，都是<b>兩份疊起來</b>：黃的一份、青的一份。', 'b'], ['寫成式子就是這兩條。', 'c']]);
  const s6 = V('關掉一顆，就剩一份', 'OPEN THE OTHER PORT', {
    svg: g('a', knob('k1', 110, 170, 28) + knob('k2', 110, 255, 28) + tx(172, 176, 'I_1', 'ty', 19) + tx(178, 261, 'I_2 = 0', 'tc', 17)) + g('a', bar('A', 290, 'V_1') + bar('B', 390, 'V_2')) + g('b', frac(530, 150, 'V_1', 'I_1', 'ty', 19) + tx(475, 156, 'z_{11} =', 't', 18) + frac(530, 220, 'V_2', 'I_1', 'ty', 19) + tx(475, 226, 'z_{21} =', 't', 18)) + tx(320, 303, '', 't', 10),
    p0: { b: 1 }, end: 4.83, live: (q, p, t) => { const a = .6 + .4 * sin(t * 1.3); q.knob('k1', -120 + 240 * a); q.knob('k2', -120 + 160 * p.b); setBar(q, 'A', 70 * a, 40 * p.b); setBar(q, 'B', 48 * a, 60 * p.b); } },
    [['兩份混在一起，看不出誰是誰。', 'a'], ['那就讓 I<sub>2</sub> = 0。青色消失。', '', '', { p: { b: 0 } }], ['剩一份，<b>相除就量到 z</b>。I = 0 就是右邊不接東西：開路。', 'b', '', { p: { b: 0 } }]]);
  const R = ['20 Ω', '40 Ω', '30 Ω'];
  const s7 = V('Example 19.1：右邊開路', 'MEASURE z_11', {
    svg: tn('a', R, { l: 'src', ls: 'I_1', dim: [2] }) + g('a', flow('f', L.tl, 14, 'y', 4.2)) + tx(405, 182, '沒電流', 'ts', 15, 'b') + g('c', tx(560, 170, 'z_{11}', 'tr', 20) + tx(560, 200, '= 20 + 40', 't', 17) + tx(560, 232, '= 60 Ω', 'tr', 20)),
    p0: {}, live: (q, p, t) => q.flow('f', t * 70) },
    [['左邊灌 I<sub>1</sub>，右邊什麼都不接。', 'a'], ['30 Ω 沒有路可以走，<b>等於不存在</b>。', 'b'], ['從左邊看進去就是 20 + 40。', 'c']]);
  const s8 = V('同一張圖，順便量右邊', 'MEASURE z_21', {
    svg: tn('a', R, { l: 'src', ls: 'I_1', dim: [2] }) + g('a', flow('f', L.tl, 14, 'y', 4.2)) + g('b', '<path class="lr" d="M490 150 h38 M490 257 h38"/><circle class="card" cx="545" cy="204" r="30" style="stroke:var(--v-r);stroke-width:2"/><path class="lr" d="M528 150 q17 0 17 24 M528 257 q17 0 17 -23"/><path data-l="n" class="lr" d="M545 214 V184"/>') + '<circle data-l="g" class="lr" cx="320" cy="203" r="26"/>' + g('c', tx(432, 230, 'z_{21} = 40 Ω', 'tr', 19)),
    p0: {}, live: (q, p, t) => { q.flow('f', t * 70); q.tr('n', 'rotate(' + (26 + 5 * sin(t * 5)).toFixed(1) + ' 545 214)'); q.m.g && q.m.g.setAttribute('r', (26 + 4 * sin(t * 3)).toFixed(1)); } },
    [['右邊沒接東西，還是量得到電壓。', 'a'], ['30 Ω 沒電流就沒壓降，量到的就是 <b>40 Ω 的電壓</b>。', 'b'], ['V<sub>2</sub> = 40 I<sub>1</sub>。', 'c']]);
  const s9 = V('換邊再來一次', 'NOW DRIVE PORT 2', {
    svg: tn('a', R, { r: 'src', rs: 'I_2', dim: [0] }) + g('a', flow('f', L.tr, 14, 'c', 4.2)) + tx(235, 182, '沒電流', 'ts', 15, 'a') + g('b', tx(80, 165, 'z_{22} = 30 + 40', 't', 16) + tx(80, 193, '= 70 Ω', 'tr', 19)) + g('c', tx(80, 232, 'z_{12} = 40 Ω', 'tr', 19)),
    p0: {}, live: (q, p, t) => q.flow('f', t * 70) },
    [['左邊開路，右邊灌 I<sub>2</sub>。', 'a'], ['這次換 20 Ω 沒電流。', 'b'], ['左邊量到的，又是<b>中間那顆 40 Ω</b>。', 'c']]);
  const s10 = recap('先整理一下', 'WHAT WE HAVE SO FAR', [['右邊開路', 'z_{11} = V_1/I_1　z_{21} = V_2/I_1', 'y'], ['左邊開路', 'z_{12} = V_1/I_2　z_{22} = V_2/I_2', 'c'], ['下標', '量哪邊的 V、灌哪邊的 I', 'r']], ['右邊放空，量兩個。', '左邊放空，量另外兩個。', '第一個字是<b>電壓</b>，第二個字是<b>電流</b>。'], { x: 215, fs: 16.5 });
  const s11 = V('對調還是一樣：互易', 'RECIPROCAL', {
    svg: ['a', 'b'].map((k, i) => g(k, '<rect class="card" x="' + (120 + i * 300) + '" y="140" width="100" height="100" rx="12" style="stroke:var(--v-c);stroke-width:2"/>' + tx(170 + i * 300, 197, 'R、L、C', 'tc', 16) + wire('M' + (70 + i * 300) + ' 165 H' + (120 + i * 300) + ' M' + (70 + i * 300) + ' 215 H' + (120 + i * 300) + ' M' + (220 + i * 300) + ' 165 H' + (270 + i * 300) + ' M' + (220 + i * 300) + ' 215 H' + (270 + i * 300)) + flow('f' + i, i ? [[570, 165], [520, 165]] : [[70, 165], [120, 165]], 3, 'y', 4.5) + num('n' + i, i ? 345 : 295, 197, 'tr', 19) + tx(i ? 595 : 45, 197, '1 A', 'ty', 17))).join('') + tx(320, 285, 'z_{12} = z_{21}', 'tr', 20, 'c'),
    p0: {}, live: (q, p, t) => { q.flow('f0', t * 45); q.flow('f1', t * 45); const v = Math.min(40, (t % 6) * 45).toFixed(0) + ' V'; q.txt('n0', v); q.txt('n1', v); } },
    [['左邊推 1 A，右邊量到 40 V。', 'a'], ['右邊推 1 A，左邊也是 40 V。', 'b'], ['沒有相依電源的電路<b>一定這樣</b>。叫做互易。', 'c']]);
  const s12 = V('T 型：用眼睛讀', 'READ IT DIRECTLY', {
    svg: tn('a', ['z_{11} - z_{12}', 'z_{12}', 'z_{22} - z_{12}'], { c: ['y', 'r', 'c'] }) + '<rect data-l="h" class="fy" x="215" y="118" height="54" rx="12" style="fill-opacity:.16"/><rect data-l="v" class="fr" x="296" width="48" y="150" rx="12" height="0"/>' + tx(320, 296, '左手 + 中間 = z_{11}　　右手 + 中間 = z_{22}', 't', 17, 'b'),
    p0: {}, end: 3.6, live: (q, p, t) => { const u = sq(t / 1.2); q.m.h && q.m.h.setAttribute('width', (120 * Math.min(1, u * 1.8)).toFixed(1)); q.m.v && q.m.v.setAttribute('height', (105 * clamp(u * 1.8 - .8, 0, 1)).toFixed(1)); } },
    [['互易的盒子，都可以畫成一個 T。<b>中間那顆就是 z<sub>12</sub></b>。', 'a'], ['反過來：看到 T 型，直接加就有答案。', 'b']]);
  const s13 = V('寫成表格', 'THE z MATRIX', {
    svg: tn('a', R, {}).replace('<g data-k="a">', '<g data-k="a" transform="translate(-95 18) scale(.72)">') + g('b', tx(420, 206, '[z] =', 't', 21) + mat(460, 165, [['60', '40'], ['40', '70']], 58, 'tr', null, 21) + tx(594, 206, 'Ω', 't', 19)) + g('b', '<rect data-l="h" class="fy" rx="8" width="52" height="32" x="463" y="166"/>') + '<g data-l="z" style="opacity:0"/>' + flow('f', [[102, 256], [102, 173], [222, 173], [222, 256], [102, 256]], 8, 'y', 3),
    p0: {}, end: 5.19, live: (q, p, t) => { q.flow('f', t * 40); const m = q.m.h, a = (t / 1.3) % 4, k = Math.floor(a), u = sq(clamp((a - k) * 1.4, 0, 1)), X = [0, 1, 1, 0, 0], Y = [0, 0, 1, 1, 0]; if (m) { m.setAttribute('x', (463 + 58 * (X[k] + (X[k + 1] - X[k]) * u)).toFixed(1)); m.setAttribute('y', (166 + 34 * (Y[k] + (Y[k + 1] - Y[k]) * u)).toFixed(1)); } } },
    [['整個電路，', 'a'], ['壓成<b>四個數字</b>。之後不用再看裡面。', 'b']]);
  const s14 = V('有這四個數字，接哪裡都能算', 'EXAMPLE 19.2', {
    svg: bb('a', ['40　 j20', 'j30　 50'], { x1: 90, x2: 550, end: 0, w: 170 }) + g('a', pm(90, 163, 90, 237, '100 V', { c: 'y', lx: -24, a: 'end' }) + el('r', 550, 163, 550, 237, '10 Ω', { lx: 0 }) + flow('l', [[90, 237], [90, 163], [235, 163]], 7, 'y') + flow('r', [[550, 163], [405, 163]], 5, 'c')) + g('b', tx(320, 122, 'V_1 = 40I_1 + j20I_2　　V_2 = j30I_1 + 50I_2', 'tc', 16.5)) + g('c', tx(170, 296, 'V_1 = 100', 'ty', 18) + tx(470, 296, 'V_2 = -10I_2', 'tr', 18)),
    p0: {}, live: (q, p, t) => { q.flow('l', t * 50); q.flow('r', t * 50); } },
    [['外面接電源和負載，求電流。', 'a'], ['盒子給你兩條。', 'b'], ['左右各一條。注意負號：I<sub>2</sub> 是<b>流進盒子</b>的。', 'c']]);
  const a15 = { x: 400, y: 120, w: 190, h: 165, X: [-2.6, 2.6], Y: [-2.2, 2.2] }, A15 = Ax(a15);
  const s15 = V('四條解四個', 'SOLVE', {
    svg: card([['-10I_2 = j30I_1 + 50I_2', 't', 17], ['⇒ I_1 = j2I_2', 'ty', 18], ['100 = 40(j2I_2) + j20I_2', 't', 17], ['⇒ I_2 = -j，I_1 = 2', 'tr', 19]], { x: 40, y: 118, w: 310, lh: 40, p: 'q', k: 'a' }) + g('b', axis(a15, { xl: ' ', yl: ' ' }) + '<circle class="ln" opacity=".3" cx="' + A15.px(0) + '" cy="' + A15.py(0) + '" r="' + (A15.px(2) - A15.px(0)) + '"/>' + arr('i1', 'y') + arr('i2', 'c') + tx(580, 128, 'I_1', 'ty', 17) + tx(554, 272, 'I_2', 'tc', 17)),
    p0: {}, end: 6.53, live: (q, p, t) => { const a = t * 1.1, u = A15.px(1) - A15.px(0), X = A15.px(0), Y = A15.py(0); q.arr('i1', X, Y, X + 2 * u * cos(a), Y - 2 * u * sin(a)); q.arr('i2', X, Y, X + u * cos(a - Math.PI / 2), Y - u * sin(a - Math.PI / 2)); } },
    [['先用第二條，找兩個電流的關係。', 'a q1 q2'], ['代回第一條，答案就出來。', 'q3 q4'], ['I<sub>2</sub> 比 I<sub>1</sub> 慢 90°，大小一半。', 'b']]);
  const s16 = V('有些盒子量不到 z', 'NO z PARAMETERS', {
    svg: g('a', '<g class="ln"><path d="M130 145 H270 V160"/><path d="M130 262 H270 V248"/><path d="M510 145 H370 V160"/><path d="M510 262 H370 V248"/><path d="M270 160 ' + 'a7 7 0 0 1 0 14.6 '.repeat(6) + '"/><path d="M370 160 ' + 'a7 7 0 0 0 0 14.6 '.repeat(6) + '"/><path d="M312 160 V248 M328 160 V248"/></g>' + tx(320, 142, '1 : n', 't', 17) + o1(130, 145) + o1(130, 262)) + g('b', '<g data-l="x"><path class="lr" style="stroke-width:5" d="M494 188 l34 34 M528 188 l-34 34"/></g>' + tx(560, 160, 'I_2 = 0', 'tc', 17)) + flow('f', [[130, 145], [270, 145]], 4, 'y', 4.5) + tx(320, 296, 'I_1 = -nI_2 → 右邊放空，左邊也灌不進去', 't', 17, 'c'),
    p0: { s: 1 }, live: (q, p, t) => { q.flow('f', p.s > .05 ? t * 50 * p.s : 3 * sin(t * 20)); q.op('f', .25 + .75 * p.s); q.tr('x', 'translate(' + (3 * sin(t * 9)).toFixed(1) + ',0)'); } },
    [['理想變壓器，兩邊電流綁在一起。', 'a'], ['右邊一開路，', 'b', '', { p: { s: 0 } }], ['左邊的電流也是 0，<b>不能除</b>。所以需要別種參數（下一頁）。', 'c', '', { p: { s: 0 } }]]);
  const s17 = trap('三個坑', 'COMMON MISTAKES', [['V_2 = 10I_2', 'V_2 = -10I_2'], ['開路那顆也加進去', '沒電流的不算'], ['z_{11} = z_{22} 叫互易', '那叫對稱']], ['I<sub>2</sub> 是流進盒子的。', 'Example 19.1 的 30 Ω 就不算。', '互易是 z<sub>12</sub> = z<sub>21</sub>。']);
  const s18 = fin('帶走這三句', 'TAKE HOME', [['開路', '讓一個 I = 0'], ['相除', 'V ÷ I'], ['T 型', '中間 = z_{12}']], '下一頁：不開路，改成短路', ['盒子不用拆，放空一邊就能量。', '看到 T 型直接讀。', '例題往下滑。']);
  W.mount('#story', { id: 'ch19p1', title: 'z 參數', after: '#zp', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18] });
})();
