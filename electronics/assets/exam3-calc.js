/* ============================================================
   第 3 次考試・考前計算練習（使用者 12/14：「要有作業的題目，可以改一點題目，問法、數字可以改，但是要畫的題目要一樣；
   再把剛剛 PART 6、7 的一些題目加進去」）→ window.__EX3C，給 exam3-calc.html
   sec：filter（作業 1 改數字）、design（作業 2）、ex211（作業 4）、mos（作業 5～7 延伸代數字）、
        draw2（作業 3 畫圖，原題一字不改）、draw3（作業 5～8 畫圖，原題）、p6（CH3 PART 6、7 計算）
   新題數字 python 驗算過；其他題直接從 __HW4（含 hw4-warn 紅框）、__HW4M、__CH36EX 複製過來
   要在 hw4-bank.js、hw4-warn.js、hw4-mock.js、ch3-part6-ex.js 之後載入
   ============================================================ */
(function () {
  'use strict';
  const C2 = window.__C2F;
  const fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
  const sq = x => '<span class="rt">√<span class="sq">' + x + '</span></span>';
  const cf = n => (C2 && C2[n] ? '<div class="c2f-q">' + C2[n]() + '</div>' : '');
  const st = (t, eq, why) => ({ t, eq, why: why || '' });
  const W = t => '<div class="hw-warn">⚠ <b>注意：</b>' + t + '</div>';
  const N = (n, o) => Object.assign({ kind: 'pp', no: '', tag: '✏️ 作業第 ' + n + ' 題改數字（自編）' }, o);

  const fresh = [
    /* ── 作業第 1 題（Example 2.3）改數字 ── */
    N(1, { id: 'e3-1a', sec: 'filter', title: '全波濾波電容（改數字 A）',
      en: 'Consider a full-wave rectifier circuit with a 60 Hz input signal and a peak output voltage of V<sub>M</sub> = 15 V. Assume R = 5 kΩ and the ripple voltage is to be limited to V<sub>r</sub> = 0.3 V. Determine the capacitance required.',
      q: '全波整流器，輸入 60 Hz，輸出峰值 V<sub>M</sub> = 15 V，負載 R = 5 kΩ，漣波要限制在 V<sub>r</sub> = 0.3 V。求需要的電容 C。',
      fig: cf('filt'), hint: '全波：V<sub>r</sub> ≈ V<sub>M</sub>/(2fRC)。',
      steps: [st('全波漣波公式。', 'V<sub>r</sub> ≈ ' + fr('V<sub>M</sub>', '2fRC'), '全波一週期充兩次電，分母多一個 2。'),
        st('移項求 C。', 'C = ' + fr('V<sub>M</sub>', '2fRV<sub>r</sub>')),
        st('代數字。', 'C = ' + fr('15', '2(60)(5 × 10<sup>3</sup>)(0.3)') + ' = ' + fr('15', '180000') + ' ≈ <b>83.3 μF</b>', W('R 要換成 Ω（5 kΩ = 5000 Ω），答案才會是 F，再換成 μF。'))],
      ans: 'C ≈ 83.3 μF' }),
    N(1, { id: 'e3-1b', sec: 'filter', title: '全波濾波電容（改數字 B）',
      en: 'Consider a full-wave rectifier circuit with a 60 Hz input signal and a peak output voltage of V<sub>M</sub> = 8 V. Assume R = 2 kΩ and the ripple voltage is to be limited to V<sub>r</sub> = 0.1 V. Determine the capacitance required.',
      q: '全波整流器，輸入 60 Hz，輸出峰值 V<sub>M</sub> = 8 V，負載 R = 2 kΩ，漣波要限制在 V<sub>r</sub> = 0.1 V。求需要的電容 C。',
      fig: cf('filt'),
      steps: [st('同一條公式。', 'C = ' + fr('V<sub>M</sub>', '2fRV<sub>r</sub>')),
        st('代數字。', 'C = ' + fr('8', '2(60)(2 × 10<sup>3</sup>)(0.1)') + ' = ' + fr('8', '24000') + ' ≈ <b>333 μF</b>', '漣波要更小、負載更重 → C 要更大。')],
      ans: 'C ≈ 333 μF' }),

    /* ── 作業第 2 題（Design Example 2.4）改數字 ── */
    N(2, { id: 'e3-2b', sec: 'design', title: '橋式整流器設計（改數字 B）',
      en: 'A full-wave bridge rectifier with a transformer and a capacitor filter is to produce a peak output voltage of 15 V, deliver 200 mA to the load, and keep the peak-to-peak ripple no more than 3% of the peak output. The input is 120 V (rms), 60 Hz. Assume an ideal transformer and V<sub>γ</sub> = 0.7 V for each diode. Use the small-ripple approximation.<ol><li>Determine the effective load resistance R.</li><li>Calculate the peak and RMS values of the transformer secondary voltage.</li><li>Determine the transformer turns ratio.</li><li>Calculate the maximum allowable peak-to-peak ripple voltage.</li><li>Determine the minimum required filter capacitance C.</li><li>Calculate the peak diode current.</li><li>Determine the PIV of each diode.</li></ol>',
      q: '有變壓器與電容濾波的橋式全波整流器：輸出峰值 15 V、負載電流 200 mA、峰對峰漣波不超過輸出峰值的 3%。輸入 120 V(rms)、60 Hz，理想變壓器，每顆 V<sub>γ</sub> = 0.7 V，用小漣波近似。<ol><li>等效負載電阻 R。</li><li>二次側電壓的峰值與 rms 值。</li><li>匝數比。</li><li>允許的最大峰對峰漣波。</li><li>最小濾波電容 C。</li><li>二極體峰值電流。</li><li>每顆二極體的 PIV。</li></ol>',
      fig: cf('bridgeC'), hint: '跟作業第 2 題同一套七步；(2) 兩個數字都要寫。',
      steps: [st('(1) R。', 'R = ' + fr('15', '0.2') + ' = <b>75 Ω</b>'),
        st('(2) 二次側峰值與 rms。', 'v<sub>S</sub>(max) = 15 + 2(0.7) = <b>16.4 V</b>；v<sub>S,rms</sub> = ' + fr('16.4', '√2') + ' ≈ <b>11.6 V</b>', W('峰值和 rms <b>兩個都要寫</b>。')),
        st('(3) 匝數比。', fr('N<sub>1</sub>', 'N<sub>2</sub>') + ' = ' + fr('120', '11.6') + ' ≈ <b>10.3</b>', 'rms 除 rms。'),
        st('(4) V<sub>r</sub>。', 'V<sub>r</sub> = 0.03 × 15 = <b>0.45 V</b>'),
        st('(5) 最小 C。', 'C = ' + fr('15', '2(60)(75)(0.45)') + ' ≈ <b>3704 μF</b>', '全波公式分母有 2。'),
        st('(6) 二極體峰值電流。', 'i<sub>D,peak</sub> ≅ ' + fr('15', '75') + '[1 + π' + sq(fr('2(15)', '0.45')) + '] = 0.2[1 + π(8.16)] ≈ <b>5.33 A</b>', '負載才 0.2 A，二極體卻要扛 5 A 的尖峰。'),
        st('(7) PIV。', 'PIV = 16.4 − 0.7 = <b>15.7 V</b>')],
      ans: '(1) 75 Ω (2) 16.4 V、11.6 V(rms) (3) 10.3 (4) 0.45 V (5) 3704 μF (6) 5.33 A (7) 15.7 V' }),

    /* ── 作業第 4 題（Example 2.11）改數字 ── */
    N(4, { id: 'e3-4b', sec: 'ex211', title: '三顆二極體（改電源 B）',
      en: 'Use the circuit of Fig. 2.40 (all resistors 5 kΩ, V<sub>γ</sub> = 0.7 V) but change the sources to +4 V (top), −12 V (below R<sub>2</sub>) and −6 V (below R<sub>3</sub>). Find I<sub>D1</sub>, I<sub>D2</sub>, I<sub>D3</sub>, V<sub>A</sub> and V<sub>B</sub>.',
      q: '用 Fig 2.40 的電路（三顆電阻都 5 kΩ、V<sub>γ</sub> = 0.7 V），電源改成 +4 V（上面）、−12 V（R<sub>2</sub> 下面）、−6 V（R<sub>3</sub> 下面）。求 I<sub>D1</sub>、I<sub>D2</sub>、I<sub>D3</sub>、V<sub>A</sub>、V<sub>B</sub>。',
      fig: cf('ex211'), cap: '接法同 Fig 2.40，數字以題目為準', hint: '先假設三顆都 ON，檢查哪一顆電流是負的。',
      steps: [st('假設三顆都 ON。', 'V<sub>B</sub> = −0.7 V、V<sub>A</sub> = 0'),
        st('A 點 KCL 檢查。', 'I<sub>R1</sub> = ' + fr('4 − 0', '5') + ' = 0.8 mA，I<sub>D1</sub> = ' + fr('0 − 0.7 + 12', '5') + ' = 2.26 mA ⇒ I<sub>D2</sub> = −1.46 mA', 'I<sub>D2</sub> 負的 → D<sub>2</sub> 其實 OFF，<b>這組數字全部作廢</b>。'),
        st('改假設 D<sub>2</sub> OFF：左邊串聯。', 'I<sub>D1</sub> = ' + fr('4 + 12 − 0.7', '10') + ' = <b>1.53 mA</b>'),
        st('右邊迴路。', 'I<sub>D3</sub> = ' + fr('0 + 6 − 0.7', '5') + ' = <b>1.06 mA</b>'),
        st('電壓＋檢查 D<sub>2</sub>。', 'V<sub>A</sub> = 4 − 1.53(5) = <b>−3.65 V</b>、V<sub>B</sub> = <b>−0.7 V</b>；V<sub>A</sub> − V<sub>B</sub> = −2.95 V &lt; 0.7 ✓', W('最後答案用<b>改假設後</b>的 1.53 mA，不是第一次的 2.26 mA。'))],
      ans: 'I<sub>D1</sub> = 1.53 mA、I<sub>D2</sub> = 0、I<sub>D3</sub> = 1.06 mA、V<sub>A</sub> = −3.65 V、V<sub>B</sub> = −0.7 V' })
  ];

  /* 從別的題庫複製（同一份 steps，作業紅框也會跟著來） */
  const pick = (bank, id, sec, tag) => {
    const B = window[bank]; const it = B && B.items.find(x => x.id === id);
    return it ? Object.assign({}, it, { sec }, tag ? { tag } : {}) : null;
  };
  const items = [
    ...fresh.filter(x => x.sec === 'filter'),
    pick('__HW4M', 'hw4m-2', 'design', '✏️ 作業第 2 題改數字（自編）'), ...fresh.filter(x => x.sec === 'design'),
    pick('__HW4M', 'hw4m-4', 'ex211', '✏️ 作業第 4 題改數字（自編）'), ...fresh.filter(x => x.sec === 'ex211'),
    pick('__HW4M', 'hw4m-5a', 'mos', '✏️ 作業第 5 題延伸：代數字（自編）'),
    pick('__HW4M', 'hw4m-6a', 'mos', '✏️ 作業第 6 題延伸：代數字（自編）'),
    pick('__HW4M', 'hw4m-7a', 'mos', '✏️ 作業第 7 題延伸：代數字（自編）'),
    pick('__HW4', 'hw4-3', 'draw2'),
    pick('__HW4', 'hw4-4', 'draw3'), pick('__HW4', 'hw4-5', 'draw3'), pick('__HW4', 'hw4-6', 'draw3'), pick('__HW4', 'hw4-7', 'draw3'),
    ...['c36x-rs1', 'c36x-rs3', 'c36x-d1', 'c36x-ll1', 'c36x-ll2', 'c36x-q1'].map(id => pick('__CH36EX', id, 'p6'))
  ].filter(Boolean);
  window.__EX3C = { name: 'ex3c', title: '第 3 次考試・考前計算練習', items };
})();
