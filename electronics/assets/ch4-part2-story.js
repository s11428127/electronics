/* ============================================================
   電子學 CH4 PART 2（投影片 4-24～4-74＋12/22、12/23 板書）—— 故事模式，19 幕
   謎題：Example 4.3 用 −g_m(r_o ∥ R_D) 算出 −5.70，答案卻是 −5.21，少掉的去哪了？
   答案：R_Si 跟 R_i = R_1 ∥ R_2 分壓（負載效應，0.913）。後半：R_S 穩 Q、吃增益，C_S 救回來。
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
  S.push(sc('−5.70 還是 −5.21？', 'THE PUZZLE',
    card(70, 104, 500, 200, 'r', line(138, 'Example 4.3：g<sub>m</sub> = 0.59、r<sub>o</sub> ∥ R<sub>D</sub> = 9.66 k', 'r1', 't', 14) + line(184, 'PART 1 公式：−g<sub>m</sub>(r<sub>o</sub> ∥ R<sub>D</sub>) = −5.70', 'r2', 't', 15) + line(232, '課本答案：A<sub>v</sub> = −5.21', 'r3', 'ta', 17) + line(276, '少掉的 9% 去哪了？', 'r4', 'tm', 14)),
    [{ sub: '先丟一題：Example 4.3。', on: 'r r1' }, { sub: '用 PART 1 的公式，算出 −5.70。', on: 'r2' }, { sub: '可是課本答案是 −5.21。', on: 'r3' }, { sub: '差的那一截，就是這一段要講的。', on: 'r4' }]));
  S.push(sc('先複習：PART 1 的電路', 'RECAP',
    fit('c1222', 98, 300, 'f'),
    [{ sub: 'PART 1（12/22 老師又做一次）：閘極直接接 V<sub>GSQ</sub>，v<sub>i</sub> 直接進閘極。', on: 'f' }, { sub: '所以 V<sub>gs</sub> = v<sub>i</sub>，A<sub>v</sub> = −g<sub>m</sub>(r<sub>o</sub> ∥ R<sub>D</sub>) = −4.26。' }]));
  S.push(sc('三種接法', 'THREE CONFIGURATIONS',
    card(40, 110, 170, 170, 'a', T(125, 146, '共源極 CS', { cls: 'ta', fs: 15 }) + T(125, 190, 'G 進', { fs: 14 }) + T(125, 222, 'D 出', { fs: 14 }) + T(125, 258, 'S 接地', { cls: 'tm', fs: 12.5 })) +
    card(235, 110, 170, 170, 'b', T(320, 146, '共汲極 CD', { cls: 'ta', fs: 15 }) + T(320, 190, 'G 進', { fs: 14 }) + T(320, 222, 'S 出', { fs: 14 }) + T(320, 258, 'D 接地', { cls: 'tm', fs: 12.5 })) +
    card(430, 110, 170, 170, 'c', T(515, 146, '共閘極 CG', { cls: 'ta', fs: 15 }) + T(515, 190, 'S 進', { fs: 14 }) + T(515, 222, 'D 出', { fs: 14 }) + T(515, 258, 'G 接地', { cls: 'tm', fs: 12.5 })),
    [{ sub: 'MOSFET 三隻腳，挑一隻接地（輸入輸出共用）。', on: 'a' }, { sub: '挑 D 接地：共汲極，又叫源極隨耦器。', on: 'b' }, { sub: '挑 G 接地：共閘極。這一段先講 CS，另外兩個下一段。', on: 'c' }]));
  S.push(sc('比喻：接力傳話', 'ANALOGY',
    card(60, 104, 520, 200, 'r', line(140, '你講話（訊號源）有點小聲（內阻 R<sub>Si</sub>）', 'r1') + line(186, '聽的人耳朵很靈（R<sub>in</sub> 大）→ 幾乎全收到', 'r2', 'ta') + line(232, '聽的人耳背（R<sub>in</sub> 小）→ 漏掉一大半', 'r3') + line(278, '這就是「負載效應」', 'r4', 'tm', 14)),
    [{ sub: '想像接力傳話。', on: 'r r1' }, { sub: '下一個人耳朵很好，就幾乎全收到。', on: 'r2' }, { sub: '耳朵不好，就漏掉一大半。', on: 'r3' }, { sub: '電路裡的漏掉，叫負載效應。', on: 'r4' }]));
  S.push(sc('電壓放大器要怎樣', 'VOLTAGE AMPLIFIER',
    fit('vAmp', 98, 304, 'f'),
    [{ sub: '電壓放大器模型：前後各有一組串聯分壓。', on: 'f' }, { sub: '所以 R<sub>in</sub> ≫ R<sub>s</sub>、R<sub>out</sub> ≪ R<sub>L</sub>，訊號才不會被吃掉。' }]));
  S.push(sc('真的放大器長這樣', 'FIG 4.14',
    fit('f414', 98, 304, 'f'),
    [{ sub: 'R<sub>1</sub>、R<sub>2</sub> 分壓給偏壓，只要一個 V<sub>DD</sub>。', on: 'f' }, { sub: '訊號源有內阻 R<sub>Si</sub>，經過耦合電容 C<sub>C1</sub> 進來。' }]));
  S.push(sc('耦合電容：擋直流、放交流', 'COUPLING CAPACITOR',
    card(70, 104, 500, 200, 'r', line(140, '|Z<sub>C</sub>| = 1/(2πfC)', 'r1', 'ta', 17) + line(186, '直流 f = 0 → ∞：開路，偏壓不被干擾', 'r2') + line(232, '10 μF、2 kHz → 約 8 Ω ≪ R<sub>Si</sub>', 'r3') + line(278, '交流就當導線（交流短路）', 'r4', 'tm', 14)),
    [{ sub: '電容的阻抗跟頻率有關。', on: 'r r1' }, { sub: '直流時它是開路，擋住 v<sub>i</sub> 的直流成分。', on: 'r2' }, { sub: '訊號頻率夠高時，只剩幾 Ω。', on: 'r3' }, { sub: '交流分析就直接畫成線。', on: 'r4' }]));
  S.push(sc('交流時 R<sub>Si</sub> 跟 R<sub>1</sub> ∥ R<sub>2</sub> 分壓', 'LOADING EFFECT',
    fit('ldEff', 100, 300, 'f'),
    [{ sub: '交流看：V<sub>DD</sub> 接地，R<sub>1</sub>、R<sub>2</sub> 變成並聯。', on: 'f' }, { sub: 'R<sub>Si</sub> 跟 R<sub>1</sub> ∥ R<sub>2</sub> 串聯分壓，V<sub>gs</sub> 只拿到一部分。' }]));
  S.push(sc('講義的數字', 'NUMBERS',
    card(70, 104, 500, 200, 'r', T(320, 134, 'V<sub>i</sub> = 10 V', { cls: 'tm', fs: 13 }) + line(170, 'R<sub>Si</sub> = 1k、R<sub>in</sub> = 1k → 5 V', 'r1', 't', 14) + line(206, 'R<sub>Si</sub> = 1k、R<sub>in</sub> = 10k → 9.09 V', 'r2', 't', 14) + line(242, 'R<sub>Si</sub> = 1k、R<sub>in</sub> = 100k → 9.9 V', 'r3', 'ta', 14) + line(282, 'R<sub>in</sub> ≫ R<sub>Si</sub>：負載效應最小', 'r4', 'tm', 13.5)),
    [{ sub: '一樣大：只剩一半。', on: 'r r1' }, { sub: 'R<sub>in</sub> 大十倍：九成多。', on: 'r2' }, { sub: '大一百倍：幾乎全拿到。', on: 'r3' }, { sub: '所以要 R<sub>in</sub> ≫ R<sub>Si</sub>。', on: 'r4' }]));
  S.push(sc('先整理一下', 'RECAP',
    card(90, 106, 460, 196, 'r', T(320, 140, 'CS 交流要算三樣', { cls: 'ta', fs: 16 }) + line(182, 'A<sub>v</sub>：放大幾倍', 'r1') + line(220, 'R<sub>i</sub>：輸入端看進去多大', 'r2') + line(258, 'R<sub>o</sub>：輸出端看進去多大', 'r3')),
    [{ sub: '停一下。考試三樣一起問。', on: 'r r1' }, { sub: 'R<sub>i</sub> 決定負載效應。', on: 'r2' }, { sub: 'R<sub>o</sub> 決定能不能推動下一級。', on: 'r3' }]));
  S.push(sc('A<sub>v</sub>：兩段相乘', 'FIND A<sub>v</sub>',
    fit('f415', 98, 250, 'f') + card(90, 252, 460, 52, 'r', line(284, 'A<sub>v</sub> = −g<sub>m</sub>(r<sub>o</sub> ∥ R<sub>D</sub>) · R<sub>i</sub>/(R<sub>i</sub> + R<sub>Si</sub>)', 'r1', 'ta', 14.5)),
    [{ sub: 'Fig 4.15：小訊號等效電路。', on: 'f' }, { sub: '分壓比 × CS 本身增益：就是 12/23 板書第 (1) 題。', on: 'r r1' }]));
  S.push(sc('R<sub>i</sub>：接測試源', 'FIND R<sub>i</sub>',
    fit('riTest', 98, 304, 'f'),
    [{ sub: '輸入端接 v<sub>x</sub>，看流進多少 i<sub>x</sub>。', on: 'f' }, { sub: '閘極不吃電流，只剩 R<sub>1</sub> ∥ R<sub>2</sub>：R<sub>i</sub> = R<sub>1</sub> ∥ R<sub>2</sub>。' }]));
  S.push(sc('R<sub>o</sub>：輸入歸零', 'FIND R<sub>o</sub>',
    fit('roTest', 98, 304, 'f'),
    [{ sub: 'v<sub>i</sub> 短路 → V<sub>gs</sub> = 0 → 受控源也變 0（開路）。', on: 'f' }, { sub: '輸出端接 V<sub>x</sub>：只剩 r<sub>o</sub> ∥ R<sub>D</sub>。' }]));
  S.push(sc('恍然大悟：9% 被 R<sub>Si</sub> 吃掉', 'SOLVED',
    card(70, 104, 500, 200, 'r', line(140, 'R<sub>i</sub> = 140 ∥ 60 = 42 k', 'r1') + line(184, '42/(42 + 4) = 0.913', 'r2', 'ta', 16) + line(228, '−5.70 × 0.913 = −5.21 ✓', 'r3', 'ta', 17) + line(274, 'R<sub>o</sub> = 10 ∥ 287 = 9.66 k', 'r4', 'tm', 14)),
    [{ sub: '回到謎題：先算 R<sub>i</sub>。', on: 'r r1' }, { sub: '分壓比 0.913：訊號只剩 91%。', on: 'r2' }, { sub: '乘上去就是 −5.21。', on: 'r3' }, { sub: '順便 R<sub>o</sub> = 9.66 kΩ。', on: 'r4' }]));
  S.push(sc('Q 點放哪最好', 'Q-POINT',
    fit('ll416', 98, 304, 'f'),
    [{ sub: '直流負載線上，Q 要放在飽和區的中間。', on: 'f' }, { sub: 'V<sub>DSQ</sub> = ½(V<sub>DSt</sub> + V<sub>DD</sub>)：上下擺得一樣多。' }]));
  S.push(sc('比喻：自動煞車', 'ANALOGY',
    card(60, 104, 520, 200, 'r', line(140, '車子越跑越快（I<sub>D</sub> 變大）', 'r1') + line(186, '輪子帶動煞車（R<sub>S</sub> 上的壓降變大）', 'r2') + line(232, '踩油門的力道變小（V<sub>GS</sub> 變小）', 'r3') + line(278, '速度被拉回來：Q 點不亂飄', 'r4', 'ta', 15)),
    [{ sub: '想像一台自己會煞車的車。', on: 'r r1' }, { sub: '跑越快，煞越大力。', on: 'r2' }, { sub: '油門自動鬆開。', on: 'r3' }, { sub: '源極電阻 R<sub>S</sub> 就是這個煞車。', on: 'r4' }]));
  S.push(sc('但 R<sub>S</sub> 也煞到訊號', 'GAIN DROPS',
    fit('ssRs', 98, 304, 'f'),
    [{ sub: '交流時 R<sub>S</sub> 還在：V<sub>i</sub> = V<sub>gs</sub>(1 + g<sub>m</sub>R<sub>S</sub>)。', on: 'f' }, { sub: '所以 A<sub>v</sub> = −g<sub>m</sub>R<sub>D</sub>/(1 + g<sub>m</sub>R<sub>S</sub>)，變小了。' }]));
  S.push(sc('並一顆 C<sub>S</sub>', 'BYPASS CAPACITOR',
    fit('ssRsCs', 98, 304, 'f'),
    [{ sub: 'C<sub>S</sub> 並在 R<sub>S</sub> 旁邊：直流開路、交流短路。', on: 'f' }, { sub: '直流還有 R<sub>S</sub> 煞車；交流 S 接地，A<sub>v</sub> 回到 −g<sub>m</sub>R<sub>D</sub>。' }]));
  S.push(sc('Exercise 4.5 的數字', 'WRAP-UP',
    card(70, 104, 500, 166, 'r', line(138, 'g<sub>m</sub> = 1.406、R<sub>D</sub> = 7 k、R<sub>S</sub> = 0.5 k', 'r1', 't', 14) + line(184, '無 C<sub>S</sub>：−9.84/1.70 = −5.78', 'r2', 't', 15) + line(228, '有 C<sub>S</sub>：−9.84', 'r3', 'ta', 17) + line(258, '下一段：CD、CG、多級', 'r4', 'tm', 13)),
    [{ sub: '老師說必考：怎麼提升增益？', on: 'r r1' }, { sub: '只有 R<sub>S</sub>：−5.78。', on: 'r2' }, { sub: '加 C<sub>S</sub>：回到 −9.84。', on: 'r3' }, { sub: '下一段換別的接法。', on: 'r4' }]));

  window.__Story('#story', { id: 'ch4p2', title: 'CH4 PART 2', after: '#terms-pic', scenes: S });
})();
