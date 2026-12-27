/* Og'zaki javobni o'zbek tilida baholash. Hammasi brauzerda, qoidalar asosida.
   Fikr = { l: nomi, m: '!' asosiy | '.' oddiy | '+' qo'shimcha, a: [aytilish variantlari], c: '972…' har variantning aniqligi (9 – faqat shu savolga xos) }
   Variant yozuvi: so'z o'zaklari; probel – yonma-yon, tartibi erkin; ">" – tartib muhim, orada boshqa so'zlar bo'lishi mumkin. */
const Engine = (() => {
  const CY = { а:'a',б:'b',в:'v',г:'g',ғ:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',қ:'q',л:'l',м:'m',н:'n',о:'o',ў:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ҳ:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sh',ъ:'',ы:'i',ь:'',э:'e',ю:'yu',я:'ya' };
  const NUM = { 1: 'bir', 2: 'ikki', 3: 'uch', 4: 'tort', 5: 'besh' };
  /* Mikrofon turlicha yozadigan atamalar bitta ko'rinishga keltiriladi */
  const ALIAS = [[/^(?:naj|nadj|nudj|najd|naydj|nudge?)(?=$|ing|lar|ni|ga|da|dan|i|ning|dir|deb|bu)/, 'nudge'], [/^(?:an(?:ch|k|g)oring|enkoring|ankering|ankoring)/, 'anchoring'], [/^(?:fr[ae]yming|freming|framing|freym)/, 'framing'],
    [/^(?:hed[jz]h?|hejj?|hedge?)(?=ir|la|$|l|e|i|n|d|g)/, 'hedj'], [/^(?:f[iy]u?cher|fyuchers|futures|fuchers)/, 'fyuchers'], [/^(?:opts?ion|opsi[oy]n)/, 'opsion'], [/^(?:lever[ei]?[dj]j?|leveraj|leverage|levereyj)/, 'leverej'], [/^(?:divid[ie]nt|devident|devidend|dividend)/, 'dividend'],
    [/^(?:deverfik|diversif|diversik|deversif)/, 'diversif'], [/^(?:obligats|obligas|obligac)/, 'obligats'], [/^(?:investits|investis|investic)/, 'investits'], [/^(?:infl[iy]?ats|inflyas|inflac)/, 'inflyats'], [/^(?:emiss?iy)/, 'emissiy'], [/^(?:kript[oa])/, 'kripto'], [/^(?:derev?ativ|deriv[ae]tiv)/, 'derivativ'],
    [/^(?:evrest?ik|evristik|heuristik)/, 'evristik'], [/^(?:kahneman|kanneman|kaniman|kaneman)/, 'kaneman'], [/^(?:tv[eo]r?sk|tversk)/, 'tversk'], [/^(?:mad[ie]g?l[iy]?ani|modigl?[iy]ani|modil[iy]?ani|modelyani|modilyani)/, 'modilyani'], [/^(?:sinerg[iy]|senerg[iy])/, 'sinergi'], [/^(?:aksya|aktsiya|aksiya)/, 'aksiya']];
  const alias = w => { for (const [re, to] of ALIAS) if (re.test(w)) return w.replace(re, to); return w; };
  const cache = new Map();
  function normUz(s) {
    let r = cache.get(s); if (r !== undefined) return r;
    r = s.toLowerCase().replace(/[а-яёўқғҳ]/g, c => CY[c] ?? c).replace(/[ʻʼ‘’`´'ʹ′]/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/x/g, 'h').replace(/(\d)[.,](?=\d{3}\b)/g, '$1').replace(/%/g, ' foiz ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\b[1-5]\b/g, d => NUM[d]).split(' ').map(alias).join(' ');
    if (cache.size > 20000) cache.clear(); cache.set(s, r); return r;
  }
  const tokens = text => { const words = text.trim().split(/\s+/).filter(Boolean), W = []; words.forEach((w, wi) => normUz(w).split(' ').forEach(t => { if (t) W.push({ s: t, w: wi }); })); return { words, W }; };
  /* Qisqa o'zak boshqa so'zning boshiga to'g'ri kelib qolmasligi uchun ("bil" – "bilan", "uch" – "uchun") */
  const EXC = { bil: /^bila[nk]/, uch: /^uch(un|r|ast|oq)/, ham: /^ham(m|k|d|y|s)/, har: /^har(aj|ak|id|b|of|ir)/, kor: /^kor(h|r|p|ey|on)/, tush: /^tush(un|lik)/, yoq: /^yoq(t|im|ot|ol|as)/, osh: /^osh(h|k|p|a[bt])/, ish: /^isho/, qayt: /^qayta$/, bor: /^bor(a|i[bs]|d|g|m)/, kam: /^kam(ch|ida|bag)/,
    ol: /^ol(om|ch|mos|ti|tm|am|im|d[iu]n|ib$)/, os: /^os(o|h|m|t)/, et: /^et(i[bkr]o?|ap|n)/, uy: /^uy(a[tl]|u|g|l[ao]n|q)/, oy: /^oy(l[ae]|i[nl]|n|d[aio]ng)/, oz: /^oz(b|od|g|a|u|iq)/, tan: /^tan(l|g|i|q|k|a)/, ort: /^ort(a|i[qb]|oq)/, bir: /^bir(j|ga|la|in|ik|o[zv]|dan|i$|i[nks]|or)/, ikki: /^ikki(la|nch)/, tort: /^tort(a|i|q|d)/, bol: /^bol(a$|al|im|ak)/,
    boy: /^boy(i[cnm]|l|q|n)/, pay: /^pay(t|d|s|v)/, hal: /^hal(q|o|i)/, haq: /^haq(iq|i[dg])/, bank: /^bank(rot|ir)/, foyda: /^foydala/, belgi: /^belgil/, aniq: /^aniql/, talab: /^talaba/, soni: /^soniya/, ket: /^ketma/, top: /^topl/, teng: /^tengla/, soz: /^sozl/, sot: /^sots/, kut: /^kutub/, kop: /^kopr/, besh: /^besht?ik/, tola: /^tolal/, din: /^din[a-z]{4,}/, vada: /^vadal/, son: /^son(iy|g)/, kir: /^kiril/, asos: /^asosan/, qara: /^qara(m|r)/, orta: /^orta(ch|di)/, tez: /^tezi/, toy: /^toyi/, uchinchi: /^$/, eng: /^eng[a-z]/, ozi: /^ozig(?!a)/, yana: /^yana[a-z]/, oson: /^osonl/ };
  const NOPRE = new Set(['ha', 'ab', 'ip', 'tv', 'ma', 'ne', 'pr', 'va', 'bu', 'da', 'yo', 'eg']);
  const lev1 = (a, b) => { if (a === b) return true; const n = a.length, m = b.length; if (Math.abs(n - m) > 1) return false; let i = 0; while (i < n && i < m && a[i] === b[i]) i++; let j = 0; while (j < n - i && j < m - i && a[n - 1 - j] === b[m - 1 - j]) j++; return Math.max(n, m) - i - j <= 1; };
  function hit(key, w) {
    if (w === key) return true;
    if (/^\d+$/.test(key)) return w.startsWith(key) && !/^\d/.test(w.slice(key.length));
    if (key.length < 2 || NOPRE.has(key)) return false;
    if (w.startsWith(key)) return !(EXC[key] && EXC[key].test(w));
    if (key.length > 7) { let i = 0; while (i < key.length && w[i] === key[i]) i++; if (i >= Math.ceil(key.length * 0.8)) return true; }
    return key.length >= 6 && w.length >= key.length - 1 && w[0] === key[0] && (lev1(key, w.slice(0, key.length)) || lev1(key, w.slice(0, key.length + 1)));
  }
  const alts = new Map();
  const comp = a => { let k = alts.get(a); if (!k) { k = a.split('>').map(p => normUz(p).split(' ').filter(Boolean)).filter(p => p.length); alts.set(a, k); } return k; };
  const GAP = 9;
  /* Bo'lak (yonma-yon so'zlar, tartibi erkin) [i, i+n+2) oynada */
  function part(p, W, from, to) {
    for (let i = from; i < to; i++) {
      if (p.length === 1) { if (hit(p[0], W[i].s)) return [i]; continue; }
      if (W[i].s.length > 5 && W[i].s.startsWith(p.join(''))) return [i];
      if (!p.some(x => hit(x, W[i].s))) continue;
      const end = Math.min(to, i + p.length + 2), used = new Set(), got = [];
      if (p.every(x => { for (let j = i; j < end; j++) if (!used.has(j) && hit(x, W[j].s)) { used.add(j); got.push(j); return true; } return false; })) return got.sort((a, b) => a - b);
    }
    return null;
  }
  function find(a, W, from = 0) {
    const P = comp(a); if (!P.length) return null;
    for (let st = from; st < W.length;) {
      const f = part(P[0], W, st, W.length); if (!f) return null;
      const got = [...f]; let p = f[f.length - 1] + 1, ok = true;
      for (const q of P.slice(1)) { const h = part(q, W, p, Math.min(W.length, p + GAP)); if (!h) { ok = false; break; } got.push(...h); p = h[h.length - 1] + 1; }
      if (ok) return got; st = f[0] + 1;
    }
    return null;
  }
  /* Teskari ma'no variantlari qat'iy: so'zlar shu tartibda, orada ko'pi bilan bitta boshqa so'z. "=so'z" – aynan shu so'z */
  function findStrict(a, W) {
    const K = a.split(/\s+/).filter(Boolean).map(x => [x[0] === '=', normUz(x)]), ok = ([ex, k], w) => ex ? w === k : hit(k, w);
    for (let i = 0; i < W.length; i++) { if (!ok(K[0], W[i].s)) continue; const got = [i]; let p = i + 1;
      if (K.slice(1).every(k => { for (let j = p; j < Math.min(W.length, p + 2); j++) if (ok(k, W[j].s)) { got.push(j); p = j + 1; return true; } return false; })) return got; }
    return null;
  }
  const findAll = (a, W, max = 4) => { const R = []; let s = 0; while (R.length < max) { const g = find(a, W, s); if (!g) break; R.push(g); s = g[0] + 1; } return R; };

  /* ---- Gap tuzilishi: kesim va bog'lovchi so'zlar ---- */
  const FIN = /^(?:.{2,}(?:[ay]di(?:lar|mi)?|moqda(?:lar)?|yapti(?:lar)?|dilar|[ay]man|[ay]miz|[ay]siz|dir(?:lar)?|ma[ys]|gan(?:lar|miz|man|di)?|kan|qan|gandi|sin|rdi|digan)|.{1,}(?:ldi|ndi|tdi|rdi|ydi|sdi|shdi|qdi|kdi|chdi|di))$/, FINW = /^(?:kerak|mumkin|bor|yoq|emas|edi|ekan|shart|lozim|zarur|degani|deydi|deyil|muhim|foydali|yaxshi|yahshi|hisoblan|bolsa|boladi|boldi|kabi|ozi)$/;
  const isFin = w => FINW.test(w) || (w.length > 3 && FIN.test(w) && !/^(?:birdi|endi|qadimgi|jiddi|imkoni)$/.test(w));
  /* Jonli gapni ro'yxatdan ajratadigan bog'lovchi so'zlar (kalit so'zlar ro'yxatida ko'pi bilan 3-4 xili uchraydi, gapda 5-14 xil) */
  const LINK = /^(?:bu|bunda|buning|buni|bunday|shu|shuning|shuni|shunda|shunday|u|uni|uning|unga|ular|ularni|ularning|ularga|lekin|ammo|biroq|esa|chunki|agar|masalan|misol|degan|degani|deydi|demak|yani|keyin|balki|natijada|oqibatda|hatto|juda|yana|birinchidan|ikkinchidan|uchinchidan|birinchisi|ikkinchisi|uchinchisi|odam|odamlar|men|menimcha|biz|aslida|odatda|kopincha|bolsa|bolib|qilib|bolgan|garchi|baribir|oziga|ozini|ozining|deb|ham|uchun)$/, STOP = /^(?:va|yoki|yo|bilan|faqat|bir|biri|inson|kerak|mumkin|nega|sari|orqali|tufayli|kora|qarab|hamma|oz|ozi|qiladi|boladi|sababi)$/;
  const WHY = ['chunki', 'sababi', 'shuning uchun', 'shu sababli', 'natijada', 'oqibatda', 'demak', 'tufayli', 'agar', 'aks holda', 'shunda', 'lekin', 'ammo', 'biroq', 'yani', 'shu bois', 'shuning', 'uchun'], EG = ['masalan', 'misol uchun', 'misol', 'aytaylik', 'deylik', 'tasavvur'];

  /* ---- Asosiy baho ----
     Savol (t = 'q'): 75 mazmun + 15 to'liqlik + 10 sabab va misol. Atama (t = 'w'): 75 mazmun + 15 to'liqlik + 10 misol yoki sabab. */
  const G = { q: { goal: 5.2, share: 0.66, words: 48, per: 7 }, w: { goal: 9, share: 0.72, words: 14, per: 4 } };
  const wt = m => m === '!' ? 1.5 : m === '+' ? 0.5 : 1;
  const spec = (k, j) => k.c ? (+k.c[j] || 3) / 9 : 1;
  function evaluate(item, text, said = []) {   // said – foydalanuvchi "Aytgandim" deb belgilagan fikrlar
    const { words, W } = tokens(text), n = W.length, cfg = G[item.t] || G.q, K = item.k, fin = W.map(t => isFin(t.s) || item.t === 'w' && /.(?:ishi|uvi|ligi)$/.test(t.s));   // ta'rifda ot-kesim ham bo'ladi: "… qo'rquvi"
    const uniq = new Set(W.map(t => t.s)).size, eff = Math.min(n, uniq * 1.7);                       // bir gapni qayta-qayta aytish hajm bermaydi
    const lastFin = i => { for (let j = i; j < Math.min(n, i + 14); j++) if (fin[j]) return true; return false; };
    const ideas = K.map((k, i) => {
      let best = null; if (said.includes(i)) return { l: k.l, m: k.m, v: 1, ok: true, said: true, at: [] };
      k.a.forEach((a, j) => { const sp = spec(k, j); if (best && sp <= best.v) return; const h = find(a, W); if (h) best = { v: sp, at: h }; });
      const v = best ? (lastFin(best.at[0]) ? 1 : 0.4) * Math.min(1, best.v + (k.m === '!' ? 0.25 : 0.1)) : 0;
      return { l: k.l, m: k.m, v, ok: !!best && v >= 0.2, at: best ? best.at.map(p => W[p].w) : [] };
    });
    const traps = (item.r || []).map(r => { for (const a of r.a) { const h = findStrict(a, W); if (h) return { msg: r.x, at: h.map(p => W[p].w) }; } return null; }).filter(Boolean);
    const core = K.filter(k => k.m !== '+'), all = core.reduce((s, k) => s + wt(k.m), 0), need = Math.min(cfg.goal, all * cfg.share);
    const sum = L => L.reduce((s, x) => s + x.v * wt(x.m), 0);
    const got = Math.min(sum(ideas.filter(x => !x.said)), Math.max(0.5, eff / cfg.per)) + sum(ideas.filter(x => x.said));                                                // bitta gapga hamma fikrni tiqib bo'lmaydi
    const link = new Set(W.filter(t => LINK.test(t.s)).map(t => t.s)).size;
    const why = WHY.some(a => find(a, W)), eg = EG.some(a => find(a, W)), full = Math.min(1, eff / cfg.words);
    const c = Math.min(1, got / need), more = item.t === 'w' ? (eg || why || n >= 22 ? 10 : 0) : (why ? 5 : 0) + (eg ? 5 : 0);
    const parts = [75 * c, 15 * full * Math.min(1, c * 1.6), more * Math.min(1, c * 2)].map(Math.round);
    let score = parts[0] + parts[1] + parts[2]; const caps = [], cap = (v, why) => { if (score > v) { score = v; caps.push(why); } };
    const M = ideas.filter(x => x.m === '!'), tell = M.filter(x => x.ok).length;
    if (M.length && tell < M.length) cap(tell ? 48 + 45 * tell / M.length : 40, 'main');
    if (item.t === 'q' ? n < 25 : n < 5) cap(item.t === 'q' ? 16 + n * 1.9 : 40, 'short');
    const nl = Math.min(5, Math.ceil(n / 6)); if (item.t === 'q' ? n >= 8 && n < 48 && link < nl : n < 24 && link < 2) cap(item.t === 'q' ? [34, 40, 47, 56, 66][5 - nl + link] : 45 + 10 * link, 'list');
    if (traps.length) cap(45, 'trap');
    score = Math.max(0, Math.min(100, Math.round(score)));
    const r = { score, ideas, traps, caps, parts, words, n, link, why, eg, full, got, need, c, hits: ideas.filter(x => x.ok).length };
    r.other = another(item, W, score, text); if (r.other) { r.score = Math.min(r.score, 45); caps.push('other'); }
    return r;
  }
  /* ---- Javob boshqa savolga o'xshaydimi ---- */
  const COMMON = /^(?:masalan|kerak|mumkin|odam|investor|moliya|kompaniya|qaror|qilish|boladi|qiladi|bolsa|uchun|bilan|foyda|zarar|narh|aksiya|risk|bank|pul)/;
  const BANK = {};
  const feats = W => { const m = new Set(); W.forEach(t => { if (t.s.length > 3 && !LINK.test(t.s) && !STOP.test(t.s) && !COMMON.test(t.s)) m.add(t.s.slice(0, 6)); }); return m; };
  const setBank = L => { BANK.L = L; BANK.P = null; };
  function sims(W) {
    if (!BANK.P) { BANK.P = BANK.L.map(q => feats(tokens(q.a.join(' ') + ' ' + q.q).W)); const df = new Map(); BANK.P.forEach(s => s.forEach(f => df.set(f, (df.get(f) || 0) + 1))); BANK.idf = f => Math.log(1 + BANK.L.length / (0.5 + (df.get(f) || 0))); BANK.len = BANK.P.map(s => Math.pow([...s].reduce((a, f) => a + BANK.idf(f) ** 2, 0), 0.25)); }
    const f = feats(W); return BANK.P.map((s, i) => { let z = 0; f.forEach(x => { if (s.has(x)) z += BANK.idf(x) ** 2; }); return z / BANK.len[i]; });
  }
  /* O'lchangan: to'g'ri javobda o'xshashlik nisbati 0,7–1, begona javobda 0,28 gacha. Deyarli bir xil savollar (61 va 173) begona hisoblanmaydi */
  const KIN = new Map();
  function kin(q, o) { const key = q.id + '-' + o.id; if (!KIN.has(key)) { const T = tokens(o.a.join(' ')).W, S = sims(T); KIN.set(key, S[q.id] >= 0.15 * S[o.id] && evaluate({ ...q, id: -1 }, o.a.join(' ')).score >= 70); } return KIN.get(key); }
  function another(item, W, own, text) {
    if (!BANK.L || item.t !== 'q' || item.id < 0 || W.length < 15) return null;
    const S = sims(W), i = S.indexOf(Math.max(...S)), ratio = S[item.id] / S[i], o = BANK.L[i]; if (i === item.id || ratio >= (own >= 70 ? 0.35 : 0.45)) return null;
    const his = evaluate({ ...o, id: -1 }, text).score;
    return his >= Math.max(55, own - 5) && !kin(item, o) ? o : null;
  }
  /* O'zini o'zi tekshirganda: belgilangan fikrlar bo'yicha ball */
  function self(item, on) {
    const K = item.k, cfg = G[item.t] || G.q, core = K.filter(k => k.m !== '+'), need = Math.min(cfg.goal, core.reduce((s, k) => s + wt(k.m), 0) * (item.t === 'w' ? 0.8 : 0.75));
    const s = Math.round(100 * Math.min(1, K.reduce((a, k, i) => a + (on(i) ? wt(k.m) : 0), 0) / need)), M = K.map((k, i) => [k, i]).filter(x => x[0].m === '!'), said = M.filter(x => on(x[1])).length;
    return M.length && said < M.length ? Math.min(s, Math.round(said ? 48 + 45 * said / M.length : 40)) : s;
  }
  /* Mikrofon bir bo'lakni bir necha xil eshitishi mumkin: fikr ko'proq topiladigan varianti olinadi */
  function pick(segs, ev) {
    const cur = segs.map(s => s[0]); let top = -1, n = 0;
    segs.forEach((s, i) => s.slice(1, 5).forEach(a => {
      if (!a || a.toLowerCase() === cur[i].toLowerCase() || ++n > 24) return; if (top < 0) top = ev(cur.join(' ')).got;
      const v = ev(cur.map((t, j) => j === i ? a : t).join(' ')).got; if (v > top + 0.05) { top = v; cur[i] = a; } }));
    return ev(cur.join(' '));
  }
  const grade = s => s >= 90 ? { g: 5, t: 'a’lo' } : s >= 70 ? { g: 4, t: 'yaxshi' } : s >= 60 ? { g: 3, t: 'qoniqarli' } : { g: 2, t: 'qoniqarsiz' };
  return { evaluate, self, pick, grade, normUz, tokens, sims, find, findAll, hit, setBank, isFin };
})();
if (typeof module !== 'undefined') module.exports = Engine;
