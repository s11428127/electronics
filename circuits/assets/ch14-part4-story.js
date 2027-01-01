/* 電路學 CH14 PART 4 故事（14.7 被動濾波器、14.8 主動濾波器）—— 會動版（做法見 .claude/skills/live-story）
   謎題（課本 Example 14.11）：只用 150 Ω、一個 L、一個 C，把 200 Hz 挖掉，頻寬 100 Hz。
   答案：串聯 RLC，輸出拿 LC 兩端；L = R/B = 0.2387 H，C = 1/(ω₀²L) = 2.653 μF
   顏色：黃＝進去的電壓、紅＝出來的電壓（結果）、青＝濾波器本身（H 曲線）與電流 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W) return;
  const { V, Ax, P, dot, arr, num, fx, g, tx, box, card, el, wire, flow, axis, sweep, mix, clamp, run, go } = W;
  const cos = Math.cos, sin = Math.sin, PI = Math.PI, sq = Math.sqrt, pw = x => Math.pow(10, x);
  const lo = u => 1 / sq(1 + u * u), hi = u => u / sq(1 + u * u), bp = Q => u => 1 / sq(1 + Q * Q * Math.pow(u - 1 / u, 2)), br = Q => u => { const x = Math.abs(Q * (u - 1 / u)); return x / sq(1 + x * x); };
  const L = f => x => f(pw(x)), rect = (x, y, w, h) => 'M' + x.toFixed(1) + ' ' + y + 'h' + w + 'v' + (-Math.max(.5, h)).toFixed(1) + 'h' + (-w) + 'z';
  const loop = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];

  /* 右邊固定版面：上面 H 曲線、下面進去（黃）／出來（紅）的波，頻率來回掃 */
  const hA = (Y) => ({ x: 385, y: 118, w: 205, h: 66, X: [-1.5, 1.5], Y: [0, Y || 1.15] });
  const right = (Y, yl) => axis(hA(Y), { left: 1, xl: ' ', yl: yl || '|H|' }) + P('h', 'lc') + dot('hd', 'dr', 5.5) + '<path class="ln2" d="M385 245 H590"/>' + P('wi', 'ly', ' style="stroke-width:2"') + P('wo', 'lr') + num('sp', 592, 116, 't', 13.5) + tx(425, 303, '黃：進去', 'ty', 13.5) + tx(530, 303, '紅：出來', 'tr', 13.5);
  const goR = (q, H, lg, t, o) => { o = o || {}; const A = Ax(hA(o.Y)), u = pw(lg), m = H(u), per = mix(1.2, 8, (lg + 1.3) / 2.6), amp = o.amp || 34, w = (x, a, s) => 245 - s * a * amp * sin(x * per * 2 * PI - t * 3.2 + (s ? 0 : 0)); q.d('h', A.ln(L(H), -1.5, 1.5, 160)); q.dot('hd', A.px(lg), A.py(m)); let a = '', b = ''; for (let i = 0; i <= 130; i++) { const x = i / 130, X = (385 + 205 * x).toFixed(1), c = i ? 'L' : 'M'; a += c + X + ' ' + w(x, o.in || 1, 1).toFixed(1); b += c + X + ' ' + w(x, m * (o.in || 1), o.inv ? -1 : 1).toFixed(1); } q.d('wi', a); q.d('wo', b); q.txt('sp', lg < -.35 ? '低頻' : lg > .35 ? '高頻' : (o.mid || '中間')); return u; };
  const swp = t => 1.25 * sin(t * .8 - 1.4), LOW = t => -1.15 + .12 * sin(t * 2), HIG = t => 1.15 + .12 * sin(t * 2), MID = t => .05 * sin(t * 2);
  const out = (x, y1, y2) => '<path class="lr" style="stroke-width:1.6" d="M' + (x + 4) + ' ' + y1 + ' h8 V' + y2 + ' h-8"/>' + tx(x + 20, (y1 + y2) / 2 + 5, 'V_o', 'tr', 15, null, 'start');
  const inn = (x, y) => el('vs', x, y, x, y + 115, '') + tx(x - 22, y + 62, 'V_i', 'ty', 15, null, 'end');

  /* 1 */
  const a1 = { x: 60, y: 125, w: 330, h: 145, X: [0, 420], Y: [0, 1.15] }, A1 = Ax(a1), FS = [50, 100, 150, 250, 300, 350, 400], HT = [.75, .9, .6, .8, .55, .7, .45], sp = (t, i) => HT[i] * (.92 + .08 * sin(t * (2 + i * .4) + i));
  const spec = (q, A, t, H) => { let d = ''; FS.forEach((f, i) => { const h = sp(t, i) * H(f) * A.o.h / 1.15; d += rect(A.px(f) - 7, A.py(0), 14, h); }); q.d('b', d); q.d('n', rect(A.px(200) - 7, A.py(0), 14, (.98 + .06 * sin(t * 9)) * H(200) * A.o.h / 1.15)); };
  const s1 = V('把 200 Hz 挖掉', 'THE PUZZLE', {
    svg: g('a', axis(a1, { xt: [[100], [200], [300], [400]], xl: 'Hz' }) + P('b', 'fy', ' style="fill-opacity:.7"') + P('n', 'fr', ' style="fill-opacity:.85"') + tx(465, 150, '黃：都要留', 'ty', 15, null, 'start')) + tx(465, 178, '紅：200 Hz 雜訊', 'tr', 15, 'b', 'start') + g('c', box(465, 205, 48, 40, '150 Ω', null, '', 13) + box(523, 205, 40, 40, 'L = ?', null, 'c', 13) + box(573, 205, 40, 40, 'C = ?', null, 'c', 13) + tx(540, 275, '頻寬 100 Hz', 't', 14.5)),
    p0: {}, live: (q, p, t) => spec(q, A1, t, () => 1) },
    [['一段訊號裡，各種頻率都想要留下來……', 'a'], ['除了 <b>200 Hz</b> 這根討厭的雜訊。', 'b'], ['只准用一顆 150 Ω、一個 L、一個 C。L、C 選多少？（Ex 14.11）', 'c']]);

  /* 2 */
  const rlc = (x, y, o) => el('vs', x, y, x, y + 115, '') + el('r', x, y, x + 80, y, 'R') + el('l', x + 80, y, x + 165, y, 'L') + el('c', x + 165, y, x + 240, y, 'C') + wire('M' + (x + 240) + ' ' + y + ' V' + (y + 115) + ' H' + x) + '<g data-l="fg">' + flow('i', loop(x, y, 240, 115), 20, 'c', 3.8) + '</g>';
  const a2 = { x: 385, y: 130, w: 210, h: 120, X: [-1.2, 1.2], Y: [0, 1.15] }, A2 = Ax(a2);
  const s2 = V('先複習：串聯共振', 'RECAP: RESONANCE', {
    svg: g('a', rlc(60, 160) + axis(a2, { left: 1, xl: 'ω', yl: '電流' }) + P('c', 'lc') + dot('d', 'dr', 6)) + g('b', '<path class="lr" data-l="sh" style="stroke-width:6" d="M140 160 H300"/>' + tx(220, 215, 'LC 像一條短路線', 'tr', 15)) + tx(490, 288, '寬度 B = R/L', 't', 16, 'c'),
    p0: { s: 0 }, end: 6.98, live: (q, p, t) => { const x = mix(1.1 * sin(t * .9), .04 * sin(t * 2), p.s), m = bp(1.6)(pw(x)); q.d('c', A2.ln(L(bp(1.6)), -1.2, 1.2)); q.dot('d', A2.px(x), A2.py(m)); q.flow('i', 26 * m * sin(t * 4)); q.op('sh', m * m * .75); } },
    [['PART 3：串聯 RLC 在 ω₀ 共振，電流最大。', 'a'], ['共振時，LC 串聯看起來像一條<b>短路線</b>。', 'b', '', { p: { s: 1 } }], ['頻寬 B = R/L。這兩件事等一下會用來解謎。', 'c', '', { p: { s: 0 } }]]);

  /* 3 篩子 */
  const NB = 10, NS = 12;
  const s3 = V('濾波器：頻率的篩子', 'A SIEVE FOR FREQUENCIES', {
    svg: g('a', Array.from({ length: NB }, (_, i) => dot('g' + i, 'di', 13)).join('') + Array.from({ length: NS }, (_, i) => dot('s' + i, 'dy', 5)).join('') + '<path class="lc" style="stroke-width:6;stroke-dasharray:22 14" d="M130 212 H430"/>' + tx(500, 217, '濾波器', 'tc', 16)) + tx(500, 280, '通帶：漏下去', 'ty', 16, 'b') + tx(500, 160, '截止帶：擋住', 't', 16, 'c'),
    p0: {}, end: 5, live: (q, p, t) => { for (let i = 0; i < NS; i++) { const u = (t * .32 + i / NS) % 1, k = Math.floor(t * .32 + i / NS); q.dot('s' + i, 150 + ((i * 97 + k * 53) % 265), 112 + 185 * u); q.op('s' + i, u > .9 ? (1 - u) * 10 : 1); } for (let i = 0; i < NB; i++) { const u = (t * .2 + i / NB) % 1, k = Math.floor(t * .2 + i / NB), y = Math.min(195, 112 + 260 * u); q.dot('g' + i, 155 + ((i * 131 + k * 71) % 255), y); q.op('g' + i, .75 * (u > .75 ? (1 - u) * 4 : 1)); } } },
    [['<b>濾波器</b>就像篩子：把各種頻率倒進去……', 'a'], ['想要的頻率漏下去（<b>通帶</b>）……', 'b'], ['不要的被擋住或削弱（<b>截止帶</b>）。收音機、電話、音響都靠它。', 'c']]);

  /* 四種小圖 */
  const M4 = [0, 1, 2, 3].map(i => ({ x: 40 + i * 150, y: 125, w: 108, h: 80, X: [-1.5, 1.5], Y: [0, 1.15] })), A4 = M4.map(Ax), H4 = [lo, hi, bp(1.5), br(1.5)];
  const four = (rows, y, more) => [0, 1, 2, 3].map(i => g('c' + i, axis(M4[i], { left: 1, xl: ' ' }) + (more ? P('f' + i, 'lc') + dot('f' + i + 'd', 'dr', 5.5) : run('f' + i, 'c')) + rows[i].map((s, j) => tx(94 + i * 150, y + j * 25, s, j ? 'tm' : 't', j ? 13.5 : 16)).join(''))).join('');
  const s4 = V('四種濾波器', 'FOUR TYPES', { svg: four([['低通', '低頻過'], ['高通', '高頻過'], ['帶通', '中間過'], ['帶拒', '只擋中間']], 240), p0: {}, live: (q, p, t) => { const u = sweep(t, 3, .8); H4.forEach((h, i) => go(q, 'f' + i, A4[i], L(h), -1.5, 1.5, u)); } },
    [['橫軸是頻率，往右越高。<b>低通</b>：低頻過、高頻擋。', 'c0'], ['<b>高通</b>：反過來。', 'c1'], ['<b>帶通</b>：只讓中間一段過。', 'c2'], ['<b>帶拒</b>（陷波）：只擋中間一段——謎題要的就是這個。', 'c3']]);
  const s5 = V('理想濾波器的三個值', 'THREE CHECK POINTS', {
    svg: g('a', '') + four([['低通'], ['高通'], ['帶通'], ['帶拒']], 236, true) + g('a', [['1', '0'], ['0', '1'], ['0', '0'], ['1', '1']].map((r, i) => tx(64 + i * 150, 262, r[0], 'tr', 17) + tx(130 + i * 150, 262, r[1], 'tr', 17) + tx(64 + i * 150, 282, 'ω = 0', 'tm', 12) + tx(130 + i * 150, 282, 'ω → ∞', 'tm', 12)).join('')) + g('b', tx(94, 304, 'ω_c：0.707', 't', 14) + tx(244, 304, 'ω_c：0.707', 't', 14)) + g('c', tx(394, 304, 'ω₀：1', 't', 14) + tx(544, 304, 'ω₀：0', 't', 14)),
    p0: {}, end: 2.9, live: (q, p, t, j) => H4.forEach((h, i) => { const mid = (j === 1 && i < 2) || (j >= 2), x = mid ? .02 * sin(t * 3) : (t % 3 < 1.5 ? -1.4 : 1.4); q.d('f' + i, A4[i].ln(L(h), -1.5, 1.5, 160)); q.dot('f' + i + 'd', A4[i].px(x), A4[i].py(h(pw(x)))); q.m['f' + i + 'd'].setAttribute('r', (5.5 + 1.2 * sin(t * 5)).toFixed(1)); }) },
    [['判斷是哪一種：看 <b>ω = 0</b> 和 <b>ω → ∞</b> 的 H（課本表 14.5）。', 'c0 c1 c2 c3 a'], ['低通、高通在截止頻率 ω<sub>c</sub> 是 1/√2（−3 dB）。', 'b'], ['帶通在中心頻率 = 1，帶拒在中心頻率 = 0。', 'c']]);

  /* 6 低通 */
  const rcLow = inn(75, 150) + el('r', 75, 150, 195, 150, 'R') + wire('M195 150 H255 M75 265 H255') + el('c', 205, 150, 205, 265, 'C', { lx: -44, a: 'end' }) + out(255, 150, 265) + '<g data-l="fg">' + flow('i', loop(75, 150, 130, 115), 14, 'c', 3.8) + '</g>';
  const s6 = V('低通：RC，輸出在 C', 'LOW-PASS', {
    svg: g('a', rcLow) + g('b', right()) + tx(165, 300, 'ω_c = 1/RC', 'tr', 18, 'c'),
    p0: {}, end: 3.7, live: (q, p, t, j) => { const u = goR(q, lo, j === 1 ? LOW(t) : j === 2 ? HIG(t) : swp(t), t); q.flow('i', 22 * hi(u) * sin(t * 4)); } },
    [['最簡單的低通：R 串 C，輸出拿電容兩端。', 'a'], ['低頻：電容像<b>斷路</b>，沒電流，輸入全部跑到輸出。', 'b'], ['高頻：電容像<b>短路</b>，輸出被拉成 0。', ''], ['H = 1/(1 + jωRC)，截止頻率 ω<sub>c</sub> = 1/RC（PART 1 的 Example 14.1）。', 'c']]);

  /* 7 */
  const a7 = { x: 80, y: 125, w: 310, h: 145, X: [-1.5, 1.5], Y: [0, 1.15] }, A7 = Ax(a7);
  const s7 = V('截止頻率：−3 dB', 'CUTOFF FREQUENCY', {
    svg: g('a', P('pb', 'fy', ' style="fill-opacity:.22"') + axis(a7, { left: 1, xl: 'ω', yl: '|H|' }) + P('c', 'lc') + P('v', 'li dl') + dot('d', 'dr', 6.5) + tx(A7.px(0), 290, 'ω_c', 'tr', 16) + tx(74, A7.py(.707) + 4, '0.707', 'tm', 12, null, 'end')) + g('b', '<path class="ln" style="stroke-width:1.4" d="M465 272 H600"/>' + P('b1', 'fc', ' style="fill-opacity:.65"') + P('b2', 'fr', ' style="fill-opacity:.65"') + num('t1', 500, 0, 'tc', 14) + num('t2', 565, 0, 'tr', 14) + tx(500, 291, '電壓', 'tc', 13.5) + tx(565, 291, '功率', 'tr', 13.5)) + tx(150, 235, '通帶', 'ty', 16, 'c'),
    p0: { s: 1 }, live: (q, p, t) => { const x = p.s ? mix(-1.3, 0, sweep(t, 2.2, 2.6)) : 0, m = lo(pw(x)); q.d('c', A7.ln(L(lo), -1.5, 1.5)); q.d('pb', A7.ar(L(lo), -1.5, 0)); q.dot('d', A7.px(x), A7.py(m)); q.d('v', 'M80 ' + A7.py(.707) + 'H' + A7.px(0) + 'V' + A7.py(0)); q.d('b1', rect(480, 272, 40, 135 * m)); q.d('b2', rect(545, 272, 40, 135 * m * m)); q.m.t1.setAttribute('y', (265 - 135 * m).toFixed(1)); q.m.t2.setAttribute('y', (265 - 135 * m * m).toFixed(1)); q.txt('t1', fx(m, 2)); q.txt('t2', fx(m * m, 2)); } },
    [['<b>截止頻率</b>：|H| 掉到最大值的 0.707。', 'a'], ['也就是 −3 dB、<b>功率剩一半</b>。跟轉角頻率、半功率頻率是同一件事。', 'b'], ['低通濾波器讓直流到 ω<sub>c</sub> 這一段通過。', 'c']]);

  /* 8 高通 */
  const rcHi = inn(75, 150) + el('c', 75, 150, 195, 150, 'C') + wire('M195 150 H255 M75 265 H255') + el('r', 205, 150, 205, 265, 'R', { lx: -42, a: 'end' }) + out(255, 150, 265) + '<g data-l="fg">' + flow('i', loop(75, 150, 130, 115), 14, 'c', 3.8) + '</g>';
  const s8 = V('高通：RC，輸出在 R', 'HIGH-PASS', {
    svg: g('a', rcHi) + g('b', right()) + tx(165, 300, 'ω_c = 1/RC', 'tr', 18, 'c'),
    p0: {}, end: 3.7, live: (q, p, t, j) => { const u = goR(q, hi, j === 1 ? LOW(t) : j === 2 ? HIG(t) : swp(t), t); q.flow('i', 22 * hi(u) * sin(t * 4)); } },
    [['同樣 R、C，輸出改拿<b>電阻</b>兩端。', 'a'], ['低頻：電容斷路，沒電流，電阻上 0。', 'b'], ['高頻：電容短路，全部到電阻。', ''], ['H = jωRC/(1 + jωRC)，截止頻率一樣 1/RC。', 'c']]);

  /* 9、10 */
  const cirBP = inn(75, 150) + el('l', 75, 150, 140, 150, 'L') + el('c', 140, 150, 205, 150, 'C') + wire('M205 150 H255 M75 265 H255') + el('r', 205, 150, 205, 265, 'R', { lx: -42, a: 'end' }) + out(255, 150, 265) + '<g data-l="fg">' + flow('i', loop(75, 150, 130, 115), 14, 'c', 3.8) + '</g>';
  const cirBR = inn(75, 145) + el('r', 75, 145, 195, 145, 'R') + wire('M195 145 H255 M75 260 H255') + el('l', 205, 145, 205, 202, 'L', { lx: -42, a: 'end' }) + el('c', 205, 202, 205, 260, 'C', { lx: -44, a: 'end' }) + out(255, 145, 260) + '<g data-l="fg">' + flow('i', loop(75, 145, 130, 115), 14, 'c', 3.8) + '</g>';
  const s9 = V('帶通：串聯 RLC，輸出在 R', 'BAND-PASS', {
    svg: g('a', cirBP) + g('b', '<path class="lr" data-l="sh" style="stroke-width:6" d="M78 150 H202"/>' + right()) + tx(165, 300, 'ω₀ = 1/√(LC)　B = R/L', 'tr', 16.5, 'c'),
    p0: {}, end: 3.7, live: (q, p, t, j) => { const u = goR(q, bp(1.5), j === 1 ? MID(t) : swp(t), t, { mid: '共振' }), m = bp(1.5)(u); q.flow('i', 24 * m * sin(t * 4)); q.op('sh', .7 * m * m); } },
    [['串聯 RLC，輸出拿電阻兩端。', 'a'], ['共振時 LC 短路，輸入<b>全部到 R</b>。', 'b'], ['離共振越遠，電流越小——就是 PART 3 的那座山。', ''], ['中心頻率 ω₀ = 1/√(LC)，頻寬、Q 都用 14.5 的公式。', 'c']]);
  const s10 = V('帶拒：輸出換到 LC 上', 'BAND-STOP', {
    svg: g('a', cirBR) + g('b', '<path class="lr" data-l="sh" style="stroke-width:6" d="M205 148 V257"/>' + right()) + tx(165, 300, '拒絕頻率 ω₀、拒絕頻寬 B', 'tr', 16, 'c'),
    p0: {}, end: 3.7, live: (q, p, t, j) => { const u = goR(q, br(1.5), j === 1 ? MID(t) : swp(t), t, { mid: '共振' }), m = bp(1.5)(u); q.flow('i', 24 * m * sin(t * 4)); q.op('sh', .7 * m * m); } },
    [['同樣串聯 RLC，輸出改拿 <b>LC 兩端</b>。', 'a'], ['共振時 LC 是短路線 → 上面電壓 = 0：那個頻率被<b>挖掉</b>！', 'b'], ['其他頻率幾乎全部通過。', ''], ['ω₀ 叫拒絕頻率，B 叫拒絕頻寬。謎題的答案就在這裡。', 'c']]);

  /* 11 圓 */
  const a11 = { x: 55, y: 125, w: 260, h: 140, X: [-1.3, 1.3], Y: [0, 1.15] }, A11 = Ax(a11), OX = 385, RR = 95, OY = 200;
  const s11 = V('帶通 + 帶拒 = 1', 'THEY ADD UP TO 1', {
    svg: g('a', axis(a11, { left: 1, xl: 'ω', yl: '|H|' }) + P('p', 'lc') + dot('dp', 'dc', 6) + tx(100, 290, '青：帶通', 'tc', 14.5)) + g('b', P('r', 'ly') + dot('dr', 'dy', 6) + tx(230, 290, '黃：帶拒', 'ty', 14.5)) + g('c', '<circle class="ln2" cx="' + (OX + RR) + '" cy="' + OY + '" r="' + RR + '"/><path class="ln" style="stroke-width:1.3" d="M' + OX + ' ' + OY + ' H' + (OX + 2 * RR) + '"/>' + arr('v1', 'c', 4) + arr('v2', 'y', 4) + dot('e', 'dr', 7) + tx(OX + 2 * RR + 10, OY + 5, '1', 'tr', 18, null, 'start') + tx(OX - 10, OY + 5, '0', 't', 15, null, 'end')),
    p0: {}, end: 7.85, live: (q, p, t) => { const x = 1.1 * sin(t * .8), u = pw(x), k = 1.5 * (u - 1 / u), re = 1 / (1 + k * k), im = -k / (1 + k * k), S = 2 * RR; q.d('p', A11.ln(L(bp(1.5)), -1.3, 1.3)); q.d('r', A11.ln(L(br(1.5)), -1.3, 1.3)); q.dot('dp', A11.px(x), A11.py(bp(1.5)(u))); q.dot('dr', A11.px(x), A11.py(br(1.5)(u))); q.arr('v1', OX, OY, OX + S * re, OY - S * im); q.arr('v2', OX + S * re, OY - S * im, OX + S, OY); q.dot('e', OX + S, OY); } },
    [['同一個串聯 RLC：輸出拿 R 是帶通……', 'a'], ['拿 LC 是帶拒。一個高，另一個就低。', 'b'], ['畫成箭頭接起來，<b>永遠剛好走到 1</b>：一個是另一個「剩下的部分」。', 'c']]);

  /* 12 */
  const s12 = V('先整理一下', 'SUMMARY SO FAR', { svg: four([['低通', 'RC，拿 C'], ['高通', 'RC，拿 R'], ['帶通', 'RLC，拿 R'], ['帶拒', 'RLC，拿 LC']], 238) + g('a', tx(169, 295, 'ω_c = 1/RC', 'tr', 16)) + g('b', tx(469, 295, 'ω₀ = 1/√(LC)、B = R/L', 'tr', 16)), p0: {}, live: (q, p, t) => { const u = sweep(t, 3, .8); H4.forEach((h, i) => go(q, 'f' + i, A4[i], L(h), -1.5, 1.5, u)); } },
    [['先整理一下。低通、高通：', 'c0 c1 a'], ['帶通、帶拒：都是串聯 RLC，看輸出拿哪裡。', 'c2 c3 b'], ['只用 R、L、C 做的叫<b>被動濾波器</b>，增益最多 1。', '']]);

  /* 13 解謎 */
  const a13 = { x: 55, y: 125, w: 300, h: 145, X: [0, 420], Y: [0, 1.15] }, A13 = Ax(a13);
  const s13 = V('解謎：挖掉 200 Hz', 'SOLVING THE PUZZLE', {
    svg: g('a', axis(a13, { xt: [[100], [200], [300], [400]], xl: 'Hz' }) + P('b', 'fy', ' style="fill-opacity:.7"') + P('n', 'fr', ' style="fill-opacity:.85"')) + g('h', P('h', 'lc') + P('bw', 'lr')) + card([['串聯 RLC，輸出拿 LC', 't', 15.5], ['B = 2π × 100 = 200π', 't', 15.5], ['L = R/B = 0.2387 H', 'tr', 17], ['ω₀ = 2π × 200 = 400π', 't', 15.5], ['C = 1/(ω₀^2L) = 2.653 μF', 'tr', 16.5]], { x: 385, y: 120, w: 235, lh: 34, p: 'q' }),
    p0: { a: 0, f: 330, q: .9 }, k: 1.8, live: (q, p, t) => { const Q = p.f / p.q / 100, H = f => mix(1, br(Math.max(.4, Q))(Math.max(1, f) / p.f), p.a); q.d('h', A13.ln(H, 1, 415, 260)); spec(q, A13, t, H); const k = 1 / (2 * Math.max(.4, Q)), w1 = p.f * (-k + sq(k * k + 1)), w2 = p.f * (k + sq(k * k + 1)); q.d('bw', 'M' + A13.px(w1).toFixed(1) + ' ' + A13.py(.707).toFixed(1) + 'H' + Math.min(A13.px(415), A13.px(w2)).toFixed(1)); } },
    [['用帶拒濾波器：串聯 RLC、輸出拿 LC。先隨便放，挖錯地方了。', 'a cc q1 h', '', { p: { a: 1 } }], ['頻寬 100 Hz → 200π rad/s；B = R/L → <b>L = 0.2387 H</b>。洞的寬度對了。', 'q2 q3', '', { p: { q: 1 } }], ['要擋 200 Hz → ω₀ = 400π → <b>C = 2.653 μF</b>。洞移到 200。', 'q4 q5', '', { p: { f: 200 } }], ['紅色雜訊不見了，其他的還在。挖好了！', '']]);

  /* 14 */
  const s14 = V('被動濾波器的三個缺點', 'LIMITS OF PASSIVE FILTERS', {
    svg: g('a', '<path class="ln2" d="M40 165 H205"/>' + P('w1', 'ly', ' style="stroke-width:2"') + P('w2', 'lr') + tx(122, 240, '不能放大', 't', 17) + tx(122, 266, '出來 ≤ 進去', 'tr', 15)) + g('b', '<g data-l="co">' + el('l', 265, 165, 375, 165, '') + '<path class="ln" style="stroke-width:5;opacity:.35" d="M285 180 H355"/></g>' + tx(320, 240, '電感又大又貴', 't', 17) + tx(320, 266, '還會漏磁', 'tm', 14)) + g('c', '<g data-l="cp">' + el('l', 465, 165, 575, 165, '') + '</g>' + num('f', 520, 122, 't', 14) + tx(520, 240, '低頻表現差', 't', 17) + tx(520, 266, 'f 越低，L 要越大', 'tm', 14)),
    p0: {}, end: 5.24, live: (q, p, t) => { let a = '', b = ''; for (let i = 0; i <= 60; i++) { const X = 45 + i * 2.6, s = sin(i * .3 - t * 3), c = i ? 'L' : 'M'; a += c + X + ' ' + (165 - 36 * s).toFixed(1); b += c + X + ' ' + (165 - 24 * s).toFixed(1); } q.d('w1', a); q.d('w2', b); const k = 1.12 + .1 * sin(t * 2), z = 1 + .28 * sin(t * 1.2); q.tr('co', 'translate(320 165) scale(' + k.toFixed(2) + ') translate(-320 -165)'); q.tr('cp', 'translate(520 165) scale(' + z.toFixed(2) + ') translate(-520 -165)'); q.txt('f', z > 1 ? '頻率低' : '頻率高'); } },
    [['被動濾波器有三個缺點。一、<b>不能放大</b>。', 'a'], ['二、電感又大又貴。', 'b'], ['三、低頻表現差。', 'c'], ['解法：加一顆運算放大器——<b>主動濾波器</b>，連電感都不用。', '']]);

  /* 15、16 主動 */
  const opa = (x, y) => '<path class="ln" d="M' + x + ' ' + (y - 34) + ' V' + (y + 34) + ' L' + (x + 62) + ' ' + y + ' Z"/>' + tx(x + 12, y - 11, '−', 't', 17) + tx(x + 12, y + 22, '+', 't', 17) + wire('M' + x + ' ' + (y + 17) + ' H' + (x - 16) + ' V' + (y + 36) + ' M' + (x - 26) + ' ' + (y + 36) + ' h20 M' + (x - 21) + ' ' + (y + 40) + ' h10 M' + (x - 18) + ' ' + (y + 44) + ' h4');
  const act = (fb, inp) => inp + tx(26, 226, 'V_i', 'ty', 15, null, 'start') + opa(200, 238) + wire('M165 221 H200 M165 221 V' + (fb ? 128 : 165) + ' M262 238 H320 M290 238 V' + (fb ? 128 : 165)) + tx(326, 243, 'V_o', 'tr', 15, null, 'start') + el('r', 165, 165, 290, 165, 'R_f', { lx: 42, ly: 8 }) + (fb ? el('c', 165, 128, 290, 128, 'C_f', { lx: 34, ly: -8 }) : '');
  const gA = f => u => 2 * f(u);
  const s15 = V('主動低通', 'ACTIVE LOW-PASS', {
    svg: g('a', act(true, el('r', 52, 221, 165, 221, 'R_i'))) + g('b', right(2.3, '|H|')) + tx(170, 304, '增益 R_f/R_i　ω_c = 1/(R_fC_f)', 'tr', 15.5, 'c'),
    p0: {}, end: 3.7, live: (q, p, t, j) => goR(q, gA(lo), j === 1 ? LOW(t) : swp(t), t, { Y: 2.3, in: .5, amp: 36, inv: true }) },
    [['CH5 的反相放大器，回授換成 R<sub>f</sub> 並聯 C<sub>f</sub>。增益 = −Z<sub>f</sub>/Z<sub>i</sub>。', 'a'], ['跟 RC 低通長一樣，但出來的<b>比進去的大</b>（而且上下顛倒）！', 'b'], ['低頻增益 R<sub>f</sub>/R<sub>i</sub>；截止頻率 1/R<sub>f</sub>C<sub>f</sub>，跟 R<sub>i</sub> 無關。', 'c']]);
  const s16 = V('主動高通', 'ACTIVE HIGH-PASS', {
    svg: g('a', act(false, el('r', 52, 221, 108, 221, 'R_i') + el('c', 108, 221, 165, 221, 'C_i'))) + g('b', right(2.3, '|H|')) + tx(170, 304, '增益 R_f/R_i　ω_c = 1/(R_iC_i)', 'tr', 15.5, 'c'),
    p0: {}, end: 3.7, live: (q, p, t, j) => goR(q, gA(hi), j === 1 ? LOW(t) : j === 2 ? HIG(t) : swp(t), t, { Y: 2.3, in: .5, amp: 36, inv: true }) },
    [['電容改放在輸入那邊，跟 R<sub>i</sub> 串聯。', 'a'], ['低頻：電容斷路，增益 0。', 'b'], ['高頻：電容短路，增益 −R<sub>f</sub>/R<sub>i</sub>。', ''], ['截止頻率 1/R<sub>i</sub>C<sub>i</sub>。', 'c']]);

  /* 17 */
  const a17 = { x: 385, y: 125, w: 210, h: 130, X: [-2, 2], Y: [0, 1.15] }, A17 = Ax(a17), l2 = x => lo(pw(x - 1)), h1 = x => hi(pw(x + 1)), l1 = x => lo(pw(x + 1.2)), h2 = x => hi(pw(x - 1.2));
  const s17 = V('主動帶通、帶拒：拼起來', 'CASCADE AND PARALLEL', {
    svg: g('a', flow('f1', [[15, 198], [350, 198]], 11, 'r', 3.6) + box(40, 175, 75, 46, '低通', null, 'y') + box(145, 175, 75, 46, '高通', null, 'c') + box(250, 175, 75, 46, '反相', null) + tx(183, 160, '一個接一個：串接', 't', 15)) + g('d', box(120, 140, 80, 44, '低通', null, 'y') + box(120, 220, 80, 44, '高通', null, 'c') + box(270, 180, 60, 44, '相加', null, 'r') + wire('M40 202 H75 V162 H120 M75 202 V242 H120 M200 162 H235 V195 H270 M200 242 H235 V209 H270') + '<g data-l="f2g">' + flow('f2', [[40, 202], [75, 202], [75, 162], [120, 162]], 5, 'y', 3.6) + flow('f3', [[40, 202], [75, 202], [75, 242], [120, 242]], 5, 'c', 3.6) + '</g>') + g('z', axis(a17, { left: 1, xl: 'ω', yl: '|H|' }) + P('x1', 'ly dl') + P('x2', 'lc dl') + run('s', 'r')) + g('a', tx(A17.px(-1), 276, 'ω_1', 'tc', 15) + tx(A17.px(1), 276, 'ω_2', 'ty', 15)) + g('d', tx(A17.px(-1.2), 276, 'ω_1', 'ty', 15) + tx(A17.px(1.2), 276, 'ω_2', 'tc', 15)) + tx(185, 270, 'K = (R_f/R_i)·ω_2/(ω_1 + ω_2)', 'tr', 15.5, 'c'),
    p0: { m: 0 }, k: 2, live: (q, p, t, j) => { q.flow('f1', t * 45); q.flow('f2', t * 40); q.flow('f3', t * 40); const b = p.m > .5; q.d('x1', A17.ln(b ? l1 : l2, -2, 2)); q.d('x2', A17.ln(b ? h2 : h1, -2, 2)); go(q, 's', A17, b ? x => Math.abs(sq(Math.pow(l1(x), 2) + Math.pow(h2(x), 2)) ) : x => l2(x) * h1(x), -2, 2, sweep(t, 3, .8)); } },
    [['<b>帶通</b> = 低通、高通、反相器<b>串接</b>：兩關都過得了的才出得來。', 'a z'], ['高通設下截止 ω₁、低通設上截止 ω₂。通帶增益 K 是這條。', 'c'], ['<b>帶拒</b> = 低通、高通<b>並聯</b>再相加：低的走上面、高的走下面，中間挖空。', 'd', 'a c', { p: { m: 1 } }]]);

  /* 18 */
  const a18 = { x: 70, y: 125, w: 270, h: 145, X: [1, 4], Y: [0, 4.6] }, A18 = Ax(a18);
  const s18 = V('Example 14.12：設計一個', 'DESIGN IT', {
    svg: g('a', axis(a18, { xt: [[1, '10'], [2, '100'], [3, '1k'], [4, '10k Hz']], yt: [[4]], xl: ' ', yl: '增益' }) + run('c', 'r') + P('v', 'li dl') + dot('k', 'dy', 6)) + card([['要：增益 4、轉角 500 Hz', 't', 15], ['先挑 C_f = 0.2 μF', 't', 15.5], ['R_f = 1/(2π·500·C_f) = 1.59 kΩ', 'tr', 14], ['R_i = R_f/4 = 397.5 Ω', 'tr', 16]], { x: 370, y: 120, w: 250, lh: 38, p: 'q' }),
    p0: { g: 1.5, f: 3.5 }, k: 1.8, live: (q, p, t) => { const H = x => p.g * lo(pw(x - p.f)); go(q, 'c', A18, H, 1, 4, sweep(t, 3, .8)); q.d('v', 'M' + A18.px(p.f).toFixed(1) + ' ' + A18.py(p.g / sq(2)).toFixed(1) + 'V' + A18.py(0)); q.dot('k', A18.px(p.f), A18.py(p.g / sq(2))); } },
    [['課本 Example 14.12：設計主動低通，直流增益 4、轉角 500 Hz。', 'a cc q1'], ['條件只有兩個，未知數三個：<b>先挑一顆好買的電容</b>。', 'q2'], ['轉角頻率決定 R<sub>f</sub>：轉角移到 500 Hz。', 'q3', '', { p: { f: 2.699 } }], ['增益決定 R<sub>i</sub>：抬到 4。實際就買 1.6 kΩ 和 400 Ω。', 'q4', '', { p: { g: 4 } }]]);

  /* 19 */
  const a19 = { x: 55, y: 115, w: 270, h: 130, X: [0, 420], Y: [0, 1.15] }, A19 = Ax(a19);
  const s19 = V('恍然大悟', 'GOT IT', {
    svg: g('a', axis(a19, { xl: 'Hz' }) + P('b', 'fy', ' style="fill-opacity:.7"') + P('n', 'fr', ' style="fill-opacity:.85"') + P('h', 'lc')) + card([['共振時 LC 短路 → 挖掉 ω₀', 't', 15.5], ['頻寬決定 L，中心決定 C', 't', 15.5], ['要放大 → 主動濾波器', 'tr', 16]], { x: 360, y: 112, w: 255, lh: 38, p: 'q' }),
    p0: {}, live: (q, p, t) => { const s = sweep(t, 1.6, 2.4), H = f => mix(1, br(2)(Math.max(1, f) / 200), s); q.d('h', A19.ln(H, 1, 415, 240)); spec(q, A19, t, H); } },
    [['謎題解開：共振時 LC 短路，輸出拿 LC 就把 ω₀ 挖掉。', 'a cc q1'], ['頻寬決定 L、中心頻率決定 C。', 'q2'], ['要放大就換主動濾波器。下一頁：尺度變換、應用。', 'q3']]);

  W.mount('#story', { id: 'ch14p4', title: 'CH14 PART 4 濾波器', after: '#pf', scenes: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19] });
})();
