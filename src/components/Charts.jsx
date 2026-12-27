import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fmt, MODULES, NAME } from '../lib/scoring.js';
import { targetOf } from '../lib/profile.js';
import { DIR, outcome, periods, periodText, title, trend } from '../lib/summary.js';
import { drafts, keyOf } from '../lib/store.js';

const when = (d, o = { day: 'numeric', month: 'short' }) => new Date(d).toLocaleDateString('en-GB', o);
const Bubble = ({ x, y, w, children }) => <div className="bubble" style={{ left: `${(Math.min(Math.max(x, w * 0.2), w * 0.8) / w) * 100}%`, top: y }}>{children}</div>;

/** Band after band for one skill. The highlighted zone is the target. */
function SkillChart({ m, list }) {
  const [on, setOn] = useState(null), go = useNavigate(), need = targetOf(m), t = trend(list, m), pts = t.pts.slice(-12);
  const W = 320, H = 150, L = 24, R = 14, T = 12, B = 24, low = Math.min(4, ...pts.map((a) => Math.floor(a.band))), y = (b) => T + ((9 - b) / (9 - low)) * (H - T - B), x = (i) => (pts.length === 1 ? (L + W - R) / 2 : L + 10 + (i / (pts.length - 1)) * (W - L - R - 20));
  const tests = list.filter((a) => a.module === m), full = tests.filter((a) => !a.part).length, parts = tests.length - full, open = drafts().filter((d) => d.m === m).length;
  const count = [full && `${full} full ${full === 1 ? 'exam' : 'exams'}`, parts && `${parts} single ${parts === 1 ? 'part' : 'parts'}`].filter(Boolean).join(' and ');
  return <section className="skill"><h3><Link to={`/practice/${m}`}>{NAME[m]}</Link>{t.dir && <span className={`dir ${t.dir}`}><i aria-hidden="true">{{ up: '↗', level: '→', down: '↘' }[t.dir]}</i> {DIR[t.dir]}</span>}</h3>
    <p className="now">{pts.length ? <><b>{fmt(pts.at(-1).band)}</b> latest, target {fmt(need)}</> : <>No band yet, target {fmt(need)}</>}</p>
    <div className="plot"><svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={pts.length ? `${NAME[m]} bands, oldest first: ${pts.map((a) => fmt(a.band)).join(', ')}. Target ${fmt(need)}.` : `${NAME[m]}: no bands yet`}>
      <rect className="zone" x={L} width={W - L - R} y={y(9)} height={Math.max(3, y(need) - y(9))} />
      {Array.from({ length: 9 - low + 1 }, (_, i) => low + i).map((b) => <g key={b}><line className="grid" x1={L} x2={W - R} y1={y(b)} y2={y(b)} /><text x={L - 8} y={y(b) + 4} textAnchor="end">{b}</text></g>)}
      {pts.length > 1 && <polyline className="line" points={pts.map((a, i) => `${x(i)},${y(a.band)}`).join(' ')} />}
      {pts.map((a, i) => <a key={a.date} href={`/results/${keyOf(a)}`} aria-label={`${when(a.date)}: band ${fmt(a.band)}. Open this result`} onClick={(e) => { e.preventDefault(); go(`/results/${keyOf(a)}`); }} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)} onFocus={() => setOn(i)} onBlur={() => setOn(null)}><circle className="hit" cx={x(i)} cy={y(a.band)} r="14" /><circle className="dot" cx={x(i)} cy={y(a.band)} r={on === i ? 6 : 4.5} /></a>)}
      {pts.length > 0 && <text x={x(0)} y={H - 5} textAnchor={pts.length === 1 ? 'middle' : 'start'} dx={pts.length === 1 ? 0 : -8}>{when(pts[0].date)}</text>}{pts.length > 1 && <text x={x(pts.length - 1)} y={H - 5} dx="8" textAnchor="end">{when(pts.at(-1).date)}</text>}
      {!pts.length && <text className="none" x={(L + W - R) / 2} y={H / 2 + 8} textAnchor="middle">Finish a full exam to start the line</text>}</svg>
      {on != null && pts[on] && <Bubble x={x(on)} y={`${(y(pts[on].band) / H) * 100}%`} w={W}><b>Band {fmt(pts[on].band)}</b><span>{when(pts[on].date)}{pts[on].total ? `, ${pts[on].score} of ${pts[on].total}` : ', self-marked'}</span></Bubble>}</div>
    <p className="fine">{count ? `${count} finished` : 'Nothing finished yet'}{open ? `, ${open} unfinished` : ''}.</p></section>;
}
export const SkillCharts = ({ list }) => <div className="skills">{MODULES.map((m) => <SkillChart key={m} m={m} list={list} />)}</div>;

/** Tests finished in each day or week: bars, and the same in words. */
export function PeriodChart({ list }) {
  const [by, setBy] = useState('day'), [on, setOn] = useState(null), p = periods(list, by), top = Math.max(4, ...p.map((x) => x.list.length)), step = Math.ceil(top / 4), max = step * 4;
  const thin = innerWidth < 620, W = thin ? 350 : 640, H = 170, L = 26, T = 10, B = 26, slot = (W - L) / p.length, bw = Math.min(26, slot - 6), y = (n) => T + (1 - n / max) * (H - T - B), busy = p.filter((x) => x.list.length).reverse();
  const pick = (k) => { setBy(k); setOn(null); };
  return <section className="periods"><div className="phead"><h2>{by === 'day' ? 'Day by day' : 'Week by week'}</h2><div className="picks" role="group" aria-label="Show">{[['day', 'By day'], ['week', 'By week']].map(([k, l]) => <button type="button" key={k} aria-pressed={by === k} onClick={() => pick(k)}>{l}</button>)}</div></div>
    <p>Tests finished in the last {by === 'day' ? '14 days' : '8 weeks'}.</p>
    <div className="plot wideplot"><svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Tests finished ${by === 'day' ? 'each day' : 'each week'}. The list below says the same.`}>
      {[0, 1, 2, 3, 4].map((k) => <g key={k}><line className="grid" x1={L} x2={W} y1={y(k * step)} y2={y(k * step)} /><text x={L - 8} y={y(k * step) + 4} textAnchor="end">{k * step}</text></g>)}
      {p.map((d, i) => { const n = d.list.length, cx = L + slot * (i + 0.5), h = y(0) - y(n), r = Math.min(4, h); return <g key={d.from} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)} onClick={() => setOn(i)}><rect className="hit" x={L + slot * i} y={T} width={slot} height={H - T} />
        {n > 0 && <path className={`bar ${on === i ? 'on' : ''}`} d={`M${cx - bw / 2} ${y(0)}v${-(h - r)}q0 ${-r} ${r} ${-r}h${bw - 2 * r}q${r} 0 ${r} ${r}v${h - r}z`} />}<text className={i === p.length - 1 ? 'today' : ''} x={cx} y={H - 7} textAnchor="middle">{thin && (p.length - 1 - i) % 2 ? '' : d.tick}</text></g>; })}</svg>
      {on != null && <Bubble x={L + slot * (on + 0.5)} y={`${(y(p[on].list.length) / H) * 100}%`} w={W}><b>{p[on].label}</b><span>{periodText(p[on])}</span></Bubble>}</div>
    {busy.length ? <dl className="told">{busy.map((d) => <div key={d.from}><dt>{d.label}</dt><dd>{periodText(d)}</dd></div>)}</dl> : <p>No tests in this time.</p>}</section>;
}

/** Results as a list. Each one opens with its answers and notes. */
export function ResultList({ list }) {
  return <ul className="history">{list.map((a) => <li key={a.date}><Link to={`/results/${keyOf(a)}`}><span className="hd">{when(a.date, { day: 'numeric', month: 'short', year: 'numeric' })}</span><b>{title(a)}</b><span className="ho">{outcome(a).replace(/^./, (c) => c.toUpperCase())}{a.band != null && a.total ? `, ${a.score} of ${a.total}` : ''}</span><span className="hm">{a.self ? 'Self-marked' : a.mode === 'exam' ? 'Exam' : 'Practice'}{a.minutes ? `, ${a.minutes} min` : ''}</span></Link>{a.note && <p className="hn">{a.note}</p>}</li>)}</ul>;
}
