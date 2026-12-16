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

  window.__CH14C = window.__CH14C || { name: 'ch14c', items: [] };
  window.__CH14C.items = window.__CH14C.items.concat(items);
})();
