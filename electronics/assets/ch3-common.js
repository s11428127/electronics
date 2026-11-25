/* ============================================================
   電子學 CH3（PART 2、PART 3 共用）—— SVG 互動模組、小測驗、側欄高亮、明暗切換
   window.__c3 = { bench, quiz }
   bench('#host', { h, ctrls:[{ id, label, min, max, step, value, fmt } | { id, seg:[[值, '字'], …], value }], art(st) → SVG 內容, msg(st) → HTML })
   quiz('#quiz', Q)：Q = [{ zh, en, o:[[中, 英]…], a, e }]，選項每次打亂
   ============================================================ */
(function () {
  'use strict';
  function bench(sel, cfg) {
    const host = typeof sel === 'string' ? document.querySelector(sel) : sel;
    if (!host || !window.__K3) return null;
    const st = {};
    let h = '<div class="k3-bench"><div class="k3-ctrl">';
    cfg.ctrls.forEach(c => {
      st[c.id] = c.value;
      if (c.seg) h += '<div class="btn-row" data-seg="' + c.id + '">' + (c.label ? '<span class="tag">' + c.label + '</span>' : '') + c.seg.map(o => '<button class="btn' + (o[0] === c.value ? ' solid' : '') + '" type="button" data-v="' + o[0] + '">' + o[1] + '</button>').join('') + '</div>';
      else h += '<label>' + c.label + '<input type="range" data-r="' + c.id + '" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + c.value + '"><output data-o="' + c.id + '"></output></label>';
    });
    h += '</div><div class="k3-art"></div><div class="msg k3-msg"></div></div>';
    host.innerHTML = h;
    const art = host.querySelector('.k3-art'), msg = host.querySelector('.k3-msg');
    const render = () => {
      cfg.ctrls.forEach(c => { if (!c.seg) host.querySelector('[data-o="' + c.id + '"]').innerHTML = c.fmt ? c.fmt(st[c.id], st) : st[c.id]; });
      art.innerHTML = '<svg class="st-svg tp-svg" viewBox="0 0 640 ' + (typeof cfg.h === 'function' ? cfg.h(st) : cfg.h) + '"><defs><filter id="st-sh" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity=".12"/></filter></defs>' + cfg.art(st) + '</svg>';
      msg.innerHTML = cfg.msg ? cfg.msg(st) : '';
    };
    host.addEventListener('input', e => { const r = e.target.closest('[data-r]'); if (!r) return; st[r.dataset.r] = parseFloat(r.value); render(); });
    host.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] [data-v]'); if (!b) return;
      const box = b.parentElement, id = box.dataset.seg, c = cfg.ctrls.find(x => x.id === id);
      const v = c.seg.find(o => String(o[0]) === b.dataset.v)[0];
      st[id] = v; box.querySelectorAll('.btn').forEach(x => x.classList.toggle('solid', x === b));
      if (cfg.onSeg) cfg.onSeg(id, st, host);
      render();
    });
    render();
    return { st, render };
  }

  function quiz(sel, Q, endMsg) {
    const host = document.querySelector(sel); if (!host) return;
    let i = 0, score = 0, answered = false, ord = [];
    const shuffle = n => { const o = Array.from({ length: n }, (_, k) => k); for (let k = n - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [o[k], o[j]] = [o[j], o[k]]; } return o; };
    function render() {
      const q = Q[i];
      host.innerHTML = '<div class="bar"><i style="width:' + (i / Q.length * 100) + '%"></i></div><div class="quiz-body"><div class="q-no">第 ' + (i + 1) + ' 題 / 共 ' + Q.length + ' 題</div><div class="q-text">' + q.zh + '</div><div class="q-en">' + q.en + '</div><div class="opts"></div><div class="explain" hidden></div></div>' +
        '<div class="quiz-foot"><span class="score">答對 ' + score + ' / ' + i + '</span><span class="spacer"></span><button class="btn" id="q-next" hidden>下一題 →</button></div>';
      const opts = host.querySelector('.opts');
      ord = shuffle(q.o.length);
      ord.forEach((src, k) => { const pair = q.o[src], b = document.createElement('button'); b.className = 'opt'; b.type = 'button'; b.innerHTML = '<i>' + 'ABCD'[k] + '</i><span>' + pair[0] + '<span class="en">' + pair[1] + '</span></span>'; b.addEventListener('click', () => pick(k)); opts.appendChild(b); });
      host.querySelector('#q-next').addEventListener('click', () => { i++; answered = false; i < Q.length ? render() : done(); });
      answered = false;
    }
    function pick(k) {
      if (answered) return; answered = true;
      const q = Q[i], A = ord.indexOf(q.a), btns = Array.prototype.slice.call(host.querySelectorAll('.opt'));
      btns.forEach((b, idx) => { b.disabled = true; if (idx === A) b.classList.add('right'); });
      if (k === A) score++; else btns[k].classList.add('wrong');
      const ex = host.querySelector('.explain'); ex.hidden = false;
      ex.innerHTML = '<b>' + (k === A ? '答對了。' : '正確答案是 ' + 'ABCD'[A] + '。') + '</b> ' + q.e;
      host.querySelector('.score').textContent = '答對 ' + score + ' / ' + (i + 1);
      const nx = host.querySelector('#q-next'); nx.hidden = false; nx.textContent = i === Q.length - 1 ? '看結果 →' : '下一題 →'; nx.classList.add('solid');
    }
    function done() {
      const pct = Math.round(score / Q.length * 100);
      host.innerHTML = '<div class="bar"><i style="width:100%"></i></div><div class="quiz-body" style="padding-bottom:18px"><div class="q-no">測驗結果</div><div class="q-text">答對 ' + score + ' / ' + Q.length + ' 題（' + pct + '%）</div>' +
        '<p style="color:var(--ink-2);margin:0 0 14px">' + (endMsg ? endMsg(pct) : '') + '</p><button class="btn solid" id="q-again" type="button">再測一次</button></div>';
      host.querySelector('#q-again').addEventListener('click', () => { i = 0; score = 0; render(); });
    }
    render();
  }
  window.__c3 = { bench, quiz };

  /* 側欄捲動高亮 + 明暗主題切換 */
  const links = Array.prototype.slice.call(document.querySelectorAll('.rail a[href^="#"]'));
  if (links.length && 'IntersectionObserver' in window) {
    const map = new Map();
    links.forEach(a => { const s = document.getElementById(a.getAttribute('href').slice(1)); if (s) map.set(s, a); });
    const io = new IntersectionObserver(es => { es.forEach(en => { if (en.isIntersecting) { links.forEach(l => l.classList.remove('on')); map.get(en.target).classList.add('on'); } }); }, { rootMargin: '-84px 0px -62% 0px', threshold: 0 });
    map.forEach((a, s) => io.observe(s));
  }
  const btn = document.getElementById('theme-btn');
  if (btn) btn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    const isDark = cur ? cur === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    try { localStorage.setItem('ee-theme', isDark ? 'light' : 'dark'); } catch (e) {}
  });
  try { const t = localStorage.getItem('ee-theme'); if (t) document.documentElement.setAttribute('data-theme', t); } catch (e) {}
})();
