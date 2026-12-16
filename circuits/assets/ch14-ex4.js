/* ============================================================
   電路學 CH14 課本例題與練習題（14.7 被動濾波器：Example 14.10–14.11、Practice 14.10–14.11；
   14.8 主動濾波器：Example 14.12–14.13、Practice 14.12–14.13）
   課本：Alexander & Sadiku, Ch.14（使用者 12/15 提供）。電路圖用 schem.js 重畫；數值 python 驗算。
   另外匯出 window.__F14（濾波器電路圖，給 ch14-part4.html 的講義小節用）
   ============================================================ */
(function () {
  'use strict';
  const S = window.__SCH, K = window.__K13;
  if (!S || !K) return;
  const st = (t, eq, why) => ({ t, eq, why });
  const fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
  const sq = x => '<span class="rt">√<span class="sq">' + x + '</span></span>';
  const G = (w, h, parts) => S.svg(w + 70, h, ['<g transform="translate(70,0)">'].concat(parts, ['</g>']));
  const out = (x, y1, y2, lab) => S.term(x, y1) + S.term(x, y2) + K.pm(x + 14, y1 + 18, y2 - 8, lab || 'v_o');
  /* 反相放大器一級：輸入從 x0 接到反相端節點 N；回授元件畫在上面 */
  function inv(x0, y, xo, inEls, fbEls, label) {
    const nx = xo - 16, yt = y - 12, ox = xo + 56, fx = ox + 16;
    let s = S.opamp(xo, y) + S.w(nx + ',' + yt, xo + ',' + yt) + S.w(xo + ',' + (y + 12), (xo - 8) + ',' + (y + 12), (xo - 8) + ',' + (y + 24)) + S.gnd(xo - 8, y + 24) + S.w(ox + ',' + y, fx + ',' + y);
    s += inEls(x0, nx, yt) + S.dot(nx, yt);
    s += fbEls(nx, fx, yt, y);
    return { s, out: fx };
  }
  const Rb = (a, b, y, l) => S.r(a, y, b, y, l);
  const fbR = l => (nx, fx, yt, y) => S.w(nx + ',' + yt, nx + ',' + (yt - 40)) + S.r(nx, yt - 40, fx, yt - 40, l) + S.w(fx + ',' + (yt - 40), fx + ',' + y) + S.dot(fx, y);
  const fbRC = (lr, lc) => (nx, fx, yt, y) => S.w(nx + ',' + yt, nx + ',' + (yt - 78)) + S.r(nx, yt - 34, fx, yt - 34, lr) + S.c(nx, yt - 78, fx, yt - 78, lc) + S.w(fx + ',' + (yt - 78), fx + ',' + y) + S.dot(nx, yt - 34) + S.dot(fx, yt - 34) + S.dot(fx, y);
  const F = {
    lp: G(260, 140, [S.vs(20, 30, 120, 'v_i(t)'), S.r(20, 30, 140, 30, 'R'), S.w('140,30', '200,30'), S.c(140, 30, 140, 120, 'C', { side: 'l' }), S.w('20,120', '200,120'), S.dot(140, 30), S.dot(140, 120), out(200, 30, 120)]),
    hp: G(260, 140, [S.vs(20, 30, 120, 'v_i(t)'), S.c(20, 30, 140, 30, 'C'), S.w('140,30', '200,30'), S.r(140, 30, 140, 120, 'R', { side: 'l' }), S.w('20,120', '200,120'), S.dot(140, 30), S.dot(140, 120), out(200, 30, 120)]),
    bp: G(300, 140, [S.vs(20, 30, 120, 'v_i(t)'), S.l(20, 30, 100, 30, 'L'), S.c(100, 30, 180, 30, 'C'), S.w('180,30', '240,30'), S.r(180, 30, 180, 120, 'R', { side: 'l' }), S.w('20,120', '240,120'), S.dot(180, 30), S.dot(180, 120), out(240, 30, 120)]),
    bs: G(300, 150, [S.vs(20, 30, 130, 'v_i(t)'), S.r(20, 30, 150, 30, 'R'), S.w('150,30', '230,30'), S.c(150, 30, 150, 80, 'C', { side: 'l' }), S.l(150, 80, 150, 130, 'L', { side: 'l' }), S.w('20,130', '230,130'), S.dot(150, 30), S.dot(150, 130), out(230, 30, 130)]),
    f1439: G(300, 140, [S.vs(20, 30, 120, 'v_i(t)'), S.l(20, 30, 120, 30, 'L'), S.w('120,30', '250,30'), S.r(160, 30, 160, 120, 'R', { side: 'l' }), S.c(220, 30, 220, 120, 'C', { side: 'l' }), S.w('20,120', '250,120'), S.dot(160, 30), S.dot(220, 30), S.dot(160, 120), S.dot(220, 120), out(250, 30, 120)]),
    f1440: G(300, 140, [S.vs(20, 30, 120, 'v_i(t)'), S.r(20, 30, 120, 30, 'R_1'), S.w('120,30', '250,30'), S.l(160, 30, 160, 120, 'L', { side: 'l' }), S.r(220, 30, 220, 120, 'R_2', { side: 'l' }), S.w('20,120', '250,120'), S.dot(160, 30), S.dot(220, 30), S.dot(160, 120), S.dot(220, 120), out(250, 30, 120)])
  };
  (function () {
    const a = inv(20, 120, 130, (x0, nx, yt) => Rb(x0, nx, yt, 'R_i'), fbRC('R_f', 'C_f'));
    F.alp = G(260, 165, [S.term(20, 108), S.t(14, 102, 'V_i', 'end'), a.s, S.term(a.out + 20, 120), S.w(a.out + ',120', (a.out + 20) + ',120'), S.t(a.out + 26, 114, 'V_o', 'start')]);
    const b = inv(20, 110, 150, (x0, nx, yt) => Rb(x0, x0 + 60, yt, 'R_i') + S.c(x0 + 60, yt, nx, yt, 'C_i'), fbR('R_f'));
    F.ahp = G(280, 150, [S.term(20, 98), S.t(14, 92, 'V_i', 'end'), b.s, S.term(b.out + 20, 110), S.w(b.out + ',110', (b.out + 20) + ',110'), S.t(b.out + 26, 104, 'V_o', 'start')]);
    /* 帶通：低通 → 高通 → 反相器 */
    const s1 = inv(20, 130, 110, (x0, nx, yt) => Rb(x0, nx, yt, 'R'), fbRC('R', 'C_1'));
    const s2 = inv(s1.out, 130, s1.out + 150, (x0, nx, yt) => S.c(x0, yt, x0 + 55, yt, 'C_2') + Rb(x0 + 55, nx, yt, 'R'), fbR('R'));
    const s3 = inv(s2.out, 130, s2.out + 110, (x0, nx, yt) => Rb(x0, nx, yt, 'R_i'), fbR('R_f'));
    F.abp = G(s3.out + 40, 200, [S.term(20, 118), S.t(14, 112, 'v_i', 'end'), s1.s, s2.s, s3.s, S.term(s3.out + 22, 130), S.w(s3.out + ',130', (s3.out + 22) + ',130'), S.t(s3.out + 28, 124, 'v_o', 'start'),
      S.t(80, 192, '低通（設 ω₂）', 'middle'), S.t(s1.out + 95, 192, '高通（設 ω₁）', 'middle'), S.t(s2.out + 70, 192, '反相（增益）', 'middle')]);
    /* 帶拒：低通、高通並聯 → 加法器 */
    const yA = 105, yB = 235;
    const l1 = inv(20, yA, 110, (x0, nx, yt) => Rb(x0, nx, yt, 'R'), fbRC('R', 'C_1'));
    const h1 = inv(20, yB, 130, (x0, nx, yt) => S.c(x0, yt, x0 + 50, yt, 'C_2') + Rb(x0 + 50, nx, yt, 'R'), fbR('R'));
    const sx = Math.max(l1.out, h1.out) + 110, sy = 170;
    const sum = S.opamp(sx, sy) + S.r(l1.out, yA, sx - 40, yA, 'R_i') + S.r(h1.out, yB, sx - 40, yB, 'R_i') + S.w((sx - 40) + ',' + yA, (sx - 40) + ',' + yB) + S.w((sx - 40) + ',' + (sy - 12), sx + ',' + (sy - 12)) + S.dot(sx - 40, sy - 12) +
      S.w(sx + ',' + (sy + 12), (sx - 8) + ',' + (sy + 12), (sx - 8) + ',' + (sy + 24)) + S.gnd(sx - 8, sy + 24) +
      S.w((sx - 40) + ',' + yA, (sx - 40) + ',' + (yA - 30)) + S.r(sx - 40, yA - 30, sx + 72, yA - 30, 'R_f') + S.w((sx + 72) + ',' + (yA - 30), (sx + 72) + ',' + sy) + S.w((sx + 56) + ',' + sy, (sx + 92) + ',' + sy) + S.term(sx + 92, sy) + S.t(sx + 98, sy - 6, 'v_o', 'start');
    F.abs = G(sx + 130, 285, [S.term(20, yA - 12), S.w('20,' + (yA - 12), '20,' + (yB - 12)), S.t(14, yA - 18, 'v_i', 'end'), l1.s, h1.s, sum]);
  })();
  window.__F14 = F;

  const wc = 'ω<sub>c</sub>', w0 = 'ω<sub>0</sub>';
  const items = [
    { id: 'ex14-10', sec: '14.7', kind: 'ex', no: '14.10', title: '二階低通濾波器的截止頻率',
      q: '判斷圖 14.39 是哪一種濾波器，並求轉角（截止）頻率。R = 2 kΩ、L = 2 H、C = 2 μF。',
      en: 'Determine what type of filter is shown in Fig. 14.39. Calculate the corner or cutoff frequency. Take R = 2 kΩ, L = 2 H, and C = 2 μF.',
      fig: F.f1439, cap: '圖 14.39（重畫）：L 串聯，後面 R ∥ C',
      idea: '先求 H(s)，看 H(0) 和 H(∞) 判斷類型（表 14.5）；截止頻率是 |H| 掉到最大值 1/√2 的頻率。',
      steps: [
        st('R ∥ C。', 'R ∥ ' + fr('1', 'sC') + ' = ' + fr('R', '1 + sRC'), ''),
        st('分壓。', 'H(s) = ' + fr('R/(1 + sRC)', 'sL + R/(1 + sRC)') + ' = ' + fr('R', 's<sup>2</sup>RLC + sL + R'), '分子分母同乘 (1 + sRC)。'),
        st('判斷類型。', 'H(0) = 1、H(∞) = 0 ⟹ <b>二階低通</b>', '表 14.5；分母是 s 的二次 → 二階。'),
        st('大小。', 'H = ' + fr('R', sq('(R − ω<sup>2</sup>RLC)<sup>2</sup> + ω<sup>2</sup>L<sup>2</sup>')), 's = jω：實部 R − ω<sup>2</sup>RLC、虛部 ωL。'),
        st('令 H<sup>2</sup> = 1/2。', '2 = (1 − ' + wc + '<sup>2</sup>LC)<sup>2</sup> + (' + wc + 'L/R)<sup>2</sup>', '直流值是 1，截止頻率時剩 1/√2；平方、上下除以 R<sup>2</sup>。'),
        st('代數字（' + wc + ' 用 krad/s）。', '2 = (1 − 4' + wc + '<sup>2</sup>)<sup>2</sup> + ' + wc + '<sup>2</sup> ⟹ 16' + wc + '<sup>4</sup> − 7' + wc + '<sup>2</sup> − 1 = 0', 'LC = 4 × 10<sup>−6</sup>、L/R = 10<sup>−3</sup>。'),
        st('解 ' + wc + '<sup>2</sup>。', wc + '<sup>2</sup> = 0.5509 或 −0.1134（不合）⟹ <b>' + wc + ' = 0.742 krad/s = 742 rad/s</b>', 'ω<sub>c</sub> 是實數，取正的。')
      ],
      ans: '二階低通濾波器，ω<sub>c</sub> ≈ 742 rad/s' },
    { id: 'pp14-10', sec: '14.7', kind: 'pp', no: '14.10', title: 'RL 高通',
      q: '求圖 14.40 的 V<sub>o</sub>(ω)/V<sub>i</sub>(ω)，判斷是哪種濾波器，並求轉角頻率。R<sub>1</sub> = R<sub>2</sub> = 100 Ω、L = 2 mH。',
      en: 'For the circuit in Fig. 14.40, obtain the transfer function V<sub>o</sub>(ω)/V<sub>i</sub>(ω). Identify the type of filter and determine the corner frequency. Take R<sub>1</sub> = 100 Ω = R<sub>2</sub>, L = 2 mH.',
      fig: F.f1440, cap: '圖 14.40（重畫）：R<sub>1</sub> 串聯，後面 L ∥ R<sub>2</sub>',
      hint: 'L ∥ R<sub>2</sub> = jωLR<sub>2</sub>/(R<sub>2</sub> + jωL)，再跟 R<sub>1</sub> 分壓。看 H(0)、H(∞)。',
      steps: [
        st('L ∥ R<sub>2</sub>。', 'Z<sub>p</sub> = ' + fr('jωLR<sub>2</sub>', 'R<sub>2</sub> + jωL'), ''),
        st('分壓。', 'H = ' + fr('Z<sub>p</sub>', 'R<sub>1</sub> + Z<sub>p</sub>') + ' = ' + fr('jωLR<sub>2</sub>', 'R<sub>1</sub>R<sub>2</sub> + jωL(R<sub>1</sub> + R<sub>2</sub>)'), '分子分母同乘 (R<sub>2</sub> + jωL)。'),
        st('整理成標準樣子。', 'H = ' + fr('R<sub>2</sub>', 'R<sub>1</sub> + R<sub>2</sub>') + ' · ' + fr('jω', 'jω + ω<sub>c</sub>') + '，' + wc + ' = ' + fr('R<sub>1</sub>R<sub>2</sub>', '(R<sub>1</sub> + R<sub>2</sub>)L'), '分子分母同除 L(R<sub>1</sub> + R<sub>2</sub>)。'),
        st('判斷類型。', 'H(0) = 0、H(∞) = R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>) ⟹ <b>高通</b>', '低頻電感短路，輸出 0。'),
        st('轉角頻率。', wc + ' = ' + fr('100 × 100', '200 × 2 × 10<sup>−3</sup>') + ' = <b>25 krad/s</b>', '')
      ],
      ans: 'H = [R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>)] · jω/(jω + ω<sub>c</sub>)，高通，ω<sub>c</sub> = R<sub>1</sub>R<sub>2</sub>/[(R<sub>1</sub> + R<sub>2</sub>)L] = 25 krad/s' },
    { id: 'ex14-11', sec: '14.7', kind: 'ex', no: '14.11', title: '設計帶拒濾波器：挖掉 200 Hz',
      q: '圖 14.37 的帶拒濾波器要擋掉 200 Hz 的弦波、讓其他頻率通過。R = 150 Ω、頻寬 100 Hz，求 L、C。',
      en: 'If the band-stop filter in Fig. 14.37 is to reject a 200-Hz sinusoid while passing other frequencies, calculate the values of L and C. Take R = 150 Ω and the bandwidth as 100 Hz.',
      fig: F.bs, cap: '圖 14.37（重畫）：輸出取在 LC 串聯上',
      idea: '帶拒濾波器就是串聯共振電路，輸出換到 LC 上：頻寬 B = R/L、拒絕頻率 ω<sub>0</sub> = 1/√(LC)，都用 14.5 的公式。',
      steps: [
        st('頻寬換成 rad/s。', 'B = 2π(100) = 200π rad/s', '公式裡的 B、ω 都是 rad/s。'),
        st('由 B = R/L 求 L。', 'L = ' + fr('R', 'B') + ' = ' + fr('150', '200π') + ' = <b>0.2387 H</b>', '串聯 RLC。'),
        st('擋掉 200 Hz → 中心頻率。', w0 + ' = 2π(200) = 400π rad/s', '帶拒濾波器的 ω<sub>0</sub> 叫拒絕頻率。'),
        st('由 ω<sub>0</sub> = 1/√(LC) 求 C。', 'C = ' + fr('1', w0 + '<sup>2</sup>L') + ' = ' + fr('1', '(400π)<sup>2</sup>(0.2387)') + ' = <b>2.653 μF</b>', '')
      ],
      ans: 'L = 0.2387 H、C = 2.653 μF' },
    { id: 'pp14-11', sec: '14.7', kind: 'pp', no: '14.11', title: '設計帶通濾波器',
      q: '設計圖 14.35 形式的帶通濾波器：下截止頻率 20.1 kHz、上截止頻率 20.3 kHz，R = 20 kΩ。求 L、C、Q。',
      en: 'Design a band-pass filter of the form in Fig. 14.35 with a lower cutoff frequency of 20.1 kHz and an upper cutoff frequency of 20.3 kHz. Take R = 20 kΩ. Calculate L, C, and Q.',
      fig: F.bp, cap: '圖 14.35（重畫）：輸出取在 R 上',
      hint: 'B = 2π(f<sub>2</sub> − f<sub>1</sub>)、L = R/B；ω<sub>0</sub> = √(ω<sub>1</sub>ω<sub>2</sub>)、C = 1/(ω<sub>0</sub><sup>2</sup>L)、Q = ω<sub>0</sub>/B。',
      steps: [
        st('頻寬。', 'B = 2π(20.3 − 20.1) × 10<sup>3</sup> = 2π(200) = 1256.6 rad/s', ''),
        st('L。', 'L = R/B = 20,000/1256.6 = <b>15.915 H</b>', '串聯 RLC 的 B = R/L。'),
        st('中心頻率。', w0 + ' = 2π' + sq('20.1 × 20.3') + ' kHz = 2π(20.2 kHz) = 1.269 × 10<sup>5</sup> rad/s', '幾何平均；這麼窄的頻帶，跟算術平均幾乎一樣。'),
        st('C。', 'C = ' + fr('1', w0 + '<sup>2</sup>L') + ' = ' + fr('1', '(1.269 × 10<sup>5</sup>)<sup>2</sup>(15.915)') + ' = <b>3.9 pF</b>', ''),
        st('Q。', 'Q = ' + w0 + '/B = 20.2/0.2 = <b>101</b>', '高 Q，非常窄的帶通。')
      ],
      ans: 'L = 15.915 H、C = 3.9 pF、Q = 101' },
    { id: 'ex14-12', sec: '14.8', kind: 'ex', no: '14.12', title: '設計主動低通濾波器',
      q: '設計一個主動低通濾波器，直流增益 4、轉角頻率 500 Hz。',
      en: 'Design a low-pass active filter with a dc gain of 4 and a corner frequency of 500 Hz.',
      fig: F.alp, cap: '圖 14.42（重畫）：主動一階低通',
      idea: '兩個條件（ω<sub>c</sub> = 1/R<sub>f</sub>C<sub>f</sub>、直流增益 R<sub>f</sub>/R<sub>i</sub>）三個未知數 → 先自己選一個（C<sub>f</sub>）。',
      steps: [
        st('轉角頻率。', wc + ' = 2π(500) = ' + fr('1', 'R<sub>f</sub>C<sub>f</sub>'), '式 14.61，跟 R<sub>i</sub> 無關。'),
        st('直流增益。', 'H(0) = −R<sub>f</sub>/R<sub>i</sub> = −4', '反相放大器，大小 4。'),
        st('選 C<sub>f</sub> = 0.2 μF，求 R<sub>f</sub>。', 'R<sub>f</sub> = ' + fr('1', '2π(500)(0.2 × 10<sup>−6</sup>)') + ' = <b>1.59 kΩ</b>', '兩個方程三個未知數，先挑一個好買的電容。'),
        st('求 R<sub>i</sub>。', 'R<sub>i</sub> = R<sub>f</sub>/4 = <b>397.5 Ω</b>', '實際用 1.6 kΩ 和 400 Ω 的電阻（照 1.59 kΩ 精確算是 397.9 Ω）。')
      ],
      ans: '選 C<sub>f</sub> = 0.2 μF：R<sub>f</sub> = 1.59 kΩ（用 1.6 kΩ）、R<sub>i</sub> = 397.5 Ω（用 400 Ω）' },
    { id: 'pp14-12', sec: '14.8', kind: 'pp', no: '14.12', title: '設計主動高通濾波器',
      q: '設計一個高通濾波器，高頻增益 5、轉角頻率 2 kHz，使用 0.1 μF 的電容。',
      en: 'Design a high-pass filter with a high-frequency gain of 5 and a corner frequency of 2 kHz. Use a 0.1-μF capacitor in your design.',
      fig: F.ahp, cap: '圖 14.43（重畫）：主動一階高通',
      hint: '高通：ω<sub>c</sub> = 1/R<sub>i</sub>C<sub>i</sub>，高頻增益 R<sub>f</sub>/R<sub>i</sub>。',
      steps: [
        st('轉角頻率決定 R<sub>i</sub>。', 'R<sub>i</sub> = ' + fr('1', '2π(2000)(0.1 × 10<sup>−6</sup>)') + ' = 795.8 Ω ≈ <b>800 Ω</b>', '式 14.64：ω<sub>c</sub> = 1/R<sub>i</sub>C<sub>i</sub>。'),
        st('高頻增益決定 R<sub>f</sub>。', 'R<sub>f</sub> = 5R<sub>i</sub> ≈ <b>4 kΩ</b>', 'ω → ∞ 時電容短路，增益 −R<sub>f</sub>/R<sub>i</sub>。')
      ],
      ans: 'R<sub>i</sub> = 800 Ω、R<sub>f</sub> = 4 kΩ（C<sub>i</sub> = 0.1 μF）' },
    { id: 'ex14-13', sec: '14.8', kind: 'ex', no: '14.13', title: '設計主動帶通濾波器',
      q: '用圖 14.45 的形式設計帶通濾波器，讓 250 Hz 到 3,000 Hz 通過、K = 10。R = 20 kΩ。',
      en: 'Design a band-pass filter in the form of Fig. 14.45 to pass frequencies between 250 and 3,000 Hz and with K = 10. Select R = 20 kΩ.',
      fig: F.abp, cap: '圖 14.45（重畫）：低通 → 高通 → 反相器',
      idea: '高通那一級設下截止 ω<sub>1</sub> = 1/RC<sub>2</sub>，低通那一級設上截止 ω<sub>2</sub> = 1/RC<sub>1</sub>，最後的反相器調增益：K = (R<sub>f</sub>/R<sub>i</sub>)·ω<sub>2</sub>/(ω<sub>1</sub> + ω<sub>2</sub>)。',
      steps: [
        st('高通設 ω<sub>1</sub>。', 'C<sub>2</sub> = ' + fr('1', 'Rω<sub>1</sub>') + ' = ' + fr('1', '2π × 250 × 20 × 10<sup>3</sup>') + ' = <b>31.83 nF</b>', ''),
        st('低通設 ω<sub>2</sub>。', 'C<sub>1</sub> = ' + fr('1', 'Rω<sub>2</sub>') + ' = ' + fr('1', '2π × 3000 × 20 × 10<sup>3</sup>') + ' = <b>2.65 nF</b>', ''),
        st('增益比。', fr('R<sub>f</sub>', 'R<sub>i</sub>') + ' = K' + fr('ω<sub>1</sub> + ω<sub>2</sub>', 'ω<sub>2</sub>') + ' = 10 × ' + fr('3250', '3000') + ' = 10.83', '式 14.73 倒過來；2π 約掉，直接用 Hz。'),
        st('選 R<sub>i</sub>。', 'R<sub>i</sub> = 10 kΩ ⟹ <b>R<sub>f</sub> = 108.3 kΩ</b>', ''),
        st('驗算：f = 250 Hz。', '|V<sub>o</sub>/V<sub>i</sub>| = |−j10.829/[(1 + j1)(1)]| = 0.7071 × 10.83', '剛好 0.707K → 下截止頻率。'),
        st('驗算：f = 3000 Hz。', '|V<sub>o</sub>/V<sub>i</sub>| = 129.94/(12.04 × 1.414) = 0.7071 × 10.79', '也差不多 0.707K → 上截止頻率。')
      ],
      ans: 'C<sub>2</sub> = 31.83 nF、C<sub>1</sub> = 2.65 nF、R<sub>i</sub> = 10 kΩ、R<sub>f</sub> = 108.3 kΩ（R = 20 kΩ）' },
    { id: 'pp14-13', sec: '14.8', kind: 'pp', no: '14.13', title: '設計主動帶拒（陷波）濾波器',
      q: '用圖 14.47 設計一個陷波濾波器：ω<sub>0</sub> = 20 krad/s、K = 5、Q = 10，R = R<sub>i</sub> = 10 kΩ。',
      en: 'Design a notch filter based on Fig. 14.47 for ω<sub>0</sub> = 20 krad/s, K = 5, and Q = 10. Use R = R<sub>i</sub> = 10 kΩ.',
      fig: F.abs, cap: '圖 14.47（重畫）：低通、高通並聯 → 加法器',
      hint: 'B = ω<sub>0</sub>/Q；Q ≥ 10 → ω<sub>1,2</sub> ≈ ω<sub>0</sub> ∓ B/2。通帶增益 K = R<sub>f</sub>/R<sub>i</sub>。',
      steps: [
        st('頻寬。', 'B = ' + w0 + '/Q = 20,000/10 = 2 krad/s', ''),
        st('兩個截止頻率。', 'ω<sub>1</sub> ≈ 20 − 1 = 19 krad/s、ω<sub>2</sub> ≈ 20 + 1 = 21 krad/s', 'Q = 10，用高 Q 近似。'),
        st('通帶增益。', 'K = R<sub>f</sub>/R<sub>i</sub> = 5 ⟹ <b>R<sub>f</sub> = 50 kΩ</b>', '式 14.76。'),
        st('兩個電容。', 'C = 1/(Rω)：' + fr('1', '10<sup>4</sup> × 19,000') + ' = <b>5.263 nF</b>、' + fr('1', '10<sup>4</sup> × 21,000') + ' = <b>4.762 nF</b>', '課本答案是 C<sub>1</sub> = 4.762 nF、C<sub>2</sub> = 5.263 nF（見下面的說明）。')
      ],
      ans: 'R<sub>f</sub> = 50 kΩ；兩個電容 4.762 nF、5.263 nF（課本：C<sub>1</sub> = 4.762 nF、C<sub>2</sub> = 5.263 nF）',
      note: '請確認：課本說帶拒濾波器「低通設下截止 ω<sub>1</sub>、高通設上截止 ω<sub>2</sub>」，照這句低通的 C<sub>1</sub> 應該是 1/(Rω<sub>1</sub>) = 5.263 nF、高通的 C<sub>2</sub> = 1/(Rω<sub>2</sub>) = 4.762 nF；課本答案剛好相反（直接套帶通的式 14.66、14.67）。照課本答案，低通截止 21 krad/s、高通截止 19 krad/s，兩個通帶會重疊、挖不出缺口。式 14.75 的下標也有同樣的混亂（而且 (jω)<sup>2</sup>/ω<sub>1</sub>ω<sub>1</sub> 應是 ω<sub>1</sub>ω<sub>2</sub>），但最後的 14.77 結果正確。' }
  ];
  window.__CH14EX = window.__CH14EX || { book: 'Alexander & Sadiku', items: [], autoAll: true };
  window.__CH14EX.items = window.__CH14EX.items.concat(items);
})();
