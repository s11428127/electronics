import re,html
R='/home/user/electronics/invest/'
HEAD='''<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>%s</title>
<meta name="description" content="%s">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@500;600;700&display=swap">
<link rel="stylesheet" href="../shared/app.css">
%s<link rel="stylesheet" href="assets/invest.css">
</head>
'''
THEME=re.search(r"<script>\n\(function \(\) \{\n  var btn.*?</script>",open(R+'../circuits/mistakes.html').read(),re.S).group(0)
SRC='<p class="iv-src">讀《持續買進》（尼克・馬朱利 著、李芳齡 譯）的個人讀書筆記。文字用自己的話重寫，圖是重畫的，要看完整內容請讀原書。</p>'
tm=lambda w,s=None:'<button class="tm" data-t="%s">%s</button>'%(w,s or w)
def top(n):return '''<div class="topbar">
  <div class="topbar-in">
    <nav class="crumbs" aria-label="所在位置"><a href="../index.html">主頁</a><span>›</span>%s</nav>
    <span class="spacer"></span>
    <button class="btn" id="theme-btn" type="button" aria-label="切換明暗主題">明 / 暗</button>
  </div>
</div>
'''%n
RL=[('錢少先專心存錢，錢多重投資', 1), ('能存多少，就存多少', 2), ('多賺錢，比一直省有用', 3), ('買貴的東西，就投資一樣多的錢', 4), ('以後加薪，至少存一半', 5), ('借錢好不好，看你怎麼用', 6), ('時機對了，才買房', 7), ('快要用的大錢，放現金', 8), ('退休不只是錢的事', 9), ('投資是讓錢接替你工作', 10), ('像老闆一樣想，買會賺錢的資產', 11), ('不要只買個股', 12), ('買要快，賣要慢', 13), ('早點投，常常投', 14), ('不只看手上的牌，也看你怎麼打', 15), ('會跌不用怕，那是門票', 16), ('大跌通常是機會', 17), ('先顧好需要的生活，再去冒險', 18), ('存滿退休帳戶前，想三次', 19), ('你不會覺得自己有錢，沒關係', 20), ('時間是最重要的資產', 21)]
def RLI():
  import os
  return '<ol class="iv-rules">'+''.join('<li>%s</li>'%('<a href="ch%d.html">%s</a>'%(c,t) if os.path.exists(R+'assets/ch%d-story.js'%c) else '%s <small>（照片還沒收到）</small>'%t) for t,c in RL)+'</ol>'
RULES=RLI()
P=[
 dict(f='preface',no='推薦序',t='推薦序：兩位台灣作家怎麼看',pg='p.5～11、19',en='Forewords',sub='一位叫你先好好工作，一位叫你別忘了通膨。兩個人最後說的是同一句話。',
  m=[('🌳','薪水就是大樹','52 萬 ÷ 5% ＝ 1,040 萬','年薪 52 萬，等於一個千萬的投資組合。'),('🪙','先把本金做大','＋5,000／月','加薪的效果，約等於多 130 萬本金。'),('🔮','別等最低點','2020 年','等第二次下跌的朋友，錯過整段上漲。'),('🎈','通膨會吃掉錢','CPI ＋3%','收入跟不上物價，購買力就變少。'),('🧺','買整個市場','75% 輸','五年下來，四位經理人三位輸給市場。'),('🏖️','時間留給生活','','花太多時間投資，就是另一份工作。')],
  do=['先問自己：我現在的本金，值得花多少時間研究？','有閒錢就投入，不用等大跌。'],tw='',tms=['儲蓄率','指數型基金','SPIVA','通膨','REITs']),
 dict(f='intro',no='前言',t='前言：三個字怎麼改變人生',pg='p.21～25',en='Introduction',sub='祖父領了 26 年退休金，過世時資產是 0。作者從這裡，找到 Just Keep Buying 這三個字。',
  m=[('🎰','祖父','26 年 → $0','每月有 2,200 美元，全部賭掉。'),('📈','只投一半','約 88 萬美元','書上說會是百萬富翁，這是我粗算的數字。'),('🎬','持續上傳','300 萬訂閱','一直做，比做得完美重要。'),('🔁','持續買進','','什麼時候買不重要，重要的是一直買。'),('🌳','生財資產','','買預期會替你賺錢的東西。'),('🏠','變成習慣','','像繳房租一樣，固定買。')],
  do=['設一個固定日子買，讓它變成習慣。','買東西前分清楚：會生錢，還是會用掉？'],tw='書裡的社會安全福利金，類似台灣的勞保老年年金。',tms=['生財資產','平均成本法','指數型基金','S&P 500','牛市與熊市','估值']),
 dict(f='ch1',no='第 1 章',t='你該從何處開始？',pg='p.27～31',en='Where Should You Start?',sub='窮人的重點放在存錢，富人的重點放在投資。先算出你現在站在哪裡。',
  m=[('🍻','一晚 ＝ 一年','$100','1,000 美元投資一年，只賺一晚的聚餐錢。'),('🐷','期望儲蓄','每月 × 12','接下來一年，你輕鬆存得下多少。'),('📈','期望投資成長','資產 × 報酬率','接下來一年，投資會長多少。'),('⚖️','比大小','','哪個大，就把時間放哪邊。'),('🔀','約第 15 年追平','1 萬','每年存 1 萬、賺 5% 的情況。'),('🏁','40 年後','近 70%','總財富大多是投資賺來的。')],
  do=['算出自己的兩個數字（下面可以直接填）。','資產還少，就把時間拿去學技能、賺錢、存錢。'],tw='',tms=['期望儲蓄','期望投資成長','儲蓄－投資連續帶','可投資資產','資產配置','債券'],
  calc=('找出你的位置','WHERE ARE YOU?','''<div class="bench"><div class="iv-calc">
        <label>每月輕鬆存得下（元）<input id="c-save" type="number" inputmode="numeric" min="0" value="3000"></label>
        <label>手上可投資的錢（元）<input id="c-have" type="number" inputmode="numeric" min="0" value="50000"></label>
        <label>預期一年報酬率（%）<input id="c-rate" type="number" inputmode="decimal" min="0" value="6"></label>
      </div>
      <div class="iv-band"><i id="c-pin">你</i></div><div class="iv-ends"><span>🐷 專心存錢</span><span>專心投資 📈</span></div>
      <div class="iv-out" id="c-out" aria-live="polite"></div></div>''')),
 dict(f='ch2',no='第 2 章',t='你應該存多少錢？',pg='p.34～41',en='How Much Should You Save?',sub='大概比你以為的少。能存多少就存多少，手頭緊就少存，不用硬撐。',
  m=[('🐟','學那條魚','2 倍','食物多就放大肚子，沒食物就縮小。'),('📏','固定 % 不合用','1% ～ 51%','收入不同，存得到的比例差很多。'),('🐷','最好的建議','','把你能存的錢，存下來。'),('😣','別硬撐','48%','擔心存不夠的壓力，可能比少存更傷。'),('🧮','一條公式','收入 − 支出','固定的加總，其他用估的。'),('👴','多數人沒花光','7 人只有 1 人','退休後動到本金的人很少。')],
  do=['列出每月的固定支出，加起來。','變動支出都用同一張卡，月底看帳單、全額繳清。'],tw='書裡的社會安全福利是美國制度。台灣是勞保、勞退，規則和財務狀況都不同，79% 這個數字不能直接套。',tms=['儲蓄率','表型可塑性','固定支出與變動支出','淨財富','通膨'],
  calc=('你能存多少？','YOUR SAVINGS','''<div class="bench"><div class="iv-calc">
        <label>每月收入（元）<input id="c-in" type="number" inputmode="numeric" min="0" value="12000"></label>
        <label>每月固定支出（元）<input id="c-fix" type="number" inputmode="numeric" min="0" value="4000"></label>
        <label>每週吃飯和其他花費（元）<input id="c-wk" type="number" inputmode="numeric" min="0" value="1500"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div></div>''')),
 dict(f='ch3',no='第 3 章',t='如何存更多錢？',pg='p.42～55',en='How to Save More',sub='省錢有極限，賺錢沒有。作者用美國家庭的花費資料，拆穿「光靠省錢就能致富」。',
  m=[('🏹','運動有極限','','哈札人整天打獵，熱量卻燒得跟久坐的人差不多。'),('🧾','最低 20%','1,020 ＜ 1,947','收入連基本花費都付不起，沒得省。'),('🍕','胃口定律','14 倍 vs 3.3 倍','收入差 14 倍，基本花費只差 3.3 倍。'),('🚫','最大的謊言','','光靠省錢，就能致富。'),('💪','五種增加收入','','賣時間、賣技能、教課、賣產品、職場往上爬。'),('🍔','像老闆一樣想','','多賺的錢，拿去買會生錢的東西。')],
  do=['檢查一次訂閱，取消忘記的那些。','想一個你能賣的技能，今年把它練好。','多賺的錢，固定拿一部分去投資。'],tw='書裡的收入和花費是美國資料，台灣的房租、交通比例不同，看「收入越高越好存」這個趨勢就好。',tms=['儲蓄率','邊際效用遞減','人力資本','擴大規模','生財資產']),
 dict(f='ch4',no='第 4 章',t='如何無罪惡感地花錢？',pg='p.56～62',en='How to Spend Money Guilt-Free',sub='太隨便不好，太焦慮也不好。兩個方法讓你花得安心：兩倍規則、問滿足感。',
  m=[('🚁','太隨便','','詹姆斯迷路，想刷爸爸的卡租直升機。'),('📍','太焦慮','$264','丹尼斯鑽叫車漏洞，最後收到天價帳單。'),('👞','兩倍規則','400 ＋ 400','花多少，就投資（或捐）多少。'),('🏅','滿足 ≠ 快樂','','像跑馬拉松：當下累，事後值得。'),('🧭','三個來源','自主・專精・目的','花的錢幫到其中一個，就值得。'),('🎤','適合自己','','花錢要配你的個性，不用照別人的。')],
  do=['下次想買貴的東西，先準備兩倍的錢。','買之前問：對我長期的滿足感有幫助嗎？'],tw='',tms=['兩倍規則','滿足感','生財資產','邊際儲蓄率']),
 dict(f='ch5',no='第 5 章',t='生活方式膨脹多少無傷大雅？',pg='p.63～70',en='How Much Lifestyle Creep Is Okay?',sub='加薪可以享受，但最多花一半。花過頭，反而會更晚退休。',
  m=[('🏰','范德比爾家族','2 億 → 0','120 位後代，沒有一個百萬富翁。'),('🎯','退休目標','花費 × 25','花得越多，要準備的也越多。'),('⏳','18 年 vs 59 年','50% vs 10%','同樣賺 10 萬，儲蓄率差很多。'),('😮','加薪卻晚退休','＋4 年','安妮照樣存 50%，目標卻變兩倍。'),('📊','加薪要存','36%～53%','儲蓄率 10%～25% 的人。'),('✂️','簡單版','一半一半','一半給現在，一半給未來。')],
  do=['加薪當月，就把一半設成自動轉帳。','花費變了，記得重算退休目標。'],tw='25 倍是作者用的估算。台灣另外有勞保、勞退，自己要準備的可能比較少，第 9 章會再講。',tms=['生活方式膨脹','實質報酬率','邊際儲蓄率','儲蓄率','通膨'],
  calc=('加薪了，要存多少？','YOUR RAISE','''<div class="bench"><div class="iv-calc">
        <label>我現在的儲蓄率<select id="c-s"></select></label>
        <label>每月加薪多少（元）<input id="c-r" type="number" inputmode="numeric" min="0" value="5000"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div></div>''')),
 dict(f='ch6',no='第 6 章',t='你該不該舉債？',pg='p.71～79',en='Should You Ever Go Into Debt?',sub='債不分好壞，是一種工具。重點是為什麼借，還有你有沒有選擇。',
  m=[('🌰','留一手','','種子不全部發芽，防的是乾旱。'),('💳','卡債之謎','1,500 vs 1,000','有存款卻不還卡債，是怕以後借不到錢。'),('🔨','兩個好理由','','降低風險，或賺得比借錢成本多。'),('🎓','學位值多少','÷ 2 − 少領的薪水','一輩子多賺的除以 2，再減掉沒領的薪水。'),('😣','看不見的成本','','房貸以外的債，會傷身體和心情。'),('🚑','意外會來','10 年 96%','先準備緊急的錢，才不用被逼著借。')],
  do=['先存一筆緊急用的錢，只放活期，不拿去投資。','信用卡每個月全額繳清。','要借錢前先問：是降低風險，還是賺得比成本多？都不是就不要借。'],tw='書裡的學費、學貸、薪水都是美國數字，台灣公立大學的學費低很多，要用自己的數字算。另外台灣房貸多半是機動利率，每月金額可能會變。',tms=['分散風險','流動性','現值','損益平衡點','發薪日貸款','人力資本'],
  calc=('這個學位值得讀嗎？','IS THE DEGREE WORTH IT?','''<div class="bench"><div class="iv-calc">
        <label>畢業後每年多賺（元）<input id="d-up" type="number" inputmode="numeric" min="0" value="100000"></label>
        <label>不讀書的話，一年賺（元）<input id="d-pay" type="number" inputmode="numeric" min="0" value="500000"></label>
        <label>要讀幾年<input id="d-yr" type="number" inputmode="decimal" min="0" value="2"></label>
        <label>學費總共（元）<input id="d-fee" type="number" inputmode="numeric" min="0" value="200000"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">預設是我隨便填的研究所例子，換成你自己的。算法照書：工作 40 年，不算稅。</p></div>''')),
 dict(f='ch7',no='第 7 章',t='你該租屋還是買房？',pg='p.80～88',en='Should You Rent or Should You Buy?',sub='重點不是要不要買，是什麼時候買。三個條件都有了，再買。',m=[('💸', '買賣很貴', '2%～11%', '每買一次，就被交易成本吃掉一口。'), ('🔧', '每年還要付', '1%～2%', '稅、保險、維修，還要花時間。'), ('📦', '租屋的成本', '', '以後房租多少、要不要搬家，都不知道。'), ('📈', '房子漲得慢', '每年 0.6%', '美國扣掉通膨的數字，股票贏很多。'), ('✅', '三個條件', '10 年＋穩定＋買得起', '少一個，可能還是租屋好。'), ('🧮', '買得起', '20% ／ 43%', '拿得出 20% 頭期款，負債所得比在 43% 以下。')],do=['先問自己：會不會在這裡住 10 年？', '算買房時，把維修、稅、保險、仲介費都加進去。', '先買小的再換大的，會多付一次交易成本。'],tw='書裡是美國的數字。台灣的房仲費，買賣雙方加起來最多是成交價的 6%，通常賣方付得比較多。房貸多半是機動利率，所以「每月付多少永遠固定」不一定成立。各地房價和租金差很多，要用自己的數字算。',tms=['頭期款', '交易成本', '機會成本', '負債所得比', '通膨', '實質報酬率'],
  calc=('你買得起嗎？','CAN YOU AFFORD IT?','''<div class="bench"><div class="iv-calc">
        <label>房價（元）<input id="h-price" type="number" inputmode="numeric" min="0" value="10000000"></label>
        <label>每月房貸（元）<input id="h-loan" type="number" inputmode="numeric" min="0" value="30000"></label>
        <label>每月其他要還的債（元）<input id="h-debt" type="number" inputmode="numeric" min="0" value="0"></label>
        <label>每月收入（元）<input id="h-inc" type="number" inputmode="numeric" min="0" value="80000"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">預設是隨便填的例子，換成你自己的。43% 是書上用的美國標準，台灣的銀行標準可能不同。</p></div>''')),
 dict(f='ch8',no='第 8 章',t='如何存錢以支付頭期款？',pg='p.89～98',en='How Do You Save for a Down Payment?',sub='錢放哪裡，看多久以後要用。3 年是一條好記的線。',m=[('💵', '短期放現金', '3 年以內', '通膨影響小，要用時錢一定在。'), ('🏛️', '久一點買債券', '3 年以上', '利息可以抵掉通膨。'), ('📊', '更久可以混合', '5 年以上', '股票加債券，看你能承受多少風險。'), ('📉', '快到終點才跌', '最痛', '錢越多，跌 3% 少掉的越多。'), ('⏳', '時間越長', '現金越危險', '存 5 年，現金平均要多存 7 個月。'), ('🎢', '股票平均最快', '37～72 個月以上', '但差很多，崩盤時可能還剛好失業。')],do=['先寫下：這筆錢什麼時候要用？', '3 年內要用的錢，不要拿去買股票。', '目標日期比較久，就多存一點，補通膨。'],tw='書裡是美國人買美國國庫券。你在台灣買美國債券或債券 ETF，還多了<b>匯率</b>的風險：美元跌，換回台幣就會變少。短期要用的台幣，放定存或活存比較單純。',tms=['國庫券', 'ETF', '債券', '通膨', '頭期款', '流動性'],
  calc=('要存幾個月？','HOW LONG WILL IT TAKE?','''<div class="bench"><div class="iv-calc">
        <label>目標（元）<input id="s-goal" type="number" inputmode="numeric" min="0" value="600000"></label>
        <label>每月存（元）<input id="s-mon" type="number" inputmode="numeric" min="0" value="10000"></label>
        <label>每年通膨（%）<input id="s-inf" type="number" inputmode="decimal" min="0" value="2"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">算的是全部放現金、沒有利息的情況。填 24,000、1,000、2%，這裡算 26 個月，書上寫約 25 個月：第 25 個月還差十幾元，這裡直接進位。</p></div>''')),
 dict(f='ch9',no='第 9 章',t='你何時可以退休？',pg='p.99～108',en='When Can You Retire?',sub='錢的答案很簡單：一年花費的 25 倍。難的是退休後要做什麼。',m=[('🔢', '4% 法則', '25 倍', '第一年領 4%，之後跟著物價增加。'), ('➖', '先扣退休金', '', '只算自己要補的部分，再乘 25。'), ('👵', '越老花越少', '每年約 −1%', '所以 4% 法則算很保守。'), ('✖️', '跨越點', '賺的 ＞ 花的', '靠投資收入過日子，不動本金。'), ('😶', '最大的煩惱', '不是錢', '是不知道自己每天要做什麼。'), ('❓', '先回答三題', '時間、人、目的', '有好答案，才適合退休。')],do=['算一下你一個月花多少，乘 12 再乘 25。', '想想不上班的日子，你想做什麼、跟誰一起。', '錢是工具，先想清楚要拿它換什麼。'],tw='4% 法則是用<b>美國</b>股票和債券的歷史算的，台灣不一定一樣。台灣的固定退休收入，主要是勞保年金和勞工退休金（雇主每月至少提撥 6%），算「自己要補多少」時可以先扣掉。',tms=['4% 法則', '殖利率', '跨越點', 'FIRE', '通膨', '生財資產'],
  calc=('退休要存多少？','YOUR RETIREMENT NUMBER','''<div class="bench"><div class="iv-calc">
        <label>退休後每月花（元）<input id="r-cost" type="number" inputmode="numeric" min="0" value="40000"></label>
        <label>每月固定領的退休金（元）<input id="r-pen" type="number" inputmode="numeric" min="0" value="15000"></label>
        <label>投資每年賺（%）<input id="r-ret" type="number" inputmode="decimal" min="0" value="3"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">全部用現在的錢來算。填 4,000、0、3，就是書上的 120 萬和 160 萬。</p></div>''')),
 dict(f='ch10',no='第 10 章',t='為何你應該投資？',pg='p.110～117',en='Why Should You Invest?',sub='三個理由：為未來的自己、打敗通膨、取代你的工作能力。',m=[('👵', '為未來的自己', '', '想像老了的你，會存得更多。'), ('🛒', '打敗通膨', '1 → 15', '95 年來，1 美元要變 15 才跟得上物價。'), ('📈', '股票跑贏', '1 → 10,937', '同一段時間，股票是通膨的 729 倍。'), ('🧠', '你也是資產', '約 120 萬', '以後會賺的錢，折回現在的價值。'), ('⏳', '一年比一年少', '', '能工作的時間只會變少。'), ('🌳', '換成會賺錢的', '存 15%', '你不工作了，錢還在工作。')],do=['想一個畫面：65 歲的你，在做什麼？', '緊急的錢放現金，其他的開始投資。', '領薪水時，先存一部分去買資產。'],tw='書裡是美國的數字。台灣勞工可以自己多提撥最多 6% 薪水到勞退帳戶，當年可以不算所得稅，也是一種為未來的自己存錢。',tms=['通膨', '人力資本', '現值', '折現率', '國庫券', '生財資產'],
  calc=('你現在值多少？','YOUR HUMAN CAPITAL','''<div class="bench"><div class="iv-calc">
        <label>一年賺（元）<input id="k-inc" type="number" inputmode="numeric" min="0" value="600000"></label>
        <label>還可以工作幾年<input id="k-yr" type="number" inputmode="numeric" min="0" value="40"></label>
        <label>每年存下多少（%）<input id="k-save" type="number" inputmode="decimal" min="0" value="15"></label>
        <label>投資每年賺（%）<input id="k-ret" type="number" inputmode="decimal" min="0" value="6"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">照書上的算法：折現率 3%，薪水每年都一樣。投資報酬是假設的，不是保證。</p></div>''')),
 dict(f='ch11',no='第 11 章',t='你應該投資什麼？',pg='p.118～140',en='What Should You Invest In?',sub='8 種會賺錢的資產，一種一種認識。沒有唯一的答案，找適合你的。',m=[('📈', '股票', '8%～10%', '長期最可靠，但會跌得很可怕。'), ('🏛️', '債券', '2%～4%', '賺得少，讓你睡得好。'), ('🏘️', '房地產', '12%～15%', '可以用槓桿，但當房東很累。'), ('🏢', 'REITs', '10%～12%', '不用當房東，崩盤時會一起跌。'), ('🌾', '農地', '7%～9%', '跟股市不太同步，不好賣。'), ('🏪', '小型企業', '20%～25%', '9 個只有 1 個賺錢。'), ('🎵', '權利金', '5%～20%', '看大家還聽不聽。'), ('🎁', '自己的產品', '差很多', '100% 是你的，但前面很辛苦。')],do=['先從最簡單的開始：股票型和債券型的指數基金。', '買之前先問：它怎麼賺錢？我要花多少時間？', '黃金、加密貨幣不會自己產生收入，比例不要太高。'],tw='股票、債券在台灣都買得到 ETF；台灣也有 REITs，在證交所買賣，規定每年要配息，但檔數很少。農地、小型企業、權利金的平台，書裡講的都是美國的，台灣不能直接照做。買外國資產還要注意匯率。這裡是讀書筆記，<b>不是投資建議</b>。',tms=['生財資產', 'ETF', '股息', '殖利率', '再平衡', '槓桿', 'REITs', '相關性', '天使投資', '權利金', '林迪效應'],
  calc=('槓桿：賺多少、賠多少？','WHAT LEVERAGE DOES','''<div class="bench"><div class="iv-calc">
        <label>房價（元）<input id="l-price" type="number" inputmode="numeric" min="0" value="10000000"></label>
        <label>頭期款（%）<input id="l-down" type="number" inputmode="decimal" min="0" value="20"></label>
        <label>房價變化（%，跌就填負的）<input id="l-chg" type="number" inputmode="text" value="20"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">沒有算利息、稅和費用，實際會賺得更少、賠得更多。</p></div>''')),
 dict(f='ch12',no='第 12 章',t='為什麼你不該買個股？',pg='p.141～148',en='Why You Shouldn’t Buy Individual Stocks',sub='達倫兩小時賠掉 12,000 美元。選股很難贏，而且你很難知道自己到底會不會。',m=[('🎢','達倫的兩小時','−12,000','得意、痛苦、後悔，全部來一遍。'),('🏃','專家也輸','75%','5 年下來，這麼多選股基金輸給大盤。'),('🎯','好股票很少','4%','股市多賺的錢，全來自這一小群。'),('🏚️','巨人會消失','78%','1950 年後上市的公司，這麼多已經不在。'),('🏀','很難知道會不會','好幾年','投籃馬上知道，選股要等很久。'),('🧺','買整籃','指數基金','不用挑，好股票一定在裡面。')],do=['想投資時，先看指數型基金或 ETF，不要先找個股。','真的想玩個股，只拿 5%～10%，而且是賠得起的錢。','每年算一次：我選的，有沒有贏過直接買指數？'],tw='台股也有「市值型 ETF」，一次買進很多家大公司，零股就能買。個股也能買零股，但風險一樣集中在那一家。這一頁是讀書筆記，不是叫你買哪一檔。',tms=['個股','大盤','散戶','SPIVA','指數型基金','ETF','限價單'],
  calc=('你選的，有贏過大盤嗎？','DID YOU BEAT THE MARKET?','''<div class="bench"><div class="iv-calc">
        <label>買了幾股<input id="g-n" type="number" inputmode="numeric" min="0" value="300"></label>
        <label>買進價<input id="g-buy" type="number" inputmode="decimal" min="0" value="111"></label>
        <label>賣出價<input id="g-sell" type="number" inputmode="decimal" min="0" value="70"></label>
        <label>同一段時間，指數漲跌（%）<input id="g-ix" type="number" inputmode="text" value="0"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">預設是達倫的例子，股數用 300 估計。沒有算手續費和稅。</p></div>''')),
 dict(f='ch13',no='第 13 章',t='你應該多早開始投資？',pg='p.149～166',en='How Soon Should You Invest?',sub='大多數市場，大多數時候往上走。所以能投的錢，越早投越好。',m=[('🐎','一個對的資訊','左心室','賽馬專家靠它找到冠軍。'),('📈','投資的重點','多半往上','多等一天，通常買得更貴。'),('⏱️','現在買 vs 分批投','76%','分批投比較差的時候佔這麼多。'),('🌊','分批什麼時候贏','大崩盤前','但大崩盤很少見。'),('🎢','風險呢','晃得比較大','因為錢全部都在股票裡。'),('🛟','會怕怎麼辦','先買穩一點','今天先買股 60／債 40，再慢慢調。')],do=['手上有閒錢要投資，就不要一直等「好時機」。','會怕，就換比較穩的組合，不要拖時間。','先留好緊急要用的錢，再談投資。'],tw='台股也一樣，長期是往上，但中間會大跌。要注意：存款裡最近要用的錢（學費、房租）不要拿來投。這裡說的是「確定不會用到」的錢。',tms=['現在買','平均投資','標準差','本益比','通膨','國庫券','再平衡'],
  calc=('一次投完 vs 分批投','BUY NOW OR AVERAGE-IN?','''<div class="bench"><div class="iv-calc">
        <label>全部的錢（元）<input id="w-amt" type="number" inputmode="numeric" min="0" value="12000"></label>
        <label>分幾個月投<input id="w-n" type="number" inputmode="numeric" min="1" max="60" value="12"></label>
        <label>市場一年漲跌（%，跌就填負的）<input id="w-r" type="number" inputmode="text" value="8"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">假設每個月漲跌都一樣，只是幫你感覺差別。填負的，就會看到分批投贏。</p></div>''')),
 dict(f='ch14',no='第 14 章',t='為何不該等到逢低才買進？',pg='p.167～178',en='Why You Shouldn’t Buy the Dip',sub='就算神知道每個最低點，也常常輸給每個月傻傻買的人。',m=[('😇','神知道最低點','還是輸 70%','等的時候，錢沒有長大。'),('🕳️','神要贏','跌得深又早','像 1932 年、2009 年。'),('⏳','1975 年開始','等了十年','剛錯過谷底，後來少 22%。'),('🗓️','只晚兩個月','97% 會輸','贏的機會從 30% 掉到 3%。'),('🔁','每個月買','98% 贏現金','連買十年美國股票的結果。'),('🍀','運氣','差三倍多','最好和最差的 40 年。')],do=['設定每個月自動買，領到錢就投。','想「等跌再買」的時候，回來玩一次底下的計算器。','不用花時間猜最低點，那些時間拿去做別的事。'],tw='台灣的券商大多有「定期定額」，可以設定每個月自動買股票或 ETF，金額不用很大。手續費每家不一樣，有的有最低收費，金額小時要先看清楚。',tms=['平均成本法','逢低買進','歷史新高','牛市與熊市','國庫券','報酬順序風險'],
  calc=('神會贏嗎？','CAN GOD WIN?','''<div class="bench"><div class="iv-calc">
        <label>幾年後發生大跌<input id="d-y" type="number" inputmode="decimal" min="1" max="50" value="9"></label>
        <label>那次跌了幾 %<input id="d-d" type="number" inputmode="decimal" min="0" max="95" value="50"></label>
        <label>大跌前，每年漲幾 %<input id="d-r" type="number" inputmode="decimal" min="0" max="30" value="7"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">每個月都存 100 元。假設大跌前每年漲一樣多，只是幫你感覺差別。把年數改大、跌幅改小，神就會輸。</p></div>''')),
 dict(f='ch15',no='第 15 章',t='為什麼投資靠運氣？',pg='p.179～188',en='Why Investing Depends on Luck',sub='遇到哪個年代，你不能選。但怎麼打這手牌，你可以決定。',m=[('📕','換個名字','賣量差百倍','書一樣，運氣不一樣。'),('🎲','放十年','差快 20%','最好 16.6%，最差 −3.1%。'),('🕰️','放三十年','5%～7.4%','放越久，運氣影響越小。'),('🔀','只放一次錢','順序沒差','都是乘，先後一樣。'),('⛈️','一直加錢','最怕最後大跌','16 萬和 6 萬的差別。'),('🃏','你能決定的','存、買、多常','年輕人還有時間。')],do=['用底下的計算器，看看你最重要的是哪十年。','年輕時遇到大跌，不用怕，繼續買就好。','提醒家裡快退休的人：穩的東西夠不夠？'],tw='台灣的勞工退休金，自己選投資的部分不多，大多由政府幫忙管。所以自己另外存的錢，才是你能決定怎麼放的。快退休時記得把股票慢慢減少一點。',tms=['報酬順序風險','實質報酬率','4% 法則','資產配置','債券','牛市與熊市'],
  calc=('順序差多少？','DOES THE ORDER MATTER?','''<div class="bench"><div class="iv-calc">
        <label>每年放多少（元）<input id="o-d" type="number" inputmode="numeric" min="0" value="5000"></label>
        <label>前十年，每年漲跌（%）<input id="o-a" type="number" step="any" value="-10"></label>
        <label>後十年，每年漲跌（%）<input id="o-b" type="number" step="any" value="10"></label>
        <label>你哪一年出生<input id="o-y" type="number" inputmode="numeric" min="1900" max="2030" value="2006"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">每年年底放一次錢，總共放 20 年。跌就填負的。</p></div>''')),
 dict(f='ch16',no='第 16 章',t='為何你不該害怕市場波動？',pg='p.189～197',en='Why You Shouldn’t Fear Volatility',sub='會跌，是賺錢的入場費。躲太多，反而賺更少。',m=[('✈️','完全不冒險','最危險','FedEx 沒錢加油，飛機也飛不了。'),('📉','每年都會跌','平均 13.7%','最慘的是 2008 年，跌 48%。'),('🙈','跌 5% 就躲','少 90%','71 年只敢買 7 年。'),('🥣','跌 15% 才躲','多 10 倍','剛剛好，但要先知道未來。'),('🧞','沒有精靈','做不到','沒有人知道哪年會大跌。'),('🧺','能做的事','分散','買很多種，長期一直買。')],do=['想一想：帳戶最慘少掉多少，你還睡得著？','會怕就少放一點股票，不要跌了才賣。','固定時間買，不要一直猜哪年會跌。'],tw='台股也會大跌，2008 年加權指數那一年跌了大約 46%。台股單一天的漲跌最多 10%，但大跌可以連續很多天。',tms=['年內最大跌幅','入場費','買進並持有','債券','分散風險','生財資產'],
  calc=('你能忍受跌多少？','HOW MUCH CAN YOU TAKE?','''<div class="bench"><div class="iv-calc">
        <label>股票總共有多少（元）<input id="p-amt" type="number" inputmode="numeric" min="0" value="100000"></label>
        <label>如果跌了幾 %<input id="p-d" type="number" inputmode="decimal" min="0" max="95" value="20"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">年數是照書上的圖目測，會差一兩年。</p></div>''')),
 dict(f='ch17',no='第 17 章',t='如何在危機時期買進？',pg='p.198～209',en='How to Buy During a Crisis',sub='股市大跌時，大家都很怕。但跌得越深，漲回來的比例越大。',m=[('💐','賣花的人','保持冷靜','世界再亂，生活還是會繼續。'),('📉','跌 50%','要漲 100%','跌越深，漲回來越多。'),('🕰️','1932 年的 100 元','變 440','最慘的時候投，賺最多。'),('🧮','換個問題','多久會回來？','就算 5 年，每年還有 8%。'),('🗾','也有例外','八分之一','日本 30 年還沒回來。'),('🔁','所以要一直買','不押一次','連日本，每天買也小賺。')],do=['先存好幾個月的生活費，大跌時才不用賣股票。','設定好固定買進，大跌時不要關掉。','現在就寫一句話給以後害怕的自己，放在手機裡。'],tw='台灣加權指數 1990 年到過 12,682 點，之後跌掉大約八成，到 2020 年才站穩超過。如果有算股利，會比較早回來。所以一樣：不要只押一次，也不要只買一個地方。',tms=['回本漲幅','年化報酬率','成本基礎','牛市與熊市','通膨','生財資產'],
  calc=('跌這麼多，值得買嗎？','IS IT WORTH BUYING NOW?','''<div class="bench"><div class="iv-calc">
        <label>市場跌了幾 %<input id="r-l" type="number" inputmode="decimal" min="0" max="95" value="33.3"></label>
        <label>你覺得幾年會回來<input id="r-y" type="number" inputmode="decimal" min="0.25" step="0.5" value="5"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">前提是市場真的會回來。單一家公司的股票可能永遠回不來，不能這樣算。</p></div>''')),
 dict(f='ch18',no='第 18 章',t='你應該在何時賣出？',pg='p.210～222',en='When Should You Sell?',sub='只有三種理由該賣。其他時候，就繼續抱著。',m=[('🐇','大原則','買快、賣慢','市場大多往上走。'),('⚖️','理由一','比例跑掉','60% 放三十年變 90%。'),('🛡️','為什麼要調','為了安全','通常會少賺一點。'),('💵','更好的辦法','用買的調','新錢買比較少的那個。'),('🥚','理由二','壓太多在一檔','賣一部分，不要賣光。'),('🏡','理由三','你要用錢','投資就是為了生活。')],do=['寫下你的比例，例如股票幾成、債券幾成。','每年選一天檢查一次，先用新的錢來調。','寫好「發生什麼事我才會賣」，放在手機裡。'],tw='台灣目前賣股票賺的錢不課所得稅，但賣出時要付證券交易稅（股票 0.3%，股票型 ETF 0.1%），買賣都有手續費。所以常常賣，還是會一直扣錢。規定會改，要賣時再查。',tms=['再平衡','累積再平衡','最大跌幅','集中部位','資產配置','資本利得稅','邊際效用遞減'],
  calc=('比例跑掉，怎麼調？','HOW TO REBALANCE?','''<div class="bench"><div class="iv-calc">
        <label>現在總共有多少（元）<input id="b-t" type="number" inputmode="numeric" min="0" value="1000"></label>
        <label>現在股票佔幾 %<input id="b-s" type="number" inputmode="decimal" min="0" max="100" value="70"></label>
        <label>你想要股票佔幾 %<input id="b-g" type="number" inputmode="decimal" min="1" max="99" value="60"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">假設只有股票和債券兩種，沒有算手續費和稅。</p></div>''')),
 dict(f='ch19',no='第 19 章',t='你的投資資產應該放在何處？',pg='p.223～240',en='Where Should You Invest?',sub='同樣的投資，放在不同帳戶，繳的稅不一樣。',m=[('⚖️','先繳 vs 以後繳','稅率一樣就平手','都是乘，順序不影響。'),('🧭','怎麼選','哪時稅率低','就在那時候繳。'),('🎁','公司送的錢','一定拿滿','這是免費的。'),('🔒','存到最滿？','先想三次','錢會鎖很久，管理費也可能貴。'),('🌱','買了放著','少繳稅','每年賣，30 年少很多。'),('📄','每個帳戶','放一樣','不是最省稅，但最好管。')],do=['開始工作後，先問公司有沒有「你存我送」的福利。','買基金前，看一下每年的管理費是多少。','近幾年要用的錢，不要放進拿不出來的帳戶。'],tw='台灣的勞工退休金，公司每月至少存薪水的 6%，你可以自己再多放最多 6%，這部分不算進今年的所得，以後領才算，原則上 60 歲才能領。台灣目前賣股票賺的錢不課所得稅，只有賣出時的交易稅；股利可能要繳稅。規定會改，要用時再查。',tms=['401(k)','Roth','雇主相對提撥','有效稅率','邊際稅率','資本利得稅','再平衡'],
  calc=('先繳好，還是以後繳好？','PAY TAX NOW OR LATER?','''<div class="bench"><div class="iv-calc">
        <label>今年要存的錢（繳稅前）<input id="x-a" type="number" inputmode="numeric" min="0" value="100"></label>
        <label>以後會變幾倍<input id="x-m" type="number" inputmode="decimal" min="0" step="0.5" value="3"></label>
        <label>現在稅率（%）<input id="x-n" type="number" inputmode="decimal" min="0" max="100" value="30"></label>
        <label>以後稅率（%）<input id="x-l" type="number" inputmode="decimal" min="0" max="100" value="30"></label>
      </div>
      <div class="iv-out" id="c-out" aria-live="polite"></div>
      <p class="iv-src">先用一樣的稅率看看，再把「以後稅率」改大、改小。</p></div>''')),
 dict(f='ch20',no='第 20 章',t='為何你永遠都不覺得自己有錢？',pg='p.241～249',en='Why You Will Never Feel Rich',sub='有錢是「比」出來的。你可能已經有錢了，只是沒發現。',m=[('🎫','中樂透的人','本來就有 1,700 萬','他沒發現自己已經有錢。'),('🏎️','億萬富翁也說','我不算有錢','因為跟更有錢的人比。'),('🧑‍🤝‍🧑','朋友悖論','朋友比你多','很突出的人，特別容易被看到。'),('🪜','永遠有人更有錢','一直往上指','指到世界第一才停。'),('🌍','全世界一半的人','4,210 美元','2018 年超過這個，就贏一半的人。'),('🪞','也有人看著你','你才有錢','先看到自己已經有的。')],do=['寫下三樣你已經有的、很好的東西。','看到別人炫耀時，想一想他是不是借錢買的。','跟一年前的自己比，不要只跟別人比。'],tw='台灣也一樣。看社群上大家都在出國、買車，很容易覺得自己窮。可是會貼出來的，本來就是最亮的那一面。',tms=['朋友悖論','淨財富']),
 dict(f='ch21',no='第 21 章',t='最重要的資產',pg='p.250～256',en='The Most Important Asset',sub='錢花掉可以再賺，時間用掉就沒有了。',m=[('🤝','跟巴菲特交換？','沒有人要','時間比錢重要。'),('🔨','打通一座山','22 年','他沒有錢，但有時間。'),('🎯','作者的目標','沒達到','因為沒想好時間放哪裡。'),('🚀','薪水漲最快','25～35 歲','工作的前十年很重要。'),('🪜','財富的樓梯','多 10 倍才一階','小小變多，沒什麼感覺。'),('😊','快樂是 U 型','50 歲最低','之後又會慢慢變快樂。')],do=['想一想：這學期的時間，都花在哪裡？','早點想以後要做什麼工作，可以先去實習看看。','不用拿自己跟完美的樣子比。'],tw='大二是最有時間的時候。現在學會一個技能、認識一個人，以後的影響可能比多存一萬元還大。',tms=['成長股','價值股']),
 dict(f='outro',no='結語',t='結語：持續買進法則',pg='p.257～261',en='The Just Keep Buying Rules',sub='不管活在哪一年都能用的 21 條規則。整本書的總複習。',m=[('🫙','先存錢','能存多少存多少','錢少的時候，存最重要。'),('💼','多賺錢','比省錢有用','省錢有極限，賺錢沒有。'),('🛒','一直買','早點投、常常投','不要等最低點。'),('🧺','不要押一檔','買很多種','專家大多也輸給大盤。'),('🎢','會跌不要怕','那是門票','大跌常常是機會。'),('⌛','時間','最重要','錢可以再賺，時間不行。')],do=['從 21 條裡挑 3 條，寫在手機裡。','半年後回來，再看一次這一頁。','忘記的那幾條，點回去看故事。'],tw='',tms=['平均成本法','生財資產','現金類','指數型基金'],calc=('21 條規則，點回去複習','ALL 21 RULES',RULES)),
]
OLD='<script src="assets/kit.js"></script>\n'
LIVE='<script src="../shared/live.js"></script>\n'+OLD+'<script src="assets/live-kit.js"></script>\n' # 第 12 章起：會動版故事
def n_sc(f):return len(re.findall(r"^\s*(?:S|V|way)\(",open(R+'assets/%s-story.js'%f).read(),re.M))+(0)
def n_q(f):return len(re.findall(r"\{ q: '",open(R+'assets/%s-story.js'%f).read()))
def n_ex(f):return len(re.findall(r"^\s*\{ t: '",open(R+'assets/%s-story.js'%f).read(),re.M))
for i,p in enumerate(P):
  f=p['f'];n,e,q=n_sc(f),n_ex(f),n_q(f);print(f,n,e,q)
  pv=P[i-1] if i else None;nx=P[i+1] if i+1<len(P) else None
  calc=p.get('calc')
  rail=[('story-sec','▶','故事（%d 個畫面）'%n),('sum','★','一張圖看完')]+([('calc','✎',calc[0])] if calc else [])+[('ex-sec','例','例子小卡'),('text-sec','📖','文字版'),('quiz-sec','?','簡單選擇題')]
  links=''.join('<a href="%s.html">%s</a>'%(x['f'],l%x['no']) for x,l in((pv,'← %s'),(nx,'%s →')) if x)+'<a href="index.html">全部章節</a>'
  b=HEAD%('投資 '+p['no']+'：'+p['t'].split('：')[-1],p['sub'],'<link rel="stylesheet" href="../shared/story.css">\n')
  b+='<body data-subject="invest" data-look="clean">\n'+top('<a href="index.html">投資</a><span>›</span><b>%s</b>'%p['no'])
  b+='''
<div class="shell">
  <nav class="rail" aria-label="章節導覽">
    <div class="rail-title">%s</div>
    <ol>
%s
    </ol>
  </nav>

  <main>
    <div class="hero">
      <div class="eyebrow"><span class="part-tag">書 %s</span>%s</div>
      <h1>%s</h1>
      <p class="sub">%s</p>
    </div>

    <section class="sec" id="story-sec">
      <div class="eyebrow">Story mode · 點畫面或往左滑前進</div>
      <h2>%d 個畫面讀完這章<span class="h2-en">THE STORY</span></h2>
      <div id="story"></div>
    </section>

    <section class="sec" id="sum">
      <div class="eyebrow">Summary · 複習看這裡</div>
      <h2>一張圖看完<span class="h2-en">AT A GLANCE</span></h2>
      <ol class="iv-map">
%s
      </ol>
      <div class="iv-do"><b>可以馬上做的事</b><ul>%s</ul></div>
      <p>名詞忘了就點：%s</p>%s
    </section>
'''%(p['no'],'\n'.join('      <li><a href="#%s"><i>%s</i>%s</a></li>'%r for r in rail),p['pg'],p['en'],(p['no']+' ' if p['no'][0]=='第' else '')+p['t'],p['sub'],n,
 '\n'.join('        <li><span class="e">%s</span><b>%s</b>%s<p>%s</p></li>'%(a,x,'<span class="n">%s</span>'%y if y else '',z) for a,x,y,z in p['m']),
 ''.join('<li>%s</li>'%x for x in p['do']),'、'.join(tm(w) for w in p['tms']),('\n      <p class="note"><b>台灣情況：</b>%s</p>'%p['tw']) if p['tw'] else '')
  if calc:b+='''
    <section class="sec" id="calc">
      <div class="eyebrow">%s</div>
      <h2>%s<span class="h2-en">%s</span></h2>
      %s
    </section>
'''%((('Review · 整本書') if f=='outro' else 'Try it · 換成你的數字'),*calc)
  b+='''
    <section class="sec" id="ex-sec">
      <div class="eyebrow">Examples · 書裡的例子</div>
      <h2>%d 個例子，各在說什麼<span class="h2-en">EXAMPLES</span></h2>
      <div class="iv-cards" id="iv-ex"></div>
    </section>

    <section class="sec" id="text-sec">
      <div class="eyebrow">Read · 想用讀的</div>
      <h2>文字版<span class="h2-en">FULL TEXT</span></h2>
      <div id="iv-text"></div>
    </section>

    <section class="sec" id="quiz-sec">
      <div class="eyebrow">Quiz · 不用計算</div>
      <h2>簡單選擇題<span class="h2-en">QUICK CHECK</span></h2>
      <div class="quiz" id="quiz"></div>
      <div class="lec-links">%s</div>
      %s
    </section>
  </main>
</div>

<script src="../shared/app.js"></script>
<script src="../shared/terms.js"></script>
<script src="../shared/story.js"></script>
%s<script src="assets/%s-story.js"></script>
<script src="../shared/sync.js"></script>
<script src="../shared/annot.js"></script>
<script src="../shared/track.js"></script>
</body>
</html>
'''%(e,links,SRC,LIVE if '__LIVE' in open(R+'assets/%s-story.js'%f).read() else OLD,f)
  open(R+f+'.html','w').write(b); p['n']=(n,e,q)
# 首頁
by={p['f']:p for p in P}
def card(p,no,em):return '''    <a class="chap" href="%s.html">
      <span class="chap-no">%s<em>%s</em></span>
      <span class="chap-body">
        <b>%s</b>
        <span>%s</span>
        <span class="chap-tags"><i>▶ %d 個畫面</i><i>例子 %d 個</i><i>選擇題 %d 題</i></span>
      </span>
      <span class="chap-go">進入 →</span>
    </a>'''%(p['f'],no,em,p['t'].split('：')[-1] if p['f'] in('preface','intro') else p['t'],p['sub'],*p['n'])
def soon(n,t,pg,w='還沒拍'):return '''    <div class="chap soon">
      <span class="chap-no">%s<em>p.%d</em></span>
      <span class="chap-body"><b>%s</b></span>
      <span class="chap-go">%s</span>
    </div>'''%(n,pg,t,w)
c1=[card(by['ch1'],'1','開始')]
s1=[card(by['ch%d'%k],k,'儲蓄') for k in range(2,10)]
SOON={14:('為何不該等逢低才買？',167),15:('為什麼投資靠運氣？',179),18:('何時賣出？',210),19:('投資資產放在何處？',223),20:('為何永遠不覺得有錢？',241),21:('最重要的資產',250)}
s2=[card(by['ch%d'%k],k,'投資') if 'ch%d'%k in by else soon(k,*SOON[k],'照片還沒收到') for k in range(10,22)]+([card(by['outro'],'結','結語')] if 'outro' in by else [soon('結語','持續買進法則',257)])
tot=[sum(p['n'][j] for p in P) for j in range(3)]
b=HEAD%('投資 · 持續買進','《持續買進》讀書筆記：故事、例子小卡、簡單選擇題。','')
b+='<body data-subject="invest">\n'+top('<b>投資</b>')+'''<div class="home">
  <div class="home-hero">
    <div class="eyebrow">Just Keep Buying · 讀書筆記</div>
    <h1>投資</h1>
    <p>讀《持續買進》的筆記。每章先看故事，再用一張圖複習，最後做幾題簡單選擇題。</p>
  </div>
  <dl class="progress">
    <div><dt>章節</dt><dd>%d <small>／ 21 章（＋推薦序、前言）</small></dd></div>
    <div><dt>故事畫面</dt><dd>%d</dd></div>
    <div><dt>例子／選擇題</dt><dd>%d <small>個 ／ %d 題</small></dd></div>
  </dl>
  <div class="chapters mk-chaps">
    <a class="chap mk-card" href="mistakes.html" data-trk-skip>
      <span class="chap-no">📕<em>錯題本</em></span>
      <span class="chap-body"><b>錯題本</b><span>答錯的選擇題自動收集</span></span>
      <span class="chap-go">打開 →</span>
    </a>
  </div>
  <div class="chap-group">開場</div>
  <div class="chapters">
%s
  </div>
  <div class="chap-group">第 1 部　儲蓄</div>
  <div class="chapters">
%s
  </div>
  <div class="chap-group">第 2 部　投資</div>
  <div class="chapters">
%s
  </div>
  %s
</div>
'''%(sum(p['no'][0]=='第' for p in P),*tot,'\n'.join([card(by['preface'],'序','推薦'),card(by['intro'],'前','前言')]+c1),'\n'.join(s1),'\n'.join(s2),SRC)+THEME+'\n<script src="../shared/track.js"></script>\n</body>\n</html>\n'
open(R+'index.html','w').write(b)
m=open(R+'../circuits/mistakes.html').read()
m=m.replace('電路學','投資').replace('data-subject="circuits"','data-subject="invest"').replace('<link rel="stylesheet" href="../shared/app.css">','<link rel="stylesheet" href="../shared/app.css">\n<link rel="stylesheet" href="assets/invest.css">').replace('測驗、作業、Practice','選擇題').replace('讓你考前複習','讓你複習')
m=re.sub(r"data-chs='.*?'","data-chs='[%s]'"%', '.join('[&quot;invest/%s&quot;, &quot;%s&quot;]'%(p['f'],html.escape(p['no']+(' '+p['t'] if p['no'][0]=='第' else ''))) for p in P),m,flags=re.S).replace('<title>','<meta name="robots" content="noindex, nofollow">\n<title>',1)
open(R+'mistakes.html','w').write(m)
