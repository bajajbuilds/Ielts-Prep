import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ResultList, SkillCharts } from '../components/Charts.jsx';
import People from '../components/People.jsx';
import { api, person, useProfile } from '../lib/profile.js';
import { tipFor } from '../lib/tips.js';
import { Confirm } from '../components/ExamShell.jsx';
import { MODULES, NAME } from '../lib/scoring.js';
import { clearAttempts } from '../lib/store.js';
import { useAttempts } from '../lib/useAttempts.js';

export default function Progress() { useProfile(); return <List key={person()} />; }

function List() {
  const list = useAttempts(), p = useProfile(), [m, setM] = useState(''), shown = list.filter((a) => !m || a.module === m);
  useEffect(() => { document.title = 'Your results | IELTS Prep'; }, []);
  const agg = {}; list.forEach((a) => Object.entries(a.byKind || {}).forEach(([k, v]) => { const o = (agg[`${a.module}|${k}`] ||= { r: 0, t: 0 }); o.r += v.right; o.t += v.total; }));
  const weak = Object.entries(agg).filter(([, v]) => v.r < v.t).sort((a, b) => a[1].r / a[1].t - b[1].r / b[1].t).slice(0, 5);
  return <main className="wrap"><People /><h1>{p ? `${p.name}: results` : 'Your results'}</h1><p className="lead">{p?.token ? 'Every test you finish is saved. Scores and notes are in your account, so you see them on every device where you open the link in your email. Your answers and recordings stay on the device you used.' : 'Every test you finish is saved in this browser only. Results will not appear on another device, and clearing your browser data removes them.'}</p>{list.length > 0 && <><h2>Are you improving?</h2><p>Each point is a full exam. The highlighted zone is your target. Choose a point to open that result.</p><SkillCharts list={list} /></>}
    {!list.length ? <p>Nothing here yet. <Link to="/practice">Take an exam</Link> and your results will appear.</p> : <>
      {weak.length > 0 && <><h2>Work on these first</h2><table className="data"><thead><tr><th>Question type</th><th>Correct so far</th></tr></thead><tbody>{weak.map(([k, v]) => { const [m, t] = k.split('|'); return <tr key={k}><th scope="row"><Link to={tipFor(m, t)?.to || `/learn/${m}`}>{NAME[m]}: {t}</Link></th><td>{v.r}/{v.t}</td></tr>; })}</tbody></table></>}
      <h2>All results</h2><div className="picks" role="group" aria-label="Show">{['', ...MODULES].map((k) => <button type="button" key={k} aria-pressed={m === k} onClick={() => setM(k)}>{k ? NAME[k] : 'All'}</button>)}</div>
      {shown.length ? <ResultList list={shown} /> : <p>No {NAME[m]} tests yet.</p>}
      <Confirm className="btn ghost" ask="Delete all your saved results, answers and notes? This cannot be undone." yes="Delete results" onYes={() => { clearAttempts(); if (p?.token) api({ action: 'results', token: p.token, results: [], replace: true }).catch(() => {}); }}>Delete my results</Confirm></>}</main>;
}
