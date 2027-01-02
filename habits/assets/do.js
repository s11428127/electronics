/* 「這禮拜就做」打勾：紀錄存 __SYNC.open('habits-tasks')（localStorage ee-sync:habits-tasks，連得上雲端就同步）。
   章節頁 .hb-do button[data-id]；首頁 .hb-n[data-ch][data-all] 顯示做了幾個 */
(function () {
  'use strict';
  if (!window.__SYNC) return;
  const S = window.__SYNC.open('habits-tasks'), bs = document.querySelectorAll('.hb-do button'), ns = document.querySelectorAll('.hb-n');
  const show = () => {
    const all = S.all();
    bs.forEach(b => { const r = all[b.dataset.id]; b.setAttribute('aria-pressed', r ? 'true' : 'false'); b.querySelector('small').textContent = r ? r.d + ' 做到了' : '還沒做'; });
    ns.forEach(n => { const k = Object.keys(all).filter(i => i.indexOf(n.dataset.ch + '-') === 0).length; n.textContent = (k ? '✓' : '☐') + ' 任務 ' + Math.min(k, +n.dataset.all) + '／' + n.dataset.all; });
    const t = document.getElementById('hb-total'); if (t) t.textContent = Object.keys(all).length;
  };
  bs.forEach(b => b.addEventListener('click', () => { const id = b.dataset.id, d = new Date(); if (S.get(id)) S.del(id); else S.put(id, { d: (d.getMonth() + 1) + '/' + d.getDate() }); }));
  S.on(show); show();
})();
