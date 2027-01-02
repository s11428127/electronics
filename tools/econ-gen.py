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
('全世界的工人','Workers of the World'),('剛剛好的平衡','A Perfect Balance'),('把太陽擋掉','Shut Out the Sun'),('戰爭的利潤','The Profits of War'),('吵人的喇叭手','The Noisy Trumpeter'),('可口可樂還是百事？','Coke or Pepsi?'),('有計畫的人','The Man With a Plan'),('炫耀你的錢','Flashing your Cash'),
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
9:[('1766～1834','馬爾薩斯','人口比食物長得快。'),('1798','《人口論》','第一版沒有放名字。'),('1834','新濟貧法','要進濟貧院才有東西吃。'),('1843','《小氣財神》','狄更斯寫的史古基，就像在罵這種想法。'),('現在','世界八十多億人','人變多，也變得比較有錢。')],
10:[('1818～1883','馬克思','哲學家、經濟學家、革命家。'),('1848','《共產黨宣言》','同一年，巴黎趕走國王。'),('1867','《資本論》第一冊','大約寫了二十年。'),('1917','俄國革命','第一個共產國家，可是還在種田。'),('二十世紀初','開始有失業的錢','法國、丹麥等國家。')],
11:[('1835～1882','傑文斯','邊際效用：第二十顆太妃糖。'),('1842～1924','馬歇爾','需求、供給、均衡，在阿爾卑斯山想的。'),('十九世紀末','新古典經濟學','主角換成「理性經濟人」。')],
12:[('1789～1846','李斯特','幼稚產業要先保護。'),('1819','李嘉圖的書在美國出版','傑佛遜不喜歡它。'),('1840 年代','英國取消穀物法','同時，巴斯夏寫了蠟燭工廠的信（1845）。'),('十九世紀中','鴉片戰爭','中國被逼開放市場。'),('1880 年代','方法大戰','看事實，還是靠推理？')],
13:[('1858～1940','霍布森','錢太集中 → 存太多 → 搶殖民地。'),('1870～1924','列寧','戰爭是資本主義逼出來的。'),('1899','英國去南非打仗','那裡有金礦。'),('1914','第一次世界大戰','歐洲帝國占了三分之一的陸地。'),('1916','《帝國主義》','列寧寫的。'),('1917','俄國革命','後來變成蘇聯。')],
14:[('1877～1959','皮古','外部性、課稅和補貼。'),('1911','標準石油被拆開','最常見的說法是 34 家。'),('2000～2001','微軟','差點被切兩半，最後和解。')],
15:[('1903～1983','羅賓遜','不完全競爭、買方獨占。'),('1899～1967','張伯倫','壟斷性競爭。'),('1933','兩本書差幾個月出版','一個在英國劍橋，一個在美國劍橋。'),('2009','第一位女生得經濟學獎','歐斯壯。之後是 2019 杜芙洛、2023 戈丁。')],
16:[('1920','米塞斯的文章','沒有價錢，就算不出來。'),('1930 年代初','第一個五年計畫','很多目標沒做到，幾百萬人餓死。'),('1930 年代','蘭格、勒納','用方程式算價錢。'),('1940','米塞斯到美國','躲納粹。'),('1950 年代','三分之一的人','住在共產國家。')],
17:[('1857～1929','韋伯倫','炫耀性消費、有閒階級。'),('1865','美國南北戰爭結束','工業開始衝。'),('十九世紀末','鍍金時代','美國贏過英國。'),('1899','《有閒階級論》','他最有名的書。'),('1929/10','股市大崩盤','他幾個月前過世。→ 第 18 章')],
18:[('1920 年代末','美國很有錢','洗衣機、房子、鐵路。'),('1929','股市大崩盤','接著大蕭條。'),('1932','〈給我一毛錢〉','那年很紅的歌。'),('1933','1300 萬人失業','四個工人就有一個。'),('1936','凱因斯的《一般理論》','經濟不會自己站起來。（書名和年份我補的）')],
19:[('1883～1950','熊彼得','跟凱因斯同一年出生。'),('1924','他的銀行投資垮了','還債還了好多年。'),('1942','《資本主義、社會主義與民主》','創造性破壞。（年份我補的）'),('2025','諾貝爾經濟學獎','頒給用數學寫出「創造性破壞」的人。')],
20:[('1903～1957','馮紐曼','開創賽局理論。'),('1950','納許均衡、囚徒困境','同一年出現。'),('1964','《奇愛博士》','笑核彈的電影。'),('1994','納許得諾貝爾獎','生病幾十年後回來。')],
21:[('1899～1992','海耶克','怕政府管太多。'),('1942','貝佛里奇報告','大家排隊買。（年份我補的）'),('1944','《通往奴役之路》','警告大家。（年份我補的）'),('1945','邱吉爾在廣播提到它','選舉前。')],
22:[('1915～1991','路易斯','雙元經濟，1979 諾貝爾獎。'),('1957/3/6','迦納獨立','半夜十二點。'),('1961','朴正熙上台','韓國開始衝。'),('1960～90 年代','亞洲四小龍','韓國、新加坡、台灣、香港。'),('1980 年代','改成靠市場','民營化，也沒有全成功。')],
23:[('1930～2014','貝克','什麼都能用經濟學看。'),('1950 年代','研究歧視','同事都嚇到。'),('二十世紀','小孩越生越少','因為時間變貴。')],
24:[('1924～2023','梭羅','長期要靠技術。'),('1950～1973 左右','黃金年代','歐洲追上美國。'),('1990 年代','羅默的新成長理論','點子用不完。'),('2018','羅默得諾貝爾獎','我補的。')],
25:[('1834～1910','瓦爾拉斯','把全部市場寫成算式。'),('1848～1923','帕雷托','有人變好、沒人變差。'),('1954','阿羅和德布魯的證明','市場真的會停住。'),('1972、1983','兩人分別得獎','阿羅先，德布魯後。')],
26:[('1928','哥倫比亞香蕉工人罷工','軍隊開槍。'),('1956','82 人坐船去古巴','卡斯楚和切・格瓦拉。'),('1959','古巴革命成功','800 人打贏 3 萬人。'),('1967','切・格瓦拉被殺','在玻利維亞。'),('1970 年代','智利轉回自由市場','芝加哥男孩。')],
27:[('1936','《一般理論》','難懂的天才書。'),('1946','美國立法','政府要讓大家有工作。'),('1964','詹森減稅','甘迺迪的計畫。'),('1971','尼克森：我也是凱因斯派','快要換人了。')],
28:[('1863','林肯的蓋茨堡演講','民有、民治、民享。'),('1920～30 年代','芝加哥市長大比爾','去找會爬樹的魚。'),('1919～2013','布坎南','公共選擇。'),('1986','布坎南得諾貝爾獎','年份我補的。')],
29:[('1912～2006','傅利曼','錢最重要。'),('1976','傅利曼得諾貝爾獎','有人當場抗議。'),('1978～79','不滿的冬天','英國到處罷工。'),('1979','柴契爾當首相','接著美國雷根。'),('1981','364 個經濟學家寫信','罵英國政府。')],
30:[('1961','穆斯的文章','一開始沒人理。'),('1970 年代','理性預期紅了','盧卡斯說政府騙不了人。'),('1995','盧卡斯得諾貝爾獎','我補的。'),('2013','法馬得諾貝爾獎','我補的。')],
31:[('1976','墨西哥披索大跌','釘了 22 年。'),('1992/9/16','黑色星期三','英鎊守不住。'),('1997','亞洲金融風暴','從泰國開始。'),('2006','馬哈地和索羅斯和好','我查到的。')]}
# 連到《持續買進》：頁 → (檔名, 按鈕文字)
INV={'1-2':('ch7','買股票的機會成本'),'23-4':('ch10','你自己就是最大的資產'),'29-3':('ch10','通膨會吃掉你的錢'),'29-4':('ch10','通膨會吃掉你的錢'),'30-3':('ch12','為什麼你不該買個股？'),'31-1':('ch11','你應該投資什麼？'),'31-4':('ch17','如何在危機時期買進？')}
# 「書上說／我查到」對照（使用者 1/2：「書上跟查到的不一樣，可以寫，我覺得很好」）：頁 → [(書上說, 我查到, 來源名, 網址)…]。每一條都要真的查過、附來源
DIFF={
'1-1':[('5 歲以下的小孩，很多活不下來','全世界有變好：1990 年每 100 個有 9.4 個，2024 年剩 3.7 個','聯合國兒童基金會','https://data.unicef.org/resources/levels-and-trends-in-child-mortality-2024/')],
'1-3':[('拿東芝當例子，買它的股票就是小老闆','東芝 2023 年 12 月已經下市，現在買不到它的股票了','Inquirer 新聞','https://business.inquirer.net/437962/toshiba-delisted-after-74-years-faces-future-with-new-owners')],
'2-3':[('第一批硬幣在西元前六世紀','考古多半說七世紀末就有了','薩迪斯考古隊','https://sardisexpedition.org/en/essays/latw-kroll-coins-of-sardis')],
'7-1':[('李嘉圖靠滑鐵盧，一個晚上變超有錢','學者查舊帳本：他是慢慢賺來的，1813 年賺更多','劍橋經濟學期刊 2024','https://ideas.repec.org/a/oup/cambje/v48y2024i2p187-212..html')],
'8-2':[('傅立葉說人會長出有眼睛的尾巴','那一段是他死後才印出來的，也有人說他在開玩笑','Public Domain Review','https://publicdomainreview.org/2019/05/01/get-thee-to-a-phalanstery-or-how-fourier-can-still-teach-us-to-make-lemonade/')],
'9-3':[('「沉悶的科學」是在說馬爾薩斯那種想法','這個外號第一次出現，是在卡萊爾 1849 年談奴隸的文章','Econlib','https://www.econlib.org/library/Columns/LevyPeartdismal.html')],
'11-1':[('傑文斯是第一個念經濟學學位的有名經濟學家','他先念化學和植物，後來的碩士是邏輯、哲學和政治經濟學一起考的','史丹佛哲學百科','https://plato.stanford.edu/archives/sum2011/entries/william-jevons/')],
'12-1':[('「一個經濟學家」寫了蠟燭工廠的信','他叫巴斯夏，1845 年寫的','Cato 研究所','https://www.cato.org/blog/draft-bastiat')],
'12-2':[('傑佛遜想擋住李嘉圖的書在美國出版','他寫信給書商，說這本書推理很混濁；書商 1819 年還是印了','美國國家檔案館：傑佛遜的信','https://founders.archives.gov/documents/Jefferson/03-13-02-0513')],
'13-3':[('英國跟「南非」打仗','那時候還沒有南非這個國家，是跟兩個波耳人的共和國打；1910 年才合成南非','World History Encyclopedia','https://www.worldhistory.org/Boer_War/')],
'13-4':[('列寧變裝溜回俄國','1917 年 4 月他是坐火車回去的；變裝是後來躲去芬蘭、秋天再回來的時候','史密森尼雜誌','https://www.smithsonianmag.com/travel/vladimir-lenin-return-journey-russia-changed-world-forever-180962127/')],
'14-4':[('標準石油拆成「幾十家」','1911 年，最常見的說法是 34 家（也有人算 33 或 38）','Merriam-Webster 法律詞典','https://www.merriam-webster.com/legal/Standard%20Oil%20Co.%20of%20New%20Jersey%20v.%20United%20States'),('法院限制微軟怎麼賣東西','2000 年本來要切成兩家，2001 年上級法院取消，最後和解','PBS 新聞','https://www.pbs.org/newshour/politics/law-jan-june01-microsoft_06-28')],
'15-3':[('第一位女生得獎是 2009 年','後來又有 2019 杜芙洛、2023 戈丁，到 2026 年一共三位','諾貝爾獎官網','https://www.nobelprize.org/prizes/facts/facts-on-the-prize-in-economic-sciences')],
'16-1':[('共產國家，大家拿一樣多','史達林 1931 年就公開罵「薪水一樣」，有技術的、做得多的拿比較多','史達林 1931 年演講','https://www.marxists.org/reference/archive/stalin/works/1931/06/23.htm')],
'17-1':[('韋伯倫是站在外面看的孤單外人','新的研究說，他在大學圈子裡很深','洛杉磯書評','https://dev.lareviewofbooks.org/article/imagining-a-different-economy')],
'18-1':[('凱因斯說「我顯然比考官更懂經濟」','意思一樣，但報紙訃聞寫的字不同；他那次總成績是第二名','聖安德魯斯大學數學史','https://mathshistory.st-andrews.ac.uk/Biographies/Keynes/')],
'19-1':[('他說三個願望只做到兩個，馬騎得不順','有的版本說，他從來不講是哪一個沒做到','哈佛雜誌','https://www.harvardmagazine.com/2007/07/entrepreneurs-evangelist-html')],
'19-2':[('（書是 2017 年寫的）','2025 年諾貝爾經濟學獎，一半頒給把「創造性破壞」寫成數學的阿吉翁和豪伊特','諾貝爾獎官網','https://www.nobelprize.org/prizes/economic-sciences/2025/press-release/')],
'20-2':[('囚徒困境是 RAND 的數學家發明的','遊戲是佛拉德和德瑞希爾在 1950 年想的；「關幾年」的故事是塔克編的','史丹佛哲學百科','https://plato.stanford.edu/entries/prisoner-dilemma/')],
'21-1':[('兩個人一起在教堂屋頂守夜','這故事很多書都寫，可是我找不到當時的日記或信可以證明','Marginal Revolution','https://marginalrevolution.com/marginalrevolution/2021/05/hayek-and-keynes-bomb-throwers.html')],
'22-1':[('迦納是第一個獨立的非洲黑人殖民地','蘇丹 1956 年 1 月 1 日就獨立了；多半的人說迦納是撒哈拉以南第一個，看蘇丹算不算','HistoryCentral','https://historycentral.com/Africa/SudanIndep.html')],
'22-3':[('沃爾特湖是世界最大的人工湖','面積最大；水量最多的是卡里巴湖','維基百科：沃爾特湖','https://en.wikipedia.org/wiki/Lake_Volta')],
'23-1':[('貝克趕著去開一個重要的會','他自己在諾貝爾演講說，是去幫學生口試','貝克 1992 年諾貝爾演講稿','https://business.baylor.edu/scott_cunningham/teaching/microeconomics/becker-1992.pdf')],
'24-1':[('梭羅還在世（書是 2017 年寫的）','他 2023 年 12 月過世，99 歲','麻省理工學院','https://economics.mit.edu/news/institute-professor-emeritus-robert-solow-pathbreaking-economist-dies-age-99')],
'25-2':[('阿羅還在世（書是 2017 年寫的）','他 2017 年 2 月 21 日過世，95 歲','維基百科：阿羅','https://en.wikipedia.org/wiki/Kenneth_Arrow')],
'25-3':[('阿羅和德布魯證明了均衡存在','同一年，麥肯齊也自己證出來，可是比較少人記得','維基百科：麥肯齊','https://en.wikipedia.org/wiki/Lionel_W._McKenzie')],
'26-2':[('古巴四分之三的農地是外國公司的','有人也這樣寫；但一位哈瓦那大學學者算的是：九家美國公司，占甘蔗田的 46%','古巴農業論文（1972）','https://ageconsearch.umn.edu/record/264302/files/wiae-1972-10.pdf')],
'27-4':[('尼克森說「我現在是凱因斯派」','是電視訪問結束後，私下跟記者說的。很多人記成「我們現在都是凱因斯派」，那句其實出自傅利曼，而且他後面還有一句','Club Troppo 查證文','https://clubtroppo.com.au/2009/02/15/pedantic-fact-checking-did-nixon-really-say-we-are-keynesians-now/')],
'28-1':[('市長辦探險隊去南太平洋找魚','船只開到美國的紐奧良，就沒有再走了','維基百科：大比爾・湯普森','https://en.wikipedia.org/wiki/William_Hale_Thompson')],
'29-1':[('利物浦的過世者，被墓園拒收','罷工的只有大約 56 人，市政府租了一間空工廠先放著','Burials & Beyond','https://burialsandbeyond.com/2020/03/30/crisis-what-crisis-the-gravediggers-strike-of-1979/')],
'30-3':[('報紙請一隻猩猩選股票','我找不到這隻猩猩的報導；倒是找到 2012 年英國的貓咪奧蘭多，賺得比專家多','KUNC 新聞','https://www.kunc.org/2013-01-14/cat-beats-investors-in-stock-market-challenge')],
'30-4':[('盧卡斯還在世（書是 2017 年寫的）','他 2023 年 5 月 15 日過世，85 歲','芝加哥大學','https://news.uchicago.edu/story/robert-e-lucas-jr-nobel-laureate-and-pioneering-economist-1937-2023')],
'31-3':[('利率升到 15%','15% 只是宣布，沒有真的用到；當晚就改回 12%，隔天回到 10%','MoneyWeek','https://moneyweek.com/408262/16-september-1992-sterling-crashes-out-of-the-erm-on-black-wednesday'),('索羅斯賺了 10 億英鎊','我查到的多半寫 10 億美元，比英鎊少','Economics Help','https://www.economicshelp.org/blog/217470/economics/how-soros-broke-bank-of-england-and-effect-on-economy/')],
'31-4':[('馬哈地和索羅斯互罵','2006 年他們見面和好，馬哈地說風暴不是索羅斯害的','馬來西亞《星報》','https://www.thestar.com.my/news/nation/2006/12/16/dr-m-clears-soros-of-97-crisis')],
'17-4':[('德魯用手帕騙大家，拿下鐵路','找不到可靠的來源；確定的是他那邊一直多印股票，范德比爾特虧了一大筆','維基百科：德魯','https://en.wikipedia.org/wiki/Daniel_Drew'),('范德比爾特說「法律關我什麼事」','常被引用，但我找不到當時的紀錄','Wikiquote','https://en.wikiquote.org/wiki/Cornelius_Vanderbilt')]}
REF=lambda i:'''    <section class="sec" id="ref">
      <div class="eyebrow">Fact check · 我查過的</div>
      <h2>書上說，和我查到<span class="h2-en">BOOK VS. CHECKED</span></h2>
%s
    </section>

'''%'\n'.join('      <div class="ec-df"><p class="a"><i>📖 書上說</i>%s</p><p class="b"><i>🔍 我查到</i>%s</p><a href="%s" target="_blank" rel="noopener">出處：%s</a></div>'%(a,b,u,n) for a,b,n,u in DIFF[i]) if i in DIFF else ''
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
assert set(DIFF)<={p['id'] for p in P},set(DIFF)-{p['id'] for p in P}
for k,p in enumerate(P):
  i=p['id'];n=p['ch'];nm,en=CH[n-1];N,e,q=p['c'];same=[x for x in P if x['ch']==n];last=p is same[-1]
  for w in p['tms']:assert w in EN,(i,'名詞沒寫',w)
  rail=[('story-sec','▶','故事（%d 個畫面）'%N),('sum','★','一張圖看完')]+([('time','🕰','時間線')] if last else [])+([('ref','🔍','書上說／我查到')] if i in DIFF else [])+[('ex-sec','例','例子小卡'),('text-sec','📖','文字版'),('quiz-sec','?','簡單選擇題')]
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
  (TIME%'\n'.join('        <li><span class="yr">%s</span><b>%s</b><p>%s</p></li>'%x for x in TL[n]) if last else '')+REF(i),e,links,SRC)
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
