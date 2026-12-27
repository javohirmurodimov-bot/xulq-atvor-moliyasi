/* ================= Harakat va imo-ishoralar =================
   Qoida: har bir harakat hozir ko'rinib turgan joyidan davom etadi (uzib qo'ysa bo'ladi) va bosishni kuttirmaydi.
   "Harakatni kamaytirish" yoqilgan telefonda siljish o'rniga faqat so'nish qoladi. */
const RMQ = matchMedia('(prefers-reduced-motion:reduce)'), RM = () => RMQ.matches, FINE = matchMedia('(hover:hover) and (pointer:fine)');
const EASE = 'cubic-bezier(.23,1,.32,1)', EIO = 'cubic-bezier(.77,0,.175,1)', noop = () => { };
const buzz = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { } };
const rubber = (d, lim) => Math.abs(d) <= lim ? d : Math.sign(d) * (lim + (1 - 1 / ((Math.abs(d) - lim) * .55 / 90 + 1)) * 90);   // chegaradan keyin cho'ziladi
const animTo = (el, kf, o) => el.animate(kf, Object.assign({ duration: 240, easing: EASE }, o));

/* ---- DOM'ni almashtirmay yangilash: eski elementlar qoladi, shuning uchun CSS o'tishlari o'zi ishlaydi ---- */
const kOf = n => n.nodeType === 1 ? n.getAttribute('data-k') : null;
function sync(a, b) {
  if (a.nodeType === 3) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; } if (a.nodeType !== 1) return;
  const live = a.hasAttribute('data-speaking'), said = TTS.on && a.classList.contains('say');
  for (const { name, value } of [...b.attributes]) { const v = name === 'class' && said ? value + ' say' : value; if (a.getAttribute(name) !== v) a.setAttribute(name, v); }
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name) && !(name === 'open' && a.tagName === 'DETAILS') && !(name === 'style' && (live || a.classList.contains('ind'))) && !/^data-(speaking|wait)$/.test(name)) a.removeAttribute(name);
  if (a.classList.contains('ind')) a.classList.add('go');
  if (a.tagName === 'TEXTAREA') return; kids(a, b);
}
function kids(a, b) {
  const old = [...a.childNodes], byKey = new Map(), free = []; for (const n of old) { const k = kOf(n); k ? byKey.set(k, n) : free.push(n); }
  let at = a.firstChild; const used = new Set();
  for (const n of [...b.childNodes]) { const k = kOf(n); let m;
    if (k) m = byKey.get(k); else { const i = free.findIndex(f => f.nodeName === n.nodeName && (f.nodeType !== 1 || (f.classList[0] || '') === (n.classList[0] || '') && f.dataset.a === n.dataset.a)); if (i >= 0) m = free.splice(i, 1)[0]; }
    if (m && m.nodeName === n.nodeName) { used.add(m); if (m === at) at = at.nextSibling; else a.insertBefore(m, at); sync(m, n); } else a.insertBefore(n, at); }
  for (const n of old) if (!used.has(n)) n.remove();
}
function patch(html) { const t = document.createElement('template'); t.innerHTML = html; kids(app, t.content); }

/* ---- Tartib o'zgarsa, qatorlar joyiga suriladi (FLIP) ---- */
function flip(run) { const vis = e => { const r = e.getBoundingClientRect(); return r.bottom > -80 && r.top < innerHeight + 80 ? r.top : null; }, was = new Map();
  if (!RM()) $$('[data-k]').forEach(e => { const y = vis(e); if (y != null) was.set(e.dataset.k, y); }); run(); if (RM() || !was.size) return;
  let n = 0; $$('[data-k]').forEach(e => { if (n > 40) return; const y = vis(e); if (y == null) return; const o = was.get(e.dataset.k); if (e._fl) e._fl.cancel();
    if (o == null) { n++; e._fl = animTo(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 }); } else if (Math.abs(o - y) > 1) { n++; e._fl = animTo(e, [{ transform: `translateY(${o - y}px)` }, { transform: 'none' }], { duration: 260 }); } }); }

/* ---- Sirg'aluvchi belgi ---- */
const INDS = {};
function placeInds() { $$('.seg,.tabs').forEach(s => { const i = s.querySelector('.ind'), on = s.querySelector('[aria-pressed=true],[aria-current]'), id = s.dataset.ind; if (!i) return; if (!on) { i.style.width = 0; return; }
  const x = on.offsetLeft, w = on.offsetWidth, p = INDS[id], set = (x, w) => { i.style.transform = `translateX(${x}px)`; i.style.width = w + 'px'; };
  if (!i.style.width && p && !RM()) { i.classList.remove('go'); set(p.x, p.w); i.offsetWidth; } if (i.style.width) i.classList.add('go'); set(x, w); INDS[id] = { x, w }; }); }
addEventListener('resize', () => { $$('.ind').forEach(i => i.classList.remove('go')); $$('.seg,.tabs').forEach(s => { delete INDS[s.dataset.ind]; const i = s.querySelector('.ind'); if (i) i.style.width = ''; }); placeInds(); });

/* ---- Son sanalib o'zgaradi: <b data-n="87" data-nk="kalit"> ---- */
const NUMS = {};
function countNums() { $$('[data-n]').forEach(e => { const to = +e.dataset.n, k = e.dataset.nk, from = k in NUMS ? NUMS[k] : e.dataset.n0 != null ? +e.dataset.n0 : to; NUMS[k] = to; cancelAnimationFrame(e._raf);
  if (from === to || RM()) { e.textContent = to; return; } const t0 = performance.now(), D = Math.min(900, 260 + Math.abs(to - from) * 9);
  const f = t => { const p = Math.min(1, (t - t0) / D), v = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 4))); e.textContent = v; if (p < 1 && e.isConnected) e._raf = requestAnimationFrame(f); else e.textContent = to; }; e.textContent = from; e._raf = requestAnimationFrame(f);
  if (Math.abs(to - from) === 1) animTo(e, [{ transform: `translateY(${to > from ? 10 : -10}px)`, opacity: .2 }, { transform: 'none', opacity: 1 }], { duration: 220 }); }); }

/* ---- Qog'oz parchalari: faqat yaxshi natijada va "yodladim"da ---- */
function burst(el, n = 16) { if (!el || RM()) return; const r = el.getBoundingClientRect(), box = document.createElement('div'), cx = r.left + r.width / 2, cy = r.top + r.height / 2; box.className = 'bits'; document.body.append(box); let left = n;
  const C = ['var(--q)', 'var(--w)', 'var(--x)', '#17171c']; for (let i = 0; i < n; i++) { const p = document.createElement('i'), a = Math.PI * 2 * i / n + Math.random() * .6, d = 50 + Math.random() * 90, w = 5 + Math.random() * 6; p.style.cssText = `left:${cx}px;top:${cy}px;width:${w}px;height:${w * 1.6}px;background:${C[i % 4]}`; box.append(p);
    const x = Math.cos(a) * d, y = Math.sin(a) * d - 40, s = Math.random() * 540 - 270; p.animate([{ transform: 'translate(-50%,-50%) scale(.4)' }, { transform: `translate(${x}px,${y}px) rotate(${s * .6}deg)`, offset: .45, easing: 'cubic-bezier(.4,0,.8,.6)' }, { transform: `translate(${x * 1.25}px,${y + 130}px) rotate(${s}deg)`, opacity: 0 }], { duration: 800 + Math.random() * 400, easing: 'cubic-bezier(.1,.8,.4,1)', fill: 'forwards' }).onfinish = () => { if (!--left) box.remove(); }; } }

/* ---- Sichqoncha: tugma kursorga tortiladi, biletda yorug'lik yuradi ---- */
let magEl = null, magR = 0;
const demag = () => { if (magEl) { magEl.style.removeProperty('--mx'); magEl.style.removeProperty('--my'); magEl = null; } };
document.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || !FINE.matches || RM()) return; cancelAnimationFrame(magR); magR = requestAnimationFrame(() => {
  const t = document.elementFromPoint(e.clientX, e.clientY); if (!t) return demag(); const s = t.closest('[data-spot]'), m = t.closest('[data-mag]');
  if (s) { const r = s.getBoundingClientRect(); s.style.setProperty('--sx', e.clientX - r.left + 'px'); s.style.setProperty('--sy', e.clientY - r.top + 'px'); }
  if (m !== magEl) demag(); if (m) { magEl = m; const r = m.getBoundingClientRect(), c = v => clampN(v, -7, 7); m.style.setProperty('--mx', c((e.clientX - r.left - r.width / 2) * .12) + 'px'); m.style.setProperty('--my', c((e.clientY - r.top - r.height / 2) * .2) + 'px'); } }); });
document.documentElement.addEventListener('pointerleave', demag); document.addEventListener('touchstart', noop, { passive: true });   // iPhone'da :active ishlashi uchun

/* ---- Surish, sudrash, bosib turish: bitta pointer tinglovchisi ---- */
/* mute – shu vaqtgacha kelgan "click" surish yoki bosib turishning davomi. Soat emas, hodisaning o'z vaqti olinadi: telefon sekinlashsa ham adashmaydi */
let KB = 0; addEventListener('keydown', () => { KB = 1; }, true); addEventListener('pointerdown', () => { KB = 0; }, true);
/* qo'yib yuborilganda: yetarlicha surilgan yoki tez siltangan bo'lsa bajariladi, orqaga siltash bekor qiladi */
const track = (g, e) => { const dt = e.timeStamp - g.lt; if (dt > 0) { g.v = (e.clientX - g.lx) / dt; g.lx = e.clientX; g.lt = e.timeStamp; } }, thrown = g => { const v = evT - g.lt > 90 ? 0 : (g.v || 0) * Math.sign(g.dx); return g.arm ? v > -.11 : Math.abs(g.dx) > 48 && v > .11; };
let G = null, mute = 0, evT = 0, heldAt = -1e9; const X = e => { const m = /matrix(?:3d)?\((.+)\)/.exec(getComputedStyle(e).transform); if (!m) return 0; const a = m[1].split(','); return +a[a.length === 6 ? 4 : 12]; };
document.addEventListener('click', e => { if (e.timeStamp < mute) { e.stopPropagation(); e.preventDefault(); } }, true);
document.addEventListener('contextmenu', e => { if (e.target.closest('.li,.fc,.hold,.grip,.tk') && matchMedia('(pointer:coarse)').matches) e.preventDefault(); });
document.addEventListener('pointerdown', e => { evT = e.timeStamp; if (mute === Infinity) mute = 0; if (e.button || G) return; const t = e.target, base = { x: e.clientX, y: e.clientY, id: e.pointerId, t: Date.now(), dx: 0, lx: e.clientX, lt: e.timeStamp };
  const hold = t.closest('.hold'), grip = t.closest('.grip'), li = t.closest('.rw .li'), fc = t.closest('.fc'), tk = t.closest('.tk.f');
  if (hold) { heldAt = evT; hold.classList.add('h'); G = Object.assign(base, { kind: 'hold', el: hold, tm: setTimeout(() => { G = null; hold.classList.remove('h'); mute = Infinity; buzz(30); act[hold.dataset.hold] && act[hold.dataset.hold](); }, 900) }); }
  else if (grip) { const row = grip.closest('[data-ord]'), rows = [...row.parentNode.querySelectorAll('[data-ord]')]; grip.setPointerCapture(e.pointerId); row.classList.add('drag'); buzz(8);
    G = Object.assign(base, { kind: 'drag', el: row, rows, i: rows.indexOf(row), j: rows.indexOf(row), h: row.offsetHeight }); }
  else if (li && !li.dataset.nosw) { if (e.clientX < 24 && e.pointerType === 'touch') return; G = Object.assign(base, { kind: 'li', el: li, w: li.parentNode, x0: X(li) }); if (e.pointerType === 'touch') G.tm = setTimeout(() => { if (G && G.el === li && !G.on) { G = null; mute = Infinity; buzz(14); act.press && act.press(li.parentNode.dataset.k); } }, 480); }
  else if (tk) G = Object.assign(base, { kind: 'tk', el: tk, w: tk });
  else if (fc) G = Object.assign(base, { kind: 'fc', el: fc.querySelector('.fc-in'), w: fc, x0: 0 }); });
document.addEventListener('pointermove', e => { const g = G; if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; g.dx = dx; g.dy = dy; track(g, e);
  if (g.kind === 'hold') { if (Math.hypot(dx, dy) > 40) endG(true); return; }
  if (g.kind === 'drag') { e.preventDefault(); const lo = -g.i * g.h, hi = (g.rows.length - 1 - g.i) * g.h, d = dy < lo ? lo + rubber(dy - lo, 0) * .5 : dy > hi ? hi + rubber(dy - hi, 0) * .5 : dy; g.el.style.transform = `translateY(${d}px)`; g.d = d; const j = clampN(Math.round(g.i + dy / g.h), 0, g.rows.length - 1);
    if (j !== g.j) { g.j = j; buzz(6); g.rows.forEach((r, n) => { if (r === g.el) return; const s = n > g.i && n <= j ? -g.h : n < g.i && n >= j ? g.h : 0; r.style.transition = `transform 240ms ${EASE}`; r.style.transform = s ? `translateY(${s}px)` : ''; }); } return; }
  if (!g.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { clearTimeout(g.tm); G = null; return; } if (Math.abs(dx) < 10) return; g.on = 1; clearTimeout(g.tm); try { g.w.setPointerCapture(g.id); } catch (_) { } g.el.getAnimations().forEach(a => a.cancel()); }
  if (g.kind === 'tk') { g.arm = Math.hypot(dx, dy) > 84; g.el.style.transition = 'none'; g.el.style.transform = `translate(${dx}px,${dy}px) rotate(${rubber(dx, 60) * .06}deg)`; }
  else if (g.kind === 'li') { const x = rubber(g.x0 + dx, 104); g.el.style.transform = `translateX(${x}px)`; g.w.dataset.sw = x > 0 ? 'r' : 'l'; const a = Math.abs(x) > 84; if (a !== !!g.arm) { g.arm = a; g.w.classList.toggle('arm', a); if (a) buzz(8); } }
  else { const x = rubber(dx, 150), flat = g.w.classList.contains('k') ? ' rotateY(180deg)' : ''; g.el.style.transition = 'none'; g.el.style.transform = `translateX(${x}px) rotate(${x * .05}deg)${flat}`; g.w.dataset.l = x > 0 ? 'Bilaman' : 'Takror'; const fl = g.w.firstElementChild; fl.textContent = g.w.dataset.l; fl.style.opacity = Math.min(1, Math.abs(x) / 90); g.arm = Math.abs(x) > 90; } }, { passive: false });
function endG(no) { const g = G; if (!g) return; G = null; clearTimeout(g.tm); if (g.on) mute = evT + 60;
  if (g.kind === 'hold') { g.el.classList.remove('h'); if (!no && Date.now() - g.t < 900) { mute = evT + 60; toast('O‘chirish uchun bosib turing'); } }
  else if (g.kind === 'drag') { const y = (g.j - g.i) * g.h; const fin = () => { g.rows.forEach(r => { r.style.transform = r.style.transition = ''; }); g.el.classList.remove('drag'); if (g.j !== g.i) { const o = g.rows.map(r => r.dataset.ord); o.splice(g.j, 0, o.splice(g.i, 1)[0]); act.order && act.order(o, 1); } }; if (RM()) fin(); else animTo(g.el, [{ transform: `translateY(${g.d || 0}px)` }, { transform: `translateY(${y}px)` }], { duration: 200 }).onfinish = fin; }
  else if (g.kind === 'li' && g.on) { const x = X(g.el), s = !no && thrown(g) ? Math.sign(x) : 0, w = g.w; g.el.style.transform = ''; const back = () => animTo(g.el, [{ transform: `translateX(${x}px)` }, { transform: 'none' }], { duration: 260 }).onfinish = () => { delete w.dataset.sw; w.classList.remove('arm'); };
    back(); if (s) { buzz(12); act.swipe && act.swipe(w.dataset.k, s, w); } }
  else if (g.kind === 'tk' && g.on) { if (!no && thrown(g)) { const b = g.el.closest('[data-a]'); return ACT[b.dataset.a]('', b); } const at = g.el.style.transform; g.el.style.transform = ''; animTo(g.el, [{ transform: at }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.32,.72,0,1)' }).onfinish = () => { g.el.style.transition = ''; }; }
  else if (g.kind === 'fc' && g.on) { const x = X(g.el), s = !no && thrown(g) ? Math.sign(x) : 0, k = g.w.classList.contains('k') ? ' rotateY(180deg)' : '', at = `translateX(${x}px) rotate(${x * .05}deg)${k}`; g.el.style.transform = '';
    if (s && act.toss) { const go = () => act.toss(s); g.w.firstElementChild.style.opacity = 0; RM() ? go() : animTo(g.el, [{ transform: at }, { transform: `translateX(${s * innerWidth}px) rotate(${s * 18}deg)${k}`, opacity: 0 }], { duration: 200, fill: 'forwards' }).finished.then(a => { a.cancel(); go(); }, noop); }
    else { g.w.firstElementChild.style.opacity = 0; animTo(g.el, [{ transform: at }, { transform: k || 'none' }], { duration: 260 }).onfinish = () => { g.el.style.transition = ''; }; } } }
const heldUp = e => { evT = e.timeStamp; if (mute === Infinity) mute = evT + 80; };
document.addEventListener('pointerup', e => { heldUp(e); if (G && e.pointerId === G.id) endG(); }); document.addEventListener('pointercancel', e => { heldUp(e); if (G && e.pointerId === G.id) endG(true); });
/* klaviatura: bosib turish va tartiblash */
document.addEventListener('keydown', e => { const h = e.target.closest && e.target.closest('.hold'), g = e.target.closest && e.target.closest('.grip');
  if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (e.repeat || G) return; heldAt = e.timeStamp; h.classList.add('h'); G = { kind: 'hold', el: h, t: Date.now(), tm: setTimeout(() => { G = null; h.classList.remove('h'); act[h.dataset.hold](); }, 900) }; }
  if (g && /^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); const r = g.closest('[data-ord]'), o = [...r.parentNode.querySelectorAll('[data-ord]')].map(z => z.dataset.ord), i = o.indexOf(r.dataset.ord), j = i + (e.key === 'ArrowUp' ? -1 : 1); if (j < 0 || j >= o.length) return; o.splice(j, 0, o.splice(i, 1)[0]); act.order(o); const n = $(`[data-ord="${r.dataset.ord}"] .grip`); n && n.focus(); } });
document.addEventListener('keyup', e => { if (G && G.kind === 'hold' && !G.id && (e.key === 'Enter' || e.key === ' ')) endG(); });

/* ---- Xabar, kerak bo'lsa "Qaytarish" bilan ---- */
let toastT, undoFn = null;
function toast(m, undo) { const t = $('#toast'), ms = undo ? 6000 : 2600; undoFn = undo || null; t.className = ''; t.innerHTML = `<span>${esc(m)}</span>${undo ? '<button data-a="undo"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>Qaytarish</button>' : ''}`; t.offsetWidth; t.className = undo ? 'on u' : 'on'; clearTimeout(toastT); toastT = setTimeout(() => { t.classList.remove('on', 'u'); undoFn = null; }, ms); }

/* ---- Yozish paytida chiziqlar haqiqiy ovoz balandligini ko'rsatadi (ovoz oqimi bo'lsa); bo'lmasa bir maromda tebranadi ---- */
let meterR = 0;
function meter(st) { cancelAnimationFrame(meterR); const b = $('#mic'); if (!b) return; if (!st || RM()) { b.classList.add('nolv'); return; }
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); const s = AC.createMediaStreamSource(st), an = AC.createAnalyser(), d = new Uint8Array(256), bars = [...b.querySelectorAll('.wv i')], H = bars.map(() => .08); an.fftSize = 256; s.connect(an); let pk = 0, last = 0; b.classList.remove('nolv');
    const f = t => { if (!Rec.live || !b.isConnected) { s.disconnect(); bars.forEach(i => { i.style.transform = ''; }); return; } an.getByteTimeDomainData(d); for (const v of d) pk = Math.max(pk, Math.abs(v - 128) / 128); if (t - last > 60) { last = t; H.push(Math.max(.08, Math.min(1, pk * 2.2))); H.shift(); pk = 0; bars.forEach((i, k) => { i.style.transform = `scaleY(${H[k].toFixed(2)})`; }); } meterR = requestAnimationFrame(f); }; meterR = requestAnimationFrame(f); } catch (e) { b.classList.add('nolv'); } }
