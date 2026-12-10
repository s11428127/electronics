/* ============================================================
   電子學 CH3 PART 1（3-1～3-14，14 幕）＋ PART 2（3-15～3-23＋11/24 板書，12 幕）—— 故事模式，依頁面挑畫面
   謎題：講義說「G 極與通道是隔絕的」——沒有電流流進閘極，它怎麼控制電流？
   答案：靠電場（場效應）。閘極電壓把電子吸到表面，感應出一條通道。
   需要：story.js、ch3-kit.js（__K3）
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story || !window.__K3) return;
  const D = window.__Story.draw, K = window.__K3, { g, T, A, R, L, mos, cap, sym, bias, diodes } = K;
  const chip = D.chip;
  const sc = (t, en, svg, steps) => ({ t, en, svg, steps });
  /* 把具名圖縮放放進 y0～y1 */
  const fit = (name, y0, y1, key, xs) => {
    const H = K.H[name], s = Math.min(xs || 1, (y1 - y0) / H), dx = (640 - 640 * s) / 2;
    return g(key, '<g transform="translate(' + dx.toFixed(1) + ',' + y0 + ') scale(' + s.toFixed(3) + ')">' + K.F[name]() + '</g>');
  };
  const card = (x, y, w, h, key, inner) => g(key, '<rect class="card" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" filter="url(#st-sh)"/>' + inner);

  const S = [];
  /* 1 謎題 */
  S.push(sc('閘極沒碰到通道，怎麼管電流？', 'THE PUZZLE',
    g('m', mos(150, 170, 340, { B: false, lead: 30 })) +
    g('ox', R(244, 150, 152, 20, 'card', 'fill:none;stroke:var(--s-acc);stroke-width:3;stroke-dasharray:6 4')) +
    chip(470, 130, 'G 與通道是隔絕的', '講義 3-3 NOTE', 'c1', { fs: 13, acc: true }) +
    T(320, 290, '沒有電流流進閘極，它怎麼控制電流？', { cls: 'ta', fs: 18, k: 'q' }),
    [{ sub: '這是一顆 MOSFET：上面三隻腳 S、G、D。', on: 'm' },
     { sub: '講義特別寫：<b>G 極與通道是隔絕的</b>，中間隔著一層氧化層。', on: 'ox c1' },
     { sub: '閘極沒有電流流進去，卻能控制 S 到 D 的電流。<b>怎麼做到的？</b>', on: 'q' }]));
  /* 2 水龍頭 */
  const tap = (x, t, s, key) => card(x, 140, 160, 110, key, T(x + 80, 180, t, { cls: 'ta', fs: 17 }) + T(x + 80, 210, s, { cls: 'tm', fs: 13 }));
  S.push(sc('先用水龍頭想', 'WATER ANALOGY',
    tap(30, 'Source', '水的來源', 'a') + tap(240, 'Gate', '水龍頭', 'b') + tap(450, 'Drain', '排水管', 'c') +
    g('ar', A(192, 195, 236, 195, 'ln') + A(402, 195, 446, 195, 'ln')) +
    chip(320, 290, 'N 通道：水是電子　P 通道：水是電洞', '講義 3-10', 'd', { fs: 13 }),
    [{ sub: '講義 3-10 用水管比喻：<b>Source</b> 是水的來源。', on: 'a' },
     { sub: '<b>Gate</b> 是水龍頭：轉一轉，決定水流多大。', on: 'b ar' },
     { sub: '<b>Drain</b> 是排水管，水從這裡流走。', on: 'c' },
     { sub: '水裡流的是載子：N 通道是電子、P 通道是電洞。只有一種 → <b>單載子元件</b>。', on: 'd' }]));
  /* 3 名字就是結構 */
  const layer = (y, h, cls, st, t, key) => g(key, R(170, y, 300, h, cls, st) + T(490, y + h / 2 + 5, t, { cls: 'ta', fs: 15, a: 'start' }));
  S.push(sc('名字就是結構：M–O–S', 'METAL · OXIDE · SEMICONDUCTOR',
    layer(120, 28, 'ink', 'fill:var(--s-ink)', 'M：金屬（閘極）', 'm') + layer(148, 18, 'card', 'fill:var(--s-ink3);opacity:.35', 'O：氧化層 SiO<sub>2</sub>', 'o') +
    layer(166, 110, 'card', 'stroke:var(--s-ink);stroke-width:1.6', 'S：半導體', 's') + T(320, 300, '現在的「金屬」多半是高導電度的多晶矽', { cls: 'tm', fs: 13, k: 'n' }),
    [{ sub: '最上面：<b>金屬</b>，接閘極 G。', on: 'm' },
     { sub: '中間：一層薄薄的<b>氧化層</b>（SiO<sub>2</sub>）——就是它把閘極隔開。', on: 'o' },
     { sub: '最下面：<b>半導體</b>。三個字頭連起來就是 MOS。', on: 's' },
     { sub: '講義 3-11：現在的金屬多半換成多晶矽，但還是叫 M。', on: 'n' }]));
  /* 4 四隻腳 */
  S.push(sc('四隻腳：S、G、D、B', 'FOUR TERMINALS',
    fit('struct', 96, 300, 'f', 1) + chip(560, 300, 'B 大多接 S', '基板效應', 'c3', { fs: 12, acc: true }),
    [{ sub: 'p 型基板上做兩個 n<sup>+</sup> 區，中間上方是閘極。', on: 'f' },
     { sub: '左邊<b>源極 S</b> 提供載子，右邊<b>汲極 D</b> 把載子汲走。', on: '' },
     { sub: '底下是<b>基板極 B</b>。V<sub>SB</sub> 變大會讓 V<sub>th</sub> 上升（基板效應），所以 B 大多接 S。', on: 'c3' }]));
  /* 5 MOS 電容 */
  S.push(sc('先拿掉 S、D：它是一顆電容', 'TWO-TERMINAL MOS',
    g('cap', cap(170, 150, 300, { sub: 'p', st: '0', v: '閘極 G' })) +
    chip(320, 298, '平行板電容 C = εA/d', '講義 3-12', 'c', { fs: 13 }),
    [{ sub: '先只看閘極和基板：上面金屬、中間絕緣、下面半導體。', on: 'cap' },
     { sub: '這就是<b>平行板電容</b>：兩塊導體中間夾絕緣體。加電壓，兩邊就各吸一種電荷。', on: 'c' }]));
  /* 6～8 p 基板三種狀態 */
  const capSc = (st, t, en, subs) => sc(t, en, g('c', cap(150, 150, 340, { sub: 'p', st, name: { acc: '電洞累積層', dep: '空乏區（只剩負離子）', inv: '電子反轉層' }[st] })) + chip(560, 120, { acc: '吸過來', dep: '推走', inv: '反轉' }[st], { acc: '多數載子變多', dep: '只剩不動的離子', inv: 'p → n' }[st], 'k', { fs: 13, acc: st === 'inv' }), subs);
  S.push(capSc('acc', '閘極加負電壓：電洞被吸過來', 'ACCUMULATION', [{ sub: 'p 型基板，閘極加<b>負</b>電壓。', on: 'c' }, { sub: '負電荷把 p 型裡的<b>電洞</b>吸到表面 → <b>電洞累積層</b>（濃度比原本更高）。', on: 'k' }]));
  S.push(sc('閘極改正電壓：電洞被推走', 'DEPLETION',
    g('c', cap(150, 150, 340, { sub: 'p', st: 'dep', name: '空乏區（只剩負離子）' })) + chip(560, 120, '推走', '只剩不動的離子', 'k', { fs: 13 }),
    [{ sub: '閘極改加<b>正</b>電壓，電洞被推離表面。', on: 'c' },
     { sub: '留下一塊<b>空乏區</b>：只剩不會動的<b>負離子</b>，它就是電容下極板的負電荷。', on: 'k' }]));
  S.push(capSc('inv', '正電壓再加大：反轉！', 'INVERSION', [{ sub: '正電壓再加大，p 型裡少少的<b>電子</b>（少數載子）被吸到表面。', on: 'c' }, { sub: '表面那一層從 p 型<b>反轉</b>成 n 型 → <b>電子反轉層</b>。電子數量跟 v<sub>G</sub> 成正比。', on: 'k' }]));
  /* 9 n 基板 */
  S.push(sc('n 型基板：全部反過來', 'N-TYPE SUBSTRATE',
    fit('capN', 100, 272, 'f') + chip(320, 292, 'PMOS 要負閘極才有電洞反轉層', '講義 3-14、3-15', 'c', { fs: 13 }),
    [{ sub: 'n 型基板：正電壓吸電子（累積）、負電壓推走電子（空乏）、更負吸來電洞（反轉）。', on: 'f' },
     { sub: '所以 NMOS 要<b>正</b>閘極、PMOS 要<b>負</b>閘極。|v<sub>G</sub>| 要夠大才有反轉層。', on: 'c' }]));
  /* 10 加回 S、D：截止 */
  S.push(sc('加回 S、D：v<sub>GS</sub> = 0 時', 'CUT-OFF',
    g('m', mos(30, 170, 300, { B: false, lead: 28 })) + g('d', diodes(390, 210, 200, null)) + T(490, 250, '背對背兩顆二極體', { cls: 'ta', fs: 15, k: 't' }) + T(490, 274, '→ 電流 = 0', { cls: 't', fs: 14, k: 't2' }),
    [{ sub: '把兩個 n<sup>+</sup> 加回來。閘極沒加電壓，S、D 之間隔著 p 型。', on: 'm' },
     { sub: 'n–p–n：兩個 pn 接面方向相反，像<b>兩扇反方向的單向門</b>。', on: 'd t' },
     { sub: '不管電流想往哪走，都有一扇門關著 → <b>截止</b>，i<sub>D</sub> = 0。', on: 't2' }]));
  /* 11 有通道 */
  S.push(sc('v<sub>GS</sub> &gt; V<sub>TN</sub>：反轉層搭起橋', 'INVERSION CHANNEL',
    g('m', mos(150, 170, 340, { ch: 1, gq: '+', e: true, B: false, lead: 28 })) + chip(320, 296, '臨界電壓 V<sub>TN</sub>：剛好能感應出通道的最小閘極電壓', 'NMOS：V<sub>TN</sub> &gt; 0', 'c', { fs: 13, acc: true }),
    [{ sub: '閘極加正電壓，超過門檻時表面出現電子反轉層——跟 n<sup>+</sup> 同型，<b>把 S、D 接起來</b>。', on: 'm' },
     { sub: '這個門檻就是<b>臨界電壓 V<sub>TN</sub></b>。NMOS 的 V<sub>TN</sub> &gt; 0。', on: 'c' }]));
  /* 12 增強型 vs 空乏型 */
  S.push(sc('增強型、空乏型', 'ENHANCEMENT VS DEPLETION',
    card(40, 120, 260, 150, 'a', T(170, 155, '增強型（E）', { cls: 'ta', fs: 17 }) + T(170, 190, '一開始沒有通道', { cls: 't', fs: 14 }) + T(170, 218, '加電壓「感應」出來', { cls: 'tm', fs: 13 })) +
    card(340, 120, 260, 150, 'b', T(470, 155, '空乏型（D）', { cls: 't', fs: 17 }) + T(470, 190, '一開始就有通道', { cls: 't', fs: 14 }) + T(470, 218, '負電壓把它空乏掉', { cls: 'tm', fs: 13 })) +
    chip(320, 300, '剛剛那顆就是增強型 NMOS（E-NMOS）', '本章主角', 'c', { fs: 13 }),
    [{ sub: '剛剛的 MOSFET 一開始<b>沒有</b>通道，要加電壓才「增強」出來 → <b>增強型</b>。', on: 'a' },
     { sub: '另一種一開始<b>就有</b>通道，加負電壓可以把它變薄、關掉 → <b>空乏型</b>。', on: 'b' },
     { sub: '本章主角是增強型：E-NMOS、E-PMOS。', on: 'c' }]));
  /* 13 先整理一下 */
  S.push(sc('先整理一下', 'RECAP',
    card(90, 106, 460, 196, 'r', T(320, 140, '三句話', { cls: 'ta', fs: 16 }) +
      T(320, 180, '① 閘極＋氧化層＋基板＝一顆電容', { cls: 't', fs: 15, k: 'r1' }) +
      T(320, 218, '② 正電壓夠大（&gt; V<sub>TN</sub>）→ 電子反轉層＝通道', { cls: 't', fs: 15, k: 'r2' }) +
      T(320, 256, '③ 通道把 S、D 接起來，電流才流得過', { cls: 't', fs: 15, k: 'r3' })),
    [{ sub: '停一下，整理目前學到的。', on: 'r r1' }, { sub: '閘極用「電場」把電子吸上來，不用電流。', on: 'r2' }, { sub: '接下來看：誰決定通道多厚？誰決定電流多大？', on: 'r3' }]));
  /* 14 兩個電場 */
  S.push(sc('兩個電場，各管一件事', 'TWO FIELDS',
    fit('fields', 96, 310, 'f') + chip(110, 140, '垂直：管通道電阻', 'v<sub>GS</sub>', 'a', { fs: 12, acc: true }) + chip(540, 280, '水平：管電流', 'v<sub>DS</sub>', 'b', { fs: 12, acc: true }),
    [{ sub: '電流由兩個電場一起控制（講義 3-9）。', on: 'f' },
     { sub: '<b>垂直電場</b>（v<sub>GS</sub>）：通道高度 → 通道電阻 R。', on: 'a' },
     { sub: '<b>水平電場</b>（v<sub>DS</sub>）：推電子 S → D，電流 i<sub>D</sub> = v<sub>DS</sub>/R，方向 D → S。', on: 'b' }]));
  /* 15 板書五步驟 */
  S.push(sc('板書：給你名稱，五步畫下去', 'FIVE STEPS (BOARD 11/24)',
    fit('steps5', 104, 310, 'f'),
    [{ sub: '11/24 板書：考題給一個名稱，例如 <b>E-NMOS</b>（E 增強型、N 通道）。', on: 'f' },
     { sub: '① 畫元件 → ② 畫符號 → ③ 由元件推偏壓 → ④ 畫偏壓電路 → ⑤ 畫 i<sub>D</sub>–v<sub>DS</sub>。' }]));
  /* 16 ② 符號 */
  S.push(sc('② 畫符號：S、B 接一起', 'SYMBOL',
    g('s', sym(240, 200, 'en', { id: false })) + chip(440, 140, '斷開三段', '增強型：一開始沒通道', 'a', { fs: 13 }) + chip(440, 210, '箭頭指向通道', 'N 通道', 'b', { fs: 13, acc: true }) + chip(440, 280, 'S、B 接一起', '板書 (2)', 'c', { fs: 13 }),
    [{ sub: '閘極是一塊隔開的板子（跟通道隔絕）。', on: 's' },
     { sub: '通道畫成<b>斷開的三段</b>：增強型，一開始沒有通道。', on: 'a' },
     { sub: '中間箭頭<b>指向通道</b>＝N 通道；它接到 S，代表 S、B 接一起。', on: 'b c' }]));
  /* 17 ③ 推偏壓 */
  S.push(sc('③ 由元件推偏壓', 'BIAS FROM THE DEVICE',
    fit('biasDev', 92, 312, 'f') + chip(80, 180, '垂直：建通道', 'v<sub>GS</sub> &gt; V<sub>TN</sub> &gt; 0', 'a', { fs: 12, acc: true }) + chip(560, 180, '水平：產生電流', 'v<sub>DS</sub> &gt; 0', 'b', { fs: 12, acc: true }),
    [{ sub: '看著元件推偏壓：', on: 'f' },
     { sub: '要有通道 → G 比 S（＝B）高過 V<sub>TN</sub>：<b>v<sub>GS</sub> &gt; V<sub>TN</sub> &gt; 0</b>。', on: 'a' },
     { sub: '電子要 S → D，電流就 D → S → D 接高電位：<b>v<sub>DS</sub> &gt; 0</b>。', on: 'b' }]));
  /* 18 恍然大悟 */
  S.push(sc('恍然大悟：靠的是電場', 'THE ANSWER',
    fit('biasN', 92, 250, 'f') + T(320, 268, '閘極不用電流，用電壓產生的電場把電子吸成通道', { cls: 'ta', fs: 15, k: 'a' }),
    [{ sub: '④ 偏壓電路：G、D 各接一顆電池的正端，S 接地。PMOS 全部反過來。', on: 'f' },
     { sub: '謎題解開：閘極<b>用電場</b>感應出通道。下一份：v<sub>DS</sub> 加大會怎樣？', on: 'a' }]));

  /* ── 12/10 拆頁：原講義 PART 1（3-1～3-14）→ ch3-part1.html；PART 2 只放新加的 3-15～3-23 ── */
  const P1 = /ch3-part1/.test(location.pathname);
  const line = (y, t, k, cls) => T(320, y, t, { cls: cls || 't', fs: 15, k });
  if (P1) {
    const nsub = sc('n 型基板：全部反過來', 'N-TYPE SUBSTRATE',
      fit('capN', 100, 272, 'f') + chip(320, 292, '要電洞反轉層，閘極要夠負', '講義 3-14（Fig 3.4）', 'c', { fs: 13 }),
      [{ sub: 'n 型基板：正電壓吸電子（累積）、負電壓推走電子（空乏）、更負吸來電洞（反轉）。', on: 'f' },
       { sub: '跟 p 型剛好相反：要反轉出<b>電洞層</b>，閘極要<b>夠負</b>。', on: 'c' }]);
    const recap = sc('先整理一下', 'RECAP',
      card(90, 106, 460, 196, 'r', T(320, 140, '三句話', { cls: 'ta', fs: 16 }) +
        line(180, '① 閘極＋氧化層＋基板＝一顆電容', 'r1') + line(218, '② 正電壓夠大 → 電子反轉層＝通道', 'r2') + line(256, '③ 通道把 S、D 接起來，電流才流得過', 'r3')),
      [{ sub: '停一下，整理目前學到的。', on: 'r r1' }, { sub: '閘極用「電場」把電子吸上來，不用電流。', on: 'r2' }, { sub: '接下來看：誰決定通道多厚？誰決定電流多大？', on: 'r3' }]);
    const ans = sc('恍然大悟：靠的是電場', 'THE ANSWER',
      fit('inv', 92, 262, 'f') + T(320, 282, '閘極不用電流，用電壓產生的電場把電子吸成通道', { cls: 'ta', fs: 15, k: 'a' }),
      [{ sub: '謎題解開：閘極<b>用電場</b>感應出通道（場效應），所以 G 跟通道隔絕也管得到電流。', on: 'f a' },
       { sub: '下一份 PART 2：把 S、D 加回來，<b>什麼條件</b>才有電流？' }]);
    const P1S = [S[0], S[1], S[2], S[3], S[4], S[5], S[6], S[7], nsub, S[9], S[11], recap, S[13], ans];
    window.__Story('#story', { id: 'ch3p1', title: 'CH3 PART 1', after: '#terms-pic', scenes: P1S });
    return;
  }
  const r0 = sc('先複習 PART 1', 'RECAP OF PART 1',
    card(90, 100, 460, 176, 'r', T(320, 132, 'PART 1 學到的', { cls: 'ta', fs: 16 }) +
      line(170, '① 閘極＋氧化層＋基板＝MOS 電容', 'r1') + line(206, '② 閘極電壓夠大 → 表面反轉＝通道', 'r2') + line(242, '③ 垂直電場管通道、水平電場管電流', 'r3')) +
    T(320, 300, '把 S、D 加回來：什麼條件才有電流？', { cls: 'ta', fs: 17, k: 'q' }),
    [{ sub: '先複習 PART 1（講義 3-1～3-14）。', on: 'r r1' }, { sub: 'p 型基板，正電壓夠大 → 電子<b>反轉層</b>。', on: 'r2' }, { sub: '兩個電場各管一件事。', on: 'r3' },
     { sub: 'PART 2 新的問題：S、D 加回來，<b>什麼條件下才有電流？</b>', on: 'q' }]);
  const e15 = sc('增強型：|v<sub>G</sub>| 要夠大', 'ENHANCEMENT MODE (3-15)',
    g('a', cap(60, 140, 210, { sub: 'p', st: 'inv', name: '電子反轉層' })) + g('b', cap(370, 140, 210, { sub: 'n', st: 'inv', name: '電洞反轉層' })) +
    chip(165, 288, 'NMOS：正閘極 v<sub>G</sub> &gt; 0', 'p 型基板', 'c1', { fs: 12, acc: true }) + chip(475, 288, 'PMOS：負閘極 v<sub>G</sub> &lt; 0', 'n 型基板', 'c2', { fs: 12 }),
    [{ sub: '講義 3-15：要有<b>夠大的 |v<sub>G</sub>|</b> 才產生反轉層——這就是「增強型」。', on: '' },
     { sub: 'NMOS：p 型基板要反轉出<b>電子</b>層 → 閘極要<b>正</b>。', on: 'a c1' },
     { sub: 'PMOS：n 型基板要反轉出<b>電洞</b>層 → 閘極要<b>負</b>。', on: 'b c2' }]);
  const e16 = sc('NMOS 長這樣', 'NMOS STRUCTURE (3-16)',
    fit('struct', 92, 272, 'f', 1) + chip(150, 298, 'L &lt; 1 μm、W ≈ 10 μm', 't<sub>ox</sub> ≤ 400 Å', 'c1', { fs: 12, acc: true }) + chip(490, 298, '閘極多半是多晶矽', '外圍：場氧化層', 'c2', { fs: 12 }),
    [{ sub: 'MOS 電容旁邊加兩個 n 型區：<b>源極 S</b>、<b>汲極 D</b>。電流就是反轉層電荷在流 → 反轉層又叫<b>通道</b>。', on: 'f' },
     { sub: '通道長度 L 不到 1 μm——「幾奈米製程」講的就是 L。', on: 'c1' },
     { sub: '閘極可以是金屬，通常是高摻雜<b>多晶矽</b>；外圍那層厚氧化層叫<b>場氧化層</b>。', on: 'c2' }]);
  const r1 = sc('先整理一下', 'RECAP',
    card(90, 106, 460, 196, 'r', T(320, 140, '三種情況', { cls: 'ta', fs: 16 }) +
      line(180, '① v<sub>GS</sub> &lt; V<sub>TN</sub>：沒有通道 → 截止', 'r1') + line(218, '② v<sub>GS</sub> &gt; V<sub>TN</sub>：有通道', 'r2') + line(256, '③ 再加 v<sub>DS</sub> &gt; 0 → 電流 D → S', 'r3')),
    [{ sub: '停一下，整理。', on: 'r r1' }, { sub: '垂直電場夠大才有通道。', on: 'r2' }, { sub: '水平電場推電子 S → D，電流才流得動。這就是導通的兩個條件。', on: 'r3' }]);
  const twoR = sc('導通以後分兩區', 'TWO REGIONS (3-20, 3-21)',
    fit('ivN', 90, 290, 'f', 1) + chip(150, 300, '非飽和：二次曲線', 'v<sub>DS</sub> &lt; v<sub>DS(sat)</sub>', 'a', { fs: 12 }) + chip(490, 300, '飽和：跟 v<sub>DS</sub> 無關', 'v<sub>DS</sub> ≥ v<sub>DS(sat)</sub>', 'b', { fs: 12, acc: true }),
    [{ sub: '固定 v<sub>GS</sub>（&gt; V<sub>TN</sub>），慢慢加 v<sub>DS</sub>，看 i<sub>D</sub>。', on: 'f' },
     { sub: 'v<sub>DS</sub> 還小：<b>非飽和區</b>，i<sub>D</sub> 跟 v<sub>DS</sub> 是二次曲線。', on: 'a' },
     { sub: 'v<sub>DS</sub> ≥ v<sub>DS(sat)</sub>：<b>飽和區</b>，i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>，跟 v<sub>DS</sub> 無關。', on: 'b' },
     { sub: '為什麼長這樣？講義說「以下會介紹」→ PART 3。' }]);
  const pm = sc('PMOS：全部反過來', 'E-PMOS (3-22, 3-23)',
    card(70, 100, 500, 196, 'r', T(320, 130, '增強型 PMOS', { cls: 'ta', fs: 16 }) +
      line(166, '垂直：v<sub>GS</sub> &lt; V<sub>TP</sub> &lt; 0', 'r1') + line(198, '水平：v<sub>DS</sub> &lt; 0（電洞 S → D，電流 S → D）', 'r2') +
      line(236, '非飽和：i<sub>D</sub> = K<sub>p</sub>[2(v<sub>SG</sub> + V<sub>TP</sub>)v<sub>SD</sub> − v<sub>SD</sub><sup>2</sup>]', 'r3') + line(270, '飽和：i<sub>D</sub> = K<sub>p</sub>(v<sub>SG</sub> + V<sub>TP</sub>)<sup>2</sup>', 'r4')),
    [{ sub: 'PMOS 的閘極要<b>夠負</b>才吸出電洞通道。', on: 'r r1' }, { sub: '電洞從 S 流到 D，所以 S 要比 D 高：v<sub>DS</sub> &lt; 0。', on: 'r2' },
     { sub: '公式跟 NMOS 長一樣，換成 v<sub>SG</sub>、v<sub>SD</sub>。', on: 'r3 r4' }]);
  const end = sc('恍然大悟：兩個條件都要', 'THE ANSWER',
    fit('biasN', 92, 250, 'f') + T(320, 268, 'v<sub>GS</sub> &gt; V<sub>TN</sub>（有通道）＋ v<sub>DS</sub> &gt; 0（有電流）', { cls: 'ta', fs: 15, k: 'a' }),
    [{ sub: '④ 偏壓電路：G、D 各接一顆電池的正端，S 接地。PMOS 全部反過來。', on: 'f' },
     { sub: '謎題解開：<b>兩個條件</b>都要。下一份 PART 3。', on: 'a' }]);
  const P2S = [r0, e15, e16, S[9], S[10], S[16], r1, twoR, pm, S[14], S[15], end];
  window.__Story('#story', { id: 'ch3p2', title: 'CH3 PART 2', after: '#terms-pic', scenes: P2S });
})();
