/* ============================================================
   電子學 CH2 PART 4 觀念填充題（自編練習；只考原講義 Chapter 2 投影片 2-15～2-48 與 11/17、11/18 板書寫過的內容）
   每一小節 8 題。選項正解寫在第一個，hw.js 會打亂；選項不能有標籤、底線。
   ============================================================ */
(function () {
  'use strict';
  const P = 'ch2-part4.html';
  const S = o => ({ o, a: 0 });
  const items = [];
  const NO = { filter: '01', ripple: '01', whyon: '補', dcur: '02', design: '03', clamp: '04', multi: '05', ex211: '06', logic: '07' };
  const sub = s => s.replace(/(^|[^A-Za-z])([A-Za-zγ])_([A-Za-z0-9γ]+)/g, '$1$2<sub>$3</sub>');
  const C = (sec, n, title, q, en, b, ex) =>
    items.push({ id: 'c24' + sec + '-' + n, kind: 'cf', sec, no: NO[sec] + '-' + n, link: P + '#' + sec, title, q: sub(q), en: sub(en), b, ex: sub(ex) });

  /* 補課：為什麼只在峰值前導通（12/6 使用者問） */
  C('whyon', 1, '導通條件', '濾波電路的理想二極體，只有在陽極的 v_S {0} 陰極的電容電壓 v_O 時才導通。', 'The ideal diode in the filter circuit conducts only when v_S at the anode is ___ the capacitor voltage v_O at the cathode.',
    [S(['大於', '小於', '等於', '無關於'])], '補課：二極體像單向門，左邊比右邊高才開門。');
  C('whyon', 2, '要比誰', '判斷二極體 ON／OFF 時，v_S 要比較的對象是 {0}。', 'To decide ON/OFF, v_S should be compared with ___.',
    [S(['電容電壓 v_O', '0 V', '負載電流', '輸入頻率'])], '補課：陰極接電容，不是接地。');
  C('whyon', 3, '電容撐住', '電容充飽後，v_O 只在 {0} 之間小小抖動。', 'After the capacitor is charged, v_O only varies slightly between ___.',
    [S(['V_L 和 V_M', '0 和 V_M', '−V_M 和 V_M', '0 和 V_L'])], '補課：漣波 V_r = V_M − V_L 很小。');
  C('whyon', 4, '一定 OFF', '當 v_S 低於 {0} 時，二極體一定不導通。', 'When v_S is below ___, the diode is certainly OFF.',
    [S(['V_L', 'V_M', '0', '2V_M'])], '補課：連最低的 v_O 都贏不了。');
  C('whyon', 5, '導通區間', '穩態時，二極體只在 {0} 這一小段 Δt 導通。', 'In steady state, the diode conducts only during the short interval Δt ___.',
    [S(['峰值前', '峰值後', '過零點附近', '整個正半週'])], 'Fig 2.10：v_S 從 V_L 爬到 V_M 那段。');
  C('whyon', 6, '過了峰值', '過了峰值，v_S 掉得比電容放電 {0}，所以二極體馬上 {1}。', 'After the peak, v_S falls ___ than the capacitor discharges, so the diode immediately turns ___.',
    [S(['快', '慢', '一樣快', '不一定']), S(['逆偏 OFF', '順偏 ON', '崩潰', '短路'])], '補課：正弦掉得快，電容經 R 放得慢。');
  C('whyon', 7, 'RC 與窗口', 'RC 越大、漣波越小，二極體導通的時間 Δt 就越 {0}。', 'The larger RC (smaller ripple), the ___ the conduction time Δt.',
    [S(['短', '長', '不變', '接近半個週期'])], '補課互動模組；ωΔt = √(2V_r/V_M)。');
  C('whyon', 8, '窗口與電流', '導通時間 Δt 越短，要補回同樣的電荷，二極體電流就越 {0}。', 'The shorter Δt, the ___ the diode current needed to restore the same charge.',
    [S(['大（越尖）', '小', '平', '接近 0'])], '補課：整段放掉的電要在 Δt 內補回來。');

  /* 01 濾波電容 */
  C('filter', 1, '濾波電容', '半波或全波整流中，於電阻旁 {0} 一個電容，就形成整流濾波電路。', 'A capacitor connected ___ with the load resistor forms a rectifier filter.',
    [S(['並聯', '串聯', '反接', '短路'])], '投影片 2-15。');
  C('filter', 2, '名字', '這顆電容叫做 {0}。', 'This capacitor is called the ___.',
    [S(['濾波電容器', '耦合電容', '旁路電容', '擴散電容'])], '投影片 2-15：filter capacitor。');
  C('filter', 3, '第一次', 'Fig 2.8(b)：輸入在 0～T/4 時，二極體 {0}，電容 {1}。', 'Fig 2.8(b): from 0 to T/4 the diode is ___ and the capacitor ___.',
    [S(['導通', '截止', '崩潰', '反接']), S(['充電', '放電', '不動', '短路'])], '投影片 2-16 (b)。');
  C('filter', 4, '峰值後', '超過 T/4 後 v_S 往下降，二極體變成 {0}，電容經 {1} 放電。', 'After T/4, v_S falls, the diode becomes ___ and C discharges through ___.',
    [S(['逆偏', '順偏', '崩潰', '短路']), S(['R', '二極體', '電源', '變壓器'])], '投影片 2-16 (c)、(e)。');
  C('filter', 5, '放電形狀', '二極體不通時，電容電壓 v_O ∝ {0}。', 'While the diode is off, v_O ∝ ___.',
    [S(['e 的 (−t/RC) 次方（指數衰減）', 'e 的 (+t/RC) 次方', 't', 'sin ωt'])], '投影片 2-16 (c)。');
  C('filter', 6, '為什麼不在峰值放電', '電容電壓在最高峰時開始放電，是因為之後 v_S {0}，使二極體無法導通。', 'C starts discharging at the peak because v_S then ___.',
    [S(['開始往下降', '繼續上升', '變成直流', '反向崩潰'])], '投影片 2-16 左側說明。');
  C('filter', 7, '漣波', '從 Fig 2.8(e) 知：電容放電又被充電，輸出因而形成 {0}。', 'From Fig 2.8(e), the discharge and recharge produce a ___.',
    [S(['漣波', '截波', '箝位', '崩潰'])], '投影片 2-16 最後一行。');
  C('filter', 8, 'RC 大', '要讓電容接近最高峰才放電、放得慢，需要 RC 時間常數 {0}。', 'For a slow discharge the RC time constant must be ___.',
    [S(['很大', '很小', '等於 T', '等於 0'])], '投影片 2-16 圖 e 說明。');

  /* 02 漣波電壓 */
  C('ripple', 1, '近似式', '輸出（電容）電壓近似 v_O(t) = V_M e<sup>−t′/RC</sup>，t′ 是從輸出到達 {0} 後開始計算的時間。', 'v_O(t) = V_M e<sup>−t′/RC</sup>, where t′ is measured from the ___ of the output.',
    [S(['峰值', '零點', '最低點', '開機'])], '投影片 2-17。');
  C('ripple', 2, '最低點', '最小輸出電壓 V_L = V_M e<sup>−T′/RC</sup>，T′ 是 {0}。', 'In V_L = V_M e<sup>−T′/RC</sup>, T′ is the ___.',
    [S(['電容放電時間', '電容充電時間', '輸入週期', '二極體導通時間'])], '投影片 2-17。');
  C('ripple', 3, '漣波定義', '漣波電壓 V_r 定義為 {0}。', 'The ripple voltage V_r is defined as ___.',
    [S(['V_M − V_L', 'V_M + V_L', 'V_L − V_M', 'V_M / V_L'])], '投影片 2-18（講義少寫了 V_M，見勘誤）。');
  C('ripple', 4, '假設', '推導 V_r ≈ V_M(T′/RC) 時假設 {0}，所以可以用 e<sup>x</sup> ≈ 1 + x。', 'The derivation assumes ___, so e<sup>x</sup> ≈ 1 + x.',
    [S(['T′ ≪ RC', 'T′ ≫ RC', 'T′ = RC', 'RC = 0'])], '投影片 2-18：代表充放很慢。');
  C('ripple', 5, '放電時間', '漣波小時，放電時間 T′ ≅ {0}。', 'For small ripple, the discharge time T′ ≅ ___.',
    [S(['Tp（交流弦波週期之半）', 'T（整個週期）', '0', 'RC'])], '投影片 2-19：充的時間很短。');
  C('ripple', 6, '全波公式', '全波整流濾波：V_r ≈ {0}；半波：V_r ≈ {1}。', 'Full-wave: V_r ≈ ___; half-wave: V_r ≈ ___.',
    [S(['VM/(2fRC)', 'VM/(fRC)', '2fRC·VM', 'VM·RC']), S(['VM/(fRC)', 'VM/(2fRC)', 'VM/(4fRC)', 'VM·fRC'])], '投影片 2-19 (2.9) 式。');
  C('ripple', 7, '頻率', '公式裡的 f 是 {0} 的頻率。', 'In the formula, f is the frequency of ___.',
    [S(['v_S(t)', 'v_O', '漣波', '電容'])], '投影片 2-19：f 為 v_S(t) 頻率（非 v_O 頻率）。');
  C('ripple', 8, '趨勢', 'RC ↑ → V_r {0}；f、R、C 任一個 ↑ → V_r {1}。', 'RC ↑ → V_r ___; f, R or C ↑ → V_r ___.',
    [S(['↓', '↑', '不變', '變成 0']), S(['↓', '↑', '不變', '變成 V_M'])], '投影片 2-19、2-20 Remark。');

  /* 03 二極體電流 */
  C('dcur', 1, '導通時間', '從 Fig 2.10 知，二極體只在弦波峰值附近一小段時間 {0} 內導通。', 'The diode conducts only during ___ near the peak.',
    [S(['(−Δt, 0)', '(0, Δt)', '(0, T/2)', '整個週期'])], '投影片 2-21。');
  C('dcur', 2, '目的', 'Diode ON 時可以補充電容 {0} 時所流失的電荷。', 'When the diode is ON it replaces the charge lost while C was ___.',
    [S(['放電', '充電', '短路', '崩潰'])], '投影片 2-21。');
  C('dcur', 3, 'KCL', '充電期間：i_D = {0} + i_R。', 'During charging, i_D = ___ + i_R.',
    [S(['i_C', 'i_L', 'i_S', '0'])], '投影片 2-21：i_D = C dv_O/dt + v_O/R。');
  C('dcur', 4, '泰勒展開', 'V_ripple 甚小 → ON 時間甚短，可以用泰勒展開 cos ωt ≅ {0}。', 'For short conduction, cos ωt ≅ ___.',
    [S(['1 − (ωt)²/2', '1 + ωt', 'ωt', '1'])], '投影片 2-21：V_r 甚小 → Diode ON 的時間甚短，才可以用泰勒展開 cos ωt ≅ 1 − (ωt)²/2。本頁「02 二極體電流」推導第 2 步。');
  C('dcur', 5, '電容電流', 'i_C = −ωCV_M·ωt，對時間是 {0}。', 'i_C = −ωCV_M·ωt is a ___ in time.',
    [S(['遞減直線', '遞增指數', '正弦波', '常數'])], '投影片 2-22：類似 −kt。');
  C('dcur', 6, '三角形', '二極體充電期間，電容電流可以近似成 {0}，所以平均值是峰值的 {1}。', 'During charging, i_C is approximately a ___, so its average is ___ of the peak.',
    [S(['三角形', '方波', '正弦波', '水平線']), S(['1/2', '1/3', '1/π', '2 倍'])], '投影片 2-22、2-24 NOTE。');
  C('dcur', 7, 'ωΔt', 'ωΔt = {0}。', 'ωΔt = ___.',
    [S(['√(2Vr/VM)', '√(VM/2Vr)', '2Vr/VM', 'Vr/VM'])], '投影片 2-23 (2.16)。');
  C('dcur', 8, '峰值電流', '全波整流濾波 Diode ON 時，二極體總電流峰值 ≅ (V_M/R)(1 + {0})。', 'The peak diode current ≅ (V_M/R)(1 + ___).',
    [S(['π√(2VM/Vr)', '(π/2)√(2VM/Vr)', '√(2Vr/VM)', 'π'])], '投影片 2-25；(π/2) 那個是 ON 期間的平均電流。');

  /* 04 Design Example 2.4 */
  C('design', 1, '選電路', 'Design Example 2.4 選用 {0}，因為之前討論過的優點。', 'Example 2.4 uses a ___ rectifier because of its advantages.',
    [S(['橋式全波', '中間抽頭全波', '半波', '倍壓'])], '投影片 2-26 Solution。');
  C('design', 2, 'R', '輸出 12 V、負載 120 mA ⇒ 等效負載電阻 R = {0}。', '12 V and 120 mA give R = ___.',
    [S(['100 Ω', '10 Ω', '1 kΩ', '1.44 Ω'])], '投影片 2-26。');
  C('design', 3, '兩個 Vγ', 'v_S(max) = v_O(max) + 2V_γ = 13.4 V，加 2V_γ 是因為橋式一次有 {0} 顆二極體導通。', 'v_S(max) adds 2V_γ because ___ diodes conduct at a time in a bridge.',
    [S(['兩', '一', '四', '零'])], '投影片 2-26。');
  C('design', 4, '匝數比', 'v_S,rms = 13.4/√2 = 9.48 V，匝數比 N1/N2 = {0}。', 'The turns ratio N1/N2 = ___.',
    [S(['12.7', '9.48', '8.95', '1.41'])], '投影片 2-26：120/9.48。');
  C('design', 5, '漣波電壓', '漣波 5% ⇒ V_r = {0}。', 'A 5 percent ripple gives V_r = ___.',
    [S(['0.6 V', '0.06 V', '5 V', '1.2 V'])], '投影片 2-26：(0.05)(12)。');
  C('design', 6, 'C', 'C = V_M/(2fRV_r) = {0}。', 'C = V_M/(2fRV_r) = ___.',
    [S(['1667 μF', '41.7 μF', '167 μF', '16.7 μF'])], '投影片 2-26。');
  C('design', 7, 'C 大', '講義紅字：因為 R {0} → C 要夠大。', 'Red note: because R is ___, C must be large.',
    [S(['小', '大', '等於 0', '無限大'])], '投影片 2-26 Remark。');
  C('design', 8, 'PIV', '每顆二極體要承受的 PIV = v_S(max) − V_γ = {0}。', 'The PIV each diode must sustain is ___.',
    [S(['12.7 V', '13.4 V', '24 V', '26.8 V'])], '投影片 2-26。');

  /* 05 箝位器 */
  C('clamp', 1, '功能', '截波器用來 {0}；箝位器用來 {1}。', 'Clippers ___; clampers ___.',
    [S(['限制或截除訊號', '移動直流準位', '把電壓加倍', '穩壓']), S(['移動直流準位', '限制或截除訊號', '整流', '濾波'])], '投影片 2-37。');
  C('clamp', 2, '初始條件', '板書：箝位器的初始條件 {0}。', 'Initial condition on the board: ___.',
    [S(['vC(0) = 0', 'vC(0) = VM', 'vO(0) = VB', 'iD(0) = 0'])], '11/17 板書。');
  C('clamp', 3, '剛要通', 'KVL：v_S − v_C − v_D − V_B = 0；D 剛要通時 v_C = 0，所以 v_S = {0}。', 'D just turns on when v_S = ___.',
    [S(['VB + Vγ', 'VM', '0', 'VB − Vγ'])], '11/17 板書：D 通分界點。');
  C('clamp', 4, '還沒通', '第一次正半週 v_S < V_B + V_γ：D 不通、C 不充，v_O = {0}。', 'While v_S < V_B + V_γ, v_O = ___.',
    [S(['vS', '0', 'VB + Vγ', 'VM'])], '11/17、11/18 板書。');
  C('clamp', 5, '充電中', 'V_B + V_γ < v_S < V_M：D 通、C 充，v_O = {0}。', 'While V_B + V_γ < v_S < V_M, v_O = ___.',
    [S(['VB + Vγ', 'vS', '0', 'VM'])], '11/17 板書：v_C = v_S − (V_γ + V_B)。');
  C('clamp', 6, '充到最多', 'v_S = V_M 時 D 剛要不通、C 充到最高峰：v_C = {0}。', 'At v_S = V_M, v_C = ___.',
    [S(['VM − (VB + Vγ)', 'VM', 'VB + Vγ', '2VM'])], '11/17 板書。');
  C('clamp', 7, 'hold 住', '過了峰值以後 D 不通、C {0}，v_O = v_S − (V_M − (V_B + V_γ))。', 'After the peak, D is off and C ___.',
    [S(['不放電（hold 住）', '放電到 0', '反向充電', '短路'])], '11/17 板書：C 不放電、hold 住。');
  C('clamp', 8, '最低點', '穩態 v_O 最低是 {0}。', 'The steady-state minimum of v_O is ___.',
    [S(['−2VM + (VB + Vγ)', '−VM', '−VM + (VB + Vγ)', '0'])], '11/18 板書：−V_M − (V_M − (V_B + V_γ))。');

  /* 06 多二極體電路 */
  C('multi', 1, '難在哪', '電路有多個 Diode 時，會形成多個 {0} 的組合，分析不易。', 'Multiple diodes create many ___ combinations.',
    [S(['ON 與 OFF', '串聯與並聯', '正與負', '交流與直流'])], '投影片 2-38。');
  C('multi', 2, 'ON 模型', '假設 ON：二極體電壓 V_D = {0}。', 'Assumed ON: V_D = ___.',
    [S(['Vγ = 0.7 V', '0', '5 V', '−0.7 V'])], '投影片 2-39 Step 1。');
  C('multi', 3, 'OFF 模型', '假設 OFF：二極體電流 I_D = {0}。', 'Assumed OFF: I_D = ___.',
    [S(['0', '0.7 mA', '無限大', 'VD/R'])], '投影片 2-39 Step 1。');
  C('multi', 4, '檢查 ON', '假設 ON，結果 I_D {0} 才正確。', 'An assumed-ON diode is correct if I_D ___.',
    [S(['> 0', '< 0', '= 0', '> Vγ'])], '投影片 2-39 表格。');
  C('multi', 5, '檢查 OFF', '假設 OFF，結果 V_D {0} V_γ 才正確。', 'An assumed-OFF diode is correct if V_D ___ V_γ.',
    [S(['<', '>', '=', '≥'])], '投影片 2-39 表格。');
  C('multi', 6, '一句話', '假設 ON 就檢查 {0}；假設 OFF 就檢查 {1}。', 'Assumed ON → check ___; assumed OFF → check ___.',
    [S(['電流方向對不對', '電壓夠不夠', '電阻大小', '功率']), S(['電壓是否足以讓它導通', '電流方向', '電阻大小', '溫度'])], '投影片 2-39 紅字。');
  C('multi', 7, 'vI = 0', 'Example 2.9，v_I = 0：假設 D1 OFF、D2 ON，算出 i_R1 = i_D2 = i_R2 = {0}。', 'Example 2.9 with v_I = 0: i_R1 = i_D2 = i_R2 = ___.',
    [S(['0.62 mA', '0.83 mA', '0.2 mA', '1 mA'])], '投影片 2-40、11/18 板書：(5 − 0.7 + 5)/15k。');
  C('multi', 8, 'vI = 4', 'Example 2.9，v_I = 4 V：D1、D2 都 ON，v_O = {0}、v′ = {1}。', 'With v_I = 4 V: v_O = ___ and v′ = ___.',
    [S(['4 V', '1.9 V', '3.3 V', '5 V']), S(['3.3 V', '1.2 V', '4 V', '4.7 V'])], '投影片 2-41、2-42、11/18 板書。');

  /* 07 Example 2.11 */
  C('ex211', 1, '起手式', 'Example 2.11 一開始假設 {0}。', 'Example 2.11 initially assumes ___.',
    [S(['三顆都導通', '三顆都不通', '只有 D1 通', '只有 D3 通'])], '投影片 2-43 Solution。');
  C('ex211', 2, 'VB', '三顆都通時，從 D3 看：V_B = {0}。', 'With all ON, from D3: V_B = ___.',
    [S(['−0.7 V', '0 V', '0.7 V', '−5 V'])], '投影片 2-43：D3 陽極接地。');
  C('ex211', 3, 'VA', '再從 D2 看：V_A = V_B + 0.7 = {0}。', 'Then V_A = ___.',
    [S(['0 V', '−0.7 V', '0.7 V', '5 V'])], '投影片 2-43。');
  C('ex211', 4, 'KCL', '在 V_A 節點：I_R1 = I_D2 + {0}。', 'KCL at V_A: I_R1 = I_D2 + ___.',
    [S(['I_D1', 'I_D3', 'I_R3', '0'])], '投影片 2-43 板書。');
  C('ex211', 5, '矛盾', '算出 I_D2 = −0.86 mA，代表 {0}。', 'I_D2 = −0.86 mA means ___.',
    [S(['D2 不導通', 'D2 導通很好', 'D1 不導通', '答案正確'])], '投影片 2-43：an on diode would have a positive current。');
  C('ex211', 6, '重新假設', '改成 D1、D3 {0}、D2 {1} 再算一次。', 'Reassume D1 and D3 ___ and D2 ___.',
    [S(['導通', '不通', '崩潰', '短路']), S(['不通', '導通', '崩潰', '短路'])], '投影片 2-44。');
  C('ex211', 7, 'ID1', 'D2 不通後 I_D1 = (5 − (−10) − V_γ)/(R1 + R2) = {0}。', 'With D2 off, I_D1 = ___.',
    [S(['1.43 mA', '1.86 mA', '0.86 mA', '1 mA'])], '投影片 2-44。');
  C('ex211', 8, '電腦模擬', '講義 Comment：二極體越多，組合越多、要分析的次數越多，可以用 {0} 省時間。', 'With many diodes, ___ might save time.',
    [S(['電腦模擬', '泰勒展開', '戴維寧', '疊加定理'])], '投影片 2-44 Comment。');

  /* 08 邏輯閘 */
  C('logic', 1, '用途', '多二極體電路結合電阻器可以執行 {0} 的功能。', 'Multi-diode circuits with resistors can perform ___ functions.',
    [S(['邏輯運算', '放大', '振盪', '穩壓'])], '投影片 2-38、2-45。');
  C('logic', 2, 'OR', '2-Input OR Gate：有一輸入為 {0}，輸出即為 1。', 'OR gate: if any input is ___, the output is 1.',
    [S(['1', '0', '負', '浮接'])], '投影片 2-45。');
  C('logic', 3, 'OR 輸出', 'OR 閘 logic 1 輸出 v_O = {0}（≅ 5 V）。', 'The OR gate logic-1 output is ___.',
    [S(['4.3 V', '5 V', '0.7 V', '5.7 V'])], '投影片 2-45 Remark。');
  C('logic', 4, 'OR 電流', 'V1 = 5、V2 = 0：D1 通、D2 不通，I = {0}。', 'With V1 = 5 and V2 = 0, I = ___.',
    [S(['0.43 mA', '0.5 mA', '0.215 mA', '0'])], '投影片 2-46：4.3/10k。');
  C('logic', 5, '兩個都 5', 'OR 閘 V1 = V2 = 5 V：I_D1 = I_D2 = {0}。', 'OR gate with V1 = V2 = 5 V: I_D1 = I_D2 = ___.',
    [S(['0.215 mA', '0.43 mA', '0.5 mA', '0'])], '投影片 2-46：I/2。');
  C('logic', 6, 'AND', '2-Input AND Gate：有一輸入為 {0}，輸出即為 0。', 'AND gate: if any input is ___, the output is 0.',
    [S(['0', '1', '5 V', '浮接'])], '投影片 2-47。');
  C('logic', 7, 'AND 輸出', 'AND 閘 logic 0 輸出 v_O = {0}。', 'The AND gate logic-0 output is ___.',
    [S(['0.7 V（≅ 0 V）', '0 V 整', '4.3 V', '5 V'])], '投影片 2-47 Remark。');
  C('logic', 8, '作業', 'Smith 作業：三輸入 +3、+2、+1 V 接二極體到 1 kΩ（接地），只有 {0} 通，V = 2.3 V。', 'Smith homework (1 kΩ to ground): only ___ conducts and V = 2.3 V.',
    [S(['D1（+3 V 那顆）', 'D3（+1 V 那顆）', '三顆都', 'D2（+2 V 那顆）'])], '投影片 2-48 HOMEWORK。');

  window.__CH24C = { name: 'ch24c', title: 'CH2 PART 4 觀念填充', items };
})();
