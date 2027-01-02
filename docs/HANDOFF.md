# 交接筆記（新對話先讀這份）

> 最後更新：2027/1/2。對話中口頭講過、沒寫進其他檔的東西都在這裡。做完一件事就更新「現在狀態」和「待辦」。

## 現在狀態

- **1/2 五本書（invest／sunzi／logic／econ／habits）手機字幕放大**：使用者說手機字幕太小、太高。規則在 `invest/assets/invest.css` 最後一段（只有寬 620 px 以下）：全螢幕 21 px、一般 17 px、位置在圖和按鈕列中間（第一版貼底，使用者說要再往上一點）。平板、電腦使用者說 OK，不要動。課程頁沒有改。
- **經濟學小史第 10～25 章做完**（共 99 頁）；每頁可放「書上說／我查到」對照區（`tools/econ-gen.py` 的 `DIFF`，使用者說很好，以後都要寫）。**下一段第 26～31 章**（29、30、31 多連《持續買進》），照段續做，不用再問。手機字幕大小在 `invest/assets/invest.css` 檔尾（五本書共用，只改手機）
- **1/2 新科目「經濟學小史」`econ/`**（英文書 A Little History of Economics，40 章）：第 1～25 章做完（一章切 3～4 個短頁，使用者要求「切更多章節、內容不要刪」）；下一段第 26～31 章，使用者已說「其他開始做」，直接往下做。使用者要求：全中文、**內容盡量不要刪減**、做成他容易看懂的樣子、照前幾本書的做法、第 29／30／31／36／38 章多連到《持續買進》。規則見 `econ/docs/CONTENT_MAP.md`。使用者說「看文字會看不下去會很累」。
- **1/2 新科目「原子習慣」`habits/`**：使用者傳英文電子書，要用中文做。20 章（含結論、附錄）全部做完，每章有「這禮拜就做」打勾。規則、檔案、勘誤出處見 `habits/docs/CONTENT_MAP.md`。
- **1/2 新科目「底層邏輯」`logic/`**（劉潤的書）：審定序、序言、PART 1（4 節）、PART 2（11 節）、PART 3（10 節）、PART 4（5 節）、PART 5（12 節）全部做完（全書完成）。使用者說「底層邏輯1結束了」，之後可能傳第二本。規則與書中勘誤見 `logic/docs/CONTENT_MAP.md`。
- **1/2 新科目「孫子兵法」`sunzi/`**：13 篇全部做完，每篇都有真實戰役（標 📜）。規則與戰役清單見 `sunzi/docs/CONTENT_MAP.md`。
- **1/2 筆記功能加「停住＝變工整」**（照 GoodNotes，所有有「寫筆記」和手寫板的頁面都有；細節 `docs/NOTES-annot.md`）。等使用者用 iPad 試停留時間 0.5 秒順不順手。
- **1/1 電路學 CH14 PART 1 故事也改成會動版**（CH14、CH15 全部會動了）；電子學 CH3 PART 8、9、CH4（`claude/jolly-tesla-92d4pj`）也在 1/1 使用者同意後一起合併進主分支。
- **2027/1/1 使用者要求：做完都要自己推上 GitHub，並且每次都直接合併進主分支 `claude/eloquent-shannon-we2wx7`**（不用再問，規則在 `CLAUDE.md` 標準流程第 7 條）。GitHub 版網址 https://s11428127.github.io/electronics/ 讀的就是主分支。1/1 已合併：電路學 CH14、CH15 會動版、CH16、CH19 前半，工數期末四頁會動版。
- **1/1 使用者新規則：會動版故事「只播一次就停」**（四科都要，細節在 live-story skill 最前面）。1/1 已改好（`shared/live.js` ＋ 各幕的 `end:`），電路 CH14～16、CH19，電子 CH3 PART 8、9、CH4，工數期末四頁，投資科整本都套用（推薦序、前言、第 1～11 章使用者同意後，1/1 也改成會動版）。
- **1/1 新科目「投資」`invest/`**（《持續買進》）1/1 使用者同意後已合併進預設分支（GitHub Pages）。做好推薦序、前言、第 1～21 章、結語（故事全部是會動版）；只缺第 19 章 p.238～239（使用者說沒拍到）。規則與進度見 `invest/docs/CONTENT_MAP.md`。
- **⚠ artifact 一版最多 512 個檔，線上已有 505 個（1/1）**：投資科 16 個檔放不下，所以只放 GitHub，artifact 沒動。之後其他科要加新頁也會碰到，要先跟使用者談要刪哪些檔或合併檔案。

- **12/31 電路學 CH16 整章、CH19 前半（19.1～19.5）做好並更新線上版**（分支 `claude/vibrant-johnson-msqg1s`）。電路學期末 **1/13**、工數期末 **1/11**；期末範圍 14.4 ～ CH16、CH19 前半。使用者說電路學幾乎還沒讀，已給讀書計畫。PSpice／電腦算的一律不做。
- CH19 的 19.6、19.7、19.9 還沒做：老師有教再補（`assets/ch19-*.js` 接著加）。

- **12/29 工數期末四頁故事改成會動版**（分支 `claude/vibrant-johnson-msqg1s`，1/1 已合併進主分支）。`shared/live.js`、`tools/live-check.js`、live-story skill、CLAUDE.md 故事規則取自 `claude/vibrant-gauss-oglenc`，內容相同。工數其他故事（拉普拉斯、ODE、期中、摺積）維持舊版，**不要改**（使用者 12/29：只改期末考範圍，也就是上次給的筆記 p.27～43）。
- **12/26 英文期末考（12/28）三頁做好並發佈**，在分支 `claude/amazing-shannon-vhlusm`。考試資訊見 `english/docs/EXAM.md`。
- ⚠ 線上 artifact 的 `shared/terms.js` 等檔可能含別的分支的內容，發佈前先比對，不要整份蓋掉。
- 12/27：使用者要在 GitHub（預設分支 `claude/eloquent-shannon-we2wx7`，Pages 由它部署）看得到。英文期末＋工數期末（原分支 `claude/vibrant-johnson-msqg1s`）已合併進預設分支。**還沒合併**：電路學 CH15（`claude/vibrant-gauss-oglenc`）、電子學 CH3 PART 8～CH4（`claude/jolly-tesla-92d4pj`），線上 artifact 都有。
- 英文首頁只放期末；期中兩張卡搬到 `english/midterm.html`（使用者 12/27 要求分開）。
- 以下是 12/20 的狀態：

- 分支：`claude/eloquent-shannon-we2wx7`，最後 commit：「精簡 CLAUDE.md…」（e2549bf）。**不要開 PR**，只 push 到這個分支。
- 網站（artifact，同一個網址）：https://claude.ai/artifact/C1jbSvFB1hGPNceKabZ8MT ，最後發佈 v159（12/16 夜）。之後只改了 `CLAUDE.md` 和 `docs/`，網站內容沒變，不用重發。
- 發佈方式：`Artifact` publish，`file_path = /home/user/electronics/index.html`，`root = /home/user/electronics`，`files` 帶改過的檔，**不要傳 `capabilities`**。若被擋「未讀過的檔」，用 `git show <上次發佈的 commit>:<檔> | sha256sum` 對過後用 `overwrite_unread`。
- 本機測試：`cd /home/user/electronics && (setsid nohup npx http-server -p 8099 -s . >/dev/null 2>&1 &); sleep 4`，用 Playwright 在 320／390／680／1180 四寬度檢查（沒有 console 錯誤、沒有水平捲動）。上一個對話的 scratchpad 腳本（`vp.js` 等）**可能已經不在**，要用就重寫。

## 12/29：電子學期末範圍故事改「會動」版（這個對話）

- 使用者選「五頁一次做完、照新做法重寫劇本」：`ch3-part8`、`ch3-part9`、`ch4-part1`、`ch4-part2`、`ch4-part3` 的 `assets/<頁>-story.js` 全部重寫（舊 `__Story` 劇本已蓋掉，id／title／after 沿用）。每頁 18～20 幕、80～83 步，都有「先整理一下」和「⚠ 最常錯的」幕（HW5 錯過的：r<sub>o</sub>／V<sub>o</sub> 大小寫、比增益比大小、有 R<sub>S</sub> 求 R<sub>o</sub> 要寫 V<sub>gs</sub> = 0）。
- 新零件 `electronics/assets/fet-live.js`（`__LF`）：`iD`、`mos`、`cs`（分壓偏壓 CS／CD，電流點 `id`）、`ssm`（小訊號等效電路，受控源電流點 `ig`）、`st(q, 名, 字串)`（會變的字也有上下標）。頁面載入順序 `story.js → live.js → … → fet-live.js → <頁>-story.js`。
- **踩過的坑**：`card()` 的列、`tx()` 在 SVG 裡 **`[[a|b]]` 分數和 `√{}` 不能用**（會變 HTML span，後面的元素全壞）→ 寫成 `a/(b)`、`√(…)`；要上下分數用 `frac()`。`card()` 外面不要再包 `g('a', …)`（字幕沒開 `a` 就整張不見）；step 指到不存在的陣列索引會出 NaN（用 `Math.min(j, n)`）。
- `live-check.js` 一頁約 100 秒，Bash 預設 120 秒 timeout，一次只跑一頁。

## 12/23 做完的事

- **電子學第 4 次（期末）範圍**：使用者給 CH3_FINAL2、CH4_PART1、12/15、12/16 板書。做了 `electronics/ch3-part8.html`、`ch3-part9.html`、`ch4-part1.html`、`ch3-1215.html`、`ch4-1216.html`，首頁加 `#ex4` 帶、錯題本加三頁＋三個填充庫。細節在 `docs/NOTES-electronics.md` 最後一條、`electronics/docs/CONTENT_MAP.md` 檔尾。
- **（續）CH4_PART2／PART3、12/22、12/23 板書**：做了 `electronics/ch4-part2.html`（4-24～4-74）、`ch4-part3.html`（4-75～4-115）、`ch4-1222.html`、`ch4-1223.html`；首頁 `#ex4` 加卡片、錯題本加 ch4-part2／ch42c／ch4-part3／ch43c。

## 12/29：故事模式改「會動」版（電路學期末範圍全部做完）

- **三科的故事模式都改成「會動」版**，做法在 `.claude/skills/live-story/SKILL.md`（舊規格已蓋掉）。
- 電路學期末範圍（CH14 PART 2～5、CH15 PART 1～4）已全部改完並更新網站（`claude/vibrant-gauss-oglenc`）；**電子學、工程數學由各自的對話改**，先改考試範圍。

## 12/23：電路學 CH15（分支 `claude/vibrant-gauss-oglenc`）

- 新增 `circuits/ch15-part1～4.html`、`ch15-review.html`、`ch15-problems.html`，首頁卡片、錯題本、CH14 期末範圍標示都改好。這個分支已包含 `claude/jolly-tesla-92d4pj` 到 `2a31ec0` 的內容；**那個分支同時在做電子學 CH4**，兩邊之後要合併。
- 發佈時只上傳 `circuits/` 改過的檔，沒有動 `shared/` 和主頁。
- `prob-story.js`：攤平的分數後面直接黏字時自動加括號（½t² 不再變成 1/2t²）；`types-story.js` 字幕保留上下標、沒有說明時顯示算式。

## 12/24 做完的事（分支 `claude/vibrant-johnson-msqg1s`）

- **工程數學期末（考試 1/11）傅立葉**：`engineering-math/fourier1～4.html`＋`final.html`（老師例題 14 題＋仿題 11 題），檔案說明與筆記勘誤在 `engineering-math/docs/CONTENT_MAP.md`。使用者說考古題＝老師上課例題；拉普拉斯只整理公式。
- **⚠ 三個分支還沒合併**：電子學 CH3 PART 8、9／CH4 在 `claude/jolly-tesla-92d4pj`，電路學 CH15 在 `claude/vibrant-gauss-oglenc`，工數期末在這個分支；線上版＝三個合起來。發佈前先用 `list_files` 的 sha256 比對，只帶自己改的檔。`shared/terms.js` 這個分支已含 jolly-tesla 的名詞。
- p.28 內積積分上限（t 還是 T）等使用者確認。

## 12/15～12/20 做完的事

- **電路學 CH14（14.4～14.12）**：`circuits/ch14-part2～5.html`（故事、推導、互動、Example／Practice）、`ch14-review.html`（觀念填充 72 題）、`ch14-problems.html`（章末題擴成整章 80 題，`ch14-prob2～4.js`）、波德圖工具 `assets/ch14-bode.js`。首頁卡片、錯題本、`circuits/docs/CONTENT_MAP.md` 都更新過。
- **CH14 小考衝刺頁** `circuits/ch14-quiz.html`（12/17 早上 9:00 小考用，時間表可打勾）。exbook 新增 `data-ids="id,id"` 屬性可以挑指定題目。產生器腳本當時在 scratchpad（`genq.py`），**已不保證存在**，之後直接改 HTML。
- `prob-story.js`：分數、根號在故事計算卡攤平成 `(a)/(b)`、`√(x)`；詳解某一步的 `eq` 是 `<svg>`（波德圖）時自成一幕放大。
- **`CLAUDE.md`「故事模式」再壓縮**（12/20）：補課／實物／題目先／名詞配圖的案例原文搬到 `docs/NOTES-story-history.md` 檔尾，`CLAUDE.md` 每條留一句規則（該節 2.8k → 2.0k 字元，已比對原文每一行都還在）。
- **`CLAUDE.md` 精簡**：61.7k → 32k 字元，各科歷史原文搬到 `docs/NOTES-*.md`（沒刪內容，已驗證每一行都還在），`CLAUDE.md` 最上面有目錄。

## 待辦

0. **電子學第 4 次範圍勘誤請使用者確認**（`electronics/docs/CONTENT_MAP.md` 檔尾）：12/15 乙班 Note (4)「0.1 (A)」、3-124 ±0.87%、3-152 K<sub>GS2</sub>、4-21 V<sub>DS</sub>(sat) 1.82 − 1；12/22 (6) v<sub>O</sub> 直流 0.82 → 2.5 V、12/22 r<sub>o</sub> 指數、12/23 ② 字跡。
0. **CH15 勘誤請使用者確認**（`circuits/docs/CONTENT_MAP.md`「CH15」）；CH16、CH19 的勘誤也在同一份檔案。
1. **CH14 勘誤請使用者確認**（列在 `circuits/docs/CONTENT_MAP.md`「CH14 14.4～14.12」）：Example 14.5 的 dB 少負號、圖 14.26 圖說、式 14.75 下標、PP 14.13 C₁C₂ 對調、Ex 14.12 的 Rᵢ、圖 14.48(b) mH、IF 445→455 kHz、Problem 14.82 轉角 0.5 rad/s、Problem 14.98 數字不吻合。
2. **12/17 小考結果不知道**，有需要再問；老師沒說考哪一型，衝刺頁涵蓋六種題型。

## 使用者偏好（口頭說過的，部分已在 CLAUDE.md）

- 使用者寫簡體或語音輸入（常有同音字誤辨，例：「投資部」＝頻寬、「阿 Q」＝Q、「立体的屏幕」＝例題的翻版），**回答一律繁體中文、學長口吻、簡短**。看不懂時先猜最合理的意思並說出來。
- 使用者說「**跟我講就好／回答我就好**」→ 只回答，不改網站。
- 使用者只想知道「這個數字哪來的」時，從最基本的一步講起，不要加太多延伸。
- 考前（時間緊）：只給「公式＋步驟＋最常錯」，不要長篇。
- token 用量快：這個 repo 的**一個對話不要放太多事**；純問答用 Sonnet，建網站用 Opus；丟 PDF 只丟需要的頁。

## 新對話開始時

1. 讀 `CLAUDE.md`（自動載入）、這份 `docs/HANDOFF.md`。
2. 做哪一科就讀 `CLAUDE.md` 最上面目錄指的檔。
3. 結束前更新這份的「現在狀態」和「待辦」，commit 並 push。
