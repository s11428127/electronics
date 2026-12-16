/* ============================================================
   電路學 CH14（14.4 以後）觀念填充題（自編練習，不用計算）—— window.__CH14C，name 'ch14c'
   每一小節 8 題。題目先中文，下面附英文。選項正解寫在第一個，hw.js 會打亂。下拉選項不能放 <sup>、底線。
   sec：bdf（波德圖的積木）、bdx（加起來畫）、bdr（從圖反推）……（PART 3～5 的小節接在後面）
   用法：<div class="hw-list" data-bank="__CH14C" data-sec="bdf"></div>
   ============================================================ */
(function () {
  'use strict';
  const S = o => ({ o, a: 0 });
  const items = [];
  const C = (sec, n, link, title, q, en, b, ex, how) =>
    items.push({ id: 'c14' + sec + '-' + n, kind: 'cf', sec, no: sec + '-' + n, how: !!how, link, title, q, en, b, ex });

  /* ═════════ 14.4 波德圖的積木 ═════════ */
  const A = 'ch14-part2.html#bdf';
  C('bdf', 1, A, '波德圖是什麼', '波德圖是轉移函數的 {0} 和 {1} 對頻率畫的半對數圖。', 'Bode plots are semilog plots of the ___ and ___ of a transfer function versus frequency.',
    [S(['大小（dB）magnitude in dB', '電流 current', '功率 power', '電阻 resistance']), S(['相位（度）phase in degrees', '時間 time', '能量 energy', '電荷 charge'])], '大小用 dB、相位用度，橫軸都是對數頻率。');
  C('bdf', 2, A, '橫軸', '波德圖的橫軸用對數刻度，是因為頻率範圍常常 {0}。', 'The frequency axis of a Bode plot is logarithmic because the frequency range is often ___.',
    [S(['跨好幾個數量級 very wide', '很窄 very narrow', '是負的 negative', '固定 fixed'])], '線性刻度放不下 0.1 到 1000。');
  C('bdf', 3, A, 'decade', '一個 decade 是兩個頻率比值為 {0} 的區間。', 'A decade is an interval between two frequencies with a ratio of ___.',
    [S(['10', '2', '20', '100'])], '例如 10 Hz 到 100 Hz。');
  C('bdf', 4, A, '原點零點', 'jω 的大小斜率是 {0}，相位是 {1}。', 'For a zero jω at the origin, the magnitude slope is ___ and the phase is ___.',
    [S(['+20 dB/decade', '−20 dB/decade', '+40 dB/decade', '0']), S(['+90°', '−90°', '0°', '+45°'])], '|jω| = ω，20 log ω 每 10 倍加 20。');
  C('bdf', 5, A, '簡單極點', '1/(1 + jω/p) 的直線近似：ω &lt; p 時 {0}，ω &gt; p 時 {1}。', 'The straight-line plot of 1/(1 + jω/p) is ___ for ω < p and ___ for ω > p.',
    [S(['0 dB', '−20 dB/decade', '+20 dB/decade', '20 log p']), S(['−20 dB/decade', '0 dB', '+20 dB/decade', '−40 dB/decade'])], '低頻括號 ≈ 1，高頻 ≈ jω/p。');
  C('bdf', 6, A, '轉角的誤差', '簡單零點或極點在轉角頻率，直線近似跟真正的值差 {0}。', 'At the corner frequency of a simple zero or pole, the straight-line approximation is off by about ___.',
    [S(['3 dB', '0 dB', '6 dB', '20 dB'])], '20 log √2 ≈ 3 dB，差最多的就在這一點。');
  C('bdf', 7, A, '相位的直線', '簡單零點的相位直線近似：從 {0} 開始，到 {1} 結束，中間每 decade +45°。', 'The straight-line phase of a simple zero starts at ___ and ends at ___, rising 45° per decade.',
    [S(['z/10', 'z', '10z', '0']), S(['10z', 'z', 'z/10', '100z'])], '轉角那一點剛好 45°。');
  C('bdf', 8, A, '二次極點', '二次極點的直線近似在 ω<sub>n</sub> 之後是 {0}，相當於一個 {1}。', 'The straight-line magnitude of a quadratic pole falls at ___ beyond ωn, the same as a ___.',
    [S(['−40 dB/decade', '−20 dB/decade', '−60 dB/decade', '0']), S(['二重極點 double pole', '簡單零點 simple zero', '原點極點 pole at the origin', '常數 constant'])], 'ζ 只影響真正的曲線（尖峰），直線不管它。');

  /* ═════════ 14.4 加起來畫 ═════════ */
  const X = 'ch14-part2.html#bdx';
  C('bdx', 1, X, '標準式', '畫波德圖前要先把每個括號整理成 {0} 的樣子。', 'Before sketching, each factor is written in the standard form ___.',
    [S(['1 + jω/數字 1 + jω/(number)', 'jω + 數字 jω + (number)', 'jω/數字 jω/(number)', '數字 − jω (number) − jω'])], '低頻時括號 → 1，不影響。', true);
  C('bdx', 2, X, '為什麼可以加', '各因子的波德圖可以直接相加，是因為 {0}。', 'The Bode plots of the factors can simply be added because of ___.',
    [S(['取了對數 the logarithm', '電路是並聯 parallel connection', '頻率很高 high frequency', '電阻很小 small resistance'])], 'log(AB) = log A + log B；相位本來就是相加。');
  C('bdx', 3, X, '畫的順序', '合成的大小圖通常 {0} 畫，每遇到一個轉角頻率就改一次斜率。', 'The combined magnitude plot is usually drawn ___, changing slope at each corner frequency.',
    [S(['由左往右 from left to right', '由右往左 from right to left', '從中間往外 from the middle out', '一次整條 all at once'])], '先找低頻的起始斜率。', true);
  C('bdx', 4, X, '零點、極點的作用', '經過一個零點，斜率 {0}；經過一個極點，斜率 {1}。', 'Passing a zero, the slope ___; passing a pole, the slope ___.',
    [S(['加 20 dB/decade increases by 20', '減 20 dB/decade decreases by 20', '不變 is unchanged', '變成 0 becomes zero']), S(['減 20 dB/decade decreases by 20', '加 20 dB/decade increases by 20', '不變 is unchanged', '加倍 doubles'])], '平方的話一次 40。');
  C('bdx', 5, X, 'Example 14.3 的起點', 'H = 10jω/[(1 + jω/2)(1 + jω/10)] 低頻的斜率是 {0}。', 'For H = 10jω/[(1 + jω/2)(1 + jω/10)], the low-frequency slope is ___.',
    [S(['+20 dB/decade', '0', '−20 dB/decade', '+40 dB/decade'])], '低頻只有 jω 在作用。');
  C('bdx', 6, X, '常數在哪裡看', '有一個 jω 時，常數 K 的 dB 值就是合成直線在 {0} 的高度。', 'With a single jω factor, 20 log K equals the height of the low-frequency line at ___.',
    [S(['ω = 1', 'ω = 0', '第一個轉角 the first corner', 'ω → ∞'])], 'ω = 1 時 20 log|jω| = 0。');
  C('bdx', 7, X, '平方的極點', '(1 + jω/5)<sup>2</sup> 在分母，過了 ω = 5 斜率一次 {0}，相位每 decade {1}。', 'With (1 + jω/5)² in the denominator, beyond ω = 5 the slope drops by ___ and the phase changes ___ per decade.',
    [S(['−40 dB/decade', '−20 dB/decade', '−60 dB/decade', '+40 dB/decade']), S(['−90°', '−45°', '−180°', '+90°'])], 'Example 14.4：平方的 N = 2。');
  C('bdx', 8, X, '相位的終點', '最後高頻的相位 = 每個因子的最終角度 {0}。', 'The high-frequency phase equals the ___ of the final angles of all factors.',
    [S(['相加 sum', '相乘 product', '平均 average', '最大值 maximum'])], 'Example 14.4：−90° + 90° − 180° = −180°。');

  /* ═════════ 14.4 從圖反推 ═════════ */
  const R = 'ch14-part2.html#bdr';
  C('bdr', 1, R, '往上轉', '在波德圖上，往上轉彎的轉角頻率代表一個 {0}。', 'On a Bode magnitude plot, an upward turn at a corner frequency indicates a ___.',
    [S(['零點 zero', '極點 pole', '常數 constant', '原點極點 pole at the origin'])], '零點斜率 +20。');
  C('bdr', 2, R, '往下轉', '往下轉 40 dB/decade 的轉角，代表 {0}。', 'A corner where the slope drops by 40 dB/decade indicates ___.',
    [S(['二重極點（或二次極點）a double or quadratic pole', '一個零點 a single zero', '一個簡單極點 a single pole', '常數 a constant'])], 'PP 14.6 的 ω = 100。');
  C('bdr', 3, R, '起始斜率', '大小圖一開始（低頻）就是 +20 dB/decade，代表原點有 {0}。', 'If the plot starts with +20 dB/decade at low frequency, there is a ___ at the origin.',
    [S(['一個零點 jω zero jω', '一個極點 pole', '兩個零點 two zeros', '常數 constant'])], 'Example 14.6。');
  C('bdr', 4, R, '起始平的', '低頻是水平線，代表原點 {0}。', 'If the low-frequency plot is flat, the origin has ___.',
    [S(['沒有零點、極點 no zero or pole', '一個零點 a zero', '一個極點 a pole', '二重極點 a double pole'])], 'PP 14.6 一開始平在 40 dB。');
  C('bdr', 5, R, '找 K', '+20 dB/decade 的線整條抬高 40 dB，代表 20 log K = {0}，K = {1}。', 'If the +20 dB/decade line is shifted up by 40 dB, then 20 log K = ___ and K = ___.',
    [S(['40', '20', '2', '400']), S(['100', '40', '20', '10'])], 'K = 10<sup>40/20</sup> = 10<sup>2</sup>。');
  C('bdr', 6, R, '寫成 s 的形式', '把 (1 + s/a) 換成 (s + a) 的形式時，分子要 {0}。', 'Rewriting (1 + s/a) as (s + a), the numerator must be ___.',
    [S(['乘上 a multiplied by a', '除以 a divided by a', '不變 unchanged', '加上 a added a'])], '(1 + s/a) = (s + a)/a，在分母就讓整體乘 a。', true);
  C('bdr', 7, R, '轉角頻率怎麼讀', '從圖上讀轉角頻率，就是看 {0}。', 'A corner frequency is read off the plot where ___.',
    [S(['直線改斜率的地方 the slope changes', '曲線最高點 the peak', '0 dB 的地方 it crosses 0 dB', 'ω = 1 the frequency is 1'])], '每一次轉彎 = 一個零點或極點。', true);
  C('bdr', 8, R, '分不出的東西', '只看大小的直線波德圖，{0} 分不出來。', 'From the straight-line magnitude plot alone, you cannot tell ___.',
    [S(['二次極點的 ζ the damping ratio ζ of a quadratic pole', '轉角頻率 corner frequencies', '斜率 slopes', 'K 的大小 the magnitude of K'])], '直線近似不管 ζ。');


  /* ═════════ 14.5 串聯共振 ═════════ */
  const SR = 'ch14-part3.html#sr';
  C('sr', 1, SR, '共振的定義', '共振是 RLC 電路中，電容和電感的 {0} 大小相等，整個阻抗變成 {1}。', 'Resonance is a condition in which the capacitive and inductive ___ are equal in magnitude, giving a purely ___ impedance.',
    [S(['電抗 reactances', '電阻 resistances', '電流 currents', '功率 powers']), S(['純電阻 resistive', '純電感 inductive', '純電容 capacitive', '無限大 infinite'])], '虛部 ωL − 1/ωC = 0。');
  C('sr', 2, SR, '共振頻率', '串聯 RLC 的共振頻率 ω<sub>0</sub> = {0}，跟 R {1}。', 'For a series RLC circuit, ω0 = ___, which ___ on R.',
    [S(['1/√(LC)', '√(LC)', 'R/L', '1/RC']), S(['無關 does not depend', '成正比 depends linearly', '成反比 depends inversely', '平方相關 depends quadratically'])], 'ω₀L = 1/(ω₀C)。');
  C('sr', 3, SR, '共振時的電路', '串聯共振時，LC 串聯像 {0}，電壓和電流 {1}。', 'At series resonance, the LC combination acts like a ___, and voltage and current are ___.',
    [S(['短路 short circuit', '斷路 open circuit', '電流源 current source', '大電阻 large resistor']), S(['同相 in phase', '差 90° 90° apart', '反相 180° apart', '差 45° 45° apart'])], '只剩 R，功率因數 = 1。');
  C('sr', 4, SR, '電感電壓', '串聯共振時，電感和電容上的電壓大小都等於 {0}。', 'At series resonance, the inductor and capacitor voltages both have magnitude ___.',
    [S(['QVm', 'Vm', 'Vm/Q', '0'])], 'Q 大時可以比電源大很多（Example 14.7：500 V）。');
  C('sr', 5, SR, '半功率頻率', '半功率頻率是功率剩最大值 {0} 的頻率，這時電流是最大值的 {1} 倍。', 'At the half-power frequencies the power is ___ of its maximum, and the current is ___ times its maximum.',
    [S(['一半 one-half', '四分之一 one-quarter', '0.707', '兩倍 twice']), S(['0.707', '0.5', '0.25', '1.414'])], 'P ∝ I²：一半功率 → 1/√2。');
  C('sr', 6, SR, '幾何平均', '共振頻率是兩個半功率頻率的 {0}。', 'The resonant frequency is the ___ of the half-power frequencies.',
    [S(['幾何平均 geometric mean', '算術平均 arithmetic mean', '差 difference', '和 sum'])], 'ω₀ = √(ω₁ω₂)。');
  C('sr', 7, SR, '頻寬與 Q', '串聯 RLC 的頻寬 B = {0}，品質因數 Q = {1}。', 'For a series RLC circuit, B = ___ and Q = ___.',
    [S(['R/L', '1/RC', 'L/R', 'RC']), S(['ω0L/R', 'R/(ω0L)', 'ω0RC', 'R/L'])], 'Q = ω₀/B。');
  C('sr', 8, SR, '高 Q', 'Q ≥ 10 時，半功率頻率可以近似成 {0}。', 'For a high-Q circuit (Q ≥ 10), the half-power frequencies are approximately ___.',
    [S(['ω0 ∓ B/2', 'ω0 ∓ B', 'ω0/2 和 2ω0', 'B/2 和 B'])], '高 Q 時曲線幾乎對稱。');

  /* ═════════ 14.6 並聯共振 ═════════ */
  const PR = 'ch14-part3.html#pr';
  C('pr', 1, PR, '並聯看導納', '並聯 RLC 的共振條件是 {0} 的虛部 = 0。', 'Parallel RLC resonance occurs when the imaginary part of the ___ is zero.',
    [S(['導納 Y admittance Y', '阻抗的實部 real part of Z', '電流 current', '功率 power'])], 'Y = 1/R + j(ωC − 1/ωL)。');
  C('pr', 2, PR, '並聯的共振頻率', '並聯 RLC 的共振頻率跟串聯 {0}。', 'The resonant frequency of a parallel RLC circuit is ___ that of the series circuit.',
    [S(['一樣 the same as', '兩倍 twice', '一半 half', '平方 the square of'])], '都是 1/√(LC)。');
  C('pr', 3, PR, '並聯共振時', '並聯共振時，LC 並聯像 {0}，電流全部流過 {1}。', 'At parallel resonance, the parallel LC acts like an ___, so all the current flows through ___.',
    [S(['斷路 open circuit', '短路 short circuit', '電阻 resistor', '電壓源 voltage source']), S(['R', 'L', 'C', '電源 the source'])], '所以電壓最大 = ImR。');
  C('pr', 4, PR, '對偶', '把串聯公式裡的 R、L、C 換成 {0}，就得到並聯的公式。', 'Replacing R, L, C in the series formulas with ___ gives the parallel formulas.',
    [S(['1/R、C、L', 'R、C、L', '1/R、L、C', 'R、1/L、1/C'])], '並聯是串聯的對偶。', true);
  C('pr', 5, PR, '並聯的頻寬', '並聯 RLC 的頻寬 B = {0}，所以 B 跟 R {1}。', 'For a parallel RLC circuit, B = ___, so B is ___ R.',
    [S(['1/RC', 'R/L', 'RC', 'L/R']), S(['成反比 inversely proportional to', '成正比 proportional to', '無關 independent of', '平方成正比 proportional to the square of'])], 'Review Question 14.7：B 跟 R 成正比是錯的。');
  C('pr', 6, PR, '並聯的 Q', '並聯 RLC 的品質因數 Q = {0}，R 越大 Q 越 {1}。', 'For a parallel RLC circuit, Q = ___; the larger R, the ___ Q.',
    [S(['R/(ω0L)', 'ω0L/R', 'R/L', '1/(ω0RC)']), S(['大 higher', '小 lower', '不變 same', '接近 1 closer to 1'])], '跟串聯相反：Example 14.8 的 R = 8 kΩ → Q = 1600。');
  C('pr', 7, PR, '放大的是誰', '並聯共振時，電感和電容的 {0} 可以比電源的大 Q 倍。', 'At parallel resonance, the inductor and capacitor ___ can be Q times larger than the source value.',
    [S(['電流 currents', '電壓 voltages', '電阻 resistances', '頻率 frequencies'])], 'IL = IC = QIm。');
  C('pr', 8, PR, '其他共振電路', '電感串了一顆電阻時，要用 {0} 求共振頻率，不能直接套 1/√(LC)。', 'When the inductor has a series resistance, the resonant frequency is found by ___, not simply 1/√(LC).',
    [S(['令輸入導納的虛部 = 0 setting Im of the input admittance to zero', '令實部 = 0 setting the real part to zero', '令 R = 0 setting R to zero', '用頻寬 using the bandwidth'])], 'Example 14.9：2 rad/s，不是 2.24。', true);


  /* ═════════ 14.7 被動濾波器 ═════════ */
  const PF = 'ch14-part4.html#pf';
  C('pf', 1, PF, '濾波器的定義', '濾波器是讓 {0} 通過、把其他頻率 {1} 的電路。', 'A filter is a circuit designed to pass signals with ___ and reject or ___ others.',
    [S(['想要的頻率 desired frequencies', '所有頻率 all frequencies', '直流 dc only', '最大電壓 maximum voltage']), S(['擋掉或衰減 attenuate', '放大 amplify', '反相 invert', '整流 rectify'])], '頻率的篩子。');
  C('pf', 2, PF, '被動與主動', '只用 R、L、C 做的濾波器叫 {0}；再加上運算放大器等元件的叫 {1}。', 'A filter made only of R, L, C is a ___ filter; one that also uses op amps is an ___ filter.',
    [S(['被動 passive', '主動 active', '數位 digital', '機械 mechanical']), S(['主動 active', '被動 passive', '理想 ideal', '線性 linear'])], '14.7 被動、14.8 主動。');
  C('pf', 3, PF, '判斷類型', '判斷濾波器類型，最快的方法是看 {0}。', 'The quickest way to identify a filter type is to check ___.',
    [S(['H(0) 和 H(∞) H(0) and H(∞)', '電阻大小 the resistor value', '電源電壓 the source voltage', '元件個數 the number of elements'])], '表 14.5：低通 1、0；高通 0、1；帶通 0、0；帶拒 1、1。', true);
  C('pf', 4, PF, 'RC 低通', 'RC 電路輸出取在 {0} 上是低通；取在 {1} 上是高通。', 'An RC circuit is low-pass with the output across ___ and high-pass with the output across ___.',
    [S(['電容 the capacitor', '電阻 the resistor', '電源 the source', '電感 an inductor']), S(['電阻 the resistor', '電容 the capacitor', '電源 the source', '地 ground'])], '高頻電容短路。');
  C('pf', 5, PF, '截止頻率', '截止頻率是 |H| 掉到最大值 {0} 的頻率，RC 濾波器的 ωc = {1}。', 'The cutoff frequency is where |H| drops to ___ of its maximum; for an RC filter ωc = ___.',
    [S(['70.71%', '50%', '10%', '0%']), S(['1/RC', 'RC', '1/√(RC)', 'R/C'])], '也叫 rolloff 頻率、功率剩一半。');
  C('pf', 6, PF, '帶通的接法', '串聯 RLC 輸出取在 {0} 上是帶通；取在 {1} 上是帶拒。', 'A series RLC circuit is band-pass with the output across ___ and band-stop with the output across ___.',
    [S(['電阻 R', '電感 L', '電容 C', 'LC 串聯 the series LC']), S(['LC 串聯 the series LC', '電阻 R', '電源 the source', '電容 C 單獨 C alone'])], '共振時 LC 短路。');
  C('pf', 7, PF, '帶拒的別名', '帶拒濾波器也叫 {0}，它的中心頻率叫 {1}。', 'A band-stop filter is also called a ___ filter; its center frequency is the frequency of ___.',
    [S(['陷波 notch', '低通 low-pass', '全通 all-pass', '帶通 band-pass']), S(['拒絕 rejection', '截止 cutoff', '共振增益 gain', '半功率 half-power'])], '例：擋掉 60 Hz 電源雜訊。');
  C('pf', 8, PF, '被動的極限', '被動濾波器的最大增益是 {0}。', 'The maximum gain of a passive filter is ___.',
    [S(['1', '無限大 infinite', '10', 'Q'])], '要大於 1 就用主動濾波器。');

  /* ═════════ 14.8 主動濾波器 ═════════ */
  const AF = 'ch14-part4.html#af';
  C('af', 1, AF, '主動的優點', '主動濾波器的好處：比較小便宜（不用 {0}），而且能 {1}。', 'Active filters are smaller and cheaper because they need no ___, and they can provide ___.',
    [S(['電感 inductors', '電阻 resistors', '電容 capacitors', '電源 power']), S(['放大（增益大於 1）gain greater than 1', '整流 rectification', '共振 resonance', '隔離 galvanic isolation'])], '還能用 buffer 隔開各級。');
  C('af', 2, AF, '主動的缺點', '主動濾波器比較不可靠、不穩定，實用上限大約是 {0}。', 'Active filters are less reliable and stable; their practical limit is about ___.',
    [S(['100 kHz', '100 Hz', '1 GHz', '60 Hz'])], '高頻還是用被動濾波器。');
  C('af', 3, AF, '一階低通', '主動一階低通：Z<sub>f</sub> = R<sub>f</sub> 並聯 {0}，轉角頻率 ωc = {1}。', 'In the first-order active low-pass filter, Zf is Rf in parallel with ___, and ωc = ___.',
    [S(['C<sub>f</sub>', 'L<sub>f</sub>', 'R<sub>i</sub>', 'C<sub>i</sub>'].map(x => x.replace(/<\/?sub>/g, ''))), S(['1/(RfCf)', '1/(RiCf)', 'Rf/Ri', '1/(RiCi)'])], 'ωc 跟 Ri 無關，所以可以接好幾個輸入一起加。');
  C('af', 4, AF, '低通的直流增益', '主動低通在 ω → 0 的增益是 {0}。', 'The dc gain of the active low-pass filter is ___.',
    [S(['−Rf/Ri', 'Rf/Ri + 1', '1', '0'])], '反相放大器：負號。');
  C('af', 5, AF, '一階高通', '主動高通把電容放在 {0}，ω → ∞ 時增益趨近 {1}。', 'The active high-pass filter puts the capacitor in the ___, and its gain tends to ___ as ω → ∞.',
    [S(['輸入端（跟 Ri 串聯） input branch, in series with Ri', '回授端 feedback branch', '輸出端 output', '地 ground']), S(['−Rf/Ri', '0', '1', '∞'])], 'ωc = 1/(RiCi)。');
  C('af', 6, AF, '主動帶通', '主動帶通是把低通、高通和 {0} {1} 起來。', 'The active band-pass filter is made by ___ a low-pass filter, a high-pass filter and an ___.',
    [S(['反相器 inverter', '加法器 summer', '積分器 integrator', '比較器 comparator']), S(['串接 cascading', '並聯相加 summing in parallel', '取平均 averaging', '相減 subtracting'])], '高通設 ω1、低通設 ω2。', true);
  C('af', 7, AF, '帶通的增益', '主動帶通的通帶增益 K = {0}。', 'The passband gain of the active band-pass filter is K = ___.',
    [S(['(Rf/Ri)·ω2/(ω1 + ω2)', 'Rf/Ri', '(Rf/Ri)·2ω1/(ω1 + ω2)', 'Rf/(Ri + R)'])], '式 14.73：兩級互相拉低一點。');
  C('af', 8, AF, '主動帶拒', '主動帶拒是把低通、高通 {0}，再用 {1} 加起來。', 'The active band-reject filter combines a low-pass and a high-pass filter in ___ through a ___.',
    [S(['並聯 parallel', '串聯 series', '回授 feedback', '交錯 alternation']), S(['加法放大器 summing amplifier', '反相器 inverter', '電壓隨耦器 voltage follower', '微分器 differentiator'])], '通帶增益 K = Rf/Ri。');


  /* ═════════ 14.9 尺度變換 ═════════ */
  const SC = 'ch14-part5.html#scl';
  C('scl', 1, SC, '為什麼要縮放', '設計時先用 1 Ω、1 H、1 F 這種好算的值，再用 {0} 換成實際的元件值。', 'Circuits are often designed with 1 Ω, 1 H, 1 F values and then transformed to realistic values by ___.',
    [S(['尺度變換 scaling', '戴維寧等效 Thevenin equivalent', '相量轉換 phasor transform', '拉氏轉換 Laplace transform'])], '濾波器表格都是正規化（ωc = 1 rad/s）的。');
  C('scl', 2, SC, '大小尺度', '大小尺度變換是把所有阻抗乘上 {0}，而頻率響應 {1}。', 'Magnitude scaling multiplies all impedances by ___ while the frequency response ___.',
    [S(['Km', 'Kf', 'ω', 'Q']), S(['不變 remains unchanged', '往右搬 shifts up', '往左搬 shifts down', '變尖 gets sharper'])], 'R → KmR、L → KmL、C → C/Km。');
  C('scl', 3, SC, '電容怎麼變', '大小尺度變換時，電容要 {0} Km，因為它的阻抗是 1/jωC。', 'In magnitude scaling, a capacitance is ___ Km because its impedance is 1/jωC.',
    [S(['除以 divided by', '乘以 multiplied by', '加上 added to', '平方乘 multiplied by the square of'])], '阻抗要變大，C 就要變小。');
  C('scl', 4, SC, '頻率尺度', '頻率尺度變換是把頻率響應沿頻率軸 {0}，阻抗 {1}。', 'Frequency scaling ___ the frequency response along the frequency axis while the impedance ___.',
    [S(['往上或往下搬 shifts up or down', '放大 magnifies', '翻轉 flips', '壓扁 flattens']), S(['保持不變 stays the same', '乘上 Kf is multiplied by Kf', '除以 Kf is divided by Kf', '變成 0 becomes zero'])], '像錄音快轉。');
  C('scl', 5, SC, '頻率尺度的元件', '頻率尺度變換時，L → {0}、C → {1}，R 不變。', 'In frequency scaling, L becomes ___, C becomes ___, and R is unchanged.',
    [S(['L/Kf', 'KfL', 'KmL', 'L/Km']), S(['C/Kf', 'KfC', 'C/Km', 'KmC'])], 'ω 變 Kf 倍，jωL 不變 → L 除 Kf。');
  C('scl', 6, SC, '頻率尺度後', '頻率尺度變換後，共振頻率和頻寬都 {0}，品質因數 {1}。', 'After frequency scaling, the resonant frequency and bandwidth are ___, while Q is ___.',
    [S(['乘 Kf multiplied by Kf', '不變 unchanged', '除 Kf divided by Kf', '乘 Km multiplied by Km']), S(['不變 unchanged', '乘 Kf multiplied by Kf', '除 Kf divided by Kf', '變 0 zero'])], 'Q = ω0/B，上下都乘 Kf。');
  C('scl', 7, SC, '一起用', '同時做大小與頻率尺度：L′ = {0}、C′ = {1}。', 'With both scalings, L′ = ___ and C′ = ___.',
    [S(['(Km/Kf)L', 'KmKfL', 'L/(KmKf)', '(Kf/Km)L']), S(['C/(KmKf)', '(Km/Kf)C', 'KmKfC', '(Kf/Km)C'])], '式 14.86。');
  C('scl', 8, SC, '都不變的量', '同時做大小與頻率尺度，{0} 不受影響。', 'When an RLC circuit is both magnitude- and frequency-scaled, the ___ is unaffected.',
    [S(['品質因數 quality factor', '電阻 resistor', '共振頻率 resonant frequency', '頻寬 bandwidth'])], 'Review Question 14.8。');

  /* ═════════ 14.12 應用 ═════════ */
  const AP = 'ch14-part5.html#app';
  C('app', 1, AP, '收音機', '收音機用 {0} 電路（或帶通濾波器）從天線收到的眾多電台裡選出一個。', 'A radio receiver uses a ___ circuit (or band-pass filter) to select one station among all those picked up by the antenna.',
    [S(['共振 resonant', '整流 rectifier', '積分 integrator', '截波 clipper'])], '轉旋鈕 = 改可變電容。');
  C('app', 2, AP, '超外差', '超外差收音機把選到的電台跟本地振盪混頻，得到固定的中頻 {0}。', 'A superheterodyne receiver mixes the station with a local oscillator to produce a fixed IF of ___.',
    [S(['455 kHz', '800 kHz', '1255 kHz', '60 Hz'])], '例：1255 − 800 = 455 kHz。');
  C('app', 3, AP, '同軸調諧', '兩顆可變電容的轉軸連在一起、用一個旋鈕同時調，叫 {0}。', 'Two variable capacitors mechanically coupled and turned by a single control is called ___.',
    [S(['同軸調諧 ganged tuning', '分頻 crossover', '頻率尺度 frequency scaling', '混頻 mixing'])], 'RF 放大和本地振盪一起調。');
  C('app', 4, AP, '按鍵電話', '按鍵電話按一顆鍵，會送出 {0} 個弦波：一個低頻群、一個高頻群。', 'Pressing a touch-tone button generates ___ sinusoids, one from the low group and one from the high group.',
    [S(['2', '1', '3', '7'])], '按 6：770 Hz + 1477 Hz。');
  C('app', 5, AP, '分辨按鍵', '電話局先用低通、高通分開兩群，再用 {0} 個帶通濾波器各抓一個音。', 'At the telephone office, after LP and HP filters separate the groups, ___ band-pass filters each detect one tone.',
    [S(['7', '12', '4', '3'])], '4 個低頻 + 3 個高頻。');
  C('app', 6, AP, '分頻網路', '分頻網路用一個 {0} 把高頻送給高音喇叭、一個 {1} 把低頻送給低音喇叭。', 'A crossover network uses a ___ filter to feed the tweeter and a ___ filter to feed the woofer.',
    [S(['高通 high-pass', '低通 low-pass', '帶拒 band-stop', '帶通 band-pass']), S(['低通 low-pass', '高通 high-pass', '帶拒 band-stop', '全通 all-pass'])], '上 RC 高通、下 RL 低通。');
  C('app', 7, AP, '分頻點', '分頻網路的高通和低通要選成 {0}，這個頻率叫分頻頻率。', 'In a crossover network, the high-pass and low-pass filters are chosen to have the same ___, called the crossover frequency.',
    [S(['截止頻率 cutoff frequency', '電阻 resistance', '相位 phase', '增益 gain'])], '兩條曲線交在 0.707。');
  C('app', 8, AP, '60 Hz 雜訊', '要把通訊電路裡 60 Hz 的電源雜訊擋掉，可以用截止在 60 Hz 的 {0}。', 'To eliminate 60-Hz power-line noise in communications electronics, use a ___ filter centered at 60 Hz.',
    [S(['陷波（帶拒）notch (band-stop)', '帶通 band-pass', '低通 low-pass', '全通 all-pass'])], '14.12 開頭的例子。');

  window.__CH14C = window.__CH14C || { name: 'ch14c', items: [] };
  window.__CH14C.items = window.__CH14C.items.concat(items);
})();
