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
  def('w_cur', 290, () => {
    const d = sim('f', 10, 2.2, 1.35, 1200), x0 = 50, x1 = 600, X = t => x0 + (t - 0.1) / 1.25 * (x1 - x0), Y = v => 140 - v / 10.5 * 120;
    const dd = d.filter(p => p[0] >= 0.1);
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
    s += T(430, 210, '二極體只在峰值前一小段 Δt 導通，', { cls: 't', fs: 12.5 }) + T(430, 228, '把電容放掉的電荷一口氣補回來 → 很尖的電流', { cls: 't', fs: 12.5 });
    return s;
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
    /* 03 二極體電流 */
    B('#kb-cur', {
      h: 300,
      ctrls: [{ id: 'vr', label: 'V<sub>r</sub>', min: 0.1, max: 3, step: 0.05, value: 0.6, fmt: v => v.toFixed(2) + ' V' }],
      art: st => {
        const VM = 12, RR = 100, vr = st.vr, wdt = Math.sqrt(2 * vr / VM), ir = VM / RR, icp = Math.PI * ir * Math.sqrt(2 * VM / vr), idp = ir + icp;
        const x0 = 70, x1 = 600, a0 = -Math.PI - 0.2, a1 = 0.7, X = a => x0 + (a - a0) / (a1 - a0) * (x1 - x0);
        const lo = VM - 1.7 * vr, Y = v => 130 - (v - lo) / (1.9 * vr) * 112;
        const dis = a => VM - vr * a / (Math.PI - wdt);   /* 峰值後線性放電 */
        let s = A(x0 - 4, 136, x1 + 8, 136, 'ln') + T(x1 + 6, 154, 'ωt', { cls: 'tm', fs: 12, a: 'end' });
        let vs = []; for (let i = 0; i <= 160; i++) { const a = a0 + (a1 - a0) * i / 160, v = VM * Math.abs(Math.cos(a)); if (v >= lo) vs.push([a, v]); else if (vs.length && vs[vs.length - 1] !== null) vs.push(null); }
        const segs = []; let cur = []; vs.forEach(p => { if (p) cur.push(p); else { if (cur.length > 1) segs.push(cur); cur = []; } }); if (cur.length > 1) segs.push(cur);
        segs.forEach(g => { s += poly(g, X, Y, 'ln2', 'stroke-dasharray:5 4'); });
        let vo = []; for (let i = 0; i <= 30; i++) { const a = -Math.PI + (Math.PI - wdt) * i / 30; vo.push([a, dis(a + Math.PI)]); }
        for (let i = 1; i <= 20; i++) { const a = -wdt + wdt * i / 20; vo.push([a, VM * Math.cos(a)]); }
        vo.push([a1, dis(a1)]);
        s += R(X(-wdt), 18, X(0) - X(-wdt), 118, 'accw', 'opacity:.7') + poly(vo, X, Y, 'lna', 'stroke-width:3');
        s += L(x0, Y(VM), x1, Y(VM), 'ln2', 'stroke-dasharray:3 3') + T(x0 - 6, Y(VM) + 4, 'V<sub>M</sub>', { cls: 't', fs: 12, a: 'end' }) + L(x0, Y(VM - vr), x1, Y(VM - vr), 'ln2', 'stroke-dasharray:3 3') + T(x0 - 6, Y(VM - vr) + 4, 'V<sub>L</sub>', { cls: 't', fs: 12, a: 'end' });
        s += T((X(-wdt) + X(0)) / 2, 14, 'Δt（ωΔt = ' + f1(wdt * 180 / Math.PI) + '°）', { cls: 'ta', fs: 12 });
        const imax = idp * 1.12, IY = i => 286 - i / imax * 100;
        s += A(x0 - 4, 286, x1 + 8, 286, 'ln') + A(x0, 290, x0, 176, 'ln') + T(x0 + 8, 182, 'i<sub>D</sub>', { cls: 'tm', fs: 12, a: 'start' });
        s += P('M' + X(a0) + ' 286 L' + X(-wdt) + ' 286 L' + X(-wdt) + ' ' + IY(idp).toFixed(1) + ' L' + X(0) + ' ' + IY(ir).toFixed(1) + ' L' + X(0) + ' 286 L' + X(a1) + ' 286', 'lna', 'stroke-width:2.6');
        s += L(X(0), IY(ir), x1, IY(ir), 'ln2', 'stroke-dasharray:3 3') + T(x1, IY(ir) - 6, 'i<sub>R</sub> = ' + f2(ir) + ' A', { cls: 'ts', fs: 11, a: 'end' });
        s += T(X(-wdt) - 8, IY(idp) + 10, 'i<sub>D,peak</sub> = ' + f2(idp) + ' A', { cls: 'ta', fs: 13, a: 'end' });
        return s;
      },
      msg: st => {
        const VM = 12, RR = 100, r = Math.sqrt(2 * VM / st.vr), idp = VM / RR * (1 + Math.PI * r), iavg = (1 / Math.PI) * Math.sqrt(2 * st.vr / VM) * VM / RR * (1 + Math.PI / 2 * r);
        return 'V<sub>M</sub> = 12 V、R = 100 Ω（Design Example 2.4 的數字）。V<sub>r</sub> 越小 → Δt 越短 → 電流越尖：i<sub>D,peak</sub> = <b>' + f2(idp) + ' A</b>（負載電流才 0.12 A 的 ' + f1(idp / 0.12) + ' 倍），整個週期平均 i<sub>D(avg)</sub> = ' + f3(iavg) + ' A。';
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
    /* 06 Example 2.9：拉 v_I 看哪顆通 */
    B('#kb-multi', {
      h: 280,
      ctrls: [{ id: 'v', label: 'v<sub>I</sub>', min: -2, max: 7, step: 0.1, value: 0, fmt: v => v.toFixed(1) + ' V' }],
      art: st => {
        const r = ex29(st.v);
        let s = embed('ex29', 20, 30, 1.05);
        const tag = (x, y, on) => '<g><rect x="' + (x - 26) + '" y="' + (y - 13) + '" width="52" height="22" rx="11" class="' + (on ? 'acc' : 'card') + '" style="stroke:var(--s-acc);stroke-width:1.4"/>' + T(x, y + 3, on ? 'ON' : 'OFF', { cls: on ? 'at' : 'ta', fs: 12 }) + '</g>';
        s += tag(97, 154, r.d1) + tag(240, 154, r.d2);
        s += T(500, 70, 'v<sub>O</sub> = ' + f2(r.vo) + ' V', { cls: 'ta', fs: 16 }) + T(500, 100, 'v′ = ' + f2(r.vp) + ' V', { cls: 't', fs: 15 }) +
          T(500, 130, 'i<sub>D1</sub> = ' + f2(r.i1) + ' mA', { cls: 't', fs: 15 }) + T(500, 160, 'i<sub>D2</sub> = ' + f2(r.i2) + ' mA', { cls: 't', fs: 15 }) + T(500, 190, 'i<sub>R1</sub> = ' + f2(r.iR1) + '、i<sub>R2</sub> = ' + f2(r.iR2), { cls: 'tm', fs: 13 });
        return s;
      },
      msg: st => { const r = ex29(st.v); return r.d1 && r.d2 ? '兩顆都通：v′ = v<sub>I</sub> − 0.7、v<sub>O</sub> = v′ + 0.7 = v<sub>I</sub>。（v<sub>I</sub> = 4 V 就是講義第二題）' : r.d2 ? 'D<sub>1</sub> 不通：v′ = ' + f2(r.vp) + ' V 比 v<sub>I</sub> 還高，D<sub>1</sub> 逆偏。電流只走 +5 → R<sub>1</sub> → D<sub>2</sub> → R<sub>2</sub> → −5（v<sub>I</sub> = 0 就是講義第一題）。' : 'D<sub>2</sub> 不通：v<sub>I</sub> 太高（≥ 5 V），R<sub>1</sub> 沒電流，v<sub>O</sub> = +5 V。'; }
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

/* ── 可改數字例題 ── */
(function () {
  'use strict';
  const E = window.__EE, SV = window.__c24 && window.__c24.solve;
  if (!E || !E.liveExample || !SV) return;
  const { C, labelCJK } = E;
  const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), sg = x => (Math.abs(x) >= 100 ? x.toFixed(0) : Math.abs(x) >= 10 ? x.toFixed(1) : x.toFixed(2));
  /* 畫 v_S（虛線）與 v_O 波形 */
  function wave(ctx, w, h, pts, opt) {
    const x0 = Math.max(40, w * 0.08), x1 = w - 16, y0 = 12, y1 = h - 14, v0 = opt.v0, v1 = opt.v1, t1 = pts[pts.length - 1][0];
    const X = t => x0 + t / t1 * (x1 - x0), Y = v => y1 - (v - v0) / (v1 - v0) * (y1 - y0);
    ctx.strokeStyle = C.ink; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.moveTo(x0, Y(0)); ctx.lineTo(x1, Y(0)); ctx.stroke();
    ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = C['ink-3']; ctx.lineWidth = 1.2; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])))); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = C.accent; ctx.lineWidth = 2.4; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(X(p[0]), Y(p[2])) : ctx.moveTo(X(p[0]), Y(p[2])))); ctx.stroke();
    (opt.lv || []).forEach(([v, l]) => { ctx.save(); ctx.setLineDash([2, 4]); ctx.strokeStyle = C['ink-3']; ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.restore(); labelCJK(ctx, x0 - 4, Y(v) + 4, l, C['ink-3'], 10.5, 'right'); });
  }

  /* 02 Example 2.3 */
  E.liveExample('#ex-23', {
    title: 'Example 2.3 · 要多大的濾波電容？',
    ratio: 0.32, minH: 150, maxH: 220,
    givens: [
      { id: 'x23-k', label: '整流', min: 1, max: 2, step: 1, value: 2, fmt: v => (v === 2 ? '全波' : '半波') },
      { id: 'x23-vm', label: 'V<sub>M</sub>', min: 5, max: 30, step: 1, value: 10, fmt: v => v + ' V' },
      { id: 'x23-f', label: 'f', min: 50, max: 400, step: 10, value: 60, fmt: v => v + ' Hz' },
      { id: 'x23-r', label: 'R', min: 0.5, max: 20, step: 0.5, value: 10, fmt: v => v + ' kΩ' },
      { id: 'x23-vr', label: 'V<sub>r</sub>', min: 0.05, max: 3, step: 0.05, value: 0.2, fmt: v => v.toFixed(2) + ' V' }
    ],
    compute: g => { const k = g['x23-k'], VM = g['x23-vm'], f = g['x23-f'], R = g['x23-r'] * 1e3, Vr = g['x23-vr']; const C = VM / (k * f * R * Vr); return { k, VM, f, R, Vr, C, pct: Vr / VM * 100 }; },
    question: (g, r) => (r.k === 2 ? '全波' : '半波') + '整流器，輸入 ' + r.f + ' Hz，輸出峰值 V<sub>M</sub> = <b>' + r.VM + ' V</b>，負載 R = <b>' + r.R / 1e3 + ' kΩ</b>，漣波要限制在 V<sub>r</sub> = <b>' + f2(r.Vr) + ' V</b>。濾波電容 C 要多大？',
    questionEn: (g, r) => 'Consider a ' + (r.k === 2 ? 'full' : 'half') + '-wave rectifier circuit with a ' + r.f + ' Hz input signal and a peak output voltage of V<sub>M</sub> = ' + r.VM + ' V. Assume the output load resistance is R = ' + r.R / 1e3 + ' kΩ and the ripple voltage is to be limited to V<sub>r</sub> = ' + f2(r.Vr) + ' V. Determine the capacitance required.',
    steps: (g, r) => [
      { t: 'Step 1　選公式。', note: r.k === 2 ? '全波：一個輸入週期補電兩次，放電時間 ≈ T/2。' : '半波：一個輸入週期只補電一次，放電時間 ≈ T，所以分母少一個 2。', eq: r.k === 2 ? 'V<sub>r</sub> ≈ V<sub>M</sub> / (2fRC)　(2.9)' : 'V<sub>r</sub> ≈ V<sub>M</sub> / (fRC)' },
      { t: 'Step 2　把 C 和 V<sub>r</sub> 交換位置（Exchange）。', note: '要求的是 C，所以移項。', eq: 'C = V<sub>M</sub> / (' + (r.k === 2 ? '2' : '') + 'fRV<sub>r</sub>)' },
      { t: 'Step 3　代數字。', note: 'R 用 Ω。', eq: 'C = ' + r.VM + ' / [' + (r.k === 2 ? '2(' : '(') + r.f + ')(' + r.R + ')(' + f2(r.Vr) + ')] = ' + sg(r.C * 1e6) + ' μF' },
      { t: 'Step 4　看假設成不成立。', note: r.pct <= 10 ? '漣波只有 V<sub>M</sub> 的 ' + f1(r.pct) + '%，T′ ≪ RC 成立，公式可信。' : '漣波是 V<sub>M</sub> 的 ' + f1(r.pct) + '%，已經不小，T′ ≪ RC 不太成立，這個 C 只是估計值。', eq: 'V<sub>r</sub> / V<sub>M</sub> = ' + f1(r.pct) + '%' }
    ],
    answer: (g, r) => 'C ≈ ' + sg(r.C * 1e6) + ' μF' + (r.k === 2 && r.VM === 10 && r.f === 60 && r.R === 1e4 && Math.abs(r.Vr - 0.2) < 1e-9 ? '（＝課本 41.7 μF）' : '') + '。V<sub>r</sub> 要更小 → C 要更大。',
    draw: (ctx, w, h, g, r) => {
      const T = 1 / r.f, rc = r.R * r.C / T, d = SV.sim(r.k === 2 ? 'f' : 'h', r.VM, rc, 2.5, 900);
      wave(ctx, w, h, d.map(p => [p[0], p[4], p[2]]), { v0: -0.05 * r.VM, v1: r.VM * 1.08, lv: [[r.VM, 'V<sub>M</sub>']] });
    }
  });

  /* 04 Design Example 2.4 */
  E.liveExample('#ex-24', {
    title: 'Design Example 2.4 · 設計一個全波（橋式）整流器',
    ratio: 0.3, minH: 140, maxH: 210,
    givens: [
      { id: 'x24-vo', label: '輸出峰值 v<sub>O</sub>(max)', min: 5, max: 24, step: 1, value: 12, fmt: v => v + ' V' },
      { id: 'x24-il', label: '負載電流 I<sub>L</sub>', min: 20, max: 500, step: 10, value: 120, fmt: v => v + ' mA' },
      { id: 'x24-p', label: '漣波上限', min: 1, max: 10, step: 0.5, value: 5, fmt: v => v + ' %' },
      { id: 'x24-vi', label: '市電', min: 100, max: 240, step: 10, value: 120, fmt: v => v + ' V(rms)' }
    ],
    compute: g => {
      const VO = g['x24-vo'], IL = g['x24-il'] / 1e3, p = g['x24-p'] / 100, Vi = g['x24-vi'], f = 60;
      const R = VO / IL, vsm = VO + 2 * 0.7, vsr = vsm / Math.SQRT2, n = Vi / vsr, Vr = p * VO, C = VO / (2 * f * R * Vr), q = Math.sqrt(2 * VO / Vr);
      return { VO, IL, p, Vi, R, vsm, vsr, n, Vr, C, idp: VO / R * (1 + Math.PI * q), ida: (1 / Math.PI) * Math.sqrt(2 * Vr / VO) * VO / R * (1 + Math.PI / 2 * q), piv: vsm - 0.7 };
    },
    question: (g, r) => '設計全波整流器：輸出峰值 <b>' + r.VO + ' V</b>、供給負載 <b>' + r.IL * 1e3 + ' mA</b>、漣波不超過 <b>' + r.p * 100 + '%</b>，輸入市電 ' + r.Vi + ' V(rms)、60 Hz。求 R、匝數比、C、i<sub>D,peak</sub>、i<sub>D(avg)</sub>、PIV。（橋式，V<sub>γ</sub> = 0.7 V）',
    questionEn: (g, r) => 'A full-wave rectifier is to be designed to produce a peak output voltage of ' + r.VO + ' V, deliver ' + r.IL * 1e3 + ' mA to the load, and produce an output with a ripple of not more than ' + r.p * 100 + ' percent. An input line voltage of ' + r.Vi + ' V (rms), 60 Hz is available.',
    steps: (g, r) => [
      { t: 'Step 1　等效負載電阻。', note: '輸出 ' + r.VO + ' V 要推 ' + r.IL * 1e3 + ' mA。', eq: 'R = V<sub>O</sub>/I<sub>L</sub> = ' + r.VO + '/' + r.IL + ' = ' + sg(r.R) + ' Ω' },
      { t: 'Step 2　v<sub>S</sub> 峰值與匝數比。', note: '橋式一次有兩顆二極體導通，要多 2V<sub>γ</sub>。', eq: 'v<sub>S</sub>(max) = ' + r.VO + ' + 2(0.7) = ' + f1(r.vsm) + ' V；v<sub>S,rms</sub> = ' + f1(r.vsm) + '/√2 = ' + f2(r.vsr) + ' V；N<sub>1</sub>/N<sub>2</sub> = ' + r.Vi + '/' + f2(r.vsr) + ' = ' + f1(r.n) },
      { t: 'Step 3　漣波電壓。', note: '', eq: 'V<sub>r</sub> = (' + r.p + ')(' + r.VO + ') = ' + f2(r.Vr) + ' V' },
      { t: 'Step 4　濾波電容（全波）。', note: r.R < 200 ? 'R 小 → C 要夠大（講義紅字）。' : '', eq: 'C = V<sub>M</sub>/(2fRV<sub>r</sub>) = ' + r.VO + '/[2(60)(' + sg(r.R) + ')(' + f2(r.Vr) + ')] = ' + sg(r.C * 1e6) + ' μF' },
      { t: 'Step 5　二極體峰值電流（2.21）。', note: '', eq: 'i<sub>D,peak</sub> = (V<sub>M</sub>/R)[1 + π√(2V<sub>M</sub>/V<sub>r</sub>)] = ' + f3(r.VO / r.R) + '[1 + π√(' + f1(2 * r.VO / r.Vr) + ')] = ' + f2(r.idp) + ' A' },
      { t: 'Step 6　整個週期的平均二極體電流（2.25）。', note: '', eq: 'i<sub>D(avg)</sub> = (1/π)√(2V<sub>r</sub>/V<sub>M</sub>)(V<sub>M</sub>/R)[1 + (π/2)√(2V<sub>M</sub>/V<sub>r</sub>)] = ' + sg(r.ida * 1e3) + ' mA' },
      { t: 'Step 7　PIV。', note: '橋式：逆偏那顆承受 v<sub>S</sub>(max) − V<sub>γ</sub>。', eq: 'PIV = ' + f1(r.vsm) + ' − 0.7 = ' + f1(r.piv) + ' V' }
    ],
    answer: (g, r) => 'R = ' + sg(r.R) + ' Ω、N<sub>1</sub>/N<sub>2</sub> = ' + f1(r.n) + '、C = ' + sg(r.C * 1e6) + ' μF、i<sub>D,peak</sub> = ' + f2(r.idp) + ' A、i<sub>D(avg)</sub> = ' + sg(r.ida * 1e3) + ' mA、PIV = ' + f1(r.piv) + ' V'
  });

  /* 05 箝位器 */
  E.liveExample('#ex-cl', {
    title: '例題 · 箝位器的輸出最高、最低是多少？（數字跟 PART 3 同一組）',
    ratio: 0.36, minH: 160, maxH: 240,
    givens: [
      { id: 'xc-vm', label: 'V<sub>M</sub>', min: 1, max: 10, step: 0.5, value: 5, fmt: v => v + ' V' },
      { id: 'xc-vb', label: 'V<sub>B</sub>', min: 0, max: 4, step: 0.1, value: 1, fmt: v => v.toFixed(1) + ' V' },
      { id: 'xc-vg', label: 'V<sub>γ</sub>', min: 0, max: 0.8, step: 0.1, value: 0.7, fmt: v => v.toFixed(1) + ' V' }
    ],
    compute: g => { const VM = g['xc-vm'], VB = g['xc-vb'], Vg = g['xc-vg'], k = VB + Vg, on = VM > k; return { VM, VB, Vg, k, on, vc: on ? VM - k : 0, mx: on ? k : VM, mn: on ? -2 * VM + k : -VM }; },
    question: (g, r) => '箝位器（C 串聯，D 與 V<sub>B</sub> 並在輸出，接法同板書），v<sub>S</sub> = <b>' + r.VM + '</b> sin ωt V，V<sub>B</sub> = <b>' + f1(r.VB) + ' V</b>，V<sub>γ</sub> = <b>' + f1(r.Vg) + ' V</b>，v<sub>C</sub>(0) = 0。求穩態 v<sub>C</sub>、v<sub>O</sub> 的最大值與最小值。',
    questionEn: (g, r) => 'For the clamper with v<sub>S</sub> = ' + r.VM + ' sin ωt V, V<sub>B</sub> = ' + f1(r.VB) + ' V, V<sub>γ</sub> = ' + f1(r.Vg) + ' V and v<sub>C</sub>(0) = 0, find the steady-state v<sub>C</sub> and the maximum and minimum of v<sub>O</sub>.',
    steps: (g, r) => r.on ? [
      { t: 'Step 1　找 D 剛要通的點。', note: 'KVL：v<sub>S</sub> − v<sub>C</sub> − v<sub>D</sub> − V<sub>B</sub> = 0，D 剛要通時 v<sub>C</sub> = 0、v<sub>D</sub> = V<sub>γ</sub>。', eq: 'v<sub>S</sub> = V<sub>B</sub> + V<sub>γ</sub> = ' + f1(r.k) + ' V' },
      { t: 'Step 2　第一次正半週：D 通、C 充到峰值。', note: 'V<sub>M</sub> = ' + r.VM + ' &gt; ' + f1(r.k) + '，D 會通。v<sub>S</sub> 到 V<sub>M</sub> 時 C 充最多。', eq: 'v<sub>C</sub> = V<sub>M</sub> − (V<sub>B</sub> + V<sub>γ</sub>) = ' + r.VM + ' − ' + f1(r.k) + ' = ' + f1(r.vc) + ' V' },
      { t: 'Step 3　之後 D 不通、C hold 住。', note: '輸出 = 輸入往下平移 v<sub>C</sub>。', eq: 'v<sub>O</sub> = v<sub>S</sub> − ' + f1(r.vc) },
      { t: 'Step 4　代 v<sub>S</sub> = ±V<sub>M</sub>。', note: '最高被「箝」在 V<sub>B</sub> + V<sub>γ</sub>。', eq: 'v<sub>O,max</sub> = ' + r.VM + ' − ' + f1(r.vc) + ' = ' + f1(r.mx) + ' V；v<sub>O,min</sub> = −' + r.VM + ' − ' + f1(r.vc) + ' = ' + f1(r.mn) + ' V' }
    ] : [
      { t: 'Step 1　D 會不會通？', note: 'v<sub>S</sub> 最大只到 V<sub>M</sub>，但要超過 V<sub>B</sub> + V<sub>γ</sub> D 才會通。', eq: 'V<sub>M</sub> = ' + r.VM + ' ≤ V<sub>B</sub> + V<sub>γ</sub> = ' + f1(r.k) + ' ⇒ D 永遠不通' },
      { t: 'Step 2　C 不充電。', note: 'v<sub>C</sub> 一直是 0，輸出就是輸入。', eq: 'v<sub>O</sub> = v<sub>S</sub>' }
    ],
    answer: (g, r) => 'v<sub>C</sub> = ' + f1(r.vc) + ' V；v<sub>O</sub> 最高 ' + f1(r.mx) + ' V、最低 ' + f1(r.mn) + ' V' + (r.on ? '（峰對峰值還是 ' + 2 * r.VM + ' V，只是整個往下移）' : ''),
    draw: (ctx, w, h, g, r) => {
      const pts = []; let c = 0;
      for (let i = 0; i <= 500; i++) { const t = i / 500 * 2.25, v = r.VM * Math.sin(2 * Math.PI * t); if (v - c > r.k) c = v - r.k; pts.push([t, v, v - c]); }
      wave(ctx, w, h, pts, { v0: Math.min(-r.VM, r.mn) * 1.08, v1: r.VM * 1.1, lv: r.on ? [[r.mx, f1(r.mx)], [r.mn, f1(r.mn)]] : [] });
    }
  });

  /* 06 Example 2.9 */
  E.liveExample('#ex-29', {
    title: 'Example 2.9 (Modified) · 兩顆二極體，v<sub>I</sub> 可以改',
    ratio: 0.3, minH: 120, maxH: 180,
    givens: [{ id: 'x29-v', label: 'v<sub>I</sub>', min: -2, max: 7, step: 0.1, value: 0, fmt: v => v.toFixed(1) + ' V' }],
    compute: g => Object.assign({ vI: g['x29-v'] }, SV.ex29(g['x29-v'])),
    question: (g, r) => 'Fig 2.35：R<sub>1</sub> = 5 kΩ、R<sub>2</sub> = 10 kΩ、V<sub>γ</sub> = 0.7 V、V<sup>+</sup> = +5 V、V<sup>−</sup> = −5 V。v<sub>I</sub> = <b>' + f1(r.vI) + ' V</b> 時，求 i<sub>R1</sub>、i<sub>R2</sub>、v<sub>O</sub>、v′（講義兩題：v<sub>I</sub> = 0、4 V）。',
    questionEn: (g, r) => 'Assume R<sub>1</sub> = 5 kΩ, R<sub>2</sub> = 10 kΩ, V<sub>γ</sub> = 0.7 V, V<sup>+</sup> = +5 V and V<sup>−</sup> = −5 V. Determine v<sub>O</sub>, i<sub>D1</sub> and i<sub>D2</sub> for v<sub>I</sub> = ' + f1(r.vI) + ' V.',
    steps: (g, r) => {
      const s = [];
      if (r.d1 && r.d2) {
        s.push({ t: 'Step 1　假設 D<sub>1</sub>、D<sub>2</sub> 都 ON。', note: 'v<sub>I</sub> 夠大，猜兩顆都通。兩個 KVL 迴路、兩個未知數 i<sub>R1</sub>、i<sub>R2</sub>。', eq: '(*) v<sub>I</sub> − V<sub>γ</sub> − i<sub>R2</sub>R<sub>2</sub> = V<sup>−</sup>；(**) V<sup>+</sup> − i<sub>R1</sub>R<sub>1</sub> − V<sub>γ</sub> − i<sub>R2</sub>R<sub>2</sub> = V<sup>−</sup>' });
        s.push({ t: 'Step 2　解 (*)。', note: 'i<sub>R2</sub> 包含 i<sub>R1</sub>（i<sub>R2</sub> = i<sub>D1</sub> + i<sub>D2</sub>）。', eq: 'i<sub>R2</sub> = (' + f1(r.vI) + ' − 0.7 + 5)/10k = ' + f2(r.iR2) + ' mA' });
        s.push({ t: 'Step 3　解 (**)，再求電壓。', note: '', eq: 'i<sub>R1</sub> = ' + f2(r.iR1) + ' mA；v<sub>O</sub> = 5 − (' + f2(r.iR1) + ')(5) = ' + f2(r.vo) + ' V；v′ = v<sub>O</sub> − 0.7 = ' + f2(r.vp) + ' V' });
        s.push({ t: 'Step 4　檢查電流方向。', note: '假設 ON 就檢查電流方向對不對。', eq: 'i<sub>D2</sub> = i<sub>R1</sub> = ' + f2(r.i2) + ' &gt; 0 ✓；KCL：i<sub>D1</sub> = i<sub>R2</sub> − i<sub>R1</sub> = ' + f2(r.i1) + ' &gt; 0 ✓' });
      } else if (r.d2) {
        s.push({ t: 'Step 1　假設 D<sub>1</sub> OFF、D<sub>2</sub> ON。', note: 'v<sub>I</sub> 小，猜 D<sub>1</sub> 不通，只剩一條迴路 +5 → R<sub>1</sub> → D<sub>2</sub> → R<sub>2</sub> → −5。', eq: 'V<sup>+</sup> − i<sub>R1</sub>R<sub>1</sub> − V<sub>γ</sub> − i<sub>R2</sub>R<sub>2</sub> − V<sup>−</sup> = 0，i<sub>R1</sub> = i<sub>R2</sub>' });
        s.push({ t: 'Step 2　解電流。', note: '', eq: 'i<sub>R1</sub> = i<sub>D2</sub> = i<sub>R2</sub> = (5 − 0.7 − (−5))/(5 + 10) = ' + f2(r.i2) + ' mA' });
        s.push({ t: 'Step 3　求電壓。', note: '', eq: 'v<sub>O</sub> = V<sup>+</sup> − i<sub>R1</sub>R<sub>1</sub> = 5 − (' + f2(r.i2) + ')(5) = ' + f2(r.vo) + ' V；v′ = v<sub>O</sub> − V<sub>γ</sub> = ' + f2(r.vp) + ' V' });
        s.push({ t: 'Step 4　檢查。', note: 'ON 檢查電流方向；OFF 檢查電壓夠不夠讓它導通。', eq: 'i<sub>D2</sub> = ' + f2(r.i2) + ' &gt; 0 ✓；D<sub>1</sub>：v<sub>I</sub> − v′ = ' + f1(r.vI) + ' − ' + f2(r.vp) + ' = ' + f2(r.vI - r.vp) + ' V &lt; 0.7 ✓ 不通' });
      } else {
        s.push({ t: 'Step 1　假設兩顆都 ON 試試。', note: '', eq: 'i<sub>R1</sub> = (5 − 0.7 − v′)/5k，v′ = v<sub>I</sub> − 0.7 = ' + f2(r.vp) + ' V' });
        s.push({ t: 'Step 2　算出 i<sub>D2</sub> ≤ 0 → D<sub>2</sub> 其實不通。', note: 'v<sub>I</sub> ≥ 5 V 時 v′ ≥ 4.3 V，R<sub>1</sub> 推不出電流。', eq: 'D<sub>2</sub> OFF：v<sub>O</sub> = V<sup>+</sup> = 5 V' });
        s.push({ t: 'Step 3　只剩 D<sub>1</sub> 那條。', note: '', eq: 'i<sub>D1</sub> = i<sub>R2</sub> = (' + f1(r.vI) + ' − 0.7 + 5)/10k = ' + f2(r.i1) + ' mA' });
      }
      return s;
    },
    answer: (g, r) => 'D<sub>1</sub> ' + (r.d1 ? 'ON' : 'OFF') + '、D<sub>2</sub> ' + (r.d2 ? 'ON' : 'OFF') + '：v<sub>O</sub> = ' + f2(r.vo) + ' V、v′ = ' + f2(r.vp) + ' V、i<sub>D1</sub> = ' + f2(r.i1) + ' mA、i<sub>D2</sub> = ' + f2(r.i2) + ' mA'
  });

  /* 07 Example 2.11 */
  E.liveExample('#ex-211', {
    title: 'Example 2.11 · 三顆二極體（電源可以改）',
    ratio: 0.3, minH: 120, maxH: 180,
    givens: [
      { id: 'x211-p', label: 'R<sub>1</sub> 上端', min: 2, max: 12, step: 1, value: 5, fmt: v => '+' + v + ' V' },
      { id: 'x211-a', label: 'R<sub>2</sub> 下端', min: -15, max: -2, step: 1, value: -10, fmt: v => v + ' V' },
      { id: 'x211-b', label: 'R<sub>3</sub> 下端', min: -12, max: -1, step: 1, value: -5, fmt: v => v + ' V' }
    ],
    compute: g => {
      const P = g['x211-p'], V1 = g['x211-a'], V2 = g['x211-b'];
      const all = SV.solve211([1, 1, 1], P, V1, V2);
      let fin = null;
      for (let m = 7; m >= 0 && !fin; m--) { const st = [(m >> 2) & 1, (m >> 1) & 1, m & 1], r = SV.solve211(st, P, V1, V2); if (r && r.ok) fin = Object.assign({ st }, r); }
      return { P, V1, V2, all, fin };
    },
    question: (g, r) => 'Fig 2.40：R<sub>1</sub> = R<sub>2</sub> = R<sub>3</sub> = 5 kΩ，上面接 <b>+' + r.P + ' V</b>，R<sub>2</sub> 下端 <b>' + r.V1 + ' V</b>、R<sub>3</sub> 下端 <b>' + r.V2 + ' V</b>，V<sub>γ</sub> = 0.7 V。求 I<sub>D1</sub>、I<sub>D2</sub>、I<sub>D3</sub>、V<sub>A</sub>、V<sub>B</sub>。',
    questionEn: (g, r) => 'Determine the current in each diode and the voltages V<sub>A</sub> and V<sub>B</sub> in the multidiode circuit shown in Figure 2.40 (supplies +' + r.P + ' V, ' + r.V1 + ' V, ' + r.V2 + ' V). Let V<sub>γ</sub> = 0.7 V for each diode.',
    steps: (g, r) => {
      const a = r.all, F = r.fin, s = [];
      s.push({ t: 'Step 1　先假設三顆都 ON（講義的起手式）。', note: 'D<sub>3</sub> 通 → V<sub>B</sub> = 0 − 0.7；D<sub>2</sub> 通 → V<sub>A</sub> = V<sub>B</sub> + 0.7 = 0。', eq: 'V<sub>B</sub> = −0.7 V、V<sub>A</sub> = 0 V' });
      if (a) s.push({ t: 'Step 2　在 V<sub>A</sub> 節點做 KCL。', note: 'I<sub>R1</sub> = I<sub>D2</sub> + I<sub>D1</sub>。', eq: 'I<sub>D1</sub> = (0 − 0.7 − (' + r.V1 + '))/5 = ' + f2(a.I[0]) + ' mA；I<sub>R1</sub> = (' + r.P + ' − 0)/5 = ' + f2(a.IR1) + ' mA ⇒ I<sub>D2</sub> = ' + f2(a.I[1]) + ' mA' });
      if (a && a.ok) { s.push({ t: 'Step 3　全部符合。', note: '', eq: 'I<sub>D3</sub> = ' + f2(a.I[2]) + ' mA &gt; 0' }); return s; }
      s.push({ t: 'Step 3　有電流是負的 → 那顆其實不通，重新假設。', note: '「假設 ON 就檢查電流方向」。', eq: '新假設：' + ['D<sub>1</sub>', 'D<sub>2</sub>', 'D<sub>3</sub>'].map((n, i) => n + (F.st[i] ? ' ON' : ' OFF')).join('、') });
      s.push({ t: 'Step 4　照新假設重算。', note: F.st[0] && !F.st[1] ? 'D<sub>2</sub> 斷開後，左邊變成 +' + r.P + ' → R<sub>1</sub> → D<sub>1</sub> → R<sub>2</sub> → ' + r.V1 + ' 一條串聯；右邊 0 → D<sub>3</sub> → R<sub>3</sub> → ' + r.V2 + '。' : '', eq: 'I<sub>D1</sub> = ' + f2(F.I[0]) + ' mA、I<sub>D2</sub> = ' + f2(F.I[1]) + ' mA、I<sub>D3</sub> = ' + f2(F.I[2]) + ' mA；V<sub>A</sub> = ' + f2(F.VA) + ' V、V<sub>B</sub> = ' + f2(F.VB) + ' V' });
      s.push({ t: 'Step 5　檢查每一顆。', note: F.chk.map(c => c[0]).join('；'), eq: '✓ 符合假設' });
      return s;
    },
    answer: (g, r) => r.fin ? 'I<sub>D1</sub> = ' + f2(r.fin.I[0]) + ' mA、I<sub>D2</sub> = ' + f2(r.fin.I[1]) + ' mA、I<sub>D3</sub> = ' + f2(r.fin.I[2]) + ' mA、V<sub>A</sub> = ' + f2(r.fin.VA) + ' V、V<sub>B</sub> = ' + f2(r.fin.VB) + ' V' : '—'
  });

  /* 08 OR／AND 閘 */
  E.liveExample('#ex-or', {
    title: '例題 · 二極體 OR／AND 閘（Table 2.1、2.2 的那張電路）',
    ratio: 0.3, minH: 120, maxH: 180,
    givens: [
      { id: 'xo-g', label: '閘', min: 1, max: 2, step: 1, value: 1, fmt: v => (v === 1 ? 'OR' : 'AND') },
      { id: 'xo-a', label: 'V<sub>1</sub>', min: 0, max: 5, step: 0.5, value: 5, fmt: v => v.toFixed(1) + ' V' },
      { id: 'xo-b', label: 'V<sub>2</sub>', min: 0, max: 5, step: 0.5, value: 0, fmt: v => v.toFixed(1) + ' V' }
    ],
    compute: g => { const or = g['xo-g'] === 1, a = g['xo-a'], b = g['xo-b']; return Object.assign({ or, a, b }, or ? SV.orG(a, b) : SV.andG(a, b)); },
    question: (g, r) => (r.or ? 'OR 閘（D 由輸入指向輸出，R = 10 kΩ 接地）' : 'AND 閘（D 由輸出指向輸入，R = 10 kΩ 接 +5 V）') + '，V<sub>1</sub> = <b>' + f1(r.a) + ' V</b>、V<sub>2</sub> = <b>' + f1(r.b) + ' V</b>，V<sub>γ</sub> = 0.7 V。求 I<sub>D1</sub>、I<sub>D2</sub>、V<sub>O</sub>、I。',
    questionEn: (g, r) => 'For the two-input diode ' + (r.or ? 'OR' : 'AND') + ' gate with V<sub>1</sub> = ' + f1(r.a) + ' V and V<sub>2</sub> = ' + f1(r.b) + ' V (V<sub>γ</sub> = 0.7 V, R = 10 kΩ), find I<sub>D1</sub>, I<sub>D2</sub>, V<sub>O</sub> and I.',
    steps: (g, r) => {
      const hi = Math.max(r.a, r.b), lo = Math.min(r.a, r.b);
      if (r.or) return hi <= 0.7 ? [{ t: 'Step 1　輸入都不夠 0.7 V。', note: '兩顆都推不動。', eq: 'D<sub>1</sub>、D<sub>2</sub> 不通 ⇒ I = 0、V<sub>O</sub> = 0' }] : [
        { t: 'Step 1　哪顆會通？', note: '輸入比較高的那顆先通，把 V<sub>O</sub> 拉上去；另一顆兩端電壓不夠就不通。', eq: (r.a === r.b ? '兩個一樣高 → D<sub>1</sub>、D<sub>2</sub> 都通' : (r.a > r.b ? 'D<sub>1</sub> 通、D<sub>2</sub> 不通' : 'D<sub>2</sub> 通、D<sub>1</sub> 不通')) },
        { t: 'Step 2　KVL（V<sub>i</sub> − V<sub>γ</sub> − IR = 0）。', note: '', eq: f1(hi) + ' − 0.7 − I(10k) = 0 ⇒ I = ' + f2(r.I) + ' mA' },
        { t: 'Step 3　輸出與各二極體電流。', note: r.a === r.b ? '兩顆一樣，電流平分。' : '', eq: 'V<sub>O</sub> = ' + f1(hi) + ' − 0.7 = ' + f1(r.vo) + ' V；I<sub>D1</sub> = ' + f3(r.i1) + '、I<sub>D2</sub> = ' + f3(r.i2) + ' mA' }];
      return lo >= 4.3 ? [{ t: 'Step 1　兩個輸入都夠高。', note: 'V<sub>O</sub> 被 R 拉到 +5 V，兩顆二極體兩端都不到 0.7 V。', eq: 'D<sub>1</sub>、D<sub>2</sub> 不通 ⇒ I = 0、V<sub>O</sub> = 5 V' }] : [
        { t: 'Step 1　哪顆會通？', note: '輸入比較低的那顆通，把 V<sub>O</sub> 拉下來。', eq: (r.a === r.b ? 'D<sub>1</sub>、D<sub>2</sub> 都通' : (r.a < r.b ? 'D<sub>1</sub> 通、D<sub>2</sub> 不通' : 'D<sub>2</sub> 通、D<sub>1</sub> 不通')) },
        { t: 'Step 2　V<sub>O</sub> = 最低輸入 + V<sub>γ</sub>。', note: '', eq: 'V<sub>O</sub> = ' + f1(lo) + ' + 0.7 = ' + f1(r.vo) + ' V' },
        { t: 'Step 3　電流。', note: '', eq: 'I = (5 − ' + f1(r.vo) + ')/10k = ' + f2(r.I) + ' mA；I<sub>D1</sub> = ' + f3(r.i1) + '、I<sub>D2</sub> = ' + f3(r.i2) + ' mA' }];
    },
    answer: (g, r) => 'V<sub>O</sub> = ' + f1(r.vo) + ' V（邏輯 ' + (r.vo > 2.5 ? '1' : '0') + '）、I = ' + f2(r.I) + ' mA、I<sub>D1</sub> = ' + f3(r.i1) + ' mA、I<sub>D2</sub> = ' + f3(r.i2) + ' mA'
  });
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
