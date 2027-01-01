/* ============================================================
   投資（《持續買進》讀書筆記）共用：畫圖工具、文字版、例子小卡、選擇題
   window.__IV = { man, emo, bar, card, say, ..., page }
   畫面座標同 shared/story.js：640×400，內容放 y 100～305（最後一幕到 270）。
   ============================================================ */
(function () {
  'use strict';
  const D = window.__Story.draw, T = D.text;
  const k = key => (key ? ' data-k="' + key + '"' : '');
  const g = (key, inner, attr) => '<g' + k(key) + (attr ? ' ' + attr : '') + '>' + inner + '</g>';
  /* 文字：t 墨色粗體、a 主色粗體、s 灰色小字 */
  const t = (x, y, s, fs, key, a) => T(x, y, s, { fs: fs || 18, k: key, a });
  const ta = (x, y, s, fs, key, a) => T(x, y, s, { fs: fs || 18, k: key, a, cls: 'ta' });
  const ts = (x, y, s, fs, key, a) => T(x, y, s, { fs: fs || 15, k: key, a, cls: 'tm' });
  const emo = (x, y, ch, size, key) => '<text class="iv-emo" x="' + x + '" y="' + y + '" font-size="' + (size || 44) + '" text-anchor="middle" dominant-baseline="central"' + k(key) + '>' + ch + '</text>';
  /* 小人：腳底在 (x, y)。mood: 1 笑、0 平、-1 難過；old 拿柺杖戴帽；acc 用主色 */
  function man(x, y, o) {
    o = o || {}; const s = o.s || 1, c = o.acc ? 'acc' : 'ink', m = o.mood === undefined ? 1 : o.mood;
    const mouth = m > 0 ? 'M-7 -74 Q0 -66 7 -74' : m < 0 ? 'M-7 -69 Q0 -77 7 -69' : 'M-6 -71 L6 -71';
    let b = '<path class="' + c + '" d="M-20 0 L-20 -32 Q-20 -54 0 -54 Q20 -54 20 -32 L20 0 Z"/>' +
      '<circle class="bgw" cx="0" cy="-77" r="19"/><circle class="ink" cx="-6.5" cy="-81" r="2.3"/><circle class="ink" cx="6.5" cy="-81" r="2.3"/><path class="ln" d="' + mouth + '"/>';
    if (o.old) b += '<path class="ink" d="M-25 -90 L25 -90 L25 -94 L15 -94 L13 -108 L-13 -108 L-15 -94 L-25 -94 Z"/><path class="ln" d="M31 0 L31 -38 Q31 -46 24 -45"/>';
    return '<g' + k(o.k) + '><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + b + '</g></g>';
  }
  const box = (x, y, w, h, key, cls) => '<rect class="' + (cls || 'card') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"' + (cls && cls !== 'card' ? '' : ' filter="url(#st-sh)"') + k(key) + '/>';
  /* 卡片：大字＋小字（可選 emoji 在上面） */
  function card(x, y, w, h, o) {
    const cx = x + w / 2, n = (o.e ? 1 : 0);
    let s = '<rect class="' + (o.acc ? 'iv-accbox' : 'card') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"' + (o.acc ? '' : ' filter="url(#st-sh)"') + '/>';
    const L = [].concat(o.b || []), S = [].concat(o.s || []), fb = o.fs || 18, fs = o.fs2 || 15;
    const tot = n * (o.es || 36) * 1.15 + L.length * fb * 1.3 + S.length * fs * 1.35; let yy = y + (h - tot) / 2;
    if (o.e) { s += emo(cx, yy + (o.es || 36) * 0.55, o.e, o.es || 36); yy += (o.es || 36) * 1.15; }
    L.forEach(l => { s += T(cx, yy + fb, l, { fs: fb, cls: o.acc || o.ba ? 'ta' : 't' }); yy += fb * 1.3; });
    S.forEach(l => { s += T(cx, yy + fs, l, { fs, cls: 'tm' }); yy += fs * 1.35; });
    return g(o.k, s);
  }
  /* 對話泡泡：尖角指向 (px, py) */
  function say(x, y, w, lines, px, py, key, acc) {
    lines = [].concat(lines); const h = lines.length * 23 + 16, up = py < y, by = up ? y : y + h, bx = Math.max(x + 18, Math.min(x + w - 18, px));
    return g(key, '<path class="' + (acc ? 'iv-accbox' : 'bgw') + '" d="M' + (x + 12) + ' ' + y + (up ? ' L' + (bx - 8) + ' ' + y + ' L' + px + ' ' + py + ' L' + (bx + 8) + ' ' + y : '') + ' L' + (x + w - 12) + ' ' + y + ' Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + 12) + ' L' + (x + w) + ' ' + (y + h - 12) + ' Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - 12) + ' ' + (y + h) +
      (up ? '' : ' L' + (bx + 8) + ' ' + by + ' L' + px + ' ' + py + ' L' + (bx - 8) + ' ' + by) + ' L' + (x + 12) + ' ' + (y + h) + ' Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - 12) + ' L' + x + ' ' + (y + 12) + ' Q' + x + ' ' + y + ' ' + (x + 12) + ' ' + y + ' Z"/>' +
      lines.map((l, i) => T(x + w / 2, y + 26 + i * 23, l, { fs: 17, cls: acc ? 'ta' : 't' })).join(''));
  }
  const bar = (x, base, w, h, key, cls) => '<rect class="' + (cls || 'acc') + '" x="' + x + '" y="' + (base - h) + '" width="' + w + '" height="' + h + '" rx="' + Math.min(4, w / 4) + '"' + k(key) + '/>';
  const line = (pts, key, cls) => '<polyline class="' + (cls || 'lna') + '" points="' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '"' + k(key) + '/>';
  const ar = (x1, y1, x2, y2, key, cls) => D.arrow(x1, y1, x2, y2, key, cls || 'lna');
  const axes = (x, y, w, h) => D.line(x, y, x + w, y, null, 'ln') + D.line(x, y, x, y - h, null, 'ln');
  const scene = (t, en, svg, steps) => ({ t, en, svg, steps: steps.map(s => Array.isArray(s) ? Object.assign({ sub: s[0], on: s[1] || '' }, s[2] || {}) : s) });

  /* 一排卡片＋箭頭（key: c0, c1…）；一疊橫條（key: r0, r1…） */
  const flow = (items, y, h, noAr) => { const n = items.length, gap = noAr ? 12 : 24, w = (604 - gap * (n - 1)) / n; return items.map((o, i) => card(18 + i * (w + gap), y, w, h, Object.assign({ k: 'c' + i }, o)) + (i && !noAr ? ar(18 + i * (w + gap) - gap + 2, y + h / 2, 16 + i * (w + gap), y + h / 2, 'c' + i) : '')).join(''); };
  const stack = (items, y, h, o) => { o = o || {}; const x = o.x || 60, w = o.w || 520; return items.map((s, i) => { const a = Array.isArray(s) ? s : [s]; return g((o.p || 'r') + i, '<rect class="' + (a[2] ? 'iv-accbox' : 'card') + '" x="' + x + '" y="' + (y + i * (h + 8)) + '" width="' + w + '" height="' + h + '" rx="10"/>' + T(x + 18, y + i * (h + 8) + h / 2 + 6, a[0], { fs: o.fs || 18, a: 'start', cls: a[2] ? 'ta' : 't' }) + (a[1] ? T(x + w - 18, y + i * (h + 8) + h / 2 + 6, a[1], { fs: o.fs || 18, a: 'end', cls: 'ta' }) : '')); }).join(''); };

  const DEFS = '<defs><filter id="st-sh" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity=".12"/></filter></defs>';
  const thumb = (svg, vb) => '<div class="iv-fig"><svg class="st-svg" viewBox="' + (vb || '0 96 640 214') + '" aria-hidden="true">' + DEFS + svg + '</svg></div>';

  /* 一頁的組裝：故事、例子小卡（用故事裡同一張圖，可跳回那一幕）、文字版、選擇題 */
  function page(o) {
    const api = (o.scenes.some(s => s.lv) ? window.__LIVE.mount : window.__Story)('#story', { id: o.id, title: o.title, after: '#sum', afterLabel: '看一張圖總整理 ↓', scenes: o.scenes });
    const byT = n => o.scenes.findIndex(s => s.t === n);
    const ex = document.getElementById('iv-ex');
    if (ex) ex.innerHTML = o.examples.map((e, i) => {
      const n = byT(e.sc); if (n < 0) throw new Error('找不到畫面：' + e.sc);
      return '<article class="iv-card"' + (o.scenes[n].lv ? ' data-lvn="' + n + '"' : '') + '><h3><i>例 ' + (i + 1) + '</i>' + e.t + '</h3>' + thumb(o.scenes[n].svg, e.vb) +
        '<p>' + e.p + '</p><p class="iv-so"><b>在說什麼：</b>' + e.so + '</p><button class="btn iv-go" type="button" data-n="' + n + '">▶ 看故事這一幕</button></article>';
    }).join('');
    /* 會動的畫面：小卡裡放最後一步的定格 */
    if (ex) ex.querySelectorAll('[data-lvn]').forEach(c => { const s = o.scenes[c.dataset.lvn], v = c.querySelector('.st-svg'), G = Object.assign({}, s.lv.p0), off = new Set();
      s.steps.forEach(x => { Object.assign(G, x.p || {}); (x.on || '').split(' ').forEach(k => off.delete(k)); (x.off || '').split(' ').forEach(k => k && off.add(k)); });
      off.forEach(k => v.querySelectorAll('[data-k="' + k + '"]').forEach(e => e.remove())); s.lv.live(window.__LIVE.pen(v), G, 2.5, s.steps.length - 1); });
    if (ex) ex.addEventListener('click', e => { const b = e.target.closest('.iv-go'); if (!b) return; api.go(+b.dataset.n, 0); document.getElementById('story-sec').scrollIntoView({ behavior: 'smooth' }); });
    const tx = document.getElementById('iv-text');
    if (tx) tx.innerHTML = '<details class="iv-text"><summary>📖 打開文字版（跟故事一樣的內容，一次讀完）</summary>' + o.scenes.map((s, i) => '<h3><i>' + (i + 1) + '</i>' + s.t + '</h3><p>' + s.steps.map(x => x.sub).join('') + '</p>').join('') + '</details>';
    quiz(o.quiz, o.verdicts);
  }

  /* 選擇題：{ q, o:[正解, 干擾…], e }，選項每次打亂；class 名稱照 track.js 認得的那一套 */
  function quiz(Q, V) {
    const host = document.getElementById('quiz'); if (!host) return;
    let i = 0, score = 0, ord = [], done = false;
    const mix = n => { const a = Array.from({ length: n }, (_, j) => j); for (let j = n - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); [a[j], a[r]] = [a[r], a[j]]; } return a; };
    function render() {
      const q = Q[i]; done = false; ord = mix(q.o.length);
      host.innerHTML = '<div class="bar"><i style="width:' + (i / Q.length * 100) + '%"></i></div><div class="quiz-body"><div class="q-no">第 ' + (i + 1) + ' 題 / 共 ' + Q.length + ' 題</div><div class="q-text">' + q.q + '</div><div class="opts">' +
        ord.map((s, n) => '<button class="opt" type="button"><i>' + 'ABCD'[n] + '</i><span>' + q.o[s] + '</span></button>').join('') + '</div><div class="explain" hidden></div></div>' +
        '<div class="quiz-foot"><span class="score">答對 ' + score + ' / ' + i + '</span><span class="spacer"></span><button class="btn" id="q-next" type="button" hidden></button></div>';
      const bs = Array.from(host.querySelectorAll('.opt'));
      bs.forEach((b, n) => b.addEventListener('click', () => {
        if (done) return; done = true; const A = ord.indexOf(0);
        bs.forEach((x, m) => { x.disabled = true; if (m === A) x.classList.add('right'); });
        if (n === A) score++; else b.classList.add('wrong');
        const ex = host.querySelector('.explain'); ex.hidden = false; ex.innerHTML = '<b>' + (n === A ? '答對了。' : '正確答案是 ' + 'ABCD'[A] + '。') + '</b> ' + q.e;
        host.querySelector('.score').textContent = '答對 ' + score + ' / ' + (i + 1);
        const nx = host.querySelector('#q-next'); nx.hidden = false; nx.textContent = i < Q.length - 1 ? '下一題 →' : '看結果';
      }));
      host.querySelector('#q-next').addEventListener('click', () => { i++; i < Q.length ? render() : end(); });
    }
    function end() {
      host.innerHTML = '<div class="bar"><i style="width:100%"></i></div><div class="quiz-body"><div class="q-text">答對 ' + score + ' / ' + Q.length + ' 題</div><p>' + (score / Q.length >= 0.8 ? V[0] : V[1]) + '</p></div><div class="quiz-foot"><span class="spacer"></span><button class="btn" id="q-again" type="button">再做一次</button></div>';
      host.querySelector('#q-again').addEventListener('click', () => { i = 0; score = 0; render(); });
    }
    render();
  }

  window.__IV = { g, t, ta, ts, emo, man, box, card, say, bar, line, ar, axes, flow, stack, scene, chip: D.chip, ln: D.line, thumb, page };

  window.__EE.registerTerms({
    '大盤': { zh: '大盤', en: 'the market', plain: '整個股市加起來的平均表現。像全班平均分數：你考 80，要先看平均是 60 還是 90。', unit: '常用指數代表，例如 S&P 500、台灣加權指數', why: '要知道自己投資好不好，一定要有東西可以比。' },
    '個股': { zh: '個股', en: 'individual stock', plain: '單獨一家公司的股票。像只押一匹馬，不是買下整個馬場。', unit: '一股、一張（1,000 股）', why: '跟「一次買很多家」的基金分開來講。' },
    '限價單': { zh: '限價單', en: 'limit order', plain: '先講好價錢：「111 元我才賣」。價錢到了才會成交，沒到就賣不掉。', unit: '自己設定的價格', why: '不想用任何價錢都賣時用的，但跌太快會來不及成交。' },
    '散戶': { zh: '散戶', en: 'retail investor', plain: '用自己的錢買股票的一般人，像你跟我。', unit: '', why: '跟基金、銀行那種大機構分開來講。' },
    '現在買': { zh: '現在買', en: 'buy now', plain: '錢一到手，就全部投進去。像一次跳進泳池。', unit: '', why: '拿來跟「分批慢慢投」比較，看哪個賺得多。' },
    '平均投資': { zh: '平均投資（分批投入）', en: 'average-in', plain: '手上已經有一大筆錢，卻分成很多次慢慢投。像先泡腳、再泡膝蓋，慢慢下水。', unit: '例如分 12 個月，每月一份', why: '很多人怕買在高點，所以分批。但它不等於「每月領薪水就買」。' },
    '標準差': { zh: '標準差', en: 'standard deviation', plain: '看數字晃得多大。每天差不多就很小，忽高忽低就很大。', unit: '%', why: '用一個數字表示風險：晃得越大，越難安心。' },
    '本益比': { zh: '本益比（CAPE）', en: 'P/E ratio, CAPE', plain: '為了公司每年賺的 1 元，你要付幾元。付 10 元比較便宜，付 30 元比較貴。', unit: '倍', why: 'CAPE 用過去 10 年的平均獲利來算，比較不會被某一年騙到。' },
    '年內最大跌幅': { zh: '年內最大跌幅', en: 'maximum intrayear drawdown', plain: '這一年裡，跌得最慘的那一刻跌了多少。', unit: '%', why: '只看年底的結果，會忘記中間有多難熬。' },
    '入場費': { zh: '投資的入場費', en: 'price of admission', plain: '像遊樂園門票。想玩雲霄飛車，就要接受會往下衝。', unit: '', why: '提醒你：下跌是賺錢要付的代價，不是你做錯了。' },
    '買進並持有': { zh: '買進並持有', en: 'buy and hold', plain: '買了就放著，漲跌都不動它。', unit: '', why: '最簡單的做法，常用來當比較的標準。' },
    '回本漲幅': { zh: '回本需要的漲幅', en: 'gain needed to recover', plain: '跌掉之後，要漲多少才回到原點。跌 50% 要漲 100%，因為只剩一半在長。', unit: '跌幅 ÷（1 − 跌幅）', why: '它說明為什麼跌很深時買，之後賺的也很多。' },
    '年化報酬率': { zh: '年化報酬率', en: 'annualized return', plain: '把好幾年的成績，換成「平均每年長多少」。', unit: '% ／年', why: '放 2 年跟放 5 年，換成每年才能比。' },
    '成本基礎': { zh: '成本（投入的本金）', en: 'cost basis', plain: '你自己總共放進去多少錢。', unit: '元', why: '現在的價值比它高才算賺。' },
    '邊際稅率': { zh: '邊際稅率', en: 'marginal tax rate', plain: '你再多賺 1 元，這 1 元要繳幾 %。像爬樓梯，越高層的那一階越貴。', unit: '%', why: '賺到高級距時，只有超過的部分用高稅率。' },
    '有效稅率': { zh: '有效稅率', en: 'effective tax rate', plain: '全部的稅 ÷ 全部的收入，就是平均稅率。', unit: '%', why: '不用管每一階，一個數字就知道稅有多重。' },
    '資本利得稅': { zh: '資本利得稅', en: 'capital gains tax', plain: '賣掉東西賺到的錢，要繳的稅。100 買、120 賣，就對賺的 20 課稅。', unit: '%', why: '賣得越多次，就越常繳，會把複利打斷。' },
    '401(k)': { zh: '401(k) 退休帳戶', en: '401(k)', plain: '美國公司幫員工開的退休帳戶，有稅的優惠，但老了才能領。', unit: '', why: '鼓勵大家自己存退休金。台灣比較像的是勞退自提。' },
    'Roth': { zh: 'Roth 帳戶', en: 'Roth account', plain: '先繳稅，再放進去；以後領出來不用再繳。', unit: '', why: '讓你選「現在繳稅」還是「以後繳稅」。' },
    '雇主相對提撥': { zh: '雇主相對提撥', en: 'employer match', plain: '你存一些，公司也幫你存一些。等於送你的錢。', unit: '例如你存 1 元，公司加 0.5 元', why: '公司用來鼓勵員工存退休金。' },
    '朋友悖論': { zh: '朋友悖論', en: 'friendship paradox', plain: '平均來說，你朋友的朋友比你多。因為人緣好的人，會出現在很多人的名單裡。', unit: '', why: '它能解釋為什麼你總是看到比自己更有錢的人。' },
    '成長股': { zh: '成長股', en: 'growth stock', plain: '大家對它期待很高的股票，所以很貴。沒做到就會讓人失望。', unit: '', why: '書裡用它比喻年輕的我們。' },
    '價值股': { zh: '價值股', en: 'value stock', plain: '大家不看好、所以便宜的股票。表現好一點，就是驚喜。', unit: '', why: '書裡用它比喻年紀大以後的我們。' },
    '頭期款': { zh: '頭期款', en: 'down payment', plain: '買房時自己先付的錢，其他向銀行借。房價 1,000 萬、頭期款 20%，就是先拿 200 萬。', unit: '元', why: '要先存到這筆錢，才能買房。' },
    '交易成本': { zh: '交易成本', en: 'transaction cost', plain: '買賣一次就要付掉的費用，像房仲費、手續費。像搬家，每搬一次就花一次錢。', unit: '%', why: '買賣越多次，被吃掉的錢越多。' },
    '機會成本': { zh: '機會成本', en: 'opportunity cost', plain: '選了這個，就放棄另一個能賺到的錢。晚上打工，就少了睡覺的時間。', unit: '—', why: '看一個選擇好不好，要跟其他選擇比。' },
    '負債所得比': { zh: '負債所得比', en: 'debt-to-income ratio', plain: '每個月要還的債，除以每個月收入。收入 5 萬，還債 2 萬，就是 40%。', unit: '%', why: '銀行用它判斷你還不還得起。' },
    '國庫券': { zh: '國庫券', en: 'Treasury bond', plain: '把錢借給美國政府，它付你利息，到期還本金。', unit: '—', why: '世界上公認很安全的投資，常拿來跟別的比。' },
    'ETF': { zh: 'ETF', en: 'exchange-traded fund', plain: '一籃子的股票或債券，包成一檔，像買股票一樣買賣。像買綜合水果盤，不用一顆一顆挑。', unit: '—', why: '一次就能分散風險，又便宜方便。' },
    '4% 法則': { zh: '4% 法則', en: 'the 4% rule', plain: '退休第一年領存款的 4%，之後跟著物價增加，歷史上至少可以撐 30 年。', unit: '—', why: '給「退休要存多少錢」一個簡單答案：一年花費的 25 倍。' },
    '殖利率': { zh: '殖利率', en: 'yield', plain: '投資一年領到的利息或股息，除以投入的錢。放 1,000 領 100，就是 10%。', unit: '%', why: '不同投資的收入可以放在一起比。' },
    '跨越點': { zh: '跨越點', en: 'crossover point', plain: '投資每個月賺的錢，超過每個月花費的那一刻。', unit: '—', why: '到了這一點，不上班也活得下去。' },
    'FIRE': { zh: 'FIRE', en: 'financial independence, retire early', plain: '財務獨立、提早退休。拚命存錢投資，三、四十歲就不用上班。', unit: '—', why: '替這種生活方式取的名字。' },
    '折現率': { zh: '折現率', en: 'discount rate', plain: '把以後的錢倒推回現在時，用的那個利率。', unit: '%', why: '決定「以後的錢」要打幾折。' },
    '再平衡': { zh: '再平衡', en: 'rebalancing', plain: '把投資的比例調回原本的樣子。股票跌太多，就賣一點債券買股票。', unit: '—', why: '不用猜高低點，自然會買在比較便宜的時候。' },
    '槓桿': { zh: '槓桿', en: 'leverage', plain: '用借來的錢投資。漲的時候賺更多，跌的時候也賠更多。', unit: '倍', why: '小錢可以買大東西，但風險也一起放大。' },
    '相關性': { zh: '相關性', en: 'correlation', plain: '兩個東西會不會一起漲跌。1 是完全同步，0 是沒關係，−1 是相反。', unit: '−1～1', why: '要找不同步的資產，才能真的分散風險。' },
    '股息': { zh: '股息', en: 'dividend', plain: '公司把賺的錢分給股東。', unit: '元', why: '不用賣股票，也有收入。' },
    '天使投資': { zh: '天使投資', en: 'angel investing', plain: '很早就拿錢支持小公司。大部分會失敗，少數會賺非常多。', unit: '—', why: '新公司很難跟銀行借錢，需要這種人。' },
    '權利金': { zh: '權利金', en: 'royalty', plain: '別人用你有版權的東西，要付你的錢。像歌每播一次，就有一點收入。', unit: '元', why: '讓創作的人可以一直有收入。' },
    '林迪效應': { zh: '林迪效應', en: 'Lindy effect', plain: '已經存在越久的東西，以後也可能存在越久。莫札特流行了兩百多年，再流行兩百年也不奇怪。', unit: '—', why: '幫你分辨經典和一時的流行。' },
    '分散風險': { zh: '分散風險', en: 'bet hedging', plain: '不把全部押在一次。像沙漠植物留一些種子不發芽，就算今年乾旱，明年還有機會。', unit: '—', why: '未來很難猜，少賺一點現在，換「不會一次全輸」。' },
    '流動性': { zh: '流動性', en: 'liquidity', plain: '要用錢的時候，多快拿得到現金。活期存款馬上能領；房子要賣好幾個月。', unit: '—', why: '有錢不等於馬上有錢用，急用時差很多。' },
    '現值': { zh: '現值（折現）', en: 'present value', plain: '以後才拿得到的錢，換算成「現在值多少」。明年的 104 元，用 4% 算，只等於今天的 100 元。', unit: '元', why: '現在的錢可以先拿去投資，所以不同時間的錢要換成同一天才能比。' },
    '損益平衡點': { zh: '損益平衡點', en: 'break-even point', plain: '剛好不賺也不賠的那個點。付超過就虧，付比較少就賺。', unit: '元', why: '先知道界線在哪裡，才知道一個價錢可不可以接受。' },
    '發薪日貸款': { zh: '發薪日貸款', en: 'payday loan', plain: '美國的一種短期小額貸款：先借，領薪水那天還。利息非常高。', unit: '—', why: '書上把它列為壓力最大的債之一。' },
    '表型可塑性': { zh: '表型可塑性', en: 'phenotypic plasticity', plain: '同一隻生物，會因為環境改變自己的身體。像魚沒東西吃就縮小肚子，有大餐再放大。', unit: '—', why: '作者借這個詞說明：存錢也要看環境調整，不要死守一個數字。' },
    '固定支出與變動支出': { zh: '固定／變動支出', en: 'fixed / variable spending', plain: '固定＝每個月都一樣的錢，像房租、網路費。變動＝每個月不一樣的錢，像吃飯、買衣服。', unit: '元 / 月', why: '分開算比較輕鬆：固定的加總一次就好，只有變動的要估。' },
    '淨財富': { zh: '淨財富', en: 'net worth', plain: '你擁有的全部，減掉你欠別人的。存款 10 萬、學貸 30 萬，淨財富就是 −20 萬。', unit: '元', why: '只看存款不準，欠的錢也要算進去，才知道真正有多少。' },
    '儲蓄率': { zh: '儲蓄率', en: 'savings rate', plain: '賺進來的錢，有幾成留下來沒花掉。月薪 4 萬存 1 萬，儲蓄率就是 25%。', unit: '儲蓄 ÷ 收入（%）', why: '每個人薪水不同，只比「存幾萬」不公平，比「留下幾成」才看得出習慣。' },
    '指數型基金': { zh: '指數型基金', en: 'index fund', plain: '一籃子全買。不挑哪一家會贏，照名單把整個市場的公司都買一點點。', unit: '—', why: '挑個股很難，乾脆買下整個市場，賺全體公司的平均成績，費用也低。' },
    'S&P 500': { zh: '標普 500 指數', en: 'S&P 500', plain: '美國約 500 家大型上市公司的平均成績單。', unit: '點', why: '想知道「美國股市今天好不好」，需要一個總成績，不用一家一家看。' },
    '逢低買進': { zh: '逢低買進', en: 'buy the dip', plain: '先把錢存著，等價格跌了才買。像等週年慶才買衣服。', unit: '', why: '聽起來很聰明，但常常等太久，錯過上漲。' },
    '歷史新高': { zh: '歷史新高', en: 'all-time high', plain: '價格來到從以前到現在最高的一次。', unit: '', why: '比它低就叫「跌」，所以要先知道最高在哪裡。' },
    '報酬順序風險': { zh: '報酬順序風險', en: 'sequence of return risk', plain: '漲跌一樣多，只是先後不同，最後的錢就差很多。錢最多的時候遇到大跌最傷。', unit: '', why: '提醒快退休的人，要準備一些比較穩的錢。' },
    '累積再平衡': { zh: '累積再平衡', en: 'accumulation rebalance', plain: '比例跑掉時不賣東西，用新的錢去買比較少的那個。像湯太鹹就加水，不用倒掉。', unit: '', why: '不用賣，就不用為了調整去繳稅。' },
    '最大跌幅': { zh: '最大跌幅', en: 'maximum drawdown', plain: '一段時間裡，從最高跌到最低，總共跌了幾 %。100 跌到 30，就是 70%。', unit: '%', why: '用一個數字說出「最慘會多慘」。' },
    '集中部位': { zh: '集中部位', en: 'concentrated position', plain: '你的錢有很大一部分，都放在同一個投資。像雞蛋全放同一個籃子。', unit: '', why: '那一個出事，你就會很慘。' },
    '平均成本法': { zh: '平均成本法', en: 'dollar-cost averaging (DCA)', plain: '固定時間、固定金額一直買，像每個月繳電話費。貴的時候買到少一點，便宜的時候買到多一點。', unit: '—', why: '不用猜現在貴不貴，把「什麼時候買」這個難題拿掉。' },
    '生財資產': { zh: '生財資產', en: 'income-producing assets', plain: '買了之後，預期它未來會幫你賺錢的東西。像果樹會長果子；包包、手機不會。', unit: '—', why: '同樣是「花錢買東西」，要分清楚哪些會再生錢、哪些買了就沒了。' },
    '通膨': { zh: '通貨膨脹', en: 'inflation', plain: '東西越來越貴，同樣 100 元能買到的越來越少。', unit: '% / 年', why: '錢的數字沒變少，能換到的東西卻變少了，需要一個詞講這種「隱形縮水」。' },
    '牛市與熊市': { zh: '牛市／熊市', en: 'bull / bear market', plain: '牛市＝一路往上漲的時期；熊市＝大跌的時期，常用「從高點跌 20% 以上」來算。', unit: '—', why: '用一個字就能說明現在市場的大方向。' },
    '估值': { zh: '估值', en: 'valuation', plain: '現在的價格，跟公司真正賺的錢比起來算貴還是便宜。', unit: '例：本益比', why: '只看股價 100 元不知道貴不貴，要跟它賺多少錢一起看。' },
    '可投資資產': { zh: '可投資資產', en: 'investable assets', plain: '真的能拿去投資的錢：存款、股票、基金。自己住的房子、正在騎的車不算。', unit: '元', why: '決定「投資要花多少心思」時，看的是能動用的那一塊，不是全部家當。' },
    '資產配置': { zh: '資產配置', en: 'asset allocation', plain: '錢要怎麼分：幾成放股票、幾成放債券、幾成留現金。像便當的菜色比例。', unit: '%', why: '不同東西漲跌時間不同，分配比例決定你晚上睡不睡得著。' },
    '債券': { zh: '債券', en: 'bond', plain: '把錢借給政府或公司的借據，對方固定付你利息，到期還本金。', unit: '—', why: '不想當股東承擔大起大落，也可以當債主，領比較穩的利息。' },
    '期望儲蓄': { zh: '期望儲蓄', en: 'expected savings', plain: '接下來一年，你輕鬆做得到、不用硬撐的存錢金額。', unit: '元 / 年', why: '要跟「投資一年會賺多少」放在同一把尺上比，就得先估出這個數字。' },
    '期望投資成長': { zh: '期望投資成長', en: 'expected investment growth', plain: '手上的投資，接下來一年預期會長大多少錢。', unit: '可投資資產 × 預期報酬率', why: '跟期望儲蓄一比，就知道現在該拚存錢還是拚投資。' },
    '儲蓄－投資連續帶': { zh: '儲蓄－投資連續帶', en: 'Save–Invest continuum', plain: '一條從「全力存錢」到「全力顧投資」的線。每個人都站在線上某個位置，還會慢慢往右走。', unit: '—', why: '不是二選一，而是比重不同，所以用一條線而不是兩個格子。' },
    '邊際效用遞減': { zh: '邊際效用遞減', en: 'diminishing marginal utility', plain: '同樣的東西，越後面那一份帶來的開心越少。第一塊披薩最好吃，第五塊只覺得撐。', unit: '—', why: '解釋為什麼收入變 10 倍，吃和住不會也花到 10 倍。' },
    '人力資本': { zh: '人力資本', en: 'human capital', plain: '你的技能、知識和時間值多少錢。年輕人存款少，但這一項很大。', unit: '—', why: '提醒你「自己」也是資產，可以慢慢換成錢。' },
    '擴大規模': { zh: '擴大規模', en: 'scalability', plain: '同樣的力氣，能不能賣給更多人。家教一小時只能教一班，錄成影片可以賣一萬次。', unit: '—', why: '兩種都在賺錢，差別在收入有沒有天花板。' },
    '兩倍規則': { zh: '兩倍規則', en: 'The 2x Rule', plain: '想花一筆大錢，就同時拿一樣多的錢去投資。買 4,000 的鞋，也投資 4,000。', unit: '—', why: '讓你確認真的想要，買了也不會內疚。' },
    '滿足感': { zh: '滿足感', en: 'fulfillment', plain: '回頭看覺得「值得」的感覺。跑馬拉松當下很累，跑完卻很滿足。', unit: '—', why: '跟當下的快樂（happiness）分開，才知道錢花在哪裡最值得。' },
    '生活方式膨脹': { zh: '生活方式膨脹', en: 'lifestyle creep', plain: '薪水變多，花費也跟著變多，或是為了跟上朋友而多花。', unit: '—', why: '這種變化很慢，不取個名字很難發現。' },
    '實質報酬率': { zh: '實質報酬率', en: 'real return', plain: '投資賺的 % 扣掉物價上漲的 %，剩下真正變有錢的部分。', unit: '% / 年', why: '賺 6% 但物價漲 2%，購買力其實只多約 4%。' },
    '邊際儲蓄率': { zh: '邊際儲蓄率', en: 'marginal savings rate', plain: '「多賺的那一塊錢」裡存了幾成，不是全部薪水的幾成。', unit: '%', why: '加薪時要決定的，就是多出來的那一塊怎麼分。' },
    'SPIVA': { zh: 'SPIVA 報告', en: 'S&P Indices Versus Active', plain: '一份定期成績單：專業經理人選股的基金，跟大盤比誰贏。', unit: '輸給大盤的基金比例（%）', why: '大家都說自己很會選股，需要有人公平地對一次答案。' },
    'REITs': { zh: '不動產投資信託', en: 'REITs', plain: '很多人合資買大樓、商場當房東，再把租金分給大家。像買股票一樣買一小份。', unit: '—', why: '一般人買不起一整棟商場，拆成小份就買得起。' }
  });
})();
/* 常用版面：左右兩張卡、長條圖、整理列 */
(function () {
  'use strict';
  const V = window.__IV;
  V.two = (A, B, o) => {
    const { y = 115, h = 145 } = o || {};
    return [A, B].map((c, i) => V.card(40 + i * 295, y, 265, h, { k: c[0], e: c[1], es: 42, b: c[2], s: c[3], fs: 22, fs2: 18, acc: c[4] })).join('');
  };
  V.bars = (arr, o) => {
    const { x = 70, w = 500, base = 280, h = 140, max = Math.max(...arr.map(a => a[1])), fs = 20, lf = 18 } = o || {};
    const st = w / arr.length, bw = Math.min(90, st * .62);
    return V.axes(x, base, w, h + 30) + arr.map((a, i) => {
      const cx = x + st * (i + .5), bh = Math.max(2, a[1] / max * h);
      return V.bar(cx - bw / 2, base, bw, bh, a[2], a[4] ? 'iv-soft' : 'acc') + (a[3] ? (a[4] ? V.t : V.ta)(cx, base - bh - 9, a[3], fs, a[2]) : '') + V.ts(cx, base + 23, a[0], lf, a[2]);
    }).join('');
  };
  V.rows = (r, o) => V.stack(r, (o && o.y) || 110, (o && o.h) || 46, { x: 40, w: 560, fs: (o && o.fs) || 21 });
})();
