/* ============================================================
   電子學 CH3 PART 3 觀念填充題（自編練習；只考講義 3-24～3-40、3-20 補充與 11/24 板書寫過的內容）
   每一小節 8 題。選項正解寫在第一個，hw.js 會打亂；選項不能有標籤、底線。
   ============================================================ */
(function () {
  'use strict';
  const P = 'ch3-part3.html';
  const S = o => ({ o, a: 0 });
  const items = [];
  const NO = { small: '01', pinch: '02', regions: '04', kn: '05', ex31: '06', pmos: '01', pmosb: '02', table: '03' };
  const sub = s => s.replace(/(^|[^A-Za-z])([A-Za-zγμεk′])_([A-Za-z0-9()]+)/g, '$1$2<sub>$3</sub>');
  const C = (sec, n, title, q, en, b, ex) =>
    items.push({ id: 'c33' + sec + '-' + n, kind: 'cf', sec, no: NO[sec] + '-' + n, link: (['pmos', 'pmosb', 'table'].indexOf(sec) >= 0 ? 'ch3-part4.html' : P) + '#' + sec, title, q: sub(q), en: sub(en), b, ex });

  /* 01 小 v_DS */
  C('small', 1, '截止', 'Fig 3.8 中 vGS < V_TN 時，iD {0}，電晶體在 {1}。', 'In Fig 3.8, when vGS < V_TN, iD ___ and the transistor is in ___.',
    [S(['= 0', '> 0', '最大', '∝ vDS']), S(['截止區', '飽和區', '非飽和區', '崩潰區'])], '投影片 3-24 (1)。');
  C('small', 2, '比例', 'vDS 夠小且 vGS > V_TN 時，iD 與 vDS {0}。', 'For small vDS and vGS > V_TN, iD is ___ vDS.',
    [S(['成正比', '成反比', '無關', '平方成正比'])], '投影片 3-24 (2)。');
  C('small', 3, '歐姆定律', 'vDS 很小時可以把通道看成 {0}，iD = vDS / R。', 'For small vDS the channel acts like a ___.',
    [S(['電阻', '電容', '電流源', '二極體'])], '投影片 3-24、3-9。');
  C('small', 4, 'vGS 越大', '固定 vDS，vGS ↑ → 反轉層越 {0} → R {1} → iD ↑。', 'Fixed vDS, larger vGS → thicker channel → R ___.',
    [S(['厚', '薄', '長', '短']), S(['↓', '↑', '不變', '變無限大'])], '投影片 3-24 (3)。');
  C('small', 5, '斜率', 'Fig 3.8 每條直線的斜率是 {0}。', 'The slope of each line in Fig 3.8 is ___.',
    [S(['1/R', 'R', 'V_TN', 'vGS'])], '投影片 3-24 手寫：i_D = v_DS/R。');
  C('small', 6, '哪條較陡', 'vGS2 > vGS1 時，{0} 那條線比較陡。', 'If vGS2 > vGS1, the line for ___ is steeper.',
    [S(['vGS2', 'vGS1', '兩條一樣', '看 vDS'])], '投影片 3-24：v_GS2 通道 R 小。');
  C('small', 7, '線性電阻區', 'Fig 3.9(a) vDS 甚小時，通道 {0}，這段叫線性電阻區。', 'In Fig 3.9(a) with tiny vDS, the channel is ___.',
    [S(['均勻', '在汲極端變薄', '夾止', '消失'])], '投影片 3-25。');
  C('small', 8, '之後怎麼看', '講義接下來只看一條曲線，也就是固定一個 {0}。', 'From here on the notes study one curve, i.e. fixed ___.',
    [S(['vGS', 'vDS', 'iD', 'Kn'])], '投影片 3-26。');

  /* 02 夾止 */
  C('pinch', 1, 'KVL', 'vDS = vDG + vGS = vGS − {0}。', 'vDS = vDG + vGS = vGS − ___.',
    [S(['vGD', 'vGS', 'VTN', 'vSB'])], '投影片 3-25、3-26。');
  C('pinch', 2, 'vGD 變化', '固定 vGS、vDS 漸增時，vGD {0}。', 'With vGS fixed and vDS increasing, vGD ___.',
    [S(['漸減', '漸增', '不變', '等於 vDS'])], '投影片 3-25。');
  C('pinch', 3, '哪端變薄', 'vDS 漸增時，靠近 {0} 的反轉層漸薄。', 'As vDS increases, the inversion layer near the ___ thins.',
    [S(['汲極端', '源極端', '閘極', '基板'])], '投影片 3-25。');
  C('pinch', 4, '斜率', '汲極端變薄 → 增量電阻變大 → iD–vDS 斜率 {0}（三極管區）。', 'The drain end thins, so the iD–vDS slope ___.',
    [S(['漸小', '漸大', '不變', '變負'])], '投影片 3-25。');
  C('pinch', 5, '夾止點', '汲極端電子密度 = 0 的狀態叫 {0}。', 'Zero electron density at the drain end is called ___.',
    [S(['夾止', '崩潰', '反轉', '累積'])], '投影片 3-27：pinch off。');
  C('pinch', 6, 'vDS(sat)', '夾止時 vGD = V_TN，所以 vDS(sat) = {0}。', 'At pinch off vGD = V_TN, so vDS(sat) = ___.',
    [S(['vGS − VTN', 'vGS + VTN', 'VTN', 'vGS'])], '投影片 3-27、3-28。');
  C('pinch', 7, '夾止點斜率', '夾止點的 diD/dvDS {0}。', 'At pinch off, diD/dvDS ___.',
    [S(['= 0', '最大', '= 1', '無限大'])], '投影片 3-27。');
  C('pinch', 8, '過了夾止', 'vDS > vDS(sat) 後，夾止點往 {0} 移，電子到夾止點後被電場掃入汲極。', 'Beyond vDS(sat), the pinch-off point moves toward ___.',
    [S(['S', 'D', 'G', 'B'])], '投影片 3-29（Fig 3.9(d)）。');

  /* 03 三個區 */
  C('regions', 1, '三個區', 'Fig 3.10 的三個區是截止區、{0}、飽和區。', 'The three regions are cutoff, ___ and saturation.',
    [S(['非飽和區', '崩潰區', '反轉區', '累積區'])], '投影片 3-30。');
  C('regions', 2, '非飽和條件', '非飽和區：vGS > V_TN 且 vDS {0} vDS(sat)。', 'Nonsaturation: vGS > V_TN and vDS ___ vDS(sat).',
    [S(['<', '>', '=', '≥'])], '投影片 3-30、3-31。');
  C('regions', 3, '飽和公式', '飽和區 iD = {0}。', 'In saturation, iD = ___.',
    [S(['Kn(vGS − VTN)²', 'Kn[2(vGS − VTN)vDS − vDS²]', 'vDS/R', '0'])], '投影片 3-30。');
  C('regions', 4, '各曲線的夾止點', '不同 vGS 的 vDS(sat) {0}。', 'Different vGS have ___ vDS(sat).',
    [S(['都不同', '都一樣', '都是 0', '都等於 VTN'])], '投影片 3-30 紅字。');
  C('regions', 5, '虛線', '虛線上每一點滿足 iD = Kn × {0}。', 'Each point on the dashed line satisfies iD = Kn × ___.',
    [S(['vDS(sat)²', 'vDS', 'vGS', 'VTN²'])], '投影片 3-31：代 v_DS(sat) = v_GS − V_TN。');
  C('regions', 6, '數位', 'MOSFET 當數位邏輯閘（開關）時，操作在截止區與 {0} 之間。', 'As a digital switch, a MOSFET operates between cutoff and ___.',
    [S(['非飽和區', '飽和區', '崩潰區', '累積區'])], '投影片 3-31 紅字。');
  C('regions', 7, '類比', 'MOSFET 當類比放大器時，操作在 {0}。', 'As an analog amplifier, a MOSFET operates in ___.',
    [S(['飽和區', '非飽和區', '截止區', '崩潰區'])], '投影片 3-31 紅字。');
  C('regions', 8, 'r_o', '飽和區中 iD 與 vDS 無關，增量電阻 r_o {0}。', 'In saturation r_o ___.',
    [S(['= ∞', '= 0', '= 1/Kn', '= R'])], '投影片 3-32。');

  /* 04 K_n */
  C('kn', 1, '公式', 'Kn = {0}。', 'Kn = ___.',
    [S(['W μn Cox / (2L)', 'L μn Cox / (2W)', 'μn Cox', 'W / L'])], '投影片 3-32。');
  C('kn', 2, 'Cox', 'Cox 是 {0} 的氧化層電容，等於 εox / tox。', 'Cox is the oxide capacitance per ___.',
    [S(['單位面積', '整顆電晶體', '單位長度', '單位體積'])], '投影片 3-32。');
  C('kn', 3, '氧化層變薄', 'tox 變小，Cox {0}，Kn {1}。', 'Smaller tox makes Cox ___ and Kn ___.',
    [S(['變大', '變小', '不變', '變 0']), S(['變大', '變小', '不變', '變 0'])], '投影片 3-32：C_ox = ε_ox/t_ox。');
  C('kn', 4, '能力', 'Kn 代表 MOSFET 的 {0} 能力，把外加電壓轉成 iD 電流量。', 'Kn represents the MOSFET\'s ___ capability.',
    [S(['電流驅動', '耐壓', '散熱', '儲存電荷'])], '投影片 3-20 補充。');
  C('kn', 5, '誰決定', 'μn、Cox 由 {0} 決定；W/L 由 {1} 決定。', 'μn and Cox are set by the ___; W/L by the ___.',
    [S(['製程工程師', 'IC 設計工程師', '使用者', '老師']), S(['IC 設計工程師', '製程工程師', '使用者', '材料'])], '投影片 3-33。');
  C('kn', 6, 'k′n', 'k′n = μn Cox 叫做 {0}，IC 設計者無法改變。', 'k′n = μn Cox is the ___.',
    [S(['製程導電參數', '寬長比', '臨界電壓', '移動率'])], '投影片 3-33。');
  C('kn', 7, '比例', '外加電壓固定時，iD ∝ Kn ∝ {0}。', 'With fixed bias, iD ∝ Kn ∝ ___.',
    [S(['W/L', 'L/W', 'tox', 'VTN'])], '投影片 3-33。');
  C('kn', 8, '單位', 'Kn 的單位是 {0}。', 'The unit of Kn is ___.',
    [S(['A/V²', 'A/V', 'V/A', 'F/cm'])], '投影片 3-34：F/(V·s) = A/V²。');

  /* 05 Example 3.1、VCCS */
  C('ex31', 1, 'Ex 3.1 的區', 'Example 3.1 題目說電晶體偏壓在 {0}，所以用 iD = Kn(vGS − VTN)²。', 'Example 3.1 is biased in the ___.',
    [S(['飽和區', '非飽和區', '截止區', '崩潰區'])], '投影片 3-34 紅圈。');
  C('ex31', 2, 'Ex 3.1 的 Kn', 'Example 3.1 算出 Kn = {0}。', 'In Example 3.1, Kn = ___.',
    [S(['1.40 mA/V²', '0.224 mA/V²', '2.02 mA/V²', '650 mA/V²'])], '投影片 3-34。');
  C('ex31', 3, '(a)', 'Example 3.1 (a) vGS = 0.8 V 時 iD = {0}。', 'For vGS = 0.8 V, iD = ___.',
    [S(['0.224 mA', '2.02 mA', '1.40 mA', '0.4 mA'])], '1.40 × 0.4² = 0.224 mA。');
  C('ex31', 4, '(b)', 'Example 3.1 (b) vGS = 1.6 V 時 iD = {0}。', 'For vGS = 1.6 V, iD = ___.',
    [S(['2.02 mA', '0.224 mA', '1.40 mA', '0.448 mA'])], '1.40 × 1.2² = 2.016 mA。');
  C('ex31', 5, '調 Kn', '製程固定時，要提高 Kn 可以改變電晶體的 {0}。', 'For a given process, Kn is adjusted by varying ___.',
    [S(['寬度 W', '移動率', '介電常數', '臨界電壓'])], '投影片 3-34 Comment。');
  C('ex31', 6, '誰決定電流', '飽和區時 iD 主要由 {0} 決定，而非 vDS。', 'In saturation iD is mainly set by ___, not vDS.',
    [S(['VGS', 'vDS', 'Kn 以外的電阻', '基板'])], '投影片 3-35 (2)。');
  C('ex31', 7, 'VCCS', '理想 MOSFET 在飽和區可視為 {0}。', 'In saturation an ideal MOSFET is a ___.',
    [S(['電壓控制電流源', '電流控制電壓源', '理想電壓源', '短路'])], '投影片 3-35 (3)。');
  C('ex31', 8, '夾止還有電流', '飽和區雖然汲極端夾止，但 VGS 增加時通道反轉電荷量 {0}，使 iD 增加。', 'Although pinched off, increasing VGS ___ the inversion charge.',
    [S(['增加', '減少', '不變', '歸零'])], '投影片 3-35 (1)。');

  /* 06 PMOS、符號 */
  C('pmos', 1, '互補', 'PMOS 是 NMOS 的 {0} 元件。', 'PMOS is the ___ device of NMOS.',
    [S(['互補式', '相同', '空乏型', '雙極性'])], '投影片 3-36。');
  C('pmos', 2, '載子', 'PMOS 的載子是 {0}，所以是 P 通道。', 'The carriers in a PMOS are ___.',
    [S(['電洞', '電子', '正離子', '負離子'])], '投影片 3-36、3-38。');
  C('pmos', 3, 'VTP', '增強型 PMOS 的 V_TP {0} 0，vGS < V_TP 時 turn on。', 'For an E-PMOS, V_TP ___ 0.',
    [S(['小於', '大於', '等於', '不一定'])], '投影片 3-38。');
  C('pmos', 4, '電流方向', 'PMOS 的電流（電洞）從 {0} 流往 {1}。', 'In a PMOS, current flows from ___ to ___.',
    [S(['源極 S', '汲極 D', '閘極 G', '基板 B']), S(['汲極 D', '源極 S', '閘極 G', '基板 B'])], '投影片 3-38 (4)：S 高電位、D 低電位。');
  C('pmos', 5, 'vSG > 0', 'vSG > 0 表示閘極電壓 {0} 源極電壓。', 'vSG > 0 means the gate voltage is ___ the source voltage.',
    [S(['小於', '大於', '等於', '無關'])], '投影片 3-38 (5)。');
  C('pmos', 6, '空乏型符號', '另一種符號中，空乏型的通道 {0} 畫出，因為一開始就有通道。', 'In the alternative symbols, the depletion-type channel is drawn ___.',
    [S(['加厚', '斷開', '虛線', '不畫'])], '投影片 3-37。');
  C('pmos', 7, '箭頭', '另一種符號中，箭頭代表 {0}。', 'In the alternative symbols, the arrow shows ___.',
    [S(['電流方向', '電子方向', '電壓極性', '基板型態'])], '投影片 3-37。');
  C('pmos', 8, '判斷 N', '符號中電流從通道流到 S（不是從 S 流出），表示電子從 S 流到通道，所以是 {0}。', 'If the arrow shows current flowing from the channel into S, it is ___.',
    [S(['N 通道', 'P 通道', '空乏型', '雙極性'])], '投影片 3-37 左下註解。');

  /* 06+ 板書 11/25：E-PMOS 五步驟（＋11/18） */
  C('pmosb', 1, '基板', 'E-PMOS 的元件圖：兩個 p+ 做在 {0} 基板上。', 'In the E-PMOS device, the two p+ regions sit in an ___ substrate.',
    [S(['n 型', 'p 型', '本質', '金屬'])], '11/25 板書 (1) Device：N-substrate。');
  C('pmosb', 2, 'SB 接一起', 'S 和 B 接在一起，所以 V_GB {0} V_GS。', 'With S and B tied, V_GB ___ V_GS.',
    [S(['=', '>', '<', '≠'])], '11/25 板書：SB 接在一起。');
  C('pmosb', 3, '垂直電場', 'PMOS 要感應出通道（垂直電場）：V_GS {0} V_TP {1} 0。', 'To induce the channel: V_GS ___ V_TP ___ 0.',
    [S(['<', '>', '=', '≥']), S(['<', '>', '=', '≥'])], '11/25 板書：V_GS < V_TP < 0（板書例：−4 < −2 < 0）。');
  C('pmosb', 4, '慣用表法', '垂直電場另一種寫法：V_SG {0} |V_TP|。', 'Equivalently, V_SG ___ |V_TP|.',
    [S(['>', '<', '=', '≤'])], '11/25 板書：P 型慣用表法。');
  C('pmosb', 5, '水平電場', '水平電場：V_DS {0} 0，或 P 型慣用的 V_SD {1} 0。', 'Horizontal field: V_DS ___ 0, or V_SD ___ 0.',
    [S(['<', '>', '=', '≥']), S(['>', '<', '=', '≤'])], '11/25 板書。');
  C('pmosb', 6, '載子方向', '板書 11/18：n channel 從 S 流到 D 的是 {0}；p channel 從 S 流到 D 的是 {1}。', 'n channel: ___ flow S to D; p channel: ___ flow S to D.',
    [S(['電子', '電洞', '離子', '光子']), S(['電洞', '電子', '離子', '光子'])], '11/18 板書：決定電晶體電流流向。');
  C('pmosb', 7, '飽和', '板書 ⑤：飽和區 i<sub>D</sub> = K<sub>p</sub>(V<sub>SG</sub> + V<sub>TP</sub>)²，{0} V_SD 因素。', 'In saturation, i<sub>D</sub> = K<sub>p</sub>(V<sub>SG</sub> + V<sub>TP</sub>)², ___ V_SD.',
    [S(['沒有', '正比於', '反比於', '平方正比於'])], '11/25 板書：無 V<sub>SD</sub> 因素。');
  C('pmosb', 8, 'Kp', '板書：K_p 叫做 {0}。', 'K_p is the ___.',
    [S(['導電參數', '臨界電壓', '通道長度', '介電常數'])], '11/25 板書：K_p 導電參數。');

  /* 07 PMOS 公式、Table 3.1 */
  C('table', 1, '取代原則', 'PMOS 公式＝NMOS 公式所有電壓下標 {0}，V_TN 用 {1} 代入。', 'PMOS formulas: reverse all voltage subscripts and replace V_TN by ___.',
    [S(['相反', '不變', '加倍', '刪掉']), S(['−VTP', 'VTP', '0', '2VTP'])], '投影片 3-39、3-40。');
  C('table', 2, 'vSD(sat)', 'PMOS 的轉折點 vSD(sat) = {0}。', 'For PMOS, vSD(sat) = ___.',
    [S(['vSG + VTP', 'vSG − VTP', 'vGS − VTN', 'VTP'])], '投影片 3-39；Table 3.1 Transition point。');
  C('table', 3, 'PMOS 飽和', 'PMOS 飽和區 iD = {0}。', 'PMOS saturation iD = ___.',
    [S(['Kp(vSG + VTP)²', 'Kp(vSG − VTP)²', 'Kp(vGS − VTN)²', 'Kp vSD'])], 'Table 3.1。');
  C('table', 4, '垂直條件', 'PMOS 的垂直電場條件是 vSG {0} |VTP|。', 'The PMOS vertical-field condition is vSG ___ |VTP|.',
    [S(['>', '<', '=', '≤'])], '投影片 3-39。');
  C('table', 5, '非飽和條件', 'PMOS 非飽和區的水平電場條件是 vSD {0} vSG + VTP。', 'PMOS nonsaturation: vSD ___ vSG + VTP.',
    [S(['<', '≥', '=', '>'])], '投影片 3-39。');
  C('table', 6, '空乏型 PMOS', 'Table 3.1：空乏型 PMOS 的 V_TP {0} 0。', 'Table 3.1: for depletion PMOS, V_TP ___ 0.',
    [S(['大於', '小於', '等於', '不一定'])], '投影片 3-40。');
  C('table', 7, 'Kp', 'Table 3.1 的 NOTE：Kn {0} 0、Kp {1} 0。', 'Table 3.1 note: Kn ___ 0 and Kp ___ 0.',
    [S(['>', '<', '=', '≤']), S(['>', '<', '=', '≤'])], '投影片 3-40。');
  C('table', 8, 'iD 正方向', '對 PMOS，iD {0} 汲極為正。', 'For PMOS, iD is positive when flowing ___ the drain.',
    [S(['流出', '流入', '繞過', '不經過'])], '投影片 3-40：NMOS 流入汲極為正。');

  window.__CH33C = { name: 'ch33c', title: 'CH3 PART 3 觀念填充', items };
})();
