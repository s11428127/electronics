/* ============================================================
   電子學 CH3 圖庫第三批（12/10，原講義 CH3 PART 6、7：投影片 3-97～3-113）—— 掛到 __K3.F
   熱跑脫（有／無 R_S）、具有 R_S 的直流分析、Design Example 3.5、負載線與工作模式、
   V_GS 對 Q 的影響、V_DSt 與 V_DS(sat)、Design Example 4.4；名詞圖鑑 e36
   需要：ch3-kit.js（__K3）；名詞圖鑑要先載 tpic.js
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3; if (!K) return;
  const { sym, T, A, L, P, F, H } = K;
  const def = (n, h, fn) => { F[n] = fn; H[n] = h; };
  const r1 = v => Math.round(v * 10) / 10;
  const resV = (x, y1, y2) => { const m = (y1 + y2) / 2, h = 34; let d = 'M' + x + ' ' + y1 + ' V' + (m - h / 2); for (let i = 0; i < 6; i++) d += ' L' + (x + (i % 2 ? -7 : 7)) + ' ' + r1(m - h / 2 + (i + 0.5) * h / 6); return P(d + ' L' + x + ' ' + (m + h / 2) + ' V' + y2, 'ln', 'fill:none'); };
  const gnd = (x, y) => L(x, y, x, y + 6) + L(x - 10, y + 6, x + 10, y + 6) + L(x - 6, y + 11, x + 6, y + 11) + L(x - 2, y + 16, x + 2, y + 16);
  const dot = (x, y) => '<circle class="ink" cx="' + x + '" cy="' + y + '" r="3"/>';
  const term = (x, y) => '<circle class="bgw" cx="' + x + '" cy="' + y + '" r="3.4"/>';
  const qdot = (x, y, cls) => '<circle class="' + (cls || 'acc') + '" cx="' + r1(x) + '" cy="' + r1(y) + '" r="5" style="stroke:var(--s-card);stroke-width:1.5"/>';
  const t = (x, y, s, o) => T(x, y, s, Object.assign({ cls: 't', fs: 13 }, o || {}));

  /* ── NMOS 共源極：opt { rs, div, nums:{VDD,R1,R2,RD,RS}, split（±5 V＋R_G）, gateLab } ── */
  function cs(opt) {
    opt = opt || {};
    const n = opt.nums || {}, x = 380, y = 140, top = 28, bot = opt.rs ? 270 : 250, xl = 230, xd = x + 20;
    const ys = y + 54, lab = (k, s) => s + (n[k] ? ' = ' + n[k] : '');
    let s = '';
    if (opt.split) {
      s += t(xd, top - 8, 'V<sup>+</sup> = +5 V') + term(xd, top) + resV(xd, top, y - 54) + t(xd + 14, 66, 'R<sub>D</sub>', { a: 'start' });
      s += sym(x, y, 'en', { lab: false }) + L(x - 44, y + 14, xl, y + 14) + dot(xl, y + 14) + resV(xl, y + 14, bot - 30) + gnd(xl, bot - 30) + t(xl - 12, y + 70, 'R<sub>G</sub> = 50 kΩ', { a: 'end', fs: 12.5 });
      s += resV(xd, ys, bot) + t(xd + 14, ys + 46, 'R<sub>S</sub>', { a: 'start' }) + term(xd, bot) + t(xd, bot + 18, 'V<sup>−</sup> = −5 V');
      s += dot(xd, y - 54) + L(xd, y - 54, xd + 60, y - 54) + term(xd + 63, y - 54) + t(xd + 70, y - 50, 'V<sub>D</sub>', { cls: 'ta', a: 'start' });
      s += dot(xd, ys) + L(xd, ys, xd + 60, ys) + term(xd + 63, ys) + t(xd + 70, ys + 4, 'V<sub>S</sub>', { cls: 'ta', a: 'start' });
      return s;
    }
    s += L(opt.div ? xl : x - 60, top, xd + 70, top) + t(x - 20, top - 8, lab('VDD', 'V<sub>DD</sub>')) + term(x - 20, top);
    s += resV(xd, top, y - 54) + t(xd + 14, 64, lab('RD', 'R<sub>D</sub>'), { a: 'start', fs: 12.5 });
    s += sym(x, y, 'en', { lab: false });
    if (opt.div) {
      s += resV(xl, top, y + 14 - 4) + t(xl - 14, 78, lab('R1', 'R<sub>1</sub>'), { a: 'end', fs: 12.5 }) + dot(xl, y + 14) + L(xl, y + 10, xl, y + 14) + L(xl, y + 14, x - 44, y + 14);
      s += resV(xl, y + 14, bot) + t(xl - 14, (y + 14 + bot) / 2 + 4, lab('R2', 'R<sub>2</sub>'), { a: 'end', fs: 12.5 }) + L(xl, bot, xd, bot) + t(xl + 14, y + 6, 'V<sub>G</sub>', { cls: 'ta', fs: 12, a: 'start' });
    } else {
      s += L(x - 44, y + 14, x - 90, y + 14) + term(x - 93, y + 14) + t(x - 100, y + 18, opt.gateLab || 'V<sub>G</sub>', { cls: 'ta', a: 'end' });
    }
    if (opt.rs) {
      s += resV(xd, ys, bot) + t(xd + 14, (ys + bot) / 2 + 4, lab('RS', 'R<sub>S</sub>'), { a: 'start', fs: 12.5 }) + dot(xd, ys) + t(xd + 14, ys + 4, 'V<sub>S</sub>', { cls: 'ta', fs: 12, a: 'start' });
    } else s += L(xd, ys, xd, bot);
    s += gnd(opt.div ? (xl + xd) / 2 : xd, bot) + (opt.div ? '' : '');
    s += A(xd + 44, y - 64, xd + 44, y - 34, 'lna') + t(xd + 52, y - 46, 'I<sub>D</sub>', { cls: 'ta', fs: 12, a: 'start' });
    s += t(x - 34, y + 50, 'V<sub>GS</sub>', { cls: 'ta', fs: 12 }) + t(xd + 22, y + 10, 'V<sub>DS</sub>', { cls: 'ta', fs: 12, a: 'start' });
    return s;
  }
  def('trNo', 290, () => cs({ gateLab: '+V<sub>GS</sub>' }) + t(320, 284, '無 R<sub>S</sub>：S 直接接地', { cls: 'tm', fs: 12.5 }));
  def('trRs', 300, () => cs({ rs: true, gateLab: 'V<sub>G</sub>' }) + t(320, 296, '有 R<sub>S</sub>：V<sub>S</sub> = I<sub>D</sub>R<sub>S</sub>（回授）', { cls: 'tm', fs: 12.5 }));
  def('rsEx', 300, () => cs({ rs: true, div: true, nums: { VDD: '10 V', R1: '32 kΩ', R2: '18 kΩ', RD: '4 kΩ', RS: '2 kΩ' } }) + t(560, 220, 'V<sub>TN</sub> = 0.8 V', { cls: 'ta', fs: 12.5 }) + t(560, 240, 'K<sub>n</sub> = 0.5 mA/V<sup>2</sup>', { cls: 'ta', fs: 12.5 }) + t(560, 260, 'I<sub>G</sub> = 0', { cls: 'tm', fs: 12.5 }));
  def('d35', 300, () => cs({ split: true }) + t(110, 120, 'I<sub>DQ</sub> = 0.5 mA', { cls: 'ta', fs: 13 }) + t(110, 142, 'V<sub>DSQ</sub> = 4 V', { cls: 'ta', fs: 13 }) + t(110, 172, 'V<sub>TN</sub> = 1.2 V', { cls: 'tm', fs: 12 }) + t(110, 192, 'k′<sub>n</sub> = 80 μA/V<sup>2</sup>、W/L = 6.25', { cls: 'tm', fs: 12 }));
  def('d44', 300, () => {
    let s = cs({ div: true, nums: { VDD: '12 V' } });
    s += L(230, 154, 190, 154) + L(190, 142, 190, 166, 'ln', 'stroke-width:2.4') + L(182, 142, 182, 166, 'ln', 'stroke-width:2.4') + t(186, 134, 'C<sub>C</sub>', { fs: 12 }) + L(182, 154, 110, 154);
    s += '<circle class="card" style="stroke:var(--s-ink);stroke-width:1.6" cx="110" cy="184" r="16"/>' + t(110, 189, '~', { fs: 16 }) + L(110, 170, 110, 154) + L(110, 200, 110, 250) + L(110, 250, 230, 250) + t(86, 188, 'v<sub>i</sub>', { cls: 'ta', a: 'end' });
    s += dot(400, 86) + L(400, 86, 470, 86) + term(473, 86) + t(480, 90, 'v<sub>O</sub>', { a: 'start' });
    s += t(560, 200, 'I<sub>DQ</sub> = 2 mA', { cls: 'ta', fs: 12.5 }) + t(560, 220, 'R<sub>1</sub>‖R<sub>2</sub> = 100 kΩ', { cls: 'ta', fs: 12.5 }) + t(560, 240, 'V<sub>TN</sub> = 1 V、K<sub>n</sub> = 1', { cls: 'tm', fs: 12 }) + t(320, 290, 'Fig 4.17：Q 點要在飽和區正中間', { cls: 'tm', fs: 12.5 });
    return s;
  });

  /* ── 負載線圖：opt { Kn, VT, VDD, RD, vgs:[…], q（V_GS of Q）, imax, marks, extra } ── */
  function ll(opt) {
    const Kn = opt.Kn, VT = opt.VT, VDD = opt.VDD, RD = opt.RD, imax = opt.imax, x0 = 90, x1 = 560, y0 = 30, y1 = 240;
    const X = v => x0 + v / (VDD * 1.08) * (x1 - x0), Y = i => y1 - i / imax * (y1 - y0);
    const cur = (vgs, cls, st) => { const vo = vgs - VT; let d = ''; for (let k = 0; k <= 60; k++) { const v = k / 60 * VDD * 1.05, i = v < vo ? Kn * (2 * vo * v - v * v) : Kn * vo * vo; d += (k ? ' L' : 'M') + r1(X(v)) + ' ' + r1(Y(i)); } return P(d, cls || 'ln', 'fill:none;' + (st || 'stroke-width:1.8')); };
    let s = A(x0 - 4, y1, x1 + 14, y1, 'ln') + A(x0, y1 + 4, x0, y0 - 10, 'ln') + t(x1 + 12, y1 + 20, 'v<sub>DS</sub>', { cls: 'tm', a: 'end' }) + t(x0 - 8, y0 - 4, 'i<sub>D</sub>', { cls: 'tm', a: 'end' });
    let d = ''; for (let k = 0; k <= 40; k++) { const v = k / 40 * VDD * 0.6, i = Kn * v * v; if (i > imax * 1.02) break; d += (k ? ' L' : 'M') + r1(X(v)) + ' ' + r1(Y(i)); }
    s += P(d, 'ln2', 'fill:none;stroke-dasharray:5 4');                                                             /* v_DS(sat) 拋物線 */
    (opt.vgs || []).forEach(v => { s += cur(v, opt.hiV === v ? 'lna' : 'ln', opt.hiV === v ? 'stroke-width:3' : 'stroke-width:1.6;opacity:.75'); });
    if (opt.load !== false) s += L(X(0), Y(VDD / RD), X(VDD), Y(0), 'lna', 'stroke-width:2.6');                    /* 負載線 */
    return { s, X, Y, x0, x1, y0, y1 };
  }
  const trans = (Kn, VT, VDD, RD) => { const a = Kn * RD, v = (-1 + Math.sqrt(1 + 4 * a * VDD)) / (2 * a); return [v, Kn * v * v]; };
  /* Fig 3.31（Example 3.3：V_DD = 5 V、R_D = 20 kΩ、V_TN = 1 V、K_n = 0.1 mA/V²） */
  const E33 = { Kn: 0.1, VT: 1, VDD: 5, RD: 20, imax: 0.3 };
  def('ll', 280, () => {
    const G = ll(Object.assign({ vgs: [1.5, 2, 2.5], hiV: 2 }, E33)), { X, Y } = G; let s = G.s;
    const [vt, it] = trans(0.1, 1, 5, 20);
    s += qdot(X(vt), Y(it), 'ink') + t(X(vt) + 10, Y(it) - 10, '轉態點（transition point）', { fs: 12, a: 'start' });
    s += qdot(X(3), Y(0.1)) + t(X(3) + 8, Y(0.1) - 10, 'Q（3 V, 0.1 mA）', { cls: 'ta', fs: 12.5, a: 'start' }) + L(X(3), Y(0.1), X(3), Y(0), 'ln2', 'stroke-dasharray:3 3');
    s += qdot(X(5), Y(0), 'ink') + t(X(5) + 8, Y(0) - 8, '截止', { fs: 12, a: 'start' }) + t(X(5), Y(0) + 18, 'V<sub>DD</sub> = 5', { cls: 'tm', fs: 12 });
    s += t(G.x0 - 6, Y(0.25) + 4, '0.25 mA', { cls: 'ta', fs: 12, a: 'end' }) + t(G.x0 - 6, Y(0.25) + 20, '= V<sub>DD</sub>/R<sub>D</sub>', { cls: 'tm', fs: 10.5, a: 'end' }) + t(X(3.9), Y(0.1) + 18, 'V<sub>GSQ</sub> = 2 V', { cls: 'ta', fs: 11.5, a: 'start' });
    s += t(X(4.2), Y(0.2), '負載線', { cls: 'ta', fs: 13 }) + t(X(4.2), Y(0.2) + 16, 'V<sub>DS</sub> = V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub>', { cls: 'tm', fs: 11.5 }) + t(X(0.55), Y(0.29), 'v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>', { cls: 'tm', fs: 11, a: 'start' });
    return s;
  });
  /* V_GS ↑ → Q 往左上；V_GS ↓ → Q 往右下 */
  def('llMove', 280, () => {
    const G = ll(Object.assign({ vgs: [1.6, 2, 2.3] }, E33)), { X, Y } = G; let s = G.s;
    const qv = v => { const i = 0.1 * (v - 1) ** 2; return [5 - i * 20, i]; };
    const [a, b, c] = [qv(1.6), qv(2), qv(2.3)];
    s += qdot(X(b[0]), Y(b[1]), 'ink') + t(X(b[0]) + 10, Y(b[1]) + 18, 'Q', { fs: 12.5, a: 'start' });
    s += qdot(X(c[0]), Y(c[1])) + t(X(c[0]) + 10, Y(c[1]) - 8, 'V<sub>GS</sub> ↑：Q 往左上', { cls: 'ta', fs: 12.5, a: 'start' });
    s += qdot(X(a[0]), Y(a[1]), 'ink') + t(X(a[0]) + 4, Y(a[1]) - 26, 'V<sub>GS</sub> ↓：Q 往右下', { fs: 12.5, a: 'start' });
    s += A(X(b[0]) - 4, Y(b[1]) - 4, X(c[0]) + 6, Y(c[1]) + 6, 'lna') + A(X(b[0]) + 4, Y(b[1]) + 3, X(a[0]) - 6, Y(a[1]) - 4, 'ln');
    return s;
  });
  /* V_DSt（負載線碰到飽和邊界）vs V_DS(sat)（某一條曲線的轉折） */
  def('llT', 280, () => {
    const G = ll(Object.assign({ vgs: [1.6, 2, 2.6], hiV: 1.6 }, E33)), { X, Y, y1 } = G; let s = G.s;
    const [vt, it] = trans(0.1, 1, 5, 20), vs = 0.6, is = 0.1 * vs * vs;
    s += qdot(X(vt), Y(it), 'ink') + L(X(vt), Y(it), X(vt), y1, 'ln', 'stroke-dasharray:4 3') + t(X(vt) + 6, y1 + 18, 'V<sub>DSt</sub>', { fs: 13, a: 'start' });
    s += qdot(X(vs), Y(is)) + L(X(vs), Y(is), X(vs), y1, 'lna', 'stroke-dasharray:4 3') + t(X(vs) - 4, y1 + 18, 'V<sub>DS(sat)</sub>', { cls: 'ta', fs: 13, a: 'end' });
    s += t(X(vt) + 12, Y(it) - 10, '負載線 ∩ 飽和邊界', { fs: 12, a: 'start' }) + t(X(1.1), Y(is) - 10, '特定 V<sub>GS</sub> 那條曲線自己的轉折點', { cls: 'ta', fs: 12, a: 'start' });
    return s;
  });
  /* Fig 4.18（Design Example 4.4：V_DD = 12 V、R_D = 2.5 kΩ、V_TN = 1 V、K_n = 1 mA/V²） */
  def('d44ll', 290, () => {
    const G = ll({ Kn: 1, VT: 1, VDD: 12, RD: 2.5, imax: 5.2, vgs: [1 + Math.sqrt(2), 3], hiV: 1 + Math.sqrt(2) }), { X, Y, y1, x0 } = G; let s = G.s;
    s += qdot(X(2), Y(4), 'ink') + L(x0, Y(4), X(2), Y(4), 'ln2', 'stroke-dasharray:3 3') + L(X(2), Y(4), X(2), y1, 'ln2', 'stroke-dasharray:3 3') + t(x0 - 6, Y(4) + 4, '4 mA', { cls: 'tm', fs: 12, a: 'end' }) + t(X(2), y1 + 18, 'V<sub>DSt</sub> = 2', { fs: 12 });
    s += qdot(X(7), Y(2)) + L(x0, Y(2), X(7), Y(2), 'ln2', 'stroke-dasharray:3 3') + L(X(7), Y(2), X(7), y1, 'ln2', 'stroke-dasharray:3 3') + t(x0 - 6, Y(2) + 4, '2 mA', { cls: 'ta', fs: 12, a: 'end' }) + t(X(7), y1 + 18, 'V<sub>DSQ</sub> = 7', { cls: 'ta', fs: 12 }) + t(X(12), y1 + 18, 'V<sub>DD</sub> = 12', { cls: 'tm', fs: 12 });
    s += t(X(7) + 10, Y(2) - 10, 'Q（正中間）', { cls: 'ta', fs: 12.5, a: 'start' }) + t(X(9.6), Y(3.05), 'V<sub>GSQ</sub> = 2.41 V', { cls: 'ta', fs: 11.5 }) + t(X(9.6), Y(4.35), 'V<sub>GSt</sub> = 3 V', { cls: 'tm', fs: 11.5 });
    s += A(X(4.3), y1 - 14, X(2.1), y1 - 14, 'ln') + A(X(4.7), y1 - 14, X(6.9), y1 - 14, 'ln') + A(X(9.3), y1 - 14, X(7.1), y1 - 14, 'ln') + A(X(9.7), y1 - 14, X(11.9), y1 - 14, 'ln') + t(X(4.5), y1 - 22, '5 V', { cls: 'tm', fs: 11 }) + t(X(9.5), y1 - 22, '5 V', { cls: 'tm', fs: 11 });
    return s;
  });

  /* 3-107 四種模式：V_GS 由小到大，Q 沿負載線往左上 */
  const qOf = vgs => { const vo = vgs - 1; if (vo <= 0) return [5, 0, 'c']; const is = 0.1 * vo * vo, vs = 5 - 20 * is; if (vs >= vo - 1e-9) return [vs, is, 's'];
    let lo = 0, hi = vo; for (let k = 0; k < 60; k++) { const v = (lo + hi) / 2, f = 0.1 * (2 * vo * v - v * v) - (5 - v) / 20; if (f > 0) hi = v; else lo = v; } const v = (lo + hi) / 2; return [v, (5 - v) / 20, 'n']; };
  const llAt = (vgs, lab) => () => { const G = ll(Object.assign({}, E33, { vgs: vgs > 1 ? [vgs] : [], hiV: vgs, imax: Math.max(0.3, 0.1 * (vgs - 1) ** 2 * 1.12) })), { X, Y } = G; const [v, i] = qOf(vgs);
    return G.s + qdot(X(v), Y(i)) + t(X(v) + (v > 4 ? -8 : 10), Y(i) - 12, lab, { cls: 'ta', fs: 14, a: v > 4 ? 'end' : 'start' }) + t(320, 272, 'V<sub>GS</sub> = ' + vgs + ' V', { cls: 'tm', fs: 13 }); };
  def('llC', 280, llAt(0.8, 'Q 在 (V<sub>DD</sub>, 0)：截止'));
  def('llS', 280, llAt(2, 'Q 在飽和區'));
  def('llTr', 280, llAt(2.35, 'Q = 轉態點'));
  def('llN', 280, llAt(3, 'Q 在非飽和區'));

  /* 熱跑脫：兩個迴圈 */
  const loop = (cx, cy, items, cls, lab) => {
    let s = ''; const n = items.length, R = 72;
    items.forEach((it, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / n, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a); s += t(x, y + 5, it, { cls, fs: 14 });
      const b = a + 2 * Math.PI / n, m1 = a + 0.42, m2 = b - 0.42; s += A(cx + R * Math.cos(m1), cy + R * Math.sin(m1), cx + R * Math.cos(m2), cy + R * Math.sin(m2), cls === 'ta' ? 'lna' : 'ln'); });
    return s + t(cx, cy + 5, lab, { cls: 'tm', fs: 12 });
  };
  const chain = (x, y, items, cls) => { let s = '', cx = x; items.forEach((it, k) => { s += t(cx, y, it, { cls, fs: 14 }); if (k < items.length - 1) s += A(cx + 26, y - 5, cx + 50, y - 5, cls === 'ta' ? 'lna' : 'ln'); cx += 76; }); return s; };
  def('runaway', 230, () => loop(160, 110, ['T ↑', 'V<sub>TN</sub> ↓', 'I<sub>D</sub> ↑'], 't', '越來越熱') + t(160, 218, '無 R<sub>S</sub>：熱跑脫', { fs: 14 }) +
    chain(360, 86, ['T ↑', 'I<sub>D</sub> ↑', 'V<sub>S</sub> ↑'], 'ta') + chain(360, 136, ['V<sub>GS</sub> ↓', 'I<sub>D</sub> ↓', 'T ↓'], 'ta') + A(530, 94, 370, 120, 'lna') +
    t(436, 218, '有 R<sub>S</sub>：自動調整 I<sub>D</sub>，不會熱跑脫', { cls: 'ta', fs: 14 }));

  /* ── 名詞圖鑑 e36（CH3 PART 6、7） ── */
  if (window.__TPIC) {
    const c = (tt, en, plain, rel, name) => ({ t: tt, en, plain, rel, svg: F[name]() });
    window.__TPIC.add({
      m_run: c('熱跑脫', 'thermal runaway', '溫度升高 → V<sub>TN</sub> 下降 → 電流變大 → 更熱 → 電流更大……停不下來，最後元件燒掉。', '無 R<sub>S</sub>：T↑ → V<sub>TN</sub>↓ → I<sub>D</sub>↑', 'runaway'),
      m_rs: c('源極電阻 R<sub>S</sub>（回授）', 'source resistor (feedback)', 'R<sub>S</sub> 上的電壓 V<sub>S</sub> = I<sub>D</sub>R<sub>S</sub>：電流一變大，V<sub>S</sub> 就變大、V<sub>GS</sub> 變小，把電流拉回來。', 'I<sub>D</sub>↑ → V<sub>S</sub>↑ → V<sub>GS</sub>↓ → I<sub>D</sub>↓', 'trRs'),
      m_ll: c('負載線', 'load line', '輸出迴路的 KVL：V<sub>DS</sub> = V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub>，畫在 i<sub>D</sub>–v<sub>DS</sub> 圖上是一條直線，兩端是 (0, V<sub>DD</sub>/R<sub>D</sub>) 和 (V<sub>DD</sub>, 0)。', '電路的規則', 'll'),
      m_q: c('工作點 Q', 'Q-point (quiescent point)', '負載線和「那一條 V<sub>GS</sub> 的曲線」的交點：電晶體實際在的位置 (V<sub>DSQ</sub>, I<sub>DQ</sub>)。V<sub>GS</sub> 變大，Q 往左上。', 'Q = 負載線 ∩ 特性曲線', 'llMove'),
      m_vdst: c('轉態點、V<sub>DSt</sub>', 'transition point', '負載線碰到飽和區邊界（虛線拋物線）的那一點。V<sub>DSt</sub> 是負載線上的；V<sub>DS(sat)</sub> 是某一條曲線自己的轉折。', '飽和區在 V<sub>DSt</sub> ～ V<sub>DD</sub> 之間', 'llT')
    }, { e36: ['m_run', 'm_rs', 'm_ll', 'm_q', 'm_vdst'] }, { '熱跑脫': 'm_run', '負載線': 'm_ll', '工作點': 'm_q' });
  }
  K.F3 = { ll, qOf, E33, qdot, t, cs, trans };
  if (document.readyState !== 'loading' && K.mountFigs) K.mountFigs();
})();
