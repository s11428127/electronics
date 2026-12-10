/* ============================================================
   電子學 CH3 PART 6、7 觀念填充題（自編練習，不用計算；只考講義 3-97～3-113 寫過的內容）
   每一小節 8 題。選項正解寫在第一個，hw.js 會打亂；選項不能有標籤、底線。
   用法：<div class="hw-list" data-bank="__CH36C" data-sec="thermo"></div>
   ============================================================ */
(function () {
  'use strict';
  const P = 'ch3-part6.html';
  const S = o => ({ o, a: 0 });
  const items = [];
  const NO = { thermo: '01', rsdc: '02', d35: '03', ll: '04', qmove: '05', d44: '06' };
  const sub = s => s.replace(/(^|[^A-Za-z])([A-Za-zγλ])_([A-Za-z0-9]+(?:\(sat\))?)/g, '$1$2<sub>$3</sub>');
  const C = (sec, n, title, q, en, b, ex, how) =>
    items.push({ id: 'c36' + sec + '-' + n, kind: 'cf', sec, no: NO[sec] + '-' + n, how: !!how, link: P + '#' + sec, title: sub(title), q: sub(q), en: sub(en), b: b.map(x => ({ o: x.o.map(o => o.replace(/_/g, '')), a: x.a })), ex: sub(ex) });  /* 下拉選項不能有底線 → VDS 這種寫法 */

  /* ═════════ 01 熱跑脫與 R_S ═════════ */
  C('thermo', 1, 'V_TN 隨溫度', '增強型 NMOS 溫度升高時，本質載子濃度 n_i 增加，臨界電壓 V_TN {0}。', 'For an E-NMOS, as temperature rises n_i increases and V_TN ___.',
    [S(['下降', '上升', '不變', '變成 0'])], '投影片 3-97 NOTE。');
  C('thermo', 2, 'I_D 隨溫度', '由 i_D = K_n(v_GS − V_TN)²，V_TN 下降會讓 I_D {0}。', 'From i_D = K_n(v_GS − V_TN)², a lower V_TN makes I_D ___.',
    [S(['上升', '下降', '不變', '變成 0'])], '投影片 3-97：T↑ → V_TN↓ → I_D↑。');
  C('thermo', 3, '熱跑脫', '沒有 R_S 時，T↑ → I_D↑ → 更熱 → … 最後會 {0}。', 'Without R_S, the loop T↑ → I_D↑ → hotter ends in ___.',
    [S(['熱跑脫', '截止', '崩潰到 0', '進入非飽和區'])], '投影片 3-97：最後熱跑脫（thermal runaway）。');
  C('thermo', 4, 'R_S 回授的量', '加 R_S 的電路，回授的是 {0} 電壓。', 'With R_S, the fed-back quantity is the ___ voltage.',
    [S(['V_S', 'V_D', 'V_DD', 'V_G'])], '投影片 3-97：有 R_S 電阻（回授 V_S 電壓）。');
  C('thermo', 5, 'R_S 的箭頭鏈', '有 R_S：T↑ → I_D↑ → V_S↑ → V_GS {0} → I_D↓。', 'With R_S: T↑ → I_D↑ → V_S↑ → V_GS ___ → I_D↓.',
    [S(['↓', '↑', '不變', '變負無限大'])], '投影片 3-97。');
  C('thermo', 6, 'R_S 的結果', '有 R_S 時電路會自動調整 I_D，使其 {0}。', 'With R_S the circuit automatically adjusts I_D so that it ___.',
    [S(['不致熱跑脫', '越來越大', '變成 0', '進入截止'])], '投影片 3-97。');
  C('thermo', 7, 'V_GS 與 R_S', '有 R_S 時，V_GS = V_G − {0}。', 'With R_S, V_GS = V_G − ___.',
    [S(['I_D·R_S', 'I_D·R_D', 'V_DD', 'V_TN'])], '投影片 3-98：V_S = I_D R_S。', true);
  C('thermo', 8, '以誰為例', '講義 3-97 的 NOTE 是以 {0} 為例說明溫度的影響。', 'The 3-97 note uses ___ as the example.',
    [S(['增強型 NMOS', '空乏型 PMOS', '二極體', 'BJT'])], '投影片 3-97 NOTE。');

  /* ═════════ 02 有 R_S 的直流分析 ═════════ */
  C('rsdc', 1, '分壓', '因為 I_G = 0，V_G 由 R_1、R_2 {0} 得到。', 'Since I_G = 0, V_G is obtained by ___ of R_1 and R_2.',
    [S(['分壓', '分流', '並聯', '短路'])], '投影片 3-98：V_G = R_2/(R_1 + R_2)·V_DD。');
  C('rsdc', 2, '先假設', '分析 3-98 例題時，先假設電晶體偏在 {0}。', 'In the 3-98 example, first assume the transistor is biased in the ___.',
    [S(['飽和區', '非飽和區', '截止區', '崩潰區'])], '投影片 3-98：Assume transistor biased in saturation region。');
  C('rsdc', 3, '要解什麼', '(V_G − V_GS)/R_S = K_n(V_GS − V_TN)² 整理後是 V_GS 的 {0}。', '(V_G − V_GS)/R_S = K_n(V_GS − V_TN)² becomes a ___ in V_GS.',
    [S(['二次方程式', '一次方程式', '指數方程式', '微分方程式'])], '投影片 3-98：V_GS² − 0.6V_GS − 2.96 = 0。', true);
  C('rsdc', 4, '取哪個根', '二次式兩個根要取 V_GS {0} V_TN 的那個。', 'Pick the root with V_GS ___ V_TN.',
    [S(['大於', '小於', '等於', '無關'])], '3-98：另一根 −1.45 V 小於 V_TN 會截止，跟飽和假設矛盾。', true);
  C('rsdc', 5, '輸出迴路', '有 R_S 時，V_DS = V_DD − I_D({0})。', 'With R_S, V_DS = V_DD − I_D(___).',
    [S(['R_D + R_S', 'R_D', 'R_S', 'R_1 + R_2'])], '投影片 3-98：V_DS = 10 − 0.777(4 + 2)。');
  C('rsdc', 6, '最後檢查', '最後要檢查 V_DS {0} V_DS(sat) 才確定在飽和區。', 'Finally check V_DS ___ V_DS(sat) to confirm saturation.',
    [S(['大於', '小於', '等於', '遠小於'])], '投影片 3-98：V_DS > V_DS(sat)。');
  C('rsdc', 7, '假設不成立', '若驗證不符合飽和條件，就以 {0} 重算 I_D（通常形成 I_D 的二次方程式）。', 'If saturation is not verified, recompute I_D in the ___ region.',
    [S(['三極管區（非飽和區）', '截止區', '崩潰區', '次臨界區'])], '投影片 3-102 Remark 1（參考）。');
  C('rsdc', 8, '放大器', 'MOSFET 當放大器使用時，必偏壓於 {0}。', 'When used as an amplifier, a MOSFET must be biased in the ___.',
    [S(['飽和區', '非飽和區', '截止區', '三極管區'])], '投影片 3-102 Remark 2。');

  /* ═════════ 03 Design Example 3.5 ═════════ */
  C('d35', 1, '設計題給什麼', 'Design Example 3.5 是給定 I_DQ 和 V_DSQ，要設計 {0}。', 'Design Example 3.5 specifies I_DQ and V_DSQ and asks for ___.',
    [S(['R_S 與 R_D', 'V_DD', 'K_n', 'V_TN'])], '投影片 3-103：設計題 R_D 與 R_S（How to bias a MOSFET）。');
  C('d35', 2, '第一步', '講義的關鍵：先透過 {0} 求 V_GS。', 'Key step: use ___ to find V_GS.',
    [S(['I_D', 'R_D', 'V_DD', 'R_G'])], '投影片 3-103 紅字。');
  C('d35', 3, '第二步', '求出 V_GS 後，由 V_GS → {0} 求 R_S。', 'After V_GS, use V_GS → ___ to find R_S.',
    [S(['V_S', 'V_D', 'V_DD', 'I_G'])], '投影片 3-103 紅字。');
  C('d35', 4, '第三步', '由 V_DS → {0} 求 R_D。', 'Use V_DS → ___ to find R_D.',
    [S(['V_D', 'V_S', 'V_G', 'V_TN'])], '投影片 3-103 紅字。');
  C('d35', 5, 'K_n', '導電參數 K_n = (k′_n / {0})(W/L)。', 'K_n = (k′_n / ___)(W/L).',
    [S(['2', '1', '4', 'π'])], '投影片 3-103：K_n = (0.080/2)(6.25) = 0.25。');
  C('d35', 6, '閘極電壓', '閘極電流為 0，所以 R_G 上沒有壓降，閘極電位為 {0}。', 'Since the gate current is zero, the gate is at ___ potential.',
    [S(['地（0 V）', 'V+', 'V−', 'V_DD/2'])], '投影片 3-104：the gate is at ground potential。');
  C('d35', 7, 'R_S 怎麼算', 'R_S 下端接 V−，所以 R_S = (V_S − {0}) / I_DQ。', 'R_S connects to V−, so R_S = (V_S − ___)/I_DQ.',
    [S(['V−', '0', 'V+', 'V_D'])], '投影片 3-104：R_S = (−2.614 − (−5))/0.5。', true);
  C('d35', 8, '標準電阻', '換成最接近的標準電阻值後，I_DQ、V_DSQ 會跟規格 {0}。', 'With standard resistor values, I_DQ and V_DSQ ___ the specifications.',
    [S(['略有不同（多數應用沒問題）', '完全一樣', '差很多不能用', '變成 0'])], '投影片 3-105（參考）：0.506 mA（1.2%）、3.83 V（4.25%）。');

  /* ═════════ 04 負載線與工作模式 ═════════ */
  C('ll', 1, '負載線方程式', '共源極電路的負載線方程式是 V_DS = {0}。', 'The load-line equation is V_DS = ___.',
    [S(['V_DD − I_D·R_D', 'V_GS − V_TN', 'K_n(V_GS − V_TN)²', 'V_DD'])], '投影片 3-107。');
  C('ll', 2, '橫軸端點', '負載線上 I_D = 0 時，V_DS = {0}。', 'On the load line, when I_D = 0, V_DS = ___.',
    [S(['V_DD', '0', 'V_GS', 'V_TN'])], '投影片 3-107：I_D = 0 ⇒ V_DS = 5 V。');
  C('ll', 3, '縱軸端點', '負載線上 V_DS = 0 時，I_D = {0}。', 'When V_DS = 0, I_D = ___.',
    [S(['V_DD / R_D', '0', 'V_DD · R_D', 'K_n V_TN²'])], '投影片 3-107：5/20 = 0.25 mA。');
  C('ll', 4, 'Q 點', 'Q 點是負載線與 {0} 的交點。', 'The Q-point is the intersection of the load line and ___.',
    [S(['V_GS 決定的那一條特性曲線', 'v_DS(sat) 虛線', '縱軸', '另一條負載線'])], '投影片 3-107 紅字。');
  C('ll', 5, '截止', 'V_GS < V_TN 時，I_D = 0，MOSFET 在 {0}。', 'When V_GS < V_TN, I_D = 0 and the MOSFET is in ___.',
    [S(['截止', '飽和區', '非飽和區', '轉態點'])], '投影片 3-107 第 1 點。');
  C('ll', 6, '過渡點', 'V_GS 增加使 V_DS = V_DS(sat) = V_GS − V_TN 時，交於 {0}。', 'When V_DS = V_DS(sat), the Q-point is at the ___.',
    [S(['過渡點（transition point）', '截止點', '原點', 'V_DD'])], '投影片 3-107 第 3 點。');
  C('ll', 7, '非飽和', 'V_GS 繼續增加，V_DS {0} V_GS − V_TN，NMOS 進入非飽和區。', 'As V_GS keeps increasing, V_DS ___ V_GS − V_TN and the NMOS enters nonsaturation.',
    [S(['<', '>', '=', '≥'])], '投影片 3-107 第 4 點。');
  C('ll', 8, '哪個迴路', 'V_GS 屬於輸入迴路；V_DS、I_D 與負載線屬於 {0}。', 'V_GS belongs to the input loop; V_DS, I_D and the load line belong to the ___.',
    [S(['輸出迴路', '輸入迴路', '閘極迴路', '交流迴路'])], '投影片 3-107 NOTE。');

  /* ═════════ 05 V_GS 對 Q 的影響 ═════════ */
  C('qmove', 1, 'V_GS 變大', 'V_GSQ 增加時，Q 點往 {0} 移動。', 'When V_GSQ increases, the Q-point moves ___.',
    [S(['左上', '右下', '右上', '左下'])], '投影片 3-108。');
  C('qmove', 2, 'V_GS 變小', 'V_GSQ 減少時，Q 點往 {0} 移動。', 'When V_GSQ decreases, the Q-point moves ___.',
    [S(['右下', '左上', '右上', '左下'])], '投影片 3-108。');
  C('qmove', 3, '電流', '由 I_DQ = K_n(V_GSQ − V_TN)²，V_GSQ↑ 會讓 I_DQ {0}。', 'From I_DQ = K_n(V_GSQ − V_TN)², V_GSQ↑ makes I_DQ ___.',
    [S(['↑', '↓', '不變', '變成 0'])], '投影片 3-108。');
  C('qmove', 4, '電壓', '由負載線 V_DD − I_DQ·R_D − V_DSQ = 0，I_DQ↑ 會讓 V_DSQ {0}。', 'From the load line, I_DQ↑ makes V_DSQ ___.',
    [S(['↓', '↑', '不變', '等於 V_DD'])], '投影片 3-108。');
  C('qmove', 5, '兩邊趨勢', '講義說特性曲線與電路兩者的趨勢 {0}。', 'The slide says the characteristic curves and the circuit show ___ trends.',
    [S(['相同', '相反', '無關', '剛好抵銷'])], '投影片 3-108：特性曲線與電路兩者趨勢相同。');
  C('qmove', 6, '走過哪些區', 'V_GS 一直增加，工作點由截止區 → 飽和區 → 經過轉態點 → {0}。', 'As V_GS increases: cutoff → saturation → transition point → ___.',
    [S(['非飽和區', '截止區', '崩潰區', '飽和區'])], '投影片 3-108 NOTE。');
  C('qmove', 7, 'Q 在哪裡滑', '只改 V_GS 時，Q 點一直在 {0} 上移動。', 'Changing only V_GS, the Q-point moves along the ___.',
    [S(['同一條負載線', 'v_DS(sat) 虛線', '縱軸', '同一條特性曲線'])], '投影片 3-108 圖：Q 沿負載線移動。');
  C('qmove', 8, 'Q 的座標', 'Q 點寫成 Q：({0}, I_DQ)。', 'The Q-point is written Q: (___, I_DQ).',
    [S(['V_DSQ', 'V_GSQ', 'V_DD', 'V_TN'])], '投影片 3-108。');

  /* ═════════ 06 Design Example 4.4 ═════════ */
  C('d44', 1, '設計目標', 'Design Example 4.4 要把 Q 點設計在 {0}。', 'Design Example 4.4 places the Q-point ___.',
    [S(['飽和區中心位置', '轉態點上', '截止區', '非飽和區中間'])], '投影片 3-109：工作點設計於飽和區中心位置。');
  C('d44', 2, 'V_DS(sat)', 'V_DS(sat) 是 {0}。', 'V_DS(sat) is ___.',
    [S(['某一條 V_GS 曲線的飽和區臨界電壓', '負載線上的飽和區臨界電壓', '電源電壓', 'Q 點電壓'])], '投影片 3-110。');
  C('d44', 3, 'V_DSt', 'V_DSt 是 {0}。', 'V_DSt is ___.',
    [S(['負載線上的飽和區臨界電壓', '某一條曲線自己的轉折', '電源電壓', 'Q 點電壓'])], '投影片 3-110。');
  C('d44', 4, '相似三角形', 'Q 在中間，由相似三角形 I_Dt / I_DQ = {0}。', 'With Q in the middle, similar triangles give I_Dt / I_DQ = ___.',
    [S(['2', '1/2', '1', '4'])], '投影片 3-112：I_Dt/2 mA = 2/1 → 4 mA。', true);
  C('d44', 5, '飽和區範圍', '負載線上的飽和區在 V_DSt 到 {0} 之間，所以 V_DSQ = (V_DSt + V_DD)/2。', 'On the load line saturation spans V_DSt to ___.',
    [S(['V_DD', '0', 'V_GSQ', 'V_TN'])], '投影片 3-112：V_DSQ = 7 V。');
  C('d44', 6, '輸出端求什麼', '輸出端電路分析最後由輸出迴路求出 {0}。', 'The output-side analysis finally gives ___.',
    [S(['R_D', 'R_1', 'R_2', 'V_TN'])], '投影片 3-111 解題思維。');
  C('d44', 7, '輸入端求什麼', '輸入端電路分析由 V_GSQ 求出 {0}。', 'The input-side analysis uses V_GSQ to find ___.',
    [S(['R_1、R_2', 'R_D', 'V_DSt', 'K_n'])], '投影片 3-111、3-113。');
  C('d44', 8, '湊並聯', '求 R_1 時把式子湊成 V_GSQ = (R_i / R_1)·V_DD，其中 R_i = {0}。', 'To find R_1, write V_GSQ = (R_i/R_1)·V_DD with R_i = ___.',
    [S(['R_1 ∥ R_2', 'R_1 + R_2', 'R_D', 'R_2'])], '投影片 3-113：湊成並聯式子，R_1∥R_2 = 100 kΩ。', true);

  window.__CH36C = { name: 'ch36c', title: 'CH3 PART 6、7 觀念填充', items };
})();
