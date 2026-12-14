/* ============================================================
   HW4 仿題（自編，使用者 12/14：針對作業寫錯／漏掉的地方出類似的手寫題）
   window.__HW4M；sec 跟 __HW4 一樣（design、clamp、ex211、on、pmosb、dmos、regions），放在 hw4.html 每題作業下面
   數字都用 python 驗算過；每題詳解用「⚠ 注意」標出作業錯過的地方。要在 hw4-bank.js 之後載入（借它的圖）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, C2 = window.__C2F;
  const fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
  const sq = x => '<span class="rt">√<span class="sq">' + x + '</span></span>';
  const kf = n => (K && K.F[n] ? '<figure class="xb-fig">' + K.fig(n) + '</figure>' : '');
  const cf = n => (C2 && C2[n] ? '<figure class="xb-fig"><div class="c2f-q">' + C2[n]() + '</div></figure>' : '');
  const st = (t, eq, why) => ({ t, eq, why: why || '' });
  const W = t => '<div class="hw-warn">⚠ <b>注意：</b>' + t + '</div>';
  const M = (o) => Object.assign({ kind: 'pp', no: '', tag: '✍ 仿題（自編）' }, o);
  const s = (a, b) => a + '<sub>' + b + '</sub>';
  const VGS = 'v<sub>GS</sub>', VDS = 'v<sub>DS</sub>', VTN = 'V<sub>TN</sub>', VSG = 'v<sub>SG</sub>', VSD = 'v<sub>SD</sub>', VTP = 'V<sub>TP</sub>';

  const items = [
    /* ── 仿第 2 題：橋式整流器設計（漏 rms） ── */
    M({ id: 'hw4m-2', sec: 'design', title: '橋式整流器設計（換數字）',
      en: 'A full-wave bridge rectifier with a transformer and a capacitor filter is to produce a peak output voltage of 9 V, deliver 90 mA to the load, and keep the peak-to-peak ripple no more than 4% of the peak output. The input is 120 V (rms), 60 Hz. Assume an ideal transformer and V<sub>γ</sub> = 0.7 V for each diode.<ol><li>Find R.</li><li>Find the peak <b>and</b> rms values of the secondary voltage.</li><li>Find the turns ratio.</li><li>Find V<sub>r</sub>.</li><li>Find the minimum C.</li><li>Find the peak diode current.</li><li>Find the PIV of each diode.</li></ol>',
      q: '有變壓器與電容濾波的橋式全波整流器：輸出峰值 9 V、負載電流 90 mA、峰對峰漣波不超過輸出峰值的 4%。輸入 120 V(rms)、60 Hz，理想變壓器，每顆 V<sub>γ</sub> = 0.7 V。<ol><li>R。</li><li>二次側電壓的峰值<b>和</b> rms 值。</li><li>匝數比。</li><li>V<sub>r</sub>。</li><li>最小 C。</li><li>二極體峰值電流。</li><li>每顆二極體的 PIV。</li></ol>',
      fig: cf('bridgeC'),
      hint: '跟作業第 2 題同一套七步；(2) 要寫兩個數字。',
      steps: [st('(1) R。', 'R = ' + fr('9', '0.09') + ' = <b>100 Ω</b>'),
        st('(2) 二次側峰值。', 'v<sub>S</sub>(max) = 9 + 2(0.7) = <b>10.4 V</b>', '橋式一次兩顆導通，加 2V<sub>γ</sub>。'),
        st('(2) 二次側 rms。', 'v<sub>S,rms</sub> = ' + fr('10.4', '√2') + ' ≈ <b>7.35 V</b>', W('(2) 問「峰值和 rms」，<b>兩個都要寫</b>——你作業漏過 rms。')),
        st('(3) 匝數比。', fr('N<sub>1</sub>', 'N<sub>2</sub>') + ' = ' + fr('120', '7.35') + ' ≈ <b>16.3</b>', W('匝數比用 <b>rms 除 rms</b>（120 V 是 rms），不要拿 10.4 去除。')),
        st('(4) V<sub>r</sub>。', 'V<sub>r</sub> = 0.04 × 9 = <b>0.36 V</b>'),
        st('(5) 最小 C。', 'C = ' + fr('9', '2(60)(100)(0.36)') + ' ≈ <b>2083 μF</b>', '全波公式分母有 2。'),
        st('(6) 二極體峰值電流。', 'i<sub>D,peak</sub> ≅ ' + fr('9', '100') + '[1 + π' + sq(fr('2(9)', '0.36')) + '] = 0.09[1 + π' + sq('50') + '] ≈ <b>2.09 A</b>'),
        st('(7) PIV。', 'PIV = 10.4 − 0.7 = <b>9.7 V</b>')],
      ans: '(1) 100 Ω (2) 10.4 V、7.35 V(rms) (3) 16.3 (4) 0.36 V (5) 2083 μF (6) 2.09 A (7) 9.7 V' }),

    /* ── 仿第 3 題：箝位器換數字（充電中 v_C 寫成 V_M − …） ── */
    M({ id: 'hw4m-3', sec: 'clamp', title: '偏壓箝位器（換數字）',
      en: 'For the biased clamper of Fig. 2, v<sub>S</sub>(t) = 10 sin(ωt) V, V<sub>B</sub> = 3 V, V<sub>γ</sub> = 0.7 V, v<sub>C</sub>(0) = 0.<ol><li>For each v<sub>S</sub> range in the first cycle, state the diode state and write v<sub>C</sub> and v<sub>O</sub> (as expressions in v<sub>S</sub> where needed).</li><li>Sketch v<sub>C</sub> from t = 0 to ∞ and label the key values.</li><li>Sketch v<sub>O</sub> from t = 0 to ∞ and label the maximum, the minimum, and the value at t = T/2.</li></ol>',
      q: 'Fig. 2 偏壓箝位器：v<sub>S</sub>(t) = 10 sin(ωt) V、V<sub>B</sub> = 3 V、V<sub>γ</sub> = 0.7 V、v<sub>C</sub>(0) = 0。<ol><li>第一個週期依 v<sub>S</sub> 範圍寫 D 的狀態、v<sub>C</sub>、v<sub>O</sub>（需要時用 v<sub>S</sub> 表示）。</li><li>畫 v<sub>C</sub>（0 到 ∞），標關鍵值。</li><li>畫 v<sub>O</sub>（0 到 ∞），標最大、最小、t = T/2 的值。</li></ol>',
      fig: cf('clamp'),
      hint: '分界點 V<sub>B</sub> + V<sub>γ</sub> = 3.7 V。充電中的 v<sub>C</sub> 是「跟著 v<sub>S</sub> 走」的式子。',
      steps: [st('範圍 ①：0 ≤ v<sub>S</sub> &lt; 3.7 V。', 'D OFF：v<sub>C</sub> = 0、v<sub>O</sub> = v<sub>S</sub>', '還沒到 V<sub>B</sub> + V<sub>γ</sub>，D 不通。'),
        st('範圍 ②：3.7 V ≤ v<sub>S</sub> ≤ 10 V（充電中）。', 'D ON：<b>v<sub>C</sub> = v<sub>S</sub> − 3.7</b>、v<sub>O</sub> = 3.7 V', W('這裡寫 v<sub>C</sub> = <b>v<sub>S</sub></b> − (V<sub>γ</sub> + V<sub>B</sub>)，<b>不是</b> V<sub>M</sub> − (…)。v<sub>S</sub> 還在漲，v<sub>C</sub> 跟著漲；到峰值那一瞬間才等於 10 − 3.7。')),
        st('範圍 ③：過了峰值以後。', 'D OFF、C hold：v<sub>C</sub> = 10 − 3.7 = <b>6.3 V</b>、v<sub>O</sub> = v<sub>S</sub> − 6.3', '理想 C 沒有放電路徑，電壓留著。'),
        st('畫 v<sub>C</sub>。', '0 → 0（到 t<sub>1</sub>）→ 跟著 v<sub>S</sub> − 3.7 上升 → T/4 到 6.3 V → 之後一直 6.3 V', 't<sub>1</sub>：10 sin ωt<sub>1</sub> = 3.7，t<sub>1</sub> ≈ 0.06T。' + kf('hw4vc')),
        st('畫 v<sub>O</sub>：關鍵值。', '最大 = 3.7 V；T/2 時 = 0 − 6.3 = −6.3 V；最小 = −10 − 6.3 = <b>−16.3 V</b>', '峰對峰還是 20 V，整條往下搬 6.3 V。' + kf('hw4vo'))],
      ans: '① v<sub>S</sub> &lt; 3.7：OFF，v<sub>C</sub> = 0、v<sub>O</sub> = v<sub>S</sub>；② 3.7 ≤ v<sub>S</sub> ≤ 10：ON，v<sub>C</sub> = v<sub>S</sub> − 3.7、v<sub>O</sub> = 3.7；③ 之後 OFF，v<sub>C</sub> = 6.3 V、v<sub>O</sub> = v<sub>S</sub> − 6.3（最大 3.7、T/2 為 −6.3、最小 −16.3 V）' }),

    /* ── 仿第 4 題：多二極體（最後抄成第一次假設的值） ── */
    M({ id: 'hw4m-4', sec: 'ex211', title: '三顆二極體（換電源）',
      en: 'Use the circuit of Fig. 2.40 (all resistors 5 kΩ, V<sub>γ</sub> = 0.7 V) but change the sources to +6 V (top), −8 V (below R<sub>2</sub>) and −4 V (below R<sub>3</sub>). Find I<sub>D1</sub>, I<sub>D2</sub>, I<sub>D3</sub>, V<sub>A</sub> and V<sub>B</sub>.',
      q: '用 Fig 2.40 的電路（三顆電阻都 5 kΩ、V<sub>γ</sub> = 0.7 V），電源改成 +6 V（上面）、−8 V（R<sub>2</sub> 下面）、−4 V（R<sub>3</sub> 下面）。求 I<sub>D1</sub>、I<sub>D2</sub>、I<sub>D3</sub>、V<sub>A</sub>、V<sub>B</sub>。',
      fig: cf('ex211'), cap: '接法同 Fig 2.40，數字以題目為準',
      hint: '先假設三顆都 ON，看哪一顆電流是負的。',
      steps: [st('假設三顆都 ON。', 'V<sub>B</sub> = −0.7 V、V<sub>A</sub> = 0'),
        st('A 點 KCL 檢查。', 'I<sub>R1</sub> = ' + fr('6 − 0', '5') + ' = 1.2 mA，I<sub>D1</sub> = ' + fr('0 − 0.7 + 8', '5') + ' = 1.46 mA ⇒ I<sub>D2</sub> = −0.26 mA', 'I<sub>D2</sub> 負的 → D<sub>2</sub> 其實 OFF，<b>這組數字全部作廢</b>。'),
        st('改假設 D<sub>2</sub> OFF：左邊串聯。', 'I<sub>D1</sub> = ' + fr('6 + 8 − 0.7', '10') + ' = <b>1.33 mA</b>'),
        st('右邊迴路。', 'I<sub>D3</sub> = ' + fr('0 + 4 − 0.7', '5') + ' = <b>0.66 mA</b>'),
        st('電壓＋檢查 D<sub>2</sub>。', 'V<sub>A</sub> = 6 − 1.33(5) = <b>−0.65 V</b>、V<sub>B</sub> = <b>−0.7 V</b>；V<sub>A</sub> − V<sub>B</sub> = 0.05 V &lt; 0.7 ✓', W('最後答案 I<sub>D1</sub> 要寫 <b>1.33 mA</b>（改假設後的），<b>不是</b>第一次假設的 1.46 mA。你作業就是抄錯成第一次的 1.86。'))],
      ans: 'I<sub>D1</sub> = 1.33 mA、I<sub>D2</sub> = 0、I<sub>D3</sub> = 0.66 mA、V<sub>A</sub> = −0.65 V、V<sub>B</sub> = −0.7 V' }),

    /* ── 仿第 5 題：E-NMOS（非飽和前項平方、氧化層、B 箭頭） ── */
    M({ id: 'hw4m-5a', sec: 'on', title: 'E-NMOS：三區公式代數字',
      en: 'An E-NMOS has V<sub>TN</sub> = 1 V and K<sub>n</sub> = 0.5 mA/V<sup>2</sup>, with v<sub>GS</sub> = 3 V.<ol><li>Find v<sub>DS(sat)</sub>.</li><li>Find i<sub>D</sub> at v<sub>DS</sub> = 1 V.</li><li>Find i<sub>D</sub> at v<sub>DS</sub> = 4 V.</li><li>If v<sub>GS</sub> = 0.8 V instead, find i<sub>D</sub>.</li></ol>',
      q: 'E-NMOS：V<sub>TN</sub> = 1 V、K<sub>n</sub> = 0.5 mA/V<sup>2</sup>、v<sub>GS</sub> = 3 V。<ol><li>v<sub>DS(sat)</sub>。</li><li>v<sub>DS</sub> = 1 V 時的 i<sub>D</sub>。</li><li>v<sub>DS</sub> = 4 V 時的 i<sub>D</sub>。</li><li>如果 v<sub>GS</sub> = 0.8 V，i<sub>D</sub> = ？</li></ol>',
      hint: '先判斷在哪一區，再挑公式。非飽和區只有 v<sub>DS</sub> 平方。',
      steps: [st('(1) 分界點。', 'v<sub>DS(sat)</sub> = ' + VGS + ' − ' + VTN + ' = 3 − 1 = <b>2 V</b>'),
        st('(2) v<sub>DS</sub> = 1 V &lt; 2 V → 非飽和。', 'i<sub>D</sub> = 0.5[2(3 − 1)(1) − 1<sup>2</sup>] = 0.5(4 − 1) = <b>1.5 mA</b>', W('非飽和公式前項是 2(v<sub>GS</sub> − V<sub>TN</sub>)<b>v<sub>DS</sub></b>，<b>不平方</b>。你作業把 (v<sub>GS</sub> − V<sub>TN</sub>) 平方了——那樣會算成 0.5[2(4)(1) − 1] = 3.5 mA，錯。')),
        st('(3) v<sub>DS</sub> = 4 V ≥ 2 V → 飽和。', 'i<sub>D</sub> = 0.5(3 − 1)<sup>2</sup> = <b>2 mA</b>', '飽和才是括號平方，而且跟 v<sub>DS</sub> 無關。' + kf('hw4ivN')),
        st('(4) v<sub>GS</sub> = 0.8 V &lt; V<sub>TN</sub> = 1 V → 截止。', 'i<sub>D</sub> = <b>0</b>', '增強型 V<sub>TN</sub> &gt; 0，截止條件就是 v<sub>GS</sub> &lt; V<sub>TN</sub>。')],
      ans: '(1) 2 V (2) 非飽和 1.5 mA (3) 飽和 2 mA (4) 截止 0' }),
    M({ id: 'hw4m-5b', sec: 'on', title: 'E-NMOS：剖面圖＋四端符號偏壓電路（自我檢查清單）',
      en: 'For an E-NMOS: (1) draw the cross-section at V<sub>GS</sub> = 0 and label every part; (2) draw the bias circuit using the four-terminal symbol (B shown), with B and S tied together and grounded.',
      q: 'E-NMOS：(1) 畫 V<sub>GS</sub> = 0 的剖面圖，每個部位都標名字；(2) 用<b>四端符號</b>（有畫 B）畫偏壓電路，B 與 S 接在一起接地。',
      hint: '畫完對照清單打勾：G、SiO<sub>2</sub>、S、D、n<sup>+</sup>、p 型基板、B、B 的箭頭、接地。',
      steps: [st('(1) 剖面圖要標的 8 樣。', '金屬閘極 G、<b>氧化層 SiO<sub>2</sub></b>、源極 S、汲極 D、兩個 n<sup>+</sup>、p 型基板、基板極 B、「沒有通道」', W('<b>氧化層一定要標</b>（你作業漏過）。它就是閘極和基板中間那條薄層。') + kf('hw4devN')),
        st('(2) 四端符號：B 的箭頭。', 'NMOS：B 的箭頭<b>指向通道</b>（P → N）', W('<b>B 腳一定要有箭頭</b>（你作業漏過）；沒有箭頭就分不出 N 還是 P。') + kf('hw4symN')),
        st('(2) 偏壓電路。', 'V<sub>GS</sub> 正端接 G、V<sub>DS</sub> 正端接 D、<b>S 和 B 一起接地</b>', '' + kf('biasN'))],
      ans: '剖面圖 8 樣都標；四端符號 B 箭頭指向通道；偏壓：G、D 接電池正端，S、B 接地。' }),

    /* ── 仿第 6 題：E-PMOS（−V_TP、K_p、箭頭方向） ── */
    M({ id: 'hw4m-6a', sec: 'pmosb', title: 'E-PMOS：先判斷區，再代 K<sub>p</sub>',
      en: 'An E-PMOS has V<sub>TP</sub> = −1 V and K<sub>p</sub> = 0.4 mA/V<sup>2</sup>.<ol><li>Write the cutoff condition in terms of v<sub>SG</sub>.</li><li>With v<sub>SG</sub> = 0.8 V, which region? i<sub>D</sub> = ?</li><li>With v<sub>SG</sub> = 3 V, find v<sub>SD(sat)</sub>.</li><li>With v<sub>SG</sub> = 3 V, find i<sub>D</sub> at v<sub>SD</sub> = 1 V and at v<sub>SD</sub> = 3 V.</li></ol>',
      q: 'E-PMOS：V<sub>TP</sub> = −1 V、K<sub>p</sub> = 0.4 mA/V<sup>2</sup>。<ol><li>用 v<sub>SG</sub> 寫截止條件。</li><li>v<sub>SG</sub> = 0.8 V：哪一區？i<sub>D</sub> = ？</li><li>v<sub>SG</sub> = 3 V：v<sub>SD(sat)</sub> = ？</li><li>v<sub>SG</sub> = 3 V：v<sub>SD</sub> = 1 V、3 V 時的 i<sub>D</sub>。</li></ol>',
      hint: 'V<sub>TP</sub> 是負的。門檻是 −V<sub>TP</sub> = 1 V。',
      steps: [st('(1) 截止條件。', VSG + ' &lt; <b>−</b>' + VTP + ' = 1 V', W('有<b>負號</b>：v<sub>SG</sub> &lt; −V<sub>TP</sub>。你作業寫成 v<sub>SG</sub> &lt; V<sub>TP</sub>（= −1 V），正的 v<sub>SG</sub> 永遠不會小於 −1，等於說它永遠不截止。')),
        st('(2) v<sub>SG</sub> = 0.8 V。', '0.8 &lt; 1 → <b>截止</b>，i<sub>D</sub> = 0'),
        st('(3) 分界點。', 'v<sub>SD(sat)</sub> = ' + VSG + ' + ' + VTP + ' = 3 + (−1) = <b>2 V</b>', 'PMOS 是「+ V<sub>TP</sub>」，V<sub>TP</sub> 本身是負的，所以等於減 1。'),
        st('(4) v<sub>SD</sub> = 1 V → 非飽和。', 'i<sub>D</sub> = <b>K<sub>p</sub></b>[2(v<sub>SG</sub> + V<sub>TP</sub>)v<sub>SD</sub> − v<sub>SD</sub><sup>2</sup>] = 0.4[2(2)(1) − 1] = <b>1.2 mA</b>', W('PMOS 用 <b>K<sub>p</sub></b>，不是 K<sub>n</sub>；括號寫完整 (v<sub>SG</sub> + <b>V<sub>TP</sub></b>)，不要省成 Tp（你作業兩個都錯過）。')),
        st('(4) v<sub>SD</sub> = 3 V → 飽和。', 'i<sub>D</sub> = 0.4(3 − 1)<sup>2</sup> = <b>1.6 mA</b>', kf('hw4ivP'))],
      ans: '(1) v<sub>SG</sub> &lt; −V<sub>TP</sub> = 1 V (2) 截止 0 (3) 2 V (4) 1.2 mA（非飽和）、1.6 mA（飽和）' }),
    M({ id: 'hw4m-6b', sec: 'pmosb', title: 'E-PMOS：兩種符號的箭頭方向',
      en: 'Draw the two textbook symbols of an E-PMOS (Fig. 3.13 (a) and (b)) with S on top. Mark the arrow directions and explain why.',
      q: '畫 E-PMOS 課本兩種符號（Fig 3.13 (a)、(b)），S 畫在上面。標出箭頭方向並說明為什麼。',
      hint: '(a) 箭頭＝pn 接面方向（P → N）；(b) 箭頭＝電流方向。',
      steps: [st('(a) 四端：B 的箭頭。', '箭頭從通道<b>指向 B</b>（往外）', 'PMOS 的通道是 p、基板是 n，箭頭 P → N，所以從通道指出去。跟 NMOS 相反。'),
        st('(b) 簡化：S 的箭頭。', '箭頭在 S、<b>指向元件內部</b>', W('箭頭＝電流方向。PMOS 電流從 S <b>流進</b>元件、從 D 流出來，所以 S 的箭頭往內。你作業畫反過（朝外）。S 畫在上面時，箭頭是往下、往通道指。') + kf('hw4symP')),
        st('口訣。', 'NMOS：(a) 指進通道、(b) 從 S 往外；PMOS：(a) 從通道指出、(b) 往 S 裡面', '兩個都「反過來」，記一個就好。')],
      ans: '(a) B 的箭頭從通道往外；(b) S 的箭頭往元件內（電流 S 流進）。' }),

    /* ── 仿第 7 題：D-NMOS（V_TN<v_GS、兩種接法、B 接地箭頭、飽和公式） ── */
    M({ id: 'hw4m-7a', sec: 'dmos', title: 'D-NMOS：空乏模式、增強模式都代數字',
      en: 'A D-NMOS has V<sub>TN</sub> = −2 V and K<sub>n</sub> = 0.25 mA/V<sup>2</sup>.<ol><li>Write the condition for the transistor to conduct.</li><li>Find I<sub>DSS</sub>.</li><li>v<sub>GS</sub> = −1 V, v<sub>DS</sub> = 5 V: which mode and region? i<sub>D</sub> = ?</li><li>v<sub>GS</sub> = +1 V, v<sub>DS</sub> = 1 V: which mode and region? i<sub>D</sub> = ?</li><li>v<sub>GS</sub> = −3 V: i<sub>D</sub> = ?</li></ol>',
      q: 'D-NMOS：V<sub>TN</sub> = −2 V、K<sub>n</sub> = 0.25 mA/V<sup>2</sup>。<ol><li>寫導通條件。</li><li>I<sub>DSS</sub>。</li><li>v<sub>GS</sub> = −1 V、v<sub>DS</sub> = 5 V：哪個模式、哪一區？i<sub>D</sub>。</li><li>v<sub>GS</sub> = +1 V、v<sub>DS</sub> = 1 V：哪個模式、哪一區？i<sub>D</sub>。</li><li>v<sub>GS</sub> = −3 V：i<sub>D</sub>。</li></ol>',
      hint: '導通只看 v<sub>GS</sub> 有沒有大於 V<sub>TN</sub>（−2 V），正負都可以。',
      steps: [st('(1) 導通條件。', VTN + ' &lt; ' + VGS + '（也就是 v<sub>GS</sub> &gt; −2 V）', W('<b>不是</b> V<sub>TN</sub> &lt; 0 &lt; v<sub>GS</sub>（你作業這樣寫過）：那只包含增強模式，空乏模式 −2 &lt; v<sub>GS</sub> &lt; 0 也導通。')),
        st('(2) I<sub>DSS</sub>。', 'I<sub>DSS</sub> = K<sub>n</sub>V<sub>TN</sub><sup>2</sup> = 0.25(4) = <b>1 mA</b>', 'v<sub>GS</sub> = 0 時的飽和電流。' + kf('hw4inD')),
        st('(3) v<sub>GS</sub> = −1 V → 空乏模式。', 'v<sub>DS(sat)</sub> = −1 − (−2) = 1 V；5 ≥ 1 → 飽和：i<sub>D</sub> = 0.25(−1 + 2)<sup>2</sup> = <b>0.25 mA</b>', W('飽和公式是<b>括號平方</b> K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>，裡面沒有 v<sub>DS</sub>（你作業寫成非飽和公式過）。')),
        st('(4) v<sub>GS</sub> = +1 V → 增強模式。', 'v<sub>DS(sat)</sub> = 1 + 2 = 3 V；1 &lt; 3 → 非飽和：i<sub>D</sub> = 0.25[2(3)(1) − 1] = <b>1.25 mA</b>'),
        st('(5) v<sub>GS</sub> = −3 V &lt; V<sub>TN</sub>。', '<b>截止</b>，i<sub>D</sub> = 0')],
      ans: '(1) V<sub>TN</sub> &lt; v<sub>GS</sub> (2) 1 mA (3) 空乏模式、飽和、0.25 mA (4) 增強模式、非飽和、1.25 mA (5) 截止 0' }),
    M({ id: 'hw4m-7b', sec: 'dmos', title: 'D-NMOS：兩種偏壓電路都畫（B 接地＋箭頭）',
      en: 'For a D-NMOS with B and S tied together and grounded, draw the bias circuits for (a) depletion mode and (b) enhancement mode using the four-terminal symbol. Label the polarity of each battery.',
      q: 'D-NMOS，B 與 S 接在一起接地。用<b>四端符號</b>畫 (a) 空乏模式 (b) 增強模式 兩種偏壓電路，標出每顆電池的正負極。',
      hint: '兩種只差 V<sub>GS</sub> 那顆電池的方向。標題寫「空乏模式／增強模式」。',
      steps: [st('符號。', '通道畫<b>連續實線</b>；B 的箭頭<b>指向通道</b>', W('四端符號 <b>B 腳要有箭頭</b>（你作業漏過），而且 <b>B 要接地</b>（跟 S 接在一起）。') + kf('hw4symD')),
        st('(a) 空乏模式。', 'V<sub>GS</sub> 電池<b>負端接 G</b>（V<sub>TN</sub> &lt; v<sub>GS</sub> &lt; 0）；V<sub>DS</sub> 正端接 D', W('<b>兩種接法都要畫</b>，你作業只畫了增強模式。') + kf('dnBiasD')),
        st('(b) 增強模式。', 'V<sub>GS</sub> 電池<b>正端接 G</b>（v<sub>GS</sub> &gt; 0）；V<sub>DS</sub> 正端接 D', W('標題寫「<b>空乏模式／增強模式</b>」，不要寫 ENMOS／DNMOS——那是元件名稱，這題元件都是 D-NMOS。') + kf('dnBiasE'))],
      ans: '空乏模式：V<sub>GS</sub> 負端接 G；增強模式：正端接 G；兩種 V<sub>DS</sub> 都是正端接 D，S、B 接地，B 箭頭指向通道。' }),

    /* ── 仿第 8 題：三區（截止條件寫成 V_TN < 0） ── */
    M({ id: 'hw4m-8', sec: 'regions', title: 'E-NMOS：固定 v<sub>GS</sub>，v<sub>DS</sub> 由小到大',
      en: 'An E-NMOS has V<sub>TN</sub> = 0.5 V and v<sub>GS</sub> = 2 V.<ol><li>Find v<sub>DS(sat)</sub>.</li><li>For v<sub>DS</sub> = 0.5 V, 1.5 V and 3 V, state the region and sketch the channel shape.</li><li>If v<sub>GS</sub> = 0.3 V, which region? Write its condition.</li><li>Which region(s) for a switch? For an amplifier?</li></ol>',
      q: 'E-NMOS：V<sub>TN</sub> = 0.5 V、v<sub>GS</sub> = 2 V。<ol><li>v<sub>DS(sat)</sub>。</li><li>v<sub>DS</sub> = 0.5 V、1.5 V、3 V 各在哪一區？畫出通道樣子。</li><li>v<sub>GS</sub> 改成 0.3 V：哪一區？寫條件。</li><li>當開關用哪幾區？當放大器用哪一區？</li></ol>',
      hint: 'v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>。增強型 V<sub>TN</sub> 是正的。',
      steps: [st('(1) 分界點。', 'v<sub>DS(sat)</sub> = 2 − 0.5 = <b>1.5 V</b>'),
        st('(2) 三個 v<sub>DS</sub>。', '0.5 V：非飽和（汲極端變薄）；1.5 V：剛好夾止（分界點）；3 V：飽和（夾止點往 S 移）', W('通道樣子要<b>用畫的</b>（你作業原本只寫字）。') + kf('hw4ch7') + kf('stages')),
        st('(3) v<sub>GS</sub> = 0.3 V。', '0.3 &lt; 0.5 → <b>截止</b>：條件 v<sub>GS</sub> &lt; V<sub>TN</sub>', W('只寫 v<sub>GS</sub> &lt; V<sub>TN</sub>，<b>不要寫成</b> v<sub>GS</sub> &lt; V<sub>TN</sub> &lt; 0（你作業寫過）：增強型 V<sub>TN</sub> &gt; 0，這題 V<sub>TN</sub> = 0.5 V。')),
        st('(4) 開關、放大器。', '開關：截止＋非飽和；放大器：飽和')],
      ans: '(1) 1.5 V (2) 非飽和、分界（夾止）、飽和 (3) 截止，v<sub>GS</sub> &lt; V<sub>TN</sub> (4) 開關＝截止＋非飽和，放大器＝飽和' })
  ];

  window.__HW4M = { book: 'HW4 仿題（自編）', items };
  if (K && K.mountFigs && document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(K.mountFigs, 0));
})();
