# 故事模式：各章現有劇本與歷史

> 從 `CLAUDE.md`「故事模式」搬過來（12/20），原文未改。

- 現有劇本：電子學 `ch1-part1～7-story.js`、`ch1-part4-thermo-story.js`（§06 溫度計補課，11/1）（PART 6 原本一頁兩段，10/31 使用者要求把故事二和後半講義拆成 `ch1-part7.html`；共用 `ch1-part6.js`／`-ex.js`／`-concept.js`，測驗題 `p: 7` 給 PART 7）、`ch2-part1-story.js`、`ch3-part2-story.js`（12/10 拆頁：依網址挑畫面，ch3-part1 14 幕、ch3-part2 12 幕）、`ch3-part3-story.js`（16 幕）、`ch3-part4-story.js`（14 幕）、`ch3-part5-story.js`（13 幕）、`ch3-part6-story.js`（16 幕，CH3 PART 6、7）、電路學 `ch11-part1～3-story.js`、`ch12-part1～4-story.js`、工數 `laplace-story.js`、`laplace2-story.js`、`ode-story.js`、電子實習 `diode-story.js`、`rectifier-story.js`、`filter-story.js`、`zener-story.js`、電子學期中考 2 重點 `mt2-story.js`（midterm2.html 開頭，14 幕，11/9）。
- 工數期中考（11/12 週三 19:00，可帶小抄）：`engineering-math/midterm.html`＝其他班考古題 13 小題逐步詳解（`assets/mid-ex.js` → `__EMMID`，五種題型 t1～t5，sympy 驗算）＋開頭故事 `assets/mid-story.js`（17 幕：翻譯機 t 世界↔s 世界、字典、兩種位移、拆開／配方、ODE、電路換裝、摺積火車過月台）＋工具箱＋朋友筆記勘誤。使用者說「看懂題目後再寫小抄」。**摺積詳細版故事（使用者 11/11：摺積看不懂）**：`assets/conv-story.js`（20 幕，`#conv-story` 在 `#t5` 前）：火車過月台 → 公式每個符號 → 翻、滑、量重疊 → 考古題四-1、四-2、三-2 一段一段走（每段標左界／右界）→ 上下限萬用法（下限取兩個左端較右者、上限取兩個右端較左者）→ 最常錯 → 速記。


## 規則的原始案例（12/20 從 `CLAUDE.md` 搬來，原文未改）

- **使用者說某一步之後聽不懂**：在那一步前面插一段「先補課」畫面（先講生活例子，再講電路；最後一幕「先整理一下」接回原本劇情），頁面上同時加一節 `#basics` 式的補課小節（照章節頁規格）。例：電路學 CH11 PART 1 的 K1～K12、CH12 PART 1 的 K1～K11（Y-Y 實際怎麼接，10/18）。電子學 CH2 PART 4 的 7 幕先補課＋`#whyon`（為什麼二極體只在峰值前導通，12/6：跟電路有關——陰極接電容）。電子學 CH1 PART 6 的 K1～K5（小訊號圖怎麼讀，10/31：曲線右上、電壓波形畫在橫軸下面、電流波形畫在縱軸左邊——**交流在曲線上的意思一定要畫成這種完整的圖**，不要只畫一個框）。
- **講接法、電路結構要先講實物**（使用者 10/18：Y-Y「實際長什麼樣子」太抽象）：先畫實體（線圈頭尾、電線桿、接線盒、電錶夾哪兩點），再「拉直」成課本的梯子圖。
- **題目先（使用者 10/20：「觀念講太抽象，題目有電路圖比較懂」）**：CH12 PART 2 主故事改成直接走課本 Example（`__CH12EX` 那幾題的圖解故事串起來＋每題一幕「這題學到什麼」＋最後「三題比一比」），原本觀念版故事移到頁尾 `#story2`。頁面 `<body class="prob-first">`＋小節加 `.pf`：CSS `order` 把 `.exbook` 排到 h2 後面（只改視覺順序、不動 DOM，筆跡不移位），hero 有「排列」切換（localStorage `ee-pf-ch12p2`）。之後覺得抽象的章節照這招。
- **名詞一定要配圖（使用者 10/20：相電壓、線電壓、電流全部搞混，介紹要附電路圖）**：CH12 的名詞圖鑑 `circuits/assets/ch12-terms.js`（`__CH12T`）——每個名詞一張電路圖，圖上標出「它是哪裡」（電錶夾哪兩點、電流箭頭在哪條線）。頁面 `<div class="tpic" data-set="p1～p4">`（每頁故事下面一節 `#terms-pic`）；故事用 `__CH12T.scenes([...])`（PART 2 題目版、PART 3 開頭）；名詞彈窗附圖用 `window.__TERMFIG[名詞] = () => svg`（`app.js` 的 term-pop 會顯示）。新章節照做：新名詞先畫圖卡。
- 版面實測（看截圖總表得到的）：標題卡蓋到約 y 92（x 200～440），兩行字幕從約 y 312 開始，最後一幕的「從頭再看／往下看」按鈕在 y 285 以下 → **內容放 y 100～305，最後一幕放到 270 為止**。
