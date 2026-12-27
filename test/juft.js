// Har bir javob qolgan 209 savolga berilsa: qancha ball oladi (juftliklar)
const { DATA } = require('../build.js'), E = require('../src/engine.js'), { Q } = DATA, t0 = Date.now(), step = +process.argv[2] || 1;
const part = +process.argv[3] || 0;
const H = []; let n = 0; const B = [0, 0, 0, 0];
Q.forEach(q => Q.forEach((o, j) => { if (o === q || (q.id + j) % step !== part) return; const r = E.evaluate(q, o.a.join(' ')); n++; if (r.score >= 60) B[0]++; if (r.score >= 70) { B[1]++; H.push([r.score, q.id + 1, o.id + 1, (r.sim || 0).toFixed(2)]); } if (r.score >= 90) B[2]++; if (r.other) B[3]++; }));
console.log(n, 'juft | ≥60:', B[0], '| ≥70:', B[1], '| ≥90:', B[2], '| "boshqa savol":', B[3], '|', Date.now() - t0, 'ms');
module.exports = H; if (require.main === module) H.sort((a, b) => a[3] - b[3]).slice(0, 40).forEach(h => console.log(h.join(' ')));
