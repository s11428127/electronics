/* ============================================================
   電子學 CH3 PART 9（投影片 3-137～3-161）—— 互動模組（SVG）＋小測驗
   需要：ch3-kit.js（__K3）、ch3-figs3.js、ch3-figs4.js（F4）、ch3-common.js（__c3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, B = window.__c3 && window.__c3.bench;
  if (!K || !K.F3 || !K.F4 || !B) return;
  const { qdot, t } = K.F3;
  const { L } = K;
  const { axes, poly, nor } = K.F4;
  const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);

  /* 01 反相器：Ex 3.12 數字（V_DD = 5 V、R_D = 0.5 kΩ、K_n = 6.154 mA/V²、V_TN = 1 V） */
  const VDD = 5, RD = 0.5, KN = 4.8 / (0.5 * 1.56), VT = 1;
  const inv = vi => {
    if (vi <= VT) return [VDD, 0, '截止'];
    const vo = vi - VT, vs = VDD - RD * KN * vo * vo;
    if (vs >= vo) return [vs, KN * vo * vo, '飽和'];
    /* v = VDD − R·K[2(vi−VT)v − v²] → R·K·v² − (1 + 2R·K(vi−VT))v + VDD = 0，取小根 */
    const A = RD * KN, Bq = -(1 + 2 * RD * KN * (vi - VT)), v = (-Bq - Math.sqrt(Bq * Bq - 4 * A * VDD)) / (2 * A);
    return [v, (VDD - v) / RD, '非飽和'];
  };
  B('#kb-inv', {
    h: 270,
    ctrls: [{ id: 'v', label: 'v<sub>I</sub>', min: 0, max: 5, step: 0.05, value: 5, fmt: v => f2(v) + ' V' }],
    art: st => {
      const G = axes(110, 24, 440, 200, 5.3, 5.4, 'v<sub>I</sub> (V)', 'v<sub>O</sub> (V)'), { X, Y } = G; let s = G.s, pts = [];
      for (let k = 0; k <= 200; k++) { const v = k / 200 * 5; pts.push([X(v), Y(inv(v)[0])]); }
      s += poly(pts, 'lna', 'stroke-width:2.6');
      const [o, i, m] = inv(st.v);
      s += L(X(st.v), Y(0), X(st.v), Y(o), 'ln2', 'stroke-dasharray:3 3') + qdot(X(st.v), Y(o)) + t(X(st.v) + (st.v > 3.6 ? -8 : 8), Y(o) - 12, 'v<sub>O</sub> = ' + f3(o) + ' V', { cls: 'ta', fs: 12.5, a: st.v > 3.6 ? 'end' : 'start' });
      s += t(X(1), Y(0) + 16, '1', { cls: 'tm', fs: 11 }) + t(X(5), Y(0) + 16, '5', { cls: 'tm', fs: 11 }) + t(330, 262, 'MOSFET：' + m, { cls: 'ta', fs: 13 });
      return s;
    },
    msg: st => {
      const [o, i, m] = inv(st.v);
      if (m === '截止') return 'v<sub>I</sub> &lt; V<sub>TN</sub>：截止，i<sub>D</sub> = 0、v<sub>O</sub> = V<sub>DD</sub> = 5 V，<b>P<sub>NMOS</sub> = 0</b>（開關「OFF」）。';
      const P = i * o;
      return m + '：i<sub>D</sub> = ' + f2(i) + ' mA、v<sub>O</sub> = v<sub>DS</sub> = ' + f3(o) + ' V，電晶體功率 P = I<sub>D</sub>V<sub>DS</sub> = ' + f2(P) + ' mW。' +
        (m === '飽和' ? ' 斜坡這段 v<sub>I</sub> 動一點 v<sub>O</sub> 動很多 → 可以放大。' : '') + (Math.abs(st.v - 5) < 0.01 ? ' ← Ex 3.12：v<sub>O</sub> = 0.2 V、I<sub>D</sub> = 9.60 mA、P = 1.92 mW（開關「ON」）。' : '');
    }
  });

  /* 02 NOR：Example 3.13 數字（R_D = 20 kΩ、K_n = 0.1、V_TN = 0.8） */
  const vo1 = (17.8 - Math.sqrt(17.8 * 17.8 - 40)) / 4, vo2 = (34.6 - Math.sqrt(34.6 * 34.6 - 80)) / 8;
  B('#kb-nor', {
    h: 290,
    ctrls: [{ id: 'a', label: 'V<sub>1</sub>', seg: [[0, '0 V'], [5, '5 V']], value: 5 }, { id: 'b', label: 'V<sub>2</sub>', seg: [[0, '0 V'], [5, '5 V']], value: 0 }],
    art: st => {
      const n = (st.a ? 1 : 0) + (st.b ? 1 : 0), vo = n === 0 ? 'V<sub>DD</sub>（High）' : (n === 1 ? f2(vo1) : f3(vo2)) + ' V（Low）';
      return nor(st.a ? 1 : 0, st.b ? 1 : 0, vo);
    },
    msg: st => {
      const n = (st.a ? 1 : 0) + (st.b ? 1 : 0);
      if (n === 0) return '兩顆都 <b>cut off</b>：R<sub>D</sub> 沒電流 → V<sub>O</sub> = V<sub>DD</sub> = 5 V（High）。';
      if (n === 1) return '導通那顆在<b>非飽和區</b>：V<sub>O</sub> = ' + f2(vo1) + ' V（Low），I<sub>R</sub> = (5 − 0.29)/20 ≈ 0.236 mA。另一顆 cut off。';
      return '兩顆都非飽和、並聯分擔：V<sub>O</sub> = ' + f3(vo2) + ' V（更低），I<sub>R</sub> = ' + f3((5 - vo2) / 20) + ' mA、各 ' + f3((5 - vo2) / 40) + ' mA。';
    }
  });
})();

/* 小測驗 */
(function () {
  'use strict';
  if (!window.__c3) return;
  window.__c3.quiz('#quiz', [
    { zh: 'MOSFET 當開關使用時，在哪兩區之間切換？', en: 'When a MOSFET is used as a switch, it switches between which two regions?',
      o: [['截止區與非飽和區', 'cutoff and nonsaturation'], ['飽和區與非飽和區', 'saturation and nonsaturation'], ['截止區與飽和區', 'cutoff and saturation'], ['只在飽和區', 'saturation only']], a: 0, e: '3-137、3-138：輸入 v<sub>I</sub> = v<sub>GS</sub> 控制使 MOSFET 操作在截止區和非飽和區。' },
    { zh: 'NMOS 反相器 v<sub>I</sub> &lt; V<sub>TN</sub> 時，電晶體消耗功率？', en: 'For an NMOS inverter with v<sub>I</sub> &lt; V<sub>TN</sub>, the power dissipated in the transistor is?',
      o: [['0（截止，i<sub>D</sub> = 0）', 'zero (cutoff, i<sub>D</sub> = 0)'], ['最大', 'maximum'], ['I<sub>D</sub>V<sub>DD</sub>', 'I<sub>D</sub>V<sub>DD</sub>'], ['V<sub>DD</sub><sup>2</sup>/R<sub>D</sub>', 'V<sub>DD</sub><sup>2</sup>/R<sub>D</sub>']], a: 0, e: '3-138：NMOS cutoff ⇒ i<sub>D</sub> = 0、v<sub>O</sub> = V<sub>DD</sub> ⇒ P<sub>NMOS</sub> = 0。' },
    { zh: 'Ex 3.12：v<sub>I</sub> = 5 V、v<sub>O</sub> = 0.2 V，電晶體在哪一區？', en: 'Ex 3.12: with v<sub>I</sub> = 5 V and v<sub>O</sub> = 0.2 V, the transistor is in?',
      o: [['非飽和區', 'nonsaturation'], ['飽和區', 'saturation'], ['截止區', 'cutoff'], ['崩潰區', 'breakdown']], a: 0, e: 'V<sub>DS</sub> = 0.2 V &lt; V<sub>GS</sub> − V<sub>TN</sub> = 4 V。' },
    { zh: '雙輸入 NMOS NOR 閘：V<sub>1</sub> = 5 V、V<sub>2</sub> = 0，輸出是？', en: 'Two-input NMOS NOR: V<sub>1</sub> = 5 V, V<sub>2</sub> = 0. The output is?',
      o: [['Low', 'Low'], ['High', 'High'], ['V<sub>DD</sub>/2', 'V<sub>DD</sub>/2'], ['不確定', 'undefined']], a: 0, e: 'Table 3.2：只有 00 才是 High。M<sub>1</sub> non-sat → V<sub>O</sub> ≃ 0（Example 3.13：0.29 V）。' },
    { zh: '小訊號放大器中耦合電容 C<sub>C</sub> 的功能？', en: 'What is the function of the coupling capacitor C<sub>C</sub> in a small-signal amplifier?',
      o: [['隔離 v<sub>i</sub> 的直流成分，把交流耦合到閘極', 'block the dc of v<sub>i</sub> and couple the ac to the gate'], ['濾掉高頻雜訊', 'filter high-frequency noise'], ['提高增益', 'increase the gain'], ['決定 Q 點', 'set the Q-point']], a: 0, e: '3-145：隔離 v<sub>i</sub> 中之直流成分，將交流訊號耦合至 Gate，而不影響 NMOS 之偏壓。' },
    { zh: 'MOSFET 當放大器使用時必須偏壓在哪一區？', en: 'When used as an amplifier, a MOSFET must be biased in which region?',
      o: [['飽和區', 'saturation'], ['非飽和區', 'nonsaturation'], ['截止區', 'cutoff'], ['任何一區', 'any region']], a: 0, e: '3-146 Remark 3。' },
    { zh: '多級放大器的總電壓增益等於？', en: 'The overall voltage gain of a multistage amplifier equals?',
      o: [['各級增益的乘積', 'the product of the stage gains'], ['各級增益的和', 'the sum of the stage gains'], ['最大那一級', 'the largest stage gain'], ['平均', 'the average']], a: 0, e: '3-148：多級放大器的總電壓增益 = 各級增益的乘積。' },
    { zh: '串接（Fig 3.52）CS + CD 中，CD 那一級的角色？', en: 'In the CS + CD cascade (Fig 3.52), what is the role of the CD stage?',
      o: [['電壓隨耦（A<sub>v</sub> ≈ 1）、低輸出阻抗，當輸出級', 'voltage follower (A<sub>v</sub> ≈ 1), low output resistance, output stage'], ['提供高電壓增益', 'provide high voltage gain'], ['提供高輸入阻抗', 'provide high input resistance'], ['做邏輯運算', 'perform logic']], a: 0, e: '3-149：CD 電壓隨耦、低輸出阻抗，A<sub>I</sub> 甚高且高頻響應佳，常用於輸出級。' }
  ], pct => pct >= 90 ? 'CH3 全部完成。接著看 <a href="ch4-part1.html">CH4 PART 1</a>。' : '答錯的回去看 §01、§02 的例題。');
})();
