/* 期末課文：選一篇 → 精簡版／完整版 → 整篇英文再整篇中文，或逐段對照 */
(function () {
  'use strict';
  const D = window.__ENGTEXT, LS = 'ee-engtext', host = document.getElementById('tx-host'), pick = document.getElementById('tx-pick'), opt = document.getElementById('tx-opt');
  const st = { id: 'r3A', full: 0, pair: 0, gl: 1 };
  try { Object.assign(st, JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) {}
  const want = location.hash.slice(1); if (D.some(d => d.id === want)) st.id = want;
  if (!D.some(d => d.id === st.id)) st.id = 'r3A';
  const lab = d => d.id[0] === 'v' ? '▶ 影片 ' + d.id[1] : d.unit;
  const B = (k, v, t, on) => '<button class="btn' + (on ? ' on' : '') + '" type="button" aria-pressed="' + !!on + '" data-k="' + k + '" data-v="' + v + '">' + t + '</button>';
  function draw() {
    const i = D.findIndex(d => d.id === st.id), d = D[i];
    pick.innerHTML = D.map(x => B('id', x.id, lab(x), x.id === st.id)).join('');
    opt.innerHTML = B('full', 0, '精簡版', !st.full) + B('full', 1, '完整版', st.full) + '<span style="width:6px"></span>' + B('pair', st.pair ? 0 : 1, '逐段對照', st.pair) + B('gl', st.gl ? 0 : 1, '單字附中文', st.gl);
    const ps = d.p.map(p => [p[0], p[1].filter(s => st.full || s[0])]);
    const en = p => '<div class="tx-en" lang="en">' + p[1].map(s => s[1]).join(' ') + '</div>', zh = p => '<div class="tx-zh">' + p[1].map(s => s[2]).join('') + '</div>';
    const row = (p, x, c) => '<div class="tx-p' + (c || '') + '"><i>' + p[0] + '</i>' + x + '</div>';
    host.className = st.gl ? 'tx-gl' : '';
    host.innerHTML = '<div class="tx-meta">' + (d.id[0] === 'v' ? 'Unit ' + d.id[1] + ' 影片' : 'Unit ' + d.unit) + '・' + (st.full ? '完整版 ' + d.nf + ' 字' : '精簡版 ' + d.ns + ' 字（完整版 ' + d.nf + ' 字）') + '</div><h2>' + d.title + '<span class="h2-en">' + d.zh + '</span></h2>' +
      '<div class="note key"><b>一句話大意：</b>' + d.gist + '</div>' +
      (st.pair ? '<div class="tx-h">逐段對照</div>' + ps.map(p => row(p, en(p) + zh(p), ' tx-pair')).join('')
        : '<div class="tx-h">① 英文</div>' + ps.map(p => row(p, en(p))).join('') + '<div class="tx-h" id="tx-zh">② 中文翻譯</div>' + ps.map(p => row(p, zh(p))).join('')) +
      '<div class="tx-nav">' + (i ? B('id', D[i - 1].id, '◀ ' + lab(D[i - 1])) : '<span></span>') + (i < D.length - 1 ? B('id', D[i + 1].id, lab(D[i + 1]) + ' ▶') : '<a class="btn" href="final.html">去做題目 →</a>') + '</div>';
  }
  document.querySelector('main').addEventListener('click', e => {
    const b = e.target.closest('button[data-k]'); if (!b) return; const k = b.dataset.k;
    st[k] = k === 'id' ? b.dataset.v : +b.dataset.v; try { localStorage.setItem(LS, JSON.stringify(st)); } catch (x) {}
    draw(); if (k === 'id' || k === 'full') { const bar = document.querySelector('.tx-bar'); if (bar.getBoundingClientRect().top <= 60) scrollTo({ top: host.getBoundingClientRect().top + scrollY - bar.offsetHeight - 56, behavior: 'instant' }); }
  });
  draw();
})();
