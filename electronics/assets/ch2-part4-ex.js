/* ============================================================
   電子學 CH2 PART 4 —— 計算練習（自編仿題：照講義例題改數字，只用講義給的公式；數值都用程式驗算過）
   用法：<div class="exbook" data-bank="__CH24EX" data-sec="filter"></div>
   需要：schem.js、ch2-figs.js（__C2F）先載入
   ============================================================ */
(function () {
  'use strict';
  const F = window.__C2F || {}, fig = k => (F[k] ? '<div class="c2f-q">' + F[k]() + '</div>' : '');
  const fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
  const sq = x => '<span class="rt">√<span class="sq">' + x + '</span></span>';
  const st = (t, eq, why) => ({ t, eq, why });
  const P = (o) => Object.assign({ kind: 'pp', no: '', tag: '自編仿題' }, o);
  const VM = 'V<sub>M</sub>', Vr = 'V<sub>r</sub>', Vg = 'V<sub>γ</sub>', VB = 'V<sub>B</sub>';
  const items = [
    /* 01 濾波與漣波 */
    P({ id: 'p24-f1', sec: 'filter', title: '半波濾波的漣波',
      q: '半波整流加 RC 濾波，輸入 60 Hz，輸出峰值 ' + VM + ' = 12 V，R = 2 kΩ，C = 100 μF。漣波 ' + Vr + ' ≈ ？',
      en: 'A half-wave rectifier with an RC filter: 60 Hz input, V<sub>M</sub> = 12 V, R = 2 kΩ, C = 100 μF. Estimate the ripple voltage V<sub>r</sub>.',
      fig: fig('filt'), hint: '半波一個週期只補一次電：' + Vr + ' ≈ ' + fr(VM, 'fRC') + '。',
      steps: [st('選半波公式。', Vr + ' ≈ ' + fr(VM, 'f R C'), '半波的放電時間 ≈ 整個週期 T = 1/f。'),
        st('代數字（R 用 Ω、C 用 F）。', Vr + ' ≈ ' + fr('12', '(60)(2000)(100 × 10<sup>−6</sup>)') + ' = ' + fr('12', '12') + ' = 1.0 V', 'fRC = 12，剛好是 V<sub>M</sub> 的倍數。')],
      ans: Vr + ' ≈ 1.0 V' }),
    P({ id: 'p24-f2', sec: 'filter', title: '全波要多大的電容',
      q: '全波整流，60 Hz，輸出峰值 ' + VM + ' = 15 V，負載 R = 500 Ω，漣波不能超過 0.3 V。C 至少多大？',
      en: 'A full-wave rectifier (60 Hz) has V<sub>M</sub> = 15 V and R = 500 Ω. The ripple is limited to 0.3 V. Find the minimum C.',
      fig: fig('filt'), hint: '照 Example 2.3：把 (2.9) 的 C 和 ' + Vr + ' 交換。',
      steps: [st('全波公式，C 和 ' + Vr + ' 交換。', 'C = ' + fr(VM, '2 f R ' + Vr), '(2.9) 式：' + Vr + ' ≈ ' + VM + '/(2fRC)。'),
        st('代數字。', 'C = ' + fr('15', '2(60)(500)(0.3)') + ' = ' + fr('15', '18000') + ' ≈ 833 μF', 'R 只有 500 Ω，放電快，所以要很大的電容。')],
      ans: 'C ≈ 833 μF' }),
    P({ id: 'p24-f3', sec: 'filter', title: '同一顆電容改接半波',
      q: 'Example 2.3 算出的電容 C = 41.7 μF（' + VM + ' = 10 V、R = 10 kΩ、60 Hz）改接<b>半波</b>整流，漣波變多少？',
      en: 'The 41.7 μF capacitor of Example 2.3 (V<sub>M</sub> = 10 V, R = 10 kΩ, 60 Hz) is used with a half-wave rectifier instead. Find V<sub>r</sub>.',
      fig: fig('filt'), hint: '半波的放電時間是全波的 2 倍。',
      steps: [st('半波公式。', Vr + ' ≈ ' + fr(VM, 'fRC') + ' = ' + fr('10', '(60)(10<sup>4</sup>)(41.7 × 10<sup>−6</sup>)') + ' ≈ 0.40 V', ''),
        st('跟全波比。', '0.40 V = 2 × 0.2 V', '講義 Remark (3)：' + Vr + '<sub>(half)</sub> ≈ 2' + Vr + '<sub>(full)</sub>。')],
      ans: Vr + ' ≈ 0.40 V（全波的 2 倍）' }),

    /* 02 二極體電流 */
    P({ id: 'p24-d1', sec: 'dcur', title: '二極體導通多久、電流多大',
      q: '全波整流濾波，60 Hz，' + VM + ' = 10 V，R = 1 kΩ，' + Vr + ' = 0.2 V。求 (a) ωΔt 與 Δt (b) i<sub>D,peak</sub> (c) 導通期間平均 i<sub>D,avg</sub> (d) 整個週期平均 i<sub>D(avg)</sub>。',
      en: 'Full-wave rectifier with RC filter: 60 Hz, V<sub>M</sub> = 10 V, R = 1 kΩ, V<sub>r</sub> = 0.2 V. Find ωΔt, Δt, i<sub>D,peak</sub>, i<sub>D,avg</sub> during conduction, and i<sub>D(avg)</sub> over the whole cycle.',
      fig: fig('filt'), hint: '先算 ' + sq('2' + VM + '/' + Vr) + ' = ' + sq('100') + ' = 10，後面都用它。',
      steps: [st('(a) 導通角。', 'ωΔt = ' + sq(fr('2' + Vr, VM)) + ' = ' + sq('0.04') + ' = 0.2 rad ≈ 11.5°；Δt = ' + fr('0.2', '2π(60)') + ' ≈ 0.53 ms', '(2.16) 式。'),
        st('(b) 峰值電流。', 'i<sub>D,peak</sub> = ' + fr(VM, 'R') + '[1 + π' + sq(fr('2' + VM, Vr)) + '] = 10 mA × (1 + 31.4) ≈ 324 mA', '負載才 10 mA，峰值是它的 32 倍。'),
        st('(c) 導通期間平均。', 'i<sub>D,avg</sub> = ' + fr(VM, 'R') + '[1 + ' + fr('π', '2') + sq(fr('2' + VM, Vr)) + '] = 10 × (1 + 15.7) ≈ 167 mA', '三角形平均 = 峰值的一半，係數變 π/2。'),
        st('(d) 整個週期平均。', 'i<sub>D(avg)</sub> = ' + fr('1', 'π') + sq(fr('2' + Vr, VM)) + ' × 167 mA = ' + fr('0.2', 'π') + ' × 167 ≈ 10.6 mA', '跟負載電流 10 mA 差不多：二極體平均送的電，就是負載用掉的電。')],
      ans: 'ωΔt = 0.2 rad（11.5°）、Δt ≈ 0.53 ms；i<sub>D,peak</sub> ≈ 324 mA；i<sub>D,avg</sub> ≈ 167 mA；i<sub>D(avg)</sub> ≈ 10.6 mA' }),

    /* 03 Design */
    P({ id: 'p24-s1', sec: 'design', title: '設計 9 V、90 mA 的橋式整流',
      q: '設計全波（橋式）整流器：輸出峰值 9 V、負載 90 mA、漣波 ≤ 4%，市電 120 V(rms)、60 Hz，' + Vg + ' = 0.7 V。求 R、匝數比、C、i<sub>D,peak</sub>、i<sub>D(avg)</sub>、PIV。',
      en: 'Design a full-wave bridge rectifier: peak output 9 V, load current 90 mA, ripple ≤ 4 percent, 120 V (rms) 60 Hz line, V<sub>γ</sub> = 0.7 V.',
      fig: fig('bridgeC'), hint: '照 Design Example 2.4 的七步。',
      steps: [st('負載電阻。', 'R = ' + fr('9 V', '0.09 A') + ' = 100 Ω', ''),
        st('v<sub>S</sub> 峰值、rms、匝數比。', 'v<sub>S</sub>(max) = 9 + 2(0.7) = 10.4 V；v<sub>S,rms</sub> = ' + fr('10.4', '√2') + ' = 7.35 V；' + fr('N<sub>1</sub>', 'N<sub>2</sub>') + ' = ' + fr('120', '7.35') + ' ≈ 16.3', '橋式一次兩顆導通，加 2' + Vg + '。'),
        st('漣波與電容。', Vr + ' = 0.04 × 9 = 0.36 V；C = ' + fr('9', '2(60)(100)(0.36)') + ' ≈ 2083 μF', ''),
        st('二極體電流。', sq(fr('2' + VM, Vr)) + ' = ' + sq('50') + ' = 7.07；i<sub>D,peak</sub> = 0.09(1 + π × 7.07) ≈ 2.09 A；i<sub>D(avg)</sub> = ' + fr('1', 'π') + sq('0.08') + ' × 0.09 × (1 + ' + fr('π', '2') + ' × 7.07) ≈ 98 mA', ''),
        st('PIV。', 'PIV = 10.4 − 0.7 = 9.7 V', '')],
      ans: 'R = 100 Ω、N<sub>1</sub>/N<sub>2</sub> ≈ 16.3、C ≈ 2083 μF、i<sub>D,peak</sub> ≈ 2.09 A、i<sub>D(avg)</sub> ≈ 98 mA、PIV = 9.7 V' }),

    /* 04 箝位器 */
    P({ id: 'p24-c1', sec: 'clamp', title: '箝位器：v<sub>S</sub> = 8 sin ωt',
      q: '箝位器（接法同板書），v<sub>S</sub> = 8 sin ωt V，' + VB + ' = 2 V，' + Vg + ' = 0.7 V，v<sub>C</sub>(0) = 0。求穩態 v<sub>C</sub>、v<sub>O</sub> 的最大值和最小值。',
      en: 'For the clamper on the board, v<sub>S</sub> = 8 sin ωt V, V<sub>B</sub> = 2 V, V<sub>γ</sub> = 0.7 V, v<sub>C</sub>(0) = 0. Find the steady-state v<sub>C</sub> and the max/min of v<sub>O</sub>.',
      fig: fig('clamp'), hint: 'D 通分界點 v<sub>S</sub> = ' + VB + ' + ' + Vg + '。',
      steps: [st('D 通分界點。', 'v<sub>S</sub> = ' + VB + ' + ' + Vg + ' = 2.7 V', '8 V 峰值會超過它，D 會通。'),
        st('C 充到最多（v<sub>S</sub> = ' + VM + '）。', 'v<sub>C</sub> = ' + VM + ' − (' + VB + ' + ' + Vg + ') = 8 − 2.7 = 5.3 V', ''),
        st('之後 C hold 住，代 ±8 V。', 'v<sub>O</sub> = v<sub>S</sub> − 5.3：最高 8 − 5.3 = 2.7 V；最低 −8 − 5.3 = −13.3 V', '最低也可以直接用 −2' + VM + ' + (' + VB + ' + ' + Vg + ') = −16 + 2.7。')],
      ans: 'v<sub>C</sub> = 5.3 V；v<sub>O</sub> 最高 2.7 V、最低 −13.3 V' }),
    P({ id: 'p24-c2', sec: 'clamp', title: '理想二極體、沒有電池（Fig 2.28 的情況）',
      q: '箝位器用理想二極體（' + Vg + ' = 0）且 ' + VB + ' = 0，v<sub>S</sub> = 5 sin ωt V。穩態 v<sub>C</sub> 與 v<sub>O</sub> 的範圍？',
      en: 'The clamper uses an ideal diode (V<sub>γ</sub> = 0) and V<sub>B</sub> = 0, with v<sub>S</sub> = 5 sin ωt V. Find the steady-state v<sub>C</sub> and the range of v<sub>O</sub>.',
      fig: fig('clamp'), hint: '板書公式代 ' + VB + ' = ' + Vg + ' = 0。',
      steps: [st('代板書公式。', 'v<sub>C</sub> = ' + VM + ' − (0 + 0) = 5 V', ''),
        st('最高、最低。', 'v<sub>O</sub> 最高 = 0；最低 = −2(5) + 0 = −10 V', '整個波形往下搬到「最高點剛好 0」。')],
      ans: 'v<sub>C</sub> = 5 V；v<sub>O</sub> 在 0 ～ −10 V 之間（峰對峰值還是 10 V）' }),

    /* 05 多二極體（Example 2.9 電路） */
    P({ id: 'p24-m1', sec: 'multi', title: 'Example 2.9 電路，v<sub>I</sub> = 1 V',
      q: 'Fig 2.35（R<sub>1</sub> = 5 kΩ、R<sub>2</sub> = 10 kΩ、±5 V、' + Vg + ' = 0.7 V），v<sub>I</sub> = 1 V。求 v<sub>O</sub>、v′、i<sub>D1</sub>、i<sub>D2</sub>。',
      en: 'For Figure 2.35 (R<sub>1</sub> = 5 kΩ, R<sub>2</sub> = 10 kΩ, ±5 V, V<sub>γ</sub> = 0.7 V), find v<sub>O</sub>, v′, i<sub>D1</sub> and i<sub>D2</sub> for v<sub>I</sub> = 1 V.',
      fig: fig('ex29'), hint: '跟 v<sub>I</sub> = 0 一樣先猜 D<sub>1</sub> OFF、D<sub>2</sub> ON，再檢查 D<sub>1</sub> 的電壓。',
      steps: [st('假設 D<sub>1</sub> OFF、D<sub>2</sub> ON。', 'i = ' + fr('5 − 0.7 − (−5)', '5 + 10') + ' = 0.62 mA', '只剩 +5 → R<sub>1</sub> → D<sub>2</sub> → R<sub>2</sub> → −5 一條路。'),
        st('求電壓。', 'v<sub>O</sub> = 5 − 0.62 × 5 = 1.9 V；v′ = 1.9 − 0.7 = 1.2 V', ''),
        st('檢查 D<sub>1</sub>（假設 OFF → 看電壓）。', 'v<sub>I</sub> − v′ = 1 − 1.2 = −0.2 V &lt; 0.7 ✓', 'D<sub>1</sub> 兩端電壓不夠，確實不通。v<sub>I</sub> 要超過 1.9 V 它才會通。')],
      ans: 'D<sub>1</sub> OFF、D<sub>2</sub> ON：v<sub>O</sub> = 1.9 V、v′ = 1.2 V、i<sub>D1</sub> = 0、i<sub>D2</sub> = 0.62 mA' }),
    P({ id: 'p24-m2', sec: 'multi', title: 'Example 2.9 電路，v<sub>I</sub> = 3 V',
      q: '同一個電路，v<sub>I</sub> = 3 V。求 v<sub>O</sub>、v′、i<sub>D1</sub>、i<sub>D2</sub>。',
      en: 'Same circuit with v<sub>I</sub> = 3 V. Find v<sub>O</sub>, v′, i<sub>D1</sub> and i<sub>D2</sub>.',
      fig: fig('ex29'), hint: '跟 v<sub>I</sub> = 4 V 一樣猜兩顆都 ON。',
      steps: [st('假設兩顆都 ON，左邊迴路 (*)。', 'v′ = 3 − 0.7 = 2.3 V；i<sub>R2</sub> = ' + fr('2.3 − (−5)', '10 k') + ' = 0.73 mA', ''),
        st('右邊迴路 (**)。', 'i<sub>R1</sub> = ' + fr('5 − 0.7 − 2.3', '5 k') + ' = 0.4 mA；v<sub>O</sub> = 5 − 0.4 × 5 = 3 V', ''),
        st('檢查電流方向（KCL 在 v′）。', 'i<sub>D2</sub> = i<sub>R1</sub> = 0.4 &gt; 0 ✓；i<sub>D1</sub> = 0.73 − 0.4 = 0.33 mA &gt; 0 ✓', '')],
      ans: '兩顆都 ON：v<sub>O</sub> = 3 V、v′ = 2.3 V、i<sub>D1</sub> = 0.33 mA、i<sub>D2</sub> = 0.4 mA' }),

    /* 06 Example 2.11 改數字 */
    P({ id: 'p24-e1', sec: 'ex211', title: 'Fig 2.40，R<sub>2</sub> 下端改成 −5 V',
      q: 'Fig 2.40 其他不變（R<sub>1</sub> = R<sub>2</sub> = R<sub>3</sub> = 5 kΩ、+5 V、R<sub>3</sub> 下端 −5 V），只把 R<sub>2</sub> 下端從 −10 V 改成 <b>−5 V</b>。求三顆二極體電流、V<sub>A</sub>、V<sub>B</sub>。',
      en: 'In Figure 2.40, change the bottom of R<sub>2</sub> from −10 V to −5 V. Find the diode currents, V<sub>A</sub> and V<sub>B</sub>.',
      fig: fig('ex211'), hint: '一樣先猜三顆都 ON。',
      steps: [st('假設三顆都 ON。', 'V<sub>B</sub> = −0.7 V、V<sub>A</sub> = 0', ''),
        st('V<sub>A</sub> 節點 KCL。', 'I<sub>D1</sub> = ' + fr('0 − 0.7 + 5', '5') + ' = 0.86 mA；I<sub>R1</sub> = ' + fr('5', '5') + ' = 1 mA ⇒ I<sub>D2</sub> = 1 − 0.86 = 0.14 mA &gt; 0 ✓', '這次 I<sub>D2</sub> 是正的！'),
        st('V<sub>B</sub> 節點。', 'I<sub>R3</sub> = ' + fr('−0.7 + 5', '5') + ' = 0.86 mA ⇒ I<sub>D3</sub> = 0.86 − 0.14 = 0.72 mA &gt; 0 ✓', 'I<sub>D2</sub> + I<sub>D3</sub> = I<sub>R3</sub>。')],
      ans: '三顆都 ON：I<sub>D1</sub> = 0.86、I<sub>D2</sub> = 0.14、I<sub>D3</sub> = 0.72 mA；V<sub>A</sub> = 0、V<sub>B</sub> = −0.7 V',
      note: '跟原題比：R<sub>2</sub> 下端沒那麼負，D<sub>1</sub> 吸走的電流變少，D<sub>2</sub> 就有電流可以分。' }),
    P({ id: 'p24-e2', sec: 'ex211', title: 'Fig 2.40，R<sub>3</sub> 下端改成 −10 V',
      q: 'Fig 2.40 原題（R<sub>2</sub> 下端 −10 V），只把 R<sub>3</sub> 下端從 −5 V 改成 <b>−10 V</b>。求三顆二極體電流、V<sub>A</sub>、V<sub>B</sub>。',
      en: 'In the original Figure 2.40, change the bottom of R<sub>3</sub> from −5 V to −10 V. Find the diode currents, V<sub>A</sub> and V<sub>B</sub>.',
      fig: fig('ex211'), hint: '先猜三顆都 ON，看 I<sub>D2</sub>。',
      steps: [st('假設三顆都 ON。', 'I<sub>D1</sub> = 1.86 mA、I<sub>R1</sub> = 1 mA ⇒ I<sub>D2</sub> = −0.86 mA ✗', '左半邊跟原題一模一樣，所以還是矛盾。'),
        st('改 D<sub>2</sub> OFF，左邊串聯。', 'I<sub>D1</sub> = ' + fr('5 − (−10) − 0.7', '10 k') + ' = 1.43 mA；V<sub>A</sub> = 5 − 1.43 × 5 = −2.15 V', ''),
        st('右邊。', 'I<sub>D3</sub> = ' + fr('0 − 0.7 − (−10)', '5 k') + ' = 1.86 mA；V<sub>B</sub> = −0.7 V', ''),
        st('檢查 D<sub>2</sub>（OFF → 看電壓）。', 'V<sub>A</sub> − V<sub>B</sub> = −2.15 + 0.7 = −1.45 V &lt; 0.7 ✓', '')],
      ans: 'D<sub>2</sub> OFF：I<sub>D1</sub> = 1.43 mA、I<sub>D2</sub> = 0、I<sub>D3</sub> = 1.86 mA；V<sub>A</sub> = −2.15 V、V<sub>B</sub> = −0.7 V' }),

    /* 07 邏輯閘 */
    P({ id: 'p24-l1', sec: 'logic', title: 'OR 閘，V<sub>1</sub> = 3 V、V<sub>2</sub> = 5 V',
      q: '二極體 OR 閘（R = 10 kΩ 接地、' + Vg + ' = 0.7 V），V<sub>1</sub> = 3 V、V<sub>2</sub> = 5 V。哪顆通？V<sub>O</sub>、I、I<sub>D1</sub>、I<sub>D2</sub> = ？',
      en: 'Diode OR gate (R = 10 kΩ to ground, V<sub>γ</sub> = 0.7 V) with V<sub>1</sub> = 3 V and V<sub>2</sub> = 5 V. Which diode conducts? Find V<sub>O</sub>, I, I<sub>D1</sub>, I<sub>D2</sub>.',
      fig: fig('orG'), hint: 'OR：輸入最高的那顆通。',
      steps: [st('假設 D<sub>2</sub> ON。', 'V<sub>O</sub> = 5 − 0.7 = 4.3 V；I = ' + fr('4.3', '10 k') + ' = 0.43 mA = I<sub>D2</sub>', ''),
        st('檢查 D<sub>1</sub>。', 'V<sub>1</sub> − V<sub>O</sub> = 3 − 4.3 = −1.3 V &lt; 0.7 ⇒ D<sub>1</sub> OFF，I<sub>D1</sub> = 0', '')],
      ans: 'D<sub>2</sub> ON、D<sub>1</sub> OFF：V<sub>O</sub> = 4.3 V、I = I<sub>D2</sub> = 0.43 mA、I<sub>D1</sub> = 0' }),
    P({ id: 'p24-l2', sec: 'logic', title: 'AND 閘，V<sub>1</sub> = 2 V、V<sub>2</sub> = 5 V',
      q: '二極體 AND 閘（R = 10 kΩ 接 +5 V），V<sub>1</sub> = 2 V、V<sub>2</sub> = 5 V。V<sub>O</sub>、I、I<sub>D1</sub>、I<sub>D2</sub> = ？',
      en: 'Diode AND gate (R = 10 kΩ to +5 V) with V<sub>1</sub> = 2 V and V<sub>2</sub> = 5 V. Find V<sub>O</sub>, I, I<sub>D1</sub>, I<sub>D2</sub>.',
      fig: fig('andG'), hint: 'AND：輸入最低的那顆通。',
      steps: [st('假設 D<sub>1</sub> ON。', 'V<sub>O</sub> = 2 + 0.7 = 2.7 V；I = ' + fr('5 − 2.7', '10 k') + ' = 0.23 mA = I<sub>D1</sub>', ''),
        st('檢查 D<sub>2</sub>。', 'V<sub>O</sub> − V<sub>2</sub> = 2.7 − 5 = −2.3 V &lt; 0.7 ⇒ D<sub>2</sub> OFF', '')],
      ans: 'D<sub>1</sub> ON、D<sub>2</sub> OFF：V<sub>O</sub> = 2.7 V、I = I<sub>D1</sub> = 0.23 mA、I<sub>D2</sub> = 0' })
  ];
  window.__CH24EX = { book: 'Neamen', items };
})();
