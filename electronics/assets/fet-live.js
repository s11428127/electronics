/* ============================================================
   電子學「會動的故事」共用零件（12/29，CH3 PART 8～CH4 PART 3）→ window.__LF
   需要：story.js、shared/live.js（__LIVE）。顏色照 live-story skill：黃＝電壓、輸入訊號；青＝電流；紅＝結果、限制線。
   - iD(vgs, vds, K, Vt, lam)：MOSFET 電流（截止 0、非飽和、飽和）
   - mos(x, y, o)：NMOS 符號（閘極在左），端點 G(x-34,y)、D(x+12,y-40)、S(x+12,y+40)
   - gnd(x, y)、vdd(x, y, 字)
   - cs(o)：分壓偏壓共源極電路（可選 src、rsi、rs、cs、rd、out:'d'|'s'），電流點 flow 名稱 o.fl（預設 'id'）
   - ssm(o)：小訊號等效電路（V_i、R_1∥R_2、g_mV_gs、r_o、R_D、R_S），受控源電流點 'ig'
   - fam(A, K, Vt, vgs[], lam)：輸出特性曲線一族（回傳 path 字串陣列）
   ============================================================ */
(function () {
  'use strict';
  const W = window.__LIVE; if (!W) return;
  const { el, wire, flow, tx, g } = W, r1 = W.r1;

  const iD = (vgs, vds, K, Vt, lam) => { const ov = vgs - Vt; if (ov <= 0) return 0; const v = Math.max(0, vds); return v < ov ? K * (2 * ov * v - v * v) : K * ov * ov * (1 + (lam || 0) * v); };
  const gnd = (x, y) => '<path class="ln" d="M' + x + ' ' + y + ' v6 M' + (x - 10) + ' ' + (y + 6) + ' h20 M' + (x - 6) + ' ' + (y + 10) + ' h12 M' + (x - 2.5) + ' ' + (y + 14) + ' h5" style="stroke-width:1.6"/>';
  const vdd = (x, y, s) => '<path class="ln" d="M' + (x - 9) + ' ' + y + ' h18"/>' + tx(x, y - 7, s || 'V_{DD}', 't', 12.5);
  const mos = (x, y, o) => { o = o || {};
    return g(o.k, '<path class="ln" d="M' + (x - 34) + ' ' + y + ' H' + (x - 12) + ' M' + (x - 12) + ' ' + (y - 20) + ' V' + (y + 20) + '" style="stroke-width:2"/>' +
      '<path class="ln" d="M' + (x - 5) + ' ' + (y - 24) + ' V' + (y + 24) + '" style="stroke-width:3"/>' +
      '<path class="ln" d="M' + (x - 5) + ' ' + (y - 16) + ' H' + (x + 12) + ' V' + (y - 40) + ' M' + (x - 5) + ' ' + (y + 16) + ' H' + (x + 12) + ' V' + (y + 40) + '" style="stroke-width:2"/>' +
      '<path class="di" d="M' + (x + 8) + ' ' + (y + 16) + ' l-7 -4 v8 Z"/>' +
      (o.lab === false ? '' : tx(x - 26, y - 8, 'G', 'tm', 10.5) + tx(x + 20, y - 30, 'D', 'tm', 10.5, null, 'start') + tx(x + 20, y + 36, 'S', 'tm', 10.5, null, 'start'))); };

  /* 分壓偏壓 CS：o = { x(閘極節點), y(閘極高度), src, rsi, rs, cs, rd, out, fl, n, top, bot, lab:{} } */
  function cs(o) {
    o = Object.assign({ x: 160, y: 205, src: true, rsi: true, rs: false, cs: false, rd: true, out: 'd', fl: 'id', n: 9, top: 112, bot: 290, cc: true }, o || {});
    const L = Object.assign({ r1: 'R_1', r2: 'R_2', rd: 'R_D', rs: 'R_S', rsi: 'R_{Si}', vdd: 'V_{DD}', cc: 'C_C', cs: 'C_S', vi: 'v_i', vo: 'v_o' }, o.lab || {});
    const xg = o.x, y = o.y, xm = xg + 80, xd = xm + 12, yD = y - 40, yS = y + 40, T = o.top, B = o.bot;
    let s = '';
    s += vdd(xd, T, L.vdd) + (o.div === false ? '' : wire('M' + xg + ' ' + T + ' H' + xd));
    s += (o.div === false ? '' : el('r', xg, T, xg, y, L.r1, { lx: -38, a: 'end' }) + el('r', xg, y, xg, B, L.r2, { lx: -38, a: 'end' }) + gnd(xg, B));
    s += wire('M' + xg + ' ' + y + ' H' + (xm - 34)) + '<circle class="di" cx="' + xg + '" cy="' + y + '" r="2.6"/>';
    s += mos(xm, y, { lab: false });
    if (o.rd) s += el('r', xd, T, xd, yD, L.rd, { lx: 2 }); else s += wire('M' + xd + ' ' + T + ' V' + yD);
    const xo = xd + 62;
    if (o.out === 'd' && o.rd) s += wire('M' + xd + ' ' + (yD + 4) + ' H' + xo) + '<circle class="di" cx="' + xd + '" cy="' + (yD + 4) + '" r="2.6"/><circle class="ln" cx="' + xo + '" cy="' + (yD + 4) + '" r="3.2" style="stroke-width:1.5"/>' + tx(xo + 8, yD + 9, L.vo, 'tr', 14, null, 'start');
    if (o.rs) {
      s += el('r', xd, yS, xd, B, L.rs, { lx: o.cs ? -58 : 2, a: o.cs ? 'end' : 'start' }) + gnd(xd, B);
      if (o.cs) s += wire('M' + xd + ' ' + (yS + 6) + ' H' + (xd + 36) + ' M' + xd + ' ' + (B - 2) + ' H' + (xd + 36)) + el('c', xd + 36, yS + 6, xd + 36, B - 2, L.cs, { lx: -2 });
    } else s += wire('M' + xd + ' ' + yS + ' V' + B) + gnd(xd, B);
    if (o.out === 's') s += wire('M' + xd + ' ' + (yS + 8) + ' H' + xo) + '<circle class="di" cx="' + xd + '" cy="' + (yS + 8) + '" r="2.6"/><circle class="ln" cx="' + xo + '" cy="' + (yS + 8) + '" r="3.2" style="stroke-width:1.5"/>' + tx(xo + 8, yS + 13, L.vo, 'tr', 14, null, 'start');
    if (o.src) {
      const xs = xg - 112;
      s += el('vs', xs, B, xs, y, '', { c: 'y' }) + tx(xs - 22, (y + B) / 2 + 5, L.vi, 'ty', 14, null, 'end') + gnd(xs, B);
      if (o.rsi) s += el('r', xs, y, xs + 56, y, L.rsi); else s += wire('M' + xs + ' ' + y + ' H' + (xs + 56));
      if (o.cc) s += el('c', xs + 56, y, xg, y, L.cc); else s += wire('M' + (xs + 56) + ' ' + y + ' H' + xg);
    }
    s += '<g data-l="' + o.fl + 'g">' + flow(o.fl, [[xd, T + 2], [xd, yD], [xd, yS], [xd, B - 2]], o.n, 'c', 3.6) + '</g>';
    return s;
  }

  /* 小訊號等效電路：o = { x0, y0(上線), y1(下線), src:'v'|'vx'|'short'|false, r12, ro, rd, rs, cs, rsi, out, rl } */
  function ssm(o) {
    o = Object.assign({ x0: 40, yT: 130, yB: 280, src: 'v', r12: true, ro: true, rd: true, rs: false, rsi: false, gm0: false }, o || {});
    const T = o.yT, B = o.yB, xv = o.x0, xr12 = xv + 95, xg = xr12 + 55, xs = xg + 110, xro = xs + 70, xrd = xro + 65, xo = xrd + (o.out === 'vx' ? 75 : 50), yS = o.rs ? B - 62 : B;
    let s = '';
    if (o.src === 'v') s += el('vs', xv, B, xv, T, '', { c: 'y' }) + tx(xv - 22, (T + B) / 2 + 5, o.vlab || 'V_i', 'ty', 14, null, 'end');
    else if (o.src === 'vx') s += el('vs', xv, B, xv, T, '', { c: 'y' }) + tx(xv - 22, (T + B) / 2 + 5, 'v_x', 'ty', 14, null, 'end');
    else if (o.src === 'short') s += wire('M' + xv + ' ' + T + ' V' + B) + tx(xv + 4, T - 10, 'V_i = 0（短路）', 'ty', 12, null, 'start');
    s += wire('M' + xv + ' ' + B + ' H' + (xg + 18) + ' M' + xs + ' ' + B + ' H' + xo);
    if (o.rsi) s += el('r', xv, T, xr12, T, 'R_{Si}'); else s += wire('M' + xv + ' ' + T + ' H' + xr12);
    s += wire('M' + xr12 + ' ' + T + ' H' + xg);
    if (o.r12) s += el('r', xr12, T, xr12, B, o.r12lab || 'R_1∥R_2', { lx: -52, a: 'end', fs: 12.5 });
    s += '<circle class="ln" cx="' + xg + '" cy="' + T + '" r="3.4" style="stroke-width:1.5"/>' + tx(xg, T - 10, 'G', 'tm', 11.5);
    /* V_gs：G 到 S */
    const ySn = o.rs ? yS : B;
    s += '<circle class="ln" cx="' + xg + '" cy="' + ySn + '" r="3.4" style="stroke-width:1.5"/>' + tx(xg - 4, ySn + (o.rs ? -10 : 16), 'S', 'tm', 11.5, null, 'end');
    s += tx(xg + 8, T + 22, '+', 'ty', 13, null, 'start') + tx(xg + 6, (T + ySn) / 2 + 5, 'V_{gs}', 'ty', 13.5, null, 'start') + tx(xg + 8, ySn - 8, '−', 'ty', 13, null, 'start');
    if (o.rs) s += wire('M' + xg + ' ' + yS + ' H' + xs);
    /* 受控源 */
    const ym = (T + yS) / 2;
    s += wire('M' + xs + ' ' + T + ' V' + (ym - 18) + ' M' + xs + ' ' + (ym + 18) + ' V' + yS) + '<path class="ln" d="M' + xs + ' ' + (ym - 18) + ' l16 18 l-16 18 l-16 -18 Z" style="stroke-width:1.8"/><path class="lc" d="M' + xs + ' ' + (ym - 9) + ' V' + (ym + 8) + ' m-4 -6 l4 7 l4 -7" style="stroke-width:2"/>';
    s += tx(xs - 20, ym + 5, 'g_mV_{gs}', 'tc', 13, null, 'end');
    if (o.gm0) s += '<path class="lr" d="M' + (xs - 12) + ' ' + (ym - 12) + ' l24 24 m0 -24 l-24 24" style="stroke-width:2.6"/>';
    if (o.rs) {
      if (o.cs) s += wire('M' + xs + ' ' + yS + ' V' + B) + tx(xs + 8, (yS + B) / 2 + 4, 'C_S 短路', 'tr', 11.5, null, 'start');
      else s += el('r', xs, yS, xs, B, 'R_S', { lx: 2 });
    }
    s += '<circle class="di" cx="' + xs + '" cy="' + T + '" r="2.6"/>' + tx(xs, T - 10, 'D', 'tm', 11.5);
    s += wire('M' + xs + ' ' + T + ' H' + xo);
    if (o.ro) s += el('r', xro, T, xro, B, 'r_o', { lx: 2 });
    if (o.rd) s += el('r', xrd, T, xrd, B, 'R_D', { lx: 2 });
    if (o.out === 'vx') s += el('vs', xo, B, xo, T, '', { c: 'y' }) + tx(xo + 22, (T + B) / 2 + 5, 'V_x', 'ty', 14, null, 'start');
    else s += '<circle class="ln" cx="' + xo + '" cy="' + T + '" r="3.4" style="stroke-width:1.5"/>' + tx(xo, T - 10, 'V_o', 'tr', 14);
    /* 受控源的電流：從 D 往下穿過受控源，經下線回到 R_D，往上 */
    const xl = o.rd ? xrd : xro, loopPts = [[xs, T + 4], [xs, (o.rs && !o.cs) ? yS - 2 : B - 2], [xl, B - 2], [xl, T + 4], [xs, T + 4]];
    s += '<g data-l="igg">' + flow('ig', loopPts, 16, 'c', 3.4) + '</g>';
    return s;
  }

  /* 輸出特性曲線一族 */
  const fam = (A, K, Vt, list, lam) => list.map(v => A.ln(x => iD(v, x, K, Vt, lam), 0, A.o.X[1] * .97, 120));
  /* 弦波：在 (x0..x0+w) 之間，中心 yc，振幅 amp(px)，相位 ph，n 個週期，跑到 u（0～1） */
  const sine = (x0, w, yc, amp, n, u, ph) => { let d = ''; const m = Math.max(2, Math.round(80 * u)); for (let i = 0; i <= m; i++) { const f = u * i / m, x = x0 + w * f; d += (i ? 'L' : 'M') + r1(x) + ' ' + r1(yc - amp * Math.sin(2 * Math.PI * n * f + (ph || 0))); } return d; };

  /* 會變的字也能有上下標：st(q, 名, 'A_v = −5.21') */
  const st = (q, n, s) => { const e = q.m[n]; if (!e || e._s === s) return; e._s = s; const fs = +e.getAttribute('font-size') || 14; e.innerHTML = W.T(0, 0, s, { fs }).replace(/^<text[^>]*>/, '').replace(/<\/text>$/, ''); };
  const D = window.__Story.draw || {}, chip = (x, y, a, b, k, o) => D.chip(x, y, W.M(a), b ? W.M(b) : b, k, o);
  window.__LF = { iD, gnd, vdd, mos, cs, ssm, fam, sine, st, chip };
})();
