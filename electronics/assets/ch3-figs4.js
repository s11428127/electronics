/* ============================================================
   電子學 CH3 圖庫第四批（12/23，原講義 CH3 FINAL2：投影片 3-110～3-161＋12/15 板書）—— 掛到 __K3.F
   設計流程、由特性曲線設計偏壓電阻、負載線三步驟、Q1/Q2/Q3、定電流源偏壓、增強型負載、
   反相器 VTC、NMOS 反相器、NOR 閘、CMOS、小訊號放大器、兩級串接、疊接
   需要：ch3-kit.js（__K3）、ch3-figs3.js（__K3.F3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3; if (!K || !K.F3) return;
  const { sym, T, A, L, P, R, F, H } = K;
  const { ll, qOf, E33, qdot, cs, trans } = K.F3;
  const def = (n, h, fn) => { F[n] = fn; H[n] = h; };
  const r1 = v => Math.round(v * 10) / 10;
  const t = (x, y, s, o) => T(x, y, s, Object.assign({ cls: 't', fs: 13 }, o || {}));
  const resV = (x, y1, y2, cls) => { const m = (y1 + y2) / 2, h = Math.min(34, (y2 - y1) * 0.7); let d = 'M' + x + ' ' + y1 + ' V' + r1(m - h / 2); for (let i = 0; i < 6; i++) d += ' L' + (x + (i % 2 ? -7 : 7)) + ' ' + r1(m - h / 2 + (i + 0.5) * h / 6); return P(d + ' L' + x + ' ' + r1(m + h / 2) + ' V' + y2, cls || 'ln', 'fill:none'); };
  const resH = (y, x1, x2, cls) => { const m = (x1 + x2) / 2, w = Math.min(34, (x2 - x1) * 0.7); let d = 'M' + x1 + ' ' + y + ' H' + r1(m - w / 2); for (let i = 0; i < 6; i++) d += ' L' + r1(m - w / 2 + (i + 0.5) * w / 6) + ' ' + (y + (i % 2 ? -7 : 7)); return P(d + ' L' + r1(m + w / 2) + ' ' + y + ' H' + x2, cls || 'ln', 'fill:none'); };
  const gnd = (x, y) => L(x, y, x, y + 6) + L(x - 10, y + 6, x + 10, y + 6) + L(x - 6, y + 11, x + 6, y + 11) + L(x - 2, y + 16, x + 2, y + 16);
  const dot = (x, y) => '<circle class="ink" cx="' + r1(x) + '" cy="' + r1(y) + '" r="3"/>';
  const term = (x, y) => '<circle class="bgw" cx="' + r1(x) + '" cy="' + r1(y) + '" r="3.4"/>';
  const hol = (x, y) => '<circle class="bgw" cx="' + r1(x) + '" cy="' + r1(y) + '" r="5" style="stroke:var(--s-ink);stroke-width:1.6"/>';
  const circ = (x, y, r, cls) => '<circle class="' + (cls || 'card') + '" style="stroke:var(--s-ink);stroke-width:1.6" cx="' + x + '" cy="' + y + '" r="' + r + '"/>';
  /* 電流源（直立，箭頭往下） */
  const isrc = (x, y1, y2, lab) => { const m = (y1 + y2) / 2; return L(x, y1, x, m - 15) + L(x, m + 15, x, y2) + circ(x, m, 15) + A(x, m - 9, x, m + 9, 'ln') + (lab ? t(x + 22, m + 5, lab, { a: 'start', cls: 'ta' }) : ''); };
  /* 獨立電壓源（直立，+ 在上） */
  const vsrc = (x, y1, y2, lab, ac) => { const m = (y1 + y2) / 2; return L(x, y1, x, m - 16) + L(x, m + 16, x, y2) + circ(x, m, 16) + (ac ? t(x, m + 5, '~', { fs: 16 }) : t(x, m - 2, '+', { fs: 12 }) + t(x, m + 11, '−', { fs: 12 })) + (lab ? t(x - 24, m + 5, lab, { a: 'end', cls: 'ta' }) : ''); };
  /* 受控電流源（菱形，箭頭往下） */
  const dsrc = (x, y1, y2, lab) => { const m = (y1 + y2) / 2; return L(x, y1, x, m - 17) + L(x, m + 17, x, y2) + P('M' + x + ' ' + (m - 17) + ' L' + (x + 15) + ' ' + m + ' L' + x + ' ' + (m + 17) + ' L' + (x - 15) + ' ' + m + ' Z', 'card', 'stroke:var(--s-ink);stroke-width:1.6') + A(x, m - 9, x, m + 9, 'ln') + (lab ? t(x + 22, m + 5, lab, { a: 'start', cls: 'ta' }) : ''); };
  const capH = (y, x1, x2) => { const m = (x1 + x2) / 2; return L(x1, y, m - 4, y) + L(m - 4, y - 12, m - 4, y + 12, 'ln', 'stroke-width:2.4') + L(m + 4, y - 12, m + 4, y + 12, 'ln', 'stroke-width:2.4') + L(m + 4, y, x2, y); };
  const capV = (x, y1, y2) => { const m = (y1 + y2) / 2; return L(x, y1, x, m - 4) + L(x - 12, m - 4, x + 12, m - 4, 'ln', 'stroke-width:2.4') + L(x - 12, m + 4, x + 12, m + 4, 'ln', 'stroke-width:2.4') + L(x, m + 4, x, y2); };
  const bat = (x, y) => L(x - 14, y - 4, x + 14, y - 4) + L(x - 8, y + 4, x + 8, y + 4, 'ln', 'stroke-width:3.4');
  const nm = (x, y, o) => sym(x, y, 'en', Object.assign({ lab: false }, o || {}));      /* D (x+20, y−54)、S (x+20, y+54)、G 引線端 (x−44, y+14) */
  const box = (x, y, w, h, s, cls, fs) => R(x, y, w, h, cls || 'card', 'stroke:var(--s-ink);stroke-width:1.3;rx:8') + t(x + w / 2, y + h / 2 + 5, s, { fs: fs || 13 });
  /* 一般座標軸：回傳 X、Y 對應 */
  const axes = (x0, y0, w, h, xm, ym, xl, yl) => { const X = v => x0 + v / xm * w, Y = v => y0 + h - v / ym * h;
    return { X, Y, s: A(x0 - 4, y0 + h, x0 + w + 12, y0 + h, 'ln') + A(x0, y0 + h + 4, x0, y0 - 10, 'ln') + t(x0 + w + 10, y0 + h + 18, xl, { cls: 'tm', a: 'end', fs: 12 }) + t(x0 - 6, y0 - 2, yl, { cls: 'tm', a: 'end', fs: 12 }) }; };
  const poly = (pts, cls, st) => P('M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join(' L'), cls || 'ln', 'fill:none;' + (st || 'stroke-width:2'));

  /* ═════════ 3-110 設計流程 ═════════ */
  def('flow', 300, () => {
    const st = ['設計規格與 MOSFET 選擇', '設定目標 Q-point', '設計偏壓電路與計算電阻', '繪製直流負載線', '負載線與特性曲線交點驗證 Q', 'SPICE 模擬與性能驗證'];
    let s = '';
    st.forEach((x, i) => { const y = 14 + i * 46, hi = i === 2 || i === 3 || i === 4; s += box(30, y, 270, 32, x, hi ? 'accw' : 'card', 12.5); if (i < 5) s += A(165, y + 33, 165, y + 45, 'ln'); });
    s += R(330, 70, 290, 64, 'card', 'stroke:var(--s-acc);stroke-width:1.6;rx:10') + t(475, 96, '(1) 選定特性曲線上之工作點', { cls: 'ta', fs: 13 }) + t(475, 118, '→ 設計偏壓電阻', { cls: 'ta', fs: 13 }) + A(330, 102, 302, 120, 'lna');
    s += R(330, 160, 290, 64, 'card', 'stroke:var(--s-acc);stroke-width:1.6;rx:10') + t(475, 186, '(2) 由偏壓電路 → 負載線切輸出', { cls: 'ta', fs: 13 }) + t(475, 208, '特性曲線 → 驗證 Q 工作點', { cls: 'ta', fs: 13 }) + A(330, 192, 302, 166, 'lna');
    s += t(475, 250, 'NOTE：是否在飽和區？擺幅夠不夠？', { cls: 'tm', fs: 12 }) + t(475, 270, '靜態（直流）功率消耗是否合理？', { cls: 'tm', fs: 12 });
    return s;
  });

  /* ═════════ 3-111 由特性曲線設計偏壓電阻 ═════════ */
  const E = E33;
  def('c111', 280, () => {
    const G = ll(Object.assign({}, E, { vgs: [1.775, 2, 2.2], hiV: 2, load: false })), { X, Y, x0, y1 } = G; let s = G.s;
    s += qdot(X(3), Y(0.1)) + L(x0, Y(0.1), X(3), Y(0.1), 'ln2', 'stroke-dasharray:3 3') + L(X(3), Y(0.1), X(3), y1, 'ln2', 'stroke-dasharray:3 3');
    s += t(X(3) + 6, Y(0.1) - 12, 'Q-point', { cls: 'ta', fs: 12.5, a: 'start' }) + t(X(4.4), Y(0.1) - 6, 'V<sub>GSQ</sub> = 2 V', { cls: 'ta', fs: 12 });
    s += t(x0 - 6, Y(0.1) + 4, '0.1 mA', { cls: 'ta', fs: 12, a: 'end' }) + t(X(3), y1 + 18, '3 V', { cls: 'ta', fs: 12 }) + qdot(X(5), Y(0), 'ink') + t(X(5), y1 + 18, '5 V（cutoff）', { cls: 'tm', fs: 11.5 });
    s += qdot(X(1), Y(0.1), 'ink') + t(X(1) + 6, Y(0.1) + 22, 'transition', { cls: 'tm', fs: 11, a: 'start' }) + t(X(0.5), Y(0.29), 'v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>', { cls: 'tm', fs: 11, a: 'start' });
    return s;
  });
  def('cs111', 290, () => cs({ div: true, nums: { VDD: '5 V' } }) + t(560, 210, 'R<sub>1</sub> ∥ R<sub>2</sub> = 12 kΩ', { cls: 'ta', fs: 13 }) + t(560, 232, '求 R<sub>1</sub>、R<sub>2</sub>、R<sub>D</sub>', { cls: 'tm', fs: 12.5 }) + t(560, 254, 'I<sub>G</sub> = 0', { cls: 'tm', fs: 12 }));
  def('cs113', 290, () => cs({ div: true, nums: { VDD: '5 V', R1: '30 kΩ', R2: '20 kΩ', RD: '20 kΩ' } }) + t(560, 220, 'V<sub>TN</sub> = 1 V', { cls: 'tm', fs: 12 }) + t(560, 240, 'K<sub>n</sub> = 0.1 mA/V<sup>2</sup>', { cls: 'tm', fs: 12 }));

  /* ═════════ 3-113～3-116 負載線三步驟（12/15 板書） ═════════ */
  def('llInt', 280, () => {
    const G = ll(Object.assign({}, E, { vgs: [] })), { X, Y, x0, y1 } = G; let s = G.s;
    s += qdot(X(0), Y(0.25), 'ink') + t(x0 + 12, Y(0.25) - 8, '(0, I<sub>D(INT)</sub>)', { fs: 12.5, a: 'start' }) + t(x0 - 6, Y(0.25) + 4, 'I<sub>D(INT)</sub> = 0.25', { cls: 'ta', fs: 11.5, a: 'end' }) + t(x0 - 6, Y(0.25) + 20, '= V<sub>DD</sub>/R<sub>D</sub>', { cls: 'tm', fs: 10.5, a: 'end' });
    s += qdot(X(5), Y(0), 'ink') + t(X(5) - 4, Y(0) - 26, '(V<sub>DS(INT)</sub>, 0)', { fs: 12.5, a: 'end' }) + t(X(4.3), y1 + 20, 'V<sub>DS(INT)</sub> = V<sub>DD</sub> = 5 V', { cls: 'ta', fs: 11.5, a: 'end' });
    s += t(X(3.1), Y(0.2), 'Load Line', { cls: 'ta', fs: 13 }) + t(X(3.1), Y(0.2) + 18, '5 − (20 k)I<sub>D</sub> − V<sub>DS</sub> = 0', { cls: 'tm', fs: 11.5 });
    return s;
  });
  def('llCand', 280, () => {
    const vs = [1.6, 2, 2.4, 2.6], G = ll(Object.assign({}, E, { vgs: vs })), { X, Y } = G; let s = G.s;
    vs.forEach(v => { const [a, b] = qOf(v); s += hol(X(a), Y(b)); });
    s += t(X(4.2), Y(0.3) + 2, '很多「候選點」', { cls: 'ta', fs: 13 }) + t(X(4.2), Y(0.3) + 18, '負載線 × 每一條特性曲線', { cls: 'tm', fs: 11.5 });
    return s;
  });
  def('llQ', 290, () => {
    const G = ll(Object.assign({}, E, { vgs: [1.6, 2, 2.4], hiV: 2 })), { X, Y, x0, y1 } = G; let s = G.s;
    const [vt, it] = trans(0.1, 1, 5, 20);
    s += L(x0, Y(it), X(vt), Y(it), 'lna', 'stroke-dasharray:5 4') + L(X(vt), Y(it), X(vt), y1, 'lna', 'stroke-dasharray:5 4') + qdot(X(vt), Y(it), 'ink');
    s += t(x0 - 6, Y(it) + 4, 'I<sub>Dt</sub>', { cls: 'ta', fs: 12, a: 'end' }) + t(X(vt), y1 + 18, 'V<sub>DSt(sat)</sub>', { cls: 'ta', fs: 11.5 });
    s += qdot(X(3), Y(0.1)) + L(x0, Y(0.1), X(3), Y(0.1), 'ln2', 'stroke-dasharray:3 3') + L(X(3), Y(0.1), X(3), y1, 'ln2', 'stroke-dasharray:3 3') + t(x0 - 6, Y(0.1) + 4, 'I<sub>DQ</sub> = 0.1', { cls: 'ta', fs: 11.5, a: 'end' }) + t(X(3), y1 + 18, 'V<sub>DSQ</sub> = 3', { cls: 'ta', fs: 11.5 });
    s += t(X(3) + 8, Y(0.1) - 12, 'Q', { cls: 'ta', fs: 14, a: 'start' }) + t(X(4.5), Y(0.1) - 6, 'V<sub>GSQ</sub> = 2 V', { cls: 'ta', fs: 11.5 }) + t(X(5), y1 + 18, 'V<sub>DS(INT)</sub>', { cls: 'tm', fs: 11 }) + t(x0 - 6, Y(0.25) + 4, 'I<sub>D(INT)</sub>', { cls: 'tm', fs: 11, a: 'end' });
    return s;
  });
  /* 12/15 甲班板書：Q1（貼著轉態點）、Q2（good）、Q3（貼著 V_DD） */
  def('q123', 330, () => {
    const G = ll(Object.assign({}, E, { vgs: [] })), { X, Y, y1 } = G; let s = G.s;
    const [vt, it] = trans(0.1, 1, 5, 20), q2 = (vt + 5) / 2, q3 = 4.6, i = v => (5 - v) / 20;
    s += qdot(X(vt), Y(it), 'ink') + t(X(vt) + 10, Y(it) - 10, 'Q<sub>1</sub>', { fs: 14, a: 'start' });
    s += qdot(X(q2), Y(i(q2))) + t(X(q2) + 10, Y(i(q2)) - 10, 'Q<sub>2</sub> good', { cls: 'ta', fs: 14, a: 'start' });
    s += qdot(X(q3), Y(i(q3)), 'ink') + t(X(q3) + 4, Y(i(q3)) - 14, 'Q<sub>3</sub>', { fs: 14, a: 'start' });
    const bar = (yy, c, a, b, lab, cls) => L(X(a), yy, X(b), yy, cls, 'stroke-width:3') + L(X(a), yy - 5, X(a), yy + 5, cls) + L(X(b), yy - 5, X(b), yy + 5, cls) + '<circle class="' + (cls === 'lna' ? 'acc' : 'ink') + '" cx="' + r1(X(c)) + '" cy="' + yy + '" r="3.5"/>' + t(X(vt) - 12, yy + 4, lab, { cls: cls === 'lna' ? 'ta' : 'tm', fs: 11, a: 'end' });
    s += bar(y1 + 26, vt, vt, vt + 0.2, 'Q<sub>1</sub>：往左就非飽和', 'ln') + bar(y1 + 44, q2, vt, 5, 'Q<sub>2</sub>：上下擺最大', 'lna') + bar(y1 + 62, q3, q3 - 0.4, 5, 'Q<sub>3</sub>：往右就截止', 'ln');
    s += L(X(vt), Y(it), X(vt), y1 + 62, 'ln2', 'stroke-dasharray:3 3') + L(X(5), y1, X(5), y1 + 62, 'ln2', 'stroke-dasharray:3 3');
    return s;
  });

  /* ═════════ 3-122～3-124 定電流源偏壓（參考） ═════════ */
  function ccs(full) {
    const x = 340, y = 132, xd = x + 20; let s = '';
    s += t(xd, 18, '+5 V') + term(xd, 26) + resV(xd, 26, y - 54) + t(xd + 14, 58, 'R<sub>D</sub>', { a: 'start' });
    s += nm(x, y) + dot(xd, y - 62) + L(xd, y - 62, xd + 70, y - 62) + term(xd + 73, y - 62) + t(xd + 80, y - 58, full ? 'v<sub>D</sub>' : 'V<sub>D</sub>', { cls: 'ta', a: 'start' });
    s += dot(xd, y + 62) + L(xd, y + 54, xd, y + 62) + (full ? '' : L(xd, y + 62, xd + 70, y + 62) + term(xd + 73, y + 62) + t(xd + 80, y + 66, 'V<sub>S</sub>', { cls: 'ta', a: 'start' }));
    s += isrc(xd, y + 62, 262, 'I<sub>Q</sub>') + term(xd, 262) + t(xd, 282, '−5 V');
    if (full) {
      s += L(x - 44, y + 14, 200, y + 14) + dot(200, y + 14) + resV(200, y + 14, 240) + gnd(200, 240) + t(186, 200, 'R<sub>G</sub>', { a: 'end' }) + L(200, y + 14, 110, y + 14) + vsrc(110, y + 14, 240, 'v<sub>i</sub>', true) + gnd(110, 240);
      s += L(xd, y + 62, 470, y + 62) + capV(470, y + 62, 240) + gnd(470, 240) + t(488, 200, 'C<sub>S</sub>', { a: 'start' });
    } else {
      s += L(x - 44, y + 14, 240, y + 14) + gnd(240, y + 14) + t(x - 30, y + 46, 'V<sub>GS</sub>', { cls: 'ta', fs: 12 }) + t(x - 52, y + 6, '+', { fs: 12 });
      s += t(130, 120, 'I<sub>DQ</sub> = 250 μA', { cls: 'ta' }) + t(130, 142, 'V<sub>D</sub> = 2.5 V', { cls: 'ta' }) + t(130, 172, 'V<sub>TN</sub> = 0.8 V', { cls: 'tm', fs: 12 }) + t(130, 192, 'k′<sub>n</sub> = 80 μA/V<sup>2</sup>、W/L = 3', { cls: 'tm', fs: 12 });
    }
    return s;
  }
  def('ccsA', 300, () => ccs(true) + t(560, 150, '(a) CS 電路', { cls: 'tm', fs: 12.5 }) + t(560, 170, '定電流源 I<sub>Q</sub> 偏壓', { cls: 'tm', fs: 12.5 }));
  def('ccsB', 300, () => ccs(false) + t(560, 280, '(b) 直流等效電路', { cls: 'tm', fs: 12.5 }));

  /* ═════════ 3-125～3-130 增強型負載（參考） ═════════ */
  const tied = (x, y) => nm(x, y) + L(x - 44, y + 14, x - 64, y + 14) + L(x - 64, y + 14, x - 64, y - 62) + L(x - 64, y - 62, x + 20, y - 62) + dot(x + 20, y - 62);   /* G 接 D */
  def('eload', 270, () => {
    let s = t(160, 18, 'V<sub>DD</sub>') + term(160, 26) + L(160, 26, 160, 66) + tied(140, 120) + L(160, 66, 160, 66) + L(160, 174, 160, 196) + gnd(160, 196);
    s += A(186, 40, 186, 62, 'lna') + t(194, 54, 'i<sub>D</sub>', { cls: 'ta', a: 'start', fs: 12 }) + t(186, 130, 'v<sub>DS</sub>', { cls: 'ta', a: 'start', fs: 12 }) + t(100, 172, 'v<sub>GS</sub>', { cls: 'ta', fs: 12 }) + t(60, 236, 'K<sub>n</sub> = 1 mA/V<sup>2</sup>、V<sub>TN</sub> = 1 V', { cls: 'tm', fs: 12, a: 'start' });
    const G = axes(330, 24, 270, 196, 5.2, 10.5, 'v<sub>DS</sub> (V)', 'i<sub>D</sub> (mA)'), { X, Y } = G; s += G.s;
    const a = [], b = []; for (let k = 0; k <= 50; k++) { const v = k / 50 * 5; if (v * v <= 10.3) a.push([X(v), Y(v * v)]); if (v >= 1) b.push([X(v), Y((v - 1) ** 2)]); }
    s += poly(a, 'ln2', 'stroke-dasharray:5 4;stroke-width:1.6') + poly(b, 'lna', 'stroke-width:2.6') + t(X(1), Y(0) + 16, 'V<sub>TN</sub>', { cls: 'tm', fs: 11 });
    s += t(X(2.2), Y(9.6), 'v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>', { cls: 'tm', fs: 11 }) + t(X(5.2), Y(2.9), 'i<sub>D</sub> = K<sub>n</sub>(v<sub>DS</sub> − V<sub>TN</sub>)<sup>2</sup>', { cls: 'ta', fs: 11, a: 'end' }) + t(X(5.2), Y(1.4), '非線性電阻', { cls: 'ta', fs: 12, a: 'end' });
    return s;
  });
  /* Fig 3.36：M_L（負載）疊在 M_D（驅動）上 */
  function einv(o) {
    o = o || {}; const x = 300, yL = 92, yD = 222, xd = x + 20; let s = '';
    s += t(xd, 16, 'V<sub>DD</sub> = 5 V') + term(xd, 24) + L(xd, 24, xd, yL - 62) + tied(x, yL) + dot(xd, yL + 66) + L(xd, yL + 54, xd, yD - 54) + L(xd, yL + 66, xd + 90, yL + 66) + term(xd + 93, yL + 66) + t(xd + 100, yL + 70, 'V<sub>O</sub>', { cls: 'ta', a: 'start' });
    s += nm(x, yD) + L(x - 44, yD + 14, x - 110, yD + 14) + term(x - 113, yD + 14) + t(x - 120, yD + 18, 'V<sub>I</sub>', { cls: 'ta', a: 'end' }) + L(xd, yD + 54, xd, yD + 66) + gnd(xd, yD + 66);
    s += t(xd + 16, yL + 4, 'M<sub>L</sub>', { a: 'start', fs: 14 }) + t(xd + 16, yD + 4, 'M<sub>D</sub>', { a: 'start', fs: 14 }) + t(xd + 58, yL + 4, 'Load（' + (o.mL || '永遠飽和') + '）', { cls: 'tm', fs: 12, a: 'start' }) + t(xd + 58, yD + 4, 'Driver' + (o.mD ? '（' + o.mD + '）' : ''), { cls: o.mD ? 'ta' : 'tm', fs: 12, a: 'start' });
    s += A(xd + 34, 30, xd + 34, 54, 'lna') + t(xd + 42, 46, 'I<sub>DL</sub>', { cls: 'ta', fs: 12, a: 'start' }) + A(xd + 34, yL + 74, xd + 34, yL + 96, 'lna') + t(xd + 42, yL + 90, 'I<sub>DD</sub>', { cls: 'ta', fs: 12, a: 'start' });
    s += t(x - 90, yL + 40, 'V<sub>GSL</sub> = V<sub>DSL</sub>', { cls: 'tm', fs: 11.5, a: 'end' }) + t(x - 52, yD + 46, 'V<sub>GSD</sub> = V<sub>I</sub>', { cls: 'tm', fs: 11.5, a: 'end' }) + t(xd + 58, yD + 26, 'V<sub>DSD</sub> = V<sub>O</sub>', { cls: 'tm', fs: 11.5, a: 'start' });
    return s;
  }
  def('eInv', 300, () => einv());
  def('eInv5', 300, () => einv({ mD: '非飽和' }) + t(90, 60, 'V<sub>I</sub> = 5 V', { cls: 'ta', fs: 14, a: 'start' }) + t(90, 82, '輸入大 → 輸出低', { cls: 'tm', fs: 12, a: 'start' }));
  def('eInv15', 300, () => einv({ mD: '飽和' }) + t(90, 60, 'V<sub>I</sub> = 1.5 V', { cls: 'ta', fs: 14, a: 'start' }) + t(90, 82, '輸入小 → 電流小', { cls: 'tm', fs: 12, a: 'start' }));

  /* Ex 3.9 參數的 VTC：K_nD = 50、K_nL = 10 μA/V²、V_TN = 1 V、V_DD = 5 V */
  const KR = 5, VIt = (5 - 1 + 1 * (1 + Math.sqrt(KR))) / (1 + Math.sqrt(KR));
  const voE = vi => { if (vi <= 1) return 4; if (vi <= VIt) return 4 - Math.sqrt(KR) * (vi - 1);
    const A_ = 6, B_ = -(10 * (vi - 1) + 8), C_ = 16; return (-B_ - Math.sqrt(B_ * B_ - 4 * A_ * C_)) / (2 * A_); };
  const modeE = vi => vi <= 1 ? '截止' : vi <= VIt ? '飽和' : '非飽和';
  function vtcE(mark) {
    const G = axes(110, 24, 440, 200, 5.3, 4.6, 'V<sub>I</sub> (V)', 'V<sub>O</sub> (V)'), { X, Y } = G; let s = G.s, pts = [];
    for (let k = 0; k <= 120; k++) { const v = k / 120 * 5; pts.push([X(v), Y(voE(v))]); }
    s += poly(pts, 'lna', 'stroke-width:2.8');
    s += L(X(1), Y(0), X(1), Y(4.3), 'ln2', 'stroke-dasharray:4 3') + L(X(VIt), Y(0), X(VIt), Y(4.3), 'ln2', 'stroke-dasharray:4 3');
    s += t(X(0.5), Y(0) + 34, 'M<sub>D</sub> cutoff', { cls: 'tm', fs: 11.5 }) + t(X((1 + VIt) / 2), Y(0) + 34, 'M<sub>D</sub> Sat.', { cls: 'tm', fs: 11.5 }) + t(X(3.7), Y(0) + 34, 'M<sub>D</sub> non-sat.', { cls: 'tm', fs: 11.5 });
    s += t(X(1), Y(0) + 16, '1', { cls: 'tm', fs: 11 }) + t(X(VIt), Y(0) + 16, 'V<sub>It</sub> = 2.24', { cls: 'ta', fs: 11 }) + t(X(5), Y(0) + 16, '5', { cls: 'tm', fs: 11 }) + t(X(0) - 6, Y(4) + 4, '4', { cls: 'tm', fs: 11, a: 'end' });
    s += t(X(0.5), Y(4) - 10, 'V<sub>O</sub> = V<sub>DD</sub> − V<sub>TNL</sub> = 4 V', { cls: 'ta', fs: 11.5, a: 'start' });
    (mark || []).forEach(v => { const o = voE(v); s += qdot(X(v), Y(o)) + t(X(v) + 8, Y(o) - 10, '(' + v + ', ' + o.toFixed(o < 1 ? 3 : 2) + ')', { cls: 'ta', fs: 11.5, a: 'start' }); });
    return s;
  }
  def('vtcE', 270, () => vtcE([1.5, 5]));
  /* 3-136：電阻負載反相器的 VTC（Example 3.3 數字：K_n = 0.1、R_D = 20 kΩ、V_DD = 5 V） */
  const voR = vi => qOf(vi)[0];
  def('vtcR', 270, () => {
    const G = axes(110, 24, 440, 200, 5.3, 5.4, 'v<sub>I</sub> = v<sub>GS</sub> (V)', 'v<sub>O</sub> = v<sub>DS</sub> (V)'), { X, Y } = G; let s = G.s, pts = [];
    for (let k = 0; k <= 120; k++) { const v = k / 120 * 5; pts.push([X(v), Y(voR(v))]); }
    s += poly(pts, 'lna', 'stroke-width:2.8');
    let vb = 1; for (let k = 0; k < 400; k++) { const v = 1 + k * 0.01; if (qOf(v)[2] === 'n') { vb = v; break; } }
    s += L(X(1), Y(0), X(1), Y(5.2), 'ln2', 'stroke-dasharray:4 3') + L(X(vb), Y(0), X(vb), Y(5.2), 'ln2', 'stroke-dasharray:4 3');
    s += t(X(0.5), Y(0) + 34, 'cutoff', { cls: 'tm', fs: 11.5 }) + t(X((1 + vb) / 2), Y(0) + 34, 'Sat. region', { cls: 'tm', fs: 11.5 }) + t(X(3.8), Y(0) + 34, 'non-sat. region', { cls: 'tm', fs: 11.5 });
    s += t(X(0.4), Y(5) - 10, 'v<sub>GS</sub> 很小、v<sub>DS</sub> 很大', { cls: 'ta', fs: 11.5, a: 'start' }) + t(X(5), Y(voR(5)) - 14, 'v<sub>GS</sub> 很大、v<sub>DS</sub> 很小', { cls: 'ta', fs: 11.5, a: 'end' });
    return s;
  });

  /* ═════════ 3-137～3-139 NMOS 反相器 ═════════ */
  function inv(o) {
    o = o || {}; const x = 330, y = 150, xd = x + 20; let s = '';
    s += t(xd, 18, 'V<sub>DD</sub>') + term(xd, 26) + resV(xd, 26, y - 54, o.on ? 'lna' : 'ln') + t(xd + 14, 62, 'R<sub>D</sub>', { a: 'start' }) + nm(x, y) + dot(xd, y - 62) + L(xd, y - 54, xd, y - 62) + L(xd, y - 62, xd + 80, y - 62) + term(xd + 83, y - 62) + t(xd + 90, y - 58, 'v<sub>O</sub>', { cls: 'ta', a: 'start' });
    s += L(x - 44, y + 14, x - 110, y + 14) + term(x - 113, y + 14) + t(x - 120, y + 18, 'v<sub>I</sub>', { cls: 'ta', a: 'end' }) + L(xd, y + 54, xd, y + 70) + gnd(xd, y + 70);
    s += t(xd + 22, y + 6, 'v<sub>DS</sub>', { cls: 'tm', fs: 12, a: 'start' }) + t(x - 34, y + 50, 'v<sub>GS</sub>', { cls: 'tm', fs: 12 });
    if (o.on) s += A(xd + 44, 34, xd + 44, y + 40, 'lna') + t(xd + 52, 110, 'i<sub>D</sub>', { cls: 'ta', a: 'start' });
    if (o.off) s += L(x - 8, y - 10, x + 30, y + 26, 'ln', 'stroke-width:2.4') + L(x + 30, y - 10, x - 8, y + 26, 'ln', 'stroke-width:2.4');
    return s;
  }
  def('inv', 270, () => inv() + t(560, 230, 'Fig 3.45', { cls: 'tm', fs: 12 }));
  def('invOff', 270, () => inv({ off: true }) + t(130, 70, 'v<sub>I</sub> = 0 &lt; V<sub>TN</sub>', { cls: 't', fs: 14 }) + t(130, 94, '截止：i<sub>D</sub> = 0', { cls: 'tm', fs: 12.5 }) + t(560, 70, 'v<sub>O</sub> = V<sub>DD</sub>', { cls: 'ta', fs: 15 }));
  def('invOn', 270, () => inv({ on: true }) + t(130, 70, 'v<sub>I</sub> = V<sub>DD</sub>', { cls: 'ta', fs: 14 }) + t(130, 94, '非飽和：i<sub>D</sub> 最大', { cls: 'tm', fs: 12.5 }) + t(560, 70, 'v<sub>O</sub> 很小（趨近 0）', { cls: 'ta', fs: 14 }));
  def('invSw', 230, () => {
    let s = t(110, 20, 'V<sub>CC</sub>') + term(110, 28) + resV(110, 28, 96) + t(124, 64, 'R', { a: 'start' }) + dot(110, 104) + L(110, 96, 110, 104) + L(110, 104, 190, 104) + term(193, 104) + t(200, 108, 'v<sub>O</sub>', { cls: 'ta', a: 'start' });
    s += L(110, 104, 110, 136) + L(110, 136, 128, 168) + L(110, 172, 110, 196) + dot(110, 172) + gnd(110, 196) + t(140, 160, 'S', { a: 'start' }) + R(80, 128, 62, 52, 'none', 'fill:none;stroke:var(--s-ink3);stroke-dasharray:4 3') + L(40, 152, 82, 152, 'ln', 'stroke-dasharray:4 3') + t(40, 144, 'v<sub>I</sub>', { cls: 'ta', a: 'start' });
    s += t(300, 120, '=', { fs: 30 });
    s += t(470, 20, 'V<sub>DD</sub>') + term(470, 28) + resV(470, 28, 70) + t(484, 52, 'R<sub>D</sub>', { a: 'start' }) + nm(450, 124, { sc: 1 }) + dot(470, 70) + L(470, 70, 550, 70) + term(553, 70) + t(560, 74, 'v<sub>O</sub>', { cls: 'ta', a: 'start' }) + L(406, 138, 370, 138) + term(367, 138) + t(360, 142, 'v<sub>I</sub>', { cls: 'ta', a: 'end' }) + L(470, 178, 470, 190) + gnd(470, 190);
    s += t(320, 222, '電晶體開關：高速、高可靠度（相較機械式開關）', { cls: 'tm', fs: 12.5 });
    return s;
  });

  /* ═════════ 3-140、3-141 NOR 閘（Fig 3.46） ═════════ */
  function nor(v1, v2, vo) {
    const x1 = 240, x2 = 430, y = 190, top = 26; let s = '';
    s += t(335, top - 8, 'V<sub>DD</sub> = 5 V') + term(335, top) + resV(335, top, 96, v1 || v2 ? 'lna' : 'ln') + t(349, 64, 'R<sub>D</sub>', { a: 'start' }) + t(321, 64, 'I<sub>R</sub>', { cls: 'ta', a: 'end', fs: 12 });
    s += L(x1 + 20, 110, x2 + 20, 110) + L(335, 96, 335, 110) + dot(335, 110) + L(x2 + 20, 110, x2 + 90, 110) + term(x2 + 93, 110) + t(x2 + 96, 96, 'V<sub>O</sub>' + (vo != null ? ' = ' + vo : ''), { cls: 'ta', a: 'end' });
    [[x1, v1, 'M<sub>1</sub>', 'V<sub>1</sub>'], [x2, v2, 'M<sub>2</sub>', 'V<sub>2</sub>']].forEach(([x, v, m, vn]) => {
      s += L(x + 20, 110, x + 20, y - 54) + nm(x, y) + L(x + 20, y + 54, x + 20, 262) + L(x - 44, y + 14, x - 74, y + 14) + term(x - 77, y + 14) + t(x - 82, y + 18, vn + (v == null ? '' : ' = ' + (v ? '5' : '0')), { cls: 'ta', a: 'end', fs: 12.5 }) + t(x + 34, y + 4, m, { a: 'start', fs: 13 });
      if (v === 0) s += L(x - 8, y - 12, x + 30, y + 24, 'ln', 'stroke-width:2.2') + L(x + 30, y - 12, x - 8, y + 24, 'ln', 'stroke-width:2.2');
      if (v === 1) s += A(x + 64, y - 50, x + 64, y + 40, 'lna');
    });
    s += L(x1 + 20, 262, x2 + 20, 262) + gnd(335, 262);
    return s;
  }
  def('nor', 290, () => nor(null, null) + t(110, 280, 'Fig 3.46 two-input NMOS NOR', { cls: 'tm', fs: 11.5, a: 'start' }));
  def('nor00', 290, () => nor(0, 0, 'V<sub>DD</sub>（High）'));
  def('nor10', 290, () => nor(1, 0, '0.29 V（Low）'));
  def('nor01', 290, () => nor(0, 1, '0.29 V（Low）'));
  def('nor11', 290, () => nor(1, 1, '0.147 V（Low）'));
  K.F4nor = nor;

  /* ═════════ 3-143 CMOS 反相器 ═════════ */
  def('cmos', 300, () => {
    const x = 320, yP = 92, yN = 214, xd = x + 20; let s = '';
    s += t(xd, 16, 'V<sub>DD</sub>') + term(xd, 24) + L(xd, 24, xd, yP - 54) + sym(x, yP, 'ep', { lab: false }) + L(xd, yP + 54, xd, yN - 54) + dot(xd, 153) + L(xd, 153, xd + 90, 153) + term(xd + 93, 153) + t(xd + 100, 157, 'V<sub>O</sub>', { cls: 'ta', a: 'start' });
    s += sym(x, yN, 'en', { lab: false }) + L(xd, yN + 54, xd, yN + 62) + gnd(xd, yN + 62);
    s += L(x - 44, yP + 14, x - 80, yP + 14) + L(x - 80, yP + 14, x - 80, yN + 14) + L(x - 44, yN + 14, x - 80, yN + 14) + dot(x - 80, 153) + L(x - 80, 153, x - 140, 153) + term(x - 143, 153) + t(x - 150, 157, 'V<sub>I</sub>', { cls: 'ta', a: 'end' });
    s += t(xd + 18, yP + 4, 'M<sub>P</sub>', { a: 'start', fs: 14 }) + t(xd + 18, yN + 4, 'M<sub>N</sub>', { a: 'start', fs: 14 });
    s += t(90, 60, '輸入 1 → 輸出 0', { cls: 'ta', fs: 13, a: 'start' }) + t(90, 82, '輸入 0 → 輸出 1', { cls: 'ta', fs: 13, a: 'start' }) + t(520, 250, 'NMOS 與 PMOS 成對出現', { cls: 'tm', fs: 12 });
    return s;
  });

  /* ═════════ 3-145～3-147 小訊號放大器（Fig 3.47） ═════════ */
  def('amp347', 300, () => {
    let s = cs({ div: true });
    s += L(230, 154, 196, 154) + L(196, 142, 196, 166, 'ln', 'stroke-width:2.4') + L(188, 142, 188, 166, 'ln', 'stroke-width:2.4') + t(192, 134, 'C<sub>C</sub>', { fs: 12 }) + L(188, 154, 110, 154);
    s += vsrc(110, 154, 250, 'v<sub>i</sub>', true) + L(110, 250, 230, 250);
    s += dot(400, 86) + L(400, 86, 470, 86) + term(473, 86) + t(480, 90, 'v<sub>O</sub>', { a: 'start' });
    s += t(560, 196, 'C<sub>C</sub>：隔離 v<sub>i</sub> 的直流', { cls: 'tm', fs: 12 }) + t(560, 216, 'R<sub>1</sub>、R<sub>2</sub>、R<sub>D</sub>：決定 Q', { cls: 'tm', fs: 12 });
    return s;
  });
  def('ampLL', 300, () => {
    const vq = 2, dv = 0.22, G = ll(Object.assign({}, E, { vgs: [vq - dv, vq, vq + dv], hiV: vq })), { X, Y, x0, y1 } = G; let s = G.s;
    const qs = [vq - dv, vq, vq + dv].map(v => qOf(v));
    qs.forEach(([a, b], k) => { s += (k === 1 ? qdot(X(a), Y(b)) : hol(X(a), Y(b))) + L(X(a), Y(b), X(a), y1, 'ln2', 'stroke-dasharray:3 3') + L(x0, Y(b), X(a), Y(b), 'ln2', 'stroke-dasharray:3 3'); });
    s += t(X(qs[2][0]), y1 + 18, 'V<sub>DS</sub><sup>−</sup>', { cls: 'tm', fs: 11 }) + t(X(qs[1][0]), y1 + 18, 'V<sub>DSQ</sub>', { cls: 'ta', fs: 11 }) + t(X(qs[0][0]), y1 + 18, 'V<sub>DS</sub><sup>+</sup>', { cls: 'tm', fs: 11 });
    s += t(x0 - 6, Y(qs[2][1]) + 4, 'I<sub>DQ</sub><sup>+</sup>', { cls: 'tm', fs: 11, a: 'end' }) + t(x0 - 6, Y(qs[1][1]) + 4, 'I<sub>DQ</sub>', { cls: 'ta', fs: 11, a: 'end' }) + t(x0 - 6, Y(qs[0][1]) + 6, 'I<sub>DQ</sub><sup>−</sup>', { cls: 'tm', fs: 11, a: 'end' });
    let w = ''; for (let k = 0; k <= 40; k++) { const u = k / 40, xx = X(4.15) + u * 70, yy = Y(qs[1][1]) - Math.sin(u * 2 * Math.PI) * (Y(qs[1][1]) - Y(qs[2][1])); w += (k ? ' L' : 'M') + r1(xx) + ' ' + r1(yy); }
    s += P(w, 'lna', 'fill:none;stroke-width:2') + t(X(4.6), Y(0.21), 'v<sub>i</sub> = V<sub>i</sub> sin ωt', { cls: 'ta', fs: 12 }) + t(X(4.6), Y(0.21) + 18, 'Q 沿負載線上下走', { cls: 'tm', fs: 11.5 });
    s += t(X(5.15), Y(qs[2][1]) - 4, 'V<sub>GS</sub><sup>+</sup>', { cls: 'tm', fs: 10.5, a: 'start' }) + t(X(5.15), Y(qs[0][1]) + 4, 'V<sub>GS</sub><sup>−</sup>', { cls: 'tm', fs: 10.5, a: 'start' });
    return s;
  });

  /* ═════════ 3-148 多級放大器方塊 ═════════ */
  def('stage2', 190, () => {
    let s = L(40, 70, 170, 70) + L(40, 140, 170, 140) + term(40, 70) + term(40, 140) + t(28, 110, 'v<sub>i</sub>', { cls: 'ta', a: 'end' });
    s += box(170, 52, 120, 106, '', 'accw') + t(230, 98, 'Stage 1', { fs: 14 }) + t(230, 120, 'A<sub>V1</sub>', { cls: 'ta', fs: 14 });
    s += L(290, 70, 380, 70) + L(290, 140, 380, 140) + box(380, 52, 120, 106, '', 'accw') + t(440, 98, 'Stage 2', { fs: 14 }) + t(440, 120, 'A<sub>V2</sub>', { cls: 'ta', fs: 14 });
    s += L(500, 70, 600, 70) + L(500, 140, 600, 140) + term(600, 70) + term(600, 140) + t(612, 110, 'v<sub>o</sub>', { cls: 'ta', a: 'start' });
    s += A(120, 170, 166, 150, 'ln') + t(110, 184, 'R<sub>i1</sub>', { fs: 12 }) + A(340, 170, 294, 150, 'ln') + t(330, 184, 'R<sub>o1</sub>', { fs: 12 }) + A(336, 170, 376, 150, 'ln') + t(366, 184, 'R<sub>i2</sub>', { fs: 12 }) + A(550, 170, 504, 150, 'ln') + t(560, 184, 'R<sub>o2</sub>', { fs: 12 });
    s += t(335, 28, 'A<sub>v</sub> = A<sub>V1</sub> × A<sub>V2</sub>（各級增益的乘積）', { cls: 'ta', fs: 13 });
    return s;
  });

  /* ═════════ 3-149～3-154 兩級串接 Design Example 3.17（直流） ═════════ */
  def('casc', 330, () => {
    const top = 34, bot = 296, x1 = 250, x2 = 450, y = 170; let s = '';
    s += L(80, top, 560, top) + t(320, top - 12, 'V<sup>+</sup> = 5 V') + term(320, top) + L(80, bot, 560, bot) + t(320, bot + 22, 'V<sup>−</sup> = −5 V') + term(320, bot);
    s += resV(80, top, y + 14) + t(66, 100, 'R<sub>1</sub>', { a: 'end' }) + resV(80, y + 14, bot) + t(66, 240, 'R<sub>2</sub>', { a: 'end' }) + dot(80, y + 14) + L(80, y + 14, x1 - 44, y + 14) + t(96, y + 6, 'V<sub>G1</sub>', { cls: 'tm', fs: 11.5, a: 'start' });
    s += resV(x1 + 20, top, y - 54) + t(x1 + 34, 80, 'R<sub>D1</sub>', { a: 'start' }) + nm(x1, y) + resV(x1 + 20, y + 54, bot) + t(x1 + 34, 262, 'R<sub>S1</sub>', { a: 'start' }) + t(x1 - 6, y - 30, 'M<sub>1</sub>', { a: 'end', fs: 13 });
    s += dot(x1 + 20, y - 62) + L(x1 + 20, y - 62, x2 - 64, y - 62) + L(x2 - 64, y - 62, x2 - 64, y + 14) + L(x2 - 64, y + 14, x2 - 44, y + 14) + t(x1 + 30, y - 70, 'V<sub>D1</sub> = V<sub>G2</sub>', { cls: 'tm', fs: 11.5, a: 'start' });
    s += L(x2 + 20, top, x2 + 20, y - 54) + nm(x2, y) + resV(x2 + 20, y + 54, bot) + t(x2 + 34, 262, 'R<sub>S2</sub>', { a: 'start' }) + t(x2 - 6, y - 30, 'M<sub>2</sub>', { a: 'end', fs: 13 }) + dot(x2 + 20, y + 62) + t(x2 + 30, y + 74, 'V<sub>S2</sub>', { cls: 'tm', fs: 11.5, a: 'start' });
    s += A(x1 + 46, y - 46, x1 + 46, y + 40, 'lna') + t(x1 + 52, y - 4, '0.2 mA', { cls: 'ta', fs: 12, a: 'start' }) + t(x1 + 52, y + 14, 'V<sub>DS</sub> = 6 V', { cls: 'ta', fs: 11.5, a: 'start' });
    s += A(x2 + 46, y - 46, x2 + 46, y + 40, 'lna') + t(x2 + 52, y - 4, '0.5 mA', { cls: 'ta', fs: 12, a: 'start' }) + t(x2 + 52, y + 14, 'V<sub>DS</sub> = 6 V', { cls: 'ta', fs: 11.5, a: 'start' });
    return s;
  });

  /* ═════════ 3-155～3-161 疊接 Design Example 3.18（參考，直流） ═════════ */
  def('cascode', 340, () => {
    const top = 30, xr = 120, x = 330, y2 = 110, y1 = 222, xd = x + 20; let s = '';
    s += L(xr, top, xd, top) + t(235, top - 10, 'V<sup>+</sup> = 5 V') + term(235, top);
    s += resV(xr, top, y2 + 14) + t(xr - 14, 70, 'R<sub>1</sub>', { a: 'end' }) + dot(xr, y2 + 14) + L(xr, y2 + 14, x - 44, y2 + 14) + resV(xr, y2 + 14, y1 + 14) + t(xr - 14, 180, 'R<sub>2</sub>', { a: 'end' }) + dot(xr, y1 + 14) + L(xr, y1 + 14, x - 44, y1 + 14) + resV(xr, y1 + 14, 312) + t(xr - 14, 276, 'R<sub>3</sub>', { a: 'end' }) + gnd(xr, 312);
    s += t(xr + 16, y2 + 6, 'V<sub>G2</sub>', { cls: 'tm', fs: 11.5, a: 'start' }) + t(xr + 16, y1 + 6, 'V<sub>G1</sub>', { cls: 'tm', fs: 11.5, a: 'start' });
    s += resV(xd, top, y2 - 54) + t(xd + 14, 44, 'R<sub>D</sub>', { a: 'start' }) + nm(x, y2) + L(xd, y2 + 54, xd, y1 - 54) + nm(x, y1) + resV(xd, y1 + 54, 318) + t(xd + 14, 300, 'R<sub>S</sub> = 10 kΩ', { a: 'start', fs: 12 }) + term(xd, 318) + t(xd, 334, 'V<sup>−</sup> = −5 V', { fs: 12 });
    s += t(xd + 16, y2 + 4, 'M<sub>2</sub>（CG）', { a: 'start', fs: 13 }) + t(xd + 16, y1 + 4, 'M<sub>1</sub>（CS）', { a: 'start', fs: 13 }) + dot(xd, y2 - 54) + t(xd - 10, y2 - 58, 'V<sub>D2</sub>', { cls: 'tm', fs: 11.5, a: 'end' }) + dot(xd, 166) + t(xd + 12, 170, 'V<sub>S2</sub>', { cls: 'tm', fs: 11.5, a: 'start' }) + dot(xd, y1 + 62) + t(xd + 12, y1 + 66, 'V<sub>S1</sub>', { cls: 'tm', fs: 11.5, a: 'start' });
    s += A(560, 60, 560, 290, 'lna') + t(572, 176, '0.4 mA', { cls: 'ta', fs: 12.5, a: 'start' }) + t(480, y2 + 34, 'V<sub>DS2</sub> = 2.5 V', { cls: 'ta', fs: 11.5 }) + t(480, y1 + 34, 'V<sub>DS1</sub> = 2.5 V', { cls: 'ta', fs: 11.5 });
    return s;
  });

  /* ── 名詞圖鑑 e38（PART 8）、e39（PART 9） ── */
  if (window.__TPIC) {
    const c = (tt, en, plain, rel, name) => ({ t: tt, en, plain, rel, svg: F[name]() });
    window.__TPIC.add({
      m_bdes: c('偏壓設計（由特性曲線）', 'bias design from curves', '先在特性曲線上選好 Q（讀出 V<sub>GSQ</sub>、V<sub>DSQ</sub>、I<sub>DQ</sub>），再回頭算 R<sub>1</sub>、R<sub>2</sub>、R<sub>D</sub>。', '方向：Q → 電阻', 'c111'),
      m_int: c('截距 I<sub>D(INT)</sub>、V<sub>DS(INT)</sub>', 'intercepts', '負載線碰兩個軸的點：令 V<sub>DS</sub> = 0 得 I<sub>D(INT)</sub> = V<sub>DD</sub>/R<sub>D</sub>；令 I<sub>D</sub> = 0 得 V<sub>DS(INT)</sub> = V<sub>DD</sub>。', '由外在電路（V<sub>DD</sub>、R<sub>D</sub>）決定', 'llInt'),
      m_cand: c('候選點', 'candidate Q-points', '負載線跟每一條特性曲線都有一個交點，全部都「可能」是 Q；V<sub>GSQ</sub> 決定是哪一個。', 'V<sub>GSQ</sub> 由輸入端分壓算', 'llCand'),
      m_ccs: c('定電流源偏壓', 'constant-current biasing', '源極下面接電流源 I<sub>Q</sub>，I<sub>D</sub> 被鎖成 I<sub>Q</sub>，k′<sub>n</sub> 飄了電流也不變（參考）。', 'I<sub>D</sub> = I<sub>Q</sub>', 'ccsB'),
      m_eload: c('增強型負載', 'enhancement load', '汲極接閘極的 NMOS：v<sub>DS</sub> = v<sub>GS</sub> 所以永遠飽和，當非線性電阻用（參考）。', 'i<sub>D</sub> = K<sub>n</sub>(v<sub>DS</sub> − V<sub>TN</sub>)<sup>2</sup>', 'eload'),
      m_vtc: c('電壓轉移特性', 'voltage transfer characteristic', '橫軸輸入、縱軸輸出。反相器：截止（輸出高）→ 飽和（斜坡，可以放大）→ 非飽和（輸出低）。', 'v<sub>O</sub>–v<sub>I</sub>', 'vtcR'),
      m_inv: c('NMOS 反相器', 'NMOS inverter', 'v<sub>I</sub> 低 → 截止、v<sub>O</sub> = V<sub>DD</sub>；v<sub>I</sub> 高 → 非飽和、v<sub>O</sub> 很小。就是一個由 v<sub>I</sub> 控制的開關。', '輸入高 ⇒ 輸出低', 'inv'),
      m_nor: c('NOR 閘', 'NOR logic gate', '兩顆 NMOS 並聯：只要有一個輸入是高，那顆就導通（非飽和）把 V<sub>O</sub> 拉低。', '00 → High，其他 → Low', 'nor'),
      m_cmos: c('CMOS 反相器', 'CMOS inverter', 'PMOS 在上當負載、NMOS 在下，閘極接一起。輸入 1 → 輸出 0，輸入 0 → 輸出 1。', 'NMOS 與 PMOS 成對', 'cmos'),
      m_cc: c('耦合電容 C<sub>C</sub>', 'coupling capacitor', '隔離 v<sub>i</sub> 中的直流成分，把交流訊號耦合到閘極，不影響偏壓。', '直流擋、交流過', 'amp347'),
      m_multi: c('多級放大器', 'multistage amplifier', '一級接一級：總增益＝各級相乘；還能調整整體的輸入、輸出阻抗。', 'A<sub>v</sub> = A<sub>V1</sub>A<sub>V2</sub>', 'stage2'),
      m_casc: c('串接（CS + CD）', 'cascade', 'CS 放大電壓（增益高、輸出阻抗大），後面接 CD 電壓隨耦（A<sub>v</sub> ≈ 1、輸出阻抗低）。', 'Fig 3.52', 'casc')
    }, { e38: ['m_bdes', 'm_int', 'm_cand', 'm_ccs', 'm_eload', 'm_vtc'], e39: ['m_inv', 'm_nor', 'm_cmos', 'm_cc', 'm_multi', 'm_casc'] }, { '截距': 'm_int', '定電流源偏壓': 'm_ccs', '增強型負載': 'm_eload', '電壓轉移特性': 'm_vtc', '反相器': 'm_inv', '邏輯閘': 'm_nor', 'CMOS': 'm_cmos', '耦合電容': 'm_cc', '多級放大器': 'm_multi', '串接': 'm_casc' });
  }
  K.F4 = { voE, VIt, modeE, voR, vtcE, nor, inv, einv, axes, poly, resV, resH, gnd, dot, term, hol, circ, isrc, vsrc, dsrc, capH, capV, bat, nm, box, t };
  if (document.readyState !== 'loading' && K.mountFigs) K.mountFigs();
})();
