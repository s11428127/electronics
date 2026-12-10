/* ============================================================
   電子學 CH3 圖庫第二批（12/6，版型 v2）—— 掛到 __K3.F（內文用 <div class="tf-fig" data-k3="名稱">）
   交流兩種加法、R_DS(t)、空乏型 NMOS／PMOS（元件、偏壓、曲線）、CMOS 反相器、通道長度調變、
   小訊號模型、基板效應、為什麼要直流偏壓、共源極直流分析
   需要：story.js、ch3-kit.js（__K3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3; if (!K) return;
  const { mos, sym, iv, idOf, T, A, L, P, R, g, F, H } = K;
  const D = window.__Story && window.__Story.draw;
  const def = (n, h, fn) => { F[n] = fn; H[n] = h; };
  const r1 = v => Math.round(v * 10) / 10;
  const dim = s => '<g opacity=".28">' + s + '</g>';
  const xx = (x, y) => L(x - 7, y - 7, x + 7, y + 7, 'ln', 'stroke-width:2.4') + L(x - 7, y + 7, x + 7, y - 7, 'ln', 'stroke-width:2.4');
  /* 電阻（直／橫），電池，地，端點 */
  const resV = (x, y1, y2) => { const m = (y1 + y2) / 2, h = 34; let d = 'M' + x + ' ' + y1 + ' V' + (m - h / 2); for (let i = 0; i < 6; i++) d += ' L' + (x + (i % 2 ? -7 : 7)) + ' ' + r1(m - h / 2 + (i + 0.5) * h / 6); return P(d + ' L' + x + ' ' + (m + h / 2) + ' V' + y2, 'ln', 'fill:none'); };
  const resH = (x1, x2, y) => { const m = (x1 + x2) / 2, w = 34; let d = 'M' + x1 + ' ' + y + ' H' + (m - w / 2); for (let i = 0; i < 6; i++) d += ' L' + r1(m - w / 2 + (i + 0.5) * w / 6) + ' ' + (y + (i % 2 ? -7 : 7)); return P(d + ' L' + (m + w / 2) + ' ' + y + ' H' + x2, 'ln', 'fill:none'); };
  const gnd = (x, y) => L(x, y, x, y + 6) + L(x - 10, y + 6, x + 10, y + 6) + L(x - 6, y + 11, x + 6, y + 11) + L(x - 2, y + 16, x + 2, y + 16);
  const dot = (x, y) => '<circle class="ink" cx="' + x + '" cy="' + y + '" r="3"/>';
  const term = (x, y) => '<circle class="bgw" cx="' + x + '" cy="' + y + '" r="3.4"/>';
  const sine = (x0, y0, w, a, n, vert, cls) => { let d = ''; for (let i = 0; i <= 48; i++) { const t = i / 48, v = a * Math.sin(2 * Math.PI * n * t); d += (i ? ' L' : 'M') + (vert ? r1(x0 + v) + ' ' + r1(y0 + t * w) : r1(x0 + t * w) + ' ' + r1(y0 - v)); } return P(d, cls || 'lna', 'fill:none;stroke-width:2.2'); };
  /* 符號翻轉（PMOS 放在上面時 S 在上） */
  const flipY = (y, s) => '<g transform="translate(0,' + (2 * y) + ') scale(1,-1)">' + s + '</g>';

  /* ── 12/2 板書：E-PMOS（S 在上）、E-NMOS（D 在上）對照 ── */
  def('bdSym', 250, () => {
    let s = flipY(120, sym(200, 120, 'ep', { simple: true, lab: false })) +
      T(220, 52, 'S', { cls: 't', fs: 15 }) + T(220, 202, 'D', { cls: 't', fs: 15 }) + T(148, 112, 'G', { cls: 't', fs: 15, a: 'end' }) +
      A(258, 70, 258, 170, 'lna') + T(266, 124, 'i<sub>D</sub>', { cls: 'ta', fs: 13, a: 'start' }) + T(244, 64, 'h<sup>+</sup>', { cls: 'ta', fs: 13, a: 'start' }) +
      T(210, 236, 'E-PMOS：P-channel，S 在上', { cls: 'ta', fs: 13 });
    s += sym(430, 120, 'en', { simple: true }) +
      A(488, 70, 488, 170, 'lna') + T(496, 124, 'i<sub>D</sub>', { cls: 'ta', fs: 13, a: 'start' }) +
      A(470, 175, 470, 150, 'ln') + T(476, 186, 'e<sup>−</sup>', { cls: 'tm', fs: 13, a: 'start' }) +
      T(440, 236, 'E-NMOS：N-channel，D 在上', { cls: 't', fs: 13 });
    return s;
  });

  /* ── 3-28：兩種交流加法 ── */
  def('acTwo', 280, () => {
    let s = '';
    [[160, 'a'], [480, 'b']].forEach(([x, k]) => {
      s += sym(x, 110, 'en', { lab: false }) + T(x + 30, 54, 'D', { cls: 't', fs: 13, a: 'start' }) + T(x + 30, 178, 'S', { cls: 't', fs: 13, a: 'start' });
      s += L(x + 20, 164, x + 20, 184) + gnd(x + 20, 184);
      if (k === 'a') {
        s += L(x - 44, 124, x - 80, 124) + T(x - 84, 128, 'V<sub>GS</sub>（固定）', { cls: 'tm', fs: 12, a: 'end' });
        s += sine(x - 10, 34, 60, 6, 2, false) + T(x + 22, 22, 'V<sub>DS</sub> + v<sub>ds</sub>(t)', { cls: 'ta', fs: 12 });
        s += L(x + 60, 226, x + 140, 226, 'lna', 'stroke-width:2.4') + T(x + 100, 248, 'i<sub>D</sub> 不變（Δi<sub>D</sub> = 0）', { cls: 't', fs: 12.5 });
        s += T(x, 272, '(a) 固定 V<sub>GS</sub>、改變 V<sub>DS</sub>', { cls: 'ta', fs: 13 });
      } else {
        s += sine(x - 120, 124, 70, 6, 2, false) + T(x - 84, 104, 'V<sub>GS</sub> + v<sub>gs</sub>(t)', { cls: 'ta', fs: 12 }) + L(x - 50, 124, x - 44, 124);
        s += L(x + 20, 56, x + 20, 40) + T(x + 22, 30, 'V<sub>DS</sub>（固定）', { cls: 'tm', fs: 12 });
        s += sine(x + 60, 226, 80, 8, 2, false) + T(x + 100, 254, 'i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub>', { cls: 'ta', fs: 12.5 });
        s += T(x, 272, '(b) 固定 V<sub>DS</sub>、改變 V<sub>GS</sub>', { cls: 'ta', fs: 13 });
      }
      s += T(x + 100, 206, 'i<sub>D</sub>(t)', { cls: 'tm', fs: 11.5 });
    });
    return s;
  });
  /* ── 3-29：D–S 等效成一顆被 v_gs 控制的電阻 ── */
  def('rds', 250, () => {
    let s = sine(40, 120, 90, 14, 1, false) + T(85, 88, 'v<sub>gs</sub>(t)', { cls: 'ta', fs: 13 }) + P('M140 120 H230', 'lna', 'stroke-dasharray:6 5') + A(222, 120, 236, 120, 'lna');
    s += T(85, 160, '電場控制', { cls: 'tm', fs: 12 }) + T(85, 176, '等效電阻', { cls: 'tm', fs: 12 });
    s += P('M280 40 H400 V96 M400 144 V200 H280', 'ln', 'fill:none') + resV(280, 40, 200) + A(254, 150, 306, 88, 'lna') + T(262, 70, 'R<sub>DS</sub>(t)', { cls: 'ta', fs: 13, a: 'end' });
    s += L(386, 108, 414, 108) + L(392, 116, 408, 116, 'ln', 'stroke-width:3') + L(386, 124, 414, 124) + L(392, 132, 408, 132, 'ln', 'stroke-width:3') + T(422, 124, 'V<sub>DS</sub>（固定）', { cls: 'tm', fs: 12, a: 'start' });
    s += T(280, 30, 'D', { cls: 't', fs: 13 }) + T(280, 220, 'S', { cls: 't', fs: 13 }) + A(320, 90, 320, 160, 'lna') + T(328, 130, 'i<sub>D</sub>(t)', { cls: 'ta', fs: 12, a: 'start' });
    s += L(470, 170, 620, 170, 'ln2', 'stroke-dasharray:4 4') + sine(470, 170, 150, 14, 2, false) + T(545, 146, 'I<sub>DQ</sub> 上下擺', { cls: 'tm', fs: 12 });
    s += T(320, 244, 'i<sub>D</sub>(t) = V<sub>DS</sub> / R<sub>DS</sub>(t)：電阻在變 → 直流電壓推出交流電流', { cls: 't', fs: 13 });
    return s;
  });

  /* ── 空乏型 NMOS（12/2 板書）：元件剖面＋偏壓 ── */
  const dCross = (x, w, sub, q, tk, note, cls) => mos(x, 110, w, { sub, ch: tk === 0 ? 0 : 'dm', tk: tk || 1, gq: q, B: true, lead: 26, e: sub === 'p' && tk !== 0, h: sub === 'n' && tk !== 0 }) + T(x + w / 2, 268, note, { cls: cls || 't', fs: 12.5 });
  def('dnDev', 280, () => dCross(170, 300, 'p', '', 1, 'D-NMOS：n 通道「一開始就有」（v<sub>GS</sub> = 0 就能導通）', 'ta'));
  def('dnE', 280, () => dCross(170, 300, 'p', '+', 1.9, '增強模式：v<sub>GS</sub> &gt; 0 → 電子再吸過來 → 通道變厚', 'ta'));
  def('dnD', 280, () => dCross(170, 300, 'p', '−', 0.45, '空乏模式：V<sub>TN</sub> &lt; v<sub>GS</sub> &lt; 0 → 電子被推走 → 通道變薄'));
  def('dnOff', 280, () => dCross(170, 300, 'p', '−', 0, '截止：v<sub>GS</sub> ≤ V<sub>TN</sub>（&lt; 0）→ 通道被空乏光 → i<sub>D</sub> = 0'));
  def('dpDev', 280, () => dCross(170, 300, 'n', '', 1, 'D-PMOS：p 通道一開始就有（n 基板、p<sup>+</sup> 的 S、D）', 'ta'));
  def('dpE', 280, () => dCross(170, 300, 'n', '−', 1.9, '增強模式：v<sub>GS</sub> &lt; 0（v<sub>SG</sub> &gt; 0）→ 電洞再吸過來 → 變厚', 'ta'));
  def('dpD', 280, () => dCross(170, 300, 'n', '+', 0.45, '空乏模式：0 &lt; v<sub>GS</sub> &lt; V<sub>TP</sub> → 電洞被推走 → 變薄'));
  /* 偏壓電路（G 電池可正可負） */
  function biasD(type, gNeg, dNeg, glab, dlab) {
    const x = 330, y = 110, gy = y + 14, gn = y + 78, xb1 = x - 92, xb2 = x + 92;
    const bt = (bx, by, neg) => { const a = neg ? 6 : -6; return L(bx - 14, by + a, bx + 14, by + a) + L(bx - 8, by - a, bx + 8, by - a, 'ln', 'stroke-width:3.4'); };
    let s = sym(x, y, type, { lab: false, id: true }) + T(x + 13, y - 42, 'D', { cls: 't', fs: 15, a: 'end' }) + T(x + 13, y + 50, 'S', { cls: 't', fs: 15, a: 'end' }) + T(x - 34, y + 6, 'G', { cls: 't', fs: 15 });
    s += P('M' + (x - 44) + ' ' + gy + ' H' + xb1 + ' V' + (gy + 18) + ' M' + xb1 + ' ' + (gy + 30) + ' V' + gn + ' H' + xb2 + ' V' + (y + 28) + ' M' + xb2 + ' ' + (y + 16) + ' V' + (y - 54) + ' H' + (x + 20), 'ln', 'fill:none');
    s += P('M' + (x + 20) + ' ' + (y + 54) + ' V' + gn, 'ln', 'fill:none') + bt(xb1, gy + 24, gNeg) + bt(xb2, y + 22, dNeg) + gnd(x, gn);
    s += T(xb1 - 20, gy + 18, gNeg ? '−' : '+', { cls: 'ta', fs: 14, a: 'end' }) + T(xb1 - 20, gy + 40, gNeg ? '+' : '−', { cls: 'ta', fs: 14, a: 'end' }) + T(xb1 - 34, gy + 30, glab, { cls: 'ta', fs: 13, a: 'end' });
    s += T(xb2 + 20, y + 16, dNeg ? '−' : '+', { cls: 'ta', fs: 14, a: 'start' }) + T(xb2 + 20, y + 38, dNeg ? '+' : '−', { cls: 'ta', fs: 14, a: 'start' }) + T(xb2 + 34, y + 28, dlab, { cls: 'ta', fs: 13, a: 'start' });
    return s;
  }
  def('dnBiasE', 220, () => biasD('dn', false, false, 'v<sub>GS</sub> &gt; 0', 'v<sub>DS</sub> &gt; 0'));
  def('dnBiasD', 220, () => biasD('dn', true, false, 'V<sub>TN</sub> &lt; v<sub>GS</sub> &lt; 0', 'v<sub>DS</sub> &gt; 0'));
  def('dpBiasE', 220, () => biasD('dp', true, true, 'v<sub>GS</sub> &lt; 0', 'v<sub>DS</sub> &lt; 0'));
  def('dpBiasD', 220, () => biasD('dp', false, true, '0 &lt; v<sub>GS</sub> &lt; V<sub>TP</sub>', 'v<sub>DS</sub> &lt; 0'));
  /* D-NMOS 特性曲線：左＝輸入（轉移）特性、右＝輸出特性（K_n = 0.25、V_TN = −2 → I_DSS = 1 mA） */
  def('dnCurves', 290, () => {
    const Kn = 0.25, VT = -2, x0 = 40, w = 230, y0 = 30, h = 200, X = v => x0 + (v + 2.5) / 4 * w, Y = i => y0 + h - i / 2.6 * h;
    let s = A(x0 - 4, Y(0), x0 + w + 10, Y(0), 'ln') + A(X(0), Y(0) + 4, X(0), y0 - 8, 'ln') + T(x0 + w + 8, Y(0) + 18, 'v<sub>GS</sub>', { cls: 'tm', fs: 12, a: 'end' }) + T(X(0) + 6, y0, 'i<sub>D</sub>', { cls: 'tm', fs: 12, a: 'start' });
    let d = ''; for (let n = 0; n <= 40; n++) { const v = -2 + 3.3 * n / 40; d += (n ? ' L' : 'M') + r1(X(v)) + ' ' + r1(Y(Kn * (v - VT) ** 2)); }
    s += P(d, 'lna', 'fill:none;stroke-width:2.8') + L(x0, Y(1), X(0), Y(1), 'ln2', 'stroke-dasharray:4 4') + T(X(0) - 6, Y(1) - 6, 'I<sub>DSS</sub>', { cls: 'ta', fs: 12, a: 'end' });
    s += T(X(-2), Y(0) + 18, 'V<sub>TN</sub>（&lt; 0）', { cls: 't', fs: 11.5 }) + T(X(-1), y0 + 10, '空乏模式', { cls: 'tm', fs: 12 }) + T(X(-1), y0 + 26, 'v<sub>GS</sub> &lt; 0', { cls: 'ts', fs: 11 }) + T(X(0.75), y0 + 10, '增強模式', { cls: 'ta', fs: 12 }) + T(X(0.75), y0 + 26, 'v<sub>GS</sub> &gt; 0', { cls: 'ts', fs: 11 });
    s += T(x0 + w / 2, 276, '輸入特性（飽和區）', { cls: 't', fs: 13 });
    const C = iv(370, 30, 220, 200, { Kn, VT, vgs: [-1, 0, 1], vmax: 4, imax: 2.6, labs: ['v<sub>GS</sub> = −1', 'v<sub>GS</sub> = 0', 'v<sub>GS</sub> = +1'], hi: 1 });
    s += C.svg + T(480, 276, '輸出特性（i<sub>D</sub>–v<sub>DS</sub>）', { cls: 't', fs: 13 });
    return s;
  });

  /* ── CMOS 反相器（3-65） ── */
  function cmos(inHi) {
    const x = 300, yp = 100, yn = 210;
    const pm = flipY(yp, sym(x, yp, 'ep', { lab: false })), nm = sym(x, yn, 'en', { lab: false });
    let s = T(x + 20, 26, 'V<sub>DD</sub>', { cls: 't', fs: 13 }) + L(x + 20, 34, x + 20, yp - 54) + L(x + 20, yp + 54, x + 20, yn - 54) + L(x + 20, yn + 54, x + 20, 276) + gnd(x + 20, 276);
    s += T(x + 32, yp - 40, 'S', { cls: 'ts', fs: 11, a: 'start' }) + T(x + 32, yp + 48, 'D', { cls: 'ts', fs: 11, a: 'start' }) + T(x + 32, yn - 40, 'D', { cls: 'ts', fs: 11, a: 'start' }) + T(x + 32, yn + 48, 'S', { cls: 'ts', fs: 11, a: 'start' });
    s += (inHi ? dim(pm) + xx(x + 4, yp) : pm) + (inHi ? nm : dim(nm) + xx(x + 4, yn));
    s += T(x - 64, yp - 26, 'PMOS', { cls: inHi ? 'ts' : 'ta', fs: 12 }) + T(x - 64, yn + 38, 'NMOS', { cls: inHi ? 'ta' : 'ts', fs: 12 });
    s += P('M' + (x - 44) + ' ' + (yp - 14) + ' H' + (x - 90) + ' V' + (yn + 14) + ' H' + (x - 44), 'ln', 'fill:none') + L(x - 90, 155, x - 140, 155) + term(x - 143, 155) + T(x - 150, 160, '輸入 ' + (inHi ? '1' : '0'), { cls: 'ta', fs: 14, a: 'end' });
    s += dot(x + 20, 155) + L(x + 20, 155, x + 110, 155) + term(x + 113, 155) + T(x + 122, 160, '輸出 ' + (inHi ? '0' : '1'), { cls: 'ta', fs: 14, a: 'start' });
    s += inHi ? P('M' + (x + 120) + ' 168 V258', 'lna', 'stroke-dasharray:5 4') + T(x + 128, 230, '經 NMOS 接地', { cls: 'ta', fs: 12, a: 'start' })
      : P('M' + (x + 120) + ' 142 V44', 'lna', 'stroke-dasharray:5 4') + T(x + 128, 80, '經 PMOS 接 V<sub>DD</sub>', { cls: 'ta', fs: 12, a: 'start' });
    s += T(40, 312, inHi ? 'v<sub>GS,n</sub> = V<sub>DD</sub> &gt; V<sub>TN</sub>' : 'v<sub>GS,p</sub> = −V<sub>DD</sub> &lt; V<sub>TP</sub>', { cls: 'tm', fs: 12, a: 'start' });
    return s;
  }
  def('cmos0', 320, () => cmos(false));
  def('cmos1', 320, () => cmos(true));

  /* ── 通道長度調變（3-70～3-74） ── */
  function clmCurves(lam, x0, y0, w, h, o) {
    o = o || {};
    const Kn = 1, VT = 0.5, vg = [1.0, 1.3, 1.6], vmax = 4, imax = 1.21 * (1 + lam * vmax) * 1.12;
    const VA = lam > 0 ? 1 / lam : 1e9, xmin = o.neg || 0, sc = w / (vmax + xmin), X = v => x0 + (v + xmin) * sc, Y = i => y0 + h - i / imax * h;
    let s = A(x0 - 4, Y(0), x0 + w + 10, Y(0), 'ln') + A(X(0), Y(0) + 4, X(0), y0 - 8, 'ln') + T(x0 + w + 8, Y(0) + 18, 'v<sub>DS</sub>', { cls: 'tm', fs: 12, a: 'end' }) + T(X(0) + 6, y0, 'i<sub>D</sub>', { cls: 'tm', fs: 12, a: 'start' });
    vg.forEach((v, j) => {
      let d = ''; for (let n = 0; n <= 60; n++) { const vd = vmax * n / 60, i0 = idOf(Kn, VT, v, vd), i = i0 * (1 + lam * vd); d += (n ? ' L' : 'M') + r1(X(vd)) + ' ' + r1(Y(i)); }
      s += P(d, j === 2 ? 'lna' : 'ln', 'fill:none;stroke-width:' + (j === 2 ? 2.6 : 1.8));
      if (lam > 0 && xmin) s += L(X(-VA), Y(0), X(v - VT), Y(Kn * (v - VT) ** 2 * (1 + lam * (v - VT))), 'ln2', 'stroke-dasharray:4 4');
    });
    if (lam > 0 && xmin && VA <= xmin) s += '<circle class="acc" cx="' + r1(X(-VA)) + '" cy="' + r1(Y(0)) + '" r="4"/>' + T(X(-VA), Y(0) + 18, '−V<sub>A</sub> = −1/λ', { cls: 'ta', fs: 12 });
    return s;
  }
  def('clm', 270, () => clmCurves(0.12, 30, 30, 580, 200, { neg: 8.5 }) + T(470, 70, '飽和區往上翹：斜率 = 1/r<sub>o</sub>', { cls: 'ta', fs: 13 }) + T(320, 262, '延長線都交在 v<sub>DS</sub> = −V<sub>A</sub>（爾利電壓）', { cls: 't', fs: 13 }));
  def('clmFlat', 250, () => clmCurves(0, 60, 30, 230, 180) + T(175, 238, '理想：飽和區是平的（r<sub>o</sub> = ∞）', { cls: 't', fs: 12.5 }) + clmCurves(0.12, 370, 30, 230, 180) + T(485, 238, '實際：往上翹（r<sub>o</sub> 有限）', { cls: 'ta', fs: 12.5 }));
  def('clmDev', 270, () => mos(150, 110, 340, { ch: { pinch: 0.72 }, e: true, B: false, lead: 26 }) +
    A(256, 186, 352, 186, 'lna') + A(352, 186, 256, 186, 'lna') + T(304, 206, 'L − ΔL', { cls: 'ta', fs: 13 }) + A(256, 222, 384, 222, 'ln') + A(384, 222, 256, 222, 'ln') + T(320, 242, 'L', { cls: 't', fs: 13 }) +
    T(320, 264, 'v<sub>DS</sub> ↑ → 夾止點往 S 移 → 有效通道變短 → I<sub>D</sub> ↑', { cls: 't', fs: 13 }));
  /* 小訊號模型（板書 12/1、3-74） */
  function smallSig(x, ro) {
    const top = 50, bot = 200, cx = x + 60;
    let s = term(x - 60, 120) + T(x - 60, 106, 'G', { cls: 't', fs: 13 }) + T(x - 46, 140, 'v<sub>gs</sub>', { cls: 'tm', fs: 12, a: 'start' }) + T(x - 46, 110, '+', { cls: 'tm', fs: 12, a: 'start' }) + T(x - 46, 192, '−', { cls: 'tm', fs: 12, a: 'start' });
    s += P('M' + cx + ' ' + top + ' V96 M' + cx + ' 144 V' + bot, 'ln', 'fill:none') + '<path class="card" style="stroke:var(--s-ink);stroke-width:1.6" d="M' + cx + ' 96 L' + (cx + 24) + ' 120 L' + cx + ' 144 L' + (cx - 24) + ' 120 Z"/>' + A(cx, 136, cx, 104, 'ln') + T(cx - 30, 124, 'g<sub>m</sub>v<sub>gs</sub>', { cls: 'ta', fs: 12, a: 'end' });
    s += L(cx, top, cx + 90, top) + term(cx + 93, top) + T(cx + 100, top + 4, 'D', { cls: 't', fs: 13, a: 'start' }) + L(cx, bot, cx + 90, bot) + term(cx + 93, bot) + T(cx + 100, bot + 4, 'S', { cls: 't', fs: 13, a: 'start' }) + L(x - 60, bot, cx, bot);
    if (ro) s += P('M' + (cx + 60) + ' ' + top + ' V' + bot, 'ln', 'fill:none').replace('d="', 'd="') + '<g>' + resV(cx + 60, top, bot) + '</g>' + T(cx + 72, 124, 'r<sub>o</sub>', { cls: 'ta', fs: 13, a: 'start' }) + dot(cx + 60, top) + dot(cx + 60, bot);
    s += A(cx + 80, top - 18, cx + 50, top - 18, 'lna') + T(cx + 84, top - 14, 'i<sub>d</sub>', { cls: 'ta', fs: 12, a: 'start' });
    return s;
  }
  def('roInf', 250, () => smallSig(250, false) + T(320, 236, 'r<sub>o</sub> = ∞：i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub>（v<sub>ds</sub> 不影響電流）', { cls: 't', fs: 13 }));
  def('roFin', 250, () => smallSig(230, true) + T(320, 236, 'r<sub>o</sub> 有限：i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub> + v<sub>ds</sub>/r<sub>o</sub>', { cls: 'ta', fs: 13 }));

  /* ── 基板效應（3-78～3-81）：兩顆 NMOS 串在同一個 p 基板 ── */
  def('body2', 270, () => {
    const y = 120;
    let s = R(40, y, 560, 100, 'card', 'stroke:var(--s-ink);stroke-width:1.6') + T(320, y + 88, 'p-substrate（兩顆共用）', { cls: 'ts', fs: 12 });
    const well = (a, b, lab) => P('M' + a + ' ' + y + ' V' + (y + 22) + ' Q' + a + ' ' + (y + 34) + ' ' + (a + 12) + ' ' + (y + 34) + ' H' + (b - 12) + ' Q' + b + ' ' + (y + 34) + ' ' + b + ' ' + (y + 22) + ' V' + y, 'accw', 'stroke:var(--s-ink);stroke-width:1.4') + T((a + b) / 2, y + 22, 'n<sup>+</sup>', { cls: 't', fs: 12 }) + T((a + b) / 2, y - 34, lab, { cls: 't', fs: 13 });
    s += well(70, 140, '') + well(285, 355, 'D<sub>1</sub> ＝ S<sub>2</sub>') + well(500, 570, 'D<sub>2</sub>');
    [[140, 285, 'M<sub>1</sub>', 'v<sub>I</sub>'], [355, 500, 'M<sub>2</sub>', 'V<sub>DD</sub> 側']].forEach(([a, b, m, gl]) => { s += R(a + 6, y - 14, b - a - 12, 6, 'card', 'fill:var(--s-ink3);opacity:.3') + R(a + 6, y - 22, b - a - 12, 8, 'ink', 'fill:var(--s-ink)') + T((a + b) / 2, y + 54, m, { cls: 'ta', fs: 13 }); });
    s += L(105, y, 105, y - 24) + term(105, y - 27) + T(105, y - 50, 'S<sub>1</sub>（0 V）', { cls: 't', fs: 12 });
    s += T(320, y - 56, 'V<sub>S2</sub> ≠ 0（M<sub>1</sub> 有 v<sub>DS</sub>）', { cls: 'ta', fs: 13 });
    s += L(320, y + 100, 320, y + 116) + gnd(320, y + 116) + T(352, y + 124, 'B 接最負（地）', { cls: 'ts', fs: 11, a: 'start' });
    s += T(320, 264, 'M<sub>2</sub> 的 S、B 之間有逆偏 V<sub>SB</sub> → M<sub>2</sub> 的 V<sub>TN</sub> 變大', { cls: 't', fs: 13 });
    return s;
  });
  def('bodyVt', 230, () => {
    const x0 = 120, w = 400, y0 = 30, h = 150, X = v => x0 + v / 5 * w, Y = vt => y0 + h - (vt - 0.3) / 1.0 * h;
    let s = A(x0 - 4, y0 + h, x0 + w + 10, y0 + h, 'ln') + A(x0, y0 + h + 4, x0, y0 - 8, 'ln') + T(x0 + w + 8, y0 + h + 18, 'v<sub>SB</sub>', { cls: 'tm', fs: 12, a: 'end' }) + T(x0 + 6, y0, 'V<sub>TN</sub>', { cls: 'tm', fs: 12, a: 'start' });
    let d = ''; for (let n = 0; n <= 40; n++) { const v = 5 * n / 40, vt = 0.5 + 0.5 * (Math.sqrt(0.7 + v) - Math.sqrt(0.7)); d += (n ? ' L' : 'M') + r1(X(v)) + ' ' + r1(Y(vt)); }
    s += P(d, 'lna', 'fill:none;stroke-width:2.6') + T(x0 - 6, Y(0.5) + 4, 'V<sub>TN0</sub>', { cls: 'ta', fs: 12, a: 'end' });
    s += T(320, 218, 'V<sub>SB</sub> ↑ → V<sub>TN</sub> ↑ → 同樣 v<sub>GS</sub> 下 i<sub>D</sub> ↓（例：γ = 0.5、2φ<sub>f</sub> = 0.7）', { cls: 't', fs: 12.5 });
    return s;
  });

  /* ── 為什麼要直流偏壓（3-87～3-90）：轉移曲線＋輸入／輸出波形 ── */
  function dcw(mode) {
    const x0 = 150, y0 = 20, w = 300, h = 150, Vt = 1, k = 0.9, X = v => x0 + v / 4 * w, Y = i => y0 + h - i / 7 * h;
    let s = A(x0 - 4, Y(0), x0 + w + 10, Y(0), 'ln') + A(x0, Y(0) + 4, x0, y0 - 8, 'ln') + T(x0 + w + 8, Y(0) + 16, 'v<sub>GS</sub>', { cls: 'tm', fs: 12, a: 'end' }) + T(x0 - 6, y0 + 4, 'i<sub>D</sub>', { cls: 'tm', fs: 12, a: 'end' });
    let d = ''; for (let n = 0; n <= 40; n++) { const v = Vt + 2.8 * n / 40; d += (n ? ' L' : 'M') + r1(X(v)) + ' ' + r1(Y(k * (v - Vt) ** 2)); }
    s += P(d, 'ln', 'fill:none;stroke-width:2.2') + T(X(Vt), Y(0) + 16, 'V<sub>t</sub>', { cls: 'ts', fs: 11 });
    const VQ = mode === 'no' ? 0 : 2.2, amp = mode === 'big' ? 1.0 : mode === 'no' ? 1.6 : 0.25;
    let din = '', dout = '';
    for (let n = 0; n <= 60; n++) {
      const t = n / 60, v = VQ + amp * Math.sin(2 * Math.PI * 2 * t), i = v > Vt ? k * (v - Vt) ** 2 : 0;
      din += (n ? ' L' : 'M') + r1(X(v)) + ' ' + r1(Y(0) + 8 + t * 56);
      dout += (n ? ' L' : 'M') + r1(x0 - 12 - t * 110) + ' ' + r1(Y(i));
    }
    s += P(din, 'ln', 'fill:none;stroke-width:2') + P(dout, 'lna', 'fill:none;stroke-width:2.4') + T(X(VQ) + 34, Y(0) + 64, '輸入 v<sub>gs</sub>', { cls: 'tm', fs: 11, a: 'start' }) + T(x0 - 70, y0 + 8, '輸出 i<sub>d</sub>', { cls: 'ta', fs: 11 });
    if (mode !== 'no') { const iq = k * (VQ - Vt) ** 2; s += L(x0, Y(iq), X(VQ), Y(iq), 'ln2', 'stroke-dasharray:3 3') + L(X(VQ), Y(iq), X(VQ), Y(0), 'ln2', 'stroke-dasharray:3 3') + '<circle class="acc" cx="' + r1(X(VQ)) + '" cy="' + r1(Y(iq)) + '" r="4.5"/>' + T(X(VQ) + 8, Y(iq) - 6, 'Q', { cls: 'ta', fs: 13, a: 'start' }); }
    return s;
  }
  def('dcNo', 240, () => dcw('no'));
  def('dcLin', 240, () => dcw('lin'));
  def('dcBig', 240, () => dcw('big'));

  /* ── 共源極電路（Fig 3.24、3.25(a)、Example 3.3） ── */
  function cs(full, nums) {
    const x = 360, y = 150, top = 30, bot = 262, xl = 220;
    let s = L(xl, top, x + 20 + 80, top) + T(x - 30, top - 8, 'V<sub>DD</sub>' + (nums ? ' = 5 V' : ''), { cls: 't', fs: 13 }) + term(x - 30, top);
    s += resV(xl, top, y + 14 - 14) + T(xl - 14, 76, 'R<sub>1</sub>' + (nums ? ' = 30 kΩ' : ''), { cls: 't', fs: 12.5, a: 'end' });
    s += resV(xl, y + 14, bot) + T(xl - 14, 210, 'R<sub>2</sub>' + (nums ? ' = 20 kΩ' : ''), { cls: 't', fs: 12.5, a: 'end' }) + dot(xl, y + 14) + L(xl, y + 14, x - 44, y + 14);
    s += sym(x, y, 'en', { lab: false }) + resV(x + 20, top, y - 54) + T(x + 34, 66, 'R<sub>D</sub>' + (nums ? ' = 20 kΩ' : ''), { cls: 't', fs: 12.5, a: 'start' });
    s += L(x + 20, y + 54, x + 20, bot) + L(xl, bot, x + 20, bot) + gnd(290, bot);
    s += dot(x + 20, y - 54) + L(x + 20, y - 54, x + 100, y - 54) + term(x + 103, y - 54) + T(x + 112, y - 50, 'v<sub>O</sub>', { cls: 't', fs: 13, a: 'start' });
    s += T(x - 30, y + 46, 'V<sub>GS</sub>', { cls: 'ta', fs: 12 }) + T(x + 44, y + 6, 'V<sub>DS</sub>', { cls: 'ta', fs: 12, a: 'start' }) + A(x + 66, y - 64, x + 66, y - 34, 'lna') + T(x + 74, y - 48, 'I<sub>D</sub>', { cls: 'ta', fs: 12, a: 'start' }) + T(xl + 14, y + 4, 'V<sub>G</sub>', { cls: 'ta', fs: 12, a: 'start' });
    if (full) {
      s += L(xl, y + 14, xl - 40, y + 14) + L(xl - 40, y + 2, xl - 40, y + 26, 'ln', 'stroke-width:2.4') + L(xl - 48, y + 2, xl - 48, y + 26, 'ln', 'stroke-width:2.4') + T(xl - 44, y - 6, 'C<sub>C</sub>', { cls: 't', fs: 12 }) + L(xl - 48, y + 14, 90, y + 14);
      s += '<circle class="card" style="stroke:var(--s-ink);stroke-width:1.6" cx="90" cy="' + (y + 44) + '" r="16"/>' + T(90, y + 49, '~', { cls: 't', fs: 16 }) + L(90, y + 14, 90, y + 28) + L(90, y + 60, 90, bot) + L(90, bot, xl, bot) + T(66, y + 48, 'v<sub>i</sub>', { cls: 'ta', fs: 13, a: 'end' });
    }
    return s;
  }
  def('csFull', 290, () => cs(true) + T(320, 286, 'Fig 3.24：C<sub>C</sub> 只讓交流小訊號 v<sub>i</sub> 進來', { cls: 'tm', fs: 12 }));
  def('csDC', 290, () => cs(false) + T(320, 286, 'Fig 3.25(a) 直流等效：C<sub>C</sub> 開路、v<sub>i</sub> = 0', { cls: 'tm', fs: 12 }));
  def('ex33', 290, () => cs(false, true) + T(560, 196, 'V<sub>G</sub> = 2 V', { cls: 'ta', fs: 12.5 }) + T(560, 216, 'I<sub>D</sub> = 0.1 mA', { cls: 'ta', fs: 12.5 }) + T(560, 236, 'V<sub>DS</sub> = 3 V', { cls: 'ta', fs: 12.5 }));
  if (document.readyState !== 'loading' && K.mountFigs) K.mountFigs();
})();
