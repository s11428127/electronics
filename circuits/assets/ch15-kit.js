/* ============================================================
   電路學 CH15 拉普拉斯轉換 共用工具（12/23）→ window.__L15
   M(s)：算式簡寫 → HTML。^{…}／^2 上標、_{…}／_1 下標、[[上|下]] 分數、√{…} 根號、「-」→「−」（兩邊都是英文字母時不換）
   U(s)：同樣的簡寫 → 純文字（下拉選項用：上標改成 ⁻²ᵗ 這種字元）
   G(o)：一張座標圖（SVG 片段，座標自己給 x, y, w, h）；fig(o, …)：一張或並排幾張完整 <svg>（題庫 fig 用）
     o = { x, y, w, h, X:[左, 右], Y:[下, 上], xt:[[值, 字]…], yt:[[值, 字]…], xl, yl, key,
           c:[{ p:[[x,y]…] 或 f: 函數（r:[起,迄]）, cls:'lna', k: key, fill: true, sw }], imp:[[x, 高, 字, key]], n:[[x, y, 字, cls, fs, a, key]], v:[[x, key]] 垂直虛線 }
   sp(o)：s 平面（極點 ×、零點 ○）：{ x, y, w, h, X, Y, p:[[σ, ω, 字, key]], z:[…], shade 左半平面 }
   st/it：題庫小工具；S/card/tx：故事小工具（文字都會先過 M）
   ============================================================ */
(function () {
  'use strict';
  const r1 = v => Math.round(v * 10) / 10;
  function M(s) {
    if (s === undefined || s === null) return s;
    s = String(s); let p;
    if (/<svg/.test(s)) return s;
    do { p = s;
      s = s.replace(/\^\{([^{}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^{}]*)\}/g, '<sub>$1</sub>').replace(/√\{([^{}]*)\}/g, '<span class="rt">√<span class="sq">$1</span></span>')
        .replace(/\[\[((?:(?!\[\[|\]\])[^|])*)\|((?:(?!\[\[|\]\])[\s\S])*)\]\]/g, '<span class="fr"><span>$1</span><span>$2</span></span>');
    } while (s !== p);
    s = s.replace(/\^([0-9A-Za-z])/g, '<sup>$1</sup>').replace(/_([0-9A-Za-z])/g, '<sub>$1</sub>');
    /* 只換標籤外面的減號 */
    return s.split(/(<[^>]*>)/).map((t, i) => i % 2 ? t : t.replace(/-/g, (m, at) => /[A-Za-z]/.test(t[at - 1] || '') && /[A-Za-z]/.test(t[at + 1] || '') ? '-' : '−')).join('');
  }
  const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '−': '⁻', '+': '⁺', '(': '⁽', ')': '⁾', a: 'ᵃ', b: 'ᵇ', n: 'ⁿ', s: 'ˢ', t: 'ᵗ', T: 'ᵀ', p: 'ᵖ', x: 'ˣ', ' ': '' };
  const SB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', n: 'ₙ', i: 'ᵢ', p: 'ₚ' };
  const mp = (t, d) => t.split('').map(c => d[c] === undefined ? c : d[c]).join('');
  const U = s => String(s).replace(/\^\{([^{}]*)\}/g, (m, t) => mp(t, SUP)).replace(/_\{([^{}]*)\}/g, (m, t) => mp(t, SB)).replace(/\^([0-9A-Za-z])/g, (m, t) => mp(t, SUP)).replace(/_([0-9A-Za-z])/g, (m, t) => mp(t, SB))
    .replace(/-/g, (m, at, t) => /[A-Za-z]/.test(t[at - 1] || '') && /[A-Za-z]/.test(t[at + 1] || '') ? '-' : '−');

  /* SVG 文字（<sup>／<sub> → tspan） */
  const kk = k => k ? ' data-k="' + k + '"' : '';
  function T(x, y, s, o) {
    o = o || {}; const fs = o.fs || 12;
    s = M(s).replace(/<sup>(.*?)<\/sup>/g, (m, t) => '<tspan font-size="' + r1(fs * .72) + '" dy="' + r1(-fs * .38) + '">' + t + '</tspan><tspan dy="' + r1(fs * .38) + '">\u200B</tspan>')
      .replace(/<sub>(.*?)<\/sub>/g, (m, t) => '<tspan font-size="' + r1(fs * .72) + '" dy="' + r1(fs * .25) + '">' + t + '</tspan><tspan dy="' + r1(-fs * .25) + '">\u200B</tspan>');
    return '<text class="' + (o.cls || 'ts') + '" x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + fs + '" text-anchor="' + (o.a || 'middle') + '" stroke="none"' + kk(o.k) + '>' + s + '</text>';
  }
  const head = (x, y, a, cls) => { const s = 7; return '<path class="' + (cls || 'ln') + '" d="M' + r1(x - s * Math.cos(a - .45)) + ' ' + r1(y - s * Math.sin(a - .45)) + ' L' + r1(x) + ' ' + r1(y) + ' L' + r1(x - s * Math.cos(a + .45)) + ' ' + r1(y - s * Math.sin(a + .45)) + '" style="stroke-width:1.6"/>'; };
  function G(o) {
    const x = o.x || 0, y = o.y || 0, w = o.w, h = o.h, [xa, xb] = o.X, [ya, yb] = o.Y;
    const PX = v => x + (v - xa) / (xb - xa) * w, PY = v => y + h - (v - ya) / (yb - ya) * h;
    const x0 = PX(Math.max(xa, Math.min(xb, 0))), y0 = PY(Math.max(ya, Math.min(yb, 0)));
    let s = '';
    (o.c || []).forEach(c => {
      const pts = c.p || (() => { const [a, b] = c.r || [xa, xb], q = []; for (let i = 0; i <= 80; i++) { const t = a + (b - a) * i / 80; q.push([t, c.f(t)]); } return q; })();
      const d = pts.map((p, i) => (i ? 'L' : 'M') + r1(PX(p[0])) + ' ' + r1(PY(Math.max(ya, Math.min(yb, p[1]))))).join(' ');
      if (c.fill) s += '<path class="accw"' + kk(c.k) + ' stroke="none" d="' + d + ' L' + r1(PX(pts[pts.length - 1][0])) + ' ' + r1(y0) + ' L' + r1(PX(pts[0][0])) + ' ' + r1(y0) + ' Z"/>';
      if (c.fill !== 'only') s += '<path class="' + (c.cls || 'lna') + '"' + kk(c.k) + ' d="' + d + '" style="stroke-width:' + (c.sw || 2.5) + '"/>';
    });
    let ax = '<path class="ln" d="M' + r1(x - (xa < 0 ? 0 : 6)) + ' ' + r1(y0) + ' H' + r1(x + w + 12) + ' M' + r1(x0) + ' ' + r1(y + h + (ya < 0 ? 0 : 4)) + ' V' + r1(y - 10) + '" style="stroke-width:1.4"/>' + head(x + w + 12, y0, 0) + head(x0, y - 10, -Math.PI / 2);
    ax += T(x + w + 16, y0 + 15, o.xl || 't', { cls: 'tm', fs: 12, a: 'end' }) + (o.yl ? T(x0 + 9, y - 6, o.yl, { cls: 'tm', fs: 12.5, a: 'start' }) : '');
    (o.xt || []).forEach(t => { const px = PX(t[0]); ax += '<path class="ln" d="M' + r1(px) + ' ' + r1(y0 - 3) + ' v6" style="stroke-width:1.2"/>' + T(px + (t[0] === 0 && ya < 0 ? -8 : 0), y0 + 16, t[1] === undefined ? t[0] : t[1], { fs: 11 }); });
    (o.yt || []).forEach(t => { const py = PY(t[0]); ax += '<path class="ln" d="M' + r1(x0 - 3) + ' ' + r1(py) + ' h6" style="stroke-width:1.2"/>' + T(x0 - 7, py + 4, t[1] === undefined ? t[0] : t[1], { fs: 11, a: 'end' }); });
    (o.v || []).forEach(v => { s += '<path class="ln dsh"' + kk(v[1]) + ' d="M' + r1(PX(v[0])) + ' ' + r1(y0) + ' V' + r1(y) + '" style="stroke-width:1.2"/>'; });
    (o.imp || []).forEach(i => { const px = PX(i[0]), py = PY(i[1]); s += '<g' + kk(i[3]) + '><path class="lna" d="M' + r1(px) + ' ' + r1(y0) + ' V' + r1(py) + '" style="stroke-width:2.6"/>' + head(px, py, i[1] < 0 ? Math.PI / 2 : -Math.PI / 2, 'lna') + (i[2] ? T(px + 7, py + 8, i[2], { cls: 'ta', fs: 12, a: 'start' }) : '') + '</g>'; });
    (o.n || []).forEach(n => { s += T(PX(n[0]), PY(n[1]), n[2], { cls: n[3] || 'ta', fs: n[4] || 12, a: n[5], k: n[6] }); });
    return o.key ? '<g data-k="' + o.key + '">' + ax + s + '</g>' : ax + s;
  }
  function sp(o) {
    const x = o.x || 0, y = o.y || 0, w = o.w, h = o.h, [xa, xb] = o.X, [ya, yb] = o.Y;
    const PX = v => x + (v - xa) / (xb - xa) * w, PY = v => y + h - (v - ya) / (yb - ya) * h;
    let s = o.shade ? '<rect class="accw" stroke="none" x="' + x + '" y="' + y + '" width="' + r1(PX(0) - x) + '" height="' + h + '"/>' : '';
    s += '<path class="ln" d="M' + x + ' ' + r1(PY(0)) + ' H' + (x + w + 8) + ' M' + r1(PX(0)) + ' ' + (y + h) + ' V' + (y - 8) + '" style="stroke-width:1.4"/>' + head(x + w + 8, PY(0), 0) + head(PX(0), y - 8, -Math.PI / 2) + T(x + w + 10, PY(0) + 16, 'σ', { cls: 'tm', fs: 13, a: 'end' }) + T(PX(0) + 9, y, 'jω', { cls: 'tm', fs: 13, a: 'start' });
    (o.xt || []).forEach(v => { s += T(PX(v), PY(0) + 15, v, { fs: 10.5 }) + '<path class="ln" d="M' + r1(PX(v)) + ' ' + r1(PY(0) - 3) + ' v6" style="stroke-width:1.1"/>'; });
    (o.z || []).forEach(p => { s += '<g' + kk(p[3]) + '><circle class="lna" cx="' + r1(PX(p[0])) + '" cy="' + r1(PY(p[1])) + '" r="6"/>' + (p[2] ? T(PX(p[0]), PY(p[1]) - 11, p[2], { cls: 'ta', fs: 12 }) : '') + '</g>'; });
    (o.p || []).forEach(p => { const a = PX(p[0]), b = PY(p[1]); s += '<g' + kk(p[3]) + '><path class="lna" d="M' + r1(a - 6) + ' ' + r1(b - 6) + ' l12 12 M' + r1(a + 6) + ' ' + r1(b - 6) + ' l-12 12" style="stroke-width:2.6"/>' + (p[2] ? T(a, b - 11, p[2], { cls: 'ta', fs: 12 }) : '') + '</g>'; });
    return o.key ? '<g data-k="' + o.key + '">' + s + '</g>' : s;
  }
  /* 完整 <svg>：每張圖給 { w, h, …G 的參數 }，左邊留 40、上面留 26 */
  function fig() {
    const a = Array.prototype.slice.call(arguments); let W = 0, H = 0, s = '';
    a.forEach(o => { const w = o.w || 230, h = o.h || 110, l = o.l || 42; s += (o.sp ? sp : G)(Object.assign({}, o, { x: W + l, y: 28, w, h })) + (o.cap ? T(W + l + w / 2, 28 + h + 38, o.cap, { cls: 'tm', fs: 12.5 }) : ''); W += l + w + 32; H = Math.max(H, 28 + h + (o.cap ? 48 : 26)); });
    return '<svg class="st-svg tp-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + Math.round(W * 1.15) + 'px;margin:0 auto" role="img" aria-label="波形圖">' + s + '</svg>';
  }
  const st = (t, eq, why) => ({ t: M(t), eq: M(eq || ''), why: M(why || '') });
  const it = o => { ['title', 'q', 'en', 'hint', 'idea', 'ans', 'note', 'cap'].forEach(k => { if (o[k]) o[k] = M(o[k]); }); o.steps = (o.steps || []).map(a => Array.isArray(a) ? st(a[0], a[1], a[2]) : a); if (!o.fig) o.fig = ''; return o; };

  const L = { M, U, T, G, sp, fig, st, it, head };
  /* 故事工具（有載 story.js、ch12-kit.js 才有） */
  if (window.__K12) {
    const K = window.__K12;
    /* rows：'文字' 或 [文字, class, 字級]；key 自動 r1、r2… */
    L.card = (rows, o) => { o = o || {}; const p = o.p || 'r';
      return K.calc(o.x || 110, o.y || 112, o.w || 420, rows.map((r, i) => { r = Array.isArray(r) ? r : [r]; return [M(r[0]), p + (i + 1), r[1] || 't', r[2] || o.fs || 15]; }), { k: o.k || 'cc', lh: o.lh || 36, title: o.title, a: o.a }); };
    /* steps：[字幕, on, off, mv/其他] */
    L.S = (t, en, svg, steps) => ({ t: M(t), en, svg, steps: steps.map(a => Object.assign({ sub: M(a[0]), on: a[1] || '' }, a[2] ? { off: a[2] } : {}, a[3] || {})) });
    L.tx = (x, y, s, cls, fs, k, a) => K.T(x, y, M(s), { cls: cls || 't', fs: fs || 14, k, a });
    L.chip = (x, y, a, b, k, acc, fs) => K.D.chip(x, y, M(a), b ? M(b) : null, k, { fs: fs || 14, acc });
    L.g = K.g; L.D = K.D; L.K = K;
    L.arrow = (x1, y1, x2, y2, k, cls) => K.D.arrow(x1, y1, x2, y2, k, cls || 'lna');
    L.box = (x, y, w, h, s, k, acc) => K.g(k, '<rect class="' + (acc ? 'accw' : 'card') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"' + (acc ? ' style="stroke:var(--s-acc);stroke-width:1.8"' : ' filter="url(#st-sh)"') + '/>' + K.T(x + w / 2, y + h / 2 + 5, M(s), { cls: acc ? 'ta' : 't', fs: 15 }));
  }
  window.__L15 = L;
})();
