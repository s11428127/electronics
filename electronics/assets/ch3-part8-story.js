/* ============================================================
   電子學 CH3 PART 8（投影片 3-110～3-136、12/15 板書）—— 故事模式，17 幕
   謎題：曲線上已經點好 Q（2 V、3 V、0.1 mA），電阻要多大？反過來，電阻都給了，Q 在哪？
   答案：Q → 電阻（湊並聯）；電阻 → 負載線 → V_GSQ 挑曲線 → Q。兩個方向答案一樣：30k、20k、20k。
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
  /* 1 謎題 */
  S.push(sc('Q 點畫好了，電阻呢？', 'THE PUZZLE',
    fit('c111', 98, 300, 'f') + chip(510, 120, 'V<sub>DD</sub> = 5 V', 'R<sub>1</sub>∥R<sub>2</sub> = 12 kΩ', 'c', { fs: 13, acc: true }),
    [{ sub: '老師 12/15 的題目：曲線上已經點好一個 Q。', on: 'f' },
     { sub: '只告訴你 V<sub>DD</sub> = 5 V、R<sub>1</sub>∥R<sub>2</sub> = 12 kΩ。', on: 'c' },
     { sub: 'R<sub>1</sub>、R<sub>2</sub>、R<sub>D</sub> 要多大，Q 才會剛好站在這裡？' }]));
  /* 2 複習 */
  S.push(sc('先複習：分析題', 'RECAP',
    card(90, 106, 460, 190, 'r', T(320, 140, '以前（Ex 3.3）：給電阻 → 求 Q', { cls: 'ta', fs: 16 }) +
      line(182, '① 分壓求 V<sub>GS</sub>', 'r1') + line(220, '② 飽和公式求 I<sub>D</sub>', 'r2') + line(258, '③ 輸出迴路求 V<sub>DS</sub>', 'r3')),
    [{ sub: '以前做的都是「分析題」：電阻給你，求 Q。', on: 'r r1' }, { sub: '一路往下算就好。', on: 'r2 r3' }]));
  /* 3 比喻 */
  S.push(sc('設計題＝倒過來', 'ANALOGY',
    card(40, 110, 270, 170, 'a', T(175, 146, '分析題', { cls: 't', fs: 17 }) + T(175, 186, '有櫃子 → 看能放哪', { cls: 't', fs: 14 }) + T(175, 216, '電阻 → Q', { cls: 'tm', fs: 14 })) +
    card(330, 110, 270, 170, 'b', T(465, 146, '設計題', { cls: 'ta', fs: 17 }) + T(465, 186, '先決定擺哪 → 再買櫃子', { cls: 't', fs: 14 }) + T(465, 216, 'Q → 電阻', { cls: 'tm', fs: 14 })),
    [{ sub: '像搬家：分析題是「有櫃子，看東西放哪」。', on: 'a' }, { sub: '設計題倒過來：先決定東西擺哪，再去買多大的櫃子。', on: 'b' }]));
  /* 4 流程 */
  S.push(sc('設計流程', 'DESIGN FLOW',
    fit('flow', 96, 304, 'f'),
    [{ sub: '講義 3-110 的流程：先設定目標 Q。', on: 'f' }, { sub: '兩種走法：(1) 從曲線上的 Q 算電阻；(2) 給電路畫負載線驗證 Q。' }, { sub: '選 Q 要看：飽和區？擺幅夠？功率合理？' }]));
  /* 5 讀圖 */
  S.push(sc('第一步：讀圖', 'READ THE Q-POINT',
    fit('c111', 96, 296, 'f') + chip(520, 260, 'V<sub>GSQ</sub> = 2 V', 'I<sub>DQ</sub> = 0.1 mA、V<sub>DSQ</sub> = 3 V', 'c', { fs: 12, acc: true }),
    [{ sub: '老師第一步一定是讀圖。', on: 'f' }, { sub: 'Q 在 2 V 那條曲線上：V<sub>GSQ</sub> = 2 V、I<sub>DQ</sub> = 0.1 mA、V<sub>DSQ</sub> = 3 V。', on: 'c' }]));
  /* 6 兩條式子 */
  S.push(sc('兩個未知數要兩條式子', 'TWO EQUATIONS',
    card(80, 108, 480, 190, 'r', line(146, 'V<sub>G</sub> = V<sub>GSQ</sub> = 2 V（I<sub>G</sub> = 0、S 接地）', 'r0', 'tm', 14) +
      line(192, '① 5 × R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>) = 2', 'r1', 'ta', 17) + line(244, '② R<sub>1</sub>R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>) = 12K', 'r2', 'ta', 17)),
    [{ sub: '輸入迴路：沒有閘極電流，分壓就是 V<sub>GS</sub>。', on: 'r r0' }, { sub: '分壓給 ①，可是 R<sub>1</sub>、R<sub>2</sub> 兩個未知數……', on: 'r1' }, { sub: '所以題目多給 ②：並聯 12 kΩ。', on: 'r2' }]));
  /* 7 湊並聯 */
  S.push(sc('板書的關鍵：湊並聯', 'THE TRICK',
    card(70, 108, 500, 190, 'r', line(148, '5 × [R<sub>2</sub>R<sub>1</sub>/(R<sub>1</sub> + R<sub>2</sub>)] × 1/R<sub>1</sub> = 2', 'r1', 't', 16) +
      line(198, '5 × 12K × 1/R<sub>1</sub> = 2', 'r2', 'ta', 17) + line(248, '⇒ R<sub>1</sub> = 30K、R<sub>2</sub> = 20K', 'r3', 'ta', 18)),
    [{ sub: '① 上下同乘 R<sub>1</sub>，中括號就長出 ② 那一坨。', on: 'r r1' }, { sub: '整坨換成 12K，只剩 R<sub>1</sub>。', on: 'r2' }, { sub: 'R<sub>1</sub> = 30K，回 ② 得 R<sub>2</sub> = 20K。', on: 'r3' }]));
  /* 8 R_D */
  S.push(sc('輸出迴路求 R<sub>D</sub>', 'OUTPUT LOOP',
    fit('cs113', 96, 300, 'f', 0.9) + chip(120, 130, 'V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub> − V<sub>DS</sub> = 0', '5 − 0.1 mA × R<sub>D</sub> − 3 = 0', 'c', { fs: 12, acc: true }),
    [{ sub: 'R<sub>D</sub> 在輸出迴路。', on: 'f' }, { sub: '5 − 0.1 mA × R<sub>D</sub> − 3 = 0 → R<sub>D</sub> = 20K。電路設計完成。', on: 'c' }]));
  /* 9 先整理一下 */
  S.push(sc('先整理一下', 'RECAP',
    card(90, 106, 460, 196, 'r', T(320, 140, 'Q → 電阻（方法 1）', { cls: 'ta', fs: 16 }) +
      line(180, '① 讀圖：V<sub>GSQ</sub>、V<sub>DSQ</sub>、I<sub>DQ</sub>', 'r1') + line(218, '② 輸入迴路：分壓＋並聯 → R<sub>1</sub>、R<sub>2</sub>', 'r2') + line(256, '③ 輸出迴路 → R<sub>D</sub>', 'r3')),
    [{ sub: '停一下，整理。', on: 'r r1' }, { sub: '輸入迴路管 R<sub>1</sub>、R<sub>2</sub>。', on: 'r2' }, { sub: '輸出迴路管 R<sub>D</sub>。', on: 'r3' }]));
  /* 10 反過來 */
  S.push(sc('反過來：電阻給你，Q 在哪？', 'THE OTHER WAY',
    fit('cs113', 96, 300, 'f', 0.9),
    [{ sub: '方法 2：把剛剛的 30K、20K、20K 當成題目。', on: 'f' }, { sub: '這次不直接算，用「畫圖」找 Q。' }]));
  /* 11 截距 */
  S.push(sc('畫負載線：找兩個截距', 'INTERCEPTS',
    fit('llInt', 96, 300, 'f'),
    [{ sub: '輸出迴路：5 − I<sub>D</sub>(20K) − V<sub>DS</sub> = 0，畫在圖上是一條直線。', on: 'f' }, { sub: '代 (0, I<sub>D(INT)</sub>)：I<sub>D(INT)</sub> = V<sub>DD</sub>/R<sub>D</sub> = 0.25 mA。' }, { sub: '代 (V<sub>DS(INT)</sub>, 0)：V<sub>DS(INT)</sub> = V<sub>DD</sub> = 5 V。兩點連起來。' }]));
  /* 12 候選點 */
  S.push(sc('很多候選點', 'CANDIDATES',
    fit('llCand', 96, 300, 'f'),
    [{ sub: '這條線跟每一條曲線都交一點。', on: 'f' }, { sub: '都是「候選點」：截距只由外在電路 V<sub>DD</sub>、R<sub>D</sub> 決定，還不知道 Q 是哪個。' }]));
  /* 13 V_GSQ 挑 */
  S.push(sc('V<sub>GSQ</sub> 挑出那一條', 'PICK THE CURVE',
    fit('llQ', 96, 300, 'f') + chip(520, 120, 'V<sub>GSQ</sub> = 5 × 20/50 = 2 V', '由電路', 'c', { fs: 12, acc: true }),
    [{ sub: '輸入分壓：V<sub>GSQ</sub> = 5 × 20K/(30K + 20K) = 2 V。', on: 'f c' }, { sub: '挑 2 V 那一條 → 交點 Q = (3 V, 0.1 mA)。跟剛剛設計的一樣！' }]));
  /* 14 Q1 Q2 Q3 */
  S.push(sc('Q 放哪最好？', 'Q<sub>1</sub>、Q<sub>2</sub>、Q<sub>3</sub>',
    fit('q123', 92, 304, 'f'),
    [{ sub: '甲班板書：同一條負載線上放三個 Q。', on: 'f' }, { sub: 'Q<sub>1</sub> 貼轉態點，往左一擺就非飽和；Q<sub>3</sub> 貼 V<sub>DD</sub>，往右一擺就截止。' }, { sub: 'Q<sub>2</sub> 在中間：上下都能擺最大。這就是畫圖的好處：看得到能振多大。' }]));
  /* 15 參考：定電流源、增強型負載 */
  S.push(sc('（參考）兩種 IC 裡的偏壓', 'REFERENCE',
    card(40, 110, 270, 180, 'a', T(175, 146, '定電流源偏壓', { cls: 'ta', fs: 16 }) + T(175, 184, '源極接 I<sub>Q</sub>', { cls: 't', fs: 14 }) + T(175, 214, '電流被鎖住', { cls: 't', fs: 14 }) + T(175, 244, 'k′<sub>n</sub> 飄也不怕', { cls: 'tm', fs: 13 })) +
    card(330, 110, 270, 180, 'b', T(465, 146, '增強型負載', { cls: 'ta', fs: 16 }) + T(465, 184, 'D 接 G', { cls: 't', fs: 14 }) + T(465, 214, '永遠飽和', { cls: 't', fs: 14 }) + T(465, 244, '當電阻用、省面積', { cls: 'tm', fs: 13 })),
    [{ sub: '後面兩段老師標「參考」。左邊：源極接電流源，I<sub>D</sub> 鎖成 I<sub>Q</sub>。', on: 'a' }, { sub: '右邊：汲極接閘極的 NMOS，永遠飽和，當非線性電阻。', on: 'b' }]));
  /* 16 VTC */
  S.push(sc('反相器：輸入大、輸出小', 'VTC',
    fit('vtcR', 96, 300, 'f'),
    [{ sub: '把輸入當橫軸、輸出當縱軸：這叫電壓轉移特性。', on: 'f' }, { sub: '左邊截止（輸出高）、中間飽和（斜坡）、右邊非飽和（輸出低）。' }, { sub: '只有中間斜坡能放大：下一頁 PART 9 從這裡接反相器與放大器。' }]));
  /* 17 恍然大悟 */
  S.push(sc('恍然大悟：兩條路同一個答案', 'THE ANSWER',
    card(90, 100, 460, 168, 'r', line(136, 'Q → 電阻：R<sub>1</sub> = 30K、R<sub>2</sub> = 20K、R<sub>D</sub> = 20K', 'r1', 'ta', 15) + line(178, '電阻 → 負載線 → V<sub>GSQ</sub> 挑曲線 → Q', 'r2', 't', 15) + line(220, 'Q 放中間，擺幅最大', 'r3', 'tm', 14)),
    [{ sub: '謎題解開：湊並聯就能從 Q 算出電阻。', on: 'r r1' }, { sub: '反過來畫負載線，又回到同一個 Q。', on: 'r2' }, { sub: '下面是老師板書的完整寫法。', on: 'r3' }]));

  window.__Story('#story', { id: 'ch3p8', title: 'CH3 PART 8', after: '#terms-pic', scenes: S });
})();
