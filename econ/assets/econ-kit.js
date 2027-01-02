/* 《經濟學小史》的零件 → window.__EC（放在 logic-kit.js 之後）。畫圖零件全部沿用 __LG，這裡只加名詞、自動排版的小工具、一章分幾頁 */
(function () {
  'use strict';
  const L = window.__LG; if (!L) return;
  const { T, E, A, Two, List, Bars, Rows, M, Say, I } = L;
  /* 自動排版：字寬估計（中文 1、英數 0.56），放不下就縮小 */
  const wid = s => [...String(s).replace(/<[^>]*>/g, '')].reduce((n, c) => n + (c.charCodeAt(0) > 0x2000 ? 1 : .56), 0);
  const fit = (s, w, max) => Math.min(max, Math.floor(w / Math.max(1, wid(s))));
  /* N：置中一行字。N(key, y, 字, 色, 最大字級) */
  const N = (k, y, s, c, fs) => T(k, 320, y, s, c || '', fit(s, 590, fs || 34));
  /* Flow：emoji → emoji → emoji。[[key, emoji, 字, 色, 小字]…]；o.op 用符號代替箭頭（'＋'、'×'…），o.op=' ' 什麼都不畫 */
  const Flow = (a, o) => { o = Object.assign({ y: 175 }, o); const n = a.length, d = 596 / n, z = o.z || Math.min(84, d - 62), x = i => 22 + d * (i + .5); return a.map((r, i) => [
    E(r[0], x(i), o.y, r[1], z, '', ''), r[2] && T(r[0], x(i), o.y + z / 2 + 36, r[2], r[3] || '', fit(r[2], d - 12, 28)), r[4] && T(r[0], x(i), o.y + z / 2 + 66, r[4], '', fit(r[4], d - 10, 21)),
    i && (o.op ? T(r[0], x(i) - d / 2, o.y + 14, o.op, 'm', 40) : A(r[0], x(i - 1) + z / 2 + 10, o.y, x(i) - z / 2 - 10, o.y, r[3] || 'y', 5))]).flat().filter(Boolean); };
  /* Who：人物卡（左邊頭像＋名字＋年代，右邊幾行重點） */
  const Who = (k, e, name, when, ls) => [E(k, 130, 172, e, 104, '', ''), T(k, 130, 262, name, 'y', fit(name, 225, 30)), T(k, 130, 291, when, '', fit(when, 225, 20))].concat(ls.map((l, i) => T(l[0], 435, 210 - (ls.length - 1) * 28 + i * 56, l[1], l[2] || '', fit(l[1], 375, l[3] || 32))));
  /* Duo：左右對照。[key, 上標題, 色, emoji（或兩個的陣列）, 下方字] */
  const Duo = (l, r) => Two([l[0], l[1], l[2], l[4], l[2]], [r[0], r[1], r[2], r[4], r[2]]).concat([[160, l], [480, r]].map(([x, v]) => Array.isArray(v[3]) ? v[3].map((e, i) => E(v[0], x - 48 + i * 96, 205, e, 68, '', '')) : E(v[0], x, 205, v[3], 86, '', '')).flat());
  /* Lst：幾條一行字的清單。[key, emoji, 字, 色, 右邊小字] */
  const Lst = a => { const n = a.length, h = n > 3 ? 38 : n > 2 ? 46 : 56, gap = n > 3 ? 8 : n > 2 ? 10 : 18, mx = Math.max.apply(0, a.map(r => wid(r[2]) + (r[4] ? wid(r[4]) + 1 : 0))), fs = Math.min(n > 3 ? 25 : 29, Math.floor(480 / mx)), w = Math.min(584, Math.max(340, mx * fs + 112)); return [List(a, { x: 320 - w / 2, y: n > 3 ? 108 : n > 2 ? 114 : 130, w, h, gap, fs })]; };
  /* Brs／Rws：直條、橫條，自動排 */
  const Brs = (a, o) => { const n = a.length, gap = 560 / Math.max(3, n), w = Math.min(104, gap * .62); return [Bars(a, Object.assign({ x: 320 - gap * (n - 1) / 2 - w / 2, w, gap, base: 262, h: 110 }, o))]; };
  const Rws = (a, o) => { const fs = a.length > 3 ? 24 : 27, l = Math.max.apply(0, a.map(r => wid(r[1]))) * fs + 26, r = Math.max.apply(0, a.map(v => wid(v[4] || ''))) * fs + 26; return [Rows(a, Object.assign({ x: 24 + l, w: 592 - l - r, y: a.length > 3 ? 112 : 124, dy: a.length > 3 ? 44 : 56, h: a.length > 3 ? 30 : 38, fs }, o))]; };
  /* Chat：兩個人對話。[key, [行…], 心情] */
  const Chat = (l, r) => { const f = (v, x, px, acc) => [M(v[0], px, { y: 288, mood: v[2], acc }), Say(v[0], x, 168 - (v[1].length * 23 + 16), 285, v[1], px + 5, 198, acc)]; return f(l, 28, 110, 0).concat(f(r, 327, 530, 1)); };
  /* 一章一個檔：Z.ch(章號, [每頁…])，頁面用 <body data-sec="2-1"> 挑自己那一頁 */
  const ch = (n, secs) => { const id = document.body.dataset.sec, s = secs.find(x => x.id === id); if (!s) return;
    I.page({ id: 'econ-' + id, title: id + ' ' + s.t, scenes: s.scenes(), examples: s.ex.map(e => ({ t: e[0], sc: e[1], p: e[2], so: e[3] })), quiz: s.quiz.map(q => ({ q: q[0], o: q[1], e: q[2] })), verdicts: s.v || ['這一頁過關！', '看一下答錯的那幾幕，再做一次。'] }); };
  window.__EC = Object.assign({}, L, { N, Flow, Who, Duo, Lst, Brs, Rws, Chat, ch });
  const TERMS = {
    '農業革命': { zh: '農業革命', en: 'Agricultural Revolution', plain: '人類學會種田和養動物。大約一萬年前，同一塊地可以養更多人，才有村子和城市。', unit: '', why: '要說清楚經濟第一次大變化。' },
    '剩餘': { zh: '剩餘', en: 'surplus', plain: '自己用完還剩下的。像你家種了 10 顆番茄，吃掉 6 顆，剩 4 顆可以給別人。', unit: '', why: '有剩，才有人可以不種田，去做別的事。' },
    '稅': { zh: '稅', en: 'tax', plain: '大家交一部分錢或東西給政府，拿去做公共的事，像蓋路、養軍隊。', unit: '', why: '要有人出公共的錢。' },
    '城邦': { zh: '城邦', en: 'polis / city-state', plain: '一個城市自己就是一個國家，像雅典、斯巴達。politics（政治）就是從 polis 來的。', unit: '', why: '古希臘沒有大國家，只有一個一個城市。' },
    '哲學家皇帝': { zh: '哲學家皇帝', en: 'philosopher-king', plain: '柏拉圖想的國王：最有智慧的人來管大家，不是最有錢或最會打的。', unit: '', why: '他怕有錢人當王，國家會亂。' },
    '私有財產': { zh: '私有財產', en: 'private property', plain: '這個東西是「我的」，別人不能隨便拿。', unit: '', why: '是我的才會好好顧。可是也會有人很多、有人沒有。' },
    '以物易物': { zh: '以物易物', en: 'barter', plain: '不用錢，直接拿東西換東西。像你用一包餅乾換同學的飲料。', unit: '', why: '讓你看到沒有錢有多麻煩。' },
    '貨幣': { zh: '貨幣', en: 'money', plain: '就是錢：大家都同意收的東西。可以量價值，也可以留到明天用。', unit: '', why: '不用剛好遇到「你有我要的、我有你要的」。' },
    '使用價值與交換價值': { zh: '使用價值與交換價值', en: 'use value / exchange value', plain: '一個東西拿來用有多好用，和拿去換能換多少，是兩件事。橄欖可以吃，也可以賣。', unit: '', why: '亞里斯多德第一個把它們分開。' },
    '利潤': { zh: '利潤', en: 'profit', plain: '賣的錢減掉成本，剩下的。花 4 元做，賣 10 元，利潤 6 元。', unit: '', why: '做生意就是為了這個。' },
    '商業': { zh: '商業', en: 'commerce', plain: '買東西、賣東西來賺錢。', unit: '', why: '和「種給自己吃」分開來說。' },
    '利息': { zh: '利息', en: 'interest', plain: '借錢要多付的錢。像租腳踏車要付租金，借錢也要付「租金」。', unit: '', why: '借你，我就不能用；你也可能不還。' },
    '高利貸': { zh: '高利貸', en: 'usury', plain: '利息高到把人逼死的借錢。以前只要收利息都叫 usury，後來只說太高的。', unit: '', why: '要把合理的利息和害人的利息分開。' },
    '封建制度': { zh: '封建制度', en: 'feudalism', plain: '國王給土地，騎士幫忙打仗，農民種田交糧。靠說好的承諾，不靠薪水。', unit: '', why: '沒有錢養軍隊的時代，就用土地來換。' },
    '存在之鏈': { zh: '存在之鏈', en: 'chain of being', plain: '中世紀的人覺得世界像一條鏈子：神、教宗、國王、領主、農民，每個人都有固定位置。', unit: '', why: '用來解釋為什麼有人管人、有人被管。' },
    '公平價格': { zh: '公平價格', en: 'just price', plain: '這個地方大家平常賣的價，沒有騙人，也沒有人霸占市場。', unit: '', why: '中世紀的人想知道賣多少才對得起良心。' },
    '銀行': { zh: '銀行', en: 'bank', plain: '幫你保管錢，再把錢借給需要的人，從中收利息。', unit: '', why: '一開始是義大利幫人換錢的人。' },
    '保險': { zh: '保險', en: 'insurance', plain: '大家先各付一點錢，誰真的出事，就賠給誰。', unit: '', why: '一個人扛不起的壞運氣，大家一起扛。' },
    '重商主義': { zh: '重商主義', en: 'mercantilism', plain: '覺得國家要強，就要多存黃金、多賣東西給外國、少買外國貨。', unit: '', why: '國王和商人合作的時代，就這樣想。' },
    '出口與進口': { zh: '出口與進口', en: 'export / import', plain: '賣給外國叫出口，跟外國買叫進口。出去的、進來的。', unit: '', why: '要算國家和國家之間的買賣。' },
    '貿易順差': { zh: '貿易順差', en: 'trade surplus', plain: '賣給外國的，比跟外國買的多。反過來叫逆差。', unit: '', why: '重商主義的人最想要這個。' },
    '關稅': { zh: '關稅', en: 'tariff', plain: '外國貨進來要多繳的稅，會讓它變貴。', unit: '', why: '讓大家改買自己國家的，可是一般人要多付錢。' },
    '貴族': { zh: '貴族', en: 'aristocracy', plain: '一出生就有身分和土地的人，以前還不用繳稅。', unit: '', why: '要說清楚誰有特權。' },
    '重農學派': { zh: '重農學派', en: 'physiocracy', plain: '法國奎內那一群人，覺得財富都來自土地，國家要照大自然的規則走。', unit: '', why: '世界上第一個經濟學派。' },
    '淨產品': { zh: '淨產品', en: 'net product', plain: '種出來的，減掉農民自己要用的，剩下的那些。', unit: '', why: '奎內覺得整個國家靠它活。' },
    '行會': { zh: '行會', en: 'guild', plain: '同一行的人組成的團體，可以規定誰能做、怎麼做，不讓別人搶生意。', unit: '', why: '保護自己人，可是也會擋住新東西。' },
    '經濟模型': { zh: '經濟模型', en: 'economic model', plain: '把很亂的經濟，畫成簡單的圖或算式，只留最重要的。像電路圖。', unit: '', why: '太複雜就看不懂，要先簡化。' },
    '循環流動': { zh: '循環流動', en: 'circular flow', plain: '錢和東西在人和公司之間一直繞圈。你花的錢，是別人賺的錢。', unit: '', why: '一個地方卡住，全部都會受影響。' },
    '自由放任': { zh: '自由放任', en: 'laissez-faire', plain: '法文的「讓他們去做」：政府少管，讓大家自己買賣。', unit: '', why: '有人覺得管太多反而會壞。' },
    '看不見的手': { zh: '看不見的手', en: 'invisible hand', plain: '每個人只想顧好自己，結果卻像有一隻手在安排，讓大家都有東西用。', unit: '', why: '沒有人指揮，麵包店卻每天有麵包。' },
    '分工': { zh: '分工', en: 'division of labour', plain: '把一件工作拆成很多小步驟，一個人只做一步，會快很多。', unit: '', why: '一個人做別針，一天做不了幾根；分工就有幾萬根。' },
    '自利': { zh: '自利', en: 'self-interest', plain: '想到自己的好處。不一定是壞心，像老闆想賺錢，所以把麵包做好吃。', unit: '', why: '亞當・斯密用它解釋市場為什麼能動。' },
    '國民所得': { zh: '國民所得', en: 'national income', plain: '一個國家一年做出來的全部東西，加起來值多少。', unit: '', why: '要知道國家有多有錢，就看這個，不看黃金。' },
    '地租': { zh: '地租', en: 'rent', plain: '租土地要付給地主的錢。', unit: '', why: '土地不會變多，人多了，地租就漲。' },
    '穀物法': { zh: '穀物法', en: 'Corn Laws', plain: '英國以前不准便宜的外國糧食進來的法律。', unit: '', why: '地主賺到，買麵包的人和工廠老闆倒楣。' },
    '比較利益': { zh: '比較利益', en: 'comparative advantage', plain: '每個人（每個國家）去做自己「放棄最少」的那件事，再互相交換，大家都會有更多。', unit: '', why: '就算你什麼都比別人強，換工還是划算。' },
    '自由貿易': { zh: '自由貿易', en: 'free trade', plain: '國家之間買賣，不加關稅、不擋。', unit: '', why: '李嘉圖說這樣兩邊都會有更多東西。' },
    '工業革命': { zh: '工業革命', en: 'Industrial Revolution', plain: '開始用機器和工廠做東西的時代，從英國開始，大約 1760 年代以後。', unit: '', why: '做東西變得超快，生活整個改變。' },
    '資本家': { zh: '資本家', en: 'capitalist', plain: '擁有工廠、機器，請別人來做事，賺利潤的人。', unit: '', why: '和收地租的地主、領薪水的工人分開來說。' },
    '烏托邦': { zh: '烏托邦', en: 'utopia', plain: '想像中的完美世界。這個字是湯瑪斯・摩爾取的，意思是「不存在的地方」。', unit: '', why: '先想出最好的樣子，再問現在哪裡不對。' },
    '社會主義': { zh: '社會主義', en: 'socialism', plain: '工廠和土地不要只在少數人手裡，要大家一起擁有，一起分。', unit: '', why: '有人覺得工業時代太不公平。' },
    '人口': { zh: '人口', en: 'population', plain: '一個地方有多少人。', unit: '', why: '人多，吃的也要多，馬爾薩斯很擔心。' },
    '工資鐵律': { zh: '工資鐵律', en: 'iron law of wages', plain: '人一多，工人就多，薪水又掉回只夠活命。馬爾薩斯那時候的人這樣想。', unit: '', why: '後來被證明不對，因為東西做得越來越快。' },
    '濟貧法': { zh: '濟貧法', en: 'Poor Laws', plain: '英國以前給窮人一點錢和食物的規定。', unit: '', why: '馬爾薩斯反對它，吵了很久。' },
    '共產主義': { zh: '共產主義', en: 'communism', plain: '沒有私人的工廠和土地，全部都是大家的，由大家（或政府）一起管。', unit: '', why: '馬克思覺得這樣就不會有人欺負人。' },
    '階級鬥爭': { zh: '階級鬥爭', en: 'class struggle', plain: '有錢的一邊和做事的一邊，想要的東西相反，一直在吵。', unit: '', why: '馬克思用它來解釋整個歷史。' },
    '勞動價值論': { zh: '勞動價值論', en: 'labour theory of value', plain: '東西值多少，看做它花了多少工。做 30 分鐘的襯衫，就值 30 分鐘的工。', unit: '', why: '想找出價值從哪裡來。後來被邊際效用取代。' },
    '剩餘價值': { zh: '剩餘價值', en: 'surplus value', plain: '工人做出來的，減掉他拿到的薪水，剩下那些就是。', unit: '', why: '馬克思說，老闆的利潤就是從這裡來的。' },
    '剝削': { zh: '剝削', en: 'exploitation', plain: '讓別人做很多，只給他一點點，多的自己拿走。', unit: '', why: '馬克思用來說老闆和工人的關係。' },
    '生產工具': { zh: '生產工具', en: 'means of production', plain: '做東西要用到的工廠、機器、土地。', unit: '', why: '誰有這些，誰就有權力。' },
    '異化': { zh: '異化', en: 'alienation', plain: '做的東西跟自己沒關係，人變得像機器裡的小齒輪。', unit: '', why: '說明有錢了，為什麼還是不快樂。' },
    '需求': { zh: '需求', en: 'demand', plain: '在某個價錢，大家想買多少。通常越便宜，買越多。', unit: '', why: '要知道價錢怎麼來，先看想買的人。' },
    '供給': { zh: '供給', en: 'supply', plain: '在某個價錢，大家想賣多少。通常賣得越貴，做越多。', unit: '', why: '價錢的另一片剪刀。' },
    '均衡': { zh: '均衡', en: 'equilibrium', plain: '想買的剛好等於想賣的，價錢就停在那裡。', unit: '', why: '市場最後會跑到的地方。' },
    '邊際成本': { zh: '邊際成本', en: 'marginal cost', plain: '再多做一個，要多花多少錢。', unit: '', why: '公司用它決定要不要再做一個。' },
    '完全競爭': { zh: '完全競爭', en: 'perfect competition', plain: '很多人買、很多人賣，東西都一樣，誰都不能自己改價錢。', unit: '', why: '當作比較的標準，真的很少見。' },
    '理性經濟人': { zh: '理性經濟人', en: 'rational economic man', plain: '經濟書裡的假想人：每次都把好處和代價算得清清楚楚。', unit: '', why: '簡化成這樣，才好推理。' },
    '新古典經濟學': { zh: '新古典經濟學', en: 'neoclassical economics', plain: '馬歇爾那一套：從「會算的個人」開始，講供給、需求和價錢。', unit: '', why: '現在學校教的大部分從這裡來。' },
    '幼稚產業': { zh: '幼稚產業', en: 'infant industry', plain: '剛開始、還比不過外國的產業，像小嬰兒。', unit: '', why: '李斯特說要先保護，長大再放手。' },
    '保護主義': { zh: '保護主義', en: 'protectionism', plain: '用關稅或規定擋外國貨，幫自己國家的公司。', unit: '', why: '跟自由貿易相反。' },
    '帝國主義': { zh: '帝國主義', en: 'imperialism', plain: '強國去占別人的土地，管別人、拿資源。', unit: '', why: '說明 1914 年前後世界為什麼那樣。' },
    '殖民地': { zh: '殖民地', en: 'colony', plain: '被外國占領、由外國管的地方。', unit: '', why: '帝國主義搶到的就是這個。' },
    '獨占': { zh: '獨占', en: 'monopoly', plain: '整個市場只有一家在賣，價錢他說了算。也叫壟斷。', unit: '', why: '對公司很好，對買的人通常不好。' },
    '儲蓄': { zh: '儲蓄', en: 'saving', plain: '賺到的錢，沒花掉的部分。', unit: '', why: '銀行拿去借人，就能變成投資。' },
    '投資': { zh: '投資', en: 'investment', plain: '花錢買機器、蓋工廠，以後可以做更多。', unit: '', why: '經濟學說的投資，跟買股票不太一樣。' },
    '市場失靈': { zh: '市場失靈', en: 'market failure', plain: '市場沒有把東西用在最好的地方，不一定是大災難。', unit: '', why: '知道哪裡失靈，才知道政府要不要幫。' },
    '福利經濟學': { zh: '福利經濟學', en: 'welfare economics', plain: '看整個社會加起來好不好的經濟學。', unit: '', why: '不只看一個人賺多少。' },
    '外部性': { zh: '外部性', en: 'externality', plain: '你做的事影響到外面的人，可是沒有人算錢。像工廠廢水、隔壁的喇叭。', unit: '', why: '沒算到錢，就會做太多或太少。' },
    '公共財': { zh: '公共財', en: 'public good', plain: '我用了你也能用，又擋不住別人用的東西。像路燈。', unit: '', why: '大家都想搭便車，市場就做不出來。' },
    '搭便車': { zh: '搭便車', en: 'free-riding', plain: '不付錢，也享受到。像分組報告不做事的人。', unit: '', why: '說明公共財為什麼沒人要付錢。' },
    '補貼': { zh: '補貼', en: 'subsidy', plain: '政府給錢，鼓勵你多做某件事。', unit: '', why: '好的事情做太少時，推一把。' },
    '反托拉斯': { zh: '反托拉斯', en: 'antitrust', plain: '政府不准公司獨占，或把太大的公司拆開。', unit: '', why: '讓大家可以再比賽。' },
    '不完全競爭': { zh: '不完全競爭', en: 'imperfect competition', plain: '有比賽，可是沒有完全競爭那麼純。', unit: '', why: '真的市場大部分是這樣。' },
    '壟斷性競爭': { zh: '壟斷性競爭', en: 'monopolistic competition', plain: '很多家在賣，可是每家有一點不一樣，像肥皂、汽水。', unit: '', why: '有一點獨占，也有很多對手。' },
    '品牌': { zh: '品牌', en: 'brand', plain: '讓你一看就想到某種感覺的名字和樣子。', unit: '', why: '有品牌，就可以賣貴一點。' },
    '買方獨占': { zh: '買方獨占', en: 'monopsony', plain: '只有一個買的人。像小鎮只有一家在請人。', unit: '', why: '他可以把價錢（薪水）壓低。' },
    '最低工資': { zh: '最低工資', en: 'minimum wage', plain: '政府規定，薪水不能比這個低。', unit: '', why: '怕老闆把薪水壓太低。' },
    '工會': { zh: '工會', en: 'union', plain: '工人組成的團體，一起跟老闆談。', unit: '', why: '一個人談沒力量，一群人就有。' },
    '寡占': { zh: '寡占', en: 'oligopoly', plain: '只有幾家大公司的市場。', unit: '', why: '他們會互相猜，很難預測。' },
    '賽局理論': { zh: '賽局理論', en: 'game theory', plain: '研究「我怎麼做，要看你怎麼做」的學問，像下棋。', unit: '', why: '大公司、國家之間常常是這種情況。' },
    '中央計畫': { zh: '中央計畫', en: 'central planning', plain: '政府決定做什麼、做多少、賣多少錢，不看市場。', unit: '', why: '蘇聯用這個代替市場。' },
    '五年計畫': { zh: '五年計畫', en: 'Five-Year Plan', plain: '蘇聯每五年訂一次的生產目標。', unit: '', why: '政府要靠它讓國家快速變強。' },
    '誘因': { zh: '誘因', en: 'incentive', plain: '讓你想去做的理由，像獎金、分數、稱讚。', unit: '', why: '沒有誘因，事情就沒人做。' },
    '經濟計算': { zh: '經濟計算', en: 'economic calculation', plain: '算出東西該做多少、給誰、值多少錢。', unit: '', why: '米塞斯說，沒有真的價錢就算不出來。' },
    '鍍金時代': { zh: '鍍金時代', en: 'Gilded Age', plain: '美國十九世紀末，外表超有錢，裡面很多問題的時代。', unit: '', why: '馬克・吐溫取的，鍍金只有外面一層。' },
    '有閒階級': { zh: '有閒階級', en: 'leisure class', plain: '有錢到不用工作，還要讓別人看到的那群人。', unit: '', why: '韋伯倫用它來笑有錢人。' },
    '炫耀性消費': { zh: '炫耀性消費', en: 'conspicuous consumption', plain: '買來給別人看的，不是因為需要。', unit: '', why: '說明為什麼有人買超貴的東西。' },
    '韋伯倫財': { zh: '韋伯倫財', en: 'Veblen good', plain: '越貴越多人想要的東西，像名牌包。', unit: '', why: '跟一般的需求剛好相反。' },
    '掠奪本能': { zh: '掠奪本能', en: 'predation', plain: '想把別人的東西變成自己的那股衝動。', unit: '', why: '韋伯倫說，以前用長矛，現在用股票。' },
    '工藝本能': { zh: '工藝本能', en: 'instinct of workmanship', plain: '想把事情做好、做有用的東西的那股心情。', unit: '', why: '韋伯倫希望靠它讓社會變好。' },
    '強盜大亨': { zh: '強盜大亨', en: 'robber barons', plain: '十九世紀美國，很會賺錢也很敢耍手段的大老闆。', unit: '', why: '他們蓋了鐵路和工廠，也騙了很多人。' },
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
