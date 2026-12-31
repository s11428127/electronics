/* ============================================================
   電路學 CH19 共用畫圖（12/31）→ window.__L19。需要 ch16-kit.js（大部分電路直接用它的 lad()）
   bx({ vs, is, rs, sh, lines, rl, v })  雙埠方塊：左邊電源＋串聯 rs（sh＝並聯在電源旁的電阻），中間方塊寫 lines，右邊負載 rl（[種類, 字]、'short'、'open'）
   br({ a, s, b, top, from, bl })        T 型＋上面一條橋：a 左串、s 中間往下、b 右串、top 橋（from 'a'／'m'）、bl 右邊往下
   md(種類, [四個字])                     z／y／h／g 的一般等效電路
   lat(a, b, c, d)                       X 型（格子）網路；cp({...}) 互感／變壓器
   ============================================================ */
(function () {
  'use strict';
  const K = window.__L16; if (!K) return;
  const { S, at, ar, E, it, lad } = K, lb = s => K.U(String(s).replace(/_/g, '\u0001')).replace(/\u0001/g, '_');
  const tm = (x, y) => S.term(x, y);
  const pv = (x, y, s) => S.t(x, y - 24, '+') + at(x, y + 5, s) + S.t(x, y + 32, '−');
  function bx(o) {
    const T = 44, B = 154, x0 = 74, x1 = o.sh ? 130 : x0, xb = x1 + (o.rs ? 106 : 66), w = o.w || (o.lines.length > 1 ? 104 : 66), xr = xb + w, xl = xr + 72, p = [];
    if (o.vs) p.push(S.vs(x0, T, B, lb(o.vs))); else if (o.is) p.push(S.is(x0, T, B, lb(o.is)), S.w(x0 + ',' + T, x1 + ',' + T)); else if (o.r0) p.push(S.r(x0, T, x0, B, lb(o.r0), { side: 'l' })); else p.push(tm(xb - 50, T), tm(xb - 50, B));
    if (o.sh) p.push(S.r(x1, T, x1, B, lb(o.sh)), S.dot(x1, T), S.dot(x1, B));
    const lx = o.vs || o.is || o.r0 ? x1 : xb - 47;
    if (o.rs) p.push(o.rz ? S.z(x1, T, x1 + 66, T, '') + S.t(x1 + 33, T - 16, lb(o.rs)) : S.r(x1, T, x1 + 66, T, lb(o.rs)), S.w((x1 + 66) + ',' + T, xb + ',' + T)); else p.push(S.w(lx + ',' + T, xb + ',' + T));
    p.push(S.w((o.vs || o.is || o.r0 ? x0 : lx) + ',' + B, xb + ',' + B));
    p.push(S.box(xb, T - 14, w, B - T + 28, o.lines.map(q => lb(q.replace(/_\{(\d\d)\}/g, '_$1')))));
    const RL = o.rl;
    if (RL === 'open') p.push(S.w(xr + ',' + T, (xr + 40) + ',' + T), S.w(xr + ',' + B, (xr + 40) + ',' + B), tm(xr + 43, T), tm(xr + 43, B), pv(xr + 43, (T + B) / 2, 'V_2'));
    else { p.push(S.w(xr + ',' + T, xl + ',' + T), S.w(xr + ',' + B, xl + ',' + B)); if (RL === 'short') p.push(S.w(xl + ',' + T, xl + ',' + B)); else if (RL[0] === 'vs') p.push(S.vs(xl, T, B, lb(RL[1]), { side: 'r' })); else p.push(E(RL, xl, T, xl, B)); }
    if (o.i !== 0) p.push(ar(xb - 34, T - 14, xb - 10, T - 14), at(xb - 22, T - 22, 'I_1'), ar(xr + 34, T - 14, xr + 10, T - 14), at(xr + 24, T - 22, 'I_2'));
    if (o.v !== 0) { p.push(pv(xb - 18, (T + B) / 2, 'V_1')); if (RL !== 'open') p.push(pv(xr + 22, (T + B) / 2, 'V_2')); }
    return S.svg((RL === 'open' ? xr + 70 : xl + 24 + (Array.isArray(RL) ? 8 + String(RL[1]).length * 8 : 0)), B + 24, p.concat(o.x || []));
  }
  function br(o) {
    const T = 92, B = 188, xa = 32, xm = 142, xb = 252, xe = o.bl ? 300 : 290, p = [tm(xa - 3, T), tm(xa - 3, B), tm(xe, T), tm(xe, B), S.w(xa + ',' + B, (xe - 3) + ',' + B)];
    const from = o.from === 'a' ? xa + 14 : xm, X1 = o.from === 'a' ? xa + 14 : xm;
    p.push(o.a ? S.w(xa + ',' + T, (xa + 14) + ',' + T) + E(o.a, xa + 14, T, xm, T) : S.w(xa + ',' + T, xm + ',' + T));
    if (o.b) p.push(o.b[0][0] === 'd' ? (o.b[0] === 'dish' ? S.dish(xm, xb, T, lb(o.b[1]), o.b[2]) : S.dvsh(xm, xb, T, lb(o.b[1]), o.b[2])) : E(o.b, xm, T, xb, T));
    p.push(S.w(xb + ',' + T, (xe - 3) + ',' + T));
    if (o.s) { if (o.s[0] === 'r') p.push(S.r(xm, T, xm, B, lb(o.s[1]))); else p.push(E(o.s, xm, T, xm, B)); p.push(S.dot(xm, B)); if (o.vx) p.push(S.t(xm - 16, T + 28, '+') + at(xm - 18, (T + B) / 2 + 5, o.vx) + S.t(xm - 16, B - 18, '−')); }
    p.push(S.dot(xm, T));
    if (o.bl) { p.push(S.dot(xb, T), S.dot(xb, B)); p.push(o.bl[0] === 'dvs' ? S.dvs(xb, T, B, lb(o.bl[1]), Object.assign({ side: 'r' }, o.bl[2])) : E(o.bl, xb, T, xb, B)); }
    if (o.top) { p.push(S.w(from + ',' + T, from + ',32'), S.w(xb + ',32', xb + ',' + T), S.dot(from, T), S.dot(xb, T)); p.push(o.top[0] === 'dish' ? S.dish(from, xb, 32, lb(o.top[1]), o.top[2]) : E(o.top, from, 32, xb, 32)); }
    return S.svg(xe + 22 + (o.bl ? 24 : 0), B + 14, (o.top ? [] : ['<g transform="translate(0 -44)">']).concat(p, o.x || [], o.top ? [] : ['</g>'])).replace(/viewBox="0 0 (\d+) (\d+)"/, (m, a, b) => o.top ? m : 'viewBox="0 0 ' + a + ' ' + (b - 44) + '"');
  }
  /* 相依電源接在右半邊：a—r1—m（m 往下 s）、m—橋—b、n（電源）—r—b */
  function hyb(o) {
    const T = 92, B = 190, p = [tm(29, T), tm(29, B), tm(334, T), tm(334, B), S.w('32,' + B, '331,' + B), S.r(32, T, 122, T, lb(o.r1)), S.r(122, T, 122, B, lb(o.s)), S.w('122,' + T, '122,32'), S.r(122, 32, 296, 32, lb(o.top)), S.w('296,32', '296,' + T), S.w('296,' + T, '331,' + T), S.r(208, T, 296, T, lb(o.r2)), S.dvs(208, T, B, lb(o.d), { side: 'r', flip: o.flip }), S.dot(122, T), S.dot(122, B), S.dot(208, B), S.dot(296, T), S.t(106, 120, '+'), at(104, 146, 'V_x'), S.t(106, 172, '−')];
    return S.svg(352, B + 14, p);
  }
  const md = (k, l) => {
    const T = 44, B = 144, h1 = k === 'z' || k === 'h', h2 = k === 'z' || k === 'g', p = [tm(27, T), tm(27, B), tm(363, T), tm(363, B)];
    if (h1) p.push(S.z(30, T, 140, T, ''), S.t(85, T - 14, lb(l[0])), S.dvs(140, T, B, lb(l[1]), { side: 'l' }), S.w('30,' + B, '140,' + B)); else p.push(S.w('30,' + T, '150,' + T), S.w('30,' + B, '150,' + B), S.z(70, T, 70, B, lb(l[0]), { side: 'r' }), S.dis(150, T, B, lb(l[1]), { side: 'r', down: 1 }), S.dot(70, T), S.dot(70, B));
    if (h2) p.push(S.z(250, T, 360, T, ''), S.t(305, T - 14, lb(l[3])), S.dvs(250, T, B, lb(l[2]), { side: 'r' }), S.w('250,' + B, '360,' + B)); else p.push(S.w('240,' + T, '360,' + T), S.w('240,' + B, '360,' + B), S.dis(240, T, B, h1 ? lb(l[2]) : '', { side: 'r', down: 1 }), h1 ? '' : S.t(240, B + 18, lb(l[2])), S.z(324, T, 324, B, '', { side: 'l' }), S.t(342, (T + B) / 2 + 5, lb(l[3]), 'start'), S.dot(324, T), S.dot(324, B));
    p.push(ar(32, T - 26, 54, T - 26), at(43, T - 32, 'I_1'), ar(358, T - 26, 336, T - 26), at(347, T - 32, 'I_2'));
    return S.svg(400, B + 26, p).replace('viewBox="0 0 400 ' + (B + 26) + '"', 'viewBox="0 -8 400 ' + (B + 34) + '"');
  };
  const lat = (a, b, c, d) => S.svg(290, 184, [tm(27, 40), tm(27, 150), tm(263, 40), tm(263, 150), S.w('30,40', '70,40'), S.w('30,150', '70,150'), S.w('220,40', '260,40'), S.w('220,150', '260,150'), S.r(70, 40, 220, 40, lb(a)), S.r(70, 150, 220, 150, ''), S.t(145, 176, lb(d)), S.r(70, 40, 140, 91, ''), S.w('140,91', '220,150'), S.t(118, 62, lb(b), 'start'), S.r(70, 150, 140, 99, ''), S.w('140,99', '220,40'), S.t(92, 114, lb(c), 'end'), S.dot(70, 40), S.dot(70, 150), S.dot(220, 40), S.dot(220, 150)]);
  /* 互感／變壓器：左串 a、兩個線圈 l1 l2、M 字、右串 b、共用往下 s */
  const cp = o => { const T = 60, m = 150, B = o.s ? 200 : 160, p = [tm(27, T), tm(27, B), tm(293, T), tm(293, B), E(o.a, 30, T, 130, T), E(o.b, 190, T, 290, T), S.l(130, T, 130, m, lb(o.l1), { side: 'l' }), S.l(190, T, 190, m, lb(o.l2), { side: 'r' }), S.dot(142, T + 18), S.dot(178, T + 18), S.t(160, T - 14, lb(o.m)), o.n ? S.w('156,' + (T + 26), '156,' + (m - 14)) + S.w('164,' + (T + 26), '164,' + (m - 14)) : '<path d="M140 ' + (T - 4) + ' Q160 ' + (T - 18) + ' 180 ' + (T - 4) + '" fill="none"/>'];
    if (o.n) p[10] = S.t(160, T - 6, lb(o.m)); else p[10] = S.t(160, T - 20, lb(o.m));
    if (o.s) p.push(S.w('130,' + m, '190,' + m), E(o.s, 160, m, 160, B), S.w('30,' + B, '290,' + B), S.dot(160, m), S.dot(160, B)); else p.push(S.w('130,' + m, '130,' + B, '30,' + B), S.w('190,' + m, '190,' + B, '290,' + B));
    return S.svg(320, B + 14, p); };
  /* 互動用的畫布電路：net(ctx, w, h, { kind:'T'|'P', R:[左,中,右], left/right:'src'|'open'|'short', dead:[序號], f:[[路徑, 快慢]], v:[左字,右字], hi:序號 })
     T：左右是串的、中是往下；P：左右是往下的、中是橫的。路徑用節點字母：a 左上 m 中上 b 右上 A 左下 M 中下 B 右下（P 的 l r L R 是兩顆直立電阻的上下） */
  const cr = (ctx, x1, y1, x2, y2, col, lw) => { const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n, q = 20; ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); const c = n / 2, P = (d, s) => ctx.lineTo(x1 + ux * d - uy * s, y1 + uy * d + ux * s); P(c - q, 0); for (let i = 0; i < 6; i++) P(c - q + (i + .5) * q / 3, i % 2 ? 7 : -7); P(c + q, 0); P(n, 0); ctx.stroke(); };
  function net(ctx, w, h, o) {
    const E = window.__EE, C = E.C, L = E.label, X = f => w / 2 + (f - .5) * Math.min(w, 640), T = 46, B = h - 40, D = o.dead || [], t = performance.now() / 1000;
    const N = o.kind === 'T' ? { a: [X(.14), T], m: [X(.5), T], b: [X(.86), T], A: [X(.14), B], M: [X(.5), B], B: [X(.86), B] } : { a: [X(.14), T], l: [X(.32), T], r: [X(.68), T], b: [X(.86), T], A: [X(.14), B], L: [X(.32), B], R: [X(.68), B], B: [X(.86), B] };
    const ln = (p, q) => { ctx.strokeStyle = C['ink-2']; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(N[p][0], N[p][1]); ctx.lineTo(N[q][0], N[q][1]); ctx.stroke(); }, el = o.kind === 'T' ? [['a', 'm'], ['m', 'M'], ['m', 'b']] : [['l', 'L'], ['l', 'r'], ['r', 'R']];
    if (o.kind === 'T') ln('A', 'B'); else { ln('a', 'l'); ln('r', 'b'); ln('A', 'B'); }
    el.forEach((e, i) => { const p = N[e[0]], q = N[e[1]], dead = D.indexOf(i) >= 0, hi = o.hi === i, col = dead ? C['ink-3'] : hi ? C.accent : C.ink; ctx.save(); if (dead) ctx.globalAlpha = .45; cr(ctx, p[0], p[1], q[0], q[1], col, hi ? 3 : 2); ctx.restore(); const vert = p[0] === q[0]; L(ctx, vert ? p[0] + 14 : (p[0] + q[0]) / 2, vert ? (p[1] + q[1]) / 2 : p[1] - 18, o.R[i] + ' Ω' + (dead && !vert ? '（沒電流）' : ''), dead ? C['ink-3'] : C.ink, 13, vert ? 'left' : 'center'); });
    [['a', 'A', o.left, -1, o.v && o.v[0]], ['b', 'B', o.right, 1, o.v && o.v[1]]].forEach(([p, q, k, s, v]) => { const x = N[p][0], y = (T + B) / 2; ctx.strokeStyle = C.accent; ctx.lineWidth = 2; ctx.fillStyle = C.accent;
      if (k === 'vs') { ctx.beginPath(); ctx.moveTo(x, T); ctx.lineTo(x, y - 16); ctx.moveTo(x, y + 16); ctx.lineTo(x, B); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 4, y - 7); ctx.lineTo(x + 4, y - 7); ctx.moveTo(x, y - 11); ctx.lineTo(x, y - 3); ctx.moveTo(x - 4, y + 7); ctx.lineTo(x + 4, y + 7); ctx.stroke(); }
      else if (k === 'src') { ctx.beginPath(); ctx.moveTo(x, T); ctx.lineTo(x, y - 16); ctx.moveTo(x, y + 16); ctx.lineTo(x, B); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y + 9); ctx.lineTo(x, y - 9); ctx.moveTo(x - 4, y - 4); ctx.lineTo(x, y - 9); ctx.lineTo(x + 4, y - 4); ctx.stroke(); }
      else if (k === 'short') { ctx.beginPath(); ctx.moveTo(x, T); ctx.lineTo(x, B); ctx.stroke(); } else { [T, B].forEach(Y => { ctx.beginPath(); ctx.arc(x, Y, 4, 0, 7); ctx.fillStyle = C.surface || '#fff'; ctx.fill(); ctx.strokeStyle = C.ink; ctx.stroke(); }); }
      if (v) L(ctx, x + s * 24 * (k === 'src' || k === 'vs' ? 1 : .6), y, v, C.accent, 13, s < 0 ? 'right' : 'left'); });
    (o.f || []).forEach(([path, sp]) => { const p = path.split('').map(c => N[c]); let len = 0; const sg = p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]); len += l; return l; }); const n = Math.max(3, Math.round(len / 46)); for (let i = 0; i < n; i++) { let d = ((t * sp + i / n * len) % len + len) % len, j = 0; while (j < sg.length - 1 && d > sg[j]) { d -= sg[j]; j++; } const u = d / sg[j]; ctx.beginPath(); ctx.arc(p[j][0] + (p[j + 1][0] - p[j][0]) * u, p[j][1] + (p[j + 1][1] - p[j][1]) * u, 3.6, 0, 7); ctx.fillStyle = C.accent; ctx.fill(); } });
  }
  window.__L19 = { net, bx, br, hyb, md, lat, cp, lad, it, S, at, ar, E, pv, tm };
})();
