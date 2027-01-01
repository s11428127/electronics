/* 工數期末「會動的故事」共用小工具 → window.__FL（= shared/live.js 的零件 + 下面幾個）
   顏色：黃＝原函數 f(t)、青＝拿來乘的工具（sin、cos、e 的次方）、紅＝相乘的面積、係數、答案 */
(function () {
  'use strict';
  const W = window.__LIVE, K = window.__FK; if (!W || !K) return;
  const { P, dot, axis, r1, tx } = W, PI = Math.PI;
  /* 方波、脈波：segs = [[起, 迄, 高度]…] 剛好一個週期；goW 跟 go 一樣，只是有直角 */
  const goW = (q, n, A, segs, T, a, b, u) => { const z = a + (b - a) * Math.max(.004, u), w = K.wave(segs, T, a, z), e = w[w.length - 1]; q.d(n + 'a', A.pl(K.wave(segs, T, a, b))); q.d(n + 'w', A.pl(w)); q.dot(n + 'd', A.px(e[0]), A.py(e[1])); };
  /* 一根一根的頻譜 */
  const stems = (A, v) => v.map(p => 'M' + r1(A.px(p[0])) + ' ' + r1(A.py(0)) + 'V' + r1(A.py(p[1]))).join('') || 'M0 0';
  const integ = (f, a, b, n) => { n = n || 240; const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + .5) * h); return s * h; };
  /* 「量」的裝置：上圖 f（黃）和工具（青），下圖相乘的面積（紅） */
  const mSvg = (a, b, k) => W.g(k || 'a', axis(a, { xt: a.xt, yt: a.yt, xl: ' ' }) + P('f', 'ly')) + W.g((k || 'a') + '1', P('tl', 'lc')) + W.g((k || 'a') + '2', axis(b, { xl: 't' }) + P('ma', 'fr', ' style="fill-opacity:.42"') + P('m', 'lr') + dot('md', 'dr'));
  const meas = (q, A, B, f, tl, lo, hi, u) => { const m = x => f(x) * tl(x), z = lo + (hi - lo) * Math.max(.004, u); q.d('f', A.ln(f, lo, hi, 420)); q.d('tl', A.ln(tl, lo, hi, 220)); q.d('m', B.ln(m, lo, hi, 420)); q.d('ma', B.ar(m, lo, z, 200)); q.dot('md', B.px(z), B.py(m(z))); return integ(m, lo, z); };
  const sqf = t => { const x = ((t % (2 * PI)) + 2 * PI) % (2 * PI); return x < PI ? 1 : -1; };
  /* 正弦積分 Si(x)（拼回去用） */
  const TB = [0], dx = .05; for (let i = 0; i < 5200; i++) { const x = (i + .5) * dx; TB.push(TB[i] + Math.sin(x) / x * dx); }
  const Si = x => { const s = x < 0 ? -1 : 1, i = Math.min(5198, Math.abs(x) / dx), k = Math.floor(i); return s * (TB[k] + (TB[k + 1] - TB[k]) * (i - k)); };
  const two = (x, y, s, k, c, fs, a) => tx(x, y, s, c || 't', fs || 16, k, a);
  window.__FL = Object.assign({}, W, { goW, stems, integ, mSvg, meas, sqf, Si, two, wave: K.wave, PI });
})();
