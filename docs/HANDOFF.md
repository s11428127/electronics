# 交接筆記（新對話先讀這份）

> 最後更新：1/1。對話中口頭講過、沒寫進其他檔的東西都在這裡。做完一件事就更新「現在狀態」和「待辦」。

## 現在狀態

- **1/1 新科目「投資」`invest/`**（《持續買進》）1/1 使用者同意後已合併進預設分支（GitHub Pages）。做好推薦序、前言、第 1～11 章；**第 10 章缺 p.113，等使用者補拍**；接著等 p.141（第 12 章）起的照片。規則與進度見 `invest/docs/CONTENT_MAP.md`。
- **⚠ artifact 一版最多 512 個檔，線上已有 505 個（1/1）**：投資科 16 個檔放不下，所以只放 GitHub，artifact 沒動。之後其他科要加新頁也會碰到，要先跟使用者談要刪哪些檔或合併檔案。

- **12/26 英文期末考（12/28）三頁做好並發佈**，在分支 `claude/amazing-shannon-vhlusm`。考試資訊見 `english/docs/EXAM.md`。
- ⚠ 線上 artifact 的 `shared/terms.js` 等檔可能含別的分支的內容，發佈前先比對，不要整份蓋掉。
- 12/27：使用者要在 GitHub（預設分支 `claude/eloquent-shannon-we2wx7`，Pages 由它部署）看得到。英文期末＋工數期末（原分支 `claude/vibrant-johnson-msqg1s`）已合併進預設分支。**還沒合併**：電路學 CH15（`claude/vibrant-gauss-oglenc`）、電子學 CH3 PART 8～CH4（`claude/jolly-tesla-92d4pj`），線上 artifact 都有。
- 英文首頁只放期末；期中兩張卡搬到 `english/midterm.html`（使用者 12/27 要求分開）。
- 以下是 12/20 的狀態：

- 分支：`claude/eloquent-shannon-we2wx7`，最後 commit：「精簡 CLAUDE.md…」（e2549bf）。**不要開 PR**，只 push 到這個分支。
- 網站（artifact，同一個網址）：https://claude.ai/artifact/C1jbSvFB1hGPNceKabZ8MT ，最後發佈 v159（12/16 夜）。之後只改了 `CLAUDE.md` 和 `docs/`，網站內容沒變，不用重發。
- 發佈方式：`Artifact` publish，`file_path = /home/user/electronics/index.html`，`root = /home/user/electronics`，`files` 帶改過的檔，**不要傳 `capabilities`**。若被擋「未讀過的檔」，用 `git show <上次發佈的 commit>:<檔> | sha256sum` 對過後用 `overwrite_unread`。
- 本機測試：`cd /home/user/electronics && (setsid nohup npx http-server -p 8099 -s . >/dev/null 2>&1 &); sleep 4`，用 Playwright 在 320／390／680／1180 四寬度檢查（沒有 console 錯誤、沒有水平捲動）。上一個對話的 scratchpad 腳本（`vp.js` 等）**可能已經不在**，要用就重寫。

## 12/24 做完的事（分支 `claude/vibrant-johnson-msqg1s`）

- **工程數學期末（考試 1/11）傅立葉**：`engineering-math/fourier1～4.html`＋`final.html`（老師例題 14 題＋仿題 11 題），檔案說明與筆記勘誤在 `engineering-math/docs/CONTENT_MAP.md`。使用者說考古題＝老師上課例題；拉普拉斯只整理公式。
- **⚠ 三個分支還沒合併**：電子學 CH3 PART 8、9／CH4 在 `claude/jolly-tesla-92d4pj`，電路學 CH15 在 `claude/vibrant-gauss-oglenc`，工數期末在這個分支；線上版＝三個合起來。發佈前先用 `list_files` 的 sha256 比對，只帶自己改的檔。`shared/terms.js` 這個分支已含 jolly-tesla 的名詞。
- p.28 內積積分上限（t 還是 T）等使用者確認。

## 12/15～12/20 做完的事

- **電路學 CH14（14.4～14.12）**：`circuits/ch14-part2～5.html`（故事、推導、互動、Example／Practice）、`ch14-review.html`（觀念填充 72 題）、`ch14-problems.html`（章末題擴成整章 80 題，`ch14-prob2～4.js`）、波德圖工具 `assets/ch14-bode.js`。首頁卡片、錯題本、`circuits/docs/CONTENT_MAP.md` 都更新過。
- **CH14 小考衝刺頁** `circuits/ch14-quiz.html`（12/17 早上 9:00 小考用，時間表可打勾）。exbook 新增 `data-ids="id,id"` 屬性可以挑指定題目。產生器腳本當時在 scratchpad（`genq.py`），**已不保證存在**，之後直接改 HTML。
- `prob-story.js`：分數、根號在故事計算卡攤平成 `(a)/(b)`、`√(x)`；詳解某一步的 `eq` 是 `<svg>`（波德圖）時自成一幕放大。
- **`CLAUDE.md` 精簡**：61.7k → 32k 字元，各科歷史原文搬到 `docs/NOTES-*.md`（沒刪內容，已驗證每一行都還在），`CLAUDE.md` 最上面有目錄。

## 待辦

1. **再壓縮 `CLAUDE.md` 的「故事模式」一節（目前約 5.8k 字元）**（使用者 12/20 要求）。做法：只把「某天使用者說了什麼、當時怎麼補」的案例敘述搬到 `docs/NOTES-story-history.md`（原文照搬），`CLAUDE.md` 每條只留一句規則。建議搬的條目：
   - 「使用者說某一步之後聽不懂：先補課」的例子清單
   - 「講接法、電路結構要先講實物」
   - 「題目先」（CH12 PART 2 案例）
   - 「名詞一定要配圖」（CH12 名詞圖鑑案例）
   - 「版面實測」座標細節可留，但可壓成兩行
   留下的規則務必保留：scene／step 結構、viewBox 與 y 範圍、視覺語彙、`lattice()` 的坑、`<`／`>` 要寫 `&lt;&gt;`、下標寫法、難度要淺、字幕一句話。做完用 python 比對「原文每一行都在 `CLAUDE.md` 或 `docs/`」。
2. **CH14 勘誤請使用者確認**（列在 `circuits/docs/CONTENT_MAP.md`「CH14 14.4～14.12」）：Example 14.5 的 dB 少負號、圖 14.26 圖說、式 14.75 下標、PP 14.13 C₁C₂ 對調、Ex 14.12 的 Rᵢ、圖 14.48(b) mH、IF 445→455 kHz、Problem 14.82 轉角 0.5 rad/s、Problem 14.98 數字不吻合。
3. **12/17 小考結果不知道**，有需要再問；老師沒說考哪一型，衝刺頁涵蓋六種題型。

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
