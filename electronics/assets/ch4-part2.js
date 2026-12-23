/* ============================================================
   電子學 CH4 PART 2（投影片 4-24～4-74）—— 互動模組（SVG）＋小測驗
   kb-ld：負載效應 V_gs = R_in/(R_in + R_Si) · V_i（V_i = 10 V，講義 4-35、4-36）
   kb-rs：CS 含 R_S 的增益 −g_mR_D/(1 + g_mR_S)，加 C_S 回到 −g_mR_D（Exercise 4.5 數字）
   需要：ch3-kit.js（__K3）、ch3-figs4.js（F4）、ch4-figs2.js（F4D）、ch3-common.js（__c3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, B = window.__c3 && window.__c3.bench;
  if (!K || !K.F4 || !K.F4D || !B) return;
  const { L, R } = K, { t, box } = K.F4;
  const f2 = x => x.toFixed(2);
  const RIN = [1, 2, 5, 10, 20, 42, 50, 100, 200, 500, 1000];

  B('#kb-ld', {
    h: 330,
    ctrls: [
      { id: 'rsi', label: 'R<sub>Si</sub>（訊號內阻）', min: 0, max: 20, step: 0.5, value: 1, fmt: v => v + ' kΩ' },
      { id: 'k', label: 'R<sub>in</sub> = R<sub>1</sub> ∥ R<sub>2</sub>', min: 0, max: RIN.length - 1, step: 1, value: 3, fmt: v => RIN[v] + ' kΩ' }
    ],
    art: st => {
      const rin = RIN[st.k], rsi = st.rsi, vgs = 10 * rin / (rin + rsi);
      let s = K.F4D.ldc(rsi + 'k', rin + 'k', f2(vgs) + ' V');
      const x0 = 70, x1 = 570, y = 262, w = x1 - x0, xr = x0 + w * vgs / 10;
      s += R(x0, y, w, 24, 'card', 'stroke:var(--s-ink);stroke-width:1.2');
      s += R(x0, y, Math.max(0, xr - x0), 24, 'acc', 'opacity:.55');
      s += L(xr, y - 6, xr, y + 30, 'lna');
      s += t(x0, y + 46, '0', { cls: 'tm', fs: 11 }) + t(x1, y + 46, '10 V（全部）', { cls: 'tm', fs: 11, a: 'end' });
      s += t((x0 + x1) / 2, y - 12, 'V<sub>gs</sub> 拿到 ' + (vgs * 10).toFixed(1) + '%，R<sub>Si</sub> 吃掉 ' + (100 - vgs * 10).toFixed(1) + '%', { fs: 12.5, cls: 'ta' });
      return s;
    },
    msg: st => {
      const rin = RIN[st.k], rsi = st.rsi, vgs = 10 * rin / (rin + rsi), r = rin / Math.max(rsi, 1e-9);
      let m = 'V<sub>gs</sub> = ' + rin + '/(' + rin + ' + ' + rsi + ') × 10 = <b>' + f2(vgs) + ' V</b>。';
      if (rsi === 0) m += ' R<sub>Si</sub> = 0：沒有分壓，V<sub>gs</sub> = V<sub>i</sub>，完全沒有負載效應。';
      else if (r >= 50) m += ' R<sub>in</sub> 是 R<sub>Si</sub> 的 ' + r.toFixed(0) + ' 倍（R<sub>in</sub> ≫ R<sub>Si</sub>）：負載效應很小，V<sub>gs</sub> → V<sub>i</sub>。';
      else if (r >= 5) m += ' R<sub>in</sub> 只有 R<sub>Si</sub> 的 ' + r.toFixed(1) + ' 倍：還吃掉 ' + (100 - vgs * 10).toFixed(1) + '%，負載效應看得出來。';
      else m += ' R<sub>in</sub> 跟 R<sub>Si</sub> 差不多（或更小）：<b>負載效應很明顯</b>，訊號一大半在 R<sub>Si</sub> 上就沒了。';
      return m;
    }
  });

  const GM = 1.406, RD = 7;
  B('#kb-rs', {
    h: 280,
    ctrls: [
      { id: 'rs', label: 'R<sub>S</sub>', min: 0, max: 5, step: 0.1, value: 0.5, fmt: v => f2(v) + ' kΩ' },
      { id: 'cs', seg: [[0, '無 C<sub>S</sub>'], [1, '有 C<sub>S</sub>（旁路）']], value: 0 }
    ],
    art: st => {
      const full = GM * RD, av = st.cs ? full : full / (1 + GM * st.rs);
      const x0 = 150, x1 = 590, w = x1 - x0, X = v => x0 + w * v / full;
      let s = t(20, 40, '|A<sub>v</sub>|', { a: 'start', fs: 13 });
      s += t(x0 - 12, 92, '−g<sub>m</sub>R<sub>D</sub>', { a: 'end', fs: 12.5 }) + R(x0, 74, w, 28, 'acc', 'opacity:.3') + t(x1 - 6, 93, f2(full), { a: 'end', fs: 12 });
      s += t(x0 - 12, 162, st.cs ? '有 C<sub>S</sub>' : '無 C<sub>S</sub>', { a: 'end', fs: 12.5, cls: 'ta' }) + R(x0, 144, Math.max(0, X(av) - x0), 28, 'acc', 'opacity:.8') + t(Math.min(x1, X(av)) + (X(av) > x1 - 60 ? -6 : 6), 163, f2(av), { a: X(av) > x1 - 60 ? 'end' : 'start', fs: 12, cls: X(av) > x1 - 60 ? '' : 'ta' });
      s += L(x0, 60, x0, 190, 'ln');
      s += box(60, 206, 520, 56, st.cs ? 'A<sub>v</sub> = −g<sub>m</sub>R<sub>D</sub>（C<sub>S</sub> 把 R<sub>S</sub> 交流短路）' : 'A<sub>v</sub> = −g<sub>m</sub>R<sub>D</sub> / (1 + g<sub>m</sub>R<sub>S</sub>)，除數 = ' + f2(1 + GM * st.rs), 'card', 13);
      return s;
    },
    msg: st => {
      const full = GM * RD, d = 1 + GM * st.rs;
      if (st.cs) return '有 C<sub>S</sub>：交流時 S 接地，A<sub>v</sub> = −(1.406)(7) = <b>−' + f2(full) + '</b>。直流等效電路<b>還是有 R<sub>S</sub></b>（C<sub>S</sub> 直流開路），穩定 Q 點的好處照樣留著。';
      if (st.rs === 0) return 'R<sub>S</sub> = 0：沒有回授，A<sub>v</sub> = −g<sub>m</sub>R<sub>D</sub> = −' + f2(full) + '。但 Q 點會隨 K<sub>n</sub>、V<sub>TN</sub> 漂移。';
      return '無 C<sub>S</sub>：A<sub>v</sub> = −' + f2(full) + '/' + f2(d) + ' = <b>−' + f2(full / d) + '</b>' + (Math.abs(st.rs - 0.5) < 0.01 ? '（就是 Exercise 4.5 的 −5.78）' : '') + '。R<sub>S</sub> 越大，增益掉越多；切到「有 C<sub>S</sub>」看它回來。';
    }
  });
})();

/* 小測驗 */
(function () {
  'use strict';
  if (!window.__c3) return;
  window.__c3.quiz('#quiz', [
    { zh: '電壓放大器希望輸入阻抗、輸出阻抗怎樣？', en: 'For a voltage amplifier, the input and output resistances should be?',
      o: [['R<sub>in</sub> ≫ R<sub>s</sub>、R<sub>out</sub> ≪ R<sub>L</sub>', 'R<sub>in</sub> ≫ R<sub>s</sub>, R<sub>out</sub> ≪ R<sub>L</sub>'], ['R<sub>in</sub> ≪ R<sub>s</sub>、R<sub>out</sub> ≫ R<sub>L</sub>', 'R<sub>in</sub> ≪ R<sub>s</sub>, R<sub>out</sub> ≫ R<sub>L</sub>'], ['兩個都越大越好', 'both as large as possible'], ['兩個都越小越好', 'both as small as possible']], a: 0, e: '4-30：輸入阻抗越大越好、輸出阻抗越小越好；電流放大器剛好相反（4-31）。' },
    { zh: '耦合電容 C<sub>C1</sub> 的主要目的是？', en: 'The main purpose of the coupling capacitor C<sub>C1</sub> is?',
      o: [['隔離直流，讓偏壓只由 R<sub>1</sub>、R<sub>2</sub> 決定', 'block dc so that the bias is set only by R<sub>1</sub>, R<sub>2</sub>'], ['放大交流訊號', 'amplify the ac signal'], ['降低 g<sub>m</sub>', 'reduce g<sub>m</sub>'], ['穩定溫度', 'stabilize temperature']], a: 0, e: '4-33：耦合交流，隔離直流。' },
    { zh: 'R<sub>Si</sub> = 4 kΩ、R<sub>i</sub> = 42 kΩ（Example 4.3），V<sub>gs</sub> 約是 V<sub>i</sub> 的？', en: 'With R<sub>Si</sub> = 4 kΩ and R<sub>i</sub> = 42 kΩ (Example 4.3), V<sub>gs</sub> is about what fraction of V<sub>i</sub>?',
      o: [['91%', '91 percent'], ['100%', '100 percent'], ['50%', '50 percent'], ['9.5%', '9.5 percent']], a: 0, e: '42/(42 + 4) = 0.913：這叫負載效應。' },
    { zh: '用獨立電源歸零法求 R<sub>o</sub>，受控源 g<sub>m</sub>v<sub>gs</sub> 為什麼變成開路？', en: 'When zeroing independent sources to find R<sub>o</sub>, why does g<sub>m</sub>v<sub>gs</sub> become an open circuit?',
      o: [['因為 v<sub>i</sub> 短路後 v<sub>gs</sub> = 0', 'because v<sub>gs</sub> = 0 after v<sub>i</sub> is shorted'], ['受控源一律直接開路', 'dependent sources are always opened'], ['因為 R<sub>L</sub> 拿掉了', 'because R<sub>L</sub> is removed'], ['因為 r<sub>o</sub> → ∞', 'because r<sub>o</sub> → ∞']], a: 0, e: '4-45 NOTE：不能直接把電流源開路，是因為 v<sub>gs</sub> = 0。' },
    { zh: '12/22 板書例題：輸出端接了耦合電容 C<sub>o</sub>，v<sub>O</sub> = ？', en: '12/22 board example: with output coupling capacitor C<sub>o</sub>, v<sub>O</sub> = ?',
      o: [['−0.426 sin ωt mV（只剩交流）', '−0.426 sin ωt mV (ac only)'], ['2.5 V − 0.426 sin ωt mV', '2.5 V − 0.426 sin ωt mV'], ['2.5 V', '2.5 V'], ['0', '0']], a: 0, e: '有 C<sub>o</sub>：直流不拉出。沒有 C<sub>o</sub> 才是 V<sub>DSQ</sub> + A<sub>v</sub>v<sub>i</sub>。' },
    { zh: '要得到最大對稱輸出擺幅，V<sub>DSQ</sub> 最好取？', en: 'For maximum symmetrical output swing, V<sub>DSQ</sub> should be?',
      o: [['½(V<sub>DS(t)</sub> + V<sub>DD</sub>)', '½(V<sub>DS(t)</sub> + V<sub>DD</sub>)'], ['½V<sub>DD</sub>', '½V<sub>DD</sub>'], ['V<sub>DS(t)</sub>', 'V<sub>DS(t)</sub>'], ['V<sub>DD</sub>', 'V<sub>DD</sub>']], a: 0, e: '4-47 Remark；Design 4.4：½(2 + 12) = 7 V。' },
    { zh: 'CS 加了 R<sub>S</sub>（沒有 C<sub>S</sub>），A<sub>v</sub> = ？', en: 'CS with R<sub>S</sub> (no C<sub>S</sub>): A<sub>v</sub> = ?',
      o: [['−g<sub>m</sub>R<sub>D</sub>/(1 + g<sub>m</sub>R<sub>S</sub>)', '−g<sub>m</sub>R<sub>D</sub>/(1 + g<sub>m</sub>R<sub>S</sub>)'], ['−g<sub>m</sub>R<sub>D</sub>', '−g<sub>m</sub>R<sub>D</sub>'], ['−g<sub>m</sub>(R<sub>D</sub> + R<sub>S</sub>)', '−g<sub>m</sub>(R<sub>D</sub> + R<sub>S</sub>)'], ['−R<sub>D</sub>/R<sub>S</sub>', '−R<sub>D</sub>/R<sub>S</sub>']], a: 0, e: '12/23 板書：V<sub>i</sub> = V<sub>gs</sub>(1 + g<sub>m</sub>R<sub>S</sub>)。' },
    { zh: '加旁路電容 C<sub>S</sub> 之後，哪個說法對？', en: 'After adding the bypass capacitor C<sub>S</sub>, which is correct?',
      o: [['A<sub>v</sub> 回到 −g<sub>m</sub>R<sub>D</sub>，直流仍有 R<sub>S</sub> 穩定 Q 點', 'A<sub>v</sub> returns to −g<sub>m</sub>R<sub>D</sub>; dc still has R<sub>S</sub> stabilizing the Q-point'], ['直流的 R<sub>S</sub> 也被短路', 'R<sub>S</sub> is also shorted in dc'], ['A<sub>v</sub> 變更小', 'A<sub>v</sub> becomes smaller'], ['R<sub>i</sub> 變成 R<sub>S</sub>', 'R<sub>i</sub> becomes R<sub>S</sub>']], a: 0, e: '12/23 In Summary：兩種都具穩定工作點效用；C<sub>S</sub> 直流開路、交流短路。' }
  ], pct => pct >= 90 ? '這一段穩了。PART 3 換 CD、CG 和多級放大器。' : '答錯的回去看 §04 的 R<sub>o</sub> 求法和 §08 的 R<sub>S</sub>／C<sub>S</sub> 比較。');
})();
