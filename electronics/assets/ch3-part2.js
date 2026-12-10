/* ============================================================
   電子學 CH3 PART 2 —— 互動模組（SVG）、可改數字例題、小測驗
   原講義 CH3 PART 2（投影片 3-1～3-23）＋ 11/24 板書
   需要：ch3-kit.js（__K3）、ch3-common.js（__c3）
   ============================================================ */
(function () {
  'use strict';
  const K = window.__K3, B = window.__c3 && window.__c3.bench;
  if (!K || !B) return;
  const { mos, cap, sym, bias, diodes, T, A, R, L, g } = K;
  const f2 = x => x.toFixed(2);
  const box = (x, y, w, h, t, lv, on) => R(x, y, w, h, on ? 'accw' : 'card', 'stroke:var(--s-' + (on ? 'acc' : 'ink') + ');stroke-width:1.4') + T(x + w / 2, y + 20, t, { cls: on ? 'ta' : 't', fs: 12.5 }) +
    R(x + 10, y + h - 16, (w - 20), 7, 'card', 'stroke:var(--s-line);stroke-width:1') + R(x + 10, y + h - 16, Math.max(0, (w - 20) * lv), 7, 'acc', 'opacity:.8');

  /* 01 控制鏈 */
  B('#kb-fet', {
    h: 340,
    ctrls: [{ id: 'v', label: '閘極電壓 v<sub>GS</sub>', min: 0, max: 1, step: 0.05, value: 0.6, fmt: v => v < 0.25 ? '小於 V<sub>TN</sub>' : v < 0.55 ? '剛超過' : v < 0.8 ? '中' : '大' }],
    art: st => {
      const on = st.v >= 0.25, lv = on ? (st.v - 0.25) / 0.75 : 0;
      let s = mos(150, 110, 340, { ch: on ? 1 : 0, tk: 0.25 + 1.6 * lv, gq: on ? '+' : '', e: on, B: false, lead: 28 });
      if (on) s += A(240, 182, 240 + 40 + 120 * lv, 182, 'lna') + T(330, 204, '電子 S → D（v<sub>DS</sub> 固定）', { cls: 'ta', fs: 12 });
      const lab = ['控制電壓 v<sub>GS</sub>', '通道高度', '通道導電度', '通道電流 i<sub>D</sub>'];
      lab.forEach((t, i) => { s += box(14 + i * 158, 262, 140, 58, t, i === 0 ? st.v : lv, on || i === 0) + (i ? A(4 + i * 158, 291, 13 + i * 158, 291, 'ln') : ''); });
      return s;
    },
    msg: st => st.v < 0.25 ? '還沒超過 V<sub>TN</sub>：沒有通道，<b>整條鏈都是 0</b>，i<sub>D</sub> = 0。' : '控制電壓 ↑ → 通道高度 ↑ → 導電度 ↑ → <b>i<sub>D</sub> ↑</b>。閘極沒有電流流進去，它只用「電場」管通道。'
  });

  /* 02 部位 */
  const PART = {
    S: [[139.4, 120, 100.8, 55], '<b>源極 S（Source）</b>：n<sup>+</sup> 區，<b>提供載子</b>流向通道。'],
    D: [[399.8, 120, 100.8, 55], '<b>汲極 D（Drain）</b>：n<sup>+</sup> 區，從通道<b>汲取載子</b>。'],
    G: [[231.8, 99, 176.4, 14], '<b>閘極 G（Gate）</b>：金屬或高摻雜多晶矽。跟通道之間隔著氧化層 → <b>隔絕</b>。'],
    ox: [[231.8, 112, 176.4, 9], '<b>氧化層 SiO<sub>2</sub></b>：厚度 t<sub>ox</sub>（≤ 400 Å）。把閘極跟半導體隔開。'],
    L: [[230, 186, 156, 36], '<b>通道長度 L</b>：S 到 D 的距離（&lt; 1 μm）。製程「幾奈米」講的就是 L。'],
    W: [[110, 120, 420, 150], '<b>通道寬度 W</b>：垂直紙面的方向（≈ 10 μm），剖面圖看不到，要看 3-3 的立體圖。'],
    B: [[290, 268, 60, 30], '<b>基板極 B（Body）</b>：p 型基板。大多跟 S 接在一起，避免基板效應（V<sub>SB</sub> ↑ ⇒ V<sub>th</sub> ↑）。']
  };
  B('#kb-struct', {
    h: 300,
    ctrls: [{ id: 'p', seg: [['S', 'S'], ['G', 'G'], ['ox', 'SiO<sub>2</sub>'], ['D', 'D'], ['B', 'B'], ['L', 'L'], ['W', 'W']], value: 'S' }],
    art: st => { const r = PART[st.p][0]; return K.F.struct() + R(r[0] - 4, r[1] - 4, r[2] + 8, r[3] + 8, 'card', 'fill:none;stroke:var(--s-acc);stroke-width:3;stroke-dasharray:6 4;opacity:.95'); },
    msg: st => PART[st.p][1]
  });

  /* 03 空乏型／增強型 */
  B('#kb-type', {
    h: 280,
    ctrls: [{ id: 't', seg: [['dn', 'D-NMOS（空乏型）'], ['en', 'E-NMOS（增強型）']], value: 'en' }, { id: 'v', label: '閘極', seg: [['n', '負'], ['z', '0'], ['p', '正']], value: 'z' }],
    art: st => {
      const D_ = st.t === 'dn';
      let ch = 0, gq = '', dep = false, tk = 1, cut = false;
      if (D_) { ch = st.v === 'n' ? { r: 0.3 } : 'dm'; tk = st.v === 'p' ? 1.5 : 1; gq = st.v === 'n' ? '−' : st.v === 'p' ? '+' : ''; dep = st.v === 'n'; }
      else { ch = st.v === 'p' ? 1 : 0; gq = st.v === 'n' ? '−' : st.v === 'p' ? '+' : ''; cut = st.v !== 'p'; }
      let s = mos(cut ? 30 : 150, 110, cut ? 310 : 340, { ch, tk, gq, dep, e: !!ch, B: false, lead: 28 });
      if (cut) s += diodes(400, 160, 200, null) + T(500, 196, '背對背二極體 → i<sub>D</sub> = 0', { cls: 'ta', fs: 13 });
      s += T(320, 262, D_ ? (st.v === 'n' ? '通道被空乏變薄（空乏模式）' : st.v === 'p' ? '電子累積，通道加厚（增強模式）' : '一開始就有通道 → 可產生電流') : (st.v === 'p' ? '感應出電子反轉層 → S、D 連起來' : '沒有通道（一開始就沒有）'), { cls: 'ta', fs: 14 });
      return s;
    },
    msg: st => st.t === 'dn' ? '<b>空乏型</b>：一開始就有通道。v<sub>GS</sub> 負 → 變薄，負到 V<sub>TN</sub>（&lt; 0）時 i<sub>D</sub> = 0；v<sub>GS</sub> 正 → 加厚。' : '<b>增強型</b>：一開始沒有通道。v<sub>GS</sub> 正（超過 V<sub>TN</sub>）才「感應」出通道。'
  });

  /* 04 兩個電場 */
  B('#kb-field', {
    h: 330,
    ctrls: [{ id: 'm', seg: [['g', '固定 v<sub>DS</sub>，調 v<sub>GS</sub>'], ['d', '固定 v<sub>GS</sub>，調 v<sub>DS</sub>']], value: 'g' }, { id: 'x', label: '調整量', min: 0.1, max: 1, step: 0.05, value: 0.5, fmt: v => Math.round(v * 100) + '%' }],
    art: st => {
      const vg = st.m === 'g' ? st.x : 0.6, vd = st.m === 'd' ? st.x : 0.5, tk = 0.3 + 1.5 * vg, Rr = 1 / tk, i = vd / Rr / 1.8;
      let s = mos(150, 110, 340, { ch: 1, tk, gq: '+', e: true, B: false, lead: 28 }) +
        A(260 + (1 - Math.min(1, i)) * 60, 186, 380 - (1 - Math.min(1, i)) * 60, 186, 'lna') + T(320, 208, '電子 S → D', { cls: 'ta', fs: 12 });
      s += box(30, 250, 180, 58, '垂直電場 v<sub>GS</sub>', vg, st.m === 'g') + box(230, 250, 180, 58, '通道電阻 R', Math.min(1, Rr / 3.4), false) + box(430, 250, 180, 58, 'i<sub>D</sub> = v<sub>DS</sub> / R', Math.min(1, i), true);
      return s;
    },
    msg: st => st.m === 'g' ? '固定 v<sub>DS</sub>：v<sub>GS</sub> ↑ → 通道高度 ↑ → <b>R ↓</b> → i<sub>D</sub> = v<sub>DS</sub>/R ↑。（垂直電場控制通道電阻）' : '固定 v<sub>GS</sub>：通道高度不變 → <b>R 固定</b> → i<sub>D</sub> = v<sub>DS</sub>/R 跟著 v<sub>DS</sub> 變。（水平電場控制電流）'
  });

  /* 05 MOS 電容 */
  const capState = (sub, v) => sub === 'p' ? (v < 0 ? 'acc' : v === 0 ? '0' : v === 1 ? 'dep' : 'inv') : (v > 0 ? 'acc' : v === 0 ? '0' : v === -1 ? 'dep' : 'inv');
  const NAME = { p: { acc: '電洞累積層（多數載子被吸過來）', '0': '沒有加電壓', dep: '空乏區：電洞被推走，只剩負離子', inv: '電子反轉層：p 反轉成 n' }, n: { acc: '電子累積層（多數載子被吸過來）', '0': '沒有加電壓', dep: '空乏區：電子被推走，只剩正離子', inv: '電洞反轉層：n 反轉成 p' } };
  B('#kb-cap', {
    h: 300,
    ctrls: [{ id: 's', seg: [['p', 'p 型基板（NMOS 用）'], ['n', 'n 型基板（PMOS 用）']], value: 'p' }, { id: 'v', label: '閘極電壓 v<sub>G</sub>', min: -2, max: 2, step: 1, value: 0, fmt: v => ['很負', '負', '0', '正', '很正'][v + 2] }],
    art: st => { const s_ = capState(st.s, st.v); return cap(170, 110, 300, { sub: st.s, st: s_, v: 'v<sub>G</sub>：' + ['很負', '負', '0', '正', '很正'][st.v + 2] }) + T(320, 270, NAME[st.s][s_], { cls: s_ === 'inv' ? 'ta' : 't', fs: 15 }); },
    msg: st => { const s_ = capState(st.s, st.v); return s_ === 'inv' ? '<b>反轉</b>：少數載子被吸到界面。這一層就是 MOSFET 的<b>通道</b>。' : s_ === 'dep' ? '<b>空乏</b>：多數載子被趕走，只剩不動的離子（電容下極板的電荷）。' : s_ === 'acc' ? '<b>累積</b>：多數載子被吸過來，濃度比原本更高。' : '電壓為 0：什麼都沒發生。'; }
  });

  /* 06 v_GS 跨過 V_TN */
  B('#kb-nmos', {
    h: 290,
    ctrls: [{ id: 'v', label: 'v<sub>GS</sub>', min: 0, max: 2, step: 0.05, value: 0.2, fmt: v => v.toFixed(2) + ' V' }],
    art: st => {
      if (st.v <= 0.4) return mos(30, 110, 310, { gq: st.v > 0 ? '+' : '', B: false, lead: 28, dep: st.v > 0.1 }) + diodes(400, 160, 200, null) + T(500, 196, '截止：i<sub>D</sub> = 0', { cls: 'ta', fs: 14 }) +
        T(320, 270, 'v<sub>GS</sub> = ' + f2(st.v) + ' V ≤ V<sub>TN</sub> = 0.4 V：還沒有反轉層', { cls: 't', fs: 14 });
      const lv = (st.v - 0.4) / 1.6;
      return mos(150, 110, 340, { ch: 1, tk: 0.35 + 1.5 * lv, gq: '+', e: true, dep: true, B: false, lead: 28 }) + A(250, 182, 390, 182, 'lna') + T(320, 204, '電子 S → D、電流 D → S', { cls: 'ta', fs: 12 }) +
        T(320, 270, 'v<sub>GS</sub> = ' + f2(st.v) + ' V &gt; V<sub>TN</sub>：電子反轉層把 S、D 接起來', { cls: 'ta', fs: 14 });
    },
    msg: st => st.v <= 0.4 ? 'S–p–D 兩個 pn 接面背對背，<b>i<sub>D</sub> = 0</b>。D–B 接面在 v<sub>DS</sub> &gt; 0 時是反偏。' : 'v<sub>GS</sub> 越大，反轉層越厚。D–B 仍反偏，<b>電流只走通道</b>。'
  });

  /* 07 接偏壓 */
  B('#kb-on', {
    h: 300,
    ctrls: [{ id: 't', seg: [['n', 'E-NMOS（V<sub>TN</sub> = 0.4 V）'], ['p', 'E-PMOS（V<sub>TP</sub> = −0.4 V）']], value: 'n' },
      { id: 'g', label: 'v<sub>GS</sub>', min: -2, max: 2, step: 0.1, value: 1.2, fmt: v => v.toFixed(1) + ' V' },
      { id: 'd', label: 'v<sub>DS</sub>', min: -2, max: 2, step: 0.1, value: 0.8, fmt: v => v.toFixed(1) + ' V' }],
    onSeg: (id, st, host) => { if (id !== 't') return; st.g = st.t === 'n' ? 1.2 : -1.2; st.d = st.t === 'n' ? 0.8 : -0.8; host.querySelector('[data-r="g"]').value = st.g; host.querySelector('[data-r="d"]').value = st.d; },
    art: st => {
      const N = st.t === 'n', vert = N ? st.g > 0.4 : st.g < -0.4, hor = N ? st.d > 0 : st.d < 0, on = vert && hor;
      let s = mos(20, 110, 320, { sub: N ? 'p' : 'n', ch: vert ? 1 : 0, gq: Math.abs(st.g) < 0.05 ? '' : st.g > 0 ? '+' : '−', e: vert && N, h: vert && !N, tie: true, lead: 28 });
      if (on) s += A(110, 176, 250, 176, 'lna') + T(180, 198, N ? '電子 S → D、電流 D → S' : '電洞 S → D、電流 S → D', { cls: 'ta', fs: 12 });
      s += bias(500, 110, N ? 'en' : 'ep', { id: on });
      return s;
    },
    msg: st => {
      const N = st.t === 'n', vert = N ? st.g > 0.4 : st.g < -0.4, hor = N ? st.d > 0 : st.d < 0;
      const c = (ok, t, need) => '<div class="' + (ok ? 'ok' : 'no') + '"><b class="' + (ok ? 'ok' : 'no') + '">' + (ok ? '✓' : '✗') + '</b> ' + t + '<br><small>' + need + '</small></div>';
      return '<div class="k3-chk">' + c(vert, '垂直電場（建通道）', N ? '要 v<sub>GS</sub> &gt; V<sub>TN</sub> = 0.4 V' : '要 v<sub>GS</sub> &lt; V<sub>TP</sub> = −0.4 V') + c(hor, '水平電場（產生電流）', N ? '要 v<sub>DS</sub> &gt; 0（D 高電位）' : '要 v<sub>DS</sub> &lt; 0（S 高電位）') +
        c(vert && hor, vert && hor ? 'i<sub>D</sub> &gt; 0：導通' : 'i<sub>D</sub> = 0', N ? '電流 D → S' : '電流 S → D') + '</div>';
    }
  });
})();


/* 小測驗 */
(function () {
  'use strict';
  if (!window.__c3) return;
  const Q = [
    { zh: 'MOSFET 的閘極和通道之間隔著什麼？', en: 'What separates the gate from the channel in a MOSFET?',
      o: [['氧化層（SiO<sub>2</sub>）', 'an oxide layer (SiO<sub>2</sub>)'], ['n<sup>+</sup> 區', 'an n<sup>+</sup> region'], ['金屬', 'metal'], ['空乏區', 'a depletion region']], a: 0, e: '投影片 3-3：G 極與通道是隔絕的。' },
    { zh: 'MOSFET 是單載子元件，NMOS 靠哪種載子導電？', en: 'MOSFET is a unipolar device. Which carrier conducts in an NMOS?',
      o: [['電子', 'electrons'], ['電洞', 'holes'], ['電子和電洞', 'both electrons and holes'], ['正離子', 'positive ions']], a: 0, e: '投影片 3-8、3-10：N 通道靠電子，P 通道靠電洞。' },
    { zh: '基板效應：NMOS 的 V<sub>SB</sub> 增加時？', en: 'Body effect: when V<sub>SB</sub> of an NMOS increases?',
      o: [['V<sub>th</sub> 上升，更難導通', 'V<sub>th</sub> increases and it is harder to turn on'], ['V<sub>th</sub> 下降，更好導通', 'V<sub>th</sub> decreases'], ['沒有影響', 'no effect'], ['通道長度變長', 'the channel length increases']], a: 0, e: '投影片 3-4：空乏區變寬 → V<sub>th</sub> ↑。所以大多把 B 接 S。' },
    { zh: '增強型和空乏型 MOSFET 最大的差別？', en: 'The key difference between enhancement and depletion MOSFETs?',
      o: [['增強型一開始沒有通道，空乏型一開始就有', 'enhancement has no channel initially; depletion already has one'], ['增強型比較大', 'enhancement is larger'], ['空乏型沒有閘極', 'depletion has no gate'], ['增強型只有 P 通道', 'enhancement is only p-channel']], a: 0, e: '投影片 3-5。' },
    { zh: '增強型 NMOS 在 v<sub>GS</sub> = 0 時，S 和 D 之間像什麼？', en: 'For an E-NMOS at v<sub>GS</sub> = 0, what is between S and D?',
      o: [['背對背的兩顆二極體', 'two back-to-back diodes'], ['一條導線', 'a wire'], ['一顆電阻', 'a resistor'], ['一顆電容', 'a capacitor']], a: 0, e: '投影片 3-7、3-17（Fig 3.6(b)）：電流 = 0。' },
    { zh: '固定 v<sub>DS</sub>、增加 v<sub>GS</sub>，通道電阻 R 會？', en: 'With v<sub>DS</sub> fixed, increasing v<sub>GS</sub> makes the channel resistance?',
      o: [['變小（通道變厚）', 'decrease (thicker channel)'], ['變大', 'increase'], ['不變', 'stay the same'], ['變成 0', 'become zero']], a: 0, e: '投影片 3-9：垂直電場控制通道電阻，i<sub>D</sub> = v<sub>DS</sub>/R ↑。' },
    { zh: 'p 型基板的 MOS 電容加夠大的正閘極電壓，界面出現什麼？', en: 'A p-substrate MOS capacitor with a large positive gate voltage forms?',
      o: [['電子反轉層', 'an electron inversion layer'], ['電洞累積層', 'a hole accumulation layer'], ['電洞反轉層', 'a hole inversion layer'], ['什麼都沒有', 'nothing']], a: 0, e: '投影片 3-13（Fig 3.3(c)）：少數載子（電子）被吸到界面，p 反轉成 n。' },
    { zh: '空乏區裡有什麼電荷？', en: 'What charges are in the depletion region?',
      o: [['不移動的離子', 'immobile ions'], ['可以動的電子', 'mobile electrons'], ['可以動的電洞', 'mobile holes'], ['沒有電荷', 'no charge']], a: 0, e: '投影片 3-13（Fig 3.3(b)）：p 基板是負離子，就是電容下極板的電荷。' },
    { zh: 'NMOS 的電流方向是？', en: 'The current direction in an NMOS is?',
      o: [['汲極 D → 源極 S', 'drain to source'], ['源極 S → 汲極 D', 'source to drain'], ['閘極 → 源極', 'gate to source'], ['基板 → 汲極', 'body to drain']], a: 0, e: '投影片 3-17：電子 S → D，所以電流 D → S。' },
    { zh: '增強型 PMOS 的導通條件是？', en: 'The turn-on conditions of an E-PMOS are?',
      o: [['v<sub>GS</sub> &lt; V<sub>TP</sub> &lt; 0 且 v<sub>DS</sub> &lt; 0', 'v<sub>GS</sub> &lt; V<sub>TP</sub> &lt; 0 and v<sub>DS</sub> &lt; 0'], ['v<sub>GS</sub> &gt; V<sub>TP</sub> &gt; 0 且 v<sub>DS</sub> &gt; 0', 'v<sub>GS</sub> &gt; V<sub>TP</sub> &gt; 0 and v<sub>DS</sub> &gt; 0'], ['v<sub>GS</sub> = 0', 'v<sub>GS</sub> = 0'], ['v<sub>DS</sub> = 0', 'v<sub>DS</sub> = 0']], a: 0, e: '投影片 3-22：電洞 S → D，S 要高電位；G 要比 S 低超過 |V<sub>TP</sub>|。' }
  ];
  /* 12/10 拆頁：前 8 題（3-1～3-14）給 ch3-part1.html；PART 2 頁用 3-15～3-23 的題目 */
  const P1 = /ch3-part1/.test(location.pathname);
  const Q2 = [Q[4], Q[8], Q[9],
    { zh: '臨界電壓 V<sub>TN</sub> 的意思是？', en: 'What is the threshold voltage V<sub>TN</sub>?',
      o: [['能感應出通道的最小閘極電壓', 'the minimum gate voltage that induces a channel'], ['最大可加的汲極電壓', 'the maximum drain voltage'], ['二極體的導通電壓', 'the diode turn-on voltage'], ['基板的電壓', 'the body voltage']], a: 0, e: '投影片 3-18：在絕緣層下產生反轉電荷所需的最小外加閘極電壓。' },
    { zh: 'NMOS 的 V<sub>TN</sub> 是正還是負？', en: 'Is V<sub>TN</sub> of an (enhancement) NMOS positive or negative?',
      o: [['正（V<sub>TN</sub> &gt; 0）', 'positive'], ['負', 'negative'], ['0', 'zero'], ['看 v<sub>DS</sub>', 'depends on v<sub>DS</sub>']], a: 0, e: '投影片 3-18：只有正閘極電壓才能從 p 中吸取電子形成反轉層。' },
    { zh: 'NMOS 的通道長度 L 大約是？', en: 'The NMOS channel length L is about?',
      o: [['&lt; 1 μm', 'less than 1 μm'], ['≈ 10 μm', 'about 10 μm'], ['≈ 1 mm', 'about 1 mm'], ['≤ 400 Å', 'at most 400 Å']], a: 0, e: '投影片 3-16：L &lt; 1 μm、W ≈ 10 μm、t<sub>ox</sub> ≤ 400 Å。' },
    { zh: 'Fig 3.7 導通時，電流為什麼只在通道裡？', en: 'In Fig 3.7, why does current flow only in the channel?',
      o: [['汲極和基板的 pn 接面仍是逆偏', 'the drain–body junction is still reverse-biased'], ['基板是金屬', 'the body is metal'], ['閘極把電流吸走', 'the gate absorbs it'], ['源極沒接地', 'the source is floating']], a: 0, e: '投影片 3-19 Remark。' },
    { zh: '固定 v<sub>GS</sub>，在飽和區 i<sub>D</sub> 和 v<sub>DS</sub> 的關係？', en: 'With v<sub>GS</sub> fixed, how does i<sub>D</sub> depend on v<sub>DS</sub> in saturation?',
      o: [['無關', 'independent'], ['二次曲線關係', 'quadratic'], ['成正比', 'proportional'], ['成反比', 'inversely proportional']], a: 0, e: '投影片 3-21：飽和區 i<sub>D</sub> = K<sub>n</sub>(v<sub>GS</sub> − V<sub>TN</sub>)<sup>2</sup>，跟 v<sub>DS</sub> 無關；非飽和區才是二次曲線。' }];
  window.__c3.quiz('#quiz', P1 ? Q.slice(0, 8) : Q2, P1
    ? pct => pct >= 90 ? '入門觀念都通了。下一份：<a href="ch3-part2.html">PART 2 增強型 NMOS 與導通條件</a>。' : '答錯的回去玩 §02～§05 的互動模組。'
    : pct => pct >= 90 ? '導通條件都通了。下一份：<a href="ch3-part3.html">PART 3 的 i–v 特性</a>。' : '答錯的回去看 §02、§03。');
})();
