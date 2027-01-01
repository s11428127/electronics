/* ============================================================
   電子學 CH4 PART 3 觀念填充題（自編練習，不用計算；只考講義 4-75～4-115 寫過的內容）
   每一小節 8 題。選項正解寫在第一個，hw.js 會打亂；選項不能有標籤、底線。
   用法：<div class="hw-list" data-bank="__CH43C" data-sec="cd"></div>
   ============================================================ */
(function () {
  'use strict';
  const P = 'ch4-part3.html';
  const S = o => ({ o, a: 0 });
  const items = [];
  const NO = { cd: '01', cg: '02', cmp: '03', multi: '04' };
  const sub = s => s.replace(/(^|[^A-Za-z])([A-Za-zγλ])_([A-Za-z0-9]+(?:\(sat\))?)/g, '$1$2<sub>$3</sub>');
  const C = (sec, n, title, q, en, b, ex, how) =>
    items.push({ id: 'c43' + sec + '-' + n, kind: 'cf', sec, no: NO[sec] + '-' + n, how: !!how, link: P + '#' + sec, title: sub(title), q: sub(q), en: sub(en), b: b.map(x => ({ o: x.o.map(o => o.replace(/_/g, '')), a: x.a })), ex: sub(ex) });

  /* ═════════ 01 源極隨耦器 CD ═════════ */
  C('cd', 1, 'CD 共用哪隻', 'CD：輸入與輸出共用 {0} 極。', 'CD: input and output share the ___ terminal.',
    [S(['D', 'S', 'G', 'B'])], '投影片 4-75：D 接 V_DD，交流時是訊號接地。');
  C('cd', 2, '輸出在哪', '源極隨耦器的輸出從 {0} 拿。', 'The source follower output is taken at the ___.',
    [S(['源極 S', '汲極 D', '閘極 G', '基底 B'])], '輸出電壓（源極）跟隨著輸入電壓（閘極）的變化。');
  C('cd', 3, 'A_v 大小', 'CD 的 A_v {0}。', 'The CD voltage gain A_v is ___.',
    [S(['略小於 1', '遠大於 1', '等於 0', '是負的'])], '投影片 4-76：兩個括號都 < 1，A_v ≅ 1。');
  C('cd', 4, '相位', 'Example 4.7 的 A_v = +0.860，表示輸出與輸入 {0}。', 'A_v = +0.860 in Example 4.7 means output and input are ___.',
    [S(['同相', '反相', '差 90°', '無關'])], '投影片 4-81 Comment：in phase。');
  C('cd', 5, 'KEY', 'A_v 求法的 KEY：想辦法把 {0} 連上關係。', 'KEY for finding A_v: relate ___ to each other.',
    [S(['v_i 與 v_o', 'R_D 與 R_S', 'I_DQ 與 V_DD', 'g_m 與 r_o'])], '投影片 4-76 紅字。', true);
  C('cd', 6, 'R_o 的 V_gs', '求 CD 的 R_o：輸入端沒有電流，所以 V_gs = {0}。', 'For CD R_o: no current in the input portion, so V_gs = ___.',
    [S(['−V_x', '0', 'V_x', 'V_i'])], '投影片 4-78。', true);
  C('cd', 7, 'R_o', 'CD 的 R_o = {0}。', 'CD output resistance R_o = ___.',
    [S(['1/g_m ∥ R_S ∥ r_o', 'R_D', 'r_o ∥ R_D', 'R_1 ∥ R_2'])], '(4.37)。');
  C('cd', 8, '電壓緩衝', 'CD 可作為電壓緩衝器，因為輸入阻抗很大、輸出阻抗 {0}、A_v ≈ 1。', 'CD works as a voltage buffer because R_i is large, R_o is ___, and A_v ≈ 1.',
    [S(['很小', '很大', '等於 R_D', '無限大'])], '投影片 4-78 NOTE、4-82。');

  /* ═════════ 02 共閘極 CG ═════════ */
  C('cg', 1, 'CG 共用哪隻', 'CG：輸入與輸出共用 {0} 極。', 'CG: input and output share the ___ terminal.',
    [S(['G', 'S', 'D', 'B'])], '投影片 4-83。');
  C('cg', 2, 'CG 進出', 'CG：訊號從 {0} 進、從 D 出。', 'CG: signal in at ___, out at D.',
    [S(['S', 'G', 'D', 'B'])], '投影片 4-83。');
  C('cg', 3, 'CG 偏壓', 'Fig 4.32 的 CG 電路用 {0} 偏壓。', 'The CG circuit of Fig 4.32 is biased by a ___.',
    [S(['DC 定電流源', '電阻分壓', '電池', '電感'])], 'DC constant current I_Q。');
  C('cg', 4, 'A_v', 'CG 的 A_v = g_m(R_D ∥ R_L)/(1 + g_m R_Si)，所以 A_v {0}。', 'CG A_v = g_m(R_D ∥ R_L)/(1 + g_m R_Si), so A_v is ___.',
    [S(['為正（同相）', '為負（反相）', '恆等於 1', '恆為 0'])], '投影片 4-84：A_v > 1。');
  C('cg', 5, '為何談 A_i', 'CG 一般做為 {0}，所以要探討 A_i。', 'CG is usually used as a ___, so A_i is discussed.',
    [S(['電流緩衝器', '電壓緩衝器', '反相器', '整流器'])], '投影片 4-86：In many cases the input is a current。');
  C('cg', 6, '諾頓', '把 V_i 串 R_Si 換成 I_i 並 R_Si，叫 {0}。', 'Replacing V_i in series with R_Si by I_i in parallel with R_Si is a ___.',
    [S(['戴維寧諾頓轉換', '密勒定理', '重疊原理', '分壓定則'])], 'Fig 4.34。', true);
  C('cg', 7, 'R_i', 'CG 的 R_i = {0}。', 'CG input resistance R_i = ___.',
    [S(['1/g_m', 'R_1 ∥ R_2', 'R_D', '∞'])], '投影片 4-88：i_x = −g_m V_gs、V_x = −V_gs。');
  C('cg', 8, 'R_o', 'CG 的 R_o（V_oc/I_sc 或加 V_x）= {0}。', 'CG output resistance R_o (by V_oc/I_sc or a test V_x) = ___.',
    [S(['R_D', '1/g_m', 'R_Si', 'R_L'])], '投影片 4-89：V_i short → V_gs = 0。', true);

  /* ═════════ 03 緩衝器、比較 ═════════ */
  C('cmp', 1, '電流緩衝器輸入', '電流緩衝器（CG）的輸入阻抗 {0}。', 'The input resistance of a current buffer (CG) is ___.',
    [S(['低', '高', '無限大', '等於 R_D'])], '投影片 4-91 表。');
  C('cmp', 2, '電流緩衝器輸出', '電流緩衝器（CG）的輸出阻抗 {0}。', 'The output resistance of a current buffer (CG) is ___.',
    [S(['高', '低', '0', '等於 1/g_m'])], '投影片 4-91 表。');
  C('cmp', 3, '設計目的', '電流緩衝器的設計目的：降低 {0}。', 'Purpose of a current buffer: reduce the ___.',
    [S(['電流負載效應', '電壓增益', '功率消耗', '熱跑脫'])], '投影片 4-91、4-92。');
  C('cmp', 4, '銜接不佳', '前級輸出阻抗大、後級輸入阻抗小，叫做 {0}。', 'A large previous-stage output resistance with a small next-stage input resistance is called ___.',
    [S(['阻抗銜接不佳', '本體效應', '通道長度調變', '飽和'])], 'Poor Impedance Interfacing。');
  C('cmp', 5, 'CS 增益', 'Comparison 表：Common Source 的電壓增益 {0}。', 'Comparison table: the CS voltage gain is ___.',
    [S(['|A_v| > 1，A_v < 0', 'A_v ≈ 1', 'A_v > 1，同相', '0'])], '投影片 4-98。');
  C('cmp', 6, 'SF 輸出', 'Comparison 表：Source Follower 的輸出電阻 {0}。', 'Comparison table: the source follower output resistance is ___.',
    [S(['Low', 'Moderate to high', 'R_TH', '∞'])], '投影片 4-98。');
  C('cmp', 7, 'CG 輸入', 'Comparison 表：Common Gate 的輸入電阻 {0}。', 'Comparison table: the CG input resistance is ___.',
    [S(['Low（幾百 Ω）', 'R_TH', 'High', '∞'])], '投影片 4-98：only a few hundred ohms。');
  C('cmp', 8, 'R_TH', 'CS 與 SF 的輸入電阻是偏壓電阻的 {0}。', 'The input resistance of CS and SF is the ___ of the bias resistors.',
    [S(['戴維寧等效電阻 R_TH', '串聯和', '最大值', '倒數'])], '投影片 4-98：R_TH = R_1 ∥ R_2。');

  /* ═════════ 04 多級 ═════════ */
  C('multi', 1, '為何多級', '單顆電晶體放大器通常無法同時滿足 {0}、輸入電阻、輸出電阻的規格。', 'A single-transistor amplifier usually cannot meet the combined specs of ___, input resistance and output resistance.',
    [S(['放大倍數', '電源電壓', '溫度', '頻率'])], '投影片 4-100：amplification factor。');
  C('multi', 2, '串起來', '把放大器一級接一級串起來，英文叫 {0}。', 'Connecting amplifier stages in series is called ___.',
    [S(['cascaded', 'cascode', 'bypassed', 'biased'])], '投影片 4-100。');
  C('multi', 3, 'CD 的角色', '2-Stage Cascade 中，第二級 source follower 提供 {0}。', 'In the 2-stage cascade, the source follower provides ___.',
    [S(['低輸出阻抗', '高電壓增益', '高輸出阻抗', '反相'])], '投影片 4-101。');
  C('multi', 4, 'Cascode 優點', 'Cascode（CS + CG）的優點：較高的 {0}。', 'Advantage of a cascode (CS + CG): higher ___.',
    [S(['頻率響應', '輸出功率', '輸入電阻', '直流電流'])], '投影片 4-106：provided by CB（CG）。');
  C('multi', 5, 'R_S1 在 AC', 'Example 4.16 中 R_S1 並了 C_S，所以 AC 等效電路 M_1 的 S {0}。', 'In Example 4.16 R_S1 is bypassed by C_S, so in the ac circuit the source of M_1 is ___.',
    [S(['接地', '開路', '接 R_L', '接 V_DD'])], 'Fig 4.50。', true);
  C('multi', 6, '第二級閘極', 'M_2 的閘極電壓 = 第一級的輸出 = {0}。', 'The gate voltage of M_2 equals the first-stage output = ___.',
    [S(['−g_m1 V_gs1 R_D1', 'V_i', 'V_o', '0'])], 'V_gs2 + V_o = −g_m1 V_gs1 R_D1。', true);
  C('multi', 7, '先寫哪個', 'Example 4.16 的推法：先寫 {0}，再一路往輸入代回去。', 'Example 4.16 approach: first write ___, then substitute back toward the input.',
    [S(['V_o = g_m2 V_gs2(R_S2 ∥ R_L)', 'V_i = V_gs1', 'R_i = R_1 ∥ R_2', 'I_D1 = K_n1(V_GS1 − V_TN)²'])], '投影片 4-112、4-113。', true);
  C('multi', 8, '增益來源', 'Example 4.16 的總增益主要來自 {0}。', 'The overall gain of Example 4.16 comes essentially from the ___.',
    [S(['CS 輸入級', 'CD 輸出級', 'R_Si', 'R_L'])], '投影片 4-114 Comment：A_v = −6.14。');

  window.__CH43C = { name: 'ch43c', title: 'CH4 PART 3 觀念填充', items };
})();
