# 《底層邏輯》：產生 logic/*.html。新的一節：寫好 logic/assets/<id>-story.js，在 P 加一筆，重跑這支（首頁、錯題本會自動更新）。
import re,os
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';R=B+'logic/'
HEAD=re.search(r"HEAD='''(.*?)'''",open(B+'tools/invest-gen.py').read(),re.S).group(1).replace('<link rel="stylesheet" href="assets/invest.css">','<link rel="stylesheet" href="../invest/assets/invest.css">\n<link rel="stylesheet" href="assets/logic.css">')
THEME=re.search(r"<script>\n\(function \(\) \{\n  var btn.*?</script>",open(B+'circuits/mistakes.html').read(),re.S).group(0)
SRC='<p class="iv-src">讀《底層邏輯：看清這個世界的底牌》（劉潤 著）的個人讀書筆記。文字用自己的話重寫，圖是重畫的；標「我補的／我舉的例子」的書裡沒有。要看完整內容請讀原書。</p>'
tm=lambda w:'<button class="tm" data-t="%s">%s</button>'%(w,w)
def top(n):return '''<div class="topbar">
  <div class="topbar-in">
    <nav class="crumbs" aria-label="所在位置"><a href="../index.html">主頁</a><span>›</span>%s</nav>
    <span class="spacer"></span>
    <button class="btn" id="theme-btn" type="button" aria-label="切換明暗主題">明 / 暗</button>
  </div>
</div>
'''%n
# 目錄：(PART 名稱, [(節名, 書頁)…])
TOC=[('是非對錯的底層邏輯',[('一個人心中，應該有三種「對錯觀」',14),('人性、道德和法律',19),('人生的三層智慧：博弈、定力、選擇',24),('公理體系 VS 邏輯推演',33)]),
('思考問題的底層邏輯',[('事實、觀點、立場和信仰',46),('如何防止「注射式洗腦」？',50),('如何贏得一場辯論？',58),('普通和優秀的差距，在於解決問題的方式不同',63),('如何快速洞察本質？',70),('流程、制度與系統',85),('邏輯思維與邏輯閉環',92),('複利思維',108),('機率思維',117),('數學思維',127),('系統思維',145)]),
('個體進化的底層邏輯',[('人生商業模式＝能力×效率×槓桿',154),('把工作當成玩',169),('如何做好時間管理？',176),('指數級增長、常態分布和冪律分布',186),('把事做對，創造 10 倍價值',194),('人脈的本質是給予價值、平等交換',200),('知識、技能與態度',208),('心態高過雲端，姿態埋入地底',213),('人人都應該是自己的 CEO',217),('藝術家為人類帶來自由',224)]),
('理解他人的底層邏輯',[('理解 What、Why、How 才能知行合一',230),('幽默，是溢出的智慧',239),('所謂洞察本質，就是會打比方',246),('邊界感的本質，是對所有權的認知',255),('每個創業者背後，都有大量多巴胺的支撐',262)]),
('社會協作的底層邏輯',[('世界三大法則：自然法則、族群法則、普遍法則',272),('找到並利用自己的戰略勢能',278),('產品價格到底應該由什麼決定？',285),('利潤，來自沒有競爭',293),('沒有 KPI，也能管好公司',300),('讓優秀員工成為事業合夥人',309),('勤勞能創富，但勤勞者能分到財富嗎？',320),('一切的分錢方式，無外乎優先和劣後',332),('信用，是一個人最大的資產',342),('公平、公正與公開',350),('效率與公平',355),('勸酒的本質，是服從性測試',363)])]
NAME={'preface':('審定序','掌握事物的變與不變',2),'intro':('序言','如何用底層邏輯看清世界的底牌',4)}
for i,(pn,ss) in enumerate(TOC,1):
  for j,(s,pg) in enumerate(ss,1):NAME['p%d-%d'%(i,j)]=('%d-%d'%(i,j),s,pg)
ORDER=list(NAME)
# m＝一張圖看完 (emoji, 標題, 大字, 說明)
P=[dict(id='preface',en='Foreword',sub='什麼會變、什麼不會變？抓住不變的，遇到什麼情況都不慌。',
  m=[('🪨','底層邏輯','不變的道理','天氣、地方、人都會變，裡面有一樣不變。'),('🔮','貝佐斯的反問','什麼不會變？','不變的東西，才適合做長期計畫。'),('💬','溝通不變的三件事','同理心、傾聽、交流','跟誰講話都要做。'),('🎛️','溝通會變的三件事','對象、場合、目的','每次都要看情況調整。'),('🔁','解決問題的圈','猜 → 試 → 改','題目會換，步驟不換。'),('🏋️','懂了還要練','','知道道理，不代表每次都會成功。')],
  do=['下次報告前先想：這次的對象、場合、目的是什麼？','解題卡住時，照「問題 → 猜 → 試 → 改」走一圈。'],tms=['底層邏輯']),
 dict(id='intro',en='Introduction',sub='做法會過期，道理不會。整本書就一條公式：底層邏輯＋環境變數＝方法論。',
  m=[('📈','舊課還有人學','14 萬 → 46 萬人','講不變的道理，就不會過期。'),('🎲','一億元的打賭','網路 vs 商場','看起來是敵人，做的是同一種生意。'),('🏪','生意的四樣東西','流量、轉化率、客單價、回購率','網路和商場只是不同組合。'),('👟','沒有共同點','就打不起來','賣鞋的搶不走賣水果的客人。'),('🧩','最重要的公式','底層邏輯＋環境變數＝方法論','環境變了，就再算一次。'),('🎣','給魚或教釣魚','','做法是魚，底層邏輯是釣魚的方法。')],
  do=['背公式前，先問：哪一部分不管怎麼出題都不會變？','換一科時想：這跟我學過的，哪裡一樣？'],tms=['底層邏輯','環境變數','方法論','轉化率','客單價','回購率']),
 dict(id='p1-1',en='Three views of right and wrong',sub='同一件事，法學家、經濟學家、商人會說是不同人的錯。你要會換尺。',
  m=[('🪞','是我錯了','首富的回答','壞人有罪，但損失在自己身上。'),('✂️','課題分離','我的事 / 別人的事','只管得了自己。'),('⚖️','法學家','誰做壞事','看證據。用在評論一件事。'),('📈','經濟學家','誰來防最省','看大家加起來花多少。用在訂規則。'),('🧮','商人','誰損失大','用在事情發生在自己身上時。'),('🚛','不讓卡車的人','','道理對了，命沒了。')],
  do=['跟人吵架前，先算吵這一架要花掉自己多少時間。','出事之後先問：「我下次能改什麼？」'],tms=['對錯觀','課題分離','社會總成本']),
 dict(id='p1-2',en='Human nature, morality and law',sub='人性是為自己，道德是為大家，法律是道德裡最低的那條線。',
  m=[('🧬','人性','活下去、傳下去','沒有好壞。'),('👥','道德','管住自己，大家都好','大家默默說好的規矩。'),('⚖️','法律','最低的底線','踩到就一定處罰。'),('🎁','感恩','先幫忙，以後還','讓人敢互相幫忙。'),('🫂','寬容','允許不小心','讓人敢一起做事。'),('📚','引導和約束','慢 / 快','文化慢慢教，處罰馬上有用。')],
  do=['覺得守規矩很難？正常，道德本來就常常跟本能相反。','小組合作時，別人不小心出錯，先別急著罵。'],tms=['社會契約','子集']),
 dict(id='p1-3',en='Games, focus and choice',sub='先選一件事，用定力長期做下去，再跟這個世界一次一次互動。',
  m=[('🦅','鷹的心態','你也要贏','不能一起贏，就不做。'),('🤝','一報還一報','照抄對方上一次','不害人，也不被欺負。'),('🐿️','土撥鼠呢？','別忘了目標','兔子只是中途跑出來的。'),('🎡','飛輪','越轉越快','定力就是長期主義。'),('🕯️','你永遠有得選','選擇態度','弗蘭克在集中營裡也還能選。'),('🚪','選擇就是放棄','','好處收下，壞處自己扛。')],
  do=['列出現在最重要的一件事，那就是你的「土撥鼠」。','選課、選專題時，寫下「我要放棄什麼」，再決定。'],tms=['博弈','共贏','一報還一報','長期主義','飛輪','996']),
 dict(id='p1-4',en='Axioms vs. reasoning',sub='數學能證明對錯，經濟學不行。所以學的時候要多聽幾家、找反例、記前提。',
  m=[('📐','有公理的學問','能證明，或不能','數學家不用吵架。'),('📚','建議一','李白、杜甫都學','先問「這是誰的經濟學」。'),('🐧','建議二','找反例','知道它什麼時候會錯。'),('⛓️','囚徒困境','1 年 → 8 年','各自選最好的，結果一起變慘。'),('🔑','建議三','記住前提','「如果」後面那一句最重要。'),('🖊️','鋼筆的故事','100 → 60 元','條件變了，結論就反過來。')],
  do=['背電子學公式時，連「什麼時候才能用」一起記。','聽到很肯定的話，先想一個反例。'],tms=['公理','反例','前提','看不見的手','囚徒困境','邊際效用','交易成本','寇斯定理']),
 dict(id='p2-1',en='Fact, opinion, stand and belief',sub='同一句話，可能是事實、觀點、立場或信仰。分清楚，很多架就不用吵。',
  m=[('🌡️','事實','30 度','誰來量都一樣，有真有假。'),('🥵','觀點','我覺得很熱','每個人不同，很正常。'),('💸','立場','流汗也說不熱','被位置和好處影響。'),('🙏','信仰','自己說得通','只能選擇信或不信。'),('🤝','碰到立場','談好處，不談對錯','「這樣做對你有好處。」'),('🪞','最後看自己','','我剛剛說的是哪一種？')],
  do=['看到網路吵架，先分：他說的是事實，還是觀點？','要說服別人，先想「這對他有什麼好處」。'],tms=['事實','觀點','立場','信仰','自洽']),
 dict(id='p2-2',en='Resisting loaded questions',sub='「為什麼」後面可以偷藏一個想法。你急著回答，就被打進去了。',
  m=[('💉','公式','為什麼＋一個想法','一找原因，就先相信了。'),('🗣️','茶水間','為什麼老闆針對你？','沒有證據，你卻開始生氣。'),('📢','謠言','「你說，為什麼？」','問的人也在幫忙傳。'),('💊','打自己','我的東西最好','像止痛針，舒服但沒好。'),('✋','防身','停 → 拆開 → 問證據','拿掉「為什麼」，看剩下什麼。'),('💡','順序','先確定，再問為什麼','')],
  do=['看到「為什麼……」的標題，先問後面那句是不是真的。','考不好時別問「為什麼老師針對我」，問「我哪裡不會」。'],tms=['注射式洗腦']),
 dict(id='p2-3',en='How to win a debate',sub='說服的是觀眾，不是對手。高手不查證據，只剪斷中間那條線。',
  m=[('🎯','目的','說服觀眾','對手不可能被你說服。'),('🔑','關鍵','誰來定義這個詞','照他的定義講，你就先輸。'),('⚡','本事','10 秒接一句','跟兩小時的演講不一樣。'),('🔗','一句話的三部分','論據 → 論證 → 論點','證據、推理、結論。'),('✂️','打中間','李四也吃大餐啊','一個反例就剪斷。'),('☕','平常討論','先講好意思','不要學比賽偷換定義。')],
  do=['跟組員討論前先問：「你說的做完，是指什麼？」','聽到「因為 A 所以 B」，先看中間那條線有沒有斷。'],tms=['論據','論證','論點','反例']),
 dict(id='p2-4',en='Solving problems well',sub='厲害的人不是馬上有答案，是會「猜、查、結論、調整」一圈一圈走。',
  m=[('✈️','飛機彈孔','沒洞的地方才要補','打到那裡的都沒回來。'),('🕳️','倖存者偏差','只看到活下來的','看不到的才是重點。'),('🪥','別人的經驗','不能直接抄','同一招，紅時是優點，輸時是缺點。'),('🔄','四步','猜 → 查 → 結論 → 調整','沒解決就再走一圈。'),('🛠️','開會','解決問題，不抓犯人','大家才敢說實話。'),('🥛','倒空杯子','','先放下以前的經驗。')],
  do=['電路量出來不對，先猜一個原因，量一個點去查，不要全部重接。','聽到成功故事，問一句：「失敗的人有沒有也這樣做？」'],tms=['倖存者偏差']),
 dict(id='p2-5',en='Seeing through to the essence',sub='零件加上「怎麼連」就是系統。用五塊積木，把一件事看穿。',
  m=[('🍱','員工餐','讓兩家店比賽','改關係，比換廚師有用。'),('🛁','存量和流量','浴缸的水','小事一直流進來，會滿。'),('➡️','因果鏈','＋ 同方向，− 反方向','畫出來就清楚。'),('🚀','增強迴路','越滾越大','好的壞的都會。'),('🛑','調節迴路','拉回來','長不動時，先放煞車。'),('⏳','滯後效應','要等一下','看到的是現在，結果在以後。')],
  do=['拿一張紙，把「成績」當浴缸，畫出流進和流出。','今天讀完沒感覺很正常，下週再檢查有沒有變好。'],tms=['系統','存量','流量','因果鏈','增強迴路','調節迴路','滯後效應']),
 dict(id='p2-6',en='Process, rules and systems',sub='流程是怎麼做，制度是不能做什麼，系統是大家怎麼連在一起。',
  m=[('🥣','分粥','分的人最後拿','不用監督也公平。'),('🐾','流程','一步一步','可以改短、改快。'),('🚦','制度','一定要守','擋住大事故。'),('⚙️','系統','大家的關係','改了它，行為自己會變。'),('🪂','降落傘','做的人自己跳','數字當寓言看。'),('📶','三種高手','改結果／原因／模型','頂尖的人改模型。')],
  do=['小組分工：分工作的人，最後才選自己的。','一件事要天天盯，就想想能改哪個關係。'],tms=['流程','制度','系統','治理']),
 dict(id='p2-7',en='Logic and its closed loop',sub='看到神奇的事，多問一句「真的嗎」。再用四句話檢查道理通不通。',
  m=[('🚰','赤道水盆','手偷偷推了水','自己試、自己查。'),('🌍','4 萬公里','公尺照地球定的','問「從哪來」就懂了。'),('🦢','證明有，很難證明沒有','一隻黑天鵝','沒看過不等於沒有。'),('👤','一個例子','不能代表全部','他有錢，不代表讀書沒用。'),('🧩','說「全部」','要靠推理','人多也不算證據。'),('🌀','最高一層','敢打破自己','說得通之後，還要再長大。')],
  do=['看到很神的影片，先想：我能自己試一次嗎？','背公式時多問一句：這個數字是從哪裡來的？'],tms=['科氏力','反例','倖存者偏差','自洽','邏輯閉環']),
 dict(id='p2-8',en='Thinking about compounding',sub='複利是真的，但沒有那麼快。年輕時先練本事、存第一桶金。',
  m=[('📅','誤會一','一天 1% 做不到','背單字是一直加，不是一直乘。'),('⏳','誤會二','7 年差不多，40 年差很多','1.7 和 1.95 倍。'),('📈','誤會三','高報酬很難','專家 5 檔基金全部輸給大盤。'),('🧮','公式','本金、收益率、時間、欲望','時間放在次方上。'),('🪣','第一桶金','前面靠本金','後面才靠複利。'),('⚠️','太高的利息','','他看中的是你的本金。')],
  do=['先把錢和時間放在學本事上，這是你的本金。','看到保證高獲利，先當成警告。'],tms=['複利','單利','第一桶金']),
 dict(id='p2-9',en='Thinking in probabilities',sub='做對了也可能失敗。能做的是把機會一點一點往上推，再多試幾次。',
  m=[('🔵','期望值','5000 萬 vs 100 萬','按很多次的平均。'),('🐦','確定效應','喜歡一定有的','只能按一次時，選紅也合理。'),('🎲','選對也會輸','','結果不好，不代表選錯。'),('🔢','四個位數','時代、戰略、治理、管理','越前面影響越大。'),('📊','加起來','5% → 25%','作者的比喻。'),('🔁','再來一次','四次：68%','前提是輸得起。')],
  do=['做選擇時寫下「機會 × 好處」，兩個選項比一比。','一次考壞，先看方法對不對，不要只看分數。'],tms=['期望值','確定效應','網路效應','對沖','千位、百位、十位、個位']),
 dict(id='p2-10',en='Thinking like a mathematician',sub='不是為了解題。機率、微積分、幾何、代數、博弈論，各送你一種想法。',
  m=[('🎲','機率','20% 做 14 次 → 95%','對的事，重複做。'),('📈','微積分','努力 → 能力 → 成績','都要時間累積。'),('🌳','公理體系','換根就換一棵樹','公司的價值觀就是根。'),('➡️','向量','30 − 20 ＝ 10','方向相反就白費力氣。'),('♟️','零和','看整盤，不看一步','有時候要讓。'),('🤝','非零和','一起贏要信任','自己先讓人信得過。')],
  do=['題目第一次不會很正常，算算看做幾次才會熟。','小組開始前，先確定大家的方向一樣。'],tms=['微分','積分','公理','公理體系','向量','零和博弈']),
 dict(id='p2-11',en='Systems thinking',sub='餐廳很用心，客人還是變少。因為變的不是菜，是整個關係。',
  m=[('🥄','湯匙舀水','個位擋不住千位','小努力擋不住大變化。'),('🛳️','鐵達尼頭等艙','先選船，再選位子','行業比公司先。'),('🕸️','商業模式','誰跟誰換什麼','關係變了，做法就要變。'),('💵','租金','買的是人流','老闆自己不知道。'),('🛵','外送時代','搬到巷子、全部變廚房','省下的錢變雞腿。'),('🔭','站在未來看今天','','人流到哪，生意到哪。')],
  do=['選方向時，先看這個行業幾年後會變多還是變少。','努力沒效果時，先停下來看「關係是不是變了」。'],tms=['商業模式','系統','千位、百位、十位、個位'])]
def cnt(i):
  s=open(R+'assets/%s-story.js'%i).read();return len(re.findall(r'^V\(',s,re.M)),len(re.findall(r"^\s*\{ t: '",s,re.M)),len(re.findall(r"\{ q: '",s))
P.sort(key=lambda p:ORDER.index(p['id']))
for k,p in enumerate(P):
  i=p['id'];no,nm,pg=NAME[i];N,e,q=p['c']=cnt(i);print(i,N,e,q)
  rail=[('story-sec','▶','故事（%d 個畫面）'%N),('sum','★','一張圖看完'),('ex-sec','例','例子小卡'),('text-sec','📖','文字版'),('quiz-sec','?','簡單選擇題')]
  links=''.join('<a href="%s.html">%s</a>'%(x['id'],f%NAME[x['id']][0]) for x,f in ((P[k-1] if k else None,'← %s'),(P[k+1] if k+1<len(P) else None,'%s →')) if x)+'<a href="index.html">全部章節</a>'
  part='PART %s　%s'%(i[1],TOC[int(i[1])-1][0]) if i[0]=='p' and i[1].isdigit() else '開頭'
  b=HEAD%('底層邏輯 %s：%s'%(no,nm),p['sub'],'<link rel="stylesheet" href="../shared/story.css">\n')+'<body data-subject="logic" data-look="clean">\n'+top('<a href="index.html">底層邏輯</a><span>›</span><b>%s</b>'%no)+'''
<div class="shell">
  <nav class="rail" aria-label="章節導覽">
    <div class="rail-title">%s</div>
    <ol>
%s
    </ol>
  </nav>

  <main>
    <div class="hero">
      <div class="eyebrow"><span class="part-tag">%s</span>書 p.%d · %s</div>
      <h1>%s</h1>
      <p class="sub">%s</p>
    </div>

    <section class="sec" id="story-sec">
      <div class="eyebrow">Story mode · 點畫面或往左滑前進</div>
      <h2>%d 個畫面讀完這節<span class="h2-en">THE STORY</span></h2>
      <div id="story"></div>
    </section>

    <section class="sec" id="sum">
      <div class="eyebrow">Summary · 複習看這裡</div>
      <h2>一張圖看完<span class="h2-en">AT A GLANCE</span></h2>
      <ol class="iv-map">
%s
      </ol>
      <div class="iv-do"><b>現在就能用</b><ul>%s</ul></div>
      <p>名詞忘了就點：%s</p>
    </section>

    <section class="sec" id="ex-sec">
      <div class="eyebrow">Examples · 書裡的例子</div>
      <h2>%d 個例子，各在說什麼<span class="h2-en">EXAMPLE CARDS</span></h2>
      <div class="iv-cards" id="iv-ex"></div>
    </section>

    <section class="sec" id="text-sec">
      <div class="eyebrow">Read · 想用讀的</div>
      <h2>文字版<span class="h2-en">FULL TEXT</span></h2>
      <div id="iv-text"></div>
    </section>

    <section class="sec" id="quiz-sec">
      <div class="eyebrow">Quiz · 簡單複習</div>
      <h2>簡單選擇題<span class="h2-en">QUICK CHECK</span></h2>
      <div class="quiz" id="quiz"></div>
      <div class="lec-links">%s</div>
      %s
    </section>
  </main>
</div>

'''%(no,'\n'.join('      <li><a href="#%s"><i>%s</i>%s</a></li>'%r for r in rail),part,pg,p['en'],nm,p['sub'],N,
  '\n'.join('        <li><span class="e">%s</span><b>%s</b>%s%s</li>'%(a,x,'<span class="n">%s</span>'%y if y else '','<p>%s</p>'%z if z else '') for a,x,y,z in p['m']),
  ''.join('<li>%s</li>'%x for x in p['do']),'、'.join(map(tm,p['tms'])),e,links,SRC)
  b+='\n'.join('<script src="%s"></script>'%s for s in ['../shared/app.js','../shared/terms.js','../shared/story.js','../shared/live.js','../invest/assets/kit.js','../invest/assets/live-kit.js','../sunzi/assets/sunzi-kit.js','assets/logic-kit.js','assets/%s-story.js'%i,'../shared/sync.js','../shared/annot.js','../shared/track.js'])+'\n</body>\n</html>\n'
  open(R+i+'.html','w').write(b)
by={p['id']:p for p in P}
def card(i):
  no,nm,pg=NAME[i]
  if i not in by:return '''    <div class="chap soon">
      <span class="chap-no">%s<em>p.%d</em></span>
      <span class="chap-body"><b>%s</b></span>
      <span class="chap-go">照片還沒收到</span>
    </div>'''%(no,pg,nm)
  p=by[i];return '''    <a class="chap" href="%s.html">
      <span class="chap-no">%s<em>p.%d</em></span>
      <span class="chap-body">
        <b>%s</b>
        <span>%s</span>
        <span class="chap-tags"><i>▶ %d 個畫面</i><i>例子 %d 個</i><i>選擇題 %d 題</i></span>
      </span>
      <span class="chap-go">進入 →</span>
    </a>'''%((i,no,pg,nm,p['sub'])+p['c'])
grp=lambda t,ids:'  <div class="chap-group">%s</div>\n  <div class="chapters">\n%s\n  </div>\n'%(t,'\n'.join(map(card,ids)))
body=grp('開頭',['preface','intro'])+''.join(grp('PART %d　%s'%(i,t),['p%d-%d'%(i,j) for j in range(1,len(s)+1)]) for i,(t,s) in enumerate(TOC,1))
b=HEAD%('底層邏輯','《底層邏輯》讀書筆記：一節一頁，用會動的圖講。','')+'<body data-subject="logic">\n'+top('<b>底層邏輯</b>')+'''<div class="home">
  <div class="home-hero">
    <div class="eyebrow">The Underlying Logic · 讀書筆記</div>
    <h1>底層邏輯</h1>
    <p>世界一直變，有些道理不會變。每節照書的順序，用會動的圖講一遍。</p>
  </div>
  <dl class="progress">
    <div><dt>章節</dt><dd>%d <small>／ %d 節</small></dd></div>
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
%s  %s
</div>
'''%((len(P),len(ORDER))+tuple(sum(p['c'][j] for p in P) for j in range(3))+(body,SRC))+THEME+'\n<script src="../shared/track.js"></script>\n</body>\n</html>\n'
open(R+'index.html','w').write(b)
m=open(B+'invest/mistakes.html').read().replace('投資','底層邏輯').replace('data-subject="invest"','data-subject="logic"').replace('<link rel="stylesheet" href="assets/invest.css">','<link rel="stylesheet" href="../invest/assets/invest.css">\n<link rel="stylesheet" href="assets/logic.css">')
m=re.sub(r"data-chs='.*?'",lambda _:"data-chs='[%s]'"%', '.join('[&quot;logic/%s&quot;, &quot;%s %s&quot;]'%(p['id'],NAME[p['id']][0],NAME[p['id']][1]) for p in P),m,flags=re.S)
open(R+'mistakes.html','w').write(m)
