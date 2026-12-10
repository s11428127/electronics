/* ============================================================
   電子學 CH3 PART 6、7（投影片 3-97～3-113）—— 互動模組（SVG）＋小測驗
   需要：ch3-kit.js（__K3）、ch3-figs3.js（__K3.F3）、ch3-common.js（__c3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, B = window.__c3 && window.__c3.bench;
  if (!K || !K.F3 || !B) return;
  const { ll, qOf, E33, qdot, t } = K.F3;
  const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
  /* 05 拉 V_GS，Q 沿負載線走（Example 3.3 電路） */
  B('#kb-qmove', {
    h: 290,
    ctrls: [{ id: 'v', label: 'V<sub>GS</sub>', min: 0.5, max: 3.2, step: 0.05, value: 2, fmt: v => f2(v) + ' V' }],
    art: st => {
      const G = ll(Object.assign({}, E33, { vgs: st.v > 1 ? [st.v] : [], hiV: st.v, imax: 0.5 })), { X, Y } = G;
      const [v, i, m] = qOf(st.v), lab = { c: '截止', s: '飽和區', n: '非飽和區' }[m];
      return G.s + qdot(X(v), Y(i)) + t(X(v) + (v > 4 ? -10 : 10), Y(i) - 12, 'Q（' + f2(v) + ' V, ' + f3(i) + ' mA）', { cls: 'ta', fs: 13, a: v > 4 ? 'end' : 'start' }) +
        t(320, 280, lab, { cls: m === 's' ? 'ta' : 't', fs: 15 });
    },
    msg: st => {
      const [v, i, m] = qOf(st.v), vo = st.v - 1;
      if (m === 'c') return 'V<sub>GS</sub> = ' + f2(st.v) + ' V &lt; V<sub>TN</sub> = 1 V → 沒有通道，<b>截止</b>：I<sub>D</sub> = 0、V<sub>DS</sub> = V<sub>DD</sub> = 5 V。';
      if (m === 's') return 'V<sub>DS</sub> = ' + f2(v) + ' V ≥ V<sub>GS</sub> − V<sub>TN</sub> = ' + f2(vo) + ' V → <b>飽和區</b>，I<sub>D</sub> = 0.1(' + f2(st.v) + ' − 1)<sup>2</sup> = ' + f3(i) + ' mA。' + (Math.abs(v - vo) < 0.06 ? ' 剛好在<b>轉態點</b>附近。' : ' 再加大 V<sub>GS</sub>，Q 往左上。');
      return 'V<sub>DS</sub> = ' + f2(v) + ' V &lt; V<sub>GS</sub> − V<sub>TN</sub> = ' + f2(vo) + ' V → 越過轉態點，進入<b>非飽和區</b>（I<sub>D</sub> = ' + f3(i) + ' mA）。放大器不能待在這裡。';
    }
  });
})();

/* 小測驗 */
(function () {
  'use strict';
  if (!window.__c3) return;
  window.__c3.quiz('#quiz', [
    { zh: '增強型 NMOS 溫度升高時，臨界電壓 V<sub>TN</sub> 會？', en: 'For an E-NMOS, when the temperature rises, V<sub>TN</sub> will?',
      o: [['下降', 'decrease'], ['上升', 'increase'], ['不變', 'stay the same'], ['變成負的', 'become negative']], a: 0, e: '投影片 3-97 NOTE：本質載子濃度 n<sub>i</sub> 增加，所需閘極電壓降低 → V<sub>TN</sub> 下降 → I<sub>D</sub> 上升。' },
    { zh: '加了源極電阻 R<sub>S</sub>，溫度讓 I<sub>D</sub> 變大時會發生什麼？', en: 'With a source resistor R<sub>S</sub>, what happens when temperature increases I<sub>D</sub>?',
      o: [['V<sub>S</sub>↑ → V<sub>GS</sub>↓ → I<sub>D</sub> 被拉回來', 'V<sub>S</sub> rises, V<sub>GS</sub> drops, I<sub>D</sub> is pulled back'], ['I<sub>D</sub> 越來越大，熱跑脫', 'I<sub>D</sub> keeps rising (thermal runaway)'], ['V<sub>GS</sub> 變大', 'V<sub>GS</sub> increases'], ['V<sub>TN</sub> 變大', 'V<sub>TN</sub> increases']], a: 0, e: '投影片 3-97：會自動調整 I<sub>D</sub>，不致熱跑脫。' },
    { zh: '有 R<sub>S</sub> 的共源極電路，V<sub>GS</sub> 等於？', en: 'In a common-source circuit with R<sub>S</sub>, V<sub>GS</sub> equals?',
      o: [['V<sub>G</sub> − I<sub>D</sub>R<sub>S</sub>', 'V<sub>G</sub> − I<sub>D</sub>R<sub>S</sub>'], ['V<sub>G</sub>', 'V<sub>G</sub>'], ['V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub>', 'V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub>'], ['I<sub>D</sub>R<sub>S</sub>', 'I<sub>D</sub>R<sub>S</sub>']], a: 0, e: '投影片 3-98：I<sub>D</sub> = V<sub>S</sub>/R<sub>S</sub> = (V<sub>G</sub> − V<sub>GS</sub>)/R<sub>S</sub>。' },
    { zh: '3-98 例題解出 V<sub>GS</sub> 二次式的兩個根 2.046 V 和 −1.45 V，要取哪個？', en: 'The quadratic gives V<sub>GS</sub> = 2.046 V or −1.45 V. Which one is valid?',
      o: [['2.046 V（大於 V<sub>TN</sub>）', '2.046 V (greater than V<sub>TN</sub>)'], ['−1.45 V', '−1.45 V'], ['兩個都對', 'both'], ['都不對', 'neither']], a: 0, e: '−1.45 V &lt; V<sub>TN</sub> = 0.8 V 會截止，跟「飽和區」假設矛盾。' },
    { zh: '共源極電路的負載線方程式是？', en: 'The load-line equation of a common-source circuit is?',
      o: [['V<sub>DS</sub> = V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub>', 'V<sub>DS</sub> = V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub>'], ['I<sub>D</sub> = K<sub>n</sub>(V<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>', 'I<sub>D</sub> = K<sub>n</sub>(V<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>'], ['V<sub>DS</sub> = V<sub>GS</sub> − V<sub>TN</sub>', 'V<sub>DS</sub> = V<sub>GS</sub> − V<sub>TN</sub>'], ['V<sub>GS</sub> = V<sub>DD</sub>', 'V<sub>GS</sub> = V<sub>DD</sub>']], a: 0, e: '投影片 3-107：輸出迴路 KVL，Fig 3.31 的直線。' },
    { zh: 'Q 點是哪兩條線的交點？', en: 'The Q-point is the intersection of?',
      o: [['負載線和那一條 V<sub>GS</sub> 的特性曲線', 'the load line and the characteristic curve for that V<sub>GS</sub>'], ['負載線和 v<sub>DS(sat)</sub> 虛線', 'the load line and the v<sub>DS(sat)</sub> curve'], ['兩條特性曲線', 'two characteristic curves'], ['負載線和縱軸', 'the load line and the vertical axis']], a: 0, e: '投影片 3-107；負載線和虛線的交點是轉態點。' },
    { zh: 'V<sub>GS</sub> 增加，Q 點往哪移？', en: 'When V<sub>GS</sub> increases, the Q-point moves?',
      o: [['左上', 'up and to the left'], ['右下', 'down and to the right'], ['右上', 'up and to the right'], ['不動', 'it does not move']], a: 0, e: '投影片 3-108：I<sub>D</sub>↑ → V<sub>DS</sub> = V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub>↓ → 左上。' },
    { zh: 'Design Example 4.4：Q 在飽和區正中間，V<sub>DSt</sub> = 2 V、V<sub>DD</sub> = 12 V，V<sub>DSQ</sub> = ？', en: 'Design Example 4.4: with the Q-point in the middle of saturation, V<sub>DSt</sub> = 2 V and V<sub>DD</sub> = 12 V. V<sub>DSQ</sub> = ?',
      o: [['7 V', '7 V'], ['6 V', '6 V'], ['2 V', '2 V'], ['12 V', '12 V']], a: 0, e: '投影片 3-112：飽和區在 V<sub>DSt</sub>～V<sub>DD</sub>，中間 (2 + 12)/2 = 7 V。' }
  ], pct => pct >= 90 ? 'CH3 PART 6、7 都通了。回 <a href="hw4.html">HW4</a> 再寫一次作業題。' : '答錯的回去看 §02、§04、§06 的例題。');
})();
