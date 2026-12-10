/* ============================================================
   電子學 CH3 PART 5 —— 互動模組（通道長度調變、直流偏壓 Q 點）、名詞圖鑑 e35、小測驗
   需要：ch3-kit.js（__K3）、ch3-figs2.js、ch3-common.js（__c3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, B = window.__c3 && window.__c3.bench;
  if (!K || !B) return;
  const { idOf, T, A, L, P } = K;
  const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
  const r1 = v => Math.round(v * 10) / 10;

  /* 通道長度調變：拉 λ */
  B('#kb-clm', {
    h: 280,
    ctrls: [{ id: 'l', label: 'λ', min: 0, max: 0.15, step: 0.01, value: 0.05, fmt: v => v.toFixed(2) + ' V<sup>−1</sup>' }],
    art: st => {
      const Kn = 1, VT = 0.5, vg = [1.0, 1.3, 1.6], vmax = 5, lam = st.l, imax = 1.21 * (1 + 0.15 * vmax) * 1.05;
      const x0 = 60, w = 540, y0 = 30, h = 200, X = v => x0 + v / vmax * w, Y = i => y0 + h - i / imax * h;
      let s = A(x0 - 4, Y(0), x0 + w + 10, Y(0), 'ln') + A(x0, Y(0) + 4, x0, y0 - 8, 'ln') + T(x0 + w + 8, Y(0) + 18, 'v<sub>DS</sub>', { cls: 'tm', fs: 12, a: 'end' }) + T(x0 + 6, y0, 'i<sub>D</sub>', { cls: 'tm', fs: 12, a: 'start' });
      vg.forEach((v, j) => {
        let d = ''; for (let n = 0; n <= 60; n++) { const vd = vmax * n / 60, i = idOf(Kn, VT, v, vd) * (1 + lam * vd); d += (n ? ' L' : 'M') + r1(X(vd)) + ' ' + r1(Y(i)); }
        s += P(d, j === 2 ? 'lna' : 'ln', 'fill:none;stroke-width:' + (j === 2 ? 2.6 : 1.8));
        const ideal = Kn * (v - VT) ** 2; s += L(X(v - VT), Y(ideal), X(vmax), Y(ideal), 'ln2', 'stroke-dasharray:3 4');
      });
      s += T(320, 262, lam === 0 ? '理想：飽和區是平的，r<sub>o</sub> = ∞' : '虛線＝理想；實線往上翹，V<sub>A</sub> = 1/λ = ' + f1(1 / lam) + ' V', { cls: 'ta', fs: 13 });
      return s;
    },
    msg: st => {
      if (st.l === 0) return 'λ = 0：沒有通道長度調變，r<sub>o</sub> = ∞（理想 VCCS）。';
      const I = 1.21, ro = 1 / (st.l * I);
      return '最上面那條（v<sub>GS</sub> = 1.6 V、I<sub>DQ</sub> ≈ 1.21 mA）：r<sub>o</sub> ≅ 1/(λI<sub>DQ</sub>) = <b>' + f1(ro) + ' kΩ</b>。λ 越大 → 越翹 → r<sub>o</sub> 越小。';
    }
  });

  /* 直流偏壓：拉 Q 點和輸入大小 */
  B('#kb-q', {
    h: 260,
    ctrls: [{ id: 'q', label: 'V<sub>GSQ</sub>', min: 0, max: 3.4, step: 0.1, value: 2.2, fmt: v => v.toFixed(1) + ' V' }, { id: 'a', label: 'v<sub>gs</sub> 振幅', min: 0.1, max: 1.5, step: 0.05, value: 0.25, fmt: v => v.toFixed(2) + ' V' }],
    art: st => {
      const x0 = 190, y0 = 20, w = 300, h = 150, Vt = 1, k = 0.9, X = v => x0 + v / 4 * w, Y = i => y0 + h - i / 9 * h;
      let s = A(x0 - 4, Y(0), x0 + w + 10, Y(0), 'ln') + A(x0, Y(0) + 4, x0, y0 - 8, 'ln') + T(x0 + w + 8, Y(0) + 16, 'v<sub>GS</sub>', { cls: 'tm', fs: 12, a: 'end' }) + T(x0 - 6, y0 + 4, 'i<sub>D</sub>', { cls: 'tm', fs: 12, a: 'end' });
      let d = ''; for (let n = 0; n <= 40; n++) { const v = Vt + 3 * n / 40; d += (n ? ' L' : 'M') + r1(X(v)) + ' ' + r1(Y(k * (v - Vt) ** 2)); }
      s += P(d, 'ln', 'fill:none;stroke-width:2.2') + T(X(Vt), Y(0) + 16, 'V<sub>t</sub>', { cls: 'ts', fs: 11 });
      let din = '', dout = '';
      for (let n = 0; n <= 60; n++) {
        const t = n / 60, v = st.q + st.a * Math.sin(2 * Math.PI * 2 * t), i = v > Vt ? k * (v - Vt) ** 2 : 0;
        din += (n ? ' L' : 'M') + r1(X(Math.max(0, Math.min(4, v)))) + ' ' + r1(Y(0) + 8 + t * 60);
        dout += (n ? ' L' : 'M') + r1(x0 - 12 - t * 150) + ' ' + r1(Math.max(y0 - 8, Y(i)));
      }
      s += P(din, 'ln', 'fill:none;stroke-width:2') + P(dout, 'lna', 'fill:none;stroke-width:2.4');
      const iq = st.q > Vt ? k * (st.q - Vt) ** 2 : 0;
      s += '<circle class="acc" cx="' + r1(X(st.q)) + '" cy="' + r1(Y(iq)) + '" r="5"/>' + T(X(st.q) + 8, Y(iq) - 6, 'Q', { cls: 'ta', fs: 13, a: 'start' });
      return s;
    },
    msg: st => {
      const lo = st.q - st.a, hi = st.q + st.a;
      if (st.q <= 1) return '沒有（或不夠的）直流偏壓：Q 點在 V<sub>t</sub> 以下，大部分時間截止 → <b>不會全週期放大</b>。';
      if (lo < 1) return '輸入往下擺時掉到 V<sub>t</sub> 以下 → 輸出<b>被截掉</b>（Q 點太靠近截止區）。';
      const g1 = 2 * 0.9 * (lo - 1), g2 = 2 * 0.9 * (hi - 1), r = g2 / Math.max(1e-6, g1);
      return r < 1.5 ? 'v<sub>gs</sub> 夠小，Q 點附近近似直線 → <b>線性放大</b>（上下擺幅差 ' + f2(r) + ' 倍）。' : '振幅太大，上半週放大得比下半週多（差 ' + f1(r) + ' 倍）→ <b>非線性放大（失真）</b>。';
    }
  });

  /* 名詞圖鑑 e35 */
  if (window.__TPIC) {
    const c = (t, en, plain, rel, name) => ({ t, en, plain, rel, svg: K.F[name]() });
    window.__TPIC.add({
      p5_clm: c('通道長度調變', 'channel length modulation', 'v<sub>DS</sub> 加大，夾止點往 S 移，有效通道變短 → 電流還會微微變大。', 'i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>(1 + λv<sub>DS</sub>)', 'clmDev'),
      p5_va: c('爾利電壓', 'Early voltage V<sub>A</sub>', '飽和區往上翹的曲線，延長線都交在 v<sub>DS</sub> = −V<sub>A</sub>。', 'V<sub>A</sub> = 1/λ', 'clm'),
      p5_ro: c('輸出電阻 r<sub>o</sub>', 'output resistance', '飽和區斜率的倒數；理想 ∞，有通道調變時是有限值。', 'r<sub>o</sub> ≅ 1/(λI<sub>DQ</sub>) = V<sub>A</sub>/I<sub>DQ</sub>', 'roFin'),
      p5_body: c('基板效應', 'body effect', '基板共用時，串起來的電晶體 S 不在 0 V，S–B 逆偏 → V<sub>TN</sub> 變大。', 'V<sub>SB</sub> ↑ → V<sub>TN</sub> ↑', 'body2'),
      p5_q: c('工作點 Q', 'Q-point', '直流偏壓決定的 I<sub>DQ</sub>、V<sub>DSQ</sub>；放在中間，小訊號才能線性放大。', '先求 Q 點，才能做小訊號分析', 'dcLin'),
      p5_cs: c('共源極電路', 'common-source circuit', 'Source 接地、輸出在 Drain；直流分析時電容開路。', 'V<sub>DS</sub> = V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub>', 'csDC')
    }, { e35: ['p5_clm', 'p5_va', 'p5_ro', 'p5_body', 'p5_q', 'p5_cs'] }, { '基板效應': 'p5_body' });
  }
})();

/* 小測驗 */
(function () {
  'use strict';
  if (!window.__c3) return;
  window.__c3.quiz('#quiz', [
    { zh: '通道長度調變讓飽和區曲線？', en: 'Channel-length modulation makes the saturation curves?', o: [['往上翹', 'slope upward'], ['變平', 'flatter'], ['往下掉', 'slope downward'], ['消失', 'disappear']], a: 0, e: '投影片 3-70。' },
    { zh: '考慮 λ 的飽和電流？', en: 'Saturation current with λ?', o: [['K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>(1 + λv<sub>DS</sub>)', 'K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>(1 + λv<sub>DS</sub>)'], ['K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>(1 − λv<sub>DS</sub>)', 'K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>(1 − λv<sub>DS</sub>)'], ['K<sub>n</sub>λv<sub>DS</sub>', 'K<sub>n</sub>λv<sub>DS</sub>'], ['K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)', 'K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)']], a: 0, e: '(3.7) 式。' },
    { zh: '爾利電壓 V<sub>A</sub> = ？', en: 'The Early voltage V<sub>A</sub> = ?', o: [['1/λ', '1/λ'], ['λ', 'λ'], ['λI<sub>DQ</sub>', 'λI<sub>DQ</sub>'], ['I<sub>DQ</sub>/λ', 'I<sub>DQ</sub>/λ']], a: 0, e: '投影片 3-72。' },
    { zh: 'r<sub>o</sub> ≅ ？', en: 'r<sub>o</sub> ≅ ?', o: [['V<sub>A</sub>/I<sub>DQ</sub>', 'V<sub>A</sub>/I<sub>DQ</sub>'], ['I<sub>DQ</sub>/V<sub>A</sub>', 'I<sub>DQ</sub>/V<sub>A</sub>'], ['λV<sub>A</sub>', 'λV<sub>A</sub>'], ['∞', '∞']], a: 0, e: '(3.9b)。' },
    { zh: 'r<sub>o</sub> 有限時，小訊號 i<sub>d</sub> = ？', en: 'With finite r<sub>o</sub>, i<sub>d</sub> = ?', o: [['g<sub>m</sub>v<sub>gs</sub> + v<sub>ds</sub>/r<sub>o</sub>', 'g<sub>m</sub>v<sub>gs</sub> + v<sub>ds</sub>/r<sub>o</sub>'], ['g<sub>m</sub>v<sub>gs</sub>', 'g<sub>m</sub>v<sub>gs</sub>'], ['v<sub>ds</sub>/r<sub>o</sub>', 'v<sub>ds</sub>/r<sub>o</sub>'], ['0', '0']], a: 0, e: '12/1 板書、投影片 3-74。' },
    { zh: 'V<sub>SB</sub> 增加，V<sub>TN</sub>？', en: 'As V<sub>SB</sub> increases, V<sub>TN</sub>?', o: [['增加', 'increases'], ['減少', 'decreases'], ['不變', 'stays the same'], ['變 0', 'becomes zero']], a: 0, e: '投影片 3-81。' },
    { zh: '溫度上升，最後 i<sub>D</sub>？', en: 'As temperature rises, i<sub>D</sub> finally?', o: [['增加', 'increases'], ['減少', 'decreases'], ['不變', 'is unchanged'], ['變 0', 'drops to zero']], a: 0, e: '投影片 3-85（參考）。' },
    { zh: '為什麼要直流偏壓？', en: 'Why is dc bias needed?', o: [['讓小訊號能不失真地放大', 'so small signals are amplified without distortion'], ['讓電晶體截止', 'to cut off the transistor'], ['減少 V<sub>TN</sub>', 'to reduce V<sub>TN</sub>'], ['讓閘極有電流', 'to let gate current flow']], a: 0, e: '投影片 3-86。' },
    { zh: 'MOSFET 直流分析 Step 1 先假設？', en: 'Step 1 of MOSFET dc analysis assumes?', o: [['飽和區', 'saturation'], ['非飽和區', 'nonsaturation'], ['截止區', 'cutoff'], ['崩潰區', 'breakdown']], a: 0, e: '投影片 3-92。' },
    { zh: 'Example 3.3 的 V<sub>DS</sub>？', en: 'In Example 3.3, V<sub>DS</sub> = ?', o: [['3 V', '3 V'], ['2 V', '2 V'], ['1 V', '1 V'], ['5 V', '5 V']], a: 0, e: '5 − (0.1)(20)。' }
  ], pct => pct >= 90 ? 'PART 5 通了：非理想特性和直流分析都會。' : '答錯的回去看對應小節。');
})();
