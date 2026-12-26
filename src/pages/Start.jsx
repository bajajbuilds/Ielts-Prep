import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, apiStatus, DEFAULT_TARGET, person, setProfile, switchPerson, useProfile } from '../lib/profile.js';
import { fmt, MODULES, NAME } from '../lib/scoring.js';
import { newSeed, today } from '../lib/today.js';

const GOALS = [5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9], PAST = [3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
const all = (x) => Object.fromEntries(MODULES.map((m) => [m, x]));

function Bands({ value, set, list }) {
  return <div className="calc">{MODULES.map((m) => <label key={m}>{NAME[m]}<select value={value[m]} onChange={(e) => set({ ...value, [m]: +e.target.value })}>{list.map((b) => <option key={b} value={b}>{fmt(b)}</option>)}</select></label>)}</div>;
}

export default function Start() { useProfile(); return <Form key={person()} />; }

function Form() {
  const old = useProfile(), nav = useNavigate();
  const [name, setName] = useState(old?.name || ''), [exam, setExam] = useState(old?.exam || ''), [target, setTarget] = useState(old?.target || all(DEFAULT_TARGET));
  const [taken, setTaken] = useState(old ? (old.prev ? 'yes' : 'no') : ''), [prev, setPrev] = useState(old?.prev || all(6.5)), [email, setEmail] = useState(old?.email || '');
  const [can, setCan] = useState(null), [busy, setBusy] = useState(false), [err, setErr] = useState('');
  useEffect(() => { document.title = 'Make my study plan | IELTS Prep'; apiStatus().then((s) => setCan(!!s.email)); }, []);
  const same = MODULES.every((m) => target[m] === target.listening) ? target.listening : null;

  async function submit(e) {
    e.preventDefault(); if (busy) return; setErr('');
    if (!name.trim()) return setErr('Please enter your name.');
    if (!taken) return setErr('Please say whether you have had an IELTS score before.');
    const p = { name: name.trim(), start: today(), exam: exam || null, target, prev: taken === 'yes' ? prev : null, seed: newSeed() };
    const to = email.trim(); let state = null; setBusy(true);
    try {
      if (old?.token) { const r = await api({ action: 'update', token: old.token, profile: p, send: true }); setProfile({ ...r.profile, token: old.token }); state = { sent: r.emailed ? r.profile.email : null, note: r.note }; }
      else if (can && to) { await api({ action: 'create', profile: p, email: to }); setProfile({ ...p, email: to }); state = { sent: to, first: true }; }
      else setProfile(p);
      nav('/plan', { state });
    } catch (x) { setErr(x.message); setBusy(false); }
  }

  return <main className="wrap form"><h1>{old ? `Change ${old.name}'s plan` : 'Make my study plan'}</h1><p className="lead">Five short questions. You get a plan for the days you have, with exams chosen for your level.</p>
    {old && <p>Making a plan for somebody else? <button type="button" className="link" onClick={() => switchPerson(null)}>Add another person</button></p>}
    <form onSubmit={submit} noValidate>
      <label className="field"><b>Your first name</b><input type="text" value={name} maxLength="30" autoComplete="given-name" onChange={(e) => setName(e.target.value)} /></label>
      <label className="field"><b>When is your exam?</b><span>Leave this empty if you have not booked yet.</span><input type="date" value={exam} min={today()} onChange={(e) => setExam(e.target.value)} /></label>
      <fieldset><legend>What score do you need?</legend><p>Your university, employer or visa page will say. If you are not sure, keep 8.0.</p>
        <div className="picks">{[6.5, 7, 7.5, 8, 8.5].map((b) => <button type="button" key={b} aria-pressed={same === b} onClick={() => setTarget(all(b))}>{fmt(b)} in each</button>)}</div>
        <Bands value={target} set={setTarget} list={GOALS} /></fieldset>
      <fieldset><legend>Have you had an IELTS score before?</legend><p>A practice test counts too. It shows where you need the most work.</p>
        <label className="opt"><input type="radio" name="taken" checked={taken === 'yes'} onChange={() => setTaken('yes')} /> Yes</label><label className="opt"><input type="radio" name="taken" checked={taken === 'no'} onChange={() => setTaken('no')} /> No, the plan should start with a test of my level</label>
        {taken === 'yes' && <Bands value={prev} set={setPrev} list={PAST} />}</fieldset>
      {old?.token ? <p>The new plan will also be sent to <b>{old.email}</b>.</p> : can ? <label className="field"><b>Your email</b><span>We send your plan here, with a link to every task. The link in the email also opens your plan and results on any device. Leave this empty to keep the plan in this browser only.</span><input type="email" value={email} maxLength="120" autoComplete="email" onChange={(e) => setEmail(e.target.value)} /></label>
        : can === false && <p className="fine">Your plan is kept in this browser. Emailed plans are not available at the moment.</p>}
      {err && <p className="pen" role="alert">{err}</p>}
      <div className="row"><button className="btn big" disabled={busy || can === null}>{busy ? 'Making your plan' : old ? 'Make the new plan' : 'Make my plan'}</button>{old && <Link to="/plan">Keep the plan I have</Link>}</div>
      <p className="fine">With an email address, we store your name, address, exam date, scores and practice results, only to run this plan. You can delete them at any time on your plan page.</p>
    </form></main>;
}
