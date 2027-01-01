/* ============================================================
   電子學 CH3 PART 9（投影片 3-122～3-161）—— 故事模式「會動」版（12/29 重寫）
   謎題：同一顆 MOSFET 可以當開關、做邏輯閘、還能放大，差在哪？ → 看 Q 放在 VTC 的哪一段。
   數字：Ex 3.12（開關，K_n = 6.154、9.6 mA、1.92 mW）、Ex 3.13（NOR：5 V／0.29 V／0.147 V）、Design 3.17（多級，從後面往前）。
   顏色：黃＝電壓、輸入；青＝電流；紅＝輸出、結果、限制線。
   需要：story.js、live.js、fet-live.js
   ============================================================ */
(function () {
  'use strict';
  const W = window.__LIVE, F = window.__LF; if (!W || !F) return;
  const { V, Ax, P, dot, num, g, tx, box, card, axis, fx, el, wire, flow, mix } = W;
  const { cs, iD, mos, gnd, vdd, st } = F;
  const sin = Math.sin, TAU = 2 * Math.PI;

  /* VTC（PART 8：K_n = 0.1、R_D = 20K、V_TN = 1） */
  const vo8 = x => { const o = x - 1; if (o <= 0) return 5; const s = 5 - 2 * o * o; if (s >= o) return s; const b = 1 + 4 * o; return (b - Math.sqrt(b * b - 40)) / 4; };
  const vt = { x: 70, y: 120, w: 280, h: 160, X: [0, 5], Y: [0, 5.4] }, VT = Ax(vt);
  const vtcSvg = () => axis(vt, { xl: 'v_I', yl: 'v_O', xt: [[1], [2.35, '2.35']], yt: [[5]] }) + P('cv', 'lr') + P('z1', 'fy', ' style="fill-opacity:.12"') + P('z2', 'fr', ' style="fill-opacity:.12"') + P('z3', 'fc', ' style="fill-opacity:.12"') + dot('pt', 'dy', 6.5);
  const zone = (q, a, b, n, on) => q.d(n, on ? 'M' + VT.px(a).toFixed(1) + ' ' + VT.py(5.4) + 'H' + VT.px(b).toFixed(1) + 'V' + VT.py(0) + 'H' + VT.px(a).toFixed(1) + 'Z' : 'M0 0');

  /* 反相器（開關）電路：R_D 在上、NMOS 在下 */
  const inv = (x, o) => { o = o || {}; const y = 215, xd = x + 12; return vdd(xd, 115) + el('r', xd, 115, xd, y - 40, o.rd || 'R_D', { lx: 2 }) + mos(x, y, { lab: false }) + wire('M' + xd + ' ' + (y + 40) + ' V285') + gnd(xd, 285) +
    wire('M' + xd + ' ' + (y - 36) + ' H' + (xd + 50)) + '<circle class="ln" cx="' + (xd + 50) + '" cy="' + (y - 36) + '" r="3.2" style="stroke-width:1.5"/>' + tx(xd + 58, y - 31, 'v_O', 'tr', 14, null, 'start') +
    wire('M' + (x - 34) + ' ' + y + ' H' + (x - 64)) + '<circle class="ln" cx="' + (x - 64) + '" cy="' + y + '" r="3.2" style="stroke-width:1.5"/>' + tx(x - 72, y + 5, o.vi || 'v_I', 'ty', 14, null, 'end') +
    '<g data-l="' + (o.k || 'f') + 'g">' + flow(o.k || 'f', [[xd, 117], [xd, 283]], 8, 'c', 3.6) + '</g>'; };

  /* ---- 1 謎題 ---- */
  const s1 = V('一顆電晶體，三種工作', 'THE PUZZLE', {
    svg: mos(320, 200) + g('a', box(40, 130, 150, 56, '開關', '', 'y', 16)) + g('b', box(40, 220, 150, 56, '邏輯閘', '', 'c', 16)) + g('c', box(450, 175, 150, 56, '放大器', '', 'r', 16)) + g('d', tx(320, 300, '差在哪？', 't', 16)) + dot('pt', 'dy', 6),
    p0: {}, end: 1.39, live: (q, p, t, j) => { const T = [[190, 158], [190, 248], [450, 203]][Math.min(j, 2)], u = (t % 1.4) / 1.4; q.dot('pt', mix(286, T[0], u), mix(200, T[1], u)); } },
    [['講義 3-137：MOSFET 可以當開關……', 'a'], ['……做數位邏輯閘……', 'b'], ['……還能放大小訊號。', 'c'], ['同一顆電晶體，到底差在哪？', 'd']]);

  /* ---- 2 複習 VTC ---- */
  const s2 = V('先複習：VTC', 'RECAP', {
    svg: vtcSvg() + num('io', 500, 150, 't', 15) + g('a', tx(VT.px(.5), 138, '截止', 'ty', 13) + tx(VT.px(1.75), 205, '飽和', 'tr', 13) + tx(VT.px(3.9), 258, '非飽和', 'tc', 13)),
    p0: { z: 0 }, end: 6.98, live: (q, p, t, j) => { q.d('cv', VT.ln(vo8, 0, 5, 160)); const x = 2.5 + 2.45 * sin(.9 * t), y = vo8(x); q.dot('pt', VT.px(x), VT.py(y)); st(q, 'io', 'v_I = ' + fx(x, 1) + ' → v_O = ' + fx(y, 2));
      zone(q, 0, 1, 'z1', j >= 2); zone(q, 1, 2.35, 'z2', j >= 3); zone(q, 2.35, 5, 'z3', j >= 4); } },
    [['PART 8 最後一張圖：輸入大、輸出小。', ''], ['黃點沿著曲線來回走。', ''], ['左邊截止：輸出卡在 V<sub>DD</sub>。', 'a'], ['中間飽和：斜坡。', ''], ['右邊非飽和：輸出趴在下面。答案就藏在這三段裡。', '']]);

  /* ---- 3 比喻：電燈開關 ---- */
  const s3 = V('先想一個電燈開關', 'ANALOGY', {
    svg: g('a', vdd(140, 115) + el('r', 140, 115, 140, 175, 'R_D', { lx: 2 }) + P('sw', 'li', ' style="stroke-width:2.4"') + '<circle class="di" cx="140" cy="215" r="3"/><circle class="di" cx="140" cy="255" r="3"/>' + wire('M140 175 V215 M140 255 V285') + gnd(140, 285) + tx(180, 240, 'S', 't', 14, null, 'start') + '<g data-l="sg">' + flow('s', [[140, 117], [140, 283]], 7, 'c', 3.4) + '</g>') +
      g('b', inv(440)) + g('c', tx(320, 112, '按下去 = 接通', 'tm', 13)),
    p0: { on: 0 }, k: 3, live: (q, p, t) => { q.d('sw', 'M140 255 L' + mix(170, 140, p.on).toFixed(1) + ' ' + mix(222, 215, p.on).toFixed(1)); q.op('sg', p.on); q.flow('s', 30 * t); q.flow('f', 30 * t); q.op('fg', p.on); } },
    [['左邊：機械開關 S。', 'a'], ['按下去接通：電流流過。', 'c', '', { p: { on: 1 } }], ['放開斷掉：電流停。', '', '', { p: { on: 0 } }], ['右邊：把 S 換成 MOSFET，用 v<sub>I</sub> 來「按」。', 'b'], ['電晶體開關又快又可靠。', '', '', { p: { on: 1 } }]]);

  /* ---- 4 OFF ---- */
  const s4 = V('v<sub>I</sub> 低：開關 OFF', 'CUTOFF', {
    svg: inv(200, { vi: 'v_I = 0' }) + card([['v_I &lt; V_{TN}：截止', 'ty', 14], ['i_D = 0', 'tc', 14], ['v_O = V_{DD}', 'tr', 15]], { x: 410, y: 140, w: 205, lh: 40, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.op('fg', 0); } },
    [['v<sub>I</sub> = 0，比 V<sub>TN</sub> 小。', 'cc r1'], ['截止：沒有電流。', 'r2'], ['R<sub>D</sub> 沒壓降 → v<sub>O</sub> = V<sub>DD</sub>。', 'r3'], ['沒電流就不耗電。', ''], ['輸出 High＝邏輯 1。', '']]);

  /* ---- 5 ON ---- */
  const s5 = V('v<sub>I</sub> 高：開關 ON', 'NONSATURATION', {
    svg: inv(200, { vi: 'v_I = V_{DD}' }) + card([['閘極電壓大 → 電流大', 't', 14], ['R_D 吃掉大部分電壓', 't', 14], ['v_{DS} 很小 → 非飽和', 'tc', 14], ['v_O → 0', 'tr', 15]], { x: 380, y: 125, w: 235, lh: 40, k: 'cc', p: 'r' }) + num('vo', 300, 140, 'tr', 14, 'start'),
    p0: { v: 5 }, k: 1.6, live: (q, p, t) => { q.flow('f', 40 * t); q.op('fg', 1); st(q, 'vo', 'v_O = ' + fx(p.v, 1) + ' V'); } },
    [['v<sub>I</sub> = V<sub>DD</sub>：閘極電壓大，電流大。', 'cc r1'], ['R<sub>D</sub> 吃掉大部分電壓。', 'r2', '', { p: { v: 1.5 } }], ['v<sub>DS</sub> 很小，只能在<b>非飽和區</b>。', 'r3'], ['v<sub>O</sub> 趨近 0。', 'r4', '', { p: { v: .2 } }], ['輸出 Low＝邏輯 0：輸入 1 → 輸出 0，這是<b>反相器</b>。', '']]);

  /* ---- 6 Ex 3.12 ---- */
  const a6 = { x: 60, y: 130, w: 170, h: 150, X: [0, 12], Y: [0, 1] };
  const s6 = V('Ex 3.12：0.2 V 要多大的 K<sub>n</sub>？', 'EX 3.12', {
    svg: '<rect class="card" x="40" y="125" width="200" height="165" rx="12" filter="url(#st-sh)"/>' + tx(140, 148, 'V_{DD} = 5 V、R_D = 0.5K', 'tm', 12) + tx(140, 168, 'V_{TN} = 1 V、v_I = 5 V', 'tm', 12) + P('bi', 'fc', ' style="fill-opacity:.7"') + P('bv', 'fr', ' style="fill-opacity:.7"') + tx(100, 284, 'i_D', 'tc', 12) + tx(180, 284, 'v_{DS}', 'tr', 12) +
      card([['i_D = (5 − 0.2)/0.5 = 9.60 mA', 't', 13.5], ['9.6 = K_n[2(5 − 1)(0.2) − 0.2^2]', 't', 13.5], ['K_n = 6.154 mA/V^2', 'tr', 15], ['P = 9.6 × 0.2 = 1.92 mW', 'tr', 15]], { x: 260, y: 125, w: 360, lh: 40, k: 'cc', p: 'r' }),
    p0: { i: 0, v: 0 }, k: 2, live: (q, p, t) => { const w = .95 + .05 * sin(3 * t); q.d('bi', 'M85 ' + (268 - 85 * p.i * w).toFixed(1) + 'H115V268H85Z'); q.d('bv', 'M165 ' + (268 - 85 * p.v * w).toFixed(1) + 'H195V268H165Z'); } },
    [['目標：輸出要壓到 0.2 V。', ''], ['電流從 R<sub>D</sub> 算：9.60 mA。', 'cc r1', '', { p: { i: 1 } }], ['開關 ON 在非飽和區：用非飽和的電流式。', 'r2'], ['解出 K<sub>n</sub> = 6.154 mA/V<sup>2</sup>。', 'r3'], ['電流很大，可是兩端只有 0.2 V……', '', '', { p: { v: .04 } }], ['功率才 1.92 mW。開關 ON 時也很省。', 'r4']]);

  /* ---- 7 整理 ---- */
  const s7 = V('先整理一下', 'RECAP', {
    svg: vtcSvg() + card([['OFF：截止，v_O = V_{DD}', 'ty', 14], ['ON：非飽和，v_O ≈ 0', 'tc', 14], ['中間的飽和區只是路過', 'tr', 14]], { x: 390, y: 140, w: 230, lh: 42, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t, j) => { q.d('cv', VT.ln(vo8, 0, 5, 160)); const x = ((t * .6) | 0) % 2 ? 4.8 : .3, y = vo8(x); q.dot('pt', VT.px(x), VT.py(y)); zone(q, 0, 1, 'z1', j >= 1); zone(q, 2.35, 5, 'z3', j >= 2); zone(q, 1, 2.35, 'z2', j >= 3); } },
    [['停一下，整理。黃點在兩端跳。', ''], ['OFF：截止，輸出高。', 'cc r1'], ['ON：非飽和，輸出低。', 'r2'], ['中間的飽和區，開關只是路過。', 'r3']]);

  /* ---- 8 NOR ---- */
  const nor = () => { const y = 225, x1 = 270, x2 = 410, xm = 352, top = 115, nd = 165, xo = 490;
    return vdd(xm, top) + el('r', xm, top, xm, nd, 'R_D', { lx: 2 }) + wire('M' + (x1 + 12) + ' ' + nd + ' H' + (x2 + 12) + ' M' + (x1 + 12) + ' ' + nd + ' V' + (y - 40) + ' M' + (x2 + 12) + ' ' + nd + ' V' + (y - 40)) +
      mos(x1, y, { lab: false }) + mos(x2, y, { lab: false }) + wire('M' + (x1 + 12) + ' ' + (y + 40) + ' V285 H' + (x2 + 12) + ' V' + (y + 40)) + gnd(xm, 285) +
      wire('M' + (x2 + 12) + ' ' + nd + ' H' + xo) + '<circle class="ln" cx="' + xo + '" cy="' + nd + '" r="3.2" style="stroke-width:1.5"/>' + tx(xo + 8, nd + 5, 'V_O', 'tr', 14, null, 'start') +
      wire('M' + (x1 - 34) + ' ' + y + ' H' + (x1 - 70)) + num('va', x1 - 52, y - 10, 'ty', 13.5) + wire('M' + (x2 - 34) + ' ' + y + ' H' + (x2 - 70)) + num('vb', x2 - 52, y - 10, 'ty', 13.5) +
      '<g data-l="g1">' + flow('f1', [[xm, 117], [xm, nd], [x1 + 12, nd], [x1 + 12, 283]], 8, 'c', 3.4) + '</g><g data-l="g2">' + flow('f2', [[xm, 117], [xm, nd], [x2 + 12, nd], [x2 + 12, 283]], 8, 'c', 3.4) + '</g>' + num('vo', xo + 8, nd + 32, 'tr', 15, 'start'); };
  const norLive = (q, p, t) => { q.op('g1', p.a); q.op('g2', p.b); q.flow('f1', 28 * t); q.flow('f2', 28 * t + 4); st(q, 'va', 'V_1 = ' + (p.a > .5 ? 5 : 0)); st(q, 'vb', 'V_2 = ' + (p.b > .5 ? 5 : 0)); const n = (p.a > .5) + (p.b > .5); q.txt('vo', n === 0 ? '5 V' : n === 1 ? '0.29 V' : '0.147 V'); };
  const s8 = V('兩個開關並聯', 'NOR GATE', {
    svg: nor() + card([['Ex 3.13', 'tm', 12.5], ['R_D = 20K', 't', 13], ['K_n = 0.1、V_{TN} = 0.8', 't', 12.5]], { x: 25, y: 110, w: 165, lh: 28, k: 'cc', p: 'r' }),
    p0: { a: 0, b: 0 }, k: 4, live: norLive },
    [['兩個反相器並聯，共用一顆 R<sub>D</sub>。', 'cc r1 r2 r3'], ['任何一顆 ON，輸出就被拉低。', '', '', { p: { a: 1 } }], ['換另一顆 ON，也一樣。', '', '', { p: { a: 0, b: 1 } }], ['兩個都 OFF，輸出才是 High。', '', '', { p: { a: 0, b: 0 } }]]);

  /* ---- 9 00 ---- */
  const s9 = V('00 → High', 'BOTH LOW', {
    svg: nor() + card([['兩顆都截止', 't', 14], ['I_R = 0', 'tc', 14], ['V_O = V_{DD} = 5 V', 'tr', 15]], { x: 25, y: 110, w: 165, lh: 34, k: 'cc', p: 'r' }),
    p0: { a: 0, b: 0 }, k: 4, live: norLive },
    [['兩個輸入都 0。', ''], ['兩顆都截止，沒電流。', 'cc r1 r2'], ['V<sub>O</sub> = V<sub>DD</sub>：輸出 High。', 'r3'], ['真值表第一列：00 → 1。', '']]);

  /* ---- 10 10/01 ---- */
  const s10 = V('10、01 → Low', 'ONE HIGH', {
    svg: nor() + card([['(5 − V_O)/20 =', 't', 12.5], ['0.1[2(4.2)V_O − V_O^2]', 't', 12.5], ['V_O = 0.29 V', 'tr', 15], ['I_R = 0.236 mA', 'tc', 14]], { x: 20, y: 110, w: 162, lh: 30, k: 'cc', p: 'r' }),
    p0: { a: 1, b: 0 }, k: 4, live: norLive },
    [['一個輸入 5 V：那顆 ON。', ''], ['它在非飽和區：R<sub>D</sub> 的電流＝電晶體的電流。', 'cc r1 r2'], ['Example 3.13：V<sub>O</sub> = 0.29 V。', 'r3'], ['I<sub>R</sub> = 0.236 mA。', 'r4'], ['換另一個是 High 也一樣。', '', '', { p: { a: 0, b: 1 } }]]);

  /* ---- 11 11 ---- */
  const s11 = V('11 → 更低', 'BOTH HIGH', {
    svg: nor() + card([['兩顆分擔電流', 't', 14], ['V_O = 0.147 V', 'tr', 15], ['I_R = 0.243 mA', 'tc', 13.5], ['各 0.121 mA', 'tc', 13.5]], { x: 25, y: 110, w: 165, lh: 32, k: 'cc', p: 'r' }),
    p0: { a: 1, b: 1 }, k: 4, live: norLive },
    [['兩個都 5 V：兩顆都 ON。', ''], ['兩顆分擔電流，輸出被拉得更低。', 'cc r1 r2'], ['I<sub>R</sub> = 0.243 mA，各 0.121 mA。', 'r3 r4'], ['只有 00 是 High → <b>NOR 閘</b>。', ''], ['真值表：00 → 1、01 → 0、10 → 0、11 → 0。', '']]);

  /* ---- 12 CMOS ---- */
  const s12 = V('CMOS：NMOS 配 PMOS', 'CMOS', {
    svg: vdd(332, 112) + '<g data-l="pm">' + mos(320, 150, { lab: false }).replace(/l-7 -4 v8 Z/, 'l7 -4 v8 Z') + '</g>' + tx(360, 150, 'PMOS', 'tc', 12.5, null, 'start') + wire('M332 112 V110') + mos(320, 250, { lab: false }) + tx(360, 262, 'NMOS', 'tc', 12.5, null, 'start') +
      wire('M332 190 V210 M286 150 V250 M286 200 H240') + wire('M332 290 V292') + gnd(332, 292) + wire('M332 200 H420') + '<circle class="ln" cx="420" cy="200" r="3.2" style="stroke-width:1.5"/>' + num('vo', 430, 205, 'tr', 15, 'start') + num('vi', 232, 205, 'ty', 15, 'end') +
      '<g data-l="up">' + flow('u', [[332, 112], [332, 198], [418, 198]], 6, 'c', 3.2) + '</g><g data-l="dn">' + flow('d', [[418, 202], [332, 202], [332, 290]], 6, 'c', 3.2) + '</g>' + g('a', tx(530, 260, '大多數邏輯閘這樣做', 'tm', 12.5)),
    p0: { x: 0 }, k: 4, live: (q, p, t) => { const hi = p.x > .5; st(q, 'vi', 'v_I = ' + (hi ? 1 : 0)); st(q, 'vo', 'v_O = ' + (hi ? 0 : 1)); q.op('up', 1 - p.x); q.op('dn', p.x); q.flow('u', 26 * t); q.flow('d', 26 * t); } },
    [['把 R<sub>D</sub> 換成一顆 PMOS。', ''], ['輸入 0：上面 PMOS 導通，把輸出拉到 1。', ''], ['輸入 1：下面 NMOS 導通，把輸出拉到 0。', '', '', { p: { x: 1 } }], ['NMOS、PMOS 成對出現：實際邏輯閘大多這樣做。', 'a']]);

  /* ---- 13 放大器 ---- */
  const s13 = V('放大器：Q 放在中間', 'AMPLIFIER', {
    svg: cs({ x: 170, rsi: false }) + card([['R_1、R_2、R_D', 't', 14], ['把 Q 放在飽和區', 'tr', 14], ['C_C：擋直流、讓交流過', 'ty', 13.5]], { x: 395, y: 140, w: 225, lh: 42, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('id', 30 * t + 8 * sin(3 * t)); } },
    [['放大器：R<sub>1</sub>、R<sub>2</sub>、R<sub>D</sub> 把 Q 放在飽和區。', 'cc r1 r2'], ['小訊號 v<sub>i</sub> 經耦合電容 C<sub>C</sub> 加進來。', 'r3'], ['電容擋直流、讓交流過：不會弄亂 Q。', ''], ['V<sub>DD</sub> 只要一個：分壓偏壓。', '']]);

  /* ---- 14 Q 沿負載線走 ---- */
  const oc = { x: 70, y: 120, w: 280, h: 160, X: [0, 5.6], Y: [0, .3] }, OC = Ax(oc), ll = v => (5 - v) / 20;
  const s14 = V('v<sub>i</sub> 一擺，Q 沿負載線走', 'Q MOVES', {
    svg: axis(oc, { xl: 'v_{DS}', yl: 'i_D', xt: [[3]], yt: [] }) + [1.7, 2, 2.3].map((v, i) => P('c' + i, 'li thin')).join('') + P('ld', 'lr') + dot('q', 'dy', 7) + P('sw', 'ly', ' style="stroke-width:6;opacity:.45"') +
      g('a', axis({ x: 400, y: 130, w: 210, h: 60, X: [0, 2], Y: [-1, 1] }, { xl: 't', xt: [] }) + P('wi', 'ly') + tx(610, 128, 'v_{gs}', 'ty', 12, null, 'end')) + g('b', axis({ x: 400, y: 220, w: 210, h: 70, X: [0, 2], Y: [-1, 1] }, { xl: 't', xt: [] }) + P('wo', 'lr') + tx(610, 218, 'v_{ds}（反相、變大）', 'tr', 12, null, 'end')),
    p0: { a: 0 }, k: 2, end: 3.636, live: (q, p, t) => { [1.7, 2, 2.3].forEach((v, i) => q.d('c' + i, OC.ln(x => iD(v, x, .1, 1), 0, 5.5, 120))); q.d('ld', OC.ln(ll, 0, 5)); const ph = TAU * .55 * t, vg = 2 + .3 * p.a * sin(ph), id = .1 * (vg - 1) ** 2, x = 5 - 20 * id; q.dot('q', OC.px(x), OC.py(id));
      const lo = 2 - .3 * p.a, hi = 2 + .3 * p.a, x1 = 5 - 2 * (lo - 1) ** 2, x2 = 5 - 2 * (hi - 1) ** 2; q.d('sw', 'M' + OC.px(x1).toFixed(1) + ' ' + OC.py(ll(x1)).toFixed(1) + 'L' + OC.px(x2).toFixed(1) + ' ' + OC.py(ll(x2)).toFixed(1));
      const A1 = Ax({ x: 400, y: 130, w: 210, h: 60, X: [0, 2], Y: [-1, 1] }), A2 = Ax({ x: 400, y: 220, w: 210, h: 70, X: [0, 2], Y: [-1, 1] }); q.d('wi', A1.ln(u => .3 * sin(TAU * (u - .55 * t)), 0, 2)); q.d('wo', A2.ln(u => -.95 * sin(TAU * (u - .55 * t)), 0, 2)); } },
    [['V<sub>GS</sub> 在 V<sub>GSQ</sub> 上下擺……', 'a', '', { p: { a: 1 } }], ['……Q 就沿負載線上下走。', ''], ['I<sub>D</sub> 變大時，V<sub>DS</sub> 變小：輸出<b>反相</b>。', 'b'], ['而且擺得比輸入大：<b>放大了</b>。', ''], ['Q 放中間，才擺得對稱。', '']]);

  /* ---- 15 多級 ---- */
  const s15 = V('一級不夠？接兩級', 'MULTISTAGE', {
    svg: box(70, 160, 140, 70, '第一級', '', 'y', 15) + wire('M210 195 H270') + box(270, 160, 140, 70, '第二級', '', 'r', 15) + dot('s', 'dy', 6) + P('ws', 'ly') + g('a', card([['總增益 = A_{v1} × A_{v2}', 'tr', 14], ['還能調 R_i、R_o', 't', 14]], { x: 430, y: 150, w: 190, lh: 40, k: 'cc', p: 'r' })),
    p0: {}, end: 2.39, live: (q, p, t) => { const u = (t % 2.4) / 2.4, x = 40 + 390 * u, A = x < 140 ? 4 : x < 340 ? 10 : 22; q.dot('s', x, 195); let d = ''; for (let i = 0; i <= 30; i++) { const xx = x - 30 + i * 2; d += (i ? 'L' : 'M') + xx.toFixed(1) + ' ' + (280 - A * sin(xx / 4 - 8 * t)).toFixed(1); } q.d('ws', d); } },
    [['增益跟頻寬是反比，一級顧不了全部。', ''], ['接兩級：訊號每過一級就變大一次。', ''], ['總增益＝相乘，還能調輸入、輸出阻抗。', 'a cc r1 r2'], ['前一級的輸出，就是後一級的輸入。', '']]);

  /* ---- 16 Design 3.17 ---- */
  const s16 = V('Design 3.17：從後面往前', 'DESIGN EXAMPLE 3.17', {
    svg: card([['M2（CD）：R_{S2} = 8K → V_{GS2} = 2.78 V', 't', 13.5], ['V_{G2} = V_{D1} = 1.78 V → R_{D1} = 16.1K', 't', 13.5], ['M1（CS）：R_{S1} = 3.9K、V_{GS1} = 1.83 V', 't', 13.5], ['湊並聯：R_1 = 383K、R_2 = 135K', 'tr', 14.5]], { x: 140, y: 118, w: 470, lh: 44, k: 'cc', p: 'r' }) + dot('pt', 'dr', 6) + P('ar', 'lr'),
    p0: {}, live: (q, p, t, j) => { const y = 118 + 30 + 44 * Math.min(Math.max(j - 1, 0), 3), u = .5 + .5 * sin(4 * t); q.dot('pt', 118 + 8 * u, y); q.d('ar', 'M95 ' + (148 + 132) + ' V150 m-5 9 l5 -9 l5 9'); } },
    [['CS + CD 串接，±5 V 電源。', ''], ['從 M2 開始：R<sub>S2</sub> = 8 kΩ → V<sub>GS2</sub> = 2.78 V。', 'cc r1'], ['M2 的閘極就是 M1 的汲極：V<sub>D1</sub> = 1.78 V → R<sub>D1</sub> = 16.1 kΩ。', 'r2'], ['再回 M1：R<sub>S1</sub> = 3.9 kΩ、V<sub>GS1</sub> = 1.83 V。', 'r3'], ['最後湊並聯：R<sub>1</sub> = 383 kΩ、R<sub>2</sub> = 135 kΩ。', 'r4'], ['驗算：R<sub>1</sub> ∥ R<sub>2</sub> = 383 ∥ 135 ≈ 100 kΩ ✓。', '']]);

  /* ---- 17 陷阱 ---- */
  const s17 = V('⚠ 這段最常錯的', 'COMMON MISTAKES', {
    svg: dot('pt', 'dr', 6) + card([['開關 ON 用「非飽和」的電流式', 't', 14.5], ['不是 K_n(v_{GS} − V_{TN})^2', 'tr', 13.5]], { x: 40, y: 118, w: 575, lh: 32, k: 'ka', p: 'a' }) +
      card([['NOR 的 R_D 電流 = 兩顆加起來', 't', 14], ['11 時一顆只分一半', 'tr', 13.5]], { x: 40, y: 205, w: 280, lh: 32, k: 'kb', p: 'b' }) + card([['多級 DC 設計從最後一級開始', 't', 13.5], ['V_{G2} = V_{D1}', 'tr', 13.5]], { x: 335, y: 205, w: 280, lh: 32, k: 'kc', p: 'c' }),
    p0: {}, live: (q, p, t, j) => { const P2 = [[28, 145], [28, 232], [325, 232]][Math.min(j, 2)], u = .5 + .5 * sin(4 * t); q.dot('pt', P2[0] + 6 * u, P2[1]); } },
    [['開關 ON 在非飽和區：別拿飽和的平方式。', 'ka a1 a2'], ['NOR：R<sub>D</sub> 的電流是兩顆電晶體加起來。', 'kb b1 b2'], ['多級：從最後一級往前推，前一級的汲極就是後一級的閘極。', 'kc c1 c2']]);

  /* ---- 18 收尾 ---- */
  const s18 = V('恍然大悟：看 Q 放哪一區', 'THE ANSWER', {
    svg: vtcSvg() + card([['開關、邏輯閘：兩端跳', 'tc', 14], ['放大器：待在飽和區', 'tr', 14], ['放大幾倍？CH4 小訊號', 'tm', 13.5]], { x: 390, y: 140, w: 230, lh: 42, k: 'cc', p: 'r' }),
    p0: { m: 0 }, k: 2, live: (q, p, t, j) => { q.d('cv', VT.ln(vo8, 0, 5, 160)); const x = p.m > .5 ? 1.8 + .15 * sin(4 * t) : (((t * .6) | 0) % 2 ? 4.8 : .3), y = vo8(x); q.dot('pt', VT.px(x), VT.py(y)); zone(q, 1, 2.35, 'z2', p.m > .5); zone(q, 0, 1, 'z1', p.m <= .5); zone(q, 2.35, 5, 'z3', p.m <= .5); } },
    [['謎題解開：同一顆電晶體，差在 Q 放哪一區。', ''], ['開關、邏輯閘：在兩端跳。', 'cc r1'], ['放大器：待在飽和區的斜坡上。', 'r2', '', { p: { m: 1 } }], ['放大幾倍？CH4 用小訊號模型算。', 'r3']]);

  W.mount('#story', { id: 'ch3p9', title: 'CH3 PART 9', after: '#terms-pic', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18] });
})();
