/* ============================================================
   電子學 CH2 PART 4（原講義 2-15～2-48＋11/17、11/18 板書）—— 故事模式，25 幕（含先補課 7 幕）
   謎題（Example 2.3）：整流後的 10 V 一包一包，只准抖 0.2 V，要多大的電容？→ 41.7 μF
   後半：箝位器（波形整個往下搬）、多二極體（先猜再檢查）、邏輯閘
   需要：story.js、ch3-kit.js（__K3）、ch2-part4.js（__c24）
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story || !window.__K3 || !window.__c24) return;
  const D = window.__Story.draw, K = window.__K3, { g, T, A, R, L, P } = K, chip = D.chip;
  const embed = window.__c24.embed, sim = window.__c24.solve.sim;
  const sc = (t, en, svg, steps) => ({ t, en, svg, steps });
  const card = (x, y, w, h, key, inner) => g(key, '<rect class="card" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" filter="url(#st-sh)"/>' + inner);
  const rows = (x, y, w, list, key, title) => card(x, y, w, 30 + list.length * 30 + (title ? 26 : 0), key, (title ? T(x + w / 2, y + 26, title, { cls: 'ta', fs: 15 }) : '') +
    list.map((r, i) => T(x + w / 2, y + (title ? 58 : 32) + i * 30, r[0], { cls: r[2] || 't', fs: r[3] || 14.5, k: r[1] })).join(''));
  const poly = (pts, X, Y, cls, st, key) => P('M' + pts.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' L'), cls, st, key);
  /* 波形小圖：type 'h'/'f'，rc（以輸入週期計），show 'in' | 'out' | 'both' */
  function wv(x0, y0, w, h, type, rc, t1, keyIn, keyOut, rect) {
    const d = sim(type, 10, rc, t1, 700), X = t => x0 + t / t1 * w, Y = v => y0 + h - v / 10.6 * h;
    let s = A(x0 - 4, y0 + h, x0 + w + 8, y0 + h, 'ln') + A(x0, y0 + h + 4, x0, y0 - 6, 'ln');
    s += poly(d.map(p => [p[0], rect ? p[4] : p[4]]), X, Y, 'ln2', 'stroke-dasharray:5 4', keyIn);
    if (keyOut !== undefined) s += poly(d.map(p => [p[0], p[2]]), X, Y, 'lna', 'stroke-width:3', keyOut);
    return s;
  }

  const S = [];
  /* 1 謎題 */
  S.push(sc('一包一包的電壓，怎麼變平？', 'THE PUZZLE',
    wv(70, 110, 230, 120, 'f', 0.01, 2, 'w1') + T(185, 258, '全波整流完：一包一包', { cls: 'tm', fs: 13, k: 'w1' }) +
    rows(350, 104, 240, [['輸出峰值 V<sub>M</sub> = 10 V', 'a'], ['負載 R = 10 kΩ、60 Hz', 'b'], ['只准抖 V<sub>r</sub> = 0.2 V', 'c', 'ta']], 'q', 'Example 2.3') +
    T(320, 290, '要加一顆多大的電容？', { cls: 'ta', fs: 18, k: 'd' }),
    [{ sub: 'PART 2 的全波整流，輸出已經都是正的了……', on: 'w1' },
     { sub: '可是它一包一包，還不是電池那種平平的直流。', on: 'q a b' },
     { sub: '課本 Example 2.3：要讓它只抖 0.2 V。', on: 'c' },
     { sub: '<b>要加一顆多大的電容？</b>這一段回答它。', on: 'd' }]));
  /* 2 比喻：水塔 */
  S.push(sc('先想一座水塔', 'ANALOGY · A WATER TOWER',
    R(90, 150, 120, 26, 'accw', 'stroke:var(--s-acc);stroke-width:2') + T(150, 140, '水管：一陣一陣送水', { cls: 't', fs: 13 }) +
    g('tw', R(250, 120, 110, 140, 'card', 'stroke:var(--s-ink);stroke-width:2') + R(252, 160, 106, 98, 'accw') + T(305, 280, '水塔（存水）', { cls: 'ta', fs: 13 })) +
    g('hm', A(370, 230, 470, 230, 'lna') + R(480, 190, 90, 80, 'card', 'stroke:var(--s-ink);stroke-width:1.6') + T(525, 236, '家裡', { cls: 't', fs: 14 }) + T(525, 290, '水壓平平的', { cls: 'ta', fs: 13 })) +
    chip(525, 140, '水塔＝電容', '進水一陣一陣，出水穩穩的', 'c', { fs: 13, acc: true }),
    [{ sub: '自來水一陣一陣送來，家裡水壓也會一陣一陣。' },
     { sub: '中間放一座<b>水塔</b>：來水時存起來……', on: 'tw' },
     { sub: '沒來水時靠水塔慢慢放，家裡水壓就平了。', on: 'hm' },
     { sub: '電路裡的水塔就是<b>電容</b>。', on: 'c' }]));
  /* 3 電路 */
  S.push(sc('電阻旁邊並一顆電容', 'FIG 2.8 · FILTER CAPACITOR',
    g('ck', embed('filt', 150, 100, 1.1)) + chip(320, 296, '濾波電容 filter capacitor', '跟負載 R 並聯', 'c', { fs: 13, acc: true }),
    [{ sub: '做法很簡單：在負載電阻 R 旁邊<b>並聯</b>一顆電容。', on: 'ck' },
     { sub: '這顆叫<b>濾波電容</b>，整個叫整流濾波電路。', on: 'c' }]));
  /* 4 第一次充電 */
  S.push(sc('第一次：跟著充到頂', 'FIRST QUARTER · CHARGING',
    wv(80, 110, 480, 150, 'h', 2.2, 0.27, 'i', 'o') + T(560, 286, 'T/4', { cls: 'ts', fs: 12 }) +
    chip(250, 140, 'Diode ON', '電容跟著 v<sub>S</sub> 充電', 'c', { fs: 13, acc: true }),
    [{ sub: 'v<sub>S</sub> 從 0 往上爬（虛線）。', on: 'i' },
     { sub: '二極體順偏導通，電容電壓 v<sub>O</sub> 跟著 v<sub>S</sub> 一路充到峰值。', on: 'o c' }]));
  /* 5 峰值後放電 */
  S.push(sc('過了峰值：二極體關門', 'AFTER THE PEAK · DISCHARGING',
    wv(70, 110, 500, 150, 'h', 2.2, 1, 'i', 'o') +
    chip(410, 130, 'Diode OFF', 'C 經 R 放電：v<sub>O</sub> ∝ e<sup>−t/RC</sup>', 'c', { fs: 13, acc: true }),
    [{ sub: '過了 T/4，v<sub>S</sub> 往下掉，可是電容電壓沒那麼快降。', on: 'i o' },
     { sub: 'v<sub>S</sub> 比 v<sub>O</sub> 低 → 二極體<b>逆偏</b>關門，電容只能經過 R 慢慢放電。', on: 'c' }]));
  /* 6 穩態 */
  S.push(sc('補一下、放一下：漣波', 'STEADY STATE · RIPPLE',
    wv(70, 110, 500, 150, 'h', 2.2, 2.2, 'i', 'o') + chip(320, 296, '漣波 ripple', '充得快、放得慢 → 小小的鋸齒', 'c', { fs: 13, acc: true }),
    [{ sub: '下一個峰值，v<sub>S</sub> 又爬到比 v<sub>O</sub> 高，二極體再開一下補電。', on: 'i o' },
     { sub: '於是輸出變成小小的鋸齒，這個抖動叫<b>漣波</b>。', on: 'c' }]));
  /* 7 漣波定義 */
  S.push(sc('漣波有多大？', 'FIG 2.9 · V<sub>r</sub> = V<sub>M</sub> − V<sub>L</sub>',
    wv(70, 110, 330, 150, 'f', 1.5, 1.2, 'i', 'o') +
    (() => {
      /* 跟 wv(70, 110, 330, 150, 'f', 1.5, 1.2) 同一組座標：V_M 對到波峰、V_L 對到放電最低點（下一個波峰追上的地方） */
      const d = sim('f', 10, 1.5, 1.2, 700), X = t => 70 + t / 1.2 * 330, Y = v => 110 + 150 - v / 10.6 * 150;
      const pk = d.filter(p => p[0] < 0.5).reduce((a, p) => (p[2] > a[2] ? p : a)), lo = d.filter(p => p[0] > pk[0] && p[0] < 0.8).reduce((a, p) => (p[2] < a[2] ? p : a));
      const yM = Y(pk[2]), yL = Y(lo[2]);
      return g('l', L(70, yM, X(pk[0]), yM, 'ln2', 'stroke-dasharray:3 3') + T(62, yM + 4, 'V<sub>M</sub>', { cls: 't', fs: 12, a: 'end' }) +
        L(70, yL, X(lo[0]), yL, 'ln2', 'stroke-dasharray:3 3') + T(62, yL + 4, 'V<sub>L</sub>', { cls: 't', fs: 12, a: 'end' }) +
        '<circle class="acc" cx="' + X(lo[0]).toFixed(1) + '" cy="' + yL.toFixed(1) + '" r="4.5"/>' +
        T(X(lo[0]) + 8, yL + 18, '最低點 V<sub>L</sub>', { cls: 'ta', fs: 12, a: 'start' }));
    })() +
    rows(420, 116, 190, [['V<sub>r</sub> = V<sub>M</sub> − V<sub>L</sub>', 'r1', 'ta'], ['放電時間 T′', 'r2'], ['全波 T′ ≈ T<sub>p</sub> = T/2', 'r3', 'tm', 13]], 'R'),
    [{ sub: '最高是 V<sub>M</sub>，放到最低是 V<sub>L</sub>。', on: 'i o l' },
     { sub: '<b>漣波電壓 V<sub>r</sub> = V<sub>M</sub> − V<sub>L</sub></b>。', on: 'R r1' },
     { sub: '電容放電的時間叫 T′。', on: 'r2' },
     { sub: '漣波小時充電很短，T′ 幾乎就是兩個峰值的間隔。', on: 'r3' }]));
  /* 8 先整理 */
  S.push(sc('先整理一下', 'LET’S RECAP',
    rows(130, 110, 380, [['二極體只在峰值附近開一下，補電', 'a'], ['其他時間電容經 R 放電', 'b'], ['RC 越大 → 放得越慢 → V<sub>r</sub> 越小', 'c', 'ta'], ['全波補兩次、半波補一次', 'd']], 'K', '濾波電容在做什麼'),
    [{ sub: '公式出場前，先把觀念收好。', on: 'K a b' },
     { sub: '水塔越大（C 大）、家裡用得越省（R 大），水位就越平。', on: 'c' },
     { sub: '全波一個週期補兩次電，半波只補一次。', on: 'd' }]));
  /* 9 公式 */
  S.push(sc('漣波公式', 'RIPPLE FORMULA (2.9)',
    rows(60, 108, 250, [['V<sub>r</sub> ≈ V<sub>M</sub> (T′/RC)', 'a', 't'], ['T′ ≈ T<sub>p</sub> = 1/(2f)', 'b', 'tm'], ['V<sub>r</sub> ≈ V<sub>M</sub>/(2fRC)', 'c', 'ta', 17]], 'F', '全波') +
    rows(330, 108, 250, [['T′ ≈ T = 1/f', 'e', 'tm'], ['V<sub>r</sub> ≈ V<sub>M</sub>/(fRC)', 'f', 'ta', 17], ['半波漣波 ≈ 全波 × 2', 'h', 't']], 'H', '半波'),
    [{ sub: 'T′ ≪ RC 時，e<sup>−T′/RC</sup> ≈ 1 − T′/RC，所以 V<sub>r</sub> ≈ V<sub>M</sub>(T′/RC)。', on: 'F a' },
     { sub: '全波的 T′ 是半個週期 1/(2f)，代進去：<b>V<sub>r</sub> ≈ V<sub>M</sub>/(2fRC)</b>。', on: 'b c' },
     { sub: '半波要等一整個週期才補電：V<sub>r</sub> ≈ V<sub>M</sub>/(fRC)，是全波的 2 倍。', on: 'H e f h' }]));
  /* 10 解謎 */
  S.push(sc('恍然大悟：41.7 μF', 'PUZZLE SOLVED',
    rows(110, 108, 420, [['V<sub>r</sub> ≈ V<sub>M</sub>/(2fRC) → C 跟 V<sub>r</sub> 交換', 'a'], ['C = 10 / [2(60)(10 × 10<sup>3</sup>)(0.2)]', 'b', 'tm'], ['C ≈ 41.7 μF', 'c', 'ta', 20]], 'K', 'Example 2.3') +
    T(320, 290, '要更平（V<sub>r</sub> 更小）→ 電容要更大', { cls: 't', fs: 14, k: 'd' }),
    [{ sub: '回到謎題：把公式裡的 C 和 V<sub>r</sub> 交換位置。', on: 'K a' },
     { sub: '代 V<sub>M</sub> = 10 V、f = 60 Hz、R = 10 kΩ、V<sub>r</sub> = 0.2 V。', on: 'b' },
     { sub: '<b>C ≈ 41.7 μF</b>。', on: 'c' },
     { sub: '想抖得更少，就要更大的電容。', on: 'd' }]));
  /* ── 先補課（12/6 使用者問：為什麼二極體只在峰值前導通？）K1～K7 ── */
  /* 穩態波形：從 ta 畫到 tb；band＝把 v_S > v_O（二極體 ON）的區間塗藍 */
  function ww(x0, y0, w, h, rc, ta, tb, kIn, kOut, kBand) {
    const d = sim('h', 10, rc, tb, 1800).filter(p => p[0] >= ta), X = t => x0 + (t - ta) / (tb - ta) * w, Y = v => y0 + h - v / 10.6 * h;
    let s = '', segs = [], cur = null;
    d.forEach(p => { if (p[3]) { if (!cur) { cur = [p[0], p[0]]; segs.push(cur); } cur[1] = p[0]; } else cur = null; });
    if (kBand) s += g(kBand, segs.filter(q => q[1] - q[0] > 0.003).map(q => R(X(q[0]), y0, X(q[1]) - X(q[0]), h, 'acc', 'opacity:.18')).join(''));
    s += A(x0 - 4, y0 + h, x0 + w + 8, y0 + h, 'ln') + A(x0, y0 + h + 4, x0, y0 - 6, 'ln');
    s += poly(d.map(p => [p[0], p[4]]), X, Y, 'ln2', 'stroke-dasharray:5 4', kIn);
    if (kOut !== undefined) s += poly(d.map(p => [p[0], p[2]]), X, Y, 'lna', 'stroke-width:3', kOut);
    return s;
  }
  S.push(sc('先補課：二極體什麼時候開門？', 'EXTRA LESSON · A ONE-WAY DOOR',
    g('p', R(60, 150, 110, 100, 'card', 'stroke:var(--s-ink);stroke-width:1.6') + T(115, 192, '抽水機', { cls: 't', fs: 15 }) + T(115, 216, '壓力一下大一下小', { cls: 'tm', fs: 12 })) +
    g('v', L(170, 230, 300, 230, 'ln', 'stroke-width:6') + '<path class="accw" style="stroke:var(--s-ink);stroke-width:1.8" d="M223 214 L245 230 L223 246 Z"/>' + L(245, 214, 245, 246, 'ln', 'stroke-width:2.6') + T(235, 270, '單向門', { cls: 'ta', fs: 13 })) +
    g('t', R(300, 120, 120, 160, 'card', 'stroke:var(--s-ink);stroke-width:1.6') + R(301, 150, 118, 129, 'acc', 'opacity:.25') + T(360, 142, '水塔：水很滿', { cls: 't', fs: 13 })) +
    chip(530, 160, '左推 &gt; 右壓', '門打開，水流進去', 'a', { fs: 13, acc: true }) + chip(530, 240, '左推 &lt; 右壓', '門關著', 'b', { fs: 13 }),
    [{ sub: '先想像一台抽水機，往水塔打水，中間有一扇<b>單向門</b>。', on: 'p v t' },
     { sub: '抽水機推得比水塔的水壓大，門才打開。', on: 'a' },
     { sub: '水塔本來就很滿，壓力很大 → 抽水機只有<b>推到最用力</b>那一下才贏。', on: 'b' }]));
  S.push(sc('電路上：左邊 v<sub>S</sub>，右邊 v<sub>O</sub>', 'THE DIODE SEES BOTH SIDES',
    g('c', embed('filt', 20, 130, 1.0)) +
    g('l', A(80, 112, 80, 150, 'lna') + T(80, 106, '左邊（陽極）＝v<sub>S</sub>', { cls: 'ta', fs: 13 })) +
    g('r', A(190, 112, 190, 150, 'lna') + T(222, 106, '右邊（陰極）＝v<sub>O</sub>', { cls: 'ta', fs: 13, a: 'start' })) +
    rows(380, 120, 230, [['v<sub>S</sub> &gt; v<sub>O</sub>', 'a', 'ta'], ['→ 順偏 → ON', 'a'], ['v<sub>S</sub> &lt; v<sub>O</sub>', 'b', 'ta'], ['→ 逆偏 → OFF', 'b']], 'K', '二極體只看兩端'),
    [{ sub: '回到電路：二極體就是那扇單向門。', on: 'c' },
     { sub: '左邊接 v<sub>S</sub>（抽水機）。', on: 'l' },
     { sub: '右邊接電容，電壓就是輸出 v<sub>O</sub>（水塔）。', on: 'r' },
     { sub: '左邊比右邊高才導通，不是看 v<sub>S</sub> 是不是正的。', on: 'K a b' }]));
  S.push(sc('右邊被電容撐住', 'THE CAPACITOR HOLDS v<sub>O</sub> HIGH',
    ww(70, 110, 500, 160, 8, 0.55, 2.55, 'i', 'o') +
    chip(320, 296, 'v<sub>O</sub> 一直在 V<sub>M</sub> 附近', '只掉一點點（漣波）', 'c', { fs: 13, acc: true }),
    [{ sub: '虛線是 v<sub>S</sub> 的正半週：爬到 V<sub>M</sub> 又掉回 0。', on: 'i' },
     { sub: '藍線是 v<sub>O</sub>：電容充飽後放得很慢，一直被撐在高處。', on: 'o' },
     { sub: '所以右邊的「水壓」一直很大。', on: 'c' }]));
  S.push(sc('左邊什麼時候贏？', 'ONLY JUST BEFORE THE PEAK',
    ww(70, 110, 500, 160, 8, 0.55, 2.55, 'i', 'o', 'w') +
    chip(320, 296, '藍底＝v<sub>S</sub> &gt; v<sub>O</sub>', '二極體 ON 的時間 Δt', 'c', { fs: 13, acc: true }),
    [{ sub: 'v<sub>S</sub> 大部分時間都比 v<sub>O</sub> 低 → 門關著。', on: 'i o' },
     { sub: '只有峰值前這一小段，v<sub>S</sub> 爬得比 v<sub>O</sub> 高 → <b>門打開</b>。', on: 'w c' },
     { sub: '一過峰值，v<sub>S</sub> 掉得比電容快 → 又輸了 → 關門。' }]));
  S.push(sc('漣波越小，窗口越窄', 'SMALLER RIPPLE → SHORTER Δt',
    ww(50, 120, 250, 140, 2, 0.55, 2.55, 'i1', 'o1', 'w1') + T(175, 290, 'RC 小：漣波大、窗口寬', { cls: 't', fs: 13, k: 'i1' }) +
    ww(350, 120, 250, 140, 15, 0.55, 2.55, 'i2', 'o2', 'w2') + T(475, 290, 'RC 大：漣波小、窗口窄', { cls: 'ta', fs: 13, k: 'i2' }),
    [{ sub: '電容放得多，v<sub>O</sub> 掉得低 → v<sub>S</sub> 早一點就贏 → 開比較久。', on: 'i1 o1 w1' },
     { sub: '電容很大、幾乎不掉 → v<sub>S</sub> 要等到快峰值才贏 → 窗口很窄。', on: 'i2 o2 w2' }]));
  S.push(sc('窗口短，電流就尖', 'SHORT Δt → SPIKY CURRENT',
    rows(140, 116, 360, [['整個週期：電容一直在漏電', 'a'], ['只能在 Δt 內補回來', 'b'], ['Δt 越短 → i<sub>D</sub> 越大、越尖', 'c', 'ta']], 'K', '像水塔一樣'),
    [{ sub: '電容整段時間都在供電給 R，電荷一直漏。', on: 'K a' },
     { sub: '但只有窗口 Δt 那一下能補。', on: 'b' },
     { sub: '一整天的水要在一分鐘灌回去，水管水流一定超大。', on: 'c' }]));
  S.push(sc('先整理一下', 'LET’S RECAP',
    rows(120, 108, 400, [['二極體 ON ⇔ v<sub>S</sub> &gt; v<sub>O</sub>', 'a'], ['v<sub>O</sub> 被電容撐在 V<sub>M</sub> 附近', 'b'], ['只有峰值前 Δt，v<sub>S</sub> 才贏', 'c', 'ta'], ['Δt 短 → 電流又尖又大', 'd']], 'K', '為什麼只在峰值前導通'),
    [{ sub: '跟電路有關：右邊接電容。', on: 'K a b' },
     { sub: '所以只有峰值前那一小段導通。', on: 'c' },
     { sub: '這裡用半波電路講；Fig 2.10 是全波，每個峰前都開一次，道理一樣。', on: 'd' }]));
  /* 11 代價：尖電流 */
  S.push(sc('代價：二極體電流很尖', 'FIG 2.10 · DIODE CURRENT',
    g('f', '<g transform="translate(115,96) scale(0.64)">' + K.F.w_cur() + '</g>'),
    [{ sub: '二極體只在峰值前一小段 Δt 導通。', on: 'f' },
     { sub: '這麼短的時間要補回放掉的電 → 電流又尖又大。' },
     { sub: 'Design Example 2.4：負載才 0.12 A，二極體峰值 2.5 A。' }]));
  /* 12 箝位器：比喻 */
  S.push(sc('換一招：整個波形往下搬', 'CLAMPER · SHIFT THE DC LEVEL',
    g('a', R(100, 110, 140, 170, 'card', 'stroke:var(--s-ink);stroke-width:1.6') + T(170, 300, '截波器：剪掉一截', { cls: 't', fs: 13 }) + L(110, 160, 230, 160, 'lna', 'stroke-dasharray:6 4')) +
    g('b', R(400, 110, 140, 170, 'card', 'stroke:var(--s-ink);stroke-width:1.6') + T(470, 300, '箝位器：整個搬家', { cls: 'ta', fs: 13 }) + A(470, 150, 470, 230, 'lna')) +
    chip(320, 120, '形狀不變', '只移動直流準位', 'c', { fs: 13, acc: true }),
    [{ sub: 'PART 3 的截波器是把波形<b>剪掉</b>一截。', on: 'a' },
     { sub: '箝位器不剪，而是把整個波形<b>往上或往下搬</b>（移動直流準位）。', on: 'b c' }]));
  /* 13 箝位器電路＋第一次正半週 */
  S.push(sc('第一次正半週：C 充電', 'CLAMPER · FIRST POSITIVE HALF',
    g('ck', embed('clamp', 20, 110, 0.95)) +
    rows(320, 104, 300, [['v<sub>S</sub> &lt; V<sub>B</sub>+V<sub>γ</sub>：D 不通，v<sub>O</sub> = v<sub>S</sub>', 'a', 't', 13], ['D 通：v<sub>O</sub> = V<sub>B</sub>+V<sub>γ</sub>，C 充', 'b', 't', 13], ['v<sub>S</sub> = V<sub>M</sub>：C 充到最滿', 'c', 't', 13], ['v<sub>C</sub> = V<sub>M</sub> − (V<sub>B</sub>+V<sub>γ</sub>)', 'd', 'ta', 15]], 'K', '初始條件 v<sub>C</sub>(0) = 0') +
    rows(320, 104, 300, [['D 通 ⇔ v<sub>O</sub> ≥ V<sub>B</sub>+V<sub>γ</sub>', 'e', 'ta', 14.5], ['v<sub>O</sub> = v<sub>S</sub> − v<sub>C</sub>（看輸出點）', 'f', 't', 13.5], ['C 充滿：v<sub>C</sub> = V<sub>M</sub> − (V<sub>B</sub>+V<sub>γ</sub>)', 'g', 't', 13], ['⇒ v<sub>S</sub> ≥ V<sub>M</sub> 才再通：只有峰值', 'h', 'ta', 14]], 'K2', 'D 什麼時候通？'),
    [{ sub: '電容<b>串聯</b>在路上，二極體加電池 V<sub>B</sub> 並在輸出。一開始 v<sub>C</sub> = 0。', on: 'ck K' },
     { sub: 'v<sub>S</sub> 還沒超過 V<sub>B</sub> + V<sub>γ</sub>：D 不通、C 不充，輸出就是輸入。', on: 'a' },
     { sub: '超過以後 D 通，輸出被卡在 V<sub>B</sub> + V<sub>γ</sub>，多的電壓都充進 C。', on: 'b' },
     { sub: '到峰值 V<sub>M</sub>，C 充滿：<b>v<sub>C</sub> = V<sub>M</sub> − (V<sub>B</sub> + V<sub>γ</sub>)</b>。', on: 'c d' },
     { sub: '二極體看的是<b>輸出點 v<sub>O</sub></b>，不是 v<sub>S</sub>：v<sub>O</sub> ≥ V<sub>B</sub> + V<sub>γ</sub> 才通。', on: 'K2 e', off: 'K' },
     { sub: 'v<sub>O</sub> = v<sub>S</sub> − v<sub>C</sub>。一開始 v<sub>C</sub> = 0，所以 v<sub>S</sub> 超過門檻就通。', on: 'f' },
     { sub: 'C 充滿後 v<sub>S</sub> 要升到 V<sub>M</sub> 才再通，只剩峰值那一瞬間。', on: 'g h' }]));
  /* 14 hold 住：波形分三段標號，一步一步亮（12/6 使用者問：藍線為什麼先升、再平、再掉？） */
  const clampWave = () => {
    const VM = 5, VBg = 1.7, x0 = 150, x1 = 600, Y = v => 108 + (VM - v) * 13.3, X = t => x0 + t / 1.25 * (x1 - x0), TW = 2 * Math.PI;
    const t1 = Math.asin(VBg / VM) / TW, N = 500, vs = [], vo = [], vc = [];
    let c = 0;
    for (let i = 0; i <= N; i++) { const t = i / N * 1.25, v = VM * Math.sin(TW * t); if (v - c > VBg) c = v - VBg; vs.push([t, v]); vo.push([t, v - c]); vc.push([t, c]); }
    const seg = (arr, a, b) => arr.filter(p => p[0] >= a - 1e-9 && p[0] <= b + 1e-9);
    const lvl = [[VM, 'V<sub>M</sub>', 'tm'], [VM - VBg, 'V<sub>M</sub> − (V<sub>B</sub>+V<sub>γ</sub>)', 'tm'], [VBg, 'V<sub>B</sub> + V<sub>γ</sub>', 'ta'], [-2 * VM + VBg, '−2V<sub>M</sub> + (V<sub>B</sub>+V<sub>γ</sub>)', 'ta']];
    let o = A(x0 - 4, Y(0), x1 + 8, Y(0), 'ln') + A(x0, Y(-2 * VM + VBg) + 14, x0, Y(VM) - 8, 'ln') + T(x1 + 6, Y(0) + 18, 't', { cls: 'tm', fs: 12, a: 'end' });
    lvl.forEach(([v, l, cl]) => { o += L(x0 - 4, Y(v), x1, Y(v), 'ln2', 'stroke-dasharray:2 4;opacity:.7') + T(x0 - 8, Y(v) + 4, l, { cls: cl, fs: 11, a: 'end' }); });
    [t1, 0.25].forEach(t => { o += L(X(t), Y(VM), X(t), Y(-2 * VM + VBg), 'ln2', 'stroke-dasharray:2 4;opacity:.45'); });
    o += L(X(0.25), Y(0) - 4, X(0.25), Y(0) + 4, 'ln') + T(X(0.25), Y(0) + 16, 'T/4', { cls: 'ts', fs: 11 });
    o += poly(vs, X, Y, 'ln2', 'stroke-dasharray:5 4', 'vs');
    o += poly(seg(vo, 0, t1), X, Y, 'lna', 'stroke-width:3', 'o1') + poly(seg(vo, t1, 0.25), X, Y, 'lna', 'stroke-width:3', 'o2') + poly(seg(vo, 0.25, 1.25), X, Y, 'lna', 'stroke-width:3', 'o3');
    o += poly(seg(vc, t1, 0.25), X, Y, 'ln', 'stroke-width:2;opacity:.65', 'vc1') + g('vc2', poly(seg(vc, 0.25, 1.25), X, Y, 'ln', 'stroke-width:2;opacity:.65') + T(X(0.45), Y(VM - VBg) - 8, 'v<sub>C</sub>（充滿後不動）', { cls: 't', fs: 12 }));
    const badge = (x, y, n, k) => g(k, '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="8.5" class="card" style="stroke:var(--s-ink);stroke-width:1.5"/>' + T(x, y + 4, n, { cls: 'ta', fs: 11.5 }));
    o += badge(X(0.02) + 8, Y(0) + 15, '①', 'p1') + badge(X(0.15), Y(VBg) - 13, '②', 'p2') + badge(X(0.5) + 16, Y(-VM + VBg) + 6, '③', 'p3');
    o += g('pk', '<circle class="acc" cx="' + X(0.25).toFixed(1) + '" cy="' + Y(VM).toFixed(1) + '" r="4.5"/>' + T(X(0.25) + 8, Y(VM) - 4, 'v<sub>S</sub> = V<sub>M</sub>', { cls: 'ta', fs: 11.5, a: 'start' }));
    o += g('sh', A(X(0.75), Y(-VM) + 2, X(0.75), Y(-2 * VM + VBg) - 2, 'lna') + T(X(0.75) - 8, (Y(-VM) + Y(-2 * VM + VBg)) / 2 + 4, '搬了 v<sub>C</sub>', { cls: 'ta', fs: 12, a: 'end' }));
    o += g('mk', '<circle class="acc" cx="' + X(0.15).toFixed(1) + '" cy="' + Y(VBg).toFixed(1) + '" r="4.5"/><circle class="acc" cx="' + X(0.75).toFixed(1) + '" cy="' + Y(-2 * VM + VBg).toFixed(1) + '" r="4.5"/>');
    o += T(X(0.92), Y(-VM) - 8, 'v<sub>S</sub>', { cls: 'tm', fs: 12, k: 'vs' }) + T(X(1.0) + 6, Y(-6.2), 'v<sub>O</sub>', { cls: 'ta', fs: 14, a: 'start', k: 'o3' });
    return o;
  };
  const cw = (title, sub, k) => chip(448, 142, title, sub, k, { fs: 13, acc: true });
  S.push(sc('之後：C hold 住，整個往下移', 'CLAMPER · STEADY STATE',
    clampWave() + cw('D 不通', 'v<sub>O</sub> = v<sub>S</sub>', 'c1') + cw('D 通：被釘住', '多的電壓存進 C', 'c2') + cw('C 充滿', 'v<sub>C</sub> 停在這', 'c2b') + cw('v<sub>S</sub> 往下掉 → D 關', 'v<sub>O</sub> 低於 V<sub>B</sub>+V<sub>γ</sub>', 'c3') + cw('D 關 → v<sub>C</sub> 固定', 'v<sub>O</sub> = v<sub>S</sub> − v<sub>C</sub>', 'c4'),
    [{ sub: '虛線是輸入 v<sub>S</sub>。輸出 v<sub>O</sub> = v<sub>S</sub> − v<sub>C</sub>。', on: 'vs' },
     { sub: '① v<sub>S</sub> 還沒到 V<sub>B</sub> + V<sub>γ</sub>：D 不通、C 沒充電，v<sub>O</sub> = v<sub>S</sub>。', on: 'o1 p1 c1' },
     { sub: '② D 通：v<sub>O</sub> 被釘在 V<sub>B</sub> + V<sub>γ</sub>，多出來的電壓全存進 C。', on: 'o2 p2 vc1 c2', off: 'c1' },
     { sub: '到 T/4 峰值 V<sub>M</sub>，C 充滿：v<sub>C</sub> = V<sub>M</sub> − (V<sub>B</sub> + V<sub>γ</sub>)。', on: 'vc2 pk c2b', off: 'c2' },
     { sub: '③ 過了峰值 v<sub>S</sub> 往下掉，v<sub>O</sub> 跟著掉，低於門檻，D 關。', on: 'o3 p3 c3', off: 'c2b' },
     { sub: 'D 關了，C 沒地方放電，<b>hold 住</b>。v<sub>O</sub> 是 v<sub>S</sub> 整條往下搬 v<sub>C</sub>。', on: 'sh c4', off: 'c3' },
     { sub: '最高 V<sub>B</sub> + V<sub>γ</sub>，最低 −2V<sub>M</sub> + (V<sub>B</sub> + V<sub>γ</sub>)，形狀沒變。', on: 'mk', off: 'c4' }]));
  /* 15 多二極體：先猜 */
  S.push(sc('好幾顆二極體：先猜，再檢查', 'MULTIPLE DIODES · GUESS AND CHECK',
    rows(80, 104, 480, [['Step 1　假設每顆 ON 或 OFF', 'a'], ['Step 2　用 KVL、KCL 算', 'b'], ['ON：檢查電流方向對不對（I<sub>D</sub> &gt; 0）', 'c', 'ta'], ['OFF：檢查電壓夠不夠讓它導通（V<sub>D</sub> &lt; V<sub>γ</sub>）', 'd', 'ta'], ['錯了就換一組假設，再算', 'e']], 'K', '多二極體電路解題技巧'),
    [{ sub: '電路有好幾顆二極體時，ON、OFF 的組合一堆，沒辦法一眼看出來。', on: 'K' },
     { sub: '做法像猜謎：先猜每一顆是 ON 還是 OFF，照猜的算。', on: 'a b' },
     { sub: '<b>猜 ON 就檢查電流方向；猜 OFF 就檢查電壓夠不夠。</b>', on: 'c d' },
     { sub: '有矛盾就換一組再算。', on: 'e' }]));
  /* 16 Example 2.9 */
  S.push(sc('Example 2.9：v<sub>I</sub> = 0 和 4 V', 'EXAMPLE 2.9 (MODIFIED)',
    g('ck', embed('ex29', 10, 104, 0.95)) +
    rows(340, 100, 280, [['v<sub>I</sub> = 0：D<sub>1</sub> OFF、D<sub>2</sub> ON', 'a', 'ta', 13.5], ['i = 9.3/15k = 0.62 mA', 'b', 't', 13.5], ['v<sub>O</sub> = 1.9 V、v′ = 1.2 V', 'c', 't', 13.5], ['v<sub>I</sub> = 4：兩顆都 ON', 'd', 'ta', 13.5], ['v′ = 3.3 V、v<sub>O</sub> = 4 V', 'e', 't', 13.5]], 'K'),
    [{ sub: '兩顆二極體、兩個電源。', on: 'ck K' },
     { sub: 'v<sub>I</sub> = 0：猜 D<sub>1</sub> 不通，電流 +5 → R<sub>1</sub> → D<sub>2</sub> → R<sub>2</sub> → −5，算出 0.62 mA。', on: 'a b' },
     { sub: 'v′ = 1.2 V 比 v<sub>I</sub> = 0 高，D<sub>1</sub> 確實逆偏 ✓', on: 'c' },
     { sub: 'v<sub>I</sub> = 4 V：猜兩顆都通，i<sub>D1</sub> = 0.63、i<sub>D2</sub> = 0.2 mA 都是正的 ✓', on: 'd e' }]));
  /* 17 邏輯閘 */
  S.push(sc('二極體也能做邏輯閘', 'DIODE LOGIC · OR / AND',
    g('o', embed('orG', 20, 110, 0.9)) + g('n', embed('andG', 330, 110, 0.9)) +
    T(150, 290, 'OR：有一個 1，輸出就 1（4.3 V）', { cls: 'ta', fs: 13, k: 'o' }) + T(470, 290, 'AND：有一個 0，輸出就 0（0.7 V）', { cls: 'ta', fs: 13, k: 'n' }),
    [{ sub: 'OR 閘：輸入高的那顆通，把輸出拉到「最高輸入 − 0.7」。', on: 'o' },
     { sub: 'AND 閘：輸入低的那顆通，把輸出拉到「最低輸入 + 0.7」。', on: 'n' }]));
  /* 18 總結 */
  S.push(sc('恍然大悟', 'THE BIG PICTURE',
    rows(110, 104, 420, [['濾波：V<sub>r</sub> ≈ V<sub>M</sub>/(2fRC)', 'a'], ['二極體只在峰值前 Δt 導通，電流尖', 'b'], ['箝位：v<sub>C</sub> = V<sub>M</sub> − (V<sub>B</sub>+V<sub>γ</sub>)，整個平移', 'c'], ['多二極體：猜 → 算 → 檢查', 'd']], 'K', 'CH2 PART 4'),
    [{ sub: '這一段四件事：', on: 'K a' },
     { sub: '濾波的代價是二極體電流很尖。', on: 'b' },
     { sub: '箝位器靠電容 hold 住電壓把波形搬家。', on: 'c' },
     { sub: '多顆二極體就猜、算、檢查。往下看推導和例題。', on: 'd' }]));

  window.__Story('#story', { id: 'ch2p4', title: 'CH2 PART 4 故事', after: '#filter', scenes: S });
})();
