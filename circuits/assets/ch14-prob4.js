/* ============================================================
   電路學 CH14 章末練習題（第 4 份，12/15）：14.8 主動濾波器、14.9 尺度變換、14.12 應用、Comprehensive Problems
   跳過：e⁷d 14.63、14.67～14.70、14.72、14.94～14.96；14.10 PSpice 整節（14.84～14.92）；小筆電 14.104。
   電路圖用 schem.js 重畫；數值 python 驗算。要在 ch14-prob3.js 後面載入（借用 __F14P 的圖 14.79、14.85）。
   ============================================================ */
(function () {
  'use strict';
  const S = window.__SCH, K = window.__K13;
  if (!S || !K) return;
  const P = window.__F14P || {};
  const st = (t, eq, why) => ({ t, eq, why });
  const fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
  const sq = x => '<span class="rt">√<span class="sq">' + x + '</span></span>';
  const G = (w, h, parts) => S.svg(w + 60, h, ['<g transform="translate(60,0)">'].concat(parts, ['</g>']));
  const T = (x, y, s, a, fs) => S.t(x, y, s, a || 'middle', ' font-size="' + (fs || 11) + '"');
  const out = (x, y1, y2, lab) => S.term(x, y1) + S.term(x, y2) + K.pm(x + 14, y1 + 18, y2 - 8, lab || 'V_o');
  const it = (no, sec, title, o) => Object.assign({ id: 'p14-' + no, sec, kind: 'pp', tag: 'Problem 14.' + no, title }, o);
  const w0 = 'ω<sub>0</sub>', Km = 'K<sub>m</sub>', Kf = 'K<sub>f</sub>';

  /* 電壓隨耦器前面接 RC（圖 14.90）：se＝串聯元件、sh＝並聯元件 */
  function follow(se, sh, dy) {
    const y = dy || 0, Y = v => v + y;
    return [S.term(20, Y(48)), S.term(20, Y(120)), T(14, Y(86), 'v_i', 'end'), se(20, Y(48), 110, Y(48)), S.w('110,' + Y(48), '150,' + Y(48)), sh(110, Y(48), 110, Y(120)), S.dot(110, Y(48)), S.dot(110, Y(120)),
      S.opamp(150, Y(60), { plusTop: true }), S.w('150,' + Y(72), '140,' + Y(72), '140,' + Y(100), '222,' + Y(100), '222,' + Y(60)), S.w('206,' + Y(60), '250,' + Y(60)), S.dot(222, Y(60)),
      S.w('20,' + Y(120), '250,' + Y(120)), S.term(250, Y(60)), S.term(250, Y(120)), K.pm(262, Y(74), Y(114), 'v_o')].join('');
  }
  /* 反相放大器（同 ch14-ex4.js 的 inv） */
  function inv(x0, y, xo, inEls, fbEls) {
    const nx = xo - 16, yt = y - 12, ox = xo + 56, fx = ox + 16;
    let s = S.opamp(xo, y) + S.w(nx + ',' + yt, xo + ',' + yt) + S.w(xo + ',' + (y + 12), (xo - 8) + ',' + (y + 12), (xo - 8) + ',' + (y + 24)) + S.gnd(xo - 8, y + 24) + S.w(ox + ',' + y, fx + ',' + y);
    s += inEls(x0, nx, yt) + S.dot(nx, yt) + fbEls(nx, fx, yt, y);
    return { s, out: fx };
  }
  const fbRC = (lr, lc) => (nx, fx, yt, y) => S.w(nx + ',' + yt, nx + ',' + (yt - 78)) + S.r(nx, yt - 34, fx, yt - 34, lr) + S.c(nx, yt - 78, fx, yt - 78, lc) + S.w(fx + ',' + (yt - 78), fx + ',' + y) + S.dot(nx, yt - 34) + S.dot(fx, yt - 34) + S.dot(fx, y);
  const F = {};
  F.f1490 = G(300, 300, [follow((a, b, c, d) => S.r(a, b, c, d, 'R'), (a, b, c, d) => S.c(a, b, c, d, 'C', { side: 'l' })), T(140, 142, '(a)'),
    follow((a, b, c, d) => S.c(a, b, c, d, 'C'), (a, b, c, d) => S.r(a, b, c, d, 'R', { side: 'l' }), 150), T(140, 292, '(b)')]);
  (function () {
    const a = inv(20, 130, 170, (x0, nx, yt) => S.r(x0, yt, x0 + 70, yt, 'R_i') + S.c(x0 + 70, yt, nx, yt, 'C_i'), fbRC('R_f', 'C_f'));
    F.f1491 = G(300, 175, [S.term(20, 118), T(14, 112, 'v_i', 'end'), a.s, S.w(a.out + ',130', (a.out + 22) + ',130'), S.term(a.out + 22, 130), T(a.out + 28, 124, 'v_o', 'start')]);
    const b = inv(20, 120, 110, (x0, nx, yt) => S.r(x0, yt, nx, yt, '1 Ω'), fbRC('2 Ω', '1 F'));
    F.f1499 = G(240, 165, [S.term(20, 108), T(14, 102, 'V_i', 'end'), b.s, S.w(b.out + ',120', (b.out + 22) + ',120'), S.term(b.out + 22, 120), T(b.out + 28, 114, 'V_o', 'start')]);
  })();
  F.f1492 = G(300, 150, [S.term(20, 48), S.term(20, 130), T(14, 90, 'v_i', 'end'), S.c(20, 48, 100, 48, 'C'), S.w('100,48', '150,48'), S.r(100, 48, 100, 130, 'R', { side: 'l' }), S.dot(100, 48), S.dot(100, 130),
    S.opamp(150, 60, { plusTop: true }), S.w('150,72', '140,72', '140,96'), S.r(140, 96, 140, 130, 'R_i', { side: 'l' }), S.r(140, 96, 222, 96, 'R_f', { side: 'b' }), S.w('222,96', '222,60'), S.dot(140, 96), S.dot(222, 60), S.dot(140, 130),
    S.w('206,60', '250,60'), S.w('20,130', '250,130'), S.term(250, 60), S.term(250, 130), K.pm(262, 74, 124, 'v_o')]);
  F.f1493 = G(300, 185, [S.term(20, 88), T(14, 92, 'v_s', 'end'), S.w('20,88', '30,88', '30,112'), S.r(30, 88, 120, 88, 'R_1'), S.w('120,88', '150,88'), S.dot(120, 88), S.dot(30, 88),
    S.w('120,88', '120,20'), S.r(120, 20, 230, 20, 'R_2'), S.c(120, 54, 230, 54, 'C'), S.dot(120, 54), S.dot(230, 54), S.w('230,20', '230,100'),
    S.r(30, 112, 120, 112, 'R_3', { side: 'b' }), S.w('120,112', '150,112'), S.r(120, 112, 120, 160, 'R_4', { side: 'r' }), S.gnd(120, 160), S.dot(120, 112),
    S.opamp(150, 100), S.w('206,100', '260,100'), S.dot(230, 100), S.term(260, 100), T(266, 104, 'v_o', 'start')]);
  F.f1496 = G(320, 165, [S.term(20, 60), S.term(20, 140), K.ia(24, 62, 104, 'Z_in(s)'), S.r(20, 60, 90, 60, '5 Ω'), S.w('90,60', '90,28'), S.r(90, 28, 190, 28, '4 Ω'), S.w('190,28', '190,60'),
    S.w('90,60', '90,96'), S.dvsh(90, 190, 96, ''), T(140, 128, '3V_o'), S.w('190,60', '190,96'), S.dot(90, 60), S.dot(190, 60), S.c(190, 60, 270, 60, '0.1 F'), S.l(270, 60, 270, 140, '2 H', { side: 'l' }),
    S.w('20,140', '270,140'), K.pm(284, 76, 132, 'V_o')]);
  F.f1497 = G(290, 140, [S.term(20, 30), S.term(20, 120), T(12, 34, 'a', 'end'), T(12, 124, 'b', 'end'), S.w('20,30', '60,30'), S.c(60, 30, 60, 120, '0.5 F', { side: 'r' }), K.iv(48, 42, 66, 'I_x'), S.l(60, 30, 160, 30, '1 H'),
    S.w('160,30', '240,30'), S.r(160, 30, 160, 120, '2 Ω', { side: 'r' }), S.dis(240, 30, 120, '0.5I_x', { side: 'r' }), S.w('20,120', '240,120'), S.dot(60, 30), S.dot(60, 120), S.dot(160, 30), S.dot(160, 120)]);
  F.f1498 = G(270, 150, [S.term(20, 40), S.term(20, 130), K.ia(22, 58, 112, 'Z(s)'), S.w('20,40', '230,40'), S.c(70, 40, 70, 130, 'C', { side: 'r' }), S.r(150, 40, 150, 85, 'R', { side: 'r' }), S.l(150, 85, 150, 130, 'L', { side: 'r' }),
    S.r(230, 40, 230, 130, 'G', { side: 'r' }), S.w('20,130', '230,130'), S.dot(70, 40), S.dot(150, 40), S.dot(70, 130), S.dot(150, 130)]);
  F.f14100 = G(320, 150, [S.vs(20, 58, 140, 'v_s'), S.r(20, 58, 100, 58, '10 kΩ', { side: 'b' }), S.r(100, 58, 170, 58, '20 kΩ', { side: 'b' }), S.w('170,58', '200,58'), S.c(170, 58, 170, 140, '5 μF', { side: 'l' }),
    S.w('100,58', '100,20'), S.c(100, 20, 270, 20, '1 μF'), S.w('270,20', '270,70'), S.dot(100, 58), S.dot(170, 58), S.dot(170, 140),
    S.opamp(200, 70, { plusTop: true }), S.w('200,82', '190,82', '190,108', '270,108', '270,70'), S.w('256,70', '300,70'), S.dot(270, 70), S.term(300, 70), T(306, 74, 'v_o', 'start'), S.w('20,140', '300,140'), S.term(300, 140)]);
  F.f14107 = G(280, 170, [S.vs(20, 30, 150, 'V_s'), S.w('20,30', '230,30'), S.w('20,150', '230,150'), S.r(110, 30, 110, 90, 'R', { side: 'l' }), S.c(110, 90, 110, 150, 'C', { side: 'l' }),
    S.c(230, 30, 230, 90, 'C', { side: 'r' }), S.r(230, 90, 230, 150, 'R', { side: 'r' }), S.dot(110, 30), S.dot(110, 150), S.term(110, 90), S.term(230, 90), T(126, 94, '+', 'middle', 13), T(170, 94, 'V_o', 'middle', 12), T(214, 94, '−', 'middle', 13)]);
  F.f14109 = G(320, 150, [S.vs(20, 40, 130, 'V_i'), S.r(20, 40, 90, 40, 'R_i'), S.c(90, 40, 160, 40, 'C_1'), S.c(160, 40, 240, 40, 'C_2'), S.l(160, 40, 160, 130, 'L', { side: 'r' }), S.r(240, 40, 240, 130, 'R_L', { side: 'l' }),
    S.w('240,40', '280,40'), S.w('20,130', '280,130'), S.dot(160, 40), S.dot(160, 130), S.dot(240, 40), S.dot(240, 130), out(280, 40, 130), T(80, 146, '放大器', 'middle', 10), T(240, 146, '高音喇叭', 'middle', 10)]);
  F.f14110 = G(320, 140, [S.vs(20, 30, 120, 'V_s'), S.r(20, 30, 90, 30, 'R_s'), S.r(90, 30, 170, 30, 'R'), S.w('170,30', '280,30'), S.c(170, 30, 170, 120, 'C', { side: 'l' }), S.r(240, 30, 240, 120, 'R_L', { side: 'l' }),
    S.w('20,120', '280,120'), S.dot(170, 30), S.dot(170, 120), S.dot(240, 30), S.dot(240, 120), out(280, 30, 120)]);
  F.f14111 = G(260, 150, [S.term(20, 70), S.term(20, 140), K.pm(8, 82, 132, 'V_i'), S.w('20,70', '40,70'), S.r(40, 70, 140, 70, 'R_1', { side: 'b' }), S.w('40,70', '40,30'), S.c(40, 30, 140, 30, 'C'), S.w('140,30', '140,70'),
    S.dot(40, 70), S.w('140,70', '220,70'), S.r(190, 70, 190, 140, 'R_2', { side: 'l' }), S.dot(140, 70), S.dot(190, 70), S.dot(190, 140), S.w('20,140', '220,140'), out(220, 70, 140)]);

  const items = [
    /* ---------- 14.8 主動濾波器 ---------- */
    it(60, '14.8', '寫出高通的轉移函數', { q: '求通帶增益 10、截止頻率 50 rad/s 的高通濾波器轉移函數。', en: 'Obtain the transfer function of a high-pass filter with a passband gain of 10 and a cutoff frequency of 50 rad/s.',
      steps: [st('Step 1　一階高通的樣子。', 'H(s) = K·' + fr('s', 's + ω<sub>c</sub>'), 's → ∞ 時 H → K（通帶增益），s = jω<sub>c</sub> 時大小掉到 K/√2。'),
        st('Step 2　代數字。', 'H(s) = <b>' + fr('10s', 's + 50') + '</b>', '用反相放大器做的話前面多一個負號：−10s/(s + 50)。')],
      ans: 'H(s) = 10s/(s + 50)（反相放大器做法是 −10s/(s + 50)）' }),
    it(61, '14.8', '兩個隨耦器濾波器', { q: '求圖 14.90 兩個主動濾波器的轉移函數。', en: 'Find the transfer function for each of the active filters in Fig. 14.90.',
      fig: F.f1490, cap: '圖 14.90 重畫：運算放大器接成電壓隨耦器（增益 1）', hint: '隨耦器不吃電流，RC 分壓不受影響；v<sub>o</sub> = v<sub>+</sub>。',
      steps: [st('(a) R 串、C 並。', 'v<sub>o</sub> = v<sub>+</sub> = ' + fr('1/(jωC)', 'R + 1/(jωC)') + 'v<sub>i</sub> ⟹ H = <b>' + fr('1', '1 + jωRC') + '</b>', '低通。'),
        st('(b) C 串、R 並。', 'H = ' + fr('R', 'R + 1/(jωC)') + ' = <b>' + fr('jωRC', '1 + jωRC') + '</b>', '高通。')],
      ans: '(a) H = 1/(1 + jωRC)（低通） (b) H = jωRC/(1 + jωRC)（高通）' }),
    it(62, '14.8', '高通在三個頻率的輸出', { q: '圖 14.90(b) 的濾波器 3 dB 截止頻率 1 kHz。輸入接 120 mV 的可變頻率訊號，求下列頻率的輸出電壓：(a) 200 Hz (b) 2 kHz (c) 10 kHz。',
      en: 'The filter in Fig. 14.90(b) has a 3-dB cutoff frequency at 1 kHz. If its input is connected to a 120-mV variable frequency signal, find the output voltage at: (a) 200 Hz (b) 2 kHz (c) 10 kHz',
      fig: F.f1490, cap: '用 (b)：高通',
      steps: [st('Step 1　大小公式。', '|H| = ' + fr('f/f<sub>c</sub>', sq('1 + (f/f<sub>c</sub>)<sup>2</sup>')), '把 ωRC 寫成 f/f<sub>c</sub>。'),
        st('(a) 200 Hz。', '|H| = 0.2/√1.04 = 0.1961 ⟹ V<sub>o</sub> = <b>23.53 mV</b>', '遠低於截止，被擋掉大部分。'),
        st('(b) 2 kHz。', '|H| = 2/√5 = 0.8944 ⟹ V<sub>o</sub> = <b>107.3 mV</b>', ''),
        st('(c) 10 kHz。', '|H| = 10/√101 = 0.9950 ⟹ V<sub>o</sub> = <b>119.4 mV</b>', '幾乎全部通過。')],
      ans: '(a) 23.53 mV (b) 107.3 mV (c) 119.4 mV' }),
    it(64, '14.8', '反相放大器做的濾波器', { q: '求圖 14.91 主動濾波器的轉移函數。它是哪一種濾波器？', en: 'Obtain the transfer function of the active filter in Fig. 14.91. What kind of filter is it?',
      fig: F.f1491, cap: '圖 14.91 重畫', hint: '反相放大器 H = −Z<sub>f</sub>/Z<sub>i</sub>。',
      steps: [st('Step 1　兩個阻抗。', 'Z<sub>i</sub> = R<sub>i</sub> + ' + fr('1', 'jωC<sub>i</sub>') + ' = ' + fr('1 + jωR<sub>i</sub>C<sub>i</sub>', 'jωC<sub>i</sub>') + '；Z<sub>f</sub> = ' + fr('R<sub>f</sub>', '1 + jωR<sub>f</sub>C<sub>f</sub>'), ''),
        st('Step 2　H。', 'H = −' + fr('Z<sub>f</sub>', 'Z<sub>i</sub>') + ' = <b>' + fr('−jωC<sub>i</sub>R<sub>f</sub>', '(1 + jωR<sub>f</sub>C<sub>f</sub>)(1 + jωR<sub>i</sub>C<sub>i</sub>)') + '</b>', ''),
        st('Step 3　看兩端。', 'ω → 0：H → 0（C<sub>i</sub> 斷路）；ω → ∞：H → 0（C<sub>f</sub> 短路） ⟹ <b>帶通</b>', '低頻、高頻都被擋，中間通過。')],
      ans: 'H = −jωC<sub>i</sub>R<sub>f</sub>/[(1 + jωR<sub>f</sub>C<sub>f</sub>)(1 + jωR<sub>i</sub>C<sub>i</sub>)]，帶通濾波器' }),
    it(65, '14.8', '非反相高通', { q: '圖 14.92 是高通濾波器，證明轉移函數 H(ω) = (1 + R<sub>f</sub>/R<sub>i</sub>)·jωRC/(1 + jωRC)。',
      en: 'A high-pass filter is shown in Fig. 14.92. Show that the transfer function is H(ω) = (1 + R<sub>f</sub>/R<sub>i</sub>)·jωRC/(1 + jωRC).',
      fig: F.f1492, cap: '圖 14.92 重畫',
      steps: [st('Step 1　非反相端電壓。', 'V<sub>+</sub> = ' + fr('R', 'R + 1/(jωC)') + 'V<sub>i</sub> = ' + fr('jωRC', '1 + jωRC') + 'V<sub>i</sub>', '+ 端不吃電流，C、R 單純分壓。'),
        st('Step 2　非反相放大器。', 'V<sub>o</sub> = (1 + ' + fr('R<sub>f</sub>', 'R<sub>i</sub>') + ')V<sub>+</sub>', ''),
        st('Step 3　合起來。', 'H = (1 + ' + fr('R<sub>f</sub>', 'R<sub>i</sub>') + ')' + fr('jωRC', '1 + jωRC'), '高頻增益 1 + R<sub>f</sub>/R<sub>i</sub>，轉角 1/RC。')],
      ans: 'H(ω) = (1 + R<sub>f</sub>/R<sub>i</sub>)·jωRC/(1 + jωRC)（得證）' }),
    it(66, '14.8', '「萬用」一階濾波器', { q: '圖 14.93 是「萬用」一階濾波器。(a) 證明 H(s) = [R<sub>4</sub>/(R<sub>3</sub> + R<sub>4</sub>)]·[s + (1/R<sub>1</sub>C)(R<sub>1</sub>/R<sub>2</sub> − R<sub>3</sub>/R<sub>4</sub>)]/(s + 1/R<sub>2</sub>C)。(b) 要當高通需要什麼條件？(c) 要當低通需要什麼條件？',
      en: 'A “general” first-order filter is shown in Fig. 14.93. (a) Show that the transfer function is H(s) = R<sub>4</sub>/(R<sub>3</sub> + R<sub>4</sub>) × [s + (1/R<sub>1</sub>C)(R<sub>1</sub>/R<sub>2</sub> − R<sub>3</sub>/R<sub>4</sub>)]/(s + 1/R<sub>2</sub>C), s = jω. (b) What condition must be satisfied for the circuit to operate as a high-pass filter? (c) What condition must be satisfied for the circuit to operate as a low-pass filter?',
      fig: F.f1493, cap: '圖 14.93 重畫',
      steps: [st('Step 1　+ 端。', 'V<sub>+</sub> = aV<sub>s</sub>，a = ' + fr('R<sub>4</sub>', 'R<sub>3</sub> + R<sub>4</sub>') + '；虛短路 V<sub>−</sub> = aV<sub>s</sub>', ''),
        st('Step 2　− 端 KCL。', fr('V<sub>s</sub> − aV<sub>s</sub>', 'R<sub>1</sub>') + ' = (aV<sub>s</sub> − V<sub>o</sub>)(' + fr('1', 'R<sub>2</sub>') + ' + sC)', '回授是 R<sub>2</sub> ∥ C。'),
        st('Step 3　解 V<sub>o</sub>。', 'H = a·' + fr('s + 1/(R<sub>2</sub>C) − (1 − a)/(aR<sub>1</sub>C)', 's + 1/(R<sub>2</sub>C)'), '(1 − a)/a = R<sub>3</sub>/R<sub>4</sub>。'),
        st('Step 4　整理。', 'H = ' + fr('R<sub>4</sub>', 'R<sub>3</sub> + R<sub>4</sub>') + '·' + fr('s + (1/R<sub>1</sub>C)(R<sub>1</sub>/R<sub>2</sub> − R<sub>3</sub>/R<sub>4</sub>)', 's + 1/R<sub>2</sub>C'), '1/(R<sub>2</sub>C) − R<sub>3</sub>/(R<sub>4</sub>R<sub>1</sub>C) 提出 1/(R<sub>1</sub>C)。'),
        st('(b) 高通。', '分子只剩 s ⟹ <b>R<sub>1</sub>/R<sub>2</sub> = R<sub>3</sub>/R<sub>4</sub></b>', 'H = a·s/(s + 1/R<sub>2</sub>C)。'),
        st('(c) 低通。', '分子沒有 s ⟹ <b>R<sub>4</sub> = 0</b>（+ 端接地）⟹ H = ' + fr('−1/(R<sub>1</sub>C)', 's + 1/(R<sub>2</sub>C)'), 'R<sub>4</sub> → 0 時 a·s → 0，a·R<sub>3</sub>/R<sub>4</sub> → 1；就是 Example 14.12 的反相低通。')],
      ans: '(a) 得證 (b) R<sub>1</sub>/R<sub>2</sub> = R<sub>3</sub>/R<sub>4</sub> (c) R<sub>4</sub> = 0（+ 端接地，R<sub>3</sub> 沒作用），H = −(1/R<sub>1</sub>C)/(s + 1/R<sub>2</sub>C)' }),
    /* ---------- 14.9 尺度變換 ---------- */
    it(71, '14.9', '縮放成 1 H、1 F', { q: '對圖 14.79 的電路做大小和頻率尺度變換，讓電感和電容變成 1 H 和 1 F。', en: 'Use magnitude and frequency scaling on the circuit of Fig. 14.79 to obtain an equivalent circuit in which the inductor and capacitor have magnitude 1 H and 1 F respectively.',
      fig: P.f1479, cap: '圖 14.79 重畫（L = 40 mH、C = 1 μF、R = 50 Ω）', hint: 'L′ = (K<sub>m</sub>/K<sub>f</sub>)L、C′ = C/(K<sub>m</sub>K<sub>f</sub>)，兩條方程式解兩個未知數。',
      steps: [st('Step 1　電感。', '1 = ' + fr(Km, Kf) + ' × 0.04 ⟹ ' + fr(Km, Kf) + ' = 25', ''),
        st('Step 2　電容。', '1 = ' + fr('10<sup>−6</sup>', Km + Kf) + ' ⟹ ' + Km + Kf + ' = 10<sup>−6</sup>', ''),
        st('Step 3　解。', Km + '<sup>2</sup> = 25 × 10<sup>−6</sup> ⟹ ' + Km + ' = <b>5 × 10<sup>−3</sup></b>、' + Kf + ' = <b>2 × 10<sup>−4</sup></b>', '兩式相乘、相除。'),
        st('Step 4　電阻。', 'R′ = ' + Km + 'R = 5 × 10<sup>−3</sup> × 50 = <b>0.25 Ω</b>', '電阻只跟大小尺度有關。')],
      ans: 'K<sub>m</sub> = 5 × 10<sup>−3</sup>、K<sub>f</sub> = 2 × 10<sup>−4</sup>：R = 0.25 Ω、L = 1 H、C = 1 F' }),
    it(73, '14.9', '反推縮放前的元件', { q: '大小縮放 800、頻率縮放 1000 之後得到 R = 12 kΩ、L = 40 μH、C = 300 nF，原本的 R、L、C 是多少？',
      en: 'Calculate the values of R, L, and C that will result in R = 12 kΩ, L = 40 μH, and C = 300 nF respectively when magnitude-scaled by 800 and frequency-scaled by 1000.',
      steps: [st('Step 1　R。', 'R = R′/' + Km + ' = 12000/800 = <b>15 Ω</b>', '倒著做：乘的改除。'),
        st('Step 2　L。', 'L = L′·' + fr(Kf, Km) + ' = 40 × 10<sup>−6</sup> × ' + fr('1000', '800') + ' = <b>50 μH</b>', ''),
        st('Step 3　C。', 'C = C′·' + Km + Kf + ' = 300 × 10<sup>−9</sup> × 8 × 10<sup>5</sup> = <b>0.24 F</b>', '')],
      ans: 'R = 15 Ω、L = 50 μH、C = 0.24 F' }),
    it(74, '14.9', '大小 100、頻率 10<sup>6</sup>', { q: '電路有 R<sub>1</sub> = 3 Ω、R<sub>2</sub> = 10 Ω、L = 2 H、C = 1/10 F。大小縮放 100、頻率縮放 10<sup>6</sup> 後，元件變多少？',
      en: 'A circuit has R<sub>1</sub> = 3 Ω, R<sub>2</sub> = 10 Ω, L = 2 H, and C = 1/10 F. After the circuit is magnitude-scaled by 100 and frequency-scaled by 10<sup>6</sup>, find the new values of the circuit elements.',
      steps: [st('Step 1　電阻 × K<sub>m</sub>。', 'R<sub>1</sub>′ = <b>300 Ω</b>、R<sub>2</sub>′ = <b>1 kΩ</b>', ''),
        st('Step 2　L × K<sub>m</sub>/K<sub>f</sub>。', 'L′ = 2 × ' + fr('100', '10<sup>6</sup>') + ' = <b>200 μH</b>', ''),
        st('Step 3　C ÷ K<sub>m</sub>K<sub>f</sub>。', 'C′ = ' + fr('0.1', '10<sup>8</sup>') + ' = <b>1 nF</b>', '')],
      ans: 'R<sub>1</sub> = 300 Ω、R<sub>2</sub> = 1 kΩ、L = 200 μH、C = 1 nF' }),
    it(75, '14.9', '大小 10、頻率 10<sup>5</sup>', { q: 'RLC 電路 R = 20 Ω、L = 4 H、C = 1 F，大小縮放 10、頻率縮放 10<sup>5</sup>，求新的元件值。',
      en: 'In an RLC circuit, R = 20 Ω, L = 4 H, and C = 1 F. The circuit is magnitude-scaled by 10 and frequency-scaled by 10<sup>5</sup>. Calculate the new values of the elements.',
      steps: [st('Step 1　三個公式。', 'R′ = ' + Km + 'R、L′ = ' + fr(Km, Kf) + 'L、C′ = ' + fr('C', Km + Kf), ''),
        st('Step 2　代入。', 'R′ = <b>200 Ω</b>；L′ = 4 × 10<sup>−4</sup> = <b>400 μH</b>；C′ = 1/10<sup>6</sup> = <b>1 μF</b>', '')],
      ans: 'R = 200 Ω、L = 400 μH、C = 1 μF' }),
    it(76, '14.9', '並聯 RLC 縮放', { q: '並聯 RLC：R = 5 kΩ、L = 10 mH、C = 20 μF。大小縮放 K<sub>m</sub> = 500、頻率縮放 K<sub>f</sub> = 10<sup>5</sup>，求新的 R、L、C。',
      en: 'Given a parallel RLC circuit with R = 5 kΩ, L = 10 mH, and C = 20 μF, if the circuit is magnitude-scaled by K<sub>m</sub> = 500 and frequency-scaled by K<sub>f</sub> = 10<sup>5</sup>, find the resulting values of R, L, and C.',
      steps: [st('Step 1　R。', 'R′ = 500 × 5 kΩ = <b>2.5 MΩ</b>', ''),
        st('Step 2　L。', 'L′ = 10 × 10<sup>−3</sup> × ' + fr('500', '10<sup>5</sup>') + ' = <b>50 μH</b>', ''),
        st('Step 3　C。', 'C′ = ' + fr('20 × 10<sup>−6</sup>', '500 × 10<sup>5</sup>') + ' = <b>0.4 pF</b>', '')],
      ans: 'R = 2.5 MΩ、L = 50 μH、C = 0.4 pF' }),
    it(77, '14.9', '先求 L、C 再縮放三種', { q: '串聯 RLC：R = 10 Ω、ω<sub>0</sub> = 40 rad/s、B = 5 rad/s。下列縮放後 L、C 是多少？(a) 大小 600 倍 (b) 頻率 1000 倍 (c) 大小 400 倍且頻率 10<sup>5</sup> 倍。',
      en: 'A series RLC circuit has R = 10 Ω, ω<sub>0</sub> = 40 rad/s, and B = 5 rad/s. Find L and C when the circuit is scaled: (a) in magnitude by a factor of 600, (b) in frequency by a factor of 1,000, (c) in magnitude by a factor of 400 and in frequency by a factor of 10<sup>5</sup>.',
      steps: [st('Step 1　原本的 L、C。', 'L = R/B = 10/5 = 2 H；C = 1/(' + w0 + '<sup>2</sup>L) = 1/(1600 × 2) = 312.5 μF', '串聯 RLC：B = R/L。'),
        st('(a) K<sub>m</sub> = 600。', 'L′ = 600 × 2 = <b>1200 H</b>；C′ = 312.5 μ/600 = <b>0.5208 μF</b>', ''),
        st('(b) K<sub>f</sub> = 1000。', 'L′ = 2/1000 = <b>2 mH</b>；C′ = 312.5 μ/1000 = <b>0.3125 μF</b>', ''),
        st('(c) K<sub>m</sub> = 400、K<sub>f</sub> = 10<sup>5</sup>。', 'L′ = 2 × 400/10<sup>5</sup> = <b>8 mH</b>；C′ = 312.5 μ/(4 × 10<sup>7</sup>) = <b>7.8125 pF</b>', '')],
      ans: '(a) 1200 H、0.5208 μF (b) 2 mH、0.3125 μF (c) 8 mH、7.8125 pF' }),
    it(78, '14.9', '重新設計圖 14.85', { q: '重新設計圖 14.85 的電路：所有電阻元件大小縮放 1000 倍，所有跟頻率有關的元件頻率縮放 10<sup>4</sup> 倍。',
      en: 'Redesign the circuit in Fig. 14.85 so that all resistive elements are scaled by a factor of 1,000 and all frequency-sensitive elements are frequency-scaled by a factor of 10<sup>4</sup>.',
      fig: P.f1485, cap: '圖 14.85 重畫', hint: 'K<sub>m</sub> = 1000、K<sub>f</sub> = 10<sup>4</sup>。',
      steps: [st('Step 1　電阻。', '1 Ω → <b>1 kΩ</b>（三個都是）', ''),
        st('Step 2　電感。', 'L′ = 1 × ' + fr('1000', '10<sup>4</sup>') + ' = <b>0.1 H</b>', ''),
        st('Step 3　電容。', 'C′ = ' + fr('1', '1000 × 10<sup>4</sup>') + ' = <b>0.1 μF</b>', '轉移函數形狀不變，只是 ω<sub>0</sub> 從 1 變成 10<sup>4</sup> rad/s，V<sub>o</sub>/I 也乘 1000。')],
      ans: '三個電阻 1 kΩ、電感 0.1 H、電容 0.1 μF' }),
    it(79, '14.9', '含相依源的 Z<sub>in</sub> 再縮放', { q: '圖 14.96 中，(a) 求 Z<sub>in</sub>(s)。(b) 用 K<sub>m</sub> = 10、K<sub>f</sub> = 100 縮放元件，求 Z<sub>in</sub>(s) 和 ω<sub>0</sub>。',
      en: 'Refer to the network in Fig. 14.96. (a) Find Z<sub>in</sub>(s). (b) Scale the elements by K<sub>m</sub> = 10 and K<sub>f</sub> = 100. Find Z<sub>in</sub>(s) and ω<sub>0</sub>.',
      fig: F.f1496, cap: '圖 14.96 重畫（* 挑戰題）', hint: '4 Ω 跟電壓源並聯，不影響外面的電流。',
      steps: [st('Step 1　4 Ω 沒作用。', 'V<sub>A</sub> − V<sub>B</sub> = 3V<sub>o</sub>（被相依電壓源定死）', '跟電壓源並聯的元件只會多拉電流給電源自己，不影響 Z<sub>in</sub>。'),
        st('Step 2　右邊電流。', 'I = ' + fr('V<sub>o</sub>', '2s') + '；V<sub>B</sub> = V<sub>o</sub> + I·' + fr('10', 's') + ' = V<sub>o</sub>(1 + ' + fr('5', 's<sup>2</sup>') + ')', '0.1 F 的阻抗 10/s。'),
        st('Step 3　Z<sub>in</sub>。', 'V<sub>A</sub> = V<sub>B</sub> + 3V<sub>o</sub> = V<sub>o</sub>(4 + 5/s<sup>2</sup>) ⟹ Z<sub>in</sub> = 5 + ' + fr('V<sub>A</sub>', 'I') + ' = <b>5 + 8s + ' + fr('10', 's') + '</b>', 'V<sub>A</sub>/I = 2s(4 + 5/s<sup>2</sup>) = 8s + 10/s。'),
        st('(b) 縮放。', '5 Ω → 50 Ω；8 H → 8 × 10/100 = 0.8 H；0.1 F → 0.1/1000 = 10<sup>−4</sup> F ⟹ Z<sub>in</sub> = <b>50 + 0.8s + ' + fr('10<sup>4</sup>', 's') + '</b>', '把等效的 R、L、C 直接縮放。'),
        st('(b) ω<sub>0</sub>。', w0 + ' = 1/√(0.8 × 10<sup>−4</sup>) = <b>111.8 rad/s</b>', '原本 √(10/8) = 1.118，乘 K<sub>f</sub> = 100，對得上。')],
      ans: '(a) Z<sub>in</sub> = 5 + 8s + 10/s (b) Z<sub>in</sub> = 50 + 0.8s + 10<sup>4</sup>/s，ω<sub>0</sub> = 111.8 rad/s' }),
    it(80, '14.9', '縮放後的戴維寧阻抗', { q: '(a) 圖 14.97 的電路用 K<sub>m</sub> = 200、K<sub>f</sub> = 10<sup>4</sup> 縮放，畫出新電路。(b) 求縮放後電路在 ω = 10<sup>4</sup> rad/s 時 a-b 端的戴維寧等效阻抗。',
      en: '(a) For the circuit in Fig. 14.97, draw the new circuit after it has been scaled by K<sub>m</sub> = 200 and K<sub>f</sub> = 10<sup>4</sup>. (b) Obtain the Thevenin equivalent impedance at terminals a-b of the scaled circuit at ω = 10<sup>4</sup> rad/s.',
      fig: F.f1497, cap: '圖 14.97 重畫', hint: '有相依源 → 在 a-b 加 1 V 測試電壓，算流進去的電流。',
      steps: [st('(a) 縮放。', 'L = 1 × 200/10<sup>4</sup> = <b>20 mH</b>；C = 0.5/(200 × 10<sup>4</sup>) = <b>0.25 μF</b>；R = <b>400 Ω</b>；相依源還是 0.5I<sub>x</sub>', '相依源的係數（無單位）不用改。'),
        st('(b) 阻抗值。', 'ω = 10<sup>4</sup>：jωL = j200 Ω、1/(jωC) = −j400 Ω', ''),
        st('(b) 加 1 V。', 'I<sub>x</sub> = 1/(−j400) = j2.5 mA；右邊節點：I<sub>L</sub> + 0.5I<sub>x</sub> = (1 − j200 I<sub>L</sub>)/400', '電流源 0.5I<sub>x</sub> 往上流進右邊節點。'),
        st('(b) 解。', 'I<sub>L</sub> = ' + fr('1/400 − 0.5I<sub>x</sub>', '1 + j0.5') + '；I = I<sub>x</sub> + I<sub>L</sub> ⟹ Z<sub>th</sub> = 1/I = <b>600 − j200 Ω</b>', '')],
      ans: '(a) L = 20 mH、C = 0.25 μF、R = 400 Ω、相依源 0.5I<sub>x</sub> (b) Z<sub>th</sub> = 600 − j200 Ω' }),
    it(81, '14.9', '由 Z(s) 反推元件', { q: '圖 14.98 電路的阻抗 Z(s) = 1000(s + 1)/[(s + 1 + j50)(s + 1 − j50)]。求 (a) R、L、C、G (b) 用頻率尺度把共振頻率提高 10<sup>3</sup> 倍後的元件值。',
      en: 'The circuit shown in Fig. 14.98 has the impedance Z(s) = 1,000(s + 1)/[(s + 1 + j50)(s + 1 − j50)], s = jω. Find: (a) the values of R, L, C, and G (b) the element values that will raise the resonant frequency by a factor of 10<sup>3</sup> by frequency scaling',
      fig: F.f1498, cap: '圖 14.98 重畫', hint: '並聯 → 用導納 Y = 1/Z = sC + G + 1/(R + sL)。',
      steps: [st('Step 1　分母乘開。', '(s + 1)<sup>2</sup> + 2500 = s<sup>2</sup> + 2s + 2501', ''),
        st('Step 2　導納。', 'Y = ' + fr('s<sup>2</sup> + 2s + 2501', '1000(s + 1)') + ' = ' + fr('s', '1000') + ' + ' + fr('1', '1000') + ' + ' + fr('2.5', 's + 1'), 's<sup>2</sup> + 2s + 2501 = s(s + 1) + (s + 1) + 2500。'),
        st('Step 3　對元件。', 'sC = s/1000 ⟹ C = <b>1 mF</b>；G = <b>1 mS</b>；' + fr('1', 'R + sL') + ' = ' + fr('1', '0.4s + 0.4') + ' ⟹ R = <b>0.4 Ω</b>、L = <b>0.4 H</b>', ''),
        st('(b) K<sub>f</sub> = 1000。', 'L′ = 0.4 mH、C′ = 1 μF；R = 0.4 Ω、G = 1 mS 不變', '只做頻率尺度，電阻不動。')],
      ans: '(a) R = 0.4 Ω、L = 0.4 H、C = 1 mF、G = 1 mS (b) R = 0.4 Ω、L = 0.4 mH、C = 1 μF、G = 1 mS' }),
    it(82, '14.9', '主動低通改轉角', { q: '把圖 14.99 的主動低通濾波器縮放，讓轉角頻率從 1 rad/s 提高到 200 rad/s，用 1 μF 的電容。',
      en: 'Scale the low-pass active filter in Fig. 14.99 so that its corner frequency increases from 1 rad/s to 200 rad/s. Use a 1-μF capacitor.',
      fig: F.f1499, cap: '圖 14.99 重畫', hint: 'K<sub>f</sub> = 200；再用 C′ = C/(K<sub>m</sub>K<sub>f</sub>) 決定 K<sub>m</sub>。',
      steps: [st('Step 1　K<sub>f</sub>。', Kf + ' = 200/1 = 200', ''),
        st('Step 2　K<sub>m</sub>。', '1 μF = ' + fr('1 F', Km + ' × 200') + ' ⟹ ' + Km + ' = <b>5000</b>', ''),
        st('Step 3　電阻。', 'R<sub>i</sub> = 1 Ω × 5000 = <b>5 kΩ</b>；R<sub>f</sub> = 2 Ω × 5000 = <b>10 kΩ</b>；C = <b>1 μF</b>', '')],
      ans: 'R<sub>i</sub> = 5 kΩ、R<sub>f</sub> = 10 kΩ、C = 1 μF',
      note: '照圖上的數字，轉角其實是 1/(R<sub>f</sub>C<sub>f</sub>) = 1/(2 × 1) = 0.5 rad/s，不是題目說的 1 rad/s；乘 K<sub>f</sub> = 200 之後是 100 rad/s。照題意（轉角放大 200 倍）縮放，答案還是 5 kΩ、10 kΩ、1 μF。請確認。' }),
    it(83, '14.9', '運算放大器電路縮放', { q: '圖 14.100 的運算放大器電路要大小縮放 100、頻率縮放 10<sup>5</sup>，求新的元件值。',
      en: 'The op amp circuit in Fig. 14.100 is to be magnitude-scaled by 100 and frequency-scaled by 10<sup>5</sup>. Find the resulting element values.',
      fig: F.f14100, cap: '圖 14.100 重畫',
      steps: [st('Step 1　電阻 × 100。', '10 kΩ → <b>1 MΩ</b>；20 kΩ → <b>2 MΩ</b>', ''),
        st('Step 2　電容 ÷ 10<sup>7</sup>。', '1 μF → <b>0.1 pF</b>；5 μF → <b>0.5 pF</b>', 'K<sub>m</sub>K<sub>f</sub> = 100 × 10<sup>5</sup>。運算放大器本身不用改。')],
      ans: '1 MΩ、2 MΩ、0.1 pF、0.5 pF' }),
    /* ---------- 14.12 應用 ---------- */
    it(93, '14.12', '相移器', { q: '圖 14.107 的相移器電路，求 H = V<sub>o</sub>/V<sub>s</sub>。', en: 'For the phase shifter circuit shown in Fig. 14.107, find H = V<sub>o</sub>/V<sub>s</sub>.',
      fig: F.f14107, cap: '圖 14.107 重畫：兩條分支都接在 V<sub>s</sub> 上，V<sub>o</sub> 取兩個中點的電壓差',
      steps: [st('Step 1　左邊中點。', 'V<sub>a</sub> = ' + fr('1/(jωC)', 'R + 1/(jωC)') + 'V<sub>s</sub> = ' + fr('1', '1 + jωRC') + 'V<sub>s</sub>', '左邊 R 在上、C 在下：取 C 的電壓。'),
        st('Step 2　右邊中點。', 'V<sub>b</sub> = ' + fr('R', 'R + 1/(jωC)') + 'V<sub>s</sub> = ' + fr('jωRC', '1 + jωRC') + 'V<sub>s</sub>', '右邊 C 在上、R 在下：取 R 的電壓。'),
        st('Step 3　相減。', 'H = ' + fr('V<sub>a</sub> − V<sub>b</sub>', 'V<sub>s</sub>') + ' = <b>' + fr('1 − jωRC', '1 + jωRC') + '</b>', '|H| = 1（全通），相位 −2 tan<sup>−1</sup>(ωRC)：只改相位。')],
      ans: 'H = (1 − jωRC)/(1 + jωRC)（|H| = 1，相位 −2 tan<sup>−1</sup>ωRC）' }),
    it(97, '14.12', '高音喇叭的分頻網路', { q: '圖 14.109 的分頻網路是接到高音喇叭的高通濾波器，求 H(ω) = V<sub>o</sub>(ω)/V<sub>i</sub>(ω)。',
      en: 'The crossover circuit in Fig. 14.109 is a high-pass filter that is connected to a tweeter. Determine the transfer function H(ω) = V<sub>o</sub>(ω)/V<sub>i</sub>(ω).',
      fig: F.f14109, cap: '圖 14.109 重畫（只畫高音喇叭那一路）', hint: '從右邊往左合併：Z<sub>o</sub> = 1/(sC<sub>2</sub>) + R<sub>L</sub>，再並 L。',
      steps: [st('Step 1　右邊。', 'Z<sub>o</sub> = ' + fr('1', 'sC<sub>2</sub>') + ' + R<sub>L</sub>；Z<sub>x</sub> = sL ∥ Z<sub>o</sub>', ''),
        st('Step 2　兩次分壓。', 'V<sub>x</sub> = ' + fr('Z<sub>x</sub>', 'R<sub>i</sub> + 1/(sC<sub>1</sub>) + Z<sub>x</sub>') + 'V<sub>i</sub>；V<sub>o</sub> = ' + fr('R<sub>L</sub>', 'Z<sub>o</sub>') + 'V<sub>x</sub>', ''),
        st('Step 3　整理。', 'H = ' + fr('s<sup>3</sup>LR<sub>L</sub>C<sub>1</sub>C<sub>2</sub>', 's<sup>3</sup>LC<sub>1</sub>C<sub>2</sub>(R<sub>i</sub> + R<sub>L</sub>) + s<sup>2</sup>(R<sub>i</sub>R<sub>L</sub>C<sub>1</sub>C<sub>2</sub> + LC<sub>1</sub> + LC<sub>2</sub>) + s(R<sub>i</sub>C<sub>1</sub> + R<sub>L</sub>C<sub>2</sub>) + 1'), '上下同乘 s<sup>2</sup>C<sub>1</sub>C<sub>2</sub>(sL + Z<sub>o</sub>)… 用數字代入驗算過。'),
        st('Step 4　確認是高通。', 'H(0) = 0；s → ∞：H → ' + fr('R<sub>L</sub>', 'R<sub>i</sub> + R<sub>L</sub>'), '三階高通：低頻每 decade +60 dB。')],
      ans: 'H = s<sup>3</sup>LR<sub>L</sub>C<sub>1</sub>C<sub>2</sub>/[s<sup>3</sup>LC<sub>1</sub>C<sub>2</sub>(R<sub>i</sub> + R<sub>L</sub>) + s<sup>2</sup>(R<sub>i</sub>R<sub>L</sub>C<sub>1</sub>C<sub>2</sub> + LC<sub>1</sub> + LC<sub>2</sub>) + s(R<sub>i</sub>C<sub>1</sub> + R<sub>L</sub>C<sub>2</sub>) + 1]，s = jω' }),
    /* ---------- Comprehensive ---------- */
    it(98, 'comp', '由半功率點求共振頻率', { q: '某電子測試電路的共振曲線半功率點在 432 Hz 和 454 Hz。若 Q = 20，共振頻率是多少？',
      en: 'A certain electronic test circuit produced a resonant curve with half-power points at 432 Hz and 454 Hz. If Q = 20, what is the resonant frequency of the circuit?',
      steps: [st('Step 1　頻寬。', 'B = 454 − 432 = 22 Hz', ''),
        st('Step 2　用 Q。', 'f<sub>0</sub> = QB = 20 × 22 = <b>440 Hz</b>', '題目給 Q，就是要用 Q = f<sub>0</sub>/B。'),
        st('Step 3　對照。', '√(432 × 454) = 442.9 Hz', '用 ω<sub>0</sub><sup>2</sup> = ω<sub>1</sub>ω<sub>2</sub> 算會差一點（題目數字沒有完全吻合）。')],
      ans: 'f<sub>0</sub> = QB = 440 Hz',
      note: '題目數字不完全一致：用 Q 算 440 Hz，用 √(f<sub>1</sub>f<sub>2</sub>) 算 442.9 Hz、算術平均 443 Hz。這裡照題意用 Q，請確認老師要哪一個。' }),
    it(99, 'comp', '由電抗反推共振頻率', { q: '某電子裝置裡的串聯電路，在 2 MHz 時電阻 100 Ω、容抗 5 kΩ、感抗 300 Ω。求共振頻率和頻寬。',
      en: 'In an electronic device, a series circuit is employed that has a resistance of 100 Ω, a capacitive reactance of 5 kΩ, and an inductive reactance of 300 Ω when used at 2 MHz. Find the resonant frequency and bandwidth of the circuit.',
      steps: [st('Step 1　L、C。', 'L = ' + fr('300', '2π × 2 × 10<sup>6</sup>') + ' = 23.87 μH；C = ' + fr('1', '2π × 2 × 10<sup>6</sup> × 5000') + ' = 15.92 pF', ''),
        st('Step 2　共振頻率。', 'f<sub>0</sub> = ' + fr('1', '2π√(LC)') + ' = 2 MHz × ' + sq('5000/300') + ' = <b>8.165 MHz</b>', 'X<sub>L</sub> ∝ f、X<sub>C</sub> ∝ 1/f，要 f 變成 √(X<sub>C</sub>/X<sub>L</sub>) 倍才相等。'),
        st('Step 3　頻寬。', 'B = R/L = 100/(23.87 × 10<sup>−6</sup>) = 4.189 Mrad/s = <b>666.7 kHz</b>', '')],
      ans: 'f<sub>0</sub> = 8.165 MHz、B = 4.189 Mrad/s（666.7 kHz）' }),
    it(100, 'comp', 'RC 低通去雜訊', { q: '某應用用簡單的 RC 低通濾波器降低高頻雜訊。想要的轉角頻率 20 kHz、C = 0.5 μF，求 R。',
      en: 'In a certain application, a simple RC low-pass filter is designed to reduce high frequency noise. If the desired corner frequency is 20 kHz and C = 0.5 μF, find the value of R.',
      steps: [st('Step 1　轉角公式。', 'f<sub>c</sub> = ' + fr('1', '2πRC'), ''),
        st('Step 2　R。', 'R = ' + fr('1', '2π × 20 × 10<sup>3</sup> × 0.5 × 10<sup>−6</sup>') + ' = <b>15.92 Ω</b>', '')],
      ans: 'R = 15.92 Ω' }),
    it(101, 'comp', 'RC 高通擋直流', { q: '放大器電路需要簡單的 RC 高通濾波器擋掉直流、讓交流通過。想要的滾降頻率 15 Hz、C = 10 μF，求 R。',
      en: 'In an amplifier circuit, a simple RC high-pass filter is needed to block the dc component while passing the time-varying component. If the desired rolloff frequency is 15 Hz and C = 10 μF, find the value of R.',
      steps: [st('Step 1　R。', 'R = ' + fr('1', '2πf<sub>c</sub>C') + ' = ' + fr('1', '2π × 15 × 10 × 10<sup>−6</sup>') + ' = <b>1061 Ω</b>', '高通、低通的轉角公式一樣。')],
      ans: 'R = 1.061 kΩ' }),
    it(102, 'comp', '考慮電源、負載電阻', { q: '實際的 RC 濾波器設計要考慮電源電阻和負載電阻（圖 14.110）。R = 4 kΩ、C = 40 nF，求截止頻率：(a) R<sub>s</sub> = 0、R<sub>L</sub> = ∞ (b) R<sub>s</sub> = 1 kΩ、R<sub>L</sub> = 5 kΩ。',
      en: 'Practical RC filter design should allow for source and load resistances as shown in Fig. 14.110. Let R = 4 kΩ and C = 40 nF. Obtain the cutoff frequency when: (a) R<sub>s</sub> = 0, R<sub>L</sub> = ∞, (b) R<sub>s</sub> = 1 kΩ, R<sub>L</sub> = 5 kΩ.',
      fig: F.f14110, cap: '圖 14.110 重畫', hint: '電容看出去的戴維寧電阻 R<sub>th</sub>，f<sub>c</sub> = 1/(2πR<sub>th</sub>C)。',
      steps: [st('(a) 理想。', 'R<sub>th</sub> = R = 4 kΩ ⟹ f<sub>c</sub> = ' + fr('1', '2π × 4000 × 40 × 10<sup>−9</sup>') + ' = <b>994.7 Hz</b>', ''),
        st('(b) 戴維寧電阻。', 'R<sub>th</sub> = (R<sub>s</sub> + R) ∥ R<sub>L</sub> = 5 k ∥ 5 k = 2.5 kΩ', '電容看出去：左邊 R<sub>s</sub> + R，右邊 R<sub>L</sub>，兩邊並聯。'),
        st('(b) 截止頻率。', 'f<sub>c</sub> = ' + fr('1', '2π × 2500 × 40 × 10<sup>−9</sup>') + ' = <b>1.592 kHz</b>', '負載讓 R<sub>th</sub> 變小，截止頻率往上跑。')],
      ans: '(a) 994.7 Hz (b) 1.592 kHz' }),
    it(103, 'comp', '超前補償器', { q: '圖 14.111 的 RC 電路在系統設計中當超前補償器，求它的轉移函數。', en: 'The RC circuit in Fig. 14.111 is used for a lead compensator in a system design. Obtain the transfer function of the circuit.',
      fig: F.f14111, cap: '圖 14.111 重畫：左邊接光敏電阻輸出，右邊接放大器輸入',
      steps: [st('Step 1　上面那段。', 'Z<sub>1</sub> = R<sub>1</sub> ∥ ' + fr('1', 'sC') + ' = ' + fr('R<sub>1</sub>', '1 + sR<sub>1</sub>C'), ''),
        st('Step 2　分壓。', 'H = ' + fr('R<sub>2</sub>', 'R<sub>2</sub> + Z<sub>1</sub>') + ' = <b>' + fr('R<sub>2</sub>(1 + sR<sub>1</sub>C)', 'R<sub>1</sub> + R<sub>2</sub> + sR<sub>1</sub>R<sub>2</sub>C') + '</b>', '上下同乘 (1 + sR<sub>1</sub>C)。零點 1/R<sub>1</sub>C 比極點 (R<sub>1</sub> + R<sub>2</sub>)/(R<sub>1</sub>R<sub>2</sub>C) 低：相位超前。')],
      ans: 'H(s) = R<sub>2</sub>(1 + sR<sub>1</sub>C)/(R<sub>1</sub> + R<sub>2</sub> + sR<sub>1</sub>R<sub>2</sub>C)' })
  ];
  window.__CH14PB = window.__CH14PB || { book: 'Alexander & Sadiku', items: [] };
  window.__CH14PB.enFirst = true;
  window.__CH14PB.items = window.__CH14PB.items.concat(items);
})();
