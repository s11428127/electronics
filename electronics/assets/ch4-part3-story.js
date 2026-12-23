/* ============================================================
   電子學 CH4 PART 3（投影片 4-75～4-115）—— 故事模式，17 幕
   謎題：CS 增益 −10、R_o = 10 kΩ，接 200 Ω 喇叭只剩 −0.2，怎麼救？
   答案：中間插一顆 CD（R_i 大、R_o 小、A_v ≈ 1）→ 約 −6.4。再講 CG（電流緩衝）、比較表、Example 4.16。
   需要：story.js、ch3-kit.js（__K3）、ch3-figs4.js、ch4-figs.js、ch4-figs2.js
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story || !window.__K3) return;
  const K = window.__K3, { g, T } = K;
  const sc = (t, en, svg, steps) => ({ t, en, svg, steps });
  const fit = (name, y0, y1, key) => {
    if (!K.F[name]) return '';
    const H = K.H[name], s = Math.min(1, (y1 - y0) / H), dx = (640 - 640 * s) / 2;
    return g(key, '<g transform="translate(' + dx.toFixed(1) + ',' + y0 + ') scale(' + s.toFixed(3) + ')">' + K.F[name]() + '</g>');
  };
  const card = (x, y, w, h, key, inner) => g(key, '<rect class="card" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" filter="url(#st-sh)"/>' + inner);
  const line = (y, t, k, cls, fs) => T(320, y, t, { cls: cls || 't', fs: fs || 15, k });

  const S = [];
  S.push(sc('增益 −10，接上喇叭剩 −0.2？', 'THE PUZZLE',
    card(70, 104, 500, 200, 'r', line(140, 'CS 放大器：A<sub>v</sub> = −10、R<sub>o</sub> = 10 kΩ', 'r1', 't', 15) + line(186, '接一顆 200 Ω 的負載', 'r2') + line(232, '200/(200 + 10k) × 10 ≈ 0.2', 'r3', 'ta', 17) + line(278, '放大了半天，幾乎全被吃掉', 'r4', 'tm', 14)),
    [{ sub: '先丟一題：CS 增益 −10，輸出電阻 10 kΩ。', on: 'r r1' }, { sub: '後面接一個很小的負載。', on: 'r2' }, { sub: 'R<sub>o</sub> 跟負載分壓：只剩 0.2 倍。', on: 'r3' }, { sub: '怎麼救？這一段的答案。', on: 'r4' }]));
  S.push(sc('先複習：CS 三樣東西', 'RECAP',
    card(90, 106, 460, 196, 'r', T(320, 140, '共源極 CS', { cls: 'ta', fs: 16 }) + line(182, 'A<sub>v</sub> = −g<sub>m</sub>(r<sub>o</sub> ∥ R<sub>D</sub>)：大、反相', 'r1') + line(220, 'R<sub>i</sub> = R<sub>1</sub> ∥ R<sub>2</sub>：大', 'r2') + line(258, 'R<sub>o</sub> = r<sub>o</sub> ∥ R<sub>D</sub>：也大（問題在這）', 'r3', 'ta')),
    [{ sub: 'PART 2 學到的。', on: 'r r1' }, { sub: '輸入電阻大，很好。', on: 'r2' }, { sub: '輸出電阻也大，推不動小負載。', on: 'r3' }]));
  S.push(sc('比喻：中繼站', 'ANALOGY',
    card(60, 104, 520, 200, 'r', line(140, '水塔水壓很大，可是水管很細（R<sub>o</sub> 大）', 'r1') + line(186, '直接接到大樓，水量不夠', 'r2') + line(232, '中間加一台加壓馬達：吃得少、送得多', 'r3', 'ta') + line(278, '水壓不變（A<sub>v</sub> ≈ 1），但推得動了', 'r4', 'tm', 14)),
    [{ sub: '想像水塔接一根很細的水管。', on: 'r r1' }, { sub: '直接接大樓，水送不過去。', on: 'r2' }, { sub: '中間加一台中繼馬達。', on: 'r3' }, { sub: '它不增壓，只負責「推」。這就是緩衝器。', on: 'r4' }]));
  S.push(sc('源極隨耦器（CD）', 'SOURCE FOLLOWER',
    fit('f426', 98, 304, 'f'),
    [{ sub: 'CD：D 接 V<sub>DD</sub>（交流接地），G 進、S 出。', on: 'f' }, { sub: '沒有 R<sub>D</sub>，輸出從源極拿。' }]));
  S.push(sc('小訊號等效電路', 'SMALL-SIGNAL',
    fit('ssCD', 98, 304, 'f'),
    [{ sub: 'MOSFET 換模型：g<sub>m</sub>V<sub>gs</sub>、R<sub>S</sub>、r<sub>o</sub> 都從 S 接到地。', on: 'f' }, { sub: 'V<sub>o</sub> = g<sub>m</sub>V<sub>gs</sub>(R<sub>S</sub> ∥ r<sub>o</sub>)：沒有負號。' }]));
  S.push(sc('A<sub>v</sub> 為什麼 ≈ 1', 'GAIN ≈ 1',
    card(60, 104, 520, 200, 'r', line(140, 'V<sub>in</sub> = V<sub>gs</sub> + V<sub>o</sub>', 'r1', 't', 16) + line(190, 'A<sub>v</sub> = (R<sub>S</sub> ∥ r<sub>o</sub>)/(1/g<sub>m</sub> + R<sub>S</sub> ∥ r<sub>o</sub>) × R<sub>i</sub>/(R<sub>i</sub> + R<sub>Si</sub>)', 'r2', 'ta', 13.5) + line(240, '兩個括號都 &lt; 1 → A<sub>v</sub> 略小於 1', 'r3') + line(280, 'Example 4.7：+0.860', 'r4', 'tm', 14)),
    [{ sub: '輸入 = V<sub>gs</sub> + 輸出。', on: 'r r1' }, { sub: '整理出來是兩個分壓比相乘。', on: 'r2' }, { sub: '都小於 1，乘起來接近 1。', on: 'r3' }, { sub: '輸出跟著輸入走，所以叫「隨耦器」。', on: 'r4' }]));
  S.push(sc('R<sub>o</sub>：受控源變成 1/g<sub>m</sub>', 'OUTPUT RESISTANCE',
    fit('cdRo', 98, 304, 'f'),
    [{ sub: 'V<sub>i</sub> 歸零、S 接 V<sub>x</sub>：這次 V<sub>gs</sub> = −V<sub>x</sub>，不是 0。', on: 'f' }, { sub: 'KCL 得 R<sub>o</sub> = 1/g<sub>m</sub> ∥ R<sub>S</sub> ∥ r<sub>o</sub>：很小。' }]));
  S.push(sc('恍然大悟：插一顆 CD', 'SOLVED',
    fit('vBuf', 98, 248, 'f') + card(90, 252, 460, 52, 'r', line(284, 'CD：R<sub>i</sub> 很大、R<sub>o</sub> ≈ 79 Ω → 200 Ω 也推得動', 'r1', 'ta', 14)),
    [{ sub: 'CS 跟負載中間插一顆 CD。', on: 'f' }, { sub: 'CS 看到大大的輸入電阻，負載看到小小的輸出電阻。', on: 'r r1' }]));
  S.push(sc('先整理一下', 'RECAP',
    card(90, 106, 460, 196, 'r', T(320, 140, 'CD = 電壓緩衝器', { cls: 'ta', fs: 16 }) + line(182, 'A<sub>v</sub> ≈ 1、同相', 'r1') + line(220, 'R<sub>i</sub> 大（R<sub>1</sub> ∥ R<sub>2</sub>）', 'r2') + line(258, 'R<sub>o</sub> 小（1/g<sub>m</sub> ∥ R<sub>S</sub> ∥ r<sub>o</sub>）', 'r3')),
    [{ sub: '停一下。', on: 'r r1' }, { sub: '吃得少。', on: 'r2' }, { sub: '送得動。接下來看電流版。', on: 'r3' }]));
  S.push(sc('共閘極（CG）', 'COMMON GATE',
    fit('f433', 98, 304, 'f'),
    [{ sub: 'CG：G 接地，訊號從 S 進、D 出。', on: 'f' }, { sub: 'A<sub>v</sub> = g<sub>m</sub>(R<sub>D</sub> ∥ R<sub>L</sub>)/(1 + g<sub>m</sub>R<sub>Si</sub>)：正的。' }]));
  S.push(sc('CG 的 R<sub>i</sub> 只有 1/g<sub>m</sub>', 'LOW INPUT RESISTANCE',
    fit('cgRi', 98, 304, 'f'),
    [{ sub: 'S 端接 V<sub>x</sub>：i<sub>x</sub> = −g<sub>m</sub>V<sub>gs</sub>、V<sub>x</sub> = −V<sub>gs</sub>。', on: 'f' }, { sub: 'R<sub>i</sub> = 1/g<sub>m</sub>，只有幾百 Ω：很會「吃」電流。' }]));
  S.push(sc('輸入換成電流源', 'NORTON',
    fit('f434', 98, 304, 'f'),
    [{ sub: '戴維寧換諾頓：V<sub>i</sub> 串 R<sub>Si</sub> → I<sub>i</sub> 並 R<sub>Si</sub>。', on: 'f' }, { sub: 'A<sub>i</sub> = 分流 × g<sub>m</sub>R<sub>Si</sub>/(1 + g<sub>m</sub>R<sub>Si</sub>) ≈ 1。' }]));
  S.push(sc('Example 4.10', 'EXAMPLE 4.10',
    card(70, 104, 500, 200, 'r', line(140, 'I<sub>Q</sub> = 1 mA → V<sub>GSQ</sub> = 2 V → g<sub>m</sub> = 2', 'r1', 't', 14.5) + line(186, 'V<sub>o</sub> = I<sub>i</sub>(R<sub>L</sub> ∥ R<sub>D</sub>) · g<sub>m</sub>R<sub>Si</sub>/(1 + g<sub>m</sub>R<sub>Si</sub>)', 'r2', 't', 14) + line(232, '= 2.857 × 0.990 × 0.1 sin ωt', 'r3', 't', 14.5) + line(278, 'V<sub>o</sub> = 0.283 sin ωt V', 'r4', 'ta', 17)),
    [{ sub: 'DC：電流源定死 I<sub>Q</sub>。', on: 'r r1' }, { sub: '輸出電流乘 R<sub>L</sub> 就是 V<sub>o</sub>。', on: 'r2' }, { sub: '100 μA 記得換成 0.1 mA。', on: 'r3' }, { sub: '答案。', on: 'r4' }]));
  S.push(sc('三種放大器比一比', 'COMPARISON',
    card(40, 104, 560, 200, 'r', T(130, 136, '', { fs: 12 }) + T(250, 136, 'A<sub>v</sub>', { cls: 'tm', fs: 13 }) + T(390, 136, 'R<sub>in</sub>', { cls: 'tm', fs: 13 }) + T(520, 136, 'R<sub>out</sub>', { cls: 'tm', fs: 13 }) +
      g('a', T(120, 180, 'CS', { cls: 'ta', fs: 15 }) + T(250, 180, '&gt; 1、負', { fs: 13.5 }) + T(390, 180, 'R<sub>TH</sub>', { fs: 13.5 }) + T(520, 180, '中到高', { fs: 13.5 })) +
      g('b', T(120, 226, 'CD', { cls: 'ta', fs: 15 }) + T(250, 226, '≈ 1', { fs: 13.5 }) + T(390, 226, 'R<sub>TH</sub>', { fs: 13.5 }) + T(520, 226, '低', { fs: 13.5 })) +
      g('c', T(120, 272, 'CG', { cls: 'ta', fs: 15 }) + T(250, 272, '&gt; 1、A<sub>i</sub> ≈ 1', { fs: 13.5 }) + T(390, 272, '低', { fs: 13.5 }) + T(520, 272, '中到高', { fs: 13.5 }))),
    [{ sub: '4-98 的比較表。CS：負責放大。', on: 'r a' }, { sub: 'CD：電壓緩衝。', on: 'b' }, { sub: 'CG：電流緩衝。只有 CS 反相。', on: 'c' }]));
  S.push(sc('多級：CS 串 CD', 'CASCADE',
    fit('casc', 98, 304, 'f'),
    [{ sub: '一顆電晶體做不到全部規格，就串起來。', on: 'f' }, { sub: 'M<sub>1</sub>（CS）放大，M<sub>2</sub>（CD）提供低輸出阻抗。DC 在 CH3 PART 9 做過。' }]));
  S.push(sc('Example 4.16：小訊號', 'FIG 4.50',
    fit('f450', 98, 304, 'f'),
    [{ sub: 'C<sub>S</sub> 把 R<sub>S1</sub> 短掉；M<sub>2</sub> 閘極接 M<sub>1</sub> 汲極。', on: 'f' }, { sub: '從輸出往回寫：V<sub>o</sub> → V<sub>gs2</sub> → V<sub>gs1</sub> → V<sub>i</sub>。' }]));
  S.push(sc('答案 −6.14', 'WRAP-UP',
    card(70, 104, 500, 166, 'r', line(138, 'g<sub>m1</sub> = g<sub>m2</sub> = 0.632 mA/V', 'r1', 't', 14.5) + line(182, 'CS：−10.18　×　CD：0.628　×　0.962', 'r2', 't', 14) + line(226, 'A<sub>v</sub> = −6.14', 'r3', 'ta', 18) + line(258, '增益靠 CS，CD 負責推負載', 'r4', 'tm', 13)),
    [{ sub: '兩顆 g<sub>m</sub> 剛好一樣。', on: 'r r1' }, { sub: '三段相乘。', on: 'r2' }, { sub: '−6.14。', on: 'r3' }, { sub: 'CH4 到這裡結束。', on: 'r4' }]));

  window.__Story('#story', { id: 'ch4p3', title: 'CH4 PART 3', after: '#terms-pic', scenes: S });
})();
