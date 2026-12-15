/* ============================================================
   電路學 CH14 PART 2 —— 故事模式（14.4 波德圖）
   謎題（課本 Example 14.3）：H = 200jω/[(jω + 2)(jω + 10)]，ω 從 0.1 到 1000 要代幾百個點才畫得出來？
   答案：取對數 → 乘法變加法，每個因子都是一條（或兩段）直線，轉角處改斜率就好。
   ============================================================ */
(function () {
  'use strict';
  if (!window.__Story || !window.__K12 || !window.__BD) return;
  const K = window.__K12, D = K.D, B = window.__BD;
  const { g, T, calc, sc } = K;
  const { chip } = D;
  const P = window.__CH14F || {};
  const ax = (o) => Object.assign({ x: 120, y: 110, w: 400, h: 150, lo: -1, hi: 3 }, o);

  const S0 = sc('要代幾百個點？', 'THE PUZZLE',
    T(320, 112, 'H(ω) = 200jω / [(jω + 2)(jω + 10)]', { cls: 'ta', fs: 18, k: 'h' }) +
    calc(150, 140, 340, [['ω = 0.1 → 代進去算一次', 'r1', 't', 14], ['ω = 1 → 再算一次', 'r2', 't', 14], ['ω = 10、100、1000 → 一直算……', 'r3', 't', 14], ['ω 從 0.1 到 1000 跨 4 個 decade', 'r4', 'ta', 14]], { k: 'cc', lh: 32 }),
    [{ sub: '課本 Example 14.3：要畫這個轉移函數的頻率響應。', on: 'h' },
     { sub: '14.2 的做法：一個頻率代一次，算大小、算相位。', on: 'cc r1 r2' },
     { sub: '可是頻率範圍從 0.1 到 1000，差了一萬倍……', on: 'r3 r4' },
     { sub: '有沒有不用代幾百個點、幾分鐘就畫完的方法？有：<b>波德圖</b>。', on: '' }]);

  const S1 = sc('先複習：分貝', 'RECAP: DECIBELS',
    calc(130, 120, 380, [['H<sub>dB</sub> = 20 log<sub>10</sub>|H|', 'r1', 'ta', 17], ['log(A·B) = log A + log B', 'r2', 't', 16], ['log(A/B) = log A − log B', 'r3', 't', 16], ['乘、除 → 加、減', 'r4', 'tm', 15]], { k: 'cc', lh: 38 }),
    [{ sub: '14.3 學過：大小換成分貝，H<sub>dB</sub> = 20 log|H|。', on: 'cc r1' },
     { sub: 'log 有個超好用的性質：相乘變相加。', on: 'r2' },
     { sub: '相除變相減。', on: 'r3' },
     { sub: '所以一個「很多括號相乘相除」的 H，取 dB 後就變成一堆東西<b>相加</b>。', on: 'r4' }]);

  const tick = (x, s) => '<path class="ln" d="M' + x + ' 190 V202"/>' + T(x, 222, s, { cls: 't', fs: 14 });
  const S2 = sc('對數刻度：每格差 10 倍', 'LOG SCALE',
    g('ax', '<path class="ln" d="M110 196 H540"/>' + tick(130, '0.1') + tick(230, '1') + tick(330, '10') + tick(430, '100') + tick(530, '1000')) +
    g('br', '<path class="lna" d="M232 166 H328"/>' + T(280, 156, '一個 decade', { cls: 'ta', fs: 13 }) + '<path class="lna" d="M332 166 H428"/>' + T(380, 156, '又一個 decade', { cls: 'ta', fs: 13 })) +
    chip(320, 270, '像地圖的比例尺', '近的畫細、遠的畫粗，一張紙放得下', 'c1', { fs: 14 }),
    [{ sub: '橫軸不用 1、2、3，改用 0.1、1、10、100：每格<b>差 10 倍</b>。', on: 'ax' },
     { sub: '每 10 倍叫一個 <b>decade</b>（十倍頻程）。', on: 'br' },
     { sub: '這樣 0.1 到 1000 一萬倍的範圍，一張圖就放得下。', on: 'c1' }]);

  const S3 = sc('波德圖 = 兩張圖', 'BODE PLOTS',
    g('m', '<rect class="bgw" x="110" y="105" width="200" height="140" rx="8"/>' + T(210, 140, '大小', { cls: 't', fs: 16 }) + T(210, 168, 'H<sub>dB</sub> = 20 log|H|', { cls: 'ta', fs: 14 }) + T(210, 196, '縱軸 dB、橫軸 log ω', { cls: 'tm', fs: 12 })) +
    g('p', '<rect class="bgw" x="330" y="105" width="200" height="140" rx="8"/>' + T(430, 140, '相位', { cls: 't', fs: 16 }) + T(430, 168, 'φ（度）', { cls: 'ta', fs: 14 }) + T(430, 196, '縱軸角度、橫軸 log ω', { cls: 'tm', fs: 12 })) +
    T(320, 280, 'Bode plots：半對數圖（semilog）', { cls: 'tm', fs: 13, k: 'n' }),
    [{ sub: '一張畫<b>大小</b>：縱軸用 dB。', on: 'm' },
     { sub: '一張畫<b>相位</b>：縱軸用度。', on: 'p' },
     { sub: '兩張的橫軸都是對數頻率，合起來叫<b>波德圖</b>（貝爾實驗室的 Bode 發明的）。', on: 'n' }]);

  const S4 = sc('先化成標準式', 'STANDARD FORM',
    calc(70, 120, 500, [['200jω / [(jω + 2)(jω + 10)]', 'r1', 't', 16], ['= 200jω / [2(1 + jω/2) · 10(1 + jω/10)]', 'r2', 't', 15], ['= 10 jω / [(1 + jω/2)(1 + jω/10)]', 'r3', 'ta', 17], ['每個括號都長成「1 + jω/數字」', 'r4', 'tm', 14]], { k: 'cc', lh: 36 }),
    [{ sub: '第一步：每個括號都整理成「<b>1 + jω/數字</b>」。', on: 'cc r1' },
     { sub: '(jω + 2) 提出一個 2，(jω + 10) 提出一個 10。', on: 'r2' },
     { sub: '200 ÷ 20 = 10，常數就是 K = 10。', on: 'r3' },
     { sub: '好處：低頻時每個括號都 ≈ 1（0 dB），乖乖不打擾，只有過了自己的「數字」才開始作用。', on: 'r4' }]);

  const S5 = sc('只有幾種積木', 'THE BUILDING BLOCKS',
    chip(180, 125, '常數 K', '20 log K', 'c1', { fs: 14 }) + chip(460, 125, '原點零點／極點', '(jω)<sup>±1</sup>', 'c2', { fs: 14 }) +
    chip(180, 205, '簡單零點／極點', '(1 + jω/z)、1/(1 + jω/p)', 'c3', { fs: 14 }) + chip(460, 205, '二次零點／極點', '1 + j2ζω/ω<sub>n</sub> + (jω/ω<sub>n</sub>)<sup>2</sup>', 'c4', { fs: 14 }) +
    T(320, 285, '每一種都是直線 → 加起來', { cls: 'ta', fs: 15, k: 'n' }),
    [{ sub: '標準式裡，不管 H 多複雜，只會出現這幾種「積木」。', on: 'c1 c2' },
     { sub: '簡單零點、極點，還有二次的（課本說一共七種）。', on: 'c3 c4' },
     { sub: '每種積木的波德圖都是<b>直線</b>，最後疊加起來就好。', on: 'n' }]);

  const S6 = sc('積木 1：常數 K', 'CONSTANT K',
    B.plot([{ t: 'k', v: 10 }], ax({ kind: 'm', ymin: -20, ymax: 40, ystep: 20, key: 'pl' })) +
    T(470, 140, '20 log 10 = 20 dB', { cls: 'ta', fs: 14, k: 'n1' }) + T(320, 305, '相位 0°（K 是負的 → ±180°）', { cls: 'tm', fs: 13, k: 'n2' }),
    [{ sub: '常數 K：大小是 20 log K，一條<b>水平線</b>。', on: 'pl' },
     { sub: 'K = 10 → 20 dB，不管頻率多少都一樣。', on: 'n1' },
     { sub: '相位 0°；如果 K 是負的，相位 ±180°。', on: 'n2' }]);

  const S7 = sc('積木 2：jω 和 1/jω', 'ZERO / POLE AT THE ORIGIN',
    B.plot([{ t: 'o', n: 1 }], ax({ kind: 'm', ymin: -40, ymax: 40, ystep: 20, key: 'z' })) + B.plot([{ t: 'o', n: -1 }], ax({ kind: 'm', ymin: -40, ymax: 40, noAxes: true, key: 'p', as: 'comp' })) +
    T(470, 128, 'jω：+20 dB/decade', { cls: 'ta', fs: 13, k: 'n1' }) + T(470, 238, '1/jω：−20 dB/decade', { cls: 't', fs: 13, k: 'n2' }) + T(320, 305, 'jω 相位 +90°；1/jω 相位 −90°', { cls: 'tm', fs: 13, k: 'n3' }),
    [{ sub: 'jω：|jω| = ω，取 20 log 就是一條斜線，<b>每 decade +20 dB</b>。', on: 'z n1' },
     { sub: '它在 ω = 1 剛好是 0 dB（20 log 1 = 0）。', on: '' },
     { sub: '1/jω 就是反過來：−20 dB/decade。', on: 'p n2' },
     { sub: '相位一直是 +90°（或 −90°），跟頻率無關。', on: 'n3' }]);

  const Fz = [{ t: 's', a: 10, n: 1 }];
  const S8 = sc('積木 3：簡單零點', 'SIMPLE ZERO',
    B.plot(Fz, ax({ kind: 'm', ymin: -10, ymax: 40, ystep: 10, key: 'pl' })) + B.plot(Fz, ax({ kind: 'm', ymin: -10, ymax: 40, noAxes: true, noCurve: true, exact: true, key: 'ex' })) +
    T(230, 150, '低頻：≈ 1 → 0 dB', { cls: 't', fs: 13, k: 'n1' }) + T(450, 130, '高頻：+20 dB/decade', { cls: 'ta', fs: 13, k: 'n2' }) + T(230, 205, '轉角 ω = z：真的比直線高 3 dB', { cls: 'tm', fs: 12, k: 'n3' }),
    [{ sub: '1 + jω/z：先想像平路接上坡。', on: 'pl' },
     { sub: 'ω 遠小於 z：jω/z 很小，括號 ≈ 1，<b>0 dB</b>。', on: 'n1' },
     { sub: 'ω 遠大於 z：括號 ≈ jω/z，跟 jω 一樣 <b>+20 dB/decade</b>。', on: 'n2' },
     { sub: '兩段在 ω = z 接起來，叫<b>轉角頻率</b>。真正的曲線在這裡差最多：3 dB。', on: 'ex n3' }]);

  const S9 = sc('簡單零點的相位', 'SIMPLE ZERO: PHASE',
    B.plot(Fz, ax({ kind: 'p', ymin: 0, ymax: 90, ystep: 45, key: 'pl', exact: true, marks: [[1, '0°（z/10）', 16], [10, '45°', -9], [100, '90°（10z）', -9]] })) +
    T(320, 300, '直線近似：z/10 到 10z 之間每 decade +45°', { cls: 'ta', fs: 14, k: 'n1' }),
    [{ sub: '相位 tan<sup>−1</sup>(ω/z)：從 0° 爬到 90°。', on: 'pl' },
     { sub: '直線近似：z/10 以前 0°，轉角剛好 45°，10z 以後 90°。', on: '' },
     { sub: '中間兩個 decade 斜著走，<b>每 decade 45°</b>。', on: 'n1' }]);

  const Fp = [{ t: 's', a: 10, n: -1 }];
  const S10 = sc('極點：整個翻過來', 'SIMPLE POLE',
    B.plot(Fp, ax({ kind: 'm', ymin: -40, ymax: 10, ystep: 10, key: 'pl', exact: true })) +
    T(460, 205, '−20 dB/decade', { cls: 'ta', fs: 14, k: 'n1' }) + T(320, 305, '相位：z/10～10z 每 decade −45°，最後 −90°', { cls: 'tm', fs: 13, k: 'n2' }),
    [{ sub: '極點 1/(1 + jω/p) 是零點的倒數，取 dB 剛好<b>變號</b>。', on: 'pl' },
     { sub: '過了 p 以後 <b>−20 dB/decade</b>。', on: 'n1' },
     { sub: '相位從 0° 掉到 −90°。記法：零點往上、極點往下。', on: 'n2' }]);

  const Fq = [{ t: 'q', wn: 10, z: 0.15, n: -1 }];
  const S11 = sc('二次極點', 'QUADRATIC POLE',
    B.plot(Fq, ax({ kind: 'm', ymin: -60, ymax: 20, ystep: 20, key: 'pl' })) + B.plot(Fq, ax({ kind: 'm', ymin: -60, ymax: 20, noAxes: true, noCurve: true, exact: true, key: 'ex' })) +
    T(460, 225, '−40 dB/decade', { cls: 'ta', fs: 14, k: 'n1' }) + T(345, 150, 'ζ 小 → 真的曲線有尖峰', { cls: 'tm', fs: 12, a: 'start', k: 'n2' }) + T(320, 305, '直線近似 = 在 ω<sub>n</sub> 的二重極點', { cls: 'ta', fs: 14, k: 'n3' }),
    [{ sub: '分母是 1 + j2ζω/ω<sub>n</sub> + (jω/ω<sub>n</sub>)<sup>2</sup>：高頻時像 (jω)<sup>2</sup>，<b>−40 dB/decade</b>。', on: 'pl n1' },
     { sub: '真正的曲線跟阻尼 ζ 有關，ζ 小在 ω<sub>n</sub> 會冒一個尖峰。', on: 'ex n2' },
     { sub: '畫直線時不管 ζ，當成兩個疊在 ω<sub>n</sub> 的極點；相位每 decade −90°，總共掉 180°。', on: 'n3' }]);

  const S12 = sc('先整理一下', 'SUMMARY SO FAR',
    calc(80, 112, 480, [['K：水平線 20 log K，0°', 'r1', 't', 14], ['(jω)<sup>±1</sup>：±20 dB/decade（過 ω = 1、0 dB），±90°', 'r2', 't', 14], ['簡單零點／極點：轉角後 ±20 dB/decade；相位 ±45°/decade', 'r3', 't', 14], ['二次（或平方）：轉角後 ±40 dB/decade；相位 ±90°/decade', 'r4', 't', 14], ['零點 ↑、極點 ↓；最後全部相加', 'r5', 'ta', 15]], { k: 'cc', lh: 34 }),
    [{ sub: '先整理一下（課本表 14.3）。常數、原點的 jω：', on: 'cc r1 r2' },
     { sub: '簡單零點、極點：一次轉 20 dB/decade。', on: 'r3' },
     { sub: '二次或平方：一次轉 40 dB/decade。', on: 'r4' },
     { sub: '零點讓線往上彎、極點往下彎，最後全部<b>加起來</b>。', on: 'r5' }]);

  const F3 = P.e3 || [{ t: 'k', v: 10 }, { t: 'o', n: 1 }, { t: 's', a: 2, n: -1 }, { t: 's', a: 10, n: -1 }];
  const A3 = ax({ kind: 'm', ymin: -20, ymax: 40, ystep: 20 });
  const S13 = sc('回到謎題：一個一個畫', 'BACK TO THE PUZZLE',
    B.plot([], Object.assign({}, A3, { noCurve: true, key: 'ax' })) +
    F3.map((f, i) => B.plot([f], Object.assign({}, A3, { noAxes: true, as: 'comp', key: 'f' + i }))).join('') +
    T(320, 92, '10 jω / [(1 + jω/2)(1 + jω/10)]', { cls: 'ta', fs: 15, k: 'h' }) +
    T(510, 152, '20 dB', { cls: 'tm', fs: 11, k: 'f0' }),
    [{ sub: '標準式：K = 10、一個 jω、兩個極點（轉角 2 和 10）。', on: 'h ax' },
     { sub: 'K = 10：20 dB 的水平線。', on: 'f0' },
     { sub: 'jω：+20 dB/decade 的斜線。', on: 'f1' },
     { sub: '極點 2、極點 10：各自過了轉角往下 20 dB/decade。', on: 'f2 f3' }]);

  const S14 = sc('加起來', 'ADD THEM UP',
    B.plot(F3, Object.assign({}, A3, { comps: true, key: 'all', marks: [[2, '26 dB', -9], [10, '26 dB', -9]] })) +
    calc(150, 285, 340, [['ω &lt; 2：+20　｜　2～10：平的　｜　&gt; 10：−20', 'r1', 'ta', 13]], { k: 'cc', lh: 20 }),
    [{ sub: '從左往右走：一開始只有 jω 在作用，<b>+20 dB/decade</b>。', on: 'all' },
     { sub: '過了 ω = 2，第一個極點 −20 抵消：<b>變平</b>，停在 26 dB。', on: '' },
     { sub: '過了 ω = 10，又一個極點：<b>−20 dB/decade</b>。三段直線就畫完了！', on: 'cc r1' }]);

  const S15 = sc('相位也是加起來', 'PHASE TOO',
    B.plot(F3, ax({ kind: 'p', ymin: -90, ymax: 90, ystep: 45, comps: true, key: 'pl' })) +
    T(320, 305, 'φ = 90° − tan<sup>−1</sup>(ω/2) − tan<sup>−1</sup>(ω/10)', { cls: 'ta', fs: 14, k: 'n' }),
    [{ sub: 'jω 給 +90°；兩個極點各自在 p/10～10p 往下掉 90°。', on: 'pl' },
     { sub: '加起來：從 90° 一路降到 −90°。', on: 'n' }]);

  const F6 = P.e6 || [{ t: 'k', v: 100 }, { t: 'o', n: 1 }, { t: 's', a: 1, n: -1 }, { t: 's', a: 5, n: -1 }, { t: 's', a: 20, n: -1 }];
  const S16 = sc('反過來：看圖寫 H', 'READ IT BACKWARDS',
    B.plot(F6, ax({ h: 125, kind: 'm', ymin: -20, ymax: 60, ystep: 20, key: 'pl', marks: [[1, '40 dB', -9], [5, ''], [20, '']] })) +
    chip(170, 282, '往上彎 = 零點', '', 'c1', { fs: 13 }) + chip(330, 282, '往下彎 = 極點', '', 'c2', { fs: 13 }) + chip(490, 282, '抬高 40 dB → K = 100', '', 'c3', { fs: 13, acc: true }),
    [{ sub: 'Example 14.6 反過來：給你圖，求 H。', on: 'pl' },
     { sub: '一開始 +20 dB/decade → 原點有 jω；之後每往下彎一次就是一個極點（1、5、20）。', on: 'c1 c2' },
     { sub: '整條線抬高 40 dB → 20 log K = 40，K = 100。H = 10<sup>4</sup>s/[(s + 1)(s + 5)(s + 20)]。', on: 'c3' }]);

  const S17 = sc('恍然大悟', 'GOT IT',
    chip(320, 112, '不用代幾百個點', 'dB 把乘除變加減', 'c1', { fs: 14 }) +
    chip(320, 172, '每個因子一條直線', '轉角處 ±20（或 ±40）dB/decade', 'c2', { fs: 14 }) +
    chip(320, 232, 'Example 14.3 = 三段直線', '+20 → 平的 26 dB → −20', 'c3', { fs: 14, acc: true }),
    [{ sub: '謎題解開：取 dB 之後，乘除變成加減。', on: 'c1' },
     { sub: '每個因子都是直線，只要在轉角頻率改斜率。', on: 'c2' },
     { sub: 'Example 14.3 三段直線就畫完。下一頁：共振。', on: 'c3' }]);

  window.__Story('#story', { id: 'ch14p2', title: 'CH14 PART 2 波德圖', after: '#bdf', scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17] });
})();
