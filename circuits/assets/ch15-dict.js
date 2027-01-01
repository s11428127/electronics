/* CH15 專用名詞（12/23）。放在這裡而不是 shared/terms.js：避免跟同時進行的其他科互相蓋掉。 */
(function () {
  'use strict';
  const E = window.__EE; if (!E) return;
  E.registerTerms({
    '拉普拉斯轉換': { zh: '拉普拉斯轉換', en: 'Laplace transform', plain: '一台翻譯機：把「隨時間變的函數 f(t)」翻成「s 的分式 F(s)」。翻過去之後，微分變成乘 s、積分變成除以 s，微分方程就變成國中的代數題。', unit: 'F(s) = ∫₀<sup>∞</sup> f(t)e<sup>−st</sup>dt', why: '微分方程很難解，代數方程很好解。繞一圈過去算完再翻回來，比硬解快。' },
    '複頻率': { zh: '複頻率', en: 'complex frequency', plain: '就是 s = σ + jω。σ 管「衰減多快」，ω 管「晃多快」，一個數字同時記兩件事。', unit: 's = σ + jω（1/秒）', why: 'CH14 的 jω 只能講穩定的弦波；加上 σ 才能講「一邊晃一邊變小」的暫態。' },
    't域': { zh: 't 域（時域）', en: 'time domain', plain: '平常看到的世界：橫軸是時間，示波器上的波形就是 t 域。', unit: 'f(t)', why: '跟 s 域對照用。大寫 F(s) 在 s 域，小寫 f(t) 在 t 域。' },
    's域': { zh: 's 域', en: 's-domain', plain: '翻譯過去的世界：函數變成 s 的分式，微分變成乘法。', unit: 'F(s)', why: '在這裡只要做代數。' },
    '收斂區': { zh: '收斂區', en: 'region of convergence', plain: 'e<sup>−st</sup> 要壓得住 f(t)，面積才會是有限的數字。s 的實部要大到什麼程度才壓得住，那一塊就叫收斂區。', unit: 'Re(s) = σ &gt; σ<sub>c</sub>', why: '不是每個函數都能轉換。電路裡用到的都可以，所以課本之後就不再寫它。' },
    '單位脈衝': { zh: '單位脈衝', en: 'unit impulse', plain: '像拿槌子敲一下：時間趨近 0、力道無限大，但「總量」剛好是 1。', unit: 'δ(t)，面積 = 1', why: '敲一下看系統怎麼反應，就能知道這個系統對任何輸入會怎麼反應。' },
    '篩選性質': { zh: '篩選性質', en: 'sifting property', plain: '函數乘上 δ 再積分，只會留下「敲的那一瞬間」的函數值。像拍照，只抓到按快門那一刻。', unit: '∫f(t)δ(t − a)dt = f(a)', why: 'ℒ[δ(t)] = 1 就是靠它，一步就算完。' },
    '時移': { zh: '時移', en: 'time shift', plain: '波形整個往後延 a 秒，F(s) 就乘 e<sup>−as</sup>。看到 e<sup>−as</sup> 就想到「晚 a 秒才開始」。', unit: 'f(t − a)u(t − a) ⇔ e<sup>−as</sup>F(s)', why: '方波、脈波、斷斷續續的波形，都能拆成「延遲的步階」相加。' },
    '頻移': { zh: '頻移', en: 'frequency shift', plain: '在時間上乘 e<sup>−at</sup>（讓它衰減），F(s) 裡每個 s 就換成 s + a。', unit: 'e<sup>−at</sup>f(t) ⇔ F(s + a)', why: '衰減的 cos、sin 不用重新積分，換 s 就好。' },
    '初值定理': { zh: '初值定理', en: 'initial-value theorem', plain: '不用轉回去，直接從 F(s) 看出 t = 0 時的值：乘 s、讓 s 跑到無限大。', unit: 'f(0) = lim<sub>s→∞</sub> sF(s)', why: '拿來檢查答案：算出來的 f(0) 跟題目給的對不對。' },
    '終值定理': { zh: '終值定理', en: 'final-value theorem', plain: '直接從 F(s) 看出最後停在哪：乘 s、讓 s = 0。但前提是它「真的會停下來」。', unit: 'f(∞) = lim<sub>s→0</sub> sF(s)', why: '極點都在左半平面（s = 0 單一極點例外）才能用；一直晃的 sin 沒有終值。' },
    '部分分式': { zh: '部分分式', en: 'partial fraction expansion', plain: '把一個大分式拆成幾個小分式相加，像把 5/6 拆成 1/2 + 1/3。拆開之後每一個都能在表上查到。', unit: 'k₁/(s + p₁) + k₂/(s + p₂) + ⋯', why: '轉換表只有小分式，大的查不到，要先拆。' },
    '留數': { zh: '留數', en: 'residue', plain: '部分分式每一項上面那個數字 k。它就是那個 e<sup>−pt</sup> 的份量。', unit: 'k<sub>i</sub> = (s + p<sub>i</sub>)F(s) 代 s = −p<sub>i</sub>', why: '用「蓋住法」一次就能算出一個，不必解聯立。' },
    '單極點': { zh: '單極點', en: 'simple pole', plain: '分母的根只出現一次，例如 (s + 2)。對應一個 e<sup>−2t</sup>。', unit: '1/(s + p)', why: '最簡單的情況，蓋住法直接解決。' },
    '重極點': { zh: '重極點', en: 'repeated pole', plain: '同一個根出現兩次以上，例如 (s + 2)<sup>2</sup>。會多出帶 t 的項 te<sup>−2t</sup>。', unit: '1/(s + p)<sup>n</sup>', why: '拆的時候每個次方都要放一項，少放就解不出來。' },
    '複數極點': { zh: '複數極點', en: 'complex poles', plain: '分母有解不出實根的二次式，根是一對 −α ± jβ。對應「一邊晃一邊衰減」的波。', unit: 's = −α ± jβ', why: '實部管衰減、虛部管晃的頻率。' },
    '配方法': { zh: '配方法', en: 'completing the square', plain: '把 s<sup>2</sup> + as + b 改寫成 (s + α)<sup>2</sup> + β<sup>2</sup>。國中學過的配方，用來對上表裡的 cos、sin。', unit: '(s + α)<sup>2</sup> + β<sup>2</sup>', why: '避開複數運算，直接查表。' },
    '摺積': { zh: '摺積（卷積）', en: 'convolution', plain: '把輸入切成一小條一小條，每一條都激起一個反應，再把現在還留著的反應全部加起來。', unit: 'y(t) = ∫₀<sup>t</sup> x(λ)h(t − λ)dλ', why: '只要知道系統「被敲一下」的反應，就能算出任何輸入的輸出。' },
    '脈衝響應': { zh: '脈衝響應', en: 'impulse response', plain: '敲系統一下（輸入 δ），它的反應 h(t)。像敲一下鐘聽它怎麼響。', unit: 'h(t) = ℒ⁻¹[H(s)]', why: '它就是轉移函數 H(s) 的時域版，是系統的身分證。' },
    '因果系統': { zh: '因果系統', en: 'causal system', plain: '還沒敲它之前不會有反應：h(t) = 0（t &lt; 0）。真實的電路都是。', unit: 'h(t) = 0，t &lt; 0', why: '因為這樣，摺積積分的上限只要到 t，不用到無限大。' },
    '微積分方程': { zh: '微積分方程', en: 'integrodifferential equation', plain: '同一條式子裡又有微分、又有積分。RLC 電路寫 KVL 就會長這樣（電感是微分、電容是積分）。', unit: 'dy/dt + ay + b∫y = x', why: '用拉普拉斯：微分變 s、積分變 1/s，一起變成代數。' },
    '初始條件': { zh: '初始條件', en: 'initial condition', plain: '開關切換那一刻，電容上原本有多少電壓、電感裡原本有多少電流。', unit: 'v(0)、v′(0)', why: '拉普拉斯在轉換微分的時候就把它吃進去，不用最後再解常數。' }
  });
})();
