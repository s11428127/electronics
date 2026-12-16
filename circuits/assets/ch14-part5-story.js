/* ============================================================
   電路學 CH14 PART 5 —— 故事模式（14.9 尺度變換、14.12 應用）
   謎題（課本 Example 14.14）：書上的濾波器用 0.765 F、1.848 H、1 Ω —— 法拉級的電容根本買不到，怎麼變成 10 kΩ、50 kHz 的真電路？
   答案：大小尺度 K_m = 10⁴、頻率尺度 K_f = π × 10⁵：R′ = K_mR、L′ = (K_m/K_f)L、C′ = C/(K_mK_f) → 58.82 mH、24.35 mH、243.5 pF、588.2 pF。
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story || !window.__K12 || !window.__S13) return;
  const K = window.__K12, D = K.D, Q = window.__S13;
  const { g, T, calc, sc } = K;
  const { chip } = D;
  const W = Q.wire;
  const r1 = v => Math.round(v * 10) / 10;

  /* 梯形電路（盒子版） */
  const lad = (key, v) => g(key, W('M70 150 H90 M140 150 H170 M230 150 H330 M390 150 H470 M70 270 H470 M70 150 V194 M70 226 V270') + K.src(70, 210, 15) +
    K.zbox(90, 150, 140, 150, v[0], { fs: 11 }) + K.zbox(170, 150, 230, 150, v[1], { fs: 11 }) + K.zbox(330, 150, 390, 150, v[2], { fs: 11 }) +
    W('M150 150 V180 M150 240 V270 M280 150 V180 M280 240 V270 M430 150 V180 M430 240 V270') + K.zbox(150, 180, 150, 240, v[3], { fs: 11 }) + K.zbox(280, 180, 280, 240, v[4], { fs: 11 }) + K.zbox(430, 180, 430, 240, v[5], { fs: 11 }));
  const bw = (x0, y0, w, h, sh, key, cls) => { let d = ''; for (let i = 0; i <= 100; i++) { const lg = -1 + 3 * i / 100, u = Math.pow(10, lg - sh); d += (i ? 'L' : 'M') + r1(x0 + w * i / 100) + ' ' + r1(y0 - h / Math.sqrt(1 + Math.pow(u, 8))) + ' '; } return '<path class="' + (cls || 'lna') + '" data-k="' + key + '" d="' + d + '" style="stroke-width:2.4"/>'; };
  const blk = (x, y, w, t, key, acc) => g(key, '<rect class="bgw" x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="7"/>' + T(x + w / 2, y + 25, t, { cls: acc ? 'ta' : 't', fs: 12 }));

  const S0 = sc('0.765 法拉的電容？', 'THE PUZZLE',
    lad('ckt', ['1 Ω', '1.848 H', '0.765 H', '0.765 F', '1.848 F', '1 Ω']) + T(320, 300, '課本表格給的「正規化」Butterworth 低通，ω<sub>c</sub> = 1 rad/s', { cls: 'tm', fs: 12, k: 'n' }),
    [{ sub: '課本 Example 14.14：一個四階 Butterworth 低通濾波器。', on: 'ckt' },
     { sub: '元件是 1 Ω、1.848 H、0.765 F……截止頻率 1 rad/s。', on: 'n' },
     { sub: '0.765 <b>法拉</b>的電容像一顆汽水罐，而且我們要的是 50 kHz、10 kΩ 的濾波器。怎麼辦？', on: '' }]);

  const S1 = sc('先複習：三種阻抗', 'RECAP: IMPEDANCES',
    calc(130, 120, 380, [['Z<sub>R</sub> = R', 'r1', 't', 16], ['Z<sub>L</sub> = jωL', 'r2', 't', 16], ['Z<sub>C</sub> = 1/(jωC)', 'r3', 't', 16], ['電路的行為只看「阻抗」', 'r4', 'ta', 15]], { k: 'cc', lh: 38 }),
    [{ sub: '電阻的阻抗就是 R。', on: 'cc r1' },
     { sub: '電感、電容的阻抗跟頻率有關。', on: 'r2 r3' },
     { sub: '只要每個元件的阻抗比例不變，電路的轉移函數就一樣。這就是縮放的祕密。', on: 'r4' }]);

  const S2 = sc('比喻：食譜加倍、錄音快轉', 'ANALOGY',
    chip(200, 150, '食譜 × 10 人份', '每樣材料都乘 10，味道不變', 'c1', { fs: 14 }) + chip(450, 150, '錄音帶快轉 2 倍', '旋律一樣，音調全部變高', 'c2', { fs: 14 }) +
    chip(200, 240, '→ 大小尺度', '阻抗全部 × K<sub>m</sub>', 'c3', { fs: 13, acc: true }) + chip(450, 240, '→ 頻率尺度', '頻率全部 × K<sub>f</sub>', 'c4', { fs: 13, acc: true }),
    [{ sub: '食譜要煮 10 人份：每樣材料都乘 10，味道不變。', on: 'c1' },
     { sub: '錄音快轉兩倍：旋律一樣，只是整個音調往上搬。', on: 'c2' },
     { sub: '電路也有這兩招：<b>大小尺度</b>（阻抗全部放大）和<b>頻率尺度</b>（頻率全部搬家）。', on: 'c3 c4' }]);

  const S3 = sc('大小尺度 K<sub>m</sub>', 'MAGNITUDE SCALING',
    calc(100, 112, 440, [['每個阻抗 × K<sub>m</sub>，頻率不變', 'r1', 't', 15], ['R′ = K<sub>m</sub>R', 'r2', 'ta', 16], ['L′ = K<sub>m</sub>L（jωL × K<sub>m</sub>）', 'r3', 'ta', 16], ['C′ = C/K<sub>m</sub>（1/jωC × K<sub>m</sub> → C 要除）', 'r4', 'ta', 16], ['ω₀、Q、B 都不變', 'r5', 'tm', 14]], { k: 'cc', lh: 36 }),
    [{ sub: '大小尺度：每個元件的阻抗都乘 K<sub>m</sub>，頻率不動。', on: 'cc r1' },
     { sub: '電阻、電感直接乘。', on: 'r2 r3' },
     { sub: '電容在分母，阻抗要變大，C 反而要<b>除</b>以 K<sub>m</sub>。', on: 'r4' },
     { sub: 'ω₀ = 1/√(K<sub>m</sub>L · C/K<sub>m</sub>) 不變；電壓增益這種無單位的轉移函數也不變。', on: 'r5' }]);

  const S4 = sc('頻率尺度 K<sub>f</sub>', 'FREQUENCY SCALING',
    '<path class="ln" d="M110 260 H540 M110 260 V110"/>' + bw(110, 260, 430, 130, 0, 'o', 'ln') + bw(110, 260, 430, 130, 1.3, 'n') + T(150, 128, '原型', { cls: 'ts', fs: 12, k: 'o' }) + T(470, 128, '× K<sub>f</sub>：整條搬到右邊', { cls: 'ta', fs: 13, k: 'n' }) +
    calc(150, 285, 340, [['L′ = L/K<sub>f</sub>、C′ = C/K<sub>f</sub>、R 不變', 'r1', 'ta', 13]], { k: 'cc', lh: 20 }),
    [{ sub: '原本的頻率響應（截止在 1 rad/s）。', on: 'o' },
     { sub: '頻率尺度：把整條曲線沿頻率軸搬到 K<sub>f</sub> 倍的地方，但每個頻率點的阻抗要跟原來一樣。', on: 'n' },
     { sub: 'jωL：ω 變 K<sub>f</sub> 倍，L 就要除以 K<sub>f</sub>；電容同理。電阻不用動。', on: 'cc r1' }]);

  const S5 = sc('頻率尺度後什麼變了', 'WHAT CHANGES',
    calc(110, 120, 420, [['ω₀′ = K<sub>f</sub>ω₀', 'r1', 't', 16], ['B′ = K<sub>f</sub>B', 'r2', 't', 16], ['Q′ = Q（不變）', 'r3', 'ta', 16], ['曲線形狀完全一樣', 'r4', 'tm', 14]], { k: 'cc', lh: 38 }),
    [{ sub: '共振頻率、頻寬都跟著乘 K<sub>f</sub>。', on: 'cc r1 r2' },
     { sub: '品質因數 Q = ω₀/B：上下都乘 K<sub>f</sub>，<b>不變</b>。', on: 'r3' },
     { sub: '曲線形狀完全一樣，只是換了頻率的刻度。', on: 'r4' }]);

  const S6 = sc('兩招一起用', 'BOTH AT ONCE',
    calc(110, 120, 420, [['R′ = K<sub>m</sub>R', 'r1', 'ta', 17], ['L′ = (K<sub>m</sub>/K<sub>f</sub>)L', 'r2', 'ta', 17], ['C′ = C/(K<sub>m</sub>K<sub>f</sub>)', 'r3', 'ta', 17], ['ω′ = K<sub>f</sub>ω', 'r4', 't', 16]], { k: 'cc', lh: 40 }),
    [{ sub: '同時做大小和頻率尺度（式 14.86）：', on: 'cc r1' },
     { sub: '電感：大小乘、頻率除。', on: 'r2' },
     { sub: '電容：兩個都除。', on: 'r3' },
     { sub: '頻率乘 K<sub>f</sub>。只要其中一種就把另一個設 1。', on: 'r4' }]);

  const S7 = sc('先整理一下', 'SUMMARY SO FAR',
    '<rect class="card" x="80" y="105" width="480" height="190" rx="12" filter="url(#st-sh)"/>' +
    [['', '大小 K<sub>m</sub>', '頻率 K<sub>f</sub>', 'h', 'tm'], ['R', '× K<sub>m</sub>', '不變', 'r1', 't'], ['L', '× K<sub>m</sub>', '÷ K<sub>f</sub>', 'r2', 't'], ['C', '÷ K<sub>m</sub>', '÷ K<sub>f</sub>', 'r3', 't'], ['ω₀、B', '不變', '× K<sub>f</sub>', 'r4', 't'], ['Q', '不變', '不變', 'r5', 'ta']]
      .map((r, i) => g(r[3], T(170, 134 + i * 31, r[0], { cls: 'tm', fs: 14 }) + T(320, 134 + i * 31, r[1], { cls: r[4], fs: 14 }) + T(460, 134 + i * 31, r[2], { cls: r[4], fs: 14 }))).join(''),
    [{ sub: '先整理一下。', on: 'h' },
     { sub: '三種元件怎麼變：', on: 'r1 r2 r3' },
     { sub: '頻率相關的量只跟 K<sub>f</sub> 有關；Q 兩招都不變（Review Question 14.8）。', on: 'r4 r5' }]);

  const S8 = sc('解謎：變成真的電路', 'SOLVING THE PUZZLE',
    lad('ckt', ['10 kΩ', '58.82 mH', '24.35 mH', '243.5 pF', '588.2 pF', '10 kΩ']),
    [{ sub: '截止頻率 1 → 2π × 50 k rad/s：K<sub>f</sub> = π × 10<sup>5</sup>；1 Ω → 10 kΩ：K<sub>m</sub> = 10<sup>4</sup>。', on: '' },
     { sub: '電感 × K<sub>m</sub>/K<sub>f</sub>、電容 ÷ K<sub>m</sub>K<sub>f</sub>：', on: 'ckt' },
     { sub: '全部變成買得到的值：58.82 mH、24.35 mH、243.5 pF、588.2 pF。形狀一樣，搬到 50 kHz。', on: '' }]);

  const S9 = sc('應用 1：收音機選台', 'RADIO RECEIVER',
    chip(320, 120, '天線同時收到上千個電台', '540～1600 kHz（AM）', 'c1', { fs: 14 }) + chip(320, 190, '共振電路（帶通）只挑一個', '轉旋鈕 = 改可變電容 C', 'c2', { fs: 14, acc: true }) + chip(320, 260, 'Example 14.17：L = 1 μH', 'C = 9.9 ～ 86.9 nF', 'c3', { fs: 14 }),
    [{ sub: '第一個應用：收音機。天線收到的是上千個電台混在一起。', on: 'c1' },
     { sub: '用 PART 3 的共振電路當帶通，只讓一個頻率過。轉旋鈕就是在改電容。', on: 'c2' },
     { sub: 'L = 1 μH：C = 1/(4π²f₀²L)，540 kHz 要 86.9 nF、1600 kHz 要 9.9 nF。', on: 'c3' }]);

  const S10 = sc('超外差：先轉成 455 kHz', 'SUPERHETERODYNE',
    blk(40, 130, 100, 'RF 放大 800 kHz', 'b1') + blk(170, 130, 90, '混頻器', 'b2') + blk(290, 130, 110, 'IF 放大 455 kHz', 'b3', true) + blk(430, 130, 80, '檢波', 'b4') + blk(535, 130, 80, '音訊放大', 'b5') +
    blk(160, 215, 110, '本地振盪 1255 kHz', 'b6') + g('ar', W('M140 150 H170 M260 150 H290 M400 150 H430 M510 150 H535 M215 215 V170') + Q.head(170, 150, 0) + Q.head(290, 150, 0) + Q.head(430, 150, 0) + Q.head(535, 150, 0) + Q.head(215, 170, -90)) +
    T(320, 290, '1255 − 800 = 455 kHz：不管選哪台，後面都是 455 kHz', { cls: 'ta', fs: 13, k: 'n' }),
    [{ sub: '實際的 AM 收音機叫<b>超外差</b>（課本圖 14.62）。選到的 800 kHz 先放大……', on: 'b1 b2 b3 b4 b5 b6 ar' },
     { sub: '跟本地振盪器的 1255 kHz 混頻，得到和、差頻率。', on: '' },
     { sub: '只取差頻 455 kHz（中頻 IF）放大。換台時本地振盪跟著調（同軸可變電容），IF 永遠 455 kHz。', on: 'n' },
     { sub: '最後檢波取出聲音、放大推喇叭。', on: '' }]);

  const key = (x, y, t, k) => g(k, '<rect class="bgw" x="' + (x - 22) + '" y="' + (y - 16) + '" width="44" height="32" rx="6"/>' + T(x, y + 6, t, { cls: 't', fs: 15 }));
  const pad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((t, i) => key(250 + (i % 3) * 60, 120 + Math.floor(i / 3) * 42, t, i === 5 ? 'k6' : 'kp')).join('') +
    ['697', '770', '852', '941'].map((f, i) => T(205, 126 + i * 42, f + ' Hz', { cls: i === 1 ? 'ta' : 'ts', fs: 12, a: 'end' })).join('') + ['1209', '1336', '1477'].map((f, i) => T(250 + i * 60, 300, f, { cls: i === 2 ? 'ta' : 'ts', fs: 12 })).join('');
  const S11 = sc('應用 2：按鍵電話', 'TOUCH-TONE TELEPHONE',
    pad + chip(510, 190, '按 6', '770 Hz + 1477 Hz', 'c1', { fs: 14, acc: true }),
    [{ sub: '第二個應用：按鍵電話。12 顆鍵排成 4 列 3 行。', on: 'kp k6' },
     { sub: '每一列一個低頻（697～941 Hz）、每一行一個高頻（1209～1477 Hz）。', on: '' },
     { sub: '按一顆鍵 = 同時送出兩個弦波。按 6：770 Hz + 1477 Hz。', on: 'c1' }]);

  const S12 = sc('電話局怎麼聽出你按哪顆', 'DETECTION',
    blk(50, 165, 70, '放大', 'a') + blk(160, 115, 80, '低通 LP', 'lp') + blk(160, 215, 80, '高通 HP', 'hp') + blk(290, 100, 150, 'BP1～BP4（帶通）', 'b1', true) + blk(290, 230, 150, 'BP5～BP7（帶通）', 'b2', true) + blk(480, 165, 100, '偵測器', 'd') +
    g('ar', W('M120 185 H140 V135 H160 M140 185 V235 H160 M240 135 H265 V120 H290 M240 235 H265 V250 H290 M440 120 H460 V185 H480 M440 250 H460 V185')),
    [{ sub: '電話局收到兩個音混在一起，先放大。', on: 'a' },
     { sub: '低通、高通把低頻群和高頻群分開。', on: 'lp hp' },
     { sub: '再用七個<b>帶通濾波器</b>，每個只讓一個音過。', on: 'b1 b2 ar' },
     { sub: '哪兩個偵測器有輸出，就知道你按哪顆鍵。', on: 'd' }]);

  const S13 = sc('Example 14.18：設計 BP2', 'DESIGN BP2',
    calc(110, 115, 420, [['BP2 中心 770 Hz，鄰居 697 和 852 Hz', 'r1', 't', 15], ['B = 2π(852 − 697) = 973.89 rad/s', 'r2', 't', 15], ['L = R/B = 600/973.89 = 0.616 H', 'r3', 'ta', 16], ['C = 1/(4π² × 770² × 0.616) = 69.36 nF', 'r4', 'ta', 16]], { k: 'cc', lh: 38 }),
    [{ sub: '電話電路標準用 600 Ω。BP2 要讓 770 Hz 過、擋掉隔壁兩個音。', on: 'cc r1' },
     { sub: '頻寬取兩個鄰居之間：973.89 rad/s。', on: 'r2' },
     { sub: '串聯 RLC：L = R/B……', on: 'r3' },
     { sub: '……C = 1/(ω₀²L)。就是 PART 4 帶通設計的套路。', on: 'r4' }]);

  const S14 = sc('應用 3：分頻網路', 'CROSSOVER NETWORK',
    g('ckt', W('M90 150 H130 M190 150 H230 V185 M230 245 V270 M90 270 H430 M110 150 V110 H310 M370 110 H430 V185 M430 245 V270 M90 150 V194 M90 226 V270') + K.src(90, 210, 15) +
      K.zbox(130, 150, 190, 150, 'C', { fs: 12 }) + K.zbox(230, 185, 230, 245, 'R₁', { fs: 12 }) + K.zbox(310, 110, 370, 110, 'L', { fs: 12 }) + K.zbox(430, 185, 430, 245, 'R₂', { fs: 12 }) +
      T(255, 300, 'tweeter（高音）', { cls: 't', fs: 12 }) + T(440, 300, 'woofer（低音）', { cls: 't', fs: 12 })) +
    chip(540, 160, '上：RC 高通', 'H₁ = jωR₁C/(1 + jωR₁C)', 'c1', { fs: 12 }) + chip(540, 230, '下：RL 低通', 'H₂ = R₂/(R₂ + jωL)', 'c2', { fs: 12 }),
    [{ sub: '第三個應用：音響的<b>分頻網路</b>。一個喇叭很難把低音、高音都放好。', on: 'ckt' },
     { sub: '上面那路 C 串高音喇叭：高通，只讓高頻過。', on: 'c1' },
     { sub: '下面那路 L 串低音喇叭：低通，只讓低頻過。兩個截止頻率設成一樣，叫分頻點。', on: 'c2' }]);

  const S15 = sc('Example 14.19：分頻點 2.5 kHz', 'DESIGN THE CROSSOVER',
    calc(110, 120, 420, [['喇叭都當 6 Ω、分頻點 2.5 kHz', 'r1', 't', 15], ['高通：C = 1/(2πf<sub>c</sub>R₁) = 10.61 μF', 'r2', 'ta', 16], ['低通：L = R₂/(2πf<sub>c</sub>) = 382 μH', 'r3', 'ta', 16]], { k: 'cc', lh: 40 }),
    [{ sub: '課本 Example 14.19：喇叭都當成 6 Ω 的電阻。', on: 'cc r1' },
     { sub: '高通 ω<sub>c</sub> = 1/R₁C → C = 10.61 μF。', on: 'r2' },
     { sub: '低通 ω<sub>c</sub> = R₂/L → L = 382 μH。', on: 'r3' }]);

  const S16 = sc('恍然大悟', 'GOT IT',
    chip(320, 112, '0.765 F → 243.5 pF', 'K<sub>m</sub> = 10<sup>4</sup>、K<sub>f</sub> = π × 10<sup>5</sup>', 'c1', { fs: 14 }) +
    chip(320, 172, '先用好算的數字設計', '再縮放成買得到的元件', 'c2', { fs: 14 }) +
    chip(320, 232, '共振＋濾波器到處都是', '收音機、電話、音響', 'c3', { fs: 14, acc: true }),
    [{ sub: '謎題解開：大小、頻率兩個尺度一起用，法拉級的電容變成 pF 級。', on: 'c1' },
     { sub: '設計時用 1 Ω、1 rad/s 好算，最後再縮放。', on: 'c2' },
     { sub: 'CH14 讀完了！去章末題刷題吧。', on: 'c3' }]);

  window.__Story('#story', { id: 'ch14p5', title: 'CH14 PART 5 尺度變換與應用', after: '#scl', scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16] });
})();
