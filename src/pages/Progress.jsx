import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BandLine from '../components/BandLine.jsx';
import People from '../components/People.jsx';
import { api, person, useProfile } from '../lib/profile.js';
import { tipFor } from '../lib/tips.js';
import { Confirm } from '../components/ExamShell.jsx';
import { fmt, NAME } from '../lib/scoring.js';
import { attempts, clearAttempts } from '../lib/store.js';

export default function Progress() { useProfile(); return <List key={person()} />; }

function List() {
  const [list, setList] = useState(attempts()), p = useProfile();
  useEffect(() => { document.title = 'Your progress | IELTS Prep'; }, []);
  const agg = {}; list.forEach((a) => Object.entries(a.byKind || {}).forEach(([k, v]) => { const o = (agg[`${a.module}|${k}`] ||= { r: 0, t: 0 }); o.r += v.right; o.t += v.total; }));
  const weak = Object.entries(agg).filter(([, v]) => v.r < v.t).sort((a, b) => a[1].r / a[1].t - b[1].r / b[1].t).slice(0, 5);
  return <main className="wrap"><People /><h1>{p ? `${p.name}: progress` : 'Your progress'}</h1><p className="lead">{p?.token ? 'Your results are saved to your account, so you see them on every device where you open the link in your email.' : 'Results are saved in this browser only. They will not appear on another device, and clearing your browser data removes them.'}</p><BandLine key={list.length} />
    {!list.length ? <p>Nothing here yet. <Link to="/practice">Take an exam</Link> and your results will appear.</p> : <>
      {weak.length > 0 && <><h2>Work on these first</h2><table className="data"><thead><tr><th>Question type</th><th>Correct so far</th></tr></thead><tbody>{weak.map(([k, v]) => { const [m, t] = k.split('|'); return <tr key={k}><th scope="row"><Link to={tipFor(m, t)?.to || `/learn/${m}`}>{NAME[m]}: {t}</Link></th><td>{v.r}/{v.t}</td></tr>; })}</tbody></table></>}
      <h2>All results</h2><div className="scroll"><table className="data"><thead><tr><th>Date</th><th>Exam</th><th>Mode</th><th>Correct</th><th>Band</th></tr></thead><tbody>{list.map((a, i) => <tr key={i}><td>{new Date(a.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</td><td>{NAME[a.module]} {a.id}{a.part ? `, Part ${a.part}` : ''}</td><td>{a.self ? 'Self-marked' : a.mode === 'exam' ? 'Exam' : 'Practice'}</td><td>{a.total ? `${a.score}/${a.total}` : '–'}</td><td>{fmt(a.band)}</td></tr>)}</tbody></table></div>
      <Confirm className="btn ghost" ask="Delete all your saved results? This cannot be undone." yes="Delete results" onYes={() => { clearAttempts(); setList([]); if (p?.token) api({ action: 'results', token: p.token, results: [], replace: true }).catch(() => {}); }}>Delete my results</Confirm></>}</main>;
}
