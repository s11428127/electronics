/* ============================================================
   電子學 CH4 PART 1（投影片 4-1～4-23＋12/16 板書）—— 故事模式「會動」版（12/29 重寫）
   謎題：Example 4.2，0.1 V 的小弦波進閘極，輸出多大、方向一樣嗎？ → 0.426 V、反相（A_v = −4.26）
   主線：Q 點 → 小訊號在 Q 附近擺 → 平方律三塊 → 切線斜率 g_m → 輸出電阻 r_o → 小訊號模型 → A_v = −g_m(r_o ∥ R_D)
   顏色：黃＝電壓、輸入訊號；青＝電流；紅＝結果、切線、限制線。
   需要：story.js、live.js、fet-live.js
   ============================================================ */
(function () {
  'use strict';
  const W = window.__LIVE, F = window.__LF; if (!W || !F) return;
  const { V, Ax, P, dot, arr, num, g, tx, box, card, axis, sweep, fx, el, wire, flow, mix, knob } = W;
  const { cs, ssm, iD, st } = F;
  const sin = Math.sin, PI = Math.PI, TAU = 2 * PI;
  const K = .8, VT = 1, VQ = 2.12, LAM = .02, IQ = K * (VQ - VT) ** 2, GM = 2 * K * (VQ - VT);
  const sc = (s, x, y, inner) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + inner + '</g>';

  /* 輸出特性曲線＋負載線（Example 4.2：V_DD = 5 V、R_D = 2.5 kΩ） */
  const oc = { x: 70, y: 120, w: 300, h: 160, X: [0, 5.4], Y: [0, 2.2] }, OC = Ax(oc);
  const ocSvg = (k) => g(k, axis(oc, { xl: 'v_{DS}', yl: 'i_D', xt: [[2.5], [5]], yt: [[1], [2]] }) + P('c1', 'li thin') + P('c2', 'li') + P('c3', 'li thin') + P('ld', 'lr') + P('qs', 'ly', ' style="stroke-width:6;opacity:.45"') + dot('q', 'dy', 7));
  const ocLive = (q, a, t, lam) => { [1.8, VQ, 2.45].forEach((v, i) => q.d('c' + (i + 1), OC.ln(x => iD(v, x, K, VT, lam || 0), 0, 5.3, 130)));
    q.d('ld', OC.ln(x => (5 - x) / 2.5, 0, 5)); const v = VQ + a * sin(2.6 * t), i = K * (v - VT) ** 2, x = 5 - 2.5 * i, lo = VQ - a, hi = VQ + a, il = K * (lo - VT) ** 2, ih = K * (hi - VT) ** 2;
    q.dot('q', OC.px(x), OC.py(i)); q.d('qs', 'M' + OC.px(5 - 2.5 * il).toFixed(1) + ' ' + OC.py(il).toFixed(1) + 'L' + OC.px(5 - 2.5 * ih).toFixed(1) + ' ' + OC.py(ih).toFixed(1)); };

  /* ---- 1 謎題 ---- */
  const a1 = { x: 380, y: 120, w: 225, h: 160, X: [0, 2], Y: [-.5, .5] }, A1 = Ax(a1);
  const s1 = V('0.1 V 進去，出來多大？', 'THE PUZZLE', {
    svg: g('a', cs({ div: false, rsi: false, cc: false }) + tx(112, 182, 'V_{GSQ} + v_i', 'ty', 13) + axis(a1, { xl: 't', yl: 'v', xt: [], yt: [[.1, '0.1']] }) + P('vi', 'ly')) +
      g('b', tx(560, 112, '輸出？', 'tr', 18) + P('vo', 'lr dl')) + g('c', box(390, 240, 215, 46, 'Example 4.2：A_v = ?', '', 'r', 14)),
    p0: { o: 0 }, live: (q, p, t) => { const f = x => sin(TAU * (x - .55 * t)); q.d('vi', A1.ln(x => .1 * f(x), 0, 2)); q.d('vo', A1.ln(x => -p.o * f(x), 0, 2)); q.flow('id', 30 * t + 4 * sin(TAU * .55 * t)); } },
    [['一個 0.1 V 的小弦波，疊在直流 V<sub>GSQ</sub> 上，加到 MOSFET 閘極。', 'a'], ['輸出會變多大？方向一樣嗎？', 'b', '', { p: { o: .25 } }], ['數字用 Example 4.2。這一章就是要算這個。', 'c']]);

  /* ---- 2 複習：Q 在飽和區 ---- */
  const s2 = V('先複習：Q 放在飽和區', 'RECAP', {
    svg: ocSvg('a') + card([['V_{GSQ} = 2.12 V', 'ty', 14], ['I_{DQ} = 1.0 mA', 'tc', 14], ['V_{DSQ} = 2.5 V', 't', 14]], { x: 420, y: 130, w: 190, lh: 38, k: 'cc', p: 'r' }),
    p0: { a: 0 }, end: 4.833, live: (q, p, t) => ocLive(q, p.a, t) },
    [['CH3 最後：放大器的 Q 要放在飽和區、負載線（紅）上。', 'a'], ['Example 4.2 的 Q：I<sub>DQ</sub> = 1.0 mA、V<sub>DSQ</sub> = 2.5 V。', 'cc r1 r2 r3'], ['v<sub>i</sub> 一擺，Q 就沿負載線上下走。走多遠？今天算。', '', '', { p: { a: .12 } }], ['這一章就是要算：Q 附近擺一點點，會變多少。', '']]);

  /* ---- 3 比喻：水龍頭 ---- */
  const s3 = V('生活比喻：水龍頭', 'ANALOGY', {
    svg: knob('kb', 140, 165, 36) + tx(140, 228, '轉動 = v_{gs}', 'ty', 14) + wire('M176 165 H250 V290') + '<path class="ln" d="M240 190 H260 M240 290 H260" style="stroke-width:1.4"/>' +
      '<g data-l="wf">' + flow('w', [[250, 168], [250, 300]], 10, 'c', 4) + '</g>' + num('fl', 268, 140, 'tc', 15, 'start') +
      g('b', '<rect class="card" x="390" y="120" width="225" height="150" rx="12" filter="url(#st-sh)"/>' + P('cv', 'lc') + dot('cd', 'dy', 5) + tx(500, 262, '開到一半，再轉一點點', 'tm', 12)),
    p0: { a: 0, base: 0 }, k: 2.2, end: 5.24, live: (q, p, t) => { const ang = p.base + p.a * sin(2.4 * t), open = .2 + ang / 90; q.knob('kb', ang); q.flow('w', 60 * t * open); q.txt('fl', '水量 ' + Math.round(open * 100) + '%');
      let d = ''; for (let i = 0; i <= 40; i++) { const x = 405 + 195 * i / 40, u = (x - 405) / 195 * 1.6; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (250 - 110 * u * u / 2.6).toFixed(1); } q.d('cv', d); const u = (p.base + p.a * sin(2.4 * t)) / 90 * 1.6 + .3; q.dot('cd', 405 + 195 * u / 1.6, 250 - 110 * u * u / 2.6); } },
    [['想像水龍頭。', ''], ['先開到一半：這是直流偏壓，Q 點。', '', '', { p: { base: 45 } }], ['再輕輕來回轉一點，水量跟著變。', 'b', '', { p: { a: 10 } }], ['轉得夠小，水量的變化就是一條<b>直線</b>關係：這就是<b>小訊號</b>。', ''], ['Q 點就是「開到一半」那個位置。', '']]);

  /* ---- 4 Fig 4.1：v_GS = V_GSQ + v_gs ---- */
  const a4 = { x: 80, y: 120, w: 470, h: 160, X: [0, 3], Y: [0, 3] }, A4 = Ax(a4);
  const s4 = V('電路：v<sub>i</sub> 疊在 V<sub>GSQ</sub> 上', 'FIG 4.1', {
    svg: axis(a4, { xl: 't', yl: 'v_{GS}', xt: [], yt: [[VQ, 'V_{GSQ}']] }) + g('a', P('dc', 'ly dl')) + g('b', P('ac', 'ly') + dot('ad', 'dy', 5)) + g('c', tx(560, 112, 'v_{GS} = V_{GSQ} + v_{gs}', 't', 15, null, 'end') + tx(560, 136, '直流成分 ＋ 交流成分', 'tm', 13, null, 'end')),
    p0: { a: 0 }, live: (q, p, t) => { const u = 3 * sweep(t, 3, .6), f = x => VQ + p.a * sin(TAU * 1.6 * x); q.d('dc', A4.ln(() => VQ, 0, 3, 2)); q.d('ac', A4.ln(f, 0, Math.max(.02, u))); q.dot('ad', A4.px(u), A4.py(f(u))); } },
    [['Fig 4.1：閘極先接一個直流 V<sub>GSQ</sub>（黃虛線）。', 'a'], ['再疊上一個小弦波 v<sub>i</sub>。', 'b', '', { p: { a: .35 } }], ['v<sub>GS</sub> = V<sub>GSQ</sub> + v<sub>gs</sub>：<b>直流成分 ＋ 交流成分</b>。', 'c'], ['大寫下標 V<sub>GSQ</sub> 是直流，小寫 v<sub>gs</sub> 是交流，全部 v<sub>GS</sub> 是加起來。', '']]);

  /* ---- 5 平方律：三塊 ---- */
  const tc = { x: 110, y: 118, w: 210, h: 150, X: [0, 3.3], Y: [0, 3.6] }, TC = Ax(tc);
  const tSvg = (k) => g(k, axis(tc, { xl: 'v_{GS}', yl: 'i_D', xt: [[1, 'V_{TN}'], [VQ, 'V_{GSQ}']], yt: [[IQ, 'I_{DQ}']] }) + P('tc', 'li') + P('in', 'ly') + P('out', 'lc') + P('pj', 'li dl') + P('pj2', 'li dl') + dot('tq', 'dy', 5.5));
  const tLive = (q, a, t, lin) => { q.d('tc', TC.ln(v => iD(v, 9, K, VT), 0, 3.25, 120)); const ph = 2.4 * t, v = VQ + a * sin(ph), i = lin ? IQ + GM * (v - VQ) : iD(v, 9, K, VT);
    let di = '', dO = ''; for (let k = 0; k <= 50; k++) { const tt = k / 50 * 2 * TAU, vv = VQ + a * sin(ph - tt), ii = lin ? IQ + GM * (vv - VQ) : iD(vv, 9, K, VT); di += (k ? 'L' : 'M') + TC.px(vv).toFixed(1) + ' ' + (270 + 34 * k / 50).toFixed(1); dO += (k ? 'L' : 'M') + (335 + 90 * k / 50).toFixed(1) + ' ' + TC.py(Math.min(3.6, ii)).toFixed(1); }
    q.d('in', di); q.d('out', dO); q.dot('tq', TC.px(v), TC.py(Math.min(3.6, i))); q.d('pj', 'M' + TC.px(v).toFixed(1) + ' 270 V' + TC.py(Math.min(3.6, i)).toFixed(1) + ' H335'); q.d('pj2', 'M0 0'); };
  const s5 = V('平方律展開：三塊', 'THREE TERMS', {
    svg: tSvg('a') + card([['i_D = K_n(V_{GSQ} − V_{TN} + v_{gs})^2', 't', 11.5], ['① K_n(V_{GSQ} − V_{TN})^2 = I_{DQ}', 'tc', 11.5], ['② 2K_n(V_{GSQ} − V_{TN})v_{gs}', 'tr', 11.5], ['③ K_nv_{gs}^2 → 諧波', 'tm', 11.5]], { x: 436, y: 118, w: 184, lh: 40, k: 'cc', p: 'r' }),
    p0: { a: .12 }, k: 2, end: 5.24, live: (q, p, t) => tLive(q, p.a, t) },
    [['把 v<sub>GS</sub> 代進平方律：黃色在下面擺，青色是輸出電流。', 'a'], ['(a + b)<sup>2</sup> 展開成三項。', 'cc r1'], ['第一項是直流 I<sub>DQ</sub>。', 'r2'], ['第二項跟 v<sub>gs</sub> 成正比：交流 i<sub>d</sub>。', 'r3'], ['第三項是平方：輸入擺大一點，青色就<b>變形</b>了，這叫諧波。', 'r4', '', { p: { a: .75 } }], ['訊號夠小，諧波小到可以丟掉，青色又變回漂亮的弦波。', '', '', { p: { a: .12 } }], ['所以小訊號的「小」，是小到第三項可以丟掉。', '']]);

  /* ---- 6 i_d = g_m v_gs：切線 ---- */
  const s6 = V('剩下：i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub>', 'TRANSCONDUCTANCE', {
    svg: tSvg('a') + g('b', P('tan', 'lr')) + g('c', box(440, 150, 175, 54, 'g_m = 切線斜率', '', 'r', 14) + tx(527, 236, 'Δy = mΔx', 'tm', 14)),
    p0: { a: .12 }, end: 5.24, live: (q, p, t) => { tLive(q, p.a, t, true); q.d('tan', TC.ln(v => IQ + GM * (v - VQ), VQ - .75, VQ + .75, 2)); } },
    [['丟掉第三項，交流電流跟 v<sub>gs</sub> <b>成正比</b>。', 'a'], ['比例常數叫 <b>g<sub>m</sub>（轉導）</b>：曲線在 Q 點的切線斜率（紅線）。', 'b'], ['像 Δy = mΔx：輸入擺 Δx，輸出擺 m 倍。', 'c'], ['g<sub>m</sub> 的單位是 mA/V：輸入每變 1 V，電流變幾 mA。', '']]);

  /* ---- 7 g_m 跟 Q 有關 ---- */
  const s7 = V('g<sub>m</sub> 跟 Q 有關', 'DEPENDS ON Q', {
    svg: axis(tc, { xl: 'v_{GS}', yl: 'i_D', xt: [[1, 'V_{TN}']], yt: [] }) + P('tc', 'li') + P('tan', 'lr') + dot('tq', 'dy', 6) + num('gm', 520, 170, 'tr', 18) + num('vq', 520, 205, 'ty', 14) + g('b', tx(520, 260, 'Q 越高，切線越陡', 't', 15)),
    p0: { v: 1.6 }, k: 1.4, live: (q, p, t) => { const v = p.v + .04 * sin(3 * t), i = iD(v, 9, K, VT), m = 2 * K * (v - VT); q.d('tc', TC.ln(x => iD(x, 9, K, VT), 0, 3.25, 120)); q.d('tan', TC.ln(x => i + m * (x - v), v - .5, v + .5, 2)); q.dot('tq', TC.px(v), TC.py(i)); st(q, 'gm', 'g_m = ' + fx(m, 2) + ' mA/V'); st(q, 'vq', 'V_{GSQ} = ' + fx(p.v, 2) + ' V'); } },
    [['老師 12/16 畫的：Q 放在下面，切線很平。', ''], ['把 Q 往上移……', '', '', { p: { v: 2.6 } }], ['V<sub>GSQ2</sub> &gt; V<sub>GSQ1</sub> ⇒ g<sub>m2</sub> &gt; g<sub>m1</sub>。', 'b', '', { p: { v: 2.9 } }], ['反過來 Q 放低一點，切線就變平。', '', '', { p: { v: 1.6 } }], ['所以先算 DC 找 Q，才能算 g<sub>m</sub>。', '', '', { p: { v: 2.12 } }]]);

  /* ---- 8 兩個公式 ---- */
  const s8 = V('g<sub>m</sub> 的兩個公式', 'TWO FORMULAS', {
    svg: axis({ x: 60, y: 140, w: 170, h: 130, X: [0, 3.3], Y: [0, 3.6] }, { xl: 'v_{GS}', yl: 'i_D', xt: [], yt: [] }) + P('tc', 'li') + P('tan', 'lr') + dot('tq', 'dy', 5) +
      card([['g_m = 2K_n(V_{GSQ} − V_{TN})', 'tr', 15], ['= 2√(K_n · K_n(V_{GSQ} − V_{TN})^2)', 't', 14.5], ['= 2√(K_nI_{DQ})', 'tr', 15], ['Example 4.2：2(0.8)(1.12) = 1.79 mA/V', 'ty', 13.5]], { x: 270, y: 120, w: 345, lh: 42, k: 'cc', p: 'r' }),
    p0: {}, end: 4.49, live: (q, p, t) => { const A = Ax({ x: 60, y: 140, w: 170, h: 130, X: [0, 3.3], Y: [0, 3.6] }), v = VQ + .5 * sin(1.4 * t), i = iD(v, 9, K, VT), m = 2 * K * (v - VT); q.d('tc', A.ln(x => iD(x, 9, K, VT), 0, 3.25, 100)); q.d('tan', A.ln(x => i + m * (x - v), v - .45, v + .45, 2)); q.dot('tq', A.px(v), A.py(i)); } },
    [['知道 V<sub>GSQ</sub>，用第一個。', 'cc r1'], ['老師的寫法：先平方再開根號，拆一個 K<sub>n</sub> 出來。', 'r2'], ['括號那一坨就是 I<sub>DQ</sub>：知道 I<sub>DQ</sub> 用這個。兩個一樣。', 'r3'], ['代 Example 4.2 的數字：g<sub>m</sub> = 1.79 mA/V。', 'r4']]);

  /* ---- 9 整理 ---- */
  const s9 = V('先整理一下', 'RECAP', {
    svg: tSvg('a') + P('tan', 'lr') + card([['交流只剩一條直線：i_d = g_mv_{gs}', 't', 14], ['那條線多陡（g_m），看 Q', 'tr', 14], ['訊號要夠小，諧波才能丟', 'tm', 13.5]], { x: 360, y: 120, w: 258, lh: 46, k: 'cc', p: 'r' }),
    p0: {}, end: 5.24, live: (q, p, t) => { tLive(q, .12, t, true); q.d('tan', TC.ln(v => IQ + GM * (v - VQ), VQ - .6, VQ + .6, 2)); q.d('out', 'M0 0'); q.d('pj', 'M0 0'); } },
    [['停一下。', 'a'], ['交流只剩一條直線關係。', 'cc r1'], ['而那條線多陡，看 Q。', 'r2'], ['前提是訊號夠小。', 'r3']]);

  /* ---- 10 輸出迴路：直流配直流、交流配交流 ---- */
  const b10 = { x: 70, y: 120, w: 230, h: 135, X: [0, 2], Y: [0, 1.6] }, B10 = Ax(b10), c10 = { x: 375, y: 120, w: 230, h: 135, X: [0, 2], Y: [0, 5] }, C10 = Ax(c10);
  const s10 = V('輸出迴路自己拆開', 'AC + DC', {
    svg: g('a', axis(b10, { xl: 't', yl: 'i_D', xt: [], yt: [[1, 'I_{DQ}']] }) + P('iq', 'lc dl') + P('iw', 'lc')) + g('b', axis(c10, { xl: 't', yl: 'v_{DS}', xt: [], yt: [[2.5, 'V_{DSQ}'], [5, 'V_{DD}']] }) + P('vq', 'ly dl') + P('vw', 'ly')) +
      g('c', tx(320, 298, 'V_{DD} − (I_{DQ} + i_d)R_D = V_{DSQ} + v_{ds}　⇒　v_o = −i_dR_D', 't', 13.5)),
    p0: {}, live: (q, p, t) => { const f = x => .35 * sin(TAU * (x - .55 * t)); q.d('iq', B10.ln(() => 1, 0, 2, 2)); q.d('iw', B10.ln(x => 1 + f(x), 0, 2)); q.d('vq', C10.ln(() => 2.5, 0, 2, 2)); q.d('vw', C10.ln(x => 2.5 - 2.5 * f(x), 0, 2)); } },
    [['板書：輸出迴路 KVL，電流用 I<sub>DQ</sub> + i<sub>d</sub>。', 'a'], ['電流變大時，R<sub>D</sub> 吃掉更多，v<sub>DS</sub> 反而變小：<b>上下顛倒</b>。', 'b'], ['直流配直流、交流配交流：<b>v<sub>o</sub> = −i<sub>d</sub>R<sub>D</sub></b>。', 'c'], ['負號就是從這裡來的。', '']]);

  /* ---- 11 AC 等效 ---- */
  const s11 = V('AC 等效電路', 'FIG 4.4', {
    svg: cs({ div: false, rsi: false, cc: false }) + g('a', '<path class="lr" d="M232 104 H272" style="stroke-width:3"/>' + tx(300, 108, '交流接地', 'tr', 13, null, 'start') + tx(112, 182, 'v_{gs} = v_i', 'ty', 13)) +
      card([['直流電源：交流時短路', 't', 14], ['V_{DD} 那一點 = 訊號接地', 'tr', 14], ['只看「變化」的部分', 'tm', 13.5]], { x: 380, y: 140, w: 235, lh: 42, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('id', 26 * sin(2 * t) * 3); } },
    [['只看交流：直流電源全部短路。青點只剩「變化」的那一點來回晃。', 'cc r1'], ['V<sub>DD</sub> 那一點變成<b>訊號接地</b>。', 'a r2'], ['v<sub>gs</sub> = v<sub>i</sub>。', 'r3'], ['耦合電容、旁路電容在交流時也短路（這題沒有）。', '']]);

  /* ---- 12 ⚠ 老師打叉 ---- */
  const s12 = V('⚠ 老師打叉的那一行', 'DON’T', {
    svg: g('a', box(70, 120, 500, 56, 'i_d = K_n(v_{gs} − V_{TN})^2', '', '', 18)) + g('b', '<path class="lr" d="M100 148 H540" style="stroke-width:2.6"/>' + tx(590, 160, '✗', 'tr', 34)) +
      g('c', tx(320, 210, '平方律只給「全部」的量用：i_D、v_{GS}', 't', 15)) + g('d', box(160, 232, 320, 56, 'i_d = g_mv_{gs}', '', 'r', 19)) + dot('pt', 'dr', 6),
    p0: {}, live: (q, p, t, j) => { const y = [148, 148, 210, 260][Math.min(j, 3)], u = .5 + .5 * sin(4 * t); q.dot('pt', 50 + 6 * u, y); } },
    [['很多人會這樣寫……', 'a'], ['老師直接打叉。', 'b'], ['平方律是給「全部」的量用的（大寫下標 i<sub>D</sub>、v<sub>GS</sub>）。', 'c'], ['交流（小寫下標）就用 <b>g<sub>m</sub></b>。', 'd'], ['記法：大寫下標用平方律，小寫下標用 g<sub>m</sub>。', '']]);

  /* ---- 13 電晶體換成模型 ---- */
  const s13 = V('電晶體換成模型', 'SMALL-SIGNAL MODEL', {
    svg: sc(.8, 30, 28, ssm({ r12: false, ro: false })) + card([['閘極：X_C → ∞，開路', 't', 14], ['D–S：受控電流源 g_mV_{gs}', 'tc', 14]], { x: 430, y: 140, w: 188, lh: 44, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('ig', 40 * sin(1.8 * t)); } },
    [['低頻時閘極電容 X<sub>C</sub> → ∞：閘極開路，不吃電流。', 'cc r1'], ['D–S 之間就是一個<b>受控電流源</b> g<sub>m</sub>V<sub>gs</sub>：V<sub>gs</sub> 一擺，青點就來回流。', 'r2'], ['V<sub>gs</sub> 越大，青點流得越用力。', '']]);

  /* ---- 14 輸出電阻 r_o（斜率故意畫誇張） ---- */
  const a14 = { x: 175, y: 120, w: 300, h: 160, X: [0, 6], Y: [0, 2.2] }, A14 = Ax(a14);
  const fr = (v, x, l) => { const o = v - 1; return .3 * (x < o ? 2 * o * x - x * x : o * o) * (1 + l * x); };
  const s14 = V('飽和區的線其實有點斜', 'OUTPUT RESISTANCE', {
    svg: axis(a14, { xl: 'v_{DS}', yl: 'i_D', xt: [], yt: [] }) + P('c1', 'li') + P('c2', 'li') + P('c3', 'li') + g('b', P('e1', 'lr dl') + P('e2', 'lr dl') + P('e3', 'lr dl') + dot('va', 'dr', 5) + tx(A14.px(-2.5), 298, '−V_A', 'tr', 14)) +
      g('a', tx(560, 140, '斜率故意畫誇張', 'tm', 13)) + g('c', box(495, 180, 125, 70, 'r_o ≅ 1/(λI_{DQ})', '', 'r', 13)),
    p0: { l: 0 }, k: 1.6, live: (q, p, t) => { const l = p.l * (1 + .08 * sin(2 * t)); [1.9, 2.4, 2.85].forEach((v, i) => { q.d('c' + (i + 1), A14.ln(x => fr(v, x, l), 0, 5.9, 130)); const o = v - 1; q.d('e' + (i + 1), l > .01 ? 'M' + A14.px(-1 / l).toFixed(1) + ' ' + A14.py(0) + 'L' + A14.px(o).toFixed(1) + ' ' + A14.py(fr(v, o, l)).toFixed(1) : 'M0 0'); }); q.dot('va', A14.px(-1 / Math.max(l, .05)), A14.py(0)); } },
    [['理想的飽和區是水平線：電流跟 v<sub>DS</sub> 無關。', ''], ['實際上有<b>通道長度調變</b>：飽和區的線有一點斜率。', 'a', '', { p: { l: .4 } }], ['往左延長，全部交在同一點 <b>−V<sub>A</sub></b>（紅虛線）。', 'b'], ['斜率 = 1/r<sub>o</sub>，<b>r<sub>o</sub> ≅ 1/(λI<sub>DQ</sub>)</b>：Example 4.2 是 50 kΩ。', 'c'], ['λ = 0 時 r<sub>o</sub> → ∞，就是理想的水平線。', '', '', { p: { l: 0 } }], ['λ ≠ 0 才會有有限的 r<sub>o</sub>，跟 R<sub>D</sub> 並聯。', '', '', { p: { l: .4 } }]]);

  /* ---- 15 完整小訊號等效電路 ---- */
  const s15 = V('完整小訊號等效電路', 'FIG 4.7', {
    svg: sc(.8, 30, 28, ssm({ r12: false })) + card([['V_{gs} = V_i', 'ty', 14], ['V_o = −g_mV_{gs}(r_o ∥ R_D)', 't', 13], ['A_v = −g_m(r_o ∥ R_D)', 'tr', 15]], { x: 430, y: 130, w: 188, lh: 46, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('ig', 40 * sin(1.8 * t)); } },
    [['把模型放進 AC 等效電路：g<sub>m</sub>V<sub>gs</sub>、r<sub>o</sub>、R<sub>D</sub> 三個並聯。', 'cc r1'], ['受控源的電流流過 r<sub>o</sub> ∥ R<sub>D</sub>，方向往上，所以有負號。', 'r2'], ['V<sub>gs</sub> = V<sub>i</sub>，除一下：<b>A<sub>v</sub> = −g<sub>m</sub>(r<sub>o</sub> ∥ R<sub>D</sub>)</b>。', 'r3'], ['r<sub>o</sub> ≫ R<sub>D</sub> 時，r<sub>o</sub> ∥ R<sub>D</sub> ≈ R<sub>D</sub>：A<sub>v</sub> ≈ −g<sub>m</sub>R<sub>D</sub>。', '']]);

  /* ---- 16 Example 4.2 ---- */
  const s16 = V('Example 4.2：一步一步', 'EXAMPLE 4.2', {
    svg: ocSvg('a') + card([['DC：I_{DQ} = 0.8(2.12 − 1)^2 = 1.0 mA', 't', 13], ['V_{DSQ} = 5 − (1)(2.5) = 2.5 V（飽和）', 't', 13], ['g_m = 2(0.8)(2.12 − 1) = 1.79 mA/V', 'tr', 13], ['r_o = 1/(0.02 × 1) = 50 kΩ', 'tr', 13], ['A_v = −1.79(50 ∥ 2.5) = −4.26', 'tr', 14]], { x: 380, y: 112, w: 238, lh: 37, k: 'cc', p: 'r' }),
    p0: { a: 0 }, end: 4.833, live: (q, p, t) => ocLive(q, p.a, t) },
    [['先做 DC：I<sub>DQ</sub>、V<sub>DSQ</sub>。', 'a cc r1'], ['V<sub>DSQ</sub> = 2.5 V &gt; V<sub>GS</sub> − V<sub>TN</sub> = 1.12 V：確認在飽和區。', 'r2'], ['再求 g<sub>m</sub>……', 'r3', '', { p: { a: .08 } }], ['……和 r<sub>o</sub>。', 'r4'], ['最後代公式：<b>A<sub>v</sub> = −4.26</b>。', 'r5'], ['50 ∥ 2.5 = 2.38 kΩ，跟 R<sub>D</sub> 差不多。', ''], ['Q 沿負載線擺：這就是 A<sub>v</sub> 的意思。', '', '', { p: { a: .1 } }]]);

  /* ---- 17 解謎 ---- */
  const a17 = { x: 80, y: 120, w: 300, h: 160, X: [0, 2], Y: [-.5, .5] }, A17 = Ax(a17);
  const s17 = V('恍然大悟：0.426 V、反相', 'THE ANSWER', {
    svg: axis(a17, { xl: 't', yl: 'v', xt: [], yt: [[.1, '0.1'], [.426, '0.426']] }) + P('vi', 'ly') + g('b', P('vo', 'lr')) + card([['振幅：0.1 × 4.26 = 0.426 V', 'tr', 14.5], ['負號：上下顛倒（差 180°）', 't', 14.5]], { x: 400, y: 150, w: 218, lh: 48, k: 'cc', p: 'r' }),
    p0: { o: 0 }, k: 1.6, live: (q, p, t) => { const f = x => sin(TAU * (x - .55 * t)); q.d('vi', A17.ln(x => .1 * f(x), 0, 2)); q.d('vo', A17.ln(x => -p.o * f(x), 0, 2)); } },
    [['回到開頭的謎題：黃色是 0.1 V 的輸入。', ''], ['輸出振幅是 <b>4.26 倍</b>：0.426 V。', 'b', '', { p: { o: .426 } }], ['而且<b>上下顛倒</b>：輸入往上，輸出往下（差 180°）。', 'c cc r1 r2'], ['0.426 V 還是很小：小訊號的前提沒被破壞。', '']]);

  /* ---- 18 收尾 ---- */
  const s18 = V('三步驟帶走', 'IN SUMMARY', {
    svg: card([['① DC 分析：求 I_{DQ}、V_{DSQ}，確認飽和', 't', 14.5], ['② 換小訊號模型：g_m、r_o', 'tr', 14.5], ['③ 代 AC 等效電路求 A_v', 't', 14.5], ['下一份講義：CS 加 R_S、分壓偏壓、R_i、R_o', 'tm', 13]], { x: 70, y: 115, w: 500, lh: 40, k: 'cc', p: 'r' }) + dot('pt', 'dr', 6),
    p0: {}, live: (q, p, t, j) => { const u = .5 + .5 * sin(4 * t); q.dot('pt', 52 + 5 * u, 115 + 9 + 40 * Math.min(j, 3) + 26); } },
    [['講義 4-23 的三步驟。', 'cc r1'], ['第二步換模型。', 'r2'], ['第三步代公式。', 'r3'], ['下一份講義：CS 加 R<sub>S</sub>、源極隨耦器。', 'r4'], ['三步驟每一題都一樣，考試照這個順序寫。', '']]);

  W.mount('#story', { id: 'ch4p1', title: 'CH4 PART 1', after: '#terms-pic', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18] });
})();
