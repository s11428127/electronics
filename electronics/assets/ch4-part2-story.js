/* ============================================================
   電子學 CH4 PART 2（投影片 4-24～4-74＋12/22、12/23 板書）—— 故事模式「會動」版（12/29 重寫）
   謎題：Example 4.3 用 −g_m(r_o ∥ R_D) 算出 −5.70，答案卻是 −5.21，少掉的去哪了？
   答案：R_{Si} 跟 R_i = R_1 ∥ R_2 分壓（負載效應，0.913）。後半：R_S 穩 Q、吃增益，C_S 救回來（Exercise 4.5：−5.78 → −9.84）。
   顏色：黃＝電壓、輸入訊號；青＝電流；紅＝輸出、結果、限制線。
   需要：story.js、live.js、fet-live.js
   ============================================================ */
(function () {
  'use strict';
  const W = window.__LIVE, F = window.__LF; if (!W || !F) return;
  const { V, Ax, P, dot, arr, num, g, tx, box, card, axis, sweep, fx, el, wire, flow, frac, mix, clamp } = W;
  const { cs, ssm, mos, iD, sine, gnd, st } = F, chip = F.chip;
  const sin = Math.sin, PI = Math.PI, TAU = 2 * PI;
  const sc = (s, x, y, inner) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + inner + '</g>';
  /* 右邊的輸入／輸出波形：黃 v_i、紅 v_o（反相，增益 p.g） */
  const wav = (a, A, keyIn, keyOut) => g(keyIn, axis(a, { xl: 't', yl: 'v', xt: [] }) + P('vi', 'ly')) + g(keyOut, P('vo', 'lr'));
  const drawWav = (q, A, t, gi, go) => { const f = x => sin(TAU * (x - .55 * t)); q.d('vi', A.ln(x => gi * f(x), 0, A.o.X[1])); q.d('vo', A.ln(x => -go * f(x), 0, A.o.X[1])); };

  /* ---- 1 謎題 ---- */
  const a1 = { x: 365, y: 122, w: 235, h: 160, X: [0, 2], Y: [-6.6, 6.6] }, A1 = Ax(a1);
  const s1 = V('−5.70 還是 −5.21？', 'THE PUZZLE', {
    svg: g('a', cs({}) + axis(a1, { xl: 't', yl: 'v', xt: [] }) + P('vi', 'ly')) + g('b', P('vp', 'lr dl') + tx(605, 120, '公式：−5.70', 'tr', 13, null, 'end')) + g('c', P('vo', 'lr') + tx(605, 298, '課本：−5.21', 'tr', 15, null, 'end')) + g('d', tx(480, 112, '少了 9%？', 't', 16)),
    p0: {}, live: (q, p, t) => { const f = x => sin(TAU * (x - .55 * t)); q.d('vi', A1.ln(f, 0, 2)); q.d('vp', A1.ln(x => -5.7 * f(x), 0, 2)); q.d('vo', A1.ln(x => -5.21 * f(x), 0, 2)); q.flow('id', 30 * t + 8 * sin(TAU * .55 * t)); } },
    [['課本 Example 4.3：一個完整的共源極放大器。黃色是輸入。', 'a'], ['用 PART 1 的公式：A<sub>v</sub> = −g<sub>m</sub>(r<sub>o</sub> ∥ R<sub>D</sub>) = −5.70（紅虛線）。', 'b'], ['可是課本答案是 <b>−5.21</b>，輸出比較小。', 'c'], ['紅虛線和紅實線差了一截，大約 9%。', 'd'], ['少掉的那一截去哪了？先記著，等一下回來解。', '']]);

  /* ---- 2 複習 PART 1 ---- */
  const a2 = { x: 365, y: 130, w: 235, h: 150, X: [0, 2], Y: [-5, 5] }, A2 = Ax(a2);
  const s2 = V('先複習：PART 1 的電路', 'RECAP', {
    svg: g('a', cs({ div: false, rsi: false, cc: false }) + tx(110, 182, 'V_{GSQ} + v_i', 'ty', 13)) + g('b', wav(a2, A2) + num('gv', 482, 118, 'tr', 15)),
    p0: {}, live: (q, p, t) => { drawWav(q, A2, t, 1, 4.26); q.flow('id', 30 * t + 10 * sin(TAU * .55 * t)); st(q, 'gv', 'A_v = −4.26'); } },
    [['PART 1（12/22 老師又做一次）：閘極直接接 V<sub>GSQ</sub> 加上 v<sub>i</sub>。', 'a'], ['所以 V<sub>gs</sub> = v<sub>i</sub>：輸入<b>全部</b>進到閘極。', ''], ['青色電流跟著 v<sub>i</sub> 一鬆一緊，輸出是反過來、放大 4.26 倍。', 'b']]);

  /* ---- 3 三種接法 ---- */
  const tri = (x, gndAt, inAt, outAt, name, sub, k) => {
    const y = 205, T = { G: [x - 34, y], D: [x + 12, y - 40], S: [x + 12, y + 40] };
    const gp = T[gndAt], ip = T[inAt], op = T[outAt];
    return g(k, mos(x, y) + gnd(gp[0], gp[1]) + '<circle class="dy" cx="' + ip[0] + '" cy="' + ip[1] + '" r="4"/><circle class="dr" cx="' + op[0] + '" cy="' + op[1] + '" r="4"/>' +
      tx(x, 128, name, 't', 15) + tx(x, 296, sub, 'tm', 12.5) + dot(k + 'i', 'dy', 4.5) + dot(k + 'o', 'dr', 4.5));
  };
  const C3 = { a: [118, 'G', 'S', 'D'], b: [320, 'G', 'D', 'S'], c: [522, 'S', 'G', 'D'] };
  const s3 = V('三種接法', 'THREE CONFIGURATIONS', {
    svg: tri(118, 'S', 'G', 'D', '共源極 CS', 'G 進、D 出、S 接地', 'a') + tri(320, 'D', 'G', 'S', '共汲極 CD', 'G 進、S 出、D 交流接地', 'b') + tri(522, 'G', 'S', 'D', '共閘極 CG', 'S 進、D 出、G 接地', 'c'),
    p0: {}, live: (q, p, t) => { const u = sweep(t, 1.6, .5), y = 205;
      [['a', 118, 'G', 'D'], ['b', 320, 'G', 'S'], ['c', 522, 'S', 'D']].forEach(([k, x, i, o]) => { const T = { G: [x - 34, y], D: [x + 12, y - 40], S: [x + 12, y + 40] }, a = T[i], b = T[o];
        q.dot(k + 'i', mix(a[0] - 40, a[0], u), a[1]); q.dot(k + 'o', b[0] + (b[0] > x ? 1 : 1) * mix(0, 34, u), b[1]); }); } },
    [['MOSFET 三隻腳，挑一隻接地，讓輸入、輸出<b>共用</b>。黃點進、紅點出。', 'a'], ['挑 D 接地：<b>共汲極</b>，又叫源極隨耦器。', 'b'], ['挑 G 接地：<b>共閘極</b>。這一段先講 CS，另外兩個下一段。', 'c'], ['考試三種都考：先認出是哪一種接法。', '']]);

  /* ---- 4 比喻：接力傳話 ---- */
  const s4 = V('比喻：接力傳話', 'ANALOGY', {
    svg: '<circle class="card" cx="90" cy="200" r="34" filter="url(#st-sh)"/>' + tx(90, 206, '你', 't', 17) + tx(90, 258, '講話：v_s', 'ty', 13) +
      box(230, 175, 86, 50, '路上損失', '', 'y', 13) + tx(273, 246, 'R_{Si}', 'ty', 13) +
      '<circle data-l="ear" class="card" cx="520" cy="200" r="34" filter="url(#st-sh)"/>' + tx(520, 206, '他', 't', 17) + num('rin', 520, 258, 'tc', 13) +
      P('w1', 'ly') + P('w2', 'ly') + g('b', num('got', 520, 140, 'tr', 16)) + g('c', tx(320, 300, '這就是「負載效應」', 'tr', 15)),
    p0: { r: 10 }, k: 2.4, live: (q, p, t) => { const k = p.r / (1 + p.r), ph = -3.2 * t;
      let d1 = '', d2 = ''; for (let i = 0; i <= 50; i++) { const x = 126 + 100 * i / 50; d1 += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (200 - 16 * sin(x / 9 + ph)).toFixed(1); } for (let i = 0; i <= 80; i++) { const x = 322 + 160 * i / 80; d2 += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (200 - 16 * k * sin(x / 9 + ph)).toFixed(1); }
      q.d('w1', d1); q.d('w2', d2); st(q, 'rin', '耳朵 R_{in} = ' + (p.r >= 9.5 ? Math.round(p.r) : fx(p.r, 1)) + ' 倍'); st(q, 'got', '收到 ' + Math.round(100 * k) + '%'); const e = q.m.ear; if (e) e.setAttribute('r', (24 + 10 * Math.min(1, p.r / 10)).toFixed(1)); } },
    [['想像接力傳話：你講的話，路上會先損失一點。', ''], ['下一個人耳朵很好（R<sub>in</sub> 大），幾乎全收到。', 'b'], ['耳朵不好，就漏掉一大半。', '', '', { p: { r: 1 } }], ['電路裡的「漏掉」，叫<b>負載效應</b>。', 'c', '', { p: { r: .3 } }]]);

  /* ---- 5 電壓放大器模型 ---- */
  const s5 = V('電壓放大器要怎樣', 'VOLTAGE AMPLIFIER', {
    svg: el('vs', 50, 280, 50, 150, '', { c: 'y' }) + tx(28, 220, 'v_s', 'ty', 14, null, 'end') + el('r', 50, 150, 140, 150, 'R_s') + wire('M140 150 H170 M50 280 H170') + el('r', 170, 150, 170, 280, 'R_{in}', { lx: 2 }) +
      '<rect class="card" x="230" y="132" width="200" height="166" rx="10" filter="url(#st-sh)"/>' + el('vs', 330, 280, 330, 150, '', { c: 'r' }) + tx(322, 226, 'A_vv_{in}', 'tr', 12.5, null, 'end') + el('r', 330, 150, 420, 150, 'R_{out}') + wire('M420 150 H470 M330 280 H470') + el('r', 470, 150, 470, 280, 'R_L', { lx: 2 }) +
      g('a', P('b1', 'fy', ' style="fill-opacity:.55"') + P('b2', 'fr', ' style="fill-opacity:.55"') + num('k1', 560, 150, 'ty', 13) + num('k2', 560, 268, 'tr', 13)),
    p0: { a: 1, b: 1 }, k: 2.2, live: (q, p, t) => { const k1 = p.a / (1 + p.a), k2 = p.b / (1 + p.b), w = .5 + .5 * sin(3 * t);
      q.d('b1', 'M190 ' + (270 - 110 * k1 * (.85 + .15 * w)).toFixed(1) + 'H204V270H190Z'); q.d('b2', 'M490 ' + (270 - 110 * k2 * (.85 + .15 * w)).toFixed(1) + 'H504V270H490Z');
      st(q, 'k1', '進來：' + Math.round(100 * k1) + '%'); st(q, 'k2', '送出：' + Math.round(100 * k2) + '%'); } },
    [['電壓放大器模型：輸入一組分壓、輸出一組分壓。', 'a'], ['R<sub>in</sub> ≫ R<sub>s</sub>：訊號幾乎全部進來。', '', '', { p: { a: 20 } }], ['R<sub>out</sub> ≪ R<sub>L</sub>：幾乎全部送到負載。好的電壓放大器就要這兩樣。', '', '', { p: { b: 20 } }]]);

  /* ---- 6 Fig 4.14 ---- */
  const s6 = V('真的放大器長這樣', 'FIG 4.14', {
    svg: cs({}) + card([['R_1、R_2 分壓：給閘極偏壓', 't', 13.5], ['只要一個 V_{DD}', 'tm', 13]], { x: 375, y: 120, w: 240, lh: 30, k: 'ka', p: 'a' }) + card([['R_{Si}：訊號源內阻', 'ty', 13.5], ['C_C：耦合電容', 't', 13.5]], { x: 375, y: 210, w: 240, lh: 30, k: 'kb', p: 'b' }),
    p0: {}, live: (q, p, t) => { q.flow('id', 32 * t + 8 * sin(3.4 * t)); } },
    [['Fig 4.14：R<sub>1</sub>、R<sub>2</sub> 分壓給偏壓，只要一個 V<sub>DD</sub>。', 'ka a1 a2'], ['青點是汲極電流：從 V<sub>DD</sub> 經過 R<sub>D</sub>、電晶體流到地。', ''], ['訊號源有內阻 R<sub>Si</sub>，經過耦合電容 C<sub>C</sub> 進來。', 'kb b1 b2'], ['R<sub>1</sub>、R<sub>2</sub> 的分壓決定 V<sub>GSQ</sub>。', '']]);

  /* ---- 7 耦合電容 ---- */
  const a7 = { x: 70, y: 120, w: 200, h: 150, X: [0, 10], Y: [0, 10] }, A7 = Ax(a7), b7 = { x: 360, y: 122, w: 240, h: 66, X: [0, 2], Y: [-.2, 2.4] }, B7 = Ax(b7), c7 = { x: 360, y: 222, w: 240, h: 66, X: [0, 2], Y: [-1.2, 1.2] }, C7 = Ax(c7);
  const s7 = V('耦合電容：擋直流、放交流', 'COUPLING CAPACITOR', {
    svg: g('a', axis(a7, { xl: 'f', yl: '|Z_C|', xt: [], yt: [] }) + P('zc', 'lr') + dot('zd', 'dr', 5) + tx(170, 296, '|Z_C| = 1/(2πfC)', 't', 13)) + g('b', num('zt', 230, 140, 'tr', 14)) +
      g('c', axis(b7, { xl: 't', xt: [], yt: [[1.2, '直流']] }) + P('in', 'ly') + tx(600, 118, '電容前：直流 ＋ 交流', 'ty', 12, null, 'end') + axis(c7, { xl: 't', xt: [] }) + P('out', 'ly') + tx(600, 218, '電容後：只剩交流', 'ty', 12, null, 'end')),
    p0: {}, end: 3.49, live: (q, p, t) => { const f = x => Math.min(10, 2 / Math.max(.05, x)); q.d('zc', A7.ln(f, .2, 10)); const u = .2 + 9.6 * (.5 - .5 * Math.cos(.9 * t)), z = f(u); q.dot('zd', A7.px(u), A7.py(z)); st(q, 'zt', z > 6 ? '低頻：很大，像開路' : z < .5 ? '高頻：很小，像導線' : '|Z_C| = ' + fx(z * 10, 0) + ' Ω');
      const w = x => .9 * sin(TAU * (x * 2 - .5 * t)); q.d('in', B7.ln(x => 1.2 + w(x), 0, 2)); q.d('out', C7.ln(w, 0, 2)); } },
    [['電容的阻抗跟頻率有關：頻率越高，阻抗越小。', 'a'], ['直流（f = 0）時它是<b>開路</b>，擋住 v<sub>i</sub> 的直流成分。', 'b'], ['講義的數字：訊號頻率夠高時只剩約 8 Ω，跟其他電阻比可以忽略。', 'c'], ['所以交流分析時，耦合電容<b>直接畫成導線</b>。', ''], ['頻率夠高，交流才能直接穿過去。', '']]);

  /* ---- 8 交流時分壓 ---- */
  const s8 = V('交流時 R<sub>Si</sub> 跟 R<sub>1</sub> ∥ R<sub>2</sub> 分壓', 'LOADING EFFECT', {
    svg: sc(.78, 22, 30, ssm({ rsi: true })) + g('a', '<rect class="card" x="438" y="128" width="170" height="160" rx="12" filter="url(#st-sh)"/>' + P('bi', 'fy', ' style="fill-opacity:.4"') + P('bg', 'fy', ' style="fill-opacity:.9"') + tx(470, 278, 'v_i', 'ty', 13) + tx(560, 278, 'V_{gs}', 'ty', 13) + num('kk', 523, 148, 'tr', 14)),
    p0: { k: .913 }, live: (q, p, t) => { const w = .5 + .5 * sin(3.2 * t), hI = 100 * (.6 + .4 * w), hG = hI * p.k;
      q.d('bi', 'M458 ' + (262 - hI).toFixed(1) + 'H482V262H458Z'); q.d('bg', 'M548 ' + (262 - hG).toFixed(1) + 'H572V262H548Z'); st(q, 'kk', 'V_{gs} / v_i = ' + fx(p.k, 3)); q.flow('ig', 20 * t * (.6 + .4 * w)); } },
    [['交流看：V<sub>DD</sub> 接地，R<sub>1</sub>、R<sub>2</sub> 變成<b>並聯</b>。電容都變導線。', ''], ['R<sub>Si</sub> 跟 R<sub>1</sub> ∥ R<sub>2</sub> 串聯分壓，V<sub>gs</sub> 只拿到一部分。', 'a'], ['R<sub>1</sub> ∥ R<sub>2</sub> 如果太小，V<sub>gs</sub> 會被吃更多。', '', '', { p: { k: .5 } }], ['所以分壓比要算進 A<sub>v</sub> 裡。', '', '', { p: { k: .913 } }]]);

  /* ---- 9 數字 ---- */
  const s9 = V('講義的數字', 'NUMBERS', {
    svg: '<rect class="card" x="70" y="118" width="500" height="170" rx="14" filter="url(#st-sh)"/>' + P('bs', 'fy', ' style="fill-opacity:.45"') + P('br', 'fc', ' style="fill-opacity:.55"') + tx(170, 278, 'R_{Si}', 'ty', 14) + num('rl', 420, 278, 'tc', 14) +
      num('ratio', 320, 145, 'tr', 22) + tx(320, 170, '= R_{in} /(R_{Si} + R_{in})', 'tm', 12.5),
    p0: { r: 1 }, k: 2, live: (q, p, t) => { const tot = 400, ws = tot / (1 + p.r), wr = tot - ws;
      const pz = 3 * sin(3 * t); q.d('bs', 'M120 ' + (200 - pz).toFixed(1) + 'h' + ws.toFixed(1) + 'v' + (40 + 2 * pz).toFixed(1) + 'h-' + ws.toFixed(1) + 'Z'); q.d('br', 'M' + (120 + ws).toFixed(1) + ' ' + (200 - pz).toFixed(1) + 'h' + wr.toFixed(1) + 'v' + (40 + 2 * pz).toFixed(1) + 'h-' + wr.toFixed(1) + 'Z');
      st(q, 'ratio', '拿到 ' + Math.round(100 * p.r / (1 + p.r)) + '%'); st(q, 'rl', 'R_{in} = ' + (p.r >= 9.5 ? Math.round(p.r) : fx(p.r, 0)) + ' × R_{Si}'); } },
    [['一樣大：電壓對半分，只剩一半。', ''], ['R<sub>in</sub> 大十倍：九成多。', '', '', { p: { r: 10 } }], ['大一百倍：幾乎全拿到。', '', '', { p: { r: 100 } }], ['所以要 <b>R<sub>in</sub> ≫ R<sub>Si</sub></b>。', '']]);

  /* ---- 10 整理 ---- */
  const s10 = V('先整理一下', 'RECAP', {
    svg: g('a', box(60, 120, 160, 150, '', '', 'y') + tx(140, 160, 'A_v', 'ty', 22) + tx(140, 200, '放大幾倍', 't', 14) + tx(140, 228, '要含分壓那一段', 'tm', 12)) +
      g('b', box(240, 120, 160, 150, '', '', 'c') + tx(320, 160, 'R_i', 'tc', 22) + tx(320, 200, '會不會被吃', 't', 14) + tx(320, 228, '負載效應', 'tm', 12)) +
      g('c', box(420, 120, 160, 150, '', '', 'r') + tx(500, 160, 'R_o', 'tr', 22) + tx(500, 200, '推不推得動', 't', 14) + tx(500, 228, '下一級', 'tm', 12)) + dot('pt', 'dy', 6),
    p0: {}, end: 1.59, live: (q, p, t, j) => { const xs = [140, 320, 500], i = Math.min(j, 2), u = (t % 1.6) / 1.6; q.dot('pt', xs[i] - 60 + 120 * u, 282); } },
    [['停一下。考試三樣一起問：A<sub>v</sub>。', 'a'], ['R<sub>i</sub>：決定負載效應。', 'b'], ['R<sub>o</sub>：決定能不能推動下一級。', 'c']]);

  /* ---- 11 A_v ---- */
  const s11 = V('A<sub>v</sub>：兩段相乘', 'FIND A<sub>v</sub>', {
    svg: sc(.78, 22, 30, ssm({ rsi: true })) + card([['V_{gs} = R_i/(R_{Si} + R_i)·v_i', 't', 13.5], ['V_o = −g_mV_{gs}(r_o∥R_D)', 't', 13.5], ['A_v = 分壓比 × (−g_m(r_o∥R_D))', 'tr', 13]], { x: 412, y: 125, w: 205, lh: 50, k: 'cc', p: 'r' }),
    p0: {}, end: 3.93, live: (q, p, t) => { q.flow('ig', 26 * sin(1.6 * t) * 3); } },
    [['Fig 4.15：小訊號等效電路。受控源的青點跟著 V<sub>gs</sub> 來回流。', ''], ['先算 V<sub>gs</sub>：v<sub>i</sub> 經過分壓才到閘極。', 'cc r1'], ['輸出：受控源電流流過 r<sub>o</sub> ∥ R<sub>D</sub>。', 'r2'], ['兩段相乘，就是 12/23 板書第 (1) 題的寫法。', 'r3']]);

  /* ---- 12 R_i ---- */
  const s12 = V('R<sub>i</sub>：接測試源', 'FIND R<sub>i</sub>', {
    svg: sc(.78, 22, 30, ssm({ src: 'vx' }) + '<g data-l="ixg">' + flow('ix', [[40, 132], [135, 132], [135, 278], [40, 278]], 10, 'c', 3.6) + '</g>') +
      card([['閘極不吃電流', 't', 14], ['i_x 只流進 R_1∥R_2', 't', 14], ['R_i = v_x/i_x = R_1∥R_2', 'tr', 15]], { x: 412, y: 140, w: 205, lh: 42, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('ix', 30 * t); q.op('igg', 0); } },
    [['輸入端接一個測試電壓 v<sub>x</sub>，看流進多少 i<sub>x</sub>。', ''], ['青點只走 R<sub>1</sub> ∥ R<sub>2</sub>：閘極那邊是開路。', 'cc r1 r2'], ['所以 <b>R<sub>i</sub> = R<sub>1</sub> ∥ R<sub>2</sub></b>。', 'r3'], ['作業要寫出這一行：R<sub>i</sub> = v<sub>x</sub>/i<sub>x</sub> = i<sub>x</sub>(R<sub>1</sub> ∥ R<sub>2</sub>)/i<sub>x</sub>。', ''], ['R<sub>i</sub> 跟 R<sub>Si</sub> 的分壓，就是剛剛漏掉的那一截。', '']]);

  /* ---- 13 R_o ---- */
  const s13 = V('R<sub>o</sub>：輸入歸零', 'FIND R<sub>o</sub>', {
    svg: sc(.78, 22, 30, ssm({ src: 'short', out: 'vx', gm0: true }) + '<g data-l="rxg">' + flow('rx', [[510, 132], [435, 132], [435, 278], [510, 278]], 8, 'c', 3.6) + flow('rx2', [[435, 132], [370, 132], [370, 278], [435, 278]], 6, 'c', 3.6) + '</g>') + card([['① v_i 短路', 't', 14], ['② V_{gs} = 0', 't', 14], ['③ g_mV_{gs} = 0（打 ✗）', 't', 14], ['R_o = r_o ∥ R_D', 'tr', 16]], { x: 466, y: 128, w: 154, lh: 38, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.op('igg', 0); q.flow('rx', 30 * t); q.flow('rx2', 24 * t); } },
    [['輸入短路：v<sub>i</sub> = 0。', 'cc r1'], ['閘極沒電壓，<b>V<sub>gs</sub> = 0</b>。', 'r2'], ['受控源跟著變 0，等於開路：打一個紅色 ✗。', 'r3'], ['輸出端接 V<sub>x</sub>：只看到 r<sub>o</sub> ∥ R<sub>D</sub>。', 'r4'], ['所以有 R<sub>Si</sub> 也不影響 R<sub>o</sub>。', '']]);

  /* ---- 14 解謎 ---- */
  const a14 = { x: 70, y: 125, w: 250, h: 160, X: [0, 2], Y: [-6.6, 6.6] }, A14 = Ax(a14);
  const s14 = V('恍然大悟：9% 被 R<sub>Si</sub> 吃掉', 'SOLVED', {
    svg: axis(a14, { xl: 't', yl: 'v', xt: [] }) + P('vi', 'ly') + P('vp', 'lr dl') + P('vo', 'lr') +
      card([['R_i = 140 ∥ 60 = 42 kΩ', 't', 14.5], ['42/(42 + 4) = 0.913', 'ty', 14.5], ['−5.70 × 0.913 = −5.21', 'tr', 15.5], ['R_o = r_o ∥ R_D = 9.66 kΩ', 't', 14]], { x: 350, y: 122, w: 265, lh: 40, k: 'cc', p: 'r' }),
    p0: { g: 5.7 }, k: 1.8, live: (q, p, t) => { const f = x => sin(TAU * (x - .55 * t)); q.d('vi', A14.ln(f, 0, 2)); q.d('vp', A14.ln(x => -5.7 * f(x), 0, 2)); q.d('vo', A14.ln(x => -p.g * f(x), 0, 2)); } },
    [['回到謎題：先算 R<sub>i</sub>。', 'cc r1'], ['分壓比 0.913：閘極只拿到 91% 的訊號。', 'r2'], ['乘上去，紅線縮到 <b>−5.21</b>。少掉的 9% 被 R<sub>Si</sub> 吃掉了。', 'r3', '', { p: { g: 5.21 } }], ['順便：R<sub>o</sub> = 9.66 kΩ。', 'r4']]);

  /* ---- 15 Q 點放中間 ---- */
  const a15 = { x: 75, y: 118, w: 330, h: 165, X: [0, 12.5], Y: [0, 4.8] }, A15 = Ax(a15);
  const ll = v => (12 - v) / 2.5;
  const s15 = V('Q 點放哪最好', 'Q-POINT', {
    svg: axis(a15, { xl: 'v_{DS}', yl: 'i_D', xt: [[2], [7], [12]], yt: [[2], [4]] }) + P('c1', 'li thin') + P('c2', 'li thin') + P('c3', 'li thin') + P('sat', 'lr dl') + P('ld', 'lr') +
      g('a', P('sw', 'ly', ' style="stroke-width:6;opacity:.5"') + dot('q', 'dy', 7) + num('qt', 520, 140, 'ty', 15)) + card([['V_{DSt} = 2 V（轉態點）', 't', 13.5], ['V_{DSQ} = (2 + 12)/2 = 7 V', 'tr', 14], ['R_D = (12 − 7)/2 = 2.5 kΩ', 't', 13.5]], { x: 425, y: 160, w: 190, lh: 38, k: 'cc', p: 'r' }),
    p0: { v: 3.5 }, k: 1.6, end: 5.24, live: (q, p, t) => { [1.8, 2.414, 2.9].forEach((v, i) => q.d('c' + (i + 1), A15.ln(x => F.iD(v, x, 1, 1, 0), 0, 12.3, 130))); q.d('sat', A15.ln(x => x * x, 0, 2.15)); q.d('ld', A15.ln(ll, 0, 12));
      const s = Math.min(p.v - 2, 12 - p.v), w = s * Math.sin(2.4 * t), x = p.v + w; q.dot('q', A15.px(x), A15.py(ll(x))); q.d('sw', 'M' + A15.px(p.v - s).toFixed(1) + ' ' + A15.py(ll(p.v - s)).toFixed(1) + 'L' + A15.px(p.v + s).toFixed(1) + ' ' + A15.py(ll(p.v + s)).toFixed(1)); st(q, 'qt', '能擺 ± ' + fx(s, 1) + ' V'); } },
    [['Design 4.4：直流負載線（紅）跟飽和區的邊界（紅虛線）。', 'a'], ['Q 太靠左：往左一擺就掉進非飽和區，擺幅很小。', '', '', { p: { v: 3 } }], ['Q 放在 2 V 到 12 V 的<b>中間</b>：上下擺得一樣多。', 'cc r1 r2', '', { p: { v: 7 } }], ['Q 太靠右：往右一擺就碰到 12 V，進截止區。', '', '', { p: { v: 10.5 } }], ['所以 V<sub>DSQ</sub> = 7 V，R<sub>D</sub> = 2.5 kΩ。', 'r3', '', { p: { v: 7 } }]]);

  /* ---- 16 比喻：自動煞車（R_S 穩定 Q） ---- */
  const idRS = (K, RS) => { let lo = 0, hi = 5; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, v = 1.75 - m * RS; (K * Math.max(0, v - .8) ** 2 > m ? lo = m : hi = m); } return lo; };
  const s16 = V('比喻：自動煞車', 'ANALOGY', {
    svg: card([['溫度 ↑、K_n ↑', 't', 14]], { x: 60, y: 118, w: 170, lh: 34, k: 'a', p: 'x' }) + num('kn', 145, 180, 'ty', 15) +
      g('b', '<rect class="card" x="270" y="118" width="150" height="172" rx="12" filter="url(#st-sh)"/>' + tx(345, 140, '沒有 R_S', 't', 13.5) + P('b0', 'fc', ' style="fill-opacity:.8"') + num('n0', 345, 282, 'tc', 13)) +
      g('c', '<rect class="card" x="445" y="118" width="150" height="172" rx="12" filter="url(#st-sh)"/>' + tx(520, 140, '有 R_S = 0.5 k', 't', 13.5) + P('b1', 'fc', ' style="fill-opacity:.8"') + num('n1', 520, 282, 'tc', 13)) +
      g('d', tx(145, 230, 'I_D↑ → V_S↑', 'tr', 13) + tx(145, 252, '→ V_{GS}↓ → I_D↓', 'tr', 13)),
    p0: { K: 1 }, k: 1.6, live: (q, p, t) => { const a = idRS(p.K, 0), b = idRS(p.K, .5), H = v => 110 * v / 1.5 * (1 + .03 * sin(4 * t));
      q.d('b0', 'M325 ' + (268 - H(a)).toFixed(1) + 'H365V268H325Z'); q.d('b1', 'M500 ' + (268 - H(b)).toFixed(1) + 'H540V268H500Z'); st(q, 'n0', 'I_D = ' + fx(a, 2) + ' mA'); st(q, 'n1', 'I_D = ' + fx(b, 2) + ' mA'); st(q, 'kn', 'K_n = ' + fx(p.K, 2)); } },
    [['想像一台自己會煞車的車：跑越快，煞越大力。', 'a x1'], ['沒有 R<sub>S</sub>：溫度一高（K<sub>n</sub> 變大），電流跟著衝上去。', 'b', '', { p: { K: 1.5 } }], ['有 R<sub>S</sub>：電流一變大，V<sub>S</sub> 就變大，V<sub>GS</sub> 被壓小，電流<b>自己拉回來</b>。', 'c d'], ['R<sub>S</sub> 就是這個煞車：<b>穩定直流工作點、防止熱跑脫</b>。數字用 Exercise 4.5。', '', '', { p: { K: 1 } }]]);

  /* ---- 17 R_S 也煞到訊號 ---- */
  const s17 = V('但 R<sub>S</sub> 也煞到訊號', 'GAIN DROPS', {
    svg: sc(.78, 22, 30, ssm({ rs: true, ro: false })) + g('a', '<rect class="card" x="438" y="122" width="175" height="120" rx="12" filter="url(#st-sh)"/>' + P('bg', 'fy', ' style="fill-opacity:.9"') + P('bs', 'fc', ' style="fill-opacity:.7"') + tx(468, 236, 'V_{gs}', 'ty', 12) + tx(468, 136, 'V_i', 'ty', 12) + tx(560, 236, 'V_S', 'tc', 12) + num('gr', 560, 170, 'tm', 12)) +
      g('b', box(438, 252, 175, 46, 'A_v = −g_mR_D/(1 + g_mR_S)', '', 'r', 12.5)),
    p0: { a: .703 }, k: 1.8, live: (q, p, t) => { const w = .75 + .25 * sin(3 * t), tot = 92 * w, hg = tot / (1 + p.a), hs = tot - hg;
      q.d('bg', 'M458 ' + (226 - hg).toFixed(1) + 'H478V226H458Z'); q.d('bs', 'M458 ' + (226 - hg - hs).toFixed(1) + 'H478V' + (226 - hg).toFixed(1) + 'H458Z'); st(q, 'gr', 'g_mR_S = ' + fx(p.a, 2)); q.flow('ig', 22 * t * w); } },
    [['交流時 R<sub>S</sub> 還在：輸入要分給 V<sub>gs</sub> 和 V<sub>S</sub>。', 'a'], ['V<sub>i</sub> = V<sub>gs</sub> + g<sub>m</sub>V<sub>gs</sub>R<sub>S</sub> = V<sub>gs</sub>(1 + g<sub>m</sub>R<sub>S</sub>)：真正控制電流的 V<sub>gs</sub> 變小了。', ''], ['R<sub>S</sub> 越大，V<sub>gs</sub> 分到越少。', '', '', { p: { a: 2 } }], ['所以 A<sub>v</sub> 要再除以大於 1 的 (1 + g<sub>m</sub>R<sub>S</sub>)：<b>變小</b>。', 'b', '', { p: { a: .703 } }], ['g<sub>m</sub>R<sub>S</sub> ≫ 1 時，A<sub>v</sub> ≈ −R<sub>D</sub>/R<sub>S</sub>：只看電阻比。', '', '', { p: { a: 2 } }]]);

  /* ---- 18 並一顆 C_S ---- */
  const a18 = { x: 390, y: 140, w: 220, h: 140, X: [0, 2], Y: [-10.5, 10.5] }, A18 = Ax(a18);
  const s18 = V('並一顆 C<sub>S</sub>', 'BYPASS CAPACITOR', {
    svg: cs({ rs: true, cs: true, rsi: false, lab: { cc: 'C_i' } }) + g('a', axis(a18, { xl: 't', xt: [], yt: [[5.78, '5.78'], [9.84, '9.84']] }) + P('vo', 'lr') + num('gv', 500, 128, 'tr', 15)) +
      g('b', '<g data-l="acg">' + flow('ac', [[252, 250], [288, 251], [288, 286], [252, 288]], 6, 'y', 3.2) + '</g>'),
    p0: { c: 0 }, k: 1.6, live: (q, p, t) => { const a = mix(5.78, 9.84, p.c); q.d('vo', A18.ln(x => -a * sin(TAU * (x - .55 * t)), 0, 2)); st(q, 'gv', 'A_v = −' + fx(a, 2)); q.flow('id', 30 * t); q.flow('ac', 36 * t); q.op('acg', p.c); } },
    [['Exercise 4.5：只有 R<sub>S</sub>，增益只有 −5.78。', 'a'], ['C<sub>S</sub> 並在 R<sub>S</sub> 旁邊：<b>直流開路</b>，R<sub>S</sub> 照樣煞車。', 'b'], ['<b>交流短路</b>：訊號從 C<sub>S</sub> 抄近路，S 等於接地。', '', '', { p: { c: 1 } }], ['增益回到 −g<sub>m</sub>R<sub>D</sub> = <b>−9.84</b>。直流穩、交流大，兩個都要到。', ''], ['C<sub>S</sub> 只動交流，不改 Q 點。', '']]);

  /* ---- 19 陷阱 ---- */
  const s19 = V('⚠ 作業最常錯的三個地方', 'COMMON MISTAKES', {
    svg: card([['r_o（小寫）＝輸出電阻', 'tc', 15], ['V_o（大寫）＝輸出電壓', 'ty', 15]], { x: 40, y: 118, w: 270, lh: 36, k: 'ka', p: 'a' }) +
      card([['−5.78 vs −9.84：比「大小」', 't', 14.5], ['|−5.78| 較小 → 無 C_S 增益較小', 'tr', 14]], { x: 330, y: 118, w: 285, lh: 36, k: 'kb', p: 'b' }) +
      card([['有 R_S 求 R_o：要先證明 V_{gs} = 0', 't', 14.5], ['V_{gs}(1 + g_mR_S) = 0 ⇒ V_{gs} = 0 ⇒ R_o = R_D', 'tr', 14]], { x: 40, y: 222, w: 575, lh: 34, k: 'kc', p: 'c' }) + dot('pt', 'dr', 6),
    p0: {}, live: (q, p, t, j) => { const P2 = [[30, 150], [320, 150], [30, 255]][Math.min(j, 2)], u = .5 + .5 * sin(4 * t); q.dot('pt', P2[0] + 6 * u, P2[1]); } },
    [['小寫 r<sub>o</sub> 是電阻，大寫 V<sub>o</sub> 是電壓，寫錯會被扣。', 'ka a1 a2'], ['比增益是比<b>大小</b>：負號只代表反相。', 'kb b1 b2'], ['有 R<sub>S</sub> 時 R<sub>o</sub> 還是 R<sub>D</sub>，但要寫出 V<sub>gs</sub> = 0 的那段 KCL。', 'kc c1 c2']]);

  /* ---- 20 收尾 ---- */
  const a20 = { x: 70, y: 125, w: 220, h: 140, X: [0, 2], Y: [-10.5, 10.5] }, A20 = Ax(a20);
  const s20 = V('Exercise 4.5 的數字', 'WRAP-UP', {
    svg: axis(a20, { xl: 't', xt: [] }) + P('vi', 'ly') + P('vo', 'lr') + card([['怎麼提升增益？（老師說必考）', 't', 14], ['只有 R_S：A_v = −5.78', 't', 15], ['加 C_S：A_v = −g_mR_D = −9.84', 'tr', 15], ['下一段：CD、CG 兩種接法', 'tm', 13]], { x: 320, y: 120, w: 295, lh: 36, k: 'cc', p: 'r' }),
    p0: { a: 5.78 }, k: 1.4, live: (q, p, t) => { const f = x => sin(TAU * (x - .55 * t)); q.d('vi', A20.ln(f, 0, 2)); q.d('vo', A20.ln(x => -p.a * f(x), 0, 2)); } },
    [['老師說必考：怎麼提升增益？', 'cc r1'], ['只有 R<sub>S</sub>：−5.78。', 'r2'], ['加 C<sub>S</sub>：回到 <b>−9.84</b>。', 'r3', '', { p: { a: 9.84 } }], ['下一段換別的接法。', 'r4']]);

  W.mount('#story', { id: 'ch4p2', title: 'CH4 PART 2', after: '#terms-pic', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20] });
})();
