// node test.js – yuklashdan oldingi tekshiruv. Birortasi yiqilsa, chiqish kodi 1
const fs = require('fs'), { DATA, errs } = require('./build.js'), E = require('./src/engine.js'), { Q, W, V, SRC } = DATA;
let bad = 0; const T = (n, L) => { console.log((L.length ? 'XATO ' : 'OK   ') + n + (L.length ? ': ' + L.slice(0, 8).join(' | ') : '')); if (L.length) bad++; };
const sc = (q, t) => E.evaluate(q, t).score, id = q => q.t + (q.id + 1), ALL = [...Q, ...W], over = (L, f, ok) => L.map(q => [id(q), sc(q, f(q))]).filter(x => !ok(x[1])).map(x => x.join(':'));
T('ma’lumot to‘liq (210 savol, 60 atama, 70 variant)', errs);
{ const B = Q.flatMap(q => q.u.flatMap((z, i) => [z.q, ...z.a].map(s => [q.id + 1, s]))), base = new Set(Q.flatMap(q => q.a)), W = q => q.u[0].a.join(' ').split(/\s+/).length;
  T('Ustoz so‘rasa: 210 × 3, belgilar toza', B.filter(([, s]) => /["'|]|::|\s{2}/.test(s) || !/[.?!]”?$/.test(s)).map(x => x.join(': ')));
  T('Ustoz so‘rasa: misol 14–75 so‘z', Q.filter(q => W(q) < 14 || W(q) > 75).map(q => q.id + 1 + ':' + W(q))); T('Ustoz so‘rasa: asosiy javobni takrorlamaydi', B.filter(([, s]) => base.has(s)).map(x => x.join(': '))); }
T('havolalar https', Object.entries(SRC).filter(([, s]) => !/^https:\/\/\S+$/.test(s[2])).map(x => x[0]));
T('namunaviy javob ≥ 90', over(ALL, q => q.a.join(' '), s => s >= 90));
T('savolni takrorlash ≤ 10', over(ALL, q => q.q, s => s <= 10));
T('kalit so‘zlar ro‘yxati < 60', over(ALL, q => q.k.map(k => k.a[0].replace(/>/g, ' ')).join(' '), s => s < 60));
T('fikr nomlari ro‘yxati < 70 (savol)', over(Q, q => q.k.map(k => k.l).join(' '), s => s < 70));
T('namunada teskari ma’no topilmaydi', ALL.filter(q => E.evaluate(q, q.a.join(' ')).traps.length).map(id));
T('bo‘sh javob 0', over(ALL, () => '', s => s === 0));
{ const far = []; Q.forEach(q => Q.forEach((o, j) => { if (o === q || (q.id + j) % 8) return; const r = E.evaluate(q, o.a.join(' ')); if (r.score >= 60) far.push(id(q) + '←' + id(o)); })); console.log(`     begona javob ≥ 60: ${far.length} / 5460 juft`); T('begona javob o‘tishi 1% dan kam', far.length > 54 ? far : []); }
T('«Aytgandim» ballni tushirmaydi', Q.filter(q => { const t = q.a.slice(0, 2).join(' '), a = E.evaluate(q, t), i = a.ideas.findIndex(z => !z.ok); return i >= 0 && E.evaluate(q, t, [i]).score < a.score; }).map(id));
for (const f of ['blind', 'blind2']) { const out = []; fs.readFileSync(__dirname + `/test/${f}.txt`, 'utf8').replace(/\r/g, '').split('\n').filter(l => l && l[0] !== '#').forEach(l => { const [n, k, t] = l.split(' | '), s = sc(Q[n - 1], t); if (k === 'yaxshi' ? s < 70 : k === 'past' ? s > 49 : s > 80) out.push(n + k[0] + ':' + s); }); T(`${f}: yaxshi ≥ 70, past ≤ 49`, out); }
{ const { VOICES, introOf, clipId, spoken } = require('./src/voice.js'), S = spoken(DATA), miss = [], extra = [];   // har bir matnning ikkala ovozda MP3 fayli bor, ortiqcha fayl yo'q
  VOICES.forEach(v => { const D = `${__dirname}/docs/a/${v.id}/`, F = new Set(fs.existsSync(D) ? fs.readdirSync(D) : []), need = [...S, introOf(v)]; need.forEach(s => { const f = clipId(s) + '.mp3'; if (!F.has(f) || fs.statSync(D + f).size < 2000) miss.push(v.id + ': ' + s.slice(0, 40)); F.delete(f); }); extra.push(...[...F].map(f => v.id + '/' + f)); });
  T(`ovoz fayllari to‘liq (${S.length + 1} × ${VOICES.length})`, miss); T('ortiqcha ovoz fayli yo‘q', extra); }
if (fs.existsSync(__dirname + '/docs/index.html')) { const h = fs.readFileSync(__dirname + '/docs/index.html', 'utf8'); T('docs/index.html yangi va shaxsiy ma’lumotsiz', [h.includes(JSON.stringify(Q[0].a[0]).replace(/</g, '\\u003c')) ? '' : 'eski build', /@gmail|C:\\\\Users/i.test(h) ? 'shaxsiy ma’lumot' : ''].filter(Boolean)); }
process.exitCode = bad ? 1 : 0; console.log(bad ? bad + ' ta test yiqildi' : 'Hammasi o‘tdi');
