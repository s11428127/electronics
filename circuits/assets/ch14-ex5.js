/* ============================================================
   電路學 CH14 課本例題與練習題（14.9 尺度變換：Example 14.14、Practice 14.14；
   14.12 應用：Example 14.17–14.19、Practice 14.17–14.19）。14.10 PSpice（Ex 14.15、14.16）、14.11 MATLAB 不做。
   課本：Alexander & Sadiku, Ch.14（使用者 12/15 提供）。電路圖用 schem.js 重畫；數值 python 驗算。
   另外把圖掛到 window.__F14（給 ch14-part5.html 用）
   ============================================================ */
(function () {
  'use strict';
  const S = window.__SCH, K = window.__K13;
  if (!S || !K) return;
  const st = (t, eq, why) => ({ t, eq, why });
  const fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
  const G = (w, h, parts) => S.svg(w + 70, h, ['<g transform="translate(70,0)">'].concat(parts, ['</g>']));
  const out = (x, y1, y2, lab) => S.term(x, y1) + S.term(x, y2) + K.pm(x + 14, y1 + 18, y2 - 8, lab || 'v_o');
  /* 梯形濾波器：串聯 [R, L1, L2…]、並聯電容、負載電阻 */
  const ladder4 = (r, l1, l2, c1, c2, rl) => G(420, 150, [S.vs(20, 30, 130, 'v_s'), S.r(20, 30, 100, 30, r), S.w('100,30', '120,30'), S.c(120, 30, 120, 130, c1, { side: 'l' }), S.l(120, 30, 220, 30, l1), S.c(220, 30, 220, 130, c2, { side: 'l' }), S.l(220, 30, 320, 30, l2), S.r(320, 30, 320, 130, rl, { side: 'l' }), S.w('320,30', '360,30'), S.w('20,130', '360,130'), S.dot(120, 30), S.dot(220, 30), S.dot(320, 30), S.dot(120, 130), S.dot(220, 130), S.dot(320, 130), out(360, 30, 130)]);
  const F = window.__F14 = window.__F14 || {};
  F.b4n = ladder4('1 Ω', '1.848 H', '0.765 H', '0.765 F', '1.848 F', '1 Ω');
  F.b4s = ladder4('10 kΩ', '58.82 mH', '24.35 mH', '243.5 pF', '588.2 pF', '10 kΩ');
  F.b3 = G(380, 150, [S.vs(20, 30, 130, 'v_s'), S.r(20, 30, 100, 30, '1 Ω'), S.w('100,30', '120,30'), S.c(120, 30, 120, 130, '1 F', { side: 'l' }), S.l(120, 30, 220, 30, '2 H'), S.c(220, 30, 220, 130, '1 F', { side: 'l' }), S.w('220,30', '290,30'), S.r(290, 30, 290, 130, '1 Ω', { side: 'r' }), S.w('290,30', '330,30'), S.w('20,130', '330,130'), S.dot(120, 30), S.dot(220, 30), S.dot(290, 30), S.dot(120, 130), S.dot(220, 130), S.dot(290, 130), out(330, 30, 130)]);
  F.tuner = G(360, 150, [S.w('20,30', '230,30'), S.w('20,130', '230,130'), S.c(20, 30, 20, 130, 'C', { side: 'l' }), S.l(100, 30, 100, 130, 'L', { side: 'r' }), S.r(170, 30, 170, 130, 'R', { side: 'r' }), S.dot(100, 30), S.dot(170, 30), S.dot(100, 130), S.dot(170, 130), S.t(200, 145, 'R：放大器的輸入電阻', 'middle'), S.term(230, 30), S.term(230, 130), S.t(240, 84, '→ RF 放大器', 'start')]);
  F.xover = G(340, 185, [S.vs(20, 55, 155, 'V_s'), S.w('20,55', '60,55'), S.c(60, 55, 150, 55, 'C'), S.w('150,55', '190,55'), S.r(190, 55, 190, 155, 'R_1', { side: 'r' }),
    S.w('60,55', '60,25'), S.l(60, 25, 230, 25, 'L'), S.w('230,25', '290,25', '290,55'), S.r(290, 55, 290, 155, 'R_2', { side: 'r' }), S.w('20,155', '290,155'), S.dot(60, 55), S.dot(190, 155),
    S.t(190, 177, 'S₁ 高音 tweeter', 'middle'), S.t(290, 177, 'S₂ 低音 woofer', 'middle')]);
  F.bp = F.bp || '';

  const items = [
    { id: 'ex14-14', sec: '14.9', kind: 'ex', no: '14.14', title: '把正規化的 Butterworth 濾波器放大成實際元件',
      q: '圖 14.48(a) 是四階 Butterworth 低通濾波器，截止頻率 ω<sub>c</sub> = 1 rad/s。把它換成截止頻率 50 kHz、電阻都用 10 kΩ 的電路。',
      en: 'A fourth-order Butterworth low-pass filter is shown in Fig. 14.48(a). The filter is designed such that the cutoff frequency ω<sub>c</sub> = 1 rad/s. Scale the circuit for a cutoff frequency of 50 kHz using 10-kΩ resistors.',
      fig: F.b4n, cap: '圖 14.48(a)（重畫）：正規化（1 Ω、ω<sub>c</sub> = 1 rad/s）',
      idea: '要換截止頻率 → 頻率尺度 K<sub>f</sub>；要換電阻 → 大小尺度 K<sub>m</sub>。再用 R′ = K<sub>m</sub>R、L′ = (K<sub>m</sub>/K<sub>f</sub>)L、C′ = C/(K<sub>m</sub>K<sub>f</sub>)。',
      steps: [
        st('頻率尺度因子。', 'K<sub>f</sub> = ' + fr('ω′<sub>c</sub>', 'ω<sub>c</sub>') + ' = ' + fr('2π(50 × 10<sup>3</sup>)', '1') + ' = π × 10<sup>5</sup>', '截止頻率從 1 rad/s 搬到 2π × 50 k rad/s。'),
        st('大小尺度因子。', 'K<sub>m</sub> = ' + fr('R′', 'R') + ' = ' + fr('10 × 10<sup>3</sup>', '1') + ' = 10<sup>4</sup>', '1 Ω 的電阻換成 10 kΩ。'),
        st('兩個電感。', 'L′<sub>1</sub> = ' + fr('K<sub>m</sub>', 'K<sub>f</sub>') + 'L<sub>1</sub> = ' + fr('10<sup>4</sup>', 'π × 10<sup>5</sup>') + '(1.848) = <b>58.82 mH</b>；L′<sub>2</sub> = ' + fr('10<sup>4</sup>', 'π × 10<sup>5</sup>') + '(0.765) = <b>24.35 mH</b>', '式 14.86。'),
        st('兩個電容。', 'C′<sub>1</sub> = ' + fr('C<sub>1</sub>', 'K<sub>m</sub>K<sub>f</sub>') + ' = ' + fr('0.765', 'π × 10<sup>9</sup>') + ' = <b>243.5 pF</b>；C′<sub>2</sub> = ' + fr('1.848', 'π × 10<sup>9</sup>') + ' = <b>588.2 pF</b>', '電容要除以兩個因子。'),
        st('畫出來。', F.b4s, '圖 14.48(b)：轉移函數的形狀不變，只是搬到 50 kHz。')
      ],
      ans: 'K<sub>f</sub> = π × 10<sup>5</sup>、K<sub>m</sub> = 10<sup>4</sup>：電阻 10 kΩ、L′<sub>1</sub> = 58.82 mH、L′<sub>2</sub> = 24.35 mH、C′<sub>1</sub> = 243.5 pF、C′<sub>2</sub> = 588.2 pF',
      note: '課本圖 14.48(b) 的第二個電感標成「24.35 H」，內文算的是 24.35 mH（10<sup>4</sup> × 0.765/(π × 10<sup>5</sup>)），應該是 mH。' },
    { id: 'pp14-14', sec: '14.9', kind: 'pp', no: '14.14', title: '三階 Butterworth：指定電容',
      q: '圖 14.49 是正規化到 ω<sub>c</sub> = 1 rad/s 的三階 Butterworth 濾波器。把它換成截止頻率 10 kHz，電容都用 15 nF。',
      en: 'A third-order Butterworth filter normalized to ω<sub>c</sub> = 1 rad/s is shown in Fig. 14.49. Scale the circuit to a cutoff frequency of 10 kHz. Use 15-nF capacitors.',
      fig: F.b3, cap: '圖 14.49（重畫）',
      hint: 'K<sub>f</sub> = 2π × 10<sup>4</sup>；由 C′ = C/(K<sub>m</sub>K<sub>f</sub>) = 15 nF 反求 K<sub>m</sub>。',
      steps: [
        st('頻率尺度。', 'K<sub>f</sub> = 2π(10 × 10<sup>3</sup>) = 6.283 × 10<sup>4</sup>', ''),
        st('用電容反求 K<sub>m</sub>。', '15 × 10<sup>−9</sup> = ' + fr('1', 'K<sub>m</sub>(6.283 × 10<sup>4</sup>)') + ' ⟹ K<sub>m</sub> = 1061', '題目指定電容的值，K<sub>m</sub> 就被決定了。'),
        st('電阻。', 'R′ = K<sub>m</sub>(1 Ω) = <b>1.061 kΩ</b>（兩個都是）', ''),
        st('電感。', 'L′ = ' + fr('K<sub>m</sub>', 'K<sub>f</sub>') + '(2) = ' + fr('1061', '6.283 × 10<sup>4</sup>') + '(2) = <b>33.77 mH</b>', '')
      ],
      ans: 'R′<sub>1</sub> = R′<sub>2</sub> = 1.061 kΩ、C′<sub>1</sub> = C′<sub>2</sub> = 15 nF、L′ = 33.77 mH' },
    { id: 'ex14-17', sec: '14.12r', kind: 'ex', no: '14.17', title: 'AM 收音機的調諧電路',
      q: '圖 14.63 是 AM 收音機的調諧（共振）電路，L = 1 μH。要讓共振頻率能從 AM 頻帶的一端調到另一端，C 的範圍要多大？',
      en: 'The resonant or tuner circuit of an AM radio is portrayed in Fig. 14.63. Given that L = 1 μH, what must be the range of C to have the resonant frequency adjustable from one end of the AM band to another?',
      fig: F.tuner, cap: '圖 14.63（重畫）：並聯共振',
      idea: 'AM 頻帶 540～1600 kHz。並聯共振 ω<sub>0</sub> = 1/√(LC) → C = 1/(4π<sup>2</sup>f<sub>0</sub><sup>2</sup>L)，兩端各算一次。',
      steps: [
        st('移項。', 'ω<sub>0</sub> = 2πf<sub>0</sub> = ' + fr('1', '√(LC)') + ' ⟹ C = ' + fr('1', '4π<sup>2</sup>f<sub>0</sub><sup>2</sup>L'), '並聯共振（14.6），跟串聯同一個公式。'),
        st('高頻那一端 1600 kHz。', 'C<sub>1</sub> = ' + fr('1', '4π<sup>2</sup> × 1600<sup>2</sup> × 10<sup>6</sup> × 10<sup>−6</sup>') + ' = <b>9.9 nF</b>', '頻率高 → C 小。'),
        st('低頻那一端 540 kHz。', 'C<sub>2</sub> = ' + fr('1', '4π<sup>2</sup> × 540<sup>2</sup> × 10<sup>6</sup> × 10<sup>−6</sup>') + ' = <b>86.9 nF</b>', ''),
        st('結論。', 'C 要能從 9.9 nF 調到 86.9 nF（可變電容）', '轉旋鈕就是在轉這顆可變電容。')
      ],
      ans: 'C 從 9.9 nF 到 86.9 nF' },
    { id: 'pp14-17', sec: '14.12r', kind: 'pp', no: '14.17', title: 'FM 收音機的調諧電路',
      q: 'FM 收音機接收 88～108 MHz。調諧電路是並聯 RLC，電感 4 μH。可變電容的範圍要多大才能涵蓋整個頻帶？',
      en: 'For an FM radio receiver, the incoming wave is in the frequency range from 88 to 108 MHz. The tuner circuit is a parallel RLC circuit with a 4-μH coil. Calculate the range of the variable capacitor necessary to cover the entire band.',
      fig: F.tuner, cap: '並聯調諧電路（同圖 14.63）',
      hint: 'C = 1/(4π<sup>2</sup>f<sub>0</sub><sup>2</sup>L)，兩端各代一次。',
      steps: [
        st('108 MHz。', 'C = ' + fr('1', '4π<sup>2</sup>(108 × 10<sup>6</sup>)<sup>2</sup>(4 × 10<sup>−6</sup>)') + ' = <b>0.543 pF</b>', ''),
        st('88 MHz。', 'C = ' + fr('1', '4π<sup>2</sup>(88 × 10<sup>6</sup>)<sup>2</sup>(4 × 10<sup>−6</sup>)') + ' = <b>0.818 pF</b>', 'FM 頻率比 AM 高一百倍，電容小到 pF。')
      ],
      ans: '0.543 pF 到 0.818 pF' },
    { id: 'ex14-18', sec: '14.12t', kind: 'ex', no: '14.18', title: '按鍵電話的帶通濾波器 BP2',
      q: '用電話電路標準的 600 Ω 電阻和串聯 RLC，設計圖 14.65 裡的帶通濾波器 BP2。',
      en: 'Using the standard 600-Ω resistor used in telephone circuits and a series RLC circuit, design the band-pass filter BP2 in Fig. 14.65.',
      fig: F.bp, cap: '帶通濾波器（圖 14.35 的形式）',
      idea: 'BP2 要讓 770 Hz 過、擋住隔壁的 697 Hz 和 852 Hz：中心 770 Hz、頻寬就取兩個鄰居的距離。',
      steps: [
        st('頻寬。', 'B = 2π(f<sub>2</sub> − f<sub>1</sub>) = 2π(852 − 697) = 973.89 rad/s', 'BP2 通過 697～852 Hz 之間、中心 770 Hz。'),
        st('L。', 'L = ' + fr('R', 'B') + ' = ' + fr('600', '973.89') + ' = <b>0.616 H</b>', '串聯 RLC 的 B = R/L（式 14.39）。'),
        st('C。', 'C = ' + fr('1', '4π<sup>2</sup>f<sub>0</sub><sup>2</sup>L') + ' = ' + fr('1', '4π<sup>2</sup> × 770<sup>2</sup> × 0.616') + ' = <b>69.36 nF</b>', '式 14.27。')
      ],
      ans: 'L = 0.616 H、C = 69.36 nF（R = 600 Ω）' },
    { id: 'pp14-18', sec: '14.12t', kind: 'pp', no: '14.18', title: '按鍵電話的帶通濾波器 BP6',
      q: '重做 Example 14.18，設計帶通濾波器 BP6。',
      en: 'Repeat Example 14.18 for band-pass filter BP6.',
      fig: F.bp, cap: '帶通濾波器（圖 14.35 的形式）',
      hint: 'BP6 是 1336 Hz；鄰居是 1209 Hz 和 1477 Hz。',
      steps: [
        st('頻寬。', 'B = 2π(1477 − 1209) = 1683.9 rad/s', ''),
        st('L。', 'L = 600/1683.9 = <b>356 mH</b>', ''),
        st('C。', 'C = ' + fr('1', '4π<sup>2</sup> × 1336<sup>2</sup> × 0.3563') + ' = <b>39.83 nF</b>', '')
      ],
      ans: 'L = 356 mH、C = 39.83 nF' },
    { id: 'ex14-19', sec: '14.12x', kind: 'ex', no: '14.19', title: '分頻網路',
      q: '圖 14.66 的分頻網路中，每個喇叭都當成 6 Ω 的電阻。分頻點 2.5 kHz，求 C、L。',
      en: 'In the crossover network of Fig. 14.66, suppose each speaker acts as a 6-Ω resistance. Find C and L if the crossover frequency is 2.5 kHz.',
      fig: F.xover, cap: '圖 14.66(b)（重畫）：上面高通 RC、下面低通 RL',
      idea: '高音喇叭那一路是 RC 高通（ω<sub>c</sub> = 1/R<sub>1</sub>C），低音那一路是 RL 低通（ω<sub>c</sub> = R<sub>2</sub>/L），兩個截止頻率都設在分頻點。',
      steps: [
        st('高通：求 C。', 'ω<sub>c</sub> = 2πf<sub>c</sub> = ' + fr('1', 'R<sub>1</sub>C') + ' ⟹ C = ' + fr('1', '2π × 2.5 × 10<sup>3</sup> × 6') + ' = <b>10.61 μF</b>', 'H<sub>1</sub> = jωR<sub>1</sub>C/(1 + jωR<sub>1</sub>C)（式 14.87）。'),
        st('低通：求 L。', 'ω<sub>c</sub> = ' + fr('R<sub>2</sub>', 'L') + ' ⟹ L = ' + fr('6', '2π × 2.5 × 10<sup>3</sup>') + ' = <b>382 μH</b>', 'H<sub>2</sub> = R<sub>2</sub>/(R<sub>2</sub> + jωL)（式 14.88）。')
      ],
      ans: 'C = 10.61 μF、L = 382 μH' },
    { id: 'pp14-19', sec: '14.12x', kind: 'pp', no: '14.19', title: '分頻網路：由 C 求分頻點',
      q: '如果圖 14.66 的兩個喇叭都是 8 Ω、C = 10 μF，求 L 和分頻頻率。',
      en: 'If each speaker in Fig. 14.66 has an 8-Ω resistance and C = 10 μF, find L and the crossover frequency.',
      fig: F.xover, cap: '圖 14.66(b)（重畫）',
      hint: '先由高通 f<sub>c</sub> = 1/(2πR<sub>1</sub>C) 求分頻點，再讓低通 R<sub>2</sub>/L 一樣。',
      steps: [
        st('分頻頻率。', 'f<sub>c</sub> = ' + fr('1', '2π × 8 × 10 × 10<sup>−6</sup>') + ' = <b>1.989 kHz</b>', ''),
        st('L。', 'L = ' + fr('R<sub>2</sub>', '2πf<sub>c</sub>') + ' = ' + fr('8', '2π × 1989') + ' = <b>0.64 mH</b>', '其實就是 L = R<sup>2</sup>C = 64 × 10 μ = 0.64 mH。')
      ],
      ans: 'L = 0.64 mH、f<sub>c</sub> = 1.989 kHz' }
  ];
  window.__CH14EX = window.__CH14EX || { book: 'Alexander & Sadiku', items: [], autoAll: true };
  window.__CH14EX.items = window.__CH14EX.items.concat(items);
})();
