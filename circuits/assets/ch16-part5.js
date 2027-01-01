/* 電路學 CH16 PART 5（16.6 穩定、合成）互動：#cv-stb 轉 k 看極點搬家、#cv-syn 挑元件對準目標；可改數字例題 16.13、16.15；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15; if (!E || !B) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, g, pm, live, M } = B, $ = id => document.getElementById(id), e = Math.exp;
  /* k/(s² + bs + c) 的脈衝響應 */
  const imp = (k, b, c) => { const d = b * b / 4 - c, a = b / 2, w = Math.sqrt(Math.abs(d)); return { a, d, w, f: t => Math.abs(d) < 1e-9 ? k * t * e(-a * t) : d < 0 ? k / w * e(-a * t) * Math.sin(w * t) : k / 2 / w * (e((w - a) * t) - e((-w - a) * t)) }; };
  if ($('cv-stb')) {
    const s = { k: 1 };
    const st = Stage($('cv-stb'), { animate: false, ratio: .5, minH: 270, maxH: 350, draw(ctx, w, h) {
      const o = imp(s.k, 4 - s.k, 1), wd = (w - 90) / 2, bad = 4 - s.k <= 1e-9, col = bad ? (C.bad || C['p-real'] || C.ink) : C.accent;
      const P1 = ax(ctx, { x: 24, y: 34, w: wd, h: h - 60, X: [-4, 2], Y: [-2, 2], xt: [-3, -2, -1, 1], yt: [], xl: 'σ', yl: 'jω' }); ctx.globalAlpha = .1; ctx.fillStyle = C.accent; ctx.fillRect(24, 34, P1.PX(0) - 24, h - 60); ctx.globalAlpha = 1; P1.axes();
      if (o.d < 0) { P1.pole(-o.a, o.w, col); P1.pole(-o.a, -o.w, col); } else { P1.pole(-o.a + o.w, 0, col); P1.pole(-o.a - o.w, 0, col); }
      let m = .3; for (let i = 0; i <= 160; i++) m = Math.max(m, Math.abs(o.f(i / 10))); m = Math.min(m, 12);
      ax(ctx, { x: 66 + wd, y: 34, w: wd, h: h - 60, X: [0, 16], Y: [-m * 1.1, m * 1.1], xt: [4, 8, 12], yt: [], yl: 'h(t)' }).axes().line(t => Math.max(-m * 1.1, Math.min(m * 1.1, o.f(t))), col, 2.4);
      setText('st-p', o.d < 0 ? g(-o.a, 3) + ' ± j' + g(o.w, 3) : g(-o.a + o.w, 3) + '、' + g(-o.a - o.w, 3)); setText('st-r', Math.abs(4 - s.k) < 1e-9 ? '一直晃（振盪器）' : bad ? '不穩定，越來越大' : '穩定，最後安靜'); $('st-h').innerHTML = M('[[' + g(s.k) + '|s^2' + pm(4 - s.k, 3) + 's + 1]]');
    } });
    bindRange('st-k', v => g(v, 3), v => { s.k = v; st.redraw(); });
  }
  if ($('cv-syn')) {
    const s = { R: 5, L: .5, C: 200 };
    const st = Stage($('cv-syn'), { animate: false, ratio: .42, minH: 230, maxH: 300, draw(ctx, w, h) {
      const c = s.C / 1000, b = 1 / s.R / c, k = 1 / s.L / c, T = imp(10, 3, 10), N = imp(k, b, k), ok = Math.abs(b - 3) < .08 && Math.abs(k - 10) < .3; let m = 2.4; for (let i = 0; i < 100; i++) m = Math.max(m, N.f(i / 25)); m = Math.min(m, 7);
      const P = ax(ctx, { x: 40, y: 32, w: w - 60, h: h - 58, X: [0, 4], Y: [-m * .75, m * 1.1], xt: [1, 2, 3, 4], yt: [], yl: 'h(t)' }).axes(); P.line(T.f, C.ink, 2, 0, 4, [6, 4]); P.line(N.f, C.accent, 2.7);
      labelCJK(ctx, w - 18, 13, '虛線＝目標　綠＝你的電路', C['ink-2'], 11, 'right'); $('sy-h').innerHTML = M('[[' + g(k, 3) + '|s^2 + ' + g(b, 3) + 's + ' + g(k, 3) + ']]'); setText('sy-r', ok ? '對準了！' : (Math.abs(b - 3) >= .08 ? '先用 C 對 s 項（要 3）' : '再用 L 對常數（要 10）'));
    } });
    [['R', 'sy-R', ' Ω'], ['C', 'sy-C', ' mF'], ['L', 'sy-L', ' H']].forEach(([k, id, u]) => bindRange(id, v => g(v, 4) + u, v => { s[k] = v; st.redraw(); }));
  }

  live('#ex-1613', { title: '例題 · k 多大會不穩定（課本 Example 16.13）', givens: [['e1613-r', 'R', 1, 10, 1, 2, ' Ω'], ['e1613-c', 'C', .1, 2, .1, .5, ' F'], ['e1613-k', 'k', 0, 30, .5, 3, '']],
    compute: q => { const R = q['e1613-r'], c = q['e1613-c'], k = q['e1613-k']; return { R, c, k, p: (k - 2 * R) / (R * R * c) }; },
    question: (q, r) => '兩個 R = ' + g(r.R) + ' Ω、C = ' + g(r.c) + ' F，相依電壓源 kI_1，k = ' + g(r.k) + '。穩定嗎？k 的範圍是？', questionEn: (q, r) => 'Determine the values of k for which the circuit is stable (R = ' + g(r.R) + ' Ω, C = ' + g(r.c) + ' F). Is it stable for k = ' + g(r.k) + '?',
    steps: (q, r) => [['Step 1　兩個網目。', '(R + [[1|sC]])I_1 - [[1|sC]]I_2 = V_i；-(k + [[1|sC]])I_1 + (R + [[1|sC]])I_2 = 0', ''], ['Step 2　行列式 = 0 就是極點。', 'Δ = R^2 + [[2R - k|sC]] = 0', ''], ['Step 3　解極點。', 'p = [[k - 2R|R^2C]] = ' + g(r.p), ''], ['Step 4　要在左半平面。', 'k &lt; 2R = ' + g(2 * r.R), Math.abs(r.p) < 1e-9 ? '剛好在原點：臨界，不算穩定。' : r.p < 0 ? '現在 k 比較小，極點在左邊。' : '現在 k 太大，極點跑到右邊。']],
    answer: (q, r) => 'k &lt; ' + g(2 * r.R) + ' 才穩定；k = ' + g(r.k) + (r.p < -1e-9 ? ' → 穩定' : ' → 不穩定'),
    draw: (ctx, w, h, q, r) => { const m = Math.max(3, Math.abs(r.p) * 1.2), P = ax(ctx, { x: 24, y: 30, w: w - 48, h: h - 54, X: [-m, m], Y: [-1, 1], xt: [], yt: [], xl: 'σ', yl: 'jω' }); ctx.globalAlpha = .1; ctx.fillStyle = C.accent; ctx.fillRect(24, 30, P.PX(0) - 24, h - 54); ctx.globalAlpha = 1; P.axes(); P.pole(r.p, 0); P.txt(r.p, .3, g(r.p, 3), C.accent, 13, 'center'); } });

  live('#ex-1615', { title: '例題 · 給 H 找 L、C（課本 Example 16.15）', givens: [['e1615-b', 's 項係數', 1, 10, .5, 3, ''], ['e1615-c', '常數項', 1, 40, 1, 10, ''], ['e1615-r', '選 R', 1, 20, 1, 5, ' Ω']],
    compute: q => { const b = q['e1615-b'], c = q['e1615-c'], R = q['e1615-r'], Cc = 1 / R / b; return { b, c, R, Cc, L: 1 / c / Cc }; },
    question: (q, r) => '用「L 串聯、R 和 C 並聯輸出」的電路實現 H(s) = [[' + g(r.c) + '|s^2 + ' + g(r.b) + 's + ' + g(r.c) + ']]，R = ' + g(r.R) + ' Ω。求 L、C。', questionEn: (q, r) => 'Given H(s) = V_o/V_i = ' + g(r.c) + '/(s^2 + ' + g(r.b) + 's + ' + g(r.c) + '), realize the function using the circuit. Select R = ' + g(r.R) + ' Ω and find L and C.',
    steps: (q, r) => [['Step 1　符號算出電路的 H。', 'H = [[1/LC|s^2 + s/RC + 1/LC]]', '最高次係數先變成 1。'], ['Step 2　比 s 項。', '[[1|RC]] = ' + g(r.b) + ' ⇒ C = ' + g(r.Cc * 1000) + ' mF', ''], ['Step 3　比常數。', '[[1|LC]] = ' + g(r.c) + ' ⇒ L = ' + g(r.L) + ' H', ''], ['Step 4　換一個 R 看看。', 'R 變大 → C 變小、L 變大', '同一個 H 有很多組元件都做得到。']],
    answer: (q, r) => 'L = ' + g(r.L) + ' H、C = ' + g(r.Cc * 1000) + ' mF',
    draw: (ctx, w, h, q, r) => { const o = imp(r.c, r.b, r.c); let hi = .2, lo = 0; for (let i = 0; i < 120; i++) { const v = o.f(i / 24); hi = Math.max(hi, v); lo = Math.min(lo, v); } ax(ctx, { x: 48, y: 28, w: w - 68, h: h - 54, X: [0, 5], Y: [lo * 1.2, hi * 1.2], xt: [1, 2, 3, 4], yt: [], yl: 'h(t)' }).axes().line(o.f); } });

  const q = [
    { zh: '電路穩定的條件是？', en: 'A circuit is stable when:', o: [['極點都在左半平面', 'all poles lie in the left half plane'], ['零點都在左半平面', 'all zeros lie in the left half plane'], ['極點都在右半平面', 'all poles lie in the right half plane'], ['沒有極點', 'there are no poles']], e: '實部要是負的。' },
    { zh: 'H = 1/[(s + 1)(s - 2)] 穩定嗎？', en: 'Is H = 1/[(s + 1)(s - 2)] stable?', o: [['不穩定', 'No'], ['穩定', 'Yes'], ['看輸入', 'It depends on the input'], ['看零點', 'It depends on the zeros']], e: '極點 +2 在右邊。一個壞就全壞。' },
    { zh: '只有 R、L、C 的電路會不穩定嗎？', en: 'Can a circuit of only R, L and C be unstable?', o: [['不會', 'No'], ['會', 'Yes'], ['電感太大時會', 'When L is large'], ['電阻太小時會', 'When R is small']], e: '沒有元件會產生能量。' },
    { zh: 's^2 + (4 - k)s + 1 穩定的條件是？', en: 's^2 + (4 - k)s + 1 is stable when:', o: [['k &lt; 4', 'k less than 4'], ['k &gt; 4', 'k greater than 4'], ['k = 4', ''], ['任何 k', 'any k']], e: 's 項係數要大於 0。' },
    { zh: '極點剛好 ±j5，響應會？', en: 'With poles exactly at ±j5, the response:', o: [['一直晃、大小不變', 'oscillates with constant amplitude'], ['衰減', 'decays'], ['變大', 'grows'], ['是 0', 'is zero']], e: '振盪器就是要這個。' },
    { zh: '合成（synthesis）是？', en: 'Network synthesis is:', o: [['給 H(s) 找電路', 'finding a circuit for a given H(s)'], ['給電路找 H(s)', 'finding H(s) of a circuit'], ['求初值', 'finding initial conditions'], ['化簡電阻', 'combining resistors']], e: '跟分析相反。' },
    { zh: '合成的答案？', en: 'The answer to a synthesis problem:', o: [['可能不只一個', 'may not be unique'], ['一定唯一', 'is unique'], ['一定沒有', 'does not exist'], ['一定兩個', 'is always two']], e: '元件可以自己挑一個。' },
    { zh: '1/(LC) = 10、C = 0.1 F，L = ？', en: 'If 1/(LC) = 10 and C = 0.1 F, L =', o: [['1 H', ''], ['100 H', ''], ['0.01 H', ''], ['10 H', '']], e: '1/(10 × 0.1) = 1。' },
    { zh: '電容的導納是？', en: 'The admittance of a capacitor is:', o: [['sC', ''], ['1/(sC)', ''], ['C/s', ''], ['s/C', '']], e: '阻抗的倒數。' },
    { zh: '用運放合成最大的好處？', en: 'The main advantage of op-amp realization is:', o: [['不需要電感', 'no inductors needed'], ['不需要電源', 'no supply needed'], ['一定不穩定', 'always unstable'], ['不需要電容', 'no capacitors needed']], e: '電感又大又貴。' }
  ]; q.end = ['全對！CH16 走完了，去章末練習題驗收。', '不錯，錯的題回去轉一次 k 的滑桿。', '先回故事看「極點搬家」那幾幕。']; B.Q(q);
})();
