/* ============================================================
   電子學 CH3 PART 8 觀念填充題（自編練習，不用計算；只考講義 3-110～3-136、12/15 板書寫過的內容）
   每一小節 8 題（老師標「參考」的 §04、§05 不出題）。選項正解寫在第一個，hw.js 會打亂；選項不能有標籤、底線。
   用法：<div class="hw-list" data-bank="__CH38C" data-sec="flow"></div>
   ============================================================ */
(function () {
  'use strict';
  const P = 'ch3-part8.html';
  const S = o => ({ o, a: 0 });
  const items = [];
  const NO = { flow: '01', curve2r: '02', r2ll: '03', vtc: '06' };
  const sub = s => s.replace(/(^|[^A-Za-z])([A-Za-zγλ])_([A-Za-z0-9]+(?:\((?:sat|INT)\))?)/g, '$1$2<sub>$3</sub>');
  const C = (sec, n, title, q, en, b, ex, how) =>
    items.push({ id: 'c38' + sec + '-' + n, kind: 'cf', sec, no: NO[sec] + '-' + n, how: !!how, link: P + '#' + sec, title: sub(title), q: sub(q), en: sub(en), b: b.map(x => ({ o: x.o.map(o => o.replace(/_/g, '')), a: x.a })), ex: sub(ex) });

  /* ═════════ 01 設計流程 ═════════ */
  C('flow', 1, '設計題的方向', '設計題跟分析題相反：先決定 {0}，再回頭算電阻。', 'A design problem runs the other way: first decide the ___, then work back to the resistors.',
    [S(['Q 點', '電阻', 'V_DD', 'K_n'])], '投影片 3-110：設定目標 Q-point → 設計偏壓電路與計算電阻。');
  C('flow', 2, '流程第二步', '設計流程中，「設計規格與 MOSFET 選擇」之後是 {0}。', 'In the design flow, after "specifications and MOSFET selection" comes ___.',
    [S(['設定目標 Q-point', '繪製直流負載線', 'SPICE 模擬', '交點驗證 Q'])], '投影片 3-110 的流程圖。');
  C('flow', 3, '流程最後一步', '設計流程最後用 {0} 做性能驗證。', 'The last step of the design flow uses ___ to verify the performance.',
    [S(['SPICE 模擬', '負載線', '分壓公式', '轉態點'])], '投影片 3-110。');
  C('flow', 4, '方法 (1)', '方法 (1)：選定 {0} 上之工作點 → 設計偏壓電阻。', 'Method (1): choose an operating point on the ___ → design the bias resistors.',
    [S(['特性曲線', '負載線', 'VTC', '電路圖'])], '投影片 3-110 (1)。');
  C('flow', 5, '方法 (2)', '方法 (2)：由偏壓電路 → {0} 切輸出特性曲線 → 驗證 Q。', 'Method (2): from the bias circuit → the ___ cuts the output curves → verify Q.',
    [S(['負載線', '分壓線', '飽和邊界', '轉移曲線'])], '投影片 3-110 (2)。');
  C('flow', 6, 'NOTE：區域', '選 Q 時第一個要檢查：Q 是否在 {0}？', 'When choosing Q, first check: is Q in the ___ region?',
    [S(['飽和區', '非飽和區', '截止區', '崩潰區'])], '投影片 3-110 NOTE：是否在飽和區。');
  C('flow', 7, 'NOTE：擺幅', '選 Q 時還要看輸出 {0} 是否足夠。', 'When choosing Q, also check whether the output ___ is large enough.',
    [S(['擺幅', '電阻', '頻率', '溫度'])], '投影片 3-110 NOTE：擺幅是否足夠。');
  C('flow', 8, 'NOTE：功率', '選 Q 時也要看 {0} 功率消耗是否合理。', 'When choosing Q, also check whether the ___ power dissipation is reasonable.',
    [S(['靜態（直流）', '交流', '瞬時', '視在'])], '投影片 3-110 NOTE：靜態（直流）功率消耗是否合理。');

  /* ═════════ 02 由特性曲線設計偏壓電阻 ═════════ */
  C('curve2r', 1, '要讀哪些量', '由特性曲線設計偏壓電阻：要先找出工作點的 V_GSQ、V_DSQ 和 {0}。', 'To design bias resistors from the curves, first find V_GSQ, V_DSQ and ___ at the Q-point.',
    [S(['I_DQ', 'V_TN', 'K_n', 'R_D'])], '投影片 3-111 NOTE。');
  C('curve2r', 2, 'Q 在哪條曲線', '曲線上的 Q 落在哪一條曲線，就告訴你 {0}。', 'The curve on which Q lies tells you ___.',
    [S(['V_GSQ', 'V_DSQ', 'I_DQ', 'R_D'])], '每條曲線對應一個 V_GS；板書：V_GSQ = 2 (V)。');
  C('curve2r', 3, '為什麼 V_G = V_GSQ', '這個電路 V_G = V_GSQ，因為 I_G = 0 而且 {0}。', 'In this circuit V_G = V_GSQ because I_G = 0 and ___.',
    [S(['S 接地', 'R_D = 0', 'V_DD = 0', 'D 接地'])], '板書電路：S 直接接地，V_S = 0。');
  C('curve2r', 4, '輸入迴路管誰', 'R_1、R_2 由 {0} 迴路決定。', 'R_1 and R_2 are set by the ___ loop.',
    [S(['輸入（分壓）', '輸出', '回授', '交流'])], '板書：V_G = V_DD × R_2/(R_1 + R_2)。');
  C('curve2r', 5, '輸出迴路管誰', 'R_D 由 {0} 迴路 V_DD − I_D·R_D − V_DS = 0 求出。', 'R_D is found from the ___ loop V_DD − I_D·R_D − V_DS = 0.',
    [S(['輸出', '輸入', '分壓', '閘極'])], '板書 (2) 求 R_D：輸出迴路。');
  C('curve2r', 6, '缺一條式子', '分壓只有一條式子，兩個未知數 R_1、R_2 還需要題目給 {0}。', 'The divider gives only one equation; for two unknowns R_1, R_2 the problem must also give ___.',
    [S(['R_1 ∥ R_2', 'R_D', 'I_DQ', 'V_TN'])], '板書：由題意 R_1∥R_2 = 12K。', true);
  C('curve2r', 7, '湊並聯的技巧', '板書把 ① 乘上 {0}，讓式子裡長出 R_1R_2/(R_1 + R_2)。', 'On the board, ① is multiplied by ___ so that R_1R_2/(R_1 + R_2) appears.',
    [S(['R_1/R_1', 'R_2/R_2', 'V_DD/V_DD', '(R_1 + R_2)'])], '板書：5 × R_2R_1/(R_1 + R_2) × 1/R_1 = 2，圈起來那坨由 ② 換成 12K。', true);
  C('curve2r', 8, '先求哪一個', '湊完並聯後，先解出的是 {0}。', 'After forming the parallel term, the first resistor solved is ___.',
    [S(['R_1', 'R_2', 'R_D', 'R_S'])], '板書：5 × 12K × 1/R_1 = 2 ⇒ R_1 = 30K，再得 R_2。', true);

  /* ═════════ 03 給偏壓電路畫負載線找 Q ═════════ */
  C('r2ll', 1, '負載線從哪來', '負載線方程式由 {0} 迴路 V_DD − I_D·R_D − V_DS = 0 而來。', 'The load-line equation comes from the ___ loop V_DD − I_D·R_D − V_DS = 0.',
    [S(['輸出', '輸入', '閘極', '分壓'])], '板書 (1) Load Line 方程式：由輸出迴路。');
  C('r2ll', 2, 'I_D(INT)', '求 I_D(INT) 時，把 {0} 代入負載線方程式。', 'To find I_D(INT), substitute ___ into the load-line equation.',
    [S(['(0, I_D(INT))', '(V_DS(INT), 0)', '(V_DSQ, I_DQ)', '(V_DD, V_DD/R_D)'])], '板書：(0, I_D(INT)) 代入 Load Line 方程式。');
  C('r2ll', 3, 'I_D(INT) 等於', 'I_D(INT) = {0}。', 'I_D(INT) = ___.',
    [S(['V_DD/R_D', 'V_DD', 'V_DD·R_D', 'I_DQ'])], '板書：I_D(INT) = 5/20K = V_DD/R_D。');
  C('r2ll', 4, 'V_DS(INT) 等於', 'V_DS(INT) = {0}。', 'V_DS(INT) = ___.',
    [S(['V_DD', 'V_DD/R_D', 'V_DSQ', 'V_GS − V_TN'])], '板書：V_DS(INT) = V_DS = 5 (V) = V_DD。');
  C('r2ll', 5, '截距誰決定', '兩個截距由外在電路的 {0} 決定。', 'The two intercepts are set by the external circuit: ___.',
    [S(['V_DD 與 R_D', 'V_TN 與 K_n', 'R_1 與 R_2', 'V_GSQ'])], '板書 Note (1)：兩個截距由外在電路（偏壓 V_DD 和偏壓電阻 R_D）決定。');
  C('r2ll', 6, '候選點', '負載線和特性曲線族會切出很多工作點，稱為 {0}。', 'The load line cuts the family of curves at many points, called ___.',
    [S(['候選點', '轉態點', '截止點', '夾止點'])], '板書 Note (2)。');
  C('r2ll', 7, '誰決定 Q', '由 {0} 決定是哪一個工作點。', 'The Q-point is picked out by ___.',
    [S(['V_GSQ', 'V_DD', 'R_D', 'I_D(INT)'])], '板書 Note (3)：由 V_GS 決定；V_GSQ = 2 V（由電路）。', true);
  C('r2ll', 8, '用曲線的好處', '用輸出特性曲線找 Q 的好處：可以預測 {0} 和工作點變化。', 'The benefit of finding Q on the output curves: you can predict the ___ and how Q moves.',
    [S(['交流工作狀況（大約可以振多大）', '直流電源大小', '元件溫度', 'V_TN'])], '板書 Note (5)；講義：不然就像 Ex 3-3 直接算 Q 就好。');

  /* ═════════ 06 反相器 VTC（3-136） ═════════ */
  C('vtc', 1, 'VTC 是什麼', '電壓轉移特性是以 {0} 為橫軸、輸出電壓為縱軸的曲線。', 'A voltage transfer characteristic plots output voltage against ___.',
    [S(['輸入電壓', '時間', '電流', '頻率'])], '投影片 3-136：反向器的輸入輸出特性曲線。');
  C('vtc', 2, '反相器輸入輸出', '反相器的 v_I = v_GS，v_O = {0}。', 'For the inverter, v_I = v_GS and v_O = ___.',
    [S(['v_DS', 'v_GS', 'i_D·R_D', 'V_DD'])], '投影片 3-136 圖上的標示。');
  C('vtc', 3, 'v_GS 很小', 'v_GS 很小時，v_DS {0}。', 'When v_GS is very small, v_DS is ___.',
    [S(['很大', '很小', '等於 0', '等於 V_TN'])], '投影片 3-136：v_GS 很小 v_DS 很大。');
  C('vtc', 4, 'v_GS 很大', 'v_GS 很大時，v_DS {0}。', 'When v_GS is very large, v_DS is ___.',
    [S(['很小', '很大', '等於 V_DD', '不變'])], '投影片 3-136：v_GS 很大 v_DS 很小。');
  C('vtc', 5, '左段', 'VTC 最左邊平的那段，電晶體在 {0}。', 'In the flat left part of the VTC, the transistor is in ___.',
    [S(['cutoff', 'Sat. region', 'non-sat. region', '崩潰區'])], '投影片 3-136 橫軸標示：cutoff → Sat. region → non-sat. region。');
  C('vtc', 6, '中段', 'VTC 中間斜坡那段，電晶體在 {0}。', 'In the steep middle part of the VTC, the transistor is in ___.',
    [S(['Sat. region', 'cutoff', 'non-sat. region', '截止'])], '投影片 3-136。');
  C('vtc', 7, '右段', 'VTC 最右邊、v_O 很小那段，電晶體在 {0}。', 'In the right part where v_O is very small, the transistor is in ___.',
    [S(['non-sat. region', 'Sat. region', 'cutoff', '夾止'])], '投影片 3-136。');
  C('vtc', 8, '哪段能放大', '要把小訊號線性放大，Q 要放在 VTC 的 {0}。', 'To amplify a small signal linearly, Q must sit on the ___ of the VTC.',
    [S(['中間斜坡（飽和區）', '左邊平段', '右邊平段', '任何地方'])], '投影片 3-136、3-137：飽和區在工作點附近做線性放大。', true);

  window.__CH38C = { name: 'ch38c', title: 'CH3 PART 8 觀念填充', items };
})();
