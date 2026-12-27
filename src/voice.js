/* Saytdagi ovozlar va audio fayl nomi. Fayl: docs/a/<ovoz>/<clipId(matn)>.mp3
   e, ea – Microsoft Edge'ning o'zidagi tabiiyroq ovoz: brauzerda bo'lsa, MP3 o'rniga shu o'qiydi */
const VOICES = [{ id: 'saida', n: 'Saida', a: 'Qiz bola ovozi', e: 'Madina', ea: 'Ayol ovozi' }, { id: 'jasur', n: 'Jasur', a: 'O‘g‘il bola ovozi', e: 'Sardor', ea: 'Erkak ovozi' }];
const introOf = v => `Assalomu alaykum! Mening ismim ${v.n}.`;
const asked = x => x.t === 'w' ? `${x.q} nima?` : x.q;
const clipId = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
// ovozda o'qiladigan hamma matn
const spoken = D => [...new Set([...D.Q, ...D.W].flatMap(x => [asked(x), ...x.a, ...(x.u || []).flatMap(z => z.a)]))];
if (typeof module !== 'undefined') module.exports = { VOICES, introOf, asked, clipId, spoken };
