/* 孫子兵法故事的零件 → window.__SZ（放在 invest 的 kit.js、live-kit.js 之後）
   顏色固定：青＝我軍　紅＝敵軍　黃＝糧草、錢、要記的重點 */
(function () {
  'use strict';
  const I = window.__IV, L = window.__IL, W = window.__LIVE; if (!I || !L || !W) return;
  const { U, lin, id } = L.K, { g } = W, { mv, at } = L, sin = Math.sin;
  /* 一個小兵（腳在 0, 0）：頭、盔纓、身體、長矛；c＝c 我軍、r 敵軍 */
  const sol = (c, o) => { o = o || {}; const v = 'var(--v-' + c + ')'; return '<g style="stroke-linecap:round;stroke-linejoin:round">' +
    (o.spear === 0 ? '' : '<path class="li" style="stroke-width:2.2" d="M13 2V-50"/><path style="fill:' + v + '" d="M13 -62L17.5 -49H8.5Z"/>') +
    '<path style="fill:' + v + '" d="M-10 0V-17Q-10 -27 0 -27Q10 -27 10 -17V0Z"/><circle cx="0" cy="-36" r="9" style="fill:var(--s-card,#fff);stroke:' + v + ';stroke-width:2.4"/><path style="fill:' + v + '" d="M-9.5 -37Q-9 -47 0 -47Q9 -47 9.5 -37Z"/><path style="stroke:' + v + ';stroke-width:3" d="M0 -47V-52"/></g>'; };
  /* 將領：大一點、有披風和旗子 */
  const gen = c => { const v = 'var(--v-' + c + ')'; return '<path class="li" style="stroke-width:2.6" d="M22 2V-74"/><path style="fill:' + v + '" d="M22 -74L48 -66L22 -56Z"/><path style="fill:' + v + ';opacity:.45" d="M-17 0L-9 -33H9L17 0Z"/><path style="fill:' + v + '" d="M-10 0V-20Q-10 -33 0 -33Q10 -33 10 -20V0Z"/><circle cx="0" cy="-43" r="11" style="fill:var(--s-card,#fff);stroke:' + v + ';stroke-width:2.6"/><path style="fill:' + v + '" d="M-12 -44Q-11 -57 0 -57Q11 -57 12 -44Z"/><path style="stroke:' + v + ';stroke-width:3.4" d="M0 -57V-65"/><circle cx="-4" cy="-41" r="1.3" class="di"/><circle cx="4" cy="-41" r="1.3" class="di"/>'; };
  /* 一隊兵：Arm(key, 幾個, 一排幾個, x, y, 顏色, {dx, dy, s, mv:[[key, x 移多少, y 移多少, 秒]…], tired}) */
  const Arm = (k, n, cols, x, y, c, o) => { o = Object.assign({ dx: 32, dy: 46, s: .85 }, o); const m = id(); return {
    svg: g(k, '<g data-l="' + m + '">' + Array.from({ length: n }, (_, i) => '<g data-l="' + m + '_' + i + '">' + sol(c, o) + '</g>').join('') + '</g>'),
    live: (q, t) => { let X = 0, Y = 0, run = 0; (o.mv || []).forEach(r => { const u = U(r[0], r[3] || 1.6, r[4]); X += r[1] * u; Y += r[2] * u; if (u > .01 && u < .99) run = 1; }); q.tr(m, 'translate(' + X.toFixed(1) + ' ' + Y.toFixed(1) + ')');
      const e = lin(k, .9); for (let i = 0; i < n; i++) { const v = W.clamp(e * (n + 3) / 3 - i / 3, 0, 1); q.op(m + '_' + i, v); at(q, m + '_' + i, x + (i % cols) * o.dx, y + Math.floor(i / cols) * o.dy - (run ? 5 * Math.abs(sin(t * 9 + i)) : 1.2 * sin(t * 2.4 + i)), o.s, o.mess ? 16 * sin(i * 2.3) : o.tired ? 9 : 0); } } }; };
  /* 將領：Gen(key, x, y, 顏色, {lab, s, mv}) */
  const Gen = (k, x, y, c, o) => { o = Object.assign({ s: 1 }, o); const m = id(); return { svg: g(k, mv(m, gen(c)) + (o.lab ? W.tx(x, y + 26, o.lab, 't' + c, o.fs || 20) : '')), live: (q, t) => { let X = 0, Y = 0; (o.mv || []).forEach(r => { const u = U(r[0], r[3] || 1.6, r[4]); X += r[1] * u; Y += r[2] * u; }); at(q, m, x + X, y + Y + 2 * sin(t * 2.2), o.s * Math.max(.01, L.K.back(lin(k, .6)))); } }; };
  /* 城牆：Wall(key, x, y 底, 寬, 高, 顏色) */
  const Wall = (k, x, y, w, h, c) => { const v = 'var(--v-' + c + ')', n = Math.floor(w / 16); return g(k, '<path style="fill:' + v + ';opacity:.32;stroke:' + v + ';stroke-width:2" d="M' + x + ' ' + y + 'V' + (y - h) + Array.from({ length: n }, (_, i) => { const a = w / n; return i % 2 ? 'h' + a : 'v-9h' + a + 'v9'; }).join('') + 'V' + y + 'Z"/>'); };
  /* 古文一句：襯線大字 */
  const Old = (k, x, y, s, c, fs) => g(k, '<text x="' + x + '" y="' + y + '" text-anchor="middle" class="t' + (c || '') + '" style="font-family:\'Noto Serif TC\',serif;font-weight:700;font-size:' + (fs || 34) + 'px">' + s + '</text>');
  /* ---------- 第 2 篇起的成品零件（字會自動縮到放得下） ---------- */
  const K = L.K, { T, E, A } = K, fit = (t, w, m) => Math.min(m, Math.floor(w / String(t).length));
  /* 幕：steps 可寫 'key|字幕' */
  const V = (t, en, ps, st, o) => K.V(t, en, ps.flat(9).filter(Boolean), st.map(x => typeof x === 'string' ? [x.slice(x.indexOf('|') + 1), x.slice(0, x.indexOf('|'))] : x), o);
  /* 左上角的標籤：這一幕是後來的真實戰役 */
  const Bt = (name, when) => '<g><rect class="iv-accbox" x="12" y="12" width="124" height="52" rx="9"/>' + W.tx(74, 33, '📜 ' + name, 't', fit(name + '一二', 112, 17)) + W.tx(74, 54, when, 'tm', 14) + '</g>';
  /* 一排圖：[key, 表情, 大字, 小字, 顏色] */
  const Row = (a, o) => { o = Object.assign({ y: 158, x: 20, w: 600 }, o); const n = a.length, d = o.w / n, z = o.z || (n > 4 ? 60 : 76); return a.map((r, i) => { const x = o.x + d * (i + .5); return [r[1] && E(r[0], x, o.y, r[1], z), r[2] && T(r[0], x, o.y + z / 2 + 38 + Math.max(0, (o.fs || 31) - 31), r[2], r[4] || '', fit(r[2], d - 12, o.fs || 31)), r[3] && T(r[0], x, o.y + z / 2 + 70 + Math.max(0, (o.fs || 31) - 31), r[3], '', fit(r[3], d - 14, 21))]; }).flat().filter(Boolean); };
  /* 左右兩半：[key, 上面的字, 顏色, 下面的字, 顏色] */
  const Two = (l, r, o) => ['<path class="ln dl" d="M320 112V296"/>', [[160, l], [480, r]].map(([x, v]) => [v[1] && T(v[0], x, 130, v[1], v[2] || '', fit(v[1], 290, 25)), v[3] && T(v[0], x, (o && o.yb) || 290, v[3], v[4] || '', fit(v[3], 290, 23))])].flat(9).filter(Boolean);
  /* 左右對比的長條：[key, 字, 我 0～1, 敵 0～1] */
  const Vs = (rows, y0, dy, c) => { const n = id(); c = c || ['c', 'r']; return { svg: rows.map((r, i) => g(r[0], W.tx(320, y0 + i * dy + 24, r[1], 't', 22) + L.fp(n + 'l' + i, c[0]) + L.fp(n + 'r' + i, c[1]))).join(''), live: q => rows.forEach((r, i) => { const u = U(r[0], 1.2); q.d(n + 'l' + i, L.R(225 - 165 * r[2] * u, y0 + i * dy, 165 * r[2] * u, 32)); q.d(n + 'r' + i, L.R(415, y0 + i * dy, 165 * r[3] * u, 32)); }) }; };
  /* 一隊人沿路走：Way(key, [[x, y]…], 顏色, {sk 人先出現的 key, n, s, sec, d, e 改用表情符號, no 不畫線}) */
  const Way = (k, p, c, o) => { o = Object.assign({ n: 2, s: .75, sec: 2, dx: 24 }, o); const m = id(), D = [0]; for (let i = 1; i < p.length; i++) D.push(D[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const Z = D[D.length - 1], sg = p[1][0] >= p[0][0] ? -1 : 1;
    const f = d => { let i = 1; while (i < p.length - 1 && d > D[i]) i++; const v = W.clamp((d - D[i - 1]) / ((D[i] - D[i - 1]) || 1), 0, 1); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * v, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * v]; };
    return { svg: (o.no ? '' : g(k, W.P(m, 'l' + c, ' style="stroke-width:3.5;stroke-dasharray:8 7"'))) + g(o.sk === undefined ? k : o.sk, Array.from({ length: o.n }, (_, i) => mv(m + '_' + i, o.e ? I.emo(0, 0, o.e, o.size || 46) : sol(c))).join('')),
      live: (q, t) => { const u = U(k, o.sec, o.d), d = Z * u; if (!o.no) { let s = 'M' + p[0][0] + ' ' + p[0][1]; for (let i = 1; i < p.length; i++) { if (D[i] <= d) s += 'L' + p[i][0] + ' ' + p[i][1]; else { const z = f(d); s += 'L' + z[0].toFixed(1) + ' ' + z[1].toFixed(1); break; } } q.d(m, s); } const z = f(d); for (let i = 0; i < o.n; i++) at(q, m + '_' + i, z[0] + sg * i * o.dx, z[1] - (u > .01 && u < .99 ? 4 * Math.abs(sin(t * 9 + i)) : 0), o.e ? 1 : o.s); } }; };
  /* 地圖：山（一排尖頂）、河（直的或任意折線）、城 */
  const Hill = (k, x, y, w, h) => g(k, '<path style="fill:var(--s-ink3);opacity:.38" d="M' + x + ' ' + y + 'L' + (x + w * .28) + ' ' + (y - h * .8) + 'L' + (x + w * .42) + ' ' + (y - h * .45) + 'L' + (x + w * .62) + ' ' + (y - h) + 'L' + (x + w) + ' ' + y + 'Z"/>');
  const River = (k, d, w) => g(k, '<path style="fill:none;stroke:#4a8fd6;stroke-opacity:.45;stroke-linejoin:round;stroke-linecap:' + (w > 80 ? 'butt' : 'round') + ';stroke-width:' + (w || 26) + '" d="' + d + '"/>');
  const Town = (k, x, y, name, c, w) => { w = w || 64; return Wall(k, x - w / 2, y, w, w * .5, c) + W.tx(x, y + 23, name, 't' + c, 19, k); };
  const Tent = (k, x, y, c, s) => g(k, '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path style="fill:var(--v-' + c + ');fill-opacity:.55;stroke:var(--v-' + c + ');stroke-width:2;stroke-linejoin:round" d="M-24 0L0 -32L24 0Z"/><path style="fill:var(--s-card,#fff)" d="M-6 0L0 -16L6 0Z"/></g>');
  window.__SZ = Object.assign({}, K, { W, I, L, g, tx: W.tx, P: W.P, fp: L.fp, R: L.R, at, em: L.em, mv, clamp: W.clamp, sin }, { sol, gen, Arm, Gen, Wall, Old, V, Bt, Row, Two, Vs, Way, Hill, River, Town, Tent, fit });

  window.__EE.registerTerms({
    '五事': { zh: '五事', en: 'five factors', plain: '打仗前要先看的五件事：人心、天氣、地形、將領、制度。像出遠門前的檢查表。', unit: '道、天、地、將、法', why: '不靠感覺決定要不要打，一項一項看。' },
    '道（孫子）': { zh: '道', en: 'moral influence', plain: '上面的人和下面的人想的一樣。像一個球隊真的想一起贏。', unit: '五事的第 1 件', why: '人心不齊，再多人也打不好。' },
    '法（孫子）': { zh: '法', en: 'organization and discipline', plain: '軍隊怎麼編組、誰管什麼事、糧草和東西怎麼送。像社團的分工表。', unit: '五事的第 5 件', why: '人一多，沒有制度就會亂。' },
    '勢（孫子）': { zh: '勢', en: 'strategic advantage', plain: '看現場哪裡對我有利，就跟著調整。像騎車遇到塞車，馬上換一條路。', unit: '', why: '計畫是先想好的，現場會變，所以要多一個「勢」。' },
    '詭道': { zh: '詭道', en: 'the way of deception', plain: '讓敵人猜錯你。像籃球的假動作：眼睛看左邊，球往右邊傳。', unit: '', why: '對方猜錯，你就能少花力氣贏。' },
    '廟算': { zh: '廟算', en: 'calculations in the temple', plain: '出兵前，大家先在宗廟裡開會，算贏面有多大。像考試前先估自己會幾分。', unit: '', why: '古代的大事都在宗廟裡決定，所以叫「廟算」。' },
    '算籌': { zh: '算（算籌）', en: 'counting rods', plain: '古代用來算數的小棍子。贏一項就拿一根，最後數誰比較多。', unit: '根', why: '當時還沒有計算機，用棍子擺一擺就能比。' },
    '作戰（孫子）': { zh: '作戰', en: 'waging war', plain: '「作」是開始的意思。這篇在講：要開始打仗，得先準備什麼、花多少錢。', unit: '', why: '不是在教怎麼打，是在算成本。' },
    '千金': { zh: '千金', en: 'a thousand pieces of gold', plain: '古代形容很大一筆錢。像現在說「一天燒掉好幾億」。', unit: '', why: '讓你感覺到打仗有多貴。' },
    '糧道': { zh: '糧道', en: 'supply line', plain: '送糧食給軍隊的路。像手機的充電線，被剪斷就沒電。', unit: '', why: '很多仗不是打輸的，是糧道斷了餓輸的。' },
    '謀攻': { zh: '謀攻', en: 'attack by stratagem', plain: '用腦袋贏，不靠硬打。', unit: '', why: '硬打會死人，就算贏了也很傷。' },
    '伐謀': { zh: '伐謀', en: 'attack the plan', plain: '敵人剛想打你，就讓他打不成。像對手要出招，你先把路堵起來。', unit: '四種贏法的第 1 名', why: '最早解決，最不花力氣。' },
    '伐交': { zh: '伐交', en: 'attack the alliances', plain: '讓敵人沒有朋友幫忙。', unit: '四種贏法的第 2 名', why: '一個人打，總比他找一群人來打容易對付。' },
    '百戰不殆': { zh: '百戰不殆', en: 'never in peril', plain: '打一百次都不會有危險。「殆」是危險，不是輸。', unit: '', why: '常被寫成「百戰百勝」，那是錯的。' },
    '軍形': { zh: '形', en: 'disposition', plain: '平常存起來的實力：人、糧、訓練。像水庫裡的水。', unit: '', why: '「形」是存著的力量，下一篇的「勢」是放出去的力量。' },
    '先勝後戰': { zh: '先勝後戰', en: 'win first, then fight', plain: '先準備到有把握，再上場。像書都讀完了才去考試。', unit: '', why: '很多人是反過來：先衝了再說。' },
    '正、奇': { zh: '正、奇', en: 'direct and indirect', plain: '「正」是正面擋住，「奇」是沒想到的一招。「奇」也有人念ㄐㄧ。', unit: '', why: '兩種配在一起，變化就用不完。' },
    '勢如破竹': { zh: '勢如破竹', en: 'like splitting bamboo', plain: '劈竹子時，前幾節開了，後面自己會裂。形容一路很順。', unit: '成語', why: '出自晉朝杜預打吳國（西元 280 年）。' },
    '節（孫子）': { zh: '節', en: 'timing', plain: '出手的那一下，又短又準。像放開弓的瞬間。', unit: '', why: '力量再大，時間不對也打不中。' },
    '虛實': { zh: '虛實', en: 'weak and strong points', plain: '「實」是強的、有準備的地方，「虛」是弱的、沒準備的地方。', unit: '', why: '打仗就是找到對方的「虛」。' },
    '避實擊虛': { zh: '避實擊虛', en: 'avoid strength, strike weakness', plain: '像水一樣，繞過高的，往低的走。避開強的，打弱的。', unit: '', why: '一樣的力氣，用在弱的地方才有效。' },
    '圍魏救趙': { zh: '圍魏救趙', en: 'besiege Wei to rescue Zhao', plain: '不去救人，而是去打壞人的家，讓他自己跑回來。', unit: '成語，前 353 年', why: '不用硬碰硬，就把問題解決。' },
    '以迂為直': { zh: '以迂為直', en: 'the indirect route is the direct one', plain: '看起來繞遠路，其實比較快到。像塞車時走小路。「迂」念ㄩ，是彎彎繞繞。', unit: '', why: '直的路常常有人擋。' },
    '一鼓作氣': { zh: '一鼓作氣', en: 'in one go', plain: '第一次打鼓時最有精神。現在用來說：趁有勁的時候一次做完。', unit: '成語，前 684 年', why: '第二次、第三次就沒力了。' },
    '窮寇勿迫': { zh: '窮寇勿迫', en: 'do not press a desperate foe', plain: '敵人沒路走了，不要逼太緊，不然他會跟你拚命。', unit: '', why: '人沒有退路時最可怕。' },
    '九變': { zh: '九變', en: 'variation in tactics', plain: '「九」是很多的意思。就是看情況，一直換做法。', unit: '', why: '死背一招，遇到別的情況就沒用。' },
    '君命有所不受': { zh: '君命有所不受', en: 'some orders are not to be obeyed', plain: '人在現場看得最清楚，國君的命令有時候也不能照做。', unit: '', why: '古代傳話很慢，等命令到了，情況早就變了。' },
    '五危': { zh: '五危', en: 'five dangerous faults', plain: '將領的五種危險個性：只會拚命、怕死、愛生氣、愛面子、太捨不得人。', unit: '', why: '敵人會抓住你的個性來對付你。' },
    '半濟而擊': { zh: '半濟而擊', en: 'strike at half-crossing', plain: '「濟」是過河。等敵人過到一半再打，他前後分開，最弱。', unit: '', why: '還沒過河他會走掉，過完了他就排好隊了。' },
    '火牛陣': { zh: '火牛陣', en: 'the fire-ox charge', plain: '牛角綁刀、尾巴點火，讓一千多頭牛衝向敵人。', unit: '前 279 年', why: '田單用它救回齊國。' },
    '令文齊武': { zh: '令之以文，齊之以武', en: 'humanity, then discipline', plain: '先用真心教他，再用規矩管他。像好老師：先關心你，也會叫你交作業。', unit: '', why: '只有一個都不夠。' },
    '六種地形': { zh: '六種地形', en: 'six kinds of terrain', plain: '通（好走）、掛（去容易回來難）、支（先出去吃虧）、隘（窄路口）、險（高又難走）、遠（離很遠）。', unit: '', why: '不同的地，打法不同。' },
    '風聲鶴唳': { zh: '風聲鶴唳', en: 'panic at every sound', plain: '怕到聽到風聲、鶴叫，都以為是敵人來了。「唳」念ㄌㄧˋ，是鶴的叫聲。', unit: '成語，西元 383 年', why: '出自淝水之戰。' },
    '國之寶': { zh: '國之寶', en: 'treasure of the state', plain: '不為自己出名，也不怕被罵，只想保護大家的將領。', unit: '', why: '這種人最難找。' },
    '九地': { zh: '九地', en: 'nine situations', plain: '九種處境：散、輕、爭、交、衢、重、圮、圍、死。「衢」念ㄑㄩˊ，「圮」念ㄆㄧˇ。', unit: '', why: '人在不同處境，心情不同，做法也要不同。' },
    '破釜沉舟': { zh: '破釜沉舟', en: 'burn one’s boats', plain: '打破鍋子、弄沉船，不留退路，一定要做到。「釜」就是鍋子。', unit: '成語，前 207 年', why: '沒有退路，人就會拚命。' },
    '同舟共濟': { zh: '同舟共濟', en: 'in the same boat', plain: '坐同一條船，遇到風浪就互相幫忙。', unit: '成語', why: '原本在說吳國人和越國人，連仇人都會合作。' },
    '率然': { zh: '率然', en: 'the snake of Changshan', plain: '常山的一種蛇，打頭尾巴會來救，打尾巴頭會來救。「率」念ㄕㄨㄞˋ。', unit: '', why: '比喻隊伍會互相幫忙。' },
    '火攻': { zh: '火攻', en: 'attack by fire', plain: '用火幫忙打仗，多半是燒敵人的糧食和東西。', unit: '', why: '沒有補給，再多人也打不下去。' },
    '費留': { zh: '費留', en: 'wasted victory', plain: '打贏了卻沒顧好成果，等於白費。像考完不檢討，下次又錯一樣的。', unit: '', why: '贏了不是結束。' },
    '用間': { zh: '用間', en: 'the use of spies', plain: '用間諜去知道敵人的情況。「間」念ㄐㄧㄢˋ。', unit: '', why: '先知道，才能先準備。' },
    '反間': { zh: '反間', en: 'double agent', plain: '敵人派來的間諜，被我們收買，反過來幫我們。', unit: '五間裡最重要', why: '他最知道敵人裡面的事。' },
    '紙上談兵': { zh: '紙上談兵', en: 'armchair strategy', plain: '只會用講的，沒有真的做過。', unit: '成語', why: '常用來說長平之戰的趙括。' }
  });
})();
