/* ============================================================
   電子學 CH3 PART 4（3-39～3-68＋11/25、12/2 板書）—— 故事模式，14 幕
   謎題：同樣是 MOSFET，為什麼有的 v_GS = 0 就有電流、有的要加負電壓才導通？
   需要：story.js、ch3-kit.js（__K3）、ch3-figs2.js、ch3-part3.js（ivP）
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story || !window.__K3) return;
  const D = window.__Story.draw, K = window.__K3, { g, T } = K, chip = D.chip;
  const sc = (t, en, svg, steps) => ({ t, en, svg, steps });
  const fit = (name, y0, y1, key, xs, dx0) => {
    const H = K.H[name], s = Math.min(xs || 1, (y1 - y0) / H), dx = dx0 != null ? dx0 : (640 - 640 * s) / 2;
    return g(key, '<g transform="translate(' + dx.toFixed(1) + ',' + y0 + ') scale(' + s.toFixed(3) + ')">' + K.F[name]() + '</g>');
  };
  const card = (x, y, w, h, key, inner) => g(key, '<rect class="card" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" filter="url(#st-sh)"/>' + inner);
  const rows = (x, y, w, list, key, title) => card(x, y, w, 30 + list.length * 30 + (title ? 26 : 0), key, (title ? T(x + w / 2, y + 26, title, { cls: 'ta', fs: 15 }) : '') +
    list.map((r, i) => T(x + w / 2, y + (title ? 58 : 32) + i * 30, r[0], { cls: r[2] || 't', fs: r[3] || 14.5, k: r[1] })).join(''));
  const S = [];
  S.push(sc('四種 MOSFET，四種脾氣', 'THE PUZZLE',
    fit('sym4', 100, 270, 'f') + T(320, 296, '哪一顆 v<sub>GS</sub> = 0 就有電流？哪一顆要加負電壓才導通？', { cls: 'ta', fs: 15, k: 'q' }),
    [{ sub: 'MOSFET 有四種：E-NMOS、E-PMOS、D-NMOS、D-PMOS。', on: 'f' },
     { sub: '有的不加電壓就導通，有的要加負電壓才導通。<b>怎麼分？</b>', on: 'q' }]));
  S.push(sc('先複習：E-NMOS', 'RECAP · E-NMOS',
    fit('biasN', 100, 300, 'f'), [{ sub: 'PART 2、3 的主角 E-NMOS：G 接正、D 接正，電子 S → D、電流 D → S。', on: 'f' }]));
  S.push(sc('把 NMOS 整個反過來', 'PMOS · COMPLEMENTARY',
    fit('pmos', 100, 300, 'f'), [{ sub: 'PMOS 是 NMOS 的<b>互補</b>元件：n 基板、p<sup>+</sup> 的 S、D。', on: 'f' }, { sub: '載子是<b>電洞</b>，電洞從 S 出發 → 電流 S → D。' }]));
  S.push(sc('PMOS 怎麼接', 'BIASING A PMOS',
    fit('biasP', 100, 300, 'f'), [{ sub: 'G 要比 S 更負，才吸得來電洞：v<sub>GS</sub> &lt; V<sub>TP</sub> &lt; 0。', on: 'f' }, { sub: 'D 也比 S 低：v<sub>DS</sub> &lt; 0。板書慣用寫成 v<sub>SG</sub> &gt; |V<sub>TP</sub>|、v<sub>SD</sub> &gt; 0。' }]));
  S.push(sc('公式不用另外背', 'SUBSTITUTION',
    rows(120, 104, 400, [['NMOS：v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>', 'a'], ['① 下標全部反過來：GS → SG、DS → SD', 'b', 'tm', 13.5], ['② V<sub>TN</sub> → −V<sub>TP</sub>', 'c', 'tm', 13.5], ['PMOS：v<sub>SD(sat)</sub> = v<sub>SG</sub> + V<sub>TP</sub>', 'd', 'ta', 16]], 'K', '取代原則'),
    [{ sub: '從熟悉的 NMOS 出發。', on: 'K a' }, { sub: '把電壓下標全部反過來。', on: 'b' }, { sub: 'V<sub>TN</sub> 換成 −V<sub>TP</sub>。', on: 'c' }, { sub: '就得到 PMOS 的公式。', on: 'd' }]));
  S.push(sc('Example 3.2', 'EXAMPLE 3.2',
    rows(110, 104, 420, [['0.5 = 0.2(v<sub>SG</sub> − 0.5)<sup>2</sup>', 'a'], ['v<sub>SG</sub> = 2.08 V', 'b', 'ta'], ['v<sub>SD</sub> &gt; 2.08 − 0.5 = 1.58 V', 'c', 'ta']], 'K', 'K<sub>p</sub> = 0.2、V<sub>TP</sub> = −0.5、i<sub>D</sub> = 0.5 mA'),
    [{ sub: '要 PMOS 偏在飽和區、電流 0.5 mA：先用飽和公式。', on: 'K a' }, { sub: '反解 v<sub>SG</sub> = 2.08 V。', on: 'b' }, { sub: '再要求 v<sub>SD</sub> 超過分界點 1.58 V。', on: 'c' }]));
  S.push(sc('符號怎麼認', 'CIRCUIT SYMBOLS',
    fit('symAlt', 104, 300, 'f'), [{ sub: '有箭頭的那端是 <b>Source</b>，箭頭＝電流方向。', on: 'f' }, { sub: 'NMOS 電流流出 S、PMOS 電流流進 S；PMOS 閘極還多一個小圓圈。' }]));
  S.push(sc('另一種 MOSFET：一出生就有路', 'DEPLETION MODE',
    chip(320, 130, '增強型', '路要自己開（感應出通道）', 'a', { fs: 14 }) + chip(320, 210, '空乏型', '出生就有路，可以拓寬或縮窄', 'b', { fs: 14, acc: true }),
    [{ sub: '增強型像一塊空地：要加閘極電壓才「開」出一條路。', on: 'a' }, { sub: '空乏型是<b>製造時就有通道</b>：v<sub>GS</sub> = 0 就能導通。', on: 'b' }]));
  S.push(sc('D-NMOS：三種 v<sub>GS</sub>', 'D-NMOS',
    fit('dmos', 100, 300, 'f'), [{ sub: 'v<sub>GS</sub> = 0：通道已經在，有電流 I<sub>DSS</sub>。', on: 'f' }, { sub: 'v<sub>GS</sub> &lt; 0：電子被推走，通道變薄（空乏模式）；v<sub>GS</sub> &gt; 0：變厚（增強模式）。' }]));
  S.push(sc('負到多少才關掉？', 'V<sub>TN</sub> &lt; 0',
    fit('dnOff', 100, 300, 'f'), [{ sub: 'v<sub>GS</sub> 負到 V<sub>TN</sub>，空間電荷區把通道吃光 → i<sub>D</sub> = 0。', on: 'f' }, { sub: '所以 D-NMOS 的 <b>V<sub>TN</sub> &lt; 0</b>，跟增強型相反。' }]));
  S.push(sc('先整理一下', 'LET’S RECAP',
    rows(110, 104, 420, [['E-NMOS：V<sub>TN</sub> &gt; 0', 'a'], ['D-NMOS：V<sub>TN</sub> &lt; 0', 'b', 'ta'], ['E-PMOS：V<sub>TP</sub> &lt; 0', 'c'], ['D-PMOS：V<sub>TP</sub> &gt; 0', 'd', 'ta']], 'K', '四種 MOSFET 的臨界電壓'),
    [{ sub: '把四種擺在一起看。', on: 'K a b' }, { sub: 'PMOS 正好反過來：增強型 V<sub>TP</sub> &lt; 0、空乏型 V<sub>TP</sub> &gt; 0。', on: 'c d' }]));
  S.push(sc('D-NMOS 的公式', 'I<sub>DSS</sub>',
    rows(120, 104, 400, [['i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>', 'a'], ['v<sub>GS</sub> = 0：I<sub>DSS</sub> = K<sub>n</sub>V<sub>TN</sub><sup>2</sup>', 'b'], ['i<sub>D</sub> = I<sub>DSS</sub>(1 − v<sub>GS</sub>/V<sub>TN</sub>)<sup>2</sup>', 'c', 'ta', 16]], 'K', '飽和區'),
    [{ sub: '公式跟增強型一樣，只是 V<sub>TN</sub> 是負的。', on: 'K a' }, { sub: 'v<sub>GS</sub> = 0 的電流叫 I<sub>DSS</sub>。', on: 'b' }, { sub: '用 I<sub>DSS</sub> 改寫，就是常見的轉移公式。', on: 'c' }]));
  S.push(sc('CMOS：兩顆一起用', 'CMOS INVERTER',
    fit('cmos0', 100, 300, 'a', 0.47, 10) + fit('cmos1', 100, 300, 'b', 0.47, 330),
    [{ sub: '輸入 0：PMOS 導通、NMOS 關 → 輸出 1。', on: 'a' }, { sub: '輸入 1：NMOS 導通、PMOS 關 → 輸出 0。這就是反相器。', on: 'b' }]));
  S.push(sc('恍然大悟', 'THE BIG PICTURE',
    rows(110, 104, 420, [['PMOS：全部極性反過來', 'a'], ['空乏型：一出生就有通道', 'b'], ['V<sub>TN</sub>、V<sub>TP</sub> 的正負分出四種', 'c', 'ta'], ['CMOS：NMOS ＋ PMOS', 'd']], 'K', 'CH3 PART 4'),
    [{ sub: '回到謎題：v<sub>GS</sub> = 0 就有電流的是<b>空乏型</b>。', on: 'K a b' }, { sub: '看臨界電壓的正負就能分出四種。', on: 'c' }, { sub: '最後 NMOS、PMOS 一起用就是 CMOS。往下看推導和例題。', on: 'd' }]));
  window.__Story('#story', { id: 'ch3p4', title: 'CH3 PART 4', after: '#terms-pic', scenes: S });
})();
