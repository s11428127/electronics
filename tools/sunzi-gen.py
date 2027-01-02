# 孫子兵法：產生 sunzi/*.html。新的一篇：寫好 sunzi/assets/chN-story.js，在 P 加一筆，重跑這支。
import re,os,html
B='/home/user/electronics/';R=B+'sunzi/'
src=open(B+'tools/invest-gen.py').read()
HEAD=re.search(r"HEAD='''(.*?)'''",src,re.S).group(1).replace('<link rel="stylesheet" href="assets/invest.css">','<link rel="stylesheet" href="../invest/assets/invest.css">\n<link rel="stylesheet" href="assets/sunzi.css">').replace('<meta name="robots" content="noindex, nofollow">\n','')
THEME=re.search(r"<script>\n\(function \(\) \{\n  var btn.*?</script>",open(B+'circuits/mistakes.html').read(),re.S).group(0)
SRC='<p class="iv-src">《孫子兵法》，傳為春秋末年孫武所著。這裡是用白話重講，圖是自己畫的；標「我舉的例子」的數字原文沒有。有「📜」的是後來的真實戰役，不是孫子寫的，取自《左傳》《史記》《三國志》《資治通鑑》等史書。</p>'
tm=lambda w:'<button class="tm" data-t="%s">%s</button>'%(w,w.replace('（孫子）',''))
def top(n):return '''<div class="topbar">
  <div class="topbar-in">
    <nav class="crumbs" aria-label="所在位置"><a href="../index.html">主頁</a><span>›</span>%s</nav>
    <span class="spacer"></span>
    <button class="btn" id="theme-btn" type="button" aria-label="切換明暗主題">明 / 暗</button>
  </div>
</div>
'''%n
# (篇名, 白話在講什麼)
ALL=[('始計','開打前，先算清楚'),('作戰','打仗很花錢，要快'),('謀攻','不用打就贏，最厲害'),('軍形','先讓自己不會輸'),('兵勢','怎麼製造衝力'),('虛實','避開強的，打弱的'),('軍爭','搶先機，也會有風險'),('九變','看情況改變做法'),('行軍','從小地方看出敵情'),('地形','六種地形怎麼打'),('九地','九種處境怎麼辦'),('火攻','用火，也要冷靜'),('用間','情報最值錢')]
P=[dict(n=1,en='Laying Plans',sub='打仗是大事。先看五件事，再比七個問題，算清楚了才動手。',
  m=[('🔍','先看五件事','道 天 地 將 法','人心、天氣、地形、將領、制度。'),('⚖️','再比七項','誰比較好？','自己強不強，要跟對手比才知道。'),('🧑‍✈️','好將領','智 信 仁 勇 嚴','五個優點要一起有。'),('🪨','會看現場','勢','計畫先想好，哪裡有利就怎麼變。'),('🎭','讓敵人猜錯','12 招','很強裝弱，要打裝不打。'),('🧮','先算再打','','算得多會贏，算得少會輸。')],
  do=['重要的事先列出「我有什麼、對方有什麼」，再決定。','考前先算：哪一科差最多、哪一科補得回來。'],
  say=[('兵者，詭道也。','打仗，就是要讓敵人猜錯你。'),('攻其無備，出其不意。','打他沒準備的地方，在他沒想到的時候。'),('多算勝，少算不勝。','算得多的會贏，算得少的會輸。')],
  calc=('換你比比看','COMPARE','<p>想一件你要跟別人比的事，例如比賽或分組報告。每一題選<b>哪一邊比較好</b>。</p>\n      <div class="bench"><div class="sz-cmp" id="sz-cmp"></div><div class="iv-out" id="c-out" aria-live="polite"></div></div>\n      <p class="note">孫子只問這七題，沒有說贏幾項才可以打。這裡只是幫你數。</p>'),
  tms=['五事','道（孫子）','法（孫子）','勢（孫子）','詭道','廟算','算籌']),
 dict(n=2,en='Waging War',sub='打仗一天就要花千金，所以要快，還要會用敵人的糧。',
  m=[('💰','很花錢','一天千金','車、馬、10 萬人，每天都在花。'),('🐌','拖久了','刀鈍、人累、錢光','別的國家還會趁機打你。'),('⏱️','笨一點也要快','','沒看過拖很久還有好處的。'),('🌾','吃敵人的糧','1 份抵 20 份','從家裡送，路上就吃掉一大堆。'),('🎁','獎勵','第一個有獎','有獎勵，大家才會往前衝。'),('🤝','對俘虜好','越打越強','敵人的人變成自己的人。')],
  do=['作業先做出一個普通的版本，再慢慢改。','開始一件事之前，先算每天要花多少時間和錢。'],
  say=[('兵貴勝，不貴久。','打仗要的是贏，不是拖。'),('兵聞拙速，未睹巧之久也。','聽過笨但是快的，沒看過巧妙卻拖很久的。')],
  tms=['作戰（孫子）','千金','糧道']),
 dict(n=3,en='Attack by Stratagem',sub='最厲害的是不用打就贏。先了解對方，也了解自己。',
  m=[('🥇','不打就贏','最厲害','打一百次贏一百次，還不是最好。'),('🧠','四種贏法','計畫 > 朋友 > 出兵 > 打城','越前面越好。'),('🧱','打城牆','最差','半年準備，還死三分之一。'),('🔢','看人數','10 圍、5 打、2 分','比他少就躲開。'),('👑','不要亂插手','','懂的人在做，老闆不要亂管。'),('🔍','知彼知己','百戰不殆','兩邊都了解，才不會有危險。')],
  do=['考前列兩張表：老師會考什麼、我哪裡不會。','吵架前先想：能不能不吵就解決？'],
  say=[('知彼知己，百戰不殆。','了解對方，也了解自己，打一百次都不會有危險。'),('不戰而屈人之兵，善之善者也。','不用打就讓敵人服氣，是最厲害的。'),('上兵伐謀。','最好的方法，是破壞敵人的計畫。')],
  tms=['謀攻','伐謀','伐交','百戰不殆'])]
exec(open(B+'tools/sunzi-data.py').read());P+=[x for x in MORE if os.path.exists(R+'assets/ch%d-story.js'%x['n'])]
rd=lambda n:open(R+'assets/ch%d-story.js'%n).read()
cnt=lambda s:(len(re.findall(r'^V\(',s,re.M)),len(re.findall(r"^\s*\{ t: '",s,re.M)),len(re.findall(r"\{ q: '",s)))
for i,p in enumerate(P):
  n=p['n'];N,e,q=p['c']=cnt(rd(n));nm,wh=ALL[n-1];print(nm,N,e,q)
  pv=P[i-1] if i else None;nx=P[i+1] if i+1<len(P) else None;c=p.get('calc')
  rail=[('story-sec','▶','故事（%d 個畫面）'%N),('sum','★','一張圖看完'),('say','句','學起來的句子')]+([('calc','✎',c[0])] if c else [])+[('ex-sec','例','圖片小卡'),('text-sec','📖','文字版'),('quiz-sec','?','簡單選擇題')]
  links=''.join('<a href="ch%d.html">%s</a>'%(x['n'],l%x['n']) for x,l in((pv,'← 第 %d 篇'),(nx,'第 %d 篇 →')) if x)+'<a href="index.html">全部篇章</a>'
  b=HEAD%('孫子兵法 第 %d 篇：%s'%(n,nm),p['sub'],'<link rel="stylesheet" href="../shared/story.css">\n')
  b+='<body data-subject="sunzi" data-look="clean">\n'+top('<a href="index.html">孫子兵法</a><span>›</span><b>第 %d 篇</b>'%n)+'''
<div class="shell">
  <nav class="rail" aria-label="章節導覽">
    <div class="rail-title">第 %d 篇</div>
    <ol>
%s
    </ol>
  </nav>

  <main>
    <div class="hero">
      <div class="eyebrow"><span class="part-tag">第 %d 篇</span>%s</div>
      <h1>%s：%s</h1>
      <p class="sub">%s</p>
    </div>

    <section class="sec" id="story-sec">
      <div class="eyebrow">Story mode · 點畫面或往左滑前進</div>
      <h2>%d 個畫面讀完這篇<span class="h2-en">THE STORY</span></h2>
      <div id="story"></div>
    </section>

    <section class="sec" id="sum">
      <div class="eyebrow">Summary · 複習看這裡</div>
      <h2>一張圖看完<span class="h2-en">AT A GLANCE</span></h2>
      <ol class="iv-map">
%s
      </ol>
      <div class="iv-do"><b>現在也用得上</b><ul>%s</ul></div>
      <p>名詞忘了就點：%s</p>
    </section>

    <section class="sec" id="say">
      <div class="eyebrow">Famous lines · 只要記這幾句</div>
      <h2>學起來的句子<span class="h2-en">FAMOUS LINES</span></h2>
      <ul class="sz-say">
%s
      </ul>
    </section>
'''%(n,'\n'.join('      <li><a href="#%s"><i>%s</i>%s</a></li>'%r for r in rail),n,p['en'],nm,wh,p['sub'],N,
 '\n'.join('        <li><span class="e">%s</span><b>%s</b>%s<p>%s</p></li>'%(a,x,'<span class="n">%s</span>'%y if y else '',z) for a,x,y,z in p['m']),
 ''.join('<li>%s</li>'%x for x in p['do']),'、'.join(map(tm,p['tms'])),'\n'.join('        <li><b>%s</b><span>%s</span></li>'%x for x in p['say']))
  if c:b+='''
    <section class="sec" id="calc">
      <div class="eyebrow">Try it · 換成你的事</div>
      <h2>%s<span class="h2-en">%s</span></h2>
      %s
    </section>
'''%c
  b+='''
    <section class="sec" id="ex-sec">
      <div class="eyebrow">Cards · 孫子舉的情況＋📜 後來的戰役</div>
      <h2>%d 張圖，各在說什麼<span class="h2-en">PICTURE CARDS</span></h2>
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

<script src="../shared/app.js"></script>
<script src="../shared/terms.js"></script>
<script src="../shared/story.js"></script>
<script src="../shared/live.js"></script>
<script src="../invest/assets/kit.js"></script>
<script src="../invest/assets/live-kit.js"></script>
<script src="assets/sunzi-kit.js"></script>
<script src="assets/ch%d-story.js"></script>
<script src="../shared/sync.js"></script>
<script src="../shared/annot.js"></script>
<script src="../shared/track.js"></script>
</body>
</html>
'''%(e,links,SRC,n)
  open(R+'ch%d.html'%n,'w').write(b)
by={p['n']:p for p in P}
def card(n):
  nm,wh=ALL[n-1]
  if n not in by:return '''    <div class="chap soon">
      <span class="chap-no">%d<em>%s</em></span>
      <span class="chap-body"><b>%s</b></span>
      <span class="chap-go">還沒做</span>
    </div>'''%(n,nm,wh)
  p=by[n];return '''    <a class="chap" href="ch%d.html">
      <span class="chap-no">%d<em>%s</em></span>
      <span class="chap-body">
        <b>%s</b>
        <span>%s</span>
        <span class="chap-tags"><i>▶ %d 個畫面</i><i>圖片小卡 %d 張</i><i>選擇題 %d 題</i></span>
      </span>
      <span class="chap-go">進入 →</span>
    </a>'''%(n,n,nm,wh,p['sub'],*p['c'])
b=HEAD%('孫子兵法','《孫子兵法》白話圖解故事：一篇一頁，用看的就懂。','')+'<body data-subject="sunzi">\n'+top('<b>孫子兵法</b>')+'''<div class="home">
  <div class="home-hero">
    <div class="eyebrow">The Art of War · 白話圖解</div>
    <h1>孫子兵法</h1>
    <p>不用讀古文。每篇照原書的順序，用會動的圖講給你聽，最後只記幾句名句。</p>
  </div>
  <dl class="progress">
    <div><dt>篇章</dt><dd>%d <small>／ 13 篇</small></dd></div>
    <div><dt>故事畫面</dt><dd>%d</dd></div>
    <div><dt>圖片小卡／選擇題</dt><dd>%d <small>張 ／ %d 題</small></dd></div>
  </dl>
  <div class="chapters mk-chaps">
    <a class="chap mk-card" href="mistakes.html" data-trk-skip>
      <span class="chap-no">📕<em>錯題本</em></span>
      <span class="chap-body"><b>錯題本</b><span>答錯的選擇題自動收集</span></span>
      <span class="chap-go">打開 →</span>
    </a>
  </div>
  <div class="chap-group">十三篇</div>
  <div class="chapters">
%s
  </div>
  %s
</div>
'''%(len(P),*[sum(p['c'][j] for p in P) for j in range(3)],'\n'.join(card(n) for n in range(1,14)),SRC)+THEME+'\n<script src="../shared/track.js"></script>\n</body>\n</html>\n'
open(R+'index.html','w').write(b)
m=open(B+'invest/mistakes.html').read().replace('投資','孫子兵法').replace('data-subject="invest"','data-subject="sunzi"').replace('<link rel="stylesheet" href="assets/invest.css">','<link rel="stylesheet" href="../invest/assets/invest.css">\n<link rel="stylesheet" href="assets/sunzi.css">').replace('<meta name="robots" content="noindex, nofollow">\n','')
m=re.sub(r"data-chs='.*?'","data-chs='[%s]'"%', '.join('[&quot;sunzi/ch%d&quot;, &quot;第 %d 篇 %s&quot;]'%(p['n'],p['n'],ALL[p['n']-1][0]) for p in P),m,flags=re.S)
open(R+'mistakes.html','w').write(m)
