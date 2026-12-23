/* 電路學 CH15 PART 3（15.5 摺積）互動：#cv-slice 切片相加、#cv-conv 滑動摺積（5 組課本題）；可改數字例題 15.12、15.14；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15; if (!E || !B) return;
  const { C, Stage, labelCJK, setText, bindRange } = E, { ax, seg, integ, g, live } = B;
  const $ = id => document.getElementById(id);
  const box = (a, b, v) => t => t >= a && t < b ? v : 0;

  if ($('cv-slice')) {
    let n = 4; const TW = 2, h1 = t => t < 0 ? 0 : Math.exp(-t);
    const st = Stage($('cv-slice'), { animate: false, ratio: .52, minH: 280, maxH: 360, draw(ctx, w, h) {
      const hh = (h - 96) / 2, dt = TW / n;
      const P = ax(ctx, { x: 32, y: 26, w: w - 50, h: hh * .8, X: [0, 6], Y: [0, 1.25], xt: [1, 2, 3, 4, 5, 6], yt: [1], yl: '輸入 x(t)：切成 ' + n + ' 片' });
      for (let i = 0; i < n; i++) { P.fill(() => 1, i % 2 ? C.accent : C['ink-3'], i * dt, (i + 1) * dt, .28); P.poly([[i * dt, 0], [i * dt, 1], [(i + 1) * dt, 1], [(i + 1) * dt, 0]], C.accent, 1.2); } P.axes();
      const y0 = 26 + hh * .8 + 46, Q = ax(ctx, { x: 32, y: y0, w: w - 50, h: h - y0 - 24, X: [0, 6], Y: [0, 1.05], xt: [1, 2, 3, 4, 5, 6], yt: [1], yl: '輸出 y(t)：每一片的反應加起來' }).axes();
      const sm = t => { let s = 0; for (let i = 0; i < n; i++) s += dt * h1(t - (i + .5) * dt); return s; };
      for (let i = 0; i < n; i++) Q.line(t => dt * h1(t - (i + .5) * dt), C['ink-3'], 1, 0, 6);
      Q.line(t => t < 2 ? 1 - Math.exp(-t) : (Math.exp(2) - 1) * Math.exp(-t), C.ink, 1.6, 0, 6, [5, 4]); Q.line(sm, C.accent, 2.6);
      labelCJK(ctx, w - 18, y0 + 6, '灰：每一片　綠：加起來　黑虛線：真正答案', C['ink-2'], 10.5, 'right');
    } });
    bindRange('sl-n', v => v + ' 片', v => { n = v; st.redraw(); });
  }

  if ($('cv-conv')) {
    const D = {
      a: { m: box(0, 1, 2), mw: 1, f: box(1, 3, 1), X: [-1.6, 5.4], T: 5, Y: 2.5, Yy: 2.5, bp: [1, 2, 3, 4], ml: 'x_1(t - λ)', fl: 'x_2(λ)', sg: t => t < 1 ? '還沒碰到：y = 0' : t < 2 ? '1 &lt; t &lt; 2：y = 2(t − 1)' : t < 3 ? '2 &lt; t &lt; 3：y = 2' : t < 4 ? '3 &lt; t &lt; 4：y = 8 − 2t' : '離開了：y = 0' },
      b: { m: box(0, 1, 1), mw: 1, f: t => box(0, 1, 1)(t) + box(1, 2, 2)(t), X: [-1.6, 4], T: 3.6, Y: 2.5, Yy: 2.5, ml: 'x_1(t - λ)', fl: 'x_2(λ)', sg: t => t < 2 ? '0 &lt; t &lt; 2：y = t' : t < 3 ? '2 &lt; t &lt; 3：y = 6 − 2t' : '離開了：y = 0' },
      c: { m: t => t >= 0 ? 1 : 0, mw: 99, f: t => t >= 0 && t < 1 ? t : 0, X: [-1.6, 3], T: 2.6, Y: 1.3, Yy: .8, ml: 'u(t - λ)', fl: 'g(λ)', sg: t => t < 1 ? '0 &lt; t &lt; 1：y = t<sup>2</sup>/2' : 't > 1：y = 1/2' },
      d: { m: box(0, 1, 1), mw: 1, f: t => t >= 0 ? 3 * Math.exp(-t) : 0, X: [-1.6, 5], T: 4.6, Y: 3.4, Yy: 2.4, ml: 'g(t - λ)', fl: 'f(λ) = 3e^{-λ}', sg: t => t < 1 ? '0 &lt; t &lt; 1：y = 3(1 − e<sup>−t</sup>)' : 't > 1：y = 3(e − 1)e<sup>−t</sup>' },
      e: { m: box(0, 2, 1), mw: 2, f: t => t >= 0 ? Math.exp(-t) : 0, X: [-2.6, 5], T: 4.6, Y: 1.3, Yy: 1.2, ml: 'i_s(t - λ)', fl: 'h(λ) = e^{-λ}', sg: t => t < 2 ? '0 &lt; t &lt; 2：y = 1 − e<sup>−t</sup>' : 't > 2：y = (e<sup>2</sup> − 1)e<sup>−t</sup>' }
    };
    let k = 'a', t = 1.5, tm = null;
    const y = (d, T) => integ(l => d.f(l) * d.m(T - l), Math.max(-.001, T - Math.min(d.mw, 20)), Math.max(0, T), 240);
    const st = Stage($('cv-conv'), { animate: false, ratio: .62, minH: 330, maxH: 430, draw(ctx, w, h) {
      const d = D[k], hh = (h - 108) / 2, P = ax(ctx, { x: 20, y: 32, w: w - 36, h: hh, X: d.X, Y: [0, d.Y], xl: 'λ', xt: [-1, 1, 2, 3, 4, 5].filter(v => v > d.X[0] && v < d.X[1]) });
      const a = Math.max(d.X[0], t - d.mw), hm = d.m(Math.min(.5, d.mw / 2)), pr = l => d.f(l) * d.m(t - l - 1e-6);
      P.fill(() => hm, C['ink-3'], a, Math.min(d.X[1], t), .14); P.fill(pr, C.accent, Math.max(0, a), Math.max(0, Math.min(t, d.X[1])), .38); P.axes();
      P.line(d.f, C.ink, 2, 0, d.X[1]); P.poly([[a, 0], [a, d.mw > 20 ? hm : hm], [t, hm], [t, 0]].slice(d.mw > 20 ? 1 : 0), C.accent, 2.4);
      labelCJK(ctx, w - 16, 14, '黑：不動的 ' + B.M(d.fl) + '　綠框：會移動的 ' + B.M(d.ml), C['ink-2'], 11, 'right');
      const y0 = 32 + hh + 48, Q = ax(ctx, { x: 20 + (0 - d.X[0]) / (d.X[1] - d.X[0]) * (w - 36), y: y0, w: d.X[1] / (d.X[1] - d.X[0]) * (w - 36), h: h - y0 - 24, X: [0, d.X[1]], Y: [0, d.Yy], xt: [1, 2, 3, 4, 5].filter(v => v < d.X[1]), yl: 'y(t) = 綠色面積' }).axes();
      Q.line(T => y(d, T), C.line, 2, 0, d.T, [4, 4]); if (t > 0) Q.line(T => y(d, T), C.accent, 2.6, 0, t); Q.dot(Math.max(0, t), y(d, t));
      setText('co-t', g(t, 3)); setText('co-y', g(y(d, t), 4)); $('co-s').innerHTML = t <= 0 ? '還沒開始' : d.sg(t);
    } });
    const el = $('co-ts'), stop = () => { if (tm) { clearInterval(tm); tm = null; $('co-play').textContent = '▶ 播放'; } };
    const set = v => { el.value = v; el.dispatchEvent(new Event('input')); };
    bindRange('co-ts', v => g(v, 3) + ' s', v => { t = v; st.redraw(); });
    seg('co-seg', v => { stop(); k = v; el.max = D[k].T; set(Math.min(1.5, D[k].T)); });
    $('co-play').addEventListener('click', () => { if (tm) return stop(); if (t >= D[k].T - .05) set(-.5); $('co-play').textContent = '⏸ 暫停'; tm = setInterval(() => { if (t >= D[k].T - .02) return stop(); set(Math.round((t + .05) * 100) / 100); }, 60); });
    el.addEventListener('pointerdown', stop);
  }

  live('#ex-1512', { title: '例題 · 兩個方波的摺積（課本 Example 15.12）', ratio: .46, maxH: 280, givens: [['e12-a', 'x_1 高度', 1, 4, .5, 2], ['e12-w', 'x_1 寬度', .5, 3, .5, 1, ' s'], ['e12-v', 'x_2 寬度（從 1 開始）', .5, 3, .5, 2, ' s']],
    compute: q => { const A = q['e12-a'], w = q['e12-w'], v = q['e12-v'], s = Math.min(w, v), l = Math.max(w, v); return { A, w, v, s, l, pk: A * s, t1: 1 + s, t2: 1 + l, t3: 1 + w + v }; },
    question: (q, r) => 'x_1 從 0 開始、高 ' + r.A + '、寬 ' + r.w + ' s；x_2 從 1 s 開始、高 1、寬 ' + r.v + ' s。求 y = x_1 * x_2。', questionEn: (q, r) => 'x_1 has height ' + r.A + ' and width ' + r.w + ' s starting at t = 0; x_2 has height 1 and width ' + r.v + ' s starting at t = 1 s. Find y = x_1 * x_2.',
    steps: (q, r) => [['Step 1　什麼時候開始碰到？', 't = 0 + 1 = 1 s', '兩個開始時間相加。'], ['Step 2　面積一路變大。', 'y = ' + r.A + '(t - 1)，1 &lt; t &lt; ' + g(r.t1), '重疊寬度每秒多 1，斜率 = 兩個高度相乘。'], ['Step 3　小的整個在大的裡面。', 'y = ' + r.A + ' × ' + r.s + ' = ' + g(r.pk) + (r.s === r.l ? '（只有一瞬間）' : '，' + g(r.t1) + ' &lt; t &lt; ' + g(r.t2)), r.s === r.l ? '兩個一樣寬：沒有平的那段，梯形變成<b>三角形</b>。' : '重疊寬度 = 比較窄的那個。'], ['Step 4　離開。', 'y = ' + r.A + '(' + g(r.t3) + ' - t)，' + g(r.t2) + ' &lt; t &lt; ' + g(r.t3), '結束時間 = 兩個結束時間相加：' + r.w + ' + ' + g(1 + r.v) + '。'], ['Step 5　用面積檢查。', '(' + g(r.A * r.w) + ') × (' + r.v + ') = ' + g(r.A * r.w * r.v), 'y 的總面積 = 兩個輸入面積相乘。']],
    answer: (q, r) => 'y(t)：1 s 開始升到 ' + g(r.pk) + '（t = ' + g(r.t1) + ' s），' + (r.s === r.l ? '' : '平到 ' + g(r.t2) + ' s，') + '再降到 0（t = ' + g(r.t3) + ' s）',
    draw: (ctx, w, h, q, r) => { const P = ax(ctx, { x: 34, y: 28, w: w - 52, h: h - 52, X: [0, 7.4], Y: [0, Math.max(r.pk, r.A) * 1.15], xt: [1, 2, 3, 4, 5, 6, 7], yt: [g(r.pk)], yl: 'y(t)' }).axes(); P.poly([[0, 0], [0, r.A], [r.w, r.A], [r.w, 0]], C['ink-3'], 1.4, [5, 4]); P.poly([[1, 0], [1, 1], [1 + r.v, 1], [1 + r.v, 0]], C.ink, 1.4, [5, 4]); P.poly([[0, 0], [1, 0], [r.t1, r.pk], [r.t2, r.pk], [r.t3, 0], [7.4, 0]]); labelCJK(ctx, w - 16, 12, '虛線：x<sub>1</sub>、x<sub>2</sub>　綠線：y', C['ink-2'], 11, 'right'); } });

  live('#ex-1514', { title: '例題 · RL 電路吃一個方波（課本 Example 15.14）', ratio: .44, maxH: 270, givens: [['e14-w', '方波寬度', .5, 4, .5, 2, ' s'], ['e14-r', 'R', .5, 4, .5, 1, ' Ω'], ['e14-l', 'L', .5, 4, .5, 1, ' H']],
    compute: q => { const w = q['e14-w'], R = q['e14-r'], l = q['e14-l'], a = R / l; return { w, R, l, a, pk: 1 - Math.exp(-a * w) }; },
    question: (q, r) => 'R = ' + r.R + ' Ω 和 L = ' + r.l + ' H 並聯，電流源給 0～' + r.w + ' s、高 1 A 的方波。用摺積求電感電流 i_{o}(t)。', questionEn: (q, r) => 'R = ' + r.R + ' Ω is in parallel with L = ' + r.l + ' H, driven by a 1 A current pulse lasting ' + r.w + ' s. Use convolution to find the inductor current i_{o}(t).',
    steps: (q, r) => [['Step 1　分流求 H(s)。', 'H = [[R|R + sL]] = [[' + g(r.a) + '|s + ' + g(r.a) + ']]', '上下同除 L。'], ['Step 2　脈衝響應。', 'h(t) = ' + g(r.a) + 'e^{-' + g(r.a) + 't}u(t)', '時間常數 L/R = ' + g(1 / r.a) + ' s。'], ['Step 3　0 ≤ t ≤ ' + r.w + '。', 'i_{o} = ∫_{0}^{t} ' + g(r.a) + 'e^{-' + g(r.a) + 'λ} dλ = 1 - e^{-' + g(r.a) + 't}', '方波還在，一直充。'], ['Step 4　t ≥ ' + r.w + '。', 'i_{o} = e^{-' + g(r.a) + '(t - ' + r.w + ')} - e^{-' + g(r.a) + 't} = ' + g(Math.exp(r.a * r.w) - 1) + 'e^{-' + g(r.a) + 't}', '方波結束，開始放。'], ['Step 5　檢查接點 t = ' + r.w + '。', '兩段都是 ' + g(r.pk) + ' A', r.pk > .98 ? '方波夠長（超過 4 個時間常數），幾乎充滿 1 A。' : '方波太短，還沒充滿就結束了。']],
    answer: (q, r) => 'i_{o} = 1 - e^{-' + g(r.a) + 't} A（0～' + r.w + ' s）；' + g(Math.exp(r.a * r.w) - 1) + 'e^{-' + g(r.a) + 't} A（之後）',
    draw: (ctx, w, h, q, r) => { const P = ax(ctx, { x: 34, y: 28, w: w - 52, h: h - 52, X: [0, 8], Y: [0, 1.15], xt: [2, 4, 6, 8], yt: [1], yl: 'i(t)' }).axes(); P.poly([[0, 0], [0, 1], [r.w, 1], [r.w, 0]], C['ink-3'], 1.5, [5, 4]); P.line(t => t < r.w ? 1 - Math.exp(-r.a * t) : r.pk * Math.exp(-r.a * (t - r.w))); P.dot(r.w, r.pk); labelCJK(ctx, w - 16, 12, '虛線：輸入　綠線：電感電流', C['ink-2'], 11, 'right'); } });

  const q = [
    { zh: '摺積的定義是？', en: 'The convolution of x(t) and h(t) is defined as:', o: [['∫x(λ)h(t - λ)dλ', ''], ['∫x(λ)h(λ)dλ', ''], ['x(t)h(t)', ''], ['∫x(λ)h(t + λ)dλ', '']], e: '一個照原樣、一個翻面再平移。' },
    { zh: '時域摺積對應到 s 域是？', en: 'Convolution in the time domain corresponds to what in the s-domain?', o: [['相乘', 'multiplication'], ['相加', 'addition'], ['摺積', 'convolution'], ['微分', 'differentiation']], e: 'Y(s) = X(s)H(s)。' },
    { zh: '脈衝響應 h(t) 是輸入什麼時的輸出？', en: 'The impulse response h(t) is the output when the input is:', o: [['δ(t)', ''], ['u(t)', ''], ['sin t', ''], ['t', '']], e: 'X(s) = 1，所以 Y = H。' },
    { zh: 'x(t) * δ(t - 2) = ？', en: 'x(t) * δ(t - 2) equals:', o: [['x(t - 2)', ''], ['x(2)', ''], ['2x(t)', ''], ['δ(t - 2)', '']], e: '延遲的 δ 只負責延遲。' },
    { zh: 'u(t) * u(t) = ？', en: 'u(t) * u(t) equals:', o: [['tu(t)', ''], ['u(t)', ''], ['t^2u(t)', ''], ['δ(t)', '']], e: '(1/s)(1/s) = 1/s^2。' },
    { zh: '圖解摺積的正確順序？', en: 'The correct order for graphical convolution is:', o: [['翻面 → 平移 → 相乘 → 積分', 'fold, displace, multiply, integrate'], ['平移 → 積分 → 翻面 → 相乘', 'displace, integrate, fold, multiply'], ['相乘 → 翻面 → 積分 → 平移', 'multiply, fold, integrate, displace'], ['積分 → 相乘 → 平移 → 翻面', 'integrate, multiply, displace, fold']], e: '先翻再推，推到哪裡就算那裡的面積。' },
    { zh: '寬 2 秒的方波跟寬 3 秒的方波摺積，結果寬幾秒？', en: 'A 2 s pulse convolved with a 3 s pulse lasts:', o: [['5', ''], ['3', ''], ['6', ''], ['1', '']], e: '寬度相加。' },
    { zh: '兩個一樣寬的方波摺積是什麼形狀？', en: 'Convolving two pulses of equal width gives a:', o: [['三角形', 'triangle'], ['方波', 'rectangle'], ['梯形', 'trapezoid'], ['指數', 'exponential']], e: '剛好完全重疊只有一瞬間。' },
    { zh: '圖解摺積時 h(t - λ) 的 t 代表？', en: 'In h(t - λ), changing t:', o: [['讓翻面後的圖左右移動', 'slides the folded curve along the λ axis'], ['改變圖的高度', 'changes the height'], ['改變圖的寬度', 'changes the width'], ['把圖上下翻', 'flips it upside down']], e: 't 變大就往右推。' },
    { zh: 'F(s) = 1/[s(s + 1)] 用摺積求 f(t)，要算？', en: 'Using convolution, the inverse of 1/[s(s + 1)] is found from:', o: [['∫_{0}^{t} e^{-λ} dλ', ''], ['1 × e^{-t}', ''], ['∫_{0}^{∞} e^{-λ} dλ', ''], ['1 + e^{-t}', '']], e: 'u(t) * e^{-t} = 1 - e^{-t}。不是直接相乘。' }
  ]; q.end = ['全對！摺積這關最多人卡，你過了。', '不錯。回去拉一次「滑動摺積」的 t，錯的題目就會通。', '先看故事裡「滴墨水」和「推窗戶」那兩段，再回來。']; B.Q(q);
})();
