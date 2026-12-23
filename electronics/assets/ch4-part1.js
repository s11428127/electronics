/* ============================================================
   電子學 CH4 PART 1（投影片 4-1～4-23）—— 互動模組（SVG）＋小測驗
   Example 4.2 的 v_O 波形（DC + AC）：V_DSQ = 2.5 V、A_v = −4.26
   需要：ch3-kit.js（__K3）、ch3-figs4.js（F4）、ch3-common.js（__c3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, B = window.__c3 && window.__c3.bench;
  if (!K || !K.F4 || !B) return;
  const { L } = K, { poly, t } = K.F4;
  const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
  const VGSQ = 2.12, VTN = 1, VDSQ = 2.5, AV = 4.26, VDD = 5;

  B('#kb-vo', {
    h: 300,
    ctrls: [{ id: 'a', label: '輸入振幅 V<sub>i</sub>', min: 0, max: 0.6, step: 0.01, value: 0.1, fmt: v => f2(v) + ' V' }],
    art: st => {
      const a = st.a, x0 = 70, x1 = 490, Y = v => 262 - v / 5.6 * 236, X = u => x0 + u * (x1 - x0);
      let s = L(x0, Y(0), x1 + 8, Y(0), 'ln') + L(x0, Y(0) + 4, x0, 16, 'ln') + t(x1 + 6, Y(0) + 18, 't', { cls: 'tm', a: 'end', fs: 12 }) + t(x0 - 6, 20, 'V', { cls: 'tm', a: 'end', fs: 12 });
      [0, 1, 2, 3, 4, 5].forEach(v => { s += t(x0 - 6, Y(v) + 4, String(v), { cls: 'tm', fs: 10.5, a: 'end' }) + L(x0 - 3, Y(v), x0, Y(v), 'ln'); });
      s += L(x0, Y(VDD), x1, Y(VDD), 'ln2', 'stroke-dasharray:4 4') + t(x1 + 10, Y(VDD) + 4, 'V<sub>DD</sub> = 5 V', { cls: 'tm', fs: 11, a: 'start' });
      s += L(x0, Y(VDSQ), x1, Y(VDSQ), 'ln2', 'stroke-dasharray:4 4') + t(x1 + 10, Y(VDSQ) + 4, 'V<sub>DSQ</sub> = 2.5（DC）', { cls: 'tm', fs: 11, a: 'start' });
      const gs = [], vo = [], sat = [];
      for (let k = 0; k <= 200; k++) {
        const u = k / 200, sn = Math.sin(u * 4 * Math.PI), vgs = VGSQ + a * sn;
        let o = VDSQ - AV * a * sn; o = Math.min(VDD, o);
        gs.push([X(u), Y(vgs)]); vo.push([X(u), Y(Math.max(0, o))]); sat.push([X(u), Y(Math.max(0, vgs - VTN))]);
      }
      s += poly(sat, 'ln2', 'stroke-width:1.4;stroke-dasharray:2 3') + poly(gs, 'ln', 'stroke-width:2') + poly(vo, 'lna', 'stroke-width:2.8');
      const yo = Y(Math.max(0, VDSQ)), yg = Y(VGSQ), ye = Y(VGSQ - VTN);
      s += t(x1 + 10, yo + 22, 'v<sub>O</sub>（藍）', { cls: 'ta', fs: 11.5, a: 'start' }) + t(x1 + 10, yg + 34, 'v<sub>GS</sub>（黑）', { fs: 11, a: 'start' }) + t(x1 + 10, ye + 4, '飽和邊界', { cls: 'tm', fs: 10.5, a: 'start' }) + t(x1 + 10, ye + 18, 'v<sub>GS</sub> − V<sub>TN</sub>', { cls: 'tm', fs: 10.5, a: 'start' });
      return s;
    },
    msg: st => {
      const a = st.a, h = a / (4 * (VGSQ - VTN)) * 100, low = VDSQ - AV * a, edge = VGSQ + a - VTN;
      let m = 'v<sub>O</sub> = 2.5 − 4.26 V<sub>i</sub> sin ωt：振幅 ' + f2(AV * a) + ' V，是輸入的 4.26 倍、而且<b>反相</b>（v<sub>i</sub> 最高時 v<sub>O</sub> 最低）。';
      m += ' 諧波／基本波 = v<sub>gs</sub>/(4(V<sub>GSQ</sub> − V<sub>TN</sub>)) ≈ ' + h.toFixed(1) + '%' + (h < 5 ? '：小訊號條件 v<sub>gs</sub> ≪ 2(V<sub>GSQ</sub> − V<sub>TN</sub>) = 2.24 V 成立。' : '：<b>v<sub>gs</sub> 不夠小，波形會失真</b>，線性模型開始不準。');
      if (low < edge) m += ' ⚠ 最低點 v<sub>O</sub> = ' + f2(low) + ' V &lt; v<sub>GS</sub> − V<sub>TN</sub> = ' + f2(edge) + ' V：掉進<b>非飽和區</b>，實際波形底部會被削掉。';
      if (VDSQ + AV * a > VDD) m += ' ⚠ 最高點超過 V<sub>DD</sub>（電晶體截止），頂部被削平。';
      return m;
    }
  });
})();

/* 小測驗 */
(function () {
  'use strict';
  if (!window.__c3) return;
  window.__c3.quiz('#quiz', [
    { zh: '「線性放大器」讓我們可以怎麼分析？', en: 'What does "linear amplifier" allow us to do in the analysis?',
      o: [['用重疊：直流、交流分開算再相加', 'use superposition: dc and ac separately, then add'], ['只做直流分析', 'only dc analysis'], ['只做交流分析', 'only ac analysis'], ['不能用 KVL', 'KVL cannot be used']], a: 0, e: '4-3：we can use superposition so that the dc analysis and ac analysis can be performed separately。' },
    { zh: 'Table 4.1：i<sub>d</sub>、v<sub>gs</sub>（小寫＋小寫下標）代表？', en: 'Table 4.1: i<sub>d</sub>, v<sub>gs</sub> (lowercase with lowercase subscript) mean?',
      o: [['瞬時交流值', 'instantaneous ac values'], ['直流值', 'dc values'], ['全部瞬時值', 'total instantaneous values'], ['相量', 'phasor values']], a: 0, e: '小寫下標＝交流；大寫＋小寫下標（I<sub>d</sub>、V<sub>gs</sub>）才是相量。' },
    { zh: 'i<sub>D</sub> 展開後 K<sub>n</sub>v<sub>gs</sub><sup>2</sup> 那一項會造成？', en: 'After expanding i<sub>D</sub>, the term K<sub>n</sub>v<sub>gs</sub><sup>2</sup> produces?',
      o: [['諧波（非線性失真）', 'harmonics (nonlinear distortion)'], ['直流偏壓', 'the dc bias'], ['轉導', 'the transconductance'], ['輸出電阻', 'the output resistance']], a: 0, e: '4-7：squared term produces undesirable harmonics；sin<sup>2</sup>θ = (1 − cos 2θ)/2。' },
    { zh: '小訊號條件 (4.4) 是？', en: 'The small-signal condition (4.4) is?',
      o: [['v<sub>gs</sub> ≪ 2(V<sub>GSQ</sub> − V<sub>TN</sub>)', 'v<sub>gs</sub> ≪ 2(V<sub>GSQ</sub> − V<sub>TN</sub>)'], ['v<sub>gs</sub> ≫ V<sub>TN</sub>', 'v<sub>gs</sub> ≫ V<sub>TN</sub>'], ['v<sub>gs</sub> = V<sub>GSQ</sub>', 'v<sub>gs</sub> = V<sub>GSQ</sub>'], ['v<sub>ds</sub> ≪ V<sub>DD</sub>', 'v<sub>ds</sub> ≪ V<sub>DD</sub>']], a: 0, e: '讓諧波項遠小於交流項。' },
    { zh: 'Example 4.1：W/L 或 I<sub>DQ</sub> 變大，g<sub>m</sub>？', en: 'Example 4.1: if W/L or I<sub>DQ</sub> increases, g<sub>m</sub>?',
      o: [['變大', 'increases'], ['變小', 'decreases'], ['不變', 'unchanged'], ['變負', 'becomes negative']], a: 0, e: 'g<sub>m</sub> = 2√(K<sub>n</sub>I<sub>DQ</sub>)，K<sub>n</sub> ∝ W/L。' },
    { zh: '畫 AC 等效電路時，V<sub>DD</sub> 怎麼處理？', en: 'When drawing the ac equivalent circuit, how is V<sub>DD</sub> treated?',
      o: [['短路，成為訊號接地', 'shorted; it becomes signal ground'], ['開路', 'opened'], ['保留 5 V', 'kept at 5 V'], ['換成電流源', 'replaced by a current source']], a: 0, e: '4-13 Remark：V<sub>DD</sub> = 0 ⇒ R<sub>D</sub> 與 V<sub>DD</sub> 相接的節點為訊號接地。' },
    { zh: '低頻小訊號模型中，MOSFET 的閘極是？', en: 'In the low-frequency small-signal model, the MOSFET gate is?',
      o: [['開路', 'an open circuit'], ['短路到源極', 'shorted to the source'], ['接 r<sub>o</sub>', 'connected through r<sub>o</sub>'], ['接地', 'grounded']], a: 0, e: '4-15：ω 甚低 → X<sub>C</sub> → ∞ → 閘極輸入可視為開路。' },
    { zh: '含 r<sub>o</sub> 的共源極電壓增益 A<sub>v</sub> = ？', en: 'With r<sub>o</sub>, the common-source voltage gain A<sub>v</sub> = ?',
      o: [['−g<sub>m</sub>(r<sub>o</sub> ∥ R<sub>D</sub>)', '−g<sub>m</sub>(r<sub>o</sub> ∥ R<sub>D</sub>)'], ['g<sub>m</sub>(r<sub>o</sub> + R<sub>D</sub>)', 'g<sub>m</sub>(r<sub>o</sub> + R<sub>D</sub>)'], ['−R<sub>D</sub>/r<sub>o</sub>', '−R<sub>D</sub>/r<sub>o</sub>'], ['−g<sub>m</sub>r<sub>o</sub>R<sub>D</sub>', '−g<sub>m</sub>r<sub>o</sub>R<sub>D</sub>']], a: 0, e: '4-20、4-22；Example 4.2：−(1.79)(50 ∥ 2.5) = −4.26。' }
  ], pct => pct >= 90 ? '這一段穩了。下一份講義會接 CS 含 R<sub>S</sub>、源極隨耦器。' : '答錯的回去看 §02 的推導和 §05 的 Example 4.2。');
})();
