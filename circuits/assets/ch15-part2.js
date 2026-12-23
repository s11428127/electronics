/* 電路學 CH15 PART 2（15.4 反轉換）互動：#cv-stack 部分分式疊起來、#cv-pole 極點位置 → 波形；可改數字例題 15.9、15.10、15.11；測驗 */
(function () {
  'use strict';
  const E = window.__EE, B = window.__B15; if (!E || !B) return;
  const { C, Stage, labelCJK, setText, bindRange, disc } = E, { ax, seg, g, pm, live } = B;
  const $ = id => document.getElementById(id);

  if ($('cv-stack')) {
    let n = 0; const T = [[t => 2, '2', '2/s'], [t => -8 * Math.exp(-2 * t), '−8e<sup>−2t</sup>', '−8/(s + 2)'], [t => 7 * Math.exp(-3 * t), '7e<sup>−3t</sup>', '7/(s + 3)']];
    const st = Stage($('cv-stack'), { animate: false, ratio: .5, minH: 260, maxH: 340, draw(ctx, w, h) {
      const P = ax(ctx, { x: 36, y: 28, w: w - 56, h: h - 48, X: [0, 3], Y: [-8.5, 7.5], xt: [1, 2, 3], yt: [2, 7, -8] }).axes();
      T.forEach((a, i) => { if (n === 3 || n === i) { P.line(a[0], n === 3 ? C['ink-3'] : C.accent, n === 3 ? 1.6 : 2.6, 0, 3, n === 3 ? [5, 4] : []); const yy = a[0](.25); labelCJK(ctx, P.PX(.3), P.PY(yy) - 12, a[1], n === 3 ? C['ink-3'] : C.accent, 12.5, 'left', '700'); } });
      if (n === 3) { P.line(t => T.reduce((s, a) => s + a[0](t), 0), C.accent, 3); labelCJK(ctx, P.PX(1.6), P.PY(2) - 16, '全部相加 = f(t)', C.accent, 12.5, 'left', '700'); }
      $('sk-s').innerHTML = n === 3 ? '三項相加' : T[n][2]; $('sk-t').innerHTML = n === 3 ? '2 − 8e<sup>−2t</sup> + 7e<sup>−3t</sup>' : T[n][1];
    } });
    seg('sk-seg', v => { n = +v; st.redraw(); });
  }

  if ($('cv-pole')) {
    let a = -.6, b = 3, box = null, hold = false; const cv = $('cv-pole'), clampA = v => Math.round(Math.max(-2.5, Math.min(.8, v)) * 10) / 10, clampB = v => { v = Math.round(Math.max(0, Math.min(6, v)) * 10) / 10; return v < .3 ? 0 : v; };
    const st = Stage(cv, { animate: false, ratio: .52, minH: 270, maxH: 350, draw(ctx, w, h) {
      const pw = w * (w < 520 ? .4 : .36), P = ax(ctx, { x: 16, y: 30, w: pw, h: h - 60, X: [-2.8, 1.2], Y: [-6.5, 6.5], xl: 'σ', yl: 'jω' });
      box = { P, x: 16, y: 30, w: pw, h: h - 60 };
      ctx.globalAlpha = .1; ctx.fillStyle = C.accent; ctx.fillRect(16, 30, P.x0 - 16, h - 60); ctx.globalAlpha = 1; P.axes();
      if (b) P.pole(a, -b, C['ink-3']); P.pole(a, b); ctx.strokeStyle = C.accent; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(P.PX(a), P.PY(b), 13, 0, 7); ctx.stroke();
      const x = pw + 46, Q = ax(ctx, { x, y: 30, w: w - x - 14, h: h - 60, X: [0, 6], Y: [-2.2, 2.2], xt: [2, 4, 6], yt: [1, -1], yl: 'f(t)' }).axes();
      if (b) { Q.line(t => Math.exp(a * t), C['ink-3'], 1.2, 0, 6, [4, 4]); Q.line(t => -Math.exp(a * t), C['ink-3'], 1.2, 0, 6, [4, 4]); }
      Q.line(t => Math.exp(a * t) * Math.cos(b * t), C.accent, 2.6);
      const e = a === 0 ? '' : 'e<sup>' + g(a) + 't</sup>'; $('po-f').innerHTML = ((e + (b ? (e ? ' ' : '') + 'cos ' + g(b) + 't' : '')) || '1（常數）').replace('-', '−');
      setText('po-p', (g(a) + (b ? ' ± j' + g(b) : '')).replace('-', '−')); setText('po-m', (a < 0 ? '會衰減' : a > 0 ? '越來越大' : '大小不變') + (b ? '、會晃' : '、不晃'));
    } });
    const mv = e => { const r = cv.getBoundingClientRect(), k = E.pointerPos ? E.pointerPos(e, cv) : { x: e.clientX - r.left, y: e.clientY - r.top }; if (!box || (k.x > box.x + box.w + 14 && !hold)) return false; a = clampA(-2.8 + (k.x - box.x) / box.w * 4); b = clampB(Math.abs(6.5 - (k.y - box.y) / box.h * 13)); sync(); return true; };
    const sync = () => { ['po-as', 'po-bs'].forEach((id, i) => { const el = $(id); el.value = i ? b : a; el.dispatchEvent(new Event('input')); }); };
    cv.style.touchAction = 'pan-y';
    cv.addEventListener('pointerdown', e => { if (mv(e)) { hold = true; try { cv.setPointerCapture(e.pointerId); } catch (_) {} } }); cv.addEventListener('pointermove', e => { if (hold) mv(e); }); ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { hold = false; }));
    bindRange('po-as', v => g(v, 3), v => { a = v; st.redraw(); }); bindRange('po-bs', v => g(v, 3), v => { b = v; st.redraw(); });
  }

  const T3 = (h, w, ctx, f, tm, extra) => { let lo = 0, hi = 0; for (let i = 0; i <= 100; i++) { const v = f(tm * i / 100); lo = Math.min(lo, v); hi = Math.max(hi, v); } const s = (hi - lo) || 1; const P = ax(ctx, { x: 40, y: 26, w: w - 60, h: h - 50, X: [0, tm], Y: [lo - s * .08, hi + s * .12], xt: [1, 2, 3, 4].filter(v => v <= tm), yt: [Math.round(f(0) * 100) / 100], yl: 'f(t)' }).axes(); if (extra) extra(P); P.line(f); P.dot(0, f(0)); };

  live('#ex-159', { title: '例題 · 三個單極點，蓋住法（課本 Example 15.9）', givens: [['e9-k', '分子常數', 0, 30, 1, 12], ['e9-a', '極點 a（s + a）', 1, 2.5, .5, 2], ['e9-b', '極點 b（s + b）', 3, 6, .5, 3]],
    compute: q => { const k = q['e9-k'], a = q['e9-a'], b = q['e9-b'], N = s => s * s + k; return { k, a, b, A: N(0) / (a * b), B: N(-a) / (-a * (b - a)), K: N(-b) / (-b * (a - b)) }; },
    question: (q, r) => 'F(s) = [[s^2 + ' + r.k + '|s(s + ' + r.a + ')(s + ' + r.b + ')]]，求 f(t)。', questionEn: (q, r) => 'Find f(t) given that F(s) = (s^2 + ' + r.k + ')/[s(s + ' + r.a + ')(s + ' + r.b + ')].',
    steps: (q, r) => [['Step 1　拆成三項。', 'F(s) = [[A|s]] + [[B|s + ' + r.a + ']] + [[C|s + ' + r.b + ']]', '三個根都不一樣，一個根一項。'], ['Step 2　A：蓋住 s，代 0。', 'A = [[' + r.k + '|(' + r.a + ')(' + r.b + ')]] = ' + g(r.A), 'A 就是最後停下來的值（終值）。'], ['Step 3　B：蓋住 (s + ' + r.a + ')，代 -' + r.a + '。', 'B = [[' + g(r.a * r.a + r.k) + '|(-' + r.a + ')(' + g(r.b - r.a) + ')]] = ' + g(r.B), ''], ['Step 4　C：蓋住 (s + ' + r.b + ')，代 -' + r.b + '。', 'C = [[' + g(r.b * r.b + r.k) + '|(-' + r.b + ')(' + g(r.a - r.b) + ')]] = ' + g(r.K), ''], ['Step 5　檢查。', 'A + B + C = ' + g(r.A + r.B + r.K), '分子分母最高次都是係數 1、差一次 → 初值一定是 1。不是 1 就是算錯。']],
    answer: (q, r) => 'f(t) = (' + g(r.A) + pm(r.B) + 'e^{-' + r.a + 't}' + pm(r.K) + 'e^{-' + r.b + 't})u(t)', draw: (ctx, w, h, q, r) => T3(h, w, ctx, t => r.A + r.B * Math.exp(-r.a * t) + r.K * Math.exp(-r.b * t), 4, P => P.line(t => r.A, C['ink-3'], 1.2, 0, 4, [4, 4])) });

  live('#ex-1510', { title: '例題 · 重極點（課本 Example 15.10 的簡化版）', givens: [['e10-m', '分子 s 係數', 0, 10, 1, 1], ['e10-n', '分子常數', 0, 20, 1, 6], ['e10-p', '重極點 p', 1, 4, .5, 2]],
    compute: q => { const m = q['e10-m'], n = q['e10-n'], p = q['e10-p']; return { m, n, p, A: n / (p * p), K: (n - m * p) / -p, D: -n / (p * p) }; },
    question: (q, r) => 'V(s) = [[' + (r.m ? (r.m === 1 ? '' : r.m) + 's + ' : '') + r.n + '|s(s + ' + r.p + ')^2]]，求 v(t)。', questionEn: (q, r) => 'Calculate v(t) given that V(s) = (' + r.m + 's + ' + r.n + ')/[s(s + ' + r.p + ')^2].',
    steps: (q, r) => [['Step 1　重極點放兩項。', 'V(s) = [[A|s]] + [[C|(s + ' + r.p + ')^2]] + [[D|s + ' + r.p + ']]', '平方的一項、一次的一項，兩個都要。'], ['Step 2　A：代 0。', 'A = [[' + r.n + '|' + g(r.p * r.p) + ']] = ' + g(r.A), ''], ['Step 3　C：蓋住整個平方，代 -' + r.p + '。', 'C = [[' + g(r.n - r.m * r.p) + '|-' + r.p + ']] = ' + g(r.K), r.K === 0 ? '剛好是 0：分子裡藏著一個 (s + ' + r.p + ')，約掉就變單極點了。' : ''], ['Step 4　D：比 s^2 係數。', '0 = A + D ⇒ D = ' + g(r.D), '分子沒有 s^2。比係數比微分快很多。'], ['Step 5　查表。', '[[1|(s + ' + r.p + ')^2]] → te^{-' + r.p + 't}', '檢查 v(0) = A + D = 0。']],
    answer: (q, r) => 'v(t) = (' + g(r.A) + pm(r.D) + 'e^{-' + r.p + 't}' + pm(r.K) + 'te^{-' + r.p + 't})u(t)', draw: (ctx, w, h, q, r) => T3(h, w, ctx, t => r.A + (r.D + r.K * t) * Math.exp(-r.p * t), 4) });

  live('#ex-1511', { title: '例題 · 配方（課本 Example 15.11 的二次式）', givens: [['e11-b', 's 的係數', 0, 12, 1, 8], ['e11-c', '常數項', 1, 40, 1, 25], ['e11-m', '分子 s 係數', 0, 5, 1, 2], ['e11-n', '分子常數', 0, 20, 1, 10]],
    compute: q => { const b = q['e11-b'], c = q['e11-c'], m = q['e11-m'], n = q['e11-n'], al = b / 2, d = c - al * al; return { b, c, m, n, al, d, be: Math.sqrt(Math.abs(d)), r: n - m * al }; },
    question: (q, r) => '求 [[' + r.m + 's + ' + r.n + '|s^2 + ' + r.b + 's + ' + r.c + ']] 的反轉換。', questionEn: (q, r) => 'Find the inverse transform of (' + r.m + 's + ' + r.n + ')/(s^2 + ' + r.b + 's + ' + r.c + ').',
    steps: (q, r) => { const s = [['Step 1　看判別式。', r.b + '^2 - 4 × ' + r.c + ' = ' + g(r.b * r.b - 4 * r.c), r.d > 0 ? '小於 0 → 複數極點 → 配方。' : r.d === 0 ? '等於 0 → 重極點，不是複數。' : '大於 0 → 兩個實根，拆成單極點就好，<b>不用配方</b>。'], ['Step 2　配方。', 's^2 + ' + r.b + 's + ' + r.c + ' = (s + ' + g(r.al) + ')^2' + pm(r.d), r.b + ' 的一半是 ' + g(r.al) + '；' + r.c + ' - ' + g(r.al * r.al) + ' = ' + g(r.d) + '。']];
      if (r.d > 0) s.push(['Step 3　分子湊成 (s + ' + g(r.al) + ')。', r.m + 's + ' + r.n + ' = ' + r.m + '(s + ' + g(r.al) + ')' + pm(r.r), 'cos 要 (s + α)。'], ['Step 4　剩下的湊成 β = ' + g(r.be) + '。', g(r.r) + ' = ' + g(r.r / r.be) + ' × ' + g(r.be), 'sin 的分子要剛好是 β，所以係數要除以 β。']);
      else if (r.d === 0) s.push(['Step 3　重極點。', r.m + 's + ' + r.n + ' = ' + r.m + '(s + ' + g(r.al) + ')' + pm(r.r), '第一項約掉一個 → e；剩下的 → te。']); else s.push(['Step 3　兩個實根。', 's = ' + g(-r.al + r.be) + '、' + g(-r.al - r.be), '改用蓋住法。']); return s; },
    answer: (q, r) => { if (r.d > 0) { const e = r.al ? 'e^{-' + g(r.al) + 't} ' : ''; return 'f(t) = (' + r.m + e + 'cos ' + g(r.be, 3) + 't' + pm(r.r / r.be) + e + 'sin ' + g(r.be, 3) + 't)u(t)'; } if (r.d === 0) return 'f(t) = (' + r.m + pm(r.r) + 't)e^{-' + g(r.al) + 't}u(t)'; const p1 = -r.al + r.be, p2 = -r.al - r.be, k1 = (r.m * p1 + r.n) / (p1 - p2), k2 = (r.m * p2 + r.n) / (p2 - p1); return 'f(t) = (' + g(k1) + 'e^{' + g(p1) + 't}' + pm(k2) + 'e^{' + g(p2) + 't})u(t)'; },
    draw: (ctx, w, h, q, r) => T3(h, w, ctx, t => { const x = Math.exp(-r.al * t), z = r.be; return r.d > 0 ? x * (r.m * Math.cos(z * t) + r.r / z * Math.sin(z * t)) : r.d === 0 ? x * (r.m + r.r * t) : x * (r.m * Math.cosh(z * t) + r.r / z * Math.sinh(z * t)); }, 3) });

  const q = [
    { zh: '求反轉換的兩個步驟是？', en: 'The two steps in finding an inverse Laplace transform are:', o: [['部分分式 → 查表', 'partial fractions, then table look-up'], ['微分 → 積分', 'differentiate, then integrate'], ['畫圖 → 量測', 'plot, then measure'], ['取對數 → 相加', 'take logs, then add']], e: '拆成表上有的樣子，再一項一項查。' },
    { zh: 'F(s) = 6/(s + 4) 的 f(t) 是？', en: 'If F(s) = 6/(s + 4), then f(t) is:', o: [['6e^{-4t}u(t)', ''], ['6e^{4t}u(t)', ''], ['4e^{-6t}u(t)', ''], ['6u(t - 4)', '']], e: '極點 -4 → e^{-4t}。' },
    { zh: '3/[(s + 1)(s + 4)] 裡 1/(s + 1) 的係數是？', en: 'The residue at s = -1 of 3/[(s + 1)(s + 4)] is:', o: [['1', ''], ['3', ''], ['-1', ''], ['3/4', '']], e: '蓋住 (s + 1)，代 -1：3/3 = 1。' },
    { zh: 'F(s) = (2s + 5)/(s + 1) 的第一步是？', en: 'The first step in inverting F(s) = (2s + 5)/(s + 1) is:', o: [['長除法，除出 2', 'long division, giving a constant 2'], ['蓋住法', 'cover-up method'], ['配方', 'completing the square'], ['直接查表', 'table look-up']], e: '上下同次數，要先除：2 + 3/(s + 1) → 2δ(t) + 3e^{-t}u(t)。' },
    { zh: '(s + 3)^2 在分母，部分分式要放？', en: 'For (s + 3)^2 in the denominator, the expansion needs:', o: [['k_1/(s + 3) + k_2/(s + 3)^2', ''], ['k/(s + 3)^2', ''], ['k_1/(s + 3) + k_2/(s - 3)', ''], ['(k_1s + k_2)/(s + 3)', '']], e: '每個次方都要一項。' },
    { zh: '5/(s + 2)^2 的反轉換是？', en: 'The inverse transform of 5/(s + 2)^2 is:', o: [['5te^{-2t}u(t)', ''], ['5e^{-2t}u(t)', ''], ['5t^2e^{-2t}u(t)', ''], ['2.5e^{-2t}u(t)', '']], e: '1/s^2 → t，再頻移。' },
    { zh: 's^2 + 6s + 13 配方是？', en: 'Completing the square of s^2 + 6s + 13 gives:', o: [['(s + 3)^2 + 2^2', ''], ['(s + 6)^2 + 13', ''], ['(s + 3)^2 + 13', ''], ['(s + 3)^2 - 2^2', '']], e: '6 的一半 3，13 - 9 = 4 = 2^2。' },
    { zh: '3/[(s + 1)^2 + 9] 的反轉換是？', en: 'The inverse transform of 3/[(s + 1)^2 + 9] is:', o: [['e^{-t} sin 3t', ''], ['e^{-t} cos 3t', ''], ['3e^{-t} sin 9t', ''], ['e^{-3t} sin t', '']], e: '分子剛好是 ω = 3。' },
    { zh: 'e^{-5s}/(s + 2) 的反轉換是？', en: 'The inverse transform of e^{-5s}/(s + 2) is:', o: [['e^{-2(t - 5)}u(t - 5)', ''], ['e^{-2t}u(t - 5)', ''], ['e^{-5(t - 2)}u(t - 2)', ''], ['e^{-2(t - 5)}u(t)', '']], e: '每個 t 都換成 t - 5，u 也要換。' },
    { zh: '極點在 -1 ± j4，波形會？', en: 'Poles at -1 ± j4 give a response that:', o: [['一邊晃一邊變小', 'oscillates and decays'], ['一直變大', 'grows without bound'], ['只衰減、不晃', 'decays without oscillation'], ['大小不變地晃', 'oscillates with constant amplitude']], e: '實部 -1 → 衰減；虛部 4 → 每秒 4 rad 地晃。' }
  ]; q.end = ['全對！三種極點都分得出來，反轉換沒問題了。', '不錯，錯的看一下是單、重、複哪一種。', '先把故事裡「看分母分三種」那段再看一次。']; B.Q(q);
})();
