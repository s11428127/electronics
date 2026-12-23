/* ============================================================
   電子學 CH4 PART 2 觀念填充題（自編練習，不用計算；只考講義 4-29～4-74 與 12/22、12/23 板書寫過的內容）
   每一小節 8 題。選項正解寫在第一個，hw.js 會打亂；選項不能有標籤、底線。
   用法：<div class="hw-list" data-bank="__CH42C" data-sec="avrio"></div>
   ============================================================ */
(function () {
  'use strict';
  const P = 'ch4-part2.html';
  const S = o => ({ o, a: 0 });
  const items = [];
  const NO = { config: '02', cs: '03', avrio: '04', ex1222: '05', ex43: '06', bias: '07', rs: '08' };
  const sub = s => s.replace(/(^|[^A-Za-z])([A-Za-zγλ])_([A-Za-z0-9]+(?:\(sat\))?)/g, '$1$2<sub>$3</sub>');
  const C = (sec, n, title, q, en, b, ex, how) =>
    items.push({ id: 'c42' + sec + '-' + n, kind: 'cf', sec, no: NO[sec] + '-' + n, how: !!how, link: P + '#' + sec, title: sub(title), q: sub(q), en: sub(en), b: b.map(x => ({ o: x.o.map(o => o.replace(/_/g, '')), a: x.a })), ex: sub(ex) });

  /* ═════════ 02 三種組態、放大器模型 ═════════ */
  C('config', 1, '怎麼分組態', '三種基本組態是看哪一隻腳當 {0} 來分。', 'The three basic configurations depend on which terminal is used as ___.',
    [S(['訊號接地', '輸入', '電源', '偏壓點'])], '投影片 4-29：depending on which of the three transistor terminals is used as signal ground。');
  C('config', 2, 'CS', '共源極放大器：訊號從 G 進、從 {0} 出。', 'Common-source: signal in at G, out at ___.',
    [S(['D', 'S', 'G', 'B'])], 'S 接地，輸出從汲極拿。');
  C('config', 3, 'CD 別名', '共汲極放大器又叫 {0}。', 'The common-drain amplifier is also called the ___.',
    [S(['源極隨耦器', '電流鏡', '反相器', '疊接放大器'])], '投影片 4-29：Common Drain（Source Follower）。');
  C('config', 4, 'CG', '共閘極放大器：訊號從 {0} 進、從 D 出。', 'Common-gate: signal in at ___, out at D.',
    [S(['S', 'G', 'D', 'B'])], 'G 接地。');
  C('config', 5, '電壓放大器輸入端', '電壓放大器模型：輸入阻抗越 {0} 越好（R_in ≫ R_s）。', 'Voltage amplifier model: the input resistance should be as ___ as possible (R_in ≫ R_s).',
    [S(['大', '小', '接近 R_s', '接近 0'])], '投影片 4-30：串聯分壓，大的那顆拿到大部分電壓。');
  C('config', 6, '電壓放大器輸出端', '電壓放大器模型：輸出阻抗越 {0} 越好（R_out ≪ R_L）。', 'Voltage amplifier model: the output resistance should be as ___ as possible (R_out ≪ R_L).',
    [S(['小', '大', '接近 R_L', '接近 ∞'])], '投影片 4-30。');
  C('config', 7, '電流放大器', '電流放大器模型：輸入阻抗越小越好（R_i ≪ R_S），輸出阻抗越 {0} 越好（R_o ≫ R_L）。', 'Current amplifier model: R_i ≪ R_S, and the output resistance should be as ___ as possible (R_o ≫ R_L).',
    [S(['大', '小', '接近 R_S', '接近 0'])], '投影片 4-31：並聯分流，小的那顆搶到電流。');
  C('config', 8, '偏壓方式', 'Topics：IC 中的偏壓採 {0}（用電晶體形成電阻）。', 'Topics: in ICs the bias uses ___ (transistors acting as resistors).',
    [S(['全電晶體式偏壓', '電阻分壓', '電池', '電感'])], '投影片 4-32：電阻式偏壓設計；IC 中採全電晶體式偏壓。');

  /* ═════════ 03 耦合電容、負載效應 ═════════ */
  C('cs', 1, 'R_Si', 'Fig 4.14 中，R_Si 是 {0}。', 'In Fig 4.14, R_Si is the ___.',
    [S(['訊號源內阻', '汲極電阻', '偏壓電阻', '負載'])], '投影片 4-33：R_Si 為信號內阻。');
  C('cs', 2, '耦合電容', '耦合電容 C_C1：耦合交流、{0}。', 'Coupling capacitor C_C1: couples ac and ___.',
    [S(['隔離直流', '隔離交流', '放大直流', '產生偏壓'])], '投影片 4-33：讓電晶體的直流偏壓完全由 R_1、R_2 決定。');
  C('cs', 3, '|Z_C| 與頻率', '|Z_C| = 1/(2πfC)：頻率 f 越高，|Z_C| 越 {0}。', '|Z_C| = 1/(2πfC): the higher f, the ___ |Z_C|.',
    [S(['小', '大', '不變', '接近 R_Si'])], '投影片 4-34 NOTE。');
  C('cs', 4, '交流短路', '一般要求 |Z_C| ≪ {0}，就把耦合電容當交流短路。', 'Usually we require |Z_C| ≪ ___ and treat the coupling capacitor as an ac short.',
    [S(['R_Si', 'r_o', 'V_DD', 'g_m'])], '投影片 4-34：10 μF、2 kHz → 約 8 Ω。');
  C('cs', 5, '負載效應定義', '負載效應：後級阻抗太 {0}，使前級輸出變弱。', 'Loading effect: the next-stage impedance is too ___, weakening the previous-stage output.',
    [S(['低', '高', '接近無限大', '穩定'])], '投影片 4-35。');
  C('cs', 6, 'V_gs 分壓', 'V_gs 是 R_Si 與 {0} 的分壓。', 'V_gs is the voltage division between R_Si and ___.',
    [S(['R_1 ∥ R_2', 'R_D', 'r_o', 'R_L'])], '投影片 4-35 手寫：V_gs = (R_1∥R_2)/((R_1∥R_2) + R_Si) · V_i。');
  C('cs', 7, 'R_Si = 0', 'R_Si = 0 時，V_gs {0} V_i。', 'When R_Si = 0, V_gs ___ V_i.',
    [S(['等於', '小於', '大於', '等於一半的'])], '投影片 4-36：0 與 100 k 時 V_gs = 10 V（全部）。');
  C('cs', 8, '阻抗銜接', '阻抗銜接：前級輸出阻抗要 {0}、後級輸入阻抗要高。', 'Impedance interfacing: previous-stage output resistance should be ___, next-stage input resistance high.',
    [S(['低', '高', '跟後級一樣', '無限大'])], '投影片 4-35、4-37。');

  /* ═════════ 04 A_v、R_i、R_o 怎麼求 ═════════ */
  C('avrio', 1, 'DC 分析的電容', '直流分析時，電容視為 {0}。', 'In dc analysis, capacitors are treated as ___.',
    [S(['開路', '短路', '電阻', '電壓源'])], '投影片 4-38；X_C = 1/(jωC)，ω = 0 → ∞。');
  C('avrio', 2, 'AC 分析的 V_DD', '交流分析時，獨立直流電壓源 V_DD 視為 {0}。', 'In ac analysis, the independent dc voltage source V_DD is ___.',
    [S(['短路', '開路', '保留', '電流源'])], '投影片 4-39：DC voltage supply is set to zero volts。');
  C('avrio', 3, 'CS 共用', '12/23 板書：CS 弦波從 G 進、D 出，輸入輸出共用 {0} 極。', '12/23 board: in CS the signal enters G and leaves D, so input and output share the ___.',
    [S(['S', 'G', 'D', 'B'])], '所以叫共源極。');
  C('avrio', 4, 'A_v 多一項', '有 R_Si 時，A_v = −g_m(r_o ∥ R_D) 還要乘上 {0}。', 'With R_Si, A_v = −g_m(r_o ∥ R_D) must also be multiplied by ___.',
    [S(['R_i/(R_i + R_Si)', 'R_Si/R_i', '(1 + g_m R_Si)', 'R_D/R_Si'])], '投影片 4-40；12/23 板書 (1)。', true);
  C('avrio', 5, '觀察法', '求 R_i 的觀察法：拿掉外部交流電源，關閉所有 {0}，保留受控電源。', 'Observation method for R_i: remove the external ac source, turn off all ___, keep dependent sources.',
    [S(['獨立源', '受控源', '電阻', '電容'])], '投影片 4-41。', true);
  C('avrio', 6, '測試源法', '測試源法：在端點接測試源，R = V_test / {0}。', 'Test-source method: connect a test source, R = V_test / ___.',
    [S(['I_test', 'V_DD', 'g_m', 'R_L'])], '投影片 4-41、4-42：最通用、最保險。', true);
  C('avrio', 7, '受控源為何開路', '求 R_o 時受控源 g_m v_gs 變開路，是因為 {0}。', 'When finding R_o, g_m v_gs becomes open because ___.',
    [S(['v_gs = 0', '受控源一律直接開路', 'R_L 被拿掉', 'r_o 很大'])], '投影片 4-45 NOTE：不能直接把電流源開路。', true);
  C('avrio', 8, '戴維寧求 R_o', '戴維寧短路電流法：R_o = V_oc / {0}。', 'Thévenin method: R_o = V_oc / ___.',
    [S(['I_sc', 'I_DQ', 'V_DD', 'g_m'])], '投影片 4-50：(−g_m v_gs(r_o∥R_D))/(−g_m v_gs) = r_o ∥ R_D。', true);

  /* ═════════ 05 12/22 板書例題 ═════════ */
  C('ex1222', 1, '先假設', '12/22 板書：直流分析一開始先假設操作在 {0}。', '12/22 board: the dc analysis first assumes operation in ___.',
    [S(['飽和區', '非飽和區', '截止區', '崩潰區'])], '板書 Sol (1)。');
  C('ex1222', 2, '垂直條件', 'Check 在 Sat：V_GS > V_TN 對應 {0} 電場。', 'Check Sat: V_GS > V_TN corresponds to the ___ field.',
    [S(['垂直', '水平', '磁', '內建'])], '板書：V_GS > V_TN（垂）、V_DS > V_DS(sat)（水平）。');
  C('ex1222', 3, '水平條件', 'Check 在 Sat：V_DS > {0}。', 'Check Sat: V_DS > ___.',
    [S(['V_GS − V_TN', 'V_TN', 'V_DD', 'V_GS + V_TN'])], 'V_DS(sat) = V_GS − V_TN。');
  C('ex1222', 4, 'R_i 為何無窮大', '這題閘極直接接 V_GSQ、沒有 R_1、R_2，所以 R_i = v_x/0 → {0}。', 'Here the gate connects straight to V_GSQ with no R_1, R_2, so R_i = v_x/0 → ___.',
    [S(['∞', '0', 'R_D', 'r_o'])], '閘極不吃電流，i_x = 0。');
  C('ex1222', 5, 'R_o', '這題 R_o = {0}。', 'In this problem R_o = ___.',
    [S(['r_o ∥ R_D', 'R_D', 'r_o', '∞'])], '板書 (5)：v_i = 0 → V_gs = 0 → g_m V_gs 打叉。');
  C('ex1222', 6, '無 C_o', '無 C_o 時：v_O = V_DSQ + {0}。', 'Without C_o: v_O = V_DSQ + ___.',
    [S(['A_v × v_i', 'V_GSQ', 'I_DQ R_D', 'g_m v_i'])], '板書 (6)：DC + AC。');
  C('ex1222', 7, '有 C_o', '有 C_o 時，輸出 {0}。', 'With C_o, the output ___.',
    [S(['直流不拉出，只剩交流', '只剩直流', '變成 0', '加倍'])], '板書 (7)：耦合電容直流開路。');
  C('ex1222', 8, '反相', 'A_v = −4.26 的負號表示輸出跟輸入 {0}。', 'The minus sign in A_v = −4.26 means output and input are ___.',
    [S(['反相', '同相', '差 90°', '無關'])], 'v_i 往上時 v_o 往下。');

  /* ═════════ 06 Example 4.3 ═════════ */
  C('ex43', 1, 'V_GSQ', 'Example 4.3 的 V_GSQ 由 R_1、R_2 {0} V_DD 得到。', 'In Example 4.3, V_GSQ is obtained by ___ V_DD with R_1 and R_2.',
    [S(['分壓', '並聯', '整流', '放大'])], '閘極不吃電流：V_GSQ = R_2/(R_1 + R_2) · V_DD。');
  C('ex43', 2, '判斷 Sat', 'V_DSQ > V_GSQ − V_TN，所以電晶體偏在 {0}。', 'Since V_DSQ > V_GSQ − V_TN, the transistor is biased in the ___.',
    [S(['飽和區', '非飽和區', '截止區', '歐姆區'])], '投影片 4-56。');
  C('ex43', 3, 'R_i', 'Example 4.3 的輸入電阻 R_i = {0}。', 'In Example 4.3 the input resistance R_i = ___.',
    [S(['R_1 ∥ R_2', 'R_1 + R_2', 'R_Si', '∞'])], '140 ∥ 60 = 42 kΩ。');
  C('ex43', 4, 'R_o', 'Example 4.3 的輸出電阻 R_o = {0}。', 'In Example 4.3 the output resistance R_o = ___.',
    [S(['R_D ∥ r_o', 'R_D + r_o', 'r_o', 'R_1 ∥ R_2'])], '10 ∥ 287 = 9.66 kΩ。');
  C('ex43', 5, '負載效應', 'V_gs 約為 V_i 的 91%，這叫 {0}。', 'V_gs is about 91% of V_i; this is called a ___.',
    [S(['負載效應', '本體效應', '通道長度調變', '熱跑脫'])], '投影片 4-57 Discussion。');
  C('ex43', 6, 'Q 點位置', 'Comment：Example 4.3 的 Q 點 {0} 飽和區中心。', 'Comment: the Q-point of Example 4.3 is ___ the center of the saturation region.',
    [S(['不在', '剛好在', '高於', '就是'])], '投影片 4-58：V_DSQ ≅ ½V_DD 是負載線中央，不是飽和區中心。');
  C('ex43', 7, '誰影響 R_i', '電晶體閘極看進去幾乎無限大，但 {0} 大大影響放大器輸入電阻。', 'Although the gate input resistance is essentially infinite, the ___ greatly influence the amplifier input resistance.',
    [S(['偏壓電阻', 'r_o', 'R_D', 'C_C'])], '投影片 4-58：bias resistors。');
  C('ex43', 8, '怎麼消除', '負載效應可以用 {0} 偏壓來消除或減小。', 'The loading effect can be eliminated or minimized with ___ biasing.',
    [S(['電流源', '電阻分壓', '二極體', '電感'])], '投影片 4-58：current source biasing。');

  /* ═════════ 07 DC 負載線、Design 4.4 ═════════ */
  C('bias', 1, 'I_D(max)', 'DC 負載線與縱軸交點 I_D(max) = {0}。', 'The dc load line meets the vertical axis at I_D(max) = ___.',
    [S(['V_DD/R_D', 'V_DD R_D', 'K_n V_DD', 'V_TN/R_D'])], '投影片 4-59：V_DS = 0。');
  C('bias', 2, '最佳 V_DSQ', '最大對稱擺幅：V_DSQ 最好取 {0}。', 'For maximum symmetrical swing, V_DSQ should be ___.',
    [S(['½(V_DS(t) + V_DD)', '½V_DD', 'V_DS(t)', 'V_DD'])], '投影片 4-47 Remark。');
  C('bias', 3, '輸入訊號', '要線性輸出，除了 Q 點放中間，輸入訊號也要 {0}。', 'For a linear output, besides a centered Q-point the input signal must be ___.',
    [S(['夠小', '夠大', '直流', '方波'])], '投影片 4-59：Small AC input signal。');
  C('bias', 4, '失真', 'Q 點太靠近非飽和區或截止區，輸出會被 {0}。', 'If Q is too close to the nonsaturation or cutoff region, the output gets ___.',
    [S(['截波而失真', '放大更多', '變成直流', '反相'])], '投影片 4-60。');
  C('bias', 5, 'WHY DC BIAS', '沒有直流偏壓，訊號低於 V_TN 的那半邊 {0}。', 'Without dc bias, the half of the signal below V_TN ___.',
    [S(['電晶體截止、被截掉', '被放大更多', '變成正的', '不受影響'])], '投影片 4-61：有直流偏壓才能線性放大。');
  C('bias', 6, '相似三角形', 'Design 4.4：Q 點在飽和區中間 → I_Dt = {0} I_DQ。', 'Design 4.4: Q in the middle of saturation → I_Dt = ___ I_DQ.',
    [S(['2', '1/2', '1', '4'])], '相似三角形：2 mA/I_Dt = 1/2。', true);
  C('bias', 7, '設計順序', 'Design 4.4：I_Dt → V_GSt → {0} → V_DSQ → R_D。', 'Design 4.4: I_Dt → V_GSt → ___ → V_DSQ → R_D.',
    [S(['V_DSt', 'g_m', 'r_o', 'A_v'])], '講義手寫解題思維。', true);
  C('bias', 8, '求 R_1', 'Design 4.4：V_GSQ = (R_i/R_1)·V_DD，可用已知的 {0} 解出 R_1。', 'Design 4.4: V_GSQ = (R_i/R_1)·V_DD lets you solve R_1 from the known ___.',
    [S(['R_1 ∥ R_2 = 100 kΩ', 'R_D', 'I_Dt', 'r_o'])], '分壓比上下同乘 R_1。', true);

  /* ═════════ 08 CS 含 R_S、旁路電容 ═════════ */
  C('rs', 1, 'R_S 的好處', 'R_S 的好處：讓 {0} 不隨電晶體參數變化而漂移。', 'Benefit of R_S: it keeps the ___ from drifting with transistor parameters.',
    [S(['Q 點', 'A_v', 'R_i', 'C_S'])], '投影片 4-68：stabilize the Q-point。');
  C('rs', 2, '溫度鏈', 'T ↑ → V_TN ↓ → I_D ↑ → I_D R_S ↑ → V_GS {0} → I_D ↓。', 'T ↑ → V_TN ↓ → I_D ↑ → I_D R_S ↑ → V_GS ___ → I_D ↓.',
    [S(['↓', '↑', '不變', '變負'])], '投影片 4-68：防止熱跑脫。');
  C('rs', 3, 'R_S 的壞處', 'R_S 的壞處：{0} 下降。', 'Drawback of R_S: the ___ decreases.',
    [S(['訊號增益', '輸入電阻', '直流電流穩定度', 'V_DD'])], '投影片 4-68：reduces the signal gain。');
  C('rs', 4, '輸入迴路', '12/23 板書：有 R_S 時 V_i = V_gs + {0}。', '12/23 board: with R_S, V_i = V_gs + ___.',
    [S(['g_m V_gs R_S', 'g_m V_gs R_D', 'V_DD', 'I_DQ R_S'])], '= V_gs(1 + g_m R_S)。', true);
  C('rs', 5, 'R_o 為何是 R_D', '求 R_o：V_gs(g_m R_S + 1) = 0，因為括號不可能為 0，所以 {0}。', 'For R_o: V_gs(g_m R_S + 1) = 0; since the bracket cannot be 0, ___.',
    [S(['V_gs = 0', 'R_S = 0', 'i_x = 0', 'R_D = 0'])], '12/23 板書 KCL 推導，R_o = R_D。', true);
  C('rs', 6, 'C_S 直流', '旁路電容 C_S 在直流時 {0}。', 'In dc, the bypass capacitor C_S is ___.',
    [S(['開路', '短路', '等於 R_S', '等於 R_D'])], '12/23 板書：直流開路、交流短路。');
  C('rs', 7, '加 C_S 後', '加上 C_S 之後，A_v 回到 {0}。', 'After adding C_S, A_v returns to ___.',
    [S(['−g_m R_D', '−g_m R_D/(1 + g_m R_S)', '0', '1'])], '投影片 4-74：必考，提升電壓增益的方法。');
  C('rs', 8, 'In Summary', '12/23 In Summary：有 R_S 與「有 R_S 與 C_S」兩種電路，直流等效電路 {0}。', '12/23 In Summary: for both circuits, the dc equivalent circuit ___.',
    [S(['都有 R_S，皆具穩定工作點效用', '都沒有 R_S', '只有前者有 R_S', '只有後者有 R_S'])], '板書比較表第二列。');

  window.__CH42C = { name: 'ch42c', title: 'CH4 PART 2 觀念填充', items };
})();
