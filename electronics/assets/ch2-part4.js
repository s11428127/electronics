/* ============================================================
   電子學 CH2 PART 4 —— 濾波、漣波、二極體電流、箝位器、多二極體電路、邏輯閘
   原講義 Chapter 2（2026 Fall FINAL）投影片 2-15～2-48 ＋ 11/17、11/18 板書
   需要：story.js、ch3-kit.js（__K3：T A L P R、F 圖庫、mountFigs）、ch3-common.js（__c3.bench、quiz）、
         schem.js、ch2-figs.js（__C2F 電路圖）、app.js（__EE.liveExample）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, B = window.__c3 && window.__c3.bench, SC = window.__C2F;
  if (!K) return;
  const { T, A, L, P, R } = K;
  const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
  const VG = 0.7;

  /* ── 共用：把 schem 電路圖嵌進 SVG（故事、模組用） ── */
  const embed = (k, x, y, s) => {
    const raw = SC && SC[k] ? SC[k]() : '';
    const vb = (raw.match(/viewBox="0 0 (\d+) (\d+)"/) || []);
    const inner = raw.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    return '<g transform="translate(' + x + ',' + y + ') scale(' + (s || 1) + ')" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="color:var(--s-ink)" font-size="12">' + inner + '</g>';
  };
  window.__c24 = { embed };

  /* ── 共用：整流濾波模擬（理想二極體；VM = 輸出峰值）
     type 'h' 半波｜'f' 全波；rc = RC / T（T = 輸入週期）；回傳 [t(週期), vs, vo, on] ── */
  function sim(type, VM, rc, t1, n) {
    const out = [], dt = t1 / n; let vo = 0;
    for (let i = 0; i <= n; i++) {
      const t = i * dt, s = Math.sin(2 * Math.PI * t), vin = type === 'f' ? VM * Math.abs(s) : VM * Math.max(0, s);
      const dec = vo * Math.exp(-dt / Math.max(rc, 1e-6));
      let on = false;
      if (vin >= dec) { vo = vin; on = i > 0 && vin > out[out.length - 1][2] - 1e-9; } else vo = dec;
      out.push([t, VM * s, vo, on, vin]);
    }
    return out;
  }
  /* 折線 */
  const poly = (pts, X, Y, cls, st) => P('M' + pts.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' L'), cls, st);
  const axes = (x0, y0, x1, y1, xl, yl) => A(x0 - 4, y1, x1 + 8, y1, 'ln') + A(x0, y1 + 4, x0, y0 - 8, 'ln') +
    (xl ? T(x1 + 6, y1 + 18, xl, { cls: 'tm', fs: 12, a: 'end' }) : '') + (yl ? T(x0 + 8, y0 - 2, yl, { cls: 'tm', fs: 12, a: 'start' }) : '');

  /* ── 波形圖（內文配圖 data-k3） ── */
  const def = (name, h, fn) => { K.F[name] = fn; K.H[name] = h; };
  /* Fig 2.8(e)：半波整流濾波 */
  def('w_filt', 230, () => {
    const d = sim('h', 10, 2.2, 2, 800), x0 = 50, x1 = 600, y0 = 30, y1 = 190, X = t => x0 + t / 2 * (x1 - x0), Y = v => (y0 + y1) / 2 - v / 10 * (y1 - y0) / 2 * 0.9;
    let s = axes(x0, y0, x1, Y(0) + 70, '時間', '') + L(x0, Y(0), x1, Y(0), 'ln2');
    s = A(x0 - 4, Y(0), x1 + 8, Y(0), 'ln') + A(x0, y1, x0, y0 - 8, 'ln') + T(x1 + 6, Y(0) + 18, 't', { cls: 'tm', fs: 12, a: 'end' });
    s += poly(d.map(p => [p[0], p[1]]), X, Y, 'ln2', 'stroke-dasharray:5 4') + poly(d.map(p => [p[0], p[2]]), X, Y, 'lna', 'stroke-width:3');
    s += T(X(0.25), Y(10) - 10, 'v<sub>S</sub>（虛線）', { cls: 'tm', fs: 12 }) + T(X(0.62), Y(9.2) - 12, 'v<sub>O</sub>', { cls: 'ta', fs: 14 });
    [[0.5, 'T/2'], [1, 'T'], [1.5, '3T/2']].forEach(([t, l]) => { s += T(X(t), Y(0) + 18, l, { cls: 'ts', fs: 11 }); });
    s += T(320, 222, '電容充到峰值後，二極體逆偏 → 電容經 R 慢慢放電 → 下一個峰值再補充', { cls: 't', fs: 13 });
    return s;
  });
  /* Fig 2.9：全波整流濾波的漣波 */
  def('w_rip', 240, () => {
    const d = sim('f', 10, 3.0, 1.3, 800), x0 = 50, x1 = 600, y0 = 26, y1 = 190, X = t => x0 + (t - 0.1) / 1.2 * (x1 - x0), Y = v => y1 - v / 10.5 * (y1 - y0);
    const dd = d.filter(p => p[0] >= 0.1);
    let s = A(x0 - 4, y1, x1 + 8, y1, 'ln') + A(x0, y1 + 4, x0, y0 - 8, 'ln') + T(x1 + 6, y1 + 18, 't', { cls: 'tm', fs: 12, a: 'end' });
    s += poly(dd.map(p => [p[0], Math.abs(p[1])]), X, Y, 'ln2', 'stroke-dasharray:5 4') + poly(dd.map(p => [p[0], p[2]]), X, Y, 'lna', 'stroke-width:3');
    /* 峰值 0.25、0.75；找 0.25 之後的最低點 */
    let lo = dd.filter(p => p[0] > 0.3 && p[0] < 0.8).reduce((a, p) => (p[2] < a[2] ? p : a));
    s += L(x0, Y(10), X(0.25) + 6, Y(10), 'ln2', 'stroke-dasharray:3 3') + L(x0, Y(lo[2]), X(lo[0]), Y(lo[2]), 'ln2', 'stroke-dasharray:3 3') +
      T(x0 - 8, Y(10) + 4, 'V<sub>M</sub>', { cls: 't', fs: 12, a: 'end' }) + T(x0 - 8, Y(lo[2]) + 12, 'V<sub>L</sub>', { cls: 't', fs: 12, a: 'end' });
    s += A(X(0.52), Y(10) - 26, X(0.52), Y(10) - 2, 'lna') + A(X(0.52), Y(lo[2]) + 26, X(0.52), Y(lo[2]) + 2, 'lna') + T(X(0.52) + 8, Y(10) - 16, 'V<sub>r</sub> = V<sub>M</sub> − V<sub>L</sub>', { cls: 'ta', fs: 12.5, a: 'start' });
    const yb = y1 + 18;
    s += A(X(0.25), yb, X(lo[0]), yb, 'ln') + T((X(0.25) + X(lo[0])) / 2, yb + 16, 'T′（放電時間）', { cls: 'tm', fs: 11.5 });
    s += A(X(0.25), yb + 26, X(0.75), yb + 26, 'ln2') + T(X(0.75) + 6, yb + 30, 'T<sub>p</sub>（|v<sub>S</sub>| 的週期＝輸入週期的一半）', { cls: 'ts', fs: 11, a: 'start' });
    return s;
  });
  /* Fig 2.10：二極體只在峰值前 Δt 導通 */
  def('w_cur', 330, () => {
    /* 從 t = 0.3 開始畫：跳過剛開機那段（0～T/4 第一次充電），只畫穩態 */
    const d = sim('f', 10, 2.2, 1.6, 1400), x0 = 50, x1 = 600, X = t => x0 + (t - 0.3) / 1.25 * (x1 - x0), Y = v => 140 - v / 10.5 * 120;
    const dd = d.filter(p => p[0] >= 0.3);
    let s = A(x0 - 4, 140, x1 + 8, 140, 'ln') + A(x0, 144, x0, 14, 'ln') + T(x0 + 8, 18, 'v', { cls: 'tm', fs: 12, a: 'start' });
    s += poly(dd.map(p => [p[0], Math.abs(p[1])]), X, Y, 'ln2', 'stroke-dasharray:5 4') + poly(dd.map(p => [p[0], p[2]]), X, Y, 'lna', 'stroke-width:3');
    /* i_D：導通區間畫三角形 */
    const yb = 270, IY = i => yb - i * 90;
    s += A(x0 - 4, yb, x1 + 8, yb, 'ln') + A(x0, yb + 4, x0, 160, 'ln') + T(x0 + 8, 168, 'i<sub>D</sub>', { cls: 'tm', fs: 12, a: 'start' });
    let segs = [], cur = null;
    dd.forEach(p => { if (p[3]) { if (!cur) { cur = [p[0], p[0]]; segs.push(cur); } cur[1] = p[0]; } else cur = null; });
    segs.filter(g => g[1] - g[0] > 0.005).forEach(g => {
      s += P('M' + X(g[0]) + ' ' + IY(0) + ' L' + X(g[0]) + ' ' + IY(1) + ' L' + X(g[1]) + ' ' + IY(0.05) + ' L' + X(g[1]) + ' ' + IY(0), 'lna', 'stroke-width:2.6');
      s += L(X(g[0]), Y(Math.abs(10 * Math.sin(2 * Math.PI * g[0]))), X(g[0]), IY(1), 'ln2', 'stroke-dasharray:3 3');
    });
    const g = segs.find(q => q[1] - q[0] > 0.005);
    if (g) s += T((X(g[0]) + X(g[1])) / 2, yb + 16, 'Δt', { cls: 'ta', fs: 12 }) + T(X(g[0]) - 6, IY(1) + 4, 'i<sub>D,max</sub>', { cls: 'ta', fs: 11.5, a: 'end' });
    s += T(320, 304, '二極體只在峰值前一小段 Δt 導通，', { cls: 't', fs: 12.5 }) + T(320, 322, '把電容放掉的電荷一口氣補回來 → 很尖的電流', { cls: 't', fs: 12.5 });
    return s;
  });
  /* 補課：導通窗口（v_S 比 v_O 高的那一小段）——跟 w_cur 同一組參數 */
  def('w_win', 250, () => {
    /* 半波（跟 filt 電路一致）：RC = 8T，從 t = 0.55 畫穩態兩個峰 */
    const d = sim('h', 10, 8, 2.55, 1800), x0 = 50, x1 = 600, X = t => x0 + (t - 0.55) / 2.0 * (x1 - x0), Y = v => 200 - v / 10.5 * 170;
    const dd = d.filter(p => p[0] >= 0.55);
    let s = '';
    let segs = [], cur = null;
    dd.forEach(p => { if (p[3]) { if (!cur) { cur = [p[0], p[0]]; segs.push(cur); } cur[1] = p[0]; } else cur = null; });
    segs = segs.filter(q => q[1] - q[0] > 0.005);
    segs.forEach(q => { s += R(X(q[0]), 22, X(q[1]) - X(q[0]), 178, 'acc', 'opacity:.16'); });
    s += A(x0 - 4, 200, x1 + 8, 200, 'ln') + A(x0, 204, x0, 14, 'ln') + T(x1 + 6, 218, 't', { cls: 'tm', fs: 12, a: 'end' });
    s += poly(dd.map(p => [p[0], p[4]]), X, Y, 'ln2', 'stroke-dasharray:5 4') + poly(dd.map(p => [p[0], p[2]]), X, Y, 'lna', 'stroke-width:3');
    const lo = Math.min.apply(null, dd.map(p => p[2]));
    s += L(x0, Y(10), x1, Y(10), 'ln2', 'stroke-dasharray:3 3') + L(x0, Y(lo), x1, Y(lo), 'ln2', 'stroke-dasharray:3 3') +
      T(x0 - 6, Y(10) + 4, 'V<sub>M</sub>', { cls: 't', fs: 12, a: 'end' }) + T(x0 - 6, Y(lo) + 4, 'V<sub>L</sub>', { cls: 't', fs: 12, a: 'end' });
    const q = segs[0], q2 = segs[1];
    if (q) s += T((X(q[0]) + X(q[1])) / 2, 16, 'ON', { cls: 'ta', fs: 12 }) + T((X(q[0]) + X(q[1])) / 2, 216, 'Δt', { cls: 'ta', fs: 12 });
    if (q && q2) s += T((X(q[1]) + X(q2[0])) / 2, Y(lo) + 26, 'OFF：v<sub>S</sub> &lt; v<sub>O</sub>', { cls: 't', fs: 12.5 });
    s += T(X(0.8), 190, 'v<sub>S</sub> 正半週（虛線）', { cls: 'tm', fs: 12 }) + T(320, 244, '藍底＝v<sub>S</sub> 比電容電壓 v<sub>O</sub> 高的時候 → 二極體才導通', { cls: 't', fs: 12.5 });
    return s;
  });
  /* 投影片 2-19：全波、半波的放電時間 T_p 對照 */
  def('w_fh', 230, () => {
    let s = '';
    [['f', 20, '全波：每 T/2 補一次電', 'T<sub>p</sub> = T/2'], ['h', 330, '半波：每 T 才補一次電', 'T<sub>p</sub> = T']].forEach(([k, x0, t, tp]) => {
      const d = sim(k, 10, 4, 2.1, 700).filter(p => p[0] >= 0.1), w = 280, X = t => x0 + (t - 0.1) / 2 * w, Y = v => 170 - v * 12.5;
      s += A(x0 - 4, 170, x0 + w + 8, 170, 'ln') + poly(d.map(p => [p[0], p[4]]), X, Y, 'ln2', 'stroke-dasharray:5 4') + poly(d.map(p => [p[0], p[2]]), X, Y, 'lna', 'stroke-width:3');
      const pk = k === 'f' ? [0.25, 0.75] : [0.25, 1.25];
      s += A(X(pk[0]), 190, X(pk[1]), 190, 'ln') + A(X(pk[1]), 190, X(pk[0]), 190, 'ln') + T((X(pk[0]) + X(pk[1])) / 2, 208, tp, { cls: 'ta', fs: 13 }) + T(x0 + w / 2, 30, t, { cls: 't', fs: 13.5 });
    });
    return s + T(320, 226, '放電時間差 2 倍 → 半波漣波 ≈ 全波的 2 倍', { cls: 'tm', fs: 12.5 });
  });
  /* 箝位器：穩態波形（符號版，照 11/18 板書） */
  const CL = { VM: 5, VBg: 1.7 };
  def('w_clamp', 300, () => {
    const VM = CL.VM, VBg = CL.VBg, x0 = 150, x1 = 610, top = 24, Y = v => 130 - v * 18.5, X = t => x0 + t / 1.25 * (x1 - x0);
    let s = A(x0 - 4, Y(0), x1 + 8, Y(0), 'ln') + A(x0, Y(-2 * VM + VBg) + 14, x0, top - 6, 'ln') + T(x1 + 6, Y(0) + 18, 't', { cls: 'tm', fs: 12, a: 'end' });
    const N = 400, vs = [], vo = [], vc = [];
    let c = 0;
    for (let i = 0; i <= N; i++) { const t = i / N * 1.25, v = VM * Math.sin(2 * Math.PI * t); if (v - c > VBg) c = v - VBg; vs.push([t, v]); vo.push([t, v - c]); vc.push([t, c]); }
    s += poly(vs, X, Y, 'ln2', 'stroke-dasharray:5 4') + poly(vc, X, Y, 'ln', 'stroke-width:1.8;opacity:.6') + poly(vo, X, Y, 'lna', 'stroke-width:3');
    const lv = [[VM, 'V<sub>M</sub>'], [VM - VBg, 'V<sub>M</sub> − (V<sub>B</sub>+V<sub>γ</sub>)'], [VBg, 'V<sub>B</sub> + V<sub>γ</sub>'], [-VM + VBg, '−V<sub>M</sub> + (V<sub>B</sub>+V<sub>γ</sub>)'], [-VM, '−V<sub>M</sub>'], [-2 * VM + VBg, '−2V<sub>M</sub> + (V<sub>B</sub>+V<sub>γ</sub>)']];
    lv.forEach(([v, l], i) => { s += L(x0 - 4, Y(v), x1, Y(v), 'ln2', 'stroke-dasharray:2 4;opacity:.7') + T(x0 - 8, Y(v) + 4, l, { cls: i === 2 || i === 5 ? 'ta' : 'tm', fs: 11, a: 'end' }); });
    s += L(X(0.25), Y(0) - 4, X(0.25), Y(0) + 4, 'ln') + T(X(0.25), Y(0) + 16, 'T/4', { cls: 'ts', fs: 11 });
    s += T(X(0.92), Y(-VM) - 8, 'v<sub>S</sub>', { cls: 'tm', fs: 12 }) + T(X(1.05), Y(VM - VBg) - 8, 'v<sub>C</sub>', { cls: 't', fs: 12 }) + T(X(0.76) + 16, Y(-2 * VM + VBg) + 4, 'v<sub>O</sub>', { cls: 'ta', fs: 14, a: 'start' });
    return s;
  });

  /* ── 互動模組 ── */
  if (B) {
    /* 01 電容怎麼充放電（Fig 2.8(b)～(e)） */
    B('#kb-filt', {
      h: 270,
      ctrls: [{ id: 't', label: '時間 t', min: 0.02, max: 2, step: 0.01, value: 0.2, fmt: v => v.toFixed(2) + ' T' }],
      art: st => {
        const d = sim('h', 10, 2.2, 2, 800), x0 = 50, x1 = 600, X = t => x0 + t / 2 * (x1 - x0), Y = v => 120 - v * 9.5;
        let s = A(x0 - 4, Y(0), x1 + 8, Y(0), 'ln') + A(x0, Y(-10) + 6, x0, 14, 'ln') + T(x1 + 6, Y(0) + 18, 't', { cls: 'tm', fs: 12, a: 'end' });
        s += poly(d.map(p => [p[0], p[1]]), X, Y, 'ln2', 'stroke-dasharray:5 4');
        const now = d.filter(p => p[0] <= st.t + 1e-9);
        s += poly(now.map(p => [p[0], p[2]]), X, Y, 'lna', 'stroke-width:3');
        const p = now[now.length - 1];
        s += '<circle class="acc" cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[2]).toFixed(1) + '" r="7" style="stroke:var(--s-card);stroke-width:2"/>';
        s += T(320, 250, p[3] ? 'Diode ON：電容充電，v<sub>O</sub> = v<sub>S</sub>' : 'Diode OFF：v<sub>S</sub> &lt; v<sub>O</sub>，電容經 R 放電（v<sub>O</sub> ∝ e<sup>−t/RC</sup>）', { cls: p[3] ? 'ta' : 't', fs: 14 });
        return s;
      },
      msg: st => st.t < 0.25 ? '<b>第一次</b>：0 ～ T/4，v<sub>S</sub> 往上，二極體導通，電容跟著充到峰值（Fig 2.8(b)）。' : st.t < 1 ? '過了 T/4，v<sub>S</sub> 開始往下，但電容電壓降得慢 → 二極體<b>逆偏</b>，電容經 R 放電（Fig 2.8(c)）。' : '穩態（Fig 2.8(e)）：每次 v<sub>S</sub> 再爬到比 v<sub>O</sub> 高的那一小段，二極體才導通補電，其他時間都在放電 → 鋸齒狀的<b>漣波</b>。'
    });
    /* 02 漣波和 RC 的關係 */
    B('#kb-rip', {
      h: 260,
      ctrls: [{ id: 'k', seg: [['f', '全波'], ['h', '半波']], value: 'f' }, { id: 'rc', label: 'RC', min: 0.5, max: 20, step: 0.5, value: 8, fmt: v => v.toFixed(1) + ' × 輸入週期 T' }],
      art: st => {
        const d = sim(st.k, 10, st.rc, 3, 1500), x0 = 50, x1 = 600, X = t => x0 + t / 3 * (x1 - x0), Y = v => 200 - v * 17;
        let s = A(x0 - 4, Y(0), x1 + 8, Y(0), 'ln') + A(x0, Y(0) + 4, x0, 12, 'ln') + T(x1 + 6, Y(0) + 18, 't', { cls: 'tm', fs: 12, a: 'end' });
        s += poly(d.map(p => [p[0], p[4]]), X, Y, 'ln2', 'stroke-dasharray:5 4') + poly(d.map(p => [p[0], p[2]]), X, Y, 'lna', 'stroke-width:3');
        const last = d.filter(p => p[0] > 2), lo = Math.min.apply(null, last.map(p => p[2]));
        s += L(x0, Y(10), x1, Y(10), 'ln2', 'stroke-dasharray:3 3') + L(x0, Y(lo), x1, Y(lo), 'ln2', 'stroke-dasharray:3 3') + T(x0 - 6, Y(10) + 4, '10 V', { cls: 'ts', fs: 11, a: 'end' }) + T(x0 - 6, Y(lo) + 4, f1(lo), { cls: 'ts', fs: 11, a: 'end' });
        return s;
      },
      msg: st => {
        const d = sim(st.k, 10, st.rc, 3, 1500), lo = Math.min.apply(null, d.filter(p => p[0] > 2).map(p => p[2])), vr = 10 - lo, fm = st.k === 'f' ? 10 / (2 * st.rc) : 10 / st.rc;
        return '模擬 V<sub>r</sub> = <b>' + f2(vr) + ' V</b>；公式 V<sub>r</sub> ≈ V<sub>M</sub>/(' + (st.k === 'f' ? '2' : '') + 'fRC) = <b>' + f2(fm) + ' V</b>。' +
          (fm / 10 < 0.1 ? '漣波小，公式很準（T′ ≪ RC 的假設成立）。' : '漣波大了，「T′ ≪ RC」不成立，公式開始偏離（只是近似）。') + (st.k === 'h' ? ' 半波一個週期只補一次電，漣波約全波的 2 倍。' : '');
      }
    });
    /* 補課：拉時間，比較陽極 v_S 和陰極 v_O（半波，跟 filtOn／filtOff 電路一致） */
    B('#kb-why', {
      h: 340,
      ctrls: [{ id: 't', label: '時間 t', min: 0.55, max: 2.55, step: 0.005, value: 1.2, fmt: v => v.toFixed(2) + ' T' },
              { id: 'rc', label: 'RC（漣波大小）', min: 1.5, max: 20, step: 0.5, value: 8, fmt: v => v.toFixed(1) + ' T' }],
      art: st => {
        const d = sim('h', 10, st.rc, 2.55, 1800), x0 = 50, x1 = 600, X = t => x0 + (t - 0.55) / 2.0 * (x1 - x0), Y = v => 170 - v / 10.5 * 150;
        const dd = d.filter(p => p[0] >= 0.55);
        let s = '', segs = [], cur = null;
        dd.forEach(p => { if (p[3]) { if (!cur) { cur = [p[0], p[0]]; segs.push(cur); } cur[1] = p[0]; } else cur = null; });
        segs.filter(q => q[1] - q[0] > 0.003).forEach(q => { s += R(X(q[0]), 14, X(q[1]) - X(q[0]), 156, 'acc', 'opacity:.14'); });
        s += A(x0 - 4, 170, x1 + 8, 170, 'ln') + A(x0, 174, x0, 8, 'ln') + T(x1 + 6, 186, 't', { cls: 'tm', fs: 12, a: 'end' });
        s += poly(dd.map(p => [p[0], p[4]]), X, Y, 'ln2', 'stroke-dasharray:5 4') + poly(dd.map(p => [p[0], p[2]]), X, Y, 'lna', 'stroke-width:3');
        const p = dd.reduce((a, q) => (Math.abs(q[0] - st.t) < Math.abs(a[0] - st.t) ? q : a));
        const sv = 10 * Math.sin(2 * Math.PI * p[0]);
        s += L(X(p[0]), 14, X(p[0]), 170, 'ln2', 'stroke-dasharray:2 3');
        s += '<circle class="bgw" cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(Math.max(0, sv)).toFixed(1) + '" r="6" style="stroke:var(--s-ink);stroke-width:2"/>';
        s += '<circle class="acc" cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[2]).toFixed(1) + '" r="6" style="stroke:var(--s-card);stroke-width:2"/>';
        s += embed(p[3] ? 'filtOn' : 'filtOff', 14, 188, 0.92);
        const on = p[3];
        s += T(470, 214, '陽極（左）v<sub>S</sub> = ' + f2(sv) + ' V', { cls: 't', fs: 14 }) +
          T(470, 242, '陰極（右）v<sub>O</sub> = ' + f2(p[2]) + ' V', { cls: 'ta', fs: 14 }) +
          T(470, 278, on ? 'v<sub>S</sub> ≥ v<sub>O</sub> → 順偏 → ON' : 'v<sub>S</sub> &lt; v<sub>O</sub> → 逆偏 → OFF', { cls: on ? 'ta' : 't', fs: 16 }) +
          T(470, 304, on ? '電流從 v<sub>S</sub> 流進來：給 R，也補電容' : '電容自己經 R 放電', { cls: 'tm', fs: 12.5 });
        return s;
      },
      msg: st => {
        const d = sim('h', 10, st.rc, 2.55, 1800), dd = d.filter(p => p[0] >= 0.55);
        const p = dd.reduce((a, q) => (Math.abs(q[0] - st.t) < Math.abs(a[0] - st.t) ? q : a));
        const ph = p[0] % 1;
        let segs = [], cur = null;
        dd.forEach(q => { if (q[3]) { if (!cur) { cur = [q[0], q[0]]; segs.push(cur); } cur[1] = q[0]; } else cur = null; });
        const w = segs.filter(q => q[1] - q[0] > 0.003).map(q => q[1] - q[0])[0] || 0, pct = Math.round(w * 100);
        const head = p[3] ? '<b>ON</b>：v<sub>S</sub> 已經爬過電容電壓 v<sub>O</sub>，二極體順偏，一路導通到峰值。'
          : ph < 0.25 ? '<b>OFF</b>：v<sub>S</sub> 正在往上爬，但還沒追上被電容撐住的 v<sub>O</sub>（陽極比陰極低）。'
          : ph < 0.5 ? '<b>OFF</b>：過了峰值，v<sub>S</sub>（正弦）掉得比電容放電快 → v<sub>S</sub> &lt; v<sub>O</sub>，逆偏關門。'
          : '<b>OFF</b>：v<sub>S</sub> 在負半週，比 v<sub>O</sub> 低很多，二極體當然擋住。';
        return head + ' 這個 RC 下，每個週期只有約 <b>' + pct + '%</b> 的時間導通' + (pct < 12 ? '（RC 大、漣波小 → 窗口很窄）。' : '（RC 小、漣波大 → 窗口比較寬）。');
      }
    });
    /* 05 箝位器 */
    B('#kb-clamp', {
      h: 280,
      ctrls: [{ id: 't', label: '時間 t', min: 0, max: 1.6, step: 0.01, value: 0.12, fmt: v => v.toFixed(2) + ' T' }],
      art: st => {
        const VM = 5, VBg = 1.7, x0 = 70, x1 = 600, X = t => x0 + t / 1.6 * (x1 - x0), Y = v => 120 - v * 10.5;
        let s = A(x0 - 4, Y(0), x1 + 8, Y(0), 'ln') + A(x0, Y(-8.3) + 8, x0, 8, 'ln') + T(x1 + 6, Y(0) + 18, 't', { cls: 'tm', fs: 12, a: 'end' });
        const N = 480; let c = 0; const vs = [], vo = [], vc = [];
        for (let i = 0; i <= N; i++) { const t = i / N * 1.6, v = VM * Math.sin(2 * Math.PI * t); vs.push([t, v]); if (t <= st.t) { if (v - c > VBg) c = v - VBg; vo.push([t, v - c]); vc.push([t, c]); } }
        s += poly(vs, X, Y, 'ln2', 'stroke-dasharray:5 4');
        if (vc.length > 1) s += poly(vc, X, Y, 'ln', 'stroke-width:1.8;opacity:.6') + poly(vo, X, Y, 'lna', 'stroke-width:3');
        [[VBg, '1.7'], [VM - VBg, '3.3'], [-2 * VM + VBg, '−8.3']].forEach(([v, l]) => { s += L(x0, Y(v), x1, Y(v), 'ln2', 'stroke-dasharray:2 4') + T(x0 - 6, Y(v) + 4, l, { cls: 'ts', fs: 11, a: 'end' }); });
        const p = vo[vo.length - 1] || [0, 0];
        s += '<circle class="acc" cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="7" style="stroke:var(--s-card);stroke-width:2"/>';
        return s;
      },
      msg: st => {
        const VM = 5, VBg = 1.7, t = st.t, v = VM * Math.sin(2 * Math.PI * t);
        let c = 0; for (let i = 0; i <= 400; i++) { const tt = i / 400 * t, vv = VM * Math.sin(2 * Math.PI * tt); if (vv - c > VBg) c = vv - VBg; }
        const rising = Math.cos(2 * Math.PI * t) > 0 && t < 0.25 + 1e-9;
        const ph = t <= 0.25 + 1e-9 && v < VBg ? ['v<sub>S</sub> &lt; V<sub>B</sub> + V<sub>γ</sub>', 'D 不通／C 不充', 'v<sub>C</sub> = 0，v<sub>O</sub> = v<sub>S</sub>']
          : rising ? ['V<sub>B</sub> + V<sub>γ</sub> &lt; v<sub>S</sub> &lt; V<sub>M</sub>', 'D 通／C 充', 'v<sub>C</sub> = v<sub>S</sub> − (V<sub>B</sub> + V<sub>γ</sub>)，v<sub>O</sub> = V<sub>B</sub> + V<sub>γ</sub>']
          : ['過了峰值（v<sub>S</sub> &lt; V<sub>M</sub>）', 'D 不通／C 不放電（hold 住）', 'v<sub>C</sub> = V<sub>M</sub> − (V<sub>B</sub> + V<sub>γ</sub>)，v<sub>O</sub> = v<sub>S</sub> − (V<sub>M</sub> − (V<sub>B</sub> + V<sub>γ</sub>))'];
        return 'v<sub>S</sub> = ' + f2(v) + ' V、v<sub>C</sub> = ' + f2(c) + ' V、v<sub>O</sub> = <b>' + f2(v - c) + ' V</b>　｜　' + ph[0] + ' → <b>' + ph[1] + '</b>：' + ph[2] + (t > 0.25 ? '（' + (t > 1 ? '穩態' : '暫態結束後就是穩態') + '）' : '（暫態）');
      }
    });
    /* 07 Example 2.11：自己猜哪幾顆通，看檢查結果 */
    const g3 = { d1: 1, d2: 1, d3: 1 };
    B('#kb-211', {
      h: 260,
      ctrls: [{ id: 'd1', seg: [[1, 'D1 ON'], [0, 'D1 OFF']], value: 1 }, { id: 'd2', seg: [[1, 'D2 ON'], [0, 'D2 OFF']], value: 1 }, { id: 'd3', seg: [[1, 'D3 ON'], [0, 'D3 OFF']], value: 1 }],
      art: st => {
        const r = solve211([st.d1, st.d2, st.d3], 5, -10, -5);
        let s = embed('ex211', 10, 8, 1.05);
        s += T(500, 40, '假設：' + ['D1', 'D2', 'D3'].map((n, i) => n + ([st.d1, st.d2, st.d3][i] ? ' ON' : ' OFF')).join('、'), { cls: 't', fs: 13 });
        if (!r) return s + T(500, 80, '這組算不出來', { cls: 'ta', fs: 14 });
        s += T(500, 72, 'V<sub>A</sub> = ' + f2(r.VA) + ' V　V<sub>B</sub> = ' + f2(r.VB) + ' V', { cls: 'ta', fs: 14 });
        r.chk.forEach((c, i) => { s += T(500, 104 + i * 26, c[0], { cls: c[1] ? 't' : 'ta', fs: 13 }); });
        s += T(500, 196, r.ok ? '✓ 三顆都符合假設' : '✗ 有矛盾，換一個假設', { cls: 'ta', fs: 16 });
        return s;
      },
      msg: st => { const r = solve211([st.d1, st.d2, st.d3], 5, -10, -5); return r && r.ok ? '<b>就是這組。</b>I<sub>D1</sub> = ' + f2(r.I[0]) + ' mA、I<sub>D2</sub> = ' + f2(r.I[1]) + ' mA、I<sub>D3</sub> = ' + f2(r.I[2]) + ' mA。' : '講義的做法：先猜三顆都通 → 算出 I<sub>D2</sub> = −0.86 mA（負的）→ 改成 D<sub>2</sub> 不通再算一次。'; }
    });
    /* 08 邏輯閘 */
    B('#kb-logic', {
      h: 230,
      ctrls: [{ id: 'g', seg: [['or', 'OR 閘'], ['and', 'AND 閘']], value: 'or' }, { id: 'a', seg: [[0, 'V₁ = 0'], [5, 'V₁ = 5']], value: 5 }, { id: 'b', seg: [[0, 'V₂ = 0'], [5, 'V₂ = 5']], value: 0 }],
      art: st => {
        const r = st.g === 'or' ? orG(st.a, st.b) : andG(st.a, st.b);
        let s = embed(st.g === 'or' ? 'orG' : 'andG', 10, 20, 1.15);
        s += T(480, 50, (st.g === 'or' ? 'OR' : 'AND') + '：V<sub>1</sub> = ' + st.a + '、V<sub>2</sub> = ' + st.b, { cls: 't', fs: 14 }) +
          T(480, 90, 'V<sub>O</sub> = ' + f1(r.vo) + ' V → 邏輯 ' + (r.vo > 2.5 ? '1' : '0'), { cls: 'ta', fs: 17 }) +
          T(480, 124, 'I = ' + f2(r.I) + ' mA', { cls: 't', fs: 14 }) + T(480, 150, 'I<sub>D1</sub> = ' + f3(r.i1) + '、I<sub>D2</sub> = ' + f3(r.i2) + ' mA', { cls: 't', fs: 13 }) +
          T(480, 182, st.g === 'or' ? '有一輸入為 1，輸出即為 1' : '有一輸入為 0，輸出即為 0', { cls: 'tm', fs: 13 });
        return s;
      },
      msg: st => st.g === 'or' ? 'OR：通的那顆把 V<sub>O</sub> 拉到「最高輸入 − 0.7」。兩個都 5 V → 兩顆都通、平分 0.43 mA。' : 'AND：通的那顆把 V<sub>O</sub> 拉到「最低輸入 + 0.7」。兩個都 5 V → 兩顆都不通、沒有電流，V<sub>O</sub> = 5 V。'
    });
  }

  /* ── 解電路（模組、例題共用） ── */
  function ex29(vI) {
    /* D1 off、D2 on */
    let i = (5 - VG + 5) / 15, vo = 5 - 5 * i, vp = vo - VG;
    if (vI - vp < VG) return { d1: 0, d2: 1, vo, vp, i1: 0, i2: i, iR1: i, iR2: i };
    vp = vI - VG; const iR2 = (vp + 5) / 10, iR1 = (5 - VG - vp) / 5;
    if (iR1 > 0) return { d1: 1, d2: 1, vo: vp + VG, vp, i1: iR2 - iR1, i2: iR1, iR1, iR2 };
    return { d1: 1, d2: 0, vo: 5, vp, i1: iR2, i2: 0, iR1: 0, iR2 };
  }
  /* Example 2.11：st = [D1, D2, D3] 1/0；VP 上電源、V1 = R2 下端、V2 = R3 下端 */
  function solve211(st, VP, V1, V2) {
    const R1 = 5, R2 = 5, R3 = 5;
    /* 未知數：VA、VB、I2、I3 → 解線性方程 */
    const M = [], b = [];
    /* KCL@A：(VP − VA)/R1 = I1 + I2，I1 = st0 ? (VA − 0.7 − V1)/R2 : 0 */
    M.push([-1 / R1 - (st[0] ? 1 / R2 : 0), 0, -1, 0]); b.push(-VP / R1 + (st[0] ? (-VG - V1) / R2 : 0));
    /* KCL@B：I2 + I3 = (VB − V2)/R3 */
    M.push([0, -1 / R3, 1, 1]); b.push(-V2 / R3);
    if (st[1]) { M.push([1, -1, 0, 0]); b.push(VG); } else { M.push([0, 0, 1, 0]); b.push(0); }
    if (st[2]) { M.push([0, 1, 0, 0]); b.push(-VG); } else { M.push([0, 0, 0, 1]); b.push(0); }
    const x = gauss(M, b); if (!x) return null;
    const [VA, VB, I2, I3] = x, I1 = st[0] ? (VA - VG - V1) / R2 : 0;
    const I = [I1, I2, I3], chk = [];
    const vD = [VA - V1, VA - VB, 0 - VB];
    let ok = true;
    [0, 1, 2].forEach(k => {
      if (st[k]) { const g = I[k] > 1e-9; ok = ok && g; chk.push(['D' + (k + 1) + ' ON：I<sub>D' + (k + 1) + '</sub> = ' + f2(I[k]) + ' mA ' + (g ? '&gt; 0 ✓' : '&lt; 0 ✗'), g]); }
      else { const g = vD[k] < VG + 1e-9; ok = ok && g; chk.push(['D' + (k + 1) + ' OFF：兩端 ' + f2(vD[k]) + ' V ' + (g ? '&lt; 0.7 ✓' : '&gt; 0.7 ✗'), g]); }
    });
    return { VA, VB, I, chk, ok, IR1: (VP - VA) / R1 };
  }
  function gauss(M, b) {
    const n = b.length, a = M.map((r, i) => r.concat([b[i]]));
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r;
      if (Math.abs(a[p][c]) < 1e-12) return null;
      [a[c], a[p]] = [a[p], a[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const f = a[r][c] / a[c][c]; for (let k = c; k <= n; k++) a[r][k] -= f * a[c][k]; }
    }
    return a.map((r, i) => r[n] / r[i]);
  }
  function orG(a, b) { const vo = Math.max(0, Math.max(a, b) - VG), I = vo / 10; const on1 = a - vo >= VG - 1e-9, on2 = b - vo >= VG - 1e-9, n = (on1 ? 1 : 0) + (on2 ? 1 : 0); return { vo, I, i1: on1 ? I / n : 0, i2: on2 ? I / n : 0 }; }
  function andG(a, b) { const vo = Math.min(5, Math.min(a, b) + VG), I = (5 - vo) / 10; const on1 = vo - a >= VG - 1e-9, on2 = vo - b >= VG - 1e-9, n = (on1 ? 1 : 0) + (on2 ? 1 : 0); return { vo, I, i1: n && on1 ? I / n : 0, i2: n && on2 ? I / n : 0 }; }
  window.__c24.solve = { ex29, solve211, orG, andG, sim };
})();

/* ── 小測驗 ── */
(function () {
  'use strict';
  if (!window.__c3) return;
  window.__c3.quiz('#quiz', [
    { zh: '整流濾波電路裡，濾波電容接在哪裡？', en: 'Where is the filter capacitor connected in a rectifier filter circuit?',
      o: [['跟負載電阻 R 並聯', 'in parallel with the load resistor R'], ['跟二極體串聯', 'in series with the diode'], ['跟負載電阻串聯', 'in series with the load resistor'], ['跟二極體並聯', 'in parallel with the diode']], a: 0, e: '投影片 2-15：於電阻旁並聯一個電容。' },
    { zh: '電容電壓到峰值之後為什麼開始放電？', en: 'Why does the capacitor start to discharge after the peak?',
      o: [['v<sub>S</sub> 下降，二極體變成逆偏', 'v<sub>S</sub> falls and the diode becomes reverse biased'], ['電容漏電', 'the capacitor leaks'], ['二極體崩潰', 'the diode breaks down'], ['R 變大', 'R increases']], a: 0, e: '投影片 2-16 (e)。' },
    { zh: '全波整流濾波的漣波近似式？', en: 'The approximate ripple voltage of a full-wave rectifier with an RC filter is?',
      o: [['V<sub>r</sub> ≈ V<sub>M</sub>/(2fRC)', 'V<sub>r</sub> ≈ V<sub>M</sub>/(2fRC)'], ['V<sub>r</sub> ≈ V<sub>M</sub>/(fRC)', 'V<sub>r</sub> ≈ V<sub>M</sub>/(fRC)'], ['V<sub>r</sub> ≈ 2fRC·V<sub>M</sub>', 'V<sub>r</sub> ≈ 2fRC·V<sub>M</sub>'], ['V<sub>r</sub> ≈ V<sub>M</sub>RC', 'V<sub>r</sub> ≈ V<sub>M</sub>RC']], a: 0, e: '投影片 2-19 (2.9) 式；V<sub>M</sub>/(fRC) 是半波。' },
    { zh: '同樣的 R、C、f，半波的漣波大約是全波的幾倍？', en: 'With the same R, C and f, the half-wave ripple is about how many times the full-wave ripple?',
      o: [['2 倍', 'twice'], ['一半', 'half'], ['一樣', 'the same'], ['4 倍', 'four times']], a: 0, e: '投影片 2-19 Remark (3)。' },
    { zh: '濾波整流器中，二極體導通的時間？', en: 'In a filtered rectifier, the diode conducts for?',
      o: [['峰值前一小段 Δt', 'a short interval Δt just before the peak'], ['整個正半週', 'the whole positive half cycle'], ['峰值之後一小段', 'a short interval after the peak'], ['一直導通', 'all the time']], a: 0, e: '投影片 2-21、Fig 2.10。' },
    { zh: '漣波 V<sub>r</sub> 越小，二極體峰值電流？', en: 'As the ripple V<sub>r</sub> gets smaller, the peak diode current?',
      o: [['越大', 'increases'], ['越小', 'decreases'], ['不變', 'stays the same'], ['變成 0', 'becomes zero']], a: 0, e: 'i<sub>D,peak</sub> ≅ (V<sub>M</sub>/R)(1 + π√(2V<sub>M</sub>/V<sub>r</sub>))。' },
    { zh: '箝位器的功能？', en: 'What does a clamper do?',
      o: [['移動直流準位（波形整個上下平移）', 'shifts the dc level of the waveform'], ['截掉波形的一部分', 'cuts off part of the waveform'], ['把交流變直流', 'converts ac to dc'], ['把電壓加倍', 'doubles the voltage']], a: 0, e: '投影片 2-37：截波器＝限制或截除；箝位器＝移動直流準位。' },
    { zh: '板書的箝位器，穩態 v<sub>O</sub> 的最大值？', en: 'In the clamper on the board, the steady-state maximum of v<sub>O</sub> is?',
      o: [['V<sub>B</sub> + V<sub>γ</sub>', 'V<sub>B</sub> + V<sub>γ</sub>'], ['V<sub>M</sub>', 'V<sub>M</sub>'], ['2V<sub>M</sub>', '2V<sub>M</sub>'], ['V<sub>M</sub> − V<sub>B</sub>', 'V<sub>M</sub> − V<sub>B</sub>']], a: 0, e: '11/18 板書：最低是 −2V<sub>M</sub> + (V<sub>B</sub> + V<sub>γ</sub>)。' },
    { zh: '多二極體電路假設某顆 OFF，要檢查什麼？', en: 'In a multi-diode circuit, if a diode is assumed OFF, what must be checked?',
      o: [['它兩端電壓有沒有小於 V<sub>γ</sub>', 'that its voltage is less than V<sub>γ</sub>'], ['它的電流是不是正的', 'that its current is positive'], ['電阻有沒有電流', 'that the resistors carry current'], ['不用檢查', 'nothing']], a: 0, e: '投影片 2-39 一句話：ON 檢查電流方向、OFF 檢查電壓夠不夠。' },
    { zh: '二極體 OR 閘（R 接地），V<sub>1</sub> = 5 V、V<sub>2</sub> = 0 時 V<sub>O</sub>？', en: 'For the diode OR gate (R to ground) with V<sub>1</sub> = 5 V and V<sub>2</sub> = 0, V<sub>O</sub> = ?',
      o: [['4.3 V', '4.3 V'], ['5 V', '5 V'], ['0 V', '0 V'], ['0.7 V', '0.7 V']], a: 0, e: 'Table 2.1：V<sub>O</sub> = 5 − 0.7 = 4.3 V。' }
  ], pct => pct >= 90 ? 'CH2 PART 4 通了：濾波、箝位、多二極體都會。' : '答錯的回去玩對應小節的互動模組。');
})();

/* ── 名詞圖鑑（e24） ── */
(function () {
  'use strict';
  const K = window.__K3, TP = window.__TPIC, c24 = window.__c24;
  if (!K || !TP || !c24) return;
  const { T } = K, em = c24.embed;
  const c = (t, en, plain, rel, svg) => ({ t, en, plain, rel, svg });
  TP.add({
    f_cap: c('濾波電容', 'filter capacitor', '電阻旁並一顆電容：來電時存、沒來電時放，電壓就變平。', '跟 R 並聯', em('filt', 150, 40, 1.15) + T(320, 250, '電容像水塔', { cls: 'ta', fs: 14 })),
    f_rip: c('漣波電壓', 'ripple voltage V<sub>r</sub>', '電容放電造成的上下抖動，最高 V<sub>M</sub> 減最低 V<sub>L</sub>。', 'V<sub>r</sub> ≈ V<sub>M</sub>/(2fRC)（全波）', '<g transform="translate(0,20) scale(1,1.08)">' + K.F.w_rip() + '</g>'),
    f_cur: c('二極體導通時間 Δt', 'diode conduction time', '二極體只在峰值前一小段時間導通，電流又尖又大。', 'ωΔt = √(2V<sub>r</sub>/V<sub>M</sub>)', K.F.w_cur()),
    f_clamp: c('箝位器', 'clamper', '電容串在路上，充好電就 hold 住，整個波形往下搬，形狀不變。', '最高 V<sub>B</sub>+V<sub>γ</sub>、最低 −2V<sub>M</sub>+(V<sub>B</sub>+V<sub>γ</sub>)', K.F.w_clamp()),
    f_multi: c('多二極體電路', 'multiple-diode circuit', '好幾顆二極體，ON／OFF 組合很多：先猜、再算、再檢查。', 'ON 驗電流 &gt; 0、OFF 驗電壓 &lt; V<sub>γ</sub>', em('ex29', 150, 40, 1.15)),
    f_or: c('二極體 OR 閘', 'diode OR gate', '有一輸入為 1，輸出即為 1（4.3 V）。', 'V<sub>O</sub> = 最高輸入 − 0.7', em('orG', 160, 40, 1.2)),
    f_and: c('二極體 AND 閘', 'diode AND gate', '有一輸入為 0，輸出即為 0（0.7 V）。', 'V<sub>O</sub> = 最低輸入 + 0.7', em('andG', 160, 40, 1.2))
  }, { e24: ['f_cap', 'f_rip', 'f_cur', 'f_clamp', 'f_multi', 'f_or', 'f_and'] }, { '濾波電容': 'f_cap', '漣波': 'f_rip', '箝位器': 'f_clamp' });
})();
