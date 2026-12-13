/* ============================================================
   電子學 CH3（MOSFET）—— 畫圖小工具＋具名圖庫（PART 2、PART 3 共用）
   全部回傳 SVG 字串（墨色＋一個藍，顏色用 class）。故事、名詞圖鑑、內文配圖、互動模組都用這裡。
   window.__K3 = { mos, cap, sym, bias, iv, diodes, F, fig, H }
     mos(x, y, w, opt)  剖面：y＝半導體表面；opt { sub:'p'|'n', ch, gq, dep, tie, lab, e, h, k, bias }
       ch：0 無通道｜1 均勻｜{ r: 0~1 } 汲極端變薄（0＝剛好夾止）｜{ pinch: 0~1 } 通道只到這裡（飽和）｜'dm' 空乏型原本就有的通道
     cap(x, y, w, opt)  兩端點 MOS 電容；opt { sub:'p'|'n', st:'acc'|'dep'|'inv'|'0' }
     sym(x, y, type, opt)  符號：type 'en' 'ep' 'dn' 'dp'；opt { tie, body4, simple, id, lab }
     bias(x, y, type)   偏壓電路（板書 p.4 的畫法）
     iv(x0, y0, w, h, opt)  i_D–v_DS 曲線族；opt { Kn, VT, vgs:[…], vmax, imax, sat, dot:[vds,vgs], lab }
   內文配圖：<div class="tf-fig" data-k3="名稱"></div> → 自動畫上 F[名稱]
   需要：story.js（__Story.draw）
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story) return;
  const D = window.__Story.draw;
  const k = key => (key ? ' data-k="' + key + '"' : '');
  const g = (key, inner) => '<g' + k(key) + '>' + inner + '</g>';
  const T = (x, y, s, o) => D.text(x, y, s, o);
  const A = (x1, y1, x2, y2, cls, key) => D.arrow(x1, y1, x2, y2, key, cls);
  const r1 = v => Math.round(v * 10) / 10;
  const R = (x, y, w, h, cls, st, key) => '<rect class="' + cls + '" x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' + (st ? ' style="' + st + '"' : '') + k(key) + '/>';
  const L = (x1, y1, x2, y2, cls, st) => '<line class="' + (cls || 'ln') + '" x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '"' + (st ? ' style="' + st + '"' : '') + '/>';
  const P = (d, cls, st, key) => '<path class="' + (cls || 'ln') + '" d="' + d + '"' + (st ? ' style="' + st + '"' : '') + k(key) + '/>';
  const OX = 'fill:var(--s-ink3);opacity:.28';            /* 氧化層 */
  const MET = 'fill:var(--s-ink)';                        /* 金屬閘極 */
  const CH = 'fill:var(--s-acc);opacity:.62';             /* 通道（反轉層） */
  const DEP = 'fill:var(--s-acc-w);stroke:var(--s-acc);stroke-width:1.2;stroke-dasharray:4 3';
  const ion = (x, y, s) => '<circle class="bgw" cx="' + r1(x) + '" cy="' + r1(y) + '" r="5.2" style="stroke-width:1.1"/>' + T(x, y + 3.6, s, { cls: 'tm', fs: 10 });

  /* ───────────────── MOSFET 剖面 ───────────────── */
  function mos(x, y, w, opt) {
    opt = opt || {};
    const sub = opt.sub || 'p', well = sub === 'p' ? 'n' : 'p', hs = w * 0.36, wd = w * 0.13;
    const xs0 = x + w * 0.07, xs1 = x + w * 0.31, xd0 = x + w * 0.69, xd1 = x + w * 0.93;
    const gx0 = x + w * 0.29, gx1 = x + w * 0.71, tox = Math.max(5, w * 0.018), tg = Math.max(7, w * 0.03);
    let s = '';
    s += R(x, y, w, hs, 'card', 'stroke:var(--s-ink);stroke-width:1.6');
    /* 空乏區（井的外圍＋通道下方） */
    if (opt.dep) {
      const dd = w * 0.035;
      s += P('M' + r1(xs0 - dd) + ' ' + y + ' V' + r1(y + wd + dd) + ' Q' + r1(xs0 - dd) + ' ' + r1(y + wd + 2 * dd) + ' ' + r1(xs0 + 8) + ' ' + r1(y + wd + 2 * dd) +
        ' H' + r1(xd1 - 8) + ' Q' + r1(xd1 + dd) + ' ' + r1(y + wd + 2 * dd) + ' ' + r1(xd1 + dd) + ' ' + r1(y + wd + dd) + ' V' + y + ' Z', 'accw', DEP.replace('fill:var(--s-acc-w);', ''));
      if (opt.dep === 'wide') s += P('M' + r1(xs1) + ' ' + y + ' V' + r1(y + wd * 1.9) + ' H' + r1(xd0) + ' V' + y, 'accw', DEP.replace('fill:var(--s-acc-w);', ''));
    }
    /* 兩個井（n+ 或 p+） */
    const wellP = (a, b) => 'M' + r1(a) + ' ' + y + ' V' + r1(y + wd * 0.6) + ' Q' + r1(a) + ' ' + r1(y + wd) + ' ' + r1(a + wd * 0.4) + ' ' + r1(y + wd) + ' H' + r1(b - wd * 0.4) + ' Q' + r1(b) + ' ' + r1(y + wd) + ' ' + r1(b) + ' ' + r1(y + wd * 0.6) + ' V' + y + ' Z';
    s += P(wellP(xs0, xs1), 'accw', 'stroke:var(--s-ink);stroke-width:1.4') + P(wellP(xd0, xd1), 'accw', 'stroke:var(--s-ink);stroke-width:1.4');
    s += T((xs0 + xs1) / 2, y + wd * 0.62, well + '<sup>+</sup>', { cls: 't', fs: Math.max(11, w * 0.036) }) + T((xd0 + xd1) / 2, y + wd * 0.62, well + '<sup>+</sup>', { cls: 't', fs: Math.max(11, w * 0.036) });
    T && (s += T(x + w * 0.5, y + hs - 10, opt.subLab || (sub + '-type 基板'), { cls: 'ts', fs: Math.max(10, w * 0.03) }));
    /* 通道 */
    const ch = opt.ch, t0 = w * 0.045 * (opt.tk == null ? 1 : opt.tk), cx0 = xs1 - 2, cx1 = xd0 + 2;
    if (ch === 1 || ch === 'dm') s += R(cx0, y, cx1 - cx0, t0 * (ch === 'dm' ? 1.1 : 1), 'acc', CH, opt.chk);
    else if (ch && ch.r != null) s += P('M' + r1(cx0) + ' ' + y + ' H' + r1(cx1) + ' V' + r1(y + Math.max(0.6, t0 * ch.r)) + ' L' + r1(cx0) + ' ' + r1(y + t0) + ' Z', 'acc', CH, opt.chk);
    else if (ch && ch.pinch != null) {
      const xp = cx0 + (cx1 - cx0) * ch.pinch;
      s += P('M' + r1(cx0) + ' ' + y + ' H' + r1(xp) + ' L' + r1(cx0) + ' ' + r1(y + t0) + ' Z', 'acc', CH, opt.chk);
      s += R(xp, y, cx1 - xp, 3.5, 'accw', 'stroke:var(--s-acc);stroke-width:1;stroke-dasharray:3 2');
    }
    if (opt.e && ch) {             /* 通道裡的電子 */
      const n = 6, xe = ch.pinch != null ? cx0 + (cx1 - cx0) * ch.pinch : cx1;
      for (let i = 0; i < n; i++) s += D.e(r1(cx0 + 8 + (xe - cx0 - 16) * i / (n - 1)), r1(y + t0 * 0.45), null, Math.max(2.2, w * 0.007));
    }
    if (opt.h && ch) {
      const n = 6;
      for (let i = 0; i < n; i++) s += D.h(r1(cx0 + 8 + (cx1 - cx0 - 16) * i / (n - 1)), r1(y + t0 * 0.45), null, Math.max(2.4, w * 0.008));
    }
    /* 氧化層＋閘極金屬 */
    s += R(gx0, y - tox, gx1 - gx0, tox, 'card', OX) + R(gx0, y - tox - tg, gx1 - gx0, tg, 'ink', MET);
    if (opt.gq) [0.07, 0.2, 0.33, 0.67, 0.8, 0.93].forEach(f => { s += T(r1(gx0 + (gx1 - gx0) * f), r1(y - tox - tg - 4), opt.gq, { cls: 'ta', fs: 12 }); });
    /* 端點 */
    const ex = (x0, y0, x1, y1) => L(x0, y0, x1, y1, 'ln') + '<circle class="bgw" cx="' + r1(x1) + '" cy="' + r1(y1) + '" r="3.4"/>';
    const sx = (xs0 + xs1) / 2, dx = (xd0 + xd1) / 2, gxm = (gx0 + gx1) / 2, lead = opt.lead || 34;
    s += R(sx - w * 0.04, y - 4, w * 0.08, 4, 'ink', MET) + R(dx - w * 0.04, y - 4, w * 0.08, 4, 'ink', MET);
    if (opt.lab !== false) {
      s += ex(sx, y - 4, sx, y - lead) + ex(gxm, y - tox - tg, gxm, y - lead) + ex(dx, y - 4, dx, y - lead);
      const fs = Math.max(12, w * 0.04);
      if (opt.labSide) s += T(sx - 7, y - lead * 0.45, 'S', { cls: 't', fs, a: 'end' }) + T(gxm - 7, y - tox - tg - (lead - tox - tg) * 0.4, 'G', { cls: 't', fs, a: 'end' }) + T(dx + 7, y - lead * 0.45, 'D', { cls: 't', fs, a: 'start' });
      else s += T(sx, y - lead - 8, opt.ls || 'S', { cls: 't', fs }) + T(gxm, y - lead - 8, opt.lg || 'G', { cls: 't', fs }) + T(dx, y - lead - 8, opt.ld || 'D', { cls: 't', fs });
      if (opt.B !== false) {
        s += R(x + w * 0.44, y + hs, w * 0.12, 4, 'ink', MET) + ex(x + w * 0.5, y + hs + 4, x + w * 0.5, y + hs + 22) + T(x + w * 0.5 + 14, y + hs + 26, 'B', { cls: 't', fs, a: 'start' });
        if (opt.tie) s += P('M' + r1(sx) + ' ' + r1(y - lead) + ' H' + r1(x - 14) + ' V' + r1(y + hs + 22) + ' H' + r1(x + w * 0.5), 'ln', 'fill:none');
      }
    }
    return g(opt.k, s);
  }
  /* 剖面上常用的位置（給畫箭頭、標籤用） */
  mos.at = (x, y, w) => ({ s: x + w * 0.19, d: x + w * 0.81, g: x + w * 0.5, ch0: x + w * 0.31, ch1: x + w * 0.69, bot: y + w * 0.36, top: y - Math.max(5, w * 0.018) - Math.max(7, w * 0.03) });

  /* ───────────────── 兩端點 MOS 電容 ───────────────── */
  function cap(x, y, w, opt) {
    opt = opt || {};
    const sub = opt.sub || 'p', st = opt.st || '0', hs = w * 0.42, gx0 = x + w * 0.12, gx1 = x + w * 0.88, tox = w * 0.05, tg = w * 0.045;
    let s = R(x, y, w, hs, 'card', 'stroke:var(--s-ink);stroke-width:1.5') + R(gx0, y - tox, gx1 - gx0, tox, 'card', OX) + R(gx0, y - tox - tg, gx1 - gx0, tg, 'ink', MET);
    const pos = (sub === 'p') === (st === 'dep' || st === 'inv');   /* 閘極帶正電？ */
    const q = st === '0' ? '' : (sub === 'p' ? (st === 'acc' ? '−' : '+') : (st === 'acc' ? '+' : '−'));
    if (q) for (let i = 0; i < 6; i++) s += T(r1(gx0 + 8 + (gx1 - gx0 - 16) * i / 5), r1(y - tox - tg - 4), q, { cls: 'ta', fs: 13 });
    const n = 6, xi = i => r1(gx0 + 10 + (gx1 - gx0 - 20) * i / (n - 1));
    if (st === 'acc') for (let i = 0; i < n; i++) s += sub === 'p' ? D.h(xi(i), r1(y + 8), null, 4.6) : D.e(xi(i), r1(y + 8), null, 4);
    if (st === 'dep' || st === 'inv') {
      const dh = w * 0.15;
      s += R(gx0, y, gx1 - gx0, dh, 'accw', DEP.replace('fill:var(--s-acc-w);', ''));
      for (let i = 0; i < 4; i++) s += ion(r1(gx0 + 18 + (gx1 - gx0 - 36) * i / 3), r1(y + dh * (st === 'inv' ? 0.68 : 0.55)), sub === 'p' ? '−' : '+');
      if (st === 'inv') for (let i = 0; i < n; i++) s += sub === 'p' ? D.e(xi(i), r1(y + 5), null, 3.6) : D.h(xi(i), r1(y + 5), null, 4.2);
    }
    s += T(x + w - 6, y + hs - 8, sub + '-type', { cls: 'ts', fs: Math.min(13, Math.max(10, w * 0.055)), a: 'end' });
    if (opt.lab !== false) {
      const v = opt.v || (st === '0' ? 'v<sub>G</sub> = 0' : pos ? (st === 'inv' ? 'v<sub>G</sub> ≫ 0' : 'v<sub>G</sub> &gt; 0') : (st === 'inv' ? 'v<sub>G</sub> ≪ 0' : 'v<sub>G</sub> &lt; 0'));
      s += T(x + w / 2, y - tox - tg - 22, v, { cls: 'tm', fs: Math.min(14, Math.max(11, w * 0.065)) });
    }
    if (opt.name) s += T(x + w / 2, y + hs + 20, opt.name, { cls: st === 'inv' ? 'ta' : 't', fs: Math.min(13.5, Math.max(11, w * 0.068)) });
    return g(opt.k, s);
  }

  /* ───────────────── 電路符號 ───────────────── */
  function sym(x, y, type, opt) {
    opt = opt || {};
    const P_ = type === 'ep' || type === 'dp', E = type === 'en' || type === 'ep', sc = opt.sc || 1;
    const u = v => r1(v * sc);
    let s = '';
    s += L(x - u(12), y - u(22), x - u(12), y + u(22), 'ln', 'stroke-width:2.4');                 /* 閘極板 */
    s += L(x - u(44), y + (opt.gmid ? 0 : u(14)), x - u(12), y + (opt.gmid ? 0 : u(14)));          /* 閘極引線 */
    if (opt.solid || opt.thin) s += L(x, y - u(24), x, y + u(24), 'ln', 'stroke-width:3');      /* 課本 Fig 3.12(b)、3.13(b)：通道一條實線 */
    else if (E) s += L(x, y - u(24), x, y - u(10), 'ln', 'stroke-width:3') + L(x, y - u(6), x, y + u(6), 'ln', 'stroke-width:3') + L(x, y + u(10), x, y + u(24), 'ln', 'stroke-width:3');
    else s += L(x, y - u(24), x, y + u(24), 'ln', 'stroke-width:3') + R(x - u(2.5), y - u(24), u(5), u(48), 'ink', '');
    s += P('M' + x + ' ' + (y - u(17)) + ' H' + (x + u(20)) + ' V' + (y - u(54)), 'ln', 'fill:none') + P('M' + x + ' ' + (y + u(17)) + ' H' + (x + u(20)) + ' V' + (y + u(54)), 'ln', 'fill:none');
    if (opt.solid || opt.stub) {
      s += P_ ? A(x + u(19), y + u(17), x + u(4), y + u(17), 'ln') : A(x + u(4), y + u(17), x + u(19), y + u(17), 'ln');   /* 箭頭在 S 的小橫線上＝電流方向 */
    } else if (!opt.simple) {
      s += L(x, y, x + u(20), y);
      s += P_ ? A(x + u(4), y, x + u(19), y, 'ln') : A(x + u(19), y, x + u(4), y, 'ln');       /* N 指進通道、P 指出來 */
      if (opt.body4) s += L(x + u(20), y, x + u(40), y) + '<circle class="bgw" cx="' + (x + u(42)) + '" cy="' + y + '" r="3"/>' + T(x + u(50), y + 5, 'B', { cls: 't', fs: u(14), a: 'start' });
      else s += L(x + u(20), y, x + u(20), y + u(17));                                             /* S、B 接一起 */
    } else {
      s += P_ ? A(x + u(20), y + u(46), x + u(20), y + u(28), 'ln') : A(x + u(20), y + u(28), x + u(20), y + u(46), 'ln');  /* 箭頭＝電流方向 */
    }
    if (opt.lab !== false) {
      const fs = u(15);
      s += T(x + u(20), y - u(60), 'D', { cls: 't', fs }) + T(x + u(20), y + u(70), 'S', { cls: 't', fs }) + T(x - u(52), y + (opt.gmid ? u(5) : u(19)), 'G', { cls: 't', fs, a: 'end' });
    }
    if (opt.id) s += g(opt.idk || null, (P_ ? A(x + u(34), y - u(30), x + u(34), y - u(54), 'lna') : A(x + u(34), y - u(54), x + u(34), y - u(30), 'lna')) + T(x + u(40), y - u(38), 'i<sub>D</sub>', { cls: 'ta', fs: u(13), a: 'start' }));
    return g(opt.k, s);
  }

  /* 電池（直立，正端在上，中心 x,y） */
  const bat = (x, y, flip) => { const a = flip ? 6 : -6; return L(x - 14, y + a, x + 14, y + a) + L(x - 8, y - a, x + 8, y - a, 'ln', 'stroke-width:3.4'); };
  const batH = (x, y, posRight) => { const a = posRight ? 6 : -6; return L(x - a, y - 14, x - a, y + 14) + L(x + a, y - 8, x + a, y + 8, 'ln', 'stroke-width:3.4'); };
  /* 偏壓電路：板書 p.4（S 接地、v_GS 接 G、v_DS 接 D） */
  function bias(x, y, type, opt) {
    opt = opt || {};
    const P_ = type === 'ep' || type === 'dp', gy = y + 14, gnd = y + 78, xb1 = x - 92, xb2 = x + 92;
    let s = sym(x, y, type, { id: opt.id !== false, idk: opt.idk, lab: false }) + T(x + 13, y - 42, 'D', { cls: 't', fs: 15, a: 'end' }) + T(x + 13, y + 50, 'S', { cls: 't', fs: 15, a: 'end' }) + T(x - 34, y + 6, 'G', { cls: 't', fs: 15 });
    s += P('M' + (x - 44) + ' ' + gy + ' H' + xb1 + ' V' + (gy + 18) + ' M' + xb1 + ' ' + (gy + 30) + ' V' + gnd + ' H' + xb2 + ' V' + (y + 28) + ' M' + xb2 + ' ' + (y + 16) + ' V' + (y - 54) + ' H' + (x + 20), 'ln', 'fill:none');
    s += P('M' + (x + 20) + ' ' + (y + 54) + ' V' + gnd, 'ln', 'fill:none');
    s += bat(xb1, gy + 24, P_) + bat(xb2, y + 22, P_);
    s += T(xb1 - 20, gy + 18, P_ ? '−' : '+', { cls: 'ta', fs: 14, a: 'end' }) + T(xb1 - 20, gy + 40, P_ ? '+' : '−', { cls: 'ta', fs: 14, a: 'end' }) +
      T(xb1 - 34, gy + 30, P_ ? 'v<sub>SG</sub>' : 'v<sub>GS</sub>', { cls: 'tm', fs: 13, a: 'end' }) +
      T(xb2 + 20, y + 16, P_ ? '−' : '+', { cls: 'ta', fs: 14, a: 'start' }) + T(xb2 + 20, y + 38, P_ ? '+' : '−', { cls: 'ta', fs: 14, a: 'start' }) +
      T(xb2 + 34, y + 28, P_ ? 'v<sub>SD</sub>' : 'v<sub>DS</sub>', { cls: 'tm', fs: 13, a: 'start' });
    s += L(x - 10, gnd, x + 10, gnd) + L(x - 6, gnd + 5, x + 6, gnd + 5) + L(x - 2, gnd + 10, x + 2, gnd + 10);
    return g(opt.k, s);
  }

  /* 背對背二極體（截止時 S–D 之間） */
  function diodes(x, y, w, key) {
    const m = x + w / 2, a = m - 26, b = m + 26;
    const tri = (cx, dir) => '<path class="accw" style="stroke:var(--s-ink);stroke-width:1.8" d="M' + (cx - 9 * dir) + ' ' + (y - 9) + ' L' + (cx + 9 * dir) + ' ' + y + ' L' + (cx - 9 * dir) + ' ' + (y + 9) + ' Z"/>' + L(cx + 9 * dir, y - 9, cx + 9 * dir, y + 9, 'ln', 'stroke-width:2.4');
    return g(key, L(x, y, a - 9, y) + tri(a, -1) + L(a + 9, y, b - 9, y) + tri(b, 1) + L(b + 9, y, x + w, y) +
      '<circle class="bgw" cx="' + x + '" cy="' + y + '" r="3.4"/><circle class="bgw" cx="' + (x + w) + '" cy="' + y + '" r="3.4"/>' +
      T(x, y - 12, 'S', { cls: 't', fs: 14 }) + T(x + w, y - 12, 'D', { cls: 't', fs: 14 }));
  }

  /* ───────────────── i_D–v_DS 曲線族 ───────────────── */
  const idOf = (Kn, VT, vgs, vds) => vgs <= VT ? 0 : vds < vgs - VT ? Kn * (2 * (vgs - VT) * vds - vds * vds) : Kn * (vgs - VT) * (vgs - VT);
  function iv(x0, y0, w, h, opt) {
    opt = opt || {};
    const Kn = opt.Kn || 1.4, VT = opt.VT == null ? 0.4 : opt.VT, vmax = opt.vmax || 2, list = opt.vgs || [0.8, 1.2, 1.6];
    const imax = opt.imax || Math.max(0.05, ...list.map(v => idOf(Kn, VT, v, vmax))) * 1.18;
    const X = v => r1(x0 + v / vmax * w), Y = i => r1(y0 + h - i / imax * h);
    let s = A(x0 - 4, y0 + h, x0 + w + 12, y0 + h, 'ln') + A(x0, y0 + h + 4, x0, y0 - 10, 'ln') +
      T(x0 + w + 10, y0 + h + 20, opt.xl || 'v<sub>DS</sub>', { cls: 'tm', fs: 13, a: 'end' }) + T(x0 + 8, y0 - 2, opt.yl || 'i<sub>D</sub>', { cls: 'tm', fs: 13, a: 'start' });
    if (opt.sat !== false) {                      /* 夾止點的連線：i = Kn·v_DS² */
      let d = '';
      for (let n = 0; n <= 40; n++) { const v = vmax * n / 40, i = Kn * v * v; if (i > imax) break; d += (n ? ' L' : 'M') + X(v) + ' ' + Y(i); }
      s += P(d, 'ln2 dsh', 'fill:none');
    }
    list.forEach((vg, j) => {
      let d = '';
      for (let n = 0; n <= 60; n++) { const v = vmax * n / 60; d += (n ? ' L' : 'M') + X(v) + ' ' + Y(idOf(Kn, VT, vg, v)); }
      const hi = opt.hi == null ? j === list.length - 1 : opt.hi === j;
      s += P(d, hi ? 'lna' : 'ln', 'fill:none;stroke-width:' + (hi ? 2.6 : 1.8), opt.ck ? opt.ck + j : null);
      if (opt.lab !== false) s += T(x0 + w + 4, Y(idOf(Kn, VT, vg, vmax)) + 4, (opt.labs ? opt.labs[j] : 'v<sub>GS</sub>=' + vg), { cls: hi ? 'ta' : 'tm', fs: 11.5, a: 'start' });
      if (opt.marks !== false && vg > VT && vg - VT < vmax) s += '<circle class="acc" cx="' + X(vg - VT) + '" cy="' + Y(Kn * (vg - VT) * (vg - VT)) + '" r="3.6"/>';
    });
    if (opt.dot) { const [vd, vg] = opt.dot, i = idOf(Kn, VT, vg, vd); s += g(opt.dk, '<circle class="acc" cx="' + X(vd) + '" cy="' + Y(i) + '" r="7" style="stroke:var(--s-card);stroke-width:2"/>'); }
    return { svg: g(opt.k, s), X, Y, imax };
  }

  /* ───────────────── 具名圖庫（內文配圖、名詞圖鑑、練習答案） ───────────────── */
  const F = {}, H = {};
  const def = (name, h, fn) => { F[name] = fn; H[name] = h; };
  const cap3 = (sub) => ['acc', 'dep', 'inv'].map((st, i) => cap(18 + i * 210, 96, 184, { sub, st,
    name: sub === 'p' ? ['電洞累積層', '空乏區（負離子）', '電子反轉層'][i] : ['電子累積層', '空乏區（正離子）', '電洞反轉層'][i] })).join('');

  def('struct', 300, () => mos(110, 120, 420, { lab: true, B: true }) +
    A(232, 196, 382, 196, 'lna') + A(382, 196, 232, 196, 'lna') + T(307, 216, '通道長度 L', { cls: 'ta', fs: 13 }) +
    D.chip(560, 100, '氧化層 SiO<sub>2</sub>', '厚度 t<sub>ox</sub>', null, { fs: 12 }) + A(522, 110, 412, 113, 'ln2') +
    D.chip(88, 220, '源極', 'Source', null, { fs: 12 }) + D.chip(552, 220, '汲極', 'Drain', null, { fs: 12 }) +
    T(320, 26, 'G 和通道之間隔著氧化層（隔絕的）', { cls: 'ts', fs: 12 }));
  def('struct-n', 285, () => mos(140, 90, 360, { ch: 1, gq: '+', e: true }) + T(320, 272, '加正閘極電壓 → 感應出電子通道（反轉層）', { cls: 'ta', fs: 13 }));
  def('body', 300, () => mos(150, 110, 340, { dep: 'wide' }) + T(320, 288, 'V<sub>SB</sub> ↑ → 空乏區變寬 → V<sub>th</sub> ↑ → 更難導通', { cls: 'ta', fs: 14 }) +
    D.chip(560, 150, '基板效應', 'Body effect', null, { fs: 12, acc: true }));
  def('cap-plate', 230, () => R(200, 60, 240, 8, 'ink', MET) + R(200, 160, 240, 8, 'ink', MET) + T(320, 52, '− − − − − −', { cls: 'ta', fs: 14 }) + T(320, 190, '+ + + + + +', { cls: 'ta', fs: 14 }) +
    A(320, 150, 320, 80, 'lna') + T(334, 120, 'E', { cls: 'ta', fs: 14, a: 'start' }) + T(186, 118, 'd', { cls: 'tm', fs: 14, a: 'end' }) + A(194, 150, 194, 76, 'ln2') + A(194, 76, 194, 150, 'ln2') +
    T(320, 222, '平行板電容 C = ε·A / d', { cls: 't', fs: 14 }));
  def('cap0', 262, () => cap(170, 96, 300, { sub: 'p', st: '0', v: '閘極 G', name: 'Fig 3.1 兩端點 MOS 結構（金屬—氧化層—半導體）' }) + T(486, 110, 't<sub>ox</sub>、ε<sub>ox</sub>', { cls: 'tm', fs: 12, a: 'start' }));
  def('capP', 240, () => cap3('p'));
  def('capN', 240, () => cap3('n'));
  def('dmos', 230, () => ['0', '−', '+'].map((q, i) => {
    const x = 14 + i * 210, w = 190, ch = i === 1 ? { r: 0.35 } : 'dm';
    return mos(x, 106, w, { ch, gq: q === '0' ? '' : q, dep: i === 1, B: false, lead: 24 }) + T(x + w / 2, 190, ['v<sub>GS</sub> = 0：已有通道', 'v<sub>GS</sub> &lt; 0：通道變薄', 'v<sub>GS</sub> &gt; 0：電子累積'][i], { cls: i === 2 ? 'ta' : 't', fs: 12.5 }) +
      T(x + w / 2, 210, ['可產生電流', '空乏模式', '增強模式'][i], { cls: 'ts', fs: 11.5 });
  }).join(''));
  def('cutoff', 270, () => mos(40, 96, 300, { B: true }) + T(190, 258, 'v<sub>GS</sub> = 0：S、D 被 p 隔開', { cls: 't', fs: 13 }) +
    diodes(400, 150, 200, null) + T(500, 186, '＝背對背兩顆二極體', { cls: 'ta', fs: 13 }) + T(500, 206, '→ 電流 = 0（截止）', { cls: 'tm', fs: 12.5 }));
  def('inv', 290, () => mos(140, 96, 360, { ch: 1, gq: '+', e: true, dep: true }) + T(320, 280, 'v<sub>GS</sub> &gt; V<sub>TN</sub>：電子反轉層把 S、D 連起來', { cls: 'ta', fs: 13 }));
  def('fields', 300, () => mos(120, 120, 400, { ch: 1, gq: '+', e: true }) +
    A(286, 50, 286, 96, 'lna') + T(276, 34, '垂直電場（v<sub>GS</sub>）', { cls: 'ta', fs: 13, a: 'end' }) + T(276, 52, '建通道、控制通道電阻', { cls: 'ts', fs: 11.5, a: 'end' }) +
    A(260, 150, 384, 150, 'lna') + T(322, 172, '電子 S → D', { cls: 'ta', fs: 12.5 }) +
    A(400, 196, 240, 196, 'ln') + T(320, 216, '水平電場（v<sub>DS</sub>）：電流 i<sub>D</sub> 由 D → S', { cls: 't', fs: 12.5 }));
  def('chart', 290, () => {
    const box = (x, y, w, t, sub, acc) => R(x, y, w, 40, acc ? 'accw' : 'card', 'stroke:var(--s-ink);stroke-width:1.3') + T(x + w / 2, y + (sub ? 18 : 25), t, { cls: acc ? 'ta' : 't', fs: 13 }) + (sub ? T(x + w / 2, y + 33, sub, { cls: 'ts', fs: 10.5 }) : '');
    let s = box(240, 14, 160, '場效電晶體 FET') + box(60, 84, 150, 'JFET 接面型') + box(400, 84, 180, 'MOSFET', '金屬氧化物半導體') +
      L(320, 54, 320, 70) + L(135, 70, 490, 70) + L(135, 70, 135, 84) + L(490, 70, 490, 84) +
      box(60, 154, 150, '空乏型', 'Depletion') + L(135, 124, 135, 154) +
      box(330, 154, 140, '空乏型', '一開始有通道') + box(490, 154, 140, '增強型', '感應才有通道', true) + L(490, 124, 490, 140) + L(400, 140, 560, 140) + L(400, 140, 400, 154) + L(560, 140, 560, 154);
    [[95, 'N'], [175, 'P'], [365, 'N'], [435, 'P'], [525, 'N'], [595, 'P']].forEach(([x, c], i) => { s += T(x, 214, c + ' 通道', { cls: i >= 4 ? 'ta' : 'tm', fs: 12 }) + L(x, 194, x, 202, 'ln2'); });
    s += T(630, 250, '本章主角：增強型 NMOS / PMOS', { cls: 'ta', fs: 13, a: 'end' }) + T(630, 270, '（E-NMOS、E-PMOS）', { cls: 'ts', fs: 11.5, a: 'end' });
    return s;
  });
  def('symN', 240, () => sym(220, 120, 'en', { id: true }) + T(220, 228, '板書：E-NMOS（S、B 接一起）', { cls: 't', fs: 13 }) +
    sym(470, 120, 'en', { body4: true }) + T(470, 228, 'B 單獨拉出（四端）', { cls: 'tm', fs: 13 }) +
    D.chip(330, 70, '箭頭指向通道', '＝N 通道', null, { fs: 12, acc: true }));
  def('symP', 240, () => sym(220, 120, 'ep', { id: true }) + T(220, 228, 'E-PMOS（S、B 接一起）', { cls: 't', fs: 13 }) +
    sym(470, 120, 'ep', { body4: true }) + T(470, 228, 'B 單獨拉出', { cls: 'tm', fs: 13 }) + D.chip(330, 70, '箭頭從通道出來', '＝P 通道', null, { fs: 12, acc: true }));
  def('sym4', 300, () => [['en', 'E-NMOS', '斷開＝增強型'], ['ep', 'E-PMOS', '箭頭往外＝P'], ['dn', 'D-NMOS', '實線＝空乏型'], ['dp', 'D-PMOS', '']].map(([t, n, c], i) => {
    const x = 92 + i * 152;
    return sym(x, 112, t, { sc: 0.82 }) + T(x + 2, 214, n, { cls: i < 2 ? 'ta' : 't', fs: 14 }) + T(x + 2, 234, c, { cls: 'ts', fs: 11.5 });
  }).join('') + T(320, 280, '要會：名稱 ⇄ 電路符號', { cls: 'ta', fs: 14 }));
  def('symAlt', 250, () => sym(200, 120, 'en', { simple: true }) + T(200, 228, 'NMOS：箭頭＝電流 從 S 流出', { cls: 't', fs: 12.5 }) +
    sym(450, 120, 'ep', { simple: true }) + T(450, 228, 'PMOS：箭頭＝電流 流進 S', { cls: 't', fs: 12.5 }) + T(320, 26, '另一種畫法：箭頭畫在源極上，箭頭＝電流方向', { cls: 'ts', fs: 12 }));
  def('biasN', 250, () => bias(330, 110, 'en') + T(120, 226, 'G 接 +：v<sub>GS</sub> &gt; V<sub>TN</sub> &gt; 0', { cls: 'ta', fs: 12.5, a: 'start' }) + T(520, 226, 'D 接 +：v<sub>DS</sub> &gt; 0', { cls: 'ta', fs: 12.5, a: 'end' }));
  def('biasP', 250, () => bias(330, 110, 'ep') + T(120, 226, 'G 比 S 低：v<sub>GS</sub> &lt; V<sub>TP</sub> &lt; 0', { cls: 'ta', fs: 12.5, a: 'start' }) + T(520, 226, 'D 比 S 低：v<sub>DS</sub> &lt; 0', { cls: 'ta', fs: 12.5, a: 'end' }));
  def('biasDev', 312, () => mos(150, 150, 340, { ch: 1, e: true, tie: true, lead: 44, labSide: true }) +
    P('M214.6 106 V76 H320 V106', 'ln', 'fill:none') + R(255, 62, 24, 28, 'card', 'opacity:1') + batH(267, 76, true) + T(267, 54, 'v<sub>GS</sub>', { cls: 'ta', fs: 13 }) +
    P('M214.6 76 V36 H425.4 V106', 'ln', 'fill:none') + R(358, 22, 24, 28, 'card', 'opacity:1') + batH(370, 36, true) + T(370, 16, 'v<sub>DS</sub>：D 接高電位', { cls: 'ta', fs: 13 }) +
    A(240, 168, 400, 168, 'lna') + T(320, 190, 'e<sup>−</sup>：S → D', { cls: 'ta', fs: 12.5 }) + A(448, 112, 448, 146, 'lna') + T(456, 132, 'I<sub>D</sub>：D → S', { cls: 'ta', fs: 12.5, a: 'start' }));
  def('ivN', 250, () => {
    const C = iv(120, 40, 380, 160, { vgs: [1.6], vmax: 2.4, lab: false, sat: false });
    return C.svg + L(C.X(1.2), C.Y(0), C.X(1.2), C.Y(2.016), 'ln2 dsh') + T(C.X(1.2), C.Y(0) + 20, 'v<sub>DS(sat)</sub>', { cls: 'tm', fs: 12 }) +
      T(C.X(0.42), C.Y(1.25), '非飽和區', { cls: 't', fs: 13 }) + T(C.X(1.85), C.Y(2.016) + 26, '飽和區', { cls: 'ta', fs: 13 }) +
      T(C.X(1.85), C.Y(2.016) - 14, 'i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>', { cls: 'ta', fs: 12 }) +
      T(C.X(0.62), C.Y(0.55), 'i<sub>D</sub> = K<sub>n</sub>[2(v<sub>GS</sub> − V<sub>TN</sub>)v<sub>DS</sub> − v<sub>DS</sub><sup>2</sup>]', { cls: 't', fs: 11, a: 'start' });
  });
  def('family', 280, () => {
    const C = iv(110, 30, 380, 200, { vgs: [0.8, 1.0, 1.2, 1.4, 1.6], vmax: 2.2 });
    return C.svg + T(C.X(0.3), C.Y(1.9), '非飽和區', { cls: 't', fs: 12.5 }) + T(C.X(1.75), 92, '飽和區', { cls: 'ta', fs: 12.5 }) +
      T(C.X(1.6), C.Y(0) - 8, 'v<sub>GS</sub> &lt; V<sub>TN</sub>：截止區（i<sub>D</sub> = 0）', { cls: 'tm', fs: 11.5 }) + T(130, 20, '虛線：每條的夾止點 v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>', { cls: 'ts', fs: 11, a: 'start' });
  });
  def('small', 268, () => {
    const x0 = 140, y0 = 30, w = 340, h = 180;
    let s = A(x0 - 4, y0 + h, x0 + w + 10, y0 + h, 'ln') + A(x0, y0 + h + 4, x0, y0 - 10, 'ln') + T(x0 + w + 8, y0 + h + 20, 'v<sub>DS</sub>（很小）', { cls: 'tm', fs: 12, a: 'end' }) + T(x0 + 8, y0 - 2, 'i<sub>D</sub>', { cls: 'tm', fs: 13, a: 'start' });
    s += L(x0, y0 + h, x0 + w * 0.62, y0 + 6, 'lna', 'stroke-width:2.6') + T(x0 + w * 0.64, y0 + 12, 'v<sub>GS2</sub>：通道厚、R 小', { cls: 'ta', fs: 12, a: 'start' });
    s += L(x0, y0 + h, x0 + w, y0 + h * 0.42, 'ln', 'stroke-width:2.2') + T(x0 + w - 4, y0 + h * 0.42 - 10, 'v<sub>GS1</sub> &gt; V<sub>TN</sub>：R 大', { cls: 't', fs: 12, a: 'end' });
    s += L(x0, y0 + h - 2, x0 + w, y0 + h - 2, 'ln2', 'stroke-width:3') + T(x0 + w - 4, y0 + h - 10, 'v<sub>GS</sub> &lt; V<sub>TN</sub>：i<sub>D</sub> = 0', { cls: 'tm', fs: 11.5, a: 'end' });
    s += T(320, 258, '斜率 = 1 / R：v<sub>GS</sub> 越大 → 通道越厚 → R 越小 → 越陡', { cls: 't', fs: 12.5 });
    return s;
  });
  /* Fig 3.9：v_DS 由小變大，通道從均勻 → 變薄 → 夾止 → 縮回 */
  const STG = [{ ch: 1, t: '(a) v<sub>DS</sub> 很小', s: '通道均勻：i<sub>D</sub> ∝ v<sub>DS</sub>', v: 0.15 }, { ch: { r: 0.45 }, t: '(b) v<sub>DS</sub> 變大', s: '汲極端變薄：斜率變小', v: 0.75 },
    { ch: { r: 0 }, t: '(c) v<sub>DS</sub> = v<sub>DS(sat)</sub>', s: '汲極端夾止（pinch off）', v: 1.2 }, { ch: { pinch: 0.72 }, t: '(d) v<sub>DS</sub> &gt; v<sub>DS(sat)</sub>', s: '夾止點往 S 移：i<sub>D</sub> 不變', v: 1.9 }];
  STG.forEach((st, i) => def('stage' + i, 300, () => {
    const C = iv(400, 70, 200, 150, { vgs: [1.6], vmax: 2.2, lab: false, sat: false, marks: i >= 2, dot: [st.v, 1.6] });
    return mos(30, 110, 330, { ch: st.ch, gq: '+', e: true, lead: 30, B: false, subLab: '' }) + T(195, 258, st.t, { cls: 'ta', fs: 14 }) + T(195, 280, st.s, { cls: 't', fs: 13 }) + C.svg;
  }));
  def('stages', 390, () => STG.map((st, i) => {
    const x = 6 + (i % 2) * 318, y = 50 + Math.floor(i / 2) * 190;
    return mos(x + 20, y, 270, { ch: st.ch, gq: '+', e: true, lead: 20, B: false, lab: false, subLab: '' }) + T(x + 155, y + 120, st.t, { cls: 'ta', fs: 12.5 }) + T(x + 155, y + 138, st.s, { cls: 'tm', fs: 11.5 });
  }).join(''));
  def('vccs', 250, () => sym(170, 120, 'en', { id: true }) + T(170, 230, '飽和區的 MOSFET', { cls: 't', fs: 13 }) +
    T(320, 126, '≈', { cls: 'ta', fs: 32 }) +
    '<circle class="bgw" cx="460" cy="120" r="30"/>' + A(460, 140, 460, 100, 'lna') + L(460, 50, 460, 90) + L(460, 150, 460, 190) +
    T(500, 116, 'i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>', { cls: 'ta', fs: 12.5, a: 'start' }) + T(500, 136, '只看 v<sub>GS</sub>，不看 v<sub>DS</sub>', { cls: 'ts', fs: 11.5, a: 'start' }) +
    T(460, 230, '電壓控制電流源（VCCS）', { cls: 'ta', fs: 13 }));
  def('kn', 260, () => {
    const s = R(60, 60, 220, 120, 'card', 'stroke:var(--s-ink);stroke-width:1.4') + R(130, 60, 80, 120, 'accw', 'stroke:var(--s-acc);stroke-width:2') + T(170, 50, '俯視：閘極', { cls: 'ts', fs: 12 }) +
      A(130, 196, 210, 196, 'lna') + A(210, 196, 130, 196, 'lna') + T(170, 216, 'L', { cls: 'ta', fs: 14 }) + A(226, 60, 226, 180, 'lna') + A(226, 180, 226, 60, 'lna') + T(240, 126, 'W', { cls: 'ta', fs: 14, a: 'start' }) +
      T(470, 80, 'K<sub>n</sub> = W·μ<sub>n</sub>·C<sub>ox</sub> / (2L)', { cls: 't', fs: 16 }) + T(470, 110, 'C<sub>ox</sub> = ε<sub>ox</sub> / t<sub>ox</sub>', { cls: 'tm', fs: 14 }) +
      T(470, 142, 'μ<sub>n</sub>C<sub>ox</sub>：製程工程師決定（k′<sub>n</sub>）', { cls: 'tm', fs: 12.5 }) + T(470, 164, 'W / L：IC 設計工程師決定', { cls: 'ta', fs: 12.5 }) +
      T(470, 196, 'K<sub>n</sub> = (k′<sub>n</sub> / 2)(W / L)', { cls: 't', fs: 14 }) + T(470, 222, 'W ↑ → K<sub>n</sub> ↑ → i<sub>D</sub> ↑', { cls: 'ta', fs: 13 });
    return s;
  });
  def('pmos', 305, () => mos(150, 110, 340, { sub: 'n', ch: 1, gq: '−', h: true, tie: true }) + A(240, 172, 400, 172, 'lna') + T(320, 194, '電洞 h<sup>+</sup>：S → D（電流也是 S → D）', { cls: 'ta', fs: 12.5 }) +
    T(320, 290, 'v<sub>GS</sub> &lt; V<sub>TP</sub> &lt; 0、v<sub>DS</sub> &lt; 0（S 高電位、D 低電位）', { cls: 't', fs: 13 }));
  def('steps5', 220, () => {
    const st = ['① 畫元件', '② 畫符號', '③ 從元件推偏壓', '④ 畫偏壓電路', '⑤ i<sub>D</sub>–v<sub>DS</sub>'];
    let s = R(240, 14, 160, 36, 'accw', 'stroke:var(--s-acc);stroke-width:1.6') + T(320, 38, '名稱：E-NMOS', { cls: 'ta', fs: 14 });
    st.forEach((t, i) => { const x = 8 + i * 126; s += R(x, 110, 116, 44, 'card', 'stroke:var(--s-ink);stroke-width:1.3') + T(x + 58, 137, t, { cls: 't', fs: 12.5 }) + A(320, 50, x + 58, 108, 'ln2'); });
    s += T(320, 190, 'Device → Bias（偏壓）　Symbol → Bias Circuit（偏壓電路）', { cls: 'tm', fs: 12.5 }) + T(320, 210, '板書 11/24：給你名稱，五步一路畫下去', { cls: 'ts', fs: 11.5 });
    return s;
  });

  /* 內文配圖：data-k3 */
  const fig = (name, extra) => '<svg class="st-svg tp-svg" viewBox="0 0 640 ' + (H[name] || 260) + '" role="img" aria-label="' + name + '">' +
    '<defs><filter id="st-sh" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity=".12"/></filter></defs>' + F[name]() + (extra || '') + '</svg>';
  const mountFigs = () => document.querySelectorAll('[data-k3]:not([data-k3-done])').forEach(el => { if (!F[el.dataset.k3]) return; el.dataset.k3Done = 1; el.innerHTML = fig(el.dataset.k3); });
  window.__K3 = { mos, cap, sym, bias, iv, idOf, diodes, bat, F, H, fig, mountFigs, T, A, R, L, P, g };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountFigs); else mountFigs();

  /* 原圖點一下放大（講義截圖、板書照片） */
  document.addEventListener('click', e => {
    const img = e.target.closest && e.target.closest('.tf-orig img');
    if (!img) return;
    const box = document.createElement('div'); box.className = 'lbx'; box.innerHTML = '<img alt="" src="' + img.getAttribute('src') + '">';
    box.addEventListener('click', () => box.remove()); document.body.appendChild(box);
  });

  /* ───────────────── 名詞圖鑑（e32：PART 2、e33：PART 3） ───────────────── */
  if (window.__TPIC) {
    const c = (t, en, plain, rel, name) => ({ t, en, plain, rel, svg: F[name]() });
    window.__TPIC.add({
      m_mosfet: c('MOSFET', 'metal–oxide–semiconductor field-effect transistor', '金屬（閘極）—氧化層—半導體疊起來的電晶體。用閘極電壓決定通道「開多大」，現在 IC 的主流（小、快、省電）。', '控制電壓 → 通道高度 → 導電度 → 電流', 'struct'),
      m_gate: c('閘極、源極、汲極、基板', 'gate / source / drain / body', '源極 S 提供載子、汲極 D 把載子汲走、閘極 G 隔著氧化層管通道、基板 B 是底下那塊半導體。', 'G 與通道是隔絕的', 'struct'),
      m_body: c('基板效應', 'body effect', 'V<sub>SB</sub> 變大（源極比基板高）→ 空乏區變寬 → 臨界電壓上升 → 更難導通。所以大多把 B 跟 S 接在一起。', 'V<sub>SB</sub> ↑ ⇒ V<sub>th</sub> ↑', 'body'),
      m_inv: c('反轉層（通道）', 'inversion layer / channel', 'p 型基板表面被閘極的正電壓吸來一層電子，那一小片「從 p 反轉成 n」，S 和 D 就被接起來了。', 'v<sub>GS</sub> &gt; V<sub>TN</sub> 才出現', 'inv'),
      m_cap: c('累積、空乏、反轉', 'accumulation / depletion / inversion', '同一個 MOS 電容，閘極電壓從負到正：多數載子被吸過來（累積）→ 被趕走只剩離子（空乏）→ 少數載子被吸來（反轉）。', 'p 基板：v<sub>G</sub> &lt; 0 累積、v<sub>G</sub> &gt; 0 空乏、更大反轉', 'capP'),
      m_mode: c('增強型、空乏型', 'enhancement / depletion mode', '增強型一開始沒有通道，要靠閘極電壓「感應」出來；空乏型一開始就有通道，閘極電壓可以把它變薄（空乏）或加厚（增強）。', '增強型 NMOS：V<sub>TN</sub> &gt; 0；空乏型：V<sub>TN</sub> &lt; 0', 'chart'),
      m_vt: c('臨界電壓', 'threshold voltage V<sub>TN</sub>', '剛好能感應出通道的最小閘極電壓。沒到就是截止（S、D 間像背對背二極體）。', 'v<sub>GS</sub> &lt; V<sub>TN</sub> ⇒ i<sub>D</sub> = 0', 'cutoff'),
      m_field: c('垂直電場、水平電場', 'vertical / horizontal field', '垂直電場（v<sub>GS</sub>）決定通道厚度＝通道電阻；水平電場（v<sub>DS</sub>）推電子跑＝電流。', '垂直：建通道　水平：產生電流', 'fields'),
      m_sym: c('電路符號', 'circuit symbol', '閘極是一條隔開的板子；增強型通道畫斷開三段；箭頭指向通道＝N、從通道出來＝P。', '名稱 ⇄ 符號', 'symN'),
      m_bias: c('偏壓電路', 'bias circuit', 'NMOS：G 接正（v<sub>GS</sub> &gt; V<sub>TN</sub>），D 接正（v<sub>DS</sub> &gt; 0），S 接地。PMOS 全部反過來。', '電流 D → S（NMOS）', 'biasN'),
      m_tri: c('非飽和區（三極管區）', 'nonsaturation (triode) region', 'v<sub>DS</sub> 還小，通道從 S 到 D 都連著，像一顆被 v<sub>GS</sub> 控制的電阻。v<sub>DS</sub> 變大時汲極端變薄，曲線慢慢彎下來。', 'i<sub>D</sub> = K<sub>n</sub>[2(v<sub>GS</sub>−V<sub>TN</sub>)v<sub>DS</sub> − v<sub>DS</sub><sup>2</sup>]', 'stage1'),
      m_pinch: c('夾止', 'pinch off', '汲極端的通道剛好薄到零：v<sub>GD</sub> = V<sub>TN</sub>，也就是 v<sub>DS</sub> = v<sub>GS</sub> − V<sub>TN</sub>。這一點是非飽和和飽和的分界。', 'v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>', 'stage2'),
      m_sat: c('飽和區', 'saturation region', 'v<sub>DS</sub> 再加大，夾止點往 S 縮，電子到了夾止點被電場掃進汲極，電流不再變大。', 'i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub>−V<sub>TN</sub>)<sup>2</sup>，與 v<sub>DS</sub> 無關', 'stage3'),
      m_fam: c('i<sub>D</sub>–v<sub>DS</sub> 曲線族', 'family of curves', '每一個 v<sub>GS</sub> 一條曲線；虛線把每條的夾止點連起來，左邊非飽和、右邊飽和、最底下截止。', '三區：截止、非飽和、飽和', 'family'),
      m_kn: c('導電參數', 'conduction parameter K<sub>n</sub>', '把電壓換成電流的「能力」：K<sub>n</sub> 越大，同樣電壓推出越多電流。設計時能改的是寬長比 W/L。', 'K<sub>n</sub> = Wμ<sub>n</sub>C<sub>ox</sub>/(2L) = (k′<sub>n</sub>/2)(W/L)', 'kn'),
      m_vccs: c('電壓控制電流源', 'voltage-controlled current source (VCCS)', '飽和區的 MOSFET：電流只看 v<sub>GS</sub>，不管 v<sub>DS</sub>，就像一顆由 v<sub>GS</sub> 控制的電流源。', 'r<sub>o</sub> = Δv<sub>DS</sub>/Δi<sub>D</sub> = ∞', 'vccs'),
      m_pmos: c('PMOS', 'p-channel enhancement MOSFET', 'NMOS 的互補元件：n 型基板、p<sup>+</sup> 的 S、D，載子是電洞，電流 S → D。公式把下標反過來、V<sub>TN</sub> 換成 −V<sub>TP</sub>。', 'v<sub>SD(sat)</sub> = v<sub>SG</sub> + V<sub>TP</sub>', 'pmos'),
      m_sym4: c('四種符號', 'MOSFET symbols', '斷開三段＝增強型（一開始沒通道）；實線（加粗）＝空乏型（一開始就有）；箭頭方向分 N、P。', '要會：名稱 ⇄ 電路符號', 'sym4')
    }, {
      e31: ['m_mosfet', 'm_gate', 'm_body', 'm_mode', 'm_field', 'm_cap', 'm_inv'],
      e32: ['m_inv', 'm_vt', 'm_sym', 'm_bias'],
      e33: ['m_tri', 'm_pinch', 'm_sat', 'm_fam', 'm_kn', 'm_vccs', 'm_pmos', 'm_sym4']
    }, { 'MOSFET': 'm_mosfet', '基板效應': 'm_body', '反轉層': 'm_inv', '臨界電壓': 'm_vt', '增強型': 'm_mode', '夾止': 'm_pinch', '飽和區': 'm_sat', '非飽和區': 'm_tri', '導電參數': 'm_kn', 'VCCS': 'm_vccs', 'PMOS': 'm_pmos' });
  }
})();
