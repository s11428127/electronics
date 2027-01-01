/* 電路學 CH16 PART 4 故事（16.5 狀態變數）—— 會動版（做法見 .claude/skills/live-story）
   主線 Example 16.10：L = 0.5 H、C = 0.25 F、R = 1 Ω → v′ = -4v + 4i、i′ = -2v + 2v_s、H = 8/(s² + 4s + 8)
   顏色：黃＝輸入、電容電壓 v；青＝電感電流 i；紅＝輸出、答案 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W || !W.X) return;
  const { V, Ax, P, dot, arr, num, fx, g, tx, box, card, frac, el, wire, flow, axis, sweep, clamp, run, go, plane, pole } = W, { cs, pm, recap, trap, fin, hz } = W.X;
  const e = Math.exp, sin = Math.sin, cos = Math.cos;
  /* 步階 v_s = 1 的狀態（可帶初值） */
  const sim = (v0, i0, T) => { const o = [[v0, i0]], h = T / 600, f = (a, b) => [-4 * a + 4 * b, -2 * a + 2]; let v = v0, i = i0; for (let k = 0; k < 600; k++) { const a = f(v, i), b = f(v + a[0] * h / 2, i + a[1] * h / 2); v += b[0] * h; i += b[1] * h; o.push([v, i]); } return j => t => o[clamp(Math.round(t / T * 600), 0, 600)][j]; };
  const S0 = sim(0, 0, 4), S1 = sim(0, 2, 4), S2 = sim(1.8, -.4, 4);
  /* 0 ↔ 1 來回滑 */
  const sq = u => .5 - .5 * cos(Math.PI * u);
  /* 矩陣：mat(名, x, y, [[..]..], 欄寬, 色陣列) */
  const mat = (x, y, m, w, c, k, fs) => { const h = m.length * 34; return g(k, '<path class="ln" d="M' + (x + 7) + ' ' + y + ' H' + x + ' V' + (y + h) + ' h7 M' + (x + m[0].length * w - 7) + ' ' + y + ' h7 V' + (y + h) + ' h-7"/>' + m.map((r, i) => r.map((s, j) => tx(x + w * (j + .5), y + 23 + i * 34, s, typeof c === 'string' ? c : 't', fs || 18)).join('')).join('')); };

  const s1 = V('輸入、輸出不只一個', 'THE PUZZLE', {
    svg: g('a', '<rect class="card" x="230" y="135" width="180" height="130" rx="16" style="stroke:var(--v-c);stroke-width:2.2"/>' + tx(320, 206, '電路', 'tc', 24) + tx(120, 160, '油門', 'ty', 16) + tx(120, 245, '煞車', 'ty', 16) + tx(520, 160, '速度', 'tr', 16) + tx(520, 245, '轉速', 'tr', 16) + ['1', '2'].map((s, i) => flow('i' + s, [[60, 180 + i * 45], [230, 180 + i * 45]], 5, 'y', 4.5) + flow('o' + s, [[410, 180 + i * 45], [580, 180 + i * 45]], 5, 'r', 4.5)).join('')) + tx(320, 292, 'H(s) = 輸出 ÷ 輸入　→　要算四個？', 't', 17, 'b'),
    p0: {}, live: (q, p, t) => ['1', '2'].forEach((s, i) => { q.flow('i' + s, t * (50 + i * 20)); q.flow('o' + s, t * (50 + i * 20)); }) },
    [['真正的系統，輸入、輸出都不只一個。', 'a'], ['H(s) 一次只能看一對。有沒有<b>一次裝下全部</b>的方法？', 'b']]);

  const s2 = V('比喻：遊戲存檔', 'ANALOGY: A SAVE POINT', {
    svg: g('a', '<path class="ln2" style="stroke-width:3" d="M50 270 H190 V235 H300 V205 H420 V240 H590"/>' + '<g data-l="pl"><circle class="dc" cx="0" cy="-12" r="9"/><path class="lc" d="M0 -3 V-0"/></g>') + g('b', '<path class="lr" d="M330 205 V140 L362 153 L330 166"/>' + tx(400, 150, '存檔點', 'tr', 17)) + tx(320, 128, '', 't', 12) + tx(150, 150, '位置、血量、金幣', 'ty', 16, 'c') + tx(150, 178, '只存這幾個就夠', 't', 15, 'c'),
    p0: {}, live: (q, p, t) => { const x = 50 + 540 * sweep(t, 5, .6), y = x < 190 ? 270 : x < 300 ? 235 : x < 420 ? 205 : 240; q.tr('pl', 'translate(' + x.toFixed(1) + ',' + (y - Math.abs(sin(t * 6)) * 8).toFixed(1) + ')'); } },
    [['玩遊戲不用記住全部過程。', 'a'], ['存檔點只記幾個數字，', 'b'], ['讀檔之後就能<b>接著玩</b>。這幾個數字就叫「狀態」。', 'c']]);

  const s3 = V('電路的存檔記什麼？', 'WHAT DOES A CIRCUIT REMEMBER', {
    svg: g('a', el('c', 120, 135, 120, 250, '', { c: 'y' }) + '<rect data-l="q1" class="fy" x="84" width="72" rx="4" style="fill-opacity:.5"/>' + tx(120, 278, '電容記得電壓 v', 'ty', 15)) + g('b', '<g data-l="wh"><circle class="ln2" cx="320" cy="190" r="42" style="stroke-width:5"/>' + [0, 60, 120].map(a => '<path class="lc" transform="rotate(' + a + ' 320 190)" d="M282 190 H358"/>').join('') + '</g>' + tx(320, 278, '電感記得電流 i', 'tc', 15)) + g('c', el('r', 520, 130, 520, 250, '') + tx(520, 278, '電阻什麼都不記', 'ts', 15)),
    p0: {}, end: 4.83, live: (q, p, t) => { const m = q.m.q1, h = 28 + 14 * sin(t * 1.3); if (m) { m.setAttribute('y', (187 - h).toFixed(1)); m.setAttribute('height', h.toFixed(1)); } q.tr('wh', 'rotate(' + (t * 90).toFixed(1) + ' 320 190)'); } },
    [['電容存了電，電壓不會馬上不見。', 'a'], ['電感像飛輪，電流不會馬上停。', 'b'], ['電阻沒有記憶。所以<b>狀態變數 = 電容電壓、電感電流</b>。', 'c']]);

  const CK = (k, lab) => pm(70, 150, 70, 275, 'v_s', { c: 'y', k, lx: -24, a: 'end' }) + g(k, el('l', 70, 150, 235, 150, '0.5 H', { c: 'c' }) + wire('M235 150 H345 M70 275 H345') + el('r', 235, 150, 235, 275, '1 Ω', { lx: -52, a: 'end' }) + el('c', 345, 150, 345, 275, '0.25 F', { c: 'y', lx: 2 })) + (lab || '');
  const s4 = V('選好兩個狀態', 'STEP 1: PICK THE STATES', {
    svg: CK('a') + g('a', flow('f', [[70, 150], [235, 150]], 5, 'c')) + g('b', arr('i', 'c', 3) + tx(200, 186, 'i', 'tc', 18)) + g('c', tx(364, 172, '+', 'ty', 18) + tx(364, 268, '−', 'ty', 18) + tx(395, 245, 'v', 'ty', 18)) + tx(520, 170, '電感 1 個、電容 1 個', 't', 15, 'd') + tx(520, 200, '→ 兩個狀態', 'tr', 17, 'd'),
    p0: {}, live: (q, p, t) => { q.flow('f', t * 45); q.arr('i', 165, 168, 205 + 4 * sin(t * 4), 168); } },
    [['Example 16.10。', 'a'], ['電感：它的電流 i。', 'b'], ['電容：它的電壓 v。', 'c'], ['有幾個儲能元件，就有幾個狀態。', 'd']]);

  const s5 = V('第二步之一：電容節點', 'STEP 2: KCL', {
    svg: CK('a') + g('a', '<circle data-l="n" class="lr" r="10" cx="290" cy="150"/>' + flow('f1', [[70, 150], [235, 150]], 5, 'c') + flow('f2', [[235, 150], [235, 275]], 4, 'r') + flow('f3', [[235, 150], [345, 150], [345, 275]], 7, 'y')) + card([['進來 i = 電阻 + 電容', 't', 15], ['i = v/1 + 0.25v′', 'tc', 17], ['v′ = -4v + 4i', 'tr', 19]], { x: 425, y: 135, w: 200, p: 'q', lh: 42, k: 'b' }),
    p0: {}, live: (q, p, t) => { q.flow('f1', t * 60); q.flow('f2', t * 30); q.flow('f3', t * 30); q.m.n && q.m.n.setAttribute('r', (9 + 3 * sin(t * 4)).toFixed(1)); } },
    [['v′（v 變多快）藏在電容電流裡，所以找<b>電容的節點</b>。', 'a'], ['電感電流進來，分給電阻和電容。', 'b q1'], ['電容電流 = Cv′。', 'q2'], ['把 v′ 留在左邊。第一條完成。', 'q3']]);

  const s6 = V('第二步之二：電感迴圈', 'STEP 2: KVL', {
    svg: CK('a') + g('a', flow('l', [[70, 150], [235, 150], [235, 275], [70, 275], [70, 150]], 16, 'c')) + card([['繞一圈電壓', 't', 15], ['v_s = 0.5i′ + v', 'tc', 17], ['i′ = -2v + 2v_s', 'tr', 19]], { x: 425, y: 135, w: 200, p: 'q', lh: 42, k: 'b' }),
    p0: {}, live: (q, p, t) => q.flow('l', t * 70) },
    [['i′ 藏在電感電壓裡，所以找<b>有電感的迴圈</b>。', 'a'], ['電源 = 電感 + 電容電壓。', 'b q1 q2'], ['把 i′ 留在左邊。第二條完成。', 'q3']]);

  const s7 = V('第三步：排成表格', 'STEP 3: MATRICES', {
    svg: g('a', tx(180, 130, 'v′ = -4v + 4i', 't', 18) + tx(460, 130, 'i′ = -2v + 0i + 2v_s', 't', 18)) + g('b', mat(55, 185, [['v′'], ['i′']], 44, 'tr') + tx(120, 225, '=', 't', 20) + mat(140, 185, [['-4', '4'], ['-2', '0']], 55, 'tc') + mat(262, 185, [['v'], ['i']], 42, 't')) + g('c', tx(328, 225, '+', 't', 20) + mat(350, 185, [['0'], ['2']], 44, 'ty') + tx(422, 225, 'v_s', 'ty', 19)) + g('b', '<rect data-l="hl" class="fr" rx="7" width="106" height="32" x="142"/>') + tx(195, 280, 'A', 'tc', 17, 'b') + tx(372, 280, 'B', 'ty', 17, 'c') + tx(540, 225, 'ẋ = Ax + Bz', 'tr', 18, 'c'),
    p0: {}, live: (q, p, t) => { const m = q.m.hl; if (m) m.setAttribute('y', (186 + 34 * sq(t / 1.4)).toFixed(1)); } },
    [['兩條式子寫整齊，沒有的補 0。', 'a'], ['只把<b>係數</b>抄進表格：第一列是 v′，第二列是 i′。', 'b'], ['輸入的係數另外放一格。這就是狀態方程。', 'c']]);

  const s8 = V('矩陣怎麼乘？', 'MATRIX TIMES VECTOR', {
    svg: g('a', mat(120, 145, [['-4', '4'], ['-2', '0']], 62, 'tc') + mat(262, 145, [['v'], ['i']], 50, 'ty') + tx(340, 185, '=', 't', 22) + mat(365, 145, [['-4v + 4i'], ['-2v + 0i']], 130, 'tr') + '<rect data-l="r" class="fc" rx="8" width="120" height="32" x="122"/><rect data-l="c" class="fy" rx="8" width="46" height="66" x="264" y="146"/><rect data-l="o" class="fr" rx="8" width="126" height="32" x="367"/>') + tx(320, 262, '橫的 × 直的：一個對一個乘，再加起來', 't', 17, 'a'),
    p0: {}, live: (q, p, t) => { const i = sq(t / 1.6); ['r', 'o'].forEach(n => q.m[n] && q.m[n].setAttribute('y', 146 + 34 * i)); } },
    [['矩陣只是縮寫。橫的一排，乘直的一排。', 'a'], ['乘出來就是剛剛那兩條。沒有新東西。', '']]);

  const s9 = V('輸出也要寫一條', 'OUTPUT EQUATION', {
    svg: CK('a') + g('a', flow('f', [[235, 150], [235, 275]], 5, 'r')) + tx(268, 235, 'i_x', 'tr', 17, 'a', 'start') + tx(510, 150, '要看電阻電流：', 't', 15, 'b') + tx(510, 180, 'i_x = v/R = v', 'tr', 18, 'b') + g('c', tx(440, 240, 'i_x =', 'tr', 18) + mat(470, 218, [['1', '0']], 34, 'tc') + mat(550, 201, [['v'], ['i']], 36, 't')) + tx(510, 294, 'y = Cx + Dz', 'tr', 17, 'c'),
    p0: {}, live: (q, p, t) => q.flow('f', t * 50) },
    [['題目想看電阻的電流 i<sub>x</sub>。', 'a'], ['用狀態表示就好，<b>不會有微分</b>。', 'b'], ['係數抄成 C。輸入沒有直接出現，所以 D = 0。', 'c']]);

  const s10 = recap('先整理一下', 'WHAT WE HAVE SO FAR', [['1 選', '電容電壓、電感電流', 'c'], ['2 寫', 'v′ 用 KCL、i′ 用 KVL', 'y'], ['3 排', 'ẋ = Ax + Bz　　y = Cx + Dz', 'r']], ['找會記東西的元件。', '左邊只留微分，右邊只有狀態和輸入。', '係數抄進表格，結束。'], { x: 200, fs: 17 });

  const a11 = { x: 60, y: 130, w: 235, h: 140, X: [0, 4], Y: [-.6, 2.1] }, A11 = Ax(a11), b11 = { x: 395, y: 130, w: 190, h: 140, X: [-.4, 2], Y: [-.6, 2.1] }, B11 = Ax(b11), R11 = [S0, S1, S2];
  const s11 = V('看狀態怎麼走', 'STATE TRAJECTORY', {
    svg: g('a', axis(a11, { yl: 'v 黃　i 青' }) + run('v', 'y') + run('i', 'c')) + g('b', axis(b11, { xl: 'v', yl: 'i' }) + P('tr', 'lr') + dot('td', 'dr', 6)) + g('c', '<circle class="ly" r="9" cx="' + B11.px(1) + '" cy="' + B11.py(1) + '"/>'),
    p0: {}, end: j => j < 2 ? 3.6 : 12.1, live: (q, p, t, j) => { const S = j < 2 ? S0 : R11[Math.floor(t / 4.2) % 3], v = S(0), i = S(1), u = (t % 4.2) / 3.4, U = clamp(u, 0, 1), z = Math.max(.02, 4 * U); go(q, 'v', A11, v, 0, 4, U); go(q, 'i', A11, i, 0, 4, U); let d = ''; for (let k = 0; k <= 150; k++) { const x = z * k / 150; d += (k ? 'L' : 'M') + B11.px(v(x)).toFixed(1) + ' ' + B11.py(i(x)).toFixed(1); } q.d('tr', d); q.dot('td', B11.px(v(z)), B11.py(i(z))); } },
    [['接上電源，兩個狀態一起變。', 'a'], ['換個看法：把 (v, i) 當成地圖上的一個點，看它<b>走過的路</b>。', 'b'], ['從不同的地方出發，最後都走到同一點。', 'c']]);

  const s12 = V('從表格算 H(s)', 'FROM STATES TO H(s)', {
    svg: box(120, 104, 400, 44, 'H(s) = C(sI - A)^{-1}B + D', 'a', 'r', 20) + g('b', tx(110, 218, 'sI - A =', 'tc', 18) + mat(165, 180, [['s', '0'], ['0', 's']], 46, 'ty') + tx(275, 220, '-', 't', 22) + mat(292, 180, [['-4', '4'], ['-2', '0']], 48, 'tc')) + g('c', tx(410, 220, '=', 't', 22) + mat(430, 180, [['s + 4', '-4'], ['2', 's']], 74, 'tr') + '<rect data-l="d" class="fy" rx="8" width="70" height="32" x="433" y="181"/>'),
    p0: {}, live: (q, p, t) => { const m = q.m.d, i = sq(t / 1.1); if (m) { m.setAttribute('x', 433 + 74 * i); m.setAttribute('y', 181 + 34 * i); } } },
    [['把狀態方程整條轉換、解出來，就是這條公式。', 'a'], ['先算 sI − A：對角線放 s，減掉 A。', 'b'], ['記法：<b>對角線多 s，其他變號</b>。', 'c']]);

  const s13 = V('2×2 反矩陣：換、反、除', 'INVERSE OF A 2×2', {
    svg: g('a', '<path class="ln" d="M127 140 h-7 v78 h7 M283 140 h7 v78 h-7"/>' + '<g data-l="A">' + tx(0, 0, 's + 4', 'tc', 19) + '</g><g data-l="D">' + tx(0, 0, 's', 'tc', 19) + '</g><g data-l="B1">' + tx(0, 0, '-4', 'ty', 19) + '</g><g data-l="B2">' + tx(0, 0, '4', 'ty', 19) + '</g><g data-l="C1">' + tx(0, 0, '2', 'ty', 19) + '</g><g data-l="C2">' + tx(0, 0, '-2', 'ty', 19) + '</g>') + g('d', tx(415, 152, '行列式', 't', 15) + tx(460, 185, 's(s + 4) - (-4)(2)', 't', 17) + tx(460, 216, '= s^2 + 4s + 8', 'tr', 20)) + tx(320, 275, '主對角對調、另外兩個變號、除以行列式', 't', 16, 'c'),
    p0: { u: 0, w: 0 }, k: 2, live: (q, p, t) => { const u = p.u, a = Math.PI * u, X = [160, 250], Y = [168, 206]; const mv = (n, x, y) => q.tr(n, 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')'); mv('A', X[0] + 90 * u, Y[0] + 38 * u - 16 * sin(a)); mv('D', X[1] - 90 * u, Y[1] - 38 * u + 16 * sin(a)); const b = 1 + .06 * sin(t * 3); ['B1', 'B2'].forEach(n => q.tr(n, 'translate(' + X[1] + ',' + Y[0] + ') scale(' + b.toFixed(3) + ')')); ['C1', 'C2'].forEach(n => q.tr(n, 'translate(' + X[0] + ',' + Y[1] + ') scale(' + b.toFixed(3) + ')')); q.op('B1', 1 - p.w); q.op('C1', 1 - p.w); q.op('B2', p.w); q.op('C2', p.w); } },
    [['反矩陣有口訣。這是剛剛的 sI − A。', 'a'], ['主對角線<b>對調</b>。', '', '', { p: { u: 1 } }], ['另外兩個<b>變號</b>。', 'c', '', { p: { u: 1, w: 1 } }], ['最後除以行列式。它會變成 H 的<b>分母</b>。', 'd']]);

  const a14 = { x: 65, y: 145, w: 210, h: 120, X: [-4, 1.5], Y: [-3, 3] }, A14 = Ax(a14), b14 = { x: 365, y: 145, w: 230, h: 120, X: [0, 4], Y: [0, 1.25] }, B14 = Ax(b14);
  const s14 = V('得到 H(s)', 'EXAMPLE 16.10 SOLVED', {
    svg: g('a', tx(190, 123, 'H =', 'tr', 19) + frac(300, 117, '8', 's^2 + 4s + 8', 'tr', 18)) + g('b', plane(a14, A14) + pole('p1', 'r') + pole('p2', 'r') + tx(A14.px(-2) - 10, 195, '-2 ± j2', 'tr', 14, null, 'end')) + g('c', axis(b14, { yt: [[1]], yl: 'i_x（步階）' }) + run('y', 'r')),
    p0: {}, live: (q, p, t) => { q.pole('p1', A14.px(-2), A14.py(2)); q.pole('p2', A14.px(-2), A14.py(-2)); go(q, 'y', B14, S0(0), 0, 4, sweep(t, 3, .8)); } },
    [['左邊乘 C、右邊乘 B，只剩這個。', 'a'], ['極點就是<b>行列式 = 0</b>：−2 ± j2。', 'b'], ['在左邊、有虛部：晃一下就停。跟前面的方法答案一樣。', 'c']]);

  const s15 = V('只給微分方程也行', 'EXAMPLE 16.12', {
    svg: box(150, 104, 340, 44, 'y″ + 3y′ + 2y = 5z', 'a', 'y', 20) + g('b', tx(110, 190, 'x_1 = y', 'tc', 19) + tx(110, 226, 'x_2 = y′', 'tc', 19) + flow('f', [[165, 208], [265, 208]], 4, 'c')) + g('c', tx(290, 190, 'ẋ_1 = x_2', 'tr', 19, null, 'start') + tx(420, 190, '← 照定義抄', 'ts', 14, null, 'start')) + g('d', tx(290, 226, 'ẋ_2 = -2x_1 - 3x_2 + 5z', 'tr', 19, null, 'start') + tx(290, 256, '← 原式把 y″ 留左邊', 'ts', 14, null, 'start')) + tx(130, 280, '幾階 = 幾個', 'ty', 16, 'd'),
    p0: {}, live: (q, p, t) => q.flow('f', t * 45) },
    [['題目沒有電路，只給方程。', 'a'], ['二階 → 取兩個狀態：y 自己、y 的微分。', 'b'], ['第一條：照定義。', 'c'], ['第二條：原式搬項，<b>搬過去變號</b>。', 'd']]);

  const s16 = trap('三個坑', 'COMMON MISTAKES', [['右邊留著 i_R、v_L', '全換成狀態和輸入'], ['右邊出現 ż', '重選 x_2 = y′ - z'], ['B(sI - A)^{-1}C', 'C(sI - A)^{-1}B']], ['電阻的量用歐姆定律換掉。', '輸入的微分不能留（Problem 16.92）。', '矩陣不能亂換順序。']);
  const s17 = fin('帶走這三步', 'TAKE HOME', [['選', 'v_C、i_L'], ['寫', 'KCL、KVL'], ['排', 'A、B、C、D']], '下一頁：電路會不會爆掉？', ['狀態是電路的存檔。', '兩條式子抄進表格就好。', '例題往下滑。']);

  W.mount('#story', { id: 'ch16p4', title: '狀態變數', after: '#sv', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17] });
})();
