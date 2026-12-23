# 電子學：考試分段、名詞圖鑑、考前複習頁、作業（HW）的做法

> 從 `CLAUDE.md` 原文搬過來（12/20 精簡），內容沒有刪改。規則的摘要與目錄在 `CLAUDE.md`。

## 電子學名詞圖鑑（10/27 起，通用版）

- `shared/tpic.js`（`__TPIC`）：`__TPIC.add(cards, sets, figs)`；cards = `{ key: { t, en, plain, rel, svg } }`（svg 是 viewBox 0 0 640 300 的內容），頁面 `<div class="tpic" data-set="e16"></div>`，故事用 `__TPIC.scenes([key…])`，第三個參數把 `terms.js` 名詞對到卡片（彈窗附圖）。
- 電子學卡片在 `electronics/assets/diode-terms.js`（set `e16` = CH1 PART 6、`e17` = CH1 PART 7、`e21` = CH2 PART 1），要先載 story.js、`ch1-part5-kit.js`、`tpic.js`。新章節把新名詞加一張卡、新 set。
- **電子學期中考 2（11/9）**：範圍 CH1 PART 4 §02 ～ CH2 PART 1；每節都有 8 題觀念填充（PART 4 每節再加 7 題「英文先＋計算」：item 寫 `zh`（中文翻譯，hw.js 收進「中文翻譯」按鈕）、`calc: true`；使用者 11/1 要求之後加碼題都英文先）；**11/6 改：老師說只有計算題英文，選擇／填充題一律中文** → hw.js `zhFirst` 會把有 `zh` 的填充題自動改成中文先（選項只留中文半邊，英文收進「English」），新題目還是可以照舊寫 `q` 英文＋`zh` 中文（`___` 數量要跟空格數一樣）（`ch14c`、`ch15c`、`ch16c`、`ch21c`），總複習 `electronics/review2.html`。之後新增的電子學小節也要附 8 題觀念填充並加進總複習頁。
- **練習、計算、每節填充照作業出（使用者 11/4）**：`electronics/assets/hw3-mock.js` 把「仿 HW3」計算題（換數字）掛進 `__CH15EX`（cvd）、`__CH16EX`（dcac、rd、zd）、`__CH22EX`（chg、fwc），把照 HW3 選擇題改寫的英文填充掛進 `__CH16C`；`hw3.html` 有 `#mock` 總覽。各頁要在 `exbook.js` 後面載入它。新作業進來照這招做仿題。
- **段考範圍都要有電路圖，尤其 CH2（使用者 11/5）**：`electronics/assets/ch2-figs.js`（`__C2F`，用 schem.js 照板書接法畫 12 張：hwr、hwrT、chg、ct、bridge、shunt、ref1、ref2、series、bidir、bidirR2、clamp）會自動在 CH2 每節導言後插圖（`.c2f-row`），並把圖掛到 CH2 題庫、衝刺頁、HW3 沒有圖的題目上（`.c2f-q`）。新增 CH2 題目不用手動放圖；新電路加一個 key、在 `SEC`／`pick` 對好就行。載入在 exbook.js（及 hw3-mock.js）之後。
- **講義沒給公式就不算（使用者 11/4）**：講義只講觀念、沒有計算公式的小節（例：CH1 PART 7 的 01～04 節：兩種電容、小訊號等效電路、開關暫態、光電元件）**不放自編計算題、不放課本延伸公式**（例 C<sub>d</sub> = τI/(2V<sub>T</sub>)、f<sub>c</sub>、t<sub>s</sub> 公式、LED 限流），故事和互動也不要編數字；只考觀念。新內容先對照講義原文確認有沒有那條公式再寫。
- 電子學 CH1 PART 6 起照「觀念先（故事優先）」的做法，**不是**題目先（使用者 10/27：先用電子學之前的方式）；每節也有觀念填充（8 題）。

- **電子學 CH2 PART 2、3（11/4，期中考 2 範圍延伸）**：使用者給手寫板書掃描（整流器、截波／箝位）。`ch2-part2.html`（電池充電器、中間抽頭、橋式、比較）與 `ch2-part3.html`（並聯／串聯／雙向截波、箝位器），共用 `assets/ch2-common.js`（`__c2.quiz`、`__c2.tools`）。手寫看不清的地方寫在頁面「講義檢查」請使用者確認，不要斷言；練習沒有圖解故事。總複習 `review2.html` 現為 355 題（11/4 依考試重點加碼橋式 6 題、截波 10 題英文計算）。

- **電子學 CH3 PART 2、3（11/25，段考後第一份）**：使用者要「內容全部照講義＋板書、不要多編、講義板書有的一定要有、**圖要多，每段文字旁邊配對應的圖**」。做法：`ch3-part2.html`（3-1～3-23＋板書 ①～④）、`ch3-part3.html`（3-24～3-40＋板書 ⑤；前 23 頁同 PART 2 不重複）、純板書 `ch3-1124.html`。每段用 `.tf`（`shared/app.css`）：左文字、右邊「講義原圖截圖 `figure.tf-orig`（`img/ch3/`，點一下全螢幕）＋重畫圖 `.tf-fig[data-k3]`」。畫圖共用 `assets/ch3-kit.js`（`__K3`：mos／cap／sym／bias／iv＋具名圖庫 `F`，名詞圖鑑 e32／e33），互動模組是 SVG（`assets/ch3-common.js` 的 `__c3.bench`）。練習＝Example 3.1 可改數字＋自編仿題（`__CH33EX`），填充 `ch32c`、`ch33c` 各 56 題。新章節照這個版型（使用者 11/25 說不用再改版型）。
- **考試分段（使用者 12/5）**：第 1 次 10/5＝CH1 PART 1～PART 4 §01；第 2 次 11/9＝CH1 PART 4 §02～CH2 PART 3（都考完了）；**第 3 次＝段考後教的 CH2 後半（`ch2-part4.html`：濾波、箝位、多二極體、邏輯閘，11/17、11/18 板書）＋ CH3**（終點未公布）。CH2 PART 4 借用 CH3 的 `.tf` 版型與 `ch3-kit.js`／`ch3-common.js`，電路圖用 `ch2-figs.js` 的 `data-c2f`；老師標「參考」的頁收進 `details.ref-fold`，不出題。電子學首頁用 `h2.exam-band`（`#ex3` 在上、`#ex12` 在下）分段，新章節卡片放進對應那段，新的第 3 次範圍頁 hero 加「🎯 第 3 次考試範圍」chip。目前第 3 次範圍：CH2 PART 4、CH3 PART 1～5（PART 1 ＝ `ch3-part1.html`（3-1～3-14；12/10 使用者要求從 PART 2 頁拆出來，PART 2 頁只放 3-15～3-23，講多少照講義）；PART 4 講義 ⊂ PART 5 講義，3-36～3-68 放 PART 4 頁、3-69～3-93 放 PART 5 頁）＋ 板書 11/24、11/25、12/1、12/2。**12/10：CH3 PART 6、7（`ch3-part6.html`，3-97～3-113，使用者說應該考到這）**：PART 6 ＝ PART 7 的前 107 頁；PART 7 在 3-75～3-77 多 3 頁（補進 ch3-part5 §01，PART 5 頁 3-75 以後頁碼 +3 照 PART 7）。六節 thermo、rsdc、d35、ll（PART 6）＋ qmove、d44（PART 7），圖 `assets/ch3-figs3.js`（`__K3.F`＋`K.F3` 負載線工具、名詞圖鑑 e36），填充 `ch3-part6-concept.js`（`__CH36C` name `ch36c`，48 題），故事 `ch3-part6-story.js`（16 幕），互動 `ch3-part6.js`（拉 V<sub>GS</sub> 看 Q 沿負載線走）。老師標「參考」的 3-99～3-102、3-105 收進 `ref-fold`。 **第 3 次考試觀念填充 `review3.html`（使用者 12/14：不要算數字，考觀念、公式，多一點）**：上面「考前加碼」`assets/mt3-concept.js`（`__MT3C` name `mt3c`，103 題，HW4 錯過的點標「⚠ HW4 錯過」）＋下面各節原本的填充；計算題用 `hw.js` 的 `data-skip="id,id"` 拿掉（hw-list 的新屬性）。之後新增第 3 次範圍的填充題要一起加進這頁。 **CH3 PART 6、7 計算練習（使用者 12/14 主動要「Part 6 的計算題幫我出一些題目我要練習」→ 12/10「只放作業題」的例外）**：`assets/ch3-part6-ex.js`（`__CH36EX`，10 題，照 3-98、Design 3.5、Example 3.3 負載線、Design 4.4 改數字，python 驗算），各節 cf-wrap 前 `<div class="exbook" id="ex6-<sec>" data-bank="__CH36EX" data-title="🧮 計算練習（自編，照講義例題改數字）" data-en-first="open">`；圖用 `K.F3.cs`、`K.F3.ll`（ch3-figs3.js 已匯出），題目圖不露答案、負載線圖放詳解。 **考前計算練習 `exam3-calc.html`（使用者 12/14）**：作業計算題改數字（問法照作業）、**畫圖題照作業原題一字不改**、加 PART 6、7 計算題；題庫 `assets/exam3-calc.js`（`__EX3C`）新題＋從 `__HW4`／`__HW4M`／`__CH36EX` 依 id 複製（`pick`，steps 共用所以紅框也在），載入在那些題庫後面。
- **期中考 2 考試重點（使用者 11/4 口述，一定要記住）**：寫在 `electronics/docs/MIDTERM2.md`（6 類計算題＋7 類選擇題、整張考卷全英文）。做電子學期中考 2 相關的任何東西前先讀它。衝刺頁 `electronics/midterm2.html`（計算 `assets/mt2-calc.js` → `__MT2EX`、英文先選擇 `assets/mt2-choice.js` → `__MT2C` name `mt2c`）＋ `hw3.html`（同兩份題庫的 HW3 子集 `__HW3EX`、`__HW3C`）。截波板書使用者之後會給 → 補進 `k5`。

## 考前複習頁（例：`electronics/midterm1.html`）

- 老師給的範例題組做成一頁：故事模式（約 10 個畫面，用題目數字走一遍）→ 題目與已知（可改數字面板，整條鏈一起重算）→ 每小題一張 `.xb-card.is-pp`
  （紫色「老師範例」標籤、手寫板 `__ANN.pad`、提示／看下一步／全部展開、答案＋「算對了／算錯了」，自動進錯題本）→ 公式總表 `.fs-row` → 觀念速查 `.mt-qa`。
- 參考解答一定要用程式驗算；跟參考解答一樣，每一步四捨五入到 3 位有效數字再帶下一步。
- 仿題組（`#sets`）：`makeSet(st, tw, opt)` 共用同一套五題模板 `makeQS`；變化點 `tw.q3`＝base｜sigma｜IA｜ein、`tw.q5`＝fwd｜rev。
  固定組 A～D 在 `SETS`（數字改了要用程式重算對過），🎲 隨機組用 `randomSet()`（N 只挑 ≥ 1000 nᵢ）。卡片標「仿題組 X／隨機仿題」，錯題本顯示「自編練習」。
- 新的複習頁要加進該科 `mistakes.html` 的 `data-chs`、科目首頁考試範圍提示框的 `.lec-links`。
- 故事模式的 SVG 文字現在支援 `<sub>…</sub>`（`supSvg` 同一招），不要再寫 `V_bi` 這種底線。

## HW4 做法（從「版型 v2」搬來的原文）

- **⚠ 12/10 改：不要自編計算題、手寫題，只放作業原題**（使用者：時間趕，只讀 homework 的題目）。原本各節的「🧮 計算練習（自編）」exbook 已全部拿掉，換成 `<div class="exbook" id="hw4-<sec>" data-bank="__HW4" data-sec="<sec>" data-title="📝 HW4 作業原題">`（題庫 `electronics/assets/hw4-bank.js`，8 題逐步詳解＋圖，題號照 12/11 的 HW4 V3：4＝Ex 2.11、5～8＝E-NMOS／E-PMOS／D-NMOS／三區，8 題都要交，eyebrow 加 `.hw-tag`；總複習 `hw4.html`）。選擇題（觀念填充）照舊：作業有選擇題就優先放作業的，沒有才用自編的。之後使用者說「出作業以外的題目」再說。下一份作業照做：`hwN-bank.js`＋各節 exbook＋`hwN.html`。**作業錯題標註＋仿題（使用者 12/14）**：使用者交作業前把自己寫錯／漏掉的地方列給我 → `assets/hw4-warn.js` 把「⚠ 你作業寫成…／要寫…」紅框（`.hw-warn`）掛到 `__HW4` 對應步驟的 why，提示前面加「你上次錯在…」（載入在 hw4-bank.js 後面，章節頁也載）；`assets/hw4-mock.js`（`__HW4M`，10 題自編手寫仿題，標「✍ 仿題（自編）」，詳解用「⚠ 注意」點出同一個錯）只放在 `hw4.html` 每題作業下面。題目圖不能先露出答案（曲線、公式圖放進詳解）。下一份作業有錯題清單就照做。**作業要畫圖的小題，詳解一定要把圖詳細畫出來（使用者 12/10）**：剖面圖每個部位標名字（閘極、氧化層、源極、汲極、基板、B）、符號照課本畫法並列、曲線標三區＋條件＋每區公式、波形標關鍵點電壓與 ON／OFF、充電區間（`hw4-bank.js` 的 `hw4dev*`、`hw4sym*`、`hw4iv*`、`hw4inD`、`hw4ch7`、`hw4vc`、`hw4vo`）。

- **第 4 次（期末）考試範圍（使用者 12/23）**：CH3 最後一段（CH3_FINAL2 3-110～3-161）＋ CH4。頁面 `ch3-part8.html`（3-110～3-136＋12/15 板書）、`ch3-part9.html`（3-137～3-161）、`ch4-part1.html`（CH4_PART1 4-1～4-23＋12/16 板書）、純板書 `ch3-1215.html`（乙班為主，老師說建議看乙班；甲班只補 Q1／Q2／Q3 那張）、`ch4-1216.html`。首頁 `#ex4` 帶在最上面（`now`）。**板書計算題照老師步驟一字不差寫成 `.wx`**；老師沒寫板書的 3-122～3-161 照講義算式與過程（使用者 12/23）。圖 `ch3-figs4.js`（`K.F4`，e38／e39）、`ch4-figs.js`（`K.F4C`，e41），填充 `__CH38C`／`__CH39C`／`__CH41C`。細節與勘誤見 `electronics/docs/CONTENT_MAP.md` 檔尾。之後若做第 4 次總複習頁，把這三個填充庫放進去。
