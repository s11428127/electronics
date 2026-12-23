/* ============================================================
   電子學 CH3 PART 9（投影片 3-137～3-161）—— 故事模式，17 幕
   謎題：同一顆 MOSFET，怎麼一下子當開關、一下子當邏輯閘、一下子又當放大器？
   答案：看 Q 放在哪一區：截止／非飽和兩端切換＝開關、邏輯閘；飽和區中間＝放大器。
   需要：story.js、ch3-kit.js（__K3）、ch3-figs3.js、ch3-figs4.js
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story || !window.__K3) return;
  const D = window.__Story.draw, K = window.__K3, { g, T } = K;
  const chip = D.chip;
  const sc = (t, en, svg, steps) => ({ t, en, svg, steps });
  const fit = (name, y0, y1, key, xs) => {
    if (!K.F[name]) return '';
    const H = K.H[name], s = Math.min(xs || 1, (y1 - y0) / H), dx = (640 - 640 * s) / 2;
    return g(key, '<g transform="translate(' + dx.toFixed(1) + ',' + y0 + ') scale(' + s.toFixed(3) + ')">' + K.F[name]() + '</g>');
  };
  const card = (x, y, w, h, key, inner) => g(key, '<rect class="card" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" filter="url(#st-sh)"/>' + inner);
  const line = (y, t, k, cls, fs) => T(320, y, t, { cls: cls || 't', fs: fs || 15, k });

  const S = [];
  S.push(sc('一顆電晶體，三種工作', 'THE PUZZLE',
    card(40, 110, 180, 160, 'a', T(130, 150, '開關', { cls: 'ta', fs: 18 }) + T(130, 190, 'ON / OFF', { cls: 't', fs: 14 })) +
    card(230, 110, 180, 160, 'b', T(320, 150, '邏輯閘', { cls: 'ta', fs: 18 }) + T(320, 190, 'NOR', { cls: 't', fs: 14 })) +
    card(420, 110, 180, 160, 'c', T(510, 150, '放大器', { cls: 'ta', fs: 18 }) + T(510, 190, '小訊號 → 大訊號', { cls: 't', fs: 14 })) + T(320, 296, '同一顆 MOSFET，怎麼做到的？', { cls: 'ta', fs: 16, k: 'q' }),
    [{ sub: '講義 3-137：MOSFET 可以當開關……', on: 'a' }, { sub: '……做數位邏輯閘……', on: 'b' }, { sub: '……還能放大小訊號。', on: 'c' }, { sub: '同一顆電晶體，到底差在哪？', on: 'q' }]));
  S.push(sc('先複習：VTC', 'RECAP',
    fit('vtcR', 96, 300, 'f'),
    [{ sub: 'PART 8 最後一張圖：輸入大、輸出小。', on: 'f' }, { sub: '左邊截止、中間飽和、右邊非飽和。答案就藏在這三段裡。' }]));
  S.push(sc('先想一個電燈開關', 'ANALOGY',
    fit('invSw', 100, 300, 'f'),
    [{ sub: '左邊：機械開關 S。按下去接通、放開斷掉。', on: 'f' }, { sub: '右邊：把 S 換成 MOSFET，用 v<sub>I</sub> 來「按」。電晶體開關又快又可靠。' }]));
  S.push(sc('v<sub>I</sub> 低：開關 OFF', 'CUTOFF',
    fit('invOff', 96, 300, 'f'),
    [{ sub: 'v<sub>I</sub> = 0，比 V<sub>TN</sub> 小 → 截止。', on: 'f' }, { sub: '沒電流，R<sub>D</sub> 沒壓降 → v<sub>O</sub> = V<sub>DD</sub>。電晶體不耗電。' }]));
  S.push(sc('v<sub>I</sub> 高：開關 ON', 'NONSATURATION',
    fit('invOn', 96, 300, 'f'),
    [{ sub: 'v<sub>I</sub> = V<sub>DD</sub>，閘極電壓大 → 電流大。', on: 'f' }, { sub: 'R<sub>D</sub> 吃掉大部分電壓，v<sub>DS</sub> 很小 → 只能在非飽和區。v<sub>O</sub> 趨近 0。' }]));
  S.push(sc('Ex 3.12：0.2 V 要多大的 K<sub>n</sub>？', 'EX 3.12',
    card(80, 106, 480, 196, 'r', line(142, '非飽和：0.2 = 5 − K<sub>n</sub>(0.5)[2(4)(0.2) − 0.2<sup>2</sup>]', 'r1', 't', 15) + line(190, 'K<sub>n</sub> = 6.154 mA/V<sup>2</sup>', 'r2', 'ta', 17) + line(236, 'I<sub>D</sub> = 9.60 mA', 'r3', 't', 15) + line(274, 'P = I<sub>D</sub>V<sub>DS</sub> = 9.60 × 0.2 = 1.92 mW', 'r4', 'ta', 15)),
    [{ sub: '輸出要壓到 0.2 V：代非飽和電流和 v<sub>O</sub> = V<sub>DD</sub> − i<sub>D</sub>R<sub>D</sub>。', on: 'r r1' }, { sub: '解出 K<sub>n</sub> = 6.154 mA/V<sup>2</sup>。', on: 'r2' }, { sub: '電流 9.60 mA，可是電晶體只有 0.2 V 兩端……', on: 'r3' }, { sub: '功率才 1.92 mW。開關 ON 時也很省。', on: 'r4' }]));
  S.push(sc('先整理一下', 'RECAP',
    card(90, 106, 460, 196, 'r', T(320, 140, '開關 = 兩端切換', { cls: 'ta', fs: 16 }) +
      line(180, 'OFF：截止，v<sub>O</sub> = V<sub>DD</sub>', 'r1') + line(218, 'ON：非飽和，v<sub>O</sub> ≈ 0', 'r2') + line(256, '飽和區只是中間「經過」', 'r3', 'tm', 14)),
    [{ sub: '停一下，整理。', on: 'r r1' }, { sub: '開關只用兩端。', on: 'r2' }, { sub: '中間的飽和區，開關只是路過。', on: 'r3' }]));
  S.push(sc('兩個開關並聯', 'NOR GATE',
    fit('nor', 96, 300, 'f'),
    [{ sub: '兩個反相器並聯，共用一顆 R<sub>D</sub>。', on: 'f' }, { sub: '任何一顆 ON，輸出就被拉低。' }]));
  S.push(sc('00 → High', 'BOTH LOW',
    fit('nor00', 96, 300, 'f'),
    [{ sub: '兩個輸入都 0：兩顆都截止，V<sub>O</sub> = V<sub>DD</sub>。', on: 'f' }]));
  S.push(sc('10、01 → Low', 'ONE HIGH',
    fit('nor10', 96, 300, 'f'),
    [{ sub: '一個輸入 5 V：那顆非飽和。', on: 'f' }, { sub: 'Example 3.13：V<sub>O</sub> = 0.29 V、I<sub>R</sub> = 0.236 mA。另一個是 High 也一樣。' }]));
  S.push(sc('11 → 更低', 'BOTH HIGH',
    fit('nor11', 96, 300, 'f'),
    [{ sub: '兩個都 5 V：兩顆分擔電流。', on: 'f' }, { sub: 'V<sub>O</sub> = 0.147 V，各 0.121 mA。只有 00 是 High → NOR 閘。' }]));
  S.push(sc('CMOS：NMOS 配 PMOS', 'CMOS',
    fit('cmos', 96, 300, 'f'),
    [{ sub: '把 R<sub>D</sub> 換成一顆 PMOS：輸入 1 → 輸出 0、輸入 0 → 輸出 1。', on: 'f' }, { sub: 'NMOS、PMOS 成對出現，實際邏輯閘大多這樣做。' }]));
  S.push(sc('放大器：Q 放在中間', 'AMPLIFIER',
    fit('amp347', 96, 300, 'f'),
    [{ sub: '放大器：R<sub>1</sub>、R<sub>2</sub>、R<sub>D</sub> 把 Q 放在飽和區。', on: 'f' }, { sub: '小訊號 v<sub>i</sub> 經耦合電容 C<sub>C</sub> 加進來：擋直流、讓交流過。' }]));
  S.push(sc('v<sub>i</sub> 一擺，Q 沿負載線走', 'Q MOVES',
    fit('ampLL', 96, 300, 'f'),
    [{ sub: 'V<sub>GS</sub> 在 V<sub>GSQ</sub> 上下擺，Q 就沿負載線上下走。', on: 'f' }, { sub: 'I<sub>D</sub> 變大時 V<sub>DS</sub> 變小：輸出反相、而且變大了。' }]));
  S.push(sc('一級不夠？接兩級', 'MULTISTAGE',
    fit('stage2', 110, 290, 'f'),
    [{ sub: '增益跟頻寬是反比，一級顧不了全部。', on: 'f' }, { sub: '接兩級：總增益＝相乘，還能調輸入、輸出阻抗。' }]));
  S.push(sc('Design 3.17：從後面往前', 'DESIGN EXAMPLE 3.17',
    fit('casc', 92, 304, 'f'),
    [{ sub: 'CS + CD 串接，±5 V 電源。', on: 'f' }, { sub: '從 M<sub>2</sub> 開始：R<sub>S2</sub> = 8 kΩ → V<sub>GS2</sub> = 2.78 V → V<sub>G2</sub> = V<sub>D1</sub> = 1.78 V → R<sub>D1</sub> = 16.1 kΩ。' }, { sub: '再回 M<sub>1</sub>：R<sub>S1</sub> = 3.9 kΩ、V<sub>GS1</sub> = 1.83 V → 湊並聯 R<sub>1</sub> = 383 kΩ、R<sub>2</sub> = 135 kΩ。' }]));
  S.push(sc('恍然大悟：看 Q 放哪一區', 'THE ANSWER',
    card(90, 100, 460, 168, 'r', line(136, '截止 ⇄ 非飽和：開關、邏輯閘', 'r1', 'ta', 16) + line(178, '飽和區中間：放大器', 'r2', 'ta', 16) + line(220, '下一章：放大多少倍？→ g<sub>m</sub>、r<sub>o</sub>', 'r3', 'tm', 14)),
    [{ sub: '謎題解開：同一顆電晶體，差在 Q 放哪一區。', on: 'r r1' }, { sub: '放大器要待在飽和區。', on: 'r2' }, { sub: '放大幾倍？CH4 用小訊號模型算。', on: 'r3' }]));

  window.__Story('#story', { id: 'ch3p9', title: 'CH3 PART 9', after: '#terms-pic', scenes: S });
})();
