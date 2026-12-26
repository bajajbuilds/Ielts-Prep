// Builds exams by combining parts from different papers. Used by the site and by the plan email, so it must not touch the browser.
import INDEX from '../content/index.js';

export const SLOTS = { listening: 4, reading: 3, writing: 2, speaking: 3 };
const find = (kind, slot, id) => INDEX[kind][slot].find((x) => x.id === +id);
export const COUNT = Object.fromEntries(Object.keys(SLOTS).map((k) => [k, INDEX[k][0].length]));

/** "4" means all of paper 4. "4-2-6-1" means part 1 of paper 4, part 2 of paper 2, and so on. Returns null if it does not exist. */
export function parseId(kind, raw) {
  if (!SLOTS[kind] || !/^\d{1,2}(-\d{1,2})*$/.test(String(raw))) return null;
  let ids = String(raw).split('-').map(Number);
  if (ids.length === 1) ids = Array(SLOTS[kind]).fill(ids[0]);
  if (ids.length !== SLOTS[kind] || !ids.every((x, i) => find(kind, i, x))) return null;
  if (kind === 'speaking' && new Set(ids.map((x, i) => find(kind, i, x).voice)).size > 1) return null;
  return ids;
}
export const partsOf = (kind, raw) => (parseId(kind, raw) || []).map((x, i) => find(kind, i, x));

export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/**
 * Picks one part for each slot at random. Parts not seen yet come first, then harder parts, then parts with the person's weak question types.
 * seen: array of "slot:id", most recent first.
 */
export function pickMix(kind, { seen = [], hard = true, weak = [], rnd = Math.random, avoid } = {}) {
  let best = null;
  for (let tries = 0; tries < 6; tries++) {
    const score = (slot) => (x) => {
      const at = seen.indexOf(`${slot}:${x.id}`);
      return (at < 0 ? 10 : (at / seen.length) * 4) + (x.level === 3 ? (hard ? 3 : 1) : 0) + (x.kinds?.some((k) => weak.includes(k)) ? 1.5 : 0) + rnd() * 5;
    };
    const top = (slot, list) => list.map((x) => [score(slot)(x), x]).sort((a, b) => b[0] - a[0])[0][1];
    let ids;
    if (kind === 'speaking') { const c = top(2, INDEX.speaking[2]); ids = [0, 1].map((s) => top(s, INDEX.speaking[s].filter((x) => x.voice === c.voice)).id).concat(c.id); }
    else ids = INDEX[kind].map((list, s) => top(s, list).id);
    best = ids.join('-'); if (best !== avoid) break;
  }
  return best;
}

/** A series of exams in which no part comes back until every part of that slot has been used. */
export function series(kind, n, { hard = true, rnd }) {
  const out = [], seen = [];
  for (let i = 0; i < n; i++) { const id = pickMix(kind, { seen, hard, rnd }); out.push(id); id.split('-').forEach((x, s) => { const k = `${s}:${x}`; const at = seen.indexOf(k); if (at >= 0) seen.splice(at, 1); seen.unshift(k); }); }
  return out;
}

/** Where each question type can be practised: { type: [[paper, part, title], ...] } */
export const WHERE = Object.fromEntries(['listening', 'reading'].map((kind) => {
  const o = {}; INDEX[kind].forEach((list, s) => list.forEach((x) => x.kinds.forEach((k) => (o[k] ||= []).push([x.id, s + 1, x.title]))));
  Object.values(o).forEach((v) => v.sort((a, b) => b[0] - a[0] || a[1] - b[1])); return [kind, o];
}));
export { INDEX };
