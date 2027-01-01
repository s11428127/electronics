/* 工數期末② 傅立葉級數故事（會動版，零件：shared/live.js、fourier-live.js）
   謎題（老師例題 2）：圓圓的 sin 怎麼拼出直角？(4/π)(sin t + ⅓ sin 3t + ⅕ sin 5t …) 是哪來的？ */
(function () {
  'use strict';
  const W = window.__FL; if (!W) return;
  const { V, Ax, P, dot, arr, num, g, tx, box, card, axis, sweep, ease, clamp, mix, fx, run, go, goW, stems, mSvg, meas, sqf, integ, PI } = W;
  const sin = Math.sin, cos = Math.cos, SQ = [[-PI, 0, -1], [0, PI, 1]], SQN = [[-PI, 0, 3], [0, PI, -3]], PU = [[-PI / 2, PI / 2, 1], [PI / 2, 1.5 * PI, 0]];
  const piT = [[-PI, '-π'], [PI, 'π'], [2 * PI, '2π']];
  const part = (t, n) => { let v = 0; for (let i = 0; i < n; i++) { const k = 2 * i + 1; v += clamp(n - i, 0, 1) * 4 / (k * PI) * sin(k * t); } return v; };

  /* 1 謎題 */
  const a1 = { x: 45, y: 135, w: 240, h: 100, X: [0, 4 * PI], Y: [-1.2, 1.2] }, A1 = Ax(a1), b1 = Object.assign({}, a1, { x: 355 }), B1 = Ax(b1);
  const s1 = V('圓的能不能拼成方的？', 'THE QUESTION', {
    svg: g('a', axis(a1) + run('s', 'c')) + g('b', axis(b1) + run('f', 'y')) + tx(328, 160, '→ ？', 't', 22, 'c') + tx(320, 285, '(4/π)( sin t + ⅓ sin 3t + ⅕ sin 5t + ⋯ )', 'tr', 19, 'd'),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 3, .8); go(q, 's', A1, sin, 0, 4 * PI, u); goW(q, 'f', B1, SQ, 2 * PI, 0, 4 * PI, u); } },
    [['左邊是 sin，圓圓的，到處都沒有角。', 'a'], ['右邊是老師例題 2 的方波，全部都是直角。', 'b'], ['只用圓的東西，<b>拼得出直角</b>嗎？', 'c'], ['老師的答案說可以，配方長這樣。', 'd'], ['4/π 哪來的？為什麼只有 1、3、5？等一下解。']]);

  /* 2 拼 */
  const a2 = { x: 60, y: 125, w: 510, h: 150, X: [-1.5 * PI, 2.5 * PI], Y: [-1.45, 1.45] }, A2 = Ax(a2), L2 = a2.X;
  const s2 = V('動手拼拼看', 'BUILD IT', {
    svg: g('a', axis(a2, { xt: piT, yt: [[1]] }) + P('f', 'ly', ' style="stroke-width:1.8"')) + g('b', [0, 1, 2].map(i => P('h' + i, 'lc thin')).join('') + run('s', 'r')) + num('n', 500, 298, 'tr', 16),
    p0: { n: 0 }, k: 2.2, live: (q, p, t, j) => { q.d('f', A2.pl(W.wave(SQ, 2 * PI, L2[0], L2[1]))); [0, 1, 2].forEach(i => { const k = 2 * i + 1; q.d('h' + i, A2.ln(x => clamp(p.n - i, 0, 1) * 4 / (k * PI) * sin(k * x), L2[0], L2[1])); }); go(q, 's', A2, x => part(x, p.n), L2[0], L2[1], sweep(t, 3, .8), 300); q.txt('n', j ? '用了 ' + Math.max(1, Math.round(p.n)) + ' 個 sin' : ''); } },
    [['黃色是目標：這個方波。', 'a'], ['先放<b>一個 sin</b>。有點像，但差很多。', 'b', '', { p: { n: 1 } }], ['加一個<b>快 3 倍、小 3 倍</b>的。頂端變平了。', '', '', { p: { n: 2 } }], ['再加快 5 倍、小 5 倍的。更像了。', '', '', { p: { n: 3 } }], ['一直加到 12 個，幾乎就是方波。<b>拼得出來！</b>', '', '', { p: { n: 12 } }]]);

  /* 3 轉圈圈 */
  const a3 = { x: 285, y: 120, w: 310, h: 170, X: [0, 3.2 * PI], Y: [-1.7, 1.7] }, A3 = Ax(a3), C3 = [145, 205], R3 = 50;
  const s3 = V('換個看法：一串會轉的箭頭', 'SPINNING ARROWS', {
    svg: g('a', '<circle class="disc" cx="145" cy="205" r="64"/><path class="ln2" d="M60 205 H605"/>' + P('w', 'lr') + P('ds', 'li dl') + arr('v0', 'c', 3.4) + arr('v1', 'c', 2.6) + arr('v2', 'c', 2.2) + dot('o', 'dr') + dot('o2', 'dr')),
    p0: { b: 0, c: 0 }, live: (q, p, t) => { const th = 1.7 * t, am = [1, p.b / 3, p.c / 5]; let x = C3[0], y = C3[1]; am.forEach((m, i) => { const k = 2 * i + 1, X = x + R3 * 4 / PI * m * cos(k * th), Y = y - R3 * 4 / PI * m * sin(k * th); q.arr('v' + i, x, y, X, Y); x = X; y = Y; });
      q.d('w', A3.ln(s => 4 / PI * am.reduce((v, m, i) => v + m * sin((2 * i + 1) * (th - s)), 0), 0, 3.1 * PI, 300)); q.dot('o', x, y); q.dot('o2', A3.px(0), y); q.d('ds', 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'H' + A3.px(0)); } },
    [['sin 就是一支轉圈的箭頭，看它的高度。', 'a'], ['尖端再接一支：短 3 倍、<b>快 3 倍</b>。', '', '', { p: { b: 1 } }], ['再接一支：短 5 倍、快 5 倍。', '', '', { p: { c: 1 } }], ['每支都在轉圓圈，合起來卻畫出<b>方方的</b>波。']]);

  /* 4 配方 */
  const cell = i => ({ x: 45 + i * 195, y: 125, w: 150, h: 60, X: [0, 2 * PI], Y: [-1.2, 1.2] }), C4 = [0, 1, 2].map(i => Ax(cell(i)));
  const s4 = V('像打果汁的配方', 'THE RECIPE', {
    svg: ['1（一直平的）', 'cos 家族', 'sin 家族'].map((n, i) => g('c' + i, axis(cell(i), { xl: ' ' }) + run('w' + i, 'c') + tx(120 + i * 195, 212, n, 'tc', 14.5)) + tx(120 + i * 195, 244, ['放 a_0', '各放 a_n', '各放 b_n'][i], 'tr', 18, 'd')).join('') + tx(320, 288, 'f(t) = a_0 + Σ a_n cos nω_0t + Σ b_n sin nω_0t', 't', 18, 'e'),
    p0: {}, end: 9.2, live: (q, p, t) => { const u = Math.min(1, (t % 3.3) / 2.6), k = 1 + Math.floor(t / 3.3) % 3; [() => .7, x => cos(k * x), x => sin(k * x)].forEach((f, i) => go(q, 'w' + i, C4[i], f, 0, 2 * PI, u)); } },
    [['把 f(t) 想成一杯果汁，原料只有三種。', 'c0 c1 c2'], ['cos 和 sin 各有一整個家族：1 倍快、2 倍快、3 倍快……'], ['每種放多少，就是<b>係數</b> a_0、a_n、b_n。', 'd'], ['這條就是<b>傅立葉級數</b>。', 'e'], ['題目永遠只問一件事：<b>這三個係數是多少</b>。']]);

  /* 5 名字 */
  const row = i => ({ x: 290, y: 112 + i * 49, w: 280, h: 34, X: [0, 2 * PI], Y: [-1.1, 1.1] }), R5 = [0, 1, 2, 3].map(i => Ax(row(i)));
  const s5 = V('每一項都有名字', 'NAMES', {
    svg: [['a_0', '直流'], ['n = 1', '基頻'], ['n = 2', '2 倍頻'], ['n = 3', '3 倍頻']].map((r, i) => g('k' + i, tx(95, 135 + i * 49, r[0], 't', 17) + tx(195, 135 + i * 49, r[1], 'tc', 18) + '<path class="ln2" d="M290 ' + (129 + i * 49) + ' H570"/>' + run('w' + i, 'c'))).join(''),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 3, .7); [0, 1, 2, 3].forEach(i => go(q, 'w' + i, R5[i], x => i ? sin(i * x) : .6, 0, 2 * PI, u)); } },
    [['n = 0 那項不會動，叫<b>直流</b>，就是平均高度。', 'k0'], ['n = 1 跟 f(t) 一樣快，叫<b>基頻</b>，ω_0 = 2π/T。', 'k1'], ['再來是 2 倍、3 倍，同一段時間多轉幾圈。', 'k2 k3'], ['<b>只能是整數倍</b>。這樣轉完一個週期，大家才會同時回到起點。']]);

  /* 6 影子 */
  const s6 = V('怎麼知道要放多少？', 'MEASURE IT', {
    svg: g('a', '<path class="lc" d="M150 200 H330 M240 290 V110" style="stroke-width:1.8"/>' + tx(340, 205, 'x', 'tc', 15, null, 'start') + tx(250, 115, 'y', 'tc', 15, null, 'start')) + g('b', P('sx', 'lr', ' style="stroke-width:7"') + P('dx', 'li dl')) + g('c', P('sy', 'lr', ' style="stroke-width:7"') + P('dy', 'li dl')) + g('a', arr('v', 'y', 4)) + num('nx', 400, 165, 'tr', 17, 'start') + num('ny', 400, 200, 'tr', 17, 'start'),
    p0: {}, end: 6.98, live: (q, p, t, j) => { const a = .75 + .6 * sin(t * .9), x = 240 + 88 * cos(a), y = 200 - 88 * sin(a), s = v => v.toFixed(1); q.arr('v', 240, 200, x, y); q.d('sx', 'M240 200H' + s(x)); q.d('dx', 'M' + s(x) + ' ' + s(y) + 'V200'); q.d('sy', 'M240 200V' + s(y)); q.d('dy', 'M' + s(x) + ' ' + s(y) + 'H240'); q.txt('nx', j ? 'x 方向：' + fx(cos(a), 2) : ''); q.txt('ny', j > 1 ? 'y 方向：' + fx(sin(a), 2) : ''); } },
    [['先看簡單的：一支黃色箭頭，問它 x、y 方向各有多少。', 'a'], ['往下照光，影子就是「<b>x 方向有多少</b>」。', 'b'], ['往旁邊照，就是「<b>y 方向有多少</b>」。', 'c'], ['f(t) 也一樣：對每個 sin、cos <b>照一次影子</b>，就知道要放多少。']]);

  /* 7 正交 */
  const a7 = { x: 60, y: 118, w: 330, h: 72, X: [-PI, PI], Y: [-1.25, 1.25] }, A7 = Ax(a7), b7 = { x: 60, y: 218, w: 330, h: 76, X: [-PI, PI], Y: [-1.25, 1.25] }, B7 = Ax(b7);
  const s7 = V('函數的「照影子」：乘起來再積分', 'MULTIPLY AND INTEGRATE', {
    svg: mSvg(a7, b7) + g('a', tx(430, 140, '黃：sin t', 'ty', 15, null, 'start')) + num('n', 430, 165, 'tc', 15, 'start') + num('s', 430, 240, 'tr', 17, 'start') + g('x', tx(430, 270, '沒有這個成分', 't', 15, null, 'start')),
    p0: { n: 1 }, k: 2, live: (q, p, t, j) => { const v = meas(q, A7, B7, sin, x => sin(p.n * x), -PI, PI, sweep(t, 3, 1.2)); q.txt('n', j ? '青：sin ' + (Math.abs(p.n - 1) < .03 ? '' : fx(p.n, Math.abs(p.n - Math.round(p.n)) < .03 ? 0 : 1)) + 't' : ''); q.txt('s', j > 1 ? '累積面積 = ' + fx(v, 2) : ''); } },
    [['函數沒有影子，換個動作。黃色是 f(t)，先用 sin t 試。', 'a'], ['青色是拿來量的尺，也是 sin t，剛好重疊。', 'a1'], ['每一刻<b>相乘</b>，把面積加起來。全是正的，越加越多。', 'a2'], ['尺換成 sin 2t：有正有負。', '', '', { p: { n: 2 } }], ['加到最後<b>剛好 0</b>，代表完全沒有這個成分。', 'x'], ['換 sin 3t 也是 0。所以每個係數可以<b>分開量</b>，不會互相干擾。', '', '', { p: { n: 3 } }]]);

  /* 8 量方波 */
  const a8 = { x: 50, y: 118, w: 270, h: 72, X: [-PI, PI], Y: [-1.3, 1.3] }, A8 = Ax(a8), b8 = Object.assign({}, a8, { y: 218, h: 76 }), B8 = Ax(b8), c8 = { x: 395, y: 135, w: 195, h: 120, X: [0, 6.6], Y: [0, 1.5] }, D8 = Ax(c8);
  const s8 = V('拿來量方波', 'MEASURE THE SQUARE WAVE', {
    svg: mSvg(a8, b8) + g('b', axis(c8, { xt: [1, 2, 3, 4, 5, 6].map(n => [n]), yt: [[4 / PI, '4/π']], xl: ' ', yl: 'b_n' }) + P('st', 'lr', ' style="stroke-width:5"')) + num('s', 490, 292, 'tr', 16),
    p0: { n: 1 }, k: 2, live: (q, p, t, j) => { const u = sweep(t, 2.6, 1.6), v = meas(q, A8, B8, sqf, x => sin(p.n * x), -PI, PI, u); const now = Math.round(p.n), f = Math.abs(p.n - now) < .05 ? u : 0, r = []; for (let n = 1; n <= 5; n++) if (j >= 5 || n < now) r.push([n, n % 2 ? 4 / PI / n : 0]); if (j < 5) r.push([now, now % 2 ? 4 / PI / now * f : 0]); q.d('st', stems(D8, r)); q.txt('s', j > 1 ? '面積 ' + fx(v, 2) + ' ÷ π = ' + fx(v / PI, 2) : ''); } },
    [['現在黃色換成方波，青色是 sin t。', 'a a1'], ['相乘：左邊負負得正，右邊正正得正，<b>全是正的</b>。', 'a2'], ['面積 4，除以 π，得到 <b>4/π</b>，大約 1.27。謎題解一半了！', 'b'], ['換 sin 2t：正負抵消，<b>b_2 = 0</b>。', '', '', { p: { n: 2 } }], ['換 sin 3t：只剩一點點，是 4/3π。', '', '', { p: { n: 3 } }], ['一直量下去，就長出一根一根的。偶數全是 0。', '', '', { p: { n: 5 } }]]);

  /* 9 為什麼除以 π */
  const a9 = { x: 60, y: 130, w: 320, h: 120, X: [-PI, PI], Y: [0, 1.25] }, A9 = Ax(a9);
  const s9 = V('為什麼前面是 2/T？', 'WHY 2 OVER T', {
    svg: g('a', axis(a9, { xt: [[-PI, '-π'], [PI, 'π']], yt: [[1]] }) + P('ar', 'fr', ' style="fill-opacity:.42"') + run('m', 'r')) + g('b', P('h', 'lc', ' stroke-dasharray="6 6"') + tx(392, 194, '平均 ½', 'tc', 14, null, 'start')) + card([['面積 = ½ × T', 'tr', 17], ['所以要除以 T/2', 't', 17], ['也就是乘 2/T', 'tr', 18]], { x: 425, y: 205, w: 190, lh: 30, k: 'c', p: 'q' }) + tx(470, 140, 'sin t × sin t', 'tr', 17, 'a'),
    p0: { m: 0 }, live: (q, p, t) => { const f = x => mix(sin(x) ** 2, .5, p.m), u = sweep(t, 2.6, 1); go(q, 'm', A9, f, -PI, PI, u); q.d('ar', A9.ar(f, -PI, -PI + 2 * PI * u)); q.d('h', A9.ln(() => .5, -PI, PI)); } },
    [['sin 自己量自己，面積應該要算「1 份」。', 'a'], ['可是它有高有低。', ''], ['把山推平填進谷裡：<b>平均高度是一半</b>。', 'b', '', { p: { m: 1 } }], ['所以面積只有 ½ × T，不是 T。', 'c q1'], ['要還原成 1 份，就得<b>乘 2/T</b>。', 'q2 q3'], ['a_0 的尺是 1，平均就是 1，所以它只除以 T。', '', '', { p: { m: 0 } }]]);

  /* 10 整理 */
  const a10 = { x: 45, y: 135, w: 190, h: 105, X: [-PI, PI], Y: [-1.3, 1.3] }, A10 = Ax(a10);
  const s10 = V('先整理一下', 'SUMMARY', {
    svg: g('a', axis(a10, { xt: [[-PI, '-T/2'], [PI, 'T/2']] }) + P('ma', 'fr') + P('f', 'ly') + P('tl', 'lc')) + card([['a_0 = (1/T) ∫ f(t) dt', 'tr', 17], ['a_n = (2/T) ∫ f(t) cos nω_0t dt', 'tr', 17], ['b_n = (2/T) ∫ f(t) sin nω_0t dt', 'tr', 17]], { x: 275, y: 120, w: 340, lh: 46, k: 'a', p: 'q' }) + tx(445, 300, '都積一個週期：-T/2 到 T/2', 'ts', 14, 'a'),
    p0: {}, live: (q, p, t, j) => { const tl = [() => 1, cos, sin][Math.min(j, 2)], m = x => sqf(x) * tl(x); q.d('f', A10.ln(sqf, -PI, PI, 400)); q.d('tl', A10.ln(tl, -PI, PI)); q.d('ma', A10.ar(m, -PI, -PI + 2 * PI * Math.max(.01, sweep(t, 2.4, 1)), 200)); } },
    [['a_0：尺是 1，就是面積除以週期，<b>平均高度</b>。', 'a q1'], ['a_n：尺是 <b>cos</b>，乘起來再積分。', 'q2'], ['b_n：尺是 <b>sin</b>。', 'q3'], ['三條的動作都一樣：<b>乘上尺、加面積、除一下</b>。']]);

  /* 11 12 單位圓 */
  const c11 = { x: 385, y: 135, w: 205, h: 130, X: [0, 6.6], Y: [-1.3, 2.3] }, A11 = Ax(c11), turn = (t, d) => { const n = Math.floor(t / d) % 6, u = ease((t % d) / (d * .55)); return [n, u]; };
  const s11 = V('每題都會卡：cos nπ', 'COS N PI', {
    svg: g('a', '<circle class="disc" cx="180" cy="195" r="72"/><path class="ln2" d="M85 195 H275 M180 108 V282"/>' + P('sh', 'lr', ' style="stroke-width:7"') + arr('v', 'c', 4)) + num('n', 180, 302, 't', 16) + g('b', axis(c11, { xt: [1, 2, 3, 4, 5, 6].map(n => [n]), yt: [[1], [-1, '−1']], xl: ' ' }) + P('st', 'lr', ' style="stroke-width:5"') + num('l', 490, 125, 'tr', 16)),
    p0: { m: 0 }, end: 4.95, live: (q, p, t, j) => { const [n, u] = turn(t, 1.25), a = PI * (n + u), v = k => k % 2 ? -1 : 1; q.arr('v', 180, 195, 180 + 72 * cos(a), 195 - 72 * sin(a)); q.d('sh', 'M180 195H' + (180 + 72 * cos(a)).toFixed(1)); q.txt('n', 'n = ' + (n + 1) + '：' + (u > .97 ? 'cos nπ = ' + (n % 2 ? '1' : '−1') : '⋯')); const r = []; for (let k = 1; k <= 6; k++) r.push([k, mix(v(k), 1 - v(k), p.m) * (k <= n || j > 2 ? 1 : k === n + 1 ? u : 0)]); q.d('st', stems(A11, r)); q.txt('l', p.m > .5 ? '1 − cos nπ' : 'cos nπ'); } },
    [['算到最後幾乎每題都有 cos nπ。它只是<b>轉 n 個半圈</b>。', 'a'], ['奇數個半圈，停在左邊：<b>-1</b>。偶數個，回到右邊：<b>+1</b>。'], ['一根一根排出來，就是上下上下。', 'b'], ['最常出現的是 1 - cos nπ：奇數是 <b>2</b>，偶數是 <b>0</b>。', '', '', { p: { m: 1 } }], ['<b>偶數項就是這樣不見的</b>，只剩 1、3、5。']]);
  const s12 = V('另一個：sin(nπ/2)', 'SIN N PI OVER 2', {
    svg: g('a', '<circle class="disc" cx="180" cy="195" r="72"/><path class="ln2" d="M85 195 H275 M180 108 V282"/>' + P('sh', 'lr', ' style="stroke-width:7"') + arr('v', 'c', 4)) + num('n', 180, 302, 't', 16) + g('b', axis(Object.assign({}, c11, { X: [0, 6.6], Y: [-1.4, 1.4] }), { xt: [1, 2, 3, 4, 5, 6].map(n => [n]), yt: [[1], [-1, '−1']], xl: ' ' }) + P('st', 'lr', ' style="stroke-width:5"') + tx(490, 125, 'sin(nπ/2)', 'tr', 16)),
    p0: {}, end: 4.95, live: (q, p, t, j) => { const B = Ax(Object.assign({}, c11, { Y: [-1.4, 1.4] })), [n, u] = turn(t, 1.25), a = PI / 2 * (n + u), v = k => [0, 1, 0, -1][k % 4], y = 195 - 72 * sin(a); q.arr('v', 180, 195, 180 + 72 * cos(a), y); q.d('sh', 'M180 195V' + y.toFixed(1)); q.txt('n', 'n = ' + (n + 1) + '：' + (u > .97 ? '高度 = ' + fx(v(n + 1), 0) : '⋯')); const r = []; for (let k = 1; k <= 6; k++) r.push([k, v(k) * (k <= n || j > 3 ? 1 : k === n + 1 ? u : 0)]); q.d('st', stems(B, r)); } },
    [['這個每次只轉 <b>90°</b>，看高度。', 'a'], ['n = 1、5、9：在頂端，<b>+1</b>。', 'b'], ['n = 3、7、11：在底端，<b>-1</b>。'], ['n 是偶數：躺平，高度 <b>0</b>。'], ['所以奇數項是<b>一正一負輪流</b>。']]);

  /* 13 奇偶 */
  const a13 = { x: 50, y: 130, w: 220, h: 95, X: [-7, 7], Y: [-1.2, 1.2] }, A13 = Ax(a13), b13 = Object.assign({}, a13, { x: 360 }), B13 = Ax(b13);
  const pair = (A, f, n) => (q, t) => { const x = 3.3 - 3.1 * cos(t * .8), s = v => v.toFixed(1), Y = [A.py(f(-x)), A.py(f(x))]; q.d(n, A.ln(f, -7, 7)); q.dot(n + 'l', A.px(-x), Y[0]); q.dot(n + 'r', A.px(x), Y[1]); q.d(n + 'j', 'M' + s(A.px(-x)) + ' ' + s(Y[0]) + 'L' + s(A.px(x)) + ' ' + s(Y[1])); };
  const ev = pair(A13, cos, 'e'), od = pair(B13, sin, 'o'), pS = n => P(n + 'j', 'li dl') + P(n, 'lc') + dot(n + 'l', 'dr') + dot(n + 'r', 'dr');
  const s13 = V('偷懶大法：看左右', 'EVEN AND ODD', {
    svg: g('a', axis(a13) + pS('e') + tx(160, 252, '偶函數：像照鏡子', 't', 15)) + g('b', axis(b13) + pS('o') + tx(470, 252, '奇函數：左右差負號', 't', 15)) + tx(160, 287, 'b_n = 0', 'tr', 19, 'c') + tx(470, 287, 'a_0 = a_n = 0', 'tr', 19, 'd'),
    p0: {}, end: 2.95, live: (q, p, t) => { ev(q, t); od(q, t); } },
    [['看兩個紅點：左右永遠<b>一樣高</b>。這叫偶函數，cos 就是。', 'a'], ['這邊一個高、一個就低，<b>差一個負號</b>。叫奇函數，sin 就是。', 'b'], ['f(t) 是偶的，配方裡就只有偶的原料：<b>b_n 直接寫 0</b>。', 'c'], ['f(t) 是奇的，<b>a_0、a_n 直接寫 0</b>。少算兩個！', 'd'], ['拿到題目<b>第一件事就是看左右</b>，再動筆。']]);

  /* 14 一半 */
  const a14 = { x: 80, y: 125, w: 470, h: 105, X: [-PI, PI], Y: [0, 1.2] }, A14 = Ax(a14);
  const s14 = V('剩下那個，也只算一半', 'HALF THE WORK', {
    svg: g('a', axis(a14, { xt: [[-PI, '-T/2'], [PI, 'T/2']] }) + P('l', 'fr') + P('r', 'fr', ' style="fill-opacity:.5"') + P('m', 'lr') + dot('dl', 'dr') + dot('dr', 'dr')) + num('n', 320, 288, 'tr', 17),
    p0: { o: 1 }, live: (q, p, t, j) => { const f = x => Math.abs(sin(x)), z = Math.max(.02, PI * sweep(t, 2.6, 1)), L = p.o * z; q.d('m', A14.ln(f, -PI, PI)); q.d('r', A14.ar(f, 0, z)); q.d('l', L > .01 ? A14.ar(f, -L, 0) : 'M0 0'); q.dot('dr', A14.px(z), A14.py(f(z))); q.dot('dl', p.o > .5 ? A14.px(-z) : -50, A14.py(f(z))); q.txt('n', j < 2 ? '左邊 + 右邊 = ' + fx(2 * (1 - cos(z)), 2) : '右邊 ' + fx(1 - cos(z), 2) + ' × 2 = ' + fx(2 * (1 - cos(z)), 2)); } },
    [['方波乘上 sin t：<b>奇 × 奇 = 偶</b>，左右一定一樣。', 'a'], ['左邊多少，右邊就多少。'], ['那就<b>只積右半邊，再乘 2</b>。', '', '', { p: { o: 0 } }], ['所以 2/T 積全部，變成 <b>4/T 積一半</b>。a_0 也從 1/T 變 2/T。']]);

  /* 15 例題 6 */
  const a15 = { x: 40, y: 130, w: 250, h: 130, X: [-2 * PI, 2 * PI], Y: [-3.8, 3.8] }, A15 = Ax(a15);
  const s15 = V('套一次：老師例題 6', 'EXAMPLE: ODD', {
    svg: g('a', axis(a15, { xt: [[-PI, '-π'], [PI, 'π']], yl: 'f(t)' }) + tx(212, 147, '3', 'ts', 11) + tx(152, 252, '-3', 'ts', 11) + run('f', 'y')) + g('b', P('s', 'lr')) + card([['左右差負號 → a_0 = a_n = 0', 't', 15], ['b_n = (4/2π) ∫_0^{π} (-3) sin nt dt', 't', 15], ['= (-6/nπ)(1 - cos nπ)', 't', 16], ['= -12/(nπ)，n 奇數', 'tr', 17]], { x: 325, y: 122, w: 290, lh: 38, k: 'c', p: 'q' }),
    p0: { n: 0 }, k: 1.6, live: (q, p, t) => { goW(q, 'f', A15, SQN, 2 * PI, -2 * PI, 2 * PI, sweep(t, 2.8, .8)); q.d('s', A15.ln(x => -3 * part(x, p.n), -2 * PI, 2 * PI, 300)); } },
    [['±3 的方波，右邊是負的，T = 2π，所以 ω_0 = 1。', 'a'], ['先看左右：差負號，<b>奇函數</b>，只剩 b_n。', 'c q1'], ['積一半乘 2：上面右半邊的高度是 <b>-3</b>。', 'q2'], ['積出來，代上下限，又看到 1 - cos nπ。', 'q3'], ['奇數是 2，偶數是 0。答案 <b>-12/(nπ)</b>。', 'q4'], ['拼回去驗證：紅線真的長得像題目。', 'b', '', { p: { n: 6 } }]]);

  /* 16 例題 3 */
  const a16 = { x: 40, y: 135, w: 250, h: 115, X: [-2 * PI, 2 * PI], Y: [-.35, 1.35] }, A16 = Ax(a16), pul = (x, n) => { let v = .5 * clamp(n, 0, 1); for (let i = 1; i < n; i++) { const k = 2 * i - 1; v += clamp(n - i, 0, 1) * 2 / (k * PI) * (i % 2 ? 1 : -1) * cos(k * x); } return v; };
  const s16 = V('再套一次：老師例題 3', 'EXAMPLE: EVEN', {
    svg: g('a', axis(a16, { xt: [[-PI, '-π'], [PI, 'π']], yl: 'f(t)' }) + run('f', 'y')) + g('b', P('s', 'lr')) + card([['左右一樣 → b_n = 0', 't', 15], ['a_0 = 平均高度 = ½', 'tr', 16], ['a_n = (2/nπ) sin(nπ/2)', 'tr', 16], ['½ + (2/π)(cos t - ⅓ cos 3t + ⋯)', 'tr', 14.5]], { x: 325, y: 122, w: 290, lh: 38, k: 'c', p: 'q' }),
    p0: { n: 0 }, k: 1.6, live: (q, p, t) => { goW(q, 'f', A16, PU, 2 * PI, -2 * PI, 2 * PI, sweep(t, 2.8, .8)); q.d('s', A16.ln(x => pul(x, p.n), -2 * PI, 2 * PI, 300)); } },
    [['高 1 的脈波，-π/2 到 π/2 才有東西。', 'a'], ['左右一樣，<b>偶函數</b>，b_n 不用算。', 'c q1'], ['一半時間是 1、一半是 0，<b>平均就是 ½</b>。紅線先放這條。', 'q2 b', '', { p: { n: 1 } }], ['a_n 會跑出 sin(nπ/2)，用轉 90° 那招。', 'q3'], ['所以<b>一正一負輪流</b>。一項一項加上去。', 'q4', '', { p: { n: 8 } }]]);

  /* 17 週期 */
  const a17 = { x: 50, y: 125, w: 540, h: 110, X: [-13, 13], Y: [-1.35, 1.35] }, A17 = Ax(a17);
  const s17 = V('週期不是 2π 怎麼辦？', 'T IS NOT 2 PI', {
    svg: g('a', axis(a17) + P('f', 'ly') + P('mk', 'li dl')) + g('b', P('c', 'lc') + dot('d', 'dc')) + num('T', 190, 280, 'ty', 17) + num('w', 430, 280, 'tc', 17),
    p0: { T: 2 * PI }, k: 1.8, live: (q, p, t, j) => { const T = p.T, w = 2 * PI / T, x = -13 + 26 * sweep(t, 3.4, .6); q.d('f', A17.pl(W.wave([[-T / 2, 0, -1], [0, T / 2, 1]], T, -13, 13))); q.d('c', A17.ln(s => sin(w * s), -13, 13, 260)); q.dot('d', A17.px(x), A17.py(sin(w * x))); q.d('mk', 'M' + A17.px(T).toFixed(1) + ' 118V240M' + A17.px(0) + ' 118V240'); q.txt('T', '一個週期 T = ' + (j < 2 ? '2π' : fx(T, Math.abs(T - Math.round(T)) < .05 ? 0 : 1))); q.txt('w', j ? 'ω₀ = 2π/T = ' + (j < 2 ? '1' : j === 2 ? 'π/4' : 'π/6') : ''); } },
    [['虛線夾著的就是一個週期，現在 T = 2π。', 'a'], ['尺要剛好轉一圈：ω_0 = 2π/T = 1。', 'b'], ['T 拉長成 8，尺也要跟著拉長：<b>ω_0 = π/4</b>。', '', '', { p: { T: 8 } }], ['T = 12，就是 <b>ω_0 = π/6</b>。', '', '', { p: { T: 12 } }], ['步驟完全一樣，只是 nt 換成 <b>nω_0t</b>。積分時記得除掉它。']]);

  /* 18 解謎 */
  const a18 = { x: 50, y: 125, w: 225, h: 110, X: [-PI, 3 * PI], Y: [-1.4, 1.4] }, A18 = Ax(a18), b18 = { x: 355, y: 125, w: 235, h: 110, X: [0, 8], Y: [0, 1.45] }, B18 = Ax(b18);
  const s18 = V('回頭解謎', 'SOLVED', {
    svg: g('a', axis(a18) + P('f', 'ly thin') + P('s', 'lr')) + g('b', axis(b18, { xt: [1, 3, 5, 7].map(n => [n]), yt: [[4 / PI, '4/π']], xl: ' ', yl: 'b_n' }) + P('st', 'lr', ' style="stroke-width:5"')) + tx(320, 288, '方波 = (4/π)( sin t + ⅓ sin 3t + ⅕ sin 5t + ⋯ )', 'tr', 18, 'c'),
    p0: {}, live: (q, p, t) => { const n = 4 * ease(sweep(t, 3.6, 1.4)); q.d('f', A18.pl(W.wave(SQ, 2 * PI, -PI, 3 * PI))); q.d('s', A18.ln(x => part(x, n), -PI, 3 * PI, 240)); q.d('st', stems(B18, [0, 1, 2, 3].map(i => [2 * i + 1, 4 / PI / (2 * i + 1) * clamp(n - i, 0, 1)]))); } },
    [['回到方波。右邊每長出一根，左邊就多加一個 sin。', 'a b'], ['<b>4/π</b>：第一次量到的面積 4，除以 π。', 'c'], ['<b>只有奇數</b>：因為 1 - cos nπ 在偶數時是 0。'], ['<b>⅓、⅕</b>：越快的，抵消越多，剩越少。'], ['右邊這張圖叫<b>頻譜</b>：每個頻率各放多少。']]);

  /* 19 陷阱 */
  const a19 = { x: 40, y: 130, w: 250, h: 125, X: [-2 * PI, 2 * PI], Y: [-.8, 1.35] }, A19 = Ax(a19);
  const s19 = V('最常掉的三個坑', 'COMMON MISTAKES', {
    svg: g('a', axis(a19, { yt: [[1]] }) + P('f', 'ly') + P('s', 'lr') + dot('d', 'dr')) + card([['忘記 a_0', 't', 16], ['a_0 前面是 1/T，不是 2/T', 't', 15.5], ['用了奇偶，2/T 要變 4/T', 't', 15.5]], { x: 330, y: 135, w: 280, lh: 42, k: 'c', p: 'q' }),
    p0: { a: 0 }, k: 2, live: (q, p, t) => { const f = x => pul(x, 8) - .5 + .5 * p.a, x = -2 * PI + 4 * PI * sweep(t, 3, .6); q.d('f', A19.pl(W.wave(PU, 2 * PI, -2 * PI, 2 * PI))); q.d('s', A19.ln(f, -2 * PI, 2 * PI, 300)); q.dot('d', A19.px(x), A19.py(f(x))); } },
    [['紅線形狀對了，整條卻<b>掉下去</b>。因為忘了 a_0。', 'a c q1'], ['補上平均高度 ½，就浮回正確位置。', '', '', { p: { a: 1 } }], ['a_0 的尺是 1，所以是 <b>1/T</b>。只有它不一樣。', 'q2'], ['只積右半邊，就要<b>再乘 2</b>。', 'q3']]);

  /* 20 收尾 */
  const a20 = { x: 60, y: 130, w: 510, h: 95, X: [-20, 20], Y: [0, 1.4] }, A20 = Ax(a20);
  const s20 = V('下一頁：不重複的波', 'WHAT IS NEXT', {
    svg: g('a', axis(a20) + P('f', 'ly') + dot('d', 'dy')) + tx(320, 264, '沒有週期 T，ω_0 = 2π/T 怎麼辦？', 't', 17, 'b'),
    p0: { T: 8 }, k: 1.1, live: (q, p, t) => { const T = p.T, w = [[-T / 2, -2, 0], [-2, 2, 1], [2, T / 2, 0]], x = -20 + 40 * sweep(t, 3.4, .6), m = ((x + T / 2) % T + T) % T - T / 2; q.d('f', A20.pl(W.wave(w, T, -20, 20))); q.dot('d', A20.px(x), A20.py(Math.abs(m) < 2 ? 1 : 0)); } },
    [['流程就是：找 T → 看奇偶 → 積分 → 化簡 → 寫出來。', 'a'], ['可是如果波<b>只出現一次</b>呢？下一頁：傅立葉積分。', 'b', '', { p: { T: 60 } }]]);

  W.mount('#story', { id: 'em-fourier2', title: '傅立葉級數', after: document.getElementById('story').dataset.after, afterLabel: '往下看重點與例題 ↓', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20] });
})();
