/* ============================================================
   電子學 CH3 PART 9 觀念填充題（自編練習，不用計算；只考講義 3-137～3-154 寫過的內容）
   每一小節 8 題（老師標「參考」的 §05 疊接不出題）。選項正解寫在第一個，hw.js 會打亂；選項不能有標籤、底線。
   用法：<div class="hw-list" data-bank="__CH39C" data-sec="inv"></div>
   ============================================================ */
(function () {
  'use strict';
  const P = 'ch3-part9.html';
  const S = o => ({ o, a: 0 });
  const items = [];
  const NO = { inv: '01', nor: '02', amp: '03', multi: '04' };
  const sub = s => s.replace(/(^|[^A-Za-z])([A-Za-zγλ])_([A-Za-z0-9]+(?:\(sat\))?)/g, '$1$2<sub>$3</sub>');
  const C = (sec, n, title, q, en, b, ex, how) =>
    items.push({ id: 'c39' + sec + '-' + n, kind: 'cf', sec, no: NO[sec] + '-' + n, how: !!how, link: P + '#' + sec, title: sub(title), q: sub(q), en: sub(en), b: b.map(x => ({ o: x.o.map(o => o.replace(/_/g, '')), a: x.a })), ex: sub(ex) });

  /* ═════════ 01 開關與 NMOS 反相器 ═════════ */
  C('inv', 1, '切換開關', 'MOSFET 當開關時，在截止區與 {0} 之間快速切換。', 'As a switch, a MOSFET toggles quickly between cutoff and ___.',
    [S(['非飽和區', '飽和區', '崩潰區', '空乏區'])], '投影片 3-137 (a)。');
  C('inv', 2, '放大用哪區', 'MOSFET 放大時變小訊號時，操作在 {0}。', 'To amplify a time-varying small signal, a MOSFET operates in ___.',
    [S(['飽和區', '非飽和區', '截止區', '三極管區'])], '投影片 3-137 (c)：在工作點附近對小信號做線性放大。');
  C('inv', 3, '電晶體開關優點', '電晶體開關相較機械式開關：高速、高 {0}。', 'Compared with a mechanical switch, a transistor switch is fast and highly ___.',
    [S(['可靠度', '功率', '電阻', '電壓'])], '投影片 3-137。');
  C('inv', 4, '截止時輸出', 'NMOS 反相器 v_I < V_TN 時，v_O = {0}。', 'For the NMOS inverter with v_I < V_TN, v_O = ___.',
    [S(['V_DD', '0', 'V_TN', 'V_DD/2'])], '投影片 3-137、3-138：i_D = 0，R_D 沒壓降。');
  C('inv', 5, '截止時功率', 'NMOS 截止時，電晶體消耗功率 P_NMOS = {0}。', 'When the NMOS is cut off, its power P_NMOS = ___.',
    [S(['0', 'I_D·V_DD', '最大', 'V_DD²/R_D'])], '投影片 3-138：電晶體無功率消耗。');
  C('inv', 6, 'v_I 上升', 'v_I > V_TN 剛導通時 NMOS 在飽和區；v_I 再增加，最後會往 {0} 移動。', 'Just above V_TN the NMOS is saturated; as v_I keeps rising it eventually moves to ___.',
    [S(['非飽和區', '截止區', '崩潰區', '飽和區更深處'])], '投影片 3-138：v_I↑ → i_D↑ → v_DS = v_O↓。');
  C('inv', 7, 'v_I = V_DD', 'v_I = V_DD 時，i_D 最大、v_O {0}。', 'When v_I = V_DD, i_D is maximum and v_O is ___.',
    [S(['最小', '最大', '等於 V_DD', '等於 V_TN'])], '投影片 3-138 第 3 點。');
  C('inv', 8, '為什麼是非飽和', 'GATE 電壓太大 → 電流太大 → V_DS 變小 → 不符合 {0} 條件 → 只能在非飽和區。', 'Large gate voltage → large current → small V_DS → fails the ___ condition → nonsaturation.',
    [S(['飽和', '截止', '崩潰', '夾止'])], '投影片 3-137 右邊的註解。', true);

  /* ═════════ 02 NOR 閘與 CMOS ═════════ */
  C('nor', 1, 'NOR 怎麼接', 'Fig 3.46 是把兩個 NMOS 反相器 {0} 而成。', 'Fig 3.46 is formed by connecting two NMOS inverters in ___.',
    [S(['並聯', '串聯', '疊接', '反接'])], '投影片 3-140。');
  C('nor', 2, '兩個都 0', 'V_1 = V_2 = 0 時，M_1、M_2 都 {0}，V_O = V_DD。', 'With V_1 = V_2 = 0, both M_1 and M_2 are ___, and V_O = V_DD.',
    [S(['cut off', 'non-sat', 'sat', '崩潰'])], '投影片 3-140 情況 1。');
  C('nor', 3, '一個 High', 'V_1 = 5 V、V_2 = 0 時，M_1 在 {0}。', 'With V_1 = 5 V and V_2 = 0, M_1 is in the ___ region.',
    [S(['non-sat.', 'sat.', 'cut off', 'breakdown'])], '投影片 3-140 情況 2：M1 non-sat（I_D1 > 0）。');
  C('nor', 4, '為什麼是 Low', '有一個輸入 High 時 V_O ≃ 0，因為導通那顆的 {0} 很小。', 'With one input high, V_O ≃ 0 because the ___ of the conducting transistor is very small.',
    [S(['V_DS', 'V_GS', 'I_D', 'V_TN'])], '投影片 3-140：∵ V_DS1 很小。');
  C('nor', 5, '哪種邏輯', '就正邏輯而言，Fig 3.46 執行的是 {0} 閘。', 'In positive logic, Fig 3.46 performs a ___ gate.',
    [S(['NOR（反或）', 'NAND', 'AND', 'OR'])], '投影片 3-140 Table 3.2。');
  C('nor', 6, 'R_D 換成什麼', '實際 NMOS 邏輯電路中，R_D 可被另一個 {0} 取代。', 'In real NMOS logic, R_D can be replaced by another ___.',
    [S(['NMOS 電晶體', '電容', '二極體', '電感'])], '投影片 3-140 Remark。');
  C('nor', 7, '實際邏輯閘', '實際 MOS 邏輯閘電路大多是利用 {0} 完成。', 'Real MOS logic gates are mostly built with ___.',
    [S(['CMOS', '雙極電晶體', '電阻負載 NMOS', '真空管'])], '投影片 3-141 Remark。');
  C('nor', 8, 'complementary', 'CMOS 的 complementary 指同一電路裡 {0} 都有用到。', 'The term complementary in CMOS means ___ are used in the same circuit.',
    [S(['n 通道與 p 通道電晶體', '電阻與電容', '增強型與空乏型', 'BJT 與 FET'])], '投影片 3-143。');

  /* ═════════ 03 小訊號放大器 ═════════ */
  C('amp', 1, '哪種組態', 'Fig 3.47(a) 顯示的是 {0} 小訊號放大器。', 'Fig 3.47(a) shows a ___ small-signal amplifier.',
    [S(['共源（CS）', '共閘（CG）', '共汲（CD）', '疊接'])], '投影片 3-145。');
  C('amp', 2, 'C_C 的名字', 'C_C 稱為 {0}。', 'C_C is called the ___.',
    [S(['耦合電容', '旁路電容', '濾波電容', '閘極電容'])], '投影片 3-145：coupling capacitor。');
  C('amp', 3, 'C_C 的功能', 'C_C 隔離 v_i 中的 {0} 成分，把交流訊號耦合到 Gate。', 'C_C blocks the ___ component of v_i and couples the ac signal to the gate.',
    [S(['直流', '交流', '高頻', '雜訊'])], '投影片 3-145。');
  C('amp', 4, '誰決定 Q', 'R_1、R_2、R_D 是外部偏壓電阻，可決定 {0}。', 'R_1, R_2, R_D are external bias resistors that set the ___.',
    [S(['直流工作點 Q', '交流訊號大小', '頻率', 'V_TN'])], '投影片 3-145。');
  C('amp', 5, '負載線斜率', '負載線之斜率 = {0}。', 'The slope of the load line = ___.',
    [S(['−1/R_D', '−R_D', 'R_D', '1/R_D'])], '投影片 3-146 Remark 1。');
  C('amp', 6, 'CS 的輸入輸出', 'CS Amplifier 的輸入在 Gate、Source，輸出在 {0}。', 'The CS amplifier input is gate–source; the output is ___.',
    [S(['Drain、Source', 'Gate、Drain', 'Gate、Source', 'Drain、Body'])], '投影片 3-146 Remark 2。');
  C('amp', 7, 'Q 怎麼動', 'v_i 隨時間變化時，Q 點沿著 {0} 上下移動。', 'As v_i changes over time, the Q-point moves up and down the ___.',
    [S(['負載線', '飽和邊界', '縱軸', '截止線'])], '投影片 3-147。');
  C('amp', 8, '增益由誰決定', '訊號增益由電晶體的 {0} 和外部電阻 R_1、R_2、R_D 決定。', 'The signal gain is set by the transistor ___ and the external resistors R_1, R_2, R_D.',
    [S(['小信號模型參數', '臨界電壓而已', '基板摻雜', '氧化層厚度'])], '投影片 3-146 Remark 4。');

  /* ═════════ 04 多級：串接 Design Example 3.17 ═════════ */
  C('multi', 1, '增益與頻寬', '增益與頻寬呈 {0}，所以單級無法同時兼顧。', 'Gain and bandwidth are ___, so one stage cannot have both.',
    [S(['反比', '正比', '無關', '相等'])], '投影片 3-148。');
  C('multi', 2, '總增益', '多級放大器的總電壓增益 = 各級增益的 {0}。', 'The overall voltage gain of a multistage amplifier = the ___ of the stage gains.',
    [S(['乘積', '和', '差', '平均'])], '投影片 3-148 第 2 點。');
  C('multi', 3, '阻抗', '多級放大器另一個重要目的：調整整體的 {0}，讓電路之間正確匹配。', 'Another key purpose: adjust the overall ___ so the circuits match.',
    [S(['輸入與輸出阻抗', '電源電壓', '臨界電壓', '溫度'])], '投影片 3-148 第 3 點。');
  C('multi', 4, '串接是哪兩種', 'Fig 3.52 的串接組態是 {0}。', 'The cascade configuration of Fig 3.52 is ___.',
    [S(['CS + CD', 'CS + CG', 'CG + CD', 'CD + CD'])], '投影片 3-149。');
  C('multi', 5, 'CS 的缺點', 'CS 電壓增益高，但高頻響應差，因為 {0}。', 'CS has high voltage gain but poor high-frequency response because ___.',
    [S(['輸出阻抗偏大', '輸入阻抗太小', '增益太小', '電流太大'])], '投影片 3-149。');
  C('multi', 6, 'CD 的角色', 'CD 是電壓隨耦（A_v ≈ 1），常用於 {0}。', 'CD is a voltage follower (A_v ≈ 1), often used as the ___.',
    [S(['輸出級', '輸入級', '偏壓電路', '邏輯閘'])], '投影片 3-149：低輸出阻抗、高頻響應佳。');
  C('multi', 7, '從哪一級開始', 'Design Example 3.17 的 KEYS：先由 {0} 已知求 V_S2、R_S2。', 'In the KEYS of Design Example 3.17, start from the known ___ to find V_S2 and R_S2.',
    [S(['V_DS2', 'V_GS1', 'R_1', 'V_G1'])], '投影片 3-150 板書：V_DS2 知 → V_S2 可求 → 求出 R_S2。', true);
  C('multi', 8, '兩級怎麼連', '求出 V_G2 後，因為 {0}，就能求 R_D1。', 'After finding V_G2, R_D1 follows because ___.',
    [S(['V_G2 = V_D1', 'V_G2 = V_S1', 'V_G2 = V_DD', 'V_G2 = 0'])], '投影片 3-150 板書：且 V_G2 = V_D1 → 可求出 R_D1。', true);

  window.__CH39C = { name: 'ch39c', title: 'CH3 PART 9 觀念填充', items };
})();
