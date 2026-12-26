// Everything is kept per person, so that several people can share one browser. 'guest' is somebody without a plan yet.
const ROOT = 'ielts-prep:', KEY = 'attempts', DRAFT = 'draft:', SEEN = 'seen:', DONE = 'done';
const raw = (k) => { try { return JSON.parse(localStorage.getItem(ROOT + k)); } catch { return null; } };
const put = (k, v) => { try { v == null ? localStorage.removeItem(ROOT + k) : localStorage.setItem(ROOT + k, JSON.stringify(v)); } catch { /* storage full or blocked: practice still works */ } };
// All profiles were deleted on this date at the owner's request. A browser that still holds older ones forgets them once.
const RESET = '2026-12-27';
if (raw('reset') !== RESET) {
  try { for (const x of raw('people') || []) Object.keys(localStorage).filter((k) => k.startsWith(`${ROOT}${x.id}:`)).forEach((k) => localStorage.removeItem(k)); ['people', 'who', 'profile', 'done', 'guest:profile', 'guest:done'].forEach((k) => localStorage.removeItem(ROOT + k)); } catch { /* storage blocked */ }
  put('reset', RESET);
}
let list = raw('people') || [], who = raw('who') || 'guest';
if (who !== 'guest' && !list.some((x) => x.id === who)) who = 'guest';
const at = (k, id = who) => `${ROOT}${id}:${k}`;
const keysOf = (id) => { try { return Object.keys(localStorage).filter((k) => k.startsWith(at('', id))); } catch { return []; } };
export const people = () => list;
export const person = () => who;
export const setPerson = (id) => { who = id; put('who', id); };
export const savePeople = (l) => { list = l; put('people', l); };
export const erase = (id) => keysOf(id).forEach((k) => localStorage.removeItem(k));
/** What a guest did belongs to them once they make a plan. */
export const adoptGuest = (id) => keysOf('guest').forEach((k) => { try { localStorage.setItem(at(k.slice(at('', 'guest').length), id), localStorage.getItem(k)); localStorage.removeItem(k); } catch { /* ignore */ } });
// results saved before people were kept apart
try { Object.keys(localStorage).filter((k) => /^ielts-prep:(attempts|draft:|seen:|done$|profile$)/.test(k)).forEach((k) => { localStorage.setItem(at(k.slice(ROOT.length), 'guest'), localStorage.getItem(k)); localStorage.removeItem(k); }); } catch { /* ignore */ }

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(at(k))) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(at(k), JSON.stringify(v)); } catch { /* storage full or blocked: practice still works */ } };

const listeners = new Set(); export const onAttempt = (f) => listeners.add(f);
export const attempts = () => read(KEY, []);
export const saveAttempt = (a) => { write(KEY, [{ ...a, date: new Date().toISOString() }, ...attempts()].slice(0, 200)); listeners.forEach((f) => f()); };
export const mergeAttempts = (more) => { if (!Array.isArray(more) || !more.length) return; const have = new Set(attempts().map((a) => a.date)); const add = more.filter((a) => a?.date && !have.has(a.date)); if (add.length) write(KEY, [...attempts(), ...add].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 200)); };
export const clearAttempts = () => { try { localStorage.removeItem(at(KEY)); } catch { /* ignore */ } };
export const latestBand = (module) => attempts().find((a) => a.module === module && a.band != null)?.band ?? null;

// Parts already met, most recent first, as "slot:id". The random picker uses this to avoid repeats.
const N = { listening: 4, reading: 3, writing: 2, speaking: 3 };
export function seenParts(kind) {
  const old = attempts().filter((a) => a.module === kind).flatMap((a) => { const ids = String(a.id).split('-'); return (ids.length === 1 ? Array(N[kind]).fill(ids[0]) : ids).map((x, s) => `${s}:${x}`).filter((_, s) => !a.part || a.part === s + 1); });
  return [...new Set([...read(SEEN + kind, []), ...old])];
}
export const markSeen = (kind, keys) => write(SEEN + kind, [...new Set([...keys, ...seenParts(kind)])].slice(0, 80));
export function weakKinds(kind) {
  const agg = {}; attempts().filter((a) => a.module === kind).slice(0, 12).forEach((a) => Object.entries(a.byKind || {}).forEach(([k, v]) => { const o = (agg[k] ||= { r: 0, t: 0 }); o.r += v.right; o.t += v.total; }));
  return Object.entries(agg).filter(([, v]) => v.r / v.t < 0.75).sort((a, b) => a[1].r / a[1].t - b[1].r / b[1].t).slice(0, 3).map(([k]) => k);
}

export const draft = (id) => read(DRAFT + id, null);
export const saveDraft = (id, v) => write(DRAFT + id, v);
export const clearDraft = (id) => { try { localStorage.removeItem(at(DRAFT + id)); } catch { /* ignore */ } };
export const draftIds = (kind) => { try { return keysOf(who).filter((k) => k.startsWith(at(`${DRAFT}${kind}-`))).map((k) => k.slice(at(`${DRAFT}${kind}-`).length)); } catch { return []; } };
export const readDone = () => read(DONE, null);
export const writeDone = (v) => write(DONE, v);
