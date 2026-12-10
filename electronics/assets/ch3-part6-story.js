/* ============================================================
   電子學 CH3 PART 6、7（投影片 3-97～3-113）—— 故事模式，16 幕
   謎題：3-98 的電路 S 下面多了一顆 R_S。為什麼要多它？多了它 V_GS 還等於 V_G 嗎？
   答案：R_S 回授讓電流不會熱跑脫；代價是 V_GS = V_G − I_D·R_S，要解二次式。
   需要：story.js、ch3-kit.js（__K3）、ch3-figs3.js
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story || !window.__K3) return;
  const D = window.__Story.draw, K = window.__K3, { g, T, A } = K;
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
  /* 1 謎題 */
  S.push(sc('S 下面多了一顆電阻', 'THE PUZZLE',
    fit('rsEx', 96, 296, 'f') + chip(110, 140, '多了 R<sub>S</sub> = 2 kΩ', '講義 3-98', 'c', { fs: 13, acc: true }) + T(320, 300, 'V<sub>GS</sub> 還等於 V<sub>G</sub> = 3.6 V 嗎？', { cls: 'ta', fs: 17, k: 'q' }),
    [{ sub: '這是講義 3-98 的電路：跟 PART 5 的 Example 3.3 很像。', on: 'f' },
     { sub: '差別在 S 下面多了一顆 <b>R<sub>S</sub></b>。', on: 'c' },
     { sub: '為什麼要多這一顆？多了它，V<sub>GS</sub> 還等於 V<sub>G</sub> 嗎？', on: 'q' }]));
  /* 2 複習 PART 5 */
  S.push(sc('先複習 PART 5', 'RECAP',
    card(90, 106, 460, 190, 'r', T(320, 140, '沒有 R<sub>S</sub> 時的直流分析', { cls: 'ta', fs: 16 }) +
      line(182, '① 分壓：V<sub>G</sub> = V<sub>GS</sub>', 'r1') + line(220, '② 假設飽和：I<sub>D</sub> = K<sub>n</sub>(V<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>', 'r2') + line(258, '③ V<sub>DS</sub> = V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub>，再檢查', 'r3')),
    [{ sub: 'PART 5 的共源極電路，S 直接接地。', on: 'r r1' }, { sub: '所以分壓得到的 V<sub>G</sub> 就是 V<sub>GS</sub>，直接代飽和公式。', on: 'r2' }, { sub: '最後輸出迴路求 V<sub>DS</sub>、檢查是不是飽和。', on: 'r3' }]));
  /* 3 比喻：溫控 */
  S.push(sc('先想一台電暖器', 'ANALOGY',
    card(40, 110, 270, 170, 'a', T(175, 146, '沒有溫控', { cls: 't', fs: 17 }) + T(175, 186, '越熱 → 越用力加熱', { cls: 't', fs: 14 }) + T(175, 216, '→ 更熱 → 停不下來', { cls: 'tm', fs: 13 })) +
    card(330, 110, 270, 170, 'b', T(465, 146, '有溫控', { cls: 'ta', fs: 17 }) + T(465, 186, '太熱 → 自己關小', { cls: 't', fs: 14 }) + T(465, 216, '→ 溫度被拉回來', { cls: 'tm', fs: 13 })),
    [{ sub: '想像一台電暖器，如果熱了反而更用力加熱……', on: 'a' }, { sub: '就會越來越熱、停不下來。有溫控的就不會：太熱自己關小。', on: 'b' }]));
  /* 4 熱跑脫 */
  S.push(sc('沒有 R<sub>S</sub>：越熱電流越大', 'THERMAL RUNAWAY',
    fit('trNo', 92, 296, 'f', 0.8) + chip(120, 130, 'T↑ → V<sub>TN</sub>↓', 'n<sub>i</sub> 增加', 'a', { fs: 13 }) + chip(120, 200, 'V<sub>TN</sub>↓ → I<sub>D</sub>↑', 'I<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>', 'b', { fs: 12 }) + chip(520, 250, '最後熱跑脫', 'thermal runaway', 'c', { fs: 13, acc: true }),
    [{ sub: 'MOSFET 也有一樣的問題。S 直接接地的電路：', on: 'f' },
     { sub: '溫度升高，本質載子濃度 n<sub>i</sub> 增加，臨界電壓 <b>V<sub>TN</sub> 下降</b>。', on: 'a' },
     { sub: 'V<sub>TN</sub> 小了，括號 (v<sub>GS</sub> − V<sub>TN</sub>) 變大 → <b>電流變大</b>。', on: 'b' },
     { sub: '電流大又更熱……一直循環，這叫<b>熱跑脫</b>。', on: 'c' }]));
  /* 5 R_S 回授 */
  S.push(sc('有 R<sub>S</sub>：自己拉回來', 'R<sub>S</sub> FEEDBACK',
    fit('trRs', 92, 296, 'f', 0.8) + chip(110, 130, 'I<sub>D</sub>↑ → V<sub>S</sub>↑', 'V<sub>S</sub> = I<sub>D</sub>R<sub>S</sub>', 'a', { fs: 13 }) + chip(110, 200, 'V<sub>GS</sub>↓ → I<sub>D</sub>↓', 'V<sub>GS</sub> = V<sub>G</sub> − V<sub>S</sub>', 'b', { fs: 13 }) + chip(520, 250, '不會熱跑脫', '像溫控', 'c', { fs: 13, acc: true }),
    [{ sub: 'S 下面加一顆 R<sub>S</sub>。', on: 'f' },
     { sub: '電流一變大，R<sub>S</sub> 上的電壓 V<sub>S</sub> 就跟著變大。', on: 'a' },
     { sub: 'V<sub>G</sub> 固定，V<sub>GS</sub> = V<sub>G</sub> − V<sub>S</sub> 就變小 → 電流被拉回來。', on: 'b' },
     { sub: '這就是電暖器的溫控：<b>自動調整 I<sub>D</sub></b>，不會熱跑脫。', on: 'c' }]));
  /* 6 先整理一下 */
  S.push(sc('先整理一下', 'RECAP',
    fit('runaway', 100, 296, 'f'),
    [{ sub: '左邊：沒有 R<sub>S</sub>，T↑ → V<sub>TN</sub>↓ → I<sub>D</sub>↑，繞圈圈停不下來。', on: 'f' },
     { sub: '右邊：有 R<sub>S</sub>，電流一大 V<sub>GS</sub> 就被壓小，自己拉回來。' }]));
  /* 7 代價：V_GS 不再等於 V_G */
  S.push(sc('代價：V<sub>GS</sub> ≠ V<sub>G</sub>', 'THE PRICE',
    card(80, 110, 480, 180, 'r', T(320, 144, '有 R<sub>S</sub> 之後', { cls: 'ta', fs: 16 }) +
      line(184, 'V<sub>GS</sub> = V<sub>G</sub> − I<sub>D</sub>R<sub>S</sub>', 'r1', 'ta', 17) + line(224, 'I<sub>D</sub> 又要靠 V<sub>GS</sub> 才算得出來', 'r2') + line(262, '→ 兩個未知數綁在一起：解二次式', 'r3')),
    [{ sub: '回到謎題：V<sub>GS</sub> 不再等於 V<sub>G</sub>。', on: 'r r1' }, { sub: '可是 I<sub>D</sub> 又要先知道 V<sub>GS</sub>。', on: 'r2' }, { sub: '兩個綁在一起 → 列成一條式子，解<b>二次方程式</b>。', on: 'r3' }]));
  /* 8 3-98 算一次 */
  S.push(sc('3-98 算一次', 'SOLVE IT',
    card(70, 100, 500, 200, 'r', line(132, 'V<sub>G</sub> = (18/50)(10) = 3.6 V', 'r1') +
      line(170, '(3.6 − V<sub>GS</sub>)/2 = 0.5(V<sub>GS</sub> − 0.8)<sup>2</sup>', 'r2') +
      line(208, 'V<sub>GS</sub> = 2.046 V（−1.45 V 不合）', 'r3', 'ta') +
      line(246, 'I<sub>D</sub> = 0.777 mA、V<sub>DS</sub> = 5.34 V', 'r4') + line(282, '5.34 &gt; 1.25 ✓ 飽和', 'r5', 'ta')),
    [{ sub: '① 分壓：V<sub>G</sub> = 3.6 V（I<sub>G</sub> = 0）。', on: 'r r1' },
     { sub: '② 假設飽和：從電阻看的 I<sub>D</sub> ＝ 從電晶體看的 I<sub>D</sub>。', on: 'r2' },
     { sub: '③ 二次式兩個根，取大於 V<sub>TN</sub> 的 2.046 V；−1.45 V 會截止，不合。', on: 'r3' },
     { sub: '④ I<sub>D</sub> = (3.6 − 2.046)/2；V<sub>DS</sub> 要扣 R<sub>D</sub> 和 R<sub>S</sub> 兩顆。', on: 'r4' },
     { sub: '⑤ 檢查：V<sub>DS</sub> 大於 V<sub>DS(sat)</sub>，假設成立。', on: 'r5' }]));
  /* 9 設計題反過來 */
  S.push(sc('反過來：設計電阻', 'DESIGN EXAMPLE 3.5',
    fit('d35', 92, 296, 'f', 0.82) + chip(110, 250, '① I<sub>D</sub> → V<sub>GS</sub>', '2.614 V', 'a', { fs: 12, acc: true }) + chip(330, 280, '② V<sub>S</sub> → R<sub>S</sub>', '4.77 kΩ', 'b', { fs: 12, acc: true }) + chip(540, 280, '③ V<sub>D</sub> → R<sub>D</sub>', '7.23 kΩ', 'c', { fs: 12, acc: true }),
    [{ sub: 'Design Example 3.5（自行研讀）：給 I<sub>DQ</sub> = 0.5 mA、V<sub>DSQ</sub> = 4 V，要你挑電阻。', on: 'f' },
     { sub: '① 透過 I<sub>D</sub> 求 V<sub>GS</sub>：反解飽和公式。', on: 'a' },
     { sub: '② 閘極是 0 V，所以 V<sub>S</sub> = −V<sub>GS</sub>，再求 R<sub>S</sub>。', on: 'b' },
     { sub: '③ V<sub>D</sub> = V<sub>S</sub> + V<sub>DS</sub>，再求 R<sub>D</sub>。', on: 'c' }]));
  /* 10 比喻：兩條規則 */
  S.push(sc('兩條規則，交叉口就是答案', 'TWO RULES',
    card(40, 110, 270, 170, 'a', T(175, 146, '元件的規則', { cls: 't', fs: 17 }) + T(175, 186, '特性曲線', { cls: 't', fs: 14 }) + T(175, 216, 'V<sub>GS</sub> 決定哪一條', { cls: 'tm', fs: 13 })) +
    card(330, 110, 270, 170, 'b', T(465, 146, '電路的規則', { cls: 'ta', fs: 17 }) + T(465, 186, '負載線（一條直線）', { cls: 't', fs: 14 }) + T(465, 216, 'V<sub>DS</sub> = V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub>', { cls: 'tm', fs: 13 })),
    [{ sub: '換一個看法：MOSFET 自己有規則——特性曲線。', on: 'a' }, { sub: '外面電路也有規則——輸出迴路 KVL，畫出來是一條直線，叫<b>負載線</b>。兩條都要守 → 交叉口就是 Q 點。', on: 'b' }]));
  /* 11 負載線 */
  S.push(sc('畫負載線找 Q', 'LOAD LINE',
    fit('ll', 92, 300, 'f'),
    [{ sub: '用 Example 3.3：V<sub>DD</sub> = 5 V、R<sub>D</sub> = 20 kΩ。', on: 'f' },
     { sub: 'I<sub>D</sub> = 0 → V<sub>DS</sub> = 5 V；V<sub>DS</sub> = 0 → I<sub>D</sub> = 0.25 mA。兩點連成負載線。' },
     { sub: '跟 V<sub>GS</sub> = 2 V 那條曲線交在 <b>Q（3 V, 0.1 mA）</b>——跟算的一樣。' }]));
  /* 12 V_GS 動 Q 就動 */
  S.push(sc('V<sub>GS</sub> 變大，Q 往左上', 'Q MOVES',
    fit('llMove', 92, 300, 'f'),
    [{ sub: 'V<sub>GS</sub> 變大 → 換到上面那條曲線 → I<sub>D</sub> 變大。', on: 'f' },
     { sub: 'I<sub>D</sub> 大，R<sub>D</sub> 分走更多電壓 → V<sub>DS</sub> 變小 → <b>Q 往左上</b>；反過來往右下。' },
     { sub: '一直加大：截止 → 飽和 → 經過轉態點 → 非飽和。' }]));
  /* 13 先整理一下 */
  S.push(sc('先整理一下', 'RECAP',
    card(90, 106, 460, 196, 'r', T(320, 140, '負載線三件事', { cls: 'ta', fs: 16 }) +
      line(180, '① 負載線：V<sub>DS</sub> = V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub>', 'r1') + line(218, '② Q = 負載線 ∩ 那條 V<sub>GS</sub> 曲線', 'r2') + line(256, '③ 碰到虛線（飽和邊界）＝轉態點', 'r3')),
    [{ sub: '停一下，整理。', on: 'r r1' }, { sub: 'Q 點永遠在負載線上滑。', on: 'r2' }, { sub: '過了轉態點就進非飽和區，放大器不能去。', on: 'r3' }]));
  /* 14 V_DSt vs V_DS(sat) */
  S.push(sc('兩個很像的電壓', 'V<sub>DSt</sub> VS V<sub>DS(sat)</sub>',
    fit('llT', 92, 300, 'f'),
    [{ sub: '藍點：某一條曲線<b>自己</b>的轉折 → V<sub>DS(sat)</sub>，每條都不同。', on: 'f' },
     { sub: '黑點：<b>負載線</b>碰到飽和邊界 → V<sub>DSt</sub>。負載線上的飽和區只有 V<sub>DSt</sub> 到 V<sub>DD</sub> 這段。' }]));
  /* 15 Design 4.4 */
  S.push(sc('Q 放正中間', 'DESIGN EXAMPLE 4.4',
    fit('d44ll', 92, 300, 'f'),
    [{ sub: 'Design Example 4.4：I<sub>DQ</sub> = 2 mA，Q 要在飽和區正中間。', on: 'f' },
     { sub: '相似三角形：轉態點電流是 Q 的兩倍 → I<sub>Dt</sub> = 4 mA → V<sub>GSt</sub> = 3 V → V<sub>DSt</sub> = 2 V。' },
     { sub: '中間：V<sub>DSQ</sub> = (2 + 12)/2 = 7 V → R<sub>D</sub> = (12 − 7)/2 = 2.5 kΩ。' },
     { sub: '輸入端：V<sub>GSQ</sub> = 2.41 V，湊成 R<sub>1</sub>‖R<sub>2</sub> → R<sub>1</sub> = 498 kΩ、R<sub>2</sub> = 125 kΩ。' }]));
  /* 16 恍然大悟＋考試範圍 */
  S.push(sc('恍然大悟：R<sub>S</sub> 是溫控', 'THE ANSWER',
    card(90, 100, 460, 160, 'r', line(136, 'R<sub>S</sub> 讓電流穩定、不會熱跑脫', 'r1', 'ta', 16) + line(176, '代價：V<sub>GS</sub> = V<sub>G</sub> − I<sub>D</sub>R<sub>S</sub>，要解二次式', 'r2') + line(216, '⛳ 第 3 次考試範圍應該到這裡（3-113）', 'r3', 'tm', 14)),
    [{ sub: '謎題解開：R<sub>S</sub> 就是溫控。', on: 'r r1' }, { sub: '所以 V<sub>GS</sub> 不等於 V<sub>G</sub>。', on: 'r2' }, { sub: '範圍應該到這裡。', on: 'r3' }]));

  window.__Story('#story', { id: 'ch3p6', title: 'CH3 PART 6、7', after: '#terms-pic', scenes: S });
})();
