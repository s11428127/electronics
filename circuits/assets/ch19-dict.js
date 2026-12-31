/* CH19 專用名詞（12/31）。ch16-dict.js 之後載入。 */
(function () {
  'use strict';
  const E = window.__EE; if (!E) return;
  E.registerTerms({
    '埠': { zh: '埠', en: 'port', plain: '電路對外的一對接頭。插座就是一個埠：一孔進、一孔出，進去多少電流就出來多少。', unit: '一對端子', why: '只看對外的接頭，就不用管裡面怎麼接。' },
    '雙埠網路': { zh: '雙埠網路', en: 'two-port network', plain: '有兩對接頭的盒子：左邊是輸入、右邊是輸出。放大器、變壓器、一段電線都是。', unit: 'V₁、I₁、V₂、I₂', why: '複雜的電路壓成四個數字，接在哪裡都能算。' },
    'z參數': { zh: 'z 參數', en: 'z (impedance) parameters', plain: '用電流算電壓的四個數字，單位都是 Ω。把另一邊「拔掉不接」就能量出來。', unit: 'z₁₁、z₁₂、z₂₁、z₂₂（Ω）', why: 'T 型電路用它最快。' },
    'y參數': { zh: 'y 參數', en: 'y (admittance) parameters', plain: '用電壓算電流的四個數字，單位都是 S。把另一邊「用線短路」就能量出來。', unit: 'y₁₁、y₁₂、y₂₁、y₂₂（S）', why: 'Π 型電路用它最快；有些電路沒有 z，只好用 y。' },
    'h參數': { zh: 'h 參數（混合）', en: 'hybrid parameters', plain: '混搭款：左邊像 z（用串聯寫），右邊像 y（用並聯寫）。四個數字單位都不一樣。', unit: 'h₁₁ Ω、h₁₂ 無、h₂₁ 無、h₂₂ S', why: '電晶體用這組最好量，規格書上寫的就是它。' },
    'g參數': { zh: 'g 參數（反混合）', en: 'inverse hybrid parameters', plain: 'h 的反過來：左邊用並聯寫、右邊用串聯寫。', unit: 'g₁₁ S、g₁₂ 無、g₂₁ 無、g₂₂ Ω', why: '場效電晶體常用；它是 h 的反矩陣。' },
    '傳輸參數': { zh: '傳輸參數（ABCD）', en: 'transmission (ABCD) parameters', plain: '已知右邊（收到的），推左邊（要送多少）。像寄包裹：要讓對方收到 10 個，得寄出幾個。', unit: 'A 無、B Ω、C S、D 無', why: '很多段接在一起時，矩陣直接相乘就好，電力線、電纜都用它。' },
    '反傳輸參數': { zh: '反傳輸參數', en: 'inverse transmission (t) parameters', plain: '傳輸參數反過來：已知左邊推右邊。', unit: 'a、b、c、d', why: '第六組，補齊所有組合。' },
    '互易': { zh: '互易', en: 'reciprocal', plain: '左邊推、右邊量；跟右邊推、左邊量，結果一樣。只有 R、L、C（沒有相依電源）的電路一定互易。', unit: 'z₁₂ = z₂₁', why: '四個數字只要算三個，還能畫成 T 型或 Π 型。' },
    '對稱雙埠': { zh: '對稱', en: 'symmetrical', plain: '左右翻過來長得一樣。', unit: 'z₁₁ = z₂₂', why: '再少算一個。' },
    '驅動點阻抗': { zh: '驅動點阻抗', en: 'driving-point impedance', plain: '同一邊的電壓 ÷ 同一邊的電流，就是「看進去」的阻抗。', unit: 'z₁₁、z₂₂', why: '用來跟「轉移」的 z₁₂、z₂₁ 分開。' },
    '轉移阻抗': { zh: '轉移阻抗', en: 'transfer impedance', plain: '這邊的電壓 ÷ 那邊的電流：兩邊互相影響多少。', unit: 'z₁₂、z₂₁', why: '兩個都是 0，代表兩邊完全沒關係。' },
    'T型等效': { zh: 'T 型等效', en: 'T-equivalent circuit', plain: '互易的雙埠都能畫成三顆阻抗排成 T：中間 z₁₂，左右補滿。', unit: 'z₁₁ − z₁₂、z₁₂、z₂₂ − z₁₂', why: '看到 T 型電路，z 參數直接用眼睛讀。' },
    'Π型等效': { zh: 'Π 型等效', en: 'Π-equivalent circuit', plain: '三顆導納排成 Π：橫的 −y₁₂，左右補滿。', unit: 'y₁₁ + y₁₂、−y₁₂、y₂₂ + y₁₂', why: '看到 Π 型電路，y 參數直接讀。' },
    '導抗': { zh: 'immittance', en: 'immittance', plain: 'impedance（阻抗）＋ admittance（導納）合起來的字，z 和 y 的總稱。', unit: 'z、y', why: '兩組一起講時不用說兩次。' }
  });
})();
