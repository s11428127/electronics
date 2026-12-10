/* ============================================================
   電子學 CH3 PART 2 觀念填充題（自編練習，不用計算；只考講義 3-1～3-23 與 11/24 板書寫過的內容；3-1～3-14 的節放 ch3-part1.html，3-15 起放 ch3-part2.html）
   每一小節 8 題。選項正解寫在第一個，hw.js 會打亂；選項不能有標籤、底線。
   用法：<div class="hw-list" data-bank="__CH32C" data-sec="fet"></div>
   ============================================================ */
(function () {
  'use strict';
  const P1 = ['fet', 'struct', 'type', 'field', 'moscap'];  /* 原講義 PART 1（3-1～3-14）→ ch3-part1.html；其餘 → ch3-part2.html */
  const S = o => ({ o, a: 0 });
  const items = [];
  const NO = { fet: '01', struct: '02', type: '03', field: '04', moscap: '05', enh: '01', nmos: '02', on: '03' }, CNT = {};
  const sub = s => s.replace(/(^|[^A-Za-z])([A-Za-zγ])_([A-Za-z0-9()]+)/g, '$1$2<sub>$3</sub>');
  /* sec 寫 'enh/struct'：放在 enh 節、id 沿用 struct（12/10 拆頁時搬過去的題目，紀錄才對得上） */
  const C = (sec, n, title, q, en, b, ex, how) => {
    const [s, ids] = sec.split('/');
    CNT[s] = (CNT[s] || 0) + 1;
    items.push({ id: 'c32' + (ids || s) + '-' + n, kind: 'cf', sec: s, no: NO[s] + '-' + CNT[s], how: !!how, link: (P1.includes(s) ? 'ch3-part1.html' : 'ch3-part2.html') + '#' + s, title, q: sub(q), en: sub(en), b, ex });
  };

  /* ═════════ 01 MOSFET 是什麼 ═════════ */
  C('fet', 1, 'MOSFET 的全名', 'MOSFET 的中文是 {0}。', 'MOSFET stands for ___.',
    [S(['金屬氧化物半導體場效電晶體', '雙極性接面電晶體', '接面場效電晶體', '金屬半導體二極體'])], '投影片 3-2。');
  C('fet', 2, '主流的原因', 'MOSFET 是現在的主流電晶體，因為它 {0}。', 'MOSFET is the mainstream transistor because it is ___.',
    [S(['尺寸小、速度快、功耗低', '尺寸大、耐高壓', '只能當開關', '不需要電源'])], '投影片 3-2：smaller size, high speed, smaller power consumption。');
  C('fet', 3, '第二次革命', '1970～1980 年 MOSFET 技術被稱為電子工業的 {0}。', 'MOSFET technology in 1970–1980 was called the ___ of electronics.',
    [S(['第二次革命', '第一次革命', '最後一次革命', '第三次革命'])], '投影片 3-2：第一次是真空管 → BJT。');
  C('fet', 4, '閘極', 'MOSFET 的 G 極與通道之間是 {0} 的。', 'The gate of a MOSFET is ___ from the channel.',
    [S(['隔絕', '直接相連', '用 n+ 連接', '用金屬連接'])], '投影片 3-3：NOTE：G 極與通道是隔絕的（中間是氧化層）。');
  C('fet', 5, '控制鏈', '控制電壓 → 通道 {0} → 通道導電度 → 通道電流。', 'Control voltage → channel ___ → conductivity → current.',
    [S(['高度', '長度', '溫度', '顏色'])], '投影片 3-3 紅字。');
  C('fet', 6, '兩個電場', 'MOSFET 的電流由垂直電場（{0}）與水平電場（{1}）控制。', 'The current is controlled by the vertical field (___) and the horizontal field (___).',
    [S(['vGS', 'vDS', 'vSB', 'iD']), S(['vDS', 'vGS', 'vSB', 'VTN'])], '投影片 3-8。');
  C('fet', 7, '場效應', '利用 {0} 來控制半導體的導電度或電流，稱為場效應。', 'Using the ___ field to control conductivity is called the field effect.',
    [S(['垂直電場', '水平電場', '磁場', '溫度'])], '投影片 3-8。');
  C('fet', 8, '單載子', 'MOSFET 是 {0} 元件：N 通道靠電子、P 通道靠電洞。', 'MOSFET is a ___ device.',
    [S(['單載子', '雙載子', '無載子', '光電'])], '投影片 3-8、3-10。');

  /* ═════════ 02 結構與基板效應 ═════════ */
  C('enh/struct', 1, '源極', '源極 S 的功能是 {0}。', 'The source S ___.',
    [S(['提供載子流向通道', '從通道汲取載子', '控制通道高度', '把電流導到基板'])], '投影片 3-17。');
  C('enh/struct', 2, '汲極', '汲極 D 的功能是 {0}。', 'The drain D ___.',
    [S(['從通道汲取載子', '提供載子流向通道', '隔絕閘極', '當成基板'])], '投影片 3-17。');
  C('enh/struct', 3, 'NMOS 的井', 'NMOS 的源極和汲極是兩個 {0} 區，做在 {1} 型基板上。', 'The NMOS source and drain are ___ regions in a ___-type substrate.',
    [S(['n+', 'p+', 'SiO2', '金屬']), S(['p', 'n', '金屬', '絕緣'])], '投影片 3-16（Fig 3.5）。');
  C('struct', 4, '製程幾奈米', '製程「7 nm、5 nm」指的是通道的 {0}。', 'A "7 nm" process refers to the channel ___.',
    [S(['長度 L', '寬度 W', '氧化層厚度', '基板厚度'])], '投影片 3-4。');
  C('struct', 5, 'L 縮小', '縮小通道長度 L，可以讓電晶體 {0}。', 'Shrinking L gives ___.',
    [S(['效能更高、功耗更低', '效能更低、功耗更高', '電壓更高', '尺寸更大'])], '投影片 3-4。');
  C('enh/struct', 6, '閘極材料', '閘極可以是金屬，通常是高摻雜的 {0}。', 'The gate can be metal but is usually heavily doped ___.',
    [S(['多晶矽', '二氧化矽', '鍺', '銅'])], '投影片 3-16（poly gate）。');
  C('struct', 7, '基板效應', '對 NMOS，V_SB 增加時空乏區變寬，V_th {0}，更 {1} 導通。', 'For NMOS, as V_SB increases, V_th ___ and it is ___ to turn on.',
    [S(['上升', '下降', '不變', '變成 0']), S(['難', '容易', '快', '常'])], '投影片 3-4。');
  C('struct', 8, 'B 接哪裡', '大多數情況下，基板極 B 會跟 {0} 相接，以減少基板效應。', 'In most cases the body B is tied to ___.',
    [S(['源極 S', '汲極 D', '閘極 G', '電源正端'])], '投影片 3-4；符號上 S、B 連線也代表接在一起（3-5）。');

  C('struct', 9, '放大與開關', '閘極電壓決定元件的導電度，所以 MOSFET 可以拿來 {0}。', 'Because the gate voltage controls conductivity, a MOSFET can be used for ___.',
    [S(['放大與開關', '整流與濾波', '發光與照明', '儲存電荷'])], '投影片 3-3（Wikipedia 那段：amplifying or switching）。');
  C('struct', 10, '絕緣閘極', 'MOSFET 的閘極是 {0}（insulated gate）。', 'A MOSFET has an ___ gate.',
    [S(['絕緣的', '直接接通道的', '接地的', '浮接在基板裡的'])], '投影片 3-3：It has an insulated gate。');
  C('struct', 11, '調 B 電壓', '特殊設計會調節 BODY 極的電壓，用來改變 {0}。', 'Special designs adjust the body voltage to change ___.',
    [S(['臨界電壓 Vth', '通道長度 L', '氧化層厚度', '源極材料'])], '投影片 3-4 (3)。');
  C('struct', 12, '基板極', '四個極裡，B 叫做 {0}。', 'Among the four terminals, B is the ___.',
    [S(['基板極（BODY 極）', '閘極', '源極', '汲極'])], '投影片 3-3、3-4。');

  /* ═════════ 03 空乏型與增強型 ═════════ */
  C('type', 1, 'FET 兩大類', '場效電晶體分成 {0} 和 MOSFET。', 'FETs are divided into ___ and MOSFETs.',
    [S(['JFET', 'BJT', '二極體', '真空管'])], '投影片 3-5。');
  C('type', 2, '增強型', '增強型 MOSFET 的通道 {0}。', 'An enhancement MOSFET\'s channel ___.',
    [S(['原本不存在，要靠閘極電壓感應出來', '一開始就有', '永遠不會出現', '由汲極電壓決定'])], '投影片 3-5。');
  C('type', 3, '空乏型', '空乏型 MOSFET 的通道 {0}。', 'A depletion MOSFET\'s channel ___.',
    [S(['一開始就有', '原本不存在', '只能加厚', '要加光才出現'])], '投影片 3-5。');
  C('type', 4, 'D-NMOS 零偏', 'N 通道空乏型在 vGS = 0 時，{0}。', 'For a depletion NMOS at vGS = 0, ___.',
    [S(['通道已存在，可產生電流', '電流為 0', '形成背對背二極體', '形成電洞反轉層'])], '投影片 3-6（Fig 3.14(a)）。');
  C('type', 5, 'D-NMOS 負偏', '空乏型加 vGS < 0，通道厚度 {0}，導電度 {1}。', 'With vGS < 0, the channel thickness ___ and conductivity ___.',
    [S(['減小', '增加', '不變', '翻倍']), S(['減小', '增加', '不變', '變無限大'])], '投影片 3-6（Fig 3.14(b)，空乏模式）。');
  C('type', 6, '空乏型的 VTN', '空乏型 NMOS 的 V_TN {0} 0；vGS = V_TN 時 iD = 0。', 'For depletion NMOS, V_TN ___ 0.',
    [S(['小於', '大於', '等於', '不一定'])], '投影片 3-6；Table 3.1 也寫 Depletion mode V_TN < 0。');
  C('type', 7, 'E-NMOS 零偏', '增強型 NMOS 在 vG = 0 時，S 與 D 之間像 {0}，電流 = 0。', 'At vG = 0, an E-NMOS acts like ___ between S and D.',
    [S(['背對背的兩顆二極體', '一條導線', '一顆電容', '一顆電阻'])], '投影片 3-7（Fig 3.6(b)）。');
  C('type', 8, '符號連線', 'FET 分類圖的符號裡，S 和 B 連在一起代表 {0}。', 'In the chart symbols, S joined to B means ___.',
    [S(['S 與 B 接在一起了', '沒有基板', '通道是 P 型', '閘極接地'])], '投影片 3-5 紅圈。');

  /* ═════════ 04 垂直電場與水平電場 ═════════ */
  C('field', 1, '垂直偏壓', '要感應 N 通道，G 要接 {0} 電位；一般 S 接地，所以 vGS {1}。', 'To induce an n-channel, G must be ___; with S grounded, vGS ___.',
    [S(['正', '負', '零', '浮接']), S(['> 0', '< 0', '= 0', '不一定'])], '投影片 3-9。');
  C('field', 2, '水平偏壓 N', 'N 通道的電子由 S 流向 D，所以電流由 {0}，D 要 {1}。', 'Electrons flow S to D, so current flows ___ and D must be ___.',
    [S(['D 流向 S', 'S 流向 D', 'G 流向 S', 'B 流向 D']), S(['高電位', '低電位', '接地', '浮接'])], '投影片 3-9。');
  C('field', 3, '水平偏壓 P', 'P 通道的電洞由 S 流向 D，所以 {0} 要高電位。', 'Holes flow S to D in a p-channel, so ___ must be at the higher potential.',
    [S(['S', 'D', 'G', 'B'])], '投影片 3-9。');
  C('field', 4, '固定 vDS', '固定 vDS、增加 vGS：通道高度 {0}，通道電阻 R {1}。', 'Fixed vDS, larger vGS: channel height ___, R ___.',
    [S(['增加', '減少', '不變', '歸零']), S(['減小', '增大', '不變', '變無限大'])], '投影片 3-9。');
  C('field', 5, '固定 vGS', '固定 vGS、調整 vDS：通道高度 {0}，R 固定，iD = vDS/R 跟著變。', 'Fixed vGS, varying vDS: channel height ___.',
    [S(['固定', '一直變大', '一直變小', '消失'])], '投影片 3-9（v_DS 不大時）。');
  C('field', 6, '分工', '垂直電場控制 {0}；水平電場控制 {1}。', 'The vertical field controls ___; the horizontal field controls ___.',
    [S(['通道電阻', '電流', '溫度', '基板']), S(['電流', '通道電阻', '閘極電荷', '氧化層厚度'])], '投影片 3-9 右下。');
  C('field', 7, '水管比喻', '水管比喻中，Gate 像 {0}，Drain 像排水管。', 'In the water analogy, the gate is like ___.',
    [S(['水龍頭', '水源', '排水管', '水桶'])], '投影片 3-10。');
  C('field', 8, '第三端', '電晶體是利用第三端（{0}）來控制另外兩端的 v–i 特性。', 'A transistor uses the third terminal (___) to control the other two.',
    [S(['Gate', 'Source', 'Drain', 'Body'])], '投影片 3-8、3-9。');

  /* ═════════ 05 MOS 電容 ═════════ */
  C('moscap', 1, '物理原理', 'MOS 結構的物理原理可以用 {0} 說明。', 'The MOS structure can be explained with a ___.',
    [S(['平行板電容', '二極體', '電阻', '變壓器'])], '投影片 3-12：C = εA/d。');
  C('moscap', 2, '閘極材料', '現在 MOS 的「金屬」多被 {0} 取代，但仍以 M 代表。', 'Today the "metal" is mostly replaced by ___.',
    [S(['高導電度多晶矽', '二氧化矽', '銅', '鋁合金'])], '投影片 3-11：耐高溫製程、與 SiO2 介面品質佳。');
  C('moscap', 3, 'p 基板加負電壓', 'p 型基板、閘極加負電壓，界面形成 {0}。', 'p-substrate with negative gate voltage forms ___.',
    [S(['電洞累積層', '電子反轉層', '空乏區', '電洞反轉層'])], '投影片 3-12（Fig 3.2(c)）。');
  C('moscap', 4, '累積', '「累積」是指形成一層載子濃度比原本 {0} 的區域。', 'Accumulation forms a region with ___ carrier concentration.',
    [S(['更高', '更低', '相同', '為零'])], '投影片 3-12 註解。');
  C('moscap', 5, 'p 基板加正電壓', 'p 型基板加正閘極電壓，電洞被推離介面，留下帶 {0} 電的空乏區。', 'A positive gate pushes holes away, leaving a ___ depletion region.',
    [S(['負', '正', '不帶', '交流'])], '投影片 3-13（Fig 3.3(b)）：只有不移動的負離子。');
  C('moscap', 6, '反轉層', 'p 型基板加夠大的正電壓，{0} 被吸到界面，形成電子反轉層。', 'A large positive gate attracts ___ to form an electron inversion layer.',
    [S(['少數載子（電子）', '多數載子（電洞）', '正離子', '金屬原子'])], '投影片 3-13（Fig 3.3(c)）。');
  C('moscap', 7, '反轉的意思', '「反轉」是指原本的 {0} 區域變成 {1}。', 'Inversion means the region changes from ___ to ___.',
    [S(['p type', 'n type', '金屬', '絕緣體']), S(['n type', 'p type', '金屬', '絕緣體'])], '投影片 3-13 Remark (2)。');
  C('enh/moscap', 8, 'n 基板', 'n 型基板要產生電洞反轉層，閘極要加 {0} 電壓（PMOS）。', 'For an n-substrate hole inversion layer, the gate voltage must be ___.',
    [S(['夠負的', '正的', '零', '交流'])], '投影片 3-14、3-15。');

  C('moscap', 9, 'n 基板加正壓', 'n 型基板的 MOS 電容加正閘極電壓，電子被吸到界面形成 {0}。', 'For an n-substrate MOS capacitor with a positive gate, electrons form an ___.',
    [S(['電子累積層', '電洞反轉層', '空乏區', '電洞累積層'])], '投影片 3-14（Fig 3.4）。');

  /* ═════════ PART 2 頁 01 增強型概念與結構（3-15、3-16）═════════ */
  C('enh', 1, '尺寸', 'NMOS 的通道長度 L {0}，通道寬度 W 約 10 μm，氧化層厚度 t_ox ≤ 400 Å。', 'The NMOS channel length L is ___, W ≈ 10 μm, t_ox ≤ 400 Å.',
    [S(['< 1 μm', '≈ 10 μm', '≈ 1 mm', '≤ 400 Å'])], '投影片 3-16。');
  C('enh', 2, '場氧化層', 'Fig 3.5(b) 中，成長在電晶體外圍的厚氧化層叫 {0}。', 'In Fig 3.5(b), the thick oxide around the transistor is the ___.',
    [S(['場氧化層（field oxide）', '閘極氧化層', '空乏區', '反轉層'])], '投影片 3-16。');

  /* ═════════ 06 NMOS 與臨界電壓 ═════════ */
  C('enh/nmos', 1, '通道區', 'MOSFET 的電流由 {0} 電荷流動形成，所以它又叫通道區。', 'MOSFET current comes from the ___ charge, so it is called the channel.',
    [S(['反轉層', '累積層', '空乏區', '氧化層'])], '投影片 3-16。');
  C('nmos', 2, '增強型命名', '因為要加 vG > 0 才能產生電子反轉層，所以叫 {0} MOSFET。', 'Because vG > 0 is needed for the inversion layer, it is called ___ MOSFET.',
    [S(['增強型', '空乏型', '接面型', '雙極性'])], '投影片 3-17 Remark 1。');
  C('nmos', 3, 'N 通道命名', '反轉層中的載子是 {0}，所以叫 N 通道 MOSFET。', 'The carriers in the inversion layer are ___, so it is an n-channel MOSFET.',
    [S(['電子', '電洞', '正離子', '光子'])], '投影片 3-17 Remark 2。');
  C('nmos', 8, '電流方向', 'NMOS 的電子由 S 流往 D，故電流 {0}。', 'In an NMOS electrons go S to D, so current flows ___.',
    [S(['Drain → Source', 'Source → Drain', 'Gate → Source', 'Body → Drain'])], '投影片 3-17 Remark 3。');
  C('nmos', 4, '臨界電壓定義', '臨界電壓 V_TN 是能感應出通道的 {0} 閘極電壓。', 'V_TN is the ___ gate voltage that induces a channel.',
    [S(['最小', '最大', '平均', '額定'])], '投影片 3-18。');
  C('nmos', 5, 'VTN 正負', 'NMOS 的 V_TN {0} 0，因為只有正閘極電壓才能從 p 中吸取電子。', 'For NMOS, V_TN ___ 0.',
    [S(['大於', '小於', '等於', '不一定'])], '投影片 3-18。');
  C('nmos', 6, '截止', 'vGS < V_TN 時，iD {0}。', 'When vGS < V_TN, iD ___.',
    [S(['= 0', '> 0', '最大', '跟 vDS 成正比'])], '投影片 3-18、3-19（Fig 3.7(a)）。');
  C('nmos', 7, 'D–B 接面', 'Fig 3.7 中，汲極與基板的 pn 接面是 {0}，所以電流只存在於通道。', 'In Fig 3.7, the drain–body junction is ___, so current flows only in the channel.',
    [S(['反向偏壓', '順向偏壓', '短路', '崩潰'])], '投影片 3-19。');

  C('nmos', 9, '電流和誰有關', '電流的大小與 vGS 有關，也與 {0} 有關。', 'The current depends on vGS and also on ___.',
    [S(['vDS', 'vSB', '基板厚度', '頻率'])], '投影片 3-17 Remark 4。');

  /* ═════════ 07 導通條件與偏壓（板書） ═════════ */
  C('on', 1, '板書第一步', '板書：給名稱 E-NMOS，第一步是 {0}。', 'Board notes: given "E-NMOS", the first step is ___.',
    [S(['畫出 Device', '畫出偏壓電路', '畫出 i–v 曲線', '計算 Kn'])], '11/24 板書：(1) 畫出 Device (2) Symbol (3) 由 Device 推偏壓 (4) 偏壓電路 (5) i–v。');
  C('on', 2, '名稱拆解', 'E-NMOS 的 E 代表 {0}，N 代表 {1}。', 'In "E-NMOS", E means ___ and N means ___.',
    [S(['增強型', '空乏型', '射極', '電場']), S(['N 通道（channel）', 'N 型基板', 'NPN', '負電壓'])], '11/24 板書。');
  C('on', 3, '畫符號', '板書畫 Symbol 時，{0} 和 {1} 接在一起。', 'When drawing the symbol, ___ and ___ are tied together.',
    [S(['S', 'D', 'G', '電源']), S(['B', 'G', 'D', '地'])], '11/24 板書 (2)：S、B 接一起。');
  C('on', 4, '垂直電場', '垂直電場用來 {0}，條件是 V_GB = V_GS > V_TN > 0。', 'The vertical field ___; condition V_GB = V_GS > V_TN > 0.',
    [S(['建立通道', '產生電流', '加熱元件', '降低 VTN'])], '11/24 板書。');
  C('on', 5, '水平電場', '水平電場用來 {0}；因為電子 S → D，D 要接高電位，故 V_DS > 0。', 'The horizontal field ___.',
    [S(['產生電流', '建立通道', '關閉通道', '吸引電洞'])], '11/24 板書。');
  C('on', 6, 'NMOS 兩條件', '增強型 NMOS 導通需要 vGS {0} V_TN > 0 且 vDS {1} 0。', 'An E-NMOS conducts when vGS ___ V_TN > 0 and vDS ___ 0.',
    [S(['>', '<', '=', '≤']), S(['>', '<', '=', '≤'])], '投影片 3-20。');
  C('on', 7, 'PMOS 兩條件', '增強型 PMOS 導通需要 vGS {0} V_TP < 0 且 vDS {1} 0，電流由 S 流到 D。', 'An E-PMOS conducts when vGS ___ V_TP < 0 and vDS ___ 0.',
    [S(['<', '>', '=', '≥']), S(['<', '>', '=', '≥'])], '投影片 3-22。');
  C('on', 8, '飽和區公式', 'NMOS 飽和區 iD = Kn(vGS − V_TN)²，此時 iD 與 {0} 無關。', 'In saturation iD = Kn(vGS − V_TN)², independent of ___.',
    [S(['vDS', 'vGS', 'Kn', 'VTN'])], '投影片 3-21；為什麼會這樣在 PART 3。');

  window.__CH32C = { name: 'ch32c', title: 'CH3 PART 2 觀念填充', items };
})();
