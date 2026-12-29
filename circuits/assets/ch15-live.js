/* ============================================================
   會動的故事零件（12/29，參考解說影片：波形一直跑、箭頭一直轉、同一張圖變形不換頁）→ window.__LIVE
   不動 shared/story.js：照樣用 __Story，另外用 requestAnimationFrame 更新目前那一幕。
   ------------------------------------------------------------
   V(標題, 英文, { svg, p0:{參數起始值}, k:變化快慢, live(q, P, t, now), setup(q, api) }, steps)
     steps：[字幕, on, off, { p:{ 參數: 目標值 } }] —— 按下一步時參數會「慢慢變過去」，圖就跟著變形
   q：這一幕的畫筆。q.d(名, path)、q.txt(名, 字)、q.arr(名, x1, y1, x2, y2)、q.dot(名, x, y)、q.op(名, 透明度)、q.tr(名, transform)
     元素用 data-l="名" 標記（顯示／隱藏照舊用 data-k）
   Ax({x,y,w,h,X,Y})：座標換算；.ln(f,a,b) 曲線、.ar(f,a,b) 面積
   顏色：y 黃＝訊號 f(t)　c 青＝尺 e^{-st}　r 紅＝相乘、面積（跟影片「電壓、電流、功率」同一套）
   ============================================================ */
(function () {
  'use strict';
  const L = window.__L15; if (!window.__Story || !L || !L.S) return;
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

  function pen(svg) {
    const m = {}; svg.querySelectorAll('[data-l]').forEach(e => { m[e.dataset.l] = e; });
    const set = (n, a, v) => { const e = m[n]; if (e && e['_' + a] !== v) { e.setAttribute(a, v); e['_' + a] = v; } };
    const q = { svg, m, d: (n, d) => set(n, 'd', d), dot: (n, x, y) => { set(n, 'cx', r1(x)); set(n, 'cy', r1(y)); }, op: (n, v) => set(n, 'opacity', Math.max(0, Math.min(1, v)).toFixed(2)), tr: (n, v) => set(n, 'transform', v),
      txt: (n, s) => { const e = m[n]; if (e && e.textContent !== s) e.textContent = s; },
      arr: (n, x1, y1, x2, y2) => { const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy); if (l < 1.5) { q.d(n, 'M0 0'); q.d(n + 'h', 'M0 0'); return; }
        const h = Math.min(12, l * .6), ux = dx / l, uy = dy / l, bx = x2 - ux * h, by = y2 - uy * h, w = h * .42;
        q.d(n, 'M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(bx) + ' ' + r1(by)); q.d(n + 'h', 'M' + r1(x2) + ' ' + r1(y2) + 'L' + r1(bx - uy * w) + ' ' + r1(by + ux * w) + 'L' + r1(bx + uy * w) + ' ' + r1(by - ux * w) + 'Z'); } };
    return q;
  }

  const V = (t, en, o, steps) => { const s = L.S(t, en, o.svg, steps); s.lv = o; return s; };

  function mount(sel, def) {
    def.scenes.forEach((s, i) => { if (s.lv) s.svg = '<g data-lv="' + i + '">' + s.svg + '</g>'; });
    const api = window.__Story(sel, def); if (!api) return api;
    const root = document.querySelector(sel), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let g = null, q = null, C = {}, si = -1, sj = -1, t0 = 0, last = 0, vis = true, man = false;
    const goal = (i, j) => { const s = def.scenes[i], G = Object.assign({}, s.lv.p0); for (let n = 0; n <= j; n++) Object.assign(G, s.steps[n].p || {}); return G; };
    const hand = { set: v => { man = true; Object.assign(C, v); }, get P() { return C; } };
    function frame(now) {
      requestAnimationFrame(frame);
      if (!vis || document.hidden) { last = now; return; }
      const [i, j] = api.pos, s = def.scenes[i]; if (!s.lv) return;
      const el = root.querySelector('.st-art [data-lv="' + i + '"]'); if (!el) return;
      const dt = Math.min(.06, (now - last) / 1000); last = now;
      if (el !== g) { g = el; q = pen(el); t0 = now; C = goal(i, j); if (j === 0) Object.assign(C, s.lv.p0); si = i; sj = j; man = false; if (s.lv.setup) s.lv.setup(q, hand); }
      if (j !== sj) { sj = j; man = false; }
      if (!man) { const G = goal(i, j), a = still ? 1 : 1 - Math.exp(-dt * (s.lv.k || 3.2)); Object.keys(G).forEach(n => { C[n] += (G[n] - C[n]) * a; if (Math.abs(G[n] - C[n]) < 1e-4) C[n] = G[n]; }); }
      s.lv.live(q, C, still ? 2.2 : (now - t0) / 1000, j);
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; })).observe(root);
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

  window.__LIVE = { V, mount, Ax, P, dot, arr, num, drag, fx, sj };
})();
