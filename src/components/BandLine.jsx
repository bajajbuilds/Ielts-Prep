import { Link } from 'react-router-dom';
import { targetOf, useProfile } from '../lib/profile.js';
import { fmt, MODULES, NAME } from '../lib/scoring.js';
import { latestBand } from '../lib/store.js';

const pos = (b) => `${((Math.max(4, b) - 4) / 5) * 100}%`;

/** Each skill on a 4 to 9 line: highlighter marks the bands that reach the target, a pen mark shows the latest result. */
export default function BandLine() {
  useProfile();
  return <div className="bands" role="list">{MODULES.map((m) => { const b = latestBand(m), need = targetOf(m); return <Link role="listitem" to={`/practice/${m}`} key={m} className="bline">
    <span className="bname">{NAME[m]}</span><span className="bneed">{fmt(need)}</span>
    <span className="scale" aria-hidden="true"><i className="pass" style={{ left: pos(need) }} />{[4, 5, 6, 7, 8, 9].map((n) => <i key={n} className={`tick ${n === need ? 'need' : ''}`} style={{ left: pos(n) }}><em>{n}</em></i>)}{b != null && <i className={`you ${b >= need ? 'met' : ''}`} style={{ left: pos(b) }}><em>{fmt(b)}</em></i>}</span>
    <span className="bstat">{b == null ? 'Not tried yet' : b >= need ? `Latest ${fmt(b)}. Target met` : `Latest ${fmt(b)}. ${fmt(need - b)} to go`}</span></Link>; })}</div>;
}
