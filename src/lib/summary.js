// Turns the saved results into sentences and numbers for the home and results pages. No browser access, so it can be tested alone.
export const MODS = ['listening', 'reading', 'writing', 'speaking'];
const NAME = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' };
const pad = (n) => String(n).padStart(2, '0'), DAY = 864e5, f1 = (x) => x.toFixed(1), n1 = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
/** The day in the person's own time zone. */
export const localDay = (d) => { const x = new Date(d); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`; };
const shift = (day, n) => new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);
const monday = (day) => shift(day, -((new Date(`${day}T00:00:00Z`).getUTCDay() + 6) % 7));
const show = (day, o = { day: 'numeric', month: 'short' }) => new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
const mean = (l) => l.reduce((s, x) => s + x, 0) / l.length;
export const title = (a) => `${NAME[a.module]}${a.part ? `, ${a.module === 'writing' ? 'Task' : 'Part'} ${a.part}` : ''}`;
export const outcome = (a) => (a.band != null ? `band ${f1(a.band)}` : a.total ? `${a.score} of ${a.total}` : 'not marked yet');

/** Bands of one skill, oldest first, and whether they are rising. */
export function trend(attempts, m) {
  const pts = attempts.filter((a) => a.module === m && a.band != null && !a.part).sort((a, b) => (a.date < b.date ? -1 : 1)), b = pts.map((a) => a.band);
  if (b.length < 2) return { pts, dir: null, diff: 0 };
  const diff = b.length >= 4 ? mean(b.slice(-2)) - mean(b.slice(-4, -2)) : b.at(-1) - b[0];
  return { pts, diff, dir: diff >= 0.5 ? 'up' : diff <= -0.5 ? 'down' : 'level' };
}
export const DIR = { up: 'Going up', level: 'Level', down: 'Going down' };

/** The last days or weeks, oldest first. */
export function periods(attempts, by, now = new Date()) {
  const today = localDay(now), week = by === 'week', first = week ? monday(today) : today, n = week ? 8 : 14, step = week ? 7 : 1;
  return Array.from({ length: n }, (_, i) => {
    const from = shift(first, (i - n + 1) * step), to = shift(from, step - 1), list = attempts.filter((a) => { const d = localDay(a.date); return d >= from && d <= to; });
    return { from, to, list, minutes: list.reduce((s, a) => s + (a.minutes || 0), 0), tick: week ? show(from) : show(from, { day: 'numeric' }), label: week ? (i === n - 1 ? 'This week' : `${show(from)} to ${show(to)}`) : i === n - 1 ? 'Today' : i === n - 2 ? 'Yesterday' : show(from, { weekday: 'long', day: 'numeric', month: 'short' }) };
  });
}
/** One period in words. */
export function periodText({ list, minutes }) {
  if (!list.length) return 'No tests.';
  const by = MODS.map((m) => [m, list.filter((a) => a.module === m)]).filter(([, l]) => l.length).map(([m, l]) => { const b = l.filter((a) => a.band != null && !a.part).map((a) => a.band), p = l.filter((a) => a.band == null && a.total); return `${NAME[m]}${b.length ? ` band ${f1(mean(b))}${b.length > 1 ? ' on average' : ''}` : p.length ? ` ${p.reduce((s, a) => s + a.score, 0)} of ${p.reduce((s, a) => s + a.total, 0)} correct` : ' not marked yet'}`; });
  return `${n1(list.length, 'test')}${minutes ? `, ${n1(minutes, 'minute')}` : ''}. ${by.join('. ')}.`;
}

/** The summary in a few sentences. target: band wanted for each skill. */
export function sentences(attempts, target, now = new Date()) {
  if (!attempts.length) return ['You have not finished a test yet. Your first result will appear here.'];
  const w = periods(attempts, 'week', now), a = w.at(-1).list.length, b = w.at(-2).list.length, out = [];
  out.push(a ? `This week you finished ${n1(a, 'test')}${b ? `, ${a === b ? 'the same as' : a > b ? `${a - b} more than` : `${b - a} fewer than`} last week` : ''}.` : `You have not finished a test this week.${b ? ` Last week you finished ${b}.` : ''}`);
  const days = periods(attempts, 'day', now).slice(-7).filter((d) => d.list.length).length; if (days > 1) out.push(`You practised on ${days} of the last 7 days.`);
  const t = Object.fromEntries(MODS.map((m) => [m, trend(attempts, m)])), named = (d) => MODS.filter((m) => t[m].dir === d);
  const tell = (l, verb) => l.forEach((m) => { const p = t[m].pts; out.push(`${NAME[m]} is ${verb}: band ${f1(p.at(p.length >= 4 ? -4 : 0).band)} to ${f1(p.at(-1).band)} over your last ${n1(Math.min(4, p.length), 'exam')}.`); });
  tell(named('up'), 'going up'); tell(named('down'), 'going down');
  if (named('level').length) out.push(`${named('level').map((m) => NAME[m]).join(' and ')} ${named('level').length > 1 ? 'are' : 'is'} staying at about the same level.`);
  const gaps = MODS.filter((m) => t[m].pts.length).map((m) => [m, target[m] - t[m].pts.at(-1).band]), far = gaps.filter(([, g]) => g > 0).sort((x, y) => y[1] - x[1])[0];
  if (far) out.push(`${NAME[far[0]]} is furthest from your target, with ${f1(far[1])} to go.`); else if (gaps.length) out.push(gaps.length === 4 ? 'Your latest result meets the target in every skill.' : `Your latest result meets the target in every skill you have tried.`);
  const none = MODS.filter((m) => !t[m].pts.length); if (none.length && none.length < 4) out.push(`There is no band yet for ${none.map((m) => NAME[m]).join(' or ')}.`);
  return out;
}
