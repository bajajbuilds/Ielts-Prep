import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ExamShell, { clock, Confirm, useLeaveWarning, useTimer } from '../components/ExamShell.jsx';
import Visual from '../components/Visuals.jsx';
import { Criteria, CopyPrompt } from '../components/SelfMark.jsx';
import sets from '../content/writing.js';
import { WRITING } from '../lib/bands.js';
import { check, countWords, markingPrompt } from '../lib/writingChecks.js';
import { downHalf, fmt } from '../lib/scoring.js';
import { clearDraft, draft, saveAttempt, saveDraft } from '../lib/store.js';
import NotFound from './NotFound.jsx';

export default function WritingExam() {
  const { id } = useParams(), set = sets.find((s) => s.id === +id);
  const [run, setRun] = useState(0);
  useEffect(() => { document.title = `Writing Paper ${id} | IELTS Prep`; }, [id]);
  return set ? <Writing key={id + run} set={set} again={() => setRun(run + 1)} /> : <NotFound />;
}

function Prompt({ set, task }) {
  return task === 1 ? <div className="prompt"><p className="instr">You should spend about 20 minutes on this task. Write at least 150 words.</p><p><b>{set.task1.prompt}</b></p><p><b>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</b></p><Visual v={set.task1.visual} /></div>
    : <div className="prompt"><p className="instr">You should spend about 40 minutes on this task. Write at least 250 words.</p><p>Write about the following topic:</p><p><b>{set.task2.prompt}</b></p><p><b>{set.task2.question}</b></p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p></div>;
}

function Writing({ set, again }) {
  const key = `writing-${set.id}`, saved = draft(key);
  const [cfg, setCfg] = useState(null), [task, setTask] = useState(1), [t, setT] = useState({ 1: '', 2: '' }), [done, setDone] = useState(false), [view, setView] = useState('text');
  const exam = cfg?.mode === 'exam';
  const timer = useTimer({ limit: exam ? 3600 : null, start: 0, running: !!cfg && !done, onEnd: () => setDone(true) });
  useLeaveWarning(!!cfg && !done && (t[1] || t[2]) !== '');
  const total = timer.elapsed + (cfg?.time || 0);
  useEffect(() => { if (cfg && !done && (t[1] || t[2])) saveDraft(key, { t, mode: cfg.mode, time: total }); }, [t, Math.floor(timer.elapsed / 10)]);
  const left = exam ? 3600 - total : null;
  useEffect(() => { if (exam && left <= 0) setDone(true); }, [left <= 0]);
  if (done) return <Review {...{ set, t, again }} minutes={Math.round(total / 60)} mode={cfg.mode} close={() => clearDraft(key)} />;
  if (!cfg) return <main className="wrap start"><p className="crumb"><Link to="/practice/writing">Writing papers</Link></p><h1>{set.title}</h1><p className="lead">Task 1: {set.t1type}. Task 2: {set.t2type}.</p>
    {saved && <div className="notice"><p>You have unfinished writing for this paper ({countWords(saved.t[1])} and {countWords(saved.t[2])} words).</p><button className="btn" onClick={() => { setT(saved.t); setCfg({ mode: saved.mode, time: saved.time }); }}>Continue where you stopped</button></div>}
    <div className="modes"><section><h2>Exam mode</h2><ul><li>60 minutes for both tasks, with a countdown</li><li>A word counter but no spell check, as in the real test</li></ul><button className="btn" onClick={() => { clearDraft(key); setCfg({ mode: 'exam' }); }}>Start the exam</button></section>
      <section><h2>Practice mode</h2><ul><li>No time limit</li><li>Your browser's spell check stays on</li></ul><button className="btn ghost" onClick={() => { clearDraft(key); setCfg({ mode: 'practice' }); }}>Start practising</button></section></div>
    <p className="fine">Afterwards you get automatic checks, a guided self-assessment with an estimated band, a model answer, and a ready-made prompt for detailed marking by an AI assistant.</p></main>;
  const n = countWords(t[task]);
  return <ExamShell title={`${set.title}${exam ? '' : ' · practice'}`} timer={exam ? `${clock(left)} left` : clock(total)} low={exam && left < 300}
    actions={<Confirm className="btn small" yes="Finish and review" ask={`Task 1 has ${countWords(t[1])} words and Task 2 has ${countWords(t[2])}. Finish now?`} onYes={() => setDone(true)}>Finish</Confirm>}
    footer={<nav aria-label="Tasks">{[1, 2].map((k) => <div key={k} className={`fpart ${task === k ? 'on' : ''}`}><button type="button" className="pbtn" onClick={() => setTask(k)}>Task {k}<small>{countWords(t[k])} words</small></button></div>)}</nav>}>
    <div className={`panes two show-${view}`}><div className="ptabs" role="group" aria-label="Show"><button type="button" aria-pressed={view === 'text'} onClick={() => setView('text')}>Question</button><button type="button" aria-pressed={view === 'qs'} onClick={() => setView('qs')}>Your answer</button></div>
      <div className="pane text" tabIndex="0" aria-label="Question"><h2 className="ptitle">Writing Task {task}</h2><Prompt set={set} task={task} /></div>
      <div className="pane qs write"><textarea key={task} aria-label={`Your answer to Task ${task}`} spellCheck={!exam} autoCorrect={exam ? 'off' : undefined} value={t[task]} onChange={(e) => setT({ ...t, [task]: e.target.value })} placeholder="Type your answer here" /><p className="wc">Words: <b>{n}</b>{n > 0 && n < (task === 1 ? 150 : 250) ? ` (at least ${task === 1 ? 150 : 250})` : ''}</p></div></div>
  </ExamShell>;
}

function Review({ set, t, minutes, mode, again, close }) {
  const [a, setA] = useState({}), [b, setB] = useState({}), [saved, setSaved] = useState(false);
  useEffect(() => { close(); scrollTo(0, 0); }, []);
  const avg = (o, k) => k.every((x) => o[x]) ? k.reduce((s, x) => s + o[x], 0) / k.length : null;
  const k1 = ['t1', 'cc', 'lr', 'gr'], k2 = ['t2', 'cc', 'lr', 'gr'], a1 = avg(a, k1), a2 = avg(b, k2), band = a1 != null && a2 != null ? downHalf((a1 + 2 * a2) / 3) : null;
  const need = 7;
  return <main className="wrap wide review"><p className="crumb"><Link to="/practice/writing">Writing papers</Link></p><h1>{set.title}: review</h1>
    <p className="lead">Work through this in order: read your own answer again, compare it with the model, then mark yourself.</p>
    {[1, 2].map((k) => { const m = set[`task${k}`]; return <section key={k} className="task"><h2>Task {k}</h2><details><summary>Show the question</summary><Prompt set={set} task={k} /></details>
      {t[k].trim() ? <><h3>Automatic checks</h3><ul className="checks">{check(t[k], k, m.prompt + ' ' + (m.question || '')).map((c, i) => <li key={i} className={c.ok ? 'ok' : 'no'}><b>{c.ok ? '✓' : '!'} {c.label}</b><span>{c.detail}</span></li>)}</ul></> : <p className="notice">You did not write anything for this task.</p>}
      <div className="compare"><div><h3>Your answer</h3><div className="essay">{t[k].trim() || 'No answer'}</div></div><div><h3>Model answer <small>{countWords(m.model)} words</small></h3><div className="essay model">{m.model}</div></div></div>
      <h3>Why the model works</h3><ul className="why">{m.notes.map((x, i) => <li key={i}>{x}</li>)}</ul>
      <h3>Mark your Task {k}</h3><p>Choose the description that is true of your answer, not the one you hope for. If you are between two, take the lower one.</p>
      <Criteria name={`t${k}`} data={WRITING} keys={k === 1 ? k1 : k2} value={k === 1 ? a : b} set={k === 1 ? setA : setB} /></section>; })}
    <section className="score"><div><b>{fmt(band)}</b><span>your estimate</span></div><p className={band >= need ? 'pen good' : 'pen'}>{band == null ? 'Mark both tasks to see your estimated band.' : band >= need ? 'By your own marking, this meets 7.0. Get a second opinion before you rely on it.' : `The VIT requirement is 7.0. Choose the criterion with the lowest mark and work on that one first.`}</p>
      <button className="btn" disabled={band == null || saved} onClick={() => { saveAttempt({ module: 'writing', id: set.id, mode, band, self: true, minutes }); setSaved(true); }}>{saved ? 'Saved to your progress' : 'Save this result'}</button></section>
    <section><h2>Get detailed marking</h2><p>This copies your answers, the questions and strict marking instructions, ready to paste into an AI assistant such as Claude. An AI's band is an estimate, but its corrections are useful. For a mark you can trust, ask an IELTS teacher as well.</p><CopyPrompt text={markingPrompt(set, t[1], t[2])} /></section>
    <div className="row"><button className="btn ghost" onClick={again}>Write this paper again</button><Link className="btn ghost" to="/learn/writing">Read the writing tips</Link></div>
  </main>;
}
