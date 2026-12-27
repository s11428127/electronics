/* ============================================================
   傅立葉（期末）共用工具 window.__FK
   M('…')：算式小語法 → HTML。@f{上}{下} 分數、@i{下限}{上限} 積分、@s Σ(n=1→∞)、@l{底下} lim、_x／_{…} 下標、^x／^{…} 上標；HTML 標籤原樣通過。
   其餘是回傳 SVG 字串的畫圖工具：故事（640×400）與頁面小圖（360 寬）共用。
   ============================================================ */
(function () {
  'use strict';
  function M(s) {
    s = String(s); let i = 0;
    const group = () => {                       /* 讀一個 {…} 或單一字元 */
      if (s[i] !== '{') return s[i++];
      let d = 0; const a = i + 1;
      for (; i < s.length; i++) { if (s[i] === '{') d++; else if (s[i] === '}' && --d === 0) { i++; return s.slice(a, i - 1); } }
      throw new Error('括號沒有成對：' + s);
    };
    let o = '';
    while (i < s.length) {
      const c = s[i];
      if (c === '<') { const e = s.indexOf('>', i); if (e < 0) throw new Error('標籤沒有關：' + s); o += s.slice(i, e + 1); i = e + 1; }
      else if (c === '_') { i++; o += '<sub>' + M(group()) + '</sub>'; }
      else if (c === '^') { i++; o += '<sup>' + M(group()) + '</sup>'; }
      else if (c === '@') {
        const t = s[i + 1]; i += 2;
        if (t === 'f') { const a = M(group()), b = M(group()); o += '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>'; }
        else if (t === 'i') { const a = M(group()), b = M(group()); o += '<span class="ig"><i>∫</i><span><span>' + b + '</span><span>' + a + '</span></span></span>'; }
        else if (t === 's') o += '<span class="sg"><small>∞</small><i>Σ</i><small>n=1</small></span>';
        else if (t === 'l') o += '<span class="lm"><span>lim</span><small>' + M(group()) + '</small></span>';
        else throw new Error('不認得 @' + t);
      } else { o += c; i++; }
    }
    return o;
  }

  /* ---------- 圖 ---------- */
  const INK = 'var(--ink)', INK3 = 'var(--ink-3)', ACC = 'var(--accent)', LINE = 'var(--line)';
  const PI = Math.PI, n1 = v => Math.round(v * 10) / 10;
  const key = k => (k ? ' data-k="' + k + '"' : '');
  const g = (k, inner) => '<g' + key(k) + '>' + inner + '</g>';
  const small = (s, fs) => M(s)
    .replace(/<sup>(.*?)<\/sup>/g, (m, x) => '<tspan font-size="' + n1(fs * .7) + '" dy="' + n1(-fs * .4) + '">' + x + '</tspan><tspan dy="' + n1(fs * .4) + '">\u200B</tspan>')
    .replace(/<sub>(.*?)<\/sub>/g, (m, x) => '<tspan font-size="' + n1(fs * .7) + '" dy="' + n1(fs * .25) + '">' + x + '</tspan><tspan dy="' + n1(-fs * .25) + '">\u200B</tspan>');
  const tx = (x, y, s, o) => { o = o || {}; const fs = o.fs || 13; return '<text x="' + n1(x) + '" y="' + n1(y) + '" font-size="' + fs + '" text-anchor="' + (o.a || 'middle') + '" font-weight="' + (o.b ? 700 : 500) + '" style="fill:' + (o.acc ? ACC : o.dim ? INK3 : INK) + '' + (o.halo ? ';stroke:var(--surface);stroke-width:3px;paint-order:stroke' : ';stroke:none') + ';font-family:var(--font-body)"' + key(o.k) + '>' + small(s, fs) + '</text>'; };
  const poly = (pts, o) => { o = o || {}; return '<polyline points="' + pts.map(p => n1(p[0]) + ',' + n1(p[1])).join(' ') + '" style="fill:none;stroke:' + (o.c || (o.acc ? ACC : INK)) + ';stroke-width:' + (o.w || 2) + ';stroke-linejoin:round' + (o.dash ? ';stroke-dasharray:5 4' : '') + '"' + key(o.k) + '/>'; };
  const arrow = (x1, y1, x2, y2, o) => {
    o = o || {}; const a = Math.atan2(y2 - y1, x2 - x1), L = 7, c = o.c || (o.acc ? ACC : INK);
    return '<g style="stroke:' + c + ';fill:none;stroke-width:' + (o.w || 1.5) + '"' + key(o.k) + '><line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '"/><polyline points="' +
      [[x2 - L * Math.cos(a - .45), y2 - L * Math.sin(a - .45)], [x2, y2], [x2 - L * Math.cos(a + .45), y2 - L * Math.sin(a + .45)]].map(p => n1(p[0]) + ',' + n1(p[1])).join(' ') + '"/></g>';
  };
  const box = (x, y, w, h, s, o) => { o = o || {}; return g(o.k, '<rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="8" style="fill:' + (o.acc ? 'color-mix(in srgb, var(--accent) 12%, var(--surface))' : 'var(--surface)') + ';stroke:' + (o.acc ? ACC : INK) + ';stroke-width:1.5"/>' + tx(x, y + (o.fs || 14) * .36, s, { fs: o.fs || 14, acc: o.acc, b: 1 })); };

  /* 座標圖。o：x y w h（畫布上的框）、X Y（資料範圍）、xl yl 軸名、tx ty 刻度 [[值, 字]]、
     fill [{p, neg, k}]、lines [{p, acc, dash, w, k}]、stems [[n, 值, 字?]]、k 整張圖的 key */
  function plot(o) {
    const px = v => o.x + (v - o.X[0]) / (o.X[1] - o.X[0]) * o.w, py = v => o.y + o.h - (v - o.Y[0]) / (o.Y[1] - o.Y[0]) * o.h;
    const fs = o.fs || 12, y0 = py(0), x0 = px(Math.max(0, o.X[0])); let s = '';
    const P = a => a.map(p => [px(p[0]), py(p[1])]);
    (o.fill || []).forEach(f => { s += '<polygon points="' + P(f.p).map(p => n1(p[0]) + ',' + n1(p[1])).join(' ') + '" style="stroke:none;fill:' + (f.neg ? 'var(--bad)' : ACC) + ';fill-opacity:' + (f.o || .2) + '"' + key(f.k) + '/>'; });
    s += arrow(o.x - 4, y0, o.x + o.w + 12, y0, { c: INK3, w: 1.2 }) + arrow(x0, o.y + o.h + 4, x0, o.y - 10, { c: INK3, w: 1.2 });
    if (o.xl) s += tx(o.x + o.w + 16, y0 + 4, o.xl, { fs, a: 'start', dim: 1 });
    if (o.yl) s += tx(x0 + 7, o.y - 4, o.yl, { fs, a: 'start', dim: 1 });
    (o.stems || []).forEach(t => { const x = px(t[0]), y = py(t[1]); s += '<line x1="' + n1(x) + '" x2="' + n1(x) + '" y1="' + n1(y0) + '" y2="' + n1(y) + '" style="stroke:' + ACC + ';stroke-width:' + (o.sw || 2.6) + '"/>' + (o.nodot ? '' : '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + (t[1] ? 3 : 2) + '" style="stroke:none;fill:' + ACC + '"/>'); });
    (o.lines || []).forEach(l => { s += poly(P(l.p), l); });
    (o.tx || []).forEach(t => { const up = t[2] === 'up'; s += '<line x1="' + n1(px(t[0])) + '" x2="' + n1(px(t[0])) + '" y1="' + n1(y0 - 3) + '" y2="' + n1(y0 + 3) + '" style="stroke:' + INK3 + '"/>' + tx(px(t[0]) + (t[3] || 0), up ? y0 - 7 : y0 + fs + 4, t[1], { fs: fs - 1, dim: 1, halo: 1 }); });
    (o.ty || []).forEach(t => { s += '<line x1="' + n1(x0 - 3) + '" x2="' + n1(x0 + 3) + '" y1="' + n1(py(t[0])) + '" y2="' + n1(py(t[0])) + '" style="stroke:' + INK3 + '"/>' + tx(t[2] ? x0 + 6 : x0 - 6, py(t[0]) + (t[2] === 2 ? -6 : 4), t[1], { fs: fs - 1, a: t[2] ? 'start' : 'end', dim: 1, halo: 1 }); });
    return g(o.k, s);
  }
  const svg = (w, h, inner, label) => '<svg class="ffig" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + (label || '圖') + '">' + inner + '</svg>';
  const samp = (f, a, b, n) => { n = n || 240; const r = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; r.push([x, f(x)]); } return r; };
  /* 週期分段常數波：segs = [[a, b, 值]…] 剛好蓋一個週期 */
  function wave(segs, T, a, b) {
    const r = [], k0 = Math.floor((a - segs[segs.length - 1][1]) / T) - 1;
    for (let k = k0; k * T + segs[0][0] < b; k++) segs.forEach(s => { const p = Math.max(a, s[0] + k * T), q = Math.min(b, s[1] + k * T); if (q > p + 1e-9) r.push([p, s[2]], [q, s[2]]); });
    return r;
  }
  const area = (f, a, b) => [[a, 0]].concat(samp(f, a, b, 60), [[b, 0]]);
  /* 單位圓：mode 'cos' → cos nπ；'sin' → sin(nπ/2) */
  function circle(cx, cy, r, mode, o) {
    o = o || {}; const fs = o.fs || 12, K = o.k || '';
    const dot = (x, y, k) => '<circle cx="' + x + '" cy="' + y + '" r="5" style="fill:' + ACC + ';stroke:none"' + key(k) + '/>';
    let s = g(K && K + '0', '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" style="fill:none;stroke:' + INK + ';stroke-width:1.6"/>' + arrow(cx - r - 14, cy, cx + r + 16, cy, { c: INK3, w: 1.1 }) + arrow(cx, cy + r + 14, cx, cy - r - 16, { c: INK3, w: 1.1 }));
    const pt = (x, y, lx, ly, a, t1, t2, k) => g(k, dot(x, y) + tx(lx, ly, t1, { fs, a, acc: 1, b: 1 }) + tx(lx, ly + fs + 3, t2, { fs: fs - 1, a, dim: 1 }));
    if (mode === 'cos') s += pt(cx + r, cy, cx + r + 20, cy - 8, 'start', 'n 偶數：+1', 'n = 2, 4, 6…', K && K + '1') + pt(cx - r, cy, cx - r - 18, cy - 8, 'end', 'n 奇數：−1', 'n = 1, 3, 5…', K && K + '2');
    else s += g(K && K + '1', dot(cx, cy - r) + tx(cx + 14, cy - r - 9, '+1', { fs, a: 'start', acc: 1, b: 1 }) + tx(cx + 18 + fs * 1.6, cy - r - 9, 'n = 1, 5, 9…', { fs: fs - 1, a: 'start', dim: 1 })) +
      g(K && K + '2', dot(cx, cy + r) + tx(cx + 14, cy + r + fs + 6, '−1', { fs, a: 'start', acc: 1, b: 1 }) + tx(cx + 18 + fs * 1.6, cy + r + fs + 6, 'n = 3, 7, 11…', { fs: fs - 1, a: 'start', dim: 1 })) +
      g(K && K + '3', dot(cx + r, cy) + dot(cx - r, cy) + tx(cx + r + 20, cy - 8, '0', { fs, a: 'start', acc: 1, b: 1 }) + tx(cx + r + 20, cy + fs - 4, 'n 偶數', { fs: fs - 1, a: 'start', dim: 1 }));
    return s;
  }
  const mx = s => '<div class="mx">' + M(s) + '</div>';
  window.__FK = { M, mx, tx, g, poly, arrow, box, plot, svg, samp, wave, area, circle, PI };
})();
