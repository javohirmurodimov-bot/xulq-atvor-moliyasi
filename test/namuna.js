// Namunaviy javobda topilmagan fikrlar ro'yxati
const { DATA } = require('../build.js'), E = require('../src/engine.js');
[...DATA.Q, ...DATA.W].forEach(q => { const r = E.evaluate(q, q.a.join(' ')), miss = r.ideas.filter(i => !i.ok && i.m !== '+'); if (miss.length || r.traps.length || r.score < 95) console.log(q.t + (q.id + 1), r.score, r.traps.length ? 'TRAP' : '', miss.map(i => i.m + i.l).join(' | ')); });
