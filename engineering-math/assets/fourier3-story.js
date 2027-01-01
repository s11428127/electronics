/* 工數期末③ 傅立葉積分故事（會動版）
   謎題（老師例題 11）：高 2、寬 ±5，只出現一次。沒有週期 T，怎麼拆成 sin、cos？ */
(function () {
  'use strict';
  const W = window.__FL; if (!W) return;
  const { V, Ax, P, dot, arr, num, g, tx, box, card, axis, sweep, ease, clamp, mix, fx, run, go, stems, mSvg, meas, Si, PI } = W;
  const sin = Math.sin, cos = Math.cos, one = t => Math.abs(t) < 5 ? 2 : 0, spec = w => Math.abs(w) < 1e-5 ? 5 : sin(5 * w) / w, Aw = w => 4 / PI * spec(w);
  const train = (T, a, b) => W.wave([[-T / 2, -5, 0], [-5, 5, 2], [5, T / 2, 0]], T, a, b), near = (x, T) => { const m = ((x + T / 2) % T + T) % T - T / 2; return Math.abs(m) < 5 ? 2 : 0; };
  const stT = (A, T, m, k) => { const w = 2 * PI / T, r = []; for (let n = 1; n * w < m; n++) r.push([n * w, spec(n * w) * (k || 1)]); return stems(A, r); };
  const pulse = (q, A, X, u) => { const p = [[X[0], 0], [-5, 0], [-5, 2], [5, 2], [5, 0], [X[1], 0]]; q.d('f', A.pl(p)); const x = X[0] + (X[1] - X[0]) * u; q.dot('d', A.px(x), A.py(one(x))); };

  /* 1 */
  const a1 = { x: 60, y: 130, w: 510, h: 105, X: [-60, 60], Y: [0, 2.6] }, A1 = Ax(a1);
  const s1 = V('只出現一次的波', 'THE QUESTION', {
    svg: g('a', axis(a1, { xt: [[-5, '-5'], [5]], yl: 'f(t)' }) + P('f', 'ly') + dot('d', 'dy')) + tx(320, 285, 'ω_0 = 2π/T　→　T 是多少？', 't', 19, 'b'),
    p0: {}, live: (q, p, t) => pulse(q, A1, a1.X, sweep(t, 3.4, .6)) },
    [['老師例題 11：高 2，從 -5 到 5，<b>只來一次</b>。', 'a'], ['左邊右邊等到天荒地老，都沒有下一個。'], ['沒有週期 T，ω_0 就算不出來。上一頁的公式好像壞掉了。', 'b'], ['那它還能拆成 sin、cos 嗎？']]);

  /* 2 複習 */
  const a2 = { x: 40, y: 135, w: 250, h: 100, X: [-30, 30], Y: [0, 2.7] }, A2 = Ax(a2), b2 = { x: 365, y: 125, w: 225, h: 135, X: [0, 3], Y: [-1.4, 5.4] }, B2 = Ax(b2);
  const s2 = V('先複習：會重複的波', 'RECAP', {
    svg: g('a', axis(a2) + P('f', 'ly') + dot('d', 'dy') + tx(165, 275, '會重複，週期 T', 'ty', 15)) + g('b', axis(b2, { xl: 'ω' }) + P('st', 'lr', ' style="stroke-width:4"') + tx(480, 292, '頻譜：一根一根', 'tr', 15)),
    p0: { u: 0 }, live: (q, p, t) => { const x = -30 + 60 * sweep(t, 3, .6), k = ease(p.u); q.d('f', A2.pl(train(20, -30, 30))); q.dot('d', A2.px(x), A2.py(near(x, 20))); q.d('st', stT(B2, 20, 3, k * (1 + .04 * sin(4 * t)))); } },
    [['上一頁：會重複的波，每隔 T 來一次。', 'a'], ['拆出來是一根一根的，站在 ω_0、2ω_0、3ω_0……', 'b', '', { p: { u: 1 } }], ['根和根的距離，就是 <b>ω_0 = 2π/T</b>。這個先記住。']]);

  /* 3 公車 */
  const s3 = V('比喻：等公車', 'ANALOGY: WAITING FOR A BUS', {
    svg: g('a', '<path class="ln" d="M40 235 H605"/><path class="ln" d="M320 235 V150"/>' + box(292, 118, 56, 34, '站牌', null, null, 14) + [0, 1, 2, 3, 4, 5].map(i => '<g data-l="b' + i + '"><rect class="fy" x="-30" y="203" width="60" height="26" rx="6" style="fill-opacity:.85"/><circle class="di" cx="-16" cy="231" r="5"/><circle class="di" cx="16" cy="231" r="5"/></g>').join('')) + num('n', 320, 285, 't', 17),
    p0: { T: 130 }, k: 1.2, live: (q, p, t, j) => { const T = p.T; [0, 1, 2, 3, 4, 5].forEach(i => { const L = 6 * T, x = (((i * T + 75 * t) % L) + L) % L - 40; q.tr('b' + i, 'translate(' + x.toFixed(1) + ',0)'); q.op('b' + i, x > 25 && x < 615 ? 1 : 0); }); q.txt('n', j === 0 ? '10 分鐘一班' : j === 1 ? '隔很久才一班' : '下一班：永遠不會來'); } },
    [['公車每隔 T 分鐘來一班，會重複。', 'a'], ['班距拉長，要等很久才有下一班。', '', '', { p: { T: 300 } }], ['班距拉到<b>無限長</b>：那一班走了，就再也沒有了。', '', '', { p: { T: 420 } }], ['所以「只出現一次」＝<b>「週期無限長」</b>。']]);

  /* 4 拉長 */
  const a4 = { x: 60, y: 130, w: 510, h: 110, X: [-60, 60], Y: [0, 2.6] }, A4 = Ax(a4);
  const s4 = V('換個角度：週期超級長', 'T GOES TO INFINITY', {
    svg: g('a', axis(a4) + P('f', 'ly') + dot('d', 'dy')) + num('T', 320, 285, 'ty', 18),
    p0: { T: 20 }, k: 1.3, live: (q, p, t, j) => { const x = -60 + 120 * sweep(t, 3.4, .6); q.d('f', A4.pl(train(p.T, -60, 60))); q.dot('d', A4.px(x), A4.py(near(x, p.T))); q.txt('T', p.T > 118 ? 'T → ∞' : 'T = ' + fx(p.T, 0)); } },
    [['畫成波：先是會重複的，T = 20。', 'a'], ['把週期拉長，兩邊的鄰居被<b>推遠</b>。', '', '', { p: { T: 45 } }], ['一直推，推到畫面外面。', '', '', { p: { T: 130 } }], ['剩下中間這一個。<b>這就是題目的波！</b>']]);

  /* 5 變密 */
  const a5 = { x: 60, y: 122, w: 510, h: 160, X: [0, 3], Y: [-1.4, 5.4] }, A5 = Ax(a5);
  const s5 = V('那配方會變怎樣？', 'STEMS GET DENSE', {
    svg: g('a', axis(a5, { xt: [[1], [2]], xl: 'ω' }) + P('st', 'lr') + num('T', 440, 145, 'ty', 17) + num('w', 440, 172, 'tr', 16)) + g('b', P('e', 'lr', ' style="stroke-width:3.4"') + dot('d', 'dr', 6)),
    p0: { T: 20 }, k: 1.2, live: (q, p, t) => { q.d('st', stT(A5, p.T, 3)); if (q.m.st) q.m.st.style.strokeWidth = clamp(90 / p.T, 1, 4.5); q.txt('T', 'T = ' + fx(p.T, 0)); q.txt('w', '根的間距 = ' + fx(2 * PI / p.T, 2)); q.d('e', A5.ln(spec, 0, 3, 200)); const x = 3 * sweep(t, 3, .8); q.dot('d', A5.px(x), A5.py(spec(x))); } },
    [['T = 20 的時候，頻譜稀稀的，一根一根。', 'a'], ['T 變長，間距 2π/T 變小，<b>根跟根越靠越近</b>。', '', '', { p: { T: 50 } }], ['再拉長，擠成一片。', '', '', { p: { T: 220 } }], ['T → ∞，就是一條<b>連續的線</b>。', 'b']]);

  /* 6 一起看 */
  const a6 = { x: 60, y: 112, w: 510, h: 58, X: [-60, 60], Y: [0, 2.4] }, A6 = Ax(a6), b6 = { x: 60, y: 208, w: 510, h: 88, X: [0, 3], Y: [-1.3, 5.2] }, B6 = Ax(b6);
  const s6 = V('兩邊是蹺蹺板', 'A SEESAW', {
    svg: g('a', axis(a6, { xl: ' ' }) + P('f', 'ly')) + g('b', axis(b6, { xl: 'ω' }) + P('st', 'lr')) + tx(596, 128, '時間', 'ty', 14, 'a') + tx(470, 224, '頻率', 'tr', 14, 'b'),
    p0: {}, end: 4.19, live: (q, p, t) => { const T = 20 * Math.pow(7, .5 - .5 * cos(t * .75)); q.d('f', A6.pl(train(T, -60, 60))); q.d('st', stT(B6, T, 3)); if (q.m.st) q.m.st.style.strokeWidth = clamp(90 / T, 1.2, 4.5); } },
    [['上面是時間，下面是頻率，一起看。', 'a b'], ['上面<b>越稀</b>，下面<b>越密</b>。'], ['上面只剩一個的時候，下面剛好連成一片。']]);

  /* 7 Σ → ∫ */
  const a7 = { x: 60, y: 125, w: 510, h: 140, X: [0, 5], Y: [0, 2.9] }, A7 = Ax(a7), gf = w => 1.4 + sin(w * 1.3) * .6 + w * .15;
  const s7 = V('Σ 會變成 ∫', 'SUM BECOMES INTEGRAL', {
    svg: g('a', axis(a7, { xl: 'ω' }) + P('br', 'fr', ' style="fill-opacity:.32;stroke:var(--v-r);stroke-width:1"')) + g('b', P('c', 'lr') + dot('d', 'dr')) + num('n', 320, 298, 'tr', 17),
    p0: { n: 6 }, k: 1.5, live: (q, p, t, j) => { const N = Math.round(p.n), w = 5 / N, u = sweep(t, 2.6, 1), m = Math.max(1, Math.round(N * u)); let d = '', s = 0; for (let i = 0; i < m; i++) { const y = gf((i + .5) * w); s += y * w; d += 'M' + A7.px(i * w).toFixed(1) + ' ' + A7.py(0).toFixed(1) + 'V' + A7.py(y).toFixed(1) + 'H' + A7.px((i + 1) * w).toFixed(1) + 'V' + A7.py(0).toFixed(1) + 'Z'; } q.d('br', d); q.d('c', A7.ln(gf, 0, 5)); q.dot('d', A7.px(5 * u), A7.py(gf(5 * u))); q.txt('n', N + ' 條，加起來 = ' + fx(s, 2)); } },
    [['Σ 就是一條一條加。每條的寬度是 Δω = 2π/T。', 'a'], ['T 變大，長條變細、變多。', '', '', { p: { n: 14 } }], ['細到看不出是長條，「全部加起來」就是<b>面積</b>。', 'b', '', { p: { n: 80 } }], ['所以 <b>Σ 變成 ∫</b>。就這樣，沒有別的。']]);

  /* 8 對照 */
  const a8 = { x: 60, y: 120, w: 190, h: 62, X: [0, 3], Y: [-1.4, 5.4] }, A8 = Ax(a8), b8 = Object.assign({}, a8, { x: 380 }), B8 = Ax(b8);
  const s8 = V('逐項對照', 'ONE BY ONE', {
    svg: g('h', axis(a8, { xl: ' ' }) + P('st', 'lr') + axis(b8, { xl: ' ' }) + run('c', 'r')) + [['nω_0', 'ω'], ['Σ', '∫_0^{∞} ⋯ dω'], ['a_n、b_n', 'A(ω)、B(ω)']].map((r, i) => tx(155, 218 + i * 36, r[0], 't', 19, 'k' + i) + W.arrow(245, 212 + i * 36, 350, 212 + i * 36, 'k' + i) + tx(475, 218 + i * 36, r[1], 'tr', 19, 'k' + i)).join(''),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 2.8, .8), r = []; for (let n = 1; n <= 9; n++) if (n / 9.5 <= u) r.push([n * .314, spec(n * .314)]); q.d('st', stems(A8, r)); go(q, 'c', B8, spec, 0, 3, u); } },
    [['左邊會重複，右邊不重複，一樣一樣換過去。', 'h'], ['只能站整數倍的 nω_0，變成<b>任何</b> ω 都可以。', 'k0'], ['加總變積分。', 'k1'], ['係數從「第幾根」變成「<b>哪個頻率</b>」：A(ω)、B(ω)。', 'k2']]);

  /* 9 a0 */
  const a9 = { x: 60, y: 130, w: 510, h: 110, X: [-60, 60], Y: [0, 2.6] }, A9 = Ax(a9);
  const s9 = V('a₀ 去哪了？', 'WHERE IS A0', {
    svg: g('a', axis(a9) + P('w', 'fr', ' style="fill-opacity:.45"') + P('f', 'ly') + P('e', 'li dl')) + num('n', 320, 285, 'tr', 18),
    p0: { T: 20, m: 0 }, k: 1.4, live: (q, p, t, j) => { const T = Math.min(p.T, 118), h = 20 / p.T, Y = A9.py, w = mix(5, T / 2, p.m), y = mix(2, h, p.m) + (p.m > .5 ? .03 * sin(3 * t) : 0), X = A9.px, s = v => v.toFixed(1); q.d('w', 'M' + s(X(-w)) + ' ' + s(Y(0)) + 'V' + s(Y(y)) + 'H' + s(X(w)) + 'V' + s(Y(0)) + 'Z'); q.d('f', A9.pl([[-60, 0], [-5, 0], [-5, 2], [5, 2], [5, 0], [60, 0]])); q.d('e', 'M' + s(X(-T / 2)) + ' 125V245M' + s(X(T / 2)) + ' 125V245'); q.txt('n', j ? '平均 = 20 ÷ ' + (p.T > 400 ? '∞ → 0' : fx(p.T, 0) + ' = ' + fx(h, 2)) : '水量（面積）= 20'); } },
    [['a_0 是平均高度。把黃色框裡的面積想成<b>一缸水</b>。', 'a'], ['拿掉牆壁，水流平，攤在一個週期 T 裡。', '', '', { p: { m: 1 } }], ['T 變長，水還是那麼多，<b>越攤越薄</b>。', '', '', { p: { T: 100 } }], ['攤在無限寬的地上，高度是 <b>0</b>。', '', '', { p: { T: 900 } }], ['所以傅立葉積分<b>沒有 a_0</b>。']]);

  /* 10 量 A(ω) */
  const a10 = { x: 55, y: 112, w: 300, h: 74, X: [-9, 9], Y: [-1.3, 2.4] }, A10 = Ax(a10), b10 = { x: 55, y: 210, w: 300, h: 86, X: [-9, 9], Y: [-2.4, 2.4] }, B10 = Ax(b10), c10 = { x: 425, y: 130, w: 165, h: 110, X: [0, 2.6], Y: [-1.7, 7] }, C10 = Ax(c10);
  const s10 = V('換一把尺，量一次', 'ONE FREQUENCY AT A TIME', {
    svg: mSvg(Object.assign({ xt: [[-5, '-5'], [5]] }, a10), b10) + g('b', axis(c10, { yt: [[20 / PI, '20/π']], xl: ' ', yl: 'A(ω)' }) + run('c', 'r')) + num('w', 500, 268, 'tc', 15) + num('v', 500, 292, 'tr', 16),
    p0: { w: 0 }, k: 2, live: (q, p, t, j) => { const w = j > 3 ? 2.55 * sweep(t, 7, 1) : p.w; meas(q, A10, B10, one, x => cos(w * x), -9, 9, j > 3 ? 1 : sweep(t, 2.4, 1.4)); go(q, 'c', C10, Aw, 0, 2.55, w / 2.55, 180); q.txt('w', j ? 'ω = ' + fx(w, 2) : ''); q.txt('v', j > 1 ? '面積 ÷ π = ' + fx(Aw(w), 2) : ''); } },
    [['跟上一頁同一個動作：黃色乘上青色的 cos，算面積。', 'a a1'], ['ω = 0：尺是平的，面積最大。', 'a2'], ['ω 變大，尺開始彎，面積變小。右邊記一點。', 'b', '', { p: { w: .35 } }], ['ω = π/5：正負<b>剛好抵消</b>，是 0。', '', '', { p: { w: PI / 5 } }], ['讓 ω 一路掃過去，右邊就<b>畫出整條 A(ω)</b>。']]);

  /* 11 整理 */
  const a11 = { x: 50, y: 118, w: 235, h: 62, X: [-9, 9], Y: [-1.3, 2.4] }, A11 = Ax(a11), b11 = { x: 355, y: 118, w: 235, h: 62, X: [0, 2.6], Y: [-1.7, 6.8] }, B11 = Ax(b11);
  const s11 = V('先整理一下', 'SUMMARY', {
    svg: g('a', axis(a11) + P('ma', 'fr') + P('f', 'ly') + P('tl', 'lc') + axis(b11, { xl: 'ω' }) + run('c', 'r')) + [['A(ω) = (1/π) ∫_{-∞}^{∞} f(t) cos ωt dt', 'tr'], ['B(ω) = (1/π) ∫_{-∞}^{∞} f(t) sin ωt dt', 'tr'], ['f(t) = ∫_0^{∞} A(ω) cos ωt dω + ∫_0^{∞} B(ω) sin ωt dω', 't']].map((r, i) => tx(320, 224 + i * 38, r[0], r[1], 17.5, 'q' + i)).join(''),
    p0: {}, live: (q, p, t, j) => { const w = 2.55 * sweep(t, 6, .8), c = j === 1 ? sin : cos; q.d('f', A11.ln(one, -9, 9, 400)); q.d('tl', A11.ln(x => c(w * x), -9, 9, 200)); q.d('ma', A11.ar(x => one(x) * c(w * x), -5, 5, 160)); go(q, 'c', B11, j === 1 ? () => 0 : Aw, 0, 2.55, w / 2.55, 160); } },
    [['A 的尺是 cos，前面是 <b>1/π</b>。', 'a q0'], ['B 的尺是 sin，也是 1/π。偶函數乘 sin 會抵消，所以這題 B = 0。', 'q1'], ['拼回去，就是<b>傅立葉積分</b>。', 'q2'], ['題目問的就是 <b>A(ω) 和 B(ω)</b>。']]);

  /* 12 奇偶：例題 10 */
  const a12 = { x: 45, y: 135, w: 270, h: 120, X: [-16, 16], Y: [-2.7, 2.7] }, A12 = Ax(a12), od = t => Math.abs(t) > 10 ? 0 : t > 0 ? 2 : -2;
  const s12 = V('奇偶偷懶法照樣用', 'SYMMETRY STILL WORKS', {
    svg: g('a', axis(a12, { xt: [[10]], yl: 'f(t)' }) + tx(96, 188, '-10', 'ts', 11) + P('j', 'li dl') + P('f', 'ly') + dot('l', 'dr') + dot('r', 'dr')) + card([['奇函數 → A(ω) = 0', 't', 16], ['B(ω) = (2/π) ∫_0^{10} 2 sin ωt dt', 't', 15], ['= (4/π)(1 - cos 10ω)/ω', 'tr', 16.5]], { x: 345, y: 135, w: 270, lh: 44, k: 'c', p: 'q' }),
    p0: {}, end: 3.93, live: (q, p, t) => { const x = 6.2 - 5.8 * cos(t * .8); q.d('f', A12.pl([[-16, 0], [-10, 0], [-10, -2], [0, -2], [0, 2], [10, 2], [10, 0], [16, 0]])); q.dot('l', A12.px(-x), A12.py(od(-x))); q.dot('r', A12.px(x), A12.py(od(x))); q.d('j', 'M' + A12.px(-x).toFixed(1) + ' ' + A12.py(od(-x)).toFixed(1) + 'L' + A12.px(x).toFixed(1) + ' ' + A12.py(od(x)).toFixed(1)); } },
    [['老師例題 10：左邊 -2、右邊 +2，寬到 ±10。', 'a'], ['左右差負號，奇函數，<b>A 直接寫 0</b>。', 'c q1'], ['只積右半邊，1/π 變 <b>2/π</b>。過了 10 就沒東西，上限寫 10。', 'q2'], ['積出來就是答案。', 'q3']]);

  /* 13 例題 11 */
  const a13 = { x: 45, y: 140, w: 250, h: 105, X: [-9, 9], Y: [-1.3, 2.5] }, A13 = Ax(a13);
  const s13 = V('試一題：高 2、寬 ±5', 'TRY ONE', {
    svg: g('a', axis(a13, { xt: [[-5, '-5'], [5]] }) + P('f', 'ly')) + g('b', P('ma', 'fr', ' style="fill-opacity:.4"') + P('tl', 'lc')) + card([['偶函數 → B(ω) = 0', 't', 16], ['A(ω) = (2/π) ∫_0^{5} 2 cos ωt dt', 't', 15], ['= (4/π) [ sin ωt / ω ]_0^{5}', 't', 15.5], ['= (4/π) · sin 5ω / ω', 'tr', 17]], { x: 330, y: 125, w: 285, lh: 38, k: 'c', p: 'q' }),
    p0: { h: 1 }, live: (q, p, t) => { const w = .9; q.d('f', A13.pl([[-9, 0], [-5, 0], [-5, 2], [5, 2], [5, 0], [9, 0]])); q.d('tl', A13.ln(x => cos(w * x), -9, 9)); const z = 5 * Math.max(.02, sweep(t, 2.4, 1)); q.d('ma', A13.ar(x => 2 * cos(w * x), -z * p.h, z, 120)); } },
    [['回到謎題那個波。左右一樣，B 不用算。', 'a c q1'], ['只積右半邊，乘 2。過了 5 就停。', 'b q2', '', { p: { h: 0 } }], ['對 <b>t</b> 積分，ω 當常數，所以除以 ω。', 'q3'], ['代 5 和 0，結束。<b>不用</b>代 cos nπ，因為沒有 n。', 'q4']]);

  /* 14 畫 A(ω) */
  const a14 = { x: 60, y: 122, w: 510, h: 150, X: [-2.6, 2.6], Y: [-1.9, 7] }, A14 = Ax(a14);
  const s14 = V('怎麼畫這條曲線？', 'THREE CHECKS', {
    svg: g('a', axis(a14, { xl: 'ω' }) + run('c', 'r')) + g('b', dot('t', 'dr', 7) + tx(332, 137, '20/π', 'tr', 15, null, 'start')) + g('c', P('e1', 'li dl') + P('e2', 'li dl') + tx(500, 172, '被 1/ω 壓扁', 'ts', 14)) + g('d', [-3, -2, -1, 1, 2, 3].map(n => dot('z' + n, 'di', 4)).join('') + tx(320, 299, '零點：5ω = nπ → ω = π/5、2π/5、3π/5 ⋯', 't', 15.5)),
    p0: {}, live: (q, p, t) => { go(q, 'c', A14, Aw, -2.6, 2.6, sweep(t, 3.6, .8), 260); q.dot('t', A14.px(0), A14.py(20 / PI) + 1.5 * sin(4 * t)); const e = x => 4 / PI / Math.abs(x); q.d('e1', A14.ln(e, .2, 2.6)); q.d('e2', A14.ln(e, -2.6, -.2)); [-3, -2, -1, 1, 2, 3].forEach(n => q.dot('z' + n, A14.px(n * PI / 5), A14.py(0))); } },
    [['考試會叫你畫圖，看三個地方就好。', 'a'], ['① 正中間：0/0 用<b>羅必達</b>，sin 5ω/ω → 5，最高點 20/π。', 'b'], ['② 兩邊：分母越來越大，<b>壓到 0</b>。', 'c'], ['③ 碰到 0 的點：sin 5ω = 0。', 'd'], ['左右對稱。兩邊一樣高，越來越矮。']]);

  /* 15 畫 B(ω) */
  const a15 = { x: 60, y: 122, w: 510, h: 150, X: [0, 2.6], Y: [-1, 10] }, A15 = Ax(a15), Bw = w => w < 1e-5 ? 0 : 4 / PI * (1 - cos(10 * w)) / w;
  const s15 = V('例題 10 的曲線長不一樣', 'IT NEVER GOES NEGATIVE', {
    svg: g('a', axis(a15, { xl: 'ω', yl: 'B(ω)' }) + run('c', 'r')) + g('b', [1, 2, 3, 4].map(n => dot('z' + n, 'di', 5)).join('') + tx(320, 299, '碰到 0：10ω = 2nπ → ω = π/5 的倍數', 't', 15.5)) + tx(470, 150, '1 - cos 10ω ≥ 0', 't', 16, 'c'),
    p0: {}, live: (q, p, t) => { go(q, 'c', A15, Bw, 0, 2.6, sweep(t, 3.6, .8), 260); [1, 2, 3, 4].forEach(n => q.dot('z' + n, A15.px(n * PI / 5), A15.py(0))); } },
    [['例題 10 是 (4/π)(1 - cos 10ω)/ω，畫右半邊。', 'a'], ['cos 最大是 1，所以 1 - cos <b>不會是負的</b>。', 'c'], ['它只會「<b>碰到 0 就彈回去</b>」，不會穿過去。', 'b'], ['中間代 0：羅必達得到 0，所以從原點出發。']]);

  /* 16 拼回去 */
  const a16 = { x: 45, y: 135, w: 330, h: 125, X: [-13, 13], Y: [-.5, 2.6] }, A16 = Ax(a16), b16 = { x: 430, y: 135, w: 165, h: 105, X: [0, 6], Y: [-1.7, 7] }, B16 = Ax(b16);
  const s16 = V('真的拼得回去嗎？', 'PUT IT BACK TOGETHER', {
    svg: g('a', axis(a16) + P('f', 'ly thin') + P('s', 'lr') + dot('d', 'dr') + axis(b16, { xl: ' ', yl: 'A(ω)' }) + P('ar', 'fr', ' style="fill-opacity:.45"') + P('c', 'lr', ' style="stroke-width:1.8"')) + num('n', 512, 285, 'tr', 15),
    p0: { w: .3 }, k: 1.1, live: (q, p, t) => { const w = p.w, f = x => 2 / PI * (Si(w * (5 + x)) + Si(w * (5 - x))), x = -13 + 26 * sweep(t, 3, .8); q.d('f', A16.pl([[-13, 0], [-5, 0], [-5, 2], [5, 2], [5, 0], [13, 0]])); q.d('s', A16.ln(f, -13, 13, 300)); q.dot('d', A16.px(x), A16.py(f(x))); q.d('c', B16.ln(Aw, 0, 6, 200)); q.d('ar', B16.ar(Aw, 0, Math.min(6, w), 160)); q.txt('n', '用到 ω = ' + fx(w)); } },
    [['右邊是配方 A(ω)。先只用最慢的一點點。', 'a'], ['多用一些頻率，中間鼓起來了。', '', '', { p: { w: 1 } }], ['再多一些，邊邊開始變直。', '', '', { p: { w: 3 } }], ['用越多，越像原本的方塊。<b>拼回來了！</b>', '', '', { p: { w: 14 } }]]);

  /* 17 陷阱 */
  const a17 = { x: 45, y: 135, w: 250, h: 115, X: [0, 2.6], Y: [-3, 13.5] }, A17 = Ax(a17);
  const s17 = V('最常掉的三個坑', 'COMMON MISTAKES', {
    svg: g('a', axis(a17, { xl: 'ω', yt: [[20 / PI, '20/π']] }) + P('ok', 'lr thin') + run('c', 'r')) + card([['積一半：1/π 要變 2/π', 't', 16], ['沒有 n，不要寫 cos nπ', 't', 16], ['沒有 a_0，別硬算', 't', 16]], { x: 335, y: 135, w: 275, lh: 42, k: 'c', p: 'q' }),
    p0: { m: .5 }, k: 1.8, live: (q, p, t) => { q.d('ok', A17.ln(Aw, 0, 2.6)); go(q, 'c', A17, w => p.m * Aw(w), 0, 2.6, sweep(t, 3, .8)); } },
    [['只積右半邊，卻忘了乘 2：曲線<b>矮了一半</b>。', 'a c q1'], ['補上 2，才回到正確高度。', '', '', { p: { m: 1 } }], ['答案停在 sin 5ω 就好，<b>ω 是變數，不是 n</b>。', 'q2'], ['平均已經是 0，不用算 a_0。', 'q3']]);

  /* 18 */
  const a18 = { x: 50, y: 125, w: 220, h: 100, X: [0, 3], Y: [-1.4, 5.4] }, A18 = Ax(a18), b18 = Object.assign({}, a18, { x: 360 }), B18 = Ax(b18);
  const s18 = V('回頭解謎', 'SOLVED', {
    svg: g('a', axis(a18, { xl: 'nω_0' }) + P('st', 'lr', ' style="stroke-width:4"') + tx(160, 262, '會重複 → 離散頻譜', 't', 16)) + g('b', axis(b18, { xl: 'ω' }) + run('c', 'r') + tx(470, 262, '不重複 → 連續頻譜', 't', 16)),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 2.8, .8), r = []; for (let n = 1; n <= 9; n++) if (n / 9.5 <= u) r.push([n * .314, spec(n * .314)]); q.d('st', stems(A18, r)); go(q, 'c', B18, spec, 0, 3, u); } },
    [['會重複的波，只用到整數倍，<b>一根一根</b>。', 'a'], ['只來一次的波，<b>每個頻率都要一點</b>。解開了。', 'b'], ['下一頁：把 A、B 兩張配方合成一張。']]);

  W.mount('#story', { id: 'em-fourier3', title: '傅立葉積分', after: document.getElementById('story').dataset.after, afterLabel: '往下看重點與例題 ↓', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18] });
})();
