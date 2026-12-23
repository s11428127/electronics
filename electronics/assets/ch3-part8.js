/* ============================================================
   電子學 CH3 PART 8（投影片 3-110～3-136、12/15 板書）—— 互動模組（SVG）＋小測驗
   需要：ch3-kit.js（__K3）、ch3-figs3.js（F3）、ch3-figs4.js（F4）、ch3-common.js（__c3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, B = window.__c3 && window.__c3.bench;
  if (!K || !K.F3 || !K.F4 || !B) return;
  const { ll, qOf, E33, qdot, t, trans } = K.F3;
  const { L } = K;
  const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
  const [vt, it] = trans(0.1, 1, 5, 20);

  /* 03 拉 V_GSQ：Q 在負載線上、最大對稱擺幅 */
  B('#kb-q123', {
    h: 300,
    ctrls: [{ id: 'v', label: 'V<sub>GSQ</sub>', min: 1.1, max: 2.4, step: 0.02, value: 2, fmt: v => f2(v) + ' V' }],
    art: st => {
      const G = ll(Object.assign({}, E33, { vgs: [st.v], hiV: st.v })), { X, Y, y1 } = G;
      const [v, i, m] = qOf(st.v); let s = G.s;
      s += qdot(X(vt), Y(it), 'ink') + t(X(vt) - 6, Y(it) - 10, '轉態點', { cls: 'tm', fs: 11.5, a: 'end' });
      if (m === 's') {
        const sw = Math.min(v - vt, 5 - v), yy = y1 + 30;
        s += L(X(v - sw), yy, X(v + sw), yy, 'lna', 'stroke-width:3') + L(X(v - sw), yy - 6, X(v - sw), yy + 6, 'lna') + L(X(v + sw), yy - 6, X(v + sw), yy + 6, 'lna');
        s += t(X(v), yy + 20, '最大對稱擺幅 ±' + f2(sw) + ' V', { cls: 'ta', fs: 12 });
        s += L(X(vt), y1, X(vt), yy, 'ln2', 'stroke-dasharray:3 3') + L(X(5), y1, X(5), yy, 'ln2', 'stroke-dasharray:3 3');
      }
      s += qdot(X(v), Y(i)) + t(X(v) + 10, Y(i) - 12, 'Q（' + f2(v) + ' V, ' + f3(i) + ' mA）', { cls: 'ta', fs: 12.5, a: v > 3.6 ? 'end' : 'start' });
      return s;
    },
    msg: st => {
      const [v, i, m] = qOf(st.v);
      if (m === 'n') return 'V<sub>GSQ</sub> = ' + f2(st.v) + ' V：Q 越過轉態點，進入<b>非飽和區</b>（V<sub>DS</sub> = ' + f2(v) + ' V &lt; V<sub>GS</sub> − V<sub>TN</sub>）。放大器不能放這裡。';
      const l = v - vt, r = 5 - v, sw = Math.min(l, r);
      let w = '左邊到轉態點還有 ' + f2(l) + ' V、右邊到截止（5 V）還有 ' + f2(r) + ' V → 最多上下擺 <b>±' + f2(sw) + ' V</b>。';
      if (Math.abs(l - r) < 0.4) w += ' 兩邊差不多：接近板書的 <b>Q<sub>2</sub>（good）</b>' + (Math.abs(l - r) < 0.06 ? '，剛好正中間。' : '；完全對稱要 V<sub>DSQ</sub> = ' + f2((vt + 5) / 2) + ' V。');
      else if (l < r) w += ' 太靠轉態點（像 Q<sub>1</sub>）：往左擺會進非飽和區。';
      else w += ' 太靠 V<sub>DD</sub>（像 Q<sub>3</sub>）：往右擺會截止。';
      return w + (Math.abs(st.v - 2) < 0.011 ? ' 現在是板書那題的 V<sub>GSQ</sub> = 2 V。' : '');
    }
  });

  /* 06（參考）拉 V_I：增強型負載反相器（Example 3.9 數字） */
  const { voE, VIt, modeE, axes, poly } = K.F4;
  B('#kb-vtc', {
    h: 270,
    ctrls: [{ id: 'v', label: 'V<sub>I</sub>', min: 0, max: 5, step: 0.05, value: 1.5, fmt: v => f2(v) + ' V' }],
    art: st => {
      const G = axes(110, 24, 440, 200, 5.3, 4.6, 'V<sub>I</sub> (V)', 'V<sub>O</sub> (V)'), { X, Y } = G; let s = G.s, pts = [];
      for (let k = 0; k <= 120; k++) { const v = k / 120 * 5; pts.push([X(v), Y(voE(v))]); }
      s += poly(pts, 'lna', 'stroke-width:2.6') + L(X(1), Y(0), X(1), Y(4.3), 'ln2', 'stroke-dasharray:4 3') + L(X(VIt), Y(0), X(VIt), Y(4.3), 'ln2', 'stroke-dasharray:4 3');
      s += t(X(1), Y(0) + 16, '1', { cls: 'tm', fs: 11 }) + t(X(VIt), Y(0) + 16, '2.24', { cls: 'tm', fs: 11 });
      const o = voE(st.v);
      s += L(X(st.v), Y(0), X(st.v), Y(o), 'ln2', 'stroke-dasharray:3 3') + qdot(X(st.v), Y(o)) + t(X(st.v) + 8, Y(o) - 10, 'V<sub>O</sub> = ' + f3(o) + ' V', { cls: 'ta', fs: 12.5, a: st.v > 3.8 ? 'end' : 'start' });
      s += t(330, 262, 'M<sub>D</sub>：' + modeE(st.v) + '　M<sub>L</sub>：飽和（永遠）', { cls: 'ta', fs: 13 });
      return s;
    },
    msg: st => {
      const o = voE(st.v), m = modeE(st.v);
      if (m === '截止') return 'V<sub>I</sub> ≤ V<sub>TND</sub> = 1 V：M<sub>D</sub> 截止，i = 0 → M<sub>L</sub> 的 V<sub>DSL</sub> = V<sub>TNL</sub> → V<sub>O</sub> = 5 − 1 = <b>4 V</b>（Why 4V）。';
      const i = m === '飽和' ? 50 * (st.v - 1) ** 2 : 10 * (4 - o) ** 2;
      return 'M<sub>D</sub> ' + m + '：V<sub>DSD</sub> = ' + f3(o) + ' V ' + (m === '飽和' ? '&gt;' : '&lt;') + ' V<sub>GSD</sub> − V<sub>TND</sub> = ' + f2(st.v - 1) + ' V，I<sub>D</sub> = ' + i.toFixed(1) + ' μA。' + (Math.abs(st.v - 1.5) < 0.03 || Math.abs(st.v - 5) < 0.03 ? ' （Example 3.9 的那一點）' : '');
    }
  });
})();

/* 小測驗 */
(function () {
  'use strict';
  if (!window.__c3) return;
  window.__c3.quiz('#quiz', [
    { zh: '「由特性曲線設計偏壓電阻」第一步要做什麼？', en: 'When designing bias resistors from the characteristic curves, what is the first step?',
      o: [['從 Q 點讀出 V<sub>GSQ</sub>、V<sub>DSQ</sub>、I<sub>DQ</sub>', 'read V<sub>GSQ</sub>, V<sub>DSQ</sub>, I<sub>DQ</sub> from the Q-point'], ['先畫負載線', 'draw the load line first'], ['先解二次式', 'solve a quadratic first'], ['先假設非飽和', 'assume nonsaturation']], a: 0, e: '3-111 NOTE：要由特性曲線找出工作點 V<sub>GSQ</sub>、V<sub>DSQ</sub>、I<sub>DQ</sub>，進而求偏壓電阻。' },
    { zh: '板書第 1 題：只有分壓一條式子，為什麼還解得出 R<sub>1</sub>、R<sub>2</sub>？', en: 'Why can R<sub>1</sub> and R<sub>2</sub> be found even though the divider gives only one equation?',
      o: [['題目還給了 R<sub>1</sub>∥R<sub>2</sub> = 12 kΩ', 'R<sub>1</sub>∥R<sub>2</sub> = 12 kΩ is also given'], ['R<sub>1</sub> = R<sub>2</sub>', 'R<sub>1</sub> = R<sub>2</sub>'], ['I<sub>G</sub> 不為 0', 'I<sub>G</sub> is not zero'], ['用輸出迴路', 'using the output loop']], a: 0, e: '兩條式子：① 5·R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>) = 2，② R<sub>1</sub>R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>) = 12K。' },
    { zh: '負載線 5 − I<sub>D</sub>(20k) − V<sub>DS</sub> = 0 的 i<sub>D</sub> 軸截距 I<sub>D(INT)</sub> 是？', en: 'For the load line 5 − I<sub>D</sub>(20k) − V<sub>DS</sub> = 0, the i<sub>D</sub>-axis intercept I<sub>D(INT)</sub> is?',
      o: [['0.25 mA', '0.25 mA'], ['0.1 mA', '0.1 mA'], ['5 mA', '5 mA'], ['4 mA', '4 mA']], a: 0, e: '代 (0, I<sub>D(INT)</sub>)：I<sub>D(INT)</sub> = V<sub>DD</sub>/R<sub>D</sub> = 5/20k = 0.25 mA。' },
    { zh: '負載線和很多條特性曲線都有交點，由什麼決定哪一個是 Q？', en: 'The load line intersects many curves. What decides which one is the Q-point?',
      o: [['V<sub>GSQ</sub>（由輸入分壓算）', 'V<sub>GSQ</sub> (from the input divider)'], ['R<sub>D</sub>', 'R<sub>D</sub>'], ['V<sub>DD</sub>', 'V<sub>DD</sub>'], ['截距', 'the intercepts']], a: 0, e: '板書 Note (3)：由 V<sub>GS</sub> 決定哪一個工作點；V<sub>GSQ</sub> = 2 V（由電路）。' },
    { zh: '同一條負載線上 Q<sub>1</sub>（貼轉態點）、Q<sub>2</sub>（中間）、Q<sub>3</sub>（貼 V<sub>DD</sub>），哪個擺幅最大？', en: 'On one load line, Q<sub>1</sub> (near transition), Q<sub>2</sub> (middle), Q<sub>3</sub> (near V<sub>DD</sub>): which allows the largest swing?',
      o: [['Q<sub>2</sub>', 'Q<sub>2</sub>'], ['Q<sub>1</sub>', 'Q<sub>1</sub>'], ['Q<sub>3</sub>', 'Q<sub>3</sub>'], ['都一樣', 'all the same']], a: 0, e: '12/15 甲班板書：Q<sub>2</sub> good。Q<sub>1</sub> 往左會進非飽和、Q<sub>3</sub> 往右會截止。' },
    { zh: '（參考）Design Example 3.8 定電流源偏壓，閘極接地、V<sub>GS</sub> = 2.24 V，V<sub>S</sub> = ？', en: '(Ref.) In Design Example 3.8 the gate is grounded and V<sub>GS</sub> = 2.24 V. V<sub>S</sub> = ?',
      o: [['−2.24 V', '−2.24 V'], ['+2.24 V', '+2.24 V'], ['0 V', '0 V'], ['−5 V', '−5 V']], a: 0, e: 'V<sub>S</sub> = V<sub>G</sub> − V<sub>GS</sub> = 0 − 2.24 = −2.24 V。' },
    { zh: '（參考）汲極和閘極接在一起的增強型 NMOS 一定在哪一區？', en: '(Ref.) An enhancement NMOS with drain tied to gate is always in which region?',
      o: [['飽和區', 'saturation'], ['非飽和區', 'nonsaturation'], ['截止區', 'cutoff'], ['看 V<sub>DD</sub>', 'depends on V<sub>DD</sub>']], a: 0, e: '3-125：V<sub>DS</sub> = V<sub>GS</sub> &gt; V<sub>GS</sub> − V<sub>TN</sub> = V<sub>DS(sat)</sub>，必操作於 Sat. region。' },
    { zh: '反相器 VTC 的哪一段可以拿來放大？', en: 'Which part of the inverter VTC can be used for amplification?',
      o: [['中間的斜坡（飽和區）', 'the steep middle part (saturation)'], ['左邊平的（截止）', 'the flat left part (cutoff)'], ['右邊平的（非飽和）', 'the flat right part (nonsaturation)'], ['整條都可以', 'the whole curve']], a: 0, e: '3-136：cutoff → Sat. region → non-sat. region；只有飽和區 v<sub>I</sub> 小變化會讓 v<sub>O</sub> 大變化。' }
  ], pct => pct >= 90 ? 'PART 8 通了。接著看 <a href="ch3-part9.html">CH3 PART 9</a>。' : '答錯的回去看 §02、§03 的板書例題。');
})();
