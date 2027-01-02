/* ============================================================
   直接在講義上寫：筆（鋼筆／原子筆／畫筆）、螢光筆、橡皮擦、便條（手寫）、題目下面「＋ 新增空間」
   ------------------------------------------------------------
   - 右下「✍ 寫筆記」進入筆記模式，上方出現工具列（復原／重做、工具、粗細、顏色）。
     再點一次「筆」或 ▾ 打開筆的設定：種類、粗細（0.2～4 px）、筆畫穩定（0～100%）。
   - Apple Pencil（或滑鼠）寫字，手指照常捲動、按按鈕；「☝」讓手指也能寫。
   - 切橡皮擦：兩指在畫面上點一下（Pencil 側邊連點兩下網頁收不到，Apple 只給原生 App）；
     有橡皮擦鍵的觸控筆（按著鍵寫）也會直接擦。
   - 筆跡「跟著段落走」：每一筆記在開始的那一段上，座標 = 那段寬度的比例 × z（新的 z = 10000）。
   - 便條、新增空間都是一塊「可以寫的區域」，用同一支筆寫；它們本身也是錨點（id = ann-nb-* / ann-sp-*）。
   - 儲存：__SYNC（這台裝置＋claude.ai 帳號）。每一筆都能擦／刪，「清除本頁」一次清光，可復原。
   資料：s:<id> 筆跡 {a 錨點, y 種類 b|f|r|h（t 是同步用的時間，不能拿來用）, c 顏色, w 粗細 px, z, p [x,y,…], r [壓力 0–99…]}
         n:<id> 便條 {a, x, y, h 高寬比, min}；sp:<id> 空間 {a 題目 id, c 建立時間, h 高寬比}
   舊格式（第一版）：s {a, k, p}，z = 1000。
   ============================================================ */
(function () {
  'use strict';
  const main = document.querySelector('main');
  if (!main || !window.__SYNC || document.getElementById('mk-book') || document.documentElement.classList.contains('embed')) return;

  const seg = location.pathname.split('/').filter(Boolean);
  const PAGE = (seg.length > 1 ? seg[seg.length - 2] : 'root') + '/' + (seg[seg.length - 1] || 'index.html').replace(/\.html?$/, '');
  const store = __SYNC.open('ann_' + PAGE);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const Z = 10000;

  /* ---------- 筆的設定（存在這台裝置） ---------- */
  const TYPES = { f: '鋼筆', b: '原子筆', r: '畫筆' };
  const PRESET = { pen: [0.4, 0.8, 1.5], hl: [8, 14, 22] };
  const COLORS = ['0', '1', '2', '3', '4', '5'];
  let cfg = { tool: 'pen', type: 'b', color: { pen: '0', hl: '5' }, w: { pen: 0.8, hl: 14 }, stab: 50, scrub: true, snap: true, hold: 0.5 };
  try { const s = JSON.parse(localStorage.getItem('ee-pen') || 'null'); if (s) cfg = Object.assign(cfg, s, { tool: 'pen' }); } catch (e) {}
  const saveCfg = () => { try { localStorage.setItem('ee-pen', JSON.stringify(cfg)); } catch (e) {} };
  const kindOf = () => (cfg.tool === 'hl' ? 'hl' : 'pen');

  /* ---------- 錨點 ---------- */
  const ATOM = '.quiz, .bench, .example, .hw-card, .xb-card, #story, .story, .glossary, table, figure, .eq, .board, .sec-pick, .pad';
  const BLOCK = 'p, li, h1, h2, h3, h4, dt, dd, blockquote, .derive, .howto, .pitfall, .note, .lede, .hero, .chips, .hero-meta, section';
  const ALL = ATOM + ', ' + BLOCK;
  const EXCL = '.dv-ui, .piv-fig, .ann-layer, .ann-spaces, .ann-add, .trk-row, .trk-sum, .trk-list, .trk-b, #mistakes, .mk-list, .term-pop';
  const AREA = '.ann-space-body, .ann-note-body, .ann-pad-body';
  /* .ann-free：不用進筆記模式也能直接寫的區域（Practice 題的手寫板） */
  const inFree = t => !!(t && t.closest && t.closest('.ann-free'));
  function idBase(el) { const b = el.parentElement && el.parentElement.closest('[id]'); return b && main.contains(b) ? b : main; }
  function list(base) {
    return Array.prototype.filter.call(base.querySelectorAll(ALL), x => {
      if (x.closest(EXCL)) return false;
      const at = x.parentElement && x.parentElement.closest(ATOM);
      return !at || !base.contains(at) || at === base;
    });
  }
  function anchorAt(t) {
    if (!t || !t.closest || !main.contains(t)) return main;
    const area = t.closest(AREA); if (area) return area;
    const ex = t.closest(EXCL); if (ex) t = ex.parentElement || main;
    let a = null;
    for (let x = t.closest(ATOM); x && main.contains(x); x = x.parentElement && x.parentElement.closest(ATOM)) a = x;
    return a || t.closest(BLOCK) || main;
  }
  function keyOf(el) {
    if (el === main) return 'main:-1';
    if (el.id) return el.id + ':-1';
    const base = idBase(el);
    return (base === main ? 'main' : base.id) + ':' + list(base).indexOf(el);
  }
  function resolve(key) {
    const i = key.lastIndexOf(':'), id = key.slice(0, i), n = +key.slice(i + 1);
    const base = id === 'main' ? main : document.getElementById(id);
    if (!base || !main.contains(base)) return null;
    return n < 0 ? base : list(base)[n] || null;
  }
  const shown = el => el && el.getClientRects().length > 0;

  /* ---------- 圖層 ---------- */
  main.classList.add('ann-host');
  const layer = document.createElement('div'); layer.className = 'ann-layer';
  layer.innerHTML = '<div class="ann-notes"></div><svg class="ann-svg" xmlns="http://www.w3.org/2000/svg"></svg>';
  main.appendChild(layer);
  const svg = layer.querySelector('svg'), notesBox = layer.querySelector('.ann-notes');
  const live = document.createElementNS('http://www.w3.org/2000/svg', 'path');

  /* ---------- 筆跡 → SVG ---------- */
  const f1 = v => Math.round(v * 10) / 10;
  function center(pts) {   /* 經過中點的二次曲線，線條比較圓滑 */
    if (pts.length === 1) return 'M' + f1(pts[0][0]) + ' ' + f1(pts[0][1]) + 'l0.01 0';
    let d = 'M' + f1(pts[0][0]) + ' ' + f1(pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) d += 'Q' + f1(pts[i][0]) + ' ' + f1(pts[i][1]) + ' ' + f1((pts[i][0] + pts[i + 1][0]) / 2) + ' ' + f1((pts[i][1] + pts[i + 1][1]) / 2);
    const z = pts[pts.length - 1]; return d + 'L' + f1(z[0]) + ' ' + f1(z[1]);
  }
  function widthAt(t, w, pr, i, n) {
    if (t === 'f') return w * (0.35 + 1.3 * pr);
    const taper = Math.min(1, (i + 1) / 4, (n - i) / 4);
    return w * (0.15 + 2.1 * pr) * (0.35 + 0.65 * taper);
  }
  function outline(pts, t, w) {   /* 鋼筆／畫筆：粗細跟著壓力變，畫成一個填色的外框 */
    const n = pts.length, ws = pts.map((p, i) => Math.max(0.15, widthAt(t, w, p[2], i, n)));
    if (n === 1) { const r = ws[0] / 2, p = pts[0]; return 'M' + f1(p[0] - r) + ' ' + f1(p[1]) + 'a' + r + ' ' + r + ' 0 1 0 ' + f1(2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + f1(-2 * r) + ' 0Z'; }
    const L = [], R = [];
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1]; const len = Math.hypot(tx, ty) || 1; tx /= len; ty /= len;
      const h = ws[i] / 2; L.push([pts[i][0] - ty * h, pts[i][1] + tx * h]); R.push([pts[i][0] + ty * h, pts[i][1] - tx * h]);
    }
    const pt = p => f1(p[0]) + ' ' + f1(p[1]), re = f1(ws[n - 1] / 2), rs = f1(ws[0] / 2);
    return 'M' + L.map(pt).join('L') + 'A' + re + ' ' + re + ' 0 0 1 ' + pt(R[n - 1]) + 'L' + R.reverse().map(pt).join('L') + 'A' + rs + ' ' + rs + ' 0 0 1 ' + pt(L[0]) + 'Z';
  }
  const norm = s => ({ t: s.y || (s.k === 'h' ? 'h' : 'b'), c: s.c != null ? s.c : (s.k === 'h' ? '5' : String(s.k || 0)), w: s.w || (s.k === 'h' ? 15 : 2.2), z: s.z || 1000 });
  function pathOf(n, pts) {
    if (n.t === 'b' || n.t === 'h') return '<path class="ann-u ' + (n.t === 'h' ? 'ann-h ' : '') + 'c' + n.c + '" stroke-width="' + n.w + '" d="' + center(pts) + '"/>';
    return '<path class="ann-o c' + n.c + '" d="' + outline(pts, n.t, n.w) + '"/>';
  }
  function setLive(n, pts) { const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); tmp.innerHTML = pathOf(n, pts); const q = tmp.firstChild; live.setAttribute('class', q.getAttribute('class')); live.setAttribute('d', q.getAttribute('d')); if (q.getAttribute('stroke-width')) live.setAttribute('stroke-width', q.getAttribute('stroke-width')); else live.removeAttribute('stroke-width'); }

  let drawn = [];
  function render() {
    rafOn = false;
    const L = layer.getBoundingClientRect(), rects = new Map(), all = store.all();
    const hl = [], pen = []; drawn = [];
    renderNotes(L, all); renderSpaces(all); renderPads(all);
    Object.keys(all).forEach(id => {
      if (id.indexOf('s:') !== 0) return;
      const s = all[id], n = norm(s);
      let r = rects.get(s.a);
      if (r === undefined) { const el = resolve(s.a); r = shown(el) ? el.getBoundingClientRect() : null; rects.set(s.a, r); }
      if (!r || !r.width || !s.p || !s.p.length) return;
      const ox = r.left - L.left, oy = r.top - L.top, sc = r.width / n.z, pts = [];
      for (let i = 0; i + 1 < s.p.length; i += 2) pts.push([ox + s.p[i] * sc, oy + s.p[i + 1] * sc, s.r ? s.r[i / 2] / 99 : 0.5]);
      drawn.push({ id, pts, rad: Math.max(7, n.w / 2 + 4) });
      (n.t === 'h' ? hl : pen).push(pathOf(n, pts));
    });
    svg.innerHTML = hl.join('') + pen.join('');
    if (cur) svg.appendChild(live);
  }
  let rafOn = false;
  const schedule = () => { if (!rafOn) { rafOn = true; requestAnimationFrame(render); } };
  let rT = 0; const later = () => { clearTimeout(rT); rT = setTimeout(schedule, 120); };

  /* ---------- 復原／重做（一個動作可以包含好幾筆） ---------- */
  const hist = [], fut = []; let tx = null;
  const clean = d => { if (!d) return null; const o = Object.assign({}, d); delete o.t; return o; };
  function begin() { tx = {}; }
  function rec(id) { if (tx && !(id in tx)) tx[id] = [clean(store.get(id)), null]; }
  function put(id, d) { rec(id); store.put(id, d); if (tx) tx[id][1] = clean(d); }
  function del(id) { rec(id); store.del(id); if (tx) tx[id][1] = null; }
  function commit() { if (tx && Object.keys(tx).length) { hist.push(tx); fut.length = 0; if (hist.length > 200) hist.shift(); } tx = null; paintBar(); }
  function apply(t, side) { Object.keys(t).forEach(id => { const v = t[id][side]; if (v) store.put(id, v); else store.del(id); }); }
  function undo() { const t = hist.pop(); if (!t) return toast('沒有可以復原的了'); apply(t, 0); fut.push(t); paintBar(); }
  function redo() { const t = fut.pop(); if (!t) return toast('沒有可以重做的了'); apply(t, 1); hist.push(t); paintBar(); }
  /* 刪掉便條／空間時，寫在上面的筆跡一起刪 */
  function delArea(id, bodyId) { const all = store.all(); begin(); del(id); Object.keys(all).forEach(k => { if (k.indexOf('s:') === 0 && all[k].a === bodyId + ':-1') del(k); }); commit(); }

  /* ---------- 工具列 ---------- */
  const fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'ann-fab'; fab.innerHTML = '✍ <span>寫筆記</span>';
  fab.title = '在講義上直接寫字、畫重點、貼便條';
  const bar = document.createElement('div'); bar.className = 'ann-bar'; bar.hidden = true;
  bar.innerHTML =
    '<div class="ann-row">' +
      '<span class="ann-grp"><button type="button" data-act="undo" title="復原">↶</button><button type="button" data-act="redo" title="重做">↷</button></span>' +
      '<span class="ann-grp">' +
        '<button type="button" data-tool="pen" title="筆（再點一次調整種類、粗細、穩定度）">✒︎<small>筆</small><i class="ann-caret">▾</i></button>' +
        '<button type="button" data-tool="hl" title="螢光筆（再點一次調粗細）">🖍<small>螢光</small></button>' +
        '<button type="button" data-tool="eraser" title="橡皮擦：碰到的那一筆整筆擦掉（兩指點一下也能切換）">⌫<small>擦</small></button>' +
        '<button type="button" data-tool="note" title="點一下講義，貼一張便條">🗒<small>便條</small></button>' +
      '</span>' +
      '<span class="ann-grp ann-ws">' + [0, 1, 2].map(i => '<button type="button" data-w="' + i + '" title="粗細"><i></i></button>').join('') + '</span>' +
      '<span class="ann-grp ann-cs">' + COLORS.map(c => '<button type="button" data-c="' + c + '" title="顏色"><i class="c' + c + '"></i></button>').join('') + '</span>' +
      '<span class="ann-grp">' +
        '<button type="button" data-act="finger" title="讓手指也能寫（關掉時手指是捲動）">☝</button>' +
        '<button type="button" data-act="clear" title="清除這一頁所有筆跡、便條、新增的空間">🗑</button>' +
        '<button type="button" data-act="done" class="ann-done">完成</button>' +
      '</span>' +
    '</div>';
  const pop = document.createElement('div'); pop.className = 'ann-pop'; pop.hidden = true;
  const tst = document.createElement('div'); tst.className = 'ann-toast'; tst.hidden = true;
  [fab, bar, pop, tst].forEach(x => document.body.appendChild(x));

  let on = false, finger = false, penSeen = false, prevTool = 'pen', tT = 0;
  function toast(t, ms) { tst.textContent = t; tst.hidden = false; clearTimeout(tT); tT = setTimeout(() => { tst.hidden = true; }, ms || 2200); }
  const statusTxt = () => (__SYNC.status() === 'on' ? '☁ 自動存到你的帳號' : '⚠ 沒存到雲端' + (__SYNC.why() ? '（' + ({ denied: '你按了不允許', 'no-user': '沒登入', 'no-db': '沒授權', 'no-claude': '不是在 claude.ai 裡' }[__SYNC.why()] || __SYNC.why()) + '）' : '') + '，關掉視窗會不見');
  function setOn(v) {
    on = v; document.body.classList.toggle('ann-on', on); bar.hidden = !on; fab.hidden = on; pop.hidden = true;
    if (on) { paintBar(); toast('Pencil 直接寫，手指捲動；兩指點一下切換橡皮擦。' + statusTxt(), 3500); }
  }
  let tempErase = false;   /* 兩指點一下切來的橡皮擦：擦完一次就切回筆 */
  function setTool(t, temp) { tempErase = !!temp; if (t !== 'eraser') prevTool = t === 'note' ? prevTool : t; cfg.tool = t; saveCfg(); paintBar(); }
  function paintBar() {
    bar.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === cfg.tool));
    const k = kindOf(), ws = PRESET[k];
    bar.querySelectorAll('[data-w]').forEach(b => {
      const w = ws[+b.dataset.w]; b.querySelector('i').style.height = Math.max(1, Math.min(10, k === 'hl' ? w / 2.4 : w * 2.4)) + 'px';
      b.classList.toggle('on', Math.abs(cfg.w[k] - w) < 0.05);
    });
    bar.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('on', b.dataset.c === cfg.color[k] && (cfg.tool === 'pen' || cfg.tool === 'hl')));
    bar.querySelector('[data-act="undo"]').disabled = !hist.length; bar.querySelector('[data-act="redo"]').disabled = !fut.length;
    bar.querySelector('[data-act="finger"]').classList.toggle('on', finger);
    document.querySelectorAll('.ann-padbar').forEach(pb => {
      pb.querySelectorAll('[data-pt]').forEach(b => b.classList.toggle('on', b.dataset.pt === cfg.tool || (b.dataset.pt === 'pen' && cfg.tool === 'note')));
      pb.querySelectorAll('[data-pa="undo"]').forEach(b => { b.disabled = !hist.length; });
      pb.querySelectorAll('[data-pa="redo"]').forEach(b => { b.disabled = !fut.length; });
      pb.querySelectorAll('[data-pa="finger"]').forEach(b => b.classList.toggle('on', finger));
    });
  }
  /* 筆的設定面板（像 GoodNotes）：種類、粗細、筆畫穩定 */
  function openPop(kind, anchorBtn) {
    const isPen = kind === 'pen';
    pop.innerHTML = '<b class="ann-pop-t">' + (isPen ? TYPES[cfg.type] : '螢光筆') + '</b>' +
      '<svg class="ann-prev" viewBox="0 0 280 70"></svg>' +
      (isPen ? '<div class="ann-types">' + Object.keys(TYPES).map(t => '<button type="button" data-type="' + t + '" class="' + (cfg.type === t ? 'on' : '') + '"><b>' + ({ f: '✒︎', b: '🖊', r: '🖌' })[t] + '</b><span>' + TYPES[t] + '</span></button>').join('') + '</div>' : '') +
      '<div class="ann-pcs">' + COLORS.map(c => '<button type="button" data-pc="' + c + '" title="顏色"><i class="c' + c + '"></i></button>').join('') + '</div>' +
      '<label class="ann-sl"><span>粗細</span><b data-v="w"></b><input type="range" data-s="w" min="' + (isPen ? 0.2 : 4) + '" max="' + (isPen ? 4 : 30) + '" step="' + (isPen ? 0.1 : 1) + '" value="' + cfg.w[kind] + '"></label>' +
      (isPen ? '<label class="ann-sl"><span>筆畫穩定</span><b data-v="stab"></b><input type="range" data-s="stab" min="0" max="200" step="5" value="' + cfg.stab + '"></label>' +
        '<label class="ann-sl ann-ck"><span>塗抹＝擦掉<small>在字上來回塗三趟以上，就把塗到的筆畫擦掉</small></span><input type="checkbox" data-s="scrub"' + (cfg.scrub ? ' checked' : '') + '></label>' : '') +
      '<label class="ann-sl ann-ck"><span>停住＝變工整<small>畫完筆不要放開、停一下：直線、圓、三角形、方形、直角、箭頭、曲線會自動變工整；不放開可以再拖著調大小和角度</small></span><input type="checkbox" data-s="snap"' + (cfg.snap ? ' checked' : '') + '></label>' +
      '<label class="ann-sl"><span>停多久</span><b data-v="hold"></b><input type="range" data-s="hold" min="0.3" max="1.2" step="0.1" value="' + cfg.hold + '"></label>' +
      (isPen ? '<p class="ann-pop-n">穩定度越高，手抖的地方越平滑，但線會稍微「跟在筆後面」；超過 100% 是加強版，放開筆後線條會再修順一次。鋼筆、畫筆會跟著下筆力道變粗變細。</p>' : '') +
      '<p class="ann-pop-n">' + statusTxt() + '</p>';
    pop.dataset.kind = kind; pop.hidden = false;
    const btn = (anchorBtn || bar.querySelector('[data-tool="' + kind + '"]')).getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(window.innerWidth - pop.offsetWidth - 8, btn.left - 10)) + 'px';
    if (anchorBtn) {   /* 從 Practice 手寫板打開：貼在按鈕下面（放不下就放上面） */
      const h = pop.offsetHeight, below = btn.bottom + 8;
      pop.style.top = (below + h < window.innerHeight - 8 ? below : Math.max(8, btn.top - h - 8)) + 'px';
    } else pop.style.top = '';
    paintPop();
  }
  function paintPop() {
    if (pop.hidden) return;
    const kind = pop.dataset.kind, isPen = kind === 'pen';
    const wv = pop.querySelector('[data-v="w"]'); if (wv) wv.textContent = cfg.w[kind] + ' px';
    const hv = pop.querySelector('[data-v="hold"]'); if (hv) hv.textContent = (+cfg.hold).toFixed(1) + ' 秒';
    const sv = pop.querySelector('[data-v="stab"]'); if (sv) sv.textContent = cfg.stab + '%';
    pop.querySelectorAll('[data-type]').forEach(b => b.classList.toggle('on', b.dataset.type === cfg.type));
    pop.querySelectorAll('[data-pc]').forEach(b => b.classList.toggle('on', b.dataset.pc === cfg.color[kind]));
    const t = pop.querySelector('.ann-pop-t'); if (t) t.textContent = isPen ? TYPES[cfg.type] : '螢光筆';
    const pts = []; for (let i = 0; i <= 40; i++) { const x = 20 + i * 6; pts.push([x, 35 - 18 * Math.sin(i / 40 * Math.PI * 2), 0.25 + 0.7 * Math.sin(i / 40 * Math.PI)]); }
    pop.querySelector('.ann-prev').innerHTML = pathOf({ t: isPen ? cfg.type : 'h', c: cfg.color[kind], w: cfg.w[kind] }, pts);
  }
  pop.addEventListener('input', e => {
    const s = e.target.dataset.s; if (!s) return;
    if (s === 'w') cfg.w[pop.dataset.kind] = +e.target.value; else if (s === 'scrub' || s === 'snap') cfg[s] = e.target.checked; else if (s === 'hold') cfg.hold = +e.target.value; else cfg.stab = +e.target.value;
    saveCfg(); paintPop(); paintBar();
  });
  pop.addEventListener('click', e => {
    const b = e.target.closest('[data-type]'); if (b) { cfg.type = b.dataset.type; saveCfg(); paintPop(); }
    const c = e.target.closest('[data-pc]'); if (c) { cfg.color[pop.dataset.kind] = c.dataset.pc; saveCfg(); paintPop(); paintBar(); }
  });
  document.addEventListener('pointerdown', e => { if (!pop.hidden && !pop.contains(e.target) && !e.target.closest('.ann-bar [data-tool], .ann-padbar [data-pt]')) pop.hidden = true; }, true);

  fab.addEventListener('click', () => setOn(true));
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tool) {
      const t = b.dataset.tool;
      if ((t === 'pen' || t === 'hl') && (cfg.tool === t || e.target.closest('.ann-caret'))) { if (pop.hidden || pop.dataset.kind !== t) openPop(t); else pop.hidden = true; }
      else pop.hidden = true;
      setTool(t);
      if (t === 'note') toast('點一下講義上要貼便條的地方');
    }
    if (b.dataset.w) { const k = kindOf(); cfg.w[k] = PRESET[k][+b.dataset.w]; if (cfg.tool !== 'hl') setTool('pen'); saveCfg(); paintBar(); paintPop(); }
    if (b.dataset.c) { const k = cfg.tool === 'hl' ? 'hl' : 'pen'; cfg.color[k] = b.dataset.c; if (cfg.tool !== 'hl') setTool('pen'); saveCfg(); paintBar(); paintPop(); }
    const a = b.dataset.act;
    if (a === 'done') setOn(false);
    if (a === 'undo') undo();
    if (a === 'redo') redo();
    if (a === 'finger') { finger = !finger; document.body.classList.toggle('ann-finger', finger); paintBar(); toast(finger ? '手指現在也會寫字；要捲動再按一次 ☝' : '手指恢復成捲動'); }
    if (a === 'clear') {
      const ids = Object.keys(store.all());
      if (!ids.length) return toast('這一頁還沒有筆記');
      if (window.confirm('清除這一頁所有筆跡、便條和新增的空間？（' + ids.length + ' 筆，可以按 ↶ 復原）')) { begin(); ids.forEach(del); commit(); }
    }
  });
  /* 兩指點一下：切成橡皮擦，擦完一次自動切回原本的筆（直接按「擦」才會一直是橡皮擦） */
  function toggleEraser() {
    if (cfg.tool === 'eraser') { setTool(prevTool || 'pen'); toast(prevTool === 'hl' ? '🖍 螢光筆' : '✒︎ 筆'); }
    else { prevTool = cfg.tool === 'note' ? 'pen' : cfg.tool; setTool('eraser', true); toast('⌫ 橡皮擦：擦一次就自動切回筆'); }
  }

  /* ---------- 輸入 ---------- */
  let cur = null, erasing = null, suppress = 0;
  const skip = t => !t.closest || t.closest('.ann-bar, .ann-pop, .ann-fab, .ann-toast, .ann-note-bar, .ann-note-mini, .ann-space-head, .ann-add, .ann-padbar, .pad, .topbar, .term-pop, input, select, textarea');
  function lpos(e) { const L = layer.getBoundingClientRect(); return [e.clientX - L.left, e.clientY - L.top]; }
  document.addEventListener('pointerdown', e => {
    if (!(on || inFree(e.target)) || skip(e.target) || !main.contains(e.target)) return;
    if (e.pointerType === 'pen') penSeen = true;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (cfg.tool === 'note' && on) { e.preventDefault(); e.stopPropagation(); suppress = Date.now(); addNote(e); return; }
    if (e.pointerType === 'touch' && !finger) return;
    e.preventDefault(); e.stopPropagation(); suppress = Date.now();
    if (cfg.tool === 'eraser' || (e.buttons & 32)) { begin(); erasing = e.pointerId; eraseAt(lpos(e)); return; }
    const el = anchorAt(e.target), r = el.getBoundingClientRect();
    if (!r.width) return;
    const k = kindOf();
    cur = { el, a: keyOf(el), pid: e.pointerType + e.pointerId, touch: e.pointerType === 'touch', n: { t: k === 'hl' ? 'h' : cfg.type, c: cfg.color[k], w: cfg.w[k], z: Z }, raw: [], q: [], sm: null, pr: !!(cfg.type !== 'b' && k === 'pen') };
    svg.appendChild(live); addPt(e); holdAt(e);
  }, { capture: true, passive: false });
  const pres = e => (e.pointerType === 'mouse' || !e.pressure ? 0.5 : Math.max(0.05, Math.min(1, e.pressure)));
  /* 筆畫穩定：讓筆尖位置「慢慢追上」真的筆尖（指數平滑），stab 越大越平滑 */
  /* 0～100%：a 從 1 降到 0.08；100～200%（加強版）：再降到 0.03，放開後再修順一次 */
  const alpha = () => {
    const st = Math.max(0, Math.min(200, cfg.stab));
    if (kindOf() === 'hl') return 1 - 0.92 * Math.min(1, st / 100) * 0.6;
    return st <= 100 ? 1 - 0.92 * st / 100 : 0.08 * Math.pow(0.375, (st - 100) / 100);
  };
  function addPt(e, final) {
    const a = alpha();
    const q = [e.clientX, e.clientY, e.type === 'pointerup' && cur.sm ? cur.sm[2] : pres(e)];
    if (!final && e.type !== 'pointerup') { const lq = cur.q[cur.q.length - 1]; if (!lq || Math.hypot(lq[0] - q[0], lq[1] - q[1]) >= 1) cur.q.push([q[0], q[1]]); }
    if (!cur.sm) cur.sm = q.slice();
    else { cur.sm[0] += (q[0] - cur.sm[0]) * a; cur.sm[1] += (q[1] - cur.sm[1]) * a; cur.sm[2] += (q[2] - cur.sm[2]) * Math.max(a, 0.35); }
    if (final) { cur.sm[0] = q[0]; cur.sm[1] = q[1]; }
    const s = cur.sm, last = cur.raw[cur.raw.length - 1];
    if (last && Math.hypot(last[0] - s[0], last[1] - s[1]) < 0.6 && !final) return;
    cur.raw.push([s[0], s[1], s[2]]);
    const L = layer.getBoundingClientRect();
    setLive(cur.n, cur.raw.map(p => [p[0] - L.left, p[1] - L.top, p[2]]));
  }
  document.addEventListener('pointermove', e => {
    if (cur && e.pointerType + e.pointerId === cur.pid) {
      e.preventDefault();
      if (cur.shape) { adjust(e); return; }
      const ce = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (ce.length ? ce : [e]).forEach(ev => addPt(ev)); holdAt(e);
    } else if (erasing === e.pointerId) { e.preventDefault(); eraseAt(lpos(e)); }
  }, { capture: true, passive: false });
  function end(e) {
    if (erasing != null && e.pointerId === erasing) {
      erasing = null; commit();
      if (tempErase) { setTool(prevTool || 'pen'); toast(prevTool === 'hl' ? '擦好了，切回 🖍 螢光筆' : '擦好了，切回 ✒︎ 筆'); }
      return;
    }
    if (!cur || e.pointerType + e.pointerId !== cur.pid) return;
    clearTimeout(holdT);
    if (cur.shape) { endShape(); return; }
    if (cfg.stab > 0 && e.type === 'pointerup') { for (let i = 0, n = cfg.stab > 100 ? 6 : 3; i < n; i++) addPt(e); addPt(e, true); }
    /* 塗抹＝擦掉（像 GoodNotes）：用筆在同一塊來回塗 → 擦掉塗到的筆畫，這一筆本身不留 */
    if (cfg.scrub !== false && cur.n.t !== 'h' && e.type === 'pointerup' && isScribble(cur.q)) {
      const L = layer.getBoundingClientRect(), ids = new Set();
      cur.q.forEach(p => hitAt([p[0] - L.left, p[1] - L.top]).forEach(id => ids.add(id)));
      if (ids.size) {
        cur = null; live.remove();
        begin(); ids.forEach(id => { if (store.get(id)) del(id); }); commit();
        toast('塗抹擦掉了 ' + ids.size + ' 筆（按 ↶ 可以復原）');
        return;
      }
    }
    if (cfg.stab > 100 && cur.raw.length > 4) cur.raw = soften(cur.raw, Math.round((cfg.stab - 100) / 34) + 1);
    const s = strokeOf(cur.raw);
    cur = null; live.remove();
    if (s.p.length) { begin(); put('s:' + uid(), s); commit(); }
  }
  function strokeOf(raw) {
    const r = cur.el.getBoundingClientRect(), sc = Z / r.width, s = { a: cur.a, y: cur.n.t, c: cur.n.c, w: cur.n.w, z: Z, p: [] };
    if (cur.pr) s.r = [];
    raw.forEach(p => { s.p.push(Math.round((p[0] - r.left) * sc), Math.round((p[1] - r.top) * sc)); if (s.r) s.r.push(Math.round(p[2] * 99)); });
    return s;
  }

  /* ---------- 停住＝變工整（像 GoodNotes 的 Draw and Hold） ----------
     筆尖停在 3 px 內超過 cfg.hold 秒 → recognize() 認形狀；認不出來就維持手寫。
     變工整後還沒放開：拖動可調大小、角度（直線＝拖終點）。放開時先存手寫版、再換成工整版，所以按一次 ↶ 會回到手寫的樣子。 */
  let holdT = 0;
  function holdAt(e) {
    if (cfg.snap === false || !cur) return;
    const h = cur.hp;
    if (h && Math.hypot(e.clientX - h[0], e.clientY - h[1]) <= 3) return;   /* 手抖不算移動 */
    cur.hp = [e.clientX, e.clientY]; clearTimeout(holdT);
    const me = cur; holdT = setTimeout(() => { if (cur === me) snap(); }, cfg.hold * 1000);
  }
  function snap() {
    if (cur.shape || (cur.n.t !== 'h' && isScribble(cur.q))) return;
    const sh = recognize(cur.q); if (!sh) return;
    const pr = cur.raw.map(p => p[2]).sort((a, b) => a - b);
    cur.shape = sh; cur.mid = pr[pr.length >> 1]; cur.grab = cur.hp; drawShape(sh.v);
    if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} }
  }
  function drawShape(v) {
    cur.out = shapePts(cur.shape, v).map(p => [p[0], p[1], cur.mid]);
    const L = layer.getBoundingClientRect();
    setLive(cur.n, cur.out.map(p => [p[0] - L.left, p[1] - L.top, p[2]]));
  }
  function adjust(e) {
    const g = cur.grab, sh = cur.shape, dx = e.clientX - g[0], dy = e.clientY - g[1];
    if (!cur.moved && Math.hypot(dx, dy) < 6) return;   /* 放開筆那一下的小抖動不算 */
    cur.moved = true;
    if (sh.k === 'line') { const a = sh.v[0], b = sh.v[1]; drawShape(axis([a, [b[0] + dx, b[1] + dy]], 4)); return; }
    const c = sh.c, gx = g[0] - c[0], gy = g[1] - c[1], R = Math.hypot(gx, gy); if (R < 4) return;
    const px = gx + dx, py = gy + dy, k = Math.max(0.1, Math.hypot(px, py) / R);
    let th = Math.atan2(gx * py - gy * px, gx * px + gy * py); if (Math.abs(th) < 0.1) th = 0;
    const co = Math.cos(th) * k, si = Math.sin(th) * k;
    drawShape(sh.v.map(p => { const x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * co - y * si, c[1] + x * si + y * co]; }));
  }
  function endShape() {
    const id = 's:' + uid(), raw = strokeOf(cur.raw), nice = strokeOf(cur.out); cur = null; live.remove();
    begin(); put(id, raw); commit(); begin(); put(id, nice); commit();
  }
  /* 頂點 → 一串密一點的點；頂點放兩次，畫出來才是尖角（center() 會把單一點磨圓） */
  function shapePts(sh, v) {
    if (sh.k === 'ellipse') {   /* v = [中心, 長軸端點, 短軸端點] */
      const o = [], a = [v[1][0] - v[0][0], v[1][1] - v[0][1]], b = [v[2][0] - v[0][0], v[2][1] - v[0][1]], n = Math.max(40, Math.min(140, Math.round(Math.hypot(a[0], a[1]) * 1.2)));
      for (let i = 0; i <= n + 5; i++) { const t = i / n * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); o.push([v[0][0] + a[0] * c + b[0] * s, v[0][1] + a[1] * c + b[1] * s]); }
      return o;
    }
    if (sh.k === 'curve') { const o = []; for (let i = 0; i <= 48; i++) o.push(bez(v, i / 48)); return o; }
    const w = sh.closed ? v.concat([v[0]]) : v, o = [w[0]];
    for (let i = 1; i < w.length; i++) {
      const a = w[i - 1], b = w[i], n = Math.max(1, Math.min(60, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 8)));
      if (i > 1) o.push(a);
      for (let j = 1; j <= n; j++) o.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]);
    }
    if (sh.closed) o.push(...o.slice(0, 6));   /* 接縫多疊幾點，鋼筆、畫筆才不會有缺口 */
    return o;
  }
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const bez = (v, t) => { const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [0, 1].map(k => a * v[0][k] + b * v[1][k] + c * v[2][k] + d * v[3][k]); };
  const segD = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = x * x + y * y, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / l)) : 0; return Math.hypot(p[0] - a[0] - t * x, p[1] - a[1] - t * y); };
  const turn = (a, b, c) => Math.abs(Math.atan2((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]))) * 180 / Math.PI;
  function resample(q, n) {
    const L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + dist(q[i], q[i - 1]));
    const T = L[L.length - 1], o = []; let j = 1;
    for (let i = 0; i < n; i++) { const d = T * i / (n - 1); while (j < q.length - 1 && L[j] < d) j++; const s = L[j] - L[j - 1] || 1, f = Math.max(0, Math.min(1, (d - L[j - 1]) / s)); o.push([q[j - 1][0] + (q[j][0] - q[j - 1][0]) * f, q[j - 1][1] + (q[j][1] - q[j - 1][1]) * f]); }
    return o;
  }
  function rdp(p, i, j, eps, out) {
    let m = 0, k = -1; for (let t = i + 1; t < j; t++) { const d = segD(p[t], p[i], p[j]); if (d > m) { m = d; k = t; } }
    if (m > eps) { rdp(p, i, k, eps, out); out.push(k); rdp(p, k, j, eps, out); }
  }
  /* 這一段是直的還是彎的：前半和後半的方向差幾度（頭尾 12% 不看，那裡是轉角） */
  function bend(p, i, j) {
    const c = Math.max(1, Math.round((j - i) * 0.12)), a = i + c, b = j - c; if (b - a < 10) return 0;
    const m = (a + b) >> 1; return turn(p[a], p[m], [p[m][0] + p[b][0] - p[m][0], p[m][1] + p[b][1] - p[m][1]]);
  }
  /* 差不多水平／垂直的邊 → 拉成剛好水平／垂直 */
  function axis(v, deg, closed) {
    const o = v.map(p => p.slice()), n = o.length, e = closed ? n : n - 1;
    [1, 0].forEach(k => {   /* k=1：水平邊，y 對齊；k=0：垂直邊，x 對齊 */
      const g = o.map((_, i) => i), root = i => (g[i] === i ? i : root(g[i]));
      for (let i = 0; i < e; i++) { const a = v[i], b = v[(i + 1) % n]; if (Math.atan2(Math.abs(b[k] - a[k]), Math.abs(b[1 - k] - a[1 - k])) * 180 / Math.PI < deg) g[root((i + 1) % n)] = root(i); }
      o.forEach((_, i) => { const m = v.filter((_, j) => root(j) === root(i)); if (m.length > 1) o[i][k] = (n === 2 ? v[0][k] : m.reduce((s, p) => s + p[k], 0) / m.length); });
    });
    return o;
  }
  const mean = v => [0, 1].map(k => v.reduce((s, p) => s + p[k], 0) / v.length);
  /* 平滑曲線：用一條三次貝茲曲線去貼，回傳最大誤差與平均誤差 */
  function fitCurve(p) {
    const A = p[0], B = p[96];
    let us = p.map((_, i) => i / 96), v = null, max = 1e9, rms = 0;
    for (let it = 0; it < 8; it++) {
      let a = 0, b = 0, c = 0; const r1 = [0, 0], r2 = [0, 0];
      p.forEach((q, i) => { const t = us[i], u = 1 - t, B1 = 3 * u * u * t, B2 = 3 * u * t * t; a += B1 * B1; b += B1 * B2; c += B2 * B2; [0, 1].forEach(k => { const z = q[k] - u * u * u * A[k] - t * t * t * B[k]; r1[k] += B1 * z; r2[k] += B2 * z; }); });
      const det = a * c - b * b; if (Math.abs(det) < 1e-9) return null;
      v = [A, [0, 1].map(k => (c * r1[k] - b * r2[k]) / det), [0, 1].map(k => (a * r2[k] - b * r1[k]) / det), B];
      const g = []; for (let i = 0; i <= 200; i++) g.push(bez(v, i / 200));
      let lo = 0; max = 0; rms = 0; us = p.map((q, i) => { let bd = 1e9, bi = lo; for (let j = lo; j <= Math.min(200, lo + 30); j++) { const d = dist(q, g[j]); if (d < bd) { bd = d; bi = j; } } max = Math.max(max, bd); rms += bd * bd; lo = bi; return i === 0 ? 0 : i === 96 ? 1 : bi / 200; });
    }
    return { v, max, rms: Math.sqrt(rms / 97) };
  }
  function recognize(q0) {
    if (q0.length < 3) return null;
    let p = resample(q0, 97), D = 0; const xs = p.map(a => a[0]), ys = p.map(a => a[1]);
    D = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    if (D < 24) return null;   /* 太小＝在寫字，不動它 */
    let len = 0; for (let i = 1; i < p.length; i++) len += dist(p[i], p[i - 1]);
    const A = p[0], B = p[96];
    /* 直線 */
    if (len < 1.25 * D && Math.max(...p.map(a => segD(a, A, B))) < Math.max(2.5, 0.055 * D)) return { k: 'line', v: axis([A, B], 4) };
    /* 封閉：圓、橢圓、多邊形。頭尾多畫一點、差一點沒接上都算 */
    let bi = -1, bs = 1e9; for (let s = 0; s < 14; s++) for (let t = 76; t < 97; t++) { const d = dist(p[s], p[t]) + (s + 96 - t) * 0.0015 * D; if (d < bs) { bs = d; bi = [s, t]; } }
    if (bs < 0.2 * D && len > 2 * D) {
      const c = resample(p.slice(bi[0], bi[1] + 1).concat([p[bi[0]]]), 97).slice(0, 96), n = 96;
      let S = 0, X = 0, Y = 0, xx = 0, yy = 0, xy = 0; const o = mean(c);
      for (let i = 0; i < n; i++) { const a = [c[i][0] - o[0], c[i][1] - o[1]], e = c[(i + 1) % n], b = [e[0] - o[0], e[1] - o[1]], w = a[0] * b[1] - a[1] * b[0]; S += w / 2; X += (a[0] + b[0]) * w / 6; Y += (a[1] + b[1]) * w / 6; xx += (a[0] * a[0] + a[0] * b[0] + b[0] * b[0]) * w / 12; yy += (a[1] * a[1] + a[1] * b[1] + b[1] * b[1]) * w / 12; xy += (a[0] * b[1] + 2 * a[0] * a[1] + 2 * b[0] * b[1] + b[0] * a[1]) * w / 24; }
      if (Math.abs(S) > 0.08 * D * D) {
        X /= S; Y /= S; xx = xx / S - X * X; yy = yy / S - Y * Y; xy = xy / S - X * Y;
        const C = [o[0] + X, o[1] + Y], h = Math.hypot((xx - yy) / 2, xy); let ra = 2 * Math.sqrt((xx + yy) / 2 + h), rb = 2 * Math.sqrt(Math.max(1, (xx + yy) / 2 - h)), th = Math.atan2(2 * xy, xx - yy) / 2;
        const co = Math.cos(th), si = Math.sin(th);
        const eE = Math.sqrt(c.reduce((s, a) => { const x = a[0] - C[0], y = a[1] - C[1], u = Math.hypot((x * co + y * si) / ra, (-x * si + y * co) / rb) - 1; return s + u * u; }, 0) / n) * Math.sqrt(ra * rb) / D;
        /* 多邊形：從離中心最遠的點（一定是角）開始切 */
        let f = 0; c.forEach((a, i) => { if (dist(a, C) > dist(c[f], C)) f = i; });
        const w = c.slice(f).concat(c.slice(0, f + 1)); let best = null;
        [0.045, 0.06, 0.08].forEach(k => {
          const id = [0]; rdp(w, 0, 96, k * D, id); id.push(96);
          /* 幾乎沒轉彎的頂點拿掉 */
          for (let i = 1; i < id.length - 1;) { if (turn(w[id[i - 1]], w[id[i]], w[id[i + 1]]) < 24) id.splice(i, 1); else i++; }
          const m = id.length - 1; if (m < 3 || m > 6) return;
          for (let i = 0; i < m; i++) if (bend(w, id[i], id[i + 1]) > 17) return;
          let e = 0; for (let i = 0; i < m; i++) for (let j = id[i]; j < id[i + 1]; j++) { const d = segD(w[j], w[id[i]], w[id[i + 1]]); e += d * d; }
          e = Math.sqrt(e / 96) / D + 0.0015 * m; if (!best || e < best.e) best = { e, v: id.slice(0, m).map(i => w[i]) };
        });
        if (best && best.e < 0.055 && best.e < eE * (best.v.length > 4 ? 1.5 : 1.15)) return poly(best.v);
        if (eE < 0.065) {
          if (rb / ra > 0.86) { ra = rb = Math.sqrt(ra * rb); th = 0; }
          else { const q = Math.PI / 2, z = Math.round(th / q) * q; if (Math.abs(th - z) < 0.16) th = z; }
          const a = Math.cos(th), b = Math.sin(th); return { k: 'ellipse', c: C, v: [C, [C[0] + ra * a, C[1] + ra * b], [C[0] - rb * b, C[1] + rb * a]] };
        }
      }
    }
    /* 連續直線（直角、折線、箭頭） */
    let pl = null, ep = 0;
    [0.035, 0.05, 0.065].some(k => {
      const id = [0]; rdp(p, 0, 96, Math.max(2.5, k * D), id); id.push(96);
      for (let i = 1; i < id.length - 1;) { if (turn(p[id[i - 1]], p[id[i]], p[id[i + 1]]) < 20) id.splice(i, 1); else i++; }
      const m = id.length - 1; if (m < 2 || m > 8) return false;
      for (let i = 0; i < m; i++) if (bend(p, id[i], id[i + 1]) > 28) return false;
      pl = id.map(i => p[i]); ep = 0; for (let i = 0; i < m; i++) for (let j = id[i]; j < id[i + 1]; j++) { const d = segD(p[j], p[id[i]], p[id[i + 1]]); ep += d * d; }
      ep = Math.sqrt(ep / 96); return true;
    });
    const cv = fitCurve(p);
    if (pl && !(cv && cv.rms < ep * [0, 0, 0.5, 1, 1.6][Math.min(4, pl.length - 1)] && cv.max < Math.max(3, 0.05 * D))) {
      const m = pl.length - 1, L0 = dist(pl[0], pl[1]), rest = pl.slice(1).reduce((s, a, i, r) => Math.max(s, dist(a, pl[1])), 0);
      if (m >= 3 && m <= 4 && rest < 0.5 * L0 && turn(pl[0], pl[1], pl[2]) > 110 && dist(pl[m], pl[1]) > 0.3 * rest) {   /* 箭頭：一直線＋頭上兩撇 */
        const s = axis([pl[0], pl[1]], 4), a = Math.atan2(s[1][1] - s[0][1], s[1][0] - s[0][0]), h = Math.max(7, Math.min(0.4 * L0, rest)), t = s[1], g = d => [t[0] - h * Math.cos(a + d), t[1] - h * Math.sin(a + d)];
        return { k: 'arrow', c: s[0], v: [s[0], t, g(0.5), t, g(-0.5)] };
      }
      const v = axis(pl, 9);
      if (m === 2) { const t = turn(v[0], v[1], v[2]), d1 = [v[1][0] - v[0][0], v[1][1] - v[0][1]]; if (Math.abs(t - 90) < 10 && Math.abs(t - 90) > 0.01) { const l = dist(v[1], v[2]), n = Math.hypot(d1[0], d1[1]), sg = Math.sign(d1[0] * (v[2][1] - v[1][1]) - d1[1] * (v[2][0] - v[1][0])); v[2] = [v[1][0] - sg * d1[1] / n * l, v[1][1] + sg * d1[0] / n * l]; } }
      return { k: 'poly', c: v[0], v };
    }
    return cv && cv.max < Math.max(3, 0.05 * D) ? { k: 'curve', c: A, v: cv.v } : null;
  }
  function poly(v) {
    const n = v.length, out = w => ({ k: 'poly', closed: 1, c: mean(w), v: w });
    if (n === 4 && v.every((b, i) => Math.abs(turn(v[(i + 3) % 4], b, v[(i + 1) % 4]) - 90) < 17)) {   /* 長方形／正方形 */
      let sx = 0, sy = 0; const E = v.map((a, i) => { const b = v[(i + 1) % 4], x = b[0] - a[0], y = b[1] - a[1], t = Math.atan2(y, x) * 4, l = Math.hypot(x, y); sx += l * Math.cos(t); sy += l * Math.sin(t); return l; });
      let th = Math.atan2(sy, sx) / 4; if (Math.abs(th) < 0.17) th = 0;
      const c = mean(v), d0 = Math.atan2(v[1][1] - v[0][1], v[1][0] - v[0][0]); th += Math.round((d0 - th) / (Math.PI / 2)) * Math.PI / 2;
      let a = (E[0] + E[2]) / 4, b = (E[1] + E[3]) / 4; if (Math.min(a, b) / Math.max(a, b) > 0.9) a = b = (a + b) / 2;
      const s = (v[1][0] - v[0][0]) * (v[2][1] - v[1][1]) - (v[1][1] - v[0][1]) * (v[2][0] - v[1][0]) > 0 ? 1 : -1, C = Math.cos(th), S = Math.sin(th);
      return out([[-a, -b * s], [a, -b * s], [a, b * s], [-a, b * s]].map(q => [c[0] + q[0] * C - q[1] * S, c[1] + q[0] * S + q[1] * C]));
    }
    return out(axis(v, 8, true));
  }
  document.addEventListener('pointerup', end, true);
  document.addEventListener('pointercancel', end, true);
  /* 剛在按鈕上寫了一筆 → 擋掉放開時的 click，不要誤觸 */
  document.addEventListener('click', e => { if (suppress && Date.now() - suppress < 800 && !skip(e.target)) { e.preventDefault(); e.stopPropagation(); } suppress = 0; }, true);
  /* iPad：Pencil 碰到畫面時擋掉捲動與選字（手指照常）；兩指點一下 = 切換橡皮擦 */
  let two = null;
  document.addEventListener('touchstart', e => {
    if (!on && !inFree(e.target)) { two = null; return; }
    if (e.touches.length === 2 && !Array.prototype.some.call(e.touches, t => t.touchType === 'stylus')) {
      two = { t: Date.now(), x: (e.touches[0].clientX + e.touches[1].clientX) / 2, y: (e.touches[0].clientY + e.touches[1].clientY) / 2 };
      if (cur && cur.touch) { cur = null; live.remove(); }
    } else if (e.touches.length > 2) two = null;
    if (skip(e.target) || !main.contains(e.target) || (!on && !inFree(e.target))) return;
    if ((finger && e.touches.length === 1) || Array.prototype.some.call(e.touches, t => t.touchType === 'stylus')) e.preventDefault();
  }, { passive: false });
  document.addEventListener('touchmove', e => {
    if (!on && !inFree(e.target) && !two) return;
    if (two && e.touches.length === 2) { const x = (e.touches[0].clientX + e.touches[1].clientX) / 2, y = (e.touches[0].clientY + e.touches[1].clientY) / 2; if (Math.hypot(x - two.x, y - two.y) > 14) two = null; }
    if (skip(e.target) || !main.contains(e.target) || (!on && !inFree(e.target))) return;
    if ((finger && e.touches.length === 1) || Array.prototype.some.call(e.touches, t => t.touchType === 'stylus')) e.preventDefault();
  }, { passive: false });
  document.addEventListener('touchend', e => { if (two && e.touches.length === 0) { if (Date.now() - two.t < 350) toggleEraser(); two = null; } });

  function hitAt(q) {
    return drawn.filter(d => d.pts.some((p, i) => {
      if (Math.hypot(p[0] - q[0], p[1] - q[1]) < d.rad) return true;
      const o = d.pts[i - 1]; if (!o) return false;
      const dx = p[0] - o[0], dy = p[1] - o[1], L2 = dx * dx + dy * dy; if (!L2) return false;
      const t = Math.max(0, Math.min(1, ((q[0] - o[0]) * dx + (q[1] - o[1]) * dy) / L2));
      return Math.hypot(o[0] + t * dx - q[0], o[1] + t * dy - q[1]) < d.rad;
    })).map(d => d.id);
  }
  function eraseAt(q) { hitAt(q).forEach(id => { if (store.get(id)) del(id); }); }
  /* 判斷「來回塗」：掉頭 ≥ 5 次，而且走過的路 ≥ 範圍對角線的 4.8 倍（12/8 調低靈敏度：重描的 M、草寫 M、連寫 mm 都不會被當成塗抹；來回塗三趟以上才算） */
  function isScribble(q) {
    if (q.length < 12) return false;
    let len = 0, x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    q.forEach((p, i) => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); if (i) len += Math.hypot(p[0] - q[i - 1][0], p[1] - q[i - 1][1]); });
    const diag = Math.hypot(x1 - x0, y1 - y0);
    if (diag < 10 || len < 4.8 * diag) return false;
    /* 沿 x、y 各數一次「掉頭」：反方向走超過門檻才算，抖一下不算 */
    const turns = (k, range) => {
      const th = Math.max(5, range * 0.25); let dir = 0, ext = q[0][k], n = 0;
      q.forEach(p => {
        const v = p[k];
        if (!dir) { if (Math.abs(v - ext) > th) { dir = Math.sign(v - ext); ext = v; } }
        else if ((v - ext) * dir > 0) ext = v;
        else if ((ext - v) * dir > th) { n++; dir = -dir; ext = v; }
      });
      return n;
    };
    return Math.max(turns(0, x1 - x0), turns(1, y1 - y0)) >= 5;
  }
  /* 加強版穩定：放開後用移動平均再修順（頭尾不動） */
  function soften(raw, k) {
    return raw.map((p, i) => {
      if (i < 1 || i > raw.length - 2) return p;
      const j0 = Math.max(0, i - k), j1 = Math.min(raw.length - 1, i + k); let x = 0, y = 0, w = 0;
      for (let j = j0; j <= j1; j++) { const c = k + 1 - Math.abs(j - i); x += raw[j][0] * c; y += raw[j][1] * c; w += c; }
      return [x / w, y / w, p[2]];
    });
  }

  /* ---------- 便條（手寫） ---------- */
  const noteEls = {}; let dragId = null;
  const nbId = id => 'ann-nb-' + id.slice(2), spId = id => 'ann-sp-' + id.slice(3);
  function addNote(e) {
    const el = anchorAt(e.target), r = el.getBoundingClientRect(); if (!r.width) return;
    begin(); put('n:' + uid(), { a: keyOf(el), x: Math.round((e.clientX - r.left) * Z / r.width), y: Math.round((e.clientY - r.top) * Z / r.width), h: 0.7, min: 0, z: Z }); commit();
    setTool(prevTool === 'hl' ? 'pen' : prevTool || 'pen');
    toast('便條貼好了，直接用筆寫在上面');
  }
  function patchN(id, f) { const d = clean(store.get(id)); if (!d) return; f(d); begin(); put(id, d); commit(); }
  function makeNote(id) {
    const n = document.createElement('div'); n.className = 'ann-note'; n.dataset.id = id;
    n.innerHTML = '<div class="ann-note-bar"><span class="ann-grip" title="拖曳移動">⠿ 便條</span>' +
      '<button type="button" data-n="taller" title="加長">↧</button><button type="button" data-n="min" title="縮小">–</button>' +
      '<button type="button" data-n="del" title="刪除這張便條">✕</button></div>' +
      '<div class="ann-note-body" id="' + nbId(id) + '"></div>' +
      '<button type="button" class="ann-note-mini" title="打開便條">🗒</button>';
    n.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.n === 'del') {
        const has = Object.keys(store.all()).some(k => k.indexOf('s:') === 0 && store.get(k).a === nbId(id) + ':-1');
        if (!has || window.confirm('刪除這張便條和上面寫的字？（可以按 ↶ 復原）')) delArea(id, nbId(id));
      }
      if (b.dataset.n === 'min') patchN(id, d => { d.min = 1; });
      if (b.dataset.n === 'taller') patchN(id, d => { d.h = Math.min(2.5, (d.h || 0.7) + 0.35); });
      if (b.classList.contains('ann-note-mini')) patchN(id, d => { d.min = 0; });
    });
    /* 拖曳：放開時重新找「底下是哪一段」當錨點；寫在便條上的字跟著走 */
    const grip = n.querySelector('.ann-grip');
    grip.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation(); grip.setPointerCapture(e.pointerId); dragId = id;
      const L = layer.getBoundingClientRect(), r0 = n.getBoundingClientRect(), dx = e.clientX - r0.left, dy = e.clientY - r0.top;
      const mv = ev => { n.style.left = (ev.clientX - dx - L.left) + 'px'; n.style.top = (ev.clientY - dy - L.top) + 'px'; schedule(); };
      const up = ev => {
        grip.removeEventListener('pointermove', mv); grip.removeEventListener('pointerup', up); grip.removeEventListener('pointercancel', up);
        const x = ev.clientX - dx, y = ev.clientY - dy;
        n.style.visibility = 'hidden';
        const under = document.elementsFromPoint(Math.max(1, x), Math.max(1, y)).find(t => main.contains(t) && !layer.contains(t)) || main;
        n.style.visibility = ''; dragId = null;
        const el = anchorAt(under), r = el.getBoundingClientRect(); if (!r.width) return schedule();
        patchN(id, d => { d.a = keyOf(el); d.z = Z; d.x = Math.round((x - r.left) * Z / r.width); d.y = Math.round((y - r.top) * Z / r.width); });
      };
      grip.addEventListener('pointermove', mv); grip.addEventListener('pointerup', up); grip.addEventListener('pointercancel', up);
    });
    notesBox.appendChild(n); noteEls[id] = n;
    return n;
  }
  function renderNotes(L, all) {
    const W = layer.clientWidth, alive = {};
    Object.keys(all).forEach(id => {
      if (id.indexOf('n:') !== 0) return;
      const s = all[id], el = resolve(s.a); alive[id] = 1;
      const n = noteEls[id] || makeNote(id);
      if (!shown(el)) { n.hidden = true; return; }
      n.hidden = false;
      const w = Math.min(250, W - 4);
      n.classList.toggle('min', !!s.min);
      n.querySelector('.ann-note-body').style.height = Math.round(w * (s.h || 0.7)) + 'px';
      n.style.width = s.min ? '' : w + 'px';
      if (dragId === id) return;
      const r = el.getBoundingClientRect(), k = r.width / (s.z || 1000);
      n.style.left = Math.max(0, Math.min(W - (s.min ? 40 : w), r.left - L.left + s.x * k)) + 'px';
      n.style.top = Math.max(0, r.top - L.top + s.y * k) + 'px';
    });
    Object.keys(noteEls).forEach(id => { if (!alive[id]) { noteEls[id].remove(); delete noteEls[id]; } });
  }

  /* ---------- 題目／例題下面的「新增空間」 ---------- */
  const TARGET = '.hw-card[id], .xb-card[id], .quiz[id], .example[id]';
  const spaceEls = {};
  function boxFor(t) {
    let box = t.nextElementSibling;
    if (box && box.classList.contains('ann-spaces') && box.dataset.for === t.id) return box;
    box = document.createElement('div'); box.className = 'ann-spaces'; box.dataset.for = t.id;
    box.innerHTML = '<div class="ann-sp-list"></div><button type="button" class="ann-add">＋ 新增空間（在這題下面手寫）</button>';
    box.querySelector('.ann-add').addEventListener('click', () => { begin(); put('sp:' + uid(), { a: t.id, c: Date.now(), h: 0.4 }); commit(); });
    t.after(box);
    return box;
  }
  function renderSpaces(all) {
    const alive = {};
    main.querySelectorAll(TARGET).forEach(t => { if (!t.closest('.ann-spaces')) boxFor(t); });
    Object.keys(all).filter(id => id.indexOf('sp:') === 0).sort((a, b) => (all[a].c || 0) - (all[b].c || 0)).forEach(id => {
      const s = all[id], t = document.getElementById(s.a); if (!t) return;
      const listEl = boxFor(t).querySelector('.ann-sp-list'); alive[id] = 1;
      let el = spaceEls[id];
      if (!el) {
        el = document.createElement('div'); el.className = 'ann-space'; el.dataset.id = id;
        el.innerHTML = '<div class="ann-space-head"><span>📝 我的空間 · 筆記模式下用筆寫</span><span class="ann-sp-btns">' +
          '<button type="button" data-sp="taller">＋ 加高</button><button type="button" data-sp="shorter">－</button><button type="button" data-sp="del">✕ 刪除</button></span></div>' +
          '<div class="ann-space-body" id="' + spId(id) + '"></div>';
        el.querySelector('.ann-space-head').addEventListener('click', e => {
          const b = e.target.closest('[data-sp]'); if (!b) return;
          if (b.dataset.sp === 'taller') patchN(id, d => { d.h = Math.min(3, (d.h || 0.4) + 0.25); });
          if (b.dataset.sp === 'shorter') patchN(id, d => { d.h = Math.max(0.15, (d.h || 0.4) - 0.25); });
          if (b.dataset.sp === 'del') {
            const has = Object.keys(store.all()).some(k => k.indexOf('s:') === 0 && store.get(k).a === spId(id) + ':-1');
            if (!has || window.confirm('刪除這塊空間和裡面寫的東西？（可以按 ↶ 復原）')) delArea(id, spId(id));
          }
        });
        spaceEls[id] = el;
      }
      if (el.parentElement !== listEl) listEl.appendChild(el);
      const body = el.querySelector('.ann-space-body'), h = Math.round((body.clientWidth || listEl.clientWidth || 300) * (s.h || 0.4)) + 'px';
      if (body.style.height !== h) body.style.height = h;
    });
    Object.keys(spaceEls).forEach(id => { if (!alive[id]) { spaceEls[id].remove(); delete spaceEls[id]; } });
  }

  /* ---------- Practice 題的手寫板：跟講義同一支筆，不用進筆記模式就能寫 ---------- */
  const pads = {};
  const padId = pid => 'ann-pad-' + pid.replace(/[^A-Za-z0-9_-]/g, '_');
  function mountPad(host, pid) {
    host.className = 'ann-pad'; host.dataset.pid = pid;
    host.innerHTML = '<div class="ann-padbar">' +
        '<button type="button" data-pt="pen" title="筆（再點一次調整種類、粗細、顏色、穩定度）">✒︎ 筆 ▾</button>' +
        '<button type="button" data-pt="hl" title="螢光筆">🖍</button>' +
        '<button type="button" data-pt="eraser" title="橡皮擦（兩指點一下：擦一次就切回筆）">⌫ 擦</button>' +
        '<button type="button" data-pa="undo" title="復原">↶</button><button type="button" data-pa="redo" title="重做">↷</button>' +
        '<span class="ann-pad-sp"></span>' +
        '<button type="button" data-pa="finger" title="讓手指也能寫">☝ 手指寫</button>' +
        '<button type="button" data-pa="taller">＋ 加高</button><button type="button" data-pa="clear">清除</button>' +
      '</div><div class="ann-pad-body ann-free" id="' + padId(pid) + '"><span class="ann-pad-hint">在這裡寫算式（Apple Pencil／滑鼠）</span></div>';
    pads[pid] = host;
    host.querySelector('.ann-padbar').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const t = b.dataset.pt, a = b.dataset.pa;
      if (t) {
        if ((t === 'pen' || t === 'hl') && (cfg.tool === t || (t === 'pen' && cfg.tool === 'note'))) { if (pop.hidden || pop.dataset.kind !== t) openPop(t, b); else pop.hidden = true; }
        else pop.hidden = true;
        setTool(t);
      }
      if (a === 'undo') undo();
      if (a === 'redo') redo();
      if (a === 'finger') { finger = !finger; document.body.classList.toggle('ann-finger', finger); paintBar(); toast(finger ? '手指現在也會寫字；要捲動再按一次 ☝' : '手指恢復成捲動'); }
      if (a === 'taller') { const d = clean(store.get('ph:' + pid)) || { h: 0.62 }; d.h = Math.min(3, (d.h || 0.62) + 0.35); begin(); put('ph:' + pid, d); commit(); }
      if (a === 'clear') {
        const key = padId(pid) + ':-1', all = store.all(), ids = Object.keys(all).filter(k => k.indexOf('s:') === 0 && all[k].a === key);
        if (ids.length && window.confirm('清除這一題的手寫？（可以按 ↶ 復原）')) { begin(); ids.forEach(del); commit(); }
      }
    });
    /* 以前用舊手寫板（只存在這台裝置）寫的，第一次打開時搬過來 */
    try {
      const old = JSON.parse(localStorage.getItem('ee-pad:' + pid) || 'null');
      if (old && old.strokes) {
        begin();
        old.strokes.forEach(st => { if (!st.p || !st.p.length) return; const s2 = { a: padId(pid) + ':-1', y: 'f', c: '0', w: 1.8, z: Z, p: [], r: [] };
          st.p.forEach(q => { s2.p.push(Math.round(q[0] * Z), Math.round(q[1] * Z)); s2.r.push(Math.round((q[2] || 0.5) * 99)); }); put('s:' + uid(), s2); });
        if (old.h && old.h !== 0.62) put('ph:' + pid, { h: old.h });
        tx = null; localStorage.removeItem('ee-pad:' + pid);
      }
    } catch (e) {}
    paintBar(); schedule();
    return { reload: schedule };
  }
  function renderPads(all) {
    const used = {};
    Object.keys(all).forEach(k => { if (k.indexOf('s:') === 0) used[all[k].a] = 1; });
    Object.keys(pads).forEach(pid => {
      const body = pads[pid].querySelector('.ann-pad-body'); if (!body) return;
      const h = Math.round((body.clientWidth || 300) * ((all['ph:' + pid] || {}).h || 0.62)) + 'px';
      if (body.style.height !== h) body.style.height = h;
      body.classList.toggle('has', !!used[padId(pid) + ':-1']);
    });
  }

  /* ---------- 什麼時候要重畫 ---------- */
  store.on(() => { if (!cur) schedule(); });
  new ResizeObserver(later).observe(main);
  new MutationObserver(ms => { if (ms.some(m => !layer.contains(m.target) && !(m.target.closest && m.target.closest('.ann-space, #story, .bench')))) later(); })
    .observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open', 'class'] });
  document.addEventListener('toggle', later, true);
  window.addEventListener('load', later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  render();
  window.__ANN = { store, render, setOn, keyOf, resolve, anchorAt, toggleEraser, cfg: () => cfg, pad: mountPad, recognize };
})();
