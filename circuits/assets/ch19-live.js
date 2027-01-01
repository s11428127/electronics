/* CH19 故事共用零件（掛在 __LIVE.X9）：tn T 型電路、pn Π 型電路、bb 黑盒子、mat 矩陣、sq 0↔1 來回滑。載入順序：live.js → ch16-live.js → 這支 → 各 PART 的 story
   tn／pn(k, [左,中,右], { l, r:'open'|'src'|'short'|'none', dim:[變淡的序號], c:[顏色] })
     位置固定：T 的節點 左 150、中 320、右 490；Π 的直立電阻在 235、405；上線 y 145、下線 y 262 */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W || !W.X) return;
  const { g, tx, el, wire } = W, { cs, pm } = W.X, T = 145, B = 262;
  const o1 = (x, y) => '<circle class="card" cx="' + x + '" cy="' + y + '" r="4.5" style="stroke:var(--s-ink);stroke-width:1.8"/>';
  const end = (x, k, s) => k === 'open' ? o1(x, T) + o1(x, B) : k === 'src' ? cs(x, T, B, s || '', { up: 1, c: 'y', lx: x < 320 ? -24 : 24, a: x < 320 ? 'end' : 'start' }) : k === 'vs' ? pm(x, T, x, B, s || '', { c: 'y', lx: x < 320 ? -24 : 24, a: x < 320 ? 'end' : 'start' }) : k === 'short' ? '<path class="lc" style="stroke-width:3.4" d="M' + x + ' ' + T + ' V' + B + '"/>' : '';
  const dm = (o, i, s) => (o.dim || []).indexOf(i) >= 0 ? '<g style="opacity:.26">' + s + '</g>' : s, c = (o, i) => ({ c: (o.c || [])[i] });
  const tn = (k, R, o) => { o = o || {}; return g(k, dm(o, 0, el('r', 150, T, 320, T, R[0], c(o, 0))) + dm(o, 2, el('r', 320, T, 490, T, R[2], c(o, 2))) + dm(o, 1, el('r', 320, T, 320, B, R[1], c(o, 1))) + wire('M150 ' + B + ' H490') + end(150, o.l || 'open', o.ls) + end(490, o.r || 'open', o.rs)); };
  const pn = (k, R, o) => { o = o || {}; return g(k, wire('M150 ' + T + ' H235 M405 ' + T + ' H490 M150 ' + B + ' H490') + dm(o, 0, el('r', 235, T, 235, B, R[0], c(o, 0))) + el('r', 235, T, 405, T, R[1], c(o, 1)) + dm(o, 2, el('r', 405, T, 405, B, R[2], c(o, 2))) + end(150, o.l || 'open', o.ls) + end(490, o.r || 'open', o.rs)); };
  /* 黑盒子：中心 x、寬 w；線從 x1 拉到 x2 */
  const bb = (k, s, o) => { o = o || {}; const x = o.x || 320, w = o.w || 150, y = o.y || 135, h = o.h || 130, a = o.x1 || 110, b = o.x2 || 530; return g(k, wire('M' + a + ' ' + (y + 28) + ' H' + (x - w / 2) + ' M' + a + ' ' + (y + h - 28) + ' H' + (x - w / 2) + ' M' + (x + w / 2) + ' ' + (y + 28) + ' H' + b + ' M' + (x + w / 2) + ' ' + (y + h - 28) + ' H' + b) + '<rect class="card" x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" style="stroke:var(--v-c);stroke-width:2.2"/>' + [].concat(s).map((t, i, A) => tx(x, y + h / 2 + 7 + (i - (A.length - 1) / 2) * 24, t, 'tc', o.fs || 20)).join('') + (o.end === 0 ? '' : o1(a, y + 28) + o1(a, y + h - 28) + o1(b, y + 28) + o1(b, y + h - 28))); };
  const mat = (x, y, m, w, col, k, fs) => { const h = m.length * 34; return g(k, '<path class="ln" d="M' + (x + 7) + ' ' + y + ' H' + x + ' V' + (y + h) + ' h7 M' + (x + m[0].length * w - 7) + ' ' + y + ' h7 V' + (y + h) + ' h-7"/>' + m.map((r, i) => r.map((s, j) => tx(x + w * (j + .5), y + 23 + i * 34, s, typeof col === 'string' ? col : col ? col[i][j] : 't', fs || 18)).join('')).join('')); };
  const sq = u => .5 - .5 * Math.cos(Math.PI * u);
  /* 路徑：T 型左迴圈、右迴圈…… */
  const L = { tl: [[150, B], [150, T], [320, T], [320, B], [150, B]], tr: [[490, B], [490, T], [320, T], [320, B], [490, B]], tt: [[150, B], [150, T], [490, T], [490, B], [150, B]], pl: [[150, B], [150, T], [235, T], [235, B], [150, B]], pm: [[150, B], [150, T], [490, T], [490, B], [150, B]], pr: [[490, B], [490, T], [405, T], [405, B], [490, B]], pw: [[490, B], [490, T], [150, T], [150, B], [490, B]] };
  /* 兩個來源疊起來的長條：bar(名, x, 底 y) → set */
  const bar = (n, x, s) => g(null, '<rect data-l="' + n + 'a" class="fy" x="' + (x - 24) + '" width="48" rx="4" style="fill-opacity:.6"/><rect data-l="' + n + 'b" class="fc" x="' + (x - 24) + '" width="48" rx="4" style="fill-opacity:.6"/><path class="ln" d="M' + (x - 36) + ' 262 H' + (x + 36) + '"/>' + tx(x, 285, s, 't', 17));
  const setBar = (q, n, a, b) => { const A = q.m[n + 'a'], D = q.m[n + 'b']; if (!A) return; a = Math.max(0, a); b = Math.max(0, b); A.setAttribute('height', a.toFixed(1)); A.setAttribute('y', (262 - a).toFixed(1)); D.setAttribute('height', b.toFixed(1)); D.setAttribute('y', (262 - a - b).toFixed(1)); };
  W.X9 = { tn, pn, bb, mat, sq, L, bar, setBar, o1, end, T, B };
})();
