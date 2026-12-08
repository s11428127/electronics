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
  const cloud = { col: null, status: 'local', why: '' };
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
          await cloud.col.doc(docId(i)).set({ kind: 'sync', name, part: i, parts: n, items: chunks[i] || {}, updated: Date.now() });
          sent[i] = body;
        }
        sent.length = n;
        parts = n; cloud.last = Date.now(); setStatus('on', '');
      } catch (e) { setStatus('error', (e && (e.code || e.message)) || 'write'); clearTimeout(timer); timer = setTimeout(send, 15000); }
      busy = false;
      if (again) { again = false; send(); }
    }
    async function pull() {
      try {
        const first = await cloud.col.doc(docId(0)).get(), remote = {};
        if (first.exists) {
          const d = first.data() || {}; parts = Math.max(1, d.parts || 1); Object.assign(remote, d.items || {});
          for (let i = 1; i < parts; i++) { const s = await cloud.col.doc(docId(i)).get(); if (s.exists) Object.assign(remote, (s.data() || {}).items || {}); }
        }
        let changed = false, needPush = !first.exists && Object.keys(items).length > 0;
        Object.keys(remote).forEach(id => { const a = items[id], b = remote[id]; if (b && (!a || (b.t || 0) > (a.t || 0))) { items[id] = b; changed = true; } });
        Object.keys(items).forEach(id => { const b = remote[id]; if (!b || (items[id].t || 0) > (b.t || 0)) needPush = true; });
        if (changed) { keep(); emit(true); }
        if (needPush) send();
      } catch (e) { setStatus('error', (e && (e.code || e.message)) || 'read'); }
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

  /* 連雲端：拿不到授權／沒登入／出錯都會再試（iPad 切回前景、網路回來時也會重新連），不再「一次沒成功就整頁只存本機」 */
  let connecting = false;
  async function connect() {
    try {
      if (!window.claude || typeof window.claude.use !== 'function') { cloud.why = 'no-claude'; return false; }
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (!db) { cloud.why = 'no-db'; return false; }
      const id = user ? await user.id() : null;
      if (!id) { cloud.why = 'no-user'; return false; }
      cloud.col = db.collection('data/users/' + id);
      setStatus('on', '');
      await Promise.all(Object.keys(stores).map(k => stores[k]._pull()));
      return true;
    } catch (e) { cloud.why = (e && (e.code || e.message)) || 'error'; setStatus('error'); return false; }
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

  window.__SYNC = { open, status: () => cloud.status, why: () => cloud.why, last: () => cloud.last || 0, reconnect: () => { connecting = false; cloud.col = null; tryConnect(0); }, onStatus: fn => statusFns.push(fn), safe };
})();

/* ============================================================
   備份／還原（12/8）：iPad 把「嵌在 claude.ai 裡的網頁」存的資料當暫存，關掉視窗就清掉
   → 左下角 💾：把所有紀錄（作答、手寫、學習紀錄、設定）存成一個 .json 備份檔放進「檔案」App，
     下次回來從備份檔還原（合併：每一筆比時間，新的贏；不會蓋掉你現在已經寫的）。
   備份範圍＝這個網站在這個瀏覽器裡 ee- 開頭的全部資料（所有科目共用一份）。
   ============================================================ */
(function () {
  'use strict';
  if (window.__EE_BACKUP || !document.body) return;
  const LASTK = 'ee-backup-last', pad2 = n => String(n).padStart(2, '0');
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } } };
  const keys = () => { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('ee-') === 0 && k !== LASTK) out.push(k); } } catch (e) {} return out; };
  const ua = navigator.userAgent || '';
  const ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  let framed = false; try { framed = window.top !== window.self; } catch (e) { framed = true; }
  const risky = ios && framed;
  const sig = () => keys().reduce((a, k) => a + k.length + (ls.get(k) || '').length, 0);
  const count = () => { let n = 0; keys().forEach(k => { try { const v = JSON.parse(ls.get(k) || 'null'); if (!v || typeof v !== 'object') return; if (k.indexOf('ee-sync:') === 0) n += Object.keys(v).filter(i => v[i] && !v[i].x).length; else if (k.indexOf('ee-trk:') === 0) n += Object.keys(v.recs || {}).filter(i => v.recs[i] && !v.recs[i].x).length; } catch (e) {} }); return n; };
  let base = sig();

  /* ---------- 介面 ---------- */
  const css = document.createElement('style');
  css.textContent = '.ee-bk{position:fixed;left:max(12px,env(safe-area-inset-left));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:69;font:13px/1.5 var(--font-sans,system-ui,sans-serif);color:var(--ink,#1b1f2e)}' +
    '.ee-bk-fab{display:flex;align-items:center;gap:6px;padding:9px 13px;border-radius:999px;border:1px solid var(--line,#d6dae5);background:var(--surface,#fff);color:inherit;font:inherit;font-weight:600;box-shadow:0 2px 10px rgba(0,0,0,.14);cursor:pointer;position:relative}' +
    '.ee-bk-fab.warn{border-color:var(--accent,#2a55e0)}.ee-bk-dot{position:absolute;top:-3px;right:-3px;width:11px;height:11px;border-radius:50%;background:#e0452a;border:2px solid var(--surface,#fff);display:none}.ee-bk-fab.dirty .ee-bk-dot{display:block}' +
    '.ee-bk-panel{display:none;position:absolute;left:0;bottom:calc(100% + 8px);width:min(330px,calc(100vw - 24px));padding:14px;border-radius:14px;border:1px solid var(--line,#d6dae5);background:var(--surface,#fff);box-shadow:0 8px 30px rgba(0,0,0,.22)}' +
    '.ee-bk.open .ee-bk-panel{display:block}.ee-bk-panel b{font-size:14px}.ee-bk-panel p{margin:6px 0;color:var(--ink-2,#444b63)}.ee-bk-panel .k{color:var(--accent,#2a55e0);font-weight:600}' +
    '.ee-bk-row{display:flex;gap:8px;margin-top:10px}.ee-bk-row button{flex:1;padding:10px 8px;border-radius:10px;border:1px solid var(--line,#d6dae5);background:var(--surface-2,#eaecf3);color:inherit;font:inherit;font-weight:600;cursor:pointer}' +
    '.ee-bk-row button.main{background:var(--accent,#2a55e0);color:#fff;border-color:transparent}.ee-bk-msg{min-height:20px;margin-top:8px;font-size:12.5px}.ee-bk-x{position:absolute;top:6px;right:8px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer}' +
    '.ee-bk-toast{position:absolute;left:0;bottom:calc(100% + 8px);width:min(300px,calc(100vw - 24px));padding:10px 12px;border-radius:12px;background:#1f2433;color:#fff;font-size:12.5px;box-shadow:0 6px 20px rgba(0,0,0,.3)}' +
    '@media print{.ee-bk{display:none}}';
  document.head.appendChild(css);
  const box = document.createElement('div');
  box.className = 'ee-bk dv-ui';
  box.innerHTML = '<button type="button" class="ee-bk-fab' + (risky ? ' warn' : '') + '" aria-label="備份與還原紀錄">💾 備份<span class="ee-bk-dot"></span></button>' +
    '<div class="ee-bk-panel" role="dialog" aria-label="備份與還原"><button type="button" class="ee-bk-x" aria-label="關閉">×</button>' +
    '<b>💾 備份你的紀錄</b>' +
    (risky ? '<p>iPad 會把嵌在 claude.ai 裡的網頁資料<span class="k">關掉視窗就清掉</span>。所以請按「存成備份檔」，存進『檔案』App；下次回來按「從備份檔還原」就全部回來。</p>' : '<p>作答、手寫、學習紀錄只存在這個瀏覽器裡。換裝置、清除網站資料前，先存成備份檔，之後可以還原。</p>') +
    '<p class="ee-bk-stat"></p><div class="ee-bk-row"><button type="button" class="main" data-a="save">存成備份檔</button><button type="button" data-a="load">從備份檔還原</button></div><div class="ee-bk-row"><button type="button" data-a="reconnect">重新連線雲端</button></div>' +
    '<div class="ee-bk-msg" aria-live="polite"></div><input type="file" accept=".json,application/json" hidden></div>';
  document.body.appendChild(box);
  const fab = box.querySelector('.ee-bk-fab'), msg = box.querySelector('.ee-bk-msg'), stat = box.querySelector('.ee-bk-stat'), file = box.querySelector('input[type=file]');
  const say = (t, bad) => { msg.textContent = t; msg.style.color = bad ? '#c4321c' : ''; };
  const fmt = t => { const d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
  function refresh() {
    const last = +ls.get(LASTK) || 0;
    const S = window.__SYNC, st = S ? S.status() : 'local', why = S ? S.why() : '';
    const WHY = { 'no-claude': '不是在 claude.ai 裡打開', 'no-db': '這次沒拿到雲端授權', 'no-user': '沒有登入 claude.ai' };
    const cl = st === 'on' ? '☁ 雲端已連上（' + (Math.max(S.last(), window.__TRK && window.__TRK.last ? window.__TRK.last() : 0) ? '最後存到雲端 ' + fmt(Math.max(S.last(), window.__TRK && window.__TRK.last ? window.__TRK.last() : 0)) : '還沒有新紀錄') + '）' : '⚠ 雲端沒連上' + (why ? '：' + (WHY[why] || why) : '') + '，紀錄只存在這個視窗';
    stat.textContent = '目前有 ' + count() + ' 筆紀錄；' + (last ? '上次備份 ' + fmt(last) : '還沒備份過') + '。' + cl;
    fab.classList.toggle('dirty', count() > 0 && sig() !== base);
  }
  fab.addEventListener('click', () => { box.classList.toggle('open'); say(''); refresh(); const t = box.querySelector('.ee-bk-toast'); if (t) t.remove(); });
  box.querySelector('.ee-bk-x').addEventListener('click', () => box.classList.remove('open'));
  setTimeout(() => { base = sig(); refresh(); }, 2500);   /* 頁面自己建立的空紀錄不算「還沒備份」 */
  setInterval(refresh, 3000); refresh();
  if (window.__SYNC) window.__SYNC.onStatus(refresh);

  /* ---------- 存成備份檔 ---------- */
  async function exportAll() {
    const data = {}; keys().forEach(k => { data[k] = ls.get(k); });
    if (!Object.keys(data).length) { say('目前沒有任何紀錄可以備份。', true); return; }
    const d = new Date(), name = 'ee-backup-' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + pad2(d.getHours()) + pad2(d.getMinutes()) + '.json';
    const text = JSON.stringify({ app: 'ee-backup', v: 1, saved: d.toISOString(), origin: location.host, keys: data });
    try {
      const dl = window.claude && typeof window.claude.use === 'function' ? await window.claude.use('downloads') : null;
      if (dl) await dl.save({ filename: name, data: text });
      else {
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name;
        document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
      }
      ls.set(LASTK, String(Date.now())); base = sig(); refresh();
      say('已送出備份檔（' + name + '）。記得選「存到檔案」。');
    } catch (e) {
      say(e && e.code === 'declined' ? '已取消，沒有存。' : '存檔失敗' + (e && e.code ? '（' + e.code + '）' : '') + '，請再按一次。', true);
    }
  }

  /* ---------- 從備份檔還原（合併，新的贏） ---------- */
  function mergeInto(k, incoming) {
    const cur = ls.get(k);
    if (cur == null) return ls.set(k, incoming) ? 'new' : 'fail';
    let a, b; try { a = JSON.parse(cur); b = JSON.parse(incoming); } catch (e) { return 'keep'; }
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return 'keep';
    let out = a, changed = false;
    if (k.indexOf('ee-sync:') === 0) {
      Object.keys(b).forEach(id => { const x = a[id], y = b[id]; if (y && (!x || (y.t || 0) > (x.t || 0))) { out[id] = y; changed = true; } });
    } else if (k.indexOf('ee-trk:') === 0) {
      out.recs = out.recs || {}; out.seed = out.seed || {}; out.tot = out.tot || {};
      Object.keys(b.recs || {}).forEach(id => { const x = out.recs[id], y = b.recs[id]; if (y && (!x || (y.t || 0) > (x.t || 0))) { out.recs[id] = y; changed = true; } });
      Object.keys(b.seed || {}).forEach(id => { if (!out.seed[id]) { out.seed[id] = b.seed[id]; changed = true; } });
      Object.keys(b.tot || {}).forEach(id => { if (!(id in out.tot)) { out.tot[id] = b.tot[id]; changed = true; } });
    } else return 'keep';     /* 設定類（筆、主題、進度…）：這台已經有就不動 */
    if (!changed) return 'same';
    return ls.set(k, JSON.stringify(out)) ? 'merged' : 'fail';
  }
  async function importFrom(f) {
    try {
      const j = JSON.parse(await f.text());
      if (!j || j.app !== 'ee-backup' || !j.keys) { say('這不是備份檔（要選 ee-backup-…json）。', true); return; }
      let n = { new: 0, merged: 0, same: 0, keep: 0, fail: 0 };
      Object.keys(j.keys).forEach(k => { if (k.indexOf('ee-') === 0 && k !== LASTK && typeof j.keys[k] === 'string') n[mergeInto(k, j.keys[k])]++; });
      if (n.fail) { say('有 ' + n.fail + ' 項寫不進這個瀏覽器（儲存空間被擋住），請改用 Safari 直接開網頁再試。', true); return; }
      say('還原完成：新增 ' + n.new + ' 項、合併 ' + n.merged + ' 項。重新載入中…');
      setTimeout(() => location.reload(), 900);
    } catch (e) { say('讀不了這個檔案，請確認選的是備份檔。', true); }
  }
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-a]'); if (!b) return;
    if (b.dataset.a === 'save') exportAll();
    else if (b.dataset.a === 'reconnect') { say('重新連線中…'); window.__SYNC.reconnect(); if (window.__TRK && window.__TRK.reconnect) window.__TRK.reconnect(); setTimeout(() => { refresh(); say(window.__SYNC.status() === 'on' ? '雲端已連上。' : '還是沒連上，請先備份成檔案。', window.__SYNC.status() !== 'on'); }, 2500); }
    else file.click();
  });
  file.addEventListener('change', () => { const f = file.files && file.files[0]; file.value = ''; if (f) importFrom(f); });

  /* ---------- 提醒（iPad 內嵌時，每次打開提醒一下） ---------- */
  if (risky) {
    const t = document.createElement('div'); t.className = 'ee-bk-toast';
    t.textContent = 'iPad 關掉視窗會清掉紀錄。按這個 💾 可以備份到「檔案」，回來再還原。';
    box.appendChild(t); setTimeout(() => t.remove(), 9000);
  }
  window.__EE_BACKUP = { export: exportAll, sig, count };
})();
