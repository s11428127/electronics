/* 電路學 CH15 PART 1（15.1–15.3）互動：#cv-area 面積機器、#cv-prop 性質播放器、#cv-per 週期疊加、#cv-fvt 終值定理看極點；可改數字例題 15.3、15.5、15.7；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15; if (!E || !B) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, seg, integ, g, pm, live } = B;
  const $ = id => document.getElementById(id);
  const u = (t, a) => t >= (a || 0) ? 1 : 0;

  /* ── 面積機器：F(s) = f(t)e^{-st} 底下的面積 ── */
  if ($('cv-area')) {
    const FN = { u: [t => 1, s => 1 / s, '1/s'], e: [t => Math.exp(-t), s => 1 / (s + 1), '1/(s + 1)'], s: [t => Math.sin(2 * t), s => 2 / (s * s + 4), '2/(s² + 4)'], t: [t => t, s => 1 / (s * s), '1/s²'] };
    let k = 'u', s = 1;
    const st = Stage($('cv-area'), { animate: false, ratio: .5, minH: 260, maxH: 340, draw(ctx, w, h) {
      const f = FN[k], T = 6, ymax = k === 't' ? 2.4 : 1.25, ymin = k === 's' ? -1.1 : 0;
      const P = ax(ctx, { x: 34, y: 28, w: w - 54, h: h - 56, X: [0, T], Y: [ymin, ymax], xt: [0, 1, 2, 3, 4, 5, 6], yt: [1] });
      const p = t => f[0](t) * Math.exp(-s * t);
      P.fill(p, C.accent, 0, T, .25); P.axes(); P.line(f[0], C['ink-3'], 1.6, 0, T, [5, 4]); P.line(t => Math.exp(-s * t), C.ink, 1.3); P.line(p, C.accent, 2.6);
      labelCJK(ctx, w - 18, 16, '灰虛線 f(t)　黑線 e<sup>−st</sup>　綠線＝相乘', C['ink-2'], 11, 'right');
      setText('ar-f', f[2]); setText('ar-v', g(f[1](s), 4));
    } });
    seg('ar-seg', v => { k = v; st.redraw(); });
    bindRange('ar-s', v => g(v, 3), v => { s = v; st.redraw(); });
  }

  /* ── 性質播放器 ── */
  if ($('cv-prop')) {
    let k = 'shift', a = 1.5;
    const base = t => t < 0 ? 0 : t * Math.exp(1 - t);
    const DEF = { shift: [t => base(t - a), 'f(t − a)u(t − a)', 'e<sup>−as</sup>F(s)', '整個往右搬 a 秒，形狀完全沒變。'], freq: [t => base(t) * Math.exp(-a * t), 'e<sup>−at</sup>f(t)', 'F(s + a)', '越後面壓得越扁：多了一個衰減的外殼。'],
      scale: [t => base(a * t), 'f(at)', '(1/a)F(s/a)', a => a > 1 ? 'a > 1：時間壓縮，波形變窄。' : a < 1 ? 'a &lt; 1：時間拉長，波形變寬。' : 'a = 1：沒變。'] };
    const st = Stage($('cv-prop'), { animate: false, ratio: .45, minH: 230, maxH: 310, draw(ctx, w, h) {
      const P = ax(ctx, { x: 30, y: 26, w: w - 48, h: h - 52, X: [0, 8], Y: [0, 1.15], xt: [0, 1, 2, 3, 4, 5, 6, 7, 8], yt: [1] }).axes();
      P.line(base, C['ink-3'], 1.7, 0, 8, [5, 4]); P.fill(DEF[k][0], C.accent, 0, 8, .15); P.line(DEF[k][0], C.accent, 2.7);
      labelCJK(ctx, w - 18, 14, '虛線：原本的 f(t)　綠線：變過的', C['ink-2'], 11, 'right');
      setText('pr-t', DEF[k][1]); $('pr-t').innerHTML = DEF[k][1]; $('pr-s').innerHTML = DEF[k][2]; const m = DEF[k][3]; $('pr-m').innerHTML = typeof m === 'function' ? m(a) : m;
    } });
    seg('pr-seg', v => { k = v; st.redraw(); });
    bindRange('pr-a', v => g(v, 3), v => { a = v; st.redraw(); });
  }

  /* ── 週期函數：一個一個疊上去 ── */
  if ($('cv-per')) {
    let n = 1;
    const F1 = s => 2 * (1 - Math.exp(-s) - s * Math.exp(-s)) / (s * s);
    const st = Stage($('cv-per'), { animate: false, ratio: .36, minH: 200, maxH: 260, draw(ctx, w, h) {
      const P = ax(ctx, { x: 30, y: 26, w: w - 48, h: h - 52, X: [0, 12], Y: [0, 2.3], xt: [0, 2, 4, 6, 8, 10, 12], yt: [2], yl: 'f(t)' });
      for (let i = 0; i < 6; i++) { const on = i < n, c = i === n - 1 ? C.accent : on ? C.ink : C.line; if (on) P.fill(t => 2 * (t - 2 * i), c, 2 * i, 2 * i + .999, .16); P.poly([[2 * i, 0], [2 * i + 1, 2], [2 * i + 1, 0], [2 * i + 2, 0]], c, on ? 2.5 : 1.5, on ? [] : [4, 4]); }
      P.axes(); let sum = 0; for (let i = 0; i < n; i++) sum += F1(1) * Math.exp(-2 * i);
      $('pe-e').innerHTML = 'F<sub>1</sub>(1' + (n > 1 ? ' + e<sup>−2s</sup>' : '') + (n > 2 ? ' + e<sup>−4s</sup>' : '') + (n > 3 ? ' + ⋯' : '') + ')'; setText('pe-v', g(sum, 5)); setText('pe-x', g(F1(1) / (1 - Math.exp(-2)), 5));
    } });
    bindRange('pe-n', v => v + ' 個', v => { n = v; st.redraw(); });
  }

  /* ── 終值定理：先看極點 ── */
  if ($('cv-fvt')) {
    let a = -1, b = 3;
    const st = Stage($('cv-fvt'), { animate: false, ratio: .5, minH: 260, maxH: 330, draw(ctx, w, h) {
      const n = w < 520, pw = n ? w * .36 : w * .32;
      ctx.globalAlpha = .1; ctx.fillStyle = C.accent; const P = ax(ctx, { x: 18, y: 30, w: pw, h: h - 60, X: [-3, 1.5], Y: [-5.5, 5.5], xl: 'σ', yl: 'jω' });
      ctx.fillRect(18, 30, P.PX(0) - 18, h - 60); ctx.globalAlpha = 1; P.axes(); P.pole(a, b); if (b) P.pole(a, -b); P.pole(0, 0, C.ink);
      const x = pw + 58, Q = ax(ctx, { x, y: 30, w: w - x - 16, h: h - 60, X: [0, 6], Y: [-1, 3], xt: [2, 4, 6], yt: [1], yl: 'f(t)' }).axes();
      Q.line(t => 1, C['ink-3'], 1.2, 0, 6, [4, 4]); Q.line(t => 1 - Math.exp(a * t) * Math.cos(b * t), C.accent, 2.6);
      const ok = a < 0; setText('fv-r', ok ? '可以用：f(∞) = 1' : a === 0 ? (b ? '不能用：在虛軸上，一直晃' : '不能用：極點疊在原點') : '不能用：越來越大'); $('fv-r').style.color = ok ? C.accent : C['p-real'] || C.ink;
    } });
    bindRange('fv-a', v => g(v, 3), v => { a = v; st.redraw(); }); bindRange('fv-b', v => '±j' + g(v, 3), v => { b = v; st.redraw(); });
  }

  live('#ex-153', { title: '例題 · 線性：一項一項查表（課本 Example 15.3）', givens: [['e3-a', 'δ(t) 前面', 0, 5, 1, 1], ['e3-b', 'u(t) 前面', 0, 8, 1, 2], ['e3-c', 'e^{-at} 前面（減）', 0, 8, 1, 3], ['e3-d', 'a', 0.5, 6, .5, 2]],
    compute: q => ({ A: q['e3-a'], B: q['e3-b'], K: q['e3-c'], a: q['e3-d'] }),
    question: (q, r) => '求 f(t) = ' + r.A + 'δ(t) + ' + r.B + 'u(t) - ' + r.K + 'e^{-' + r.a + 't}u(t) 的拉普拉斯轉換。', questionEn: (q, r) => 'Obtain the Laplace transform of f(t) = ' + r.A + 'δ(t) + ' + r.B + 'u(t) - ' + r.K + 'e^{-' + r.a + 't}u(t).',
    steps: (q, r) => { const p = r.A * r.a + r.B - r.K, z = r.B * r.a; return [['Step 1　查三個基本款。', 'δ(t) → 1、u(t) → [[1|s]]、e^{-' + r.a + 't} → [[1|s + ' + r.a + ']]', '係數照抄。'], ['Step 2　相加。', 'F(s) = ' + r.A + ' + [[' + r.B + '|s]] - [[' + r.K + '|s + ' + r.a + ']]', '寫到這裡就算對了。'],
      ['Step 3　通分。', 'F(s) = [[' + (r.A ? (r.A === 1 ? '' : r.A) + 's^2 + ' : '') + '(' + g(p) + ')s + ' + g(z) + '|s(s + ' + r.a + ')]]', r.A ? 'δ 還在：分子和分母同次數。' : '沒有 δ：分子次數比分母小。'], ['Step 4　初值檢查。', 'u 和 e 的部分在 t = 0：' + r.B + ' - ' + r.K + ' = ' + g(r.B - r.K), 'δ 那項要先拿掉，才能用初值定理。']]; },
    answer: (q, r) => 'F(s) = ' + r.A + ' + ' + r.B + '/s - ' + r.K + '/(s + ' + r.a + ')',
    draw: (ctx, w, h, q, r) => { const m = Math.max(1, Math.abs(r.B), Math.abs(r.B - r.K), r.A), P = ax(ctx, { x: 40, y: 28, w: w - 60, h: h - 54, X: [0, 4], Y: [Math.min(0, (r.B - r.K) * 1.15), m * 1.2], xt: [1, 2, 3, 4], yt: [r.B], yl: 'f(t)' }).axes(); P.line(t => r.B - r.K * Math.exp(-r.a * t)); if (r.A) { P.poly([[0, 0], [0, r.A]], C.ink, 3); labelCJK(ctx, P.PX(0) + 8, P.PY(r.A) + 4, '↑ ' + r.A + 'δ(t)', C.ink, 11, 'left', '700'); } } });

  live('#ex-155', { title: '例題 · 方波的轉換（課本 Example 15.5）', givens: [['e5-a', '高度', 1, 20, 1, 10], ['e5-b', '開始時間', 0, 5, .5, 2, ' s'], ['e5-c', '持續多久', .5, 5, .5, 1, ' s']],
    compute: q => ({ A: q['e5-a'], a: q['e5-b'], b: q['e5-b'] + q['e5-c'] }),
    question: (q, r) => 'g(t) 在 ' + r.a + ' 秒到 ' + r.b + ' 秒之間是 ' + r.A + '，其他時間是 0。求 G(s)。', questionEn: (q, r) => 'g(t) equals ' + r.A + ' for ' + r.a + ' < t < ' + r.b + ' s and zero elsewhere. Find G(s).'.replace('<', '&lt;'),
    steps: (q, r) => [['Step 1　寫成步階相減。', 'g(t) = ' + r.A + '[u(t' + (r.a ? ' - ' + r.a : '') + ') - u(t - ' + r.b + ')]', '一個打開、一個關掉。'], ['Step 2　時移性質。', 'u(t - a) → [[e^{-as}|s]]', r.a ? '晚幾秒就乘幾秒的 e^{-as}。' : '從 0 開始：e^{0} = 1，前面那項沒有 e。'], ['Step 3　代進去。', 'G(s) = [[' + r.A + '|s]] (' + (r.a ? 'e^{-' + r.a + 's}' : '1') + ' - e^{-' + r.b + 's})', ''], ['Step 4　用面積檢查。', 'G(0) = 面積 = ' + r.A + ' × ' + g(r.b - r.a) + ' = ' + g(r.A * (r.b - r.a)), 's = 0 時 e^{-st} = 1，F(0) 就是 f(t) 的總面積。']],
    answer: (q, r) => 'G(s) = (' + r.A + '/s)(' + (r.a ? 'e^{-' + r.a + 's}' : '1') + ' - e^{-' + r.b + 's})',
    draw: (ctx, w, h, q, r) => { const P = ax(ctx, { x: 36, y: 28, w: w - 56, h: h - 54, X: [0, 10], Y: [0, 22], xt: [0, 2, 4, 6, 8, 10], yt: [10, 20], yl: 'g(t)' }); P.fill(t => r.A, C.accent, r.a, r.b, .2); P.axes(); P.poly([[0, 0], [r.a, 0], [r.a, r.A], [r.b, r.A], [r.b, 0], [10, 0]]); } });

  live('#ex-157', { title: '例題 · 初值與終值（課本 Practice 15.7 的樣子）', givens: [['e7-k', 's^2 的係數', 0, 10, 1, 6], ['e7-c', '常數項', 0, 20, 1, 5], ['e7-p', '極點 p', -4, 3, .5, -2]],
    compute: q => { const k = q['e7-k'], c = q['e7-c'], p = q['e7-p']; return { k, c, p, ok: p < 0, inf: p ? c / (-p * 3) : NaN }; },
    question: (q, r) => 'G(s) = [[' + r.k + 's^2 + ' + r.c + '|s(s' + (r.p ? pm(-r.p) : '') + ')(s + 3)]]，求 g(0) 和 g(∞)。', questionEn: (q, r) => 'Find the initial and final values of g(t) if G(s) = (' + r.k + 's^2 + ' + r.c + ')/[s(s' + (r.p ? pm(-r.p) : '') + ')(s + 3)].',
    steps: (q, r) => [['Step 1　先乘 s。', 'sG(s) = [[' + r.k + 's^2 + ' + r.c + '|(s' + (r.p ? pm(-r.p) : '') + ')(s + 3)]]', '分母的 s 約掉。'], ['Step 2　初值：s → ∞。', 'g(0) = [[' + r.k + 's^2|s^2]] = ' + r.k, '只看最高次的係數。'], ['Step 3　檢查極點。', '極點：0、' + g(r.p) + '、-3', r.ok ? '除了 s = 0（單一），其他都在左半平面 → 可以用終值定理。' : r.p === 0 ? '<b>s = 0 是重極點</b>：g(t) 會有 t 的項，一直往上，沒有終值。' : '<b>極點 +' + r.p + ' 在右半平面</b>：e^{' + r.p + 't} 會爆掉，沒有終值。'], ['Step 4　終值：s → 0。', r.ok ? 'g(∞) = [[' + r.c + '|(' + g(-r.p) + ')(3)]] = ' + g(r.inf) : 'g(∞) 不存在', r.ok ? '' : '硬代 s = 0 會得到一個數字，但那是假的。']],
    answer: (q, r) => 'g(0) = ' + r.k + '、g(∞) ' + (r.ok ? '= ' + g(r.inf) : '不存在'),
    draw: (ctx, w, h, q, r) => { let f; const { k, c, p } = r; const N = s => k * s * s + c; if (p === 0) f = t => { const C3 = N(-3) / 9, A = c / 3, D = k - C3; return A * t + D + C3 * Math.exp(-3 * t); }; else if (p === -3) f = t => { const A = c / 9, Bb = N(-3) / -3, D = k - A; return A + D * Math.exp(-3 * t) + Bb * t * Math.exp(-3 * t); }; else f = t => c / (-p * 3) + N(p) / (p * (p + 3)) * Math.exp(p * t) + N(-3) / (-3 * (-3 - p)) * Math.exp(-3 * t);
      let lo = 0, hi = 1; for (let i = 0; i <= 60; i++) { const v = f(i / 12); if (p <= 0) { lo = Math.min(lo, v); hi = Math.max(hi, v); } } if (p > 0) { hi = Math.max(12, k * 2.5); } const P = ax(ctx, { x: 40, y: 28, w: w - 60, h: h - 54, X: [0, 5], Y: [lo * 1.1, hi * 1.15], xt: [1, 2, 3, 4, 5], yt: [k], yl: 'g(t)' }).axes(); if (r.ok) P.line(t => r.inf, C['ink-3'], 1.3, 0, 5, [4, 4]); P.line(f); P.dot(0, k); } });

  const q = [
    { zh: '拉普拉斯轉換的定義是？', en: 'The Laplace transform of f(t) is defined as:', o: [['∫_{0^{-}}^{∞} f(t)e^{-st} dt', ''], ['∫_{0^{-}}^{∞} f(t)e^{st} dt', ''], ['∫_{0}^{1} f(t)e^{-st} dt', ''], ['f(t)e^{-st}', '']], e: '乘上會衰減的 e^{-st}，從 0 積到 ∞。' },
    { zh: 'e^{-3t}u(t) 的轉換是？', en: 'The Laplace transform of e^{-3t}u(t) is:', o: [['1/(s + 3)', ''], ['1/(s - 3)', ''], ['3/s', ''], ['e^{-3s}/s', '']], e: 'e^{-at} ⇔ 1/(s + a)。' },
    { zh: 'δ(t) 的轉換是？', en: 'The Laplace transform of δ(t) is:', o: [['1', ''], ['0', ''], ['1/s', ''], ['s', '']], e: '篩選性質：只留 e^{0} = 1。' },
    { zh: 'e^{-2t} cos 3t 的轉換是？', en: 'The Laplace transform of e^{-2t} cos 3t is:', o: [['(s + 2)/[(s + 2)^2 + 9]', ''], ['s/[(s + 2)^2 + 9]', ''], ['3/[(s + 2)^2 + 9]', ''], ['(s + 2)/(s^2 + 9)', '']], e: '頻移：<b>每一個</b> s 都換成 s + 2，分子也要。' },
    { zh: '5[u(t - 1) - u(t - 4)] 的轉換是？', en: 'The Laplace transform of 5[u(t - 1) - u(t - 4)] is:', o: [['(5/s)(e^{-s} - e^{-4s})', ''], ['5(e^{-s} - e^{-4s})', ''], ['(5/s)(e^{s} - e^{4s})', ''], ['5/(s + 1) - 5/(s + 4)', '']], e: '時移是乘 e^{-as}，不是 s + a。' },
    { zh: 'tu(t - 2) 要怎麼處理？', en: 'How should tu(t - 2) be handled before transforming?', o: [['寫成 (t - 2)u(t - 2) + 2u(t - 2)', 'write it as (t - 2)u(t - 2) + 2u(t - 2)'], ['直接 e^{-2s}/s^2', 'use e^{-2s}/s^2 directly'], ['寫成 (t + 2)u(t)', 'write it as (t + 2)u(t)'], ['對 s 積分', 'integrate with respect to s']], e: '時移性質要求 t 和 u 裡面延遲一樣多。' },
    { zh: 'f′(t) 的轉換是？', en: 'The Laplace transform of f′(t) is:', o: [['sF(s) - f(0^{-})', ''], ['sF(s) + f(0^{-})', ''], ['F(s)/s', ''], ['-F′(s)', '']], e: '微分 → 乘 s 減初值。' },
    { zh: '週期 3 秒的函數，F(s) = F_1(s) ÷ 什麼？', en: 'For a function of period 3 s, F(s) = F_1(s) divided by:', o: [['1 - e^{-3s}', ''], ['1 + e^{-3s}', ''], ['3s', ''], ['e^{-3s}', '']], e: '無窮等比級數 1/(1 - e^{-Ts})。' },
    { zh: '哪一個可以用終值定理？', en: 'For which F(s) does the final-value theorem apply?', o: [['5/[s(s + 2)]', ''], ['5/(s^2 + 4)', ''], ['5/(s - 2)', ''], ['5/s^2', '']], e: '第一個的極點是 0（單一）和 -2。其他的會晃、會爆、會一直往上。' },
    { zh: 'F(s) = (4s + 1)/[s(s + 1)] 的初值 f(0) 是？', en: 'The initial value of f(t) for F(s) = (4s + 1)/[s(s + 1)] is:', o: [['4', ''], ['1', ''], ['0', ''], ['∞', '']], e: 'sF(s) = (4s + 1)/(s + 1)，s → ∞ 看係數比 = 4。終值才是 1。' }
  ]; q.end = ['全對！轉換這一半你已經會了，PART 2 要學怎麼轉回來。', '不錯，錯的那幾題回去看性質那一節。', '先把故事模式再看一次，尤其是「晚 a 秒」那一段。']; B.Q(q);
})();
