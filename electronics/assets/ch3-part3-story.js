/* ============================================================
   電子學 CH3 PART 3（原講義 3-24～3-40＋11/24 板書 ⑤）—— 故事模式，16 幕
   謎題（Example 3.1 的電晶體，v_GS = 1.6 V）：v_DS 從 0.2 V 加到 2.2 V（11 倍），i_D 只從 0.616 mA 變 2.016 mA（3.3 倍）。為什麼？
   答案：汲極端的通道被夾止，過了 v_DS(sat) = 1.2 V 電流就封頂（飽和區）。
   需要：story.js、ch3-kit.js（__K3）
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story || !window.__K3) return;
  const D = window.__Story.draw, K = window.__K3, { g, T, A, R, L, P, mos, iv } = K;
  const chip = D.chip;
  const sc = (t, en, svg, steps) => ({ t, en, svg, steps });
  const fit = (name, y0, y1, key, xs) => {
    const H = K.H[name], s = Math.min(xs || 1, (y1 - y0) / H), dx = (640 - 640 * s) / 2;
    return g(key, '<g transform="translate(' + dx.toFixed(1) + ',' + y0 + ') scale(' + s.toFixed(3) + ')">' + K.F[name]() + '</g>');
  };
  const card = (x, y, w, h, key, inner) => g(key, '<rect class="card" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" filter="url(#st-sh)"/>' + inner);
  const rows = (x, y, w, list, key, title) => card(x, y, w, 30 + list.length * 32, key, (title ? T(x + w / 2, y + 24, title, { cls: 'ta', fs: 15 }) : '') +
    list.map((r, i) => T(x + w / 2, y + (title ? 58 : 30) + i * 32, r[0], { cls: r[2] || 't', fs: r[3] || 15, k: r[1] })).join(''));

  const S = [];
  /* 1 複習 */
  S.push(sc('上一份：通道打開了', 'RECAP · PART 2',
    fit('biasDev', 96, 300, 'f') ,
    [{ sub: 'PART 2：v<sub>GS</sub> &gt; V<sub>TN</sub> 感應出通道，v<sub>DS</sub> &gt; 0 推電子 S → D。', on: 'f' },
     { sub: '板書第 ⑤ 步還沒做：<b>固定 v<sub>GS</sub>，把 v<sub>DS</sub> 加大</b>，電流會怎樣？' }]));
  /* 2 謎題 */
  S.push(sc('電壓加 11 倍，電流只加 3.3 倍？', 'THE PUZZLE',
    rows(60, 108, 250, [['v<sub>DS</sub> = 0.2 V', 'a1'], ['i<sub>D</sub> = 0.616 mA', 'a2', 'ta']], 'A', 'Example 3.1 的電晶體') +
    rows(330, 108, 250, [['v<sub>DS</sub> = 2.2 V', 'b1'], ['i<sub>D</sub> = 2.016 mA', 'b2', 'ta']], 'B', 'v<sub>GS</sub> 都是 1.6 V') +
    T(320, 270, 'v<sub>DS</sub> × 11，i<sub>D</sub> 只 × 3.3。為什麼？', { cls: 'ta', fs: 18, k: 'q' }),
    [{ sub: '用 Example 3.1 的電晶體（K<sub>n</sub> = 1.4 mA/V²、V<sub>TN</sub> = 0.4 V），v<sub>GS</sub> 固定 1.6 V。', on: 'A a1 a2' },
     { sub: 'v<sub>DS</sub> 從 0.2 V 加到 2.2 V。', on: 'B b1 b2' },
     { sub: '如果通道是一顆固定電阻，電流應該也 × 11。<b>為什麼只 × 3.3？</b>', on: 'q' }]));
  /* 3 比喻：水管被捏扁 */
  const hose = (r, key) => g(key, P('M120 150 C 250 150, 380 ' + (150 + 10 * (1 - r)) + ', 520 ' + (150 + 22 * (1 - r)) + ' L520 ' + (210 - 22 * (1 - r)) + ' C 380 ' + (210 - 10 * (1 - r)) + ', 250 210, 120 210 Z', 'accw', 'stroke:var(--s-acc);stroke-width:2'));
  S.push(sc('先想一根軟水管', 'ANALOGY · A SOFT HOSE',
    hose(1, 'h1') + hose(0.15, 'h2') + T(100, 186, '水源', { cls: 't', fs: 14, a: 'end' }) + T(540, 186, '下游', { cls: 't', fs: 14, a: 'start' }) +
    chip(320, 270, '下游越用力吸，管子末端越扁', '扁到底，水量就不再增加', 'c', { fs: 13, acc: true }),
    [{ sub: '想像一根軟軟的水管，下游用力吸水。', on: 'h1' },
     { sub: '吸得越用力，管子<b>末端被吸得越扁</b>。', on: 'h2', off: 'h1' },
     { sub: '扁到某個程度後，再用力吸，水量也不會再增加。MOSFET 的通道就是這樣。', on: 'c' }]));
  /* 4 v_DS 很小 */
  S.push(sc('v<sub>DS</sub> 很小：通道像電阻', 'SMALL v<sub>DS</sub>',
    fit('stage0', 96, 305, 'f'),
    [{ sub: 'v<sub>DS</sub> 很小時，通道從 S 到 D 一樣厚——就是一顆電阻。', on: 'f' },
     { sub: 'i<sub>D</sub> = v<sub>DS</sub>/R：電壓多一點，電流就多一點（Fig 3.9(a) 線性電阻區）。' }]));
  /* 5 Fig 3.8 */
  S.push(sc('v<sub>GS</sub> 越大，電阻越小', 'FIG 3.8',
    fit('small', 96, 305, 'f'),
    [{ sub: '把不同 v<sub>GS</sub> 的直線畫在一起（Fig 3.8）。', on: 'f' },
     { sub: 'v<sub>GS</sub> 越大 → 通道越厚 → R 越小 → 線越陡。v<sub>GS</sub> &lt; V<sub>TN</sub> 貼著橫軸（截止）。' }]));
  /* 6 v_GD */
  S.push(sc('兩端的「閘極壓差」不一樣', 'v<sub>GS</sub> VS v<sub>GD</sub>',
    g('m', mos(150, 160, 340, { ch: { r: 0.5 }, gq: '+', e: true, B: false, lead: 26 })) +
    chip(200, 290, '源極端：v<sub>GS</sub> = 1.6 V', '', 'a', { fs: 13 }) + chip(450, 290, '汲極端：v<sub>GD</sub> = v<sub>GS</sub> − v<sub>DS</sub>', '', 'b', { fs: 13, acc: true }),
    [{ sub: '閘極蓋在整條通道上，但兩端的「閘極比它高多少」不一樣。', on: 'm' },
     { sub: '源極端：閘極比源極高 v<sub>GS</sub>。', on: 'a' },
     { sub: '汲極端：閘極只比汲極高 <b>v<sub>GD</sub> = v<sub>GS</sub> − v<sub>DS</sub></b>（KVL：v<sub>DS</sub> = v<sub>GS</sub> − v<sub>GD</sub>）。', on: 'b' }]));
  /* 7 汲極端變薄 */
  S.push(sc('v<sub>DS</sub> 加大：汲極端變薄', 'TAPERING',
    fit('stage1', 96, 305, 'f'),
    [{ sub: 'v<sub>DS</sub> 加大 → v<sub>GD</sub> 變小 → 汲極端吸來的電子變少 → <b>那一端變薄</b>。', on: 'f' },
     { sub: '電阻變大，曲線開始彎下來（三極管區）——這就是電流沒有 × 11 的開始。' }]));
  /* 8 夾止 */
  S.push(sc('薄到零：夾止', 'PINCH OFF',
    fit('stage2', 96, 296, 'f') + chip(320, 300, 'v<sub>GD</sub> = V<sub>TN</sub> ⇒ v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub> = 1.2 V', '', 'c', { fs: 13, acc: true }),
    [{ sub: 'v<sub>GD</sub> 降到 V<sub>TN</sub>：汲極端剛好感應不到通道——<b>夾止</b>（pinch off）。', on: 'f' },
     { sub: '代回 KVL：<b>v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub></b> = 1.6 − 0.4 = 1.2 V。曲線在這裡變平。', on: 'c' }]));
  /* 9 過了夾止 */
  S.push(sc('再加大：夾止點往 S 縮', 'SATURATION',
    fit('stage3', 96, 305, 'f'),
    [{ sub: 'v<sub>DS</sub> 再加大，夾止點往 S 移，通道變短。', on: 'f' },
     { sub: '電子跑到夾止點後，被 v<sub>DS</sub> 的電場「掃」進汲極——像水流到瀑布邊，<b>流量不再增加</b>。這叫飽和區。' }]));
  /* 10 先整理 */
  S.push(sc('先整理一下', 'RECAP',
    rows(110, 104, 420, [['v<sub>DS</sub> 小：均勻，像電阻', 'r1'], ['v<sub>DS</sub> 變大：汲極端變薄，曲線彎', 'r2'], ['v<sub>DS</sub> = v<sub>GS</sub> − V<sub>TN</sub>：夾止', 'r3', 'ta'], ['再大：夾止點往 S 縮，電流不變', 'r4']], 'R', '一條曲線，四個階段'),
    [{ sub: '把剛剛四個階段排在一起。', on: 'R r1 r2' }, { sub: '分界點就是夾止：v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>。', on: 'r3' }, { sub: '接下來才上公式。', on: 'r4' }]));
  /* 11 公式 */
  S.push(sc('兩條公式', 'TWO EQUATIONS',
    fit('ivN', 100, 305, 'f'),
    [{ sub: '夾止點左邊：<b>非飽和區</b> i<sub>D</sub> = K<sub>n</sub>[2(v<sub>GS</sub> − V<sub>TN</sub>)v<sub>DS</sub> − v<sub>DS</sub><sup>2</sup>]。', on: 'f' },
     { sub: '右邊：<b>飽和區</b> i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>——裡面沒有 v<sub>DS</sub>。' }]));
  /* 12 曲線族 */
  S.push(sc('每個 v<sub>GS</sub> 一條：曲線族', 'FAMILY OF CURVES',
    fit('family', 100, 305, 'f'),
    [{ sub: '每個 v<sub>GS</sub> 畫一條，疊起來就是 Fig 3.10。', on: 'f' },
     { sub: '虛線連起所有夾止點：左邊非飽和、右邊飽和、最底下截止。開關在截止和非飽和之間切，放大器在飽和區。' }]));
  /* 13 K_n */
  S.push(sc('K<sub>n</sub>：電流驅動能力', 'CONDUCTION PARAMETER',
    fit('kn', 100, 305, 'f'),
    [{ sub: 'K<sub>n</sub> = Wμ<sub>n</sub>C<sub>ox</sub>/(2L)：把電壓換成電流的能力。', on: 'f' },
     { sub: 'μ<sub>n</sub>、C<sub>ox</sub> 由製程決定，設計者能改的是 <b>W/L</b>：i<sub>D</sub> ∝ K<sub>n</sub> ∝ W/L。' }]));
  /* 14 Example 3.1 */
  S.push(sc('Example 3.1', 'EXAMPLE 3.1',
    rows(90, 100, 460, [['K<sub>n</sub> = (20e−4)(650)(3.9)(8.85e−14) / [2(0.8e−4)(200e−8)]', 'e1', 't', 13], ['= 1.40 mA/V²', 'e2', 'ta'], ['(a) 1.40 × (0.8 − 0.4)² = 0.224 mA', 'e3'], ['(b) 1.40 × (1.6 − 0.4)² = 2.02 mA', 'e4', 'ta']], 'X', '飽和區：i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)²'),
    [{ sub: '講義的例題：W = 20 μm、L = 0.8 μm、t<sub>ox</sub> = 200 Å，先算 K<sub>n</sub>。', on: 'X e1 e2' },
     { sub: '(a) v<sub>GS</sub> = 0.8 V：0.224 mA。', on: 'e3' },
     { sub: '(b) v<sub>GS</sub> = 1.6 V：2.02 mA——v<sub>GS</sub> × 2，電流 × 9，因為 (1.2/0.4)² = 9。', on: 'e4' }]));
  /* 15 VCCS */
  S.push(sc('飽和區＝電壓控制電流源', 'VCCS',
    fit('vccs', 100, 300, 'f'),
    [{ sub: '飽和區 i<sub>D</sub> 只看 v<sub>GS</sub>、不看 v<sub>DS</sub>：r<sub>o</sub> = ∞。', on: 'f' },
     { sub: '就像一顆由 v<sub>GS</sub> 控制的電流源（VCCS）。PMOS 也一樣，只是下標反過來、V<sub>TN</sub> 換 −V<sub>TP</sub>。' }]));
  /* 16 解謎 */
  const C2 = iv(150, 100, 300, 150, { vgs: [1.6], vmax: 2.2, lab: false, sat: false, dot: [0.2, 1.6], dk: 'd1' });
  S.push(sc('謎題解開', 'THE ANSWER',
    g('c', C2.svg) + g('d2', '<circle class="acc" cx="' + C2.X(2.2) + '" cy="' + C2.Y(2.016) + '" r="7"/>') + L(C2.X(1.2), C2.Y(0), C2.X(1.2), C2.Y(2.016), 'ln2', 'stroke-dasharray:4 4') +
    T(C2.X(1.2), 268, '1.2 V 之後封頂', { cls: 'ta', fs: 14, k: 't' }),
    [{ sub: '0.2 V 在夾止點左邊（非飽和）：0.616 mA。', on: 'c d1' },
     { sub: '2.2 V 早就過了 1.2 V，電流封頂在 2.016 mA。', on: 'd2 t' }]));

  window.__Story('#story', { id: 'ch3p3', title: 'CH3 PART 3', after: '#terms-pic', scenes: S });
})();
