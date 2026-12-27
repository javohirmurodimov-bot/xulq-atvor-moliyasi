// node test/olch.js [qism] – o'lchash: namuna, nomlar ro'yxati, savol matni, boshqa savol javobi, ko'r sinov
const fs = require('fs'), { DATA, errs } = require('../build.js'), E = require('../src/engine.js'), t0 = Date.now();
if (errs.length) console.log(errs.join('\n'));
const { Q, W } = DATA, st = L => { const s = [...L].sort((a, b) => a - b), p = x => s[Math.min(s.length - 1, Math.floor(x * s.length))]; return `min ${s[0]} | 5% ${p(.05)} | 50% ${p(.5)} | 95% ${p(.95)} | max ${s[s.length - 1]}`; };
const run = (nm, L, f, show) => { const R = L.map(q => [q, E.evaluate(q, f(q))]); console.log(nm.padEnd(34), st(R.map(r => r[1].score))); if (show) R.filter(show).slice(0, 14).forEach(([q, r]) => console.log('   ', q.t + (q.id + 1), r.score, r.caps.join(','), 'n' + r.n, 'link', r.link, 'c', r.c.toFixed(2), r.ideas.filter(i => !i.ok).map(i => i.m + i.l).join(' | ').slice(0, 150), r.traps.map(t => 'TRAP').join())); return R; };
const lab = q => q.k.map(k => k.l).join(' '), key = q => q.k.map(k => k.a[0].replace(/>/g, ' ')).join(' ');
for (const [nm, L] of [['Q', Q], ['W', W]]) {
  run(nm + ' namuna', L, q => q.a.join(' '), x => x[1].score < 92);
  run(nm + ' namunaning yarmi (boshi)', L, q => q.a.slice(0, Math.ceil(q.a.length / 2)).join(' '));
  run(nm + ' nomlar ro‘yxati', L, lab, x => x[1].score > (nm === 'Q' ? 45 : 60));
  run(nm + ' kalit so‘zlar', L, key, x => x[1].score > (nm === 'Q' ? 40 : 60));
  run(nm + ' savol matni', L, q => q.q, x => x[1].score > 15);
}
run('Q keyingi savol javobi', Q, q => Q[(q.id + 1) % 210].a.join(' '), x => x[1].score > 60);
run('Q +37 savol javobi', Q, q => Q[(q.id + 37) % 210].a.join(' '), x => x[1].score > 35);
if (process.argv[2] === 'kor') { const lim = { yaxshi: [70, 100], orta: [45, 80], past: [0, 45] }; let ok = 0, n = 0;
  fs.readFileSync(__dirname + '/' + (process.argv[3] || 'blind') + '.txt', 'utf8').split('\n').filter(l => l && l[0] !== '#').forEach(l => { const [a, b, t] = l.split(' | '), q = Q[a - 1], r = E.evaluate(q, t), g = r.score >= lim[b][0] && r.score <= lim[b][1]; n++; ok += g; console.log(g ? ' ' : '!', a, b, r.score, r.caps.join(','), 'n' + r.n, 'link', r.link, r.ideas.filter(i => !i.ok).map(i => i.m + i.l).join(' | ').slice(0, 170), r.traps.length ? 'TRAP' : ''); }); console.log(ok + '/' + n); }
console.log((Date.now() - t0) + ' ms');
