/* CH15 互動模組共用的 canvas 畫圖工具（12/23）→ window.__B15。需要 app.js、ch12.js（__CX）、ch15-kit.js */
(function () {
  'use strict';
  const E = window.__EE, X = window.__CX, L = window.__L15; if (!E || !X || !L) return;
  const { C, label, labelCJK } = E;
  /* 係數 1 不寫：1s → s、1u(t) → u(t) */
  const M = s => L.M(typeof s === 'string' ? s.replace(/(^|[^\d.A-Za-z_^])1(?=s\b|u\(t\)|[vi]\b|e\^\{)/g, '$1') : s);
  /* 一張座標圖；o = { x, y, w, h, X, Y, xt, yt, yl, xl }，回傳 { PX, PY, line, fill, dot, vline, imp } */
  function ax(ctx, o) {
    const [xa, xb] = o.X, [ya, yb] = o.Y;
    const PX = v => o.x + (v - xa) / (xb - xa) * o.w, PY = v => o.y + o.h - (Math.max(ya, Math.min(yb, v)) - ya) / (yb - ya) * o.h;
    const x0 = PX(Math.max(xa, Math.min(xb, 0))), y0 = PY(0);
    const P = { PX, PY, x0, y0 };
    P.axes = () => {
      ctx.strokeStyle = C['ink-3']; ctx.lineWidth = 1.1; ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(o.x, y0); ctx.lineTo(o.x + o.w, y0); ctx.moveTo(x0, o.y - 6); ctx.lineTo(x0, o.y + o.h); ctx.stroke();
      (o.xt || []).forEach(v => { const a = Array.isArray(v) ? v : [v, v]; const x = PX(a[0]); ctx.beginPath(); ctx.moveTo(x, y0 - 3); ctx.lineTo(x, y0 + 3); ctx.stroke(); label(ctx, x, y0 + 12, String(a[1]).replace('-', '−'), C['ink-3'], 10); });
      (o.yt || []).forEach(v => { const a = Array.isArray(v) ? v : [v, v]; const y = PY(a[0]); ctx.beginPath(); ctx.moveTo(x0 - 3, y); ctx.lineTo(x0 + 3, y); ctx.stroke(); label(ctx, x0 - 6, y, String(a[1]).replace('-', '−'), C['ink-3'], 10, 'right'); });
      if (o.yl) labelCJK(ctx, x0 + 6, o.y - 8, M(o.yl), C.ink, 12, 'left', '600');
      if (o.xl !== '') label(ctx, o.x + o.w, y0 - 10, o.xl || 't', C['ink-3'], 11, 'right');
      return P;
    };
    P.path = (f, a, b, n) => { n = n || 240; ctx.beginPath(); for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n, y = PY(f(t)); i ? ctx.lineTo(PX(t), y) : ctx.moveTo(PX(t), y); } };
    P.line = (f, c, w, a, b, dash) => { ctx.setLineDash(dash || []); ctx.strokeStyle = c || C.accent; ctx.lineWidth = w || 2.4; P.path(f, a === undefined ? xa : a, b === undefined ? xb : b); ctx.stroke(); ctx.setLineDash([]); return P; };
    P.fill = (f, c, a, b, al) => { if (b <= a) return P; ctx.globalAlpha = al || .2; ctx.fillStyle = c || C.accent; P.path(f, a, b); ctx.lineTo(PX(b), y0); ctx.lineTo(PX(a), y0); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; return P; };
    P.poly = (pts, c, w, dash) => { ctx.setLineDash(dash || []); ctx.strokeStyle = c || C.accent; ctx.lineWidth = w || 2.4; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(PX(p[0]), PY(p[1])) : ctx.moveTo(PX(p[0]), PY(p[1]))); ctx.stroke(); ctx.setLineDash([]); return P; };
    P.dot = (t, v, c, r) => { E.disc(ctx, PX(t), PY(v), r || 5, c || C.accent, C.surface); return P; };
    P.vline = (t, c) => { ctx.setLineDash([4, 4]); ctx.strokeStyle = c || C['ink-3']; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(PX(t), o.y); ctx.lineTo(PX(t), o.y + o.h); ctx.stroke(); ctx.setLineDash([]); return P; };
    P.txt = (t, v, s, c, fs, a) => { labelCJK(ctx, PX(t), PY(v), M(s), c || C['ink-2'], fs || 11.5, a || 'left', '600'); return P; };
    P.pole = (a, b, c) => { const x = PX(a), y = PY(b); ctx.strokeStyle = c || C.accent; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(x - 6, y - 6); ctx.lineTo(x + 6, y + 6); ctx.moveTo(x + 6, y - 6); ctx.lineTo(x - 6, y + 6); ctx.stroke(); return P; };
    return P;
  }
  /* 可點的切換鈕：.seg 裡的 button[data-v] */
  function seg(id, cb) { const b = document.getElementById(id); if (!b) return; b.addEventListener('click', e => { const t = e.target.closest('button[data-v]'); if (!t) return; mark(t); cb(t.dataset.v); });
    function mark(t) { b.querySelectorAll('button').forEach(q => { const on = q === t; q.setAttribute('aria-pressed', on); q.style.cssText = on ? 'background:var(--accent);color:var(--surface);border-color:var(--accent)' : ''; }); }
    mark(b.querySelector('button')); }
  const integ = (f, a, b, n) => { n = n || 800; let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += f(a + (i + .5) * h); return s * h; };
  const g = (v, n) => String(X.g(Math.abs(v) < 1e-9 ? 0 : v, n || 4)).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  /* 有正負號的係數：k(−3) → ' − 3' */
  const pm = (v, n) => (v < 0 ? ' − ' : ' + ') + g(Math.abs(v), n);
  window.__B15 = { ax, seg, integ, g, pm, M, Q: q => window.__ch12Quiz && window.__ch12Quiz(q.map(a => ({ zh: M(a.zh), en: M(a.en), o: a.o.map(o => o.map(M)), a: 0, e: M(a.e) })), q.end),
    live: (id, c) => { const w = f => (a, b) => M(f(a, b)); const o = Object.assign({ ratio: .4, minH: 180, maxH: 250 }, c); o.question = w(c.question); o.questionEn = w(c.questionEn); o.answer = w(c.answer);
      o.steps = (a, b) => c.steps(a, b).map(s => ({ t: M(s[0]), eq: M(s[1]), after: M(s[2] || '') })); o.givens = c.givens.map(q => ({ id: q[0], label: M(q[1]), min: q[2], max: q[3], step: q[4], value: q[5], fmt: v => M(g(v, 4) + (q[6] || '')) })); return E.liveExample(id, o); } };
})();
