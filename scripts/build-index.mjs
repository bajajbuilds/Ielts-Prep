// Writes src/content/index.js: a small list of every part, so that exams can be mixed without loading all the papers.
import { writeFileSync, readdirSync } from 'node:fs';
const root = new URL('../src/content/', import.meta.url);
const load = async (f) => (await import(new URL(f, root))).default;
const out = {};
for (const kind of ['listening', 'reading']) {
  out[kind] = [];
  for (const f of readdirSync(new URL(kind, root)).sort()) {
    const t = await load(`${kind}/${f}`);
    t.parts.forEach((p, i) => (out[kind][i] ||= []).push({ id: t.id, title: p.title, level: t.level || 2, kinds: [...new Set(p.groups.map((g) => g.kind))] }));
  }
}
const w1 = await load('writing.js'), w2 = await import(new URL('writing2.js', root));
out.writing = [[...w1.map((s) => ({ id: s.id, title: s.task1.prompt, type: s.t1type, level: 2 })), ...w2.t1.map((s) => ({ id: s.id, title: s.prompt, type: s.type, level: 3 }))],
  [...w1.map((s) => ({ id: s.id, title: s.task2.prompt, type: s.t2type, level: 2 })), ...w2.t2.map((s) => ({ id: s.id, title: s.prompt, type: s.type, level: 3 }))]];
const sp = [...await load('speaking.js'), ...await load('speaking2.js')];
out.speaking = [0, 1].map((k) => sp.map((s) => ({ id: s.id, title: s.part1[k].topic, voice: s.voice, level: s.id > 6 ? 3 : 2 })));
out.speaking.push(sp.map((s) => ({ id: s.id, title: s.card.task, voice: s.voice, level: s.id > 6 ? 3 : 2 })));
const text = `// Made by scripts/build-index.mjs. Do not edit by hand.\nexport default ${JSON.stringify(out, null, 1)};\n`;
if (process.argv[2] === '--print') process.stdout.write(text); else writeFileSync(new URL('index.js', root), text);
