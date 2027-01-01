/* ============================================================
   電子學 CH3 PART 8（投影片 3-110～3-121＋12/15 板書）—— 故事模式「會動」版（12/29 重寫）
   謎題：老師 12/15 在曲線上點好 Q（V_GSQ = 2 V、I_DQ = 0.1 mA、V_DSQ = 3 V），V_DD = 5 V、R_1∥R_2 = 12 kΩ，電阻要多大？
   答案：湊並聯 → R_1 = 30K、R_2 = 20K；輸出迴路 → R_D = 20K。反過來畫負載線 → V_GSQ 挑曲線 → 同一個 Q。
   後面：Q_1／Q_2／Q_3 擺幅、（參考）IC 偏壓、反相器 VTC（K_n = 0.1、R_D = 20K → 轉態點 v_I ≈ 2.35 V）。
   顏色：黃＝電壓；青＝電流；紅＝負載線、結果、限制線。
   需要：story.js、live.js、fet-live.js
   ============================================================ */
(function () {
  'use strict';
  const W = window.__LIVE, F = window.__LF; if (!W || !F) return;
  const { V, Ax, P, dot, num, g, tx, box, card, axis, sweep, fx, el, wire, flow, mix } = W;
  const { cs, iD, mos, gnd, vdd, st } = F;
  const sin = Math.sin;
  const K = .1, VT = 1, VDD = 5, RD = 20;
  const ll = v => (VDD - v) / RD;

  /* 輸出特性曲線（K_n = 0.1、V_TN = 1）＋負載線 */
  const oc = { x: 70, y: 118, w: 300, h: 165, X: [0, 5.6], Y: [0, .3] }, OC = Ax(oc);
  const VG = [1.6, 2, 2.4, 2.7];
  const ocSvg = () => axis(oc, { xl: 'v_{DS}', yl: 'i_D', xt: [[3], [5]], yt: [[.1, '0.1'], [.25, '0.25']] }) + VG.map((v, i) => P('c' + i, 'li thin')) + P('cq', 'li') + P('sat', 'lr dl');
  const ocLive = (q, hi) => { VG.forEach((v, i) => q.d('c' + i, OC.ln(x => iD(v, x, K, VT), 0, 5.5, 120))); q.d('cq', hi ? OC.ln(x => iD(2, x, K, VT), 0, 5.5, 120) : 'M0 0'); q.d('sat', OC.ln(x => K * x * x, 0, 1.7)); };

  /* ---- 1 謎題 ---- */
  const s1 = V('Q 點畫好了，電阻呢？', 'THE PUZZLE', {
    svg: ocSvg() + g('a', dot('q', 'dy', 7) + tx(300, 160, 'Q', 'ty', 15)) + g('b', card([['V_{DD} = 5 V', 't', 14], ['R_1 ∥ R_2 = 12 kΩ', 't', 14]], { x: 420, y: 120, w: 195, lh: 36, k: 'k1', p: 'b' })) +
      g('c', box(420, 220, 195, 60, 'R_1、R_2、R_D = ?', '', 'r', 16)),
    p0: {}, live: (q, p, t) => { ocLive(q, 1); const u = 1 + .12 * sin(3 * t); q.dot('q', OC.px(3), OC.py(.1)); const e = q.m.q; if (e) e.setAttribute('r', (7 * u).toFixed(1)); } },
    [['老師 12/15 的題目：曲線上已經點好一個 Q。', 'a'], ['只告訴你 V<sub>DD</sub> = 5 V、R<sub>1</sub> ∥ R<sub>2</sub> = 12 kΩ。', 'b k1 b1 b2'], ['R<sub>1</sub>、R<sub>2</sub>、R<sub>D</sub> 要多大，Q 才會剛好站在這裡？', 'c'], ['先想想：從結果回推，要用哪幾條式子？', ''], ['這一題叫「設計題」：老師說期末會考。', '']]);

  /* ---- 2 複習：分析題 ---- */
  const s2 = V('先複習：分析題', 'RECAP', {
    svg: cs({ x: 170, src: false, lab: { r1: 'R_1 已知', r2: 'R_2 已知', rd: 'R_D 已知' } }) + g('a', '<path class="lr" d="M330 205 H400" style="stroke-width:2"/><path class="lr" d="M400 205 l-8 -5 v10 Z"/>' + box(420, 175, 195, 60, '求 Q', '', 'y', 17)),
    p0: {}, live: (q, p, t) => { q.flow('id', 26 * t); } },
    [['以前做的都是「分析題」：電阻給你，求 Q。', ''], ['一路往下算就好。', 'a'], ['分析題：先輸入迴路求 V<sub>GS</sub>，再輸出迴路求 V<sub>DS</sub>。', ''], ['這次反過來玩。', '']]);

  /* ---- 3 比喻：搬家 ---- */
  const s3 = V('設計題＝倒過來', 'ANALOGY', {
    svg: '<rect class="card" x="60" y="140" width="160" height="130" rx="10" filter="url(#st-sh)"/>' + tx(140, 165, '分析：有櫃子', 't', 14) + P('cab', 'li') + dot('bx', 'dy', 9) +
      g('a', '<rect class="card" x="400" y="140" width="190" height="130" rx="10" filter="url(#st-sh)"/>' + tx(495, 165, '設計：先決定擺哪', 't', 14) + dot('bx2', 'dy', 9) + P('cab2', 'lr dl')) + P('ar', 'li'),
    p0: { u: 0 }, k: 1.6, live: (q, p, t) => { q.d('cab', 'M90 260 V185 H190 V260 M90 222 H190'); const y = 214 + 4 * sin(3 * t); q.dot('bx', 140, y);
      q.dot('bx2', 495, 214 + 4 * sin(3 * t)); const w = mix(10, 100, p.u); q.d('cab2', 'M' + (495 - w / 2) + ' 260 V185 H' + (495 + w / 2) + ' V260'); q.d('ar', 'M240 205 H380'); } },
    [['像搬家：分析題是「有櫃子，看東西放哪」。', ''], ['設計題倒過來：先決定東西擺哪……', 'a'], ['……再去買剛好的櫃子（電阻）。', '', '', { p: { u: 1 } }], ['東西＝Q 點，櫃子＝電阻。', ''], ['所以設計題的答案不只一組：看你怎麼選。', '']]);

  /* ---- 4 設計流程 ---- */
  const s4 = V('設計流程', 'DESIGN FLOW', {
    svg: box(60, 130, 160, 60, '① 目標 Q', '', 'y', 16) + g('a', box(260, 130, 160, 60, '② 算電阻', '', 'r', 16) + box(260, 220, 160, 60, '② 畫負載線驗證', '', 'c', 14)) +
      g('b', card([['飽和區？', 't', 14], ['擺幅夠嗎？', 't', 14], ['功率合理？', 't', 14]], { x: 460, y: 130, w: 150, lh: 38, k: 'k1', p: 'c' })) + dot('pt', 'dy', 6),
    p0: {}, end: 1.99, live: (q, p, t) => { const u = (t % 2) / 2; q.dot('pt', 220 + 40 * u, 160 + (u > .5 ? 0 : 0)); } },
    [['講義 3-110 的流程：先設定目標 Q。', ''], ['兩種走法：從 Q 算電阻；或給電路畫負載線驗證 Q。', 'a'], ['選 Q 要看：飽和區？擺幅夠？功率合理？', 'b k1 c1 c2 c3'], ['這一題 Q 已經點好，直接走「算電阻」。', '']]);

  /* ---- 5 讀圖 ---- */
  const s5 = V('第一步：讀圖', 'READ THE Q-POINT', {
    svg: ocSvg() + dot('q', 'dy', 7) + P('pj', 'ly dl') + card([['V_{GSQ} = 2 V', 'ty', 15], ['I_{DQ} = 0.1 mA', 'tc', 15], ['V_{DSQ} = 3 V', 't', 15]], { x: 420, y: 135, w: 190, lh: 40, k: 'cc', p: 'r' }),
    p0: { u: 0 }, k: 2, live: (q, p, t) => { ocLive(q, 1); q.dot('q', OC.px(3), OC.py(.1)); const u = p.u; q.d('pj', u > 0 ? 'M' + OC.px(0) + ' ' + OC.py(.1) + ' H' + OC.px(3) + ' V' + mix(OC.py(.1), OC.py(0), u) : 'M0 0'); } },
    [['老師第一步一定是讀圖。', ''], ['Q 在 2 V 那條曲線上：V<sub>GSQ</sub> = 2 V。', 'cc r1'], ['往左讀 I<sub>DQ</sub> = 0.1 mA，往下讀 V<sub>DSQ</sub> = 3 V。', 'r2 r3', '', { p: { u: 1 } }], ['先確認飽和：V<sub>DS</sub> = 3 V &gt; V<sub>GS</sub> − V<sub>TN</sub> = 1 V ✓。', ''], ['三個數字讀好，就可以開始算。', '']]);

  /* ---- 6 兩個未知數 ---- */
  const s6 = V('兩個未知數要兩條式子', 'TWO EQUATIONS', {
    svg: cs({ x: 140, src: false }) + '<g data-l="vg">' + tx(70, 210, 'V_G = 2 V', 'ty', 14, null, 'end') + '</g>' +
      card([['① 5 × R_2/(R_1 + R_2) = 2', 'ty', 15], ['② R_1R_2/(R_1 + R_2) = 12K', 'tr', 15]], { x: 360, y: 150, w: 255, lh: 46, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('id', 24 * t); q.op('vg', .6 + .4 * sin(3 * t)); } },
    [['輸入迴路：閘極沒有電流，分壓就是 V<sub>GS</sub>（源極接地）。', ''], ['分壓給 ①，可是 R<sub>1</sub>、R<sub>2</sub> 兩個未知數……', 'cc r1'], ['所以題目多給 ②：並聯 12 kΩ。', 'r2'], ['兩條式子、兩個未知數：剛好解得出來。', ''], ['② 的分子分母，等一下會出現在 ① 裡。', '']]);

  /* ---- 7 湊並聯 ---- */
  const s7 = V('板書的關鍵：湊並聯', 'THE TRICK', {
    svg: card([['5 × [R_2R_1/(R_1 + R_2)] × 1/R_1 = 2', 't', 15.5], ['5 × 12K × 1/R_1 = 2', 't', 15.5], ['⇒ R_1 = 30K、R_2 = 20K', 'tr', 17]], { x: 80, y: 125, w: 480, lh: 52, k: 'cc', p: 'r' }) + P('hl', 'fy'),
    p0: { a: 0 }, k: 2.4, live: (q, p, t) => { const e = q.m.hl; q.d('hl', 'M' + mix(130, 128, p.a) + ' 140 h' + mix(190, 70, p.a) + ' v30 h-' + mix(190, 70, p.a) + 'Z'); if (e) { e.style.fillOpacity = (.18 + .1 * sin(3 * t)).toFixed(2); e.style.transform = 'translateY(' + (p.a * 52) + 'px)'; } } },
    [['① 上下同乘 R<sub>1</sub>：中括號就長出 ② 那一坨（黃色）。', 'cc r1'], ['整坨換成 12K，只剩 R<sub>1</sub>。', 'r2', '', { p: { a: 1 } }], ['R<sub>1</sub> = 30K，回 ② 得 R<sub>2</sub> = 20K。', 'r3'], ['驗算：30K ∥ 20K = 12K ✓；5 × 20/50 = 2 V ✓。', ''], ['這招的重點：讓 ① 裡長出 R<sub>1</sub> ∥ R<sub>2</sub>。', '']]);

  /* ---- 8 輸出迴路求 R_D ---- */
  const s8 = V('輸出迴路求 R<sub>D</sub>', 'OUTPUT LOOP', {
    svg: cs({ x: 140, src: false, lab: { r1: '30K', r2: '20K', rd: 'R_D = ?' } }) + card([['5 − 0.1 mA × R_D − 3 = 0', 't', 15], ['R_D = 20K', 'tr', 18]], { x: 360, y: 150, w: 255, lh: 46, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('id', 26 * t);  } },
    [['R<sub>D</sub> 在輸出迴路：V<sub>DD</sub> → R<sub>D</sub> → D、S → 地。青點走一圈。', ''], ['KVL：5 − 0.1 mA × R<sub>D</sub> − 3 = 0。', 'cc r1'], ['R<sub>D</sub> = 20K。電路設計完成。', 'r2'], ['驗算：R<sub>D</sub> 上掉 0.1 × 20 = 2 V，剩 3 V 給 V<sub>DS</sub> ✓。', '']]);

  /* ---- 9 整理 ---- */
  const s9 = V('先整理一下', 'RECAP', {
    svg: cs({ x: 160, src: false, lab: { r1: '30K', r2: '20K', rd: '20K' } }) + g('a', '<rect class="ly" x="100" y="105" width="90" height="200" rx="10" style="fill:none;stroke-width:2;stroke-dasharray:6 5"/>' + tx(94, 210, '輸入迴路', 'ty', 13, null, 'end')) +
      g('b', '<rect class="lc" x="222" y="105" width="110" height="200" rx="10" style="fill:none;stroke-width:2;stroke-dasharray:6 5"/>' + tx(338, 296, '輸出迴路', 'tc', 13, null, 'start')) +
      card([['輸入迴路 → R_1、R_2', 'ty', 15], ['輸出迴路 → R_D', 'tc', 15]], { x: 395, y: 150, w: 220, lh: 46, k: 'cc', p: 'r' }),
    p0: {}, live: (q, p, t) => { q.flow('id', 26 * t); } },
    [['停一下，整理。', ''], ['輸入迴路管 R<sub>1</sub>、R<sub>2</sub>。', 'a cc r1'], ['輸出迴路管 R<sub>D</sub>。', 'b r2'], ['兩個迴路各算各的，不會互相干擾。', '']]);

  /* ---- 10 反過來 ---- */
  const s10 = V('反過來：電阻給你，Q 在哪？', 'THE OTHER WAY', {
    svg: cs({ x: 140, src: false, lab: { r1: '30K', r2: '20K', rd: '20K' } }) + g('a', box(380, 170, 220, 70, '這次用「畫圖」找 Q', '', 'r', 15)),
    p0: {}, live: (q, p, t) => { q.flow('id', 26 * t); } },
    [['方法 2：把剛剛的 30K、20K、20K 當成題目。', ''], ['這次不直接算，用「畫圖」找 Q。', 'a'], ['答案如果跟剛剛一樣，就證明設計對了。', ''], ['步驟：畫負載線 → 用 V<sub>GSQ</sub> 挑曲線 → 交點就是 Q。', '']]);

  /* ---- 11 負載線截距 ---- */
  const s11 = V('畫負載線：找兩個截距', 'INTERCEPTS', {
    svg: ocSvg() + P('ld', 'lr') + dot('i1', 'dr', 6) + dot('i2', 'dr', 6) + card([['5 − I_D(20K) − V_{DS} = 0', 't', 13.5], ['V_{DS} = 0 → I_{D(INT)} = 0.25 mA', 'tr', 13], ['I_D = 0 → V_{DS(INT)} = 5 V', 'tr', 13]], { x: 400, y: 125, w: 220, lh: 44, k: 'cc', p: 'r' }),
    p0: { a: 0, b: 0 }, k: 2, live: (q, p, t) => { ocLive(q, 0); q.dot('i1', OC.px(0), p.a > .5 ? OC.py(.25) : -50); q.dot('i2', p.b > .5 ? OC.px(5) : -50, OC.py(0)); const u = p.b; q.d('ld', u > 0 ? OC.ln(ll, 0, 5 * u) : 'M0 0'); } },
    [['輸出迴路 KVL，畫在圖上是一條直線。', 'cc r1'], ['代 V<sub>DS</sub> = 0：I<sub>D(INT)</sub> = V<sub>DD</sub>/R<sub>D</sub> = 0.25 mA。', 'r2', '', { p: { a: 1 } }], ['代 I<sub>D</sub> = 0：V<sub>DS(INT)</sub> = V<sub>DD</sub> = 5 V。兩點連起來。', 'r3', '', { p: { b: 1 } }], ['截距只跟 V<sub>DD</sub>、R<sub>D</sub> 有關，跟電晶體無關。', ''], ['負載線上每一點都滿足輸出迴路的 KVL。', '']]);

  /* ---- 12 候選點 ---- */
  const cross = v => { let lo = 0, hi = 5; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; (iD(v, m, K, VT) > ll(m) ? hi = m : lo = m); } return lo; };
  const s12 = V('很多候選點', 'CANDIDATES', {
    svg: ocSvg() + P('ld', 'lr') + VG.map((v, i) => dot('k' + i, 'dc', 5)).join('') + g('a', card([['截距只由 V_{DD}、R_D 決定', 't', 14], ['還不知道 Q 是哪一個', 'tr', 14]], { x: 400, y: 150, w: 220, lh: 44, k: 'k1', p: 'c' })),
    p0: {}, end: 3.3, live: (q, p, t) => { ocLive(q, 0); q.d('ld', OC.ln(ll, 0, 5)); VG.forEach((v, i) => { const x = cross(v), on = ((t * 1.2) | 0) % 4 === i; q.dot('k' + i, OC.px(x), OC.py(ll(x))); const e = q.m['k' + i]; if (e) e.setAttribute('r', on ? 7 : 4.5); }); } },
    [['這條線跟每一條曲線都交一點（青點輪流亮）。', ''], ['都是「候選點」：截距只由外在電路 V<sub>DD</sub>、R<sub>D</sub> 決定，還不知道 Q 是哪個。', 'a k1 c1 c2'], ['V<sub>GS</sub> 越大的曲線，交點越往左上。', ''], ['曲線是電晶體的規則，負載線是電路的規則：交點兩個都滿足。', '']]);

  /* ---- 13 V_GSQ 挑曲線 ---- */
  const s13 = V('V<sub>GSQ</sub> 挑出那一條', 'PICK THE CURVE', {
    svg: ocSvg() + P('ld', 'lr') + dot('q', 'dy', 7) + card([['V_{GSQ} = 5 × 20K/(30K + 20K)', 'ty', 13], ['= 2 V', 'ty', 15], ['Q = (3 V, 0.1 mA)', 'tr', 15]], { x: 400, y: 125, w: 220, lh: 44, k: 'cc', p: 'r' }),
    p0: { h: 0 }, k: 2, live: (q, p, t) => { ocLive(q, p.h > .5); q.d('ld', OC.ln(ll, 0, 5)); q.dot('q', p.h > .5 ? OC.px(3) : -50, OC.py(.1)); const e = q.m.q; if (e) e.setAttribute('r', (7 + sin(3 * t)).toFixed(1)); } },
    [['輸入分壓：V<sub>GSQ</sub> = 5 × 20K/(30K + 20K) = 2 V。', 'cc r1 r2'], ['挑 2 V 那一條 → 交點 Q = (3 V, 0.1 mA)。跟剛剛設計的一樣！', 'r3', '', { p: { h: 1 } }], ['畫圖跟算的答案一樣：這就是方法 2。', ''], ['V<sub>GSQ</sub> 只看輸入迴路的分壓。', '']]);

  /* ---- 14 Q 放哪 ---- */
  const s14 = V('Q 放哪最好？', 'Q<sub>1</sub>、Q<sub>2</sub>、Q<sub>3</sub>', {
    svg: ocSvg() + P('ld', 'lr') + P('sw', 'ly', ' style="stroke-width:6;opacity:.45"') + dot('q', 'dy', 7) + num('qt', 515, 140, 'ty', 15) + num('qn', 515, 175, 't', 14),
    p0: { v: 1.25 }, k: 1.6, end: 5.24, live: (q, p, t) => { ocLive(q, 0); q.d('ld', OC.ln(ll, 0, 5)); const lo = 1.03, s = Math.min(p.v - lo, 5 - p.v), x = p.v + s * sin(2.4 * t); q.dot('q', OC.px(x), OC.py(ll(x))); q.d('sw', 'M' + OC.px(p.v - s).toFixed(1) + ' ' + OC.py(ll(p.v - s)).toFixed(1) + 'L' + OC.px(p.v + s).toFixed(1) + ' ' + OC.py(ll(p.v + s)).toFixed(1)); q.txt('qt', '能擺 ± ' + fx(s, 1) + ' V'); st(q, 'qn', p.v < 2 ? 'Q_1：貼轉態點' : p.v > 4 ? 'Q_3：貼 V_{DD}' : 'Q_2：中間'); } },
    [['甲班板書：同一條負載線上放三個 Q。Q<sub>1</sub> 貼轉態點，往左一擺就非飽和。', ''], ['Q<sub>3</sub> 貼 V<sub>DD</sub>，往右一擺就截止。', '', '', { p: { v: 4.6 } }], ['Q<sub>2</sub> 在中間：上下都能擺最大。這就是畫圖的好處：看得到能振多大。', '', '', { p: { v: 3 } }], ['最大擺幅：看 Q 離兩邊界限哪一邊比較近。', '', '', { p: { v: 2 } }], ['所以設計時 Q 盡量放中間。', '', '', { p: { v: 3 } }]]);

  /* ---- 15 參考：IC 偏壓 ---- */
  const s15 = V('（參考）兩種 IC 裡的偏壓', 'REFERENCE', {
    svg: g('a', mos(150, 200, { lab: false }) + vdd(162, 120) + wire('M162 120 V160') + '<circle class="ln" cx="162" cy="262" r="16" style="stroke-width:1.8"/><path class="lc" d="M162 272 V252 m-4 6 l4 -7 l4 7" style="stroke-width:2"/>' + wire('M162 240 V246 M162 278 V290') + gnd(162, 290) + tx(188, 266, 'I_Q', 'tc', 14, null, 'start') +
      '<g data-l="ag">' + flow('fa', [[162, 122], [162, 288]], 7, 'c', 3.4) + '</g>' + tx(250, 160, '源極接電流源', 't', 13.5, null, 'start') + tx(250, 182, 'I_D 被鎖住', 'tc', 13.5, null, 'start')) +
      g('b', mos(470, 205, { lab: false }) + vdd(482, 120) + wire('M482 120 V165 M436 205 V150 H482') + '<circle class="di" cx="482" cy="150" r="2.6"/>' + wire('M482 245 V290') + gnd(482, 290) + tx(530, 230, 'G 接 D', 't', 13.5, null, 'start') + tx(530, 252, '永遠飽和', 'tr', 13.5, null, 'start') + '<g data-l="bg">' + flow('fb', [[482, 122], [482, 288]], 7, 'c', 3.4) + '</g>'),
    p0: {}, live: (q, p, t) => { q.flow('fa', 24 * t); q.flow('fb', 24 * t * (.7 + .3 * sin(2 * t))); } },
    [['後面兩段老師標「參考」。左邊：源極接電流源，I<sub>D</sub> 鎖成 I<sub>Q</sub>。', 'a'], ['右邊：汲極接閘極的 NMOS，V<sub>DS</sub> = V<sub>GS</sub> 永遠飽和，當非線性電阻。', 'b'], ['考試標「參考」：知道長什麼樣子就好。', ''], ['兩種都是 IC 裡省電阻的做法。', '']]);

  /* ---- 16 VTC ---- */
  const vt = { x: 80, y: 118, w: 300, h: 165, X: [0, 5], Y: [0, 5.4] }, VTC = Ax(vt);
  const vo = x => { const o = x - VT; if (o <= 0) return VDD; const sat = VDD - 2 * o * o; if (sat >= o) return sat; const b = 1 + 4 * o; return (b - Math.sqrt(b * b - 40)) / 4; };
  const s16 = V('反相器：輸入大、輸出小', 'VTC', {
    svg: axis(vt, { xl: 'v_I', yl: 'v_O', xt: [[1], [2.35, '2.35']], yt: [[5], [1.35, '1.35']] }) + P('cv', 'lr') + dot('pt', 'dy', 6.5) + P('pj', 'ly dl') +
      g('a', tx(VTC.px(.5), 140, '截止', 'tm', 12.5) + tx(VTC.px(1.7), 200, '飽和', 'tr', 12.5) + tx(VTC.px(3.8), 262, '非飽和', 'tm', 12.5)) + num('io', 520, 150, 't', 15) + g('b', box(420, 200, 200, 64, '只有中間斜坡能放大', '', 'r', 14)),
    p0: {}, end: 6.98, live: (q, p, t) => { q.d('cv', VTC.ln(vo, 0, 5, 160)); const x = 2.5 + 2.45 * sin(.9 * t), y = vo(x); q.dot('pt', VTC.px(x), VTC.py(y)); q.d('pj', 'M' + VTC.px(x).toFixed(1) + ' ' + VTC.py(0) + ' V' + VTC.py(y).toFixed(1) + ' H' + VTC.px(0)); st(q, 'io', 'v_I = ' + fx(x, 1) + ' → v_O = ' + fx(y, 2)); } },
    [['把輸入當橫軸、輸出當縱軸：這叫電壓轉移特性。', ''], ['左邊截止（輸出高）、中間飽和（斜坡）、右邊非飽和（輸出低）。', 'a'], ['飽和跟非飽和的交界：v<sub>I</sub> ≈ 2.35 V、v<sub>O</sub> ≈ 1.35 V。', ''], ['只有中間斜坡能放大：PART 9 從這裡接反相器與放大器。', 'b'], ['斜坡越陡，放大越多：這就是增益。', ''], ['反相器、放大器，都是這張圖。', '']]);

  /* ---- 16.5 陷阱 ---- */
  const sP = V('⚠ 這段最常錯的', 'COMMON MISTAKES', {
    svg: dot('pt', 'dr', 6) + card([['V_{DS(INT)} = V_{DD}；I_{D(INT)} = V_{DD}/R_D', 't', 14.5], ['兩個截距別寫反', 'tr', 13.5]], { x: 40, y: 118, w: 575, lh: 32, k: 'ka', p: 'a' }) +
      card([['先確認 Q 在飽和區', 't', 14], ['V_{DS} ≥ V_{GS} − V_{TN}', 'tr', 13.5]], { x: 40, y: 205, w: 280, lh: 32, k: 'kb', p: 'b' }) + card([['R_1 ∥ R_2 = 12K 是一條式子', 't', 13.5], ['不是 R_1 或 R_2 = 12K', 'tr', 13.5]], { x: 335, y: 205, w: 280, lh: 32, k: 'kc', p: 'c' }),
    p0: {}, live: (q, p, t, j) => { const P2 = [[28, 145], [28, 232], [325, 232]][Math.min(j, 2)], u = .5 + .5 * sin(4 * t); q.dot('pt', P2[0] + 6 * u, P2[1]); } },
    [['負載線：V<sub>DS</sub> 軸截距是 V<sub>DD</sub>，I<sub>D</sub> 軸截距是 V<sub>DD</sub>/R<sub>D</sub>。', 'ka a1 a2'], ['設計完一定要確認 Q 在飽和區。', 'kb b1 b2'], ['並聯 12K 是拿來湊式子的，不是其中一顆電阻。', 'kc c1 c2']]);

  /* ---- 17 收尾 ---- */
  const s17 = V('恍然大悟：兩條路同一個答案', 'THE ANSWER', {
    svg: ocSvg() + P('ld', 'lr') + dot('q', 'dy', 7) + card([['Q → 電阻：', 't', 14], ['R_1 = 30K、R_2 = 20K、R_D = 20K', 'tr', 13.5], ['電阻 → 負載線 → V_{GSQ} 挑曲線 → Q', 't', 12.5], ['Q 放中間，擺幅最大', 'tm', 13]], { x: 395, y: 118, w: 225, lh: 40, k: 'cc', p: 'r' }),
    p0: {}, end: 3.14, live: (q, p, t) => { ocLive(q, 1); q.d('ld', OC.ln(ll, 0, 5)); const x = 3 + 1.6 * sin(2 * t); q.dot('q', OC.px(x), OC.py(ll(x))); } },
    [['謎題解開：湊並聯就能從 Q 算出電阻。', 'cc r1 r2'], ['反過來畫負載線，又回到同一個 Q。', 'r3'], ['下面是老師板書的完整寫法。', 'r4'], ['設計題、分析題，其實是同一組式子正著用、倒著用。', '']]);

  W.mount('#story', { id: 'ch3p8', title: 'CH3 PART 8', after: '#terms-pic', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, sP, s17] });
})();
