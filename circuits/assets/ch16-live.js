/* CH16 故事共用零件（掛在 __LIVE.X）：電流源 cs、電壓源 pm（＋－）、開關 sw、運放 oa、整理 recap、陷阱 trap、收尾 fin。載入順序：live.js → 這支 → 各 PART 的 story */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W) return;
  const { V, g, tx, flow, box, clamp } = W, st = c => c ? ' style="stroke:var(--v-' + c + ')"' : '';
  /* 直的電流源：中心 (x, y)，上下接到 y1、y2；up=1 箭頭往上 */
  const cs = (x, y1, y2, s, o) => { o = o || {}; const y = (y1 + y2) / 2, u = o.up ? -1 : 1; return g(o.k, '<g class="ln"' + st(o.c) + '><path d="M' + x + ' ' + y1 + ' V' + (y - 17) + ' M' + x + ' ' + (y + 17) + ' V' + y2 + '"/><circle cx="' + x + '" cy="' + y + '" r="17"/><path d="M' + x + ' ' + (y - 10 * u) + ' V' + (y + 10 * u) + ' m-5 ' + (-6 * u) + ' l5 ' + (6 * u) + ' l5 ' + (-6 * u) + '"/></g>' + tx(x + (o.lx === undefined ? 24 : o.lx), y + 5 + (o.ly || 0), s, o.c ? 't' + o.c : 't', o.fs || 14, null, o.a || 'start')); };
  /* ＋－ 電壓源：直的（x1 = x2）或橫的；flip 時 ＋ 在終點那邊 */
  const pm = (x1, y1, x2, y2, s, o) => { o = o || {}; const v = x1 === x2, x = (x1 + x2) / 2, y = (y1 + y2) / 2, f = o.flip ? -1 : 1, [ax, ay] = v ? [0, -8 * f] : [-8 * f, 0]; return g(o.k, '<g class="ln"' + st(o.c) + '><path d="M' + x1 + ' ' + y1 + ' ' + (v ? 'V' + (y - 17) + ' M' + x + ' ' + (y + 17) + ' V' + y2 : 'H' + (x - 17) + ' M' + (x + 17) + ' ' + y + ' H' + x2) + '"/><circle cx="' + x + '" cy="' + y + '" r="17"/><path d="M' + (x + ax - 4) + ' ' + (y + ay) + ' h8 M' + (x + ax) + ' ' + (y + ay - 4) + ' v8 M' + (v ? (x - 4) + ' ' + (y - ay) + ' h8' : (x - ax) + ' ' + (y - 4) + ' v8') + '" style="stroke-width:1.7"/></g>' + tx(x + (v ? (o.lx === undefined ? 24 : o.lx) : (o.lx || 0)), y + (v ? 5 : -25) + (o.ly || 0), s, o.c ? 't' + o.c : 't', o.fs || 14, null, v ? (o.a || 'start') : 'middle')); };
  /* 開關：樞紐 (x, y)，刀長 l；live 裡 q.tr(名, 'rotate(角 x y)') */
  const sw = (name, x, y, l, c) => '<circle class="di" cx="' + x + '" cy="' + y + '" r="3.5"/><path data-l="' + name + '" class="l' + (c || 'y') + '" d="M' + x + ' ' + y + ' h' + l + '"/>';
  const oa = (x, y, k, s) => g(k, '<path class="ln2" d="M' + x + ' ' + (y - 34) + ' L' + (x + 62) + ' ' + y + ' L' + x + ' ' + (y + 34) + ' Z"/>' + tx(x + 13, y - 11, (s || '-+')[0] === '-' ? '−' : '+', 't', 16) + tx(x + 13, y + 22, (s || '-+')[1] === '-' ? '−' : '+', 't', 16));
  /* 先整理一下：rows [[左標, 右邊算式, 色]…]，左邊有顆球在跑 */
  const recap = (t, en, rows, subs, o) => { o = o || {}; const n = rows.length, lh = o.lh || Math.min(58, 190 / n), y0 = 112;
    return V(t, en, { svg: rows.map((r, i) => g('a' + i, '<rect class="card" x="60" y="' + (y0 + i * lh) + '" width="520" height="' + (lh - 9) + '" rx="12" style="stroke:var(--v-' + r[2] + ');stroke-width:1.6"/>' + W.dot('b' + i, 'd' + r[2], 6) + tx(108, y0 + i * lh + (lh - 9) / 2 + 6, r[0], 't' + r[2], o.fs || 16, null, 'start') + tx(o.x || 268, y0 + i * lh + (lh - 9) / 2 + 6, r[1], 't', o.fs || 16, null, 'start'))).join(''),
      p0: {}, live: (q, p, t) => rows.forEach((r, i) => q.dot('b' + i, 84, y0 + i * lh + (lh - 9) / 2 - Math.abs(Math.sin(t * 2.6 - i * .7)) * (lh * .2) + 3)) }, subs.map((s, i) => [s, 'a' + i])); };
  /* 陷阱：pairs [[錯, 對]…] */
  const trap = (t, en, pairs, subs) => { const lh = 186 / pairs.length;
    return V(t, en, { svg: pairs.map((r, i) => { const y = 112 + i * lh, h = Math.min(52, lh - 12); return '<g data-l="s' + i + '">' + box(34, y, 272, h, '✗　' + r[0], 'a' + i, 'r', r[2] || 15.5) + '</g><g data-l="o' + i + '">' + box(334, y, 272, h, '✓　' + r[1], 'b' + i, 'c', r[2] || 15.5) + '</g>'; }).join(''),
      p0: {}, end: 3, live: (q, p, t) => pairs.forEach((r, i) => { const u = (t + i * .5) % 2.4; q.tr('s' + i, 'translate(' + (u < .5 ? 5 * Math.sin(u * 38) * (1 - u * 2) : 0).toFixed(1) + ',0)'); q.tr('o' + i, 'translate(0,' + (-3 * Math.abs(Math.sin(t * 1.8 + i))).toFixed(1) + ')'); }) }, subs.map((s, i) => [s, 'a' + i + ' b' + i])); };
  /* 收尾：一條路上的站，球一直跑；y 到 250 */
  const fin = (t, en, rows, last, subs) => { const n = rows.length, w = 540 / n;
    return V(t, en, { svg: '<path class="lc" style="opacity:.4" d="M60 140 H580"/>' + flow('f', [[60, 140], [580, 140]], 4, 'c', 5) + rows.map((r, i) => g('a' + i, '<circle class="card" cx="' + (50 + w * (i + .5)) + '" cy="140" r="17" style="stroke:var(--v-c);stroke-width:2"/>' + tx(50 + w * (i + .5), 145.5, String(i + 1), 'tc', 16) + tx(50 + w * (i + .5), 184, r[0], 't', 15.5) + tx(50 + w * (i + .5), 206, r[1] || '', 'ts', 13))).join('') + box(110, 224, 420, 40, last, 'z', 'r', 17), p0: {}, live: (q, p, t) => q.flow('f', t * 70) }, subs.map((s, i) => [s, i < subs.length - 1 ? rows.map((_, j) => 'a' + j).filter((_, j) => Math.floor(j * (subs.length - 1) / n) === i).join(' ') : 'z'])); };
  /* 走線：沿著折線畫 */
  const pl = pts => pts.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join('');
  const hz = (x, y, w, h, k, c) => g(k, '<rect class="f' + (c || 'y') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9"/>');
  W.X = { cs, pm, sw, oa, recap, trap, fin, pl, hz };
})();
