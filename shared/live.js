/* ============================================================
   會動的故事零件（全站共用，12/29）→ window.__LIVE
   用法、規則、範例：.claude/skills/live-story/SKILL.md（動故事前先讀）
   載入順序：story.js → live.js → <章>-story.js；取代 __Story：__LIVE.mount('#story', { id, title, after, scenes })
   不改 shared/story.js：requestAnimationFrame 每格更新目前那一幕。
   V(標題, 英文, { svg, p0:{參數起始值}, k:變化快慢, live(q, P, t, 第幾步), setup(q, hand) }, steps)
     steps：[字幕, 出現, 消失, { p:{ 參數: 目標值 } }] —— 換步時參數慢慢變過去，圖跟著變形
   q（畫筆）：q.d(名, path)、q.txt、q.arr(名,x1,y1,x2,y2)、q.dot(名,x,y)、q.op、q.tr、q.flow(名,px)、q.knob(名,角度)、q.pole(名,x,y)
   每按一步動畫從頭播一次就停（t 停在 end）：end 沒寫＝最慢的 sweep 跑完、至少 3.2 秒；自己寫 t % N 循環的幕要給 end: 秒數 或 第幾步 => 秒數（要比 N 小一點，停在完整的畫面）
   元素用 data-l="名"（會動），顯示／隱藏照舊用 data-k
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story) return;
  const css = document.createElement('style');
  const DK = '--v-y:#f2bd4e;--v-yt:#f2bd4e;--v-c:#55d3e6;--v-r:#f4806f';
  css.textContent = '.story{--v-y:#e09a00;--v-yt:#a96a00;--v-c:#0784a0;--v-r:#cf3d2e}' +
    ':root[data-theme="dark"] .story{' + DK + '}@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .story{' + DK + '}}' +
    ['y', 'c', 'r'].map(c => '.st-svg .l' + c + '{fill:none;stroke:var(--v-' + c + ');stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}' +
      '.st-svg .f' + c + '{fill:var(--v-' + c + ');fill-opacity:.2;stroke:none}.st-svg .d' + c + '{fill:var(--v-' + c + ');stroke:none}.st-svg .t' + c + '{fill:var(--v-' + (c === 'y' ? 'yt' : c) + ');font-weight:700}').join('') +
    '.st-svg .li{fill:none;stroke:var(--s-ink);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.st-svg .di{fill:var(--s-ink)}' +
    '.st-svg .thin{stroke-width:1.5;opacity:.38}.st-svg .dl{stroke-dasharray:4 5;stroke-width:1.3;opacity:.7}.st-svg .disc{fill:var(--v-y);fill-opacity:.1;stroke:var(--v-y);stroke-opacity:.35;stroke-width:1.2}' +
    '.st-svg .grab{cursor:grab;touch-action:none}';
  document.head.appendChild(css);

  const r1 = v => Math.round(v * 10) / 10;
  /* ---------- 算式、座標圖 ---------- */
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
    const x0 = o.left ? x : PX(Math.max(xa, Math.min(xb, 0))), y0 = PY(Math.max(ya, Math.min(yb, 0)));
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
  function Ax(o) {
    const px = v => o.x + (v - o.X[0]) / (o.X[1] - o.X[0]) * o.w, py = v => o.y + o.h - (v - o.Y[0]) / (o.Y[1] - o.Y[0]) * o.h, cl = v => Math.max(o.Y[0], Math.min(o.Y[1], v));
    const pts = (f, a, b, n) => { const q = []; n = n || 110; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; q.push([t, f(t)]); } return q; };
    return { px, py, o,
      /* 超出上下界的地方斷開，不要畫成平的 */
      ln: (f, a, b, n) => { let s = '', up = true; pts(f, a, b, n).forEach(p => { const out = p[1] > o.Y[1] + 1e-6 || p[1] < o.Y[0] - 1e-6; if (out) { up = true; return; } s += (up ? 'M' : 'L') + r1(px(p[0])) + ' ' + r1(py(p[1])); up = false; }); return s || 'M0 0'; },
      ar: (f, a, b, n) => { if (b <= a) return 'M0 0'; const y0 = r1(py(0)); return 'M' + r1(px(a)) + ' ' + y0 + pts(f, a, b, n).map(p => 'L' + r1(px(p[0])) + ' ' + r1(py(cl(p[1])))).join('') + 'L' + r1(px(b)) + ' ' + y0 + 'Z'; },
      pl: p => p.map((v, i) => (i ? 'L' : 'M') + r1(px(v[0])) + ' ' + r1(py(v[1]))).join('') };
  }
  /* 標記元素 */
  const P = (name, cls, extra) => '<path data-l="' + name + '" class="' + cls + '" d="M0 0"' + (extra || '') + '/>';
  const dot = (name, cls, r) => '<circle data-l="' + name + '" class="' + cls + '" r="' + (r || 5) + '" cx="-50" cy="-50"/>';
  /* 箭頭＝桿子＋實心頭 */
  const arr = (name, c, w) => '<path data-l="' + name + '" class="l' + c + '" style="stroke-width:' + (w || 3) + '" d="M0 0"/><path data-l="' + name + 'h" class="d' + c + '" d="M0 0"/>';
  /* 會變的字（只放純文字） */
  const num = (name, x, y, cls, fs, a) => '<text data-l="' + name + '" class="' + cls + '" x="' + x + '" y="' + y + '" font-size="' + (fs || 15) + '" text-anchor="' + (a || 'middle') + '"></text>';


  /* ---------- 靜態小零件（字串） ---------- */
  const g = (k, inner) => '<g' + kk(k) + '>' + inner + '</g>', D = window.__Story.D || {};
  const tx = (x, y, s, cls, fs, k, a) => T(x, y, s, { cls: cls || 't', fs: fs || 14, k, a });
  const arrow = (x1, y1, x2, y2, k, cls) => g(k, '<path class="' + (cls || 'ln') + '" d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '"/>' + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), cls || 'ln'));
  const box = (x, y, w, h, s, k, c, fs) => g(k, '<rect class="card" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"' + (c ? ' style="stroke:var(--v-' + c + ');stroke-width:1.8"' : ' filter="url(#st-sh)"') + '/>' + tx(x + w / 2, y + h / 2 + (fs || 16) * .36, s, c ? 't' + c : 't', fs || 16));
  /* 計算卡：rows = '算式' 或 [算式, class, 字級]，key 自動 p1、p2…（卡片本體 k） */
  const card = (rows, o) => { const lh = o.lh || 36, p = o.p || 'r', h = rows.length * lh + 18 + (o.title ? 24 : 0);
    return g(o.k || 'cc', '<rect class="card" x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + h + '" rx="12" filter="url(#st-sh)"/>' + (o.title ? tx(o.x + 16, o.y + 24, o.title, 'ts', 12.5, null, 'start') : '')) +
      rows.map((r, i) => { r = Array.isArray(r) ? r : [r]; return tx(o.x + 16, o.y + 9 + (o.title ? 24 : 0) + lh * i + lh * .66, r[0], r[1] || 't', r[2] || 15, p + (i + 1), 'start'); }).join(''); };
  /* 上下分數 */
  const tw = (s, fs) => { let w = 0; for (const c of M(s).replace(/<su[pb]>(.*?)<\/su[pb]>/g, (m, t) => t.slice(0, Math.ceil(t.length * .72))).replace(/<[^>]+>/g, '')) w += c.charCodeAt(0) > 0x2e80 ? fs : fs * .56; return w; };
  const frac = (x, y, a, b, cls, fs, k) => { fs = fs || 16; const w = Math.max(tw(a, fs), tw(b, fs)) + 8; return g(k, tx(x, y - fs * .5, a, cls, fs) + '<path d="M' + r1(x - w / 2) + ' ' + y + ' H' + r1(x + w / 2) + '" class="ln" style="stroke-width:1.5' + (cls && cls !== 't' ? ';stroke:var(--v-' + cls.slice(1) + ')' : '') + '"/>' + tx(x, y + fs * 1.12, b, cls, fs)); };
  /* 電路元件：el('r'|'l'|'c'|'vs'|'z', x1, y1, x2, y2, 字, {k, c:顏色, lx, ly 字的位移}) */
  const el = (t, x1, y1, x2, y2, s, o) => { o = o || {}; const n = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, m = n / 2, B = { r: 22, l: 24, c: 5, vs: 17, z: 24 }[t]; let b = '';
    if (t === 'r') { b = 'M' + (m - 22); for (let i = 0; i < 6; i++) b += (i ? ' L' : ' 0 L') + r1(m - 22 + 3.67 + i * 7.33) + ' ' + (i % 2 ? 8 : -8); b = '<path d="' + b + ' L' + (m + 22) + ' 0"/>'; }
    if (t === 'l') b = '<path d="M' + (m - 24) + ' 0' + ' a6 7 0 0 1 12 0'.repeat(4) + '"/>';
    if (t === 'c') b = '<path d="M' + (m - 5) + ' -13 V13 M' + (m + 5) + ' -13 V13"/>';
    if (t === 'vs') b = '<circle cx="' + m + '" cy="0" r="17"/><path transform="rotate(' + (-a) + ' ' + m + ' 0)" d="M' + (m - 9) + ' 0 q4.5 -10 9 0 t9 0"/>';
    if (t === 'z') b = '<rect x="' + (m - 24) + '" y="-11" width="48" height="22" rx="4"/>';
    const v = Math.abs(x2 - x1) < Math.abs(y2 - y1);
    return g(o.k, '<g class="ln"' + (o.c ? ' style="stroke:var(--v-' + o.c + ')"' : '') + ' transform="translate(' + x1 + ' ' + y1 + ') rotate(' + r1(a) + ')"><path d="M0 0 H' + r1(m - B) + ' M' + r1(m + B) + ' 0 H' + r1(n) + '"/>' + b + '</g>' + (s ? tx((x1 + x2) / 2 + (v ? 24 : 0) + (o.lx || 0), (y1 + y2) / 2 + (v ? 5 : t === 'c' ? -19 : -16) + (o.ly || 0), s, o.c ? 't' + o.c : 't', o.fs || 14, null, v ? (o.a || 'start') : 'middle') : '')); };
  const wire = (d, k) => g(k, '<path class="ln" d="' + d + '"/>');
  /* 流動的點：flow(名, [[x,y]…] 路徑, 顆數, 顏色) → live 裡 q.flow(名, 走了幾 px) */
  const flow = (name, pts, n, c, r) => { let len = 0; const seg = pts.slice(1).map((p, i) => { const l = Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]); len += l; return l; }); FL.push({ pts, seg, len, n }); return '<g data-l="' + name + '" data-fl="' + (FL.length - 1) + '">' + ('<circle class="d' + (c || 'c') + '" r="' + (r || 3.4) + '" cx="-50" cy="-50"/>').repeat(n) + '</g>'; };
  const FL = [];
  /* 旋鈕：knob(名, x, y, r) → q.knob(名, 角度)，0＝朝上 */
  const knob = (name, x, y, r) => '<circle class="card" cx="' + x + '" cy="' + y + '" r="' + r + '" filter="url(#st-sh)"/><circle class="ln2" cx="' + x + '" cy="' + y + '" r="' + (r + 6) + '" stroke-dasharray="2 5"/><path data-l="' + name + '" data-c="' + x + ' ' + y + '" class="li" style="stroke-width:3.4" d="M' + x + ' ' + (y - r * .35) + ' V' + (y - r + 4) + '"/>';
  /* s 平面底圖（左半邊淡黃）與極點 ✕、零點 ○ */
  const plane = (a, A) => '<rect class="fy" x="' + a.x + '" y="' + a.y + '" width="' + r1(A.px(0) - a.x) + '" height="' + a.h + '" style="fill-opacity:.09"/>' + sp(Object.assign({}, a, { p: [] }));
  const pole = (name, c) => P(name, 'l' + (c || 'r'), ' style="stroke-width:3.2"');
  const axis = (o, more) => G(Object.assign({ x: o.x, y: o.y, w: o.w, h: o.h, X: o.X, Y: o.Y }, more));
  /* 掃描：跑 a 秒到 1 就停住（只播一次，2027/1/1 使用者定；第三個參數是舊的停頓秒數，已不用） */
  let NOW = 0, NEED = 0;
  const sweep = (t, a) => { NEED = Math.max(NEED, NOW - t + a); return clamp(t / a, 0, 1); }, mix = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

  function pen(svg) {
    const m = {}; svg.querySelectorAll('[data-l]').forEach(e => { m[e.dataset.l] = e; });
    const set = (n, a, v) => { const e = m[n]; if (e && e['_' + a] !== v) { e.setAttribute(a, v); e['_' + a] = v; } };
    const q = { svg, m, d: (n, d) => set(n, 'd', d), dot: (n, x, y) => { set(n, 'cx', r1(x)); set(n, 'cy', r1(y)); }, op: (n, v) => set(n, 'opacity', Math.max(0, Math.min(1, v)).toFixed(2)), tr: (n, v) => set(n, 'transform', v),
      flow: (n, off) => { const e = m[n], f = e && FL[e.dataset.fl]; if (!f) return; Array.prototype.forEach.call(e.children, (c, i) => { let d = (((off + i * f.len / f.n) % f.len) + f.len) % f.len, j = 0; while (j < f.seg.length - 1 && d > f.seg[j]) { d -= f.seg[j]; j++; } const a = f.pts[j], b = f.pts[j + 1], u = d / f.seg[j]; c.setAttribute('cx', r1(a[0] + (b[0] - a[0]) * u)); c.setAttribute('cy', r1(a[1] + (b[1] - a[1]) * u)); }); },
      knob: (n, a) => { const e = m[n]; if (e) set(n, 'transform', 'rotate(' + r1(a) + ' ' + e.dataset.c + ')'); },
      pole: (n, x, y) => set(n, 'd', 'M' + r1(x - 6) + ' ' + r1(y - 6) + 'l12 12m0 -12l-12 12'),
      txt: (n, s) => { const e = m[n]; if (e && e.textContent !== s) e.textContent = s; },
      arr: (n, x1, y1, x2, y2) => { const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy); if (l < 1.5) { q.d(n, 'M0 0'); q.d(n + 'h', 'M0 0'); return; }
        const h = Math.min(12, l * .6), ux = dx / l, uy = dy / l, bx = x2 - ux * h, by = y2 - uy * h, w = h * .42;
        q.d(n, 'M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(bx) + ' ' + r1(by)); q.d(n + 'h', 'M' + r1(x2) + ' ' + r1(y2) + 'L' + r1(bx - uy * w) + ' ' + r1(by + ux * w) + 'L' + r1(bx + uy * w) + ' ' + r1(by - ux * w) + 'Z'); } };
    return q;
  }

  /* 一幕：steps = [字幕, 出現的 key, 消失的 key, { p:{…} }] */
  const S = (t, en, svg, steps) => ({ t: M(t), en, svg, steps: steps.map(a => Object.assign({ sub: M(a[0]), on: a[1] || '' }, a[2] ? { off: a[2] } : {}, a[3] || {})) });
  const V = (t, en, o, steps) => { const s = S(t, en, o.svg, steps); s.lv = o; return s; };

  const MIN = 3.2;
  function mount(sel, def) {
    def.scenes.forEach((s, i) => { if (s.lv) s.svg = '<g data-lv="' + i + '">' + s.svg + '</g>'; });
    const api = window.__Story(sel, def); if (!api) return api;
    const root = document.querySelector(sel), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let g = null, q = null, C = {}, sj = -1, T = 0, E = MIN, last = 0, vis = true, man = false, jump = '';
    const goal = (i, j) => { const s = def.scenes[i], G = Object.assign({}, s.lv.p0); for (let n = 0; n <= j; n++) Object.assign(G, s.steps[n].p || {}); return G; };
    const hand = { set: v => { man = true; Object.assign(C, v); }, get P() { return C; } };
    /* 播放時間：開頭等 .35 秒讓東西浮現，最後 .6 秒慢慢煞車，停在 E */
    const clock = () => { const u = Math.max(0, T - .35), d = .3, r = u - (E - d); return r <= 0 ? u : r >= 2 * d ? E : E - d + r - r * r / (4 * d); };
    function frame(now) {
      requestAnimationFrame(frame);
      const [i, j] = api.pos, s = def.scenes[i]; if (!s.lv) return;
      const el = root.querySelector('.st-art [data-lv="' + i + '"]'); if (!el) return;
      if ((!vis || document.hidden) && el === g && j === sj) { last = now; return; }   /* 看不到就暫停，但開頭那一格先畫好 */
      const dt = Math.min(.06, (now - last) / 1000); last = now;
      if (el !== g) { g = el; q = pen(el); T = 0; C = goal(i, j); if (j === 0) Object.assign(C, s.lv.p0); sj = j; man = false; if (s.lv.setup) s.lv.setup(q, hand); }
      if (j !== sj) { sj = j; man = false; T = 0; } else T += dt;
      if (jump === i + ':' + j) { T = 1e3; if (!man) Object.assign(C, goal(i, j)); }
      if (!man) { const G = goal(i, j), a = still ? 1 : 1 - Math.exp(-dt * (s.lv.k || 3.2)); Object.keys(G).forEach(n => { C[n] += (G[n] - C[n]) * a; if (Math.abs(G[n] - C[n]) < 1e-4) C[n] = G[n]; }); }
      const end = typeof s.lv.end === 'function' ? s.lv.end(j) : s.lv.end;
      if (end) E = end; if (still) T = 1e3;
      NOW = clock(); NEED = 0; s.lv.live(q, C, NOW, j); if (!end) E = Math.max(MIN, NEED);
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { vis = es[es.length - 1].intersectionRatio >= .35; }, { threshold: [0, .35, .5] }).observe(root.querySelector('.st-stage') || root);   /* 看得到才播，捲走就先停 */
    api.finish = () => { jump = api.pos.join(':'); };   /* 檢查用：直接跳到播完的樣子 */
    requestAnimationFrame(frame);
    return api;
  }

  /* 可以拖的 s 平面：在 rect[data-l=hit] 上按住拖 */
  function drag(q, h, A, lim) {
    const hit = q.m.hit; if (!hit) return; let on = false;
    const mv = e => { const m = hit.getScreenCTM(); if (!m) return; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()), o = A.o;
      const x = o.X[0] + (p.x - o.x) / o.w * (o.X[1] - o.X[0]), y = o.Y[0] + (o.y + o.h - p.y) / o.h * (o.Y[1] - o.Y[0]);
      const c = (v, a) => Math.max(a[0], Math.min(a[1], v)); let sg = c(x, lim.x), om = c(y, lim.y); if (Math.abs(sg) < .07) sg = 0; if (Math.abs(om) < .3) om = 0; h.set({ sg, om }); };
    hit.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); on = true; try { hit.setPointerCapture(e.pointerId); } catch (_) {} mv(e); });
    hit.addEventListener('pointermove', e => { if (on) { e.stopPropagation(); mv(e); } });
    ['pointerup', 'pointercancel'].forEach(n => hit.addEventListener(n, e => { if (on) e.stopPropagation(); on = false; }));
  }
  const fx = (v, n) => { const s = v.toFixed(n === undefined ? 1 : n); return (Number(s) === 0 ? s.replace('-', '') : s).replace('-', '−'); };
  const sj = (a, b) => { a = Math.round(a * 10) / 10; b = Math.round(b * 10) / 10; return (a ? fx(a) : b ? '' : '0') + (b ? (a ? (b > 0 ? ' + ' : ' − ') : (b < 0 ? '−' : '')) + 'j' + fx(Math.abs(b)) : ''); };

  /* 最常用的一條線：淡底線＋粗線＋點。run(名, 顏色) → go(q, 名, 座標, 函數, 起, 迄, 跑到幾成 0～1) */
  const run = (n, c, w) => P(n + 'a', 'l' + c + ' thin') + P(n + 'w', 'l' + c, w ? ' style="stroke-width:' + w + '"' : '') + dot(n + 'd', 'd' + c, 4.5);
  const go = (q, n, A, f, a, b, u, m) => { const z = a + (b - a) * Math.max(.005, u), v = f(z), o = A.o.Y; q.d(n + 'a', A.ln(f, a, b, m || 160)); q.d(n + 'w', A.ln(f, a, z, m || 160)); q.dot(n + 'd', A.px(z), v >= o[0] - .01 && v <= o[1] + .01 ? A.py(v) : -50); };
  window.__LIVE = { V, S, mount, pen, Ax, P, dot, arr, num, drag, fx, sj, M, T, G, sp, g, tx, arrow, box, card, frac, el, wire, flow, knob, plane, pole, axis, sweep, mix, clamp, ease, head, r1, run, go };
})();
