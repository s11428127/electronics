/* 投資科「會動版」故事的共用小零件 → window.__IL（放在 shared/live.js、kit.js 之後；第 12 章起用） */
(function () {
  'use strict';
  const W = window.__LIVE, I = window.__IV; if (!W || !I) return;
  const sin = Math.sin;
  /* 會變大小的方塊：fp(名, 顏色, 濃度) → q.d(名, R(x, y, w, h)) */
  const fp = (n, c, op) => W.P(n, 'f' + c, ' style="fill-opacity:' + (op || .85) + '"');
  const R = (x, y, w, h) => w < .3 || h < .3 ? 'M0 0' : 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h' + w.toFixed(1) + 'v' + h.toFixed(1) + 'h' + (-w).toFixed(1) + 'Z';
  /* 會動的一組：mv(名, 內容) → bob(q, 名, t) 上下晃、at(q, 名, x, y, 大小, 角度) 放到某處 */
  const mv = (n, s) => '<g data-l="' + n + '">' + s + '</g>';
  const bob = (q, n, t, a, v) => q.tr(n, 'translate(0 ' + ((a || 3) * sin(t * (v || 2.4))).toFixed(1) + ')');
  const at = (q, n, x, y, s, r) => q.tr(n, 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')' + (r ? ' rotate(' + r.toFixed(1) + ')' : '') + (s ? ' scale(' + s.toFixed(3) + ')' : ''));
  const em = (n, ch, size) => mv(n, I.emo(0, 0, ch, size || 40));
  /* 一串 [x, y] 連成函數 */
  const pf = pts => x => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const a = pts[i - 1], b = pts[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
  /* 座標框＋大一點的刻度字：frame(a, [[x 值, 字]], [[y 值, 字]]) */
  const frame = (a, xt, yt) => { const A = W.Ax(a), y0 = a.y + a.h; return '<path class="ln" style="stroke-width:1.6" d="M' + a.x + ' ' + (a.y - 6) + 'V' + y0 + 'H' + (a.x + a.w + 8) + '"/>' + (xt || []).map(v => W.tx(A.px(v[0]), y0 + 20, v[1], 'tm', 15)).join('') + (yt || []).map(v => W.tx(a.x - 8, A.py(v[0]) + 5, v[1], 'tm', 15, null, 'end')).join(''); };
  const nf = n => (Math.round(n) < 0 ? '−' : '') + Math.abs(Math.round(n)).toLocaleString('en-US');
  /* n 個小圓點排成格子，回傳 [x, y] */
  const grid = (n, cols, x, y, dx, dy) => Array.from({ length: n }, (_, i) => [x + (i % cols) * dx, y + Math.floor(i / cols) * (dy || dx)]);
  const ease = W.ease, sw = (t, a, b) => ease(W.sweep(t, a || 1.3, b || 3.5));
  /* 小人：who(名, x, {s, acc, mood, y, lab, k}) */
  const who = (n, x, o) => { o = o || {}; const y = o.y || 255; return W.g(o.k, mv(n, I.man(x, y, { s: o.s || .85, acc: o.acc, mood: o.mood, old: o.old })) + (o.lab ? W.tx(x, y + 26, o.lab, o.cls || 't', o.fs || 18) : '')); };
  /* 直條：items = [名稱, 數值, 顏色, 上面的字, key]；live(q, t, 換掉的數值) 會長高 */
  function bars(items, o) {
    o = Object.assign({ x: 90, w: 60, gap: 115, base: 270, h: 125, fs: 19, p: 'B' }, o); const mx = o.max || Math.max.apply(0, items.map(i => i[1]));
    return { svg: W.g(o.k, '<path class="ln" style="stroke-width:1.5" d="M' + (o.x - 15) + ' ' + o.base + 'H' + (o.x + o.gap * (items.length - 1) + o.w + 15) + '"/>') + items.map((it, i) => W.g(it[4], fp(o.p + i, it[2]) + W.tx(o.x + i * o.gap + o.w / 2, o.base + 22, it[0], 't', o.fs2 || 17) + mv(o.p + 'n' + i, W.tx(0, 0, it[3], 't' + it[2], o.fs)))).join(''),
      live: (q, t, v) => { const u = sw(t, o.a, o.b); items.forEach((it, i) => { const h = Math.max(2, (v ? v[i] : it[1]) / mx * o.h * u); q.d(o.p + i, R(o.x + i * o.gap, o.base - h, o.w, h)); at(q, o.p + 'n' + i, o.x + i * o.gap + o.w / 2, o.base - h - 9); }); } };
  }
  /* 橫條：items = [名稱, 數值, 顏色, 右邊的字, key] */
  function rows(items, o) {
    o = Object.assign({ x: 190, w: 320, y: 118, dy: 42, h: 24, fs: 18, p: 'H' }, o); const mx = o.max || Math.max.apply(0, items.map(i => i[1]));
    return { svg: items.map((it, i) => W.g(it[4], W.tx(o.x - 12, o.y + i * o.dy + o.h * .75, it[0], 't', o.fs, null, 'end') + '<rect class="card" x="' + o.x + '" y="' + (o.y + i * o.dy) + '" width="' + o.w + '" height="' + o.h + '" rx="5"/>' + fp(o.p + i, it[2]) + W.tx(o.x + o.w + 12, o.y + i * o.dy + o.h * .78, it[3], 't' + it[2], o.fs, null, 'start'))).join(''),
      live: (q, t, v) => { const u = sw(t, o.a, o.b); items.forEach((it, i) => q.d(o.p + i, R(o.x + 1, o.y + i * o.dy + 1, (o.w - 2) * (v ? v[i] : it[1]) / mx * u, o.h - 2))); } };
  }
  /* 輪流跳一下的方塊：pop(名, x, y, w, h, 字, 顏色, 字級) 中心在 x, y；live 用 beat(q, 名, x, y, t) */
  const pop = (n, w, h, s, c, fs) => mv(n, '<rect class="card" x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h + '" rx="12"' + (c ? ' style="stroke:var(--v-' + c + ');stroke-width:2"' : ' filter="url(#st-sh)"') + '/>' + W.tx(0, (fs || 20) * .36, s, c ? 't' + c : 't', fs || 20));
  const beat = (q, n, x, y, t, a) => at(q, n, x, y, 1 + (a || .03) * sin(t * 3));
  window.__IL = { ease, sw, who, bars, rows, pop, beat, fp, R, mv, bob, at, em, pf, frame, nf, grid };
})();
