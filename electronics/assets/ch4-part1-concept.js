/* ============================================================
   電子學 CH4 PART 1 觀念填充題（自編練習，不用計算；只考講義 4-1～4-23 與 12/16 板書寫過的內容）
   每一小節 8 題。選項正解寫在第一個，hw.js 會打亂；選項不能有標籤、底線。
   用法：<div class="hw-list" data-bank="__CH41C" data-sec="gm"></div>
   ============================================================ */
(function () {
  'use strict';
  const P = 'ch4-part1.html';
  const S = o => ({ o, a: 0 });
  const items = [];
  const NO = { intro: '01', gm: '02', aceq: '03', model: '04', gain: '05' };
  const sub = s => s.replace(/(^|[^A-Za-z])([A-Za-zγλ])_([A-Za-z0-9]+(?:\(sat\))?)/g, '$1$2<sub>$3</sub>');
  const C = (sec, n, title, q, en, b, ex, how) =>
    items.push({ id: 'c41' + sec + '-' + n, kind: 'cf', sec, no: NO[sec] + '-' + n, how: !!how, link: P + '#' + sec, title: sub(title), q: sub(q), en: sub(en), b: b.map(x => ({ o: x.o.map(o => o.replace(/_/g, '')), a: x.a })), ex: sub(ex) });

  /* ═════════ 01 小訊號、線性、符號 ═════════ */
  C('intro', 1, 'small signal', '「小訊號」的意思是可以把 AC 等效電路 {0}。', 'Small signal means we can ___ the ac equivalent circuit.',
    [S(['線性化', '開路', '短路', '放大'])], '投影片 4-3：we can linearize the ac equivalent circuit。');
  C('intro', 2, 'linear amplifier', '「線性放大器」可以用 {0}，直流、交流分開分析再相加。', 'A linear amplifier allows ___, so dc and ac are analyzed separately and added.',
    [S(['重疊原理', '戴維寧', '密勒定理', '傅立葉'])], '投影片 4-3：superposition，AC + DC。');
  C('intro', 3, 'Fig 4.1', 'Fig 4.1 共源極電路中，v_i 跟閘極的直流 {0} 串聯。', 'In Fig 4.1, v_i is in series with the gate dc source ___.',
    [S(['V_GSQ', 'V_DD', 'R_D', 'V_TN'])], '投影片 4-5。');
  C('intro', 4, '誰決定 Q', 'dc load line 與 Q-point 由 V_GS、V_DD、{0} 和電晶體參數決定。', 'The dc load line and Q-point are functions of V_GS, V_DD, ___ and the transistor parameters.',
    [S(['R_D', 'v_i', 'C_C', 'r_o'])], '投影片 4-5。');
  C('intro', 5, 'AC 的順序', '交流關係：v_i → v_gs → {0} → v_ds。', 'AC relation: v_i → v_gs → ___ → v_ds.',
    [S(['i_d', 'I_DQ', 'V_DD', 'V_TN'])], '投影片 4-5。');
  C('intro', 6, 'V_DD 在交流', 'v_ds = 0 − i_dR_D，因為 V_DD 在交流分析下 {0}。', 'v_ds = 0 − i_dR_D because V_DD is ___ in ac analysis.',
    [S(['接地', '開路', '加倍', '不變'])], '投影片 4-5。');
  C('intro', 7, '直流符號', 'Table 4.1：I_D、V_GS（大寫＋大寫下標）是 {0}。', 'Table 4.1: I_D, V_GS (capital, capital subscript) are ___.',
    [S(['直流值', '交流瞬時值', '相量', '全部瞬時值'])], '投影片 4-6。');
  C('intro', 8, '相量符號', 'Table 4.1：I_d、V_gs（大寫＋小寫下標）是 {0}。', 'Table 4.1: I_d, V_gs (capital, lowercase subscript) are ___.',
    [S(['相量', '直流值', '交流瞬時值', '全部瞬時值'])], '投影片 4-6：Phasor values。');

  /* ═════════ 02 轉導 g_m ═════════ */
  C('gm', 1, '(4.1)', 'v_GS = V_GSQ + v_gs：V_GSQ 是直流成分，v_gs 是 {0}。', 'v_GS = V_GSQ + v_gs: V_GSQ is the dc component and v_gs is the ___.',
    [S(['交流成分', '諧波', '直流成分', '雜訊'])], '投影片 4-7 (4.1)。');
  C('gm', 2, '三塊', 'i_D 展開成三項：K_n(V_GSQ − V_TN)² 是 {0}。', 'i_D expands into three terms: K_n(V_GSQ − V_TN)² is ___.',
    [S(['直流 I_DQ', '交流 i_d', '諧波', '輸出電阻'])], '投影片 4-7 (4.3(b))。');
  C('gm', 3, '平方項', 'K_n v_gs² 這一項會產生不想要的 {0}。', 'The term K_n v_gs² produces undesirable ___.',
    [S(['諧波', '直流', '偏壓', '增益'])], '投影片 4-7：squared term produces undesirable harmonics。');
  C('gm', 4, '小訊號條件', '要讓諧波遠小於交流項，需 v_gs ≪ {0}。', 'To make harmonics much smaller than the ac term, v_gs ≪ ___.',
    [S(['2(V_GSQ − V_TN)', 'V_TN', 'V_DD', 'I_DQ R_D'])], '投影片 4-8 (4.4)。');
  C('gm', 5, '定義', 'g_m = 小訊號輸出電流 ÷ {0}。', 'g_m = small-signal output current ÷ ___.',
    [S(['小訊號輸入電壓', '直流輸入電壓', '輸出電壓', '電源電壓'])], '投影片 4-8 (4.7)。');
  C('gm', 6, '物理意義', 'g_m 是輸入特性曲線（i_D–v_GS）在 Q 點的 {0}。', 'g_m is the ___ of the input characteristic (i_D–v_GS) at Q.',
    [S(['切線斜率', '截距', '面積', '最大值'])], '投影片 4-9、Fig 4.3：類似 Δy = mΔx。');
  C('gm', 7, '跟 Q 有關', 'V_GSQ2 > V_GSQ1，則 g_m2 {0} g_m1。', 'If V_GSQ2 > V_GSQ1, then g_m2 ___ g_m1.',
    [S(['大於', '小於', '等於', '無法比較'])], '12/16 板書：g_m 與工作點位置有關。');
  C('gm', 8, '知 I_DQ', '只知道 I_DQ 時用 g_m = {0}。', 'When only I_DQ is known, use g_m = ___.',
    [S(['2√(K_n I_DQ)', '2K_n I_DQ', 'K_n I_DQ²', 'I_DQ/V_TN'])], '投影片 4-10；Example 4.1 就是這樣用。', true);

  /* ═════════ 03 AC 等效電路 ═════════ */
  C('aceq', 1, '從哪裡出發', 'AC 等效電路的推導從 {0} 出發：V_DD − i_D R_D − v_DS = 0。', 'The derivation starts from the ___: V_DD − i_D R_D − v_DS = 0.',
    [S(['輸出迴路 KVL', '輸入迴路', 'KCL 於閘極', '戴維寧等效'])], '12/16 板書。');
  C('aceq', 2, '(4.10)', 'v_O = V_DD − (I_DQ + i_d)R_D，直流配直流得 V_O = {0}。', 'From v_O = V_DD − (I_DQ + i_d)R_D, matching dc gives V_O = ___.',
    [S(['V_DD − I_DQ R_D', '−i_d R_D', 'V_DD', 'I_DQ R_D'])], '投影片 4-12 (4.10)。');
  C('aceq', 3, '交流輸出', '交流配交流得 v_o = {0}。', 'Matching ac gives v_o = ___.',
    [S(['−i_d R_D', 'i_d R_D', 'V_DD − i_d R_D', 'g_m R_D'])], '投影片 4-12、(4.15)。');
  C('aceq', 4, 'mapping', '重要式子：i_d = {0}，把 v_gs 對應到 i_d。', 'Key equation: i_d = ___, mapping v_gs to i_d.',
    [S(['g_m v_gs', 'K_n v_gs²', 'v_gs/R_D', 'λ v_gs'])], '投影片 4-12。');
  C('aceq', 5, '板書打叉', '交流電流 {0} 用 i_d = K_n(v_gs − V_TN)² 算。', 'The ac current ___ be computed with i_d = K_n(v_gs − V_TN)².',
    [S(['不可以', '可以', '只有飽和區可以', '只有截止區可以'])], '12/16 板書把這一行打叉：交流要用 i_d = g_m v_gs。', true);
  C('aceq', 6, 'Fig 4.4', 'Fig 4.4 是令 Fig 4.1 之 {0} 為零而得。', 'Fig 4.4 is obtained by setting the ___ of Fig 4.1 to zero.',
    [S(['直流電源', '交流訊號', '電阻', '電晶體'])], '投影片 4-13。');
  C('aceq', 7, '訊號接地', 'V_DD = 0 ⇒ R_D 與 V_DD 相接的節點為 {0}。', 'V_DD = 0 ⇒ the node where R_D meets V_DD is ___.',
    [S(['訊號接地', '虛短路', '浮接', '輸出端'])], '投影片 4-13 Remark：signal ground。');
  C('aceq', 8, '獨立偏壓缺點', '沒有 R_S、V_GS 固定時，K_n 或 V_TN 隨溫度、製程改變會讓 {0}。', 'With no R_S and fixed V_GS, changes of K_n or V_TN with temperature or process make ___.',
    [S(['直流工作點飄', 'g_m 變成 0', 'R_D 改變', '訊號接地消失'])], '投影片 4-13、4-14；另一個缺點是需要兩個直流電源。');

  /* ═════════ 04 小訊號等效電路 ═════════ */
  C('model', 1, '低頻閘極', '訊號頻率 ω 甚低 → 閘極電容 X_C → ∞ → 閘極輸入可視為 {0}。', 'At low ω, X_C → ∞, so the gate input is treated as ___.',
    [S(['開路', '短路', '接地', '電流源'])], '投影片 4-15。');
  C('model', 2, '何時要考慮', '閘極電容通常在 {0} 頻率範圍內才需要特別考慮。', 'Gate capacitance usually needs special care in the ___ range.',
    [S(['數十 MHz 到數 GHz', '數 Hz', '直流', '音頻 20 Hz～20 kHz'])], '投影片 4-15 NOTE。');
  C('model', 3, '不是耦合電容', '板書的閘極電容 C_x {0} 耦合電容。', 'The gate capacitance C_x on the board ___ a coupling capacitor.',
    [S(['不是', '就是', '串聯了', '並聯了'])], '12/16 板書：f 小 → 隔絕，但 f 高 → 會通；不是耦合電容。');
  C('model', 4, 'Fig 4.5(b)', '簡化小訊號等效電路：D–S 之間是一個 {0}。', 'Simplified small-signal circuit: between D and S is a ___.',
    [S(['受控電流源 g_m v_gs', '電壓源 v_gs', '電阻 R_D', '電容'])], '投影片 4-15 Fig 4.5(b)。');
  C('model', 5, 'λ 是什麼', 'λ 是 {0} 係數。', 'λ is the ___ parameter.',
    [S(['通道長度調變', '溫度', '導電', '臨界電壓'])], '投影片 4-16。');
  C('model', 6, 'r_o 定義', 'r_o = (∂i_D/∂v_DS)⁻¹，在 {0} 固定時算。', 'r_o = (∂i_D/∂v_DS)⁻¹, evaluated with ___ constant.',
    [S(['v_GS', 'v_DS', 'i_D', 'R_D'])], '投影片 4-16、4-17 (3.8)。');
  C('model', 7, 'Early 電壓', '飽和區的線往左延長交在 v_DS = {0}。', 'The saturation lines extended to the left meet at v_DS = ___.',
    [S(['−V_A = −1/λ', '0', 'V_TN', 'V_DD'])], '投影片 4-17、4-18（補充）。');
  C('model', 8, 'r_o = ∞', '若 r_o = ∞，v_ds 的交流變化 {0} 造成小訊號電流變化。', 'If r_o = ∞, the ac variation of v_ds ___ cause a small-signal current change.',
    [S(['不會', '會', '會加倍', '會反相'])], '投影片 4-18 (1)：無 channel-length modulation。');

  /* ═════════ 05 電壓增益 ═════════ */
  C('gain', 1, 'Fig 4.7', 'Fig 4.7 中 g_m V_gs、r_o、R_D 三者 {0}。', 'In Fig 4.7, g_m V_gs, r_o and R_D are connected in ___.',
    [S(['並聯', '串聯', '一串一並', '沒有相連'])], '投影片 4-19、4-20。');
  C('gain', 2, '增益公式', 'A_v = V_o/V_i = {0}。', 'A_v = V_o/V_i = ___.',
    [S(['−g_m(r_o ∥ R_D)', 'g_m(r_o + R_D)', '−r_o/R_D', '−g_m/R_D'])], '投影片 4-20。');
  C('gain', 3, '負號', 'A_v 的負號代表 {0}。', 'The minus sign in A_v means ___.',
    [S(['信號反相（差 180°）', '增益小於 1', '電流反向流', '電晶體截止'])], '投影片 4-22 Comment。');
  C('gain', 4, '從哪開始', 'Example 4.2 這種題組要從 {0} 開始。', 'Problems like Example 4.2 start from ___.',
    [S(['DC 直流偏壓', '交流增益', '畫波形', '頻率響應'])], '投影片 4-22 NOTE：此電路題組，從 DC 直流偏壓設計開始。', true);
  C('gain', 5, '為什麼先 DC', '先做直流，是因為 g_m、r_o 都要用到 {0}。', 'DC comes first because g_m and r_o both need ___.',
    [S(['I_DQ（或 V_GSQ）', 'v_i', 'A_v', 'v_o'])], '投影片 4-21：先求小信號參數（從直流之 V_GSQ 或 I_D）。', true);
  C('gain', 6, '確認區域', '直流做完要確認 MOS 處於 {0}，才能用小訊號模型。', 'After dc analysis, confirm the MOS is in ___ before using the small-signal model.',
    [S(['飽和區', '非飽和區', '截止區', '崩潰區'])], '投影片 4-23 步驟 1。');
  C('gain', 7, '交流分析時', '交流分析：電容 {0}、獨立直流電壓源短路、獨立直流電流源開路。', 'In ac analysis: capacitors ___, independent dc voltage sources shorted, dc current sources opened.',
    [S(['短路', '開路', '保留', '移除'])], '投影片 4-23 步驟 3。');
  C('gain', 8, '直流分析時', '直流分析：電容 {0}、獨立交流電壓源短路、獨立交流電流源開路。', 'In dc analysis: capacitors ___, independent ac voltage sources shorted, ac current sources opened.',
    [S(['開路', '短路', '保留', '換成電阻'])], '投影片 4-23 步驟 1。');

  window.__CH41C = { name: 'ch41c', title: 'CH4 PART 1 觀念填充', items };
})();
