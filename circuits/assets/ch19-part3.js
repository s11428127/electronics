/* 電路學 CH19 PART 3（19.4 h、g 參數）互動：#cv-h 右短、左開；可改數字例題 19.5、19.6；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15, K = window.__L19; if (!E || !B || !K) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, g, pm, live, M } = B, $ = id => document.getElementById(id);
  const p = (a, b) => a * b / (a + b);
  if ($('cv-h')) {
    const s = { a: 2, m: 6, b: 3, k: 'l' };
    const st = Stage($('cv-h'), { animate: true, ratio: .42, minH: 230, maxH: 300, draw(ctx, w, h) { const L = s.k === 'l', u = s.m / (s.m + s.b); K.net(ctx, w, h, { kind: 'T', R: [s.a, s.m, s.b], left: L ? 'src' : 'open', right: L ? 'short' : 'vs', dead: L ? [] : [0], f: L ? [['AamMA', 20 + 70 * (1 - u)], ['AambBA', 20 + 70 * u]] : [['BbmMB', 60]], v: L ? ['I₁', '短路'] : ['V₁', 'V₂'] }); } });
    const up = () => { const L = s.k === 'l', u = s.m / (s.m + s.b); setText('h-1', L ? 'h₁₁ = ' + g(s.a) + ' + ' + g(s.b) + '∥' + g(s.m) + ' = ' + g(s.a + p(s.b, s.m), 3) + ' Ω' : 'h₁₂ = ' + g(s.m) + '/' + g(s.m + s.b) + ' = ' + g(u, 3)); setText('h-2', L ? 'h₂₁ = −' + g(s.m) + '/' + g(s.m + s.b) + ' = −' + g(u, 3) : 'h₂₂ = 1/' + g(s.m + s.b) + ' = ' + g(1 / (s.m + s.b), 3) + ' S'); $('h-m').innerHTML = '[h] = ' + window.__L16.X('⟦' + g(s.a + p(s.b, s.m), 3) + ' Ω, ' + g(u, 3) + '; −' + g(u, 3) + ', ' + g(1 / (s.m + s.b), 3) + ' S⟧'); };
    B.seg('h-k', v => { s.k = v; up(); }); [['a', 'h-a'], ['m', 'h-c'], ['b', 'h-b']].forEach(([k, id]) => bindRange(id, v => g(v) + ' Ω', v => { s[k] = v; up(); })); up();
  }
  live('#ex-1905', { title: '例題 · T 型求 h（課本 Example 19.5）', givens: [['e195-a', '左邊', 0, 20, 1, 2, ' Ω'], ['e195-m', '中間', 1, 20, 1, 6, ' Ω'], ['e195-b', '右邊', 1, 20, 1, 3, ' Ω']],
    compute: q => { const a = q['e195-a'], m = q['e195-m'], b = q['e195-b']; return { a, m, b, u: m / (m + b), z: a + p(m, b), y: 1 / (m + b) }; },
    question: (q, r) => 'T 型電路：左 ' + g(r.a) + ' Ω、中間 ' + g(r.m) + ' Ω、右 ' + g(r.b) + ' Ω。求 h 參數。', questionEn: (q, r) => 'Find the hybrid parameters of a T network with series arms ' + g(r.a) + ' Ω and ' + g(r.b) + ' Ω and shunt arm ' + g(r.m) + ' Ω.',
    steps: (q, r) => [['Step 1　右邊短路，灌 I_1。', 'h_{11} = ' + g(r.a) + ' + ' + g(r.b) + ' ∥ ' + g(r.m) + ' = ' + g(r.z) + ' Ω', ''], ['Step 2　分流。', 'h_{21} = -[[' + g(r.m) + '|' + g(r.m) + ' + ' + g(r.b) + ']] = -' + g(r.u), '從右邊流出去，跟 I_2 相反。'], ['Step 3　左邊開路，右邊加 V_2。', 'h_{12} = [[' + g(r.m) + '|' + g(r.m + r.b) + ']] = ' + g(r.u), '分壓。跟 h_{21} 只差負號 → 互易。'], ['Step 4　右邊看進去。', 'h_{22} = [[1|' + g(r.m + r.b) + ']] = ' + g(r.y) + ' S', '']],
    answer: (q, r) => 'h_{11} = ' + g(r.z) + ' Ω，h_{12} = ' + g(r.u) + '，h_{21} = -' + g(r.u) + '，h_{22} = ' + g(r.y) + ' S', draw: (ctx, w, h, q, r) => K.net(ctx, w, h, { kind: 'T', R: [r.a, r.m, r.b], left: 'open', right: 'open', v: ['V₁', 'V₂'] }) });
  live('#ex-1906', { title: '例題 · 給 h，求輸出端戴維寧（課本 Example 19.6）', givens: [['e196-v', '電源', 10, 100, 5, 60, ' V'], ['e196-r', 'R_s', 0, 2000, 40, 40, ' Ω'], ['e196-b', 'h₂₁', 1, 100, 1, 10, ''], ['e196-c', 'h₁₂', -3, -.5, .5, -2, '']],
    compute: q => { const V = q['e196-v'], R = q['e196-r'], b = q['e196-b'], c = q['e196-c'], k = 1000 + R, D = k * 2e-4 - c * b; return { V, R, b, c, k, D, Z: k / D, v: -b * V / D }; },
    question: (q, r) => 'h_{11} = 1 kΩ、h_{12} = ' + g(r.c) + '、h_{21} = ' + g(r.b) + '、h_{22} = 200 μS。左邊接 ' + g(r.V) + ' V 串 ' + g(r.R) + ' Ω。求輸出端的戴維寧等效。', questionEn: (q, r) => 'Given h_{11} = 1 kΩ, h_{12} = ' + g(r.c) + ', h_{21} = ' + g(r.b) + ', h_{22} = 200 μS and a ' + g(r.V) + '-V source in series with ' + g(r.R) + ' Ω at port 1, determine the Thevenin equivalent at the output port.',
    steps: (q, r) => [['Step 1　電源短路：V_1 = -' + g(r.R) + 'I_1。', '-' + g(r.R) + 'I_1 = 1000I_1 + (' + g(r.c) + ')V_2 ⇒ I_1 = [[' + g(-r.c) + '|' + g(r.k) + ']]V_2', ''], ['Step 2　代第二條。', '[[I_2|V_2]] = ' + g(r.b) + ' · [[' + g(-r.c) + '|' + g(r.k) + ']] + 200×10^{-6} ⇒ Z_{Th} = ' + g(r.Z) + ' Ω', ''], ['Step 3　輸出開路：I_2 = 0。', 'I_1 = -[[200×10^{-6}|' + g(r.b) + ']]V_2', ''], ['Step 4　左邊迴圈。', g(r.V) + ' = ' + g(r.k) + 'I_1 + (' + g(r.c) + ')V_2 ⇒ V_{Th} = ' + g(r.v) + ' V', '負號：輸出跟輸入反相。']],
    answer: (q, r) => 'Z_{Th} = ' + g(r.Z) + ' Ω，V_{Th} = ' + g(r.v) + ' V' });
  const q = [
    { zh: 'h 參數的第一條方程是？', en: 'The first h-parameter equation is:', o: [['V_1 = h_{11}I_1 + h_{12}V_2', ''], ['V_1 = h_{11}I_1 + h_{12}I_2', ''], ['I_1 = h_{11}V_1 + h_{12}V_2', ''], ['I_1 = h_{11}V_1 + h_{12}I_2', '']], e: '左邊像 z，但右邊給的是 V_2。' },
    { zh: 'h_{21} 是什麼？', en: 'h_{21} is the:', o: [['短路順向電流增益', 'short-circuit forward current gain'], ['開路逆向電壓增益', 'open-circuit reverse voltage gain'], ['短路輸入阻抗', 'short-circuit input impedance'], ['開路輸出導納', 'open-circuit output admittance']], e: 'I_2/I_1。電晶體的 β。' },
    { zh: 'h_{22} 的單位？', en: 'The unit of h_{22} is:', o: [['S', ''], ['Ω', ''], ['沒有單位', 'dimensionless'], ['A', '']], e: 'I_2/V_2。' },
    { zh: '求 h_{12} 的條件？', en: 'h_{12} is found with:', o: [['I_1 = 0（輸入開路）', 'I_1 = 0 (input open)'], ['V_2 = 0（輸出短路）', 'V_2 = 0 (output shorted)'], ['I_2 = 0', ''], ['V_1 = 0', '']], e: '讓 h_{11}I_1 那項消失。' },
    { zh: '互易電路的 h？', en: 'For a reciprocal network:', o: [['h_{12} = -h_{21}', ''], ['h_{12} = h_{21}', ''], ['h_{11} = h_{22}', ''], ['h_{12} = 1/h_{21}', '']], e: 'RQ 19.9。' },
    { zh: '只有一顆串聯 10 Ω，h_{21} = ？', en: 'For a single 10-Ω series element, h_{21} =', o: [['-1', ''], ['1', ''], ['-0.1', ''], ['10', '']], e: '進多少出多少，方向相反。RQ 19.4。' },
    { zh: 'h 等效電路的右半邊是？', en: 'The output side of the h model is:', o: [['相依電流源並聯導納', 'a dependent current source in parallel with an admittance'], ['相依電壓源串聯阻抗', 'a dependent voltage source in series with an impedance'], ['獨立電源', 'an independent source'], ['開路', 'an open circuit']], e: '第二條是 KCL。' },
    { zh: 'g 參數又叫？', en: 'The g parameters are also called:', o: [['反混合參數', 'inverse hybrid parameters'], ['傳輸參數', 'transmission parameters'], ['開路阻抗參數', 'open-circuit impedance parameters'], ['短路導納參數', 'short-circuit admittance parameters']], e: '[g] = [h]^{-1}。' },
    { zh: 'g_{21} 是？', en: 'g_{21} is the:', o: [['開路順向電壓增益 V_2/V_1', 'open-circuit forward voltage gain'], ['短路逆向電流增益', 'short-circuit reverse current gain'], ['開路輸入導納', 'open-circuit input admittance'], ['短路輸出阻抗', 'short-circuit output impedance']], e: '右邊開路時的 V_2/V_1，就是電壓轉移函數。' },
    { zh: '理想變壓器 1:2（電阻另外算），h_{12} = ？', en: 'For an ideal 1:2 transformer, h_{12} =', o: [['0.5', ''], ['2', ''], ['-0.5', ''], ['0', '']], e: 'V_1/V_2 = 1/2。Problem 19.35。' }
  ]; q.end = ['全對！h 就是左串右並。', '不錯，錯的回去看「右短、左開」。', '先回故事看一次 Example 19.5。']; B.Q(q);
})();
