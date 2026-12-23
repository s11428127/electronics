/* ============================================================
   電子學 CH4 PART 1（投影片 4-1～4-23＋12/16 板書）—— 故事模式，18 幕
   謎題：Example 4.2 輸入 0.1 V 的小弦波，輸出會變多大？
   答案：A_v = −g_m(r_o ∥ R_D) = −4.26 → 0.426 V，而且反相。
   需要：story.js、ch3-kit.js（__K3）、ch3-figs4.js、ch4-figs.js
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
  /* 小弦波 */
  const wave = (x, y, w, a, key, cls) => { let d = ''; for (let i = 0; i <= 40; i++) { const u = i / 40; d += (i ? ' L' : 'M') + (x + u * w).toFixed(1) + ' ' + (y - a * Math.sin(u * 2 * Math.PI)).toFixed(1); } return g(key, '<path class="' + (cls || 'lna') + '" d="' + d + '" style="fill:none;stroke-width:2.6"/>'); };

  const S = [];
  S.push(sc('0.1 V 進去，出來多大？', 'THE PUZZLE',
    card(60, 110, 200, 150, 'a', T(160, 140, '輸入 v<sub>i</sub>', { cls: 't', fs: 15 }) + T(160, 240, '振幅 0.1 V', { cls: 'tm', fs: 13 })) + wave(100, 190, 120, 12, 'w1', 'ln') +
    card(380, 110, 200, 150, 'b', T(480, 140, '輸出 v<sub>o</sub>', { cls: 't', fs: 15 }) + T(480, 240, '振幅 ？', { cls: 'ta', fs: 15 })) + g('ar', '<path class="lna" d="M272 185 H366" style="stroke-width:2.4"/>') + T(320, 290, 'Example 4.2：V<sub>GSQ</sub> = 2.12 V、R<sub>D</sub> = 2.5 kΩ', { cls: 'tm', fs: 13, k: 'q' }),
    [{ sub: '一個 0.1 V 的小弦波加到 MOSFET 閘極……', on: 'a w1' }, { sub: '輸出會變多大？方向一樣嗎？', on: 'ar b' }, { sub: '數字用 Example 4.2，這一章就是要算這個。', on: 'q' }]));
  S.push(sc('先複習：Q 放在飽和區', 'RECAP',
    fit('ampLL', 96, 300, 'f'),
    [{ sub: 'CH3 最後：放大器的 Q 要放在飽和區中間。', on: 'f' }, { sub: 'v<sub>i</sub> 一擺，Q 就沿負載線上下走。走多遠？今天算。' }]));
  S.push(sc('生活比喻：水龍頭', 'ANALOGY',
    card(70, 104, 500, 196, 'r', line(140, '水龍頭先開到一半（直流 Q）', 'r1') + line(184, '手再輕輕轉一點點（小訊號 v<sub>gs</sub>）', 'r2') + line(228, '水量就跟著多一點、少一點（i<sub>d</sub>）', 'r3', 'ta') + line(272, '轉得很小 → 水量變化跟轉角成正比', 'r4', 'tm', 13)),
    [{ sub: '想像水龍頭。', on: 'r r1' }, { sub: '先開到一半，再輕輕轉一點。', on: 'r2' }, { sub: '水量跟著變。', on: 'r3' }, { sub: '轉得夠小，就是「線性」：這就是小訊號。', on: 'r4' }]));
  S.push(sc('電路：v<sub>i</sub> 疊在 V<sub>GSQ</sub> 上', 'FIG 4.1',
    fit('f41', 96, 300, 'f'),
    [{ sub: 'Fig 4.1：閘極是直流 V<sub>GSQ</sub> 加上小弦波 v<sub>i</sub>。', on: 'f' }, { sub: 'v<sub>GS</sub> = V<sub>GSQ</sub> + v<sub>gs</sub>：直流成分＋交流成分。' }]));
  S.push(sc('平方律展開：三塊', 'THREE TERMS',
    card(40, 106, 560, 196, 'r', line(140, 'i<sub>D</sub> = K<sub>n</sub>[(V<sub>GSQ</sub> − V<sub>TN</sub>) + v<sub>gs</sub>]<sup>2</sup>', 'r1', 't', 15) + line(190, 'K<sub>n</sub>(V<sub>GSQ</sub> − V<sub>TN</sub>)<sup>2</sup>　＋　2K<sub>n</sub>(V<sub>GSQ</sub> − V<sub>TN</sub>)v<sub>gs</sub>　＋　K<sub>n</sub>v<sub>gs</sub><sup>2</sup>', 'r2', 't', 13.5) + T(150, 222, 'DC：I<sub>DQ</sub>', { cls: 'tm', fs: 13, k: 'r3' }) + T(330, 222, 'AC：i<sub>d</sub>', { cls: 'ta', fs: 14, k: 'r4' }) + T(510, 222, '諧波', { cls: 'tm', fs: 13, k: 'r5' }) + line(270, 'v<sub>gs</sub> ≪ 2(V<sub>GSQ</sub> − V<sub>TN</sub>) → 諧波丟掉', 'r6', 'ta', 14)),
    [{ sub: '把 v<sub>GS</sub> 代進平方律。', on: 'r r1' }, { sub: '(a + b)<sup>2</sup> 展開成三項。', on: 'r2' }, { sub: '第一項是直流 I<sub>DQ</sub>。', on: 'r3' }, { sub: '第二項跟 v<sub>gs</sub> 成正比：交流 i<sub>d</sub>。', on: 'r4' }, { sub: '第三項是平方：會生出兩倍頻，叫諧波。', on: 'r5' }, { sub: '訊號夠小，諧波就小到可以丟掉。', on: 'r6' }]));
  S.push(sc('剩下：i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub>', 'TRANSCONDUCTANCE',
    fit('gmTan', 96, 300, 'f'),
    [{ sub: '剩下的交流電流跟 v<sub>gs</sub> 成正比，比例叫 g<sub>m</sub>（轉導）。', on: 'f' }, { sub: '它就是曲線在 Q 點的切線斜率：像 Δy = mΔx。' }]));
  S.push(sc('g<sub>m</sub> 跟 Q 有關', 'DEPENDS ON Q',
    fit('gm2', 96, 300, 'f'),
    [{ sub: '老師 12/16 畫的：Q 越高，切線越陡。', on: 'f' }, { sub: 'V<sub>GSQ2</sub> &gt; V<sub>GSQ1</sub> ⇒ g<sub>m2</sub> &gt; g<sub>m1</sub>。' }]));
  S.push(sc('g<sub>m</sub> 的兩個公式', 'TWO FORMULAS',
    card(70, 104, 500, 200, 'r', line(138, 'g<sub>m</sub> = 2K<sub>n</sub>(V<sub>GSQ</sub> − V<sub>TN</sub>)', 'r1', 'ta', 16) + line(178, '= √(2<sup>2</sup>K<sub>n</sub> · K<sub>n</sub>(V<sub>GSQ</sub> − V<sub>TN</sub>)<sup>2</sup>)', 'r2', 't', 14) + line(218, '= √(4K<sub>n</sub>I<sub>DQ</sub>)', 'r3', 't', 14) + line(262, '= 2√(K<sub>n</sub>I<sub>DQ</sub>)', 'r4', 'ta', 16)),
    [{ sub: '知道 V<sub>GSQ</sub> 用這個。', on: 'r r1' }, { sub: '老師的寫法：先平方再開根號，拆一個 K<sub>n</sub> 出來。', on: 'r2' }, { sub: '括號那坨就是 I<sub>DQ</sub>。', on: 'r3' }, { sub: '知道 I<sub>DQ</sub> 用這個。兩個一樣。', on: 'r4' }]));
  S.push(sc('先整理一下', 'RECAP',
    card(90, 106, 460, 196, 'r', T(320, 140, '電晶體＋小訊號', { cls: 'ta', fs: 16 }) + line(182, '直流：決定 Q（I<sub>DQ</sub>）', 'r1') + line(220, '交流：i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub>', 'r2') + line(258, 'g<sub>m</sub> 由 Q 決定', 'r3', 'tm', 14)),
    [{ sub: '停一下。', on: 'r r1' }, { sub: '交流只剩一條直線關係。', on: 'r2' }, { sub: '而那條線多陡，看 Q。', on: 'r3' }]));
  S.push(sc('輸出迴路自己拆開', 'AC + DC',
    card(40, 106, 560, 196, 'r', line(140, 'v<sub>O</sub> = V<sub>DD</sub> − (I<sub>DQ</sub> + i<sub>d</sub>)R<sub>D</sub>', 'r1', 't', 16) + line(196, '直：V<sub>O</sub> = V<sub>DD</sub> − I<sub>DQ</sub>R<sub>D</sub>', 'r2', 't', 15) + line(246, '交：v<sub>o</sub> = −i<sub>d</sub>R<sub>D</sub>', 'r3', 'ta', 17)),
    [{ sub: '板書：輸出迴路 KVL，電流用 I<sub>DQ</sub> + i<sub>d</sub>。', on: 'r r1' }, { sub: '直流配直流。', on: 'r2' }, { sub: '交流配交流：v<sub>o</sub> = −i<sub>d</sub>R<sub>D</sub>。', on: 'r3' }]));
  S.push(sc('AC 等效電路', 'FIG 4.4',
    fit('f44', 96, 300, 'f'),
    [{ sub: '只看交流：直流電源全部短路。', on: 'f' }, { sub: 'V<sub>DD</sub> 那一點變成「訊號接地」。v<sub>gs</sub> = v<sub>i</sub>。' }]));
  S.push(sc('⚠ 老師打叉的那一行', 'DON\u2019T',
    card(80, 106, 480, 196, 'r', line(146, 'i<sub>d</sub> = K<sub>n</sub>(v<sub>gs</sub> − V<sub>TN</sub>)<sup>2</sup>', 'r1', 'tm', 16) + g('x', '<path class="lna" d="M180 132 L460 160 M180 160 L460 132" style="stroke-width:3"/>') + line(206, '平方律只能用全部的量 i<sub>D</sub>、v<sub>GS</sub>', 'r2', 't', 14) + line(254, '交流一律 i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub>', 'r3', 'ta', 17)),
    [{ sub: '很多人會這樣寫……', on: 'r r1' }, { sub: '老師直接打叉。', on: 'x' }, { sub: '平方律是給「全部」的量用的。', on: 'r2' }, { sub: '交流就用 g<sub>m</sub>。', on: 'r3' }]));
  S.push(sc('電晶體換成模型', 'SMALL-SIGNAL MODEL',
    fit('f45', 100, 300, 'f'),
    [{ sub: '低頻時閘極電容 X<sub>C</sub> → ∞：閘極開路。', on: 'f' }, { sub: 'D–S 之間就是一個受控電流源 g<sub>m</sub>v<sub>gs</sub>。' }]));
  S.push(sc('飽和區的線其實有點斜', 'OUTPUT RESISTANCE',
    fit('early', 100, 300, 'f'),
    [{ sub: '通道長度調變：飽和區的線有一點斜率。', on: 'f' }, { sub: '斜率 = 1/r<sub>o</sub>，r<sub>o</sub> ≅ 1/(λI<sub>DQ</sub>)。往左延長交在 −V<sub>A</sub>。' }]));
  S.push(sc('完整小訊號等效電路', 'FIG 4.7',
    fit('f47', 100, 300, 'f'),
    [{ sub: '把模型放進 AC 等效電路：g<sub>m</sub>V<sub>gs</sub>、r<sub>o</sub>、R<sub>D</sub> 三個並聯。', on: 'f' }, { sub: 'V<sub>o</sub> = −g<sub>m</sub>V<sub>gs</sub>(r<sub>o</sub> ∥ R<sub>D</sub>)，V<sub>gs</sub> = V<sub>i</sub> → A<sub>v</sub> = −g<sub>m</sub>(r<sub>o</sub> ∥ R<sub>D</sub>)。' }]));
  S.push(sc('Example 4.2：一步一步', 'EXAMPLE 4.2',
    card(60, 102, 520, 204, 'r', line(132, 'DC：I<sub>DQ</sub> = 0.8(2.12 − 1)<sup>2</sup> ≅ 1.0 mA、V<sub>DSQ</sub> = 2.5 V', 'r1', 't', 13.5) + line(172, 'g<sub>m</sub> = 2(0.8)(1.12) = 1.79 mA/V', 'r2', 't', 14) + line(210, 'r<sub>o</sub> = 1/(0.02 × 1) = 50 kΩ', 'r3', 't', 14) + line(258, 'A<sub>v</sub> = −1.79 × (50 ∥ 2.5) = −4.26', 'r4', 'ta', 17)),
    [{ sub: '先 DC：I<sub>DQ</sub>、V<sub>DSQ</sub>，確認飽和。', on: 'r r1' }, { sub: '再求 g<sub>m</sub>……', on: 'r2' }, { sub: '……和 r<sub>o</sub>。', on: 'r3' }, { sub: '最後代公式：A<sub>v</sub> = −4.26。', on: 'r4' }]));
  S.push(sc('恍然大悟：0.426 V、反相', 'THE ANSWER',
    card(60, 110, 200, 150, 'a', T(160, 140, '輸入 v<sub>i</sub>', { cls: 't', fs: 15 }) + T(160, 240, '0.1 V', { cls: 'tm', fs: 13 })) + wave(100, 190, 120, 10, 'w1', 'ln') +
    card(380, 110, 200, 150, 'b', T(480, 140, '輸出 v<sub>o</sub>', { cls: 't', fs: 15 }) + T(480, 244, '0.426 V（反相）', { cls: 'ta', fs: 14 })) + wave(420, 190, 120, -40, 'w2') + g('ar', '<path class="lna" d="M272 185 H366" style="stroke-width:2.4"/>') + T(320, 290, '× (−4.26)', { cls: 'ta', fs: 16, k: 'q' }),
    [{ sub: '回到開頭的謎題。', on: 'a w1 ar' }, { sub: '輸出振幅 4.26 倍、上下顛倒（差 180°）。', on: 'b w2 q' }]));
  S.push(sc('三步驟帶走', 'IN SUMMARY',
    card(70, 100, 500, 170, 'r', line(134, '① DC：求 I<sub>DQ</sub>、V<sub>DSQ</sub>，確認飽和', 'r1', 't', 14) + line(176, '② 換模型：求 g<sub>m</sub>、r<sub>o</sub>', 'r2', 't', 14) + line(218, '③ AC：小訊號等效電路求響應', 'r3', 'ta', 14)),
    [{ sub: '講義 4-23 的三步驟。', on: 'r r1' }, { sub: '第二步換模型。', on: 'r2' }, { sub: '下一份講義：CS 加 R<sub>S</sub>、源極隨耦器。', on: 'r3' }]));

  window.__Story('#story', { id: 'ch4p1', title: 'CH4 PART 1', after: '#terms-pic', scenes: S });
})();
