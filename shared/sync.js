/* ============================================================
   通用同步儲存：一份資料 = 很多「帶時間的項目」，存在這台裝置＋你的 claude.ai 帳號
   用法：const st = __SYNC.open('ann_electronics_ch1-part1');
         st.all() → {id: item}（不含已刪除）；st.get(id)；st.put(id, obj)；st.del(id)；st.on(fn)
   - 每一項都帶 t（時間）；刪除是 {t, x:1}（墓碑），合併時「t 比較新的」贏，所以刪掉的不會被別台裝置復活
   - 本機：localStorage 'ee-sync:<name>'；雲端：data/users/<id>/sync_<name>（太大會切成 __1、__2… 好幾份）
   - 墓碑放 45 天後清掉
   ============================================================ */
(function () {
  'use strict';
  const LIMIT = 200000, TOMB = 45 * 864e5;
  const stores = {}, statusFns = [];
  const cloud = { col: null, status: 'local', why: '', trace: [] };
  const errTxt = e => (e && (e.code || e.message)) ? String(e.code || e.message).slice(0, 60) : String(e).slice(0, 60);
  const fails = {};
  /* 呼叫雲端卡住不回應也不報錯（iPad 切 App 後最常見）→ 逾時當失敗，才看得到、也才會重試 */
  const withTO = (p, ms, label) => Promise.race([Promise.resolve(p), new Promise((_, rej) => setTimeout(() => rej({ code: '逾時:' + label }), ms))]);
  const tr = t => { if (cloud.trace[cloud.trace.length - 1] === t) return; cloud.trace.push(t); if (cloud.trace.length > 7) cloud.trace.shift(); statusFns.forEach(f => { try { f(cloud.status); } catch (e) {} }); };
  const enc = window.TextEncoder ? new TextEncoder() : null;
  const bytes = s => enc ? enc.encode(s).length : s.length * 3;
  const safe = s => s.replace(/[^A-Za-z0-9_-]/g, '_');
  function setStatus(s, why) { if (why !== undefined) cloud.why = why; if (cloud.status !== s) { cloud.status = s; statusFns.forEach(f => { try { f(s); } catch (e) {} }); } }

  /* 依大小切成好幾份 */
  function pack(items) {
    const out = [{}]; let size = 0;
    Object.keys(items).forEach(id => {
      const n = bytes(JSON.stringify(id) + JSON.stringify(items[id])) + 2;
      if (size + n > LIMIT && Object.keys(out[out.length - 1]).length) { out.push({}); size = 0; }
      out[out.length - 1][id] = items[id]; size += n;
    });
    return out;
  }

  function open(name) {
    if (stores[name]) return stores[name];
    const LS = 'ee-sync:' + name, fns = [];
    let items = {}, timer = 0, busy = false, again = false, parts = 1, sent = [];
    try { items = JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { items = {}; }
    const now = Date.now();
    Object.keys(items).forEach(id => { if (items[id].x && now - (items[id].t || 0) > TOMB) delete items[id]; });
    const docId = i => 'sync_' + safe(name) + (i ? '__' + i : '');
    /* 存本機稍微延後一下（連續擦很多筆時不要每筆都整份重寫）；離開頁面前一定寫進去 */
    let kT = 0;
    const flush = () => { clearTimeout(kT); kT = 0; try { localStorage.setItem(LS, JSON.stringify(items)); } catch (e) {} };
    const keep = () => { clearTimeout(kT); kT = setTimeout(flush, 250); };
    window.addEventListener('pagehide', () => { if (kT) flush(); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && kT) flush(); });
    const emit = remote => fns.forEach(f => { try { f(remote); } catch (e) {} });
    function save() { keep(); push(); }
    function push() { if (!cloud.col) return; clearTimeout(timer); timer = setTimeout(send, 1500); }
    async function send() {
      if (busy) { again = true; return; }
      busy = true;
      try {
        const chunks = pack(items), n = chunks.length;
        for (let i = 0; i < Math.max(n, parts); i++) {
          const body = JSON.stringify(chunks[i] || {}) + '|' + n;
          if (sent[i] === body) continue;   /* 沒變的那幾份不用重寫 */
          await withTO(cloud.col.doc(docId(i)).set({ kind: 'sync', name, part: i, parts: n, items: chunks[i] || {}, updated: Date.now() }), 12000, '寫入');
          sent[i] = body;
        }
        sent.length = n;
        parts = n; cloud.last = Date.now(); delete fails.sync; tr('寫入成功'); setStatus('on', '');
      } catch (e) { fails.sync = errTxt(e); tr('手寫／作答寫入失敗：' + errTxt(e)); setStatus('error', errTxt(e)); clearTimeout(timer); timer = setTimeout(send, 15000); }
      busy = false;
      if (again) { again = false; send(); }
    }
    async function pull() {
      try {
        const first = await withTO(cloud.col.doc(docId(0)).get(), 12000, '讀取'), remote = {};
        if (first.exists) {
          const d = first.data() || {}; parts = Math.max(1, d.parts || 1); Object.assign(remote, d.items || {});
          for (let i = 1; i < parts; i++) { const s = await withTO(cloud.col.doc(docId(i)).get(), 12000, '讀取'); if (s.exists) Object.assign(remote, (s.data() || {}).items || {}); }
        }
        let changed = false, needPush = !first.exists && Object.keys(items).length > 0;
        Object.keys(remote).forEach(id => { const a = items[id], b = remote[id]; if (b && (!a || (b.t || 0) > (a.t || 0))) { items[id] = b; changed = true; } });
        Object.keys(items).forEach(id => { const b = remote[id]; if (!b || (items[id].t || 0) > (b.t || 0)) needPush = true; });
        if (changed) { keep(); emit(true); }
        if (needPush) send();
      } catch (e) { tr('讀取失敗：' + errTxt(e)); setStatus('error', errTxt(e)); }
    }
    const api = {
      name,
      all() { const o = {}; Object.keys(items).forEach(id => { if (!items[id].x) o[id] = items[id]; }); return o; },
      get(id) { const r = items[id]; return r && !r.x ? r : null; },
      put(id, obj) { items[id] = Object.assign({}, obj, { t: Date.now() }); delete items[id].x; save(); emit(false); },
      del(id) { if (!items[id] || items[id].x) return; items[id] = { t: Date.now(), x: 1 }; save(); emit(false); },
      delMany(ids) { const t = Date.now(); ids.forEach(id => { if (items[id] && !items[id].x) items[id] = { t, x: 1 }; }); save(); emit(false); },
      on(fn) { fns.push(fn); },
      _pull: pull
    };
    stores[name] = api;
    if (cloud.col) pull();
    return api;
  }

  /* 授權：進頁面先一次問好（不要等到第一次存檔才在畫面中間跳出來被忽略）。兩支程式共用同一個結果 */
  function grant() {
    if (window.__EE_GRANT) return window.__EE_GRANT;
    return (window.__EE_GRANT = (async () => {
      try {
        const perm = window.claude && typeof window.claude.use === 'function' ? await withTO(window.claude.use('permissions'), 12000, '授權') : null;
        if (!perm) return 'ok';
        const st = await withTO(perm.state(), 8000, '授權狀態'), need = ['db', 'user'].filter(n => st[n] === 'prompt');
        tr('授權：db=' + st.db + ' user=' + st.user);
        if (need.length) await withTO(perm.request(need), 120000, '等你按允許');
        const st2 = await withTO(perm.state(), 8000, '授權狀態');
        if (need.length) tr('問過之後：db=' + st2.db + ' user=' + st2.user);
        return st2.db === 'denied' || st2.user === 'denied' ? 'denied' : 'ok';
      } catch (e) { tr('授權檢查出錯：' + errTxt(e)); return 'ok'; }
    })());
  }
  /* 連雲端：拿不到授權／沒登入／出錯都會再試（iPad 切回前景、網路回來時也會重新連），不再「一次沒成功就整頁只存本機」 */
  let connecting = false;
  async function connect() {
    try {
      if (!window.claude || typeof window.claude.use !== 'function') { cloud.why = 'no-claude'; tr('找不到 claude 連線（不是在 claude.ai 裡）'); return false; }
      if ((await grant()) === 'denied') { cloud.why = 'denied'; setStatus('error'); return true; }   /* 這次載入使用者按了不允許：不再重試 */
      const [db, user] = await Promise.all([withTO(window.claude.use('db'), 14000, '取資料庫'), withTO(window.claude.use('user'), 14000, '取使用者')]);
      if (!db) { cloud.why = 'no-db'; tr('取不到資料庫（use db = null）'); return false; }
      const id = user ? await withTO(user.id(), 8000, '取使用者id') : null;
      if (!id) { cloud.why = 'no-user'; tr(user ? '取不到使用者 id' : '取不到使用者（use user = null）'); return false; }
      tr('連上資料庫，使用者 ' + String(id).slice(0, 6) + '…');
      cloud.col = db.collection('data/users/' + id);
      setStatus('on', '');
      await Promise.all(Object.keys(stores).map(k => stores[k]._pull()));
      return true;
    } catch (e) { cloud.why = errTxt(e); tr('連線出錯：' + errTxt(e)); setStatus('error'); return false; }
  }
  function tryConnect(n) {
    if (cloud.col) return;
    if (n === 0) { if (connecting) return; connecting = true; }
    connect().then(ok => {
      if (ok || n >= 14) { connecting = false; return; }
      setTimeout(() => tryConnect(n + 1), Math.min(1500 * (n + 1), 15000));
    });
  }
  tryConnect(0);
  const again = () => { if (!cloud.col && !connecting) tryConnect(0); else if (cloud.col) Object.keys(stores).forEach(k => stores[k]._pull()); };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') again(); });
  window.addEventListener('online', again);
  window.addEventListener('pageshow', again);

  window.__SYNC = { ver: '12/8-c', to: withTO, open, grant, tr, trace: () => cloud.trace.slice(), fail: (k, why) => { fails[k] = why || 'error'; tr(k + ' 寫入失敗：' + (why || 'error')); }, ok: k => { if (fails[k]) { delete fails[k]; tr(k + ' 寫入恢復'); } }, failed: () => Object.keys(fails).map(k => fails[k])[0] || '', status: () => cloud.status, why: () => cloud.why, last: () => cloud.last || 0, reconnect: () => { connecting = false; cloud.col = null; tryConnect(0); }, onStatus: fn => statusFns.push(fn), safe };
})();


/* ============================================================
   連不上雲端時，在畫面下方跳一條警示（連上了就不顯示）。寫明原因與每一步的結果，方便回報。
   ============================================================ */
(function () {
  'use strict';
  if (window.__EE_WARN || !document.body || !window.__SYNC) return;
  window.__EE_WARN = 1;
  const S = window.__SYNC, WHY = { denied: '你按了「不允許」', 'no-user': '沒有登入 claude.ai', 'no-db': '沒拿到雲端授權', 'no-claude': '這個畫面不是在 claude.ai 裡打開' };
  let framed = false; try { framed = window.top !== window.self; } catch (e) { framed = true; }
  const css = document.createElement('style');
  css.textContent = '.ee-warn{position:fixed;left:max(10px,env(safe-area-inset-left));bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:68;max-width:min(520px,calc(100vw - 120px));padding:8px 30px 8px 12px;border-radius:12px;background:#fff4f1;color:#7a1f10;border:1px solid #e8b4a8;font:12.5px/1.5 var(--font-sans,system-ui,sans-serif);box-shadow:0 2px 10px rgba(0,0,0,.12)}' +
    '.ee-warn b{font-weight:700}.ee-warn small{display:block;margin-top:3px;font:11px/1.45 var(--font-mono,monospace);color:#9a4a3a;opacity:.9;word-break:break-all}' +
    '.ee-warn button{position:absolute;top:2px;right:6px;border:0;background:none;color:inherit;font-size:18px;line-height:1;cursor:pointer}' +
    ':root[data-theme="dark"] .ee-warn{background:#3a1d17;color:#ffd9d0;border-color:#7a3a2c}:root[data-theme="dark"] .ee-warn small{color:#e9a898}' +
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .ee-warn{background:#3a1d17;color:#ffd9d0;border-color:#7a3a2c}:root:not([data-theme="light"]) .ee-warn small{color:#e9a898}}@media print{.ee-warn{display:none}}';
  document.head.appendChild(css);
  const box = document.createElement('div'); box.className = 'ee-warn dv-ui'; box.hidden = true;
  box.innerHTML = '<b></b><small></small><button type="button" aria-label="關閉">×</button>';
  document.body.appendChild(box);
  const head = box.querySelector('b'), det = box.querySelector('small');
  let closed = false, t0 = Date.now();
  box.querySelector('button').addEventListener('click', () => { closed = true; box.hidden = true; });
  function update() {
    const st = S.status(), why = S.why() || S.failed(), bad = st !== 'on' || !!(S.failed() || Object.keys({}).length);
    const quiet = Date.now() - t0 < 9000 || !bad || (why === 'no-claude' && !framed);   /* 剛開頁面還在連線；或不是在 claude.ai 裡的一般瀏覽（電腦直接開）就不吵 */
    if (quiet || closed) { box.hidden = true; if (!bad) closed = false; return; }
    head.textContent = '⚠ 紀錄沒存到雲端，關掉視窗會不見' + (why ? '：' + (WHY[why] || why) : '');
    det.textContent = S.trace().join(' → ') || '（還沒有連線紀錄）';
    box.hidden = false;
  }
  S.onStatus(update); setInterval(update, 2000); setTimeout(update, 9200);
})();
