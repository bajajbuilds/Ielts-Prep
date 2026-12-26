// Checks every practice paper: numbering, answer keys, word limits, and that listening answers are really spoken.
import { normalise } from '../src/lib/scoring.js';
let bad = 0; const err = (m) => { bad++; console.error('✗', m); };
const rom = /^(i|ii|iii|iv|v|vi|vii|viii|ix|x)$/;
for (const kind of ['listening', 'reading']) for (const i of [1, 2, 3]) {
  const t = (await import(`../src/content/${kind}/${kind[0]}${i}.js`)).default;
  let next = 1; const id = `${kind} ${i}`;
  for (const p of t.parts) {
    const src = kind === 'listening' ? p.script.replace(/^\w: /gm, '') : p.paras.join('\n');
    const words = normalise(src);
    for (const g of p.groups) {
      const [a, b] = g.n;
      if (a !== next) err(`${id}: group starts at ${a}, expected ${next}`);
      next = b + 1;
      for (let q = a; q <= b; q++) {
        const k = p.key[q]; if (!k) { err(`${id} Q${q}: no key`); continue; }
        if (!k[1]) err(`${id} Q${q}: no explanation`);
        const ans = k[0];
        if (g.t === 'gap' || g.t === 'summary') { if (!g.html.includes(`[[${q}]]`)) err(`${id} Q${q}: no gap`); }
        else if (g.t === 'multi') { if (!'ABCDE'.slice(0, g.o.length).includes(ans)) err(`${id} Q${q}: bad option`); }
        else if (g.t === 'mc') { if (!g.qs[q]?.[1]['ABCD'.indexOf(ans)]) err(`${id} Q${q}: bad option`); }
        else { if (!g.items[q]) err(`${id} Q${q}: no item`);
          if (g.t === 'tf' && !/^(TRUE|FALSE|NOT GIVEN)$/.test(ans)) err(`${id} Q${q}: ${ans}`);
          if (g.t === 'yn' && !/^(YES|NO|NOT GIVEN)$/.test(ans)) err(`${id} Q${q}: ${ans}`);
          if (g.t === 'match' && !(g.letters ? g.letters.includes(ans) : g.opts[ans])) err(`${id} Q${q}: bad letter ${ans}`); }
        if (g.t === 'summary' && !g.opts[ans]) err(`${id} Q${q}: bad letter`);
        if (g.t === 'gap') {
          const alts = ans.split('|'); const max = /ONE WORD/.test(g.limit) ? 1 : /TWO/.test(g.limit) ? 2 : 3;
          if (normalise(alts[0]).split(' ').length > max) err(`${id} Q${q}: "${alts[0]}" over the limit`);
          if (!alts.some((x) => ` ${words} `.includes(` ${normalise(x)} `))) err(`${id} Q${q}: "${ans}" not in the text`);
        }
        // quotations in the explanation should exist in the source
        for (const m of k[1].matchAll(/"([^"]{12,})"/g)) for (const piece of m[1].split('...')) {
          const n = normalise(piece); if (n.split(' ').length > 2 && !words.includes(n)) console.warn(`  ? ${id} Q${q}: quote not exact: ${piece.trim()}`);
        }
      }
      if (g.t === 'match' && !g.reuse) { const u = Object.keys(g.items).map((q) => p.key[q][0]); if (new Set(u).size !== u.length) err(`${id} ${a}-${b}: repeated answer`); }
    }
    console.log(`${id} "${p.title}": ${words.split(' ').length} words`);
  }
  if (next !== 41) err(`${id}: ends at ${next - 1}`);
}
// the "practise this type" index must match the papers
const { WHERE } = await import('../src/lib/content.js');
for (const kind of ['listening', 'reading']) {
  const real = {};
  for (const i of [1, 2, 3]) (await import(`../src/content/${kind}/${kind[0]}${i}.js`)).default.parts.forEach((p, pi) => p.groups.forEach((g) => (real[g.kind] ||= new Set()).add(`${i}-${pi + 1}`)));
  for (const k of new Set([...Object.keys(real), ...Object.keys(WHERE[kind])])) {
    const a = [...(real[k] || [])].sort().join(), b = (WHERE[kind][k] || []).map((x) => x.join('-')).sort().join();
    if (a !== b) err(`${kind} index "${k}": papers ${a}, index ${b}`);
  }
}
for (const w of (await import('../src/content/writing.js')).default) {
  const c = (s) => s.trim().split(/\s+/).length;
  console.log(`writing ${w.id}: ${c(w.task1.model)} / ${c(w.task2.model)}`);
  if (c(w.task1.model) < 150 || c(w.task2.model) < 250) err(`writing ${w.id}: model too short`);
}
for (const s of (await import('../src/content/speaking.js')).default) console.log(`speaking ${s.id}: long turn ${s.model2.split(/\s+/).length} words`);
console.log(bad ? `${bad} problems` : 'All papers pass'); process.exit(bad ? 1 : 0);
