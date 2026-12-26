// Puts together Writing and Speaking exams from their separate parts.
import w1 from '../content/writing.js';
import { t1, t2, alts } from '../content/writing2.js';
import s1 from '../content/speaking.js';
import s2 from '../content/speaking2.js';
import { parseId } from './mix.js';

export const TASK1 = [...w1.map((s) => ({ id: s.id, type: s.t1type, ...s.task1 })), ...t1];
export const TASK2 = [...w1.map((s) => ({ id: s.id, type: s.t2type, ...s.task2, alt: alts[s.id] })), ...t2];
export const SPEAKING_SETS = [...s1, ...s2];

export function writingSet(raw) {
  const ids = parseId('writing', raw); if (!ids) return null;
  const task1 = TASK1.find((t) => t.id === ids[0]), task2 = TASK2.find((t) => t.id === ids[1]);
  return { id: ids.join('-'), title: 'Writing exam', t1type: task1.type, t2type: task2.type, task1, task2 };
}
export function speakingSet(raw) {
  const ids = parseId('speaking', raw); if (!ids) return null;
  const [a, b, c] = ids.map((id) => SPEAKING_SETS.find((s) => s.id === id)), f = (id, x) => `/audio/speaking/${id}-${x}.mp3`;
  const topic = (s, k) => ({ ...s.part1[k], audio: s.part1[k].qs.map((_, i) => f(s.id, `q${(k ? s.part1[0].qs.length : 0) + i + 1}`)) });
  return { ...c, id: ids.join('-'), set: c.id, title: 'Speaking exam', topics: `${a.part1[0].topic}, ${b.part1[1].topic.toLowerCase()}. ${c.card.task}`, part1: [topic(a, 0), topic(b, 1)], samples: [...new Map([...a.samples, ...b.samples, ...c.samples])], audio: (x) => f(c.id, x) };
}
