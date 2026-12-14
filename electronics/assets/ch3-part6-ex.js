/* ============================================================
   電子學 CH3 PART 6、7 計算練習（自編，使用者 12/14：「Part 6 的計算題幫我出一些題目我要練習」）
   window.__CH36EX；sec 跟 ch3-part6.html 一樣（rsdc、d35、ll、qmove、d44）
   全部照講義例題（3-98、Design 3.5、Example 3.3 負載線、Design 4.4）改數字，只用講義公式；數字 python 驗算過
   需要：ch3-kit.js、ch3-figs3.js（K.F3.cs、K.F3.ll）、exbook.js
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3; if (!K || !K.F3) return;
  const { cs, ll, qdot, t } = K.F3, L = K.L;
  const def = (n, h, fn) => { K.F[n] = fn; K.H[n] = h; };
  const fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
  const sq = x => '<span class="rt">√<span class="sq">' + x + '</span></span>';
  const kf = n => '<figure class="xb-fig">' + K.fig(n) + '</figure>';
  const st = (t, eq, why) => ({ t, eq, why: why || '' });
  const W = s => '<div class="hw-warn">⚠ <b>注意：</b>' + s + '</div>';
  const M = o => Object.assign({ kind: 'pp', no: '', tag: '🧮 計算練習（自編）' }, o);
  const side = (arr) => arr.map((s, k) => t(560, 200 + k * 20, s, { cls: k < arr.length - 1 ? 'ta' : 'tm', fs: 12.5 })).join('');

  /* ── 題目圖（只有電路和已知，不露答案） ── */
  def('p6rs1', 300, () => cs({ rs: true, div: true, nums: { VDD: '12 V', R1: '40 kΩ', R2: '20 kΩ', RD: '3 kΩ', RS: '2 kΩ' } }) + side(['V<sub>TN</sub> = 1 V', 'K<sub>n</sub> = 0.5 mA/V<sup>2</sup>', 'I<sub>G</sub> = 0']));
  def('p6rs2', 300, () => cs({ rs: true, div: true, nums: { VDD: '9 V', R1: '60 kΩ', R2: '30 kΩ', RD: '2 kΩ', RS: '1 kΩ' } }) + side(['V<sub>TN</sub> = 1 V', 'K<sub>n</sub> = 1 mA/V<sup>2</sup>', 'I<sub>G</sub> = 0']));
  def('p6rs3', 300, () => cs({ rs: true, div: true, nums: { VDD: '10 V', R1: '50 kΩ', R2: '50 kΩ', RD: '3 kΩ', RS: '1 kΩ' } }) + side(['V<sub>TN</sub> = 1 V', 'K<sub>n</sub> = 1 mA/V<sup>2</sup>', 'I<sub>G</sub> = 0']));
  const splitFig = (a) => cs({ split: true }) + a.map((s, k) => t(110, 120 + k * 22, s, { cls: k < 2 ? 'ta' : 'tm', fs: k < 2 ? 13 : 12 })).join('');
  def('p6d1', 300, () => splitFig(['I<sub>DQ</sub> = 0.4 mA', 'V<sub>DSQ</sub> = 3 V', 'V<sub>TN</sub> = 1 V', 'k′<sub>n</sub> = 100 μA/V<sup>2</sup>', 'W/L = 8']));
  def('p6d2', 300, () => splitFig(['I<sub>DQ</sub> = 1 mA', 'V<sub>DSQ</sub> = 4 V', 'V<sub>TN</sub> = 0.8 V', 'k′<sub>n</sub> = 100 μA/V<sup>2</sup>', 'W/L = 10']));
  def('p6ll', 290, () => cs({ gateLab: 'V<sub>GS</sub>', nums: { VDD: '6 V', RD: '10 kΩ' } }) + side(['V<sub>TN</sub> = 1 V', 'K<sub>n</sub> = 0.2 mA/V<sup>2</sup>', 'S 接地（沒有 R<sub>S</sub>）']));
  const d44Fig = (vdd, rows) => {
    let s = cs({ div: true, nums: { VDD: vdd } });
    s += L(230, 154, 190, 154) + L(190, 142, 190, 166, 'ln', 'stroke-width:2.4') + L(182, 142, 182, 166, 'ln', 'stroke-width:2.4') + t(186, 134, 'C<sub>C</sub>', { fs: 12 }) + L(182, 154, 110, 154);
    s += '<circle class="card" style="stroke:var(--s-ink);stroke-width:1.6" cx="110" cy="184" r="16"/>' + t(110, 189, '~', { fs: 16 }) + L(110, 170, 110, 154) + L(110, 200, 110, 250) + L(110, 250, 230, 250) + t(86, 188, 'v<sub>i</sub>', { cls: 'ta', a: 'end' });
    return s + side(rows) + t(320, 290, 'Q 點要在飽和區正中間', { cls: 'tm', fs: 12.5 });
  };
  def('p6q1', 300, () => d44Fig('10 V', ['I<sub>DQ</sub> = 1 mA', 'R<sub>1</sub>‖R<sub>2</sub> = 200 kΩ', 'V<sub>TN</sub> = 1 V、k′<sub>n</sub> = 80 μA/V<sup>2</sup>、W/L = 12.5']));
  def('p6q2', 300, () => d44Fig('15 V', ['I<sub>DQ</sub> = 0.5 mA', 'R<sub>1</sub>‖R<sub>2</sub> = 50 kΩ', 'V<sub>TN</sub> = 1.5 V、k′<sub>n</sub> = 50 μA/V<sup>2</sup>、W/L = 5']));

  /* ── 詳解圖：負載線＋Q 點 ── */
  const llFig = (o) => () => {
    const G = ll(o), { X, Y } = G; let s = G.s;
    s += t(X(0) - 8, Y(o.VDD / o.RD) + 4, o.yTop, { cls: 'ta', a: 'end', fs: 12 }) + t(X(o.VDD), Y(0) + 20, o.xEnd, { cls: 'ta', fs: 12 });
    (o.pts || []).forEach(p => { s += qdot(X(p[0]), Y(p[1]), p[3]) + t(X(p[0]) + 10, Y(p[1]) - 10, p[2], { cls: p[3] === 'ink' ? 't' : 'ta', a: 'start', fs: 12.5 }); });
    if (o.arrow) s += K.A(X(o.arrow[0]), Y(o.arrow[1]), X(o.arrow[2]), Y(o.arrow[3]), 'lna') + t(X(o.arrowAt[0]), Y(o.arrowAt[1]), o.arrowLab, { cls: 'ta', a: 'end', fs: 12.5 });
    (o.curveLab || []).forEach(c => { s += t(X(o.VDD * 1.02), Y(o.Kn * (c[0] - o.VT) ** 2) - 6, c[1], { cls: 'tm', a: 'end', fs: 11.5 }); });
    return s;
  };
  def('p6llA', 280, llFig({ Kn: 0.2, VT: 1, VDD: 6, RD: 10, imax: 0.9, vgs: [2, 2.5, 3], hiV: 2, yTop: '0.6 mA', xEnd: '6 V',
    pts: [[4, 0.2, 'Q (4 V, 0.2 mA)'], [1.5, 0.45, '轉態點 (1.5 V, 0.45 mA)', 'ink'], [0.814, 0.519, 'V<sub>GS</sub> = 3 V：(0.81 V, 0.52 mA)']],
    curveLab: [[2, 'V<sub>GS</sub> = 2 V'], [2.5, '2.5 V'], [3, '3 V']] }));
  def('p6llM', 280, llFig({ Kn: 0.2, VT: 1, VDD: 6, RD: 10, imax: 0.7, vgs: [1.8, 2.2], hiV: 2.2, yTop: '0.6 mA', xEnd: '6 V',
    pts: [[4.72, 0.128, 'V<sub>GS</sub> = 1.8 V：(4.72 V, 0.128 mA)', 'ink'], [3.12, 0.288, 'V<sub>GS</sub> = 2.2 V：(3.12 V, 0.288 mA)']], arrow: [4.45, 0.155, 3.35, 0.265], arrowAt: [3.75, 0.165], arrowLab: 'V<sub>GS</sub>↑：往左上' }));
  def('p6q1ll', 280, llFig({ Kn: 0.5, VT: 1, VDD: 10, RD: 4, imax: 2.9, vgs: [2.414, 3], hiV: 2.414, yTop: '2.5 mA', xEnd: '10 V',
    pts: [[6, 1, 'Q (6 V, 1 mA)'], [2, 2, '轉態點 (2 V, 2 mA)', 'ink']] }));

  const VGS = 'V<sub>GS</sub>', VTN = 'V<sub>TN</sub>', ID = 'I<sub>D</sub>', VDS = 'V<sub>DS</sub>';
  const items = [
    /* ══════ 02 rsdc：有 R_S 的直流分析（照 3-98 例題） ══════ */
    M({ id: 'c36x-rs1', sec: 'rsdc', title: '有 R<sub>S</sub> 的共源極電路（換數字）',
      en: 'For the circuit shown, V<sub>DD</sub> = 12 V, R<sub>1</sub> = 40 kΩ, R<sub>2</sub> = 20 kΩ, R<sub>D</sub> = 3 kΩ, R<sub>S</sub> = 2 kΩ. The transistor parameters are V<sub>TN</sub> = 1 V and K<sub>n</sub> = 0.5 mA/V<sup>2</sup>. Find (1) V<sub>GSQ</sub> (2) I<sub>DQ</sub> (3) V<sub>DSQ</sub> (4) Check whether the transistor is in the saturation region.',
      q: 'V<sub>DD</sub> = 12 V、R<sub>1</sub> = 40 kΩ、R<sub>2</sub> = 20 kΩ、R<sub>D</sub> = 3 kΩ、R<sub>S</sub> = 2 kΩ，V<sub>TN</sub> = 1 V、K<sub>n</sub> = 0.5 mA/V<sup>2</sup>。求 (1) V<sub>GSQ</sub> (2) I<sub>DQ</sub> (3) V<sub>DSQ</sub> (4) 是否在飽和區。',
      fig: K.fig('p6rs1'), hint: '跟 3-98 一樣四步：分壓 → 二次式 → I<sub>D</sub> → 輸出迴路＋檢查。',
      steps: [st('分壓求 V<sub>G</sub>。', 'V<sub>G</sub> = ' + fr('20', '40 + 20') + '(12) = <b>4 V</b>', 'I<sub>G</sub> = 0，R<sub>1</sub>、R<sub>2</sub> 單純分壓。'),
        st('假設飽和，寫輸入迴路。', fr('V<sub>G</sub> − ' + VGS, 'R<sub>S</sub>') + ' = K<sub>n</sub>(' + VGS + ' − ' + VTN + ')<sup>2</sup> ⇒ ' + fr('4 − ' + VGS, '2') + ' = 0.5(' + VGS + ' − 1)<sup>2</sup>', '同一個 I<sub>D</sub>，從電阻看和從電晶體看要相等。'),
        st('整理成二次式。', '4 − ' + VGS + ' = (' + VGS + ' − 1)<sup>2</sup> ⇒ ' + VGS + '<sup>2</sup> − ' + VGS + ' − 3 = 0', '兩邊乘 R<sub>S</sub> = 2 k：0.5 × 2 = 1。'),
        st('公式解，取合理的根。', VGS + ' = ' + fr('1 ± ' + sq('1 + 12'), '2') + ' ⇒ <b>' + VGS + ' = 2.30 V</b>（另一根 −1.30 V 不合）', W('取 ' + VGS + ' &gt; ' + VTN + ' 的根；−1.30 V 比 V<sub>TN</sub> 小是截止，跟「飽和」假設矛盾。')),
        st('求 I<sub>D</sub>。', 'I<sub>DQ</sub> = ' + fr('4 − 2.30', '2') + ' ≈ <b>0.849 mA</b>', '用 (V<sub>G</sub> − V<sub>GS</sub>)/R<sub>S</sub> 或 K<sub>n</sub>(V<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup> 都可以，結果一樣。'),
        st('輸出迴路求 V<sub>DS</sub>。', 'V<sub>DSQ</sub> = 12 − 0.849(3 + 2) ≈ <b>7.76 V</b>', W('I<sub>D</sub> 同時流過 R<sub>D</sub> <b>和</b> R<sub>S</sub>，不要只乘 R<sub>D</sub>。')),
        st('檢查飽和。', 'V<sub>DS(sat)</sub> = 2.30 − 1 = 1.30 V；7.76 &gt; 1.30 ✓', VDS + ' &gt; ' + VGS + ' − ' + VTN + '，假設成立。')],
      ans: 'V<sub>GSQ</sub> ≈ 2.30 V、I<sub>DQ</sub> ≈ 0.849 mA、V<sub>DSQ</sub> ≈ 7.76 V，在飽和區' }),

    M({ id: 'c36x-rs2', sec: 'rsdc', title: '有 R<sub>S</sub>：二次式剛好整數根',
      en: 'For the same circuit configuration, V<sub>DD</sub> = 9 V, R<sub>1</sub> = 60 kΩ, R<sub>2</sub> = 30 kΩ, R<sub>D</sub> = 2 kΩ, R<sub>S</sub> = 1 kΩ, V<sub>TN</sub> = 1 V, K<sub>n</sub> = 1 mA/V<sup>2</sup>. Find V<sub>GSQ</sub>, I<sub>DQ</sub>, V<sub>DSQ</sub>, and determine the region of operation.',
      q: '同樣的電路：V<sub>DD</sub> = 9 V、R<sub>1</sub> = 60 kΩ、R<sub>2</sub> = 30 kΩ、R<sub>D</sub> = 2 kΩ、R<sub>S</sub> = 1 kΩ，V<sub>TN</sub> = 1 V、K<sub>n</sub> = 1 mA/V<sup>2</sup>。求 V<sub>GSQ</sub>、I<sub>DQ</sub>、V<sub>DSQ</sub>，並判斷工作區。',
      fig: K.fig('p6rs2'), hint: 'K<sub>n</sub>R<sub>S</sub> = 1，二次式會很好解。',
      steps: [st('分壓。', 'V<sub>G</sub> = ' + fr('30', '90') + '(9) = <b>3 V</b>'),
        st('假設飽和，輸入迴路。', fr('3 − ' + VGS, '1') + ' = 1(' + VGS + ' − 1)<sup>2</sup> ⇒ ' + VGS + '<sup>2</sup> − ' + VGS + ' − 2 = 0', '展開 (V<sub>GS</sub> − 1)<sup>2</sup> = V<sub>GS</sub><sup>2</sup> − 2V<sub>GS</sub> + 1，再把 3 − V<sub>GS</sub> 移過來。'),
        st('因式分解。', '(' + VGS + ' − 2)(' + VGS + ' + 1) = 0 ⇒ <b>' + VGS + ' = 2 V</b>（−1 V 不合）', '−1 V &lt; V<sub>TN</sub> 是截止，不合。'),
        st('I<sub>D</sub> 和 V<sub>DS</sub>。', 'I<sub>DQ</sub> = ' + fr('3 − 2', '1') + ' = <b>1 mA</b>；V<sub>DSQ</sub> = 9 − 1(2 + 1) = <b>6 V</b>'),
        st('檢查。', 'V<sub>DS(sat)</sub> = 2 − 1 = 1 V；6 &gt; 1 ✓ 飽和區', '放大器要偏在飽和區（3-102 Remark ②），這組可以用。')],
      ans: 'V<sub>GSQ</sub> = 2 V、I<sub>DQ</sub> = 1 mA、V<sub>DSQ</sub> = 6 V，飽和區' }),

    M({ id: 'c36x-rs3', sec: 'rsdc', title: '有 R<sub>S</sub>：檢查不過怎麼辦？',
      en: 'V<sub>DD</sub> = 10 V, R<sub>1</sub> = R<sub>2</sub> = 50 kΩ, R<sub>D</sub> = 3 kΩ, R<sub>S</sub> = 1 kΩ, V<sub>TN</sub> = 1 V, K<sub>n</sub> = 1 mA/V<sup>2</sup>. Assume saturation and find V<sub>GS</sub>, I<sub>D</sub>, V<sub>DS</sub>. Is the assumption correct? If not, what should be done next?',
      q: 'V<sub>DD</sub> = 10 V、R<sub>1</sub> = R<sub>2</sub> = 50 kΩ、R<sub>D</sub> = 3 kΩ、R<sub>S</sub> = 1 kΩ，V<sub>TN</sub> = 1 V、K<sub>n</sub> = 1 mA/V<sup>2</sup>。先假設飽和求 V<sub>GS</sub>、I<sub>D</sub>、V<sub>DS</sub>。假設對嗎？不對的話下一步要怎麼做？',
      fig: K.fig('p6rs3'), hint: '算到最後一步一定要檢查 V<sub>DS</sub> &gt; V<sub>GS</sub> − V<sub>TN</sub>。',
      steps: [st('分壓。', 'V<sub>G</sub> = ' + fr('50', '100') + '(10) = <b>5 V</b>'),
        st('假設飽和，二次式。', '5 − ' + VGS + ' = (' + VGS + ' − 1)<sup>2</sup> ⇒ ' + VGS + '<sup>2</sup> − ' + VGS + ' − 4 = 0', 'K<sub>n</sub>R<sub>S</sub> = 1。'),
        st('取合理的根。', VGS + ' = ' + fr('1 + ' + sq('17'), '2') + ' ≈ <b>2.56 V</b>（另一根 −1.56 V 不合）'),
        st('I<sub>D</sub>、V<sub>DS</sub>。', 'I<sub>D</sub> = 5 − 2.56 ≈ 2.44 mA；V<sub>DS</sub> = 10 − 2.44(3 + 1) ≈ <b>0.25 V</b>'),
        st('檢查飽和：不成立。', 'V<sub>DS(sat)</sub> = 2.56 − 1 = 1.56 V；0.25 &lt; 1.56 ✗', W('檢查不過，<b>上面的 I<sub>D</sub>、V<sub>DS</sub> 全部作廢</b>，不能當答案寫。')),
        st('下一步。', '改用非飽和公式 I<sub>D</sub> = K<sub>n</sub>[2(' + VGS + ' − ' + VTN + ')' + VDS + ' − ' + VDS + '<sup>2</sup>] 重算', '講義 3-102 Remark ①：不成立就以三極管區（非飽和）重算 I<sub>D</sub>。R<sub>D</sub> 太大，電晶體被壓進非飽和區，不適合當放大器。')],
      ans: '假設飽和得 V<sub>GS</sub> ≈ 2.56 V、I<sub>D</sub> ≈ 2.44 mA、V<sub>DS</sub> ≈ 0.25 V，但 0.25 &lt; 1.56 → 不在飽和區，要改用非飽和公式重算' }),

    /* ══════ 03 d35：反求 R_S、R_D（照 Design Example 3.5） ══════ */
    M({ id: 'c36x-d1', sec: 'd35', title: '±5 V 電源，反求 R<sub>S</sub>、R<sub>D</sub>（換數字）',
      en: 'Design the circuit of Fig. 3.27 (V<sup>+</sup> = +5 V, V<sup>−</sup> = −5 V, R<sub>G</sub> = 50 kΩ to ground) such that I<sub>DQ</sub> = 0.4 mA and V<sub>DSQ</sub> = 3 V. The transistor has V<sub>TN</sub> = 1 V, k′<sub>n</sub> = 100 μA/V<sup>2</sup>, W/L = 8. Find R<sub>S</sub> and R<sub>D</sub>.',
      q: '用 Fig 3.27 的電路（V<sup>+</sup> = +5 V、V<sup>−</sup> = −5 V、閘極經 R<sub>G</sub> = 50 kΩ 接地），設計使 I<sub>DQ</sub> = 0.4 mA、V<sub>DSQ</sub> = 3 V。電晶體 V<sub>TN</sub> = 1 V、k′<sub>n</sub> = 100 μA/V<sup>2</sup>、W/L = 8。求 R<sub>S</sub>、R<sub>D</sub>。',
      fig: K.fig('p6d1'), hint: '三步：I<sub>D</sub> → V<sub>GS</sub>；V<sub>S</sub> → R<sub>S</sub>；V<sub>D</sub> → R<sub>D</sub>。',
      steps: [st('導電參數。', 'K<sub>n</sub> = ' + fr('0.1', '2') + '(8) = <b>0.4 mA/V<sup>2</sup></b>', 'k′<sub>n</sub> 要先換成 mA/V<sup>2</sup>：100 μA = 0.1 mA。'),
        st('假設飽和，由 I<sub>D</sub> 求 V<sub>GS</sub>。', VGS + ' = ' + sq(fr('0.4', '0.4')) + ' + 1 = <b>2 V</b>', 'I<sub>DQ</sub> = K<sub>n</sub>(V<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup> 反解。'),
        st('V<sub>S</sub> → R<sub>S</sub>。', 'V<sub>S</sub> = −2 V；R<sub>S</sub> = ' + fr('−2 − (−5)', '0.4') + ' = <b>7.5 kΩ</b>', W('閘極電流 0 → V<sub>G</sub> = 0 → V<sub>S</sub> = −V<sub>GS</sub>。R<sub>S</sub> 下端接 <b>V<sup>−</sup> = −5 V</b>，不是地。')),
        st('V<sub>D</sub> → R<sub>D</sub>。', 'V<sub>D</sub> = −2 + 3 = 1 V；R<sub>D</sub> = ' + fr('5 − 1', '0.4') + ' = <b>10 kΩ</b>', 'V<sub>D</sub> = V<sub>S</sub> + V<sub>DS</sub>；R<sub>D</sub> 上端接 V<sup>+</sup>。'),
        st('檢查飽和。', 'V<sub>DS(sat)</sub> = 2 − 1 = 1 V；3 &gt; 1 ✓')],
      ans: 'R<sub>S</sub> = 7.5 kΩ、R<sub>D</sub> = 10 kΩ' }),

    M({ id: 'c36x-d2', sec: 'd35', title: '±5 V 電源，反求 R<sub>S</sub>、R<sub>D</sub>（根號版）',
      en: 'Repeat the design of Fig. 3.27 (±5 V, R<sub>G</sub> to ground) for I<sub>DQ</sub> = 1 mA and V<sub>DSQ</sub> = 4 V, with V<sub>TN</sub> = 0.8 V, k′<sub>n</sub> = 100 μA/V<sup>2</sup>, W/L = 10. Find V<sub>GS</sub>, R<sub>S</sub>, R<sub>D</sub>, and verify saturation.',
      q: '同 Fig 3.27（±5 V、R<sub>G</sub> 接地），改成 I<sub>DQ</sub> = 1 mA、V<sub>DSQ</sub> = 4 V，V<sub>TN</sub> = 0.8 V、k′<sub>n</sub> = 100 μA/V<sup>2</sup>、W/L = 10。求 V<sub>GS</sub>、R<sub>S</sub>、R<sub>D</sub>，並檢查飽和。',
      fig: K.fig('p6d2'),
      steps: [st('導電參數。', 'K<sub>n</sub> = ' + fr('0.1', '2') + '(10) = <b>0.5 mA/V<sup>2</sup></b>'),
        st('由 I<sub>D</sub> 求 V<sub>GS</sub>。', VGS + ' = ' + sq(fr('1', '0.5')) + ' + 0.8 = ' + sq('2') + ' + 0.8 ≈ <b>2.21 V</b>', W('是 <b>+V<sub>TN</sub></b>：括號裡是 V<sub>GS</sub> − V<sub>TN</sub>，移過去變加。')),
        st('R<sub>S</sub>。', 'V<sub>S</sub> = −2.21 V；R<sub>S</sub> = ' + fr('−2.21 + 5', '1') + ' ≈ <b>2.79 kΩ</b>'),
        st('R<sub>D</sub>。', 'V<sub>D</sub> = −2.21 + 4 = 1.79 V；R<sub>D</sub> = ' + fr('5 − 1.79', '1') + ' ≈ <b>3.21 kΩ</b>'),
        st('檢查飽和。', 'V<sub>DS(sat)</sub> = 2.21 − 0.8 = 1.41 V；4 &gt; 1.41 ✓')],
      ans: 'V<sub>GS</sub> ≈ 2.21 V、R<sub>S</sub> ≈ 2.79 kΩ、R<sub>D</sub> ≈ 3.21 kΩ，飽和 ✓' }),

    /* ══════ 04 ll：負載線、Q 點、轉態點、四種模式（照 Example 3.3／3-106、3-107） ══════ */
    M({ id: 'c36x-ll1', sec: 'll', title: '負載線、Q 點、轉態點',
      en: 'For the common-source circuit shown (no R<sub>S</sub>), V<sub>DD</sub> = 6 V, R<sub>D</sub> = 10 kΩ, V<sub>TN</sub> = 1 V, K<sub>n</sub> = 0.2 mA/V<sup>2</sup>.<ol><li>Write the load line equation and its two end points.</li><li>Find the Q-point for V<sub>GS</sub> = 2 V.</li><li>Find the transition point (V<sub>DSt</sub>, I<sub>Dt</sub>) and the corresponding V<sub>GSt</sub>.</li></ol>',
      q: '共源極電路（沒有 R<sub>S</sub>）：V<sub>DD</sub> = 6 V、R<sub>D</sub> = 10 kΩ、V<sub>TN</sub> = 1 V、K<sub>n</sub> = 0.2 mA/V<sup>2</sup>。<ol><li>寫負載線方程式與兩個端點。</li><li>V<sub>GS</sub> = 2 V 時的 Q 點。</li><li>轉態點 (V<sub>DSt</sub>, I<sub>Dt</sub>) 與對應的 V<sub>GSt</sub>。</li></ol>',
      fig: K.fig('p6ll'), hint: '轉態點同時滿足：負載線、飽和公式、V<sub>DS</sub> = V<sub>GS</sub> − V<sub>TN</sub>。',
      steps: [st('(1) 負載線。', VDS + ' = 6 − 10' + ID + '；端點 (6 V, 0) 和 (0, 0.6 mA)', 'I<sub>D</sub> = 0 → V<sub>DS</sub> = V<sub>DD</sub>；V<sub>DS</sub> = 0 → I<sub>D</sub> = V<sub>DD</sub>/R<sub>D</sub> = 6/10。'),
        st('(2) 假設飽和求 I<sub>D</sub>。', 'I<sub>DQ</sub> = 0.2(2 − 1)<sup>2</sup> = <b>0.2 mA</b>'),
        st('(2) V<sub>DS</sub> 與檢查。', 'V<sub>DSQ</sub> = 6 − 10(0.2) = <b>4 V</b> &gt; 2 − 1 = 1 V ✓ ⇒ Q = (4 V, 0.2 mA)', 'Q＝負載線和 V<sub>GS</sub> = 2 V 那條曲線的交點。'),
        st('(3) 轉態點：把 V<sub>DS</sub> = V<sub>GS</sub> − V<sub>TN</sub> 代進飽和公式。', 'I<sub>Dt</sub> = K<sub>n</sub>V<sub>DSt</sub><sup>2</sup> = 0.2V<sub>DSt</sub><sup>2</sup>', '在轉態點，V<sub>GS</sub> − V<sub>TN</sub> 剛好等於 V<sub>DS</sub>。'),
        st('(3) 跟負載線聯立。', fr('6 − V<sub>DSt</sub>', '10') + ' = 0.2V<sub>DSt</sub><sup>2</sup> ⇒ 2V<sub>DSt</sub><sup>2</sup> + V<sub>DSt</sub> − 6 = 0 ⇒ <b>V<sub>DSt</sub> = 1.5 V</b>', '(2V<sub>DSt</sub> − 3)(V<sub>DSt</sub> + 2) = 0，負根不合。'),
        st('(3) I<sub>Dt</sub>、V<sub>GSt</sub>。', 'I<sub>Dt</sub> = 0.2(1.5)<sup>2</sup> = <b>0.45 mA</b>；V<sub>GSt</sub> = 1.5 + 1 = <b>2.5 V</b>', '轉態點在負載線上：V<sub>GS</sub> 超過 2.5 V，Q 就進非飽和區。' + kf('p6llA'))],
      ans: '(1) V<sub>DS</sub> = 6 − 10I<sub>D</sub>，端點 (6 V, 0)、(0, 0.6 mA) (2) Q = (4 V, 0.2 mA) (3) V<sub>DSt</sub> = 1.5 V、I<sub>Dt</sub> = 0.45 mA、V<sub>GSt</sub> = 2.5 V' }),

    M({ id: 'c36x-ll2', sec: 'll', title: '四種模式：V<sub>GS</sub> = 0.8、2、3 V',
      en: 'For the same circuit (V<sub>DD</sub> = 6 V, R<sub>D</sub> = 10 kΩ, V<sub>TN</sub> = 1 V, K<sub>n</sub> = 0.2 mA/V<sup>2</sup>), determine the mode of operation and find (V<sub>DS</sub>, I<sub>D</sub>) for (a) V<sub>GS</sub> = 0.8 V (b) V<sub>GS</sub> = 2 V (c) V<sub>GS</sub> = 3 V.',
      q: '同一個電路（V<sub>DD</sub> = 6 V、R<sub>D</sub> = 10 kΩ、V<sub>TN</sub> = 1 V、K<sub>n</sub> = 0.2 mA/V<sup>2</sup>），判斷工作模式並求 (V<sub>DS</sub>, I<sub>D</sub>)：(a) V<sub>GS</sub> = 0.8 V (b) V<sub>GS</sub> = 2 V (c) V<sub>GS</sub> = 3 V。',
      fig: K.fig('p6ll'), hint: '(c) 先假設飽和，會算出負的 V<sub>DS</sub>——那就改非飽和。',
      steps: [st('(a) V<sub>GS</sub> = 0.8 V。', '0.8 &lt; V<sub>TN</sub> = 1 ⇒ <b>截止</b>：I<sub>D</sub> = 0、V<sub>DS</sub> = 6 V', '沒有通道，Q 在負載線右下端點。'),
        st('(b) V<sub>GS</sub> = 2 V。', 'I<sub>D</sub> = 0.2 mA、V<sub>DS</sub> = 4 V &gt; 1 V ⇒ <b>飽和</b>', '上一題算過。'),
        st('(c) 先假設飽和。', 'I<sub>D</sub> = 0.2(3 − 1)<sup>2</sup> = 0.8 mA ⇒ V<sub>DS</sub> = 6 − 8 = −2 V &lt; 2 V ✗', W('V<sub>DS</sub> 算出負的（比 V<sub>GS</sub> − V<sub>TN</sub> 小）→ 不是飽和，這組作廢。')),
        st('(c) 改非飽和，跟負載線聯立。', fr('6 − ' + VDS, '10') + ' = 0.2[2(2)' + VDS + ' − ' + VDS + '<sup>2</sup>] ⇒ 2' + VDS + '<sup>2</sup> − 9' + VDS + ' + 6 = 0', W('非飽和公式前項是 2(V<sub>GS</sub> − V<sub>TN</sub>)V<sub>DS</sub>，(V<sub>GS</sub> − V<sub>TN</sub>) <b>不平方</b>。')),
        st('(c) 取合理的根。', VDS + ' = ' + fr('9 − ' + sq('33'), '4') + ' ≈ <b>0.81 V</b>（另一根 3.69 V &gt; 2 V 不合）；I<sub>D</sub> = ' + fr('6 − 0.81', '10') + ' ≈ <b>0.52 mA</b>', '非飽和要 V<sub>DS</sub> &lt; V<sub>GS</sub> − V<sub>TN</sub> = 2 V，所以取 0.81 V。' + kf('p6llA'))],
      ans: '(a) 截止 (6 V, 0) (b) 飽和 (4 V, 0.2 mA) (c) 非飽和 (0.81 V, 0.52 mA)' }),

    /* ══════ 05 qmove：V_GS 變，Q 怎麼走（3-108） ══════ */
    M({ id: 'c36x-qm', sec: 'qmove', title: 'V<sub>GS</sub> 從 1.8 V 變到 2.2 V，Q 跑去哪？',
      en: 'For the same circuit (V<sub>DD</sub> = 6 V, R<sub>D</sub> = 10 kΩ, V<sub>TN</sub> = 1 V, K<sub>n</sub> = 0.2 mA/V<sup>2</sup>), V<sub>GS</sub> changes from 1.8 V to 2.2 V. Find the Q-point in both cases and describe how the Q-point moves on the i<sub>D</sub>–v<sub>DS</sub> plane.',
      q: '同一個電路（V<sub>DD</sub> = 6 V、R<sub>D</sub> = 10 kΩ、V<sub>TN</sub> = 1 V、K<sub>n</sub> = 0.2 mA/V<sup>2</sup>），V<sub>GS</sub> 從 1.8 V 變到 2.2 V。求兩種情況的 Q 點，說明 Q 在 i<sub>D</sub>–v<sub>DS</sub> 圖上怎麼移動。',
      fig: K.fig('p6ll'),
      steps: [st('V<sub>GS</sub> = 1.8 V。', 'I<sub>D</sub> = 0.2(0.8)<sup>2</sup> = 0.128 mA；V<sub>DS</sub> = 6 − 1.28 = 4.72 V &gt; 0.8 ✓', '飽和，Q<sub>1</sub> = (4.72 V, 0.128 mA)。'),
        st('V<sub>GS</sub> = 2.2 V。', 'I<sub>D</sub> = 0.2(1.2)<sup>2</sup> = 0.288 mA；V<sub>DS</sub> = 6 − 2.88 = 3.12 V &gt; 1.2 ✓', '飽和，Q<sub>2</sub> = (3.12 V, 0.288 mA)。'),
        st('Q 往哪移。', VGS + '↑ → ' + ID + '↑ → ' + VDS + '↓ ⇒ Q 沿負載線往<b>左上</b>', '電流變大（往上）、R<sub>D</sub> 分走更多電壓，V<sub>DS</sub> 變小（往左）。' + kf('p6llM'))],
      ans: 'Q<sub>1</sub> = (4.72 V, 0.128 mA) → Q<sub>2</sub> = (3.12 V, 0.288 mA)，沿負載線往左上' }),

    /* ══════ 06 d44：Q 點放在飽和區正中間（照 Design Example 4.4） ══════ */
    M({ id: 'c36x-q1', sec: 'd44', title: 'Q 點在飽和區中間（換數字）',
      en: 'Design the bias of the circuit of Fig. 4.17 with V<sub>DD</sub> = 10 V and R<sub>1</sub>‖R<sub>2</sub> = 200 kΩ such that I<sub>DQ</sub> = 1 mA and the Q-point is in the middle of the saturation region. The transistor has V<sub>TN</sub> = 1 V, k′<sub>n</sub> = 80 μA/V<sup>2</sup>, W/L = 12.5. Find V<sub>DSt</sub>, V<sub>DSQ</sub>, R<sub>D</sub>, V<sub>GSQ</sub>, R<sub>1</sub>, R<sub>2</sub>.',
      q: 'Fig 4.17 的電路，V<sub>DD</sub> = 10 V、R<sub>1</sub>‖R<sub>2</sub> = 200 kΩ，設計使 I<sub>DQ</sub> = 1 mA 且 Q 在飽和區中間。V<sub>TN</sub> = 1 V、k′<sub>n</sub> = 80 μA/V<sup>2</sup>、W/L = 12.5。求 V<sub>DSt</sub>、V<sub>DSQ</sub>、R<sub>D</sub>、V<sub>GSQ</sub>、R<sub>1</sub>、R<sub>2</sub>。',
      fig: K.fig('p6q1'), hint: '輸出端：I<sub>Dt</sub> → V<sub>GSt</sub> → V<sub>DSt</sub> → V<sub>DSQ</sub> → R<sub>D</sub>；輸入端：V<sub>GSQ</sub> → R<sub>1</sub> → R<sub>2</sub>。',
      steps: [st('導電參數。', 'K<sub>n</sub> = ' + fr('0.080', '2') + '(12.5) = <b>0.5 mA/V<sup>2</sup></b>'),
        st('Q 在中間 → 轉態點電流。', 'I<sub>Dt</sub> = 2I<sub>DQ</sub> = <b>2 mA</b>', '相似三角形：負載線的底在 V<sub>DD</sub>，Q 在轉態點一半高度。'),
        st('轉態點的 V<sub>GSt</sub>、V<sub>DSt</sub>。', '2 = 0.5(V<sub>GSt</sub> − 1)<sup>2</sup> ⇒ V<sub>GSt</sub> = 3 V；V<sub>DSt</sub> = 3 − 1 = <b>2 V</b>'),
        st('V<sub>DSQ</sub>。', 'V<sub>DSQ</sub> = ' + fr('2 + 10', '2') + ' = <b>6 V</b>', W('飽和區在負載線上是 V<sub>DSt</sub> ～ V<sub>DD</sub>，中間是 6 V；這題剛好也是 V<sub>DD</sub>/2，但一般<b>不是</b>（講義例題就是 7 V 不是 6 V）。')),
        st('輸出迴路求 R<sub>D</sub>。', 'R<sub>D</sub> = ' + fr('10 − 6', '1') + ' = <b>4 kΩ</b>', '檢查：轉態點 (2 V, 2 mA) 也在負載線上，(10 − 2)/4 = 2 ✓' + kf('p6q1ll')),
        st('輸入端：V<sub>GSQ</sub>。', '1 = 0.5(V<sub>GSQ</sub> − 1)<sup>2</sup> ⇒ V<sub>GSQ</sub> = 1 + ' + sq('2') + ' ≈ <b>2.41 V</b>'),
        st('湊並聯式子求 R<sub>1</sub>。', '2.41 = ' + fr('R<sub>1</sub>‖R<sub>2</sub>', 'R<sub>1</sub>') + '(10) ⇒ R<sub>1</sub> = ' + fr('200 × 10', '2.41') + ' ≈ <b>828 kΩ</b>', W('200 kΩ 是 R<sub>1</sub>‖R<sub>2</sub>，<b>不是</b> R<sub>1</sub>。')),
        st('R<sub>2</sub>。', fr('1', 'R<sub>2</sub>') + ' = ' + fr('1', '200') + ' − ' + fr('1', '828') + ' ⇒ <b>R<sub>2</sub> ≈ 264 kΩ</b>')],
      ans: 'V<sub>DSt</sub> = 2 V、V<sub>DSQ</sub> = 6 V、R<sub>D</sub> = 4 kΩ、V<sub>GSQ</sub> ≈ 2.41 V、R<sub>1</sub> ≈ 828 kΩ、R<sub>2</sub> ≈ 264 kΩ' }),

    M({ id: 'c36x-q2', sec: 'd44', title: 'Q 點在飽和區中間（V<sub>DD</sub> = 15 V）',
      en: 'Repeat the design for V<sub>DD</sub> = 15 V, R<sub>1</sub>‖R<sub>2</sub> = 50 kΩ, I<sub>DQ</sub> = 0.5 mA, with V<sub>TN</sub> = 1.5 V, k′<sub>n</sub> = 50 μA/V<sup>2</sup>, W/L = 5. Find V<sub>DSt</sub>, V<sub>DSQ</sub>, R<sub>D</sub>, V<sub>GSQ</sub>, R<sub>1</sub>, R<sub>2</sub>.',
      q: '同樣設計，V<sub>DD</sub> = 15 V、R<sub>1</sub>‖R<sub>2</sub> = 50 kΩ、I<sub>DQ</sub> = 0.5 mA，V<sub>TN</sub> = 1.5 V、k′<sub>n</sub> = 50 μA/V<sup>2</sup>、W/L = 5。求 V<sub>DSt</sub>、V<sub>DSQ</sub>、R<sub>D</sub>、V<sub>GSQ</sub>、R<sub>1</sub>、R<sub>2</sub>。',
      fig: K.fig('p6q2'),
      steps: [st('導電參數。', 'K<sub>n</sub> = ' + fr('0.05', '2') + '(5) = <b>0.125 mA/V<sup>2</sup></b>'),
        st('轉態點。', 'I<sub>Dt</sub> = 2(0.5) = 1 mA；V<sub>GSt</sub> = ' + sq(fr('1', '0.125')) + ' + 1.5 = ' + sq('8') + ' + 1.5 ≈ 4.33 V；<b>V<sub>DSt</sub> ≈ 2.83 V</b>'),
        st('V<sub>DSQ</sub>。', 'V<sub>DSQ</sub> = ' + fr('2.83 + 15', '2') + ' ≈ <b>8.91 V</b>', W('不是 V<sub>DD</sub>/2 = 7.5 V。')),
        st('R<sub>D</sub>。', 'R<sub>D</sub> = ' + fr('15 − 8.91', '0.5') + ' ≈ <b>12.2 kΩ</b>'),
        st('V<sub>GSQ</sub>。', 'V<sub>GSQ</sub> = ' + sq(fr('0.5', '0.125')) + ' + 1.5 = 2 + 1.5 = <b>3.5 V</b>'),
        st('R<sub>1</sub>、R<sub>2</sub>。', 'R<sub>1</sub> = ' + fr('50 × 15', '3.5') + ' ≈ <b>214 kΩ</b>；' + fr('1', 'R<sub>2</sub>') + ' = ' + fr('1', '50') + ' − ' + fr('1', '214') + ' ⇒ <b>R<sub>2</sub> ≈ 65.2 kΩ</b>', '檢查：' + fr('65.2', '214 + 65.2') + '(15) ≈ 3.5 V ✓')],
      ans: 'V<sub>DSt</sub> ≈ 2.83 V、V<sub>DSQ</sub> ≈ 8.91 V、R<sub>D</sub> ≈ 12.2 kΩ、V<sub>GSQ</sub> = 3.5 V、R<sub>1</sub> ≈ 214 kΩ、R<sub>2</sub> ≈ 65.2 kΩ' })
  ];
  window.__CH36EX = { name: 'ch36ex', title: 'CH3 PART 6、7 計算練習（自編）', items };
})();
