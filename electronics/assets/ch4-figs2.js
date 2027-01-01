/* ============================================================
   電子學 CH4 PART 2、PART 3 圖庫（12/23，原講義 CH4 PART3：投影片 4-24～4-114＋12/22、12/23 板書）—— 掛到 __K3.F
   PMOS 模型、放大器模型、分壓偏壓 CS（Fig 4.14／4.19）、小訊號等效電路（Fig 4.15）、R_i／R_o 測試源、
   戴維寧、負載效應、DC 負載線、CS 含 R_S、源極隨耦器 CD、共閘極 CG、緩衝器、多級串接 Fig 4.50
   需要：ch3-kit.js（__K3）、ch3-figs3.js、ch3-figs4.js（__K3.F4）、ch4-figs.js（__K3.F4C）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3; if (!K || !K.F4 || !K.F4C) return;
  const { L, A, P, R, F, H } = K;
  const { resV, resH, gnd, dot, term, vsrc, isrc, capH, capV, nm, box, t, axes, poly } = K.F4;
  const def = (n, h, fn) => { F[n] = fn; H[n] = h; };
  const r1 = v => Math.round(v * 10) / 10;
  const yT = 60, yB = 200;

  /* ── 小零件 ── */
  /* 受控電流源（直立）；up：箭頭朝上 */
  const dia = (x, y1, y2, lab, up, o) => {
    o = o || {}; const m = (y1 + y2) / 2;
    let s = L(x, y1, x, m - 17) + L(x, m + 17, x, y2) + P('M' + x + ' ' + (m - 17) + ' L' + (x + 15) + ' ' + m + ' L' + x + ' ' + (m + 17) + ' L' + (x - 15) + ' ' + m + ' Z', 'card', 'stroke:var(--s-ink);stroke-width:1.6') + (up ? A(x, m + 9, x, m - 9, 'ln') : A(x, m - 9, x, m + 9, 'ln'));
    if (lab) s += t(o.left ? x - 21 : x + 21, m + 5, lab, { a: o.left ? 'end' : 'start', cls: 'ta', fs: o.fs || 12.5 });
    return s;
  };
  /* 受控電流源（橫放）；left：箭頭朝左 */
  const diaH = (y, x1, x2, lab, left) => {
    const m = (x1 + x2) / 2;
    return L(x1, y, m - 17, y) + L(m + 17, y, x2, y) + P('M' + (m - 17) + ' ' + y + ' L' + m + ' ' + (y - 15) + ' L' + (m + 17) + ' ' + y + ' L' + m + ' ' + (y + 15) + ' Z', 'card', 'stroke:var(--s-ink);stroke-width:1.6') + (left ? A(m + 9, y, m - 9, y, 'ln') : A(m - 9, y, m + 9, y, 'ln')) + (lab ? t(m, y - 22, lab, { cls: 'ta', fs: 12.5 }) : '');
  };
  /* 受控電壓源（直立，菱形＋/−） */
  const diaV = (x, y1, y2, lab) => {
    const m = (y1 + y2) / 2;
    return L(x, y1, x, m - 17) + L(x, m + 17, x, y2) + P('M' + x + ' ' + (m - 17) + ' L' + (x + 15) + ' ' + m + ' L' + x + ' ' + (m + 17) + ' L' + (x - 15) + ' ' + m + ' Z', 'card', 'stroke:var(--s-ink);stroke-width:1.6') + t(x, m - 3, '+', { fs: 11 }) + t(x, m + 11, '−', { fs: 11 }) + (lab ? t(x + 21, m + 5, lab, { a: 'start', cls: 'ta', fs: 12.5 }) : '');
  };
  const shR = (x, lab, y1, y2, nd) => { y1 = y1 || yT; y2 = y2 || yB; return (nd ? '' : dot(x, y1) + dot(x, y2)) + resV(x, y1, y2) + t(x + 14, (y1 + y2) / 2 + 4, lab, { a: 'start', fs: 12.5 }); };
  const hR = (y, x1, x2, lab, ly) => resH(y, x1, x2) + t((x1 + x2) / 2, y - (ly || 14), lab, { fs: 12.5 });
  /* 端點 +/− 與標籤 */
  const pm = (x, y1, y2, lab, o) => {
    o = o || {}; const a = o.a || 'start', dx = a === 'start' ? 7 : -7;
    return t(x + dx, y1 + 22, o.flip ? '−' : '+', { a, fs: 13 }) + t(x + dx, y2 - 8, o.flip ? '+' : '−', { a, fs: 13 }) + (lab ? t(x + dx, (y1 + y2) / 2 + 5, lab, { a, cls: o.cls || 'ta', fs: 12.5 }) : '');
  };
  /* R_i／R_o 虛線＋箭頭 */
  const cut = (x, lab, dir, y) => {
    y = y || yT; const y0 = y - 32;
    return L(x, y0 - 8, x, y + 14, 'ln2', 'stroke-dasharray:4 3') + (dir === 'l' ? A(x - 4, y0, x - 32, y0, 'lna') + t(x - 36, y0 + 5, lab, { a: 'end', cls: 'ta', fs: 12.5 }) : A(x + 4, y0, x + 32, y0, 'lna') + t(x + 36, y0 + 5, lab, { a: 'start', cls: 'ta', fs: 12.5 }));
  };
  const xx = (x, y) => L(x - 7, y - 7, x + 7, y + 7, 'lna', 'stroke-width:2.4') + L(x - 7, y + 7, x + 7, y - 7, 'lna', 'stroke-width:2.4');
  const hint = (x, y, s, o) => t(x, y, s, Object.assign({ cls: 'tm', fs: 11.5 }, o || {}));

  /* ═════════ 4-24～4-27 NMOS／PMOS 小訊號模型比較（參考） ═════════ */
  const mini = (x0, pmos) => {
    const yt = 60, yb = 190, xs = x0 + 110, xr = x0 + 170, xD = x0 + 225; let s = '';
    s += term(x0, yt) + t(x0, yt - 12, 'G') + term(x0, yb) + L(x0, yb, xD, yb) + dot(xs, yb) + L(xs, yb, xs, yb + 12) + term(xs, yb + 15) + t(xs, yb + 34, 'S');
    s += pm(x0, yt, yb, pmos ? 'V<sub>sg</sub>' : 'V<sub>gs</sub>', { flip: pmos, a: 'start' });
    s += L(xs, yt, xD, yt) + term(xD, yt) + t(xD + 10, yt + 5, 'D', { a: 'start' }) + term(xD, yb);
    s += dia(xs, yt, yb, '', pmos) + t(xs - 20, (yt + yb) / 2 + 5, pmos ? 'g<sub>m</sub>V<sub>sg</sub>' : 'g<sub>m</sub>V<sub>gs</sub>', { a: 'end', cls: 'ta', fs: 12 });
    s += dot(xr, yt) + dot(xr, yb) + resV(xr, yt, yb) + t(xr + 12, (yt + yb) / 2 + 4, 'r<sub>o</sub>', { a: 'start', fs: 12 });
    s += pm(xD, yt, yb, pmos ? 'V<sub>sd</sub>' : 'V<sub>ds</sub>', { flip: pmos, cls: 'tm' });
    s += (pmos ? A(xD - 40, yt - 10, xD - 12, yt - 10, 'lna') : A(xD - 12, yt - 10, xD - 40, yt - 10, 'lna')) + t(xD - 26, yt - 16, 'I<sub>d</sub>', { cls: 'ta', fs: 12 });
    return s;
  };
  def('pmCmp', 270, () => mini(40, false) + mini(360, true) + hint(150, 256, 'Fig 4.6 NMOS', { cls: 'tm' }) + hint(470, 256, 'Fig 4.9 PMOS（電流、極性都反過來）', { cls: 'ta' }));

  /* ═════════ 4-30、4-31 電壓／電流放大器模型 ═════════ */
  const frame = (x, w, lab) => R(x, 34, w, 200, 'none', 'fill:none;stroke:var(--s-ink2,#888);stroke-width:1.1;stroke-dasharray:5 4;rx:8') + t(x + w / 2, 26, lab, { cls: 'tm', fs: 12 });
  def('vAmp', 300, () => {
    const yt = 70, yb = 200; let s = frame(20, 170, '來源') + frame(200, 300, '電壓放大器') + frame(510, 126, '負載');
    s += vsrc(50, yt, yb, 'V<sub>s</sub>') + L(50, yt, 70, yt) + hR(yt, 70, 150, 'R<sub>s</sub>') + L(150, yt, 260, yt) + L(50, yb, 600, yb);
    s += shR(260, 'R<sub>in</sub>') + pm(230, yt, yb, 'V<sub>in</sub>', { a: 'end', cls: 'tm' });
    s += L(260, yt, 260, yt) + diaV(350, yt, yb, 'A<sub>v</sub>V<sub>in</sub>') + hR(yt, 350, 440, 'R<sub>out</sub>') + L(350, yt, 350, yt);
    s += L(440, yt, 600, yt) + shR(548, 'R<sub>L</sub>') + term(600, yt) + term(600, yb) + pm(600, yt, yb, '', {}) + t(606, 140, 'V<sub>out</sub>', { a: 'start', cls: 'ta', fs: 11 });
    s += t(110, 262, '輸入阻抗越大越好', { fs: 12.5 }) + t(110, 284, 'R<sub>in</sub> ≫ R<sub>s</sub>', { cls: 'ta', fs: 13.5 }) + t(470, 262, '輸出阻抗越小越好', { fs: 12.5 }) + t(470, 284, 'R<sub>out</sub> ≪ R<sub>L</sub>', { cls: 'ta', fs: 13.5 });
    return s;
  });
  def('iAmp', 300, () => {
    const yt = 70, yb = 200; let s = frame(20, 170, '來源') + frame(200, 300, '電流放大器') + frame(510, 110, '負載');
    s += isrc(50, yt, yb) + t(30, 140, 'i<sub>s</sub>', { a: 'end', cls: 'ta', fs: 12.5 }) + L(50, yt, 260, yt) + L(50, yb, 600, yb) + shR(140, 'R<sub>S</sub>') + shR(260, 'R<sub>i</sub>') + A(210, yt - 14, 246, yt - 14, 'lna') + t(228, yt - 20, 'i<sub>in</sub>', { cls: 'ta', fs: 12 });
    s += L(360, yt, 570, yt) + dia(360, yt, yb, 'A<sub>i</sub>i<sub>in</sub>', true) + dot(360, yt) + dot(360, yb) + shR(450, 'R<sub>o</sub>') + shR(570, 'R<sub>L</sub>') + A(500, yt - 14, 540, yt - 14, 'lna') + t(520, yt - 20, 'i<sub>o</sub>', { cls: 'ta', fs: 12 });
    s += t(110, 262, '輸入阻抗越小越好', { fs: 12.5 }) + t(110, 284, 'R<sub>i</sub> ≪ R<sub>S</sub>', { cls: 'ta', fs: 13.5 }) + t(470, 262, '輸出阻抗越大越好', { fs: 12.5 }) + t(470, 284, 'R<sub>o</sub> ≫ R<sub>L</sub>', { cls: 'ta', fs: 13.5 });
    return s;
  });

  /* ═════════ 分壓偏壓電路：Fig 4.14、4.19、4.26（CD）、DC 等效 ═════════ */
  /* o: vdd, rd(null=D 直接接 V_DD), r1, r2, rsi(null=沒有), src(false=沒有 v_i), rs, vss, cs, out:'d'|'s', cap(輸出電容 label) */
  const csDiv = o => {
    o = Object.assign({ vdd: 'V<sub>DD</sub>', rd: 'R<sub>D</sub>', r1: 'R<sub>1</sub>', r2: 'R<sub>2</sub>', rsi: 'R<sub>Si</sub>', src: true, cc: 'C<sub>C1</sub>', out: 'd' }, o || {});
    const x = 400, y = 158, xd = x + 20, gy = y + 14, gx = x - 44, xr = 300, top = 40, bot = 292; let s = '';
    s += L(xr, top, xd, top) + L(360, top, 360, top - 16) + term(360, top - 19) + t(372, top - 14, o.vdd, { a: 'start', fs: 12.5 });
    s += resV(xr, top, gy - 4) + t(xr - 14, (top + gy) / 2 + 4, o.r1, { a: 'end', fs: 12.5 }) + dot(xr, gy) + L(xr, gy, gx, gy) + resV(xr, gy + 4, bot) + t(xr - 14, (gy + bot) / 2 + 8, o.r2, { a: 'end', fs: 12.5 }) + L(xr, gy, xr, gy + 4) + gnd(xr, bot);
    s += nm(x, y);
    if (o.rd) s += resV(xd, top, y - 64) + L(xd, y - 64, xd, y - 54) + t(xd + 14, (top + y - 64) / 2 + 4, o.rd, { a: 'start', fs: 12.5 });
    else s += L(xd, top, xd, y - 54);
    if (o.out === 'd') s += dot(xd, y - 58) + L(xd, y - 58, xd + 90, y - 58) + term(xd + 93, y - 58) + t(xd + 100, y - 54, o.vo || 'v<sub>O</sub>', { a: 'start', cls: 'ta' });
    const ys = y + 54;
    if (o.rs) {
      s += resV(xd, ys, bot - 6) + t(xd + 14, (ys + bot) / 2 + 2, o.rs, { a: 'start', fs: 12.5 });
      if (o.vss) s += term(xd, bot - 3) + t(xd + 12, bot + 14, o.vss, { a: 'start', fs: 12.5 }); else s += L(xd, bot - 6, xd, bot) + gnd(xd, bot);
      if (o.cs) s += dot(xd, ys + 6) + L(xd, ys + 6, xd + 70, ys + 6) + capV(xd + 70, ys + 6, bot) + gnd(xd + 70, bot) + t(xd + 86, (ys + bot) / 2 + 8, 'C<sub>S</sub>', { a: 'start', fs: 12.5, cls: 'ta' });
      if (o.out === 's') s += dot(xd, ys + 6) + L(xd, ys + 6, xd + 90, ys + 6) + term(xd + 93, ys + 6) + t(xd + 100, ys + 10, o.vo || 'v<sub>O</sub>', { a: 'start', cls: 'ta' });
    } else s += L(xd, ys, xd, bot) + gnd(xd, bot);
    if (o.src) {
      const xv = 80, xc = 250;
      s += vsrc(xv, gy, bot, 'v<sub>i</sub>') + gnd(xv, bot);
      if (o.rsi) s += L(xv, gy, 100, gy) + hR(gy, 100, 160, o.rsi) + L(160, gy, xc - 40, gy); else s += L(xv, gy, xc - 40, gy);
      s += capH(gy, xc - 40, xc) + t(xc - 20, gy - 20, o.cc, { fs: 12.5 }) + L(xc, gy, xr, gy);
    }
    return s;
  };
  def('f414', 320, () => csDiv() + hint(630, 16, 'Fig 4.14', { a: 'end' }));
  def('f414dc', 320, () => csDiv({ src: false }) + t(170, 120, 'DC：電容開路', { cls: 'ta', fs: 13 }) + t(170, 146, 'v<sub>i</sub>、R<sub>Si</sub> 被隔開', { cls: 'tm', fs: 12 }) + t(170, 190, '→ 求 Q 點', { fs: 13 }) + t(170, 214, 'g<sub>m</sub> = 2√(K<sub>n</sub>I<sub>DQ</sub>)', { cls: 'ta', fs: 12.5 }) + t(170, 238, 'r<sub>o</sub> = [λI<sub>DQ</sub>]<sup>−1</sup>', { cls: 'ta', fs: 12.5 }));
  def('ex43c', 320, () => csDiv({ vdd: 'V<sub>DD</sub> = 3.3 V', rd: 'R<sub>D</sub> = 10 k', r1: 'R<sub>1</sub> = 140 k', r2: 'R<sub>2</sub> = 60 k', rsi: 'R<sub>Si</sub> = 4 k' }) + hint(630, 16, 'Example 4.3（Fig 4.14）', { a: 'end' }));
  def('ex44c', 320, () => csDiv({ vdd: 'V<sub>DD</sub> = 12 V', rd: 'R<sub>D</sub>', rsi: null, cc: 'C<sub>C</sub>' }) + A(470, 50, 470, 82, 'lna') + t(476, 72, 'I<sub>D</sub> = 2 mA', { a: 'start', cls: 'ta', fs: 12 }) + hint(630, 16, 'Design Example 4.4（Fig 4.17）', { a: 'end' }));
  def('f419', 320, () => csDiv({ vdd: '+5 V', rd: 'R<sub>D</sub> = 7 kΩ', r1: 'R<sub>1</sub> = 165 kΩ', r2: 'R<sub>2</sub> = 35 kΩ', rsi: null, cc: 'C<sub>C</sub>', rs: 'R<sub>S</sub> = 0.5 kΩ', vss: '−5 V' }) + hint(630, 16, 'Fig 4.19（Exercise 4.5）', { a: 'end' }));
  def('csRs', 320, () => csDiv({ rsi: null, cc: 'C<sub>i</sub>', rs: 'R<sub>S</sub>' }) + t(150, 70, '無 C<sub>S</sub>', { cls: 'ta', fs: 14 }) + hint(150, 94, '考慮 λ = 0、亦無 R<sub>Si</sub>'));
  def('csRsCs', 320, () => csDiv({ rsi: null, cc: 'C<sub>i</sub>', rs: 'R<sub>S</sub>', cs: true }) + t(150, 70, '有 C<sub>S</sub>', { cls: 'ta', fs: 14 }) + hint(150, 94, 'C<sub>S</sub>：直流開路、交流短路'));
  def('f426', 320, () => csDiv({ rd: null, rs: 'R<sub>S</sub>', out: 's', cc: 'C<sub>C</sub>' }) + hint(630, 16, 'Fig 4.26 源極隨耦器（CD）', { a: 'end' }));
  def('ex47c', 320, () => csDiv({ vdd: 'V<sub>DD</sub> = 12 V', rd: null, r1: 'R<sub>1</sub> = 162 k', r2: 'R<sub>2</sub> = 463 k', rsi: 'R<sub>Si</sub> = 4 k', rs: 'R<sub>S</sub> = 0.75 k', out: 's', cc: 'C<sub>C</sub>' }) + hint(630, 16, 'Example 4.7（Fig 4.26）', { a: 'end' }));

  /* ═════════ 4-35、4-36 負載效應：V_i、R_Si、R_1∥R_2 ═════════ */
  const ldc = (rsi, rin, vgs) => {
    const yt = 70, yb = 200; let s = vsrc(90, yt, yb, 'V<sub>i</sub>') + L(90, yt, 130, yt) + hR(yt, 130, 230, 'R<sub>Si</sub>' + (rsi != null ? ' = ' + rsi : '')) + L(230, yt, 420, yt) + L(90, yb, 420, yb) + shR(320, 'R<sub>1</sub> ∥ R<sub>2</sub>' + (rin != null ? ' = ' + rin : '')) + term(420, yt) + term(420, yb) + pm(420, yt, yb, 'V<sub>gs</sub>', {}) + t(420, yt - 12, 'G');
    s += cut(270, 'R<sub>in</sub>', 'r', yt);
    s += t(90, yb + 34, 'V<sub>i</sub> = 10 V', { cls: 'tm', fs: 12 });
    if (vgs) s += t(540, 120, 'V<sub>gs</sub> =', { fs: 13 }) + t(540, 150, vgs, { cls: 'ta', fs: 15 });
    return s;
  };
  def('ldEff', 250, () => ldc() + t(540, 110, 'V<sub>gs</sub> = ', { fs: 13 }) + t(540, 140, '(R<sub>1</sub>∥R<sub>2</sub>) / [(R<sub>1</sub>∥R<sub>2</sub>) + R<sub>Si</sub>] · V<sub>i</sub>', { cls: 'ta', fs: 11.5 }) + t(540, 180, '分壓：R<sub>Si</sub> 吃掉一部分', { cls: 'tm', fs: 11.5 }));
  K.F4D = { ldc };

  /* ═════════ 4-37 阻抗銜接 ═════════ */
  def('intf', 290, () => {
    const yt = 70, yb = 190; let s = frame(30, 260, '前級放大電路') + frame(350, 260, '後級放大電路');
    s += vsrc(100, yt, yb, 'V<sub>oc</sub>') + L(100, yt, 110, yt) + hR(yt, 110, 230, 'R<sub>o1</sub>') + L(230, yt, 500, yt) + L(100, yb, 500, yb) + shR(500, 'R<sub>i2</sub>') + pm(470, yt, yb, 'V<sub>i2</sub>', { a: 'end' });
    s += L(320, yt - 10, 320, yb + 10, 'lna', 'stroke-dasharray:4 3') + t(320, 278, '銜接處會產生負載效應', { cls: 'ta', fs: 12 });
    s += t(320, 256, '要 V<sub>i2</sub> ≈ V<sub>oc</sub>：R<sub>i2</sub> ≫ R<sub>o1</sub>', { fs: 13 });
    return s;
  });

  /* ═════════ Fig 4.15 共源極小訊號等效電路（含 R_Si、R_1∥R_2、r_o、R_D） ═════════ */
  /* o: rsi(false=沒有)、src: 'v'|'short'|'vx'|false、ro(預設有)、out: 'o'|'vx'、gm0：g_m v_gs = 0 打叉、rl */
  const ss = o => {
    o = Object.assign({ rsi: true, src: 'v', ro: true, out: 'o', rin: true, rout: true }, o || {});
    const xv = 40, xg = 225, xs = 340, xr = 425, xd = 505, xo = 590; let s = '';
    /* 輸入側 */
    let xin = xv;
    if (o.src === 'v') s += vsrc(xv, yT, yB, o.vlab || 'V<sub>i</sub>');
    else if (o.src === 'short') s += L(xv, yT, xv, yB, 'lna', 'stroke-width:2.2') + t(xv + 6, (yT + yB) / 2 + 4, o.vlab || 'V<sub>i</sub> = 0', { a: 'start', cls: 'ta', fs: 11 });
    else if (o.src === 'vx') { xin = 100; s += vsrc(xin, yT, yB, 'v<sub>x</sub>') + A(xin + 14, yT - 14, xin + 50, yT - 14, 'lna') + t(xin + 32, yT - 20, 'i<sub>x</sub>', { cls: 'ta', fs: 12 }); }
    if (o.src !== 'vx' && o.rsi) s += L(xv, yT, 60, yT) + hR(yT, 60, 120, 'R<sub>Si</sub>') + L(120, yT, xg, yT);
    else s += L(xin, yT, xg, yT);
    s += L(xin, yB, xo, yB) + (o.r12 === false ? '' : shR(150, 'R<sub>1</sub> ∥ R<sub>2</sub>')) + term(xg, yT) + t(xg, yT - 12, 'G') + pm(xg, yT, yB, 'V<sub>gs</sub>', {});
    if (o.rin && o.src !== 'vx') s += cut(135, 'R<sub>i</sub>', 'r');
    /* 輸出側 */
    s += L(xs, yT, o.out === 'vx' ? 590 : xo, yT) + dia(xs, yT, yB, '', false) + t(xs - 20, (yT + yB) / 2 + 5, 'g<sub>m</sub>V<sub>gs</sub>', { a: 'end', cls: 'ta', fs: 12 }) + dot(xs, yB) + dot(xs, yT) + gnd(xs, yB) + t(xs - 14, yB + 16, 'S', { a: 'end' }) + t(xs + 8, yT - 12, 'D');
    if (o.gm0) s += xx(xs, (yT + yB) / 2 - 28) + xx(xs, (yT + yB) / 2 + 28) + t(xs + 20, (yT + yB) / 2 - 22, '= 0', { a: 'start', cls: 'ta', fs: 11 });
    if (o.ro) s += shR(xr, 'r<sub>o</sub>');
    s += shR(xd, 'R<sub>D</sub>');
    if (o.out === 'vx') s += vsrc(590, yT, yB, '') + t(612, (yT + yB) / 2 + 5, 'v<sub>x</sub>', { a: 'start', cls: 'ta', fs: 12.5 }) + A(586, yT - 14, 546, yT - 14, 'lna') + t(566, yT - 20, 'i<sub>x</sub>', { cls: 'ta', fs: 12 });
    else s += term(xo, yT) + term(xo, yB) + pm(xo, yT, yB, '', {}) + t(xo, yT - 12, 'V<sub>o</sub>', { cls: 'ta' }) + A(470, yT - 14, 440, yT - 14, 'ln') + t(455, yT - 20, 'I<sub>d</sub>', { fs: 11.5, cls: 'tm' });
    if (o.rout && o.out !== 'vx') s += cut(548, 'R<sub>o</sub>', 'l');
    return s;
  };
  def('f415', 250, () => ss() + hint(320, 244, 'Fig 4.15 小訊號等效電路（耦合電容當短路）'));
  def('f415b', 250, () => ss({ rsi: true }) + hint(320, 244, '12/23 板書：交流等效（A<sub>v</sub>、R<sub>o</sub>、R<sub>i</sub>）'));
  def('riTest', 250, () => ss({ src: 'vx', rout: false }) + hint(320, 244, '測試源法：在輸入端接 v<sub>x</sub>，量 i<sub>x</sub>'));
  def('roTest', 250, () => ss({ src: 'short', out: 'vx', gm0: true, rin: false }) + hint(320, 244, 'V<sub>i</sub> 短路 → V<sub>gs</sub> = 0 → 只剩 r<sub>o</sub> ∥ R<sub>D</sub>'));
  /* 12/22、12/23 板書用 */
  def('b22ss', 250, () => ss({ rsi: false, r12: false, rin: false }) + hint(320, 244, '12/22 板書：小訊號等效電路（V<sub>gs</sub> = v<sub>i</sub>）'));
  def('b22ri', 250, () => ss({ src: 'vx', r12: false, rout: false }) + t(170, 120, 'i<sub>x</sub> = 0', { cls: 'ta', fs: 13 }) + hint(320, 244, '(4) R<sub>i</sub>：閘極不吃電流 → i<sub>x</sub> = 0 → R<sub>i</sub> → ∞'));
  def('b22ro', 250, () => ss({ src: 'short', rsi: false, r12: false, out: 'vx', gm0: true, rin: false }) + hint(320, 244, '(5) R<sub>o</sub>：v<sub>i</sub> = 0 → V<sub>gs</sub> = 0 → 只剩 r<sub>o</sub> ∥ R<sub>D</sub>'));
  def('b23dc', 320, () => csDiv({ src: false }) + hint(630, 16, '直流等效電路（電容開路）', { a: 'end' }));
  def('b23rsdc', 320, () => csDiv({ src: false, rs: 'R<sub>S</sub>' }) + hint(630, 16, '直流等效電路（C<sub>S</sub>、C<sub>i</sub> 開路，R<sub>S</sub> 還在）', { a: 'end' }));
  def('roSimp', 200, () => {
    const yt = 50, yb = 150; return L(200, yt, 470, yt) + L(200, yb, 470, yb) + shR(260, 'r<sub>o</sub>', yt, yb) + shR(360, 'R<sub>D</sub>', yt, yb) + vsrc(470, yt, yb, '') + t(492, 105, 'v<sub>x</sub>', { a: 'start', cls: 'ta' }) + A(466, yt - 14, 420, yt - 14, 'lna') + t(444, yt - 20, 'i<sub>x</sub>', { cls: 'ta', fs: 12 }) + gnd(330, yb) + t(320, 186, 'R<sub>o</sub> = v<sub>x</sub>/i<sub>x</sub> = r<sub>o</sub> ∥ R<sub>D</sub>', { cls: 'ta', fs: 13.5 });
  });
  /* 戴維寧：V_oc（開路）、I_sc（短路） */
  def('thev', 260, () => {
    let s = '<g transform="translate(0,-6) scale(0.62)">' + ss({ rin: false, rout: false }) + '</g>' + t(400, 66, 'V<sub>oc</sub> = −g<sub>m</sub>V<sub>gs</sub>(r<sub>o</sub> ∥ R<sub>D</sub>)', { a: 'start', cls: 'ta', fs: 12.5 }) + t(400, 88, '輸出開路', { a: 'start', cls: 'tm', fs: 11.5 });
    s += '<g transform="translate(0,124) scale(0.62)">' + ss({ rin: false, rout: false }) + L(590, yT, 590, yB, 'lna', 'stroke-width:3') + '</g>' + t(400, 196, 'I<sub>sc</sub> = −g<sub>m</sub>V<sub>gs</sub>', { a: 'start', cls: 'ta', fs: 12.5 }) + t(400, 218, '輸出短路：r<sub>o</sub>、R<sub>D</sub> 被短掉', { a: 'start', cls: 'tm', fs: 11.5 });
    return s + t(400, 250, 'R<sub>o</sub> = V<sub>oc</sub>/I<sub>sc</sub> = r<sub>o</sub> ∥ R<sub>D</sub>', { a: 'start', fs: 13 });
  });
  def('thevBox', 230, () => {
    let s = box(40, 60, 200, 110, '放大器（來源歸零）', 'card', 12.5) + L(240, 80, 300, 80) + L(240, 150, 300, 150) + term(300, 80) + term(300, 150) + t(300, 66, 'A') + t(300, 176, 'B');
    s += A(350, 115, 400, 115, 'lna') + vsrc(460, 100, 160, 'V<sub>th</sub>') + L(460, 100, 460, 80) + hR(80, 460, 540, 'R<sub>th</sub>') + L(540, 80, 580, 80) + L(460, 160, 580, 160) + term(580, 80) + term(580, 160) + t(592, 84, 'A', { a: 'start' }) + t(592, 164, 'B', { a: 'start' });
    return s + t(320, 212, 'R<sub>o</sub> = R<sub>th</sub> = R<sub>out</sub>', { cls: 'ta', fs: 14 });
  });

  /* ═════════ DC 負載線（Fig 4.16 一般、Fig 4.18 Design Ex 4.4 數字） ═════════ */
  const llFig = o => {
    o = o || {}; const VDD = 12, RD = 2.5, Kn = 1, VT = 1, Imax = VDD / RD;
    const G = axes(110, 26, 470, 220, 13, 5.2, 'v<sub>DS</sub>', 'i<sub>D</sub>'), { X, Y } = G; let s = G.s;
    s += L(X(0), Y(Imax), X(VDD), Y(0), 'lna', 'stroke-width:2.6') + t(X(0) - 6, Y(Imax) - 3, 'I<sub>D</sub>(max)', { a: 'end', cls: 'ta', fs: 11 }) + t(X(0) - 6, Y(Imax) + 11, o.num ? '= 4.8 mA' : '= V<sub>DD</sub>/R<sub>D</sub>', { a: 'end', cls: 'ta', fs: 10.5 });
    const pts = []; for (let k = 0; k <= 50; k++) { const v = k / 50 * 2.25; pts.push([X(v), Y(Kn * v * v)]); }
    s += poly(pts, 'ln', 'stroke-width:2;stroke-dasharray:6 4') + t(X(2.25) + 6, Y(5.06) + 12, 'V<sub>DS</sub>(sat) = V<sub>GS</sub> − V<sub>TN</sub>', { a: 'start', cls: 'tm', fs: 11.5 });
    /* 轉換點：K_n V^2 = (12 − V)/2.5 → V = 2, I = 4 */
    const vt = 2, it = 4, vq = 7, iq = 2;
    s += K.F3.qdot(X(vt), Y(it), 'ink') + t(X(vt) + 10, Y(it) + 18, 'Transition point', { a: 'start', cls: 'tm', fs: 11.5 });
    s += K.F3.qdot(X(vq), Y(iq)) + t(X(vq) + 8, Y(iq) - 10, 'Q-point', { a: 'start', cls: 'ta', fs: 12 });
    s += L(X(0), Y(iq), X(vq), Y(iq), 'ln2', 'stroke-dasharray:3 3') + L(X(vq), Y(iq), X(vq), Y(0), 'ln2', 'stroke-dasharray:3 3') + L(X(vt), Y(it), X(vt), Y(0), 'ln2', 'stroke-dasharray:3 3');
    s += t(X(0) - 6, Y(iq) + 4, o.num ? '2 mA' : 'I<sub>DQ</sub>', { a: 'end', cls: 'ta', fs: 11.5 }) + t(X(vt), Y(0) + 18, o.num ? 'V<sub>DSt</sub> = 2' : 'V<sub>DS(t)</sub>', { cls: 'tm', fs: 11 }) + t(X(vq), Y(0) + 18, o.num ? 'V<sub>DSQ</sub> = 7' : 'V<sub>DSQ</sub>', { cls: 'ta', fs: 11 }) + t(X(VDD), Y(0) + 18, o.num ? 'V<sub>DD</sub> = 12' : 'V<sub>DD</sub>', { cls: 'tm', fs: 11 });
    if (o.num) s += t(X(0) - 6, Y(it) + 4, '4 mA', { a: 'end', cls: 'tm', fs: 11.5 }) + L(X(vt), Y(0) + 30, X(VDD), Y(0) + 30, 'ln2') + t((X(vt) + X(VDD)) / 2, Y(0) + 44, 'Sat. Region：Q 在中間', { cls: 'ta', fs: 11.5 });
    else s += t(X(8.4), Y(0.45), 'dc load line, slope = −1/R<sub>D</sub>', { a: 'start', cls: 'ta', fs: 11.5 });
    return s;
  };
  def('ll416', 290, () => llFig());
  def('ll418', 300, () => llFig({ num: true }));

  /* ═════════ 4-60～4-62 WHY DC BIAS：有／無直流偏壓 ═════════ */
  def('whyBias', 280, () => {
    const G = axes(70, 26, 230, 200, 3.2, 4.4, 'v<sub>GS</sub>', 'i<sub>D</sub>'), { X, Y } = G, iD = v => v > 1 ? (v - 1) * (v - 1) : 0; let s = G.s;
    const pts = []; for (let k = 0; k <= 80; k++) { const v = k / 80 * 3.1; pts.push([X(v), Y(iD(v))]); } s += poly(pts, 'lna', 'stroke-width:2.4');
    const vq = 2.2; s += K.F3.qdot(X(vq), Y(iD(vq))) + t(X(vq) - 6, Y(iD(vq)) - 8, 'Q', { a: 'end', cls: 'ta' });
    let w = ''; for (let k = 0; k <= 40; k++) { const u = k / 40; w += (k ? ' L' : 'M') + r1(X(vq + 0.15 * Math.sin(u * 2 * Math.PI))) + ' ' + r1(Y(0) + 20 + u * 44); }
    s += P(w, 'ln', 'fill:none;stroke-width:1.8') + t(X(vq) + 26, Y(0) + 52, '小 v<sub>gs</sub>', { a: 'start', cls: 'tm', fs: 11.5 }) + t(185, 22, '有偏壓＋小訊號 → 近似直線', { cls: 'ta', fs: 12 });
    /* 右：沒有偏壓（Q 在 0）→ 截掉 */
    const G2 = axes(380, 26, 230, 200, 3.2, 4.4, 'v<sub>GS</sub>', 'i<sub>D</sub>'), X2 = G2.X, Y2 = G2.Y; s += G2.s;
    const p2 = []; for (let k = 0; k <= 80; k++) { const v = k / 80 * 3.1; p2.push([X2(v), Y2(iD(v))]); } s += poly(p2, 'lna', 'stroke-width:2.4');
    let w2 = '', w3 = ''; for (let k = 0; k <= 40; k++) { const u = k / 40, v = 0.8 * Math.sin(u * 2 * Math.PI); w2 += (k ? ' L' : 'M') + r1(X2(Math.max(0, v))) + ' ' + r1(Y2(0) + 20 + u * 44); w3 += (k ? ' L' : 'M') + r1(X2(0) - 90 + u * 70) + ' ' + r1(Y2(iD(Math.max(0, v)) * 4 + 0.1)); }
    s += P(w2, 'ln', 'fill:none;stroke-width:1.8') + t(X2(0) + 36, Y2(0) + 52, 'v<sub>gs</sub>（沒有 V<sub>GSQ</sub>）', { a: 'start', cls: 'tm', fs: 11.5 }) + t(495, 22, '沒有偏壓 → 只剩半邊、還變形', { cls: 'ta', fs: 12 });
    s += t(X2(1), Y2(0) + 16, 'V<sub>TN</sub>', { cls: 'tm', fs: 11 });
    return s;
  });

  /* ═════════ 12/23 板書：CS 含 R_S 的小訊號等效電路 ═════════ */
  /* o: src 'v'|'vx'|'short'、out 'o'|'vx'、cs(S 接地：R_S 被短路) */
  const ssRs = o => {
    o = Object.assign({ src: 'v', out: 'o' }, o || {});
    const xv = 60, xg = 230, xs = 330, ysN = 230, xd = 470, xo = 580, yT2 = 60, yB2 = 300; let s = '';
    if (o.src === 'v') s += vsrc(xv, yT2, yB2, 'V<sub>i</sub>');
    else if (o.src === 'vx') s += vsrc(xv, yT2, yB2, 'v<sub>x</sub>') + A(xv + 14, yT2 - 14, xv + 50, yT2 - 14, 'lna') + t(xv + 32, yT2 - 20, 'i<sub>x</sub>', { cls: 'ta', fs: 12 });
    else s += L(xv, yT2, xv, yB2, 'lna', 'stroke-width:2.2') + t(xv + 10, (yT2 + yB2) / 2, 'V<sub>i</sub> = 0', { a: 'start', cls: 'ta', fs: 11.5 });
    s += L(xv, yT2, xg, yT2) + L(xv, yB2, xo, yB2) + shR(150, 'R<sub>1</sub> ∥ R<sub>2</sub>', yT2, yB2) + term(xg, yT2) + t(xg, yT2 - 12, 'G');
    /* G 到 S 之間的 V_gs（G 端 +、S 端 −） */
    s += t(xg + 8, yT2 + 26, '+', { a: 'start' }) + t(xg + 12, (yT2 + ysN) / 2 + 4, 'V<sub>gs</sub>', { a: 'start', cls: 'ta', fs: 12.5 }) + t(xg + 8, ysN - 6, '−', { a: 'start' }) + term(xg, ysN) + L(xg, ysN, xs, ysN);
    s += L(xs, yT2, o.out === 'vx' ? xo : xo, yT2) + dot(xs, yT2) + dia(xs, yT2, ysN, '', false) + t(xs + 20, (yT2 + ysN) / 2 + 5, 'g<sub>m</sub>V<sub>gs</sub>', { a: 'start', cls: 'ta', fs: 12 }) + dot(xs, ysN) + t(xs + 10, ysN + 16, 'S', { a: 'start' }) + t(xs + 10, yT2 - 12, 'D', { a: 'start' });
    if (o.cs) s += L(xs, ysN, xs, yB2, 'lna', 'stroke-width:2.6') + t(xs + 12, (ysN + yB2) / 2 + 4, 'C<sub>S</sub> 短路：S 接地', { a: 'start', cls: 'ta', fs: 11.5 });
    else s += resV(xs, ysN, yB2) + t(xs + 14, (ysN + yB2) / 2 + 4, 'R<sub>S</sub>', { a: 'start', fs: 12.5 });
    s += dot(xs, yB2) + gnd(xs, yB2) + shR(xd, 'R<sub>D</sub>', yT2, yB2);
    if (o.out === 'vx') s += vsrc(xo, yT2, yB2, '') + t(xo + 22, (yT2 + yB2) / 2 + 5, 'v<sub>x</sub>', { a: 'start', cls: 'ta', fs: 12.5 }) + A(xo - 4, yT2 - 14, xo - 44, yT2 - 14, 'lna') + t(xo - 24, yT2 - 20, 'i<sub>x</sub>', { cls: 'ta', fs: 12 }) + t(xd - 30, yT2 - 20, 'KCL', { cls: 'ta', fs: 11.5 });
    else s += term(xo, yT2) + term(xo, yB2) + pm(xo, yT2, yB2, '', {}) + t(xo, yT2 - 12, 'V<sub>o</sub>', { cls: 'ta' }) + A(420, yT2 - 14, 380, yT2 - 14, 'ln') + t(400, yT2 - 20, 'i<sub>d</sub>', { fs: 11.5, cls: 'tm' });
    return s;
  };
  def('ssRs', 345, () => ssRs() + hint(320, 340, '12/23 板書：CS 含 R<sub>S</sub>（無 C<sub>S</sub>）交流等效電路'));
  def('ssRsRi', 345, () => ssRs({ src: 'vx' }) + hint(320, 340, '求 R<sub>i</sub>：輸入端接 v<sub>x</sub>'));
  def('ssRsRo', 345, () => ssRs({ src: 'short', out: 'vx' }) + hint(320, 340, '求 R<sub>o</sub>：V<sub>i</sub> 歸零、輸出端接 v<sub>x</sub>'));
  def('ssRsCs', 345, () => ssRs({ cs: true }) + hint(320, 340, '有 C<sub>S</sub>：S 交流接地 → 回到基本 CS'));

  /* ═════════ 12/22 板書：Fig 4.1 加輸出耦合電容 C_o ═════════ */
  def('c1222', 300, () => {
    const x = 330, y = 150, xd = x + 20, top = 40; let s = '';
    s += t(xd, top - 10, 'V<sub>DD</sub> = 5 V') + term(xd, top) + resV(xd, top + 4, y - 64) + L(xd, top, xd, top + 4) + L(xd, y - 64, xd, y - 54) + t(xd + 14, (top + y - 64) / 2 + 4, 'R<sub>D</sub> = 2.5 k', { a: 'start', fs: 12.5 });
    s += nm(x, y) + dot(xd, y - 58) + L(xd, y - 58, 430, y - 58) + capH(y - 58, 430, 490) + t(460, y - 80, 'C<sub>o</sub>', { cls: 'ta' }) + L(490, y - 58, 530, y - 58) + term(533, y - 58) + t(540, y - 54, 'v<sub>O</sub>', { a: 'start', cls: 'ta' });
    s += t(xd + 30, y - 26, '+', { a: 'start' }) + t(xd + 30, y + 30, '−', { a: 'start' }) + t(xd + 42, y + 4, 'V<sub>DSQ</sub>', { a: 'start', cls: 'tm', fs: 12 });
    s += L(xd, y + 54, xd, y + 120) + gnd(xd, y + 120);
    const xg = 180; s += L(x - 44, y + 14, xg, y + 14) + vsrc(xg, y + 14, y + 74, 'v<sub>i</sub>') + L(xg, y + 74, xg, y + 86) + vsrc(xg, y + 86, y + 120, '') + gnd(xg, y + 120) + t(xg - 24, y + 108, 'V<sub>GSQ</sub> = 2.12 V', { a: 'end', cls: 'ta', fs: 12 });
    s += t(560, 200, 'V<sub>TN</sub> = 1 V', { a: 'end', fs: 12.5 }) + t(560, 222, 'K<sub>n</sub> = 0.8 mA/V<sup>2</sup>', { a: 'end', fs: 12.5 }) + t(560, 244, 'λ = 0.02 V<sup>−1</sup>', { a: 'end', fs: 12.5 }) + t(560, 270, 'v<sub>i</sub> = 0.1 mV · sin ωt', { a: 'end', cls: 'ta', fs: 12.5 });
    return s;
  });
  /* 12/22 板書 (6)(7)：v_O 波形（交流振幅畫大一點） */
  const voWave = (x0, y0, w, dc, lab0, labA, note) => {
    let s = A(x0, y0 + 90, x0, y0 - 6, 'ln') + A(x0 - 4, y0 + 90, x0 + w, y0 + 90, 'ln') + t(x0 + w - 4, y0 + 106, 't', { cls: 'tm', fs: 12, a: 'end' }) + t(x0 - 6, y0 + 4, 'v<sub>O</sub>', { cls: 'tm', fs: 12, a: 'end' });
    const yc = dc ? y0 + 30 : y0 + 90 - 40; let d = '';
    for (let k = 0; k <= 80; k++) { const u = k / 80; d += (k ? ' L' : 'M') + r1(x0 + u * (w - 20)) + ' ' + r1(yc + 22 * Math.sin(u * 4 * Math.PI)); }   /* 反相：−sin（SVG y 往下） */
    s += P(d, 'lna', 'fill:none;stroke-width:2.4') + L(x0, yc, x0 + w - 20, yc, 'ln2', 'stroke-dasharray:4 3') + t(x0 - 6, yc + 4, lab0, { a: 'end', cls: 'ta', fs: 11.5 }) + t(x0 + 70, yc - 30, labA, { a: 'start', cls: 'tm', fs: 11 });
    if (note) s += t(x0 + w / 2, y0 + 126, note, { cls: 'ta', fs: 12 });
    return s;
  };
  def('vo1222', 260, () => voWave(80, 40, 220, true, '2.5 V', '振幅 0.426 mV', '(6) 無 C<sub>o</sub>：DC + AC') + voWave(390, 40, 220, false, '0', '振幅 0.426 mV', '(7) 有 C<sub>o</sub>：直流不拉出') + hint(320, 244, '振幅畫大了；起頭往下＝反相（A<sub>v</sub> &lt; 0）'));

  /* ═════════ CD 源極隨耦器小訊號（Fig 4.27 改畫：D 接地） ═════════ */
  /* o: src 'v'|'vx'|'short'、out 'o'|'vx' */
  const ssCD = o => {
    o = Object.assign({ src: 'v', out: 'o' }, o || {});
    const xv = 50, xg = 230, xs = 360, xr = 440, xr2 = 510, xo = 590; let s = '';
    if (o.src === 'v') s += vsrc(xv, yT, yB, 'V<sub>i</sub>') + L(xv, yT, 80, yT) + hR(yT, 80, 140, 'R<sub>Si</sub>') + L(140, yT, xg, yT);
    else if (o.src === 'vx') s += vsrc(xv + 50, yT, yB, 'v<sub>x</sub>') + L(xv + 50, yT, xg, yT) + A(xv + 64, yT - 14, xv + 100, yT - 14, 'lna') + t(xv + 82, yT - 20, 'i<sub>x</sub>', { cls: 'ta', fs: 12 });
    else s += L(xv, yT, xv, yB, 'lna', 'stroke-width:2.2') + t(xv - 6, (yT + yB) / 2 + 4, 'V<sub>i</sub> = 0', { a: 'end', cls: 'ta', fs: 11.5 }) + L(xv, yT, 80, yT) + hR(yT, 80, 140, 'R<sub>Si</sub>') + L(140, yT, xg, yT);
    s += L(o.src === 'vx' ? xv + 50 : xv, yB, xo, yB) + shR(180, 'R<sub>1</sub> ∥ R<sub>2</sub>') + dot(xg, yT) + t(xg, yT - 26, 'G', { cls: 'ta' });
    /* G──V_gs──S（橫的） */
    s += term(xg + 10, yT) + term(xs - 10, yT) + t(xg + 22, yT + 22, '+', { a: 'start' }) + t((xg + xs) / 2, yT + 22, 'V<sub>gs</sub>', { cls: 'ta', fs: 12.5 }) + t(xs - 22, yT + 22, '−', { a: 'end' }) + t(xs, yT - 26, 'S', { cls: 'ta' });
    s += L(xs - 10, yT, xo, yT) + dot(xs, yT) + dia(xs, yT, yB, '', true) + t(xs - 20, (yT + yB) / 2 + 5, 'g<sub>m</sub>V<sub>gs</sub>', { a: 'end', cls: 'ta', fs: 12 }) + dot(xs, yB) + gnd(xs, yB) + t(xs - 14, yB + 16, 'D', { a: 'end', cls: 'ta' });
    s += shR(xr, 'R<sub>S</sub>') + shR(xr2, 'r<sub>o</sub>');
    if (o.out === 'vx') s += vsrc(xo, yT, yB, '') + t(xo + 22, (yT + yB) / 2 + 5, 'v<sub>x</sub>', { a: 'start', cls: 'ta' }) + A(xo - 4, yT - 14, xo - 40, yT - 14, 'lna') + t(xo - 22, yT - 20, 'i<sub>x</sub>', { cls: 'ta', fs: 12 });
    else s += term(xo, yT) + term(xo, yB) + pm(xo, yT, yB, '', {}) + t(xo, yT - 12, 'V<sub>o</sub>', { cls: 'ta' }) + (o.src === 'v' ? cut(150, 'R<sub>i</sub>', 'r') : '');
    return s;
  };
  def('ssCD', 250, () => ssCD() + hint(320, 244, '源極隨耦器：D 接地（訊號接地）、輸出從 S 拿'));
  def('cdRi', 250, () => ssCD({ src: 'vx' }) + hint(320, 244, '求 R<sub>i</sub>：v<sub>x</sub> 只看到 R<sub>1</sub> ∥ R<sub>2</sub>（閘極不吃電流）'));
  def('cdRo', 250, () => ssCD({ src: 'short', out: 'vx' }) + hint(320, 244, 'V<sub>i</sub> = 0 → V<sub>gs</sub> = 0 − V<sub>x</sub> = −V<sub>x</sub>'));
  def('cdRoEq', 200, () => {
    const yt = 50, yb = 150; return L(120, yt, 520, yt) + L(120, yb, 520, yb) + shR(160, '', yt, yb) + t(176, 98, '<tspan>1/g</tspan><tspan font-size="70%" dy="3">m</tspan>', { a: 'start', cls: 'ta', fs: 13 }) + shR(280, 'R<sub>S</sub>', yt, yb) + shR(380, 'r<sub>o</sub>', yt, yb) + vsrc(520, yt, yb, '') + t(542, 105, 'V<sub>x</sub>', { a: 'start', cls: 'ta' }) + A(516, yt - 14, 470, yt - 14, 'lna') + t(494, yt - 20, 'I<sub>x</sub>', { cls: 'ta', fs: 12 }) + gnd(330, yb) + t(320, 188, '受控源 g<sub>m</sub>V<sub>x</sub> 跟自己兩端電壓成正比 → 等於電阻 1/g<sub>m</sub>', { cls: 'tm', fs: 12 });
  });

  /* ═════════ CG 共閘極 Fig 4.32／4.33／4.34 ═════════ */
  def('f432', 300, () => {
    const y = 90, x = 330; let s = '';
    s += vsrc(50, y, 250, 'v<sub>i</sub>') + gnd(50, 250) + L(50, y, 70, y) + hR(y, 70, 130, 'R<sub>Si</sub>') + L(130, y, 160, y) + capH(y, 160, 210) + t(185, y - 20, 'C<sub>C1</sub>', { fs: 12.5 }) + L(210, y, 290, y) + dot(250, y);
    s += isrc(250, y, 200) + t(232, 150, 'I<sub>Q</sub>', { a: 'end', cls: 'ta' }) + term(250, 203) + t(250, 222, 'V<sup>−</sup>', { fs: 12.5 });
    /* 橫放 NMOS：S 在左、D 在右、G 在下 */
    s += L(290, y, 310, y) + L(310, y, 310, y + 18) + L(310, y + 18, 380, y + 18, 'ln', 'stroke-width:3') + L(380, y + 18, 380, y) + L(310, y + 30, 380, y + 30, 'ln', 'stroke-width:2.4') + L(345, y + 30, 345, y + 70) + A(330, y + 18, 318, y + 18, 'ln');
    s += t(300, y - 12, 'S') + t(392, y - 12, 'D');
    s += dot(345, y + 70) + L(300, y + 70, 390, y + 70) + resV(300, y + 70, 250) + gnd(300, 250) + t(286, 200, 'R<sub>G</sub>', { a: 'end', fs: 12.5 }) + capV(390, y + 70, 250) + gnd(390, 250) + t(406, 200, 'C<sub>G</sub>', { a: 'start', fs: 12.5 }) + t(346, y + 62, 'G', { a: 'start' });
    s += L(380, y, 470, y) + dot(450, y) + resV(450, y, 230) + term(450, 233) + t(450, 252, 'V<sup>+</sup>', { fs: 12.5 }) + t(464, 170, 'R<sub>D</sub>', { a: 'start', fs: 12.5 }) + capH(y, 470, 520) + t(495, y - 20, 'C<sub>C2</sub>', { fs: 12.5 }) + L(520, y, 600, y) + dot(560, y) + resV(560, y, 230) + gnd(560, 230) + t(574, 170, 'R<sub>L</sub>', { a: 'start', fs: 12.5 }) + term(603, y) + t(610, y + 4, 'v<sub>o</sub>', { a: 'start', cls: 'ta' });
    return s + hint(320, 290, 'Fig 4.32 共閘極（G 交流接地；輸入從 S 進、輸出從 D 出）');
  });
  const ssCG = o => {
    o = Object.assign({ src: 'v', out: 'o' }, o || {});
    const xs = 220, xd = 400, xr = 470, xl = 550, xo = 610, yG = 180; let s = '';
    if (o.src === 'v') s += vsrc(50, yT, yB, 'V<sub>i</sub>') + L(50, yT, 80, yT) + hR(yT, 80, 150, 'R<sub>Si</sub>') + L(150, yT, xs, yT) + A(170, yT + 14, 200, yT + 14, 'lna') + t(185, yT + 30, 'I<sub>i</sub>', { cls: 'ta', fs: 12 }) + L(50, yB, xo, yB);
    else if (o.src === 'norton') s += isrc(60, yT, yB) + t(40, 135, 'I<sub>i</sub>', { a: 'end', cls: 'ta' }) + L(60, yT, xs, yT) + shR(140, 'R<sub>Si</sub>') + L(60, yB, xo, yB);
    else if (o.src === 'vx') s += vsrc(120, yT, yB, 'V<sub>x</sub>') + L(120, yT, xs, yT) + A(134, yT - 14, 170, yT - 14, 'lna') + t(152, yT - 20, 'i<sub>x</sub>', { cls: 'ta', fs: 12 }) + L(120, yB, xo, yB);
    else s += L(50, yT, 50, yB, 'lna', 'stroke-width:2.2') + t(56, (yT + yB) / 2 + 4, 'V<sub>i</sub> = 0', { a: 'start', cls: 'ta', fs: 11.5 }) + L(50, yT, 80, yT) + hR(yT, 80, 150, 'R<sub>Si</sub>') + L(150, yT, xs, yT) + L(50, yB, xo, yB);
    s += term(xs, yT) + t(xs - 8, yT - 10, 'S', { a: 'end', cls: 'ta' }) + t(xs + 8, yT + 24, '−', { a: 'start' }) + t(xs + 10, (yT + yG) / 2 + 6, 'V<sub>gs</sub>', { a: 'start', cls: 'ta', fs: 12.5 }) + t(xs + 8, yG - 8, '+', { a: 'start' }) + term(xs, yG) + L(xs, yG, xs, yB) + t(xs - 10, yG + 4, 'G', { a: 'end' }) + dot(xs, yB);
    s += diaH(yT, xs, xd, 'g<sub>m</sub>V<sub>gs</sub>', true) + dot(xd, yT) + t(xd + 8, yT - 10, 'D', { a: 'start', cls: 'ta' }) + L(xd, yT, xo, yT) + shR(xr, 'R<sub>D</sub>');
    if (o.rl !== false) s += shR(xl, 'R<sub>L</sub>') + A(xl - 14, 108, xl - 14, 142, 'lna') + t(xl - 18, 128, 'I<sub>o</sub>', { a: 'end', cls: 'ta', fs: 12 });
    if (o.out === 'vx') s += vsrc(xo, yT, yB, '') + t(xo - 22, 135, 'V<sub>x</sub>', { a: 'end', cls: 'ta' });
    else s += term(xo, yT) + term(xo, yB) + t(xo, yT - 12, 'V<sub>o</sub>', { cls: 'ta' });
    if (o.cut !== false && o.src === 'v') s += cut(196, 'R<sub>i</sub>', 'r', yT - 2) + cut(430, 'R<sub>o</sub>', 'l', yT - 2);
    return s;
  };
  def('f433', 250, () => ssCG() + hint(320, 244, 'Fig 4.33 共閘極小訊號等效電路（λ = 0，不考慮 r<sub>o</sub>）'));
  def('f434', 250, () => ssCG({ src: 'norton' }) + hint(320, 244, 'Fig 4.34 戴維寧–諾頓轉換：輸入改成電流 I<sub>i</sub> ∥ R<sub>Si</sub>'));
  def('cgRi', 250, () => ssCG({ src: 'vx', rl: true }) + hint(320, 244, '求 R<sub>i</sub>：拿掉 V<sub>i</sub>、R<sub>Si</sub>，在 S 接 V<sub>x</sub>'));
  def('cgRo', 250, () => ssCG({ src: 'short', out: 'vx', rl: false }) + xx(310, yT) + hint(320, 244, 'V<sub>i</sub> 短路 → V<sub>gs</sub> = 0 → 受控源開路 → R<sub>o</sub> = R<sub>D</sub>'));

  /* ═════════ 緩衝器（4-82、4-91、4-92、4-97） ═════════ */
  const blk = (x, w, top, sub, cls) => R(x, 92, w, 100, cls || 'card', 'stroke:var(--s-ink);stroke-width:1.3;rx:10') + t(x + w / 2, 128, top, { fs: 13 }) + t(x + w / 2, 156, sub[0], { cls: 'ta', fs: 12 }) + (sub[1] ? t(x + w / 2, 178, sub[1], { cls: 'tm', fs: 11.5 }) : '');
  def('vBuf', 250, () => {
    let s = blk(20, 170, '上一級 CS', ['R<sub>out</sub> 大']) + blk(235, 170, 'CD 電壓緩衝', ['R<sub>in</sub> 大大', 'R<sub>out</sub> 小小　A<sub>v</sub> ≈ 1'], 'accw') + blk(450, 170, '下一級', ['R<sub>in</sub> 小']);
    s += A(192, 142, 232, 142, 'lna') + A(407, 142, 447, 142, 'lna');
    return s + t(320, 40, '上下級阻抗銜接不佳 → 中間加 CD（Voltage Buffer）', { cls: 'ta', fs: 13.5 }) + t(320, 64, '電壓訊號：前級輸出阻抗小、後級輸入阻抗大才傳得過去', { cls: 'tm', fs: 12 }) + hint(320, 226, '4-82、4-97');
  });
  def('iBuf', 250, () => {
    let s = blk(20, 170, '前級（電流輸出）', ['R<sub>o</sub> 小']) + blk(235, 170, 'CG 電流緩衝', ['R<sub>i</sub> 小小', 'R<sub>o</sub> 大大　A<sub>i</sub> ≈ 1'], 'accw') + blk(450, 170, '負載', ['R<sub>L</sub> 大']);
    s += A(192, 142, 232, 142, 'lna') + A(407, 142, 447, 142, 'lna');
    return s + t(320, 40, '上下級阻抗銜接不佳 → 中間加 CG（Current Buffer）', { cls: 'ta', fs: 13.5 }) + t(320, 64, '電流訊號：接收端輸入阻抗小、輸出阻抗大才傳得過去', { cls: 'tm', fs: 12 }) + hint(320, 226, '4-91、4-92、4-97');
  });

  /* ═════════ 多級：Fig 4.50 CS + CD 小訊號等效 ═════════ */
  def('f450', 270, () => {
    const xv = 40, xg1 = 190, xs1 = 260, xd1 = 340, xg2 = 340, xs2 = 470, xr = 520, xl = 580, xo = 620; let s = '';
    s += vsrc(xv, yT, yB, 'V<sub>i</sub>') + L(xv, yT, 60, yT) + hR(yT, 60, 110, 'R<sub>Si</sub>') + L(110, yT, xg1, yT) + resV(145, yT, yB) + dot(145, yT) + dot(145, yB) + t(131, 134, 'R<sub>1</sub>∥R<sub>2</sub>', { a: 'end', fs: 12 }) + term(xg1, yT) + t(xg1, yT - 12, 'G<sub>1</sub>') + pm(xg1, yT, yB, 'V<sub>gs1</sub>', {}) + L(xv, yB, xo, yB);
    s += L(xs1, yT, 370, yT) + dia(xs1, yT, yB, '', false) + t(xs1 + 18, yT + 34, 'g<sub>m1</sub>V<sub>gs1</sub>', { a: 'start', cls: 'ta', fs: 11 }) + dot(xs1, yB) + dot(xs1, yT) + shR(xd1, 'R<sub>D1</sub>') + t(xd1 - 8, yT - 12, 'D<sub>1</sub> = G<sub>2</sub>', { a: 'end', fs: 11.5 });
    s += term(370, yT) + term(445, yT) + t(380, yT + 22, '+', { a: 'start' }) + t(408, yT + 22, 'V<sub>gs2</sub>', { cls: 'ta', fs: 11.5 }) + t(436, yT + 22, '−', { a: 'end' }) + L(445, yT, xo, yT) + t(xs2, yT - 26, 'S<sub>2</sub>', { cls: 'ta' });
    s += dot(xs2, yT) + dia(xs2, yT, yB, '', true) + t(xs2 - 20, 135, 'g<sub>m2</sub>V<sub>gs2</sub>', { a: 'end', cls: 'ta', fs: 11 }) + dot(xs2, yB) + shR(xr, 'R<sub>S2</sub>') + shR(xl, 'R<sub>L</sub>') + term(xo, yT) + t(xo, yT - 12, 'V<sub>o</sub>', { cls: 'ta' }) + gnd(xs1, yB);
    s += R(176, 12, 192, 226, 'none', 'fill:none;stroke:var(--s-acc);stroke-width:1.2;stroke-dasharray:5 4;rx:8') + R(374, 12, 262, 226, 'none', 'fill:none;stroke:var(--s-ink2,#888);stroke-width:1.2;stroke-dasharray:5 4;rx:8');
    return s + hint(267, 256, '第 1 級 CS（M<sub>1</sub>）', { cls: 'ta' }) + hint(518, 256, '第 2 級 CD（M<sub>2</sub>，D 接地）');
  });

  /* ── 名詞圖鑑 e42（PART 2）、e43（PART 3） ── */
  if (window.__TPIC) {
    const c = (tt, en, plain, rel, name) => ({ t: tt, en, plain, rel, svg: K.fig ? F[name]() : '' });
    window.__TPIC.add({
      m_vamp: c('電壓放大器模型', 'voltage amplifier model', '來源 V<sub>s</sub>、R<sub>s</sub> → 放大器輸入 R<sub>in</sub>、受控電壓源 A<sub>v</sub>V<sub>in</sub> 串 R<sub>out</sub> → 負載 R<sub>L</sub>。', 'R<sub>in</sub> ≫ R<sub>s</sub>、R<sub>out</sub> ≪ R<sub>L</sub>', 'vAmp'),
      m_iamp: c('電流放大器模型', 'current amplifier model', '來源 i<sub>s</sub> ∥ R<sub>S</sub> → 放大器輸入 R<sub>i</sub>、受控電流源 A<sub>i</sub>i<sub>in</sub> 並 R<sub>o</sub> → 負載。', 'R<sub>i</sub> ≪ R<sub>S</sub>、R<sub>o</sub> ≫ R<sub>L</sub>', 'iAmp'),
      m_cc: c('耦合電容', 'coupling capacitor', '串在訊號源和閘極之間：耦合交流、隔離直流。直流開路，頻率夠高時交流短路。', '|Z<sub>C</sub>| = 1/(2πfC)', 'f414'),
      m_load: c('負載效應', 'loading effect', '後級輸入阻抗太低，把前級輸出拉弱：R<sub>Si</sub> 跟 R<sub>in</sub> 分壓，V<sub>gs</sub> 變小。', 'V<sub>gs</sub> = R<sub>in</sub>/(R<sub>in</sub> + R<sub>Si</sub>) · V<sub>i</sub>', 'ldEff'),
      m_rio: c('輸入／輸出電阻', 'input / output resistance', 'R<sub>i</sub>：從輸入端往放大器看進去；R<sub>o</sub>：輸入歸零、拿掉負載，從輸出端往回看。', 'CS：R<sub>i</sub> = R<sub>1</sub>∥R<sub>2</sub>、R<sub>o</sub> = R<sub>D</sub>∥r<sub>o</sub>', 'f415'),
      m_test: c('測試源法', 'test source method', '關掉獨立源、留下受控源，在端點接一個 v<sub>x</sub>，算流進去的 i<sub>x</sub>，R = v<sub>x</sub>/i<sub>x</sub>。', '最保險、含受控源都能用', 'roTest'),
      m_ll: c('DC 負載線、轉換點', 'dc load line · transition point', '輸出迴路 V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub> − V<sub>DS</sub> = 0 畫成直線；跟 V<sub>DS</sub>(sat) 曲線交點＝轉換點。', 'Q 在飽和區中間 → 最大對稱擺幅', 'll416'),
      m_rs: c('源極電阻 R<sub>S</sub>', 'source resistor', '直流：電流變大 → V<sub>S</sub> 變大 → V<sub>GS</sub> 變小 → 電流拉回來（穩定 Q）。交流：增益被除以 (1 + g<sub>m</sub>R<sub>S</sub>)。', 'A<sub>v</sub> = −g<sub>m</sub>R<sub>D</sub>/(1 + g<sub>m</sub>R<sub>S</sub>)', 'ssRs'),
      m_bypass: c('旁路電容 C<sub>S</sub>', 'bypass capacitor', '並在 R<sub>S</sub> 上：直流開路（R<sub>S</sub> 照樣穩定 Q），交流短路（S 接地，增益回到 −g<sub>m</sub>R<sub>D</sub>）。', 'A<sub>v</sub> = −g<sub>m</sub>R<sub>D</sub>', 'ssRsCs')
    }, { e42: ['m_vamp', 'm_iamp', 'm_cc', 'm_load', 'm_rio', 'm_test', 'm_ll', 'm_rs', 'm_bypass'] }, { '耦合電容': 'm_cc', '負載效應': 'm_load', '測試源法': 'm_test', '轉換點': 'm_ll', '源極電阻': 'm_rs', '旁路電容': 'm_bypass', '輸入電阻': 'm_rio' });
    window.__TPIC.add({
      m_cd: c('源極隨耦器（CD）', 'source follower · common drain', 'D 交流接地，輸入從 G 進、輸出從 S 拿。輸出跟著輸入走（A<sub>v</sub> ≈ 1、同相）。', 'R<sub>o</sub> = 1/g<sub>m</sub> ∥ R<sub>S</sub> ∥ r<sub>o</sub>（很小）', 'ssCD'),
      m_cg: c('共閘極（CG）', 'common gate', 'G 交流接地，輸入從 S 進、輸出從 D 拿。輸入阻抗只有 1/g<sub>m</sub>，A<sub>i</sub> ≈ 1。', 'R<sub>i</sub> = 1/g<sub>m</sub>、R<sub>o</sub> = R<sub>D</sub>', 'f433'),
      m_vbuf: c('電壓緩衝器', 'voltage buffer', '夾在兩級中間的 CD：輸入阻抗大（不拉前級）、輸出阻抗小（推得動後級）。', 'A<sub>v</sub> ≈ 1', 'vBuf'),
      m_ibuf: c('電流緩衝器', 'current buffer', 'CG：輸入阻抗小（電流流得進來）、輸出阻抗大（電流送得出去）。', 'A<sub>i</sub> ≈ 1', 'iBuf'),
      m_casc: c('串級放大器', 'cascade amplifier', '一級接一級：第一級 CS 負責放大，第二級 CD 負責低輸出阻抗。', 'A<sub>v</sub> = −6.14（Example 4.16）', 'f450')
    }, { e43: ['m_cd', 'm_cg', 'm_vbuf', 'm_ibuf', 'm_casc'] }, { '源極隨耦器': 'm_cd', '共汲極': 'm_cd', '共閘極': 'm_cg', '電壓緩衝器': 'm_vbuf', '電流緩衝器': 'm_ibuf', '串級': 'm_casc' });
  }
  K.F4E = { ss, ssRs, ssCD, ssCG, csDiv, dia, diaH, shR, hR, pm, cut, xx };
})();
