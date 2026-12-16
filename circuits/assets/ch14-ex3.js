/* ============================================================
   電路學 CH14 課本例題與練習題（14.5 串聯共振：Example 14.7、Practice 14.7；14.6 並聯共振：Example 14.8–14.9、Practice 14.8–14.9）
   課本：Alexander & Sadiku, Ch.14（使用者 12/15 提供）。電路圖用 schem.js 重畫；數值 python 驗算。
   ============================================================ */
(function () {
  'use strict';
  const S = window.__SCH, K = window.__K13;
  if (!S || !K) return;
  const st = (t, eq, why) => ({ t, eq, why });
  const fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
  const sq = x => '<span class="rt">√<span class="sq">' + x + '</span></span>';
  const G = (w, h, parts) => S.svg(w + 70, h, ['<g transform="translate(70,0)">'].concat(parts, ['</g>']));
  const F = {
    f1424: G(260, 140, [S.vs(20, 30, 120, '20 sin ωt'), S.r(20, 30, 110, 30, '2 Ω'), S.l(110, 30, 200, 30, '1 mH'), S.c(200, 30, 200, 120, '0.4 μF', { side: 'r' }), S.w('20,120', '200,120'), K.ia(40, 80, 50, 'i')]),
    fser: G(260, 140, [S.vs(20, 30, 120, 'V_m sin ωt'), S.r(20, 30, 110, 30, 'R = 4 Ω'), S.l(110, 30, 200, 30, 'L = 25 mH'), S.c(200, 30, 200, 120, 'C', { side: 'r' }), S.w('20,120', '200,120')]),
    f1427: G(300, 150, [S.vs(20, 30, 130, '10 sin ωt'), S.w('20,30', '260,30'), S.w('20,130', '260,130'), S.l(110, 30, 110, 130, '0.2 mH', { side: 'r' }), S.r(185, 30, 185, 130, '8 kΩ', { side: 'r' }), S.c(260, 30, 260, 130, '8 μF', { side: 'r' }), S.dot(110, 30), S.dot(185, 30), S.dot(110, 130), S.dot(185, 130), K.ia(36, 80, 18, 'i_o')]),
    fpar: G(300, 150, [S.is(20, 30, 130, 'I_m'), S.w('20,30', '260,30'), S.w('20,130', '260,130'), S.r(110, 30, 110, 130, 'R = 100 kΩ', { side: 'r' }), S.l(185, 30, 185, 130, '20 mH', { side: 'r' }), S.c(260, 30, 260, 130, '5 nF', { side: 'r' }), S.dot(110, 30), S.dot(185, 30), S.dot(110, 130), S.dot(185, 130)]),
    f1428: G(300, 160, [S.is(20, 30, 140, 'I_m cos ωt'), S.w('20,30', '250,30'), S.w('20,140', '250,140'), S.c(100, 30, 100, 140, '0.1 F', { side: 'r' }), S.r(170, 30, 170, 140, '10 Ω', { side: 'r' }), S.l(250, 30, 250, 85, '2 H', { side: 'r' }), S.r(250, 85, 250, 140, '2 Ω', { side: 'r' }), S.dot(100, 30), S.dot(170, 30), S.dot(100, 140), S.dot(170, 140)]),
    f1429: G(290, 150, [S.vs(20, 30, 130, 'V_m cos ωt'), S.l(20, 30, 140, 30, '10 mH'), S.w('140,30', '240,30'), S.c(140, 30, 140, 130, '0.5 mF', { side: 'r' }), S.r(240, 30, 240, 130, '20 Ω', { side: 'r' }), S.w('20,130', '240,130'), S.dot(140, 30), S.dot(140, 130)])
  };
  const w0 = 'ω<sub>0</sub>', w1 = 'ω<sub>1</sub>', w2 = 'ω<sub>2</sub>';
  const items = [
    { id: 'ex14-7', sec: '14.5', kind: 'ex', no: '14.7', title: '串聯 RLC：共振頻率、半功率頻率、Q、頻寬',
      q: '圖 14.24 中 R = 2 Ω、L = 1 mH、C = 0.4 μF。(a) 求共振頻率和半功率頻率。(b) 求品質因數和頻寬。(c) 求 ω<sub>0</sub>、ω<sub>1</sub>、ω<sub>2</sub> 時的電流大小。',
      en: 'In the circuit of Fig. 14.24, R = 2 Ω, L = 1 mH, and C = 0.4 μF. (a) Find the resonant frequency and the half-power frequencies. (b) Calculate the quality factor and bandwidth. (c) Determine the amplitude of the current at ω<sub>0</sub>, ω<sub>1</sub>, and ω<sub>2</sub>.',
      fig: F.f1424, cap: '圖 14.24（重畫）',
      idea: '串聯 RLC 的五個數字：ω<sub>0</sub> = 1/√(LC)、B = R/L、Q = ω<sub>0</sub>/B；半功率頻率可以用公式（14.33）算，Q ≥ 10 時也能用 ω<sub>0</sub> ± B/2。',
      steps: [
        st('(a) 共振頻率。', w0 + ' = ' + fr('1', '√(LC)') + ' = ' + fr('1', sq('10<sup>−3</sup> × 0.4 × 10<sup>−6</sup>')) + ' = <b>50 krad/s</b>', '電感、電容的電抗一樣大時。'),
        st('(a) 下半功率頻率（式 14.33）。', w1 + ' = −' + fr('R', '2L') + ' + ' + sq('(R/2L)<sup>2</sup> + 1/LC') + ' = −1 + √(1 + 2500) krad/s ≈ <b>49 krad/s</b>', 'R/2L = 2/(2 × 10<sup>−3</sup>) = 1000 rad/s = 1 krad/s。'),
        st('(a) 上半功率頻率。', w2 + ' = 1 + √(1 + 2500) krad/s ≈ <b>51 krad/s</b>', '精確一點是 49.01、51.01 krad/s。'),
        st('(b) 頻寬。', 'B = ' + w2 + ' − ' + w1 + ' = 2 krad/s，或 B = R/L = 2/10<sup>−3</sup> = <b>2 krad/s</b>', '串聯 RLC 的 B = R/L。'),
        st('(b) 品質因數。', 'Q = ' + w0 + '/B = 50/2 = <b>25</b>（或 ' + w0 + 'L/R = 50 × 10<sup>3</sup> × 10<sup>−3</sup>/2 = 25）', 'Q ≥ 10 → 高 Q 電路，ω<sub>1,2</sub> ≈ ω<sub>0</sub> ∓ B/2 = 49、51 krad/s，對得起來。'),
        st('(c) 共振時的電流。', 'I = V<sub>m</sub>/R = 20/2 = <b>10 A</b>', '共振時 Z = R，最小。'),
        st('(c) 半功率頻率時的電流。', 'I = ' + fr('V<sub>m</sub>', '√2 R') + ' = ' + fr('10', '√2') + ' = <b>7.071 A</b>', '半功率 = 電流剩 1/√2。')
      ],
      ans: '(a) ω<sub>0</sub> = 50 krad/s、ω<sub>1</sub> ≈ 49 krad/s、ω<sub>2</sub> ≈ 51 krad/s (b) B = 2 krad/s、Q = 25 (c) 10 A、7.071 A、7.071 A' },
    { id: 'pp14-7', sec: '14.5', kind: 'pp', no: '14.7', title: '由 Q 反求 C',
      q: '串聯電路 R = 4 Ω、L = 25 mH。(a) 要讓品質因數 Q = 50，C 要多少？(b) 求 ω<sub>1</sub>、ω<sub>2</sub>、B。(c) 求 ω<sub>0</sub>、ω<sub>1</sub>、ω<sub>2</sub> 時的平均功率（V<sub>m</sub> = 100 V）。',
      en: 'A series-connected circuit has R = 4 Ω and L = 25 mH. (a) Calculate the value of C that will produce a quality factor of 50. (b) Find ω<sub>1</sub>, ω<sub>2</sub>, and B. (c) Determine the average power dissipated at ω = ω<sub>0</sub>, ω<sub>1</sub>, ω<sub>2</sub>. Take V<sub>m</sub> = 100 V.',
      fig: F.fser, cap: '照題意畫的串聯 RLC',
      hint: 'Q = ω<sub>0</sub>L/R 先求 ω<sub>0</sub>，再用 ω<sub>0</sub> = 1/√(LC) 求 C。B = R/L。',
      steps: [
        st('由 Q 求 ω<sub>0</sub>。', w0 + ' = QR/L = 50 × 4/0.025 = 8000 rad/s', 'Q = ω<sub>0</sub>L/R 移項。'),
        st('(a) 求 C。', 'C = ' + fr('1', w0 + '<sup>2</sup>L') + ' = ' + fr('1', '8000<sup>2</sup> × 0.025') + ' = <b>0.625 μF</b>', ''),
        st('(b) 頻寬。', 'B = R/L = 4/0.025 = <b>160 rad/s</b>', '也等於 ω<sub>0</sub>/Q = 8000/50。'),
        st('(b) 半功率頻率。', w1 + ' ≈ 8000 − 80 = <b>7920 rad/s</b>、' + w2 + ' ≈ 8000 + 80 = <b>8080 rad/s</b>', 'Q = 50 ≥ 10，可以用 ω<sub>0</sub> ∓ B/2（用 14.33 精確算是 7920.4、8080.4）。'),
        st('(c) 共振時的功率。', 'P = ' + fr('V<sub>m</sub><sup>2</sup>', '2R') + ' = ' + fr('100<sup>2</sup>', '8') + ' = <b>1.25 kW</b>', '式 14.30。'),
        st('(c) 半功率頻率時。', 'P = ' + fr('V<sub>m</sub><sup>2</sup>', '4R') + ' = <b>0.625 kW</b>', '剛好一半，所以叫半功率頻率。')
      ],
      ans: '(a) 0.625 μF (b) 7920 rad/s、8080 rad/s、160 rad/s (c) 1.25 kW、0.625 kW、0.625 kW' },
    { id: 'ex14-8', sec: '14.6', kind: 'ex', no: '14.8', title: '並聯 RLC：超高 Q',
      q: '圖 14.27 並聯 RLC 中 R = 8 kΩ、L = 0.2 mH、C = 8 μF。(a) 求 ω<sub>0</sub>、Q、B。(b) 求 ω<sub>1</sub>、ω<sub>2</sub>。(c) 求 ω<sub>0</sub>、ω<sub>1</sub>、ω<sub>2</sub> 時消耗的功率。',
      en: 'In the parallel RLC circuit of Fig. 14.27, let R = 8 kΩ, L = 0.2 mH, and C = 8 μF. (a) Calculate ω<sub>0</sub>, Q, and B. (b) Find ω<sub>1</sub> and ω<sub>2</sub>. (c) Determine the power dissipated at ω<sub>0</sub>, ω<sub>1</sub>, and ω<sub>2</sub>.',
      fig: F.f1427, cap: '圖 14.27（重畫）',
      idea: '並聯 RLC 是串聯的對偶：ω<sub>0</sub> 一樣是 1/√(LC)，但 Q = R/(ω<sub>0</sub>L) = ω<sub>0</sub>RC、B = 1/RC。',
      steps: [
        st('(a) 共振頻率。', w0 + ' = ' + fr('1', sq('0.2 × 10<sup>−3</sup> × 8 × 10<sup>−6</sup>')) + ' = ' + fr('10<sup>5</sup>', '4') + ' = <b>25 krad/s</b>', '跟串聯同一個公式。'),
        st('(a) 品質因數。', 'Q = ' + fr('R', w0 + 'L') + ' = ' + fr('8 × 10<sup>3</sup>', '25 × 10<sup>3</sup> × 0.2 × 10<sup>−3</sup>') + ' = <b>1600</b>', '並聯：R 越大 Q 越大（跟串聯相反）。'),
        st('(a) 頻寬。', 'B = ' + w0 + '/Q = <b>15.625 rad/s</b>', '也等於 1/RC = 1/(8000 × 8 × 10<sup>−6</sup>)。'),
        st('(b) 半功率頻率（高 Q）。', w1 + ' = 25,000 − 7.812 = <b>24,992 rad/s</b>、' + w2 + ' = 25,000 + 7.812 = <b>25,008 rad/s</b>', 'Q 很高，用 ω<sub>0</sub> ∓ B/2。'),
        st('(c) 共振時的電流。', 'Z = R = 8 kΩ；I<sub>o</sub> = ' + fr('10∠−90°', '8000') + ' = 1.25∠−90° mA', '共振時 LC 並聯像斷路，電流全部走 R。10 sin ωt = 10 cos(ωt − 90°)。'),
        st('(c) 共振時的功率。', 'P = ½|I<sub>o</sub>|<sup>2</sup>R = ½(1.25 × 10<sup>−3</sup>)<sup>2</sup>(8 × 10<sup>3</sup>) = <b>6.25 mW</b>', '或 V<sub>m</sub><sup>2</sup>/2R = 100/16000。'),
        st('(c) 半功率頻率時。', 'P = V<sub>m</sub><sup>2</sup>/4R = <b>3.125 mW</b>', '')
      ],
      ans: '(a) ω<sub>0</sub> = 25 krad/s、Q = 1600、B = 15.625 rad/s (b) 24,992 rad/s、25,008 rad/s (c) 6.25 mW、3.125 mW、3.125 mW' },
    { id: 'pp14-8', sec: '14.6', kind: 'pp', no: '14.8', title: '並聯 RLC 的五個數字',
      q: '並聯共振電路 R = 100 kΩ、L = 20 mH、C = 5 nF。求 ω<sub>0</sub>、ω<sub>1</sub>、ω<sub>2</sub>、Q、B。',
      en: 'A parallel resonant circuit has R = 100 kΩ, L = 20 mH, and C = 5 nF. Calculate ω<sub>0</sub>, ω<sub>1</sub>, ω<sub>2</sub>, Q, and B.',
      fig: F.fpar, cap: '照題意畫的並聯 RLC',
      hint: 'ω<sub>0</sub> = 1/√(LC)、B = 1/RC、Q = ω<sub>0</sub>/B。Q ≥ 10 就用 ω<sub>0</sub> ∓ B/2。',
      steps: [
        st('共振頻率。', w0 + ' = ' + fr('1', sq('20 × 10<sup>−3</sup> × 5 × 10<sup>−9</sup>')) + ' = <b>100 krad/s</b>', ''),
        st('頻寬。', 'B = ' + fr('1', 'RC') + ' = ' + fr('1', '10<sup>5</sup> × 5 × 10<sup>−9</sup>') + ' = <b>2 krad/s</b>', '並聯 RLC 的 B = 1/RC（式 14.46）。'),
        st('品質因數。', 'Q = ' + w0 + '/B = 100/2 = <b>50</b>', '或 ω<sub>0</sub>RC = 10<sup>5</sup> × 10<sup>5</sup> × 5 × 10<sup>−9</sup> = 50。'),
        st('半功率頻率。', w1 + ' ≈ 100 − 1 = <b>99 krad/s</b>、' + w2 + ' ≈ 100 + 1 = <b>101 krad/s</b>', 'Q = 50 ≥ 10（用 14.45 精確算 99.005、101.005）。')
      ],
      ans: 'ω<sub>0</sub> = 100 krad/s、ω<sub>1</sub> = 99 krad/s、ω<sub>2</sub> = 101 krad/s、Q = 50、B = 2 krad/s' },
    { id: 'ex14-9', sec: '14.6', kind: 'ex', no: '14.9', title: '不是標準 RLC 的共振',
      q: '求圖 14.28 電路的共振頻率。', en: 'Determine the resonant frequency of the circuit in Fig. 14.28.',
      fig: F.f1428, cap: '圖 14.28（重畫）：2 H 和 2 Ω 串聯成一支',
      idea: '共振的定義是「轉移函數（這裡是輸入導納）的虛部 = 0」。電感跟電阻串在同一支，不能直接用 1/√(LC)。',
      steps: [
        st('輸入導納。', 'Y = jω0.1 + ' + fr('1', '10') + ' + ' + fr('1', '2 + jω2'), '三支並聯，導納相加。'),
        st('把第三項有理化。', fr('1', '2 + jω2') + ' = ' + fr('2 − jω2', '4 + 4ω<sup>2</sup>') + ' ⟹ Y = 0.1 + jω0.1 + ' + fr('2 − jω2', '4 + 4ω<sup>2</sup>'), '分子分母同乘共軛 2 − jω2。'),
        st('虛部 = 0。', w0 + '·0.1 − ' + fr('2' + w0, '4 + 4' + w0 + '<sup>2</sup>') + ' = 0', ''),
        st('解。', '0.1(4 + 4' + w0 + '<sup>2</sup>) = 2 ⟹ 4 + 4' + w0 + '<sup>2</sup> = 20 ⟹ <b>' + w0 + ' = 2 rad/s</b>', '注意：1/√(LC) = 1/√0.2 = 2.24，不一樣。')
      ],
      ans: 'ω<sub>0</sub> = 2 rad/s' },
    { id: 'pp14-9', sec: '14.6', kind: 'pp', no: '14.9', title: '串一個電感再並聯 RC',
      q: '求圖 14.29 電路的共振頻率。', en: 'Calculate the resonant frequency of the circuit in Fig. 14.29.',
      fig: F.f1429, cap: '圖 14.29（重畫）：10 mH 串聯，後面是 0.5 mF 並聯 20 Ω',
      hint: '寫輸入阻抗 Z = jωL + R/(1 + jωRC)，令虛部 = 0。',
      steps: [
        st('輸入阻抗。', 'Z = jωL + ' + fr('R', '1 + jωRC') + ' = jωL + ' + fr('R(1 − jωRC)', '1 + ω<sup>2</sup>R<sup>2</sup>C<sup>2</sup>'), '並聯 RC 先有理化。'),
        st('虛部 = 0。', 'ωL − ' + fr('ωR<sup>2</sup>C', '1 + ω<sup>2</sup>R<sup>2</sup>C<sup>2</sup>') + ' = 0 ⟹ 1 + ω<sup>2</sup>R<sup>2</sup>C<sup>2</sup> = ' + fr('R<sup>2</sup>C', 'L'), '兩邊除以 ω。'),
        st('解 ω<sub>0</sub>。', w0 + '<sup>2</sup> = ' + fr('R<sup>2</sup>C/L − 1', 'R<sup>2</sup>C<sup>2</sup>') + ' = ' + fr('400 × 0.5 × 10<sup>−3</sup>/0.01 − 1', '400 × (0.5 × 10<sup>−3</sup>)<sup>2</sup>') + ' = ' + fr('19', '10<sup>−4</sup>') + ' = 1.9 × 10<sup>5</sup>', ''),
        st('開根號。', w0 + ' = √(1.9 × 10<sup>5</sup>) ≈ <b>435.9 rad/s</b>', '要 R<sup>2</sup>C/L &gt; 1 才會共振。')
      ],
      ans: 'ω<sub>0</sub> ≈ 435.9 rad/s' }
  ];
  window.__CH14EX = window.__CH14EX || { book: 'Alexander & Sadiku', items: [], autoAll: true };
  window.__CH14EX.items = window.__CH14EX.items.concat(items);
})();
