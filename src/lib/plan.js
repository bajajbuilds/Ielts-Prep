// Makes a study plan from a profile. The site and the email both use this, so the same profile always gives the same plan.
import learn from '../content/learn.js';
import { pickMix, rng, series, WHERE } from './mix.js';

export const NAMES = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' };
const MODS = Object.keys(NAMES);
const DAY = 864e5;
const t = (iso) => Date.parse(`${iso}T00:00:00Z`);
export const addDays = (iso, n) => new Date(t(iso) + n * DAY).toISOString().slice(0, 10);
export const daysBetween = (a, b) => Math.round((t(b) - t(a)) / DAY);
export const niceDate = (iso, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(t(iso)).toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });

const TYPES = {
  listening: ['mcq', 'completion', 'matching', 'map', 'multi', 'short'],
  reading: ['tfng', 'headings', 'ynng', 'mcq', 'info', 'completion', 'endings', 'features', 'short', 'diagram'],
  writing: ['opinion', 'graphs', 'discuss', 'process', 'outweigh', 'maps', 'problem', 'twopart'],
  speaking: ['part2', 'part3', 'part1', 'pron']
};
const FOCUS = { find: ['Find your level', 'One full exam in each skill, so that you know where the marks are going.'], build: ['Build your technique', 'One question type at a time: read the method, then use it straight away.'], exam: ['Exam practice', 'Full exams under time pressure, and careful review of every mistake.'], last: ['Final preparation', 'Keep your rhythm, fix small things and arrive rested.'] };

/** How far each skill is from its target. With no earlier score we assume one band. */
export const gapOf = (p, m) => p.prev?.[m] == null ? 1 : Math.max(0, p.target[m] - p.prev[m]);
export const isHard = (p, m) => !p || p.target[m] >= 7 || (p.prev?.[m] ?? 0) >= 6;

export function makePlan(p) {
  const left = p.exam ? daysBetween(p.start, p.exam) : null;
  const n = left != null && left > 0 ? Math.min(28, left) : 28, last = left != null && left > 0 && left <= 28;
  const rnd = rng(p.seed || 1), weight = Object.fromEntries(MODS.map((m) => [m, 1 + gapOf(p, m) * 1.5]));
  const order = [...MODS].sort((a, b) => weight[b] - weight[a] || MODS.indexOf(a) - MODS.indexOf(b));
  const exams = Object.fromEntries(MODS.map((m) => [m, series(m, 14, { hard: isHard(p, m), rnd })])), used = Object.fromEntries(MODS.map((m) => [m, { exam: 0, type: 0 }]));
  const days = Array.from({ length: n }, (_, i) => ({ date: addDays(p.start, i), tasks: [] }));
  const isEve = (i) => last && i === n - 1, isRest = (i) => n > 9 && i % 7 === 6 && !isEve(i);
  const study = days.map((_, i) => i).filter((i) => !isEve(i) && !isRest(i));

  const exam = (m) => { const id = exams[m][used[m].exam++ % exams[m].length]; return { m, kind: 'exam', id, to: `/practice/${m}/${id}`, mins: { listening: 45, reading: 75, writing: 75, speaking: 30 }[m], text: `${NAMES[m]}: a full exam${m === 'writing' ? ', then mark yourself' : m === 'speaking' ? ', then listen back' : ' in exam mode, then review every mistake'}` }; };
  const technique = (m) => {
    const list = TYPES[m], id = list[used[m].type++ % list.length], g = learn[m].types.find((x) => x.id === id), out = [{ m, kind: 'learn', to: `/learn/${m}#${id}`, mins: 20, text: `${NAMES[m]} technique: ${g.name}` }];
    const where = g.kinds.flatMap((k) => WHERE[m]?.[k] || []);
    if (where.length) { const [paper, part, title] = where[Math.floor(rnd() * where.length)]; out.push({ m, kind: 'part', to: `/practice/${m}/${paper}?part=${part}`, mins: m === 'reading' ? 25 : 15, text: `Use it: "${title}"` }); }
    else if (m === 'writing') { const slot = /^(graphs|process|maps)$/.test(id) ? 1 : 2; out.push({ m, kind: 'part', to: `/learn/writing/templates#${id}`, mins: slot === 1 ? 30 : 45, text: `Read the template, then write one Task ${slot} answer with it` }); }
    else out.push({ m, kind: 'part', to: `/practice/speaking/${pickMix('speaking', { rnd, hard: true })}`, mins: 15, text: id === 'pron' ? 'Record one part and listen for word stress' : `Record ${g.name.split(':')[0]} of this interview` });
    return out;
  };
  const small = (m) => ({
    listening: { m, kind: 'learn', to: '/learn/listening#basics', mins: 15, text: 'Listening: 15 minutes of radio or a podcast. Write down five phrases exactly' },
    reading: { m, kind: 'learn', to: '/learn/reading#basics', mins: 20, text: 'Reading: one long article. Sum up each paragraph in five words' },
    writing: { m, kind: 'learn', to: '/learn/writing/samples', mins: 20, text: 'Writing: read one sample answer and copy out three useful sentences' },
    speaking: { m, kind: 'learn', to: '/learn/speaking/templates', mins: 15, text: 'Speaking: talk for two minutes on any card, and record it' }
  })[m];

  // share the days between the skills: the bigger the gap, the more days a skill gets
  const debt = Object.fromEntries(MODS.map((m) => [m, 0])), total = MODS.reduce((s, m) => s + weight[m], 0);
  const nextMod = () => { MODS.forEach((m) => { debt[m] += weight[m] / total; }); const m = [...order].sort((a, b) => debt[b] - debt[a])[0]; debt[m] -= 1; return m; };
  const diag = study.length >= 8 ? 4 : 0, rest = study.length - diag;
  study.forEach((i, k) => {
    const d = days[i];
    if (k < diag) { const m = order[k]; d.phase = 'find'; d.main = m; d.tasks.push(exam(m), { m, kind: 'learn', to: `/learn/${m}#basics`, mins: 15, text: `${NAMES[m]}: habits that raise your score` }); return; }
    const j = k - diag, m = nextMod(), other = order.filter((x) => x !== m)[j % 3]; d.main = m;
    if (j < rest * 0.45) { d.phase = 'build'; d.tasks.push(...technique(m), small(other)); }
    else { d.phase = last && j >= rest - 4 ? 'last' : 'exam'; d.tasks.push(exam(m)); if (j % 2) d.tasks.push(small(other)); else d.tasks.push(technique(m)[0]); }
  });
  days.forEach((d, i) => {
    if (isRest(i)) { d.phase = null; d.rest = true; d.tasks.push({ kind: 'rest', mins: 0, text: 'Rest day. A film or a podcast in English is enough' }); }
    if (isEve(i)) { d.phase = 'last'; d.tasks.push({ m: 'speaking', kind: 'learn', to: '/learn/speaking#part1', mins: 15, text: 'Speaking: warm up with a few Part 1 questions' }, { kind: 'rest', mins: 0, text: 'No full exams today. Check your ID, the address and the start time, and go to bed early' }); }
    d.tasks.forEach((x, k) => { x.key = `${d.date}:${k}`; });
  });
  const weeks = [];
  for (let i = 0; i < n; i += 7) { const w = days.slice(i, i + 7), c = {}; w.forEach((d) => d.phase && (c[d.phase] = (c[d.phase] || 0) + 1)); const f = Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0] || 'exam'; weeks.push({ n: i / 7 + 1, title: FOCUS[f][0], about: FOCUS[f][1], from: w[0].date, to: w.at(-1).date, days: w }); }
  return { weeks, days, length: n, left, reachesExam: last, order, share: Object.fromEntries(MODS.map((m) => [m, days.filter((d) => d.main === m).length])) };
}
