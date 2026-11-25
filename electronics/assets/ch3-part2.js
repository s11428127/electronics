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

/* 可改數字例題 */
(function () {
  'use strict';
  const E = window.__EE; if (!E || !E.liveExample) return;
  const { C, labelCJK } = E;
  const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
  E.liveExample('#ex-on', {
    title: '例題 · 先判斷導通，再判斷哪一區（自編，數字取自 Example 3.1）',
    ratio: 0.42, minH: 180, maxH: 260,
    givens: [
      { id: 'xo-g', label: 'v<sub>GS</sub>', min: 0, max: 2, step: 0.05, value: 1.2, fmt: v => v.toFixed(2) + ' V' },
      { id: 'xo-d', label: 'v<sub>DS</sub>', min: -0.5, max: 2, step: 0.05, value: 0.5, fmt: v => v.toFixed(2) + ' V' },
      { id: 'xo-k', label: 'K<sub>n</sub>', min: 0.5, max: 3, step: 0.1, value: 1.4, fmt: v => v.toFixed(1) + ' mA/V²' },
      { id: 'xo-t', label: 'V<sub>TN</sub>', min: 0.2, max: 1, step: 0.05, value: 0.4, fmt: v => v.toFixed(2) + ' V' }
    ],
    compute: g => {
      const vg = g['xo-g'], vd = g['xo-d'], K = g['xo-k'], VT = g['xo-t'], vert = vg > VT, hor = vd > 0, vs = vg - VT;
      const reg = !vert ? 'cut' : !hor ? 'noh' : vd < vs ? 'non' : 'sat';
      const id = reg === 'non' ? K * (2 * vs * vd - vd * vd) : reg === 'sat' ? K * vs * vs : 0;
      return { vg, vd, K, VT, vert, hor, vs, reg, id };
    },
    question: (g, r) => 'E-NMOS：K<sub>n</sub> = ' + r.K.toFixed(1) + ' mA/V²、V<sub>TN</sub> = ' + f2(r.VT) + ' V，S、B 接地，加 v<sub>GS</sub> = <b>' + f2(r.vg) + ' V</b>、v<sub>DS</sub> = <b>' + f2(r.vd) + ' V</b>。電晶體導通嗎？在哪一區？i<sub>D</sub> = ？',
    questionEn: (g, r) => 'An E-NMOS has K<sub>n</sub> = ' + r.K.toFixed(1) + ' mA/V² and V<sub>TN</sub> = ' + f2(r.VT) + ' V, with v<sub>GS</sub> = ' + f2(r.vg) + ' V and v<sub>DS</sub> = ' + f2(r.vd) + ' V. Is it on? Which region? Find i<sub>D</sub>.',
    steps: (g, r) => {
      const s = [{ t: 'Step 1　垂直電場：有沒有通道？', note: '要 v<sub>GS</sub> &gt; V<sub>TN</sub> &gt; 0 才感應得出電子反轉層。', eq: f2(r.vg) + ' V ' + (r.vert ? '&gt;' : '≤') + ' ' + f2(r.VT) + ' V ⇒ ' + (r.vert ? '有通道 ✓' : '沒有通道 ✗（截止）') }];
      if (!r.vert) return s;
      s.push({ t: 'Step 2　水平電場：電流推得動嗎？', note: '電子 S → D，電流 D → S，所以 D 要高電位。', eq: 'v<sub>DS</sub> = ' + f2(r.vd) + ' V ' + (r.hor ? '&gt; 0 ✓' : '≤ 0 ✗') });
      if (!r.hor) return s;
      s.push({ t: 'Step 3　分區：跟 v<sub>DS(sat)</sub> 比。', note: '夾止點 v<sub>DS(sat)</sub> = v<sub>GS</sub> − V<sub>TN</sub>（PART 3 推導）。', eq: 'v<sub>DS(sat)</sub> = ' + f2(r.vg) + ' − ' + f2(r.VT) + ' = ' + f2(r.vs) + ' V；v<sub>DS</sub> ' + (r.reg === 'non' ? '&lt;' : '≥') + ' ' + f2(r.vs) + ' ⇒ ' + (r.reg === 'non' ? '非飽和區' : '飽和區') });
      s.push(r.reg === 'non' ? { t: 'Step 4　非飽和區公式。', note: 'v<sub>GS</sub> 固定時 i<sub>D</sub> 跟 v<sub>DS</sub> 是二次曲線。', eq: 'i<sub>D</sub> = ' + r.K.toFixed(1) + '[2(' + f2(r.vs) + ')(' + f2(r.vd) + ') − ' + f2(r.vd) + '²] = ' + f3(r.id) + ' mA' }
        : { t: 'Step 4　飽和區公式。', note: '飽和區 i<sub>D</sub> 跟 v<sub>DS</sub> 無關。', eq: 'i<sub>D</sub> = ' + r.K.toFixed(1) + '(' + f2(r.vs) + ')² = ' + f3(r.id) + ' mA' });
      return s;
    },
    answer: (g, r) => r.reg === 'cut' ? '截止，i<sub>D</sub> = 0' : r.reg === 'noh' ? '有通道但 v<sub>DS</sub> ≤ 0，沒有 D → S 的電流（i<sub>D</sub> ≤ 0）' : (r.reg === 'non' ? '非飽和區' : '飽和區') + '，i<sub>D</sub> = ' + f3(r.id) + ' mA',
    draw: (ctx, w, h, g, r) => {
      const x0 = Math.max(46, w * 0.12), x1 = w - 70, y0 = 16, y1 = h - 26, vmax = 2, K = r.K, VT = r.VT, vg = Math.max(r.vg, VT + 0.01);
      const imax = Math.max(0.2, K * (2 - VT) * (2 - VT)) * 1.05;
      const X = v => x0 + (v / vmax) * (x1 - x0), Y = i => y1 - (i / imax) * (y1 - y0);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1 + 10, y1); ctx.stroke();
      labelCJK(ctx, x1 + 12, y1 - 6, 'v<sub>DS</sub>', C['ink-3'], 11, 'left'); labelCJK(ctx, x0 + 6, y0 + 2, 'i<sub>D</sub>', C['ink-3'], 11, 'left');
      const f = v => (r.vert ? (v < vg - VT ? K * (2 * (vg - VT) * v - v * v) : K * (vg - VT) ** 2) : 0);
      ctx.strokeStyle = C.accent; ctx.lineWidth = 2.4; ctx.beginPath();
      for (let n = 0; n <= 80; n++) { const v = vmax * n / 80; n ? ctx.lineTo(X(v), Y(f(v))) : ctx.moveTo(X(v), Y(f(v))); }
      ctx.stroke();
      if (r.vert) { ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = C['ink-3']; ctx.beginPath(); ctx.moveTo(X(r.vs), y1); ctx.lineTo(X(r.vs), Y(f(r.vs))); ctx.stroke(); ctx.restore(); labelCJK(ctx, X(r.vs), y1 + 14, 'v<sub>DS(sat)</sub>', C['ink-3'], 10.5, 'center'); }
      if (r.vd > 0) { ctx.fillStyle = C.accent; ctx.beginPath(); ctx.arc(X(Math.min(vmax, r.vd)), Y(f(r.vd)), 6, 0, 6.283); ctx.fill(); }
      labelCJK(ctx, x1 - 4, y0 + 10, r.reg === 'cut' ? '截止' : r.reg === 'non' ? '非飽和區' : r.reg === 'sat' ? '飽和區' : '—', C.accent, 13, 'right', '700');
    }
  });
})();

/* 小測驗 */
(function () {
  'use strict';
  if (!window.__c3) return;
  window.__c3.quiz('#quiz', [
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
  ], pct => pct >= 90 ? '構造和導通條件都通了。下一份：<a href="ch3-part3.html">PART 3 的 i–v 特性</a>。' : '答錯的回去玩 §04、§05、§07 的互動模組。');
})();
