/* 電路學 CH16 PART 3（16.4 轉移函數）互動：#cv-tf 同一個 H、換輸入；可改數字例題 16.7、16.9；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15; if (!E || !B) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, g, pm, live, M } = B, $ = id => document.getElementById(id), e = Math.exp;
  if ($('cv-tf')) {
    const s = { x: 'd', a: 1, w: 3 };
    const X = { d: ['δ(t)', '1', null], u: ['u(t)', '1/s', () => 1], e: ['e^{-t}u(t)', '1/(s + 1)', t => e(-t)], s: ['sin 2t u(t)', '2/(s^2 + 4)', t => Math.sin(2 * t)] };
    const st = Stage($('cv-tf'), { animate: false, ratio: .5, minH: 270, maxH: 350, draw(ctx, w, h) {
      const k = s.a * s.a + s.w * s.w, H = t => k / s.w * e(-s.a * t) * Math.sin(s.w * t), x = X[s.x][2], N = 240, d = 8 / N, y = [];
      for (let i = 0; i <= N; i++) { let v = 0; if (!x) v = H(i * d); else for (let j = 0; j < i; j++) v += H((j + .5) * d) * x((i - j - .5) * d) * d; y.push(v); }
      const wd = (w - 90) / 2, yf = t => y[Math.min(N, Math.round(t / d))]; let hi = .3, lo = -.05; y.forEach(v => { hi = Math.max(hi, v); lo = Math.min(lo, v); });
      const P1 = ax(ctx, { x: 34, y: 40, w: wd, h: h - 66, X: [0, 8], Y: [-1.2, 1.3], xt: [2, 4, 6], yt: [1], yl: '輸入 x(t)' }).axes(); if (x) P1.line(x, C['p-real'] || C.ink, 2.4); else P1.poly([[0, 0], [0, 1]], C['p-real'] || C.ink, 5);
      const P2 = ax(ctx, { x: 74 + wd, y: 40, w: wd, h: h - 66, X: [0, 8], Y: [lo * 1.15, hi * 1.15], xt: [2, 4, 6], yt: [Number(g(hi, 2))], yl: '輸出 y(t)' }).axes(); P2.line(yf, C.accent, 2.6);
      $('tf-h').innerHTML = M('[[' + g(k, 3) + '|s^2 + ' + g(2 * s.a, 3) + 's + ' + g(k, 3) + ']]'); $('tf-x').innerHTML = M(X[s.x][1]); setText('tf-p', g(-s.a, 3) + ' ± j' + g(s.w, 3)); setText('tf-y', x ? 'H(s) × X(s)' : 'H(s) 本人');
    } });
    B.seg('tf-i', v => { s.x = v; st.redraw(); });
    [['a', 'tf-a'], ['w', 'tf-w']].forEach(([k, id]) => bindRange(id, v => g(v, 3), v => { s[k] = v; st.redraw(); }));
  }

  live('#ex-1607', { title: '例題 · 從輸入、輸出找 H（課本 Example 16.7）', givens: [['e167-k', '輸出大小', 1, 20, 1, 10, ''], ['e167-w', '輸出頻率', 1, 8, 1, 4, ' rad/s']],
    compute: q => ({ k: q['e167-k'], w: q['e167-w'] }),
    question: (q, r) => '線性系統輸入 x(t) = e^{-t}u(t)，輸出 y(t) = ' + g(r.k) + 'e^{-t} cos ' + g(r.w) + 't u(t)。求 H(s) 和 h(t)。', questionEn: (q, r) => 'The output of a linear system is y(t) = ' + g(r.k) + 'e^{-t} cos ' + g(r.w) + 't u(t) when the input is x(t) = e^{-t}u(t). Find the transfer function of the system and its impulse response.',
    steps: (q, r) => [['Step 1　兩個都轉換。', 'X = [[1|s + 1]]；Y = [[' + g(r.k) + '(s + 1)|(s + 1)^2 + ' + g(r.w * r.w) + ']]', ''], ['Step 2　相除。', 'H = [[Y|X]] = [[' + g(r.k) + '(s + 1)^2|(s + 1)^2 + ' + g(r.w * r.w) + ']]', '除以 1/(s + 1) = 乘 (s + 1)。'], ['Step 3　上下同次數，先拆。', 'H = ' + g(r.k) + ' - [[' + g(r.k * r.w * r.w) + '|(s + 1)^2 + ' + g(r.w * r.w) + ']]', '分子加一個、減一個 ' + g(r.w * r.w) + '。'], ['Step 4　湊 sin。', g(r.k * r.w * r.w) + ' = ' + g(r.k * r.w) + ' × ' + g(r.w), '常數 ' + g(r.k) + ' 變成 ' + g(r.k) + 'δ(t)。']],
    answer: (q, r) => 'h(t) = ' + g(r.k) + 'δ(t) - ' + g(r.k * r.w) + 'e^{-t} sin ' + g(r.w) + 't u(t)',
    draw: (ctx, w, h, q, r) => { const f = t => -r.k * r.w * e(-t) * Math.sin(r.w * t), m = r.k * r.w; const P = ax(ctx, { x: 52, y: 28, w: w - 72, h: h - 50, X: [0, 5], Y: [-m, m], xt: [1, 2, 3, 4], yt: [0], yl: 'h(t)' }).axes(); P.line(f); P.poly([[0, 0], [0, m * .95]], C.ink, 4); P.txt(.12, m * .8, g(r.k) + 'δ(t)', C.ink); } });

  live('#ex-1609', { title: '例題 · 從電路求 H、h、步階響應（課本 Example 16.9）', givens: [['e169-l', '電感 L', .2, 4, .2, 1, ' H'], ['e169-v', '步階大小', 1, 30, 1, 1, ' V']],
    compute: q => { const L = q['e169-l'], V = q['e169-v']; return { L, V, p: 1.5 / L }; },
    question: (q, r) => '三個電阻都是 1 Ω，電感 ' + g(r.L) + ' H。求 (a) H = V_o/V_i、(b) h(t)、(c) v_i = ' + g(r.V) + 'u(t) V 時的 v_o(t)。', questionEn: (q, r) => 'For the circuit with 1-Ω resistors and L = ' + g(r.L) + ' H, find (a) H(s) = V_o/V_i, (b) the impulse response, (c) the response when v_i(t) = ' + g(r.V) + 'u(t) V.',
    steps: (q, r) => [['Step 1　階梯法：假設 V_o = 1。', 'I_o = 1 A；V_a = ' + g(r.L) + 's + 1', '右邊 1 Ω 上 1 V，電流就是 1 A。'], ['Step 2　推回電源。', 'V_i = V_a + (V_a + 1) = ' + g(2 * r.L) + 's + 3', '左邊 1 Ω 的電流 = V_a/1 + 1。'], ['Step 3　(a) 倒數。', 'H = [[1|' + g(2 * r.L) + 's + 3]] = [[' + g(.5 / r.L) + '|s + ' + g(r.p) + ']]', ''], ['Step 4　(b)。', 'h(t) = ' + g(.5 / r.L) + 'e^{-' + g(r.p) + 't}u(t)', ''], ['Step 5　(c) 乘 ' + g(r.V) + '/s。', 'V_o = [[' + g(r.V / 3) + '|s]] - [[' + g(r.V / 3) + '|s + ' + g(r.p) + ']]', '最後停在 ' + g(r.V / 3) + ' V：電感變短路，剩電阻分壓。']],
    answer: (q, r) => 'v_o(t) = ' + g(r.V / 3) + '(1 - e^{-' + g(r.p) + 't})u(t) V',
    draw: (ctx, w, h, q, r) => { const f = t => r.V / 3 * (1 - e(-r.p * t)); const P = ax(ctx, { x: 48, y: 28, w: w - 68, h: h - 54, X: [0, 6], Y: [0, r.V / 3 * 1.2], xt: [1, 2, 3, 4, 5], yt: [Number(g(r.V / 3, 3))], yl: 'v_o(t)' }).axes(); P.line(() => r.V / 3, C['ink-3'], 1.3, 0, 6, [4, 4]); P.line(f); } });

  const q = [
    { zh: '轉移函數的定義是？', en: 'The transfer function is defined as:', o: [['Y(s)/X(s)，零初值', 'Y(s)/X(s) with zero initial conditions'], ['X(s)/Y(s)', ''], ['Y(s)X(s)', ''], ['y(t)/x(t)', '']], e: '輸出除以輸入，在 s 域除。' },
    { zh: 'H(s) = 5/(s + 2)，h(t) = ？', en: 'If H(s) = 5/(s + 2), h(t) =', o: [['5e^{-2t}u(t)', ''], ['5e^{2t}u(t)', ''], ['2e^{-5t}u(t)', ''], ['5u(t - 2)', '']], e: '反轉換。' },
    { zh: '輸入 δ(t) 時，X(s) = ？', en: 'For x(t) = δ(t), X(s) =', o: [['1', ''], ['1/s', ''], ['s', ''], ['0', '']], e: '所以 Y = H。' },
    { zh: 'H(s) = I_o/V_i 的單位是？', en: 'The unit of H(s) = I_o/V_i is:', o: [['西門子（導納）', 'siemens (admittance)'], ['歐姆', 'ohms'], ['沒有單位', 'dimensionless'], ['伏特', 'volts']], e: '電流除以電壓。' },
    { zh: '步階響應是 Y(s)，H(s) = ？', en: 'If the unit step response is Y(s), then H(s) =', o: [['sY(s)', ''], ['Y(s)/s', ''], ['Y(s)', ''], ['s^2Y(s)', '']], e: '輸入 1/s，除以 1/s 是乘 s。' },
    { zh: 'H(s) 的 s 換成 jω，得到？', en: 'Replacing s by jω in H(s) gives the:', o: [['頻率響應', 'frequency response'], ['步階響應', 'step response'], ['初值', 'initial value'], ['功率', 'power']], e: 'CH14。' },
    { zh: '階梯法先假設什麼？', en: 'The ladder method begins by assuming:', o: [['輸出 = 1', 'the output equals 1'], ['輸入 = 0', 'the input equals 0'], ['s = 1', ''], ['所有電阻相等', 'equal resistors']], e: '再推回輸入，倒數就是 H。' },
    { zh: '輸入 x(t) = e^{-t}u(t)，H = 1/(s + 2)，Y(s) = ？', en: 'If x(t) = e^{-t}u(t) and H = 1/(s + 2), Y(s) =', o: [['1/[(s + 1)(s + 2)]', ''], ['1/(s + 1) + 1/(s + 2)', ''], ['(s + 2)/(s + 1)', ''], ['1/(s + 3)', '']], e: '相乘。' },
    { zh: 'h(t) 可以在實驗室大概怎麼量？', en: 'How could h(t) be approximated in the lab?', o: [['輸入很窄的脈波，看輸出', 'apply a very narrow pulse and observe the output'], ['輸入直流', 'apply dc'], ['量電阻', 'measure resistance'], ['把電源關掉', 'turn the source off']], e: '窄脈波很像 δ(t)。' },
    { zh: '電路裡電容本來有電壓，還能直接用 Y = HX 嗎？', en: 'If the capacitor is initially charged, is Y = HX the whole answer?', o: [['不行，還要加上初值造成的部分', 'No, add the part due to initial conditions'], ['可以', 'Yes'], ['H 要加倍', 'Double H'], ['看頻率', 'It depends on frequency']], e: 'H 的定義就是零初值。' }
  ]; q.end = ['全對！H(s) 是後面兩節的主角。', '不錯，錯的多半是「哪個除哪個」，再看一次定義。', '先回故事看「敲一下」那幾幕。']; B.Q(q);
})();
