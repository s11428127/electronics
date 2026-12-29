# 交接筆記（新對話先讀這份）

> 最後更新：12/29。對話中口頭講過、沒寫進其他檔的東西都在這裡。做完一件事就更新「現在狀態」和「待辦」。

## 現在狀態

- 分支：`claude/jolly-tesla-92d4pj`（12/20 起；之前是 `claude/eloquent-shannon-we2wx7`），最後 commit：「CLAUDE.md 故事模式一節再壓縮…」。**不要開 PR**，只 push 到這個分支。
- 網站（artifact，同一個網址）：https://claude.ai/artifact/C1jbSvFB1hGPNceKabZ8MT ，最後發佈 seq 172（12/29，電子學 CH3 PART 8～CH4 PART 3 故事會動版；只傳自己改的 11 個檔，其他對話改的工數、英文、index、hw.js、terms.js 線上比 repo 新，沒動）。
- 發佈方式：`Artifact` publish，`file_path = /home/user/electronics/index.html`，`root = /home/user/electronics`，`files` 帶改過的檔，**不要傳 `capabilities`**。若被擋「未讀過的檔」，用 `git show <上次發佈的 commit>:<檔> | sha256sum` 對過後用 `overwrite_unread`。
- 本機測試：`cd /home/user/electronics && (setsid nohup npx http-server -p 8099 -s . >/dev/null 2>&1 &); sleep 4`，用 Playwright 在 320／390／680／1180 四寬度檢查（沒有 console 錯誤、沒有水平捲動）。上一個對話的 scratchpad 腳本（`vp.js` 等）**可能已經不在**，要用就重寫。

## 12/29：故事模式改「會動」版（電路學期末範圍全部做完）

- **三科的故事模式都改成「會動」版**，做法在 `.claude/skills/live-story/SKILL.md`（舊規格已蓋掉）。
- 電路學期末範圍（CH14 PART 2～5、CH15 PART 1～4）已全部改完並更新網站（`claude/vibrant-gauss-oglenc`）；**電子學、工程數學由各自的對話改**，先改考試範圍。

## 12/29：電子學期末範圍故事改「會動」版（這個對話）

- 使用者選「五頁一次做完、照新做法重寫劇本」：`ch3-part8`、`ch3-part9`、`ch4-part1`、`ch4-part2`、`ch4-part3` 的 `assets/<頁>-story.js` 全部重寫（舊 `__Story` 劇本已蓋掉，id／title／after 沿用）。每頁 18～20 幕、80～83 步，都有「先整理一下」和「⚠ 最常錯的」幕（HW5 錯過的：r<sub>o</sub>／V<sub>o</sub> 大小寫、比增益比大小、有 R<sub>S</sub> 求 R<sub>o</sub> 要寫 V<sub>gs</sub> = 0）。
- 新零件 `electronics/assets/fet-live.js`（`__LF`）：`iD`、`mos`、`cs`（分壓偏壓 CS／CD，電流點 `id`）、`ssm`（小訊號等效電路，受控源電流點 `ig`）、`st(q, 名, 字串)`（會變的字也有上下標）。頁面載入順序 `story.js → live.js → … → fet-live.js → <頁>-story.js`。
- **踩過的坑**：`card()` 的列、`tx()` 在 SVG 裡 **`[[a|b]]` 分數和 `√{}` 不能用**（會變 HTML span，後面的元素全壞）→ 寫成 `a/(b)`、`√(…)`；要上下分數用 `frac()`。`card()` 外面不要再包 `g('a', …)`（字幕沒開 `a` 就整張不見）；step 指到不存在的陣列索引會出 NaN（用 `Math.min(j, n)`）。
- `live-check.js` 一頁約 100 秒，Bash 預設 120 秒 timeout，一次只跑一頁。

## 12/23：電路學 CH15（分支 `claude/vibrant-gauss-oglenc`）

- 新增 `circuits/ch15-part1～4.html`、`ch15-review.html`、`ch15-problems.html`，首頁卡片、錯題本、CH14 期末範圍標示都改好。這個分支已包含 `claude/jolly-tesla-92d4pj` 到 `2a31ec0` 的內容；**那個分支同時在做電子學 CH4**，兩邊之後要合併。
- 發佈時只上傳 `circuits/` 改過的檔，沒有動 `shared/` 和主頁。
- `prob-story.js`：攤平的分數後面直接黏字時自動加括號（½t² 不再變成 1/2t²）；`types-story.js` 字幕保留上下標、沒有說明時顯示算式。

## 12/23 做完的事

- **電子學第 4 次（期末）範圍**：使用者給 CH3_FINAL2、CH4_PART1、12/15、12/16 板書。做了 `electronics/ch3-part8.html`、`ch3-part9.html`、`ch4-part1.html`、`ch3-1215.html`、`ch4-1216.html`，首頁加 `#ex4` 帶、錯題本加三頁＋三個填充庫。細節在 `docs/NOTES-electronics.md` 最後一條、`electronics/docs/CONTENT_MAP.md` 檔尾。
- **（續）CH4_PART2／PART3、12/22、12/23 板書**：做了 `electronics/ch4-part2.html`（4-24～4-74）、`ch4-part3.html`（4-75～4-115）、`ch4-1222.html`、`ch4-1223.html`；首頁 `#ex4` 加卡片、錯題本加 ch4-part2／ch42c／ch4-part3／ch43c。

## 12/15～12/20 做完的事

- **電路學 CH14（14.4～14.12）**：`circuits/ch14-part2～5.html`（故事、推導、互動、Example／Practice）、`ch14-review.html`（觀念填充 72 題）、`ch14-problems.html`（章末題擴成整章 80 題，`ch14-prob2～4.js`）、波德圖工具 `assets/ch14-bode.js`。首頁卡片、錯題本、`circuits/docs/CONTENT_MAP.md` 都更新過。
- **CH14 小考衝刺頁** `circuits/ch14-quiz.html`（12/17 早上 9:00 小考用，時間表可打勾）。exbook 新增 `data-ids="id,id"` 屬性可以挑指定題目。產生器腳本當時在 scratchpad（`genq.py`），**已不保證存在**，之後直接改 HTML。
- `prob-story.js`：分數、根號在故事計算卡攤平成 `(a)/(b)`、`√(x)`；詳解某一步的 `eq` 是 `<svg>`（波德圖）時自成一幕放大。
- **`CLAUDE.md`「故事模式」再壓縮**（12/20）：補課／實物／題目先／名詞配圖的案例原文搬到 `docs/NOTES-story-history.md` 檔尾，`CLAUDE.md` 每條留一句規則（該節 2.8k → 2.0k 字元，已比對原文每一行都還在）。
- **`CLAUDE.md` 精簡**：61.7k → 32k 字元，各科歷史原文搬到 `docs/NOTES-*.md`（沒刪內容，已驗證每一行都還在），`CLAUDE.md` 最上面有目錄。

## 待辦

0. **電子學第 4 次範圍勘誤請使用者確認**（`electronics/docs/CONTENT_MAP.md` 檔尾）：12/15 乙班 Note (4)「0.1 (A)」、3-124 ±0.87%、3-152 K<sub>GS2</sub>、4-21 V<sub>DS</sub>(sat) 1.82 − 1；12/22 (6) v<sub>O</sub> 直流 0.82 → 2.5 V、12/22 r<sub>o</sub> 指數、12/23 ② 字跡。
0. **CH15 勘誤請使用者確認**（`circuits/docs/CONTENT_MAP.md`「CH15」）；期末如果還考 CH16，等使用者說。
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
