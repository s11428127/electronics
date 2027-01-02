# 《A Little History of Economics》：產生 econ/*.html。新的一章：寫好 econ/assets/chN-story.js（Z.ch(章號, [每頁…])），在 TL 加時間線，重跑這支（每一頁、首頁、錯題本會自動更新）。
import re,os,json,subprocess,glob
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
CH=[('冷靜的頭，溫暖的心','Cool Heads and Warm Hearts'),('高飛的天鵝','The Soaring Swans'),('神的經濟','God’s Economy'),('去找黃金','Going for Gold'),('大自然的禮物','Nature’s Bounty'),('看不見的手','The Invisible Hand'),('穀物遇上鐵','Corn Meets Iron'),('理想的世界','An Ideal World'),('太多張嘴','Too Many Mouths'),
('全世界的工人','Workers of the World'),('剛剛好的平衡','A Perfect Balance'),('把太陽擋掉','Shut Out the Sun'),('戰爭的利潤','The Profits of War'),('吵人的小號手','The Noisy Trumpeter'),('可口可樂還是百事？','Coke or Pepsi?'),('有計畫的人','The Man With a Plan'),('炫耀你的錢','Flashing your Cash'),
('流進排水孔','Down the Plughole'),('一邊破壞，一邊創造','Creative Destruction'),('囚徒困境','The Prisoners’ Dilemma'),('政府的暴政','The Tyranny of Government'),('大推一把','The Big Push'),('什麼都能用經濟學','The Economics of Everything'),('長大','Growing Up'),('甜美的和諧','Sweet Harmony'),
('切成兩半的世界','A World in Two'),('把浴缸加滿','Fill Up the Bath'),('被小丑統治','Ruled by Clowns'),('錢的錯覺','Money Illusion'),('看見未來','Future Gazing'),('投機客來攻擊','Speculators on the Attack'),
('幫助弱的人','Saving the Underdog'),('你知道我，我知道你','Knowing Me, Knowing You'),('說好的，又反悔','Broken Promises'),('消失的女人','Missing Women'),('霧裡的腦袋','Minds in Fog'),
('真實世界的經濟學','Economics in the Real World'),('銀行家發瘋','Bankers Go Wild'),('天上的巨人','Giants in the Sky'),('為什麼要當經濟學家？','Why Be an Economist?')]
GRP=[('經濟學怎麼開始',1,9),('資本主義好不好',10,17),('大蕭條之後',18,25),('政府該不該管',26,31),('重新看「人」',32,36),('現在的世界',37,40)]
# 時間線（放在每章最後一頁）：章號 → (年代, 誰／什麼事, 說明)
TL={1:[('兩千多年前','古希臘人','economics 這個字從希臘文來，本來是「管好一個家」。→ 第 2 章'),('幾百年前','資本主義出現','東西開始用錢買賣，現在這種經濟學才跟著出生。'),('1885','馬歇爾（英國）','說經濟學家要有冷靜的頭、溫暖的心。→ 第 11 章'),('1932','羅賓斯（英國）','說經濟學就是研究「稀缺」。'),('2008','金融海嘯','大家罵經濟學家：怎麼沒看到？→ 第 38 章')],
2:[('一萬多年前','農業革命','學會種田、養動物，開始有村子。'),('西元前七世紀末','第一批硬幣','在利底亞（現在土耳其）。書上寫六世紀。'),('約前 428～347','柏拉圖','想像金、銀、銅三種人的完美國家。'),('前 384～322','亞里斯多德','說錢是一把尺，也說用錢生錢最不自然。'),('五世紀','西羅馬倒了','書和想法由修士保存。→ 第 3 章')],
3:[('354～430','奧古斯丁','可以有東西，不要愛上它。'),('五世紀後','貿易停了','大家縮回去自己種，慢慢變成封建制度。'),('約 1225～1274','阿奎那','公平的價錢、利息的罪。'),('十二世紀末','商人變聖人','兩百年前還說商人上不了天堂。'),('1253','「以神和利潤之名」','義大利公司帳本的第一行。')],
4:[('1400 年代末','西班牙、葡萄牙出海','到了美洲，黃金流進歐洲，很多人被殺。'),('1581','德瑞克封爵士','國王和商人是好朋友。'),('1600','英國東印度公司','大家合出錢出海。'),('1571～1641','湯瑪斯・孟','多賣給外國，黃金就會來。'),('1776','美國獨立','保證的客人跑了。同一年斯密出書。→ 第 6 章')],
5:[('1696','扣子大戰','巴黎禁止羊毛扣子。'),('1760','米拉波被關','因為寫了一本講稅的書。'),('1694～1774','奎內','第一個經濟學派、第一個經濟模型。'),('1789','法國大革命','被拔光的鵝，真的叫了。')],
6:[('1723～1790','亞當・斯密','現代經濟學的爸爸。'),('1776','《國富論》','寫了十年。同一年美國獨立。'),('十八世紀後半','工業革命開始','分工和機器，讓東西變多。→ 第 7 章')],
7:[('1772～1823','李嘉圖','從股票大賺，再來研究經濟。'),('1815','滑鐵盧','他借錢給英國打仗。同一年有了新的穀物法。'),('1819','彼得盧','曼徹斯特工人集會，被騎兵衝進去。'),('1846','穀物法取消','他死後 23 年。')],
8:[('1772～1837','傅立葉','想蓋法倫斯泰爾，人人做喜歡的工作。'),('1771～1858','歐文','新拉納克的好工廠。'),('1760～1825','聖西門','讓科學家和工業家來管。'),('1825','新和諧村','歐文去美國試，沒有成功。'),('1848','《共產黨宣言》','馬克思說他們太天真。→ 第 10 章')],
9:[('1766～1834','馬爾薩斯','人口比食物長得快。'),('1798','《人口論》','第一版沒有放名字。'),('1834','新濟貧法','要進濟貧院才有東西吃。'),('1843','《小氣財神》','狄更斯寫的史古基，就像在罵這種想法。'),('現在','世界八十多億人','人變多，也變得比較有錢。')]}
# 連到《持續買進》：頁 → (檔名, 按鈕文字)
INV={'1-2':('ch7','買股票的機會成本')}
# 用 node 讀 chN-story.js：把畫圖零件換成假的，只取每頁的標題、總整理、幕數
STUB="""
const fs=require('fs');const out=[];const f=()=>({});
const Z=new Proxy({V:(t,en,p,s)=>({t,s:s.length,c:s}),ch:(n,a)=>a.forEach(x=>{const sc=x.scenes();x.ex.forEach(e=>{if(!sc.some(v=>v.t===e[1]))throw new Error(x.id+' 例子找不到畫面：'+e[1])});out.push(Object.assign({},x,{ch:n,c:[sc.length,x.ex.length,x.quiz.length],scenes:sc.map(v=>v.t)}))})},{get:(o,k)=>k in o?o[k]:f});
global.window={__EC:Z};for(const p of process.argv.slice(1))eval(fs.readFileSync(p,'utf8'));console.log(JSON.stringify(out));"""
FS=sorted(glob.glob(R+'assets/ch*-story.js'),key=lambda p:int(re.search(r'ch(\d+)-',p).group(1)))
P=json.loads(subprocess.run(['node','-e',STUB]+FS,check=True,capture_output=True,text=True).stdout)
EN={}
for p in [B+'shared/terms.js',B+'invest/assets/kit.js',B+'sunzi/assets/sunzi-kit.js',B+'logic/assets/logic-kit.js',R+'assets/econ-kit.js']:
  for k,e in re.findall(r"^\s*'([^']+)': \{ zh: '[^']*', en: '([^']*)'",open(p).read(),re.M):EN[k]=e
TIME='''    <section class="sec" id="time">
      <div class="eyebrow">Timeline · 誰在什麼時候</div>
      <h2>時間線<span class="h2-en">WHEN IT HAPPENED</span></h2>
      <ol class="ec-tl">
%s
      </ol>
    </section>

'''
tm=lambda w:'<button class="tm" data-t="%s">%s</button>'%(w,w)
for k,p in enumerate(P):
  i=p['id'];n=p['ch'];nm,en=CH[n-1];N,e,q=p['c'];same=[x for x in P if x['ch']==n];last=p is same[-1]
  for w in p['tms']:assert w in EN,(i,'名詞沒寫',w)
  rail=[('story-sec','▶','故事（%d 個畫面）'%N),('sum','★','一張圖看完')]+([('time','🕰','時間線')] if last else [])+[('ex-sec','例','例子小卡'),('text-sec','📖','文字版'),('quiz-sec','?','簡單選擇題')]
  links=''.join('<a href="c%s.html">%s</a>'%(x['id'],f%x['id']) for x,f in ((P[k-1] if k else None,'← %s'),(P[k+1] if k+1<len(P) else None,'%s →')) if x)+'<a href="index.html">全部章節</a>'
  part=next('第 %d 段　%s'%(j,g[0]) for j,g in enumerate(GRP,1) if g[1]<=n<=g[2])
  b=HEAD%('經濟學小史 %s：%s'%(i,p['t']),p['sub'],'<link rel="stylesheet" href="../shared/story.css">\n')+'<body data-subject="econ" data-look="clean" data-sec="%s">\n'%i+top('<a href="index.html">經濟學小史</a><span>›</span><b>%s</b>'%i)+'''
<div class="shell">
  <nav class="rail" aria-label="章節導覽">
    <div class="rail-title">%s</div>
    <ol>
%s
    </ol>
  </nav>

  <main>
    <div class="hero">
      <div class="eyebrow"><span class="part-tag">%s</span>第 %d 章　%s · %s</div>
      <h1>%s</h1>
      <p class="sub">%s</p>
    </div>

    <section class="sec" id="story-sec">
      <div class="eyebrow">Story mode · 點畫面或往左滑前進</div>
      <h2>%d 個畫面讀完這頁<span class="h2-en">THE STORY</span></h2>
      <div class="ec-parts">%s</div>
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

%s    <section class="sec" id="ex-sec">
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

'''%(i,'\n'.join('      <li><a href="#%s"><i>%s</i>%s</a></li>'%r for r in rail),part,n,nm,en,p['t'],p['sub'],N,
  ''.join('<a class="btn%s" href="c%s.html"><i>%s</i>%s</a>'%(' on' if x is p else '',x['id'],x['id'],x['t']) for x in same),
  '\n'.join('        <li><span class="e">%s</span><b>%s</b>%s%s</li>'%(a,x,'<span class="n">%s</span>'%y if y else '','<p>%s</p>'%z if z else '') for a,x,y,z in p['m']),
  ''.join('<li>%s</li>'%x for x in p['do']),''.join('<li>%s<small>%s</small></li>'%(tm(a),EN[a]) for a in p['tms']),
  '\n      <div class="lec-links"><a href="../invest/%s.html">📈 連到《持續買進》：%s</a></div>'%INV[i] if i in INV else '',
  TIME%'\n'.join('        <li><span class="yr">%s</span><b>%s</b><p>%s</p></li>'%x for x in TL[n]) if last else '',e,links,SRC)
  b+='\n'.join('<script src="%s"></script>'%s for s in ['../shared/app.js','../shared/terms.js','../shared/story.js','../shared/live.js','../invest/assets/kit.js','../invest/assets/live-kit.js','../sunzi/assets/sunzi-kit.js','../logic/assets/logic-kit.js','assets/econ-kit.js','assets/ch%d-story.js'%n,'../shared/sync.js','../shared/annot.js','../shared/track.js'])+'\n</body>\n</html>\n'
  open(R+'c%s.html'%i,'w').write(b)
print('頁',len(P),'幕',sum(p['c'][0] for p in P),' '.join('%s:%d'%(p['id'],p['c'][0]) for p in P))
# 第 1 章舊網址轉到新的第一頁
open(R+'ch1.html','w').write('<!DOCTYPE html>\n<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=c1-1.html"><title>經濟學小史</title></head><body><a href="c1-1.html">第 1 章搬到這裡</a></body></html>\n')
def card(n):
  nm,en=CH[n-1];ps=[p for p in P if p['ch']==n]
  if not ps:return '''    <div class="ec-ch soon"><b>第 %d 章　%s</b><span>還沒做</span></div>'''%(n,nm)
  return '''    <details class="ec-ch"><summary><b>第 %d 章　%s</b><span>%s · %d 頁</span></summary>
      <div class="chapters">
%s
      </div>
    </details>'''%(n,nm,en,len(ps),'\n'.join('''    <a class="chap" href="c%s.html">
      <span class="chap-no">%s</span>
      <span class="chap-body">
        <b>%s</b>
        <span>%s</span>
        <span class="chap-tags"><i>▶ %d 個畫面</i><i>例子 %d 個</i><i>選擇題 %d 題</i></span>
      </span>
      <span class="chap-go">進入 →</span>
    </a>'''%((p['id'],p['id'],p['t'],p['sub'])+tuple(p['c'])) for p in ps))
body=''.join('  <div class="chap-group">第 %d 段　%s</div>\n  <div class="ec-chs">\n%s\n  </div>\n'%(i,t,'\n'.join(map(card,range(a,z+1)))) for i,(t,a,z) in enumerate(GRP,1))
b=HEAD%('經濟學小史','A Little History of Economics 讀書筆記：一章切成幾個短頁，全中文，用會動的圖講。','')+'<body data-subject="econ">\n'+top('<b>經濟學小史</b>')+'''<div class="home">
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
'''%((len({p['ch'] for p in P}),len(CH))+tuple(sum(p['c'][j] for p in P) for j in range(3))+(body,SRC))+THEME+'\n<script src="../shared/track.js"></script>\n</body>\n</html>\n'
open(R+'index.html','w').write(b)
m=open(B+'logic/mistakes.html').read().replace('底層邏輯','經濟學小史').replace('data-subject="logic"','data-subject="econ"').replace('assets/logic.css','assets/econ.css')
m=re.sub(r"data-chs='.*?'",lambda _:"data-chs='[%s]'"%', '.join('[&quot;econ/c%s&quot;, &quot;%s %s&quot;]'%(p['id'],p['id'],p['t']) for p in P),m,flags=re.S)
open(R+'mistakes.html','w').write(m)
