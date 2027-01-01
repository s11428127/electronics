/* 電路學 CH19 PART 1（19.1–19.2 z 參數）互動：#cv-z 開路測；可改數字例題 19.1、19.2；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15, K = window.__L19; if (!E || !B || !K) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, g, pm, live, M } = B, $ = id => document.getElementById(id);
  if ($('cv-z')) {
    const s = { a: 20, m: 40, b: 30, k: 'l' };
    const st = Stage($('cv-z'), { animate: true, ratio: .42, minH: 230, maxH: 300, draw(ctx, w, h) { const L = s.k === 'l'; K.net(ctx, w, h, { kind: 'T', R: [s.a, s.m, s.b], left: L ? 'src' : 'open', right: L ? 'open' : 'src', dead: [L ? 2 : 0], hi: 1, f: [[L ? 'AamMA' : 'BbmMB', 60]], v: L ? ['I₁', 'V₂'] : ['V₁', 'I₂'] }); } });
    const up = () => { const L = s.k === 'l'; setText('z-1', L ? 'z₁₁ = ' + g(s.a) + ' + ' + g(s.m) + ' = ' + g(s.a + s.m) + ' Ω' : 'z₂₂ = ' + g(s.b) + ' + ' + g(s.m) + ' = ' + g(s.b + s.m) + ' Ω'); setText('z-2', (L ? 'z₂₁' : 'z₁₂') + ' = 中間那顆 = ' + g(s.m) + ' Ω'); $('z-m').innerHTML = '[z] = ' + window.__L16.X('⟦' + g(s.a + s.m) + ', ' + g(s.m) + '; ' + g(s.m) + ', ' + g(s.b + s.m) + '⟧') + ' Ω'; };
    B.seg('z-k', v => { s.k = v; up(); }); [['a', 'z-a'], ['m', 'z-c'], ['b', 'z-b']].forEach(([k, id]) => bindRange(id, v => g(v) + ' Ω', v => { s[k] = v; up(); })); up();
  }
  const D = (ctx, w, h, r, o) => K.net(ctx, w, h, Object.assign({ kind: 'T', R: [r.a, r.m, r.b], left: 'open', right: 'open', v: ['V₁', 'V₂'] }, o || {}));
  live('#ex-1901', { title: '例題 · T 型求 z（課本 Example 19.1）', givens: [['e191-a', '左邊', 0, 100, 5, 20, ' Ω'], ['e191-m', '中間', 5, 100, 5, 40, ' Ω'], ['e191-b', '右邊', 0, 100, 5, 30, ' Ω']],
    compute: q => ({ a: q['e191-a'], m: q['e191-m'], b: q['e191-b'] }),
    question: (q, r) => 'T 型電路：左 ' + g(r.a) + ' Ω、中間 ' + g(r.m) + ' Ω、右 ' + g(r.b) + ' Ω。求 z 參數。', questionEn: (q, r) => 'Determine the z parameters for a T network with series arms of ' + g(r.a) + ' Ω and ' + g(r.b) + ' Ω and a shunt arm of ' + g(r.m) + ' Ω.',
    steps: (q, r) => [['Step 1　右邊開路，灌 I_1。', 'z_{11} = ' + g(r.a) + ' + ' + g(r.m) + ' = ' + g(r.a + r.m) + ' Ω', '右邊那顆沒電流。'], ['Step 2　同一張圖量 V_2。', 'z_{21} = ' + g(r.m) + ' Ω', '就是中間那顆的電壓 ÷ I_1。'], ['Step 3　左邊開路，灌 I_2。', 'z_{22} = ' + g(r.b) + ' + ' + g(r.m) + ' = ' + g(r.b + r.m) + ' Ω；z_{12} = ' + g(r.m) + ' Ω', r.a === r.b ? '左右一樣：這個網路還是<b>對稱</b>的。' : '']],
    answer: (q, r) => 'z_{11} = ' + g(r.a + r.m) + '，z_{12} = z_{21} = ' + g(r.m) + '，z_{22} = ' + g(r.b + r.m) + ' Ω', draw: (ctx, w, h, q, r) => D(ctx, w, h, r, { hi: 1 }) });
  live('#ex-1902', { title: '例題 · 給 z，接上電源和負載（課本 Example 19.2）', givens: [['e192-z', 'z₁₁', 10, 100, 5, 40, ' Ω'], ['e192-a', 'z₁₂ = j', 0, 50, 5, 20, ' Ω'], ['e192-b', 'z₂₁ = j', 0, 50, 5, 30, ' Ω'], ['e192-l', '負載', 0, 100, 5, 10, ' Ω']],
    compute: q => { const z = q['e192-z'], a = q['e192-a'], b = q['e192-b'], l = q['e192-l'], k = b / (50 + l), I1 = 100 / (z + a * k); return { z, a, b, l, k, I1, I2: k * I1 }; },
    question: (q, r) => 'z_{11} = ' + g(r.z) + '、z_{12} = j' + g(r.a) + '、z_{21} = j' + g(r.b) + '、z_{22} = 50 Ω。左邊接 100∠0° V，右邊接 ' + g(r.l) + ' Ω。求 I_1、I_2。', questionEn: (q, r) => 'A two-port has z_{11} = ' + g(r.z) + ' Ω, z_{12} = j' + g(r.a) + ' Ω, z_{21} = j' + g(r.b) + ' Ω, z_{22} = 50 Ω. Port 1 is driven by 100∠0° V and port 2 is terminated in ' + g(r.l) + ' Ω. Find I_1 and I_2.',
    steps: (q, r) => [['Step 1　外面兩條。', 'V_1 = 100；V_2 = -' + g(r.l) + 'I_2', '負號：I_2 是流進網路的。'], ['Step 2　第二條 z。', '-' + g(r.l) + 'I_2 = j' + g(r.b) + 'I_1 + 50I_2 ⇒ I_2 = -j' + g(r.k) + 'I_1', '先把 I_2 用 I_1 表示。'], ['Step 3　第一條 z。', '100 = ' + g(r.z) + 'I_1 + j' + g(r.a) + '(-j' + g(r.k) + 'I_1) = ' + g(r.z + r.a * r.k) + 'I_1', 'j × (-j) = 1。']],
    answer: (q, r) => r.b ? 'I_1 = ' + g(r.I1) + '∠0° A，I_2 = ' + g(r.I2) + '∠-90° A' : 'I_1 = ' + g(r.I1) + ' A，I_2 = 0（z_{21} = 0：左邊完全推不到右邊）' });
  const q = [
    { zh: '求 z 參數時，另一個埠要怎樣？', en: 'To find the z parameters, the other port is:', o: [['開路', 'open-circuited'], ['短路', 'short-circuited'], ['接 1 Ω', 'terminated in 1 Ω'], ['接地', 'grounded']], e: '讓 I = 0，式子剩一項。' },
    { zh: 'z_{12} = ？', en: 'z_{12} is defined as:', o: [['V_1/I_2，I_1 = 0', 'V_1/I_2 with I_1 = 0'], ['V_2/I_1，I_2 = 0', 'V_2/I_1 with I_2 = 0'], ['V_1/I_1，I_2 = 0', 'V_1/I_1 with I_2 = 0'], ['I_1/V_2，V_1 = 0', 'I_1/V_2 with V_1 = 0']], e: '第一個下標是電壓、第二個是電流。' },
    { zh: 'T 型電路左 4 Ω、中 3 Ω、右 0 Ω，z_{11} = ？', en: 'For a T network with 4 Ω, 3 Ω (shunt) and 0 Ω, z_{11} =', o: [['7 Ω', ''], ['4 Ω', ''], ['3 Ω', ''], ['1.71 Ω', '']], e: '左 + 中。Practice 19.1。' },
    { zh: '同一題，z_{22} = ？', en: 'For the same network, z_{22} =', o: [['3 Ω', ''], ['7 Ω', ''], ['4 Ω', ''], ['0', '']], e: '右 + 中 = 0 + 3。' },
    { zh: '雙埠「互易」的意思是？', en: 'A two-port is reciprocal if:', o: [['z_{12} = z_{21}', ''], ['z_{11} = z_{22}', ''], ['z_{12} = 0', ''], ['z_{11} = z_{12}', '']], e: 'z_{11} = z_{22} 叫對稱。' },
    { zh: '哪種電路「不」一定互易？', en: 'Which network is not necessarily reciprocal?', o: [['有相依電源的', 'one with dependent sources'], ['只有 R 的', 'R only'], ['只有 L、C 的', 'L and C only'], ['R、L、C 都有的', 'R, L and C']], e: 'Problem 19.6：20 和 24。' },
    { zh: 'z_{21} 的單位？', en: 'The unit of z_{21} is:', o: [['Ω', ''], ['S', ''], ['沒有單位', 'dimensionless'], ['V', '']], e: '電壓 ÷ 電流。' },
    { zh: '負載 R_L 接在 port 2，V_2 = ？', en: 'With a load R_L at port 2, V_2 =', o: [['-I_2R_L', ''], ['I_2R_L', ''], ['I_1R_L', ''], ['z_{22}R_L', '']], e: 'I_2 是流進網路的方向。' },
    { zh: '哪個電路沒有 z 參數？', en: 'Which has no z parameters?', o: [['理想變壓器', 'an ideal transformer'], ['T 型電阻', 'a resistive T'], ['Π 型電阻', 'a resistive Π'], ['一顆並聯電阻', 'a single shunt resistor']], e: '電壓不能用電流表示。只有一顆「串聯」電阻的也沒有。' },
    { zh: '只有一顆並聯 10 Ω 的雙埠，z_{11}、z_{12} = ？', en: 'For a single 10-Ω shunt element, z_{11} and z_{12} are:', o: [['10、10 Ω', ''], ['10、0 Ω', ''], ['0、10 Ω', ''], ['20、10 Ω', '']], e: 'RQ 19.1。T 型兩隻手都是 0。' }
  ]; q.end = ['全對！看到 T 型就直接讀。', '不錯，錯的回去看「哪一顆沒電流」。', '先回故事看一次 Example 19.1。']; B.Q(q);
})();
