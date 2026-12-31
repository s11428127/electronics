/* ============================================================
   電路學 CH16 共用工具（12/31）→ window.__L16。需要 schem.js、ch15-kit.js
   lad('…', o)：一行字畫出課本的電路（schem 重畫）。用「;」分開，左到右：
     直立元件（上下兩條線之間）：'vs 20 V'、'r 40 Ω'、'c 1 mF + l 2.5 H'（＋號＝上下串在一起）
     水平元件（上面那條線）：'- r 10 Ω'、'- so'（t = 0 打開）、'- rs 5 Ω'（電阻旁邊並一個 t = 0 關上的開關）、'- sc'（t = 0 關上）、'- w'（導線）
     種類：r l c z vs vf(＋在下) is id(朝下) dv df(＋在下) di dd(朝下) op(開路端點)
     後面可加：'@v' 標 ＋v−、'>i' 標電流（直立：往下；水平：往右）、'<i' 反方向、'#1' 在元件左上標節點名
   X(s)：⟦-2, 4; -1, 0⟧ → 矩陣（其他簡寫照 ch15-kit 的 M）；it(o)：題庫用，先過 X 再過 __L15.it
   ============================================================ */
(function () {
  'use strict';
  const S = window.__SCH, L = window.__L15; if (!S || !L) return;
  const css = document.createElement('style');
  css.textContent = '.mtx{display:inline-grid;vertical-align:middle;gap:2px 0;padding:2px 7px;margin:0 3px;border-left:1.6px solid currentColor;border-right:1.6px solid currentColor;border-radius:5px;font-size:.92em;line-height:1.35}.mtx i{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:12px;font-style:normal;text-align:center}.mtx b{font-weight:inherit;white-space:nowrap}';
  document.head.appendChild(css);
  const X = s => typeof s !== 'string' ? s : s.replace(/⟦([^⟧]*)⟧/g, (m, t) => { const R = t.split(';').map(r => r.split(',').map(c => c.trim()));
    return '<span class="mtx" data-f="[' + R.map(r => r.map(L.U).join(' ')).join('；') + ']">' + R.map(r => '<i>' + r.map(c => '<b>' + c + '</b>').join('') + '</i>').join('') + '</span>'; });
  const it = o => { ['q', 'hint', 'idea', 'ans', 'note', 'en'].forEach(k => { o[k] = X(o[k]); }); o.steps = (o.steps || []).map(a => Array.isArray(a) ? a.map(X) : a); return L.it(o); };

  /* 電路標籤：^{…} → ⁻²ᵗ 這種字元、減號；底線留給 schem.js 畫下標 */
  const lb = s => L.U(String(s).replace(/_/g, '\u0001')).replace(/\u0001/g, '_');
  const wd = s => { let w = 0; for (const c of s.replace(/_/g, '')) w += c.charCodeAt(0) > 0x2e80 ? 12 : /[⁰-₟ᵃ-ᵿ]/.test(c) ? 5 : 6.6; return w; };
  const ln = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
  /* 小箭頭 */
  const ar = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), h = b => (x2 - 6 * Math.cos(a + b)).toFixed(1) + ',' + (y2 - 6 * Math.sin(a + b)).toFixed(1); return '<g stroke="var(--accent)" stroke-width="1.7">' + ln(x1, y1, x2, y2) + '<polyline points="' + h(.5) + ' ' + x2 + ',' + y2 + ' ' + h(-.5) + '"/></g>'; };
  const at = (x, y, s, a) => S.t(x, y, s, a || 'middle', ' font-size="13" font-weight="700" style="fill:var(--accent)"');
  /* 開關：open = t=0 打開 */
  const sw = (x1, x2, y, open) => { const m = (x1 + x2) / 2; return ln(x1, y, m - 14, y) + ln(m + 14, y, x2, y) + S.dot(m - 14, y) + S.dot(m + 14, y) + ln(m - 14, y, m + 12, y - 14) + (open ? ar(m + 3, y + 3, m - 3, y - 20) : ar(m - 2, y - 20, m + 5, y + 2)) + S.t(m, y + 20, 't = 0', 'middle', ' font-size="11"'); };
  function el(k, x, y1, y2, l, o) {
    const f = { r: 'r', l: 'l', c: 'c', z: 'z' }[k]; if (f) return S[f](x, y1, x, y2, l, o);
    const m = { vs: ['vs'], vf: ['vs', { flip: 1 }], is: ['is'], id: ['is', { down: 1 }], dv: ['dvs'], df: ['dvs', { flip: 1 }], di: ['dis'], dd: ['dis', { down: 1 }] }[k];
    return S[m[0]](x, y1, y2, l, Object.assign({ side: 'r' }, m[1], o.side ? { side: o.side } : {}));
  }
  const ps = t => { const o = {}; t = t.replace(/\s*([@><#])(\S+)/g, (m, a, b) => { o[a] = b; return ''; }).trim(); const i = t.indexOf(' '); o.k = i < 0 ? t : t.slice(0, i); o.l = lb(i < 0 ? '' : t.slice(i + 1).trim()); return o; };
  function lad(str, o) {
    o = o || {}; const it = str.split(';').map(t => t.trim()).filter(Boolean).map(t => t[0] === '-' ? { h: 1, e: ps(t.slice(1).trim()) } : { e: t.split(' + ').map(ps) });
    const T = str.indexOf('- rs') < 0 ? 34 : 62, n = Math.max.apply(null, it.map(a => a.h ? 1 : a.e.length)), H = o.h || (n > 1 ? 70 * n : 104), B = T + H, out = [];
    const f0 = it[0], ll = f0.h ? 0 : Math.max.apply(null, f0.e.map(e => wd(e.l))); let x = 30 + ll + (f0.e[0] && f0.e[0]['@'] ? 26 : 0) + (f0.e[0] && (f0.e[0]['>'] || f0.e[0]['<']) ? 20 : 0), need = x, x0 = x, top = [], last = x;
    const right = [];
    it.forEach((a, i) => {
      if (a.h) { const e = a.e, len = Math.max(76, wd(e.l) + 26, i + 1 < it.length && !it[i + 1].h && it.slice(0, i).every((b, j) => 1) ? need - x : 0); let x2 = x + len, m = (x + x2) / 2;
        if (e.k === 'so' || e.k === 'sc') out.push(sw(x, x2, T, e.k === 'so')); else if (e.k === 'rs') { x2 = x + 100; m = x + 50; out.push(S.r(x, T, x2, T, ''), S.t(m, T + 22, e.l), S.w((x + 8) + ',' + T, (x + 8) + ',' + (T - 36)), S.w((x2 - 8) + ',' + T, (x2 - 8) + ',' + (T - 36)), ln(x + 8, T - 36, m - 14, T - 36), ln(m + 14, T - 36, x2 - 8, T - 36), S.dot(m - 14, T - 36), S.dot(m + 14, T - 36), S.dot(x + 8, T), S.dot(x2 - 8, T), ln(m - 14, T - 36, m + 12, T - 50), ar(m - 4, T - 54, m + 5, T - 34), S.t(m - 34, T - 44, 't = 0', 'middle', ' font-size="11"')); } else if (e.k === 'w') out.push(ln(x, T, x2, T)); else if (e.k[0] === 'v') out.push('<g transform="translate(' + x + ' ' + T + ') rotate(90) scale(1 -1)">' + '</g>' + hv(x, x2, T, e)); else if (e.k === 'dv' || e.k === 'df') out.push(S.dvsh(x, x2, T, e.l, { flip: e.k === 'df' })); else if (e.k === 'di' || e.k === 'dd') out.push(S.dish(x, x2, T, e.l, { left: e.k === 'dd' })); else out.push(S[e.k](x, T, x2, T, e.k === 'c' ? '' : e.l), e.k === 'c' ? S.t(m, T - 16, e.l) : '');
        const iv = e['>'] || e['<']; if (iv) { const d = e['>'] ? 1 : -1; out.push(ar(m - 11 * d, T + 14, m + 11 * d, T + 14) + at(m, T + 30, iv)); }
        if (e['@']) out.push(S.t(m - 24, T + 19, '+') + at(m, T + 19, e['@']) + S.t(m + 24, T + 19, '−'));
        x = x2; need = Math.max(need, x); last = x; return; }
      /* 直立 */
      const p = it[i - 1]; if (i && !(p && p.h)) { const x2 = need; out.push(ln(x, T, x2, T)); x = x2; } else if (i && x < need) { out.push(ln(x, T, need, T)); x = need; }
      const e = a.e, sd = i === 0 ? 'l' : 'r', q = H / e.length; let w = 34;
      e.forEach((c, j) => { const y1 = T + q * j, y2 = y1 + q, mid = (y1 + y2) / 2;
        if (c.k === 'op') { out.push(S.term(x, T + 6), S.term(x, B - 6), ln(x, T, x, T + 3), ln(x, B, x, B - 3)); } else out.push(el(c.k, x, y1, y2, c.l, { side: sd }));
        let ww = 13 + wd(c.l) + 12;
        if (c['@']) { const px = c.k === 'op' ? x + 14 : sd === 'l' ? x - 24 - wd(c.l) : x + 24 + wd(c.l); out.push(S.t(px, mid - 16, '+') + at(px, mid + 5, c['@']) + S.t(px, mid + 25, '−')); ww += 20; }
        const iv = c['>'] || c['<']; if (iv) { const d = c['>'] ? 1 : -1, ym = y1 + 13; out.push(ar(x - 9, ym - 9 * d, x - 9, ym + 9 * d) + at(x - 15, ym + 5, iv, 'end')); }
        w = Math.max(w, ww); });
      if (e[0]['#']) out.push(at(x, T - 8, e[0]['#']));
      if (i && i < it.length - 1 && e[0].k !== 'op') out.push(S.dot(x, T), S.dot(x, B));
      const nx = it[i + 1], n2 = nx && !nx.h ? nx.e[0] : it[i + 2] && !it[i + 2].h ? it[i + 2].e[0] : null;
      need = x + w + (n2 && (n2['>'] || n2['<']) ? 26 : 8); if (i === 0) need = x + 44 + (n2 && (n2['>'] || n2['<']) ? 14 : 0); last = Math.max(last, x); right.push(x);
    });
    out.push(ln(x0, B, last, B)); if (o.g) { const gx = right[Math.min(o.g, right.length - 1)]; out.push(S.gnd(gx, B)); }
    return S.svg(Math.ceil(Math.max(need + 8, last + 20)), B + (o.g ? 26 : 14), out.concat(o.x || []));
  }
  /* 水平電壓源：vs ＋在左、vf ＋在右 */
  const hv = (x1, x2, y, e) => { const m = (x1 + x2) / 2, a = e.k === 'vf'; return ln(x1, y, m - 14, y) + ln(m + 14, y, x2, y) + '<circle cx="' + m + '" cy="' + y + '" r="14"/>' + S.t(m - 7, y + 4, a ? '−' : '+') + S.t(m + 7, y + 4, a ? '+' : '−') + S.t(m, y - 19, e.l); };
  /* 運放電路（課本常用的幾種）。a、b… = [種類, 標籤] */
  const E = (a, x1, y1, x2, y2, o) => a[0] === 'c' && y1 === y2 ? S.c(x1, y1, x2, y2, '') + S.t((x1 + x2) / 2, y1 - 16, lb(a[1])) : S[a[0]](x1, y1, x2, y2, lb(a[1]), o);
  /* 壓控式（Sallen–Key）：串 a、串 b、回授 c（接回輸出）、接地 d */
  const sal = (v, a, b, c, d, n) => S.svg(410, 210, [S.vs(60, 90, 180, v), E(a, 60, 90, 150, 90), E(b, 150, 90, 240, 90), E(c, 150, 30, 150, 90, { side: 'l' }), E(d, 240, 90, 240, 180), S.w('150,30', '342,30', '342,78'), S.w('255,30', '255,66', '270,66'), S.w('240,90', '270,90'), S.opamp(270, 78), S.w('326,78', '372,78'), S.term(372, 78), S.t(380, 82, 'V_o', 'start'), S.w('60,180', '372,180'), S.term(372, 180), S.gnd(240, 180), S.dot(150, 90), S.dot(240, 90), S.dot(342, 78), S.dot(255, 30)].concat(n ? [at(166, 106, '1'), at(228, 106, '2')] : []));
  /* 多重回授：串 a、串 b、外圈 c、內圈 d */
  const mfb = (v, a, b, c, d) => S.svg(400, 200, [S.vs(60, 100, 170, v), E(a, 60, 100, 146, 100), E(b, 146, 100, 232, 100), S.w('232,100', '252,100'), S.opamp(252, 112), S.w('252,124', '240,124', '240,170'), S.gnd(240, 170), S.w('232,100', '232,66'), E(d, 232, 66, 322, 66), S.w('322,28', '322,112'), S.w('146,100', '146,28'), E(c, 146, 28, 322, 28), S.w('308,112', '362,112'), S.term(362, 112), S.t(370, 116, 'V_o', 'start'), S.w('60,170', '362,170'), S.term(362, 170), S.dot(146, 100), S.dot(232, 100), S.dot(322, 66), S.dot(322, 112)]);
  window.__L16 = { sal, mfb, E,  X, it, lad, ar, at, ln, sw, hv, S, U: L.U };
})();
