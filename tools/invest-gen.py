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
]
def n_sc(f):return len(re.findall(r"^\s*(?:S|way)\(",open(R+'assets/%s-story.js'%f).read(),re.M))+(0)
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
      <div class="eyebrow">Try it · 換成你的數字</div>
      <h2>%s<span class="h2-en">%s</span></h2>
      %s
    </section>
'''%calc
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
<script src="assets/kit.js"></script>
<script src="assets/%s-story.js"></script>
<script src="../shared/sync.js"></script>
<script src="../shared/annot.js"></script>
<script src="../shared/track.js"></script>
</body>
</html>
'''%(e,links,SRC,f)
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
s2=[card(by['ch%d'%k],k,'投資') for k in(10,11)]+[soon(*x) for x in[(12,'為什麼不該買個股？',141),(13,'多早開始投資？',149),(14,'為何不該等逢低才買？',167),(15,'為什麼投資靠運氣？',179),(16,'為何不該害怕波動？',189),(17,'如何在危機時期買進？',198),(18,'何時賣出？',210),(19,'投資資產放在何處？',223),(20,'為何永遠不覺得有錢？',241),(21,'最重要的資產',250),('結語','持續買進法則',257)]]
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
'''%(len(P)-2,*tot,'\n'.join([card(by['preface'],'序','推薦'),card(by['intro'],'前','前言')]+c1),'\n'.join(s1),'\n'.join(s2),SRC)+THEME+'\n<script src="../shared/track.js"></script>\n</body>\n</html>\n'
open(R+'index.html','w').write(b)
m=open(R+'../circuits/mistakes.html').read()
m=m.replace('電路學','投資').replace('data-subject="circuits"','data-subject="invest"').replace('<link rel="stylesheet" href="../shared/app.css">','<link rel="stylesheet" href="../shared/app.css">\n<link rel="stylesheet" href="assets/invest.css">').replace('測驗、作業、Practice','選擇題').replace('讓你考前複習','讓你複習')
m=re.sub(r"data-chs='.*?'","data-chs='[%s]'"%', '.join('[&quot;invest/%s&quot;, &quot;%s&quot;]'%(p['f'],html.escape(p['no']+(' '+p['t'] if p['no'][0]=='第' else ''))) for p in P),m,flags=re.S).replace('<title>','<meta name="robots" content="noindex, nofollow">\n<title>',1)
open(R+'mistakes.html','w').write(m)
