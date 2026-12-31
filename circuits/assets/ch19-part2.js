/* 電路學 CH19 PART 2（19.3 y 參數）互動：#cv-y 短路測；可改數字例題 19.3、19.4；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15, K = window.__L19; if (!E || !B || !K) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, g, pm, live, M } = B, $ = id => document.getElementById(id);
  if ($('cv-y')) {
    const s = { a: 4, m: 2, b: 8, k: 'l' };
    const st = Stage($('cv-y'), { animate: true, ratio: .42, minH: 230, maxH: 300, draw(ctx, w, h) { const L = s.k === 'l'; K.net(ctx, w, h, { kind: 'P', R: [s.a, s.m, s.b], left: L ? 'vs' : 'short', right: L ? 'short' : 'vs', dead: [L ? 2 : 0], hi: 1, f: L ? [['AalLA', 60], ['AalrbBA', 60]] : [['BbrRB', 60], ['BbrlaAB', 60]], v: L ? ['V₁', 'I₂'] : ['I₁', 'V₂'] }); } });
    const up = () => { const L = s.k === 'l', a = 1 / s.a, m = 1 / s.m, b = 1 / s.b; setText('y-1', L ? 'y₁₁ = 1/' + g(s.a) + ' + 1/' + g(s.m) + ' = ' + g(a + m, 3) + ' S' : 'y₂₂ = 1/' + g(s.b) + ' + 1/' + g(s.m) + ' = ' + g(b + m, 3) + ' S'); setText('y-2', (L ? 'y₂₁' : 'y₁₂') + ' = −1/' + g(s.m) + ' = −' + g(m, 3) + ' S'); $('y-m').innerHTML = '[y] = ' + window.__L16.X('⟦' + g(a + m, 3) + ', −' + g(m, 3) + '; −' + g(m, 3) + ', ' + g(b + m, 3) + '⟧') + ' S'; };
    B.seg('y-k', v => { s.k = v; up(); }); [['a', 'y-a'], ['m', 'y-c'], ['b', 'y-b']].forEach(([k, id]) => bindRange(id, v => g(v) + ' Ω', v => { s[k] = v; up(); })); up();
  }
  live('#ex-1903', { title: '例題 · Π 型求 y（課本 Example 19.3）', givens: [['e193-a', '左邊', 1, 20, 1, 4, ' Ω'], ['e193-m', '橫的', 1, 20, 1, 2, ' Ω'], ['e193-b', '右邊', 1, 20, 1, 8, ' Ω']],
    compute: q => { const a = q['e193-a'], m = q['e193-m'], b = q['e193-b']; return { a, m, b, A: 1 / a, G: 1 / m, D: 1 / b }; },
    question: (q, r) => 'Π 型網路：左 ' + g(r.a) + ' Ω、橫的 ' + g(r.m) + ' Ω、右 ' + g(r.b) + ' Ω。求 y 參數。', questionEn: (q, r) => 'Obtain the y parameters for a Π network with shunt arms ' + g(r.a) + ' Ω and ' + g(r.b) + ' Ω and a series arm ' + g(r.m) + ' Ω.',
    steps: (q, r) => [['Step 1　右邊短路：' + g(r.b) + ' Ω 消失。', 'y_{11} = [[1|' + g(r.a) + ']] + [[1|' + g(r.m) + ']] = ' + g(r.A + r.G) + ' S', '並聯，電導相加。'], ['Step 2　短路線的電流。', 'y_{21} = -[[1|' + g(r.m) + ']] = -' + g(r.G) + ' S', '流出去，所以是負的。'], ['Step 3　左邊短路：' + g(r.a) + ' Ω 消失。', 'y_{22} = [[1|' + g(r.b) + ']] + [[1|' + g(r.m) + ']] = ' + g(r.D + r.G) + ' S；y_{12} = -' + g(r.G) + ' S', '']],
    answer: (q, r) => 'y_{11} = ' + g(r.A + r.G) + '，y_{12} = y_{21} = -' + g(r.G) + '，y_{22} = ' + g(r.D + r.G) + ' S', draw: (ctx, w, h, q, r) => K.net(ctx, w, h, { kind: 'P', R: [r.a, r.m, r.b], left: 'open', right: 'open', hi: 1, v: ['V₁', 'V₂'] }) });
  live('#ex-1904', { title: '例題 · 有相依電流源（課本 Example 19.4）', givens: [['e194-k', '相依電源 k·i 的 k', 0, 5, .5, 2, '']],
    compute: q => { const k = q['e194-k']; return { k, a: .75 / (7 - k), c: -(1 + 2 * k) / 3 * .75 / (7 - k), b: -.125 / (3.5 - k / 2), d: .625 / (3.5 - k / 2) }; },
    question: (q, r) => '左 8 Ω、中間 2 Ω、右 4 Ω，4 Ω 旁邊並一顆相依電流源 ' + g(r.k) + 'i（i = I_1，往右）。求 y 參數。', questionEn: (q, r) => 'Determine the y parameters: series 8 Ω, shunt 2 Ω, series 4 Ω in parallel with a dependent current source ' + g(r.k) + 'i, where i = I_1.',
    steps: (q, r) => [['Step 1　右邊短路，中間 V_o 寫 KCL。', 'I_1 = ' + g(r.k) + 'I_1 + [[V_o|2]] + [[V_o|4]]', ''], ['Step 2　左邊 8 Ω。', 'V_1 = V_o + 8I_1 ⇒ y_{11} = ' + g(r.a) + ' S', 'V_o = ' + g((1 - r.k) / .75) + 'I_1，代進去。'], ['Step 3　右邊節點。', 'I_2 = -[[V_o|4]] - ' + g(r.k) + 'I_1 ⇒ y_{21} = ' + g(r.c) + ' S', ''], ['Step 4　左邊短路，再做一次。', 'I_1 = -[[V_o|8]]；V_2 = ' + g(3.5 - r.k / 2) + 'V_o ⇒ y_{12} = ' + g(r.b) + ' S；y_{22} = ' + g(r.d) + ' S', r.k === 0 ? 'k = 0：沒有相依電源，y_{12} = y_{21}，又互易了。' : 'y_{12} ≠ y_{21}：相依電源讓它不互易。']],
    answer: (q, r) => 'y_{11} = ' + g(r.a) + '，y_{12} = ' + g(r.b) + '，y_{21} = ' + g(r.c) + '，y_{22} = ' + g(r.d) + ' S' });
  const q = [
    { zh: '求 y 參數時，另一個埠要怎樣？', en: 'To find the y parameters, the other port is:', o: [['短路', 'short-circuited'], ['開路', 'open-circuited'], ['接負載', 'loaded'], ['接電源', 'driven']], e: '讓 V = 0。' },
    { zh: 'y_{21} = ？', en: 'y_{21} is defined as:', o: [['I_2/V_1，V_2 = 0', 'I_2/V_1 with V_2 = 0'], ['I_1/V_2，V_1 = 0', 'I_1/V_2 with V_1 = 0'], ['V_2/I_1，I_2 = 0', 'V_2/I_1 with I_2 = 0'], ['I_2/I_1，V_2 = 0', 'I_2/I_1 with V_2 = 0']], e: '右邊的電流 ÷ 左邊的電壓。' },
    { zh: 'Π 型：左 4 Ω、橫 2 Ω、右 8 Ω，y_{11} = ？', en: 'For a Π network (4 Ω, 2 Ω, 8 Ω), y_{11} =', o: [['0.75 S', ''], ['0.25 S', ''], ['1.333 S', ''], ['0.625 S', '']], e: '1/4 + 1/2。Example 19.3。' },
    { zh: '同一題 y_{12} = ？', en: 'For the same network, y_{12} =', o: [['-0.5 S', ''], ['0.5 S', ''], ['-2 S', ''], ['0', '']], e: '橫的那顆，加負號。' },
    { zh: '純電阻電路 y_{21} 為什麼是負的？', en: 'Why is y_{21} negative for a resistive network?', o: [['短路電流流出網路，跟 I_2 定義相反', 'the short-circuit current leaves the network, opposite to I_2'], ['電阻是負的', 'the resistors are negative'], ['電壓是負的', 'V_1 is negative'], ['算錯了', 'it is a mistake']], e: 'I_2 定義成流進去。' },
    { zh: '[z] 和 [y] 的關係？', en: 'How are [z] and [y] related?', o: [['[y] = [z]^{-1}', ''], ['y_{ij} = 1/z_{ij}', ''], ['[y] = -[z]', ''], ['[y] = [z]', '']], e: '整個矩陣反過來。' },
    { zh: '-y_{12} = 0.25 S，Π 型橫的那顆是幾 Ω？', en: 'If -y_{12} = 0.25 S, the series element of the Π is:', o: [['4 Ω', ''], ['0.25 Ω', ''], ['2 Ω', ''], ['-4 Ω', '']], e: '導納要倒數。Problem 19.24。' },
    { zh: '一顆並聯在兩線之間的電阻，有沒有 y 參數？', en: 'Does a single shunt resistor have y parameters?', o: [['沒有，短路時它也被短掉', 'No, shorting one port shorts it'], ['有，1/R', 'Yes, 1/R'], ['有，R', 'Yes, R'], ['只有 y_{12}', 'Only y_{12}']], e: 'RQ 19.3：undefined。' },
    { zh: 'y_{12} ≠ y_{21} 代表？', en: 'If y_{12} ≠ y_{21}, the network:', o: [['裡面有相依電源（不互易）', 'contains dependent sources (not reciprocal)'], ['不對稱', 'is not symmetrical'], ['是 Π 型', 'is a Π network'], ['沒有 z 參數', 'has no z parameters']], e: 'Example 19.4。' },
    { zh: 'immittance 是哪兩個字合起來？', en: '“Immittance” refers to:', o: [['impedance ＋ admittance', ''], ['input ＋ admittance', ''], ['impedance ＋ inductance', ''], ['ideal ＋ admittance', '']], e: 'z 和 y 參數的總稱。' }
  ]; q.end = ['全對！看到 Π 型就直接讀。', '不錯，錯的回去看「哪顆被短掉」。', '先回故事看一次 Example 19.3。']; B.Q(q);
})();
