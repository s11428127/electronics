/* ============================================================
   電子學 CH4 PART 3（投影片 4-75～4-115）—— 互動模組（SVG）＋小測驗
   kb-buf：CS（A_v = −10、R_o = 10 kΩ）直接推 R_L vs 中間插 CD（Example 4.7：g_m = 11.3、R_S ∥ r_o = 0.708 k）
   需要：ch3-kit.js（__K3）、ch3-figs4.js（F4）、ch3-common.js（__c3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, B = window.__c3 && window.__c3.bench;
  if (!K || !K.F4 || !B) return;
  const { L, R } = K, { t, box } = K.F4;
  const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
  const RL = [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100];
  const AV = 10, RO = 10, GM = 11.3, RSO = 0.75 * 12.5 / 13.25;
  const kfmt = v => v < 1 ? (v * 1000).toFixed(0) + ' Ω' : v + ' kΩ';

  B('#kb-buf', {
    h: 300,
    ctrls: [{ id: 'k', label: '負載 R<sub>L</sub>', min: 0, max: RL.length - 1, step: 1, value: 2, fmt: v => kfmt(RL[v]) }],
    art: st => {
      const rl = RL[st.k];
      const direct = AV * rl / (rl + RO);
      const re = RSO * rl / (RSO + rl), cd = GM * re / (1 + GM * re), buf = AV * cd;
      const x0 = 190, x1 = 600, w = x1 - x0, X = v => x0 + w * Math.min(1, v / AV);
      let s = t(20, 36, '|v<sub>o</sub>|（輸入 1 V 時）', { a: 'start', fs: 13 });
      s += t(x0 - 12, 90, '理想 −10', { a: 'end', fs: 12.5, cls: 'tm' }) + R(x0, 72, w, 26, 'acc', 'opacity:.18') + t(x1 - 6, 90, '10', { a: 'end', fs: 12 });
      s += t(x0 - 12, 146, 'CS 直接推 R<sub>L</sub>', { a: 'end', fs: 12.5 }) + R(x0, 128, Math.max(0, X(direct) - x0), 26, 'acc', 'opacity:.45');
      s += t(Math.min(X(direct) + 6, x1 - 40), 146, f2(direct), { a: 'start', fs: 12 });
      s += t(x0 - 12, 202, 'CS → CD → R<sub>L</sub>', { a: 'end', fs: 12.5, cls: 'ta' }) + R(x0, 184, Math.max(0, X(buf) - x0), 26, 'acc', 'opacity:.85');
      const lx = X(buf) > x1 - 60; s += t(lx ? X(buf) - 6 : X(buf) + 6, 202, f2(buf), { a: lx ? 'end' : 'start', fs: 12, cls: lx ? '' : 'ta' });
      s += L(x0, 60, x0, 222, 'ln');
      s += box(40, 236, 560, 50, 'R<sub>L</sub> = ' + kfmt(rl) + '：直接 ' + f3(rl / (rl + RO)) + ' 倍分壓；插 CD 後 R<sub>o</sub> ≈ 78.8 Ω，A<sub>v,CD</sub> = ' + f3(cd), 'card', 12.5);
      return s;
    },
    msg: st => {
      const rl = RL[st.k], direct = AV * rl / (rl + RO);
      const re = RSO * rl / (RSO + rl), cd = GM * re / (1 + GM * re), buf = AV * cd;
      let m = 'CS 的 R<sub>o</sub> = 10 kΩ 跟 R<sub>L</sub> 分壓：只剩 <b>' + f2(direct) + '</b>；中間插 CD（R<sub>i</sub> 很大、R<sub>o</sub> 很小）：<b>' + f2(buf) + '</b>。';
      if (rl <= 1) m += ' R<sub>L</sub> 很小時差最多：這就是 4-82「上下級阻抗銜接不佳 → 加入電壓緩衝電路（CD）」。';
      else if (rl >= 50) m += ' R<sub>L</sub> 很大時 CS 自己就推得動，CD 反而因為 A<sub>v</sub> &lt; 1 小輸一點點。';
      else m += ' R<sub>L</sub> 跟 R<sub>o</sub> 差不多大，緩衝器開始有用。';
      return m;
    }
  });
})();

/* 小測驗 */
(function () {
  'use strict';
  if (!window.__c3) return;
  window.__c3.quiz('#quiz', [
    { zh: '源極隨耦器（CD）的 A<sub>v</sub>？', en: 'The voltage gain of a source follower (CD) is?',
      o: [['略小於 1、正的（同相）', 'slightly less than 1, positive (in phase)'], ['遠大於 1、負的', 'much larger than 1, negative'], ['等於 −g<sub>m</sub>R<sub>D</sub>', 'equal to −g<sub>m</sub>R<sub>D</sub>'], ['0', 'zero']], a: 0, e: 'Example 4.7：A<sub>v</sub> = +0.860。輸出跟著輸入走，所以叫 follower。' },
    { zh: 'CD 的輸出電阻 R<sub>o</sub> = ？', en: 'The output resistance of a CD amplifier is?',
      o: [['1/g<sub>m</sub> ∥ R<sub>S</sub> ∥ r<sub>o</sub>', '1/g<sub>m</sub> ∥ R<sub>S</sub> ∥ r<sub>o</sub>'], ['R<sub>D</sub>', 'R<sub>D</sub>'], ['R<sub>1</sub> ∥ R<sub>2</sub>', 'R<sub>1</sub> ∥ R<sub>2</sub>'], ['r<sub>o</sub> ∥ R<sub>D</sub>', 'r<sub>o</sub> ∥ R<sub>D</sub>']], a: 0, e: '(4.37)：S 點 KCL，V<sub>gs</sub> = −V<sub>x</sub>。' },
    { zh: '求 CD 的 R<sub>o</sub> 時，V<sub>gs</sub> = ？', en: 'When finding R<sub>o</sub> of a CD, V<sub>gs</sub> = ?',
      o: [['−V<sub>x</sub>', '−V<sub>x</sub>'], ['0', '0'], ['V<sub>x</sub>', 'V<sub>x</sub>'], ['V<sub>i</sub>', 'V<sub>i</sub>']], a: 0, e: '輸入端沒有電流 → V<sub>G</sub> = 0；S 就是輸出端 → V<sub>gs</sub> = −V<sub>x</sub>。' },
    { zh: '共閘極（CG）的輸入電阻 R<sub>i</sub> = ？', en: 'The input resistance of a common-gate amplifier is?',
      o: [['1/g<sub>m</sub>', '1/g<sub>m</sub>'], ['R<sub>1</sub> ∥ R<sub>2</sub>', 'R<sub>1</sub> ∥ R<sub>2</sub>'], ['R<sub>D</sub>', 'R<sub>D</sub>'], ['∞', 'infinity']], a: 0, e: '4-88：i<sub>x</sub> = −g<sub>m</sub>V<sub>gs</sub>、V<sub>x</sub> = −V<sub>gs</sub>。只有幾百 Ω。' },
    { zh: 'CG 的電流增益 A<sub>i</sub> 在 R<sub>D</sub> ≫ R<sub>L</sub>、g<sub>m</sub>R<sub>Si</sub> ≫ 1 時？', en: 'The current gain of a CG when R<sub>D</sub> ≫ R<sub>L</sub> and g<sub>m</sub>R<sub>Si</sub> ≫ 1?',
      o: [['≈ 1', '≈ 1'], ['≫ 1', '≫ 1'], ['≈ 0', '≈ 0'], ['= −g<sub>m</sub>R<sub>D</sub>', '= −g<sub>m</sub>R<sub>D</sub>']], a: 0, e: 'A<sub>i</sub> = (R<sub>D</sub>/(R<sub>D</sub> + R<sub>L</sub>))(g<sub>m</sub>R<sub>Si</sub>/(1 + g<sub>m</sub>R<sub>Si</sub>))：所以 CG 是電流緩衝器。' },
    { zh: '前級電壓放大器 R<sub>o</sub> 大、後級 R<sub>i</sub> 小，中間要插？', en: 'Previous voltage stage has large R<sub>o</sub>, next stage small R<sub>i</sub>: insert a?',
      o: [['CD（電壓緩衝器）', 'CD (voltage buffer)'], ['CG（電流緩衝器）', 'CG (current buffer)'], ['再一級 CS', 'another CS stage'], ['耦合電容', 'a coupling capacitor']], a: 0, e: '4-82：CD 大大輸入阻抗、小小輸出阻抗。' },
    { zh: 'Comparison 表中，三種放大器哪一種 A<sub>v</sub> &lt; 0？', en: 'In the comparison table, which amplifier has A<sub>v</sub> &lt; 0?',
      o: [['Common Source', 'Common Source'], ['Source Follower', 'Source Follower'], ['Common Gate', 'Common Gate'], ['三種都是', 'all three']], a: 0, e: '只有 CS 反相；CD ≈ 1、CG &gt; 1 都同相。' },
    { zh: 'Example 4.16（CS 串 CD），總增益主要來自？', en: 'In Example 4.16 (CS cascaded with CD), the overall gain comes mainly from?',
      o: [['CS 輸入級', 'the common-source input stage'], ['CD 輸出級', 'the source-follower output stage'], ['R<sub>Si</sub>', 'R<sub>Si</sub>'], ['耦合電容', 'the coupling capacitors']], a: 0, e: 'Comment：source follower 的增益略小於 1；A<sub>v</sub> = −6.14。CD 負責低輸出阻抗。' }
  ], pct => pct >= 90 ? 'CH4 的三種放大器都搞定了。' : '答錯的回去看 §01 CD 的 R<sub>o</sub>、§02 CG 的 R<sub>i</sub> 和 §03 比較表。');
})();
