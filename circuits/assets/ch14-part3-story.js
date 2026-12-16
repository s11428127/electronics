/* ============================================================
   電路學 CH14 PART 3 —— 故事模式（14.5 串聯共振、14.6 並聯共振）
   謎題（課本 Example 14.7）：電源只有 20 V，共振時電感上卻有 500 V？
   答案：共振時 Z = R → 電流 = 20/2 = 10 A；電感電壓 = 10 × ω₀L = 10 × 50 = 500 V = QV<sub>m</sub>，電容上也有 500 V，兩個反相抵消。
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story || !window.__K12 || !window.__S13) return;
  const K = window.__K12, D = K.D, Q = window.__S13;
  const { g, T, calc, sc } = K;
  const { chip } = D;
  const W = Q.wire;
  const r1 = v => Math.round(v * 10) / 10;

  /* 串聯 RLC（頻域）：電源在左 */
  const ser = (key, x, lbl) => g(key, W('M' + x + ' 150 H' + (x + 40) + ' M' + (x + 100) + ' 150 H' + (x + 130) + ' M' + (x + 190) + ' 150 H' + (x + 230) + ' V185 M' + (x + 230) + ' 245 V270 H' + x + ' V226 M' + x + ' 194 V150') +
    K.src(x, 210, 16) + T(x - 22, 214, lbl || 'V<sub>s</sub>', { cls: 't', fs: 13, a: 'end' }) +
    K.zbox(x + 40, 150, x + 100, 150, 'R', { fs: 13 }) + K.zbox(x + 130, 150, x + 190, 150, 'jωL', { fs: 12 }) + K.zbox(x + 230, 185, x + 230, 245, '1/jωC', { fs: 12 }));
  /* 並聯 RLC：電流源在左 */
  const par = (key, x) => g(key, W('M' + x + ' 150 H' + (x + 270) + ' M' + x + ' 270 H' + (x + 270) + ' M' + x + ' 150 V194 M' + x + ' 226 V270') + K.src(x, 210, 16) + T(x - 22, 214, 'I<sub>s</sub>', { cls: 't', fs: 13, a: 'end' }) +
    K.zbox(x + 90, 150, x + 90, 270, 'R', { fs: 13 }) + K.zbox(x + 180, 150, x + 180, 270, 'jωL', { fs: 12 }) + K.zbox(x + 270, 150, x + 270, 270, '1/jωC', { fs: 12 }));
  /* 共振曲線（線性 ω，0 ～ 2ω₀）：Q 決定寬度 */
  const curve = (x0, y0, w, h, Qv, key, cls, sw) => {
    let d = '';
    for (let i = 1; i <= 120; i++) { const u = 2 * i / 120, v = 1 / Math.sqrt(1 + Qv * Qv * Math.pow(u - 1 / u, 2)); d += (i > 1 ? 'L' : 'M') + r1(x0 + w * i / 120) + ' ' + r1(y0 - v * h) + ' '; }
    return '<path class="' + (cls || 'lna') + '"' + (key ? ' data-k="' + key + '"' : '') + ' d="' + d + '" style="stroke-width:' + (sw || 2.6) + '"/>';
  };
  const axes = (x0, y0, w, h, yl) => '<path class="ln" d="M' + x0 + ' ' + (y0 - h - 12) + ' V' + y0 + ' H' + (x0 + w + 10) + '"/>' + T(x0 + w + 14, y0 + 4, 'ω', { cls: 'ts', fs: 12, a: 'start' }) + T(x0 - 6, y0 - h - 16, yl || '|I|', { cls: 'ts', fs: 12, a: 'end' });

  const S0 = sc('20 V 的電源，500 V 的電感？', 'THE PUZZLE',
    ser('ckt', 90, '20 V') + calc(380, 125, 230, [['R = 2 Ω、L = 1 mH', 'r1', 't', 13], ['C = 0.4 μF', 'r2', 't', 13], ['ω = 50 krad/s 時', 'r3', 't', 13], ['|V<sub>L</sub>| = 500 V ！', 'r4', 'ta', 16]], { k: 'cc', lh: 32 }),
    [{ sub: '課本 Example 14.7：串聯 RLC，電源振幅 20 V。', on: 'ckt' },
     { sub: 'R = 2 Ω、L = 1 mH、C = 0.4 μF。', on: 'cc r1 r2' },
     { sub: '頻率調到 50 krad/s，量電感兩端……', on: 'r3' },
     { sub: '<b>500 V</b>，電源的 25 倍！能量是從哪裡來的？', on: 'r4' }]);

  const S1 = sc('先複習：L 和 C 方向相反', 'RECAP: REACTANCE',
    calc(110, 120, 420, [['電感：Z = jωL（+j，往上）', 'r1', 't', 15], ['電容：Z = 1/jωC = −j/ωC（−j，往下）', 'r2', 't', 15], ['串在一起：j(ωL − 1/ωC)', 'r3', 'ta', 16], ['有可能剛好抵消成 0！', 'r4', 'tm', 14]], { k: 'cc', lh: 38 }),
    [{ sub: 'CH9 的阻抗：電感是 +j。', on: 'cc r1' },
     { sub: '電容是 −j，跟電感<b>方向相反</b>。', on: 'r2' },
     { sub: '串起來，虛部是 ωL − 1/ωC。', on: 'r3' },
     { sub: '兩個一大一小……有沒有可能剛好一樣大、抵消成 0？', on: 'r4' }]);

  const swing = '<path class="ln" d="M250 100 L320 200 M390 100 L320 200" style="stroke-width:1.6"/><rect class="bgw" x="300" y="200" width="40" height="10" rx="3"/>' +
    '<path class="lna dsh" d="M230 215 Q320 260 410 215" style="stroke-width:1.6"/>';
  const S2 = sc('比喻：盪鞦韆', 'ANALOGY: A SWING',
    g('sw', swing) + chip(200, 270, '照鞦韆的節奏推', '輕輕推也越盪越高', 'c1', { fs: 13 }) + chip(450, 270, '節奏亂推', '怎麼推都盪不高', 'c2', { fs: 13 }),
    [{ sub: '盪鞦韆：每個鞦韆都有自己的節奏。', on: 'sw' },
     { sub: '照它的節奏推，輕輕推也能越盪越高——這就是<b>共振</b>。', on: 'c1' },
     { sub: '節奏不對，用力推也盪不高。電路裡的 L、C 也有自己「最喜歡」的頻率。', on: 'c2' }]);

  /* 電抗隨頻率：ωL（直線上升）、1/ωC（下降），交在 ω₀ */
  const reac = () => {
    const x0 = 140, y0 = 280, w = 360, h = 170; let a = '', b = '';
    for (let i = 1; i <= 80; i++) { const u = 2.2 * i / 80; a += (i > 1 ? 'L' : 'M') + r1(x0 + w * u / 2.2) + ' ' + r1(y0 - Math.min(1.9, u * 0.8) * h / 1.9) + ' '; b += (i > 1 ? 'L' : 'M') + r1(x0 + w * u / 2.2) + ' ' + r1(y0 - Math.min(1.9, 0.8 / u) * h / 1.9) + ' '; }
    return axes(x0, y0, w, h, '電抗大小') + '<path class="lna" data-k="l" d="' + a + '" style="stroke-width:2.4"/><path class="ln" data-k="c" d="' + b + '" style="stroke-width:2.4"/>' +
      g('x', '<circle class="ta" cx="' + r1(x0 + w / 2.2) + '" cy="' + r1(y0 - 0.8 * h / 1.9) + '" r="5"/>' + '<path class="ln dsh" d="M' + r1(x0 + w / 2.2) + ' ' + y0 + ' V' + r1(y0 - 0.8 * h / 1.9) + '"/>' + T(x0 + w / 2.2, y0 + 18, 'ω₀', { cls: 'ta', fs: 14 })) +
      T(470, 130, 'ωL', { cls: 'ta', fs: 14, k: 'l' }) + T(190, 130, '1/ωC', { cls: 't', fs: 14, k: 'c' });
  };
  const S3 = sc('兩條電抗交在一點', 'WHERE THEY MEET',
    reac(),
    [{ sub: '電感的電抗 ωL：頻率越高越大。', on: 'l' },
     { sub: '電容的電抗 1/ωC：頻率越高越小。', on: 'c' },
     { sub: '兩條線一定會交在某個頻率：這一點叫<b>共振頻率 ω₀</b>。', on: 'x' }]);

  const S4 = sc('共振頻率', 'RESONANT FREQUENCY',
    calc(110, 115, 420, [['Im(Z) = ωL − 1/ωC = 0', 'r1', 't', 16], ['ω₀L = 1/ω₀C ⟹ ω₀ = 1/√(LC)', 'r2', 'ta', 17], ['f₀ = 1/(2π√(LC))', 'r3', 't', 15], ['Ex 14.7：1/√(10<sup>−3</sup> × 0.4 × 10<sup>−6</sup>) = 50 krad/s', 'r4', 'tm', 14]], { k: 'cc', lh: 40 }),
    [{ sub: '<b>共振</b>：阻抗（轉移函數）的虛部 = 0。', on: 'cc r1' },
     { sub: '解出來 ω₀ = 1/√(LC)，跟 R 無關。', on: 'r2' },
     { sub: '換成 Hz 要除以 2π。', on: 'r3' },
     { sub: '謎題的電路：50 krad/s，就是題目調的那個頻率。', on: 'r4' }]);

  const S5 = sc('共振時發生什麼事', 'AT RESONANCE',
    chip(180, 125, 'Z = R（最小）', 'LC 串聯像一條短路線', 'c1', { fs: 14 }) + chip(460, 125, 'V 和 I 同相', '功率因數 = 1', 'c2', { fs: 14 }) +
    chip(180, 215, '電流最大', 'I = V<sub>m</sub>/R = 20/2 = 10 A', 'c3', { fs: 14, acc: true }) + chip(460, 215, 'L、C 電壓可以很大', '比電源還大', 'c4', { fs: 14 }),
    [{ sub: '虛部沒了，Z 只剩 R：串聯的 LC 像一條<b>短路線</b>。', on: 'c1' },
     { sub: '只剩電阻，電壓和電流<b>同相</b>，功率因數 1。', on: 'c2' },
     { sub: '|Z| 最小 → 電流最大：20 V ÷ 2 Ω = 10 A。', on: 'c3' },
     { sub: '還有一件怪事：L、C 上的電壓可以比電源大很多——等一下解謎。', on: 'c4' }]);

  const S6 = sc('掃頻率：電流的曲線', 'THE RESPONSE CURVE',
    axes(130, 280, 380, 160) + curve(130, 280, 380, 160, 4, 'cv') +
    g('top', '<path class="ln dsh" d="M130 120 H320"/>' + T(124, 124, 'V<sub>m</sub>/R', { cls: 'ta', fs: 12, a: 'end' }) + T(320, 298, 'ω₀', { cls: 'ta', fs: 13 })) +
    T(470, 160, '離 ω₀ 越遠，電流越小', { cls: 'tm', fs: 12, k: 'n' }),
    [{ sub: '電流大小 |I| = V<sub>m</sub>/√(R<sup>2</sup> + (ωL − 1/ωC)<sup>2</sup>)，對頻率畫出來：', on: 'cv' },
     { sub: '在 ω₀ 最高，剛好 V<sub>m</sub>/R。', on: 'top' },
     { sub: '往兩邊走，虛部變大，電流變小——一座山。', on: 'n' }]);

  const hp = (x0, y0, w, h) => { const Qv = 4, f = u => 1 / Math.sqrt(1 + Qv * Qv * Math.pow(u - 1 / u, 2)); const a = 1 / (2 * Qv), u1 = -a + Math.sqrt(a * a + 1), u2 = a + Math.sqrt(a * a + 1);
    return g('hp', '<path class="ln dsh" d="M' + x0 + ' ' + r1(y0 - 0.707 * h) + ' H' + (x0 + w) + '"/>' + T(x0 - 6, y0 - 0.707 * h + 4, '0.707', { cls: 'ta', fs: 11, a: 'end' }) +
      '<circle class="ta" cx="' + r1(x0 + w * u1 / 2) + '" cy="' + r1(y0 - 0.707 * h) + '" r="4.5"/><circle class="ta" cx="' + r1(x0 + w * u2 / 2) + '" cy="' + r1(y0 - 0.707 * h) + '" r="4.5"/>' +
      T(x0 + w * u1 / 2 - 4, y0 + 16, 'ω₁', { cls: 'ta', fs: 13, a: 'end' }) + T(x0 + w * u2 / 2 + 4, y0 + 16, 'ω₂', { cls: 'ta', fs: 13, a: 'start' })) +
      g('bw', '<path class="lna" d="M' + r1(x0 + w * u1 / 2) + ' ' + r1(y0 - 0.707 * h - 14) + ' H' + r1(x0 + w * u2 / 2) + '"/>' + T(x0 + w / 2, y0 - 0.707 * h - 20, 'B = ω₂ − ω₁', { cls: 'ta', fs: 13 })); };
  const S7 = sc('半功率頻率', 'HALF-POWER FREQUENCIES',
    axes(130, 280, 380, 160) + curve(130, 280, 380, 160, 4) + hp(130, 280, 380, 160),
    [{ sub: '功率 P = ½I<sup>2</sup>R。電流剩 0.707 倍時，功率剛好剩<b>一半</b>。', on: 'hp' },
     { sub: '山的兩邊各有一個這樣的頻率：ω₁、ω₂，叫<b>半功率頻率</b>（就是 −3 dB）。', on: '' },
     { sub: '兩個的距離叫<b>頻寬</b> B = ω₂ − ω₁：山有多寬。', on: 'bw' }]);

  const S8 = sc('頻寬怎麼算', 'BANDWIDTH',
    calc(110, 115, 420, [['令 |Z| = √2 R，解出 ω₁、ω₂', 'r1', 't', 15], ['ω₁,₂ = ∓R/2L + √((R/2L)<sup>2</sup> + 1/LC)', 'r2', 't', 15], ['B = ω₂ − ω₁ = R/L', 'r3', 'ta', 17], ['ω₀ = √(ω₁ω₂)（幾何平均）', 'r4', 'tm', 14], ['Ex 14.7：B = 2/10<sup>−3</sup> = 2 krad/s', 'r5', 'tm', 14]], { k: 'cc', lh: 36 }),
    [{ sub: '半功率 = 電流 ÷ √2 = 阻抗變 √2 倍。', on: 'cc r1' },
     { sub: '解二次方程得到兩個頻率（式 14.33）。', on: 'r2' },
     { sub: '相減：<b>B = R/L</b>（只適用串聯 RLC）。', on: 'r3' },
     { sub: '共振頻率是兩個半功率頻率的幾何平均。', on: 'r4' },
     { sub: '謎題的電路：B = 2 krad/s。', on: 'r5' }]);

  const S9 = sc('品質因數 Q：山有多尖', 'QUALITY FACTOR',
    axes(130, 280, 380, 160) + curve(130, 280, 380, 160, 1.2, 'q1', 'ln', 2) + curve(130, 280, 380, 160, 3, 'q2', 'ln', 2) + curve(130, 280, 380, 160, 10, 'q3') +
    T(470, 230, 'Q 小：寬、鈍', { cls: 'tm', fs: 12, k: 'q1' }) + T(345, 122, 'Q 大：窄、尖', { cls: 'ta', fs: 13, a: 'start', k: 'q3' }),
    [{ sub: '同樣的 ω₀，山可以很寬……', on: 'q1' },
     { sub: '也可以比較窄……', on: 'q2' },
     { sub: '或很尖。描述「多尖」的數字叫<b>品質因數 Q</b> = ω₀/B。Q 越大越挑頻率（選擇性越好）。', on: 'q3' }]);

  const S10 = sc('Q 的公式', 'Q FORMULAS',
    calc(110, 115, 420, [['Q = 2π × 儲存的能量 ÷ 每週期消耗的能量', 'r1', 't', 14], ['串聯：Q = ω₀L/R = 1/(ω₀CR)', 'r2', 'ta', 16], ['Q = ω₀/B', 'r3', 't', 16], ['Ex 14.7：50/2 = 25（Q ≥ 10：高 Q）', 'r4', 'tm', 14], ['高 Q：ω₁,₂ ≈ ω₀ ∓ B/2', 'r5', 'tm', 14]], { k: 'cc', lh: 36 }),
    [{ sub: 'Q 的定義：存的能量跟燒掉的能量比。L、C 存能，R 燒掉。', on: 'cc r1' },
     { sub: '串聯 RLC：Q = ω₀L/R。R 越小，Q 越大。', on: 'r2' },
     { sub: '也等於 ω₀/B。', on: 'r3' },
     { sub: '謎題的電路 Q = 25，是高 Q 電路（Q ≥ 10）。', on: 'r4' },
     { sub: '高 Q 時，兩個半功率頻率幾乎對稱，直接 ω₀ ∓ B/2。', on: 'r5' }]);

  const S11 = sc('先整理一下', 'SUMMARY SO FAR',
    calc(90, 115, 460, [['共振：虛部 = 0，ω₀ = 1/√(LC)', 'r1', 't', 15], ['半功率頻率 ω₁、ω₂：電流剩 0.707', 'r2', 't', 15], ['頻寬 B = ω₂ − ω₁（串聯 = R/L）', 'r3', 't', 15], ['Q = ω₀/B（串聯 = ω₀L/R）', 'r4', 't', 15], ['五個數字：ω₀、ω₁、ω₂、B、Q', 'r5', 'ta', 16]], { k: 'cc', lh: 36 }),
    [{ sub: '先整理一下。共振頻率：', on: 'cc r1' },
     { sub: '半功率頻率、頻寬：', on: 'r2 r3' },
     { sub: '品質因數：', on: 'r4' },
     { sub: '一個共振電路就用這<b>五個數字</b>描述。', on: 'r5' }]);

  /* 相量：V_R 沿實軸、V_L 往上、V_C 往下 */
  const ph = g('ph', '<path class="ln" d="M140 200 H520"/>' + Q.head(480, 200, 0, 'lna') + '<path class="lna" d="M160 200 H480" style="stroke-width:3"/>' + T(320, 222, 'V<sub>R</sub> = 20 V（= 電源）', { cls: 'ta', fs: 13 })) +
    g('vl', '<path class="ln" d="M200 196 V96" style="stroke-width:3"/>' + Q.head(200, 96, -90) + T(212, 110, 'V<sub>L</sub> = 500 V', { cls: 't', fs: 13, a: 'start' })) +
    g('vc', '<path class="ln" d="M240 204 V300" style="stroke-width:3"/>' + Q.head(240, 300, 90) + T(252, 292, 'V<sub>C</sub> = 500 V', { cls: 't', fs: 13, a: 'start' }));
  const S12 = sc('解謎：500 V 從哪來', 'SOLVING THE PUZZLE',
    ph + calc(380, 95, 230, [['I = 20/2 = 10 A', 'r1', 't', 13], ['|V<sub>L</sub>| = 10 × ω₀L = 10 × 50', 'r2', 't', 13], ['= 500 V = QV<sub>m</sub>', 'r3', 'ta', 15]], { k: 'cc', lh: 28 }),
    [{ sub: '共振時電流 10 A，電阻上剛好是全部的 20 V。', on: 'ph cc r1' },
     { sub: '電感上：10 A × ω₀L（50 Ω）= <b>500 V</b>，就是 Q × 電源。', on: 'vl r2 r3' },
     { sub: '電容上也是 500 V，但方向<b>相反</b>。兩個加起來 = 0，電源完全看不到它們。', on: 'vc' },
     { sub: '能量在 L 和 C 之間來回搬（像鞦韆的位能、動能），電源只要補電阻燒掉的那一點。', on: '' }]);

  const S13 = sc('並聯 RLC：對偶', 'PARALLEL RLC',
    par('ckt', 150) + calc(150, 290, 340, [['Y = 1/R + j(ωC − 1/ωL)', 'r1', 'ta', 15]], { k: 'cc', lh: 22 }),
    [{ sub: '把 R、L、C 改成並聯，用電流源推。', on: 'ckt' },
     { sub: '並聯看<b>導納</b>：Y = 1/R + j(ωC − 1/ωL)。虛部 = 0 一樣得到 ω₀ = 1/√(LC)。', on: 'cc r1' },
     { sub: '共振時 LC 並聯像<b>斷路</b>，電流全部走 R，電壓最大 = I<sub>m</sub>R。', on: '' }]);

  const row = (y, a, b, c, key, cls) => g(key, T(150, y, a, { cls: 'tm', fs: 14, a: 'end' }) + T(270, y, b, { cls: cls || 't', fs: 14 }) + T(460, y, c, { cls: cls || 't', fs: 14 }));
  const S14 = sc('串聯、並聯對照', 'SERIES VS PARALLEL',
    '<rect class="card" x="70" y="100" width="500" height="200" rx="12" filter="url(#st-sh)"/>' +
    row(130, '', '串聯', '並聯', 'r0', 'tm') + row(166, 'ω₀', '1/√(LC)', '1/√(LC)', 'r1') + row(202, 'Q', 'ω₀L/R', 'R/(ω₀L) = ω₀RC', 'r2', 'ta') +
    row(238, 'B', 'R/L', '1/RC', 'r3', 'ta') + row(274, '放大的', 'V<sub>L</sub> = V<sub>C</sub> = QV<sub>m</sub>', 'I<sub>L</sub> = I<sub>C</sub> = QI<sub>m</sub>', 'r4'),
    [{ sub: '並聯是串聯的<b>對偶</b>：R → 1/R、L ↔ C 互換。', on: 'r0 r1' },
     { sub: '並聯的 Q = R/(ω₀L)：R <b>越大</b>越尖（串聯剛好相反）。', on: 'r2' },
     { sub: '頻寬 B = 1/RC。', on: 'r3' },
     { sub: '串聯放大電壓、並聯放大電流（課本表 14.4）。', on: 'r4' }]);

  const S15 = sc('Example 14.8：超級尖', 'A VERY HIGH Q',
    calc(110, 115, 420, [['R = 8 kΩ、L = 0.2 mH、C = 8 μF', 'r1', 't', 14], ['ω₀ = 1/√(LC) = 25 krad/s', 'r2', 't', 15], ['Q = R/(ω₀L) = 8000/5 = 1600', 'r3', 'ta', 16], ['B = ω₀/Q = 15.6 rad/s', 'r4', 't', 15], ['ω₁,₂ = 25,000 ∓ 7.8 rad/s', 'r5', 'tm', 14]], { k: 'cc', lh: 36 }),
    [{ sub: 'Example 14.8：並聯 RLC。', on: 'cc r1' },
     { sub: '共振頻率 25 krad/s。', on: 'r2' },
     { sub: 'R 很大 → Q = 1600，超高！', on: 'r3' },
     { sub: '頻寬只有 15.6 rad/s，兩個半功率頻率差一點點。', on: 'r4 r5' }]);

  const S16 = sc('不是標準 RLC 呢？', 'OTHER RESONANT CIRCUITS',
    calc(110, 115, 420, [['定義不變：輸入的虛部 = 0', 'r1', 'ta', 16], ['Ex 14.9：Y = jω0.1 + 1/10 + 1/(2 + jω2)', 'r2', 't', 14], ['Im(Y) = 0.1ω − 2ω/(4 + 4ω<sup>2</sup>) = 0', 'r3', 't', 14], ['ω₀ = 2 rad/s（不是 1/√(LC) = 2.24）', 'r4', 'ta', 15]], { k: 'cc', lh: 38 }),
    [{ sub: '電感串了一顆電阻，就不是標準的並聯 RLC 了。', on: '' },
     { sub: '回到定義：<b>輸入阻抗（導納）的虛部 = 0</b>。', on: 'cc r1' },
     { sub: '寫出導納、有理化、令虛部 = 0。', on: 'r2 r3' },
     { sub: '得到 2 rad/s，跟 1/√(LC) 不一樣——公式不能亂套。', on: 'r4' }]);

  const S17 = sc('恍然大悟', 'GOT IT',
    chip(320, 112, '共振 = L、C 抵消', '只剩 R，電流最大 10 A', 'c1', { fs: 14 }) +
    chip(320, 172, '電感 500 V = Q × 20 V', '電容也 500 V，方向相反', 'c2', { fs: 14 }) +
    chip(320, 232, 'Q 越大越尖', '收音機靠它選台', 'c3', { fs: 14, acc: true }),
    [{ sub: '謎題解開：共振時 L、C 的電抗抵消，Z = R，電流 10 A。', on: 'c1' },
     { sub: '電感上 Q × 電源 = 500 V，電容上一樣大但反相，加起來是 0。', on: 'c2' },
     { sub: 'Q 越大，共振越尖、越會挑頻率。下一頁：用這個做濾波器。', on: 'c3' }]);

  window.__Story('#story', { id: 'ch14p3', title: 'CH14 PART 3 共振', after: '#sr', scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17] });
})();
