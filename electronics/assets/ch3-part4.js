/* ============================================================
   電子學 CH3 PART 4 —— 互動模組（D-NMOS、CMOS）、名詞圖鑑 e34、小測驗
   需要：ch3-kit.js（__K3）、ch3-figs2.js、ch3-common.js（__c3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, B = window.__c3 && window.__c3.bench;
  if (!K || !B) return;
  const { mos, iv, T, A, L, P } = K;
  const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
  const KN = 0.25, VT = -2;

  /* D-NMOS：拉 v_GS，看通道厚度＋輸入特性上的點 */
  B('#kb-dmos', {
    h: 300,
    ctrls: [{ id: 'g', label: 'v<sub>GS</sub>', min: -2.5, max: 1.5, step: 0.1, value: 0, fmt: v => v.toFixed(1) + ' V' }],
    art: st => {
      const on = st.g > VT, tk = on ? Math.max(0.15, (st.g - VT) / 2) : 0;
      let s = mos(10, 110, 300, { ch: on ? 'dm' : 0, tk, gq: st.g > 0.05 ? '+' : st.g < -0.05 ? '−' : '', e: on, B: false, lead: 26 });
      s += T(160, 250, !on ? '截止：通道被空乏光' : st.g < 0 ? '空乏模式：通道變薄' : st.g > 0 ? '增強模式：通道變厚' : 'v<sub>GS</sub> = 0：原本就有的通道', { cls: on ? 'ta' : 't', fs: 14 });
      const x0 = 360, w = 250, y0 = 30, h = 200, X = v => x0 + (v + 2.5) / 4 * w, Y = i => y0 + h - i / 3.2 * h;
      s += A(x0 - 4, Y(0), x0 + w + 10, Y(0), 'ln') + A(X(0), Y(0) + 4, X(0), y0 - 8, 'ln') + T(x0 + w + 8, Y(0) + 18, 'v<sub>GS</sub>', { cls: 'tm', fs: 12, a: 'end' }) + T(X(0) + 6, y0, 'i<sub>D</sub>（飽和區）', { cls: 'tm', fs: 12, a: 'start' });
      let d = ''; for (let n = 0; n <= 40; n++) { const v = -2 + 3.5 * n / 40; d += (n ? ' L' : 'M') + X(v).toFixed(1) + ' ' + Y(KN * (v - VT) ** 2).toFixed(1); }
      s += P(d, 'lna', 'fill:none;stroke-width:2.6') + L(x0, Y(1), X(0), Y(1), 'ln2', 'stroke-dasharray:4 4') + T(X(0) - 6, Y(1) - 6, 'I<sub>DSS</sub> = 1 mA', { cls: 'ts', fs: 11, a: 'end' });
      const i = on ? KN * (st.g - VT) ** 2 : 0;
      s += '<circle class="acc" cx="' + X(st.g).toFixed(1) + '" cy="' + Y(i).toFixed(1) + '" r="7" style="stroke:var(--s-card);stroke-width:2"/>' + T(X(VT), Y(0) + 18, 'V<sub>TN</sub> = −2', { cls: 'ts', fs: 11 });
      return s;
    },
    msg: st => {
      if (st.g <= VT) return 'v<sub>GS</sub> ≤ V<sub>TN</sub> = −2 V：空間電荷區和通道完全重疊，<b>i<sub>D</sub> = 0</b>（截止）。';
      const i = KN * (st.g - VT) ** 2;
      return 'i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup> = 0.25(' + f2(st.g) + ' + 2)<sup>2</sup> = <b>' + f3(i) + ' mA</b>（I<sub>DSS</sub>(1 − v<sub>GS</sub>/V<sub>TN</sub>)<sup>2</sup> 一樣）。' + (st.g < 0 ? '比 I<sub>DSS</sub> 小：空乏模式。' : st.g > 0 ? '比 I<sub>DSS</sub> 大：增強模式。' : '剛好是 I<sub>DSS</sub>。');
    }
  });

  /* CMOS 反相器 */
  B('#kb-cmos', {
    h: 320,
    ctrls: [{ id: 'i', seg: [[0, '輸入 0'], [1, '輸入 1']], value: 0 }],
    art: st => K.F[st.i ? 'cmos1' : 'cmos0'](),
    msg: st => st.i ? '輸入 1：NMOS 的 v<sub>GS</sub> = V<sub>DD</sub> &gt; V<sub>TN</sub> → 有 N 通道；PMOS 的 v<sub>GS</sub> = 0 → 沒有通道。輸出被拉到地 → <b>0</b>。' : '輸入 0：PMOS 的 v<sub>GS</sub> = −V<sub>DD</sub> &lt; V<sub>TP</sub> → 有 P 通道；NMOS 沒有通道。輸出被拉到 V<sub>DD</sub> → <b>1</b>。'
  });

  /* 名詞圖鑑 e34 */
  if (window.__TPIC) {
    const c = (t, en, plain, rel, name) => ({ t, en, plain, rel, svg: K.F[name]() });
    window.__TPIC.add({
      p4_pmos: c('PMOS', 'p-channel enhancement MOSFET', 'NMOS 的互補元件：n 基板、p<sup>+</sup> 的 S、D，載子是電洞，電流 S → D。', 'V<sub>TP</sub> &lt; 0；v<sub>SG</sub> &gt; |V<sub>TP</sub>| 才導通', 'pmos'),
      p4_sub: c('取代原則', 'substitution', 'NMOS 公式變 PMOS：電壓下標全部反過來，V<sub>TN</sub> 換成 −V<sub>TP</sub>。', 'v<sub>SD(sat)</sub> = v<sub>SG</sub> + V<sub>TP</sub>', 'ivP'),
      p4_sym: c('四種符號', 'MOSFET symbols', '斷開＝增強型、實線＝空乏型；箭頭指向通道＝N、往外＝P。', '名稱 ⇄ 電路符號', 'sym4'),
      p4_dn: c('空乏型 NMOS', 'depletion-mode NMOS', '製造時就有 n 通道，v<sub>GS</sub> = 0 就導通；負電壓讓通道變薄，正電壓讓它變厚。', 'V<sub>TN</sub> &lt; 0', 'dnDev'),
      p4_idss: c('I<sub>DSS</sub>', 'zero-gate-voltage saturation drain current', 'v<sub>GS</sub> = 0 時的飽和汲極電流。', 'I<sub>DSS</sub> = K<sub>n</sub>V<sub>TN</sub><sup>2</sup>', 'dnCurves'),
      p4_dp: c('空乏型 PMOS', 'depletion-mode PMOS', '一開始就有 P 通道，要加正閘極電壓才能關掉。', 'V<sub>TP</sub> &gt; 0', 'dpDev'),
      p4_cmos: c('CMOS 反相器', 'CMOS inverter', 'PMOS 在上接 V<sub>DD</sub>、NMOS 在下接地：輸入 0 → 輸出 1，輸入 1 → 輸出 0。', '互補式 MOSFET', 'cmos0')
    }, { e34: ['p4_pmos', 'p4_sub', 'p4_sym', 'p4_dn', 'p4_idss', 'p4_dp', 'p4_cmos'] }, { '空乏型': 'p4_dn' });
  }
})();

/* 小測驗 */
(function () {
  'use strict';
  if (!window.__c3) return;
  window.__c3.quiz('#quiz', [
    { zh: 'PMOS 的載子是？', en: 'The carriers in a PMOS are?', o: [['電洞', 'holes'], ['電子', 'electrons'], ['正離子', 'positive ions'], ['負離子', 'negative ions']], a: 0, e: '投影片 3-41。' },
    { zh: '增強型 PMOS 的導通條件？', en: 'An enhancement-mode PMOS turns on when?', o: [['v<sub>GS</sub> &lt; V<sub>TP</sub> &lt; 0', 'v<sub>GS</sub> &lt; V<sub>TP</sub> &lt; 0'], ['v<sub>GS</sub> &gt; V<sub>TP</sub> &gt; 0', 'v<sub>GS</sub> &gt; V<sub>TP</sub> &gt; 0'], ['v<sub>GS</sub> = 0', 'v<sub>GS</sub> = 0'], ['v<sub>DS</sub> &gt; 0', 'v<sub>DS</sub> &gt; 0']], a: 0, e: '投影片 3-48。' },
    { zh: 'PMOS 的 v<sub>SD(sat)</sub>？', en: 'For a PMOS, v<sub>SD(sat)</sub> = ?', o: [['v<sub>SG</sub> + V<sub>TP</sub>', 'v<sub>SG</sub> + V<sub>TP</sub>'], ['v<sub>SG</sub> − V<sub>TP</sub>', 'v<sub>SG</sub> − V<sub>TP</sub>'], ['v<sub>GS</sub> − V<sub>TN</sub>', 'v<sub>GS</sub> − V<sub>TN</sub>'], ['V<sub>TP</sub>', 'V<sub>TP</sub>']], a: 0, e: 'Table 3.1。' },
    { zh: 'Example 3.2 的 v<sub>SG</sub>？', en: 'In Example 3.2, v<sub>SG</sub> = ?', o: [['2.08 V', '2.08 V'], ['1.58 V', '1.58 V'], ['0.5 V', '0.5 V'], ['2.5 V', '2.5 V']], a: 0, e: '(v<sub>SG</sub> − 0.5)<sup>2</sup> = 2.5。' },
    { zh: '符號中有箭頭的那一端是？', en: 'In Fig 3.12(b), the terminal with the arrow is?', o: [['源極 S', 'the source'], ['汲極 D', 'the drain'], ['閘極 G', 'the gate'], ['基板 B', 'the body']], a: 0, e: '投影片 3-51。' },
    { zh: 'D-NMOS 的 V<sub>TN</sub>？', en: 'For a D-NMOS, V<sub>TN</sub> is?', o: [['小於 0', 'negative'], ['大於 0', 'positive'], ['等於 0', 'zero'], ['不一定', 'either']], a: 0, e: '投影片 3-54 Remark。' },
    { zh: 'D-NMOS 在 v<sub>GS</sub> = 0 時？', en: 'At v<sub>GS</sub> = 0, a D-NMOS?', o: [['有通道，可產生電流', 'already has a channel and conducts'], ['截止', 'is cut off'], ['崩潰', 'breaks down'], ['只有漏電流', 'has only leakage']], a: 0, e: '投影片 3-55 (a)。' },
    { zh: 'I<sub>DSS</sub> = ？', en: 'I<sub>DSS</sub> = ?', o: [['K<sub>n</sub>V<sub>TN</sub><sup>2</sup>', 'K<sub>n</sub>V<sub>TN</sub><sup>2</sup>'], ['K<sub>n</sub>V<sub>TN</sub>', 'K<sub>n</sub>V<sub>TN</sub>'], ['V<sub>TN</sub>/K<sub>n</sub>', 'V<sub>TN</sub>/K<sub>n</sub>'], ['0', '0']], a: 0, e: '投影片 3-58。' },
    { zh: 'D-PMOS 的 V<sub>TP</sub>？', en: 'For a D-PMOS, V<sub>TP</sub> is?', o: [['大於 0', 'positive'], ['小於 0', 'negative'], ['等於 0', 'zero'], ['等於 V<sub>TN</sub>', 'equal to V<sub>TN</sub>']], a: 0, e: '投影片 3-61。' },
    { zh: 'CMOS 反相器輸入 1 時？', en: 'In a CMOS inverter with input 1?', o: [['NMOS 導通，輸出 0', 'NMOS on, output 0'], ['PMOS 導通，輸出 1', 'PMOS on, output 1'], ['兩顆都導通', 'both on'], ['兩顆都截止', 'both off']], a: 0, e: '投影片 3-65。' }
  ], pct => pct >= 90 ? 'PART 4 通了：PMOS、符號、空乏型、CMOS 都會。' : '答錯的回去看對應小節的情況圖。');
})();
