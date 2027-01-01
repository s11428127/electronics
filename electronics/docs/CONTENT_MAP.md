# 章節分類與上傳進度

課本依據：Donald A. Neamen, *Microelectronics: Circuit Analysis and Design*, 4th ed.（McGraw-Hill）
課程：2026 Fall

## 全書 16 章

| 章 | 英文章名 | 中文 | 狀態 |
|---|---------|------|------|
| 1 | Semiconductor Materials and Diodes | 半導體材料與二極體 | **PART 1～4 已完成** |
| 2 | Diode Circuits | 二極體電路 | 待上傳 |
| 3 | The Field-Effect Transistor | 場效電晶體 FET | 待上傳 |
| 4 | Basic FET Amplifiers | 基本 FET 放大器 | 待上傳 |
| 5 | The Bipolar Junction Transistor | 雙極接面電晶體 BJT | 待上傳 |
| 6 | Basic BJT Amplifiers | 基本 BJT 放大器 | 待上傳 |
| 7 | Frequency Response | 頻率響應 | 待上傳 |
| 8 | Output Stages and Power Amplifiers | 輸出級與功率放大器 | 待上傳 |
| 9 | Ideal Op-Amps and Op-Amp Circuits | 理想運算放大器與 Op-Amp 電路 | 待上傳 |
| 10 | IC Biasing and Active Loads | 積體電路偏壓與主動負載 | 待上傳 |
| 11 | Differential and Multistage Amplifiers | 差動與多級放大器 | 待上傳 |
| 12 | Feedback and Stability | 回授與穩定度 | 待上傳 |
| 13 | Operational Amplifier Circuits | 運算放大器電路 | 待上傳 |
| 14 | Nonideal Effects in Op-Amp Circuits | 運算放大器的非理想效應 | 待上傳 |
| 15 | Applications and Design of ICs | 積體電路應用與設計 | 待上傳 |
| 16 | Digital Electronics | 數位電子學 | 待上傳 |

## CH1 小節拆解

| 小節 | 內容 | 狀態 |
|------|------|------|
| 1.1.1 | Intrinsic Semiconductors 本質半導體 | ✅ CH1 PART 1 |
| 1.1.2 | Extrinsic Semiconductors 非本質半導體 | ✅ N 型於 PART 1、P 型與定量分析於 PART 2 |
| 1.1.3 | Drift and Diffusion Current 漂移與擴散電流 | ✅ CH1 PART 2 |
| 1.1.3（後段） | Einstein Relation 愛因斯坦關係 | ✅ CH1 PART 3 開頭（原講義 PART 3 投影片 1-16） |
| 1.1.4 | Excess Carriers 過剩載子 | ✅ CH1 PART 3 開頭（原講義 PART 3 投影片 1-17～1-18） |
| 1.2.1–1.2.2 | pn 接面熱平衡、逆向偏壓、接面電容 | ✅ CH1 PART 3 |
| 1.2.3–1.2.5 | 順向偏壓、理想 I–V、pn 接面二極體、溫度效應 | ✅ CH1 PART 4 |
| 1.2.5（崩潰） | Breakdown Voltage、累增／齊納、PIV | ✅ CH1 PART 5 §01、§02 |
| 1.3.1–1.3.2 | Diode Circuits: DC Analysis and Models（開關、半波整流、負載線、疊代、片段線性、定電壓降） | ✅ CH1 PART 5 §03～§07 |
| 1.4 | Diode Circuits: AC Equivalent Circuit | 待上傳 |
| 1.5 | Other Diode Types（Schottky、Zener…） | 待上傳 |
| 1.6 | Design Application: Diode Thermometer | ✅ CH1 PART 4（講義 1-54 的 NOTE） |

## CH1_PART1 逐頁對照（投影片 p.1–30）

| 投影片 | 主題 | 對應互動模組 |
|--------|------|-------------|
| p.1–2 | 課程封面、本章目標 | 首頁 Hero |
| p.3 | Notation：AC / DC / 脈動直流 | 01 訊號極性實驗室 |
| p.4–5 | 原子結構（碳）、週期表族別 | 02 原子殼層建構器 |
| p.6 | CH1 目錄 1.1–1.6 | 課程地圖 |
| p.7–9 | 半導體分類、元素/化合物半導體、E-MOSFET 補充 | 課程地圖說明 |
| p.10–15 | 殼層電子數、價電子、2n²、八隅體規則 | 02 原子殼層建構器 |
| p.16–17 | 離子鍵（Na + Cl） | 03 化學鍵實驗台 |
| p.18–19 | 共價鍵（Si 四面體、二維圖示） | 03 化學鍵實驗台、04 矽晶格 |
| p.20–21 | 能帶、Ec / Ev / Eg、三類材料能隙比較 | 05 能帶圖 |
| p.22–23 | 溫度與共價鍵、電子伏特 | 04 矽晶格熱擾動 |
| p.24 | Movement of Holes 電洞移動 | 06 電洞移動挑戰 |
| p.25–26 | ni = B·T^(3/2)·exp(−Eg/2kT)、室溫數值 | 07 ni 計算器 |
| p.27–30 | N 型：施體磷、P⁺ 離子、n ≈ Nd | 08 N 型摻雜實驗室 |

## CH1_PART2 逐頁對照（投影片 p.31–55）

| 投影片 | 主題 | 對應互動模組 |
|--------|------|-------------|
| p.31–32 | P 型：受體硼 B、B⁻ 負離子 | 01 N/P 型摻雜對照實驗室 |
| p.33–35 | 電子流 vs 電洞流、n/p 型總整理 | 02 總整理表 |
| p.36–39 | 元素 vs 化合物半導體觀念釐清 | 02 觀念釐清推導 |
| p.37 | 摻雜濃度 5×10²² × 10⁻⁸ = 5×10¹⁴ | 02 例題 |
| p.40–41 | 質量作用定律、Example 1.2 | 03 載子濃度計算器 |
| p.42–45 | 漂移電流、v_d 與 μ、J_n / J_p | 04 漂移方向實驗室 |
| p.46–48 | J = Q/t 的推導（補充教材） | 04 推導 |
| p.49–51 | 總漂移電流、σ 與 ρ、Example 1.3 | 05 導電度計算器 |
| p.52–54 | 擴散電流、Example 1.4 | 06 擴散電流實驗室 |
| p.55 | Brief Summary：總電流密度四項 | 07 四項組合器 |

## CH1_PART2 核心公式

```
質量作用定律   n₀·p₀ = nᵢ²（熱平衡，與摻雜量無關）
n 型          n₀ ≅ N_d ，p₀ = nᵢ²/N_d          （需 N_d ≫ nᵢ）
p 型          p₀ ≅ N_a ，n₀ = nᵢ²/N_a          （需 N_a ≫ nᵢ）
完整解         n₀ = N_d/2 + √((N_d/2)² + nᵢ²)
漂移速度       v_dn = −μ_n E（與 E 反向）  v_dp = +μ_p E（與 E 同向）
漂移電流密度   J_n = e·n·μ_n·E    J_p = e·p·μ_p·E    兩者皆與 E 同向
總漂移        J = e(n·μ_n + p·μ_p)E ≡ σE = (1/ρ)E
導電度/電阻率  σ = e(n·μ_n + p·μ_p) [(Ω·cm)⁻¹]，ρ = 1/σ [Ω·cm]
擴散電流密度   J_n = +e·D_n·(dn/dx)    J_p = −e·D_p·(dp/dx)
矽的常數       μ_n = 1350、μ_p = 480 cm²/(V·s)；D_n = 35、D_p = 12 cm²/s
總電流密度     J = e(nμ_n + pμ_p)E + e·D_n(dn/dx) − e·D_p(dp/dx)
```

## 講義勘誤紀錄（CH1 PART 2）

1. **載子移動率單位寫成立方**（投影片 p.44 與 p.45，出現兩次）：
   寫成 `μ_n = 1350 cm³/(V−sec)`、`μ_p = 480 cm³/(V−sec)`，
   正確為 **cm²/(V·s)**。由 μ = v/E 反推：(cm/s)/(V/cm) = cm²/(V·s)。
   佐證：同份講義 p.50 貼的課本 Example 1.3 原文即寫 cm²/V–s。數值本身正確。

已重算並確認正確：p.37 摻雜濃度、Example 1.2(a)(b)、p.44 J_n 兩次變號、
Example 1.3（σ = 1.73、J = 173 A/cm²、A = 5.78×10⁻⁶ cm²）、
p.53 擴散公式正負號、Example 1.4（187 A/cm²）。

## CH1 PART 1 補充推導（後續加上）

應要求補上三段完整推導，不只給結論公式：

1. **ni 公式裡的 T^(3/2) 與 2kT 的「2」從哪來**：
   N_c、N_v ∝ T^(3/2) → n·p = N_cN_v·e^(−Eg/kT) → nᵢ² 就是它 →
   開根號後 e 的指數變成 −Eg/**2**kT、T^(3/2)·T^(3/2) 開根號回到 T^(3/2)，
   其餘常數全部打包進 B。
2. **n₀p₀ = nᵢ² 與摻雜量無關的證明**。
3. **n₀ = N_d/2 + √((N_d/2)² + nᵢ²) → n₀ ≈ N_d 的完整推導與成立條件**。

另加兩個可調數字的互動例題：`#ex-ni`（拉 T 與 Eg 看兩項各自的貢獻，附對數長條圖）、
`#ex-np`（拉 N_d 與 T，顯示近似 n₀ ≈ N_d 的誤差百分比與何時失效）。

## CH1 PART 1 故事模式（試做）

仿使用者提供的解說動畫影片：15 個畫面、78 步，一次一句字幕，點一下或滑一下前進，可自動播放。
主線謎題（數字全部取自講義）：純矽 5×10²² 個原子只有 nᵢ ≈ 1.5×10¹⁰ 個自由電子（差 12 個 0）；
摻雜 1 : 10⁸ → N_d = 5×10¹⁴，自由電子多約 3 萬倍 —— 為什麼？

| # | 畫面 | 對應投影片 |
|---|------|-----------|
| 00 | 一億分之一的魔法（謎題） | p.25–27 的數字 |
| 01 | 電流：電荷要能動 | p.2 載子 |
| 02 | 原子：原子核、殼層、2n²、價電子 | p.4、p.11–12 |
| 03 | 價電子決定族數（B 3A／Si 4A／P 5A） | p.5、p.12–13 |
| 04 | 八隅體規則 | p.14–16 |
| 05 | 離子鍵（Na → Cl） | p.16–17 |
| 06 | 共價鍵、矽晶格、0 K 是絕緣體 | p.18–19、p.22 |
| 07 | 能帶：價帶、導帶、Eg、eV | p.20–21、p.23 |
| 08 | 熱擾動：電子–電洞對、n = p | p.22 |
| 09 | 電洞移動（椅子比喻 → 晶格） | p.24 |
| 10 | 本質載子濃度 nᵢ 與溫度 | p.25–26 |
| 11 | 摻雜：磷的第 5 個電子、P⁺、施體 | p.27–28、p.30 |
| 12 | N 型、多數／少數載子、電中性 | p.27、p.29–30 |
| 13 | n ≈ N_d | p.29 |
| 14 | 恍然大悟 + 預告 PART 2（硼） | — |

溫度那一段用 Eg = 1.1 eV 估算：400 K 約 300 倍、500 K 一萬多倍（用 1.12 eV 算比例也差不多）。

## 下一份檔案預期銜接

1.1.4 過剩載子（Excess Carriers）→ 1.2 pn 接面（The pn Junction）。


## 考前複習

| 頁面 | 內容 | 狀態 |
|------|------|------|
| `hw1.html` | HW1 考前總複習（範圍內原題 1～10 ＋ 100 題仿作業，每題 10 題） | ✅ 10/4 加題 |
| `midterm1.html` | 第一次期中考（10/5）：老師範例「半導體整合計算題組」五題（nᵢ → 多數／少數 → 漂移 J → V<sub>bi</sub> → C<sub>j</sub>，參考解答已驗算全對）、可改數字整條鏈重算、10 畫面故事、仿題組 A～D ＋ 🎲 隨機組、公式總表、觀念速查 | ✅ 10/4 |

## 原講義 PART 3／PART 4 的拆法（2026-10）

老師的 PART 3 講義前 15 頁（電流密度、漂移／擴散）跟 PART 2 同主題，所以**併進 CH1 PART 2 頁**；1-16～1-18（愛因斯坦關係、多出載子）10/3 依使用者要求放回 **CH1 PART 3 頁開頭**（故事模式開頭也補了 7 個畫面）。網頁每一節標題旁的小標籤 `原講義 PART x` 標出來源。

| 原講義 | 投影片 | 網頁位置 |
|--------|--------|---------|
| PART 3 | 1-1～1-15（漂移／擴散改版、I vs J、四步推導、擴散方向練習） | CH1 PART 2 §04、§05–§08 |
| PART 3 | 1-16～1-18（愛因斯坦關係、多出載子） | CH1 PART 3 §01、§02 |
| PART 3 | 1-19～1-27（接面形成、空乏區、V_bi、Example 1.5） | CH1 PART 3 §03、§04 |
| PART 3 | 1-28～1-31（偏壓接法、逆偏、I_S） | CH1 PART 3 §05 |
| PART 3 | 1-32～1-37（接面電容、Example 1.6、變容二極體） | CH1 PART 3 §06 |
| PART 4 | 1-38～1-43、1-45（順偏、少數載子注入、Fig 1.16） | CH1 PART 4 §01 |
| PART 4 | 1-44、1-46、1-47（理想 I–V、Example 1.7） | CH1 PART 4 §02 |
| PART 4 | 1-48（60 mV／decade、Fig 1.18） | CH1 PART 4 §03 |
| PART 4 | 1-48、1-49（理想二極體模型） | CH1 PART 4 §04 |
| PART 4 | 1-50～1-53（溫度效應） | CH1 PART 4 §05 |
| PART 4 | 1-52、1-54（二極體溫度計 Fig 1.47／1.48） | CH1 PART 4 §06 |
| PART 4（V3） | 1-85～1-105（與舊版 PART 4 同內容，改編號） | CH1 PART 4（不動） |
| PART 4（V3） | 1-89、1-93～1-97（實際 I–V 含崩潰、半波整流 4.3 V、理想／定電壓降模型、補充數學式） | CH1 PART 5 §00 複習、§03 |
| PART 4（V3） | 1-106、1-111（崩潰電壓、PIV、齊納二極體） | CH1 PART 5 §01 |
| PART 4（V3） | 1-107～1-110（累增、齊納、摻雜與 BV） | CH1 PART 5 §02 |
| PART 4（V3） | 1-112～1-115（非線性二端元件、v_D／i_D 定義、開關模型、半波整流） | CH1 PART 5 §03 |
| PART 4（V3） | 1-116～1-119（直流分析方法、圖形法、負載線、Problem 設計 R） | CH1 PART 5 §04（＋ Example 1.8 依課本補） |
| PART 4（V3） | 1-120～1-122（片段線性模型、Example 1.9） | CH1 PART 5 §05 |
| PART 4（V3） | 1-123～1-125（定電壓降＋負載線、Fig 1.30 A～D） | CH1 PART 5 §06 |
| PART 4（V3） | 1-126（逆偏 Q 點） | CH1 PART 5 §07 |

### 勘誤摘要
- PART 3 1-21：N 區只剩 P⊖ → **P⊕**
- PART 3 1-25：build-in → **built-in**
- PART 3 1-27：靜電流 → **淨電流**；「V_bi ≃ 0.7 V」與導通電壓混用（請確認）
- PART 3 1-17：excess electronics → **electrons**；n·p > nᵢ² 嚴格應為 ≠
- PART 4 1-49：理想二極體導通標 I_F → ∞ 錯，R_F = 0 是因為 V_F = 0
- PART 4 1-42：Practice diode → **practical diode**
- PART 4 1-44：矽 I_S 範圍 10⁻¹³～10⁻¹⁸ A（課本為 10⁻¹⁸～10⁻¹²，請確認）
- PART 4 V3 1-89：Practice diode → **practical diode**
- PART 4 V3 1-93、1-95、1-97：水平段標「導通、等效電阻 ∞」→ **不導通（截止）**
- PART 4 V3 1-97：i_D ≥ 0 V → **i_D ≥ 0**
- PART 4 V3 1-107：累積崩潰 → **累增崩潰**；英文框 colliding with the fixed ions → 撞晶格原子／共價鍵（請確認）
- PART 4 V3 1-120：slop → **slope**
- PART 4 V3 1-122 (3)：V_γ = 0.7 V → 2.15 mA 是 r_f = 0 的結果；r_f = 10 Ω 為 2.14 mA（請確認）
- 數值驗算（程式）：Ex 1.8 V_D = 0.61906 V、I_D = 2.1905 mA；Ex 1.9 I_D = 2.1891 mA、V_D = 0.6219 V、P_D = 1.361 mW；Problem R = 1.991 kΩ；Fig 1.30 A 2.15／B 1.075／C 0.9／D 0.45 mA（指數公式 2.19／1.10／0.951／0.480）


## HW1（Issued 28/09/2026 · Due 17/10/2026）與 10/5 考試範圍

- 考試範圍：CH1 PART 1 ～ PART 4 §01（原講義 PART 4 第 8 頁；第 7 頁已介紹 i<sub>D</sub> 公式，Example 1.7 未教）。
- 題庫 `assets/hw1-bank.js`（作答元件 `shared/hw.js`）：第 1～10 題原題 ＋ 每題 5 題仿作業。總複習頁 `hw1.html`。
- 對應：1→PART1 #lattice、2→#dope、4→#holemove；3→PART2 #ptype、5→#drift、6→#diff；7→PART3 #form、8→#vbi、9→#rev；10→PART4 #fwd。
- 第 11 題（溫度，PART 4 p.13–16）、第 12 題（崩潰）尚未教到，先不放。崩潰內容已做進 CH1 PART 5 §01、§02，等原題確認後再加題。
- 第 4 題依講義 PART 1 p.24「其實電洞不會移動」：電洞不會自行移動、但會協助導通；離子不會移動、不會導通。
- 課本 Problem 1.2、1.9、1.14、1.16、1.17、1.20、1.25、1.36、1.37 原文尚未取得。

## CH1 課本練習題（10/5，`practice1.html`）

使用者上傳課本第一章 PDF（Neamen 4e），要求「依考試範圍出題、題目從講義出、中英都要先中文」。
- ★ 作業指定進階題：Problem 1.2、1.9、1.14、1.16、1.17、1.20、1.25（範圍內）＋ 1.36、1.37（溫度效應，範圍外，標延伸）
- Exercise 1.1～1.6、TYU 1.1～1.6（課本附答案，已驗算；TYU 1.3 課本用 σ 四捨五入後得 0.616）
- 章末習題 1.1、1.3～1.8、1.10～1.13、1.15、1.18、1.19、1.21、1.23（自己解、程式驗算）
- Review Questions 1～7；延伸：Exercise 1.7、TYU 1.7（I–V 代入，Example 1.7 還沒教）

## CH1 PART 4 課本例題與練習（10/15，比照 PART 5）

題庫 `assets/ch1-part4-ex.js`（`__CH14EX`，故事畫圖共用 `ch1-part5-kit.js` 的 `__K15`），每題都有 🎬 圖解故事；頁面加「選小節」picker。

| 小節 | 題目 | 答案（程式驗算） |
|---|---|---|
| 01 fwd | 自編：順偏 0.6 V 的 p<sub>n</sub>(0) | 2.37×10<sup>14</sup> cm<sup>−3</sup>（N<sub>d</sub> 的 2.4%，低注入） |
| 02 iv | Example 1.7 | +0.7 V：4.93 mA；−0.7 V：−10<sup>−14</sup> A |
| 02 iv | Exercise 1.7 | 0.563、0.641 V；0.443、0.521 V（同課本） |
| 02 iv | TYU 1.7 | 0.154 µA、7.20 µA、0.337 mA；−10<sup>−16</sup> A（同課本） |
| 03 dec | 自編：60 mV／decade | 0.710、0.590 V；×101；n = 2：0.770、0.530 V |
| 04 ideal | 自編：理想模型 5 V／1 kΩ | 5 mA；0、−5 V；扣 0.7 V：4.3 mA |
| 05 temp | TYU 1.8 | 0.450 V（同課本） |
| 06 thermo | 課本 §1.6 Design Application | 0.5976 V、0.960 mA；0 °F 0.676 V、100 °F 0.579 V；0.620 V → 287.4 K |

## CH1 PART 6（10/27，`ch1-part6.html`）＋ CH1 PART 7（10/31 拆出，`ch1-part7.html`）＝ 原講義 PART 5（V3，投影片 1-1～1-34）

**10/31 使用者要求拆頁**：PART 6 只留前半（故事一、#basics～#qdes，投影片 1-1～1-12）；故事二與 #cap～#zd（投影片 1-13～1-34）搬到 PART 7（`ch1-part7-story.js`，story id `ch1-part7`；小節編號改成 01～06，小節 id 不變）。互動模組、例題、題庫仍共用 `ch1-part6.js`、`ch1-part6-ex.js`、`ch1-part6-concept.js`（`ch16c`）；測驗題 `p: 7` 的放 PART 7（`body[data-part="7"]`）；名詞圖鑑 set `e16`（PART 6，5 張）／`e17`（PART 7，10 張）；勘誤 ①②③ 在 PART 7、錯字那條在 PART 6。

網頁 PART 5 已放原講義 PART 4（V3），使用者看過不動，所以原講義 PART 5 開新頁「CH1 PART 6」。兩段故事：`#story`（小訊號，24 幕）、`#story2`（倉庫：電容、開關、二極體家族，24 幕）＋ 名詞圖鑑 `#terms-pic`（`assets/diode-terms.js` set `e16`）。

| 節 | 講義 | 內容 | 例題／練習 |
|---|---|---|---|
| map | 1-1、1-2 | 1.3.3 SPICE vs 手算、主線 | — |
| 01 ss | 1-2、1-3 | 直流＋小交流、符號大小寫 | 自編：0.65 V＋5 mV → 0.720 mA、36.1 Ω、±0.138 mA（精確 +0.153／−0.126） |
| 02 rd | 1-3～1-5、1-11、1-12 | r<sub>d</sub> = V<sub>T</sub>/I<sub>DQ</sub> | 講義 1-12：105.24 μA、4.048 mA/V、247 Ω |
| 03 dcac | 1-6～1-8、1-10 | DC／AC 拆電路、重疊 | Example 1.11：0.88 mA、4.4 V、29.5 Ω、19.9 μA、0.0995 V |
| 04 qdes | 1-9 | Q 點設計、截止失真、非線性失真 | 自編：V<sub>PS</sub> = 1 V、0.5 sin → 截止 20.5%、需 &gt; 1.1 V |
| 05 cap | 1-13～1-15、1-18 | 擴散 vs 接面電容 | 自編：2 mA、10 ns → C<sub>d</sub> 385 pF |
| 06 sseq | 1-16、1-17 | r<sub>d</sub> ∥ C<sub>d</sub>（＋C<sub>j</sub>、r<sub>s</sub>） | 自編：26 Ω、192 pF → f<sub>c</sub> 31.9 MHz、10f<sub>c</sub> 2.59 Ω |
| 07 sw | 1-22～1-27 | 開關暫態 t<sub>s</sub>、t<sub>f</sub> | 自編：5 mA／5 mA、τ 20 ns → t<sub>s</sub> ≈ 13.9 ns（τ ln(1+I<sub>F</sub>/I<sub>R</sub>)，課本延伸） |
| 08 opto | 1-19～1-21 | 太陽能電池、光二極體、LED、光通訊 | 自編：光通訊兩端偏壓、0.1 mA、1 V；可改數字例題 LED 限流電阻 |
| 09 sbd | 1-28～1-31 | 蕭特基 | Example 1.12：0.539 V、0.299 V |
| 10 zd | 1-32～1-34 | 齊納 | Design Example 1.13：1.47 kΩ、16.8 mW |

- 題庫：`assets/ch1-part6-ex.js`（`__CH16EX`，另匯出故事小元件 `__K16`：橫二極體、交流源、Example 1.11 電路 `c111`、少數載子倉庫 `store`、齊納電路 `zCirc`）、`assets/ch1-part6-concept.js`（`__CH16C`，name `ch16c`，80 題）。
- 勘誤：① 1-13 Remark C<sub>j</sub> ≫ C<sub>d</sub> 應為 C<sub>d</sub> ≫ C<sub>j</sub>；② 1-27「掉落時間 t<sub>s</sub>」應為 t<sub>f</sub>（請確認）；③ 1-22 左下「逆偏切到零偏」（請確認）；④ 1-2「個」→「各」。

## CH2 PART 1（10/27，`ch2-part1.html`）＝ 原講義 CH2 PART 1（V1，投影片 2-1～2-7）

故事 18 幕（充電器謎題 → 複習二極體模型 → 拆充電器 → 變壓器 → 三種情況 → VTC → 波形 → PIV）；名詞圖鑑 set `e21`。

| 節 | 講義 | 練習（程式驗算） |
|---|---|---|
| 01 psu | 2-2～2-4 | 自編：110 V、10:1、0.7 V → 155.6／15.56／14.86 V |
| 02 xfmr | 2-5 | 自編：110→12 V rms → 9.17:1、16.97 V、16.27 V |
| 03 hwr | 2-5、2-6 | 講義 2-6：−3／0.4／5 V（R = 1 kΩ）→ 5 V 時 4.3 mA |
| 04 wave | 2-7 | 講義 2-7：10 sin ωt → 9.3 V、4.01°～175.99°（47.8%）、PIV 10 V |

- 題庫：`assets/ch2-part1-ex.js`（`__CH21EX`，匯出變壓器小元件 `__K21`）、`assets/ch2-part1-concept.js`（`__CH21C`，name `ch21c`，32 題）。
- 勘誤：2-6、2-7 的 V<sub>r</sub> 應為 V<sub>γ</sub>。

## CH2 PART 2、3（11/4，`ch2-part2.html`、`ch2-part3.html`）＝ 老師上課板書掃描（整流器 19 頁、截波／箝位 30 頁）

PART 2（故事 10 幕）：01 chg 電池充電器、02 fwc 中間抽頭、03 brg 橋式、04 cmp 比較與設計。PART 3（故事 9 幕）：01 shunt、02 series、03 bidir、04 clamp。共用 `assets/ch2-common.js`（`__c2`：小測驗引擎＋畫圖小工具）。

| 題 | 程式驗算 |
|---|---|
| Example 2.1（24 sin ωt、12 V、100 Ω、0.6 V） | 114 mA、31.7°～148.3°、32.4 %、PIV 36 V |
| 電池 6 V 變體 | 15.96°～164.04°、41.1 % |
| Example 2.2（120 V rms、輸出峰值 9 V、0.7 V） | 中間抽頭 9.7 V／6.86 V／17.5／18.7 V；橋式 10.4 V／7.35 V／16.3／9.7 V |
| 箝位（5 sin ωt、V_B 1 V、0.7 V） | V_C 3.3 V、最大 1.7 V、最小 −8.3 V |

- 題庫：`ch2-part2-ex.js`（`__CH22EX`）、`ch2-part2-concept.js`（`__CH22C`，name `ch22c`，32 題）；`ch2-part3-ex.js`（`__CH23EX`）、`ch2-part3-concept.js`（`__CH23C`，name `ch23c`，32 題）。期中考 2 總複習擴到 339 題。
- 待使用者確認（手寫看不清）：「參考」頁的並聯截波變形（V_B−V_γ／V_γ−V_B）沒收進來；串聯截波極性；Example 2.7 的 R、V_B1、V_B2、峰值；橋式 PIV。
- 這兩頁沒有做圖解故事版的 exbook（練習只有步驟）。

## 10/31 使用者回饋：補課與「兩種模型怎麼選」

- CH1 PART 6：使用者看不懂故事裡的「藍色框」、不懂它跟交流的關係 → 故事一在「三個量」之後插補課 K1～K5（水龍頭把手比喻 → v<sub>D</sub>(t) 波形 → 轉 90° 放到曲線下面 → 往上找曲線、往左讀電流 → 先整理一下），「那一小段幾乎是直的」和「交流太大 ①」改用課本 Fig 1.34 式的完整圖（`FF(amp)`：曲線右上、電壓波形在下、電流波形在左、虛線投影）。頁面加 `#basics` 補課小節（完整小訊號圖動畫 `cv-bs`、例題 `ex-bs`、8 題觀念填充 sec `basics`）。
- CH1 PART 5：使用者不懂「為什麼要再簡化、片段線性和定電壓降的功用與區別」→ 故事在定電壓降之後加 5 幕（兩種模型差一顆 r<sub>f</sub> → Example 1.9 比一比 2.189 vs 2.200 mA 差 0.5% → 量身高要不要算頭髮 → R = 50 Ω 時 73.3 vs 88.0 mA 差 20% → 先整理：怎麼選，差 ≈ r<sub>f</sub>/R）；頁面加 `#mcmp` 小節（模組 `cv-mc`、例題 `ex-mc`、練習 `p5-cmp` 附圖解故事、測驗 +2 題）。
- CH1 PART 6（10/31 第二批）：使用者問「r 是什麼關係、為什麼要微分、微分後為什麼變成 I<sub>DQ</sub>/V<sub>T</sub>」→ 故事加 D1～D4（斜率是什麼 → 多推 10／1／0.1 mV：93.8／78.4／77.1 → 76.9 mA/V → 存款利息比喻：每 1 mV 多 1/26 → r<sub>d</sub> = V<sub>T</sub>/I<sub>DQ</sub>）與 E1～E3（r<sub>d</sub> vs PART 5 的 r<sub>f</sub>：一條線用到底 vs Q 點切線；平均坡度 vs 腳下坡度；交流裡沒有 V<sub>γ</sub>）；頁面加 `#rdrf` 小節（割線→切線模組 `cv-rf`、例題 `ex-rf`、8 題觀念填充）。

## 期中考 2（11/9）範圍與觀念填充（11/1）

使用者：範圍 = CH1 PART 4 §02（I–V 關係）～ CH2 PART 1（最後上傳的講義）；每一節後面都要像電路學一樣有用選的填充題。
- 新題庫：`assets/ch1-part4-concept.js`（`__CH14C`，`ch14c`，§02～§06 共 40 題）、`assets/ch1-part5-concept.js`（`__CH15C`，`ch15c`，00～07 共 72 題）。每題考點都取自該節講義內文／陷阱框。
- 原有：`ch16c`（PART 6、7 共 96 題）、`ch21c`（CH2 PART 1 共 32 題）→ 範圍內合計 240 題。
- 總複習頁 `review2.html`（30 節，hero 有整頁 🔄／↺／🔀 工具列）；首頁加 11/9 考試範圍提示框，PART 4～7、CH2 PART 1 卡片與 hero 加「✓ 11/9 考試範圍」；PART 4 的「還沒教到」改成 11/9 範圍。

## 11/1：CH1 PART 4 §06 二極體溫度計重寫

使用者：「溫度計那邊講義看不懂，公式亂七八糟」。→ 小節開頭加補課故事 `#thermo-story`（`assets/ch1-part4-thermo-story.js`，12 幕：謎題 0.579 V → 複習越熱越低 → 水銀溫度計比喻 → 電流要固定（量體溫不能剛跑完步）→ 15 V＋15 kΩ → 先整理 → 三點連直線 → 公式每個數字 → 斜率 −1.74 mV/K → 反解 T → 解謎 311 K ≈ 38 °C）；`.eq` 改成兩行（V<sub>D</sub> 式、T 式）；推導改成「五步看懂」，能隙那段收進「課本延伸（不用背）」。小遊戲、例題、練習、填充題不變。

## 11/1：PART 4 期中考 2 加碼填充（英文先＋計算）

`ch14c` 每節（iv、dec、ideal、temp、thermo）再加 7 題：4 題英文觀念＋3 題計算（id `c14<sec>-e1～e7`，編號 -9～-15），共 75 題。
item 有 `zh` → `shared/hw.js` 以英文題幹為主，中文收在「中文翻譯」`details.hw-zh`；`calc: true` 標籤顯示「計算」。數字以程式驗算（V_T = 0.026 V）。

## 11/25：CH3 場效電晶體 PART 2、PART 3（＋11/24 板書）

使用者給原講義 CH3 PART 2（3-1～3-23）、CH3 PART 3（3-1～3-40；前 23 頁同 PART 2）、11/24 甲班板書（5 頁 PDF）。要求：內容全部照講義＋板書、不要多編；講義板書出現的一定要有；**圖要多，每段文字旁邊配對應的圖**（使用者選「兩種都要」：講義原圖截圖＋重畫圖）；練習「Example 3.1 改數字＋仿題」。段考後使用者說不需要額外改版型（速背卡、題目先等都不用）。

| 網頁 | 原講義 | 小節 |
|---|---|---|
| `ch3-part2.html` | PART 2 p.1～23＋板書 ①～④ | 01 fet（p.2、3、8）02 struct（3、4、16）03 type（5～7）04 field（8～10）05 moscap（11～15）06 nmos（16～19）07 on（20～23＋板書） |
| `ch3-part3.html` | PART 3 p.24～40（＋p.20 的 K<sub>n</sub> 補充）＋板書 ⑤ | 01 small（24、26）02 pinch（25～29）03 regions（30～32）04 kn（20、32、33）05 ex31（34、35）06 pmos（36～38）07 table（39、40） |
| `ch3-1124.html` | 11/24 板書 | 純板書：Name → Device/Symbol、五步驟、Bias、偏壓電路、i<sub>D</sub>–V<sub>DS</sub> |

- 原圖截圖：`electronics/img/ch3/*.jpg`（pdftoppm 150 dpi → convert 裁切），內文 `.tf` 元件（`shared/app.css`：文字左、圖右；`figure.tf-orig` 原圖點一下全螢幕放大 `.lbx`；`.tf-fig[data-k3]` 重畫圖）。
- 共用畫圖：`assets/ch3-kit.js`（`__K3`：mos 剖面、cap MOS 電容、sym 符號、bias 偏壓電路、iv 曲線族、具名圖庫 F/H、名詞圖鑑 e32／e33）；`assets/ch3-common.js`（`__c3.bench` SVG 互動模組、`__c3.quiz`）。
- 題庫：`ch3-part2-concept.js`（`__CH32C` ch32c，56 題）、`ch3-part3-concept.js`（`__CH33C` ch33c，56 題）、`ch3-part3-ex.js`（`__CH33EX`：Example 3.1＋7 題自編仿題）。
- 驗算：Example 3.1 K<sub>n</sub> = 1.402 mA/V²、0.224 mA、2.016 mA；仿題 W=40 μm → 2.80、1.79 mA；t<sub>ox</sub>=100 Å → 2.80；v<sub>GS</sub>=1.2、v<sub>DS</sub>=0.5 → 0.77 mA、v<sub>DS</sub>=1.5 → 0.896 mA；PMOS K<sub>p</sub>=1、V<sub>TP</sub>=−0.5、v<sub>SG</sub>=1.5：v<sub>SD</sub>=2 → 1.0 mA、0.4 → 0.64 mA。故事 PART 3 謎題 v<sub>DS</sub> 0.2 → 2.2 V：0.616 → 2.016 mA。
- 勘誤（請確認）：3-20 括號 V<sub>TP</sub> → V<sub>TN</sub>；3-23「v<sub>SG</sub> &lt; V<sub>TP</sub> &lt; 0」→ v<sub>SG</sub> &gt; |V<sub>TP</sub>|；3-32 ε<sub>ox</sub> 8.55 → 8.85 × 10<sup>−14</sup>；板書「h<sup>+</sup>：D → S」應指電流方向；板書兩個 (4)，後者應為 (5)；板書「產生電路」應為產生電流（請確認）。

## 12/5：首頁依考試分段

- 使用者：把第 2 次和第 3 次考試範圍分開。
- 第 1 次（10/5，已考完）：CH1 PART 1 ～ PART 4 §01。第 2 次（11/9，已考完）：CH1 PART 4 §02 ～ CH2 PART 3。
- **第 3 次：CH3 起**（目前 CH3 PART 2、PART 3）；範圍終點老師還沒公布，公布後補 `.scope-end`。
- 首頁：最上面藍框 `.scope-end.scope-now`（第 3 次），章節區分兩段 `h2.exam-band`：`#ex3`「🎯 第 3 次考試範圍」（CH3 獨立成一組，原本誤放在 Chapter 2 群組裡）在上、`#ex12`「第 1、2 次考試（已考完）」在下；CH3 卡片與頁面 hero 加「🎯 第 3 次考試範圍」，11/9 卡片標籤改「✓ 第 2 次（11/9）考試範圍」。

## 12/5：CH2 PART 4（段考後 CH2 後半）＋ CH3 PMOS 板書

使用者給：Chapter 2（2026 Fall FINAL，49 頁）、CH3 PART 1（14 頁，＝ PART 2 前 14 頁，只差幾個字，沒新內容）、11/17 板書（箝波器）、11/18 板書（箝位整理、Example 2.9、PMOS 剖面）、11/25 板書（E-PMOS 五步驟；檔名標題誤寫 20261225）。另附的 CH3 PART 2、PART 3、11/24 板書跟 11/25 那次給的是同一份（md5 相同）。要求：只放講義＋板書的內容，補充只在能更快理解時才放。

| 網頁 | 原講義 | 小節 |
|---|---|---|
| `ch2-part4.html` | Chapter 2 FINAL p.15～48（2-1～14 同 PART 1、2，不重複）＋ 11/17、11/18 板書 | 01 filter（15、16）02 ripple（17～20，Ex 2.3）03 dcur（21～25）04 design（26，Design Ex 2.4）05 clamp（37＋11/17、11/18）06 multi（38～42＋11/18，Ex 2.9）07 ex211（43、44）08 logic（45～48，OR／AND、Smith HW）📎 ref（27～36 老師標「參考」：倍壓、齊納，收在 details） |
| `ch3-part3.html#pmosb` | 11/18 板書 ⑤⑥、11/25 板書 | 06+ E-PMOS 五步驟（8 題填充 sec `pmosb`） |
| `ch2-1117.html`、`ch2-1118.html`、`ch3-1125.html` | 純板書 | |

- 檔案：`assets/ch2-part4.js`（波形圖 `w_filt w_rip w_cur w_clamp` 掛到 `__K3.F`、8 個 SVG 模組、6 個可改數字例題、測驗、名詞圖鑑 e24；`window.__c24 = { embed, solve }`）、`ch2-part4-concept.js`（`__CH24C` ch24c，64 題）、`ch2-part4-story.js`（18 幕）。電路圖加進 `ch2-figs.js`：`filt ex29 ex211 orG andG smOR smAND zreg`；內文用 `<div class="tf-fig" data-c2f="key">` 掛圖。頁面借用 `ch3-kit.js`、`ch3-common.js`（bench、quiz、燈箱）。
- 原圖：`img/ch2/s2-NN.jpg`（整張投影片）、`img/ch2/bd-17-N.jpg`、`bd-18-N.jpg`；`img/ch3/bd-1125-N.jpg`、`bd-1118-p/c.jpg`。
- 驗算：Ex 2.3 C = 41.7 μF；Design 2.4 R = 100 Ω、v<sub>S,rms</sub> 9.48 V、N<sub>1</sub>/N<sub>2</sub> 12.7、C 1667 μF、i<sub>D,peak</sub> 2.504 A、i<sub>D(avg)</sub> 132.1 mA、PIV 12.7 V；Ex 2.9 v<sub>I</sub>=0：0.62 mA、1.9 V、1.2 V；v<sub>I</sub>=4：0.83／0.2／0.63 mA、4 V、3.3 V；Ex 2.11 全 ON 時 I<sub>D2</sub> = −0.86 → D2 OFF：1.43、0.86 mA、V<sub>A</sub> −2.15 V、V<sub>B</sub> −0.7 V；OR 0.43／0.215 mA；Smith 2.3 mA、3.3 mA。箝位例題（自編，同 PART 3）V<sub>M</sub> 5、V<sub>B</sub> 1、V<sub>γ</sub> 0.7 → v<sub>C</sub> 3.3、v<sub>O</sub> 1.7～−8.3 V。
- 勘誤（請確認）：2-18「V<sub>r</sub> ≜ −V<sub>L</sub>」少 V<sub>M</sub>；11/17 板書②「V<sub>M</sub> &lt; v<sub>S</sub> &lt; V<sub>B</sub>+V<sub>γ</sub>」寫反；2-29、2-30 的 V<sub>r</sub> 應為 V<sub>γ</sub>；2-40 圖上紅字「1.0k」應為 10 k；11/25 板書「Basing」→ Biasing、「substract」→ substrate；11/25 粉筆 y = 5(6x − x²) 數字看不清。
- 首頁：第 3 次考試範圍改成「段考後的 CH2 後半＋CH3」，`#ex3` 段多一組「Chapter 2 · 二極體電路（段考後）」放 CH2 PART 4 卡。

## 12/6：CH2 PART 4 改版（版型 v2）

使用者：不要講義截圖、整理成好看的；每種情況畫圖；公式不要左右滑；Example 不要滑桿；每節填充前加計算題。
- 小節重排成 7 節：01 filter（含 #ripple）02 dcur 03 design 04 clamp 05 multi 06 ex211 07 logic ＋ 📎 ref。
- 新圖（`ch2-figs.js`）：`filtOn filtOff bridgeC clA clB clC ex29a ex29b ex211a ex211b or00 or50 or55 and00 smORp smANDp`；波形 `w_fh`（`ch2-part4.js`）。
- 計算練習 `assets/ch2-part4-ex.js`（`__CH24EX`，13 題）：半波 V<sub>r</sub> 1.0 V；全波 C 833 μF；Ex 2.3 電容改半波 0.40 V；二極體電流 0.2 rad／0.53 ms／324／167／10.6 mA；設計 9 V 90 mA 4%：100 Ω、16.3、2083 μF、2.09 A、98 mA、9.7 V；箝位 8 sin、2 V、0.7：5.3、2.7、−13.3；理想箝位 5、0、−10；Ex 2.9 v<sub>I</sub> = 1：1.9／1.2 V、v<sub>I</sub> = 3：0.73／0.4／0.33 mA；Fig 2.40 R<sub>2</sub>→−5 V 全 ON 0.86／0.14／0.72；R<sub>3</sub>→−10 V：1.43／1.86 mA、−2.15 V；OR 3、5 → 4.3 V 0.43 mA；AND 2、5 → 2.7 V 0.23 mA。
- 拿掉：講義截圖（`img/ch2/s2-*.jpg` 刪除）、6 個 liveExample、二極體電流與 Ex 2.9 的模組。

- 12/6：使用者問 CH3 PART 1 是不是不見了 → 首頁加「CH3 PART 1」卡片連到 `ch3-part2.html#fet`，PART 2 頁 01～05 節 part-tag 改「原講義 CH3 PART 1、2」。

## 12/6：CH3 改成版型 v2 ＋ PART 4、5 ＋ 12/1、12/2 板書

使用者：「CH3 也照 CH2 PART 4 的新方式改，後面我給你的範圍也是」。給 CH3_PART4_1（3-1～3-62）、CH3_PART5_1（3-1～3-93，涵蓋 PART 4）、12/1 板書（3 頁）、12/2 板書 V2（11 頁）。兩份板書 PDF 第 1 頁都是封面。

| 頁面 | 講義／板書 | 小節 id |
|---|---|---|
| `ch3-part2.html`（重寫 v2） | 3-1～3-23＋11/24 板書 | fet struct type field moscap nmos on |
| `ch3-part3.html`（重寫 v2） | 3-24～3-35＋12/1 板書（交流模型） | small pinch ac regions kn ex31 |
| `ch3-part4.html`（新） | 3-36～3-68＋11/25、12/2 板書 | pmos pmosb table ex32 sym dmos dpmos cmos sum |
| `ch3-part5.html`（新） | 3-69～3-93＋12/1 板書 | clm body other（次臨界、崩潰、溫度：`details.ref-fold` 參考，不出題）dcwhy dc |
| `ch3-1201.html`、`ch3-1202.html`（新） | 純板書（不放照片，圖重畫） | n1…n4／n1…n9 |

- v2：不放講義截圖（36 張沒用到的 `img/ch3/*.jpg` 已刪，只留板書頁用的 `bd-*`）；每種情況一張圖 `.cases`；公式卡 `.fgrid`；例題靜態詳解 `.wx`（Example 3.1、3.2、3.3）；每節填充前放計算練習（`data-title="🧮 計算練習…"`）。
- 新圖庫 `assets/ch3-figs2.js`（掛到 `__K3.F`）：acTwo rds dnDev dnE dnD dnOff dpDev dpE dpD dnBiasE dnBiasD dpBiasE dpBiasD dnCurves cmos0 cmos1 clm clmFlat clmDev roInf roFin body2 bodyVt dcNo dcLin dcBig csFull csDC ex33 bdSym。
- 題庫：`ch3-v2-ex.js`（`__CH3VEX`，15 題 pp：on 2、ex32 2、dmos 3、clm 3、body 1、dc 2）；`ch3-more-concept.js`（`__CH34C` ch34c，11 節 × 8 = 88 題：ac ex32 sym dmos dpmos cmos sum clm body dcwhy dc）；`ch3-part3-concept.js` 的 pmos／pmosb／table 連到 PART 4。`ch3-part3-ex.js` 的 Example 3.1 改 sec `ex31-wx`（被 `.wx` 取代，不顯示）。
- 互動：PART 4 `#kb-dmos`（拉 v<sub>GS</sub> 看通道＋轉移曲線）、`#kb-cmos`（切輸入）；PART 5 `#kb-clm`（λ）、`#kb-q`（Q 點＋振幅）。名詞圖鑑 e34、e35。故事 `ch3-part4-story.js`（14 幕）、`ch3-part5-story.js`（13 幕）。
- 程式驗算：Example 3.2 v<sub>SG</sub> = 2.08 V、v<sub>SD</sub> &gt; 1.58 V；Example 3.3 V<sub>GS</sub> = 2 V、I<sub>D</sub> = 0.1 mA、V<sub>DS</sub> = 3 V、P = 0.3 mW；仿題：D-NMOS I<sub>DSS</sub> = 1 mA；CLM V<sub>A</sub> = 50 V → r<sub>o</sub> = 100 kΩ；基板效應 V<sub>TN</sub> = 0.903 V；R<sub>D</sub> = 45 kΩ → 非飽和 V<sub>DS</sub> = 0.760 V、I<sub>D</sub> = 0.0942 mA。
- 勘誤（頁面 `#check`，請使用者確認）：3-36 ε<sub>ox</sub> 的 8.55 應為 8.85×10<sup>−14</sup>；3-30 表格 I<sub>D</sub> = (K<sub>n</sub>/2)(…)<sup>2</sup> 是另一套 K<sub>n</sub> 定義；3-61「E-NMOS V<sub>PN</sub> &lt; 0」應為 E-PMOS V<sub>TP</sub> &lt; 0；3-51「二極體名稱」應為電晶體；3-20 V<sub>TP</sub> 應為 V<sub>TN</sub>；3-78 φ 下標不一致；板書「Basing」＝Biasing；12/1 板書飽和／非飽和兩行名稱寫反；12/1「V<sub>SD</sub> 變小」應指 V<sub>GD</sub>（請確認）。講義沒回答「如果含有 R<sub>S</sub>」。

## 12/6：CH2 PART 4 補課「為什麼二極體只在峰值前導通？」

使用者看故事「代價：二極體電流很尖」問：為什麼只在峰值前導通？跟電路圖有關嗎？→ 照「某一步之後聽不懂」規則：
- 故事在「代價」前插 7 幕先補課（單向門＋水塔比喻 → 電路上左 v<sub>S</sub>、右 v<sub>O</sub> → 電容撐住 v<sub>O</sub> → 藍底窗口 v<sub>S</sub> &gt; v<sub>O</sub> → RC 大窗口窄 → 窗口短電流尖 → 先整理一下），共 25 幕。
- 頁面在 `#dcur` 前加 `#whyon`（kp＋導通窗口圖 `w_win`＋推理 derive＋互動 `#kb-why`（拉時間看陽極 v<sub>S</sub>、陰極 v<sub>O</sub> 誰高，電路跟著切 filtOn／filtOff；RC 滑桿看窗口寬窄）＋8 題填充 sec `whyon`）。
- 順便修 Fig 2.10 圖 `w_cur`：從穩態開始畫（原本第一個脈衝是開機充電那段，很寬），說明字移到圖下面不再蓋到脈衝。
- 同日稍早修故事「漣波有多大？」V<sub>M</sub>、V<sub>L</sub> 虛線位置（原本寫死，V<sub>L</sub> 比最低點還低）。
- 12/6 稍晚：使用者發現補課的波形是全波、電路卻是半波（一顆二極體）→ 補課故事、`w_win`、`#kb-why` 全改成半波（`sim('h', …)`，RC 以 T 計，從 t = 0.55 畫穩態兩個峰），跟 `filt`／`filtOn`／`filtOff` 一致；Fig 2.10（`w_cur`）是講義的全波，故事最後一幕與頁面補一句「全波每個峰前都開一次，道理一樣」。**電路和波形的半波／全波要一致**。
- 12/6 深夜：使用者看箝位器故事（第 13、14 幕）問「藍線為什麼先升、再平、再掉」「二極體為什麼過峰值不再開」→ **不加新畫面**，只在這兩幕補步驟：第 13 幕加第二張卡「D 什麼時候通？」（D 通 ⇔ v_O ≥ V_B+V_γ、v_O = v_S − v_C、C 充滿後 v_S ≥ V_M 才再通＝只有峰值）；第 14 幕波形重畫成三段標號 ①D 不通 v_O = v_S、②D 通釘住＋存電、③過峰值 D 關 v_C 固定，v_C 灰線、v_S = V_M 標點、「搬了 v_C」箭頭，一步一步亮（`clampWave()`）。

## 12/8：紀錄備份／還原（iPad 關視窗紀錄會消失）

使用者：用 iPad，作答選擇題、手寫都存不住，一滑掉視窗紀錄就消失，只想存在本地。
- 原因：站在 claude.ai 裡是**內嵌網頁**，iPad（WebKit）把嵌入網頁的 localStorage 當暫存（依網路上 WebKit 回報：分割、關掉就清）；`sync.js`／`track.js` 存失敗還會悄悄吞掉錯誤。純網頁沒辦法在 iPad 上「靜悄悄」存到本機檔案。
- 做法：`shared/sync.js` 最後加「💾 備份」浮動鈕（左下，所有載入 sync.js 的頁面都有）：存成 `ee-backup-YYYYMMDD-HHmm.json`（用 `downloads` capability → iPad App 的分享選單可存到「檔案」）、從備份檔還原（合併：`ee-sync:*`、`ee-trk:*` 每筆比 t 新的贏，設定類本機有就不動；還原完自動重新載入）。有新紀錄還沒備份時按鈕右上紅點。iPad 內嵌時每次開頁提醒一次。
- 備份範圍＝這個瀏覽器 `ee-` 開頭全部資料（所有科目共用一份）。
- 12/8 後續：使用者說「之前寫完都會自己儲存」→ 查雲端 `data/users/<id>`：最後一次寫入是 12/6 23:28（台灣），之後 iPad 上的紀錄完全沒進雲端；手寫 `sync_ann_*` 從來沒有任何一份。判斷是**連雲端只試一次，那刻沒拿到 db／user 授權就整頁只存本機**（`sync.js`、`track.js` 的 `connect()` 回 `true` 不重試）。已改：沒拿到授權／沒登入／出錯都會再試（最多 15 次、間隔 1.5→15 秒）；切回前景（`visibilitychange`）、網路回來（`online`）、`pageshow` 再連；寫入失敗 15 秒後自動重送；💾 面板顯示雲端狀態、原因（不是在 claude.ai 裡／沒授權／沒登入／錯誤碼）、最後存到雲端時間，並有「重新連線雲端」。用假的 `window.claude` 測過：db 前兩次回 null、寫入前兩次失敗，都能自己恢復並把作答寫進雲端。
- 12/8 再後續：使用者說 12/6 23:28 寫的紀錄也不見、手動儲存的 💾 很佔空間很醜 → **刪掉 💾 備份鈕**（`sync.js` 備份段整段移除）；雲端連線加「進頁面先問授權」（`__SYNC.grant()`，兩支程式共用一個結果）；授權被拒時狀態列直接寫「你按了不允許」。雲端 `trk_*` 只有故事／講義進度，沒有任何作答（`q:`／`hw:`）紀錄，手寫 `sync_ann_*` 一份都沒有——代表作答與手寫從來沒進過雲端，目前判斷是授權／連線那段沒走通。用假的 `window.claude`（授權給／拒絕／沒有授權機制）測過。
- 12/8 傍晚：使用者說仍然沒存。查雲端：伺服器端寫入正常（用 ArtifactData 試寫／刪除一筆 diag 文件成功，58／25000 份），但今天下午 3:50 的紀錄（含畫面上的「已讀 12/8」）一筆都沒進雲端 → 問題在 iPad 的網頁端、我看不到。加 `sync.js` 尾段紅色警示條（只在沒連上或寫入失敗時顯示），內容含每一步結果：`授權：db=… user=…` → `連上資料庫` → `學習紀錄／手寫 寫入失敗：<錯誤碼>`；`__SYNC.tr/trace/fail/ok/failed` 供兩支程式回報。請使用者把警示條截圖回報。
- 12/8 晚：使用者說沒有紅色警示、手寫也沒存 → 懷疑呼叫雲端**卡住不回應也不報錯**（切 App 後橋接斷掉，12/6 23:28 寫到一半就停符合），原本的程式會無限等、狀態仍是「已連上」所以不警示。`sync.js`、`track.js` 所有雲端呼叫（use db／user／permissions、get、set）加逾時（12 秒），逾時當失敗並顯示「逾時:寫入」等；「學習紀錄」那行加「（同步程式 12/8-c）」讓使用者確認載到新版。用假環境測過：寫入卡住、取資料庫卡住、寫入被拒、不給授權、沒有 claude。
- 12/8：手寫塗抹偵測調低靈敏度（`annot.js` `isScribble`：掉頭 ≥ 4→5 次、路徑 ≥ 3.5→4.8 倍對角線）。使用者寫 M 會被當成塗抹擦掉（重描、草寫帶尾、連寫 mm 的 M 都會到 4 次掉頭、3.7 倍以上）。模擬 7 種字形不誤判；塗抹需來回 3 趟（6 掃）以上。

## 12/10：HW4 進各節、CH3 PART 1／2 拆頁

- 使用者：只讀作業題，自編計算題、手寫題都不要 → 拿掉 ch2-part4、ch3-part2～5 全部「🧮 計算練習（自編）」；HW4 原題 8 題放進 `assets/hw4-bank.js`（`__HW4`）：
  | 作業 | 小節 |
  |---|---|
  | 1 Example 2.3 | ch2-part4 #filter |
  | 2 Design Example 2.4 | ch2-part4 #design |
  | 3 偏壓箝位器 | ch2-part4 #clamp（新圖 `hw4vc`、`hw4vo`） |
  | 3（第二個）Example 2.11 | ch2-part4 #ex211 |
  | 4 E-NMOS（不用繳） | ch3-part2 #on |
  | 5 E-PMOS | ch3-part4 #pmosb（新圖 `hw4epOff`） |
  | 6 D-NMOS | ch3-part4 #dmos |
  | 7 三區、開關、放大器 | ch3-part3 #regions |
  總複習 `hw4.html`。HW4 沒有選擇題 → 觀念填充照舊保留。
- 使用者給 CH3 PART 1（3-1～3-14）＋ PART 2（3-1～3-23）PDF：兩份前 14 頁一樣（3-10、3-12～3-14 只補了幾個字）。
  - `ch3-part1.html`（新）：01 fet、02 struct、03 type、04 field、05 moscap（拿掉 3-15、3-16 的內容），故事 14 幕，名詞圖鑑 e31，測驗 8 題。
  - `ch3-part2.html`：只放 3-15～3-23 —— 01 enh（3-15、3-16，新）、02 nmos（3-17～3-19，加 3-18 偏壓接法）、03 on（3-20～3-23＋11/24 板書；兩區只講到講義的程度：非飽和二次曲線、飽和跟 v<sub>DS</sub> 無關，為什麼 → PART 3），故事 12 幕，名詞圖鑑 e32，測驗 8 題（5 題新）。
  - `__CH32C`：struct-1、2、3、6、moscap-8、nmos-1 改放 enh（id 不變，紀錄對得上）；新增 struct-9～12、moscap-9、enh-1、2、nmos-9，每節 8 題，共 64 題。

## 12/10：CH3 PART 6、7 → `ch3-part6.html`（3-97～3-113）

- PART 6 PDF = PART 7 的前 107 頁。PART 7 在 3-75～3-77 插了 3 頁（λ = 0 vs λ > 0、R<sub>DS</sub>(t) 概念、小訊號波形）→ 補進 `ch3-part5.html` §01「PART 7 講義新加的 3 頁」；PART 5 頁 3-75 以後的頁碼全部 +3（照 PART 7）。
| 節 | 投影片 | 內容 |
|---|---|---|
| 01 thermo | 3-97（PART 6） | 熱跑脫、R<sub>S</sub> 回授 |
| 02 rsdc | 3-98（3-99～3-102 參考） | 有 R<sub>S</sub> 的直流分析：V<sub>GS</sub> = 2.046 V、I<sub>D</sub> = 0.777 mA、V<sub>DS</sub> = 5.34 V（另一根 −1.45 V 不合）；Ex 3.4 參考：0.515 mA、1.14 V |
| 03 d35 | 3-103～3-105（自行研讀；trade-off 參考） | K<sub>n</sub> = 0.25、V<sub>GS</sub> = 2.614 V、R<sub>S</sub> = 4.77 kΩ、R<sub>D</sub> = 7.23 kΩ；標準值 2.622 V、0.506 mA、3.83 V |
| 04 ll | 3-106、3-107 | 負載線 V<sub>DS</sub> = 5 − 20I<sub>D</sub>、Q (3 V, 0.1 mA)、轉態點 (1.35 V, 0.182 mA)、四種模式 |
| 05 qmove | 3-108（PART 7） | V<sub>GS</sub>↑ → Q 左上 |
| 06 d44 | 3-109～3-113（PART 7） | V<sub>DSt</sub> vs V<sub>DS(sat)</sub>；Design 4.4：I<sub>Dt</sub> = 4 mA、V<sub>GSt</sub> = 3 V、V<sub>DSt</sub> = 2 V、V<sub>DSQ</sub> = 7 V、R<sub>D</sub> = 2.5 kΩ、V<sub>GSQ</sub> = 2.41 V、R<sub>1</sub> = 498 kΩ、R<sub>2</sub> = 125 kΩ |
- 數字全部 python 驗算過。勘誤：3-100 V<sub>G</sub> = V<sub>GS</sub>（PMOS 不對）、V<sub>GS(sat)</sub> → V<sub>SD(sat)</sub>；3-110 紅字 V<sub>DSt(sat)</sub> 應是 V<sub>DS(sat)</sub>（請確認）。
- 沒有作業題、沒有自編計算題（12/10 規則）；每節 8 題觀念填充（`__CH36C`）。

## 12/11：HW4 V3

- V3 只改題號＋拿掉「第 4 題不要繳交」（8 題都要交）：1 Ex 2.3、2 Design 2.4、3 箝位器、**4 Ex 2.11**、5 E-NMOS、6 E-PMOS、7 D-NMOS、8 三區。網站 tag、hw-tag、hw4.html、首頁卡片已改成 V3 題號（題目 id 不變，紀錄對得上）。

## 12/14：HW4 錯題標註＋仿題

- `hw4-warn.js`：使用者自己對出來的 18 個錯／漏（箝位器充電中 v<sub>C</sub>、非飽和前項平方、PMOS −V<sub>TP</sub>／K<sub>p</sub>／箭頭、D-NMOS 導通條件／兩種接法／B 接地與箭頭、增強型截止條件、漏 rms、Ex 2.11 抄成第一次假設值、漏氧化層、通道要用畫的）掛進詳解紅框＋提示。
- `hw4-mock.js`（`__HW4M`）10 題自編仿題：設計 9 V/90 mA/4%（2083 μF、2.09 A）、箝位 10 V/3 V（6.3 V、−16.3 V）、多二極體 +6/−8/−4 V（1.33 mA）、E-NMOS 代數字（1.5、2 mA）、剖面＋四端偏壓清單、E-PMOS（1.2、1.6 mA、截止 v<sub>SG</sub> &lt; 1 V）、PMOS 箭頭、D-NMOS（I<sub>DSS</sub> 1 mA、0.25、1.25 mA）、D-NMOS 兩種偏壓、三區（v<sub>DS(sat)</sub> 1.5 V）。數字 python 驗算過。

## 12/14：第 3 次考試觀念填充 `review3.html`

- 使用者要「這次段考的選擇填空，不要算數字，考觀念、公式，多一點」。範圍照已知的 CH2 PART 4 ～ CH3 PART 7（3-113）（使用者說附了範圍，但附件沒收到）。
- 新題庫 `assets/mt3-concept.js`（`__MT3C` name `mt3c`）103 題，9 節 f-filter／f-clamp／f-multi／f-fet／f-pinch／f-pmos／f-dmos／f-clm／f-bias；HW4 錯過的點標「⚠ HW4 錯過」。
- 下面接各節原本的填充（`__CH24C`、`__CH32C`、`__CH33C`、`__CH34C`、`__CH36C`），用 `hw.js` 新的 `data-skip="id,id"` 拿掉 20 題計算題，剩 316 題；全頁 419 題。

## 12/14：CH3 PART 6、7 計算練習（自編）

- 使用者要「Part 6 的計算題出一些題目練習」。`assets/ch3-part6-ex.js`（`__CH36EX`）10 題：rsdc 3（12 V／40k／20k／3k／2k → 2.30 V、0.849 mA、7.76 V；9 V → 2 V、1 mA、6 V；10 V／R<sub>1</sub> = R<sub>2</sub> → 假設飽和得 0.25 V &lt; 1.56 V，要改非飽和）、d35 2（0.4 mA／3 V → 7.5 kΩ、10 kΩ；1 mA／4 V → 2.79 kΩ、3.21 kΩ）、ll 2（6 V／10 kΩ／K<sub>n</sub> 0.2：Q (4 V, 0.2 mA)、轉態點 (1.5 V, 0.45 mA, V<sub>GSt</sub> 2.5 V)；V<sub>GS</sub> = 3 V 非飽和 (0.81 V, 0.52 mA)）、qmove 1（1.8 → 2.2 V：(4.72, 0.128) → (3.12, 0.288)）、d44 2（10 V／200k／1 mA：2、6 V、4 kΩ、2.41 V、828k、264k；15 V／50k／0.5 mA：2.83、8.91 V、12.2 kΩ、3.5 V、214k、65.2k）。數字 python 驗算過。

## 12/14：考前計算練習 `exam3-calc.html`

- 使用者：「再加一個考前計算題練習，要有作業的題目，可以改一點（問法、數字），但是要畫的題目要一樣，再把 PART 6、7 的一些題目加進去」。
- `assets/exam3-calc.js`（`__EX3C`）20 題：作業 1 改數字 2（15 V／5 kΩ／0.3 V → 83.3 μF；8 V／2 kΩ／0.1 V → 333 μF）、作業 2 改數字 2（hw4m-2＋15 V／200 mA／3%：75 Ω、16.4／11.6 V、10.3、0.45 V、3704 μF、5.33 A、15.7 V）、作業 4 改數字 2（hw4m-4＋+4／−12／−6 V：1.53、0、1.06 mA、−3.65、−0.7 V）、作業 5～7 代數字 3（hw4m-5a／6a／7a）、畫圖題原題 5（hw4-3～hw4-7，含 hw4-warn 紅框）、PART 6、7 計算 6（c36x-rs1、rs3、d1、ll1、ll2、q1）。

## 12/23：第 4 次（期末）範圍：CH3 FINAL2（3-110～3-161）＋ CH4 PART1（4-1～4-23）＋ 12/15、12/16 板書

- 使用者：12/15 板書與講義「只要是裡面的內容才要很詳細有計算題」，**板書的計算過程、寫法一定要跟老師一樣**（12/15 用乙班版本，老師說建議看乙班）。3-122～3-161 老師沒寫板書（12/16 直接進 CH4）→ 「照著講義裡的算式和過程來寫」。
- 不動已看過的 `ch3-part6.html`（3-97～3-113）；PART 8 從 3-110 起（3-110～3-113 重疊，PART 8 以 12/15 板書的寫法為主）。
- 新頁：`ch3-part8.html`、`ch3-part9.html`、`ch4-part1.html`；純板書 `ch3-1215.html`、`ch4-1216.html`。首頁新增「🎯 第 4 次（期末）考試範圍」帶（`#ex4`，`now`），第 3 次那帶拿掉 `now`。
- 圖：`assets/ch3-figs4.js`（PART 8、9，`K.F4`；名詞圖鑑 e38、e39）、`assets/ch4-figs.js`（CH4，`K.F4C`；e41）。
- 填充：`ch3-part8-concept.js`（`__CH38C` ch38c：flow curve2r r2ll vtc）、`ch3-part9-concept.js`（`__CH39C` ch39c：inv nor amp multi）、`ch4-part1-concept.js`（`__CH41C` ch41c：intro gm aceq model gain），每節 8 題；標「參考」的節（定電流源 3.8、增強型負載 3.9、疊接 3.18）不出題。
- 故事：`ch3-part8-story.js`（ch3p8，17 幕）、`ch3-part9-story.js`（ch3p9，17 幕）、`ch4-part1-story.js`（ch4p1，18 幕）。

| 網頁 | 節 | 原講義 | 例題（全部程式驗算） |
|---|---|---|---|
| PART 8 | flow／curve2r／r2ll／ccs／eload／vtc | 3-110～3-136 | 12/15 板書兩題（R<sub>1</sub> = 30K、R<sub>2</sub> = 20K、R<sub>D</sub> = 20K；Load Line 截距 0.25 mA、5 V；Q (3 V, 0.1 mA)）、Design 3.8（參考）、Ex 3.9（參考）、轉態點 (3.25) |
| PART 9 | inv／nor／amp／multi／cascode | 3-137～3-161 | Ex 3.12（K<sub>n</sub> = 6.15、9.60 mA、1.92 mW）、Example 3.13（0.29 V／0.236 mA；0.147 V／0.243／0.121 mA）、Design 3.17（8k、2.78、1.78、16.1k、3.9k、1.83、383k、135k，3-150 板書 KEYS）、Design 3.18（參考：54.4k、150k、95.6k、2.5k） |
| CH4 PART 1 | intro／gm／aceq／model／gain | 4-1～4-23 | Example 4.1（1.25、1.41 mA/V）、Example 4.2（1.0 mA、2.5 V、1.79、50k、−4.26）；4-14 漂移 0.144／0.100／0.064 mA |

- 勘誤：12/15 乙班 Note (4)「0.1 (A)」→ mA；3-124 ±0.87% 我算 ±0.76%；3-152「K<sub>GS2</sub>」→ V<sub>GS2</sub>；4-21「1.82 − 1 = 0.82」→ 2.12 − 1 = 1.12。

## 12/23（續）：CH4 PART2／PART3（4-24～4-115）＋ 12/22、12/23 板書

- 原講義 CH4_PART3 ⊇ CH4_PART2（1～69 頁相同，47、58 頁 PART3 版小改；PART3 多 4-70、4-71 與 4-72～4-115）；4-1～4-23 同 PART 1。網頁照 PART3 版。
- 新頁：`ch4-part2.html`（4-24～4-74＋兩份板書推導照抄）、`ch4-part3.html`（4-75～4-115）；純板書 `ch4-1222.html`、`ch4-1223.html`。4-102～4-110（Design 3.17／3.18 DC）跟 CH3 3-148～3-161 相同 → 連到 `ch3-part9.html#multi`，不重複。
- 圖：`assets/ch4-figs2.js`（掛 `__K3.F`；`K.F4D.ldc`、`K.F4E` 小訊號工具 ss／ssRs／ssCD／ssCG／csDiv；名詞圖鑑 e42、e43）。
- 填充：`ch4-part2-concept.js`（`__CH42C` ch42c：config cs avrio ex1222 ex43 bias rs，56 題；§01 PMOS／本體效應標參考不出題）、`ch4-part3-concept.js`（`__CH43C` ch43c：cd cg cmp multi，32 題）。
- 故事：`ch4-part2-story.js`（ch4p2，19 幕，謎題 −5.70 vs −5.21）、`ch4-part3-story.js`（ch4p3，17 幕，謎題 CS 推 200 Ω）。互動：`ch4-part2.js`（kb-ld 負載效應、kb-rs R<sub>S</sub>／C<sub>S</sub>）、`ch4-part3.js`（kb-buf 插 CD）。

| 網頁 | 節 | 原講義 | 例題（全部程式驗算） |
|---|---|---|---|
| CH4 PART 2 | pmos（參考）／config／cs／avrio／ex1222／ex43／bias／rs | 4-24～4-74 | 12/22 板書（1 mA、2.5 V、1.79、50k、−4.26、R<sub>i</sub> → ∞、r<sub>o</sub> ∥ R<sub>D</sub>、v<sub>O</sub>）、Ex 4.3（0.99、0.174、1.56、0.590、287k、42k、−5.21、9.66k、0.913）、Design 4.4（4 mA、3、2、7 V、2.5k、2.41、498k、125k、2.83、33.3k、−6.58）、Ex 4.5（−3.25、1.503、0.4942、6.29、1.406、−5.78）；負載效應表 5／9.09／9.9／10／8.33 V |
| CH4 PART 3 | cd／cg／cmp／multi | 4-75～4-115 | Ex 4.7（11.3、12.5k、120k、+0.860；R<sub>o</sub> 78.8 Ω 補）、Ex 4.10（V<sub>GSQ</sub> 2 V、g<sub>m</sub> 2、0.283 sin ωt V）、Ex 4.16（0.632、0.632、−6.14） |

- 勘誤（請確認）：12/22 板書 (6) v<sub>O</sub> 直流項「0.82／820 mV」→ V<sub>DSQ</sub> = 2.5 V；12/22 r<sub>o</sub> 旁「0.02 × 1 × 10<sup>−3</sup> = 2 × 10<sup>−2</sup>」→ 2 × 10<sup>−5</sup>；12/23 板書 ② 字跡（讀成「若不求直流參數，可以先求 AC 參數」）；12/23「Aanlysis」拼字。Ex 4.5 V<sub>DSQ</sub> 6.29／6.30、Design 4.4 R<sub>1</sub> 497／498 只是四捨五入。
