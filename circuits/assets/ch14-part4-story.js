/* ============================================================
   電路學 CH14 PART 4 —— 故事模式（14.7 被動濾波器、14.8 主動濾波器）
   謎題（課本 Example 14.11）：訊號裡混了 200 Hz 的雜訊，只准用一顆 150 Ω 加一個 L、一個 C，把它挖掉、其他頻率留下。
   答案：串聯共振、輸出取在 LC 上（帶拒）：B = R/L → L = 0.2387 H；ω₀ = 1/√(LC) → C = 2.653 μF。
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story || !window.__K12 || !window.__S13) return;
  const K = window.__K12, D = K.D, Q = window.__S13;
  const { g, T, calc, sc } = K;
  const { chip } = D;
  const W = Q.wire;
  const r1 = v => Math.round(v * 10) / 10;

  /* 對數橫軸的 |H| 曲線：fn(u)，u = ω/ω₀ 從 0.01 到 100 */
  const plot = (x0, y0, w, h, fn, key, ideal) => {
    let d = '', di = '';
    for (let i = 0; i <= 120; i++) { const lg = -2 + 4 * i / 120, u = Math.pow(10, lg); d += (i ? 'L' : 'M') + r1(x0 + w * i / 120) + ' ' + r1(y0 - fn(u) * h) + ' '; if (ideal) di += (i ? 'L' : 'M') + r1(x0 + w * i / 120) + ' ' + r1(y0 - ideal(u) * h) + ' '; }
    return g(key, '<path class="ln" d="M' + x0 + ' ' + (y0 - h - 8) + ' V' + y0 + ' H' + (x0 + w + 8) + '"/>' + (ideal ? '<path class="ln dsh" d="' + di + '" style="stroke-width:1.4;opacity:.6"/>' : '') + '<path class="lna" d="' + d + '" style="stroke-width:2.6"/>');
  };
  const lp = u => 1 / Math.hypot(1, u), hp = u => u / Math.hypot(1, u), bp = u => 1 / Math.hypot(1, 2 * (u - 1 / u)), bs = u => Math.abs(2 * (u - 1 / u)) / Math.hypot(1, 2 * (u - 1 / u));
  const mini = (x, y, fn, t, key, ideal) => plot(x, y, 120, 50, fn, key, ideal) + T(x + 60, y + 18, t, { cls: 't', fs: 13, k: key });
  /* RC 電路（輸出在 C 或 R） */
  const rc = (key, outC) => g(key, W('M120 150 H160 M220 150 H330 M120 270 H330 M120 150 V194 M120 226 V270') + K.src(120, 210, 16) + T(98, 214, 'v<sub>i</sub>', { cls: 't', fs: 13, a: 'end' }) +
    K.zbox(160, 150, 220, 150, outC ? 'R' : 'C', { fs: 13 }) + K.zbox(260, 150, 260, 270, outC ? 'C' : 'R', { fs: 13 }) +
    '<circle class="bgw" cx="330" cy="150" r="4"/><circle class="bgw" cx="330" cy="270" r="4"/>' + T(342, 214, 'v<sub>o</sub>', { cls: 'ta', fs: 14, a: 'start' }));
  const rlc = (key, outR) => g(key, W('M100 150 H130 M190 150 H210 M270 150 H290 M100 270 H360 M100 150 V194 M100 226 V270' + (outR ? ' M290 150 H360 M330 150 V180 M330 240 V270' : ' M290 150 H360')) + K.src(100, 210, 16) + T(78, 214, 'v<sub>i</sub>', { cls: 't', fs: 13, a: 'end' }) +
    (outR ? K.zbox(130, 150, 190, 150, 'L', { fs: 13 }) + K.zbox(210, 150, 270, 150, 'C', { fs: 13 }) + W('M270 150 H290') + K.zbox(330, 180, 330, 240, 'R', { fs: 13 })
      : K.zbox(130, 150, 190, 150, 'R', { fs: 13 }) + W('M190 150 H330 V160 M330 270 V260') + K.zbox(330, 160, 330, 210, 'C', { fs: 12 }) + K.zbox(330, 210, 330, 260, 'L', { fs: 12 })) +
    '<circle class="bgw" cx="360" cy="150" r="4"/><circle class="bgw" cx="360" cy="270" r="4"/>' + T(372, 214, 'v<sub>o</sub>', { cls: 'ta', fs: 14, a: 'start' }));

  const S0 = sc('把 200 Hz 挖掉', 'THE PUZZLE',
    plot(140, 235, 360, 110, u => 1, 'sig') + g('noise', '<path class="ln" d="M320 235 V112" style="stroke-width:5;opacity:.35"/>' + T(320, 106, '200 Hz 雜訊', { cls: 't', fs: 13 })) +
    calc(150, 250, 340, [['只給你：R = 150 Ω、一個 L、一個 C', 'r1', 'ta', 14]], { k: 'cc', lh: 22 }),
    [{ sub: '一段訊號裡，各種頻率都想要留下來……', on: 'sig' },
     { sub: '除了 200 Hz 這根討厭的雜訊。', on: 'noise' },
     { sub: '只准用一顆 150 Ω、一個電感、一個電容，頻寬 100 Hz。L、C 要選多少？（課本 Example 14.11）', on: 'cc r1' }]);

  const S1 = sc('先複習：串聯共振', 'RECAP: SERIES RESONANCE',
    calc(110, 120, 420, [['ω₀ = 1/√(LC)：L、C 電抗抵消', 'r1', 't', 15], ['共振時 LC 串聯 = 一條短路線', 'r2', 'ta', 16], ['B = R/L、Q = ω₀/B', 'r3', 't', 15]], { k: 'cc', lh: 40 }),
    [{ sub: 'PART 3：串聯 RLC 在 ω₀ 共振。', on: 'cc r1' },
     { sub: '共振時，LC 串聯看起來像一條<b>短路線</b>。', on: 'r2' },
     { sub: '頻寬 B = R/L。這兩件事等一下會用來解謎。', on: 'r3' }]);

  const S2 = sc('濾波器：頻率的篩子', 'WHAT IS A FILTER',
    g('sv', '<path class="ln" d="M220 150 L260 240 H380 L420 150" style="stroke-width:2"/>' + '<path class="ln dsh" d="M265 225 H375"/>' + T(320, 140, '各種頻率倒進去', { cls: 't', fs: 13 })) +
    chip(200, 285, '想要的頻率：通過', 'passband', 'c1', { fs: 13 }) + chip(450, 285, '不要的頻率：擋掉', 'stopband', 'c2', { fs: 13 }),
    [{ sub: '<b>濾波器</b>就像篩子：把各種頻率倒進去……', on: 'sv' },
     { sub: '想要的頻率漏下去（通帶）……', on: 'c1' },
     { sub: '不要的被擋住或削弱（截止帶）。收音機、電話、音響都靠它。', on: 'c2' }]);

  const idl = u => u < 1 ? 1 : 0, idh = u => u > 1 ? 1 : 0, idb = u => u > 0.7 && u < 1.4 ? 1 : 0, ids = u => u > 0.7 && u < 1.4 ? 0 : 1;
  const S3 = sc('四種濾波器', 'FOUR TYPES',
    mini(110, 170, idl, '低通 low-pass', 'a') + mini(400, 170, idh, '高通 high-pass', 'b') + mini(110, 280, idb, '帶通 band-pass', 'c') + mini(400, 280, ids, '帶拒 band-stop', 'd'),
    [{ sub: '<b>低通</b>：低頻過、高頻擋。', on: 'a' },
     { sub: '<b>高通</b>：反過來。', on: 'b' },
     { sub: '<b>帶通</b>：只讓中間一段過。', on: 'c' },
     { sub: '<b>帶拒</b>（陷波）：只擋中間一段——謎題要的就是這個。', on: 'd' }]);

  const S4 = sc('理想濾波器的三個值', 'TABLE 14.5',
    '<rect class="card" x="90" y="105" width="460" height="190" rx="12" filter="url(#st-sh)"/>' +
    [['', 'H(0)', 'H(∞)', 'H(ω<sub>c</sub>) 或 H(ω₀)', 'h', 'tm'], ['低通', '1', '0', '1/√2', 'r1', 't'], ['高通', '0', '1', '1/√2', 'r2', 't'], ['帶通', '0', '0', '1', 'r3', 't'], ['帶拒', '1', '1', '0', 'r4', 'ta']]
      .map((r, i) => g(r[4], T(150, 138 + i * 36, r[0], { cls: 'tm', fs: 14 }) + T(250, 138 + i * 36, r[1], { cls: r[5], fs: 14 }) + T(340, 138 + i * 36, r[2], { cls: r[5], fs: 14 }) + T(460, 138 + i * 36, r[3], { cls: r[5], fs: 14 }))).join(''),
    [{ sub: '判斷是哪一種：看 <b>ω = 0</b> 和 <b>ω → ∞</b> 的 H（課本表 14.5）。', on: 'h' },
     { sub: '低通、高通在截止頻率 ω<sub>c</sub> 是 1/√2（−3 dB）。', on: 'r1 r2' },
     { sub: '帶通在中心頻率 = 1，帶拒在中心頻率 = 0。', on: 'r3 r4' }]);

  const S5 = sc('低通：RC，輸出在 C', 'LOW-PASS',
    rc('ckt', true) + plot(410, 270, 170, 110, lp, 'cv') + T(495, 290, 'ω<sub>c</sub> = 1/RC', { cls: 'ta', fs: 13, k: 'f' }),
    [{ sub: '最簡單的低通：R 串 C，輸出拿電容兩端。', on: 'ckt' },
     { sub: '低頻：電容像斷路，輸入全部跑到輸出。高頻：電容像短路，輸出被拉成 0。', on: 'cv' },
     { sub: 'H = 1/(1 + jωRC)，截止頻率 ω<sub>c</sub> = 1/RC（就是 PART 1 的 Example 14.1）。', on: 'f' }]);

  const S6 = sc('截止頻率：−3 dB', 'CUTOFF FREQUENCY',
    calc(110, 120, 420, [['|H(ω<sub>c</sub>)| = 1/√2 = 0.707', 'r1', 'ta', 16], ['= −3 dB = 功率剩一半', 'r2', 't', 15], ['也叫 rolloff frequency', 'r3', 'tm', 14], ['低通讓 0 ～ ω<sub>c</sub> 通過', 'r4', 't', 15]], { k: 'cc', lh: 38 }),
    [{ sub: '<b>截止頻率</b>：|H| 掉到最大值的 0.707。', on: 'cc r1' },
     { sub: '也就是 −3 dB、功率剩一半——跟 PART 2、3 的轉角頻率、半功率頻率是同一件事。', on: 'r2 r3' },
     { sub: '低通濾波器讓直流到 ω<sub>c</sub> 這一段通過。', on: 'r4' }]);

  const S7 = sc('高通：RC，輸出在 R', 'HIGH-PASS',
    rc('ckt', false) + plot(410, 270, 170, 110, hp, 'cv') + T(495, 290, 'ω<sub>c</sub> = 1/RC', { cls: 'ta', fs: 13, k: 'f' }),
    [{ sub: '同樣 R、C，輸出改拿電阻兩端。', on: 'ckt' },
     { sub: '低頻：電容斷路，沒電流，電阻上 0。高頻：電容短路，全部到電阻。', on: 'cv' },
     { sub: 'H = jωRC/(1 + jωRC)，截止頻率一樣 1/RC。', on: 'f' }]);

  const S8 = sc('帶通：串聯 RLC，輸出在 R', 'BAND-PASS',
    rlc('ckt', true) + plot(430, 270, 160, 110, bp, 'cv') + T(510, 290, 'ω₀ = 1/√(LC)', { cls: 'ta', fs: 12, k: 'f' }),
    [{ sub: '串聯 RLC，輸出拿電阻兩端。', on: 'ckt' },
     { sub: '共振時 LC 短路，輸入全部到 R；離共振越遠，電流越小——就是 PART 3 的那座山。', on: 'cv' },
     { sub: '中心頻率 ω₀ = 1/√(LC)，頻寬、Q 都用 14.5 的公式。', on: 'f' }]);

  const S9 = sc('帶拒：輸出換到 LC 上', 'BAND-STOP',
    rlc('ckt', false) + plot(430, 270, 160, 110, bs, 'cv') + T(510, 290, '拒絕頻率 ω₀', { cls: 'ta', fs: 12, k: 'f' }),
    [{ sub: '同樣串聯 RLC，輸出改拿 <b>LC 兩端</b>。', on: 'ckt' },
     { sub: '共振時 LC 是短路線 → 上面電壓 = 0：那個頻率被<b>挖掉</b>！其他頻率幾乎全部通過。', on: 'cv' },
     { sub: 'ω₀ 叫拒絕頻率，B 叫拒絕頻寬。謎題的答案就在這裡。', on: 'f' }]);

  const S10 = sc('帶通 + 帶拒 = 1', 'THEY ADD UP TO ONE',
    calc(110, 125, 420, [['帶通：R / [R + j(ωL − 1/ωC)]', 'r1', 't', 15], ['帶拒：j(ωL − 1/ωC) / [R + j(ωL − 1/ωC)]', 'r2', 't', 15], ['相加 = 1（同一組 R、L、C）', 'r3', 'ta', 16]], { k: 'cc', lh: 40 }),
    [{ sub: '同一個串聯 RLC：輸出拿 R 是帶通……', on: 'cc r1' },
     { sub: '拿 LC 是帶拒。', on: 'r2' },
     { sub: '兩個轉移函數加起來剛好 = 1：一個是另一個的「剩下的部分」。', on: 'r3' }]);

  const S11 = sc('先整理一下', 'SUMMARY SO FAR',
    calc(80, 112, 480, [['低通：RC 輸出在 C（或 RL 輸出在 R），ω<sub>c</sub> = 1/RC', 'r1', 't', 14], ['高通：RC 輸出在 R（或 RL 輸出在 L），ω<sub>c</sub> = 1/RC', 'r2', 't', 14], ['帶通：串聯 RLC 輸出在 R，ω₀ = 1/√(LC)', 'r3', 't', 14], ['帶拒：串聯 RLC 輸出在 LC，ω₀ = 1/√(LC)', 'r4', 't', 14], ['被動濾波器的增益最多 = 1', 'r5', 'ta', 15]], { k: 'cc', lh: 36 }),
    [{ sub: '先整理一下。低通、高通：', on: 'cc r1 r2' },
     { sub: '帶通、帶拒：都是串聯 RLC，看輸出拿哪裡。', on: 'r3 r4' },
     { sub: '只用 R、L、C 做的叫<b>被動濾波器</b>，增益最多 1。', on: 'r5' }]);

  const S12 = sc('解謎：挖掉 200 Hz', 'SOLVING THE PUZZLE',
    rlc('ckt', false) + calc(410, 105, 210, [['B = 2π(100) = 200π', 'r1', 't', 13], ['L = R/B = 150/200π', 'r2', 't', 13], ['= 0.2387 H', 'r3', 'ta', 15], ['ω₀ = 2π(200) = 400π', 'r4', 't', 13], ['C = 1/(ω₀²L) = 2.653 μF', 'r5', 'ta', 14]], { k: 'cc', lh: 30 }),
    [{ sub: '用帶拒濾波器：串聯 RLC、輸出拿 LC。', on: 'ckt' },
     { sub: '頻寬 100 Hz → 200π rad/s；串聯 B = R/L → <b>L = 0.2387 H</b>。', on: 'cc r1 r2 r3' },
     { sub: '要擋 200 Hz → ω₀ = 400π；ω₀ = 1/√(LC) → <b>C = 2.653 μF</b>。挖好了！', on: 'r4 r5' }]);

  const S13 = sc('被動濾波器的三個缺點', 'LIMITS OF PASSIVE FILTERS',
    chip(320, 125, '增益最多 1', '被動元件不能加能量', 'c1', { fs: 14 }) + chip(320, 190, '電感又大又貴', '還不好做進 IC', 'c2', { fs: 14 }) + chip(320, 255, '音頻以下表現差', '低於 300 Hz～3 kHz', 'c3', { fs: 14 }),
    [{ sub: '被動濾波器有三個缺點：一、不能放大。', on: 'c1' },
     { sub: '二、電感又大又貴。', on: 'c2' },
     { sub: '三、低頻表現差。解法：加一顆運算放大器——<b>主動濾波器</b>。', on: 'c3' }]);

  const S14 = sc('主動低通', 'ACTIVE LOW-PASS',
    calc(90, 115, 460, [['反相放大器：H = −Z<sub>f</sub>/Z<sub>i</sub>', 'r1', 't', 15], ['Z<sub>i</sub> = R<sub>i</sub>、Z<sub>f</sub> = R<sub>f</sub> ∥ C<sub>f</sub>', 'r2', 't', 15], ['H = −(R<sub>f</sub>/R<sub>i</sub>) · 1/(1 + jωC<sub>f</sub>R<sub>f</sub>)', 'r3', 'ta', 15], ['直流增益 −R<sub>f</sub>/R<sub>i</sub>、ω<sub>c</sub> = 1/R<sub>f</sub>C<sub>f</sub>', 'r4', 't', 15]], { k: 'cc', lh: 38 }),
    [{ sub: 'CH5 的反相放大器：增益 = −Z<sub>f</sub>/Z<sub>i</sub>。', on: 'cc r1' },
     { sub: '回授換成 R<sub>f</sub> 並聯 C<sub>f</sub>。', on: 'r2' },
     { sub: '跟 RC 低通長一樣，只是前面多一個增益 R<sub>f</sub>/R<sub>i</sub>——可以比 1 大！', on: 'r3' },
     { sub: '截止頻率 1/R<sub>f</sub>C<sub>f</sub>，跟 R<sub>i</sub> 無關。', on: 'r4' }]);

  const S15 = sc('主動高通', 'ACTIVE HIGH-PASS',
    calc(90, 115, 460, [['Z<sub>i</sub> = R<sub>i</sub> + 1/jωC<sub>i</sub>、Z<sub>f</sub> = R<sub>f</sub>', 'r1', 't', 15], ['H = −jωC<sub>i</sub>R<sub>f</sub>/(1 + jωC<sub>i</sub>R<sub>i</sub>)', 'r2', 'ta', 15], ['高頻增益 −R<sub>f</sub>/R<sub>i</sub>、ω<sub>c</sub> = 1/R<sub>i</sub>C<sub>i</sub>', 'r3', 't', 15]], { k: 'cc', lh: 40 }),
    [{ sub: '電容改放在輸入那邊，跟 R<sub>i</sub> 串聯。', on: 'cc r1' },
     { sub: '低頻電容斷路、增益 0；高頻電容短路、增益 −R<sub>f</sub>/R<sub>i</sub>。', on: 'r2' },
     { sub: '截止頻率 1/R<sub>i</sub>C<sub>i</sub>。', on: 'r3' }]);

  const blk = (x, y, t, key) => g(key, '<rect class="bgw" x="' + x + '" y="' + y + '" width="104" height="44" rx="8"/>' + T(x + 52, y + 27, t, { cls: 't', fs: 13 }));
  const S16 = sc('主動帶通、帶拒：拼起來', 'CASCADE AND SUM',
    blk(60, 120, '低通（ω₂）', 'b1') + blk(200, 120, '高通（ω₁）', 'b2') + blk(340, 120, '反相器（K）', 'b3') + g('a1', W('M164 142 H200 M304 142 H340 M444 142 H480') + Q.head(200, 142, 0) + Q.head(340, 142, 0) + Q.head(480, 142, 0) + T(540, 147, '帶通', { cls: 'ta', fs: 15 })) +
    blk(130, 210, '低通（ω₁）', 'c1') + blk(130, 266, '高通（ω₂）', 'c2') + blk(330, 238, '加法器', 'c3') + g('a2', W('M234 232 H290 V250 H330 M234 288 H290 V270 H330 M434 260 H480') + Q.head(480, 260, 0) + T(540, 265, '帶拒', { cls: 'ta', fs: 15 })),
    [{ sub: '<b>帶通</b> = 低通、高通、反相器<b>串接</b>：高通設下截止 ω₁、低通設上截止 ω₂。', on: 'b1 b2 b3 a1' },
     { sub: '通帶增益 K = (R<sub>f</sub>/R<sub>i</sub>)·ω₂/(ω₁ + ω₂)。', on: '' },
     { sub: '<b>帶拒</b> = 低通、高通<b>並聯</b>再相加：低通管 ω₁ 以下、高通管 ω₂ 以上，中間挖空。', on: 'c1 c2 c3 a2' }]);

  const S17 = sc('Example 14.12：設計一個', 'DESIGN IT',
    calc(110, 115, 420, [['直流增益 4、轉角 500 Hz', 'r1', 't', 15], ['兩個方程、三個未知數 → 先選 C<sub>f</sub> = 0.2 μF', 'r2', 't', 14], ['R<sub>f</sub> = 1/(2π × 500 × 0.2μ) = 1.59 kΩ', 'r3', 'ta', 15], ['R<sub>i</sub> = R<sub>f</sub>/4 = 397.5 Ω', 'r4', 'ta', 15]], { k: 'cc', lh: 38 }),
    [{ sub: '課本 Example 14.12：設計主動低通，直流增益 4、轉角 500 Hz。', on: 'cc r1' },
     { sub: '條件只有兩個，未知數三個：先挑一顆好買的電容。', on: 'r2' },
     { sub: '轉角頻率決定 R<sub>f</sub>……', on: 'r3' },
     { sub: '增益決定 R<sub>i</sub>。實際就買 1.6 kΩ 和 400 Ω。', on: 'r4' }]);

  const S18 = sc('恍然大悟', 'GOT IT',
    chip(320, 112, '200 Hz 挖掉了', '串聯 RLC、輸出拿 LC = 帶拒', 'c1', { fs: 14 }) +
    chip(320, 172, 'L = R/B、C = 1/(ω₀²L)', '0.2387 H、2.653 μF', 'c2', { fs: 14 }) +
    chip(320, 232, '要放大就用主動濾波器', 'op amp + R + C，不用電感', 'c3', { fs: 14, acc: true }),
    [{ sub: '謎題解開：共振時 LC 短路，輸出拿 LC 就把 ω₀ 挖掉。', on: 'c1' },
     { sub: '頻寬決定 L、中心頻率決定 C。', on: 'c2' },
     { sub: '要放大就換主動濾波器。下一頁：尺度變換、應用。', on: 'c3' }]);

  window.__Story('#story', { id: 'ch14p4', title: 'CH14 PART 4 濾波器', after: '#pf', scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18] });
})();
