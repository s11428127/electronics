/* ============================================================
   電子學第 3 次考試（CH2 PART 4 ＋ CH3 到 3-113）觀念＋公式選擇填充（使用者 12/14：不要算數字，考觀念、公式）
   window.__MT3C（name 'mt3c'）；sec：f-filter f-clamp f-multi f-fet f-pinch f-pmos f-dmos f-clm f-bias
   特別加強使用者 HW4 錯過的點（非飽和前項不平方、PMOS −V_TP／K_p／箭頭、D-NMOS 導通條件、充電中 v_C、最後答案用修正後的值）
   選項正解寫在第一個，hw.js 會打亂；下拉選項不能有 <sup>、底線 → 次方用 ²、下標直接連寫（VGS）
   ============================================================ */
(function () {
  'use strict';
  const S = o => ({ o, a: 0 });
  const items = [];
  const NO = { 'f-filter': 'A', 'f-clamp': 'B', 'f-multi': 'C', 'f-fet': 'D', 'f-pinch': 'E', 'f-pmos': 'F', 'f-dmos': 'G', 'f-clm': 'H', 'f-bias': 'I' };
  const LINK = { 'f-filter': 'ch2-part4.html#filter', 'f-clamp': 'ch2-part4.html#clamp', 'f-multi': 'ch2-part4.html#multi', 'f-fet': 'ch3-part2.html#on', 'f-pinch': 'ch3-part3.html#regions', 'f-pmos': 'ch3-part4.html#pmosb', 'f-dmos': 'ch3-part4.html#dmos', 'f-clm': 'ch3-part5.html#clm', 'f-bias': 'ch3-part6.html#rsdc' };
  const sub = s => s.replace(/(^|[^A-Za-z])([A-Za-zγλμ′])_([A-Za-z0-9]+(?:\(sat\))?)/g, '$1$2<sub>$3</sub>');
  const C = (sec, n, title, q, en, b, ex, mine) => items.push({ id: 'mt3' + sec.slice(2) + '-' + n, kind: 'cf', sec, no: NO[sec] + '-' + n, link: LINK[sec], title: sub(title) + (mine ? '　⚠ HW4 錯過' : ''), q: sub(q), en: sub(en), b: b.map(x => ({ o: x.o.map(o => o.replace(/_/g, '')), a: 0 })), ex: sub(ex) });

  /* ═════════ A 濾波、漣波、整流器設計 ═════════ */
  C('f-filter', 1, '全波漣波公式', '全波整流加電容濾波，V_r ≈ V_M / ({0})。', 'For a full-wave rectifier with a filter capacitor, V_r ≈ V_M / (___).',
    [S(['2fRC', 'fRC', '2πfRC', 'RC/f'])], '全波一個輸入週期充兩次電，分母多一個 2；半波才是 fRC。');
  C('f-filter', 2, '半波漣波公式', '半波整流加電容濾波，V_r ≈ V_M / ({0})。', 'For a half-wave rectifier with a filter capacitor, V_r ≈ V_M / (___).',
    [S(['fRC', '2fRC', 'πfRC', 'f/RC'])], '半波一個週期只充一次電。');
  C('f-filter', 3, 'C 和漣波', '其他不變，想把漣波 V_r 減半，C 要 {0}。', 'To halve V_r with everything else fixed, C must be ___.',
    [S(['加倍', '減半', '不變', '變成四倍'])], 'V_r 和 C 成反比。');
  C('f-filter', 4, '負載變重', '負載電阻 R 變小（負載電流變大），漣波 V_r 會 {0}。', 'If the load resistance R decreases, the ripple V_r ___.',
    [S(['變大', '變小', '不變', '變成 0'])], 'V_r ∝ 1/R：負載抽越多電流，電容放電越快。');
  C('f-filter', 5, '導通時間', '漣波越小，二極體每週期導通的時間越 {0}，峰值電流越 {1}。', 'The smaller the ripple, the ___ the diode conduction time and the ___ the peak diode current.',
    [S(['短', '長', '不變', '一半']), S(['大', '小', '不變', '等於負載電流'])], '電荷要在很短的時間補回去，所以電流很尖。');
  C('f-filter', 6, '二極體什麼時候通', '有濾波電容時，二極體只在 {0} 時導通。', 'With a filter capacitor, the diode conducts only when ___.',
    [S(['v_S 比電容電壓高出 Vγ（峰值附近）', 'v_S > 0 的整個半週', 'v_S < 0', '電容放電時'])], '陰極接在電容上，電容電壓一直很高，只有峰值附近 v_S 才追得上。');
  C('f-filter', 7, '橋式二次側峰值', '橋式整流器：二次側峰值 v_S(max) = 輸出峰值 + {0}。', 'Bridge rectifier: v_S(max) = peak output + ___.',
    [S(['2Vγ', 'Vγ', '0', '4Vγ'])], '橋式每半週有兩顆二極體串在路上。');
  C('f-filter', 8, '匝數比用什麼除', '算變壓器匝數比 N_1/N_2 時，要用 {0} 相除。', 'The turns ratio N_1/N_2 is found by dividing ___ values.',
    [S(['rms 值', '峰值', '平均值', '峰對峰值'])], '市電 120 V 是 rms，所以二次側也要用 rms（峰值 /√2）。');
  C('f-filter', 9, '二次側要寫幾個值', 'Design Example 2.4 問「二次側電壓的峰值和 rms 值」，答案要寫 {0}。', 'When asked for the peak and rms secondary voltage, you must give ___.',
    [S(['峰值和 rms 兩個數字', '只寫峰值', '只寫 rms', '只寫匝數比'])], 'HW4 你漏過 rms：v_S,rms = v_S(max)/√2。', true);
  C('f-filter', 10, '橋式 PIV', '橋式整流器每顆二極體的 PIV = {0}。', 'In a bridge rectifier, the PIV of each diode = ___.',
    [S(['vS(max) − Vγ', 'vS(max)', '2vS(max)', 'vS(max) + Vγ'])], '逆偏那顆承受 v_S(max) 扣掉同一迴路上導通那顆的 Vγ（作業給的公式）。');
  C('f-filter', 11, '峰值電流公式', '全波整流加電容濾波，i_D,peak ≅ (V_M/R)[1 + π√({0})]。', 'For a full-wave rectifier with a filter capacitor, i_D,peak ≅ (V_M/R)[1 + π√(___)].',
    [S(['2VM/Vr', 'Vr/2VM', 'VM/Vr', '2Vr/VM'])], '漣波越小，根號裡越大，峰值電流越大。');

  /* ═════════ B 箝位器 ═════════ */
  C('f-clamp', 1, '箝位器的作用', '箝位器會 {0}。', 'A clamper ___.',
    [S(['平移直流準位，波形形狀不變', '把波形削掉一段', '把交流變直流', '把振幅放大'])], '削掉一段的是截波器。');
  C('f-clamp', 2, '開始充電', 'v_C 還是 0 時，D 開始導通的條件是 v_S ≥ {0}。', 'While v_C = 0, the diode turns on when v_S ≥ ___.',
    [S(['VB + Vγ', 'Vγ', 'VB', 'VM'])], 'KVL：v_S = v_C + v_D + V_B，v_D 要到 Vγ。');
  C('f-clamp', 3, '充電中的 v_C', 'D 導通、電容充電中（v_S 還在往峰值漲），v_C = {0}。', 'While the capacitor is charging, v_C = ___.',
    [S(['vS − (VB + Vγ)', 'VM − (VB + Vγ)', '0', 'vS'])], '充電中 v_C 跟著 v_S 一起漲；V_M − (…) 是充滿以後的值。你 HW4 寫成 V_M − (…)。', true);
  C('f-clamp', 4, '充滿後的 v_C', '過了峰值，電容電壓 hold 在 {0}。', 'After the peak, v_C is held at ___.',
    [S(['VM − (VB + Vγ)', 'vS − (VB + Vγ)', 'VM', '0'])], 'v_S 到 V_M 那一刻充滿。');
  C('f-clamp', 5, '充電中的 v_O', '充電中，輸出 v_O = {0}。', 'While charging, v_O = ___.',
    [S(['VB + Vγ', 'vS', '0', 'VM'])], 'D 通時輸出被 D＋V_B 夾住。');
  C('f-clamp', 6, '穩態 v_O', '穩態 v_O = {0}。', 'In steady state, v_O = ___.',
    [S(['vS − [VM − (VB + Vγ)]', 'vS', 'VB + Vγ', 'vS + VM'])], 'v_O = v_S − v_C，v_C 已經固定。');
  C('f-clamp', 7, '穩態最低點', '穩態 v_O 的最低點是 {0}。', 'The minimum of v_O in steady state is ___.',
    [S(['−2VM + (VB + Vγ)', '−VM', '−VM + (VB + Vγ)', '−2VM'])], '代 v_S = −V_M。');
  C('f-clamp', 8, '為什麼不放電', '過了峰值後電容不放電，是因為 {0}。', 'After the peak, the capacitor does not discharge because ___.',
    [S(['D 不通，理想電容沒有放電路徑', '電容漏電', 'v_S 變大', 'D 一直導通'])], '輸出不接負載、D 逆偏 → 電荷走不掉。');
  C('f-clamp', 9, 'D 導通的時間', '整個過程中 D 只在 {0} 導通。', 'The diode conducts only ___.',
    [S(['第一個週期 t_1 到 T/4', '每個正半週', '每個負半週', '一直導通'])], '之後 v_O 最高剛好碰到 V_B + Vγ，D 不再導通。');
  C('f-clamp', 10, '峰對峰值', '箝位後 v_O 的峰對峰值 {0}。', 'After clamping, the peak-to-peak value of v_O ___.',
    [S(['不變，還是 2VM', '變成 VM', '變成 0', '變成 VB + Vγ'])], '只平移，不壓縮。');

  /* ═════════ C 多二極體、邏輯閘 ═════════ */
  C('f-multi', 1, '驗證 ON', '假設二極體 ON，算完要檢查 {0}。', 'After assuming a diode is ON, check that ___.',
    [S(['ID > 0', 'VD < Vγ', 'ID < 0', 'VD > VM'])], 'ON 的二極體電流要往順向流。');
  C('f-multi', 2, '驗證 OFF', '假設二極體 OFF，算完要檢查 {0}。', 'After assuming a diode is OFF, check that ___.',
    [S(['VD < Vγ', 'ID > 0', 'VD > Vγ', 'ID = Vγ'])], 'OFF 的二極體兩端電壓不夠導通。');
  C('f-multi', 3, '電流算出負的', '假設 ON 卻算出電流是負的，代表 {0}。', 'A negative current for a diode assumed ON means ___.',
    [S(['假設錯了，改成 OFF 重算', '答案就是負的', '二極體崩潰', '電阻接反'])], '二極體不能逆向導通。');
  C('f-multi', 4, '最後答案用哪組', '第一次假設錯、改假設重算後，最後答案要寫 {0}。', 'After correcting a wrong assumption, the final answer must use ___.',
    [S(['改假設後重算的數字', '第一次假設的數字', '兩次的平均', '比較大的那個'])], '第一次的數字整組作廢。你 HW4 的 Example 2.11 抄成了第一次的 1.86 mA。', true);
  C('f-multi', 5, 'OR 閘輸出', '二極體 OR 閘的輸出 ≈ {0}。', 'The output of a diode OR gate ≈ ___.',
    [S(['最高的輸入 − Vγ', '最低的輸入 + Vγ', '所有輸入的平均', '0'])], '電壓最高那顆先通，其他逆偏。');
  C('f-multi', 6, 'AND 閘輸出', '二極體 AND 閘的輸出 ≈ {0}。', 'The output of a diode AND gate ≈ ___.',
    [S(['最低的輸入 + Vγ', '最高的輸入 − Vγ', 'VCC', '所有輸入的和'])], '電壓最低那顆把輸出往下拉。');
  C('f-multi', 7, 'OR 閘誰通', '二極體 OR 閘有好幾個輸入時，導通的是 {0}。', 'In a multi-input diode OR gate, the diode that conducts is ___.',
    [S(['輸入電壓最高的那顆', '輸入電壓最低的那顆', '全部都通', '全部都不通'])], '輸出被最高那顆決定，其他二極體陰極比陽極高 → OFF。');
  C('f-multi', 8, '多二極體第一步', '多二極體電路的第一步通常是 {0}。', 'The first step for a multi-diode circuit is usually ___.',
    [S(['先猜每顆的 ON／OFF', '直接寫指數方程', '把所有二極體短路', '把所有電阻拿掉'])], '猜 → 算 → 驗證 → 不對就改。');

  /* ═════════ D FET 入門、E-NMOS 導通條件與公式 ═════════ */
  C('f-fet', 1, '剖面圖中間那層', 'MOS 的閘極和基板之間隔著 {0}。', 'Between the gate and the substrate of a MOSFET is ___.',
    [S(['氧化層 SiO2', 'n+ 區', '空乏區', '金屬'])], '剖面圖一定要標出來——你 HW4 漏標過。', true);
  C('f-fet', 2, 'E-NMOS 的 V_TN', '增強型 NMOS 的臨界電壓 V_TN {0} 0。', 'For an enhancement NMOS, V_TN ___ 0.',
    [S(['>', '<', '=', '≤'])], '要加正閘極電壓才吸得出電子通道。');
  C('f-fet', 3, 'E-NMOS 截止', '增強型 NMOS 的截止條件寫成 {0}。', 'The cutoff condition of an E-NMOS is ___.',
    [S(['vGS < VTN', 'vGS < VTN < 0', 'vDS < 0', 'vGS > VTN'])], 'V_TN > 0，不要多寫「< 0」（那是空乏型）。你 HW4 寫過 V_GS < V_TN < 0。', true);
  C('f-fet', 4, '非飽和區範圍', 'E-NMOS 非飽和區：v_GS > V_TN 且 {0}。', 'E-NMOS nonsaturation: v_GS > V_TN and ___.',
    [S(['0 < vDS < vGS − VTN', 'vDS ≥ vGS − VTN', 'vDS < 0', 'vGS < VTN'])], '汲極端還沒夾止。');
  C('f-fet', 5, '飽和區範圍', 'E-NMOS 飽和區：v_GS > V_TN 且 {0}。', 'E-NMOS saturation: v_GS > V_TN and ___.',
    [S(['vDS ≥ vGS − VTN', '0 < vDS < vGS − VTN', 'vDS = 0', 'vGS < VTN'])], 'v_DS 超過分界點就夾止。');
  C('f-fet', 6, '非飽和公式', 'E-NMOS 非飽和區 i_D = {0}。', 'In nonsaturation, i_D = ___.',
    [S(['Kn[2(vGS − VTN)vDS − vDS²]', 'Kn[2(vGS − VTN)²vDS − vDS²]', 'Kn(vGS − VTN)²', 'Kn[2(vGS − VTN)vDS + vDS²]'])], '只有 v_DS 平方，前項 (v_GS − V_TN) 不平方。你 HW4 把前項平方了。', true);
  C('f-fet', 7, '飽和公式', 'E-NMOS 飽和區 i_D = {0}。', 'In saturation, i_D = ___.',
    [S(['Kn(vGS − VTN)²', 'Kn[2(vGS − VTN)vDS − vDS²]', 'Kn(vGS − VTN)vDS', 'Kn vDS²'])], '括號平方，裡面沒有 v_DS。');
  C('f-fet', 8, '飽和區跟誰無關', '理想飽和區的 i_D 跟 {0} 無關。', 'In ideal saturation, i_D is independent of ___.',
    [S(['vDS', 'vGS', 'Kn', 'VTN'])], '所以飽和區曲線是水平線。');
  C('f-fet', 9, 'v_DS(sat)', 'E-NMOS 的 v_DS(sat) = {0}。', 'For an E-NMOS, v_DS(sat) = ___.',
    [S(['vGS − VTN', 'vGS + VTN', 'VTN − vGS', 'vDS − VTN'])], '非飽和與飽和的分界點。');
  C('f-fet', 10, '零偏時', 'E-NMOS 在 v_GS = 0 時，S 和 D 之間像 {0}。', 'At v_GS = 0, the region between S and D of an E-NMOS acts like ___.',
    [S(['背對背的兩顆二極體', '一條導線', '一顆電阻', '一顆電容'])], 'n⁺–p–n⁺，兩個 pn 接面方向相反 → 電流 0。');
  C('f-fet', 11, 'NMOS 電流方向', 'NMOS 的電子從 S 流到 D，所以電流 {0}。', 'In an NMOS, electrons flow S to D, so current flows ___.',
    [S(['D → S', 'S → D', 'G → S', 'B → D'])], '電流方向和電子相反。');
  C('f-fet', 12, 'E-NMOS 工作電壓', 'B、S 接地時，E-NMOS 的工作電壓是 v_GS {0} V_TN > 0、v_DS {1} 0。', 'With B and S grounded, an E-NMOS needs v_GS ___ V_TN > 0 and v_DS ___ 0.',
    [S(['>', '<', '=', '≤']), S(['>', '<', '=', '≤'])], 'G 正建通道、D 正讓電流 D → S。');

  /* ═════════ E 夾止、三區、K_n ═════════ */
  C('f-pinch', 1, '夾止條件', '汲極端剛好夾止時，v_GD = {0}。', 'At pinch-off at the drain end, v_GD = ___.',
    [S(['VTN', '0', 'vGS', 'vDS'])], '汲極端剩下的閘極電壓剛好等於門檻，等價於 v_DS = v_GS − V_TN。');
  C('f-pinch', 2, '夾止點移動', 'v_DS 再超過 v_DS(sat)，夾止點會 {0}。', 'When v_DS exceeds v_DS(sat), the pinch-off point ___.',
    [S(['往源極 S 移', '往汲極 D 移', '消失', '跑到閘極'])], '這就是之後通道長度調變的來源。');
  C('f-pinch', 3, '小 v_DS', 'v_DS 很小時，MOSFET 像一顆 {0}。', 'For very small v_DS, the MOSFET acts like a ___.',
    [S(['由 v_GS 控制的電阻', '電流源', '二極體', '電容'])], 'i_D 和 v_DS 近似成正比，斜率由 v_GS 決定。');
  C('f-pinch', 4, '開關', 'MOSFET 當開關用，要操作在 {0}。', 'As a switch, a MOSFET operates in ___.',
    [S(['截止區和非飽和區', '飽和區', '只有飽和區和截止區', '崩潰區'])], 'OFF＝截止；ON＝非飽和（像小電阻）。');
  C('f-pinch', 5, '放大器', 'MOSFET 當放大器用，要操作在 {0}。', 'As an amplifier, a MOSFET operates in ___.',
    [S(['飽和區', '非飽和區', '截止區', '崩潰區'])], 'i_D 只受 v_GS 控制 → 電壓控制電流源。');
  C('f-pinch', 6, 'K_n 公式', 'K_n = {0}。', 'K_n = ___.',
    [S(['(μn Cox / 2)(W/L)', 'μn Cox (L/W)', '(W/L) / μn', 'μn Cox W L'])], '寬長比越大，K_n 越大。');
  C('f-pinch', 7, 'k′<sub>n</sub> 是什麼', '製程參數 k′<sub>n</sub> = {0}。', 'The process parameter k′<sub>n</sub> = ___.',
    [S(['μn Cox', 'μn Cox / 2', 'W/L', 'Cox / μn'])], '所以 K_n = (k′<sub>n</sub>/2)(W/L)。');
  C('f-pinch', 8, '設計能改的', '電路設計者主要靠改 {0} 來調 K_n。', 'A circuit designer adjusts K_n mainly by changing ___.',
    [S(['W/L 寬長比', '電子遷移率 μn', '氧化層材料', '溫度'])], 'μ_n、C_ox 由製程決定。');
  C('f-pinch', 9, '三區分界的虛線', 'i_D–v_DS 曲線族上那條虛線（拋物線）是 {0}。', 'The dashed parabola on the i_D–v_DS family is ___.',
    [S(['每條曲線的夾止點連線 vDS = vGS − VTN', '負載線', 'vGS = 0 那條', '崩潰電壓'])], '左邊非飽和、右邊飽和。');

  /* ═════════ F PMOS、符號 ═════════ */
  C('f-pmos', 1, 'E-PMOS 的 V_TP', '增強型 PMOS 的 V_TP {0} 0。', 'For an enhancement PMOS, V_TP ___ 0.',
    [S(['<', '>', '=', '≥'])], '要負閘極才吸得出電洞通道。');
  C('f-pmos', 2, 'PMOS 截止', 'E-PMOS 的截止條件用 v_SG 寫成 {0}。', 'The E-PMOS cutoff condition in terms of v_SG is ___.',
    [S(['vSG < −VTP', 'vSG < VTP', 'vSG > −VTP', 'vSD < 0'])], 'V_TP 是負的，−V_TP 才是正的門檻。你 HW4 漏了負號。', true);
  C('f-pmos', 3, 'PMOS 分界點', 'E-PMOS 的 v_SD(sat) = {0}。', 'For an E-PMOS, v_SD(sat) = ___.',
    [S(['vSG + VTP', 'vSG − VTP', 'vGS − VTP', 'VTP − vSG'])], '跟 NMOS 的 v_GS − V_TN 同一個意思（V_TP 是負的，所以是 +）。');
  C('f-pmos', 4, 'PMOS 飽和公式', 'E-PMOS 飽和區 i_D = {0}。', 'In saturation, an E-PMOS has i_D = ___.',
    [S(['Kp(vSG + VTP)²', 'Kn(vSG + VTP)²', 'Kp(vSG − VTP)²', 'Kp(vSG + Tp)²'])], 'PMOS 用 K_p、(v_SG + V_TP)。你 HW4 寫成 K_n 和 Tp。', true);
  C('f-pmos', 5, 'PMOS 非飽和公式', 'E-PMOS 非飽和區 i_D = {0}。', 'In nonsaturation, an E-PMOS has i_D = ___.',
    [S(['Kp[2(vSG + VTP)vSD − vSD²]', 'Kp[2(vSG + VTP)²vSD − vSD²]', 'Kp(vSG + VTP)²', 'Kn[2(vGS − VTN)vDS − vDS²]'])], '跟 NMOS 長一樣，下標全部換成 SG、SD。');
  C('f-pmos', 6, 'PMOS 電流方向', 'PMOS 的電洞從 S 流到 D，所以電流 {0}。', 'In a PMOS, holes flow S to D, so current flows ___.',
    [S(['S → D', 'D → S', 'G → S', 'B → S'])], '電流方向和電洞相同；所以 S 要比 D 高。');
  C('f-pmos', 7, 'PMOS 工作電壓', 'B、S 接地時，E-PMOS 的工作電壓是 v_GS {0} V_TP < 0、v_DS {1} 0。', 'With B and S grounded, an E-PMOS needs v_GS ___ V_TP < 0 and v_DS ___ 0.',
    [S(['<', '>', '=', '≥']), S(['<', '>', '=', '≥'])], 'G 負、D 負（D 比 S 低）。');
  C('f-pmos', 8, 'NMOS 四端符號箭頭', '課本 (a) 四端符號，NMOS 的 B 箭頭 {0}。', 'In the four-terminal symbol (a), the NMOS body arrow points ___.',
    [S(['指向通道（P → N）', '從通道指出來', '畫在源極', '不用畫'])], '箭頭＝pn 接面方向：p 基板 → n 通道。B 腳一定要有箭頭（你 HW4 漏過）。', true);
  C('f-pmos', 9, 'PMOS 四端符號箭頭', '課本 (a) 四端符號，PMOS 的 B 箭頭 {0}。', 'In the four-terminal symbol (a), the PMOS body arrow points ___.',
    [S(['從通道指出來（P → N）', '指向通道', '畫在汲極', '不用畫'])], 'p 通道 → n 基板，跟 NMOS 相反。');
  C('f-pmos', 10, '(b) 符號箭頭代表', '課本 (b) 符號的箭頭畫在 {0} 上，方向代表 {1}。', 'In symbol (b), the arrow is on ___ and shows the direction of ___.',
    [S(['源極 S', '汲極 D', '閘極 G', '基板 B']), S(['電流', '電子', '電場', 'pn 接面'])], '有箭頭的那端就是 S。');
  C('f-pmos', 11, 'PMOS (b) 箭頭', 'PMOS 的 (b) 符號，S 上的箭頭 {0}。', 'In PMOS symbol (b), the arrow on S points ___.',
    [S(['指向元件內部（電流流進 S）', '指向元件外部', '指向閘極', '不用畫'])], '記「箭頭＝電流方向」：PMOS 電流從 S 流進去。你 HW4 畫反過。', true);
  C('f-pmos', 12, '增強型通道畫法', '課本 (a) 四端符號，增強型的通道畫成 {0}。', 'In symbol (a), the channel of an enhancement device is drawn as ___.',
    [S(['斷開的三段（虛線）', '一條連續實線', '加粗實線', '一個圓圈'])], '一開始沒有通道 → 斷開；空乏型才是連續實線。');

  /* ═════════ G 空乏型、CMOS ═════════ */
  C('f-dmos', 1, 'D-NMOS 的 V_TN', '空乏型 NMOS 的 V_TN {0} 0。', 'For a depletion NMOS, V_TN ___ 0.',
    [S(['<', '>', '=', '≥'])], 'v_GS = 0 就已經有通道，要加負電壓才關得掉。');
  C('f-dmos', 2, 'D-NMOS 導通', '空乏型 NMOS 導通的條件是 {0}。', 'A depletion NMOS conducts when ___.',
    [S(['vGS > VTN（正負都可以）', 'VTN < 0 < vGS', 'vGS > 0', 'vGS < VTN'])], '空乏模式 V_TN < v_GS < 0 也會通。你 HW4 寫成 V_TN < 0 < V_GS。', true);
  C('f-dmos', 3, '空乏模式', 'D-NMOS 的空乏模式是 {0}。', 'Depletion-mode operation of a D-NMOS means ___.',
    [S(['VTN < vGS < 0，通道變薄', 'vGS > 0，通道變厚', 'vGS < VTN，截止', 'vDS < 0'])], '負閘極把通道裡的電子推走。');
  C('f-dmos', 4, '增強模式', 'D-NMOS 的增強模式是 {0}。', 'Enhancement-mode operation of a D-NMOS means ___.',
    [S(['vGS > 0，通道變厚', 'VTN < vGS < 0', 'vGS < VTN', 'vGS = VTN'])], '正閘極再吸更多電子。');
  C('f-dmos', 5, 'I_DSS', 'I_DSS = {0}，是 v_GS = {1} 時的飽和電流。', 'I_DSS = ___, the saturation current at v_GS = ___.',
    [S(['Kn VTN²', 'Kn VTN', 'Kn/VTN', 'VTN²/Kn']), S(['0', 'VTN', '−VTN', 'VDD'])], '代 v_GS = 0 進 K_n(v_GS − V_TN)²。');
  C('f-dmos', 6, 'D-NMOS 飽和公式', 'D-NMOS 飽和區 i_D = {0}。', 'In saturation, a D-NMOS has i_D = ___.',
    [S(['Kn(vGS − VTN)²', 'Kn[2(vGS − VTN)vDS − vDS²]', 'IDSS vDS', 'Kn vGS²'])], '公式跟 E-NMOS 一樣，只是 V_TN < 0。你 HW4 把飽和寫成非飽和公式。', true);
  C('f-dmos', 7, '輸入特性', 'D-NMOS 的輸入特性 i_D–v_GS（飽和區）是一條從 {0} 開始的拋物線。', 'The input characteristic i_D–v_GS of a D-NMOS is a parabola starting at ___.',
    [S(['VTN（負的）', '0', 'IDSS', 'VDD'])], '跟縱軸交在 I_DSS。');
  C('f-dmos', 8, '空乏模式偏壓', '畫 D-NMOS 空乏模式偏壓電路，V_GS 電池的 {0} 接閘極。', 'In the depletion-mode bias circuit, the ___ terminal of the V_GS battery connects to the gate.',
    [S(['負端', '正端', '兩端都', '不用接'])], '兩種接法都要畫；增強模式才是正端接 G。你 HW4 只畫了增強模式。', true);
  C('f-dmos', 9, 'B 要不要接地', '題目說「B 與 S 接在一起接地」，偏壓電路的 B 腳 {0}。', 'If B and S are tied and grounded, the body terminal in the bias circuit ___.',
    [S(['要畫接地，跟 S 接在一起', '空著不接', '接到 V_DD', '接到閘極'])], '你 HW4 的 D-NMOS 漏畫 B 接地。', true);
  C('f-dmos', 10, 'D 型符號', '課本空乏型 (b) 簡化符號，通道畫成 {0}。', 'In the simplified depletion symbol (b), the channel is drawn ___.',
    [S(['加粗的實線', '斷開三段', '虛線', '圓圈'])], '講義：若空乏型通道加厚。');
  C('f-dmos', 11, 'CMOS', 'CMOS 反相器是用 {0} 組成的。', 'A CMOS inverter is made of ___.',
    [S(['一顆 NMOS 加一顆 PMOS', '兩顆 NMOS', '兩顆 PMOS', '一顆 NMOS 加一顆二極體'])], 'Complementary＝互補。');

  /* ═════════ H 通道長度調變、基板效應、直流分析 ═════════ */
  C('f-clm', 1, '通道長度調變', 'v_DS 超過 v_DS(sat) 再加大，有效通道長度 {0}，電流 {1}。', 'Beyond v_DS(sat), increasing v_DS makes the effective channel length ___ and the current ___.',
    [S(['變短', '變長', '不變', '變成 0']), S(['微微變大', '變小', '不變', '變成 0'])], 'L 變短 → 電流變大（像電阻變小）。');
  C('f-clm', 2, '修正後的公式', '考慮通道長度調變，飽和區 i_D = K_n(v_GS − V_TN)² × {0}。', 'With channel-length modulation, i_D = K_n(v_GS − V_TN)² × ___.',
    [S(['(1 + λ vDS)', '(1 − λ vDS)', 'λ vDS', '(1 + vDS/λ)'])], 'λ：通道長度調變參數（正值）。');
  C('f-clm', 3, '爾利電壓', '爾利電壓 V_A = {0}。', 'The Early voltage V_A = ___.',
    [S(['1/λ', 'λ', 'λ vDS', '1/(λ ID)'])], '所有曲線往左延長交在 v_DS = −V_A。');
  C('f-clm', 4, '輸出電阻', '輸出電阻 r_o ≅ {0}。', 'The output resistance r_o ≅ ___.',
    [S(['1/(λ IDQ) = VA/IDQ', 'λ IDQ', 'VA · IDQ', '1/λ'])], '飽和曲線斜率的倒數。');
  C('f-clm', 5, 'λ = 0', 'λ = 0（忽略通道長度調變）時，r_o = {0}。', 'With λ = 0, r_o = ___.',
    [S(['∞', '0', 'VA', '1'])], '飽和曲線完全水平。');
  C('f-clm', 6, '小訊號汲極電流', '有通道長度調變時，小訊號 i_d = g_m v_gs + {0}。', 'With channel-length modulation, the small-signal i_d = g_m v_gs + ___.',
    [S(['vds/ro', 'ro vds', 'gm vds', '0'])], 'λ = 0 時這一項消失。');
  C('f-clm', 7, '基板效應', '基板效應：NMOS 的 V_SB 增加時，V_TN {0}。', 'Body effect: as V_SB increases, V_TN ___.',
    [S(['上升（更難導通）', '下降', '不變', '變負'])], '空乏區變寬。');
  C('f-clm', 8, '為什麼要直流偏壓', '放大器要先給直流偏壓，是為了 {0}。', 'An amplifier is DC-biased first in order to ___.',
    [S(['選好 Q 點，讓交流小訊號線性放大', '讓電晶體截止', '省電', '讓 vDS = 0'])], 'Q 點選在飽和區。');
  C('f-clm', 9, '直流等效', '做共源極直流分析時，耦合電容 C_C 當作 {0}。', 'In DC analysis of the CS circuit, the coupling capacitor C_C is treated as ___.',
    [S(['開路', '短路', '電阻', '電壓源'])], '直流下電容不通，交流源也歸零。');
  C('f-clm', 10, '直流分析第一步', 'MOSFET 直流分析，判定導通後通常先假設 {0}。', 'In MOSFET DC analysis, after checking it is on, first assume ___.',
    [S(['飽和區', '非飽和區', '截止區', '崩潰區'])], '算完再驗證 V_DS > V_DS(sat)，不成立改非飽和重算。');

  /* ═════════ I R_S 回授、負載線、偏壓設計 ═════════ */
  C('f-bias', 1, '溫度與 V_TN', '溫度升高，E-NMOS 的 V_TN {0}，I_D {1}。', 'As temperature rises, V_TN of an E-NMOS ___ and I_D ___.',
    [S(['下降', '上升', '不變', '變負']), S(['上升', '下降', '不變', '變成 0'])], '本質載子濃度增加 → 熱跑脫的起點。');
  C('f-bias', 2, '熱跑脫', '沒有 R_S 時，T↑ → I_D↑ → 更熱 → … 這叫 {0}。', 'Without R_S, the loop T↑ → I_D↑ → hotter … is called ___.',
    [S(['熱跑脫（thermal runaway）', '基板效應', '通道長度調變', '夾止'])], '加 R_S 就能拉回來。');
  C('f-bias', 3, '加 R_S 後的 V_GS', '源極接 R_S 後，V_GS = {0}。', 'With a source resistor R_S, V_GS = ___.',
    [S(['VG − ID·RS', 'VG', 'VG + ID·RS', 'ID·RS'])], 'V_S = I_D R_S，不再接地。');
  C('f-bias', 4, 'R_S 的作用', 'R_S 讓 I_D 變大時 V_GS {0}，把 I_D 拉回來。', 'R_S makes V_GS ___ when I_D increases, pulling I_D back.',
    [S(['變小', '變大', '不變', '變負無限大'])], '負回授，像溫控。');
  C('f-bias', 5, '有 R_S 要解什麼', '有 R_S 時，(V_G − V_GS)/R_S = K_n(V_GS − V_TN)² 是 V_GS 的 {0}。', 'With R_S, (V_G − V_GS)/R_S = K_n(V_GS − V_TN)² is a ___ in V_GS.',
    [S(['二次方程式', '一次方程式', '指數方程式', '恆等式'])], '兩個根要挑。');
  C('f-bias', 6, '取哪個根', '二次式兩個根要取 V_GS {0} V_TN 的那個。', 'Pick the root with V_GS ___ V_TN.',
    [S(['>', '<', '=', '≤'])], '另一根會截止，跟飽和假設矛盾。');
  C('f-bias', 7, '有 R_S 的 V_DS', '有 R_S 時，V_DS = V_DD − I_D × ({0})。', 'With R_S, V_DS = V_DD − I_D × (___).',
    [S(['RD + RS', 'RD', 'RS', 'R1 + R2'])], 'I_D 同時流過 R_D 和 R_S。');
  C('f-bias', 8, '負載線方程式', '共源極電路的負載線是 {0}。', 'The load line of a CS circuit is ___.',
    [S(['VDS = VDD − ID·RD', 'ID = Kn(VGS − VTN)²', 'VDS = VGS − VTN', 'VGS = VG − ID·RS'])], '輸出迴路 KVL。');
  C('f-bias', 9, '負載線端點', '負載線的兩個端點是 (V_DD, 0) 和 (0, {0})。', 'The load line ends at (V_DD, 0) and (0, ___).',
    [S(['VDD/RD', 'VDD·RD', 'RD/VDD', 'VDD'])], 'V_DS = 0 時 I_D = V_DD/R_D。');
  C('f-bias', 10, '負載線斜率', '在 i_D–v_DS 圖上，負載線斜率 = {0}。', 'On the i_D–v_DS plane, the slope of the load line = ___.',
    [S(['−1/RD', '−RD', '1/RD', 'RD'])], 'I_D = V_DD/R_D − V_DS/R_D。');
  C('f-bias', 11, 'Q 點', 'Q 點是負載線和 {0} 的交點。', 'The Q-point is where the load line meets ___.',
    [S(['VGS 決定的那一條特性曲線', 'vDS(sat) 虛線', '縱軸', '橫軸'])], '跟虛線的交點是轉態點。');
  C('f-bias', 12, 'V_GS 變大', 'V_GS 增加，Q 點沿負載線往 {0} 移。', 'As V_GS increases, the Q-point moves ___ along the load line.',
    [S(['左上', '右下', '右上', '左下'])], 'I_D↑、V_DS↓。');
  C('f-bias', 13, 'V_DSt 和 V_DS(sat)', 'V_DSt 是 {0}；V_DS(sat) 是 {1}。', 'V_DSt is ___; V_DS(sat) is ___.',
    [S(['負載線碰到飽和邊界的點', '某條曲線自己的轉折', '電源電壓', 'Q 點']), S(['某條 V_GS 曲線自己的轉折', '負載線碰到飽和邊界的點', '電源電壓', 'Q 點'])], '一個在負載線上、一個在曲線上。');
  C('f-bias', 14, 'Q 在中間', 'Q 點放在飽和區正中間，V_DSQ = {0}。', 'With Q in the middle of saturation, V_DSQ = ___.',
    [S(['(VDSt + VDD)/2', 'VDD/2', 'VDSt', 'VDD − VDSt'])], '飽和區在負載線上只占 V_DSt ～ V_DD。');
  C('f-bias', 15, '轉態點電流', 'Q 在飽和區中間時，由相似三角形，轉態點電流 I_Dt 是 I_DQ 的 {0} 倍。', 'With Q in the middle, by similar triangles I_Dt is ___ times I_DQ.',
    [S(['2', '1/2', '1', '4'])], 'Design Example 4.4 的關鍵。');
  C('f-bias', 16, '設計 R_S', 'Design Example 3.5（源極接 V⁻），R_S = ({0}) / I_DQ。', 'In Design Example 3.5 (source to V⁻), R_S = (___)/I_DQ.',
    [S(['VS − V⁻', 'VS', 'VG − VS', 'VDD − VS'])], 'R_S 下端不是地，是 V⁻。');
  C('f-bias', 17, '分壓求 R_1', '分壓偏壓設計時，V_GSQ = (R_i / R_1) · V_DD，其中 R_i = {0}。', 'For voltage-divider design, V_GSQ = (R_i/R_1)·V_DD where R_i = ___.',
    [S(['R1 ∥ R2', 'R1 + R2', 'RD', 'R2'])], '把式子湊成並聯形式。');

  C('f-bias', 18, '由 I_DQ 反求 V_GS', '設計題給 I_DQ（飽和區），V_GS = {0}。', 'Given I_DQ in saturation, V_GS = ___.',
    [S(['√(IDQ/Kn) + VTN', '√(IDQ/Kn) − VTN', 'IDQ/Kn + VTN', '√(Kn/IDQ) + VTN'])], 'I_DQ = K_n(V_GS − V_TN)² 反解（Design Example 3.5 第一步）。');
  C('f-bias', 19, '設計 R_D', 'Design Example 3.5，V_D = V_S + V_DS，R_D = ({0}) / I_DQ。', 'In Design Example 3.5, V_D = V_S + V_DS and R_D = (___)/I_DQ.',
    [S(['V⁺ − VD', 'VD', 'VD − VS', 'V⁺ − VS'])], 'R_D 上端接 V⁺。');
  C('f-bias', 20, '閘極經 R_G 接地', 'Fig 3.27 閘極經 R_G 接地、I_G = 0，所以 V_G = {0}，V_S = {1}。', 'In Fig 3.27 the gate goes to ground through R_G with I_G = 0, so V_G = ___ and V_S = ___.',
    [S(['0', 'V⁺', 'V⁻', 'VTN']), S(['−VGS', 'VGS', '0', 'V⁻'])], 'R_G 上沒電流就沒壓降。');

  window.__MT3C = { name: 'mt3c', title: '第 3 次考試觀念＋公式填充', items };
})();
