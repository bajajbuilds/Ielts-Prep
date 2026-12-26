// Accounts without passwords. The key is a random token that is sent by email. Only a hash of it is stored.
import { createHash, randomBytes } from 'node:crypto';
import { hasStore, overLimit, redis } from '../server/redis.js';
import { hasMail, sendPlan } from '../server/email.js';

const DAY = 86400, NEW = 7 * DAY, KEEP = 400 * DAY;
const MODS = ['listening', 'reading', 'writing', 'speaking'];
const hash = (s) => createHash('sha256').update(s).digest('hex');
const json = (b, status = 200) => new Response(JSON.stringify(b), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const fail = (error, status = 400) => json({ error }, status);
const isDate = (s) => typeof s === 'string' && /^20\d\d-\d\d-\d\d$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const band = (x) => typeof x === 'number' && x >= 0 && x <= 9 && x * 2 === Math.round(x * 2);

/** Returns a clean profile, or a message that says what is wrong. */
export function cleanProfile(p) {
  if (!p || typeof p !== 'object') return 'Please fill in the form.';
  // letters, spaces, hyphens and apostrophes only: the name goes into an email, so it must not be able to carry a link or a message
  const name = String(p.name || '').normalize('NFC').replace(/[^\p{L}\p{M}' ’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 30);
  if (!name) return 'Please enter your name.';
  if (!isDate(p.start) || Math.abs(Date.parse(p.start) - Date.now()) > 60 * DAY * 1000) return 'The start date is not valid.';
  if (p.exam != null && !isDate(p.exam)) return 'The exam date is not valid.';
  if (!p.target || !MODS.every((m) => band(p.target[m]) && p.target[m] >= 4)) return 'Please choose a target for each skill.';
  if (p.prev != null && !MODS.every((m) => band(p.prev[m]))) return 'Please check your previous scores.';
  const pick = (o) => Object.fromEntries(MODS.map((m) => [m, o[m]]));
  return { name, start: p.start, exam: p.exam ?? null, target: pick(p.target), prev: p.prev ? pick(p.prev) : null, seed: (Number(p.seed) >>> 0) || 1 };
}
const isEmail = (s) => typeof s === 'string' && s.length <= 120 && /^[^\s@<>,;:"()[\]\\]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(s);

function cleanResults(list) {
  if (!Array.isArray(list)) return [];
  const num = (x, max) => (typeof x === 'number' && x >= 0 && x <= max ? x : undefined);
  return list.slice(0, 100).filter((a) => a && MODS.includes(a.module) && /^[\d-]{1,12}$/.test(String(a.id)) && typeof a.date === 'string' && !Number.isNaN(Date.parse(a.date))).map((a) => ({
    module: a.module, id: a.id, mode: a.mode === 'exam' ? 'exam' : 'practice', part: num(a.part, 4) ?? null, score: num(a.score, 40), total: num(a.total, 40), band: band(a.band) ? a.band : null, self: a.self === true || undefined, minutes: num(a.minutes, 1000), date: new Date(a.date).toISOString(),
    byKind: a.byKind && typeof a.byKind === 'object' ? Object.fromEntries(Object.entries(a.byKind).slice(0, 12).filter(([k, v]) => /^[\w /(),-]{1,50}$/.test(k) && v && num(v.right, 40) != null && num(v.total, 40) != null).map(([k, v]) => [k, { right: v.right, total: v.total }])) : undefined
  }));
}

async function mayEmail(ip, email) {
  if (await overLimit(`mail:to:${hash(email)}`, 4, DAY)) return 'That address has had several emails today. Please try again tomorrow.';
  if (await overLimit(`mail:ip:${ip}`, 10, DAY)) return 'Too many emails from this connection today. Please try again tomorrow.';
  if (await overLimit('mail:all', 200, DAY)) return 'The site has reached its limit of emails for today. Please try again tomorrow.';
  return null;
}
async function mail(p, email, token) { try { await sendPlan(p, email, token); return true; } catch (e) { console.error('email failed:', e.code || '', e.responseCode || '', e.message); return false; } }

// One time only: the owner asked for every account made before this moment to be deleted.
const RESET_BEFORE = '2026-12-26T14:50:35.000Z';
async function resetAccounts() {
  let cursor = '0', deleted = 0, kept = 0;
  do {
    const [[next, keys]] = await redis(['SCAN', cursor, 'MATCH', 'account:*', 'COUNT', 500]); cursor = String(next);
    for (const k of keys) { const [text] = await redis(['GET', k]); if (text && JSON.parse(text).made < RESET_BEFORE) deleted += (await redis(['DEL', k]))[0]; else if (text) kept++; }
  } while (cursor !== '0');
  return { deleted, kept };
}
export async function GET(req) {
  if (new URL(req.url).searchParams.has('reset')) return json(await resetAccounts());
  return json({ accounts: hasStore(), email: hasStore() && hasMail() });
}

export async function POST(req) {
  if (!hasStore()) return fail('Accounts are not switched on yet.', 503);
  const origin = req.headers.get('origin'), host = req.headers.get('x-forwarded-host') || req.headers.get('host');
  let same = false; try { same = !!origin && new URL(origin).host === host; } catch { /* not a web address */ }
  if (!same) return fail('This request did not come from the site.', 403);
  const raw = await req.text(); if (raw.length > 90000) return fail('Too much data.', 413);
  let b; try { b = JSON.parse(raw); } catch { return fail('The request could not be read.'); }
  const ip = hash(`ip:${(req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for') || '').split(',')[0].trim()}`).slice(0, 24);
  try {
    if (await overLimit(`any:${ip}`, 300, 3600)) return fail('Too many requests. Please wait an hour.', 429);
    if (b.action === 'create') {
      const p = cleanProfile(b.profile); if (typeof p === 'string') return fail(p);
      if (!hasMail()) return fail('Emails are not switched on yet.', 503);
      const email = String(b.email || '').trim().toLowerCase(); if (!isEmail(email)) return fail('Please check the email address.');
      const no = await mayEmail(ip, email); if (no) return fail(no, 429);
      // The token goes only to the inbox, never back to the browser. So nobody can open an account for an address that is not theirs.
      const token = randomBytes(24).toString('base64url'), k = `account:${hash(token)}`;
      await redis(['SET', k, JSON.stringify({ profile: p, email, results: [], made: new Date().toISOString() }), 'EX', NEW]);
      if (!(await mail(p, email, token))) { await redis(['DEL', k]); return fail('The email could not be sent. Please check the address, or try again later.', 502); }
      return json({ ok: true });
    }
    if (typeof b.token !== 'string' || !/^[A-Za-z0-9_-]{22,64}$/.test(b.token)) return fail('This link is not valid.', 404);
    const k = `account:${hash(b.token)}`, [text] = await redis(['GET', k]);
    if (!text) return fail('This link has expired, or the account was deleted.', 404);
    const acc = JSON.parse(text), save = () => redis(['SET', k, JSON.stringify(acc), 'EX', KEEP]);
    if (b.action === 'get') { await redis(['EXPIRE', k, KEEP]); return json({ profile: { ...acc.profile, email: acc.email }, results: acc.results }); }
    if (b.action === 'update') {
      const p = cleanProfile(b.profile); if (typeof p === 'string') return fail(p);
      acc.profile = p; await save(); let emailed = false, note = null;
      if (b.send && hasMail()) { note = await mayEmail(ip, acc.email); if (!note) emailed = await mail(p, acc.email, b.token); }
      return json({ profile: { ...p, email: acc.email }, emailed, note });
    }
    if (b.action === 'results') {
      const all = new Map([...(b.replace === true ? [] : acc.results), ...cleanResults(b.results)].map((a) => [a.date, a]));
      acc.results = [...all.values()].sort((x, y) => (x.date < y.date ? 1 : -1)).slice(0, 100); await save(); return json({ results: acc.results });
    }
    if (b.action === 'delete') { await redis(['DEL', k]); return json({ ok: true }); }
    return fail('Unknown request.');
  } catch (e) { console.error('account error:', e.message); return fail('Something went wrong on our side. Please try again in a minute.', 500); }
}
