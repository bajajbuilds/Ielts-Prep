const KEY = 'ielts-prep:attempts', DRAFT = 'ielts-prep:draft:';
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked: practice still works */ } };

export const attempts = () => read(KEY, []);
export const saveAttempt = (a) => write(KEY, [{ ...a, date: new Date().toISOString() }, ...attempts()].slice(0, 200));
export const clearAttempts = () => { try { localStorage.removeItem(KEY); } catch { /* ignore */ } };
export const latestBand = (module) => attempts().find((a) => a.module === module && a.band != null)?.band ?? null;

export const draft = (id) => read(DRAFT + id, null);
export const saveDraft = (id, v) => write(DRAFT + id, v);
export const clearDraft = (id) => { try { localStorage.removeItem(DRAFT + id); } catch { /* ignore */ } };
