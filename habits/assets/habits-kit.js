/* 《原子習慣》故事的零件 → window.__HB（放在 invest 的 kit.js、live-kit.js、sunzi-kit.js、logic-kit.js 之後）
   顏色固定：青＝好習慣、好的做法　紅＝壞習慣、不好的結果　黃＝提示、要記的重點 */
(function () {
  'use strict';
  const Z = window.__LG; if (!Z) return;
  const { W, g, mv, at, lin, id, tx, B, A, T, List, Cu, fit, clamp, I, U } = Z;
  /* 習慣四步驟的清單：Hab([四個 key], [四句話]) 前兩步黃（問題）、後兩步青（解決） */
  const Hab = (ks, s, o) => List([['👀', '提示', 'y'], ['💭', '渴望', 'y'], ['🏃', '回應', 'c'], ['🎁', '獎賞', 'c']].map((r, i) => [ks[i], r[0], r[1], r[2], s[i]]), Object.assign({ x: 60, y: 104, w: 520, h: 43, gap: 7, fs: 23 }, o));
  /* 習慣迴路：四個方塊繞一圈 */
  const Loop = (ks, n, mid, mk, col) => { n = n || ['① 提示', '② 渴望', '③ 回應', '④ 獎賞']; const p = [[320, 126], [520, 200], [320, 276], [120, 200]], c = col ? [col, col, col, col] : ['y', 'y', 'c', 'c']; return [p.map((v, i) => B(ks[i], v[0], v[1], 172, 44, n[i], c[i], fit(n[i], 160, 24))), Cu(ks[1], 414, 128, 515, 172, 14, c[1]), Cu(ks[2], 515, 228, 414, 276, 14, c[2]), Cu(ks[3], 226, 276, 125, 228, 14, c[3]), Cu(ks[4] || ks[3], 125, 172, 226, 128, 14, c[0], 3.5, .5), mid ? T(mk, 320, 208, mid, '', 27) : null]; };
  /* 一排方塊用箭頭連起來：Ch([[key, 字, 顏色]…], {y, x, w, h, fs}) */
  const Ch = (a, o) => { o = Object.assign({ y: 190, x: 28, w: 584, h: 58, fs: 25, gap: 34 }, o); const n = a.length, bw = (o.w - o.gap * (n - 1)) / n; return a.map((r, i) => { const x = o.x + i * (bw + o.gap); return [i ? A(r[0], x - o.gap + 4, o.y, x - 5, o.y, r[3] || 'y') : null, B(r[0], x + bw / 2, o.y, bw, o.h, r[1], r[2] || '', fit(r[1], bw - 12, o.fs))]; }); };
  /* 月曆打叉：Cal(key, x, y, 幾天, 一排幾天, 格子大小, {miss:[第幾格], mk 補上的 key, sec}) */
  const Cal = (k, x, y, n, cols, z, o) => { o = Object.assign({ miss: [], sec: 2.4 }, o); const m = id(); return {
    svg: g(o.sk === undefined ? k : o.sk, Array.from({ length: n }, (_, i) => '<rect class="card" x="' + (x + (i % cols) * (z + 5)) + '" y="' + (y + Math.floor(i / cols) * (z + 5)) + '" width="' + z + '" height="' + z + '" rx="6"/>').join('')) + g(k, Array.from({ length: n }, (_, i) => mv(m + i, tx(0, z * .25, o.miss.indexOf(i) >= 0 ? '–' : '✕', o.miss.indexOf(i) >= 0 ? 'tr' : 'tc', z * .72))).join('')),
    live: q => { const u = lin(k, o.sec); for (let i = 0; i < n; i++) { const v = clamp(u * (n + 2) - i, 0, 1); q.op(m + i, v); at(q, m + i, x + (i % cols) * (z + 5) + z / 2, y + Math.floor(i / cols) * (z + 5) + z / 2, 1.6 - .6 * v); } } }; };
  /* 大字一句 */
  const Big = (k, s, c, y, fs) => T(k, 320, y || 205, s, c, fit(s, 560, fs || 44));
  /* 一群人：跟 invest 的 Crowd 一樣用法，但變色的人會把原本那個藏起來（不會有兩顆頭） */
  const Crowd = (k, n, cols, x, y, dx, dy, sc, hot, hk, mood) => { const m = id(), P = (i, o) => I.man(x + (i % cols) * dx, y + Math.floor(i / cols) * dy, Object.assign({ mood }, o)); hot = hot || []; return {
    svg: g(k, Array.from({ length: n }, (_, i) => mv(m + i, P(i, { s: sc }))).join('')) + (hot.length ? g(hk, hot.map(i => mv(m + 'h' + i, P(i, { s: sc * 1.12, acc: 1 }))).join('')) : ''),
    live: (q, t) => { const u = lin(k, 1.6), h = hot.length ? U(hk, .3) : 0; for (let i = 0; i < n; i++) { q.op(m + i, hot.indexOf(i) >= 0 && h > .5 ? 0 : clamp((u * (n + 1) - i) * 2, 0, 1)); q.tr(m + i, 'translate(0 ' + (1.6 * Math.sin(t * 3 + i)).toFixed(1) + ')'); } hot.forEach(i => q.tr(m + 'h' + i, 'translate(0 ' + (-5 * Math.abs(Math.sin(t * 3 + i)) * (1 - h)).toFixed(1) + ')')); } }; };
  window.__HB = Object.assign({}, Z, { Hab, Loop, Ch, Cal, Big, Crowd });

  const R = {}, D = (zh, en, plain, why, unit) => { R[zh] = { zh, en, plain, unit: unit || '', why: why || '' }; };
  D('原子習慣', 'atomic habit', '很小、很好做，又是整個系統的一塊的習慣。像積木，一塊很小，疊起來很大。', '提醒你從小的開始，不要一次改太多。');
  D('複利', 'compound interest', '賺到的會再幫你賺。像雪球，越滾越大。', '習慣也是這樣：今天的進步，會讓明天更好進步。');
  D('失望谷', 'valley of disappointment', '很努力卻看不到結果的那一段。像冰塊在零下一度，看起來沒變。', '知道這是正常的，就不會太早放棄。');
  D('系統（原子習慣）', 'system', '你每天怎麼做。目標是想去哪裡，系統是每天怎麼走。', '目標大家都有，差別在系統。');
  D('身分', 'identity', '你覺得自己是怎樣的人。像「我是每天運動的人」。', '做法跟身分合在一起，才做得久。');
  D('回饋迴路', 'feedback loop', '結果會回頭影響原因，一直繞圈。像麥克風靠近喇叭，聲音越來越大。', '習慣做出身分，身分又帶出習慣。');
  D('提示', 'cue', '讓你開始做的訊號。像聞到麵包香、手機震一下。', '沒有提示，習慣就不會開始。');
  D('渴望', 'craving', '心裡「想要」的感覺。你要的不是零食，是開心一點。', '沒有渴望就沒有動力。');
  D('回應（習慣）', 'response', '真的去做的那個動作，也就是習慣本身。', '太難，這一步就不會發生。');
  D('獎賞', 'reward', '做完得到的好處。讓你滿足，也讓大腦記住。', '它決定你下次還要不要做。');
  D('習慣迴路', 'habit loop', '提示、渴望、回應、獎賞，繞一圈又回到提示。像跑操場。', '看懂這一圈，就知道要改哪裡。');
  D('四法則', 'Four Laws of Behavior Change', '看得到、吸引人、很簡單、有滿足感。四步驟各配一條。', '養習慣時照著檢查，戒習慣時全部反過來。');
  D('指差確認', 'pointing-and-calling', '用手指著、大聲說出來。像日本電車駕駛說「號誌，綠燈！」', '把自動的動作變成有在看，就少出錯。');
  D('習慣計分卡', 'Habits Scorecard', '把一天做的事寫成一排，旁邊打 ＋、－、＝。像幫自己拍一張照。', '先看見，才知道要改什麼。');
  D('執行意圖', 'implementation intention', '先寫好「幾點、在哪、做什麼」。像跟自己約時間。', '時間到就去做，不用再決定一次。');
  D('狄德羅效應', 'Diderot Effect', '買了一樣新東西，就想再買下一樣。像買了新手機又買殼、買耳機。', '提醒你：動作會一個接一個。');
  D('習慣堆疊', 'habit stacking', '把新習慣接在舊習慣後面：做完 A，就做 B。像火車多掛一節。', '舊習慣就是現成的提示。');
  D('選擇架構', 'choice architecture', '東西怎麼擺，會影響你選什麼。像超市把貴的放在眼睛高度。', '不用勸人，換位置就好。');
  D('情境', 'context', '你在的地方和周圍的一切。同一張沙發，有人看書，有人看電視。', '習慣會黏在情境上。');
  D('自制力', 'self-control', '忍住不做的力氣。像手機電池，一直用會沒電。', '短時間有用，長期要靠環境。');
  D('超常刺激', 'supernormal stimulus', '把東西放大、加強，反應就更強。像假嘴上畫三個大紅點。', '零食、短影片都是這樣讓你停不下來。');
  D('多巴胺', 'dopamine', '腦裡讓你「想要」的東西。看到提示就先衝高。', '沒有它，就算喜歡也不會動。');
  D('誘惑綑綁', 'temptation bundling', '把想做的事綁在該做的事上。像踩腳踏車才能看影片。', '該做的事也會變吸引人。');
  D('社會規範', 'social norms', '大家覺得「這樣很正常」的做法。像排隊、進屋脫鞋。', '團體覺得正常的事，你就很容易跟著做。');
  D('潛在動機', 'underlying motive', '渴望下面那個很老的需求。像想被接受、想省力。', '弄懂它，才能換一個更好的做法。');
  D('動機儀式', 'motivation ritual', '做喜歡的事之前，固定做的小動作。像戴上耳機。', '久了它就是開關，一做就進入狀態。');
  D('動作與行動', 'motion vs. action', '動作是準備（列計畫、查資料），行動是真的做。像看食譜和煮菜。', '只有行動會有結果。');
  D('自動化', 'automaticity', '做很多次後，不用想就會。像騎腳踏車。', '省下腦力去想別的。');
  D('習慣線', 'habit line', '做到「不太用想」的那條線。過了線就算養成。', '看的是做了幾次，不是幾天。');
  D('最省力法則', 'Law of Least Effort', '兩條路都能到，人會選比較不累的。像走捷徑。', '順著它，讓好習慣最省力。');
  D('摩擦力', 'friction', '做一件事要花的麻煩：找東西、走路、多點幾下。', '好習慣減少它，壞習慣增加它。');
  D('決定性時刻', 'decisive moment', '一天裡的小岔路。像回家先坐書桌還是先躺床。', '選對一個，後面都順。');
  D('兩分鐘規則', 'Two-Minute Rule', '剛開始的習慣，要兩分鐘內做得完。像「打開筆記」。', '小到沒辦法說不，先學會出現。');
  D('習慣塑形', 'habit shaping', '一階一階把小習慣養大。像爬樓梯。', '穩了再加，不會一下就放棄。');
  D('承諾機制', 'commitment device', '現在先做好選擇，鎖住以後的自己。像雨果把衣服鎖起來。', '不用每次都靠意志力。');
  D('延遲滿足', 'delayed gratification', '先忍一下，以後拿到更好的。像先寫完作業再玩。', '願意等的路，人比較少。');
  D('時間不一致', 'time inconsistency', '覺得「現在」比「以後」重要很多。像明天再減肥。', '知道自己會這樣，就要加一點馬上的獎賞。');
  D('強化', 'reinforcement', '做完給好處，讓它更常發生。像做對就給貼紙。', '第四法則就是用它。');
  D('習慣追蹤', 'habit tracking', '做了就打一個勾。像集點卡。', '看得到進度，就想繼續。');
  D('古德哈特定律', 'Goodhart’s Law', '數字一旦變成目標，就不準了。像只為分數背答案。', '提醒你：數字是幫手，不是目的。');
  D('習慣契約', 'habit contract', '寫下要做什麼、沒做到的代價，找人簽名。像小型合約。', '讓偷懶馬上有代價。');
  D('問責夥伴', 'accountability partner', '會問你「今天做了嗎」的人。', '我們不想讓他失望，就做得下去。');
  D('五大性格', 'Big Five', '把個性分成五條線：好奇、條理、外向、體貼、容易擔心。', '知道自己在哪，就能挑適合的習慣版本。');
  D('探索與利用', 'explore / exploit', '先到處試，再專心做最好的。像先逛夜市，再回去買最好吃的。', '時間多就多試，快截止就用最好的。');
  D('心流', 'flow', '完全投入、忘記時間的狀態。像打球打到天黑。', '難度剛好時最容易出現。');
  D('金髮女孩原則', 'Goldilocks Rule', '不太難、不太簡單，剛剛好時最想做。名字來自童話裡那碗粥。', '無聊就加難，想放棄就降一點。');
  D('變動獎賞', 'variable reward', '不知道這次有沒有獎。像扭蛋、拉霸。', '會讓人一直想再試，要小心。');
  D('刻意練習', 'deliberate practice', '專心練還不會的那一小塊，再看哪裡錯。不是一直重複會的。', '習慣加上它，才會真的變強。');
  D('回顧與反思', 'reflection and review', '隔一段時間回頭看自己做得怎樣。像站在鏡子前看一下。', '不然小錯會一直留著。');
  window.__EE.registerTerms(R);
})();
