/* 《底層邏輯》故事的零件 → window.__LG（放在 invest 的 kit.js、live-kit.js 和 sunzi-kit.js 之後）
   顏色固定：青＝不變的、好的做法　黃＝會變的、要記的重點　紅＝損失、不好的做法 */
(function () {
  'use strict';
  const Z = window.__SZ; if (!Z) return;
  const { W, g, mv, at, U, lin, id, tx } = Z;
  /* 圓圈從中心長大：Circ(key, x, y, 半徑, 顏色, 濃度) */
  const Circ = (k, x, y, r, c, op) => { const n = id(); return { svg: g(k, mv(n, '<circle r="' + r + '" style="fill:var(--v-' + c + ');fill-opacity:' + (op || .14) + ';stroke:var(--v-' + c + ');stroke-width:3"/>')), live: q => at(q, n, x, y, Math.max(.01, U(k, .9))) }; };
  /* 圓餅的一片：角度 a～b（度，0＝正上方，順時針） */
  const Pie = (k, x, y, r, a, b, c, op) => { const n = id(), p = d => [x + r * Math.sin(d * Math.PI / 180), y - r * Math.cos(d * Math.PI / 180)]; return { svg: g(k, W.P(n, 'f' + c, ' style="fill-opacity:' + (op || .4) + ';stroke:var(--v-' + c + ');stroke-width:2"')), live: q => { const e = a + (b - a) * Math.max(.02, U(k, .9)), s = p(a), t = p(e); q.d(n, 'M' + x + ' ' + y + 'L' + s.map(v => v.toFixed(1)).join(' ') + 'A' + r + ' ' + r + ' 0 ' + (e - a > 180 ? 1 : 0) + ' 1 ' + t.map(v => v.toFixed(1)).join(' ') + 'Z'); } }; };
  /* 一顆球沿橢圓跑 n 圈（飛輪），底下先畫淡淡的軌道 */
  const Orb = (k, x, y, rx, ry, turns, c, sec) => { const n = id(); return { svg: g(k, '<ellipse class="l' + c + ' thin" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"/>' + W.dot(n, 'd' + c, 10)), live: q => { const e = lin(k, sec || 3), a = 2 * Math.PI * turns * e * e; q.dot(n, x + rx * Math.sin(a), y - ry * Math.cos(a)); } }; };
  /* 橫線（底線、上限）由左往右畫 */
  const Ln = (k, x1, y, x2, c, w) => { const n = id(); return { svg: g(k, W.P(n, 'l' + c, ' style="stroke-width:' + (w || 4) + '"')), live: q => q.d(n, 'M' + x1 + ' ' + y + 'H' + (x1 + (x2 - x1) * U(k, 1)).toFixed(1)) }; };
  /* 左上角小標：這一幕是我補的，書裡沒有 */
  const Add = s => '<g><rect class="iv-accbox" x="12" y="12" width="124" height="34" rx="9"/>' + tx(74, 35, s || '✏️ 我補的', 't', 17) + '</g>';
  window.__LG = Object.assign({}, Z, { Circ, Pie, Orb, Ln, Add });

  window.__EE.registerTerms({
    '底層邏輯': { zh: '底層邏輯', en: 'underlying logic', plain: '外表一直變，裡面不變的那個道理。像換了幾百種遊戲，規則都是「先了解規則，再想策略」。', unit: '', why: '記做法會過時，抓住不變的，換了環境還能自己想出新做法。' },
    '環境變數': { zh: '環境變數', en: 'environment variable', plain: '會變的條件：時間、地點、對象。像同一道菜，客人不同就要調整鹹淡。', unit: '', why: '同一個道理，碰到不同環境，做法就不一樣。' },
    '方法論': { zh: '方法論', en: 'methodology', plain: '實際怎麼做的步驟。像食譜。', unit: '＝底層邏輯＋環境變數', why: '食譜只能做一道菜；懂原理才能換材料。' },
    '轉化率': { zh: '轉化率', en: 'conversion rate', plain: '走進來的人，有幾成真的買。100 人進來、20 人買，就是 20%。', unit: '%', why: '人多不一定賣得多，要看有幾個人付錢。' },
    '客單價': { zh: '客單價', en: 'average order value', plain: '平均一個客人一次花多少錢。', unit: '元', why: '客人一樣多，每人多花一點，收入就會變多。' },
    '回購率': { zh: '回購率', en: 'repurchase rate', plain: '買過的人，有幾成會再來買。', unit: '%', why: '找新客人很貴，老客人回來比較省。' },
    '課題分離': { zh: '課題分離', en: 'separation of tasks', plain: '分清楚哪件事是你的、哪件事是我的。同學要不要道歉是他的事，我要不要繼續生氣是我的事。', unit: '心理學家阿德勒', why: '別人的事你管不了，把力氣放在自己能改的地方。' },
    '社會總成本': { zh: '社會總成本', en: 'total social cost', plain: '把所有人要花的力氣和錢全部加起來。', unit: '', why: '經濟學家用它比較：叫誰來預防，大家加起來最省。' },
    '對錯觀': { zh: '對錯觀', en: 'view of right and wrong', plain: '你用哪一把尺來判斷「這是誰的錯」。', unit: '書裡分三種', why: '同一件事，換一把尺，答案就不同。' },
    '社會契約': { zh: '社會契約', en: 'social contract', plain: '大家默默說好的規矩：我讓一點，你也讓一點，全部人都過得比較好。像排隊。', unit: '', why: '沒人寫下來，但少了它，大家會互相傷害。' },
    '子集': { zh: '子集', en: 'subset', plain: '大圈圈裡面的小圈圈。「電機系學生」是「大學生」的子集。', unit: '', why: '書裡用它說明：法律是道德裡面的一小塊。' },
    '博弈': { zh: '博弈', en: 'game (theory)', plain: '你怎麼做要看對方怎麼做，對方也在看你。像下棋、猜拳、談價錢。', unit: '', why: '台灣也叫「賽局」。很多事不是自己努力就好，還要想對方。' },
    '一報還一報': { zh: '一報還一報', en: 'tit for tat', plain: '你上次對我好，我這次就對你好；你上次害我，我這次就不讓你。', unit: '賽局理論的策略', why: '既不主動害人，也不會一直被欺負。' },
    '共贏': { zh: '共贏', en: 'win-win', plain: '做完之後，兩邊都比原本好。', unit: '', why: '只有一邊賺的合作，下次就沒人跟你玩了。' },
    '長期主義': { zh: '長期主義', en: 'long-termism', plain: '看很久以後的結果，不被眼前的小錢帶走。', unit: '書裡說＝定力', why: '很多好結果要很久才看得到，中間很容易放棄。' },
    '飛輪': { zh: '飛輪', en: 'flywheel', plain: '很重的輪子，一開始很難推，一直推就越轉越快。', unit: '', why: '用來形容：每一步都會幫到下一步，繞一圈又更快。' },
    '公理': { zh: '公理', en: 'axiom', plain: '大家一開始就說好、不用再證明的規則。像下棋前先講好馬怎麼走。', unit: '', why: '有了共同的起點，後面對或錯才有辦法證明。' },
    '反例': { zh: '反例', en: 'counterexample', plain: '能推翻一句話的例子。「鳥都會飛」，企鵝就是反例。', unit: '', why: '知道反例，才知道這句話在什麼時候不能用。' },
    '前提': { zh: '前提', en: 'premise', plain: '這句話要成立，得先有的條件。「跑步會瘦」的前提是沒有多吃。', unit: '', why: '很多人只記住結論，忘了條件，就用錯地方。' },
    '看不見的手': { zh: '看不見的手', en: 'invisible hand', plain: '沒有人指揮，大家各自賺錢，東西卻剛好有人做、有人賣。', unit: '亞當・斯密', why: '用來形容市場自己會調整。' },
    '囚徒困境': { zh: '囚徒困境', en: 'prisoner’s dilemma', plain: '兩個人各自選對自己最好的，結果兩個人都變慘。', unit: '', why: '說明「每個人都為自己」不一定對大家好。' },
    '邊際效用': { zh: '邊際效用', en: 'marginal utility', plain: '再多一個，能多開心多少。餓的時候第一個包子最好吃，第三個就還好。', unit: '', why: '說明同樣的東西，價值會一直變。' },
    '交易成本': { zh: '交易成本', en: 'transaction cost', plain: '為了做成一筆買賣，多花的時間和錢：找人、談價錢、簽約、怕被騙。', unit: '', why: '寇斯提醒大家：現實裡這些都要花錢。' },
    '寇斯定理': { zh: '寇斯定理', en: 'Coase theorem', plain: '如果談條件不用花力氣，東西最後會到最會用它的人手上。', unit: '前提：交易成本是零或很低', why: '大家常忘記前面那個「如果」。' },
    '996': { zh: '996', en: '996 work schedule', plain: '早上 9 點到晚上 9 點，一週工作 6 天。', unit: '', why: '中國網路公司常見的加班說法。' }
  });
})();
