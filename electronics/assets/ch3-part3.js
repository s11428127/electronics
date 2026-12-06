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


/* 小測驗（只在 PART 3 頁；PART 4 頁也載這支是為了 kb-sym、kb-pm） */
(function () {
  'use strict';
  if (!/ch3-part3/.test(location.pathname)) return;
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
