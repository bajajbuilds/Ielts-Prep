// Spoken answers are too big for ordinary browser storage, so they are kept in IndexedDB. They never leave the device.
let db;
const open = () => (db ||= new Promise((ok, no) => { const r = indexedDB.open('ielts-prep', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
const run = async (mode, f) => { try { const s = (await open()).transaction('rec', mode).objectStore('rec'), r = f(s); return await new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); } catch { return null; } };
export const putRec = (key, blob) => run('readwrite', (s) => s.put(blob, key));
export const getRec = (key) => run('readonly', (s) => s.get(key));
export const dropRecs = (keys) => Promise.all(keys.map((k) => run('readwrite', (s) => s.delete(k))));
