// node build.js  -> docs/index.html
const fs = require('fs'), P = __dirname + '/';
const rd = f => fs.readFileSync(P + f, 'utf8').replace(/\r/g, '');
const uz = s => s.replace(/"([^"]*)"/g, '“$1”').replace(/([oOgG])['’‘ʻ]/g, '$1‘').replace(/['’ʼ]/g, '’').trim();
const E = require('./src/engine.js'), errs = [];
const SYN = {}; rd('data/sinonim.txt').split('\n').filter(l => l && l[0] !== '#').forEach(l => { const [k, v] = l.split(' = '); SYN[k] = v.split('/').map(x => x.trim()); });
const alts = s => [...new Set(s.split('/').map(x => x.trim()).filter(Boolean).flatMap(x => { const m = x.match(/^\{(\w+)\}$/); if (!m) return [x]; if (!SYN[m[1]]) errs.push('Sinonim yo‘q: ' + x); return SYN[m[1]] || []; }))];
const SRC = {}; rd('data/manbalar.txt').split('\n').filter(Boolean).forEach(l => { const [c, s, t, u] = l.split(' | '); if (!u) errs.push('Manba: ' + l.slice(0, 60)); SRC[c] = [uz(s), uz(t), u]; });
/* "Nomi: variant/variant" ; ikki nuqta nomning ichida ham bo'lishi mumkin, shuning uchun oxirgi ": " dan bo'linadi */
const ideas = (s, id) => s.split('; ').map(g => { const m = g.trim().match(/^([!+])?(.*): (.*)$/); if (!m) { errs.push(id + ' fikr: ' + g); return null; } return { l: uz(m[2]), m: m[1] || '.', a: alts(m[3]) }; }).filter(Boolean);
const srcs = (s, id) => (s || '').split(' ').filter(Boolean).map(c => { if (!/^(d\d+-\d+|m\d+|u)$/.test(c) && !SRC[c]) errs.push(id + ' manba yo‘q: ' + c); return c; });
function block(b, id) {
  const L = b.split('\n'), g = c => (L.find(l => l.startsWith(c + ' ')) || '').slice(2);
  const o = { a: g('A').split('|').map(uz), k: ideas(g('K'), id), s: srcs(g('S'), id) };
  if (g('R')) { const [a, x] = g('R').split('::'); o.r = [{ a: alts(a), x: uz(x) }]; }
  if (o.a.length < 3 || o.k.length < 3 || !o.k.some(k => k.m === '!') || !o.s.length) errs.push(id + ' to‘liq emas');
  return o;
}
const QT = {}; rd('data/savollar.txt').split('\n').filter(Boolean).forEach(l => { const m = l.match(/^(\d+)\. (.*)$/); QT[m[1]] = uz(m[2]); });
const Q = [], W = [], split = f => rd(f).split(/^@/m).slice(1);
['q1', 'q2', 'q3', 'q4', 'q5'].flatMap(f => split(`data/${f}.txt`)).forEach(b => { const n = +b.split('\n')[0]; Q.push({ t: 'q', id: n - 1, q: QT[n], ...block(b, 'S' + n) }); });
// "Ustoz so'rasa": M – misol, S – qo'shimcha savol :: javobi. Bahoga ta'sir qilmaydi
['ustoz1', 'ustoz2', 'ustoz3', 'ustoz4', 'ustoz5'].flatMap(f => split(`data/${f}.txt`)).forEach(b => { const L = b.trim().split('\n'), n = +L[0], q = Q[n - 1]; if (!q || q.u) return errs.push('Ustoz ' + L[0]);
  q.u = L.slice(1).map(l => { const [h, a] = l[0] === 'M' ? ['Misol keltiring.', l.slice(2)] : l.slice(2).split(' :: '); return { q: uz(h), a: (a || '').split('|').map(uz) }; }); });
Q.forEach(q => { if (!q.u || q.u.length !== 3 || q.u.some(z => z.a.some(s => s.length < 8))) errs.push('Ustoz so‘rasa to‘liq emas: ' + (q.id + 1)); });
split('data/atamalar.txt').forEach(b => { const m = b.split('\n')[0].match(/^(\d+) (.*?) \| (.*)$/); W.push({ t: 'w', id: m[1] - 1, q: uz(m[2]), e: m[3], ...block(b, 'A' + m[1]) }); });
Q.forEach((q, i) => q.id !== i && errs.push('Savol tartibi ' + (i + 1))); W.forEach((q, i) => q.id !== i && errs.push('Atama tartibi ' + (i + 1)));
const V = rd('data/variantlar.txt').split('\n').filter(Boolean).map(l => l.split(': ')[1].split(' ').map(x => x - 1));
if (Q.length !== 210 || W.length !== 60 || V.length !== 70 || new Set(V.flat()).size !== 210) errs.push(`Soni: ${Q.length} ${W.length} ${V.length}`);
// Savol matnining o'zida bor variantlar o'chiriladi: savolni takrorlash ball bermaydi
[...Q, ...W].forEach(q => { const T = E.tokens(q.t === 'w' ? q.q + ' ' + q.e : q.q).W; q.k.forEach(k => { const left = k.a.filter(a => !E.find(a, T)); if (!left.length) errs.push(`${q.t}${q.id + 1} "${k.l}" – hamma varianti savolda bor`); else k.a = left; }); });
// Har bir variantning aniqligi: 9 – faqat shu savolga xos, 3 – deyarli har qanday javobda uchraydi
{ const TQ = Q.map(q => E.tokens(q.a.join(' ')).W), TW = W.map(w => E.tokens(w.a.join(' ')).W), memo = new Map();
  const all = [...TQ, ...TW], voc = new Map(), KD = new Map(); all.forEach((t, d) => t.forEach(x => { if (!voc.has(x.s)) voc.set(x.s, new Set()); voc.get(x.s).add(d); }));
  const docs = k => { if (!KD.has(k)) { const D = new Set(); voc.forEach((ds, w) => { if (E.hit(k, w)) ds.forEach(d => D.add(d)); }); KD.set(k, D); } return KD.get(k); };   // o'zak uchraydigan matnlar
  const seen = a => { if (!memo.has(a)) { const ks = a.split('>').flatMap(p => E.normUz(p).split(' ')).filter(Boolean), one = E.normUz(a).replace(/ /g, ''); memo.set(a, [[TQ, 0], [TW, TQ.length]].map(([L, o]) => L.map((t, i) => (ks.every(k => docs(k).has(i + o)) || (ks.length > 1 && t.some(x => x.s.startsWith(one)))) && E.find(a, t) ? 1 : 0))); } return memo.get(a); }, sum = L => L.reduce((a, b) => a + b, 0), lo = 0.04, hi = 0.45, min = 0.33;
  [[Q, 0], [W, 1]].forEach(([L, z]) => L.forEach((q, n) => q.k.forEach(k => { k.c = k.a.map(a => { const x = seen(a)[z], p = (sum(x) - x[n] + 0.5) / L.length; return Math.round(9 * (p <= lo ? 1 : p >= hi ? min : 1 - (1 - min) * Math.log(p / lo) / Math.log(hi / lo))); }).join(''); }))); }
// Har bir fikr namunaviy javobning qaysi gapida aytilgan (natijada misol qilib ko'rsatiladi)
[...Q, ...W].forEach(q => { const T = q.a.map(s => E.tokens(s).W); q.k.forEach(k => { let b = 0; T.forEach((t, i) => { let v = E.tokens(k.l).W.filter(x => x.s.length > 3 && t.some(y => y.s.slice(0, 5) === x.s.slice(0, 5))).length; k.a.forEach((a, j) => { if (E.find(a, t)) v += k.c[j] / 9; }); if (v > b) { b = v; k.g = i; } }); }); });
const DATA = { Q, W, V, SRC }; E.setBank(Q);
if (require.main === module) {
  if (errs.length) { console.log(errs.join('\n')); process.exitCode = 1; }
  if (fs.existsSync(P + 'src/app.js')) {
    const eng = rd('src/engine.js').replace(/if \(typeof module.*\n?$/, '');
    const js = `const DATA=${JSON.stringify(DATA).replace(/</g, '\\u003c')};\n${eng}\nEngine.setBank(DATA.Q);\n${rd('src/voice.js').replace(/if \(typeof module.*\n?$/, '').replace(/\/\/ ovozda.*\nconst spoken.*\n/, '')}\n${rd('src/ui.js')}\n${rd('src/app.js')}`;
    const html = rd('src/template.html').replace('/*CSS*/', () => rd('src/style.css')).replace('/*JS*/', () => js);
    fs.writeFileSync(P + 'docs/index.html', html); console.log('docs/index.html', (html.length / 1024 | 0) + ' KB');
  }
}
module.exports = { DATA, errs };
