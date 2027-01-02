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
  /* 彎箭頭（迴路用）：bend＝往左手邊凸多少 px */
  const Cu = (k, x1, y1, x2, y2, bend, c, w, d) => { const n = id(), L = Math.hypot(x2 - x1, y2 - y1) || 1, cx = (x1 + x2) / 2 + (y2 - y1) / L * bend * 2, cy = (y1 + y2) / 2 - (x2 - x1) / L * bend * 2; return { svg: g(k, W.P(n, 'l' + c, ' style="stroke-width:' + (w || 3.5) + '"') + W.P(n + 'h', 'd' + c)), live: q => { const u = Math.max(.02, U(k, .9, d)), ax = x1 + (cx - x1) * u, ay = y1 + (cy - y1) * u, bx = cx + (x2 - cx) * u, by = cy + (y2 - cy) * u, x = ax + (bx - ax) * u, y = ay + (by - ay) * u, a = Math.atan2(by - ay, bx - ax), P = (r, t) => (x + r * Math.cos(a + t)).toFixed(1) + ' ' + (y + r * Math.sin(a + t)).toFixed(1); q.d(n, 'M' + x1 + ' ' + y1 + 'Q' + ax.toFixed(1) + ' ' + ay.toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1)); q.d(n + 'h', 'M' + P(3, 0) + 'L' + P(-14, .5) + 'L' + P(-14, -.5) + 'Z'); } }; };
  /* 浴缸：lv＝[[key, 水位加減 0～1]…]，水位會升降；左上角是進水口、右下角是排水口 */
  const Tub = (k, x, y, w, h, lv, c) => { const n = id(); return { svg: g(k, W.P(n, 'f' + c, ' style="fill-opacity:.55"') + '<path class="li" style="fill:none;stroke-width:4;stroke-linejoin:round" d="M' + (x - 8) + ' ' + y + 'H' + x + 'V' + (y + h) + 'H' + (x + w) + 'V' + y + 'H' + (x + w + 8) + '"/>'), live: q => { let v = 0; lv.forEach(r => v += r[1] * U(r[0], r[2] || 1.6)); const H = Math.max(.5, v * (h - 6)); q.d(n, Z.R(x + 2, y + h - 2 - H, w - 4, H)); } }; };
  /* 從上面看的轟炸機（機頭朝上）；Hits＝彈孔 */
  const Bomb = (k, x, y, s, c) => g(k, '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path style="fill:var(--v-' + (c || 'c') + ');fill-opacity:.22;stroke:var(--v-' + (c || 'c') + ');stroke-width:2.5;stroke-linejoin:round" d="M0 -92Q13 -84 13 -58V-30L112 -12V10L13 14V56L44 68V82L0 78L-44 82V68L-13 56V14L-112 10V-12L-13 -30V-58Q-13 -84 0 -92Z"/>' + [-62, -34, 34, 62].map(a => '<rect x="' + (a - 5) + '" y="-34" width="10" height="24" rx="4" style="fill:var(--v-' + (c || 'c') + ');fill-opacity:.6"/>').join('') + '</g>');
  const Hits = (k, pts, c, r) => { const n = id(); return { svg: g(k, pts.map((_, i) => W.dot(n + i, 'd' + (c || 'r'), r || 5)).join('')), live: q => { const u = Z.lin(k, 1.4); pts.forEach((p, i) => { const v = Z.clamp(u * (pts.length + 2) - i, 0, 1); q.dot(n + i, v ? p[0] : -50, v ? p[1] : -50); }); } }; };
  /* 槓桿：左邊石頭、右邊出力。Lev(key, 支點 x, y, 桿長, 支點離左端幾成, 顏色, 石頭表情, 動的 key)；mk 出現時桿子從左低變右低 */
  const Lev = (k, x, y, w, r, c, ch, mk) => { const n = id(); return { svg: g(k, '<path style="fill:var(--v-y);fill-opacity:.6;stroke:var(--v-y);stroke-width:2;stroke-linejoin:round" d="M' + x + ' ' + y + 'l26 44h-52Z"/>' + mv(n, '<path style="stroke:var(--v-' + c + ');stroke-width:9;stroke-linecap:round" d="M' + (-w * r) + ' 0H' + w * (1 - r) + '"/>' + Z.I.emo(-w * r + 34, -36, ch || '🪨', 62))), live: q => at(q, n, x, y - 5, 1, -9 + 18 * (mk ? U(mk, 1.4) : 0)) }; };
  /* 左上角小標：這一幕是我補的，書裡沒有 */
  const Add = s => '<g><rect class="iv-accbox" x="12" y="12" width="124" height="34" rx="9"/>' + tx(74, 35, s || '✏️ 我補的', 't', 17) + '</g>';
  window.__LG = Object.assign({}, Z, { Circ, Pie, Orb, Ln, Add, Cu, Tub, Bomb, Hits, Lev });

  window.__EE.registerTerms({
    '知行合一': { zh: '知行合一', en: 'unity of knowing and acting', plain: '真的知道，就一定會去做。知道卻不做，就是還沒真的懂。', unit: '王陽明', why: '提醒大家：光聽道理不算學會。' },
    '優越感': { zh: '優越感', en: 'superiority', plain: '覺得自己比別人厲害一點的感覺。', unit: '', why: '書裡用它說明：看到別人出糗，我們會笑。' },
    '錯愕感': { zh: '錯愕感', en: 'surprise', plain: '結果跟你想的完全不一樣。像走樓梯少踩一階。', unit: '', why: '很多笑話都是前面騙你往左，最後往右。' },
    '釋放感': { zh: '釋放感', en: 'relief', plain: '先緊張，發現沒事，一下子放鬆。', unit: '', why: '緊張一放掉，人就會笑。' },
    '打比方': { zh: '打比方', en: 'analogy', plain: '用你熟的東西，講你不熟的。電壓像水塔的高度。', unit: '', why: '新的東西沒地方接，借舊的來接就懂了。' },
    '邊界感': { zh: '邊界感', en: 'sense of boundaries', plain: '知道什麼是我的、什麼是你的。用你的，先問你。', unit: '', why: '時間、秘密看不到，很容易踩到別人。' },
    '所有權': { zh: '所有權', en: 'ownership', plain: '這個東西歸誰、誰可以決定怎麼用。', unit: '', why: '知道是誰的，就知道要問誰。' },
    '巨嬰': { zh: '巨嬰', en: 'adult baby', plain: '年紀是大人，可是還像小寶寶，覺得大家都要順著他。', unit: '心理學家武志紅', why: '形容沒有邊界感的大人。' },
    '內啡肽': { zh: '內啡肽', en: 'endorphin', plain: '身體自己做的止痛藥。', unit: '也叫腦內啡', why: '很痛或很累時，讓你撐得下去。' },
    '血清素': { zh: '血清素', en: 'serotonin', plain: '大腦裡傳話的東西，跟心情、睡覺、吃東西都有關。', unit: '', why: '書裡說它管單純的開心，真的情況更複雜。' },
    '自然法則': { zh: '自然法則', en: 'law of nature', plain: '誰強誰活下來。像動物世界。', unit: '', why: '最原始的規則，碰到不講理的人還是會遇到。' },
    '族群法則': { zh: '族群法則', en: 'law of the group', plain: '自己人之間的規矩。家、公司、國家都有。', unit: '', why: '大家讓一點，換來互相保護。' },
    '普遍法則': { zh: '普遍法則', en: 'universal law', plain: '不管哪一國都同意的事，像不殺人、說話算話。', unit: '', why: '不同族群要合作，就靠它。' },
    '位能': { zh: '位能', en: 'potential energy', plain: '放在高處或拉緊時，先存起來的力氣。', unit: '書裡寫「勢能」；單位 J', why: '存好了，輕輕一推就很有力。' },
    '個性化': { zh: '個性化', en: 'personalization', plain: '專門為你一個人做的。', unit: '', why: '越少見，大家越願意多付錢。' },
    '性價比': { zh: '性價比', en: 'value for money', plain: '同樣的錢，換到多少好處。台灣常說 CP 值。', unit: '', why: '只比功能時，大家就看這個。' },
    '價格戰': { zh: '價格戰', en: 'price war', plain: '你降價我也降價，降到大家都沒賺。', unit: '', why: '提醒：只靠便宜很危險。' },
    '護城河': { zh: '護城河', en: 'moat', plain: '城堡外面那條河。比喻別人搶不走你生意的原因。', unit: '', why: '賺到的錢要留得住，就要有它。' },
    '趨勢紅利': { zh: '趨勢紅利', en: 'windfall from a trend', plain: '剛好沒人做，多賺到的運氣錢。', unit: '', why: '別人一來就沒了。' },
    'KPI': { zh: 'KPI', en: 'key performance indicator', plain: '工作的分數。像這個月要賣 100 個。', unit: '', why: '公司用數字看你做得好不好。' },
    '合夥人': { zh: '合夥人', en: 'partner', plain: '一起出錢或出力、一起賺也一起賠的人。', unit: '', why: '跟領固定薪水的員工不同。' },
    '稀缺': { zh: '稀缺', en: 'scarcity', plain: '想要的人多，有的人少。', unit: '', why: '越少見，分到的錢通常越多。' },
    '邊際效益遞減': { zh: '邊際效益遞減', en: 'diminishing returns', plain: '一直加人、加時間，多出來的好處越來越少。', unit: '', why: '說明光靠努力會碰到天花板。' },
    '信用中介': { zh: '信用中介', en: 'trusted intermediary', plain: '兩邊都相信的中間人。像銀行、購物網站。', unit: '', why: '不認識的人，也能放心做買賣。' },
    '公平': { zh: '公平', en: 'fairness', plain: '大家用同一把尺。', unit: '', why: '兩把尺，就會有人生氣。' },
    '公正': { zh: '公正', en: 'justice', plain: '選對的那一把尺。', unit: '', why: '尺選錯了，量得再準也沒用。' },
    '公開': { zh: '公開', en: 'transparency', plain: '怎麼量的，給大家看。', unit: '', why: '看得到，才不會亂猜。' },
    '效率': { zh: '效率', en: 'efficiency', plain: '全部加起來做出最多。', unit: '', why: '把東西給最會用的人。' },
    '再分配': { zh: '再分配', en: 'redistribution', plain: '賺多的人多出一點，拿去幫忙跌倒的人。像稅、健保。', unit: '', why: '先把餅做大，再顧到大家。' },
    '服從性測試': { zh: '服從性測試', en: 'obedience test', plain: '故意叫你做沒道理的事，看你聽不聽。', unit: '', why: '看懂了，就不會以為是自己的錯。' },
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
    '996': { zh: '996', en: '996 work schedule', plain: '早上 9 點到晚上 9 點，一週工作 6 天。', unit: '', why: '中國網路公司常見的加班說法。' },
    '事實': { zh: '事實', en: 'fact', plain: '不管誰來看都一樣的事。像溫度計寫 30 度。', unit: '', why: '可以查、可以量，所以有真有假。' },
    '觀點': { zh: '觀點', en: 'opinion', plain: '你對一件事的看法。同樣 30 度，有人說熱、有人說剛好。', unit: '', why: '看法會不同很正常，先別急著說對方錯。' },
    '立場': { zh: '立場', en: 'stand', plain: '因為自己坐在這個位置、有這個好處，才這樣說。像賣冰的人說「今天超熱」。', unit: '', why: '跟立場爭對錯沒有用，要談的是好處。' },
    '信仰': { zh: '信仰', en: 'belief', plain: '自己說得通、也願意相信的一整套想法。', unit: '書裡的定義', why: '沒辦法用一個事實證明它錯，只能選擇信或不信。' },
    '自洽': { zh: '自洽', en: 'self-consistent', plain: '裡面的說法不會互相打架。像一個故事，前面和後面對得起來。', unit: '', why: '說得通，不代表一定是真的。' },
    '注射式洗腦': { zh: '注射式洗腦', en: 'loaded question', plain: '把想法藏在「為什麼」後面，你急著找原因，就先相信了。', unit: '', why: '這是作者取的名字；英文常叫 loaded question，帶陷阱的問題。' },
    '論據': { zh: '論據', en: 'evidence', plain: '你拿出來的證據。「我昨天吃了大餐。」', unit: '', why: '辯論高手常常不打這裡。' },
    '論證': { zh: '論證', en: 'reasoning', plain: '從證據走到結論的那條路。「吃大餐，所以心情會好。」', unit: '', why: '路斷了，證據再真也沒用。' },
    '論點': { zh: '論點', en: 'claim', plain: '你最後想說的那句話。「所以我今天心情好。」', unit: '＝論據＋論證', why: '最後要別人相信的就是它。' },
    '倖存者偏差': { zh: '倖存者偏差', en: 'survivorship bias', plain: '只看到活下來、成功的，沒看到消失的。像只問考上的人怎麼讀書。', unit: '', why: '看不到的那一群，常常才是答案。' },
    '系統': { zh: '系統', en: 'system', plain: '一堆零件，加上它們怎麼連在一起。像手錶：齒輪要互相咬住才會走。', unit: '要素 × 連接關係', why: '只換零件常常沒用，要看怎麼連。' },
    '存量': { zh: '存量', en: 'stock', plain: '某個時間點「存了多少」。像浴缸裡的水、存款。', unit: '', why: '事情變好變壞，常常是存量慢慢滿了。' },
    '流量': { zh: '流量', en: 'flow', plain: '一段時間「進來或出去多少」。像水龍頭、每月薪水。', unit: '', why: '想改存量，只能從流量下手。' },
    '因果鏈': { zh: '因果鏈', en: 'causal link', plain: '誰影響誰，用箭頭畫出來。「＋」是跟著同方向，「−」是反方向。', unit: '', why: '畫出來才看得到問題在哪一段。' },
    '增強迴路': { zh: '增強迴路', en: 'reinforcing loop', plain: '繞一圈回來，又把自己推得更大。像越會越有興趣，越有興趣越會。', unit: '也叫滾雪球', why: '好的會越好，壞的也會越壞。' },
    '調節迴路': { zh: '調節迴路', en: 'balancing loop', plain: '繞一圈回來，把變化拉回去。像冷氣：太熱就吹，夠冷就停。', unit: '', why: '東西長到一半長不動，常常是它在踩煞車。' },
    '滯後效應': { zh: '滯後效應', en: 'delay', plain: '做了之後，要等一陣子才看到結果。像轉熱水，過一下才變燙。', unit: '', why: '沒考慮到等待，就會轉過頭。' },
    '流程': { zh: '流程', en: 'process', plain: '照順序把一件事做完的步驟。像食譜。', unit: '', why: '步驟少、人少，就更快。' },
    '制度': { zh: '制度', en: 'rules', plain: '大家說好一定要遵守的規定。像紅綠燈。', unit: '', why: '擋住大事故。' },
    '治理': { zh: '治理', en: 'governance', plain: '改掉大家之間的關係，讓好結果自己發生。', unit: '', why: '不用一直盯著人。' },
    '科氏力': { zh: '科氏力', en: 'Coriolis effect', plain: '因為地球在轉，走很遠的風和海流看起來會轉彎。', unit: '', why: '颱風看得到，洗手台太小看不到。' },
    '邏輯閉環': { zh: '邏輯閉環', en: 'closed loop of logic', plain: '從頭到尾都說得通，中間沒有斷掉。', unit: '', why: '作者提醒：說得通只是開始，還要能被打破再長大。' },
    '單利': { zh: '單利', en: 'simple interest', plain: '每年只用一開始的本金算利息。', unit: '', why: '跟複利比，才知道差在哪。' },
    '複利': { zh: '複利', en: 'compound interest', plain: '利息也會再生利息。像雪球越滾越大。', unit: '本金 ×（1＋收益率）的「年數」次方', why: '時間短時，跟單利差不多。' },
    '第一桶金': { zh: '第一桶金', en: 'first pot of gold', plain: '靠工作或做生意，先存到的第一筆比較大的錢。', unit: '', why: '本金太小，再高的收益也沒多少。' },
    '期望值': { zh: '期望值', en: 'expected value', plain: '同一件事做很多很多次，平均一次會拿到多少。', unit: '機率 × 結果，全部加起來', why: '一次的結果會騙人，平均比較準。' },
    '確定效應': { zh: '確定效應', en: 'certainty effect', plain: '人喜歡「一定拿得到」，就算另一個平均比較多。', unit: '', why: '知道自己有這個習慣，才不會每次都選少的。' },
    '網路效應': { zh: '網路效應', en: 'network effect', plain: '越多人用就越好用。像通訊軟體，朋友都在才有用。', unit: '', why: '所以常常最後只剩一兩家。' },
    '對沖': { zh: '對沖', en: 'hedging', plain: '用別的方法，把不好的機率拉低一點。', unit: '本書的用法', why: '運氣管不了，但可以多做幾件有幫助的事。' },
    '微分': { zh: '微分', en: 'differentiation', plain: '看「這一瞬間」變多快。像車子的時速表。', unit: '', why: '從大結果往回找，那一刻發生什麼事。' },
    '積分': { zh: '積分', en: 'integration', plain: '把每一小段加起來。像把每秒走的距離加成總路程。', unit: '', why: '結果都是慢慢加出來的。' },
    '公理體系': { zh: '公理體系', en: 'axiomatic system', plain: '先說好幾條規則，其他全部從這裡推出來。像樹根長出整棵樹。', unit: '', why: '換了根，就長出另一棵樹。' },
    '向量': { zh: '向量', en: 'vector', plain: '有大小、也有方向的量。像「往東推 30 牛頓」。', unit: '', why: '方向相反，力氣就互相抵掉。' },
    '零和博弈': { zh: '零和博弈', en: 'zero-sum game', plain: '我多拿一塊，你就少一塊。像分同一個披薩。', unit: '', why: '另一種是「一起把披薩變大」。' },
    '商業模式': { zh: '商業模式', en: 'business model', plain: '誰跟誰、用什麼換什麼，大家怎麼一起賺錢。', unit: '書：利益相關者的交易結構', why: '結構變了，東西再好也可能沒人買。' },
    '千位、百位、十位、個位': { zh: '千位、百位、十位、個位', en: 'four levels', plain: '時代、戰略、治理、管理。越前面的影響越大。', unit: '作者的比喻', why: '先看大的對不對，再努力小的。' },
    '槓桿': { zh: '槓桿', en: 'leverage', plain: '用一點點力，推動很重的東西。像用棍子撬石頭。', unit: '書裡四種：團隊、產品、資本、影響力', why: '一天只有 24 小時，想做更大，就要借力。' },
    '支點': { zh: '支點', en: 'fulcrum', plain: '棍子下面墊的那塊石頭。沒有它，棍子再長也撬不動。', unit: '', why: '顧問公司的支點，是留下來的知識和方法。' },
    '刻意練習': { zh: '刻意練習', en: 'deliberate practice', plain: '一直做「比現在難一點點」的事，做完馬上知道對不對，再改。', unit: '心理學家艾利克森', why: '只是重複做同一件事，不會變強。' },
    '知識庫': { zh: '知識庫', en: 'knowledge base', plain: '把大家做過的經驗存在一起，新人也查得到。', unit: '', why: '老手離開了，經驗還在。' },
    'MECE': { zh: 'MECE', en: 'mutually exclusive, collectively exhaustive', plain: '分東西時，不重複、也不漏掉。像把衣服分成夏天、冬天和春秋。', unit: '', why: '檢查有沒有想漏。' },
    '邊際交付時間': { zh: '邊際交付時間', en: 'marginal delivery time', plain: '每多賣一份，你要再多花多少時間。畫一幅畫 3 小時；歌錄好之後，多一個人聽是 0。', unit: '作者的說法', why: '決定你做的是服務還是產品。' },
    '常態分布': { zh: '常態分布', en: 'normal distribution', plain: '中間的人最多，很差和很好的都少。像全班的身高。', unit: '也叫鐘形曲線', why: '做服務的人，收入大概長這樣（作者的簡化）。' },
    '冪律分布': { zh: '冪律分布', en: 'power law', plain: '極少數拿走大部分，其他很多人只分到一點點。像歌手的播放次數。', unit: '', why: '做產品的市場，常常是這樣。' },
    '頭部市場': { zh: '頭部市場', en: 'winner-take-most market', plain: '前一兩名拿走大部分的客人。', unit: '', why: '進去之前要先知道，這裡第二名都很難活。' },
    '時間顆粒度': { zh: '時間顆粒度', en: 'time granularity', plain: '你安排時間的最小一格。有人一格是半天，有人是 15 分鐘。', unit: '', why: '知道別人的格子多大，才知道怎麼算「守時」。' },
    '分時': { zh: '分時', en: 'time sharing', plain: '電腦一次只做一件事，只是換得很快，看起來像同時。', unit: '', why: '人也一樣，一心多用其實是一直切換。' },
    '四象限': { zh: '四象限', en: 'quadrants', plain: '用一條橫線、一條直線，把東西分成四格。', unit: '', why: '兩件事不是相反的時候，用它來看比較清楚。' },
    '人脈': { zh: '人脈', en: 'network', plain: '你能幫到、對方也願意幫你的人。不是通訊錄裡的名字。', unit: '書裡的定義', why: '加了好友，不等於有交情。' },
    '信用': { zh: '信用', en: 'credibility', plain: '別人相信你說的話。像存款，用一次就少一點。', unit: '', why: '亂介紹人，就是把它花掉。' },
    '心理帳戶': { zh: '心理帳戶', en: 'mental accounting', plain: '同樣是錢，心裡會分成不同的袋子：吃飯的、玩的、送禮的。', unit: '', why: '換一個袋子，就比較捨得花。' },
    '自嘲': { zh: '自嘲', en: 'self-mockery', plain: '自己先拿自己開玩笑。', unit: '書裡叫「自汙」', why: '別人笑一笑，就不想再攻擊你。' },
    '優先、劣後': { zh: '優先、劣後', en: 'senior and junior', plain: '賠錢時，劣後的人先賠；賺很多時，劣後的人也拿比較多。', unit: '', why: '誰擔風險，誰拿多出來的錢。' },
    '股權': { zh: '股權', en: 'equity', plain: '公司的一小份是你的。公司賺錢你分，賠錢你也一起痛。', unit: '', why: '讓員工變成一起做事業的人。' },
    '無限責任': { zh: '無限責任', en: 'unlimited liability', plain: '賠的錢沒有上限，要用自己的財產還。', unit: '', why: '人生沒辦法關掉重開一家。' },
    '獎勵機制': { zh: '獎勵機制', en: 'reward system', plain: '做了對活下去有用的事，大腦就讓你覺得舒服。像吃到東西會開心。', unit: '', why: '讓你還想再做一次。' },
    '多巴胺': { zh: '多巴胺', en: 'dopamine', plain: '大腦裡傳話的東西，跟「想要」和「開心」有關。', unit: '', why: '聽到很喜歡的音樂時，也會增加。' }
  });
})();
