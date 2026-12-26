const KEY = 'ielts-prep:attempts', DRAFT = 'ielts-prep:draft:', SEEN = 'ielts-prep:seen:';
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked: practice still works */ } };

const listeners = new Set(); export const onAttempt = (f) => listeners.add(f);
export const attempts = () => read(KEY, []);
export const saveAttempt = (a) => { write(KEY, [{ ...a, date: new Date().toISOString() }, ...attempts()].slice(0, 200)); listeners.forEach((f) => f()); };
export const mergeAttempts = (more) => { if (!Array.isArray(more) || !more.length) return; const have = new Set(attempts().map((a) => a.date)); const add = more.filter((a) => a?.date && !have.has(a.date)); if (add.length) write(KEY, [...attempts(), ...add].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 200)); };
export const clearAttempts = () => { try { localStorage.removeItem(KEY); } catch { /* ignore */ } };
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
export const clearDraft = (id) => { try { localStorage.removeItem(DRAFT + id); } catch { /* ignore */ } };
export const draftIds = (kind) => { try { return Object.keys(localStorage).filter((k) => k.startsWith(`${DRAFT}${kind}-`)).map((k) => k.slice(DRAFT.length + kind.length + 1)); } catch { return []; } };
