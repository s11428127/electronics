/* 孫子兵法故事的零件 → window.__SZ（放在 invest 的 kit.js、live-kit.js 之後）
   顏色固定：青＝我軍　紅＝敵軍　黃＝糧草、錢、要記的重點 */
(function () {
  'use strict';
  const I = window.__IV, L = window.__IL, W = window.__LIVE; if (!I || !L || !W) return;
  const { U, lin, id } = L.K, { g } = W, { mv, at } = L, sin = Math.sin;
  /* 一個小兵（腳在 0, 0）：頭、盔纓、身體、長矛；c＝c 我軍、r 敵軍 */
  const sol = (c, o) => { o = o || {}; const v = 'var(--v-' + c + ')'; return '<g style="stroke-linecap:round;stroke-linejoin:round">' +
    (o.spear === 0 ? '' : '<path class="li" style="stroke-width:2.2" d="M13 2V-50"/><path style="fill:' + v + '" d="M13 -62L17.5 -49H8.5Z"/>') +
    '<path style="fill:' + v + '" d="M-10 0V-17Q-10 -27 0 -27Q10 -27 10 -17V0Z"/><circle cx="0" cy="-36" r="9" style="fill:var(--s-card,#fff);stroke:' + v + ';stroke-width:2.4"/><path style="fill:' + v + '" d="M-9.5 -37Q-9 -47 0 -47Q9 -47 9.5 -37Z"/><path style="stroke:' + v + ';stroke-width:3" d="M0 -47V-52"/></g>'; };
  /* 將領：大一點、有披風和旗子 */
  const gen = c => { const v = 'var(--v-' + c + ')'; return '<path class="li" style="stroke-width:2.6" d="M22 2V-74"/><path style="fill:' + v + '" d="M22 -74L48 -66L22 -56Z"/><path style="fill:' + v + ';opacity:.45" d="M-17 0L-9 -33H9L17 0Z"/><path style="fill:' + v + '" d="M-10 0V-20Q-10 -33 0 -33Q10 -33 10 -20V0Z"/><circle cx="0" cy="-43" r="11" style="fill:var(--s-card,#fff);stroke:' + v + ';stroke-width:2.6"/><path style="fill:' + v + '" d="M-12 -44Q-11 -57 0 -57Q11 -57 12 -44Z"/><path style="stroke:' + v + ';stroke-width:3.4" d="M0 -57V-65"/><circle cx="-4" cy="-41" r="1.3" class="di"/><circle cx="4" cy="-41" r="1.3" class="di"/>'; };
  /* 一隊兵：Arm(key, 幾個, 一排幾個, x, y, 顏色, {dx, dy, s, mv:[[key, x 移多少, y 移多少, 秒]…], tired}) */
  const Arm = (k, n, cols, x, y, c, o) => { o = Object.assign({ dx: 32, dy: 46, s: .85 }, o); const m = id(); return {
    svg: g(k, '<g data-l="' + m + '">' + Array.from({ length: n }, (_, i) => '<g data-l="' + m + '_' + i + '">' + sol(c, o) + '</g>').join('') + '</g>'),
    live: (q, t) => { let X = 0, Y = 0, run = 0; (o.mv || []).forEach(r => { const u = U(r[0], r[3] || 1.6, r[4]); X += r[1] * u; Y += r[2] * u; if (u > .01 && u < .99) run = 1; }); q.tr(m, 'translate(' + X.toFixed(1) + ' ' + Y.toFixed(1) + ')');
      const e = lin(k, .9); for (let i = 0; i < n; i++) { const v = W.clamp(e * (n + 3) / 3 - i / 3, 0, 1); q.op(m + '_' + i, v); at(q, m + '_' + i, x + (i % cols) * o.dx, y + Math.floor(i / cols) * o.dy - (run ? 5 * Math.abs(sin(t * 9 + i)) : 1.2 * sin(t * 2.4 + i)), o.s, o.mess ? 16 * sin(i * 2.3) : o.tired ? 9 : 0); } } }; };
  /* 將領：Gen(key, x, y, 顏色, {lab, s, mv}) */
  const Gen = (k, x, y, c, o) => { o = Object.assign({ s: 1 }, o); const m = id(); return { svg: g(k, mv(m, gen(c)) + (o.lab ? W.tx(x, y + 26, o.lab, 't' + c, o.fs || 20) : '')), live: (q, t) => { let X = 0, Y = 0; (o.mv || []).forEach(r => { const u = U(r[0], r[3] || 1.6, r[4]); X += r[1] * u; Y += r[2] * u; }); at(q, m, x + X, y + Y + 2 * sin(t * 2.2), o.s * Math.max(.01, L.K.back(lin(k, .6)))); } }; };
  /* 城牆：Wall(key, x, y 底, 寬, 高, 顏色) */
  const Wall = (k, x, y, w, h, c) => { const v = 'var(--v-' + c + ')', n = Math.floor(w / 16); return g(k, '<path style="fill:' + v + ';opacity:.32;stroke:' + v + ';stroke-width:2" d="M' + x + ' ' + y + 'V' + (y - h) + Array.from({ length: n }, (_, i) => { const a = w / n; return i % 2 ? 'h' + a : 'v-9h' + a + 'v9'; }).join('') + 'V' + y + 'Z"/>'); };
  /* 古文一句：襯線大字 */
  const Old = (k, x, y, s, c, fs) => g(k, '<text x="' + x + '" y="' + y + '" text-anchor="middle" class="t' + (c || '') + '" style="font-family:\'Noto Serif TC\',serif;font-weight:700;font-size:' + (fs || 34) + 'px">' + s + '</text>');
  window.__SZ = { sol, gen, Arm, Gen, Wall, Old };

  window.__EE.registerTerms({
    '五事': { zh: '五事', en: 'five factors', plain: '打仗前要先看的五件事：人心、天氣、地形、將領、制度。像出遠門前的檢查表。', unit: '道、天、地、將、法', why: '不靠感覺決定要不要打，一項一項看。' },
    '道（孫子）': { zh: '道', en: 'moral influence', plain: '上面的人和下面的人想的一樣。像一個球隊真的想一起贏。', unit: '五事的第 1 件', why: '人心不齊，再多人也打不好。' },
    '法（孫子）': { zh: '法', en: 'organization and discipline', plain: '軍隊怎麼編組、誰管什麼事、糧草和東西怎麼送。像社團的分工表。', unit: '五事的第 5 件', why: '人一多，沒有制度就會亂。' },
    '勢（孫子）': { zh: '勢', en: 'strategic advantage', plain: '看現場哪裡對我有利，就跟著調整。像騎車遇到塞車，馬上換一條路。', unit: '', why: '計畫是先想好的，現場會變，所以要多一個「勢」。' },
    '詭道': { zh: '詭道', en: 'the way of deception', plain: '讓敵人猜錯你。像籃球的假動作：眼睛看左邊，球往右邊傳。', unit: '', why: '對方猜錯，你就能少花力氣贏。' },
    '廟算': { zh: '廟算', en: 'calculations in the temple', plain: '出兵前，大家先在宗廟裡開會，算贏面有多大。像考試前先估自己會幾分。', unit: '', why: '古代的大事都在宗廟裡決定，所以叫「廟算」。' },
    '算籌': { zh: '算（算籌）', en: 'counting rods', plain: '古代用來算數的小棍子。贏一項就拿一根，最後數誰比較多。', unit: '根', why: '當時還沒有計算機，用棍子擺一擺就能比。' }
  });
})();
