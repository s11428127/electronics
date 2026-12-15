/* ============================================================
   電路學 CH14 PART 2（14.4 波德圖）—— 互動模組、可改數字例題、測驗
   互動：#bd-fac（單一因子長怎樣，SVG）、#bd-build（課本六題的波德圖：各因子＋加總＋游標讀值）
   可改數字例題：#ex-bdp（單一極點的近似誤差）、#ex-bdx（Example 14.3 型）、#ex-bdr（Example 14.6 型：從圖反推）
   需要：app.js（__EE）、ch12.js（__CX、__ch12Quiz）、ch14-bode.js（__BD）、ch14-ex2.js（__CH14F）
   ============================================================ */
(function () {
  'use strict';
  const E = window.__EE, X = window.__CX, B = window.__BD;
  if (!E || !X || !B) return;
  const { C, label, labelCJK, liveExample, setText } = E;
  const L10 = Math.log10, $ = id => document.getElementById(id);

  /* canvas 版的波德圖（給 liveExample 的 draw 用）：只畫大小 */
  function bodeCv(ctx, w, h, F, o) {
    const x0 = 46, x1 = w - 18, y0 = 14, y1 = h - 24, lo = o.lo, hi = o.hi, ymin = o.ymin, ymax = o.ymax;
    const XX = om => x0 + (L10(om) - lo) / (hi - lo) * (x1 - x0), YY = v => y1 - (v - ymin) / (ymax - ymin) * (y1 - y0);
    ctx.lineWidth = 1; ctx.strokeStyle = C.line;
    for (let l = lo; l <= hi; l++) { const x = XX(Math.pow(10, l)); ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); label(ctx, x, y1 + 15, l >= 0 ? String(Math.pow(10, l)) : (l === -1 ? '0.1' : '0.01'), C['ink-3'], 10, 'center'); }
    for (let v = Math.ceil(ymin / 20) * 20; v <= ymax; v += 20) { const y = YY(v); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); label(ctx, x0 - 5, y + 4, (v < 0 ? '−' + (-v) : v) + '', C['ink-3'], 10, 'right'); }
    label(ctx, x0 + 4, y0 + 10, 'dB', C['ink-3'], 10, 'left');
    const path = (fn, col, lw, dash) => {
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0 - 2, x1 - x0, y1 - y0 + 4); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.beginPath();
      for (let i = 0; i <= 200; i++) { const om = Math.pow(10, lo + (hi - lo) * i / 200), v = fn(om).m; const x = XX(om), y = YY(v); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke(); ctx.restore();
    };
    if (o.exact) path(om => B.exact(F, om), C['ink-3'], 1.5, [5, 4]);
    path(om => B.asym(F, om), C.accent, 2.6);
    (o.marks || []).forEach(m => { const v = B.asym(F, m[0]).m; if (v < ymin || v > ymax) return; E.disc(ctx, XX(m[0]), YY(v), 4.5, C.accent, C.surface); if (m[1]) labelCJK(ctx, XX(m[0]), YY(v) - 9, m[1], C.accent, 11, 'center', '700'); });
    if (o.cur) { const v = B.exact(F, o.cur).m, xx = XX(o.cur); ctx.setLineDash([3, 3]); ctx.strokeStyle = C['ink-3']; ctx.beginPath(); ctx.moveTo(xx, y0); ctx.lineTo(xx, y1); ctx.stroke(); ctx.setLineDash([]); if (v >= ymin && v <= ymax) E.disc(ctx, xx, YY(v), 4, C.ink, C.surface); }
  }
  const rng = (F, lo, hi) => { let a = 1e9, b = -1e9; for (let i = 0; i <= 80; i++) { const v = B.asym(F, Math.pow(10, lo + (hi - lo) * i / 80)).m; a = Math.min(a, v); b = Math.max(b, v); } return [Math.floor((a - 4) / 20) * 20, Math.ceil((b + 6) / 20) * 20]; };

  /* ── 互動 1：單一因子 ── */
  (function fac() {
    const box = $('bd-fac'); if (!box) return;
    const kinds = [
      { n: '常數 K', f: (g) => [{ t: 'k', v: g.k }], d: g => '20 log<sub>10</sub>K = ' + X.g(20 * L10(g.k), 3) + ' dB，水平線；相位 0°' },
      { n: '原點零點 jω', f: () => [{ t: 'o', n: 1 }], d: () => '+20 dB/decade，經過 (1, 0 dB)；相位固定 +90°' },
      { n: '原點極點 1/jω', f: () => [{ t: 'o', n: -1 }], d: () => '−20 dB/decade，經過 (1, 0 dB)；相位固定 −90°' },
      { n: '簡單零點 1 + jω/z', f: g => [{ t: 's', a: g.c, n: 1 }], d: g => 'ω &lt; ' + X.g(g.c, 3) + '：0 dB；之後 +20 dB/decade。相位 ' + X.g(g.c / 10, 3) + '～' + X.g(g.c * 10, 3) + ' 從 0° 爬到 90°（45°/decade）' },
      { n: '簡單極點 1/(1 + jω/p)', f: g => [{ t: 's', a: g.c, n: -1 }], d: g => 'ω &lt; ' + X.g(g.c, 3) + '：0 dB；之後 −20 dB/decade。相位 ' + X.g(g.c / 10, 3) + '～' + X.g(g.c * 10, 3) + ' 從 0° 掉到 −90°' },
      { n: '二次極點（ζ）', f: g => [{ t: 'q', wn: g.c, z: g.z, n: -1 }], d: g => 'ω &lt; ' + X.g(g.c, 3) + '：0 dB；之後 −40 dB/decade。相位 ' + X.g(g.c / 10, 3) + '～' + X.g(g.c * 10, 3) + ' 掉 180°（−90°/decade）。ζ = ' + X.g(g.z, 2) + (g.z < 0.5 ? '：真正的曲線在 ω<sub>n</sub> 有尖峰' : '：真正的曲線比較圓') }
    ];
    let k = 4; const g = { k: 10, c: 10, z: 0.3 };
    const bt = $('bd-fac-kind'), cl = $('bd-fac-c'), zl = $('bd-fac-z'), kl = $('bd-fac-k');
    const draw = () => {
      const kd = kinds[k], F = kd.f(g), q = F[0].t === 'q';
      const m = F[0].t === 'k' ? [-20, 60, 20] : q ? [-80, 40, 20] : [-40, 40, 20], p = q ? [-180, 0, 45] : F[0].t === 'o' && F[0].n < 0 || F[0].n < 0 ? [-90, 0, 45] : [0, 90, 45];
      box.innerHTML = B.fig(F, { lo: -1, hi: 3, m, p: F[0].t === 'k' ? [-90, 90, 45] : p, exact: F[0].t !== 'k' && F[0].t !== 'o', mm: (F[0].t === 's' || q) ? [[g.c, 'ω = ' + X.g(g.c, 3), -9]] : [] });
      bt.textContent = '因子：' + kd.n;
      $('bd-fac-d').innerHTML = kd.d(g);
      const err = F[0].t === 's' ? 20 * F[0].n * L10(Math.SQRT2) : q ? -20 * L10(2 * g.z) : 0;
      setText('bd-fac-e', (F[0].t === 's' || q) ? X.g(err, 3) + ' dB' : '0（直線就是真的）');
      cl.closest('.ctrl').style.display = (F[0].t === 's' || q) ? '' : 'none';
      zl.closest('.ctrl').style.display = q ? '' : 'none';
      kl.closest('.ctrl').style.display = F[0].t === 'k' ? '' : 'none';
    };
    E.bindRange('bd-fac-c', v => X.g(Math.pow(10, v), 3) + ' rad/s', v => { g.c = Math.pow(10, v); draw(); });
    E.bindRange('bd-fac-z', v => X.g(v, 2), v => { g.z = v; draw(); });
    E.bindRange('bd-fac-k', v => X.g(v, 3), v => { g.k = v; draw(); });
    bt.addEventListener('click', () => { k = (k + 1) % kinds.length; draw(); });
    draw();
  })();

  /* ── 互動 2：課本六題 ── */
  (function build() {
    const box = $('bd-build'); if (!box || !window.__CH14F) return;
    const P = window.__CH14F;
    const list = [
      { n: 'Example 14.3', f: P.e3, h: '200jω / [(jω + 2)(jω + 10)]', m: [-20, 40], p: [-90, 90] },
      { n: 'Practice 14.3', f: P.p3, h: '5(jω + 2) / [jω(jω + 10)]', m: [-40, 20], p: [-90, 90] },
      { n: 'Example 14.4', f: P.e4, h: '(jω + 10) / [jω(jω + 5)<sup>2</sup>]', m: [-80, 20], p: [-180, 90] },
      { n: 'Practice 14.4', f: P.p4, h: '50jω / [(jω + 4)(jω + 10)<sup>2</sup>]', m: [-60, 20], p: [-180, 90] },
      { n: 'Example 14.5', f: P.e5, h: '(s + 1) / (s<sup>2</sup> + 12s + 100)', m: [-60, 0], p: [-180, 90] },
      { n: 'Practice 14.5', f: P.p5, h: '10 / [s(s<sup>2</sup> + 80s + 400)]', m: [-120, 0], p: [-270, 0] }
    ];
    let i = 0, comps = true, ex = false, lw = 0;
    const draw = () => {
      const t = list[i], w = Math.pow(10, lw), a = B.asym(t.f, w), e = B.exact(t.f, w);
      box.innerHTML = B.fig(t.f, { lo: -1, hi: 3, m: [t.m[0], t.m[1], 20], p: [t.p[0], t.p[1], t.p[1] - t.p[0] > 200 ? 90 : 45], comps, exact: ex, mm: [[w, '']], pm: [[w, '']] });
      $('bd-b-kind').textContent = '題目：' + t.n; $('bd-b-h').innerHTML = 'H = ' + t.h + '　→　標準式 ' + B.std(t.f);
      setText('bd-b-w', X.g(w, 3) + ' rad/s'); setText('bd-b-am', X.g(a.m, 3) + ' dB'); setText('bd-b-em', X.g(e.m, 3) + ' dB'); setText('bd-b-ap', X.g(a.p, 3) + '°'); setText('bd-b-ep', X.g(e.p, 3) + '°');
      $('bd-b-comp').textContent = comps ? '隱藏各因子（虛線）' : '顯示各因子（虛線）'; $('bd-b-ex').textContent = ex ? '隱藏真正的曲線' : '疊上真正的曲線';
    };
    $('bd-b-kind').addEventListener('click', () => { i = (i + 1) % list.length; draw(); });
    $('bd-b-comp').addEventListener('click', () => { comps = !comps; draw(); });
    $('bd-b-ex').addEventListener('click', () => { ex = !ex; draw(); });
    E.bindRange('bd-b-l', v => X.g(Math.pow(10, v), 3) + ' rad/s', v => { lw = v; draw(); });
    draw();
  })();

  /* ── 例題：簡單極點的近似誤差 ── */
  liveExample('#ex-bdp', {
    title: '例題 · 直線近似差多少？（簡單極點 1/(1 + jω/p)）',
    ratio: 0.42, minH: 190, maxH: 260,
    givens: [
      { id: 'bp-p', label: '極點 p', min: 1, max: 100, step: 1, value: 10, fmt: v => X.g(v, 3) + ' rad/s' },
      { id: 'bp-w', label: '看的頻率 ω', min: 0.1, max: 1000, step: 0.1, value: 10, fmt: v => X.g(v, 4) + ' rad/s' }
    ],
    compute: g => {
      const p = g['bp-p'], w = g['bp-w'], F = [{ t: 's', a: p, n: -1 }], a = B.asym(F, w), e = B.exact(F, w);
      return { p, w, F, a, e, d: e.m - a.m, dp: e.p - a.p, r: w / p };
    },
    question: (g, r) => '極點 1/(1 + jω/' + X.g(r.p, 3) + ')，ω = ' + X.g(r.w, 4) + ' rad/s 時，直線近似和真正的大小、相位各是多少？差多少？',
    questionEn: (g, r) => 'For the pole 1/(1 + jω/' + X.g(r.p, 3) + '), compare the straight-line approximation with the exact magnitude and phase at ω = ' + X.g(r.w, 4) + ' rad/s.',
    steps: (g, r) => [
      { t: 'Step 1　直線近似（大小）。', eq: r.r <= 1 ? 'ω ≤ p：0 dB' : 'ω &gt; p：−20 log(ω/p) = −20 log(' + X.g(r.r, 3) + ') = ' + X.g(r.a.m, 3) + ' dB' },
      { t: 'Step 2　真正的大小。', eq: '−20 log√(1 + (ω/p)<sup>2</sup>) = −10 log(1 + ' + X.g(r.r * r.r, 4) + ') = ' + X.g(r.e.m, 3) + ' dB' },
      { t: 'Step 3　差多少。', eq: '誤差 = ' + X.g(r.d, 3) + ' dB', after: Math.abs(r.r - 1) < 0.05 ? '剛好在轉角：差最多，3 dB。' : Math.abs(L10(r.r)) > 1 ? '離轉角超過一個 decade：幾乎沒差，直線很準。' : '在轉角附近一個 decade 內：差 0～3 dB。' },
      { t: 'Step 4　相位。', eq: '直線：' + X.g(r.a.p, 3) + '°；真正：−tan<sup>−1</sup>(' + X.g(r.r, 3) + ') = ' + X.g(r.e.p, 3) + '°', after: '直線近似只在 p/10～10p 之間斜著走（−45°/decade），轉角那一點剛好 −45°。' }
    ],
    answer: (g, r) => '直線 ' + X.g(r.a.m, 3) + ' dB、真正 ' + X.g(r.e.m, 3) + ' dB（差 ' + X.g(r.d, 3) + ' dB）；相位直線 ' + X.g(r.a.p, 3) + '°、真正 ' + X.g(r.e.p, 3) + '°',
    draw: (ctx, w, h, g, r) => bodeCv(ctx, w, h, r.F, { lo: -1, hi: 3, ymin: -60, ymax: 10, exact: true, cur: r.w, marks: [[r.p, 'p']] })
  });

  /* ── 例題：Example 14.3 型 ── */
  liveExample('#ex-bdx', {
    title: '例題 · 原點零點＋兩個極點（課本 Example 14.3）',
    ratio: 0.42, minH: 190, maxH: 260,
    givens: [
      { id: 'bx-k', label: '分子係數 K', min: 1, max: 1000, step: 1, value: 200, fmt: v => X.g(v, 4) },
      { id: 'bx-a', label: '第一個極點 a', min: 0.5, max: 50, step: 0.5, value: 2, fmt: v => X.g(v, 3) + ' rad/s' },
      { id: 'bx-b', label: '第二個極點 b', min: 1, max: 200, step: 1, value: 10, fmt: v => X.g(v, 3) + ' rad/s' }
    ],
    compute: g => {
      let a = g['bx-a'], b = g['bx-b']; if (a > b) [a, b] = [b, a];
      const K = g['bx-k'], k0 = K / (a * b), F = [{ t: 'k', v: k0 }, { t: 'o', n: 1 }, { t: 's', a, n: -1 }, { t: 's', a: b, n: -1 }];
      const top = B.asym(F, a).m;
      return { K, a, b, k0, F, top, kdb: 20 * L10(k0), same: Math.abs(a - b) < 1e-9 };
    },
    question: (g, r) => '畫 H(ω) = ' + X.g(r.K, 4) + 'jω / [(jω + ' + X.g(r.a, 3) + ')(jω + ' + X.g(r.b, 3) + ')] 的波德圖（大小）。',
    questionEn: (g, r) => 'Construct the Bode magnitude plot for H(ω) = ' + X.g(r.K, 4) + 'jω / [(jω + ' + X.g(r.a, 3) + ')(jω + ' + X.g(r.b, 3) + ')].',
    steps: (g, r) => [
      { t: 'Step 1　標準式。', eq: 'H = ' + X.g(r.k0, 4) + ' jω / [(1 + jω/' + X.g(r.a, 3) + ')(1 + jω/' + X.g(r.b, 3) + ')]', after: '分母兩個括號各提出 ' + X.g(r.a, 3) + '、' + X.g(r.b, 3) + '：' + X.g(r.K, 4) + ' ÷ ' + X.g(r.a * r.b, 4) + ' = ' + X.g(r.k0, 4) + '。' },
      { t: 'Step 2　常數換成 dB。', eq: '20 log ' + X.g(r.k0, 4) + ' = ' + X.g(r.kdb, 3) + ' dB', after: '有 jω 時，這就是 ω = 1 那一點的高度（ω = 1 時 20 log|jω| = 0）。' },
      { t: 'Step 3　從左往右畫。', eq: 'ω &lt; ' + X.g(r.a, 3) + '：+20 dB/decade；' + (r.same ? 'ω &gt; ' + X.g(r.a, 3) + '：−20 dB/decade（兩個極點疊在一起，一次掉 40）' : X.g(r.a, 3) + '～' + X.g(r.b, 3) + '：平的 ' + X.g(r.top, 3) + ' dB；ω &gt; ' + X.g(r.b, 3) + '：−20 dB/decade') },
      { t: 'Step 4　最高點。', eq: '平台高度 = ' + X.g(r.kdb, 3) + ' + 20 log ' + X.g(r.a, 3) + ' = ' + X.g(r.top, 3) + ' dB', after: r.b / r.a < 3 ? '兩個轉角離不到半個 decade：真正的曲線會比直線低不少（兩個 3 dB 疊在一起）。' : '轉角離得夠遠，直線近似很好用。' }
    ],
    answer: (g, r) => '標準式 ' + X.g(r.k0, 4) + 'jω/[(1 + jω/' + X.g(r.a, 3) + ')(1 + jω/' + X.g(r.b, 3) + ')]；+20 → 0 → −20 dB/decade，平台 ' + X.g(r.top, 3) + ' dB',
    draw: (ctx, w, h, g, r) => { const [a, b] = rng(r.F, -1, 3); bodeCv(ctx, w, h, r.F, { lo: -1, hi: 3, ymin: a, ymax: b, exact: true, marks: [[r.a, X.g(r.top, 3) + ' dB'], [r.b, '']] }); }
  });

  /* ── 例題：Example 14.6 型（從圖反推） ── */
  liveExample('#ex-bdr', {
    title: '例題 · 從波德圖反推 H（課本 Example 14.6）',
    ratio: 0.42, minH: 190, maxH: 260,
    givens: [
      { id: 'br-k', label: '+20 dB/decade 那條線抬高', min: 0, max: 60, step: 20, value: 40, fmt: v => v + ' dB' },
      { id: 'br-1', label: '第一個轉角（往下轉 20）', min: 0.5, max: 10, step: 0.5, value: 1, fmt: v => X.g(v, 3) },
      { id: 'br-2', label: '第二個轉角（往下轉 20）', min: 2, max: 50, step: 1, value: 5, fmt: v => X.g(v, 3) },
      { id: 'br-3', label: '第三個轉角（往下轉 20）', min: 10, max: 500, step: 5, value: 20, fmt: v => X.g(v, 3) }
    ],
    compute: g => {
      const c = [g['br-1'], g['br-2'], g['br-3']].sort((a, b) => a - b), K = Math.pow(10, g['br-k'] / 20);
      const F = [{ t: 'k', v: K }, { t: 'o', n: 1 }].concat(c.map(a => ({ t: 's', a, n: -1 })));
      return { c, K, kdb: g['br-k'], F, num: K * c[0] * c[1] * c[2] };
    },
    question: (g, r) => '波德圖大小：一開始 +20 dB/decade、整條線抬高 ' + r.kdb + ' dB，在 ω = ' + r.c.map(v => X.g(v, 3)).join('、') + ' 各往下轉 20 dB/decade。求 H(s)。',
    questionEn: (g, r) => 'A Bode magnitude plot starts with +20 dB/decade shifted up by ' + r.kdb + ' dB and turns down by 20 dB/decade at ω = ' + r.c.map(v => X.g(v, 3)).join(', ') + '. Find H(s).',
    steps: (g, r) => [
      { t: 'Step 1　一開始 +20 dB/decade。', eq: '原點零點 jω' },
      { t: 'Step 2　抬高 ' + r.kdb + ' dB。', eq: r.kdb + ' = 20 log K ⟹ K = 10<sup>' + r.kdb / 20 + '</sup> = ' + X.g(r.K, 4) },
      { t: 'Step 3　每個往下轉 = 一個極點。', eq: r.c.map(v => '1/(1 + jω/' + X.g(v, 3) + ')').join('、'), after: '往上轉是零點、往下轉是極點；轉 40 就是二重。' },
      { t: 'Step 4　組起來，換成 (s + a) 的形式。', eq: 'H(s) = ' + X.g(r.K, 4) + ' s / [(1 + s/' + X.g(r.c[0], 3) + ')(1 + s/' + X.g(r.c[1], 3) + ')(1 + s/' + X.g(r.c[2], 3) + ')] = ' + X.g(r.num, 5) + ' s / [(s + ' + X.g(r.c[0], 3) + ')(s + ' + X.g(r.c[1], 3) + ')(s + ' + X.g(r.c[2], 3) + ')]', after: '每個 (1 + s/a) = (s + a)/a，分子乘上 a。' }
    ],
    answer: (g, r) => 'H(s) = ' + X.g(r.num, 5) + 's / [(s + ' + X.g(r.c[0], 3) + ')(s + ' + X.g(r.c[1], 3) + ')(s + ' + X.g(r.c[2], 3) + ')]',
    draw: (ctx, w, h, g, r) => { const [a, b] = rng(r.F, -1, 3); bodeCv(ctx, w, h, r.F, { lo: -1, hi: 3, ymin: a, ymax: b, marks: r.c.map(v => [v, '']) }); }
  });

  if (window.__ch12Quiz) window.__ch12Quiz([
    { zh: '波德圖的橫軸是？', en: 'The horizontal axis of a Bode plot is:', o: [['頻率（對數刻度）', 'frequency on a log scale'], ['頻率（線性刻度）', 'frequency on a linear scale'], ['時間', 'time'], ['相位', 'phase']], a: 0, e: '半對數圖：每格差 10 倍。' },
    { zh: '一個 decade 是？', en: 'A decade is an interval between two frequencies with a ratio of:', o: [['10', '10'], ['2', '2'], ['20', '20'], ['e', 'e']], a: 0, e: '例如 ω₀ 到 10ω₀。' },
    { zh: '(jω)<sup>N</sup> 的大小斜率？', en: 'The magnitude slope of (jω)<sup>N</sup> is:', o: [['20N dB/decade', '20N dB/decade'], ['10N dB/decade', '10N dB/decade'], ['40N dB/decade', '40N dB/decade'], ['0', '0']], a: 0, e: '相位 90N°。' },
    { zh: '簡單極點在轉角頻率，直線近似差多少？', en: 'At the corner frequency of a simple pole, the straight-line error is about:', o: [['3 dB', '3 dB'], ['0 dB', '0 dB'], ['6 dB', '6 dB'], ['20 dB', '20 dB']], a: 0, e: '20 log √2。' },
    { zh: '簡單零點的相位直線，從哪裡開始爬？', en: 'The straight-line phase of a simple zero starts rising at:', o: [['z/10', 'z/10'], ['z', 'z'], ['10z', '10z'], ['0', '0']], a: 0, e: 'z/10 到 10z，每 decade +45°。' },
    { zh: '1/(5 + jω)<sup>2</sup> 在高頻的大小斜率？', en: 'For large ω, the magnitude slope of 1/(5 + jω)<sup>2</sup> is:', o: [['−40 dB/decade', '−40 dB/decade'], ['−20 dB/decade', '−20 dB/decade'], ['20 dB/decade', '20 dB/decade'], ['40 dB/decade', '40 dB/decade']], a: 0, e: 'Review Question 14.2。' },
    { zh: '二次極點的直線近似等於？', en: 'For the straight-line approximation, a quadratic pole is treated as:', o: [['二重極點', 'a double pole'], ['一個簡單極點', 'a single pole'], ['原點極點', 'a pole at the origin'], ['零點', 'a zero']], a: 0, e: 'ζ = 1 時剛好相等。' },
    { zh: '從波德圖反推：往上轉彎代表？', en: 'Reading a Bode plot, an upward turn at a corner means:', o: [['零點', 'a zero'], ['極點', 'a pole'], ['常數變大', 'a larger gain'], ['原點極點', 'a pole at the origin']], a: 0, e: '零點讓斜率 +20、極點 −20。' },
    { zh: 'K 是負的時候，相位？', en: 'If K is negative, its phase is:', o: [['±180°', '±180°'], ['0°', '0°'], ['90°', '90°'], ['−90°', '−90°']], a: 0, e: '大小還是 20 log|K|。' },
    { zh: '標準式要把每個括號寫成？', en: 'In the standard form, each factor is written as:', o: [['1 + jω/數字', '1 + jω/(number)'], ['jω + 數字', 'jω + (number)'], ['數字 − jω', '(number) − jω'], ['jω/數字', 'jω/(number)']], a: 0, e: '低頻時每個括號 → 1（0 dB）。' }
  ], ['波德圖會畫了！下一頁：共振。', '再用「課本六題」那個模組，一題一題看斜率怎麼加。', '先回故事模式看「一個因子一條線」那幾幕。']);
})();
