/* 《經濟學小史》的零件 → window.__EC（放在 logic-kit.js 之後）。畫圖零件全部沿用 __LG，這裡只加名詞和「分小段」按鈕 */
(function () {
  'use strict';
  const L = window.__LG; if (!L) return;
  const page = o => {
    /* 先接住 mount 回傳的 api，按鈕才能跳到那一幕 */
    const M = window.__LIVE.mount; let api;
    window.__LIVE.mount = function () { api = M.apply(this, arguments); return api; };
    try { L.I.page(o); } finally { window.__LIVE.mount = M; }
    const host = document.getElementById('ec-parts'); if (!host || !api) return;
    const P = o.parts.map(([name, t]) => { const n = o.scenes.findIndex(s => s.t === t); if (n < 0) throw new Error('找不到畫面：' + t); return [name, n]; });
    host.innerHTML = P.map(([name, n], i) => '<button class="btn" type="button" data-n="' + n + '"><i>' + (i + 1) + '</i>' + name + '（' + ((P[i + 1] ? P[i + 1][1] : o.scenes.length) - n) + ' 幕）</button>').join('');
    const mark = n => { let k = 0; P.forEach((p, i) => { if (n >= p[1]) k = i; }); [].forEach.call(host.children, (b, i) => b.classList.toggle('on', i === k)); };
    host.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { api.go(+b.dataset.n, 0); mark(+b.dataset.n); } });
    document.getElementById('story').addEventListener('story:view', e => mark(e.detail.i));
    mark(0);
  };
  window.__EC = Object.assign({}, L, { page });
  const TERMS = {
    '稀缺': { zh: '稀缺', en: 'scarcity', plain: '東西有限，想要的沒有底。連筆和書都算。', unit: '', why: '不夠分，所以一定要選。' },
    '機會成本': { zh: '機會成本', en: 'opportunity cost', plain: '選了這個，你放棄的那一個。選歷史，就沒有地理。', unit: '', why: '成本不只有錢，這一種很容易忘記。' },
    '經濟學': { zh: '經濟學', en: 'economics', plain: '研究大家怎麼用手上有限的東西，過更好的日子。', unit: '', why: '東西不夠，就要想怎麼用。' },
    '經濟': { zh: '經濟', en: 'the economy', plain: '用掉東西、做出東西、決定誰拿到什麼，全部加起來。', unit: '', why: '你買一件衣服，就在裡面了。' },
    '資源': { zh: '資源', en: 'resources', plain: '做東西要用到的：土地、煤、人、機器。', unit: '', why: '東西都是用它們做出來的。' },
    '消費': { zh: '消費', en: 'consume', plain: '花錢買東西來用。買東西的人叫消費者。', unit: '', why: '做出來的東西，要有人用。' },
    '服務': { zh: '服務', en: 'services', plain: '摸不到，可是你會付錢的事。像剪頭髮。', unit: '', why: '不是只有「東西」才能賣。' },
    '金融體系': { zh: '金融體系', en: 'financial system', plain: '銀行和股市，把錢送到要用的人手上。', unit: '', why: '錢去哪裡，東西就蓋在哪裡。' },
    '股份': { zh: '股份（股票）', en: 'share / stock', plain: '公司切成很多小塊，你買一塊，就是一點點的老闆。', unit: '', why: '公司要錢，就賣一小塊給大家。' },
    '實證經濟學': { zh: '實證經濟學', en: 'positive economics', plain: '只說「事情是這樣」，不說好不好。', unit: '', why: '先看清楚，再來評。' },
    '規範經濟學': { zh: '規範經濟學', en: 'normative economics', plain: '說「這樣好不好、應不應該」。', unit: '', why: '只描述不判斷，會太冷血。' },
    '資本主義': { zh: '資本主義', en: 'capitalism', plain: '大部分東西都用錢買賣，工廠是私人的。', unit: '', why: '現在多數國家是這樣。' },
    '市場': { zh: '市場', en: 'the market', plain: '大家買賣東西這件事，不一定是一個地方。', unit: '', why: '網路上買也算。' },
    '資本': { zh: '資本', en: 'capital', plain: '用來做東西的錢、機器、工廠。', unit: '', why: '有它的人叫資本家。' }
  };
  window.__EE.registerTerms(TERMS);
})();
