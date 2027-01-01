/* ============================================================
   電路學 CH15 觀念填充題（自編練習，不用計算，12/23）→ window.__CH15C，name 'ch15c'
   每組 8 題。題目先中文、下面英文。選項正解寫第一個，hw.js 會打亂；選項走 U()（上標變 ⁻²ᵗ 這種字元）。
   sec：def（15.2）、prA（15.3 基本性質）、prB（週期、初值終值）、ivA（15.4 單極點）、ivB（重極點、複數極點）、cvA（15.5 摺積觀念）、cvB（圖形摺積）、ode（15.6）
   ============================================================ */
(function () {
  'use strict';
  const L = window.__L15; if (!L) return;
  const { M, U } = L;
  const items = [];
  const C = (sec, n, link, title, q, en, b, ex, how) => items.push({ id: 'c15' + sec + '-' + n, kind: 'cf', sec, no: sec + '-' + n, how: !!how, link, title: M(title),
    q: M(q.replace(/\{(\d)\}/g, '\u0001$1\u0002')).replace(/\u0001(\d)\u0002/g, '{$1}'), en: M(en.replace(/___/g, '\u0003')).replace(/\u0003/g, '___'), b: b.map(o => ({ o: o.map(U), a: 0 })), ex: M(ex) });

  const A = 'ch15-part1.html#def';
  C('def', 1, A, '為什麼要用拉普拉斯', '拉普拉斯轉換把微分方程變成 {0} 方程，算完再用 {1} 變回時域。', 'The Laplace transform turns differential equations into ___ equations; the ___ then takes us back to the time domain.', [['代數 algebraic', '積分 integral', '差分 difference', '三角 trigonometric'], ['反拉普拉斯轉換 inverse Laplace transform', '微分 differentiation', '相量 phasor', '傅立葉級數 Fourier series']], '翻過去 → 做代數 → 翻回來。');
  C('def', 2, A, 's 是什麼', 's = σ + jω 叫做 {0}，單位是 {1}。', 's = σ + jω is called the ___, with the unit of ___.', [['複頻率 complex frequency', '共振頻率 resonant frequency', '截止頻率 cutoff frequency', '週期 period'], ['1/秒 inverse seconds', '秒 seconds', '伏特 volts', '歐姆 ohms']], 'st 要沒有單位才能放在 e 的指數上，所以 s 是 1/秒。');
  C('def', 3, A, '積分的下限', '單邊拉普拉斯的積分從 0^{-} 開始，是為了把 {0} 也算進去。', 'The one-sided transform starts at 0^{-} in order to include any ___ at t = 0.', [['t = 0 的脈衝或跳躍 impulse or discontinuity', '負時間的訊號 signal at negative time', '弦波的相位 phase of the sinusoid', '電阻的消耗 loss in the resistor']], 'δ(t) 就剛好在 0。');
  C('def', 4, A, '哪些電路可以做', '跟相量法比起來，拉普拉斯轉換還可以直接處理 {0}，而且一次給出 {1} 響應。', 'Unlike phasors, the Laplace transform handles ___ directly and gives the ___ response in one operation.', [['初始條件 initial conditions', '電阻的顏色 resistor colors', '電源的品牌 source brands', '導線長度 wire length'], ['全部（自然＋強迫）total (natural + forced)', '只有穩態 steady-state only', '只有自然 natural only', '只有直流 dc only']], '相量只能算弦波穩態。');
  C('def', 5, A, '步階和指數', 'u(t) 轉換成 {0}，e^{-at}u(t) 轉換成 {1}。', 'u(t) transforms to ___ and e^{-at}u(t) transforms to ___.', [['1/s', '1', 's', '1/s^2'], ['1/(s + a)', '1/(s - a)', 'a/s', 's/(s + a)']], '把 a = 0 代進第二個就變成第一個。');
  C('def', 6, A, '脈衝', 'δ(t) 的轉換是 {0}，因為 δ(t) 有 {1}。', 'The transform of δ(t) is ___, because of its ___.', [['1', '0', '1/s', '無限大 infinity'], ['篩選性質 sifting property', '週期性 periodicity', '對稱性 symmetry', '因果性 causality']], 'e^{-st} 在 t = 0 剛好是 1。');
  C('def', 7, A, '收斂', '轉換積分能不能收斂，要看 {0} 夠不夠大。', 'Whether the transform integral converges depends on how large the ___ is.', [['s 的實部 σ real part of s', 's 的虛部 ω imaginary part of s', '時間 t time', '頻率的單位 frequency unit']], 'e^{-jωt} 大小永遠是 1，只有 e^{-σt} 會衰減。');
  C('def', 8, A, 'sin 和 cos 怎麼分', 'cos ωt 和 sin ωt 的轉換分母都是 s^2 + ω^2；分子是 s 的是 {0}，分子是 ω 的是 {1}。', 'Both have the denominator s^2 + ω^2. The numerator is s for ___ and ω for ___.', [['cos ωt', 'sin ωt', 'e^{-ωt}', 'u(t)'], ['sin ωt', 'cos ωt', 'e^{-ωt}', 't']], '記法：cos 在 t = 0 是 1，用初值定理一代，分子要有 s 才會是 1。');

  const P = 'ch15-part1.html#prop';
  C('prA', 1, P, '線性', '幾個函數相加的轉換，等於 {0}。', 'The transform of a sum of functions equals ___.', [['各自轉換再相加 the sum of their transforms', '各自轉換再相乘 the product of their transforms', '只取最大的 the largest transform', '摺積 their convolution']], '相加可以拆，相乘不行。');
  C('prA', 2, P, '時移', '訊號晚 a 秒才開始，F(s) 要乘上 {0}。', 'Delaying a function by a seconds multiplies F(s) by ___.', [['e^{-as}', 'e^{as}', '1/a', '(s + a)']], '看到 e^{-as} 就想到「晚 a 秒」。');
  C('prA', 3, P, '頻移', '時間函數乘上 e^{-at}，F(s) 裡的 s 全部換成 {0}。', 'Multiplying f(t) by e^{-at} replaces every s in F(s) by ___.', [['s + a', 's - a', 'as', 's/a']], '方向跟指數的負號相反。');
  C('prA', 4, P, '時域微分', 'f′(t) 的轉換是 sF(s) 再 {0}。', 'The transform of f′(t) is sF(s) ___.', [['減 f(0^{-}) minus f(0^{-})', '加 f(0^{-}) plus f(0^{-})', '除以 s divided by s', '乘 f(0^{-}) times f(0^{-})']], '初始條件就是在這一步進來的。');
  C('prA', 5, P, '時域積分', '從 0 積到 t，在 s 域就是 {0}；所以 t 的轉換是 1/s 再除以 s。', 'Integrating from 0 to t corresponds to ___ in the s-domain.', [['除以 s dividing by s', '乘 s multiplying by s', '減初值 subtracting the initial value', '延遲 delaying']], '微分乘 s、積分除 s，剛好相反。');
  C('prA', 6, P, '乘 t', '時間函數乘 t，在 s 域是 {0}，再加負號。', 'Multiplying f(t) by t corresponds to ___ in the s-domain, with a minus sign.', [['對 s 微分 differentiation with respect to s', '對 s 積分 integration with respect to s', '乘 s multiplying by s', '除以 s dividing by s']], '乘 t^2 就微兩次，負負得正。');
  C('prA', 7, P, '縮放', '把 f(t) 在時間上壓縮成 f(2t)，F(s) 會 {0}。', 'Compressing f(t) into f(2t) makes F(s) ___.', [['變寬 F(s/2)，高度剩一半 expand to F(s/2), half as tall', '變窄 F(2s) compress to F(2s)', '不變 stay the same', '延遲 be delayed']], '時間越短，頻率越寬。');
  C('prA', 8, P, '方波怎麼轉換', '遇到方波、階梯，先寫成 {0} 的相加減，再用 {1} 性質。', 'For a rectangular or staircase waveform, first write it as a sum of ___, then use the ___ property.', [['延遲的步階 delayed step functions', '弦波 sinusoids', '指數 exponentials', '斜坡 ramps'], ['時移 time-shift', '頻移 frequency-shift', '縮放 scaling', '摺積 convolution']], '看每個時刻「跳多少」就好。', true);

  const Q = 'ch15-part1.html#perd';
  C('prB', 1, Q, '週期函數', '週期函數的轉換 = {0} 的轉換 ÷ (1 - e^{-Ts})。', 'The transform of a periodic function is the transform of ___ divided by 1 - e^{-Ts}.', [['第一個週期 the first period', '最後一個週期 the last period', '平均值 the average value', '最大值 the peak value']], '後面每個週期都只是第一個的延遲。');
  C('prB', 2, Q, '那個分母從哪來', '1/(1 - e^{-Ts}) 是 1 + e^{-Ts} + e^{-2Ts} + ⋯ 這個 {0} 的和。', '1/(1 - e^{-Ts}) is the sum of the ___ 1 + e^{-Ts} + e^{-2Ts} + ⋯.', [['無窮等比級數 infinite geometric series', '等差級數 arithmetic series', '泰勒級數 Taylor series', '傅立葉級數 Fourier series']], '公比 e^{-Ts}，高中學過的。');
  C('prB', 3, Q, '找週期', '求週期函數轉換的第一步是找出 {0}，再把 {1} 寫成步階函數。', 'First find the ___, then write ___ using step functions.', [['週期 T the period T', '初值 the initial value', '極點 the poles', '振幅 the amplitude'], ['第一個週期 the first period', '整個波形 the entire waveform', '平均值 the average', '最後一段 the last segment']], '', true);
  C('prB', 4, Q, '初值定理', '初值定理：f(0^{+}) = sF(s) 在 s → {0} 的極限。', 'Initial-value theorem: f(0^{+}) is the limit of sF(s) as s → ___.', [['∞', '0', '1', '-1']], '時間很小 ↔ s 很大，反過來的。');
  C('prB', 5, Q, '終值定理', '終值定理：f(∞) = sF(s) 在 s → {0} 的極限。', 'Final-value theorem: f(∞) is the limit of sF(s) as s → ___.', [['0', '∞', '1', '-1']], '時間很大 ↔ s 很小。');
  C('prB', 6, Q, '終值定理的條件', '終值定理要所有極點都在 {0}，唯一例外是 {1}。', 'The final-value theorem requires all poles in the ___, except for ___.', [['左半平面 left half of the s plane', '右半平面 right half of the s plane', '虛軸 the jω axis', '單位圓 the unit circle'], ['s = 0 的單一極點 a simple pole at s = 0', 's = 0 的重極點 a double pole at s = 0', 's = ±j 的極點 poles at s = ±j', 's = 1 的極點 a pole at s = 1']], 's = 0 的單一極點代表最後停在一個常數。');
  C('prB', 7, Q, '不能用的例子', 'sin t 不能用終值定理，因為它的極點在 {0} 上，會一直 {1}。', 'The final-value theorem fails for sin t because its poles lie on the ___, so it keeps ___.', [['虛軸 jω axis', '負實軸 negative real axis', '正實軸 positive real axis', '左半平面 left half plane'], ['振盪 oscillating', '衰減 decaying', '變大 growing', '等於 0 staying at zero']], '硬算會得到 0，但它根本沒有停下來。');
  C('prB', 8, Q, '拿來檢查', '算完 f(t) 之後，可以用 {0} 快速檢查 t = 0 的值對不對。', 'After finding f(t), you can quickly check its value at t = 0 with the ___.', [['初值定理 initial-value theorem', '終值定理 final-value theorem', '時移性質 time-shift property', '戴維寧定理 Thevenin theorem']], '考試省時間的好習慣。', true);

  const V = 'ch15-part2.html#simple';
  C('ivA', 1, V, '反轉換兩步驟', '求反轉換的兩步：先用 {0} 拆成簡單的項，再 {1}。', 'Two steps to find the inverse transform: decompose F(s) by ___, then find each term by ___.', [['部分分式 partial fraction expansion', '相量 phasors', '摺積 convolution', '微分 differentiation'], ['查表 matching entries in the table', '畫圖 drawing a graph', '量測 measurement', '猜 guessing']], '', true);
  C('ivA', 2, V, '真分式', '分子的次數 {0} 分母時，才能直接做部分分式；不然要先用長除法。', 'Partial fractions apply directly only when the degree of N(s) is ___ that of D(s); otherwise use long division first.', [['小於 less than', '等於 equal to', '大於 greater than', '大於或等於 greater than or equal to']], '例如 (3s + 1)/(s + 4) 要先除出 3。');
  C('ivA', 3, V, '零點和極點', '讓 N(s) = 0 的根叫 {0}，讓 D(s) = 0 的根叫 {1}。', 'The roots of N(s) = 0 are the ___, and the roots of D(s) = 0 are the ___.', [['零點 zeros', '極點 poles', '留數 residues', '係數 coefficients'], ['極點 poles', '零點 zeros', '留數 residues', '係數 coefficients']], '反轉換長什麼樣子，由極點決定。');
  C('ivA', 4, V, '單極點', '分母有 (s + 3)，f(t) 裡就會有 {0}。', 'A factor (s + 3) in the denominator gives a term ___ in f(t).', [['e^{-3t}', 'e^{3t}', 'sin 3t', 't^3']], '極點在 -3，指數就是 -3t。');
  C('ivA', 5, V, '蓋住法', '求 1/(s + 2) 前面的係數：把 {0} 蓋住，剩下的代 s = {1}。', 'To find the residue of 1/(s + 2), cover the factor ___ and substitute s = ___ into the rest.', [['(s + 2)', '分子 the numerator', 's', '整個分母 the whole denominator'], ['-2', '2', '0', '∞']], '這就是留數法（cover-up）。', true);
  C('ivA', 6, V, '常數項', '長除法除出來的常數 5，反轉換是 {0}。', 'A constant 5 left by long division has the inverse transform ___.', [['5δ(t)', '5u(t)', '5t', '5']], '因為 δ(t) ⇔ 1。5u(t) 是 5/s。');
  C('ivA', 7, V, '有 e^{-2s} 怎麼辦', 'F(s) 裡有 e^{-2s} 時，先 {0} 做反轉換，最後把每個 t 換成 {1}。', 'If F(s) contains e^{-2s}, first ___ and invert, then replace every t by ___.', [['拿掉它 remove it', '展開成級數 expand it in a series', '代 s = 2 substitute s = 2', '對它微分 differentiate it'], ['t - 2', 't + 2', '2t', 't/2']], 'u(t) 也要換成 u(t - 2)。', true);
  C('ivA', 8, V, '湊係數', '6/(s^2 + 4) 查表前要先寫成 3 · 2/(s^2 + 2^2)，因為 sin ωt 的分子必須是 {0}。', '6/(s^2 + 4) is written as 3 · 2/(s^2 + 2^2) because the numerator for sin ωt must be ___.', [['ω', 's', '1', 'ω^2']], '');

  const Z = 'ch15-part2.html#multi';
  C('ivB', 1, Z, '重極點要放幾項', '分母有 (s + 2)^3，部分分式要替它放 {0} 項。', 'A factor (s + 2)^3 requires ___ terms in the partial fraction expansion.', [['3', '1', '2', '6']], '三次方、二次方、一次方各一項。');
  C('ivB', 2, Z, '重極點的波形', '1/(s + a)^2 的反轉換是 {0}。', 'The inverse transform of 1/(s + a)^2 is ___.', [['te^{-at}', 'e^{-at}', 't^2e^{-at}', 'e^{-2at}']], '每多一次方就多一個 t。');
  C('ivB', 3, Z, '重極點的係數', '重極點最高次那項用 {0} 求；低一次的那項要先 {1} 再代值。', 'For a repeated pole, the top coefficient is found by ___; the next one requires you to ___ before substituting.', [['蓋住法 cover-up', '猜 guessing', '終值定理 final-value theorem', '摺積 convolution'], ['微分一次 differentiate once', '積分一次 integrate once', '開根號 take the square root', '乘 s multiply by s']], '也可以用比係數代替微分。', true);
  C('ivB', 4, Z, '複數極點的分子', '分母是解不出實根的二次式時，上面要放 {0}。', 'Over an irreducible quadratic factor, the numerator should be ___.', [['一次式 A_1s + A_2', '常數 A', '二次式 a quadratic', '0']], '少放 s 那一項就解不出來。');
  C('ivB', 5, Z, '配方法', '複數極點要把二次式用 {0} 寫成 (s + α)^2 + β^2；其中 α 決定 {1}，β 決定振盪頻率。', 'For complex poles, use ___ to write the quadratic as (s + α)^2 + β^2, where α sets the ___ and β the oscillation frequency.', [['配方法 completing the square', '因式分解 factoring', '長除法 long division', '通分 a common denominator'], ['衰減快慢 rate of decay', '振幅 amplitude', '相位 phase', '延遲 delay']], '');
  C('ivB', 6, Z, '看極點猜波形', '極點是一對複數、實部是負的，波形是 {0}。', 'A pair of complex poles with a negative real part gives a ___.', [['一邊晃一邊變小 damped sinusoid', '一直變大 growing exponential', '單純衰減不晃 pure exponential decay', '固定常數 constant']], '實部負 → 衰減；有虛部 → 會晃。');
  C('ivB', 7, Z, '極點在虛軸上', '極點剛好在 ±j2，波形是 {0}。', 'Poles at exactly ±j2 give a ___.', [['大小不變的 cos 2t、sin 2t undamped sinusoid', '衰減的指數 decaying exponential', '斜坡 ramp', '脈衝 impulse']], '實部 0 = 不衰減。');
  C('ivB', 8, Z, '不想用微分', '另一種求係數的方法是兩邊同乘分母，再 {0}；或代幾個好算的 s 值解聯立。', 'Another way is to multiply through by D(s) and ___, or to substitute convenient values of s and solve.', [['比較同次方的係數 equate coefficients of like powers', '兩邊微分兩次 differentiate twice', '兩邊取對數 take logarithms', '令 F(s) = 0 set F(s) = 0']], '課本叫 method of algebra。', true);

  const W = 'ch15-part3.html#conv';
  C('cvA', 1, W, '摺積在做什麼', '摺積就是把輸入切成很多小片，每一片都激起一個 {0}，再全部 {1}。', 'Convolution slices the input; each slice produces a scaled, delayed ___, and all of them are ___.', [['脈衝響應 impulse response', '步階 step', '相量 phasor', '直流 dc value'], ['加起來 added up', '乘起來 multiplied', '取最大 maximized', '取平均 averaged']], '');
  C('cvA', 2, W, 't 域和 s 域', '時域的摺積，在 s 域變成 {0}。', 'Convolution in the time domain becomes ___ in the s-domain.', [['相乘 multiplication', '相加 addition', '微分 differentiation', '摺積 convolution']], 'Y(s) = H(s)X(s)。');
  C('cvA', 3, W, '反過來小心', 'F_1(s)F_2(s) 的反轉換是 f_1(t) 和 f_2(t) 的 {0}，不是 {1}。', 'The inverse of F_1(s)F_2(s) is the ___ of f_1(t) and f_2(t), not their ___.', [['摺積 convolution', '普通相乘 product', '和 sum', '差 difference'], ['普通相乘 product', '摺積 convolution', '和 sum', '差 difference']], '最常見的錯。');
  C('cvA', 4, W, '脈衝響應', '系統的脈衝響應 h(t) 就是 {0} 的反轉換。', 'The impulse response h(t) is the inverse transform of ___.', [['轉移函數 H(s) the transfer function', '輸入 X(s) the input', '輸出 Y(s) the output', '1/s']], '輸入 δ(t) → X = 1 → Y = H。');
  C('cvA', 5, W, '跟 δ(t) 摺積', 'x(t) * δ(t) = {0}；x(t) * δ(t - 3) = {1}。', 'x(t) * δ(t) = ___ and x(t) * δ(t - 3) = ___.', [['x(t)', 'δ(t)', '1', '0'], ['x(t - 3)', 'x(t + 3)', '3x(t)', 'x(3)']], 'δ 就像「原封不動」的 1，延遲的 δ 只負責延遲。');
  C('cvA', 6, W, '跟 u(t) 摺積', 'x(t) * u(t) 等於把 x 從 0 到 t {0}。', 'x(t) * u(t) equals the ___ of x from 0 to t.', [['積分 integral', '微分 derivative', '平方 square', '延遲 delay']], '因為乘 1/s 就是積分。');
  C('cvA', 7, W, '積分的上下限', '訊號從 t = 0 開始、系統是 {0} 的，摺積積分只要從 0 積到 {1}。', 'If the signal starts at t = 0 and the system is ___, the convolution integral runs from 0 to ___.', [['因果 causal', '週期 periodic', '非線性 nonlinear', '時變 time-varying'], ['t', '∞', '1', 'T']], '還沒發生的輸入不會影響現在。');
  C('cvA', 8, W, '順序', 'x(t) * h(t) 和 h(t) * x(t) {0}，所以要翻的時候挑 {1} 的那個翻。', 'x(t) * h(t) and h(t) * x(t) are ___, so fold whichever function is ___.', [['一樣 the same', '差一個負號 opposite in sign', '互為倒數 reciprocals', '沒有關係 unrelated'], ['簡單 simpler', '複雜 more complicated', '比較長 longer', '比較高 taller']], '交換律。', true);

  const G = 'ch15-part3.html#graph';
  C('cvB', 1, G, '四個步驟', '圖解摺積的順序：翻面 → {0} → 相乘 → {1}。', 'Graphical convolution: folding → ___ → multiplication → ___.', [['平移 displacement', '微分 differentiation', '縮放 scaling', '取樣 sampling'], ['積分（算面積）integration', '微分 differentiation', '平移 displacement', '翻面 folding']], '', true);
  C('cvB', 2, G, '翻面', '把 h(λ) 變成 h(-λ)，圖形會 {0}。', 'Changing h(λ) into h(-λ) ___.', [['左右翻面 takes the mirror image about the vertical axis', '上下翻面 flips it upside down', '往右移 shifts it right', '變寬 widens it']], '');
  C('cvB', 3, G, '積分變數', '做摺積積分時，積分變數是 {0}，而 t 要當成 {1}。', 'In the convolution integral, the variable of integration is ___, while t is treated as a ___.', [['λ', 't', 's', 'ω'], ['常數 constant', '變數 variable', '頻率 frequency', '面積 area']], 't 是「現在幾點」，λ 是「輸入發生的時間」。');
  C('cvB', 4, G, '面積代表什麼', '某個 t 的 y(t)，就是兩條曲線 {0} 之後底下的面積。', 'The value y(t) at a given t is the area under the ___ of the two curves.', [['相乘 product', '相加 sum', '相減 difference', '微分 derivative']], '沒重疊的地方乘起來是 0。');
  C('cvB', 5, G, '分段的時機', '算圖解摺積要分段，每當方塊的邊緣 {0}，就要開新的一段。', 'Start a new interval whenever an edge of the moving block ___.', [['碰到另一個圖形的轉折 meets a corner of the other waveform', '移動了 1 秒 has moved 1 s', '高度變成 0 becomes zero', '回到原點 returns to the origin']], '重疊範圍的上下限改變了。', true);
  C('cvB', 6, G, '兩個方波', '兩個寬度不同的方波做摺積，結果是 {0}；寬度一樣時是 {1}。', 'Convolving two pulses of different widths gives a ___; with equal widths it gives a ___.', [['梯形 trapezoid', '方波 rectangle', '脈衝 impulse', '指數 exponential'], ['三角形 triangle', '方波 rectangle', '梯形 trapezoid', '弦波 sinusoid']], 'Example 15.12 就是梯形。');
  C('cvB', 7, G, '總長度', '寬 1 秒和寬 2 秒的訊號做摺積，結果寬 {0} 秒。', 'Convolving signals that last 1 s and 2 s gives a result lasting ___ s.', [['3', '2', '1', '4']], '寬度相加。拿來檢查答案很好用。');
  C('cvB', 8, G, '檢查答案', '分段的答案，相鄰兩段在交界的時間要 {0}（輸入沒有脈衝時）。', 'Adjacent pieces of the answer must ___ at the boundary time (when there are no impulses).', [['相等 agree', '相差 1 differ by one', '都是 0 both be zero', '正負相反 have opposite signs']], '接不起來就是上下限寫錯。', true);

  const O = 'ch15-part4.html#ode';
  C('ode', 1, O, '解題四步驟', '解微分方程：每一項取拉普拉斯 → 代 {0} → 解出 Y(s) → {1}。', 'Solve: transform each term → insert the ___ → solve for Y(s) → take the ___.', [['初始條件 initial conditions', '極點 poles', '週期 period', '頻率 frequency'], ['反轉換 inverse transform', '微分 derivative', '摺積 convolution', '終值 final value']], '', true);
  C('ode', 2, O, '一次微分', 'dv/dt 轉換後是 {0}。', 'dv/dt transforms to ___.', [['sV(s) - v(0)', 'sV(s)', 'V(s)/s', 'sV(s) + v(0)']], '初值要扣掉，正負號很容易寫錯。');
  C('ode', 3, O, '兩次微分', 'v″ 轉換後是 s^2V(s) 減 {0} 再減 {1}。', 'v″ transforms to s^2V(s) minus ___ minus ___.', [['sv(0)', 'v(0)', 's^2v(0)', 'v(0)/s'], ['v′(0)', 'v(0)', 'sv′(0)', 'v″(0)']], 'v(0) 陪一個 s，v′(0) 不用。');
  C('ode', 4, O, '積分項', '∫₀^{t} y dτ 轉換後是 {0}。', '∫₀^{t} y dτ transforms to ___.', [['Y(s)/s', 'sY(s)', 'Y(s) - y(0)', '1/Y(s)']], '有 1/s 就先兩邊同乘 s。');
  C('ode', 5, O, '兩種響應', '答案裡，形狀跟輸入一樣的部分是 {0} 響應；由方程本身的極點決定的是 {1} 響應。', 'The part of the solution shaped like the input is the ___ response; the part set by the poles of the equation itself is the ___ response.', [['強迫 forced', '自然 natural', '脈衝 impulse', '頻率 frequency'], ['自然 natural', '強迫 forced', '脈衝 impulse', '頻率 frequency']], '');
  C('ode', 6, O, '跟古典解法比', '用拉普拉斯解微分方程的好處是 {0}。', 'An advantage of the Laplace method over the classical method is that ___.', [['初始條件一開始就放進去 initial conditions are included from the start', '不用做代數 no algebra is needed', '不用查表 no table is needed', '答案永遠是弦波 the answer is always sinusoidal']], '古典解法最後還要解聯立求常數。');
  C('ode', 7, O, 'RLC 電路為什麼會有積分', '對 RLC 串聯寫 KVL，{0} 的電壓是電流的積分，{1} 的電壓是電流的微分。', 'In the KVL equation of a series RLC circuit, the ___ voltage is an integral of the current and the ___ voltage is a derivative.', [['電容 capacitor', '電感 inductor', '電阻 resistor', '電源 source'], ['電感 inductor', '電容 capacitor', '電阻 resistor', '電源 source']], '同一條式子有微分又有積分，就叫微積分方程。');
  C('ode', 8, O, '最後檢查', '算完 y(t)，先代 {0} 看是不是等於題目給的初值。', 'After finding y(t), substitute ___ and compare with the given initial value.', [['t = 0', 't = ∞', 's = 0', 's = ∞']], '5 秒就能抓到大部分的計算錯誤。', true);

  window.__CH15C = { name: 'ch15c', items };
})();
