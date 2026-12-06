/* ============================================================
   電子學 CH3 PART 5（3-69～3-93＋12/1 板書）—— 故事模式，13 幕
   謎題：理想飽和區是平的（r_o = ∞），為什麼實測曲線會往上翹？最後學怎麼給偏壓找 Q 點。
   需要：story.js、ch3-kit.js（__K3）、ch3-figs2.js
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
  S.push(sc('理想是平的，實際卻往上翹？', 'THE PUZZLE',
    fit('clmFlat', 100, 290, 'f') + T(320, 304, '飽和區電流不是應該固定嗎？', { cls: 'ta', fs: 16, k: 'q' }),
    [{ sub: '左邊是 PART 3 的理想曲線：飽和區是平的。', on: 'f' }, { sub: '實測卻是右邊那樣<b>往上翹</b>。為什麼？', on: 'q' }]));
  S.push(sc('先複習：夾止', 'RECAP · PINCH OFF',
    fit('stage3', 100, 300, 'f'), [{ sub: 'v<sub>DS</sub> 超過 v<sub>DS(sat)</sub>，夾止點往 S 移，電子被電場掃進 D。', on: 'f' }]));
  S.push(sc('路變短了', 'SHORTER CHANNEL',
    fit('clmDev', 100, 300, 'f'), [{ sub: '夾止點往 S 移，代表有效通道從 L 變成 L − ΔL。', on: 'f' }, { sub: '路變短、電阻變小 → 電流微微變大。這叫<b>通道長度調變</b>。' }]));
  S.push(sc('加一個 (1 + λv<sub>DS</sub>)', 'EQUATION (3.7)',
    rows(110, 104, 420, [['i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>(1 + λv<sub>DS</sub>)', 'a', 'ta', 16], ['λ：通道長度調變參數（正值）', 'b', 'tm', 13.5]], 'K', '修正後的飽和區'),
    [{ sub: '把理想公式乘上 (1 + λv<sub>DS</sub>)。', on: 'K a' }, { sub: 'λ 越大，曲線越翹。', on: 'b' }]));
  S.push(sc('延長線都交在同一點', 'EARLY VOLTAGE',
    fit('clm', 100, 300, 'f'), [{ sub: '每條曲線往左延長，都交在 v<sub>DS</sub> = −V<sub>A</sub>。', on: 'f' }, { sub: 'V<sub>A</sub> = 1/λ 叫<b>爾利電壓</b>；r<sub>o</sub> ≅ V<sub>A</sub>/I<sub>DQ</sub>。' }]));
  S.push(sc('板書 12/1：交流模型', 'SMALL-SIGNAL MODEL',
    fit('roInf', 100, 300, 'a', 0.8, -71) + fit('roFin', 100, 300, 'b', 0.8, 252),
    [{ sub: '理想：r<sub>o</sub> = ∞，i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub>。', on: 'a' }, { sub: '有通道調變：多一顆 r<sub>o</sub>，i<sub>d</sub> = g<sub>m</sub>v<sub>gs</sub> + v<sub>ds</sub>/r<sub>o</sub>。', on: 'b' }]));
  S.push(sc('另一個非理想：基板效應', 'BODY EFFECT',
    fit('body2', 100, 300, 'f'), [{ sub: 'IC 裡兩顆 NMOS 共用基板，M<sub>2</sub> 的 S 不在 0 V。', on: 'f' }, { sub: 'S–B 逆偏 → M<sub>2</sub> 的 V<sub>TN</sub> 變大 → 更難導通。' }]));
  S.push(sc('先整理一下', 'LET’S RECAP',
    rows(110, 104, 420, [['通道長度調變：r<sub>o</sub> 變有限', 'a'], ['基板效應：V<sub>SB</sub> ↑ → V<sub>TN</sub> ↑', 'b'], ['（參考）次臨界、崩潰、溫度', 'c', 'tm', 13.5]], 'K', '非理想特性'),
    [{ sub: '兩個主要的非理想效應。', on: 'K a b' }, { sub: '另外三個老師標參考。', on: 'c' }]));
  S.push(sc('為什麼要直流偏壓', 'WHY DC BIAS',
    fit('dcNo', 100, 300, 'f'), [{ sub: '沒有偏壓：小訊號繞著 0 擺，大部分時間在 V<sub>t</sub> 以下。', on: 'f' }, { sub: '輸出只剩一點點 → 不會全週期放大。' }]));
  S.push(sc('把 Q 點放在中間', 'Q-POINT',
    fit('dcLin', 100, 300, 'f'), [{ sub: '先用直流把工作點 Q 墊高。', on: 'f' }, { sub: '小訊號在 Q 附近擺，那一小段近似直線 → 線性放大。' }]));
  S.push(sc('共源極的直流等效', 'DC EQUIVALENT',
    fit('csFull', 100, 300, 'a', 0.47, 10) + fit('csDC', 100, 300, 'b', 0.47, 330),
    [{ sub: '完整電路有耦合電容和交流輸入。', on: 'a' }, { sub: '直流分析：電容開路、交流源歸零。', on: 'b' }]));
  S.push(sc('Example 3.3', 'EXAMPLE 3.3',
    fit('ex33', 100, 300, 'f'), [{ sub: '分壓：V<sub>GS</sub> = 2 V；假設飽和：I<sub>D</sub> = 0.1(2 − 1)<sup>2</sup> = 0.1 mA。', on: 'f' }, { sub: 'V<sub>DS</sub> = 5 − 0.1 × 20 = 3 V &gt; 1 V ✓ 飽和。P = 0.3 mW。' }]));
  S.push(sc('恍然大悟', 'THE BIG PICTURE',
    rows(110, 104, 420, [['往上翹＝通道長度調變', 'a'], ['r<sub>o</sub> ≅ V<sub>A</sub>/I<sub>DQ</sub>', 'b', 'ta'], ['先給偏壓找 Q 點', 'c'], ['假設飽和 → 算 → 檢查', 'd']], 'K', 'CH3 PART 5'),
    [{ sub: '謎題的答案：通道變短，所以飽和區往上翹。', on: 'K a b' }, { sub: '放大之前要先找 Q 點。', on: 'c' }, { sub: '直流分析四步走。往下看推導和例題。', on: 'd' }]));
  window.__Story('#story', { id: 'ch3p5', title: 'CH3 PART 5', after: '#terms-pic', scenes: S });
})();
