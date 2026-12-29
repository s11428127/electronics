# 電路學：章末練習題、期中考、CH1～CH10 複習的做法

> 從 `CLAUDE.md` 原文搬過來（12/20 精簡），內容沒有刪改。規則的摘要與目錄在 `CLAUDE.md`。

## 章末練習題（使用者 10/16，電路學 CH11 起）

- 使用者給課本章末題 PDF：**題號旁有 e⁷d（Design a problem）或 ＃ML（PSpice／MultiSim）圖示的不做**；只有綠色小筆電圖示的也不做。圖示是向量圖，用 `pdftotext -bbox` 找題號位置、裁圖拼總表人工確認。
- 一章一頁總複習 `<chapter>-problems.html`（不放進章節頁），題庫分幾個檔 `assets/<chapter>-probN.js` → `window.__CH11PB`（`concat`），每題 exbook `kind:'pp'`、`tag:'Problem 11.x'`／`'Review Question 11.x'`、`en` 英文原文、`fig` 用 schem.js 重畫、`steps` 逐步詳解、跟課本或題意有出入寫 `note`。
- schem.js 10/16 新增：`dvs`／`dis`（菱形相依電壓／電流源，垂直）、`dvsh`／`dish`（水平）、`opamp(x, y, {plusTop})`、`box(x, y, w, h, [多行字])`（負載方塊）。圖要截圖拼總表檢查標籤有沒有被裁掉（`S.svg` 寬度要留給右側標籤）。
- 新頁面加進 `mistakes.html` 的 `data-chs`、科目首頁 `.lec-links`、章節頁 hero `.lec-links`。
- **章末題圖解詳解（使用者 10/18）**：`circuits/assets/prob-story.js` 自動把 tag 以 `Problem` 開頭的題目（Review Question 不做）做成故事：題目圖（schem 圖嵌進故事畫面）→ 每幕 1～2 步（左圖右計算卡，字幕取 `why` 第一句）→ 答案卡。題庫寫 `steps` 時 `eq` 用「；」「⇒」分段，故事才切得漂亮。
- **章末題英文先（使用者 11/7）**：題庫設 `enFirst: true`（`exbook.js`），卡片題目顯示 `en`、中文 `q` 收進「中文翻譯」，`q` 裡的選項清單（`<ol>`）留在英文下面。CH11～14 的 `__CH1xPB` 都已設。
- **題型故事（使用者 11/10，刷題前看）**：`circuits/assets/types-story.js`（`__TypesStory`）＋每章資料 `chN-types.js`（`__TYPESN`：每種題型 長怎樣／公式／寫法＋最常錯），放在 ch11～14-problems.html 的 `#types-sec`（sec-pick 前）。**每題、每一步都要有圖（使用者 11/10：圖形比較好記，不要每步都同一張全電路）**：`chN-tyfig.js` 替每個題型掛 `wk = {id: 題庫 id, figs: [題目圖, 第 1 步圖, …]}`——每步畫該步對應的部分（短路電源、網目迴路、戴維寧等效、單相等效、相量圖、功率三角形、反射阻抗、T 等效、波形、dB 刻度），共用 `window.__TY`（HL 高亮、note、loop、ar、thev、phasor、tri）。**v3（使用者 11/10：先用講義 Example 複習，寫過的題目印象深）**：`chN-tyex.js` 設 `type.wks = [{bank:'__CHNEX', id, figs, fm, more}]`（`fm`＝每步用到的公式，顯示在計算卡 📐；`more`＝講義再練的 Practice），一型可以兩題（例 12.4＋12.5）；講義沒例題的型才留章末題（P12.45、P13.3、P14.7）；舊章末題故事用 `__TY.attach('__CHNPB', wks)` 搬進那題卡片的「🎬 圖解詳解」。12.10 兩瓦特計不考已從題型故事拿掉。problems 頁要多載 `chN-ex*.js`。
- 現有：電路學 `ch11-problems.html`（`ch11-prob1～3.js`，86 題）、`ch12-problems.html`（`ch12-prob1～2.js`，64 題；三相電路圖用 `__CH12PB.tp({src:'Y'|'D'|'gen', load:'Y'|'D', line, neutral})`）。節標題旁有圖示＝整節都跳過（CH12 的 12.9 PSpice）。

## 電路學期中考（使用者 11/5：考到 14.3，比較會考章末 Problems）

- **期中考模擬卷 `circuits/midterm.html`（使用者 11/10，11/11 改版）**：只出課本**章末 Problems**（Review Question、講義 Example／Practice 都不出），一回 4 題（CH11、12、13、14 各一），10 回；`assets/mid-mock.js` 照 `chN-types.js` 的題型順序輪流出（第 r 回出第 (r−1) mod n 型，同型第二輪換下一題），10 回輪完每種題型都練到；不考的節排除。頁面要載 `types-story.js`＋`chN-types.js`＋`chN-tyfig.js`，有題型故事圖解的章末題會掛到卡片「🎬 圖解詳解」。考試 11/11（三）10:10，範圍到 14.3 The Decibel Scale。
- 範圍 CH11 ～ 14.3。CH13 做三頁講義 `ch13-part1～3.html` ＋ `ch13-problems.html`（43 題）＋ `ch13-review.html`（CH13～14 觀念填充 72 題，`__CH13C` name `ch13c`）；CH14 做 `ch14-part1.html`（14.1～14.3，含 `.scope-end`「⛳ 考到這裡」）＋ `ch14-problems.html`（7 題）。詳細見 `circuits/docs/CONTENT_MAP.md`。
- 互感、變壓器電路圖用 `circuits/assets/ch13-kit.js`（`__K13.xf(x, y1, y2, {d1, d2, M, n, l1, l2})` 一組耦合線圈，`n` 有值就畫鐵心；`arcM`、`arc2` 互感弧）；故事用 `ch13-skit.js`（`__S13`）。點的位置一定要放大原圖確認再畫。
- 例題圖解故事：bank 設 `autoAll: true`，`prob-story.js` 會替 Example／Practice 全部自動產生（CH13EX、CH14EX）。
- **CH14 14.4～14.12（12/15，使用者「照之前的做法」）**：`ch14-part2～5.html`（波德圖／共振／濾波器／尺度變換與應用，故事 `ch14-part2～5-story.js`、例題 `ch14-ex2～5.js`、互動 `ch14-part2～5.js`、填充 `ch14-concept.js`（`__CH14C` name `ch14c`，72 題）＋總複習 `ch14-review.html`）；`ch14-problems.html` 擴成整章 80 題（`ch14-prob2～4.js`）。波德圖一律用 `assets/ch14-bode.js`（`__BD.fig`）；詳解步驟 `eq` 放圖時，`prob-story.js` 會自己做成放大的一幕。14.10 PSpice、14.11 MATLAB 不做。勘誤見 `circuits/docs/CONTENT_MAP.md`。**小考衝刺 `ch14-quiz.html`（使用者 12/16：明早 9:00 小考、還沒讀、通宵）**：今晚時間表（打勾存 `__SYNC` `circuits_ch14-quiz`）＋六種題型（公式卡、寫法、最常錯、`exbook` 用新屬性 `data-ids="id,id"` 挑 Example 與章末題）＋早上看的公式；產生器 scratchpad `genq.py`。
- **期末考範圍（使用者 12/23）：14.4 ～ CH15**。標示 `<span class="chip h">✓ 期末考範圍（14.4 ～ CH15）</span>` 在 `ch14-part2～5`、`ch14-review`、`ch14-problems`、CH15 各頁、電路學首頁。
- **CH15（12/23，使用者「照 14 章的一樣」）**：`ch15-part1～4.html`、`ch15-review.html`、`ch15-problems.html`；檔名、工具、勘誤見 `circuits/docs/CONTENT_MAP.md`「CH15」。題庫用 `__L15.M` 簡寫（`e^{-2t}`、`[[上|下]]`），不要手寫 `<sup>`。
- 章末題照舊規則：e⁷d、＃ML、小筆電圖示的不做（使用者 11/5 再確認一次，即使 ML 題很多）。
- **不考的節（使用者 11/8）：12.9、12.10、13.8、13.9 不考、不用看、練習不用寫**。做法：`<section class="sec skip-sec">`（CSS `::before` 橫幅＋內容變淡，不動 DOM、筆跡不移位）、eyebrow 加 `<span class="scope-no">⛔ 不考，不用看</span>`、側欄連結加 `<em class="rail-skip">不考</em>`；已標：`ch12-part4`（整頁，hero 有 `.skip-chip`）、`ch12-problems #p1210`、`ch12-review #r129 #r1210`、`ch13-part3 #app`（故事在 Example 13.12 後插「⛳ 考試範圍到這裡」）、`ch13-problems #p139`、`ch13-review #r139`。13.8 本來就沒做。

## 電路學 CH1～CH10 複習（使用者 10/17，只有故事）

- 使用者給課本 CH1～CH10 原書章節，要「複習」：**只有故事 ＋ 總結卡**，不要題目、不要講義內容、不要推導節。篇幅比 CH11、12 短，但每章開頭要講「這章要幹嘛」。
- 一章一頁 `circuits/chN.html`，由 `tools/rv-pages.py` 依 `circuits/docs/rv-pages.json` 產生（也會重寫首頁 `#rv-chaps` 卡片）；只手寫 `circuits/assets/chN-story.js`。複雜的章（CH3、CH4、CH7、CH8）同一頁兩段故事（`#story`、`#story2`）。
- 故事結構：用課本例題數字出謎題 → 「這一章要幹嘛」（`ladder(n)` 章節階梯）→ 生活比喻講觀念 → 「先整理一下」→ 公式 → 劃掉常見錯誤（`strike()`）→ 回頭解謎 → 恍然大悟＋「還缺什麼 → 下一章」。
- 影片（電子大小事）學來的手法：`__Story` 的 `stamp`（右上角章節章）、`dots(d, key, 'ac'|'slow')` 流動電流點、同一張圖用 `mv` 縮小移到旁邊給計算卡空間。共用工具 `circuits/assets/rv-kit.js`（`__RV`：`el r/c/l`、`bat`、`batH`、`vac`、`isrc`（`down`）、`dsrc`、`loopA`、`ladder`、`strike`、`curve`、`axes`）。
- 電路學首頁：課程地圖故事（`assets/map-story.js`）＋一章一張卡；多頁的章（CH11、CH12）用 `details.chap-fold` 摺疊卡，點開才列出各頁（`a.chap.mini`）。章節階梯／上一章下一章在 `assets/rv-nav.js`。

## 「會動」的故事（12/29 樣品：CH15 PART 1，等使用者看過再推廣）

- 使用者傳解說影片，要故事模式照它的做法改：畫面一直在動、同一張圖變形不換頁、顏色固定代表同一種東西、文字卡少。決定：**底色照原本、加黃青紅三色、不配音只放字幕、只改故事模式，其他不動**。
- 零件 `circuits/assets/ch15-live.js`（`__LIVE`，不改 `shared/story.js`）：`V(標題, 英文, {svg, p0, live, setup}, steps)`，step 第四格 `{p:{參數: 目標}}` 會慢慢變過去；`mount` 取代 `__Story`；`drag` 是可以拖的 s 平面。黃＝訊號、青＝尺 e^{-st}、紅＝相乘面積／極點。
- 每幕要在動；計算卡只留要記的算式，旁邊一定有圖。會爆掉的波要整條縮放畫完，不要截斷。
