// The person's profile, kept in this browser and, if they gave an email address, on the server too.
import { useSyncExternalStore } from 'react';
import { attempts, mergeAttempts, onAttempt } from './store.js';

const KEY = 'ielts-prep:profile', DONE = 'ielts-prep:done';
export const DEFAULT_TARGET = 8;
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
let cur = read(KEY); const subs = new Set();
const tell = () => subs.forEach((f) => f());
export const profile = () => cur;
export function setProfile(p) { cur = p; try { p ? localStorage.setItem(KEY, JSON.stringify(p)) : localStorage.removeItem(KEY); } catch { /* storage blocked: it still works until the tab closes */ } tell(); }
export const useProfile = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, profile);
export const targetOf = (m) => cur?.target?.[m] ?? DEFAULT_TARGET;

export const doneTasks = () => { const d = read(DONE); return d && d.seed === cur?.seed ? d.keys : {}; };
export const setDone = (keys) => { try { localStorage.setItem(DONE, JSON.stringify({ seed: cur?.seed, keys })); } catch { /* ignore */ } };

export async function api(body) {
  const r = await fetch('/api/account', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || 'Something went wrong. Please try again.'), { status: r.status }); return j;
}
let st; export const apiStatus = () => (st ||= fetch('/api/account').then((r) => (r.ok && r.headers.get('content-type')?.includes('json') ? r.json() : {})).catch(() => ({})));

const small = (a) => ({ module: a.module, id: a.id, mode: a.mode, part: a.part, score: a.score, total: a.total, band: a.band, self: a.self, minutes: a.minutes, date: a.date, byKind: a.byKind });
let timer;
export function syncResults() { if (!cur?.token) return; clearTimeout(timer); timer = setTimeout(() => api({ action: 'results', token: cur.token, results: attempts().slice(0, 100).map(small) }).then((r) => mergeAttempts(r.results)).catch(() => { /* try again next time */ }), 400); }
onAttempt(syncResults);

// A personal link ends in #k=<token>. Take it out of the address bar at once, then load the account.
export function openPersonalLink() {
  const m = location.hash.match(/[#&]k=([A-Za-z0-9_-]{22,64})/); if (!m) { syncResults(); return; }
  history.replaceState(history.state, '', location.pathname + location.search + location.hash.replace(m[0], ''));
  signIn(m[1]);
}
export let linkState = null;
export async function signIn(token) {
  linkState = 'loading'; tell();
  try { const r = await api({ action: 'get', token }); linkState = null; setProfile({ ...r.profile, token }); mergeAttempts(r.results); syncResults(); }
  catch (e) { linkState = e.status === 404 ? 'gone' : 'error'; tell(); }
}
export const useLinkState = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => linkState);
