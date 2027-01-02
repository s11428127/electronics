# 《原子習慣》：產生 habits/*.html。資料在 tools/habits-data.py，劇本在 habits/assets/chN-story.js；改完重跑這支（首頁、錯題本會自動更新）。
import re,os
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';R=B+'habits/'
HEAD=re.search(r"HEAD='''(.*?)'''",open(B+'tools/invest-gen.py').read(),re.S).group(1).replace('<link rel="stylesheet" href="assets/invest.css">','<link rel="stylesheet" href="../invest/assets/invest.css">\n<link rel="stylesheet" href="assets/habits.css">')
THEME=re.search(r"<script>\n\(function \(\) \{\n  var btn.*?</script>",open(B+'circuits/mistakes.html').read(),re.S).group(0)
SRC='<p class="iv-src">讀 <i>Atomic Habits</i>（《原子習慣》，James Clear 著）英文版的個人讀書筆記。文字用自己的話重寫，圖是重畫的；標「我補的／我舉的例子」的書裡沒有。要看完整內容請讀原書。</p>'
tm=lambda w:'<button class="tm" data-t="%s">%s</button>'%(w,w)
def top(n):return '''<div class="topbar">
  <div class="topbar-in">
    <nav class="crumbs" aria-label="所在位置"><a href="../index.html">主頁</a><span>›</span>%s</nav>
    <span class="spacer"></span>
    <button class="btn" id="theme-btn" type="button" aria-label="切換明暗主題">明 / 暗</button>
  </div>
</div>
'''%n
# TOC、LAWS、P 在 habits-data.py
exec(open(B+'tools/habits-data.py').read())
NAME={'ch%d'%n:('第 %d 章'%n,nm,pg,part) for n,nm,pg,part in TOC}
ORDER=list(NAME)
def cnt(i):
  s=open(R+'assets/%s-story.js'%i).read();return len(re.findall(r'^V\(',s,re.M)),len(re.findall(r"^\s*\{ t: '",s,re.M)),len(re.findall(r"\{ q: '",s))
P.sort(key=lambda p:ORDER.index(p['id']))
for k,p in enumerate(P):
  i=p['id'];no,nm,pg,part=NAME[i];N,e,q=p['c']=cnt(i);print(i,N,e,q)
  rail=[('story-sec','▶','故事（%d 個畫面）'%N),('sum','★','一張圖看完'),('ex-sec','例','例子小卡'),('text-sec','📖','文字版'),('quiz-sec','?','簡單選擇題'),('do-sec','☑','這禮拜就做')]
  links=''.join('<a href="%s.html">%s</a>'%(x['id'],f%NAME[x['id']][0]) for x,f in ((P[k-1] if k else None,'← %s'),(P[k+1] if k+1<len(P) else None,'%s →')) if x)+'<a href="index.html">全部章節</a>'
  b=HEAD%('原子習慣 %s：%s'%(no,nm),p['sub'],'<link rel="stylesheet" href="../shared/story.css">\n')+'<body data-subject="habits" data-look="clean">\n'+top('<a href="index.html">原子習慣</a><span>›</span><b>%s</b>'%no)+'''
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
      <h2>%d 個畫面讀完這章<span class="h2-en">THE STORY</span></h2>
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
    </section>

    <section class="sec" id="do-sec">
      <div class="eyebrow">Do it · 我舉的例子</div>
      <h2>這禮拜就做<span class="h2-en">TRY IT</span></h2>
      <p>做到了就點一下打勾，會記下日期。再點一次可以取消。</p>
      <ul class="hb-do">%s</ul>
      <div class="lec-links">%s</div>
      %s
    </section>
  </main>
</div>

'''%(no,'\n'.join('      <li><a href="#%s"><i>%s</i>%s</a></li>'%r for r in rail),part,pg,p['en'],nm,p['sub'],N,
  '\n'.join('        <li><span class="e">%s</span><b>%s</b>%s%s</li>'%(a,x,'<span class="n">%s</span>'%y if y else '','<p>%s</p>'%z if z else '') for a,x,y,z in p['m']),
  ''.join('<li>%s</li>'%x for x in p['do']),'、'.join(map(tm,p['tms'])),e,''.join('<li><button type="button" data-id="%s-%d" aria-pressed="false"><i>✓</i><span>%s</span><small>還沒做</small></button></li>'%(i,j,x) for j,x in enumerate(p['todo'],1)),links,SRC)
  b+='\n'.join('<script src="%s"></script>'%s for s in ['../shared/app.js','../shared/terms.js','../shared/story.js','../shared/live.js','../invest/assets/kit.js','../invest/assets/live-kit.js','../sunzi/assets/sunzi-kit.js','../logic/assets/logic-kit.js','assets/habits-kit.js','assets/%s-story.js'%i,'../shared/sync.js','assets/do.js','../shared/annot.js','../shared/track.js'])+'\n</body>\n</html>\n'
  open(R+i+'.html','w').write(b)
by={p['id']:p for p in P}
def card(i):
  no,nm,pg,part=NAME[i]
  if i not in by:return '''    <div class="chap soon">
      <span class="chap-no">%s<em>p.%d</em></span>
      <span class="chap-body"><b>%s</b></span>
      <span class="chap-go">還沒做</span>
    </div>'''%(no,pg,nm)
  p=by[i];return '''    <a class="chap" href="%s.html">
      <span class="chap-no">%s<em>p.%d</em></span>
      <span class="chap-body">
        <b>%s</b>
        <span>%s</span>
        <span class="chap-tags"><i>▶ %d 個畫面</i><i>例子 %d 個</i><i>選擇題 %d 題</i><i class="hb-n" data-ch="%s" data-all="%d">☐ 任務</i></span>
      </span>
      <span class="chap-go">進入 →</span>
    </a>'''%((i,no,pg,nm,p['sub'])+p['c']+(i,len(p['todo'])))
grp=lambda t,ids:'  <div class="chap-group">%s</div>\n  <div class="chapters">\n%s\n  </div>\n'%(t,'\n'.join(map(card,ids)))
body=LAWS+''.join(grp(g,[i for i in ORDER if NAME[i][3]==g]) for g in dict.fromkeys(v[3] for v in NAME.values()))
b=HEAD%('原子習慣','《原子習慣》讀書筆記：一章一頁，用會動的圖講。','')+'<body data-subject="habits">\n'+top('<b>原子習慣</b>')+'''<div class="home">
  <div class="home-hero">
    <div class="eyebrow">Atomic Habits · James Clear · 讀書筆記</div>
    <h1>原子習慣</h1>
    <p>每天好一點點，久了差很多。每章照書的順序，用會動的圖講一遍，最後給你一個這禮拜就能做的小任務。</p>
  </div>
  <dl class="progress">
    <div><dt>章節</dt><dd>%d <small>／ %d 章</small></dd></div>
    <div><dt>故事畫面</dt><dd>%d</dd></div>
    <div><dt>例子／選擇題</dt><dd>%d <small>個 ／ %d 題</small></dd></div>
    <div><dt>做到的任務</dt><dd><span id="hb-total">0</span> <small>／ %d 個</small></dd></div>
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
'''%((len(P),len(ORDER))+tuple(sum(p['c'][j] for p in P) for j in range(3))+(sum(len(p['todo']) for p in P),body,SRC))+THEME+'\n<script src="../shared/sync.js"></script>\n<script src="assets/do.js"></script>\n<script src="../shared/track.js"></script>\n</body>\n</html>\n'
open(R+'index.html','w').write(b)
m=open(B+'invest/mistakes.html').read().replace('投資','原子習慣').replace('data-subject="invest"','data-subject="habits"').replace('<link rel="stylesheet" href="assets/invest.css">','<link rel="stylesheet" href="../invest/assets/invest.css">\n<link rel="stylesheet" href="assets/habits.css">')
m=re.sub(r"data-chs='.*?'",lambda _:"data-chs='[%s]'"%', '.join('[&quot;habits/%s&quot;, &quot;%s %s&quot;]'%(p['id'],NAME[p['id']][0],NAME[p['id']][1]) for p in P),m,flags=re.S)
open(R+'mistakes.html','w').write(m)
