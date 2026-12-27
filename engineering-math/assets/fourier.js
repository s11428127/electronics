/* ============================================================
   工數期末：互動模組＋小測驗＋側欄高亮（四頁＋final.html 共用，沒有對應元素就跳過）
   互動：b-lti 敲很多下、b-sum 疊加機、b-proj 乘起來看面積、b-T 週期拉長、b-cmp 傅立葉 vs 拉普拉斯
   ============================================================ */
(function () {
  'use strict';
  const K = window.__FK, { M, plot, svg, samp, wave, area, PI } = K;
  const $ = id => document.getElementById(id);
  const num = (x, d) => (Math.abs(x) < 5e-4 ? 0 : x).toFixed(d === undefined ? 2 : d).replace('-', '−');
  /* 版型：按鈕列（單選）＋圖＋滑桿＋一句話 */
  function bench(id, cfg) {
    const el = $(id); if (!el) return;
    const st = {}; (cfg.pick || []).forEach(p => { st[p.id] = p.o[0][0]; }); (cfg.range || []).forEach(r => { st[r.id] = r.v; });
    el.className = 'fb-in';
    el.innerHTML = (cfg.pick || []).map(p => '<div class="fb-row" role="group" aria-label="' + p.label + '">' + p.o.map(o => '<button type="button" class="btn" data-p="' + p.id + '" data-v="' + o[0] + '">' + o[1] + '</button>').join('') + '</div>').join('') +
      '<div class="fb-two">' + '<div class="fbox"></div>'.repeat(cfg.n || 2) + '</div>' +
      (cfg.range || []).map(r => '<div class="ctrl"><label for="' + id + r.id + '">' + r.label + '<output></output></label><input type="range" id="' + id + r.id + '" data-r="' + r.id + '" min="' + r.min + '" max="' + r.max + '" step="' + r.step + '" value="' + r.v + '"></div>').join('') + '<div class="fb-say" aria-live="polite"></div>';
    const boxes = el.querySelectorAll('.fbox');
    const draw = () => {
      el.querySelectorAll('[data-p]').forEach(b => b.setAttribute('aria-pressed', String(String(st[b.dataset.p]) === b.dataset.v)));
      (cfg.range || []).forEach(r => { el.querySelector('[data-r="' + r.id + '"]').closest('.ctrl').querySelector('output').innerHTML = r.fmt(st[r.id]); });
      const r = cfg.draw(st); r.svg.forEach((s, i) => { boxes[i].innerHTML = s; }); el.querySelector('.fb-say').innerHTML = M(r.say);
    };
    el.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { st[b.dataset.p] = b.dataset.v; draw(); } });
    el.addEventListener('input', e => { if (e.target.dataset.r) { st[e.target.dataset.r] = +e.target.value; draw(); } });
    draw();
  }
  const FR = { x: 34, y: 26, w: 290, h: 130, fs: 12 }, fig = (o, l) => svg(360, 185, plot(Object.assign({}, FR, o)), l);

  /* 1. 任何輸入 = 很多下脈衝；h(t) = e^{−t} */
  bench('b-lti', {
    pick: [{ id: 'k', label: '輸入', o: [['step', '一直開著'], ['pulse', '開 3 秒就關'], ['ramp', '慢慢變大']] }], range: [{ id: 'n', label: '把 8 秒切成幾下來敲', min: 2, max: 40, step: 1, v: 5, fmt: v => v + ' 下' }],
    draw(s) {
      const r = { step: () => 1, pulse: t => (t < 3 ? 1 : 0), ramp: t => t / 8 }[s.k], d = 8 / s.n, tap = [], out = [];
      for (let i = 0; i < s.n; i++) { const t = (i + .5) * d; tap.push([t, r(t)]); }
      const sum = t => tap.reduce((a, p) => a + (t >= p[0] ? p[1] * d * Math.exp(-(t - p[0])) : 0), 0);
      const y = [[0, 0]]; let v = 0; const h = .01; for (let t = 0; t < 8; t += h) { v += h * (r(t + h / 2) - v); y.push([t + h, v]); }
      const mx = Math.max(1.1, d * 1.15);
      return { svg: [fig({ X: [0, 8], Y: [0, 1.25], xl: 't', yl: 'r(t)', stems: tap, nodot: s.n > 25, sw: 2.2, lines: [{ p: samp(r, 0, 8, 400), w: 1.6 }] }, '輸入'), fig({ X: [0, 8], Y: [0, mx], xl: 't', yl: 'y(t)', lines: tap.filter(p => s.n < 13 && p[1]).map(p => ({ p: samp(t => p[1] * d * Math.exp(-(t - p[0])), p[0], 8, 60), w: 1, c: 'var(--ink-3)' })).concat([{ p: samp(sum, 0, 8, 600), acc: 1, w: 2 }, { p: y.filter((_, i) => i % 5 === 0), w: 2, dash: 1 }]) }, '輸出')],
        say: '這台機器敲一下的反應是 h(t) = e^{−t}。藍線＝每一下的反應全部加起來；虛線＝真正的輸出。' + (s.n < 13 ? '切得粗，藍線一跳一跳的，<b>往右拉切細一點</b>。' : '切得夠細，兩條線幾乎重疊：<b>這就是摺積 r ∗ h</b>。') };
    }
  });

  /* 2. 疊加機 */
  const WV = {
    sq: { T: 2 * PI, seg: [[-PI, 0, -1], [0, PI, 1]], a0: 0, a: () => 0, b: n => (n % 2 ? 4 / (n * PI) : 0) },
    neg: { T: 2 * PI, seg: [[-PI, 0, 3], [0, PI, -3]], a0: 0, a: () => 0, b: n => (n % 2 ? -12 / (n * PI) : 0) },
    pu: { T: 2 * PI, seg: [[-PI, -PI / 2, 0], [-PI / 2, PI / 2, 2], [PI / 2, PI, 0]], a0: 1, a: n => 4 / (n * PI) * [0, 1, 0, -1][n % 4], b: () => 0 }
  };
  bench('b-sum', {
    pick: [{ id: 'k', label: '波形', o: [['sq', '±1 方波'], ['neg', '±3 方波'], ['pu', '高 2 脈波']] }], range: [{ id: 'N', label: '疊到第幾倍頻', min: 1, max: 41, step: 2, v: 3, fmt: v => 'n = ' + v }],
    draw(s) {
      const W = WV[s.k], f = t => { let v = W.a0; for (let n = 1; n <= s.N; n++) v += W.a(n) * Math.cos(n * t) + W.b(n) * Math.sin(n * t); return v; };
      const m = Math.max(...W.seg.map(q => Math.abs(q[2]))), lo = s.k === 'pu' ? -.35 * m : -1.35 * m, co = n => W.a(n) + W.b(n), c1 = Math.abs(co(1)), st = []; for (let n = 1; n <= 15; n++) st.push([n, n <= s.N ? co(n) : 0]);
      return { svg: [fig({ X: [-1.5 * PI, 2.5 * PI], Y: [lo, 1.35 * m], xl: 't', tx: [[-PI, '−π'], [PI, 'π'], [2 * PI, '2π']], ty: [[m, String(m)]], lines: [{ p: wave(W.seg, W.T, -1.5 * PI, 2.5 * PI), w: 1.4, c: 'var(--ink-3)' }, { p: samp(f, -1.5 * PI, 2.5 * PI, 700), acc: 1, w: 2.2 }] }, '部分和'),
        fig({ X: [0, 16], Y: s.k === 'sq' ? [0, c1 * 1.1] : s.k === 'neg' ? [-c1 * 1.1, 0] : [-c1 * .5, c1 * 1.1], xl: 'n', yl: s.k === 'pu' ? 'aₙ' : 'bₙ', stems: st, tx: s.k === 'neg' ? [[1, '1', 'up'], [5, '5', 'up'], [9, '9', 'up']] : [[1, '1'], [5, '5'], [9, '9']] }, '頻譜')],
        say: (s.N < 7 ? '還看得出圓圓的。<b>往右拉</b>，多疊幾個。' : s.N < 25 ? '越來越方了。後面加的都很小，只是在修邊邊角角。' : '幾乎就是原圖。跳上跳下的地方<b>永遠會凸一小角</b>，這是正常的（Gibbs 現象）。') + (s.k === 'neg' ? '　係數全部是負的，因為右半邊是 −3，跟 sin t 方向相反。' : '') };
    }
  });

  /* 3. 乘起來看面積 */
  bench('b-proj', {
    pick: [{ id: 'k', label: '波形', o: [['sq', '±1 方波（奇）'], ['pu', '高 2 脈波（偶）']] }, { id: 'p', label: '乘什麼', o: [['s', '乘 sin nt'], ['c', '乘 cos nt']] }], range: [{ id: 'n', label: '第幾個 n', min: 1, max: 7, step: 1, v: 1, fmt: v => 'n = ' + v }],
    draw(s) {
      const W = WV[s.k], n = s.n, pr = t => (s.p === 's' ? Math.sin(n * t) : Math.cos(n * t)), val = t => { for (const q of W.seg) if (t >= q[0] && t < q[1]) return q[2]; return 0; };
      const m = s.k === 'sq' ? 1 : 2, fill = [], N = n * 4; for (let i = 0; i < N; i++) { const a = -PI + 2 * PI * i / N, b = a + 2 * PI / N, v = val((a + b) / 2); if (v) fill.push({ p: area(t => v * pr(t), a, b), neg: v * pr((a + b) / 2) < 0, o: .3 }); }
      const c = s.p === 's' ? W.b(n) : W.a(n), nm = s.p === 's' ? 'b' : 'a', ax = { X: [-PI, PI], Y: [-m * 1.25, m * 1.25], xl: 't', tx: [[-PI / 2, '−π/2'], [PI / 2, 'π/2']] };
      return { svg: [fig(Object.assign({ lines: [{ p: wave(W.seg, W.T, -PI, PI), w: 2 }, { p: samp(pr, -PI, PI), acc: 1, w: 1.8, dash: 1 }] }, ax), '原波形和探針'), fig(Object.assign({ fill, lines: [{ p: samp(t => val(t) * pr(t), -PI, PI - .001, 500), acc: 1, w: 1.8 }] }, ax), '乘積')],
        say: '左：黑線是 f(t)，虛線是拿來乘的 ' + (s.p === 's' ? 'sin' : 'cos') + '。右：乘完的樣子，藍是正、紅是負。<br>面積 = ' + num(c * PI) + '，除以 π → <b>' + nm + '_' + n + ' = ' + num(c, 3) + '</b>　' + (Math.abs(c) < 1e-9 ? '藍和紅剛好抵消，所以沒有這個成分。' : c > 0 ? '藍的比較多，有這個成分。' : '紅的比較多，係數是負的。') };
    }
  });

  /* 4. 週期拉長 */
  bench('b-T', {
    range: [{ id: 'T', label: '週期 T', min: 14, max: 200, step: 2, v: 20, fmt: v => 'T = ' + v }],
    draw(s) {
      const T = s.T, w0 = 2 * PI / T, A = w => (Math.abs(w) < 1e-6 ? 20 / PI : 4 / PI * Math.sin(5 * w) / w), st = []; for (let n = 1; n * w0 < 3; n++) st.push([n * w0, A(n * w0)]);
      return { svg: [fig({ X: [-60, 60], Y: [0, 2.6], xl: 't', yl: 'f(t)', tx: [[-5, '−5'], [5, '5']], lines: [{ p: wave([[-T / 2, -5, 0], [-5, 5, 2], [5, T / 2, 0]], T, -60, 60), acc: 1, w: 2.2 }] }, '波形'), fig({ X: [0, 3], Y: [-1.7, 6.8], xl: 'ω', yl: 'aₙ ÷ Δω', stems: st, nodot: T > 60, sw: T > 100 ? 1.6 : 2.4, tx: [[1, '1'], [2, '2']], lines: [{ p: samp(A, 0, 3, 200), w: 1.4, dash: 1 }] }, '頻譜')],
        say: '根跟根的距離 Δω = ω_0 = @f{2π}{T} = <b>' + num(w0, 3) + '</b>。' + (T < 40 ? '鄰居還看得到，頻譜稀稀疏疏。<b>往右拉長 T</b>。' : T < 110 ? '鄰居被推到旁邊，頻譜越來越密。' : '鄰居全部不見，頻譜幾乎連成線：<b>這條虛線就是 A(ω)</b>。') };
    }
  });

  /* 5. 傅立葉 vs 拉普拉斯 */
  bench('b-cmp', {
    pick: [{ id: 'k', label: '訊號', o: [['one', '只有右邊'], ['two', '兩邊都有']] }], range: [{ id: 'a', label: '衰減快慢 a', min: .5, max: 3, step: .1, v: 1, fmt: v => 'a = ' + v.toFixed(1) }],
    draw(s) {
      const a = s.a, two = s.k === 'two', L = w => 1 / Math.hypot(a, w), F = two ? w => 2 * a / (a * a + w * w) : L, top = Math.max(F(0), L(0));
      return { svg: [fig({ X: [-4, 4], Y: [0, 1.2], xl: 't', yl: 'f(t)', ty: [[1, '1', 1]], fill: [{ p: area(t => Math.exp(-a * t), 0, 4), o: .22 }], lines: [{ p: two ? samp(t => Math.exp(-a * Math.abs(t)), -4, 4) : [[-4, 0], [0, 0]].concat(samp(t => Math.exp(-a * t), 0, 4)), w: 2.2 }] }, 'f(t)'), fig({ X: [-6, 6], Y: [0, top * 1.15], xl: 'ω', yl: '大小', lines: [{ p: samp(F, -6, 6), w: 2.2 }, { p: samp(L, -6, 6), acc: 1, w: 2, dash: 1 }] }, '頻譜大小')],
        say: '左：藍色是拉普拉斯看得到的部分（t ≥ 0）。右：黑線是 |F(ω)|，藍虛線是把 s = jω 代進 F(s)。<br>' + (two ? '兩條<b>對不起來</b>：左半邊拉普拉斯沒看到，所以不能互換。' : '兩條<b>完全重疊</b>：左邊沒東西，jω 和 s 可以互換。') };
    }
  });

  /* ---------- 小測驗 ---------- */
  const QZ = {
    1: [
      ['ℒ(t f(t)) 等於什麼？', 'What is ℒ(t f(t))?', ['−F′(s)', 'F′(s)', 'sF(s)', 'F(s)/s'], 'ℒ(−t f(t)) = F′(s)，兩邊乘 −1 就是 −F′(s)。別漏負號。'],
      ['ℒ(f(t)/t) 的積分下限是？', 'In ℒ(f(t)/t) = ∫ F(s) ds, what is the lower limit?', ['s', '0', '−∞', '1'], '是 ∫<sub>s</sub><sup>∞</sup>。寫 0 的話積完是一個數字，不會是 s 的函數。'],
      ['脈衝響應 h(t) 是什麼？', 'What is the impulse response h(t)?', ['輸入 δ(t) 時的輸出|the output when the input is δ(t)', '輸入 u(t) 時的輸出|the output when the input is u(t)', '輸出除以輸入|output divided by input', '系統的初值|the initial value of the system'], '敲一下（δ(t)），機器的反應就是 h(t)。'],
      ['任意輸入 r(t) 的輸出 y(t) 是？', 'What is the output y(t) for an arbitrary input r(t)?', ['r(t) ∗ h(t)（摺積）|r(t) ∗ h(t) (convolution)', 'r(t) · h(t)（相乘）|r(t) · h(t) (product)', 'r(t) + h(t)', 'r(t) / h(t)'], 't 世界是摺積，s 世界才是相乘：Y(s) = R(s)H(s)。'],
      ['為什麼輸入 δ(t) 時，Y(s) 剛好等於 H(s)？', 'Why does Y(s) = H(s) when the input is δ(t)?', ['因為 ℒ(δ(t)) = 1|because ℒ(δ(t)) = 1', '因為 ℒ(δ(t)) = 0|because ℒ(δ(t)) = 0', '因為 ℒ(δ(t)) = 1/s|because ℒ(δ(t)) = 1/s', '因為 h(0) = 0|because h(0) = 0'], 'Y = 1 · H = H。'],
      ['轉移函數是 1/s 的方塊在做什麼？', 'What does a block with transfer function 1/s do?', ['積分|integration', '微分|differentiation', '放大|amplification', '延遲|delay'], '除以 s ↔ 從 0 積到 t。乘 s 才是微分。'],
      ['把 s 當微分器時，需要什麼條件？', 'What condition is needed for s to act as a differentiator?', ['f(0) = 0', 'f(∞) = 0', 's = 0', 'F(0) = 0'], 'ℒ(f′) = sF(s) − f(0)，要 f(0) = 0 才只剩 sF(s)。']],
    2: [
      ['a₀ 代表什麼？', 'What does a₀ represent?', ['一個週期的平均值（直流）|the average over one period (DC)', '最大值|the maximum value', '基頻的大小|the amplitude of the fundamental', '週期|the period'], 'a₀ = 面積 ÷ T，就是平均高度。'],
      ['T = 8 時，ω₀ 是多少？', 'What is ω₀ when T = 8?', ['π/4', '1', '8', '4/π'], 'ω₀ = 2π/T = 2π/8 = π/4。只有 T = 2π 時才是 1。'],
      ['n 是奇數時，cos nπ 是多少？', 'What is cos nπ when n is odd?', ['−1', '1', '0', '±1'], '轉奇數個半圈，停在單位圓左邊。'],
      ['sin(3π/2) 是多少？', 'What is sin(3π/2)?', ['−1', '1', '0', '3'], 'n = 3，轉 270°，在最下面。'],
      ['f(t) 是奇函數，哪些係數是 0？', 'If f(t) is odd, which coefficients are zero?', ['a₀ 和 aₙ|a₀ and aₙ', 'bₙ', '只有 a₀|only a₀', '全部|all of them'], '奇的波只用奇的原料 sin，所以只剩 bₙ。'],
      ['奇函數 × 奇函數 = ？', 'odd × odd = ?', ['偶函數|even', '奇函數|odd', '0', '都不是|neither'], '兩個負號抵消。跟負負得正一樣。'],
      ['f(t) 是偶函數，aₙ 可以怎麼算？', 'If f(t) is even, how can aₙ be computed?', ['(4/T)，從 0 積到 T/2|4/T times the integral from 0 to T/2', '(2/T)，從 0 積到 T/2|2/T times the integral from 0 to T/2', '直接寫 0|it is zero', '(1/T)，從 0 積到 T/2|1/T times the integral from 0 to T/2'], '積一半要<b>乘 2</b>：2/T 變成 4/T。'],
      ['頻譜的 n 越大，方波的係數會？', 'As n increases, the coefficients of a square wave…', ['越來越小|get smaller', '越來越大|get larger', '一樣大|stay the same', '變成無限大|go to infinity'], '分母有 n。後面的項只在修邊角。'],
      ['為什麼 aₙ、bₙ 前面是 2/T？', 'Why is there a factor 2/T in aₙ and bₙ?', ['因為 sin²、cos² 的平均是 ½|because the average of sin² or cos² is ½', '因為有兩個係數|because there are two coefficients', '因為 T = 2|because T = 2', '因為 f(t) 是偶函數|because f(t) is even'], '自己乘自己平均只有一半，要補 2 倍才量得準。a₀ 乘的是 1，平均就是 1，所以是 1/T。']],
    3: [
      ['什麼時候用傅立葉積分，不用級數？', 'When do we use the Fourier integral instead of the series?', ['f(t) 不是週期函數|when f(t) is aperiodic', 'f(t) 是奇函數|when f(t) is odd', 'T = 2π', 'f(t) 是方波|when f(t) is a square wave'], '不重複 = 週期無限大。'],
      ['T → ∞ 時，相鄰兩根頻譜的距離會？', 'As T → ∞, the spacing between spectral lines…', ['趨近 0|goes to 0', '趨近無限大|goes to infinity', '不變|stays the same', '變成 1|becomes 1'], 'Δω = 2π/T → 0，所以連成一條線。'],
      ['傅立葉積分為什麼沒有 a₀？', 'Why is there no a₀ in the Fourier integral?', ['面積固定，除以無限大的 T 變 0|a finite area divided by infinite T is 0', '因為 f(t) 都是奇函數|because f(t) is always odd', '老師省略了|it is just omitted', '因為 A(ω) = 0|because A(ω) = 0'], 'a₀ = (1/T) × 固定的面積 → 0。'],
      ['A(ω) 前面的係數是？', 'What is the factor in front of A(ω)?', ['1/π', '2/T', '1/2π', '2π'], '2/T = Δω/π，Δω 拿去當積分的寬度，剩下 1/π。'],
      ['sin(5ω)/ω 在 ω → 0 時是？', 'What is the limit of sin(5ω)/ω as ω → 0?', ['5', '0', '1', '∞'], '0/0 用羅必達：5cos(5ω)/1 → 5。'],
      ['f(t) 是偶函數，則？', 'If f(t) is even, then…', ['B(ω) = 0', 'A(ω) = 0', 'A(ω) = B(ω)', '兩個都是 0|both are zero'], '跟級數的 bₙ = 0 一樣。'],
      ['非週期函數的頻譜是？', 'The spectrum of an aperiodic function is…', ['連續頻譜|continuous', '離散頻譜|discrete', '只有一根|a single line', '全部是 0|all zero'], '每個頻率都有一點，畫成一條曲線。']],
    4: [
      ['傅立葉轉換 F(ω) 的定義是？', 'What is the definition of F(ω)?', ['∫<sub>−∞</sub><sup>∞</sup> f(t)e<sup>−jωt</sup> dt', '∫<sub>0</sub><sup>∞</sup> f(t)e<sup>−jωt</sup> dt', '(1/2π)∫<sub>−∞</sub><sup>∞</sup> f(t)e<sup>jωt</sup> dt', '∫<sub>−∞</sub><sup>∞</sup> f(t)e<sup>jωt</sup> dt'], '從 −∞ 開始、次方是負的、前面沒有係數。1/2π 在反轉換那邊。'],
      ['F(ω) 和 A(ω)、B(ω) 的關係是？', 'How is F(ω) related to A(ω) and B(ω)?', ['F = πA − jπB', 'F = πA + jπB', 'F = A − jB', 'F = A/π − jB/π'], 'e<sup>−jωt</sup> = cos ωt − j sin ωt，所以 B 前面是負號。'],
      ['1/j 等於？', 'What is 1/j?', ['−j', 'j', '−1', '1'], '上下乘 j：j/j² = −j。'],
      ['sin θ 用指數寫是？', 'How do you write sin θ with exponentials?', ['(e<sup>jθ</sup> − e<sup>−jθ</sup>)/(2j)', '(e<sup>jθ</sup> − e<sup>−jθ</sup>)/2', '(e<sup>jθ</sup> + e<sup>−jθ</sup>)/2', '(e<sup>jθ</sup> + e<sup>−jθ</sup>)/(2j)'], '兩式相減得 2j sin θ，所以要除以 <b>2j</b>。'],
      ['什麼時候可以把 jω 直接換成 s？', 'When can jω be replaced by s directly?', ['t < 0 時 f(t) = 0|when f(t) = 0 for t < 0', '任何時候|always', 'f(t) 是偶函數時|when f(t) is even', '從來不行|never'], '左邊沒東西，兩種轉換積的範圍才一樣。'],
      ['f(t) 是偶函數，F(ω) 可以「e<sup>−jωt</sup> 積一半乘 2」嗎？', 'If f(t) is even, may we integrate f(t)e<sup>−jωt</sup> over half the range and double it?', ['不行，e<sup>−jωt</sup> 不是偶函數|no, e<sup>−jωt</sup> is not even', '可以|yes', '只有 T = 2π 時可以|only when T = 2π', '只有 f(t) &gt; 0 時可以|only when f(t) &gt; 0'], '裡面藏著奇的 sin。要先拆成 cos ωt 那一份才能積一半。'],
      ['反傅立葉轉換前面的係數是？', 'What factor is in front of the inverse Fourier transform?', ['1/2π', '1/π', '2π', '1'], 'f(t) = (1/2π)∫F(ω)e<sup>jωt</sup> dω。'],
      ['f(t) 是實數的奇函數，F(ω) 會是？', 'If f(t) is real and odd, F(ω) is…', ['純虛數|purely imaginary', '純實數|purely real', '0', '一定是正的|always positive'], 'A = 0，F = −jπB。可以拿來檢查答案。']]
  };
  const host = $('quiz');
  if (host && QZ[host.dataset.q]) {
    const Q = QZ[host.dataset.q]; let i = 0, score = 0, done = false, ord = [];
    const shuffle = n => { const o = Array.from({ length: n }, (_, k) => k); for (let k = n - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [o[k], o[j]] = [o[j], o[k]]; } return o; };
    const lt = s => s.replace(/t < 0/g, 't &lt; 0');
    const render = () => {
      const q = Q[i]; done = false; ord = shuffle(4);
      host.innerHTML = '<div class="bar"><i style="width:' + i / Q.length * 100 + '%"></i></div><div class="quiz-body"><div class="q-no">第 ' + (i + 1) + ' 題 / 共 ' + Q.length + ' 題</div><div class="q-text">' + q[0] + '</div><div class="q-en">' + q[1] + '</div><div class="opts"></div><div class="explain" hidden></div></div><div class="quiz-foot"><span class="score">答對 ' + score + ' / ' + i + '</span><span class="spacer"></span><button class="btn solid" id="q-next" hidden>' + (i === Q.length - 1 ? '看結果 →' : '下一題 →') + '</button></div>';
      ord.forEach((src, k) => { const p = lt(q[2][src]).split('|'), b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.innerHTML = '<i>' + 'ABCD'[k] + '</i><span>' + p[0] + (p[1] ? '<span class="en">' + p[1] + '</span>' : '') + '</span>'; b.addEventListener('click', () => pick(k)); host.querySelector('.opts').appendChild(b); });
      host.querySelector('#q-next').addEventListener('click', () => { i++; i < Q.length ? render() : end(); });
    };
    const pick = k => {
      if (done) return; done = true; const A = ord.indexOf(0), bs = host.querySelectorAll('.opt');
      bs.forEach(b => { b.disabled = true; }); bs[A].classList.add('right'); if (k === A) score++; else bs[k].classList.add('wrong');
      const e = host.querySelector('.explain'); e.hidden = false; e.innerHTML = '<b>' + (k === A ? '答對了。' : '正確答案是 ' + 'ABCD'[A] + '。') + '</b> ' + Q[i][3];
      host.querySelector('.score').textContent = '答對 ' + score + ' / ' + (i + 1); host.querySelector('#q-next').hidden = false;
    };
    const end = () => { host.innerHTML = '<div class="bar"><i style="width:100%"></i></div><div class="quiz-body"><div class="q-no">測驗結果</div><div class="q-text">答對 ' + score + ' / ' + Q.length + ' 題</div><p>' + (score === Q.length ? '觀念都有了，去做例題。' : '答錯的已經收進錯題本，回去看那一節再做一次。') + '</p><button class="btn solid" id="q-again" type="button">再測一次</button></div>'; host.querySelector('#q-again').addEventListener('click', () => { i = 0; score = 0; render(); }); };
    render();
  }

  /* ---------- 頁面裡的靜態小圖：<div data-ff="名字"></div> ---------- */
  const mini = (o, l) => svg(360, 160, plot(Object.assign({ x: 34, y: 26, w: 290, h: 104, fs: 12 }, o)), l), sq = [[-PI, 0, -1], [0, PI, 1]];
  const sp = w => (Math.abs(w) < 1e-6 ? 5 : Math.sin(5 * w) / w);
  const io = (a, b, c, d) => svg(360, 80, K.tx(8, 34, a, { a: 'start', fs: 15 }) + K.arrow(62, 40, 112, 40) + K.box(180, 40, 128, 46, b, { fs: 15, acc: d }) + K.arrow(248, 40, 292, 40, { acc: 1 }) + K.tx(298, 34, c, { a: 'start', fs: 15, acc: 1, b: 1 }), b);
  const FF = {
    ioT: () => io('δ(t)', '線性系統', 'h(t)'), ioS: () => io('1', 'H(s)', 'H(s)', 1), ioR: () => io('r(t)', '線性系統', 'r ∗ h'), ioRS: () => io('R(s)', 'H(s)', 'R·H', 1),
    dif: () => io('F(s)', 's', 'sF(s)', 1), int: () => io('F(s)', '1/s', 'F(s)/s', 1),
    cos: () => svg(360, 150, K.circle(180, 76, 44, 'cos'), 'cos nπ'), sin: () => svg(360, 180, K.circle(160, 90, 46, 'sin'), 'sin nπ/2'),
    even: () => mini({ X: [-7, 7], Y: [-1.2, 1.2], xl: 't', lines: [{ p: samp(Math.cos, -7, 7), acc: 1, w: 2.4 }] }, '偶函數'), odd: () => mini({ X: [-7, 7], Y: [-1.2, 1.2], xl: 't', lines: [{ p: samp(Math.sin, -7, 7), acc: 1, w: 2.4 }] }, '奇函數'),
    evenA: () => mini({ X: [-PI, PI], Y: [0, 1.2], xl: 't', fill: [{ p: area(t => Math.cos(t / 2), -PI, 0) }, { p: area(t => Math.cos(t / 2), 0, PI) }], lines: [{ p: samp(t => Math.cos(t / 2), -PI, PI), w: 2 }] }, '偶函數的面積'),
    oddA: () => mini({ X: [-PI, PI], Y: [-1.2, 1.2], xl: 't', fill: [{ p: area(Math.sin, -PI, 0), neg: 1 }, { p: area(Math.sin, 0, PI) }], lines: [{ p: samp(Math.sin, -PI, PI), w: 2 }] }, '奇函數的面積'),
    per: () => mini({ X: [-1.5 * PI, 3.5 * PI], Y: [-1.3, 1.3], xl: 't', lines: [{ p: wave(sq, 2 * PI, -1.5 * PI, 3.5 * PI), acc: 1, w: 2.4 }] }, '週期函數'), aper: () => mini({ X: [-20, 20], Y: [0, 2.5], xl: 't', lines: [{ p: [[-20, 0], [-5, 0], [-5, 2], [5, 2], [5, 0], [20, 0]], acc: 1, w: 2.4 }] }, '非週期函數'),
    disc: () => mini({ X: [0, 8], Y: [0, 1.4], xl: 'nω₀', yl: 'bₙ', stems: [1, 2, 3, 4, 5, 6, 7].map(n => [n, n % 2 ? 4 / PI / n : 0]), tx: [[1, 'ω₀'], [3, '3ω₀'], [5, '5ω₀']] }, '離散頻譜'), cont: () => mini({ X: [-3, 3], Y: [-1.4, 5.2], xl: 'ω', yl: 'A(ω)', lines: [{ p: samp(sp, -3, 3, 300), acc: 1, w: 2.4 }] }, '連續頻譜'),
    riem: () => { const f = w => 1.4 + Math.sin(w * 1.3) * .6 + w * .15, b = []; for (let i = 0; i < 10; i++) b.push([[i / 2, 0], [i / 2, f(i / 2 + .5)], [i / 2 + .5, f(i / 2 + .5)], [i / 2 + .5, 0]]); return mini({ X: [0, 5], Y: [0, 2.8], xl: 'ω', yl: 'g(ω)', fill: b.map(p => ({ p })), lines: b.map(p => ({ p, w: .8 })).concat([{ p: samp(f, 0, 5), acc: 1, w: 2.4 }]) }, '長條加總變面積'); },
    one: () => mini({ X: [-3, 4], Y: [0, 1.2], xl: 't', lines: [{ p: [[-3, 0], [0, 0]].concat(samp(t => Math.exp(-t), 0, 4)), acc: 1, w: 2.4 }] }, '單邊'), two: () => mini({ X: [-4, 4], Y: [0, 1.2], xl: 't', lines: [{ p: samp(t => Math.exp(-Math.abs(t)), -4, 4), acc: 1, w: 2.4 }] }, '雙邊')
  };
  document.querySelectorAll('[data-ff]').forEach(e => { e.innerHTML = FF[e.dataset.ff](); });

  /* ---------- 側欄高亮、明暗切換 ---------- */
  const links = [...document.querySelectorAll('.rail a[href^="#"]')], map = new Map();
  links.forEach(a => { const s = $(a.getAttribute('href').slice(1)); if (s) map.set(s, a); });
  const ob = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(l => l.classList.remove('on')); map.get(e.target).classList.add('on'); } }), { rootMargin: '-84px 0px -62% 0px' });
  map.forEach((a, s) => ob.observe(s));
  $('theme-btn').addEventListener('click', () => { const c = document.documentElement.getAttribute('data-theme'), dk = c ? c === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches, n = dk ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', n); try { localStorage.setItem('ee-theme', n); } catch (e) {} });
  try { const t = localStorage.getItem('ee-theme'); if (t) document.documentElement.setAttribute('data-theme', t); } catch (e) {}
})();
