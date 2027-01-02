# 《A Little History of Economics》：產生 econ/*.html。新的一章：寫好 econ/assets/chN-story.js，在 P 加一筆，重跑這支（首頁、錯題本會自動更新）。
import re,os
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';R=B+'econ/'
HEAD=re.search(r"HEAD='''(.*?)'''",open(B+'tools/invest-gen.py').read(),re.S).group(1).replace('<link rel="stylesheet" href="assets/invest.css">','<link rel="stylesheet" href="../invest/assets/invest.css">\n<link rel="stylesheet" href="assets/econ.css">')
THEME=re.search(r"<script>\n\(function \(\) \{\n  var btn.*?</script>",open(B+'circuits/mistakes.html').read(),re.S).group(0)
SRC='<p class="iv-src">讀 <i>A Little History of Economics</i>（Niall Kishtainy 著，2017）的個人讀書筆記。文字用自己的話重寫，圖是重畫的；標「我補的／我查到的／我舉的例子」的書裡沒有。要看完整內容請讀原書。</p>'
def top(n):return '''<div class="topbar">
  <div class="topbar-in">
    <nav class="crumbs" aria-label="所在位置"><a href="../index.html">主頁</a><span>›</span>%s</nav>
    <span class="spacer"></span>
    <button class="btn" id="theme-btn" type="button" aria-label="切換明暗主題">明 / 暗</button>
  </div>
</div>
'''%n
# 章名（中文, 英文原名）；GRP＝六段（名稱, 第一章, 最後一章）
CH=[('冷靜的頭，溫暖的心','Cool Heads and Warm Hearts'),('高飛的天鵝','The Soaring Swans'),('神的經濟','God’s Economy'),('去找黃金','Going for Gold'),('大自然的禮物','Nature’s Bounty'),('看不見的手','The Invisible Hand'),('玉米遇上鐵','Corn Meets Iron'),('理想的世界','An Ideal World'),('太多張嘴','Too Many Mouths'),
('全世界的工人','Workers of the World'),('剛剛好的平衡','A Perfect Balance'),('把太陽擋掉','Shut Out the Sun'),('戰爭的利潤','The Profits of War'),('吵人的小號手','The Noisy Trumpeter'),('可口可樂還是百事？','Coke or Pepsi?'),('有計畫的人','The Man With a Plan'),('炫耀你的錢','Flashing your Cash'),
('流進排水孔','Down the Plughole'),('一邊破壞，一邊創造','Creative Destruction'),('囚徒困境','The Prisoners’ Dilemma'),('政府的暴政','The Tyranny of Government'),('大推一把','The Big Push'),('什麼都能用經濟學','The Economics of Everything'),('長大','Growing Up'),('甜美的和諧','Sweet Harmony'),
('切成兩半的世界','A World in Two'),('把浴缸加滿','Fill Up the Bath'),('被小丑統治','Ruled by Clowns'),('錢的錯覺','Money Illusion'),('看見未來','Future Gazing'),('投機客來攻擊','Speculators on the Attack'),
('幫助弱的人','Saving the Underdog'),('你知道我，我知道你','Knowing Me, Knowing You'),('說好的，又反悔','Broken Promises'),('消失的女人','Missing Women'),('霧裡的腦袋','Minds in Fog'),
('真實世界的經濟學','Economics in the Real World'),('銀行家發瘋','Bankers Go Wild'),('天上的巨人','Giants in the Sky'),('為什麼要當經濟學家？','Why Be an Economist?')]
GRP=[('經濟學怎麼開始',1,9),('資本主義好不好',10,17),('大蕭條之後',18,25),('政府該不該管',26,31),('重新看「人」',32,36),('現在的世界',37,40)]
# n 章號；m＝一張圖看完 (emoji, 標題, 大字, 說明)；do＝現在就能用；tl＝時間線 (年代, 誰／什麼事, 說明)；tms＝(名詞, 英文)；inv＝連到《持續買進》(檔名, 說明)
P=[dict(n=1,sub='你能買書、看得懂書，就已經很幸運了。為什麼有的國家有錢，有的國家很窮？',
 m=[('🌍','經濟學在問','為什麼有人過得好，有人過不好','窮不是因為懶。'),('💎','稀缺','東西有限，想要的沒有底','所以一定要選。'),('🔀','機會成本','選了這個，放棄的那個','選歷史，就少了地理。'),('🏭','經濟','用掉、做出、分給誰','公司、工人、消費者，加上銀行、股市、政府。'),('🧊','冷靜的頭','先說「是什麼」','實證。像科學家。'),('❤️','溫暖的心','再說「好不好」','規範。要想到受苦的人。'),('👀','看自己的眼睛','我有沒有漏看誰？','經濟學家也會看漏。')],
 do=['買東西或選課前，問一句：我放棄的是什麼？','看到一則新聞，分開想：哪句是「事實」，哪句是「覺得好不好」？'],
 tl=[('兩千多年前','古希臘人','economics 這個字從希臘文來，本來是「管好一個家」。→ 第 2 章'),('幾百年前','資本主義出現','東西開始用錢買賣，現在這種經濟學才跟著出生。'),('1885','馬歇爾（英國）','說經濟學家要有冷靜的頭、溫暖的心。→ 第 11 章'),('1932','羅賓斯（英國）','說經濟學就是研究「稀缺」。'),('2008','金融海嘯','大家罵經濟學家：怎麼沒看到？→ 第 38 章')],
 tms=[('經濟學','economics'),('資源','resources'),('稀缺','scarcity'),('機會成本','opportunity cost'),('經濟','the economy'),('消費','consume'),('服務','services'),('金融體系','financial system'),('股份','share / stock'),('實證經濟學','positive economics'),('規範經濟學','normative economics'),('資本主義','capitalism'),('市場','the market'),('資本','capital')],
 inv=[('ch7','買股票的機會成本')])]
tm=lambda w:'<button class="tm" data-t="%s">%s</button>'%(w,w)
def cnt(n):
  s=open(R+'assets/ch%d-story.js'%n).read();return len(re.findall(r'^V\(',s,re.M)),len(re.findall(r"^\s*\{ t: '",s,re.M)),len(re.findall(r"\{ q: '",s))
P.sort(key=lambda p:p['n'])
for k,p in enumerate(P):
  n=p['n'];nm,en=CH[n-1];N,e,q=p['c']=cnt(n);print(n,N,e,q)
  rail=[('story-sec','▶','故事（%d 個畫面）'%N),('sum','★','一張圖看完'),('time','🕰','時間線'),('ex-sec','例','例子小卡'),('text-sec','📖','文字版'),('quiz-sec','?','簡單選擇題')]
  links=''.join('<a href="ch%d.html">%s</a>'%(x['n'],f%x['n']) for x,f in ((P[k-1] if k else None,'← 第 %d 章'),(P[k+1] if k+1<len(P) else None,'第 %d 章 →')) if x)+'<a href="index.html">全部章節</a>'
  part=next('第 %d 段　%s'%(i,g[0]) for i,g in enumerate(GRP,1) if g[1]<=n<=g[2])
  b=HEAD%('經濟學小史 第 %d 章：%s'%(n,nm),p['sub'],'<link rel="stylesheet" href="../shared/story.css">\n')+'<body data-subject="econ" data-look="clean">\n'+top('<a href="index.html">經濟學小史</a><span>›</span><b>第 %d 章</b>'%n)+'''
<div class="shell">
  <nav class="rail" aria-label="章節導覽">
    <div class="rail-title">第 %d 章</div>
    <ol>
%s
    </ol>
  </nav>

  <main>
    <div class="hero">
      <div class="eyebrow"><span class="part-tag">%s</span>Chapter %d · %s</div>
      <h1>%s</h1>
      <p class="sub">%s</p>
    </div>

    <section class="sec" id="story-sec">
      <div class="eyebrow">Story mode · 點畫面或往左滑前進</div>
      <h2>%d 個畫面讀完這章<span class="h2-en">THE STORY</span></h2>
      <p>分成幾小段，看完一段就可以休息。點按鈕直接跳過去。</p>
      <div class="ec-parts" id="ec-parts"></div>
      <div id="story"></div>
    </section>

    <section class="sec" id="sum">
      <div class="eyebrow">Summary · 複習看這裡</div>
      <h2>一張圖看完<span class="h2-en">AT A GLANCE</span></h2>
      <ol class="iv-map">
%s
      </ol>
      <div class="iv-do"><b>現在就能用</b><ul>%s</ul></div>
      <p>名詞忘了就點：</p>
      <ul class="ec-terms">%s</ul>%s
    </section>

    <section class="sec" id="time">
      <div class="eyebrow">Timeline · 誰在什麼時候</div>
      <h2>時間線<span class="h2-en">WHEN IT HAPPENED</span></h2>
      <ol class="ec-tl">
%s
      </ol>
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

'''%(n,'\n'.join('      <li><a href="#%s"><i>%s</i>%s</a></li>'%r for r in rail),part,n,en,nm,p['sub'],N,
  '\n'.join('        <li><span class="e">%s</span><b>%s</b>%s%s</li>'%(a,x,'<span class="n">%s</span>'%y if y else '','<p>%s</p>'%z if z else '') for a,x,y,z in p['m']),
  ''.join('<li>%s</li>'%x for x in p['do']),''.join('<li>%s<small>%s</small></li>'%(tm(a),c) for a,c in p['tms']),
  ''.join('\n      <div class="lec-links"><a href="../invest/%s.html">📈 連到《持續買進》：%s</a></div>'%x for x in p.get('inv',[])),
  '\n'.join('        <li><span class="yr">%s</span><b>%s</b><p>%s</p></li>'%x for x in p['tl']),e,links,SRC)
  b+='\n'.join('<script src="%s"></script>'%s for s in ['../shared/app.js','../shared/terms.js','../shared/story.js','../shared/live.js','../invest/assets/kit.js','../invest/assets/live-kit.js','../sunzi/assets/sunzi-kit.js','../logic/assets/logic-kit.js','assets/econ-kit.js','assets/ch%d-story.js'%n,'../shared/sync.js','../shared/annot.js','../shared/track.js'])+'\n</body>\n</html>\n'
  open(R+'ch%d.html'%n,'w').write(b)
by={p['n']:p for p in P}
def card(n):
  nm,en=CH[n-1]
  if n not in by:return '''    <div class="chap soon">
      <span class="chap-no">%d<em>章</em></span>
      <span class="chap-body"><b>%s</b><span>%s</span></span>
      <span class="chap-go">還沒做</span>
    </div>'''%(n,nm,en)
  p=by[n];return '''    <a class="chap" href="ch%d.html">
      <span class="chap-no">%d<em>章</em></span>
      <span class="chap-body">
        <b>%s</b>
        <span>%s</span>
        <span class="chap-tags"><i>▶ %d 個畫面</i><i>例子 %d 個</i><i>選擇題 %d 題</i></span>
      </span>
      <span class="chap-go">進入 →</span>
    </a>'''%((n,n,nm,p['sub'])+p['c'])
body=''.join('  <div class="chap-group">第 %d 段　%s</div>\n  <div class="chapters">\n%s\n  </div>\n'%(i,t,'\n'.join(map(card,range(a,z+1)))) for i,(t,a,z) in enumerate(GRP,1))
b=HEAD%('經濟學小史','A Little History of Economics 讀書筆記：一章一頁，全中文，用會動的圖講。','')+'<body data-subject="econ">\n'+top('<b>經濟學小史</b>')+'''<div class="home">
  <div class="home-hero">
    <div class="eyebrow">A Little History of Economics · 讀書筆記</div>
    <h1>經濟學小史</h1>
    <p>從古希臘到現在，40 個小故事看懂經濟學。英文書，全部用中文講，名詞附英文。</p>
  </div>
  <dl class="progress">
    <div><dt>章節</dt><dd>%d <small>／ %d 章</small></dd></div>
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
'''%((len(P),len(CH))+tuple(sum(p['c'][j] for p in P) for j in range(3))+(body,SRC))+THEME+'\n<script src="../shared/track.js"></script>\n</body>\n</html>\n'
open(R+'index.html','w').write(b)
m=open(B+'logic/mistakes.html').read().replace('底層邏輯','經濟學小史').replace('data-subject="logic"','data-subject="econ"').replace('assets/logic.css','assets/econ.css')
m=re.sub(r"data-chs='.*?'",lambda _:"data-chs='[%s]'"%', '.join('[&quot;econ/ch%d&quot;, &quot;第 %d 章 %s&quot;]'%(p['n'],p['n'],CH[p['n']-1][0]) for p in P),m,flags=re.S)
open(R+'mistakes.html','w').write(m)
