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

  /* ---------- 一幕＝一串零件（推薦序、前言、第 1～11 章用）→ window.__IL.K ----------
     V(標題, 英文, [零件或 svg 字串…], steps, { live, end, p0 })
     每個零件第一個參數是 key（第幾步出現）。規則：這一步有新東西 → 只有新的會跑進場動畫，舊的不重來；
     這一步沒有新東西 → 全部再播一次，畫面不會死掉。 */
  let F = null, CS = 0, NEW = false, TT = 0, cnt = 0;
  const id = () => 'z' + (cnt++), g = W.g, tx = W.tx;
  /* 進度 0～1：lin(key, 秒數, 晚幾秒)；U 是有緩衝的；back 會彈一下 */
  const lin = (k, a, d) => { if (!F) return 1; if (k && F[k] > CS) return 0; if (NEW && (k ? F[k] : 0) < CS) return 1; return W.sweep(TT - (d || 0), a || 1.1); };
  const U = (k, a, d) => ease(lin(k, a, d)), back = u => 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2);
  function V(t, en, parts, steps, o) {
    const f = {}; steps.forEach((s, i) => (s[1] || '').split(' ').forEach(k => { if (k && !(k in f)) f[k] = i; }));
    const has = new Set(Object.values(f)), ps = parts.map(x => typeof x === 'string' ? { svg: x } : x), more = (o || {}).live;
    /* 標題照原字（減號不換），學習紀錄和例子小卡用標題對 */
    return Object.assign(W.V(t, en, Object.assign({ p0: {} }, o, { svg: ps.map(x => x.svg).join(''),
      live: (q, p, tt, s) => { F = f; CS = s; NEW = has.has(s); TT = tt; ps.forEach(x => x.live && x.live(q, tt, s)); if (more) more(q, p, tt, s); F = null; } }), steps), { t });
  }
  const T = (k, x, y, s, c, fs, a) => tx(x, y, s, c ? 't' + c : 't', fs || 20, k, a);
  /* 表情符號：彈出來，再輕輕動。mo：bob 晃、sway 搖、spin 轉、beat 呼吸；d 晚幾秒 */
  const E = (k, x, y, ch, size, lab, c, o) => { const n = id(); size = size || 56; o = o || {}; const ph = x * .02; return {
    svg: g(k, em(n, ch, size) + (lab ? tx(x, y + size * .56 + 25, lab, c ? 't' + c : 't', o.fs || 19) : '')),
    live: (q, t) => { const m = o.mo || 'bob', w = sin(t * 2.4 + ph); at(q, n, x, y + (m === 'bob' ? 3 * w : 0), Math.max(.01, back(lin(k, .6, o.d))) * (m === 'beat' ? 1 + .06 * w : 1), m === 'sway' ? 9 * w : m === 'spin' ? 360 * U(k, 2.6) : 0); } }; };
  /* 表情符號從 A 走到 B */
  const Go = (k, ch, size, x1, y1, x2, y2, a, d, up) => { const n = id(); return { svg: g(k, em(n, ch, size)), live: q => { const u = U(k, a || 1.8, d); at(q, n, x1 + (x2 - x1) * u, y1 + (y2 - y1) * u - (up || 0) * 4 * u * (1 - u), 1); } }; };
  /* 一顆一顆掉下來：pos(i) → [x, y] */
  const Drop = (k, n, ch, size, pos, a, h) => { const m = id(), ps = Array.from({ length: n }, (_, i) => pos(i)); a = a || 2.2; return { svg: g(k, ps.map((_, i) => em(m + '_' + i, ch, size)).join('')), live: q => { const u = lin(k, a); ps.forEach((p, i) => { const v = W.clamp((u * (n + 2) - i) / 2, 0, 1); at(q, m + '_' + i, p[0], v ? p[1] - (h || 90) * (1 - v * v) : -200, 1); }); } }; };
  const M = (k, x, o) => { const n = id(); o = o || {}; return { svg: who(n, x, Object.assign({ k }, o)), live: (q, t) => q.tr(n, 'translate(' + ((o.from ? (o.from - x) * (1 - U(k, 1.4)) : 0)).toFixed(1) + ' ' + (3 * sin(t * 2.4 + x)).toFixed(1) + ')') }; };
  /* 標籤方塊（中心在 x, y） */
  const B = (k, x, y, w, h, s, c, fs, d) => { const n = id(); return { svg: g(k, pop(n, w, h, s, c, fs)), live: (q, t) => at(q, n, x, y, Math.max(.01, back(lin(k, .6, d))) * (1 + .012 * sin(t * 3))) }; };
  /* 會數上去的數字 */
  const N = (k, x, y, fmt, v, c, fs, a) => { const n = id(); return { svg: g(k, W.num(n, x, y, c ? 't' + c : 't', fs || 30, a)), live: q => q.txt(n, fmt(v * U(k, 1.5))) }; };
  const A = (k, x1, y1, x2, y2, c, w, d) => { const n = id(); return { svg: g(k, W.arr(n, c || 'c', w || 3)), live: q => { const u = U(k, .9, d); q.arr(n, x1, y1, x1 + (x2 - x1) * u, y1 + (y2 - y1) * u); } }; };
  const Say = (k, x, y, w, s, px, py, acc) => { const n = id(); return { svg: g(k, mv(n, I.say(x, y, w, s, px, py, null, acc))), live: (q, t) => { const u = Math.max(.01, back(lin(k, .55))) * (1 + .01 * sin(t * 3)); q.tr(n, 'translate(' + px + ' ' + py + ') scale(' + u.toFixed(3) + ') translate(' + -px + ' ' + -py + ')'); } }; };
  /* 清單：[key, 表情, 字, 顏色, 右邊的字] 從左邊滑進來 */
  const List = (items, o) => { o = Object.assign({ x: 70, y: 108, w: 500, h: 44, gap: 8, fs: 20 }, o); const n = id(); return {
    svg: items.map((r, i) => g(r[0], '<g data-l="' + n + i + '"><rect class="card" x="0" y="0" width="' + o.w + '" height="' + o.h + '" rx="11"' + (r[3] ? ' style="stroke:var(--v-' + r[3] + ');stroke-width:1.8"' : ' filter="url(#st-sh)"') + '/>' + (r[1] ? em(n + 'e' + i, r[1], o.h * .62) : '') + tx(r[1] ? o.h + 12 : 18, o.h / 2 + o.fs * .36, r[2], r[3] ? 't' + r[3] : 't', o.fs, null, 'start') + (r[4] ? tx(o.w - 18, o.h / 2 + o.fs * .36, r[4], 't' + (r[5] || r[3] || ''), o.fs, null, 'end') : '') + '</g>')).join(''),
    live: (q, t) => items.forEach((r, i) => { const u = U(r[0], .7, o.each ? 0 : (i && items[i - 1][0] === r[0] ? .25 * i : 0)), y = o.y + i * (o.h + o.gap); q.tr(n + i, 'translate(' + (o.x - 28 * (1 - u)).toFixed(1) + ' ' + y + ')'); q.op(n + i, u); if (r[1]) at(q, n + 'e' + i, o.h / 2 + 8, o.h / 2, 1, 7 * sin(t * 2.4 + i)); }) }; };
  /* 直條：[key, 名稱, 數值, 顏色, 上面的字, 濃度] */
  const Bars = (items, o) => { o = Object.assign({ x: 100, w: 80, gap: 130, base: 270, h: 125, fs: 22, fs2: 18 }, o); const n = id(), mx = o.max || Math.max.apply(0, items.map(i => i[2])); return {
    svg: g(o.k, '<path class="ln" style="stroke-width:1.5" d="M' + (o.x - 18) + ' ' + o.base + 'H' + (o.x + o.gap * (items.length - 1) + o.w + 18) + '"/>') + items.map((r, i) => g(r[0], fp(n + i, r[3], r[5]) + tx(o.x + i * o.gap + o.w / 2, o.base + 23, r[1], 't', o.fs2) + mv(n + 'n' + i, tx(0, 0, r[4], 't' + r[3], o.fs)))).join(''),
    live: q => items.forEach((r, i) => { const h = Math.max(2, r[2] / mx * o.h * U(r[0], 1.3)), x = o.x + i * o.gap; q.d(n + i, R(x, o.base - h, o.w, h)); at(q, n + 'n' + i, x + o.w / 2, o.base - h - 9); }) }; };
  /* 橫條：[key, 名稱, 數值, 顏色, 右邊的字] */
  const Rows = (items, o) => { o = Object.assign({ x: 190, w: 320, y: 118, dy: 42, h: 24, fs: 18 }, o); const n = id(), mx = o.max || Math.max.apply(0, items.map(i => i[2])); return {
    svg: items.map((r, i) => g(r[0], tx(o.x - 12, o.y + i * o.dy + o.h * .75, r[1], 't', o.fs, null, 'end') + '<rect class="card" x="' + o.x + '" y="' + (o.y + i * o.dy) + '" width="' + o.w + '" height="' + o.h + '" rx="5"/>' + fp(n + i, r[3]) + tx(o.x + o.w + 12, o.y + i * o.dy + o.h * .78, r[4], 't' + r[3], o.fs, null, 'start'))).join(''),
    live: q => items.forEach((r, i) => q.d(n + i, R(o.x + 1, o.y + i * o.dy + 1, (o.w - 2) * r[2] / mx * U(r[0], 1.3), o.h - 2))) }; };
  /* 一塊會長大的面：dir r 往右、u 往上 */
  const Blk = (k, x, y, w, h, c, op, dir, a, d) => { const n = id(); return { svg: g(k, fp(n, c, op)), live: q => { const u = U(k, a || 1.2, d); q.d(n, dir === 'u' ? R(x, y + h * (1 - u), w, h * u) : R(x, y, w * u, h)); } }; };
  const Fr = (k, a, xt, yt) => g(k, frame(a, xt, yt));
  /* 曲線跑過去：pts 可以是函數或 [[x, y]…] */
  const Line = (k, a, f, x0, x1, c, s, d) => { const n = id(), Q = W.Ax(a); f = typeof f === 'function' ? f : pf(f); return { svg: g(k, W.run(n, c)), live: q => W.go(q, n, Q, f, x0, x1, lin(k, s || 2.4, d), 240) }; };
  const Area = (k, a, f, x0, x1, c, s, op) => { const n = id(), Q = W.Ax(a); f = typeof f === 'function' ? f : pf(f); return { svg: g(k, W.P(n, 'f' + c, ' style="fill-opacity:' + (op || .3) + '"')), live: q => q.d(n, Q.ar(f, x0, x0 + (x1 - x0) * Math.max(.01, lin(k, s || 2.4)), 200)) }; };
  const Dot = (k, x, y, c, r) => { const n = id(); return { svg: g(k, W.dot(n, 'd' + c, r || 9)), live: (q, t) => q.dot(n, x, y - 3 * Math.abs(sin(t * 3))) }; };
  const Flow = (k, pts, m, c, v) => { const n = id(); return { svg: g(k, W.flow(n, pts, m, c, 4.5)), live: (q, t) => q.flow(n, (v || 70) * t) }; };
  /* 一群小人：hot＝哪幾個在 hk 出現時變色 */
  const Crowd = (k, n, cols, x, y, dx, dy, sc, hot, hk, mood) => { const m = id(); return { svg: g(k, Array.from({ length: n }, (_, i) => mv(m + i, I.man(x + (i % cols) * dx, y + Math.floor(i / cols) * dy, { s: sc, mood }))).join('')) + (hot ? g(hk, hot.map(i => mv(m + 'h' + i, I.man(x + (i % cols) * dx, y + Math.floor(i / cols) * dy, { s: sc * 1.12, acc: 1, mood }))).join('')) : ''),
    live: (q, t) => { const u = lin(k, 1.6); for (let i = 0; i < n; i++) { q.op(m + i, W.clamp((u * (n + 1) - i) * 2, 0, 1)); q.tr(m + i, 'translate(0 ' + (1.6 * sin(t * 3 + i)).toFixed(1) + ')'); } (hot || []).forEach(i => q.tr(m + 'h' + i, 'translate(0 ' + (-7 * Math.abs(sin(t * 3 + i)) * (1 - .6 * U(hk, 2.5))).toFixed(1) + ')')); } }; };
  window.__IL.K = { V, Crowd, T, E, Go, Drop, M, B, N, A, Say, List, Bars, Rows, Blk, Fr, Line, Area, Dot, Flow, U, lin, back, id };
})();
