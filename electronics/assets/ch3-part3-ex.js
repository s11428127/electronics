/* ============================================================
   電子學 CH3 PART 3 —— 例題與練習
   Example 3.1（講義 3-34 原題）＋ 自編仿題（只用講義給的公式，數值以程式驗算）
   用法：<div class="exbook" data-bank="__CH33EX" data-sec="ex31"></div>
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, fig = n => (K ? K.fig(n) : '');
  const st = (t, eq, why) => ({ t, eq, why });
  const items = [
    { id: 'c33-ex31', sec: 'ex31-wx', kind: 'ex', no: '3.1', tag: 'Example 3.1', title: 'Calculate the current in an n-channel MOSFET',
      q: 'N 通道增強型 MOSFET：V<sub>TN</sub> = 0.4 V、W = 20 μm、L = 0.8 μm、μ<sub>n</sub> = 650 cm<sup>2</sup>/V·s、t<sub>ox</sub> = 200 Å、ε<sub>ox</sub> = (3.9)(8.85 × 10<sup>−14</sup>) F/cm。偏壓在飽和區，求 (a) v<sub>GS</sub> = 0.8 V、(b) v<sub>GS</sub> = 1.6 V 時的電流。',
      en: 'Consider an n-channel enhancement-mode MOSFET with V<sub>TN</sub> = 0.4 V, W = 20 μm, L = 0.8 μm, μ<sub>n</sub> = 650 cm<sup>2</sup>/V–s, t<sub>ox</sub> = 200 Å, and ε<sub>ox</sub> = (3.9)(8.85 × 10<sup>−14</sup>) F/cm. Determine the current when the transistor is biased in the saturation region for (a) v<sub>GS</sub> = 0.8 V and (b) v<sub>GS</sub> = 1.6 V.',
      fig: fig('kn'), cap: 'K<sub>n</sub> = Wμ<sub>n</sub>C<sub>ox</sub>/(2L)，C<sub>ox</sub> = ε<sub>ox</sub>/t<sub>ox</sub>',
      steps: [
        st('單位換成 cm。', 'W = 20 × 10<sup>−4</sup> cm；L = 0.8 × 10<sup>−4</sup> cm；t<sub>ox</sub> = 200 × 10<sup>−8</sup> cm', 'μ<sub>n</sub> 和 ε<sub>ox</sub> 都是 cm 制，長度也要用 cm。'),
        st('算 K<sub>n</sub>。', 'K<sub>n</sub> = (20 × 10<sup>−4</sup>)(650)(3.9)(8.85 × 10<sup>−14</sup>) / [2(0.8 × 10<sup>−4</sup>)(200 × 10<sup>−8</sup>)] = 1.40 × 10<sup>−3</sup> A/V<sup>2</sup>', '單位 F/(V·s) = A/V<sup>2</sup>，也就是 1.40 mA/V<sup>2</sup>。'),
        st('(a) v<sub>GS</sub> = 0.8 V，飽和區公式。', 'i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup> = (1.40)(0.8 − 0.4)<sup>2</sup> = 0.224 mA', '題目說偏壓在飽和區，直接用飽和公式。'),
        st('(b) v<sub>GS</sub> = 1.6 V。', 'i<sub>D</sub> = (1.40)(1.6 − 0.4)<sup>2</sup> = 2.02 mA', 'v<sub>GS</sub> 變兩倍，(v<sub>GS</sub> − V<sub>TN</sub>) 從 0.4 變 1.2（三倍），電流變 9 倍。')
      ],
      ans: 'K<sub>n</sub> = 1.40 mA/V<sup>2</sup>；(a) 0.224 mA；(b) 2.02 mA',
      note: 'Comment（講義）：提高 K<sub>n</sub> 可以提高電流能力；製程固定時靠改變 W 來調 K<sub>n</sub>。' },

    { id: 'c33-w40', sec: 'ex31', kind: 'pp', no: '', tag: '自編仿題', title: 'W 加寬一倍',
      q: '同 Example 3.1，但把通道寬度改成 W = 40 μm（其他不變）。(a) K<sub>n</sub> = ？(b) 飽和區、v<sub>GS</sub> = 1.2 V 時 i<sub>D</sub> = ？',
      en: 'Repeat Example 3.1 with W = 40 μm. Find (a) K<sub>n</sub> and (b) i<sub>D</sub> in saturation at v<sub>GS</sub> = 1.2 V.',
      fig: fig('kn'), hint: 'K<sub>n</sub> ∝ W/L（講義 3-33：i<sub>D</sub> ∝ K<sub>n</sub> ∝ W/L）。',
      steps: [
        st('W 變兩倍。', 'K<sub>n</sub> = 2 × 1.40 ≈ 2.80 mA/V<sup>2</sup>', 'K<sub>n</sub> = Wμ<sub>n</sub>C<sub>ox</sub>/(2L)，其他都沒變。'),
        st('飽和區電流。', 'i<sub>D</sub> = 2.80(1.2 − 0.4)<sup>2</sup> = 2.80 × 0.64 ≈ 1.79 mA')
      ],
      ans: '(a) ≈ 2.80 mA/V<sup>2</sup>（精確 2.804）(b) ≈ 1.79 mA', note: '自編仿題，數字照 Example 3.1 改。' },

    { id: 'c33-tox', sec: 'ex31', kind: 'pp', no: '', tag: '自編仿題', title: '氧化層變薄',
      q: '同 Example 3.1，但 t<sub>ox</sub> 改成 100 Å。C<sub>ox</sub> 和 K<sub>n</sub> 變成原本的幾倍？K<sub>n</sub> = ？',
      en: 'Repeat Example 3.1 with t<sub>ox</sub> = 100 Å. By what factor do C<sub>ox</sub> and K<sub>n</sub> change?',
      fig: fig('cap0'), hint: 'C<sub>ox</sub> = ε<sub>ox</sub>/t<sub>ox</sub>。',
      steps: [
        st('C<sub>ox</sub> 跟 t<sub>ox</sub> 成反比。', 't<sub>ox</sub> 減半 ⇒ C<sub>ox</sub> × 2', '原本 C<sub>ox</sub> = (3.9)(8.85 × 10<sup>−14</sup>)/(200 × 10<sup>−8</sup>) ≈ 1.73 × 10<sup>−7</sup> F/cm<sup>2</sup>。'),
        st('K<sub>n</sub> 跟 C<sub>ox</sub> 成正比。', 'K<sub>n</sub> ≈ 2 × 1.40 = 2.80 mA/V<sup>2</sup>')
      ],
      ans: '都變 2 倍，K<sub>n</sub> ≈ 2.80 mA/V<sup>2</sup>', note: '自編仿題。' },

    { id: 'c33-r9', sec: 'ex31', kind: 'pp', no: '', tag: '自編仿題', title: 'v<sub>GS</sub> 變兩倍，電流變幾倍？',
      q: 'Example 3.1 中 v<sub>GS</sub> 從 0.8 V 變成 1.6 V（兩倍），飽和區電流變成幾倍？為什麼不是兩倍？',
      en: 'In Example 3.1, v<sub>GS</sub> doubles from 0.8 V to 1.6 V. By what factor does the saturation current change?',
      fig: fig('vccs'),
      steps: [
        st('看平方裡面。', '(1.6 − 0.4) / (0.8 − 0.4) = 1.2 / 0.4 = 3', '公式是 (v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>，不是 v<sub>GS</sub><sup>2</sup>。'),
        st('平方。', '3<sup>2</sup> = 9 倍（2.016 / 0.224 = 9）')
      ],
      ans: '9 倍', note: '自編仿題（講義 3-34 NOTE：i<sub>D</sub> ∝ (v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>）。' },

    { id: 'c33-reg', sec: 'ex31', kind: 'pp', no: '', tag: '自編仿題', title: '先判斷區，再選公式',
      q: 'NMOS：K<sub>n</sub> = 1.4 mA/V<sup>2</sup>、V<sub>TN</sub> = 0.4 V、v<sub>GS</sub> = 1.2 V。求 (a) v<sub>DS(sat)</sub>；(b) v<sub>DS</sub> = 0.5 V 時的 i<sub>D</sub>；(c) v<sub>DS</sub> = 1.5 V 時的 i<sub>D</sub>。',
      en: 'An NMOS has K<sub>n</sub> = 1.4 mA/V<sup>2</sup>, V<sub>TN</sub> = 0.4 V and v<sub>GS</sub> = 1.2 V. Find (a) v<sub>DS(sat)</sub>, (b) i<sub>D</sub> at v<sub>DS</sub> = 0.5 V, (c) i<sub>D</sub> at v<sub>DS</sub> = 1.5 V.',
      fig: fig('ivN'), hint: '先比 v<sub>DS</sub> 和 v<sub>DS(sat)</sub>。',
      steps: [
        st('(a) 夾止點。', 'v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub> = 1.2 − 0.4 = 0.8 V'),
        st('(b) 0.5 &lt; 0.8 → 非飽和區。', 'i<sub>D</sub> = 1.4[2(0.8)(0.5) − 0.5<sup>2</sup>] = 1.4(0.8 − 0.25) = 0.77 mA'),
        st('(c) 1.5 ≥ 0.8 → 飽和區。', 'i<sub>D</sub> = 1.4(0.8)<sup>2</sup> = 0.896 mA', '飽和區跟 v<sub>DS</sub> 無關，1.5 V 不用代進去。')
      ],
      ans: '(a) 0.8 V (b) 0.77 mA（非飽和）(c) 0.896 mA（飽和）', note: '自編仿題（K<sub>n</sub>、V<sub>TN</sub> 取 Example 3.1）。' },

    { id: 'c33-pon', sec: 'pmos', kind: 'pp', no: '', tag: '自編仿題', title: 'PMOS 導通了嗎？',
      q: 'E-PMOS：V<sub>TP</sub> = −0.5 V，源極接 +2 V。判斷下面兩種情況是否導通：(a) 閘極 1.7 V、汲極 0 V；(b) 閘極 1.0 V、汲極 0 V。',
      en: 'An E-PMOS has V<sub>TP</sub> = −0.5 V and its source at +2 V. Is it on when (a) V<sub>G</sub> = 1.7 V, V<sub>D</sub> = 0 V; (b) V<sub>G</sub> = 1.0 V, V<sub>D</sub> = 0 V?',
      fig: fig('biasP'), hint: '垂直：v<sub>GS</sub> &lt; V<sub>TP</sub> &lt; 0；水平：v<sub>DS</sub> &lt; 0。',
      steps: [
        st('(a) 垂直條件。', 'v<sub>GS</sub> = 1.7 − 2 = −0.3 V，−0.3 &lt; −0.5？不成立 ⇒ 沒有通道，截止', '也可以說 v<sub>SG</sub> = 0.3 V 沒超過 |V<sub>TP</sub>| = 0.5 V。'),
        st('(b) 垂直條件。', 'v<sub>GS</sub> = 1.0 − 2 = −1.0 V &lt; −0.5 V ✓'),
        st('(b) 水平條件。', 'v<sub>DS</sub> = 0 − 2 = −2 V &lt; 0 ✓ ⇒ 導通，電流 S → D')
      ],
      ans: '(a) 截止 (b) 導通（電流 S → D）', note: '自編仿題。' },

    { id: 'c33-psat', sec: 'table', kind: 'pp', no: '', tag: '自編仿題', title: 'PMOS 飽和區',
      q: 'E-PMOS：K<sub>p</sub> = 1.0 mA/V<sup>2</sup>、V<sub>TP</sub> = −0.5 V、v<sub>SG</sub> = 1.5 V、v<sub>SD</sub> = 2 V。在哪一區？i<sub>D</sub> = ？',
      en: 'An E-PMOS has K<sub>p</sub> = 1.0 mA/V<sup>2</sup>, V<sub>TP</sub> = −0.5 V, v<sub>SG</sub> = 1.5 V, v<sub>SD</sub> = 2 V. Which region? Find i<sub>D</sub>.',
      fig: fig('pmos'), hint: 'v<sub>SD(sat)</sub> = v<sub>SG</sub> + V<sub>TP</sub>。',
      steps: [
        st('垂直條件。', 'v<sub>SG</sub> = 1.5 &gt; |V<sub>TP</sub>| = 0.5 ✓'),
        st('分區。', 'v<sub>SD(sat)</sub> = 1.5 + (−0.5) = 1.0 V；v<sub>SD</sub> = 2 ≥ 1.0 ⇒ 飽和區', 'NMOS 的 v<sub>GS</sub> − V<sub>TN</sub> 換成 v<sub>SG</sub> + V<sub>TP</sub>。'),
        st('飽和公式。', 'i<sub>D</sub> = K<sub>p</sub>(v<sub>SG</sub> + V<sub>TP</sub>)<sup>2</sup> = 1.0(1.0)<sup>2</sup> = 1.0 mA（流出汲極）')
      ],
      ans: '飽和區，i<sub>D</sub> = 1.0 mA', note: '自編仿題。' },

    { id: 'c33-pnon', sec: 'table', kind: 'pp', no: '', tag: '自編仿題', title: 'PMOS 非飽和區',
      q: '同上一題的 PMOS（K<sub>p</sub> = 1.0 mA/V<sup>2</sup>、V<sub>TP</sub> = −0.5 V、v<sub>SG</sub> = 1.5 V），改成 v<sub>SD</sub> = 0.4 V。i<sub>D</sub> = ？',
      en: 'Same PMOS, but v<sub>SD</sub> = 0.4 V. Find i<sub>D</sub>.',
      fig: fig('pmos'),
      steps: [
        st('分區。', 'v<sub>SD</sub> = 0.4 &lt; v<sub>SD(sat)</sub> = 1.0 ⇒ 非飽和區'),
        st('非飽和公式。', 'i<sub>D</sub> = K<sub>p</sub>[2(v<sub>SG</sub> + V<sub>TP</sub>)v<sub>SD</sub> − v<sub>SD</sub><sup>2</sup>] = 1.0[2(1.0)(0.4) − 0.16] = 0.64 mA')
      ],
      ans: '非飽和區，i<sub>D</sub> = 0.64 mA', note: '自編仿題。' }
  ];
  window.__CH33EX = { book: 'Neamen', items };
})();
