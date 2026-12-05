/* ============================================================
   電子學 CH3 PART 3 —— 互動模組（SVG）、可改數字例題、小測驗
   原講義 CH3 PART 3（投影片 3-24～3-40）＋ 11/24 板書 ⑤
   需要：ch3-kit.js（__K3）、ch3-common.js（__c3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, B = window.__c3 && window.__c3.bench;
  if (!K || !B) return;
  const { mos, sym, iv, idOf, T, A, R, L, g } = K;
  const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
  const KN = 1.4, VT = 0.4;
  /* 板書 11/25 第 ⑤ 步：PMOS 的 i_D–v_SD（K_p = 1、V_TP = −0.5、v_SG = 1.5，自編數字只為畫形狀） */
  K.F.ivP = () => {
    const C = iv(120, 40, 380, 160, { Kn: 1.0, VT: 0.5, vgs: [1.5], vmax: 2.4, lab: false, sat: false, xl: 'v<sub>SD</sub>' });
    return C.svg + L(C.X(1.0), C.Y(0), C.X(1.0), C.Y(1.0), 'ln2 dsh') + T(C.X(1.0), C.Y(0) + 20, 'v<sub>SD(sat)</sub>', { cls: 'tm', fs: 12 }) +
      T(C.X(0.36), C.Y(0.62), '非飽和區', { cls: 't', fs: 13 }) + T(C.X(1.8), C.Y(1.0) + 26, '飽和區', { cls: 'ta', fs: 13 }) +
      T(C.X(1.8), C.Y(1.0) - 14, 'i<sub>D</sub> = K<sub>p</sub>(v<sub>SG</sub> + V<sub>TP</sub>)<sup>2</sup>', { cls: 'ta', fs: 12 }) +
      T(C.X(0.5), C.Y(0.25), 'i<sub>D</sub> = K<sub>p</sub>[2(v<sub>SG</sub> + V<sub>TP</sub>)v<sub>SD</sub> − v<sub>SD</sub><sup>2</sup>]', { cls: 't', fs: 11, a: 'start' }) +
      T(310, 236, '固定 V<sub>SG</sub>（垂直）、調 V<sub>SD</sub>（水平）', { cls: 'tm', fs: 12 });
  };
  K.H.ivP = 250;

  /* 01 小 v_DS：直線 */
  B('#kb-small', {
    h: 280,
    ctrls: [{ id: 'g', label: 'v<sub>GS</sub>', min: 0, max: 2, step: 0.05, value: 1.0, fmt: v => v.toFixed(2) + ' V' }],
    art: st => {
      const on = st.g > VT, lv = on ? (st.g - VT) / 1.6 : 0;
      let s = mos(10, 100, 300, { ch: on ? 1 : 0, tk: 0.3 + 1.5 * lv, gq: st.g > 0.05 ? '+' : '', e: on, B: false, lead: 26 });
      const x0 = 380, y0 = 40, w = 220, h = 180, vmax = 0.12, imax = 2 * KN * 1.6 * vmax * 1.05;
      s += A(x0 - 4, y0 + h, x0 + w + 10, y0 + h, 'ln') + A(x0, y0 + h + 4, x0, y0 - 8, 'ln') + T(x0 + w + 8, y0 + h + 18, 'v<sub>DS</sub>（很小）', { cls: 'tm', fs: 12, a: 'end' }) + T(x0 + 8, y0, 'i<sub>D</sub>', { cls: 'tm', fs: 12, a: 'start' });
      [0.8, 1.6].forEach(v => { const i = idOf(KN, VT, v, vmax); s += L(x0, y0 + h, x0 + w, y0 + h - i / imax * h, 'ln2', 'stroke-dasharray:4 4'); });
      const i1 = idOf(KN, VT, st.g, vmax);
      s += L(x0, y0 + h, x0 + w, y0 + h - i1 / imax * h, 'lna', 'stroke-width:3') + T(x0 + w - 4, y0 + h - i1 / imax * h - 8, on ? '斜率 = 1/R' : 'i<sub>D</sub> = 0', { cls: 'ta', fs: 12, a: 'end' });
      s += T(160, 250, on ? '通道厚度 ∝ v<sub>GS</sub> − V<sub>TN</sub>' : 'v<sub>GS</sub> ≤ V<sub>TN</sub>：截止', { cls: on ? 'ta' : 't', fs: 13 }) + T(490, 262, '虛線：v<sub>GS</sub> = 0.8、1.6 V', { cls: 'ts', fs: 11 });
      return s;
    },
    msg: st => st.g <= VT ? '截止區：沒有通道，不管 v<sub>DS</sub> 多少，i<sub>D</sub> = 0。' : 'v<sub>DS</sub> 很小 → 通道均勻 → <b>i<sub>D</sub> ∝ v<sub>DS</sub></b>。v<sub>GS</sub> 越大，通道越厚，R 越小，直線越陡。'
  });

  /* 02 夾止 */
  const chOf = (vds, vgs) => { const vs = vgs - VT; return vds < vs ? { r: Math.max(0.02, 1 - vds / vs) } : vds < vs + 0.04 ? { r: 0 } : { pinch: Math.max(0.55, 1 - (vds - vs) * 0.32) }; };
  B('#kb-pinch', {
    h: 300,
    ctrls: [{ id: 'd', label: 'v<sub>DS</sub>', min: 0.05, max: 2.2, step: 0.05, value: 0.3, fmt: v => v.toFixed(2) + ' V' }],
    art: st => {
      const vgs = 1.6, vs = vgs - VT, C = iv(400, 60, 200, 160, { vgs: [vgs], vmax: 2.2, lab: false, sat: false, marks: true, dot: [st.d, vgs] });
      let s = mos(10, 110, 340, { ch: chOf(st.d, vgs), gq: '+', e: true, B: false, lead: 28, subLab: '' }) + C.svg;
      s += L(C.X(vs), C.Y(0), C.X(vs), C.Y(KN * vs * vs), 'ln2', 'stroke-dasharray:4 4') + T(C.X(vs), C.Y(0) + 18, 'v<sub>DS(sat)</sub> = 1.2', { cls: 'ts', fs: 11 });
      const vgd = vgs - st.d;
      s += T(180, 254, 'v<sub>GD</sub> = v<sub>GS</sub> − v<sub>DS</sub> = ' + f2(vgd) + ' V', { cls: 'ta', fs: 14 }) +
        T(180, 278, vgd > VT ? '&gt; V<sub>TN</sub>：汲極端還有通道' : Math.abs(vgd - VT) < 0.03 ? '= V<sub>TN</sub>：剛好夾止' : '&lt; V<sub>TN</sub>：夾止點往 S 移', { cls: 't', fs: 13 });
      return s;
    },
    msg: st => { const vs = 1.2; return st.d < vs - 0.02 ? '<b>非飽和區</b>：v<sub>DS</sub> 越大，汲極端越薄，曲線越彎。i<sub>D</sub> = ' + f3(idOf(KN, VT, 1.6, st.d)) + ' mA。' : st.d < vs + 0.04 ? '<b>夾止！</b>v<sub>GD</sub> = V<sub>TN</sub>，v<sub>DS</sub> = v<sub>DS(sat)</sub> = 1.2 V，斜率 = 0。' : '<b>飽和區</b>：夾止點往 S 縮，電子被電場掃進汲極，i<sub>D</sub> 固定 = 2.016 mA。'; }
  });

  /* 03 三個區 */
  B('#kb-reg', {
    h: 290,
    ctrls: [{ id: 'g', label: 'v<sub>GS</sub>', min: 0, max: 1.6, step: 0.05, value: 1.2, fmt: v => v.toFixed(2) + ' V' }, { id: 'd', label: 'v<sub>DS</sub>', min: 0, max: 2.2, step: 0.05, value: 0.5, fmt: v => v.toFixed(2) + ' V' }],
    art: st => {
      const C = iv(70, 30, 440, 210, { vgs: [0.8, 1.2, 1.6], vmax: 2.2, hi: -1, lab: true });
      let s = C.svg;
      const i = idOf(KN, VT, st.g, st.d);
      s += '<circle class="acc" cx="' + C.X(st.d) + '" cy="' + C.Y(i) + '" r="8" style="stroke:var(--s-card);stroke-width:2"/>';
      const reg = st.g <= VT ? '截止區' : st.d < st.g - VT ? '非飽和區' : '飽和區';
      s += T(320, 280, reg + '：i<sub>D</sub> = ' + f3(i) + ' mA', { cls: 'ta', fs: 15 });
      return s;
    },
    msg: st => st.g <= VT ? 'v<sub>GS</sub> ≤ V<sub>TN</sub>：截止，點貼在橫軸上。' : 'v<sub>DS(sat)</sub> = ' + f2(st.g - VT) + ' V；v<sub>DS</sub> = ' + f2(st.d) + ' V ' + (st.d < st.g - VT ? '&lt; → <b>非飽和區</b>（虛線左邊）' : '≥ → <b>飽和區</b>（虛線右邊，跟 v<sub>DS</sub> 無關）')
  });

  /* 04 W/L */
  B('#kb-kn', {
    h: 280,
    ctrls: [{ id: 'r', label: 'W/L', min: 5, max: 50, step: 1, value: 25, fmt: v => v + '（K<sub>n</sub> = ' + (0.05609 * v).toFixed(2) + ' mA/V²）' }],
    art: st => {
      const Kn = 0.05609 * st.r, gw = 20 + st.r * 3;
      let s = R(40, 60, 200, 150, 'card', 'stroke:var(--s-ink);stroke-width:1.4') + R(110, 135 - gw / 2, 60, gw, 'accw', 'stroke:var(--s-acc);stroke-width:2') +
        T(140, 48, '俯視：閘極', { cls: 'ts', fs: 12 }) + T(140, 236, 'L 固定、W 跟著變', { cls: 'tm', fs: 12 });
      const C = iv(300, 40, 260, 190, { Kn, vgs: [0.8, 1.2, 1.6], vmax: 2, imax: 0.05609 * 50 * 1.44 * 1.05, hi: 2 });
      return s + C.svg + T(430, 268, '同樣的電壓，K<sub>n</sub> 越大電流越大（i<sub>D</sub> ∝ W/L）', { cls: 'ta', fs: 12.5 });
    },
    msg: st => 'K<sub>n</sub> = (k′<sub>n</sub>/2)(W/L)，k′<sub>n</sub> = μ<sub>n</sub>C<sub>ox</sub> ≈ 0.112 mA/V²（Example 3.1 的製程）。W/L = 25 就是 Example 3.1（20 μm / 0.8 μm）。'
  });

  /* 05 VCCS */
  B('#kb-vccs', {
    h: 270,
    ctrls: [{ id: 'g', label: 'v<sub>GS</sub>', min: 0.6, max: 1.6, step: 0.05, value: 1.2, fmt: v => v.toFixed(2) + ' V' }, { id: 'd', label: 'v<sub>DS</sub>（飽和區內）', min: 1.3, max: 3, step: 0.05, value: 2, fmt: v => v.toFixed(2) + ' V' }],
    art: st => {
      const i = KN * (st.g - VT) ** 2, C = iv(60, 30, 300, 190, { vgs: [st.g], vmax: 3, imax: KN * 1.44 * 1.1, lab: false, dot: [st.d, st.g] });
      const r = 18 + 26 * i / 2.016;
      return C.svg + '<circle class="bgw" cx="500" cy="120" r="' + r.toFixed(1) + '"/>' + A(500, 120 + r * 0.6, 500, 120 - r * 0.6, 'lna') + L(500, 30, 500, 120 - r) + L(500, 120 + r, 500, 220) +
        T(500, 250, 'i<sub>D</sub> = ' + f3(i) + ' mA', { cls: 'ta', fs: 15 });
    },
    msg: st => '拉 v<sub>DS</sub>：點只會水平移動，<b>i<sub>D</sub> 不變</b>（r<sub>o</sub> = ∞）。拉 v<sub>GS</sub>：電流源變大變小——<b>電壓 v<sub>GS</sub> 控制電流 i<sub>D</sub></b>。'
  });

  /* 06 符號 */
  const SYM = { en: ['E-NMOS', '增強型（斷開三段）＋ 箭頭指向通道（N）'], ep: ['E-PMOS', '增強型 ＋ 箭頭從通道出來（P）'], dn: ['D-NMOS', '空乏型：通道實線加厚（一開始就有）＋ N'], dp: ['D-PMOS', '空乏型 ＋ P'] };
  B('#kb-sym', {
    h: 250,
    ctrls: [{ id: 't', seg: [['en', 'E-NMOS'], ['ep', 'E-PMOS'], ['dn', 'D-NMOS'], ['dp', 'D-PMOS']], value: 'en' }],
    art: st => sym(190, 120, st.t, { id: true }) + T(190, 232, '基板箭頭（S、B 接一起）', { cls: 'tm', fs: 12 }) +
      sym(450, 120, st.t, { simple: true }) + T(450, 232, '另一種畫法：箭頭＝電流方向', { cls: 'tm', fs: 12 }) + T(320, 26, SYM[st.t][0], { cls: 'ta', fs: 16 }),
    msg: st => SYM[st.t][1] + '。PMOS 的電流 S → D，NMOS 的電流 D → S。'
  });

  /* 07 PMOS */
  const KP = 1.0, VTP = -0.5;
  B('#kb-pm', {
    h: 290,
    ctrls: [{ id: 'g', label: 'v<sub>SG</sub>', min: 0, max: 2, step: 0.05, value: 1.5, fmt: v => v.toFixed(2) + ' V' }, { id: 'd', label: 'v<sub>SD</sub>', min: 0, max: 2.5, step: 0.05, value: 0.4, fmt: v => v.toFixed(2) + ' V' }],
    art: st => {
      const C = iv(70, 30, 440, 210, { Kn: KP, VT: -VTP, vgs: [1.0, 1.5, 2.0], vmax: 2.5, xl: 'v<sub>SD</sub>', labs: ['v<sub>SG</sub>=1.0', 'v<sub>SG</sub>=1.5', 'v<sub>SG</sub>=2.0'], hi: -1 });
      const i = idOf(KP, -VTP, st.g, st.d);
      const reg = st.g <= -VTP ? '截止區' : st.d < st.g + VTP ? '非飽和區' : '飽和區';
      return C.svg + '<circle class="acc" cx="' + C.X(st.d) + '" cy="' + C.Y(i) + '" r="8" style="stroke:var(--s-card);stroke-width:2"/>' + T(320, 282, reg + '：i<sub>D</sub> = ' + f3(i) + ' mA（S → D）', { cls: 'ta', fs: 15 });
    },
    msg: st => st.g <= 0.5 ? 'v<sub>SG</sub> ≤ |V<sub>TP</sub>| = 0.5 V：截止。' : 'v<sub>SD(sat)</sub> = v<sub>SG</sub> + V<sub>TP</sub> = ' + f2(st.g - 0.5) + ' V；跟 NMOS 一模一樣的圖，只是下標反過來。'
  });
})();

/* 可改數字例題 */
(function () {
  'use strict';
  const E = window.__EE; if (!E || !E.liveExample) return;
  const { C, labelCJK } = E;
  const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
  function curve(ctx, w, h, K, VT, vgs, vd, vmax, lab) {
    const x0 = Math.max(46, w * 0.1), x1 = w - 70, y0 = 16, y1 = h - 26;
    const f = v => (vgs <= VT ? 0 : v < vgs - VT ? K * (2 * (vgs - VT) * v - v * v) : K * (vgs - VT) ** 2);
    const imax = Math.max(0.1, f(vmax)) * 1.15, X = v => x0 + v / vmax * (x1 - x0), Y = i => y1 - i / imax * (y1 - y0);
    ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1 + 10, y1); ctx.stroke();
    labelCJK(ctx, x1 + 12, y1 - 6, lab || 'v<sub>DS</sub>', C['ink-3'], 11, 'left'); labelCJK(ctx, x0 + 6, y0 + 2, 'i<sub>D</sub>', C['ink-3'], 11, 'left');
    ctx.strokeStyle = C.accent; ctx.lineWidth = 2.4; ctx.beginPath();
    for (let n = 0; n <= 80; n++) { const v = vmax * n / 80; n ? ctx.lineTo(X(v), Y(f(v))) : ctx.moveTo(X(v), Y(f(v))); }
    ctx.stroke();
    if (vgs > VT) { const vs = vgs - VT; ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = C['ink-3']; ctx.beginPath(); ctx.moveTo(X(vs), y1); ctx.lineTo(X(vs), Y(f(vs))); ctx.stroke(); ctx.restore(); }
    if (vd != null) { ctx.fillStyle = C.accent; ctx.beginPath(); ctx.arc(X(Math.min(vmax, vd)), Y(f(vd)), 6, 0, 6.283); ctx.fill(); }
  }

  /* 03 判斷區、算 i_D */
  E.liveExample('#ex-reg', {
    title: '例題 · 判斷在哪一區、算 i<sub>D</sub>（自編，K<sub>n</sub>、V<sub>TN</sub> 取 Example 3.1）',
    ratio: 0.42, minH: 180, maxH: 260,
    givens: [
      { id: 'xr-g', label: 'v<sub>GS</sub>', min: 0, max: 2, step: 0.05, value: 1.2, fmt: v => v.toFixed(2) + ' V' },
      { id: 'xr-d', label: 'v<sub>DS</sub>', min: 0, max: 2.5, step: 0.05, value: 0.5, fmt: v => v.toFixed(2) + ' V' }
    ],
    compute: g => { const vg = g['xr-g'], vd = g['xr-d'], K = 1.4, VT = 0.4, vs = vg - VT; const reg = vg <= VT ? 'cut' : vd < vs ? 'non' : 'sat'; return { vg, vd, K, VT, vs, reg, id: reg === 'non' ? K * (2 * vs * vd - vd * vd) : reg === 'sat' ? K * vs * vs : 0 }; },
    question: (g, r) => 'NMOS：K<sub>n</sub> = 1.4 mA/V²、V<sub>TN</sub> = 0.4 V，v<sub>GS</sub> = <b>' + f2(r.vg) + ' V</b>、v<sub>DS</sub> = <b>' + f2(r.vd) + ' V</b>。在哪一區？i<sub>D</sub> = ？',
    questionEn: (g, r) => 'An NMOS has K<sub>n</sub> = 1.4 mA/V² and V<sub>TN</sub> = 0.4 V, with v<sub>GS</sub> = ' + f2(r.vg) + ' V and v<sub>DS</sub> = ' + f2(r.vd) + ' V. Which region? Find i<sub>D</sub>.',
    steps: (g, r) => r.reg === 'cut' ? [{ t: 'Step 1　有沒有通道？', note: '截止區：v<sub>GS</sub> &lt; V<sub>TN</sub>。', eq: f2(r.vg) + ' ≤ 0.4 ⇒ 截止' }] : [
      { t: 'Step 1　有沒有通道？', note: 'v<sub>GS</sub> &gt; V<sub>TN</sub> 才有。', eq: f2(r.vg) + ' &gt; 0.4 ✓' },
      { t: 'Step 2　算夾止點。', note: 'v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>（投影片 3-27）。', eq: 'v<sub>DS(sat)</sub> = ' + f2(r.vs) + ' V' },
      { t: 'Step 3　比大小選公式。', note: r.reg === 'non' ? 'v<sub>DS</sub> 還沒到夾止點 → 非飽和。' : '超過夾止點 → 飽和，i<sub>D</sub> 跟 v<sub>DS</sub> 無關。', eq: f2(r.vd) + (r.reg === 'non' ? ' &lt; ' : ' ≥ ') + f2(r.vs) + ' ⇒ ' + (r.reg === 'non' ? '非飽和區' : '飽和區') },
      r.reg === 'non' ? { t: 'Step 4　代非飽和公式。', note: '', eq: 'i<sub>D</sub> = 1.4[2(' + f2(r.vs) + ')(' + f2(r.vd) + ') − ' + f2(r.vd) + '²] = ' + f3(r.id) + ' mA' }
        : { t: 'Step 4　代飽和公式。', note: '', eq: 'i<sub>D</sub> = 1.4(' + f2(r.vs) + ')² = ' + f3(r.id) + ' mA' }],
    answer: (g, r) => r.reg === 'cut' ? '截止區，i<sub>D</sub> = 0' : (r.reg === 'non' ? '非飽和區' : '飽和區') + '，i<sub>D</sub> = ' + f3(r.id) + ' mA',
    draw: (ctx, w, h, g, r) => curve(ctx, w, h, r.K, r.VT, r.vg, r.vd, 2.5)
  });

  /* 04 K_n */
  E.liveExample('#ex-kn', {
    title: '例題 · 從尺寸算 K<sub>n</sub>（預設值＝Example 3.1）',
    ratio: 0.3, minH: 140, maxH: 200,
    givens: [
      { id: 'xk-w', label: 'W', min: 5, max: 60, step: 1, value: 20, fmt: v => v + ' μm' },
      { id: 'xk-l', label: 'L', min: 0.2, max: 2, step: 0.1, value: 0.8, fmt: v => v.toFixed(1) + ' μm' },
      { id: 'xk-t', label: 't<sub>ox</sub>', min: 50, max: 400, step: 10, value: 200, fmt: v => v + ' Å' }
    ],
    compute: g => { const W = g['xk-w'], L = g['xk-l'], t = g['xk-t'], eox = 3.9 * 8.85e-14, cox = eox / (t * 1e-8); return { W, L, t, cox, kn: W * 1e-4 * 650 * cox / (2 * L * 1e-4) * 1e3 }; },
    question: (g, r) => 'μ<sub>n</sub> = 650 cm²/V·s、ε<sub>ox</sub> = (3.9)(8.85 × 10<sup>−14</sup>) F/cm，W = <b>' + r.W + ' μm</b>、L = <b>' + r.L.toFixed(1) + ' μm</b>、t<sub>ox</sub> = <b>' + r.t + ' Å</b>。求 C<sub>ox</sub> 與 K<sub>n</sub>。',
    questionEn: (g, r) => 'With μ<sub>n</sub> = 650 cm²/V–s, ε<sub>ox</sub> = (3.9)(8.85 × 10<sup>−14</sup>) F/cm, W = ' + r.W + ' μm, L = ' + r.L.toFixed(1) + ' μm and t<sub>ox</sub> = ' + r.t + ' Å, find C<sub>ox</sub> and K<sub>n</sub>.',
    steps: (g, r) => [
      { t: 'Step 1　C<sub>ox</sub> = ε<sub>ox</sub>/t<sub>ox</sub>。', note: 't<sub>ox</sub> 換 cm：1 Å = 10<sup>−8</sup> cm。', eq: 'C<sub>ox</sub> = 3.4515 × 10<sup>−13</sup> / (' + r.t + ' × 10<sup>−8</sup>) = ' + (r.cox * 1e7).toFixed(3) + ' × 10<sup>−7</sup> F/cm²' },
      { t: 'Step 2　K<sub>n</sub> = Wμ<sub>n</sub>C<sub>ox</sub>/(2L)。', note: 'W、L 換 cm：1 μm = 10<sup>−4</sup> cm；W/L = ' + (r.W / r.L).toFixed(1) + '。', eq: 'K<sub>n</sub> = (' + r.W + ')(650)(' + (r.cox * 1e7).toFixed(3) + ' × 10<sup>−7</sup>)/(2 × ' + r.L.toFixed(1) + ') = ' + f3(r.kn) + ' mA/V²' }
    ],
    answer: (g, r) => 'C<sub>ox</sub> ≈ ' + (r.cox * 1e7).toFixed(3) + ' × 10<sup>−7</sup> F/cm²，K<sub>n</sub> ≈ ' + f2(r.kn) + ' mA/V²' + (r.W === 20 && Math.abs(r.L - 0.8) < 1e-9 && r.t === 200 ? '（＝Example 3.1 的 1.40）' : '')
  });

  /* 05 Example 3.1 */
  E.liveExample('#ex-31', {
    title: 'Example 3.1 · 飽和區電流（v<sub>GS</sub> 可以改）',
    ratio: 0.42, minH: 180, maxH: 260,
    givens: [{ id: 'x3-g', label: 'v<sub>GS</sub>', min: 0.4, max: 2, step: 0.05, value: 0.8, fmt: v => v.toFixed(2) + ' V' }],
    compute: g => { const vg = g['x3-g']; return { vg, id: 1.4 * (vg - 0.4) ** 2 }; },
    question: (g, r) => 'Example 3.1 的電晶體（K<sub>n</sub> = 1.40 mA/V²、V<sub>TN</sub> = 0.4 V）偏壓在飽和區，v<sub>GS</sub> = <b>' + f2(r.vg) + ' V</b>。i<sub>D</sub> = ？（原題 (a) 0.8 V、(b) 1.6 V）',
    questionEn: (g, r) => 'The transistor of Example 3.1 is biased in saturation with v<sub>GS</sub> = ' + f2(r.vg) + ' V. Find i<sub>D</sub>.',
    steps: (g, r) => [
      { t: 'Step 1　K<sub>n</sub>（前面算過）。', note: 'W = 20 μm、L = 0.8 μm、t<sub>ox</sub> = 200 Å。', eq: 'K<sub>n</sub> = 1.40 mA/V²' },
      { t: 'Step 2　飽和公式。', note: r.vg <= 0.4 ? 'v<sub>GS</sub> 沒超過 V<sub>TN</sub>，其實是截止。' : '只跟 v<sub>GS</sub> 有關。', eq: 'i<sub>D</sub> = 1.40(' + f2(r.vg) + ' − 0.4)² = ' + f3(r.id) + ' mA' },
      { t: 'Step 3　跟 (a) 比。', note: '(v<sub>GS</sub> − V<sub>TN</sub>) 是平方，不是線性。', eq: 'i<sub>D</sub> / 0.224 = ' + (r.id / 0.224).toFixed(2) + ' 倍' }
    ],
    answer: (g, r) => 'i<sub>D</sub> = ' + f3(r.id) + ' mA',
    draw: (ctx, w, h, g, r) => {
      const x0 = Math.max(46, w * 0.1), x1 = w - 40, y0 = 16, y1 = h - 26, X = v => x0 + (v - 0.4) / 1.6 * (x1 - x0), Y = i => y1 - i / 3.7 * (y1 - y0);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1 + 10, y1); ctx.stroke();
      labelCJK(ctx, x1 + 8, y1 - 6, 'v<sub>GS</sub>', C['ink-3'], 11, 'right'); labelCJK(ctx, x0 + 6, y0 + 2, 'i<sub>D</sub>（飽和區）', C['ink-3'], 11, 'left');
      ctx.strokeStyle = C.accent; ctx.lineWidth = 2.4; ctx.beginPath();
      for (let n = 0; n <= 60; n++) { const v = 0.4 + 1.6 * n / 60; n ? ctx.lineTo(X(v), Y(1.4 * (v - 0.4) ** 2)) : ctx.moveTo(X(v), Y(0)); }
      ctx.stroke();
      [[0.8, 0.224], [1.6, 2.016]].forEach(([v, i]) => { ctx.fillStyle = C['ink-3']; ctx.beginPath(); ctx.arc(X(v), Y(i), 4, 0, 6.283); ctx.fill(); });
      ctx.fillStyle = C.accent; ctx.beginPath(); ctx.arc(X(r.vg), Y(r.id), 6, 0, 6.283); ctx.fill();
    }
  });

  /* 07 PMOS */
  E.liveExample('#ex-pm', {
    title: '例題 · PMOS 判斷區域、算 i<sub>D</sub>（自編）',
    ratio: 0.42, minH: 180, maxH: 260,
    givens: [
      { id: 'xp-g', label: 'v<sub>SG</sub>', min: 0, max: 2.5, step: 0.05, value: 1.5, fmt: v => v.toFixed(2) + ' V' },
      { id: 'xp-d', label: 'v<sub>SD</sub>', min: 0, max: 2.5, step: 0.05, value: 2, fmt: v => v.toFixed(2) + ' V' },
      { id: 'xp-t', label: 'V<sub>TP</sub>', min: -1.2, max: -0.2, step: 0.05, value: -0.5, fmt: v => v.toFixed(2) + ' V' }
    ],
    compute: g => { const vg = g['xp-g'], vd = g['xp-d'], VTP = g['xp-t'], K = 1.0, vs = vg + VTP; const reg = vg <= -VTP ? 'cut' : vd < vs ? 'non' : 'sat'; return { vg, vd, VTP, K, vs, reg, id: reg === 'non' ? K * (2 * vs * vd - vd * vd) : reg === 'sat' ? K * vs * vs : 0 }; },
    question: (g, r) => 'E-PMOS：K<sub>p</sub> = 1.0 mA/V²、V<sub>TP</sub> = <b>' + f2(r.VTP) + ' V</b>，v<sub>SG</sub> = <b>' + f2(r.vg) + ' V</b>、v<sub>SD</sub> = <b>' + f2(r.vd) + ' V</b>。在哪一區？i<sub>D</sub> = ？',
    questionEn: (g, r) => 'An E-PMOS has K<sub>p</sub> = 1.0 mA/V² and V<sub>TP</sub> = ' + f2(r.VTP) + ' V, with v<sub>SG</sub> = ' + f2(r.vg) + ' V and v<sub>SD</sub> = ' + f2(r.vd) + ' V. Which region? Find i<sub>D</sub>.',
    steps: (g, r) => r.reg === 'cut' ? [{ t: 'Step 1　垂直條件。', note: '要 v<sub>SG</sub> &gt; |V<sub>TP</sub>|。', eq: f2(r.vg) + ' ≤ ' + f2(-r.VTP) + ' ⇒ 截止' }] : [
      { t: 'Step 1　垂直條件。', note: '要 v<sub>SG</sub> &gt; |V<sub>TP</sub>|（等於 v<sub>GS</sub> &lt; V<sub>TP</sub>）。', eq: f2(r.vg) + ' &gt; ' + f2(-r.VTP) + ' ✓' },
      { t: 'Step 2　夾止點。', note: 'NMOS 的 v<sub>GS</sub> − V<sub>TN</sub> → v<sub>SG</sub> + V<sub>TP</sub>。', eq: 'v<sub>SD(sat)</sub> = ' + f2(r.vg) + ' + (' + f2(r.VTP) + ') = ' + f2(r.vs) + ' V' },
      { t: 'Step 3　選公式。', note: '', eq: f2(r.vd) + (r.reg === 'non' ? ' &lt; ' : ' ≥ ') + f2(r.vs) + ' ⇒ ' + (r.reg === 'non' ? '非飽和' : '飽和') },
      { t: 'Step 4　代公式。', note: '電流方向 S → D（流出汲極為正）。', eq: r.reg === 'non' ? 'i<sub>D</sub> = 1.0[2(' + f2(r.vs) + ')(' + f2(r.vd) + ') − ' + f2(r.vd) + '²] = ' + f3(r.id) + ' mA' : 'i<sub>D</sub> = 1.0(' + f2(r.vs) + ')² = ' + f3(r.id) + ' mA' }],
    answer: (g, r) => r.reg === 'cut' ? '截止，i<sub>D</sub> = 0' : (r.reg === 'non' ? '非飽和區' : '飽和區') + '，i<sub>D</sub> = ' + f3(r.id) + ' mA',
    draw: (ctx, w, h, g, r) => curve(ctx, w, h, 1.0, -r.VTP, r.vg, r.vd, 2.5, 'v<sub>SD</sub>')
  });
})();

/* 小測驗 */
(function () {
  'use strict';
  if (!window.__c3) return;
  window.__c3.quiz('#quiz', [
    { zh: 'v<sub>DS</sub> 很小、v<sub>GS</sub> &gt; V<sub>TN</sub> 時，i<sub>D</sub> 和 v<sub>DS</sub> 的關係？', en: 'For small v<sub>DS</sub> and v<sub>GS</sub> &gt; V<sub>TN</sub>, how is i<sub>D</sub> related to v<sub>DS</sub>?',
      o: [['成正比（通道像電阻）', 'proportional (the channel acts like a resistor)'], ['跟 v<sub>DS</sub> 無關', 'independent of v<sub>DS</sub>'], ['成反比', 'inversely proportional'], ['等於 0', 'zero']], a: 0, e: '投影片 3-24（Fig 3.8）。' },
    { zh: '固定 v<sub>GS</sub>，v<sub>DS</sub> 加大時，通道哪一端先變薄？', en: 'With v<sub>GS</sub> fixed and v<sub>DS</sub> increasing, which end of the channel thins first?',
      o: [['汲極端', 'the drain end'], ['源極端', 'the source end'], ['正中間', 'the middle'], ['兩端一樣', 'both ends equally']], a: 0, e: '投影片 3-25：v<sub>GD</sub> = v<sub>GS</sub> − v<sub>DS</sub> 漸減。' },
    { zh: '夾止發生的條件是？', en: 'Pinch off occurs when?',
      o: [['v<sub>GD</sub> = V<sub>TN</sub>，即 v<sub>DS</sub> = v<sub>GS</sub> − V<sub>TN</sub>', 'v<sub>GD</sub> = V<sub>TN</sub>, i.e. v<sub>DS</sub> = v<sub>GS</sub> − V<sub>TN</sub>'], ['v<sub>GS</sub> = 0', 'v<sub>GS</sub> = 0'], ['v<sub>DS</sub> = V<sub>TN</sub>', 'v<sub>DS</sub> = V<sub>TN</sub>'], ['v<sub>DS</sub> = v<sub>GS</sub> + V<sub>TN</sub>', 'v<sub>DS</sub> = v<sub>GS</sub> + V<sub>TN</sub>']], a: 0, e: '投影片 3-27、3-28。' },
    { zh: '理想 MOSFET 在飽和區，v<sub>DS</sub> 再加大，i<sub>D</sub> 會？', en: 'In saturation, as v<sub>DS</sub> increases further, i<sub>D</sub>?',
      o: [['不變', 'stays constant'], ['變大', 'increases'], ['變小', 'decreases'], ['變成 0', 'drops to zero']], a: 0, e: '投影片 3-29：夾止點往 S 移，電子被電場掃進汲極。' },
    { zh: '飽和區的增量電阻 r<sub>o</sub> 是？', en: 'The incremental resistance r<sub>o</sub> in saturation is?',
      o: [['∞', '∞'], ['0', '0'], ['1/K<sub>n</sub>', '1/K<sub>n</sub>'], ['v<sub>DS</sub>/i<sub>D</sub>', 'v<sub>DS</sub>/i<sub>D</sub>']], a: 0, e: '投影片 3-32：i<sub>D</sub> 跟 v<sub>DS</sub> 無關。' },
    { zh: 'MOSFET 當類比放大器時操作在？', en: 'As an analog amplifier, a MOSFET operates in?',
      o: [['飽和區', 'the saturation region'], ['截止區', 'cutoff'], ['非飽和區', 'the nonsaturation region'], ['崩潰區', 'breakdown']], a: 0, e: '投影片 3-31 紅字。開關才在截止與非飽和之間切換。' },
    { zh: 'K<sub>n</sub> 等於？', en: 'K<sub>n</sub> equals?',
      o: [['Wμ<sub>n</sub>C<sub>ox</sub>/(2L)', 'Wμ<sub>n</sub>C<sub>ox</sub>/(2L)'], ['Lμ<sub>n</sub>C<sub>ox</sub>/(2W)', 'Lμ<sub>n</sub>C<sub>ox</sub>/(2W)'], ['μ<sub>n</sub>C<sub>ox</sub>', 'μ<sub>n</sub>C<sub>ox</sub>'], ['W/L', 'W/L']], a: 0, e: '投影片 3-32。' },
    { zh: 'IC 設計工程師能改變的是？', en: 'What can the IC designer change?',
      o: [['寬長比 W/L', 'the aspect ratio W/L'], ['μ<sub>n</sub>', 'μ<sub>n</sub>'], ['C<sub>ox</sub>', 'C<sub>ox</sub>'], ['k′<sub>n</sub>', 'k′<sub>n</sub>']], a: 0, e: '投影片 3-33：μ<sub>n</sub>C<sub>ox</sub> 由製程決定。' },
    { zh: 'Example 3.1 的 K<sub>n</sub> 是？', en: 'What is K<sub>n</sub> in Example 3.1?',
      o: [['1.40 mA/V<sup>2</sup>', '1.40 mA/V<sup>2</sup>'], ['0.224 mA/V<sup>2</sup>', '0.224 mA/V<sup>2</sup>'], ['2.02 mA/V<sup>2</sup>', '2.02 mA/V<sup>2</sup>'], ['650 mA/V<sup>2</sup>', '650 mA/V<sup>2</sup>']], a: 0, e: '投影片 3-34：0.224、2.02 是兩個電流。' },
    { zh: 'PMOS 的 v<sub>SD(sat)</sub> 是？', en: 'For a PMOS, v<sub>SD(sat)</sub> is?',
      o: [['v<sub>SG</sub> + V<sub>TP</sub>', 'v<sub>SG</sub> + V<sub>TP</sub>'], ['v<sub>SG</sub> − V<sub>TP</sub>', 'v<sub>SG</sub> − V<sub>TP</sub>'], ['v<sub>GS</sub> − V<sub>TN</sub>', 'v<sub>GS</sub> − V<sub>TN</sub>'], ['V<sub>TP</sub>', 'V<sub>TP</sub>']], a: 0, e: '投影片 3-39、Table 3.1：下標相反、V<sub>TN</sub> 用 −V<sub>TP</sub> 代入。' }
  ], pct => pct >= 90 ? 'CH3 PART 3 通了：夾止、三個區、K<sub>n</sub>、PMOS 都會。' : '答錯的回去玩 §02 的夾止模組和 §03 的三區模組。');
})();
