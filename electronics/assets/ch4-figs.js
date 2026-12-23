/* ============================================================
   電子學 CH4 PART 1 圖庫（12/23，原講義 CH4 PART1：投影片 4-5～4-23＋12/16 板書）—— 掛到 __K3.F
   Fig 4.1 共源極（DC + AC）、g_m 切線、g_m 跟 Q 有關、AC 等效電路、小訊號模型（含 r_o）、
   完整小訊號等效電路 Fig 4.7、工作點漂移、Early 電壓、閘極電容、剖面圖
   需要：ch3-kit.js（__K3）、ch3-figs3.js、ch3-figs4.js（__K3.F4）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3; if (!K || !K.F4) return;
  const { L, A, P, R, F, H, sym } = K;
  const { axes, poly, resV, gnd, dot, term, vsrc, dsrc, capH, bat, nm, t, circ } = K.F4;
  const def = (n, h, fn) => { F[n] = fn; H[n] = h; };
  const r1 = v => Math.round(v * 10) / 10;

  /* 共源極骨架：MOS 在 (x, y)，汲極 R_D 接 V_DD（acGnd：V_DD 變地） */
  function csCore(x, y, o) {
    o = o || {}; const xd = x + 20, top = y - 112; let s = '';
    s += (o.acGnd ? gnd(xd, top - 18) + L(xd, top - 18, xd, top) + t(xd + 16, top - 8, 'V<sub>DD</sub> → 接地', { cls: 'ta', fs: 11.5, a: 'start' }) : t(xd, top - 8, 'V<sub>DD</sub>') + term(xd, top));
    s += resV(xd, top + 4, y - 54) + t(xd + 14, (top + y - 54) / 2 + 4, 'R<sub>D</sub>', { a: 'start' }) + L(xd, top, xd, top + 4);
    s += nm(x, y) + dot(xd, y - 62) + L(xd, y - 54, xd, y - 62) + L(xd, y - 62, xd + 80, y - 62) + term(xd + 83, y - 62) + t(xd + 90, y - 58, o.out || 'v<sub>O</sub>', { cls: 'ta', a: 'start' });
    s += L(xd, y + 54, xd, y + 70) + gnd(xd, y + 70);
    return s;
  }

  /* ═════════ Fig 4.1 NMOS 共源極：v_i 串 V_GSQ ═════════ */
  const f41 = o => {
    o = o || {}; const x = 360, y = 150, xg = 200; let s = csCore(x, y, o);
    s += L(x - 44, y + 14, xg, y + 14);
    if (o.dc) s += L(xg, y + 14, xg, y + 44) + t(xg - 12, y + 34, 'v<sub>i</sub> 短路', { cls: 'tm', fs: 11.5, a: 'end' });
    else if (o.ac) s += vsrc(xg, y + 14, y + 74, 'v<sub>i</sub>', true) + L(xg, y + 74, xg, y + 84);
    else s += vsrc(xg, y + 14, y + 74, 'v<sub>i</sub>', true);
    if (o.ac) s += L(xg, y + 84, xg, y + 136) + t(xg - 12, y + 112, 'V<sub>GSQ</sub> 短路', { cls: 'tm', fs: 11.5, a: 'end' });
    else { const yb = o.dc ? y + 44 : y + 74; s += L(xg, yb, xg, y + 100) + bat(xg, y + 104) + L(xg, y + 108, xg, y + 136) + t(xg - 22, y + 108, 'V<sub>GSQ</sub>', { cls: 'ta', a: 'end' }); }
    s += gnd(xg, y + 136);
    s += t(x + 34, y + 30, 'v<sub>GS</sub>', { cls: 'tm', fs: 12, a: 'start' }) + t(x + 60, y - 10, 'v<sub>DS</sub>', { cls: 'tm', fs: 12, a: 'start' }) + A(x + 72, y - 106, x + 72, y - 74, 'lna') + t(x + 78, y - 88, o.ac ? 'i<sub>d</sub>' : 'i<sub>D</sub>', { cls: 'ta', fs: 12, a: 'start' });
    return s;
  };
  def('f41', 300, () => f41() + t(560, 180, 'v<sub>GS</sub> = V<sub>GSQ</sub> + v<sub>i</sub>', { cls: 'ta', fs: 13 }) + t(560, 204, '直流成分 ＋ 交流成分', { cls: 'tm', fs: 12 }) + t(560, 260, 'Fig 4.1', { cls: 'tm', fs: 11.5 }));
  def('f41dc', 300, () => f41({ dc: true }) + t(560, 160, 'DC：令交流為零', { cls: 'ta', fs: 13 }) + t(560, 184, 'V<sub>O</sub> = V<sub>DD</sub> − I<sub>DQ</sub>R<sub>D</sub>', { fs: 13 }));
  def('f44', 300, () => f41({ ac: true, acGnd: true, out: 'v<sub>o</sub>' }) + t(560, 160, 'AC：令直流為零', { cls: 'ta', fs: 13 }) + t(560, 184, 'v<sub>o</sub> = −i<sub>d</sub>R<sub>D</sub>', { fs: 13 }) + t(560, 208, 'i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub> = g<sub>m</sub>v<sub>i</sub>', { fs: 13 }) + t(560, 260, 'Fig 4.4 AC 等效電路', { cls: 'tm', fs: 11.5 }));

  /* ═════════ g_m：輸入特性曲線 i_D–v_GS 的切線 ═════════ */
  const KN = 1, VT = 1, iD = v => v > VT ? KN * (v - VT) * (v - VT) : 0;
  const curve = (G, vm) => { const pts = []; for (let k = 0; k <= 120; k++) { const v = k / 120 * vm; pts.push([G.X(v), G.Y(iD(v))]); } return poly(pts, 'lna', 'stroke-width:2.6'); };
  const tang = (G, vq, dv, lab, cls) => { const m = 2 * KN * (vq - VT), y0 = iD(vq); return L(G.X(vq - dv), G.Y(y0 - m * dv), G.X(vq + dv), G.Y(y0 + m * dv), cls || 'ln', 'stroke-width:1.8') + (lab ? t(G.X(vq + dv) + 4, G.Y(y0 + m * dv) + 4, lab, { cls: 'ta', fs: 12.5, a: 'start' }) : ''); };
  def('gmTan', 300, () => {
    const G = axes(170, 22, 360, 190, 3.2, 4.4, 'v<sub>GS</sub>', 'i<sub>D</sub>'), { X, Y } = G, vq = 2.2, a = 0.25; let s = G.s + curve(G, 3.1);
    s += tang(G, vq, 0.75, 'slope = g<sub>m</sub>') + K.F3.qdot(X(vq), Y(iD(vq))) + t(X(vq) - 8, Y(iD(vq)) - 8, 'Q', { cls: 'ta', a: 'end' });
    s += L(X(vq), Y(iD(vq)), X(vq), Y(0), 'ln2', 'stroke-dasharray:3 3') + L(X(0), Y(iD(vq)), X(vq), Y(iD(vq)), 'ln2', 'stroke-dasharray:3 3');
    s += t(X(VT), Y(0) + 18, 'V<sub>TN</sub>', { cls: 'tm', fs: 11.5 }) + t(X(vq), Y(0) + 18, 'V<sub>GSQ</sub>', { cls: 'ta', fs: 11.5 }) + t(X(0) - 6, Y(iD(vq)) + 4, 'I<sub>DQ</sub>', { cls: 'ta', fs: 11.5, a: 'end' });
    let w2 = ''; for (let k = 0; k <= 40; k++) { const u = k / 40, sn = Math.sin(u * 2 * Math.PI); w2 += (k ? ' L' : 'M') + r1(X(0) - 140 + u * 60) + ' ' + r1(Y(iD(vq) + 2 * (vq - VT) * a * sn)); }
    let w3 = ''; for (let k = 0; k <= 40; k++) { const u = k / 40, sn = Math.sin(u * 2 * Math.PI); w3 += (k ? ' L' : 'M') + r1(X(vq + a * sn)) + ' ' + r1(Y(0) + 24 + u * 52); }
    s += P(w3, 'lna', 'fill:none;stroke-width:2') + t(X(vq) + 30, Y(0) + 62, 'v<sub>gs</sub>', { cls: 'ta', fs: 12, a: 'start' });
    s += P(w2, 'lna', 'fill:none;stroke-width:2') + t(X(0) - 110, Y(iD(vq)) - 34, 'i<sub>d</sub>', { cls: 'ta', fs: 12 });
    s += t(600, 120, 'i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub>', { cls: 'ta', fs: 14, a: 'end' }) + t(600, 144, '（類似 Δy = mΔx）', { cls: 'tm', fs: 12, a: 'end' }) + t(600, 190, 'Fig 4.3 輸入特性曲線', { cls: 'tm', fs: 11.5, a: 'end' });
    return s;
  });
  def('gm2', 290, () => {
    const G = axes(150, 30, 360, 220, 3.2, 4.4, 'v<sub>GS</sub>', 'i<sub>D</sub>'), { X, Y } = G, q1 = 1.6, q2 = 2.6; let s = G.s + curve(G, 3.1);
    s += tang(G, q1, 0.55, 'g<sub>m1</sub>') + tang(G, q2, 0.45, 'g<sub>m2</sub>', 'lna');
    [[q1, 'V<sub>GSQ1</sub>', 'I<sub>DQ1</sub>'], [q2, 'V<sub>GSQ2</sub>', 'I<sub>DQ2</sub>']].forEach(([q, a, b]) => {
      s += K.F3.qdot(X(q), Y(iD(q))) + L(X(q), Y(iD(q)), X(q), Y(0), 'ln2', 'stroke-dasharray:3 3') + L(X(0), Y(iD(q)), X(q), Y(iD(q)), 'ln2', 'stroke-dasharray:3 3') + t(X(q), Y(0) + 18, a, { cls: 'ta', fs: 11.5 }) + t(X(0) - 6, Y(iD(q)) + 4, b, { cls: 'ta', fs: 11.5, a: 'end' });
    });
    s += R(452, 150, 168, 58, 'card', 'stroke:var(--s-acc);stroke-width:1.4;rx:8') + t(536, 172, 'V<sub>GSQ2</sub> &gt; V<sub>GSQ1</sub>', { fs: 12.5 }) + t(536, 196, 'g<sub>m2</sub> &gt; g<sub>m1</sub>', { cls: 'ta', fs: 13 });
    s += t(536, 236, 'g<sub>m</sub> 與工作點位置有關', { cls: 'ta', fs: 12.5 });
    return s;
  });

  /* ═════════ 小訊號模型 ═════════ */
  /* G、D、S 三端子模型；ro：加 r_o */
  const model = (x0, o) => {
    o = o || {}; const yt = 50, yb = 210, xs = x0 + 150, xD = x0 + 280; let s = '';
    s += term(x0, yt) + t(x0, yt - 12, 'G') + term(x0, yb) + t(x0 + 10, yb + 4, '', {}) + t(x0 - 4, yt + 40, '+', { fs: 13, a: 'end' }) + t(x0 - 4, yb - 26, '−', { fs: 13, a: 'end' }) + t(x0 + 6, (yt + yb) / 2 + 4, o.ph ? 'V<sub>gs</sub>' : 'v<sub>gs</sub>', { cls: 'ta', a: 'start' });
    s += t(x0 + 50, yt + 24, '開路', { cls: 'tm', fs: 11.5 });
    s += L(x0, yb, xD, yb) + dot(xs, yb) + L(xs, yb, xs, yb + 14) + term(xs, yb + 17) + t(xs, yb + 36, 'S');
    s += L(xs, yt, xD, yt) + term(xD, yt) + t(xD, yt - 12, 'D') + term(xD, yb) + t(xD + 6, (yt + yb) / 2 + 4, o.ph ? 'V<sub>ds</sub>' : 'v<sub>ds</sub>', { cls: 'tm', a: 'start' });
    s += dsrc(xs, yt, yb) + t(xs - 22, (yt + yb) / 2 + 4, o.ph ? 'g<sub>m</sub>V<sub>gs</sub>' : 'g<sub>m</sub>v<sub>gs</sub>', { cls: 'ta', a: 'end', fs: 12.5 });
    if (o.ro) s += dot(xs + 70, yt) + dot(xs + 70, yb) + resV(xs + 70, yt, yb) + t(xs + 84, (yt + yb) / 2 + 4, 'r<sub>o</sub>', { cls: 'ta', a: 'start' });
    s += A(xD - 20, yt - 14, xs + 30, yt - 14, 'lna') + t((xD + xs) / 2 + 10, yt - 20, o.ph ? 'I<sub>d</sub>' : 'i<sub>d</sub>', { cls: 'ta', fs: 12 });
    return s;
  };
  def('f45', 270, () => {
    let s = nm(110, 130) + L(66, 144, 30, 144) + term(27, 144) + t(27, 132, 'G') + L(130, 76, 130, 56) + term(130, 53) + t(130, 40, 'D') + L(130, 184, 130, 204) + term(130, 207) + t(130, 226, 'S');
    s += t(152, 150, 'v<sub>gs</sub>', { cls: 'ta', fs: 12, a: 'start' }) + t(152, 100, 'i<sub>d</sub>', { cls: 'ta', fs: 12, a: 'start' }) + t(110, 256, '(a) MOSFET', { cls: 'tm', fs: 11.5 });
    s += A(205, 130, 250, 130, 'lna') + '<g transform="translate(220,0) scale(0.92)">' + model(60) + '</g>' + t(430, 262, '(b) 簡化小訊號等效電路（Fig 4.5）', { cls: 'tm', fs: 11.5 }) + t(430, 240, 'g<sub>m</sub> = 2√(K<sub>n</sub>I<sub>DQ</sub>)', { cls: 'ta', fs: 12.5 });
    return s;
  });
  def('f46', 270, () => model(120, { ro: true, ph: true }) + t(560, 110, 'i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub> + <tspan>v</tspan><tspan font-size="70%" dy="3">ds</tspan><tspan dy="-3">/r</tspan><tspan font-size="70%" dy="3">o</tspan>', { cls: 'ta', fs: 13.5 }) + t(560, 136, 'r<sub>o</sub> = [λI<sub>DQ</sub>]<sup>−1</sup>', { fs: 13 }) + t(560, 250, 'Fig 4.6 含輸出電阻', { cls: 'tm', fs: 11.5 }));
  /* Fig 4.7 完整 CS 小訊號等效電路 */
  def('f47', 260, () => {
    const yt = 50, yb = 200, xv = 70, xg = 180, xs = 300, xr = 390, xd = 480, xo = 580; let s = '';
    s += L(xv, yt, xg, yt) + vsrc(xv, yt, yb, 'V<sub>i</sub>') + L(xv, yb, xo, yb) + term(xg, yt) + t(xg + 8, (yt + yb) / 2 + 4, 'V<sub>gs</sub>', { cls: 'ta', a: 'start' }) + t(xg - 4, yt + 26, '+', { a: 'end' }) + t(xg - 4, yb - 14, '−', { a: 'end' }) + t(xg, yt - 12, 'G');
    s += L(xs, yt, xo, yt) + dsrc(xs, yt, yb) + t(xs - 22, (yt + yb) / 2 + 4, 'g<sub>m</sub>V<sub>gs</sub>', { cls: 'ta', a: 'end', fs: 12.5 }) + dot(xs, yb) + t(xs, yb + 20, 'S');
    s += dot(xr, yt) + dot(xr, yb) + resV(xr, yt, yb) + t(xr + 14, (yt + yb) / 2 + 4, 'r<sub>o</sub>', { a: 'start' });
    s += dot(xd, yt) + dot(xd, yb) + resV(xd, yt, yb) + t(xd + 14, (yt + yb) / 2 + 4, 'R<sub>D</sub>', { a: 'start' }) + t(xd - 10, yt - 12, 'D');
    s += term(xo, yt) + term(xo, yb) + t(xo, yt - 12, 'V<sub>o</sub>', { cls: 'ta' }) + t(xo + 6, (yt + yb) / 2 + 4, 'V<sub>ds</sub>', { cls: 'tm', a: 'start' });
    s += R(xg + 40, yt - 30, xd - xg - 10, yb - yt + 64, 'none', 'fill:none;stroke:var(--s-acc);stroke-width:1.4;stroke-dasharray:6 4;rx:8') + t(xs + 40, yb + 48, '電晶體的小訊號模型', { cls: 'ta', fs: 11.5 });
    return s;
  });

  /* ═════════ 4-14 工作點漂移（V_GSQ 固定 2 V、K_n = 0.1） ═════════ */
  def('drift', 300, () => {
    const G = axes(150, 30, 400, 220, 2.8, 0.2, 'V<sub>GS</sub> (V)', 'I<sub>D</sub> (mA)'), { X, Y } = G; let s = G.s;
    [[0.8, 'lna', 'V<sub>TN</sub> = 0.8 V'], [1.0, 'ln', 'V<sub>TN</sub> = 1.0 V'], [1.2, 'ln2', 'V<sub>TN</sub> = 1.2 V']].forEach(([vt, c, lab], k) => {
      const pts = []; for (let i = 0; i <= 100; i++) { const v = vt + i / 100 * (2.8 - vt), id = 0.1 * (v - vt) * (v - vt); if (id <= 0.2) pts.push([X(v), Y(id)]); }
      s += poly(pts, c, 'stroke-width:2.2'); const id = 0.1 * (2 - vt) * (2 - vt);
      s += K.F3.qdot(X(2), Y(id), k ? 'ink' : undefined) + L(X(0), Y(id), X(2), Y(id), 'ln2', 'stroke-dasharray:3 3') + t(X(0) - 6, Y(id) + 4, id.toFixed(3), { cls: k ? 'tm' : 'ta', fs: 11.5, a: 'end' }) + t(X(vt), Y(0) + 18, vt.toFixed(1), { cls: 'tm', fs: 11 });
    });
    s += L(X(2), Y(0), X(2), Y(0.2), 'ln2', 'stroke-dasharray:3 3') + t(X(2), Y(0) + 34, 'V<sub>GSQ</sub> = 2 V 固定', { cls: 'ta', fs: 12 }) + t(X(0.3), Y(0.17), '溫度升高 → V<sub>TN</sub> 降低', { cls: 'ta', fs: 12, a: 'start' });
    return s;
  });

  /* ═════════ 補充：Early 電壓（輸出特性有斜率） ═════════ */
  def('early', 280, () => {
    const x0 = 330, y0 = 230, sx = 30, VA = 8; let s = A(60, y0, 620, y0, 'ln') + A(x0, y0 + 4, x0, 30, 'ln') + t(616, y0 + 18, 'v<sub>DS</sub>', { cls: 'tm', a: 'end', fs: 12 }) + t(x0 - 6, 34, 'i<sub>D</sub>', { cls: 'tm', a: 'end', fs: 12 });
    [[30, 'ln'], [60, 'lna'], [95, 'ln']].forEach(([I, c]) => {
      const vs = I / 36, X = v => x0 + v * sx, Yi = v => y0 - I * (1 + v / VA) * 0.9;
      const pts = []; for (let k = 0; k <= 30; k++) { const v = k / 30 * vs; pts.push([X(v), y0 - I * (1 - (1 - v / vs) * (1 - v / vs)) * (1 + v / VA) * 0.9]); }
      for (let k = 1; k <= 20; k++) { const v = vs + k / 20 * (9 - vs); pts.push([X(v), Yi(v)]); }
      s += poly(pts, c, 'stroke-width:2.2') + L(x0 - VA * sx, y0, X(vs), Yi(vs), 'ln2', 'stroke-dasharray:4 4');
    });
    s += dot(x0 - VA * sx, y0) + t(x0 - VA * sx, y0 + 20, '−V<sub>A</sub> = −1/λ', { cls: 'ta', fs: 12 }) + t(x0 + 9 * sx, 40, 'slope = 1/r<sub>o</sub>', { cls: 'ta', fs: 12, a: 'end' }) + t(x0 + 9 * sx, 62, 'v<sub>GS</sub> = CONSTANT', { cls: 'tm', fs: 11.5, a: 'end' });
    return s;
  });

  /* ═════════ 12/16 板書 p9：閘極電容 C_x ═════════ */
  def('cgate', 250, () => {
    let s = nm(260, 120) + L(216, 134, 150, 134) + term(147, 134) + t(140, 138, 'v<sub>i</sub>', { cls: 'ta', a: 'end' }) + L(280, 66, 280, 40) + L(280, 174, 280, 200) + gnd(280, 200);
    s += L(236, 98, 236, 170, 'lna', 'stroke-width:2;stroke-dasharray:4 3') + t(226, 190, 'C<sub>x</sub>', { cls: 'ta', a: 'end' });
    s += t(470, 70, 'X<sub>C</sub> = 1/(jωC<sub>x</sub>)', { fs: 14 }) + t(470, 112, 'f 小 → X<sub>C</sub> → ∞ → 隔絕（開路）', { cls: 'ta', fs: 13 }) + t(470, 148, 'f 高 → X<sub>C</sub> 變小 → 會通', { cls: 'tm', fs: 13 }) + t(470, 190, '不是耦合電容；閘極本身的電容', { cls: 'tm', fs: 12 });
    return s;
  });

  /* ═════════ 12/16 板書 p7：NMOS 剖面 ═════════ */
  def('xsec', 230, () => {
    let s = R(140, 70, 360, 120, 'card', 'stroke:var(--s-ink);stroke-width:1.6') + t(450, 178, 'p-sub', { fs: 13 });
    s += R(160, 70, 80, 36, 'accw', 'stroke:var(--s-ink);stroke-width:1.4') + t(200, 94, 'n<sup>+</sup>') + R(400, 70, 80, 36, 'accw', 'stroke:var(--s-ink);stroke-width:1.4') + t(440, 94, 'n<sup>+</sup>');
    s += R(240, 70, 160, 14, 'accw', 'stroke:none;opacity:.6') + t(320, 100, 'n（反轉層）', { cls: 'ta', fs: 12 });
    s += R(250, 46, 140, 16, 'card', 'stroke:var(--s-ink);stroke-width:1.4') + L(320, 46, 320, 20) + t(332, 28, '+', { a: 'start' });
    s += A(320, 166, 320, 112, 'lna') + t(330, 150, 'e<sup>−</sup>', { cls: 'ta', a: 'start' }) + t(258, 150, '少數 e<sup>−</sup>', { cls: 'tm', fs: 12 });
    return s;
  });

  /* ── 名詞圖鑑 e41（CH4 PART 1） ── */
  if (window.__TPIC) {
    const c = (tt, en, plain, rel, name) => ({ t: tt, en, plain, rel, svg: F[name]() });
    window.__TPIC.add({
      m_gm: c('轉導 g<sub>m</sub>', 'transconductance', '輸入特性曲線（i<sub>D</sub>–v<sub>GS</sub>）在 Q 點的切線斜率：小訊號電壓 v<sub>gs</sub> 換成小訊號電流 i<sub>d</sub> 的比例。', 'i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub>', 'gmTan'),
      m_gmq: c('g<sub>m</sub> 跟 Q 有關', 'g<sub>m</sub> depends on Q', '曲線越往上越陡：V<sub>GSQ</sub>（或 I<sub>DQ</sub>）越大，切線越陡，g<sub>m</sub> 越大。', 'g<sub>m</sub> = 2√(K<sub>n</sub>I<sub>DQ</sub>)', 'gm2'),
      m_aceq: c('交流等效電路', 'ac equivalent circuit', '令直流為零：直流電壓源短路（V<sub>DD</sub> 那點變訊號接地）、只留交流訊號。', 'v<sub>o</sub> = −i<sub>d</sub>R<sub>D</sub>', 'f44'),
      m_ssm: c('小訊號模型', 'small-signal model', '把 MOSFET 換成：G 開路、D–S 之間一個受控電流源 g<sub>m</sub>v<sub>gs</sub>。', 'Fig 4.5(b)', 'f45'),
      m_ro: c('輸出電阻 r<sub>o</sub>', 'output resistance', '通道長度調變讓飽和區的線有一點斜率，斜率 = 1/r<sub>o</sub>，往左延長交在 −V<sub>A</sub>。', 'r<sub>o</sub> ≅ [λI<sub>DQ</sub>]<sup>−1</sup> = V<sub>A</sub>/I<sub>DQ</sub>', 'early'),
      m_f47: c('小訊號等效電路', 'small-signal equivalent circuit', '把小訊號模型（含 r<sub>o</sub>）放進 AC 等效電路：g<sub>m</sub>V<sub>gs</sub>、r<sub>o</sub>、R<sub>D</sub> 三個並聯。', 'A<sub>v</sub> = −g<sub>m</sub>(r<sub>o</sub> ∥ R<sub>D</sub>)', 'f47')
    }, { e41: ['m_gm', 'm_gmq', 'm_aceq', 'm_ssm', 'm_ro', 'm_f47'] }, { '轉導': 'm_gm', '交流等效電路': 'm_aceq', '訊號接地': 'm_aceq', '小訊號模型': 'm_ssm', '輸出電阻': 'm_ro', '通道長度調變': 'm_ro' });
  }
  K.F4C = { csCore, model, iD };
})();
