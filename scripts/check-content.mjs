// Checks every practice paper: numbering, answer keys, word limits, and that listening answers are really spoken.
import { existsSync } from 'node:fs';
import { normalise } from '../src/lib/scoring.js';
import { templateFor, tipFor } from '../src/lib/tips.js';
const IDS = { listening: [1, 2, 3, 4, 5, 6], reading: [1, 2, 3, 4, 5, 6].filter((i) => existsSync(new URL(`../src/content/reading/r${i}.js`, import.meta.url))) };
let bad = 0; const err = (m) => { bad++; console.error('✗', m); };
const rom = /^(i|ii|iii|iv|v|vi|vii|viii|ix|x)$/;
for (const kind of ['listening', 'reading']) for (const i of IDS[kind]) {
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
  // parts from different exams are mixed, so every part must always hold the same question numbers
  const ends = t.parts.map((p) => p.groups.at(-1).n[1]).join(); if (ends !== (kind === 'listening' ? '10,20,30,40' : '13,26,40')) err(`${id}: parts end at ${ends}`);
  if (next !== 41) err(`${id}: ends at ${next - 1}`);
}
// the "practise this type" index must match the papers
const { WHERE } = await import('../src/lib/mix.js');
for (const kind of ['listening', 'reading']) {
  const real = {};
  for (const i of IDS[kind]) (await import(`../src/content/${kind}/${kind[0]}${i}.js`)).default.parts.forEach((p, pi) => p.groups.forEach((g) => (real[g.kind] ||= new Set()).add(`${i}-${pi + 1}`)));
  for (const k of new Set([...Object.keys(real), ...Object.keys(WHERE[kind])])) {
    const a = [...(real[k] || [])].sort().join(), b = (WHERE[kind][k] || []).map((x) => x.slice(0, 2).join('-')).sort().join();
    if (a !== b) err(`${kind} index "${k}": papers ${a}, index ${b}`);
  }
}
const { TASK1, TASK2, SPEAKING_SETS } = await import('../src/lib/sets.js');
const count = (s) => s.trim().split(/\s+/).length;
for (const [n, list, min] of [[1, TASK1, 150], [2, TASK2, 250]]) for (const t of list) {
  if (count(t.model) < min) err(`task ${n} number ${t.id}: sample too short`);
  if (t.alt && count(t.alt.text) < min) err(`task ${n} number ${t.id}: second sample too short`);
  if (!templateFor(n, t.id)) err(`task ${n} number ${t.id}: no template`);
}
const audio = new URL('../public/audio/', import.meta.url), has = (f) => existsSync(new URL(f, audio)) || err(`missing recording ${f}`);
for (const i of IDS.listening) for (const p of [1, 2, 3, 4]) has(`listening/${i}-${p}.mp3`);
for (const s of SPEAKING_SETS) {
  if (count(s.model2) < 230) err(`speaking ${s.id}: long turn is only ${count(s.model2)} words`);
  let q = 0; s.part1.forEach((t) => t.qs.forEach(() => has(`speaking/${s.id}-q${++q}.mp3`))); s.part3.forEach((_, i) => has(`speaking/${s.id}-d${i + 1}.mp3`)); ['card', 'go', 'model'].forEach((x) => has(`speaking/${s.id}-${x}.mp3`));
}
for (const [kind, w] of Object.entries(WHERE)) for (const k of Object.keys(w)) if (!tipFor(kind, k)) err(`${kind} "${k}": no guide section`);
console.log(bad ? `${bad} problems` : 'All papers pass'); process.exit(bad ? 1 : 0);
