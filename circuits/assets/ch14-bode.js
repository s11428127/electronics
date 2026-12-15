/* ============================================================
   電路學 CH14 波德圖工具（12/15，CH14 PART 2～5 共用）→ window.__BD
   因子（標準式 14.15）：
     { t:'k', v }              常數 K（負的 → 相位 −180°）
     { t:'o', n }              (jω)^n：n = 1 原點零點、−1 原點極點
     { t:'s', a, n }           (1 + jω/a)^n：n = 1 簡單零點、−1 簡單極點、±2 重根
     { t:'q', wn, z, n }       [1 + j2ζω/ωn + (jω/ωn)^2]^n：n = −1 二次極點
   BD.asym(F, w) → {m(dB), p(°)} 直線近似；BD.exact(F, w) → 真正的值
   BD.plot(F, o) → SVG 片段（o: x, y, w, h, lo, hi（十的次方）, kind 'm'|'p', ymin, ymax, ystep, exact, comps, marks, key, lab）
   BD.fig(F, o) → 一張完整 <svg class="st-svg tp-svg">（上：大小、下：相位）
   ============================================================ */
(function () {
  'use strict';
  const L10 = Math.log10, RAD = Math.PI / 180, r1 = v => Math.round(v * 10) / 10;
  const esc = s => String(s);
  function T(x, y, s, o) {
    o = o || {};
    const sub = String(s).replace(/<sub>(.*?)<\/sub>/g, '<tspan baseline-shift="sub" font-size="75%">$1</tspan>').replace(/<sup>(.*?)<\/sup>/g, '<tspan baseline-shift="super" font-size="75%">$1</tspan>');
    return '<text class="' + (o.cls || 'ts') + '" x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + (o.fs || 11) + '" text-anchor="' + (o.a === 'start' ? 'start' : o.a === 'end' ? 'end' : 'middle') + '"' + (o.k ? ' data-k="' + o.k + '"' : '') + '>' + sub + '</text>';
  }
  /* 一個因子的直線近似 */
  function a1(f, w) {
    const lw = L10(w);
    if (f.t === 'k') return { m: 20 * L10(Math.abs(f.v)), p: f.v < 0 ? -180 : 0 };
    if (f.t === 'o') return { m: 20 * f.n * lw, p: 90 * f.n };
    if (f.t === 's') {
      const u = lw - L10(f.a);
      return { m: u > 0 ? 20 * f.n * u : 0, p: f.n * (u <= -1 ? 0 : u >= 1 ? 90 : 45 * (u + 1)) };
    }
    if (f.t === 'q') {
      const u = lw - L10(f.wn);
      return { m: u > 0 ? 40 * f.n * u : 0, p: f.n * (u <= -1 ? 0 : u >= 1 ? 180 : 90 * (u + 1)) };
    }
    return { m: 0, p: 0 };
  }
  function e1(f, w) {
    if (f.t === 'k') return { m: 20 * L10(Math.abs(f.v)), p: f.v < 0 ? -180 : 0 };
    if (f.t === 'o') return { m: 20 * f.n * L10(w), p: 90 * f.n };
    if (f.t === 's') { const x = w / f.a; return { m: 10 * f.n * L10(1 + x * x), p: f.n * Math.atan(x) / RAD }; }
    if (f.t === 'q') { const x = w / f.wn, re = 1 - x * x, im = 2 * f.z * x; return { m: 10 * f.n * L10(re * re + im * im), p: f.n * Math.atan2(im, re) / RAD }; }
    return { m: 0, p: 0 };
  }
  const sum = (fn) => (F, w) => F.reduce((s, f) => { const v = fn(f, w); return { m: s.m + v.m, p: s.p + v.p }; }, { m: 0, p: 0 });
  const asym = sum(a1), exact = sum(e1);
  const wlab = l => l >= 0 ? String(Math.pow(10, l)) : '0.' + '0'.repeat(-l - 1) + '1';

  function plot(F, o) {
    const x = o.x, y = o.y, W = o.w, H = o.h, lo = o.lo, hi = o.hi, mag = o.kind !== 'p';
    const ymin = o.ymin, ymax = o.ymax, step = o.ystep || (mag ? 20 : 90);
    const X = w => x + (L10(w) - lo) / (hi - lo) * W, Y = v => y + H - (v - ymin) / (ymax - ymin) * H;
    const clip = v => Math.max(ymin - (ymax - ymin) * 0.02, Math.min(ymax + (ymax - ymin) * 0.02, v));
    let s = '';
    if (!o.noAxes) {
    for (let l = lo; l <= hi; l++) { const xx = X(Math.pow(10, l)); s += '<path class="ln2" d="M' + r1(xx) + ' ' + y + ' V' + (y + H) + '" style="opacity:.55"/>' + (o.nolab ? '' : T(xx, y + H + 14, wlab(l), { fs: 10.5 })); }
    for (let v = Math.ceil(ymin / step) * step; v <= ymax + 1e-9; v += step) { const yy = Y(v); s += '<path class="ln2" d="M' + x + ' ' + r1(yy) + ' H' + (x + W) + '" style="opacity:' + (v === 0 ? 1 : 0.45) + '"/>' + T(x - 5, yy + 4, (v < 0 ? '−' + (-v) : v) + (mag ? '' : '°'), { fs: 10, a: 'end' }); }
    s += '<path class="ln" d="M' + x + ' ' + (y - 6) + ' V' + (y + H) + ' H' + (x + W + 8) + '" style="stroke-width:1.4"/>';
    s += T(x - 5, y - 9, mag ? (o.lab || '|H| (dB)') : (o.lab || 'φ'), { fs: 11, cls: 'tm', a: 'end' }) + (o.nolab ? '' : T(x + W + 10, y + H + 4, 'ω', { fs: 12, cls: 'tm', a: 'start' }));
    }
    const N = 200, line = fn => {   /* 超出範圍的部分不畫（在邊界上切斷，不要貼著邊界畫平線） */
      let d = '', pen = false, px = 0, pv = 0;
      for (let i = 0; i <= N; i++) {
        const w = Math.pow(10, lo + (hi - lo) * i / N), v0 = fn(w), v = mag ? v0.m : v0.p, xx = X(w), inR = v >= ymin - 1e-6 && v <= ymax + 1e-6;
        if (inR) {
          if (!pen) { if (i) { const b = pv < ymin ? ymin : ymax, f = (b - pv) / (v - pv); d += 'M' + r1(px + (xx - px) * f) + ' ' + r1(Y(b)) + 'L'; } else d += 'M'; pen = true; } else d += 'L';
          d += r1(xx) + ' ' + r1(Y(v)) + ' ';
        } else if (pen) { const b = v < ymin ? ymin : ymax, f = (b - pv) / (v - pv); d += 'L' + r1(px + (xx - px) * f) + ' ' + r1(Y(b)) + ' '; pen = false; }
        px = xx; pv = v;
      }
      return d || 'M0 0';
    };
    if (o.comps) F.forEach(f => { if (f.t === 'k' && !mag && f.v > 0) return; s += '<path class="ln dsh" d="' + line(w => a1(f, w)) + '" style="stroke-width:1.3;opacity:.55"/>'; });
    if (o.exact) s += '<path class="ln dsh" d="' + line(w => exact(F, w)) + '" style="stroke-width:1.5;opacity:.7"/>';
    if (!o.noCurve) s += o.as === 'comp' ? '<path class="ln dsh" d="' + line(w => asym(F, w)) + '" style="stroke-width:1.6;opacity:.7"/>' : '<path class="lna" d="' + line(w => asym(F, w)) + '" style="stroke-width:' + (o.sw || 2.6) + '"/>';
    (o.marks || []).forEach(m => { const xx = X(m[0]), v = asym(F, m[0]), yy = Y(clip(mag ? v.m : v.p)); s += '<circle class="ta" cx="' + r1(xx) + '" cy="' + r1(yy) + '" r="3.6"/>' + (m[1] ? T(xx + (m[3] || 0), yy + (m[2] || -8), m[1], { fs: 10.5, cls: 'ta' }) : ''); });
    (o.notes || []).forEach(n => { s += T(X(n[0]), Y(n[1]), n[2], { fs: n[3] || 10.5, cls: n[4] || 'tm' }); });
    return o.key ? '<g data-k="' + o.key + '">' + s + '</g>' : s;
  }
  function fig(F, o) {
    o = o || {};
    const lo = o.lo == null ? -1 : o.lo, hi = o.hi == null ? 3 : o.hi;
    const m = plot(F, Object.assign({ x: 70, y: 26, w: 530, h: 150, lo, hi, kind: 'm', ymin: o.m ? o.m[0] : -40, ymax: o.m ? o.m[1] : 40, ystep: o.m ? o.m[2] : 20, comps: o.comps, exact: o.exact, marks: o.mm, notes: o.mn }, o.mo || {}));
    const p = o.noPhase ? '' : plot(F, Object.assign({ x: 70, y: 226, w: 530, h: 120, lo, hi, kind: 'p', ymin: o.p ? o.p[0] : -90, ymax: o.p ? o.p[1] : 90, ystep: o.p ? o.p[2] : 45, comps: o.comps, exact: o.exact, marks: o.pm, notes: o.pn }, o.po || {}));
    const hgt = o.noPhase ? 218 : 384;
    const leg = '<g>' + '<path class="lna" d="M430 ' + (hgt - 10) + ' h22" style="stroke-width:2.6"/>' + T(456, hgt - 6, '直線近似', { fs: 10.5, a: 'start', cls: 'tm' }) +
      (o.exact ? '<path class="ln dsh" d="M510 ' + (hgt - 10) + ' h22" style="stroke-width:1.5;opacity:.7"/>' + T(536, hgt - 6, '真正的', { fs: 10.5, a: 'start', cls: 'tm' }) : '') + '</g>';
    return '<svg class="st-svg tp-svg" viewBox="0 0 640 ' + hgt + '" role="img" aria-label="波德圖">' + m + p + leg + '</svg>';
  }
  /* 把因子寫成標準式（HTML）—— 給計算卡、題目用 */
  function std(F) {
    const nm = [], dn = []; let K = 1;
    F.forEach(f => {
      if (f.t === 'k') K = f.v;
      else if (f.t === 'o') (f.n > 0 ? nm : dn).push(Math.abs(f.n) > 1 ? '(jω)<sup>' + Math.abs(f.n) + '</sup>' : 'jω');
      else if (f.t === 's') (f.n > 0 ? nm : dn).push('(1 + jω/' + f.a + ')' + (Math.abs(f.n) > 1 ? '<sup>' + Math.abs(f.n) + '</sup>' : ''));
      else if (f.t === 'q') (f.n > 0 ? nm : dn).push('[1 + j' + (2 * f.z) + 'ω/' + f.wn + ' + (jω/' + f.wn + ')<sup>2</sup>]');
    });
    return (K !== 1 || !nm.length ? K + ' ' : '') + (nm.join('') || (K === 1 ? '1' : '')) + (dn.length ? ' / ' + dn.join('') : '');
  }
  window.__BD = { asym, exact, a1, e1, plot, fig, std, T };
})();
