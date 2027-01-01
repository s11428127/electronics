/* 電路學 CH19 PART 4 故事（19.5 傳輸參數）—— 會動版
   主線 Example 19.8：10 Ω、20 Ω、相依電壓源 3I₁ → A 1.765、B 15.29、C 0.0588、D 1.176；最大功率用 Example 19.9
   顏色：黃＝送出去的（左）；青＝收到的（右）；紅＝答案 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W || !W.X9) return;
  const { V, Ax, P, dot, arr, num, fx, g, tx, box, card, frac, el, wire, flow, axis, sweep, clamp, run, go, plane, knob } = W, { cs, pm, recap, trap, fin, hz } = W.X, { tn, pn, bb, mat, sq, L, bar, setBar, o1, T, B } = W.X9;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs;
  const s1 = V('電廠要送多少？', 'THE PUZZLE', {
    svg: g('a', '<path class="ln2" d="M50 262 V190 L75 205 V190 L100 205 V190 L125 205 V262 Z"/><path class="ln2" d="M62 190 V150 M88 197 V150"/>' + tx(88, 288, '電廠', 'ty', 17) + '<path class="ln2" d="M520 262 V205 L555 175 L590 205 V262 Z"/><rect data-l="win" class="fy" x="543" y="215" width="24" height="24" rx="3" style="fill-opacity:.8"/>' + tx(555, 288, '你家', 'tc', 17) + '<path class="ln2" d="M230 262 L245 165 L260 262 M236 185 H254 M400 262 L415 165 L430 262 M406 185 H424"/><path class="ln" d="M125 180 Q185 205 245 172 Q330 205 415 172 Q470 200 522 200"/>') + flow('f', [[125, 180], [185, 190], [245, 172], [330, 188], [415, 172], [470, 188], [522, 200]], 12, 'y', 4) + g('b', tx(555, 158, '要 110 V', 'tc', 18) + tx(110, 135, '送 ? V', 'ty', 20)),
    p0: {}, live: (q, p, t) => { q.flow('f', t * 70); q.op('win', .55 + .45 * abs(sin(t * 2))); } },
    [['電從電廠走很遠到你家，路上會掉一些。', 'a'], ['你家要 110 V，<b>那電廠要送多少？</b>', 'b']]);
  const s2 = V('比喻：有洞的水桶', 'ANALOGY: A LEAKY BUCKET', {
    svg: g('a', '<path class="ln2" d="M60 150 L75 260 H155 L170 150"/><rect data-l="a" class="fy" x="78" width="74" rx="3" style="fill-opacity:.5"/>' + '<path class="ln2" d="M470 150 L485 260 H565 L580 150"/><rect data-l="b" class="fc" x="488" width="74" rx="3" style="fill-opacity:.5"/>') + flow('f', [[175, 200], [465, 200]], 7, 'c', 5) + ['0', '1', '2'].map((s, i) => dot('d' + s, 'dr', 4)).join('') + tx(320, 180, '路上漏一點', 'tr', 17, 'a') + tx(320, 296, '先決定要收到多少，再回推要送多少', 't', 17, 'b'),
    p0: {}, live: (q, p, t) => { q.flow('f', t * 60); [['a', 82], ['b', 56]].forEach(([n, h], i) => { const m = q.m[n], H = h + 3 * sin(t * 2 + i); if (m) { m.setAttribute('height', H.toFixed(1)); m.setAttribute('y', (260 - H).toFixed(1)); } }); ['0', '1', '2'].forEach((s, i) => { const u = (t * .7 + i / 3) % 1; q.dot('d' + s, 250 + i * 70, 208 + 60 * u * u); q.op('d' + s, 1 - u); }); } },
    [['提水回家，路上會漏。', 'a'], ['所以是<b>從終點往回算</b>。傳輸參數就是這樣想。', 'b']]);
  const s3 = V('右邊 → 左邊', 'INPUT FROM OUTPUT', {
    svg: bb('a', '[T]') + g('a', tx(75, 180, 'V_1', 'ty', 20) + tx(75, 232, 'I_1', 'ty', 20) + tx(570, 180, 'V_2', 'tc', 20) + tx(570, 232, '-I_2', 'tc', 20)) + arr('w', 'r', 4) + g('b', tx(320, 122, 'V_1 = AV_2 - BI_2　　I_1 = CV_2 - DI_2', 't', 18)),
    p0: {}, end: 1.99, live: (q, p, t) => { const u = (t % 2) / 2, x = 500 - 330 * u; q.arr('w', Math.min(500, x + 70), 285, x, 285); } },
    [['知道右邊，要算左邊。', 'a'], ['四個字母 <b>A、B、C、D</b>，一次把電壓、電流都推回去。', 'b']]);
  const s4 = V('為什麼是 −I₂？', 'WHY −I_2', {
    svg: g('a', '<rect class="card" x="130" y="150" width="130" height="90" rx="14" style="stroke:var(--v-y);stroke-width:2.2"/><rect class="card" x="380" y="150" width="130" height="90" rx="14" style="stroke:var(--v-c);stroke-width:2.2"/>' + tx(195, 202, '前一段', 'ty', 18) + tx(445, 202, '後一段', 'tc', 18) + wire('M60 175 H130 M260 175 H380 M510 175 H580 M60 220 H130 M260 220 H380 M510 220 H580')) + flow('f', [[60, 175], [130, 175]], 3, 'y', 4.5) + flow('m', [[260, 175], [380, 175]], 5, 'r', 4.5) + flow('e', [[510, 175], [580, 175]], 3, 'c', 4.5) + tx(320, 142, '流出 = 流進', 'tr', 18, 'b') + tx(320, 290, '流出前一段的 -I_2，就是流進後一段的 I_1', 't', 17, 'b'),
    p0: {}, live: (q, p, t) => ['f', 'm', 'e'].forEach(n => q.flow(n, t * 55)) },
    [['電線都是一段接一段。', 'a'], ['用「流出去」的方向，<b>前後兩段剛好接得起來</b>。', 'b']]);
  const CK = (k, o) => g(k, el('r', 130, 150, 290, 150, '10 Ω') + el('r', 290, 150, 290, 265, '20 Ω') + pm(290, 150, 450, 150, '3I_1', { c: 'r' }) + wire('M130 265 H450') + pm(130, 150, 130, 265, 'V_1', { c: 'y', lx: -24, a: 'end' }) + (o ? '<path class="lc" style="stroke-width:3.4" d="M450 150 V265"/>' : o1(450, 150) + o1(450, 265)));
  const la = [[130, 265], [130, 150], [290, 150], [290, 265], [130, 265]], lb = [[130, 265], [130, 150], [450, 150], [450, 265], [130, 265]];
  const s5 = V('Example 19.8：右邊開路', 'MEASURE A, C', {
    svg: CK('a') + flow('f', la, 15, 'y', 4.2) + g('b', tx(550, 150, 'V_1 = 30I_1', 'ty', 18)) + g('c', tx(550, 195, 'V_2 = 20I_1 - 3I_1', 't', 17) + tx(550, 223, '= 17I_1', 'tc', 19)),
    p0: {}, live: (q, p, t) => q.flow('f', t * 70) },
    [['右邊放空，I<sub>2</sub> = 0，B、D 那兩項不見。', 'a'], ['一圈 10 + 20。', 'b'], ['往右走到底，被相依電源吃掉 3I<sub>1</sub>。', 'c']]);
  const s6 = V('左 ÷ 右', 'A AND C', {
    svg: g('a', tx(120, 190, 'A =', 'tr', 22) + frac(180, 184, 'V_1', 'V_2', 'ty', 21) + tx(222, 190, '=', 't', 20) + frac(268, 184, '30', '17', 't', 21) + tx(355, 190, '= 1.765', 'tr', 22)) + g('b', tx(120, 268, 'C =', 'tr', 22) + frac(180, 262, 'I_1', 'V_2', 'ty', 21) + tx(222, 268, '=', 't', 20) + frac(268, 262, '1', '17', 't', 21) + tx(365, 268, '= 0.0588 S', 'tr', 22)) + bar('S', 480, '送').replace('fy', 'fy') + bar('G', 565, '收'),
    p0: {}, end: 3.93, live: (q, p, t) => { const u = .75 + .25 * sin(t * 1.6); setBar(q, 'S', 110 * u, 0); setBar(q, 'G', 0, 110 * u / 1.765); } },
    [['A：要收 1 V，<b>得送 1.765 V</b>。', 'a'], ['C：順便算出要灌多少電流。', 'b']]);
  const s7 = V('換右邊短路', 'MEASURE B, D', {
    svg: CK('a', 1) + flow('f1', la, 5, 'y', 3.6) + flow('f2', lb, 22, 'c', 4.2) + '<circle data-l="n" class="lr" cx="290" cy="150" r="10"/>' + g('b', tx(290, 122, 'V_a = 3I_1', 'tr', 17)) + g('c', tx(552, 160, 'V_1 = 13I_1', 'ty', 18) + tx(552, 200, '-I_2 = I_1 - 3I_1/20', 't', 16.5) + tx(552, 228, '= 0.85I_1', 'tc', 19)),
    p0: {}, live: (q, p, t) => { q.flow('f1', t * 18); q.flow('f2', t * 75); q.m.n && q.m.n.setAttribute('r', (9 + 3 * sin(t * 4)).toFixed(1)); } },
    [['V<sub>2</sub> = 0，A、C 那兩項不見。', 'a'], ['中間這點被相依電源撐在 3I<sub>1</sub>。', 'b'], ['20 Ω 偷走一點，剩下的流出去。', 'c']]);
  const s8 = V('B 和 D', 'B AND D', {
    svg: g('a', tx(150, 180, 'B =', 'tr', 22) + frac(215, 174, 'V_1', '-I_2', 'ty', 21) + tx(262, 180, '=', 't', 20) + frac(312, 174, '13', '0.85', 't', 21) + tx(415, 180, '= 15.29 Ω', 'tr', 22)) + g('b', tx(150, 262, 'D =', 'tr', 22) + frac(215, 256, 'I_1', '-I_2', 'ty', 21) + tx(262, 262, '=', 't', 20) + frac(312, 256, '1', '0.85', 't', 21) + tx(405, 262, '= 1.176', 'tr', 22)) + g('a', '<path data-l="h1" class="lr" d="M196 207 h38" style="stroke-width:3"/>') + g('b', '<path data-l="h2" class="lr" d="M196 289 h38" style="stroke-width:3"/>') + tx(545, 222, '分母是 -I_2', 'tr', 17, 'b'),
    p0: {}, live: (q, p, t) => ['h1', 'h2'].forEach((n, i) => q.d(n, 'M' + (215 - 22 * sq(t / .9 + i)).toFixed(1) + ' ' + (207 + 82 * i) + ' H' + (215 + 22 * sq(t / .9 + i)).toFixed(1))) },
    [['一樣左 ÷ 右。', 'a'], ['右邊的電流記得用<b>流出去的 −I<sub>2</sub></b>。', 'b']]);
  const s9 = recap('先整理一下', 'WHAT WE HAVE SO FAR', [['右邊開路', 'A = V_1/V_2　　C = I_1/V_2', 'y'], ['右邊短路', 'B = V_1/(-I_2)　D = I_1/(-I_2)', 'c'], ['單位', 'A、D 沒有　B 是 Ω　C 是 S', 'r']], ['開路量 A、C。', '短路量 B、D。', '跟別組不同：<b>兩次都是動右邊</b>。'], { x: 215, fs: 17 });
  const s10 = V('最小的積木：一顆串聯', 'SERIES IMPEDANCE', {
    svg: g('a', el('z', 60, 160, 330, 160, 'Z', { c: 'c' }) + wire('M60 250 H330') + [60, 330].map(x => o1(x, 160) + o1(x, 250)).join('')) + flow('f', [[60, 160], [330, 160]], 7, 'y', 4.5) + g('b', tx(195, 212, '電流一樣，電壓多 Z(-I_2)', 't', 16.5)) + g('c', tx(420, 212, '[T] =', 't', 20) + mat(460, 172, [['1', 'Z'], ['0', '1']], 56, 'tr', null, 21)),
    p0: {}, live: (q, p, t) => q.flow('f', t * 55) },
    [['只有一顆 Z 橫著接。', 'a'], ['進多少電流、出多少電流；電壓掉一段。', 'b'], ['直接抄係數。', 'c']]);
  const s11 = V('最小的積木：一顆並聯', 'SHUNT ADMITTANCE', {
    svg: g('a', wire('M60 160 H330 M60 250 H330') + el('z', 195, 160, 195, 250, 'Y', { c: 'c' }) + [60, 330].map(x => o1(x, 160) + o1(x, 250)).join('')) + flow('f', [[60, 160], [330, 160]], 7, 'y', 4.5) + flow('d', [[195, 160], [195, 250]], 3, 'r', 4.5) + g('b', tx(195, 290, '電壓一樣，電流多 YV_2', 't', 16.5)) + g('c', tx(420, 212, '[T] =', 't', 20) + mat(460, 172, [['1', '0'], ['Y', '1']], 56, 'tr', null, 21)),
    p0: {}, live: (q, p, t) => { q.flow('f', t * 55); q.flow('d', t * 35); } },
    [['換成一顆 Y 直著接。', 'a'], ['兩邊電壓一樣；電流被分走一點。', 'b'], ['也是抄係數。這兩個值得背。', 'c']]);
  const s12 = V('算完一定要驗：AD − BC = 1', 'RECIPROCITY CHECK', {
    svg: g('a', tx(150, 132, 'Practice 19.8', 'ts', 15) + mat(95, 150, [['1.5', '11'], ['0.25', '2.5']], 62, 't', null, 20)) + '<path data-l="x1" class="lr" style="stroke-width:3" d="M112 160 L202 212"/><path data-l="x2" class="lc" style="stroke-width:3" d="M202 160 L112 212"/>' + g('b', tx(420, 165, '1.5 × 2.5 = 3.75', 'tr', 19) + tx(420, 200, '11 × 0.25 = 2.75', 'tc', 19)) + g('c', tx(420, 245, '3.75 - 2.75 = 1 ✓', 't', 21) + tx(320, 292, '不是 1：算錯了，或裡面有相依電源', 't', 16.5)),
    p0: {}, live: (q, p, t) => { const u = sq(t / 1.1); q.op('x1', .15 + .85 * u); q.op('x2', 1 - .85 * u); } },
    [['T 型電路 2、4、6 Ω 的答案。', 'a'], ['交叉相乘。', 'b'], ['沒有相依電源就<b>一定是 1</b>。免費的檢查。', 'c']]);
  const a13 = { x: 330, y: 130, w: 255, h: 145, X: [0, 100], Y: [0, 48] }, A13 = Ax(a13), Zi = z => (4 * z + 30) / (.1 * z + 1.5);
  const s13 = V('接上負載，看進去多少？', 'INPUT IMPEDANCE', {
    svg: g('a', wire('M22 156 H52 M248 156 H278') + '<rect class="card" x="52" y="122" width="196" height="68" rx="12" style="stroke:var(--v-c);stroke-width:2"/>' + tx(150, 150, 'A = 4　B = 30 Ω', 't', 16) + tx(150, 176, 'C = 0.1 S　D = 1.5', 't', 16)) + g('b', tx(75, 236, 'Z_{in} =', 'tr', 19) + frac(195, 230, 'AZ_L + B', 'CZ_L + D', 'tr', 19)) + g('c', axis(a13, { xt: [[50]], yt: [[20], [40]], xl: 'Z_L', yl: 'Z_in（Ω）' }) + '<path class="ln dl" d="M330 ' + A13.py(40) + ' H585"/>' + run('z', 'r')) + g('c', num('n', 500, 252, 'tr', 17)) + flow('f', [[22, 156], [52, 156]], 2, 'y', 4) + flow('h', [[248, 156], [278, 156]], 2, 'c', 4),
    p0: {}, live: (q, p, t) => { q.flow('f', t * 30); q.flow('h', t * 30); const u = sweep(t, 5, 1); go(q, 'z', A13, Zi, 0, 100, u); q.txt('n', 'Z_in = '.replace('_in', 'ᵢₙ') + Zi(100 * u).toFixed(1) + ' Ω'); } },
    [['Problem 19.48 的盒子。', 'a'], ['兩條方程相除，就是這條公式。', 'b'], ['負載從 0 拉到很大，Z 從 <b>B/D = 20</b> 爬向 <b>A/C = 40</b>。', 'c']]);
  const a14 = { x: 340, y: 130, w: 245, h: 145, X: [0, 40], Y: [0, 4] }, A14 = Ax(a14), Pw = r => 100 * r / (8 + r) / (8 + r);
  const s14 = V('最大功率：Example 19.9', 'MAXIMUM POWER', {
    svg: g('a', tx(160, 145, '50 V、10 Ω 接 [T]', 't', 17) + tx(160, 182, '電源短路 → Z_{Th} = 8 Ω', 'ty', 17) + tx(160, 214, '輸出開路 → V_{Th} = 10 V', 'tc', 17)) + g('b', axis(a14, { xt: [[8], [20]], yt: [[3.125]], xl: 'R_L', yl: 'P（W）' }) + '<path class="ln dl" d="M' + A14.px(8) + ' 130 V275"/>' + run('p', 'r')) + tx(160, 262, 'P = 10²/(4 × 8) = 3.125 W', 'tr', 17, 'c'),
    p0: {}, end: 6.245, live: (q, p, t) => { const x = 20 + 19.5 * sin(t * .9); q.d('pa', A14.ln(Pw, 0, 40)); q.d('pw', A14.ln(Pw, 0, Math.max(.2, x))); q.dot('pd', A14.px(x), A14.py(Pw(x))); } },
    [['先變成戴維寧：一顆電源、一顆電阻。', 'a'], ['換不同的負載，看功率。', 'b'], ['山頂在 <b>R<sub>L</sub> = Z<sub>Th</sub></b>。', 'c']]);
  const s15 = V('六組參數，一張表', 'ALL SIX SETS', {
    svg: [['z', 'V_1　V_2', 'I_1　I_2', '電阻 T 型'], ['y', 'I_1　I_2', 'V_1　V_2', 'Π 型'], ['h', 'V_1　I_2', 'I_1　V_2', '電晶體'], ['g', 'I_1　V_2', 'V_1　I_2', 'h 的反'], ['T', 'V_1　I_1', 'V_2　-I_2', '電線'], ['t', 'V_2　I_2', 'V_1　-I_1', 'T 的反']].map((r, i) => tx(100, 148 + i * 27, r[0], 'tr', 18, 'b') + tx(230, 148 + i * 27, r[1], 't', 16, 'b') + tx(385, 148 + i * 27, r[2], 't', 16, 'b') + tx(530, 148 + i * 27, r[3], 'ts', 15, 'b')).join('') + g('a', tx(100, 118, '參數', 'ts', 14) + tx(230, 118, '要算的', 'tr', 15) + tx(385, 118, '已知的', 'tc', 15) + tx(530, 118, '最常用在', 'ts', 14)) + g('b', '<rect data-l="h" class="fy" x="62" width="526" height="26" rx="8"/>') + '<path data-l="u" class="lr" style="stroke-width:2.4"/>',
    p0: {}, end: 5.99, live: (q, p, t) => { const a = (t / 1.2) % 6, k = Math.floor(a), e = sq(clamp((a - k - .6) / .4, 0, 1)); q.m.h && q.m.h.setAttribute('y', (129 + 27 * (k === 5 ? 5 - 5 * e : k + e)).toFixed(1)); q.d('u', 'M' + (230 + 155 * sq(t) - 24).toFixed(1) + ' 125 h48'); } },
    [['四個量，挑兩個當「已知」，剩兩個就是「要算的」。', 'a'], ['挑法不同，名字就不同。<b>量的方法全部一樣：讓一個已知變 0</b>。', 'b']]);
  const s16 = trap('三個坑', 'COMMON MISTAKES', [['A = V_2/V_1', 'A = V_1/V_2'], ['D = I_1/I_2', 'D = I_1/(-I_2)'], ['AD - BC = 0', 'AD - BC = 1']], ['T 是左 ÷ 右，不是右 ÷ 左。', '分母用流出去的電流。', '互易的檢查是 1。']);
  const s17 = fin('帶走這三句', 'TAKE HOME', [['A、C', '右邊開路'], ['B、D', '右邊短路'], ['驗算', 'AD - BC = 1']], 'CH19 前半結束，去刷題！', ['從收到的，推要送的。', '兩次都動右邊。', '例題往下滑。']);
  W.mount('#story', { id: 'ch19p4', title: '傳輸參數', after: '#tp', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17] });
})();
