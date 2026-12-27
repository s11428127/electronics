/* ============================================================
   工數期末題庫 __EMFIN：老師例題 14 題（kind:'ex'，tag「老師例題 N」）＋ 自編仿題（kind:'pp'，tag「仿題 N」）
   用法：<div class="exbook" data-bank="__EMFIN" data-ids="t2,t3" data-title="…"></div>
   同一型的題目（奇方波、偶脈波、傅立葉積分）由 oddSq／evenPulse／oddFI／evenFI 產生，改參數就是新題。
   ============================================================ */
(function () {
  'use strict';
  const K = window.__FK, { M, tx, g, poly, arrow, plot, svg, samp, wave, circle, area, PI } = K;
  const sgn = v => (v < 0 ? '−' : '') + Math.abs(v);
  const fig = s => '<figure class="xb-fig">' + s + '</figure>';
  const S = (t, eq, why) => ({ t: M(t), eq: eq ? M(eq) : '', why: why ? M(why) : '' });

  /* ---------- 圖 ---------- */
  const figWave = (segs, T, o) => svg(360, 165, plot(Object.assign({ x: 22, y: 26, w: 300, h: 112, X: [-1.5 * T, 1.5 * T], xl: 't', yl: 'f(t)', lines: [{ p: wave(segs, T, -1.5 * T, 1.5 * T), acc: 1, w: 2.4 }] }, o)), '波形');
  const figStem = (f, o) => svg(360, 165, plot(Object.assign({ x: 40, y: 24, w: 280, h: 112, X: [0, 8], xl: 'n', stems: [1, 2, 3, 4, 5, 6, 7].map(n => [n, f(n)]), tx: [1, 2, 3, 4, 5, 6, 7].map(n => [n, String(n), f(n) < -1e-9 ? 'up' : '']) }, o)), '頻譜');
  const figCos = () => svg(360, 150, circle(180, 76, 44, 'cos'), 'cos nπ 的單位圓');
  const figSin = () => svg(360, 180, circle(160, 90, 46, 'sin'), 'sin nπ/2 的單位圓');

  /* ---------- 圖解故事的場景 ---------- */
  const row = (y, s, k, o) => tx(320, y, s, Object.assign({ fs: 19, k }, o));
  const calc = (t, en, rows, subs, dy) => {
    dy = dy || Math.min(50, 190 / Math.max(1, rows.length - 1)); const y0 = 205 - dy * (rows.length - 1) / 2;
    return { t, en, svg: rows.map((r, i) => row(y0 + i * dy, r, 'r' + i, { acc: i === rows.length - 1, b: i === rows.length - 1, fs: Math.min(19, 940 / Math.max(1, r.replace(/[_^{}]/g, '').length)) })).join(''), steps: subs.map((s, i) => ({ sub: M(s), on: 'r' + i })) };
  };
  const bigWave = (segs, T, o) => plot(Object.assign({ x: 60, y: 125, w: 500, h: 130, fs: 15, X: [-1.5 * T, 1.5 * T], xl: 't', yl: 'f(t)', lines: [{ p: wave(segs, T, -1.5 * T, 1.5 * T), acc: 1, w: 3 }] }, o));
  const scCos = last => ({ t: 'cos nπ：只有 +1 和 −1', en: 'COS N PI', svg: circle(320, 190, 62, 'cos', { fs: 16, k: 'c' }) + row(292, last, 'z', { acc: 1, b: 1, fs: 18 }),
    steps: [{ sub: M('nπ 就是轉 n 個<b>半圈</b>，看停在哪裡。'), on: 'c0' }, { sub: M('n 偶數：轉整圈，停在右邊 → <b>+1</b>。'), on: 'c1' }, { sub: M('n 奇數：多半圈，停在左邊 → <b>−1</b>。'), on: 'c2' }, { sub: M('所以偶數項全部不見，<b>只剩奇數項</b>。'), on: 'z' }] });
  const scSin = last => ({ t: 'sin(nπ/2)：每次轉 90°', en: 'SIN N PI OVER 2', svg: circle(230, 200, 60, 'sin', { fs: 15, k: 'c' }) + tx(490, 180, last[0], { fs: 16, k: 'z', acc: 1, b: 1 }) + tx(490, 212, last[1], { fs: 16, k: 'z', acc: 1, b: 1 }),
    steps: [{ sub: M('nπ/2 就是每次轉 <b>90°</b>，看高度。'), on: 'c0' }, { sub: 'n = 1、5、9…停在最上面 → <b>+1</b>。', on: 'c1' }, { sub: 'n = 3、7、11…停在最下面 → <b>−1</b>。', on: 'c2' }, { sub: 'n 偶數停在左右兩邊，高度是 <b>0</b>。', on: 'c3' }, { sub: '所以偶數項不見，奇數項<b>一正一負輪流</b>。', on: 'z' }] });
  const scStem = (t, f, o, ans, sub2) => ({ t, en: 'SPECTRUM AND ANSWER', svg: plot(Object.assign({ x: 90, y: 118, w: 440, h: 95, fs: 14, k: 'p', X: [0, 8], xl: 'n', sw: 4, stems: [1, 2, 3, 4, 5, 6, 7].map(n => [n, f(n)]), tx: [1, 2, 3, 4, 5, 6, 7].map(n => [n, String(n), f(n) < -1e-9 ? 'up' : '']) }, o)) + row(258, ans, 'a', { acc: 1, b: 1, fs: 17 }),
    steps: [{ sub: M(sub2 || '把係數一根一根畫出來，就是<b>頻譜</b>：n 越大越短。'), on: 'p' }, { sub: '代回去，答案。', on: 'a' }] });

  /* ---------- 三種週期的字串 ---------- */
  const PER = {
    '2π': { v: 2 * PI, half: 'π', q: 'π/2', w: '1', w0: '@f{2π}{2π} = 1', arg: 'nt', larg: 'nt', inv: '@f{1}{n}', pre: '@f{2}{π}', preA: '@f{1}{π}', h: n => (n === 1 ? 't' : n + 't'), lh: n => (n === 1 ? 't' : n + 't') },
    '8': { v: 8, half: '4', q: '2', w: '@f{π}{4}', w0: '@f{2π}{8} = @f{π}{4}', arg: '@f{nπ}{4}t', larg: '(nπ/4)t', inv: '@f{4}{nπ}', pre: '@f{1}{2}', preA: '@f{1}{4}', h: n => '@f{' + (n === 1 ? '' : n) + 'π}{4}t', lh: n => '(' + (n === 1 ? '' : n) + 'π/4)t' },
    '12': { v: 12, half: '6', q: '3', w: '@f{π}{6}', w0: '@f{2π}{12} = @f{π}{6}', arg: '@f{nπ}{6}t', larg: '(nπ/6)t', inv: '@f{6}{nπ}', pre: '@f{1}{3}', preA: '@f{1}{6}', h: n => '@f{' + (n === 1 ? '' : n) + 'π}{6}t', lh: n => '(' + (n === 1 ? '' : n) + 'π/6)t' },
    '4': { v: 4, half: '2', q: '1', w: '@f{π}{2}', w0: '@f{2π}{4} = @f{π}{2}', arg: '@f{nπ}{2}t', larg: '(nπ/2)t', inv: '@f{2}{nπ}', pre: '1', preA: '@f{1}{2}', h: n => '@f{' + (n === 1 ? '' : n) + 'π}{2}t', lh: n => '(' + (n === 1 ? '' : n) + 'π/2)t' }
  };
  const lw = { '2π': '1', '8': 'π/4', '12': 'π/6', '4': 'π/2' };
  const step1 = p => S('先看週期，寫出 ω_0 和展開式。', 'T = ' + p.T + '，ω_0 = @f{2π}{T} = ' + p.P.w0 + '<br>f(t) = a_0 + @s a_n cos ' + p.P.arg + ' + @s b_n sin ' + p.P.arg,
    p.T === '2π' ? 'T = 2π 時 ω_0 = 1，所以 cos nω_0t 直接寫成 cos nt。' : '<b>T 不是 2π</b>，ω_0 不是 1，每一個 cos、sin 裡面都要帶著 ' + p.P.arg + '。');

  /* ═════ 奇方波：右半邊高度 A、左半邊 −A ═════ */
  function oddSq(o) {
    const P = PER[o.T], p = { T: o.T, P }, A = o.A, C2 = 2 * A, D = 4 * A, T = P.v, h = T / 2, a = Math.abs(A);
    const segs = [[-h, 0, -A], [0, h, A]], bn = n => (n % 2 ? D / (n * PI) : 0);
    const wv = { Y: [-a * 1.15, a * 1.15], tx: [[-h, '−' + P.half, '', -12], [h, P.half, '', 9]], ty: [[a, String(a), A > 0 ? 0 : 1], [-a, '−' + a, A > 0 ? 1 : 0]] };
    const st = { Y: A > 0 ? [0, D / PI * 1.1] : [D / PI * 1.1, 0], ty: [[D / PI, sgn(D) + '/π']], yl: 'b_n' };
    const F = '@f{' + sgn(D) + '}{π}', ser = ' sin ' + P.h(1) + ' + @f{1}{3} sin ' + P.h(3) + ' + @f{1}{5} sin ' + P.h(5) + ' + … ';
    const neg = A < 0 ? ' = @f{' + (-C2) + '}{nπ}(cos nπ − 1)' : '';
    return Object.assign({
      q: M('f(t) 如圖，週期 T = ' + o.T + '（0 到 ' + P.half + ' 是 ' + sgn(A) + '、−' + P.half + ' 到 0 是 ' + sgn(-A) + '）。求 a_0、a_n、b_n。'),
      en: M('Find the Fourier series coefficients a_0, a_n, b_n of f(t) with period T = ' + o.T + '.'),
      fig: figWave(segs, T, wv),
      idea: M('左右對折差一個負號 → <b>奇函數</b> → a_0、a_n 直接寫 0，只要算 b_n，而且只積右半邊再乘 2。'),
      steps: [step1(p),
        S('看奇偶：左右差一個負號，是奇函數。', 'f(−t) = −f(t) → a_0 = 0，a_n = 0', '奇函數左右面積一正一負抵消，所以 a_0 = 0。奇 × cos（偶）＝奇，也抵消，所以 a_n = 0。'),
        S('只剩 b_n：積一半、乘 2。', 'b_n = @f{2}{T}@i{−T/2}{T/2} f(t) sin nω_0t dt = @f{4}{' + (o.T) + '}@i{0}{' + P.half + '} (' + sgn(A) + ') sin ' + P.arg + ' dt', '奇 × sin（奇）＝偶，左右兩邊一樣大，算右邊再乘 2。右半邊 f(t) = ' + sgn(A) + '。'),
        S('積出來。', 'b_n = ' + (P.pre === '1' ? '' : P.pre + ' · ') + '(' + sgn(A) + ') · [ −' + P.inv + ' cos ' + P.arg + ' ]_0^{' + P.half + '} = @f{' + sgn(C2) + '}{nπ}(1 − cos nπ)' + neg, '∫ sin(kt) dt = −@f{1}{k} cos(kt)。代上限得 cos nπ，代下限得 cos 0 = 1。'),
        S('代 cos nπ。', 'cos nπ = +1（n 偶數）、−1（n 奇數）<br>b_n = 0（n 偶數）；<b>b_n = @f{' + sgn(D) + '}{nπ}</b>（n 奇數）', '偶數：1 − 1 = 0。奇數：1 − (−1) = 2，' + sgn(C2) + ' × 2 = ' + sgn(D) + '。' + fig(figCos())),
        S('寫成級數，畫頻譜。', 'f(t) = ' + F + '(' + ser + ')', '只有 n = 1、3、5… 有值，越後面越短' + (A < 0 ? '；係數是負的，往下畫' : '') + '。' + fig(figStem(bn, st)))],
      ans: M('a_0 = 0，a_n = 0，b_n = @f{' + sgn(D) + '}{nπ}（n 奇數）、0（n 偶數）<br>f(t) = ' + F + '(' + ser + ')'),
      chk: { segs, T, a0: 0, an: () => 0, bn },
      story: () => [
        { t: '題目：左右相反的方波', en: 'THE PROBLEM', svg: bigWave(segs, T, Object.assign({ k: 'w' }, wv)) + row(290, 'T = ' + o.T + '　→　ω_0 = 2π/T = ' + lw[o.T], 'w0', { acc: 1, b: 1 }),
          steps: [{ sub: M('先看圖：右半邊 ' + sgn(A) + '、左半邊 ' + sgn(-A) + '。'), on: 'w' }, { sub: M('第一件事永遠是<b>找 T、算 ω_0</b>。'), on: 'w0' }] },
        { t: '看奇偶，先刪掉兩個', en: 'ODD FUNCTION', svg: plot(Object.assign({ x: 60, y: 125, w: 500, h: 120, fs: 15, X: [-h * 1.1, h * 1.1], xl: 't', yl: 'f(t)', fill: [{ p: [[-h, 0], [-h, -A], [0, -A], [0, 0]], neg: A > 0, k: 'L' }, { p: [[0, 0], [0, A], [h, A], [h, 0]], neg: A < 0, k: 'R' }], lines: [{ p: [[-h, -A], [0, -A], [0, A], [h, A]], w: 3 }], k: 'w' }, wv)) + row(290, '奇函數 → a_0 = 0，a_n = 0', 'z', { acc: 1, b: 1 }),
          steps: [{ sub: '只看一個週期。', on: 'w' }, { sub: '右邊這塊面積……', on: 'R' }, { sub: '左邊剛好相反，<b>一正一負抵消</b>。', on: 'L' }, { sub: M('這就是奇函數：a_0、a_n 不用算，<b>直接寫 0</b>。'), on: 'z' }] },
        calc('只算 b_n：積一半，乘 2'.replace('b_n', 'bₙ'), 'INTEGRATE HALF', ['b_n = (4/T) ∫_0^{' + P.half + '} (' + sgn(A) + ') sin ' + P.larg + ' dt', '= (' + sgn(C2) + '/nπ) · [ −cos ' + P.larg + ' ]_0^{' + P.half + '}', '= (' + sgn(C2) + '/nπ) · (1 − cos nπ)'], ['奇 × 奇 = 偶，左右一樣大：<b>右邊積完乘 2</b>。', 'sin 積分變 −cos，係數整理好。', '上限代進去是 cos nπ，下限是 cos 0 = 1。']),
        scCos('b_n = ' + sgn(D) + '/(nπ)，n 奇數'),
        scStem('答案', bn, st, 'f(t) = (' + sgn(D) + '/π)( sin ' + P.lh(1) + ' + ⅓ sin ' + P.lh(3) + ' + ⅕ sin ' + P.lh(5) + ' + … )')]
    }, o.meta);
  }

  /* ═════ 偶脈波：高 A，寬 ±T/4 ═════ */
  function evenPulse(o) {
    const P = PER[o.T], p = { T: o.T, P }, A = o.A, T = P.v, c = T / 4, h = T / 2, C2 = 2 * A;
    const a0s = A % 2 ? '@f{' + A + '}{2}' : String(A / 2), a0l = A % 2 ? A + '/2' : String(A / 2);
    const segs = [[-h, -c, 0], [-c, c, A], [c, h, 0]], sn = n => [0, 1, 0, -1][n % 4], an = n => C2 / (n * PI) * sn(n);
    const wv = { Y: [0, A * 1.2], tx: [[-h, '−' + P.half, '', -3], [-c, '−' + P.q, '', -4], [c, P.q], [h, P.half]], ty: [[A, String(A), 2]] };
    const st = { Y: [-C2 / PI * .5, C2 / PI * 1.1], ty: [[C2 / PI, C2 + '/π']], yl: 'a_n' };
    const ser = ' cos ' + P.h(1) + ' − @f{1}{3} cos ' + P.h(3) + ' + @f{1}{5} cos ' + P.h(5) + ' − @f{1}{7} cos ' + P.h(7) + ' + … ';
    return Object.assign({
      q: M('f(t) 如圖，週期 T = ' + o.T + '，在 −' + P.q + ' 到 ' + P.q + ' 之間是 ' + A + '，其他地方是 0。求 a_0、a_n、b_n。'),
      en: M('Find the Fourier series coefficients a_0, a_n, b_n of f(t) with period T = ' + o.T + '.'),
      fig: figWave(segs, T, wv),
      idea: M('左右對折完全重疊 → <b>偶函數</b> → b_n 直接寫 0，a_0 和 a_n 只積右半邊再乘 2。'),
      steps: [step1(p),
        S('看奇偶：左右一樣，是偶函數。', 'f(−t) = f(t) → b_n = 0', '偶 × sin（奇）＝奇，左右抵消，所以 b_n = 0。'),
        S('算 a_0：就是平均高度。', 'a_0 = @f{1}{T}@i{−T/2}{T/2} f(t) dt = @f{2}{' + o.T + '}@i{0}{' + P.q + '} ' + A + ' dt = ' + a0s, '右半邊只有 0 到 ' + P.q + ' 有值，所以上限寫 ' + P.q + '。檢查：一半時間是 ' + A + '、一半是 0，平均就是 ' + a0l + '。'),
        S('算 a_n：積一半、乘 2。', 'a_n = @f{4}{' + o.T + '}@i{0}{' + P.q + '} ' + A + ' cos ' + P.arg + ' dt = ' + (P.pre === '1' ? '' : P.pre + ' · ') + A + ' · [ ' + P.inv + ' sin ' + P.arg + ' ]_0^{' + P.q + '} = @f{' + C2 + '}{nπ} sin @f{nπ}{2}', '偶 × cos（偶）＝偶。∫ cos(kt) dt = @f{1}{k} sin(kt)，下限 sin 0 = 0 不見。'),
        S('代 sin(nπ/2)。', 'a_n = 0（n 偶數）；<b>@f{' + C2 + '}{nπ}</b>（n = 1, 5, 9…）；<b>−@f{' + C2 + '}{nπ}</b>（n = 3, 7, 11…）', '每次轉 90°：上、右左、下、右左。所以 +、0、−、0 輪流。' + fig(figSin())),
        S('寫成級數，畫頻譜。', 'f(t) = ' + a0s + ' + @f{' + C2 + '}{π}(' + ser + ')', '別忘了最前面的 a_0。正負號輪流，n = 3、7 往下畫。' + fig(figStem(an, st)))],
      ans: M('a_0 = ' + a0s + '，b_n = 0，a_n = @f{' + C2 + '}{nπ} sin @f{nπ}{2}<br>f(t) = ' + a0s + ' + @f{' + C2 + '}{π}(' + ser + ')'),
      chk: { segs, T, a0: A / 2, an, bn: () => 0 },
      story: () => [
        { t: '題目：左右一樣的脈波', en: 'THE PROBLEM', svg: bigWave(segs, T, Object.assign({ k: 'w' }, wv)) + row(300, 'T = ' + o.T + '　→　ω_0 = 2π/T = ' + lw[o.T], 'w0', { acc: 1, b: 1 }),
          steps: [{ sub: M('先看圖：中間一塊高 ' + A + '，其他是 0。'), on: 'w' }, { sub: M('第一件事：<b>找 T、算 ω_0</b>。'), on: 'w0' }] },
        { t: '看奇偶，先刪掉一個', en: 'EVEN FUNCTION', svg: plot(Object.assign({ x: 60, y: 125, w: 500, h: 120, fs: 15, X: [-h * 1.1, h * 1.1], xl: 't', yl: 'f(t)', fill: [{ p: [[-c, 0], [-c, A], [0, A], [0, 0]], k: 'L' }, { p: [[0, 0], [0, A], [c, A], [c, 0]], k: 'R' }], lines: [{ p: wave(segs, T, -h, h), w: 3 }], k: 'w' }, wv)) + row(300, '偶函數 → b_n = 0', 'z', { acc: 1, b: 1 }),
          steps: [{ sub: '只看一個週期。', on: 'w' }, { sub: '右邊這塊……', on: 'R' }, { sub: '跟左邊<b>一模一樣</b>，所以是偶函數。', on: 'L' }, { sub: M('偶函數只需要 cos：b_n <b>直接寫 0</b>。'), on: 'z' }] },
        calc('a₀：平均高度', 'AVERAGE', ['a_0 = (2/T) ∫_0^{' + P.q + '} ' + A + ' dt', '= ' + a0l], ['右半邊積完乘 2，再除以週期。', '一半時間是 ' + A + '、一半是 0，平均 <b>' + a0l + '</b>。']),
        calc('aₙ：積一半，乘 2', 'INTEGRATE HALF', ['a_n = (4/T) ∫_0^{' + P.q + '} ' + A + ' cos ' + P.larg + ' dt', '= (' + C2 + '/nπ) · [ sin ' + P.larg + ' ]_0^{' + P.q + '}', '= (' + C2 + '/nπ) · sin(nπ/2)'], ['過了 ' + P.q + ' 就是 0，所以<b>只積到 ' + P.q + '</b>。', 'cos 積分變 sin。', '下限 sin 0 = 0，只剩上限。']),
        scSin(['a_n = ±' + C2 + '/(nπ)', 'n 奇數，+ − 輪流']),
        scStem('答案', an, st, 'f(t) = ' + a0l + ' + (' + C2 + '/π)( cos ' + P.lh(1) + ' − ⅓ cos ' + P.lh(3) + ' + ⅕ cos ' + P.lh(5) + ' − … )')]
    }, o.meta);
  }

  /* ═════ 傅立葉積分：奇（0～c 是 A） ═════ */
  const specO = (A, c) => w => (Math.abs(w) < 1e-6 ? 0 : 2 * A / PI * (1 - Math.cos(c * w)) / w);
  const specE = (A, c) => w => (Math.abs(w) < 1e-6 ? 2 * A * c / PI : 2 * A / PI * Math.sin(c * w) / w);
  const red = (a, b) => { const q = (x, y) => (y ? q(y, x % y) : x), d = q(a, b); return [a / d, b / d]; };
  const pis = (k, a, b) => { const r = red(k * a, b); return (r[0] === 1 ? '' : r[0]) + 'π' + (r[1] === 1 ? '' : '/' + r[1]); };
  function oddFI(o) {
    const { A, c } = o, C2 = 2 * A, B = specO(A, c), z = [2, c], W = 4.4 * 2 * PI / c, pk = B(2.33 / c);
    const wp = [[-c * 1.45, 0], [-c, 0], [-c, -A], [0, -A], [0, A], [c, A], [c, 0], [c * 1.45, 0]];
    const wv = { X: [-c * 1.5, c * 1.5], Y: [-A * 1.15, A * 1.15], tx: [[-c, '−' + c, 'up', -4], [c, String(c)]], ty: [[A, String(A)], [-A, '−' + A, 1]], xl: 't', yl: 'f(t)' };
    const sp = { X: [-W, W], Y: [-pk * 1.15, pk * 1.15], xl: 'ω', yl: 'B(ω)', tx: [1, 2, 3].map(k => [k * 2 * PI / c, pis(k, 2, c)]).concat([1, 2, 3].map(k => [-k * 2 * PI / c, '−' + pis(k, 2, c), 'up'])) };
    const z1 = pis(1, 2, c), zf = red(2, c), zn = '@f{' + (zf[0] === 1 ? '' : zf[0]) + 'nπ}{' + zf[1] + '}';
    return Object.assign({
      q: M('f(t) 如圖（只出現一次，不重複）：0 到 ' + c + ' 是 ' + A + '、−' + c + ' 到 0 是 −' + A + '。求 f(t) 的傅立葉積分。'),
      en: 'Find the Fourier integral of the aperiodic function f(t) shown.',
      fig: svg(360, 165, plot(Object.assign({ x: 30, y: 26, w: 285, h: 112, lines: [{ p: wp, acc: 1, w: 2.4 }] }, wv)), '波形'),
      idea: M('不重複 → 用 A(ω)、B(ω)。左右差一個負號 → <b>奇函數</b> → A(ω) = 0，只算 B(ω)。'),
      steps: [
        S('不重複 → 傅立葉積分。', 'f(t) = @i{0}{∞} A(ω) cos ωt dω + @i{0}{∞} B(ω) sin ωt dω', '沒有週期，就沒有 a_0、a_n、b_n，換成 A(ω)、B(ω)。'),
        S('奇函數 → A(ω) = 0。', 'A(ω) = @f{1}{π}@i{−∞}{∞} f(t) cos ωt dt = 0', '奇 × 偶 = 奇，左右抵消。跟級數那邊的判斷一模一樣。'),
        S('B(ω)：積一半、乘 2。', 'B(ω) = @f{1}{π}@i{−∞}{∞} f(t) sin ωt dt = @f{2}{π}@i{0}{' + c + '} ' + A + ' sin ωt dt', '奇 × 奇 = 偶。過了 ' + c + ' 之後 f(t) = 0，所以 ∞ 換成 ' + c + '。'),
        S('積出來。', 'B(ω) = @f{' + C2 + '}{π} · [ −@f{cos ωt}{ω} ]_0^{' + c + '} = <b>@f{' + C2 + '}{π} · @f{1 − cos ' + c + 'ω}{ω}</b>', '負號把上下限對調：cos 0 − cos ' + c + 'ω = 1 − cos ' + c + 'ω。這裡不用代 cos nπ，因為 ω 可以是任何數。'),
        S('畫圖前看三件事。', 'ω → 0：@f{1 − cos ' + c + 'ω}{ω} → @f{' + c + ' sin ' + c + 'ω}{1} = 0<br>ω → ±∞：→ 0<br>等於 0 的點：cos ' + c + 'ω = 1 → ω = ' + zn, '① ω → 0 是 0/0，用羅必達（上下各微分）。② 分子最多到 2，分母一直變大，所以趨近 0。③ 1 − cos 永遠 ≥ 0，所以 ω &gt; 0 時 B ≥ 0、ω &lt; 0 時 B ≤ 0，碰到 0 就彈回去。'),
        S('寫答案、畫頻譜。', 'f(t) = @i{0}{∞} @f{' + C2 + '}{π} · @f{1 − cos ' + c + 'ω}{ω} sin ωt dω', '是一條<b>連續</b>的曲線，不是一根一根。' + fig(svg(360, 175, plot(Object.assign({ x: 22, y: 26, w: 300, h: 122, fs: 11, lines: [{ p: samp(B, -W, W, 400), acc: 1, w: 2.2 }] }, sp)), 'B(ω) 頻譜')))],
      ans: M('A(ω) = 0，B(ω) = @f{' + C2 + '}{π} · @f{1 − cos ' + c + 'ω}{ω}'),
      chkI: { f: t => (t > 0 && t < c ? A : t < 0 && t > -c ? -A : 0), c, A: () => 0, B },
      story: () => [
        { t: '題目：只出現一次的波', en: 'THE PROBLEM', svg: plot(Object.assign({ x: 60, y: 120, w: 500, h: 140, fs: 15, k: 'w', lines: [{ p: wp, acc: 1, w: 3 }] }, wv)) + row(300, '奇函數 → A(ω) = 0', 'z', { acc: 1, b: 1 }),
          steps: [{ sub: '這次<b>不重複</b>，所以用傅立葉積分。', on: 'w' }, { sub: '左右差一個負號，<b>奇函數</b>，只剩 sin。', on: 'z' }] },
        calc('只算 B(ω)', 'COMPUTE B', ['B(ω) = (2/π) ∫_0^{' + c + '} ' + A + ' sin ωt dt', '= (' + C2 + '/π) · [ −cos ωt / ω ]_0^{' + c + '}', '= (' + C2 + '/π) · (1 − cos ' + c + 'ω)/ω'], ['積右半邊乘 2；過了 ' + c + ' 就沒東西了。', '對 t 積分，<b>ω 當成常數</b>。', '算到這裡就停，<b>不用代 cos nπ</b>。']),
        calc('怎麼畫這條曲線？', 'THREE CHECKS', ['ω → 0：值是 0（羅必達）', 'ω → ∞：越來越小 → 0', '碰到 0 的點：ω = ' + z1 + ' 的倍數'], ['先看中間：0/0，上下各微分一次，得 0。', '再看兩邊：分母一直變大，所以趨近 0。', '最後找零點：cos ' + c + 'ω = 1 的地方。']),
        { t: '答案：連續頻譜', en: 'CONTINUOUS SPECTRUM', svg: plot(Object.assign({ x: 60, y: 110, w: 500, h: 140, fs: 14, k: 'p', lines: [{ p: samp(B, -W, W, 400), acc: 1, w: 3 }] }, sp)), steps: [{ sub: '右邊在上、左邊在下，碰到零點就彈回去。', on: 'p' }, { sub: '一條<b>連續的線</b>：每個頻率都有一點。' }] }]
    }, o.meta);
  }
  function evenFI(o) {
    const { A, c } = o, C2 = 2 * A, F = specE(A, c), W = 4.3 * PI / c, top = 2 * A * c / PI, zf = red(1, c);
    const wp = [[-c * 1.5, 0], [-c, 0], [-c, A], [c, A], [c, 0], [c * 1.5, 0]];
    const wv = { X: [-c * 1.6, c * 1.6], Y: [0, A * 1.25], tx: [[-c, '−' + c], [c, String(c)]], ty: [[A, String(A), 2]], xl: 't', yl: 'f(t)' };
    const sp = { X: [-W, W], Y: [-top * .27, top * 1.05], xl: 'ω', yl: 'A(ω)', ty: [[top, 2 * A * c + '/π']], tx: [1, 2, 3].map(k => [k * PI / c, pis(k, 1, c)]).concat([1, 2, 3].map(k => [-k * PI / c, '−' + pis(k, 1, c)])) };
    return Object.assign({
      q: M('f(t) 如圖（只出現一次）：−' + c + ' 到 ' + c + ' 之間是 ' + A + '，其他地方是 0。求 f(t) 的傅立葉積分。'),
      en: 'Find the Fourier integral of the aperiodic function f(t) shown.',
      fig: svg(360, 160, plot(Object.assign({ x: 30, y: 28, w: 285, h: 100, lines: [{ p: wp, acc: 1, w: 2.4 }] }, wv)), '波形'),
      idea: M('不重複 → A(ω)、B(ω)。左右一樣 → <b>偶函數</b> → B(ω) = 0，只算 A(ω)。'),
      steps: [
        S('不重複 → 傅立葉積分。', 'f(t) = @i{0}{∞} A(ω) cos ωt dω + @i{0}{∞} B(ω) sin ωt dω', '沒有週期，用 A(ω)、B(ω)。'),
        S('偶函數 → B(ω) = 0。', 'B(ω) = @f{1}{π}@i{−∞}{∞} f(t) sin ωt dt = 0', '偶 × 奇 = 奇，左右抵消。'),
        S('A(ω)：積一半、乘 2。', 'A(ω) = @f{1}{π}@i{−∞}{∞} f(t) cos ωt dt = @f{2}{π}@i{0}{' + c + '} ' + A + ' cos ωt dt', '過了 ' + c + ' 之後 f(t) = 0，所以 ∞ 換成 ' + c + '。'),
        S('積出來。', 'A(ω) = @f{' + C2 + '}{π} · [ @f{sin ωt}{ω} ]_0^{' + c + '} = <b>@f{' + C2 + '}{π} · @f{sin ' + c + 'ω}{ω}</b>', '對 t 積分，ω 當常數。下限 sin 0 = 0 不見。'),
        S('畫圖前看三件事。', 'ω → 0：@f{sin ' + c + 'ω}{ω} → @f{' + c + ' cos ' + c + 'ω}{1} = ' + c + '，所以 A(0) = @f{' + C2 + '}{π} · ' + c + ' = @f{' + 2 * A * c + '}{π}<br>ω → ±∞：→ 0<br>等於 0 的點：sin ' + c + 'ω = 0 → ω = @f{nπ}{' + c + '}（n ≠ 0）', '① 0/0 用羅必達，中間是最高點。② 分母一直變大，兩邊趨近 0。③ sin 會穿過 0，所以曲線一正一負。另外 sin ' + c + 'ω/ω 是偶函數，左右對稱。'),
        S('寫答案、畫頻譜。', 'f(t) = @i{0}{∞} @f{' + C2 + '}{π} · @f{sin ' + c + 'ω}{ω} cos ωt dω', '中間最高、兩邊抖著變小。' + fig(svg(360, 175, plot(Object.assign({ x: 22, y: 26, w: 300, h: 122, fs: 11, lines: [{ p: samp(F, -W, W, 400), acc: 1, w: 2.2 }] }, sp)), 'A(ω) 頻譜')))],
      ans: M('A(ω) = @f{' + C2 + '}{π} · @f{sin ' + c + 'ω}{ω}，B(ω) = 0'),
      chkI: { f: t => (Math.abs(t) < c ? A : 0), c, A: F, B: () => 0 },
      story: () => [
        { t: '題目：只出現一次的方塊', en: 'THE PROBLEM', svg: plot(Object.assign({ x: 60, y: 125, w: 500, h: 125, fs: 15, k: 'w', lines: [{ p: wp, acc: 1, w: 3 }] }, wv)) + row(300, '偶函數 → B(ω) = 0', 'z', { acc: 1, b: 1 }),
          steps: [{ sub: '<b>不重複</b>，用傅立葉積分。', on: 'w' }, { sub: '左右一樣，<b>偶函數</b>，只剩 cos。', on: 'z' }] },
        calc('只算 A(ω)', 'COMPUTE A', ['A(ω) = (2/π) ∫_0^{' + c + '} ' + A + ' cos ωt dt', '= (' + C2 + '/π) · [ sin ωt / ω ]_0^{' + c + '}', '= (' + C2 + '/π) · sin ' + c + 'ω / ω'], ['積右半邊乘 2；過了 ' + c + ' 就沒東西了。', '對 t 積分，<b>ω 當成常數</b>。', '下限是 0，只剩上限。']),
        calc('怎麼畫這條曲線？', 'THREE CHECKS', ['ω → 0：sin ' + c + 'ω/ω → ' + c + '，最高點 ' + 2 * A * c + '/π', 'ω → ∞：越來越小 → 0', '零點：ω = nπ/' + c + '，n ≠ 0'], ['先看中間：0/0，羅必達一次，得 ' + c + '。', '再看兩邊：趨近 0。', '最後找零點：sin ' + c + 'ω = 0 的地方。']),
        { t: '答案：連續頻譜', en: 'CONTINUOUS SPECTRUM', svg: plot(Object.assign({ x: 60, y: 112, w: 500, h: 140, fs: 14, k: 'p', lines: [{ p: samp(F, -W, W, 400), acc: 1, w: 3 }] }, sp)), steps: [{ sub: '中間最高，往兩邊抖著變小，左右對稱。', on: 'p' }, { sub: '一條<b>連續的線</b>：每個頻率都有一點。' }] }]
    }, o.meta);
  }

  const T = (n, title, x) => Object.assign({ id: 't' + n, kind: 'ex', no: '老師 ' + n, tag: '老師例題 ' + n, title }, x);
  const Q = (n, title, x) => Object.assign({ id: 'q' + n, kind: 'pp', no: '仿 ' + n, tag: '仿題 ' + n, title }, x);
  const items = [];

  /* ═════ 老師例題 ═════ */
  items.push(T(1, 'T = 2π 時，級數長什麼樣子', {
    q: M('f(t) = f(t + T)，T = 2π。把 f(t) 的傅立葉級數展開寫出來。'), en: 'Write out the Fourier series of a function with period T = 2π.',
    idea: M('只是把 ω_0 算出來代進公式，順便認識每一項叫什麼。'),
    steps: [S('算 ω_0。', 'ω_0 = 2πf = @f{2π}{T} = @f{2π}{2π} = 1', 'T = 2π 最方便：ω_0 剛好是 1。'),
      S('代進公式。', 'f(t) = a_0 + @s a_n cos nt + @s b_n sin nt', 'cos nω_0t 變成 cos nt。'),
      S('把 Σ 拆開看。', 'f(t) = a_0 + a_1 cos t + a_2 cos 2t + a_3 cos 3t + …<br>　　　 + b_1 sin t + b_2 sin 2t + b_3 sin 3t + …', 'a_0 是<b>直流</b>；n = 1 是<b>基頻</b>；n = 2、3… 是 2 倍頻、3 倍頻。'),
      S('係數公式。', 'a_0 = @f{1}{T}@i{−T/2}{T/2} f(t) dt<br>a_n = @f{2}{T}@i{−T/2}{T/2} f(t) cos nt dt<br>b_n = @f{2}{T}@i{−T/2}{T/2} f(t) sin nt dt', '注意 a_0 前面是 1/T，a_n、b_n 前面是 2/T。')],
    ans: M('f(t) = a_0 + @s a_n cos nt + @s b_n sin nt（ω_0 = 1）') }));

  const sqS = [[-PI, 0, -1], [0, PI, 1]], sqW = { Y: [-1.2, 1.2], tx: [[-PI, '−π', '', -12], [PI, 'π', '', 8]], ty: [[1, '1'], [-1, '−1', 1]] }, sqB = n => (n % 2 ? 4 / (n * PI) : 0), sqSt = { Y: [0, 1.4], ty: [[4 / PI, '4/π']], yl: 'b_n' };
  items.push(T(2, '±1 方波（照定義，三個都算）', {
    q: M('f(t) = f(t + 2π) 如圖：0 到 π 是 1、−π 到 0 是 −1。求 a_0、a_n、b_n。'), en: M('f(t) = f(t + 2π) as shown. Find a_0, a_n, b_n of its Fourier series.'),
    fig: figWave(sqS, 2 * PI, sqW), idea: M('第一題先不用奇偶偷吃步，三個係數都老實算一次。f(t) 有兩段，所以積分要<b>拆成兩段</b>。'),
    steps: [step1({ T: '2π', P: PER['2π'] }),
      S('算 a_0：平均高度。', 'a_0 = @f{1}{2π}@i{−π}{π} f(t) dt = @f{1}{2π}[ @i{−π}{0} (−1) dt + @i{0}{π} 1 dt ] = @f{1}{2π}(−π + π) = 0', '在 0 切一刀：左邊代 −1，右邊代 1。上下面積一樣大，平均是 0。'),
      S('算 a_n。', 'a_n = @f{1}{π}[ @i{−π}{0} (−1) cos nt dt + @i{0}{π} cos nt dt ] = @f{1}{π}( −@f{1}{n} sin nt |_{−π}^0 + @f{1}{n} sin nt |_0^π ) = 0', 'sin 0、sin nπ、sin(−nπ) 全部是 0。'),
      S('算 b_n。', 'b_n = @f{1}{π}[ @i{−π}{0} (−1) sin nt dt + @i{0}{π} sin nt dt ] = @f{1}{π}( @f{1}{n} cos nt |_{−π}^0 − @f{1}{n} cos nt |_0^π )', '∫ sin nt dt = −@f{1}{n} cos nt。左邊那段原本就有 −1，負負得正。'),
      S('代上下限。', 'b_n = @f{1}{nπ}[ (1 − cos nπ) − (cos nπ − 1) ] = @f{2}{nπ}(1 − cos nπ)', 'cos 是偶函數：cos(−nπ) = cos nπ。兩段其實一樣大，所以是 2 倍。'),
      S('代 cos nπ。', '1 − cos nπ = 0（n 偶數）、2（n 奇數）<br>b_n = 0（n 偶數）；<b>b_n = @f{4}{nπ}</b>（n 奇數）', 'nπ 是轉 n 個半圈：偶數回到 1，奇數停在 −1。' + fig(figCos())),
      S('寫成級數，畫頻譜。', 'f(t) = @f{4}{π}( sin t + @f{1}{3} sin 3t + @f{1}{5} sin 5t + … )', '只有奇數倍頻。' + fig(figStem(sqB, sqSt)))],
    ans: M('a_0 = 0，a_n = 0，b_n = @f{4}{nπ}（n 奇數）、0（n 偶數）<br>f(t) = @f{4}{π}( sin t + @f{1}{3} sin 3t + @f{1}{5} sin 5t + … )'),
    chk: { segs: sqS, T: 2 * PI, a0: 0, an: () => 0, bn: sqB },
    story: () => [
      { t: '題目：±1 方波', en: 'THE PROBLEM', svg: bigWave(sqS, 2 * PI, Object.assign({ k: 'w' }, sqW)) + row(290, 'T = 2π　→　ω_0 = 1', 'w0', { acc: 1, b: 1 }), steps: [{ sub: '一上一下的方波，一直重複。', on: 'w' }, { sub: M('先找 T、算 ω_0。'), on: 'w0' }] },
      { t: '積分要切兩段', en: 'SPLIT AT ZERO', svg: plot(Object.assign({ x: 60, y: 125, w: 500, h: 120, fs: 15, k: 'w', X: [-PI * 1.1, PI * 1.1], xl: 't', yl: 'f(t)', fill: [{ p: [[-PI, 0], [-PI, -1], [0, -1], [0, 0]], neg: 1, k: 'L' }, { p: [[0, 0], [0, 1], [PI, 1], [PI, 0]], k: 'R' }], lines: [{ p: [[-PI, -1], [0, -1], [0, 1], [PI, 1]], w: 3 }] }, sqW)) + row(290, 'a_0 = 平均 = 0', 'z', { acc: 1, b: 1 }), steps: [{ sub: '一個週期裡 f(t) 有兩段，在 0 <b>切一刀</b>。', on: 'w' }, { sub: '左邊代 −1、右邊代 1。', on: 'L R' }, { sub: M('兩塊面積抵消，平均高度 a_0 = 0。'), on: 'z' }] },
      calc('aₙ 也是 0', 'A SUB N', ['a_n = (1/π)[ −∫_{−π}^0 cos nt dt + ∫_0^π cos nt dt ]', '= (1/π)[ −sin nt/n |_{−π}^0 + sin nt/n |_0^π ]', '= 0'], ['一樣切兩段。', 'cos 積分變 sin。', 'π 的整數倍，sin 全部是 0。']),
      calc('算 bₙ', 'B SUB N', ['b_n = (1/π)[ −∫_{−π}^0 sin nt dt + ∫_0^π sin nt dt ]', '= (1/nπ)[ (1 − cos nπ) + (1 − cos nπ) ]', '= (2/nπ)(1 − cos nπ)'], ['一樣切兩段。', 'sin 積分變 −cos，代上下限。', '兩段<b>剛好一樣大</b>，所以是 2 倍。']),
      scCos('b_n = 4/(nπ)，n 奇數'), scStem('答案', sqB, sqSt, 'f(t) = (4/π)( sin t + ⅓ sin 3t + ⅕ sin 5t + … )')] }));

  const pS = [[-PI, -PI / 2, 0], [-PI / 2, PI / 2, 1], [PI / 2, PI, 0]], pA = n => 2 / (n * PI) * [0, 1, 0, -1][n % 4], pW = { Y: [0, 1.2], tx: [[-PI, '−π'], [-PI / 2, '−π/2'], [PI / 2, 'π/2'], [PI, 'π']], ty: [[1, '1', 2]] }, pSt = { Y: [-.32, .7], ty: [[2 / PI, '2/π']], yl: 'a_n' };
  items.push(T(3, '高 1 的脈波（照定義，三個都算）', {
    q: M('f(t) = f(t + 2π) 如圖：−π/2 到 π/2 是 1，其他是 0。求 a_0、a_n、b_n。'), en: M('f(t) = f(t + 2π) as shown. Find a_0, a_n, b_n of its Fourier series.'),
    fig: figWave(pS, 2 * PI, pW), idea: M('f(t) = 0 的地方積分是 0，所以上下限<b>直接縮成 −π/2 到 π/2</b>。'),
    steps: [step1({ T: '2π', P: PER['2π'] }),
      S('算 a_0：平均高度。', 'a_0 = @f{1}{2π}@i{−π}{π} f(t) dt = @f{1}{2π}@i{−π/2}{π/2} 1 dt = @f{1}{2π} · π = @f{1}{2}', '一半時間是 1、一半是 0，平均當然是 ½。'),
      S('算 a_n。', 'a_n = @f{1}{π}@i{−π/2}{π/2} cos nt dt = @f{1}{nπ} sin nt |_{−π/2}^{π/2} = @f{1}{nπ}[ sin @f{nπ}{2} − sin(−@f{nπ}{2}) ] = @f{2}{nπ} sin @f{nπ}{2}', 'sin(−x) = −sin x，減負的變成加，所以是 2 倍。'),
      S('代 sin(nπ/2)。', 'a_n = 0（n 偶數）；<b>@f{2}{nπ}</b>（n = 1, 5, 9…）；<b>−@f{2}{nπ}</b>（n = 3, 7, 11…）', '每次轉 90°，看高度。' + fig(figSin())),
      S('算 b_n。', 'b_n = @f{1}{π}@i{−π/2}{π/2} sin nt dt = @f{−1}{nπ}[ cos @f{nπ}{2} − cos(−@f{nπ}{2}) ] = 0', 'cos(−x) = cos x，兩個一樣，相減是 0。'),
      S('寫成級數。', 'f(t) = @f{1}{2} + @f{2}{π}( cos t − @f{1}{3} cos 3t + @f{1}{5} cos 5t − @f{1}{7} cos 7t + … )', '別忘了最前面的 ½。' + fig(figStem(pA, pSt)))],
    ans: M('a_0 = @f{1}{2}，a_n = @f{2}{nπ} sin @f{nπ}{2}，b_n = 0<br>f(t) = @f{1}{2} + @f{2}{π}( cos t − @f{1}{3} cos 3t + @f{1}{5} cos 5t − … )'),
    chk: { segs: pS, T: 2 * PI, a0: .5, an: pA, bn: () => 0 },
    story: () => [
      { t: '題目：高 1 的脈波', en: 'THE PROBLEM', svg: bigWave(pS, 2 * PI, Object.assign({ k: 'w' }, pW)) + row(300, 'a_0 = 平均 = ½', 'z', { acc: 1, b: 1 }), steps: [{ sub: '一半時間是 1，一半時間是 0。', on: 'w' }, { sub: M('平均高度就是 <b>½</b>，這就是 a_0。'), on: 'z' }] },
      calc('算 aₙ', 'A SUB N', ['a_n = (1/π) ∫_{−π/2}^{π/2} cos nt dt', '= (1/nπ)[ sin(nπ/2) − sin(−nπ/2) ]', '= (2/nπ) sin(nπ/2)'], ['f = 0 的地方不用積，<b>上下限縮小</b>。', 'cos 積分變 sin，代上下限。', '減一個負的 = 加，所以變 2 倍。']),
      scSin(['a_n = ±2/(nπ)', 'n 奇數，+ − 輪流']),
      calc('bₙ 是 0', 'B SUB N', ['b_n = (1/π) ∫_{−π/2}^{π/2} sin nt dt', '= −(1/nπ)[ cos(nπ/2) − cos(−nπ/2) ]', '= 0'], ['一樣的上下限。', 'sin 積分變 −cos。', 'cos 正負角一樣，相減就沒了。']),
      scStem('答案', pA, pSt, 'f(t) = ½ + (2/π)( cos t − ⅓ cos 3t + ⅕ cos 5t − … )')] }));

  const mini = (f, a, y, yl, nm) => svg(360, 150, plot({ x: 40, y: 24, w: 280, h: 104, X: [-a, a], Y: y, xl: 't', yl, lines: [{ p: samp(f, -a, a), acc: 1, w: 2.4 }] }), nm);
  items.push(T(4, 'cos t、t²、sin t、t³ 是奇還是偶', {
    q: '判斷 cos t、t²、sin t、t³ 是偶函數還是奇函數。', en: 'Determine whether cos t, t², sin t, t³ are even or odd.',
    idea: M('把 t 換成 −t：沒變 → 偶；多一個負號 → 奇。看圖的話，左右對折重疊 → 偶；轉 180° 重疊 → 奇。'),
    steps: [S('cos t。', 'cos(−t) = cos t → <b>偶 even</b>', '左右像照鏡子。' + fig(mini(Math.cos, 7, [-1.2, 1.2], 'cos t', 'cos t'))), S('t²。', '(−t)^2 = t^2 → <b>偶 even</b>', '負的平方變正。' + fig(mini(t => t * t, 2, [0, 4], 't^2', 't 平方'))),
      S('sin t。', 'sin(−t) = −sin t → <b>奇 odd</b>', '左右差一個負號。' + fig(mini(Math.sin, 7, [-1.2, 1.2], 'sin t', 'sin t'))), S('t³。', '(−t)^3 = −t^3 → <b>奇 odd</b>', '負的三次方還是負的。次方是偶數 → 偶，奇數 → 奇，名字就是這樣來的。' + fig(mini(t => t * t * t, 2, [-8, 8], 't^3', 't 三次方')))],
    ans: '偶：cos t、t²；奇：sin t、t³' }));
  items.push(T(5, '奇偶相乘', {
    q: 'f、g 是偶函數，h、p 是奇函數。判斷 ① f(t)g(t) ② f(t)h(t) ③ p(t)g(t) ④ h(t)p(t) 是奇還是偶。', en: 'f, g are even and h, p are odd. Is each product even or odd?',
    idea: '每個都把 t 換成 −t，數數看冒出幾個負號。',
    steps: [S('① 偶 × 偶。', 'f(−t)g(−t) = f(t)g(t) → <b>偶</b>', '沒有負號。'), S('② 偶 × 奇。', 'f(−t)h(−t) = f(t)·(−h(t)) = −f(t)h(t) → <b>奇</b>', '一個負號。'), S('③ 奇 × 偶。', 'p(−t)g(−t) = (−p(t))·g(t) = −p(t)g(t) → <b>奇</b>', '一個負號。'), S('④ 奇 × 奇。', 'h(−t)p(−t) = (−h(t))(−p(t)) = h(t)p(t) → <b>偶</b>', '兩個負號抵消。跟「正負號相乘」一樣記：偶＝正、奇＝負。')],
    ans: '① 偶　② 奇　③ 奇　④ 偶（偶當「正」、奇當「負」來乘）' }));
  items.push(T(6, '±3 方波（右邊是負的）', oddSq({ T: '2π', A: -3 })));
  items.push(T(7, '高 2 的脈波', evenPulse({ T: '2π', A: 2 })));
  items.push(T(8, '±4 方波，T = 8（不是 2π）', oddSq({ T: '8', A: -4 })));
  items.push(T(9, '高 3 的脈波，T = 12', evenPulse({ T: '12', A: 3 })));
  items.push(T(10, '傅立葉積分：奇函數 ±2', oddFI({ A: 2, c: 10 })));
  items.push(T(11, '傅立葉積分：偶函數，高 2', evenFI({ A: 2, c: 5 })));

  /* 方塊的傅立葉轉換 */
  function rectFT(A, c, X) {
    const F = w => (Math.abs(w) < 1e-6 ? 2 * A * c : 2 * A * Math.sin(c * w) / w), W = 4.3 * PI / c, top = 2 * A * c, C2 = 2 * A;
    const wp = [[-c * 1.5, 0], [-c, 0], [-c, A], [c, A], [c, 0], [c * 1.5, 0]];
    const wv = { X: [-c * 1.6, c * 1.6], Y: [0, A * 1.25], tx: [[-c, '−' + c], [c, String(c)]], ty: [[A, String(A), 2]], xl: 't', yl: 'f(t)' };
    const sp = { X: [-W, W], Y: [-top * .27, top * 1.05], xl: 'ω', yl: 'F(ω)', ty: [[top, String(top)]], tx: [1, 2, 3].map(k => [k * PI / c, pis(k, 1, c)]).concat([1, 2, 3].map(k => [-k * PI / c, '−' + pis(k, 1, c)])) };
    return Object.assign({
      q: M('f(t) 如圖：−' + c + ' 到 ' + c + ' 之間是 ' + A + '，其他是 0。求 F(ω)，以及 A(ω)、B(ω)。'), en: 'Find the Fourier transform F(ω) and the Fourier integral coefficients A(ω), B(ω) of f(t).',
      fig: svg(360, 160, plot(Object.assign({ x: 30, y: 28, w: 285, h: 100, lines: [{ p: wp, acc: 1, w: 2.4 }] }, wv)), '波形'),
      idea: M('兩條路都可以：先算 F(ω) 再拆成 A、B；或先算 A、B 再合成 F(ω)。橋是 <b>F(ω) = πA(ω) − jπB(ω)</b>。'),
      steps: [S('路線一：直接套定義。', 'F(ω) = @i{−∞}{∞} f(t) e^{−jωt} dt = @i{−' + c + '}{' + c + '} ' + A + ' e^{−jωt} dt', '<b>不能</b>直接「積一半乘 2」：e^{−jωt} = cos ωt − j sin ωt，不是偶函數。'),
        S('積出來。', 'F(ω) = ' + A + ' · @f{−1}{jω} · e^{−jωt} |_{−' + c + '}^{' + c + '} = j@f{' + A + '}{ω}( e^{−j' + c + 'ω} − e^{j' + c + 'ω} )', '−@f{1}{j} = j（因為 @f{1}{j} = −j）。'),
        S('用尤拉公式拆開。', 'e^{−j' + c + 'ω} − e^{j' + c + 'ω} = −2j sin ' + c + 'ω<br>F(ω) = j@f{' + A + '}{ω} · (−2j sin ' + c + 'ω) = <b>@f{' + C2 + ' sin ' + c + 'ω}{ω}</b>', 'cos 抵消，剩兩個 −j sin。j · (−2j) = −2j² = 2。'),
        S('拆成 A、B。', 'πA(ω) − jπB(ω) = @f{' + C2 + ' sin ' + c + 'ω}{ω}<br>A(ω) = @f{' + C2 + '}{π} · @f{sin ' + c + 'ω}{ω}，B(ω) = 0', 'F(ω) 沒有 j 的部分，所以 B = 0。實部除以 π 就是 A。'),
        S('路線二：先算 A、B。', 'A(ω) = @f{2}{π}@i{0}{' + c + '} ' + A + ' cos ωt dt = @f{' + C2 + '}{π} · @f{sin ' + c + 'ω}{ω}，B(ω) = 0', 'f 是偶函數，這裡就可以積一半乘 2。跟傅立葉積分那題一模一樣。'),
        S('合成 F(ω)。', 'F(ω) = πA(ω) − jπB(ω) = π · @f{' + C2 + '}{π} · @f{sin ' + c + 'ω}{ω} = @f{' + C2 + ' sin ' + c + 'ω}{ω}', '兩條路答案一樣，可以互相驗算。' + fig(svg(360, 175, plot(Object.assign({ x: 30, y: 26, w: 290, h: 122, fs: 11, lines: [{ p: samp(F, -W, W, 400), acc: 1, w: 2.2 }] }, sp)), 'F(ω)')))],
      ans: M('F(ω) = @f{' + C2 + ' sin ' + c + 'ω}{ω}，A(ω) = @f{' + C2 + '}{π} · @f{sin ' + c + 'ω}{ω}，B(ω) = 0'),
      chkF: { f: t => (Math.abs(t) < c ? A : 0), lo: -c, hi: c, re: F, im: () => 0 },
      story: () => [
        { t: '題目：方塊的轉換', en: 'THE PROBLEM', svg: plot(Object.assign({ x: 60, y: 125, w: 500, h: 125, fs: 15, k: 'w', lines: [{ p: wp, acc: 1, w: 3 }] }, wv)) + row(300, '橋：F(ω) = πA(ω) − jπB(ω)', 'z', { acc: 1, b: 1 }), steps: [{ sub: '要求 F(ω)，也要求 A(ω)、B(ω)。', on: 'w' }, { sub: '有這座<b>橋</b>，算一邊就好，另一邊用換的。', on: 'z' }] },
        calc('路線一：直接積', 'DIRECT', ['F(ω) = ∫_{−' + c + '}^{' + c + '} ' + A + ' e^{−jωt} dt', '= j(' + A + '/ω)( e^{−j' + c + 'ω} − e^{j' + c + 'ω} )', '= j(' + A + '/ω)( −2j sin ' + c + 'ω )', '= ' + C2 + ' sin ' + c + 'ω / ω'], ['f = 0 的地方不用積。', '指數積分除以 −jω；而 −1/j = j。', '尤拉公式拆開，<b>cos 抵消</b>、sin 變兩倍。', 'j 乘 −2j 等於 2。']),
        calc('過橋：拆成 A、B', 'CROSS THE BRIDGE', ['πA − jπB = ' + C2 + ' sin ' + c + 'ω / ω', 'A(ω) = (' + C2 + '/π) · sin ' + c + 'ω / ω', 'B(ω) = 0'], ['左邊放橋，右邊放剛才的答案。', '實部除以 π，就是 A。', '沒有 j 的部分，所以 B = 0。']),
        { t: '答案', en: 'ANSWER', svg: plot(Object.assign({ x: 60, y: 112, w: 500, h: 135, fs: 14, k: 'p', lines: [{ p: samp(F, -W, W, 400), acc: 1, w: 3 }] }, sp)), steps: [{ sub: 'F(ω) 就是 A(ω) 的 π 倍，形狀一樣。', on: 'p' }] }]
    }, X);
  }
  items.push(T(12, '方塊的傅立葉轉換，再換成 A、B', rectFT(5, 10)));

  /* 指數衰減 */
  const expFig = two => { const f = t => (t < 0 ? (two ? Math.exp(t) : 0) : Math.exp(-t)); const p = two ? samp(f, -4, 4) : [[-3, 0], [0, 0]].concat(samp(f, 0, 4)); return { X: two ? [-4, 4] : [-3, 4], Y: [0, 1.2], xl: 't', yl: 'f(t)', ty: [[1, '1']], lines: [{ p, acc: 1, w: 2.4 }] }; };
  function oneExp(a, k, X) {                                   /* k·e^{−at}, t ≥ 0；a 可以是字母 */
    const at = (a === 'a' ? 'a' : a), kk = k === 1 ? '' : k + '', N = k === 1 ? '1' : String(k), n = typeof a === 'number' ? a : 1.3;
    const o = expFig(false); if (k !== 1) o.ty = [[1, N]];
    return Object.assign({
      q: M('f(t) = ' + kk + 'e^{−' + at + 't}，t ≥ 0（t &lt; 0 時 f(t) = 0）' + (a === 'a' ? '，a &gt; 0' : '') + '。求 ① F(ω) ② F(s)。'), en: M('f(t) = ' + kk + 'e^{−' + at + 't} for t ≥ 0, and 0 for t &lt; 0. Find F(ω) and F(s).'),
      fig: svg(360, 150, plot(Object.assign({ x: 30, y: 26, w: 285, h: 100 }, o)), '單邊指數'),
      idea: M('t &lt; 0 完全沒東西 → 傅立葉和拉普拉斯積的是<b>同一段</b> → 只要把 jω 和 s 互換。'),
      steps: [S('① 套定義，下限從 0 開始。', 'F(ω) = @i{−∞}{∞} f(t) e^{−jωt} dt = @i{0}{∞} ' + kk + 'e^{−' + at + 't} e^{−jωt} dt = @i{0}{∞} ' + kk + 'e^{−(' + at + '+jω)t} dt', 't &lt; 0 是 0，不用積。兩個指數相乘，次方相加。'),
        S('積出來。', 'F(ω) = @f{−' + N + '}{' + at + ' + jω} · e^{−(' + at + '+jω)t} |_0^∞ = @f{−' + N + '}{' + at + ' + jω}(0 − 1) = <b>@f{' + N + '}{' + at + ' + jω}</b>', 't → ∞ 時 e^{−' + at + 't} → 0，所以整個是 0；t = 0 時是 1。e^{−jωt} 只會轉圈，長度永遠是 1，擋不住衰減。'),
        S('② 檢查條件，再把 jω 換成 s。', 'f(t) = 0（t &lt; 0）成立 → F(s) = F(ω) |_{jω = s} = <b>@f{' + N + '}{s + ' + at + '}</b>', '一定要先寫出「t &lt; 0 時 f(t) = 0」這個條件，才能直接換。'),
        S('反過來也可以。', '查表：ℒ(' + kk + 'e^{−' + at + 't}) = @f{' + N + '}{s + ' + at + '} → F(ω) = F(s) |_{s = jω} = @f{' + N + '}{jω + ' + at + '}', '拉普拉斯的表你已經有了，這樣最快。')],
      ans: M('F(ω) = @f{' + N + '}{' + at + ' + jω}，F(s) = @f{' + N + '}{s + ' + at + '}'),
      chkF: { f: t => (t >= 0 ? k * Math.exp(-n * t) : 0), lo: 0, hi: 40, re: w => k * n / (n * n + w * w), im: w => -k * w / (n * n + w * w) },
      story: () => [
        { t: '題目：右邊才有的衰減', en: 'THE PROBLEM', svg: plot(Object.assign({ x: 70, y: 125, w: 480, h: 120, fs: 15, k: 'w' }, o)) + row(292, 't &lt; 0 的時候，f(t) = 0', 'z', { acc: 1, b: 1 }), steps: [{ sub: '從 t = 0 才開始，慢慢衰減。', on: 'w' }, { sub: '<b>左邊完全沒東西</b>，這是這題的關鍵。', on: 'z' }] },
        calc('直接積', 'INTEGRATE', ['F(ω) = ∫_0^∞ ' + kk + 'e^{−(' + at + '+jω)t} dt', '= −' + N + '/(' + at + '+jω) · (0 − 1)', '= ' + N + ' / (' + at + ' + jω)'], ['次方合併成一個。', '∞ 那端衰減到 0，0 那端是 1。', '負負得正。']),
        calc('換成 F(s)', 'S AND J OMEGA', ['左邊沒東西 → 兩種轉換積同一段', 'jω 換成 s', 'F(s) = ' + N + ' / (s + ' + at + ')'], ['傅立葉從 −∞ 積，但左邊是 0，等於<b>從 0 開始</b>。', '這時候才可以直接換。', '跟查表的答案一樣。'])]
    }, X);
  }
  function twoExp(a, X) {
    const at = String(a), n = typeof a === 'number' ? a : 1.3, a2 = a === 'a' ? 'a^2' : String(a * a), N = a === 'a' ? '2a' : String(2 * a), o = expFig(true);
    return Object.assign({
      q: M('f(t) = e^{−' + at + 't}（t &gt; 0）、e^{' + at + 't}（t &lt; 0）' + (a === 'a' ? '，a &gt; 0' : '') + '。求 ① F(ω) ② F(s)。'), en: M('f(t) = e^{−' + at + 't} for t &gt; 0 and e^{' + at + 't} for t &lt; 0. Find F(ω) and F(s).'),
      fig: svg(360, 150, plot(Object.assign({ x: 30, y: 26, w: 285, h: 100 }, o)), '雙邊指數'),
      idea: M('左邊<b>有東西</b> → 傅立葉兩邊都要積、拉普拉斯只看右邊 → 兩個<b>不能互換</b>，要分開算。'),
      steps: [S('① 在 0 切開，兩段都積。', 'F(ω) = @i{−∞}{0} e^{' + at + 't} e^{−jωt} dt + @i{0}{∞} e^{−' + at + 't} e^{−jωt} dt', '左邊代 e^{' + at + 't}，右邊代 e^{−' + at + 't}。'),
        S('次方合併，各自積。', '= @f{1}{' + at + ' − jω} e^{(' + at + '−jω)t} |_{−∞}^0 + @f{−1}{' + at + ' + jω} e^{−(' + at + '+jω)t} |_0^∞', '左邊 t → −∞ 時 e^{' + at + 't} → 0；右邊 t → ∞ 時 e^{−' + at + 't} → 0。'),
        S('通分加起來。', '= @f{1}{' + at + ' − jω} + @f{1}{' + at + ' + jω} = <b>@f{' + N + '}{' + a2 + ' + ω^2}</b>', '分子 (' + at + ' + jω) + (' + at + ' − jω) = ' + N + '；分母 ' + a2 + ' − (jω)^2 = ' + a2 + ' + ω^2。'),
        S('② F(s) 只看 t ≥ 0。', 'F(s) = @i{0}{∞} e^{−' + at + 't} e^{−st} dt = ℒ(e^{−' + at + 't}) = <b>@f{1}{s + ' + at + '}</b>', '拉普拉斯從 0 開始積，左邊那半它根本看不到。'),
        S('檢查：能不能互換？', 'F(s) |_{s = jω} = @f{1}{' + at + ' + jω} ≠ @f{' + N + '}{' + a2 + ' + ω^2}', '因為 t &lt; 0 時 f(t) ≠ 0，所以不能把 s 換成 jω。這就是老師出這題的用意。')],
      ans: M('F(ω) = @f{' + N + '}{' + a2 + ' + ω^2}，F(s) = @f{1}{s + ' + at + '}（兩者不能互換）'),
      chkF: { f: t => Math.exp(-n * Math.abs(t)), lo: -40, hi: 40, re: w => 2 * n / (n * n + w * w), im: () => 0 },
      story: () => [
        { t: '題目：兩邊都有', en: 'THE PROBLEM', svg: plot(Object.assign({ x: 70, y: 125, w: 480, h: 120, fs: 15, k: 'w' }, o)) + row(292, 't &lt; 0 的時候，f(t) ≠ 0', 'z', { acc: 1, b: 1 }), steps: [{ sub: '跟上一題很像，但左邊<b>多了一半</b>。', on: 'w' }, { sub: '所以不能偷懶直接換。', on: 'z' }] },
        calc('F(ω)：兩段都積', 'BOTH SIDES', ['F(ω) = ∫_{−∞}^0 e^{(' + at + '−jω)t} dt + ∫_0^∞ e^{−(' + at + '+jω)t} dt', '= 1/(' + at + ' − jω) + 1/(' + at + ' + jω)', '= ' + N + ' / (' + a2 + ' + ω^2)'], ['在 0 切開。', '兩端的無限遠都衰減到 0。', '通分，<b>j 剛好抵消</b>。']),
        calc('F(s)：只看右邊', 'ONLY T ≥ 0', ['F(s) = ∫_0^∞ e^{−' + at + 't} e^{−st} dt', '= 1 / (s + ' + at + ')', 's = jω 代進去 ≠ F(ω)'], ['拉普拉斯<b>從 0 開始</b>。', '跟上一題答案一樣。', '左邊那半拉普拉斯沒看到，所以對不起來。'])]
    }, X);
  }
  items.push(T(13, '單邊指數：F(ω) 和 F(s) 可以互換', oneExp('a', 1)));
  items.push(T(14, '雙邊指數：不能互換', twoExp('a')));

  /* ═════ 仿題（自編，照老師例題改數字） ═════ */
  items.push(Q(1, '±5 方波', oddSq({ T: '2π', A: 5 })), Q(2, '高 3 的脈波', evenPulse({ T: '2π', A: 3 })));
  items.push(Q(3, '奇偶判斷', { q: '不用積分，判斷 ① t³ cos t ② t² cos t ③ t sin t 是奇還是偶，並說出 −π 到 π 的積分哪一個一定是 0。', en: 'Even or odd? Which integral from −π to π must be zero?',
    hint: '先判斷每一個因子，再用「偶＝正、奇＝負」相乘。',
    steps: [S('① t³ 奇 × cos t 偶。', '→ 奇', '負 × 正 = 負。'), S('② t² 偶 × cos t 偶。', '→ 偶', '正 × 正 = 正。'), S('③ t 奇 × sin t 奇。', '→ 偶', '負 × 負 = 正。'), S('對稱區間積分是 0 的，只有奇函數。', '@i{−π}{π} t^3 cos t dt = 0', '左右一正一負抵消。偶函數不會抵消，要積一半乘 2。')], ans: '① 奇（積分一定是 0）　② 偶　③ 偶' }));
  items.push(Q(4, '±2 方波，T = 4', oddSq({ T: '4', A: -2 })), Q(5, '高 4 的脈波，T = 8', evenPulse({ T: '8', A: 4 })));
  items.push(Q(6, '傅立葉積分：奇函數 ±3', oddFI({ A: 3, c: 4 })), Q(7, '傅立葉積分：偶函數，高 4', evenFI({ A: 4, c: 3 })));
  items.push(Q(8, '方塊的傅立葉轉換', rectFT(3, 4)));
  items.push(Q(9, '已經有 A、B，換成 F(ω)', { q: M('老師例題 10 算出 A(ω) = 0、B(ω) = @f{4}{π} · @f{1 − cos 10ω}{ω}。不要重新積分，直接寫出 F(ω)。'), en: 'Given A(ω) and B(ω), write F(ω) without integrating again.',
    hint: 'F(ω) = πA(ω) − jπB(ω)', steps: [S('過橋。', 'F(ω) = πA(ω) − jπB(ω)', '實部乘 π，虛部乘 −π。'), S('代進去。', 'F(ω) = 0 − jπ · @f{4}{π} · @f{1 − cos 10ω}{ω} = <b>−j@f{4(1 − cos 10ω)}{ω}</b>', 'π 約掉。奇函數的 F(ω) 是<b>純虛數</b>，偶函數的是純實數，可以拿來檢查。')], ans: M('F(ω) = −j@f{4(1 − cos 10ω)}{ω}'),
    chkF: { f: t => (t > 0 && t < 10 ? 2 : t < 0 && t > -10 ? -2 : 0), lo: -10, hi: 10, re: () => 0, im: w => -4 * (1 - Math.cos(10 * w)) / w } }));
  items.push(Q(10, '單邊指數', oneExp(2, 3)), Q(11, '雙邊指數', twoExp(3)));
  items.forEach(it => { it.sec = it.id; if (it.kind === 'pp' && !it.hint) it.hint = it.idea; });
  window.__EMFIN = { name: 'emfin', book: '工數期末：老師例題＋仿題', items };
})();
