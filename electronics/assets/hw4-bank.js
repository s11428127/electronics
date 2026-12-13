/* ============================================================
   電子學 HW4（V3 題號，12/2 發、12/14 交）作業原題 —— 放進各講義小節（使用者 12/10：只讀作業題，自編計算題不要）
   window.__HW4；sec：filter、design、clamp、ex211（ch2-part4）｜on（ch3-part2）｜regions（ch3-part3）｜pmosb、dmos（ch3-part4）
   數字都用程式驗算過。要在 ch3-kit.js（ch2 頁還要 ch2-figs.js）之後、track.js 之前載入。
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, C2 = window.__C2F;
  const fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
  const sq = x => '<span class="rt">√<span class="sq">' + x + '</span></span>';
  const st = (t, eq, why) => ({ t, eq, why: why || '' });
  const kf = n => (K && K.F[n] ? '<figure class="xb-fig">' + K.fig(n) + '</figure>' : '');
  const cf = n => (C2 && C2[n] ? '<figure class="xb-fig"><div class="c2f-q">' + C2[n]() + '</div></figure>' : '');
  const figs = (...a) => '<div class="xb-figs">' + a.join('') + '</div>';
  const HW = (n, o) => Object.assign({ kind: 'pp', no: '', tag: '📝 HW4 作業原題 第 ' + n + ' 題' }, o);
  const s = (a, b) => a + '<sub>' + b + '</sub>';
  const VBg = '(V<sub>B</sub> + V<sub>γ</sub>)';

  /* ── 新圖：E-PMOS 在 v_GS = 0、箝位器 v_C 與 v_O 波形 ── */
  if (K) {
    const { T, A, L, P, mos } = K;
    const def = (n, h, fn) => { K.F[n] = fn; K.H[n] = h; };
    def('hw4epOff', 270, () => {
      const x = 400, y = 150, w = 200, m = x + w / 2, a = m - 26, b = m + 26;
      const tri = (cx, dir) => '<path class="accw" style="stroke:var(--s-ink);stroke-width:1.8" d="M' + (cx - 9 * dir) + ' ' + (y - 9) + ' L' + (cx + 9 * dir) + ' ' + y + ' L' + (cx - 9 * dir) + ' ' + (y + 9) + ' Z"/>' + L(cx + 9 * dir, y - 9, cx + 9 * dir, y + 9, 'ln', 'stroke-width:2.4');
      return mos(40, 96, 300, { B: true, sub: 'n' }) + T(190, 258, 'v<sub>GS</sub> = 0：S、D（p<sup>+</sup>）被 n 隔開', { cls: 't', fs: 13 }) +
        L(x, y, a - 9, y) + tri(a, 1) + L(a + 9, y, b - 9, y) + tri(b, -1) + L(b + 9, y, x + w, y) +
        '<circle class="bgw" cx="' + x + '" cy="' + y + '" r="3.4"/><circle class="bgw" cx="' + (x + w) + '" cy="' + y + '" r="3.4"/>' +
        T(x, y - 12, 'S', { cls: 't', fs: 14 }) + T(x + w, y - 12, 'D', { cls: 't', fs: 14 }) +
        T(500, 186, '＝背對背兩顆二極體（p<sup>+</sup>→n←p<sup>+</sup>）', { cls: 'ta', fs: 12.5 }) + T(500, 206, '→ 電流 = 0（截止）', { cls: 'tm', fs: 12.5 });
    });
    /* ── 作業要畫的圖（使用者 12/10：作業有要畫圖，詳解也要詳細畫出來） ── */
    const { sym, R } = K;
    /* (1) 剖面圖（V_GS = 0），全部部位都標名字 */
    const Dc = window.__Story && window.__Story.draw;
    const dev = (sub, note, dm) => () => {
      const w = sub === 'p' ? 'n' : 'p', ch = (x, y, t, e, k) => Dc ? Dc.chip(x, y, t, e, null, { fs: 12, acc: k }) : T(x, y, t, { cls: 't', fs: 12 });
      return mos(110, 120, 420, Object.assign({ lab: true, B: true, sub }, dm ? { ch: 'dm' } : {})) +
        ch(560, 92, '氧化層 SiO<sub>2</sub>', '絕緣，厚度 t<sub>ox</sub>') + A(522, 102, 412, 113, 'ln2') +
        ch(84, 92, '金屬閘極 G', 'Gate', true) + A(130, 96, 234, 104, 'ln2') +
        ch(80, 220, '源極 S（' + w + '<sup>+</sup>）', 'Source') + ch(556, 220, '汲極 D（' + w + '<sup>+</sup>）', 'Drain') +
        T(320, 188, dm ? '一開始就有 n 通道（製造時做好）' : '沒有通道（' + sub + ' 型隔開 S、D）', { cls: 'ta', fs: 13 }) + T(395, 266, '基板極 B', { cls: 't', fs: 12, a: 'start' }) +
        T(320, 312, note, { cls: 'ta', fs: 14 });
    };
    def('hw4devN', 322, dev('p', 'v<sub>GS</sub> = 0：S、D 被 p 型基板隔開（背對背兩顆二極體）→ i<sub>D</sub> = 0'));
    def('hw4devD', 322, dev('p', 'v<sub>GS</sub> = 0：n 通道已經把 S、D 接起來 → 加 v<sub>DS</sub> &gt; 0 就有 i<sub>D</sub>', true));
    def('hw4devP', 322, dev('n', 'v<sub>GS</sub> = 0：S、D 被 n 型基板隔開（背對背兩顆二極體）→ i<sub>D</sub> = 0'));
    /* (4) 電路符號：課本 ① 四端、② 簡化（箭頭在 S），加板書 S、B 接一起 */
    /* 課本 Fig 3.12／3.13：(a) 四端（B 的箭頭）、(b) 本書用的（通道一條實線、箭頭在 S＝電流方向）；D 型 (b) 通道加厚 */
    /* PMOS 照課本 S 畫在上面：整個符號上下翻（文字另外標，不翻） */
    const one = (x, type, o) => {
      if (type !== 'ep') return sym(x, 130, type, o);
      const g0 = sym(x, 130, type, Object.assign({ lab: false }, o)).replace(/<text\b[^>]*>B<\/text>/g, '');
      return '<g transform="translate(0,260) scale(1,-1)">' + g0 + '</g>' + T(x + 20, 70, 'S', { cls: 't', fs: 15 }) + T(x + 20, 200, 'D', { cls: 't', fs: 15 }) + T(x - 52, 121, 'G', { cls: 't', fs: 15, a: 'end' }) + (o.body4 ? T(x + 50, 135, 'B', { cls: 't', fs: 14, a: 'start' }) : '');
    };
    const syms = (type, nm) => () => one(110, type, type[0] === 'd' ? { body4: true, thin: true } : { body4: true }) + T(120, 250, '課本 (a)：四端，B 拉出來', { cls: 't', fs: 13 }) +
      one(320, type, type[0] === 'd' ? { stub: true } : { solid: true }) + T(330, 250, '課本 (b)：箭頭在 S＝電流方向', { cls: 't', fs: 13 }) +
      one(520, type, {}) + T(530, 250, '（板書：S、B 接一起）', { cls: 'tm', fs: 13 }) + T(320, 286, nm, { cls: 'ta', fs: 14 });
    def('hw4symN', 300, syms('en', 'E-NMOS：(a) 通道斷開三段＝增強型，B 的箭頭指向通道（N）'));
    def('hw4symP', 300, syms('ep', 'E-PMOS（S 在上）：(a) B 的箭頭從通道出來（P）；(b) S 的箭頭往內'));
    def('hw4symD', 300, syms('dn', 'D-NMOS（Fig 3.16）：(a) 通道一條連續實線＋B；(b) 通道加粗、箭頭在 S＝電流方向'));
    /* (6) 輸出特性：一條曲線＋三區＋每區的 i_D 公式 */
    const ivDet = o => () => {
      const x0 = 70, x1 = 610, y0 = 34, y1 = 236, X = v => x0 + v / 2.7 * (x1 - x0), Y = i => y1 - i / 1.6 * (y1 - y0);
      let d = ''; for (let k = 0; k <= 80; k++) { const v = k / 80 * 2.6, i = v < 1 ? 2 * v - v * v : 1; d += (k ? ' L' : 'M') + X(v).toFixed(1) + ' ' + Y(i).toFixed(1); }
      let r = R(x0, y0, X(1) - x0, y1 - y0, 'accw', 'opacity:.35') + R(X(1), y0, x1 - X(1), y1 - y0, 'card', 'fill:var(--s-ink3);opacity:.10');
      r += A(x0 - 4, y1, x1 + 10, y1, 'ln') + A(x0, y1 + 4, x0, y0 - 14, 'ln') + T(x1 + 8, y1 + 20, o.x, { cls: 'tm', fs: 13, a: 'end' }) + T(x0 - 8, y0 - 4, 'i<sub>D</sub>', { cls: 'tm', fs: 13, a: 'end' });
      r += P(d, 'lna', 'fill:none;stroke-width:3.4') + L(X(1), y0, X(1), y1, 'ln', 'stroke-dasharray:6 4') + '<circle class="acc" cx="' + X(1).toFixed(1) + '" cy="' + Y(1).toFixed(1) + '" r="5"/>';
      r += T(X(1), y1 + 20, o.sat, { cls: 't', fs: 13 }) + T((X(1) + x1) / 2, Y(1) + 56, o.lab, { cls: 'ta', fs: 12.5 });
      r += T((x0 + X(1)) / 2, y0 + 22, '非飽和區', { cls: 'ta', fs: 15 }) + T((x0 + X(1)) / 2, y0 + 44, o.c1, { cls: 'tm', fs: 12 }) + T(X(0.6), Y(0.3), o.f1[0], { cls: 't', fs: 12 }) + T(X(0.6), Y(0.3) + 17, o.f1[1], { cls: 't', fs: 12 });
      r += T((X(1) + x1) / 2, y0 + 22, '飽和區', { cls: 't', fs: 15 }) + T((X(1) + x1) / 2, y0 + 44, o.c2, { cls: 'tm', fs: 12 }) + T((X(1) + x1) / 2, Y(1) + 30, o.f2, { cls: 't', fs: 12.5 });
      r += L(x0, y1 - 2, x1, y1 - 2, 'ln', 'stroke-width:5;opacity:.35') + T(x0 + 8, y1 + 38, o.c0, { cls: 't', fs: 12.5, a: 'start' });
      return r;
    };
    def('hw4ivN', 290, ivDet({ x: 'v<sub>DS</sub>', sat: 'v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>', lab: '固定 v<sub>GS</sub>（&gt; V<sub>TN</sub>）這一條',
      c1: '0 &lt; v<sub>DS</sub> &lt; v<sub>DS(sat)</sub>', f1: ['i<sub>D</sub> = K<sub>n</sub>[2(v<sub>GS</sub> − V<sub>TN</sub>)v<sub>DS</sub>', '− v<sub>DS</sub><sup>2</sup>]'],
      c2: 'v<sub>DS</sub> ≥ v<sub>DS(sat)</sub>', f2: 'i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>', c0: '截止區：v<sub>GS</sub> &lt; V<sub>TN</sub> → i<sub>D</sub> = 0（整條貼在橫軸）' }));
    def('hw4ivP', 290, ivDet({ x: 'v<sub>SD</sub>', sat: 'v<sub>SD(sat)</sub> = v<sub>SG</sub> + V<sub>TP</sub>', lab: '固定 v<sub>SG</sub>（&gt; |V<sub>TP</sub>|）這一條',
      c1: '0 &lt; v<sub>SD</sub> &lt; v<sub>SD(sat)</sub>', f1: ['i<sub>D</sub> = K<sub>p</sub>[2(v<sub>SG</sub> + V<sub>TP</sub>)v<sub>SD</sub>', '− v<sub>SD</sub><sup>2</sup>]'],
      c2: 'v<sub>SD</sub> ≥ v<sub>SD(sat)</sub>', f2: 'i<sub>D</sub> = K<sub>p</sub>(v<sub>SG</sub> + V<sub>TP</sub>)<sup>2</sup>', c0: '截止區：v<sub>SG</sub> &lt; −V<sub>TP</sub>（= |V<sub>TP</sub>|）→ i<sub>D</sub> = 0' }));
    def('hw4ivD', 290, ivDet({ x: 'v<sub>DS</sub>', sat: 'v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>', lab: 'v<sub>GS</sub> = 0 這一條：飽和電流 = I<sub>DSS</sub>',
      c1: '0 &lt; v<sub>DS</sub> &lt; v<sub>DS(sat)</sub>', f1: ['i<sub>D</sub> = K<sub>n</sub>[2(v<sub>GS</sub> − V<sub>TN</sub>)v<sub>DS</sub>', '− v<sub>DS</sub><sup>2</sup>]'],
      c2: 'v<sub>DS</sub> ≥ v<sub>DS(sat)</sub>', f2: 'i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>', c0: '截止區：v<sub>GS</sub> &lt; V<sub>TN</sub>（V<sub>TN</sub> &lt; 0）→ i<sub>D</sub> = 0' }));
    /* D-NMOS 輸入特性 i_D–v_GS（飽和區） */
    def('hw4inD', 300, () => {
      const x0 = 60, x1 = 600, xo = 400, y0 = 40, y1 = 236, VT = -2, X = v => xo + v / 1.5 * (x1 - xo) * 0.75, Y = i => y1 - i / 2.1 * (y1 - y0);
      let d = ''; for (let k = 0; k <= 60; k++) { const v = VT + k / 60 * 2.8, i = 0.25 * (v - VT) ** 2; d += (k ? ' L' : 'M') + X(v).toFixed(1) + ' ' + Y(i).toFixed(1); }
      let r = R(X(VT), y0, xo - X(VT), y1 - y0, 'accw', 'opacity:.30') + R(xo, y0, x1 - xo, y1 - y0, 'card', 'fill:var(--s-ink3);opacity:.10');
      r += A(x0, y1, x1 + 10, y1, 'ln') + A(xo, y1 + 4, xo, y0 - 14, 'ln') + T(x1 + 8, y1 + 20, 'v<sub>GS</sub>', { cls: 'tm', fs: 13, a: 'end' }) + T(xo - 8, y0 - 4, 'i<sub>D</sub>', { cls: 'tm', fs: 13, a: 'end' });
      r += L(x0, y1 - 2, X(VT), y1 - 2, 'ln', 'stroke-width:5;opacity:.35') + P(d, 'lna', 'fill:none;stroke-width:3.4');
      r += '<circle class="ink" cx="' + X(VT).toFixed(1) + '" cy="' + y1 + '" r="5"/>' + T(X(VT), y1 + 20, 'V<sub>TN</sub>（&lt; 0）', { cls: 't', fs: 13 });
      r += '<circle class="acc" cx="' + xo + '" cy="' + Y(1).toFixed(1) + '" r="5"/>' + L(xo, Y(1), xo + 14, Y(1), 'ln') + T(xo + 18, Y(1) + 5, 'I<sub>DSS</sub> = K<sub>n</sub>V<sub>TN</sub><sup>2</sup>（v<sub>GS</sub> = 0）', { cls: 'ta', fs: 12.5, a: 'start' }) + T(xo + 4, y1 + 20, '0', { cls: 'tm', fs: 13, a: 'start' });
      r += T((X(VT) + xo) / 2, y0 + 22, '空乏模式', { cls: 'ta', fs: 15 }) + T((X(VT) + xo) / 2, y0 + 42, 'V<sub>TN</sub> &lt; v<sub>GS</sub> &lt; 0', { cls: 'tm', fs: 12 });
      r += T((xo + x1) / 2 + 20, y0 + 22, '增強模式', { cls: 't', fs: 15 }) + T((xo + x1) / 2 + 20, y0 + 42, 'v<sub>GS</sub> &gt; 0', { cls: 'tm', fs: 12 });
      r += T((x0 + X(VT)) / 2, y0 + 22, '截止', { cls: 't', fs: 15 }) + T((x0 + X(VT)) / 2, y0 + 42, 'v<sub>GS</sub> &lt; V<sub>TN</sub>', { cls: 'tm', fs: 12 }) + T((x0 + X(VT)) / 2, y1 - 12, 'i<sub>D</sub> = 0', { cls: 't', fs: 12 });
      r += T(320, 278, '飽和區：i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>（拋物線從 V<sub>TN</sub> 開始）', { cls: 't', fs: 13 });
      return r;
    });
    /* 第 7 題：一條曲線上的 (a)～(d) 四點，對應通道樣子 */
    def('hw4ch7', 290, () => {
      const x0 = 70, x1 = 610, y0 = 30, y1 = 230, X = v => x0 + v / 2.7 * (x1 - x0), Y = i => y1 - i / 1.3 * (y1 - y0), f = v => v < 1 ? 2 * v - v * v : 1;
      let d = ''; for (let k = 0; k <= 80; k++) { const v = k / 80 * 2.6; d += (k ? ' L' : 'M') + X(v).toFixed(1) + ' ' + Y(f(v)).toFixed(1); }
      let r = A(x0 - 4, y1, x1 + 10, y1, 'ln') + A(x0, y1 + 4, x0, y0 - 10, 'ln') + T(x1 + 8, y1 + 20, 'v<sub>DS</sub>', { cls: 'tm', fs: 13, a: 'end' }) + T(x0 - 8, y0 - 2, 'i<sub>D</sub>', { cls: 'tm', fs: 13, a: 'end' });
      r += P(d, 'lna', 'fill:none;stroke-width:3.4') + L(X(1), y0 + 30, X(1), y1, 'ln', 'stroke-dasharray:6 4') + T(X(1), y1 + 20, 'v<sub>DS(sat)</sub>', { cls: 't', fs: 13 });
      [[0.25, '(a) 通道均勻：i<sub>D</sub> ∝ v<sub>DS</sub>', -1], [0.62, '(b) 汲極端變薄：斜率變小', 0], [1, '(c) 汲極端夾止', 1], [1.9, '(d) 夾止點往 S 移：i<sub>D</sub> 不變', 1]].forEach(([v, t, s]) => {
        r += '<circle class="acc" cx="' + X(v).toFixed(1) + '" cy="' + Y(f(v)).toFixed(1) + '" r="5.5" style="stroke:var(--s-card);stroke-width:1.5"/>' + (s === 0 ? T(X(v) - 10, Y(f(v)) - 10, t, { cls: 'ta', fs: 12.5, a: 'end' }) : T(X(v) + (s > 0 ? 10 : 12), Y(f(v)) + (s > 0 ? -12 : 18), t, { cls: 'ta', fs: 12.5, a: 'start' })); });
      r += T((x0 + X(1)) / 2, y1 - 20, '非飽和區', { cls: 'tm', fs: 13 }) + T((X(1) + x1) / 2, y1 - 20, '飽和區', { cls: 'tm', fs: 13 }) + T(320, 280, '固定一個 v<sub>GS</sub>（垂直電場），v<sub>DS</sub>（水平電場）由小到大', { cls: 't', fs: 13 });
      return r;
    });

    /* 箝位器：V_M = 5、V_B + V_γ = 1.7 只拿來決定形狀，圖上只標符號 */
    const VM = 5, VB = 1.7, x0 = 200, x1 = 612, TM = 1.6, X = t => x0 + t / TM * (x1 - x0);
    const t1 = Math.asin(VB / VM) / (2 * Math.PI);
    const run = () => { const o = []; let c = 0; for (let i = 0; i <= 600; i++) { const t = i / 600 * TM, v = VM * Math.sin(2 * Math.PI * t); if (v - c > VB) c = v - VB; o.push([t, v, c, v - c]); } return o; };
    const poly = (pts, Xf, Yf, k, cls, sty) => P('M' + pts.map(p => Xf(p[0]).toFixed(1) + ' ' + Yf(p[k]).toFixed(1)).join(' L'), cls, sty);
    const band = (ta, tb, y, txt, on) => '<rect x="' + X(ta).toFixed(1) + '" y="' + y + '" width="' + (X(tb) - X(ta)).toFixed(1) + '" height="22" rx="4" style="' + (on ? 'fill:var(--s-acc);opacity:.85' : 'fill:var(--s-ink3);opacity:.22') + '"/>' + (txt ? T((X(ta) + X(tb)) / 2, y + 16, txt, { cls: on ? 'tw' : 'tm', fs: 14 }) : '');
    const tick = (t, lab, Y0) => L(X(t), Y0 - 5, X(t), Y0 + 5, 'ln') + T(X(t), Y0 + 21, lab, { cls: 'ts', fs: 14 });
    /* 0～t1 那段太窄，OFF 寫在左邊 */
    const bands = y => band(0, t1, y, '', 0) + band(t1, 0.25, y, 'ON', 1) + band(0.25, TM, y, 'D OFF（C hold，之後永遠不通）', 0) + T(X(0) - 8, y + 16, 'D：OFF →', { cls: 't', fs: 14, a: 'end' });
    def('hw4vc', 250, () => {
      const Y = v => 200 - v * 34, Y0 = Y(0), d = run();
      let o = bands(24) + A(x0 - 4, Y0, x1 + 8, Y0, 'ln') + A(x0, Y0 + 6, x0, 62, 'ln') + T(x0 + 10, 72, 'v<sub>C</sub>', { cls: 'tm', fs: 16, a: 'start' }) + T(x1 + 4, Y0 + 22, 't', { cls: 'tm', fs: 15, a: 'end' });
      o += poly(d, X, Y, 2, 'lna', 'stroke-width:3.5');
      o += L(x0 - 4, Y(VM - VB), x1, Y(VM - VB), 'ln2', 'stroke-dasharray:2 4;opacity:.7') + T(x0 - 10, Y(VM - VB) + 5, 'V<sub>M</sub> − ' + VBg, { cls: 'ta', fs: 14, a: 'end' }) + T(x0 - 10, Y0 + 5, '0', { cls: 'tm', fs: 14, a: 'end' });
      o += tick(t1, 't<sub>1</sub>', Y0) + tick(0.25, 'T/4', Y0) + tick(1, 'T', Y0);
      o += T(X(0.95), Y(VM - VB) + 30, '穩態：一直 hold 住', { cls: 'ta', fs: 15 }) + T(X(0.25) + 8, Y(1.2), '← 充電（跟著 v<sub>S</sub> − ' + VBg + '）', { cls: 'ta', fs: 13, a: 'start' });
      return o;
    });
    def('hw4vo', 340, () => {
      const Y = v => 152 - v * 18, Y0 = Y(0), d = run();
      let o = bands(14) + A(x0 - 4, Y0, x1 + 8, Y0, 'ln') + A(x0, Y(-2 * VM + VB) + 10, x0, 48, 'ln') + T(x0 + 10, 58, 'v<sub>O</sub>', { cls: 'tm', fs: 16, a: 'start' }) + T(x1 + 4, Y0 + 22, 't', { cls: 'tm', fs: 15, a: 'end' });
      o += poly(d, X, Y, 1, 'ln2', 'stroke-dasharray:5 4;opacity:.5') + poly(d, X, Y, 3, 'lna', 'stroke-width:3.5');
      const lv = [[VB, 'V<sub>B</sub> + V<sub>γ</sub>', 'ta'], [-(VM - VB), '−[V<sub>M</sub> − ' + VBg + ']', 'tm'], [-2 * VM + VB, '−2V<sub>M</sub> + ' + VBg, 'ta']];
      lv.forEach(([v, l, c]) => { o += L(x0 - 4, Y(v), x1, Y(v), 'ln2', 'stroke-dasharray:2 4;opacity:.7') + T(x0 - 10, Y(v) + 5, l, { cls: c, fs: 14, a: 'end' }); });
      o += T(x0 - 10, Y(VM) + 5, 'V<sub>M</sub>', { cls: 'tm', fs: 14, a: 'end' }) + L(x0 - 4, Y(VM), X(0.3), Y(VM), 'ln2', 'stroke-dasharray:2 4;opacity:.5');
      o += tick(0.25, 'T/4', Y0) + tick(0.5, 'T/2', Y0) + tick(0.75, '3T/4', Y0) + tick(1.25, '5T/4', Y0);
      o += T(X(1.0), Y(VM) - 2, 'v<sub>S</sub>（虛線）', { cls: 'tm', fs: 13 }) +
        T(320, 334, '暫態 0～T/4；之後是穩態（v<sub>S</sub> 整個往下搬）', { cls: 'ts', fs: 14 });
      return o;
    });
  }

  const items = [
    /* ── 第 1 題：Example 2.3 ── */
    HW(1, { id: 'hw4-1', sec: 'filter', title: 'Example 2.3（第四版）濾波電容設計',
      q: '全波整流器，輸入 60 Hz，輸出峰值 V<sub>M</sub> = 10 V，負載 R = 10 kΩ，漣波要限制在 V<sub>r</sub> = 0.2 V。求需要的電容 C。',
      en: 'Consider a full-wave rectifier circuit with a 60 Hz input signal and a peak output voltage of V<sub>M</sub> = 10 V. Assume R = 10 kΩ and the ripple voltage is to be limited to V<sub>r</sub> = 0.2 V. Determine the capacitance required.',
      fig: cf('filt'),
      hint: '全波：V<sub>r</sub> ≈ V<sub>M</sub> /(2fRC)，把 C 移到左邊。',
      steps: [st('寫出全波漣波公式 (2.9)。', 'V<sub>r</sub> ≈ ' + fr('V<sub>M</sub>', '2fRC'), '全波一個輸入週期充兩次電，所以分母多一個 2。'),
        st('移項求 C。', 'C = ' + fr('V<sub>M</sub>', '2fRV<sub>r</sub>'), '題目要的是 C。'),
        st('代數字。', 'C = ' + fr('10', '2(60)(10 × 10<sup>3</sup>)(0.2)') + ' = ' + fr('10', '240000') + ' ≈ <b>41.7 μF</b>', '')],
      ans: 'C ≈ 41.7 μF' }),

    /* ── 第 2 題：Design Example 2.4 ── */
    HW(2, { id: 'hw4-2', sec: 'design', title: 'Design Example 2.4（第四版）橋式全波整流器設計',
      q: '有變壓器與電容濾波的全波橋式整流器（Fig. 1），輸出峰值 12 V、供給負載 120 mA、峰對峰漣波不超過輸出峰值的 5%。輸入 120 V(rms)、60 Hz，理想變壓器，每顆二極體 V<sub>γ</sub> = 0.7 V，用小漣波近似。<ol><li>等效負載電阻 R。</li><li>變壓器二次側電壓的峰值與 rms 值。</li><li>匝數比。</li><li>允許的最大峰對峰漣波。</li><li>最小濾波電容 C。</li><li>二極體峰值電流。</li><li>每顆二極體的 PIV。</li></ol>',
      en: 'A full-wave bridge rectifier with a transformer and a capacitor filter is to be designed to produce a peak output voltage of 12 V, deliver 120 mA to the load, and maintain a peak-to-peak ripple voltage of no more than 5% of the peak output voltage. An AC input voltage of 120 V (rms) at 60 Hz is available. Assume an ideal transformer and a forward voltage drop of 0.7 V for each diode. Use the small-ripple approximation. Show all relevant equations and calculations.<ol><li>Determine the effective load resistance R.</li><li>Calculate the peak and RMS values of the transformer secondary voltage.</li><li>Determine the transformer turns ratio.</li><li>Calculate the maximum allowable peak-to-peak ripple voltage.</li><li>Determine the minimum required filter capacitance C.</li><li>Calculate the peak diode current.</li><li>Determine the peak inverse voltage (PIV) of each diode.</li></ol>',
      fig: cf('bridgeC'),
      hint: '橋式一次有兩顆二極體導通 → v<sub>S</sub>(max) = 12 + 2(0.7)。匝數比用 rms 除。',
      steps: [st('(1) 等效負載電阻。', 'R = ' + fr('v<sub>O</sub>(max)', 'I<sub>L</sub>') + ' = ' + fr('12', '0.12') + ' = <b>100 Ω</b>', '輸出峰值除以負載電流。'),
        st('(2) 二次側峰值。', 'v<sub>S</sub>(max) = 12 + 2(0.7) = <b>13.4 V</b>', '橋式每半週有兩顆二極體串在路上，要扣掉 2V<sub>γ</sub> 才剩 12 V。'),
        st('(2) 二次側 rms。', 'v<sub>S,rms</sub> = ' + fr('13.4', '√2') + ' ≈ <b>9.48 V</b>', '正弦波 rms = 峰值 /√2。'),
        st('(3) 匝數比。', fr('N<sub>1</sub>', 'N<sub>2</sub>') + ' = ' + fr('120', '9.48') + ' ≈ <b>12.7</b>', '市電 120 V 是 rms，所以用二次側 rms 除。'),
        st('(4) 最大峰對峰漣波。', 'V<sub>r</sub> = 0.05 × 12 = <b>0.6 V</b>', '題目說不超過輸出峰值的 5%。'),
        st('(5) 最小濾波電容。', 'C = ' + fr('V<sub>M</sub>', '2fRV<sub>r</sub>') + ' = ' + fr('12', '2(60)(100)(0.6)') + ' ≈ <b>1667 μF</b>', '全波公式；R 只有 100 Ω，所以 C 很大。'),
        st('(6) 二極體峰值電流。', 'i<sub>D,peak</sub> ≅ ' + fr('V<sub>M</sub>', 'R') + '[1 + π' + sq(fr('2V<sub>M</sub>', 'V<sub>r</sub>')) + '] = 0.12[1 + π' + sq('40') + '] ≈ <b>2.50 A</b>', '作業給的公式。負載才 0.12 A，二極體只在很短時間內補電，所以電流很尖。'),
        st('(7) PIV。', 'PIV = v<sub>S</sub>(max) − V<sub>γ</sub> = 13.4 − 0.7 = <b>12.7 V</b>', '作業給的橋式公式：逆偏那顆承受 v<sub>S</sub>(max) 扣掉同一路徑上導通那顆的 V<sub>γ</sub>。')],
      ans: '(1) 100 Ω (2) 13.4 V、9.48 V(rms) (3) 12.7 (4) 0.6 V (5) 1667 μF (6) 2.50 A (7) 12.7 V',
      note: '作業公式還給了平均電流：i<sub>D(avg)</sub> = ' + fr('1', 'π') + sq(fr('2V<sub>r</sub>', 'V<sub>M</sub>')) + ' · ' + fr('V<sub>M</sub>', 'R') + '[1 + ' + fr('π', '2') + sq(fr('2V<sub>M</sub>', 'V<sub>r</sub>')) + '] ≈ 132 mA（這題沒問，但講義有算）。' }),

    /* ── 第 3 題：偏壓箝位器 ── */
    HW(3, { id: 'hw4-3', sec: 'clamp', title: '偏壓箝位器（照上課板書分析）',
      q: 'Fig. 2 偏壓箝位器，v<sub>S</sub>(t) = V<sub>M</sub> sin(ωt)，定電壓降二極體模型、理想電容、輸出不接負載、v<sub>C</sub>(0) = 0，V<sub>M</sub> &gt; V<sub>B</sub> + V<sub>γ</sub> &gt; 0，週期 T。<ol><li>用 KVL 分析第一個週期：依 v<sub>S</sub> 的範圍判斷 D 的 ON／OFF、畫等效電路、算 v<sub>C</sub> 和 v<sub>O</sub>。</li><li>畫 v<sub>C</sub> 從 t = 0 到 ∞（含暫態與穩態），標出關鍵點電壓。</li><li>畫 v<sub>O</sub> 從 t = 0 到 ∞（含暫態與穩態），標出關鍵點電壓。</li><li>在波形上標出 D 的 ON／OFF 區間與電容充電區間。</li></ol>',
      en: 'Consider the biased clamper circuit shown in Fig. 2. The sinusoidal input voltage is given by v<sub>S</sub>(t) = V<sub>M</sub> sin(ωt). Assume the constant-voltage-drop diode model, an ideal capacitor, no output loading, and zero initial capacitor voltage. The input period is T. v<sub>C</sub>(0) = 0, V<sub>M</sub> &gt; V<sub>B</sub> + V<sub>γ</sub> &gt; 0.<ol><li>Using KVL, analyze the first input cycle for different v<sub>S</sub> ranges, identify the diode ON/OFF states, draw the corresponding equivalent circuits, and calculate v<sub>C</sub> and v<sub>O</sub> for each v<sub>S</sub> range.</li><li>Capacitor voltage: Sketch the capacitor voltage waveform v<sub>C</sub> from t = 0 to ∞, including the initial transient and steady-state responses. NOTE: Label the voltage values at all key points.</li><li>Output voltage: Sketch the output voltage waveform v<sub>O</sub> from t = 0 to ∞, including the initial transient and steady-state responses. NOTE: Label the voltage values at all key points.</li><li>Label the diode ON and OFF intervals and the capacitor charging intervals on the waveform, as demonstrated in class.</li></ol>',
      fig: cf('clamp'),
      hint: 'KVL：v<sub>S</sub> − v<sub>C</sub> − v<sub>D</sub> − V<sub>B</sub> = 0。D 要通 ⇒ v<sub>D</sub> = V<sub>γ</sub>。過了峰值 C 沒有放電路徑。',
      steps: [st('(1) 先寫 KVL。', 'v<sub>S</sub> = v<sub>C</sub> + v<sub>D</sub> + V<sub>B</sub>，v<sub>O</sub> = v<sub>S</sub> − v<sub>C</sub>', '一開始 v<sub>C</sub> = 0，所以 D 要通 ⇔ v<sub>S</sub> ≥ V<sub>B</sub> + V<sub>γ</sub>。'),
        st('(1) 範圍 ①：0 ≤ v<sub>S</sub> &lt; V<sub>B</sub> + V<sub>γ</sub>（0 ～ t<sub>1</sub>）。', 'D OFF，C 不充：v<sub>C</sub> = 0，<b>v<sub>O</sub> = v<sub>S</sub></b>', '二極體兩端電壓不到 V<sub>γ</sub>，沒有電流，電容沒電荷進來。' + cf('clA')),
        st('(1) 範圍 ②：V<sub>B</sub> + V<sub>γ</sub> ≤ v<sub>S</sub> ≤ V<sub>M</sub>（t<sub>1</sub> ～ T/4）。', 'D ON，C 充電：v<sub>C</sub> = v<sub>S</sub> − ' + VBg + '，<b>v<sub>O</sub> = V<sub>B</sub> + V<sub>γ</sub></b>', 'D 通了，輸出被 D＋V<sub>B</sub> 夾在 V<sub>B</sub> + V<sub>γ</sub>；多出來的電壓全部充到 C 上。' + cf('clB')),
        st('(1) 範圍 ③：過了峰值（T/4 以後，含負半週）。', 'D OFF，C hold：v<sub>C</sub> = V<sub>M</sub> − ' + VBg + '，<b>v<sub>O</sub> = v<sub>S</sub> − [V<sub>M</sub> − ' + VBg + ']</b>', 'v<sub>S</sub> 開始下降 → v<sub>O</sub> = v<sub>S</sub> − v<sub>C</sub> &lt; V<sub>B</sub> + V<sub>γ</sub>，D 不通；理想 C 沒有放電路徑，所以電壓一直留著。' + cf('clC')),
        st('(1) 代 v<sub>S</sub> = ±V<sub>M</sub> 找輸出極值。', 'v<sub>S</sub> = V<sub>M</sub>：v<sub>O</sub> = V<sub>B</sub> + V<sub>γ</sub>；v<sub>S</sub> = −V<sub>M</sub>：v<sub>O</sub> = −2V<sub>M</sub> + ' + VBg, '峰對峰值還是 2V<sub>M</sub>，波形只是往下搬。'),
        st('(2) 畫 v<sub>C</sub>。', '0 ～ t<sub>1</sub>：0；t<sub>1</sub> ～ T/4：跟著 v<sub>S</sub> − ' + VBg + ' 上升；T/4 以後：固定 V<sub>M</sub> − ' + VBg, '暫態只有第一個 T/4，之後就是穩態（一條水平線）。' + kf('hw4vc')),
        st('(3) 畫 v<sub>O</sub>。', '0 ～ t<sub>1</sub>：v<sub>O</sub> = v<sub>S</sub>；t<sub>1</sub> ～ T/4：平在 V<sub>B</sub> + V<sub>γ</sub>；之後：v<sub>S</sub> 往下搬 V<sub>M</sub> − ' + VBg, '關鍵點：T/2 時 −[V<sub>M</sub> − ' + VBg + ']，3T/4 最低 −2V<sub>M</sub> + ' + VBg + '，5T/4 最高 V<sub>B</sub> + V<sub>γ</sub>。' + kf('hw4vo')),
        st('(4) 標 ON／OFF 與充電區間。', 'D ON（C 充電）：只有 t<sub>1</sub> ～ T/4；其他時間 D OFF（C hold）', 't<sub>1</sub> 是 v<sub>S</sub> 第一次到 V<sub>B</sub> + V<sub>γ</sub> 的時間（V<sub>M</sub> sin ωt<sub>1</sub> = V<sub>B</sub> + V<sub>γ</sub>）。穩態時 v<sub>O</sub> 只在峰值剛好碰到 V<sub>B</sub> + V<sub>γ</sub>，D 不再導通。')],
      ans: '① v<sub>S</sub> &lt; V<sub>B</sub>+V<sub>γ</sub>：D OFF，v<sub>C</sub> = 0、v<sub>O</sub> = v<sub>S</sub>；② V<sub>B</sub>+V<sub>γ</sub> ≤ v<sub>S</sub> ≤ V<sub>M</sub>（t<sub>1</sub>～T/4）：D ON、C 充電，v<sub>C</sub> = v<sub>S</sub> − ' + VBg + '、v<sub>O</sub> = V<sub>B</sub>+V<sub>γ</sub>；③ T/4 以後：D OFF、C hold 在 V<sub>M</sub> − ' + VBg + '，v<sub>O</sub> = v<sub>S</sub> − [V<sub>M</sub> − ' + VBg + ']，最高 V<sub>B</sub>+V<sub>γ</sub>、最低 −2V<sub>M</sub> + ' + VBg + '。',
      note: '作業寫「若此題已書寫就照您書寫方式」——上面是照 11/17、11/18 板書的寫法。' }),

    /* ── 第 3 題（作業編號重複）：Example 2.11 ── */
    HW(4, { id: 'hw4-3b', sec: 'ex211', title: 'Example 2.11（第四版）多二極體電路分析',
      q: 'Fig 2.40：求每顆二極體的電流與 V<sub>A</sub>、V<sub>B</sub>，每顆 V<sub>γ</sub> = 0.7 V。（R<sub>1</sub> = R<sub>2</sub> = R<sub>3</sub> = 5 kΩ，+5 V、−10 V、−5 V）',
      en: 'Determine the current in each diode and the voltages V<sub>A</sub> and V<sub>B</sub> in the multidiode circuit shown in Figure 2.40. Let V<sub>γ</sub> = 0.7 V for each diode.',
      fig: cf('ex211'),
      hint: '先假設三顆都 ON，算出來有負電流的那顆改成 OFF 再算。',
      steps: [st('假設三顆都 ON。', 'V<sub>B</sub> = 0 − 0.7 = −0.7 V，V<sub>A</sub> = V<sub>B</sub> + 0.7 = 0', 'D<sub>3</sub> 從地接到 B、D<sub>2</sub> 從 B 接到 A，各降 0.7 V。'),
        st('V<sub>A</sub> 節點 KCL 檢查。', 'I<sub>R1</sub> = ' + fr('5 − 0', '5') + ' = 1 mA，I<sub>D1</sub> = ' + fr('0 − 0.7 − (−10)', '5') + ' = 1.86 mA ⇒ I<sub>D2</sub> = 1 − 1.86 = −0.86 mA', 'I<sub>D2</sub> 是負的 → 假設錯，D<sub>2</sub> 其實不通。' + cf('ex211a')),
        st('改假設：D<sub>2</sub> OFF，左邊變一條串聯迴路。', 'I<sub>D1</sub> = ' + fr('5 − (−10) − 0.7', 'R<sub>1</sub> + R<sub>2</sub>') + ' = ' + fr('14.3', '10 k') + ' = <b>1.43 mA</b>', '+5 V → R<sub>1</sub> → D<sub>1</sub> → R<sub>2</sub> → −10 V。' + cf('ex211b')),
        st('右邊迴路。', 'I<sub>D3</sub> = ' + fr('0 − (−5) − 0.7', '5 k') + ' = <b>0.86 mA</b>', '地 → D<sub>3</sub> → R<sub>3</sub> → −5 V。'),
        st('算電壓並檢查 D<sub>2</sub>。', 'V<sub>A</sub> = 5 − (1.43)(5) = <b>−2.15 V</b>，V<sub>B</sub> = <b>−0.7 V</b>；V<sub>A</sub> − V<sub>B</sub> = −1.45 V &lt; 0.7 V ✓', 'D<sub>2</sub> 兩端電壓不到 V<sub>γ</sub>，OFF 的假設成立。')],
      ans: 'I<sub>D1</sub> = 1.43 mA、I<sub>D2</sub> = 0、I<sub>D3</sub> = 0.86 mA、V<sub>A</sub> = −2.15 V、V<sub>B</sub> = −0.7 V',
      note: 'HW4 V2 有兩個「3.」，V3 改成第 4 題，後面題號都往後一號。' }),

    /* ── 第 4 題：E-NMOS ── */
    HW(5, { id: 'hw4-4', sec: 'on', title: '增強型 NMOS 六件事',
      en: 'Regarding the enhancement-mode NMOS:<ol><li>Draw the device cross-section (at V<sub>GS</sub> = 0).</li><li>Write the conditions for the cutoff, nonsaturation, and saturation regions (the vertical voltage V<sub>GS</sub> and the horizontal voltage V<sub>DS</sub> conditions).</li><li>Give the operating voltages (B and S tied together and grounded, with V<sub>GS</sub> and V<sub>DS</sub> bias connections).</li><li>Draw the circuit symbols (the first two drawings in the textbook).</li><li>Draw the bias circuit (using the circuit symbol).</li><li>Draw the output characteristic (i<sub>D</sub>–v<sub>DS</sub>) (one curve is enough) and label the i<sub>D</sub> equations of the cutoff, nonsaturation, and saturation regions.</li></ol>',
      q: '關於增強型 NMOS：<ol><li>畫元件剖面圖（V<sub>GS</sub> = 0 時）。</li><li>寫出截止區、非飽和區、飽和區的導通條件（垂直電壓 V<sub>GS</sub>、水平電壓 V<sub>DS</sub>）。</li><li>給出工作電壓（B 與 S 接在一起接地，V<sub>GS</sub>、V<sub>DS</sub> 偏壓接法）。</li><li>畫元件電路符號（課本前兩種畫法）。</li><li>畫偏壓電路（用電路符號）。</li><li>畫輸出特性曲線 i<sub>D</sub>–v<sub>DS</sub>（一條就好），標出三區的 i<sub>D</sub> 公式。</li></ol>',
      fig: kf('steps5'),
      hint: '照板書 11/24 的五步：元件 → 符號 → 偏壓 → 偏壓電路 → i<sub>D</sub>–v<sub>DS</sub>。',
      steps: [st('(1) V<sub>GS</sub> = 0 的剖面。', 'p 型基板＋兩個 n<sup>+</sup>（S、D），沒有通道', 'S、D 中間被 p 隔開，等於背對背兩顆二極體 → 電流 = 0。各部位名稱都要標。' + kf('hw4devN') + kf('cutoff')),
        st('(2) 截止區。', 'v<sub>GS</sub> &lt; V<sub>TN</sub> ⇒ i<sub>D</sub> = 0', '垂直電場不夠，沒有反轉層。'),
        st('(2) 非飽和區。', 'v<sub>GS</sub> &gt; V<sub>TN</sub> 且 0 &lt; v<sub>DS</sub> &lt; v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>', '有通道，汲極端還沒夾止。'),
        st('(2) 飽和區。', 'v<sub>GS</sub> &gt; V<sub>TN</sub> 且 v<sub>DS</sub> ≥ v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>', '汲極端夾止，電流不再隨 v<sub>DS</sub> 變。' + kf('stages')),
        st('(3) 工作電壓（B、S 接地）。', 'V<sub>GS</sub> &gt; V<sub>TN</sub> &gt; 0（G 接正），V<sub>DS</sub> &gt; 0（D 接正）', 'G 正才能吸電子形成 n 通道；D 正電子才會從 S 流到 D（電流 D → S）。' + kf('biasDev')),
        st('(4) 電路符號（課本前兩種）。', '課本 Fig 3.12 (a) 四端：B 拉出來，箭頭在 B 指向通道（P → N）；(b) 三端：沒有 B、通道畫一條實線，箭頭畫在 S 往外（＝電流方向，S 流出）', '(a) 的箭頭＝pn 接面方向（p 基板 → n 通道）；(b) 有箭頭的那端就是 S，箭頭＝電流方向。' + kf('hw4symN')),
        st('(5) 偏壓電路。', 'V<sub>GS</sub> 電池正端接 G；V<sub>DS</sub> 電池正端接 D；S、B 接地', '' + kf('biasN')),
        st('(6) 輸出特性曲線與公式。', '截止：i<sub>D</sub> = 0；非飽和：i<sub>D</sub> = K<sub>n</sub>[2(v<sub>GS</sub> − V<sub>TN</sub>)v<sub>DS</sub> − v<sub>DS</sub><sup>2</sup>]；飽和：i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>', '分界點 v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>，左邊拋物線、右邊水平線；三區和三個公式都要標在圖上。' + kf('hw4ivN'))],
      ans: '截止 v<sub>GS</sub> &lt; V<sub>TN</sub>（i<sub>D</sub> = 0）；非飽和 v<sub>GS</sub> &gt; V<sub>TN</sub>、0 &lt; v<sub>DS</sub> &lt; v<sub>GS</sub> − V<sub>TN</sub>（i<sub>D</sub> = K<sub>n</sub>[2(v<sub>GS</sub> − V<sub>TN</sub>)v<sub>DS</sub> − v<sub>DS</sub><sup>2</sup>]）；飽和 v<sub>DS</sub> ≥ v<sub>GS</sub> − V<sub>TN</sub>（i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>）；工作電壓 V<sub>GS</sub> &gt; V<sub>TN</sub> &gt; 0、V<sub>DS</sub> &gt; 0。剖面、符號、偏壓電路、曲線見詳解的圖。',
      note: 'HW4 V3 起這題也要繳交（V2 寫「第 4 題不要繳交」，V3 拿掉了）。(4)(6) 的符號與曲線在 CH3 PART 3、PART 4 才細講。' }),

    /* ── 第 5 題：E-PMOS ── */
    HW(6, { id: 'hw4-5', sec: 'pmosb', title: '增強型 PMOS 六件事',
      en: 'Regarding the enhancement-mode PMOS:<ol><li>Draw the device cross-section (at V<sub>GS</sub> = 0).</li><li>Write the conditions for the cutoff, nonsaturation, and saturation regions (the vertical voltage V<sub>GS</sub> and the horizontal voltage V<sub>DS</sub> conditions).</li><li>Give the operating voltages (B and S tied together and grounded, with V<sub>GS</sub> and V<sub>DS</sub> bias connections).</li><li>Draw the circuit symbols (the first two drawings in the textbook).</li><li>Draw the bias circuit (using the circuit symbol).</li><li>Draw the output characteristic (i<sub>D</sub>–v<sub>DS</sub>) (one curve is enough) and label the i<sub>D</sub> equations of the cutoff, nonsaturation, and saturation regions.</li></ol>',
      q: '關於增強型 PMOS：<ol><li>畫元件剖面圖（V<sub>GS</sub> = 0 時）。</li><li>寫出截止區、非飽和區、飽和區的導通條件（垂直電壓、水平電壓）。</li><li>給出工作電壓（B 與 S 接在一起接地）。</li><li>畫元件電路符號（課本前兩種畫法）。</li><li>畫偏壓電路（用電路符號）。</li><li>畫輸出特性曲線（一條就好），標出三區的 i<sub>D</sub> 公式。</li></ol>',
      fig: kf('pmos'),
      hint: '全部換成 v<sub>SG</sub>、v<sub>SD</sub>（都是正的），公式就跟 NMOS 長一樣，V<sub>TN</sub> 換成 −V<sub>TP</sub>。',
      steps: [st('(1) V<sub>GS</sub> = 0 的剖面。', 'n 型基板＋兩個 p<sup>+</sup>（S、D），沒有通道', '跟 NMOS 剛好相反；S、D 中間被 n 隔開 → 背對背二極體，電流 = 0。各部位名稱都要標。' + kf('hw4devP') + kf('hw4epOff')),
        st('(2) 截止區。', 'v<sub>SG</sub> &lt; −V<sub>TP</sub>（即 v<sub>GS</sub> &gt; V<sub>TP</sub>）⇒ i<sub>D</sub> = 0', 'V<sub>TP</sub> &lt; 0。G 不夠負，吸不出電洞反轉層。'),
        st('(2) 非飽和區。', 'v<sub>SG</sub> &gt; −V<sub>TP</sub> 且 0 &lt; v<sub>SD</sub> &lt; v<sub>SD(sat)</sub> = v<sub>SG</sub> + V<sub>TP</sub>', '有電洞通道，汲極端還沒夾止。'),
        st('(2) 飽和區。', 'v<sub>SG</sub> &gt; −V<sub>TP</sub> 且 v<sub>SD</sub> ≥ v<sub>SD(sat)</sub> = v<sub>SG</sub> + V<sub>TP</sub>', '用 v<sub>GS</sub>、v<sub>DS</sub> 寫就是 v<sub>GS</sub> &lt; V<sub>TP</sub>、v<sub>DS</sub> ≤ v<sub>GS</sub> − V<sub>TP</sub>（都是負數，不等號反過來）。'),
        st('(3) 工作電壓（B、S 接地）。', 'V<sub>GS</sub> &lt; V<sub>TP</sub> &lt; 0（G 接負），V<sub>DS</sub> &lt; 0（D 接負）', 'G 負才能吸電洞形成 p 通道；D 比 S 低，電洞從 S 流到 D（電流 S → D）。' + kf('pmos')),
        st('(4) 電路符號（課本前兩種）。', '課本 Fig 3.13 (a) 四端：B 拉出來，箭頭從通道指向 B（P → N）；(b) 三端：沒有 B、通道一條實線，箭頭畫在 S 往內（電流從 S 流進來）；PMOS 習慣 S 畫在上面', '箭頭方向＝pn 接面（p 通道 → n 基板），跟 NMOS 相反。' + kf('hw4symP')),
        st('(5) 偏壓電路。', 'V<sub>SG</sub> 電池：S 端正、G 端負；V<sub>SD</sub> 電池：S 端正、D 端負', '' + kf('biasP')),
        st('(6) 輸出特性曲線與公式。', '截止：i<sub>D</sub> = 0；非飽和：i<sub>D</sub> = K<sub>p</sub>[2(v<sub>SG</sub> + V<sub>TP</sub>)v<sub>SD</sub> − v<sub>SD</sub><sup>2</sup>]；飽和：i<sub>D</sub> = K<sub>p</sub>(v<sub>SG</sub> + V<sub>TP</sub>)<sup>2</sup>', '橫軸用 v<sub>SD</sub>，曲線長得跟 NMOS 一樣；分界點 v<sub>SD(sat)</sub> = v<sub>SG</sub> + V<sub>TP</sub>。三區和公式都標在圖上。' + kf('hw4ivP'))],
      ans: '截止 v<sub>SG</sub> &lt; −V<sub>TP</sub>；非飽和 v<sub>SG</sub> &gt; −V<sub>TP</sub>、0 &lt; v<sub>SD</sub> &lt; v<sub>SG</sub> + V<sub>TP</sub>（i<sub>D</sub> = K<sub>p</sub>[2(v<sub>SG</sub> + V<sub>TP</sub>)v<sub>SD</sub> − v<sub>SD</sub><sup>2</sup>]）；飽和 v<sub>SD</sub> ≥ v<sub>SG</sub> + V<sub>TP</sub>（i<sub>D</sub> = K<sub>p</sub>(v<sub>SG</sub> + V<sub>TP</sub>)<sup>2</sup>）；工作電壓 V<sub>GS</sub> &lt; V<sub>TP</sub> &lt; 0、V<sub>DS</sub> &lt; 0。',
      note: '作業 (2) 寫「垂直電壓 V<sub>GS</sub> 與水平電壓 V<sub>DS</sub> 條件」：用 v<sub>SG</sub>／v<sub>SD</sub> 寫或用 v<sub>GS</sub>／v<sub>DS</sub>（不等號反過來）都對，詳解兩種都列了。' }),

    /* ── 第 6 題：D-NMOS ── */
    HW(7, { id: 'hw4-6', sec: 'dmos', title: '空乏型 NMOS 六件事',
      en: 'Regarding the depletion-mode NMOS:<ol><li>Draw the device cross-section (at V<sub>GS</sub> = 0).</li><li>Write the conditions for the cutoff, nonsaturation, and saturation regions (the vertical voltage V<sub>GS</sub> and the horizontal voltage V<sub>DS</sub> conditions).</li><li>Give the operating voltages (B and S tied together and grounded, with V<sub>GS</sub> and V<sub>DS</sub> bias connections, where V<sub>GS</sub> has two connections — depletion mode and enhancement mode).</li><li>Draw the circuit symbols (the first two drawings in the textbook).</li><li>Draw the bias circuit (using the circuit symbol).</li><li>Draw the input characteristic (i<sub>D</sub>–v<sub>GS</sub>) and the output characteristic (i<sub>D</sub>–v<sub>DS</sub>) (one curve is enough) and label the i<sub>D</sub> equations of the cutoff, nonsaturation, and saturation regions.</li></ol>',
      q: '關於空乏型 NMOS：<ol><li>畫元件剖面圖（V<sub>GS</sub> = 0 時）。</li><li>寫出截止區、非飽和區、飽和區的導通條件。</li><li>給出工作電壓（B 與 S 接在一起接地；V<sub>GS</sub> 有兩種接法——空乏模式與增強模式）。</li><li>畫元件電路符號（課本前兩種畫法）。</li><li>畫偏壓電路（用電路符號）。</li><li>畫輸入特性曲線 i<sub>D</sub>–v<sub>GS</sub>、輸出特性曲線 i<sub>D</sub>–v<sub>DS</sub>（一條就好），標出三區的 i<sub>D</sub> 公式。</li></ol>',
      fig: kf('dnDev'),
      hint: '公式跟 E-NMOS 一模一樣，只是 V<sub>TN</sub> &lt; 0（v<sub>GS</sub> = 0 就有通道）。',
      steps: [st('(1) V<sub>GS</sub> = 0 的剖面。', 'p 型基板＋兩個 n<sup>+</sup>，中間<b>已經有一條 n 通道</b>', '製造時就做好通道，所以 v<sub>GS</sub> = 0 就能導通。各部位名稱都要標。' + kf('hw4devD')),
        st('(2) 三區條件（V<sub>TN</sub> &lt; 0）。', '截止 v<sub>GS</sub> &lt; V<sub>TN</sub>；非飽和 v<sub>GS</sub> &gt; V<sub>TN</sub>、0 &lt; v<sub>DS</sub> &lt; v<sub>GS</sub> − V<sub>TN</sub>；飽和 v<sub>DS</sub> ≥ v<sub>GS</sub> − V<sub>TN</sub>', '跟 E-NMOS 同一套，只是門檻是負的：G 要負到比 V<sub>TN</sub> 還低才把通道趕光。' + kf('dnOff')),
        st('(3) 工作電壓：空乏模式。', 'V<sub>TN</sub> &lt; V<sub>GS</sub> &lt; 0，V<sub>DS</sub> &gt; 0', 'G 接負，把通道裡的電子推走 → 通道變薄、電流變小。' + kf('dnD')),
        st('(3) 工作電壓：增強模式。', 'V<sub>GS</sub> &gt; 0，V<sub>DS</sub> &gt; 0', 'G 接正，再吸更多電子 → 通道變厚、電流變大。' + kf('dnE')),
        st('(4) 電路符號。', '課本 Fig 3.16 (a) 通道畫<b>連續實線</b>（E 型是斷開三段）＋ B 拉出來；(b) 簡化：通道<b>加粗</b>，箭頭在 S 往外＝電流方向', '實線＝本來就有通道。' + kf('hw4symD') + kf('sym4')),
        st('(5) 偏壓電路（兩種）。', '空乏模式：V<sub>GS</sub> 電池負端接 G；增強模式：V<sub>GS</sub> 電池正端接 G；V<sub>DS</sub> 正端都接 D', '左：空乏模式；右：增強模式。' + kf('dnBiasD') + kf('dnBiasE')),
        st('(6) 輸入特性 i<sub>D</sub>–v<sub>GS</sub>（飽和區）。', 'i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>；v<sub>GS</sub> = 0 時 i<sub>D</sub> = I<sub>DSS</sub> = K<sub>n</sub>V<sub>TN</sub><sup>2</sup>', '拋物線從 V<sub>TN</sub>（負）開始，跟縱軸交在 I<sub>DSS</sub>；左邊截止、中間空乏模式、右邊增強模式。' + kf('hw4inD')),
        st('(6) 輸出特性 i<sub>D</sub>–v<sub>DS</sub>。', '截止 i<sub>D</sub> = 0；非飽和 i<sub>D</sub> = K<sub>n</sub>[2(v<sub>GS</sub> − V<sub>TN</sub>)v<sub>DS</sub> − v<sub>DS</sub><sup>2</sup>]；飽和 i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>', '曲線跟 E-NMOS 一樣，只是 v<sub>GS</sub> = 0、甚至負的也有曲線（下面第二張是 v<sub>GS</sub> = +1、0、−1 三條）。' + kf('hw4ivD') + kf('dnCurves'))],
      ans: '剖面：V<sub>GS</sub> = 0 已有 n 通道。條件同 E-NMOS 但 V<sub>TN</sub> &lt; 0。工作電壓：空乏模式 V<sub>TN</sub> &lt; V<sub>GS</sub> &lt; 0、增強模式 V<sub>GS</sub> &gt; 0，V<sub>DS</sub> &gt; 0。輸入特性 i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>（v<sub>GS</sub> = 0 時 I<sub>DSS</sub> = K<sub>n</sub>V<sub>TN</sub><sup>2</sup>）。',
      note: '作業原文 (6) 是「輸入特性曲線、輸出特性曲線」，這裡把輸入特性當成 i<sub>D</sub>–v<sub>GS</sub>（PDF 轉出來看不到下標，請對照紙本確認）。' }),

    /* ── 第 7 題：Fig 3.10 三區 ── */
    HW(8, { id: 'hw4-7', sec: 'regions', title: '照講義的圖：三區、開關與放大器',
      en: 'According to the figure in the lecture notes, answer the following questions:<ol><li>With a fixed v<sub>GS</sub> (vertical field), vary v<sub>DS</sub> (horizontal field). Sketch the characteristic curve (one curve is enough) and the corresponding shape of the channel.</li><li>Label the three regions on this characteristic curve and write the condition of each region. Example: saturation v<sub>DS</sub> &gt; v<sub>DS(sat)</sub>; nonsaturation 0 &lt; v<sub>DS</sub> &lt; v<sub>DS(sat)</sub>; cutoff v<sub>GS</sub> &lt; V<sub>TN</sub>.</li><li>If the transistor is used as a switch, in which region(s) should it operate?</li><li>If the transistor is used as an amplifier, in which region should it operate?</li><li>For a fixed v<sub>GS</sub>, v<sub>DS(sat)</sub> is a constant. Write the expression for v<sub>DS(sat)</sub>.</li></ol>',
      q: '根據講義的圖回答：<ol><li>固定一個 v<sub>GS</sub>（垂直電場），變動 v<sub>DS</sub>（水平電場），畫出特性曲線（一條就好），並畫出對應的通道大致樣子。</li><li>在曲線上標出三區並寫出條件。</li><li>電晶體當開關用，要操作在哪一區？</li><li>電晶體當放大器用，要操作在哪一區？</li><li>固定某個 v<sub>GS</sub>，v<sub>DS(sat)</sub> 是定值，寫出 v<sub>DS(sat)</sub> 的表示式。</li></ol>',
      fig: kf('stages'),
      hint: '作業 (2) 自己就給了答案格式：飽和 v<sub>DS</sub> &gt; v<sub>DS(sat)</sub>……',
      steps: [st('(1) 曲線＋通道樣子。', 'v<sub>DS</sub> 很小：通道均勻（直線）→ 變大：汲極端變薄（斜率變小）→ = v<sub>DS(sat)</sub>：汲極端夾止 → 更大：夾止點往 S 移、i<sub>D</sub> 不變', '作業寫「解答如上圖」就是講義這四格：曲線上 (a)～(d) 四點，對應下面四個通道樣子。' + kf('hw4ch7') + '（通道樣子見題目的圖）'),
        st('(2) 飽和區。', 'v<sub>DS</sub> &gt; v<sub>DS(sat)</sub>', '曲線右邊水平那段。'),
        st('(2) 非飽和區。', '0 &lt; v<sub>DS</sub> &lt; v<sub>DS(sat)</sub>', '曲線左邊拋物線那段。'),
        st('(2) 截止區。', 'v<sub>GS</sub> &lt; V<sub>TN</sub>', 'i<sub>D</sub> = 0，貼在橫軸上。三區、條件畫在同一張圖：' + kf('hw4ivN') + kf('family')),
        st('(3) 開關。', '<b>截止區＋非飽和區</b>', 'OFF＝截止（不通）；ON＝非飽和（v<sub>DS</sub> 很小，像一顆小電阻）。'),
        st('(4) 放大器。', '<b>飽和區</b>', 'i<sub>D</sub> 只由 v<sub>GS</sub> 控制、跟 v<sub>DS</sub> 無關 → 電壓控制電流源。'),
        st('(5) v<sub>DS(sat)</sub>。', 'v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>', 'v<sub>GS</sub> 固定，它就是定值。')],
      ans: '(2) 飽和 v<sub>DS</sub> &gt; v<sub>DS(sat)</sub>、非飽和 0 &lt; v<sub>DS</sub> &lt; v<sub>DS(sat)</sub>、截止 v<sub>GS</sub> &lt; V<sub>TN</sub> (3) 截止＋非飽和 (4) 飽和 (5) v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>' })
  ];

  window.__HW4 = { book: 'HW4 作業原題', items };
  if (K && K.mountFigs) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(K.mountFigs, 0)); }
})();
