/* ============================================================
   電子學 CH4 PART 3（投影片 4-75～4-115）—— 故事模式「會動」版（12/29 重寫）
   謎題：CS 增益 −10、R_o = 10 kΩ，接 200 Ω 負載只剩約 −0.2 → 中間插一顆 CD（R_i 大、R_o 小、A_v ≈ 1）約 −6.4。
   後半：CG（R_i = 1/g_m、電流緩衝、Example 4.10）、三種比較、多級 Example 4.16（−6.14）。
   顏色：黃＝電壓、輸入訊號；青＝電流；紅＝輸出、結果、限制線。
   需要：story.js、live.js、fet-live.js
   ============================================================ */
(function () {
  'use strict';
  const W = window.__LIVE, F = window.__LF; if (!W || !F) return;
  const { V, Ax, P, dot, num, g, tx, box, card, axis, fx, el, wire, flow, mix } = W;
  const { cs, mos, gnd, vdd, st } = F;
  const sin = Math.sin, TAU = 2 * Math.PI;
  const wv = (A, f) => A.ln(f, A.o.X[0], A.o.X[1]);

  /* 方塊放大器 */
  const amp = (x, y, name, ro, k) => g(k, '<rect class="card" x="' + x + '" y="' + y + '" width="110" height="80" rx="10" filter="url(#st-sh)"/>' + tx(x + 55, y + 34, name, 't', 15) + tx(x + 55, y + 58, ro, 'tm', 12.5));

  /* CD 小訊號：受控源從 D（交流接地）流到 S，S 到地有 R_S ∥ r_o */
  const cdSSM = (o) => { o = o || {}; const T = 140, S = 220, B = 285, xv = 60, xg = 170, xs = 300, xr = 380, xo = 450;
    let s = o.short ? wire('M' + xv + ' ' + T + ' V' + B) + tx(xv + 4, T - 10, 'V_i = 0', 'ty', 12, null, 'start') : el('vs', xv, B, xv, T, '', { c: 'y' }) + tx(xv - 22, (T + B) / 2 + 5, 'V_i', 'ty', 14, null, 'end');
    s += wire('M' + xv + ' ' + T + ' H' + xg + ' M' + xv + ' ' + B + ' H' + xo);
    s += '<circle class="ln" cx="' + xg + '" cy="' + T + '" r="3.4" style="stroke-width:1.5"/>' + tx(xg, T - 10, 'G', 'tm', 11.5);
    s += gnd(xs, 112).replace('v6', 'v0') + wire('M' + xs + ' 118 V' + (S - 54)) + '<path class="ln" d="M' + xs + ' ' + (S - 54) + ' l16 18 l-16 18 l-16 -18 Z" style="stroke-width:1.8"/><path class="lc" d="M' + xs + ' ' + (S - 45) + ' V' + (S - 28) + ' m-4 -6 l4 7 l4 -7" style="stroke-width:2"/>' + wire('M' + xs + ' ' + (S - 18) + ' V' + S) + tx(xs - 20, S - 31, 'g_mV_{gs}', 'tc', 13, null, 'end') + tx(xs + 14, 122, 'D（交流接地）', 'tm', 11, null, 'start');
    s += wire('M' + xs + ' ' + S + ' H' + xo) + '<circle class="di" cx="' + xs + '" cy="' + S + '" r="2.6"/>' + tx(xs - 6, S + 18, 'S', 'tm', 11.5, null, 'end') + el('r', xr, S, xr, B, 'R_S ∥ r_o', { lx: 2 });
    s += tx(xg + 14, (T + S) / 2 + 12, 'V_{gs}', 'ty', 13, null, 'start') + '<path class="ly dl" d="M' + (xg + 4) + ' ' + (T + 4) + ' L' + (xs - 6) + ' ' + (S - 2) + '" style="stroke-width:1.4"/>';
    s += o.vx ? el('vs', xo, B, xo, S, '', { c: 'y' }) + tx(xo + 22, (S + B) / 2 + 5, 'V_x', 'ty', 14, null, 'start') : '<circle class="ln" cx="' + xo + '" cy="' + S + '" r="3.4" style="stroke-width:1.5"/>' + tx(xo + 8, S - 8, 'V_o', 'tr', 14, null, 'start');
    s += '<g data-l="igg">' + flow('ig', [[xs, 122], [xs, S], [xr, S + 4], [xr, B - 2]], 10, 'c', 3.4) + '</g>';
    return s; };

  /* ---- 1 謎題 ---- */
  const a1 = { x: 390, y: 140, w: 225, h: 140, X: [0, 2], Y: [-11, 11] }, A1 = Ax(a1);
  const s1 = V('增益 −10，接上喇叭剩 −0.2？', 'THE PUZZLE', {
    svg: amp(70, 160, 'CS', 'R_o = 10 kΩ', 'a') + g('b', wire('M180 200 H230') + el('r', 230, 200, 230, 280, '200 Ω', { lx: 2 }) + gnd(230, 280) + tx(250, 160, '小負載 R_L', 'tc', 13, null, 'start')) +
      axis(a1, { xl: 't', xt: [], yt: [[10, '10']] }) + P('vo', 'lr') + num('gv', 500, 128, 'tr', 16),
    p0: { g: 10 }, k: 1.6, live: (q, p, t) => { q.d('vo', wv(A1, x => -p.g * .9 * sin(TAU * (x - .55 * t)))); st(q, 'gv', 'A_v = −' + fx(p.g, p.g < 1 ? 2 : 1)); } },
    [['先丟一題：CS 放大器，增益 −10，輸出電阻 10 kΩ。', 'a'], ['後面接一個很小的負載：200 Ω（像喇叭）。', 'b'], ['R<sub>o</sub> 跟 R<sub>L</sub> 分壓：200/(200 + 10k) ≈ 0.02，只剩 <b>−0.2</b>。', '', '', { p: { g: .196 } }], ['放大了半天，幾乎全被吃掉。怎麼救？', ''], ['輸出電阻太大，是這一題的病根。', '']]);

  /* ---- 2 複習 ---- */
  const s2 = V('先複習：CS 三樣東西', 'RECAP', {
    svg: cs({ x: 160, rsi: false }) + card([['A_v = −g_m(r_o ∥ R_D)：大、反相', 't', 13.5], ['R_i = R_1 ∥ R_2：大', 'tc', 13.5], ['R_o = r_o ∥ R_D：也大', 'tr', 14]], { x: 385, y: 140, w: 232, lh: 42, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('id', 30 * t + 8 * sin(3.4 * t)); } },
    [['PART 2 的 CS：增益大，反相。', 'cc r1'], ['輸入電阻大：不吃前一級。很好。', 'r2'], ['輸出電阻也大：推不動小負載。問題在這。', 'r3'], ['想要：R<sub>i</sub> 大、R<sub>o</sub> 小、增益大。CS 只做到兩樣。', '']]);

  /* ---- 3 比喻：水塔加中繼馬達 ---- */
  const s3 = V('比喻：水塔接細水管', 'ANALOGY', {
    svg: '<rect class="card" x="50" y="130" width="80" height="110" rx="8" filter="url(#st-sh)"/>' + tx(90, 190, '水塔', 't', 15) + P('pp', 'lc') + num('wt', 90, 268, 'tm', 12.5) +
      '<rect class="card" x="500" y="120" width="100" height="150" rx="8" filter="url(#st-sh)"/>' + tx(550, 142, '大樓', 't', 15) + P('lvl', 'fc', ' style="fill-opacity:.55"') +
      g('b', '<circle class="card" cx="330" cy="205" r="34" filter="url(#st-sh)"/>' + tx(330, 202, '中繼', 'tr', 13) + tx(330, 220, '馬達', 'tr', 13)) + '<g data-l="wg">' + flow('w', [[130, 205], [500, 205]], 12, 'c', 3.4) + '</g>',
    p0: { m: 0 }, k: 2, live: (q, p, t) => { const r = mix(.2, .9, p.m); q.d('pp', p.m > .5 ? 'M130 205 H296 M364 205 H500' : 'M130 205 H500'); const e = q.m.pp; if (e) e.style.strokeWidth = p.m > .5 ? 8 : 2; q.flow('w', 50 * t * r); q.txt('wt', p.m > .5 ? '馬達接手推' : '管子太細'); const h = 110 * r * (.92 + .08 * sin(2 * t)); q.d('lvl', 'M508 ' + (262 - h).toFixed(1) + 'H592V262H508Z'); } },
    [['水塔水壓很大（增益大），可是水管很細（R<sub>o</sub> 大）。', ''], ['直接接到大樓：水送不過去。', ''], ['中間加一台中繼馬達：它不加壓，只負責「推」。', 'b', '', { p: { m: 1 } }], ['電路裡的中繼馬達叫<b>緩衝器</b>。', ''], ['它吃得少（R<sub>i</sub> 大）、送得動（R<sub>o</sub> 小）。', '']]);

  /* ---- 4 源極隨耦器 ---- */
  const a4 = { x: 420, y: 130, w: 195, h: 150, X: [0, 2], Y: [-1.2, 1.2] }, A4 = Ax(a4);
  const s4 = V('源極隨耦器（CD）', 'SOURCE FOLLOWER', {
    svg: cs({ x: 160, rd: false, rs: true, out: 's' }) + g('a', axis(a4, { xl: 't', xt: [] }) + P('vi', 'ly') + P('vo', 'lr')),
    p0: {}, live: (q, p, t) => { const f = x => sin(TAU * (x - .55 * t)); q.d('vi', wv(A4, f)); q.d('vo', wv(A4, x => .86 * f(x))); q.flow('id', 30 * t + 8 * sin(TAU * .55 * t)); } },
    [['CD：D 直接接 V<sub>DD</sub>（交流接地），G 進、S 出。', ''], ['沒有 R<sub>D</sub>，輸出從源極拿。', ''], ['輸出（紅）幾乎跟輸入（黃）疊在一起，<b>同相</b>。', 'a'], ['少了 R<sub>D</sub>，增益也不會大：它是拿來「推」的。', '']]);

  /* ---- 5 CD 小訊號 ---- */
  const s5 = V('換成小訊號電路', 'SMALL-SIGNAL', {
    svg: cdSSM() + card([['V_o = g_mV_{gs}(R_S ∥ r_o)', 'tr', 13.5], ['沒有負號', 't', 14]], { x: 470, y: 130, w: 150, lh: 40, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('ig', 30 * t * (.7 + .3 * sin(3 * t))); } },
    [['g<sub>m</sub>V<sub>gs</sub> 從 D 流到 S，再流過 R<sub>S</sub> ∥ r<sub>o</sub> 到地。', ''], ['注意 V<sub>gs</sub> 是 G 到 S（黃虛線），不是 G 到地。', ''], ['電流往下流進 R<sub>S</sub> ∥ r<sub>o</sub>：V<sub>o</sub> 是<b>正</b>的。', 'cc r1 r2'], ['跟 CS 比：輸出從 S 拿，所以沒有負號。', '']]);

  /* ---- 6 A_v ≈ 1 ---- */
  const s6 = V('A<sub>v</sub> 為什麼 ≈ 1', 'GAIN ≈ 1', {
    svg: '<rect class="card" x="40" y="125" width="150" height="160" rx="12" filter="url(#st-sh)"/>' + P('bg', 'fy', ' style="fill-opacity:.9"') + P('bo', 'fr', ' style="fill-opacity:.55"') + tx(115, 142, 'V_i 分成兩段', 'ty', 12.5) + tx(75, 278, 'V_{gs}', 'ty', 12) + tx(155, 278, 'V_o', 'tr', 12) +
      card([['V_i = V_{gs} + V_o', 't', 15], ['A_v = (g_m(R_S∥r_o))/(1 + g_m(R_S∥r_o)) · R_i/(R_i + R_{Si})', 't', 13], ['兩個都 &lt; 1 → 略小於 1', 'tr', 14], ['Example 4.7：0.889 × 0.968 = +0.860', 'ty', 13]], { x: 210, y: 118, w: 410, lh: 44, k: 'cc', p: 'r' }),
    p0: { a: 8 }, k: 1.8, live: (q, p, t) => { const tot = 110 * (.82 + .18 * sin(3 * t)), ho = tot * p.a / (1 + p.a), hg = tot - ho;
      q.d('bg', 'M60 ' + (262 - hg).toFixed(1) + 'H90V262H60Z'); q.d('bo', 'M140 ' + (262 - ho).toFixed(1) + 'H170V262H140Z'); } },
    [['輸入要分成兩段：V<sub>gs</sub> 加上輸出。', 'cc r1'], ['整理出來是兩個比例相乘。', 'r2'], ['兩個都小於 1，乘起來<b>略小於 1</b>。', 'r3'], ['輸出跟著輸入走，所以叫「隨耦器」。Example 4.7 是 +0.860。', 'r4'], ['g<sub>m</sub>(R<sub>S</sub> ∥ r<sub>o</sub>) 越大，越接近 1。', '', '', { p: { a: 30 } }], ['Example 4.7：g<sub>m</sub>(R<sub>S</sub> ∥ r<sub>o</sub>) = 8.0，所以 0.889。', '', '', { p: { a: 8 } }]]);

  /* ---- 7 R_o ---- */
  const s7 = V('R<sub>o</sub>：這次 V<sub>gs</sub> ≠ 0', 'OUTPUT RESISTANCE', {
    svg: cdSSM({ short: true, vx: true }) + card([['V_{gs} = −V_x', 'tr', 14], ['受控源還在', 't', 13.5], ['R_o = 1/g_m∥R_S∥r_o', 'tr', 12], ['4.7：78.8 Ω', 'ty', 13.5]], { x: 498, y: 120, w: 135, lh: 42, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('ig', -30 * t); } },
    [['V<sub>i</sub> 歸零、S 端接 V<sub>x</sub>。', ''], ['G 接地、S 是 V<sub>x</sub>：所以 <b>V<sub>gs</sub> = −V<sub>x</sub></b>。', 'cc r1'], ['受控源還在：它的電流跟 V<sub>x</sub> 成正比，就像一個 1/g<sub>m</sub> 的電阻。', 'r2'], ['R<sub>o</sub> = 1/g<sub>m</sub> ∥ R<sub>S</sub> ∥ r<sub>o</sub>：<b>很小</b>，只有 78.8 Ω。', 'r3 r4'], ['1/g<sub>m</sub> = 1/11.3 kΩ = 88.5 Ω，再並 R<sub>S</sub>、r<sub>o</sub>。', '']]);

  /* ---- 8 解謎 ---- */
  const a8 = { x: 60, y: 225, w: 320, h: 70, X: [0, 2], Y: [-11, 11] }, A8 = Ax(a8);
  const s8 = V('恍然大悟：插一顆 CD', 'SOLVED', {
    svg: amp(30, 118, 'CS', '增益 −10', 'a') + g('b', amp(190, 118, 'CD', 'R_o = 78.8 Ω', '')) + wire('M140 158 H190') + wire('M300 158 H360') + el('r', 360, 158, 360, 215, '200 Ω', { lx: 2 }) + gnd(360, 215) +
      axis(a8, { xt: [] }) + P('vo', 'lr') + card([['CS 看到 CD 的 R_i：很大', 't', 13.5], ['負載看到 CD 的 R_o：很小', 't', 13.5], ['−10 × 0.64 ≈ −6.4', 'tr', 16]], { x: 425, y: 130, w: 195, lh: 44, k: 'cc', p: 'r' }),
    p0: { g: .196, b: 0 }, k: 1.6, live: (q, p, t) => { q.d('vo', wv(A8, x => -p.g * .9 * sin(TAU * (x - .55 * t)))); q.op('b', .15 + .85 * p.b); } },
    [['回到謎題：直接接，只剩 −0.2。', 'a'], ['中間插一顆 CD。', 'b', '', { p: { b: 1 } }], ['CS 看到的是 CD 大大的輸入電阻，不會被吃。', 'cc r1'], ['負載看到的是 CD 小小的輸出電阻，推得動。', 'r2'], ['增益救回到約 <b>−6.4</b>。', 'r3', '', { p: { g: 6.4 } }], ['CD 自己只有 0.86 倍，可是把負載效應救回來了。', '']]);

  /* ---- 9 整理 ---- */
  const s9 = V('先整理一下', 'RECAP', {
    svg: g('a', box(80, 130, 220, 120, '', '', 'y') + tx(190, 178, '吃得少', 't', 20) + tx(190, 215, 'R_i 大', 'ty', 16)) + g('b', box(340, 130, 220, 120, '', '', 'r') + tx(450, 178, '送得動', 't', 20) + tx(450, 215, 'R_o 小', 'tr', 16)) + tx(320, 296, '電壓緩衝器：A_v ≈ 1', 'tm', 14) + dot('pt', 'dc', 6),
    p0: {}, end: 1.99, live: (q, p, t) => { const u = (t % 2) / 2; q.dot('pt', 60 + 520 * u, 270); } },
    [['停一下：CD 就是<b>電壓緩衝器</b>。', ''], ['吃得少：輸入電阻大。', 'a'], ['送得動：輸出電阻小。接下來看電流版。', 'b'], ['CD 增益 ≈ 1，不負責放大。', '']]);

  /* ---- 10 共閘極 ---- */
  const cgSvg = () => { const x = 260, y = 205; return mos(x, y, { lab: false }) + gnd(x - 34, y) + vdd(x + 12, 112) + el('r', x + 12, 112, x + 12, y - 40, 'R_D', { lx: 2 }) + wire('M' + (x + 12) + ' ' + (y - 36) + ' H' + (x + 80)) + '<circle class="ln" cx="' + (x + 80) + '" cy="' + (y - 36) + '" r="3.2" style="stroke-width:1.5"/>' + tx(x + 88, y - 31, 'v_o', 'tr', 14, null, 'start') +
    wire('M' + (x + 12) + ' ' + (y + 40) + ' V280 H190') + el('r', 90, 280, 190, 280, 'R_{Si}') + el('vs', 90, 280, 90, 170, '', { c: 'y' }) + tx(68, 230, 'v_i', 'ty', 14, null, 'end') + gnd(90, 164).replace('v6', 'v0') + tx(x - 44, y - 12, 'G 接地', 'tm', 12, null, 'end') +
    '<g data-l="idg">' + flow('id', [[x + 12, 114], [x + 12, 278], [190, 280]], 9, 'c', 3.6) + '</g>'; };
  const s10 = V('共閘極（CG）', 'COMMON GATE', {
    svg: cgSvg() + card([['A_v = g_m(R_D∥R_L)/(1 + g_mR_{Si})', 'tr', 12.5], ['正的：同相', 't', 13.5]], { x: 400, y: 200, w: 220, lh: 42, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('id', 30 * t + 8 * sin(3.4 * t)); } },
    [['CG：G 接地，訊號從 S 進、D 出。', ''], ['v<sub>i</sub> 一變，從源極把電流「拉」進來，青點跟著變。', ''], ['A<sub>v</sub> 是正的：<b>同相</b>。', 'cc r1 r2'], ['跟 CS 比：輸入從 S 進，所以 R<sub>i</sub> 會很小。', '']]);

  /* ---- 11 R_i = 1/g_m ---- */
  const s11 = V('CG 的 R<sub>i</sub> 只有 1/g<sub>m</sub>', 'LOW INPUT RESISTANCE', {
    svg: '<rect class="card" x="40" y="125" width="270" height="160" rx="12" filter="url(#st-sh)"/>' + P('bar', 'fc', ' style="fill-opacity:.6"') + tx(175, 150, '從 S 流進去的電流', 'tm', 12.5) + num('ri', 175, 268, 'tc', 14) +
      card([['S 端接 V_x：V_{gs} = −V_x', 't', 13.5], ['i_x = −g_mV_{gs} = g_mV_x', 't', 13.5], ['R_i = 1/g_m', 'tr', 17], ['g_m = 2 mA/V → 500 Ω', 'ty', 13.5]], { x: 330, y: 125, w: 290, lh: 40, k: 'cc', p: 'r' }),
    p0: { g: 2 }, k: 1.6, live: (q, p, t) => { const w = 220 * Math.min(1, p.g / 4) * (.9 + .1 * sin(3 * t)); q.d('bar', 'M65 185h' + w.toFixed(1) + 'v40h-' + w.toFixed(1) + 'Z'); st(q, 'ri', 'g_m = ' + fx(p.g, 1) + ' → R_i = ' + Math.round(1000 / p.g) + ' Ω'); } },
    [['S 端接 V<sub>x</sub>，G 接地：V<sub>gs</sub> = −V<sub>x</sub>。', 'cc r1'], ['流進來的電流 i<sub>x</sub> = g<sub>m</sub>V<sub>x</sub>。', 'r2'], ['所以 <b>R<sub>i</sub> = 1/g<sub>m</sub></b>：只有幾百 Ω。', 'r3 r4'], ['g<sub>m</sub> 越大，R<sub>i</sub> 越小，越會「吃」電流。', '', '', { p: { g: 4 } }], ['g<sub>m</sub> 小一點，R<sub>i</sub> 就大一點。', '', '', { p: { g: 1 } }]]);

  /* ---- 12 諾頓 ---- */
  const s12 = V('輸入換成電流源', 'NORTON', {
    svg: g('a', el('vs', 80, 280, 80, 150, '', { c: 'y' }) + tx(58, 220, 'V_i', 'ty', 14, null, 'end') + el('r', 80, 150, 180, 150, 'R_{Si}') + wire('M80 280 H180')) + tx(225, 222, '⇔', 't', 24) +
      g('b', '<circle class="ln" cx="290" cy="215" r="18" style="stroke-width:1.8"/><path class="lc" d="M290 228 V202 m-5 6 l5 -7 l5 7" style="stroke-width:2"/>' + wire('M290 150 V197 M290 233 V280 M290 150 H390 M290 280 H390') + el('r', 370, 150, 370, 280, 'R_{Si}', { lx: 2 }) + tx(265, 220, 'I_i', 'tc', 14, null, 'end') + '<g data-l="ng">' + flow('n', [[290, 270], [290, 152], [410, 152]], 7, 'c', 3.4) + '</g>') +
      card([['A_i = g_mR_{Si}/(1 + g_mR_{Si}) ≈ 1', 'tr', 12.5], ['電流緩衝器', 't', 14]], { x: 425, y: 150, w: 198, lh: 44, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('n', 30 * t); } },
    [['戴維寧換諾頓：V<sub>i</sub> 串 R<sub>Si</sub>，換成 I<sub>i</sub> 並 R<sub>Si</sub>。', 'a'], ['CG 的 R<sub>i</sub> 很小，電流幾乎全部流進 CG。', 'b'], ['電流增益 A<sub>i</sub> ≈ 1：CG 是<b>電流緩衝器</b>。', 'cc r1 r2'], ['所以 CG 適合接「電流訊號」。', '']]);

  /* ---- 13 Example 4.10 ---- */
  const a13 = { x: 70, y: 135, w: 220, h: 140, X: [0, 2], Y: [-.33, .33] }, A13 = Ax(a13);
  const s13 = V('Example 4.10', 'EXAMPLE 4.10', {
    svg: axis(a13, { xl: 't', xt: [], yt: [[.283, '0.283']] }) + P('vo', 'lr') +
      card([['I_Q = 1 mA → g_m = 2 mA/V', 't', 13.5], ['V_o = I_i(R_D∥R_L) · g_mR_{Si}/(1 + g_mR_{Si})', 't', 12.5], ['= 2.857 × 0.990 × 0.1 sin ωt', 't', 13.5], ['V_o = 0.283 sin ωt V', 'tr', 16]], { x: 315, y: 118, w: 305, lh: 44, k: 'cc', p: 'r' }),
    p0: { a: 0 }, k: 1.6, live: (q, p, t) => { q.d('vo', wv(A13, x => p.a * sin(TAU * (x - .55 * t)))); } },
    [['DC：電流源把電流定死在 I<sub>Q</sub> = 1 mA，g<sub>m</sub> = 2 mA/V。', 'cc r1'], ['輸出電流乘 R<sub>D</sub> ∥ R<sub>L</sub> 就是 V<sub>o</sub>。', 'r2'], ['100 μA 記得換成 <b>0.1 mA</b>（kΩ 配 mA 出 V）。', 'r3'], ['V<sub>o</sub> = 0.283 sin ωt V。', 'r4', '', { p: { a: .283 } }], ['分流比 g<sub>m</sub>R<sub>Si</sub>/(1 + g<sub>m</sub>R<sub>Si</sub>) = 100/101 = 0.990。', '']]);

  /* ---- 14 比較表 ---- */
  const row = (y, a, b, c, d, k) => g(k, tx(110, y, a, 't', 15) + tx(250, y, b, 't', 14) + tx(390, y, c, 't', 14) + tx(530, y, d, 't', 14));
  const s14 = V('三種放大器比一比', 'COMPARISON', {
    svg: '<rect class="card" x="40" y="115" width="560" height="185" rx="12" filter="url(#st-sh)"/>' + P('hl', 'fy') + row(145, '', 'A_v', 'R_i', 'R_o') + '<path class="li thin" d="M60 157 H580"/>' +
      row(192, 'CS', '大、反相', '大', '中等', 'a') + row(237, 'CD', '≈ 1', '大', '小', 'b') + row(282, 'CG', '大、同相', '小', '中等', 'c'),
    p0: {}, live: (q, p, t, j) => { const y = [192, 237, 282][Math.min(j, 2)] - 26; q.d('hl', 'M52 ' + y + 'h536v36h-536Z'); const e = q.m.hl; if (e) e.style.fillOpacity = (.14 + .08 * sin(3 * t)).toFixed(2); } },
    [['4-98 的比較表。CS：負責<b>放大</b>。', 'a'], ['CD：<b>電壓緩衝</b>，A<sub>v</sub> ≈ 1、R<sub>o</sub> 小。', 'b'], ['CG：<b>電流緩衝</b>，R<sub>i</sub> 小。只有 CS 反相。', 'c'], ['考試常考：哪一種接法適合當緩衝？看 R<sub>i</sub>、R<sub>o</sub>。', '']]);

  /* ---- 15 多級 ---- */
  const s15 = V('多級：CS 串 CD', 'CASCADE', {
    svg: amp(70, 150, 'M1：CS', '放大', 'a') + wire('M180 190 H260') + amp(260, 150, 'M2：CD', '推負載', 'b') + wire('M370 190 H430') + el('r', 430, 190, 430, 280, 'R_L', { lx: 2 }) + gnd(430, 280) + dot('s1', 'dy', 6),
    p0: {}, end: 2.39, live: (q, p, t) => { const u = (t % 2.4) / 2.4; q.dot('s1', 40 + 390 * u, 190); } },
    [['一顆電晶體做不到全部規格，就串起來。黃點是訊號。', 'a'], ['M1（CS）放大，M2（CD）提供低輸出阻抗。DC 在 CH3 PART 9 做過。', 'b'], ['前一級的 R<sub>o</sub> 跟後一級的 R<sub>i</sub> 要配好。', '']]);

  /* ---- 16 Example 4.16 ---- */
  const s16 = V('Example 4.16：從輸出往回寫', 'FIG 4.50', {
    svg: dot('pt', 'dr', 6) + card([['V_o = g_{m2}V_{gs2}(R_{S2} ∥ R_L)', 't', 14], ['V_{gs2} + V_o = −g_{m1}V_{gs1}R_{D1}', 't', 14], ['V_{gs1} = R_i/(R_i + R_{Si}) · V_i', 't', 14], ['A_v = (−g_{m1}g_{m2}R_{D1}(R_{S2}∥R_L))/(1 + g_{m2}(R_{S2}∥R_L)) · R_i/(R_i + R_{Si})', 'tr', 13]], { x: 120, y: 115, w: 500, lh: 45, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t, j) => { const y = 115 + 30 + 45 * Math.min(j, 3), u = .5 + .5 * sin(4 * t); q.dot('pt', 96 + 10 * u, y); } },
    [['CS 把 R<sub>S1</sub> 交流短路。第二級是 CD：V<sub>o</sub> 先寫。', 'cc r1'], ['M2 的閘極接在 M1 的汲極：V<sub>gs2</sub> + V<sub>o</sub> = 第一級的輸出。', 'r2'], ['再到 V<sub>gs1</sub> → V<sub>i</sub>。', 'r3'], ['V<sub>o</sub> 兩邊都有，移到左邊合併就是 A<sub>v</sub>。', 'r4'], ['8 ∥ 4 = 2.667 kΩ；R<sub>i</sub> = 100 kΩ。', '']]);

  /* ---- 17 陷阱 ---- */
  const s17 = V('⚠ 這段最常錯的', 'COMMON MISTAKES', {
    svg: card([['CD 求 R_o：V_{gs} = −V_x，不是 0', 't', 14.5], ['受控源還在，要寫 KCL', 'tr', 13.5]], { x: 40, y: 118, w: 575, lh: 32, k: 'ka', p: 'a' }) +
      card([['CG 的 R_i = 1/g_m：很小', 't', 14.5], ['別跟 CS 的 R_1 ∥ R_2 搞混', 'tr', 13.5]], { x: 40, y: 205, w: 280, lh: 32, k: 'kb', p: 'b' }) +
      card([['μA 換 mA 再代', 't', 14.5], ['100 μA = 0.1 mA', 'tr', 13.5]], { x: 335, y: 205, w: 280, lh: 32, k: 'kc', p: 'c' }) + dot('pt', 'dr', 6),
    p0: {}, live: (q, p, t, j) => { const P2 = [[28, 145], [28, 232], [325, 232]][Math.min(j, 2)], u = .5 + .5 * sin(4 * t); q.dot('pt', P2[0] + 6 * u, P2[1]); } },
    [['CD 求 R<sub>o</sub>：S 不是接地，所以 V<sub>gs</sub> ≠ 0。', 'ka a1 a2'], ['CG 的 R<sub>i</sub> 只有 1/g<sub>m</sub>。', 'kb b1 b2'], ['單位：kΩ 配 mA，100 μA 要寫 0.1。', 'kc c1 c2'], ['寫 R<sub>o</sub> 時先畫測試源，再寫 KCL。', '']]);

  /* ---- 18 收尾 ---- */
  const a18 = { x: 70, y: 130, w: 220, h: 140, X: [0, 2], Y: [-7, 7] }, A18 = Ax(a18);
  const s18 = V('答案 −6.14', 'WRAP-UP', {
    svg: axis(a18, { xl: 't', xt: [] }) + P('vi', 'ly') + P('vo', 'lr') + card([['g_{m1} = g_{m2} = 0.632 mA/V', 't', 14], ['CS：−10.18 × CD：0.628 × 0.962', 't', 13.5], ['A_v = −6.14', 'tr', 18], ['增益靠 CS，CD 負責推負載', 'tm', 13]], { x: 320, y: 120, w: 298, lh: 40, k: 'cc', p: 'r' }),
    p0: { a: 0 }, k: 1.6, live: (q, p, t) => { const f = x => sin(TAU * (x - .55 * t)); q.d('vi', wv(A18, f)); q.d('vo', wv(A18, x => -p.a * f(x))); } },
    [['兩顆 g<sub>m</sub> 剛好一樣：0.632 mA/V。', 'cc r1'], ['三段相乘。', 'r2'], ['<b>−6.14</b>。', 'r3', '', { p: { a: 6.14 } }], ['CH4 到這裡結束。', 'r4']]);

  W.mount('#story', { id: 'ch4p3', title: 'CH4 PART 3', after: '#terms-pic', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18] });
})();
