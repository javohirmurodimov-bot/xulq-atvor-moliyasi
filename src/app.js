/* ================= Yordamchi ================= */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const app = $('#app'), rnd = n => Math.floor(Math.random() * n), clampN = (v, a, b) => Math.min(b, Math.max(a, v));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const P = {
  home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', book: '<path d="M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 2h14v-4"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', gear: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', down: '<path d="M5 9l7 7 7-7"/>', ok: '<path d="M4 12.5l5.5 5.5L20 7"/>', no: '<path d="M6 6l12 12M18 6L6 18"/>',
  vol: '<path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>', text: '<path d="M4 6h16M4 12h16M4 18h10"/>', q: '<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>', share: '<path d="M21 4L3 11l6 2.5L11.500 20 21 4zM9 13.500L21 4"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', redo: '<path d="M4 12a8 8 0 1 0 3-6.200M4 4v5h5"/>', help: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.300-1 .8-1 1.700M12 17h.01"/>', key: '<path d="M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M8 14h8"/>', find: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>', filter: '<path d="M4 6h16M7 12h10M10 18h4"/>', sort: '<path d="M7 4v16M3.5 16.5L7 20l3.5-3.5M17 20V4M13.5 7.5L17 4l3.5 3.5"/>', pick: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.700 2.700L16 9.500"/>', rec: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3" fill="currentColor"/>', undo: '<path d="M4 8h11a5 5 0 0 1 0 10H8M8 4L4 8l4 4"/>', grip: '<path d="M5 9h14M5 15h14"/>', cards: '<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>'
};
const I = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

/* ================= Xotira ================= */
const KEY = 'xam-ogzaki-v1', DEF = { set: { theme: 'auto', vo: '', rate: 1, speak: true, sound: true, readAns: false, mode: '', timer: 0, fb: 'now', fresh: true }, known: {}, stat: {}, tk: {}, hist: [], sess: null };
let mem = null;
function load() { try { mem = JSON.parse(localStorage.getItem(KEY)); } catch (e) { mem = null; } mem = Object.assign(JSON.parse(JSON.stringify(DEF)), mem || {}); mem.set = Object.assign({}, DEF.set, mem.set); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { } }
load(); const S = mem.set;
const theme = () => { const d = S.theme === 'dark' || (S.theme === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches); document.documentElement.dataset.theme = d ? 'dark' : 'light'; barColor(); };
function barColor() { const m = $('meta[name=theme-color]'); if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue('--top').trim() || '#ffffff'; }
theme(); try { matchMedia('(prefers-color-scheme:dark)').addEventListener('change', theme); } catch (e) { }

/* ================= Ma'lumot ================= */
const T = { q: { n: 'Savollar', one: 'Savol', ic: 'q', L: DATA.Q }, w: { n: 'Atamalar', one: 'Atama', ic: 'cards', L: DATA.W } }, NV = DATA.V.length, ALL = DATA.Q.length + DATA.W.length;
const TOPQ = [[0, 'Fanga kirish'], [4, 'Qaror nazariyasi'], [11, 'Xulqiy omillar'], [18, 'Nudge'], [28, 'Risk'], [40, 'Korporativ moliya'], [54, 'Dividend siyosati'], [68, 'Birlashish va qo‘shib olish'], [74, 'Investor xulqi'], [82, 'Moliyaviy inqiroz'], [92, 'Moliya institutlari'], [100, 'Derivativ va leverej'], [116, 'Kapital tuzilmasi'], [145, 'Bozor samaradorligi'], [150, 'Fanga kirish'], [155, 'Nudge'], [160, 'Risk'], [165, 'Korporativ moliya'], [170, 'Dividend siyosati'], [175, 'Birlashish va qo‘shib olish'], [180, 'Investor xulqi'], [185, 'Moliyaviy inqiroz'], [190, 'Ijtimoiy kapital'], [195, 'Evristika va og‘ishlar'], [200, 'Bozor reaksiyasi va langar'], [205, 'Ortiqcha ishonch']], TOP = { q: [...new Set(TOPQ.map(x => x[1]))], w: [] };
const topicOf = (t, id) => { let r = ''; if (t === 'q') for (const [a, n] of TOPQ) if (id >= a) r = n; return r; };
const it = (t, id) => T[t].L[id], uid = (t, id) => t + id, sub = (t, x) => t === 'w' ? x.e : topicOf('q', x.id);
const knownN = t => T[t].L.filter(x => mem.known[uid(t, x.id)]).length, tkDone = () => Object.keys(mem.tk).length;
const isWeak = (t, id) => { const s = mem.stat[uid(t, id)]; return !!s && s.last < 70; }, big = x => x.q.length > 104 ? ' xl' : x.q.length > 52 ? ' lg' : '';
/* rang: biletda savolning o'rni (1 – ko'k, 2 – pushti, 3 – sariq), qolgan joyda savol – ko'k, atama – pushti */
const QWX = ['q', 'w', 'x'], toneAt = (c, i, mode) => c.t === 'w' ? 'w' : mode === 'exam' ? QWX[i % 3] : 'q';

/* ================= Qurilma ================= */
const UA = navigator.userAgent, isIOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1), isAnd = /Android/.test(UA), isMob = isIOS || isAnd;
const inApp = !!window.TelegramWebviewProxy || /Telegram|Instagram|FBAN|FBAV/i.test(UA) || (isAnd && /; wv\)/.test(UA)) || (isIOS && !/Safari\//.test(UA) && !navigator.standalone);
const SR = window.SpeechRecognition || window.webkitSpeechRecognition, canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder), canTTS = 'speechSynthesis' in window;
const isWeb = /^https?:$/.test(location.protocol);

/* ================= Tovush ================= */
let AC; function beep(kind) {
  if (!S.sound) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    const seq = { start: [[660, 0]], stop: [[440, 0]], good: [[523, 0], [659, .11], [784, .22]], bad: [[330, 0], [262, .16]], low: [[880, 0]] }[kind];
    for (const [f, d] of seq) { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + d; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.14, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .18); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .2); } } catch (e) { } }

/* ================= O'qib berish =================
   Brauzerda Microsoft'ning Madina / Sardor ovozi bo'lsa (Edge), jonli o'sha o'qiydi. Bo'lmasa yoki ulanmasa, tayyor MP3 (docs/a/<ovoz>/).
   MP3 ham yuklanmasa, qurilmadagi o'zbekcha ovoz ishlaydi (boshqa tildagisi so'zlarni buzib o'qiydi). */
const voiceNow = () => VOICES.find(v => v.id === S.vo) || VOICES[0];
const edgeV = v => canTTS ? speechSynthesis.getVoices().find(z => /^uz/i.test(z.lang) && z.name.includes(v.e)) : null;
const introFor = v => introOf({ n: vName(v) });
const vName = v => edgeV(v) ? v.e : v.n, vAbout = v => edgeV(v) ? v.ea : v.a;
const forTTS = t => t.replace(/[“”«»]/g, '').replace(/(\d)[–—](?=\d)/g, '$1, ').replace(/\s*[–—]\s*/g, ', ');
const Clip = { a: null, m: new Map(),
  el() { if (!this.a) { this.a = new Audio(); this.a.preload = 'auto'; } return this.a; },
  async load(k) { if (!isWeb) return `a/${k}.mp3`; const c = new AbortController(), T = setTimeout(() => c.abort(), 9000);
    try { const r = await fetch(`a/${k}.mp3`, { signal: c.signal }); if (!r.ok || !/audio|octet/.test(r.headers.get('content-type') || '')) throw Error('audio ' + r.status);
      return URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: 'audio/mpeg' })); } finally { clearTimeout(T); } },
  get(v, t) { const k = v + '/' + clipId(t); let p = this.m.get(k); if (p) { this.m.delete(k); this.m.set(k, p); return p; }
    p = this.load(k); this.m.set(k, p); p.catch(() => this.m.delete(k));
    if (this.m.size > 60) { const [o, q] = this.m.entries().next().value; this.m.delete(o); q.then(u => URL.revokeObjectURL(u), () => { }); } return p; } };
const TTS = { on: false, tok: 0, keep: [],
  pick() { const v = canTTS ? speechSynthesis.getVoices().filter(v => /^uz/i.test(v.lang)) : []; return v.find(x => /Madina|Natural|Online/i.test(x.name)) || v[0]; },
  stop() { this.tok++; this.on = false; if (Clip.a) { Clip.a.onended = Clip.a.onerror = null; Clip.a.pause(); } if (canTTS) speechSynthesis.cancel(); $$('.say').forEach(e => e.classList.remove('say')); $$('[data-speaking]').forEach(b => { b.removeAttribute('data-speaking'); b.removeAttribute('data-wait'); }); },
  play(list, onI, done, vo) { this.stop(); const V = VOICES.find(z => z.id === vo) || voiceNow(), L = edgeV(V); this.on = true; this.keep = [];
    if (L) this.live(L, V, list, onI, done); else this.clips(V.id, list, 0, onI, done); },
  /* Butun matn bitta so'rovda o'qiladi (gaplar orasida uzilish bo'lmaydi), qaysi gap o'qilayotgani so'z chegarasidan bilinadi.
     Microsoft xizmati ba'zan rad etadi: shu gapdan yana ikki marta urinib ko'riladi, keyin MP3'ga o'tiladi. */
  live(L, V, list, onI, done) { const my = this.tok, T = list.map(forTTS); let i = 0, tries = 0;
    const go = () => { if (my !== this.tok) return; const from = i, st = []; let t = '', over = false; for (const s of T.slice(from)) { st.push(t.length); t += s + ' '; }
      const u = new SpeechSynthesisUtterance(t.trim()); u.voice = L; u.lang = L.lang; u.rate = S.rate; this.keep = [u];
      const at = n => { if (my !== this.tok || over) return; if (n > i) { i = n; tries = 0; } onI && onI(i); };
      const fail = e => { if (my !== this.tok || over) return; over = true; clearTimeout(wd); if (e && e.error === 'not-allowed') { this.stop(); return onI && onI(-1); }
        speechSynthesis.cancel(); if (tries++ < 2) return setTimeout(go, 400 * tries); toast(`${V.e} ulanmadi, ${V.n} o‘qiydi`); this.clips(V.id, list.map(s => s === introOf({ n: V.e }) ? introOf(V) : s), i, onI, done); };
      const wd = setTimeout(fail, 9000);
      u.onstart = () => { clearTimeout(wd); at(i); }; u.onboundary = e => { let k = st.length - 1; while (k > 0 && st[k] > e.charIndex) k--; if (from + k > i) at(from + k); };
      u.onerror = fail; u.onend = () => { if (my !== this.tok || over) return; over = true; clearTimeout(wd); this.on = false; onI && onI(-1); done && done(); };
      speechSynthesis.speak(u); };
    go(); },
  clips(v, list, i, onI, done) { const my = this.tok;
    const end = () => { this.on = false; onI && onI(-1); done && done(); };
    const next = async () => { if (my !== this.tok) return; if (i >= list.length) return end();
      let ended = false; const fin = () => { if (!ended && my === this.tok) { ended = true; i++; next(); } };
      let url = null; try { url = await Clip.get(v, list[i]); } catch (e) { } if (my !== this.tok) return; onI && onI(i);
      if (!url) return this.device(list[i], fin, end);
      if (i + 1 < list.length) Clip.get(v, list[i + 1]).catch(() => { });
      const A = Clip.el(); A.onended = fin; A.onerror = () => { if (my === this.tok && !ended) { A.onerror = null; this.device(list[i], fin, end); } };
      A.src = url; A.defaultPlaybackRate = A.playbackRate = S.rate; A.preservesPitch = A.webkitPreservesPitch = true;
      const p = A.play(); if (p) p.catch(e => { if (my === this.tok && e.name === 'NotAllowedError') { this.stop(); onI && onI(-1); } }); };
    next(); },
  device(t, fin, end) { const v = this.pick(); if (!v) { toast('Audio yuklanmadi. Internetni tekshiring.'); return end(); }
    const u = new SpeechSynthesisUtterance(forTTS(t)); u.voice = v; u.lang = v.lang; u.rate = S.rate; this.keep.push(u); u.onend = u.onerror = fin; speechSynthesis.speak(u); } };
// Edge ovozlar ro'yxatini sahifa ochilgandan keyin beradi: nomlar ko'rinib turgan bo'lsa, yangilanadi
if (canTTS) { let had = !!edgeV(VOICES[0]); speechSynthesis.onvoiceschanged = () => { const h = !!edgeV(VOICES[0]); if (h !== had) { had = h; if (/^(home|voices|settings)$/.test(route()[0])) render(1); } }; }

/* ================= Ovozni tanish va yozib olish ================= */
const ERR = {
  mic: 'Mikrofonga ruxsat berilmadi. Brauzer sozlamasidan mikrofonga ruxsat bering yoki javobni yozib kiriting.',
  lang: 'Bu brauzer o‘zbekcha nutqni matnga aylantirmaydi. Ovozingizni yozib olib, o‘zingiz belgilang yoki javobni yozib kiriting.',
  net: 'Ovozni tanish uchun internet kerak. Aloqani tekshiring yoki javobni yozib kiriting.',
  none: 'Ovoz eshitilmadi. Telefonga yaqinroq gapirib, qayta urinib ko‘ring.', other: 'Ovozni tanish ishlamadi. Boshqa usulni tanlang yoki sahifani Chrome / Safari’da oching.' };
const Rec = { live: false, text: '', url: null, t0: 0,
  async start(o) { this.kill(); Object.assign(this, { live: true, base: '', part: '', segs: [], old: [], o, err: null, url: null, blobs: [], done: false, fails: 0 }); TTS.stop();
    const id = this.id = (this.id || 0) + 1;
    if (o.mode === 'audio' || (!isMob && canRec)) { try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); if (id !== this.id || !this.live) { st.getTracks().forEach(t => t.stop()); return; }
        this.st = st; this.mr = new MediaRecorder(st); this.mr.ondataavailable = e => e.data.size && this.blobs.push(e.data); this.mr.start(500); }
      catch (e) { if (o.mode === 'audio') return this.fail('mic'); } }
    this.t0 = Date.now(); if (!isIOS) beep('start'); if (o.mode === 'auto') this.launch(); o.onstart && o.onstart(); },
  get full() { return (this.base + ' ' + this.part).replace(/\s+/g, ' ').trim(); },
  launch() { const r = this.sr = new SR(), id = this.id; r.lang = this.o.lang; r.interimResults = true; r.continuous = !isAnd; r.maxAlternatives = 5;
    r.onresult = e => { if (id !== this.id) return; const G = []; [...e.results].forEach(x => { const v = Array.from(x, a => a.transcript.trim()).filter(Boolean); if (!v.length) return; const a = G.map(g => g[0]).join(' ').toLowerCase(), y = v[0].toLowerCase(); if (y.startsWith(a)) G.length = 0; else if (a.endsWith(y)) return; G.push(v); }); this.segs = G; this.part = G.map(g => g[0]).join(' '); this.fails = 0; this.o.ontext && this.o.ontext(this.full); };
    r.onerror = e => { if (id !== this.id) return; const m = { 'not-allowed': 'mic', 'service-not-allowed': 'lang', 'language-not-supported': 'lang', network: 'net', 'audio-capture': 'mic' }[e.error]; if (m) this.err = m; };
    r.onend = () => { if (id !== this.id) return; this.base = this.full; this.part = ''; this.old = this.old.concat(this.segs); this.segs = []; if (this.live && !this.err && ++this.fails < 25) setTimeout(() => { if (id === this.id && this.live) try { this.launch(); } catch (e) { this.err = 'other'; this.finish(); } }, 120); else this.finish(); };
    try { r.start(); } catch (e) { this.err = 'other'; this.finish(); } },
  stop() { if (!this.live) return; this.live = false; beep('stop'); if (this.o.mode === 'auto' && this.sr) { try { this.sr.stop(); } catch (e) { } const id = this.id; setTimeout(() => { if (id === this.id) this.finish(); }, 1600); } else this.finish(); },
  finish() { if (this.done) return; this.done = true; this.live = false; const text = this.full, segs = this.old.concat(this.segs), dur = (Date.now() - this.t0) / 1000, o = this.o, id = this.id;
    const go = url => { if (id !== this.id) return; if (o.mode === 'auto' && !text) o.onerr(this.err || 'none', url); else o.ondone({ text, url, dur, segs }); };
    if (this.mr && this.mr.state !== 'inactive') { this.mr.onstop = () => { this.off(); go(this.blobs.length ? URL.createObjectURL(new Blob(this.blobs, { type: this.mr.mimeType })) : null); }; this.mr.stop(); } else { this.off(); go(null); } },
  fail(c) { this.live = false; this.done = true; this.off(); this.o.onerr(c); },
  off() { if (this.st) this.st.getTracks().forEach(t => t.stop()); this.st = null; },
  kill() { this.id = (this.id || 0) + 1; this.live = false; if (this.sr) { try { this.sr.onend = null; this.sr.abort(); } catch (e) { } this.sr = null; } if (this.mr && this.mr.state !== 'inactive') { try { this.mr.onstop = null; this.mr.stop(); } catch (e) { } } this.mr = null; this.off(); } };

/* ================= Marshrut ================= */
const route = () => (location.hash.replace(/^#\/?/, '') || 'home').split('/');
const go = h => { if (h === 'voices') voBack = route()[0] === 'settings' ? 'settings' : 'home'; if (location.hash === '#/' + h) render(); else location.hash = '#/' + h; };
const V = {}; let act = {};
const MAIN = ['home', 'learn', 'exam', 'stats'], DEEP = { item: 1, cards: 1, quiz: 1, settings: 1, help: 2, voices: 2, run: 3, final: 4, review: 5 }, root = document.documentElement;
// Safari dvigateli ketma-ket View Transition'da qulaydi (WebKit sinovida 7-sahifada), shuning uchun u yerda xuddi shu effektlar oddiy animatsiya bilan chiziladi
const VTOK = !!document.startViewTransition && !isIOS && !(/AppleWebKit/.test(navigator.userAgent) && !/Chrom|Edg|Android/.test(navigator.userAgent));
const POS = {}; let curH = null, vt = null; try { history.scrollRestoration = 'manual'; } catch (e) { }
const dirOf = (a, b) => { const A = a.split('/'), B = b.split('/'), x = DEEP[A[0]] || 0, y = DEEP[B[0]] || 0; if (x !== y) return y > x ? 1 : -1; if (A[0] === B[0]) return A[0] === 'item' ? (+B[2] > +A[2] ? 1 : -1) : 'qwx'.indexOf(B[1] || 'q') >= 'qwx'.indexOf(A[1] || 'q') ? 1 : -1; return MAIN.indexOf(B[0]) >= MAIN.indexOf(A[0]) ? 1 : -1; };
/* sahifa rangi: t – bo'lim yoki baho rangi, fl – rang butun ekranni egallaydi */
let TN = ['', 0], SKIP = null, ENT = 0; const tone = (t, fl) => { TN = [t, fl]; };
function paint(keep) { const r = route(); act = {}; TN = ['', 0]; const f = V[r[0]] || V.home, html = f(...r.slice(1)); if (html == null) return; if (TN[0]) root.dataset.tone = TN[0]; else delete root.dataset.tone; root.toggleAttribute('data-flood', !!TN[1]); barColor(); if (keep) patch(html); else app.innerHTML = html; placeInds(); countNums(); }
function render(keep, dir) { const h = route().join('/');
  if (keep) { const y = scrollY; flip(() => paint(1)); if (scrollY !== y) scrollTo(0, y); return; }
  if (SKIP) { const f = SKIP; SKIP = null; if (vt) vt.skipTransition(); curH = h; ENT = 1; paint(); ENT = 0; scrollTo(0, 0); f(); return; }
  const first = curH == null, d = dir ?? (first || curH === h ? 0 : dirOf(curH, h)), A = (curH || '').split('/'), B = h.split('/'), to = d < 0 ? POS[h] || 0 : 0;
  // ro'yxatdagi qator ochilib, sahifa sarlavhasiga aylanadi (va orqaga)
  const ek = A[0] === 'learn' && B[0] === 'item' ? [B[1] + B[2], 1] : A[0] === 'item' && B[0] === 'learn' ? [A[1] + A[2], -1] : null, row = k => $(`.rw[data-k="${k}"] .b`), nm = (e, v) => { if (e) e.style.viewTransitionName = v; };
  const swap = () => { paint(); scrollTo(0, to); if (ek && vt) nm(ek[1] > 0 ? $('.itemhead h1') : row(ek[0]), 'card'); }; curH = h;
  if (KB && !first) { swap(); return; }   // klaviaturadan bosilganda kutish yo'q
  if (first || document.hidden || !VTOK) { const src = ek && (ek[1] > 0 ? row(ek[0]) : $('.itemhead h1')), y0 = src && !RM() ? src.getBoundingClientRect().top : null; swap(); const w = $('.wrap'), tg = y0 != null && (ek[1] > 0 ? $('.itemhead h1') : row(ek[0]));
    if (tg) { const y1 = tg.getBoundingClientRect().top; animTo(w, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 }); if (Math.abs(y1 - y0) < innerHeight) animTo(tg, [{ transform: `translateY(${y0 - y1}px)` }, { transform: 'none' }], { duration: 260 }); } else if (w) animTo(w, first || RM() || !d ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: `translateX(${d * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: first ? 160 : 220 }); return; }
  if (vt) vt.skipTransition(); root.dataset.dir = RM() || !d ? 'none' : d > 0 ? 'fwd' : 'back'; if (ek) nm(ek[1] > 0 ? row(ek[0]) : $('.itemhead h1'), 'card');
  const t = vt = document.startViewTransition(swap); t.ready.catch(noop); t.updateCallbackDone.catch(noop); t.finished.catch(noop).then(() => { if (vt !== t) return; vt = null; $$('.rw .b,.itemhead h1').forEach(e => e.style.viewTransitionName && nm(e, '')); }); }
addEventListener('scroll', () => { if (curH && curH === route().join('/') && !vt) POS[curH] = scrollY; }, { passive: true });
addEventListener('hashchange', () => { TTS.stop(); clearInterval(RUN.tick); Rec.kill(); SEL = null; LP = ''; spO = false; render(); });
/* bosilgan narsa (bilet, tugma) o'z joyidan kattalashib ekranni to'ldiradi; clip-path bo'lgani uchun sekin telefonda ham silliq */
function flood(el, t, done) { if (!el || !el.getBoundingClientRect || RM() || KB || $('.flood')) return done(); const r = el.getBoundingClientRect(), z = v => Math.max(0, Math.round(v)), d = document.createElement('div'); d.className = 'flood t' + t; d.style.background = 'var(--tone)'; document.body.append(d); buzz(12);
  animTo(d, [{ clipPath: `inset(${z(r.top)}px ${z(innerWidth - r.right)}px ${z(innerHeight - r.bottom)}px ${z(r.left)}px round 24px)` }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: 300, easing: EIO }).onfinish = () => { SKIP = () => d.remove(); done(); setTimeout(() => { SKIP = null; d.remove(); }, 600); }; }
function themeTo(b) { const run = () => { theme(); render(1); }; if (RM() || !b) return run(); const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)); if (!VTOK) { const o = root.dataset.theme, c = document.createElement('div'); theme(); const bg = getComputedStyle(root).getPropertyValue('--bg'), same = o === root.dataset.theme; root.dataset.theme = o; if (same) return run();
    $$('.veil').forEach(z => z.remove()); c.className = 'veil'; c.style.cssText = `position:fixed;inset:0;z-index:9;pointer-events:none;background:${bg}`; document.body.append(c); animTo(c, [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], { duration: 300 }).onfinish = () => { run(); animTo(c, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 }).onfinish = () => c.remove(); }; return; }
  if (vt) vt.skipTransition(); root.dataset.dir = 'theme';
  const t = vt = document.startViewTransition(run); t.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] }, { duration: 420, easing: EIO, pseudoElement: '::view-transition-new(root)' }), noop); t.finished.catch(noop).then(() => { if (vt === t) vt = null; }); }
let unlocked = false; // telefon ovozga faqat birinchi bosishdan keyin ruxsat beradi: shu bosishda jim fayl chalinadi
const SILENT = 'data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YRAAAAAAAAAAAAAAAAAAAAAAAAAA';
document.addEventListener('click', e => { if (!unlocked) { unlocked = true; const A = Clip.el(); A.src = SILENT; const p = A.play(); if (p) p.catch(() => { });
    if (isIOS && canTTS) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } }
  const b = e.target.closest('[data-a]'); if (!b) return; const f = act[b.dataset.a] || ACT[b.dataset.a]; if (f) { e.preventDefault(); f(b.dataset.v, b); } });
document.addEventListener('input', e => { const b = e.target.closest('[data-in]'); if (b && act[b.dataset.in]) act[b.dataset.in](b.value, b); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { TTS.stop(); if (Rec.live) Rec.stop(); } });
/* yodlangan deb belgilash: har doim qaytarish mumkin, qaytgan qator joyiga surilib keladi */
function setKnown(ks, on, msg) { const was = ks.filter(k => !!mem.known[k] !== on); was.forEach(k => { if (on) mem.known[k] = 1; else delete mem.known[k]; }); save(); render(1); if (!was.length) return;
  toast(msg, () => { was.forEach(k => { if (on) delete mem.known[k]; else mem.known[k] = 1; }); save(); render(1); was.slice(0, 12).forEach(k => { const e = $(`.rw[data-k="${k}"] .li`); if (e && !RM()) animTo(e, [{ transform: `translateX(${on ? 72 : -72}px)` }, { transform: 'none' }], { duration: 420 }); }); toast('Qaytarildi'); }); }
const ACT = {
  go: v => go(v), back: () => { const r = route(); if (r[0] === 'item') go('learn/' + r[1]); else if (r[0] === 'cards' || r[0] === 'quiz') go('learn/w'); else go('home'); },
  tog: v => { S[v] = !S[v]; save(); render(1); }, set: (v, b) => { const [k, x] = v.split('='); S[k] = isNaN(x) || x === '' ? x : +x; save(); if (k === 'theme') return themeTo(b); if (k === 'rate') spO = false; render(1); },
  inc: v => { const [k, d, a, b] = v.split(','); S[k] = clampN(S[k] + +d, +a, +b); save(); render(1); },
  know: (v, b) => { const on = !mem.known[v]; setKnown([v], on, on ? 'Yodlanganlarga qo‘shildi' : 'Yodlanganlardan olindi'); if (on) { burst(b, 10); buzz(10); } },
  undo: () => { const f = undoFn; undoFn = null; if (f) f(); }, hclick: (v, b) => { if (performance.now() - heldAt > 3000) act[b.dataset.hold](); },   // faqat ekran o'quvchi dastur uchun: u bosib tura olmaydi, xato bo'lsa "Qaytarish" bor
  say: (v, b) => { if (TTS.on && b.dataset.speaking) return TTS.stop(); const l = SAY[v]; if (!l) return; const S1 = $$(`[data-sent="${v}"]`); TTS.play(l, i => { b.removeAttribute('data-wait'); S1.forEach((e, k) => e.classList.toggle('say', k === i)); if (i < 0) b.removeAttribute('data-speaking'); else b.style.setProperty('--p', (i + 1) / l.length); }); b.style.setProperty('--p', 0); b.dataset.speaking = 1; b.dataset.wait = 1; },
  say1: v => { const [k, i] = v.split(':'), S1 = $$(`[data-sent="${k}"]`); TTS.play([SAY[k][+i]], j => S1.forEach((e, n) => e.classList.toggle('say', j === 0 && n === +i))); },
  chrome: () => { location.href = isAnd ? `intent://${location.host}${location.pathname}${location.hash}#Intent;scheme=https;package=com.android.chrome;end` : 'x-safari-' + location.href; }, link: () => copy(location.href.split('#')[0], 'Havola nusxalandi'),
  share: v => { const u = 'https://t.me/share/url?url=' + encodeURIComponent(location.href.split('#')[0]) + '&text=' + encodeURIComponent(v); window.open(u, '_blank'); }
};
let SAY = {};
async function copy(t, m) { try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } toast(m || 'Nusxalandi'); }

/* ================= Umumiy bo'laklar ================= */
const IND = '<i class="ind" aria-hidden="true"></i>', I2 = (a, b) => `<span class="ico2">${I(a)}${I(b)}</span>`, hang = s => /^[“"‘]/.test(s) ? ' class="hang"' : '';
const tabs = on => `<div class="fade" aria-hidden="true"></div><nav class="tabs" data-ind="tabs" aria-label="Asosiy menyu">${IND}${[['home', 'home', 'Bosh sahifa'], ['learn', 'book', 'O‘rganish'], ['exam', 'mic', 'Biletlar'], ['stats', 'chart', 'Natijalar']].map(([r, i, n]) => `<a href="#/${r}" class="${on === r ? 'on' : ''}" ${on === r ? 'aria-current="page"' : ''}>${I(i)}${n}</a>`).join('')}</nav>`;
const WV = `<span class="wv" aria-hidden="true">${'<i></i>'.repeat(24)}</span>`;
const bar = (t, x = '') => `<div class="top"><button class="ic" data-a="back" aria-label="Orqaga">${I('back')}</button><div class="t">${t}</div>${x}</div>`;
const plain = (t, x = '') => `<div class="head"><h1>${t}</h1><div>${x}<button class="ic" data-a="go" data-v="settings" aria-label="Sozlamalar">${I('gear')}</button></div></div>`;
const sw = (k, n, d) => `<div class="set"><div><div class="b">${n}</div>${d ? `<div class="mut sm">${d}</div>` : ''}</div><button class="sw" role="switch" aria-checked="${!!S[k]}" aria-label="${n}" data-a="tog" data-v="${k}"></button></div>`;
const seg = (k, opts, lab) => `<div class="seg" data-ind="${k}" role="group" aria-label="${lab || ''}">${IND}${opts.map(([v, n]) => `<button aria-pressed="${S[k] === v}" data-a="set" data-v="${k}=${v}">${n}</button>`).join('')}</div>`;
const num = (n, k, n0) => `<b class="num" data-n="${n}" data-nk="${k}"${n0 == null ? '' : ` data-n0="${n0}"`}>${n}</b>`;
const empty = (h, p, b = '') => `<div class="empty"><svg class="pic" viewBox="0 0 112 72" aria-hidden="true"><path d="M8 8h96v20a8 8 0 0 0 0 16v20H8V44a8 8 0 0 0 0-16z"/><path class="cutl" d="M78 12v48"/><path d="M24 28h38M24 42h24"/></svg><h2>${h}</h2><p class="mut">${p}</p>${b}</div>`;
const dots = (n, i, c) => `<div class="dots" role="img" aria-label="${i + 1}-topshiriq, jami ${n}">${Array.from({ length: n }, (_, k) => `<i class="${c(k)}"></i>`).join('')}</div>`;
const envNote = () => inApp ? `<div class="note"><b>Siz Telegram ichidagi oynadasiz.</b> Bu yerda mikrofon ishlamasligi mumkin. ${isIOS ? 'Pastdagi yoki yuqoridagi menyudan “Safari’da ochish”ni tanlang.' : 'Sahifani Chrome’da oching.'}<div class="row wrapf"><button class="btn small" data-a="chrome">${isIOS ? 'Safari’da ochish' : 'Chrome’da ochish'}</button><button class="btn small" data-a="link">${I('copy')}Havolani nusxalash</button></div></div>` : (!SR && !canRec) ? `<div class="note">Bu brauzerda ovoz yozib bo‘lmaydi. Android’da Chrome, iPhone’da Safari’dan foydalaning. Javoblarni yozib kiritsangiz ham bo‘ladi.</div>` : '';

/* ================= Bosh sahifa ================= */
let dealt = 0;
V.home = () => { const weak = Object.keys(mem.stat).filter(k => mem.stat[k].last < 70).length, s = mem.sess, left = s ? s.items.length - s.i : 0, done = tkDone(), deal = dealt ? '' : ' deal', vo = !VOICES.some(v => v.id === S.vo); dealt = 1;
  const F = s ? s.i : 0, O = [F, ...[0, 1, 2].filter(i => i !== F)], pg = (t, n, k, a, v, id) => `<button class="pg t${t}" data-a="go" data-v="${v}"><span class="row between"><span class="n">${n}</span><span class="mut">${num(k, id)} / ${a}</span></span><span class="bar"><i style="--w:${k ? Math.max(.045, k / a) : 0}"></i></span></button>`;
  return `<div class="wrap stack home"><div class="head"><p class="b">Xulq-atvor moliyasi</p><div><button class="ic" data-a="go" data-v="help" aria-label="Yordam">${I('help')}</button><button class="ic" data-a="go" data-v="settings" aria-label="Sozlamalar">${I('gear')}</button></div></div>${envNote()}
  <section class="hero"><div class="stack"><h1>${s ? 'Bilet chala qoldi' : 'Bilet torting'}</h1><p>${s ? `${s.v + 1}-variant, ${s.i + 1}-savolda to‘xtagansiz. Yana ${left} ta qoldi.` : `${NV} ta variantdan biri tushadi. Uch savolga ovozda javob bering, ball oling.`}</p></div>
  <div class="fan ticket${deal}" data-a="${s ? 'resume' : 'start'}"><div class="sh" aria-hidden="true">${[2, 1, 0].map(p => { const i = O[p]; return `<div class="tk p${p} t${QWX[i]}${p ? '' : ' f'}" data-k="tk${i}" data-spot><b class="num">${i + 1}</b><span>savol</span>${I('mic')}</div>`; }).join('')}</div></div>
  <div class="stack go"><button class="btn pri tk-go" data-mag data-a="${s ? 'resume' : 'start'}">${I('mic')}<span>${s ? 'Davom ettirish' : 'Bilet tortish'}</span></button><button class="quiet" data-a="${s ? 'start' : 'go'}" data-v="${s ? '' : 'exam'}">${s ? 'Yangi bilet tortish' : 'Variantni o‘zim tanlayman'}</button></div></section>
  ${vo || weak ? `<section>${vo ? `<button class="lk" data-a="go" data-v="voices"><span class="im">${I('vol')}</span><span class="grow"><span class="b">O‘zingizga yoqqan ovozni tanlang</span><span class="mut sm" style="display:block">${VOICES.length} ta ovoz bor, avval eshitib ko‘ring</span></span>${I('next')}</button>` : ''}${weak ? `<button class="lk" data-a="weak"><span class="im">${I('redo')}</span><span class="grow"><span class="b">Xatolar ustida ishlash</span><span class="mut sm" style="display:block">${weak} ta savol va atamada ball 70 dan past</span></span>${I('next')}</button>` : ''}</section>` : ''}
  <section><h2>Tayyorgarlik</h2>${pg('q', 'Yodlangan savollar', knownN('q'), T.q.L.length, 'learn/q', 'kq')}${pg('w', 'Yodlangan atamalar', knownN('w'), T.w.L.length, 'learn/w', 'kw')}${pg('x', 'Topshirilgan biletlar', done, NV, 'exam', 'kt')}</section>
  </div>${tabs('home')}`; };
/* tortilgan biletning rangi butun ekranni egallaydi va ustida birinchi savol paydo bo'ladi */
const draw = () => { const L = DATA.V.map((_, i) => i), un = L.filter(i => !mem.tk[i]), P = S.fresh && un.length ? un : L; return P[rnd(P.length)]; };
const startV = (v, el) => { const items = DATA.V[v].map(id => ({ t: 'q', id })); flood(el, 'q', () => startRun(items, 'exam', v)); };
ACT.start = (v, b) => startV(draw(), $('.tk.f') || b);
ACT.resume = (v, b) => { const s = mem.sess; if (!s) return; flood($('.tk.f') || b, QWX[s.i % 3], () => { Object.assign(RUN, s, { st: 'ask' }); go('run'); }); };
ACT.weak = () => { const L = Object.entries(mem.stat).filter(([, s]) => s.last < 70).sort((a, b) => a[1].last - b[1].last).slice(0, 10).map(([k]) => ({ t: k[0], id: +k.slice(1) })); if (!L.length) return toast('Hozircha xato yo‘q'); startRun(L, 'weak'); };

/* ================= O'rganish ================= */
const LF = { q: { s: '', f: 'all', top: '', o: 'n' }, w: { s: '', f: 'all', top: '', o: 'n' } }, SORTS = { n: 'Raqami bo‘yicha', a: 'Alifbo bo‘yicha', s: 'Past ball oldin' };
let SEL = null, LP = '', spO = false; const nrm = z => z.toLowerCase().replace(/[‘’ʻʼ`]/g, "'");
const mk = (z, s) => { const i = s ? nrm(z).indexOf(s) : -1; return i < 0 ? esc(z) : esc(z.slice(0, i)) + '<mark>' + esc(z.slice(i, i + s.length)) + '</mark>' + esc(z.slice(i + s.length)); };
function listOf(t) { const F = LF[t], s = nrm(F.s.trim()); const L = T[t].L.filter(x => { const k = uid(t, x.id); if (F.f === 'new' && mem.known[k]) return false; if (F.f === 'known' && !mem.known[k]) return false; if (F.f === 'weak' && !isWeak(t, x.id)) return false; if (F.top && topicOf(t, x.id) !== F.top) return false; return !s || nrm(x.q + ' ' + sub(t, x)).includes(s) || String(x.id + 1) === s; });
  if (F.o === 'a') L.sort((a, b) => a.q.replace(/^\W+/, '').localeCompare(b.q.replace(/^\W+/, ''), 'uz')); if (F.o === 's') { const z = x => { const r = mem.stat[uid(t, x.id)]; return r ? r.last : 999; }; L.sort((a, b) => z(a) - z(b) || a.id - b.id); } return L; }
function listHtml(t, L) { const s = nrm(LF[t].s.trim()); if (!L.length) return empty(LF[t].f === 'known' ? 'Hali yodlangani yo‘q' : LF[t].f === 'weak' ? 'Xato qilingani yo‘q' : 'Hech narsa topilmadi', LF[t].f === 'known' ? 'Ro‘yxatdagi qatorni o‘ngga suring, u shu yerda paydo bo‘ladi.' : LF[t].f === 'weak' ? 'Ball 70 dan past bo‘lganlar shu yerga tushadi.' : 'Boshqa so‘z bilan qidiring yoki filtrni olib tashlang.', '<button class="btn small" data-a="clrf">Hammasini ko‘rsatish</button>');
  return `<div class="list">${L.map(x => { const k = uid(t, x.id), st = mem.stat[k], kn = mem.known[k], on = SEL && SEL.includes(k); return `<div class="rw" data-k="${k}"><span class="sa r" aria-hidden="true">${I(kn ? 'undo' : 'ok')}${kn ? 'Olib tashlash' : 'Yodladim'}</span><span class="sa l" aria-hidden="true">Mashq${I('mic')}</span><button class="li" data-a="open" data-v="${t}/${x.id}"${SEL ? ` aria-pressed="${!!on}" data-nosw="1"` : ''}>${SEL ? `<span class="pick">${I('ok')}</span>` : `<span class="no">${x.id + 1}</span>`}<span class="grow"><span class="b">${mk(x.q, s)}</span><small${t === 'w' ? ' lang="en"' : ''}>${mk(sub(t, x), s)}</small></span>${st ? `<span class="sc c${Engine.grade(st.last).g}" style="color:var(--c)" title="Oxirgi ball">${st.last}</span>` : ''}${kn ? `<span class="kn" role="img" aria-label="Yodlangan">${I('ok')}</span>` : ''}</button></div>`; }).join('')}</div>`; }
V.learn = (t = 'q') => { if (!T[t]) t = 'q'; const F = LF[t], L = listOf(t), nf = (F.f !== 'all') + !!F.top;
  act.pan = v => { LP = LP === v ? '' : v; render(1); }; act.f = v => { F.f = v; render(1); }; act.top = v => { F.top = F.top === v ? '' : v; render(1); }; act.o = v => { F.o = v; LP = ''; render(1); }; act.q = v => { F.s = v; render(1); };
  act.clr = () => { F.s = ''; const i = $('#srch'); i.value = ''; i.focus(); render(1); }; act.clrf = () => { Object.assign(F, { s: '', f: 'all', top: '' }); $('#srch').value = ''; render(1); };
  act.open = v => { if (!SEL) return go('item/' + v); const k = v.replace('/', ''); SEL = SEL.includes(k) ? SEL.filter(z => z !== k) : [...SEL, k]; buzz(6); render(1); };
  act.press = k => { SEL = SEL || []; if (!SEL.includes(k)) SEL.push(k); LP = ''; render(1); }; act.sel = () => { SEL = SEL ? null : []; LP = ''; render(1); };
  act.swipe = (k, s, w) => { if (s < 0) return startRun([{ t: k[0], id: +k.slice(1) }], 'one'); const on = !mem.known[k]; if (on) burst(w.querySelector('.sa.r svg'), 8); setKnown([k], on, on ? 'Yodlanganlarga qo‘shildi' : 'Yodlanganlardan olindi'); };
  act.selrun = () => { const L = SEL.map(k => ({ t: k[0], id: +k.slice(1) })); startRun(L, 'many'); }; act.selkn = () => { const ks = SEL; SEL = null; setKnown(ks, true, `${ks.length} tasi yodlanganlarga qo‘shildi`); };
  if (!S.peek && matchMedia('(pointer:coarse)').matches && L.length && !RM()) { S.peek = 1; save(); setTimeout(() => { const w = $('.rw'); if (!w || G) return; w.dataset.sw = 'r'; animTo(w.querySelector('.li'), [{ transform: 'none' }, { transform: 'translateX(76px)', offset: .4 }, { transform: 'translateX(76px)', offset: .65 }, { transform: 'none' }], { duration: 1300, easing: 'ease-in-out' }).onfinish = () => { delete w.dataset.sw; }; }, 700); }
  tone(t); const chip = (a, v, n, on) => `<button class="chip" aria-pressed="${on}" data-a="${a}" data-v="${v}">${n}</button>`;
  return `<div class="wrap stack"><div class="band stack t" style="padding-top:calc(20px + env(safe-area-inset-top))"><h1 class="vh">O‘rganish</h1><div class="seg big" data-ind="learn" role="group" aria-label="Bo‘lim">${IND}${['q', 'w'].map(k => `<button aria-pressed="${k === t}" data-a="go" data-v="learn/${k}">${T[k].n}</button>`).join('')}</div>
  <div style="margin-top:8px"><div class="row"><div class="srch${F.s ? ' f' : ''}">${I('find')}<input id="srch" class="field" type="search" enterkeyhint="search" autocomplete="off" placeholder="So‘z yoki raqam" aria-label="Savol matni yoki raqami bo‘yicha qidirish" data-in="q" value="${esc(F.s)}"><button class="ic" data-a="clr" aria-label="Qidiruvni tozalash">${I('no')}</button></div><button class="tool" data-a="pan" data-v="f" aria-expanded="${LP === 'f'}" aria-label="Filtr va tartib">${I('filter')}${nf ? `<span class="dot">${nf}</span>` : ''}</button><button class="tool" data-a="sel" aria-pressed="${!!SEL}" aria-label="Bir nechtasini tanlash">${I('pick')}</button></div>
  <div class="xp${LP === 'f' ? ' o' : ''}"><div class="stack t"><p class="b" style="padding-top:20px">Ko‘rsatish</p><div class="chips">${[['all', 'Hammasi'], ['new', 'Yodlanmagan'], ['known', 'Yodlangan'], ['weak', 'Xato qilingan']].map(([v, n]) => chip('f', v, n, F.f === v)).join('')}</div>${TOP[t].length ? `<p class="b">Mavzu</p><div class="chips">${TOP[t].map(n => chip('top', n, n, F.top === n)).join('')}</div>` : ''}<p class="b">Tartib</p><div class="chips">${Object.entries(SORTS).map(([v, n]) => chip('o', v, n, F.o === v)).join('')}</div></div></div></div></div>
  ${t === 'w' ? `<div class="two"><button class="btn" data-a="go" data-v="cards">${I('cards')}Kartochkalar</button><button class="btn" data-a="go" data-v="quiz">${I('ok')}Tezkor test</button></div>` : ''}
  <div class="stack t" id="lst"><p class="mut sm" aria-live="polite">${F.s || nf ? `${L.length} ta topildi` : `Jami ${L.length} ta`}</p>${listHtml(t, L)}</div></div>${SEL && SEL.length ? '<div class="fade" aria-hidden="true"></div>' : tabs('learn')}
  <div class="dock sel${SEL && SEL.length ? '' : ' off'}" role="toolbar" aria-label="Tanlanganlar"><span class="stk" aria-hidden="true">${SEL ? SEL.slice(-3).map((k, i) => `<i data-k="s${k}" style="--i:${i}">${+k.slice(1) + 1}</i>`).join('') : ''}</span><span class="b" style="white-space:nowrap" aria-live="polite">${SEL ? SEL.length : 0} ta</span><button class="db" data-a="selkn">Yodladim</button><button class="db hi" data-a="selrun">${I('mic')}<span>Mashq</span></button></div>`; };

const sents = (k, A) => { SAY[k] = A; return A.map((e, i) => `<button data-a="say1" data-v="${k}:${i}" class="sent" data-sent="${k}"><div class="e"><div${hang(e)}>${esc(e)}</div></div></button>`).join(''); };
const sayBtn = (k, n = 'Tinglash', c = '') => `<button class="btn ${c}" data-a="say" data-v="${k}">${I2('vol', 'stop')}<span>${n}</span></button>`;
/* Manbalar: avval xalqaro (havolasi bilan), keyin darslik va ma'ruza */
const srcHtml = L => { const own = [], ext = []; L.forEach(c => { let m; if ((m = c.match(/^d(\d+)-(\d+)$/))) own.push(`darslik, ${m[1]}–${m[2]}-betlardagi bo‘lim`); else if ((m = c.match(/^m(\d+)$/))) own.push(`${m[1]}-ma’ruza`); else if (c === 'u') own.push('umumiy moliya bilimi (darslikda bu mavzu yo‘q)'); else ext.push(DATA.SRC[c]); });
  return `<section class="card"><details class="srcs"><summary>Manbalar${ext.length ? ` (${ext.length + own.length})` : ''}${I('down')}</summary><div class="stack t">${ext.map(([s, f, u]) => `<a class="src" href="${esc(u)}" target="_blank" rel="noopener"><span class="b">${esc(s)}</span><span class="mut sm">${esc(f)}</span></a>`).join('')}${own.length ? `<p class="mut sm">Fan materiallari: ${own.join('; ')}.</p>` : ''}</div></details></section>`; };
let hideA = false;
V.item = (t, id) => { id = +id; if (!T[t] || !it(t, id)) return V.learn(); const x = it(t, id), k = uid(t, id), kn = mem.known[k], L = T[t].L; SAY = {};
  act.hide = () => { hideA = !hideA; render(1); }; act.prac = (v, b) => flood(b, t, () => startRun([{ t, id }], 'one')); const tv = t === 'q' ? DATA.V.findIndex(v => v.includes(id)) : -1;
  SAY.ask = [asked(x)]; const M = x.k.filter(k => k.m === '!'), N = x.k.filter(k => k.m === '.');
  tone(t); return `<div class="wrap stack">${bar(`${T[t].one} ${id + 1} / ${L.length}`, `<button class="ic" ${id ? '' : 'disabled'} data-a="go" data-v="item/${t}/${Math.max(0, id - 1)}" aria-label="Oldingisi">${I('back')}</button><button class="ic" ${id < L.length - 1 ? '' : 'disabled'} data-a="go" data-v="item/${t}/${Math.min(L.length - 1, id + 1)}" aria-label="Keyingisi">${I('next')}</button>`)}
  <header class="band itemhead stack t${big(x)}"><h1${hang(x.q)}>${esc(x.q)}</h1><p class="mut"${t === 'w' ? ' lang="en"' : ''}>${esc(sub(t, x))}${tv >= 0 ? `, ${tv + 1}-variant` : ''}</p><div class="row wrapf" style="margin-top:8px"><button class="btn small" data-a="say" data-v="ask">${I2('vol', 'stop')}<span>${T[t].one}</span></button><button class="btn small ${kn ? 'pri' : ''}" data-a="know" data-v="${k}" aria-pressed="${!!kn}">${I('ok')}${kn ? 'Yodlangan' : 'Yodladim'}</button></div></header>
  <section class="card ${hideA ? 'hideen' : ''}"><h2>${t === 'q' ? 'Namunaviy javob' : 'Ma’nosi va misoli'}</h2>${sents('ans', x.a)}</section>
  <section class="card"><h2>Asosiy fikrlar</h2><div class="keys">${M.map(z => `<span class="key main">${esc(z.l)}</span>`).join('')}</div>${N.length ? `<p class="b" style="margin:20px 0 12px">Ball oshiradigan fikrlar</p><div class="keys">${N.map(z => `<span class="key">${esc(z.l)}</span>`).join('')}</div>` : ''}<p class="mut sm" style="margin-top:16px">${t === 'q' ? 'Asosiy fikrlarni albatta ayting, qolganlaridan 2–3 tasi yetarli. O‘z so‘zingiz bilan, to‘liq gapda gapiring.' : 'Ma’nosini bir-ikki gapda ayting va misol keltiring.'}</p></section>${srcHtml(x.s)}</div>
  <div class="fade" aria-hidden="true"></div><div class="dock itm" role="toolbar" aria-label="Mashq"><button class="db" data-a="say" data-v="ans" aria-label="Javobni tinglash">${I2('vol', 'stop')}</button><button class="db" data-a="hide" aria-pressed="${hideA}">${I('eye')}<span>${hideA ? 'Ko‘rsatish' : 'Yashirish'}</span></button><button class="db hi" data-a="prac" aria-label="Ovozda javob berish">${I('mic')}<span>Javob</span></button></div>`; };

/* ================= Kartochka va test ================= */
const gloss = x => x.k.filter(k => k.m === '!').map(k => k.l).join('. ');
let CD = null;
V.cards = () => { tone('w', 1); if (!CD) { const L = shuffle(DATA.W.filter(x => !mem.known['w' + x.id])); CD = { L: L.length ? L : shuffle(DATA.W), i: 0, back: false }; }
  const c = CD, x = c.L[c.i]; if (!x) { act.again = () => { CD = null; render(); }; return `<div class="wrap run">${bar('Kartochkalar')}<div class="card">${empty('Hamma kartochka ko‘rildi', 'Bilmaganlaringiz keyingi safar yana chiqadi.', '<button class="btn small pri" data-a="again">Qaytadan boshlash</button>')}</div></div>`; }
  SAY = { c: x.a }; act.flip = () => { c.back = !c.back; render(1); }; act.nope = () => { c.L.push(x); c.i++; c.back = false; TTS.stop(); render(1); };
  act.yes = () => { const k = 'w' + x.id, i = c.i; mem.known[k] = 1; save(); c.i++; c.back = false; TTS.stop(); render(1); toast('Yodlanganlarga qo‘shildi', () => { delete mem.known[k]; save(); if (CD === c) { c.i = i; render(1); const f = $('.fc-in'); if (f && !RM()) animTo(f, [{ transform: `translateX(${innerWidth}px) rotate(14deg)` }, { transform: 'none' }], { duration: 380 }); } toast('Qaytarildi'); }); }; act.toss = s => s > 0 ? act.yes() : act.nope();
  return `<div class="wrap run">${bar(`Kartochka ${c.i + 1} / ${c.L.length}`)}<div class="fc${c.back ? ' k' : ''}" data-k="c${c.i}" data-l=""><span class="fl" aria-hidden="true"></span><div class="fc-in"><div class="fc-f" data-a="flip"${c.back ? ' aria-hidden="true"' : ''}><span class="big">${esc(x.q)}</span><span lang="en" style="color:#5a5a66">${esc(x.e)}</span><span class="sm" style="color:#5a5a66">Ma’nosini ayting, keyin bosib tekshiring</span></div><div class="fc-f" data-a="flip"${c.back ? '' : ' aria-hidden="true"'}><span class="disp" style="font-size:30px;line-height:1.05">${esc(x.q)}</span>${x.a.slice(0, 3).map((s, i) => `<span${i ? ' class="mut sm"' : ' style="font-weight:540"'}>${esc(s)}</span>`).join('')}</div></div></div>
  <div class="stack t">${c.back ? `<div class="two"><button class="btn" data-a="nope">${I('redo')}Takror</button><button class="btn pri" data-a="yes">${I('ok')}Bilaman</button></div>` : `<button class="btn pri" data-a="flip">${I('eye')}Javobni ko‘rish</button>`}${sayBtn('c')}<p class="mut sm" style="text-align:center">O‘ngga suring: bilaman. Chapga: takror.</p></div></div>`; };
let QZ = null;
/* ta'rifda atamaning o'zi uchrasa, "bu qaysi atama?" savoli javobni aytib qo'yadi: bunday atama faqat teskari yo'nalishda so'raladi */
const leaks = x => { const W = Engine.tokens(x.q).W.map(t => t.s.slice(0, 5)).filter(s => s.length > 3); return Engine.tokens(gloss(x)).W.some(t => W.includes(t.s.slice(0, 5))); };
V.quiz = () => { tone('w', 1); if (!QZ) { const weak = DATA.W.filter(x => !mem.known['w' + x.id]), src = shuffle(weak.length >= 10 ? weak : DATA.W).slice(0, 10); QZ = { i: 0, ok: 0, R: [], L: src.map(x => { const near = shuffle(DATA.W.filter(y => y.id !== x.id && Math.abs(y.id - x.id) < 12)).slice(0, 3); return { x, o: shuffle([x, ...near]), dir: leaks(x) ? 0 : rnd(2) }; }), pick: null }; }
  const z = QZ, c = z.L[z.i]; if (!c) { act.again = () => { QZ = null; render(); }; return `<div class="wrap run">${bar('Tezkor test')}<div class="card stack"><h1>${num(z.ok, 'qz', 0)} / ${z.L.length} to‘g‘ri</h1><p class="mut">${z.ok >= 9 ? 'Ajoyib natija.' : 'Xato qilgan atamalaringizni kartochkalarda takrorlang.'}</p><button class="btn pri" data-a="again">Yangi test</button><button class="btn" data-a="go" data-v="learn/w">Atamalarga qaytish</button></div></div>`; }
  act.o = (v, b) => { if (z.pick != null) return; z.pick = +v; const ok = +v === c.x.id; z.R[z.i] = ok; if (ok) z.ok++; beep(ok ? 'good' : 'bad'); buzz(ok ? 10 : 30); render(1); if (ok) burst(b, 10); else if (!RM()) b.classList.add('shake'); }; act.nx = () => { z.i++; z.pick = null; render(0, 1); }; const f = y => c.dir ? y.q : gloss(y);
  return `<div class="wrap run">${bar(dots(z.L.length, z.i, k => k === z.i && z.pick == null ? 'a' : k in z.R ? (z.R[k] ? 'c5' : 'c2') : ''), `<span class="sm b tn" style="padding:0 12px">${z.i + 1}/${z.L.length}</span>`)}<div class="stack t"><div class="ask${c.dir ? ' lg' : ''}">${esc(c.dir ? gloss(c.x) : c.x.q)}</div><p class="mut">${c.dir ? 'Bu qaysi atama?' : 'Bu atama nimani anglatadi?'}</p></div><div class="push"></div><div class="stack t opts${z.pick != null ? ' d' : ''}">${c.o.map(y => `<button class="opt ${z.pick == null ? '' : y.id === c.x.id ? 'r' : y.id === z.pick ? 'f' : ''}" data-a="o" data-v="${y.id}">${esc(f(y))}</button>`).join('')}</div>
  ${z.pick != null ? `<div style="background:rgba(255,255,255,.62);border-radius:20px;padding:16px 20px;animation:up 240ms var(--ease)"><p class="b">${esc(c.x.q)}</p><p style="margin-top:8px">${esc(c.x.a[0])}</p></div><button class="btn pri" data-a="nx">Keyingisi</button>` : ''}</div>`; };

/* ================= Biletlar ================= */
V.exam = () => { act.tk = (v, b) => startV(+v, b); const done = tkDone(), vs = Object.values(mem.tk), good = vs.filter(s => s >= 60).length;
  return `<div class="wrap stack">${plain('Biletlar')}${envNote()}<section class="stack t" style="margin-top:-16px"><p class="mut">Har variantda 3 ta savol bor. ${done ? `${done} tasini topshirdingiz, ${good} tasida ball 60 va undan yuqori.` : 'Raqamni bosing yoki tasodifiy bilet torting.'}</p>
  <button class="btn pri" style="min-height:64px;font-size:19px" data-mag data-a="start">${I('mic')}Tasodifiy bilet</button></section>
  <section class="stack t"><h2>${NV} ta variant</h2><div class="vars">${DATA.V.map((_, i) => { const s = mem.tk[i], on = mem.sess && mem.sess.v === i; return `<button class="var${s == null ? '' : ' c' + Engine.grade(s).g}${on ? ' on' : ''}" data-a="tk" data-v="${i}" aria-label="${i + 1}-variant${s == null ? '' : `, oxirgi ball ${s}`}">${i + 1}${s == null ? '' : `<small>${s}</small>`}</button>`; }).join('')}</div></section>
  <section class="stack t"><h2>Har bir savolga vaqt</h2>${seg('timer', [[0, 'Cheksiz'], [60, '1 daq'], [120, '2 daq'], [180, '3 daq']], 'Taymer')}</section><section class="stack t"><h2>Natija qachon chiqsin</h2>${seg('fb', [['now', 'Har javobdan keyin'], ['end', 'Oxirida']], 'Natija')}</section>
  <section class="grp">${sw('fresh', 'Topshirilmagan biletlar oldin', 'Tasodifiy bilet hali yechilmagan variantlardan tushadi')}${sw('speak', 'Savolni ovozda o‘qish', 'Imtihondagidek savol eshittiriladi')}${sw('readAns', 'Namunaviy javobni o‘zi o‘qisin', 'Natijadan keyin eshittiriladi')}</section></div>${tabs('exam')}`; };

/* ================= Javob berish jarayoni ================= */
const RUN = { items: [], i: 0, res: [], mode: 'exam', st: 'ask', tick: 0 };
function startRun(items, mode, v) { if (!items.length) return toast('Kamida bitta savol tanlang'); Object.assign(RUN, { items, i: 0, res: [], mode, v, st: 'ask', from: location.hash, t0: Date.now() }); lastKey = ''; keep(); go('run'); }
function keep() { if (RUN.mode === 'exam' && RUN.items.length) { mem.sess = { items: RUN.items, i: RUN.i, res: RUN.res.map(slim), mode: 'exam', v: RUN.v, t0: RUN.t0 }; save(); } }
const slim = r => r && ({ score: r.score, text: r.text, self: r.self, skip: r.skip, saidL: r.saidL });
const cur = () => { const c = RUN.items[RUN.i]; return { c, x: it(c.t, c.id) }; };
const limit = t => S.timer * (t === 'w' ? .5 : 1);
const defMode = () => { const ok = { auto: !!SR, audio: canRec, text: true }; if (S.mode && ok[S.mode]) return S.mode; if (!SR || isIOS) return canRec ? 'audio' : 'text'; return 'auto'; };
let ANS = { mode: 'auto', err: '' }, lastKey = '';
const micSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>', leftTx = s => s <= 15 ? `${Math.max(0, Math.ceil(s))} soniya qoldi` : mmss(s);
V.run = () => { if (!RUN.items.length) { if (mem.sess) Object.assign(RUN, mem.sess, { st: 'ask' }); else { setTimeout(() => go('home')); return ''; } }
  const { c, x } = cur(), tn = toneAt(c, RUN.i, RUN.mode), key = RUN.i + ':' + c.t + c.id, fresh = lastKey !== key + RUN.st; lastKey = key + RUN.st; SAY = {}; tone(tn, 1);
  act.quit = () => { Rec.kill(); TTS.stop(); clearInterval(RUN.tick); keep(); const f = RUN.from; if (RUN.mode !== 'exam' && f && !/run/.test(f)) location.hash = f; else go('home'); }; act.back = act.quit;
  const head = `<div class="top"><button class="ic" data-a="quit" aria-label="Chiqish">${I('no')}</button>${RUN.items.length > 1 ? `${dots(RUN.items.length, RUN.i, i => { const r = RUN.res[i]; return i === RUN.i ? 'a' : r ? (S.fb === 'end' && RUN.mode === 'exam' ? 'a' : 'c' + Engine.grade(r.score).g) : ''; })}<span class="sm b tn" style="padding-left:8px;white-space:nowrap">${RUN.mode === 'exam' ? `${RUN.v + 1}-variant` : `${RUN.i + 1}/${RUN.items.length}`}</span>` : '<div class="t">Mashq</div>'}<button class="ic" data-a="go" data-v="settings" aria-label="Sozlamalar">${I('gear')}</button></div>`;
  if (RUN.st === 'res') return `<div class="wrap run">${head}${resultHtml(RUN.res[RUN.i], c, x, false)}</div>`;
  if (RUN.st === 'self') return `<div class="wrap run">${head}${selfHtml(c, x, tn)}</div>`;
  if (fresh) { ANS = { mode: defMode(), err: '', left: limit(c.t), draft: '' }; clearInterval(RUN.tick); }
  SAY.ask = [asked(x)];
  if (fresh && S.speak) { const q = SAY.ask, k = lastKey; setTimeout(() => { if (route()[0] === 'run' && lastKey === k && !Rec.live) TTS.play(q); }, 250); }
  act.mode = v => { ANS.mode = v; ANS.err = ''; S.mode = v; save(); Rec.kill(); clearInterval(RUN.tick); render(1); };
  const need = c.t === 'q' ? 45 : 14, wc = v => { const n = v.trim() ? v.trim().split(/\s+/).length : 0; return !n ? 'Javobingizni yozing' : n < need ? `${n} so‘z. To‘liq javob kamida ${need} so‘z bo‘ladi` : `${n} so‘z. Hajmi yetarli`; };
  act.cnt = v => { ANS.draft = v; $('#wc').textContent = wc(v); };
  act.rec = () => { if (!Rec.live) return record(c, x); Rec.stop(); const l = $('#ml'), b = $('#mic'); if (!Rec.done && l) { l.textContent = 'Tekshirilmoqda…'; b.classList.remove('on'); } }; act.sub = () => { const a = $('#ta'), v = a.value.trim(); if (!v) { a.classList.remove('shake'); a.offsetWidth; a.classList.add('shake'); a.focus(); buzz(30); return toast('Avval javobingizni yozing'); } judge({ text: v }); };
  act.skip = () => { judge({ text: '', skip: true }); };
  const m = ANS.mode, modes = [['auto', 'Avtomatik', !!SR], ['audio', 'Ovoz yozish', canRec], ['text', 'Yozish', true]].filter(z => z[2]);
  const other = (v, cl) => { const z = modes.find(z => z[0] === v); return z ? `<button class="side ${cl}" data-a="mode" data-v="${v}">${I(v === 'text' ? 'key' : v === 'audio' ? 'rec' : 'mic')}${z[1]}</button>` : ''; };
  return `<div class="wrap run dk${ENT ? ' enter' : ''}">${head}<div class="stack t"><p class="b">${RUN.mode === 'exam' ? `${RUN.i + 1}-savol` : `${T[c.t].one} ${c.id + 1}`}</p><div class="ask${big(x)}"><div${hang(x.q)}>${esc(asked(x))}</div></div>${c.t === 'w' ? '<p class="mut">Ma’nosini ayting va misol keltiring.</p>' : ''}
  ${`<div class="row wrapf"><button class="btn small" data-a="say" data-v="ask">${I2('vol', 'stop')}<span>Qayta eshitish</span></button>${S.timer ? `<span class="timer grow" id="tm" style="text-align:right" role="timer">${mmss(ANS.left)}</span>` : ''}</div>`}</div>
  ${ANS.err ? `<div class="note bad" style="background:#fff;animation:up 240ms var(--ease)">${ERR[ANS.err]}</div>` : ''}<div class="push"></div>
  <section class="deck st">${m === 'text' ? `<textarea id="ta" class="field" data-in="cnt" placeholder="Javobni o‘z so‘zingiz bilan yozing" aria-label="Javob">${esc(ANS.draft || '')}</textarea><p class="sm" id="wc" aria-live="polite">${wc(ANS.draft || '')}</p><button class="btn pri" data-a="sub">Tekshirish</button>${modes.length > 1 ? `<button class="btn" data-a="mode" data-v="${isIOS && canRec ? 'audio' : modes[0][0]}">${I('mic')}Ovozda javob berish</button>` : ''}` :
      `<div class="live" id="lv" hidden></div><div class="spk">${other('text', 'l')}<button class="mic" id="mic" data-mag data-a="rec" aria-label="Gapirishni boshlash">${WV}${micSvg}</button>${other(m === 'auto' ? 'audio' : 'auto', 'r')}</div><p class="b" id="ml">Bosing va javob bering</p>${m === 'audio' ? '<p class="sm">Ovozingiz yoziladi. Keyin eshitib, aytgan fikrlaringizni belgilaysiz.</p>' : ''}`}
  <button class="quiet" data-a="skip">Bilmayman, javobni ko‘rsat</button></section></div>`; };
const mmss = s => { s = Math.max(0, Math.ceil(s)); return `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; };
function micUi(on, label) { const b = $('#mic'); if (!b) return; b.classList.toggle('on', on); b.setAttribute('aria-label', on ? 'To‘xtatish' : 'Gapirishni boshlash'); $('#ml').textContent = label; const l = $('#lv'); l.hidden = !on; if (on) { l.innerHTML = `<span style="opacity:.8">${ANS.mode === 'auto' ? 'Tinglayapman…' : 'Yozilyapti…'}</span>`; buzz(12); meter(Rec.st); } }
function record(c, x) { ANS.err = ''; $$('.note.bad').forEach(n => n.remove());
  Rec.start({ mode: ANS.mode, lang: 'uz-UZ', onstart() { micUi(true, 'Tugatgach, bosing'); clearInterval(RUN.tick); const t0 = Date.now(), L = limit(c.t); RUN.tick = setInterval(() => { const s = (Date.now() - t0) / 1000; if (S.timer) { const el = $('#tm'), left = L - s; if (el) { el.textContent = leftTx(left); el.classList.toggle('low', left <= 15); } if (left <= 0) { clearInterval(RUN.tick); Rec.stop(); } } else { const m = $('#ml'); if (m && Rec.live) m.textContent = `Tugatgach, bosing · ${mmss(s)}`; } }, 500); },
    ontext(t) { const l = $('#lv'); if (l) { l.textContent = t; l.scrollTop = 1e6; } },
    onerr(code) { clearInterval(RUN.tick); ANS.err = code; if (code === 'lang' || code === 'other') { ANS.mode = canRec ? 'audio' : 'text'; if (code === 'lang') { S.mode = ANS.mode; save(); } } render(1); },
    ondone(r) { clearInterval(RUN.tick); if (ANS.mode === 'audio') { RUN.audio = r.url; RUN.st = 'self'; render(); } else judge(r); } }); }
/* o'zi tekshirish */
function selfHtml(c, x, tn) { const id = RUN.i + c.t + c.id, R = RUN.selfR = RUN.selfR && RUN.selfR.key === id ? RUN.selfR : { key: id, on: {} };
  const L = x.k.map((k, i) => [i, k]).filter(([, k]) => k.m !== '+').sort((a, b) => (b[1].m === '!') - (a[1].m === '!')); SAY.ans = x.a;
  act.t = v => { R.on[v] = !R.on[v]; render(1); }; act.all = () => { L.forEach(([i]) => R.on[i] = true); render(1); };
  act.done = () => setRes({ self: true, score: Engine.self(x, i => !!R.on[i]), text: '', audio: RUN.audio, on: L.filter(([i]) => R.on[i]).map(([i]) => i) });
  tone(tn); return `<header class="band stack t"><h1>O‘zingizni tekshiring</h1><p class="mut">Ovozingizni eshiting va aytgan fikrlaringizni belgilang.</p>${RUN.audio ? `<audio controls src="${RUN.audio}" aria-label="Sizning ovozingiz"></audio>` : ''}</header>
  <div class="list">${L.map(([i, k]) => `<div class="rw"><button class="li" data-nosw="1" data-a="t" data-v="${i}" aria-pressed="${!!R.on[i]}"><span class="pick">${I('ok')}</span><span class="grow"><span class="b">${esc(k.l)}</span>${k.m === '!' ? '<small>Asosiy fikr</small>' : ''}</span></button></div>`).join('')}</div><div class="push"></div>
  <div class="act two"><button class="btn" data-a="all">Hammasi</button><button class="btn pri" data-a="done">Ballni ko‘rish</button></div>`; }
function judge(r) { TTS.stop(); clearInterval(RUN.tick); const { x } = cur(), ev = t => Engine.evaluate(x, t), e = r.segs && r.segs.length ? Engine.pick(r.segs, ev) : ev(r.text); e.text = r.segs && r.segs.length ? e.words.join(' ') : r.text; e.voice = !!r.segs; e.audio = r.url; e.skip = r.skip; setRes(e); }
function setRes(e) { RUN.res[RUN.i] = e; RUN.selfR = null; const c = RUN.items[RUN.i], k = uid(c.t, c.id), s = mem.stat[k] || { n: 0, best: 0 }; mem.stat[k] = { n: s.n + 1, last: e.score, best: Math.max(s.best, e.score) }; keep(); save();
  if (RUN.mode === 'exam' && S.fb === 'end') return nextItem(); beep(e.score >= 70 ? 'good' : 'bad'); RUN.st = 'res'; render(0, 1); if (e.score >= 70) setTimeout(() => { if (RUN.st === 'res') burst($('.ring'), e.score >= 90 ? 28 : 14); }, 650); if (S.readAns) setTimeout(() => RUN.st === 'res' && SAY.ans && TTS.play(SAY.ans, i => $$('[data-sent="ans"]').forEach((n, k) => n.classList.toggle('say', k === i))), 700); }
function nextItem() { TTS.stop(); Rec.kill(); if (RUN.i + 1 >= RUN.items.length) return finishRun(); RUN.i++; RUN.st = 'ask'; keep(); render(0, 1); }
ACT.next = nextItem; ACT.retry = () => { TTS.stop(); Rec.kill(); RUN.st = 'ask'; lastKey = ''; render(0, -1); };
ACT.exit = () => { TTS.stop(); const f = RUN.from; RUN.items = []; if (f && !/run/.test(f)) location.hash = f; else go('home'); };
function hl(e) { if (!e.text) return ''; const on = new Set(e.ideas.flatMap(i => i.ok ? i.at : [])), bad = new Set(e.traps.flatMap(z => z.at)); return e.words.map((w, i) => { const h = on.has(i) ? `<mark>${esc(w)}</mark>` : esc(w); return bad.has(i) ? `<span class="miss">${h}</span>` : h; }).join(' '); }
/* Seansdan tiklangan natijada faqat matn saqlanadi: qolgani qaytadan hisoblanadi. saidL – "Aytgandim" deb belgilangan fikrlar */
const reval = (x, e, saidL) => Object.assign(Engine.evaluate(x, e.text || '', saidL), { text: e.text, voice: e.voice, audio: e.audio, skip: e.skip, saidL });
/* Ball nega cheklanganini tushuntirish */
function whyHtml(e, x) { const L = [], eg = i => x.a[x.k[i] && x.k[i].g != null ? x.k[i].g : 0], miss = e.ideas.findIndex(z => z.m === '!' && !z.ok), hit = e.ideas.findIndex(z => z.ok);
  e.traps.forEach(z => L.push(`Ma’no teskari chiqdi. ${esc(z.msg)}`)); if (e.other) L.push(`Javobingiz boshqa savolga mos: “${esc(e.other.q)}”`);
  if (e.caps.includes('main') && !e.other && !e.traps.length) L.push(`Asosiy fikr aytilmadi: “${esc(e.ideas[miss].l)}”.`);
  if (e.caps.includes('list')) L.push(`Kalit so‘zlar gap tuzilmasdan sanalgan. To‘liq gap bilan ayting, masalan: “${esc(eg(Math.max(0, hit)))}”`); else if (e.caps.includes('short') || (x.t === 'q' && e.n < 30)) L.push(`Javob juda qisqa: ${e.n} ta so‘z. Kamida 5–6 ta to‘liq gap ayting.`);
  return L.length ? `<div class="note bad">${L.join('<br>')}</div>` : ''; }
function resultHtml(e, c, x, ro) { if (e && !e.self && !e.ideas) { e = reval(x, e, e.saidL || []); RUN.res[RUN.i] = ro ? RUN.res[RUN.i] : e; } const g = Engine.grade(e.score); SAY.ans = x.a;
  act.said = v => { const z = reval(x, e, [...(e.saidL || []), +v]), k = uid(c.t, c.id); RUN.res[RUN.i] = z; if (mem.stat[k]) { mem.stat[k].last = z.score; mem.stat[k].best = Math.max(mem.stat[k].best, z.score); } keep(); save(); render(1); };
  act.ai = () => copy(aiPrompt(e, c, x), 'Nusxalandi. ChatGPT yoki Claude’ga joylang');
  const L = e.self ? x.k.map((k, i) => ({ l: k.l, m: k.m, ok: (e.on || []).includes(i) })) : e.ideas, ok = L.map((z, i) => [z, i]).filter(z => z[0].ok), no = L.map((z, i) => [z, i]).filter(z => !z[0].ok && z[0].m !== '+').sort((a, b) => (b[0].m === '!') - (a[0].m === '!')), top = e.score >= 90;
  tone('c' + g.g); const head = `<header class="band"><div class="ring">${num(e.score, 'r' + RUN.i + c.t + c.id + (ro ? 'o' : ''), 0)}</div><div class="res" style="display:block"><h1>${e.skip ? 'Javob berilmadi' : `Baho ${g.g}, ${g.t}`}</h1><p class="mut">${e.self ? 'O‘zingiz belgilagan natija' : e.skip ? 'Namunani o‘qib, qayta urinib ko‘ring' : ok.length ? `${ok.length} ta to‘g‘ri fikr aytildi` : 'To‘g‘ri fikr topilmadi'}</p></div></header>`;
  const q = `<section><h2${x.q.length > 90 ? ' style="font-size:22px"' : ''}>${esc(x.q)}</h2></section>`, heard = e.text || e.audio ? `<section class="card"><h2>Siz aytdingiz</h2>${e.text ? `<p class="heard">${hl(e)}</p>` : ''}${e.audio ? `<audio controls style="margin-top:12px" src="${e.audio}"></audio>` : ''}</section>` : '';
  const tri = !e.self && !e.skip && e.parts ? `<section class="tri" aria-label="Ball nimadan yig‘ildi">${[['Mazmun', 75], ['To‘liqlik', 15], [c.t === 'q' ? 'Sabab va misol' : 'Misol', 10]].map(([n, m], i) => `<div><span class="n">${e.parts[i]}<small> / ${m}</small></span><span class="mut sm">${n}</span></div>`).join('')}</section>` : '';
  const used = new Set(), eg = i => { const s = x.k[i].g != null && x.a[x.k[i].g]; if (!s || used.has(s) || used.size > 3) return ''; used.add(s); return `<span class="mut sm" style="display:block">${esc(s)}</span>`; };
  const body = e.skip ? '' : `${ok.length ? `<section class="card"><h2>To‘g‘ri aytganlaringiz</h2><div class="keys">${ok.map(([z, i]) => `<span class="key okk" data-k="i${i}">${I('ok')}${esc(z.l)}</span>`).join('')}</div></section>` : ''}
    ${no.length ? `<section class="card"><h2 style="margin:0">${top ? 'Yana qo‘shish mumkin edi' : 'Shularni qo‘shsangiz, ball oshadi'}</h2>${no.slice(0, top ? 3 : 7).map(([z, i]) => `<div class="idea no" data-k="n${i}">${I('no')}<span class="grow"><span class="b">${esc(z.l)}</span>${z.m === '!' ? ' <span class="sm" style="color:var(--no)">asosiy</span>' : ''}${eg(i)}</span>${ro || e.self ? '' : `<button data-a="said" data-v="${i}">Aytgandim</button>`}</div>`).join('')}</section>` : ''}`;
  const last = RUN.i + 1 >= RUN.items.length;
  return `${head}<div class="stack" style="padding-top:12px">${tri}${q}${e.self || e.skip ? '' : whyHtml(e, x)}${heard}${body}<section class="card"><h2>Namunaviy javob</h2>${sents('ans', x.a)}<div style="margin-top:12px">${sayBtn('ans', 'Javobni eshitish')}</div></section>${srcHtml(x.s)}${!ro && e.text ? `<button class="btn" data-a="ai">${I('copy')}AI uchun nusxalash</button>` : ''}</div>` + (ro ? '' : `<div class="push"></div><div class="act two"><button class="btn" data-a="retry">${I('redo')}Qayta</button>${RUN.items.length === 1 ? '<button class="btn pri" data-a="exit">Tugatish</button>' : `<button class="btn pri" data-a="next">${last ? 'Yakunlash' : 'Keyingisi'}</button>`}</div>`); }
const aiPrompt = (e, c, x) => `Men “Xulq-atvor moliyasi” fanidan og‘zaki imtihonga tayyorlanyapman. Javobimni mazmun va mantiq bo‘yicha tekshir: xato yoki yetishmayotgan fikrlarni ko‘rsat, yaxshiroq variant ber va 100 ballik tizimda bahola. Javobni o‘zbekcha yoz.\n\nSAVOL: ${asked(x)}\n\nMENING JAVOBIM${e.voice ? ' (nutqdan yozib olingan, tinish belgilari yo‘q)' : ''}: ${e.text}\n\nNAMUNAVIY JAVOB: ${x.a.join(' ')}`;

/* ================= Yakun ================= */
let FIN = null;
function finishRun() { const R = RUN.res, n = RUN.items.length, avg = Math.round(R.reduce((a, r) => a + (r ? r.score : 0), 0) / n); FIN = { items: RUN.items, res: R, avg, mode: RUN.mode, v: RUN.v };
  if (RUN.mode === 'exam') { mem.hist.push({ d: Date.now(), s: avg, n, v: RUN.v }); mem.hist = mem.hist.slice(-80); mem.tk[RUN.v] = avg; mem.sess = null; save(); } beep(avg >= 70 ? 'good' : 'bad'); RUN.items = []; go('final'); }
V.final = () => { if (!FIN) { setTimeout(() => go('home')); return ''; } const g = Engine.grade(FIN.avg), ex = FIN.mode === 'exam', p50 = Math.round(FIN.avg / 2), bad = FIN.items.filter((_, i) => FIN.res[i].score < 70); SAY = {}; tone('c' + g.g); if (!FIN.seen) { FIN.seen = 1; if (FIN.avg >= 70) setTimeout(() => burst($('.ring'), FIN.avg >= 90 ? 32 : 18), 700); }
  act.redo = () => startRun(bad.map(z => ({ ...z })), 'weak'); act.see = v => go('review/' + v); act.same = (_, b) => startV(FIN.v, b);
  return `<div class="wrap stack"><header class="band" style="padding-top:calc(20px + env(safe-area-inset-top))"><p class="b">${ex ? `${FIN.v + 1}-variant yakunlandi` : 'Mashq yakunlandi'}</p><div class="ring">${num(FIN.avg, 'fin' + Object.keys(NUMS).length, 0)}</div><div class="res" style="display:block"><h1>Baho ${g.g}, ${g.t}</h1><p class="mut">${ex ? `Yakuniy nazorat hisobida taxminan 50 balldan ${p50}. O‘tish uchun 30 kerak.` : `${FIN.items.length} ta topshiriqning o‘rtachasi`}</p></div></header>
  <div class="list">${FIN.items.map((z, i) => { const r = FIN.res[i], gg = Engine.grade(r.score).g; return `<div class="rw t${toneAt(z, i, FIN.mode)}"><button class="li" data-nosw="1" data-a="see" data-v="${i}"><span class="no">${ex ? i + 1 : z.id + 1}</span><span class="grow"><span class="b">${esc(it(z.t, z.id).q)}</span><small>${esc(sub(z.t, it(z.t, z.id)))}</small></span><span class="sc c${gg}" style="color:var(--c)">${r.score}</span></button></div>`; }).join('')}</div>
  <div class="stack t">${bad.length ? `<button class="btn pri" data-a="redo">${I('redo')}${bad.length} ta savolni qayta ishlash</button>` : ''}<button class="btn ${bad.length ? '' : 'pri'}" data-a="start">Yangi bilet</button>${ex ? `<button class="btn" data-a="same">Shu variantni qaytadan</button>` : ''}<button class="btn" data-a="share" data-v="Xulq-atvor moliyasidan og‘zaki nazorat mashqida ${FIN.avg} ball oldim. Siz ham sinab ko‘ring!">${I('share')}Telegramda ulashish</button></div></div>${tabs('exam')}`; };
V.review = i => { i = +i; if (!FIN || !FIN.items[i]) { setTimeout(() => go('home')); return ''; } SAY = {}; const c = FIN.items[i]; act.back = () => go('final'); return `<div class="wrap run">${bar('Javob tahlili')}${resultHtml(FIN.res[i], c, it(c.t, c.id), true)}<div class="act"><button class="btn pri" data-a="go" data-v="final">Natijalarga qaytish</button></div></div>`; };

/* ================= Natijalar ================= */
V.stats = () => { const H = mem.hist, B = H.slice(-14), L = Object.entries(mem.stat), avg = L.length ? Math.round(L.reduce((a, [, s]) => a + s.last, 0) / L.length) : 0, weak = L.filter(([, s]) => s.last < 70).sort((a, b) => a[1].last - b[1].last);
  const by = TOP.q.map(n => { const z = L.filter(([k]) => k[0] === 'q' && topicOf('q', +k.slice(1)) === n), all = DATA.Q.filter(q => topicOf('q', q.id) === n).length; return { n, k: z.length, all, s: z.length ? Math.round(z.reduce((a, [, s]) => a + s.last, 0) / z.length) : null }; }).filter(z => z.k).sort((a, b) => a.s - b.s);
  act.topic = v => { Object.assign(LF.q, { s: '', f: 'all', top: v }); go('learn/q'); };
  return `<div class="wrap stack">${plain('Natijalar')}${L.length ? `<section class="stack t" style="margin-top:-12px"><span class="huge">${num(avg, 'savg', 0)}</span><p class="mut">o‘rtacha ball. ${ALL} ta savol va atamadan ${num(L.length, 'sn', 0)} tasi ishlangan.</p></section>` : `<div class="tq">${empty('Hali natija yo‘q', 'Birinchi biletni topshiring, ballaringiz shu yerda ko‘rinadi.', '<button class="btn pri" data-a="start">Bilet tortish</button>')}</div>`}
  ${H.length ? `<section class="stack t"><h2>So‘nggi biletlar</h2><div class="hist" role="img" aria-label="Biletlar bali: ${B.map(h => h.s).join(', ')}">${B.map(h => `<i class="c${Engine.grade(h.s).g}" style="height:${Math.max(16, h.s)}%">${B.length < 10 ? h.s : ''}</i>`).join('')}</div><div>${H.slice(-5).reverse().map(h => { const d = new Date(h.d), z = n => String(n).padStart(2, '0'); return `<div class="set" style="min-height:44px;padding:4px 0"><span class="mut tn">${h.v != null ? `${h.v + 1}-variant, ` : ''}${z(d.getDate())}.${z(d.getMonth() + 1)}, ${z(d.getHours())}:${z(d.getMinutes())}</span><span class="sc c${Engine.grade(h.s).g}" style="color:var(--c)">${h.s}</span></div>`; }).join('')}</div></section>` : ''}
  ${by.length ? `<section class="stack t"><h2>Mavzular bo‘yicha</h2><div>${by.map(z => `<button class="set" style="min-height:52px;padding:6px 0" data-a="topic" data-v="${esc(z.n)}"><span><span class="b">${esc(z.n)}</span><span class="mut sm" style="display:block">${z.all} tadan ${z.k} tasi ishlangan</span></span><span class="sc c${Engine.grade(z.s).g}" style="color:var(--c)">${z.s}</span></button>`).join('')}</div></section>` : ''}
  ${weak.length ? `<section class="stack t"><div class="row between"><h2>${weak.length} tasida ball past</h2><button class="btn small" data-a="weak">Mashq qilish</button></div><div class="list">${weak.slice(0, 20).map(([k, s]) => { const x = it(k[0], +k.slice(1)); return `<div class="rw t${k[0]}"><button class="li" data-nosw="1" data-a="go" data-v="item/${k[0]}/${x.id}"><span class="no">${x.id + 1}</span><span class="grow"><span class="b">${esc(x.q)}</span><small>${esc(sub(k[0], x))}</small></span><span class="sc" style="color:var(--no)">${s.last}</span></button></div>`; }).join('')}</div></section>` : ''}</div>${tabs('stats')}`; };

/* ================= Sozlama va yordam ================= */
V.settings = () => { act.reset = () => { const old = JSON.stringify(mem); mem = JSON.parse(JSON.stringify(DEF)); mem.set = S; save(); render(1); toast('Natijalar o‘chirildi', () => { mem = JSON.parse(old); mem.set = S; save(); render(1); toast('Natijalar qaytarildi'); }); };
  act.back = () => RUN.items.length ? go('run') : go('home'); act.test = (_, b) => { if (b.dataset.speaking) return TTS.stop(); TTS.play([introFor(voiceNow())], i => { if (i < 0) b.removeAttribute('data-speaking'); }); b.dataset.speaking = 1; };
  return `<div class="wrap stack">${bar('Sozlamalar')}<section class="stack t"><h2>Ko‘rinish</h2>${seg('theme', [['auto', 'Avto'], ['light', 'Yorug‘'], ['dark', 'Tungi']], 'Ko‘rinish')}</section>
  <section class="stack t"><h2>Ovoz</h2><div class="grp"><button class="set" data-a="go" data-v="voices"><span><span class="b">O‘qiydigan ovoz</span><span class="mut sm" style="display:block">${vName(voiceNow())}, ${vAbout(voiceNow()).toLowerCase()}</span></span><span class="mut">${I('next')}</span></button>${sw('speak', 'Savolni ovozda o‘qish')}${sw('readAns', 'Namunaviy javobni o‘zi o‘qisin')}${sw('sound', 'Tugma va natija tovushlari')}</div>${seg('rate', [[.8, 'Sekin'], [1, 'O‘rtacha'], [1.2, 'Tez']], 'Tezlik')}<button class="btn" data-a="test">${I2('vol', 'stop')}<span>Ovozni sinash</span></button></section>
  <button class="btn" data-a="go" data-v="help">${I('help')}Yordam</button><div class="stack t"><button class="btn bad hold" data-a="hclick" data-hold="reset"><span>Natijalarni o‘chirish</span></button><p class="mut sm" style="text-align:center">Bir soniya bosib turing. Adashsangiz, darrov qaytarasiz.</p></div></div>`; };
let voBack = 'home';
V.voices = () => { act.back = () => go(voBack); const cur = voiceNow().id;
  act.hear = (id, b) => { if (b.dataset.speaking) return TTS.stop(); TTS.play([introFor(VOICES.find(z => z.id === id))], i => { if (i < 0) b.removeAttribute('data-speaking'); }, null, id); b.dataset.speaking = 1; };
  act.pickv = id => { S.vo = id; save(); TTS.stop(); render(1); buzz(10); toast(`${vName(voiceNow())} tanlandi`); };
  return `<div class="wrap stack t">${bar('O‘qiydigan ovoz')}<p class="mut" style="padding-bottom:8px">Karnay belgisini bosing, ovoz o‘zini tanishtiradi. Yoqqanini tanlang, butun saytni shu ovoz o‘qiydi.</p>
  ${VOICES.map((v, i) => `<div class="vo ${i ? 'tq' : 'tw'}"><button class="ic hear" data-a="hear" data-v="${v.id}" aria-label="${vName(v)} ovozini eshitish">${I2('vol', 'stop')}</button><div><h2>${vName(v)}</h2><p class="b" style="margin-top:4px">${vAbout(v)}</p></div>${WV}${v.id === cur ? `<span class="btn done">${I('ok')}Tanlangan</span>` : `<button class="btn" data-a="pickv" data-v="${v.id}" aria-label="${vName(v)} ovozini tanlash">Tanlash</button>`}</div>`).join('')}
  <p class="note info">${edgeV(VOICES[0]) ? 'Madina va Sardor internet orqali o‘qiydi. Ular ulanmasa, o‘rniga Saida va Jasur ishlaydi.' : 'Saytni kompyuterda Microsoft Edge brauzerida ochsangiz, tabiiyroq Madina va Sardor ovozlari o‘qiydi.'}</p></div>`; };
V.help = () => { const d = (t, b) => `<details><summary>${t}${I('down')}</summary><div class="stack t" style="padding-top:4px">${b}</div></details>`;
  return `<div class="wrap">${bar('')}${envNote()}<h1 style="margin:4px 0 24px">Yordam</h1>${d('Qanday tayyorlanaman?', `<p>1. O‘rganish bo‘limida savolning namunaviy javobini tinglang va o‘qing.</p><p>2. “Yashirish”ni bosib, javobni eslashga harakat qiling.</p><p>3. Mikrofonli “Javob” tugmasini bosib, o‘z so‘zingiz bilan gapiring.</p><p>4. Biletlar bo‘limida ${NV} ta variantdan birini yeching: har birida 3 ta savol bor.</p>`)}
  ${d('Qulay imkoniyatlar', '<p>Ro‘yxatda qatorni o‘ngga suring: yodladim. Chapga suring: darrov mashq.</p><p>Qatorni bosib turing yoki qidiruv yonidagi belgini bosing: bir nechtasini tanlab, birga mashq qilasiz.</p><p>Qidiruvga savol raqamini yozsangiz, o‘sha savol chiqadi.</p><p>Adashsangiz, pastdagi “Qaytarish”ni bosing.</p>')}
  ${d('Mikrofon ishlamayapti', '<p>Android’da Chrome, iPhone’da Safari’dan oching. Telegram ichidagi oynada mikrofon ishlamasligi mumkin.</p><p>Brauzer ruxsat so‘raganda “Ruxsat berish”ni bosing. Avval rad etgan bo‘lsangiz, manzil satri yonidagi sayt sozlamalaridan mikrofonni yoqing.</p><p>“Avtomatik” usulda gapingiz matnga aylantirilib tekshiriladi. Hamma telefon o‘zbekcha nutqni tanimaydi. Unda “Ovoz yozish”ni tanlang: ovozingiz yoziladi, uni eshitib, aytgan fikrlaringizni o‘zingiz belgilaysiz. “Yozish” usuli har doim ishlaydi.</p>')}
  ${d('Ovoz chiqmayapti', '<p>Telefon ovozini balandlating va iPhone’da ovozsiz rejimni o‘chiring. Ovoz internetdan yuklanadi. Saida va Jasurning bir marta eshitilgan yozuvi qurilmada saqlanib qoladi, Madina va Sardorga esa har safar internet kerak.</p><p>Sozlamalarda boshqa ovozni tanlab ko‘ring yoki tezligini o‘zgartiring.</p>')}
  ${d('Ball qanday qo‘yiladi?', '<p>Savolda: 75 ball mazmun, 15 ball to‘liqlik (taxminan 50 so‘zdan), 10 ball sabab va misol uchun. Hamma fikrni aytish shart emas: asosiy fikrlar va yana 2–3 tasi yetarli.</p><p>Atamada: 75 ball ma’no, 15 ball to‘liqlik, 10 ball misol uchun.</p><p>Asosiy fikr aytilmasa, ball cheklanadi. Kalit so‘zlarni gap tuzmasdan sanash, savolni takrorlash yoki boshqa savolga javob berish past ball oladi.</p><p>90 dan 5, 70 dan 4, 60 dan 3. Bu taxminiy baho: sayt so‘z va iboralarni solishtiradi, ma’noni odamdek tushunmaydi va ba’zan yanglishadi. To‘g‘ri aytganingizni topmasa, “Aytgandim”ni bosing. Imtihonda bahoni o‘qituvchi qo‘yadi.</p>')}
  ${d('Javoblar qayerdan olingan?', `<p>Asos – fan darsligi va ma’ruzalar. Nazariya, yil va raqamlar xalqaro manbalar bilan solishtirilgan: asl ilmiy maqolalar, Nobel qo‘mitasi, AQSh Federal rezervi va boshqa rasmiy tashkilotlar. Farq chiqqan joyda ishonchliroq manba olingan.</p><p>Jami ${Object.keys(DATA.SRC).length} ta manba bor. Har bir javob tagidagi “Manbalar”ni ochsangiz, havolalari chiqadi.</p><p>Fikr so‘raladigan savollarda bu namuna, o‘z fikringizni aytishingiz mumkin.</p>`)}
  ${d('Ovozlar qayerdan olingan?', '<p>Hammasi kompyuter ovozi, haqiqiy odamlar emas.</p><p>Madina va Sardor – Microsoft ovozlari. Ular Edge brauzerining o‘zida bor, shuning uchun faqat o‘sha yerda ishlaydi. O‘qiladigan savol va javob matni Microsoft xizmatiga yuboriladi.</p><p>Boshqa brauzerlarda Saida va Jasur o‘qiydi. Ular Silero Team’ning ochiq modellari bilan yaratilgan, shuning uchun ayrim ism va atamalarni sal boshqacha aytishi mumkin.</p><p><a href="https://github.com/snakers4/silero-models" target="_blank" rel="noopener">Silero Models</a> litsenziyasi: Saida uchun <a href="https://github.com/snakers4/silero-models/blob/master/LICENSE_CIS" target="_blank" rel="noopener">MIT</a>, Jasur uchun <a href="https://github.com/snakers4/silero-models/blob/master/LICENSE" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>, ya’ni faqat notijorat foydalanish.</p>')}
  ${d('Ma’lumotlarim qayerda saqlanadi?', '<p>Natijalar faqat shu brauzerning o‘zida saqlanadi, saytning serveri yo‘q. Avtomatik tanishda ovozingizni brauzer ishlab chiqaruvchisi (Google yoki Apple) xizmati matnga aylantiradi.</p>')}</div>`; };

render();
if (isWeb && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
