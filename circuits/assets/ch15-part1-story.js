/* 電路學 CH15 PART 1 故事（15.1–15.3）—— 12/29 改成「會動」版（零件在 ch15-live.js）
   主線：只會縮的箭頭（暫態）＋只會轉的箭頭（相量）→ 又轉又縮的箭頭 e^{st} → 用尺 e^{-st} 量面積 = F(s)
   謎題（Example 15.5）：2～3 秒的方波，為什麼會變成 (10/s)(e^{-2s} - e^{-3s})？
   顏色：黃＝訊號、青＝尺 e^{-st}、紅＝相乘的面積 */
(function () {
  'use strict';
  const L = window.__L15, W = window.__LIVE; if (!L || !W) return;
  const { card, tx, chip, g, arrow, box, G, sp } = L, { V, Ax, P, dot, arr, num, drag, fx, sj } = W;
  const e = Math.exp, cos = Math.cos, sin = Math.sin, PI = Math.PI, H = PI / 2;
  const axis = (o, more) => G(Object.assign({ x: o.x, y: o.y, w: o.w, h: o.h, X: o.X, Y: o.Y }, more));
  /* 掃描：跑 a 秒、停 b 秒，回傳 0～1 */
  const sweep = (t, a, b) => Math.min(1, (t % (a + b)) / a);

  /* ---- 1 謎題 ---- */
  const a1 = { x: 70, y: 135, w: 220, h: 135, X: [0, 4.2], Y: [0, 12] }, A1 = Ax(a1), gate = t => t >= 2 && t <= 3 ? 10 : 0;
  const gp = u => { const p = [[0, 0], [2, 0], [2, 10], [3, 10], [3, 0], [4.1, 0]], d = [2, .8, 1, .8, 1.1], T = 5.7; let r = u * T; const q = [p[0]]; for (let i = 0; i < 5; i++) { if (r >= d[i]) { q.push(p[i + 1]); r -= d[i]; } else { const k = r / d[i]; q.push([p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]); break; } } return q; };
  const s1 = V('一個方波，怎麼變成這樣？', 'THE PUZZLE', {
    svg: g('a', axis(a1, { xt: [[0], [1], [2], [3]], yt: [[10]], yl: 'g(t)' }) + P('all', 'ly thin') + P('w', 'ly') + dot('d', 'dy', 5)) + arrow(315, 200, 355, 200, 'b', 'ln') + box(370, 165, 240, 70, 'G(s) = (10/s)(e^{-2s} - e^{-3s})', 'b') + tx(490, 268, '？？？', 't', 22, 'c'),
    p0: {}, live: (q, p, t) => { const u = gp(sweep(t, 3, 1.2)), z = u[u.length - 1]; q.d('all', A1.pl(gp(1))); q.d('w', A1.pl(u)); q.dot('d', A1.px(z[0]), A1.py(z[1])); } },
    [['課本 Example 15.5：2 秒打開，3 秒關掉，高度 10。', 'a'], ['它的拉普拉斯轉換，是右邊這一串。', 'b'], ['<b>那兩個 e 是哪來的？</b>先記著，等一下回來解。', 'c']]);

  /* ---- 2 兩支箭頭 ---- */
  const a2 = { x: 122, y: 125, w: 160, h: 150, X: [0, 5], Y: [-1, 1] }, A2 = Ax(a2), a2b = { x: 480, y: 125, w: 130, h: 150, X: [0, 5], Y: [-1, 1] }, B2 = Ax(a2b);
  const s2 = V('你已經學過兩支箭頭', 'TWO ARROWS YOU KNOW', {
    svg: g('a', '<path class="ln2" d="M60 200 H290"/>' + P('lf', 'ly thin') + P('lw', 'ly') + P('ld', 'li dl') + arr('la', 'y', 4) + dot('lo', 'dy') + tx(170, 116, '暫態（CH7）', 't', 15) + tx(170, 298, '只會縮，不會轉', 'tm', 13.5)) +
      g('b', '<path class="ln2" d="M330 200 H612"/><circle class="disc" cx="400" cy="200" r="64"/>' + P('rw', 'ly') + P('rd', 'li dl') + arr('ra', 'y', 4) + dot('ro', 'dy') + tx(480, 116, '相量（CH9）', 't', 15) + tx(480, 298, '只會轉，不會縮', 'tm', 13.5)) + g('c', '<path class="ln dsh" d="M311 112 V292" style="stroke-width:1.3"/>'),
    p0: {}, live: (q, p, t) => { const T = (t % 5.6) * .9, v = e(-.75 * T), y = 200 - 64 * v, f = x => .853 * e(-.75 * x); q.d('lf', A2.ln(f, 0, 5)); q.d('lw', A2.ln(f, 0, Math.max(.01, Math.min(5, T)))); q.arr('la', 84, 200, 84, y); const X = A2.px(Math.min(5, T)); q.dot('lo', X, y); q.d('ld', 'M84 ' + y + 'H' + X);
      const w = 2.4, h = sin(w * t), Y = 200 - 64 * h; q.arr('ra', 400, 200, 400 + 64 * cos(w * t), Y); q.dot('ro', 480, Y); q.d('rd', 'M' + (400 + 64 * cos(w * t)) + ' ' + Y + 'H480'); q.d('rw', B2.ln(x => .853 * sin(w * (t - x * .8)), 0, 5)); } },
    [['開關打開以後的<b>暫態</b>：一支只會縮小的箭頭。', 'a'], ['交流電的<b>相量</b>：一支只會轉圈的箭頭。', 'b'], ['可是開關剛接上交流電，兩個<b>同時</b>發生。', 'c'], ['相量只看「已經穩定」以後，這一段它算不了。', '']]);

  /* ---- 3 合成一支 ---- */
  const a3 = { x: 300, y: 115, w: 300, h: 180, X: [0, 6], Y: [-1.12, 1.12] }, A3 = Ax(a3), R3 = 90 / 1.12, C3 = [165, 205];
  const spin = (q, p, t, A, c, R, T) => { const u = t % (T + .6), z = Math.min(T, u), f = x => e(p.sg * x) * cos(p.om * x), m = e(p.sg * z), a = H + p.om * z, x = c[0] + R * m * cos(a), y = c[1] - R * m * sin(a), top = A.o.Y[1];
    q.d('all', A.ln(f, 0, T, 170)); q.d('w', A.ln(f, 0, Math.max(.01, z), 170)); const ok = m <= top * 1.02; q.op('arr', ok ? 1 : 0); q.arr('z', c[0], c[1], x, y);
    let d = ''; for (let i = 0; i <= 60; i++) { const k = Math.max(0, z - 2.2) + (z - Math.max(0, z - 2.2)) * i / 60, mm = Math.min(top, e(p.sg * k)); d += (i ? 'L' : 'M') + (c[0] + R * mm * cos(H + p.om * k)).toFixed(1) + ' ' + (c[1] - R * mm * sin(H + p.om * k)).toFixed(1); } q.d('tr', d);
    if (ok) { q.dot('o', A.px(z), y); q.d('ds', 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'H' + A.px(z).toFixed(1)); } else { q.dot('o', -50, -50); q.d('ds', 'M0 0'); } };
  const arrowSvg = (c, R, x2, y) => '<circle class="disc" cx="' + c[0] + '" cy="' + c[1] + '" r="' + R + '"/><path class="ln2" d="M' + (c[0] - R - 12) + ' ' + y + ' H' + x2 + '"/>' + P('all', 'ly thin') + P('w', 'ly') + P('tr', 'ly thin') + P('ds', 'li dl') + '<g data-l="arr">' + arr('z', 'y', 4) + '</g>' + dot('o', 'dy');
  const s3 = V('把兩支合成一支', 'ONE ARROW THAT DOES BOTH', {
    svg: g('a', arrowSvg(C3, R3, 612, 205)) + g('b', num('s', 450, 110, 't', 17)) + tx(165, 112, 'e^{st}', 'ty', 24, 'c') + tx(300, 306, 's = σ（縮多快）+ jω（轉多快）', 't', 15, 'd', 'start'),
    p0: { sg: 0, om: 3 }, live: (q, p, t) => { spin(q, p, t, A3, C3, R3, 6); q.txt('s', 's = ' + sj(p.sg, p.om)); } },
    [['先讓它只轉不縮：右邊就是一條弦波。', 'a'], ['改成只縮不轉：右邊變成暫態曲線。', '', '', { p: { sg: -.6, om: 0 } }], ['兩個一起來：<b>一邊轉，一邊縮</b>。', 'b', '', { p: { sg: -.4, om: 3 } }], ['這支箭頭寫成 <b>e<sup>st</sup></b>。', 'c'], ['s 是兩個旋鈕合在一起：<b>σ 管大小，ω 管轉</b>。', 'd'], ['st 不能有單位，所以 s 的單位是 1/秒。它叫<b>複頻率</b>。', '']]);

  /* ---- 4 換你拖 ---- */
  const a4 = { x: 60, y: 118, w: 210, h: 170, X: [-1.4, .7], Y: [-5, 5] }, A4 = Ax(a4), b4 = { x: 340, y: 118, w: 265, h: 170, X: [0, 6], Y: [-1.6, 1.6] }, B4 = Ax(b4);
  const plane = (a, A) => '<rect class="fy" x="' + a.x + '" y="' + a.y + '" width="' + (A.px(0) - a.x) + '" height="' + a.h + '" style="fill-opacity:.09"/>' + sp(Object.assign({}, a, { p: [] }));
  const wave = (q, p, t, B, T) => { const A = Math.min(1, B.o.Y[1] * .98 / e(p.sg * T)), z = Math.min(T, t % (T + .7)), f = x => A * e(p.sg * x) * cos(p.om * x), v = f(z); q.d('all', B.ln(f, 0, T, 170)); q.d('w', B.ln(f, 0, Math.max(.01, z), 170)); if (Math.abs(v) <= B.o.Y[1]) q.dot('o', B.px(z), B.py(v)); else q.dot('o', -50, -50); };
  const s4 = V('換你拖：s 放哪，波形就長怎樣', 'DRAG THE POINT', {
    svg: g('a', plane(a4, A4) + '<path class="ln2" d="M340 203 H612"/>' + P('all', 'ly thin') + P('w', 'ly') + dot('o', 'dy') + num('s', 472, 112, 't', 16) + '<circle data-l="ha" class="disc" r="17" cx="-50" cy="-50"/>' + dot('pt', 'dy', 8) + '<rect data-l="hit" class="grab" x="46" y="100" width="240" height="205" fill="transparent"/>'),
    p0: { sg: -.4, om: 3 }, setup: (q, h) => drag(q, h, A4, { x: a4.X, y: a4.Y }),
    live: (q, p, t) => { wave(q, p, t, B4, 6); const x = A4.px(p.sg), y = A4.py(p.om); q.dot('pt', x, y); q.dot('ha', x, y); q.txt('s', 's = ' + sj(p.sg, p.om)); } },
    [['左邊是 s 的地圖。<b>用手指拖那個黃點</b>，看右邊怎麼變。', 'a'], ['往左：縮得快。', '', '', { p: { sg: -1.1, om: 3 } }], ['往上：轉得快。', '', '', { p: { sg: -.3, om: 4.8 } }], ['剛好在直軸上：不縮，就是相量。', '', '', { p: { sg: 0, om: 3 } }], ['在正中間：不縮也不轉，就是<b>直流</b>。', '', '', { p: { sg: 0, om: 0 } }], ['跑到右邊：越來越大，爆掉。', '', '', { p: { sg: .3, om: 3 } }]]);

  /* ---- 5 變化率 = 乘 s ---- */
  const C5 = [180, 205], R5 = 78;
  const s5 = V('這支箭頭的超能力', 'ITS RATE IS ITSELF TIMES s', {
    svg: g('a', '<circle class="disc" cx="180" cy="205" r="78"/>' + P('tr', 'ly thin') + arr('z', 'y', 4)) + g('b', arr('v', 'r', 3) + tx(180, 112, '紅：它下一刻往哪走（變化率）', 'tr', 13.5)) + card([['變化率 = s × 自己', 'tr', 17], ['微分　⇒　乘 s', 't', 17], ['微分方程　⇒　代數題', 't', 16]], { x: 335, y: 135, w: 270, lh: 42, k: 'c', p: 'q' }),
    p0: { sg: 0, om: 1.6 }, live: (q, p, t) => { const T = p.sg < -.6 ? 2.6 : 5.5, z = t % T, m = e(p.sg * z), a = p.om * z + .5, x = C5[0] + R5 * m * cos(a), y = C5[1] - R5 * m * sin(a), k = .42; q.arr('z', C5[0], C5[1], x, y); const vx = (p.sg * cos(a) - p.om * sin(a)) * m * R5 * k, vy = (p.sg * sin(a) + p.om * cos(a)) * m * R5 * k; q.arr('v', x, y, x + vx, y - vy);
      let d = ''; for (let i = 0; i <= 50; i++) { const u = Math.max(0, z - 1.6) + Math.min(z, 1.6) * i / 50, b = p.om * u + .5, n = R5 * e(p.sg * u); d += (i ? 'L' : 'M') + (C5[0] + n * cos(b)).toFixed(1) + ' ' + (C5[1] - n * sin(b)).toFixed(1); } q.d('tr', d); } },
    [['為什麼要用這種箭頭？看它「下一刻往哪走」。', 'a b'], ['只轉的時候，紅箭頭永遠垂直，所以一直繞圈。', ''], ['只縮的時候，紅箭頭永遠指回來，所以一直變小。', '', '', { p: { sg: -.8, om: 0 } }], ['不管哪一種，都是<b>自己乘上 s</b>。', 'c q1', '', { p: { sg: -.35, om: 1.6 } }], ['所以微分變成「乘 s」，微積分不見了。', 'q2 q3']]);

  /* ---- 6 翻譯機 ---- */
  const loop = [[155, 153], [485, 153], [485, 266], [155, 266]];
  const s6 = V('比喻：翻譯機', 'ANALOGY: A TRANSLATOR', {
    svg: dot('tk', 'dy', 9) + box(60, 125, 190, 56, '時域：微分方程', 'a') + arrow(258, 153, 382, 153, 'b', 'ln') + tx(320, 140, 'ℒ 翻過去', 't', 13, 'b') + box(390, 125, 190, 56, 's 域：代數題', 'b') + arrow(485, 188, 485, 232, 'c', 'ln') + tx(500, 215, '加減乘除', 'tm', 13, 'c', 'start') + box(390, 238, 190, 56, 's 域的答案', 'c') + arrow(382, 266, 258, 266, 'd', 'ln') + tx(320, 255, 'ℒ^{-1} 翻回來', 't', 13, 'd') + box(60, 238, 190, 56, '時域的答案', 'd'),
    p0: { u: 0 }, k: 2.2, live: (q, p, t) => { const n = Math.ceil(p.u), i = Math.max(0, n - 1), f = n ? sweep(t, 1.2, .5) : 0, a = loop[i], b = loop[i + 1]; q.dot('tk', a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); } },
    [['看不懂的外文考題：微分方程。', 'a'], ['丟進翻譯機，變成你會的<b>代數</b>。', 'b', '', { p: { u: 1 } }], ['加減乘除算完。', 'c', '', { p: { u: 2 } }], ['再翻回來。一開始的值也一起算好，<b>暫態、穩態一次給你</b>。', 'd', '', { p: { u: 3 } }]]);

  /* ---- 7 量面積（步階） ---- */
  const a7 = { x: 70, y: 130, w: 320, h: 140, X: [0, 5], Y: [0, 1.3] }, A7 = Ax(a7), CUP = [440, 130, 34, 140];
  const cup = '<rect class="ln" x="440" y="130" width="34" height="140" rx="4" style="stroke-width:1.6"/><path data-l="cup" class="dr" style="opacity:.6" d="M0 0"/>';
  const measure = (q, p, t, j) => { const f = x => e(-p.a * x), r = x => e(-p.s * x), m = x => e(-(p.a + p.s) * x), k = p.a + p.s, u = 5 * sweep(t, 2.6, 1.6), F = k < .06 ? 99 : 1 / k;
    q.d('f', A7.ln(f, 0, 4.95)); q.d('r', A7.ln(r, 0, 4.95)); q.d('m', A7.ln(m, 0, 4.95)); q.d('mf', A7.ar(m, 0, 4.95)); q.d('ma', A7.ar(m, 0, Math.max(.02, u))); q.dot('md', A7.px(Math.min(4.95, u)), A7.py(m(Math.min(4.95, u))));
    const got = u >= 5 ? F : (Math.abs(k) < 1e-3 ? u : (1 - e(-k * u)) / k), h = Math.min(1, got / 2.2) * 138; q.d('cup', 'M441 ' + (269 - h).toFixed(1) + 'H473V269H441Z');
    if (q.m.r) q.m.r.style.strokeDasharray = j > 1 && p.a < .01 ? '6 9' : ''; q.txt('s', 's = ' + fx(p.s, Math.abs(p.s) < 1 && p.s % .5 ? 2 : 1)); q.txt('F', F > 20 ? '面積 = ∞' : '面積 = ' + fx(F, 2)); };
  const mSvg = (fl, a) => g('a', axis(a7, { xt: [[0], [1], [2], [3], [4]], yt: [[1]] }) + P('f', 'ly') + tx(a.x, a.y, fl, 'ty', 14)) + g('b', tx(92, 150, '尺 e^{-st}', 'tc', 14, null, 'start')) + g('d', P('ma', 'fr') + cup) + g('c', P('mf', 'fr', ' style="fill-opacity:.08"') + P('m', 'lr', ' style="stroke-width:4"')) + g('b', P('r', 'lc')) + g('c', dot('md', 'dr')) + g('n', num('s', 545, 160, 'tc', 18) + num('F', 545, 195, 'tr', 18));
  const s7 = V('翻譯的動作：相乘，算面積', 'MULTIPLY, THEN AREA', { svg: mSvg('訊號 f(t) = 1', { x: 335, y: 150 }) + tx(545, 245, 'F(s) = 1/s', 'tr', 21, 'x') + tx(320, 309, 'F(s) = ∫₀^{∞} f(t) e^{-st} dt', 't', 14.5, 'y'), p0: { a: 0, s: 1 }, live: (q, p, t, j) => measure(q, p, t, j) },
    [['黃色是訊號。先用最簡單的<b>步階</b>：打開以後一直是 1。', 'a'], ['青色是一把<b>一直縮短的尺</b> e<sup>−st</sup>。', 'b'], ['每一刻，兩個相乘，得到紅線。乘 1 沒變，所以跟尺重疊。', 'c'], ['紅線底下的<b>面積</b>，全部倒進杯子。', 'd'], ['這杯有多滿，就是 F(s)。', ''], ['s = 1，面積剛好是 1。', 'n'], ['s 變 2，尺縮得快，面積剩一半。', '', '', { p: { s: 2 } }], ['s 變 0.5，尺縮得慢，面積變成 2。', '', '', { p: { s: .5 } }], ['發現了嗎？<b>步階的 F(s) = 1/s</b>。', 'x', '', { p: { s: 1 } }], ['寫成數學就是這條：相乘，然後從 0 加到無限遠。', 'y']]);

  /* ---- 8 指數 ---- */
  const s8 = V('換一個訊號：指數', 'EXPONENTIAL', { svg: mSvg('訊號 e^{-2t}', { x: 335, y: 150 }) + tx(545, 245, '1/(s + 2)', 'tr', 21, 'x') + tx(320, 309, 'e^{-at}　⇔　1/(s + a)', 't', 15, 'y'), p0: { a: 0, s: 1 }, live: (q, p, t, j) => measure(q, p, t, j) },
    [['同一套動作，訊號換成 e<sup>−2t</sup>，它自己也會縮。', 'a b', '', { p: { a: 2 } }], ['相乘以後縮得更快，面積只剩 1/3。', 'c d n'], ['1/3 就是 1/(s + 2)，s 代 1。', 'x'], ['通式：<b>e<sup>−at</sup> 變成 1/(s + a)</b>，正負號相反。', 'y'], ['現在偷偷把 s 往 −2 調：尺開始變長……', '', '', { p: { s: -1.4 } }], ['s = −2：一個縮、一個長，剛好抵消，<b>面積無限大</b>。', '', '', { p: { s: -2 } }], ['讓 F(s) 爆掉的這個 s，叫<b>極點</b>。所以 s 的實部要夠大，面積才算得出來。', '']]);

  /* ---- 9 脈衝 ---- */
  const a9 = { x: 80, y: 120, w: 290, h: 150, X: [0, 3], Y: [0, 4.4] }, A9 = Ax(a9);
  const s9 = V('把方塊擠扁：脈衝', 'IMPULSE', {
    svg: g('a', axis(a9, { xt: [[0], [1], [2], [3]], yt: [[1]] }) + P('bf', 'fy') + P('b', 'ly') + num('sz', 500, 150, 'ty', 15)) + g('c', P('r', 'lc') + tx(300, 218, 'e^{-st}', 'tc', 14) + P('ma', 'fr', ' style="fill-opacity:.55"') + num('F', 500, 185, 'tr', 15)) + box(410, 215, 180, 54, 'δ(t)　⇔　1', 'd'),
    p0: { w: 1 }, k: 2.4, live: (q, p) => { const h = 1 / p.w, top = Math.min(4.4, h), X = A9.px, Y = A9.py; const r = 'M' + X(0) + ' ' + Y(0) + 'V' + Y(top).toFixed(1) + 'H' + X(p.w).toFixed(1) + 'V' + Y(0) + 'Z'; q.d('bf', r); q.d('b', r); q.d('r', A9.ln(x => e(-x), 0, 2.95)); q.d('ma', A9.ar(x => e(-x), 0, p.w, 20)); q.txt('sz', p.w < .05 ? '寬 → 0，面積還是 1' : '寬 ' + fx(p.w, 2) + ' × 高 ' + fx(h, 1) + ' = 1'); q.txt('F', '乘尺以後的面積 = ' + (p.w < .05 ? '1' : fx((1 - e(-p.w)) / p.w, 2))); } },
    [['一個方塊：寬 1、高 1，面積 1。', 'a'], ['越擠越窄、越來越高，<b>面積還是 1</b>。', '', '', { p: { w: .3 } }], ['擠到沒有寬度，就是<b>脈衝 δ(t)</b>：像拿槌子敲一下。', '', '', { p: { w: .02 } }], ['它只碰到尺的最開頭，尺在那裡剛好是 1。', 'c'], ['所以<b>脈衝變成 1</b>。', 'd'], ['它就站在 t = 0，所以積分要從 0 的前一瞬間（0⁻）開始，才算得到它。', '']]);

  /* ---- 10 sin cos ---- */
  const s10 = V('兩支箭頭，變成 cos', 'SINUSOIDS', {
    svg: g('a', '<circle class="disc" cx="180" cy="200" r="58"/><path class="ln2" d="M52 200 H308"/>' + arr('u', 'i', 2.6) + arr('v', 'i', 2.6)) + g('b', P('ds', 'li dl') + arr('z', 'y', 5) + tx(180, 288, '黃：兩支相加 = 2cos ωt', 'ty', 13.5)) + card([['cos ωt = (e^{jωt} + e^{-jωt})/2', 't', 15], ['½[1/(s - jω) + 1/(s + jω)]', 'tr', 15], ['cos ωt ⇔ s/(s^2 + ω^2)', 'tr', 16.5], ['sin ωt ⇔ ω/(s^2 + ω^2)', 'tr', 16.5]], { x: 330, y: 118, w: 285, lh: 40, k: 'c', p: 'q' }),
    p0: {}, live: (q, p, t) => { const a = 1.5 * t, x = 58 * cos(a), y = 58 * sin(a); q.arr('u', 180, 200, 180 + x, 200 - y); q.arr('v', 180, 200, 180 + x, 200 + y); q.arr('z', 180, 200, 180 + 2 * x, 200); q.d('ds', 'M' + (180 + x).toFixed(1) + ' ' + (200 - y).toFixed(1) + 'L' + (180 + 2 * x).toFixed(1) + ' 200L' + (180 + x).toFixed(1) + ' ' + (200 + y).toFixed(1)); } },
    [['兩支箭頭，一支往前轉，一支往回轉。', 'a'], ['加起來：上下抵消，只剩左右晃。這就是 <b>cos</b>。', 'b c q1'], ['每一支都是指數，剛剛學過，直接套。', 'q2'], ['通分：cos 的分子是 <b>s</b>。', 'q3'], ['sin 一樣做法，分子是 <b>ω</b>。分母相同。', 'q4']]);

  /* ---- 11 整理 ---- */
  const cell = i => ({ x: 48 + i * 150, y: 130, w: 95, h: 80, X: [0, 4], Y: [-1.1, 1.25] }), CC = [0, 1, 2, 3].map(i => Ax(cell(i))), FN = [null, () => 1, x => e(-.9 * x), x => cos(3 * x)];
  const s11 = V('先整理一下：四個基本款', 'SUMMARY SO FAR', {
    svg: ['脈衝 δ(t)', '步階 u(t)', '指數 e^{-at}', '弦波 cos、sin'].map((n, i) => g('c' + i, axis(cell(i), { xl: ' ' }) + (i ? P('f' + i, 'ly') + dot('d' + i, 'dy', 4) : arr('imp', 'y', 3)) + tx(95 + i * 150, 240, n, 'ty', 14) + tx(95 + i * 150, 272, ['1', '1/s', '1/(s + a)', ''][i], 'tr', 18) + (i === 3 ? tx(545, 266, 's、ω', 'tr', 15) + '<path class="lr" style="stroke-width:1.5" d="M508 273 H582"/>' + tx(545, 291, 's^2 + ω^2', 'tr', 15) : ''))).join(''),
    p0: {}, live: (q, p, t) => { const u = 4 * sweep(t, 2.4, .8); q.arr('imp', CC[0].px(0), CC[0].py(0), CC[0].px(0), CC[0].py(1.1)); [1, 2, 3].forEach(i => { q.d('f' + i, CC[i].ln(FN[i], 0, 3.95)); const x = Math.min(3.95, u); q.dot('d' + i, CC[i].px(x), CC[i].py(FN[i](x))); }); } },
    [['脈衝是 1。', 'c0'], ['步階是 1/s。', 'c1'], ['指數是 1/(s + a)。', 'c2'], ['弦波分母都是 s<sup>2</sup> + ω<sup>2</sup>，cos 配 s、sin 配 ω。', 'c3'], ['接下來<b>不用再積分</b>，用這四塊拼就好。', '']]);

  /* ---- 12 線性 ---- */
  const a12 = { x: 60, y: 118, w: 260, h: 170, X: [0, 3], Y: [-1.5, 2.6] }, A12 = Ax(a12);
  const s12 = V('拼法一：各翻各的', 'LINEARITY', {
    svg: g('a', axis(a12, { xt: [[1], [2], [3]], yt: [[2], [-1, '−1']], yl: 'f(t)' })) + g('i', arr('imp', 'y', 3.4)) + g('b', P('f', 'ly') + dot('d', 'dy')) + card([['δ(t)　⇒　1', 't', 16], ['2u(t)　⇒　2/s', 't', 16], ['-3e^{-2t}　⇒　-3/(s + 2)', 't', 16], ['F(s) = 1 + 2/s - 3/(s + 2)', 'tr', 16]], { x: 350, y: 118, w: 265, lh: 40, k: 'c', p: 'q' }),
    p0: { b: 0, c: 0 }, live: (q, p, t) => { const f = x => 2 * p.b - 3 * p.c * e(-2 * x), u = Math.min(2.95, 3 * sweep(t, 2.4, 1)); q.d('f', A12.ln(f, 0, 2.95)); q.dot('d', A12.px(u), A12.py(f(u))); q.arr('imp', A12.px(0), A12.py(0), A12.px(0), A12.py(1)); } },
    [['Example 15.3：訊號是三塊疊起來的。第一塊，脈衝。', 'a i c q1'], ['加上高度 2 的步階。', 'b q2', '', { p: { b: 1 } }], ['再扣掉一個指數，開頭被往下拉。', 'q3', '', { p: { c: 1 } }], ['三塊<b>各翻各的，加起來</b>就好，這叫線性。', 'q4']]);

  /* ---- 13 時移 ---- */
  const a13 = { x: 60, y: 130, w: 290, h: 140, X: [0, 5], Y: [0, 1.3] }, A13 = Ax(a13);
  const s13 = V('拼法二：晚 a 秒', 'TIME SHIFT', {
    svg: g('a', axis(a13, { xt: [[0], [1], [2], [3], [4]], yt: [[1]] }) + P('f', 'ly') + num('la', 0, 0, 'ty', 14)) + g('b', P('r', 'lc') + tx(142, 188, 'e^{-st}', 'tc', 13)) + g('c', P('ma', 'fr', ' style="fill-opacity:.35"')) + card([['u(t)　⇔　1/s', 't', 17], ['u(t - 2)　⇔　e^{-2s}/s', 'tr', 17]], { x: 385, y: 130, w: 230, lh: 42, k: 'd', p: 'q' }) + chip(500, 262, '看到 e^{-as}', '就想「晚 a 秒」', 'x'),
    p0: { a: 0 }, k: 2, live: (q, p, t) => { const X = A13.px(p.a), Y = A13.py; q.d('f', 'M' + A13.px(0) + ' ' + Y(0) + 'H' + X.toFixed(1) + 'V' + Y(1) + 'H' + A13.px(4.95)); q.d('r', A13.ln(x => e(-.5 * x), 0, 4.95)); q.d('ma', A13.ar(x => e(-.5 * x), p.a, 4.95)); const l = q.m.la; if (l) { l.setAttribute('x', Math.min(290, X + 50)); l.setAttribute('y', Y(1) - 10); } q.txt('la', p.a < .05 ? 'u(t)' : '晚 ' + fx(p.a) + ' 秒'); } },
    [['這是一般的步階，乘上尺，面積是 1/s。', 'a b c d q1'], ['現在讓它<b>晚 2 秒</b>才打開。', '', '', { p: { a: 2 } }], ['前面 2 秒的面積不見了，而且尺已經縮短了。', ''], ['縮成幾倍？e<sup>−2s</sup> 倍。所以就<b>多乘 e<sup>−2s</sup></b>。', 'q2'], ['記法：看到 e<sup>−as</sup>，就是「<b>晚 a 秒</b>」。', 'x']]);

  /* ---- 14 解謎 ---- */
  const a14 = { x: 60, y: 120, w: 240, h: 170, X: [0, 4.4], Y: [-12, 12] }, A14 = Ax(a14);
  const s14 = V('恍然大悟：方波解開了', 'THE PUZZLE SOLVED', {
    svg: g('a', axis(a14, { xt: [[1], [2], [3]], yt: [[10], [-10, '−10']] })) + g('b', P('p1', 'li dsh')) + g('c', P('p2', 'li dsh')) + g('d', P('sf', 'fy') + P('sm', 'ly', ' style="stroke-width:3.4"')) + card([['10u(t - 2)　⇒　10e^{-2s}/s', 't', 15], ['-10u(t - 3)　⇒　-10e^{-3s}/s', 't', 15], ['G(s) = (10/s)(e^{-2s} - e^{-3s})', 'tr', 15.5]], { x: 330, y: 130, w: 285, lh: 42, k: 'x', p: 'q' }),
    p0: { a: 0, b: 0 }, live: (q, p) => { const x = A14.px, y = A14.py, st = (at, v) => 'M' + x(0) + ' ' + y(0) + 'H' + x(at).toFixed(1) + 'V' + y(v).toFixed(1) + 'H' + x(4.2); q.d('p1', st(2, 10 * p.a)); q.d('p2', st(3, -10 * p.b)); const u = 10 * p.a, w = 10 * p.a - 10 * p.b; q.d('sm', 'M' + x(0) + ' ' + y(0) + 'H' + x(2) + 'V' + y(u).toFixed(1) + 'H' + x(3) + 'V' + y(w).toFixed(1) + 'H' + x(4.2)); q.d('sf', 'M' + x(2) + ' ' + y(0) + 'V' + y(u).toFixed(1) + 'H' + x(3) + 'V' + y(w).toFixed(1) + 'H' + x(4.2) + 'V' + y(0) + 'Z'); } },
    [['回到謎題。方波怎麼拼？', 'a'], ['2 秒的時候，打開一個 +10，它不會自己關。', 'b d x q1', '', { p: { a: 1 } }], ['所以 3 秒再打開一個 −10，把它<b>壓回去</b>。', 'c q2', '', { p: { b: 1 } }], ['剩下的就是方波！<b>兩個 e，就是「2 秒」和「3 秒」。</b>', 'q3']]);

  /* ---- 15 頻移 ---- */
  const a15 = { x: 60, y: 118, w: 175, h: 125, X: [-2, .8], Y: [-4.6, 4.6] }, A15 = Ax(a15), b15 = { x: 310, y: 118, w: 285, h: 125, X: [0, 6], Y: [-1.1, 1.1] }, B15 = Ax(b15);
  const X2 = (n) => P(n, 'lr', ' style="stroke-width:3.2"'), xm = (x, y) => 'M' + (x - 6).toFixed(1) + ' ' + (y - 6).toFixed(1) + 'l12 12m0 -12l-12 12';
  const s15 = V('拼法三：讓它越晃越小', 'FREQUENCY SHIFT', {
    svg: g('a', '<path class="ln2" d="M310 180.5 H605"/>' + P('all', 'ly thin') + P('w', 'ly') + dot('o', 'dy')) + g('e', P('ev', 'li dl') + P('ev2', 'li dl')) + g('b', plane(a15, A15) + X2('x1') + X2('x2')) + box(75, 262, 210, 44, 'cos 3t ⇔ s/(s^2 + 9)', 'c') + arrow(293, 284, 330, 284, 'd', 'ln') + box(338, 262, 272, 44, '(s + a)/[(s + a)^2 + 9]', 'd'),
    p0: { sg: 0, om: 3 }, live: (q, p, t) => { wave(q, p, t, B15, 6); q.d('ev', B15.ln(x => e(p.sg * x), 0, 6)); q.d('ev2', B15.ln(x => -e(p.sg * x), 0, 6)); const x = A15.px(p.sg * 2.4); q.d('x1', xm(x, A15.py(3))); q.d('x2', xm(x, A15.py(-3))); } },
    [['cos 3t 一直晃，極點在直軸上（紅色 ✕）。', 'a b c'], ['乘上 e<sup>−at</sup>，它就越晃越小。', 'e', '', { p: { sg: -.45 } }], ['同時極點<b>往左移了 a</b>。', ''], ['所以 F(s) 裡<b>每一個 s 都換成 s + a</b>，分子也要換。', 'd']]);

  /* ---- 16 微積分 ---- */
  const a16 = { x: 70, y: 120, w: 200, h: 62, X: [0, 4], Y: [0, 1.3] }, A16 = Ax(a16), b16 = { x: 70, y: 220, w: 200, h: 68, X: [0, 4], Y: [0, 4] }, B16 = Ax(b16);
  const s16 = V('拼法四：積分除 s，微分乘 s', 'CALCULUS BECOMES ALGEBRA', {
    svg: g('a', axis(a16, { xl: ' ', yt: [[1]] }) + P('ar', 'fy') + P('f', 'ly') + tx(300, 140, '1/s', 'tr', 16)) + g('b', axis(b16, { xl: 't' }) + P('rf', 'ly thin') + P('r', 'ly') + dot('d', 'dy') + tx(300, 245, '1/s^2', 'tr', 16)) + card([['∫ f dτ　⇔　F(s)/s', 'tr', 16.5], ['f′(t)　⇔　sF(s) - f(0)', 'tr', 16.5], ['f″(t)　⇔　s^2F(s) - sf(0) - f′(0)', 't', 14.5], ['tf(t)　⇔　-dF/ds', 't', 15.5]], { x: 345, y: 118, w: 270, lh: 41, k: 'c', p: 'q' }),
    p0: {}, live: (q, p, t) => { const u = Math.max(.02, 3.9 * sweep(t, 3, .9)); q.d('f', A16.ln(() => 1, 0, 3.9)); q.d('ar', A16.ar(() => 1, 0, u)); q.d('rf', B16.ln(x => x, 0, 3.9)); q.d('r', B16.ln(x => x, 0, u)); q.dot('d', B16.px(u), B16.py(u)); } },
    [['上面是步階。把它底下的面積<b>一路累積</b>……', 'a'], ['累積出來就是斜坡 t。', 'b'], ['1/s 變成 1/s<sup>2</sup>：<b>積分就是除以 s</b>。', 'c q1'], ['反過來，微分就是<b>乘 s</b>，再扣掉一開始的值。', 'q2'], ['微兩次，就做兩次。', 'q3'], ['還有一招：時間乘 t，就對 s 微分，加負號。', 'q4']]);

  /* ---- 17 週期 ---- */
  const a17 = { x: 60, y: 118, w: 520, h: 78, X: [0, 8.3], Y: [0, 2.4] }, A17 = Ax(a17);
  const s17 = V('重複的波形：蓋章', 'PERIODIC FUNCTIONS', {
    svg: g('a', axis(a17, { xt: [[0], [2], [4], [6], [8]] }) + [0, 1, 2, 3].map(i => '<g data-l="s' + i + '">' + '<path class="fy" d="' + A17.pl([[2 * i, 0], [2 * i + 1, 2], [2 * i + 1, 0]]) + 'Z"/><path class="ly" d="' + A17.pl([[2 * i, 0], [2 * i + 1, 2], [2 * i + 1, 0], [2 * i + 2, 0]]) + '"/></g>').join('')) + ['F_1', '+ F_1e^{-Ts}', '+ F_1e^{-2Ts}', '+ ⋯'].map((s, i) => tx(A17.px(2 * i + 1), 232, s, 'tr', 15, i ? 'b' : 'c')).join('') + box(190, 248, 260, 50, 'F(s) = F_1/(1 - e^{-Ts})', 'd'),
    p0: { n: 1 }, k: 1.8, live: (q, p) => { [0, 1, 2, 3].forEach(i => { const o = Math.max(0, Math.min(1, p.n - i)); q.op('s' + i, o); q.tr('s' + i, 'translate(0,' + (-(1 - o) * 26).toFixed(1) + ')'); }); } },
    [['先刻一個章：第一個週期，叫 F<sub>1</sub>。', 'a c'], ['每隔 T 秒，蓋一次一樣的章。這裡 T = 2。', '', '', { p: { n: 4 } }], ['第二個章晚 T 秒，就乘 e<sup>−Ts</sup>；第三個再乘一次。', 'b'], ['每一項都乘一樣的東西，這是高中的<b>等比級數</b>。', ''], ['加起來：<b>第一個週期，除以 1 − e<sup>−Ts</sup></b>。', 'd']]);

  /* ---- 18 初終值 ---- */
  const a18 = { x: 60, y: 125, w: 300, h: 150, X: [0, 6], Y: [0, 1.5] }, A18 = Ax(a18), f18 = x => .5 + .8 * e(-1.2 * x);
  const s18 = V('不轉回去，就知道頭和尾', 'INITIAL AND FINAL VALUES', {
    svg: g('a', axis(a18, { yt: [[1.3, 'f(0)'], [.5, 'f(∞)']] }) + P('f', 'ly')) + g('b', P('ra', 'fc') + P('r', 'lc') + num('s', 490, 135, 'tc', 17)) + g('c', P('av', 'lr') + num('F', 490, 165, 'tr', 17)) + card([['f(0)：s → ∞ 的 sF(s)', 'tr', 16], ['f(∞)：s → 0 的 sF(s)', 'tr', 16]], { x: 385, y: 185, w: 230, lh: 40, k: 'd', p: 'q' }),
    p0: { ls: 0 }, k: 1.7, live: (q, p) => { const s = Math.pow(10, p.ls), v = .5 + .8 * s / (s + 1.2); q.d('f', A18.ln(f18, 0, 5.95)); q.d('r', A18.ln(x => e(-s * x), 0, 5.95, 260)); q.d('ra', A18.ar(x => e(-s * x), 0, 5.95, 260)); q.d('av', A18.ln(() => v, 0, 5.95, 2)); q.txt('s', 's = ' + (s > 9.5 ? Math.round(s) : fx(s, s < .1 ? 2 : 1))); q.txt('F', 'sF(s) = ' + fx(v, 2)); } },
    [['只想知道一開始和最後的值，不用整條轉回去。', 'a'], ['青色的尺會決定：你<b>比較看重哪一段時間</b>。', 'b'], ['sF(s) 就是照這個比重算出來的<b>平均高度</b>（紅線）。', 'c'], ['s 很大：尺只剩開頭，紅線貼到<b>起點</b>。', 'd q1', '', { p: { ls: 2 } }], ['s 很小：尺拉得超長，紅線貼到<b>終點</b>。', 'q2', '', { p: { ls: -2 } }], ['所以是反過來的：<b>s 大看頭，s 小看尾</b>。', '']]);

  /* ---- 19 陷阱 ---- */
  const a19 = { x: 60, y: 118, w: 190, h: 165, X: [-1.4, .8], Y: [-4.6, 4.6] }, A19 = Ax(a19), b19 = { x: 320, y: 118, w: 280, h: 130, X: [0, 6], Y: [-1.7, 1.7] }, B19 = Ax(b19);
  const s19 = V('終值的陷阱：先看極點', 'CHECK THE POLES FIRST', {
    svg: g('a', plane(a19, A19) + X2('x1') + X2('x2') + '<path class="ln2" d="M320 183 H610"/>' + P('all', 'ly thin') + P('w', 'ly') + dot('o', 'dy')) + [['b', '會停：可以用 ✓'], ['c', '一直晃：沒有終值 ✗'], ['d', '爆掉：沒有終值 ✗'], ['f', '停在常數：可以用 ✓']].map(a => tx(460, 285, a[1], 't', 17, a[0])).join(''),
    p0: { sg: -.6, om: 3 }, live: (q, p, t) => { wave(q, p, t, B19, 6); const x = A19.px(p.sg); q.d('x1', xm(x, A19.py(p.om))); q.d('x2', xm(x, A19.py(-p.om))); } },
    [['「尾巴」要真的會停下來才算數。看極點（紅色 ✕）在哪。', 'a'], ['都在左半邊：會慢慢停，可以用。', 'b'], ['在直軸上，像 sin t：永遠在晃，<b>沒有終值</b>。', 'c', 'b', { p: { sg: 0, om: 3 } }], ['在右半邊：越來越大，也沒有。', 'd', 'c', { p: { sg: .3, om: 3 } }], ['唯一例外：原點上<b>只有一個</b>，它是常數，會停。', 'f', 'd', { p: { sg: 0, om: 0 } }], ['所以<b>先看極點，再代 0</b>。硬代會得到騙人的答案。', '']]);

  /* ---- 20 收尾 ---- */
  const a20 = { x: 60, y: 110, w: 1, h: 150, X: [0, 5.5], Y: [-1.1, 1.1] }, A20 = Ax(a20), C20 = [135, 185];
  const s20 = V('這一頁學到的', 'RECAP', {
    svg: g('a', '<circle class="disc" cx="135" cy="185" r="72"/>' + P('tr', 'ly') + '<g data-l="arr">' + arr('z', 'y', 4) + '</g>') + card([['用尺 e^{-st} 量面積，就是 F(s)', 't', 15], ['1、1/s、1/(s + a)、弦波', 't', 15], ['晚 a 秒：乘 e^{-as}；衰減：s + a', 't', 15], ['微分乘 s，積分除 s', 'tr', 15.5]], { x: 260, y: 108, w: 345, lh: 36, k: 'c', p: 'q' }),
    p0: { sg: -.35, om: 3 }, live: (q, p, t) => spin(q, p, t, A20, C20, 72, 5.5) },
    [['一支又轉又縮的箭頭，加一把尺。', 'a c q1'], ['四個基本款，拿來拼。', 'q2 q3'], ['微積分變成乘跟除。', 'q4'], ['下一頁：翻回來。', '']]);

  W.mount('#story', { id: 'ch15p1', title: '拉普拉斯轉換：定義與性質', after: '#def', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20] });
})();
