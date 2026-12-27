import { dropRecs } from './recordings.js';

// Everything is kept per person, so that several people can share one browser. 'guest' is somebody without a plan yet.
const ROOT = 'ielts-prep:', KEY = 'attempts', DRAFT = 'draft:', SEEN = 'seen:', DONE = 'done', DETAIL = 'detail:';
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
const recsIn = (text) => [...String(text).matchAll(/"rec":"([^"]+)"/g)].map((m) => m[1]);
const drop = (keys) => keys.forEach((k) => { dropRecs(recsIn(localStorage.getItem(k))); localStorage.removeItem(k); });
export const erase = (id) => drop(keysOf(id));
/** What a guest did belongs to them once they make a plan. */
export const adoptGuest = (id) => keysOf('guest').forEach((k) => { try { localStorage.setItem(at(k.slice(at('', 'guest').length), id), localStorage.getItem(k)); localStorage.removeItem(k); } catch { /* ignore */ } });
// results saved before people were kept apart
try { Object.keys(localStorage).filter((k) => /^ielts-prep:(attempts|draft:|seen:|done$|profile$)/.test(k)).forEach((k) => { localStorage.setItem(at(k.slice(ROOT.length), 'guest'), localStorage.getItem(k)); localStorage.removeItem(k); }); } catch { /* ignore */ }

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(at(k))) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(at(k), JSON.stringify(v)); } catch { /* storage full or blocked: practice still works */ } };

const listeners = new Set(); export const onAttempt = (f) => { listeners.add(f); return () => listeners.delete(f); };
/** The name of a result in web addresses. */
export const keyOf = (a) => String(Date.parse(a.date));
export const attempts = () => read(KEY, []);
const changed = () => listeners.forEach((f) => f());
const latest = (l) => [...l].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 200);
/** Saves a finished test and returns its date, which is also its name. detail (answers, texts, marks) stays on this device. */
export function saveAttempt(a, detail) {
  const date = new Date().toISOString(); write(KEY, latest([{ ...a, date, at: date }, ...attempts()])); if (detail) write(DETAIL + date, detail);
  attempts().filter((x) => x.module === 'speaking').slice(10).forEach((x) => { const d = detailOf(x.date), old = recsIn(JSON.stringify(d)); if (old.length) { dropRecs(old); write(DETAIL + x.date, { ...d, answers: d.answers.map((y) => ({ ...y, rec: null })) }); } });
  changed(); return date;
}
/** Adds a note or a mark to a saved test. */
export function updateAttempt(date, patch) { write(KEY, attempts().map((a) => (a.date === date ? { ...a, ...patch, at: new Date().toISOString() } : a))); changed(); }
export const detailOf = (date) => read(DETAIL + date, null);
export const saveDetail = (date, d) => write(DETAIL + date, { ...detailOf(date), ...d });
/** Results from the account. When both sides have the same test, the one that was changed last wins. */
export function mergeAttempts(more) {
  if (!Array.isArray(more) || !more.length) return; const all = new Map(attempts().map((a) => [a.date, a]));
  for (const a of more) if (a?.date && (!all.has(a.date) || (a.at || '') > (all.get(a.date).at || ''))) all.set(a.date, a);
  write(KEY, latest([...all.values()])); mergeListeners.forEach((f) => f());
}
const mergeListeners = new Set(); export const onMerge = (f) => { mergeListeners.add(f); return () => mergeListeners.delete(f); };
export const clearAttempts = () => { try { localStorage.removeItem(at(KEY)); drop(keysOf(who).filter((k) => k.startsWith(at(DETAIL)))); } catch { /* ignore */ } mergeListeners.forEach((f) => f()); };
export const latestBand = (module) => attempts().find((a) => a.module === module && a.band != null && !a.part)?.band ?? null;

// Parts already met, most recent first, as "slot:id". The random picker uses this to avoid repeats.
const N = { listening: 4, reading: 3, writing: 2, speaking: 3 };
export function seenParts(kind) {
  const old = attempts().filter((a) => a.module === kind && !(kind === 'speaking' && a.part)).flatMap((a) => { const ids = String(a.id).split('-'); return (ids.length === 1 ? Array(N[kind]).fill(ids[0]) : ids).map((x, s) => `${s}:${x}`).filter((_, s) => !a.part || a.part === s + 1); });
  return [...new Set([...read(SEEN + kind, []), ...old])];
}
export const markSeen = (kind, keys) => write(SEEN + kind, [...new Set([...keys, ...seenParts(kind)])].slice(0, 80));
export function weakKinds(kind) {
  const agg = {}; attempts().filter((a) => a.module === kind).slice(0, 12).forEach((a) => Object.entries(a.byKind || {}).forEach(([k, v]) => { const o = (agg[k] ||= { r: 0, t: 0 }); o.r += v.right; o.t += v.total; }));
  return Object.entries(agg).filter(([, v]) => v.r / v.t < 0.75).sort((a, b) => a[1].r / a[1].t - b[1].r / b[1].t).slice(0, 3).map(([k]) => k);
}

export const draft = (id) => read(DRAFT + id, null);
export const saveDraft = (id, v) => write(DRAFT + id, { ...v, at: new Date().toISOString() });
/** keepRecs: the recordings now belong to a saved result. */
export const clearDraft = (id, keepRecs) => { try { if (!keepRecs) drop([at(DRAFT + id)]); else localStorage.removeItem(at(DRAFT + id)); } catch { /* ignore */ } };
export const draftIds = (kind) => { try { return keysOf(who).filter((k) => k.startsWith(at(`${DRAFT}${kind}-`))).map((k) => k.slice(at(`${DRAFT}${kind}-`).length)); } catch { return []; } };
export const readDone = () => read(DONE, null);
export const writeDone = (v) => write(DONE, v);
/** Every test that was started and not finished, newest first. */
export const drafts = () => ['listening', 'reading', 'writing', 'speaking'].flatMap((m) => draftIds(m).map((key) => { const [, exam, part] = key.match(/^(\d+(?:-\d+)+)(?:[pt](\d))?$/) || []; return exam ? { m, key, exam, part: part ? +part : null, to: `/practice/${m}/${exam}?${part ? `${m === 'writing' ? 'task' : 'part'}=${part}&` : ''}continue=1`, ...draft(`${m}-${key}`) } : null; }).filter(Boolean)).sort((a, b) => ((a.at || '') < (b.at || '') ? 1 : -1));
