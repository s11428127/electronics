/* ============================================================
   HW4 詳解「⚠ 你作業錯過的地方」（使用者 12/14 交作業前自己對過的錯誤清單）
   掛到 window.__HW4 的步驟 why 後面＋提示前面；要在 hw4-bank.js 之後、exbook 渲染前載入
   ============================================================ */
(function () {
  'use strict';
  const B = window.__HW4; if (!B) return;
  const W = (was, ok, why) => '<div class="hw-warn">⚠ <b>你作業寫成：</b>' + was + '<br>✓ <b>要寫：</b>' + ok + (why ? '<br><span>' + why + '</span>' : '') + '</div>';
  const N = t => '<div class="hw-warn">⚠ ' + t + '</div>';
  /* [題目 id, 第幾步, 警告, 提示裡的一句] */
  const LIST = [
    ['hw4-2', 2, N('<b>你作業漏了這一行。</b>(2) 問「峰值<b>和</b> rms」兩個都要寫：v<sub>S,rms</sub> = 13.4/√2 ≈ 9.48 V。'), '(2) 峰值和 rms 都要寫'],
    ['hw4-3', 2, W('v<sub>C</sub> = V<sub>M</sub> − (V<sub>γ</sub> + V<sub>B</sub>)', 'v<sub>C</sub> = <b>v<sub>S</sub></b> − (V<sub>γ</sub> + V<sub>B</sub>)', '充電中 v<sub>C</sub> 跟著 v<sub>S</sub> 一起漲；V<sub>M</sub> − (…) 是 T/4 充滿以後（範圍 ③）的值。'), '範圍 ② 的 v<sub>C</sub> 還在跟著 v<sub>S</sub> 走，不是 V<sub>M</sub>'],
    ['hw4-3b', 4, W('最後答案 I<sub>D1</sub> = 1.86 mA', 'I<sub>D1</sub> = <b>1.43 mA</b>', '1.86 mA 是「三顆都 ON」第一次假設算出來的，假設錯了就整個作廢，答案要用改假設後的數字。'), '最後答案要用改假設後的 I<sub>D1</sub>'],
    ['hw4-4', 0, N('<b>你作業沒標氧化層。</b>閘極和基板中間那層一定要標「SiO<sub>2</sub>（氧化層）」。'), '剖面圖要標氧化層 SiO<sub>2</sub>'],
    ['hw4-4', 5, N('四端畫法的 <b>B 腳一定要有箭頭</b>：NMOS 箭頭<b>指向通道</b>（P → N）。'), null],
    ['hw4-4', 6, N('<b>你作業的 B 腳沒箭頭。</b>偏壓電路用四端符號時，B 的箭頭也要畫，NMOS 指向內。'), 'B 腳要有箭頭（NMOS 指向內）'],
    ['hw4-4', 7, W('非飽和區 i<sub>D</sub> = K<sub>n</sub>[2(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>…]（前項也平方）', 'i<sub>D</sub> = K<sub>n</sub>[2(v<sub>GS</sub> − V<sub>TN</sub>)v<sub>DS</sub> − v<sub>DS</sub><sup>2</sup>]', '只有 v<sub>DS</sub> 平方；(v<sub>GS</sub> − V<sub>TN</sub>) 平方的是<b>飽和區</b>。'), '非飽和區前項 (v<sub>GS</sub> − V<sub>TN</sub>) 不平方'],
    ['hw4-5', 1, W('v<sub>SG</sub> &lt; V<sub>TP</sub>', 'v<sub>SG</sub> &lt; <b>−</b>V<sub>TP</sub>', 'V<sub>TP</sub> 是負的（例 −1 V），−V<sub>TP</sub> 才是正的門檻（1 V）；v<sub>SG</sub> 是正的，跟負數比沒意義。'), '截止：v<sub>SG</sub> &lt; −V<sub>TP</sub>（有負號）'],
    ['hw4-5', 5, W('簡化符號的箭頭方向畫反', '箭頭在 S、<b>指向元件內部</b>', '箭頭＝電流方向。PMOS 電流從 S 流<b>進</b>元件、從 D 出來。課本把 PMOS 的 S 畫在上面，箭頭往內（往通道）。'), 'PMOS 箭頭＝電流從 S 流進去'],
    ['hw4-5', 7, W('飽和區 i<sub>D</sub> = K<sub>n</sub>(v<sub>SG</sub> + Tp)<sup>2</sup>', 'i<sub>D</sub> = <b>K<sub>p</sub></b>(v<sub>SG</sub> + <b>V<sub>TP</sub></b>)<sup>2</sup>', 'PMOS 一律用 K<sub>p</sub>；V<sub>TP</sub> 不要省成 Tp。截止條件同 (2)：v<sub>SG</sub> &lt; −V<sub>TP</sub>。'), 'PMOS 用 K<sub>p</sub>、(v<sub>SG</sub> + V<sub>TP</sub>)'],
    ['hw4-6', 0, N('<b>你作業的 B 沒接地。</b>題目說 B 與 S 接在一起接地，剖面圖 B 腳下面要畫接地符號。'), 'B 要接地'],
    ['hw4-6', 1, W('V<sub>TN</sub> &lt; 0 &lt; v<sub>GS</sub>', 'V<sub>TN</sub> &lt; v<sub>GS</sub>（v<sub>GS</sub> 正負都可以）', '0 &lt; v<sub>GS</sub> 只是增強模式那一段；空乏模式 V<sub>TN</sub> &lt; v<sub>GS</sub> &lt; 0 也導通。'), '導通只要 V<sub>TN</sub> &lt; v<sub>GS</sub>'],
    ['hw4-6', 2, N('<b>你作業只畫了增強模式。</b>(3) 要兩種都寫：空乏模式（電池<b>負端</b>接 G）＋增強模式（正端接 G）。標題寫「增強模式／空乏模式」，不要寫成 ENMOS／DNMOS（那是元件名稱）。'), '(3) 空乏模式、增強模式兩種都要'],
    ['hw4-6', 3, N('B 也要接地（跟 S 接在一起）。'), null],
    ['hw4-6', 5, N('<b>你作業的 B 腳沒箭頭。</b>四端符號 B 的箭頭指向內（N 通道）。兩種接法都要畫。'), 'B 腳箭頭指向內'],
    ['hw4-6', 7, W('飽和區寫成非飽和公式', '飽和：i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>；非飽和：K<sub>n</sub>[2(v<sub>GS</sub> − V<sub>TN</sub>)v<sub>DS</sub> − v<sub>DS</sub><sup>2</sup>]', '飽和＝「括號平方」、跟 v<sub>DS</sub> 無關；有 v<sub>DS</sub> 的那條是非飽和。'), '飽和＝括號平方，沒有 v<sub>DS</sub>'],
    ['hw4-7', 0, N('<b>你作業原本只寫文字。</b>(1) 要<b>畫</b>通道樣子：(a) 均勻 (b) 汲極端變薄 (c) 汲極端夾止 (d) 夾止點往 S 移。'), '(1) 通道形狀要用畫的'],
    ['hw4-7', 3, W('截止 v<sub>GS</sub> &lt; V<sub>TN</sub> &lt; 0', 'v<sub>GS</sub> &lt; V<sub>TN</sub>', '這題是增強型 NMOS，V<sub>TN</sub> &gt; 0；&lt; 0 是空乏型才有的。'), '增強型 V<sub>TN</sub> &gt; 0，截止只寫 v<sub>GS</sub> &lt; V<sub>TN</sub>']
  ];
  LIST.forEach(([id, k, w, h]) => {
    const it = B.items.find(x => x.id === id); if (!it || !it.steps[k]) return;
    it.steps[k].why = (it.steps[k].why || '') + w;
    if (h) it._miss = (it._miss || []).concat(h);
  });
  B.items.forEach(it => { if (it._miss) it.hint = '<span class="hw-warn-h">⚠ 你上次錯在：' + it._miss.join('；') + '</span><br>' + (it.hint || ''); });
})();
