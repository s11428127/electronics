/* CH16 專用名詞（12/31）。ch15-dict.js 之後載入。 */
(function () {
  'use strict';
  const E = window.__EE; if (!E) return;
  E.registerTerms({
    's域阻抗': { zh: 's 域阻抗', en: 'impedance in the s-domain', plain: '零初值時，元件的「電壓 ÷ 電流」。跟 CH9 的阻抗一樣，只是把 jω 換成 s。', unit: 'R、sL、1/(sC)（Ω）', why: '有了它，電感、電容就能當成電阻來串聯、並聯、分壓。' },
    '初值電源': { zh: '初值電源', en: 'initial-condition source', plain: '電感本來就有電流、電容本來就有電壓。在 s 域，這份「存貨」畫成一顆多出來的電源。', unit: 'Li(0⁻)、v(0⁻)/s、i(0⁻)/s、Cv(0⁻)', why: '畫成電源之後，初始條件就不用另外處理，寫 KVL、KCL 時自動算進去。' },
    '疊加': { zh: '疊加', en: 'superposition', plain: '好幾個電源同時作用，可以一次只留一個、各算各的，最後加起來。', unit: 'V = V₁ + V₂ + V₃', why: '電源和初值可以分開算，每一塊都很簡單。' },
    '全響應': { zh: '全響應', en: 'complete response', plain: '暫態＋穩態，從開關動的那一刻到最後，全部的答案。', unit: 'v(t)，t &gt; 0', why: 'CH7、CH8 要分開算再湊常數；s 域一次就全部出來。' },
    '系統': { zh: '系統', en: 'system', plain: '一個盒子：給它一個輸入，它吐一個輸出。電路就是一種系統。', unit: 'x(t) → 系統 → y(t)', why: '不用管裡面怎麼接，只問輸入跟輸出的關係。' },
    '階梯法': { zh: '階梯法', en: 'ladder method', plain: '先假裝輸出是 1（1 V 或 1 A），從輸出一路往回推，看輸入要多少。', unit: 'H = 1/(推回去的輸入)', why: '梯子形狀的電路，這樣做不用解聯立。' },
    '狀態變數': { zh: '狀態變數', en: 'state variables', plain: '電路的「記憶」：電容記得電壓、電感記得電流。知道它們現在是多少，加上輸入，未來就全部決定了。', unit: 'v_C、i_L', why: '就像存檔點：只要記住這幾個數字，不用記過去發生什麼。' },
    '狀態方程': { zh: '狀態方程', en: 'state equation', plain: '說明每個狀態變數「下一刻怎麼變」的方程，左邊全是一次微分。', unit: 'ẋ = Ax + Bz', why: '再多階的電路，都變成一組一次微分，電腦很會算。' },
    '輸出方程': { zh: '輸出方程', en: 'output equation', plain: '從狀態變數和輸入算出你想看的輸出，沒有微分。', unit: 'y = Cx + Dz', why: '同一個電路可以有很多種輸出，只要換這一條就好。' },
    '網路合成': { zh: '網路合成', en: 'network synthesis', plain: '分析倒過來：先決定要什麼 H(s)，再找一個做得出來的電路。', unit: 'H(s) → R、L、C', why: '設計濾波器就是這樣做的。答案可以不只一個。' },
    '振盪器': { zh: '振盪器', en: 'oscillator', plain: '故意把極點放在 jω 軸上，讓它自己一直晃，不衰減也不變大。', unit: '極點 ±jω₀', why: '時脈、收音機的載波都要它。' },
    '有界': { zh: '有界', en: 'bounded', plain: '不會跑到無限大。穩定的電路：h(t) 最後要回到 0。', unit: 'lim h(t) = 有限', why: '不有界的電路，實際上會燒掉或卡在電源電壓。' },
    '先接後斷': { zh: '先接後斷開關', en: 'make-before-break switch', plain: '換邊時先碰到新的接點，才放開舊的。', unit: '—', why: '電感的電流不能突然斷，這樣電流才有路走。' }
  });
})();
