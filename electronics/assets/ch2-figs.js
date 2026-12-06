/* ============================================================
   CH2 電路圖（使用者 11/5：段考範圍都要有電路圖，尤其 CH2）
   - window.__C2F[key]()：回傳 SVG 字串（用 shared/schem.js 畫，線條吃 currentColor）
   - 自動做兩件事：
     1. 每個 CH2 小節在導言後面插一張電路圖（.schem-box）
     2. 把電路圖掛到 CH2 的題目（練習 exbook、填充 hw.js、衝刺頁、HW3）上（題目沒有圖的才掛）
   載入：schem.js 之後、DOMContentLoaded 之前（放在 exbook.js 後面即可）
   接法都照老師板書：二極體尖端＝陰極；電池長線＝正極
   ============================================================ */
(function () {
  'use strict';
  const S = window.__SCH; if (!S) return;
  const L = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
  const T = (x, y, s, a) => S.t(x, y, s, a || 'middle');
  /* 垂直電池：plusTop = 正極在上（長線在上） */
  function bat(x, y1, y2, label, plusTop, side) {
    const cy = (y1 + y2) / 2, a = plusTop ? cy - 4 : cy + 4, b = plusTop ? cy + 4 : cy - 4;
    return L(x, y1, x, Math.min(a, b)) + L(x, Math.max(a, b), x, y2) +
      L(x - 12, a, x + 12, a) + '<line x1="' + (x - 6) + '" y1="' + b + '" x2="' + (x + 6) + '" y2="' + b + '" stroke-width="3"/>' +
      T(x + 16, plusTop ? a - 2 : a + 12, '+', 'start') + (label ? T(side === 'l' ? x - 16 : x + 26, cy + 4, label, side === 'l' ? 'end' : 'start') : '');
  }
  /* 水平電池：plusLeft = 正極在左 */
  function batH(x1, x2, y, label, plusLeft) {
    const cx = (x1 + x2) / 2, a = plusLeft ? cx - 4 : cx + 4, b = plusLeft ? cx + 4 : cx - 4;
    return L(x1, y, Math.min(a, b), y) + L(Math.max(a, b), y, x2, y) +
      L(a, y - 12, a, y + 12) + '<line x1="' + b + '" y1="' + (y - 6) + '" x2="' + b + '" y2="' + (y + 6) + '" stroke-width="3"/>' +
      T(a + (plusLeft ? -8 : 8), y - 14, '+') + (label ? T(cx, y + 26, label) : '');
  }
  const out = (x, yt, yb) => S.term(x, yt) + S.term(x, yb) + T(x + 6, (yt + yb) / 2 + 4, 'v_O', 'start') + T(x, yt - 8, '+') + T(x, yb + 16, '−');
  const coilV = (x, y1, y2, dir) => { let d = 'M' + x + ' ' + y1; const n = Math.round((y2 - y1) / 10); for (let i = 0; i < n; i++) d += ' a5 5 0 0 ' + (dir > 0 ? 1 : 0) + ' 0 10'; return '<path d="' + d + '" fill="none"/>'; };

  const F = {
    /* 半波整流（Fig 2.2）：v_S → D → R */
    hwr: () => S.svg(280, 150, [S.vac(30, 20, 130, 'v_S'), S.w('30,20', '70,20'), S.d(70, 20, 150, 20, 'D'), S.w('150,20', '210,20'), S.r(210, 20, 210, 130, 'R'), S.w('210,130', '30,130'), S.w('210,20', '250,20'), S.w('210,130', '250,130'), out(250, 20, 130)]),
    /* 變壓器＋半波 */
    hwrT: () => S.svg(330, 150, [S.vac(30, 20, 130, 'v_I'), S.w('30,20', '60,20'), S.w('30,130', '60,130'), coilV(60, 25, 125, -1), L(60, 20, 60, 25), L(60, 125, 60, 130), L(77, 20, 77, 130), L(83, 20, 83, 130), coilV(100, 25, 125, 1), L(100, 20, 100, 25), L(100, 125, 100, 130), T(56, 14, 'N_1', 'end'), T(104, 14, 'N_2', 'start'), T(112, 80, 'v_S', 'start'),
      S.w('100,20', '140,20'), S.d(140, 20, 210, 20, 'D'), S.w('210,20', '260,20'), S.r(260, 20, 260, 130, 'R'), S.w('260,130', '100,130'), S.w('260,20', '295,20'), S.w('260,130', '295,130'), out(295, 20, 130)]),
    /* 電池充電器：v_S → D → R → V_B */
    chg: () => S.svg(300, 150, [S.vac(30, 20, 130, 'v_S'), S.w('30,20', '60,20'), S.d(60, 20, 130, 20, 'D'), S.r(130, 20, 210, 20, 'R'), S.w('210,20', '250,20'), bat(250, 20, 130, 'V_B', true), S.w('250,130', '30,130'),
      '<polyline points="160,40 190,40" fill="none"/><polyline points="184,36 190,40 184,44" fill="none"/>', T(175, 56, 'i_D')]),
    /* 中間抽頭全波整流 */
    ct: () => S.svg(320, 160, [S.vac(30, 25, 125, 'v_I'), S.w('30,25', '50,25'), S.w('30,125', '50,125'), coilV(50, 30, 120, -1), L(50, 25, 50, 30), L(50, 120, 50, 125), L(67, 20, 67, 130), L(73, 20, 73, 130),
      coilV(90, 25, 65, 1), coilV(90, 85, 125, 1), L(90, 20, 90, 25), L(90, 65, 90, 85), L(90, 125, 90, 130), T(98, 50, 'v_S', 'start'), T(98, 110, 'v_S', 'start'),
      S.w('90,20', '120,20'), S.d(120, 20, 190, 20, 'D_1'), S.w('190,20', '270,20'),
      S.w('90,130', '120,130'), S.d(120, 130, 190, 130, 'D_2', { side: 'b' }), S.w('190,130', '220,130', '220,20'), S.dot(220, 20),
      S.w('90,75', '270,75'), S.dot(90, 75), T(150, 70, '中間抽頭'), S.r(270, 20, 270, 75, 'R'), S.w('270,20', '300,20'), S.w('270,75', '300,75'), out(300, 20, 75)]),
    /* 橋式全波整流：v_S 接左右角，R 接上下角 */
    bridge: () => S.svg(330, 190, [S.vac(30, 70, 160, 'v_S'), S.w('30,70', '100,70'), S.w('30,160', '230,160', '230,70', '200,70'),
      S.d(100, 70, 150, 20), S.d(150, 120, 200, 70), S.d(200, 70, 150, 20), S.d(150, 120, 100, 70),
      T(112, 38, 'D_1', 'end'), T(188, 108, 'D_2', 'start'), T(188, 38, 'D_3', 'start'), T(112, 108, 'D_4', 'end'),
      S.dot(100, 70), S.dot(200, 70), S.dot(150, 20), S.dot(150, 120),
      S.w('150,20', '280,20'), S.r(280, 20, 280, 140, 'R'), S.w('150,120', '150,140', '280,140'), S.w('280,20', '310,20'), S.w('280,140', '310,140'), out(310, 20, 140)]),
    /* 並聯（基本）截波：D 尖端朝下，電池 + 在上 */
    shunt: () => clip(t => S.d(150, 20, 150, 75, 'D', { side: 'l' }) + bat(150, 75, 140, 'V_B', true)),
    ref1: () => clip(t => S.d(150, 75, 150, 20, 'D', { side: 'l' }) + bat(150, 75, 140, 'V_B', true)),
    ref2: () => clip(t => S.d(150, 20, 150, 75, 'D', { side: 'l' }) + bat(150, 75, 140, 'V_B', false)),
    /* 串聯截波：V_B（+ 在左）→ D（尖端朝左）→ 輸出接 R 到地 */
    series: () => S.svg(300, 150, [S.vac(30, 20, 130, 'v_i'), S.w('30,20', '50,20'), batH(50, 110, 20, 'V_B', true), S.d(180, 20, 110, 20, 'D'), S.w('180,20', '230,20'), S.r(230, 20, 230, 130, 'R'), S.w('230,130', '30,130'), S.w('230,20', '265,20'), S.w('230,130', '265,130'), out(265, 20, 130)]),
    /* 雙向截波 */
    bidir: () => S.svg(320, 160, [S.vac(30, 20, 140, 'v_i'), S.r(30, 20, 120, 20, 'R'), S.w('120,20', '250,20'), S.dot(150, 20), S.dot(220, 20),
      S.d(150, 20, 150, 75, 'D_1', { side: 'l' }), bat(150, 75, 140, 'V_B1', true, 'l'), S.d(220, 75, 220, 20, 'D_2'), bat(220, 75, 140, 'V_B2', false),
      S.w('30,140', '285,140'), S.w('250,20', '285,20'), out(285, 20, 140)]),
    /* 雙向截波變形：D1 支路多串一個 R2（Example 2.7） */
    bidirR2: () => S.svg(330, 200, [S.vac(30, 20, 180, 'v_i'), S.r(30, 20, 120, 20, 'R_1'), S.w('120,20', '260,20'), S.dot(150, 20), S.dot(230, 20),
      S.r(150, 20, 150, 70, 'R_2', { side: 'l' }), S.d(150, 70, 150, 120, 'D_1', { side: 'l' }), bat(150, 120, 180, 'V_B1', true, 'l'), S.d(230, 100, 230, 20, 'D_2'), bat(230, 100, 180, 'V_B2', false),
      S.w('30,180', '295,180'), S.w('260,20', '295,20'), out(295, 20, 180)]),
    /* 箝位器：C 串聯，輸出並 D＋V_B */
    clamp: () => S.svg(300, 162, [S.vac(30, 20, 140, 'v_i'), S.w('30,20', '50,20'), S.c(50, 20, 130, 20, 'C（v_C）'), S.w('130,20', '250,20'), S.dot(170, 20), S.d(170, 20, 170, 75, 'D', { side: 'l' }), bat(170, 75, 140, 'V_B', true), S.w('30,140', '250,140'), out(250, 20, 140)]),
    /* ── CH2 PART 4（12/5）── */
    /* 整流濾波（Fig 2.8(a)、Fig 2.11）：v_S → D → C ∥ R */
    filt: () => S.svg(320, 160, [S.vac(30, 25, 135, 'v_S'), S.w('30,25', '60,25'), S.d(60, 25, 140, 25, 'D'), S.w('140,25', '270,25'), S.dot(170, 25), S.dot(240, 25),
      S.c(170, 25, 170, 135, 'C'), S.r(240, 25, 240, 135, 'R'), S.w('30,135', '270,135'), S.dot(170, 135), S.dot(240, 135), out(270, 25, 135),
      '<polyline points="85,45 115,45" fill="none"/><polyline points="109,41 115,45 109,49" fill="none"/>', T(100, 61, 'i_D'),
      '<polyline points="152,50 152,80" fill="none"/><polyline points="148,74 152,80 156,74" fill="none"/>', T(146, 70, 'i_C', 'end'),
      '<polyline points="222,50 222,80" fill="none"/><polyline points="218,74 222,80 226,74" fill="none"/>', T(216, 70, 'i_R', 'end')]),
    /* Example 2.9（Fig 2.35）：v_I → D1 → v′；v′ 經 R2 到 −5 V；v_O 經 R1 到 +5 V；D2 由 v_O 指向 v′ */
    ex29: () => S.svg(330, 200, [S.term(30, 90), T(30, 78, 'v_I'), S.d(34, 90, 114, 90, 'D_1'), S.w('114,90', '170,90'), S.dot(140, 90), T(140, 80, 'v′'),
      S.r(140, 90, 140, 165, 'R_2 = 10 kΩ'), S.term(140, 168), T(140, 186, 'V− = −5 V'), S.d(250, 90, 170, 90, 'D_2'), S.w('250,90', '296,90'), S.dot(250, 90),
      S.r(250, 22, 250, 90, 'R_1 = 5 kΩ'), S.term(250, 19), T(250, 10, 'V+ = +5 V'), S.term(299, 90), T(306, 94, 'v_O', 'start')]),
    /* Example 2.11（Fig 2.40） */
    ex211: () => S.svg(340, 230, [S.term(90, 16), T(90, 9, '+5 V'), S.r(90, 19, 90, 80, 'R_1 = 5 kΩ'), S.dot(90, 80), T(80, 84, 'V_A', 'end'),
      S.d(90, 80, 90, 140, 'D_1', { side: 'l' }), S.r(90, 140, 90, 205, 'R_2 = 5 kΩ'), S.term(90, 208), T(90, 225, '−10 V'),
      S.w('90,80', '170,80'), S.d(170, 80, 170, 150, 'D_2', { side: 'l' }), S.w('170,150', '260,150'), S.dot(260, 150), T(270, 146, 'V_B', 'start'),
      S.w('260,30', '300,30'), S.gnd(300, 30), S.d(260, 30, 260, 150, 'D_3'), S.r(260, 150, 260, 205, 'R_3 = 5 kΩ'), S.term(260, 208), T(260, 225, '−5 V')]),
    /* 二極體 OR 閘（Fig 2.41） */
    orG: () => S.svg(300, 170, [S.term(26, 30), T(20, 34, 'V_1', 'end'), S.d(30, 30, 120, 30, 'D_1'), S.term(26, 110), T(20, 114, 'V_2', 'end'), S.d(30, 110, 120, 110, 'D_2'),
      S.w('120,30', '150,30', '150,110', '120,110'), S.w('150,70', '255,70'), S.dot(150, 70), S.dot(200, 70), S.r(200, 70, 200, 140, 'R = 10 kΩ'), S.gnd(200, 140), S.term(258, 70), T(266, 74, 'V_O', 'start')]),
    /* 二極體 AND 閘（Table 2.2） */
    andG: () => S.svg(300, 170, [S.term(26, 40), T(20, 44, 'V_1', 'end'), S.d(120, 40, 30, 40, 'D_1'), S.term(26, 130), T(20, 134, 'V_2', 'end'), S.d(120, 130, 30, 130, 'D_2'),
      S.w('120,40', '150,40', '150,130', '120,130'), S.w('150,85', '255,85'), S.dot(150, 85), S.dot(200, 85), S.r(200, 15, 200, 85, 'R = 10 kΩ'), S.term(200, 12), T(212, 16, '+5 V', 'start'), S.term(258, 85), T(266, 89, 'V_O', 'start')]),
    /* Smith 作業：三輸入 OR（+3、+2、+1，1 kΩ 到地） */
    smOR: () => S.svg(260, 170, [[0, 1, 2].map(i => S.term(26, 25 + i * 45) + T(20, 29 + i * 45, ['+3 V', '+2 V', '+1 V'][i], 'end') + S.d(30, 25 + i * 45, 110, 25 + i * 45, 'D_' + (i + 1))).join('') + S.w('110,25', '140,25', '140,115', '110,115') + S.w('110,70', '140,70') + S.w('140,70', '220,70') + S.dot(140, 70) + S.dot(180, 70) + S.r(180, 70, 180, 140, '1 kΩ') + S.gnd(180, 140) + S.term(223, 70) + T(229, 74, 'V', 'start')]),
    /* Smith 作業：三輸入 AND（+5 經 1 kΩ） */
    smAND: () => S.svg(260, 170, [[0, 1, 2].map(i => S.term(26, 45 + i * 45) + T(20, 49 + i * 45, ['+3 V', '+2 V', '+1 V'][i], 'end') + S.d(110, 45 + i * 45, 30, 45 + i * 45, 'D_' + (i + 1))).join('') + S.w('110,45', '140,45', '140,135', '110,135') + S.w('110,90', '140,90') + S.w('140,45', '220,45') + S.dot(140, 45) + S.dot(180, 45) + S.r(180, 45, 180, 3, '1 kΩ') + T(196, 12, '+5 V', 'start') + S.term(223, 45) + T(229, 49, 'V', 'start')]),
    /* 齊納穩壓（Fig 2.16，參考） */
    zreg: () => S.svg(320, 160, [bat(30, 25, 135, 'V_PS', true, 'l'), S.r(30, 25, 140, 25, 'R_i'), S.w('140,25', '280,25'), S.dot(170, 25), S.dot(240, 25),
      S.zd(170, 135, 170, 25, 'V_Z'), S.r(240, 25, 240, 135, 'R_L'), S.w('30,135', '280,135'), S.term(283, 25), S.term(283, 135), T(290, 84, 'V_L', 'start')]),
    /* ── 12/6 情況圖：ON 的二極體與電流路徑用藍色，OFF 的變淡打叉 ── */
    filtOn: () => S.svg(320, 160, [S.vac(30, 25, 135, 'v_S'), S.w('30,25', '60,25'), HL(S.d(60, 25, 140, 25, 'D  ON')), S.w('140,25', '270,25'), S.dot(170, 25), S.dot(240, 25),
      S.c(170, 25, 170, 135, 'C'), S.r(240, 25, 240, 135, 'R'), S.w('30,135', '270,135'), out(270, 25, 135),
      path('44,38 228,38 228,122 44,122', 'l', 44, 122), path('158,38 158,86', 'd', 158, 86), HL(T(100, 152, 'C 充電，v_O = v_S'))]),
    filtOff: () => S.svg(320, 160, [S.vac(30, 25, 135, 'v_S'), S.w('30,25', '60,25'), dOff(60, 25, 140, 25, 'D  OFF'), S.w('140,25', '270,25'), S.dot(170, 25), S.dot(240, 25),
      S.c(170, 25, 170, 135, 'C'), S.r(240, 25, 240, 135, 'R'), S.w('30,135', '270,135'), out(270, 25, 135),
      path('182,38 228,38 228,122 182,122', 'l', 182, 122), HL(T(205, 152, 'C 經 R 放電'))]),
    bridgeC: () => S.svg(350, 190, [S.vac(30, 70, 160, 'v_S'), S.w('30,70', '100,70'), S.w('30,160', '230,160', '230,70', '200,70'),
      S.d(100, 70, 150, 20), S.d(150, 120, 200, 70), S.d(200, 70, 150, 20), S.d(150, 120, 100, 70),
      T(112, 38, 'D_1', 'end'), T(188, 108, 'D_2', 'start'), T(188, 38, 'D_3', 'start'), T(112, 108, 'D_4', 'end'),
      S.dot(100, 70), S.dot(200, 70), S.dot(150, 20), S.dot(150, 120),
      S.w('150,20', '290,20'), S.c(240, 20, 240, 140, 'C'), S.r(290, 20, 290, 140, 'R'), S.dot(240, 20), S.dot(240, 140), S.w('150,120', '150,140', '290,140'), T(334, 84, 'v_O', 'middle')]),
    clA: () => clc('off0'), clB: () => clc('on'), clC: () => clc('hold'),
    ex29a: () => ex29c(0), ex29b: () => ex29c(4),
    ex211a: () => ex211c(1), ex211b: () => ex211c(0),
    or00: () => orS(0, 0), or50: () => orS(5, 0), or55: () => orS(5, 5), and00: () => andS(0, 0),
    smORp: () => S.svg(300, 170, [[0, 1, 2].map(i => S.term(46, 25 + i * 45) + T(40, 29 + i * 45, ['+3 V', '+2 V', '+1 V'][i], 'end') + (i ? dOff(50, 25 + i * 45, 130, 25 + i * 45, 'D_' + (i + 1) + ' OFF') : HL(S.d(50, 25, 130, 25, 'D_1 ON')))).join('') +
      S.w('130,25', '160,25', '160,115', '130,115') + S.w('130,70', '160,70') + S.w('160,70', '240,70') + S.dot(160, 70) + S.dot(200, 70) + S.r(200, 70, 200, 140, '1 kΩ') + S.gnd(200, 140) + S.term(243, 70) + T(249, 74, 'V', 'start') +
      path('54,37 148,37 148,82 188,82 188,136', 'd', 188, 136) + HL(T(250, 120, 'V = 2.3 V', 'middle')) + HL(T(250, 136, 'I = 2.3 mA', 'middle'))]),
    smANDp: () => S.svg(300, 170, [[0, 1, 2].map(i => S.term(46, 45 + i * 45) + T(40, 49 + i * 45, ['+3 V', '+2 V', '+1 V'][i], 'end') + (i < 2 ? dOff(130, 45 + i * 45, 50, 45 + i * 45, 'D_' + (i + 1) + ' OFF') : HL(S.d(130, 135, 50, 135, 'D_3 ON')))).join('') +
      S.w('130,45', '160,45', '160,135', '130,135') + S.w('130,90', '160,90') + S.w('160,45', '240,45') + S.dot(160, 45) + S.dot(200, 45) + S.r(200, 45, 200, 3, '1 kΩ') + T(216, 12, '+5 V', 'start') + S.term(243, 45) + T(249, 49, 'V', 'start') +
      path('190,10 190,56 172,56 172,147 54,147', 'l', 54, 147) + HL(T(255, 110, 'V = 1.7 V', 'middle')) + HL(T(255, 126, 'I = 3.3 mA', 'middle'))])
  };
  /* 藍色（ON、電流路徑）、OFF（變淡＋打叉）、路徑箭頭 */
  function HL(x) { return '<g style="color:var(--accent)">' + x + '</g>'; }
  function dOff(x1, y1, x2, y2, label, o) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return '<g opacity=".32">' + S.d(x1, y1, x2, y2) + '</g>' + L(mx - 6, my - 6, mx + 6, my + 6) + L(mx - 6, my + 6, mx + 6, my - 6) + (label ? (Math.abs(x2 - x1) > Math.abs(y2 - y1) ? T(mx, my - 12, label) : T(o && o.side === 'l' ? mx - 14 : mx + 14, my + 4, label, o && o.side === 'l' ? 'end' : 'start')) : '');
  }
  function path(pts, dir, x, y) {
    const h = { d: [[-4, -7], [4, -7]], u: [[-4, 7], [4, 7]], l: [[7, -4], [7, 4]], r: [[-7, -4], [-7, 4]] }[dir];
    return HL('<polyline points="' + pts + '" fill="none" stroke-dasharray="5 4" stroke-width="1.6"/><polyline points="' + (x + h[0][0]) + ',' + (y + h[0][1]) + ' ' + x + ',' + y + ' ' + (x + h[1][0]) + ',' + (y + h[1][1]) + '" fill="none" stroke-width="1.8"/>');
  }
  /* 箝位器三種等效：off0 還沒通（v_C = 0）、on 通（C 充電）、hold 不通（C 保持） */
  function clc(m) {
    const on = m === 'on', cl = { off0: 'v_C = 0', on: 'v_C 充電中', hold: 'v_C = V_M − (V_B + V_γ)' }[m];
    return S.svg(300, 162, [S.vac(30, 20, 140, 'v_S'), S.w('30,20', '50,20'), S.c(50, 20, 130, 20), T(92, 50, cl), S.w('130,20', '250,20'), S.dot(170, 20),
      on ? HL(S.d(170, 20, 170, 75, 'D ON', { side: 'l' })) : dOff(170, 20, 170, 75, 'D OFF', { side: 'l' }), bat(170, 75, 140, 'V_B', true), S.w('30,140', '250,140'), out(250, 20, 140),
      on ? path('44,32 182,32 182,128 44,128', 'l', 44, 128) : '']);
  }
  /* Example 2.9：vI = 0（D1 OFF、D2 ON）／vI = 4（都 ON） */
  function ex29c(v) {
    const a = v === 0;
    return S.svg(470, 200, [S.term(30, 90), T(30, 78, 'v_I = ' + v + ' V'), a ? dOff(34, 90, 114, 90, 'D_1 OFF') : HL(S.d(34, 90, 114, 90, 'D_1 ON')), S.w('114,90', '170,90'), S.dot(140, 90), T(140, 80, 'v′'),
      S.r(140, 90, 140, 165, 'R_2 = 10 kΩ'), S.term(140, 168), T(140, 186, '−5 V'), HL(S.d(250, 90, 170, 90, 'D_2 ON')), S.w('250,90', '296,90'), S.dot(250, 90),
      S.r(250, 22, 250, 90, 'R_1 = 5 kΩ'), S.term(250, 19), T(250, 10, '+5 V'), S.term(299, 90), T(306, 94, 'v_O', 'start'),
      path('238,26 238,102 128,102 128,160', 'd', 128, 160), a ? '' : path('38,102 118,102 118,140', 'd', 118, 140),
      HL(T(330, 40, a ? 'i = 0.62 mA' : 'i_R1 = 0.2 mA', 'start')), HL(T(330, 60, a ? 'v_O = 1.9 V' : 'i_R2 = 0.83 mA', 'start')), HL(T(330, 130, a ? 'v′ = 1.2 V' : 'i_D1 = 0.63 mA', 'start')), HL(T(330, 150, a ? '' : 'v_O = 4 V、v′ = 3.3 V', 'start'))]);
  }
  /* Example 2.11：all = 1 三顆都 ON（矛盾）；0 = D2 OFF */
  function ex211c(all) {
    return S.svg(540, 232, [S.term(90, 16), T(90, 9, '+5 V'), S.r(90, 19, 90, 80, 'R_1'), S.dot(90, 80), T(80, 84, 'V_A', 'end'),
      HL(S.d(90, 80, 90, 140, 'D_1')), S.r(90, 140, 90, 205, 'R_2'), S.term(90, 208), T(90, 225, '−10 V'),
      S.w('90,80', '170,80'), all ? HL(S.d(170, 80, 170, 150, 'D_2')) : dOff(170, 80, 170, 150, 'D_2 OFF'), S.w('170,150', '260,150'), S.dot(260, 150), T(270, 166, 'V_B', 'start'),
      S.w('260,30', '300,30'), S.gnd(300, 30), HL(S.d(260, 30, 260, 150, 'D_3')), S.r(260, 150, 260, 205, 'R_3'), S.term(260, 208), T(260, 225, '−5 V'),
      all ? '' : path('76,24 76,200', 'd', 76, 200), all ? '' : path('246,36 246,200', 'd', 246, 200),
      HL(T(330, 40, all ? '假設三顆都 ON' : 'D_2 改成 OFF', 'start')),
      HL(T(330, 64, all ? 'V_B = −0.7 V、V_A = 0' : 'I_D1 = 14.3/10k = 1.43 mA', 'start')), HL(T(330, 88, all ? 'I_D1 = 9.3/5k = 1.86 mA' : 'I_D3 = 4.3/5k = 0.86 mA', 'start')),
      HL(T(330, 112, all ? 'I_R1 = 5/5k = 1 mA' : 'V_A = 5 − 1.43×5 = −2.15 V', 'start')), HL(T(330, 136, all ? 'I_D2 = 1 − 1.86 = −0.86 ✗' : 'V_B = −0.7 V', 'start'))]);
  }
  /* OR 閘某一組輸入 */
  function orS(a, b) {
    const vo = Math.max(0, Math.max(a, b) - 0.7), o1 = a - vo >= 0.69, o2 = b - vo >= 0.69, n = (o1 ? 1 : 0) + (o2 ? 1 : 0), I = vo / 10;
    const d = (on, y, nm) => on ? HL(S.d(70, y, 160, y, nm + ' ON')) : dOff(70, y, 160, y, nm + ' OFF');
    return S.svg(330, 170, [S.term(66, 30), T(60, 34, 'V_1 = ' + a + ' V', 'end'), d(o1, 30, 'D_1'), S.term(66, 110), T(60, 114, 'V_2 = ' + b + ' V', 'end'), d(o2, 110, 'D_2'),
      S.w('160,30', '190,30', '190,110', '160,110'), S.w('190,70', '295,70'), S.dot(190, 70), S.dot(240, 70), S.r(240, 70, 240, 140), S.gnd(240, 140), S.term(298, 70),
      o1 ? path('74,42 178,42 178,82 228,82 228,134', 'd', 228, 134) : '', o2 ? path('74,98 178,98 178,82 228,82 228,134', 'd', 228, 134) : '',
      HL(T(265, 22, 'V_O = ' + vo.toFixed(1) + ' V')), HL(T(265, 40, 'I = ' + I.toFixed(2) + ' mA')), n === 2 ? HL(T(265, 160, '各 ' + (I / 2).toFixed(3) + ' mA')) : '']);
  }
  function andS(a, b) {
    const vo = Math.min(5, Math.min(a, b) + 0.7), I = (5 - vo) / 10;
    return S.svg(330, 175, [S.term(66, 45), T(60, 49, 'V_1 = ' + a + ' V', 'end'), HL(S.d(160, 45, 70, 45, 'D_1 ON')), S.term(66, 135), T(60, 139, 'V_2 = ' + b + ' V', 'end'), HL(S.d(160, 135, 70, 135, 'D_2 ON')),
      S.w('160,45', '190,45', '190,135', '160,135'), S.w('190,90', '295,90'), S.dot(190, 90), S.dot(240, 90), S.r(240, 20, 240, 90), S.term(240, 17), T(252, 21, '+5 V', 'start'), S.term(298, 90),
      path('230,24 230,78 178,78 178,57 74,57', 'l', 74, 57), path('178,78 178,147 74,147', 'l', 74, 147),
      HL(T(270, 120, 'V_O = ' + vo.toFixed(1) + ' V')), HL(T(270, 138, 'I = ' + I.toFixed(2) + ' mA')), HL(T(270, 156, '各 ' + (I / 2).toFixed(3) + ' mA'))]);
  }
  function clip(branch) {
    return S.svg(300, 162, [S.vac(30, 20, 140, 'v_i'), S.r(30, 20, 120, 20, 'R'), S.w('120,20', '240,20'), S.dot(150, 20), branch(), S.w('30,140', '240,140'), out(240, 20, 140)]);
  }
  window.__C2F = F;

  const CAP = { hwr: '半波整流（Fig 2.2）', hwrT: '變壓器＋半波整流', chg: '電池充電器（Example 2.1）', ct: '中間抽頭全波整流', bridge: '橋式全波整流（正半週 D₁、D₂ 通；負半週 D₃、D₄ 通）',
    shunt: '並聯（基本）截波器', ref1: '參考 ①：二極體反接', ref2: '參考 ②：電池反接', series: '串聯截波器', bidir: '雙向截波器', bidirR2: '雙向截波器變形（D₁ 支路多串 R₂，Example 2.7）', clamp: '箝位器（C 串聯，D＋V<sub>B</sub> 並聯在輸出）', bridgeC: '橋式全波整流＋濾波電容（Fig 2-12）',
    filt: '整流濾波：電阻旁並一顆電容（Fig 2.8(a)、2.11）', ex29: 'Example 2.9（Fig 2.35）兩顆二極體', ex211: 'Example 2.11（Fig 2.40）三顆二極體', orG: '二極體 OR 閘（Fig 2.41）', andG: '二極體 AND 閘', smOR: 'Smith 作業：三輸入（1 kΩ 接地）', smAND: 'Smith 作業：三輸入（1 kΩ 接 +5 V）', zreg: '齊納穩壓電路（Fig 2.16，參考）' };
  const fig = (k, small) => '<figure class="schem-box c2f' + (small ? ' sm' : '') + '"><div>' + F[k]() + '<figcaption>' + CAP[k] + '</figcaption></div></figure>';
  window.__C2F.fig = fig;
  /* 內文配圖：<div class="tf-fig sch" data-c2f="key"></div> */
  const mountC2 = () => document.querySelectorAll('[data-c2f]:not([data-c2f-done])').forEach(el => { const k = el.dataset.c2f; if (!F[k]) return; el.dataset.c2fDone = 1; el.innerHTML = '<div class="c2f-in">' + F[k]() + '</div>' + (el.dataset.cap === '0' ? '' : '<p class="c2f-cap">' + CAP[k] + '</p>'); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountC2); else mountC2();

  /* ── 1. 小節電路圖 ── */
  const SEC = { 'ch2-part1': { xfmr: ['hwrT'], hwr: ['hwr'], wave: ['hwr'] }, 'ch2-part2': { chg: ['chg'], fwc: ['ct'], brg: ['bridge'], cmp: ['ct', 'bridge'] },
    'ch2-part3': { shunt: ['shunt', 'ref1', 'ref2'], series: ['series'], bidir: ['bidir', 'bidirR2'], clamp: ['clamp'] } };
  const page = (location.pathname.split('/').pop() || '').replace('.html', '');
  if (SEC[page]) Object.keys(SEC[page]).forEach(id => {
    const sec = document.getElementById(id); if (!sec) return;
    const lede = sec.querySelector(':scope > .lede'); if (!lede || sec.querySelector('.c2f-row')) return;
    const row = document.createElement('div'); row.className = 'c2f-row';
    row.innerHTML = SEC[page][id].map(k => fig(k)).join('');
    lede.after(row);
  });

  /* ── 2. 題目掛圖 ── */
  const pick = (sec, it) => {
    const txt = (it.q || '') + (it.title || '');
    if (sec === 'shunt') return /參考 ①|Reference ①|reversed/.test(txt) ? 'ref1' : /參考 ②/.test(txt) ? 'ref2' : 'shunt';
    if (sec === 'bidir') return /R_?2|R<sub>2<\/sub>|2\.7|變形|[Vv]ariant/.test(txt) ? 'bidirR2' : 'bidir';
    return { hwr: 'hwr', wave: 'hwr', xfmr: 'hwrT', chg: 'chg', fwc: 'ct', brg: 'bridge', series: 'series', clamp: 'clamp' }[sec];
  };
  const MT2 = { 'mt2-k4a': 'bridge', 'mt2-k4b': 'ct', 'mt2-k5a': 'shunt', 'm3-ex21': 'chg', 'm3-ct': 'ct', 'c22-chg1': 'chg', 'c22-chg2': 'chg' };
  ['__CH21C', '__CH21EX', '__CH22C', '__CH22EX', '__CH23C', '__CH23EX', '__MT2EX', '__HW3EX', '__HW3MX'].forEach(name => {
    const b = window[name]; if (!b || !b.items) return;
    b.items.forEach(it => {
      if (it.fig) return;
      const k = MT2[it.id] || pick(it.sec, it);
      if (k && F[k]) { it.fig = '<div class="c2f-q">' + F[k]() + '</div>'; if (it.kind !== 'cf' && !it.cap) it.cap = CAP[k]; }
      else if (it.sec === 'cmp') { it.fig = '<div class="c2f-q two">' + F.ct() + F.bridge() + '</div>'; if (it.kind !== 'cf' && !it.cap) it.cap = '左：中間抽頭　右：橋式'; }
    });
  });
})();
