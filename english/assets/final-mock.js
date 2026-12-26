/* 英文期末模擬考：從 __ENG2 抽題，60 分倒數，照老師配分（24／26／30／10／影片 10＝推算） */
(function () {
  'use strict';
  const I = window.__ENG2.items, V = window.__ENV_F, Z = window.__ENGZH, box = document.getElementById('mk'), LS = 'ee-mock-eng2', MIN = 60;
  const by = {}; I.forEach(x => { by[x.id] = x; });
  const U = ['3A', '3B', '4A', '4B', '5A'];
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sec = s => I.filter(x => x.sec === s);
  const PART = [['Part 1 句子填空', 24, 'Sentence completion', '選一個最適合的答案。'], ['Part 2 段落填空', 26, 'Paragraph completion', '用字框裡的字完成段落，每個字最多用一次。'], ['Part 3 意思配對', 30, 'Match the definition', '15 個意思配 15 個字，每個字用一次。'], ['Part 4 相關閱讀', 10, 'Additional reading', '照課文內容選答案。'], ['Part 5 影片', 10, 'Video', '照兩支影片的內容選答案。']];

  function make() {
    /* P1：12 題，五篇平均，課文原句＋課本題混著抽 */
    let p1 = []; U.forEach(u => { p1 = p1.concat(sh(sec('c' + u)).slice(0, 1), sh(sec('s' + u)).slice(0, 1)); });
    const left = sh(U).slice(0, 2); left.forEach(u => { const r = sh(sec('c' + u)).find(x => p1.indexOf(x) < 0); p1.push(r); });
    /* P2：不同篇的段落，剛好湊 13 格 */
    const ps = sh(I.filter(x => /^p/.test(x.sec) && x.words)); let p2 = null;
    for (let a = 0; a < ps.length && !p2; a++) for (let b = a + 1; b < ps.length && !p2; b++) if (ps[a].sec !== ps[b].sec && ps[a].b.length + ps[b].b.length === 13) p2 = [ps[a], ps[b]];
    /* P3：每篇 3 個字 */
    let p3 = []; U.forEach(u => { p3 = p3.concat(sh(V[u].map(x => x[0])).slice(0, 3)); });
    const p4 = U.map(u => sh(sec('r' + u))[0]);
    const e = Math.random() < .5 ? [3, 2] : [2, 3], p5 = sh(sec('e3')).slice(0, e[0]).concat(sh(sec('e4')).slice(0, e[1]));
    const ids = a => sh(a).map(x => x.id), ord = {};
    [p1, p4, p5].forEach(L => L.forEach(x => { ord[x.id] = sh(x.b[0].o.map((_, k) => k)); }));
    return { v: 1, q: [ids(p1), p2.map(x => x.id), sh(p3), ids(p4), p5.map(x => x.id)], ord, a: {}, end: Date.now() + MIN * 6e4, done: 0 };
  }
  let st = null; try { st = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) {}
  const okSt = s => s && s.v === 1 && [0, 1, 3, 4].every(k => s.q[k].every(id => by[id])) && s.q[2].every(w => Z[w]);
  if (!okSt(st)) st = null;
  const save = () => { try { st ? localStorage.setItem(LS, JSON.stringify(st)) : localStorage.removeItem(LS); } catch (e) {} };
  const allV = {}; U.forEach(u => V[u].forEach(x => { allV[x[0]] = x[1]; }));
  /* 每一格：key、選項、正解 */
  const sel = (key, o, a, ord) => '<select data-k="' + key + '" data-a="' + a + '" aria-label="作答"><option value="">（選）</option>' + (ord || o.map((_, k) => k)).map(k => '<option value="' + k + '">' + o[k] + '</option>').join('') + '</select>';
  function cells() { return Array.prototype.slice.call(box.querySelectorAll('select[data-k]')); }

  /* 作答紀錄（跟著帳號同步） */
  const hist = window.__SYNC ? window.__SYNC.open('eng_final_mock') : null, hh = document.getElementById('mk-hist');
  function showHist() {
    if (!hh || !hist) return; const all = hist.all(), k = Object.keys(all).sort((a, b) => all[b].at - all[a].at);
    hh.innerHTML = k.length ? '<div class="glossary">' + k.slice(0, 10).map(i => { const h = all[i], d = new Date(h.at); return '<div class="gl-row"><b>' + h.sc + ' 分</b><span>' + (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2) + '・用了 ' + h.mn + ' 分鐘</span><code>' + h.pt.map((x, j) => 'P' + (j + 1) + ' ' + x + '/' + PART[j][1]).join('　') + '</code></div>'; }).join('') + '</div>' : '<p class="note">還沒有紀錄。</p>';
  }
  if (hist) { hist.on(showHist); } showHist();

  function start() { st = make(); save(); render(); box.scrollIntoView({ block: 'start' }); }
  function home() {
    box.innerHTML = '<div class="hw-act"><button class="btn solid" id="mk-go" type="button">開始模擬考（60 分鐘）</button></div><p class="note">每次抽的題目都不一樣。中途關掉再打開會接著做，時間照算。</p>';
    document.getElementById('mk-go').addEventListener('click', start);
  }
  function render() {
    let no = 0, h = '<div class="mk-bar"><span class="mk-time" id="mk-t"></span><span class="mk-done" id="mk-n"></span><span class="spacer"></span><button class="btn solid" id="mk-end" type="button">交卷</button></div><div id="mk-res"></div>';
    PART.forEach((p, i) => {
      h += '<section class="sec" id="mk-p' + (i + 1) + '"><div class="eyebrow">' + p[1] + '%' + (i === 4 ? '（推算）' : '') + '</div><h2>' + p[0] + '<span class="h2-en">' + p[2] + '</span></h2><p>' + p[3] + '</p>';
      if (i === 2) {
        const w = st.q[2].slice().sort();
        h += '<div class="wbox">' + w.map(x => '<b>' + x + '</b>').join('') + '</div><div class="mk-q">' + st.q[2].map((x, k) => '<div class="mt-r"><span class="mt-n">' + (++no) + '</span><span class="mt-d">' + allV[x] + '</span><span class="mt-s">' + sel('w' + k, w, w.indexOf(x)) + '</span></div>').join('') + '<div class="mk-ex" hidden>' + st.q[2].map(x => x + '＝' + Z[x]).join('、') + '</div></div>';
      } else st.q[i].forEach(id => {
        const it = by[id]; let q = it.q; it.b.forEach((b, k) => { q = q.replace('{' + k + '}', sel(id + '|' + k, b.o, b.a, st.ord[id])); });
        /* 段落的格號改成整份考卷的題號 */
        if (i === 1) q = q.replace(/<span class="pf-n">\d+<\/span>/g, () => '<span class="pf-n">' + (++no) + '</span>');
        h += '<div class="mk-q">' + (i === 1 ? '' : '<span class="mk-no">' + (++no) + '.</span>') + q + (it.ex ? '<div class="mk-ex" hidden>' + it.ex + '</div>' : '') + '</div>';
      });
      h += '</section>';
    });
    box.innerHTML = h + '<div class="hw-act" id="mk-foot"><button class="btn solid" id="mk-end2" type="button">交卷</button></div>';
    cells().forEach(s => { if (st.a[s.dataset.k] !== undefined) s.value = st.a[s.dataset.k]; });
    ['mk-end', 'mk-end2'].forEach(id => { const b = document.getElementById(id); b.addEventListener('click', () => { const l = cells().filter(s => s.value === '').length; if (l && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = '還有 ' + l + ' 格沒寫，再按一次交卷'; setTimeout(() => { delete b.dataset.sure; b.textContent = '交卷'; }, 4000); return; } finish(); }); });
    count(); if (st.done) grade(); else tick();
  }
  function count() { const c = cells(), el = document.getElementById('mk-n'); if (el) el.textContent = '已寫 ' + c.filter(s => s.value !== '').length + ' / ' + c.length; }
  box.addEventListener('change', e => { const s = e.target; if (!st || st.done || !s.dataset.k) return; if (s.value === '') delete st.a[s.dataset.k]; else st.a[s.dataset.k] = +s.value; save(); count(); });
  let tm = 0;
  function tick() {
    clearTimeout(tm); if (!st || st.done) return; const el = document.getElementById('mk-t'), r = Math.max(0, st.end - Date.now()), s = Math.ceil(r / 1000);
    el.textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); el.classList.toggle('low', s <= 600);
    if (!r) { finish(); return; } tm = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
  }
  function finish() {
    if (!st || st.done) return; clearTimeout(tm); st.done = Math.min(Date.now(), st.end); save();
    const r = grade();
    if (hist) { hist.put('m' + st.done, { at: st.done, sc: r.sum, pt: r.pt, mn: Math.max(1, Math.round((st.done - (st.end - MIN * 6e4)) / 6e4)) }); showHist(); }
    document.getElementById('mk-res').scrollIntoView({ block: 'center' });
  }
  function grade() {
    const pt = PART.map((p, i) => {
      const c = Array.prototype.slice.call(document.querySelectorAll('#mk-p' + (i + 1) + ' select')); let ok = 0;
      c.forEach(s => { const g = s.value !== '' && +s.value === +s.dataset.a; s.disabled = true; s.classList.add(g ? 'ok' : 'ng'); if (g) ok++; else { const t = document.createElement('span'); t.className = 'mk-r'; t.textContent = '→ ' + s.querySelector('option[value="' + s.dataset.a + '"]').textContent; s.after(t); } });
      return Math.round(ok / c.length * p[1]);
    }), sum = pt.reduce((a, b) => a + b, 0);
    box.querySelectorAll('.mk-ex').forEach(x => { x.hidden = false; });
    document.getElementById('mk-t').textContent = sum + ' 分'; document.getElementById('mk-t').classList.remove('low');
    const low = PART.map((p, i) => [pt[i] / p[1], p[0]]).sort((a, b) => a[0] - b[0])[0];
    document.getElementById('mk-res').innerHTML = '<div class="mk-score"><div class="all"><b>' + sum + '</b>總分 / 100</div>' + pt.map((x, i) => '<div><b>' + x + '</b>' + PART[i][0] + ' / ' + PART[i][1] + '</div>').join('') + '</div><p class="note key">' + (low[0] < 1 ? '最弱的是 <b>' + low[1] + '</b>（' + Math.round(low[0] * 100) + '%），回 <a href="final.html">五大題練習</a> 先補這一塊。' : '全對！') + ' 下面每一題都標了正解。</p>';
    ['mk-end', 'mk-end2'].forEach(id => { const b = document.getElementById(id), n = b.cloneNode(true); n.textContent = '再考一次（換題目）'; b.replaceWith(n); n.addEventListener('click', start); });
    return { pt, sum };
  }
  if (st) render(); else home();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
  window.__MOCK = { make };
})();
