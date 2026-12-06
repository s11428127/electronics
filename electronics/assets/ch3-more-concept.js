/* ============================================================
   電子學 CH3 觀念填充（12/6 新增）—— 只考講義 PART 5（3-28～3-93）與 11/25、12/1、12/2 板書寫過的內容
   window.__CH34C（name 'ch34c'）；sec：ac（PART 3）、ex32 sym dmos dpmos cmos sum（PART 4）、clm body dcwhy dc（PART 5）
   每節 8 題；選項正解寫在第一個（hw.js 會打亂）；選項不能有標籤、底線。
   ============================================================ */
(function () {
  'use strict';
  const S = o => ({ o, a: 0 });
  const items = [];
  const PG = { ac: 'ch3-part3.html', ex32: 'ch3-part4.html', sym: 'ch3-part4.html', dmos: 'ch3-part4.html', dpmos: 'ch3-part4.html', cmos: 'ch3-part4.html', sum: 'ch3-part4.html', clm: 'ch3-part5.html', body: 'ch3-part5.html', dcwhy: 'ch3-part5.html', dc: 'ch3-part5.html' };
  const NO = { ac: '03', ex32: '04', sym: '05', dmos: '06', dpmos: '07', cmos: '08', sum: '09', clm: '01', body: '02', dcwhy: '04', dc: '05' };
  const sub = s => s.replace(/(^|[^A-Za-z])([A-Za-zγλφμ])_([A-Za-z0-9()]+)/g, '$1$2<sub>$3</sub>');
  const C = (sec, n, title, q, en, b, ex) => items.push({ id: 'c34' + sec + '-' + n, kind: 'cf', sec, no: NO[sec] + '-' + n, link: PG[sec] + '#' + sec, title, q: sub(q), en: sub(en), b, ex });

  /* PART 3 §03 交流與 VCCS */
  C('ac', 1, '加在汲極', '固定 V_GS、只在汲極加交流 v_ds，飽和區的 Δi_D = {0}。', 'With V_GS fixed and an ac v_ds on the drain, Δi_D in saturation = ___.',
    [S(['0', 'gm·vds', 'vds/R', '無限大'])], '投影片 3-28 (a)：只有直流電流。');
  C('ac', 2, '加在閘極', '固定 V_DS、在閘極加交流 v_gs，產生的交流電流 i_d = {0}。', 'With V_DS fixed and an ac v_gs on the gate, i_d = ___.',
    [S(['gm·vgs', 'vds/ro', '0', 'Kn·vgs'])], '投影片 3-28 (b)。');
  C('ac', 3, '等效電阻', '3-29 的概念：v_gs(t) 用電場控制，讓 D–S 之間像一顆會變的 {0}。', 'In 3-29, v_gs(t) makes D–S act like a time-varying ___.',
    [S(['電阻 RDS(t)', '電容', '電感', '二極體'])], '投影片 3-29。');
  C('ac', 4, '為什麼有交流電流', 'V_DS 是固定直流，但 R_DS 在變，所以 i_D(t) = {0} 會上下擺。', 'Since R_DS varies, i_D(t) = ___ swings.',
    [S(['VDS / RDS(t)', 'VDS · RDS(t)', 'RDS(t) / VDS', 'VGS / RDS(t)'])], '投影片 3-29。');
  C('ac', 5, '交流電阻', '理想飽和區的交流輸出電阻 r_o = ∂v_DS/∂i_D = {0}。', 'In ideal saturation, r_o = ___.',
    [S(['∞', '0', 'VDS/ID', '1/Kn'])], '投影片 3-30。');
  C('ac', 6, '直流電阻', '飽和區的直流電阻 R_DC = V_DS/I_D 是 {0}，固定 V_GS 時隨 V_DS 增加而 {1}。', 'In saturation R_DC = V_DS/I_D is ___ and ___ as V_DS increases.',
    [S(['有限值', '無限大', '零', '負的']), S(['增大', '減小', '不變', '變成零'])], '投影片 3-30 表格。');
  C('ac', 7, 'VCCS', '理想 MOSFET 在飽和區可以看成 {0}。', 'In saturation an ideal MOSFET is a ___.',
    [S(['電壓控制電流源', '電流控制電壓源', '理想電壓源', '固定電阻'])], '投影片 3-30、3-38。');
  C('ac', 8, '電流由誰決定', '飽和區的 i_D 主要由 {0} 決定，而非 v_DS。', 'In saturation i_D is set mainly by ___, not v_DS.',
    [S(['VGS', 'VDS', 'VDD', '基板電壓'])], '投影片 3-38 物理意義 2。');

  /* PART 4 §03 PMOS 導通與 Example 3.2 */
  C('ex32', 1, '求什麼', 'Example 3.2 要求的是讓 PMOS 偏壓在飽和區所需的 {0}。', 'Example 3.2 finds the ___ needed to bias a PMOS in saturation.',
    [S(['源汲電壓 vSD', '閘極電流', '臨界電壓', '導電參數'])], '投影片 3-49 Objective。');
  C('ex32', 2, '第一步', 'Example 3.2 先用 {0} 公式，從 i_D 反解 v_SG。', 'Example 3.2 first uses the ___ equation to solve for v_SG.',
    [S(['飽和區', '非飽和區', '截止區', '崩潰區'])], '投影片 3-49。');
  C('ex32', 3, '答案', 'K_p = 0.2 mA/V²、V_TP = −0.5 V、i_D = 0.5 mA → v_SG = {0}。', 'With K_p = 0.2, V_TP = −0.5 V, i_D = 0.5 mA, v_SG = ___.',
    [S(['2.08 V', '1.58 V', '0.5 V', '2.58 V'])], '投影片 3-49：(v_SG − 0.5)² = 2.5。');
  C('ex32', 4, '飽和條件', '要在飽和區：v_SD > v_SD(sat) = {0}。', 'For saturation: v_SD > v_SD(sat) = ___.',
    [S(['vSG + VTP', 'vSG − VTP', 'vGS − VTN', 'VTP'])], '投影片 3-49。');
  C('ex32', 5, '數字', 'Example 3.2 算出 v_SD 要大於 {0}。', 'In Example 3.2, v_SD must exceed ___.',
    [S(['1.58 V', '2.08 V', '0.5 V', '0 V'])], '2.08 − 0.5。');
  C('ex32', 6, 'Comment', '電晶體在飽和或非飽和區，由 {0} 共同決定。', 'Saturation or nonsaturation depends on ___ together.',
    [S(['閘源電壓和汲源電壓', '只有閘源電壓', '只有汲源電壓', '基板電壓'])], '投影片 3-49 Comment。');
  C('ex32', 7, 'PMOS 電流方向', '對 PMOS，i_D {0} 汲極為正（電流 S → D）。', 'For a PMOS, i_D is positive when flowing ___ the drain.',
    [S(['流出', '流入', '繞過', '不經過'])], '投影片 3-43、3-44。');
  C('ex32', 8, '水平電場', 'PMOS 的水平電場條件：v_DS {0} 0（或 v_SD > 0）。', 'PMOS horizontal field: v_DS ___ 0.',
    [S(['<', '>', '=', '≥'])], '投影片 3-48。');

  /* PART 4 §04 電路符號 */
  C('sym', 1, 'Fig 3.12(a)', '慣用符號中，垂直實線是 Gate，垂直 {0} 表示通道為增強型。', 'In Fig 3.12(a), the vertical ___ line means enhancement mode.',
    [S(['虛線（斷開）', '粗實線', '雙線', '曲線'])], '投影片 3-50 (1)。');
  C('sym', 2, '氧化層', '實線和虛線之間的空白表示 {0}，把 Gate 和通道隔開。', 'The gap between the lines represents the ___.',
    [S(['絕緣的氧化層', '空乏區', '反轉層', '基板'])], '投影片 3-50 (2)。');
  C('sym', 3, '基板箭頭', 'NMOS 的基板是 P 型、通道是 n 型，所以基板箭頭 {0}。', 'For NMOS the body arrow points ___.',
    [S(['由 Body 指向通道', '由通道指向 Body', '向上', '不畫'])], '投影片 3-50 (3)：二極體箭頭 P → N。');
  C('sym', 4, '簡化符號', 'Fig 3.12(b)：大部分 NMOS 基板與 Source 相連，元件中有箭頭的那一端是 {0}。', 'In Fig 3.12(b), the terminal with the arrow is the ___.',
    [S(['Source', 'Drain', 'Gate', 'Body'])], '投影片 3-51。');
  C('sym', 5, '箭頭意思', 'Fig 3.12(b) 箭頭的方向是 {0} 的方向。', 'The arrow in Fig 3.12(b) shows the direction of ___.',
    [S(['電流', '電子', '電場', '電洞'])], '投影片 3-51。');
  C('sym', 6, 'PMOS 的圈圈', 'Fig 3.13(c) E-PMOS 比 NMOS 多了一個 {0} 符號。', 'In Fig 3.13(c), the E-PMOS has an extra ___.',
    [S(['小圓圈 o', '箭頭', '虛線', '電池'])], '投影片 3-52 Remark。');
  C('sym', 7, '約定俗成', 'NMOS 習慣畫成上方 {0}、下方 {1}；PMOS 反過來。', 'NMOS is drawn with ___ on top and ___ at the bottom.',
    [S(['D', 'S', 'G', 'B']), S(['S', 'D', 'G', 'B'])], '投影片 3-50、3-52。');
  C('sym', 8, '標 D、S', '電路圖中 NMOS、PMOS 的電流都往下流，所以可以推論：NMOS 上方是 {0}、PMOS 上方是 {1}。', 'Since current flows downward, the top of an NMOS is ___ and the top of a PMOS is ___.',
    [S(['D', 'S', 'G', 'B']), S(['S', 'D', 'G', 'B'])], '投影片 3-53：根據電路圖標出 D、S 極。');

  /* PART 4 §05 D-NMOS */
  C('dmos', 1, 'V_TN 正負', 'N 通道空乏型 MOSFET 的 V_TN {0} 0（跟增強型 NMOS 不同）。', 'For a D-NMOS, V_TN ___ 0.',
    [S(['<', '>', '=', '≥'])], '投影片 3-54 Remark。');
  C('dmos', 2, 'vGS = 0', 'D-NMOS 在 v_GS = 0 時，通道 {0}，可產生電流。', 'At v_GS = 0, a D-NMOS channel ___.',
    [S(['已存在', '不存在', '被夾止', '是 P 型'])], '投影片 3-55 (a)。');
  C('dmos', 3, '空乏模式', 'v_GS < 0：通道厚度 {0}，導電度 {1}。', 'For v_GS < 0, channel thickness ___ and conductivity ___.',
    [S(['減小', '增加', '不變', '變無限大']), S(['減小', '增加', '不變', '變無限大'])], '投影片 3-55 (b)。');
  C('dmos', 4, '關閉通道', 'v_GS = V_TN（< 0）時，空間電荷區與 N 通道完全重疊，i_D = {0}。', 'At v_GS = V_TN, i_D = ___.',
    [S(['0', 'IDSS', '無限大', 'Kn'])], '投影片 3-55 (b)。');
  C('dmos', 5, '增強模式', 'v_GS > 0：正閘極電壓讓電子累積於通道，i_D {0}。', 'For v_GS > 0, i_D ___.',
    [S(['增加', '減少', '變成 0', '不變'])], '投影片 3-55 (c)。');
  C('dmos', 6, 'IDSS', 'I_DSS 叫做 {0}。', 'I_DSS is the ___.',
    [S(['零閘源電壓飽和汲極電流', '最大崩潰電流', '次臨界電流', '漏電流'])], '投影片 3-56 NOTE。');
  C('dmos', 7, '轉移公式', '空乏型飽和區可以寫成 i_D = I_DSS(1 − {0})²。', 'In saturation, i_D = I_DSS(1 − ___)².',
    [S(['vGS/VTN', 'VTN/vGS', 'vDS/VTN', 'vGS·VTN'])], '投影片 3-58 推導。');
  C('dmos', 8, '板書垂直電場', '12/2 板書：D-NMOS 的空乏模式垂直電場條件是 {0}。', 'Board 12/2: the depletion-mode condition for a D-NMOS is ___.',
    [S(['VTN < VGS < 0', 'VGS > VTN > 0', 'VGS < VTN < 0', 'VGS > 0'])], '12/2 板書：截止區是 V_GS < V_TN < 0。');

  /* PART 4 §06 D-PMOS */
  C('dpmos', 1, 'V_TP 正負', 'P 通道空乏型 MOSFET 的 V_TP {0} 0。', 'For a D-PMOS, V_TP ___ 0.',
    [S(['>', '<', '=', '≤'])], '投影片 3-54、3-61。');
  C('dpmos', 2, '關通道', 'D-PMOS 在 v_SG = 0 時 P 通道已存在，要關閉通道需在閘極加 {0} 電壓。', 'To close the channel of a D-PMOS, apply a ___ gate voltage.',
    [S(['正', '負', '零', '交流'])], '投影片 3-61 (1)。');
  C('dpmos', 3, '空乏模式', '12/2 板書：D-PMOS 空乏模式 {0}。', 'Board 12/2: the depletion-mode condition for a D-PMOS is ___.',
    [S(['VTP > VGS > 0', 'VGS < VTP < 0', 'VGS > VTP > 0', 'VGS < 0'])], '12/2 板書（−V_TP < V_SG < 0）。');
  C('dpmos', 4, '增強模式', 'D-PMOS 增強模式：V_GS {0} 0（V_SG > 0）。', 'D-PMOS enhancement mode: V_GS ___ 0.',
    [S(['<', '>', '=', '≥'])], '12/2 板書。');
  C('dpmos', 5, '截止', 'D-PMOS 截止：V_GS > V_TP > 0，也就是 V_SG < {0}。', 'D-PMOS cutoff: V_SG < ___.',
    [S(['−VTP', 'VTP', '0', '|VTP| + 1'])], '12/2 板書截止區。');
  C('dpmos', 6, '水平電場', 'D-PMOS 的水平電場：V_DS {0} 0，P 型慣用 V_SD > 0。', 'D-PMOS horizontal field: V_DS ___ 0.',
    [S(['<', '>', '=', '≥'])], '12/2 板書。');
  C('dpmos', 7, '分界點', 'PMOS 的 V_SD(sat) = {0}。', 'For a PMOS, V_SD(sat) = ___.',
    [S(['VSG + VTP', 'VSG − VTP', 'VGS − VTN', 'VTP − VSG'])], '12/2 板書：NMOS 的 V_GS − V_TN 改寫。');
  C('dpmos', 8, '載子', 'p channel 從 S 流到 D 的載子是 {0}，所以電流 S → D。', 'In a p channel the carriers flowing S → D are ___.',
    [S(['電洞', '電子', '正離子', '負離子'])], '12/2 板書。');

  /* PART 4 §07 CMOS */
  C('cmos', 1, '定義', 'CMOS 技術是在同一晶片上同時使用 {0}。', 'CMOS uses ___ on the same chip.',
    [S(['n 通道與 p 通道元件', '只有 NMOS', '只有 BJT', '二極體與電阻'])], '投影片 3-63。');
  C('cmos', 2, '優點', '講義：CMOS 的優點 {0} NMOS 與 PMOS。', 'CMOS advantages ___ NMOS and PMOS.',
    [S(['遠大於', '遠小於', '等於', '無關於'])], '投影片 3-63 (1)。');
  C('cmos', 3, 'Kn = Kp', '設計時 K_n、K_p 必須相同，但 μ_p 與 μ_n 不同，所以要調整電晶體的 {0}。', 'Since μ_p ≠ μ_n, designers adjust the ___ so K_n = K_p.',
    [S(['寬長比', '氧化層材料', '臨界電壓', '電源電壓'])], '投影片 3-63 (2)。');
  C('cmos', 4, '結構', 'Fig 3.19：PMOS 直接做在 n 型基板上，NMOS 做在 {0} 上。', 'In Fig 3.19 the NMOS is built in a ___.',
    [S(['p 型井', 'n 型井', '氧化層', '金屬層'])], '投影片 3-63、3-64。');
  C('cmos', 5, '隔離', 'NMOS 與 PMOS 之間以 {0} 隔離。', 'The NMOS and PMOS are isolated by ___.',
    [S(['氧化物 SiO2', '金屬', '多晶矽', '空氣'])], '投影片 3-64。');
  C('cmos', 6, '輸入 0', 'CMOS 反相器輸入 0：PMOS {0}、NMOS {1}，輸出為 1。', 'CMOS inverter with input 0: PMOS ___, NMOS ___.',
    [S(['導通', '截止', '崩潰', '飽和到底']), S(['截止', '導通', '崩潰', '短路'])], '投影片 3-65。');
  C('cmos', 7, '輸入 1', 'CMOS 反相器輸入 1（V_in = V_DD）：{0} 導通，輸出為 0。', 'With input 1, the ___ conducts and the output is 0.',
    [S(['NMOS', 'PMOS', '兩顆都', '兩顆都不'])], '投影片 3-65。');
  C('cmos', 8, '用途', 'CMOS 兩種最基本電路：CMOS 反相器與 {0}。', 'The two basic CMOS circuits are the inverter and the ___.',
    [S(['CMOS 開關', '整流器', '振盪器', '倍壓器'])], '投影片 3-64。');

  /* PART 4 §08 四種 MOSFET 總整理 */
  C('sum', 1, 'E-NMOS', 'n-channel 增強型：V_TN {0} 0。', 'n-channel enhancement: V_TN ___ 0.', [S(['>', '<', '=', '≤'])], '投影片 3-66、Table 3.1。');
  C('sum', 2, 'D-NMOS', 'n-channel 空乏型：V_TN {0} 0。', 'n-channel depletion: V_TN ___ 0.', [S(['<', '>', '=', '≥'])], 'Table 3.1。');
  C('sum', 3, 'E-PMOS', 'p-channel 增強型：V_TP {0} 0。', 'p-channel enhancement: V_TP ___ 0.', [S(['<', '>', '=', '≥'])], 'Table 3.1。');
  C('sum', 4, 'D-PMOS', 'p-channel 空乏型：V_TP {0} 0。', 'p-channel depletion: V_TP ___ 0.', [S(['>', '<', '=', '≤'])], 'Table 3.1。');
  C('sum', 5, 'NMOS ON', 'NMOS（增強或空乏）導通條件都是 v_GS {0} V_TN。', 'An NMOS is ON when v_GS ___ V_TN.', [S(['>', '<', '=', '≤'])], '投影片 3-66。');
  C('sum', 6, 'PMOS ON', 'PMOS（增強或空乏）導通條件都是 v_SG {0} −V_TP。', 'A PMOS is ON when v_SG ___ −V_TP.', [S(['>', '<', '=', '≤'])], '投影片 3-66。');
  C('sum', 7, '取代原則', 'NMOS 公式變 PMOS：所有電壓下標 {0}，V_TN 用 {1} 代入。', 'To get PMOS equations: reverse subscripts and replace V_TN with ___.',
    [S(['相反', '不變', '加倍', '取絕對值']), S(['−VTP', 'VTP', '0', '|VTN|'])], '投影片 3-42、Table 3.1。');
  C('sum', 8, 'Kn Kp', 'Table 3.1 NOTE：K_n {0} 0、K_p {1} 0。', 'Table 3.1: K_n ___ 0 and K_p ___ 0.', [S(['>', '<', '=', '≤']), S(['>', '<', '=', '≤'])], '投影片 3-43。');

  /* PART 5 §01 通道長度調變 */
  C('clm', 1, '現象', 'v_DS > v_DS(sat) 時，反轉電荷為零的位置從 Drain 往 {0} 移動，等效通道長度降低。', 'When v_DS > v_DS(sat), the zero-charge point moves toward the ___.',
    [S(['Source', 'Drain', 'Gate', 'Body'])], '投影片 3-70。');
  C('clm', 2, '名稱', '這個現象叫 {0}。', 'This effect is called ___.', [S(['通道長度調變', '基板效應', '次臨界導通', '崩潰效應'])], '投影片 3-70。');
  C('clm', 3, '結果', '通道長度調變讓飽和區 i_D–v_DS 的斜率 {0} 0。', 'Channel-length modulation makes the saturation slope ___ 0.', [S(['≠', '=', '<', '恆為'])], '投影片 3-70。');
  C('clm', 4, '修正公式', '考慮 λ 後：i_D = K_n(v_GS − V_TN)²({0})。', 'With λ: i_D = K_n(v_GS − V_TN)²(___).', [S(['1 + λvDS', '1 − λvDS', 'λvDS', '1 + λvGS'])], '投影片 3-72 (3.7)。');
  C('clm', 5, '爾利電壓', '曲線延長線交於 v_DS = −V_A，V_A 叫 {0}，V_A = {1}。', 'The curves extrapolate to −V_A, called the ___; V_A = ___.',
    [S(['爾利電壓', '崩潰電壓', '臨界電壓', '飽和電壓']), S(['1/λ', 'λ', '−λ', 'λ/2'])], '投影片 3-72。');
  C('clm', 6, 'r_o', '輸出電阻 r_o ≅ {0}。', 'The output resistance r_o ≅ ___.', [S(['1/(λ IDQ)', 'λ IDQ', 'IDQ/VA', 'VA·IDQ'])], '投影片 3-73 (3.9b)。');
  C('clm', 7, '交流模型', '板書 12/1：r_o 有限時 i_d = g_m v_gs + {0}。', 'Board 12/1: with finite r_o, i_d = g_m v_gs + ___.', [S(['vds/ro', 'ro/vds', 'gm vds', '0'])], '12/1 板書、投影片 3-74。');
  C('clm', 8, 'ro 無窮大', 'r_o → ∞ 時，v_ds 的交流變化 {0} 造成小訊號電流變化。', 'When r_o → ∞, v_ds changes ___ change the small-signal current.', [S(['不會', '會', '一定會加倍', '會反向'])], '投影片 3-74 (1)、12/1 板書。');

  /* PART 5 §02 基板效應 */
  C('body', 1, '前提', '之前都假設基板與源極 {0}，所以臨界電壓是常數。', 'Until now the body was assumed ___ to the source.', [S(['相連', '斷開', '反接', '短路到 VDD'])], '投影片 3-75。');
  C('body', 2, 'IC 裡', '積體電路中，所有 n-channel MOSFET 的基板都接在一起，接到電路中 {0} 的電壓。', 'In an IC all NMOS bodies connect to the ___ voltage.', [S(['最負', '最正', '中間', '浮接'])], '投影片 3-76。');
  C('body', 3, 'M2', 'Fig 3.21：M1 的 v_DS ≠ 0，所以 M2 的 Source 與 P 基板電位 {0}。', 'In Fig 3.21 the M2 source and the body are at ___ potentials.', [S(['不同', '相同', '都為零', '都為 VDD'])], '投影片 3-77。');
  C('body', 4, '接面', 'M2 的 Source 與 P 型基板之間是 {0} 的 PN 接面。', 'The M2 source–body junction is ___.', [S(['逆偏', '順偏', '零偏', '崩潰'])], '投影片 3-77。');
  C('body', 5, '影響', 'v_SB ↑ → V_TN {0} → i_D {1}。', 'v_SB ↑ → V_TN ___ → i_D ___.', [S(['↑', '↓', '不變', '變 0']), S(['↓', '↑', '不變', '無限大'])], '投影片 3-78 Remark。');
  C('body', 6, '第二閘極', '本體（B 極）可視為 MOSFET 的 {0}，可以控制門檻電壓。', 'The body acts like a ___ controlling the threshold.', [S(['第二閘極', '第二汲極', '第二源極', '電容'])], '投影片 3-78。');
  C('body', 7, '公式', 'V_TN = V_TN0 + γ[√(2φ_f + v_SB) − √(2φ_f)]，V_TN0 是 {0} 時的門檻電壓。', 'V_TN0 is the threshold when ___.', [S(['vSB = 0', 'vGS = 0', 'vDS = 0', 'γ = 0'])], '投影片 3-78。');
  C('body', 8, 'γ', 'γ 叫本體臨界參數（body-effect parameter），典型值約 {0}。', 'The typical value of γ is about ___.', [S(['0.5（V 的 1/2 次方）', '5 V', '0.026 V', '650'])], '投影片 3-78。');

  /* PART 5 §04 為什麼要直流偏壓 */
  C('dcwhy', 1, '目的', '電晶體要把小訊號不失真的放大，必須先給予適當的 {0}。', 'To amplify without distortion, the transistor needs proper ___.', [S(['偏壓（直流）', '交流訊號', '負載電容', '散熱片'])], '投影片 3-83。');
  C('dcwhy', 2, '直流分析', '直流分析就是 {0}。', 'DC analysis is ___.', [S(['偏壓設計', '頻率響應', '小訊號增益', '雜訊分析'])], '投影片 3-83。');
  C('dcwhy', 3, '沒有偏壓', '沒有直流偏壓：{0}。', 'Without dc bias: ___.', [S(['不會全週期放大', '一定線性放大', '輸出更大', '電流更穩'])], '投影片 3-85。');
  C('dcwhy', 4, '線性條件', '有直流偏壓時，v_gs 夠小，Q 點附近近似 {0} → 線性放大。', 'With small v_gs, the curve near Q is approximately ___.', [S(['直線', '拋物線', '指數', '水平線'])], '投影片 3-86 (1)。');
  C('dcwhy', 5, 'Q 點太邊', 'Q 點靠近歐姆區（非飽和區）或截止區，輸出會被 {0}。', 'If Q is near the ohmic or cutoff region, the output is ___.', [S(['截掉而失真', '放大更多', '變直流', '不受影響'])], '投影片 3-86 (2)。');
  C('dcwhy', 6, '大訊號', '輸入 v_gs 太大時，即使有偏壓也會變成 {0} 放大。', 'With a large v_gs the amplification becomes ___.', [S(['非線性', '線性', '零', '反相不變'])], '投影片 3-87。');
  C('dcwhy', 7, '耦合電容', '耦合電容 C_G、C_D：對直流 {0}，對交流 {1}。', 'Coupling capacitors: DC ___, AC ___.', [S(['幾乎不通', '短路', '放大', '反相']), S(['可以通過', '開路', '被擋住', '被放大'])], '投影片 3-88。');
  C('dcwhy', 8, '旁路電容', '旁路電容 C_S：對直流幾乎是 {0}，對交流幾乎是 {1}。', 'Bypass capacitor C_S: DC ___, AC ___.', [S(['開路', '短路', '電阻', '電源']), S(['短路到地', '開路', '電阻', '電源'])], '投影片 3-88。');

  /* PART 5 §05 共源極直流分析 */
  C('dc', 1, '直流等效', '畫直流等效電路時，交流電壓源令為 {0}，電容 {1}。', 'For the dc equivalent, ac sources are ___ and capacitors are ___.',
    [S(['0（短路）', '開路', '加倍', '不變']), S(['開路', '短路', '保留', '換成電阻'])], '投影片 3-84。');
  C('dc', 2, 'I_G', 'MOSFET 的閘極電流 I_G = {0}，所以 V_G 直接用分壓算。', 'I_G = ___, so V_G comes from the divider.', [S(['0', 'ID', 'IS', 'VDD/R1'])], '投影片 3-90。');
  C('dc', 3, 'Step 1', 'MOSFET 直流分析 Step 1：先假設偏在 {0}。', 'Step 1: assume the MOSFET is in ___.', [S(['飽和區', '非飽和區', '截止區', '崩潰區'])], '投影片 3-89。');
  C('dc', 4, 'Step 3', 'Step 3 要檢查 V_GS > V_TN 且 V_DS {0} V_DS(sat)。', 'Step 3 checks V_GS > V_TN and V_DS ___ V_DS(sat).', [S(['>', '<', '=', '≤'])], '投影片 3-89。');
  C('dc', 5, '不符合', '若 V_GS > V_TN 但 V_DS < V_DS(sat)，電晶體偏在 {0}。', 'If V_GS > V_TN but V_DS < V_DS(sat), it is in the ___.', [S(['非飽和區（Triode）', '飽和區', '截止區', '崩潰區'])], '投影片 3-89。');
  C('dc', 6, 'V_DS', '共源極電路：V_DS = {0}。', 'In the common-source circuit, V_DS = ___.', [S(['VDD − ID·RD', 'VDD + ID·RD', 'ID·RD', 'VG − VTN'])], '投影片 3-90。');
  C('dc', 7, '功率', '電晶體消耗功率 P_T = {0}。', 'The transistor power P_T = ___.', [S(['ID·VDS', 'ID·VGS', 'VDD·ID', 'ID²·RD'])], '投影片 3-90。');
  C('dc', 8, 'Example 3.3', 'Example 3.3：V_GS = 2 V、K_n = 0.1、V_TN = 1 → I_D = {0}、V_DS = {1}。', 'Example 3.3: I_D = ___ and V_DS = ___.',
    [S(['0.1 mA', '0.2 mA', '0.4 mA', '1 mA']), S(['3 V', '2 V', '1 V', '5 V'])], '投影片 3-93。');

  window.__CH34C = { name: 'ch34c', title: 'CH3 PART 3～5 觀念填充（12/6）', items };
})();
